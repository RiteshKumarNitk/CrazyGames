// Island Outbreak: wave-based zombie survival on the Island Rush island.
// Island, survivor avatar, 6 guns, grenades, pickups and supply drops, 5 zombie types and a boss every
// 10th wave, the wave table, day and night, upgrade cards after every wave, safehouses with lockable doors, coins, shop, avatar editor, minimap and full map.
import * as THREE from 'three';
import { makeMaterials } from './island/util.js';
import { setWorldEnvironment, setWorldLight, setWorldWet } from './env/pbr.js';
import { WaterMirror } from './env/reflect.js';
import { setRimLight, setRimQuality, RIM, RIM_U } from './env/rim.js';
import { Track, ISLAND1, CAMP } from './island/track.js';
import { buildTerrain, buildRoad, buildStreets, buildWater, buildProps, buildVegetation, buildSky, buildLandmarks, QUALITY } from './island/world.js';
import { setCityGlow } from './facade.js';
import { Platform, GAME_VERSION } from './sdk.js';
import { Telemetry, waveType } from './telemetry.js';
import { Ground, aimAt } from './ground.js';
import { Player } from './player.js';
import { Zombie, findSpawn, findAhead, spawnOk, Acid, TYPES, ZOMBIE_MODS, Corpses, setZombieFx, SLEEP, HELMET_PASS } from './zombies.js';
import { buildZombieRig, KINDS, zombieWarmer, poolStats, setZombieGore, setZombieDetail } from './zombieModel.js';
import { setFleshQuality } from './zombieSkin.js';
import { waveSpec, bossFor, PACK, breakFor, BREAK } from './waves.js';
const waveDmg = () => (run.W && run.W.dmgMul) || 1; // past wave 10 every wave hits a little harder (RAMP in waves.js)
import { rulesFor, nightAt, initDaily, finishDaily, dailyMods, NIGHTS_UNLOCK, DAILY_GOAL, DAILY_REWARD, todayKey, weeklyMutator, initWeekly, finishWeekly, weekKey, WEEKLY_UNLOCK, WEEKLY_GOAL, WEEKLY, CONT_V, savedRun, initRuns } from './modes.js';
import { initMissions, track as trackMission, missionText } from './missions.js';
import { Camp, initCamp, MED_HPS, TOWER_RANGE } from './camp.js';
import { Pickups, Grenades } from './pickups.js';
import { newRunStats, drawCards, applyCard, RARITY, CARDS } from './cards.js';
import { DayNight } from './daynight.js';
import { Arsenal, GUNS, PRIMARIES } from './weapons.js';
import { Effects } from './effects.js';
import { MiniMap } from './minimap.js';
import { Sfx, LEVELS } from './sfx.js';
import { GunFoley, stepCrossed } from './audio/foley.js';
import { Houses, TREES } from './houses.js';
import { cleanAvatar } from './survivorModel.js';
import { initShop, mods, owns, killCoins, waveBonus, gunMods, MELEES } from './shop.js';
import { HomeMenu, AvatarEditor, ArmoryPanel, LoadoutPanel, UpgradesPanel, CampPanel, MissionsPanel, DailyPanel, SettingsPanel, RunPanel, UnlocksPanel, missionRows, MODE_NAMES } from './menu.js';
import { GuidePanel } from './guide.js';
import { Hud } from './hud.js';
import { ICON, TOUCH_ICONS } from './icons.js';
import { TouchControls, lookScale, LAYOUT_DEFAULTS, cleanPos, buttonLabel, NO_HIDE } from './touch.js';
import { Colliders, TREE_R } from './collision.js';
import { NavField } from './nav.js';
import { buildArena } from './arena.js';
import { ViewModel } from './viewmodel.js';
import { setGunEnvironment, setGunLight, setGunSkin } from './gunModels.js';
import { syncUnlocks, GUN_SKINS, skinUnlocked } from './shop.js';
import { resolveGfx, GFX } from './env/quality.js';
import { Environment } from './env/index.js';
import { WEATHER } from './env/weather.js';
import { FIRST_ZOMBIE, firstZombieFor, FIRST_KILL, emberRate, sleepersFor, DIFFICULTY, applyDifficulty, CLASSES, classOf, aimTarget, assistStep, MELEE, meleeTargets, meleeStats, batteryStep, torchLevel, BARRICADE, barricadeRefund, Barricades, FLARE, Flares, lureFor, Objective, objectiveWave, objectiveKind, REVIVE, reviveOffer, midgameOk, initMetrics, initRecords, recordRun } from './gameplay.js';
import { DropShip } from './heli.js';
import { Haptics } from './haptics.js';
import { Tips, initTips, Tutorial, TUTORIAL, TUT_DONE } from './tips.js';
import { initKeys, keyLookup, keyName } from './controls.js';
import { Captions, ThreatArrows, threats, viewAngle, initAlerts } from './alerts.js';
import { Barrels, BARREL } from './barrels.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const DEBUG = params.has('debug');
const DEMO = DEBUG && params.has('demo'); // a bot plays: for automated checks and screenshots
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));

let renderer, scene, camera, sun, hemi, skyInfo, waterInfo, landmarks, track, ground, houses, mirror = null;
let vegMeshes = [], groundTiles = [], roadMarks = [], cullT = 0;
let player, arsenal, fx, map, sfx, acid, dayNight, pickups, nades, camp, hud, home$, vm, corpses;
let zwarm = null; // builds every zombie look before play (src/zombieModel.js)
// gameplay extras (src/gameplay.js): barricades, flares, the bonus objective, phone haptics, melee and torch state
let barricades = null, flares = null, objective = null, dropShip = null, meleeCool = 0, torchOn = true, autoShot = false, lastInp = { mx: 0, mz: 0 };
const haptics = new Haptics();
// keyboard (Settings > Keys): code -> action and action -> codes; K(action) names the chosen key for messages
let keyMap = new Map(), keyCodes = {}, touchUse = false;
function refreshKeys() { keyMap = keyLookup(save.keys); keyCodes = {}; for (const [c, a] of keyMap) (keyCodes[a] || (keyCodes[a] = [])).push(c); }
const held = (a) => { const cs = keyCodes[a]; if (cs) for (const c of cs) if (keys[c]) return true; return false; };
const useHeld = () => held('use') || touchUse; // the Use key, or the phone's Use button
const K = (a) => keyName(save.keys[a]);
let caps = null, arrows = null; const _threats = []; // subtitles and danger arrows (src/alerts.js)
let tips = null, reviveBusy = false, retryBusy = false; // one-time tips (src/tips.js); a revive ad is loading or playing
const lureTarget = { pos: new THREE.Vector3(), vel: new THREE.Vector3(), hp: 1 }; // what a zombie drawn to a flare walks at
let navT = 0, navIn = false, arena = null; const _camDir = new THREE.Vector3(); // zombie flow field timer; the play area (src/arena.js)
let env, gfx, STATION_S = 0; // the island environment (props, lights, weather), the graphics preset, the old ride station
const look = { dx: 0, dy: 0 }; // mouse movement since the last frame (the first-person gun sways with it)
let scopedOn = false, adsOn = false;
let panels = {}; // the main page panels by id
let stats = newRunStats(), offer = [];
let state = 'loading', panel = 'home', time = 0, last = 0;
let zombies = [], menuZ = [];
const run = { wave: 0, W: null, queue: [], phase: 'break', toSpawn: 0, maxAlive: 0, spawnT: 0, breakT: 0, cardT: 0, kills: 0, heads: 0, shots: 0, hits: 0, coins: 0, speedBase: 1, burnT: 0, grenades: 1, rules: rulesFor('classic'), done: [], spawnTier: {}, relocated: 0, idleT: 0, straggleT: 0, straggleMsg: false, landId: 'camp', pack: null };
let save = {};
let shake = 0, groanCool = 0, hitmarkT = 0, aiming = false, fireHeld = false, fireQueued = false, toastT = 0;
// sound and feel only: reload foley, the player's footsteps, zombies close by (for the music), a small roll when hurt
const foley = new GunFoley();
let lastWalkT = 0, wasGround = true, nearZ = 0, hurtRoll = 0;
let touch = null; // the phone controls (null on a computer)
let barrels = null; // fuel drums by the site buildings (src/barrels.js)
let tut = null; // the first-run tutorial (src/tips.js)
// Playgama analytics (src/telemetry.js): the funnel's key steps and a performance sample per ~30 s of play; it sends
// only on Playgama (Platform.track), and never from the attract demo; boot() switches it on once the Bridge is up
const telemetry = new Telemetry((n, d) => Platform.track(n, d), { version: GAME_VERSION, extra: () => ({ gfx: gfx ? gfx.level : 'unknown', device: Platform.device }) });
telemetry.on = false;
// the wave the player is in for the telemetry: the one being fought, or in a break the one coming next
function waveData() {
  const R = run.rules || {}, inWave = run.phase === 'fight' || run.phase === 'cleared';
  return { step_id: 'wave', step_index: inWave ? Math.max(1, run.wave) : run.wave + 1, mode: R.mode, difficulty: R.difficulty || save.difficulty, wave_type: inWave ? waveType(run.W) : waveType(null, run.breakWhy) };
}
// a run is over (died, quit): its last event and whatever play the performance window holds
function runEnded(result) {
  const R = run.rules || {};
  telemetry.event('run_ended', { result, mode: R.mode, difficulty: R.difficulty || save.difficulty, wave: Math.max(1, run.wave), duration_sec: Math.round(run.playT || 0), revived: !!run.revived });
  telemetry.flush();
}
let emberK = 14; // sparks a second from each fire this frame (the fire budget, src/gameplay.js)
const TOUCH = () => Platform.device !== 'desktop' || params.has('touch');
const keys = {};
const BASE_FOV = 62, MAX_NADES = 5;
const home = { x: CAMP.x, z: CAMP.z, yaw: 0 }; // where runs start and where the avatar stands on the main page
const MENU_ANGLE = 0.95; // the main page looks past the avatar into the clearing beside the cabin
const menuCam = { spin: 0, drag: null, base: MENU_ANGLE, face: 0 };

// ------------------------------------------------------------------ boot
async function boot() {
  const bar = $('loadFill');
  const progress = (p) => { bar.style.width = `${Math.round(p * 100)}%`; Platform.loadingProgress(p); };
  progress(0.02);
  await Platform.init();
  telemetry.on = !DEMO && Platform.kind === 'playgama' && Platform.ok; // CrazyGames and the apps: no telemetry work at all
  // the Playgama page stays blank until the Bridge is up (its required startup order); see tools/playgama-zip.mjs
  document.documentElement.classList.remove('pgWait');
  progress(0.04);
  Platform.loadingStart();
  save = Platform.load();
  save.best = save.best || 0; save.kills = save.kills || 0;
  initShop(save); initCamp(save); initMissions(save); initDaily(save); initWeekly(save); initRuns(save); syncUnlocks(save); // outfits earned by missions
  save.bestNights = save.bestNights || 0;
  if (DEBUG && params.has('coins')) save.coins = +params.get('coins');
  if (DEBUG && params.has('campall')) for (const k in save.camp) save.camp[k] = +params.get('campall') || 3;
  if (DEBUG && params.has('best')) save.best = +params.get('best');
  save.avatar = cleanAvatar(save.avatar);
  for (const k of Object.keys(save.avatar)) if (!owns(save, k, save.avatar[k])) save.avatar[k] = cleanAvatar({})[k]; // never wear what was not bought
  initSettings(save);
  // graphics: Low / Medium / High (auto = Medium on desktop, Low on phones and tablets)
  gfx = resolveGfx(DEBUG && GFX[params.get('gfx')] ? params.get('gfx') : save.gfx, Platform.device, params.has('lowq'));
  setFleshQuality(gfx.level); setZombieDetail(gfx.level); setRimQuality(gfx.level); // low: the zombies' skin without its fine bumps, coarser heads (before any is built)
  const low = gfx.level === 'low';
  Object.assign(QUALITY, { trees: gfx.trees, shadows: gfx.shadows, far: gfx.far });
  document.body.classList.toggle('touch', TOUCH());

  try { renderer = new THREE.WebGLRenderer({ antialias: gfx.aa, powerPreference: 'high-performance' }); } catch (e) { noWebGL(e); return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, gfx.pixel));
  RES.cap = RES.pr = Math.min(window.devicePixelRatio || 1, gfx.pixel); RES.floor = Math.min(RES.cap, 0.75);
  RES.on = (save.gfx || 'auto') === 'auto' && !(DEBUG && (params.has('gfx') || params.has('fixedres'))); // a chosen preset keeps its resolution
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = QUALITY.shadows; renderer.shadowMap.type = THREE.PCFShadowMap;
  $('game').appendChild(renderer.domElement);
  if (telemetry.on) { // for the performance sample: a lost WebGL context, and the browser's long tasks where it reports them
    renderer.domElement.addEventListener('webglcontextlost', () => telemetry.contextLost());
    try { if (typeof PerformanceObserver !== 'undefined' && (PerformanceObserver.supportedEntryTypes || []).includes('longtask')) { telemetry.watchLongTasks(); new PerformanceObserver((l) => { for (const e of l.getEntries()) telemetry.longTask(e.duration); }).observe({ type: 'longtask' }); } } catch (e) { /* no long-task fields then */ }
  }
  camera = new THREE.PerspectiveCamera(BASE_FOV, window.innerWidth / window.innerHeight, 0.1, 2600);
  makeScene();
  makeMaterials(gfx.level); setWorldEnvironment(renderer); // Medium and High: the world is physically based, with the sky to reflect
  const steps = [
    () => { track = new Track(ISLAND1); },
    () => { skyInfo = buildSky(scene, {}); },
    () => { const g = buildTerrain(track, {}), r = buildRoad(track, g), c = buildStreets(g), marks = [...r.marks, ...c.marks]; for (const m of [...r.tiles, ...c.tiles, ...marks]) g.add(m); groundTiles = [...g.children].filter((m) => !marks.includes(m)); roadMarks = marks; scene.add(g); },
    () => { ground = new Ground(track); ground.solids = new Colliders(ground.B); houses = new Houses(); houses.plan(ground, track); ground.setHouses(houses); houses.build(scene, ground); },
    () => { waterInfo = buildWater(track, scene); buildProps(track, scene, STATION_S = track.sOf(0, 160), ground.solids); landmarks = buildLandmarks(track, scene, ground.solids); },
    () => { vegMeshes = roadMarks.concat(buildVegetation(track, scene, { trees: TREES.count, block: (x, z) => houses.treeBlock(x, z), onTree: (x, z, name, s) => ground.solids.addTrunk(x, z, (TREE_R[name] || 0.3) * s) })); }, // the road's lines are culled with the plants
    () => { map = new MiniMap(ground, $('mini'), $('mapFull'), houses, true); }, // its island picture is painted on the main page (bake), or at Play
  ];
  const LT = [], lt0 = performance.now(); // how long each loading step takes, logged as [load] for checking start-up on a device
  for (let i = 0; i < steps.length; i++) { const t = performance.now(); await steps[i](); LT.push(Math.round(performance.now() - t)); progress(0.05 + (0.95 * (i + 1)) / steps.length); await nextFrame(); }
  const lt1 = performance.now();
  // runs start at the door of the first house, facing out
  const H0 = houses.list[0];
  if (H0) { const p = H0.doorPoint('out', 2.4), c = H0.doorCenter(); home.x = p.x; home.z = p.z; home.yaw = Math.atan2(p.x - c.x, p.z - c.z); }
  fx = new Effects(scene); fx.eye = camera.position; fx.blood = save.blood; setZombieGore(save.blood); setZombieFx(fx); // Blood off: dust, and zombies without blood stains
  corpses = new Corpses(gfx.corpses); // how many fallen bodies lie around at once
  acid = new Acid(scene);
  dayNight = new DayNight({ scene, sun, hemi, sky: skyInfo, renderer, camera, far: QUALITY.far });
  // the abandoned island: props, lamps and fires, weather, wind, sun shafts (scenery only, see src/env/)
  env = new Environment({ scene, track, ground, houses, gfx, sun, dayNight, water: waterInfo.mats, stationS: STATION_S, vegMeshes });
  vegMeshes.push(...env.vegMeshes);
  if (gfx.level === 'high') mirror = new WaterMirror(scene, [waterInfo.mats[0], waterInfo.mats[2]]); // the lake and lagoon, the sea: real reflections on High
  barrels = new Barrels(scene); barrels.place(houses, ground); // solid, so before the zombie paths
  ground.nav = new NavField(ground, houses); // zombie paths round everything solid (src/nav.js)
  arena = buildArena(ground, houses, home);
  zwarm = zombieWarmer(KINDS);
  makeBlobs();
  barricades = new Barricades(scene, ground.solids, ground.nav); flares = new Flares(scene, !low); objective = new Objective(scene); dropShip = new DropShip(scene);
  LT.push(Math.round(performance.now() - lt1));
  console.log('[arena]', JSON.stringify(arena.report));
  console.log('[load]', JSON.stringify({ track: LT[0], sky: LT[1], terrain: LT[2], ground: LT[3], props: LT[4], trees: LT[5], map: LT[6], envNav: LT[7], total: Math.round(performance.now() - lt0), sincePage: Math.round(performance.now()) }));
  env.weather.setEnabled(save.weather);
  console.log('[env]', JSON.stringify(env.stats));
  player = new Player(scene, ground, houses, save.avatar);
  setGunEnvironment(renderer); setGunSkin(save.gunSkin);
  vm = new ViewModel();
  player.onAvatar = (a) => vm.setOutfit(a); vm.setOutfit(player.rig.avatar); // first-person sleeves and gloves match the outfit
  fx.ground = ground;
  vm.onEject = (kind, anchor) => { // first person: the casing appears where the port is on screen
    camera.updateMatrixWorld();
    const p = vm.toWorld(anchor, camera, new THREE.Vector3(), 0.55), m = camera.matrixWorld.elements;
    const v = new THREE.Vector3(m[0], m[1], m[2]).multiplyScalar(1.6 + Math.random() * 0.6).addScaledVector(_up, 1.6 + Math.random() * 0.6).addScaledVector(new THREE.Vector3(m[8], m[9], m[10]), 0.25).add(player.vel);
    fx.casing(kind, p, v);
  };
  player.onEject = (kind, anchor) => {
    const p = anchor.getWorldPosition(new THREE.Vector3()), rx = -Math.cos(player.yaw), rz = Math.sin(player.yaw);
    fx.casing(kind, p, new THREE.Vector3(rx * (1.8 + Math.random() * 0.6), 1.8 + Math.random() * 0.6, rz * (1.8 + Math.random() * 0.6)).add(player.vel));
  };
  arsenal = new Arsenal(mods(save));
  pickups = new Pickups(scene); nades = new Grenades(scene);
  camp = new Camp(scene, ground, houses.list[0]); camp.refresh(save.camp);
  acid.onRock = (p) => { fx.burst(p, 10, 0x8a7a60, { speed: 3, life: 0.6, size: 0.2, grow: 1 }); const d = p.distanceTo(player.pos); if (d < 40) { sfx.rock(0.4 * (1 - d / 40)); shake = Math.max(shake, 0.4 * (1 - d / 15)); } };
  sfx = new Sfx(); sfx.lite = TOUCH(); // phones bake fewer takes of each sound
  haptics.setup(TOUCH()); haptics.on = save.haptics;
  env.weather.onThunder = (delay, vol) => sfx.thunder(vol, delay);
  sfx.setPlatformMuted(Platform.muted()); sfx.setMuted(!save.sound); sfx.setVolume(save.vol); sfx.setLevels(save);
  fx.onImpact = (p, wood) => sfx.impact(p, wood); // a bullet hitting the ground or a wall
  Platform.onSettings((s) => { if (s && 'muteAudio' in s) sfx.setPlatformMuted(!!s.muteAudio); });
  // the portal pauses the game (Playgama: another tab, its own overlay); its ads are handled where they are shown
  Platform.onPause((p) => { if (Platform.adShowing) return; if (p) { if (state === 'play' && !DEMO) pauseGame(); sfx.suspend(true); } else if (state !== 'pause' && !document.hidden) sfx.suspend(false); });
  hud = new Hud(); pickups.calm = hud.reduced; // reduced motion: a taken pickup just goes, and its card does not fly
  const store = () => Platform.save(save);
  const onSave = () => { store(); refreshCoins(); };
  const onClose = () => openPanel('home');
  const onPlay = (mode) => playMode(mode); // a mode with a saved run goes on from it; New run starts over
  const onPanel = (id) => (id === 'mute' ? toggleMute() : openPanel(id));
  const onWear = (slot, value) => { save.avatar[slot] = value; player.setAvatar(save.avatar); };
  home$ = new HomeMenu({ save, sfx, toast, onPlay, onNew: (mode) => startRun(mode), onPanel, onContinue: (mode) => continueRun(mode) });
  tips = new Tips(save); tips.key = K; refreshKeys();
  tut = new Tutorial(save);
  $('tutSkip').addEventListener('click', (e) => { e.stopPropagation(); if (tut.active) telemetry.event('tutorial_skipped', { step_id: tut.step.id, step_index: tut.index + 1 }); tut.skip(); Platform.save(save); tutFrame.key = null; toast('Tutorial skipped. Settings > Tips brings the hints back.', 2.4); });
  caps = new Captions($('caps')); arrows = new ThreatArrows($('threat'));
  panels = {
    avatar: new AvatarEditor($('panelAvatar'), { save, sfx, onPreview: (a) => player.setAvatar(a), onSave, onClose, toast }),
    armory: new ArmoryPanel($('panelArmory'), { save, sfx, onSave, onClose, toast }),
    loadout: new LoadoutPanel($('panelLoadout'), { save, sfx, onSave, onClose, onPanel }),
    upgrades: new UpgradesPanel($('panelUpgrades'), { save, sfx, onSave, onWear, onClose, toast }),
    camp: new CampPanel($('panelCamp'), { save, sfx, onBuy: () => { camp.refresh(save.camp); onSave(); }, onClose, toast }),
    missions: new MissionsPanel($('panelMissions'), { save, sfx, onClose }),
    daily: new DailyPanel($('panelDaily'), { save, sfx, onClose, onPlay }),
    settings: new SettingsPanel($('panelSettings'), { save, sfx, onClose, onChange: settingChanged, onEditLayout: () => editLayout() }),
    run: new RunPanel($('panelRun'), { save, sfx, mode: () => home$.mode, onClose, onPlay, onSetting: (k) => settingChanged(k) }),
    unlocks: new UnlocksPanel($('panelUnlocks'), { save, sfx, onClose }),
    how: new GuidePanel($('panelHow').querySelector('.how'), { sfx, K }),
  };
  panels.pause = new SettingsPanel($('pauseSettings'), { save, sfx, compact: true, onClose: () => {}, onChange: settingChanged, onEditLayout: () => editLayout() });
  $('tEdit').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && b.dataset.te) editLayoutCmd(b.dataset.te); });
  $('howBack').innerHTML = ICON.back;
  $('btnPauseMute').addEventListener('click', toggleMute); muteIcons();
  bindInput();
  window.addEventListener('resize', onResize); onResize();
  await prewarm(false); // the island's shaders: the main page draws the island, so they hold the loading screen anyway
  $('loading').classList.add('hidden');
  Platform.loadingStop();
  showTitle();
  soundEarly();
  requestAnimationFrame(() => requestAnimationFrame(() => prewarm(true))); // the zombies and the hands, once the main page is on screen
  if (DEBUG && params.has('panel')) openPanel(params.get('panel'));
  if (DEBUG && params.has('spin')) menuCam.spin = +params.get('spin');
  if (DEBUG && params.has('tab') && panels[panel] && 'tab' in panels[panel]) { panels[panel].tab = params.get('tab'); panels[panel].render(); }
  if (DEBUG && params.has('dead')) { startRun(); run.wave = +params.get('dead') || 7; run.phase = 'fight'; run.kills = 84; run.heads = 21; run.shots = 300; run.hits = 190; run.coins = 540; run.revived = true; gameOver(); }
  if (DEBUG && params.has('pause')) { startRun(); state = 'play'; pauseGame(); }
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
  if (DEBUG) window.__dbg = {
    get barrels() { return barrels; }, get pickups() { return pickups; }, get map() { return map; },
    get arsenal() { return arsenal; }, slow: (k, d) => slowMo([k, d]), headStop: () => hitStop(), get dts() { return update.last; }, stepScaled: (n = 1) => { for (let i = 0; i < n; i++) { const dt = 1 / 30, ts = timeScale(dt), pts = ts < 1 ? playerScale(ts) : 1; update(dt * ts, dt * pts); fx.update(dt * ts); } }, vm, player, aim: (v) => { aiming = v; }, fire: () => { fireQueued = true; }, hold: (v) => { fireHeld = v; },
    // for checking zombies by eye: no waves, no dying, zombies placed in front of the player, time stepped by hand
    calm: () => { run.breakT = 1e9; run.firstT = null; player.maxHp = player.hp = 1e9; },
    spawn: (kind, d = 8, side = 0) => { const f = Math.sin(player.yaw), g = Math.cos(player.yaw), z = new Zombie(kind, scene); z.place(player.pos.x + f * d - g * side, player.pos.z + g * d + f * side, ground); z.rise = 0; zombies.push(z); return z; },
    get zombies() { return zombies; }, get heli() { return dropShip; }, dogPack: () => placeDogPack(), slay: (z) => { if (z.damage(1e6, null, true)) killReward(z, true, 'debug'); }, get ground() { return ground; }, get run() { return run; }, get renderer() { return renderer; }, pool: poolStats, res: RES, get arena() { return arena; }, wave: (n) => startWave(n),
    // collision shapes within r metres drawn as orange outlines at knee height (and again at head height)
    solidsView: (cx, cz, r = 40) => { const S = ground.solids, v = []; for (const o of S.S) { if (Math.hypot(o.x - cx, o.z - cz) > r) continue; const y = ground.height(o.x, o.z); const pts = []; if (o.k === 0) for (let i = 0; i <= 16; i++) { const a = (i / 16) * 6.283; pts.push([o.x + Math.cos(a) * o.r, o.z + Math.sin(a) * o.r]); } else for (const [u, w] of [[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]]) { const lu = u * o.hx, lw = w * o.hz; pts.push([o.x + lu * o.c + lw * o.s, o.z - lu * o.s + lw * o.c]); } for (const h of [0.5, 1.6]) for (let i = 1; i < pts.length; i++) v.push(pts[i - 1][0], y + h, pts[i - 1][1], pts[i][0], y + h, pts[i][1]); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); const m = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xff7a00, depthTest: false })); m.renderOrder = 999; scene.add(m); return m; },
    spots: () => env && env.props && env.props.spots, blobs: () => blobs, gp: () => ({ barricades, flares, objective, haptics, meleeCool, autoShot, torchOn }), tips: () => tips, home: () => home$, get state() { return state; }, kill: () => { player.hp = 0; gameOver(); }, revive: { ad: () => reviveAd(), coins: () => reviveCoins(), no: () => reviveDecline() },  retry: () => retryRun(), melee: () => doMelee(), roll: () => doRoll(), build: () => buildBarricade(), flare: () => throwFlare(), torch: () => toggleTorch(), objDone: () => objectiveDone(), get save() { return save; }, get camera() { return camera; }, get houses() { return houses; }, corpses: () => corpses, fx: () => fx, sfx: () => sfx, hud: () => hud, touch: () => touch,
    hit: (z, dmg, head = false) => { const d = new THREE.Vector3().subVectors(z.pos, player.pos).setY(0).normalize(); const p = head ? z.headPoint(new THREE.Vector3()) : z.center(new THREE.Vector3()); const k = z.damage(dmg, d, head); fx.hit(p, d, { head, kill: k, kind: z.type }); return k; },
    step: (n = 1) => { for (let i = 0; i < n; i++) { update(1 / 30); fx.update(1 / 30); } },
    // environment checks: weather by name, time of day (0 day .. 0.5 sunset .. 1 night), a fixed camera, the env itself
    env, rim: { RIM, RIM_U }, get mirror() { return mirror; }, get telemetry() { return telemetry; }, get scene() { return scene; }, weather: (name) => env.setWeather(name, true), tod: (k) => { dayNight.hold(k); for (let i = 0; i < 40; i++) env.weather.update(0.25, time, camera.position, dayNight); },
    cam: (p, at) => { cullT = 0; env.cullT = 0; fixedCam = p ? { pos: new THREE.Vector3(...p), at: new THREE.Vector3(...at) } : null; if (p && state === 'title') { camera.position.copy(fixedCam.pos); camera.lookAt(fixedCam.at); } },
  };
  last = performance.now();
  requestAnimationFrame(loop);
}

function makeScene() {
  scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xcfe6f2, 45, Math.min(QUALITY.far, 300));
  hemi = new THREE.HemisphereLight(0xe6f4ff, 0x4f6e38, 1.75); scene.add(hemi);
  sun = new THREE.DirectionalLight(0xfff0d6, 2.9); sun.position.set(55, 100, 35);
  if (QUALITY.shadows) {
    const S = gfx.level === 'high' ? 55 : 45;
    sun.castShadow = true; sun.shadow.mapSize.set(gfx.shadowMap, gfx.shadowMap);
    if (gfx.softShadows) sun.shadow.radius = 2.5;
    const sc = sun.shadow.camera; sc.left = -S; sc.right = S; sc.top = S; sc.bottom = -S; sc.near = 1; sc.far = 320;
    sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.06;
  }
  scene.add(sun); scene.add(sun.target);
}

// ------------------------------------------------------------------ screens
function show(id) {
  for (const o of ['title', 'pause', 'dead', 'cards', 'revive']) $(o).classList.toggle('hidden', o !== id);
  document.body.classList.toggle('playing', id === null);
  if (touch) { touch.setEnabled(id === null && state === 'play'); if (id !== null) { fireHeld = false; aiming = false; touch.setAim(false); } }
}
function refreshCoins() { for (const el of document.querySelectorAll('.coinVal')) el.textContent = save.coins; }
// settings live in the save next to everything else; bad values fall back to the defaults
function initSettings(S) {
  const num = (v, lo, hi, d) => (Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d);
  S.sound = S.sound !== false; S.shake = S.shake !== false; S.slowmo = S.slowmo !== false;
  S.vol = num(S.vol, 0, 1, 1); S.sens = num(S.sens, 0.2, 2.5, 1);
  S.touchSens = num(S.touchSens, 0.3, 2.5, 1); S.tSize = num(S.tSize, 0.8, 1.3, LAYOUT_DEFAULTS.size); S.tOpacity = num(S.tOpacity, 0.3, 1, LAYOUT_DEFAULTS.opacity);
  S.tLeft = S.tLeft === true; S.tFloat = S.tFloat === true;
  S.musicVol = num(S.musicVol, 0, 1, LEVELS.musicVol); S.sfxVol = num(S.sfxVol, 0, 1, LEVELS.sfxVol); S.ambVol = num(S.ambVol, 0, 1, LEVELS.ambVol);
  S.gfx = ['auto', 'high', 'medium', 'low'].includes(S.gfx) ? S.gfx : 'auto'; S.blood = typeof S.blood === 'boolean' ? S.blood : Platform.bloodDefault; S.perf = S.perf === true; S.weather = S.weather !== false;
  S.view = ['first', 'third'].includes(S.view) ? S.view : 'first';
  // gameplay options: every default keeps the game as it was (Normal, no class, no cover, no battery); phones get aim help and haptics
  S.gunSkin = GUN_SKINS.some((k) => k.id === S.gunSkin) && skinUnlocked(S, S.gunSkin) ? S.gunSkin : 'standard';
  S.difficulty = DIFFICULTY[S.difficulty] ? S.difficulty : 'normal'; S.cls = CLASSES[S.cls] ? S.cls : 'none';
  initTips(S); // tips shown once each (and Settings > Tips)
  initAlerts(S); // Settings > Danger arrows (on) and Subtitles (off)
  initKeys(S); // Settings > Keys (computers)
  S.tPos = cleanPos(S.tPos); // Settings > Button layout (phones)
  initRecords(S); // lifetime records (Missions > Records)
  initMetrics(S); // local counters (revives, ads, searches) for tuning
  S.aimAssist = S.aimAssist !== false; S.autoFire = S.autoFire === true; S.haptics = S.haptics !== false; S.cover = S.cover === true; S.battery = S.battery === true;
  if (DEBUG && ['first', 'third'].includes(params.get('view'))) S.view = params.get('view');
}
// first person during a run (the avatar is hidden, the hands and gun are drawn on top); the main page always shows the avatar
function applyView() {
  const fp = state !== 'title' && save.view === 'first';
  player.view = fp ? 'first' : 'third';
  player.rig.root.visible = !fp;
  fx.lightOnly = fp;
  if (fp && arsenal) vm.setGun(arsenal.w.id, true);
  if (!fp) setScope(false, false);
}
function setScope(scoped, ads) {
  if (scoped !== scopedOn) { scopedOn = scoped; document.body.classList.toggle('scoped', scoped); }
  if (ads !== adsOn) { adsOn = ads; document.body.classList.toggle('ads', ads); }
}
// one tap mutes or unmutes, on the main page and in the pause menu (Settings > Sound says the same)
function toggleMute() {
  save.sound = !save.sound; settingChanged('sound'); Platform.save(save);
  if (state === 'pause' && panels.pause && panels.pause.render) panels.pause.render();
  toast(save.sound ? 'Sound on' : 'Sound off', 1.2);
}
function muteIcons() {
  for (const b of document.querySelectorAll('[data-mute]')) {
    const t = save.sound ? 'Mute sound' : 'Turn sound on';
    b.innerHTML = ICON[save.sound ? 'sound' : 'muted']; b.setAttribute('aria-label', t); b.title = t; b.setAttribute('aria-pressed', String(!save.sound));
  }
}
// live: a slider is still moving (save when it lets go)
function settingChanged(key, live = false) {
  if (key === 'sound') { sfx.setMuted(!save.sound); muteIcons(); }
  if (key === 'vol') sfx.setVolume(save.vol);
  if (key === 'musicVol' || key === 'sfxVol' || key === 'ambVol') sfx.setLevels(save);
  if (touch && ['tSize', 'tOpacity', 'tLeft', 'tFloat'].includes(key)) touch.setLayout(touchLayout());
  if (key === 'gfx') toast('Graphics change on the next load', 2.2);
  if (key === 'view') applyView();
  if (key === 'blood') { fx.blood = save.blood; setZombieGore(save.blood); }
  if (key === 'keys') refreshKeys();
  if (key === 'subs' && !save.subs) caps.clear();
  if (key === 'haptics') haptics.on = save.haptics;
  if (key === 'gunSkin') setGunSkin(save.gunSkin);
  if (key === 'weather') { env.weather.setEnabled(save.weather); if (save.weather && state !== 'title' && run.W) env.weatherForWave(run.wave, run.W); else if (state === 'title') env.setWeather('mist'); }
  if (!live) Platform.save(save);
}
function showTitle() {
  state = 'title'; dropShip && dropShip.stop(); toastT = 0; $('toast').classList.remove('show');
  for (const z of zombies) z.dispose(); zombies = []; corpses.clear();
  fx && fx.clear(); acid.clear();
  houses.reset();
  dayNight.hold(0.58); ZOMBIE_MODS.speed = 1; // the main page sits at dusk
  env.setWeather('mist', true);
  pickups.clear(); nades.clear(); hud.boss(null); barricades.clear(); flares.clear(); objective.clear(); dayNight.torchK = 1;
  player.setGun(save.primary || 'pistol');
  // the avatar waits by the first house's door, facing the camera
  player.pos.set(home.x, ground.height(home.x, home.z), home.z); player.yaw = home.yaw; applyView();
  spawnMenuZombies();
  refreshCoins();
  closeMap();
  openPanel('home');
  show('title');
  soundBack(); // Save and quit leaves the pause menu: its silence must not follow the player to the main page
}
// the sound comes back after a pause (or a background tab) is left by any way but Resume: the main page and a new
// run always have sound, unless the page is hidden or an ad is still asking for quiet
function soundBack() { if (!document.hidden && !Platform.adShowing) sfx.suspend(false); }
// The main page's music without a tap where the browser allows it (Sfx.early: a portal frame that passes on the
// player's click, the app). A plain browser tab plays no sound before the first tap, click or key, whatever the page
// does, so there a hint says so and goes as soon as the sound starts (the owner: no sound on the main page until a tap).
const SOUND_HINT = { touch: 'Tap anywhere for sound', mouse: 'Click anywhere for sound', secs: 5, on: false };
async function soundEarly() {
  if (!save.sound || Platform.muted() || Platform.adShowing) return;
  // browser checks drive the page with script calls that count as a gesture, so there the sound starts where a
  // player's would (the first tap), except in the check of this try (?autoplay)
  if (navigator.webdriver && !params.has('autoplay')) return;
  const ok = await sfx.early();
  console.log('[sound]', ok ? 'plays on the main page' : 'waits for a tap');
  if (ok || (sfx.ctx && sfx.ctx.state === 'running') || state !== 'title' || !save.sound) return;
  SOUND_HINT.on = true; toast(touch ? SOUND_HINT.touch : SOUND_HINT.mouse, SOUND_HINT.secs);
}
// the first gesture anywhere: the browser lets the sound start now
function soundGesture() {
  sfx.init();
  if (!SOUND_HINT.on) return; SOUND_HINT.on = false;
  const el = $('toast'); if (el.textContent === SOUND_HINT.touch || el.textContent === SOUND_HINT.mouse) { toastT = 0; el.classList.remove('show'); }
}
const PANELS = ['home', 'avatar', 'armory', 'loadout', 'upgrades', 'camp', 'missions', 'daily', 'settings', 'how', 'run', 'unlocks'];
function openPanel(id) {
  if (id === 'shop') id = 'armory'; // older links
  if (!PANELS.includes(id)) id = 'home';
  if (panel === 'avatar' && id !== 'avatar') panels.avatar.cancel();
  panel = id;
  for (const p of PANELS) $(`panel${p[0].toUpperCase()}${p.slice(1)}`).classList.toggle('hidden', p !== id);
  const sheet = id === 'armory'; // the armory is a wide sheet over the main page
  $('title').classList.toggle('sheet', sheet); $('sheetBack').classList.toggle('hidden', !sheet);
  if (panels[id]) panels[id].open();
  if (id === 'home') home$.render();
  $('emotes').classList.toggle('hidden', id !== 'home'); if (id !== 'home') player.setEmote(null);
  refreshCoins();
}
// a mission done mid-run: coins are already added
function missionsDone(list) {
  for (const m of list) { run.done.push(m); sfx.mission(); toast(`Mission complete: ${missionText(m)} +${m.reward} coins`, 3); }
  if (list.length) for (const o of syncUnlocks(save)) setTimeout(() => toast(`Unlocked: ${o.name} (wear it in the avatar editor)`, 3), 3200);
  if (list.length) Platform.save(save);
}
const modeName = (R) => MODE_NAMES[R.mode] || 'Classic';
// C: a saved run to pick up (Continue), or none for a new run
function startRun(mode = 'classic', C = null) {
  if (C) mode = C.mode;
  if (!MODE_NAMES[mode]) mode = 'classic';
  if (mode === 'nights' && save.best < NIGHTS_UNLOCK && !DEBUG && !C) mode = 'classic';
  if (panel === 'avatar') panels.avatar.cancel();
  const mut = C ? (C.mut && WEEKLY.find((m) => m.id === C.mut)) || null : save.mutOn && mode !== 'daily' && (save.best >= WEEKLY_UNLOCK || DEBUG) ? weeklyMutator() : null; // the weekly mutator, if switched on
  run.rules = applyDifficulty(rulesFor(mode, todayKey(), mut), C ? C.dif || 'normal' : save.difficulty); run.mut = mut;
  run.cls = C ? (CLASSES[C.cls] ? C.cls : 'none') : DEBUG && CLASSES[params.get('cls')] ? params.get('cls') : save.cls;
  save.lastMode = mode;
  sfx.init(); soundBack();
  map.finish(); // the island picture, if the main page did not finish painting it
  clearMenuZombies();
  for (const z of zombies) z.dispose(); zombies = []; corpses.clear();
  fx.clear(); acid.clear(); pickups.clear(); nades.clear(); barricades.clear(); flares.clear(); objective.clear(); barrels.reset();
  meleeCool = 0; torchOn = true; autoShot = false; player.rollCoolMul = classOf(run.cls).rollCool || 1;
  run.melee = meleeStats(MELEES.find((m) => m.id === save.melee)); vm.setMelee(save.melee); // the knife, machete or bat
  stats = newRunStats(); if (C && C.stats) Object.assign(stats, C.stats, { picks: { ...(C.stats.picks || {}) } }); // the cards picked so far
  const dbgGun = DEBUG && PRIMARIES.includes(params.get('gun')) ? params.get('gun') : null; // debug: start with this gun
  const G1 = C && C.guns[1] && GUNS[C.guns[1].id] ? C.guns[1].id : null;
  arsenal = new Arsenal(null, C ? G1 : dbgGun || run.rules.startGun || save.primary);
  applyLoadout();
  for (const w of arsenal.slots) if (w) w.ammo = w.G.mag; // start loaded
  if (C) { C.guns.forEach((g, i) => { const w = arsenal.slots[i]; if (w && g) { w.ammo = Math.max(0, Math.min(w.G.mag, g.ammo | 0)); if (g.reserve >= 0 && w.reserve !== Infinity) w.reserve = Math.min(w.maxReserve, g.reserve); } }); if (C.cur === 0 || arsenal.slots[1]) arsenal.cur = arsenal.slots[C.cur] ? C.cur : 0; }
  player.setGun(arsenal.w.id);
  houses.reset();
  for (const L of houses.lootSpots()) L.stock = true; // every cupboard full again
  run.land = C ? null : pickLanding();
  { const at = C && C.at && ground.walkable(C.at.x, C.at.z) ? C.at : run.land || home; const f = ground.solids ? ground.solids.free(at.x, at.z, 0.45, (x, z) => ground.walkable(x, z)) : null; player.spawn(f ? f.x : at.x, f ? f.z : at.z, at.yaw ?? home.yaw); } // never inside something solid
  Object.assign(run, { wave: 0, W: null, queue: [], phase: 'break', toSpawn: 0, maxAlive: 0, spawnT: 0, breakT: 2.5, cardT: 0, kills: 0, heads: 0, shots: 0, hits: 0, coins: 0, burnT: 0, done: [], spawnTier: {}, relocated: 0, idleT: 0, straggleT: 0, straggleMsg: false, pack: null });
  run.grenades = run.rules.grenades ?? 1 + save.camp.bench;
  Object.assign(run, { walked: 0, breakShots: 0, breakSearch: 0 }); update.lastP = null;
  Object.assign(run, { flares: 0, battery: 1, lastHit: -99, battWarn: 1, buildHint: false, helmTip: false, screamTip: false, screams: 0, screamWoke: 0, alpha: null, alphaWarn: null, revived: false, adWatched: false, ended: false, lastBy: null, playT: 0, streak: 0, bestStreak: 0, lastKillT: -99, knife: 0, bosses: 0 });
  if (C) { // back where the player left it: the same break, cards, guns, health and barricades
    run.wave = C.wave; Object.assign(run, C.r || {}); run.landId = C.land || 'camp';
    run.grenades = C.grenades ?? run.grenades; run.flares = C.flares || 0; run.battery = C.battery ?? 1;
    player.hp = Math.max(1, Math.min(player.maxHp, C.hp || player.maxHp));
    if (C.wave > 0) run.W = waveSpec(C.wave, Math.random, run.rules);
    for (const b of C.bars || []) { const nb = barricades.add({ ...b, y: houses.floorAt(b.x, b.z) }, ground, classOf(run.cls).buildHp || 1); nb.hp = Math.min(nb.max, b.hp || nb.max); if (b.paid >= 0) nb.paid = b.paid; }
  } else {
  save.metrics.runs++;
  run.landId = run.land ? run.land.id : 'camp'; landingStat(run.landId, (L) => { L.runs++; });
  tips.reset(); if (tut) tut.begin(tutFacts());
  const from = DEBUG ? Math.max(1, +params.get('wave') || 1) : 1; // debug: start at a later wave
  run.wave = from - 1;
  }
  const from = run.wave + 1;
  if (!DEMO) startBreak(from);
  run.firstT = !DEMO && firstZombieFor(save, C, from) ? FIRST_ZOMBIE.at : null; run.firstAt = null; // a new player's first zombie: seconds until it rises
  dayNight.set(nightAt(run.rules, from), true); ZOMBIE_MODS.speed = run.rules.zombieSpeed;
  env.setWeather(DEBUG && WEATHER[params.get('weather')] ? params.get('weather') : 'clear', true);
  renderPicks();
  camera.fov = BASE_FOV; camera.updateProjectionMatrix();
  state = 'play';
  applyView();
  show(null);
  lockPointer();
  const R = run.rules;
  if (C) banner('Welcome back', `${modeName(R)}: ${breakLabel()} in ${clock(run.breakT)}. ${waveKey()[0].toUpperCase()}${waveKey().slice(1)} to start it sooner.`, 3.4);
  else if (run.land && run.land.id !== 'camp') { banner(`Landing: ${run.land.name}`, R.mode === 'classic' ? 'Search the buildings for supplies. Your camp cabin is on the map.' : `${modeName(R)}. Search the buildings for supplies.`, 3.6); if (R.mode === 'daily') setTimeout(() => state === 'play' && toast(dailyMods().map((m) => m.name).join(' + '), 2.6), 3700); }
  else banner(R.mode === 'classic' ? 'Survive the outbreak' : modeName(R), R.mode === 'daily' ? dailyMods().map((m) => m.name).join(' + ') : R.mode === 'nights' ? 'Every wave is a night. Coins x2.' : touch ? 'The cabin behind you is your camp. Use opens the door, Lock locks it.' : `The cabin behind you is your camp. ${K('use')} opens the door, ${K('lock')} locks it.`, 3);
  if (run.mut) setTimeout(() => run.mut && state === 'play' && run.wave <= 1 && toast(`Weekly mutator: ${run.mut.name}. ${run.mut.desc}.`, 3.2), 3200);
  else if (!C && !DEMO && !(tut && tut.active)) setTimeout(() => state === 'play' && run.phase === 'break' && run.wave === 0 && run.breakT < HELD && toast(`The first wave comes in ${clock(run.breakT)}: look round, search, find a room to hold. ${waveKey()[0].toUpperCase()}${waveKey().slice(1)} to bring it sooner.`, 4), 3800);
  if (!C && !DEMO) { const L = run.land || { x: home.x, z: home.z, yaw: home.yaw }; dropShip.start(L, ground.height(L.x, L.z)); sfx.heli && sfx.heli(); player.pitch = 0.3; } // dropped off by helicopter
  { const F = C ? { n: 6, minD: 30 } : sleepersFor(save.landings && save.landings[run.landId]); placeSleepers(F.n, F.minD); } // the dead asleep in the buildings, none right next to the player (fewer where runs often end)
  snapRun();
  Platform.gameplayStart();
  telemetry.event('run_started', { mode: R.mode, difficulty: R.difficulty || save.difficulty, class: run.cls, continued: !!C, first_run: !C && save.metrics.runs === 1 && !(save.best > 0) && !(save.kills > 0), first_zombie: run.firstT != null }); // best and kills still hold the earlier runs (finishRun adds this one)
}
// the landing tally (Missions > Records): runs started there, deaths, best wave reached
function landingStat(id, fn) {
  const S = save.landings || (save.landings = {}), name = id === 'camp' ? 'Camp cabin' : (houses.sites.find((s) => s.id === id) || {}).name || id;
  const L = S[id] || (S[id] = { name, runs: 0, deaths: 0, best: 0 }); L.name = name; fn(L);
}
// ------------------------------------------------------------------ sleepers and stragglers (extra zombies, not part of a wave)
// sleepers lie on the floors of the site buildings: a few at the start of a run, more after each wave, never close
// to the player. They wake when the player comes near or in sight, or at a gunshot or a blast (SLEEP in zombies.js);
// a knife does not wake the others.
const SLEEPERS = { max: 10, maxPhone: 6, kinds: ['walker', 'walker', 'walker', 'runner'] };
// a long break: after STRAGGLE.after seconds a few of the dead drift in, one every STRAGGLE.every seconds, at most STRAGGLE.max at a time
const STRAGGLE = { after: 50, every: 18, max: 4 }; // a quiet minute-long break may see one; gunfire brings them sooner
const NOISE = { breakK: 0.15 }; // seconds a shot in the break adds to the wait before stragglers, per metre of its noise
function placeSleepers(n, minD) {
  if (DEMO || !houses.blds.length) return 0;
  const cap = Platform.device === 'desktop' ? SLEEPERS.max : SLEEPERS.maxPhone;
  let have = zombies.filter((z) => z.sleep > 0).length, put = 0;
  if (have + 3 <= cap && Math.random() < 0.4) { const p = placeDogPack(); have += p; put += p; }
  const spots = [...houses.lootSpots()].filter((L) => !L.b.tpl.container && Math.hypot(L.x - player.pos.x, L.z - player.pos.z) > minD);
  for (let tries = 0; put < n && have < cap && tries < n * 6 && spots.length; tries++) {
    const L = spots.splice(Math.floor(Math.random() * spots.length), 1)[0];
    const dx = L.px - L.x, dz = L.pz - L.z, d = Math.hypot(dx, dz) || 1, ux = dx / d, uz = dz / d; // towards the furniture
    const hx = L.x - ux * 1.5, hz = L.z - uz * 1.5; // where its head would lie, out in the room
    if (!houses.buildingAt(hx, hz) || (ground.solids && (ground.solids.blocked(hx, hz, 0.3) || ground.solids.blocked(L.x, L.z, 0.3))) || zombies.some((z) => Math.hypot(z.pos.x - L.x, z.pos.z - L.z) < 2.5)) continue;
    const z = new Zombie(SLEEPERS.kinds[Math.floor(Math.random() * SLEEPERS.kinds.length)], scene, { hpMul: run.W ? run.W.hpMul : 1 });
    z.sleepAt(L.x, L.z, Math.atan2(ux, uz), ground); zombies.push(z); have++; put++;
  }
  return put;
}
// a noise at p: sleepers within r metres get up
// a pack of hounds asleep together in a barn or a warehouse (once a player has met hounds)
function placeDogPack() {
  if (Math.max(run.wave, save.best || 0) < 7) return 0;
  const spots = [...houses.lootSpots()].filter((L) => (L.b.tpl.barn || L.b.tpl.metal) && Math.hypot(L.x - player.pos.x, L.z - player.pos.z) > 35);
  for (let tries = 0; tries < 30 && spots.length; tries++) {
    const L = spots[Math.floor(Math.random() * spots.length)], a = Math.random() * Math.PI * 2, at = [];
    if (tries % 5 === 4) spots.splice(spots.indexOf(L), 1); // a few turns at each spot before giving it up
    for (const [u, v] of [[0, 0], [1.3, 0.7], [-1.1, 0.9]]) { const x = L.x + Math.cos(a) * u - Math.sin(a) * v, z = L.z + Math.sin(a) * u + Math.cos(a) * v; if (houses.buildingAt(x, z) && !(ground.solids && ground.solids.blocked(x, z, 0.35))) at.push([x, z]); }
    if (at.length < 3 || zombies.some((z) => Math.hypot(z.pos.x - L.x, z.pos.z - L.z) < 4)) continue;
    const id = ++dogPackId;
    for (const [x, z] of at) { const d = new Zombie('hound', scene, { hpMul: run.W ? run.W.hpMul : 1 }); d.sleepAt(x, z, Math.random() * Math.PI * 2, ground); d.sleepPack = id; zombies.push(d); }
    return 3;
  }
  return 0;
}
let dogPackId = 0;
function wakeNear(p, r) { for (const z of zombies) if (z.sleep > 0 && Math.hypot(z.pos.x - p.x, z.pos.z - p.z) < r) z.wake(); }
// the dead that are part of the wave (not sleepers or stragglers)
const waveAlive = () => { let n = 0; for (const z of zombies) if (z.alive && !z.extra) n++; return n; };
// a new player's first zombie (FIRST_ZOMBIE in gameplay.js): one walker rises in front of them a few seconds after the
// drop-off; with no room ahead it looks again each second, and gives up after FIRST_ZOMBIE.until seconds of play
function firstZombie(dt) {
  if (run.wave > 0 || state !== 'play') { run.firstT = null; return; }
  run.firstT -= dt; if (run.firstT > 0) return;
  const eye = camera.position, S = FIRST_ZOMBIE.screen;
  const see = (x, z) => { // no wall or trunk in the way, and on screen left of the gun, clear of the HUD's corners
    const y = ground.height(x, z);
    if (houses.segBlocked(_c.set(x, y + 1.4, z), eye) || (ground.solids && ground.solids.segBlocked(player.pos, _c, 0.15))) return false;
    _c.set(x, y + 1, z).project(camera);
    return _c.z < 1 && _c.x > (touch ? S.touchLeft : S.left) && _c.x < S.right && _c.y > S.bottom && _c.y < S.top;
  };
  const at = findAhead(ground, player, camera.getWorldDirection(_camDir), FIRST_ZOMBIE.minD, FIRST_ZOMBIE.maxD, houses, zombies, see);
  if (!at) { run.firstT = run.playT < FIRST_ZOMBIE.until ? 1 : null; return; }
  const z = new Zombie('walker', scene, { hpMul: 1 }); z.extra = true; z.place(at.x, at.z, ground); zombies.push(z);
  run.firstT = null; run.firstAt = run.playT; run.firstZ = z;
  toast(touch ? 'A zombie is coming! Tap Fire to shoot it.' : 'A zombie is coming! Click to shoot it.', 3);
}
function straggle(dt) {
  run.idleT += dt;
  if (run.idleT < STRAGGLE.after || state !== 'play') return;
  if (!run.straggleMsg) { run.straggleMsg = true; toast(`${run.noiseS > 30 ? 'Your gunfire carries: the dead heard it.' : 'The dead are drifting in.'} ${waveKey()[0].toUpperCase()}${waveKey().slice(1)} when you are ready.`, 3.2); }
  run.straggleT -= dt; if (run.straggleT > 0) return;
  run.straggleT = STRAGGLE.every;
  if (zombies.filter((z) => z.extra && z.alive && !(z.sleep > 0)).length >= STRAGGLE.max) return;
  const at = findSpawn(ground, player, camera.getWorldDirection(_camDir), 35, 58, houses, zombies, arena && arena.spawns);
  if (at) { const z = new Zombie(Math.random() < 0.2 ? 'runner' : 'walker', scene, { hpMul: run.W ? run.W.hpMul : 1 }); z.extra = true; z.place(at.x, at.z, ground); zombies.push(z); save.metrics.straggle = (save.metrics.straggle || 0) + 1; }
}
// ------------------------------------------------------------------ the saved run (Continue on the main page; see savedRun in modes.js)
function snapRun() {
  if (DEMO || !arsenal || !player || player.hp <= 0) return;
  initRuns(save)[run.rules.mode] = {
    v: CONT_V, t: Date.now(), mode: run.rules.mode, day: todayKey(), mut: run.mut ? run.mut.id : null, cls: run.cls, dif: run.rules.difficulty || save.difficulty, wave: run.wave,
    stats: JSON.parse(JSON.stringify(stats)), cur: arsenal.cur,
    guns: arsenal.slots.map((w) => w && { id: w.id, ammo: w.ammo, reserve: w.reserve === Infinity ? -1 : w.reserve }),
    land: run.landId, hp: Math.round(player.hp), grenades: run.grenades, flares: run.flares, battery: run.battery,
    at: { x: +player.pos.x.toFixed(2), z: +player.pos.z.toFixed(2), yaw: +player.yaw.toFixed(3) },
    bars: barricades.list.map((b) => ({ x: b.x, z: b.z, yaw: b.yaw, hp: Math.round(b.hp), paid: b.paid })),
    r: { coins: run.coins, kills: run.kills, heads: run.heads, shots: run.shots, hits: run.hits, playT: Math.round(run.playT), bosses: run.bosses, knife: run.knife, bestStreak: run.bestStreak, revived: run.revived, adWatched: run.adWatched },
  };
}
// where a new run starts: a different place each time (a site's landing spot, or the camp cabin's door)
function pickLanding() {
  const L = [{ id: 'camp', name: 'Camp cabin', x: home.x, z: home.z, yaw: home.yaw }];
  const want = DEBUG && params.get('land');
  for (const s of houses.sites) if (!s.noLand || want === s.id) L.push({ id: s.id, name: s.name, x: s.land.x, z: s.land.z, yaw: Math.atan2(s.x - s.land.x, s.z - s.land.z) }); // no landing in Downtown (debug: ?land=downtown)
  const pool = want ? L.filter((p) => p.id === want) : L.filter((p) => p.id !== save.lastLand);
  const p = pool[Math.floor(Math.random() * pool.length)] || L[0];
  save.lastLand = p.id; return p;
}
function continueRun(mode = null) { const C = savedRun(save, todayKey(), mode); if (C) startRun(C.mode, C); else home$.render(); }
// Play on the main page (and Enter, Run setup, the daily card): the mode's saved run if it has one, else a new run
function playMode(mode) { const C = savedRun(save, todayKey(), mode); if (C) startRun(C.mode, C); else startRun(mode); }
const dropRun = () => { if (run.rules && save.runs) delete save.runs[run.rules.mode]; }; // the run is over: its mode's slot is free
// shop upgrades (permanent) and this run's cards, applied to the gun, health, speed and doors
function applyLoadout() {
  const M = mods(save), S = stats;
  const R = run.rules;
  arsenal.apply({ dmgMul: M.dmgMul * S.dmgMul * R.dmgMul, magAdd: M.magAdd + S.magAdd, reloadMul: M.reloadMul * S.reloadMul, rateMul: S.rateMul, headAdd: S.headAdd + (R.headAdd || 0), pierce: S.pierce, per: gunMods(save) });
  player.maxHp = Math.round((100 + M.hpAdd + S.hpAdd) * R.playerHp);
  player.hp = Math.min(player.hp, player.maxHp);
  run.speedBase = M.speedMul * S.speedMul * R.playerSpeed * (classOf(run.cls).speed || 1);
  houses.setDoorStrength(M.doorMul * S.doorMul);
}
const adrenalineOn = () => stats.adrenaline && player.hp > 0 && player.hp < player.maxHp * 0.35;
function pauseGame() {
  if (state !== 'play') return;
  state = 'pause'; fireHeld = false;
  if (document.pointerLockElement) document.exitPointerLock(); // P pauses too: free the mouse for the menu
  closeMap();
  $('pauseLine').innerHTML = `<span>Wave <b>${Math.max(1, run.wave)}</b></span><span>Kills <b>${run.kills}</b></span><span>Coins <b>${run.coins}</b></span>`;
  panels.pause.open();
  show('pause'); $('pause').querySelector('.box').scrollTop = 0; // Resume in sight, even if the box was left scrolled to Save and quit
  sfx.suspend(true);
  Platform.gameplayStop();
}
function resumeGame() {
  if (state !== 'pause') return;
  state = 'play'; show(null); sfx.suspend(false); if (touch) touch.setEnabled(true);
  lockPointer();
  last = performance.now();
  Platform.gameplayStart();
}
// a number on the game-over screen that counts up
function countUp(el, to, delay, prefix = '') {
  if (hud.reduced || !to) { el.textContent = `${prefix}${to}`; return; }
  const t0 = performance.now() + delay;
  el.textContent = `${prefix}0`;
  const step = (now) => { const k = Math.max(0, Math.min(1, (now - t0) / 800)); el.textContent = `${prefix}${Math.round(to * (1 - (1 - k) ** 3))}`; if (k < 1 && state === 'dead') requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
function gameOver() {
  // the player went down: where (the wave, or the break before one), how long into it, and what did it
  const inWave = run.phase === 'fight' || run.phase === 'cleared';
  telemetry.event('progression_failed', { ...waveData(), duration_sec: Math.round(inWave ? run.playT - (run.waveT0 ?? run.playT) : run.idleT || 0), phase: run.phase, reason: run.lastBy || 'unknown', revived: !!run.revived });
  state = 'dead'; fireHeld = false;
  if (!DEMO) landingStat(run.landId, (L) => { L.deaths++; });
  dropRun(); Platform.save(save); // the run is over unless the second chance brings it back
  closeMap();
  Platform.gameplayStop();
  if (document.pointerLockElement) document.exitPointerLock();
  // a second chance first (once per run, from wave 3, not in the daily), then the results
  const offer = DEMO ? null : reviveOffer({ wave: Math.max(1, run.wave), mode: run.rules.mode, revived: run.revived, coins: save.coins, adReady: Platform.rewardedOk() });
  if (offer) { setTimeout(() => { if (state === 'dead') showRevive(offer); }, 900); return; }
  finishRun(900);
}
// the game-over screen: best waves, missions, coins (after the second chance was turned down, or with none)
function finishRun(delay = 900) {
  if (!run.ended) { run.ended = true; runEnded('died'); }
  state = 'dead'; dropRun();
  if (!DEMO) landingStat(run.landId, (L) => { L.best = Math.max(L.best, run.wave); });
  const reached = Math.max(1, run.wave), cleared = Math.max(0, run.phase === 'fight' ? reached - 1 : reached);
  const R = run.rules, key = R.mode === 'nights' ? 'bestNights' : 'best';
  let newBest = false, dailyBonus = 0; const prevBest = save.best, prevBestFor = save[key] || 0;
  if (R.mode === 'daily') { const was = save.daily.best; dailyBonus = finishDaily(save, reached); newBest = reached > was; run.coins += dailyBonus; }
  else { newBest = reached > save[key]; save[key] = Math.max(save[key], reached); }
  let weekBonus = 0;
  if (run.mut) { weekBonus = finishWeekly(save, reached); run.coins += weekBonus; }
  save.kills += run.kills;
  const beat = recordRun(save, { streak: run.bestStreak, playT: run.playT, heads: run.heads, knife: run.knife, bosses: run.bosses, wave: reached });
  missionsDone(trackMission(save, 'wave', { value: reached }));
  Platform.save(save);
  $('deadT').innerHTML = 'SURVIVOR<span>ELIMINATED</span>';
  $('deadSub').textContent = `Overrun on wave ${reached} in ${modeName(R)}`;
  const bestNow = R.mode === 'daily' ? save.daily.best : save[key];
  const acc = run.shots ? Math.round((100 * run.hits) / run.shots) : 0;
  const picked = Object.values(stats.picks).reduce((a, b) => a + b, 0);
  const notes = [];
  if (dailyBonus) notes.push(`<span>Daily goal reached <b>+${dailyBonus}</b> coins</span>`);
  if (weekBonus) notes.push(`<span>Weekly goal reached <b>+${weekBonus}</b> coins</span>`);
  else if (run.mut && !save.weekly.claimed) notes.push(`<span>${run.mut.name}: reach wave <b>${WEEKLY_GOAL}</b> for the weekly coins</span>`);

  if (newBest && R.mode !== 'daily' && prevBestFor > 0) notes.push(`<span><b>+${reached - prevBestFor}</b> waves past your best</span>`);
  if (run.bestStreak > 2) notes.push(`<span>Best streak <b>x${run.bestStreak}</b></span>`);
  if (run.knife) notes.push(`<span>Knife kills <b>${run.knife}</b></span>`);
  for (const k of beat) notes.push(`<span class="record">${{ streak: 'Best streak ever', longest: 'Longest run ever' }[k]}</span>`);
  if (R.mode === 'classic' && prevBest < NIGHTS_UNLOCK && reached >= NIGHTS_UNLOCK) notes.push('<span><b>Endless Nights unlocked</b></span>');
  if (save.tipsOn && save.cls === 'none' && !save.tips.classes && R.mode !== 'daily' && reached >= 2) { save.tips.classes = true; Platform.save(save); notes.push('<span>Tip: pick a class (Medic, Engineer or Scout) under the modes, next to Play</span>'); }
  $('deadBest').innerHTML = `${newBest ? '<span class="record">New record</span>' : ''}<span>Best wave <b>${bestNow}</b></span><span>Accuracy <b>${acc}%</b></span><span>Upgrade cards <b>${picked}</b></span>${notes.join('')}`;
  $('deadMissionsT').innerHTML = run.done.length ? `<span>Missions</span><span>${run.done.length} completed this run</span>` : '<span>Missions</span>';
  $('deadMissions').innerHTML = missionRows(save);
  if (document.pointerLockElement) document.exitPointerLock();
  setTimeout(() => {
    if (state !== 'dead') return;
    show('dead');
    countUp($('dWaves'), cleared, 350); countUp($('dKills'), run.kills, 450); countUp($('dHeads'), run.heads, 550); countUp($('dCoins'), run.coins, 650, '+');
  }, delay);
}
// ------------------------------------------------------------------ second chance
// the offer: a rewarded ad (only when one can play) or coins, and Give up, all the same size; the game waits
function showRevive(o) {
  save.metrics.revOffer++;
  state = 'revive'; reviveBusy = false; toastT = 0; $('toast').classList.remove('show'); // nothing over the card
  $('revCost').textContent = o.cost;
  $('btnRevAd').classList.toggle('hidden', !o.ad); $('revHow').textContent = o.ad ? 'watch an ad or pay coins' : 'pay coins'; // no ad offered: no ad named
  $('btnRevCoins').disabled = !o.coins;
  $('revMsg').textContent = o.coins ? '' : `You need ${o.cost} coins to revive without an ad.`;
  reviveButtons(true);
  show('revive');
}
function reviveButtons(on) { for (const id of ['btnRevAd', 'btnRevNo']) $(id).disabled = !on; $('btnRevCoins').disabled = !on || save.coins < +$('revCost').textContent; }
async function reviveAd() {
  if (reviveBusy || state !== 'revive') return;
  reviveBusy = true; reviveButtons(false); $('revMsg').textContent = 'Loading the ad...';
  // the game is already still behind the card; the sound is off from the request until the ad is over
  const ok = await Platform.ad('rewarded', (on) => sfx.suspend(on));
  reviveBusy = false;
  if (state !== 'revive') return;
  if (ok) { run.adWatched = true; save.metrics.revAd++; doRevive(); return; } // no reward unless the ad played to the end
  $('btnRevAd').classList.add('hidden'); $('revHow').textContent = 'pay coins'; reviveButtons(true);
  const why = Platform.lastAdStarted ? 'The ad was closed before the end, so no revive from it.' : 'No ad is available right now.';
  $('revMsg').textContent = `${why} ${save.coins >= +$('revCost').textContent ? 'You can still revive with coins.' : 'Try again in a later run.'}`;
}
function reviveCoins() {
  if (reviveBusy || state !== 'revive') return;
  const cost = +$('revCost').textContent; if (save.coins < cost) { sfx.deny(); return; }
  save.coins -= cost; save.metrics.revCoins++; refreshCoins(); Platform.save(save); doRevive();
}
function reviveDecline() { if (reviveBusy || state !== 'revive') return; save.metrics.revNo++; finishRun(0); }
// Retry: a midgame ad first when the run was long enough and no rewarded ad played in it (CrazyGames rules);
// the game waits, the sound is off from the request until the ad is over, and the run starts whatever the ad did
async function retryRun() {
  if (retryBusy || state !== 'dead') return;
  const mode = run.rules.mode;
  if (midgameOk({ sdk: Platform.ok, adWatched: run.adWatched, playT: run.playT, own: Platform.ownAdTimer })) {
    retryBusy = true; for (const id of ['btnRetry', 'btnDeadShop', 'btnHome']) $(id).disabled = true;
    const ok = await Platform.ad('midgame', (on) => sfx.suspend(on));
    if (ok) { save.metrics.midAds++; Platform.save(save); }
    retryBusy = false; for (const id of ['btnRetry', 'btnDeadShop', 'btnHome']) $(id).disabled = false;
    if (state !== 'dead') return;
  }
  startRun(mode);
}
// back up: half health, a few seconds where nothing hurts, and everything close is thrown back
function doRevive() {
  run.revived = true;
  player.revive(REVIVE.hp, REVIVE.shield);
  const p = player.pos;
  fx.burst(new THREE.Vector3(p.x, p.y + 1, p.z), 30, 0x9ad8ff, { speed: 8, life: 0.5, size: 0.14, up: 0.6 });
  for (const z of zombies) {
    if (!z.alive || z.rise > 0) continue;
    const dx = z.pos.x - p.x, dz = z.pos.z - p.z, d = Math.hypot(dx, dz);
    if (d < REVIVE.push && d > 1e-3) { z.knock.x += (dx / d) * REVIVE.knock * z.T.knock; z.knock.z += (dz / d) * REVIVE.knock * z.T.knock; z.stagT = Math.max(z.stagT, 0.8); z.swing = 0; }
  }
  sfx.heal(); haptics.fire('blast');
  state = 'play'; show(null); lockPointer(); last = performance.now();
  Platform.gameplayStart();
  toast('Back on your feet. That was your second chance', 2.4);
}
function goHome() { // coins from kills are already in the save: keep them
  if (state === 'pause' && run.rules) {
    if (run.phase === 'break') snapRun(); // a fight in progress goes back to the break before it
    landingStat(run.landId, (L) => { L.best = Math.max(L.best, run.wave); });
    if (run.rules.mode !== 'daily') { const key = run.rules.mode === 'nights' ? 'bestNights' : 'best'; save[key] = Math.max(save[key] || 0, run.wave); }
    if (!run.ended) { run.ended = true; runEnded('quit'); } // Save and quit from the pause menu
  }
  Platform.gameplayStop(); Platform.save(save); showTitle();
}

// ------------------------------------------------------------------ main page: a few dead shuffling in the dusk behind the cabin
// [metres past the avatar, metres to the screen's right, kind], seen from the main page camera
const MENU_SPOTS = [[10, -3.5, 'walker'], [13, -7.5, 'walker'], [17, -2, 'brute'], [21, -11, 'walker'], [26, -5, 'spitter'], [17, -13, 'walker'], [31, -16, 'walker'], [12, -1, 'walker']];
function spawnMenuZombies() {
  clearMenuZombies();
  // f points from the avatar toward the camera; R is the screen's right
  const f = { x: Math.sin(home.yaw + MENU_ANGLE), z: Math.cos(home.yaw + MENU_ANGLE) }, R = { x: f.z, z: -f.x };
  for (const [back, side, kind] of MENU_SPOTS) {
    const x = home.x - f.x * back + R.x * side, z = home.z - f.z * back + R.z * side;
    if (!ground.dry(x, z) || houses.near(x, z, 2.5)) continue;
    const zb = new Zombie(kind, scene); zb.place(x, z, ground); zb.rise = 0;
    zb.menu = { ax: x, az: z, R, dir: Math.random() < 0.5 ? 1 : -1, t: Math.random() * 3 };
    zb.face = Math.atan2(R.x * zb.menu.dir, R.z * zb.menu.dir);
    menuZ.push(zb);
  }
}
function clearMenuZombies() { for (const z of menuZ) z.dispose(); menuZ = []; }
function updateMenuZombies(dt) {
  for (const z of menuZ) {
    const M = z.menu;
    M.t -= dt;
    if (M.t < 0) { M.dir = Math.random() < 0.3 ? 0 : Math.random() < 0.5 ? 1 : -1; M.t = 2 + Math.random() * 4; }
    const along = (z.pos.x - M.ax) * M.R.x + (z.pos.z - M.az) * M.R.z;
    if (M.dir && Math.abs(along) > 4 && Math.sign(along) === M.dir) M.dir = -M.dir; // stay near the spot
    const sp = z.T.doorDmg ? 0.4 : 0.55, vx = M.R.x * M.dir * sp, vz = M.R.z * M.dir * sp;
    z.vel.x += (vx - z.vel.x) * Math.min(1, dt * 3); z.vel.z += (vz - z.vel.z) * Math.min(1, dt * 3);
    const nx = z.pos.x + z.vel.x * dt, nz = z.pos.z + z.vel.z * dt;
    if (ground.walkable(nx, nz)) { z.pos.x = nx; z.pos.z = nz; }
    z.pos.y = ground.height(z.pos.x, z.pos.z);
    const target = M.dir ? Math.atan2(vx, vz) : Math.atan2(camera.position.x - z.pos.x, camera.position.z - z.pos.z);
    let da = target - z.face; da = Math.atan2(Math.sin(da), Math.cos(da)); z.face += da * Math.min(1, dt * 1.6);
    z.animate(dt, 30, false, true);
    z.rig.root.position.copy(z.pos); z.rig.root.rotation.y = z.face;
  }
}

let bannerT = 0, bossCardT = 0;
// game feel: slow motion for a moment (the last kill of a wave, a boss down, a boss rising), coins flying to the counter
let slowT = 0, slowDur = 0, slowK = 1, coinsFlying = 0;
const SLOW = { lastKill: [0.3, 1.3], bossDown: [0.25, 1.8], bossRise: [0.5, 1.2] };
// a split second of near-stop on a headshot kill, with a gun that fires one shot at a time (an SMG's stream of
// kills would stutter); only the world stops: the player's feet, view and gun keep going (PLAYER_SLOW)
let stopT = 0, stopCool = 0, stopNow = false; const HITSTOP = { t: 0.045, cool: 0.8, k: 0.04 };
function hitStop() { if (!save.slowmo || DEMO || stopCool > 0 || arsenal.w.G.auto) return; stopT = HITSTOP.t; stopCool = HITSTOP.cool; }
// in slow motion the player keeps most of their speed: it is the world that slows, never the controls
const PLAYER_SLOW = 0.8;
const playerScale = (ts) => (stopNow ? 1 : Math.max(ts, PLAYER_SLOW));
function slowMo([k, dur]) { if (!save.slowmo || (slowT > 0 && k > slowK)) return false; slowT = slowDur = dur; slowK = hud && hud.reduced ? Math.max(k, 0.5) : k; return true; }
function timeScale(dt) { stopCool -= dt; stopNow = stopT > 0; if (stopNow) { stopT -= dt; return HITSTOP.k; } if (slowT <= 0) return 1; slowT -= dt; const u = 1 - Math.max(0, slowT) / slowDur; return u < 0.55 ? slowK : slowK + (1 - slowK) * ((u - 0.55) / 0.45) ** 2; }
function coinFly(p, coins) {
  if (!coins || hud.reduced || state !== 'play') return;
  _sp.copy(p).project(camera); if (_sp.z > 1) return;
  const layer = $('dmgLayer'), target = $('runCoins'); if (!layer || !target) return;
  const L = layer.getBoundingClientRect(), T = target.getBoundingClientRect(); if (!T.width) return;
  const x0 = (_sp.x * 0.5 + 0.5) * L.width, y0 = (-_sp.y * 0.5 + 0.5) * L.height, dx = T.left + T.width / 2 - L.left - x0, dy = T.top + T.height / 2 - L.top - y0;
  for (let i = 0, n = Math.min(3, 1 + Math.floor(coins / 20)); i < n && coinsFlying < 9; i++) {
    coinsFlying++; const el = document.createElement('div'), j = (Math.random() - 0.5) * 70; el.className = 'coinFly'; el.style.left = `${x0}px`; el.style.top = `${y0}px`; layer.appendChild(el);
    const dur = 620 + i * 90, a = el.animate([{ transform: 'translate(0,0) scale(.5)', opacity: 0.3 }, { transform: `translate(${dx * 0.2 + j}px,${dy * 0.2 - 45}px) scale(1.15)`, opacity: 1, offset: 0.3 }, { transform: `translate(${dx}px,${dy}px) scale(.7)`, opacity: 1 }], { duration: dur, easing: 'ease-in', fill: 'forwards' });
    const done = () => { if (!el.isConnected) return; el.remove(); coinsFlying--; target.parentElement.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.22)' }, { transform: 'scale(1)' }], { duration: 240 }); };
    a.onfinish = done; setTimeout(done, dur + 400); // never left behind, even if the animation does not run
  }
}
function bossIntro(z) { // a name card in letterbox bars as the boss rises, and the world slows for a beat
  $('bcName').textContent = z.T.name; $('bcName').style.color = z.T.color || '#d84aff'; $('bcSub').textContent = `Wave ${run.wave}. ${z.T.tip}`;
  $('banner').classList.remove('show'); bannerT = 0; // the wave's own banner gives way
  $('bossCard').classList.add('show'); bossCardT = 3; slowMo(SLOW.bossRise); sfx.roar(1);
}
function banner(title, sub = '', dur = 2) {
  $('bannerT').textContent = title; $('bannerS').textContent = sub;
  $('banner').classList.add('show'); bannerT = dur;
}
function toast(text, dur = 1.8) { const el = $('toast'); el.textContent = text; el.classList.add('show'); toastT = dur; }

// ------------------------------------------------------------------ waves: fight -> cleared -> pick a card -> break -> next wave
const QUIET = { search: 2 }; // a break counts as quiet with this many searches and no shot
function startWave(n) {
  const W = waveSpec(n, Math.random, run.rules);
  if (run.idleT > 0 && !DEMO) { save.metrics.breaks = (save.metrics.breaks || 0) + 1; save.metrics.breakS = (save.metrics.breakS || 0) + Math.round(run.idleT); }
  if (!DEMO && (run.breakSearch || 0) >= QUIET.search && !run.breakShots) missionsDone(trackMission(save, 'quiet')); // a quiet break: searched, no shot
  run.breakShots = 0; run.breakSearch = 0;
  run.idleT = 0; run.straggleT = 0; run.straggleMsg = false; run.alphaWarn = null; run.noiseS = 0;
  run.wave = n; run.W = W; run.queue = W.queue.slice(); run.toSpawn = run.queue.length; run.phase = 'fight';
  run.waveT0 = run.playT; telemetry.event('progression_started', waveData());
  run.maxAlive = Math.min(W.maxAlive, Platform.device === 'desktop' ? 40 : 20);
  run.spawnT = 0.5;
  ZOMBIE_MODS.speed = (W.night ? 1.15 : 1) * run.rules.zombieSpeed * (W.speedMul || 1); // past wave 10 a little faster each wave
  dayNight.set(W.night);
  if (!(DEBUG && WEATHER[params.get('weather')])) env.weatherForWave(n, W); // scenery only: the wave is the same in any weather
  sfx.wave();
  if (W.night && run.flares < FLARE.max) { run.flares++; setTimeout(() => state === 'play' && toast(touch ? 'You have a flare: tap Flare to draw them away' : `You have a flare: ${K('flare')} throws it to draw them away`, 3), 2600); }
  if (objectiveWave(n, W.boss)) { // a bonus: a supply cache to open or a radio to guard
    const kind = objectiveKind(n), o = objective.start(kind, n, player, ground, houses, ground.solids);
    if (o) setTimeout(() => state === 'play' && objective.cur === o && toast(kind === 'cache' ? `Bonus: a supply cache is nearby. ${touch ? 'Hold Use' : `Hold ${K('use')}`} at it to open it` : 'Bonus: guard the radio. Stay near it for 15 s', 3.5), 2600);
  }
  const intro = W.intro && TYPES[W.intro];
  const title = `Wave ${n}${W.horde ? ' \u00B7 Horde!' : W.boss ? ' \u00B7 BOSS' : ''}`;
  if (W.boss && W.bosses && W.bosses.length > 1) { const [A, B] = W.bosses.map((k) => TYPES[k]); banner(title, `${A.name} rises, and ${B.name} follows. Aim for the heads.`, 4); sfx.roar(0.5); }
  else if (W.boss) { const B = TYPES[W.bossKind || bossFor(n)]; banner(title, `${B.name} rises. ${B.tip}`, 4); sfx.roar(0.5); }
  else if (intro) banner(title, `New zombie: ${intro.name}. ${intro.tip}`, 3.6);
  else banner(title, n === 1 ? (touch ? 'Stick to move \u00B7 drag to aim \u00B7 Fire to shoot \u00B7 tap the map to open it' : `${K('up')}${K('left')}${K('down')}${K('right')} move \u00B7 mouse aim \u00B7 click shoot \u00B7 ${K('reload')} reload \u00B7 ${K('map')} map`) : `${run.toSpawn} zombies incoming${W.night ? ' \u00B7 night: they are faster' : ''}`, 2.4);
}
// the break before wave n counts down (breakFor in waves.js: a minute before the first wave and before a hard one)
function startBreak(n) { const B = breakFor(n, run.rules); run.breakT = run.breakLen = B.t; run.breakWhy = B.why; }
// a new player's first break waits for the tutorial to be done or skipped before it counts
const breakHeld = () => !!(tut && tut.active && run.wave === 0);
// what comes after the break, for the countdown: "Wave 4", "BOSS wave", "Horde", "Night wave"
function breakLabel() { const w = run.breakWhy; return w === 'boss' ? 'BOSS wave' : w === 'horde' ? 'Horde' : w === 'night' || nightAt(run.rules, run.wave + 1) ? 'Night wave' : `Wave ${run.wave + 1}`; }
const HELD = 1e6; // a countdown this long was stopped on purpose (__dbg.calm, tests): the wave line says held
const clock = (s) => { const c = Math.max(0, Math.ceil(s)); return `${Math.floor(c / 60)}:${String(c % 60).padStart(2, '0')}`; };
// the countdown called out: a toast at BREAK.warn seconds, a click on each of the last three
function breakCues(before, now) {
  if (before > BREAK.warn && now <= BREAK.warn) { toast(`${breakLabel()} in ${BREAK.warn} s${touch ? '' : ` (${K('wave')} to start now)`}`, 2); sfx.click(); }
  if (Math.ceil(now) !== Math.ceil(before) && Math.ceil(before) <= 4 && now > 0) sfx.click(); // at 3, 2 and 1
}
function updateWaves(dt) {
  if (run.phase === 'break') { // between waves the island is the player's for a while: the next wave comes when the countdown ends, or sooner when they say so
    if (DEMO) { run.breakT -= dt; if (run.breakT <= 0) startWave(run.wave + 1); return; }
    if (!breakHeld()) { const b = run.breakT; run.breakT -= dt; breakCues(b, run.breakT); if (run.breakT <= 0) { startWave(run.wave + 1); return; } }
    if (run.firstT != null) firstZombie(dt);
    straggle(dt);
    return;
  }
  if (run.phase === 'cleared') {
    run.cardT -= dt;
    if (run.cardT <= 0) showCards(); // after every wave, a boss wave too: there is no last wave and nothing asks to stop
    return;
  }
  const alive = waveAlive();
  if (run.queue.length) {
    run.spawnT -= dt; if (run.alphaWarn) run.alphaWarn.t -= dt;
    if (run.spawnT <= 0 && alive < run.maxAlive) {
      const type = run.queue[0];
      const camDir = camera.getWorldDirection(new THREE.Vector3());
      if (type === 'alpha' && (!run.alphaWarn || run.alphaWarn.t > 0)) { if (!run.alphaWarn) alphaWarning(camDir); run.spawnT = 0.1; } // first a howl far off, then it comes
      else {
      const quick = type === 'runner' || type === 'hound' || type === 'alpha', dog = type === 'hound' || type === 'alpha';
      let at = null;
      if (dog && run.pack && run.playT - run.pack.t < 3) for (let k = 0; k < 8 && !at; k++) { const a = Math.random() * Math.PI * 2, x = run.pack.x + Math.cos(a) * 1.8, z = run.pack.z + Math.sin(a) * 1.8; if (spawnOk(ground, x, z, houses, zombies)) at = { x, z, tier: run.pack.tier }; } // a pack rises together
      if (!at && type === 'alpha' && run.alphaWarn && spawnOk(ground, run.alphaWarn.x, run.alphaWarn.z, houses, zombies)) at = run.alphaWarn; // where it howled
      if (!at) at = findSpawn(ground, player, camDir, quick ? 40 : TYPES[type].boss ? 24 : 30, quick ? 66 : TYPES[type].boss ? 40 : 58, houses, zombies, arena && arena.spawns);
      if (at) { run.spawnTier[at.tier] = (run.spawnTier[at.tier] || 0) + 1; const z = new Zombie(type, scene, { hpMul: run.W.hpMul }); z.place(at.x, at.z, ground); zombies.push(z); run.queue.shift(); if (TYPES[type].boss) bossIntro(z); if (dog) { const P = run.pack && run.playT - run.pack.t < 3 ? run.pack : null; if (type === 'hound' && run.alpha && run.alpha.alive && !(run.alpha.flee > 0) && zombies.filter((o) => o.leader === run.alpha).length < PACK) z.leader = run.alpha; else if (type === 'hound' && P && P.leader) z.leader = P.leader; run.pack = { x: at.x, z: at.z, t: run.playT, tier: at.tier, leader: type === 'alpha' ? z : P ? P.leader : null }; if (type === 'alpha') { run.alpha = z; run.alphaWarn = null; } } }
      run.spawnT = at && dog && run.queue[0] === 'hound' ? 0.15 : run.W.spawnGap * (0.6 + Math.random() * 0.8);
      }
    }
    run.toSpawn = run.queue.length;
  } else if (alive === 0 && !zombies.some((z) => !z.extra)) {
    run.phase = 'cleared'; run.cardT = 1.5;
    telemetry.event('progression_completed', { ...waveData(), duration_sec: Math.round(run.playT - (run.waveT0 ?? run.playT)) });
    if (objective.cur && !objective.cur.done) toast('The bonus slipped away', 1.6);
    objective.clear();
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
  state = 'cards'; fireHeld = false; aiming = false; if (touch) touch.setEnabled(false);
  if (document.pointerLockElement) document.exitPointerLock();
  $('cardsT').textContent = `Wave ${run.wave} cleared`;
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
  lockPointer(); if (touch) touch.setEnabled(true);
  afterCard();
}
// the player is ready: the next wave starts now (N, or Start wave on a phone)
function startNextWave() {
  if (state !== 'play' || run.phase !== 'break') return;
  sfx.click(); startWave(run.wave + 1);
}
const waveKey = () => (touch ? 'tap Start wave' : `press ${K('wave')}`);
function afterCard() {
  run.phase = 'break'; if (DEMO) run.breakT = 6; else startBreak(run.wave + 1);
  run.idleT = 0; run.straggleT = 0; run.straggleMsg = false; snapRun(); Platform.save(save);
  placeSleepers(3, 40); // more of the dead have crawled into the buildings
  for (const L of houses.lootSpots()) if (!L.stock && Math.random() < LOOT_RESTOCK) L.stock = true; // some cupboards have something again
  const hard = run.breakWhy === 'boss' || run.breakWhy === 'horde' || run.breakWhy === 'night', K1 = `${waveKey()[0].toUpperCase()}${waveKey().slice(1)}`;
  const build = barricades.list.length < BARRICADE.max ? ` (${touch ? 'Build' : 'B'} boards it up, ${buildCost()} coins)` : '';
  // a hard wave next: a minute to find a room and board up its doorway; otherwise a short look round
  setTimeout(() => state === 'play' && run.phase === 'break' && toast(hard ? `${clock(run.breakLen)} before the ${breakLabel()}: find a room and hold its doorway${build}. ${K1} if you are ready sooner.` : `Next wave in ${clock(run.breakLen)}: look around, collect, build. ${K1} to start it sooner.`, hard ? 4.2 : 3.4), 2400);
  if (!hard && !run.buildHint && barricades.list.length < BARRICADE.max) { run.buildHint = true; setTimeout(() => state === 'play' && run.phase === 'break' && toast(`${touch ? 'Tap Build' : 'B'}: put up a barricade (${buildCost()} coins)`, 2.4), 6200); }
  dropCrate();
  const nextNight = nightAt(run.rules, run.wave + 1), nowNight = run.W && run.W.night;
  // nightfall and dawn have their own banner; a boss or a horde coming next is said in it too, not hidden by it
  const comes = run.breakWhy === 'boss' ? 'The BOSS' : run.breakWhy === 'horde' ? 'A horde' : '';
  if (nextNight && !nowNight && run.rules.night !== 'always') { dayNight.set(true); sfx.night(); banner('Night is falling', `Zombies are faster in the dark, but pay 50% more. ${clock(run.breakLen)} to find a safehouse.${comes ? ` ${comes} comes with it.` : ''}`, 3); }
  else if (!nextNight && nowNight && run.rules.night !== 'always') { dayNight.set(false); sfx.dawn(); banner('Dawn', comes ? `You survived the night. ${comes} comes next: ${clock(run.breakLen)} to get ready.` : 'You survived the night', comes ? 3.2 : 2.2); }
  else if (run.breakWhy === 'boss') banner('Boss wave next', `${clock(run.breakLen)} to get ready. Stock up and pick your ground.`, 3);
  else if (run.breakWhy === 'horde') banner('A horde is coming', `${clock(run.breakLen)} to get ready. Board up a doorway and hold it.`, 3);
}
function renderPicks() {
  $('picks').innerHTML = Object.entries(stats.picks).map(([id, n]) => { const c = cardById(id); return `<span title="${c.name}">${c.icon}${n > 1 ? `<small>${n}</small>` : ''}</span>`; }).join('');
}
const cardById = (id) => CARDS.find((c) => c.id === id);

// ------------------------------------------------------------------ combat
const _mz = new THREE.Vector3(), _c = new THREE.Vector3(), _sp = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0), _bd = new THREE.Vector3();
function shoot() {
  const fp = player.view === 'first';
  if (fp) vm.muzzleWorld(camera, _mz); else player.muzzleWorld(_mz);
  const W = arsenal.w, dry = W.cool <= 0 && !W.reloading && W.ammo <= 0;
  fx.gun = W.id; sfx.setGun(W.id); // which tracer, flash and dry click (looks and sound only)
  const raw = W.fire({ cam: camera, ground, zombies, muzzle: _mz, fx, sfx, houses, solids: save.cover ? ground.solids : null, barrels, t0: fp ? 0.25 : 3.2 });
  fx.gun = null;
  if (!raw) { if (dry) hud.dry(); return; }
  run.shots++; if (run.phase === 'break') run.breakShots = (run.breakShots || 0) + 1;
  for (const b of W.barrelsHit || []) barrels.ignite(b, BARREL.fuse); // a fuel drum shot goes up
  if (W.G.flame) { camera.getWorldDirection(_bd); for (const b of barrels.inCone(_mz, _bd, Math.cos(W.G.spread + 0.2), W.G.range)) if (!houses.segBlocked(player.pos, b)) barrels.ignite(b, BARREL.flameFuse, true); } // one in the flames catches, then goes
  if (W.G.silent && W.lastEnd) dropBolt(W.lastEnd);
  if (W.G.noise) { // a shot wakes the dead within its noise; in a break it also draws the stragglers sooner
    wakeNear(player.pos, W.G.noise); if (map) map.noise(player.pos.x, player.pos.z, W.G.noise);
    if (run.phase === 'break' && !DEMO) { const add = W.G.noise * NOISE.breakK; run.idleT += add; run.noiseS = (run.noiseS || 0) + add; }
  }
  if (!W.G.flame || W.ammo === Math.floor(W.G.mag * 0.25)) sfx.afterShot(W); // the flamethrower pings once, as the fuel runs low
  hud.shot();
  if (fp) vm.fire(W, aiming); // hands, recoil, flash, smoke and casings: looks only
  else { player.anim.fire(W.ammo); if (!W.G.silent && !W.G.flame && (!W.G.auto || Math.random() < 0.35)) fx.muzzleSmoke(_mz, camera.getWorldDirection(_sp), W.G.auto ? 1 : 2); }
  player.recoil = 1;
  player.pitch = Math.min(1.2, player.pitch + W.G.kick);
  const heavy = W.G.pellets > 1 || W.id === 'rifle';
  shake = Math.max(shake, heavy ? 0.35 : W.G.flame ? 0.04 : 0.15);
  hud.fire(heavy);
  if (heavy) haptics.fire('heavyShot');
  const adr = adrenalineOn() ? 1.35 : 1;
  // shotgun pellets: one hit (and one number) per zombie
  const byZ = new Map();
  for (const h of raw) { const g = byZ.get(h.z); if (g) { g.dmg += h.dmg; g.head = g.head || h.head; } else byZ.set(h.z, { ...h }); }
  let flamed = false;
  for (const h of byZ.values()) {
    if (h.flame) { if (!flamed) { flamed = true; run.hits++; } flameHit(h, W, adr); continue; }
    const helm = h.head && h.z.helmetHp > 0, hd = h.head && !helm; // a helmet takes the headshot: it clangs and counts as no headshot
    run.hits++; if (hd) run.heads++;
    h.dmg *= adr;
    const killed = h.z.damage(h.dmg, h.dir, h.head, h.cy);
    fx.hit(h.point, h.dir, { head: hd, kill: killed, kind: h.z.type }); // blood (or dust, with Blood off), sparks for a headshot
    if (helm) fx.burst(h.point, 6, 0xffd080, { speed: 5, life: 0.25, size: 0.05, grav: 6 });
    damageNumber(h.point, Math.round(helm ? h.dmg * HELMET_PASS : h.dmg), hd, killed);
    const boss = !!h.z.T.boss;
    if (killed) { const c = killReward(h.z, hd, W.id); sfx.kill(hd, h.point, h.z.type); if (hd) haptics.fire('head'); hitmark(hd ? 'kill head' : 'kill'); hud.kill(hd, c, boss); if (hd) hitStop(); if (stats.shock && hd) shockwave(h.z); }
    else { sfx.hit(hd, h.point, boss || helm ? 'boss' : h.z.type); hitmark(hd ? 'head' : boss || helm ? 'boss' : 'body'); if (boss) hud.bossHit(); }
    if (h.z.helmetOff) { h.z.helmetOff = false; if (!run.helmTip) { run.helmTip = true; toast('Helmet off! Now go for the head', 1.8); } }
  }
}
// a lick of fire: a little damage now, and the zombie keeps burning (burnStep); no number for every tick
function flameHit(h, W, adr) {
  const z = h.z, F = W.G.flame;
  z.burnT = F.burn; z.burnDps = Math.max(z.burnDps || 0, F.dps * (W.G.dmg / GUNS[W.id].dmg)); z.burnBy = W.id;
  if (z.damage(h.dmg * adr, null, false, 1)) { const c = killReward(z, false, W.id); sfx.kill(false, h.point, z.type); hitmark('kill'); hud.kill(false, c, !!z.T.boss); }
  else if (time - (run.flameMark || 0) > 0.15) { run.flameMark = time; hitmark('body'); if (z.T.boss) hud.bossHit(); }
}
// zombies on fire burn for a few seconds after the flame leaves them; a death by burning is the kill of whatever lit
// it (the flamethrower or a fuel drum). Fire spreads: now and then a burning zombie lights the nearest one touching it
// (every 1/rate seconds while it still has min seconds to burn; each step down burns weaker, and dies out below minDps)
const FIRE_SPREAD = { r: 1.4, rate: 1.2, burn: 2.2, k: 0.8, min: 0.8, minDps: 3 };
function setBurning(z, t, dps, by) { if (!(z.burnT > 0)) z.spreadT = 0; z.burnT = Math.max(z.burnT || 0, t); z.burnDps = Math.max(z.burnDps || 0, dps); z.burnBy = by; }
function burnStep(dt) {
  let fires = 0; for (const z of zombies) if (z.alive && z.burnT > 0) fires++; for (const b of barrels.list) if (b.flame && !b.gone) fires++;
  emberK = emberRate(fires, gfx.level === 'low');
  for (const z of zombies) {
    if (!(z.burnT > 0) || !z.alive) continue;
    z.burnT -= dt;
    z.spreadT = (z.spreadT || 0) + dt;
    if (z.burnT > FIRE_SPREAD.min && z.spreadT >= 1 / FIRE_SPREAD.rate && z.burnDps * FIRE_SPREAD.k >= FIRE_SPREAD.minDps) {
      z.spreadT = 0; let near = null, nd = FIRE_SPREAD.r;
      for (const o of zombies) { if (o === z || !o.alive || o.burnT > 0) continue; const d = Math.hypot(o.pos.x - z.pos.x, o.pos.z - z.pos.z); if (d < nd) { nd = d; near = o; } }
      if (near) { setBurning(near, FIRE_SPREAD.burn, z.burnDps * FIRE_SPREAD.k, z.burnBy || 'flamer'); run.spread = (run.spread || 0) + 1; }
    }
    if (z.damage(z.burnDps * dt, null, false, 1)) { const c = killReward(z, false, z.burnBy || 'flamer'); hud.kill(false, c, !!z.T.boss); }
    else if (Math.random() < dt * emberK) fx.burst(z.center(_c), 1, Math.random() < 0.5 ? 0xff8a20 : 0xffc040, { speed: 0.8, up: 2.5, life: 0.45, size: 0.14, grow: 2, grav: -3 });
    if (z.burnT <= 0) z.burnDps = 0;
  }
}
// a sleeper killed in its sleep with the knife or the crossbow pays extra; a knife (or bat) in a sleeper hits stab times as hard
const SILENT = { coins: 15, causes: ['melee', 'crossbow'], stab: 3 };
function killReward(z, head, cause = '') {
  run.kills++;
  run.streak = time - run.lastKillT < 2.2 ? run.streak + 1 : 1; run.lastKillT = time; run.bestStreak = Math.max(run.bestStreak, run.streak);
  if (cause === 'melee') run.knife++;
  const c = Math.round(killCoins(z.T, head) * stats.coinMul * run.rules.coinMul * (run.W && run.W.night ? 1.5 : 1) * (z.T.boss && run.W ? Math.max(1, run.W.n / 10) : 1));
  missionsDone(trackMission(save, 'kill', { type: z.type, head, cause }));
  if (z.diedAsleep && SILENT.causes.includes(cause)) { const b = Math.round(SILENT.coins * run.rules.coinMul); save.coins += b; run.coins += b; run.silent = (run.silent || 0) + 1; toast(`Silent kill +${b} coins`, 1.2); missionsDone(trackMission(save, 'silent')); } // a sleeper put down without a sound
  if (z.T.boss) { missionsDone(trackMission(save, 'boss')); run.bosses++; }
  if (z.T.leader) { // the Alpha is down: its pack runs (and pays as if killed)
    let n = 0; for (const o of zombies) if (o.leader === z && o.alive && !(o.flee > 0)) { o.flee = z.T.flee; o.rallyT = 0; n++; }
    if (n) { const pay = Math.round(n * TYPES.hound.coins * stats.coinMul * run.rules.coinMul); save.coins += pay; run.coins += pay; toast(`The Alpha is down. Its pack runs! +${pay} coins`, 2.2); }
  }
  save.coins += c; run.coins += c;
  coinFly(z.center(new THREE.Vector3()), c);
  if (!save.firstKill && !DEMO) { // the player's first kill ever: a bonus, the coin sound and a buzz (FIRST_KILL in gameplay.js)
    save.firstKill = true; const b = Math.round(FIRST_KILL.coins * run.rules.coinMul); save.coins += b; run.coins += b;
    sfx.coin(); haptics.fire('build'); toast(`First kill! +${b} coins`, 2.4); Platform.save(save);
    telemetry.event('first_kill', { sec: Math.round(run.playT), early: z === run.firstZ, head: !!head });
  }
  if (z.T.boss) slowMo(SLOW.bossDown);
  else if (!z.extra && run.phase === 'fight' && !run.queue.length && !zombies.some((o) => o.alive && !o.extra)) { if (slowMo(SLOW.lastKill)) run.lastSlow = (run.lastSlow || 0) + 1; } // the last of the wave
  const steal = stats.lifesteal + (run.rules.lifesteal || 0); // cards, and the Bloodthirst mutator
  if (steal && player.hp > 0) player.hp = Math.min(player.maxHp, player.hp + steal);
  // drops: a brute always leaves a medkit; the boss a pile of everything
  const r = Math.random(), x = z.pos.x, zz = z.pos.z, near = (k) => pickups.spawn(k, x + (Math.random() - 0.5) * 2.5, zz + (Math.random() - 0.5) * 2.5, ground);
  if (z.T.boss) {
    for (const k of ['med', 'med', 'ammo', 'ammo', 'grenade', 'grenade', 'grenade']) if (k !== 'med' || !run.rules.noMed) near(k);
    sfx.bossDown(); shake = 1.4;
    fx.burst(z.center(new THREE.Vector3()), 50, z.T.howl ? 0xc8ff3a : 0xd84aff, { speed: 8, life: 0.9, size: 0.25, up: 2 });
    banner(`${z.T.name} is down!`, `+${c} coins`, 3.5);
  } else if (z.T.doorDmg) { if (!run.rules.noMed) near('med'); }
  else if (r < 0.06) { if (!run.rules.noMed) near('med'); }
  else if (r < 0.14 && arsenal.primary) near('ammo');
  else if (r < 0.18) near('grenade');
  return c;
}
// after every wave a supply crate parachutes in nearby: a gun (not the one you carry) and 2 grenades
function dropCrate() {
  for (let k = 0; k < 40; k++) {
    const radio = save.camp.radio, a = Math.random() * Math.PI * 2, r = radio > 1 ? 8 + Math.random() * 6 : radio ? 12 + Math.random() * 10 : 20 + Math.random() * 18, x = player.pos.x + Math.sin(a) * r, z = player.pos.z + Math.cos(a) * r;
    if (!ground.dry(x, z) || houses.near(x, z, 3) || (ground.solids && ground.solids.blocked(x, z, 1.2))) continue; // not inside a trunk or a truck
    const choices = PRIMARIES.filter((g) => !arsenal.primary || arsenal.primary.id !== g);
    const gun = choices[Math.floor(Math.random() * choices.length)];
    pickups.spawn('crate', x, z, ground, { gun, grenades: 2 + radio, label: `${GUNS[gun].name} + ${2 + radio} grenades` });
    sfx.flare(); toast('Supply drop incoming! Follow the beam', 2.5);
    return true;
  }
  return false;
}
// a gun the player swapped out lies on the ground (as it was: its rounds kept) for 2 minutes; walking over it, once
// they have stepped away, swaps it back in (DROPPED_GUN; Pickups in src/pickups.js)
const DROPPED_GUN = { life: 120, away: 2.2 };
function dropGun(w, x, z) {
  if (!w || w.id === 'pistol') return null;
  let at = { x, z };
  for (let k = 0; k < 12; k++) { // a dry spot clear of trunks, a step from where it fell
    const a = k * 2.4, r = k ? 0.8 + 0.15 * k : 0, px = x + Math.sin(a) * r, pz = z + Math.cos(a) * r;
    if (ground.walkable(px, pz) && !ground.wading(px, pz) && !(ground.solids && ground.solids.blocked(px, pz, 0.35))) { at = { x: px, z: pz }; break; }
  }
  return pickups.spawn('gun', at.x, at.z, ground, { gun: w.id, weapon: w, label: w.G.name, life: DROPPED_GUN.life, away: DROPPED_GUN.away });
}
// walking over a pickup; false leaves it on the ground
function takePickup(P) {
  if (state !== 'play') return false;
  // each pickup shows a card with what it was (Hud.loot): its icon then flies to its place in the HUD
  if (P.kind === 'med') { if (player.hp >= player.maxHp) return false; const n = classOf(run.cls).med || 35; player.hp = Math.min(player.maxHp, player.hp + n); sfx.heal(); hud.loot({ kind: 'health', title: 'Medkit', amount: `+${n} health` }); return true; }
  if (P.kind === 'ammo') { const w = arsenal.primary, got = w ? w.addAmmo(Math.ceil(w.G.reserve * 0.4)) : 0; if (!got) return false; sfx.pickup(); hud.loot({ kind: 'ammo', title: `${w.G.name} ammo`, amount: `+${got}` }); return true; }
  if (P.kind === 'bolt') { const w = arsenal.primary; if (!w || w.id !== 'crossbow' || !w.addAmmo(1)) return false; sfx.pickup(); hud.loot({ kind: 'bolt', title: 'Bolt', amount: '+1' }); return true; }
  if (P.kind === 'grenade') { if (run.grenades >= MAX_NADES) return false; run.grenades++; sfx.pickup(); hud.loot({ kind: 'grenade', title: 'Grenade', amount: '+1', sub: touch ? null : `${K('grenade')} to throw` }); return true; }
  if (P.kind === 'gun') { // a gun left on the ground: swap it back in, the one in hand goes down in its place
    const old = arsenal.put(P.weapon); player.setGun(arsenal.w.id); dropGun(old, P.x, P.z);
    sfx.pickup(); haptics.fire('build');
    hud.loot({ kind: 'gun', gun: P.weapon.id, title: P.weapon.G.name, amount: 'BACK IN HAND', sub: old && old.id !== 'pistol' ? `${old.G.name} left on the ground` : null });
    return true;
  }
  if (P.kind === 'crate') {
    const old = arsenal.primary, got = arsenal.give(P.gun); player.setGun(arsenal.w.id);
    const left = got === 'new' && old ? dropGun(old, P.x, P.z) : null; // the gun it replaced: on the ground, to swap back
    run.grenades = Math.min(MAX_NADES, run.grenades + P.grenades);
    missionsDone(trackMission(save, 'crate'));
    sfx.buy(); fx.burst(new THREE.Vector3(P.x, P.y + 0.6, P.z), 16, 0xffe36a, { speed: 4, life: 0.5, size: 0.1 });
    if (P.grenades) hud.loot({ kind: 'grenade', title: 'Grenades', amount: `+${P.grenades}` });
    if (got !== 'new') hud.loot({ kind: 'ammo', title: `${GUNS[P.gun].name} ammo`, amount: 'FULL' });
    else hud.loot({ kind: 'gun', gun: P.gun, title: GUNS[P.gun].name, amount: 'NEW GUN', sub: left ? `Your ${old.G.name} is on the ground: walk back over it to swap` : touch ? null : '1/2 or Q to switch' });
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
function switchGun(i) { if ((i === 'swap' ? arsenal.swap() : arsenal.select(i))) { player.setGun(arsenal.w.id); sfx.setGun(arsenal.w.id); sfx.swap(arsenal.w.id); } }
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
  wakeNear(p, E.radius * 4);
  const bloat = src && src.T && src.T.explode;
  fx.shockwave(p, E.radius, bloat ? 0xc8e040 : 0xffa040, 0.45); fx.flashAt(p, 14, bloat ? 0xd8f060 : 0xffb050, 0.18);
  if (bloat) { // a bloater bursts: chunks and goo, and the ground around it splashed
    fx.burst(p, 18, 0x8e8a2a, { speed: 7, up: 2.5, life: 0.9, size: 0.16, grav: 14, jitter: 0.3 });
    for (let k = 0; k < 5; k++) { const a = Math.random() * Math.PI * 2, r = Math.random() * E.radius * 0.6; fx.splat(p.x + Math.sin(a) * r, p.z + Math.cos(a) * r, 0.4 + Math.random() * 0.6, 0x7e7a22); }
  } else fx.splat(p.x, p.z, 1.3, 0x1e1a16, 14); // a scorch mark
  fx.burst(p, 40, 0xffb040, { speed: 9, life: 0.55, size: 0.24, up: 2 });
  fx.burst(p, 24, 0xc8e040, { speed: 4, life: 1, size: 0.35, grow: 1.6, grav: -1 });
  fx.smoke(p, 0x6a6a3a);
  const dp = Math.hypot(z.pos.x - player.pos.x, z.pos.z - player.pos.z);
  sfx.explode(Math.max(0.15, 1 - dp / 60), z.pos); shake = Math.max(shake, 1.2 * Math.max(0, 1 - dp / 25)); if (dp < 18) haptics.fire('blast');
  if (state === 'play' && dp < E.radius && !houses.segBlocked(z.pos, player.pos)) zombieAttack(src, E.dmg * (1 - 0.6 * dp / E.radius), true);
  for (const b of barricades.list.slice()) if (Math.hypot(b.x - z.pos.x, b.z - z.pos.z) < E.radius + 1) barricadeHit(b, E.door);
  for (const o of zombies) {
    if (o === src || !o.alive || o.rise > 0.5) continue;
    const dx = o.pos.x - z.pos.x, dz = o.pos.z - z.pos.z, d = Math.hypot(dx, dz);
    if (d >= E.radius || houses.segBlocked(z.pos, o.pos)) continue;
    const dir = new THREE.Vector3(dx / (d || 1), 0, dz / (d || 1));
    o.knock.addScaledVector(dir, 6 * (1 - d / E.radius) * o.T.knock);
    if (o.damage(E.zdmg * (1 - 0.5 * d / E.radius), null)) killReward(o, false, E.cause || (src ? 'bloater' : 'grenade'));
  }
  for (const H of houses.list) { const c = H.doorCenter(); if (!H.open && !H.broken && Math.hypot(c.x - z.pos.x, c.z - z.pos.z) < E.radius) zombieDoor(H, H.hitDoor(E.door), 'hit'); }
  for (const b of barrels.near(z.pos, Math.min(E.radius, BARREL.chain))) barrels.ignite(b, BARREL.chainFuse); // fuel drums near a blast go up too
}
// the drum under the crosshair (no wall in between, within DRUM_AIM m) gets a red rim; the first time one is aimed at
// with the dead near it, a tip says what it is for
const DRUM_AIM = 45;
function aimDrum() {
  if (state !== 'play' || player.hp <= 0) { if (barrels.aimed) barrels.aim(null); return; }
  camera.getWorldDirection(_bd); const h = barrels.rayHit(camera.position, _bd, 0, DRUM_AIM);
  let b = h ? h.b : null; if (b && houses.rayHit(camera.position, _bd, 0, h.t) > 0) b = null;
  barrels.aim(b, time);
  if (b && !DEMO && save.tipsOn && !(tut && tut.active) && zombies.some((z) => z.alive && !(z.sleep > 0) && Math.hypot(z.pos.x - b.x, z.pos.z - b.z) < BARREL.blast.radius)) tips.show('drum', !!touch, (t, d) => toast(t, d), toastT > 0.2);
}
// the first-run tutorial card (src/tips.js): a step is done by doing it; the card is rewritten only when the step changes
const tutFacts = () => ({ moved: run.walked || 0, shots: run.shots, searched: save.metrics.searched || 0 });
function tutFrame() {
  const on = state === 'play' && !DEMO && tut && tut.active && player.hp > 0;
  if (on) {
    const s = tut.update(tutFacts());
    if (s) { telemetry.event('tutorial_step', { step_id: s.id, step_index: tut.index }); if (!tut.active) telemetry.event('tutorial_completed'); }
    if (s) { sfx.pickup(); haptics.fire('build'); Platform.save(save); if (!tut.active) toast(run.phase === 'break' && run.breakT < HELD ? TUT_DONE(!!touch, K, clock(run.breakT)) : 'Tutorial done. Good luck out there.', 4); }
  }
  // the card waits while a banner (the landing's name, a wave, nightfall) is up: on a small screen they would overlap
  const show = on && tut.active && !(bannerT > 0), key = show ? `${tut.index}|${!!touch}` : '';
  if (key === tutFrame.key) return;
  tutFrame.key = key; $('tut').classList.toggle('show', show); if (!show) return;
  const s = tut.step; $('tutN').textContent = `Tutorial ${tut.index + 1}/${TUTORIAL.length}`; $('tutT').textContent = s.title; $('tutS').textContent = s.text(!!touch, K);
}
// a fuel drum goes up: a bigger blast than a grenade, the dead near it set burning, a fireball
function barrelBlast(b) {
  const E = BARREL.blast, p = new THREE.Vector3(b.x, b.y + 0.5, b.z);
  blast(p, E);
  fx.burst(p, 26, 0xff6a10, { speed: 6, up: 5, life: 0.8, size: 0.45, grow: 2.2, grav: -2 }); fx.flashAt(p, 22, 0xff8a30, 0.3);
  for (const o of zombies) if (o.alive && Math.hypot(o.pos.x - b.x, o.pos.z - b.z) < E.fire && !houses.segBlocked(p, o.pos)) setBurning(o, E.burn, E.burnDps, 'barrel');
  run.barrels = (run.barrels || 0) + 1;
}
// a drum lit by the flamethrower burns on its top until it goes
function barrelBurn(b, dt) { if (b.flame && Math.random() < dt * emberK * 1.3) fx.burst(_c.set(b.x, b.y + BARREL.h + 0.05, b.z), 1, Math.random() < 0.5 ? 0xff8a20 : 0xffc040, { speed: 0.6, up: 3, life: 0.5, size: 0.2, grow: 2.4, grav: -3 }); }
// a crossbow bolt lies where it ended (pulled out of a wall toward the shooter), to be taken back; the oldest go first
const BOLTS = { life: 40, max: 8 };
function dropBolt(end) {
  let x = end.x, z = end.z; const dx = player.pos.x - x, dz = player.pos.z - z, d = Math.hypot(dx, dz) || 1;
  for (let k = 0; k < 6 && ground.solids && ground.solids.blocked(x, z, 0.2); k++) { x += (dx / d) * 0.35; z += (dz / d) * 0.35; }
  if (!ground.walkable(x, z)) return;
  const lying = pickups.list.filter((P) => P.kind === 'bolt'); if (lying.length >= BOLTS.max) pickups.remove(pickups.list.indexOf(lying[0]));
  pickups.spawn('bolt', x, z, ground, { life: BOLTS.life });
}
// events from the zombies' AI
const zev = {
  // an Alpha howls: its pack comes on faster for a while
  scream: (z) => { // the dead within range wake, and the rest come on faster; the next of the wave come sooner
    const S = z.T.scream; let woke = 0;
    for (const o of zombies) { if (o === z || !o.alive) continue; if (Math.hypot(o.pos.x - z.pos.x, o.pos.z - z.pos.z) > S.range) continue; if (o.sleep > 0) { if (o.wakeT <= 0) { o.wake(); woke++; } } else o.rallyT = Math.max(o.rallyT, S.rally); }
    if (run.queue.length) run.spawnT = Math.min(run.spawnT, 0.3);
    if (z.pos.distanceTo(player.pos) < 70) { sfx.shriek(z.pos); caption('scream', z); }
    if (!run.screamTip) { run.screamTip = true; toast(woke ? `A Screamer woke ${woke}! Shoot it first` : 'A Screamer! Its scream drives the dead on. Shoot it first', 2.2); }
    run.screams = (run.screams || 0) + 1; run.screamWoke = (run.screamWoke || 0) + woke;
  },
  rally: (z) => { for (const o of zombies) if (o.leader === z && o.alive) o.rallyT = z.T.call.rally; const d = z.pos.distanceTo(player.pos); if (d < 50) { sfx.zombie('alpha', z.pos); caption('rally', z); } },
  spit: (z, from, pl) => { acid.launch(from, pl, z.T.ranged.dmg); const d = z.pos.distanceTo(player.pos); if (d < 35) { sfx.spit(0.3 * (1 - d / 35), z.pos); caption('spit', z); } },
  explode: (z) => { explosion(z); caption('burst', z); },
  roar: (z) => { const d = z.pos.distanceTo(player.pos); if (d < 45) { sfx.roar(0.45 * (1 - d / 45), z.pos, !!z.T.boss); shake = Math.max(shake, 0.25 * (1 - d / 45)); caption(z.T.boss ? 'boss' : 'brute', z); } },
  // the boss
  phase: (z, ph) => {
    sfx.roar(0.6, z.pos); shake = Math.max(shake, 0.6);
    if (z.T.howl) banner(ph === 2 ? 'It howls for the pack!' : 'It is frenzied!', ph === 2 ? 'Each howl calls runners and climbers' : 'Faster, and it leaps more often', 2.4);
    else banner(ph === 2 ? 'It is throwing rocks!' : 'It is enraged!', ph === 2 ? 'And it calls more dead out of the ground' : 'Faster, and it charges', 2.4);
  },
  // the Howler: off the ground, down again (a shockwave where it lands), and its howl that calls the pack
  leap: (z) => { sfx.roar(0.5, z.pos, false); caption('leap', z); },
  land: (z) => {
    const P = z.T.pounce, d = Math.hypot(z.pos.x - player.pos.x, z.pos.z - player.pos.z);
    sfx.slam(Math.max(0.25, 1 - d / 50), z.pos); shake = Math.max(shake, 1.1 * Math.max(0, 1 - d / 18));
    fx.shockwave(z.pos, P.radius + 1, 0xc8ff3a, 0.45);
    for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2; fx.burst(new THREE.Vector3(z.pos.x + Math.sin(a) * 1.6, z.pos.y + 0.2, z.pos.z + Math.cos(a) * 1.6), 2, 0x8a7a5a, { speed: 6, life: 0.45, size: 0.18, up: 1.5, grav: 1 }); }
    if (state === 'play' && d < P.radius) zombieAttack(z, P.dmg * (1 - 0.4 * d / P.radius)); // a roll at the right moment dodges it
  },
  howl: (z, n) => {
    const d = z.pos.distanceTo(player.pos); sfx.roar(0.7, z.pos); shake = Math.max(shake, 0.5 * Math.max(0, 1 - d / 40)); caption('howl', z);
    fx.shockwave(z.pos, 9, 0xc8ff3a, 0.8);
    for (let k = 0; k < n; k++) {
      const a = Math.random() * Math.PI * 2, r = 9 + Math.random() * 8, x = z.pos.x + Math.sin(a) * r, zz = z.pos.z + Math.cos(a) * r;
      if (!ground.dry(x, zz) || houses.near(x, zz, 2)) continue;
      const w = new Zombie(k % 2 ? 'climber' : 'runner', scene, { hpMul: run.W ? run.W.hpMul : 1 }); w.place(x, zz, ground); zombies.push(w);
    }
  },
  windup: (z) => { const d = z.pos.distanceTo(player.pos); sfx.windup(Math.max(0.1, 0.5 * (1 - d / 40))); caption('windup', z); },
  slam: (z) => {
    const S = z.T.slam, d = Math.hypot(z.pos.x - player.pos.x, z.pos.z - player.pos.z);
    sfx.slam(Math.max(0.2, 1 - d / 60), z.pos); caption('slam', z); shake = Math.max(shake, 1.4 * Math.max(0, 1 - d / 22));
    for (let k = 0; k < 24; k++) { const a = (k / 24) * Math.PI * 2; fx.burst(new THREE.Vector3(z.pos.x + Math.sin(a) * 2.2, z.pos.y + 0.2, z.pos.z + Math.cos(a) * 2.2), 2, 0x8a7a5a, { speed: 7, life: 0.5, size: 0.2, up: 0.5, dir: new THREE.Vector3(Math.sin(a), 0.2, Math.cos(a)) }); }
    if (state === 'play' && d < S.radius && player.onGround) zombieAttack(z, S.dmg * (1 - 0.5 * d / S.radius)); // jump to dodge it
  },
  rock: (z, from, dmg) => { acid.launch(from, player, dmg, 'rock'); const d = z.pos.distanceTo(player.pos); sfx.rock(Math.max(0.15, 0.5 * (1 - d / 50)), z.pos); caption('rock', z); },
  summon: (z, n) => {
    for (let k = 0; k < n; k++) {
      const a = Math.random() * Math.PI * 2, r = 5 + Math.random() * 7, x = z.pos.x + Math.sin(a) * r, zz = z.pos.z + Math.cos(a) * r;
      if (!ground.dry(x, zz) || houses.near(x, zz, 2)) continue;
      const w = new Zombie(Math.random() < 0.25 ? 'runner' : 'walker', scene, { hpMul: run.W ? run.W.hpMul : 1 }); w.place(x, zz, ground); zombies.push(w);
    }
    sfx.roar(0.5, z.pos);
  },
};
// a subtitle for a sound, saying where it came from (Settings > Subtitles)
// an Alpha howls far off before it comes: the player hears it, sees where on the map, and has a moment to get ready
const ALPHA_WARN = 3.5;
function alphaWarning(camDir) {
  const at = findSpawn(ground, player, camDir, 40, 66, houses, zombies, arena && arena.spawns); if (!at) return;
  run.alphaWarn = { x: at.x, z: at.z, tier: at.tier, t: ALPHA_WARN };
  const p = new THREE.Vector3(at.x, ground.height(at.x, at.z) + 1, at.z); sfx.howlFar(p); caption('alphaFar', { pos: p });
  toast('An Alpha howls! Its pack is coming', 2.4); haptics.fire('broke');
}
function caption(key, z = null) { if (save.subs && state === 'play') caps.say(true, key, z ? viewAngle(player.pos.x, player.pos.z, player.yaw, z.pos.x, z.pos.z) : null); }
function acidHit(dmg, burn) {
  if (state !== 'play') return;
  if (burn) { if (player.safe) return; run.lastBy = 'acid'; player.damage(dmg * (run.rules.zombieDmg || 1) * waveDmg()); run.lastHit = time; run.burnT -= 1 / 60; if (run.burnT <= 0) { run.burnT = 0.35; sfx.sizzle(); hud.hurt(); } if (player.hp <= 0) gameOver(); }
  else { sfx.splash(0.35); zombieAttack(null, dmg); }
}
function hitmark(kind) { hud.hit(kind); }
function damageNumber(p, n, head, kill) {
  _sp.copy(p).project(camera);
  if (_sp.z > 1) return;
  const layer = $('dmgLayer'); if (layer.childElementCount > 24) return; // a crowd of numbers reads as noise
  const el = document.createElement('div');
  el.className = `dmg${head ? ' head' : ''}${kill ? ' kill' : ''}`;
  el.textContent = n;
  el.style.left = `${(_sp.x * 0.5 + 0.5) * 100}%`; el.style.top = `${(-_sp.y * 0.5 + 0.5) * 100}%`;
  layer.appendChild(el);
  setTimeout(() => el.remove(), 700);
}
function zombieAttack(z, dmg, blast = false) {
  if (state !== 'play') return;
  if (z && z.lured && !blast) return; // it is biting at a flare
  if (player.safe) return; // mid-roll: it missed
  dmg *= (run.rules.zombieDmg || 1) * waveDmg();
  run.lastBy = z && z.type ? z.type : 'acid'; // what hurt the player last (a zombie's kind, or a spitter's acid), for the telemetry
  player.damage(dmg); run.lastHit = time;
  sfx.hurt(); shake = 0.5; haptics.fire('hurt');
  let ang = null; // where it came from, on screen (0 ahead, + to the right)
  if (z && z.pos) { ang = player.yaw - Math.atan2(z.pos.x - player.pos.x, z.pos.z - player.pos.z); ang = Math.atan2(Math.sin(ang), Math.cos(ang)); }
  hud.hurt(ang);
  if (save.shake) hurtRoll = (ang === null ? (Math.random() < 0.5 ? -1 : 1) : ang < 0 ? 1 : -1) * Math.min(0.03, 0.01 + dmg * 0.0007); // under 2 degrees
  if (player.hp <= 0) gameOver();
}
// a zombie opened, hit or broke a door
function zombieDoor(H, broke, kind) {
  const c = H.doorCenter(), d = Math.hypot(c.x - player.pos.x, c.z - player.pos.z), near = d < 30;
  if (kind === 'open' && near) { sfx.door(true); if (houses.houseOf(player.pos.x, player.pos.z) === H) toast(touch ? 'They opened the door! Tap Lock' : 'They opened the door! Lock it with L'); }
  if (kind === 'hit' && near) { sfx.thud(0.6 * (1 - d / 30)); if (!broke) shake = Math.max(shake, 0.12); }
  if (broke && near) { sfx.breakDoor(); toast(touch ? 'The door broke! Hold Use at the door to repair it' : `The door broke! Hold ${K('use')} at the door to repair it`, 2.6); }
}

// ------------------------------------------------------------------ doors: E open / close (hold to repair), L lock / unlock
function bodies() { const b = [player.pos]; for (const z of zombies) if (z.alive) b.push(z.pos); return b; }
// searching a cupboard, fridge, rack or crate in a building: something useful, never nothing
const SEARCH_T = 0.9, LOOT_RESTOCK = 0.35;
const LOOT_NAME = { wardrobe: 'Wardrobe', shelf: 'Shelf', cabinet: 'Cupboard', fridge: 'Fridge', locker: 'Locker', rack: 'Rack', crate: 'Crate' };
function lootFound(L) {
  const r = Math.random(), P = arsenal.primary, food = L.kind === 'fridge', hurt = player.hp < player.maxHp - 10;
  let card = null; // what was found, shown as a loot card (Hud.loot); the card says where it came from
  if (hurt && (food ? r < 0.65 : r < 0.16)) { const n = food ? 20 : 35; player.hp = Math.min(player.maxHp, player.hp + n); sfx.heal(); card = food ? { kind: 'food', title: 'Food', amount: `+${n} health` } : { kind: 'health', title: 'First aid kit', amount: `+${n} health` }; }
  else if (r < 0.45 && P && P.reserve !== Infinity && P.reserve < P.maxReserve) { const got = P.addAmmo(Math.ceil(P.G.mag * 1.5)); if (got) { sfx.pickup(); card = { kind: 'ammo', title: `${P.G.name} ammo`, amount: `+${got}` }; } }
  else if (r < 0.58 && run.grenades < MAX_NADES && !food) { run.grenades++; sfx.pickup(); card = { kind: 'grenade', title: 'Grenade', amount: '+1' }; }
  else if (r < 0.64 && dayNight.night && run.flares < FLARE.max) { run.flares++; sfx.pickup(); card = { kind: 'flare', title: 'Flare', amount: '+1' }; }
  else if (r < 0.68 && !food && (L.kind === 'locker' || L.kind === 'rack' || L.kind === 'crate')) { const ids = PRIMARIES.filter((id) => !P || id !== P.id); const id = ids[Math.floor(Math.random() * ids.length)]; if (id) { const old = arsenal.primary; arsenal.give(id); player.setGun(arsenal.w.id); sfx.pickup(); card = { kind: 'gun', gun: id, title: GUNS[id].name, amount: 'NEW GUN', sub: dropGun(old, player.pos.x, player.pos.z) ? `Your ${old.G.name} is on the floor` : null }; } }
  if (!card) { const c = Math.round((6 + Math.random() * 10) * (1 + Math.max(1, run.wave) * 0.08) * run.rules.coinMul); save.coins += c; run.coins += c; sfx.coin(); card = { kind: 'coins', title: 'Coins', amount: `+${c}` }; }
  save.metrics.searched = (save.metrics.searched || 0) + 1; if (run.phase === 'break') run.breakSearch = (run.breakSearch || 0) + 1;
  card.sub = card.sub || `From the ${(LOOT_NAME[L.kind] || 'search').toLowerCase()}`;
  hud.loot(card); haptics.fire('build');
}
function useDoor() {
  const H = houses.doorNear(player.pos); if (!H || H.broken) return;
  if (H.locked) { sfx.deny(); toast(touch ? 'Locked. Tap Lock to unlock' : `Locked. Press ${K('lock')} to unlock`); return; }
  if (H.open && !houses.doorwayClear(H, bodies())) { sfx.deny(); toast('Something is in the doorway'); return; }
  H.open = !H.open; sfx.door(H.open);
}
function lockDoor() {
  const H = houses.doorNear(player.pos); if (!H) return;
  if (H.broken) { sfx.deny(); toast(touch ? 'The door is broken. Hold Use to repair it' : `The door is broken. Hold ${K('use')} to repair it`); return; }
  if (H.open) { if (!houses.doorwayClear(H, bodies())) { sfx.deny(); toast('Something is in the doorway'); return; } H.open = false; sfx.door(false); }
  H.locked = !H.locked; sfx.lock(H.locked); toast(H.locked ? 'Door locked' : 'Door unlocked', 1.2);
}
function updateDoorPrompt(dt) {
  const H = houses.doorNear(player.pos), el = $('prompt'), O = objective.cur, B = !H && state === 'play' ? barricades.nearest(player.pos.x, player.pos.z) : null;
  if (touch) touch.setContext(H, (O && O.near && O.kind === 'cache' && !O.done) || (!H && !!houses.lootNear(player.pos)) || !!B, { wave: run.phase === 'break' && state === 'play', build: run.phase === 'break' && barricades.list.length < BARRICADE.max, flare: run.flares > 0 && dayNight.night, light: save.battery && dayNight.night });
  if (!H && O && O.near && !O.done) {
    el.innerHTML = O.kind === 'cache' ? `<b>Supply cache</b> \u00B7 hold <kbd>${touch ? 'Use' : K('use')}</kbd> to open <span class="bar"><i style="width:${objective.progress * 100}%"></i></span>` : `<b>Guarding the radio</b> <span class="bar"><i style="width:${objective.progress * 100}%"></i></span>`;
    el.classList.add('show'); return;
  }
  const L = !H ? houses.lootNear(player.pos) : null;
  if (L) {
    if (useHeld()) { L.t = (L.t || 0) + dt * (classOf(run.cls).repair || 1); if (L.t >= SEARCH_T) { L.t = 0; L.stock = false; lootFound(L); } }
    else L.t = Math.max(0, (L.t || 0) - dt * 2);
    el.innerHTML = `<b>${LOOT_NAME[L.kind] || 'Search'}</b> \u00B7 hold <kbd>${touch ? 'Use' : K('use')}</kbd> to search <span class="bar"><i style="width:${((L.t || 0) / SEARCH_T) * 100}%"></i></span>`;
    el.classList.add('show'); return;
  }
  if (B) { // next to a barricade: hold Use to take it down (any time, so a doorway boarded from inside never shuts you in)
    const back = barricadeRefund(B.paid ?? buildCost(), B), t0 = B.downT || 0;
    if (useHeld()) {
      B.downT = t0 + dt; if (Math.floor(t0 * 4) !== Math.floor(B.downT * 4)) sfx.repair();
      if (B.downT >= BARRICADE.takeDown) { takeDownBarricade(B, back); el.classList.remove('show'); return; }
    } else B.downT = Math.max(0, t0 - dt * 2);
    el.innerHTML = `<b>Barricade</b> \u00B7 hold <kbd>${touch ? 'Use' : K('use')}</kbd> to take it down${back ? ` (+${back} coins)` : ''} <span class="bar"><i style="width:${((B.downT || 0) / BARRICADE.takeDown) * 100}%"></i></span>`;
    el.classList.add('show'); return;
  }
  const D = !H && run.phase === 'break' && state === 'play' && barricades.list.length < BARRICADE.max ? freeDoorway() : null;
  if (D) { el.innerHTML = `<b>Doorway</b> \u00B7 <kbd>${touch ? 'Build' : K('build')}</kbd> board it up (${buildCost()} coins)`; el.classList.add('show'); return; }
  if (!H) { el.classList.remove('show'); return; }
  let txt;
  if (H.broken) {
    if (useHeld()) { const rd = dt * (classOf(run.cls).repair || 1); if (Math.floor(H.repairT * 6) !== Math.floor((H.repairT + rd) * 6)) sfx.repair(); if (H.repairStep(rd)) { sfx.door(false); toast('Door repaired'); } }
    else H.repairT = Math.max(0, H.repairT - dt * 2);
    txt = `<b>Door broken</b> \u00B7 hold <kbd>${touch ? 'Use' : K('use')}</kbd> to repair <span class="bar"><i style="width:${(H.repairT / 2.5) * 100}%"></i></span>`;
  } else if (H.locked) txt = `<b>&#128274; Locked</b> \u00B7 <kbd>${touch ? 'Lock' : K('lock')}</kbd> unlock`;
  else txt = `<kbd>${touch ? 'Use' : K('use')}</kbd> ${H.open ? 'close' : 'open'} door \u00B7 <kbd>${touch ? 'Lock' : K('lock')}</kbd> lock`;
  if (!H.broken && H.hp < H.maxHp) txt += ` <span class="bar door"><i style="width:${(H.hp / H.maxHp) * 100}%"></i></span>`;
  el.innerHTML = txt; el.classList.add('show');
}

// ------------------------------------------------------------------ gameplay extras (rules in src/gameplay.js)
// every frame of a run: phone aim help and auto-fire, the torch battery, the bonus objective, cooldowns
function extras(dt) {
  meleeCool = Math.max(0, meleeCool - dt);
  autoShot = false;
  if (touch && player.hp > 0 && (save.aimAssist || save.autoFire)) {
    const opts = { range: Math.min(arsenal.w.G.range, 70), ground, houses, solids: save.cover ? ground.solids : null };
    if (save.aimAssist && (fireHeld || aiming || touch.looks.size)) { // a gentle pull toward the zombie nearest the crosshair
      const cone = aiming ? 0.07 : 0.11, [dy, dp] = assistStep(aimTarget(camera, zombies, { ...opts, cone }), dt, cone);
      player.yaw += dy; player.pitch = Math.max(-1.1, Math.min(1.2, player.pitch + dp));
    }
    if (save.autoFire && aimTarget(camera, zombies, { ...opts, cone: 0.035 })) autoShot = true; // fires while a zombie is under the crosshair
  }
  if (save.battery) { // the torch runs down at night and charges in a house or between waves
    const inH = !!houses.houseOf(player.pos.x, player.pos.z), before = run.battery;
    run.battery = batteryStep(run.battery, dt, { on: torchOn, night: dayNight.night, inHouse: inH, resting: run.phase !== 'fight' });
    dayNight.torchK = torchOn ? torchLevel(run.battery, time) : 0;
    if (before > 0.25 && run.battery <= 0.25) toast('Flashlight battery low. It charges in a house', 2.4);
    if (before > 0 && run.battery <= 0) toast('The flashlight is dead', 2);
    if (touch) touch.btn.light.querySelector('span').textContent = `Light ${Math.round(run.battery * 100)}%`;
  } else dayNight.torchK = torchOn ? 1 : 0;
  if (objective.cur && !objective.cur.done && objective.update(dt, player, useHeld(), time) === 'done') objectiveDone();
}
// one-time tips, each when it is useful (src/tips.js)
function tipsFrame(dt) {
  tips.update(dt);
  if (DEMO || !save.tipsOn || tips.cool > 0 || player.hp <= 0 || (tut && tut.active)) return;
  const t = !!touch, busy = toastT > 0.2, say = (text, d) => toast(text, d);
  if (run.phase === 'fight' && save.kills === 0 && run.kills === 0 && tips.show('shoot', t, say, busy)) return;
  let near = Infinity, crowd = 0;
  for (const z of zombies) { if (!z.alive || z.rise > 0) continue; const d = Math.hypot(z.pos.x - player.pos.x, z.pos.z - player.pos.z); if (d < near) near = d; if (d < 10) crowd++; }
  if (near < 2.4 && meleeCool <= 0 && tips.show('knife', t, say, busy)) return;
  if (player.hp < player.maxHp * 0.6 && tips.show('roll', t, say, busy)) return;
  if (crowd >= 5 && run.grenades > 0) tips.show('grenade', t, say, busy);
}
function objectiveDone() {
  const O = objective.cur, c = Math.round(O.reward * stats.coinMul * run.rules.coinMul);
  save.coins += c; run.coins += c;
  if (O.kind === 'cache') { run.grenades = Math.min(MAX_NADES, run.grenades + 1); if (arsenal.primary) arsenal.primary.addAmmo(Math.ceil(arsenal.primary.G.reserve * 0.4)); }
  else pickups.spawn('med', O.x + 1.2, O.z, ground);
  fx.burst(new THREE.Vector3(O.x, O.y + 0.8, O.z), 24, O.kind === 'cache' ? 0x6ad0ff : 0x8aff6a, { speed: 5, life: 0.7, size: 0.12, up: 2 });
  sfx.mission(); banner('Bonus complete', `+${c} coins${O.kind === 'cache' ? ' \u00B7 +1 grenade \u00B7 ammo' : ' \u00B7 a medkit by the radio'}`, 2.4);
  Platform.save(save); objective.clear();
}
// melee (V, or the Melee button): a knife slash that knocks zombies back and staggers them
function doMelee() {
  if (state !== 'play' || meleeCool > 0 || player.hp <= 0 || player.rolling) return;
  const MW = run.melee || MELEE; meleeCool = MW.cool;
  if (player.view === 'first') vm.melee(); else player.melee();
  sfx.noise(0.14, MW.id === 'bat' ? 900 : 1900, 0.9, 0.3, 'bandpass'); // the swish (lower for the bat)
  const adr = adrenalineOn() ? 1.35 : 1; let hit = 0;
  for (const { z, dir } of meleeTargets(player.pos, player.yaw, zombies, houses, MW)) {
    hit++;
    const dmg = MW.dmg * (run.rules.dmgMul || 1) * adr * (z.sleep > 0 && !z.T.boss ? SILENT.stab : 1), p = z.center(new THREE.Vector3()), killed = z.damage(dmg, dir);
    z.knock.addScaledVector(dir, MW.knock * z.T.knock);
    if (!killed && !z.T.boss) { z.stagT = MW.stagger; z.stagS = Math.random() < 0.5 ? -1 : 1; }
    fx.hit(p, dir, { kill: killed, kind: z.type }); damageNumber(p, Math.round(dmg), false, killed);
    if (killed) { const c = killReward(z, false, 'melee'); sfx.kill(false, p, z.type); hitmark('kill'); hud.kill(false, c, !!z.T.boss); }
    else { sfx.hit(false, p, z.T.boss ? 'boss' : z.type); hitmark(z.T.boss ? 'boss' : 'body'); }
  }
  if (hit) { sfx.splat(); shake = Math.max(shake, 0.25); haptics.fire('melee'); }
}
// dodge roll (C or left Ctrl, or the Roll button): the way the stick or keys point, backwards when nothing is held
function doRoll() {
  if (state !== 'play' || !player.roll(lastInp.mx, lastInp.mz)) return;
  sfx.foley('cloth', 0.7); sfx.noise(0.25, 500, 0.7, 0.2);
}
const buildCost = () => Math.round(BARRICADE.cost * (classOf(run.cls).buildCost || 1));
// barricades (B, or the Build button during the break): solid, the dead walk round them or tear them down
function buildBarricade() {
  if (state !== 'play') return;
  if (run.phase !== 'break') { sfx.deny(); toast('Barricades go up between waves', 1.4); return; }
  if (barricades.list.length >= BARRICADE.max) { sfx.deny(); toast(`${BARRICADE.max} barricades already stand`, 1.4); return; }
  const cost = buildCost();
  if (save.coins < cost) { sfx.deny(); toast(`A barricade costs ${cost} coins`, 1.4); return; }
  const D = freeDoorway(), at = D ? { x: D.x, z: D.z, yaw: D.yaw, y: D.b.floorY } : barricades.spot(player.pos.x, player.pos.z, player.yaw, ground, houses, zombies);
  if (!at) { sfx.deny(); toast('No room for a barricade here', 1.4); return; }
  if (D && zombies.some((z) => z.alive && Math.hypot(z.pos.x - D.x, z.pos.z - D.z) < 1.3)) { sfx.deny(); toast('Something is in the doorway', 1.4); return; }
  if (D) save.metrics.boarded = (save.metrics.boarded || 0) + 1;
  save.coins -= cost; barricades.add(at, ground, classOf(run.cls).buildHp || 1).paid = cost;
  sfx.buy(); sfx.thud(0.5); haptics.fire('build'); refreshCoins(); Platform.save(save);
  toast(`${D ? 'Doorway boarded up' : 'Barricade up'} (-${cost} coins) ${barricades.list.length}/${BARRICADE.max}`, 1.6);
}
// held Use next to a barricade: it comes down, some coins come back, and its slot is free for another
function takeDownBarricade(b, back) {
  barricades.remove(b); save.coins += back; save.metrics.unbuilt = (save.metrics.unbuilt || 0) + 1;
  sfx.thud(0.6); haptics.fire('build'); refreshCoins(); Platform.save(save);
  fx.burst(new THREE.Vector3(b.x, b.mesh.position.y + 0.7, b.z), 12, 0x8c6a42, { speed: 3, life: 0.6, size: 0.14, up: 1.5, grav: 12 });
  toast(`Barricade taken down${back ? ` (+${back} coins)` : ''} ${barricades.list.length}/${BARRICADE.max}`, 1.6);
}
// a doorway of a site building in front of the player with no barricade in it yet, or null
function freeDoorway() { const D = houses.doorwayNear(player.pos, player.yaw); return D && !barricades.near(D.x, D.z, 1) ? D : null; }
function barricadeHit(b, dmg) {
  const d = Math.hypot(b.x - player.pos.x, b.z - player.pos.z);
  if (barricades.hit(b, dmg)) { if (d < 40) { sfx.breakDoor(); if (d < 15) haptics.fire('broke'); } fx.burst(new THREE.Vector3(b.x, ground.height(b.x, b.z) + 0.7, b.z), 20, 0x8c6a42, { speed: 5, life: 0.8, size: 0.16, up: 2, grav: 12 }); if (d < 40) toast('A barricade broke', 1.4); }
  else if (d < 30) sfx.thud(0.45 * (1 - d / 30));
}
// a zombie against a barricade claws at it (a bloater lights its fuse)
function zombieAtBarricade(z) {
  if (z.T.climb) return; // climbers vault barricades instead of clawing them
  const zr = Math.min(0.5, 0.33 * z.size);
  for (const b of barricades.list) {
    if (barricades.gap(b, z.pos.x, z.pos.z, zr + 0.35) > 0) continue;
    if (z.T.explode) { if (z.fuse < 0) z.fuse = 0; }
    else if (z.atkT === 0 && z.swing === 0) { z.atkT = z.T.rate; z.swing = 1; z.hitDone = true; z.doorSwing = null; barricadeHit(b, z.T.doorDmg || z.T.dmg); }
    return;
  }
}
// flares (X, or the Flare button): one comes with every night wave; for 12 s it draws the dead that are not on you
function throwFlare() {
  if (state !== 'play') return;
  if (run.flares <= 0) { sfx.deny(); toast('No flares (one comes with each night wave)', 1.4); return; }
  run.flares--; flares.throw(player.pos, player.yaw, ground); sfx.flare(); sfx.pin();
  toast(`Flare out${run.flares ? ` (${run.flares} left)` : ''}`, 1.2);
}
function toggleTorch() {
  if (state !== 'play') return;
  torchOn = !torchOn; sfx.lock(torchOn); if (touch) touch.setLight(torchOn);
  if (save.battery && torchOn && run.battery <= 0) toast('The battery is flat. It charges in a house', 1.6);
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
  player.rig.root.visible = false; player.view = 'third'; $('hud').style.display = 'none';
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
  const t0 = player.view === 'first' ? 0.25 : 3.2;
  if (h && ground.ray(camera.position, d, t0, h.t) < 0 && houses.rayHit(camera.position, d, t0, h.t) < 0 && bd < 60) fireQueued = true;
}

// ------------------------------------------------------------------ loop
// Auto graphics: the resolution follows the frame rate, down a step after 2 s of slow frames (under 26 fps), back
// up after 5 s of quick ones (over 50 fps), between the preset's own resolution and 0.75. Only while playing.
const RES = { on: false, pr: 1, cap: 1, floor: 0.75, slow: 0, fast: 0, changes: 0 };
function adaptRes(dt) {
  if (!RES.on || state !== 'play' || document.hidden) return;
  if (dt > 1 / 26) { RES.slow += dt; RES.fast = 0; } else if (dt < 1 / 50) { RES.fast += dt; RES.slow = Math.max(0, RES.slow - dt); } else { RES.slow = Math.max(0, RES.slow - dt * 0.5); RES.fast = 0; }
  let p = RES.pr;
  if (RES.slow > 2 && p > RES.floor) p = Math.max(RES.floor, p - 0.125);
  else if (RES.fast > 5 && p < RES.cap) p = Math.min(RES.cap, p + 0.125);
  if (p !== RES.pr) { RES.pr = p; RES.slow = RES.fast = 0; RES.changes++; renderer.setPixelRatio(p); renderer.setSize(window.innerWidth, window.innerHeight); }
}
// soft round shadows under the zombies, the fallen and (when the preset draws no real shadows) the player:
// one instanced mesh, one draw call for all of them
let blobs = null; const _bm = new THREE.Matrix4(), _bq = new THREE.Quaternion(), _bs = new THREE.Vector3(), _bp = new THREE.Vector3();
function makeBlobs() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const r = g.createRadialGradient(32, 32, 4, 32, 32, 31); r.addColorStop(0, 'rgba(0,0,0,0.55)'); r.addColorStop(0.6, 'rgba(0,0,0,0.3)'); r.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, fog: true });
  blobs = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), m, 96);
  blobs.frustumCulled = false; blobs.renderOrder = 1; blobs.count = 0; scene.add(blobs);
}
function updateBlobs() {
  if (!blobs) return;
  let n = 0;
  const put = (x, z, y, s) => { if (n >= 96) return; _bm.compose(_bp.set(x, y + 0.04, z), _bq, _bs.set(s, 1, s)); blobs.setMatrixAt(n++, _bm); };
  if (!QUALITY.shadows && player.hp > 0) put(player.pos.x, player.pos.z, ground.height(player.pos.x, player.pos.z), 0.95);
  for (const z of zombies) if (z.rise < 0.9) put(z.pos.x, z.pos.z, z.pos.y, 1.15 * z.size * (1 - z.rise));
  for (const z of corpses.list) put(z.pos.x, z.pos.z, ground.height(z.pos.x, z.pos.z), 1.3 * z.size);
  blobs.count = n; blobs.instanceMatrix.needsUpdate = true;
}
// Shaders ahead of play: the island before the main page shows (the page draws it); then, with the page on screen, one
// zombie of each kind and the hands with the pistol and the saved gun (extras), so they no longer hold the loading
// screen. Before, they compiled on the first frames of play (0.3-0.45 s stuck on a fast computer) and at the first
// runner or muzzle flash. compileAsync lets the browser compile them side by side; a slow or lost GPU waits at most 4 s.
// A run started before the extras are done meets the old stall at worst.
const PREWARM = { capMs: 4000 };
async function prewarm(extras) {
  const t0 = performance.now(), offZ = extras ? zwarm.stage(scene, camera) : null, offV = extras ? vm.stage([...new Set(['pistol', save.primary].filter((id) => id && GUNS[id]))]) : null;
  try {
    if (renderer.compileAsync) await Promise.race([Promise.all([renderer.compileAsync(scene, camera), ...(extras ? [renderer.compileAsync(vm.scene, vm.cam)] : [])]), new Promise((r) => setTimeout(r, PREWARM.capMs))]);
    else { renderer.compile(scene, camera); if (extras) renderer.compile(vm.scene, vm.cam); }
  } catch (e) { console.warn('[prewarm]', e && e.message); } finally { if (offZ) offZ(); if (offV) offV(); }
  PREWARM[extras ? 'extraMs' : 'ms'] = Math.round(performance.now() - t0);
  console.log('[prewarm]', JSON.stringify({ extras: !!extras, ms: Math.round(performance.now() - t0), programs: renderer.info.programs ? renderer.info.programs.length : -1 }));
}
// The zombie looks (12 kinds x 12, src/zombieModel.js) built ahead into the pool, so a zombie that rises takes a ready
// one. Each build is 3-8 ms on a fast computer and several times that on a phone. On the main page: as many as fit in
// WARM.titleMs a frame (at least one). In play: only in the break, one every WARM.every frames and never in a frame
// that is already slow, so walking about between waves does not stutter (it was one build every 3rd frame).
const WARM = { titleMs: 6, every: 8, slow: 1 / 24 };
// the minimap's island picture (0.2-0.9 s of work in all), painted on the main page a few rows a frame: 4 ms, or a
// quarter of the last frame on a slow device, so it is done in a few seconds at any frame rate
const MAP_BAKE = { ms: 4, share: 0.25, max: 60 };
// A device or browser with no WebGL (seen once on Playgama: an emulator's GPU string, and the player was left on the
// loading screen): say so on the loading screen instead of hanging. game_ready goes out so a portal's own loading
// screen gives way to the message.
function noWebGL(e) {
  console.error('[webgl]', e && e.message);
  const L = $('loading'); L.classList.add('noGl');
  $('loadText').textContent = 'Island Outbreak needs 3D graphics (WebGL), and this browser could not start them. Try Chrome, Edge, Firefox or Safari, turn on hardware acceleration in the browser\'s settings, or play on another device.';
  Platform.loadingStop();
}
function warmFrame(raw) {
  if (!zwarm || zwarm.done()) return;
  if (state === 'play') {
    if (run.phase !== 'break' || raw > WARM.slow) return;
    warmFrame.n = (warmFrame.n || 0) + 1; if (warmFrame.n % WARM.every) return;
    zwarm.step(); return;
  }
  const t0 = performance.now();
  do zwarm.step(); while (!zwarm.done() && performance.now() - t0 < WARM.titleMs);
}
function loop(now) {
  requestAnimationFrame(loop);
  // never below 0: after a card, Resume or Continue, `last` is set from performance.now() in the click, which can be
  // later than this frame's own time stamp, and a negative step ran the clocks backwards (a 0:30 break showed 0:31)
  const raw = Math.max(0, (now - last) / 1000), dt = Math.min(0.05, raw); last = now;
  time += dt;
  adaptRes(Math.min(0.5, raw)); // the real frame time (dt is capped for the game)
  telemetry.frame(raw * 1000, state === 'play' && !document.hidden); // the performance sample counts only frames of play
  if (DEBUG && window.__dbg && window.__dbg.frozen) { setRimLight(dayNight.e || 0, dayNight.wx.overcast, camera); if (mirror) mirror.update(renderer, scene, camera, time); renderer.render(scene, camera); if (player.view === 'first' && state !== 'title' && state !== 'dead' && state !== 'revive') vm.render(renderer); return; } // debug: hold this moment
  if (state === 'play' || state === 'dead') { const n = DEMO ? Math.max(1, +params.get('sim') || 1) : 1, ts = state === 'play' && !DEMO ? timeScale(dt) : 1, pts = ts < 1 ? playerScale(ts) : 1; for (let i = 0; i < n; i++) update(dt * ts, dt * pts); }
  else if (state === 'title') titleCam(dt);
  if (state !== 'play' && tut) tutFrame(); // paused, cards, the menu: the tutorial card goes away (update() is not running)
  warmFrame(raw);
  if (state === 'title' && map && !map.ready) map.bake(Math.min(MAP_BAKE.max, Math.max(MAP_BAKE.ms, raw * 1000 * MAP_BAKE.share)));
  if (DEMO && state === 'cards') pickCard(Math.floor(Math.random() * offer.length));
  if (dayNight) dayNight.update(dt);
  if (env) {
    const cp = camera.position;
    env.update(dt, time, camera, { focus: player.pos, indoor: !!houses.indoorAt(cp.x, cp.z), viewH: renderer.domElement.height });
    fx.setView(renderer.domElement.height, camera.fov); // the dust clouds are sized in pixels
    sfx.weather(env.weather.rainLevel, env.weather.windTarget || 0);
    audioFrame(dt, !!houses.indoorAt(cp.x, cp.z));
  }
  if (skyInfo) { skyInfo.sky.position.set(camera.position.x, 0, camera.position.z); skyInfo.clouds.position.x = Math.sin(time * 0.01) * 40; }
  if (landmarks) landmarks.update(time, dt, camera.position);
  if (waterInfo) { waterInfo.waves(time); if (waterInfo.tex) waterInfo.tex.offset.y -= dt * 1.4; }
  if (fx) fx.update(dt);
  cullVeg(dt, camera.position);
  setRimLight(dayNight.e || 0, dayNight.wx.overcast, camera); // the outline light: moonlight at night, a warm edge at dusk
  if (mirror) mirror.update(renderer, scene, camera, time); // near water on High: the mirror view first
  renderer.render(scene, camera);
  if (player && player.view === 'first' && state !== 'title' && state !== 'dead' && state !== 'revive') vm.render(renderer); // hands and gun on top (not once killed: the view falls to the ground)
  // messages count real seconds (dt is capped at 0.05 s a frame, so at 5 fps a 4.5 s banner would stay 18 s and keep
  // the tutorial card waiting behind it); a frame after a long stall counts at most half a second
  const msgDt = Math.min(0.5, raw);
  if (bannerT > 0) { bannerT -= msgDt; if (bannerT <= 0) $('banner').classList.remove('show'); }
  if (bossCardT > 0) { bossCardT -= msgDt; if (bossCardT <= 0 || state !== 'play') { bossCardT = 0; $('bossCard').classList.remove('show'); } }
  if (toastT > 0) { toastT -= msgDt; if (toastT <= 0) $('toast').classList.remove('show'); }
  if (!DEBUG && !save.perf && $('fps').textContent) $('fps').textContent = '';
  if (DEBUG || save.perf) { loop.n = (loop.n || 0) + 1; loop.t = (loop.t || 0) + dt; if (loop.t > 1) { $('fps').textContent = `${Math.round(loop.n / loop.t)} fps \u00B7 ${zombies.length} z \u00B7 ${renderer.info.render.calls} calls \u00B7 res ${renderer.getPixelRatio()}`; loop.n = 0; loop.t = 0; } }
}
// the listener sits at the player's head (the camera on the main page) and faces the camera's way; the music
// follows the fight: calm, a wave (more with zombies close), the boss, silence once killed
const _ear = { m: null, x: 0, y: 0, z: 0, mood: 'title', near: 0, lowHp: false, night: 0, indoor: false };
function audioFrame(dt, indoor) {
  camera.updateMatrixWorld();
  const E = _ear, inRun = state !== 'title' && state !== 'loading';
  E.m = camera.matrixWorld.elements;
  if (inRun) { E.x = player.pos.x; E.y = player.pos.y + 1.6; E.z = player.pos.z; } else { E.x = camera.position.x; E.y = camera.position.y; E.z = camera.position.z; }
  E.mood = !inRun ? 'title' : state === 'dead' || state === 'revive' ? 'dead' : zombies.some((z) => z.T.boss && z.alive) ? 'boss' : run.phase === 'fight' ? 'wave' : 'calm';
  E.near = nearZ; E.night = dayNight ? dayNight.k : 0; E.indoor = indoor;
  E.lowHp = state === 'play' && player.hp > 0 && player.hp < 0.3 * Math.round(100 * run.rules.playerHp);
  sfx.update(dt, E);
}
// phone controls: the stick adds to the keys, a drag turns the view (slower while aiming, like the mouse)
function touchInput(inp) {
  const m = touch.move;
  inp.mx = Math.max(-1, Math.min(1, inp.mx + m.x)); inp.mz = Math.max(-1, Math.min(1, inp.mz + m.y));
  inp.sprint = inp.sprint || touch.sprint; inp.jump = inp.jump || !!touch.held.jump;
  touchUse = !!touch.held.use; // hold Use at a broken door to repair it
  const [lx, ly] = touch.takeLook();
  if (lx || ly) {
    const k = lookScale(save.touchSens || 1, player.view, aiming ? arsenal.w.G.zoom / BASE_FOV : 1);
    player.yaw -= lx * k; player.pitch = Math.max(-1.1, Math.min(1.2, player.pitch - ly * k));
    look.dx += lx * 0.6; look.dy += ly * 0.6;
  }
}
// a button: fire and jump are held, the rest are taps
function touchTap(name, down) {
  if (name === 'pause') { if (state === 'play') pauseGame(); return; }
  if (state !== 'play') return;
  if (name === 'fire') { fireHeld = down; if (down) fireQueued = true; }
  else if (!down) return;
  else if (name === 'aim') { aiming = !aiming; touch.setAim(aiming); }
  else if (name === 'reload') arsenal.w.startReload(sfx);
  else if (name === 'nade') throwGrenade();
  else if (name === 'swap') switchGun('swap');
  else if (name === 'use') useDoor();
  else if (name === 'lock') lockDoor();
  else if (name === 'map') { if (map.open) closeMap(); else openMap(); }
  else if (name === 'melee') doMelee();
  else if (name === 'roll') doRoll();
  else if (name === 'build') buildBarricade();
  else if (name === 'flare') throwFlare();
  else if (name === 'light') toggleTorch();
  else if (name === 'wave') startNextWave();
}
// size 0.8..1.3 and opacity 0.3..1, the same limits as the Settings sliders and the save clean-up
const touchLayout = () => ({ size: Math.min(1.3, Math.max(0.8, save.tSize || 1)), opacity: Math.min(1, Math.max(0.3, save.tOpacity || 0.85)), left: save.tLeft, floating: save.tFloat, pos: save.tPos });
// Settings > Button layout: the phone controls over a dark screen; drag, resize or hide, then Done saves
function editLayout() {
  if (!touch || touch.editing) return;
  const name = $('tEditName'), hide = $('tEditHide'), bar = $('tEdit');
  // the toolbar sits at the bottom, and moves to the top while the button being placed is in the lower half
  const editY = (n) => { const el = n === 'stick' ? document.querySelector('#touchUI .tStick') : document.querySelector(`#touchUI .tBtn[data-t="${n}"]`), r = el && el.getBoundingClientRect(); return r ? (r.top + r.height / 2) / window.innerHeight : 0; };
  touch.onEdit = (n, P) => { name.textContent = n ? buttonLabel(n) : 'Drag a button to move it'; hide.textContent = P.hide ? 'Show' : 'Hide'; hide.disabled = !n || NO_HIDE.has(n); bar.classList.toggle('atTop', !!n && editY(n) > 0.5); };
  touch.startEdit(save.tPos); touch.onEdit(null, {}); bar.classList.remove('hidden');
}
function editLayoutCmd(cmd) {
  if (!touch || !touch.editing) return;
  if (cmd === 'smaller') touch.resize(-0.1);
  else if (cmd === 'bigger') touch.resize(0.1);
  else if (cmd === 'hide') touch.toggleHide();
  else if (cmd === 'reset') touch.resetPos();
  else if (cmd === 'done') { save.tPos = touch.stopEdit(); $('tEdit').classList.add('hidden'); touch.setLayout(touchLayout()); Platform.save(save); toast('Button layout saved', 1.4); return; }
  sfx.click();
}
// the player's feet: grass and dirt, the safehouse floor, or water; a jump and a landing
function playerSteps() {
  if (player.onGround && player.speed > 0.8 && stepCrossed(lastWalkT, player.walkT)) {
    const x = player.pos.x, z = player.pos.z, sprint = player.speed > 6;
    sfx.step(houses.indoorAt(x, z) || player.onStairs ? 'wood' : ground.depth(x, z) > 0.06 ? 'water' : 'grass', sprint ? 0.75 : 0.5, sprint);
  } else if (player.stepped && player.speed > 0.5) sfx.step('wood', 0.55, false); // each tread up or down the steps
  lastWalkT = player.walkT;
  if (player.landed) sfx.land(player.land.v < -2.5);
  if (wasGround && !player.onGround && player.vel.y > 2) sfx.jump();
  wasGround = player.onGround;
}
// the editor's close camera for the face: distance and heights above the feet (m)
const FACE_CAM = { dist: 1.05, eye: 1.64, at: 1.6 };
// main page: the camera looks at the avatar standing in front of the safehouse, framed to the right of the menu
function titleCam(dt) {
  const edit = panel === 'avatar';
  player.idle(dt, !edit); // weapon at the ready, lowered while dressing up
  houses.update(dt, null);
  updateMenuZombies(dt);
  scene.fog.near = 9; scene.fog.far = 120; // close fog: the dead out there are only shapes
  const wide = camera.aspect > 1.15;
  if (!menuCam.drag && !(DEBUG && params.has('spin'))) menuCam.spin *= Math.max(0, 1 - dt * 0.6);
  menuCam.base += ((edit ? 0.1 : MENU_ANGLE) - menuCam.base) * Math.min(1, dt * 3); // dressing up: face the camera
  // the Hair and face tab brings the camera in to the head; any other tab shows the whole survivor
  const face = edit && panels.avatar.tab === 'hair' ? 1 : 0, fk = (menuCam.face += (face - menuCam.face) * Math.min(1, dt * 4));
  const dist = (edit ? 2.7 : 4.2) + (FACE_CAM.dist - 2.7) * fk, a = player.yaw + menuCam.base + Math.sin(time * 0.18) * 0.22 * (1 - fk) + menuCam.spin;
  // the flashlight rides on the camera and its cone narrows on the survivor as the camera comes in: dim it, so the face
  // is lit by the evening and not washed out
  dayNight.torchK = Math.min(1, (dist / 2.7) ** 1.2) * (1 - 0.85 * fk);
  const P = player.pos, cx = P.x + Math.sin(a) * dist, cz = P.z + Math.cos(a) * dist;
  camera.position.set(cx, Math.max(P.y + (edit ? 1.35 : 1.55) + (FACE_CAM.eye - 1.35) * fk, ground.height(cx, cz) + 0.5), cz);
  const fx = (P.x - cx) / dist, fz = (P.z - cz) / dist, rx = -fz, rz = fx, off = wide ? dist * (edit ? 0.42 : 0.36) : 0;
  camera.lookAt(P.x - rx * off, P.y + (edit ? 1.15 : 1.05) + (FACE_CAM.at - 1.15) * fk, P.z - rz * off);
}
// dt: the world's time step (slow motion and hit-stop shrink it); pdt: the player's own (their moves, view and gun)
function update(dt, pdt = dt) {
  update.last = [dt, pdt];
  [scene.fog.near, scene.fog.far] = dayNight.fog();
  const inp = { mx: (held('right') ? 1 : 0) - (held('left') ? 1 : 0), mz: (held('up') ? 1 : 0) - (held('down') ? 1 : 0), sprint: held('sprint'), jump: held('jump') };
  if (touch && touch.enabled && state === 'play') touchInput(inp);
  lastInp = inp;
  if (state === 'play') { extras(dt); tipsFrame(dt); run.playT += dt; }
  caps.update(dt);
  if (state === 'play' && save.threatArrows && player.hp > 0) threats(player.pos.x, player.pos.z, player.yaw, zombies, _threats); else _threats.length = 0;
  arrows.show(_threats);
  player.aiming = aiming && state === 'play'; // the avatar shoulders the gun (looks only)
  if (state === 'play') {
    if (DEMO) demoBot(inp);
    player.speedMul = run.speedBase * (adrenalineOn() ? 1.35 : 1);
    if (stats.regen && player.hp > 0) player.hp = Math.min(player.maxHp, player.hp + stats.regen * dt);
    { const C = classOf(run.cls); if (C.regen && player.hp > 0 && time - run.lastHit > C.regenDelay) player.hp = Math.min(player.maxHp, player.hp + C.regen * dt); } // medic
    player.update(pdt, inp);
    arsenal.w.update(pdt);
    foley.update(arsenal.w, (n, v) => sfx.foley(n, v)); // magazine, slide, shells, charging handle, timed to the animation
    playerSteps();
    { const L = update.lastP || (update.lastP = player.pos.clone()), d = Math.hypot(player.pos.x - L.x, player.pos.z - L.z); if (d < 1) run.walked = (run.walked || 0) + d; L.copy(player.pos); } // metres walked (a jump of a metre in a frame is a teleport, not a walk)
    if (player.inj > 0.6 && player.hp > 0) { update.breathT = (update.breathT || 0) - dt; if (update.breathT <= 0) { update.breathT = 1.5 + Math.random() * 0.3; sfx.noise(0.45, 650, 0.9, 0.05 * player.inj, 'bandpass'); sfx.noise(0.35, 420, 0.8, 0.035 * player.inj, 'bandpass', 0.6); } } // hard breathing
    if ((fireQueued || (fireHeld && arsenal.w.G.auto) || autoShot) && !arsenal.w.reloading) shoot();
    fireQueued = false;
    updateWaves(dt);
    updateDoorPrompt(dt);
  } else { player.update(pdt, { mx: 0, mz: 0 }); $('prompt').classList.remove('show'); }
  // zombies
  nearZ = 0;
  if (ground.nav && zombies.length) { // the flow field heads for the player, or the door of the house the player is in
    navT -= dt; const H = houses.houseOf(player.pos.x, player.pos.z), g = H ? H.doorPoint('out', 0.9) : player.pos;
    if (navT <= 0 && ground.nav.setGoal(g.x, g.z, !!H !== navIn)) { navT = 0.25; navIn = !!H; }
  }
  const flare = flares.active;
  for (const z of zombies) {
    const lure = state === 'play' ? lureFor(z, flare, player) : null; z.lured = !!lure;
    if (lure) lureTarget.pos.set(lure.x, lure.y, lure.z);
    z.update(dt, lure ? lureTarget : player, zombies, ground, zombieAttack, houses, zombieDoor, zev);
    if (barricades.list.length && z.alive && z.rise === 0 && !(z.sleep > 0)) zombieAtBarricade(z);
    if (z.woke) { z.woke = false; const d = z.pos.distanceTo(player.pos); if (d < 45) { sfx.zombie(z.type, z.pos); if (d < 20) caption(z.type, z); } if (z.sleepPack) for (const o of zombies) if (o.sleepPack === z.sleepPack) o.wake(); } // a sleeping pack wakes together
    if (z.lost && z.alive && state === 'play') { // stuck far away: bring it back where it can reach the player
      const at = findSpawn(ground, player, camera.getWorldDirection(_camDir), 30, 58, houses, zombies, arena && arena.spawns);
      if (at) { z.relocate(at.x, at.z, ground); run.relocated++; } else z.stillT = 0;
    }
    if (z.alive && z.rise === 0 && !(z.sleep > 0)) {
      const d = z.pos.distanceTo(player.pos);
      if (d < 15) nearZ++;
      // sounds placed where the zombie is: its voice (far ones dull and quiet), its feet, the snarl of an attack
      z.groanT -= dt;
      if (z.groanT <= 0) { z.groanT = 4 + Math.random() * 6; if (d < 45 && groanCool <= 0) { sfx.zombie(z.type, z.pos); groanCool = 0.6; if (d < 20) caption(z.type, z); } }
      if (z.moveK > 0.25 && d < (z.T.boss ? 55 : 20) && stepCrossed(z.stepT ?? z.walkT, z.walkT)) sfx.zStep(z.type, z.pos);
      z.stepT = z.walkT;
      if (z.swing > 0.9 && !z.atkSnd) { z.atkSnd = true; if (d < 25) sfx.zAttack(z.type, z.pos); } else if (z.swing === 0) z.atkSnd = false;
      if (z.fuse >= 0) { z.beepT = (z.beepT || 0) - dt; if (z.beepT <= 0) { z.beepT = 0.16; sfx.fuse(); } }
    }
    if (z.rise > 0.9 && Math.random() < 0.3) fx.burst(_c.set(z.pos.x, z.pos.y + 0.1, z.pos.z), 1, 0x6b5a3e, { speed: 2, life: 0.5, size: 0.14 });
  }
  groanCool -= dt;
  acid.update(dt, player, ground, houses, fx, acidHit);
  barricades.update(dt); flares.update(dt, time);
  updateBlobs();
  pickups.update(dt, player, ground, takePickup, crateLanded);
  camp.update(dt, zombies, houses, fx, sfx, (z, dmg, dir) => { if (z.damage(dmg, dir)) killReward(z, false, 'turret'); }, state === 'play');
  if (state === 'play' && save.camp.med && player.hp > 0 && player.hp < player.maxHp && houses.houseOf(player.pos.x, player.pos.z) === houses.list[0]) player.hp = Math.min(player.maxHp, player.hp + MED_HPS[save.camp.med] * dt);
  nades.update(dt, ground, houses, (v) => sfx.bounce(v), (p) => blast(p, NADE));
  burnStep(dt);
  barrels.update(dt, barrelBlast, barrelBurn);
  aimDrum();
  tutFrame();
  for (let i = zombies.length - 1; i >= 0; i--) {
    const z = zombies[i];
    if (z.dead) { if (z.vanish) z.dispose(); else corpses.add(z); zombies.splice(i, 1); } // the body finishes falling and sinks away in corpses
  }
  corpses.update(dt, ground);
  houses.update(dt, player.pos);
  dropShip.update(dt);
  // camera
  const fov = aiming ? arsenal.w.G.zoom : BASE_FOV;
  if (Math.abs(camera.fov - fov) > 0.1) { camera.fov += (fov - camera.fov) * Math.min(1, pdt * 14); camera.updateProjectionMatrix(); }
  player.placeCamera(camera);
  if (fixedCam) { camera.position.copy(fixedCam.pos); camera.lookAt(fixedCam.at); }
  if (shake > 0) { const k = save.shake ? (player.view === 'first' ? 0.08 : 0.25) : 0; camera.position.x += (Math.random() - 0.5) * shake * k; camera.position.y += (Math.random() - 0.5) * shake * k; shake = Math.max(0, shake - dt * 2.5); }
  if (hurtRoll) { camera.rotateZ(hurtRoll); hurtRoll *= Math.exp(-dt * 7); if (Math.abs(hurtRoll) < 2e-4) hurtRoll = 0; }
  // the gun: first-person hands and gun, or the moving parts of the avatar's gun
  if (player.view === 'first') {
    vm.setGun(arsenal.w.id);
    vm.update(pdt, { w: arsenal.w, aiming: aiming && state === 'play', speed: player.speed, sprint: inp.sprint && inp.mz > 0.2, onGround: player.onGround, landed: player.landed, walkT: player.walkT, look, light: { hemi, sun } });
    setScope(vm.scoped, vm.ads > 0.6);
  } else player.animateGun(pdt, arsenal.w);
  look.dx = look.dy = 0;
  setGunLight(1 - 0.65 * dayNight.k);
  setWorldLight(1 - 0.85 * dayNight.k); setWorldWet(env.weather.rainLevel, dt); // the sky's reflection dims at night; rain wets the ground
  setCityGlow(dayNight.k); // Downtown's signs and lit windows
  // the sun and its shadow box follow the player in env.update()
  // HUD (every write is cached in hud.js)
  const alive = waveAlive();
  hud.health(player.hp, player.maxHp, Math.round(100 * run.rules.playerHp), adrenalineOn());
  hud.weapon(arsenal);
  hud.grenades(run.grenades, MAX_NADES, touch ? '' : K('grenade'));
  const fight = run.phase === 'fight', night = run.W ? run.W.night && fight : false, nextNight = nightAt(run.rules, run.wave + 1);
  const waveN = fight ? run.wave : run.wave + (run.phase === 'break' ? 1 : 0);
  const breakLine = DEMO ? `${nextNight ? 'Night wave' : 'Next wave'} in ${Math.ceil(run.breakT)}` : breakHeld() ? `Ready? ${waveKey()}` : `${run.breakWhy ? breakLabel() : nextNight ? 'Night wave' : 'Next wave'} ${run.breakT > HELD ? 'held' : `in ${clock(run.breakT)}`}${touch ? '' : ` \u00B7 ${waveKey()}`}`; // the phone has its Start wave button; held: a test (__dbg.calm) stopped the countdown
  hud.wave(waveN, fight ? night : run.phase === 'break' && nextNight, fight ? `${alive + run.toSpawn} zombies left` : run.phase === 'break' ? breakLine : 'Wave cleared', fight);
  let crate = null, cd = 1e9;
  for (const c of pickups.crates) { const d = Math.hypot(c.x - player.pos.x, c.z - player.pos.z); if (d < cd) { cd = d; crate = c; } }
  if (!crate && objective.cur && !objective.cur.done) { crate = objective.cur; crate.label = crate.kind === 'cache' ? 'Supply cache' : 'Radio'; cd = Math.hypot(crate.x - player.pos.x, crate.z - player.pos.z); } // the bonus is marked like a supply drop
  hud.drop(crate, crate ? Math.atan2(crate.x - player.pos.x, crate.z - player.pos.z) - player.yaw : 0, cd);
  hud.boss(zombies.find((z) => z.T.boss && z.alive) || null);
  hud.counters(run.kills, save.coins);
  const inH = houses.houseOf(player.pos.x, player.pos.z);
  hud.safe(inH ? (inH.broken ? 'Safehouse door broken' : inH.locked ? 'Safehouse locked' : 'Safehouse door unlocked') : '', inH && inH.broken);
  const marks = pickups.crates.map((c) => ({ x: c.x, z: c.z, color: '#ffe36a', label: 'Supply drop' }));
  for (const g of pickups.guns) marks.push({ x: g.x, z: g.z, color: '#9fd8ff', label: g.weapon.G.name }); // a gun left on the ground
  if (run.alphaWarn) marks.push({ x: run.alphaWarn.x, z: run.alphaWarn.z, color: '#ff3a2a', ring: true, label: 'Alpha' });
  if (objective.cur && !objective.cur.done) marks.push({ x: objective.cur.x, z: objective.cur.z, color: objective.cur.kind === 'cache' ? '#6ad0ff' : '#8aff6a', label: objective.cur.kind === 'cache' ? 'Supply cache' : 'Radio' });
  map.drawMini(player, zombies, dayNight.night ? TOWER_RANGE[save.camp.tower] : 0, marks); // at night only nearby zombies show
  fx.setLight(1 - 0.6 * dayNight.k);
  if (map.open) map.drawFull(player, zombies, marks);
  if (DEMO) { update.logT = (update.logT || 0) + dt; if (update.logT > 3) { update.logT = 0; console.log(`[demo] wave ${run.wave} kills ${run.kills} alive ${alive} hp ${Math.ceil(player.hp)} shots ${run.shots} hits ${run.hits}`); } }
}

const FAR_TREES = 140; // past this a tree tile shows its stand-ins (src/island/trees.js impostor)
// past this (from a tile's edge) Downtown's blocks show their far version (facade.js: the core, bands of windows, the roof).
// Low (phones by default): 40 m, about the tile round the player and the edges of the next, so the street by day costs
// about what the old sites did
const CITY_LOD = { low: 40, medium: 120, high: 170 };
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
    else if (m.userData.lod === 'lo') m.visible = d >= 60 && d < FAR_TREES;
    else if (m.userData.lod === 'far') m.visible = d >= FAR_TREES && d < far; // stand-ins of about 24 triangles
    else if (m.userData.lod === 'cover') m.visible = d < 120;
    else m.visible = d < Math.min(260, far);
  }
  const gf = scene.fog.far + 20;
  for (const m of groundTiles) { const bs = m.geometry.boundingSphere; m.visible = bs.center.distanceTo(cam) - bs.radius < gf; }
  const cl = CITY_LOD[gfx.level] || CITY_LOD.medium;
  for (const m of houses.city || []) {
    const L = m.userData.cityLod; if (!L) continue;
    const bs = m.geometry.boundingSphere, d = bs.center.distanceTo(cam) - bs.radius;
    m.visible = L === 'near' ? d < cl : d >= cl && d < gf;
  }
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
  if (TOUCH()) {
    touch = new TouchControls($('touchUI'), TOUCH_ICONS, touchTap); touch.setLayout(touchLayout());
    $('touchUI').addEventListener('touchstart', (e) => { const r = $('miniWrap').getBoundingClientRect(), t = e.changedTouches[0]; if (t && t.clientX > r.left && t.clientX < r.right && t.clientY > r.top && t.clientY < r.bottom) touchTap('map', true); }, { capture: true });
    // no pinch zoom or double-tap zoom on iOS Safari (it ignores user-scalable=no)
    for (const ev of ['gesturestart', 'gesturechange']) document.addEventListener(ev, (e) => e.preventDefault(), { passive: false });
    document.addEventListener('dblclick', (e) => e.preventDefault(), { passive: false });
  }
  // the app or tab goes to the background: pause the run and the sound; coming back leaves it paused
  window.addEventListener('pagehide', () => Platform.save(save));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (state === 'play' && !DEMO) pauseGame(); sfx.suspend(true); Platform.save(save); } // a phone may close a background app: keep coins and settings
    else { if (state !== 'pause') sfx.suspend(false); last = performance.now(); telemetry.gap(); }
  });
  window.addEventListener('keydown', (e) => {
    keys[e.code] = true;
    if (state === 'play') {
      const A = keyMap.get(e.code); // the action the player gave this key (Settings > Keys)
      if (A === 'reload') arsenal.w.startReload(sfx);
      if (A === 'map') { if (map.open) closeMap(); else openMap(); }
      if (A === 'pause') pauseGame();
      if (!e.repeat) {
        if (A === 'use') useDoor();
        else if (A === 'lock') lockDoor();
        else if (A === 'grenade') throwGrenade();
        else if (A === 'swap') switchGun('swap');
        else if (A === 'melee') doMelee();
        else if (A === 'roll') doRoll();
        else if (A === 'build') buildBarricade();
        else if (A === 'flare') throwFlare();
        else if (A === 'torch') toggleTorch();
        else if (A === 'wave') startNextWave();
      }
      if (e.code === 'Digit1') switchGun(0);
      if (e.code === 'Digit2') switchGun(1);
      if (A === 'jump' || e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
    } else if (state === 'pause' && (keyMap.get(e.code) === 'pause' || e.code === 'Enter')) resumeGame();
    else if (state === 'cards' && /^Digit[1-3]$/.test(e.code)) pickCard(+e.code.slice(5) - 1);
    else if (state === 'title') { if (e.code === 'Enter' && panel === 'home' && !(e.target && e.target.closest && e.target.closest('button'))) playMode(home$.mode); if (e.code === 'Escape' && !Platform.noEsc && panel !== 'home') { if (panel === 'avatar') panels.avatar.click({ dataset: { act: 'back' } }); else openPanel('home'); } }
  });
  window.addEventListener('keyup', (e) => { keys[e.code] = false; });
  window.addEventListener('blur', () => { for (const k in keys) keys[k] = false; fireHeld = false; aiming = false; if (state === 'play' && !DEMO) pauseGame(); });
  document.addEventListener('pointerlockchange', () => {
    if (!document.pointerLockElement && state === 'play' && !DEMO) pauseGame(); // Esc frees the mouse: pause
  });
  document.addEventListener('mousemove', (e) => {
    if (state !== 'play' || document.pointerLockElement !== cv) return;
    const sens = (aiming ? 0.0022 * (arsenal.w.G.zoom / BASE_FOV) : 0.0022) * (save.sens || 1);
    player.yaw -= e.movementX * sens; look.dx += e.movementX; look.dy += e.movementY;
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
  // the browser only lets sound start after a gesture: a tap, a click or a key, anywhere
  window.addEventListener('pointerdown', soundGesture, { capture: true });
  window.addEventListener('touchend', soundGesture, { capture: true, passive: true }); // iOS lets sound start on the end of a tap
  window.addEventListener('keydown', (e) => { if (e.key !== 'Escape' && !e.repeat) soundGesture(); }, { capture: true }); // Esc does not count as a gesture
  $('emotes').addEventListener('click', (e) => { const b = e.target.closest('[data-emote]'); if (b && state === 'title') { player.setEmote(b.dataset.emote); sfx.click(); } });
  click('howBack', () => openPanel('home'));
  $('sheetBack').addEventListener('click', () => openPanel('home'));
  click('btnResume', resumeGame);
  click('btnQuit', goHome);
  click('btnRetry', retryRun);

  click('btnRevAd', reviveAd); click('btnRevCoins', reviveCoins); click('btnRevNo', reviveDecline);
  click('btnHome', goHome);
  click('btnDeadShop', () => { goHome(); openPanel('armory'); });
  $('mapWrap').addEventListener('click', closeMap);
  $('cardRow').addEventListener('click', (e) => { const b = e.target.closest('.ucard'); if (b) pickCard(+b.dataset.i); });
}
function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix();
  if (vm) vm.setAspect(camera.aspect);
  renderer.setSize(window.innerWidth, window.innerHeight);
}

boot();
