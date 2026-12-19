// Zombies: the type table, chase AI with separation, rising out of the ground, melee attacks, hits and death.
// Types: Walker (the crowd), Runner (fast, weak), Brute (huge, charges, smashes doors), Spitter (keeps its
// distance and lobs acid), Bloater (swells up and explodes; the blast hurts zombies too).
import * as THREE from 'three';
import { buildZombieRig, VARIANTS, SPINE_Y } from './zombieModel.js';

// hits: hit spheres [height, radius, isHead] in rig units (scaled by the zombie's size)
const HITS = [[1.69, 0.24, true], [1.2, 0.3, false], [0.55, 0.28, false]];
export const TYPES = {
  walker: { name: 'Walker', hp: 100, speed: 1.7, dmg: 10, reach: 1.35, rate: 1.1, scale: 1, radius: 0.45, coins: 5, knock: 1, color: '#ff2a2a', hits: HITS,
    tip: 'Slow, but they come in crowds.' },
  runner: { name: 'Runner', hp: 55, speed: 4.4, dmg: 7, reach: 1.3, rate: 0.75, scale: 0.95, radius: 0.4, coins: 6, knock: 1.4, color: '#ff9a2a', hits: HITS, gait: 'run',
    tip: 'Fast and weak. Shoot them before they reach you.' },
  brute: { name: 'Brute', hp: 450, speed: 1.3, dmg: 26, reach: 1.75, rate: 1.7, scale: 1.32, radius: 0.75, coins: 20, knock: 0.15, color: '#c01830', doorDmg: 70, charge: { speed: 3.2, time: 1.5, cool: 6, min: 5, max: 18 },
    hits: [[1.69, 0.24, true], [1.25, 0.4, false], [0.55, 0.34, false]], tip: 'Huge and tough. It charges, and it smashes doors.' },
  spitter: { name: 'Spitter', hp: 85, speed: 1.5, dmg: 6, reach: 1.3, rate: 1.2, scale: 1, radius: 0.45, coins: 9, knock: 1, color: '#8cff3a', hits: HITS, ranged: { min: 7, max: 17, rate: 3.2, dmg: 12 },
    tip: 'Keeps its distance and spits acid. Do not stand in the puddles.' },
  bloater: { name: 'Bloater', hp: 140, speed: 1.15, dmg: 0, reach: 0, rate: 1, scale: 1.06, radius: 0.55, coins: 10, knock: 0.6, color: '#ffd84a', explode: { radius: 4.5, dmg: 38, zdmg: 160, door: 160, fuse: 0.9, trigger: 2.4 },
    hits: [[1.69, 0.24, true], [1.15, 0.42, false], [0.55, 0.28, false]], tip: 'Explodes when it gets close. Shoot it near other zombies.' },
  // every 10th wave. Phase 1: ground slams. Phase 2 (below 60%): throws rocks and calls the dead. Phase 3 (below 30%): enraged, charges.
  boss: { name: 'The Abomination', hp: 4000, speed: 1.45, dmg: 35, reach: 2.6, rate: 1.8, scale: 2.1, radius: 1.3, coins: 250, knock: 0, color: '#d84aff', doorDmg: 400, boss: true,
    hits: [[1.69, 0.26, true], [1.25, 0.42, false], [0.55, 0.36, false]],
    charge: { speed: 2.4, time: 1.6, cool: 7, min: 6, max: 22 }, slam: { radius: 6.5, dmg: 30, windup: 0.9, cool: 4.5, range: 5.5 },
    rock: { rate: 3.4, dmg: 22, min: 9, max: 45 }, summon: { n: 4, cool: 15 }, tip: 'Aim for the head. Keep moving when it raises its arms.' },
};
// set by the game: night makes them faster
export const ZOMBIE_MODS = { speed: 1 };

const _v = new THREE.Vector3(), _o = new THREE.Vector3(), _w = new THREE.Vector3();
let time = 0; // advances in update for small idle motions
let uid = 0;

export class Zombie {
  // opts.hpMul scales health (later waves)
  constructor(type, scene, opts = {}) {
    this.id = ++uid; this.type = type; this.T = TYPES[type];
    this.rig = buildZombieRig(Math.floor(Math.random() * VARIANTS), this.T.scale * (0.95 + Math.random() * 0.1), type);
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
  }
  place(x, z, ground) {
    this.pos.set(x, ground.height(x, z), z);
    this.rise = 1; // rises out of the ground
    this.rig.root.position.copy(this.pos);
  }
  // hit volumes in world space
  hitTest(o, d, maxT) {
    if (!this.alive || this.rise > 0.5) return null;
    let best = null;
    const s = this.size;
    for (const [cy, r, head] of this.T.hits) {
      this.part(cy, _w);
      _v.set(_w.x - o.x, _w.y - o.y, _w.z - o.z);
      const b = _v.dot(d), c = _v.lengthSq() - (r * s) ** 2;
      if (b < 0 && c > 0) continue;
      const disc = b * b - c; if (disc < 0) continue;
      const t = b - Math.sqrt(disc);
      if (t > 0 && t < maxT && (!best || t < best.t)) best = { t, head, z: this };
    }
    return best;
  }
  damage(n, dir) {
    if (!this.alive) return false;
    this.hp -= n; this.hitT = 0.12;
    if (dir) this.knock.addScaledVector(dir, 2.2 * this.T.knock).setY(0);
    if (this.hp <= 0) {
      this.alive = false; this.deathT = 0;
      if (dir) this.face = Math.atan2(-dir.x, -dir.z);
      if (this.T.explode && !this.exploded) this.boomT = 0.12; // a shot bloater bursts a moment later
      return true;
    }
    return false;
  }
  // houses (optional): walls, doors and the way through them. onDoor(house, broke, kind) reports door events.
  // ev (optional): { spit(z, from, target), explode(z), roar(z) }
  update(dt, player, others, ground, onAttack, houses = null, onDoor = null, ev = null) {
    const R = this.rig, T = this.T;
    time += dt / Math.max(1, others.length);
    if (!this.alive) { // fall back, then the game turns it into smoke
      this.deathT += dt;
      if (this.boomT >= 0) { this.boomT -= dt; if (this.boomT < 0) { this.exploded = true; ev && ev.explode && ev.explode(this); this.dead = true; return; } }
      R.body.rotation.x = -Math.min(1, this.deathT / 0.45) * 1.45; R.spine.rotation.x *= Math.max(0, 1 - 6 * dt); R.jaw.rotation.x = 0.6;
      R.root.position.copy(this.pos);
      if (this.deathT > 0.55 && this.boomT < 0) this.dead = true;
      return;
    }
    if (this.rise > 0) { // climb out of the ground
      this.rise = Math.max(0, this.rise - dt * (T.gait === 'run' ? 1.8 : 1.2));
      R.root.position.set(this.pos.x, this.pos.y - this.rise * 1.9 * this.size, this.pos.z);
      R.armL.rotation.x = R.armR.rotation.x = -Math.PI * (0.5 + this.rise * 0.45); R.jaw.rotation.x = 0.5;
      R.root.rotation.y = this.face = Math.atan2(player.pos.x - this.pos.x, player.pos.z - this.pos.z);
      return;
    }
    const dx = player.pos.x - this.pos.x, dz = player.pos.z - this.pos.z, dist = Math.hypot(dx, dz);
    const living = player.hp > 0;
    // walls in the way: walk to the door of the house, through it, or stand at a closed one
    const nav = houses && living ? houses.nav(this.pos, player.pos) : null;
    const atDoor = nav && nav.door;
    const direct = !nav || (nav.x === player.pos.x && nav.z === player.pos.z);
    const clear = direct && !(houses && houses.segBlocked(this.pos, player.pos));
    let gx = nav ? nav.x - this.pos.x : dx, gz = nav ? nav.z - this.pos.z : dz;
    // the boss is too big for a cabin: once the door is open it stands outside it and slams
    let hold = false;
    if (T.boss && houses && living) { const H = houses.houseOf(player.pos.x, player.pos.z); if (H && H.passable()) { const o = H.doorPoint('out', 1.6); gx = o.x - this.pos.x; gz = o.z - this.pos.z; hold = Math.hypot(gx, gz) < 0.8; } }
    const gd = Math.hypot(gx, gz);
    let want = 0, sx = 0, sz = 0;
    if (living && !atDoor && !hold && (!direct ? gd > 0.05 : dist > T.reach * 0.8)) {
      want = T.speed * this.speedMul * ZOMBIE_MODS.speed;
      sx = gx / gd; sz = gz / gd;
      if (this.detourT > 0) { const c = Math.cos(1.3 * this.detour), s = Math.sin(1.3 * this.detour), tx = sx * c - sz * s; sz = sx * s + sz * c; sx = tx; }
    }
    // brute: a charge in a straight line when the player is in the open at mid range
    if (T.boss) this.bossAI(dt, dist, clear, living, ev, () => { want = 0; }, (m) => { want *= m; });
    if (T.charge && (!T.boss || this.phase === 3)) {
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
    for (const o of others) {
      if (o === this || !o.alive) continue;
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
    if (houses && houses.collide(this.pos, Math.min(0.5, 0.33 * this.size), this.pos.y) && want > 0) {
      // pressed against a wall and barely moving: slide round it for a moment
      const moved = Math.hypot(this.pos.x - px, this.pos.z - pz);
      this.stuckT = moved < want * dt * 0.35 ? (this.stuckT || 0) + dt : 0;
      if (this.stuckT > 0.3 && !(this.detourT > 0)) { this.detour = (dx * sz - dz * sx) > 0 ? 1 : -1; this.detourT = 1.2; this.stuckT = 0; this.chargeT = 0; }
    }
    if (this.detourT > 0) this.detourT -= dt;
    this.knock.multiplyScalar(Math.max(0, 1 - 8 * dt));
    this.pos.y = ground.height(this.pos.x, this.pos.z);
    // face the player (or the way it walks)
    const backing = T.ranged && want > 0 && sx * dx + sz * dz < 0;
    const target = atDoor ? Math.atan2(nav.door.doorCenter().x - this.pos.x, nav.door.doorCenter().z - this.pos.z) : want > 0 && !direct && !backing ? Math.atan2(sx, sz) : Math.atan2(dx, dz);
    let da = target - this.face; da = Math.atan2(Math.sin(da), Math.cos(da));
    this.face += da * Math.min(1, (this.chargeT > 0 ? 2 : 5) * dt);
    // attack
    this.atkT = Math.max(0, this.atkT - dt);
    const canBite = T.dmg > 0 && living && dist < T.reach * (this.size / T.scale) && !(houses && houses.segBlocked(this.pos, player.pos)); // no biting through walls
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
    this.animate(dt, dist, atDoor, living);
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
  animate(dt, dist, atDoor, living) {
    const R = this.rig, T = this.T;
    const sp = Math.hypot(this.vel.x, this.vel.z), run = T.gait === 'run' || this.chargeT > 0;
    const move = Math.min(1, sp / (run ? 2.5 : 1.2));
    this.walkT += dt * (run ? 3 + sp * 1.5 : 1.2 + sp * 1.6);
    const ph = Math.sin(this.walkT), limpL = R.limp === 'L';
    const strike = this.swing > 0 ? Math.sin(this.swing * Math.PI) * 1.1 : 0;
    if (run) {
      // a sprint: long strides, arms pumping, leaning hard into it
      R.legL.rotation.x = ph * move * 1.0; R.legR.rotation.x = -ph * move * 1.0;
      R.body.position.y = -Math.abs(Math.cos(this.walkT)) * move * 0.08;
      const reachOut = living && dist < 4;
      R.armL.rotation.set(reachOut ? -1.4 + strike : -ph * move * 1.1 - 0.2, 0, -0.15);
      R.armR.rotation.set(reachOut ? -1.5 + strike : ph * move * 1.1 - 0.2, 0, 0.15);
      R.body.rotation.z = Math.sin(this.walkT) * 0.05;
      R.spine.rotation.x = this.hitT > 0 ? -0.2 : 0.55 * move + 0.2;
    } else {
      // a hunched, limping shamble; one arm reaches, the other hangs
      R.legL.rotation.x = ph * move * (limpL ? 0.25 : 0.6);
      R.legR.rotation.x = -ph * move * (limpL ? 0.6 : 0.25);
      R.body.position.y = -Math.max(0, limpL ? ph : -ph) * move * 0.07;
      const reach = -Math.PI / 2 + 0.15 + Math.sin(this.walkT * 0.5) * 0.12, hang = -0.35 + Math.sin(this.walkT) * 0.2 * move;
      const near = (living && dist < 6) || atDoor; // both arms come up when it closes in
      const heavy = T.doorDmg ? 0.5 : 0; // the brute swings its fists high overhead
      const aL = R.reach === 'L' || near ? reach - heavy : hang, aR = R.reach === 'R' || near ? reach - 0.08 - heavy : hang;
      R.armL.rotation.set(aL + strike * (1 + heavy), 0, T.explode ? -0.45 : -0.1);
      R.armR.rotation.set(aR + strike * (1 + heavy), 0, T.explode ? 0.45 : 0.1);
      R.body.rotation.z = Math.sin(this.walkT * 0.5) * 0.07 + (limpL ? 0.05 : -0.05);
      R.spine.rotation.x = this.hitT > 0 ? -0.25 : T.explode ? 0.12 : 0.38;
    }
    if (T.boss) {
      if (this.slamT > 0) { const k = 1 - this.slamT / T.slam.windup; R.armL.rotation.set(-2.9 * Math.min(1, k * 3), 0, -0.3); R.armR.rotation.set(-2.9 * Math.min(1, k * 3), 0, 0.3); R.spine.rotation.x = -0.3; }
      else if (this.slamAnim > 0) { R.armL.rotation.set(-0.9 * this.slamAnim, 0, -0.2); R.armR.rotation.set(-0.9 * this.slamAnim, 0, 0.2); R.spine.rotation.x = 0.8 * this.slamAnim; }
      if (this.throwAnim > 0) R.armR.rotation.set(this.throwAnim > 0.45 ? -3 + (1 - this.throwAnim) * 0.5 : -1.2 - this.throwAnim * 3, 0, 0.2);
    }
    // spitter rears back, then lunges the head forward
    const sa = this.spitAnim > 0 ? (this.spitAnim > 0.45 ? -(1 - this.spitAnim) * 1.4 : this.spitAnim * 1.6) : 0;
    if (sa) R.spine.rotation.x = 0.2 - sa * 0.5;
    // twitch: a sudden jerk of the head now and then
    this.twitchT -= dt;
    if (this.twitchT <= 0) { this.twitchT = 1.5 + Math.random() * 4; this.twitch = (Math.random() - 0.5) * 1.2; }
    this.twitch *= Math.max(0, 1 - 6 * dt);
    R.head.rotation.set(-0.15 + Math.sin(this.walkT * 0.31) * 0.08 - sa * 0.6, Math.sin(this.walkT * 0.23) * 0.2 + this.twitch * 0.5, R.tilt + this.twitch);
    const near = living && dist < 6;
    R.jaw.rotation.x = this.spitAnim > 0 ? 0.7 : this.chargeT > 0 ? 0.75 : 0.25 + Math.abs(Math.sin(time * (near ? 9 : 2.5) + this.id)) * (near ? 0.35 : 0.15);
    this.hitT = Math.max(0, this.hitT - dt);
  }
  // world point at height cy (rig units) on the body's centre line; above the hip it follows the hunch
  part(cy, out) {
    const s = this.size, lean = this.rig.spine.rotation.x, fx = Math.sin(this.face), fz = Math.cos(this.face);
    let fwd = 0, up = cy;
    if (cy > SPINE_Y) { fwd = Math.sin(lean) * (cy - SPINE_Y); up = SPINE_Y + Math.cos(lean) * (cy - SPINE_Y); }
    return out.set(this.pos.x + fx * fwd * s, this.pos.y + this.rig.body.position.y + up * s, this.pos.z + fz * fwd * s);
  }
  center(out) { return this.part(1.2, out); }
  headPoint(out) { return this.part(1.69, out); }
  dispose() { this.scene.remove(this.rig.root); }
}

// Spawns zombies on dry land in a ring around the player, preferring spots out of view.
export function findSpawn(ground, player, camDir, rmin = 30, rmax = 58, houses = null) {
  let fallback = null;
  for (let k = 0; k < 30; k++) {
    const a = Math.random() * Math.PI * 2, r = rmin + Math.random() * (rmax - rmin);
    const x = player.pos.x + Math.sin(a) * r, z = player.pos.z + Math.cos(a) * r;
    if (!ground.dry(x, z) || (houses && houses.near(x, z, 4))) continue;
    _o.set(x - player.pos.x, 0, z - player.pos.z).normalize();
    const inView = _o.x * camDir.x + _o.z * camDir.z > 0.35;
    if (!inView) return { x, z };
    fallback = fallback || { x, z };
  }
  return fallback;
}

// Spitter acid: lobbed globs that splash into puddles which burn while you stand in them.
const ACID_MAT = new THREE.MeshBasicMaterial({ color: 0x9cff3a });
const PUDDLE_MAT = new THREE.MeshBasicMaterial({ color: 0x7ee02a, transparent: true, opacity: 0.7, depthWrite: false });
const GLOB = new THREE.IcosahedronGeometry(0.13, 0), PUDDLE = new THREE.CircleGeometry(1.25, 10).rotateX(-Math.PI / 2);
const ROCK = new THREE.DodecahedronGeometry(0.38, 0), ROCK_MAT = new THREE.MeshLambertMaterial({ color: 0x6e6658, flatShading: true });
const GRAV = 9;
export class Acid {
  constructor(scene) { this.scene = scene; this.globs = []; this.puddles = []; }
  // aims where the player will be, with a little error
  // kind 'rock': the boss's thrown boulder (bigger, no puddle)
  launch(from, player, dmg = 12, kind = 'acid') {
    const rock = kind === 'rock';
    const lead = rock ? 0.7 : 0.5, tx = player.pos.x + player.vel.x * lead + (Math.random() - 0.5) * 1.2, tz = player.pos.z + player.vel.z * lead + (Math.random() - 0.5) * 1.2, ty = player.pos.y + 1.0;
    const dx = tx - from.x, dz = tz - from.z, d = Math.hypot(dx, dz), t = Math.min(rock ? 2 : 1.5, Math.max(0.45, d / (rock ? 17 : 13)));
    const m = new THREE.Mesh(rock ? ROCK : GLOB, rock ? ROCK_MAT : ACID_MAT); m.position.copy(from); m.castShadow = rock; this.scene.add(m);
    this.globs.push({ m, p: from.clone(), v: new THREE.Vector3(dx / t, (ty - from.y + 0.5 * GRAV * t * t) / t, dz / t), dmg, life: 3, rock });
  }
  // onHit(dmg, burn): a direct hit or standing in a puddle
  update(dt, player, ground, houses, fx, onHit) {
    for (let i = this.globs.length - 1; i >= 0; i--) {
      const g = this.globs[i];
      g.life -= dt;
      _o.copy(g.p);
      g.v.y -= GRAV * dt; g.p.addScaledVector(g.v, dt); g.m.position.copy(g.p); g.m.rotation.x += dt * 8;
      let end = g.life <= 0, puddle = false;
      if (!end && player.hp > 0 && Math.hypot(g.p.x - player.pos.x, g.p.z - player.pos.z) < (g.rock ? 0.85 : 0.55) && g.p.y > player.pos.y && g.p.y < player.pos.y + 1.9) { onHit(g.dmg, false); end = true; }
      if (!end && houses) { _w.subVectors(g.p, _o); const len = _w.length(); if (len > 1e-6 && houses.rayHit(_o, _w.divideScalar(len), 0, len) > 0) end = true; }
      if (!end && g.p.y <= ground.height(g.p.x, g.p.z)) { end = true; puddle = !g.rock && ground.depth(g.p.x, g.p.z) <= 0; }
      if (end) {
        fx && (g.rock ? fx.burst(g.p, 16, 0x7a6e5a, { speed: 4, life: 0.6, size: 0.16 }) : fx.burst(g.p, 10, 0x9cff3a, { speed: 2.5, life: 0.45, size: 0.09 }));
        if (g.rock && this.onRock) this.onRock(g.p);
        if (puddle) { const m = new THREE.Mesh(PUDDLE, PUDDLE_MAT.clone()); m.position.set(g.p.x, ground.height(g.p.x, g.p.z) + 0.04, g.p.z); this.scene.add(m); this.puddles.push({ m, life: 4.5 }); }
        this.scene.remove(g.m); this.globs.splice(i, 1);
      }
    }
    for (let i = this.puddles.length - 1; i >= 0; i--) {
      const P = this.puddles[i];
      P.life -= dt; P.m.material.opacity = Math.min(0.7, P.life * 0.5);
      if (player.hp > 0 && Math.hypot(P.m.position.x - player.pos.x, P.m.position.z - player.pos.z) < 1.2 && Math.abs(player.pos.y - P.m.position.y) < 0.6) onHit(9 * dt, true);
      if (P.life <= 0) { this.scene.remove(P.m); P.m.material.dispose(); this.puddles.splice(i, 1); }
    }
  }
  clear() { for (const g of this.globs) this.scene.remove(g.m); for (const P of this.puddles) { this.scene.remove(P.m); P.m.material.dispose(); } this.globs = []; this.puddles = []; }
}
