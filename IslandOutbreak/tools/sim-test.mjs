// Runs the real game modules without a renderer: a bot survivor fights Walkers on the island.
// Checks spawning on land, chasing, melee damage, hitscan hits, headshots, deaths and reloads.
// Usage: node tools/sim-test.mjs
import * as THREE from 'three';
import fs from 'node:fs';
import { Track, ISLAND1, CAMP } from '../src/island/track.js';
import { Ground, DEEP_DEPTH, aimAt } from '../src/ground.js';
import { Player } from '../src/player.js';
import { Zombie, findSpawn, findAhead, AHEAD, spawnOk, SPAWN_GAP, ANIM_NEAR, ANIM_FAR, TYPES, Acid, ZOMBIE_MODS, SLEEP, WAKE, HELMET_PASS, Drops, Corpses } from '../src/zombies.js';
import { buildZombieRig, KINDS, VARIANTS, setZombieGore, setZombieDetail, buildZombieLook } from '../src/zombieModel.js';
import { setFleshQuality } from '../src/zombieSkin.js';
import { waveSpec, isNight, isBoss, INTRO, bossFor, bossesFor, RAMP, PACK, alphaChance, breakFor, BREAK } from '../src/waves.js';
import { CARDS, newRunStats, drawCards, applyCard } from '../src/cards.js';
import { Weapon, Arsenal, GUNS, PRIMARIES, wallNormal } from '../src/weapons.js';
import { Pickups, Grenades, FUSE } from '../src/pickups.js';
import { buildGun } from '../src/characters.js';
import { buildGunModel, GUN_IDS } from '../src/gunModels.js';
import { GunAnimator, ViewModel, FEEL, SCOPE_AT } from '../src/viewmodel.js';
import { WEEKLY, weekKey, weeklyMutator, initWeekly, finishWeekly, WEEKLY_GOAL, WEEKLY_REWARD } from '../src/modes.js';
import { rulesFor, dailyMods, nightAt, initDaily, finishDaily, DAILY_GOAL, DAILY_REWARD, DAILY_MODS } from '../src/modes.js';
import { initMissions, track as trackMission, MISSIONS } from '../src/missions.js';
import { Camp, initCamp, buyCamp, campCost } from '../src/camp.js';
import { Effects, NEAR, IMPACT } from '../src/effects.js';
import { LightBeams, BEAMS } from '../src/env/beams.js';
import { Houses, TREES } from '../src/houses.js';
import { AVATAR, DEFAULT_AVATAR, cleanAvatar, randomAvatar, buildSurvivorRig, disposeRig } from '../src/survivorModel.js';
import { GUN_MODS, gunMods, buyGunMod, MELEES, buyMelee, equipMelee } from '../src/shop.js';
import { meleeStats } from '../src/gameplay.js';
import { initShop, buyUpgrade, buyOutfit, buyGun, equipGun, mods, owns, UPGRADES, OUTFITS, upgradeCost, GUN_UNLOCKS } from '../src/shop.js';
import { gunStats, WEAPON_ORDER, WEAPON_INFO } from '../src/armory.js';
import { levelOf, profileXp, levelNeed } from '../src/profile.js';
import { GFX, resolveGfx } from '../src/env/quality.js';
import { pickWeather, WEATHER } from '../src/env/weather.js';
import { flickerAt } from '../src/env/lights.js';
import * as KIT from '../src/env/kit.js';
import { buildProps } from '../src/env/props.js';
import { DayNight } from '../src/daynight.js';
import { rng } from '../src/island/util.js';
const TREE_KINDS = Object.keys(makePlants().trees);
import { Colliders, TREE_R, BAND, TREE_GAP } from '../src/collision.js';
import { Platform, nativePrefs, pickSave, detectSdk, bridgeRaw, GAME_VERSION } from '../src/sdk.js';
import { Telemetry, EVENTS, TELEMETRY, clean, waveType, perfSample } from '../src/telemetry.js';
import { playgamaHtml, BRIDGE, CONFIG as PG_CONFIG, WAIT_CSS as PG_WAIT_CSS } from './playgama-zip.mjs';
import { threats, viewAngle, sideOf, Captions, CAP_GAP, CAP_TIME, initAlerts, THREAT } from '../src/alerts.js';
import { NavField } from '../src/nav.js';
import { SITES, STEP } from '../src/buildings.js';
import { CONT_V, savedRun, initRuns, RUN_MODES } from '../src/modes.js';
import { buildArena, ARENA_RULES } from '../src/arena.js';
import { buildVegetation, buildTerrain, buildRoad, buildStreets, DAMP } from '../src/island/world.js';
import { CITY, CITY_BLOCKS, streetSegments, onStreet } from '../src/island/city.js';
import { blockGeometry } from '../src/facade.js';
import { ZONE_IDS, zoneWeights, zoneAt, GROWTH, LOOK, ROAD, roadKind } from '../src/island/zones.js';
import { treeMaterial, TREE_LIGHT } from '../src/env/pbr.js';
import { SHAFTS } from '../src/env/atmosphere.js';
import { SURF } from '../src/effects.js';
import { VOLCANO } from '../src/island/track.js';
import { makeMaterials, MAT, merge, part } from '../src/island/util.js';
import { WEATHER as WALL_WEATHER, lookAt, weather, bandedBox } from '../src/trim.js';
import { worldWet, setWorldWet } from '../src/env/pbr.js';
import { mirrorBody } from '../src/env/reflect.js';
import { RIM_U, addRim, setRimLight, setRimQuality } from '../src/env/rim.js';
import { LAKE as LAKE_W } from '../src/island/track.js';
import { stickVector, lookScale, TouchControls, LAYOUT_DEFAULTS, SAFE, SLOP, cleanPos, NO_HIDE, STICK } from '../src/touch.js';
import { modeCards, unlockList, nextUnlock, SETTING_TABS } from '../src/menu.js';
import { KEY_ACTIONS, initKeys, bindKey, keyLookup, keyName, defaultKeys } from '../src/controls.js';
import { takeZombieRig, releaseZombieRig, poolStats, zombieWarmer, posKey } from '../src/zombieModel.js';
import { makePlants } from '../src/island/trees.js';
import { getTrail } from '../src/island/course.js';
import { DIFFICULTY, applyDifficulty, CLASSES, aimTarget, assistStep, MELEE, meleeTargets, BATTERY, batteryStep, torchLevel, BARRICADE, barricadeRefund, Barricades, FLARE, lureFor, objectiveWave, objectiveKind, objectiveReward } from '../src/gameplay.js';
import { Haptics } from '../src/haptics.js';
import { syncUnlocks, missionsCompleted, GUN_SKINS, skinUnlocked } from '../src/shop.js';
import { setGunSkin, gunMaterials, SIGHT_GLASS } from '../src/gunModels.js';
import { EMOTES } from '../src/player.js';
import { baseRules } from '../src/modes.js';
import { ROLL } from '../src/player.js';
import { FIRST_ZOMBIE, firstZombieFor, FIRST_KILL, sleepersFor, SLEEPERS_AT, REVIVE, reviveCost, reviveOffer, midgameOk, MIDGAME, initMetrics, METRIC_KEYS, initRecords, recordRun, clock } from '../src/gameplay.js';
import { Tips, TIPS, initTips, TIP_GAP, Tutorial, TUTORIAL, TUT_DONE } from '../src/tips.js';
import { FIRE_FX, emberRate } from '../src/gameplay.js';
import { VERSION, BUILD } from '../src/version.js';
import { bump, versionFile, iosProject, SEMVER } from './version.mjs';
import { Barrels, BARREL } from '../src/barrels.js';

let fails = 0;
const check = (ok, msg) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`); if (!ok) fails++; };

const t0 = Date.now();
const track = new Track(ISLAND1);
const ground = new Ground(track);
console.log(`island ground ready in ${Date.now() - t0} ms (${ground.nx}x${ground.nz})`);
const scene = new THREE.Scene();
const fx = new Effects(scene);
const sfx = new Proxy({}, { get: () => () => {} });
const cam = new THREE.PerspectiveCamera(62, 16 / 9, 0.1, 2600);

// ground sanity
check(ground.walkable(CAMP.x, CAMP.z), 'camp is walkable');
check(!ground.walkable(0, 760), 'open sea is not walkable');
check(Math.abs(ground.height(CAMP.x, CAMP.z) - track.groundAt(CAMP.x, CAMP.z)) < 0.6, 'grid height matches the island');

// player movement
const player = new Player(scene, ground);
player.spawn(CAMP.x, CAMP.z, 0);
const start = player.pos.clone();
for (let i = 0; i < 60; i++) player.update(1 / 60, { mx: 0, mz: 1, sprint: false, jump: false });
const moved = player.pos.distanceTo(start);
check(moved > 3 && moved < 7, `walks forward about 5 m in 1 s (${moved.toFixed(2)} m)`);
check(Math.abs(player.pos.y - ground.height(player.pos.x, player.pos.z)) < 0.05, 'feet on the ground');
player.update(1 / 60, { mx: 0, mz: 0, jump: true });
let peak = 0; for (let i = 0; i < 60; i++) { player.update(1 / 60, { mx: 0, mz: 0 }); peak = Math.max(peak, player.pos.y - ground.height(player.pos.x, player.pos.z)); }
check(peak > 0.8 && player.onGround, `jumps (${peak.toFixed(2)} m) and lands`);
// walking into the sea stops at the water
player.spawn(0, 600, 0);
for (let i = 0; i < 1200; i++) player.update(1 / 60, { mx: 0, mz: 1 });
check(ground.depth(player.pos.x, player.pos.z) < DEEP_DEPTH && player.pos.z > 630, `walks to the beach and stops at deep water (z=${player.pos.z.toFixed(0)})`);

// spawning
player.spawn(CAMP.x, CAMP.z, Math.PI * 0.25);
player.placeCamera(cam); cam.updateMatrixWorld();
const camDir = cam.getWorldDirection(new THREE.Vector3());
let okSpawns = 0, behind = 0;
for (let i = 0; i < 50; i++) {
  const s = findSpawn(ground, player, camDir);
  if (s && ground.dry(s.x, s.z)) okSpawns++;
  if (s) { const dx = s.x - player.pos.x, dz = s.z - player.pos.z, l = Math.hypot(dx, dz); if ((dx * camDir.x + dz * camDir.z) / l <= 0.35) behind++; }
}
check(okSpawns === 50, `50/50 spawns on dry land (${okSpawns})`);
check(behind >= 45, `spawns are out of view (${behind}/50)`);
// a new player's first zombie (FIRST_ZOMBIE): only their first run, in front of them, in view, and it comes for them
check(firstZombieFor({ best: 0, kills: 0 }, null, 1) && !firstZombieFor({ best: 3, kills: 0 }, null, 1) && !firstZombieFor({ best: 0, kills: 4 }, null, 1)
  && !firstZombieFor({ best: 0, kills: 0 }, { wave: 2 }, 3) && !firstZombieFor({ best: 0, kills: 0 }, null, 5), 'the early first zombie: a new save\'s first run only (not Continue, a later start, or a save with a kill or a best wave)');
{
  const yaw = Math.atan2(camDir.x, camDir.z); let n = 0, ahead = 0, room = 0;
  for (let i = 0; i < 30; i++) {
    const s = findAhead(ground, player, camDir, FIRST_ZOMBIE.minD, FIRST_ZOMBIE.maxD); if (!s) continue; n++;
    const dx = s.x - player.pos.x, dz = s.z - player.pos.z, l = Math.hypot(dx, dz), off = Math.abs(Math.atan2(Math.sin(Math.atan2(dx, dz) - yaw), Math.cos(Math.atan2(dx, dz) - yaw)));
    if (off <= AHEAD.spread + 0.01) ahead++;
    if (l >= FIRST_ZOMBIE.minD * AHEAD.near - 0.01 && l <= FIRST_ZOMBIE.maxD + 0.01 && spawnOk(ground, s.x, s.z)) room++;
  }
  check(n === 30 && ahead === 30 && room === 30, `the first zombie rises in front of the player, ${Math.round(FIRST_ZOMBIE.minD * AHEAD.near)}-${FIRST_ZOMBIE.maxD} m off, on open ground (${n} found, ${ahead} in front, ${room} in range)`);
  check(findAhead(ground, player, camDir, FIRST_ZOMBIE.minD, FIRST_ZOMBIE.maxD, null, null, () => false) === null, 'no first zombie where it could not be seen (the game looks again a second later)');
  const s = findAhead(ground, player, camDir, FIRST_ZOMBIE.minD, FIRST_ZOMBIE.maxD), z = new Zombie('walker', scene); z.place(s.x, s.z, ground);
  let t = 0, bite = -1; for (; t < 40 && bite < 0; t += 1 / 30) z.update(1 / 30, player, [z], ground, () => { bite = t; });
  check(bite > 4 && bite < 20, `the first zombie walks up to a player who stands still (${bite.toFixed(1)} s after it rises, so about ${(FIRST_ZOMBIE.at + bite).toFixed(0)} s into the run)`);
  z.dispose();
}

// a fight: the bot aims at the nearest zombie and fires; zombies chase and bite
const weapon = new Weapon('pistol');
weapon.G = { ...weapon.G, spread: 0 }; // test aim and hit volumes, not luck
const zombies = [];
for (let i = 0; i < 8; i++) { const s = findSpawn(ground, player, camDir); const z = new Zombie('walker', scene); z.place(s.x, s.z, ground); zombies.push(z); }
let bites = 0, kills = 0, shots = 0, hits = 0, heads = 0, reloads = 0, minDist = 1e9;
const mz = new THREE.Vector3(), c = new THREE.Vector3();
const dt = 1 / 60;
let firstContact = -1;
for (let step = 0; step < 60 * 90 && zombies.some((z) => !z.dead); step++) {
  // bot: stand still, aim at the nearest risen zombie
  let best = null, bd = 1e9;
  for (const z of zombies) { if (!z.alive || z.rise > 0) continue; const d = z.pos.distanceTo(player.pos); if (d < bd) { bd = d; best = z; } }
  if (best) {
    best.center(c);
    if (step % 18 === 0) best.headPoint(c); // every third shot aims for the head
    aimAt(player, cam, c);
    minDist = Math.min(minDist, bd);
  }
  player.update(dt, { mx: 0, mz: 0 });
  player.placeCamera(cam); cam.updateMatrixWorld(); player.rig.root.updateMatrixWorld(true);
  weapon.update(dt);
  const wasReload = weapon.reloading;
  // fire only with a clear line of sight (hills block bullets, which is correct)
  const clear = best && (() => { const d = cam.getWorldDirection(new THREE.Vector3()), h = best.hitTest(cam.position, d, 200); return h && ground.ray(cam.position, d, 3.2, h.t) < 0; })();
  if (clear && bd < 40 && step % 6 === 0) {
    player.muzzleWorld(mz);
    const r = weapon.fire({ cam, ground, zombies, muzzle: mz, fx, sfx });
    if (r) { shots++; for (const h of r) { hits++; if (h.head) heads++; if (h.z.damage(h.dmg, h.dir)) kills++; } }
  }
  if (!wasReload && weapon.reloading) reloads++;
  for (const z of zombies) z.update(dt, player, zombies, ground, (zz, d) => { bites++; player.damage(d); if (firstContact < 0) firstContact = step * dt; });
  fx.update(dt);
  if (player.hp <= 0) player.hp = player.maxHp; // keep the test going
}
check(zombies.every((z) => z.dead), `all 8 walkers killed (${kills} kills)`);
check(hits / Math.max(1, shots) > 0.95, `clear aimed shots hit (${hits}/${shots})`);
check(heads > 0, `headshots register (${heads})`);
check(reloads > 0, `pistol reloads when empty (${reloads})`);
check(minDist < 30, `zombies chase the player (closest ${minDist.toFixed(1)} m)`);

// melee: a zombie next to an idle player bites
player.spawn(CAMP.x, CAMP.z, 0);
const zb = new Zombie('walker', scene); zb.place(CAMP.x + 4, CAMP.z, ground);
let bit = 0;
for (let i = 0; i < 60 * 8; i++) { player.update(dt, { mx: 0, mz: 0 }); zb.update(dt, player, [zb], ground, (z, d) => { bit++; player.damage(d); }); }
check(bit >= 3 && player.hp < player.maxHp, `walker reaches and bites (${bit} bites, hp ${player.hp})`);


// ---------------------------------------------------------------- safehouses
const houses = new Houses();
houses.plan(ground, track);
ground.setHouses(houses);
houses.build(scene, ground);
check(houses.list.length >= 3, `safehouses placed (${houses.list.length}: ${houses.list.map((h) => `${h.cx.toFixed(0)},${h.cz.toFixed(0)}`).join(' ')})`);
const H = houses.list[0];
const hp2 = new Player(scene, ground, houses);
const walkTo = (pl, tx, tz, secs) => { for (let i = 0; i < secs * 60; i++) { pl.yaw = Math.atan2(tx - pl.pos.x, tz - pl.pos.z); pl.update(1 / 60, { mx: 0, mz: 1 }); } };
// ---- steps: every flight up to a doorway climbs in even treads, and the player walks up them smoothly
{
  const flights = [...houses.list.map((h) => h.stair), ...houses.blds.flatMap((b) => b.stairs || [])].filter((S) => S && S.n > 0);
  const at = (S, d, a = (S.a0 + S.a1) / 2) => { const lf = S.fixed + S.out * d; return S.horiz ? S.owner.toWorld(a, lf) : S.owner.toWorld(lf, a); };
  let worst = 0, where = '', onFlight = 0;
  for (const S of flights) {
    let prev = null, top = 0; // from 1 m past the last tread to the floor: each rise up one tread
    for (let d = S.s0 + S.n * STEP.d; d >= -0.3; d -= 0.02) { const [x, z] = at(S, d), y = ground.height(x, z); if (prev !== null && y - prev > top) top = y - prev; prev = y; }
    if (top > worst) { worst = top; where = `${S.owner.tplId || 'cabin'} ${S.n} treads`; }
    if (Math.abs(prev - S.top) < 1e-6) onFlight++;
  }
  check(flights.length >= 4 && worst <= STEP.h + 0.005 && onFlight === flights.length, `steps: up all ${flights.length} flights of steps no tread is over ${STEP.h} m (highest ${worst.toFixed(3)} m, ${where}), and each ends at its floor`);
  const walkUp = (S) => {
    if (S.owner.open === false) S.owner.open = true;
    const p = new Player(scene, ground, houses), [sx, sz] = at(S, S.s0 + S.n * STEP.d + 1.2), [tx, tz] = at(S, -0.8);
    p.spawn(sx, sz, Math.atan2(tx - sx, tz - sz)); p.view = 'first'; const cam = new THREE.PerspectiveCamera();
    for (let i = 0; i < 10; i++) { p.update(1 / 60, { mx: 0, mz: 0 }); p.dt = 1 / 60; p.placeCamera(cam); }
    let feet = 0, eye = 0, treads = 0, slow = 99, py = p.pos.y, ey = cam.position.y;
    for (let i = 0; i < 180; i++) {
      p.yaw = Math.atan2(tx - p.pos.x, tz - p.pos.z); p.update(1 / 60, { mx: 0, mz: 1 }); p.dt = 1 / 60; p.placeCamera(cam);
      feet = Math.max(feet, p.pos.y - py); eye = Math.max(eye, Math.abs(cam.position.y - ey)); py = p.pos.y; ey = cam.position.y;
      if (p.stepped) treads++; if (p.onStairs) slow = Math.min(slow, p.speed);
    }
    if (S.owner.open === true) S.owner.open = false;
    return { up: +(p.pos.y - S.top).toFixed(3), feet: +feet.toFixed(3), eye: +eye.toFixed(3), treads, slow: +slow.toFixed(2) };
  };
  const open = (S) => { for (let k = 0; k < S.n; k++) { const [x, z] = at(S, S.s0 + (k + 0.5) * STEP.d); if (!ground.onStairs(x, z)) return false; } return true; }; // every tread above the ground
  const cabin = flights.find((S) => !S.owner.tplId && open(S)), bld = flights.find((S) => S.owner.tplId && S.n >= 2 && open(S));
  for (const [name, S] of [['cabin', cabin], ['building', bld]]) {
    if (!S) { check(false, `steps: a ${name} with steps to walk up`); continue; }
    const r = walkUp(S);
    check(Math.abs(r.up) < 0.02 && r.feet <= STEP.h + 0.01 && r.eye < 0.09 && r.treads >= S.n && r.slow > 0 && r.slow < 4.6, `steps: walking up a ${name}'s ${S.n} steps, the feet rise a tread at a time, the eyes glide up (at most ${r.eye} m a frame), each tread is a footstep, a little slower (${JSON.stringify(r)})`);
  }
}
// inside: floor height, roof check
const inP = H.doorPoint('in', 2);
hp2.spawn(inP.x, inP.z, 0);
for (let i = 0; i < 30; i++) hp2.update(1 / 60, { mx: 0, mz: 0 });
check(Math.abs(hp2.pos.y - H.floorY) < 0.05 && houses.houseOf(hp2.pos.x, hp2.pos.z) === H, `stands on the cabin floor inside (y ${hp2.pos.y.toFixed(2)} vs ${H.floorY.toFixed(2)})`);
// walls block: walk from inside toward the back wall and through it
const back = H.toWorld(0, -6);
walkTo(hp2, back[0], back[1], 4);
check(houses.houseOf(hp2.pos.x, hp2.pos.z) === H, 'back wall stops the player');
// closed door blocks, open door lets through
const outP = H.doorPoint('out', 3);
hp2.spawn(inP.x, inP.z, 0); H.open = false;
walkTo(hp2, outP.x, outP.z, 4);
check(houses.houseOf(hp2.pos.x, hp2.pos.z) === H, 'closed door keeps the player in');
H.open = true;
for (let i = 0; i < 60; i++) houses.update(1 / 60, hp2.pos);
walkTo(hp2, outP.x, outP.z, 4);
check(!houses.houseOf(hp2.pos.x, hp2.pos.z) && Math.hypot(hp2.pos.x - outP.x, hp2.pos.z - outP.z) < 1.2, 'open door lets the player walk out');
walkTo(hp2, inP.x, inP.z, 5);
check(houses.houseOf(hp2.pos.x, hp2.pos.z) === H, 'and walk back in');
// doorNear + doorwayClear
check(houses.doorNear(H.doorPoint('in', 0.6)) === H || houses.doorNear({ ...H.doorPoint('in', 0.6), y: H.floorY }) === H, 'door is in reach from just inside');
const dc = H.doorCenter();
check(!houses.doorwayClear(H, [{ x: dc.x, z: dc.z }]) && houses.doorwayClear(H, [hp2.pos]), 'door cannot close on someone in the doorway');
// bullets: wall blocks a ray from outside to inside
const side = H.toWorld(-8, 0), inC = H.toWorld(0, 0);
const o = new THREE.Vector3(side[0], H.floorY + 1.2, side[1]), d = new THREE.Vector3(inC[0] - side[0], 0, inC[1] - side[1]).normalize();
check(houses.rayHit(o, d, 0, 30) > 0, `walls stop bullets (hit at ${houses.rayHit(o, d, 0, 30).toFixed(2)} m)`);
check(houses.segBlocked({ x: side[0], z: side[1] }, { x: inC[0], z: inC[1] }), 'zombies cannot bite through walls');
// zombies: an unlocked closed door gets pushed open; a locked one gets bashed until it breaks
houses.reset();
const pin = new Player(scene, ground, houses); pin.spawn(inC[0], inC[1], 0);
const zs = [new Zombie('walker', scene)]; zs[0].place(outP.x, outP.z, ground); zs[0].rise = 0;
let opened = 0, bitesIn = 0;
for (let i = 0; i < 60 * 20 && !opened; i++) { pin.update(1 / 60, { mx: 0, mz: 0 }); houses.update(1 / 60, pin.pos); zs[0].update(1 / 60, pin, zs, ground, () => bitesIn++, houses, (h, br, k) => { if (k === 'open') opened++; }); }
check(opened > 0 && H.open, `a zombie pushes an unlocked door open (${opened})`);
for (let i = 0; i < 60 * 15; i++) { pin.update(1 / 60, { mx: 0, mz: 0 }); houses.update(1 / 60, pin.pos); zs[0].update(1 / 60, pin, zs, ground, () => bitesIn++, houses, () => {}); }
check(bitesIn > 0, `then walks in and bites (${bitesIn})`);
zs[0].dispose();
houses.reset(); H.locked = true;
const zl = []; for (let i = 0; i < 3; i++) { const z = new Zombie('walker', scene); z.place(outP.x + (i - 1) * 1.1, outP.z, ground); z.rise = 0; zl.push(z); }
let hits2 = 0, broke = 0, early = -1, bitesL = 0;
for (let i = 0; i < 60 * 90 && !broke; i++) {
  pin.update(1 / 60, { mx: 0, mz: 0 }); houses.update(1 / 60, pin.pos);
  for (const z of zl) z.update(1 / 60, pin, zl, ground, () => bitesL++, houses, (h, br, k) => { if (k === 'hit') hits2++; if (br) broke = i / 60; });
  if (i === 60 * 5) early = zl.filter((z) => H.inside(z.pos.x, z.pos.z)).length;
}
check(early === 0 && bitesL === 0 && hits2 > 0, `locked door holds them outside for a while (${hits2} hits, 0 inside at 5 s)`);
check(broke > 0 && H.broken, `they break the locked door eventually (${broke.toFixed(1)} s)`);
let rep = false; for (let i = 0; i < 60 * 3 && !rep; i++) rep = H.repairStep(1 / 60);
check(rep && !H.broken && H.hp === H.maxHp, 'holding E repairs a broken door');
for (const z of zl) z.dispose();
houses.reset();
// spawns avoid houses
let inHouse = 0; for (let i = 0; i < 200; i++) { const s = findSpawn(ground, pin, camDir, 5, 60, houses); if (s && houses.blocks(s.x, s.z, 0)) inHouse++; }
check(inHouse === 0, 'zombies never spawn inside a cabin');

// ---------------------------------------------------------------- avatar + shop
let built = 0, bad = 0;
for (const k of Object.keys(AVATAR)) {
  const spec = AVATAR[k], vals = spec.colors ? spec.colors.map((_, i) => i) : spec.options.map((o) => o.id);
  for (const v of vals) { try { const r = buildSurvivorRig({ ...DEFAULT_AVATAR, [k]: v }); if (!r.root || !r.hand) bad++; disposeRig(r); built++; } catch (e) { bad++; console.log(`  ${k}=${v}: ${e.message}`); } }
}
for (let i = 0; i < 40; i++) { try { disposeRig(buildSurvivorRig(cleanAvatar(randomAvatar()))); built++; } catch (e) { bad++; console.log(`  random: ${e.message}`); } }
check(bad === 0, `every avatar option and 40 random avatars build (${built})`);
check(JSON.stringify(cleanAvatar({ skin: 99, hat: 'crown' })) === JSON.stringify(cleanAvatar({})), 'bad saved avatar values fall back to defaults');
const sv = {}; initShop(sv);
check(sv.coins === 0 && !owns(sv, 'hat', OUTFITS.find((o) => o.slot === 'hat').value), 'new save: no coins, outfits locked');
check(!buyUpgrade(sv, 'dmg').ok && !(sv.upg.dmg > 0), 'cannot buy without coins');
sv.coins = 100000;
for (const u of UPGRADES) while (buyUpgrade(sv, u.id).ok);
const m = mods(sv);
check(UPGRADES.every((u) => sv.upg[u.id] === u.max) && m.dmgMul > 1 && m.magAdd > 0 && m.reloadMul < 1 && m.hpAdd > 0 && m.speedMul > 1 && m.doorMul > 1, `upgrades max out and change stats (${JSON.stringify(m)})`);
const spent = 100000 - sv.coins, expect = UPGRADES.reduce((a, u) => { let c = 0; for (let l = 0; l < u.max; l++) c += upgradeCost(u, l); return a + c; }, 0);
check(spent === expect, `coins spent match the price list (${spent})`);
const o1 = OUTFITS[0]; check(buyOutfit(sv, o1.id).ok && owns(sv, o1.slot, o1.value) && !buyOutfit(sv, o1.id).ok, 'outfit bought once, then owned');
const w = new Weapon('pistol', m); check(w.G.mag > 12 && w.G.dmg > 34 && w.G.reload < 1.1 && w.ammo === w.G.mag, `upgraded pistol (${w.G.mag} rounds, ${w.G.dmg.toFixed(0)} dmg, ${w.G.reload.toFixed(2)} s reload)`);

// ---------------------------------------------------------------- player character (model, outfits, animation)
{
  const oldSave = cleanAvatar({ build: 'broad', skin: 1, hair: 'short', hairColor: 1, face: 'stubble', top: 'jacket', topColor: 0, pants: 'jeans', pantsColor: 0, shoes: 0, hat: 'cap', extra: 'backpack' });
  check(oldSave.top === 'jacket' && oldSave.hat === 'cap' && oldSave.pack === 'daypack' && oldSave.extra === 'none' && oldSave.vest === 'chestrig', 'old saves keep their look; the old backpack becomes the day pack');
  const ids = new Set(OUTFITS.map((o) => o.id));
  check(ids.size === OUTFITS.length && OUTFITS.every((o) => AVATAR[o.slot] && AVATAR[o.slot].options.some((x) => x.id === o.value) && (o.missions > 0 ? o.price === 0 : o.price > 0)), `every outfit in the shop is a real avatar option (bought, or earned by missions) (${OUTFITS.length} pieces)`);
  const fresh = {}; initShop(fresh);
  check(Object.keys(DEFAULT_AVATAR).every((k) => owns(fresh, k, DEFAULT_AVATAR[k])), 'the starting survivor look is free');
  const { PRESETS } = await import('../src/survivorModel.js');
  check(PRESETS.length >= 6 && PRESETS.every((p) => { const c = cleanAvatar({ ...DEFAULT_AVATAR, ...p.look }); return Object.keys(p.look).every((k) => c[k] === p.look[k]); }), `ready-made outfits use real options (${PRESETS.map((p) => p.id).join(', ')})`);
  const ra = buildSurvivorRig(DEFAULT_AVATAR), rb = buildSurvivorRig(DEFAULT_AVATAR);
  check(ra.meshes.length === rb.meshes.length && ra.meshes.every((x, i) => x.geometry === rb.meshes[i].geometry) && ra.meshes.length <= 14, `rigs of one look share cached geometry (${ra.meshes.length} meshes, one material)`);

  // the realistic survivor: a triangle budget, the new slots on old saves, eyes that blink, first-person hands
  {
    const { TRI_BUDGET, triangles, LIDS, outfitColors } = await import('../src/survivorModel.js');
    const { BLINK } = await import('../src/player.js');
    const heavy = { ...DEFAULT_AVATAR, hair: 'long', face: 'beard', hat: 'helmet', extra: 'goggles', top: 'jacket', pack: 'rucksack', vest: 'plate', camo: 'woodland' };
    let most = Math.max(triangles(DEFAULT_AVATAR), triangles(heavy)), mostOpt = '';
    for (const k of Object.keys(AVATAR)) for (const o of AVATAR[k].options || []) { const n = triangles({ ...heavy, [k]: o.id }); if (n > most) { most = n; mostOpt = `${k}=${o.id}`; } }
    for (let i = 0; i < 60; i++) most = Math.max(most, triangles(cleanAvatar(randomAvatar())));
    check(most <= TRI_BUDGET && triangles(DEFAULT_AVATAR) > 9000, `a survivor stays within ${TRI_BUDGET} triangles (default ${triangles(DEFAULT_AVATAR)}, most ${most}${mostOpt ? ` with ${mostOpt}` : ''})`);
    { // the head has its own cache: new clothes reuse it, a new face or hat builds another
      const h0 = buildSurvivorRig({ ...DEFAULT_AVATAR, topColor: 3, pantsColor: 4, shoes: 2 }), h1 = buildSurvivorRig({ ...DEFAULT_AVATAR, topColor: 5, pantsColor: 1, shoes: 4, camo: 'desert' }), h2 = buildSurvivorRig({ ...DEFAULT_AVATAR, topColor: 5, hat: 'cap' }), h3 = buildSurvivorRig({ ...DEFAULT_AVATAR, topColor: 6, hat: 'cap' });
      check(h0.meshes[6].geometry === h1.meshes[6].geometry && h0.meshes[5].geometry !== h1.meshes[5].geometry && h2.meshes[6].geometry !== h0.meshes[6].geometry && h2.meshes[6].geometry !== h3.meshes[6].geometry, 'a new top, trousers, boots or camo reuse the head; a hat, or a cap in a new colour, builds its own');
      let freed = 0; const g6 = h0.meshes[6].geometry; g6.addEventListener('dispose', () => freed++);
      for (let i = 0; i < 50; i++) buildSurvivorRig({ ...DEFAULT_AVATAR, topColor: i % 13, pantsColor: (i * 7) % 9, shoes: i % 6, vestColor: i % 5 });
      const still = buildSurvivorRig({ ...DEFAULT_AVATAR, topColor: 3, pantsColor: 4, shoes: 2 });
      check(freed === 0 && still.meshes[6].geometry === g6, 'a head still in use is never freed while the looks around it come and go (50 outfits)');
    }
    check(oldSave.frame === 'a' && oldSave.faceShape === 'oval' && oldSave.eyeColor === DEFAULT_AVATAR.eyeColor && JSON.stringify(cleanAvatar({ ...DEFAULT_AVATAR, frame: 'c', faceShape: 'egg', eyeColor: 40 })) === JSON.stringify(cleanAvatar(DEFAULT_AVATAR)), 'old saves get body type A, an oval face and the default eyes; bad values fall back');
    const fa = buildSurvivorRig({ ...DEFAULT_AVATAR, frame: 'a' }), fb = buildSurvivorRig({ ...DEFAULT_AVATAR, frame: 'b' }), shapes = new Set(AVATAR.faceShape.options.map((o) => buildSurvivorRig({ ...DEFAULT_AVATAR, faceShape: o.id }).meshes[6].geometry.uuid));
    check(fa.meshes[5].geometry !== fb.meshes[5].geometry && fa.wk !== fb.wk && shapes.size === AVATAR.faceShape.options.length, `body types and the ${shapes.size} face shapes each build their own geometry`);
    check(ra.lids && ra.eyes && ra.lids.parent === ra.head && ra.eyes.parent === ra.head && Math.abs(ra.lids.rotation.x - LIDS.open) < 1e-9, 'the rig has eyes and eyelids on the head, open at the start');
    const PB = new Player(new THREE.Scene(), { height: () => 0, wading: () => false, walkable: () => true, ray: () => -1 }, null, DEFAULT_AVATAR); PB.spawn(0, 0, 0);
    let lo = 9, hi = -9, moved = 0; const inp = { mx: 0, mz: 0 };
    for (let i = 0; i < 600; i++) { PB.update(1 / 60, inp); lo = Math.min(lo, PB.rig.lids.rotation.x); hi = Math.max(hi, PB.rig.lids.rotation.x); moved = Math.max(moved, PB.rig.eyes.position.length()); }
    const blinks = lo <= LIDS.open + 1e-6 && hi > LIDS.open + 0.9 * (LIDS.shut - LIDS.open);
    let glance = 0; for (let i = 0; i < 900; i++) { PB.eyesStep(1 / 60, {}, false); glance = Math.max(glance, PB.rig.eyes.position.length()); }
    PB.deathT = 1; PB.eyesStep(1 / 60, null, true);
    check(blinks && moved < 1e-9 && glance > 0 && glance <= BLINK.glance * 1.2 && Math.abs(PB.rig.lids.rotation.x - LIDS.shut) < 1e-9, `the survivor blinks in play (lids ${lo.toFixed(2)} to ${hi.toFixed(2)}), glances only on the main page (${(glance * 1000).toFixed(2)} mm) and shuts the eyes when dead`);
    const ct = outfitColors({ ...DEFAULT_AVATAR, gloves: 'tactical' }), cf = outfitColors({ ...DEFAULT_AVATAR, gloves: 'fingerless' }), cn = outfitColors({ ...DEFAULT_AVATAR, gloves: 'none' });
    check(ct.tips === ct.glove && cf.tips === cf.skin && cf.glove !== cf.skin && cn.glove === cn.skin && cn.tips === cn.skin, 'fingertips are bare under fingerless gloves and none, covered by tactical gloves');
    const hv = new ViewModel(), hm = hv.model('pistol'); let hands = 0, handTris = 0;
    const handGroups = hm.M.root.children.filter((g) => g.isGroup && g.children.length === 3 && g.children.every((m) => m.isMesh && m.material.vertexColors));
    for (const g of handGroups) for (const o of g.children) { hands++; handTris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; }
    hv.setOutfit({ ...DEFAULT_AVATAR, gloves: 'tactical' }); const tg = handGroups.map((g) => g.children.map((m) => m.material.color.getHex()));
    check(hands === 6 && handTris < 9000 && tg.length === 2 && tg.every((c) => c[0] === c[1] && c[0] === 0x2a2a28), `first-person hands: glove, fingertips and sleeve for each hand (${hands} meshes, ${handTris} triangles), coloured by the outfit`);
  }

  // the animation layer never changes movement: same inputs, same path as the movement code alone
  const hills = { height: (x, z) => Math.sin(x * 0.3) * 0.6 + Math.cos(z * 0.21) * 0.4, wading: (x) => x > 30, walkable: (x, z) => Math.abs(z) < 60, ray: () => -1 };
  const PL = new Player(new THREE.Scene(), hills, null, DEFAULT_AVATAR); PL.spawn(0, 0, 0.4);
  const ref = { pos: PL.pos.clone(), vel: new THREE.Vector3(), yaw: 0.4, onGround: true, speedMul: 1 };
  const refStep = (S, dt, inp, G) => { // copied from the movement code before the character upgrade
    const fx = Math.sin(S.yaw), fz = Math.cos(S.yaw), rx = -fz, rz = fx;
    let mx = inp.mx, mz = inp.mz; const ml = Math.hypot(mx, mz); if (ml > 1) { mx /= ml; mz /= ml; }
    const wading = G.wading(S.pos.x, S.pos.z);
    const speed = (inp.sprint && mz > 0.2 && !wading ? 8.2 : 5.2) * (wading ? 0.55 : 1) * S.speedMul;
    const wx = (fx * mz + rx * mx) * speed, wz = (fz * mz + rz * mx) * speed, k = S.onGround ? 14 : 3;
    S.vel.x += (wx - S.vel.x) * Math.min(1, k * dt); S.vel.z += (wz - S.vel.z) * Math.min(1, k * dt);
    const nx = S.pos.x + S.vel.x * dt; if (G.walkable(nx, S.pos.z)) S.pos.x = nx; else S.vel.x = 0;
    const nz = S.pos.z + S.vel.z * dt; if (G.walkable(S.pos.x, nz)) S.pos.z = nz; else S.vel.z = 0;
    if (inp.jump && S.onGround) { S.vel.y = 7.5; S.onGround = false; }
    S.vel.y -= 22 * dt; S.pos.y += S.vel.y * dt;
    const h = G.height(S.pos.x, S.pos.z);
    if (S.pos.y <= h) { S.pos.y = h; S.vel.y = 0; S.onGround = true; } else if (S.onGround && S.pos.y - h < 0.6 && S.vel.y <= 0) S.pos.y = h; else S.onGround = false;
  };
  let worst = 0;
  for (let i = 0; i < 600; i++) {
    const inp = { mx: i % 200 < 60 ? 1 : i % 200 < 90 ? -0.5 : 0, mz: i % 150 < 100 ? 1 : -1, sprint: i % 300 > 150, jump: i % 97 === 0 };
    PL.aiming = i % 40 < 15; if (i % 50 === 0) PL.recoil = 1;
    PL.update(1 / 60, inp); refStep(ref, 1 / 60, inp, hills);
    worst = Math.max(worst, PL.pos.distanceTo(ref.pos));
  }
  check(worst < 1e-9, `movement is unchanged by the animation layer (600 frames, walk, strafe, sprint, jump, wading; drift ${worst})`);

  // both fists stay on the gun in every hold, for every gun, and through a reload
  const flat = { height: () => 0, wading: () => false, walkable: () => true, ray: () => -1 };
  const P2 = new Player(new THREE.Scene(), flat, null, DEFAULT_AVATAR); P2.spawn(0, 0, 0);
  const gripErr = (left) => {
    P2.rig.root.updateMatrixWorld(true);
    const want = left ? P2.M.root.localToWorld(P2.anim.left.clone().add(new THREE.Vector3(P2.gunId === 'pistol' ? -0.03 : 0, P2.gunId === 'pistol' ? -0.02 : 0, 0))) : P2.M.root.localToWorld(new THREE.Vector3(0, -0.012, 0.005));
    return (left ? P2.rig.handL : P2.rig.hand).getWorldPosition(new THREE.Vector3()).distanceTo(want);
  };
  const report = [];
  let gripBad = 0;
  for (const id of GUN_IDS) {
    P2.setGun(id);
    for (const mode of ['hip', 'aim', 'sprint', 'reload']) {
      const W = new Weapon(id);
      W.ammo = 0; if (mode === 'reload') W.reloadT = W.G.reload * 0.45;
      const wv = { reloading: mode === 'reload', reloadT: W.reloadT, G: W.G, ammo: W.ammo, reserve: 99 };
      P2.spawn(0, 0, 0); P2.aiming = mode === 'aim'; P2.pitch = 0.2;
      for (let i = 0; i < 70; i++) { P2.anim.update(1 / 60, mode === 'reload' ? wv : null); P2.update(1 / 60, { mx: 0, mz: mode === 'sprint' ? 1 : 0, sprint: mode === 'sprint' }); }
      const r = gripErr(false), l = id === 'pistol' && mode === 'sprint' ? 0 : gripErr(true);
      report.push(`${id}/${mode} ${(r * 100).toFixed(1)}/${(l * 100).toFixed(1)}`);
      if (r > 0.02 || l > (mode === 'reload' ? 0.08 : 0.05)) gripBad++;
    }
  }
  check(gripBad === 0, `fists on the gun (cm, firing/support hand): ${report.join(', ')}`);
  P2.setGun('rifle'); for (let i = 0; i < 30; i++) P2.update(1 / 60, { mx: 0, mz: 0 });
  P2.hp = 0; for (let i = 0; i < 90; i++) P2.update(1 / 60, { mx: 0, mz: 0 });
  const fell = P2.deathT > 1.4 && P2.rig.body.rotation.x < -1.3;
  P2.spawn(0, 0, 0); P2.update(1 / 60, { mx: 0, mz: 0 });
  check(fell && P2.deathT === 0 && P2.rig.body.rotation.x > -0.3, 'killed: the survivor falls; a new run stands them up again');
}

// ---------------------------------------------------------------- zombie types (Milestone 2)
let rigs = 0, rigBad = 0;
for (const k of KINDS) for (let v = 0; v < VARIANTS; v++) { try { const r = buildZombieRig(v, TYPES[k].scale, k); if (!r.root || !r.head) rigBad++; rigs++; } catch (e) { rigBad++; console.log(`  ${k} ${v}: ${e.message}`); } }
check(rigBad === 0 && KINDS.every((k) => TYPES[k]), `all ${KINDS.length} zombie types x ${VARIANTS} variants build (${rigs})`);
{ // Settings > Blood off: every look loses its blood (cloth stains, skin wounds, the bloody mouth) in place, the shapes unchanged
  const BL = new THREE.Color(0x5c1414), mouth = (a) => { let n = 0; for (let i = 0; i < a.length; i += 3) if (a[i] > 0 && Math.abs(a[i] / a[i + 1] - BL.r / BL.g) < 0.01 && Math.abs(a[i] / a[i + 2] - BL.r / BL.b) < 0.01) n++; return n; };
  const geo = KINDS.map((k) => buildZombieRig(0, 1, k).mesh.geometry), orig = geo.map((g) => g.attributes.color.array.slice()), pos = geo.map((g) => g.attributes.position.array.slice());
  const stained = geo.filter((g) => g.userData.gore.idx.length > 0).length, mouthOn = geo.reduce((s, g) => s + mouth(g.attributes.color.array), 0);
  setZombieGore(false);
  const off = geo.every((g) => { const U = g.userData.gore, a = g.attributes.color.array; for (let j = 0; j < U.idx.length; j++) for (let t = 0; t < 3; t++) if (a[U.idx[j] * 3 + t] !== U.clean[j * 3 + t]) return false; return !U.on; });
  const mouthOff = geo.reduce((s, g) => s + mouth(g.attributes.color.array), 0), fresh = buildZombieRig(5, 1, 'walker').mesh.geometry, freshOff = !fresh.userData.gore.on;
  setZombieGore(true);
  const back = geo.every((g, i) => g.attributes.color.array.every((v, j) => v === orig[i][j])) && fresh.userData.gore.on, same = geo.every((g, i) => g.attributes.position.array.every((v, j) => v === pos[i][j]));
  check(stained === KINDS.length && mouthOn > 0 && off && mouthOff === 0 && freshOff && back && same, `Blood off repaints every look without blood, in place (all ${stained} types had some; ${mouthOn} mouth vertices go), a look built then comes clean, Blood on brings it all back, and no shape changes`); }
{ // every type (scary-zombies-v2): the flesh material and its surface tags on every look; a triangle budget per type (Graphics
  // low a step lighter); Blood off leaves no red on skin, teeth or claws (cloth may be red; the firefighter's embers glow
  // orange in its burns, so it is left out of that count); gfx low drops the shader's noise and medium brings it back
  const W = []; for (const k of KINDS) for (let v = 0; v < VARIANTS; v++) W.push(buildZombieRig(v, TYPES[k].scale, k));
  const fleshy = W.every((R) => R.skinMats && R.mesh.material[0] === R.skinMats.skin && R.mesh.geometry.attributes.surf?.itemSize === 2);
  const tri = (g) => (g.index ? g.index.count : g.attributes.position.count) / 3, BUDGET = (k) => (k === 'boss' ? 6000 : 5000);
  const over = W.filter((R) => tri(R.mesh.geometry) > BUDGET(R.kind)).map((R) => R.key), maxT = Math.max(...W.map((R) => tri(R.mesh.geometry)));
  const headT = (G) => tri(G.head) + tri(G.jaw) + tri(G.eyes) + tri(G.armL.low); // the parts Graphics low makes coarser
  setZombieDetail('low'); const lowT = headT(buildZombieLook(11, 'runner')); setZombieDetail('medium'); const medT = headT(buildZombieLook(11, 'runner')), plain = true, others = W;
  const redSkin = () => { let n = 0; for (const R of W) { if (R.kind === 'firefighter') continue; const g = R.mesh.geometry, c = g.attributes.color.array, t = g.attributes.surf.array; for (let i = 0; i < c.length / 3; i++) { const r = c[i * 3]; if (r > 0.12 && r > c[i * 3 + 1] * 1.8 && r > c[i * 3 + 2] * 1.8 && t[i * 2] > 0.5) n++; } } return n; };
  const redOn = redSkin(); setZombieGore(false); const redOff = redSkin(); setZombieGore(true);
  const M = W[0].skinMats.skin; setFleshQuality('low'); const low = 'FLESH_LOW' in M.defines; setFleshQuality('medium'); const med = !('FLESH_LOW' in M.defines);
  check(fleshy && plain && !over.length && lowT < medT * 0.85 && redOn > 0 && redOff === 0 && low && med, `every type wears the flesh material with surface tags (${others.length} looks); the heaviest look ${maxT} triangles (budget 5000, the boss 6000${over.length ? '; over: ' + over.join(' ') : ''}); Graphics low builds the head, jaw, eyes and hands lighter (${lowT} triangles against ${medT}); Blood off clears ${redOn} red skin, tooth and claw vertices to 0; gfx low drops the skin's noise`); }
// ---------------------------------------------------------------- the world's materials: physically based on Graphics Medium and High, Lambert on Low
{
  makeMaterials('medium');
  const std = MAT.v.isMeshStandardMaterial && MAT.ground.isMeshStandardMaterial && 'WORLD_WET' in MAT.ground.defines && !('WORLD_WET' in (MAT.v.defines || {}));
  const box = (hex) => part(new THREE.BoxGeometry(1, 1, 1), hex);
  const g = merge([box(0x26323a), box(0x8a5a36), box(0x6f7378)]), pb = g.attributes.pbr, n = g.attributes.position.count / 3;
  const glass = !!pb && pb.getX(0) < 0.1 && pb.getY(0) === 0, wood = !!pb && pb.getX(n) === 0 && pb.getY(n) === 0, metal = !!pb && pb.getY(2 * n) > 0.7; // (0x8a5a36 is cabin logs as well as rust: it stays wood)
  for (let i = 0; i < 60 * 30; i++) setWorldWet(1, 1 / 30); const soaked = worldWet();
  for (let i = 0; i < 30 * 30; i++) setWorldWet(0, 1 / 30); const drying = worldWet();
  makeMaterials('low');
  const lambert = MAT.v.isMeshLambertMaterial && MAT.ground === MAT.v && !merge([box(0x26323a)]).attributes.pbr;
  check(std && glass && wood && metal && soaked > 0.9 && drying < soaked && drying > 0.3 && lambert, `the world's materials: Medium is physically based (glass roughness ${pb ? pb.getX(0).toFixed(2) : '-'}, metal metalness ${pb ? pb.getY(2 * n).toFixed(2) : '-'}, logs rough); a minute of storm soaks the ground (${soaked.toFixed(2)}), half a minute dry leaves it damp (${drying.toFixed(2)}); Low stays Lambert with no extra attribute`);
}

// ---------------------------------------------------------------- planar reflections (Graphics High): which water is mirrored, and when none is
{
  const cam = (x, y, z, tx, ty, tz) => { const c = new THREE.PerspectiveCamera(75, 16 / 9, 0.1, 2600); c.position.set(x, y, z); c.lookAt(tx, ty, tz); c.updateMatrixWorld(); return c; };
  const shore = cam(LAKE_W.x + 62, 0.2, LAKE_W.z, LAKE_W.x, -1.5, LAKE_W.z), away = cam(LAKE_W.x + 62, 0.2, LAKE_W.z, LAKE_W.x + 200, 0, LAKE_W.z);
  const lake = mirrorBody(shore.position, shore), behind = mirrorBody(away.position, away), far = mirrorBody(new THREE.Vector3(300, 5, -300), null);
  const under = mirrorBody(new THREE.Vector3(LAKE_W.x, LAKE_W.y - 1, LAKE_W.z), null), sea = mirrorBody(new THREE.Vector3(250, 1, 630), null);
  check(lake && lake.y === LAKE_W.y && !behind && !far && !under && sea && sea.y < 0 && sea !== lake, 'planar reflections: the lake is mirrored from its shore when in view, not with it behind the player, not from far inland or under water; the beach mirrors the sea');
}
// rim light: a cool moonlight edge at night, a faint warm one by day, dimmer under cloud; the survivor, the hands and
// the guns take it (the clone the player makes for grime too) and Graphics Low turns it off for them (the zombies keep theirs)
{
  const c = new THREE.PerspectiveCamera(); c.updateMatrixWorld(); c.matrixWorldInverse.copy(c.matrixWorld).invert();
  setRimLight(0, 0, c); const day = RIM_U.rimColor.value.clone(); setRimLight(1, 0, c); const night = RIM_U.rimColor.value.clone();
  setRimLight(1, 1, c); const cloud = RIM_U.rimColor.value.clone(); setRimLight(0.5, 0, c); const dusk = RIM_U.rimColor.value.clone();
  const lum = (x) => x.r + x.g + x.b, m = addRim(new THREE.MeshStandardMaterial(), 0.8), key = m.customProgramCacheKey();
  const s = { uniforms: {}, vertexShader: '', fragmentShader: '#include <common>\n#include <lights_fragment_end>' }; m.onBeforeCompile(s);
  const again = addRim(m, 0.8) === m && m.customProgramCacheKey() === key, M = gunMaterials();
  setRimQuality('low'); const low = RIM_U.rimOn.value; setRimQuality('medium'); const med = RIM_U.rimOn.value;
  check(night.b > night.r && lum(night) > lum(day) * 2 && dusk.r > dusk.b && lum(cloud) < lum(night) && Math.abs(RIM_U.rimUp.value.y - 1) < 1e-6 &&
    /rimLight\(normal, vViewPosition, 0\.800\)/.test(s.fragmentShader) && s.uniforms.rimColor === RIM_U.rimColor && key.includes('rim0.800') && again &&
    M.metal.customProgramCacheKey().includes('rim') && !M.glass.customProgramCacheKey().includes('rim') && low === 0 && med === 1,
  'rim light: moonlight blue at night, warm at dusk, dimmer under cloud, in the shader once, on the gun metal but not the glass, off on Low');
}

// an open field near camp, no houses
const field = (fn) => { const p = new Player(scene, ground); p.spawn(CAMP.x, CAMP.z, 0); return fn(p); };
const approach = (type, secs = 4, start = 30) => field((p) => {
  const z = new Zombie(type, scene); z.place(CAMP.x + start, CAMP.z, ground); z.rise = 0; z.speedMul = 1;
  const d0 = z.pos.distanceTo(p.pos); const ev = { n: {} }; const e = new Proxy({}, { get: (_, k) => (...a) => { ev.n[k] = (ev.n[k] || 0) + 1; ev.last = a; } });
  let bites = 0, vmax = 0;
  for (let i = 0; i < secs * 60; i++) { p.update(dt, { mx: 0, mz: 0 }); z.update(dt, p, [z], ground, () => bites++, null, null, e); vmax = Math.max(vmax, Math.hypot(z.vel.x, z.vel.z)); if (z.dead) break; }
  const out = { moved: d0 - z.pos.distanceTo(p.pos), dist: z.pos.distanceTo(p.pos), ev: ev.n, bites, z, p, vmax };
  z.dispose(); return out;
});
const wk = approach('walker', 3), rn = approach('runner', 3);
check(rn.moved > wk.moved * 1.8, `runners close in much faster than walkers (${rn.moved.toFixed(1)} m vs ${wk.moved.toFixed(1)} m in 3 s)`);
const br = approach('brute', 6, 15), bw = approach('walker', 6, 15);
check((br.ev.roar || 0) >= 1 && br.vmax > 2.5 * TYPES.brute.speed * 0.85 && br.vmax > bw.vmax * 1.8, `brutes roar and charge (${br.ev.roar || 0} roar, top speed ${br.vmax.toFixed(1)} m/s vs a walker's ${bw.vmax.toFixed(1)})`);
const bz = new Zombie('brute', scene); let shotsToKill = 0; while (bz.alive && shotsToKill < 50) { bz.damage(34, new THREE.Vector3(1, 0, 0)); shotsToKill++; } bz.dispose();
check(shotsToKill >= 12, `a brute takes many body shots (${shotsToKill})`);
const sp = approach('spitter', 18);
check(sp.dist > 6 && sp.dist < 18 && (sp.ev.spit || 0) >= 2, `spitters hold at range and spit (${sp.dist.toFixed(1)} m, ${sp.ev.spit || 0} spits)`);
const bl = approach('bloater', 30);
check((bl.ev.explode || 0) === 1 && bl.z.exploded && bl.dist < 3, `bloaters walk up, swell and explode (${bl.ev.explode || 0}, at ${bl.dist.toFixed(1)} m)`);
{ // a shot bloater still bursts
  const z = new Zombie('bloater', scene); z.place(CAMP.x + 20, CAMP.z, ground); z.rise = 0; let booms = 0;
  z.damage(1000, new THREE.Vector3(1, 0, 0)); for (let i = 0; i < 30; i++) z.update(dt, player, [z], ground, () => {}, null, null, { explode: () => booms++ });
  check(booms === 1 && z.dead, 'a bloater shot dead bursts too'); z.dispose();
}
{ // acid: a glob lobbed at a standing player hits; the puddle burns
  const acid = new Acid(scene); const p = new Player(scene, ground); p.spawn(CAMP.x, CAMP.z, 0);
  let direct = 0, burn = 0; const from = new THREE.Vector3(CAMP.x + 12, ground.height(CAMP.x + 12, CAMP.z) + 1.6, CAMP.z);
  for (let k = 0; k < 10; k++) { acid.launch(from.clone(), p, 12); for (let i = 0; i < 120; i++) acid.update(dt, p, ground, null, fx, (d, b) => { if (b) burn += d; else direct++; }); }
  check(direct >= 6, `spitter acid hits a standing player (${direct}/10)`);
  // aim at the ground where the player stands, step away while it flies, then step into the puddle
  const spot = { pos: p.pos.clone().add(new THREE.Vector3(0, -1, 0)), vel: new THREE.Vector3() }, home2 = p.pos.clone();
  acid.launch(from.clone(), spot, 12); p.pos.x += 10;
  for (let i = 0; i < 120; i++) acid.update(dt, p, ground, null, fx, () => {});
  const pud = acid.puddles[0];
  if (pud) { p.pos.set(pud.m.position.x, pud.m.position.y, pud.m.position.z); for (let i = 0; i < 120; i++) acid.update(dt, p, ground, null, fx, (d, b) => { if (b) burn += d; }); }
  p.pos.copy(home2);
  check(burn > 3, `acid puddles burn (${burn.toFixed(1)} damage)`);
  acid.clear();
}
ZOMBIE_MODS.speed = 1.15; const wn = approach('walker', 3); ZOMBIE_MODS.speed = 1;
check(wn.moved > wk.moved * 1.08, `zombies are faster at night (${wn.moved.toFixed(1)} vs ${wk.moved.toFixed(1)} m)`);

// ---------------------------------------------------------------- wave table
const W = []; for (let n = 1; n <= 30; n++) W.push(waveSpec(n));
check(W[0].queue.every((t) => t === 'walker'), 'wave 1 is all walkers');
check(Object.entries(INTRO).every(([n, t]) => W[n - 1].queue.includes(t) && W.slice(0, n - 1).every((w) => !w.queue.includes(t))), 'each type first appears in its intro wave');
check(W.filter((w) => w.night).map((w) => w.n).slice(0, 4).join() === '3,6,9,12', 'every 3rd wave is a night');
check(W[14].horde && W[14].queue.length > W[13].queue.length * 1.2, `wave 15 is a horde (${W[14].queue.length} vs ${W[13].queue.length})`);
check(W[9].boss && W[9].queue.filter((t) => t === 'boss').length === 1 && W[19].boss && !W[10].queue.includes('boss'), 'waves 10, 20, ... have one boss each');
check(W.every((w, i) => i === 0 || w.boss || W[i - 1].boss || w.queue.length >= W[i - 1].queue.length * 0.7) && W[28].queue.length > 90 && W[28].hpMul > 2, `waves keep growing (wave 29: ${W[28].queue.length} zombies, hp x${W[28].hpMul.toFixed(2)})`);
check(W[4].queue.filter((t) => t === 'brute').length === 1 && W[14].queue.filter((t) => t === 'brute').length >= 3, 'brutes from wave 5, more later');
{ // endless: no last wave, and every wave is at least as hard as the one before (RAMP in waves.js)
  const E = []; for (let n = 1; n <= 150; n++) E.push(waveSpec(n, rng(n)));
  const bossCount = (w) => w.queue.filter((t) => TYPES[t] && TYPES[t].boss).length;
  check(E.every((w) => w.queue.length > 0) && E.every((w) => w.boss === (w.n % 10 === 0)) && E.filter((w) => w.boss).every((w) => bossCount(w) === (w.n >= RAMP.twinBoss ? 2 : 1)), 'endless: waves go on past 150, a boss every 10th wave, from wave 30 both bosses');
  const t30 = E[29].queue, i1 = t30.indexOf(E[29].bosses[0]), i2 = t30.lastIndexOf(E[29].bosses[1]);
  check(E[29].bosses.includes('boss') && E[29].bosses.includes('howler') && bossesFor(40).join() === 'howler,boss' && bossesFor(20).join() === 'howler' && i2 > i1 + 2, `endless: the twin boss waves bring the Abomination and the Howler, the second some way after the first (at ${i1} and ${i2} of ${t30.length})`);
  check(E[9].dmgMul === 1 && E[9].speedMul === 1 && Math.abs(E[29].dmgMul - 1.4) < 1e-9 && Math.abs(E[59].dmgMul - 2) < 1e-9 && E.every((w) => w.speedMul <= 1 + RAMP.speedMax + 1e-9), `endless: past wave 10 zombies hit 2% harder each wave (wave 30 x${E[29].dmgMul.toFixed(2)}, 60 x${E[59].dmgMul.toFixed(2)}) and move faster, at most +${RAMP.speedMax * 100}%`);
  check(E.every((w, i) => i === 0 || (w.dmgMul >= E[i - 1].dmgMul && w.speedMul >= E[i - 1].speedMul && w.hpMul >= E[i - 1].hpMul)), 'endless: no wave hits softer, moves slower or has weaker zombies than the one before');
  check(E.slice(0, 120).every((w, i) => E[i + 30].queue.length > w.queue.length && E[i + 30].hpMul > w.hpMul), 'endless: every wave is bigger and tougher than the same kind of wave 30 waves before (night, horde and boss line up)');
}

// ---------------------------------------------------------------- upgrade cards
const st = newRunStats();
const d3 = drawCards(st, { hurt: 0 });
check(d3.length === 3 && new Set(d3.map((c) => c.id)).size === 3 && !d3.some((c) => c.id === 'heal'), 'three different cards; no First Aid at full health');
let saw = { epic: 0, heal: 0 }; for (let i = 0; i < 400; i++) for (const c of drawCards(newRunStats(), { hurt: 0.6 })) { if (c.rarity === 'epic') saw.epic++; if (c.id === 'heal') saw.heal++; }
check(saw.epic > 20 && saw.epic < 300 && saw.heal > 20, `rarity weights work (${saw.epic} epic, ${saw.heal} First Aid in 400 draws)`);
const ctx2 = { healed: 0, heal(n) { this.healed += n; }, healFull() { this.healed = 1e9; }, doors() {} };
for (let i = 0; i < 40; i++) { const d = drawCards(st, { hurt: 0 }); if (d.length) applyCard(st, d[0], ctx2); }
check(CARDS.every((c) => (st.picks[c.id] || 0) <= c.max), 'cards never go past their max');
const pm = newRunStats(); applyCard(pm, CARDS.find((c) => c.id === 'pierce'), ctx2);
const gun = new Weapon('pistol', { pierce: pm.pierce }); gun.G = { ...gun.G, spread: 0 };
{ // two zombies in a line: a piercing round hits both
  const p = new Player(scene, ground); p.spawn(CAMP.x, CAMP.z, 0); p.placeCamera(cam); cam.updateMatrixWorld();
  const f = cam.getWorldDirection(new THREE.Vector3()); const zs = [];
  for (const d of [10, 13]) { const z = new Zombie('walker', scene); z.place(cam.position.x + f.x * d, cam.position.z + f.z * d, ground); z.rise = 0; zs.push(z); }
  aimAt(p, cam, zs[0].center(new THREE.Vector3())); p.placeCamera(cam); cam.updateMatrixWorld();
  const r = gun.fire({ cam, ground, zombies: zs, muzzle: new THREE.Vector3(), fx, sfx });
  check(r && r.length === 2 && r[1].dmg < r[0].dmg, `piercing rounds hit two zombies in a line (${r ? r.length : 0})`);
  for (const z of zs) z.dispose();
}
const rs = newRunStats(); applyCard(rs, CARDS.find((c) => c.id === 'rate'), ctx2); applyCard(rs, CARDS.find((c) => c.id === 'head'), ctx2);
const g2 = new Weapon('pistol', { rateMul: rs.rateMul, headAdd: rs.headAdd });
check(g2.G.rate < 0.2 && g2.G.head === 2.5, `cards change the gun (rate ${g2.G.rate.toFixed(3)} s, headshot x${g2.G.head})`);

// ---------------------------------------------------------------- guns (Milestone 3)
check(Object.keys(GUNS).every((id) => { const g = buildGun(id); return g.userData.muzzle; }), 'every gun has a model with a muzzle');
// detailed models: cached geometry, moving parts, and animations that only read the weapon
check(Object.keys(GUNS).every((id) => GUN_IDS.includes(id)), 'every gun id has a detailed model');
{
  const a = buildGunModel('smg'), b = buildGunModel('smg'); let same = true;
  a.root.traverse((o) => { if (o.isMesh && !b.root.children.concat(...b.root.children.map((c) => c.children)).some((m) => m.geometry === o.geometry)) same = false; });
  check(same, 'a second model of a gun reuses the cached geometry');
  const need = { pistol: ['slide', 'mag'], shotgun: ['pump', 'shell'], smg: ['mag', 'bolt'], rifle: ['mag', 'bolt'] };
  check(Object.entries(need).every(([id, parts]) => { const M = buildGunModel(id); return parts.every((k) => M.parts[k]) && M.anchors.muzzle && M.anchors.eject && M.anchors.sight && M.anchors.support; }), 'every gun has its moving parts and anchors (slide, pump, mag, bolt, sights)');
}
{
  let ok = true, ejected = 0;
  for (const id of Object.keys(GUNS)) {
    const w = new Weapon(id), before = JSON.stringify(w.G), A = new GunAnimator(buildGunModel(id)); A.onEject = () => ejected++;
    A.fire(w.ammo); for (let i = 0; i < 30; i++) A.update(1 / 60, w);
    w.ammo = 0; w.startReload(null); let moved = false;
    while (w.reloading) { w.update(1 / 60); A.update(1 / 60, w); const m = A.M.parts.mag || A.M.parts.pump; if (m && m.position.distanceTo(A.rest.mag || A.rest.pump) > 0.01) moved = true; }
    A.update(0.5, w);
    const back = ['slide', 'pump', 'mag', 'bolt'].every((k) => !A.M.parts[k] || A.M.parts[k].position.distanceTo(A.rest[k]) < 1e-6);
    if (!moved || !back || JSON.stringify(w.G) !== before || w.ammo !== w.G.mag) ok = false;
  }
  check(ok && ejected === 4, `fire and reload animations play and settle back, the gun's numbers untouched (${ejected} casings)`);
  const vm = new ViewModel(); vm.setGun('pistol', true); const w = new Weapon('pistol');
  for (const id of ['pistol', 'shotgun', 'smg', 'rifle']) { vm.setGun(id); for (let i = 0; i < 40; i++) vm.update(1 / 60, { w, aiming: false, speed: 5, onGround: true, walkT: i * 0.1 }); }
  vm.update(1 / 60, { w, aiming: true, speed: 0, onGround: true }); for (let i = 0; i < 60; i++) vm.update(1 / 60, { w, aiming: true, speed: 0, onGround: true });
  check(vm.cur.id === 'rifle' && vm.scoped, 'first-person view switches through every gun and the rifle aims through its scope');
  // the sight picture when aiming: from the eye (the gun's ADS distance behind its sight), rays 0.4-1 degree above the
  // sight line must pass the gun (a ghost ring's frame starts beyond that); an opaque red dot pane and a filled ghost ring once turned the middle of the view black
  { const MM = gunMaterials(), ray = new THREE.Raycaster(), bad = [];
    for (const id of Object.keys(FEEL)) {
      if (FEEL[id].scope) continue; // the scope picture replaces the gun (SCOPE_AT)
      const M = buildGunModel(id), solid = []; M.root.updateMatrixWorld(true);
      M.root.traverseVisible((o) => { if (o.isMesh && o.material !== MM.glass && o.material !== MM.dot) solid.push(o); });
      const sp = M.anchors.sight.getWorldPosition(new THREE.Vector3()), eye = sp.clone().add(new THREE.Vector3(0, 0, FEEL[id].ads)); let n = 0, hit = 0;
      for (let a = 0.4; a <= 1.0001; a += 0.1) for (let k = -6; k <= 6; k++) {
        const t = Math.PI / 2 + (k / 6) * (Math.PI / 3), r = (a * Math.PI) / 180;
        ray.set(eye, new THREE.Vector3(Math.sin(r) * Math.cos(t), Math.sin(r) * Math.sin(t), -Math.cos(r)).normalize()); ray.far = 1; n++;
        if (ray.intersectObjects(solid, false).length) hit++;
      }
      if (process.env.SIGHTS) console.log('sight picture', id, Math.round((100 * hit) / n));
      if (hit / n > 0.15) bad.push(`${id} ${Math.round((100 * hit) / n)}%`);
    }
    check(!bad.length && MM.glass.transparent && MM.glass.opacity === SIGHT_GLASS && SIGHT_GLASS <= 0.2, `aiming down every gun's sights leaves the view above the aim point open, and sight glass is see-through (${bad.join(', ') || 'all clear'})`);
    check(SCOPE_AT <= 0.6, 'a scoped gun shows its scope picture before the optic\'s dark back fills the view'); }
}
const lineUp = (dists) => { const p = new Player(scene, ground); p.spawn(CAMP.x, CAMP.z, 0); p.placeCamera(cam); cam.updateMatrixWorld();
  const f = cam.getWorldDirection(new THREE.Vector3()); const zs = dists.map((d) => { const z = new Zombie('walker', scene); z.place(cam.position.x + f.x * d, cam.position.z + f.z * d, ground); z.rise = 0; return z; });
  aimAt(p, cam, zs[0].center(new THREE.Vector3())); p.placeCamera(cam); cam.updateMatrixWorld(); return { p, zs, done: () => zs.forEach((z) => z.dispose()) }; };
const fireAt = (id, dists, mods = null) => { const L = lineUp(dists); const g = new Weapon(id, mods); const r = g.fire({ cam, ground, zombies: L.zs, muzzle: new THREE.Vector3(), fx, sfx }) || []; L.done(); return r; };
const sgNear = fireAt('shotgun', [7]), sgFar = fireAt('shotgun', [35]);
const sum = (r) => r.reduce((a, h) => a + h.dmg, 0);
check(sgNear.length >= 6 && sum(sgNear) > 100, `shotgun: most pellets hit up close (${sgNear.length}/9, ${sum(sgNear).toFixed(0)} dmg)`);
check(sum(sgFar) < sum(sgNear) * 0.5, `shotgun is weak far away (${sum(sgFar).toFixed(0)} dmg at 35 m)`);
const rf = fireAt('rifle', [12, 15, 18, 21]);
check(rf.length === 3 && rf[0].dmg >= 100, `rifle goes through 3 zombies (${rf.length}), ${rf[0] ? rf[0].dmg.toFixed(0) : 0} dmg`);
{ const g = new Weapon('smg'); let n = 0; const L = lineUp([15]); for (let i = 0; i < 60; i++) { g.update(1 / 60); if (g.fire({ cam, ground, zombies: L.zs, muzzle: new THREE.Vector3(), fx, sfx })) n++; } L.done();
  check(GUNS.smg.auto && n >= 12, `SMG fires fast (${n} shots in 1 s)`); }
// ---- the Crossbow (silent, through 4) and the Flamethrower (a short cone of fire that sets zombies burning)
const cb = fireAt('crossbow', [10, 12, 14, 16, 18]);
check(cb.length === 4 && cb[0].dmg >= 150 && GUNS.crossbow.noise === 0 && GUNS.crossbow.silent, `the crossbow is silent and its bolt goes through to a 4th zombie (${cb.length}, ${cb[0] ? cb[0].dmg.toFixed(0) : 0} dmg)`);
{ const L = lineUp([4, 12]), g = new Weapon('flamer'), a0 = g.ammo; let hits = [];
  for (let i = 0; i < 20; i++) { g.update(1 / 60); const r = g.fire({ cam, ground, zombies: L.zs, muzzle: cam.position.clone(), fx, sfx }); if (r) hits = hits.concat(r); }
  const near = hits.filter((h) => h.z === L.zs[0]).length, far = hits.filter((h) => h.z === L.zs[1]).length; L.done();
  check(GUNS.flamer.auto && near >= 5 && far === 0 && hits.every((h) => h.flame && !h.head) && a0 - g.ammo === near, `the flamethrower burns what is within ${GUNS.flamer.range} m and nothing past it (${near} licks, ${a0 - g.ammo} fuel)`); }
// a fuel drum in the way stops the shot (the game sets it off); a single round remembers where it ended (a bolt lies there)
{ const L = lineUp([20]), g = new Weapon('rifle'), X = { id: 'drum' };
  const r = g.fire({ cam, ground, zombies: L.zs, muzzle: new THREE.Vector3(), fx, sfx, barrels: { rayHit: () => ({ b: X, t: 6 }) } }) || []; L.done();
  check(!r.length && g.barrelsHit.length === 1 && g.barrelsHit[0] === X && g.lastEnd && Math.abs(g.lastEnd.distanceTo(cam.position) - 6) < 0.05, `a drum between the gun and a zombie takes the shot (${r.length} zombie hits, ended ${g.lastEnd ? g.lastEnd.distanceTo(cam.position).toFixed(1) : '-'} m out)`); }
{ const L = lineUp([10]), g = new Weapon('crossbow'); g.fire({ cam, ground, zombies: L.zs, muzzle: new THREE.Vector3(), fx, sfx }); const e = g.lastEnd; L.done();
  const sg = new Weapon('shotgun'), L2 = lineUp([8]); sg.fire({ cam, ground, zombies: L2.zs, muzzle: new THREE.Vector3(), fx, sfx }); L2.done();
  const pk = new Pickups(scene), P = pk.spawn('bolt', CAMP.x, CAMP.z, ground, { life: 40 });
  check(e && e.distanceTo(cam.position) >= 9 && sg.lastEnd === null && P.life === 40 && P.m.children.length >= 3, `a crossbow bolt ends past the zombie it went through (${e ? e.distanceTo(cam.position).toFixed(1) : '-'} m), a shotgun's pellets leave no spot, and a bolt can lie on the ground for 40 s`);
  pk.remove(0); }
const loud = ['rifle', 'shotgun', 'smg', 'pistol', 'flamer', 'crossbow'].map((id) => GUNS[id].noise);
check(loud.every((v, i) => i === 0 || v <= loud[i - 1]) && loud[5] === 0, `a rifle shot carries furthest, a crossbow makes no noise (${loud.join(', ')} m)`);
check(['crossbow', 'flamer'].every((id) => PRIMARIES.includes(id) && WEAPON_ORDER.includes(id) && GUN_UNLOCKS.some((g) => g.id === id) && GUN_MODS.filter((m) => m.gun === id).length === 3 && MISSIONS.some((m) => m.id === id) && GUN_IDS.includes(id)) && /\/s/.test(gunStats('flamer')[0].text), 'the Crossbow and the Flamethrower are in the shop, the Armory (with 3 mods each), the supply drops and the missions');
{ const A = new Arsenal(null, null);
  check(A.w.id === 'pistol' && !A.primary, 'a run without a primary starts with the pistol');
  check(A.give('shotgun') === 'new' && A.w.id === 'shotgun', 'a supply drop gun goes in slot 2 and is drawn');
  A.w.reserve = 3; check(A.give('shotgun') === 'ammo' && A.w.reserve > 3, 'the same gun again refills its ammo');
  A.give('rifle'); check(A.primary.id === 'rifle', 'a different gun replaces the primary');
  A.swap(); check(A.w.id === 'pistol', 'Q swaps to the pistol'); A.select(1);
  A.w.ammo = 2; A.apply({ dmgMul: 2, magAdd: 4 }); check(A.w.ammo === 2 && A.w.G.dmg === 260 && A.w.G.mag === 6, `a card mid-run keeps the loaded rounds (${A.w.ammo}, mag ${A.w.G.mag})`); }
{ const A = new Arsenal(null, 'rifle'); A.w.ammo = 3; A.w.reserve = 10; const r = A.primary;
  A.give('shotgun'); A.swap(); const back = A.put(r);
  check(back.id === 'shotgun' && A.primary === r && A.w === r && r.ammo === 3 && r.reserve === 10, 'a gun taken back off the ground comes as it was left (its rounds) and is drawn; the one it replaces comes back to be dropped'); }
{ const P = new Pickups(scene), p = new Player(scene, ground); p.spawn(CAMP.x, CAMP.z, 0);
  const g = P.spawn('gun', p.pos.x, p.pos.z, ground, { gun: 'rifle', weapon: new Weapon('rifle'), away: 2.2, life: 120 });
  let took = 0; const take = () => { took++; return true; };
  for (let i = 0; i < 30; i++) P.update(dt, p, ground, take);
  const stayed = P.list.length === 1 && !took;
  p.pos.x += 4; P.update(dt, p, ground, take); p.pos.x -= 4; P.update(dt, p, ground, take);
  check(stayed && took === 1 && !P.list.length && g.m.getObjectByName('spin'), 'a dropped gun lies there, not taken where it fell: only after the player steps away and comes back');
  const g2 = P.spawn('gun', p.pos.x + 30, p.pos.z, ground, { gun: 'smg', weapon: new Weapon('smg'), life: 120 }); for (let i = 0; i < 60 * 121; i++) P.update(dt, p, ground, take);
  check(!P.list.includes(g2) && took === 1, 'a dropped gun goes after 2 minutes'); }
{ const sv = {}; initShop(sv); sv.coins = 2000;
  check(buyGun(sv, 'smg').ok && sv.primary === 'smg' && sv.coins === 1400, 'buying a gun unlocks and equips it');
  check(!equipGun(sv, 'rifle') && equipGun(sv, null) && sv.primary === null, 'cannot equip a locked gun; pistol only is allowed');
  const s2 = { guns: ['smg', 'laser'], primary: 'laser' }; initShop(s2); check(s2.guns.join() === 'smg' && s2.primary === null, 'bad saved guns are dropped'); }

// ---------------------------------------------------------------- pickups and grenades
{ const P = new Pickups(scene), p = new Player(scene, ground); p.spawn(CAMP.x, CAMP.z, 0); p.hp = 50;
  P.spawn('med', CAMP.x + 3, CAMP.z, ground); let took = []; const take = (x) => { took.push(x.kind); return true; };
  for (let i = 0; i < 60; i++) { p.yaw = Math.PI / 2; p.update(dt, { mx: 0, mz: 1 }); P.update(dt, p, ground, take); }
  check(took.includes('med') && !P.list.length, 'walking over a medkit takes it');
  P.spawn('ammo', CAMP.x + 20, CAMP.z, ground); for (let i = 0; i < 60 * 26; i++) P.update(dt, p, ground, take);
  check(!P.list.length && !took.includes('ammo'), 'drops vanish after 25 s');
  let landed = 0; const c = P.spawn('crate', p.pos.x, p.pos.z + 2, ground, { gun: 'rifle', grenades: 2 }); took = [];
  for (let i = 0; i < 60 * 3; i++) P.update(dt, p, ground, take, () => landed++);
  check(!landed && P.list.length === 1, 'a crate takes a while to float down');
  for (let i = 0; i < 60 * 6; i++) P.update(dt, p, ground, take, () => landed++);
  p.spawn(c.x, c.z - 0.5, 0); P.update(dt, p, ground, take);
  check(landed === 1 && took.includes('crate'), 'the crate lands and can be opened');
  P.clear(); }
{ const G = new Grenades(scene); let burst = null, bounces = 0;
  G.throw(new THREE.Vector3(CAMP.x, ground.height(CAMP.x, CAMP.z) + 1.6, CAMP.z), new THREE.Vector3(1, 0, 0));
  let t = 0; while (!burst && t < 4) { G.update(dt, ground, null, () => bounces++, (q) => { burst = q; }); t += dt; }
  const far = burst ? Math.hypot(burst.x - CAMP.x, burst.z - CAMP.z) : 0;
  check(burst && Math.abs(t - FUSE) < 0.05 && far > 5 && far < 30 && bounces > 0, `a grenade flies ${far.toFixed(1)} m, bounces (${bounces}) and bursts after ${t.toFixed(2)} s`);
  // thrown at a cabin wall from close: it comes back
  const Hs = houses.list[0], side = Hs.toWorld(-6.5, 0), inC2 = Hs.toWorld(0, 0), dir = new THREE.Vector3(inC2[0] - side[0], 0, inC2[1] - side[1]).normalize(); burst = null;
  G.throw(new THREE.Vector3(side[0], ground.height(side[0], side[1]) + 1.5, side[1]), dir, 14);
  while (!burst) G.update(dt, ground, houses, () => {}, (q) => { burst = q; });
  check(!houses.houseOf(burst.x, burst.z) && !houses.blocks(burst.x, burst.z, -0.5), 'a grenade bounces off a cabin wall instead of going through'); }

// ---------------------------------------------------------------- boss
{ const evs = {}; const ev = new Proxy({}, { get: (_, k) => (...a) => { evs[k] = (evs[k] || 0) + 1; } });
  const p = new Player(scene, ground); p.spawn(CAMP.x, CAMP.z, 0); p.maxHp = p.hp = 1e9;
  const b = new Zombie('boss', scene); b.place(CAMP.x + 4, CAMP.z, ground); b.rise = 0;
  const run2 = (secs) => { for (let i = 0; i < secs * 60; i++) { p.update(dt, { mx: 0, mz: 0 }); b.update(dt, p, [b], ground, () => { evs.hit = (evs.hit || 0) + 1; }, null, null, ev); } };
  run2(8);
  check((evs.windup || 0) >= 1 && (evs.slam || 0) >= 1 && !evs.rock, `boss phase 1 slams the ground when close (${evs.slam || 0} slams, no rocks yet)`);
  b.damage(b.maxHp * 0.45, null); b.place(CAMP.x + 20, CAMP.z, ground); b.rise = 0; run2(8);
  check(b.phase === 2 && (evs.phase || 0) >= 1 && (evs.rock || 0) >= 1 && (evs.summon || 0) >= 1, `boss phase 2 throws rocks and calls the dead (${evs.rock || 0} rocks, ${evs.summon || 0} calls)`);
  b.damage(b.maxHp * 0.3, null); b.place(CAMP.x + 16, CAMP.z, ground); b.rise = 0; let vmax = 0;
  for (let i = 0; i < 6 * 60; i++) { p.update(dt, { mx: 0, mz: 0 }); b.update(dt, p, [b], ground, () => {}, null, null, ev); vmax = Math.max(vmax, Math.hypot(b.vel.x, b.vel.z)); }
  check(b.phase === 3 && vmax > TYPES.boss.speed * 2, `boss phase 3 is enraged and charges (top speed ${vmax.toFixed(1)} m/s)`);
  b.dispose();
  // the boss does not squeeze into a cabin: it breaks the door and waits outside
  const H = houses.list[0]; houses.reset(); H.locked = true;
  const pin = new Player(scene, ground, houses); const ic = H.toWorld(0, 0); pin.spawn(ic[0], ic[1], 0); pin.maxHp = pin.hp = 1e9;
  const bb = new Zombie('boss', scene); const o = H.doorPoint('out', 8); bb.place(o.x, o.z, ground); bb.rise = 0; let broke = false;
  for (let i = 0; i < 60 * 25; i++) { pin.update(dt, { mx: 0, mz: 0 }); houses.update(dt, pin.pos); bb.update(dt, pin, [bb], ground, () => {}, houses, (h, br) => { if (br) broke = true; }, ev); }
  check(broke && !H.inside(bb.pos.x, bb.pos.z), `the boss smashes the door but stays outside (${Math.hypot(bb.pos.x - H.doorCenter().x, bb.pos.z - H.doorCenter().z).toFixed(1)} m from the door)`);
  bb.dispose(); houses.reset(); }

// ---------------------------------------------------------------- modes, daily, missions, camp (Milestone 4)
{ const N = rulesFor('nights'), C = rulesFor('classic');
  check(nightAt(N, 1) && nightAt(N, 2) && !nightAt(C, 1) && nightAt(C, 3), 'Endless Nights: every wave is a night');
  const w1 = waveSpec(1, Math.random, N), c1 = waveSpec(1, Math.random, C);
  check(w1.night && w1.queue.length > c1.queue.length && N.coinMul === 2, `Nights starts harder (${w1.queue.length} vs ${c1.queue.length} zombies) and pays double`);
  const a = dailyMods('2026-12-19').map((m) => m.id).join(), b = dailyMods('2026-12-19').map((m) => m.id).join();
  const seen = new Set(); let twoGuns = 0;
  for (let d = 1; d <= 60; d++) { const k = `2027-01-${String(1 + (d % 28)).padStart(2, '0')}`; const ms = dailyMods(`${k}${d}`); ms.forEach((m) => seen.add(m.id)); if (ms.filter((m) => m.gun).length > 1) twoGuns++; }
  check(a === b && a.split(',').length === 2 && seen.size >= DAILY_MODS.length - 1 && !twoGuns, `daily: same 2 modifiers all day (${a}), varied over days (${seen.size}), never two guns`);
  const D = rulesFor('daily', '2026-12-19'); check(D.mods.length === 2, `daily rules apply its modifiers (${D.mods.join(', ')})`);
  const g = rulesFor('daily'); g.bias = { bloater: 3 }; g.allTypes = true; const gq = [0, 1, 2, 3, 4, 5].flatMap(() => waveSpec(1, Math.random, g).queue); // a few draws: one small wave can be all walkers by chance
  check(gq.some((t) => t !== 'walker'), 'Gas Leak style rules bring special zombies from wave 1');
  const sv = { coins: 0 }; initDaily(sv, '2026-12-18');
  check(finishDaily(sv, 3, '2026-12-18') === 0 && sv.daily.streak === 1, 'daily: below the goal pays nothing, streak starts');
  check(finishDaily(sv, DAILY_GOAL, '2026-12-18') === DAILY_REWARD && finishDaily(sv, 9, '2026-12-18') === 0 && sv.daily.best === 9, 'daily: the goal pays once a day');
  initDaily(sv, '2026-12-19'); finishDaily(sv, 2, '2026-12-19');
  check(sv.daily.streak === 2 && !sv.daily.claimed && sv.daily.best === 2, `daily: next day resets the goal, streak grows (${sv.daily.streak})`);
  initDaily(sv, '2026-12-22'); check(sv.daily.streak === 0, 'daily: a missed day ends the streak'); }
{ const sv = { coins: 0 }; initCamp(sv); initMissions(sv);
  check(sv.missions.length === 3 && new Set(sv.missions.map((m) => m.id)).size === 3 && !sv.missions.some((m) => m.id === 'turret'), 'three different missions (no turret mission before a turret)');
  sv.missions = [{ id: 'kill', goal: 5, n: 0, reward: 120 }, { id: 'head', goal: 2, n: 0, reward: 120 }, { id: 'wave', goal: 5, n: 0, reward: 120 }];
  trackMission(sv, 'kill', { type: 'walker', head: false });
  check(sv.missions[0].n === 1 && sv.missions[1].n === 0, 'a body kill counts for "defeat" but not "headshots"');
  let done = trackMission(sv, 'kill', { type: 'walker', head: true }); done = done.concat(trackMission(sv, 'kill', { type: 'walker', head: true }));
  check(done.length === 1 && done[0].id === 'head' && sv.coins === 120 && sv.missions.length === 3 && sv.missions[2].n === 0 && sv.missions[2] !== done[0] && sv.mLevel.head === 1, 'a finished mission pays, levels up and is replaced (by a fresh one, which may be the same kind one level up)');
  trackMission(sv, 'wave', { value: 3 }); trackMission(sv, 'wave', { value: 2 });
  check(sv.missions.find((m) => m.id === 'wave').n === 3, 'the wave mission keeps the best wave, not a sum');
  { const q = { coins: 0, missions: [{ id: 'silent', goal: 5, n: 0, reward: 120 }, { id: 'quiet', goal: 2, n: 0, reward: 120 }, { id: 'drum', goal: 8, n: 0, reward: 120 }] }; initCamp(q); initMissions(q);
    trackMission(q, 'silent'); trackMission(q, 'quiet'); trackMission(q, 'kill', { type: 'walker', cause: 'barrel' }); trackMission(q, 'kill', { type: 'walker', cause: 'grenade' });
    const n = (id) => q.missions.find((m) => m.id === id).n;
    check(n('silent') === 1 && n('quiet') === 1 && n('drum') === 1 && MISSIONS.find((m) => m.id === 'boom').test({ cause: 'barrel' }), 'quiet-play missions: a silent kill, a quiet break and a drum kill each count (and a drum kill is an explosion)'); }
  const again = { coins: 0, mLevel: { kill: 1 }, missions: [] }; initCamp(again); initMissions(again);
  let k = 0; while (!again.missions.some((m) => m.id === 'kill') && k++ < 200) { again.missions = []; initMissions(again); }
  check(again.missions.find((m) => m.id === 'kill').goal === MISSIONS[0].goals[1], 'a mission comes back harder'); }
{ const sv = { coins: 2000, camp: { turret: 9, med: -1 } }; initCamp(sv);
  check(sv.camp.turret === 3 && sv.camp.med === 0, 'bad saved camp levels are clamped');
  const s2 = { coins: 1000 }; initCamp(s2);
  check(buyCamp(s2, 'turret').ok && s2.coins === 750 && campCost(s2, 'turret') === 500 && !buyCamp({ ...s2, coins: 10 }, 'turret').ok, 'camp upgrades cost coins and get dearer');
  const H = houses.list[0], cp = new Camp(scene, ground, H); cp.refresh({ turret: 2, med: 1, tower: 1, bench: 1, radio: 1 });
  check(cp.turret && cp.group.children.length === 5, `camp builds its pieces (${cp.group.children.length})`);
  // the turret kills a walker nearby, ignores one far away
  const near = new Zombie('walker', scene), far = new Zombie('walker', scene);
  near.place(cp.turret.pos.x + 8, cp.turret.pos.z + 3, ground); far.place(cp.turret.pos.x + 60, cp.turret.pos.z, ground); near.rise = far.rise = 0;
  let kills = 0; for (let i = 0; i < 60 * 8; i++) cp.update(dt, [near, far], houses, fx, sfx, (z, d, dir) => { if (z.damage(d, dir)) kills++; });
  check(!near.alive && far.alive && kills === 1, 'the camp turret shoots zombies in range only');
  cp.refresh({ turret: 0 }); check(!cp.turret && cp.group.children.length === 0, 'camp pieces go when their level is 0');
  near.dispose(); far.dispose(); }

// armory stats and the player's level (main page only; nothing new is saved)
{ check(WEAPON_ORDER.every((id) => GUNS[id] && WEAPON_INFO[id]) && WEAPON_ORDER.length === Object.keys(GUNS).length, 'every gun has armory info');
  const all = WEAPON_ORDER.map((id) => gunStats(id));
  check(all.every((st) => st.length === 6 && st.every((x) => x.k > 0 && x.k <= 1)), 'armory stat bars stay between 0 and 1');
  const stl = (id) => gunStats(id).find((x) => x.id === 'stealth');
  check(stl('crossbow').k === 1 && stl('crossbow').text === 'Silent' && stl('rifle').k < stl('pistol').k && /heard \d+ m/.test(stl('rifle').text), `the Armory shows how far each gun is heard (rifle: ${stl('rifle').text}, crossbow: ${stl('crossbow').text})`);
  const k = (id, stat) => gunStats(id).find((x) => x.id === stat).k;
  check(k('smg', 'rate') > k('pistol', 'rate') && k('rifle', 'acc') > k('shotgun', 'acc') && k('shotgun', 'dmg') > k('smg', 'dmg'), 'armory bars rank the guns sensibly');
  const up = gunStats('pistol', mods({ upg: { dmg: 2, mag: 1, reload: 1 } })), base = gunStats('pistol');
  check(up[0].k > base[0].k && up[3].k > base[3].k && up[4].text === '14', `shop upgrades show in the armory stats (mag ${up[4].text})`);
  check(levelOf(0).level === 1 && levelOf(levelNeed(1)).level === 2 && levelOf(levelNeed(1) - 1).xp === levelNeed(1) - 1, 'levels start at 1 and step up');
  check(profileXp({ kills: 30, mLevel: { kill: 2, head: 1 } }) === 30 * 10 + 3 * 150 && profileXp({}) === 0, 'xp comes from kills and finished missions');
  check(levelOf(1e9).level === 99 && levelOf(-5).level === 1 && levelOf(1e9).rank === 'Colonel', 'levels are capped and never negative'); }

// ---------------------------------------------------------------- island environment (scenery only)
{ check(resolveGfx('auto', 'desktop') === GFX.medium && resolveGfx('auto', 'mobile') === GFX.low && resolveGfx('high', 'mobile') === GFX.high && resolveGfx('high', 'desktop', true) === GFX.low, 'graphics: auto picks Medium on desktop, Low on phones; ?lowq forces Low');
  check(GFX.low.lights === 0 && !GFX.low.shadows && GFX.medium.lights < GFX.high.lights && GFX.low.rain < GFX.medium.rain && GFX.medium.rain < GFX.high.rain, 'graphics presets step up from Low to High');
  const r = rng(5), seen = {};
  let ok = true;
  for (let w = 1; w <= 40; w++) for (let k = 0; k < 30; k++) {
    const night = k % 2 === 1, boss = w % 10 === 0, name = pickWeather(w, { night, boss }, r);
    seen[name] = (seen[name] || 0) + 1;
    if (!WEATHER[name] || (w === 1 && name !== 'clear') || (boss && w > 1 && name !== 'storm') || (night && name === 'dust') || (w < 4 && !boss && name === 'storm')) ok = false;
  }
  check(ok && Object.keys(seen).length >= 5, `weather: wave 1 clear, boss waves storm, no storms before wave 4 (${Object.entries(seen).map(([k, v]) => `${k} ${v}`).join(', ')})`);
  let fl = true;
  for (const type of ['lamp', 'flicker', 'dying', 'flood', 'lantern', 'red', 'fire']) for (let t = 0; t < 60; t += 0.037) { const v = flickerAt(type, t, 0.37); if (!(v >= 0 && v <= 1.01)) fl = false; }
  check(fl, 'lamp, beacon and fire flicker stay between 0 and 1');
  // every prop builder makes finite geometry
  KIT.setKitRandom(rng(9));
  let geoOk = true, nGeo = 0;
  for (const fn of ['car', 'truck', 'jeep', 'crate', 'crateStack', 'barrel', 'booth', 'floodlight', 'streetlight', 'tent', 'campfire', 'campKit', 'cabin', 'woodpile', 'debris', 'bushDry', 'overgrowth', 'hedgehog', 'woodBarricade', 'tireStack', 'barbedWire']) {
    const G = [], E = [], S = []; (fn === 'cabin' ? KIT.cabin(G, E, S) : KIT[fn](G, E));
    nGeo += G.length;
    for (const g of G) { const a = g.attributes.position.array; for (let i = 0; i < a.length; i++) if (!Number.isFinite(a[i])) geoOk = false; if (!g.attributes.color) geoOk = false; }
  }
  check(geoOk && nGeo > 150, `prop kit builds clean geometry (${nGeo} pieces)`);
  // day/night: weather fog never closes in past 75 m, and clear weather keeps the old fog distances
  const mockR = { setClearColor() {}, toneMappingExposure: 1 }, dnScene = new THREE.Scene(); dnScene.fog = new THREE.Fog(0xffffff, 45, 300);
  const dn = new DayNight({ scene: dnScene, sun: new THREE.DirectionalLight(), hemi: new THREE.HemisphereLight(), sky: {}, renderer: mockR, camera: new THREE.PerspectiveCamera() , far: 420 });
  dn.set(false, true); const [n0, f0] = dn.fog(); dn.set(true, true); const [n1, f1] = dn.fog();
  dn.wx.fog = 0.2; const [, f2] = dn.fog(); dn.set(false, true); const [, f3] = dn.fog();
  check(n0 === 45 && f0 === 300 && n1 === 12 && f1 === 95, `clear weather keeps day/night fog at 45-300 m and 12-95 m (${n0}-${f0}, ${n1}-${f1})`);
  check(f2 >= 75 && f3 >= 75, `thick weather fog stays at 75 m or more (night ${f2.toFixed(0)} m, day ${f3.toFixed(0)} m)`);
  dn.wx.fog = 1; dn.hold(0.5); const dusk = dn.sun.color.clone(); dn.hold(0); const day = dn.sun.color.clone();
  check(dusk.r > dusk.b * 1.4 && day.b > dusk.b, 'sunset light is warm, day light is whiter');
  // props: placed off the safehouses, their doors and the water; nothing added to collisions
  const stub = () => new Proxy(function () {}, { get: (t, k) => (k === 'canvas' ? {} : stub()), apply: () => stub() });
  globalThis.document = globalThis.document || { createElement: () => ({ width: 0, height: 0, getContext: () => stub() }) };
  const before = { walk: ground.walkable(CAMP.x, CAMP.z), h: ground.height(H.cx + 9, H.cz + 9), houses: houses.list.length };
  const P = buildProps({ track, ground, houses, gfx: GFX.medium, scene: new THREE.Scene(), stationS: track.sOf(0, 160) });
  let clear = true, wet = 0, door = 0;
  for (const t of P.taken) {
    if (houses.houseOf(t.x, t.z)) clear = false;
    if (ground.depth(t.x, t.z) > 0.01 && !t.water) wet++; // jetties and moored boats stand in the water on purpose
    for (const h of houses.list) { const d = h.doorPoint('out', 1.2); if (Math.hypot(d.x - t.x, d.z - t.z) < 1.5 + t.r * 0.5) door++; }
  }
  check(clear && wet === 0 && door === 0 && P.taken.length > 100, `${P.taken.length} props placed, none in a safehouse, its doorway or water but the jetties (wet ${wet}, door ${door}) (${P.stats.checkpoints} checkpoints, ${P.emitters.length} lights)`);
  check(P.emitters.every((e) => Number.isFinite(e.x + e.y + e.z)) && P.spots.length >= 8, `story spots placed (${P.spots.length})`);
  check(ground.walkable(CAMP.x, CAMP.z) === before.walk && ground.height(H.cx + 9, H.cz + 9) === before.h && houses.list.length === before.houses, 'props leave walkable ground, heights and safehouses unchanged');
  // the zones' own things: fields, windmills, logging camps, jetties, vents and billboards, each where its zone is
  { const Z = P.stats.zones || {}, S = (k) => P.spots.filter((s) => s.kind === k), zw = (id, s) => zoneWeights(s.x, s.z)[id] || 0;
    check(Z.fields >= 4 && Z.rows >= 150 && Z.windmills >= 3 && Z.camps >= 2 && Z.jetties >= 2 && Z.vents >= 4 && Z.billboards >= 3 && Z.boats >= 2, `zone props ${JSON.stringify(Z)}`);
    check(S('field').every((s) => zw('farm', s) >= 0.6) && S('logging camp').every((s) => zw('pine', s) >= 0.55) && S('jetty').every((s) => zw('coast', s) >= 0.6) && S('vent').every((s) => zw('ash', s) >= 0.55),
      'fields on farmland, logging camps in the pines, jetties on the coast, vents in the ash fields');
    const ring = (s, d) => [...Array(12).keys()].some((a) => ground.depth(s.x + Math.cos((a / 12) * 6.2832) * d, s.z + Math.sin((a / 12) * 6.2832) * d) > 0.3);
    check(S('jetty').every((s) => ground.depth(s.x, s.z) < 0.01 && ring(s, 12)), 'every jetty starts on dry ground with the water within 12 m'); }
  // a bullet that stops in a prop throws what it is made of: a car's metal, a crate's wood, a barrier's concrete (Cover On)
  { const C = new Colliders({ x0: -50, x1: 50, z0: -50, z1: 50 }), mats = {};
    for (const [name, fn] of [['car', (G, E) => KIT.car(G, E)], ['crate', (G, E) => KIT.crate(G, E, 'wood')], ['jersey', (G) => KIT.jersey(G)], ['sandbags', (G) => KIT.sandbags(G, 3, 3)]]) {
      const G = [], E = []; fn(G, E); const n0 = C.S.length; C.addPiece(G, 0, 0, 0, 'prop'); mats[name] = [...new Set(C.S.slice(n0).map((s) => s.mat || '-'))].sort().join('/');
    }
    check(mats.car === 'glass/metal' || mats.car === 'metal', `a car's parts are metal (or glass) to a bullet (${mats.car})`);
    check(mats.crate === 'wood' && mats.jersey === 'concrete' && mats.sandbags === '-', `a crate is wood, a barrier concrete, sandbags plain dust (${JSON.stringify(mats)})`); }
  // a tree cleared for a prop (a field, a cabin) stops being solid too; the others and the prop's own shapes stay
  { const { clearTrees } = await import('../src/env/index.js');
    const C = new Colliders({ x0: -50, x1: 50, z0: -50, z1: 50 }), keepT = C.addCircle(30, 30, 0.3, 'tree'), goneT = C.addCircle(10, 10, 0.3, 'tree'), rock = C.addCircle(10.4, 10, 0.4, 'prop');
    const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial(), 2); im.userData.lod = 'hi';
    im.setMatrixAt(0, new THREE.Matrix4().makeTranslation(10, 0, 10)); im.setMatrixAt(1, new THREE.Matrix4().makeTranslation(30, 0, 30));
    const lo = im.clone(); lo.userData.lod = 'lo';
    const n = clearTrees([im, lo], [{ x: 10.5, z: 10, r: 2 }], C);
    check(n === 2 && C.S[goneT].gone && !C.S[keepT].gone && !C.S[rock].gone && C.count.circle === 2, 'a tree cleared under a prop loses its trunk too (no unseen trunk in a field)'); }
  // the cabins' and buildings' floors come from a 16 m grid now: the same answer as reading every one
  { const ref = (x, z) => {
      for (const h of houses.list) if (x > h.outer.x0 && x < h.outer.x1 && z > h.outer.z0 && z < h.outer.z1 && h.onFloor(x, z)) return h.floorY;
      for (const b of houses.blds) if (x > b.foot.x0 - 0.05 && x < b.foot.x1 + 0.05 && z > b.foot.z0 - 0.05 && z < b.foot.z1 + 0.05) return b.floorY;
      return NaN;
    };
    const rr = rng(4711); let n = 0, bad = 0, inside = 0;
    const test = (x, z) => { const a = houses.floorAt(x, z), b = ref(x, z); n++; if (!Object.is(a, b)) bad++; if (b === b) inside++; };
    for (const o of [...houses.list.map((h) => h.outer), ...houses.blds.map((b) => b.foot)]) for (let k = 0; k < 40; k++) test(o.x0 - 2 + rr() * (o.x1 - o.x0 + 4), o.z0 - 2 + rr() * (o.z1 - o.z0 + 4));
    for (let k = 0; k < 4000; k++) test(-420 + rr() * 1000, -320 + rr() * 1000);
    check(bad === 0 && inside > 500, `floorAt from the grid matches the full lists (${n} points, ${inside} on a floor, ${bad} different)`); } }

// ---------------------------------------------------------------- sound (recipes, 3D placement, foley, voices) and combat effects
{
  const { RECIPES, LOOPS, normalise, loopify, SR } = await import('../src/audio/synth.js');
  const { spatial, makeListener, setListener } = await import('../src/audio/spatial.js');
  const { reloadCues, shotCues, GunFoley, stepCrossed } = await import('../src/audio/foley.js');
  const { Music } = await import('../src/audio/music.js');
  const { Sfx, LEVELS, ZVOX, BAKE_ORDER } = await import('../src/sfx.js');
  // a stand-in for Web Audio that checks every value a recipe schedules (NaN, an exponential ramp to 0 and
  // a start in the past all throw in real browsers)
  const bad = [];
  const mkCtx = () => {
    const C = { sampleRate: SR, currentTime: 0, state: 'running', nodes: 0 };
    const fin = (v, what) => { if (!Number.isFinite(v)) bad.push(`${what} ${v}`); };
    const param = () => ({ value: 1, setValueAtTime(v, t) { fin(v, 'set'); fin(t, 'set t'); return this; }, linearRampToValueAtTime(v, t) { fin(v, 'lin'); fin(t, 'lin t'); return this; },
      exponentialRampToValueAtTime(v, t) { if (!(v > 0)) bad.push(`exp ramp to ${v}`); fin(t, 'exp t'); return this; }, setTargetAtTime(v, t, k) { fin(v, 'target'); fin(k, 'target k'); return this; }, setValueCurveAtTime(c, t, d) { fin(d, 'curve'); return this; } });
    const node = () => { C.nodes++; return { gain: param(), frequency: param(), Q: param(), detune: param(), pan: param(), playbackRate: param(), delayTime: param(), threshold: param(), knee: param(), ratio: param(), attack: param(), release: param(),
      connect(n) { if (!n) bad.push('connect to nothing'); return n; }, disconnect() {}, start(t = 0) { fin(t, 'start'); }, stop(t = 0) { fin(t, 'stop'); } }; };
    for (const k of ['createGain', 'createBiquadFilter', 'createOscillator', 'createBufferSource', 'createConvolver', 'createDelay', 'createWaveShaper', 'createStereoPanner', 'createDynamicsCompressor']) C[k] = node;
    C.createBuffer = (ch, n, sr) => { const d = new Float32Array(n); return { length: n, sampleRate: sr, duration: n / sr, getChannelData: () => d }; };
    C.destination = node();
    return C;
  };
  // the audio context: none from new Sfx() while the game loads (one made while loading ran from the start in headless
  // Chrome on Linux, doubled its page load and made CI's browser checks time out). On the main page, early() tries:
  // where the browser lets sound start by itself the context it made plays on; where it waits for a gesture that
  // context is closed at once and the first tap makes the sound's context as before
  { const had = globalThis.window, made = [];
    const stub = (start) => { globalThis.window = { AudioContext: class { constructor() { const c = mkCtx(); c.state = start; c.closed = 0; c.suspended = 0; c.close = () => { c.closed++; c.state = 'closed'; return Promise.resolve(); }; c.suspend = () => { c.suspended++; return Promise.resolve(); }; c.resume = () => { c.state = 'running'; return Promise.resolve(); }; made.push(c); return c; } } }; };
    const back = () => { globalThis.window = had; if (had === undefined) delete globalThis.window; };
    let err = '', r = {};
    try {
      stub('running'); { const S = new Sfx(); S.lite = true; r.load = made.length; S.init(); S.init(); r.taps = made.length; } // the first tap
      made.length = 0; stub('suspended'); { const S = new Sfx(); S.lite = true; r.held = await S.early(20); r.heldCtx = !!S.ctx; r.heldClosed = made[0] && made[0].closed; S.init(); r.heldTap = made.length === 2 && S.ctx === made[1]; }
      made.length = 0; stub('running'); { const S = new Sfx(); S.lite = true; r.free = await S.early(20); r.freeCtx = S.ctx === made[0] && !made[0].closed && !!S.score; S.init(); r.freeTap = made.length; }
      made.length = 0; stub('running'); { const S = new Sfx(); S.setMuted(true); r.muted = await S.early(20); r.mutedMade = made.length; }
      made.length = 0; stub('running'); { const S = new Sfx(); S.lite = true; S.suspend(true); S.init(); r.adQuiet = made[0] && made[0].suspended; }
    } catch (e) { err = e.message; }
    back();
    check(!err && r.load === 0 && r.taps === 1, `sound: no audio context while loading, one at the first tap (${err || `${r.load} while loading, ${r.taps} after two taps`})`);
    check(!err && r.held === false && !r.heldCtx && r.heldClosed === 1 && r.heldTap, `sound: where the browser waits for a gesture, the main page's try is closed again and the first tap starts the sound (${err || JSON.stringify(r)})`);
    check(!err && r.free === true && r.freeCtx && r.freeTap === 1, `sound: where the browser allows it, the sound starts on the main page with no tap (${err || JSON.stringify(r)})`);
    check(!err && r.muted === false && r.mutedMade === 0 && r.adQuiet === 1, `sound: no try with the sound off, and a context made during an ad starts quiet (${err || JSON.stringify(r)})`); }
  let most = 0, live = 0;
  for (const [name, D] of Object.entries(RECIPES)) for (let i = 0; i < D.n; i++) { const c = mkCtx(); D.fn(c, c.createGain(), 0, i); most = Math.max(most, c.nodes); live++; }
  check(!bad.length, `all ${Object.keys(RECIPES).length} sound recipes (${live} variations) schedule valid values${bad.length ? `: ${bad.slice(0, 3).join(', ')}` : ''}`);
  const used = [...['pistol', 'shotgun', 'smg', 'rifle', 'turret', 'crossbow'].map((g) => `shot_${g}`), ...['grass', 'wood', 'water'].map((s) => `step_${s}`), ...Object.values(ZVOX), ...LOOPS,
    ...['pistol', 'shotgun', 'smg', 'rifle', 'crossbow', 'flamer'].flatMap((g) => reloadCues(g, 4).concat(shotCues(g)).map((c) => c[1]))];
  const src = fs.readFileSync(new URL('../src/sfx.js', import.meta.url), 'utf8'), named = [...src.matchAll(/play\('([a-z_]+)'/g)].map((m) => m[1]);
  check([...used, ...named].every((n) => RECIPES[n]) && BAKE_ORDER.length === Object.keys(RECIPES).length, `every sound the game plays has a recipe, and every recipe gets baked (${new Set([...used, ...named]).size} used)`);
  check(Object.values(RECIPES).every((D) => D.peak > 0 && D.peak <= 1 && D.dur > 0 && D.n >= 1), 'each recipe has a loudness, a length and at least one variation');
  const secs = Object.values(RECIPES).reduce((a, D) => a + D.n * (D.dur + (D.loop || 0)), 0);
  check(secs * SR * 4 < 12 * 1048576, `the baked bank stays small (${(secs * SR * 4 / 1048576).toFixed(1)} MB for ${secs.toFixed(0)} s of sound)`);
  { const d = new Float32Array([0.1, -0.4, 0.2]); normalise(d, 0.8); const L = 1000, F = 200, raw = new Float32Array(L + F).map((_, i) => Math.sin(i * 0.05)), out = loopify(raw, L);
    check(Math.abs(d[1] + 0.8) < 1e-6 && out.length === L && Math.abs(out[0] - raw[L]) < 1e-6 && Math.abs(out[L - 1] - raw[L - 1]) < 1e-6, 'sounds are normalised to their loudness, and loops join without a click'); }
  // 3D placement
  const L = makeListener(), c3 = new THREE.PerspectiveCamera(60, 1, 0.1, 100); c3.position.set(0, 1.6, 0); c3.lookAt(0, 1.6, 10); c3.updateMatrixWorld();
  setListener(L, c3.matrixWorld.elements, 0, 1.6, 0);
  const right = new THREE.Vector3(1, 0, 0).applyQuaternion(c3.quaternion).multiplyScalar(6).setY(1.6);
  const at = (x, z, r = 40) => spatial(L, { x, y: 1.6, z }, r);
  const near = at(0, 4), far = at(0, 30), side = spatial(L, right, 40), back = at(0, -8), front = at(0, 8);
  check(near.gain > far.gain && far.lp < near.lp && at(0, 41) === null, `far sounds are quieter and duller, and silent past their range (${near.gain.toFixed(2)} at 4 m, ${far.gain.toFixed(2)} at 30 m)`);
  check(side.pan > 0.5 && spatial(L, right.clone().multiplyScalar(-1).setY(1.6), 40).pan < -0.5 && Math.abs(front.pan) < 1e-6, `a zombie on the right is heard on the right (pan ${side.pan.toFixed(2)})`);
  check(back.lp < front.lp && Math.abs(back.gain - front.gain) < 1e-9, 'a sound behind is as loud but duller than one in front');
  { const c4 = c3.clone(); c4.position.set(0, 3, -4); c4.lookAt(0, 1.6, 10); c4.updateMatrixWorld(); const L2 = setListener(makeListener(), c4.matrixWorld.elements, 0, 1.6, 0);
    const a = spatial(L, { x: 5, y: 1.6, z: 9 }, 40), b = spatial(L2, { x: 5, y: 1.6, z: 9 }, 40);
    check(Math.abs(a.gain - b.gain) < 1e-9 && Math.abs(a.pan - b.pan) < 0.02, 'first and third person hear the world the same (the ears are at the player\'s head)'); }
  // foley timed to the animation
  { let ok = true;
    for (const id of ['pistol', 'smg', 'rifle']) {
      const w = new Weapon(id), A = new GunAnimator(buildGunModel(id)); w.ammo = 0; w.startReload(null); w.reloadT = w.G.reload;
      const atP = (p) => { w.reloadT = w.G.reload * (1 - p); A.wasReload = true; A.update(0, w); return A; };
      const cue = (n) => reloadCues(id, 1).find((c) => c[1] === n)[0];
      const mag = (p) => atP(p).M.parts.mag.position.distanceTo(A.rest.mag), rack = id === 'pistol' ? 'slide' : 'bolt';
      if (!(mag(cue('mag_out') - 0.01) < 1e-4 && mag(cue('mag_out') + 0.05) > 1e-3)) ok = false; // the magazine starts to drop as it clicks out
      if (!(mag(cue('mag_slap') - 0.08) > 1e-3 && mag(0.71) < 1e-4)) ok = false; // and is home just after the slap
      atP(0.86); if (!(A.M.parts[rack].position.distanceTo(A.rest[rack]) > 1e-3)) ok = false; // racked between pull and release
    }
    const w = new Weapon('shotgun'), A = new GunAnimator(buildGunModel('shotgun')); w.ammo = 2; w.startReload(null);
    const n = Math.min(w.G.mag - w.ammo, w.reserve), shells = reloadCues('shotgun', n).filter((c) => c[1] === 'shell_in');
    A.update(0, w); for (const [p] of shells) { w.reloadT = w.G.reload * (1 - p); A.update(0, w); if (!A.M.parts.shell.visible) ok = false; }
    check(ok && shells.length === n, `reload sounds line up with the animation: magazine out, slap, slide or charging handle, and ${n} shotgun shells`); }
  { const w = new Weapon('rifle'), F = new GunFoley(), got = []; w.ammo = 0; w.startReload(null);
    while (w.reloading) { w.update(1 / 60); F.update(w, (s) => got.push(s)); }
    const want = reloadCues('rifle').map((c) => c[1]); F.update(w, (s) => got.push(s));
    const w2 = new Weapon('smg'), A2 = new Arsenal(null, 'smg'); A2.w.ammo = 0; A2.w.startReload(null); const g2 = []; for (let i = 0; i < 20; i++) { A2.w.update(1 / 60); F.update(A2.w, (s) => g2.push(s)); } A2.swap(); F.update(A2.w, (s) => g2.push(s)); A2.select(1); for (let i = 0; i < 30; i++) { A2.w.update(1 / 60); F.update(A2.w, (s) => g2.push(s)); }
    check(got.join() === want.join() && !g2.includes('mag_slap'), `each reload cue plays once, in order, and a reload cut short by a switch stops its sounds (${got.length} cues)`); }
  check(stepCrossed(3.0, 3.2) && !stepCrossed(3.2, 6.2) && stepCrossed(6.2, 6.3), 'a footstep every half walk cycle');
  // the engine: levels, voice caps, music
  { const S = new Sfx(); S.setLevels({ musicVol: 2, sfxVol: -1, ambVol: 'x' });
    check(S.levels.music === 1 && S.levels.sfx === 0 && S.levels.amb === LEVELS.ambVol && Object.values(LEVELS).every((v) => v >= 0 && v <= 1), 'audio levels are clamped and fall back to the defaults');
    const c = mkCtx(); S.ctx = c; for (const b of ['sfx', 'amb', 'music']) S.bus[b] = c.createGain(); S.canPan = true; S.master = c.createGain(); S.ambLp = c.createBiquadFilter(); S.noiseBuf = c.createBuffer(1, 10, SR);
    setListener(S.L, c3.matrixWorld.elements, 0, 1.6, 0);
    for (let i = 0; i < 200; i++) { S.zStep('walker', { x: Math.sin(i) * 8, y: 0, z: Math.cos(i) * 8 }); S.zombie('walker', { x: 3, y: 1, z: 3 }); S.hit(i % 3 === 0, { x: 0, y: 1, z: 6 }, 'walker'); S.shot('smg'); }
    const per = (k) => S.voices.filter((v) => v.key === k).length;
    check(S.voices.length <= 32 && per('zstep') <= 5 && per('zvox') <= 4 && per('shot') <= 4, `voices stay capped in a crowd (${S.voices.length} playing: ${per('zstep')} steps, ${per('zvox')} voices, ${per('shot')} shots)`);
    check(S.play('z_groan', { pos: { x: 0, y: 1, z: 200 } }) === null && !bad.length, 'a zombie out of earshot makes no voice at all');
    { // a field with a method's name hides it: sfx.night() threw every nightfall while a night level was kept as this.night
      const calls = new Set(); for (const f of ['main.js', 'menu.js', 'touch.js']) for (const m of fs.readFileSync(new URL(`../src/${f}`, import.meta.url), 'utf8').matchAll(/\bsfx\.([a-zA-Z_]+)\(/g)) calls.add(m[1]);
      S.update(1 / 60, { m: c3.matrixWorld.elements, x: 0, y: 1.6, z: 0, mood: 'wave', near: 0, lowHp: false, night: 1, indoor: false });
      const hidden = Object.keys(S).filter((k) => typeof Sfx.prototype[k] === 'function'), missing = [...calls].filter((k) => typeof S[k] !== 'function');
      check(calls.has('night') && !hidden.length && !missing.length, `every sound the game asks for is a method of the engine, none hidden by a field (${calls.size} calls${hidden.length ? `; hidden: ${hidden}` : ''}${missing.length ? `; missing: ${missing}` : ''})`); }
    const M = new Music(c, S.bus.music); let n0 = c.nodes; M.setMood('wave', 12);
    for (let i = 0; i < 600; i++) { c.currentTime += 1 / 60; M.update(1 / 60); }
    const calmK = M.k; M.setMood('boss'); for (let i = 0; i < 600; i++) { c.currentTime += 1 / 60; M.update(1 / 60); }
    check(M.k > calmK && c.nodes - n0 < 2000 && !bad.length, `the music builds from a wave to the boss without piling up nodes (${c.nodes - n0} short notes in 20 s)`); }
  // the recorded sounds (public/audio, made by tools/audio/build.mjs): every recipe has its recording, every file is
  // there, the bank stays in budget, a file that fails leaves its recipe in place, and the recorded score follows the mood
  { const { REC } = await import('../src/audio/recorded-list.js');
    const { REC_ORDER, leadIn } = await import('../src/sfx.js');
    const { Score, TRACKS, TRACK_GAIN } = await import('../src/audio/music.js');
    const dir = new URL('../public/audio/', import.meta.url), files = fs.readdirSync(dir).filter((f) => f.endsWith('.mp3'));
    const want = Object.entries(REC).flatMap(([n, r]) => Array.from({ length: r.n }, (_, i) => `${n}_${i + 1}.mp3`));
    const mp3 = (f) => { const b = fs.readFileSync(new URL(f, dir)); return b.length > 200 && ((b[0] === 0x49 && b[1] === 0x44 && b[2] === 0x33) || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0)); };
    check(Object.keys(RECIPES).every((n) => REC[n]) && want.length === files.length && want.every((f) => files.includes(f) && mp3(f)), `every recipe has a recording, and each of the ${want.length} files is an MP3 in public/audio (none extra)`);
    const sane = Object.entries(REC).filter(([n, r]) => !(r.d.length === r.n && r.d.every((d) => d > 0) && [16000, 22050, 24000, 32000, 44100].includes(r.sr) && (!r.loop || r.loop < Math.min(...r.d) / 2) && (RECIPES[n] || (r.peak > 0 && r.peak <= 1)))).map(([n]) => n);
    check(!sane.length, `each recording has its takes' lengths, a decoding rate, a loudness and a loop shorter than half of it${sane.length ? `: ${sane.join(', ')}` : ''}`);
    const quoted = new Set([...src.matchAll(/'([a-z]+_[a-z_]+)'/g)].map((m) => m[1]).filter((n) => /^ui_|_loop$|^flame_/.test(n))), only = Object.keys(REC).filter((n) => !RECIPES[n]);
    check([...quoted].every((n) => REC[n]) && only.every((n) => quoted.has(n) || Object.values(TRACKS).includes(n)) && Object.values(TRACKS).every((n) => !n || (REC[n] && TRACK_GAIN[n] > 0)), `every recorded-only sound is used, and every one the engine names exists (${only.length}: interface, beds, music)`);
    const mb = (lite) => [...BAKE_ORDER, ...REC_ORDER.filter((n) => !RECIPES[n])].reduce((s, n) => { const r = REC[n]; return s + r.d.slice(0, lite ? 2 : r.n).reduce((a, d) => a + (d - (r.loop || 0)) * r.sr * 4, 0); }, 0) / 1048576;
    const musicMb = Math.max(...Object.keys(REC).filter((n) => n.startsWith('music_')).map((n) => REC[n].d[0] * REC[n].sr * 4)) / 1048576;
    check(mb(false) < 12 && mb(true) < 11, `the bank of recordings stays small: ${mb(false).toFixed(1)} MB (phones ${mb(true).toFixed(1)} MB), and one music loop of at most ${musicMb.toFixed(1)} MB`);
    { const z = new Float32Array(200); z[150] = 0.5;
      check(leadIn(new Float32Array([0, 0, 0.0001, 0.5, -0.2]), 1000) === 3 && leadIn(z, 1000) === 60, 'the silence an MP3 decoder leaves before a sound is skipped, never more than 60 ms'); }
    // a failed download, with a stand-in for fetch and decoding: the rifle's files all fail, one groan and the coin sound fail
    const bakeWith = async (missing, lite) => {
      const S = new Sfx(), c = mkCtx(), urls = []; S.ctx = c; S.lite = lite; for (const b of ['sfx', 'amb', 'music']) S.bus[b] = c.createGain();
      class OAC { constructor(ch, len, sr) { Object.assign(this, mkCtx()); this.sampleRate = sr; this.length = len; }
        decodeAudioData() { const n = Math.round(this.sampleRate * 0.3), d = new Float32Array(n); for (let i = 40; i < n; i++) d[i] = Math.sin(i * 0.1) * 0.5; return Promise.resolve({ sampleRate: this.sampleRate, length: n, duration: n / this.sampleRate, getChannelData: () => d }); }
        startRendering() { return Promise.resolve(this.createBuffer(1, this.length, this.sampleRate)); } }
      const g = globalThis, had = { window: g.window, fetch: g.fetch };
      g.window = { OfflineAudioContext: OAC }; g.fetch = async (u) => { urls.push(u); return missing.has(u.split('/').pop().replace('.mp3', '')) ? { ok: false, status: 404 } : { ok: true, arrayBuffer: async () => new ArrayBuffer(8) }; };
      try { await S.bake(); await Promise.all([...S.recP.values()]); } finally { g.window = had.window; g.fetch = had.fetch; }
      return { S, urls };
    };
    { const { S, urls } = await bakeWith(new Set(['shot_rifle_1', 'shot_rifle_2', 'z_groan_2', 'ui_coin_1', 'ui_coin_2']), false), rifle = S.bank.get('shot_rifle'), groans = S.bank.get('z_groan').length;
      check(!S.recorded.has('shot_rifle') && rifle && rifle[0].sampleRate === SR && rifle.length === RECIPES.shot_rifle.n && S.bank.get('shot_pistol')[0].sampleRate === REC.shot_pistol.sr && groans === REC.z_groan.n - 1 && S.recorded.size === REC_ORDER.length - 2,
        `a sound whose files fail keeps its recipe (the rifle is baked at ${SR} Hz), and a missing take leaves the others (${groans} groans)`);
      check(!S.bank.has('ui_coin') && S.rec('ui_coin') === false && S.rec('ui_click') === true && urls.every((u) => /^audio\/[a-z_]+_\d\.mp3$/.test(u)) && !bad.length, 'an interface sound without its file plays its old tone, and the files load from the relative audio/ folder'); }
    { const { S } = await bakeWith(new Set(), true);
      check(S.bank.get('z_groan').length === 2 && S.bank.get('step_grass').length === 2 && S.recorded.size === REC_ORDER.length, 'phones keep two takes of each recording'); }
    { // the recorded score: a loop per mood, a calmer one when a file fails, nothing for the dead, one loop decoded on phones; without the calm loop it gives up
      const c = mkCtx(), out = c.createGain();
      const play = async (fails, keep, moods) => {
        const Sc = new Score(c, out, (n) => Promise.resolve(fails.includes(n) ? null : { buf: { duration: 60 }, a: 0, b: 60 }), keep), seen = [];
        for (const m of moods) { Sc.setMood(m, 5); for (let i = 0; i < 5; i++) { c.currentTime += 0.5; Sc.update(); await new Promise((r) => setTimeout(r, 0)); } seen.push(Sc.cur ? Sc.cur.name.slice(6) : '-'); }
        return { Sc, seen: seen.join(' > ') };
      };
      const a = await play([], 3, ['title', 'wave', 'boss', 'calm', 'dead', 'title']), b = await play(['music_boss'], 1, ['title', 'wave', 'boss']), d = await play(['music_calm'], 3, ['title', 'wave']);
      check(a.seen === 'calm > wave > boss > calm > - > calm' && a.Sc.on && b.seen === 'calm > wave > wave' && b.Sc.loops.size === 1 && d.Sc.dead && !d.Sc.cur && !bad.length,
        `the recorded score follows the mood (${a.seen}), a missing loop falls back to a calmer one (${b.seen}), phones keep one loop decoded, and without the calm loop it gives up`); }
  }
  // particles near the camera: none drawn within NEAR.hide, smaller up to NEAR.full, full size beyond; the flame's own
  // jet keeps its size (it starts at the nozzle by design)
  { const E = new Effects(scene), eye = new THREE.Vector3(0, 1.6, 0); E.eye = eye;
    const sizeAt = (d, flame = false) => {
      E.clear(); const p = new THREE.Vector3(0, 1.6, -d);
      if (flame) E.flame(p.clone().addScaledVector(new THREE.Vector3(0, 0, 1), 0.6), new THREE.Vector3(0, 0, -1), 0.001); else E.burst(p, 1, 0x6b5a3e, { speed: 0, life: 1, size: 0.1, grav: 0 });
      const P = E.parts.find((q) => q.on); P.p.copy(p); P.v.set(0, 0, 0); P.grav = 0; P.size = 0.1; P.grow = 0; P.life = P.max = 1;
      E.update(0); if (!E.pm.count) return 0; const m = new THREE.Matrix4(); E.pm.getMatrixAt(0, m); return new THREE.Vector3().setFromMatrixScale(m).x; };
    const near = sizeAt(NEAR.hide * 0.6), mid = sizeAt((NEAR.hide + NEAR.full) / 2), far = sizeAt(4), flame = sizeAt(0.3, true);
    check(near === 0 && mid > 0.03 && mid < 0.07 && Math.abs(far - 0.1) < 1e-6 && flame > 0.09,
      `a chip at the camera is not drawn, smaller near it, full size away; the flame keeps its size (${near}, ${mid.toFixed(3)}, ${far.toFixed(3)}, ${flame.toFixed(3)})`);
    E.clear(); }
  // tracers, impacts and holes: pooled
  { const E = new Effects(scene); E.ground = ground; const hits = []; E.onImpact = (p, wood) => hits.push(wood);
    const n0 = scene.children.length, a = new THREE.Vector3(CAMP.x, 2, CAMP.z), b = new THREE.Vector3(CAMP.x + 40, 1, CAMP.z);
    for (const g of ['pistol', 'smg', 'shotgun', 'rifle']) { E.gun = g; for (let i = 0; i < 30; i++) { E.tracer(a, b); E.muzzle(a); E.impact(b, i % 2 === 1, i % 3); } }
    const flying = E.tracers.filter((m) => m.visible).length; for (let i = 0; i < 30; i++) E.update(1 / 60);
    check(scene.children.length === n0 && flying > 0 && E.tracers.every((m) => !m.visible) && E.holes.count <= 32 && hits.length === 40, `tracers fly and vanish, holes and impacts come from fixed pools (${flying} tracers in flight, ${hits.length} impact sounds for 120 bullets)`);
    E.clear(); }
  // impacts by surface (looks only): the ground gets a hole and a dust cloud, a wall a hole turned to its face and plaster
  // dust, a drum sparks and a dent; a zombie hit a mist that is red only with Blood on; all from fixed pools
  { const E = new Effects(scene); E.ground = ground; E.eye = new THREE.Vector3(CAMP.x, 1.6, CAMP.z + 30); const sounds = []; E.onImpact = (p, w) => sounds.push(w);
    const at = new THREE.Vector3(CAMP.x, 1.2, CAMP.z), nrm = new THREE.Vector3(0, 0, 1), dir = new THREE.Vector3(0, 0, -1);
    E.impact(at, false, 0, { surf: 'ground', dir }); const g1 = [E.holeList.filter((h) => h.on).length, E.decalList.filter((d) => d.on).length];
    E.impact(at, true, 0, { surf: 'wall', dir, normal: nrm }); const w1 = E.decalList.find((d) => d.on), wq = new THREE.Vector3(0, 0, 1).applyQuaternion(w1.q);
    E.impact(at, false, 0, { surf: 'metal', dir, normal: nrm }); const sp = E.sparkList.filter((k) => k.on).length;
    const puffs = E.puffList.filter((p) => p.on).length;
    for (let k = 0; k < 400; k++) E.impact(at, k % 2 === 1, k % 3, { surf: ['ground', 'wall', 'metal'][k % 3], dir, normal: nrm });
    const pooled = E.decalList.length === 48 && E.puffList.length === 72 && E.sparkList.length === 60;
    for (let k = 0; k < 20; k++) E.update(1 / 30);
    const drawn = E.puffs.geometry.drawRange.count, decals = E.decals.count;
    const mistOf = (blood, kind) => { E.clear(); E.blood = blood; E.hit(at, dir, { kind }); const p = E.puffList.find((q) => q.on); return p.col; };
    const off = mistOf(false), on = mistOf(true), spit = mistOf(false, 'spitter'); E.blood = true;
    check(g1[0] === 1 && g1[1] === 0 && wq.distanceTo(nrm) < 1e-6 && w1.p.z > at.z && sp >= 8 && puffs >= 4 && sounds.slice(0, 3).join() === 'false,true,false' && pooled &&
      drawn > 0 && decals > 0 && decals <= 48 && off.r < off.g * 1.4 && on.r > on.g * 3 && spit.g > spit.r,
      `impacts: a hole in the ground, a hole on a wall turned to its face, sparks off a drum, dust clouds, pooled (${decals} wall holes, ${drawn} clouds drawn); a hit's mist red only with Blood on`);
    E.clear(); }
  // the face a bullet hit: two rays beside it find a slanted wall's plane; at an edge it faces back along the shot
  { const plane = new THREE.Plane(new THREE.Vector3(1, 0, 1).normalize(), -5), ray = new THREE.Ray(), hitP = new THREE.Vector3();
    const cast = (o, d, t0, t1) => { ray.set(o, d); const p = ray.intersectPlane(plane, hitP); if (!p) return -1; const t = p.distanceTo(o); return t >= t0 && t <= t1 ? t : -1; };
    const o = new THREE.Vector3(0, 1.5, 0), d = new THREE.Vector3(0.2, -0.05, 1).normalize(), t = cast(o, d, 0, 50);
    const n = wallNormal(o, d, t, cast, new THREE.Vector3()), edge = wallNormal(o, d, t, () => -1, new THREE.Vector3());
    check(t > 0 && n.distanceTo(plane.normal.clone().negate()) < 1e-3 && Math.abs(edge.y) < 1e-9 && edge.dot(d) < 0, `a bullet hole turns to the wall it hit (${n.toArray().map((v) => v.toFixed(2))}), and at an edge faces back along the shot`);
  }
  // volumetric light (looks only): cones under the lamps above 1.2 m and the flashlight's beam on Medium and High, nothing
  // on Low; a cone follows its lamp's light, fog and rain make it stronger
  { const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(); sc.add(cam);
    const torch = new THREE.SpotLight(0xffffff, 0); cam.add(torch); torch.position.set(0.3, -0.25, 0); cam.add(torch.target); torch.target.position.set(0, 0, -10);
    const lamps = [{ type: 'lamp', x: 0, y: 5, z: 0, cur: 1 }, { type: 'flood', x: 10, y: 7, z: 0, cur: 0.5 }, { type: 'lantern', x: 20, y: 1, z: 0, cur: 1 }, { type: 'lamp', x: 30, y: 0.9, z: 0, cur: 1 }];
    const low = new LightBeams(sc, GFX.low, lamps, () => 0, cam, torch), med = new LightBeams(sc, GFX.medium, lamps, () => 0, cam, torch);
    med.update(1, 200, 0.8); const k1 = med.cones.material.uniforms.uK.value, I = Array.from(med.aI.array); med.update(2, 200, 0); const k2 = med.cones.material.uniforms.uK.value;
    check(GFX.low.beams === false && GFX.medium.beams && GFX.high.beams && !low.on && !low.cones && !low.beam && med.cones.count === 2 && I[0] === 1 && I[1] === 0.5 &&
      Math.abs(k1 - BEAMS.lamp) < 1e-9 && k2 > k1 && med.beam.parent === cam && !med.beam.visible && med.bI.array[0] === 0,
      'volumetric light: cones under the tall lamps, the beam on the camera, brighter in fog, off with the flashlight, none on Low'); }
}

// ---------------------------------------------------------------- collision: trunks, props, water (src/collision.js)
{
  const C = new Colliders({ x0: -100, x1: 100, z0: -100, z1: 100 });
  C.addCircle(0, 0, 0.5, 'tree'); const bid = C.addBox(10, 0, 2, 0.5, Math.PI / 4, 'prop');
  const p = { x: 0.3, z: 0.1 }; C.resolve(p, 0.35);
  check(Math.abs(Math.hypot(p.x, p.z) - 0.85) < 1e-3, 'a body walking into a trunk stops at its bark and keeps its side');
  // a turned box: points along its long axis are inside, across it only within its thickness
  const along = { x: 10 + Math.cos(Math.PI / 4) * 1.8, z: -Math.sin(Math.PI / 4) * 1.8 }, across = { x: 10 + Math.sin(Math.PI / 4) * 1.2, z: Math.cos(Math.PI / 4) * 1.2 };
  check(C.blocked(along.x, along.z, 0.1) && !C.blocked(across.x, across.z, 0.3) && bid >= 0, 'turned boxes block along their length and not beyond their thickness');
  const q = { ...along }; C.resolve(q, 0.35); check(!C.blocked(q.x, q.z, 0.34), 'a body inside a box is pushed out of it in one step');
  // two trunks with a gap a body cannot fit through: it settles in the notch without shaking
  const T2 = new Colliders({ x0: -20, x1: 20, z0: -20, z1: 20 }); T2.addCircle(-0.8, 0, 0.5); T2.addCircle(0.8, 0, 0.5);
  const b = { x: 0, z: -2 }, path = [];
  for (let i = 0; i < 120; i++) { b.z += 0.05; T2.resolve(b, 0.35); path.push(b.z); }
  const shake = path.slice(60).reduce((m, z, i, a) => Math.max(m, i ? Math.abs(z - a[i - 1]) : 0), 0);
  check(b.z < 0 && shake < 1e-6 && !T2.blocked(b.x, b.z, 0.3), `a gap too narrow stops the body in front of it without jitter (${(0.6).toFixed(1)} m gap, 0.7 m body)`);
  const W2 = new Colliders({ x0: -20, x1: 20, z0: -20, z1: 20 }); W2.addCircle(-1, 0, 0.3); W2.addCircle(1, 0, 0.3);
  const w = { x: 0, z: -2 }; for (let i = 0; i < 120; i++) { w.z += 0.05; W2.resolve(w, 0.35); }
  check(w.z > 3.5, 'a 1.4 m gap between two trees is wide enough to walk through');
  check(T2.segBlocked({ x: 0, z: -3 }, { x: 0, z: 3 }, 0.35) && !T2.segBlocked({ x: 3, z: -3 }, { x: 3, z: 3 }, 0.35), 'segBlocked sees the trunks across a path and nothing beside them');
  const fr = T2.free(0.8, 0, 0.4); check(fr && !T2.blocked(fr.x, fr.z, 0.4) && Math.hypot(fr.x - 0.8, fr.z) < 1.6, 'free() finds the nearest open spot next to a solid');
  // shapes from a built piece: walls and posts are solid; a roof, a lamp head and litter are not; a barrel is round
  const A = new Colliders({ x0: -50, x1: 50, z0: -50, z1: 50 }), bx = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
  const n = A.addPiece([bx(4, 2.4, 0.15, 0, 1.2, 0), bx(4.4, 0.2, 3, 0, 2.6, 0), bx(0.1, 0.1, 0.1, 1, 0.05, 1), new THREE.CylinderGeometry(0.3, 0.3, 0.9, 8).translate(0, 0.45, 2), bx(0.12, 3.5, 0.12, -3, 1.75, 0), bx(0.6, 0.3, 0.6, -3, 3.6, 0)], 20, 20, Math.PI / 2);
  check(n === 3 && A.count.box === 2 && A.count.circle === 1, `a piece gives a wall, a lamp post and a round barrel; the roof, the lamp head and litter are not solid (${A.count.box} boxes, ${A.count.circle} circles)`);
  check(A.blocked(20, 18.2, 0.2) && !A.blocked(21.5, 20, 0.2) && A.blocked(22, 20, 0.1), 'the piece\'s shapes turn with it (a wall along x becomes a wall along z)');
  check(BAND[0] > 0.2 && BAND[1] < 1.9 && TREE_R.kapok > TREE_R.palm && TREE_KINDS.every((k) => TREE_R[k] > 0) && TREE_KINDS.length === 16, `only the body band (knees to head) is solid; every tree type has a trunk size (${TREE_KINDS.length} kinds)`);
  // the real island: a forest walk, a vehicle and the shore
  const gS = new Ground(track); gS.solids = new Colliders(gS.B);
  const ox = CAMP.x + 6, oz = CAMP.z + 6; gS.solids.addCircle(ox + 0.3, oz + 3, 0.6, 'tree'); gS.solids.addBox(ox + 6, oz + 3, 2.2, 1, 0, 'car');
  const P = new Player(scene, gS); P.spawn(ox, oz, 0);
  for (let i = 0; i < 120; i++) P.update(dt, { mx: 0, mz: 1 });
  check(!gS.solids.blocked(P.pos.x, P.pos.z, 0.34) && P.pos.z > oz + 5, `the player walking into a trunk slides round it and carries on (${(P.pos.z - oz).toFixed(1)} m forward)`);
  P.spawn(ox + 6, oz - 2, 0); let inCar = 0; for (let i = 0; i < 120; i++) { P.update(dt, { mx: 0, mz: 1, sprint: true }); if (gS.solids.blocked(P.pos.x, P.pos.z, 0.34)) inCar++; }
  check(inCar === 0 && P.pos.z < oz + 3, 'sprinting at a car stops at its side');
  // the shore: whatever way you walk you stop in shallow water, never under it and never off the island
  let worst = 0, off = 0; const B = gS.B;
  for (let k = 0; k < 16; k++) { P.spawn(CAMP.x, CAMP.z, (k / 16) * Math.PI * 2); for (let i = 0; i < 60 * 40; i++) { P.update(1 / 30, { mx: 0, mz: 1, sprint: true }); worst = Math.max(worst, gS.depth(P.pos.x, P.pos.z)); if (!gS.inside(P.pos.x, P.pos.z, 0)) off++; } }
  check(worst < DEEP_DEPTH && off === 0, `walking out to sea in 16 directions stops in the shallows (deepest ${worst.toFixed(2)} m, chest height is about 1.3 m) and never leaves the island`);
  // zombies: one chasing the player round a truck reaches him, never inside the truck
  const zp = new Player(scene, gS); zp.spawn(ox + 6, oz + 8, 0); const zz = new Zombie('walker', scene); zz.place(ox + 6, oz - 3, gS); zz.rise = 0; zz.speedMul = 1;
  let zin = 0, best = 1e9; for (let i = 0; i < 60 * 25; i++) { zp.update(dt, { mx: 0, mz: 0 }); zz.update(dt, zp, [zz], gS, () => {}, null, null, null); if (gS.solids.blocked(zz.pos.x, zz.pos.z, 0.3)) zin++; best = Math.min(best, zz.pos.distanceTo(zp.pos)); }
  check(zin === 0 && best < 2, `a zombie walks round a truck to the player, never through it (closest ${best.toFixed(1)} m)`);
}

// ---------------------------------------------------------------- zombie paths, spawns and the arena on the real island (with its forest)
{
  makeMaterials();
  const gN = new Ground(track); gN.solids = new Colliders(gN.B); gN.setHouses(houses); houses.addSolids(gN.solids);
  const tv = Date.now();
  buildVegetation(track, new THREE.Scene(), { trees: TREES.count, block: (x, z) => houses.treeBlock(x, z), onTree: (x, z, n, s) => gN.solids.addTrunk(x, z, TREE_R[n] * s) });
  gN.nav = new NavField(gN, houses);
  { // no two trunks leave a gap a body could be wedged in: they touch or stand TREE_GAP apart (addTrunk, as main.js)
    const all = gN.solids.S; let tight = 0, trunks = 0;
    for (let i = 0; i < all.length; i++) {
      const A = all[i]; if (A.k !== 0 || A.tag !== 'tree' || A.gone) continue; trunks++;
      for (const j of gN.solids.near(A.x, A.z, A.r + 2.3).slice()) { const B = all[j]; if (j <= i || B.k !== 0 || B.tag !== 'tree' || B.gone) continue; const g = Math.hypot(B.x - A.x, B.z - A.z) - A.r - B.r; if (g > 0 && g < TREE_GAP) tight++; }
    }
    const out = gN.solids.count.tight || 0;
    check(tight === 0 && out > 0 && out < TREES.count * 0.1 && trunks + out === TREES.count, `no two trunks leave a gap a body could be wedged in (${out} of ${TREES.count} trees left out and still counted, so the ground cover does not move; none closer than ${TREE_GAP} m unless touching)`);
  }
  const H0 = houses.list[0], home = H0.doorPoint('out', 2.4);
  const A = buildArena(gN, houses, home);
  console.log(`     forest ${gN.solids.count.circle} trunks in ${Date.now() - tv} ms; arena ${JSON.stringify(A.report)}`);
  check(A.problems.length === 0, `the arena round the safehouse passes its checks (open ${(A.report.open * 100).toFixed(0)}%, ${A.report.approaches}/8 approach directions, ${A.report.cover} cover, ${A.report.spawns} spawn points)${A.problems.length ? ': ' + A.problems.join('; ') : ''}`);
  check(A.spawns.every((p) => spawnOk(gN, p.x, p.z, houses) && gN.nav.cost(p.x, p.z) > 0), 'every arena spawn point is dry, free and has a walkable way to the door');
  // the flow field: cheap to rebuild, and following it from any spawn point reaches the door
  let tb = Date.now(); for (let i = 0; i < 8; i++) gN.nav.setGoal(home.x + (i % 2) * 2, home.z, true); const buildMs = (Date.now() - tb) / 8;
  gN.nav.setGoal(home.x, home.z, true);
  let reached = 0; const fl = { x: 0, z: 0 };
  for (const p of A.spawns) {
    const b = { x: p.x, z: p.z };
    for (let i = 0; i < 1200 && Math.hypot(b.x - home.x, b.z - home.z) > 1.5; i++) { const f = gN.nav.dir(b.x, b.z, fl); if (!f) break; b.x += f.x * 0.1; b.z += f.z * 0.1; gN.solids.resolve(b, 0.33); }
    if (Math.hypot(b.x - home.x, b.z - home.z) <= 1.6) reached++;
  }
  check(reached === A.spawns.length && buildMs < 60, `following the flow field from all ${A.spawns.length} spawn points reaches the door round the trees (one rebuild ${buildMs.toFixed(1)} ms, ${gN.nav.cellsTested} cells tested)`);
  // spawns anywhere on the island: always found, never in a trunk, the water, a house or on another zombie
  const P = new Player(scene, gN); P.maxHp = P.hp = 1e9; const cam = new THREE.Vector3(0, 0, 1); const rr = rng(5); let bad = 0, none = 0; const tiers = {}; const others = [];
  for (let k = 0; k < 160; k++) {
    let x, z; do { x = gN.B.x0 + rr() * (gN.B.x1 - gN.B.x0); z = gN.B.z0 + rr() * (gN.B.z1 - gN.B.z0); } while (!gN.dry(x, z) || houses.blocks(x, z, 1));
    P.spawn(x, z, rr() * 6.28); if (k % 10 === 0) { others.length = 0; gN.nav.setGoal(x, z, true); }
    const at = findSpawn(gN, P, cam, 30, 58, houses, others, A.spawns);
    if (!at) { none++; continue; } tiers[at.tier] = (tiers[at.tier] || 0) + 1;
    if (!gN.dry(at.x, at.z) || gN.solids.blocked(at.x, at.z, 0.6) || houses.near(at.x, at.z, 3.9) || others.some((o) => Math.hypot(o.pos.x - at.x, o.pos.z - at.z) < SPAWN_GAP - 1e-6)) bad++;
    others.push({ alive: true, pos: { x: at.x, z: at.z } });
  }
  check(bad === 0 && none === 0, `160 spawns all over the island: every one found and valid (tiers ${JSON.stringify(tiers)})`);
  // a full wave at the safehouse: the number spawned matches the wave, the horde walks round the trees to the player
  P.spawn(home.x, home.z, 0); gN.nav.setGoal(home.x, home.z, true);
  const W = waveSpec(12, rng(12)), queue = W.queue.slice(), Z = []; let gaps = 0;
  ZOMBIE_MODS.speed = 1;
  for (let t = 0; t < 40 * 30 && queue.length; t++) { const at = findSpawn(gN, P, cam, 30, 58, houses, Z, A.spawns); if (at) { const z = new Zombie(queue[0], scene); z.place(at.x, at.z, gN); Z.push(z); queue.shift(); } else gaps++; }
  check(Z.length === W.queue.length && !queue.length, `a wave of ${W.queue.length} spawns exactly ${Z.length} zombies (none lost, ${gaps} retries)`);
  let inside = 0, wet = 0, near = 0, relocated = 0; const dt2 = 1 / 30;
  for (let i = 0; i < 50 * 30; i++) {
    if (i % 8 === 0) gN.nav.setGoal(P.pos.x, P.pos.z);
    P.update(dt2, { mx: 0, mz: 0 });
    for (const z of Z) {
      if (!z.alive) continue; z.update(dt2, P, Z, gN, () => {}, houses, null, null);
      if (z.lost) { const at = findSpawn(gN, P, cam, 30, 58, houses, Z, A.spawns); if (at) { z.relocate(at.x, at.z, gN); relocated++; } }
      if (z.rise === 0 && gN.solids.blocked(z.pos.x, z.pos.z, 0.25)) inside++;
      if (gN.depth(z.pos.x, z.pos.z) > DEEP_DEPTH) wet++;
    }
  }
  for (const z of Z) if (z.alive && z.pos.distanceTo(P.pos) < 10) near++; else if (z.alive && !z.T.ranged && process.env.NAVDBG) console.log("far", z.type, z.pos.distanceTo(P.pos).toFixed(1), "via", z.viaField, "still", (z.stillT||0).toFixed(1), "cost", gN.nav.cost(z.pos.x, z.pos.z), "pos", z.pos.x.toFixed(1), z.pos.z.toFixed(1), "home", home.x.toFixed(1), home.z.toFixed(1));
  const spitters = Z.filter((z) => z.T.ranged).length, bloaters = Z.filter((z) => !z.alive).length;
  check(inside === 0 && wet === 0 && near + spitters + bloaters >= Z.length - 1, `the horde reaches the player round trunks and props (${near} of ${Z.length} within 10 m (the crowd packs round him) after 50 s, ${spitters} spitters keep their range, ${bloaters} burst, ${relocated} relocated); none inside a solid (${inside}) or in deep water (${wet})`);
  for (const z of Z) z.dispose && z.dispose();
  // fallbacks: with the whole ring round the player walled off, the arena's spawn points are used; with no
  // spawn points either, nothing is returned and the wave keeps that zombie queued (it is never dropped)
  { const gB = new Ground(track); gB.solids = new Colliders(gB.B); gB.setHouses(houses); const c = A.spawns[0]; const P2 = new Player(scene, gB);
    P2.spawn(home.x, home.z, 0); gB.solids.addCircle(home.x, home.z, 58 * 1.3 + 1, 'wall'); // covers both rings
    let far = null; for (let k = 0; k < 360 && !far; k++) { const a = k * 0.0175, x = home.x + Math.sin(a) * 82, z = home.z + Math.cos(a) * 82; if (spawnOk(gB, x, z, houses)) far = { x, z }; }
    const t3 = findSpawn(gB, P2, cam, 30, 58, houses, null, [far]), t0 = findSpawn(gB, P2, cam, 30, 58, houses, null, []);
    check(far && t3 && t3.tier === 3 && t3.x === far.x && t0 === null, `a walled-off ring falls back to the arena's spawn points (tier ${t3 && t3.tier}); with none left it waits instead of placing a zombie badly`); }
}

// ---------------------------------------------------------------- performance: zombie pose updates by distance
{
  const p = new Player(scene, ground); p.spawn(CAMP.x, CAMP.z, 0); p.maxHp = p.hp = 1e9;
  const at = (d) => { const z = new Zombie('walker', scene); z.place(CAMP.x + d, CAMP.z, ground); z.rise = 0; z.speedMul = 0; z.poses = 0; return z; };
  const zs = [10, 30, 55].map(at), walk0 = zs.map((z) => z.walkT);
  for (let i = 0; i < 90; i++) for (const z of zs) z.update(1 / 60, p, zs, ground, () => {}, null, null, null);
  const rate = zs.map((z, i) => (z.walkT - walk0[i]) / 1.5);
  check(zs[0].poses === 90 && zs[1].poses === 45 && zs[2].poses === 30 && Math.abs(rate[2] - rate[0]) < 0.35 * rate[0], `zombies past ${ANIM_NEAR} m pose every 2nd frame, past ${ANIM_FAR} m every 3rd, and still move at the same pace (${zs.map((z) => z.poses).join('/')} poses in 90 frames)`);
  { let meshes = 0, slots = 0; zs[0].rig.root.traverse((o) => { if (o.isMesh) { meshes++; slots = o.geometry.groups.length; } }); check(meshes === 1 && zs[0].rig.mesh.isSkinnedMesh && slots <= 4, `a zombie is one skinned mesh (${slots} material groups, so ${slots} draw calls instead of 12)`); }
  const z = zs[2]; z.poses = 0; z.fl.vx = 2; for (let i = 0; i < 6; i++) z.update(1 / 60, p, zs, ground, () => {}, null, null, null);
  check(z.poses === 6, 'a far zombie that is hit flinches at the full frame rate');
  for (const q of zs) q.dispose && q.dispose();
}

// ---------------------------------------------------------------- phone controls (src/touch.js, no browser needed)
{
  const z = stickVector(5, 5, 64), full = stickVector(0, -200, 64), half = stickVector(40, 0, 64);
  check(z.mag === 0 && Math.abs(full.y - 1) < 1e-9 && full.x === 0 && half.x > 0 && half.x < 1 && half.y === 0, `stick: a dead zone in the middle, full speed at the rim, up is forward (half push right: ${half.x.toFixed(2)})`);
  check(lookScale(1, 'third') > lookScale(1, 'first') && Math.abs(lookScale(2, 'first') - 2 * lookScale(1, 'first')) < 1e-12 && lookScale(1, 'first', 0.5) < lookScale(1, 'first'), 'look: the sensitivity setting scales the turn, third person turns a little faster, aiming turns slower');
  // a fake page: buttons on the right, the stick on the left; three fingers at once
  const W = 800, H = 400, mk = (t) => ({ dataset: { t }, classList: { add() {}, remove() {}, toggle() {} }, style: { setProperty() {} }, closest() { return this; } });
  const btns = ['fire', 'aim', 'reload', 'jump', 'nade', 'swap', 'sprint', 'use', 'lock', 'pause'].map(mk), L = {};
  const base = { ...mk(''), firstChild: { style: {} }, getBoundingClientRect: () => ({ left: 30, top: 250, width: 128, height: 128 }) };
  const root = { style: { setProperty() {} }, classList: { toggle() {} }, set innerHTML(v) {}, querySelector: () => base, querySelectorAll: () => btns, addEventListener: (k, fn) => { L[k] = fn; } };
  globalThis.window = { innerWidth: W, innerHeight: H };
  globalThis.document = { elementFromPoint: (x, y) => (x > 700 && y > 300 ? btns[0] : x > 700 && y < 60 ? btns[9] : { closest: () => null }) };
  const taps = []; const T = new TouchControls(root, {}, (n, d) => taps.push(n + (d ? '+' : '-')));
  const ev = (list) => ({ preventDefault() {}, changedTouches: list.map(([identifier, clientX, clientY]) => ({ identifier, clientX, clientY })) });
  L.touchstart(ev([[1, 94, 314]])); check(T.move.mag === 0 && T.fingers.size === 0, 'phone controls ignore touches before a run starts');
  T.setEnabled(true); T.setLayout({});
  L.touchstart(ev([[1, 94, 314]])); L.touchmove(ev([[1, 94, 250]]));             // finger 1: the stick, pushed up
  L.touchstart(ev([[2, 500, 150]])); L.touchmove(ev([[2, 530, 140]]));            // finger 2: look
  L.touchstart(ev([[3, 750, 350]]));                                              // finger 3: fire
  const [lx, ly] = T.takeLook();
  check(T.move.y > 0.8 && lx === 30 && ly === -10 && T.held.fire && taps.includes('fire+'), `three fingers at once: walk (${T.move.y.toFixed(2)}), look (${lx},${ly} px) and fire`);
  L.touchmove(ev([[3, 760, 340]])); const [fx] = T.takeLook();
  L.touchend(ev([[3, 760, 340]])); L.touchend(ev([[1, 94, 250]]));
  check(fx === 10 && !T.held.fire && taps.includes('fire-') && T.move.mag === 0 && T.fingers.size === 1, 'dragging on Fire aims; lifting a finger lets go of only its own control');
  L.touchstart(ev([[4, 750, 30]])); L.touchmove(ev([[4, 700, 60]]));
  check(T.takeLook()[0] === 0 && taps.includes('pause+'), 'pressing a button never turns the camera');
  T.setEnabled(false); check(T.fingers.size === 0 && T.move.mag === 0 && !T.held.fire, 'stopping the run lets go of every finger');
  // a thumb that lands away from the fixed stick (centre 94, 314, radius 64) gets the stick under it: no lurch
  T.setEnabled(true); T.setLayout({}); L.touchstart(ev([[6, 200, 200]])); const lurch = T.move.mag, moved = base.style.transform;
  L.touchmove(ev([[6, 200 + 64 * 2, 200]])); const pulled = T.move.x, follow = T.stick && T.stick.cx > 200;
  L.touchend(ev([[6, 328, 200]]));
  check(STICK.recenter > 1 && lurch === 0 && /translate/.test(moved) && pulled > 0.99 && follow && base.style.transform === '' && T.move.mag === 0, `stick: a thumb away from it brings the stick along instead of lurching, and a long slide pulls it (${pulled.toFixed(2)})`);
  L.touchstart(ev([[7, 100, 320]])); const near = T.stick && T.stick.cx === 94 && T.stick.cy === 314; L.touchend(ev([[7, 100, 320]]));
  check(near, 'stick: a thumb on the stick uses it where it is');
  T.setLayout({ left: true }); T.setEnabled(true); L.touchstart(ev([[5, 94, 314]])); check(!T.stick && T.looks.has(5), 'left-handed layout moves the stick to the right side');
  check(LAYOUT_DEFAULTS.size === 1 && LAYOUT_DEFAULTS.left === false && LAYOUT_DEFAULTS.floating === false, 'phone layout defaults: normal size, stick on the left, fixed in place');
  delete globalThis.window; delete globalThis.document;
}

// ---------------------------------------------------------------- performance: pool, far trees, start-up grid
{
  const a = takeZombieRig(3, 1.1, 'runner'); a.armL.rotation.x = 1.2; a.root.scale.setScalar(1.1); a.setSlot(0, new THREE.MeshBasicMaterial());
  const built = poolStats.built; releaseZombieRig(a);
  const b = takeZombieRig(3, 0.9, 'runner');
  check(b === a && poolStats.built === built && Math.abs(b.root.scale.x - 0.9) < 1e-6, 'a finished zombie hands its rig back and the next one of that look reuses it (no new build)');
  const q0 = b.rest.find((r) => r[0] === b.armL)[2]; check(b.armL.quaternion.equals(q0) && b.mesh.material[0] === b.defaults[0], 'a reused rig is back in its rest pose with its own skin (no left-over flash or arm swing)');
  releaseZombieRig(b);
  const W = zombieWarmer(['walker']); let steps = 0; while (W.step()) steps++;
  check(W.done() && steps === VARIANTS - 1, 'the warm-up builds the walker looks one per frame before play (' + (steps + 1) + ' steps)');
  // the shader compile while loading puts one zombie of each kind in the scene and takes them away again
  { const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(), off = zombieWarmer(KINDS).stage(sc, cam), n1 = sc.children.length; off();
    check(n1 === KINDS.length && sc.children.length === 0, `the shader warm-up stages one zombie of each of the ${KINDS.length} kinds and takes them away (${n1} staged, ${sc.children.length} left)`); }
  // the shared-vertex key (a number, for speed) groups vertices exactly as the text key before it, so no look changed
  // (values on the mm grid, a hair off it and on the half-mm ties, of both signs: 1.0005 is stored a hair under 1.0005)
  const vals = [0, -0, 1e-5, -1e-5, 0.0004, -0.0004, 0.0005, -0.0005, 0.0015, -0.0015, 0.0625, -0.0625, 1.0005, -1.0005, 1, -1, 1.001, 2.4999, 15.999];
  let sd = 12345; const rnd = () => (sd = (sd * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (let i = 0; i < 40000; i++) { const g = Math.round((rnd() - 0.5) * 16000) / 1000, r = rnd(); vals.push(r < 0.3 ? g : r < 0.6 ? g + (rnd() < 0.5 ? 0.0005 : -0.0005) : g + (rnd() - 0.5) * 2e-3); }
  const byText = new Map(), byKey = new Map(), txt = (x, y, z) => `${x.toFixed(3)},${y.toFixed(3)},${z.toFixed(3)}`; let differ = 0;
  for (const v of vals) { const t = txt(v, 0.5, -v), k = posKey(v, 0.5, -v); if (byText.has(t) && byText.get(t) !== k) differ++; if (byKey.has(k) && byKey.get(k) !== t) differ++; byText.set(t, k); byKey.set(k, t); }
  check(differ === 0, `the zombie builder's vertex key groups vertices exactly as the old text key did (${vals.length} places, ${differ} grouped differently)`);
}
{
  const P = makePlants(); let ok = true, worst = '';
  for (const [k, T] of Object.entries(P.trees)) {
    const f = T.gFar, lo = T.gLo; f.computeBoundingBox(); lo.computeBoundingBox();
    const tris = f.attributes.position.count / 3, hf = f.boundingBox.max.y, hl = lo.boundingBox.max.y;
    const wf = f.boundingBox.max.x - f.boundingBox.min.x, wl = lo.boundingBox.max.x - lo.boundingBox.min.x;
    const good = tris <= 42 && Math.abs(hf - hl) / hl < 0.05 && wf / wl > 0.45 && wf / wl < 1.3;
    if (!good) { ok = false; worst += k + ' '; }
  }
  check(ok, 'far trees: every kind has a stand-in of at most 42 triangles, as tall as its low version and about as wide ' + worst);
}
{
  const T = getTrail(track), g = T.grid; let near = 0, same = 0;
  for (let k = 0; k < 4000; k++) {
    const gi = (k * 7919) % g.gw, gj = (k * 104729) % g.gh, px = g.x0 + gi * g.G, pz = g.z0 + gj * g.G;
    let best = 0, bd = 1e18; for (let i = 0; i < T.N; i += 2) { const d = (T.x[i] - px) ** 2 + (T.z[i] - pz) ** 2; if (d < bd) { bd = d; best = i; } }
    if (bd > 40 * 40) continue; near++; if (g.idx[gj * g.gw + gi] === best) same++;
  }
  check(near > 300 && same === near, 'start-up: the bucketed trail grid finds the same nearest road sample as a full scan (' + same + '/' + near + ' cells near the road)');
}

// ---------------------------------------------------------------- gameplay extras (src/gameplay.js, src/haptics.js)
{
  const N = applyDifficulty(rulesFor('classic'), 'normal'), B0 = rulesFor('classic');
  check(N.zombieHp === B0.zombieHp && N.zombieSpeed === B0.zombieSpeed && N.coinMul === B0.coinMul && N.zombieDmg === 1, 'difficulty Normal leaves every rule as it was');
  const H = applyDifficulty(rulesFor('classic'), 'hard'), E = applyDifficulty(rulesFor('classic'), 'easy'), Dd = applyDifficulty(rulesFor('daily'), 'hard'), J = applyDifficulty(rulesFor('classic'), 'nonsense');
  check(H.zombieHp > 1 && H.zombieDmg > 1 && H.coinMul > 1 && E.zombieHp < 1 && E.zombieDmg < 1 && E.coinMul < 1 && Dd.difficulty === 'normal' && Dd.zombieDmg === 1 && J.difficulty === 'normal', 'Hard is tougher and pays more, Easy softer and pays less; the daily and unknown values stay Normal');
  check(waveSpec(8, rng(3), H).hpMul > waveSpec(8, rng(3), N).hpMul, 'Hard zombies get more health through the wave table');
  check(CLASSES.none && !CLASSES.none.speed && !CLASSES.none.med && CLASSES.medic.med === 50 && CLASSES.engineer.buildCost === 0.5 && CLASSES.scout.speed > 1, 'classes: None changes nothing; Medic, Engineer and Scout each have their perk');
}
{
  let c = 1; for (let i = 0; i < 160 * 10; i++) c = batteryStep(c, 0.1, { on: true, night: true, inHouse: false, resting: false });
  const flat = c; for (let i = 0; i < 25 * 10; i++) c = batteryStep(c, 0.1, { on: true, night: true, inHouse: true, resting: false });
  let d = 0.5; for (let i = 0; i < 100; i++) d = batteryStep(d, 0.1, { on: true, night: false, inHouse: false, resting: false });
  check(flat === 0 && c === 1 && d === 0.5 && torchLevel(0, 1) === 0 && torchLevel(0.8, 1) === 1 && torchLevel(0.05, 1) < 1, 'flashlight battery: flat after about 150 s of night, full after 20 s in a house, no drain by day, flickers when low');
}
{
  const fake = (x, z, kind = 'walker') => ({ alive: true, rise: 0, pos: new THREE.Vector3(x, 0, z), T: TYPES[kind], size: TYPES[kind].scale });
  const pos = new THREE.Vector3(0, 0, 0), zs = [fake(0, 1.5), fake(0, -1.5), fake(1.2, 1.2), fake(0, 4)];
  const got = meleeTargets(pos, 0, zs).map((h) => zs.indexOf(h.z));
  check(got.includes(0) && got.includes(2) && !got.includes(1) && !got.includes(3), 'melee reaches the zombies in front within about 2 m, not behind you or further off');
  const z = new Zombie('walker', scene); z.place(CAMP.x, CAMP.z + 1.6, ground); z.rise = 0; z.face = Math.PI;
  const hp = z.hp; z.damage(MELEE.dmg, new THREE.Vector3(0, 0, 1)); z.knock.addScaledVector(new THREE.Vector3(0, 0, 1), MELEE.knock * z.T.knock);
  check(hp - z.hp === MELEE.dmg && z.knock.z > 5 && z.alive, `a slash takes ${MELEE.dmg} off a walker and shoves it back (it takes ${Math.ceil(hp / MELEE.dmg)} slashes to drop one)`);
  z.dispose();
}
{
  const p = new Player(scene, ground); p.spawn(CAMP.x, CAMP.z, 0);
  for (let i = 0; i < 10; i++) p.update(1 / 60, { mx: 0, mz: 0 });
  const x0 = p.pos.clone(); check(p.roll(0, 1) && p.safe && !p.roll(0, 1), 'a dodge roll starts, keeps you safe at first, and cannot be chained');
  for (let i = 0; i < Math.round(ROLL.time * 60) + 2; i++) p.update(1 / 60, { mx: 0, mz: 0 });
  const moved = p.pos.distanceTo(x0); check(moved > 2.5 && moved < 6 && !p.safe && !p.rolling && p.rollCool > 0, `the roll carries you ${moved.toFixed(1)} m forward, then cools down`);
  p.hp = 20; for (let i = 0; i < 120; i++) p.update(1 / 60, { mx: 0, mz: 1 });
  check(p.inj > 0.9 && p.grime > 0.3 && p.mat && p.mat.color.g < 0.9, 'badly hurt: the survivor limps, breathes hard and gets dirty and bloody (looks only)');
  const sp = p.speed; p.hp = 100; for (let i = 0; i < 120; i++) p.update(1 / 60, { mx: 0, mz: 1 });
  check(Math.abs(p.speed - sp) < 0.05, 'the limp never changes how fast you move');
}
{
  const C = new Colliders(ground.B), x = CAMP.x + 30, z = CAMP.z + 30;
  const id = C.addBox(x, z, 1.2, 0.2, 0.3, 'barricade'), id2 = C.addCircle(x + 6, z, 0.5, 'tree');
  const o = { x: x - 5 * Math.sin(0.3), y: ground.height(x, z) + 1, z: z - 5 * Math.cos(0.3) }, d = new THREE.Vector3(Math.sin(0.3), 0, Math.cos(0.3));
  const t = C.rayHit(o, d, 0, 20, ground), over = C.rayHit({ ...o, y: o.y + 2 }, d, 0, 20, ground);
  check(Math.abs(t - 4.8) < 0.05 && over < 0, `cover: a bullet at chest height stops at a barricade (${t.toFixed(2)} m), one over its top flies on`);
  check(C.remove(id) && !C.blocked(x, z, 0.3) && C.rayHit(o, d, 0, 20, ground) < 0 && C.blocked(x + 6, z, 0.3) && !C.remove(id), 'a shape taken away no longer blocks or stops bullets; the rest stay');
  const W = new Weapon('rifle'), cam2 = new THREE.PerspectiveCamera(); cam2.position.set(o.x, o.y, o.z); cam2.lookAt(o.x + d.x, o.y, o.z + d.z);
  const zz = new Zombie('walker', scene); zz.place(x + d.x * 3, z + d.z * 3, ground); zz.rise = 0; zz.face = 0.3 + Math.PI;
  C.addBox(x, z, 1.2, 0.2, 0.3, 'barricade');
  const ctx = (solids) => ({ cam: cam2, ground, zombies: [zz], muzzle: cam2.position.clone(), fx, sfx, houses: null, solids, t0: 0.2 });
  const open = W.fire(ctx(null)); W.cool = 0; const cover = W.fire(ctx(C));
  check(open && open.length === 1 && cover && cover.length === 0, 'cover mode on: the barricade takes the bullet; cover off (the default): it hits the zombie behind as before');
  zz.dispose();
}
{
  const gN = new Ground(track); gN.solids = new Colliders(gN.B); const nav = new NavField(gN, null);
  const x = CAMP.x + 20, z = CAMP.z - 10, Bs = new Barricades(scene, gN.solids, nav);
  nav.setGoal(x, z + 6, true); const before = nav.cost(x, z - 3);
  const b = Bs.add({ x, z, yaw: 0 }, gN); nav.setGoal(x, z + 6, true); const after = nav.cost(x, z - 3);
  check(before > 0 && after > before && gN.solids.blocked(x, z, 0.3), `zombies path round a barricade (${before} m to the goal, ${after} m with it in the way)`);
  check(Bs.gap(b, x, z - 0.5, 0.4) < 0 && Bs.gap(b, x, z - 2, 0.4) > 0, 'a zombie pressed against a barricade is touching it; one 2 m away is not');
  let broke = false; for (let i = 0; i < 100 && !broke; i++) broke = Bs.hit(b, 10);
  nav.setGoal(x, z + 6, true);
  check(broke && Bs.list.length === 0 && !gN.solids.blocked(x, z, 0.3) && nav.cost(x, z - 3) === before, `after ${BARRICADE.hp / 10} walker-sized blows it breaks and the way is open again`);
  // taking one down: the player within reach of the planks on either side finds it, one a step further does not;
  // half the price comes back, less as it wears; removed, the way is open again
  const t = Bs.add({ x, z, yaw: 0 }, gN), r = BARRICADE.hz + 0.35 + BARRICADE.reach;
  check(Bs.nearest(x, z - r + 0.1) === t && Bs.nearest(x + 0.5, z + r - 0.1) === t && Bs.nearest(x, z - r - 0.1) === null && Bs.nearest(x + BARRICADE.hx + 1.4, z) === null, `standing within ${BARRICADE.reach} m of a barricade's planks (either side) finds it to take down; further away nothing`);
  const full = barricadeRefund(25, t); t.hp = t.max / 4; const worn = barricadeRefund(25, t); t.hp = 0;
  check(full === 12 && worn === 3 && barricadeRefund(25, t) === 0 && barricadeRefund(13, { hp: 600, max: 630 }) === 6, `taking it down gives back half its price (${full} of 25), less when worn (${worn} at a quarter), none when broken`);
  t.hp = t.max; Bs.remove(t); nav.setGoal(x, z + 6, true);
  check(Bs.list.length === 0 && !gN.solids.blocked(x, z, 0.3) && nav.cost(x, z - 3) === before && Bs.nearest(x, z - 0.8) === null, 'a barricade taken down leaves the way open');
  const H = new Barricades(scene, gN.solids, nav), spot = H.spot(x, z, 0, gN, null, []);
  check(spot && Math.abs(Math.hypot(spot.x - x, spot.z - z) - BARRICADE.dist) < 1e-6 && H.spot(0, 790, 0, gN, null, []) === null, 'a barricade goes 2.4 m ahead on dry land, never out at sea');
}
{
  const fl = { x: 0, z: 20 }, pl = { pos: new THREE.Vector3(0, 0, 0) }, z = (x, zz, kind = 'walker') => ({ alive: true, pos: new THREE.Vector3(x, 0, zz), T: TYPES[kind] });
  check(lureFor(z(0, 30), fl, pl) === fl && lureFor(z(0, 3), fl, pl) === null && lureFor(z(0, 60), fl, pl) === null && lureFor(z(0, 30, 'boss'), fl, pl) === null && lureFor(z(0, 30), null, pl) === null,
    'a flare draws zombies within 32 m of it, but not one already on you, not the boss, and not once it is out');
  const waves = []; for (let n = 1; n <= 30; n++) if (objectiveWave(n, n % 10 === 0)) waves.push(n + objectiveKind(n)[0]);
  check(waves.join(',') === '3c,7r,11c,15r,19c,23r,27c' && objectiveReward('cache', 7) === 48, 'bonus objectives come on waves 3, 7, 11... (never a boss wave), cache and radio in turn: ' + waves.join(' '));
}
{
  const Hp = new Haptics(); check(!Hp.setup(false) && !Hp.fire('hurt', 1000), 'haptics: nothing on a computer');
  const buzz = []; globalThis.navigator ??= {}; const old = globalThis.navigator.vibrate; Object.defineProperty(globalThis.navigator, 'vibrate', { value: (p) => buzz.push(p), configurable: true, writable: true });
  const Hp2 = new Haptics(); Hp2.setup(true); Hp2.fire('hurt', 1000); Hp2.fire('kill', 1030); Hp2.fire('blast', 1100); Hp2.on = false; Hp2.fire('hurt', 2000);
  check(buzz.length === 2 && buzz[0] === 25 && Array.isArray(buzz[1]), 'haptics on a phone browser: vibrate, at most one buzz every 70 ms, and none when turned off');
  Object.defineProperty(globalThis.navigator, 'vibrate', { value: old, configurable: true, writable: true });
}

// ---------------------------------------------------------------- character: zombies' wounds, looks, unlocks, emotes
{
  const rnd = Math.random; Math.random = () => 0.1; // every chance comes up
  const z = new Zombie('walker', scene); z.place(CAMP.x + 5, CAMP.z, ground); z.rise = 0;
  z.damage(z.maxHp * 0.35, new THREE.Vector3(0, 0, 1), false, 0.55);
  check(z.crawl && z.alive, 'a heavy shot to the legs leaves a walker crawling');
  const pl = { pos: new THREE.Vector3(CAMP.x - 15, 0, CAMP.z), vel: new THREE.Vector3(), hp: 100 }; pl.pos.y = ground.height(pl.pos.x, pl.pos.z);
  const x0 = z.pos.clone(); for (let i = 0; i < 60; i++) z.update(1 / 30, pl, [z], ground, () => {}, null, null, null);
  const head = z.headPoint(new THREE.Vector3()).y - z.pos.y, crawlSpeed = z.pos.distanceTo(x0) / 2;
  check(head < 0.6 && crawlSpeed < TYPES.walker.speed * 0.6 && crawlSpeed > 0.1, `a crawler moves at ${crawlSpeed.toFixed(2)} m/s (a walker: about ${TYPES.walker.speed}) with its head ${head.toFixed(2)} m off the ground`);
  z.damage(z.maxHp * 0.4, new THREE.Vector3(0, 0, 1), false, 1.25);
  check(z.armLost && (z.rig.armL.scale.x < 0.01 || z.rig.armR.scale.x < 0.01), 'a heavy body shot tears an arm off');
  const B = new Zombie('brute', scene); B.place(CAMP.x + 8, CAMP.z, ground); B.rise = 0; B.damage(B.maxHp * 0.5, null, false, 0.55); B.damage(B.maxHp * 0.4, null, false, 1.2);
  check(!B.crawl && !B.armLost, 'brutes (and the boss) never lose a limb or crawl');
  Math.random = rnd;
  const rig = z.rig, key = rig.key; z.dispose(); B.dispose();
  let back = null; for (let i = 0; i < 300 && !back; i++) { const t = new Zombie('walker', scene); if (t.rig === rig) back = t; else t.dispose(); }
  check(back && back.rig.armL.scale.x === 1 && back.rig.armR.scale.x === 1 && !back.crawl, 'a pooled rig comes back with both arms, and the new zombie walks');
  if (back) back.dispose();
  const looks = new Set(); for (let v = 8; v < VARIANTS; v++) looks.add(buildZombieRig(v, 1, 'walker').key);
  check(VARIANTS === 12 && looks.size === 4, 'walkers have 12 looks now (hazmat crews and soldiers among them)');
}
{
  const sv = { owned: [], mLevel: {}, best: 0 };
  check(missionsCompleted(sv) === 0 && syncUnlocks(sv).length === 0, 'no missions done: nothing unlocked');
  sv.mLevel = { kills: 2, heads: 1 }; const got = syncUnlocks(sv).map((o) => o.id);
  check(got.join() === 'mohawk' && sv.owned.includes('mohawk') && !sv.owned.includes('beret') && buyOutfit(sv, 'beret').reason === 'locked', '3 missions done unlock the mohawk; the beret waits for 8 and cannot be bought');
  sv.best = 10; check(skinUnlocked(sv, 'standard') && skinUnlocked(sv, 'woodland') && !skinUnlocked(sv, 'gold'), 'gun skins unlock by best wave: Woodland at 10, Gold at 20');
  const M = gunMaterials(), c0 = M.metal.color.getHex(); setGunSkin('gold'); const gold = M.metal.color.getHex(); setGunSkin('standard');
  check(gold !== c0 && M.metal.color.getHex() === c0 && setGunSkin('nope') === 'standard', 'a gun skin recolours every gun; Standard puts the original colours back');
  let ok = true; for (const hair of ['mohawk', 'afro']) for (const face of ['goatee', 'bandage']) for (const hat of ['none', 'beret', 'helmet']) { try { disposeRig(buildSurvivorRig({ ...DEFAULT_AVATAR, hair, face, hat })); } catch (e) { ok = false; } }
  check(ok && cleanAvatar({ hair: 'mohawk', face: 'bandage', hat: 'beret' }).hair === 'mohawk', 'new hair (mohawk, afro), faces (goatee, bandage) and the beret build with any hat');
  const p = new Player(scene, ground); p.setEmote('wave'); for (let i = 0; i < 30; i++) p.idle(1 / 30, true); const mid = !!p.emote;
  for (let i = 0; i < 90; i++) p.idle(1 / 30, true);
  check(EMOTES.length === 3 && mid && p.emote === null, 'main-page emotes (wave, salute, cheer) play once and end');
}

// ---------------------------------------------------------------- second chance, one-time tips
{
  const base = { wave: 5, mode: 'classic', revived: false, coins: 0, adReady: true };
  const o = reviveOffer(base);
  check(o && o.ad && !o.coins && o.cost === reviveCost(5), 'second chance: offered with an ad; the coin price shows even when you cannot pay yet');
  check(!reviveOffer({ ...base, revived: true }) && !reviveOffer({ ...base, mode: 'daily' }) && !reviveOffer({ ...base, wave: REVIVE.from - 1 }), 'no second chance twice in a run, in the daily challenge, or before wave 3');
  check(!reviveOffer({ ...base, adReady: false }) && reviveOffer({ ...base, adReady: false, coins: 9999 }).coins, 'no ad and too few coins: no offer; enough coins: the coins alone');
  check(reviveCost(10) > reviveCost(3), 'a revive costs more later in a run');
  const p = new Player(scene, ground); p.maxHp = 100; p.hp = 0; p.deathT = 1.2;
  p.revive(REVIVE.hp, REVIVE.shield);
  check(p.hp === 50 && p.deathT === 0 && p.safe, 'revived: half health, standing, and nothing hurts for a moment');
  for (let i = 0; i < Math.round(REVIVE.shield * 60) + 2; i++) p.update(1 / 60, { mx: 0, mz: 0 });
  check(!p.safe, 'the cover after a revive wears off');
}
{
  const sv = { tips: ['junk'], tipsOn: undefined }; initTips(sv);
  check(sv.tipsOn === true && Object.keys(sv.tips).length === 0, 'old saves get tips on and none seen');
  const T = new Tips(sv), said = [];
  const say = (t) => said.push(t);
  check(!T.show('knife', false, say), 'no tip in the first seconds of a run');
  T.update(5); check(T.show('knife', false, say) && said[0].includes('V'), 'the knife tip shows with the key on a computer');
  check(!T.show('roll', false, say), 'tips keep a gap between them');
  T.update(TIP_GAP + 0.1); check(!T.show('knife', false, say), 'a tip never shows twice');
  check(!T.show('roll', true, say, true), 'no tip over another message');
  check(T.show('roll', true, say) && said[1].includes('Tap Roll'), 'on a phone the tip names the button');
  sv.tipsOn = false; T.update(99); check(!T.show('grenade', false, say), 'Settings > Tips off: no tips');
  check(Object.keys(TIPS).every((k) => TIPS[k](true) && TIPS[k](false)), 'every tip has words for phones and computers');
}
// ---- the first-run tutorial: a new save starts it, a played one is past it; each step is done by doing it
{ const fresh = {}; initTips(fresh); const vet = { best: 4 }; initTips(vet); const runOnly = { metrics: { runs: 1 } }; initTips(runOnly); const odd = { tut: 99 }; initTips(odd);
  check(fresh.tut === 0 && vet.tut === TUTORIAL.length && runOnly.tut === TUTORIAL.length && odd.tut === TUTORIAL.length, 'the tutorial starts on a new save only (an old save with a best wave or a run is past it)');
  const T = new Tutorial(fresh); T.begin({ moved: 0, shots: 0, searched: 2 });
  const seq = [T.update({ moved: 3, shots: 0, searched: 2 }), T.update({ moved: 6, shots: 0, searched: 2 }), T.update({ moved: 9, shots: 0, searched: 2 }), T.update({ moved: 9, shots: 1, searched: 2 }), T.update({ moved: 9, shots: 1, searched: 2 }), T.update({ moved: 9, shots: 1, searched: 3 })];
  check(seq.map((s) => (s ? s.id : '-')).join() === '-,move,-,shoot,-,search' && !T.active && fresh.tut === 3, `walking 5 m, a shot and a search finish the three steps in order (${seq.map((s) => (s ? s.id : '-')).join()})`);
  const s2 = {}; initTips(s2); s2.tipsOn = false; check(!new Tutorial(s2).active, 'Settings > Tips off: no tutorial');
  const s3 = {}; initTips(s3); const T3 = new Tutorial(s3); T3.skip(); check(!T3.active && s3.tut === TUTORIAL.length, 'Skip ends the tutorial for good');
  { const f = {}; initTips(f); const k = { kills: 3 }; initTips(k); const b = { best: 2 }; initTips(b); const r = { metrics: { runs: 2 } }; initTips(r); const d = { firstKill: true }; initTips(d);
    check(f.firstKill === false && k.firstKill === true && b.firstKill === true && r.firstKill === false && d.firstKill === true && FIRST_KILL.coins > 0, 'the first-kill bonus waits on a new save (or one with no kill yet); a save with a kill or a best wave is past it'); }
  const k = (a) => ({ up: 'Z', left: 'Q', down: 'S', right: 'D', use: 'F', wave: 'Enter' })[a];
  check(TUTORIAL[0].text(false, k).startsWith('Z Q S D') && TUTORIAL[2].text(false, k).includes('Hold F') && TUTORIAL[0].text(true).includes('stick') && TUTORIAL.every((s) => s.text(true) && s.text(false)) && /tap Start wave/.test(TUT_DONE(true)) && /press N/.test(TUT_DONE(false)),
    'the tutorial names the player\'s own keys on a computer and the buttons on a phone'); }
// ---- the version: one place (package.json), the same in the game, Android and iOS; signing keys never in git
{ const pkg = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  check(SEMVER.test(pkg.version) && Number.isInteger(pkg.buildNumber) && pkg.buildNumber >= 1 && VERSION === pkg.version && BUILD === pkg.buildNumber, `src/version.js matches package.json (${VERSION}, build ${BUILD}): run npm run version:sync if not`);
  check(bump('1.2.3', 'patch') === '1.2.4' && bump('1.2.3', 'minor') === '1.3.0' && bump('1.2.3', 'major') === '2.0.0' && bump('1.2.3', 'build') === '1.2.3' && versionFile('2.0.1', 7).includes("VERSION = '2.0.1'") && versionFile('2.0.1', 7).includes('BUILD = 7'), 'a version bump: patch, minor, major, or the build number only');
  const gradle = fs.readFileSync(new URL('../android/app/build.gradle', import.meta.url), 'utf8');
  check(/versionCode appPkg\.buildNumber/.test(gradle) && /versionName appPkg\.version/.test(gradle) && /signingConfig signingConfigs\.release/.test(gradle), 'Android takes its version from package.json and signs a release with the upload key when there is one');
  const pbx = new URL('../ios/App/App.xcodeproj/project.pbxproj', import.meta.url); let iosOk = true;
  if (fs.existsSync(pbx)) { const t = fs.readFileSync(pbx, 'utf8'); iosOk = [...t.matchAll(/MARKETING_VERSION = ([^;]+);/g)].every((m) => m[1] === pkg.version) && [...t.matchAll(/CURRENT_PROJECT_VERSION = ([^;]+);/g)].every((m) => +m[1] === pkg.buildNumber); }
  check(iosOk && iosProject('MARKETING_VERSION = 1.0;\nCURRENT_PROJECT_VERSION = 1;', '1.4.0', 9) === 'MARKETING_VERSION = 1.4.0;\nCURRENT_PROJECT_VERSION = 9;', 'the iOS project has the same version and build');
  const ign = fs.readFileSync(new URL('../android/.gitignore', import.meta.url), 'utf8');
  check(['*.jks', '*.keystore', 'keystore.properties'].every((p) => ign.split(/\r?\n/).includes(p)), 'signing keys and their passwords are git-ignored'); }
// ---- the fire's spark budget: a few fires spark fully, a crowd shares the budget (half on Low)
{ const r1 = emberRate(1), r20 = emberRate(20), low = emberRate(20, true);
  check(r1 === FIRE_FX.each && r20 * 20 <= FIRE_FX.budget + 1e-9 && Math.abs(low - r20 * FIRE_FX.lowK) < 1e-9 && emberRate(0) === FIRE_FX.each, `fire sparks stay within budget (1 fire: ${r1}/s, 20 fires: ${r20.toFixed(1)}/s each, Low: ${low.toFixed(2)})`); }

// ---------------------------------------------------------------- midgame ads, local counters
{
  check(midgameOk({ sdk: true, adWatched: false, playT: MIDGAME.minPlay }) && !midgameOk({ sdk: true, adWatched: true, playT: 999 }) && !midgameOk({ sdk: true, adWatched: false, playT: 30 }) && !midgameOk({ sdk: false, adWatched: false, playT: 999 }), 'a midgame ad only before a Retry after 90 s of play, never after a rewarded ad, never without the SDK');
  const sv = { metrics: { runs: 3, revAd: -1, junk: 9 } }; initMetrics(sv);
  check(sv.metrics.runs === 3 && sv.metrics.revAd === 0 && !('junk' in sv.metrics) && METRIC_KEYS.every((k) => Number.isInteger(sv.metrics[k])), 'local counters are cleaned on load');
}

// ---------------------------------------------------------------- climber
{
  const vault = (type, tag, top) => {
    const gC = new Ground(track); gC.solids = new Colliders(gC.B);
    const id = gC.solids.addBox(CAMP.x + 5, CAMP.z, 0.25, 14, 0, tag); if (top !== undefined) gC.solids.S[id].top = top;
    const p = new Player(scene, gC); p.spawn(CAMP.x, CAMP.z, 0);
    const z = new Zombie(type, scene); z.place(CAMP.x + 11, CAMP.z, gC); z.rise = 0; z.speedMul = 1;
    let maxLift = 0, bites = 0;
    for (let i = 0; i < 60 * 7; i++) { p.update(dt, { mx: 0, mz: 0 }); z.update(dt, p, [z], gC, () => bites++); maxLift = Math.max(maxLift, z.lift || 0); }
    const out = { crossed: z.pos.x < CAMP.x + 4.6, maxLift, bites, lift: z.lift }; z.dispose(); return out;
  };
  const cb = vault('climber', 'barricade'), wb = vault('walker', 'barricade'), cw = vault('climber', 'wall'), cc = vault('climber', 'car', 1.2);
  check(cb.crossed && cb.bites > 0 && wb.crossed === false, `a climber vaults a barricade and reaches you; a walker is stopped by it`);
  check(cb.maxLift > 1.2 && cb.lift === 0, `it rises over the top (${cb.maxLift.toFixed(2)} m) and drops down the far side`);
  check(!cw.crossed && cc.crossed, 'walls (and anything taller than 1.6 m) still stop it; a car-height shape does not');
  check(INTRO[8] === 'climber' && !waveSpec(7).queue.includes('climber') && waveSpec(8).queue[1] === 'climber' && waveSpec(14, () => 0.97).queue.includes('climber'), 'climbers first come at wave 8 and stay in the mix after');
  const fresh = { best: 2, missions: [] }, vet = { best: 9, missions: [] }, cm = MISSIONS.find((m) => m.id === 'climber');
  check(!cm.when(fresh) && cm.when(vet), 'the Climber mission is only dealt once you have reached wave 8');
}

// ---------------------------------------------------------------- the second boss: the Howler (wave 20, 40, ...)
{
  check(bossFor(10) === 'boss' && bossFor(20) === 'howler' && bossFor(30) === 'boss' && bossFor(40) === 'howler', 'boss waves alternate: the Abomination at 10 and 30, the Howler at 20 and 40');
  const w20 = waveSpec(20), w10 = waveSpec(10);
  check(w20.bossKind === 'howler' && w20.queue.includes('howler') && !w20.queue.includes('boss') && w10.queue.includes('boss') && TYPES.howler.boss, 'wave 20 brings the Howler instead of the Abomination (a boss bar, rewards and music all the same)');
  const hw = approach('howler', 6, 13);
  check(hw.ev.windup >= 1 && hw.ev.leap >= 1 && hw.ev.land >= 1 && hw.dist < 4 && hw.z.leapH === 0, `it crouches, leaps at you from range and lands beside you (${hw.dist.toFixed(1)} m, ${hw.ev.leap} leap)`);
  const ph2 = field((p) => {
    const z = new Zombie('howler', scene); z.place(CAMP.x + 4, CAMP.z, ground); z.rise = 0; z.hp = z.maxHp * 0.5; const n = {}; let called = 0;
    const e = new Proxy({}, { get: (_, k) => (...a) => { n[k] = (n[k] || 0) + 1; if (k === 'howl') called = a[1]; } });
    for (let i = 0; i < 60 * 4; i++) { p.update(dt, { mx: 0, mz: 0 }); z.update(dt, p, [z], ground, () => {}, null, null, e); }
    z.dispose(); return { n, called, phase: z.phase };
  });
  check(ph2.phase === 2 && ph2.n.phase === 1 && ph2.n.howl >= 1 && ph2.called === TYPES.howler.call.n, 'below 60% it enters phase 2 and howls for the pack');
}

// ---------------------------------------------------------------- danger arrows and subtitles
{
  const zz = (x, z, o = {}) => ({ alive: true, rise: 0, pos: { x, z }, ...o });
  const list = [zz(0, 5), zz(0, -3), zz(4, 0), zz(-2, 0.5), zz(0, -7.5), zz(0, -2, { rise: 1 }), zz(1, -1, { alive: false }), zz(0, -20)];
  const t = threats(0, 0, 0, list);
  check(t.length === THREAT.max && t[0].k > t[1].k && t.every((a) => Math.abs(a.ang) >= THREAT.fov), 'danger arrows: the nearest zombies out of view, closest first, at most three');
  check(!threats(0, 0, 0, [zz(0, 3)]).length && !threats(0, 0, 0, [zz(0, -12)]).length && !threats(0, 0, 0, [zz(0, -2, { lured: true })]).length, 'none for a zombie in view, one far off, or one busy at a flare');
  const behind = threats(0, 0, 0, [zz(0, -2)])[0], right = viewAngle(0, 0, 0, -3, 0);
  check(Math.abs(Math.abs(behind.ang) - Math.PI) < 1e-6 && sideOf(right) === 'to the right' && sideOf(-right) === 'to the left' && sideOf(behind.ang) === 'behind you' && sideOf(0.1) === 'ahead', 'arrow angles match the hurt arc (+ is to the right)');
  const C = new Captions();
  check(C.say(false, 'walker', 0) === '' && C.say(true, 'walker', Math.PI) === 'Groaning behind you' && C.say(true, 'walker', 0) === '', 'subtitles: off by default, say where a sound came from, and do not repeat it at once');
  C.update(CAP_GAP + 0.1);
  check(C.say(true, 'walker', 0) === 'Groaning ahead' && C.say(true, 'boss', 1) === 'The Abomination roars to the right' && C.say(true, 'nope') === '', 'the same sound may show again after a gap; unknown sounds say nothing');
  const sv = {}; initAlerts(sv); const sv2 = { threatArrows: false, subs: true }; initAlerts(sv2);
  check(sv.threatArrows === true && sv.subs === false && sv2.threatArrows === false && sv2.subs === true, 'danger arrows on and subtitles off by default; saved choices kept');
}

// ---------------------------------------------------------------- app saves (Capacitor Preferences)
{
  check(pickSave(null, null, null) === null && pickSave(null, 'n', 'l') === 'n' && pickSave('s', 'n', 'l') === 's' && pickSave(null, null, 'l') === 'l', 'the CrazyGames save wins, then the app\'s native copy, then localStorage');
  check(nativePrefs(null) === null && nativePrefs({}) === null && nativePrefs({ Capacitor: { isNativePlatform: () => false, Plugins: { Preferences: {} } } }) === null, 'no native store in a browser');
  const store = {}, local = {}, sets = [];
  const Pref = { get: async ({ key }) => ({ value: key in store ? store[key] : null }), set: ({ key, value }) => { sets.push(key); store[key] = value; return Promise.resolve(); } };
  const mkWin = () => ({ Capacitor: { isNativePlatform: () => true, Plugins: { Preferences: Pref } }, localStorage: { getItem: (k) => (k in local ? local[k] : null), setItem: (k, v) => { local[k] = v; } }, matchMedia: () => ({ matches: true }) });
  globalThis.window = mkWin(); local['islandOutbreak.save'] = JSON.stringify({ coins: 77 });
  await Platform.init(); const s1 = Platform.load();
  check(s1.coins === 77 && JSON.parse(store['islandOutbreak.save']).coins === 77, 'an app update moves an old localStorage save into the native store');
  Platform.save({ coins: 90 }); delete local['islandOutbreak.save']; // the system cleared the web view's storage
  globalThis.window = mkWin(); Platform._nativeRaw = null; await Platform.init();
  check(Platform.load().coins === 90 && sets.length === 2, 'every save also goes to the native store, so a cleared web view loses nothing');
  delete globalThis.window; Platform._prefs = null; Platform._nativeRaw = null;
}

// ---------------------------------------------------------------- Playgama Bridge (src/sdk.js, tools/playgama-zip.mjs)
{
  check(detectSdk(null) === 'off' && detectSdk({ CrazyGames: { SDK: {} } }) === 'crazygames' && detectSdk({ bridge: { initialize() {} }, CrazyGames: { SDK: {} } }) === 'playgama', 'the Playgama Bridge on the page is found (and wins over a CrazyGames script)');
  check(bridgeRaw('{"a":1}') === '{"a":1}' && bridgeRaw({ a: 1 }) === '{"a":1}' && bridgeRaw(null) === null && bridgeRaw('') === null, 'a save from Bridge storage reads as text or as parsed JSON');
  const H = {}, sets = [], shows = [], sent = [], local = {}, prog = [], order = [], tracked = []; let hold = null, verAtInit;
  const B = {
    EVENT_NAME: { AUDIO_STATE_CHANGED: 'a', PAUSE_STATE_CHANGED: 'p', INTERSTITIAL_STATE_CHANGED: 'i', REWARDED_STATE_CHANGED: 'r' },
    initialize: async () => { verAtInit = B.gameVersion; }, device: { type: 'tablet' },
    analytics: { send: (n, d) => tracked.push([n, d]) }, player: { isAuthorized: true, name: 'Tester', photos: ['https://example.com/a.png'] },
    setGameLoadingProgress: (p) => { prog.push(p); order.push('progress'); },
    platform: { isAudioEnabled: false, sendMessage: (m) => { sent.push(m); order.push(m); }, on: (e, h) => { H[e] = h; } },
    storage: { get: async () => [JSON.stringify({ coins: 40 })], set: (k, v) => { sets.push(v[0]); return new Promise((res) => { hold = res; }); } },
    advertisement: { isInterstitialSupported: true, isRewardedSupported: true, on: (e, h) => { H[e] = h; }, showRewarded: () => shows.push('r'), showInterstitial: () => shows.push('i') },
  };
  globalThis.window = { bridge: B, localStorage: { getItem: (k) => local[k] ?? null, setItem: (k, v) => { local[k] = v; } }, matchMedia: () => ({ matches: false }) };
  Platform.loadingProgress(0.02); // before the Bridge is initialised: no SDK call yet
  await Platform.init();
  Platform.loadingProgress(0.456); Platform.loadingProgress(1.7);
  check(Platform.kind === 'playgama' && Platform.ok && Platform.device === 'tablet' && Platform.user.name === 'Tester' && Platform.user.pic === '' && Platform.noEsc && !Platform.ownAdTimer, 'Playgama: the Bridge starts first; device and player name come from it (no picture from another site), no Esc, no ad timer of our own');
  check(Platform.load().coins === 40 && Platform.muted(), 'Playgama: the save is read from Bridge storage, and the platform\'s sound state at start is kept');
  Platform.loadingStop(); Platform.loadingStop();
  check(sent.join() === 'game_ready', 'Playgama: game_ready is sent once, when loading stops');
  Platform.loadingProgress(0.5); // after game_ready: nothing more
  check(prog.join() === '46,100,100' && order.join() === 'progress,progress,progress,game_ready', `Playgama: the loading progress goes to the Bridge as 0-100, only after it is initialised, reaches 100 before game_ready and stops after it (${prog.join()})`);
  Platform.save({ coins: 41 }); Platform.save({ coins: 42 }); Platform.save({ coins: 43 });
  check(sets.length === 1 && !Object.keys(local).length, 'Playgama: one Bridge write at a time, and never localStorage');
  hold(); await new Promise((r) => setTimeout(r, 0));
  check(sets.length === 2 && JSON.parse(sets[1]).coins === 43, 'Playgama: saves made during a write fold into one write of the newest state');
  hold(); await new Promise((r) => setTimeout(r, 0));
  let pausedTo = null, mute = null; Platform.onPause((p) => { pausedTo = p; }); Platform.onSettings((s) => { mute = s.muteAudio; });
  H.p(true); H.a(true);
  check(pausedTo === true && mute === false, 'Playgama: the platform\'s pause and sound events reach the game');
  // q: what the game was told (quiet / sound); atAsk and showing: the same right at the request, before any state
  const ad = async (type, states) => { const q = []; const p = Platform.ad(type, (on) => q.push(on ? 'quiet' : 'sound')); const atAsk = q.join(), showing = Platform.adShowing; for (const s of states) H[type === 'rewarded' ? 'r' : 'i'](s); return [await p, q.join(), atAsk, showing]; };
  const [r1, q1, a1, sh1] = await ad('rewarded', ['loading', 'opened', 'closed']), early = Platform.lastAdStarted, [r2, q2] = await ad('rewarded', ['loading', 'opened', 'rewarded', 'closed']);
  const [r3, q3] = await ad('rewarded', ['loading', 'failed']), none = Platform.lastAdStarted, [i1, qi] = await ad('midgame', ['opened', 'closed']), [i2] = await ad('midgame', ['failed']);
  check(early === true && none === false, 'Playgama: the game can tell an ad stopped early from no ad at all (the second chance card says which)');
  check(!r1 && r2 && !r3 && i1 && !i2 && shows.join() === 'r,r,r,i,i', 'Playgama: a rewarded ad pays only after \'rewarded\' (closed early or failed: nothing)');
  check(a1 === 'quiet' && sh1 && [q1, q2, q3, qi].every((q) => q === 'quiet,sound') && !Platform.adShowing, 'Playgama: the game goes quiet as it asks for an ad (before the platform says it opened) and its sound comes back once the ad is over, also when it fails');
  B.advertisement.isRewardedSupported = false; const [r4, q4] = await ad('rewarded', []);
  check(!r4 && !Platform.rewardedOk() && shows.length === 5 && q4 === '', 'Playgama: no rewarded ad is asked for where the platform has none (and the sound is left alone)');
  check(midgameOk({ sdk: true, adWatched: false, playT: 5, own: false }) && !midgameOk({ sdk: true, adWatched: false, playT: 5 }) && !midgameOk({ sdk: true, adWatched: true, playT: 5, own: false }), 'Playgama: the Bridge spaces interstitials (no minimum play time of ours there); never right after a rewarded one');
  check(Platform.bloodDefault === false, 'Playgama: Blood starts off for a player who never chose (its QA files blood as sensitive content)');
  check(verAtInit === GAME_VERSION && /^\d+\.\d+\.\d+-b\d+$/.test(GAME_VERSION), `Playgama: the game's version (${GAME_VERSION}) is on the Bridge before initialize, so its error reports and events carry it`);
  Platform.track('run_started', { mode: 'classic' });
  check(tracked.length === 1 && tracked[0][0] === 'run_started' && tracked[0][1].mode === 'classic', 'Playgama: the game\'s own events go to bridge.analytics.send');
  const an = B.analytics; delete B.analytics; let threw = false; try { Platform.track('run_started', {}); } catch (e) { threw = true; } B.analytics = an;
  check(!threw && tracked.length === 1, 'Playgama: a Bridge without the analytics module gets no event and the game goes on');
  delete globalThis.window;
  Object.assign(Platform, { kind: 'off', ok: false, env: 'off', device: 'desktop', user: null, _bridgeRaw: null, _ready: false, _adCb: null, _listening: false, _saving: false, _pending: null, adShowing: false });
  check(Platform.bloodDefault === true, 'off Playgama, Blood still starts on');
  { let threw = false; try { Platform.track('run_started', { mode: 'classic' }); } catch (e) { threw = true; } check(!threw && tracked.length === 1, 'off Playgama, no telemetry event goes anywhere'); }
  // telemetry (src/telemetry.js): bounded names and data, and the performance sample of the Playgama telemetry guide
  {
    const names = Object.keys(EVENTS);
    check(names.every((n) => /^[a-z]+(_[a-z0-9]+)*$/.test(n)) && ['tutorial_step', 'tutorial_completed', 'tutorial_skipped', 'run_started', 'run_ended', 'progression_started', 'progression_completed', 'progression_failed', 'performance_sample'].every((n) => names.includes(n)), 'telemetry: the funnel events have fixed snake_case names (a wave number never goes in a name)');
    check(!names.some((n) => ['game_ready', 'gameplay_30s', 'gameplay_60s', 'core_session_end'].includes(n)), 'telemetry: nothing the Bridge already records (session, game_ready, gameplay time) is sent again');
    const c = clean('progression_failed', { step_id: 'wave', step_index: 7, reason: 'brute', revived: true, duration_sec: 41.27, name: 'Tester', phase: 'a b', extra: { x: 1 }, mode: 'https://x.y/z' });
    { const k = clean('first_kill', { sec: 7.4, early: true, head: false, cause: 'pistol' }); check(JSON.stringify(k) === JSON.stringify({ sec: 7.4, early: true, head: false }), `telemetry: first_kill carries its second of play, whether it was the early zombie and a head shot (${JSON.stringify(k)})`); }
    check(JSON.stringify(c) === JSON.stringify({ step_id: 'wave', step_index: 7, duration_sec: 41.3, reason: 'brute', revived: true }), `telemetry: only the event's own fields go out, flat, as numbers, booleans or short words (no names, free text or URLs): ${JSON.stringify(c)}`);
    check(clean('level_3_done', {}) === null && clean('tutorial_completed', { a: 1 }) && !Object.keys(clean('tutorial_completed', { a: 1 })).length, 'telemetry: an unknown event is not sent; an event without fields carries nothing');
    check(waveType({ boss: true }) === 'boss' && waveType({ horde: true }) === 'horde' && waveType({ night: true }) === 'night' && waveType({}) === 'normal' && waveType(null, 'boss') === 'boss' && waveType(null, 'first') === 'normal', 'telemetry: wave_type comes from the wave (or, in a break, the reason for its length)');
    // 100 frames: 90 of 10 ms, 8 of 60 ms, one of 300 ms, one of 1200 ms
    const fr = [...Array(90).fill(10), ...Array(8).fill(60), 300, 1200], S = perfSample(fr, { window_ms: 4000, version: 'v', extra: { gfx: 'low' } });
    check(S.frame_count === 100 && S.active_ms === 2880 && S.window_ms === 4000 && S.target_fps === 60 && S.game_version === 'v' && S.gfx === 'low', 'telemetry: a performance sample counts the frames, the active and the wall-clock time, with the target and the version');
    check(S.frame_time_p50_ms === 10 && S.frame_time_p95_ms === 60 && S.frame_time_p99_ms === 300 && S.frame_time_max_ms === 1200 && S.fps_p10 === 100 && S.fps_avg === 34.7, `telemetry: frame-time percentiles and fps (p10 of fps from the 90th percentile of frame time): ${JSON.stringify([S.frame_time_p50_ms, S.frame_time_p95_ms, S.frame_time_p99_ms, S.fps_p10, S.fps_avg])}`);
    check(S.frames_over_50ms === 10 && S.frames_over_100ms === 2 && S.frames_over_250ms === 2 && S.frames_over_500ms === 1 && S.frames_over_1000ms === 1 && perfSample([]) === null, 'telemetry: the stutter counts per threshold (and no sample without frames)');
    check(EVENTS.performance_sample.every((k) => /^[a-z0-9_]+$/.test(k)) && Object.keys(S).every((k) => EVENTS.performance_sample.includes(k)), 'telemetry: every field of the sample is one the event lists, so none is dropped on the way');
    // the window: 16 ms frames, sent after 30 s of active play; inactive stretches and the frame after them never count
    let t = 0; const out = []; const T = new Telemetry((n, d) => out.push([n, d]), { version: GAME_VERSION, extra: () => ({ device: 'desktop' }), now: () => t });
    const run = (n, ms, active = true) => { for (let i = 0; i < n; i++) { t += ms; T.frame(ms, active); } };
    run(1, 16); run(1000, 16); // the first frame ever is dropped (it may hold the load)
    run(300, 16, false); t += 120000; T.gap(); run(1, 5000); // a pause, then a hidden tab: the frame after them is dropped
    check(!out.length && T.frames.length === 1000, `telemetry: frames of pause, menus and a hidden tab never count, nor the frame right after (${T.frames.length} kept)`);
    T.watchLongTasks(); T.longTask(80); T.contextLost();
    run(900, 16);
    check(out.length === 1 && out[0][0] === 'performance_sample' && out[0][1].frame_count === 1875 && out[0][1].window_ms > out[0][1].active_ms && out[0][1].game_version === GAME_VERSION && out[0][1].device === 'desktop', `telemetry: one sample per ~30 s of active play, over a wall-clock window that also holds the pauses (${JSON.stringify(out[0] && [out[0][1].frame_count, out[0][1].active_ms, out[0][1].window_ms])})`);
    check(out[0][1].long_task_count === 1 && out[0][1].long_task_max_ms === 80 && out[0][1].webgl_context_loss_count === 1, 'telemetry: long tasks and a lost WebGL context of the window go in the sample');
    run(100, 16); T.flush(); const n1 = out.length; run(700, 16); T.flush();
    check(n1 === 1 && out.length === 2 && out[1][1].long_task_count === 0 && out[1][1].webgl_context_loss_count === 0, 'telemetry: a run that ends sends what it measured once there are 10 s of play, with counts of that window only');
    const off = new Telemetry(() => out.push(1)); off.on = false; off.event('run_started', {}); for (let i = 0; i < 3000; i++) off.frame(16, true); off.flush(true);
    check(out.length === 2 && TELEMETRY.window === 30000, 'telemetry: switched off (the demo, or not on Playgama), it measures and sends nothing');
    const bad = new Telemetry(() => { throw new Error('transport'); }); let ok = true; try { bad.event('run_started', {}); } catch (e) { ok = false; }
    check(ok, 'telemetry: a transport that throws never breaks the game');
  }
  // CrazyGames: the same quiet from the request to the end, whether the ad plays, is stopped or never comes
  let cb = null; globalThis.window = { CrazyGames: { SDK: { ad: { requestAd: (t, c) => { cb = c; } } } } };
  Object.assign(Platform, { kind: 'crazygames', ok: true, adsOff: false, adblock: false });
  const cgAd = async (run) => { const q = []; const p = Platform.ad('rewarded', (on) => q.push(on ? 'quiet' : 'sound')); const atAsk = q.join(); run(cb); return [await p, q.join(), atAsk, Platform.lastAdStarted]; };
  const [c1, cq1, ca1, cs1] = await cgAd((c) => { c.adStarted(); c.adFinished(); }), [c2, cq2, ca2, cs2] = await cgAd((c) => c.adError('other'));
  check(c1 && cs1 && !c2 && !cs2 && ca1 === 'quiet' && ca2 === 'quiet' && cq1 === 'quiet,sound' && cq2 === 'quiet,sound', 'CrazyGames: the game goes quiet as it asks for an ad and gets its sound back when the ad ends or fails');
  delete globalThis.window;
  Object.assign(Platform, { kind: 'off', ok: false, adsOff: false, adblock: false });
  // the Playgama page: the Bridge script first in <head>, the CrazyGames SDK out, the config valid
  const page = playgamaHtml(fs.readFileSync(new URL('../public/index.html', import.meta.url), 'utf8')), head = page.slice(page.indexOf('<head>'), page.indexOf('</head>'));
  check(head.match(/<script\b[^>]*>/)[0] === `<script src="${BRIDGE}">` && !/crazygames-sdk/.test(page) && BRIDGE.includes('/v2/'), 'the Playgama page loads the Bridge v2 script first in <head>, and no CrazyGames SDK');
  check(JSON.parse(JSON.stringify(PG_CONFIG)).advertisement.minimumDelayBetweenInterstitial === 60, 'the Bridge config keeps the documented 60 s between interstitials');
  check(/<html lang="en" class="pgWait">/.test(page) && head.includes(`<style>${PG_WAIT_CSS}</style>`) && !/<html[^>]*pgWait/.test(fs.readFileSync(new URL('../public/index.html', import.meta.url), 'utf8')), 'the Playgama page stays blank until the Bridge is initialised (the CrazyGames page is not changed)');
  check(/classList\.remove\('pgWait'\)/.test(fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8')), 'boot() shows the Playgama page once the Bridge is initialised');
}

// ---------------------------------------------------------------- weekly mutators
{
  check(weekKey(new Date(2026, 11, 21)) === '2026-W52' && weekKey(new Date(2026, 11, 27)) === '2026-W52' && weekKey(new Date(2027, 0, 1)) === '2026-W53' && weekKey(new Date(2026, 0, 1)) === '2026-W01', 'weeks run Monday to Sunday (ISO weeks)');
  let same = 0, seen = new Set();
  for (let w = 0; w < 60; w++) { const d = new Date(2026, 0, 5 + w * 7), a = weeklyMutator(d), b = weeklyMutator(new Date(2026, 0, 5 + w * 7 + 6)), p = weeklyMutator(new Date(2026, 0, w * 7 - 2)); if (a !== b) same = -999; if (a === p) same++; seen.add(a.id); }
  check(same === 0 && seen.size === WEEKLY.length, 'one mutator all week, never the same two weeks running, and every one comes round');
  const H = rulesFor('classic', undefined, WEEKLY.find((m) => m.id === 'headhunter')), D = rulesFor('daily', '2026-12-19', WEEKLY[0]), B = rulesFor('nights', undefined, WEEKLY.find((m) => m.id === 'bloodthirst'));
  check(H.mutator === 'headhunter' && H.headAdd === 1 && H.dmgMul < 1 && Math.abs(H.coinMul - 1.25) < 1e-9 && D.mutator === null && B.noMed && B.lifesteal === 2 && Math.abs(B.coinMul - 2.4) < 1e-9, 'a mutator changes the rules and pays more coins; never in the daily challenge');
  const sv = { coins: 0, weekly: { week: '2026-W51', best: 12, claimed: true } }; initWeekly(sv, '2026-W52');
  check(sv.weekly.week === '2026-W52' && !sv.weekly.claimed && sv.weekly.best === 0 && sv.mutOn === false, 'a new week starts fresh (switched off until the player turns it on)');
  const got = [finishWeekly(sv, WEEKLY_GOAL - 1, '2026-W52'), finishWeekly(sv, WEEKLY_GOAL, '2026-W52'), finishWeekly(sv, WEEKLY_GOAL + 3, '2026-W52')];
  check(got.join() === `0,${WEEKLY_REWARD},0` && sv.coins === WEEKLY_REWARD && sv.weekly.best === WEEKLY_GOAL + 3, 'the weekly goal pays once a week');
}

// ---------------------------------------------------------------- gun mods and melee weapons
{
  const nMods = (g) => GUN_MODS.filter((m) => m.gun === g).length;
  check(nMods('pistol') === 4 && nMods('smg') === 4 && nMods('shotgun') === 3 && nMods('rifle') === 3 && new Set(GUN_MODS.map((m) => m.id)).size === GUN_MODS.length, 'three mods for each gun (four with the suppressor for the pistol and the SMG), every id different');
  { const sq = initShop({ coins: 5000, guns: ['smg'], gunMods: ['p_supp', 'm_supp'] }), per = gunMods(sq);
    const P = new Weapon('pistol', { per }), M = new Weapon('smg', { per }), R = new Weapon('rifle', { per }), P0 = new Weapon('pistol');
    check(P.G.noise === GUNS.pistol.noise * 0.5 && M.G.noise === GUNS.smg.noise * 0.5 && R.G.noise === GUNS.rifle.noise && P0.G.noise === GUNS.pistol.noise && P.G.dmg === P0.G.dmg,
      `a suppressor halves how far a shot is heard (pistol ${GUNS.pistol.noise} -> ${P.G.noise} m, SMG ${GUNS.smg.noise} -> ${M.G.noise} m), and changes nothing else`);
    const sv0 = initShop({ coins: 5000, guns: [] }); check(buyGunMod(sv0, 'm_supp').reason === 'locked' && buyGunMod(sv0, 'p_supp').ok, 'the SMG suppressor needs the SMG; the pistol one is for sale from the start'); }
  const sv = initShop({ coins: 5000, guns: [], gunMods: ['p_mag', 'p_mag', 'junk'], melees: ['bat', 'knife', 'x'], melee: 'machete' });
  check(sv.gunMods.join() === 'p_mag' && sv.melees.join() === 'bat' && sv.melee === 'knife', 'old or broken saves are cleaned (no doubles, unknown ids, or a melee weapon not owned)');
  check(buyGunMod(sv, 'r_barrel').reason === 'locked' && buyGunMod(sv, 'p_comp').ok && buyGunMod(sv, 'p_comp').reason === 'owned', 'a mod needs its gun; each is bought once');
  sv.guns.push('rifle'); buyGunMod(sv, 'r_barrel');
  const per = gunMods(sv), pis = new Weapon('pistol', { per }), smg = new Weapon('smg', { per }), rif = new Weapon('rifle', { per });
  check(pis.G.mag === GUNS.pistol.mag + 4 && pis.G.spread < GUNS.pistol.spread && Math.abs(pis.G.dmg - GUNS.pistol.dmg * 1.1) < 1e-9 && Math.abs(rif.G.dmg - GUNS.rifle.dmg * 1.2) < 1e-9 && smg.G.mag === GUNS.smg.mag && smg.G.spread === GUNS.smg.spread, 'fitted mods change only their own gun');
  const now = gunStats('pistol', { per }), base = gunStats('pistol', {});
  check(now.find((s) => s.id === 'mag').text === String(GUNS.pistol.mag + 4) && now.find((s) => s.id === 'acc').k > base.find((s) => s.id === 'acc').k, 'the Armory stats show the fitted mods');
  check(!equipMelee(sv, 'machete') && buyMelee(sv, 'machete').ok && sv.melee === 'machete' && equipMelee(sv, 'knife') && sv.melee === 'knife' && buyMelee(sv, 'knife').reason === 'unknown', 'melee weapons: bought once, then equipped; the knife is free');
  const K = meleeStats(MELEES[0]), Mc = meleeStats(MELEES[1]), B = meleeStats(MELEES[2]);
  check(K.dmg === MELEE.dmg && K.range === MELEE.range && Mc.dmg > K.dmg && Mc.cone > K.cone && B.range > K.range && B.knock > Mc.knock && B.stagger > K.stagger && meleeStats(null) === MELEE, 'the machete hits harder and wider; the bat reaches further and knocks harder');
  const zz = { alive: true, rise: 0, pos: new THREE.Vector3(0, 0, 2.6), T: { radius: 0.35, scale: 1 }, size: 1 };
  check(!meleeTargets(new THREE.Vector3(), 0, [zz]).length && meleeTargets(new THREE.Vector3(), 0, [zz], null, B).length === 1, 'the bat reaches a zombie the knife cannot');
}

// ---------------------------------------------------------------- keys a player can change (computers)
{
  const S = { keys: { grenade: 'KeyT', melee: 'KeyT', jump: 'Escape', up: 'Nope' } }; initKeys(S);
  check(S.keys.grenade === 'KeyT' && S.keys.melee === 'KeyV' && S.keys.jump === 'Space' && S.keys.up === 'KeyW' && KEY_ACTIONS.every((a) => S.keys[a.id]), 'saved keys are cleaned: no key twice, nothing reserved or unknown, the rest default');
  const S2 = { keys: defaultKeys() }; initKeys(S2);
  const sw = bindKey(S2, 'grenade', 'KeyV');
  check(sw.ok && sw.swapped === 'melee' && S2.keys.grenade === 'KeyV' && S2.keys.melee === 'KeyG', 'a key already in use swaps over: the other action takes the old key');
  check(!bindKey(S2, 'jump', 'Escape').ok && !bindKey(S2, 'jump', 'Digit1').ok && !bindKey(S2, 'nope', 'KeyK').ok && bindKey(S2, 'jump', 'KeyK').ok, 'Esc, Enter, Tab and 1 to 3 stay with the game');
  const L = keyLookup(S2.keys);
  check(L.get('KeyV') === 'grenade' && L.get('ArrowUp') === 'up' && L.get('ControlLeft') === 'roll' && L.get('ShiftRight') === 'sprint' && L.get('KeyK') === 'jump', 'the arrows, right Shift and left Ctrl always work too');
  check(keyName('KeyG') === 'G' && keyName('ShiftLeft') === 'Left Shift' && keyName('ControlRight') === 'Right Ctrl' && keyName('Digit4') === '4' && keyName('Space') === 'Space' && keyName('') === 'None', 'keys read as people name them');
  check(TIPS.grenade(false, (a) => keyName(S2.keys[a])).includes('Press V') && TIPS.grenade(false).includes('Press G'), 'tips name the chosen key');
}
// ---------------------------------------------------------------- phone buttons: safe taps and the player's own layout
{
  const W = 800, H = 400, mk = (t) => ({ dataset: { t }, classList: { s: new Set(), add(c) { this.s.add(c); }, remove(c) { this.s.delete(c); }, toggle(c, on) { if (on ?? !this.s.has(c)) this.s.add(c); else this.s.delete(c); }, contains(c) { return this.s.has(c); } }, style: { setProperty() {} }, closest() { return this; }, getBoundingClientRect: () => ({ left: 600, top: 200, width: 50, height: 50 }) });
  const btns = ['fire', 'nade', 'pause', 'aim'].map(mk), L = {};
  const base = { ...mk(''), firstChild: { style: {} }, getBoundingClientRect: () => ({ left: 30, top: 250, width: 128, height: 128 }) }; base.classList.add('tStick'); base.closest = (q) => (q.includes('tStick') ? base : null);
  const root = { style: { setProperty() {} }, classList: { toggle() {} }, set innerHTML(v) {}, querySelector: () => base, querySelectorAll: () => btns, addEventListener: (k, fn) => { L[k] = fn; } };
  globalThis.window = { innerWidth: W, innerHeight: H };
  globalThis.document = { elementFromPoint: (x, y) => (x > 700 && y > 300 ? btns[0] : x > 590 && x < 660 && y > 190 && y < 260 ? btns[1] : x < 160 && y > 240 ? base : { closest: () => null }) };
  const taps = []; const T = new TouchControls(root, {}, (n, d) => taps.push(n + (d ? '+' : '-')));
  T.setEnabled(true); T.setLayout({});
  const ev = (list) => ({ preventDefault() {}, changedTouches: list.map(([identifier, clientX, clientY]) => ({ identifier, clientX, clientY })) });
  L.touchstart(ev([[1, 625, 225]])); const early = taps.includes('nade+'); L.touchend(ev([[1, 628, 222]]));
  check(SAFE.has('nade') && !early && taps.includes('nade+'), 'Grenade throws when the finger lifts on it, not the moment it lands');
  taps.length = 0; L.touchstart(ev([[2, 625, 225]])); L.touchmove(ev([[2, 625 - SLOP - 20, 230]])); L.touchmove(ev([[2, 525, 232]])); L.touchend(ev([[2, 525, 232]]));
  check(!taps.includes('nade+') && T.takeLook()[0] < -50, 'a swipe that starts on Grenade turns the camera and throws nothing');
  // the editor: drag the grenade, make it bigger, hide it; the stick moves to the right side
  T.startEdit({}); L.touchstart(ev([[3, 625, 225]])); L.touchmove(ev([[3, 425, 125]])); L.touchend(ev([[3, 425, 125]]));
  T.resize(0.2); T.toggleHide();
  L.touchstart(ev([[4, 94, 314]])); L.touchmove(ev([[4, 694, 314]])); L.touchend(ev([[4, 694, 314]]));
  const pos = T.stopEdit();
  check(Math.abs(pos.nade.x - 425 / 800) < 1e-6 && Math.abs(pos.nade.y - 125 / 400) < 1e-6 && pos.nade.s === 1.2 && pos.nade.hide === true && btns[1].style.left === '53.13%' && btns[1].classList.contains('hid'), `the layout editor moves, resizes and hides a button (${JSON.stringify(pos.nade)})`);
  T.select('fire'); check(!T.toggleHide() && NO_HIDE.has('fire'), 'Fire, Use, Pause and the stick can never be hidden');
  T.editing = false; T.setLayout({ pos }); L.touchstart(ev([[5, 94, 314]])); L.touchstart(ev([[6, 700, 250]]));
  check(T.looks.has(5) && T.stick && T.stick.id === 6, 'a stick moved to the right takes its touches on the right');
  check(Object.keys(cleanPos({ nade: { x: 9, y: -1, s: 5 }, fire: { hide: true }, junk: { x: 0.5, y: 0.5 } })).join() === 'nade' && cleanPos({ nade: { x: 9, y: -1, s: 5 } }).nade.x === 0.97 && cleanPos(null) && !cleanPos({ fire: { hide: true } }).fire, 'saved layouts are cleaned (on screen, sane sizes, no hidden Fire, no unknown buttons)');
  delete globalThis.window; delete globalThis.document;
}

// ---------------------------------------------------------------- records
{
  const sv = { records: { bestStreak: 4, heads: 'x' } }; initRecords(sv);
  check(sv.records.bestStreak === 4 && sv.records.heads === 0 && sv.records.longestRun === 0, 'records are cleaned on load');
  let beat = recordRun(sv, { streak: 6, playT: 300, heads: 10, knife: 2, bosses: 1, wave: 10 });
  check(beat.join() === 'streak,longest' && sv.records.bestStreak === 6 && sv.records.longestRun === 300, 'a run that beats the records says which');
  beat = recordRun(sv, { streak: 3, playT: 50, heads: 5, knife: 0, bosses: 0, wave: 12 });
  check(!beat.length && sv.records.heads === 15 && sv.records.knife === 2 && sv.records.bosses === 1, 'totals add up; an ordinary run beats nothing');
  const old = { records: { extractWave: 20 } }; initRecords(old); check(old.records.extractWave === 20, 'an old save keeps its extraction record (from when there was one)');
  check(clock(65) === '1:05' && clock(600) === '10:00', 'run lengths read as minutes and seconds');
}

// ---------------------------------------------------------------- the sites: buildings to walk through, search spots, the saved run
{
  makeMaterials();
  const gB = new Ground(track); gB.solids = new Colliders(gB.B); gB.setHouses(houses); houses.addSolids(gB.solids);
  buildVegetation(track, new THREE.Scene(), { trees: TREES.count, block: (x, z) => houses.treeBlock(x, z), onTree: (x, z, n, s) => gB.solids.addTrunk(x, z, TREE_R[n] * s) });
  const BR = new Barrels(new THREE.Scene()), nBR = BR.place(houses, gB); // before the paths, as in the game
  gB.nav = new NavField(gB, houses);
  const S = houses.sites, ids = S.map((s) => s.id).join(',');
  // ---- fuel drums: by the outside walls, clear of doorways and the landing, solid; a shot finds them, a fuse sets them off
  { const site = (b) => S.reduce((a, s) => (Math.hypot(s.x - b.x, s.z - b.z) < Math.hypot(a.x - b.x, a.z - b.z) ? s : a), S[0]);
    const per = {}; for (const b of BR.list) { const id = site(b).id; per[id] = (per[id] || 0) + 1; }
    const doors = []; for (const B of houses.blds) for (const o of B.ops) if (o.k === 'd') doors.push(o.horiz ? B.toWorld(o.c, o.fixed) : B.toWorld(o.fixed, o.c));
    const bad = BR.list.filter((b) => houses.buildingAt(b.x, b.z) || !gB.walkable(b.x, b.z) || doors.some(([x, z]) => Math.hypot(x - b.x, z - b.z) < 2.4)
      || BR.list.some((o) => o !== b && Math.hypot(o.x - b.x, o.z - b.z) < 0.8) || S.some((s) => s.land && Math.hypot(s.land.x - b.x, s.land.z - b.z) < 7));
    check(nBR >= 10 && (per.fuel || 0) >= Math.max(...Object.values(per)) && !bad.length, `fuel drums stand by the site buildings, most at the Fuel Stop, none in a doorway or on the landing (${JSON.stringify(per)}${bad.length ? `, ${bad.length} badly placed` : ''})`);
    check(BR.list.every((b) => gB.solids.blocked(b.x, b.z, 0.05)), 'every fuel drum is solid (people and zombies walk round it)');
    const b = BR.list[0], o = new THREE.Vector3(b.x + 5, b.y + 0.5, b.z), d = new THREE.Vector3(-1, 0, 0);
    const hit = BR.rayHit(o, d, 0, 50), over = BR.rayHit(new THREE.Vector3(b.x + 5, b.y + BARREL.h + 0.3, b.z), d, 0, 50), short = BR.rayHit(o, d, 0, 3);
    check(hit && hit.b === b && Math.abs(hit.t - (5 - BARREL.r)) < 0.02 && !(over && over.b === b) && !(short && short.b === b), `a shot hits a drum at its side and not over its top or short of it (t ${hit ? hit.t.toFixed(2) : '-'})`);
    check(BR.near(b, 0.5).includes(b) && BR.inCone(o, d, Math.cos(0.2), 6).includes(b) && !BR.inCone(o, d.clone().negate(), Math.cos(0.2), 6).includes(b) && !BR.inCone(o, d, Math.cos(0.2), 3).includes(b), 'a drum in front, inside reach, is in the flame cone; behind or too far it is not');
    let blasts = 0, burns = 0; const onB = () => blasts++, onBurn = () => burns++;
    BR.ignite(b, BARREL.fuse); BR.ignite(b, 5); // a later, longer fuse does not delay it
    BR.update(0.05, onB, onBurn); const early = blasts; BR.update(0.1, onB, onBurn); BR.update(0.1, onB, onBurn);
    const after = BR.rayHit(o, d, 0, 50);
    check(early === 0 && burns === 1 && blasts === 1 && b.gone && !BR.ignite(b, 0.1) && !BR.near(b, 0.5).includes(b) && !(after && after.b === b) && gB.solids.blocked(b.x, b.z, 0.05),
      `a shot drum waits its fuse, goes once, and is a solid wreck after that no shot or fire finds (${blasts} blast, ${burns} fuse steps)`);
    BR.ignite(BR.list[1], BARREL.flameFuse, true); check(BR.burning.length === 1 && BR.list[1].flame, 'a drum lit by the flamethrower burns until it goes');
    BR.reset(); check(BR.list.every((x) => !x.gone && x.fuse < 0 && !x.flame) && BR.burning.length === 0, 'a new run puts every drum back whole');
    const d0 = BR.list[2]; BR.aim(d0, 1); const on = BR.mark.visible && BR.aimed === d0 && BR.mark.position.distanceTo(new THREE.Vector3(d0.x, d0.y, d0.z)) < 0.1;
    d0.gone = true; BR.aim(d0, 1); const wreck = BR.mark.visible; d0.gone = false; BR.aim(null); BR.aim(d0); BR.reset();
    check(on && !wreck && !BR.mark.visible && BR.aimed === null, 'the drum under the crosshair gets a red rim (not a wreck; gone with no drum aimed at or a new run)'); }
  check(S.length === SITES.length, `every site found a place on the island (${ids})`);
  // (Downtown is a grid of blocks laid round Old Flats on purpose: it is checked block by block instead)
  let apart = true; for (const a of S) for (const b of S) if (a !== b && !a.grid && !b.grid && Math.hypot(a.x - b.x, a.z - b.z) < 80) apart = false;
  const cabinFree = (s) => (s.grid ? s.blds.every((b) => houses.list.every((h) => Math.hypot(h.cx - b.cx, h.cz - b.cz) > 14)) : houses.list.every((h) => Math.hypot(h.cx - s.x, h.cz - s.z) > s.r));
  check(apart && S.every(cabinFree), 'the sites are far apart and clear of the safehouse cabins');
  const rooms = houses.blds.filter((b) => b.rooms.length);
  check(rooms.every((b) => b.tpl.container || b.loot.length >= 3) && houses.blds.reduce((n, b) => n + b.loot.length, 0) > 60, `every building has things to search (${houses.blds.reduce((n, b) => n + b.loot.length, 0)} search spots)`);
  check(houses.blds.every((b) => Math.abs(gB.height(b.cx, b.cz) - b.floorY) < 1e-6 && gB.depth(b.cx, b.cz) === 0), 'inside a building the ground is its floor');
  // every doorway is free on both sides (furniture never blocks one), and every room can be walked to from the site's landing spot
  let blockedDoors = 0, doors = 0, cut = [];
  for (const b of houses.blds) for (const o of b.ops) {
    if (o.k !== 'd') continue;
    for (const s of [-0.75, 0.75]) { const [x, z] = o.horiz ? b.toWorld(o.c, o.fixed + s) : b.toWorld(o.fixed + s, o.c); doors++; if (gB.solids.blocked(x, z, 0.35)) blockedDoors++; }
  }
  check(blockedDoors === 0, `furniture never blocks a doorway (${doors} doorway sides checked, ${blockedDoors} blocked)`);
  // the spot in front of each searchable piece is free floor (a player stands there, a sleeper lies there)
  const spots = [...houses.lootSpots()].filter((L) => !L.b.tpl.container), stuck = spots.filter((L) => gB.solids.blocked(L.x, L.z, 0.3));
  check(spots.length > 60 && !stuck.length, `every search spot is free floor (${spots.length} checked${stuck.length ? `, blocked: ${stuck.map((L) => L.b.tpl.name + ' ' + L.kind).join(', ')}` : ''})`);
  for (const s of S) {
    gB.nav.setGoal(s.land.x, s.land.z, true);
    for (const b of s.blds) for (const r of b.rooms) {
      // the paths cover 144 m round their goal (the player, in the game): Downtown is wider, so there the goal is the
      // street in front of the building
      if (s.grid) { const [gx, gz] = b.toWorld(0, b.tpl.d / 2 + 4); gB.nav.setGoal(gx, gz, true); }
      let ok = 0; const o = b.foot; // the room's 1 m cells: at least one a zombie can reach
      for (let x = Math.floor(o.x0); x <= o.x1; x++) for (let z = Math.floor(o.z0); z <= o.z1; z++) { const [lx, lz] = b.toLocal(x + 0.5, z + 0.5); if (lx > r.x0 && lx < r.x1 && lz > r.z0 && lz < r.z1 && gB.nav.free(x, z) && gB.nav.cost(x + 0.5, z + 0.5) >= 0) ok++; }
      if (!ok) cut.push(`${s.id}/${b.tplId}/${r.kind}`);
    }
  }
  check(cut.filter((c) => !c.includes('container')).length === 0, `zombies can walk into every room from outside${cut.length ? ` (cut off: ${cut.join(', ')})` : ''}`);
  // walls stop bullets, windows do not; nothing bites through a wall, but through a doorway it can
  const hb = houses.blds.find((b) => b.tplId === 'bungalow'), y = hb.floorY + 1.5;
  const win = hb.ops.find((o) => o.k === 'w' && o.horiz && o.fixed > 0), dr = hb.ops.find((o) => o.k === 'd' && o.horiz && o.fixed > 0);
  const ray = (lx0, lz0, lx1, lz1) => { const [ax, az] = hb.toWorld(lx0, lz0), [bx, bz] = hb.toWorld(lx1, lz1), L = Math.hypot(bx - ax, bz - az); return houses.rayHit({ x: ax, y, z: az }, { x: (bx - ax) / L, y: 0, z: (bz - az) / L }, 0, L); };
  check(ray(-1.2, 7, -1.2, 2) > 0 && ray(win.c, 7, win.c, 2) < 0, 'a wall stops a bullet, a window lets it through');
  const seg = (lx0, lz0, lx1, lz1) => { const [ax, az] = hb.toWorld(lx0, lz0), [bx, bz] = hb.toWorld(lx1, lz1); return houses.segBlocked({ x: ax, z: az }, { x: bx, z: bz }); };
  check(seg(-1.2, 5.5, -1.2, 3.5) && seg(win.c, 5.5, win.c, 3.5) && !seg(dr.c, 5.5, dr.c, 3.5), 'no bite or stab goes through a wall or a window; through a doorway it does');
  // a Walker outside finds its way through the doorways to the player in the back bedroom
  const bed = hb.rooms.find((r) => r.kind === 'bed'), [bx, bz] = hb.toWorld((bed.x0 + bed.x1) / 2, (bed.z0 + bed.z1) / 2), fb = gB.solids.free(bx, bz, 0.4, null, 2);
  const PB = new Player(scene, gB, houses); PB.spawn(fb.x, fb.z, 0);
  const [wx, wz] = hb.toWorld(0, 14), zw = new Zombie('walker', scene); zw.place(wx, wz, gB); zw.rise = 0; zw.speedMul = 1;
  let bite = 0, inWall = 0, t = 0; for (; t < 60 * 40 && !bite; t++) { gB.nav.setGoal(PB.pos.x, PB.pos.z); PB.update(dt, { mx: 0, mz: 0 }); zw.update(dt, PB, [zw], gB, () => { bite++; }, houses, null, null); if (gB.solids.blocked(zw.pos.x, zw.pos.z, 0.15)) inWall++; }
  check(bite > 0 && inWall < 10, `a Walker walks in through the doorways and reaches the player in a back bedroom (${(t / 60).toFixed(1)} s, ${inWall} frames against a wall)`);
  zw.dispose();
  // search spots
  const L0 = hb.loot[0];
  check(houses.lootNear({ x: L0.x, y: hb.floorY, z: L0.z }) === L0 && !houses.lootNear({ x: L0.x + 9, y: hb.floorY, z: L0.z + 9 }), 'standing at a cupboard you can search it; away from it you cannot');
  L0.stock = false; check(houses.lootNear({ x: L0.x, y: hb.floorY, z: L0.z }) !== L0, 'an empty cupboard is not offered again'); L0.stock = true;
  // the saved run behind Continue
  const C = { v: CONT_V, mode: 'classic', wave: 4, guns: [{ id: 'pistol', ammo: 5, reserve: -1 }, null] };
  check(savedRun({ cont: C }) === C && !savedRun({}) && !savedRun({ cont: { ...C, v: 0 } }) && !savedRun({ cont: { ...C, mode: 'nope' } }), 'a saved run is kept only when it is whole and of a known mode');
  check(!savedRun({ cont: { ...C, mode: 'daily', day: '2020-01-01' } }, '2020-01-02') && !!savedRun({ cont: { ...C, mode: 'daily', day: '2020-01-02' } }, '2020-01-02'), "a daily run can be continued only on its own day");
  // one saved run per mode (Classic, Endless nights, Daily): playing one mode keeps the others' runs
  { const day = '2020-01-02', N = { ...C, mode: 'nights', wave: 7, t: 200 }, Cl = { ...C, t: 100 }, Dy = { ...C, mode: 'daily', day, wave: 2, t: 50 };
    const S = { runs: { classic: Cl, nights: N, daily: Dy } };
    check(RUN_MODES.length === 3 && savedRun(S, day, 'classic') === Cl && savedRun(S, day, 'nights') === N && savedRun(S, day, 'daily') === Dy, 'each of the three modes keeps its own saved run');
    check(savedRun(S, day) === N && !savedRun(S, '2020-01-03', 'daily') && savedRun(S, '2020-01-03') === N, 'with no mode named the latest saved run is offered; a daily run of another day is not');
    check(!savedRun({ runs: { classic: Cl } }, day, 'nights'), 'a mode with no saved run of its own gets none (another mode\'s run is not used)');
    const old = { cont: { ...C, wave: 6 } }; initRuns(old, day);
    check(!old.cont && old.runs.classic && old.runs.classic.wave === 6, 'an old save with one saved run (cont) moves it to its mode\'s slot');
    const bad = { runs: { classic: { ...C, v: 0 }, nights: { ...C }, daily: { ...Dy, day: '2020-01-01' }, nope: C } }; initRuns(bad, day);
    check(Object.keys(bad.runs).length === 0, 'initRuns drops a broken run, a run filed under the wrong mode, an old daily and an unknown mode');
    const bare = { runs: [] }; initRuns(bare, day); check(bare.runs && !Array.isArray(bare.runs), 'a save with a broken runs field gets an empty one'); }
  check(KEY_ACTIONS.some((a) => a.id === 'wave' && a.def === 'KeyN'), 'the next wave has its own key (N), which starts it before its countdown ends');
  // the break counts down by itself: a minute before the first wave and before a boss, a horde or nightfall, half that otherwise
  { const C = rulesFor('classic'), Nn = rulesFor('nights'), b = (n, R = C) => breakFor(n, R);
    check(b(1).t === BREAK.first && b(1).why === 'first' && b(2).t === BREAK.normal && !b(2).why && b(10).why === 'boss' && b(15).why === 'horde' && b(3).why === 'night' && b(4).t === BREAK.normal && [3, 5, 6, 9, 10].every((n) => b(n).t === BREAK.hard),
      `the break before a wave: ${BREAK.first} s before the first, ${BREAK.hard} s before a boss, a horde or nightfall (3: ${b(3).why}, 5: ${b(5).why}, 10: ${b(10).why}), ${BREAK.normal} s otherwise`);
    check(!b(3, Nn).why && b(3, Nn).t === BREAK.normal && b(10, Nn).why === 'boss' && BREAK.hard >= 60 && BREAK.warn < BREAK.normal, 'Endless Nights has no nightfall (every wave is a night), but still a minute before its bosses and hordes'); }

  // ---- a doorway boarded up: the barricade fits across the opening, and a Walker inside cannot get out through it
  const front = hb.ops.find((o) => o.k === 'd' && o.ext), out = Math.sign(front.fixed) || 1;
  const lp = (along, across) => (front.horiz ? hb.toWorld(along, across) : hb.toWorld(across, along));
  const [dcx, dcz] = lp(front.c, front.fixed), [ox, oz] = lp(front.c, front.fixed + out * 1.5);
  const DW = houses.doorwayNear({ x: ox, z: oz }, null), [wax, waz] = front.horiz ? [hb.c, -hb.s] : [hb.s, hb.c];
  check(DW && Math.hypot(DW.x - dcx, DW.z - dcz) < 0.05 && Math.abs(Math.cos(DW.yaw) * wax - Math.sin(DW.yaw) * waz) > 0.99 && !houses.doorwayNear({ x: ox + 30, z: oz + 30 }, null), 'standing at a building\'s doorway finds it, and a barricade there lies along the wall');
  const BB = new Barricades(scene, gB.solids, gB.nav), bar = BB.add({ x: DW.x, z: DW.z, yaw: DW.yaw, y: hb.floorY }, gB);
  const [inx, inz] = lp(front.c, front.fixed - out * 1.6), [pox, poz] = lp(front.c, front.fixed + out * 2.4);
  const PD = new Player(scene, gB, houses); PD.spawn(pox, poz, 0);
  const zd = new Zombie('walker', scene); zd.place(inx, inz, gB); zd.rise = 0; zd.speedMul = 1;
  let dBite = 0, crossed = false;
  for (let i = 0; i < 60 * 3; i++) { gB.nav.setGoal(PD.pos.x, PD.pos.z); zd.update(dt, PD, [zd], gB, () => { dBite++; }, houses, null, null); const [, lz] = hb.toLocal(zd.pos.x, zd.pos.z), [lx2] = hb.toLocal(zd.pos.x, zd.pos.z); if ((front.horiz ? lz : lx2) * out > Math.abs(front.fixed) + 0.3 && Math.hypot(zd.pos.x - dcx, zd.pos.z - dcz) < 1.5) crossed = true; }
  check(!dBite && !crossed && bar.mesh.position.y === hb.floorY, `a boarded doorway keeps a Walker inside from getting through it (${dBite} bites)`);
  gB.solids.remove(bar.id); zd.dispose(); gB.nav.invalidate(bar.x, bar.z, 3);

  // ---- the way in is by the doorways, never through a wall
  { const free = (lx, lz) => { const [x, z] = hb.toWorld(lx, lz); return gB.solids.free(x, z, 0.4, null, 1.5); };
    const walk = (P, z, secs, bars = []) => { let bite = 0, minBar = 1e9, wall = 0; for (let i = 0; i < 60 * secs && !bite; i++) { gB.nav.setGoal(P.pos.x, P.pos.z); P.update(dt, { mx: 0, mz: 0 }); z.update(dt, P, [z], gB, () => { bite++; }, houses, null, null); for (const b of bars) minBar = Math.min(minBar, BB.gap(b, z.pos.x, z.pos.z, 0.4)); if (z.stuckT > 0.05 && !bars.some((b) => BB.gap(b, z.pos.x, z.pos.z, 0.4) < 0.3)) wall++; } return { bite, minBar, wall }; };
    // the player just inside the back wall, a Walker just outside it (2 m apart through the wall): it goes round to a doorway
    const pin = free(-1.5, -3.75), zout = free(-1.5, -5.6), P1 = new Player(scene, gB, houses); P1.spawn(pin.x, pin.z, 0); P1.maxHp = P1.hp = 1e9;
    const z1 = new Zombie('walker', scene); z1.place(zout.x, zout.z, gB); z1.rise = 0; z1.speedMul = 1;
    const near = Math.hypot(pin.x - zout.x, pin.z - zout.z), r1 = walk(P1, z1, 45);
    check(near < 2.5 && r1.bite > 0, `a Walker ${near.toFixed(1)} m from the player with a wall between walks round by a doorway and reaches him (${r1.wall} frames pushing a wall)`);
    z1.dispose();
    // every way into the house boarded up: the Walker goes to the planks (to tear them down), not to the wall nearest the player
    const bars = [];
    for (const o of hb.ops.filter((q) => q.k === 'd' && q.ext)) { const sgn = Math.sign(o.fixed) || 1, [ex, ez] = o.horiz ? hb.toWorld(o.c, o.fixed + sgn * 1.5) : hb.toWorld(o.fixed + sgn * 1.5, o.c), D = houses.doorwayNear({ x: ex, z: ez }, null); if (D) bars.push(BB.add({ x: D.x, z: D.z, yaw: D.yaw, y: hb.floorY }, gB)); }
    const P2 = new Player(scene, gB, houses); P2.spawn(pin.x, pin.z, 0); P2.maxHp = P2.hp = 1e9;
    const z2 = new Zombie('walker', scene); z2.place(zout.x, zout.z, gB); z2.rise = 0; z2.speedMul = 1;
    gB.nav.setGoal(P2.pos.x, P2.pos.z, true); const [fx, fz] = [zout.x, zout.z], reach = gB.nav.cost(fx, fz);
    const r2 = walk(P2, z2, 40, bars);
    check(bars.length >= 2 && reach > 0 && r2.minBar < 0.35 && r2.bite === 0, `with every doorway boarded up the field still leads in, by a barricade (cost ${reach} from outside), and the Walker goes to the planks (${r2.minBar.toFixed(2)} m from one, ${r2.wall} frames pushing a wall, ${bars.length} doorways boarded)`);
    z2.dispose(); for (const b of bars) BB.remove(b); }

  // ---- sleepers: lying on the floor, they get up when the player comes close or in sight, when hurt, or die where they lie
  const site = S[0], open = (dx, dz) => ({ pos: new THREE.Vector3(site.land.x + dx, gB.height(site.land.x + dx, site.land.z + dz), site.land.z + dz), hp: 100 });
  const zsl = new Zombie('walker', scene); zsl.sleepAt(site.land.x, site.land.z, 0, gB);
  const lying = zsl.headPoint(new THREE.Vector3()).y - zsl.pos.y, start = zsl.pos.clone();
  const run = (z, P, s) => { for (let i = 0; i < 60 * s; i++) z.update(dt, P, [z], gB, () => {}, houses, null, null); };
  run(zsl, open(SLEEP.see + 3, 0), 2);
  const slept = zsl.sleep > 0 && zsl.wakeT === 0 && zsl.pos.distanceTo(start) < 1e-6;
  run(zsl, open(SLEEP.see - 1.5, 0), 0.1);
  const woke = zsl.wakeT > 0; run(zsl, open(SLEEP.see - 1.5, 0), WAKE + 0.2);
  check(lying < 0.4 && slept && woke && zsl.sleep === 0 && zsl.extra, `a sleeper lies still (head ${lying.toFixed(2)} m up) until the player is in sight within ${SLEEP.see} m, then gets up`);
  // indoors: a wall between them keeps it asleep; close by, it wakes anyway
  const [kx, kz] = hb.toWorld((bed.x0 + bed.x1) / 2, (bed.z0 + bed.z1) / 2), kf = gB.solids.free(kx, kz, 0.4, null, 2);
  const zk = new Zombie('walker', scene); zk.sleepAt(kf.x, kf.z, 0, gB);
  let behind = null; for (let a = 0; a < 6.28 && !behind; a += 0.2) { const x = kf.x + Math.cos(a) * 5, z = kf.z + Math.sin(a) * 5; if (houses.segBlocked(kf, { x, z })) behind = { pos: new THREE.Vector3(x, 0, z), hp: 100 }; }
  run(zk, behind, 1); const wallSleep = zk.sleep > 0 && zk.wakeT === 0;
  run(zk, { pos: new THREE.Vector3(kf.x + 1.5, 0, kf.z), hp: 100 }, 0.05);
  check(wallSleep && zk.wakeT > 0, 'a sleeper behind a wall does not see the player; one right next to it wakes anyway');
  const zh = new Zombie('walker', scene); zh.sleepAt(site.land.x + 3, site.land.z, 0, gB); zh.damage(10, null);
  const zx = new Zombie('walker', scene); zx.sleepAt(site.land.x - 3, site.land.z, 0, gB); const killed = zx.damage(1e4, null);
  check(zh.wakeT > 0 && zh.alive && killed && !zx.alive && zx.deathT === 1, 'a shot sleeper wakes at once; a killed one stays down where it lay');
  for (const z of [zsl, zk, zh, zx]) z.dispose();

  // ---- hounds: packs from wave 7, they swing round to the player's side, then rush in and bite
  check(!waveSpec(6).queue.includes('hound') && INTRO[7] === 'hound' && waveSpec(7).queue.slice(1, 1 + PACK).every((k) => k === 'hound') && waveSpec(7).queue.length === Math.round(6 + 7 * 3.2), `hounds first come at wave 7, a pack of ${PACK} early on, and the wave is no bigger for it`);
  let hn = 0, paired = 0; for (let s = 1; s <= 40; s++) { const q = waveSpec(14, rng(s)).queue; q.forEach((k, i) => { if (k === 'hound') { hn++; if (q[i - 1] === 'hound' || q[i + 1] === 'hound') paired++; } }); }
  check(hn > 20 && paired / hn > 0.9, `hounds come in packs, not one at a time (${paired} of ${hn} next to another)`);
  const PH = new Player(scene, gB, houses); PH.spawn(site.land.x, site.land.z, 0);
  const zh2 = new Zombie('hound', scene), hx = site.land.x + 18, hz = site.land.z; zh2.place(hx, hz, gB); zh2.rise = 0; zh2.speedMul = 1;
  const bearing = () => Math.atan2(zh2.pos.x - PH.pos.x, zh2.pos.z - PH.pos.z), b0 = bearing();
  let hb2 = 0, swung = null, closest = 99, ht = 0;
  for (; ht < 60 * 10 && !hb2; ht++) { gB.nav.setGoal(PH.pos.x, PH.pos.z); zh2.update(dt, PH, [zh2], gB, () => { hb2++; }, houses, null, null); const d = zh2.pos.distanceTo(PH.pos); closest = Math.min(closest, d); if (swung === null && d < TYPES.hound.pack.close) { const a = bearing() - b0; swung = Math.abs(Math.atan2(Math.sin(a), Math.cos(a))); } }
  check(hb2 > 0 && swung > 0.5 && closest > 0.5, `a hound circles round (${(swung || 0).toFixed(2)} rad off its line) before it bites (${(ht / 60).toFixed(1)} s), without running into the player`);
  const hp = zh2.headPoint(new THREE.Vector3()), fromP = new THREE.Vector3(hp.x + Math.sin(zh2.face) * 4, hp.y, hp.z + Math.cos(zh2.face) * 4), dirH = hp.clone().sub(fromP).normalize();
  const hh = zh2.hitTest(fromP, dirH, 10);
  check(hh && hh.head && hp.y - zh2.pos.y < 0.9, 'a hound\'s head is low and out in front, and a shot there is a headshot');
  zh2.damage(1e4, new THREE.Vector3(1, 0, 0)); for (let i = 0; i < 60; i++) zh2.update(dt, PH, [zh2], gB, () => {}, houses, null, null);
  check(!zh2.alive && Math.abs(zh2.rig.body.rotation.z) > 1.3, 'a dead hound falls over on its side');
  zh2.dispose();
  const hm = MISSIONS.find((m) => m.id === 'hound');
  check(hm && !hm.when({ best: 5 }) && hm.when({ best: 7 }) && hm.test({ type: 'hound' }), 'the hound mission comes once a player has seen wave 7');

  // ---- the Alpha: it leads a pack from wave 12, howls to drive it on, and when it dies the pack runs and is gone
  const w12 = waveSpec(12).queue;
  check(INTRO[12] === 'alpha' && w12[1] === 'alpha' && w12.slice(2, 2 + PACK).every((k) => k === 'hound') && alphaChance(11) === 0 && alphaChance(30) <= 0.5 && w12.length === Math.round(6 + 12 * 3.2) && !waveSpec(11).queue.includes('alpha'), 'the first Alpha comes at wave 12 at the head of a pack; none before, and never more than half the packs');
  const PA = new Player(scene, gB, houses); PA.spawn(site.land.x, site.land.z, 0);
  const al = new Zombie('alpha', scene); al.place(site.land.x + 14, site.land.z, gB); al.rise = 0; al.callT = 0;
  const pk = [1, -1].map((s) => { const h = new Zombie('hound', scene); h.place(site.land.x + 15, site.land.z + s * 1.5, gB); h.rise = 0; h.leader = al; return h; });
  const all3 = [al, ...pk]; let rallies = 0;
  const ev3 = { rally: (z) => { rallies++; for (const o of all3) if (o.leader === z) o.rallyT = z.T.call.rally; } };
  for (let i = 0; i < 30; i++) for (const z of all3) z.update(dt, PA, all3, gB, () => {}, houses, null, ev3);
  check(rallies === 1 && al.callAnim > 0 && pk.every((h) => h.rallyT > 0) && Math.hypot(al.vel.x, al.vel.z) < 1, 'an Alpha stops to howl, and its pack comes on faster');
  for (const h of pk) h.flee = TYPES.alpha.flee;
  const d0 = pk.map((h) => h.pos.distanceTo(PA.pos)); let bitten = 0;
  for (let i = 0; i < 60 * 2; i++) for (const h of pk) h.update(dt, PA, pk, gB, () => { bitten++; }, houses, null, null);
  const ran = pk.every((h, i) => !h.alive || h.pos.distanceTo(PA.pos) > d0[i] + 5);
  for (let i = 0; i < 60 * 5; i++) for (const h of pk) h.update(dt, PA, pk, gB, () => {}, houses, null, null);
  check(ran && !bitten && pk.every((h) => !h.alive && h.dead && h.vanish), 'when its Alpha dies the pack runs from the player, bites no one, and is gone');
  for (const z of all3) z.dispose();
  // a firefighter's helmet: the first headshots mostly glance off it; once it is off, headshots land in full
  const ff = new Zombie('firefighter', scene), hp0 = ff.hp;
  ff.damage(40, null, true); const glanced = hp0 - ff.hp;
  ff.damage(40, null, true); const off = ff.helmetHp === 0 && ff.helmetOff && ff.rig.helmet.scale.x < 0.01;
  const hp1 = ff.hp; ff.damage(30, null, true);
  check(Math.abs(glanced - 40 * HELMET_PASS) < 1e-6 && off && Math.abs(hp1 - ff.hp - 30) < 1e-6 && INTRO[11] === 'firefighter', `a firefighter's helmet takes ${Math.round((1 - HELMET_PASS) * 100)}% of a headshot until ${TYPES.firefighter.helmet} damage knocks it off`);
  ff.dispose(); const ff2 = new Zombie('firefighter', scene);
  check(ff2.helmetHp === TYPES.firefighter.helmet && ff2.rig.helmet.scale.x === 1, 'the next firefighter has its helmet on again (rigs are reused)');
  ff2.dispose();
  // the knocked-off helmet: thrown away from the shot, it lands, lies still a while, then sinks and is gone
  const ff3 = new Zombie('firefighter', scene); ff3.place(site.land.x, site.land.z, gB); ff3.rise = 0; Drops.clear();
  ff3.damage(80, new THREE.Vector3(1, 0, 0), true);
  const drop = Drops.list[0], hx0 = drop ? drop.m.position.x : 0, cps = new Corpses(4);
  for (let i = 0; i < 60 * 3; i++) cps.update(dt, gB);
  const landed = drop && drop.rest && Math.abs(drop.m.position.y - gB.height(drop.m.position.x, drop.m.position.z)) < 0.3 && drop.m.position.x > hx0 + 0.5;
  for (let i = 0; i < 60 * (Drops.LIE + Drops.SINK); i++) cps.update(dt, gB);
  check(Drops.list.length === 0 && landed && !drop.m.parent, 'a knocked-off helmet flies away from the shot, lands, lies a while and sinks away');
  ff3.dispose();

  // ---- the Screamer: from wave 9 it stands off and screams when it sees you; sleepers near it wake, the rest come on faster
  const w9 = waveSpec(9).queue, SC = TYPES.screamer.scream;
  check(INTRO[9] === 'screamer' && w9[1] === 'screamer' && w9[4] === 'screamer' && !waveSpec(8).queue.includes('screamer') && KINDS.includes('screamer'), 'the Screamer first comes at wave 9');
  const PS = new Player(scene, gB, houses); PS.spawn(site.land.x, site.land.z, 0);
  const sc = new Zombie('screamer', scene); sc.place(site.land.x + 12, site.land.z, gB); sc.rise = 0; sc.screamT = 0;
  const near = new Zombie('walker', scene); near.sleepAt(site.land.x + 12, site.land.z + 6, 0, gB);
  const far = new Zombie('walker', scene); far.sleepAt(site.land.x + 12 + SC.range + 6, site.land.z, 0, gB);
  const awake = new Zombie('runner', scene); awake.place(site.land.x + 16, site.land.z - 4, gB); awake.rise = 0;
  const allS = [sc, near, far, awake]; let screams = 0;
  const evS = { scream: (z) => { screams++; for (const o of allS) { if (o === z || Math.hypot(o.pos.x - z.pos.x, o.pos.z - z.pos.z) > z.T.scream.range) continue; if (o.sleep > 0) o.wake(); else o.rallyT = z.T.scream.rally; } } };
  let bit = 0; for (let i = 0; i < 60; i++) sc.update(dt, PS, allS, gB, () => { bit++; }, houses, null, evS);
  check(screams === 1 && near.wakeT > 0 && far.sleep > 0 && far.wakeT === 0 && awake.rallyT > 0 && !bit, `a Screamer's scream wakes sleepers within ${SC.range} m and drives the rest on`);
  sc.screamT = 99; sc.screamAnim = 0; const sp0 = sc.pos.clone(); for (let i = 0; i < 60; i++) sc.update(dt, PS, allS, gB, () => {}, houses, null, evS);
  check(sc.pos.distanceTo(sp0) < 0.3 && sc.pos.distanceTo(PS.pos) > SC.close, `between ${SC.close} and ${SC.keep} m it stands and stares instead of closing in`);
  const scm = MISSIONS.find((m) => m.id === 'screamer');
  check(scm && !scm.when({ best: 8 }) && scm.when({ best: 9 }) && scm.test({ type: 'screamer' }), 'the Screamer mission comes once a player has seen wave 9');
  for (const z of allS) z.dispose();

  // a sleeping dog lies on its side, low
  const sd = new Zombie('hound', scene); sd.sleepAt(site.land.x, site.land.z, 0, gB);
  check(sd.headPoint(new THREE.Vector3()).y - sd.pos.y < 0.45 && Math.abs(sd.rig.body.rotation.z) > 1.3, 'a hound asleep lies on its side');
  sd.dispose();
  // landings where most runs end get fewer sleepers, further off
  const easy = sleepersFor({ runs: 5, deaths: 1 }), hard = sleepersFor({ runs: 4, deaths: 3 }), fresh = sleepersFor({ runs: 2, deaths: 2 });
  check(!easy.hard && hard.hard && hard.n < easy.n && hard.minD > easy.minD && !fresh.hard && sleepersFor(undefined).n === SLEEPERS_AT.n, 'a landing where most runs end in death gets fewer sleepers (after 3 runs there)');
  const am = MISSIONS.find((m) => m.id === 'alpha'), fm = MISSIONS.find((m) => m.id === 'firefighter');
  check(am && fm && !am.when({ best: 11 }) && am.when({ best: 12 }) && !fm.when({ best: 10 }) && fm.when({ best: 11 }), 'the Alpha and Firefighter missions come once a player has met them');

  // ---- the local counters: the new ones are kept, unknown ones dropped, landings cleaned
  const SM = { metrics: { searched: 4, boarded: 2, breaks: 3, breakS: 90, straggle: 1, bogus: 5 }, landings: { hollow: { name: 'Pine Hollow', runs: 2, deaths: 1, best: 6 }, bad: 'x', neg: { runs: -3 } } };
  initMetrics(SM);
  check(SM.metrics.searched === 4 && SM.metrics.breakS === 90 && SM.metrics.boarded === 2 && !('bogus' in SM.metrics) && SM.landings.hollow.best === 6 && !SM.landings.bad && SM.landings.neg.runs === 0, 'the new counters (searches, boarded doorways, breaks, landings) survive a reload and bad values are cleaned');
}

// ---------------------------------------------------------------- the main page: modes and unlocks (src/menu.js)
{
  const D0 = { claimed: false, streak: 0 }, today = [{ name: 'Fog' }, { name: 'Fast dead' }], night = (c) => c.find((m) => m.id === 'nights');
  const fresh = modeCards({ best: 0 }, D0, today), mid = modeCards({ best: 4 }, D0, today), open = modeCards({ best: 6, bestNights: 3 }, D0, today);
  check(fresh.length === 3 && !night(fresh).open && night(fresh).progress === 0 && /wave 6 in Classic/i.test(night(fresh).status) && Math.abs(night(mid).progress - 4 / 6) < 1e-9 && /Your best is 4/.test(night(mid).lock) && night(open).open && night(open).progress == null && /Best wave 3/.test(night(open).status), 'mode cards: Endless Nights says it opens at wave 6 in Classic and how close you are, then opens');
  const daily = fresh.find((m) => m.id === 'daily');
  check(daily.open && daily.status === '200 coins today' && /Fog \+ Fast dead/.test(daily.desc) && modeCards({ best: 0 }, { claimed: true, streak: 3 }, today).find((m) => m.id === 'daily').status === 'Done today', 'mode cards: the daily card shows today\'s reward and its twists, then that it is done');
  const S = { best: 4, coins: 640, guns: ['shotgun'], mLevel: { kills: 2 } }, L = unlockList(S), g = (n) => L.find((u) => u.name === n);
  check(g('Endless Nights').have === 4 && g('Endless Nights').need === 6 && !g('Endless Nights').done && g('Shotgun').done && !g('SMG').done && g('SMG').have === 600 && !g('Rifle').done && g('Rifle').have === 640 && g('Mohawk') && g('Mohawk').have === 2, `unlocks: each with what it takes and how far along (${L.length} things to earn)`);
  const n4 = nextUnlock(S), n12 = nextUnlock({ best: 12, coins: 0, guns: [], mLevel: {} }), all = nextUnlock({ best: 99, coins: 0, guns: [], mLevel: { a: 99 } });
  check(n4.name === 'Weekly challenge' && n12.name === 'Gold' && all && all.group === 'Guns' && all.name === 'Shotgun', `the next unlock is the nearest wave first, then missions, then the cheapest gun (${n4.name}, ${n12.name}, ${all.name})`);
  check(SETTING_TABS.map((t) => t[0]).join() === 'game,controls,sound,display', 'Settings is split into Game, Controls, Sound and Display');
}

// ---------------------------------------------------------------- the island's zones, trees and road
{
  const W = {}, sums = [];
  for (const [x, z] of [[0, 0], [330, -95], [-255, -150], [500, 560], [-300, 700]]) { zoneWeights(x, z, W); sums.push(ZONE_IDS.reduce((a, id) => a + (W[id] || 0), 0)); }
  check(sums.every((s) => Math.abs(s - 1) < 1e-6), `zone weights add up to 1 everywhere (${sums.map((s) => s.toFixed(3)).join(', ')})`);
  const at = { city: [330, -95], farm: [-255, -150], ash: [VOLCANO.x + VOLCANO.r + 20, VOLCANO.z], jungle: [-245, 60], pine: [-40, 60], dry: [40, 252] };
  const wrong = Object.entries(at).filter(([id, [x, z]]) => zoneAt(x, z) !== id).map(([id, [x, z]]) => `${id}: ${zoneAt(x, z)}`);
  check(!wrong.length, `each zone is where the map puts it: Old Flats a city, the farms, ash round the volcano, the jungle by the lagoon, pine woods, the dry plains (${wrong.join(', ') || 'all right'})`);
  const kinds = new Set(TREE_KINDS), missing = ZONE_IDS.flatMap((id) => (GROWTH[id].trees || []).map(([k]) => k).filter((k) => !kinds.has(k)));
  check(ZONE_IDS.every((id) => GROWTH[id] && LOOK[id] && SHAFTS.forest[id] !== undefined) && !missing.length, `every zone has its trees, its look and its sun shafts, and every tree it names exists (${missing.join(', ') || 'none missing'})`);
  check(GROWTH.city.keep < 0.1 && GROWTH.farm.keep < 0.3 && GROWTH.jungle.keep === 1 && GROWTH.pine.keep === 1, 'the city and the farms are cleared of most trees; the jungle and the pine woods keep all of theirs');
  // trees: one Lambert material (cheap on foliage), light through leaves, sky under crowns, darker in rain
  const tm = treeMaterial(), sh = { uniforms: {}, vertexShader: THREE.ShaderLib.lambert.vertexShader, fragmentShader: THREE.ShaderLib.lambert.fragmentShader };
  tm.onBeforeCompile(sh);
  check(tm.isMeshLambertMaterial && /treeBack/.test(sh.fragmentShader) && /treeUnder/.test(sh.fragmentShader) && /worldWet/.test(sh.fragmentShader) && sh.uniforms.treeUnder.value === TREE_LIGHT.under, 'the trees\' material is Lambert with light through the leaves, sky light under the crowns and rain darkening');
  // a shot into a trunk shakes leaves down; ash flakes off a burnt tree in the ash fields
  const E = new Effects(scene); E.ground = ground; E.eye = new THREE.Vector3(CAMP.x, 1.6, CAMP.z + 30);
  const tp = new THREE.Vector3(CAMP.x, 1.2, CAMP.z); E.impact(tp, true, 0, { surf: 'tree', dir: new THREE.Vector3(0, 0, -1), normal: new THREE.Vector3(0, 0, 1) });
  const leaves = E.flakeList.filter((f) => f.on), high = leaves.every((f) => f.p.y > tp.y + 1.5);
  for (let k = 0; k < 150; k++) E.update(1 / 30);
  const landed = E.flakeList.filter((f) => f.on).every((f) => f.p.y >= ground.height(f.p.x, f.p.z) - 0.01);
  check(SURF.tree.flakes && leaves.length === 5 && high && landed, `a shot into a trunk shakes 5 leaves from the crown, and they settle on the ground (${leaves.length})`);
  // the road: dirt in the woods, asphalt in the open; lying on the ground (the terrain's own surface), not in it
  check(roadKind(-150, 0.2) === 'dirt' && roadKind(116.4, 178.5) === 'asphalt' && ROAD.asphalt.half < 3.4 + ROAD.asphalt.shoulder, 'the road is a dirt track in the jungle and asphalt in the open, and covers the terrain\'s road band');
  const terr = buildTerrain(track, {}), h = terr.userData.height, gx = -380 + 4 * 57, gz = -262 + 4 * 61;
  check(Math.abs(h(gx, gz) - track.groundAt(gx, gz)) < 1e-4 && Math.abs(h(gx + 2, gz + 1) - h(gx + 2.0001, gz + 1)) < 1e-3, 'the terrain sampler meets the grid\'s heights and is continuous');
  const road = buildRoad(track, terr); let faces = 0, dip = 0, worst = 0, tris = 0, float = 0;
  for (const m of road.tiles) {
    const p = m.geometry.attributes.position; tris += p.count / 3;
    for (let i = 0; i < p.count; i += 3) {
      for (const [u, v, w] of [[1 / 3, 1 / 3, 1 / 3], [0.8, 0.1, 0.1], [0.1, 0.8, 0.1], [0.1, 0.1, 0.8]]) {
        const x = p.getX(i) * u + p.getX(i + 1) * v + p.getX(i + 2) * w, y = p.getY(i) * u + p.getY(i + 1) * v + p.getY(i + 2) * w, z = p.getZ(i) * u + p.getZ(i + 1) * v + p.getZ(i + 2) * w;
        const d = h(x, z) - y; faces++; if (d > 0.005) dip++; if (d > worst) worst = d; if (-d > 0.35) float++;
      }
    }
  }
  check(road.tiles.length > 20 && road.marks.length > 10 && dip / faces < 0.002 && worst < 0.05 && float / faces < 0.01, `the road strip lies on the ground: ${dip} of ${faces} points under it (the deepest ${worst.toFixed(3)} m), ${float} more than 35 cm above it`);
  check(tris < 30000 && road.marks.every((m) => m.userData.lod === 'cover'), `the road is light (${Math.round(tris)} triangles) and its lines are drawn only near the camera`);
  check(DAMP.jungle > DAMP.pine && DAMP.pine > DAMP.farm && !DAMP.city, 'the jungle floor stays dampest, the pine woods a little, the city not at all');
}
{ // the buildings' weathering (src/trim.js): dirt at a wall's foot, moss by the zone, and what a bullet hits
  const wall = (x, z) => { const g = weather(part(bandedBox(4, 3, 0.2), 0xcfc3a4, [0, 1.5, 0]), lookAt(x, z)), p = g.attributes.position, c = g.attributes.color; let foot = null, top = null;
    for (let i = 0; i < p.count; i++) { const v = [c.getX(i), c.getY(i), c.getZ(i)]; if (p.getY(i) < 0.01) foot = v; if (p.getY(i) > 2.99) top = v; } return { foot, top, bands: g.parameters ? g.parameters.heightSegments : 0 }; };
  const J = wall(-245, 60), C = wall(330, -95), sum = (v) => v[0] + v[1] + v[2], green = (v) => v[1] / v[0]; // moss: green against red (the jungle's foot is darker too)
  check(sum(J.foot) < sum(J.top) - 0.2 && sum(C.foot) < sum(C.top) - 0.2 && green(J.foot) > green(C.foot) + 0.08 && Math.abs(sum(J.top) - sum(C.top)) < 0.02,
    `a wall is dirty at its foot and clean at the top; moss climbs it in the jungle, not in the city (foot ${sum(J.foot).toFixed(2)} and ${sum(C.foot).toFixed(2)}, top ${sum(J.top).toFixed(2)})`);
  check(Math.ceil(3 / WALL_WEATHER.band) === 5 && WALL_WEATHER.dirtH < 2, 'a weathered wall is cut into bands, so the dirt stays at the foot');
  const shoot = (b) => { const cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2, y = Math.min(b.y1 - 0.1, b.y0 + 0.5), alongX = b.x1 - b.x0 < b.z1 - b.z0, o = new THREE.Vector3(alongX ? cx - 3 : cx, y, alongX ? cz : cz - 3), d = new THREE.Vector3(alongX ? 1 : 0, 0, alongX ? 0 : 1); return houses.rayHit(o, d, 0, 6) > 0 ? houses.hitMat : 'miss'; };
  const of = (id) => houses.blds.find((B) => B.tplId === id), mats = { cabin: shoot(houses.list[0].walls[0]) };
  for (const id of ['flats', 'warehouse', 'barn', 'container']) { const B = of(id); mats[id] = B ? shoot(B.w3[0]) : 'none'; }
  check(mats.cabin === 'wood' && mats.flats === 'concrete' && mats.warehouse === 'metal' && mats.barn === 'wood' && mats.container === 'metal',
    `a bullet knows what it hit: cabins and barns wood, the flats concrete, warehouses and containers metal (${JSON.stringify(mats)})`);
  houses.rayHit(new THREE.Vector3(0, 300, 0), new THREE.Vector3(0, 1, 0), 0, 5);
  check(houses.hitMat === null, 'and nothing when it hits nothing');
}
{ // Downtown (src/island/city.js, src/facade.js): closed blocks along a grid of streets round Old Flats
  const D = houses.sites.find((s) => s.id === 'downtown'), blocks = D ? D.blds.filter((b) => b.tpl.solid) : [], shops = D ? D.blds.filter((b) => b.tplId === 'shop') : [];
  console.log('[city]', JSON.stringify({ blocks: blocks.length, shops: shops.length, left: D && D.left, of: CITY_BLOCKS.length }));
  check(D && D.left === 0 && blocks.length + shops.length === CITY_BLOCKS.length && shops.length >= 2 && D.grid && D.noLand, `Downtown stands: ${blocks.length} blocks and ${shops.length} open shops of the ${CITY_BLOCKS.length} planned (${D ? D.left : '-'} did not fit), and no run lands there`);
  // a block is solid: no body walks into it, a shot from the street stops at its wall (concrete)
  const gC = new Ground(track); gC.solids = new Colliders(gC.B); gC.setHouses(houses); houses.addSolids(gC.solids);
  let solid = 0, shot = 0; const o = new THREE.Vector3(), dv = new THREE.Vector3();
  for (const b of blocks) {
    if (gC.solids.blocked(b.cx, b.cz, 0.3)) solid++;
    const [fx, fz] = b.toWorld(0, b.tpl.d / 2 + 5); o.set(fx, b.floorY + 1.6, fz); dv.set(b.cx - fx, 0, b.cz - fz).normalize();
    const t = houses.rayHit(o, dv, 0, 20); if (t > 4 && t < 5.2 && houses.hitMat === 'concrete') shot++;
  }
  check(blocks.length && solid === blocks.length && shot === blocks.length, `every block is solid to a body and stops a shot at its wall (${solid} and ${shot} of ${blocks.length})`);
  // the streets: on the ground, kept clear of trees, no prop or tree in the asphalt
  const terrC = buildTerrain(track, {}), hC = terrC.userData.height, st = buildStreets(terrC); let faces = 0, dip = 0, float = 0, worst = 0, tris = 0;
  for (const m of st.tiles) { const p = m.geometry.attributes.position; tris += p.count / 3;
    for (let i = 0; i < p.count; i += 3) for (const [u, v, w] of [[1 / 3, 1 / 3, 1 / 3], [0.8, 0.1, 0.1], [0.1, 0.8, 0.1], [0.1, 0.1, 0.8]]) {
      const x = p.getX(i) * u + p.getX(i + 1) * v + p.getX(i + 2) * w, y = p.getY(i) * u + p.getY(i + 1) * v + p.getY(i + 2) * w, z = p.getZ(i) * u + p.getZ(i + 1) * v + p.getZ(i + 2) * w;
      const d = hC(x, z) - y; faces++; if (d > 0.005) dip++; if (d > worst) worst = d; if (-d > 0.5) float++;
    } }
  console.log('[city streets]', JSON.stringify({ tiles: st.tiles.length, marks: st.marks.length, tris: Math.round(tris), dip, float, worst: +worst.toFixed(3), faces }));
  check(st.tiles.length > 0 && st.marks.length > 0 && dip / faces < 0.002 && worst < 0.05 && float / faces < 0.01, `the streets lie on the ground: ${dip} of ${faces} points under it, ${float} float`);
  const seg = streetSegments(); let onSt = 0, treeFree = 0;
  for (const s of seg) for (let u = s.u0 + 3; u < s.u1 - 3; u += 7) { const x = s.alongX ? u : s.c, z = s.alongX ? s.c : u; if (onStreet(x, z)) onSt++; if (houses.treeBlock(x, z)) treeFree++; }
  check(onSt > 100 && treeFree === onSt && !onStreet(CITY.at.x + 900, CITY.at.z), `no tree grows in a street (${treeFree} of ${onSt} points kept clear)`);
  // the facades: one mesh and one glow mesh per 80 m tile, a budget of triangles, Low lighter
  const triOf = (L) => houses.city.filter((m) => m.userData.cityLod === L).reduce((n, m) => n + m.geometry.attributes.position.count / 3, 0);
  const cityTris = triOf('near'), farTris = triOf('far'), nTiles = houses.city.filter((m) => m.userData.cityLod === 'near').length;
  makeMaterials('medium'); const mid = blockGeometry(blocks[0]).S.reduce((n, g) => n + g.attributes.position.count, 0);
  makeMaterials('low'); const lo = blockGeometry(blocks[0]).S.reduce((n, g) => n + g.attributes.position.count, 0); makeMaterials();
  console.log('[city facades]', JSON.stringify({ meshes: houses.city.length, tiles: nTiles, tris: Math.round(cityTris), far: Math.round(farTris), blockMid: mid / 3, blockLow: lo / 3 }));
  check(nTiles <= 12 && houses.city.length <= nTiles * 3 && cityTris < 160000 && lo < mid * 0.85, `the facades are few meshes and within budget (${houses.city.length} meshes, ${Math.round(cityTris)} triangles; a block on Low ${lo / 3} against ${mid / 3})`);
  check(farTris > 0 && farTris < cityTris * 0.15 && houses.city.filter((m) => m.userData.cityLod === 'far').length === nTiles, `every tile has a far version under 15% of its triangles (${Math.round(farTris)} against ${Math.round(cityTris)})`);
}

console.log(fails ? `\n${fails} check(s) failed` : '\nall checks passed');
process.exit(fails ? 1 : 0);
