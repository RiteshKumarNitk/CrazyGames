// Zombies: the type table, chase AI with separation, rising out of the ground, melee attacks, hits and death.
// Types: Walker (the crowd), Runner (fast, weak), Brute (huge, charges, smashes doors), Spitter (keeps its
// distance and lobs acid), Bloater (swells up and explodes; the blast hurts zombies too), Hound (a dead dog on four
// legs: fast and low, comes in packs that circle round the player before they close in).
import { CLIMB_TOP } from './collision.js';
import * as THREE from 'three';
import { takeZombieRig, releaseZombieRig, VARIANTS, SPINE_Y, LEG, ZMAT, BOSS_GLOW, HOWL_GLOW } from './zombieModel.js';

// visual effects (set by the game; tests run without): footstep dust, sparks, spit spray, death dust
let FX = null;
export function setZombieFx(fx) { FX = fx; }
const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const ease = (x) => { x = clamp01(x); return x * x * (3 - 2 * x); };
const easeIn = (x) => { x = clamp01(x); return x * x; };
const DEAD_EYE = new THREE.MeshBasicMaterial({ color: 0x1a1a14 });
// how each type moves: stride (thigh swing, rad), knee bend in the swing, crouch (bent knees), cadence
// (base + per m/s), full (speed for a full stride), lean (spine hunch), sway (side to side), twist (shoulders)
const GAIT = {
  walker: { stride: 0.5, knee: 0.55, crouch: 0.13, base: 1.2, rate: 1.6, full: 1.2, lean: 0.5, sway: 0.07, twist: 0.12, breath: 1.6 },
  run: { stride: 0.95, knee: 1.35, crouch: 0.2, base: 3, rate: 1.5, full: 2.5, lean: 0.4, sway: 0.05, twist: 0.25, breath: 3.2 },
  brute: { stride: 0.42, knee: 0.6, crouch: 0.2, base: 1.1, rate: 1.3, full: 1.0, lean: 0.42, sway: 0.11, twist: 0.2, breath: 1.2 },
  spitter: { stride: 0.42, knee: 0.6, crouch: 0.3, base: 1.3, rate: 1.7, full: 1.1, lean: 0.42, sway: 0.05, twist: 0.08, breath: 2.2 },
  bloater: { stride: 0.32, knee: 0.35, crouch: 0.1, base: 1.3, rate: 1.6, full: 0.9, lean: 0.16, sway: 0.14, twist: 0.05, breath: 1.4 },
  boss: { stride: 0.45, knee: 0.55, crouch: 0.15, base: 1.0, rate: 1.1, full: 1.2, lean: 0.3, sway: 0.1, twist: 0.18, breath: 1.0 },
};
// how far below the hip the lower foot reaches, for planting the feet on the ground
const reach = (thigh, knee) => LEG.thigh * Math.cos(thigh) + LEG.shin * Math.cos(thigh + knee);

// hits: hit spheres [height, radius, isHead] in rig units (scaled by the zombie's size)
const HITS = [[1.69, 0.24, true], [1.2, 0.3, false], [0.55, 0.28, false]];
// a dog's: [height, radius, head, how far ahead of the feet] (its head is out in front)
const HOUND_HITS = [[0.7, 0.14, true, 0.8], [0.62, 0.23, false, 0.15], [0.6, 0.2, false, -0.25]];
export const HELMET_PASS = 0.2; // the share of a headshot that gets through a helmet
export const TYPES = {
  walker: { name: 'Walker', hp: 100, speed: 1.7, dmg: 10, reach: 1.35, rate: 1.1, scale: 1, radius: 0.45, coins: 5, knock: 1, color: '#ff2a2a', hits: HITS,
    tip: 'Slow, but they come in crowds.' },
  runner: { name: 'Runner', hp: 55, speed: 4.4, dmg: 7, reach: 1.3, rate: 0.75, scale: 0.95, radius: 0.4, coins: 6, knock: 1.4, color: '#ff9a2a', hits: HITS, gait: 'run',
    tip: 'Fast and weak. Shoot them before they reach you.' },
  brute: { name: 'Brute', hp: 450, speed: 1.3, dmg: 26, reach: 1.75, rate: 1.7, scale: 1.32, radius: 0.75, coins: 20, knock: 0.15, color: '#c01830', doorDmg: 70, charge: { speed: 3.2, time: 1.5, cool: 6, min: 5, max: 18 },
    hits: [[1.69, 0.24, true], [1.25, 0.4, false], [0.55, 0.34, false]], tip: 'Huge and tough. It charges, and it smashes doors.' },
  spitter: { name: 'Spitter', hp: 85, speed: 1.5, dmg: 6, reach: 1.3, rate: 1.2, scale: 1, radius: 0.45, coins: 9, knock: 1, color: '#8cff3a', hits: HITS, ranged: { min: 7, max: 17, rate: 3.2, dmg: 12 },
    tip: 'Keeps its distance and spits acid. Do not stand in the puddles.' },
  // from wave 8: lean and quick, and it vaults barricades and low cover (sandbags, fences, cars), never cabin walls
  climber: { name: 'Climber', hp: 70, speed: 3.1, dmg: 9, reach: 1.3, rate: 0.9, scale: 0.97, radius: 0.4, coins: 8, knock: 1.2, color: '#4ae0ff', hits: HITS, gait: 'run', climb: true,
    tip: 'Vaults barricades, sandbags and cars. Only walls and doors stop it.' },
  bloater: { name: 'Bloater', hp: 140, speed: 1.15, dmg: 0, reach: 0, rate: 1, scale: 1.06, radius: 0.55, coins: 10, knock: 0.6, color: '#ffd84a', explode: { radius: 4.5, dmg: 38, zdmg: 160, door: 160, fuse: 0.9, trigger: 2.4 },
    hits: [[1.69, 0.24, true], [1.15, 0.42, false], [0.55, 0.28, false]], tip: 'Explodes when it gets close. Shoot it near other zombies.' },
  // from wave 7, in packs of three: quick and low, they swing round to the player's sides, then dash in and bite.
  // hits: [height, radius, head, how far ahead of the feet] (a dog's head is out in front)
  hound: { name: 'Hound', hp: 45, speed: 5.4, dmg: 5, reach: 1.2, rate: 0.6, scale: 1, radius: 0.36, coins: 4, knock: 1.6, color: '#ff6a3a', quad: true, pack: { ring: 3.4, close: 4.5, far: 26 },
    hits: HOUND_HITS, tip: 'Fast and low, in packs. They circle round you, then rush in.' },
  // from wave 12 some packs come with one: bigger and tougher; it howls to drive its pack on, and when it dies the pack runs
  alpha: { name: 'Alpha Hound', hp: 320, speed: 4.9, dmg: 12, reach: 1.6, rate: 0.85, scale: 1.45, radius: 0.55, coins: 30, knock: 0.35, color: '#ffd23a', quad: true, leader: true,
    pack: { ring: 4.5, close: 5.5, far: 30 }, call: { cool: 11, time: 1.1, rally: 5, boost: 1.3 }, flee: 5,
    hits: HOUND_HITS, tip: 'It leads a pack and howls to drive it on. Bring it down and the pack runs.' },
  // from wave 11: a firefighter in full turnout gear; its helmet takes the first headshots (HELMET_PASS gets through)
  firefighter: { name: 'Firefighter', hp: 160, speed: 1.55, dmg: 13, reach: 1.35, rate: 1.2, scale: 1.04, radius: 0.48, coins: 14, knock: 0.7, color: '#ff8a1a', hits: HITS, helmet: 70,
    tip: 'Its helmet takes the first headshots. Knock it off, then aim for the head.' },
  // from wave 9: it keeps its distance and screams when it sees you; the dead nearby wake, and the rest come on faster
  screamer: { name: 'Screamer', hp: 70, speed: 2.5, dmg: 6, reach: 1.2, rate: 1.0, scale: 0.98, radius: 0.42, coins: 18, knock: 1.1, color: '#ff4ad8', hits: HITS,
    scream: { cool: 9, time: 1.6, sight: 34, range: 30, keep: 15, close: 5, rally: 4 },
    tip: 'Its scream wakes the dead and drives them on. Shoot it first.' },
  // every 10th wave. Phase 1: ground slams. Phase 2 (below 60%): throws rocks and calls the dead. Phase 3 (below 30%): enraged, charges.
  boss: { name: 'The Abomination', hp: 4000, speed: 1.45, dmg: 35, reach: 2.6, rate: 1.8, scale: 2.1, radius: 1.3, coins: 250, knock: 0, color: '#d84aff', doorDmg: 400, boss: true,
    hits: [[1.69, 0.26, true], [1.25, 0.42, false], [0.55, 0.36, false]],
    charge: { speed: 2.4, time: 1.6, cool: 7, min: 6, max: 22 }, slam: { radius: 6.5, dmg: 30, windup: 0.9, cool: 4.5, range: 5.5 },
    rock: { rate: 3.4, dmg: 22, min: 9, max: 45 }, summon: { n: 4, cool: 15 }, tip: 'Aim for the head. Keep moving when it raises its arms.' },
  // every 20th wave (it takes the Abomination's place). Phase 1: pounces from range. Phase 2: its howl calls runners and
  // climbers. Phase 3: frenzied, faster, pounces more often. Roll or sidestep as it crouches to leap.
  howler: { name: 'The Howler', hp: 3400, speed: 2.1, dmg: 28, reach: 2.3, rate: 1.2, scale: 1.85, radius: 1.05, coins: 300, knock: 0, color: '#c8ff3a', doorDmg: 300, boss: true, howl: true, glow: HOWL_GLOW,
    hits: [[1.69, 0.24, true], [1.22, 0.36, false], [0.55, 0.28, false]],
    pounce: { windup: 0.65, air: 0.7, height: 2.6, min: 6, max: 17, cool: 6, radius: 3.2, dmg: 26 }, call: { n: 3, cool: 14, time: 1.4 },
    tip: 'It crouches before it leaps: roll or sidestep. Its howl brings runners and climbers.' },
};
// set by the game: night makes them faster
export const ZOMBIE_MODS = { speed: 1 };

// sleepers: they wake when the player comes within near metres, or within see metres in plain sight; a shot heard
// within shot metres wakes them too. Getting up takes WAKE seconds.
export const SLEEP = { near: 2.6, see: 6.5, shot: 18 }, WAKE = 1.0;
export const ANIM_NEAR = 24, ANIM_FAR = 40; // zombie pose updates: every frame nearer than ANIM_NEAR, every 2nd, then every 3rd
const _tg = { x: 0, z: 0 };
const _v = new THREE.Vector3(), _o = new THREE.Vector3(), _w = new THREE.Vector3(), _c = new THREE.Color(), _fl = { x: 0, z: 0 };
// is the straight way from a to b shut by a solid thing or deep water? (sampled every 0.6 m)
export function wayBlocked(ground, a, b, r, low = 0) {
  const dx = b.x - a.x, dz = b.z - a.z, n = Math.ceil(Math.hypot(dx, dz) / 0.6);
  for (let i = 1; i <= n; i++) { const t = i / n, x = a.x + dx * t, z = a.z + dz * t; if (!ground.walkable(x, z) || (ground.solids && ground.solids.blocked(x, z, r, low))) return true; }
  return false;
}
let time = 0; // advances in update for small idle motions
let uid = 0;

export class Zombie {
  // opts.hpMul scales health (later waves)
  constructor(type, scene, opts = {}) {
    this.id = ++uid; this.type = type; this.T = TYPES[type];
    this.rig = takeZombieRig(Math.floor(Math.random() * VARIANTS), this.T.scale * (0.95 + Math.random() * 0.1), type);
    this.size = this.rig.root.scale.x; this.baseSize = this.size;
    scene.add(this.rig.root);
    this.scene = scene;
    this.pos = new THREE.Vector3(); this.vel = new THREE.Vector3(); this.knock = new THREE.Vector3();
    this.maxHp = this.hp = this.T.hp * (opts.hpMul || 1); this.alive = true; this.dead = false;
    this.face = 0; this.walkT = Math.random() * 6; this.atkT = 0; this.swing = 0;
    this.rise = 1; this.deathT = 0; this.hitT = 0; this.groanT = 2 + Math.random() * 6;
    this.speedMul = 0.85 + Math.random() * 0.3; this.twitchT = 1 + Math.random() * 3; this.twitch = 0;
    this.chargeT = 0; this.chargeCool = 2 + Math.random() * 3; this.spitT = 1.5 + Math.random() * 2; this.spitAnim = 0;
    this.fuse = -1; this.boomT = -1; this.exploded = false;
    this.phase = 1; this.slamT = 0; this.slamCool = 3; this.slamAnim = 0; this.rockT = 2; this.throwAnim = 0; this.summonT = 6;
    this.leapT = 0; this.leapH = 0; this.leapSX = 0; this.leapSZ = 0; this.leapTX = 0; this.leapTZ = 0; this.howlT = 0; // the Howler
    // looks only: smoothed movement, flinch springs, stagger, hit flash, attack blend, death style
    this.moveK = 0; this.breath = Math.random() * 6; this.fl = { x: 0, vx: 0, z: 0, vz: 0, h: 0, vh: 0 }; this.animAcc = 0; this.animN = 0; this.poses = 0;
    this.stagT = 0; this.stagS = 1; this.flashT = 0; this.flashHead = false; this.flashing = false; this.atkK = 0;
    this.stepSign = 1; this.fxT = Math.random(); this.shownPhase = 1; this.glowState = 0;
    // every field the zombie ever gets, set here with the value its first use expects, so all zombies share one
    // shape and the numbers written each frame stay in place (fields added later meant garbage every frame)
    this.losT = 0; this.viaField = false; this.stuckT = 0; this.detourT = 0; this.detour = 0; this.pushT = 0;
    this.ax = NaN; this.az = NaN; this.stillT = 0; this.lost = false; this.relocated = 0;
    this.hitDone = false; this.doorSwing = null; this.spitDone = false; this.spat = false; this.thrown = false;
    this.crawl = false; this.armLost = false; this.dstyle = null; this.dside = 1; this.impacted = false; this.slideV = 0;
    this.lift = 0; // a climber going over something low: how high it is lifted
    this.released = false; this.stepT = null; this.beepT = 0; this.atkSnd = false; this.lured = false; // the last four: main.js
    // extra: not part of the wave (sleepers in the buildings, stragglers in a long break); sleep: lying on the floor
    // until something wakes it; wakeT: getting up (the fall played backwards)
    this.extra = false; this.sleep = 0; this.wakeT = 0; this.woke = false;
    this.flank = (this.id % 2 ? 1 : -1) * (0.8 + Math.random() * 0.7); this.flanking = false; // a hound's side of the circle
    // a pack: its alpha (leader), driven on by its howl (rallyT), running once it is dead (flee); the alpha's own howl
    // (callT to the next, callAnim while it howls); sleepPack: sleeping hounds that wake together; vanish: gone, not killed
    this.leader = null; this.rallyT = 0; this.flee = 0; this.callT = 2 + Math.random() * 2; this.callAnim = 0; this.sleepPack = 0; this.vanish = false;
    this.screamT = 2.5 + Math.random() * 1.5; this.screamAnim = 0; this.screamed = false; // a screamer: to its next scream, and the scream itself
    this.helmetHp = this.T.helmet || 0; this.helmetOff = false; // a firefighter's helmet
    if (this.T.boss) ZMAT.glow[this.type].color.setHex((this.T.glow || BOSS_GLOW)[0]);
  }
  place(x, z, ground) {
    this.pos.set(x, ground.height(x, z), z);
    this.rise = 1; // rises out of the ground
    this.rig.root.position.copy(this.pos);
  }
  // lying asleep on a floor at (x, z) with its feet towards face (the body stretches out behind)
  sleepAt(x, z, face, ground) {
    this.place(x, z, ground); this.rise = 0; this.sleep = 1; this.extra = true; this.wakeT = 0; this.face = face;
    this.dstyle = 'back'; this.deathT = 1; this.impacted = true; this.slideV = 0; this.animateDeath(0);
  }
  // something woke it: it gets up over WAKE seconds (sooner when hurt)
  wake(fast = false) { if (this.sleep > 0 && this.wakeT <= 0 && this.alive) { this.wakeT = fast ? WAKE * 0.6 : WAKE; this.woke = true; } }
  // a lost zombie (stuck far away) comes back somewhere it can reach the player from: it rises there again
  relocate(x, z, ground) { this.place(x, z, ground); this.vel.set(0, 0, 0); this.knock.set(0, 0, 0); this.stillT = 0; this.ax = x; this.az = z; this.lost = false; this.viaField = false; this.detourT = 0; this.relocated = (this.relocated || 0) + 1; }
  // hit volumes in world space
  hitTest(o, d, maxT) {
    if (!this.alive || this.rise > 0.5) return null;
    let best = null;
    const s = this.size;
    for (const [cy, r, head, fw] of this.T.hits) {
      this.part(cy, _w, fw || 0);
      _v.set(_w.x - o.x, _w.y - o.y, _w.z - o.z);
      const b = _v.dot(d), c = _v.lengthSq() - (r * s) ** 2;
      if (b < 0 && c > 0) continue;
      const disc = b * b - c; if (disc < 0) continue;
      const t = b - Math.sqrt(disc);
      if (t > 0 && t < maxT && (!best || t < best.t)) best = { t, head, z: this, cy };
    }
    return best;
  }
  // head: a headshot (only changes how the hit looks); cy: the height of the hit volume (low: the legs)
  damage(n, dir, head = false, cy = -1) {
    if (!this.alive) return false;
    if (head && this.helmetHp > 0) { // the helmet takes it
      this.helmetHp -= n; n *= HELMET_PASS;
      if (this.helmetHp <= 0) { this.helmetHp = 0; this.helmetOff = true; if (this.rig.helmet) this.rig.helmet.scale.setScalar(1e-4); Drops.helmet(this, dir); if (FX) FX.burst(this.headPoint(_v), 10, 0x8a1c16, { speed: 4, up: 3, life: 0.8, size: 0.09, grav: 12 }); }
    }
    this.hp -= n; this.hitT = 0.12;
    if (this.sleep > 0) { // hit in its sleep: it wakes, or dies where it lies
      if (this.hp <= 0) { this.alive = false; this.diedAsleep = true; this.sleep = 0; this.wakeT = 0; this.impacted = false; this.slideV = 0; if (dir) this.knock.addScaledVector(dir, 1.2 * this.T.knock).setY(0); return true; }
      this.wake(true); this.flashT = 0.09; return false;
    }
    this.wound(n, head, cy);
    if (dir) this.knock.addScaledVector(dir, 2.2 * this.T.knock).setY(0);
    this.react(n, dir, head);
    if (this.hp <= 0) {
      this.alive = false; this.deathT = 0;
      if (dir) this.face = Math.atan2(-dir.x, -dir.z);
      if (this.T.explode && !this.exploded) this.boomT = 0.12; // a shot bloater bursts a moment later
      this.dieStyle(dir, head);
      return true;
    }
    return false;
  }
  // gore (looks, plus a crawler is slower): a heavy hit to the legs can leave a walker or runner crawling, a heavy hit
  // to the body can tear an arm off, and so can a big killing blow. Never the boss or a brute.
  wound(n, head, cy) {
    const T = this.T; if (T.boss || T.doorDmg || T.quad || this.rise > 0) return;
    const big = n / this.maxHp;
    if (this.hp > 0) {
      if (cy >= 0 && cy < 0.9 && !this.crawl && (this.type === 'walker' || this.type === 'runner') && big >= 0.3 && Math.random() < 0.6) { this.crawl = true; this.chargeT = 0; }
      else if (cy >= 0.9 && !head && big >= 0.35 && Math.random() < 0.35) this.loseArm();
    } else if (!head && big >= 0.6 && Math.random() < 0.35) this.loseArm();
  }
  loseArm() {
    if (this.armLost === 'LR') return;
    const side = this.armLost ? (this.armLost === 'L' ? 'R' : 'L') : Math.random() < 0.5 ? 'L' : 'R';
    this.armLost = (this.armLost || '') + side;
    (side === 'L' ? this.rig.armL : this.rig.armR).scale.setScalar(1e-4); // the arm's bones fold to nothing at the shoulder
    if (FX) { const p = this.part(1.41, _v), fx = Math.cos(this.face) * (side === 'L' ? 1 : -1) * 0.25 * this.size, fz = -Math.sin(this.face) * (side === 'L' ? 1 : -1) * 0.25 * this.size; p.x += fx; p.z += fz;
      FX.burst(p, 12, FX.blood === false ? 0x6b5a3e : 0x6a1010, { speed: 3, up: 1, life: 0.6, size: 0.08, grav: 9 }); FX.burst(p, 3, 0x3a3428, { speed: 2.2, up: 2, life: 0.9, size: 0.14, grav: 12 }); }
  }
  // a hit: the body flinches away from it (springs), a big one staggers, the skin flashes
  react(n, dir, head) {
    const T = this.T, k = Math.min(1.2, Math.max(0.25, (n / this.maxHp) * 3)) * (T.boss ? 0.3 : T.doorDmg ? 0.55 : 1);
    let fwd = 1, side = 0;
    if (dir) { const fx = Math.sin(this.face), fz = Math.cos(this.face); fwd = -(dir.x * fx + dir.z * fz); side = dir.x * fz - dir.z * fx; }
    this.fl.vx -= 7 * k * fwd; this.fl.vz += 6 * k * side;
    if (head) this.fl.vh -= 12 * k;
    this.flashT = 0.09; this.flashHead = head;
    if (n >= this.maxHp * 0.3 && !T.boss && this.hp > 0) { this.stagT = 0.55; this.stagS = side >= 0 ? 1 : -1; }
  }
  // how it falls: away from the shot, on its face when it was running, big ones drop to their knees first
  dieStyle(dir, head) {
    const T = this.T, sp = Math.hypot(this.vel.x, this.vel.z);
    this.dstyle = T.quad ? 'side' : T.boss || T.doorDmg ? 'knees' : T.gait === 'run' && sp > 2 ? 'fwd' : head ? 'back' : ['back', 'back', 'fwd', 'side'][Math.floor(Math.random() * 4)];
    this.dside = Math.random() < 0.5 ? -1 : 1; this.impacted = false;
    this.slideV = T.gait === 'run' ? Math.min(3, sp * 0.6) : 0;
    if (FX && !dir && !this.T.explode) FX.hit(this.center(_v), null, { kill: true, kind: this.type }); // blasts and turrets
  }
  // houses (optional): walls, doors and the way through them. onDoor(house, broke, kind) reports door events.
  // ev (optional): { spit(z, from, target), explode(z), roar(z) }
  update(dt, player, others, ground, onAttack, houses = null, onDoor = null, ev = null) {
    const R = this.rig, T = this.T;
    time += dt / Math.max(1, others.length);
    if (!this.alive) { // fall back, then the game turns it into smoke
      this.deathT += dt;
      if (this.boomT >= 0) { this.boomT -= dt; if (this.boomT < 0) { this.exploded = true; ev && ev.explode && ev.explode(this); this.dead = true; return; } }
      this.animateDeath(dt, ground);
      if (this.deathT > 0.55 && this.boomT < 0) this.dead = true;
      return;
    }
    if (this.sleep > 0) { // asleep on the floor, or getting up
      const dx = player.pos.x - this.pos.x, dz = player.pos.z - this.pos.z, d = Math.hypot(dx, dz);
      if (this.wakeT > 0) {
        this.wakeT = Math.max(0, this.wakeT - dt); this.deathT = this.wakeT / WAKE;
        let da = Math.atan2(dx, dz) - this.face; da = Math.atan2(Math.sin(da), Math.cos(da)); this.face += da * Math.min(1, dt * 3);
        this.animateDeath(0);
        if (this.wakeT === 0) { this.sleep = 0; this.deathT = 0; R.body.position.set(0, 0, 0); R.body.rotation.set(0, 0, 0); this.ax = NaN; }
        return;
      }
      // the player close by, or in plain sight a little further off
      if (player.hp > 0 && (d < SLEEP.near || (d < SLEEP.see && !(houses && houses.segBlocked(this.pos, player.pos))))) this.wake();
      R.root.position.copy(this.pos);
      return;
    }
    if (this.rise > 0) { // climb out of the ground
      this.rise = Math.max(0, this.rise - dt * (T.gait === 'run' ? 1.8 : 1.2));
      R.root.position.set(this.pos.x, this.pos.y - this.rise * 1.9 * this.size, this.pos.z);
      if (T.quad) { // a dog scrabbles up out of the dirt, front paws first
        R.armL.rotation.x = -1.1 + Math.sin(this.rise * 40) * 0.5; R.armR.rotation.x = -1.1 - Math.sin(this.rise * 40) * 0.5; R.spine.rotation.x = -0.6 * this.rise; R.jaw.rotation.x = 0.4;
        R.root.rotation.y = this.face = Math.atan2(player.pos.x - this.pos.x, player.pos.z - this.pos.z);
        return;
      }
      R.armL.rotation.set(-Math.PI * (0.5 + this.rise * 0.45) + Math.sin(this.rise * 40) * 0.2, 0, -0.2); R.armR.rotation.set(-Math.PI * (0.5 + this.rise * 0.45) - Math.sin(this.rise * 40) * 0.2, 0, 0.2);
      R.elbowL.rotation.x = R.elbowR.rotation.x = -0.5 - Math.sin(this.rise * 30) * 0.3; // clawing out of the dirt
      R.spine.rotation.x = 0.6 * this.rise; R.body.rotation.z = Math.sin(this.rise * 33) * 0.06 * this.rise; R.jaw.rotation.x = 0.5;
      R.root.rotation.y = this.face = Math.atan2(player.pos.x - this.pos.x, player.pos.z - this.pos.z);
      return;
    }
    const dx = player.pos.x - this.pos.x, dz = player.pos.z - this.pos.z, dist = Math.hypot(dx, dz);
    const living = player.hp > 0 && !(this.flee > 0); // a hound that runs leaves the player be
    if (this.flee > 0) { this.flee -= dt; if (this.flee <= 0 || dist > 45) { this.alive = false; this.dead = true; this.vanish = true; return; } }
    // walls in the way: walk to the door of the house, through it, or stand at a closed one
    const nav = houses && living ? houses.nav(this.pos, player.pos) : null;
    const atDoor = nav && nav.door;
    const direct = !nav || (nav.x === player.pos.x && nav.z === player.pos.z);
    const clear = direct && !(houses && houses.segBlocked(this.pos, player.pos));
    let gx = nav ? nav.x - this.pos.x : dx, gz = nav ? nav.z - this.pos.z : dz;
    const zr = Math.min(0.5, 0.33 * this.size);
    // trunks, rocks, vehicles or water between it and where it is going: follow the flow field round them
    // (in the open, with a clear view, it walks straight at its goal exactly as before)
    const NV = ground.nav;
    if (NV && living && !atDoor) {
      this.losT = (this.losT || 0) - dt;
      if (this.losT <= 0) {
        this.losT = 0.3 + Math.random() * 0.15;
        const tx = this.pos.x + gx, tz = this.pos.z + gz;
        _tg.x = tx; _tg.z = tz;
        // close by, it walks straight at its goal, unless a wall stands between (the player just inside a building):
        // then it goes round by the doorway instead of pressing against the wall
        const far = Math.hypot(gx, gz) > 2.5 || !!(houses && houses.segBlocked(this.pos, _tg));
        this.viaField = far && Math.hypot(tx - NV.gx, tz - NV.gz) < 4 && wayBlocked(ground, this.pos, _tg, zr, T.climb ? CLIMB_TOP : 0);
      }
      if (this.viaField) { const f = NV.dir(this.pos.x, this.pos.z, _fl); if (f) { const L = Math.hypot(gx, gz); gx = f.x * L; gz = f.z * L; } }
    }
    // the boss is too big for a cabin: once the door is open it stands outside it and slams
    let hold = false;
    if (T.boss && houses && living) { const H = houses.houseOf(player.pos.x, player.pos.z); if (H && H.passable()) { const o = H.doorPoint('out', 1.6); gx = o.x - this.pos.x; gz = o.z - this.pos.z; hold = Math.hypot(gx, gz) < 0.8; } }
    this.flanking = false;
    if (this.flee > 0) { gx = -dx; gz = -dz; this.flanking = true; } // running away from the player
    else if (T.pack && living && clear && !atDoor && dist > T.pack.close && dist < T.pack.far) {
      const a = Math.atan2(this.pos.x - player.pos.x, this.pos.z - player.pos.z) + this.flank; // the bearing from the player, turned to its side
      gx = player.pos.x + Math.sin(a) * T.pack.ring - this.pos.x; gz = player.pos.z + Math.cos(a) * T.pack.ring - this.pos.z; this.flanking = true;
    }
    const gd = Math.hypot(gx, gz);
    let want = 0, sx = 0, sz = 0;
    if ((living || this.flee > 0) && !atDoor && !hold && (!direct ? gd > 0.05 : dist > T.reach * 0.8)) {
      want = T.speed * this.speedMul * ZOMBIE_MODS.speed * (this.crawl ? 0.42 : 1);
      sx = gx / gd; sz = gz / gd;
      if (T.quad && direct && !this.flanking) want *= Math.min(1, Math.max(0.15, (dist - T.reach * 0.7) / 1.6)); // a dog checks its rush as it reaches you
      if (this.flee > 0) want *= 1.2;
      if (this.rallyT > 0) want *= 1.3; // its alpha howled
      if (this.detourT > 0) { const c = Math.cos(1.3 * this.detour), s = Math.sin(1.3 * this.detour), tx = sx * c - sz * s; sz = sx * s + sz * c; sx = tx; }
    }
    this.rallyT = Math.max(0, this.rallyT - dt);
    if (T.call && living) { // the alpha howls now and then, and its pack comes on faster
      this.callT -= dt;
      if (this.callAnim > 0) { this.callAnim -= dt; want = 0; }
      else if (this.callT <= 0 && clear && dist < 28) { this.callT = T.call.cool; this.callAnim = T.call.time; want = 0; ev && ev.rally && ev.rally(this); }
    }
    if (T.scream && living) { // the screamer stands off and screams when it sees you; the scream lands part way through
      const S = T.scream; this.screamT -= dt;
      if (this.screamAnim > 0) { this.screamAnim -= dt; want = 0; if (!this.screamed && this.screamAnim < S.time * 0.65) { this.screamed = true; ev && ev.scream && ev.scream(this); } }
      else if (this.screamT <= 0 && clear && dist < S.sight) { this.screamT = S.cool; this.screamAnim = S.time; this.screamed = false; want = 0; }
      else if (clear && dist < S.keep && dist > S.close) want = 0; // it stands and stares; close in and it fights
    }
    // brute: a charge in a straight line when the player is in the open at mid range
    if (T.howl) this.howlerAI(dt, dist, clear, living, ev, () => { want = 0; }, (m) => { want *= m; }, player, ground);
    else if (T.boss) this.bossAI(dt, dist, clear, living, ev, () => { want = 0; }, (m) => { want *= m; });
    if (T.charge && (!T.boss || this.phase === 3) && !this.crawl) {
      this.chargeCool -= dt;
      if (this.chargeT <= 0 && this.chargeCool <= 0 && clear && dist > T.charge.min && dist < T.charge.max) { this.chargeT = T.charge.time; this.chargeCool = T.charge.cool; ev && ev.roar && ev.roar(this); }
      if (this.chargeT > 0) { this.chargeT -= dt; if (want > 0) want *= T.charge.speed; }
    }
    // spitter: hold position at range with a clear line, back off when too close, spit
    if (T.ranged) {
      const G = T.ranged;
      this.spitT -= dt;
      if (clear && dist < G.max) {
        if (dist > G.min) want = 0;
        else if (dist > 2.2) { want = T.speed * 0.7; sx = -dx / dist; sz = -dz / dist; } // keep away
        if (this.spitT <= 0 && dist > 2.2) { this.spitT = G.rate * (0.85 + Math.random() * 0.3); this.spitAnim = 1; this.spitDone = false; }
      }
      if (this.spitAnim > 0) {
        this.spitAnim = Math.max(0, this.spitAnim - dt * 1.8); want *= 0.2;
        if (!this.spitDone && this.spitAnim < 0.45) { this.spitDone = true; if (ev && ev.spit) ev.spit(this, this.part(1.62, new THREE.Vector3()), player); }
      }
    }
    // bloater: a fuse when it gets close (or reaches a closed door); then it bursts
    if (T.explode) {
      const E = T.explode;
      if (this.fuse < 0 && ((clear && dist < E.trigger) || atDoor)) this.fuse = 0;
      if (this.fuse >= 0) {
        this.fuse += dt; want *= 0.3;
        const k = this.fuse / E.fuse;
        R.root.scale.setScalar(this.baseSize * (1 + 0.12 * k + Math.sin(this.fuse * (10 + 30 * k)) * 0.04 * k));
        if (this.fuse >= E.fuse) { this.alive = false; this.hp = 0; this.exploded = true; this.dead = true; ev && ev.explode && ev.explode(this); return; }
      }
    }
    // keep a little space from other zombies
    for (let i = 0; i < others.length; i++) { // indexed: this runs n² times a frame
      const o = others[i]; if (o === this || !o.alive) continue;
      const ox = this.pos.x - o.pos.x, oz = this.pos.z - o.pos.z, d2 = ox * ox + oz * oz, r = T.radius + o.T.radius;
      if (d2 < r * r && d2 > 1e-6) { const d = Math.sqrt(d2), push = (r - d) / r; sx += (ox / d) * push * 1.5; sz += (oz / d) * push * 1.5; }
    }
    const sl = Math.hypot(sx, sz);
    if (sl > 1e-4) { sx /= sl; sz /= sl; }
    // step around deep water by trying turned directions
    let mvx = sx * want, mvz = sz * want;
    if (want > 0 && !ground.walkable(this.pos.x + sx * 1.5, this.pos.z + sz * 1.5)) {
      for (const a of [0.7, -0.7, 1.4, -1.4, 2.1, -2.1]) {
        const c = Math.cos(a), s = Math.sin(a), tx = sx * c - sz * s, tz = sx * s + sz * c;
        if (ground.walkable(this.pos.x + tx * 1.5, this.pos.z + tz * 1.5)) { mvx = tx * want; mvz = tz * want; break; }
      }
    }
    const wade = ground.wading(this.pos.x, this.pos.z) ? 0.6 : 1;
    const acc = T.gait === 'run' || this.chargeT > 0 ? 4 : 6;
    this.vel.x += (mvx * wade - this.vel.x) * Math.min(1, acc * dt);
    this.vel.z += (mvz * wade - this.vel.z) * Math.min(1, acc * dt);
    const nx = this.pos.x + (this.vel.x + this.knock.x) * dt, nz = this.pos.z + (this.vel.z + this.knock.z) * dt;
    const px = this.pos.x, pz = this.pos.z;
    if (ground.walkable(nx, nz)) { this.pos.x = nx; this.pos.z = nz; }
    let pressed = !!(houses && houses.collide(this.pos, zr, this.pos.y));
    if (ground.solids) { const ox = this.pos.x, oz = this.pos.z; if (ground.solids.resolve(this.pos, zr, T.climb ? CLIMB_TOP : 0)) { pressed = true; if (!ground.walkable(this.pos.x, this.pos.z)) { this.pos.x = ox; this.pos.z = oz; } } }
    if (pressed && want > 0) {
      // pressed against a wall and barely moving: slide round it for a moment
      const moved = Math.hypot(this.pos.x - px, this.pos.z - pz);
      this.stuckT = moved < want * dt * 0.35 ? (this.stuckT || 0) + dt : 0;
      if (this.stuckT > 0.3 && !(this.detourT > 0)) { this.detour = (dx * sz - dz * sx) > 0 ? 1 : -1; this.detourT = 1.2; this.stuckT = 0; this.chargeT = 0; }
    }
    if (this.detourT > 0) this.detourT -= dt;
    // lost: trying to walk but no further than 1.5 m in 8 s, far from the player (the game moves it somewhere better)
    if (want > 0) {
      if (!(Math.hypot(this.pos.x - this.ax, this.pos.z - this.az) < 1.5)) { this.ax = this.pos.x; this.az = this.pos.z; this.stillT = 0; } else this.stillT += dt;
    }
    this.lost = this.stillT > 8 && dist > 20;
    this.knock.multiplyScalar(Math.max(0, 1 - 8 * dt));
    this.pos.y = ground.height(this.pos.x, this.pos.z);
    if (T.climb && ground.solids) { // up and over: the body rises onto what it crosses and drops off the far side
      const top = ground.solids.lowUnder(this.pos.x, this.pos.z, zr);
      this.lift += ((top ? top + 0.05 : 0) - this.lift) * Math.min(1, (top ? 14 : 9) * dt);
      if (this.lift < 0.01) this.lift = 0;
      this.pos.y += this.lift;
    }
    if (this.leapH > 0) this.pos.y += this.leapH; // the Howler in the air
    // face the player (or the way it walks)
    const backing = T.ranged && want > 0 && sx * dx + sz * dz < 0;
    const target = atDoor ? Math.atan2(nav.door.doorCenter().x - this.pos.x, nav.door.doorCenter().z - this.pos.z) : want > 0 && (!direct || this.flanking) && !backing ? Math.atan2(sx, sz) : Math.atan2(dx, dz);
    let da = target - this.face; da = Math.atan2(Math.sin(da), Math.cos(da));
    this.face += da * Math.min(1, (this.chargeT > 0 ? 2 : 5) * dt);
    // attack
    this.atkT = Math.max(0, this.atkT - dt);
    const canBite = T.dmg > 0 && living && !(this.callAnim > 0) && !(this.screamAnim > 0) && dist < T.reach * (this.size / T.scale) && !(houses && houses.segBlocked(this.pos, player.pos)); // no biting through walls
    // at a closed door: push an unlocked one open, bash a locked one (bloaters just burst)
    if (atDoor && !T.explode) {
      const H = nav.door;
      if (!H.locked) { this.pushT = (this.pushT || 0) + dt; if (this.pushT > (T.doorDmg ? 0.5 : 1.2)) { H.open = true; this.pushT = 0; onDoor && onDoor(H, false, 'open'); } }
      else if (this.atkT === 0) { this.atkT = T.rate; this.swing = 1; this.hitDone = false; this.doorSwing = H; }
    } else this.pushT = 0;
    if (!atDoor && canBite && this.atkT === 0) { this.atkT = T.rate; this.swing = 1; this.hitDone = false; this.doorSwing = null; this.chargeT = 0; }
    if (this.swing > 0) {
      this.swing = Math.max(0, this.swing - dt * 2.6);
      if (!this.hitDone && this.swing < 0.55) {
        this.hitDone = true;
        if (this.doorSwing) { const broke = this.doorSwing.hitDoor(T.doorDmg || T.dmg); onDoor && onDoor(this.doorSwing, broke, 'hit'); }
        else if (dist < T.reach * (this.size / T.scale) + 0.35 && !(houses && houses.segBlocked(this.pos, player.pos))) onAttack(this, T.dmg);
      }
    }
    // far away the pose is worked out less often (the time adds up, so it moves at the same pace); never while it
    // attacks, flinches, staggers or is the boss, and never more than 70 ms at once (the flinch springs stay steady)
    const F = this.fl, busy = T.boss || this.swing > 0 || this.stagT > 0 || Math.abs(F.x) + Math.abs(F.z) + Math.abs(F.h) + Math.abs(F.vx) + Math.abs(F.vz) + Math.abs(F.vh) > 0.02;
    const every = busy || dist < ANIM_NEAR ? 1 : dist < ANIM_FAR ? 2 : 3;
    this.animAcc += dt; this.animN++;
    if (this.animN >= every || this.animAcc >= 0.07) { this.animate(this.animAcc, dist, atDoor, living); this.animAcc = 0; this.animN = 0; this.poses++; }
    R.root.position.copy(this.pos);
    R.root.rotation.y = this.face;
  }
  // the boss's phases, slams, rocks and calls (setStop / scale change how fast it walks this frame)
  bossAI(dt, dist, clear, living, ev, stop, scale) {
    const T = this.T, f = this.hp / this.maxHp, ph = f > 0.6 ? 1 : f > 0.3 ? 2 : 3;
    if (ph !== this.phase) { this.phase = ph; ev && ev.phase && ev.phase(this, ph); this.summonT = Math.min(this.summonT, 1); }
    if (ph === 3) scale(1.5);
    // ground slam: arms up for a moment (time to get away), then a shockwave around it (walls do not stop it)
    this.slamCool -= dt; this.slamAnim = Math.max(0, this.slamAnim - dt * 3);
    if (this.slamT > 0) { stop(); this.slamT -= dt; if (this.slamT <= 0) { this.slamAnim = 1; this.slamCool = T.slam.cool * (ph === 3 ? 0.6 : 1); ev && ev.slam && ev.slam(this); } return; }
    if (living && this.slamCool <= 0 && dist < T.slam.range && this.throwAnim === 0) { this.slamT = T.slam.windup; this.chargeT = 0; ev && ev.windup && ev.windup(this); return; }
    if (ph < 2) return;
    // rocks: torn from the ground and thrown at range
    this.rockT -= dt; this.throwAnim = Math.max(0, this.throwAnim - dt * 1.6);
    if (this.throwAnim > 0) { scale(0.2); if (!this.thrown && this.throwAnim < 0.45) { this.thrown = true; ev && ev.rock && ev.rock(this, this.part(1.9, new THREE.Vector3()), T.rock.dmg); } }
    else if (living && clear && this.rockT <= 0 && dist > T.rock.min && dist < T.rock.max) { this.rockT = T.rock.rate * (ph === 3 ? 0.7 : 1); this.throwAnim = 1; this.thrown = false; }
    // a roar that calls more dead out of the ground
    this.summonT -= dt;
    if (living && this.summonT <= 0) { this.summonT = T.summon.cool; ev && ev.summon && ev.summon(this, T.summon.n + (ph === 3 ? 2 : 0)); }
  }
  // the Howler: crouch (time to get out of the way), leap at where you stood, land with a shockwave; from phase 2 it
  // stops to howl and the pack comes. slamT is its crouch, slamCool the time to its next leap, summonT to its next howl.
  howlerAI(dt, dist, clear, living, ev, stop, scale, player, ground) {
    const T = this.T, P = T.pounce, f = this.hp / this.maxHp, ph = f > 0.6 ? 1 : f > 0.3 ? 2 : 3;
    if (ph !== this.phase) { this.phase = ph; ev && ev.phase && ev.phase(this, ph); this.summonT = Math.min(this.summonT, 1.5); }
    if (ph === 3) scale(1.35);
    this.slamAnim = Math.max(0, this.slamAnim - dt * 2.5);
    if (this.slamT > 0) { // crouched
      stop(); this.slamT -= dt;
      if (this.slamT <= 0) {
        const dx = player.pos.x - this.pos.x, dz = player.pos.z - this.pos.z, d = Math.hypot(dx, dz) || 1, tx = player.pos.x - (dx / d) * 1.2, tz = player.pos.z - (dz / d) * 1.2;
        if (ground.walkable(tx, tz)) { this.leapT = P.air; this.leapSX = this.pos.x; this.leapSZ = this.pos.z; this.leapTX = tx; this.leapTZ = tz; ev && ev.leap && ev.leap(this); }
        else this.slamCool = 1;
      }
      return;
    }
    if (this.leapT > 0) { // in the air: a straight line at where you stood, on an arc
      stop(); this.leapT = Math.max(0, this.leapT - dt);
      const k = 1 - this.leapT / P.air;
      this.pos.x = this.leapSX + (this.leapTX - this.leapSX) * k; this.pos.z = this.leapSZ + (this.leapTZ - this.leapSZ) * k;
      this.vel.set(0, 0, 0); this.leapH = 4 * k * (1 - k) * P.height;
      if (this.leapT === 0) { this.leapH = 0; this.slamAnim = 1; this.slamCool = P.cool * (ph === 3 ? 0.55 : 1) * (0.85 + Math.random() * 0.3); ev && ev.land && ev.land(this); }
      return;
    }
    this.leapH = 0;
    if (this.howlT > 0) { stop(); this.howlT -= dt; return; } // howling
    this.slamCool -= dt;
    if (living && clear && this.slamCool <= 0 && dist > P.min && dist < P.max) { this.slamT = P.windup * (ph === 3 ? 0.8 : 1); ev && ev.windup && ev.windup(this); return; }
    if (ph < 2) return;
    this.summonT -= dt;
    if (living && this.summonT <= 0) { this.summonT = T.call.cool * (ph === 3 ? 0.7 : 1); this.howlT = T.call.time; ev && ev.howl && ev.howl(this, T.call.n + (ph === 3 ? 2 : 0)); }
  }
  // a hound: a gallop (front and back pairs out of step), the body rocking at the hips, the head low; the bite is a
  // lunge with the jaws wide, then a snap
  animateQuad(dt, dist, living) {
    const R = this.rig, sp = Math.hypot(this.vel.x, this.vel.z);
    this.moveK += (Math.min(1, sp / 4) - this.moveK) * Math.min(1, dt * 8);
    const m = this.moveK, w = (this.walkT += dt * (3 + sp * 1.7));
    this.breath += dt * 3; const br = Math.sin(this.breath);
    const F = this.fl;
    F.vx += (-110 * F.x - 11 * F.vx) * dt; F.x += F.vx * dt; F.vz += (-110 * F.z - 11 * F.vz) * dt; F.z += F.vz * dt; F.vh += (-140 * F.h - 12 * F.vh) * dt; F.h += F.vh * dt;
    const atk = this.swing > 0, u = atk ? 1 - this.swing : 0;
    const wind = atk ? (u < 0.4 ? ease(u / 0.4) : 1 - ease((u - 0.4) / 0.6)) : 0, strike = atk && u >= 0.4 ? Math.sin(((u - 0.4) / 0.6) * Math.PI) : 0;
    // legs: front pair, then the back pair half a stride behind; each lower leg folds back as it swings forward
    const f1 = Math.sin(w), f2 = Math.sin(w + 0.35), b1 = Math.sin(w + Math.PI), b2 = Math.sin(w + Math.PI + 0.35);
    R.armL.rotation.set(-f1 * 0.75 * m - 0.05, 0, 0); R.armR.rotation.set(-f2 * 0.75 * m - 0.05, 0, 0);
    R.elbowL.rotation.x = 0.15 + Math.max(0, Math.cos(w)) * 1.1 * m; R.elbowR.rotation.x = 0.15 + Math.max(0, Math.cos(w + 0.35)) * 1.1 * m;
    R.legL.rotation.set(-0.35 - b1 * 0.6 * m, 0, 0); R.legR.rotation.set(-0.35 - b2 * 0.6 * m, 0, 0);
    R.kneeL.rotation.x = 0.6 + Math.max(0, -Math.cos(w + Math.PI)) * 0.7 * m; R.kneeR.rotation.x = 0.6 + Math.max(0, -Math.cos(w + Math.PI + 0.35)) * 0.7 * m;
    // body: bounding up and down, rocking, the lunge
    R.body.position.set(0, Math.abs(Math.sin(w)) * 0.045 * m + 0.008 * br * (1 - m), 0.32 * strike);
    R.body.rotation.set(0, 0, Math.sin(w * 0.5) * 0.04 * m + F.z * 0.5);
    R.spine.rotation.set(Math.sin(w) * 0.09 * m + 0.12 * wind - 0.08 * strike + F.x * 0.4 + 0.02 * br * (1 - m), 0, 0);
    // head low and ahead when it runs, raised and snarling close to the player
    const close = living && dist < 5;
    R.head.rotation.set((close ? 0.15 : -0.05) + Math.sin(w) * 0.12 * m - 0.35 * wind + 0.3 * strike + F.h, Math.sin(w * 0.3) * 0.08, R.tilt);
    R.jaw.rotation.x = atk ? 0.15 + 0.7 * wind + 0.2 * (1 - strike) * (u > 0.6 ? 0 : 1) : close ? 0.3 + Math.abs(Math.sin(time * 14 + this.id)) * 0.25 : 0.12 + m * 0.18;
    if (this.callAnim > 0) { const k = Math.min(1, (this.T.call.time - this.callAnim) * 5) * Math.min(1, this.callAnim * 5); R.spine.rotation.x = -0.3 * k; R.head.rotation.x = -0.95 * k; R.jaw.rotation.x = 0.85 * k; R.armL.rotation.x = R.armR.rotation.x = -0.25 * k; } // the howl: head thrown back
    this.hitT = Math.max(0, this.hitT - dt);
    this.updateFlash(dt);
  }
  animate(dt, dist, atDoor, living) {
    const R = this.rig, T = this.T;
    if (T.quad) { this.animateQuad(dt, dist, living); return; }
    const sp = Math.hypot(this.vel.x, this.vel.z), charging = this.chargeT > 0;
    const st = T.boss ? 'boss' : T.doorDmg ? 'brute' : T.gait === 'run' ? 'run' : T.ranged ? 'spitter' : T.explode ? 'bloater' : 'walker';
    const G = GAIT[st], run = st === 'run' || charging;
    this.moveK += (Math.min(1, sp / (run ? 2.5 : G.full)) - this.moveK) * Math.min(1, dt * 8);
    const m = this.moveK;
    this.walkT += dt * (run ? 3 + sp * 1.5 : G.base + sp * G.rate);
    const ph = Math.sin(this.walkT), pc = Math.cos(this.walkT);
    this.breath += dt * G.breath; const br = Math.sin(this.breath), still = 1 - m;
    // flinch springs (looks only)
    const F = this.fl;
    F.vx += (-110 * F.x - 11 * F.vx) * dt; F.x += F.vx * dt;
    F.vz += (-110 * F.z - 11 * F.vz) * dt; F.z += F.vz * dt;
    F.vh += (-140 * F.h - 12 * F.vh) * dt; F.h += F.vh * dt;
    this.stagT = Math.max(0, this.stagT - dt);
    const stg = this.stagT > 0 ? Math.sin((1 - this.stagT / 0.55) * Math.PI) : 0;
    // attack: wind up (arms back, body rears), then the strike lands (this.swing 1 -> 0; the hit is at 0.55)
    const atk = this.swing > 0, u = atk ? 1 - this.swing : 0;
    this.atkK += ((atk ? 1 : 0) - this.atkK) * Math.min(1, dt * 14);
    const wind = atk ? (u < 0.45 ? ease(u / 0.45) : 1 - ease((u - 0.45) / 0.55)) : 0, strike = atk && u >= 0.45 ? Math.sin(((u - 0.45) / 0.55) * Math.PI) : 0;
    // legs: stride, knee bend in the swing, crouch; the walker drags its bad leg
    const limpL = R.limp === 'L', limp = st === 'walker';
    const aL = (run ? 0.95 : G.stride) * (limp && limpL ? 0.5 : 1), aR = (run ? 0.95 : G.stride) * (limp && !limpL ? 0.5 : 1);
    const kA = run ? 1.35 : G.knee, crouch = G.crouch + (charging ? 0.15 : 0) + (st === 'brute' || st === 'boss' ? 0.04 * br * still : 0);
    let tL = ph * m * aL - crouch * 0.5, tR = -ph * m * aR - crouch * 0.5;
    let kL = m * kA * Math.max(0, -pc) * (limp && limpL ? 0.3 : 1) + crouch, kR = m * kA * Math.max(0, pc) * (limp && !limpL ? 0.3 : 1) + crouch;
    if (stg) { tR += 0.55 * stg * this.stagS; kR += 0.5 * stg; tL -= 0.25 * stg; } // stumbling back a step
    R.legL.rotation.set(tL, 0, st === 'bloater' ? 0.08 : 0); R.legR.rotation.set(tR, 0, st === 'bloater' ? -0.08 : 0);
    R.kneeL.rotation.x = kL; R.kneeR.rotation.x = kR;
    R.body.position.y = Math.max(reach(tL, kL), reach(tR, kR)) - LEG.hip; // the lower foot stays on the ground
    // footfalls: heavy ones raise dust
    if (Math.sign(ph) !== this.stepSign) {
      this.stepSign = Math.sign(ph) || 1;
      if (FX && m > 0.3 && (st === 'brute' || st === 'boss' || charging)) {
        const fx = Math.sin(this.face), fz = Math.cos(this.face), side = (this.stepSign > 0 ? -1 : 1) * 0.12 * this.size;
        _v.set(this.pos.x + fz * side, this.pos.y + 0.05, this.pos.z - fx * side);
        FX.burst(_v, st === 'boss' ? 6 : 3, 0x8a7a5a, { speed: 1.4, up: 0.6, life: 0.5, size: st === 'boss' ? 0.22 : 0.13, grow: 1.2, grav: 1 });
      }
    }
    // body: sway, shoulder twist, hunch, breathing, flinch, the attack's rear and lunge
    R.body.rotation.set(0, 0, Math.sin(this.walkT) * G.sway * (0.4 + m) + (limp ? (limpL ? 0.05 : -0.05) : 0) + 0.12 * stg * this.stagS);
    let lean = run ? (charging && st !== 'run' ? 0.6 : 0.45 * m + G.lean) : G.lean; // a runner leans in even standing, ready to go
    if (st === 'brute' && charging) lean = 0.6;
    const pushing = living && (this.pushT > 0 || (this.stuckT || 0) > 0.05);
    lean += 0.03 * br * still - (st === 'brute' || st === 'boss' ? 0.25 : 0.2) * wind + (st === 'brute' || st === 'boss' ? 0.35 : 0.25) * strike - 0.3 * stg + F.x + (pushing ? 0.08 : 0);
    R.spine.rotation.set(lean, ph * m * G.twist, F.z);
    // arms
    const near = (living && dist < 6) || atDoor;
    let sL = -0.25, sR = -0.25, eL = -0.2, eR = -0.2, zL = -0.1, zR = 0.1;
    if (st === 'run') {
      if (living && dist < 4) { sL = -1.4 + Math.sin(this.walkT * 2) * 0.1; sR = -1.5 - Math.sin(this.walkT * 2) * 0.1; eL = eR = -0.25; } // grabbing
      else { const rdy = 1 - m; sL = -ph * m * 1.0 - 0.25 - 0.55 * rdy; sR = ph * m * 1.0 - 0.25 - 0.45 * rdy; eL = eR = -1.45 * m - 0.3 - 0.6 * rdy; zL = -0.15 * m + 0.2 * rdy; zR = 0.15 * m - 0.2 * rdy; } // pumping, or claws up and ready
    } else if (st === 'brute' || st === 'boss') {
      if (charging) { sL = sR = 0.45; eL = eR = -0.4; zL = -0.35; zR = 0.35; } // arms back, head down, charging
      else if (near && st === 'brute') { sL = -1.92 + Math.sin(this.walkT * 0.5) * 0.1; sR = -2 - Math.sin(this.walkT * 0.5) * 0.1; eL = eR = -0.6; } // fists up
      else { sL = -ph * m * 0.4 - 0.3; sR = ph * m * 0.4 - 0.3; eL = eR = -0.45 - 0.05 * br; zL = 0.2 + 0.03 * br; zR = -0.2 - 0.03 * br; } // heavy arms swinging wide, forward
    } else if (st === 'spitter') { sL = -0.55 + ph * m * 0.15; sR = -0.55 - ph * m * 0.15; eL = eR = -1.6; zL = -0.15; zR = 0.15; } // hands clutched to the chest
    else if (st === 'bloater') {
      sL = -0.35 + ph * m * 0.12; sR = -0.35 - ph * m * 0.12; eL = eR = -0.6; zL = 0.42; zR = -0.42; // out round the belly
      if (this.fuse >= 0) { const w = Math.sin(this.fuse * 22); sL = -2.2 + w * 0.4; sR = -2.2 - w * 0.4; zL = -0.7; zR = 0.7; } // flailing as it swells
    } else { // walker: one arm reaches, the other hangs; both come up close
      const rch = -Math.PI / 2 + 0.15 + Math.sin(this.walkT * 0.5) * 0.12, hang = -0.35 + Math.sin(this.walkT) * 0.2 * m;
      const claw = -0.25 + 0.18 * Math.sin(this.walkT * 0.9 + this.id);
      const loose = -0.1 + Math.sin(this.walkT) * 0.28 * m, bent = 0.32 + Math.sin(this.walkT + 1) * 0.12 * m; // a broken arm swings loose, bent the wrong way
      if (R.broken === 'L') { sL = loose; eL = bent; zL = 0.12; } else if (R.reach === 'L' || near) { sL = rch; eL = claw; } else { sL = hang; eL = -0.2 - 0.1 * m; }
      if (R.broken === 'R') { sR = loose; eR = bent; zR = -0.12; } else if (R.reach === 'R' || near) { sR = rch - 0.08; eR = -0.25 + 0.18 * Math.sin(this.walkT * 0.9 + this.id + 2); } else { sR = hang; eR = -0.2 - 0.1 * m; }
    }
    if (pushing) { const w = Math.sin(time * 9 + this.id) * 0.2; sL = -1.45 + w; sR = -1.45 - w; eL = eR = -0.75; zL = -0.15; zR = 0.15; } // shoving at a wall or a door
    if (this.atkK > 0.01) { // the swing: overhead fists for the big ones, a two-handed slash and bite for the rest
      const big = st === 'brute' || st === 'boss', a = this.atkK;
      const s = big ? -1.9 - 1.0 * wind + 1.6 * strike : -1.5 - 0.9 * wind + 1.2 * strike, e = big ? -0.8 * wind - 0.2 : -0.9 * wind - 0.15;
      sL += (s - sL) * a; sR += (s - 0.1 - sR) * a; eL += (e - eL) * a; eR += (e - eR) * a; zL += (-0.25 - zL) * a; zR += (0.25 - zR) * a;
    }
    if (stg) { sL -= 0.9 * stg; sR -= 0.7 * stg; zL -= 0.4 * stg; zR += 0.4 * stg; } // arms thrown out for balance
    R.armL.rotation.set(sL, 0, zL); R.armR.rotation.set(sR, 0, zR);
    R.elbowL.rotation.x = eL; R.elbowR.rotation.x = eR;
    if (T.howl) {
      if (this.slamT > 0) { const k = Math.min(1, (1 - this.slamT / T.pounce.windup) * 2.5); R.spine.rotation.x = 0.7 * k; R.armL.rotation.set(0.9 * k, 0, -0.5 * k); R.armR.rotation.set(0.9 * k, 0, 0.5 * k); R.kneeL.rotation.x = R.kneeR.rotation.x = 1.0 * k; R.legL.rotation.x = R.legR.rotation.x = -0.6 * k; }
      else if (this.leapT > 0) { const k = 1 - this.leapT / T.pounce.air; R.spine.rotation.x = 0.4; R.armL.rotation.set(-2.4 + k * 0.8, 0, -0.3); R.armR.rotation.set(-2.4 + k * 0.8, 0, 0.3); R.legL.rotation.x = -1.1; R.legR.rotation.x = -0.4; R.kneeL.rotation.x = 1.6; R.kneeR.rotation.x = 1.2; R.jaw.rotation.x = 0.6; }
      else if (this.howlT > 0) { const k = Math.min(1, (T.call.time - this.howlT) * 4); R.spine.rotation.x = -0.45 * k; R.head.rotation.x = -0.7 * k; R.jaw.rotation.x = 0.85 * k; R.armL.rotation.set(-0.3, 0, -1.2 * k); R.armR.rotation.set(-0.3, 0, 1.2 * k); }
      else if (this.slamAnim > 0) { R.spine.rotation.x = 0.6 * this.slamAnim; R.kneeL.rotation.x = R.kneeR.rotation.x = 0.8 * this.slamAnim; R.armL.rotation.set(-0.6 * this.slamAnim, 0, -0.6); R.armR.rotation.set(-0.6 * this.slamAnim, 0, 0.6); }
      this.bossLook(dt);
    } else if (T.boss) {
      if (this.slamT > 0) { const k = 1 - this.slamT / T.slam.windup; R.armL.rotation.set(-2.9 * Math.min(1, k * 3), 0, -0.3); R.armR.rotation.set(-2.9 * Math.min(1, k * 3), 0, 0.3); R.elbowL.rotation.x = R.elbowR.rotation.x = -0.3; R.spine.rotation.x = -0.3; }
      else if (this.slamAnim > 0) { R.armL.rotation.set(-0.9 * this.slamAnim, 0, -0.2); R.armR.rotation.set(-0.9 * this.slamAnim, 0, 0.2); R.spine.rotation.x = 0.8 * this.slamAnim; }
      if (this.throwAnim > 0) { R.armR.rotation.set(this.throwAnim > 0.45 ? -3 + (1 - this.throwAnim) * 0.5 : -1.2 - this.throwAnim * 3, 0, 0.2); R.elbowR.rotation.x = this.throwAnim > 0.45 ? -1.2 : -0.2; }
      this.bossLook(dt);
    }
    // spitter: rears back, then lunges the head forward; its sacs blink hot before it spits
    const sa = this.spitAnim > 0 ? (this.spitAnim > 0.45 ? -(1 - this.spitAnim) * 1.4 : this.spitAnim * 1.6) : 0;
    if (sa) { R.spine.rotation.x = 0.2 - sa * 0.5; R.armL.rotation.set(0.35, 0, -0.5); R.armR.rotation.set(0.35, 0, 0.5); R.elbowL.rotation.x = R.elbowR.rotation.x = -0.6; }
    if (T.ranged) {
      const soon = living && this.spitT < 0.7 && dist > 2.2 && dist < T.ranged.max;
      this.setGlow(this.spitAnim > 0.45 || (soon && Math.sin(time * 40 + this.id) > 0) ? 2 : 0);
      if (this.spitAnim > 0.45 && FX) { this.fxT -= dt; if (this.fxT <= 0) { this.fxT = 0.06; FX.burst(this.headPoint(_v), 1, 0x9cff3a, { speed: 0.6, up: 0.2, life: 0.4, size: 0.05, grav: 6 }); } } // dripping
      if (this.spitDone && !this.spat) { this.spat = true; if (FX) { const fx = Math.sin(this.face), fz = Math.cos(this.face); FX.burst(this.headPoint(_v), 8, 0x9cff3a, { speed: 3, life: 0.3, size: 0.06, grav: 4, dir: _w.set(fx, 0.3, fz) }); } }
      if (!this.spitDone) this.spat = false;
    }
    // bloater: sores flicker when it is close, blink hot on the fuse; it hisses sparks
    if (T.explode) {
      const close = living && dist < T.explode.trigger * 2.2;
      this.setGlow(this.fuse >= 0 ? (Math.sin(this.fuse * (12 + 30 * this.fuse)) > 0 ? 1 : 0) : close && Math.sin(time * 8 + this.id) > 0.6 ? 1 : 0);
      if (this.fuse >= 0 && FX) { this.fxT -= dt; if (this.fxT <= 0) { this.fxT = 0.05; FX.burst(this.center(_v), 2, 0xffe04a, { speed: 2.5, up: 1.5, life: 0.35, size: 0.05, grav: 3 }); } }
      const jig = Math.abs(Math.sin(this.walkT)) * m; // the swollen body breathes, and wobbles out at every step
      R.torso.scale.set(1 + 0.03 * br + 0.045 * jig, 1, 1 + 0.03 * br + 0.06 * jig);
    }
    // head: sway and twitch, a flinch, looks up while hunched over a run
    this.twitchT -= dt;
    if (this.twitchT <= 0) { this.twitchT = 1.5 + Math.random() * 4; this.twitch = (Math.random() - 0.5) * 1.2; }
    this.twitch *= Math.max(0, 1 - 6 * dt);
    const lookUp = run && st === 'run' ? -0.35 * m : charging ? 0.25 : 0;
    R.head.rotation.set(-0.15 - 0.8 * Math.max(0, R.spine.rotation.x - 0.25) + Math.sin(this.walkT * 0.31) * 0.08 - sa * 0.6 + lookUp + F.h + 0.04 * br * still, Math.sin(this.walkT * 0.23) * 0.2 + this.twitch * 0.5, R.tilt + this.twitch);
    const close = living && dist < 6;
    R.jaw.rotation.x = this.spitAnim > 0 ? 0.75 : charging ? 0.75 : strike > 0.2 ? 0.7 : 0.25 + Math.abs(Math.sin(time * (close ? 9 : 2.5) + this.id)) * (close ? 0.35 : 0.15);
    if (this.screamAnim > 0) { // the scream: head thrown back, jaw dropped wide, arms flung out and shaking
      const S = T.scream, k = Math.min(1, (S.time - this.screamAnim) * 5) * Math.min(1, this.screamAnim * 4), sh = Math.sin(time * 40) * 0.06 * k;
      R.spine.rotation.x = -0.35 * k; R.head.rotation.x = -0.8 * k + sh; R.jaw.rotation.x = 1.1 * k;
      R.armL.rotation.set(-0.5 * k, 0, -1.1 * k + sh); R.armR.rotation.set(-0.5 * k, 0, 1.1 * k - sh); R.elbowL.rotation.x = R.elbowR.rotation.x = -0.5 * k;
    }
    // a crawler drags itself along on its arms, the legs trailing, looking up at you
    if (this.lift > 0.15) { // vaulting: knees tucked up, both hands reaching ahead for the far side
      const k = Math.min(1, this.lift / 1.2);
      R.legL.rotation.x = -1.3 * k; R.legR.rotation.x = -0.8 * k; R.kneeL.rotation.x = 1.7 * k; R.kneeR.rotation.x = 1.3 * k;
      R.armL.rotation.x = -1.9 * k; R.armR.rotation.x = -1.7 * k; R.elbowL.rotation.x = R.elbowR.rotation.x = -0.3 * k;
      R.spine.rotation.x = 0.5 * k;
    }
    if (this.crawl) {
      const cw = this.walkT * 0.9;
      R.body.position.set(0, 0.02, -0.5); R.body.rotation.set(1.25, 0, Math.sin(cw) * 0.06);
      R.spine.rotation.x = 0.1 + 0.25 * strike;
      R.legL.rotation.set(0.04 + Math.sin(cw) * 0.06, 0, 0.12); R.legR.rotation.set(0.08 - Math.sin(cw) * 0.06, 0, -0.1); R.kneeL.rotation.x = 0.12; R.kneeR.rotation.x = 0.2;
      R.armL.rotation.set(-2.35 + Math.sin(cw) * 0.55 * m - 0.4 * strike, 0, -0.25); R.armR.rotation.set(-2.35 - Math.sin(cw) * 0.55 * m - 0.4 * strike, 0, 0.25);
      R.elbowL.rotation.x = -0.25 - Math.max(0, Math.cos(cw)) * 0.7 * m; R.elbowR.rotation.x = -0.25 - Math.max(0, -Math.cos(cw)) * 0.7 * m;
      R.head.rotation.x = -1.0 + F.h;
    }
    this.hitT = Math.max(0, this.hitT - dt);
    this.updateFlash(dt);
  }
  // glow: 0 its own colour, 1 the bloater's fuse white, 2 the spitter's hot green
  setGlow(g) {
    if (g === this.glowState || !this.rig.hasGlow) return;
    this.glowState = g; this.rig.setSlot(3, g === 1 ? ZMAT.fuse : g === 2 ? ZMAT.spitHot : ZMAT.glow[this.type]);
  }
  updateFlash(dt) {
    this.flashT = Math.max(0, this.flashT - dt);
    const on = this.flashT > 0;
    if (on === this.flashing && !on) return;
    this.flashing = on;
    const R = this.rig;
    const S = R.skinMats || ZMAT; // a walker's flesh has its own flash materials
    R.setSlot(0, on ? S.flash : S.skin); R.setSlot(1, !on ? S.skin : this.flashHead ? S.flashHead : S.flash);
  }
  // the boss's glow follows its phase: purple, then a hot pink pulse, then red with embers rising off it
  bossLook(dt) {
    const ph = this.phase, c = ZMAT.glow[this.type].color, G = this.T.glow || BOSS_GLOW;
    _c.setHex(G[ph - 1]).multiplyScalar(ph === 1 ? 1 : 0.7 + 0.3 * Math.sin(this.walkT * (ph === 3 ? 7 : 3)));
    c.lerp(_c, Math.min(1, dt * 6));
    if (ph !== this.shownPhase) { this.shownPhase = ph; if (FX) { FX.shockwave(this.pos, 7, G[ph - 1], 0.6); FX.flashAt(this.center(_v), 10, G[ph - 1], 0.3); FX.burst(this.center(_v), 30, G[ph - 1], { speed: 6, life: 0.7, size: 0.14, up: 1.5 }); } }
    if (FX && ph > 1) { this.fxT -= dt; if (this.fxT <= 0) { this.fxT = ph === 3 ? 0.07 : 0.16; _v.set(this.pos.x + (Math.random() - 0.5) * 1.2 * this.size * 0.5, this.pos.y + (0.9 + Math.random() * 0.7) * this.size, this.pos.z + (Math.random() - 0.5) * 1.2 * this.size * 0.5); FX.burst(_v, 1, ph === 3 ? 0xff6a2a : 0xb06ad0, { speed: 0.6, up: 2, life: 0.9, size: ph === 3 ? 0.07 : 0.16, grow: ph === 3 ? 0 : 1.5, grav: -2.5 }); } }
  }
  // falling down: a recoil, the knees give, the body drops and hits the ground (or kneels first, for the big ones)
  animateDeath(dt, ground = null) {
    const R = this.rig, t = this.deathT, s = this.dstyle || 'back', big = !!(this.T.boss || this.T.doorDmg);
    if (this.T.quad) { // a dog goes over on its side, its legs kicking
      const fall = easeIn(t / 0.35), kick = t > 0.35 && t < 1.6 ? Math.sin(t * 30) * 0.3 * (1.6 - t) : 0;
      R.body.rotation.set(0, 0, 1.45 * fall * this.dside); R.body.position.set(0, 0.1 * fall, 0); R.spine.rotation.set(0.05, 0, 0);
      R.armL.rotation.x = -0.4 + kick; R.armR.rotation.x = -0.2 - kick; R.legL.rotation.x = 0.2 - kick; R.legR.rotation.x = 0.35 + kick;
      R.elbowL.rotation.x = R.elbowR.rotation.x = 0.35; R.kneeL.rotation.x = R.kneeR.rotation.x = 0.4;
      R.head.rotation.set(0.25 * fall, 0, 0.2 * this.dside); R.jaw.rotation.x = 0.45;
      if (t > 0.35 && !this.impacted) { this.impacted = true; if (FX) FX.burst(_v.set(this.pos.x, this.pos.y + 0.1, this.pos.z), 5, 0x8a7a5a, { speed: 1.6, up: 0.5, life: 0.5, size: 0.12, grow: 1.3, grav: 1 }); R.setSlot(2, DEAD_EYE); }
      this.flashT = 0; this.updateFlash(dt); R.root.position.copy(this.pos); R.root.rotation.y = this.face;
      return;
    }
    if (this.slideV > 0 && ground) { // a runner skids on with its momentum
      const fx = Math.sin(this.face), fz = Math.cos(this.face), d = this.slideV * dt;
      if (ground.walkable(this.pos.x - fx * d, this.pos.z - fz * d)) { this.pos.x -= fx * d; this.pos.z -= fz * d; this.pos.y = ground.height(this.pos.x, this.pos.z); }
      this.slideV = Math.max(0, this.slideV - dt * 5);
    }
    const lift = big ? 0.24 : this.T.explode ? 0.3 : 0.15;
    let bx = 0, bz = 0, y = 0, th = 0, kn = 0, sp = 0, sL = -0.3, sR = -0.3, zL = -0.3, zR = 0.3, el = -0.3, hit = 0.6;
    if (s === 'knees') {
      const kneel = ease(t / 0.45), fall = easeIn((t - 0.55) / 0.5);
      kn = 1.55 * kneel * (1 - 0.6 * fall); th = -0.1 * kneel; y = -LEG.shin * 0.92 * kneel * (1 - fall) + lift * fall;
      bx = 1.4 * fall; sp = 0.45 * kneel - 0.3 * fall; sL = sR = -0.2 - 1.4 * fall; zL = -0.5 * fall; zR = 0.5 * fall; hit = 1.05;
    } else {
      const buckle = ease(t / 0.18), fall = easeIn((t - 0.08) / 0.5);
      kn = 0.9 * buckle * (1 - fall * 0.7); th = (s === 'fwd' ? -0.5 : 0.25) * buckle * (1 - fall * 0.5);
      y = -0.22 * buckle * (1 - fall) + lift * fall;
      if (s === 'back') { bx = -1.5 * fall; sp = -0.45 * buckle * (1 - 0.6 * fall); sL = sR = -0.8 * buckle - 1.8 * fall; zL = -0.6; zR = 0.6; }
      else if (s === 'fwd') { bx = 1.48 * fall; sp = 0.35 * buckle; sL = -1.3 * fall; sR = -0.9 * fall; zL = -0.4; zR = 0.5; }
      else { bz = 1.45 * fall * this.dside; sp = 0.3 * buckle; sL = -0.5 - 0.8 * fall; sR = -0.3; zL = -0.9 * fall; zR = 0.4; }
    }
    const b = t > hit ? Math.exp(-(t - hit) * 9) * Math.sin((t - hit) * 28) * 0.07 : 0; // a bounce as it lands
    const tw = t > 1.2 && t < 1.9 ? Math.sin(t * 40) * 0.08 * (1.9 - t) : 0; // a last twitch
    R.body.rotation.set(bx + (s === 'side' ? 0 : b * Math.sign(bx || 1)), 0, bz + (s === 'side' ? b * this.dside : 0));
    R.body.position.y = y;
    R.spine.rotation.set(sp, 0, 0);
    R.legL.rotation.set(th, 0, 0.08); R.legR.rotation.set(th * 0.7, 0, -0.1); R.kneeL.rotation.x = kn; R.kneeR.rotation.x = kn * 0.8;
    R.armL.rotation.set(sL + tw, 0, zL); R.armR.rotation.set(sR, 0, zR); R.elbowL.rotation.x = el; R.elbowR.rotation.x = el - tw;
    R.head.rotation.set(s === 'back' ? -0.4 : 0.2, 0, 0.5 * this.dside); R.jaw.rotation.x = 0.6;
    if (t > hit && !this.impacted) { // it hits the ground: dust, the eyes go dark
      this.impacted = true;
      if (FX) FX.burst(_v.set(this.pos.x, this.pos.y + 0.1, this.pos.z), big ? 14 : 6, 0x8a7a5a, { speed: big ? 3 : 1.8, up: 0.5, life: 0.6, size: big ? 0.25 : 0.14, grow: 1.3, grav: 1 });
      R.setSlot(2, DEAD_EYE); if (R.hasGlow) R.setSlot(3, DEAD_EYE); this.glowState = -1;
    }
    this.flashT = 0; this.updateFlash(dt);
    R.root.position.copy(this.pos);
    R.root.rotation.y = this.face;
  }
  // world point at height cy (rig units) on the body's centre line; above the hip it follows the hunch
  // fw: metres ahead of the feet at rig scale (a hound's head); a hound is low and level, so cy is just a height
  part(cy, out, fw = 0) {
    const s = this.size, lean = this.rig.spine.rotation.x, fx = Math.sin(this.face), fz = Math.cos(this.face);
    if (this.sleep > 0 && this.wakeT === 0) return this.T.quad ? out.set(this.pos.x + fx * fw * s, this.pos.y + 0.28 * s, this.pos.z + fz * fw * s) : out.set(this.pos.x - fx * cy * 0.9 * s, this.pos.y + 0.25 * s, this.pos.z - fz * cy * 0.9 * s); // lying on its side (a dog) or its back
    if (this.T.quad) return out.set(this.pos.x + fx * fw * s, this.pos.y + cy * s, this.pos.z + fz * fw * s);
    if (this.crawl && this.alive) { const [f, u] = cy > 1.5 ? [0.97, 0.42] : cy >= 0.9 ? [0.62, 0.34] : [0, 0.15]; return out.set(this.pos.x + fx * f * s, this.pos.y + u * s, this.pos.z + fz * f * s); } // lying low
    let fwd = 0, up = cy;
    if (cy > SPINE_Y) { fwd = Math.sin(lean) * (cy - SPINE_Y); up = SPINE_Y + Math.cos(lean) * (cy - SPINE_Y); }
    return out.set(this.pos.x + fx * fwd * s, this.pos.y + this.rig.body.position.y + up * s, this.pos.z + fz * fwd * s);
  }
  center(out) { return this.T.quad ? this.part(0.62, out, 0.15) : this.part(1.2, out); }
  headPoint(out) { return this.T.quad ? this.part(0.7, out, 0.8) : this.part(1.69, out); }
  dispose() { if (!this.released) { this.released = true; releaseZombieRig(this.rig); } } // the rig goes back to the pool for the next zombie of this look
}

// The fallen: a zombie leaves the game's list at the same moment as always, and its body stays here to finish
// falling, lie a while and sink into the ground. Looks only; at most `max` lie around at once.
// Things knocked off a zombie (a firefighter's helmet): thrown from where it was, they bounce, lie a while and
// sink into the ground. At most MAX lie around at once; one mesh each, made when it is knocked off.
const _q = new THREE.Quaternion(), _e = new THREE.Euler(), _ax = new THREE.Vector3();
const CENTRED = new WeakMap(); // the helmet's shape, moved so it turns about its own middle
export const Drops = {
  list: [], MAX: 4, LIE: 8, SINK: 1,
  helmet(z, dir) {
    const scene = z.rig.root.parent, g0 = z.rig.helmetGeo; if (!scene || !g0) return null;
    let g = CENTRED.get(g0); if (!g) { g = g0.clone(); g.computeBoundingBox(); const c = g.boundingBox.getCenter(new THREE.Vector3()); g.translate(-c.x, -c.y, -c.z); g.computeBoundingBox(); CENTRED.set(g0, g); }
    const m = new THREE.Mesh(g, ZMAT.skin), s = z.size; m.scale.setScalar(s); m.castShadow = true;
    z.headPoint(m.position); m.position.y += 0.12 * s; m.rotation.set(0, z.face, 0); scene.add(m);
    const fx = dir ? dir.x : -Math.sin(z.face), fz = dir ? dir.z : -Math.cos(z.face), sp = 2.4 + Math.random() * 1.2;
    const D = { m, v: new THREE.Vector3(fx * sp + (Math.random() - 0.5), 3.6 + Math.random(), fz * sp + (Math.random() - 0.5)), w: new THREE.Vector3((Math.random() - 0.5) * 16, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 16), rest: false, t: 0, half: (g.boundingBox.max.y - g.boundingBox.min.y) * 0.5 * s };
    this.list.push(D); while (this.list.length > this.MAX) this.remove(0);
    return D;
  },
  remove(i) { const D = this.list[i]; if (D.m.parent) D.m.parent.remove(D.m); this.list.splice(i, 1); },
  update(dt, ground) {
    for (let i = this.list.length - 1; i >= 0; i--) {
      const D = this.list[i], p = D.m.position; D.t += dt;
      const gy = (ground ? ground.height(p.x, p.z) : 0) + D.half;
      if (!D.rest) {
        D.v.y -= 14 * dt; p.addScaledVector(D.v, dt);
        const wl = D.w.length(); if (wl > 1e-3) { _q.setFromAxisAngle(_ax.copy(D.w).divideScalar(wl), wl * dt); D.m.quaternion.premultiply(_q); }
        if (p.y < gy) { // a bounce loses most of it; then it lies there, on its side or upside down
          p.y = gy;
          if (Math.abs(D.v.y) < 1.2) { D.rest = true; D.m.quaternion.setFromEuler(_e.set(Math.random() < 0.5 ? Math.PI : Math.PI * 0.5, Math.random() * 6, 0)); D.restY = gy; }
          else { D.v.y = -D.v.y * 0.35; D.v.x *= 0.55; D.v.z *= 0.55; D.w.multiplyScalar(0.5); }
        }
      }
      const k = D.t - this.LIE; if (k > 0) { p.y = (D.rest ? D.restY : p.y) - k * 0.4; if (k > this.SINK) this.remove(i); }
    }
  },
  clear() { while (this.list.length) this.remove(0); },
};

export class Corpses {
  constructor(max = 10) { this.list = []; this.max = max; }
  add(z) {
    if (z.exploded) { z.dispose(); return; } // nothing left of a bloater
    this.list.push(z);
    while (this.list.length > this.max) this.remove(0);
  }
  remove(i) { const z = this.list[i]; if (FX) FX.smoke(z.center(_v), 0x5e584c); z.dispose(); this.list.splice(i, 1); }
  update(dt, ground) {
    for (let i = this.list.length - 1; i >= 0; i--) {
      const z = this.list[i];
      z.deathT += dt; z.animateDeath(dt, ground);
      const hold = z.T.boss ? 6 : 3, k = z.deathT - hold;
      if (k > 0) { z.rig.root.position.y = z.pos.y - k * 0.45 * z.size; if (k > 1.2) this.remove(i); }
    }
    Drops.update(dt, ground);
  }
  clear() { for (const z of this.list) z.dispose(); this.list = []; Drops.clear(); }
}

// Spawns zombies on dry land in a ring around the player, preferring spots out of view.
// a place for a new zombie: dry ground, clear of houses, solid things and other zombies, with a way to the
// player, preferably out of view. Tries, in order: the ring rmin..rmax round the player; a wider ring; the
// arena's spawn zones; the nearest free spot to points on the ring. tier says which one found it (for tests).
// null only if all of them fail; the wave then keeps that zombie in its queue and tries again (never lost).
export const SPAWN_GAP = 1.6, SPAWN_ROOM = 0.7;
// house: metres a spawn keeps from any building (the first zombie, seen rising, may come closer: AHEAD.house)
export function spawnOk(ground, x, z, houses = null, others = null, house = 4) {
  if (!ground.dry(x, z) || (houses && houses.near(x, z, house))) return false;
  if (ground.solids && ground.solids.blocked(x, z, SPAWN_ROOM)) return false;
  if (others) for (const o of others) if (o.alive && Math.abs(o.pos.x - x) < SPAWN_GAP && Math.abs(o.pos.z - z) < SPAWN_GAP && Math.hypot(o.pos.x - x, o.pos.z - z) < SPAWN_GAP) return false;
  const N = ground.nav; if (N && N.inside(x, z) && N.cost(x, z) < 0) return false; // cut off from the player (across water, boxed in)
  return true;
}
export function findSpawn(ground, player, camDir, rmin = 30, rmax = 58, houses = null, others = null, zones = null) {
  const px = player.pos.x, pz = player.pos.z;
  const inView = (x, z) => { _o.set(x - px, 0, z - pz).normalize(); return _o.x * camDir.x + _o.z * camDir.z > 0.35; };
  let fallback = null;
  const ring = (r0, r1, tries, tier) => {
    for (let k = 0; k < tries; k++) {
      const a = Math.random() * Math.PI * 2, r = r0 + Math.random() * (r1 - r0);
      const x = px + Math.sin(a) * r, z = pz + Math.cos(a) * r;
      if (!spawnOk(ground, x, z, houses, others)) continue;
      if (!inView(x, z)) return { x, z, tier };
      fallback = fallback || { x, z, tier };
    }
    return null;
  };
  const a = ring(rmin, rmax, 30, 1) || fallback || ring(rmin * 0.75, rmax * 1.3, 40, 2) || fallback;
  if (a) return a;
  if (zones && zones.length) { // the arena's spawn points, nearest to the ring first, out of view first
    const mid = (rmin + rmax) / 2;
    const list = zones.filter((p) => Math.hypot(p.x - px, p.z - pz) > rmin * 0.6 && spawnOk(ground, p.x, p.z, houses, others))
      .sort((p, q) => (inView(p.x, p.z) - inView(q.x, q.z)) || Math.abs(Math.hypot(p.x - px, p.z - pz) - mid) - Math.abs(Math.hypot(q.x - px, q.z - pz) - mid));
    if (list.length) return { x: list[0].x, z: list[0].z, tier: 3 };
  }
  if (ground.solids) for (let k = 0; k < 12; k++) { // last: search outwards from points on the ring
    const t = (k / 12) * Math.PI * 2, f = ground.solids.free(px + Math.sin(t) * rmin, pz + Math.cos(t) * rmin, SPAWN_ROOM, (x, z) => spawnOk(ground, x, z, houses, others), 16);
    if (f) return { x: f.x, z: f.z, tier: 4 };
  }
  return null;
}

// a spot in front of the player, in view, rmin-rmax metres off, where a zombie can stand and walk to the player (a new
// player's first zombie, FIRST_ZOMBIE in gameplay.js). Straight ahead first; later tries go out to the screen's edges
// (AHEAD.spread radians each side) and nearer (down to AHEAD.near x rmin), as a landing often faces a building; it may
// rise AHEAD.house metres from a wall (a landing in Pine Hollow has buildings across most of the view).
// see(x, z): nothing in the way between there and the player's eyes. null when there is no room; the caller looks again later.
export const AHEAD = { spread: 0.95, near: 0.65, house: 1.5 };
export function findAhead(ground, player, camDir, rmin, rmax, houses = null, others = null, see = null, tries = 60) {
  const px = player.pos.x, pz = player.pos.z, a0 = Math.atan2(camDir.x, camDir.z);
  for (let k = 0; k < tries; k++) {
    const w = k / tries, r0 = rmin * (1 - (1 - AHEAD.near) * w);
    const a = a0 + (Math.random() * 2 - 1) * (0.25 + (AHEAD.spread - 0.25) * w), r = r0 + Math.random() * (rmax - r0);
    const x = px + Math.sin(a) * r, z = pz + Math.cos(a) * r;
    if (spawnOk(ground, x, z, houses, others, AHEAD.house) && (!see || see(x, z))) return { x, z };
  }
  return null;
}

// Spitter acid: lobbed globs that splash into puddles which burn while you stand in them.
const ACID_MAT = new THREE.MeshBasicMaterial({ color: 0x9cff3a });
const PUDDLE_MAT = new THREE.MeshBasicMaterial({ color: 0x7ee02a, transparent: true, opacity: 0.7, depthWrite: false });
const HALO_MAT = new THREE.MeshBasicMaterial({ color: 0xb8ff5a, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending });
const GLOB = new THREE.IcosahedronGeometry(0.13, 0), HALO = new THREE.IcosahedronGeometry(0.24, 1), PUDDLE = new THREE.CircleGeometry(1.25, 10).rotateX(-Math.PI / 2);
const ROCK = new THREE.DodecahedronGeometry(0.38, 0), ROCK_MAT = new THREE.MeshLambertMaterial({ color: 0x6e6658, flatShading: true });
const GRAV = 9;
export class Acid {
  constructor(scene) { this.scene = scene; this.globs = []; this.puddles = []; this.free = { acid: [], rock: [], puddle: [] }; }
  // meshes are reused: a glob (with its glow), a rock, a puddle (each puddle fades on its own material)
  take(kind) {
    const f = this.free[kind].pop(); if (f) return f;
    if (kind === 'puddle') return new THREE.Mesh(PUDDLE, PUDDLE_MAT.clone());
    if (kind === 'rock') { const m = new THREE.Mesh(ROCK, ROCK_MAT); m.castShadow = true; return m; }
    const m = new THREE.Mesh(GLOB, ACID_MAT); m.add(new THREE.Mesh(HALO, HALO_MAT)); return m;
  }
  // aims where the player will be, with a little error
  // kind 'rock': the boss's thrown boulder (bigger, no puddle)
  launch(from, player, dmg = 12, kind = 'acid') {
    const rock = kind === 'rock';
    const lead = rock ? 0.7 : 0.5, tx = player.pos.x + player.vel.x * lead + (Math.random() - 0.5) * 1.2, tz = player.pos.z + player.vel.z * lead + (Math.random() - 0.5) * 1.2, ty = player.pos.y + 1.0;
    const dx = tx - from.x, dz = tz - from.z, d = Math.hypot(dx, dz), t = Math.min(rock ? 2 : 1.5, Math.max(0.45, d / (rock ? 17 : 13)));
    const m = this.take(rock ? 'rock' : 'acid'); m.position.copy(from); this.scene.add(m);
    this.globs.push({ m, p: from.clone(), v: new THREE.Vector3(dx / t, (ty - from.y + 0.5 * GRAV * t * t) / t, dz / t), dmg, life: 3, rock, trail: 0 });
  }
  // onHit(dmg, burn): a direct hit or standing in a puddle
  update(dt, player, ground, houses, fx, onHit) {
    for (let i = this.globs.length - 1; i >= 0; i--) {
      const g = this.globs[i];
      g.life -= dt;
      _o.copy(g.p);
      g.v.y -= GRAV * dt; g.p.addScaledVector(g.v, dt); g.m.position.copy(g.p); g.m.rotation.x += dt * 8;
      g.trail -= dt; if (fx && g.trail <= 0) { g.trail = g.rock ? 0.06 : 0.035; fx.burst(g.p, 1, g.rock ? 0x8a7a5a : 0x9cff3a, g.rock ? { speed: 0.3, life: 0.4, size: 0.14, grow: 1, grav: 0 } : { speed: 0.3, life: 0.35, size: 0.06, grav: 3 }); } // a trail
      let end = g.life <= 0, puddle = false;
      if (!end && player.hp > 0 && Math.hypot(g.p.x - player.pos.x, g.p.z - player.pos.z) < (g.rock ? 0.85 : 0.55) && g.p.y > player.pos.y && g.p.y < player.pos.y + 1.9) { onHit(g.dmg, false); end = true; }
      if (!end && houses) { _w.subVectors(g.p, _o); const len = _w.length(); if (len > 1e-6 && houses.rayHit(_o, _w.divideScalar(len), 0, len) > 0) end = true; }
      if (!end && g.p.y <= ground.height(g.p.x, g.p.z)) { end = true; puddle = !g.rock && ground.depth(g.p.x, g.p.z) <= 0; }
      if (end) {
        fx && (g.rock ? fx.burst(g.p, 16, 0x7a6e5a, { speed: 4, life: 0.6, size: 0.16 }) : (fx.burst(g.p, 16, 0x9cff3a, { speed: 3, up: 1.6, life: 0.5, size: 0.08 }), fx.burst(g.p, 4, 0x6ab02a, { speed: 0.8, life: 0.6, size: 0.2, grow: 1.4, grav: -1 })));
        if (g.rock && this.onRock) this.onRock(g.p);
        if (puddle) { const m = this.take('puddle'); m.material.opacity = 0.7; m.position.set(g.p.x, ground.height(g.p.x, g.p.z) + 0.04, g.p.z); this.scene.add(m); this.puddles.push({ m, life: 4.5 }); }
        this.scene.remove(g.m); this.free[g.rock ? 'rock' : 'acid'].push(g.m); this.globs.splice(i, 1);
      }
    }
    for (let i = this.puddles.length - 1; i >= 0; i--) {
      const P = this.puddles[i];
      P.life -= dt; P.m.material.opacity = Math.min(0.7, P.life * 0.5);
      if (fx && Math.random() < dt * 5) { _w.set(P.m.position.x + (Math.random() - 0.5) * 1.8, P.m.position.y, P.m.position.z + (Math.random() - 0.5) * 1.8); fx.burst(_w, 1, 0xb8ff5a, { speed: 0.2, up: 1, life: 0.5, size: 0.06, grav: -1.2 }); } // it bubbles
      if (player.hp > 0 && Math.hypot(P.m.position.x - player.pos.x, P.m.position.z - player.pos.z) < 1.2 && Math.abs(player.pos.y - P.m.position.y) < 0.6) onHit(9 * dt, true);
      if (P.life <= 0) { this.scene.remove(P.m); this.free.puddle.push(P.m); this.puddles.splice(i, 1); }
    }
  }
  clear() { for (const g of this.globs) { this.scene.remove(g.m); this.free[g.rock ? 'rock' : 'acid'].push(g.m); } for (const P of this.puddles) { this.scene.remove(P.m); this.free.puddle.push(P.m); } this.globs = []; this.puddles = []; }
}
