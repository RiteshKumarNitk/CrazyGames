// The survivor: the player's avatar, movement on the island and in houses, jump, sprint,
// and the camera: first person (eyes) or over the shoulder (slides in front of walls).
import * as THREE from 'three';
import { buildSurvivorRig, disposeRig } from './survivorModel.js';
import { buildGun } from './characters.js';
import { GunAnimator } from './viewmodel.js';

const WALK = 5.2, SPRINT = 8.2, GRAV = 22, JUMP_V = 7.5, RADIUS = 0.35;
const CAM_BACK = 4.0, CAM_UP = 1.75, CAM_SIDE = 0.85, EYE = 1.62;
const _d = new THREE.Vector3();

export class Player {
  constructor(scene, ground, houses = null, avatar = null) {
    this.scene = scene; this.ground = ground; this.houses = houses;
    this.gunId = null; this.onEject = null; // (kind, anchor): a casing leaves the third-person gun
    this.view = 'third'; this.speed = 0; this.landed = false;
    this.makeGun('pistol');
    this.setAvatar(avatar);
    this.pos = new THREE.Vector3(); this.vel = new THREE.Vector3();
    this.yaw = 0; this.pitch = 0;
    this.maxHp = 100; this.hp = 100; this.speedMul = 1;
    this.onGround = true; this.walkT = 0; this.recoil = 0; this.hurtT = 0; this.idleT = 0;
    this.dir = new THREE.Vector3(); this.camPos = new THREE.Vector3(); this.pivot = new THREE.Vector3();
  }
  setAvatar(avatar) {
    const old = this.rig;
    this.rig = buildSurvivorRig(avatar, { shadow: true });
    this.rig.hand.add(this.gun);
    if (old) { this.rig.root.position.copy(old.root.position); this.rig.root.rotation.copy(old.root.rotation); this.rig.root.visible = old.root.visible; this.scene.remove(old.root); disposeRig(old); }
    this.scene.add(this.rig.root);
  }
  makeGun(id) {
    this.gun = buildGun(id); this.gunId = id;
    this.anim = new GunAnimator(this.gun.userData.model);
    this.anim.onEject = (kind) => this.onEject && this.onEject(kind, this.gun.userData.eject);
  }
  setGun(id) {
    if (id === this.gunId) return;
    this.rig.hand.remove(this.gun); this.makeGun(id); this.rig.hand.add(this.gun);
  }
  // the third-person gun's moving parts (slide, pump, magazine) follow the weapon
  animateGun(dt, w) { if (this.rig.root.visible) this.anim.update(dt, w); }
  spawn(x, z, yaw) {
    this.pos.set(x, this.ground.height(x, z), z); this.vel.set(0, 0, 0);
    this.yaw = yaw; this.pitch = -0.08; this.hp = this.maxHp; this.onGround = true; this.hurtT = 0;
  }
  forward(out) { return out.set(Math.sin(this.yaw), 0, Math.cos(this.yaw)); }
  // input: { mx, mz } in -1..1 (mz forward), sprint, jump
  update(dt, inp) {
    const G = this.ground;
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw), rx = -fz, rz = fx;
    let mx = inp.mx, mz = inp.mz; const ml = Math.hypot(mx, mz); if (ml > 1) { mx /= ml; mz /= ml; }
    const wading = G.wading(this.pos.x, this.pos.z);
    const speed = (inp.sprint && mz > 0.2 && !wading ? SPRINT : WALK) * (wading ? 0.55 : 1) * this.speedMul;
    const wx = (fx * mz + rx * mx) * speed, wz = (fz * mz + rz * mx) * speed;
    const k = this.onGround ? 14 : 3; // quick on the ground, little air control
    this.vel.x += (wx - this.vel.x) * Math.min(1, k * dt);
    this.vel.z += (wz - this.vel.z) * Math.min(1, k * dt);
    // move axis by axis so the player slides along deep water and the island edge
    const nx = this.pos.x + this.vel.x * dt; if (G.walkable(nx, this.pos.z)) this.pos.x = nx; else this.vel.x = 0;
    const nz = this.pos.z + this.vel.z * dt; if (G.walkable(this.pos.x, nz)) this.pos.z = nz; else this.vel.z = 0;
    if (this.houses) this.houses.collide(this.pos, RADIUS, this.pos.y);
    if (inp.jump && this.onGround) { this.vel.y = JUMP_V; this.onGround = false; }
    this.vel.y -= GRAV * dt; this.pos.y += this.vel.y * dt;
    const h = G.height(this.pos.x, this.pos.z);
    const was = this.onGround, fall = this.vel.y;
    if (this.pos.y <= h) { this.pos.y = h; this.vel.y = 0; this.onGround = true; }
    else if (this.onGround && this.pos.y - h < 0.6 && this.vel.y <= 0) this.pos.y = h; // walk down slopes and porch steps
    else this.onGround = false;
    this.landed = !was && this.onGround && fall < -4;
    // animation
    const sp = Math.hypot(this.vel.x, this.vel.z); this.speed = sp;
    this.walkT += dt * sp * 1.7;
    const sw = Math.sin(this.walkT) * Math.min(1, sp / 4) * 0.8;
    const R = this.rig;
    R.legL.rotation.x = this.onGround ? sw : -0.6; R.legR.rotation.x = this.onGround ? -sw : 0.3;
    R.root.position.copy(this.pos);
    R.root.rotation.y = this.yaw;
    R.body.position.y = this.onGround ? Math.abs(Math.cos(this.walkT)) * Math.min(1, sp / 4) * 0.06 : 0;
    // both arms hold the pistol forward and follow the aim pitch
    this.recoil = Math.max(0, this.recoil - dt * 8);
    const aim = -Math.PI / 2 - this.pitch * 0.9;
    R.armR.rotation.set(aim - this.recoil * 0.22, 0, 0);
    R.armL.rotation.set(aim + 0.1, 0, -0.5); // left hand reaches across to the pistol
    R.head.rotation.set(-this.pitch * 0.5, 0, 0);
    this.hurtT = Math.max(0, this.hurtT - dt);
  }
  // relaxed pose for the main page: breathing, looking around, gun lowered; ready: both hands on the gun at low ready
  idle(dt, ready = false) {
    this.idleT += dt;
    const R = this.rig, t = this.idleT;
    R.root.position.copy(this.pos); R.root.rotation.y = this.yaw;
    R.legL.rotation.x = 0; R.legR.rotation.x = 0; R.body.position.y = Math.sin(t * 1.6) * 0.008;
    if (ready) { R.armR.rotation.set(-0.85 + Math.sin(t * 1.6) * 0.025, 0, 0.04); R.armL.rotation.set(-0.95 + Math.sin(t * 1.6 + 1) * 0.025, 0, -0.55); }
    else { R.armR.rotation.set(-0.25 + Math.sin(t * 1.6) * 0.03, 0, 0.12); R.armL.rotation.set(Math.sin(t * 1.6 + 1) * 0.03, 0, -0.1); }
    R.head.rotation.set(Math.sin(t * 0.5) * 0.06, Math.sin(t * 0.37) * 0.35, 0);
  }
  // first person: at the eyes with a light head bob; otherwise over the shoulder, kept above the ground and in front of walls
  placeCamera(cam) {
    const cp = Math.cos(this.pitch);
    this.dir.set(Math.sin(this.yaw) * cp, Math.sin(this.pitch), Math.cos(this.yaw) * cp);
    if (this.view === 'first') {
      const bob = this.onGround ? Math.min(1, this.speed / 5) : 0;
      this.camPos.set(this.pos.x, this.pos.y + EYE + (Math.abs(Math.cos(this.walkT)) - 0.5) * 0.045 * bob, this.pos.z);
      cam.position.copy(this.camPos);
      cam.lookAt(this.camPos.x + this.dir.x * 20, this.camPos.y + this.dir.y * 20, this.camPos.z + this.dir.z * 20);
      this.camBack = 0;
      return;
    }
    const rx = -Math.cos(this.yaw), rz = Math.sin(this.yaw);
    this.pivot.set(this.pos.x + rx * CAM_SIDE, this.pos.y + CAM_UP, this.pos.z + rz * CAM_SIDE);
    if (this.houses) { // keep the shoulder offset inside the room
      _d.set(rx, 0, rz); const t = this.houses.rayHit({ x: this.pos.x, y: this.pivot.y, z: this.pos.z }, _d, 0, CAM_SIDE + 0.25);
      if (t >= 0) this.pivot.set(this.pos.x + rx * Math.max(0, t - 0.25), this.pivot.y, this.pos.z + rz * Math.max(0, t - 0.25));
    }
    let back = CAM_BACK;
    if (this.houses) { _d.copy(this.dir).negate(); const t = this.houses.rayHit(this.pivot, _d, 0, CAM_BACK + 0.3); if (t >= 0) back = Math.max(0.6, t - 0.3); }
    this.camPos.copy(this.pivot).addScaledVector(this.dir, -back);
    const gh = this.ground.height(this.camPos.x, this.camPos.z) + 0.4;
    if (this.camPos.y < gh) this.camPos.y = gh;
    cam.position.copy(this.camPos);
    cam.lookAt(this.pivot.x + this.dir.x * 20, this.pivot.y + this.dir.y * 20, this.pivot.z + this.dir.z * 20);
    this.camBack = back;
  }
  muzzleWorld(out) { return this.gun.userData.muzzle.getWorldPosition(out); }
  damage(n) { if (this.hp <= 0) return; this.hp = Math.max(0, this.hp - n); this.hurtT = 0.35; }
}
