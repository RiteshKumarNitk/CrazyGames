// Island Outbreak: wave-based zombie survival on the Island Rush island.
// Island, survivor avatar, 4 guns, grenades, pickups and supply drops, 5 zombie types and a boss every
// 10th wave, the wave table, day and night, upgrade cards after every wave, safehouses with lockable doors, coins, shop, avatar editor, minimap and full map.
import * as THREE from 'three';
import { makeMaterials } from './island/util.js';
import { Track, ISLAND1, CAMP } from './island/track.js';
import { buildTerrain, buildWater, buildProps, buildVegetation, buildSky, buildLandmarks, QUALITY } from './island/world.js';
import { Platform } from './sdk.js';
import { Ground, aimAt } from './ground.js';
import { Player } from './player.js';
import { Zombie, findSpawn, Acid, TYPES, ZOMBIE_MODS } from './zombies.js';
import { buildZombieRig, KINDS } from './zombieModel.js';
import { waveSpec } from './waves.js';
import { rulesFor, nightAt, initDaily, finishDaily, dailyMods, NIGHTS_UNLOCK, DAILY_GOAL, DAILY_REWARD } from './modes.js';
import { initMissions, track as trackMission, missionText } from './missions.js';
import { Camp, initCamp, MED_HPS, TOWER_RANGE } from './camp.js';
import { Pickups, Grenades } from './pickups.js';
import { newRunStats, drawCards, applyCard, RARITY, CARDS } from './cards.js';
import { DayNight } from './daynight.js';
import { Arsenal, GUNS, PRIMARIES } from './weapons.js';
import { Effects } from './effects.js';
import { MiniMap } from './minimap.js';
import { Sfx } from './sfx.js';
import { Houses } from './houses.js';
import { cleanAvatar } from './survivorModel.js';
import { initShop, mods, owns, killCoins, waveBonus } from './shop.js';
import { AvatarEditor, ShopPanel, CampPanel } from './menu.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const DEBUG = params.has('debug');
const DEMO = DEBUG && params.has('demo'); // a bot plays: for automated checks and screenshots
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));

let renderer, scene, camera, sun, hemi, skyInfo, waterInfo, landmarks, track, ground, houses;
let vegMeshes = [], groundTiles = [], cullT = 0;
let player, arsenal, fx, map, sfx, avatarEd, shopPanel, campPanel, acid, dayNight, pickups, nades, camp;
let stats = newRunStats(), offer = [];
let state = 'loading', panel = 'home', time = 0, last = 0;
let zombies = [];
const run = { wave: 0, W: null, queue: [], phase: 'break', toSpawn: 0, maxAlive: 0, spawnT: 0, breakT: 0, cardT: 0, kills: 0, shots: 0, hits: 0, coins: 0, speedBase: 1, burnT: 0, grenades: 1, rules: rulesFor('classic'), done: [] };
let save = {};
let shake = 0, groanCool = 0, hitmarkT = 0, aiming = false, fireHeld = false, fireQueued = false, toastT = 0;
const keys = {};
const BASE_FOV = 62, MAX_NADES = 5;
const home = { x: CAMP.x, z: CAMP.z, yaw: 0 }; // where runs start and where the avatar stands on the main page
const menuCam = { spin: 0, drag: null };

// ------------------------------------------------------------------ boot
async function boot() {
  const bar = $('loadFill');
  const progress = (p) => { bar.style.width = `${Math.round(p * 100)}%`; };
  progress(0.02);
  await Platform.init();
  Platform.loadingStart();
  save = Platform.load();
  save.best = save.best || 0; save.kills = save.kills || 0;
  initShop(save); initCamp(save); initMissions(save); initDaily(save);
  save.bestNights = save.bestNights || 0;
  if (DEBUG && params.has('coins')) save.coins = +params.get('coins');
  if (DEBUG && params.has('campall')) for (const k in save.camp) save.camp[k] = +params.get('campall') || 3;
  if (DEBUG && params.has('best')) save.best = +params.get('best');
  save.avatar = cleanAvatar(save.avatar);
  for (const k of Object.keys(save.avatar)) if (!owns(save, k, save.avatar[k])) save.avatar[k] = cleanAvatar({})[k]; // never wear what was not bought
  const low = Platform.device !== 'desktop' || params.has('lowq');
  if (low) { QUALITY.trees = 0.5; QUALITY.shadows = false; QUALITY.far = 300; } else { QUALITY.trees = 0.8; }
  document.body.classList.toggle('touch', Platform.device !== 'desktop');

  renderer = new THREE.WebGLRenderer({ antialias: !low, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, low ? 1.25 : 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = QUALITY.shadows; renderer.shadowMap.type = THREE.PCFShadowMap;
  $('game').appendChild(renderer.domElement);
  camera = new THREE.PerspectiveCamera(BASE_FOV, window.innerWidth / window.innerHeight, 0.1, 2600);
  makeScene();
  makeMaterials();
  const steps = [
    () => { track = new Track(ISLAND1); },
    () => { skyInfo = buildSky(scene, {}); },
    () => { const g = buildTerrain(track, {}); groundTiles = g.children; scene.add(g); },
    () => { ground = new Ground(track); houses = new Houses(); houses.plan(ground, track); ground.setHouses(houses); houses.build(scene, ground); },
    () => { waterInfo = buildWater(track, scene); buildProps(track, scene, track.sOf(0, 160)); landmarks = buildLandmarks(track, scene); },
    () => { vegMeshes = buildVegetation(track, scene, { block: (x, z) => houses.blocks(x, z) }); },
    () => { map = new MiniMap(ground, $('mini'), $('mapFull'), houses); },
  ];
  for (let i = 0; i < steps.length; i++) { await steps[i](); progress(0.05 + (0.95 * (i + 1)) / steps.length); await nextFrame(); }
  // runs start at the door of the first house, facing out
  const H0 = houses.list[0];
  if (H0) { const p = H0.doorPoint('out', 2.4), c = H0.doorCenter(); home.x = p.x; home.z = p.z; home.yaw = Math.atan2(p.x - c.x, p.z - c.z); }
  fx = new Effects(scene);
  acid = new Acid(scene);
  dayNight = new DayNight({ scene, sun, hemi, sky: skyInfo, renderer, camera, far: QUALITY.far });
  player = new Player(scene, ground, houses, save.avatar);
  arsenal = new Arsenal(mods(save));
  pickups = new Pickups(scene); nades = new Grenades(scene);
  camp = new Camp(scene, ground, houses.list[0]); camp.refresh(save.camp);
  acid.onRock = (p) => { fx.burst(p, 10, 0x8a7a60, { speed: 3, life: 0.6, size: 0.2, grow: 1 }); const d = p.distanceTo(player.pos); if (d < 40) { sfx.rock(0.4 * (1 - d / 40)); shake = Math.max(shake, 0.4 * (1 - d / 15)); } };
  sfx = new Sfx();
  sfx.setPlatformMuted(Platform.muted());
  Platform.onSettings((s) => { if (s && 'muteAudio' in s) sfx.setPlatformMuted(!!s.muteAudio); });
  const store = () => Platform.save(save);
  avatarEd = new AvatarEditor($('panelAvatar'), { save, sfx, onPreview: (a) => player.setAvatar(a), onSave: () => { store(); refreshCoins(); }, onClose: () => openPanel('home'), toast });
  shopPanel = new ShopPanel($('panelShop'), { save, sfx, onSave: () => { store(); refreshCoins(); }, onWear: (slot, value) => { save.avatar[slot] = value; player.setAvatar(save.avatar); }, onClose: () => openPanel('home'), toast });
  campPanel = new CampPanel($('panelCamp'), { save, sfx, onBuy: () => { camp.refresh(save.camp); store(); refreshCoins(); }, onClose: () => openPanel('home'), toast });
  bindInput();
  window.addEventListener('resize', onResize); onResize();
  $('loading').classList.add('hidden');
  Platform.loadingStop();
  showTitle();
  if (DEBUG && params.has('panel')) openPanel(params.get('panel'));
  if (DEBUG && params.has('spin')) menuCam.spin = +params.get('spin');
  if (DEBUG && params.has('tab') && shopPanel) { shopPanel.tab = params.get('tab'); shopPanel.render(); }
  if (DEBUG && params.has('lineup')) lineup();
  if (DEBUG && params.has('inside')) insideView();
  if (DEBUG && params.has('cards')) { startRun(); run.wave = 4; run.W = waveSpec(4, Math.random, run.rules); player.hp = 40; showCards(); }
  if (DEMO) {
    startRun(params.get('mode') || 'classic');
    // fast-forward the fight without drawing, so a headless screenshot shows the middle of a wave
    const pre = +params.get('prewarm') || 0;
    for (let i = 0; i < pre * 30 && (state === 'play' || state === 'cards'); i++) { if (state === 'cards') pickCard(Math.floor(Math.random() * offer.length)); update(1 / 30); }
    console.log(`[demo] prewarmed ${pre}s: wave ${run.wave} kills ${run.kills} alive ${zombies.filter((z) => z.alive).length} hp ${Math.ceil(player.hp)} shots ${run.shots} hits ${run.hits}`);
  }
  console.log(`[houses] ${houses.list.length} built: ${houses.list.map((h) => `#${h.id + 1} (${h.cx.toFixed(0)}, ${h.cz.toFixed(0)}) floor ${h.floorY.toFixed(1)}`).join(', ')}`);
  last = performance.now();
  requestAnimationFrame(loop);
}

function makeScene() {
  scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xcfe6f2, 45, Math.min(QUALITY.far, 300));
  hemi = new THREE.HemisphereLight(0xe6f4ff, 0x4f6e38, 1.75); scene.add(hemi);
  sun = new THREE.DirectionalLight(0xfff0d6, 2.9); sun.position.set(55, 100, 35);
  if (QUALITY.shadows) {
    sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    const sc = sun.shadow.camera; sc.left = -45; sc.right = 45; sc.top = 45; sc.bottom = -45; sc.near = 1; sc.far = 320;
    sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.06;
  }
  scene.add(sun); scene.add(sun.target);
}

// ------------------------------------------------------------------ screens
function show(id) {
  for (const o of ['title', 'pause', 'dead', 'cards']) $(o).classList.toggle('hidden', o !== id);
  document.body.classList.toggle('playing', id === null);
}
function refreshCoins() { for (const el of document.querySelectorAll('.coinVal')) el.textContent = save.coins; }
function showTitle() {
  state = 'title';
  for (const z of zombies) z.dispose(); zombies = [];
  fx && fx.clear(); acid.clear();
  houses.reset();
  dayNight.set(false, true); ZOMBIE_MODS.speed = 1;
  pickups.clear(); nades.clear(); $('bossBar').classList.add('hidden');
  player.setGun(save.primary || 'pistol');
  // the avatar waits by the first house's door, facing the camera
  player.pos.set(home.x, ground.height(home.x, home.z), home.z); player.yaw = home.yaw; player.rig.root.visible = true;
  $('bestT').textContent = save.best ? `Best: wave ${save.best} \u00B7 ${save.kills} zombies defeated` : 'Fight off waves of the dead. Lock yourself in a safehouse when it gets bad.';
  renderHome();
  refreshCoins();
  closeMap();
  openPanel('home');
  show('title');
}
function openPanel(id) {
  if (panel === 'avatar' && id !== 'avatar') avatarEd.cancel();
  panel = id;
  for (const p of ['home', 'avatar', 'shop', 'how', 'camp']) $(`panel${p[0].toUpperCase()}${p.slice(1)}`).classList.toggle('hidden', p !== id);
  $('title').classList.toggle('editing', id === 'avatar');
  if (id === 'avatar') avatarEd.open();
  if (id === 'shop') shopPanel.open();
  if (id === 'camp') campPanel.open();
  if (id === 'home') renderHome();
  refreshCoins();
}
// the main page: modes, today's challenge, missions
function renderHome() {
  initDaily(save);
  const D = save.daily, nightsOpen = save.best >= NIGHTS_UNLOCK;
  $('btnNights').disabled = !nightsOpen;
  $('nightsSub').textContent = nightsOpen ? (save.bestNights ? `best wave ${save.bestNights} \u00B7 coins x2` : 'every wave a night \u00B7 coins x2') : `reach wave ${NIGHTS_UNLOCK} to unlock`;
  $('dailyMods').textContent = dailyMods().map((m) => m.name).join(' + ');
  $('dailySub').textContent = `${dailyMods().map((m) => m.desc).join(' \u00B7 ')}`;
  $('dailyGoal').innerHTML = D.claimed ? `Done today \u2714 best wave ${D.best}` : `Reach wave ${DAILY_GOAL}: <span class="coin"></span>${DAILY_REWARD + 25 * Math.min(10, D.streak)}`;
  $('dailyStreak').textContent = D.streak ? `\u{1F525} ${D.streak} day streak` : '';
  renderMissions($('missionList'));
}
function renderMissions(el) {
  el.innerHTML = save.missions.map((m) => `<div class="mis"><div class="misT">${missionText(m)}<span><span class="coin"></span>${m.reward}</span></div><div class="misBar"><i style="width:${Math.min(100, (100 * m.n) / m.goal)}%"></i></div><small>${Math.min(m.n, m.goal)} / ${m.goal}</small></div>`).join('');
}
// a mission done mid-run: coins are already added
function missionsDone(list) {
  for (const m of list) { run.done.push(m); sfx.mission(); toast(`Mission complete: ${missionText(m)} +${m.reward} coins`, 3); }
  if (list.length) Platform.save(save);
}
const modeName = (R) => (R.mode === 'nights' ? 'Endless Nights' : R.mode === 'daily' ? 'Daily Challenge' : 'Classic');
function startRun(mode = 'classic') {
  if (mode === 'nights' && save.best < NIGHTS_UNLOCK && !DEBUG) mode = 'classic';
  run.rules = rulesFor(mode);
  sfx.init();
  for (const z of zombies) z.dispose(); zombies = [];
  fx.clear(); acid.clear(); pickups.clear(); nades.clear();
  stats = newRunStats();
  arsenal = new Arsenal(null, run.rules.startGun || save.primary);
  applyLoadout();
  for (const w of arsenal.slots) if (w) w.ammo = w.G.mag; // start loaded
  player.setGun(arsenal.w.id);
  houses.reset();
  player.spawn(home.x, home.z, home.yaw);
  player.rig.root.visible = true;
  Object.assign(run, { wave: 0, W: null, queue: [], phase: 'break', toSpawn: 0, maxAlive: 0, spawnT: 0, breakT: 2.5, cardT: 0, kills: 0, shots: 0, hits: 0, coins: 0, burnT: 0, done: [] });
  run.grenades = run.rules.grenades ?? 1 + save.camp.bench;
  const from = DEBUG ? Math.max(1, +params.get('wave') || 1) : 1; // debug: start at a later wave
  run.wave = from - 1;
  dayNight.set(nightAt(run.rules, from), true); ZOMBIE_MODS.speed = run.rules.zombieSpeed;
  renderPicks();
  camera.fov = BASE_FOV; camera.updateProjectionMatrix();
  state = 'play';
  show(null);
  lockPointer();
  const R = run.rules;
  banner(R.mode === 'classic' ? 'Survive the outbreak!' : modeName(R), R.mode === 'daily' ? dailyMods().map((m) => m.name).join(' + ') : R.mode === 'nights' ? 'Every wave is a night. Coins x2.' : 'The cabin behind you is your camp: E door \u00B7 L lock', 3);
  Platform.gameplayStart();
}
// shop upgrades (permanent) and this run's cards, applied to the gun, health, speed and doors
function applyLoadout() {
  const M = mods(save), S = stats;
  const R = run.rules;
  arsenal.apply({ dmgMul: M.dmgMul * S.dmgMul * R.dmgMul, magAdd: M.magAdd + S.magAdd, reloadMul: M.reloadMul * S.reloadMul, rateMul: S.rateMul, headAdd: S.headAdd, pierce: S.pierce });
  player.maxHp = Math.round((100 + M.hpAdd + S.hpAdd) * R.playerHp);
  player.hp = Math.min(player.hp, player.maxHp);
  run.speedBase = M.speedMul * S.speedMul * R.playerSpeed;
  houses.setDoorStrength(M.doorMul * S.doorMul);
}
const adrenalineOn = () => stats.adrenaline && player.hp > 0 && player.hp < player.maxHp * 0.35;
function pauseGame() {
  if (state !== 'play') return;
  state = 'pause'; fireHeld = false;
  closeMap();
  show('pause');
  sfx.suspend(true);
  Platform.gameplayStop();
}
function resumeGame() {
  if (state !== 'pause') return;
  state = 'play'; show(null); sfx.suspend(false);
  lockPointer();
  last = performance.now();
  Platform.gameplayStart();
}
function gameOver() {
  state = 'dead'; fireHeld = false;
  closeMap();
  Platform.gameplayStop();
  const reached = Math.max(1, run.wave);
  const R = run.rules, key = R.mode === 'nights' ? 'bestNights' : 'best';
  let newBest = false, dailyBonus = 0; const prevBest = save.best;
  if (R.mode === 'daily') { const was = save.daily.best; dailyBonus = finishDaily(save, reached); newBest = reached > was; run.coins += dailyBonus; }
  else { newBest = reached > save[key]; save[key] = Math.max(save[key], reached); }
  save.kills += run.kills;
  missionsDone(trackMission(save, 'wave', { value: reached }));
  Platform.save(save);
  $('deadWave').textContent = `Wave ${reached}`;
  $('deadStats').textContent = `${run.kills} zombies defeated \u00B7 accuracy ${run.shots ? Math.round((100 * run.hits) / run.shots) : 0}%`;
  $('deadCoins').innerHTML = `<span class="coin"></span> +${run.coins} coins \u00B7 spend them in the Shop`;
  const bestNow = R.mode === 'daily' ? save.daily.best : save[key];
  $('deadBest').textContent = `${modeName(R)} \u00B7 ${newBest ? 'new best!' : `best: wave ${bestNow}`}${dailyBonus ? ` \u00B7 daily goal reached +${dailyBonus} coins` : ''}${R.mode === 'classic' && prevBest < NIGHTS_UNLOCK && reached >= NIGHTS_UNLOCK ? ' \u00B7 Endless Nights unlocked!' : ''}`;
  $('deadMissionsT').textContent = run.done.length ? `${run.done.length} mission${run.done.length > 1 ? 's' : ''} completed this run` : 'Missions';
  renderMissions($('deadMissions'));
  const picked = Object.values(stats.picks).reduce((a, b) => a + b, 0);
  $('deadStats').textContent += ` · ${picked} upgrade card${picked === 1 ? '' : 's'}`;
  if (document.pointerLockElement) document.exitPointerLock();
  setTimeout(() => { if (state === 'dead') show('dead'); }, 900);
}
function goHome() { Platform.gameplayStop(); showTitle(); }

let bannerT = 0;
function banner(title, sub = '', dur = 2) {
  $('bannerT').textContent = title; $('bannerS').textContent = sub;
  $('banner').classList.add('show'); bannerT = dur;
}
function toast(text, dur = 1.8) { const el = $('toast'); el.textContent = text; el.classList.add('show'); toastT = dur; }

// ------------------------------------------------------------------ waves: fight -> cleared -> pick a card -> break -> next wave
function startWave(n) {
  const W = waveSpec(n, Math.random, run.rules);
  run.wave = n; run.W = W; run.queue = W.queue.slice(); run.toSpawn = run.queue.length; run.phase = 'fight';
  run.maxAlive = Math.min(W.maxAlive, Platform.device === 'desktop' ? 40 : 20);
  run.spawnT = 0.5;
  ZOMBIE_MODS.speed = (W.night ? 1.15 : 1) * run.rules.zombieSpeed;
  dayNight.set(W.night);
  sfx.wave();
  const intro = W.intro && TYPES[W.intro];
  const title = `Wave ${n}${W.horde ? ' \u00B7 Horde!' : W.boss ? ' \u00B7 BOSS' : ''}`;
  if (W.boss) { banner(title, `${TYPES.boss.name} rises. ${TYPES.boss.tip}`, 4); sfx.roar(0.5); }
  else if (intro) banner(title, `New zombie: ${intro.name}. ${intro.tip}`, 3.6);
  else banner(title, n === 1 ? 'WASD move \u00B7 mouse aim \u00B7 click shoot \u00B7 R reload \u00B7 M map' : `${run.toSpawn} zombies incoming${W.night ? ' \u00B7 night: they are faster' : ''}`, 2.4);
}
function updateWaves(dt) {
  if (run.phase === 'break') {
    run.breakT -= dt;
    if (run.breakT <= 0) startWave(run.wave + 1);
    return;
  }
  if (run.phase === 'cleared') {
    run.cardT -= dt;
    if (run.cardT <= 0) showCards();
    return;
  }
  const alive = zombies.filter((z) => z.alive).length;
  if (run.queue.length) {
    run.spawnT -= dt;
    if (run.spawnT <= 0 && alive < run.maxAlive) {
      const type = run.queue[0];
      const camDir = camera.getWorldDirection(new THREE.Vector3());
      const at = findSpawn(ground, player, camDir, type === 'runner' ? 40 : type === 'boss' ? 24 : 30, type === 'runner' ? 66 : type === 'boss' ? 40 : 58, houses);
      if (at) { const z = new Zombie(type, scene, { hpMul: run.W.hpMul }); z.place(at.x, at.z, ground); zombies.push(z); run.queue.shift(); }
      run.spawnT = run.W.spawnGap * (0.6 + Math.random() * 0.8);
    }
    run.toSpawn = run.queue.length;
  } else if (alive === 0 && !zombies.length) {
    run.phase = 'cleared'; run.cardT = 1.5;
    const b = Math.round(waveBonus(run.wave) * (run.W.night ? 1.5 : 1) * stats.coinMul * run.rules.coinMul);
    save.coins += b; run.coins += b; sfx.coin();
    missionsDone(trackMission(save, 'wave', { value: run.wave }));
    if (run.W.night) missionsDone(trackMission(save, 'night'));
    Platform.save(save);
    banner(`Wave ${run.wave} cleared!`, `+${b} coins${run.W.night ? ' (night bonus)' : ''}`, 2);
  }
}
// three upgrade cards; the game waits while the player picks
function showCards() {
  offer = drawCards(stats, { hurt: 1 - player.hp / player.maxHp });
  if (!offer.length) { afterCard(); return; }
  state = 'cards'; fireHeld = false; aiming = false;
  if (document.pointerLockElement) document.exitPointerLock();
  $('cardsT').textContent = `Wave ${run.wave} cleared!`;
  $('cardRow').innerHTML = offer.map((c, i) => {
    const lvl = stats.picks[c.id] || 0;
    return `<button class="ucard ${c.rarity}" data-i="${i}"><span class="rar">${RARITY[c.rarity].name}</span><span class="ico">${c.icon}</span><b>${c.name}</b><span class="desc">${c.desc}</span><span class="lvl">${c.max < 99 ? `${lvl} / ${c.max}` : ''}</span><kbd>${i + 1}</kbd></button>`;
  }).join('');
  $('cards').classList.remove('hidden');
  $('banner').classList.remove('show'); bannerT = 0;
  sfx.card(0);
}
function pickCard(i) {
  const c = offer[i]; if (state !== 'cards' || !c) return;
  let heal = 0, repair = false;
  applyCard(stats, c, { heal: (n) => { heal += n; }, healFull: () => { heal = 1e9; }, doors: () => { repair = true; } });
  applyLoadout();
  player.hp = Math.min(player.maxHp, player.hp + heal);
  if (repair) for (const H of houses.list) { H.broken = false; H.hp = H.maxHp; }
  sfx.card(['common', 'rare', 'epic'].indexOf(c.rarity) + 1);
  toast(`${c.icon} ${c.name}`, 1.6);
  $('cards').classList.add('hidden');
  renderPicks();
  state = 'play'; last = performance.now();
  lockPointer();
  afterCard();
}
function afterCard() {
  run.phase = 'break'; run.breakT = 6;
  dropCrate();
  const nextNight = nightAt(run.rules, run.wave + 1), nowNight = run.W && run.W.night;
  if (nextNight && !nowNight && run.rules.night !== 'always') { dayNight.set(true); sfx.night(); banner('Night is falling', 'Zombies are faster in the dark, but pay 50% more. Find a safehouse?', 3); }
  else if (!nextNight && nowNight && run.rules.night !== 'always') { dayNight.set(false); sfx.dawn(); banner('Dawn', 'You survived the night', 2.2); }
}
function renderPicks() {
  $('picks').innerHTML = Object.entries(stats.picks).map(([id, n]) => { const c = cardById(id); return `<span title="${c.name}">${c.icon}${n > 1 ? `<small>${n}</small>` : ''}</span>`; }).join('');
}
const cardById = (id) => CARDS.find((c) => c.id === id);

// ------------------------------------------------------------------ combat
const _mz = new THREE.Vector3(), _c = new THREE.Vector3(), _sp = new THREE.Vector3();
function shoot() {
  player.muzzleWorld(_mz);
  const W = arsenal.w;
  const raw = W.fire({ cam: camera, ground, zombies, muzzle: _mz, fx, sfx, houses });
  if (!raw) return;
  run.shots++;
  player.recoil = 1;
  player.pitch = Math.min(1.2, player.pitch + W.G.kick);
  shake = Math.max(shake, W.G.pellets > 1 || W.id === 'rifle' ? 0.35 : 0.15);
  const adr = adrenalineOn() ? 1.35 : 1;
  // shotgun pellets: one hit (and one number) per zombie
  const byZ = new Map();
  for (const h of raw) { const g = byZ.get(h.z); if (g) { g.dmg += h.dmg; g.head = g.head || h.head; } else byZ.set(h.z, { ...h }); }
  for (const h of byZ.values()) {
    run.hits++;
    h.dmg *= adr;
    const killed = h.z.damage(h.dmg, h.dir);
    fx.burst(h.point, h.head ? 12 : 7, 0x4a3d30, { speed: 3.5, life: 0.5, size: 0.1, dir: h.dir, jitter: 0.3 }); // dry dust, no blood
    damageNumber(h.point, Math.round(h.dmg), h.head, killed);
    if (killed) { killReward(h.z, h.head, W.id); sfx.splat(); hitmark('kill'); if (stats.shock && h.head) shockwave(h.z); }
    else { sfx.hit(h.head); hitmark(h.head ? 'head' : 'body'); }
  }
}
function killReward(z, head, cause = '') {
  run.kills++;
  const c = Math.round(killCoins(z.T, head) * stats.coinMul * run.rules.coinMul * (run.W && run.W.night ? 1.5 : 1) * (z.T.boss && run.W ? Math.max(1, run.W.n / 10) : 1));
  missionsDone(trackMission(save, 'kill', { type: z.type, head, cause }));
  if (z.T.boss) missionsDone(trackMission(save, 'boss'));
  save.coins += c; run.coins += c;
  if (stats.lifesteal && player.hp > 0) player.hp = Math.min(player.maxHp, player.hp + stats.lifesteal);
  // drops: a brute always leaves a medkit; the boss a pile of everything
  const r = Math.random(), x = z.pos.x, zz = z.pos.z, near = (k) => pickups.spawn(k, x + (Math.random() - 0.5) * 2.5, zz + (Math.random() - 0.5) * 2.5, ground);
  if (z.T.boss) {
    for (const k of ['med', 'med', 'ammo', 'ammo', 'grenade', 'grenade', 'grenade']) near(k);
    sfx.bossDown(); shake = 1.4;
    fx.burst(z.center(new THREE.Vector3()), 50, 0xd84aff, { speed: 8, life: 0.9, size: 0.25, up: 2 });
    banner(`${z.T.name} is down!`, `+${c} coins`, 3.5);
  } else if (z.T.doorDmg) near('med');
  else if (r < 0.06) near('med');
  else if (r < 0.14 && arsenal.primary) near('ammo');
  else if (r < 0.18) near('grenade');
}
// after every wave a supply crate parachutes in nearby: a gun (not the one you carry) and 2 grenades
function dropCrate() {
  for (let k = 0; k < 40; k++) {
    const radio = save.camp.radio, a = Math.random() * Math.PI * 2, r = radio > 1 ? 8 + Math.random() * 6 : radio ? 12 + Math.random() * 10 : 20 + Math.random() * 18, x = player.pos.x + Math.sin(a) * r, z = player.pos.z + Math.cos(a) * r;
    if (!ground.dry(x, z) || houses.near(x, z, 3)) continue;
    const choices = PRIMARIES.filter((g) => !arsenal.primary || arsenal.primary.id !== g);
    pickups.spawn('crate', x, z, ground, { gun: choices[Math.floor(Math.random() * choices.length)], grenades: 2 + radio });
    sfx.flare(); toast('Supply drop incoming! Follow the beam', 2.5);
    return true;
  }
  return false;
}
// walking over a pickup; false leaves it on the ground
function takePickup(P) {
  if (state !== 'play') return false;
  if (P.kind === 'med') { if (player.hp >= player.maxHp) return false; player.hp = Math.min(player.maxHp, player.hp + 35); sfx.heal(); toast('+35 health', 1); return true; }
  if (P.kind === 'ammo') { const w = arsenal.primary; if (!w || !w.addAmmo(Math.ceil(w.G.reserve * 0.4))) return false; sfx.pickup(); toast(`${w.G.name} ammo`, 1); return true; }
  if (P.kind === 'grenade') { if (run.grenades >= MAX_NADES) return false; run.grenades++; sfx.pickup(); toast('+1 grenade (G to throw)', 1.2); return true; }
  if (P.kind === 'crate') {
    const got = arsenal.give(P.gun); player.setGun(arsenal.w.id);
    run.grenades = Math.min(MAX_NADES, run.grenades + P.grenades);
    missionsDone(trackMission(save, 'crate'));
    sfx.buy(); fx.burst(new THREE.Vector3(P.x, P.y + 0.6, P.z), 16, 0xffe36a, { speed: 4, life: 0.5, size: 0.1 });
    toast(got === 'new' ? `${GUNS[P.gun].name}! (1/2 or Q to switch) +${P.grenades} grenades` : `${GUNS[P.gun].name} ammo refilled +${P.grenades} grenades`, 2.6);
    return true;
  }
  return false;
}
function crateLanded(P) {
  const d = Math.hypot(P.x - player.pos.x, P.z - player.pos.z);
  if (d < 60) sfx.crate();
  fx.burst(new THREE.Vector3(P.x, P.y + 0.2, P.z), 14, 0xb89a6a, { speed: 3, life: 0.6, size: 0.18 });
}
function throwGrenade() {
  if (run.grenades <= 0) { sfx.deny(); toast('No grenades', 0.9); return; }
  run.grenades--;
  const d = camera.getWorldDirection(new THREE.Vector3());
  const from = new THREE.Vector3(player.pos.x + d.x * 0.6, player.pos.y + 1.6, player.pos.z + d.z * 0.6);
  nades.throw(from, d); sfx.pin();
}
function switchGun(i) { if ((i === 'swap' ? arsenal.swap() : arsenal.select(i))) { player.setGun(arsenal.w.id); sfx.swap(); } }
// Shock Rounds: a headshot kill blasts the zombies around it back
function shockwave(src) {
  const p = src.center(new THREE.Vector3());
  fx.burst(p, 24, 0x9ad8ff, { speed: 7, life: 0.4, size: 0.12, up: 0.4 });
  for (const o of zombies) {
    if (o === src || !o.alive || o.rise > 0) continue;
    const dx = o.pos.x - src.pos.x, dz = o.pos.z - src.pos.z, d = Math.hypot(dx, dz);
    if (d < 3.5 && d > 1e-3) { const dir = new THREE.Vector3(dx / d, 0, dz / d); o.knock.addScaledVector(dir, 7 * o.T.knock); if (o.damage(30, null)) killReward(o, false, 'shock'); }
  }
}
// a bloater bursts: hurts the player and other zombies nearby, and hits doors
function explosion(z) { blast(z.center(new THREE.Vector3()), z.T.explode, z); }
const NADE = { radius: 5, dmg: 30, zdmg: 260, door: 120 };
// an explosion at p: E = { radius, dmg (player), zdmg (zombies), door }; src is the zombie that burst, if any
function blast(p, E, src = null) {
  const z = { pos: new THREE.Vector3(p.x, p.y, p.z) };
  fx.burst(p, 40, 0xffb040, { speed: 9, life: 0.55, size: 0.24, up: 2 });
  fx.burst(p, 24, 0xc8e040, { speed: 4, life: 1, size: 0.35, grow: 1.6, grav: -1 });
  fx.smoke(p, 0x6a6a3a);
  const dp = Math.hypot(z.pos.x - player.pos.x, z.pos.z - player.pos.z);
  sfx.explode(Math.max(0.15, 1 - dp / 60)); shake = Math.max(shake, 1.2 * Math.max(0, 1 - dp / 25));
  if (state === 'play' && dp < E.radius && !houses.segBlocked(z.pos, player.pos)) zombieAttack(src, E.dmg * (1 - 0.6 * dp / E.radius));
  for (const o of zombies) {
    if (o === src || !o.alive || o.rise > 0.5) continue;
    const dx = o.pos.x - z.pos.x, dz = o.pos.z - z.pos.z, d = Math.hypot(dx, dz);
    if (d >= E.radius || houses.segBlocked(z.pos, o.pos)) continue;
    const dir = new THREE.Vector3(dx / (d || 1), 0, dz / (d || 1));
    o.knock.addScaledVector(dir, 6 * (1 - d / E.radius) * o.T.knock);
    if (o.damage(E.zdmg * (1 - 0.5 * d / E.radius), null)) killReward(o, false, src ? 'bloater' : 'grenade');
  }
  for (const H of houses.list) { const c = H.doorCenter(); if (!H.open && !H.broken && Math.hypot(c.x - z.pos.x, c.z - z.pos.z) < E.radius) zombieDoor(H, H.hitDoor(E.door), 'hit'); }
}
// events from the zombies' AI
const zev = {
  spit: (z, from, pl) => { acid.launch(from, pl, z.T.ranged.dmg); const d = z.pos.distanceTo(player.pos); if (d < 35) sfx.spit(0.3 * (1 - d / 35)); },
  explode: (z) => explosion(z),
  roar: (z) => { const d = z.pos.distanceTo(player.pos); if (d < 45) { sfx.roar(0.45 * (1 - d / 45)); shake = Math.max(shake, 0.25 * (1 - d / 45)); } },
  // the boss
  phase: (z, ph) => { sfx.roar(0.6); shake = Math.max(shake, 0.6); banner(ph === 2 ? 'It is throwing rocks!' : 'It is enraged!', ph === 2 ? 'And it calls more dead out of the ground' : 'Faster, and it charges', 2.4); },
  windup: (z) => { const d = z.pos.distanceTo(player.pos); sfx.windup(Math.max(0.1, 0.5 * (1 - d / 40))); },
  slam: (z) => {
    const S = z.T.slam, d = Math.hypot(z.pos.x - player.pos.x, z.pos.z - player.pos.z);
    sfx.slam(Math.max(0.2, 1 - d / 60)); shake = Math.max(shake, 1.4 * Math.max(0, 1 - d / 22));
    for (let k = 0; k < 24; k++) { const a = (k / 24) * Math.PI * 2; fx.burst(new THREE.Vector3(z.pos.x + Math.sin(a) * 2.2, z.pos.y + 0.2, z.pos.z + Math.cos(a) * 2.2), 2, 0x8a7a5a, { speed: 7, life: 0.5, size: 0.2, up: 0.5, dir: new THREE.Vector3(Math.sin(a), 0.2, Math.cos(a)) }); }
    if (state === 'play' && d < S.radius && player.onGround) zombieAttack(z, S.dmg * (1 - 0.5 * d / S.radius)); // jump to dodge it
  },
  rock: (z, from, dmg) => { acid.launch(from, player, dmg, 'rock'); const d = z.pos.distanceTo(player.pos); sfx.rock(Math.max(0.15, 0.5 * (1 - d / 50))); },
  summon: (z, n) => {
    for (let k = 0; k < n; k++) {
      const a = Math.random() * Math.PI * 2, r = 5 + Math.random() * 7, x = z.pos.x + Math.sin(a) * r, zz = z.pos.z + Math.cos(a) * r;
      if (!ground.dry(x, zz) || houses.near(x, zz, 2)) continue;
      const w = new Zombie(Math.random() < 0.25 ? 'runner' : 'walker', scene, { hpMul: run.W ? run.W.hpMul : 1 }); w.place(x, zz, ground); zombies.push(w);
    }
    sfx.roar(0.5);
  },
};
function acidHit(dmg, burn) {
  if (state !== 'play') return;
  if (burn) { player.damage(dmg); run.burnT -= 1 / 60; if (run.burnT <= 0) { run.burnT = 0.35; sfx.sizzle(); $('hurt').classList.remove('on'); void $('hurt').offsetWidth; $('hurt').classList.add('on'); } if (player.hp <= 0) gameOver(); }
  else { sfx.splash(0.35); zombieAttack(null, dmg); }
}
function hitmark(kind) { const el = $('hitmark'); el.className = `show ${kind}`; hitmarkT = 0.15; }
function damageNumber(p, n, head, kill) {
  _sp.copy(p).project(camera);
  if (_sp.z > 1) return;
  const el = document.createElement('div');
  el.className = `dmg${head ? ' head' : ''}${kill ? ' kill' : ''}`;
  el.textContent = n;
  el.style.left = `${(_sp.x * 0.5 + 0.5) * 100}%`; el.style.top = `${(-_sp.y * 0.5 + 0.5) * 100}%`;
  $('dmgLayer').appendChild(el);
  setTimeout(() => el.remove(), 700);
}
function zombieAttack(z, dmg) {
  if (state !== 'play') return;
  player.damage(dmg);
  sfx.hurt(); shake = 0.5;
  $('hurt').classList.remove('on'); void $('hurt').offsetWidth; $('hurt').classList.add('on');
  if (player.hp <= 0) gameOver();
}
// a zombie opened, hit or broke a door
function zombieDoor(H, broke, kind) {
  const c = H.doorCenter(), d = Math.hypot(c.x - player.pos.x, c.z - player.pos.z), near = d < 30;
  if (kind === 'open' && near) { sfx.door(true); if (houses.houseOf(player.pos.x, player.pos.z) === H) toast('They opened the door! Lock it with L'); }
  if (kind === 'hit' && near) { sfx.thud(0.6 * (1 - d / 30)); if (!broke) shake = Math.max(shake, 0.12); }
  if (broke && near) { sfx.breakDoor(); toast('The door broke! Hold E at the door to repair it', 2.6); }
}

// ------------------------------------------------------------------ doors: E open / close (hold to repair), L lock / unlock
function bodies() { const b = [player.pos]; for (const z of zombies) if (z.alive) b.push(z.pos); return b; }
function useDoor() {
  const H = houses.doorNear(player.pos); if (!H || H.broken) return;
  if (H.locked) { sfx.deny(); toast('Locked. Press L to unlock'); return; }
  if (H.open && !houses.doorwayClear(H, bodies())) { sfx.deny(); toast('Something is in the doorway'); return; }
  H.open = !H.open; sfx.door(H.open);
}
function lockDoor() {
  const H = houses.doorNear(player.pos); if (!H) return;
  if (H.broken) { sfx.deny(); toast('The door is broken. Hold E to repair it'); return; }
  if (H.open) { if (!houses.doorwayClear(H, bodies())) { sfx.deny(); toast('Something is in the doorway'); return; } H.open = false; sfx.door(false); }
  H.locked = !H.locked; sfx.lock(H.locked); toast(H.locked ? 'Door locked' : 'Door unlocked', 1.2);
}
function updateDoorPrompt(dt) {
  const H = houses.doorNear(player.pos), el = $('prompt');
  if (!H) { el.classList.remove('show'); return; }
  let txt;
  if (H.broken) {
    if (keys.KeyE) { if (Math.floor(H.repairT * 6) !== Math.floor((H.repairT + dt) * 6)) sfx.repair(); if (H.repairStep(dt)) { sfx.door(false); toast('Door repaired'); } }
    else H.repairT = Math.max(0, H.repairT - dt * 2);
    txt = `<b>Door broken</b> \u00B7 hold <kbd>E</kbd> to repair <span class="bar"><i style="width:${(H.repairT / 2.5) * 100}%"></i></span>`;
  } else if (H.locked) txt = `<b>&#128274; Locked</b> \u00B7 <kbd>L</kbd> unlock`;
  else txt = `<kbd>E</kbd> ${H.open ? 'close' : 'open'} door \u00B7 <kbd>L</kbd> lock`;
  if (!H.broken && H.hp < H.maxHp) txt += ` <span class="bar door"><i style="width:${(H.hp / H.maxHp) * 100}%"></i></span>`;
  el.innerHTML = txt; el.classList.add('show');
}

// ------------------------------------------------------------------ debug views
// every zombie model variant in front of a close camera
function lineup() {
  startRun();
  run.breakT = 1e9; player.maxHp = player.hp = 1e9;
  const n = +params.get('lineup') > 1 ? +params.get('lineup') : 8;
  const fx = Math.sin(player.yaw), fz = Math.cos(player.yaw), rx = -fz, rz = fx;
  for (let i = 0; i < n; i++) {
    const side = (i - (n - 1) / 2) * 1.25, d = 6 + Math.abs(side) * 0.15;
    const kind = params.get('kind') === 'all' ? KINDS[i % KINDS.length] : params.get('kind') || 'walker';
    const z = new Zombie(kind, scene);
    scene.remove(z.rig.root); z.rig = buildZombieRig(i, TYPES[kind].scale, kind); z.size = z.baseSize = TYPES[kind].scale; scene.add(z.rig.root); // a fixed variant so every model shows once
    z.place(player.pos.x + fx * d + rx * side, player.pos.z + fz * d + rz * side, ground);
    z.rise = 0; z.T = { ...z.T, speed: 0.0001, reach: 0, dmg: 0, charge: null, ranged: null, explode: null };
    zombies.push(z);
  }
  const mid = new THREE.Vector3(player.pos.x + fx * 6, 0, player.pos.z + fz * 6);
  const k = +params.get('near') || 3.2, off = +params.get('off') || 0;
  fixedCam = { pos: new THREE.Vector3(mid.x - fx * k + rx * off, 0, mid.z - fz * k + rz * off), at: new THREE.Vector3(mid.x + rx * off, 0, mid.z + rz * off) };
  fixedCam.pos.y = ground.height(fixedCam.pos.x, fixedCam.pos.z) + 1.5; fixedCam.at.y = ground.height(mid.x, mid.z) + 1.2;
  player.rig.root.visible = false; $('hud').style.display = 'none';
  for (let i = 0; i < 20; i++) update(1 / 30);
}
// the player inside the first house, looking at the door (zombies outside if &z=N)
function insideView() {
  startRun();
  run.breakT = 1e9; player.maxHp = player.hp = 1e9;
  const H = houses.list[0]; if (!H) return;
  const p = H.doorPoint('in', +params.get('inside') || 2.2), c = H.doorCenter();
  player.spawn(p.x, p.z, Math.atan2(c.x - p.x, c.z - p.z));
  if (params.has('locked')) H.locked = true;
  if (params.has('open')) H.open = true;
  const n = +params.get('z') || 0, out = H.doorPoint('out', 4);
  for (let i = 0; i < n; i++) { const z = new Zombie('walker', scene); z.place(out.x + (i % 3 - 1) * 1.2, out.z + Math.floor(i / 3) * 1.2, ground); z.rise = 0; zombies.push(z); }
  if (params.has('outside')) { const q = H.doorPoint('out', +params.get('outside') || 6); player.spawn(q.x, q.z, Math.atan2(c.x - q.x, c.z - q.z)); }
  for (let i = 0; i < (+params.get('t') || 1) * 30; i++) update(1 / 30);
  console.log(`[inside] door open ${H.open} locked ${H.locked} broken ${H.broken} hp ${H.hp} zombies inside ${zombies.filter((z) => H.inside(z.pos.x, z.pos.z)).length}`);
}
let fixedCam = null;

// demo bot (debug only)
function demoBot(inp) {
  let best = null, bd = 1e9;
  for (const z of zombies) { if (!z.alive || z.rise > 0.5) continue; const d = z.pos.distanceTo(player.pos); if (d < bd) { bd = d; best = z; } }
  inp.mx = 0; inp.mz = 0;
  if (!best) { player.yaw += 0.01; return; }
  aimAt(player, camera, best.center(_c));
  camera.updateMatrixWorld();
  const d = camera.getWorldDirection(_sp), h = best.hitTest(camera.position, d, 200);
  if (bd < 6) inp.mz = -1; // back off
  if (h && ground.ray(camera.position, d, 3.2, h.t) < 0 && houses.rayHit(camera.position, d, 3.2, h.t) < 0 && bd < 60) fireQueued = true;
}

// ------------------------------------------------------------------ loop
function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  time += dt;
  if (state === 'play' || state === 'dead') { const n = DEMO ? Math.max(1, +params.get('sim') || 1) : 1; for (let i = 0; i < n; i++) update(dt); }
  else if (state === 'title') titleCam(dt);
  if (DEMO && state === 'cards') pickCard(Math.floor(Math.random() * offer.length));
  if (dayNight) dayNight.update(dt);
  if (skyInfo) { skyInfo.sky.position.set(camera.position.x, 0, camera.position.z); skyInfo.clouds.position.x = Math.sin(time * 0.01) * 40; }
  if (landmarks) landmarks.update(time, dt, camera.position);
  if (waterInfo) { waterInfo.waves(time); if (waterInfo.tex) waterInfo.tex.offset.y -= dt * 1.4; }
  if (fx) fx.update(dt);
  cullVeg(dt, camera.position);
  renderer.render(scene, camera);
  if (bannerT > 0) { bannerT -= dt; if (bannerT <= 0) $('banner').classList.remove('show'); }
  if (toastT > 0) { toastT -= dt; if (toastT <= 0) $('toast').classList.remove('show'); }
  if (DEBUG) { loop.n = (loop.n || 0) + 1; loop.t = (loop.t || 0) + dt; if (loop.t > 1) { $('fps').textContent = `${Math.round(loop.n / loop.t)} fps \u00B7 ${zombies.length} z \u00B7 ${renderer.info.render.calls} calls`; loop.n = 0; loop.t = 0; } }
}
// main page: the camera looks at the avatar standing in front of the safehouse, framed to the right of the menu
function titleCam(dt) {
  player.idle(dt);
  houses.update(dt, null);
  scene.fog.near = 40; scene.fog.far = 320;
  const edit = panel === 'avatar', wide = camera.aspect > 1.15;
  if (!menuCam.drag && !(DEBUG && params.has('spin'))) menuCam.spin *= Math.max(0, 1 - dt * 0.6);
  const dist = edit ? 2.7 : 3.9, a = player.yaw + Math.sin(time * 0.18) * 0.3 + menuCam.spin;
  const P = player.pos, cx = P.x + Math.sin(a) * dist, cz = P.z + Math.cos(a) * dist;
  camera.position.set(cx, Math.max(P.y + (edit ? 1.35 : 1.55), ground.height(cx, cz) + 0.5), cz);
  const fx = (P.x - cx) / dist, fz = (P.z - cz) / dist, rx = -fz, rz = fx, off = wide ? dist * (edit ? 0.42 : 0.36) : 0;
  camera.lookAt(P.x - rx * off, P.y + (edit ? 1.15 : 1.05), P.z - rz * off);
}
function update(dt) {
  [scene.fog.near, scene.fog.far] = dayNight.fog();
  const inp = { mx: (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0), mz: (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0), sprint: !!(keys.ShiftLeft || keys.ShiftRight), jump: !!keys.Space };
  if (state === 'play') {
    if (DEMO) demoBot(inp);
    player.speedMul = run.speedBase * (adrenalineOn() ? 1.35 : 1);
    if (stats.regen && player.hp > 0) player.hp = Math.min(player.maxHp, player.hp + stats.regen * dt);
    player.update(dt, inp);
    arsenal.w.update(dt);
    if ((fireQueued || (fireHeld && arsenal.w.G.auto)) && !arsenal.w.reloading) shoot();
    fireQueued = false;
    updateWaves(dt);
    updateDoorPrompt(dt);
  } else { player.update(dt, { mx: 0, mz: 0 }); $('prompt').classList.remove('show'); }
  // zombies
  for (const z of zombies) {
    z.update(dt, player, zombies, ground, zombieAttack, houses, zombieDoor, zev);
    if (z.alive && z.rise === 0) {
      z.groanT -= dt;
      if (z.groanT <= 0) { z.groanT = 4 + Math.random() * 6; const d = z.pos.distanceTo(player.pos); if (d < 28 && groanCool <= 0) { if (z.T.gait === 'run') sfx.scream(0.12 * (1 - d / 28)); else sfx.groan(0.14 * (1 - d / 28)); groanCool = 0.7; } }
      if (z.fuse >= 0) { z.beepT = (z.beepT || 0) - dt; if (z.beepT <= 0) { z.beepT = 0.16; sfx.fuse(); } }
    }
    if (z.rise > 0.9 && Math.random() < 0.3) fx.burst(_c.set(z.pos.x, z.pos.y + 0.1, z.pos.z), 1, 0x6b5a3e, { speed: 2, life: 0.5, size: 0.14 });
  }
  groanCool -= dt;
  acid.update(dt, player, ground, houses, fx, acidHit);
  pickups.update(dt, player, ground, takePickup, crateLanded);
  camp.update(dt, zombies, houses, fx, sfx, (z, dmg, dir) => { if (z.damage(dmg, dir)) killReward(z, false, 'turret'); }, state === 'play');
  if (state === 'play' && save.camp.med && player.hp > 0 && player.hp < player.maxHp && houses.houseOf(player.pos.x, player.pos.z) === houses.list[0]) player.hp = Math.min(player.maxHp, player.hp + MED_HPS[save.camp.med] * dt);
  nades.update(dt, ground, houses, (v) => sfx.bounce(v), (p) => blast(p, NADE));
  for (let i = zombies.length - 1; i >= 0; i--) {
    const z = zombies[i];
    if (z.dead) { fx.smoke(z.center(_c), 0x5e584c); z.dispose(); zombies.splice(i, 1); }
  }
  houses.update(dt, player.pos);
  // camera
  const fov = aiming ? arsenal.w.G.zoom : BASE_FOV;
  if (Math.abs(camera.fov - fov) > 0.1) { camera.fov += (fov - camera.fov) * Math.min(1, dt * 14); camera.updateProjectionMatrix(); }
  player.placeCamera(camera);
  if (fixedCam) { camera.position.copy(fixedCam.pos); camera.lookAt(fixedCam.at); }
  if (shake > 0) { camera.position.x += (Math.random() - 0.5) * shake * 0.25; camera.position.y += (Math.random() - 0.5) * shake * 0.25; shake = Math.max(0, shake - dt * 2.5); }
  if (QUALITY.shadows) { sun.target.position.copy(player.pos); sun.position.set(player.pos.x + 55, player.pos.y + 100, player.pos.z + 35); }
  // HUD
  const alive = zombies.filter((z) => z.alive).length;
  $('hpFill').style.width = `${(player.hp / player.maxHp) * 100}%`;
  $('hpText').textContent = Math.ceil(player.hp);
  $('ammo').innerHTML = arsenal.w.reloading ? '<small>Reloading...</small>' : `${arsenal.w.ammo}<small> / ${arsenal.w.reserve === Infinity ? '\u221E' : arsenal.w.reserve}</small>`;
  $('reload').style.width = arsenal.w.reloading ? `${(1 - arsenal.w.reloadT / arsenal.w.G.reload) * 100}%` : '0';
  const night = run.W ? run.W.night && run.phase === 'fight' : false;
  $('waveT').textContent = run.phase === 'fight' ? `Wave ${run.wave}${night ? ' ☾' : ''}` : run.wave ? `Wave ${run.wave + (run.phase === 'break' ? 1 : 0)}` : 'Get ready';
  $('leftT').textContent = run.phase === 'fight' ? `${alive + run.toSpawn} zombies left` : run.phase === 'break' ? `starts in ${Math.ceil(run.breakT)}${nightAt(run.rules, run.wave + 1) ? ' · night ☾' : ''}` : '';
  $('hpFill').classList.toggle('adr', adrenalineOn());
  // guns, grenades, the way to the nearest supply drop, the boss's health
  $('gunName').textContent = arsenal.w.G.name;
  $('slots').innerHTML = arsenal.slots.map((w, i) => w ? `<span class="${i === arsenal.cur ? 'on' : ''}">${i + 1} ${w.G.name}</span>` : '').join('');
  $('nades').textContent = `\u25CF ${run.grenades} grenade${run.grenades === 1 ? '' : 's'} (G)`;
  let crate = null, cd = 1e9;
  for (const c of pickups.crates) { const d = Math.hypot(c.x - player.pos.x, c.z - player.pos.z); if (d < cd) { cd = d; crate = c; } }
  $('dropT').classList.toggle('hidden', !crate);
  if (crate) { const a = Math.atan2(crate.x - player.pos.x, crate.z - player.pos.z) - player.yaw; $('dropArrow').style.transform = `rotate(${-a}rad)`; $('dropD').textContent = `Supply drop ${Math.round(cd)} m`; }
  const boss = zombies.find((z) => z.T.boss && z.alive);
  $('bossBar').classList.toggle('hidden', !boss);
  if (boss) { $('bossFill').style.width = `${(100 * boss.hp) / boss.maxHp}%`; $('bossName').textContent = `${boss.T.name} \u00B7 phase ${boss.phase}`; }
  $('killsT').textContent = `${run.kills}`;
  $('runCoins').textContent = save.coins;
  const inH = houses.houseOf(player.pos.x, player.pos.z);
  $('safeT').textContent = inH ? (inH.broken ? 'Safehouse: door broken!' : inH.locked ? 'Safehouse: locked \u2714' : 'Safehouse: door unlocked') : '';
  if (hitmarkT > 0) { hitmarkT -= dt; if (hitmarkT <= 0) $('hitmark').className = ''; }
  const marks = pickups.crates.map((c) => ({ x: c.x, z: c.z, color: '#ffe36a', label: 'Supply drop' }));
  map.drawMini(player, zombies, dayNight.night ? TOWER_RANGE[save.camp.tower] : 0, marks); // at night only nearby zombies show
  fx.setLight(1 - 0.6 * dayNight.k);
  if (map.open) map.drawFull(player, zombies, marks);
  if (DEMO) { update.logT = (update.logT || 0) + dt; if (update.logT > 3) { update.logT = 0; console.log(`[demo] wave ${run.wave} kills ${run.kills} alive ${alive} hp ${Math.ceil(player.hp)} shots ${run.shots} hits ${run.hits}`); } }
}

function cullVeg(dt, cam) {
  cullT -= dt;
  if (cullT > 0) return;
  cullT = 0.3;
  const far = Math.min(QUALITY.far, 300);
  for (const m of vegMeshes) {
    const bs = m.boundingSphere;
    if (!bs) continue;
    const d = bs.center.distanceTo(cam) - bs.radius;
    if (m.userData.lod === 'hi') m.visible = d < 60;
    else if (m.userData.lod === 'lo') m.visible = d >= 60 && d < far;
    else if (m.userData.lod === 'cover') m.visible = d < 120;
    else m.visible = d < Math.min(260, far);
  }
  const gf = scene.fog.far + 20;
  for (const m of groundTiles) { const bs = m.geometry.boundingSphere; m.visible = bs.center.distanceTo(cam) - bs.radius < gf; }
}

// ------------------------------------------------------------------ input
function lockPointer() {
  if (DEMO || Platform.device !== 'desktop') return;
  const cv = renderer.domElement;
  try { const p = cv.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* not allowed yet */ }
}
function openMap() { map.open = true; $('mapWrap').classList.remove('hidden'); }
function closeMap() { if (!map) return; map.open = false; $('mapWrap').classList.add('hidden'); }
function bindInput() {
  const cv = renderer.domElement;
  window.addEventListener('keydown', (e) => {
    keys[e.code] = true;
    if (state === 'play') {
      if (e.code === 'KeyR') arsenal.w.startReload(sfx);
      if (e.code === 'KeyM') { if (map.open) closeMap(); else openMap(); }
      if (e.code === 'KeyP') pauseGame();
      if (e.code === 'KeyE' && !e.repeat) useDoor();
      if (e.code === 'KeyL' && !e.repeat) lockDoor();
      if (e.code === 'KeyG' && !e.repeat) throwGrenade();
      if (e.code === 'KeyQ' && !e.repeat) switchGun('swap');
      if (e.code === 'Digit1') switchGun(0);
      if (e.code === 'Digit2') switchGun(1);
      if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
    } else if (state === 'pause' && (e.code === 'KeyP' || e.code === 'Enter')) resumeGame();
    else if (state === 'cards' && /^Digit[1-3]$/.test(e.code)) pickCard(+e.code.slice(5) - 1);
    else if (state === 'title') { if (e.code === 'Enter' && panel === 'home') startRun('classic'); if (e.code === 'Escape' && panel !== 'home') openPanel('home'); }
  });
  window.addEventListener('keyup', (e) => { keys[e.code] = false; });
  window.addEventListener('blur', () => { for (const k in keys) keys[k] = false; fireHeld = false; aiming = false; if (state === 'play' && !DEMO) pauseGame(); });
  document.addEventListener('pointerlockchange', () => {
    if (!document.pointerLockElement && state === 'play' && !DEMO) pauseGame(); // Esc frees the mouse: pause
  });
  document.addEventListener('mousemove', (e) => {
    if (state !== 'play' || document.pointerLockElement !== cv) return;
    const sens = (aiming ? 0.0022 * (arsenal.w.G.zoom / BASE_FOV) : 0.0022) * (save.sens || 1);
    player.yaw -= e.movementX * sens;
    player.pitch = Math.max(-1.1, Math.min(1.2, player.pitch - e.movementY * sens));
  });
  cv.addEventListener('mousedown', (e) => {
    if (state !== 'play') return;
    if (document.pointerLockElement !== cv) { lockPointer(); return; }
    if (e.button === 0) { fireHeld = true; fireQueued = true; }
    if (e.button === 2) aiming = true;
  });
  window.addEventListener('mouseup', (e) => { if (e.button === 0) fireHeld = false; if (e.button === 2) aiming = false; });
  cv.addEventListener('contextmenu', (e) => e.preventDefault());
  cv.addEventListener('wheel', (e) => { if (state === 'play') switchGun('swap'); }, { passive: true });
  // main page: drag to turn the camera around the avatar
  cv.addEventListener('pointerdown', (e) => { if (state === 'title') menuCam.drag = { x: e.clientX, s: menuCam.spin }; });
  window.addEventListener('pointermove', (e) => { if (menuCam.drag) menuCam.spin = menuCam.drag.s + (e.clientX - menuCam.drag.x) * 0.008; });
  window.addEventListener('pointerup', () => { menuCam.drag = null; });
  const click = (id, fn) => $(id).addEventListener('click', (e) => { e.preventDefault(); sfx.init(); fn(); });
  click('btnPlay', () => startRun('classic'));
  click('btnNights', () => startRun('nights'));
  click('btnDaily', () => startRun('daily'));
  click('btnCamp', () => openPanel('camp'));
  click('btnAvatar', () => openPanel('avatar'));
  click('btnShop', () => openPanel('shop'));
  click('btnHow', () => openPanel('how'));
  click('howBack', () => openPanel('home'));
  click('btnResume', resumeGame);
  click('btnQuit', goHome);
  click('btnRetry', () => startRun(run.rules.mode));
  click('btnHome', goHome);
  click('btnDeadShop', () => { goHome(); openPanel('shop'); });
  click('btnMute', () => { sfx.setMuted(!sfx.muted); $('btnMute').classList.toggle('off', sfx.muted); });
  $('mapWrap').addEventListener('click', closeMap);
  $('cardRow').addEventListener('click', (e) => { const b = e.target.closest('.ucard'); if (b) pickCard(+b.dataset.i); });
}
function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

boot();
