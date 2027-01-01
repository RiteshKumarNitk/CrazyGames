// The survivor: the player's avatar, movement on the island and in houses, jump, sprint,
// and the camera: first person (eyes) or over the shoulder (slides in front of walls).
// The avatar's body language is layered on top of the movement (which it never changes): breathing,
// walk / run / sprint cycles, jump and landing, hip / aim / sprint / reload holds per gun, recoil, a flinch
// when hurt and a fall when killed. Every layer is a smoothed weight, so poses blend instead of snapping.
// The gun sits in front of the chest (gunMount) and both arms reach for it with two-bone IK: the firing
// hand on the grip, the support hand on the foregrip, pump or under the pistol, or wherever the reload takes it.
// Also here: the dodge roll (a burst of speed with a moment of safety), the melee slash, the limp and heavy breathing
// of a badly hurt survivor (with dirt and blood darkening the clothes), and the main page's emotes.
import * as THREE from 'three';
import { buildSurvivorRig, disposeRig, SKEL, LIDS } from './survivorModel.js';
import { buildGunModel } from './gunModels.js';
import { GunAnimator } from './viewmodel.js';
import { addRim } from './env/rim.js';

const WALK = 5.2, SPRINT = 8.2, GRAV = 22, JUMP_V = 7.5, RADIUS = 0.35;
// the dodge roll: how long, how fast at the start, how long it keeps you from harm, and how soon it can be used again
export const ROLL = { time: 0.55, speed: 10, safe: 0.35, cool: 1.2 };
export const INJURED = 0.35; // below this share of health the survivor limps and breathes hard (looks only)
export const EMOTES = ['wave', 'salute', 'cheer'];
const CAM_BACK = 4.0, CAM_UP = 1.75, CAM_SIDE = 0.85, EYE = 1.62;
// steps: a little slower on them, each tread up or down is a footstep (stepped), and the eyes follow the feet over
// STAIRS.ease s or so (no jolt at each tread); a change over STAIRS.snap m (a jump off, a spawn) is followed at once
const STAIRS = { slow: 0.85, tread: 0.12, ease: 16, snap: 0.7 };
const _d = new THREE.Vector3();

// third-person guns at a believable size in the hands
const GUN_SCALE = { pistol: 1.25, smg: 1.1, shotgun: 0.9, rifle: 0.95, crossbow: 0.95, flamer: 0.95 };
// holds: where the grip sits from the middle of the shoulders (body space: +Z forward, the right side at -X)
// and how the gun is turned: [x, y, z, rx (muzzle down +), ry (muzzle to the left +), rz]
// blade: how far the chest turns to bring the support shoulder forward
const HOLD = {
  pistol: {
    hip: [-0.07, -0.17, 0.36, 0.1, 0.03, 0], aim: [-0.04, 0.04, 0.47, 0, 0, 0], sprint: [-0.15, -0.26, 0.2, 0.9, 0.25, 0],
    relax: [-0.23, -0.47, 0.05, 1.35, 0.1, 0], reload: [-0.04, -0.04, 0.27, -0.3, 0.2, 0], low: [-0.12, -0.32, 0.2, 1.0, 0.1, 0], blade: -0.15,
  },
  long: {
    hip: [-0.14, -0.1, 0.23, 0.02, 0.03, 0], aim: [-0.12, 0.03, 0.27, 0, 0, 0], sprint: [-0.12, -0.2, 0.2, 0.55, 0.75, 0.35],
    relax: [-0.17, -0.32, 0.15, 1.0, 0.35, 0.2], reload: [-0.08, -0.02, 0.2, -0.25, 0.3, 0], low: [-0.16, -0.3, 0.15, 0.9, 0.3, 0], blade: -0.4,
  },
};
const TITLE_READY = { ready: true }, TITLE_RELAX = { ready: false };
const CHEER = [-0.12, 0.3, 0.12, -1.25, 0.1, 0]; // emote: the gun raised overhead
const KICK = { pistol: 0.7, smg: 0.35, shotgun: 1.3, rifle: 1.1, crossbow: 0.6, flamer: 0.08 }; // how hard each shot shoves the gun back (looks only)
// a blink: how long the lids take to shut and open (s), the wait between blinks (min, extra random) and how far the
// eyes glance on the main page (m: a small slide of the irises)
export const BLINK = { time: 0.16, gap: [2.2, 3.6], glance: 0.0016 };
const PIVOT_Y = SKEL.shoulderY, L1 = SKEL.upper, L2 = SKEL.fore + SKEL.grip;

const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const ease = (x) => { x = clamp01(x); return x * x * (3 - 2 * x); };
class Spring { constructor() { this.x = 0; this.v = 0; } step(dt, k, c) { this.v += (-k * this.x - c * this.v) * dt; this.x += this.v * dt; return this.x; } }

// scratch objects: nothing is allocated per frame
const _h = [0, 0, 0, 0, 0, 0], _o = new THREE.Vector3(), _X = new THREE.Vector3(1, 0, 0);
const _m = new THREE.Matrix4(), _inv = new THREE.Matrix4(), _tR = new THREE.Vector3(), _tL = new THREE.Vector3(), _rest = new THREE.Vector3();
const _poleR = new THREE.Vector3(), _poleL = new THREE.Vector3();
const _S = new THREE.Vector3(), _dir = new THREE.Vector3(), _n = new THREE.Vector3(), _u = new THREE.Vector3(), _f = new THREE.Vector3();
const _ax = new THREE.Vector3(), _ay = new THREE.Vector3(), _az = new THREE.Vector3(), _basis = new THREE.Matrix4();
const mix = (a, b, t) => { if (t <= 0) return; for (let i = 0; i < 6; i++) a[i] += (b[i] - a[i]) * t; };

// two-bone IK in the arm's parent (spine) space: turns the shoulder so the elbow bends toward `pole` and the fist lands on T
function reach(arm, elbow, T, pole) {
  _S.copy(arm.position);
  _dir.copy(T).sub(_S);
  let d = _dir.length();
  if (d < 1e-5) return;
  _dir.multiplyScalar(1 / d);
  d = Math.min(L1 + L2 - 1e-3, Math.max(Math.abs(L1 - L2) + 0.02, d));
  const a = (L1 * L1 + d * d - L2 * L2) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  _n.copy(pole).addScaledVector(_dir, -pole.dot(_dir));
  if (_n.lengthSq() < 1e-8) _n.set(0, -1, 0).addScaledVector(_dir, _dir.y);
  _n.normalize();
  _u.copy(_dir).multiplyScalar(a).addScaledVector(_n, h); // shoulder to elbow
  _f.copy(_dir).multiplyScalar(d).sub(_u).normalize(); // elbow to fist
  _u.normalize();
  _ay.copy(_u).negate(); // the bone hangs down its -Y
  _az.copy(_f).addScaledVector(_u, -_f.dot(_u)); // the forearm bends toward +Z
  if (_az.lengthSq() < 1e-8) _az.copy(_n).negate().addScaledVector(_u, _n.dot(_u));
  _az.normalize();
  _ax.crossVectors(_ay, _az);
  arm.quaternion.setFromRotationMatrix(_basis.makeBasis(_ax, _ay, _az));
  elbow.rotation.set(-Math.acos(Math.max(-1, Math.min(1, _u.dot(_f)))), 0, 0);
}

export class Player {
  constructor(scene, ground, houses = null, avatar = null) {
    this.scene = scene; this.ground = ground; this.houses = houses;
    this.gunId = null; this.onEject = null; // (kind, anchor): a casing leaves the third-person gun
    this.onAvatar = null; // (avatar): the look changed (the first-person sleeves and gloves follow it)
    this.view = 'third'; this.speed = 0; this.landed = false; this.aiming = false;
    this.pos = new THREE.Vector3(); this.vel = new THREE.Vector3();
    this.yaw = 0; this.pitch = 0;
    this.maxHp = 100; this.hp = 100; this.speedMul = 1;
    this.onGround = true; this.walkT = 0; this.recoil = 0; this.hurtT = 0; this.idleT = 0;
    this.dir = new THREE.Vector3(); this.camPos = new THREE.Vector3(); this.pivot = new THREE.Vector3();
    // animation state: smoothed weights, springs, timers
    this.k = { aim: 0, sprint: 0, air: 0, reload: 0, relax: 0, move: 0 };
    this.kick = new Spring(); this.land = new Spring(); this.lastRecoil = 0;
    this.swT = 1; this.oldGun = null; this.deathT = 0; this.shieldT = 0; this.hurtSide = 1; this.t = 0; this.dt = 1 / 60;
    this.camY = null; this.camBackS = CAM_BACK;
    this.rollT = 0; this.rollCool = 0; this.rollCoolMul = 1; this.rollX = 0; this.rollZ = 1; this.meleeT = 0; this.emote = null; this.inj = 0; this.grime = 0;
    this.makeGun('pistol');
    this.setAvatar(avatar);
  }
  setAvatar(avatar) {
    const old = this.rig;
    this.rig = buildSurvivorRig(avatar, { shadow: true });
    // its own copy of the shared material, so dirt and blood can darken this survivor only
    if (!this.mat && this.rig.meshes[0]) this.mat = addRim(this.rig.meshes[0].material.clone(), 0.8); // (a clone loses the rim's shader hook)
    if (this.mat) for (const m of this.rig.meshes) m.material = this.mat;
    this.rig.gunMount.add(this.gun); if (this.oldGun) this.rig.gunMount.add(this.oldGun);
    if (old) { this.rig.root.position.copy(old.root.position); this.rig.root.rotation.copy(old.root.rotation); this.rig.root.visible = old.root.visible; this.scene.remove(old.root); disposeRig(old); }
    this.scene.add(this.rig.root);
    if (this.onAvatar) this.onAvatar(this.rig.avatar);
  }
  makeGun(id) {
    const M = buildGunModel(id || 'pistol');
    const gun = new THREE.Group(), pose = new THREE.Group();
    gun.rotation.y = Math.PI; gun.scale.setScalar(GUN_SCALE[M.id] || 1); // the models point down -Z; the avatar faces +Z
    gun.add(pose); pose.add(M.root); // pose: the reload and pump moves from the animator
    gun.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    gun.userData.muzzle = M.anchors.muzzle; gun.userData.eject = M.anchors.eject; gun.userData.model = M; gun.userData.pose = pose;
    this.gun = gun; this.gunId = M.id; this.M = M;
    this.anim = new GunAnimator(M);
    this.anim.at('support', this.anim.left);
    this.anim.onEject = (kind) => this.onEject && this.onEject(kind, this.gun.userData.eject);
  }
  // switching: the old gun goes down, the new one comes up (the new one is live at once: it fires and reloads)
  setGun(id) {
    if (id === this.gunId) return;
    if (this.oldGun) this.gun.removeFromParent(); // switching again before the last gun showed: it just goes
    else { this.oldGun = this.gun; this.swT = this.swT < 1 ? 0.4 * (1 - (this.swT - 0.4) / 0.6) : 0; } // mid-raise: go back down from where it is
    this.makeGun(id); this.gun.visible = false;
    this.rig.gunMount.add(this.gun);
  }
  // the third-person gun's moving parts (slide, pump, magazine) follow the weapon
  animateGun(dt, w) { if (this.rig.root.visible) this.anim.update(dt, w); }
  spawn(x, z, yaw) {
    this.pos.set(x, this.ground.height(x, z), z); this.vel.set(0, 0, 0);
    this.yaw = yaw; this.pitch = -0.08; this.hp = this.maxHp; this.onGround = true; this.hurtT = 0;
    this.deathT = 0; this.shieldT = 0; this.camY = null; this.eyeY = null; this.stepped = false; this.rollT = 0; this.rollCool = 0; this.meleeT = 0; this.emote = null; this.grime = 0;
    if (this.oldGun) { this.oldGun.removeFromParent(); this.oldGun = null; } this.gun.visible = true; this.swT = 1; this.camBackS = CAM_BACK; this.kick.x = this.kick.v = this.land.x = this.land.v = 0;
  }
  forward(out) { return out.set(Math.sin(this.yaw), 0, Math.cos(this.yaw)); }
  // a dodge roll the way the stick points (backwards when it is centred); false while it cools down or in the air
  roll(mx, mz) {
    if (this.rollT > 0 || this.rollCool > 0 || !this.onGround || this.hp <= 0) return false;
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw), rx = -fz, rz = fx;
    let x = fx * mz + rx * mx, z = fz * mz + rz * mx; const l = Math.hypot(x, z);
    if (l < 0.2) { x = -fx; z = -fz; } else { x /= l; z /= l; }
    this.rollX = x; this.rollZ = z; this.rollT = ROLL.time; this.rollCool = ROLL.cool * this.rollCoolMul;
    return true;
  }
  get rolling() { return this.rollT > 0; }
  // the first part of a roll: hits do not land
  get safe() { return this.rollT > ROLL.time - ROLL.safe || this.shieldT > 0; } // mid-roll, or just back up after a revive
  // a second chance: back on its feet with part of its health and a moment where nothing hurts it
  revive(hpK, shield) { this.hp = Math.max(1, Math.round(this.maxHp * hpK)); this.deathT = 0; this.hurtT = 0; this.shieldT = shield; this.vel.set(0, 0, 0); }
  melee() { this.meleeT = 1e-4; }
  setEmote(name) { this.emote = EMOTES.includes(name) ? { name, t: 0 } : null; }
  // input: { mx, mz } in -1..1 (mz forward), sprint, jump
  update(dt, inp) {
    const G = this.ground;
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw), rx = -fz, rz = fx;
    let mx = inp.mx, mz = inp.mz; const ml = Math.hypot(mx, mz); if (ml > 1) { mx /= ml; mz /= ml; }
    const wading = G.wading(this.pos.x, this.pos.z), stairs = !!(G.onStairs && G.onStairs(this.pos.x, this.pos.z));
    const speed = (inp.sprint && mz > 0.2 && !wading ? SPRINT : WALK) * (wading ? 0.55 : 1) * (stairs ? STAIRS.slow : 1) * this.speedMul;
    const y0 = this.pos.y; this.onStairs = stairs;
    let wx = (fx * mz + rx * mx) * speed, wz = (fz * mz + rz * mx) * speed;
    this.rollCool = Math.max(0, this.rollCool - dt); this.shieldT = Math.max(0, this.shieldT - dt);
    if (this.rollT > 0) { this.rollT = Math.max(0, this.rollT - dt); const v = ROLL.speed * (0.45 + 0.55 * (this.rollT / ROLL.time)) * this.speedMul; wx = this.rollX * v; wz = this.rollZ * v; }
    const k = this.rollT > 0 ? 30 : this.onGround ? 14 : 3; // quick on the ground, little air control
    this.vel.x += (wx - this.vel.x) * Math.min(1, k * dt);
    this.vel.z += (wz - this.vel.z) * Math.min(1, k * dt);
    // move axis by axis so the player slides along deep water and the island edge
    const nx = this.pos.x + this.vel.x * dt; if (G.walkable(nx, this.pos.z)) this.pos.x = nx; else this.vel.x = 0;
    const nz = this.pos.z + this.vel.z * dt; if (G.walkable(this.pos.x, nz)) this.pos.z = nz; else this.vel.z = 0;
    if (this.houses) this.houses.collide(this.pos, RADIUS, this.pos.y);
    if (G.solids) { // trunks, rocks, vehicles, barriers: pushed out, never into deep water
      const ox = this.pos.x, oz = this.pos.z;
      if (G.solids.resolve(this.pos, RADIUS) && !G.walkable(this.pos.x, this.pos.z)) { this.pos.x = ox; this.pos.z = oz; }
    }
    if (inp.jump && this.onGround && !(this.rollT > 0)) { this.vel.y = JUMP_V; this.onGround = false; }
    this.vel.y -= GRAV * dt; this.pos.y += this.vel.y * dt;
    const h = G.height(this.pos.x, this.pos.z);
    const was = this.onGround, fall = this.vel.y;
    if (this.pos.y <= h) { this.pos.y = h; this.vel.y = 0; this.onGround = true; }
    else if (this.onGround && this.pos.y - h < 0.6 && this.vel.y <= 0) this.pos.y = h; // walk down slopes and porch steps
    else this.onGround = false;
    this.landed = !was && this.onGround && fall < -4;
    const dy = Math.abs(this.pos.y - y0); this.stepped = was && this.onGround && dy > STAIRS.tread && dy < 0.6; // up or down a tread
    // a long drop while running ends in a landing roll the way you were going (no cooldown used)
    if (this.landed && fall < -10 && this.rollT <= 0) { const v = Math.hypot(this.vel.x, this.vel.z); if (v > 2) { this.rollX = this.vel.x / v; this.rollZ = this.vel.z / v; this.rollT = ROLL.time * 0.85; this.landRoll = true; } }
    const sp = Math.hypot(this.vel.x, this.vel.z); this.speed = sp;
    this.walkT += dt * sp * 1.7;
    this.hurtT = Math.max(0, this.hurtT - dt);
    if (this.meleeT > 0) { this.meleeT += dt / 0.4; if (this.meleeT >= 1) this.meleeT = 0; }
    // badly hurt: a limp and hard breathing come in slowly; dirt and blood build up with every wound (looks only)
    this.inj += ((this.hp > 0 && this.hp < this.maxHp * INJURED ? 1 : 0) - this.inj) * Math.min(1, dt * 2);
    this.grime += (Math.max(0, 1 - this.hp / this.maxHp) - this.grime) * Math.min(1, dt * 0.8);
    if (this.mat) { const g = this.grime; this.mat.color.setRGB(1 - 0.28 * g, 1 - 0.38 * g, 1 - 0.4 * g); }
    // animation (looks only)
    if (this.recoil > this.lastRecoil + 1e-3) this.kick.v += 9 * (KICK[this.gunId] || 1); // a shot was fired since the last frame
    this.recoil = Math.max(0, this.recoil - dt * 8); this.lastRecoil = this.recoil;
    if (this.landed) this.land.v -= Math.min(4.5, 1.2 - fall * 0.22);
    this.pose(dt, null);
  }
  // the main page: breathing and looking around; ready: gun at the hip, otherwise lowered (while dressing up)
  idle(dt, ready = false) {
    this.idleT += dt;
    if (this.emote) { this.emote.t += dt; if (this.emote.t > 2.6) this.emote = null; }
    if (this.mat && this.grime) { this.grime = 0; this.mat.color.setRGB(1, 1, 1); }
    this.rig.body.visible = true;
    this.pose(dt, ready ? TITLE_READY : TITLE_RELAX);
  }
  // ---------------------------------------------------------------- the eyes: a blink every few seconds (shut once
  // dead), and on the main page a glance now and then
  eyesStep(dt, title, dead) {
    const R = this.rig, E = this.eyesK || (this.eyesK = { next: 1.5, u: 1, gx: 0, gy: 0, tx: 0, ty: 0, gt: 2 });
    if (!R.lids) return;
    E.next -= dt;
    if (E.next <= 0) { E.next = BLINK.gap[0] + Math.random() * BLINK.gap[1]; E.u = 0; }
    E.u = Math.min(1, E.u + dt / BLINK.time);
    const shut = dead ? Math.min(1, this.deathT / 0.25) : Math.sin(E.u * Math.PI);
    R.lids.rotation.x = LIDS.open + (LIDS.shut - LIDS.open) * shut;
    E.gt -= dt;
    if (E.gt <= 0) { E.gt = 0.8 + Math.random() * 2.2; const away = title && Math.random() < 0.6; E.tx = away ? (Math.random() * 2 - 1) * BLINK.glance : 0; E.ty = away ? (Math.random() * 2 - 1) * BLINK.glance * 0.5 : 0; }
    const k = 1 - Math.exp(-18 * dt);
    E.gx += (E.tx - E.gx) * k; E.gy += (E.ty - E.gy) * k;
    R.eyes.position.set(E.gx, E.gy, 0);
  }
  // ---------------------------------------------------------------- the pose, from smoothed layers
  pose(dt, title) {
    const R = this.rig, K = this.k, S = SKEL, pistol = this.gunId === 'pistol', H = pistol ? HOLD.pistol : HOLD.long;
    this.t += dt; this.dt = dt;
    const t = this.t, kr = (r) => 1 - Math.exp(-r * dt);
    const dead = !title && this.hp <= 0;
    if (dead) this.deathT += dt;
    const sp = title ? 0 : this.speed, reloading = !title && !!this.anim.wasReload, dying = dead ? this.deathT : 0;
    K.aim += ((this.aiming && !title && !dead && !reloading ? 1 : 0) - K.aim) * kr(12);
    K.sprint += ((!title && !dead && sp > 6.3 && this.onGround && !this.aiming && !reloading ? 1 : 0) - K.sprint) * kr(7);
    K.air += ((!title && !this.onGround ? 1 : 0) - K.air) * kr(10);
    K.reload += ((reloading ? 1 : 0) - K.reload) * kr(10);
    K.relax += ((title && !title.ready ? 1 : 0) - K.relax) * kr(5);
    K.move += (Math.min(1, sp / WALK) - K.move) * kr(10);
    const kick = this.kick.step(dt, 220, 20), land = this.land.step(dt, 170, 15);
    // weapon switch: down for 40%, the new gun shows, then up
    if (this.swT < 1) {
      this.swT = Math.min(1, this.swT + dt / 0.45);
      if (this.swT >= 0.4 && !this.gun.visible) { if (this.oldGun) { this.oldGun.removeFromParent(); this.oldGun = null; } this.gun.visible = true; }
    }
    const low = this.swT >= 1 ? 0 : this.swT < 0.4 ? ease(this.swT / 0.4) : 1 - ease((this.swT - 0.4) / 0.6);
    R.root.position.copy(this.pos); R.root.rotation.y = this.yaw;
    if (!R.root.visible) return; // first person: the body is not drawn, so it is not posed

    const fall = dead ? ease((this.deathT - 0.15) / 0.75) : 0, buckle = dead ? ease(this.deathT / 0.3) : 0;
    const hurt = ease(this.hurtT / 0.35) * (dead ? 0 : 1), inj = title ? 0 : this.inj * (1 - fall);
    const breathe = Math.sin(t * (1.7 + 1.6 * inj)) * (1 + 2.2 * inj); // hurt: faster and deeper
    // the roll: a tuck and a full turn forward; melee: the gun thrusts out and across
    const ru = this.rollT > 0 ? 1 - this.rollT / ROLL.time : 0, rs = this.rollT > 0 ? Math.sin(ru * Math.PI) : 0;
    const ms = this.meleeT > 0 ? Math.sin(this.meleeT * Math.PI) : 0;
    const em = title && this.emote ? this.emote : null, ek = em ? ease(Math.min(em.t / 0.3, (2.6 - em.t) / 0.3, 1)) : 0;
    const pitch = title ? -0.05 : dead ? 0 : this.pitch;
    // ---- legs: stride from the real velocity (forward, backward, sideways), knees fold on the swing
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
    const vf = title ? 0 : this.vel.x * fx + this.vel.z * fz, vs = title ? 0 : -this.vel.x * fz + this.vel.z * fx;
    const dirF = sp > 0.3 ? vf / sp : 1, dirS = sp > 0.3 ? vs / sp : 0, fwd = dirF >= -0.2 ? 1 : -1;
    const ph = this.walkT, s = Math.sin(ph), c = Math.cos(ph), air = K.air;
    const amp = K.move * (0.5 + 0.35 * K.sprint) * (1 - air);
    const side = amp * 0.5 * dirS, squat = Math.max(0, -land) * 2.2;
    let tL = -s * amp * dirF, tR = s * amp * dirF;
    tR *= 1 - 0.55 * inj; // the hurt leg takes short steps
    let kL = 0.06 + Math.max(0, c * fwd) * amp * 1.6, kR = 0.06 + Math.max(0, -c * fwd) * amp * 1.6;
    // in the air: one knee up, the other trailing (tucked going up, reaching for the ground coming down)
    const up = this.vel.y > 0 ? 1 : 0.55;
    tL += (-0.75 * up - tL) * air; kL += (1.15 * up - kL) * air; tR += (-0.15 - tR) * air; kR += (0.55 - kR) * air;
    // landing: the knees give
    tL -= squat * 0.9; tR -= squat * 0.9; kL += squat * 1.8; kR += squat * 1.8;
    // rolling: knees to the chest
    tL -= 1.5 * rs; tR -= 1.4 * rs; kL += 2.0 * rs; kR += 2.1 * rs;
    // aiming: a slightly wider, softer stance
    kL += 0.08 * K.aim; kR += 0.08 * K.aim;
    // killed: the knees buckle, then the body tips over backwards and the legs go slack
    const slump = buckle * (1 - fall);
    tL += (-0.9 * slump) + 0.25 * fall; tR += (-0.7 * slump) + 0.15 * fall; kL += 1.6 * slump + 0.3 * fall; kR += 1.3 * slump + 0.2 * fall;
    R.legL.rotation.set(tL, 0, -Math.max(0, s) * side + 0.04 * K.aim);
    R.legR.rotation.set(tR, 0, -Math.max(0, -s) * side - 0.04 * K.aim);
    R.kneeL.rotation.x = kL; R.kneeR.rotation.x = kR;
    // ---- body: bounce on each step, lean into the run and the strafe
    const bob = (Math.abs(s) - 0.5) * 0.05 * K.move * (1 - air) * (1 + 0.6 * K.sprint);
    const lean = (0.05 * K.move * dirF + 0.2 * K.sprint) * (1 - air * 0.5);
    R.body.position.set(0, bob - squat * 0.22 - 0.04 * K.aim - 0.33 * slump + 0.16 * fall - 0.55 * rs - 0.04 * inj, -0.25 * fall);
    R.body.rotation.set(lean * (1 - fall) - 1.48 * fall + Math.PI * 2 * ease(ru) * (this.rollT > 0 ? 1 : 0) + 0.12 * inj, 0, -dirS * 0.06 * K.move + Math.sin(ph) * 0.07 * inj * K.move);
    // ---- torso: turn for the stance, counter the hips, follow the aim a little, breathe, flinch
    const blade = H.blade * (1 - 0.7 * K.sprint) * (1 - 0.6 * K.relax) * (1 - fall);
    R.hips.rotation.set(0, s * 0.12 * amp + blade * 0.35, 0);
    R.spine.rotation.set(-pitch * 0.3 * (1 - K.sprint) + breathe * 0.012 - hurt * 0.2 - kick * 0.03 + 0.1 * K.sprint, blade - s * 0.1 * amp, hurt * 0.12 * this.hurtSide, 'YXZ');
    R.spine.position.y = S.spine + breathe * 0.004;
    // ---- head: level with the aim, cheek on the stock when aiming a long gun, looks around on the main page
    const look = title ? 1 : 0;
    R.head.rotation.set(-pitch * 0.45 + (pistol ? 0.03 : 0.12) * K.aim - hurt * 0.25 + 0.45 * fall + look * Math.sin(t * 0.5) * 0.06, -blade + look * Math.sin(t * 0.37) * 0.35 * (title && title.ready ? 0.5 : 1), (pistol ? 0 : 0.1) * K.aim, 'YXZ');
    this.eyesStep(dt, title, dead);
    // ---- the gun: blend the holds, swing it about the shoulders with the aim, add recoil and breathing
    for (let i = 0; i < 6; i++) _h[i] = H.hip[i];
    mix(_h, H.aim, ease(K.aim)); mix(_h, H.sprint, K.sprint * (1 - K.aim)); mix(_h, H.reload, K.reload); mix(_h, H.low, low); mix(_h, H.relax, Math.max(K.relax, Math.min(1, dying * 3)));
    if (ms) { _h[2] += 0.22 * ms; _h[0] += 0.12 * ms; _h[3] -= 0.5 * ms; _h[4] -= 0.7 * ms; } // a slash: the gun hand sweeps out and across
    if (rs) mix(_h, H.low, rs);
    if (em && em.name === 'cheer') mix(_h, CHEER, ek); // the gun held up high
    const swing = pitch * (1 - 0.7 * K.sprint) * (1 - K.relax) * (1 - K.reload * 0.5);
    _o.set(_h[0], _h[1] + breathe * 0.004 * (1 - 0.6 * K.aim), _h[2] - kick * 0.12).applyAxisAngle(_X, -swing);
    const M = R.gunMount;
    M.position.set(_o.x, PIVOT_Y + _o.y, _o.z);
    M.rotation.set(-swing + _h[3] - lean * (1 - K.relax) - kick * 0.3 - hurt * 0.15, _h[4], _h[5], 'YXZ');
    const P = this.anim.pose, pg = this.gun.userData.pose;
    pg.position.set(P.x, P.y, P.z); pg.rotation.set(P.rx, P.ry, P.rz);
    // ---- arms: both fists to the gun (the support hand lets go while lowered, sprinting with a pistol, relaxed or dying)
    R.spine.updateMatrix(); M.updateMatrix(); this.gun.updateMatrix(); pg.updateMatrix(); this.M.root.updateMatrix();
    _m.multiplyMatrices(M.matrix, this.gun.matrix).multiply(pg.matrix).multiply(this.M.root.matrix);
    _m.premultiply(_inv.copy(R.spine.matrix).invert()); // gun model space to spine space
    _tR.set(0, -0.012, 0.005).applyMatrix4(_m);
    _tL.copy(this.anim.left); if (pistol) { _tL.x -= 0.03; _tL.y -= 0.02; } // the support hand wraps the firing hand
    _tL.applyMatrix4(_m);
    const off = Math.max(low * 0.85, pistol ? Math.max(K.sprint * (1 - K.aim), K.relax) : 0, Math.min(1, dying * 2.5));
    if (off > 0) { _rest.set(S.shoulderX + 0.06, S.shoulderY - S.spine - 0.58, 0.06 + 0.05 * breathe); _tL.lerp(_rest, off); }
    // emotes (the main page): the free hand waves, salutes or punches the air
    if (ek) {
      const top = S.shoulderY - S.spine, et = em.t;
      if (em.name === 'wave') _rest.set(S.shoulderX + 0.22 + Math.sin(et * 11) * 0.09, top + 0.36, 0.08);
      else if (em.name === 'salute') _rest.set(0.07, top + 0.3, 0.14);
      else _rest.set(S.shoulderX + 0.08, top + 0.5 + Math.abs(Math.sin(et * 6)) * 0.06, 0.05);
      _tL.lerp(_rest, ek);
    }
    const longAim = pistol ? 0 : K.aim;
    _poleR.set(-0.75 - 0.25 * longAim, -0.7 + 0.35 * longAim, -0.3);
    _poleL.set(pistol ? 0.5 : 0.25, -1, pistol ? 0 : 0.15);
    if (ek) _poleL.lerp(_X, ek * 0.6); // a raised arm keeps its elbow out to the side
    reach(R.armR, R.elbowR, _tR, _poleR);
    reach(R.armL, R.elbowL, _tL, _poleL);
  }
  // first person: at the eyes with a light head bob; otherwise over the shoulder, kept above the ground and in front of walls
  placeCamera(cam) {
    const cp = Math.cos(this.pitch), dt = this.dt;
    this.dir.set(Math.sin(this.yaw) * cp, Math.sin(this.pitch), Math.cos(this.yaw) * cp);
    const fall = this.hp <= 0 ? ease(this.deathT / 0.9) : 0;
    if (this.view === 'first') {
      const bob = this.onGround ? Math.min(1, this.speed / 5) : 0;
      const dip = Math.max(-0.08, this.land.x * 0.3) - (this.rollT > 0 ? 0.75 * Math.sin((1 - this.rollT / ROLL.time) * Math.PI) : 0); // a small give when landing; down low in a roll
      const fy = this.pos.y; // up the steps the eyes rise smoothly, not a tread at a time
      if (this.eyeY == null || !this.onGround || Math.abs(fy - this.eyeY) > STAIRS.snap) this.eyeY = fy; else this.eyeY += (fy - this.eyeY) * Math.min(1, dt * STAIRS.ease);
      this.camPos.set(this.pos.x, this.eyeY + EYE + (Math.abs(Math.cos(this.walkT)) - 0.5) * 0.045 * bob + dip - (EYE - 0.32) * fall, this.pos.z);
      cam.position.copy(this.camPos);
      cam.lookAt(this.camPos.x + this.dir.x * 20, this.camPos.y + this.dir.y * 20 + 6 * fall, this.camPos.z + this.dir.z * 20);
      if (fall > 0) cam.rotateZ(0.5 * fall); // killed: down to the ground, the view tips over
      if (this.rollT > 0) cam.rotateZ(0.12 * Math.sin((1 - this.rollT / ROLL.time) * Math.PI) * (this.rollX * Math.cos(this.yaw) - this.rollZ * Math.sin(this.yaw) > 0 ? -1 : 1));
      this.camBack = 0;
      return;
    }
    const rx = -Math.cos(this.yaw), rz = Math.sin(this.yaw);
    // the height follows smoothly (jumps, landings, steps) so the view does not jolt; the side offset and the aim stay exact
    const ty = this.pos.y + CAM_UP - 0.7 * fall;
    if (this.camY === null || Math.abs(ty - this.camY) > 3) this.camY = ty;
    else this.camY += (ty - this.camY) * Math.min(1, dt * 12);
    this.pivot.set(this.pos.x + rx * CAM_SIDE, this.camY, this.pos.z + rz * CAM_SIDE);
    if (this.houses) { // keep the shoulder offset inside the room
      _d.set(rx, 0, rz); const t = this.houses.rayHit({ x: this.pos.x, y: this.pivot.y, z: this.pos.z }, _d, 0, CAM_SIDE + 0.25);
      if (t >= 0) this.pivot.set(this.pos.x + rx * Math.max(0, t - 0.25), this.pivot.y, this.pos.z + rz * Math.max(0, t - 0.25));
    }
    let back = CAM_BACK;
    _d.copy(this.dir).negate();
    if (this.houses) { const t = this.houses.rayHit(this.pivot, _d, 0, CAM_BACK + 0.3); if (t >= 0) back = Math.max(0.6, t - 0.3); }
    if (this.ground.ray) { const t = this.ground.ray(this.pivot, _d, 0, back + 0.3); if (t >= 0) back = Math.max(0.6, Math.min(back, t - 0.3)); } // a hill behind
    // pull in at once (never through a wall), ease back out
    this.camBackS = back < this.camBackS ? back : this.camBackS + (back - this.camBackS) * Math.min(1, dt * 6);
    this.camPos.copy(this.pivot).addScaledVector(this.dir, -this.camBackS);
    const gh = this.ground.height(this.camPos.x, this.camPos.z) + 0.4;
    if (this.camPos.y < gh) this.camPos.y = gh;
    cam.position.copy(this.camPos);
    cam.lookAt(this.pivot.x + this.dir.x * 20, this.pivot.y + this.dir.y * 20, this.pivot.z + this.dir.z * 20);
    this.camBack = this.camBackS;
    this.rig.body.visible = this.camBackS > 1.0; // squeezed against a wall: do not fill the screen with the back of the head
  }
  muzzleWorld(out) { return this.gun.userData.muzzle.getWorldPosition(out); }
  damage(n) { if (this.hp <= 0) return; this.hp = Math.max(0, this.hp - n); this.hurtT = 0.35; this.hurtSide = Math.random() < 0.5 ? -1 : 1; }
}
