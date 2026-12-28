// Gameplay extras on top of the core run: difficulty, phone aim help, melee, barricades, flares, the
// flashlight battery, survivor classes and bonus objectives. Each one is either optional (a setting whose
// default leaves the game exactly as it was) or only adds a choice the player can ignore.
// The game (main.js) owns the run; these are the rules and the objects, kept apart so the checks can run them.
import * as THREE from 'three';

// ---------------------------------------------------------------- difficulty (Normal is the game as it always was)
// hp: zombie health, dmg: what their hits do to you, speed: how fast they move, coins: what they pay
export const DIFFICULTY = {
  easy: { name: 'Easy', hp: 0.75, dmg: 0.7, speed: 0.92, coins: 0.8 },
  normal: { name: 'Normal', hp: 1, dmg: 1, speed: 1, coins: 1 },
  hard: { name: 'Hard', hp: 1.3, dmg: 1.3, speed: 1.08, coins: 1.35 },
};
// the daily challenge is the same for everyone, so it always runs at Normal
export function applyDifficulty(R, id) {
  const D = R.mode === 'daily' ? DIFFICULTY.normal : DIFFICULTY[id] || DIFFICULTY.normal;
  R.zombieHp *= D.hp; R.zombieSpeed *= D.speed; R.coinMul *= D.coins; R.zombieDmg = (R.zombieDmg || 1) * D.dmg; R.difficulty = R.mode === 'daily' ? 'normal' : id in DIFFICULTY ? id : 'normal';
  return R;
}

// ---------------------------------------------------------------- survivor classes (None is the game as it was)
// medic: medkits heal more and health slowly comes back out of a fight; engineer: cheaper, tougher barricades and
// quicker door repairs; scout: a little faster on foot and a shorter dodge cooldown
export const CLASSES = {
  none: { name: 'None', desc: 'No speciality' },
  medic: { name: 'Medic', desc: 'Medkits heal 50 instead of 35. Health creeps back (1 a second) after 4 s without a hit.', med: 50, regen: 1, regenDelay: 4 },
  engineer: { name: 'Engineer', desc: 'Barricades cost half and take 50% more punishment. Doors repair twice as fast.', buildCost: 0.5, buildHp: 1.5, repair: 2 },
  scout: { name: 'Scout', desc: 'Moves 8% faster and can dodge again sooner.', speed: 1.08, rollCool: 0.6 },
};
export const classOf = (id) => CLASSES[id] || CLASSES.none;

// ---------------------------------------------------------------- aim help on phones
const _v = new THREE.Vector3(), _d = new THREE.Vector3(), _f = new THREE.Vector3();
// the zombie nearest the crosshair inside a small cone, in clear view: { z, yaw, pitch, ang } (yaw and pitch are the
// turn needed, in radians), or null. cone: half angle in radians.
export function aimTarget(cam, zombies, { cone = 0.1, range = 70, ground = null, houses = null, solids = null } = {}) {
  cam.getWorldDirection(_f);
  let best = null;
  for (const z of zombies) {
    if (!z.alive || z.rise > 0.3) continue;
    z.part(z.T.hits[1] ? z.T.hits[1][0] : 1.2, _v);
    _d.subVectors(_v, cam.position); const dist = _d.length();
    if (dist < 1.5 || dist > range) continue;
    _d.multiplyScalar(1 / dist);
    const ang = Math.acos(Math.max(-1, Math.min(1, _d.dot(_f))));
    if (ang > cone || (best && ang >= best.ang)) continue;
    if (ground && ground.ray(cam.position, _d, 0.5, dist) > 0) continue;
    if (houses && houses.rayHit(cam.position, _d, 0.5, dist) > 0) continue;
    if (solids && solids.rayHit(cam.position, _d, 0.5, dist, ground) > 0) continue;
    const yaw = Math.atan2(_d.x, _d.z) - Math.atan2(_f.x, _f.z), pitch = Math.asin(_d.y) - Math.asin(_f.y);
    best = { z, ang, yaw: Math.atan2(Math.sin(yaw), Math.cos(yaw)), pitch };
  }
  return best;
}
// how far to turn toward the target this frame: gentle, strongest near the edge of the cone, never past it
export function assistStep(t, dt, cone, strength = 1) {
  if (!t) return [0, 0];
  const k = Math.min(1, dt * 5 * strength * (0.35 + 0.65 * Math.min(1, t.ang / cone)));
  return [t.yaw * k, t.pitch * k];
}

// ---------------------------------------------------------------- melee: a knife slash in front of you
export const MELEE = { range: 2.1, cone: 1.05, dmg: 55, knock: 8, cool: 0.7, stagger: 0.55 };
// fire's sparks share a budget: each burning zombie (or lit drum) throws off `each` sparks a second, until together
// they would pass `budget` a second (on Low graphics, lowK of it); then each throws off its share. The particle
// pool is small, and a crowd on fire would otherwise cut short every other effect (a blast, blood, smoke).
export const FIRE_FX = { each: 14, budget: 70, lowK: 0.5 };
export function emberRate(burning, low = false) {
  const all = FIRE_FX.budget * (low ? FIRE_FX.lowK : 1);
  return burning > 0 ? Math.min(FIRE_FX.each, all / burning) : FIRE_FX.each;
}
// the melee weapon's numbers: MELEE with a weapon's multipliers (MELEES in shop.js) applied
export function meleeStats(W) {
  if (!W) return MELEE;
  return { id: W.id, range: MELEE.range + W.range, cone: MELEE.cone * W.cone, dmg: MELEE.dmg * W.dmg, knock: MELEE.knock * W.knock, cool: MELEE.cool * W.cool, stagger: MELEE.stagger * W.stagger };
}
// the zombies a slash from pos facing yaw reaches (nearest first, at most 3); M: the melee weapon's numbers
export function meleeTargets(pos, yaw, zombies, houses = null, M = MELEE) {
  const fx = Math.sin(yaw), fz = Math.cos(yaw), out = [];
  for (const z of zombies) {
    if (!z.alive || z.rise > 0.3) continue;
    const dx = z.pos.x - pos.x, dz = z.pos.z - pos.z, d = Math.hypot(dx, dz), reach = M.range + z.T.radius * (z.size / z.T.scale);
    if (d > reach || d < 1e-4) continue;
    const a = Math.acos(Math.max(-1, Math.min(1, (dx * fx + dz * fz) / d)));
    if (a > M.cone && d > 0.9) continue;
    if (houses && houses.segBlocked(pos, z.pos)) continue;
    out.push({ z, d, dir: new THREE.Vector3(dx / d, 0, dz / d) });
  }
  return out.sort((a, b) => a.d - b.d).slice(0, 3);
}

// ---------------------------------------------------------------- the flashlight battery (a setting, off by default)
// on: the torch is switched on; returns the new charge. Drains in about 2.5 minutes of night, charges in a house or
// during the break between waves.
export const BATTERY = { drain: 1 / 150, house: 1 / 20, rest: 1 / 40, low: 0.15 };
export function batteryStep(charge, dt, { on, night, inHouse, resting }) {
  if (inHouse) charge += BATTERY.house * dt; else if (resting) charge += BATTERY.rest * dt;
  if (on && night && !inHouse) charge -= BATTERY.drain * dt;
  return Math.max(0, Math.min(1, charge));
}
// how bright the torch is for a charge: full, then flickering when low, dark when flat
export function torchLevel(charge, t) {
  if (charge <= 0) return 0;
  if (charge > BATTERY.low) return 1;
  const k = charge / BATTERY.low;
  return Math.sin(t * 23) * Math.sin(t * 7.3) > 0.55 - 0.5 * k ? 0.15 : 0.45 + 0.55 * k;
}

// ---------------------------------------------------------------- barricades: bought during the break
// reach: how close (metres from the planks) the player stands to take one down; takeDown: seconds of holding Use;
// refund: the share of its price that comes back, less as it wears
export const BARRICADE = { cost: 25, hp: 420, max: 3, hx: 1.2, hz: 0.2, dist: 2.4, reach: 0.9, takeDown: 1, refund: 0.5 };
// coins back for taking barricade b down: half of what it cost (paid), scaled by the health it has left
export const barricadeRefund = (paid, b) => Math.floor(paid * BARRICADE.refund * Math.max(0, Math.min(1, b.hp / b.max)));
let WOOD = null;
function barricadeMesh() {
  WOOD ||= { plank: new THREE.MeshLambertMaterial({ color: 0x8c6a42 }), post: new THREE.MeshLambertMaterial({ color: 0x5c4630 }), nail: new THREE.MeshLambertMaterial({ color: 0x6a6a6a }) };
  const g = new THREE.Group();
  const box = (w, h, d, m, x, y, z, rz = 0) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.rotation.z = rz; b.castShadow = true; g.add(b); return b; };
  box(0.14, 1.3, 0.14, WOOD.post, -1.05, 0.65, 0); box(0.14, 1.3, 0.14, WOOD.post, 1.05, 0.65, 0);
  for (const [y, r] of [[0.35, 0.03], [0.72, -0.04], [1.08, 0.02]]) box(2.4, 0.24, 0.07, WOOD.plank, 0, y, 0.1, r);
  box(2.5, 0.2, 0.07, WOOD.plank, 0, 0.72, -0.08, 0.42); // a brace across the back
  return g;
}
export class Barricades {
  constructor(scene, solids, nav = null) { this.scene = scene; this.solids = solids; this.nav = nav; this.list = []; }
  // a spot dist metres ahead of (x, z) facing yaw, or null when it would not fit: on dry land, out of houses and
  // doorways, not inside a trunk or a car, not on top of a zombie
  spot(x, z, yaw, ground, houses, zombies = []) {
    const px = x + Math.sin(yaw) * BARRICADE.dist, pz = z + Math.cos(yaw) * BARRICADE.dist;
    if (!ground.dry(px, pz) || !ground.walkable(px, pz)) return null;
    if (houses && houses.near(px, pz, 2.6)) return null;
    for (const [u] of [[-1], [0], [1]]) { const ex = px + Math.cos(yaw) * u * BARRICADE.hx, ez = pz - Math.sin(yaw) * u * BARRICADE.hx; if (!ground.walkable(ex, ez) || (this.solids && this.solids.blocked(ex, ez, 0.25))) return null; }
    for (const z of zombies) if (z.alive && Math.hypot(z.pos.x - px, z.pos.z - pz) < 1.8) return null;
    return { x: px, z: pz, yaw };
  }
  add(at, ground, hpMul = 1) {
    const m = barricadeMesh(); m.position.set(at.x, Number.isFinite(at.y) ? at.y : ground.height(at.x, at.z), at.z); m.rotation.y = at.yaw; this.scene.add(m);
    const id = this.solids ? this.solids.addBox(at.x, at.z, BARRICADE.hx, BARRICADE.hz, at.yaw, 'barricade') : -1;
    const b = { x: at.x, z: at.z, yaw: at.yaw, hp: BARRICADE.hp * hpMul, max: BARRICADE.hp * hpMul, mesh: m, id, shake: 0 };
    this.list.push(b); this.changed(b); return b;
  }
  changed(b) { if (this.nav) this.nav.invalidate(b.x, b.z, 3); }
  // the barricade whose planks a player of radius r at (x, z) stands within BARRICADE.reach of (either side), or null
  nearest(x, z, r = 0.35) { let best = null, bg = BARRICADE.reach; for (const b of this.list) { const g = this.gap(b, x, z, r); if (g < bg) { bg = g; best = b; } } return best; }
  // a barricade already standing within m metres of (x, z)
  near(x, z, m = 1) { return this.list.find((b) => Math.hypot(b.x - x, b.z - z) < m) || null; }
  // how far a circle at (x, z) of radius r is from touching barricade b (negative: touching)
  gap(b, x, z, r) {
    const dx = x - b.x, dz = z - b.z, c = Math.cos(b.yaw), s = Math.sin(b.yaw), u = dx * c - dz * s, v = dx * s + dz * c;
    const qu = Math.max(0, Math.abs(u) - BARRICADE.hx), qv = Math.max(0, Math.abs(v) - BARRICADE.hz);
    return Math.hypot(qu, qv) - r;
  }
  // a blow; true when it breaks (it is then gone)
  hit(b, dmg) {
    if (b.hp <= 0) return false;
    b.hp -= dmg; b.shake = 1;
    if (b.hp > 0) return false;
    this.remove(b); return true;
  }
  remove(b) {
    const i = this.list.indexOf(b); if (i >= 0) this.list.splice(i, 1);
    b.hp = 0; this.scene.remove(b.mesh); b.mesh.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
    if (this.solids && b.id >= 0) this.solids.remove(b.id);
    this.changed(b);
  }
  clear() { for (const b of this.list.slice()) this.remove(b); }
  // looks: a shudder when hit, and the planks sag and darken as it wears down
  update(dt) {
    for (const b of this.list) {
      b.shake = Math.max(0, b.shake - dt * 6);
      const wear = 1 - b.hp / b.max;
      b.mesh.rotation.z = Math.sin(b.shake * 30) * 0.03 * b.shake;
      b.mesh.children.forEach((p, i) => { if (i > 1) p.rotation.x = wear * 0.25 * (i % 2 ? 1 : -1); });
    }
  }
}

// ---------------------------------------------------------------- flares: thrown to draw the dead away at night
export const FLARE = { burn: 12, lure: 32, near: 6, max: 3, dist: 12 };
let FLARE_MAT = null;
export class Flares {
  constructor(scene, light = true) { this.scene = scene; this.list = []; this.light = light ? new THREE.PointLight(0xff4a2a, 0, 16, 1.6) : null; if (this.light) scene.add(this.light); }
  // lands about dist metres ahead (shorter if the ground runs out); returns the flare
  throw(from, yaw, ground) {
    let tx = from.x, tz = from.z;
    for (let d = FLARE.dist; d >= 2; d -= 1) { const x = from.x + Math.sin(yaw) * d, z = from.z + Math.cos(yaw) * d; if (ground.dry(x, z)) { tx = x; tz = z; break; } }
    FLARE_MAT ||= { stick: new THREE.MeshBasicMaterial({ color: 0xff3a1a }), glow: new THREE.SpriteMaterial({ color: 0xff5a30, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.9 }) };
    const g = new THREE.Group(), stick = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.3, 6), FLARE_MAT.stick); stick.rotation.z = 1.3; g.add(stick);
    const glow = new THREE.Sprite(FLARE_MAT.glow); glow.scale.setScalar(1.4); glow.position.y = 0.12; g.add(glow);
    g.position.set(from.x, from.y + 1.4, from.z); this.scene.add(g);
    const f = { x: tx, z: tz, y: ground.height(tx, tz), t: 0, fly: 0.55, from: from.clone ? from.clone().setY(from.y + 1.4) : new THREE.Vector3(from.x, from.y + 1.4, from.z), mesh: g, glow };
    this.list.push(f); return f;
  }
  // the flare drawing zombies, if any: the newest one still burning
  get active() { for (let i = this.list.length - 1; i >= 0; i--) if (this.list[i].t >= this.list[i].fly) return this.list[i]; return null; }
  update(dt, time) {
    for (let i = this.list.length - 1; i >= 0; i--) {
      const f = this.list[i]; f.t += dt;
      if (f.t < f.fly) { const k = f.t / f.fly; f.mesh.position.set(f.from.x + (f.x - f.from.x) * k, f.from.y + (f.y + 0.05 - f.from.y) * k + Math.sin(k * Math.PI) * 2.2, f.from.z + (f.z - f.from.z) * k); f.mesh.rotation.x += dt * 14; continue; }
      f.mesh.position.set(f.x, f.y + 0.05, f.z); f.mesh.rotation.x = 0;
      const left = FLARE.burn + f.fly - f.t;
      f.glow.scale.setScalar((1.2 + Math.sin(time * 31 + i) * 0.25) * Math.min(1, left));
      if (left <= 0) { this.scene.remove(f.mesh); f.mesh.children[0].geometry.dispose(); this.list.splice(i, 1); }
    }
    const a = this.active;
    if (this.light) { this.light.intensity = a ? (3.2 + Math.sin(time * 29) * 0.8) * Math.min(1, FLARE.burn + a.fly - a.t) : 0; if (a) this.light.position.set(a.x, a.y + 0.6, a.z); }
  }
  clear() { for (const f of this.list) { this.scene.remove(f.mesh); f.mesh.children[0].geometry.dispose(); } this.list = []; if (this.light) this.light.intensity = 0; }
}
// the target a zombie heads for: the burning flare when it is near the flare and not right next to the player
export function lureFor(z, flare, player) {
  if (!flare || !z.alive || z.T.boss) return null;
  if (Math.hypot(z.pos.x - flare.x, z.pos.z - flare.z) > FLARE.lure) return null;
  if (Math.hypot(z.pos.x - player.pos.x, z.pos.z - player.pos.z) < FLARE.near) return null;
  return flare;
}

// ---------------------------------------------------------------- bonus objectives during some waves
// every 4th wave from wave 3 (never a boss wave): a supply cache to open (hold Use at it for 2.5 s) or a radio to
// guard (stay within 5 m of it for 15 s in all). Only a bonus: ignoring it costs nothing.
export const OBJECTIVE = { cache: { hold: 2.5, reach: 1.9 }, radio: { hold: 15, reach: 5 } };
export const objectiveWave = (n, boss) => !boss && n >= 3 && n % 4 === 3;
export const objectiveKind = (n) => (((n - 3) / 4) % 2 === 0 ? 'cache' : 'radio');
export const objectiveReward = (kind, n) => (kind === 'cache' ? 20 + 4 * n : 30 + 5 * n);
let OBJ_MAT = null;
export class Objective {
  constructor(scene) { this.scene = scene; this.cur = null; }
  // somewhere 25-45 m from the player, on dry land, clear of trunks, cars and houses
  start(kind, n, player, ground, houses, solids, rand = Math.random) {
    this.clear();
    for (let k = 0; k < 60; k++) {
      const a = rand() * Math.PI * 2, r = 25 + rand() * 20, x = player.pos.x + Math.sin(a) * r, z = player.pos.z + Math.cos(a) * r;
      if (!ground.dry(x, z) || (houses && houses.near(x, z, 4)) || (solids && solids.blocked(x, z, 1.4))) continue;
      if (ground.nav && ground.nav.inside(x, z) && ground.nav.cost(x, z) < 0) continue; // not cut off from the player
      this.cur = { kind, n, x, z, y: ground.height(x, z), t: 0, done: false, mesh: this.mesh(kind), reward: objectiveReward(kind, n) };
      this.cur.mesh.position.set(x, this.cur.y, z); this.scene.add(this.cur.mesh);
      return this.cur;
    }
    return null;
  }
  mesh(kind) {
    OBJ_MAT ||= { crate: new THREE.MeshLambertMaterial({ color: 0x4e6a3a }), band: new THREE.MeshLambertMaterial({ color: 0xd8b040 }), metal: new THREE.MeshLambertMaterial({ color: 0x5a5e62 }),
      beamC: new THREE.MeshBasicMaterial({ color: 0x6ad0ff, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false }),
      beamR: new THREE.MeshBasicMaterial({ color: 0x8aff6a, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false }) };
    const g = new THREE.Group(), M = OBJ_MAT;
    const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = m !== M.beamC && m !== M.beamR; g.add(o); return o; };
    if (kind === 'cache') { add(new THREE.BoxGeometry(1.2, 0.7, 0.8), M.crate, 0, 0.35, 0); add(new THREE.BoxGeometry(1.24, 0.12, 0.84), M.band, 0, 0.5, 0); }
    else { add(new THREE.BoxGeometry(0.7, 0.5, 0.5), M.metal, 0, 0.25, 0); add(new THREE.CylinderGeometry(0.03, 0.04, 2.6, 5), M.metal, 0.2, 1.8, 0); add(new THREE.BoxGeometry(0.5, 0.08, 0.3), M.band, 0, 0.54, 0); }
    g.userData.beam = add(new THREE.CylinderGeometry(0.35, 0.6, 40, 10, 1, true), kind === 'cache' ? M.beamC : M.beamR, 0, 20, 0);
    return g;
  }
  // progress: holding (Use held at the cache) or standing near the radio; returns 'done' once, else null
  update(dt, player, holding, time) {
    const C = this.cur; if (!C || C.done) return null;
    C.mesh.userData.beam.material.opacity = 0.16 + Math.sin(time * 3) * 0.06;
    const d = Math.hypot(player.pos.x - C.x, player.pos.z - C.z), O = OBJECTIVE[C.kind];
    C.near = d < O.reach;
    if (C.kind === 'cache') C.t = C.near && holding ? C.t + dt : Math.max(0, C.t - dt * 2);
    else if (C.near && player.hp > 0) C.t += dt;
    if (C.t >= O.hold) { C.done = true; return 'done'; }
    return null;
  }
  get progress() { return this.cur ? Math.min(1, this.cur.t / OBJECTIVE[this.cur.kind].hold) : 0; }
  clear() { if (this.cur) { this.scene.remove(this.cur.mesh); this.cur.mesh.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); this.cur = null; } }
}

// ------------------------------------------------------------------ second chance (revive)
// Once per run, from wave 3 on, never in the daily challenge (the same run for everyone): get back up with half
// health and a moment of cover, by watching a rewarded ad or for coins (the ad is never the only way).
export const REVIVE = { from: 3, hp: 0.5, shield: 3, push: 6, knock: 9 };
export const reviveCost = (wave) => 60 + 15 * Math.max(1, wave);
// what the offer can show: { ad, coins, cost }, or null when there is no offer at all
export function reviveOffer({ wave, mode, revived, coins, adReady }) {
  if (revived || mode === 'daily' || wave < REVIVE.from) return null;
  const cost = reviveCost(wave), canPay = coins >= cost;
  if (!adReady && !canPay) return null;
  return { ad: !!adReady, coins: canPay, cost };
}

// ------------------------------------------------------------------ extraction
// After each boss wave (10, 20, ...) a helicopter can take you out: the run ends with a bonus of half the coins it
// earned, or you keep fighting for a higher wave and the next, bigger chance. Not in the daily challenge.
export const EXTRACT = { share: 0.5, per10: 50 };
export const extractOffered = (W, mode) => !!(W && W.boss) && mode !== 'daily';
export const extractBonus = (runCoins, wave) => Math.round(Math.max(0, runCoins) * EXTRACT.share + EXTRACT.per10 * Math.floor(wave / 10));
// what a midgame ad may follow: a Retry after a run of 90 s or more in which no rewarded ad played
export const MIDGAME = { minPlay: 90 };
// own: our own minimum play time first (CrazyGames); on Playgama the Bridge alone spaces interstitials
export const midgameOk = ({ sdk, adWatched, playT, own = true }) => !!sdk && !adWatched && (!own || playT >= MIDGAME.minPlay);
// counters kept in the save, for tuning (nothing leaves the device)
// sleepers at the start of a run: fewer, and further off, where most runs that landed there ended in death
// (L: the landing's tally from save.landings; at least 3 runs before it counts)
export const SLEEPERS_AT = { n: 8, minD: 16, hardN: 5, hardMinD: 24, hardRate: 0.6, minRuns: 3 };
export function sleepersFor(L) {
  const S = SLEEPERS_AT, hard = !!L && L.runs >= S.minRuns && L.deaths / L.runs >= S.hardRate;
  return hard ? { n: S.hardN, minD: S.hardMinD, hard } : { n: S.n, minD: S.minD, hard };
}
// a new player's first zombie: in the first run of a save that has never killed or reached a wave, one walker rises out
// of the ground in front of the player soon after the drop-off, so a zombie is on screen within about 15 s of Play and
// the tutorial's Shoot step has a target (the wave itself still waits for the tutorial and its minute). It is an extra
// (never counted for a wave's end). at: seconds of play before it rises; minD-maxD: how far ahead; until: seconds of
// play after which the game stops looking for room for it; screen: where on the screen it may rise (x and y from -1
// to 1: left of the gun in the right hand, above the health box, and on a phone right of the stick; the landing camera
// looks up at the helicopter, so the ground sits low on the screen). firstZombieFor(S, C, from): does this run get it?
// (S the save, C a continued run, from the run's first wave)
export const FIRST_ZOMBIE = { at: 5, minD: 16, maxD: 22, until: 25, screen: { left: -0.75, touchLeft: -0.45, right: 0.2, top: 0.6, bottom: -0.8 } };
export const firstZombieFor = (S, C, from) => !C && from <= 1 && !(S.best > 0) && !(S.kills > 0);
// the player's first kill ever pays a bonus (save.firstKill, set by initTips: true for a save with a kill or a best wave)
export const FIRST_KILL = { coins: 50 };
// searched: cupboards opened; boarded: doorways boarded up; breaks, breakS: breaks between waves and their seconds;
// straggle: stragglers that came in a long break; unbuilt: barricades the player took down
export const METRIC_KEYS = ['runs', 'revOffer', 'revAd', 'revCoins', 'revNo', 'extracted', 'midAds', 'searched', 'boarded', 'breaks', 'breakS', 'straggle', 'unbuilt'];
export function initMetrics(S) {
  const m = S.metrics && typeof S.metrics === 'object' ? S.metrics : {};
  S.metrics = {}; for (const k of METRIC_KEYS) S.metrics[k] = Number.isFinite(m[k]) && m[k] >= 0 ? Math.floor(m[k]) : 0;
  // by landing spot: { id: { name, runs, deaths, best } }
  const L = S.landings && typeof S.landings === 'object' ? S.landings : {}, n = (v) => (Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0);
  S.landings = {};
  for (const id of Object.keys(L).slice(0, 12)) { const e = L[id]; if (e && typeof e === 'object') S.landings[id] = { name: typeof e.name === 'string' ? e.name.slice(0, 30) : id, runs: n(e.runs), deaths: n(e.deaths), best: n(e.best) }; }
}

// ------------------------------------------------------------------ records (Missions > Records)
// lifetime records kept in the save; recordRun folds one finished run in and returns the ones it beat
export const RECORD_KEYS = ['bestStreak', 'longestRun', 'heads', 'knife', 'bosses', 'extractWave'];
export function initRecords(S) {
  const r = S.records && typeof S.records === 'object' ? S.records : {};
  S.records = {}; for (const k of RECORD_KEYS) S.records[k] = Number.isFinite(r[k]) && r[k] >= 0 ? r[k] : 0;
}
// run: { streak, playT (s), heads, knife, bosses, extracted, wave }
export function recordRun(S, run) {
  const R = S.records, beat = [];
  if (run.streak > R.bestStreak && run.streak > 2) { R.bestStreak = run.streak; beat.push('streak'); }
  if (run.playT > R.longestRun && run.playT >= 60) { R.longestRun = Math.round(run.playT); beat.push('longest'); }
  if (run.extracted && run.wave > R.extractWave) { R.extractWave = run.wave; beat.push('extract'); }
  R.heads += run.heads || 0; R.knife += run.knife || 0; R.bosses += run.bosses || 0;
  return beat;
}
export const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
