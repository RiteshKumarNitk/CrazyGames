import * as THREE from 'three';
import { makeMaterials, MAT, part, merge, clamp, lerp, rng } from './util.js';
import { Track, LAKE, HELIX, VALLEY, ISLAND1 } from './track.js';
import { PIRATE, PirateZoo, buildPirateWorld } from './pirate.js';
import { buildTerrain, buildWater, buildTrack, buildTunnel, buildProps, buildVegetation, buildSky, buildLandmarks, buildStation, QUALITY } from './world.js';
import { loadModels } from './models.js';
import { Zoo } from './animals.js';
import { Sound } from './audio.js';
import { Platform } from './sdk.js';
import { Vehicle, VEHICLES } from './vehicle.js';
import { Race, AmbientBikes, GaragePreview, Rain } from './race.js';
import { getTrail } from './course.js';
import { Knockout, KOInput } from './knockout/ko.js';
import { Lobby } from './mp.js';
import { SEA_Y } from './track.js';
import { LAT_WARN, LAT_DERAIL, JUMP_LEN, lateral, baseAccel, stationCap, splitLevels, speedProfile, autoTrims, planJumps, planCurves } from './features.js';

const $ = (id) => document.getElementById(id);
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));
const params = new URLSearchParams(location.search);
const DEBUG = params.has('debug');
const FILM = DEBUG && params.has('film');

let qLevel = 0;
let ko = null, koInput = null, mp = null;
let renderer, scene, camera, rig, track, zoo, sound, waterInfo, skyInfo, sun, hemi, landmarks, vegMeshes = [], groundTiles = [], cullT = 0;
let race = null, raceIsle = null, raceBike = null, ambient = null, raceAutoT = 0, garage = null, rain = null, weather = 'day', weatherBase = null, raceOpts = {};
let islandId = 1, ISL = null, world2 = null, env = null, modelsLoaded = false;
let hazards = [], keyItems = [], keysGot = 0, gOff = 0, airCool = 0;
let jumps = [], curves = [], hearts = 3, shields = 0, livesLost = 0, danger = 0, derailT = 0, lastHurt = '';
const jump = { t: -1, len: 10, ok: true, h: 1.4 };
let nugMesh, nuggets = [], trailing = [];
let hints = [];
let state = 'loading';
let paused = false;
const train = { s: 0, s0: 0, dist: 0, v: 0, lean: 0, front: { p: new THREE.Vector3(), t: new THREE.Vector3(), r: new THREE.Vector3(), u: new THREE.Vector3() } };
const input = { left: false, right: false, boost: false, brake: false, kLeft: false, kRight: false, kBoost: false, kBrake: false };
const look = { yaw: 0, pitch: 0, drag: null, hold: 0, hYaw: 0, hPitch: 0, mouse: false, mx: 0, my: 0, kL: false, kR: false, fixed: null };
let gold = 0, streak = 0, streakT = 0, time = 0, fov = 64, shake = 0, liftOn = false, inTunnel = false;
let save = {};
let LEVELS = [], lvl = null, earnedThisRide = 0, ridesSinceAd = 0, inAd = false, tutorialOn = false;
const SKINS = [
  { id: 'classic', name: 'Classic Red', price: 0, body: 0xd8382c, dark: 0xa82a20, trim: 0xffc61a, top: 0x2a2422 },
  { id: 'jungle', name: 'Jungle Green', price: 150, body: 0x3f9a3a, dark: 0x2a6a28, trim: 0xf0c64a, top: 0x3a2a1a },
  { id: 'ocean', name: 'Ocean Blue', price: 250, body: 0x2f82dc, dark: 0x1d5aa8, trim: 0xffffff, top: 0x1a2a44 },
  { id: 'dino', name: 'Dino Purple', price: 400, body: 0x8a4fc8, dark: 0x5f3590, trim: 0x9ae04a, top: 0x2a1a3a },
  { id: 'golden', name: 'Golden Express', price: 600, body: 0xf2b928, dark: 0xc08a10, trim: 0x8a3a1a, top: 0x3a2a1a },
  { id: 'night', name: 'Night Rider', price: 900, body: 0x2a2f42, dark: 0x171a24, trim: 0x38f0ff, top: 0x0c0e14 },
];
const settings = { hq: true, mouse: true };
let fpsSamples = [], qualityChecked = false;

// ------------------------------------------------------------------ boot
async function boot() {
  const bar = $('loadFill');
  const progress = (p) => { bar.style.width = `${Math.round(p * 100)}%`; };
  progress(0.02);
  await Platform.init();
  Platform.loadingStart();
  save = Platform.load();
  save.levels = save.levels || [];
  save.unlocked = save.unlocked || 1;
  save.wallet = save.wallet || 0;
  save.skins = save.skins || ['classic'];
  save.skin = save.skin || 'classic';
  save.vehicle = (DEBUG && params.get('veh')) || save.vehicle || 'train';
  save.vehicles = save.vehicles || ['train'];
  save.up = Object.assign({ magnet: 0, shield: 0, turbo: 0, heart: 0 }, save.up || {});
  save.garage = Object.assign({ animals: ['tiger'], animal: 'tiger', bikes: ['sport'], bike: 'sport', paints: ['blue'], paint: 'blue' }, save.garage || {});
  save.keys = save.keys || [];
  migrate(save); if (save.isl2) migrate(save.isl2);
  Object.assign(settings, save.settings || {});
  document.body.classList.toggle('touch', Platform.device !== 'desktop');
  if (Platform.device !== 'desktop' || params.has('lowq')) { QUALITY.trees = 0.5; QUALITY.shadows = false; QUALITY.far = 300; }
  if (!save.settings && Platform.device !== 'desktop') settings.hq = false;
  if (!settings.hq) { QUALITY.shadows = false; QUALITY.far = 300; }

  renderer = new THREE.WebGLRenderer({ antialias: Platform.device === 'desktop', powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, Platform.device === 'desktop' ? 1.5 : 1.25));
  renderer.setSize(window.innerWidth, window.innerHeight);
  $('game').appendChild(renderer.domElement);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = QUALITY.shadows;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  camera = new THREE.PerspectiveCamera(64, window.innerWidth / window.innerHeight, 0.1, 2600);
  camera.rotation.order = 'YXZ';
  makeMaterials();
  const startIsland = DEBUG && params.has('island') ? +params.get('island') : 1;
  await loadIsland(startIsland, progress);
  sound = new Sound();
  sound.setPlatformMuted(Platform.muted());
  sound.setVolumes(settings.mv ?? 1, settings.sv ?? 1);
  Platform.onSettings((s) => { if (s && 'muteAudio' in s) sound.setPlatformMuted(!!s.muteAudio); });
  bindInput();
  buildMenus();
  lvl = LEVELS[0];
  resetRide();
  window.addEventListener('resize', onResize);
  onResize();
  $('loading').classList.add('hidden');
  Platform.loadingStop();
  showTitle();
  showUserChip();
  if (DEBUG && params.has('cover')) document.body.classList.add('cover');
  if (DEBUG && params.has('ko')) { startKnockout(); }
  if (DEBUG && params.has('race')) { show(null); startRace(params.get('race') === 'bike' ? 'bike' : 'isle', +(params.get('stage') || 0), { solo: params.has('tt'), boss: params.has('boss'), weather: params.get('w') || 'day' }).then(() => { if (params.has('auto') && race && race.sim) { const p = race.sim.player; p.ai = { react: 0.3, lead: [0.3, 0.6], mistake: 0.05, laneSkill: 0.85, boost: 0.7, brake: 0.85, pace: 1 }; p.mind = { wrongT: 0, decided: -1, laneT: 0, err: 0 }; } if (params.has('rd') && race) race.debugSkip(+params.get('rd')); if (race) race.maxSteps = 16 * TS; }); }
  if (DEBUG && params.has('fov')) { fov = +params.get('fov'); }
  if (DEBUG && params.has('s')) {
    show(null);
    const ds = +params.get('s');
    lvl = LEVELS.find((l) => ds >= l.start && ds < l.end) || LEVELS[0];
    resetRide();
    attachCamera(true);
    state = 'ride'; $('title').classList.add('hidden');
    train.dist = ds; train.v = +(params.get('v') || 8);
    if (params.has('yaw')) { look.fixed = +params.get('yaw'); look.yaw = look.fixed; }
    if (params.has('pitch')) { look.fixedP = +params.get('pitch'); }
    if (params.has('lean')) input.kRight = true;
    Platform.gameplayStart();
  }
  last = performance.now();
  if (FILM) setupFilm(); else requestAnimationFrame(loop);
}

// ------------------------------------------------------------------ islands
const ISLAND_1 = {
  id: 1, name: 'Dino Jungle', cfg: ISLAND1, station: [0, 160], loadingText: 'Growing the jungle...',
  levelNames: ['Jungle Start', 'Canyon Run', 'Sea Cliffs', 'Temple & Volcano', 'Dino Valley', 'Giant Tree', 'Mine Tunnel', 'Lagoon Home'],
  terrain: {}, veg: {}, sky: {}, tunnelDecor: undefined,
  build(tr, sc, s0) { waterInfo = buildWater(tr, sc); buildProps(tr, sc, s0); landmarks = buildLandmarks(tr, sc); },
  makeZoo: (sc, tr) => new Zoo(sc, tr),
  levels(at, L) {
    const s1 = at(287, 624), s2 = at(118, 180), s3 = at(-141, 37);
    return [
      { name: 'Jungle & Canyon', start: 0, end: s1, station: 'Beach Station', side: 1, roof: 0x2f8fd0 },
      { name: 'Sea, Temple & Volcano', start: s1, end: s2, station: 'Dino Plains', side: -1, roof: 0x3fa34a },
      { name: 'Dino Valley & Giant Tree', start: s2, end: s3, station: 'Lake Station', side: -1, roof: 0xd08a2f },
      { name: 'Mine Tunnel & Lagoon', start: s3, end: L, station: 'Island Rush', side: 1, roof: 0xd2473a },
    ];
  },
  slowZones: (at) => [[at(128, 420) - 10, at(150, 484), 5.5], [at(180, 236), at(124, 188), 6], [at(362, 716) - 20, at(456, 714), 6.5]],
  extraHints(at, dOf) {
    const h = [];
    for (const [a] of track.ranges) h.push({ d: dOf(a * track.ds) - 22, text: 'Into the dark mine tunnel!' });
    h.push({ d: dOf(track.sOf(HELIX.x + 21, HELIX.z)) - 40, text: 'Look up! The giant jungle tree!' });
    h.push({ d: dOf(track.sOf(-140, -96)) - 50, text: 'Waterfall ahead!' });
    return h;
  },
  view(t, cam) {
    const a = Math.sin(t * 0.04) * 0.35;
    cam.position.set(370 + Math.sin(a) * 90, 34 + Math.sin(t * 0.11) * 3, 800 - (1 - Math.cos(a)) * 40);
    cam.lookAt(440, 18, 540);
  },
};
const ISLAND_2 = {
  ...PIRATE,
  build(tr, sc, s0) {
    world2 = buildPirateWorld(tr, sc);
    waterInfo = world2;
    landmarks = { update: () => ({}) };
    buildStation(tr, sc, s0, 1, 'Pirate Cove', 0x8a3a1a);
  },
  makeZoo: (sc, tr) => new PirateZoo(sc, tr, world2),
};
const ISLANDS = [null, ISLAND_1, ISLAND_2];
const STARS_FOR_2 = 10;
const islandStars = (id) => prog(id).levels.reduce((b, r) => b + (r ? r.stars : 0), 0);
const island2Open = () => (!!(save.levels && save.levels[7]) && islandStars(1) >= STARS_FOR_2) || !!(save.bikes && save.bikes.best && save.bikes.best[3] && save.bikes.best[3].place <= 3) || (DEBUG && params.has('island'));
// old saves had 4 levels per island; each is now two
function migrate(P) {
  if (P.v8) return;
  const nl = [];
  (P.levels || []).forEach((r, i) => { if (r) { nl[2 * i] = { ...r }; nl[2 * i + 1] = { ...r }; } });
  P.levels = nl; P.unlocked = Math.min(8, Math.max(1, (P.unlocked || 1) * 2 - 1)); P.keys = []; P.v8 = true;
}

function makeScene() {
  scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xcfe6f2, 90, QUALITY.far - 10);
  hemi = new THREE.HemisphereLight(0xe6f4ff, 0x4f6e38, 1.75);
  scene.add(hemi);
  sun = new THREE.DirectionalLight(0xfff0d6, 2.9);
  sun.position.set(55, 100, 35);
  if (QUALITY.shadows) {
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const sc = sun.shadow.camera; sc.left = -65; sc.right = 65; sc.top = 65; sc.bottom = -65; sc.near = 1; sc.far = 320;
    sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.06;
  }
  renderer.shadowMap.enabled = QUALITY.shadows;
  scene.add(sun); scene.add(sun.target);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(60, 24), new THREE.MeshBasicMaterial({ color: 0xfff6d8, fog: false }));
  disc.position.set(55, 100, 35).normalize().multiplyScalar(1700);
  disc.lookAt(0, 0, 0); scene.add(disc);
  const halo = new THREE.Mesh(new THREE.CircleGeometry(160, 24), new THREE.MeshBasicMaterial({ color: 0xfff2c8, fog: false, transparent: true, opacity: 0.25, depthWrite: false }));
  halo.position.copy(disc.position).multiplyScalar(1.01); halo.lookAt(0, 0, 0); scene.add(halo);
}
function disposeScene() {
  if (camera.parent) camera.parent.remove(camera);
  const shared = new Set(Object.values(MAT));
  scene.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) [].concat(o.material).forEach((m) => { if (!shared.has(m)) { if (m.map) m.map.dispose(); m.dispose(); } });
  });
  if (sun && sun.shadow && sun.shadow.map) sun.shadow.map.dispose();
  scene = null;
}
async function loadIsland(id, progress = () => {}) {
  const I = ISLANDS[id];
  islandId = id; ISL = I;
  $('loadText').textContent = I.loadingText;
  if (scene) disposeScene();
  makeScene();
  if (race) race.stop();
  for (const v of ambient ? ambient.views : []) v.dispose();
  if (garage) garage.hide();
  if (ko) { ko.stop(); ko = null; }
  race = raceIsle = raceBike = ambient = garage = null;
  weatherBase = null; weather = 'day';
  rig = null; vehicle = null; zoo = null; world2 = null; waterInfo = null; landmarks = null;
  nuggets = []; sparks = []; hazards = []; keyItems = []; vegMeshes = [];
  const steps = [
    () => { track = new Track(I.cfg); },
    () => { skyInfo = buildSky(scene, I.sky); },
    () => { const g = buildTerrain(track, I.terrain); groundTiles = g.children; scene.add(g); },
    () => { train.s0 = track.sOf(I.station[0], I.station[1]); planIsland(); if (id !== 1) buildTrack(track, scene, train.s0, jumps.map((j) => [(train.s0 + j.d) % track.L, (train.s0 + j.d) % track.L + JUMP_LEN])); },
    () => { if (id !== 1) buildTunnel(track, scene, I.tunnelDecor); },
    () => { I.build(track, scene, train.s0); },
    () => { vegMeshes = buildVegetation(track, scene, I.veg); },
    () => (modelsLoaded ? null : loadModels('models/', (p) => { $('loadText').textContent = `Waking up the animals... ${Math.round(p * 100)}%`; }).then(() => { modelsLoaded = true; })),
    () => { zoo = I.makeZoo(scene, track); },
    () => {
      if (id !== 1) return;
      raceIsle = new Race({ scene, camera, sound, coinGeo: coinGeometry, getSave: () => save, onEnd: raceEnded, kind: 'isle' });
      raceBike = new Race({ scene, camera, sound, coinGeo: coinGeometry, getSave: () => save, onEnd: raceEnded, kind: 'trail', track, s0: track.sOf(0, 160) });
      raceIsle.onMission = raceBike.onMission = (t, n) => mission(t, n);
      ambient = new AmbientBikes(scene, getTrail(track));
      garage = new GaragePreview(scene, getTrail(track), raceBike.stages[0].start + 60);
      if (!rain) rain = new Rain(scene); else scene.add(rain.mesh);
      race = raceIsle;
      if (!koInput) koInput = new KOInput(() => state === 'ko' && ko && ko.active && ko.phase === 'run' && !paused);
      ko = new Knockout({ scene, camera, sound, seaY: SEA_Y, input: koInput, getPlayer: koPlayer, onResult: koResult, onWinFx: confetti, onNetLost: onlineLost, debug: { timeout: DEBUG && params.has('kotimeout') ? +params.get('kotimeout') : 0 } });
    },
    () => {
      if (id !== 1) { buildLevels(); buildMarkers(); }
      buildTrain(); buildNuggets(); buildTreasure(); buildHints();
      // Dino Jungle has no coaster any more: the trail is a road now
      const coasterOff = id === 1;
      rig.visible = !coasterOff; for (const c of trailing) c.visible = !coasterOff;
      if (nugMesh) nugMesh.visible = !coasterOff; if (gemMesh) gemMesh.visible = !coasterOff;
      for (const k of keyItems) k.mesh.visible = !coasterOff;
      for (const h of hazards) if (h.obj) h.obj.visible = !coasterOff;
    },
  ];
  for (let i = 0; i < steps.length; i++) {
    await steps[i]();
    progress(0.05 + (0.95 * (i + 1)) / steps.length);
    await nextFrame();
  }
  env = { scene, fog: scene.fog, hemi, sun, sky: skyInfo.sky, clouds: skyInfo.clouds, mountains: skyInfo.mountains, near: 90, far: QUALITY.far - 10 };
  document.body.classList.toggle('isl2', id === 2);
  save.island = id;
  cullT = 0;
}
async function switchIsland(id) {
  if (id === islandId) return;
  state = 'loading';
  $('loading').classList.remove('hidden');
  const bar = $('loadFill');
  await loadIsland(id, (p) => { bar.style.width = `${Math.round(p * 100)}%`; });
  lvl = LEVELS[0]; resetRide();
  $('loading').classList.add('hidden');
  Platform.save(save);
}

// ------------------------------------------------------------------ train
let vehicle = null;
function buildTrain() {
  if (!rig) { rig = new THREE.Group(); scene.add(rig); rig.add(camera); camera.position.set(0, 1.78, 0.32); }
  if (vehicle) vehicle.dispose();
  const sk = SKINS.find((k) => k.id === save.skin) || SKINS[0];
  vehicle = new Vehicle(save.vehicle || 'train', sk);
  vehicle.attach(rig, scene);
  trailing = vehicle.cars;
  if (track) { train.s = (train.s0 + train.dist) % track.L; placeOnTrack(rig, train.s); for (let k = 0; k < trailing.length; k++) placeOnTrack(trailing[k], train.s - 2.95 * (k + 1) + 0.25); }
}

// ------------------------------------------------------------------ levels
// levels, trim brakes, jumps and sharp curves are worked out once per island, before the rails are built
function planIsland() {
  const L = track.L;
  const dOf = (s) => ((s - train.s0) % L + L) % L;
  const at = (x, z) => dOf(track.sOf(x, z));
  const low = (d) => islandId === 2 && track.pos[track.idx((train.s0 + d) % L) * 3 + 1] < 1.5; // under the sea
  LEVELS = splitLevels(ISL.levels(at, L), track, train.s0, ISL.levelNames, low);
  LEVELS.forEach((l, i) => { l.i = i; l.isl = islandId; });
  slowZones = autoTrims(track, train.s0, LEVELS, ISL.slowZones(at));
  const prof = speedProfile(track, train.s0, LEVELS, slowZones);
  jumps = planJumps(track, train.s0, LEVELS, prof, (d) => !low(d) && !slowZones.some((z) => d > z[0] - 25 && d < z[1] + 25));
  curves = planCurves(track, train.s0, LEVELS).filter((c) => !jumps.some((j) => Math.abs(j.d - c.d) < 60));
}
function buildLevels() {
  const L = track.L;
  for (const l of LEVELS) if (!l.checkpoint && l.end < L - 1) buildStation(track, scene, (train.s0 + l.end) % L, l.side, l.station, l.roof);
}

// checkpoint arches, jump warnings and curve signs
function signTex(lines, bg, fg) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, 256, 128);
  g.strokeStyle = fg; g.lineWidth = 10; g.strokeRect(6, 6, 244, 116);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach((t, i) => { g.font = `900 ${i ? 34 : 44}px sans-serif`; g.fillText(t, 128, lines.length === 1 ? 66 : 44 + i * 44); });
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide });
}
function buildMarkers() {
  const L = track.L, f = { p: new THREE.Vector3(), t: new THREE.Vector3(), r: new THREE.Vector3(), u: new THREE.Vector3() };
  const mats = {
    cp: signTex(['CHECKPOINT'], '#2f9a3f', '#ffffff'),
    jump: signTex(['JUMP!', 'BOOST \u25B2'], '#ff8a1a', '#2a1200'),
    curve: signTex(['SHARP CURVE', 'SLOW \u25BC'], '#ffd23f', '#2a1200'),
  };
  const post = new THREE.CylinderGeometry(0.12, 0.12, 1, 6);
  const postMat = new THREE.MeshLambertMaterial({ color: 0x5a4a3a });
  const at = (d, side, out, up) => { track.frame((train.s0 + d) % L, f); return f.p.clone().addScaledVector(f.r, side * out).addScaledVector(f.u, up); };
  const sign = (d, side, mat, w = 2.4, hgt = 1.2) => {
    const p = at(d, side, 2.4, 0);
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(w, hgt), mat);
    pl.position.copy(p).add(new THREE.Vector3(0, 2.6, 0));
    pl.lookAt(pl.position.clone().sub(f.t)); scene.add(pl);
    const ps = new THREE.Mesh(post, postMat); ps.scale.y = 2.6; ps.position.copy(p).add(new THREE.Vector3(0, 1.3, 0)); scene.add(ps);
  };
  for (const l of LEVELS) {
    if (!l.checkpoint) continue;
    for (const side of [-1, 1]) { const p = at(l.end, side, 2.3, 0); const ps = new THREE.Mesh(post, postMat); ps.scale.set(1.5, 4.6, 1.5); ps.position.copy(p).add(new THREE.Vector3(0, 1.8, 0)); scene.add(ps); }
    const top = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.1), mats.cp);
    top.position.copy(at(l.end, 0, 0, 4.1)); top.lookAt(top.position.clone().sub(f.t)); scene.add(top);
  }
  for (const j of jumps) {
    sign(j.d - 55, 1, mats.jump); sign(j.d - 55, -1, mats.jump);
    // striped stoppers at both broken ends
    for (const e of [j.d - 0.3, j.end + 0.3]) for (const side of [-1, 1]) {
      const p = at(e, side, 0.8, 0.25);
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.2), new THREE.MeshLambertMaterial({ color: side > 0 ? 0xff8a1a : 0x222222 }));
      b.position.copy(p); b.lookAt(p.clone().add(f.t)); scene.add(b);
    }
  }
  for (const c of curves) sign(c.d - 40, 1, mats.curve);
}
const tmpF = { p: new THREE.Vector3(), t: new THREE.Vector3(), r: new THREE.Vector3(), u: new THREE.Vector3() };
const basis = new THREE.Matrix4(), negT = new THREE.Vector3();
function placeOnTrack(obj, s) {
  track.frame(s, tmpF);
  negT.copy(tmpF.t).negate();
  basis.makeBasis(tmpF.r, tmpF.u, negT);
  obj.quaternion.setFromRotationMatrix(basis);
  obj.position.copy(tmpF.p);
}

// ------------------------------------------------------------------ gold coins and gems
let gemMesh, sparkMesh, sparks = [];
const GEM_COLS = [0xff3b5c, 0x3bb8ff, 0x4dff8a, 0xc77dff];
function coinGeometry() {
  const star = new THREE.Shape();
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * Math.PI * 2 - Math.PI / 2, r = k % 2 ? 0.07 : 0.16;
    k ? star.lineTo(Math.cos(a) * r, Math.sin(a) * r) : star.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  const starG = new THREE.ExtrudeGeometry(star, { depth: 0.02, bevelEnabled: false });
  const sf = part(starG.clone(), 0xfff1a8, [0, 0, 0.04]);
  const sb = part(starG, 0xfff1a8, [0, 0, -0.06]);
  return merge([
    part(new THREE.CylinderGeometry(0.29, 0.29, 0.08, 24), 0xffc61a, [0, 0, 0], [Math.PI / 2, 0, 0]),
    part(new THREE.TorusGeometry(0.28, 0.035, 6, 24), 0xd99400, [0, 0, 0]),
    sf, sb,
  ]);
}
function buildNuggets() {
  const r = rng(99);
  const list = [];
  const L = track.L;
  for (let d = 55; d < L - 70; d += 30 + r() * 26) {
    const n = 6 + Math.floor(r() * 4);
    const pattern = r();
    let lane = Math.floor(r() * 3) - 1;
    const gemAt = r() < 0.22 ? Math.floor(n / 2) : -1;
    if (LEVELS.some((l) => (d > l.end - 70 && d < l.end + 45))) continue;
    for (let k = 0; k < n; k++) {
      let ln = lane;
      if (pattern < 0.3) ln = k < n / 2 ? lane : -lane || (k % 2 ? 1 : -1);
      else if (pattern < 0.5) ln = [-1, 0, 1, 0][k % 4];
      list.push({ d: d + k * 2.8, lane: ln, got: false, pop: 0, gem: k === gemAt, value: k === gemAt ? 5 : 1 });
    }
  }
  nuggets = list;
  let ci = 0, gi = 0;
  for (const n of nuggets) n.idx = n.gem ? gi++ : ci++;
  nugMesh = new THREE.InstancedMesh(coinGeometry(), new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0x6a4400 }), Math.max(1, ci));
  const gg = new THREE.OctahedronGeometry(0.3, 0); gg.scale(1, 1.4, 1);
  gemMesh = new THREE.InstancedMesh(gg, new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x333333, flatShading: true }), Math.max(1, gi));
  const c = new THREE.Color();
  nuggets.filter((n) => n.gem).forEach((n, i) => gemMesh.setColorAt(i, c.set(GEM_COLS[i % GEM_COLS.length])));
  for (const m of [nugMesh, gemMesh]) { m.frustumCulled = false; scene.add(m); }
  for (const n of nuggets) {
    track.frame((train.s0 + n.d) % L, tmpF);
    n.pos = tmpF.p.clone().addScaledVector(tmpF.r, n.lane * 1.05).addScaledVector(tmpF.u, 1.2);
    n.yaw = Math.atan2(tmpF.t.x, tmpF.t.z);
  }
  // sparkles for pickups
  const sg = new THREE.OctahedronGeometry(0.07, 0);
  sparkMesh = new THREE.InstancedMesh(sg, new THREE.MeshBasicMaterial({ color: 0xffe27a, toneMapped: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }), 180);
  sparkMesh.frustumCulled = false; scene.add(sparkMesh);
  for (let i = 0; i < 180; i++) sparks.push({ p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0 });
}

const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), s4 = new THREE.Vector3(), yAxis = new THREE.Vector3(0, 1, 0), p4 = new THREE.Vector3();
let sparkNext = 0;
function burst(pos, n, gem) {
  for (let k = 0; k < n; k++) {
    const sp = sparks[sparkNext]; sparkNext = (sparkNext + 1) % sparks.length;
    sp.p.copy(pos); sp.v.set((Math.random() - 0.5) * 5, Math.random() * 4 + 1, (Math.random() - 0.5) * 5).multiplyScalar(gem ? 1.4 : 1);
    sp.life = 0.5 + Math.random() * 0.25;
  }
}
function updateNuggets(dt) {
  for (let i = 0; i < nuggets.length; i++) {
    const n = nuggets[i];
    let sc = 1;
    if (n.got) { n.pop += dt; sc = n.pop < 0.12 ? 1 + n.pop * 4 : 0; }
    else if (state === 'ride' || state === 'done') {
      const ahead = n.d - train.dist;
      if (ahead < 0) sc = 0; // missed: gone
      else if (ahead < 2.2) sc = ahead / 2.2; // shrink away instead of flying through the rider's face
    }
    q4.setFromAxisAngle(yAxis, n.yaw + time * (n.gem ? 1.5 : 3.2) + i);
    p4.copy(n.pos); p4.y += Math.sin(time * 3 + i) * 0.08;
    m4.compose(p4, q4, s4.set(sc, sc, sc));
    (n.gem ? gemMesh : nugMesh).setMatrixAt(n.idx, m4);
  }
  nugMesh.instanceMatrix.needsUpdate = true; gemMesh.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < sparks.length; i++) {
    const sp = sparks[i];
    if (sp.life > 0) { sp.life -= dt; sp.v.y -= 9 * dt; sp.p.addScaledVector(sp.v, dt); }
    const k = Math.max(0, sp.life) * 1.6;
    m4.compose(sp.p, q4.identity(), s4.set(k, k, k));
    sparkMesh.setMatrixAt(i, m4);
  }
  sparkMesh.instanceMatrix.needsUpdate = true;
}

// a little coin flies from the pickup to the counter
const _proj = new THREE.Vector3();
let flyCount = 0;
function flyToCounter(pos, gem) {
  if (flyCount > 14) return;
  _proj.copy(pos).project(camera);
  if (_proj.z > 1) return;
  const x = (_proj.x * 0.5 + 0.5) * window.innerWidth, y = (-_proj.y * 0.5 + 0.5) * window.innerHeight;
  const el = document.createElement('div');
  el.className = gem ? 'fly gem' : 'fly';
  if (gem) el.textContent = '+5';
  el.style.transform = `translate(${x}px, ${y}px) scale(1.2)`;
  document.body.appendChild(el); flyCount++;
  const t = $('gold').getBoundingClientRect();
  requestAnimationFrame(() => requestAnimationFrame(() => { el.style.transform = `translate(${t.left + 20}px, ${t.top + 18}px) scale(0.5)`; el.style.opacity = '0.6'; }));
  setTimeout(() => { el.remove(); flyCount--; }, 620);
}

function checkCollect(prevDist, dist) {
  for (const n of nuggets) {
    if (n.got || n.d <= prevDist || n.d > dist) continue;
    if (Math.abs(train.lean - n.lane) < 0.62 + 0.3 * save.up.magnet) {
      n.got = true; n.pop = 0; gold += n.value; streak++; streakT = 1.2;
      if (sound) n.gem ? sound.gem() : sound.coin(streak);
      burst(n.pos, n.gem ? 22 : 10, n.gem);
      flyToCounter(n.pos, n.gem);
      const el = $('gold'); el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
      $('goldCount').textContent = gold;
      if (tutorialOn && gold >= 5) endTutorial();
      if (streak % 10 === 0 && vehicle) { vehicle.lookBack(1.3); showHint(`${streak} in a row!`); }
    } else streak = 0;
  }
}

// ------------------------------------------------------------------ treasure keys and hazards (Pirate Cove)
const keyGeo = () => merge([
  part(new THREE.TorusGeometry(0.22, 0.07, 6, 14), 0xffd23f, [0, 0.32, 0]),
  part(new THREE.BoxGeometry(0.09, 0.62, 0.09), 0xffc61a, [0, -0.12, 0]),
  part(new THREE.BoxGeometry(0.2, 0.08, 0.09), 0xffc61a, [0.1, -0.36, 0]),
  part(new THREE.BoxGeometry(0.14, 0.08, 0.09), 0xffc61a, [0.07, -0.2, 0]),
]);
const eggGeo = () => merge([
  part(new THREE.SphereGeometry(0.3, 12, 8), 0xfff1d0, [0, 0, 0], [0, 0, 0], [1, 1.3, 1]),
  part(new THREE.SphereGeometry(0.08, 6, 4), 0x5fbf4a, [0.2, 0.12, 0.16]),
  part(new THREE.SphereGeometry(0.07, 6, 4), 0x5fbf4a, [-0.18, -0.05, 0.2]),
  part(new THREE.SphereGeometry(0.09, 6, 4), 0x5fbf4a, [0.02, 0.26, -0.22]),
  part(new THREE.SphereGeometry(0.07, 6, 4), 0x5fbf4a, [-0.1, -0.22, -0.2]),
]);
function buildTreasure() {
  hazards = []; keyItems = [];
  const L = track.L;
  const keyMat = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0x7a5a00 });
  const kg = islandId === 2 ? keyGeo() : eggGeo();
  const tubeSet = new Set(world2 ? world2.tubeIdx : []);
  const laneFree = (d) => { const busy = new Set(nuggets.filter((n) => Math.abs(n.d - d) < 6).map((n) => n.lane)); const free = [-1, 0, 1].filter((x) => !busy.has(x)); return free.length ? free[Math.floor(Math.random() * free.length)] : (Math.random() < 0.5 ? -1 : 1); };
  for (const l of LEVELS) {
    for (const k of [0.27, 0.55, 0.8]) {
      let d = l.start + (l.end - l.start) * k;
      for (const j of jumps) if (d > j.d - 12 && d < j.end + 12) d = j.end + 14;
      const lane = laneFree(d);
      track.frame((train.s0 + d) % L, tmpF);
      const m = new THREE.Mesh(kg, keyMat);
      m.position.copy(tmpF.p).addScaledVector(tmpF.r, lane * 1.05).addScaledVector(tmpF.u, 1.35);
      m.scale.setScalar(1.6);
      scene.add(m);
      keyItems.push({ d, lane, mesh: m, got: false, lv: l.i });
    }
    const runs = nuggets.filter((n) => n.d > l.start + 60 && n.d < l.end - 70).map((n) => n.d).sort((a, b) => a - b);
    let lastH = l.start;
    for (let i = 1; i < runs.length; i++) {
      const gap = runs[i] - runs[i - 1];
      if (gap < 14) continue;
      const d = (runs[i] + runs[i - 1]) / 2;
      if (islandId === 1 && l.i === 0) break;
      if (d - lastH < (l.i < 2 ? 140 : 85)) continue;
      if (jumps.some((j) => d > j.d - 45 && d < j.end + 25) || curves.some((c) => d > c.d - 45 && d < c.d + 30)) continue;
      const idx = track.idx((train.s0 + d) % L);
      if (tubeSet.has(idx) || track.tunnel[idx]) continue;
      if (keyItems.some((k) => Math.abs(k.d - d) < 10)) continue;
      const type = islandId === 1 ? 'rock' : l.i >= 6 ? 'tentacle' : 'barrel';
      const lane = Math.floor(Math.random() * 3) - 1;
      hazards.push({ d, lane, type, lv: l.i, obj: makeHazard(type, d, lane), hit: false });
      lastH = d;
    }
  }
}
function makeHazard(type, d, lane) {
  const g = new THREE.Group();
  track.frame((train.s0 + d) % track.L, tmpF);
  g.position.copy(tmpF.p);
  g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(tmpF.r, tmpF.u, tmpF.t.clone().negate()));
  scene.add(g);
  if (type === 'barrel' || type === 'rock') {
    g.add(new THREE.Mesh(merge([
      part(new THREE.BoxGeometry(0.3, 5.8, 0.3), 0x6b4423, [-2.7, 2.9, 0]),
      part(new THREE.BoxGeometry(0.3, 5.8, 0.3), 0x6b4423, [2.7, 2.9, 0]),
      part(new THREE.BoxGeometry(5.8, 0.35, 0.35), 0x6b4423, [0, 5.8, 0]),
    ]), MAT.v));
    const sw = new THREE.Group(); sw.position.set(lane * 1.05, 5.65, 0); g.add(sw);
    if (type === 'rock') sw.add(new THREE.Mesh(merge([
      part(new THREE.CylinderGeometry(0.04, 0.04, 2.6, 4), 0x4f7a2a, [0, -1.3, 0]),
      part(new THREE.DodecahedronGeometry(0.62, 0), 0x8f8a80, [0, -3.0, 0]),
    ]), MAT.v));
    else sw.add(new THREE.Mesh(merge([
      part(new THREE.CylinderGeometry(0.03, 0.03, 2.6, 4), 0xc9b28a, [0, -1.3, 0]),
      part(new THREE.CylinderGeometry(0.42, 0.42, 0.95, 10), 0x8a5a32, [0, -3.05, 0]),
      part(new THREE.CylinderGeometry(0.44, 0.44, 0.08, 10), 0x3a3a3a, [0, -2.75, 0]),
      part(new THREE.CylinderGeometry(0.44, 0.44, 0.08, 10), 0x3a3a3a, [0, -3.35, 0]),
    ]), MAT.v));
    g.userData.swing = sw;
  } else {
    const side = lane === 0 ? (Math.random() < 0.5 ? -1 : 1) : Math.sign(lane);
    const root = new THREE.Group(); root.position.set(side * 7, -6, 0); g.add(root);
    let parent = root; const segs = [];
    for (let k = 0; k < 9; k++) {
      const r0 = 0.75 * (1 - k / 10) + 0.12, len = 1.6;
      const sgm = new THREE.Group(); sgm.position.y = k === 0 ? 0 : len;
      sgm.add(new THREE.Mesh(merge([part(new THREE.CylinderGeometry(r0 * 0.85, r0, len, 7), 0xa83a6a, [0, len / 2, 0]), part(new THREE.SphereGeometry(r0 * 0.38, 6, 4), 0xe0739a, [-side * r0 * 0.8, len / 2, 0])]), MAT.v));
      parent.add(sgm); segs.push(sgm); parent = sgm;
    }
    g.userData.tent = { root, segs, side, lane };
  }
  return g;
}
function updateTreasure(dt) {
  for (const k of keyItems) {
    if (k.got) { k.mesh.scale.multiplyScalar(Math.max(0, 1 - dt * 8)); k.mesh.position.y += dt * 3; continue; }
    k.mesh.rotation.y += dt * 2.5;
    const ahead = k.d - train.dist;
    if (state === 'ride' && ahead < 2.2 && ahead >= 0) k.mesh.scale.setScalar(1.6 * ahead / 2.2);
    if (state === 'ride' && ahead < 0) k.mesh.visible = false;
  }
  for (const h of hazards) {
    const ahead = h.d - train.dist;
    const near = ahead > -10 && ahead < 120;
    h.obj.visible = near || state !== 'ride';
    if (!h.obj.visible) continue;
    if (h.type !== 'tentacle') h.obj.userData.swing.rotation.z = Math.sin(time * 2 + h.d) * (h.hit ? 0.9 : 0.12);
    else {
      const T = h.obj.userData.tent;
      const up = clamp(1 - (ahead - 8) / 40, 0, 1);
      T.root.position.y = lerp(-14, -4, up);
      T.segs.forEach((sg, i) => { sg.rotation.z = T.side * (0.05 + up * 0.17 + Math.sin(time * 2 + i * 0.6) * 0.04); });
    }
  }
}
function checkTreasure(prevDist, dist) {
  for (const k of keyItems) {
    if (k.got || k.d <= prevDist || k.d > dist) continue;
    if (Math.abs(train.lean - k.lane) < 0.62) {
      k.got = true; keysGot++;
      sound && sound.gem();
      burst(k.mesh.position, 26, true);
      renderKeys(true);
      const what = islandId === 2 ? 'treasure key' : 'dino egg';
      showHint(keysGot >= 3 ? `All 3 ${what}s! +50 gold at the end!` : `${islandId === 2 ? 'Treasure key' : 'Dino egg'} ${keysGot} / 3!`);
      mission('keys', 1);
    }
  }
  for (const h of hazards) {
    if (h.hit || h.d <= prevDist || h.d > dist) continue;
    if (Math.abs(train.lean - h.lane) < 0.7 && jump.t < 0) {
      h.hit = true;
      track.frame(train.s + 2, tmpF);
      burst(tmpF.p.clone().addScaledVector(tmpF.u, 1.6), 18, false);
      showHint(h.type === 'tentacle' ? 'Ouch! A tentacle! Lean away!' : 'Bonk! Lean away to dodge!');
      damage('hazard');
    }
  }
}
function renderKeys(bump) {
  const el = $('keys');
  el.innerHTML = [0, 1, 2].map((k) => `<span class="key${k < keysGot ? ' on' : ''}">${islandId === 2 ? '&#128477;' : '&#129370;'}</span>`).join('');
  if (bump) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
}

// ------------------------------------------------------------------ hints
function buildHints() {
  const L = track.L;
  const dOf = (s) => ((s - train.s0) % L + L) % L;
  const at = (x, z) => dOf(track.sOf(x, z));
  hints = zoo.hints.map((h) => ({ d: dOf(h.s), text: h.text, key: h.key }));
  // drops
  let last = -999;
  for (let i = 0; i < track.N; i++) {
    const slope = track.tan[i * 3 + 1];
    const d = dOf(i * track.ds);
    if (slope < -0.17 && d - last > 120) { hints.push({ d: d - 30, text: 'Big drop ahead! Hold on!', key: 'drop' }); last = d; }
  }
  hints.push(...ISL.extraHints(at, dOf));
  const firstHaz = {};
  for (const h of hazards) if (firstHaz[h.lv] === undefined) { firstHaz[h.lv] = 1; hints.push({ d: h.d - 45, text: h.type === 'tentacle' ? 'Tentacles! Lean away from them!' : h.type === 'rock' ? 'Swinging rocks! Lean away!' : 'Watch out! Lean away from the barrels!' }); }
  const touch = document.body.classList.contains('touch');
  for (const j of jumps) hints.push({ d: j.d - 60, text: touch ? 'Broken track! Hold BOOST to jump!' : 'Broken track! Hold \u2191 to BOOST and jump!', key: 'jump' });
  for (const c of curves) hints.push({ d: c.d - 42, text: touch ? 'Sharp curve! Hold SLOW!' : 'Sharp curve! Hold \u2193 to slow down!', key: 'curve' });
  hints = hints.filter((h) => h.d > 20 && h.d < L - 40).sort((a, b) => a.d - b.d);
  // safety hints win over scenery ones that land too close
  hints = hints.filter((h) => h.key === 'jump' || h.key === 'curve' || !hints.some((o) => (o.key === 'jump' || o.key === 'curve') && Math.abs(o.d - h.d) < 25));
}

let hintTimer = 0;
function showHint(text) {
  const el = $('hint');
  el.textContent = text;
  el.classList.add('show');
  hintTimer = 2.8;
}

// ------------------------------------------------------------------ ride flow
function levelNuggets(l) { return nuggets.filter((n) => n.d >= l.start && n.d < l.end); }
function levelValue(l) { return levelNuggets(l).reduce((a, n) => a + n.value, 0); }

function resetRide() {
  train.dist = lvl.start; train.v = 0; train.lean = 0;
  gold = 0; streak = 0;
  for (const n of nuggets) { n.got = false; n.pop = 0; }
  for (const h of hints) h.done = h.d < lvl.start + 5;
  keysGot = 0;
  for (const k of keyItems) { k.got = false; k.mesh.visible = true; k.mesh.scale.setScalar(1.6); track.frame((train.s0 + k.d) % track.L, tmpF); k.mesh.position.copy(tmpF.p).addScaledVector(tmpF.r, k.lane * 1.05).addScaledVector(tmpF.u, 1.35); }
  for (const h of hazards) h.hit = false;
  hearts = 3 + save.up.heart; shields = save.up.shield; livesLost = 0; danger = 0; derailT = 0; jump.t = -1; lastHurt = '';
  if (DEBUG && params.has('hearts')) hearts = +params.get('hearts');
  renderHearts(false);
  if ($('keys')) renderKeys(false);
  $('goldCount').textContent = '0';
  $('goldTotal').textContent = levelValue(lvl);
  zoo && zoo.reset();
  look.yaw = 0; look.pitch = 0; look.hold = 0;
}

// the camera rides in the train, except on the menus where it circles a nice view
let menuT = 0, introT = 0, outroT = 0, showroom = false, rideId = 0, resultPending = false;
function attachCamera(ride) {
  if (ride) { if (camera.parent !== rig) { rig.add(camera); } camera.position.set(0, 1.78, 0.32); camera.fov = fov = 64; camera.updateProjectionMatrix(); }
  else if (camera.parent !== scene) { scene.add(camera); camera.fov = 55; camera.updateProjectionMatrix(); }
}
const VIEW = { look: new THREE.Vector3(440, 18, 540) };
function menuCamera(dt) {
  menuT += dt;
  const a = Math.sin(menuT * 0.04) * 0.35;
  camera.position.set(370 + Math.sin(a) * 90, 34 + Math.sin(menuT * 0.11) * 3, 800 - (1 - Math.cos(a)) * 40);
  camera.lookAt(VIEW.look);
}

function prog(id = islandId) {
  if (id === 1) return save;
  save.isl2 = save.isl2 || { levels: [], unlocked: 1, keys: [], v8: true };
  return save.isl2;
}
function stars(l, id = islandId) { const r = prog(id).levels[l.i]; return r ? r.stars : 0; }
function nextLevel() {
  const P = prog();
  for (let i = 0; i < LEVELS.length; i++) if (i < P.unlocked && !P.levels[i]) return LEVELS[i];
  return LEVELS[Math.min(P.unlocked, LEVELS.length) - 1];
}

function show(id) {
  for (const o of ['title', 'levels', 'trains', 'settings', 'result', 'pause', 'missions', 'daily', 'fail', 'raceRes', 'modes', 'album', 'mpLobby']) $(o).classList.toggle('hidden', o !== id);
  document.body.classList.toggle('menu', id !== null && id !== 'pause');
}

function showTitle() {
  state = 'title'; resultPending = false;
  if (!showroom) { attachCamera(false); camera.clearViewOffset(); }
  scene.fog.near = 220; scene.fog.far = 900; cullT = 0;
  const total = [1, 2].reduce((a, id) => a + prog(id).levels.reduce((b, r) => b + (r ? r.stars : 0), 0), 0);
  $('titleBest').innerHTML = total ? `<span class="star on">★</span> ${total}` : '';
  $('playInfo').textContent = 'Races, time trials and more';
  $('btnRide').textContent = 'Coaster';
  $('islandNote').textContent = islandId === 1 && island2Open() && !save.seenIsl2 ? 'New island: Pirate Cove! Open the Map.' : '';
  $('walletT').textContent = save.wallet;
  show('title');
  updateBadges();
  renderGames();
  const newPlayer = !(save.ko && save.ko.played) && !(save.race && save.race.played);
  if (!showTitle.dailyShown && !newPlayer && dailyReady() && !(DEBUG && (params.has('s') || params.has('cover') || params.has('race')))) { showTitle.dailyShown = true; openDaily(); }
}

// the "Our games" shelf on the home screen: every game we have, each one click away
function renderGames() {
  renderModes(); // fills the mode infos (stage, daily, boss lock) that the tiles reuse
  const bo = bossOpen(), dailyDone = save.dch && save.dch.date === dayKey();
  const koPlayed = save.ko && save.ko.played;
  const games = [
    { id: 'ko', name: 'Island Knockout', sub: '12 racers, 3 rounds', tag: koPlayed ? '' : 'START HERE' },
    { id: 'friends', name: 'Play with Friends', sub: '2-4 players, private room', tag: 'ONLINE' },
    { id: 'isle', name: 'Island Race', sub: $('modeIsleInfo').textContent },
    { id: 'bike', name: 'Trail Bikes', sub: $('modeBikeInfo').textContent },
    { id: 'tt', name: 'Time Trial', sub: 'Beat your own ghost' },
    { id: 'daily', name: 'Daily Challenge', sub: dailyDone ? 'Done today' : '+150 gold', tag: dailyDone ? '\u2714' : 'NEW' },
    { id: 'boss', name: 'Boss Race', sub: bo ? 'Beat King Croc' : 'Unlock in races', tag: bo ? '' : 'LOCKED', locked: !bo },
    // the coaster rides live on Pirate Cove only, which opens after Trail Bikes stage 4
    island2Open()
      ? { id: 'coaster', name: 'Pirate Coaster', sub: `Pirate Cove \u00B7 \u2605 ${islandStars(2)} / 24` }
      : { id: 'coaster', name: 'Pirate Coaster', sub: 'Unlock in Trail Bikes', tag: 'LOCKED', locked: true },
  ];
  $('gCount').textContent = `(${games.length})`;
  $('gRow').innerHTML = games.map((g) => `<button class="gTile g-${g.id}${g.locked ? ' locked' : ''}" data-game="${g.id}">${g.tag ? `<i>${g.tag}</i>` : ''}<b>${g.name}</b><span>${g.sub}</span></button>`).join('');
}
function openGame(id) {
  switch (id) {
    case 'ko': startKnockout(); break;
    case 'friends': openFriends(); break;
    case 'isle': $('modeIsle').click(); break;
    case 'bike': $('modeBike').click(); break;
    case 'daily': $('modeDaily').click(); break;
    case 'boss': if (bossOpen()) { $('modeBoss').click(); break; } renderModes(); show('modes'); break; // locked: the modes card says how to unlock it
    case 'tt': renderModes(); show('modes'); break; // the player picks the track there
    case 'coaster': renderLevels(); show('levels'); break;
  }
}

// show the CrazyGames username and avatar on the home screen when the player is logged in
function showUserChip() {
  const u = Platform.user;
  if (!u || !u.name) return;
  $('userName').textContent = u.name;
  const img = $('userPic');
  if (u.pic) { img.onerror = () => { img.style.display = 'none'; }; img.src = u.pic; } else img.style.display = 'none';
  $('userChip').classList.remove('hidden');
}

function startLevel(l) {
  if (sound) { sound.init(); sound.resume(); sound.bell(); }
  lvl = l; rideId++; resultPending = false; camera.clearViewOffset();
  look.mouse = false; // wait for the mouse to move again before turning the head
  show(null);
  attachCamera(true);
  scene.fog.near = 90; scene.fog.far = QUALITY.far - 10; cullT = 0;
  resetRide();
  state = DEBUG && params.has('s') ? 'ride' : 'intro'; introT = 0;
  paused = false;
  qualityChecked = false; fpsSamples = [];
  $('levelTag').textContent = `Level ${l.i + 1}: ${l.name}`;
  $('levelTag').classList.add('show');
  setTimeout(() => $('levelTag').classList.remove('show'), 3500);
  if (!save.tutorial && l.i === 0) startTutorial(); else endTutorial(true);
  Platform.gameplayStart();
}
function startRide() { startLevel(nextLevel()); }

function startTutorial() { tutorialOn = true; $('tutorial').classList.remove('hidden'); document.body.classList.add('tut'); }
function endTutorial(silent) {
  if (tutorialOn && !silent) { save.tutorial = true; Platform.save(save); showHint('Great! Keep catching gold!'); }
  tutorialOn = false; $('tutorial').classList.add('hidden'); document.body.classList.remove('tut');
}

function finishRide() {
  state = 'done'; outroT = 0;
  train.v = 0;
  endTutorial(true);
  Platform.gameplayStop();
  const total = levelValue(lvl) || 1;
  const pct = gold / total;
  const st = 1 + (pct >= 0.6 ? 1 : 0) + (pct >= 0.6 && livesLost === 0 ? 1 : 0);
  const P = prog();
  const prev = P.levels[lvl.i] || { stars: 0, gold: 0 };
  const newBest = st > prev.stars || gold > prev.gold;
  if (st === 3 && prev.stars < 3) Platform.happytime();
  const wasOpen2 = island2Open();
  P.levels[lvl.i] = { stars: Math.max(prev.stars, st), gold: Math.max(prev.gold, gold) };
  const unlockedNow = lvl.i + 2 > P.unlocked && lvl.i + 1 < LEVELS.length;
  P.unlocked = Math.min(LEVELS.length, Math.max(P.unlocked, lvl.i + 2));
  const newIsland = !wasOpen2 && island2Open();
  let bonus = 0;
  P.keys = P.keys || [];
  P.keys[lvl.i] = Math.max(P.keys[lvl.i] || 0, keysGot);
  if (keysGot >= 3) bonus = 50;
  mission('gold', gold); mission('levels', 1);
  if (livesLost === 0) mission('perfect', 1);
  if (st === 3) mission('stars3', 1);
  save.wallet += gold + bonus;
  earnedThisRide = gold;
  ridesSinceAd++;
  Platform.save(save);
  if (sound) sound.fanfare();
  $('resTitle').textContent = lvl.i === LEVELS.length - 1 ? `${ISL.name} complete!` : `Level ${lvl.i + 1} complete!`;
  $('resStars').innerHTML = [1, 2, 3].map((k) => `<span class="star ${k <= st ? 'on' : ''}" style="animation-delay:${k * 0.25}s">★</span>`).join('');
  $('resGold').textContent = `${gold} / ${total}`;
  const needStars = islandId === 1 && lvl.i === LEVELS.length - 1 && !island2Open();
  $('resBest').textContent = newIsland ? 'New island unlocked: Pirate Cove!' : needStars ? `Get ${STARS_FOR_2} stars on Island 1 to open Pirate Cove (you have ${islandStars(1)})` : unlockedNow ? `Level ${lvl.i + 2} unlocked!` : newBest ? 'New best!' : `Best: ${P.levels[lvl.i].gold} gold`;
  const heartsTxt = '\u2764\uFE0F'.repeat(Math.max(0, hearts)) + (livesLost ? ` (${livesLost} lost)` : ' no hits!');
  $('resKeys').textContent = (bonus ? (islandId === 2 ? `Treasure chest opened! +${bonus} gold` : `All 3 dino eggs! +${bonus} gold`) : `${islandId === 2 ? 'Treasure keys' : 'Dino eggs'}: ${keysGot} / 3`) + `  \u00B7  Hearts: ${heartsTxt}`;
  $('resTip').textContent = st < 3 ? (pct < 0.6 ? 'Tip: lean left and right to catch 60% of the gold!' : 'So close! Finish without getting hit for 3 stars.') : 'Amazing ride, gold master!';
  const toIsland2 = islandId === 1 && lvl.i === LEVELS.length - 1 && island2Open();
  const hasNext = lvl.i + 1 < LEVELS.length || toIsland2;
  $('btnNext').classList.toggle('hidden', !hasNext);
  $('btnNext').textContent = toIsland2 ? 'Sail to Pirate Cove!' : hasNext ? `Next: Level ${lvl.i + 2}` : '';
  $('btnDouble').classList.toggle('hidden', !Platform.rewardedOk() || gold === 0);
  $('btnDouble').disabled = false;
  $('btnDouble').textContent = `▶ Watch an ad: +${gold} gold`;
  $('resWallet').textContent = save.wallet;
  // first a moment to see the happy ride, then the results card
  $('levelTag').textContent = lvl.i === LEVELS.length - 1 ? `${ISL.name} complete!` : `Level ${lvl.i + 1} complete!`;
  $('levelTag').classList.add('show');
  resultPending = true;
}

// Video ads only run at natural breaks, never during play and never on menu buttons.
// The game loop is frozen and a blocking layer covers the UI from request until the SDK answers.
let adBusy = false;
function adStarted() { inAd = true; sound && sound.setAdMuted(true); }
function adEnded() { inAd = false; sound && sound.setAdMuted(false); }
async function playAd(type) {
  if (!Platform.ok || adBusy) return false;
  if (type === 'rewarded' && !Platform.rewardedOk()) return false;
  adBusy = true; inAd = true;
  $('adWait').classList.remove('hidden');
  try { return await Platform.ad(type, adStarted, adEnded); }
  finally { adBusy = false; adEnded(); $('adWait').classList.add('hidden'); }
}
// a short ad before the next level or race: not after the first game, and the game continues on any ad error
async function afterBreak(fn) {
  if (ridesSinceAd >= 1) {
    ridesSinceAd = 0;
    await playAd('midgame');
  }
  fn();
}
async function doubleGold() {
  const b = $('btnDouble'); b.disabled = true;
  const ok = await playAd('rewarded');
  if (ok) {
    save.wallet += earnedThisRide; Platform.save(save);
    $('resWallet').textContent = save.wallet;
    b.textContent = `+${earnedThisRide} gold added!`;
    sound && sound.coin(8);
  } else if (!Platform.rewardedOk()) {
    b.classList.add('hidden'); // ads off (Basic Launch) or blocked: never leave a dead button
  } else {
    b.disabled = false;
    b.textContent = 'No ad right now. Try again later.';
  }
}

// keepPlatform: auto-pause on a focus change. The game pauses, but CrazyGames handles focus changes for gameplay events.
function setPaused(p, keepPlatform = false) {
  if (state === 'ko' && ko && ko.online) return; // the server keeps an online match running; no local pause
  if ((state !== 'ride' && state !== 'race' && state !== 'ko') || paused === p) return;
  if (state === 'ko' && ko && (ko.phase === 'over' || ko.phase === 'end')) return;
  if (state === 'ko' && koInput) koInput.clear();
  if (state === 'race' && race && race.state === 'done') return;
  paused = p;
  show(p ? 'pause' : null);
  if (!keepPlatform) { if (p) Platform.gameplayStop(); else Platform.gameplayStart(); }
}

// ------------------------------------------------------------------ menus
function buildMenus() {
  renderLevels(); renderTrains(); renderSettings();
}
function renderLevels() {
  const card = (isl, i, name, locked, st) => `<button class="lvl${locked ? ' locked' : ''}" data-isl="${isl}" data-i="${i}" ${locked ? 'disabled' : ''}>
      <b>Level ${i + 1}</b><span>${name}</span>
      <i>${locked ? '&#128274; Locked' : [1, 2, 3].map((k) => `<em class="${k <= st ? 'on' : ''}">★</em>`).join('')}</i></button>`;
  const R = save.race && save.race.best && save.race.best.r1;
  const stars3 = (n) => [1, 2, 3].map((k) => `<em class="${k <= n ? 'on' : ''}">★</em>`).join('');
  let html = `<div class="islHead">&#127937; Island Race</div><button class="lvl race" data-race="1"><b>Race 1</b><span>Jungle Rush</span><i>${stars3(R ? R.stars : 0)}</i></button>`;
  const B = raceSave('bike');
  html += '<div class="islHead">&#127949; Trail Bikes</div>';
  STAGE_NAMES.forEach((nm, i) => {
    const open = i < (B.unlocked || 1), b = B.best[i];
    html += `<button class="lvl race" data-bike="${i}" ${open ? '' : 'disabled'}><b>Stage ${i + 1}</b><span>${nm}</span>${open ? `<i>${stars3(b ? b.stars : 0)}</i>` : '<i class="lock">&#128274; Top 3 in the stage before</i>'}</button>`;
  });
  html += '<div class="islHead">&#127906; Coaster rides</div>';
  for (const id of [2]) {
    const I = ISLANDS[id], P = prog(id), open = id === 1 || island2Open();
    html += `<div class="islHead${id === 2 ? ' pir' : ''}">${id === 1 ? '&#127796;' : '&#127988;&#8205;&#9760;&#65039;'} Island ${id}: ${I.name}${open ? ` <small>\u2605 ${islandStars(id)} / 24</small>` : ' <small>(finish Trail Bikes stage 4 in the top 3 to unlock)</small>'}</div>`;
    html += I.levelNames.map((n, i) => { const r = P.levels[i]; return card(id, i, n, !open || i >= P.unlocked, r ? r.stars : 0); }).join('');
  }
  $('levelGrid').innerHTML = html;
}
function trainSwatch(k) { const h = (c) => '#' + c.toString(16).padStart(6, '0'); return `background:linear-gradient(135deg, ${h(k.body)} 0 55%, ${h(k.trim)} 55% 70%, ${h(k.dark)} 70%)`; }
const VEH_ICON = { train: '&#128642;', dino: '&#129430;', dragon: '&#128009;', ship: '&#127988;&#8205;&#9760;&#65039;', shark: '&#129416;' };
const ANIMALS = [
  { id: 'tiger', name: 'Tiger', price: 0, note: 'The champ' }, { id: 'fox', name: 'Fox', price: 150, note: 'Quick and sly' },
  { id: 'monkey', name: 'Monkey', price: 150, note: 'Cheeky climber' }, { id: 'rhino', name: 'Rhino', price: 200, note: 'Big and tough' },
  { id: 'panda', name: 'Panda', price: 300, note: 'Chill rider' }, { id: 'penguin', name: 'Penguin', price: 350, note: 'Cool on ice' },
  { id: 'lion', name: 'Lion', price: 600, note: 'King of the trail' },
];
const BIKES = [
  { id: 'sport', name: 'Sport', price: 0, note: 'All-rounder' }, { id: 'scooter', name: 'Scooter', price: 150, note: 'Boost fills faster' },
  { id: 'dirt', name: 'Dirt Bike', price: 300, note: 'No mud slowdown, quick lanes' }, { id: 'chopper', name: 'Chopper', price: 500, note: 'Top speed +4%, slow lanes' },
];
const PAINTS = [
  { id: 'blue', hex: 0x2e86de, price: 0 }, { id: 'red', hex: 0xe63946, price: 80 }, { id: 'green', hex: 0x3fb64f, price: 80 }, { id: 'purple', hex: 0x7b5ea7, price: 80 },
  { id: 'pink', hex: 0xff6fae, price: 120 }, { id: 'black', hex: 0x2b2b33, price: 150 }, { id: 'gold', hex: 0xffc21a, price: 300 },
];
const playerCfg = () => { const G = save.garage; return { animal: G.animal, color: (PAINTS.find((p) => p.id === G.paint) || PAINTS[0]).hex, bike: G.bike, bikeType: G.bike }; };
function renderGarage() {
  const G = save.garage;
  const card = (list, owned, cur, kind, extra) => list.map((k) => {
    const has = owned.includes(k.id), on = cur === k.id, afford = save.wallet >= k.price;
    return `<button class="gpick${on ? ' on' : ''}${!has && !afford ? ' poor' : ''}" data-k="${kind}" data-id="${k.id}" ${!has && !afford ? 'disabled' : ''}>${extra(k)}<i>${on ? 'Selected' : has ? 'Choose' : `${k.price} gold`}</i></button>`;
  }).join('');
  $('gAnimals').innerHTML = card(ANIMALS, G.animals, G.animal, 'animal', (k) => `<b>${k.name}</b><small>${k.note}</small>`);
  $('gBikes').innerHTML = card(BIKES, G.bikes, G.bike, 'bike', (k) => `<b>${k.name}</b><small>${k.note}</small>`);
  $('gPaints').innerHTML = card(PAINTS, G.paints, G.paint, 'paint', (k) => `<span class="sw" style="background:#${k.hex.toString(16).padStart(6, '0')}"></span>`);
  if (garage && islandId === 1 && showroom) garage.show(playerCfg(), camera);
}
function renderTrains() {
  $('trainWallet').textContent = save.wallet;
  renderGarage();
  $('vehGrid').innerHTML = VEHICLES.map((k) => {
    const owned = save.vehicles.includes(k.id), on = save.vehicle === k.id, afford = save.wallet >= k.price;
    const label = on ? 'Riding' : owned ? 'Choose' : `${k.price} gold`;
    return `<button class="skin veh${on ? ' on' : ''}${!owned && !afford ? ' poor' : ''}" data-v="${k.id}" ${!owned && !afford ? 'disabled' : ''}>
      <span class="ico">${VEH_ICON[k.id]}</span><b>${k.name}</b><i>${label}</i></button>`;
  }).join('');
  $('upgGrid').innerHTML = UPGRADES.map((u) => {
    const lv = save.up[u.id], max = lv >= u.prices.length, price = max ? 0 : u.prices[lv], afford = save.wallet >= price;
    return `<button class="upg${max ? ' max' : ''}${!max && !afford ? ' poor' : ''}" data-u="${u.id}" ${max || !afford ? 'disabled' : ''}>
      <span class="ico">${u.ico}</span><b>${u.name}</b><small>${u.desc}</small>
      <span class="lv">${u.prices.map((_, i) => `<em class="${i < lv ? 'on' : ''}"></em>`).join('')}</span>
      <i>${max ? 'MAX' : `${price} gold`}</i></button>`;
  }).join('');
  $('trainGrid').innerHTML = SKINS.map((k) => {
    const owned = save.skins.includes(k.id), on = save.skin === k.id, afford = save.wallet >= k.price;
    const label = on ? 'Riding' : owned ? 'Choose' : `${k.price} gold`;
    return `<button class="skin${on ? ' on' : ''}${!owned && !afford ? ' poor' : ''}" data-id="${k.id}" ${!owned && !afford ? 'disabled' : ''}>
      <span class="sw" style="${trainSwatch(k)}"></span><b>${k.name}</b><i>${label}</i></button>`;
  }).join('');
}
function renderSettings() {
  $('setMusicV').value = Math.round((settings.mv ?? 1) * 100); $('setSfxV').value = Math.round((settings.sv ?? 1) * 100);
  $('setHQ').textContent = settings.hq ? 'High' : 'Low';
  $('setMouse').textContent = settings.mouse ? 'On' : 'Off';
  $('setSound').textContent = sound && sound.userMuted ? 'Off' : 'On';
}
function applySettings() {
  const hq = settings.hq && Platform.device === 'desktop';
  QUALITY.far = settings.hq ? 420 : 300;
  if (state !== 'title') scene.fog.far = QUALITY.far - 10;
  if (QUALITY.shadows !== hq) {
    QUALITY.shadows = hq; sun.castShadow = hq; renderer.shadowMap.enabled = hq;
    if (hq) {
      sun.shadow.mapSize.set(2048, 2048);
      const sc = sun.shadow.camera; sc.left = -65; sc.right = 65; sc.top = 65; sc.bottom = -65; sc.near = 1; sc.far = 320; sc.updateProjectionMatrix();
      sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.06;
    }
    scene.traverse((o) => { if (o.material) [].concat(o.material).forEach((m) => { m.needsUpdate = true; }); });
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, settings.hq ? (Platform.device === 'desktop' ? 1.5 : 1.25) : 1));
  onResize();
  save.settings = { ...settings }; Platform.save(save);
  cullT = 0;
}

// ------------------------------------------------------------------ physics
const STEP = 1 / 120;
let slowZones = []; // [from, to, speed]: scenic slow-downs
function physics(h) {
  const L = track.L;
  train.s = (train.s0 + train.dist) % L;
  let v = train.v;
  const ba = baseAccel(track, train.s, v, train.dist - lvl.start, slowZones, train.dist);
  let a = ba.a;
  liftOn = ba.lift;
  if (tutorialOn && v > 6.5) a = Math.min(a, -(v - 6.5));
  const boost = input.boost || input.kBoost, brake = input.brake || input.kBrake;
  const tb = save.up.turbo;
  if (boost && v < 19 + tb) a += 3.4 + 0.55 * tb;
  if (brake && v > 3.5) a -= 6;
  if (derailT > 0) a = Math.min(a, -(v - 3) * 2);
  v = clamp(v + a * h, 0, 23);
  const remaining = lvl.end - train.dist;
  v = Math.min(v, stationCap(remaining));
  train.v = v;
  // too fast on a curve: the wobble meter fills, then the train hops off the rails
  if (jump.t < 0 && derailT <= 0 && !tutorialOn) {
    const lat = lateral(track, train.s, v);
    if (lat > LAT_WARN) danger = Math.min(1, danger + Math.min(1, (lat - LAT_WARN) / (LAT_DERAIL - LAT_WARN)) * h * 1.5);
    else danger = Math.max(0, danger - h * 0.6);
    if (danger >= 1) derail();
  } else danger = Math.max(0, danger - h * 2);
  const prev = train.dist;
  train.dist = Math.min(lvl.end, train.dist + v * h);
  for (const j of jumps) if (prev < j.d && train.dist >= j.d && state === 'ride') startJump(j);
  if (jump.t >= 0) { jump.t += (v * h) / jump.len; if (jump.t >= 1) jump.t = -1; }
  checkCollect(prev, train.dist);
  checkTreasure(prev, train.dist);
  let target = (input.left || input.kLeft ? -1 : 0) + (input.right || input.kRight ? 1 : 0);
  if (FILM) { const nx = nuggets.find((n) => !n.got && n.d > train.dist + 1 && n.d < train.dist + 14); if (nx) target = nx.lane; }
  train.lean += (target - train.lean) * (1 - Math.exp(-h * 7));
  if (state === 'ride' && (remaining < 0.05 || (remaining < 1.2 && v < 0.35))) finishRide();
}

// ------------------------------------------------------------------ hearts, jumps, derails
function renderHearts(bump) {
  const el = $('hearts');
  let html = '';
  for (let k = 0; k < 3 + save.up.heart; k++) html += `<span class="h${k < hearts ? '' : ' off'}">\u2665</span>`;
  for (let k = 0; k < shields; k++) html += '<span class="sh">\u{1F6E1}</span>';
  el.innerHTML = html;
  if (bump) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
}
function damage(kind) {
  if (state !== 'ride') return;
  shake = 1; streak = 0;
  if (shields > 0) { shields--; renderHearts(true); sound && sound.gem(); showHint('Your shield saved you!'); return; }
  hearts--; livesLost++; lastHurt = kind;
  renderHearts(true);
  sound && sound.bonk();
  const fl = $('flash'); fl.classList.add('on'); setTimeout(() => fl.classList.remove('on'), 60);
  if (hearts <= 0) failRide(kind);
}
function derail() {
  danger = 0; derailT = 1.6;
  train.v = Math.min(train.v, 6);
  sound && sound.screech && sound.screech();
  showHint('Too fast on the curve! The train jumped the rails!');
  damage('derail');
}
function startJump(j) {
  if (train.v >= j.need) {
    jump.t = 0; jump.ok = true; jump.len = JUMP_LEN + 6; jump.h = 1.3 + Math.min(1.2, (train.v - j.need) * 0.25);
    sound && sound.whoosh(); vehicle.air = 1.4;
    showHint('WHOOSH! Great jump!');
    mission('jumps', 1);
  } else {
    jump.t = 0; jump.ok = false; jump.len = JUMP_LEN + 4;
    train.v = Math.max(train.v, 5);
    showHint('Too slow! BOOST before the broken track!');
    damage('jump');
  }
}
function jumpY(back) {
  if (jump.t < 0) return 0;
  const t = jump.t - back / jump.len;
  if (t <= 0 || t >= 1) return 0;
  return jump.ok ? 4 * jump.h * t * (1 - t) : -1.4 * Math.sin(Math.PI * t);
}
function failRide(kind) {
  state = 'fail'; train.v = 0;
  endTutorial(true);
  Platform.gameplayStop();
  const keep = Math.floor(gold / 2);
  save.wallet += keep; Platform.save(save);
  mission('gold', keep);
  $('failWhy').textContent = kind === 'derail' ? 'Too fast on the curves! Slow down before sharp turns.' : kind === 'jump' ? 'Too slow at the broken track! BOOST before jumps.' : 'Too many bumps! Lean away from the obstacles.';
  $('failGold').textContent = keep ? `You keep ${keep} gold (half).` : 'Try again, you can do it!';
  if (sound) sound.bonk();
  setTimeout(() => { if (state === 'fail') show('fail'); }, 1100);
}

// ------------------------------------------------------------------ upgrades, daily gift, missions
const UPGRADES = [
  { id: 'magnet', name: 'Coin Magnet', ico: '&#129522;', desc: 'Catch gold further away', prices: [80, 180, 320, 500, 800] },
  { id: 'shield', name: 'Shield', ico: '&#128737;&#65039;', desc: 'Blocks one hit per ride', prices: [150, 400, 900] },
  { id: 'turbo', name: 'Turbo Boost', ico: '&#128640;', desc: 'Stronger boost for jumps', prices: [100, 250, 450, 700] },
  { id: 'heart', name: 'Extra Heart', ico: '&#10084;&#65039;', desc: 'One more heart', prices: [250, 800] },
];
const dayKey = (off = 0) => { const d = new Date(Date.now() + off * 864e5); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const DAY_GOLD = [20, 30, 40, 60, 80, 100, 200];
function dailyReady() { save.daily = save.daily || { last: '', day: 0 }; return save.daily.last !== dayKey(); }
function openDaily() {
  const D = save.daily, ready = dailyReady();
  const next = ready ? (D.last === dayKey(-1) ? (D.day % 7) + 1 : 1) : D.day;
  $('dayList').innerHTML = DAY_GOLD.map((g, i) => `<span class="${i + 1 < next || (!ready && i + 1 === next) ? 'got' : ''}${i + 1 === next ? ' now' : ''}">Day ${i + 1}<b>${g}</b></span>`).join('');
  $('dayText').textContent = ready ? `Day ${next}: here is ${DAY_GOLD[next - 1]} gold!` : 'Come back tomorrow for a bigger gift!';
  $('btnClaim').classList.toggle('hidden', !ready);
  $('btnClaim').dataset.day = next;
  show('daily');
}
function claimDaily() {
  if (!dailyReady()) return;
  const day = +$('btnClaim').dataset.day || 1;
  save.daily = { last: dayKey(), day };
  save.wallet += DAY_GOLD[day - 1];
  Platform.save(save);
  sound && sound.fanfare();
  showTitle();
}
const MISSIONS = {
  gold: { n: [60, 120, 200], r: [40, 60, 90], txt: (n) => `Catch ${n} gold` },
  levels: { n: [2, 3, 5], r: [40, 60, 90], txt: (n) => `Finish ${n} levels` },
  perfect: { n: [1, 2], r: [60, 100], txt: (n) => `Finish ${n} level${n > 1 ? 's' : ''} without getting hit` },
  stars3: { n: [1, 2], r: [60, 100], txt: (n) => `Get 3 stars on ${n} level${n > 1 ? 's' : ''}` },
  jumps: { n: [2, 4, 6], r: [40, 60, 90], txt: (n) => `Jump over ${n} broken tracks` },
  keys: { n: [3, 6], r: [50, 80], txt: (n) => `Find ${n} dino eggs or treasure keys` },
  air: { n: [5, 10], r: [40, 70], txt: (n) => `Fly over ${n} airtime hills` },
};
function ensureMissions() {
  const today = dayKey();
  if (save.mis && save.mis.date === today) return save.mis;
  let seed = 0; for (const c of today) seed = (seed * 31 + c.charCodeAt(0)) >>> 0;
  const r = rng(seed);
  const types = Object.keys(MISSIONS).sort(() => r() - 0.5).slice(0, 3);
  save.mis = { date: today, list: types.map((t) => { const M = MISSIONS[t], tier = Math.floor(r() * M.n.length); return { t, n: M.n[tier], r: M.r[tier], p: 0, claimed: false }; }) };
  return save.mis;
}
function mission(t, k) {
  if (!k) return;
  const ms = ensureMissions();
  for (const m of ms.list) {
    if (m.t !== t || m.p >= m.n) continue;
    m.p = Math.min(m.n, m.p + k);
    if (m.p >= m.n) { showHint(`Mission done: ${MISSIONS[m.t].txt(m.n)}!`); sound && sound.gem(); }
  }
  Platform.save(save);
  updateBadges();
}
function renderMissions() {
  const ms = ensureMissions();
  $('misList').innerHTML = ms.list.map((m, i) => {
    const done = m.p >= m.n;
    const btn = m.claimed ? '<span class="r">&#10004; Done</span>' : done ? `<button class="btn tiny green" data-m="${i}">Claim ${m.r}</button>` : `<span class="r">${m.r} gold</span>`;
    return `<div class="mis${m.claimed ? ' done' : ''}"><div class="t">${MISSIONS[m.t].txt(m.n)}<div class="bar"><i style="width:${(m.p / m.n) * 100}%"></i></div><small>${m.p} / ${m.n}</small></div>${btn}</div>`;
  }).join('');
}
function updateBadges() {
  const ms = ensureMissions();
  const n = ms.list.filter((m) => m.p >= m.n && !m.claimed).length;
  $('misBadge').textContent = n ? n : '';
  $('dayBadge').textContent = dailyReady() ? '!' : '';
  $('albBadge').textContent = save.albumNew ? save.albumNew : '';
}

// ------------------------------------------------------------------ main loop
let last = 0, acc = 0, perfAcc = 0, perfN = 0;
const TS = DEBUG && params.has('ts') ? +params.get('ts') : 1;
function loop(now) {
  requestAnimationFrame(loop);
  let dt = Math.min((now - last) / 1000, 0.1) * TS;
  last = now;
  if (!paused && !inAd) {
    time += dt;
    if (state === 'title' && !showroom) { menuT += dt; if (ko && islandId === 1) ko.titleCam(camera, menuT, dt); else if (ambient && islandId === 1) ambient.chase(camera, menuT); else ISL.view(menuT, camera); }
    if (state === 'title' && showroom && garage && garage.view) { menuT += dt; if (camera.parent !== scene) scene.add(camera); garage.orbit(camera, menuT); }
    if (rain) rain.update(dt, camera.position, weather === 'rain' && state === 'race');
    if (state === 'ride') {
      acc += dt;
      let n = 0;
      while (acc >= STEP && n < 24) { physics(STEP); acc -= STEP; n++; if (state !== 'ride') break; }
      if (!qualityChecked) {
        fpsSamples.push(dt);
        if (fpsSamples.length > 240) {
          const avg = fpsSamples.reduce((x, y) => x + y, 0) / fpsSamples.length;
          if (avg > 1 / 38) {
            if (sun.castShadow) { sun.castShadow = false; renderer.shadowMap.enabled = false; scene.traverse((o) => { if (o.material) o.material.needsUpdate = true; }); }
            if (renderer.getPixelRatio() > 0.85) { renderer.setPixelRatio(Math.max(0.8, renderer.getPixelRatio() * 0.75)); onResize(); }
          }
          qualityChecked = true;
        }
      }
    }
    if (ambient && islandId === 1) ambient.update(dt, camera, state !== 'ko' && state !== 'title' && !(state === 'race' && race === raceBike));
    if (state === 'race' && race && race.state === 'race' && qLevel < 4) {
      // keep checking: step quality down one notch at a time while the game runs slow
      fpsSamples.push(dt);
      if (fpsSamples.length > 180) {
        const avg = fpsSamples.reduce((x, y) => x + y, 0) / fpsSamples.length;
        fpsSamples.length = 0;
        if (avg > 1 / 40) {
          qLevel++;
          if (sun.castShadow) { sun.castShadow = false; renderer.shadowMap.enabled = false; scene.traverse((o) => { if (o.material) o.material.needsUpdate = true; }); }
          else if (renderer.getPixelRatio() > 0.8) { renderer.setPixelRatio(Math.max(0.75, renderer.getPixelRatio() * 0.75)); onResize(); }
          else { QUALITY.far = Math.max(170, Math.min(QUALITY.far, 260) - 45); scene.fog.far = QUALITY.far - 10; scene.fog.near = Math.min(scene.fog.near, QUALITY.far * 0.4); }
          cullT = 0;
        } else qLevel = Math.max(qLevel, 0);
      }
    }
    if (state === 'ko' && ko) { const t0 = performance.now(); ko.update(dt); updateKoWorld(dt); perfAcc += performance.now() - t0; perfN++; }
    else if (state === 'race' && race) { const t0 = performance.now(); race.update(dt, { boost: input.boost || input.kBoost, brake: input.brake || input.kBrake }); updateRaceWorld(dt); perfAcc += performance.now() - t0; perfN++; }
    else updateWorld(dt);
  }
  // the sky dome travels with the camera, so it is never cut off by the far plane (out at sea it was)
  if (skyInfo && skyInfo.sky) { camera.getWorldPosition(p4); skyInfo.sky.position.set(p4.x, 0, p4.z); }
  renderer.render(scene, camera);
}

// ------------------------------------------------------------------ races
function updateRaceWorld(dt) {
  const cam = camera.position;
  zoo.update(time, dt, cam, train);
  const lv = landmarks.update(time, dt, cam);
  if (lv.boom && sound) sound.boom(lv.dist);
  waterInfo.waves(time);
  if (QUALITY.shadows) { sun.target.position.copy(cam); sun.position.set(cam.x + 55, cam.y + 100, cam.z + 35); }
  cullVeg(dt, cam);
  skyInfo.clouds.position.x = Math.sin(time * 0.01) * 40;
}
function updateKoWorld(dt) {
  const cam = camera.position;
  waterInfo.waves(time);
  if (QUALITY.shadows) { sun.target.position.copy(cam); sun.position.set(cam.x + 55, cam.y + 100, cam.z + 35); }
  cullVeg(dt, cam);
  skyInfo.clouds.position.x = Math.sin(time * 0.01) * 40;
}
let raceKind = 'isle', raceStage = 0;
// time of day and weather for a race (night, rain), put back afterwards
function applyWeather(w) {
  if (!weatherBase) weatherBase = { fog: scene.fog.color.getHex(), hemi: hemi.intensity, hemiC: hemi.color.getHex(), hemiG: hemi.groundColor.getHex(), sun: sun.intensity, sunC: sun.color.getHex(), sky: skyInfo.sky.material.color.getHex(), bg: scene.background ? scene.background.getHex() : null };
  const B = weatherBase;
  weather = w;
  scene.fog.color.setHex(B.fog); hemi.intensity = B.hemi; hemi.color.setHex(B.hemiC); hemi.groundColor.setHex(B.hemiG); sun.intensity = B.sun; sun.color.setHex(B.sunC); skyInfo.sky.material.color.setHex(B.sky);
  if (scene.background && B.bg !== null) scene.background.setHex(B.bg);
  if (w === 'night') { scene.fog.color.setHex(0x0e1a33); hemi.intensity = B.hemi * 0.45; hemi.color.setHex(0x8aa6ff); sun.intensity = B.sun * 0.3; sun.color.setHex(0xa9c0ff); skyInfo.sky.material.color.setHex(0x23305a); if (scene.background) scene.background.setHex(0x0e1a33); }
  if (w === 'rain') { scene.fog.color.setHex(0x8b97a4); hemi.intensity = B.hemi * 0.75; sun.intensity = B.sun * 0.45; skyInfo.sky.material.color.setHex(0x9aa6b4); if (scene.background) scene.background.setHex(0x8b97a4); scene.fog.far = Math.min(scene.fog.far, 190); }
  skyInfo.clouds.visible = w !== 'night';
}
function readGhost(key) { try { const g = JSON.parse(localStorage.getItem('islandRush.ghost.' + key) || 'null'); return Array.isArray(g) && g.length > 5 ? g : null; } catch (e) { return null; } }
function writeGhost(key, rec) { try { localStorage.setItem('islandRush.ghost.' + key, JSON.stringify(rec)); } catch (e) { /* storage full or blocked */ } }
async function startRace(kind = raceKind, stage = raceStage, opts = raceOpts) {
  if (sound) { sound.init(); sound.resume(); }
  show(null);
  if (islandId !== 1) await switchIsland(1);
  if (!raceIsle) return;
  if (race) race.stop();
  raceKind = kind; raceStage = stage; raceOpts = opts || {};
  if (!raceOpts.solo && !raceOpts.daily && !raceOpts.boss) save.lastPlay = { kind, stage };
  race = kind === 'bike' ? raceBike : raceIsle;
  if (garage) garage.hide();
  showroom = false; paused = false; camera.clearViewOffset();
  if (camera.parent !== scene) scene.add(camera);
  camera.fov = 62; camera.updateProjectionMatrix();
  scene.fog.near = 80; scene.fog.far = Math.min(QUALITY.far, 250) - 10; cullT = 0;
  $('levelTag').classList.remove('show'); $('hint').classList.remove('show');
  race.sound = sound;
  save.race = save.race || { played: 0, best: {} };
  // adaptive difficulty: the AI starts gentle, speeds up as you win, eases off when you lose
  const P = raceSave(kind);
  if (typeof P.diff !== 'number') P.diff = 0.88;
  const gkey = kind === 'bike' ? `bike${stage}` : 'isle';
  const tutorial = !raceOpts.solo && !raceOpts.daily && !raceOpts.boss && (P.played || 0) < 1 && !(DEBUG && params.has('notut'));
  race.start(7 + (P.played % 5) + stage * 3, tutorial ? Math.min(P.diff, 0.84) : P.diff, stage, { tutorial, boss: !!raceOpts.boss, player: playerCfg(), solo: !!raceOpts.solo, ghost: raceOpts.solo ? readGhost(gkey) : null });
  applyWeather(raceOpts.weather || 'day');
  if (weather === 'rain') scene.fog.far = 180;
  state = 'race';
  if (sound && sound.setStyle) sound.setStyle('race');
  Platform.gameplayStart();
}
// what PLAY starts: the last mode you played, or the first island race for a new player
function nextPlay() {
  const L = save.lastPlay;
  if (L && L.kind === 'bike') {
    const B = raceSave('bike'), st = Math.min(L.stage || 0, Math.min(3, (B.unlocked || 1) - 1));
    return { kind: 'bike', stage: st, label: `Trail Bikes \u00B7 ${STAGE_NAMES[st]}` };
  }
  return { kind: 'isle', stage: 0, label: 'Island Race \u00B7 Jungle Rush' };
}
// ------------------------------------------------------------------ Island Knockout
function koPlayer() {
  const k = (save.ko = save.ko || { played: 0, wins: 0, ease: 0.86, best: 0 });
  return { animal: save.garage.animal, color: playerCfg().color, ease: k.ease };
}
function koResult(e) {
  const k = (save.ko = save.ko || { played: 0, wins: 0, ease: 0.86, best: 0 });
  if (e.type === 'qualified') { save.wallet += 20 + e.round * 10; k.best = Math.max(k.best, e.round + 2); mission('levels', 1); }
  if (e.type === 'win') { save.wallet += 150; k.wins++; k.best = 4; k.ease = Math.min(1.0, k.ease + 0.03); mission('stars3', 1); Platform.happytime(); }
  if (e.type === 'out') k.ease = Math.max(0.78, k.ease - (e.round === 0 ? 0.04 : 0.015));
  if (e.type === 'final') k.ease = Math.max(0.78, k.ease - 0.01);
  Platform.save(save);
}
async function startKnockout() {
  if (sound) { sound.init(); sound.resume(); }
  show(null);
  if (islandId !== 1) await switchIsland(1);
  if (!ko) return;
  // ko is built before the Sound object exists (loadIsland runs first), so give it the sound here like startRace does
  if (sound) ko.sound = sound;
  if (race) race.stop();
  if (garage) garage.hide();
  showroom = false; paused = false; camera.clearViewOffset();
  applyWeather('day');
  scene.fog.near = 160; scene.fog.far = 1100; cullT = 0;
  $('levelTag').classList.remove('show'); $('hint').classList.remove('show');
  save.ko = save.ko || { played: 0, wins: 0, ease: 0.86, best: 0 }; save.ko.played++;
  state = 'ko';
  koWorld(false); koWorld(true);
  ko.start(DEBUG && params.has('seed') ? +params.get('seed') : undefined);
  if (DEBUG && params.has('koround')) { const n = +params.get('koround'); const keep = n === 1 ? 8 : n === 2 ? 4 : 12; ko.startRound(n, ko.match.roster.slice(0, keep)); }
  if (DEBUG && params.has('koauto') && ko.player) ko.player.bot = { skill: 0.7, patience: 3, shortcut: 0.5, reckless: 0.1, pace: 1, ni: 1, route: null, holdT: 0, stuckT: 0, lastBest: -1e9, think: 0, door: -1, jitter: 0, tgt: null };
  if (sound && sound.setStyle) sound.setStyle('race');
}
// out at sea the island is only scenery: hide its small things (animals, props, signs) while a match runs
let koHidden = [];
function koWorld(on) {
  if (!on) { for (const o of koHidden) o.visible = true; koHidden = []; return; }
  const c = new THREE.Vector3(130, 0, 950), sph = new THREE.Sphere();
  scene.updateMatrixWorld(true);
  for (const top of scene.children) {
    if (top === ko.root || top === camera || (skyInfo && (top === skyInfo.sky || top === skyInfo.mountains || top === skyInfo.clouds))) continue;
    top.traverse((o) => {
      if (!(o.isMesh || o.isSprite || o.isPoints) || !o.visible || groundTiles.includes(o) || vegMeshes.includes(o)) return;
      const g = o.geometry; if (!g) return; if (!g.boundingSphere) g.computeBoundingSphere();
      sph.copy(g.boundingSphere).applyMatrix4(o.matrixWorld);
      if (sph.radius < 40 && sph.center.distanceTo(c) > 200) { o.visible = false; koHidden.push(o); }
    });
  }
}
function leaveKnockout() {
  const net = ko && ko.online ? ko.net : null;
  koWorld(false);
  if (ko) ko.stop();
  if (net) { net.leave(); net.close(); }
  if (koInput) koInput.clear();
  if (sound && sound.setStyle) sound.setStyle('banjo');
  Platform.gameplayStop();
  paused = false;
  showTitle();
}
// ---------------------------------------------------------------- online with friends
async function openFriends() {
  if (sound) { sound.init(); sound.resume(); }
  if (islandId !== 1) await switchIsland(1);
  if (!mp) {
    mp = new Lobby({
      profile: () => ({ name: save.mpName || (Platform.user && Platform.user.name) || 'Player', animal: save.garage.animal, color: playerCfg().color }),
      saveName: (n) => { save.mpName = n; Platform.save(save); },
      onClose: () => { showTitle(); },
      onStart: (net, msg) => startKnockoutOnline(net, msg),
    });
  }
  show('mpLobby');
  mp.open();
}
function startKnockoutOnline(net, msg) {
  if (sound) { sound.init(); sound.resume(); }
  if (!ko) { if (net) net.close(); return; }
  if (sound) ko.sound = sound;
  if (race) race.stop();
  if (garage) garage.hide();
  showroom = false; paused = false; camera.clearViewOffset();
  applyWeather('day');
  scene.fog.near = 160; scene.fog.far = 1100; cullT = 0;
  $('levelTag').classList.remove('show'); $('hint').classList.remove('show');
  show(null);
  state = 'ko';
  koWorld(false); koWorld(true);
  ko.startOnline(net);
  ko.startOnlineRound(msg);
  if (sound && sound.setStyle) sound.setStyle('race');
}
// the room server went away during a match: clean up and tell the player on the title screen
function onlineLost() {
  koWorld(false);
  if (koInput) koInput.clear();
  if (sound && sound.setStyle) sound.setStyle('banjo');
  Platform.gameplayStop();
  paused = false;
  showTitle();
  $('islandNote').textContent = 'Connection lost.';
}
function playNow() { const np = nextPlay(); startRace(np.kind, np.stage, { weather: save.wxPick || 'day' }); }
function raceSave(kind) {
  if (kind === 'bike') return (save.bikes = save.bikes || { played: 0, unlocked: 1, best: [] });
  return (save.race = save.race || { played: 0, best: {} });
}
// ---------------------------------------------------------------- sticker album and boss
const STICKERS = [
  ['Tiger Champ', '#f28c28'], ['Sly Fox', '#e4572e'], ['Cheeky Monkey', '#8b5a3c'], ['Big Rhino', '#7b8796'],
  ['Chill Panda', '#55606e'], ['Cool Penguin', '#2b2f3a'], ['Brave Lion', '#d4a017'], ['King Croc', '#3f8f3a'],
  ['Gold Rush', '#e0a800'], ['Perfect Switch', '#2e86de'], ['Big Air', '#7b5ea7'], ['Night Rider', '#1d2a4a'],
];
function stickerDrop() {
  save.album = save.album || [];
  const missing = STICKERS.map((_, i) => i).filter((i) => !save.album.includes(i));
  if (missing.length && (save.album.length < 4 || Math.random() < 0.65)) {
    const i = missing[Math.floor(Math.random() * missing.length)];
    save.album.push(i); save.albumNew = (save.albumNew || 0) + 1;
    if (save.album.length === STICKERS.length && !save.garage.paints.includes('gold')) save.garage.paints.push('gold');
    return { name: STICKERS[i][0], full: save.album.length === STICKERS.length };
  }
  save.wallet += 20;
  return { dup: true };
}
function renderAlbum() {
  const A = save.album || [];
  $('albumGrid').innerHTML = STICKERS.map(([n, c], i) => `<div class="stk${A.includes(i) ? '' : ' no'}" style="background:${c}"><i>${A.includes(i) ? n.split(' ').map((w) => w[0]).join('') : '?'}</i>${A.includes(i) ? n : '???'}</div>`).join('');
  $('albumNote').textContent = A.length === STICKERS.length ? 'Album complete! Gold paint is yours in the Garage.' : `${A.length} / ${STICKERS.length} stickers. Finish in the top 3 to win more. Complete the album for free gold paint!`;
  save.albumNew = 0; Platform.save(save); updateBadges();
}
const bossOpen = () => { const r = save.race && save.race.best && save.race.best.r1, B = raceSave('bike'); return !!(r && r.place <= 3) && (B.unlocked || 1) >= 3; };
function raceEnded(res) {
  Platform.gameplayStop();
  const bike = res.kind === 'trail';
  const gkey = bike ? `bike${res.stage}` : 'isle';
  if (res.rec && !raceOpts.boss) { const old = readGhost(gkey); if (!old || res.time < old[old.length - 1][0]) { writeGhost(gkey, res.rec); res.newGhost = true; } }
  if (res.solo) return timeTrialEnded(res, gkey);
  const R = raceSave(bike ? 'bike' : 'isle');
  R.played++;
  if ((save.race.played || 0) + (raceSave('bike').played || 0) > 1) ridesSinceAd += 0.5; // a break ad every second race, never after the first
  R.diff = clamp((typeof R.diff === 'number' ? R.diff : 0.88) + (res.place === 1 && !res.wrecked ? 0.025 : res.place >= 3 || res.wrecked ? -0.03 : 0), 0.82, 1.02);
  const stars = res.wrecked ? 0 : res.place === 1 ? 3 : res.place === 2 ? 2 : res.place === 3 ? 1 : 0;
  const bonus = [30, 20, 10, 0][res.place - 1] || 0;
  const earned = res.coins + bonus;
  save.wallet += earned;
  const key = bike ? res.stage : raceOpts.boss ? 'boss' : 'r1';
  const prev = R.best[key] || null;
  const newBest = !res.wrecked && res.time > 0 && (!prev || !prev.time || res.time < prev.time);
  R.best[key] = { place: Math.min(prev ? prev.place : 9, res.place), stars: Math.max(prev ? prev.stars : 0, stars), time: newBest ? res.time : prev ? prev.time : 0 };
  let unlockedNow = false;
  if (bike && !res.wrecked && res.place <= 3 && res.stage + 2 > R.unlocked && res.stage < 3) { R.unlocked = res.stage + 2; unlockedNow = true; }
  mission('gold', res.coins);
  if (!res.wrecked) mission('levels', 1);
  if (!res.wrecked && res.hits === 0) mission('perfect', 1);
  if (stars === 3) mission('stars3', 1);
  if (res.place === 1) Platform.happytime();
  if (!res.wrecked && res.place <= 3) setTimeout(confetti, 1300);
  let extra = '';
  if (raceOpts.boss && !res.wrecked && res.place === 1) {
    save.boss = save.boss || {};
    if (!save.boss.beaten) { save.boss.beaten = true; save.wallet += 500; if (!save.garage.animals.includes('lion')) save.garage.animals.push('lion'); extra = 'You beat King Croc! +500 gold and the Lion racer!'; }
    else extra = 'King Croc beaten again!';
  } else if (raceOpts.boss) extra = 'King Croc wins this time. PERFECT switches give boosts: use them!';
  if (!res.wrecked && res.place <= 3) {
    const st = stickerDrop();
    const sn = st.dup ? 'Duplicate sticker: +20 gold' : st.full ? `Sticker: ${st.name}! Album complete: gold paint unlocked!` : `New sticker: ${st.name}!`;
    extra = extra ? `${extra} ${sn}` : sn;
  }
  if (extra) setTimeout(() => { $('resNote').textContent = extra; }, 60);
  // daily challenge
  if (raceOpts.daily) {
    const D = dailyChallenge(), goalMet = !res.wrecked && (D.goal === 'top1' ? res.place === 1 : D.goal === 'nohit' ? res.place <= 3 && res.hits === 0 : res.place <= 3);
    if (goalMet && !(save.dch && save.dch.date === dayKey())) { save.dch = { date: dayKey() }; save.wallet += 150; Platform.save(save); setTimeout(() => { $('resNote').textContent = 'Daily Challenge complete! +150 gold'; }, 50); }
    else if (!goalMet) setTimeout(() => { $('resNote').textContent = `Daily Challenge: ${D.goalText}. Try again!`; }, 50);
  }
  Platform.save(save);
  const fmt = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(2).padStart(5, '0')}`;
  const ORD = ['1st', '2nd', '3rd', '4th'];
  $('resPlace').textContent = res.wrecked ? 'Wrecked!' : res.place <= 3 ? `${ORD[res.place - 1]} place!` : '4th place';
  $('resPlace').className = res.place === 1 && !res.wrecked ? 'win' : '';
  $('rResStars').innerHTML = [1, 2, 3].map((k) => `<span class="star${k <= stars ? ' on' : ''}" style="animation-delay:${k * 0.15}s">★</span>`).join('');
  $('resPodium').innerHTML = res.order.map((r, i) => `<li class="${r.player ? 'me' : ''}"><b>${ORD[i]}</b><i style="background:#${r.color.toString(16).padStart(6, '0')}"></i>${r.player ? 'You' : r.name}<em>${r.wrecked ? 'wrecked' : r.time ? fmt(r.time) : ''}</em></li>`).join('');
  $('resStats').innerHTML = `<span>Coins<b>+${earned}</b></span>${bike ? '' : `<span>Perfect switches<b>${res.perfects}</b></span>`}<span>Hits<b>${res.hits}</b></span><span>Best time<b>${R.best[key].time ? fmt(R.best[key].time) : '-'}</b></span>`;
  const hasNext = bike && res.stage < 3 && R.unlocked > res.stage + 1;
  $('btnRaceNext').classList.toggle('hidden', !hasNext);
  $('btnRaceAgain').classList.toggle('small', hasNext);
  $('resNote').textContent = res.wrecked ? (bike ? 'Brake before the yellow arrow boards, and steer around rocks and cones.' : 'Steer around rocks, crates and barrels, and brake on sharp rail curves.')
    : unlockedNow ? `Stage ${res.stage + 2} unlocked!` : bike && res.stage === 3 && res.place <= 3 ? 'Trail champion! Pirate Cove is open.'
    : res.place === 1 ? (newBest ? 'New best time!' : 'Champion of the island!') : bike ? 'Finish in the top 3 to open the next stage. Boost before ramps!' : 'Switch vehicles at the arrows for PERFECT boosts!';
  setTimeout(() => { if (state === 'race') { show('raceRes'); document.body.classList.remove('menu'); } }, 1400);
}
const STAGE_NAMES = ['Coast Road', 'Volcano Run', 'Giant Tree Spiral', 'Lagoon Loop'];
function renderModes() {
  const R = save.race && save.race.best && save.race.best.r1, B = raceSave('bike');
  $('modeIsleInfo').textContent = R ? `Race 1 \u00B7 best ${['1st', '2nd', '3rd', '4th'][Math.min(4, R.place) - 1] || '4th'}` : 'Race 1: Jungle Rush';
  const st = Math.min(3, (B.unlocked || 1) - 1);
  $('modeBikeInfo').textContent = `Stage ${st + 1}: ${STAGE_NAMES[st]}`;
  const opts = [['isle', 'Island Race 1']];
  for (let i = 0; i < Math.min(4, B.unlocked || 1); i++) opts.push([`bike${i}`, `Bikes stage ${i + 1}`]);
  const cur = $('ttPick').value;
  $('ttPick').innerHTML = opts.map(([v, t]) => `<option value="${v}">${t}${readGhost(v) ? ' \u2605' : ''}</option>`).join('');
  if (cur && opts.some((o) => o[0] === cur)) $('ttPick').value = cur;
  const D = dailyChallenge(), done = save.dch && save.dch.date === dayKey();
  $('dailyDesc').textContent = D.desc.charAt(0).toUpperCase() + D.desc.slice(1);
  $('dailyInfo').textContent = done ? 'Done today \u2714' : '+150 gold';
  $('modeDaily').classList.toggle('done', !!done);
  const bo = bossOpen();
  $('modeBoss').classList.toggle('locked', !bo);
  $('modeBossInfo').textContent = !bo ? 'Locked: top 3 in Island Race and reach Bikes stage 3' : save.boss && save.boss.beaten ? 'Beaten \u2714 Race again' : 'Win: +500 gold and the Lion';
  const w = save.wxPick || 'day';
  $('wxRow').querySelectorAll('button').forEach((b) => { b.classList.toggle('on', b.dataset.w === w); b.setAttribute('aria-checked', b.dataset.w === w); });
}
function confetti() {
  const el = $('confetti'); el.innerHTML = '';
  const cols = ['#ffc21a', '#e63946', '#2e86de', '#3fb64f', '#ff8a1a', '#ffffff'];
  for (let i = 0; i < 70; i++) {
    const c = document.createElement('i');
    c.style.left = `${Math.random() * 100}%`; c.style.background = cols[i % cols.length];
    c.style.animationDuration = `${1.8 + Math.random() * 1.6}s`; c.style.animationDelay = `${Math.random() * 0.6}s`;
    c.style.transform = `rotate(${Math.random() * 360}deg)`;
    el.appendChild(c);
  }
  setTimeout(() => { el.innerHTML = ''; }, 4200);
}
function timeTrialEnded(res, gkey) {
  const R = raceSave(res.kind === 'trail' ? 'bike' : 'isle');
  const len = res.kind === 'trail' ? raceBike.stages[res.stage].len : 950;
  const par = len / 19.5;
  const stars = res.wrecked ? 0 : res.time < par * 0.95 ? 3 : res.time < par * 1.05 ? 2 : 1;
  save.wallet += res.coins; mission('gold', res.coins); if (!res.wrecked) mission('levels', 1);
  Platform.save(save);
  const fmt = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(2).padStart(5, '0')}`;
  $('resPlace').textContent = res.wrecked ? 'Wrecked!' : res.newGhost ? 'New record!' : 'Time Trial';
  $('resPlace').className = res.newGhost ? 'win' : '';
  $('rResStars').innerHTML = [1, 2, 3].map((k) => `<span class="star${k <= stars ? ' on' : ''}" style="animation-delay:${k * 0.15}s">★</span>`).join('');
  const g = readGhost(gkey);
  $('resPodium').innerHTML = `<li class="me"><b>You</b><i style="background:#ffc21a"></i>This run<em>${res.wrecked ? 'wrecked' : fmt(res.time)}</em></li>` + (g ? `<li><b>Best</b><i style="background:#ffffff"></i>Ghost<em>${fmt(g[g.length - 1][0])}</em></li>` : '');
  $('resStats').innerHTML = `<span>Coins<b>+${res.coins}</b></span><span>Hits<b>${res.hits}</b></span><span>3 stars under<b>${fmt(par * 0.95)}</b></span>`;
  $('resNote').textContent = res.newGhost ? 'Your ghost will race you next time!' : 'Race the ghost again and beat it!';
  $('btnRaceNext').classList.add('hidden'); $('btnRaceAgain').classList.remove('small');
  if (res.newGhost && !res.wrecked) setTimeout(confetti, 1300);
  setTimeout(() => { if (state === 'race') { show('raceRes'); document.body.classList.remove('menu'); } }, 1400);
}
// one challenge per day: a track, a twist and a goal, the same for everyone that day
function dailyChallenge() {
  let seed = 0; for (const ch of dayKey()) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const r = rng(seed), B = raceSave('bike');
  const tracks = [{ kind: 'isle', stage: 0, name: 'Island Race 1' }];
  for (let i = 0; i < Math.min(4, B.unlocked || 1); i++) tracks.push({ kind: 'bike', stage: i, name: `Trail Bikes stage ${i + 1}` });
  const tr = tracks[Math.floor(r() * tracks.length)];
  const twists = [{ w: 'night', t: 'at night' }, { w: 'rain', t: 'in the rain' }, { w: 'day', t: 'in the sun' }];
  const tw = twists[Math.floor(r() * twists.length)];
  const goals = [{ g: 'top3', t: 'finish in the top 3' }, { g: 'top1', t: 'win the race' }, { g: 'nohit', t: 'top 3 without a single hit' }];
  const go = goals[Math.floor(r() * goals.length)];
  return { ...tr, weather: tw.w, goal: go.g, goalText: go.t, desc: `${tr.name} ${tw.t}: ${go.t}.` };
}
function leaveRace() {
  if (race) race.stop();
  if (sound && sound.setStyle) sound.setStyle('banjo');
  applyWeather('day'); raceOpts = {};
  Platform.gameplayStop();
  paused = false;
  showTitle();
}

function cullVeg(dt, cam) {
  cullT -= dt;
  if (cullT > 0) return;
  cullT = 0.3;
  for (const m of vegMeshes) {
    const bs = m.boundingSphere;
    if (!bs) continue;
    const d = bs.center.distanceTo(cam) - bs.radius;
    // races are low to the ground, so the fog closes in sooner and far trees can go
    const hiD = state === 'race' ? 55 : 70, far = state === 'title' ? 700 : state === 'race' ? Math.min(QUALITY.far, 250) : QUALITY.far;
    if (state === 'ko') { m.visible = m.userData.lod === 'lo' ? d < 420 : m.userData.lod === 'hi' || m.userData.lod === 'cover' ? false : d < 300; continue; } // out at sea only the far trees show
    if (m.userData.lod === 'hi') m.visible = d < hiD;
    else if (m.userData.lod === 'lo') m.visible = d >= hiD && d < far;
    else if (m.userData.lod === 'cover') m.visible = d < (state === 'race' ? 95 : state === 'title' ? 160 : 140);
    else m.visible = d < Math.min(260, far);
  }
  // ground tiles hidden in the fog are not drawn
  const gf = state === 'title' || state === 'ko' ? 1e9 : scene.fog.far + 20;
  for (const m of groundTiles) { const bs = m.geometry.boundingSphere; m.visible = bs.center.distanceTo(cam) - bs.radius < gf; }
}

const vInfo = { dt: 0, lean: 0, turn: 0, drop: 0, speed: 0, happy: false };
const _t2 = { p: new THREE.Vector3(), t: new THREE.Vector3(), r: new THREE.Vector3(), u: new THREE.Vector3() };
function updateVehicle(dt) {
  track.frame(train.s, tmpF); track.frame(train.s + 14, _t2);
  vInfo.dt = dt; vInfo.lean = train.lean; vInfo.speed = train.v;
  vInfo.turn = state === 'ride' ? _t2.t.dot(tmpF.r) : 0;
  track.frame(train.s + 5, _t2);
  vInfo.drop = state === 'ride' ? clamp((-_t2.t.y - 0.12) * 4, 0, 1) : 0;
  if (vehicle.air > 0) { vehicle.air -= dt; vInfo.drop = Math.max(vInfo.drop, 0.8); }
  vInfo.happy = state === 'done';
  if (vInfo.drop > 0.5 && !updateVehicle.wasDrop && sound && state === 'ride') sound.whee();
  updateVehicle.wasDrop = vInfo.drop > 0.3 ? true : vInfo.drop < 0.05 ? false : updateVehicle.wasDrop;
  vehicle.update(vInfo);
}
// third-person shots of the vehicle: level intro, level end, and the shop
const _q0 = new THREE.Quaternion(), _q1 = new THREE.Quaternion(), _e = new THREE.Euler(0, 0, 0, 'YXZ'), _lp = new THREE.Vector3(), _lt = new THREE.Vector3();
const SEAT = new THREE.Vector3(0, 1.78, 0.32);
function shotCamera(from, lookLocal, k) {
  // k: 0 = the shot, 1 = back in the seat
  rig.updateMatrixWorld(true);
  camera.position.copy(from);
  camera.lookAt(rig.localToWorld(_lt.copy(lookLocal)));
  _q0.copy(camera.quaternion);
  _q1.setFromEuler(_e.set(-0.05, 0, 0, 'YXZ'));
  const e = k * k * (3 - 2 * k);
  camera.position.lerpVectors(from, SEAT, e);
  camera.quaternion.slerpQuaternions(_q0, _q1, e);
}
function updateWorld(dt) {
  train.s = (train.s0 + train.dist) % track.L;
  if (state === 'title' || state === 'intro') {
    placeOnTrack(rig, train.s);
    for (let k = 0; k < trailing.length; k++) placeOnTrack(trailing[k], train.s - 2.95 * (k + 1) + 0.25);
    updateVehicle(dt);
    if (state === 'intro') {
      introT += dt;
      const k = clamp((introT - 1.5) / 1.1, 0, 1);
      const sw = Math.sin(introT * 0.6) * 0.8;
      shotCamera(_lp.set(sw, 2.3, -6.4), _lt.set(0, 1.1, -1.6), k);
      if (introT > 2.6) { state = 'ride'; vehicle.lookBack(1.4); }
    } else if (showroom && !(islandId === 1 && garage)) {
      const w = window.innerWidth, h = window.innerHeight;
      if (!camera.view || !camera.view.enabled) camera.setViewOffset(w, h, -w * 0.2, 0, w, h);
      const a = Math.sin(time * 0.4) * 0.6;
      if (camera.parent !== rig) rig.add(camera);
      camera.position.set(Math.sin(a) * 6.5, 2.2, -Math.cos(a) * 6.5 - 1);
      camera.lookAt(rig.localToWorld(_lt.set(0, 1.0, -1.2)));
    }
    const cam = camera.getWorldPosition(p4).clone();
    zoo.update(time, dt, cam, train); landmarks.update(time, dt, cam); waterInfo.waves(time); updateNuggets(dt);
    if (world2) world2.update(time, dt, cam, env);
    cullVeg(dt, cam);
    return;
  }
  placeOnTrack(rig, train.s);
  track.frame(train.s, train.front);
  for (let k = 0; k < trailing.length; k++) { placeOnTrack(trailing[k], train.s - 2.95 * (k + 1) + 0.25); trailing[k].position.y += jumpY(2.95 * (k + 1)); }
  rig.position.y += jumpY(0);
  if (derailT > 0) {
    derailT -= dt;
    const e = Math.max(0, derailT / 1.6);
    rig.rotateZ(Math.sin(derailT * 14) * 0.2 * e);
    rig.position.y += Math.abs(Math.sin(derailT * 9)) * 0.6 * e;
    for (const c of trailing) c.rotateZ(Math.sin(derailT * 14 + 1) * 0.15 * e);
  }
  // speed, wobble meter and red edges
  $('speedo').textContent = `${Math.round(train.v * 3.6)} km/h`;
  $('speedo').className = danger > 0.2 ? 'danger' : (input.boost || input.kBoost) ? 'fast' : '';
  $('wobble').classList.toggle('show', danger > 0.05 && state === 'ride');
  $('wobble').querySelector('i').style.width = `${danger * 100}%`;
  $('danger').style.opacity = state === 'ride' ? (danger * 0.85).toFixed(2) : '0';
  if (danger > 0.3) shake = Math.max(shake, danger * 0.8);
  inTunnel = !!track.tunnel[track.idx(train.s)];
  // camera
  const v = train.v;
  const tf = DEBUG && params.has('fov') ? +params.get('fov') : lerp(64, 80, clamp((v - 5) / 14, 0, 1)) + clamp(-track.vcurv[track.idx(train.s)] * v * v * 0.4, -3, 4);
  fov += (tf - fov) * (1 - Math.exp(-dt * 2));
  if (Math.abs(camera.fov - fov) > 0.05) { camera.fov = fov; camera.updateProjectionMatrix(); }
  const vc = track.vcurv[track.idx(train.s)] * v * v;
  if (vc > 7) shake = Math.min(1, shake + dt * 3);
  shake = Math.max(0, shake - dt * 1.8);
  // where the rider wants to look: drag (touch), Q/E keys, or the mouse position (desktop)
  let ty = 0, tpi = 0, rate = 4;
  if (look.fixed !== null) { ty = look.fixed; tpi = look.fixedP || 0; }
  else if (look.drag) { ty = look.drag.yawNow; tpi = look.drag.pitchNow; rate = 16; }
  else if (look.kL || look.kR) { ty = ((look.kL ? 1 : 0) - (look.kR ? 1 : 0)) * 1.75; rate = 3.5; }
  else if (look.hold > 0) { look.hold -= dt; ty = look.hYaw; tpi = look.hPitch; }
  else if (look.mouse && settings.mouse) {
    const dz = 0.14, ax = Math.abs(look.mx);
    ty = ax < dz ? 0 : -Math.sign(look.mx) * Math.pow((ax - dz) / (1 - dz), 1.15) * 2.0;
    tpi = clamp(-look.my * 0.5, -0.45, 0.55);
    rate = 5;
  }
  if (look.hold <= 0 && !look.drag && look.fixed === null && !(look.mouse && settings.mouse) && !look.kL && !look.kR) rate = 1.6;
  look.yaw += (ty - look.yaw) * (1 - Math.exp(-dt * rate));
  look.pitch += (tpi - look.pitch) * (1 - Math.exp(-dt * rate));
  $('lookL').classList.toggle('on', look.yaw > 0.5);
  $('lookR').classList.toggle('on', look.yaw < -0.5);
  const sh = shake * 0.03;
  updateVehicle(dt);
  if (state === 'done') {
    outroT += dt;
    shotCamera(_lp.set(1.8, 2.4, -6.6), _lt.set(0, 1.1, -1.8), 1 - clamp(outroT / 1.4, 0, 1));
    if (resultPending && outroT > 2.2) {
      resultPending = false;
      $('levelTag').classList.remove('show');
      const w = window.innerWidth, h = window.innerHeight;
      if (w > h) camera.setViewOffset(w, h, w * 0.2, 0, w, h);
      show('result');
    }
  } else {
    const gTarget = clamp(-vc * 0.022, -0.12, 0.24);
    gOff += (gTarget - gOff) * Math.min(1, dt * 6);
    airCool -= dt;
    if (vc < -4.5 && airCool < 0 && state === 'ride' && train.v > 9) { airCool = 2.5; if (sound) sound.whoosh(); vehicle.air = 1.2; mission('air', 1); }
    camera.position.set(train.lean * 0.42 + (Math.random() - 0.5) * sh, 1.78 + gOff + (Math.random() - 0.5) * sh, 0.32);
    camera.rotation.set(-0.05 + look.pitch, look.yaw, -train.lean * 0.09);
  }
  // hints
  if (state === 'ride') {
    for (const h of hints) {
      if (!h.done && train.dist >= h.d) {
        h.done = true;
        showHint(h.text);
        if (sound) {
          if (h.text.includes('dinosaur')) sound.hoot();
          if (h.key === 'drop') sound.whoosh();
        }
      }
    }
  }
  if (hintTimer > 0) { hintTimer -= dt; if (hintTimer <= 0) $('hint').classList.remove('show'); }
  streakT -= dt; if (streakT < -2) streak = 0;
  // world animation
  const cam = camera.getWorldPosition(p4).clone();
  const ev = zoo.update(time, dt, cam, train);
  if (ev.chirp && sound) sound.chirp();
  if (ev.foxRun && state === 'ride') { showHint('A fox is racing you!'); }
  if (zoo.escorted) { zoo.escorted = false; if (sound) sound.screech(); }
  if (ev.roar && sound) sound.roar();
  if (ev.splash && sound) sound.splash();
  if (ev.fire && sound) sound.fire();
  const lv = landmarks.update(time, dt, cam);
  if (lv.boom) {
    if (sound) sound.boom(lv.dist);
    if (lv.near) { shake = 1; if (state === 'ride') showHint('The volcano is erupting!'); }
  }
  waterInfo.waves(time);
  // shadows follow the rider
  if (QUALITY.shadows) {
    sun.target.position.set(cam.x, cam.y, cam.z);
    sun.position.set(cam.x + 55, cam.y + 100, cam.z + 35);
  }
  cullVeg(dt, cam);
  updateNuggets(dt);
  updateTreasure(dt);
  if (waterInfo.tex) waterInfo.tex.offset.y -= dt * 1.4;
  if (world2) { const w = world2.update(time, dt, cam, env); if (w.thunder && sound) setTimeout(() => sound.boom(260), 600); }
  skyInfo.clouds.position.x = Math.sin(time * 0.01) * 40;
  $('progress').style.width = `${clamp((train.dist - lvl.start) / (lvl.end - lvl.start), 0, 1) * 100}%`;
  if (sound) sound.update(dt, v, { riding: state === 'ride', tunnel: inTunnel, lift: liftOn });
}

// ------------------------------------------------------------------ input
function bindInput() {
  const keys = {
    ArrowLeft: 'kLeft', KeyA: 'kLeft', ArrowRight: 'kRight', KeyD: 'kRight',
    ArrowUp: 'kBoost', KeyW: 'kBoost', Space: 'kBoost', ArrowDown: 'kBrake', KeyS: 'kBrake',
  };
  window.addEventListener('keydown', (e) => {
    const tg = e.target;
    if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA')) return; // typing in the lobby fields
    if (state === 'race' && race) {
      const fm = { Digit1: 'runner', Numpad1: 'runner', Digit2: 'cart', Numpad2: 'cart', Digit3: 'buggy', Numpad3: 'buggy', Digit4: 'boat', Numpad4: 'boat', Digit5: 'glider', Numpad5: 'glider' }[e.code];
      if (fm && !paused) { race.pressForm(fm); e.preventDefault(); }
      if (!e.repeat && !paused && (e.code === 'KeyA' || e.code === 'ArrowLeft')) race.lane(-1);
      if (!e.repeat && !paused && (e.code === 'KeyD' || e.code === 'ArrowRight')) race.lane(1);
      if (e.code === 'Enter' && !$('raceRes').classList.contains('hidden')) startRace();
    }
    if (keys[e.code]) { input[keys[e.code]] = true; e.preventDefault(); }
    if (e.code === 'KeyP') setPaused(!paused);
    if (e.code === 'KeyM') toggleMute();
    if (e.code === 'KeyQ') look.kL = true;
    if (e.code === 'KeyE') look.kR = true;
    if ((e.code === 'Enter' || e.code === 'Space') && state === 'title' && !$('title').classList.contains('hidden') && $('mpLobby').classList.contains('hidden')) { e.preventDefault(); startKnockout(); }
    if (e.code === 'Enter' && state === 'fail' && !$('fail').classList.contains('hidden')) startLevel(lvl);
    if (e.code === 'Enter' && state === 'done') $('btnNext').classList.contains('hidden') ? $('btnAgain').click() : $('btnNext').click();
  });
  window.addEventListener('keyup', (e) => {
    if (keys[e.code]) { input[keys[e.code]] = false; e.preventDefault(); }
    if (e.code === 'KeyQ') look.kL = false;
    if (e.code === 'KeyE') look.kR = false;
  });
  window.addEventListener('blur', () => { for (const k of Object.keys(input)) input[k] = false; for (const b of document.querySelectorAll('.down')) b.classList.remove('down'); if (state === 'race' || state === 'ko') setPaused(true, true); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { for (const k of Object.keys(input)) input[k] = false; if (state === 'race' || state === 'ko') setPaused(true, true); } });

  const hold = (id, key) => {
    const el = $(id);
    const on = (e) => { e.preventDefault(); input[key] = true; el.classList.add('down'); el.setPointerCapture && el.setPointerCapture(e.pointerId); };
    const off = (e) => { input[key] = false; el.classList.remove('down'); };
    el.addEventListener('pointerdown', on);
    el.addEventListener('pointerup', off);
    el.addEventListener('pointercancel', off);
    el.addEventListener('lostpointercapture', off);
  };
  hold('btnLeft', 'left'); hold('btnRight', 'right'); hold('btnBoost', 'boost'); hold('btnBrake', 'brake');
  hold('rBoost', 'boost'); hold('rBrake', 'brake');
  for (const b of $('rForms').querySelectorAll('button')) b.addEventListener('pointerdown', (e) => { e.preventDefault(); if (sound) sound.resume(); if (race) race.pressForm(b.dataset.f); });
  $('rLaneL').addEventListener('pointerdown', (e) => { e.preventDefault(); if (race) race.lane(-1); });
  $('rLaneR').addEventListener('pointerdown', (e) => { e.preventDefault(); if (race) race.lane(1); });

  const cv = renderer.domElement;
  let swipe = null;
  cv.addEventListener('pointerdown', (e) => {
    if (sound) sound.resume();
    if (state === 'race') { swipe = { id: e.pointerId, x: e.clientX, y: e.clientY, done: false }; return; }
    if (e.pointerType === 'mouse') return;
    look.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, yaw: look.yaw, pitch: look.pitch, yawNow: look.yaw, pitchNow: look.pitch };
    try { cv.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  });
  window.addEventListener('pointermove', (e) => {
    if (swipe && swipe.id === e.pointerId && !swipe.done && state === 'race') {
      const dx = e.clientX - swipe.x;
      if (Math.abs(dx) > Math.max(36, window.innerWidth * 0.04)) { swipe.done = true; if (race) race.lane(dx > 0 ? 1 : -1); }
    }
    if (e.pointerType === 'mouse') {
      look.mouse = true;
      look.mx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      look.my = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      return;
    }
    if (!look.drag || look.drag.id !== e.pointerId) return;
    const k = 3.2 / Math.max(window.innerWidth, 1);
    look.drag.yawNow = clamp(look.drag.yaw + (e.clientX - look.drag.x) * k, -2.2, 2.2);
    look.drag.pitchNow = clamp(look.drag.pitch + (e.clientY - look.drag.y) * k * 0.7, -0.55, 0.7);
  });
  document.addEventListener('mouseleave', () => { look.mouse = false; });
  window.addEventListener('blur', () => { look.mouse = false; look.kL = look.kR = false; });
  const end = (e) => {
    if (!look.drag || (e && e.pointerId !== look.drag.id)) return;
    look.hold = 2.2; look.hYaw = look.drag.yawNow; look.hPitch = look.drag.pitchNow;
    look.drag = null;
  };
  cv.addEventListener('pointerup', end);
  window.addEventListener('pointerup', () => { swipe = null; });
  cv.addEventListener('pointercancel', end);
  cv.addEventListener('contextmenu', (e) => e.preventDefault());

  const click = (id, fn) => $(id).addEventListener('click', (e) => { e.preventDefault(); if (sound) { sound.init(); sound.resume(); sound.tap(); } fn(); });
  click('btnRide', startRide);
  click('btnRace', () => startKnockout());
  click('btnFriends', () => { openFriends(); });
  click('btnModes', () => { renderModes(); show('modes'); });
  $('gRow').addEventListener('click', (e) => {
    const t = e.target.closest('.gTile');
    if (!t || adBusy) return;
    e.preventDefault();
    const id = t.dataset.game;
    // tiles that forward to an existing button get its tap sound from that button
    if (sound && !['isle', 'bike', 'daily', 'boss'].includes(id)) { sound.init(); sound.resume(); sound.tap(); }
    openGame(id);
  });
  click('koRetry', () => { if (ko) { ko.start(); if (DEBUG && params.has('koauto') && ko.player) ko.player.bot = { skill: 0.7, patience: 3, shortcut: 0.5, reckless: 0.1, pace: 1, ni: 1, route: null, holdT: 0, stuckT: 0, lastBest: -1e9, think: 0, door: -1, jitter: 0, tgt: null }; } });
  // after a match is over, Play Again is a natural break: try a midgame ad, then start the next match
  // (online rooms have no ad here: the button votes for a rematch in the same room)
  click('koAgain', async () => {
    if (!ko || adBusy) return;
    if (ko.online) { ko.voteRematch(); return; }
    await playAd('midgame'); if (ko) ko.start();
  });
  click('koHome', leaveKnockout); click('koWinHome', leaveKnockout);
  click('koLeave', leaveKnockout);
  click('koSpectate', () => { if (ko) ko.spectateOn(); });
  click('koNextRound', () => { if (ko) { if (ko.online) ko.voteNext(); else ko.goNext(); } });
  click('koSpecNext', () => { if (ko) ko.nextSpectate(); });
  const wx = () => save.wxPick || 'day';
  click('modeIsle', () => startRace('isle', 0, { weather: wx() }));
  click('modeBike', () => { const B = raceSave('bike'); startRace('bike', Math.min(3, (B.unlocked || 1) - 1), { weather: wx() }); });
  click('modeBoss', () => { if (bossOpen()) startRace('isle', 0, { boss: true, weather: wx() }); });
  $('wxRow').querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { save.wxPick = b.dataset.w; Platform.save(save); renderModes(); }));
  click('btnAlbum', () => { renderAlbum(); show('album'); });
  $('ttPick').addEventListener('click', (e) => e.stopPropagation());
  click('modeTT', () => { const v = $('ttPick').value || 'isle'; if (v === 'isle') startRace('isle', 0, { solo: true, weather: wx() }); else startRace('bike', +v.slice(4), { solo: true, weather: wx() }); });
  click('modeDaily', () => { const D = dailyChallenge(); startRace(D.kind, D.stage, { daily: true, weather: D.weather }); });
  click('btnRaceAgain', () => afterBreak(() => startRace()));
  click('btnRaceNext', () => afterBreak(() => startRace('bike', raceStage + 1)));
  click('btnRaceMenu', leaveRace);
  click('btnRaceShop', () => { leaveRace(); $('btnTrains').click(); });
  click('btnAgain', () => afterBreak(() => startLevel(lvl)));
  click('btnNext', () => afterBreak(async () => { if (lvl.i + 1 >= LEVELS.length) { await switchIsland(2); save.seenIsl2 = true; startLevel(LEVELS[0]); } else startLevel(LEVELS[lvl.i + 1]); }));
  click('btnResLevels', () => { showTitle(); renderLevels(); show('levels'); });
  click('btnDouble', doubleGold);
  click('btnPause', () => setPaused(true));
  click('btnResume', () => setPaused(false));
  // Restart/quit from the pause card: never send a start/stop pair for a screen the player is leaving.
  click('btnRestart', () => {
    if (state === 'ko') { paused = false; show(null); ko.start(); return; }
    const inRace = state === 'race';
    Platform.gameplayStop(); // no-op while paused; the next round sends one gameplayStart
    if (inRace) startRace(); else startLevel(lvl);
  });
  click('btnQuit', () => {
    if (state === 'ko') { leaveKnockout(); return; }
    if (state === 'race') { paused = false; leaveRace(); return; }
    paused = false; Platform.gameplayStop(); state = 'done'; showTitle();
  });
  click('btnMute', () => { toggleMute(); renderSettings(); });
  click('btnLevels', () => { renderLevels(); show('levels'); });
  click('btnTrains', () => { show('trains'); showroom = true; camera.fov = 50; camera.updateProjectionMatrix(); renderTrains(); });
  for (const id of ['gAnimals', 'gBikes', 'gPaints']) $(id).addEventListener('click', (e) => {
    const b = e.target.closest('.gpick'); if (!b || b.disabled) return;
    const G = save.garage, kind = b.dataset.k, list = kind === 'animal' ? ANIMALS : kind === 'bike' ? BIKES : PAINTS, own = kind === 'animal' ? G.animals : kind === 'bike' ? G.bikes : G.paints;
    const k = list.find((x) => x.id === b.dataset.id);
    sound && (sound.init(), sound.resume());
    if (!own.includes(k.id)) { if (save.wallet < k.price) return; save.wallet -= k.price; own.push(k.id); sound && sound.fanfare(); } else sound && sound.tap();
    G[kind] = k.id; Platform.save(save); renderTrains();
  });
  click('btnSettings', () => { renderSettings(); show('settings'); });
  click('btnMissions', () => { renderMissions(); show('missions'); });
  click('btnDaily', openDaily);
  click('btnClaim', claimDaily);
  click('btnRetry', () => startLevel(lvl));
  click('btnFailShop', () => { showTitle(); $('btnTrains').click(); });
  click('btnFailLevels', () => { showTitle(); renderLevels(); show('levels'); });
  $('misList').addEventListener('click', (e) => {
    const b = e.target.closest('[data-m]'); if (!b) return;
    const m = ensureMissions().list[+b.dataset.m];
    if (!m || m.claimed || m.p < m.n) return;
    m.claimed = true; save.wallet += m.r; Platform.save(save);
    sound && (sound.init(), sound.fanfare());
    renderMissions(); updateBadges(); $('walletT').textContent = save.wallet;
  });
  $('upgGrid').addEventListener('click', (e) => {
    const b = e.target.closest('.upg'); if (!b || b.disabled) return;
    const u = UPGRADES.find((x) => x.id === b.dataset.u), lv = save.up[u.id];
    if (lv >= u.prices.length || save.wallet < u.prices[lv]) return;
    save.wallet -= u.prices[lv]; save.up[u.id]++; Platform.save(save);
    sound && (sound.init(), sound.fanfare());
    renderTrains();
  });
  for (const id of ['levelsBack', 'trainsBack', 'settingsBack', 'missionsBack', 'dailyBack', 'modesBack', 'albumBack']) click(id, () => { showroom = false; if (garage) garage.hide(); camera.clearViewOffset(); showTitle(); });
  $('levelGrid').addEventListener('click', (e) => {
    const b = e.target.closest('.lvl'); if (!b || b.disabled) return;
    sound && (sound.init(), sound.tap());
    if (b.dataset.race) { startRace('isle', 0); return; }
    if (b.dataset.bike) { startRace('bike', +b.dataset.bike); return; }
    const isl = +b.dataset.isl, i = +b.dataset.i;
    if (isl !== islandId) { show(null); if (isl === 2) save.seenIsl2 = true; switchIsland(isl).then(() => startLevel(LEVELS[i])); }
    else startLevel(LEVELS[i]);
  });
  $('vehGrid').addEventListener('click', (e) => {
    const b = e.target.closest('.veh'); if (!b || b.disabled) return;
    const k = VEHICLES.find((x) => x.id === b.dataset.v);
    sound && (sound.init(), sound.resume());
    if (!save.vehicles.includes(k.id)) { if (save.wallet < k.price) return; save.wallet -= k.price; save.vehicles.push(k.id); sound && sound.fanfare(); }
    else sound && sound.tap();
    save.vehicle = k.id; Platform.save(save);
    buildTrain(); renderTrains(); vehicle.lookBack(0.01);
  });
  $('trainGrid').addEventListener('click', (e) => {
    const b = e.target.closest('.skin'); if (!b || b.disabled) return;
    const k = SKINS.find((x) => x.id === b.dataset.id);
    sound && (sound.init(), sound.resume());
    if (!save.skins.includes(k.id)) { if (save.wallet < k.price) return; save.wallet -= k.price; save.skins.push(k.id); sound && sound.fanfare(); }
    else sound && sound.tap();
    save.skin = k.id; Platform.save(save);
    buildTrain(); renderTrains();
  });
  click('setHQ', () => { settings.hq = !settings.hq; applySettings(); renderSettings(); });
  click('setMouse', () => { settings.mouse = !settings.mouse; save.settings = { ...settings }; Platform.save(save); renderSettings(); });
  click('setSound', () => { toggleMute(); renderSettings(); });
  for (const [id, key] of [['setMusicV', 'mv'], ['setSfxV', 'sv']]) $(id).addEventListener('input', (e) => {
    settings[key] = +e.target.value / 100; save.settings = { ...settings }; Platform.save(save);
    if (sound) { sound.init(); sound.setVolumes(settings.mv ?? 1, settings.sv ?? 1); if (key === 'sv') sound.coin(1); }
  });
  document.addEventListener('touchend', () => sound && sound.resume(), { passive: true });
  document.addEventListener('click', () => sound && sound.resume());
}

function toggleMute() {
  if (!sound) return;
  sound.init();
  sound.setUserMuted(!sound.userMuted);
  $('btnMute').classList.toggle('off', sound.userMuted);
}

function onResize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}

// ---- film mode: step the game frame by frame for the store videos
function setupFilm() {
  qualityChecked = true;
  document.body.classList.add('cover');
  show(null);
  window.__film = {
    seg(o) {
      lvl = LEVELS.find((l) => o.s >= l.start && o.s < l.end) || LEVELS[0];
      resetRide(); attachCamera(true); camera.clearViewOffset();
      scene.fog.near = 90; scene.fog.far = QUALITY.far - 10; cullT = 0;
      train.dist = o.s; train.v = o.v ?? 8;
      look.fixed = o.yaw ?? 0; look.fixedP = o.pitch ?? 0; look.yaw = look.fixed; look.pitch = look.fixedP;
      state = o.intro ? 'intro' : 'ride'; introT = 0; acc = 0;
      return true;
    },
    look(y, p) { look.fixed = y; look.fixedP = p; },
    info() { return { dist: train.dist, state, esc: zoo.escorts.map((e) => e.p && e.p.escortT || 0) }; },
    step(dt, n = 1, render = true) {
      for (let k = 0; k < n; k++) {
        time += dt;
        if (state === 'ride') { acc += dt; while (acc >= STEP) { physics(STEP); acc -= STEP; } }
        updateWorld(dt);
      }
      if (!render) return '';
      renderer.render(scene, camera);
      return renderer.domElement.toDataURL('image/jpeg', 0.9);
    },
  };
  document.title = 'film-ready';
}
if (DEBUG) window.__zoo = () => zoo.list.filter(a => a.constructor.name === 'Roarer' || a.roared !== undefined).map(a => [a.constructor.name, a.g.position.toArray().map(Math.round), a.mode]);
if (DEBUG) window.__race = () => race && race.sim ? { st: race.state, t: +race.sim.t.toFixed(2), rs: race.sim.racers.map((r) => ({ n: r.name, d: +r.d.toFixed(1), v: +r.v.toFixed(1), f: r.form, pl: r.place, h: r.hearts, fin: r.finished, x: +r.x.toFixed(2) })) } : null;
if (DEBUG) window.__tris = () => { const out = {}; scene.traverse((o) => { if (!(o.isMesh || o.isInstancedMesh) || !o.visible) return; let v = o; while (v) { if (!v.visible) return; v = v.parent; } const g = o.geometry; const n = (g.index ? g.index.count : g.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1); const k = vegMeshes.includes(o) ? 'veg' : (o.parent && o.parent.name) || o.name || o.type; out[k] = (out[k] || 0) + Math.round(n); }); return out; };
if (DEBUG) window.__big = () => { const L = []; scene.traverse((o) => { if (!(o.isMesh || o.isInstancedMesh) || vegMeshes.includes(o)) return; const g = o.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); const n = (g.index ? g.index.count : g.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1); L.push([Math.round(n), o.type, o.name, o.parent && o.parent.type, o.material && o.material.type, g.boundingSphere ? Math.round(g.boundingSphere.radius) : 0]); }); return L.sort((a, b) => b[0] - a[0]).slice(0, 16); };
if (DEBUG) window.__ko = () => ko && { phase: ko.phase, round: ko.match && ko.match.round, t: ko.sim && +ko.sim.t.toFixed(1), q: ko.sim && ko.sim.qualified.length, left: ko.sim && ko.sim.racers.filter((r) => !r.out).length, me: ko.player && { x: +ko.player.x.toFixed(1), y: +ko.player.y.toFixed(1), z: +ko.player.z.toFixed(1), cp: ko.player.cp, fin: ko.player.finished, out: ko.player.out }, spec: ko.spectate && ko.spectate.name, vis: [...document.querySelectorAll('.overlay:not(.hidden)')].map((o) => o.id) };
if (DEBUG) window.__pick = (x, y) => { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(x, y), camera); const h = rc.intersectObjects(scene.children, true).filter((i) => i.object.visible); return h.slice(0, 3).map((i) => { const o = i.object; let p = o, path = []; while (p) { path.push(p.name || p.type); p = p.parent; } const fc = i.face && o.geometry.attributes.color ? [i.face.a, i.face.b, i.face.c].map((k) => [0, 1, 2].map((j) => +o.geometry.attributes.color.array[k * 3 + j].toFixed(2))) : null; const fn = i.face && i.face.normal ? [i.face.normal.x, i.face.normal.y, i.face.normal.z].map((v) => +v.toFixed(2)) : null; return { fc, fn, vc: o.material && o.material.vertexColors, fog: o.material && o.material.fog, emi: o.material && o.material.emissive && o.material.emissive.getHexString(), bs: o.geometry.boundingSphere && [Math.round(o.geometry.boundingSphere.center.x), Math.round(o.geometry.boundingSphere.center.z), Math.round(o.geometry.boundingSphere.radius)], nv: o.geometry.attributes.position.count, d: Math.round(i.distance), path: path.join('<'), mat: o.material && o.material.type, col: o.material && o.material.color && o.material.color.getHexString(), side: o.material && o.material.side, pt: [Math.round(i.point.x), Math.round(i.point.y), Math.round(i.point.z)] }; }); };
if (DEBUG) window.__kobj = () => ({ ko, scene, renderer, koHidden, state });
if (DEBUG) window.__vis = () => { const L = []; const fr = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)); scene.traverse((o) => { if (!(o.isMesh || o.isInstancedMesh)) return; let v = true, p = o; while (p) { if (!p.visible) { v = false; break; } p = p.parent; } if (!v) return; const g = o.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); if (o.frustumCulled && !fr.intersectsObject(o)) return; const n = (g.index ? g.index.count : g.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1); let path = []; p = o; for (let k = 0; k < 3 && p; k++) { path.push(p.name || p.type); p = p.parent; } L.push([Math.round(n), path.join("<"), o.material && o.material.type, Math.round(g.boundingSphere.radius), o.isInstancedMesh ? o.count : 0]); }); return L.sort((a, b) => b[0] - a[0]).slice(0, 14); };
if (DEBUG) window.__perf = () => ({ calls: renderer.info.render.calls, tris: renderer.info.render.triangles, geos: renderer.info.memory.geometries, tex: renderer.info.memory.textures, frameMs: +(perfAcc / Math.max(1, perfN)).toFixed(2), heapMB: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null });
if (DEBUG) window.__dbg = () => ({ hearts, shields, danger: +danger.toFixed(2), jumps: jumps.map((j) => Math.round(j.d)), nlev: LEVELS.length, storm: world2 && +world2.storm.toFixed(2), skyc: env && env.sky.material.color.r, camx: Math.round(camera.getWorldPosition(new THREE.Vector3()).x), lvl: lvl && lvl.i, wallet: save.wallet, unlocked: save.unlocked, state, dist: train.dist, v: train.v, gold, L: track && track.L, fps: fpsSamples.length, tris: renderer.info.render.triangles, yaw: +look.yaw.toFixed(2), calls: renderer.info.render.calls, geos: renderer.info.memory.geometries });
boot().catch((e) => {
  console.error(e);
  const el = $('loadText');
  if (el) el.textContent = 'Sorry, the jungle could not load. Please refresh.';
});
