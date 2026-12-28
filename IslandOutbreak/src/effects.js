// Pooled visual effects: particles (one instanced mesh), bullet tracers, the muzzle flash, muzzle smoke,
// bullet impacts (dust, chips or splinters, and a scorched hole in the ground) and spent casings (brass and red
// shotgun shells) that bounce on the ground. Nothing is allocated per shot.
import * as THREE from 'three';
import { gunMaterials, flashTexture } from './gunModels.js';

const CASE = { brass: { n: 40, r: 0.0065, len: 0.03 }, shell: { n: 12, r: 0.0125, len: 0.07 } }; // a little larger than real, to read at a distance

const MAXP = 400, MAXS = 40, MAXH = 32;
// a particle near the eye is drawn smaller, and not at all within hide (m): a chip of a hit a metre away that flies at
// the camera would cover half the view (seen in the promo capture as big brown squares round the crosshair)
export const NEAR = { hide: 0.4, full: 1.5 };
// tracers by gun: streak length (m), thickness, how fast the streak flies (m/s), colour; every: one in n rounds shows
const TRACER = { crossbow: { len: 0.8, w: 0.026, speed: 110, col: 0xc8a070 }, pistol: { len: 2.5, w: 0.03, speed: 260, col: 0xffe0a0 }, smg: { len: 2.2, w: 0.028, speed: 280, col: 0xffd890, every: 2 }, shotgun: { len: 1.4, w: 0.022, speed: 220, col: 0xffd6a0 }, rifle: { len: 5, w: 0.04, speed: 340, col: 0xfff2c0 }, turret: { len: 2.5, w: 0.03, speed: 260, col: 0xfff1a0 } };
// the third-person muzzle flash: size (m) by gun
const FLASH = { crossbow: 0, flamer: 0, pistol: 0.42, smg: 0.36, shotgun: 0.75, rifle: 0.6, turret: 0.4 };
const _up = new THREE.Vector3(0, 1, 0), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _c = new THREE.Color(), _e = new THREE.Euler(), _dq = new THREE.Quaternion();

export class Effects {
  constructor(scene) {
    this.scene = scene;
    const geo = new THREE.BoxGeometry(1, 1, 1);
    this.pm = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color: 0xffffff }), MAXP);
    this.pm.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.pm.frustumCulled = false;
    this.pm.count = 0;
    scene.add(this.pm);
    this.parts = [];
    for (let i = 0; i < MAXP; i++) this.parts.push({ on: false, p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0, max: 1, size: 0.1, grow: 0, grav: 0, col: new THREE.Color() });
    this.next = 0;
    // tracers: thin stretched boxes
    this.tracers = [];
    const tg = new THREE.BoxGeometry(1, 1, 1); tg.translate(0, 0, 0.5);
    for (let i = 0; i < 20; i++) {
      const m = new THREE.Mesh(tg, new THREE.MeshBasicMaterial({ color: 0xfff1a0, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending }));
      m.visible = false; m.userData = { from: new THREE.Vector3(), dir: new THREE.Vector3(), len: 0, d: 0, streak: 1, speed: 1 }; scene.add(m); this.tracers.push(m);
    }
    this.ti = 0; this.tn = 0;
    this.gun = null; // the gun firing right now (set by the game around a shot): picks the tracer, flash and impact style
    this.onImpact = null; // (pos, wood): the sound of a bullet hitting the ground or a wall
    this.flash = new THREE.PointLight(0xffc860, 0, 9, 2);
    scene.add(this.flash);
    const ft = flashTexture();
    this.flashMesh = ft ? new THREE.Sprite(new THREE.SpriteMaterial({ map: ft, color: 0xffe0a8, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }))
      : new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), new THREE.MeshBasicMaterial({ color: 0xffe27a }));
    this.flashMesh.visible = false; scene.add(this.flashMesh);
    this.flashT = 0;
    // bullet holes: small dark scorches in the ground that fade out
    this.holes = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 7).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x1a1510, transparent: true, opacity: 0.75, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), MAXH);
    this.holes.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.holes.frustumCulled = false; this.holes.count = 0; scene.add(this.holes);
    this.holeList = []; for (let i = 0; i < MAXH; i++) this.holeList.push({ on: false, p: new THREE.Vector3(), s: 0.05, a: 0, life: 0 });
    this.hi = 0;
    // casings: per kind an instanced body (and for shells a brass head)
    const M = gunMaterials(), cyl = (r, l, z) => new THREE.CylinderGeometry(r, r, l, 8).rotateX(Math.PI / 2).translate(0, 0, z);
    this.cases = {};
    for (const [kind, C] of Object.entries(CASE)) {
      const meshes = kind === 'brass' ? [new THREE.InstancedMesh(cyl(C.r, C.len, 0), M.brass, C.n)]
        : [new THREE.InstancedMesh(cyl(C.r, C.len * 0.75, -C.len * 0.125), M.shell, C.n), new THREE.InstancedMesh(cyl(C.r * 1.08, C.len * 0.25, C.len * 0.375), M.brass, C.n)];
      for (const m of meshes) { m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.frustumCulled = false; m.count = 0; m.castShadow = false; scene.add(m); }
      const list = []; for (let i = 0; i < C.n; i++) list.push({ on: false, p: new THREE.Vector3(), v: new THREE.Vector3(), q: new THREE.Quaternion(), w: new THREE.Vector3(), life: 0, rest: false });
      this.cases[kind] = { meshes, list, next: 0, C };
    }
    this.ground = null; // set by the game: casings land on it
    this.eye = null; // the camera's position, set by the game: particles shrink near it (NEAR)
    this.lightOnly = false; // first person draws its own flash on the gun: the world only gets the light
    this.blood = true; // Settings > Blood: off turns blood into dust and leaves no splats
    // ground splats: flat discs on the ground (blood, acid, goo), pooled in one instanced mesh
    const sg = new THREE.CircleGeometry(1, 9).rotateX(-Math.PI / 2);
    this.splats = new THREE.InstancedMesh(sg, new THREE.MeshLambertMaterial({ color: 0xffffff, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), MAXS);
    this.splats.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.splats.frustumCulled = false; this.splats.count = 0; this.splats.receiveShadow = true;
    this.splats.setColorAt(0, _c.set(0xffffff)); scene.add(this.splats);
    this.splatList = []; for (let i = 0; i < MAXS; i++) this.splatList.push({ on: false, p: new THREE.Vector3(), s: 1, sz: 1, a: 0, life: 0, col: new THREE.Color() });
    this.si = 0;
    // shockwave rings for explosions and the boss
    this.rings = [];
    const rg = new THREE.RingGeometry(0.82, 1, 36).rotateX(-Math.PI / 2);
    for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(rg, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); m.visible = false; m.userData = { t: 0, max: 0.4, r: 1 }; scene.add(m); this.rings.push(m); }
    this.ri = 0;
  }
  // a bullet hit on a zombie: blood (or dust), a mist, sparks for a headshot, more for a kill; kind tints it
  hit(pos, dir, o = {}) {
    const blood = this.blood, k = o.kind;
    const col = k === 'spitter' ? 0x86c83a : k === 'bloater' ? 0xc6bc3a : blood ? 0x7a1010 : 0x4a3d30, dark = blood && !k ? 0x4a0808 : col;
    const n = (o.head ? 12 : 7) + (o.kill ? 8 : 0);
    this.burst(pos, n, col, { speed: o.head ? 4.5 : 3.2, life: 0.5, size: 0.07, dir, jitter: 0.3, grav: 12 });
    this.burst(pos, o.head ? 3 : 1, dark, { speed: 0.8, life: 0.22, size: 0.08, grow: 0.7, grav: 0, dir, jitter: 0.2 });
    if (o.head) this.burst(pos, 8, 0xfff0c0, { speed: 5.5, life: 0.14, size: 0.045, grav: 0 }); // the crack of a headshot
    if (k === 'boss') { this.burst(pos, 6, 0x3a3442, { speed: 4, life: 0.5, size: 0.09, dir }); this.burst(pos, 5, 0xd84aff, { speed: 3, life: 0.3, size: 0.05, grav: 0 }); } // chips of its plates
    if ((blood || k === 'spitter' || k === 'bloater') && this.ground && (o.kill || Math.random() < 0.3)) {
      const x = pos.x + (dir ? dir.x * 0.6 : 0), z = pos.z + (dir ? dir.z * 0.6 : 0);
      this.splat(x, z, (o.kill ? 0.45 : 0.25) * (0.7 + Math.random() * 0.6), k === 'spitter' ? 0x5e9a26 : k === 'bloater' ? 0x8e8a2a : 0x4e0a0a);
    }
  }
  splat(x, z, size, color, life = 10) {
    if (!this.ground) return;
    const S = this.splatList[this.si]; this.si = (this.si + 1) % MAXS;
    S.on = true; S.p.set(x, this.ground.height(x, z) + 0.025, z); S.s = size; S.sz = size * (0.6 + Math.random() * 0.6); S.a = Math.random() * 6; S.life = S.max = life; S.col.set(color);
  }
  shockwave(pos, radius, color, dur = 0.4) {
    const m = this.rings[this.ri]; this.ri = (this.ri + 1) % this.rings.length;
    m.position.set(pos.x, (this.ground ? this.ground.height(pos.x, pos.z) : pos.y) + 0.15, pos.z);
    m.material.color.set(color); m.material.opacity = 0.9; m.userData.t = 0; m.userData.max = dur; m.userData.r = radius; m.scale.setScalar(0.1); m.visible = true;
  }
  // a short coloured light (explosions, the boss's phase change)
  flashAt(pos, intensity, color, dur = 0.12) {
    this.flash.position.copy(pos); this.flash.color.set(color); this.flash.intensity = intensity; this.flash.distance = 18; this.flashT = dur;
  }
  // a spent casing thrown from pos with velocity vel (world units)
  casing(kind, pos, vel) {
    const K = this.cases[kind] || this.cases.brass, c = K.list[K.next]; K.next = (K.next + 1) % K.list.length;
    c.on = true; c.rest = false; c.life = 4; c.p.copy(pos); c.v.copy(vel);
    c.q.setFromEuler(_e.set(Math.random() * 6, Math.random() * 6, 0)); c.w.set((Math.random() - 0.5) * 30, (Math.random() - 0.5) * 30, (Math.random() - 0.5) * 30);
  }
  // a thin grey puff that drifts up from the muzzle
  muzzleSmoke(pos, dir, n = 3) { this.burst(pos, n, 0xa8a8a0, { speed: 0.4, up: 0.8, life: 0.55, size: 0.028, grow: 2.2, grav: -0.8, jitter: 0.12, dir }); }
  burst(pos, n, color, o = {}) {
    for (let k = 0; k < n; k++) {
      const P = this.parts[this.next]; this.next = (this.next + 1) % MAXP;
      P.on = true; P.near = true; P.p.copy(pos);
      const sp = o.speed ?? 3;
      P.v.set((Math.random() - 0.5) * 2, Math.random() * (o.up ?? 1.2), (Math.random() - 0.5) * 2).normalize().multiplyScalar(sp * (0.4 + Math.random() * 0.8));
      if (o.dir) P.v.addScaledVector(o.dir, sp * 0.6);
      P.max = P.life = (o.life ?? 0.6) * (0.6 + Math.random() * 0.6);
      P.size = (o.size ?? 0.12) * (0.6 + Math.random() * 0.8);
      P.grow = o.grow ?? 0; P.grav = o.grav ?? 9;
      P.col.set(color); if (o.jitter) P.col.offsetHSL(0, 0, (Math.random() - 0.5) * o.jitter);
    }
  }
  // the flamethrower's jet: hot yellow at the nozzle, orange and red further out, rising and swelling as it goes
  flame(pos, dir, reach = 8) {
    for (let k = 0; k < 4; k++) {
      const P = this.parts[this.next]; this.next = (this.next + 1) % MAXP;
      P.on = true; P.near = false; P.p.copy(pos).addScaledVector(dir, 0.4 + Math.random() * 0.4); // a little out from the nozzle, so it never fills the view
      const sp = reach * (1.7 + Math.random() * 0.6);
      P.v.copy(dir).multiplyScalar(sp); P.v.x += (Math.random() - 0.5) * 2.2; P.v.y += (Math.random() - 0.3) * 1.6; P.v.z += (Math.random() - 0.5) * 2.2;
      P.max = P.life = 0.32 + Math.random() * 0.18; P.size = 0.05 + Math.random() * 0.04; P.grow = 3 + Math.random() * 1.5; P.grav = -4;
      P.col.setHex(k === 0 ? 0xfff0a0 : k === 1 ? 0xffb030 : k === 2 ? 0xff7a18 : 0xd8401a);
    }
    this.flash.position.copy(pos).addScaledVector(dir, 1.5); this.flash.intensity = 3; this.flash.color.set(0xff9a3a); this.flash.distance = 10; this.flashT = 0.07;
  }
  smoke(pos, color = 0x7ad35a) { this.burst(pos, 18, color, { speed: 1.6, up: 2, life: 0.9, size: 0.35, grow: 1.4, grav: -1.5, jitter: 0.2 }); }
  // a glowing streak that flies from the muzzle to where the bullet stopped
  tracer(from, to) {
    const S = TRACER[this.gun] || TRACER.turret;
    if (S.every && this.tn++ % S.every) return;
    const len = from.distanceTo(to); if (len < 0.5) return;
    const m = this.tracers[this.ti], u = m.userData; this.ti = (this.ti + 1) % this.tracers.length;
    u.from.copy(from); u.dir.subVectors(to, from).divideScalar(len); u.len = len; u.d = 0; u.streak = Math.min(S.len, len); u.speed = S.speed; u.w = S.w;
    m.position.copy(from); m.lookAt(to); m.scale.set(S.w, S.w, 0.001);
    m.material.color.setHex(S.col); m.material.opacity = 0.95; m.visible = true;
  }
  muzzle(pos) {
    this.flash.position.copy(pos); this.flash.intensity = 6; this.flash.color.set(0xffc860); this.flash.distance = 9;
    const F = this.flashMesh, s = (FLASH[this.gun] || FLASH.turret) * (0.8 + Math.random() * 0.4);
    F.position.copy(pos); F.visible = !this.lightOnly;
    if (F.isSprite) { F.scale.set(s, s, s); F.material.rotation = Math.random() * Math.PI * 2; } else F.rotation.set(Math.random() * 3, Math.random() * 3, 0);
    this.flashT = 0.05;
  }
  // a bullet stopped by the ground (dust, chips and a hole) or a wall (splinters); p: the pellet (one sound a shot)
  impact(pos, wood, p = 0) {
    if (wood) { this.burst(pos, 6, 0x8a5a36, { speed: 3.2, life: 0.45, size: 0.05, grav: 10, jitter: 0.3 }); this.burst(pos, 2, 0xb8a080, { speed: 0.6, life: 0.5, size: 0.08, grow: 1.6, grav: -0.4 }); }
    else {
      this.burst(pos, 4, 0x6e5e44, { speed: 3.4, up: 2.2, life: 0.5, size: 0.045, grav: 12, jitter: 0.3 }); // chips of dirt
      this.burst(pos, p ? 1 : 3, 0xb4a27c, { speed: 0.9, up: 1.6, life: 0.45, size: 0.05, grow: 1.6, grav: -0.6, jitter: 0.15 }); // a dust puff
      const H = this.holeList[this.hi]; this.hi = (this.hi + 1) % MAXH;
      H.on = true; H.p.set(pos.x, (this.ground ? this.ground.height(pos.x, pos.z) : pos.y) + 0.02, pos.z); H.s = 0.035 + Math.random() * 0.025; H.a = Math.random() * 6; H.life = 8;
    }
    if (p === 0 && this.onImpact) this.onImpact(pos, wood);
  }
  update(dt) {
    let n = 0;
    for (const P of this.parts) {
      if (!P.on) continue;
      P.life -= dt;
      if (P.life <= 0) { P.on = false; continue; }
      P.v.y -= P.grav * dt; P.p.addScaledVector(P.v, dt); P.v.multiplyScalar(1 - 1.5 * dt);
      const k = P.life / P.max; let s = P.size * (P.grow ? 1 + (1 - k) * P.grow : Math.min(1, k * 2));
      if (P.near && this.eye) { const d = P.p.distanceTo(this.eye); if (d < NEAR.full) { if (d <= NEAR.hide) continue; s *= (d - NEAR.hide) / (NEAR.full - NEAR.hide); } }
      _m.compose(P.p, _q, _s.set(s, s, s));
      this.pm.setMatrixAt(n, _m); this.pm.setColorAt(n, P.col); n++;
    }
    this.pm.count = n;
    this.pm.instanceMatrix.needsUpdate = true;
    if (this.pm.instanceColor) this.pm.instanceColor.needsUpdate = true;
    for (const m of this.tracers) {
      if (!m.visible) continue;
      const u = m.userData; u.d += u.speed * dt;
      if (u.d - u.streak >= u.len) { m.visible = false; continue; } // the whole streak has reached the end
      const head = Math.min(u.d, u.len), tail = Math.max(0, u.d - u.streak);
      m.position.copy(u.from).addScaledVector(u.dir, tail); m.scale.z = Math.max(0.001, head - tail);
      m.material.opacity = 0.95 * (u.d > u.len ? Math.max(0, 1 - (u.d - u.len) / u.streak) : 1);
    }
    n = 0;
    for (const H of this.holeList) {
      if (!H.on) continue;
      H.life -= dt; if (H.life <= 0) { H.on = false; continue; }
      const s = H.s * Math.min(1, H.life * 0.5);
      _m.compose(H.p, _q.setFromAxisAngle(_up, H.a), _s.set(s, 1, s)); this.holes.setMatrixAt(n++, _m);
    }
    this.holes.count = n; if (n) this.holes.instanceMatrix.needsUpdate = true;
    if (this.flashT > 0) { this.flashT -= dt; if (this.flashT <= 0) { this.flash.intensity = 0; this.flashMesh.visible = false; } }
    this.updateCases(dt);
    n = 0;
    for (const S of this.splatList) {
      if (!S.on) continue;
      S.life -= dt; if (S.life <= 0) { S.on = false; continue; }
      const k = Math.min(1, S.life, (S.max - S.life) * 12 + 0.3); // grows in fast, shrinks away at the end
      _m.compose(S.p, _q.setFromAxisAngle(_up, S.a), _s.set(S.s * k, 1, S.sz * k));
      this.splats.setMatrixAt(n, _m); this.splats.setColorAt(n, S.col); n++;
    }
    this.splats.count = n;
    if (n) { this.splats.instanceMatrix.needsUpdate = true; this.splats.instanceColor.needsUpdate = true; }
    for (const m of this.rings) {
      if (!m.visible) continue;
      const u = m.userData; u.t += dt; const k = u.t / u.max;
      if (k >= 1) { m.visible = false; continue; }
      m.scale.setScalar(Math.max(0.1, u.r * (1 - (1 - k) * (1 - k)))); m.material.opacity = 0.9 * (1 - k);
    }
  }
  updateCases(dt) {
    for (const K of Object.values(this.cases)) {
      let n = 0;
      for (const c of K.list) {
        if (!c.on) continue;
        c.life -= dt;
        if (c.life <= 0) { c.on = false; continue; }
        if (!c.rest) {
          c.v.y -= 14 * dt; c.p.addScaledVector(c.v, dt);
          const wl = c.w.length(); if (wl > 1e-3) { _dq.setFromAxisAngle(_p.copy(c.w).divideScalar(wl), wl * dt); c.q.premultiply(_dq); }
          const gy = this.ground ? this.ground.height(c.p.x, c.p.z) + K.C.r : -1e9;
          if (c.p.y < gy) { // bounce, lose most of the energy, settle lying on its side
            c.p.y = gy;
            if (Math.abs(c.v.y) < 0.6) { c.rest = true; c.q.setFromEuler(_e.set(0, Math.random() * 6, Math.random() * 6)); } // the axis is Z: lying flat
            else { c.v.y = -c.v.y * 0.35; c.v.x *= 0.5; c.v.z *= 0.5; c.w.multiplyScalar(0.5); }
          }
        }
        const s = Math.min(1, c.life * 2);
        _m.compose(c.p, c.q, _s.set(s, s, s));
        for (const m of K.meshes) m.setMatrixAt(n, _m);
        n++;
      }
      for (const m of K.meshes) { m.count = n; if (n) m.instanceMatrix.needsUpdate = true; }
    }
  }
  // particles are unlit: dim them at night so dust and smoke do not glow (sparks stay bright enough)
  setLight(k) { this.pm.material.color.setScalar(k); }
  clear() { for (const S of this.splatList) S.on = false; this.splats.count = 0; for (const m of this.rings) m.visible = false; for (const P of this.parts) P.on = false; for (const m of this.tracers) m.visible = false; for (const H of this.holeList) H.on = false; this.holes.count = 0; this.pm.count = 0; for (const K of Object.values(this.cases)) { for (const c of K.list) c.on = false; for (const m of K.meshes) m.count = 0; } }
}
