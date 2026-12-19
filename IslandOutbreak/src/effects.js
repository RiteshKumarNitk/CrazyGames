// Pooled visual effects: particles (one instanced mesh), bullet tracers and the muzzle flash.
import * as THREE from 'three';

const MAXP = 400;
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _c = new THREE.Color();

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
    for (let i = 0; i < 16; i++) {
      const m = new THREE.Mesh(tg, new THREE.MeshBasicMaterial({ color: 0xfff1a0, transparent: true, opacity: 0.9, depthWrite: false }));
      m.visible = false; m.userData.t = 0; scene.add(m); this.tracers.push(m);
    }
    this.ti = 0;
    this.flash = new THREE.PointLight(0xffc860, 0, 9, 2);
    scene.add(this.flash);
    this.flashMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), new THREE.MeshBasicMaterial({ color: 0xffe27a }));
    this.flashMesh.visible = false; scene.add(this.flashMesh);
    this.flashT = 0;
  }
  burst(pos, n, color, o = {}) {
    for (let k = 0; k < n; k++) {
      const P = this.parts[this.next]; this.next = (this.next + 1) % MAXP;
      P.on = true; P.p.copy(pos);
      const sp = o.speed ?? 3;
      P.v.set((Math.random() - 0.5) * 2, Math.random() * (o.up ?? 1.2), (Math.random() - 0.5) * 2).normalize().multiplyScalar(sp * (0.4 + Math.random() * 0.8));
      if (o.dir) P.v.addScaledVector(o.dir, sp * 0.6);
      P.max = P.life = (o.life ?? 0.6) * (0.6 + Math.random() * 0.6);
      P.size = (o.size ?? 0.12) * (0.6 + Math.random() * 0.8);
      P.grow = o.grow ?? 0; P.grav = o.grav ?? 9;
      P.col.set(color); if (o.jitter) P.col.offsetHSL(0, 0, (Math.random() - 0.5) * o.jitter);
    }
  }
  smoke(pos, color = 0x7ad35a) { this.burst(pos, 18, color, { speed: 1.6, up: 2, life: 0.9, size: 0.35, grow: 1.4, grav: -1.5, jitter: 0.2 }); }
  tracer(from, to) {
    const m = this.tracers[this.ti]; this.ti = (this.ti + 1) % this.tracers.length;
    const len = from.distanceTo(to);
    m.position.copy(from); m.lookAt(to); m.scale.set(0.035, 0.035, len);
    m.visible = true; m.userData.t = 0.07; m.material.opacity = 0.9;
  }
  muzzle(pos) {
    this.flash.position.copy(pos); this.flash.intensity = 6;
    this.flashMesh.position.copy(pos); this.flashMesh.rotation.set(Math.random() * 3, Math.random() * 3, 0); this.flashMesh.visible = true;
    this.flashT = 0.05;
  }
  update(dt) {
    let n = 0;
    for (const P of this.parts) {
      if (!P.on) continue;
      P.life -= dt;
      if (P.life <= 0) { P.on = false; continue; }
      P.v.y -= P.grav * dt; P.p.addScaledVector(P.v, dt); P.v.multiplyScalar(1 - 1.5 * dt);
      const k = P.life / P.max, s = P.size * (P.grow ? 1 + (1 - k) * P.grow : Math.min(1, k * 2));
      _m.compose(P.p, _q, _s.set(s, s, s));
      this.pm.setMatrixAt(n, _m); this.pm.setColorAt(n, P.col); n++;
    }
    this.pm.count = n;
    this.pm.instanceMatrix.needsUpdate = true;
    if (this.pm.instanceColor) this.pm.instanceColor.needsUpdate = true;
    for (const m of this.tracers) if (m.visible) { m.userData.t -= dt; m.material.opacity = Math.max(0, m.userData.t / 0.07) * 0.9; if (m.userData.t <= 0) m.visible = false; }
    if (this.flashT > 0) { this.flashT -= dt; if (this.flashT <= 0) { this.flash.intensity = 0; this.flashMesh.visible = false; } }
  }
  // particles are unlit: dim them at night so dust and smoke do not glow (sparks stay bright enough)
  setLight(k) { this.pm.material.color.setScalar(k); }
  clear() { for (const P of this.parts) P.on = false; for (const m of this.tracers) m.visible = false; this.pm.count = 0; }
}
