// Day and night: blends the light, fog, sky and clouds between a sunny day and a moonlit night,
// and runs the player's flashlight. k = 0 is day, 1 is night; it slides toward the target.
import * as THREE from 'three';

const C = (h) => new THREE.Color(h);
const DAY = { sun: C(0xfff0d6), sunI: 2.9, hemi: C(0xe6f4ff), hemiG: C(0x4f6e38), hemiI: 1.75, fog: C(0xcfe6f2), sky: C(0xffffff), cloud: C(0x9aa7b0), exp: 1.08, near: 45, far: 300 };
const NIGHT = { sun: C(0x7c96e8), sunI: 0.6, hemi: C(0x5a6c9e), hemiG: C(0x1c2a1e), hemiI: 0.72, fog: C(0x0b1422), sky: C(0x16203a), cloud: C(0x161c2a), exp: 0.95, near: 12, far: 95 };
const _c = new THREE.Color(), _v = new THREE.Vector3();

export class DayNight {
  constructor({ scene, sun, hemi, sky, renderer, camera, far }) {
    Object.assign(this, { scene, sun, hemi, sky, renderer, camera });
    this.dayFar = far; this.k = 0; this.target = 0;
    // the moon: a pale disc far away, only at night
    this.moon = new THREE.Mesh(new THREE.CircleGeometry(38, 20), new THREE.MeshBasicMaterial({ color: 0xe8eefc, fog: false, transparent: true, opacity: 0, depthWrite: false }));
    this.moon.renderOrder = -9; scene.add(this.moon);
    // stars: one points cloud on the sky dome
    const pts = [];
    for (let i = 0; i < 500; i++) { const a = Math.random() * Math.PI * 2, y = 0.15 + Math.random() * 0.85, r = Math.sqrt(1 - y * y); pts.push(Math.cos(a) * r * 1700, y * 1700, Math.sin(a) * r * 1700); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    this.stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false, transparent: true, opacity: 0, depthWrite: false }));
    this.stars.renderOrder = -9; scene.add(this.stars);
    // the flashlight rides on the camera and points where it looks
    this.torch = new THREE.SpotLight(0xfff1d0, 0, 55, 0.42, 0.55, 1.2);
    camera.add(this.torch); this.torch.position.set(0.3, -0.25, 0); camera.add(this.torch.target); this.torch.target.position.set(0, 0, -10);
    if (!camera.parent) scene.add(camera);
    this.cloudMats = [];
    if (sky.clouds) sky.clouds.traverse((o) => { if (o.material && !this.cloudMats.includes(o.material)) this.cloudMats.push(o.material); });
    this.apply();
  }
  set(night, instant = false) { this.target = night ? 1 : 0; if (instant) { this.k = this.target; this.apply(); } }
  get night() { return this.k > 0.5; }
  update(dt) {
    if (this.k !== this.target) { const s = Math.sign(this.target - this.k) * dt * 0.3; this.k = Math.abs(this.target - this.k) < Math.abs(s) ? this.target : this.k + s; this.apply(); }
    // moon and stars follow the camera so they stay on the sky
    const cp = this.camera.position;
    this.moon.position.set(cp.x - 700, 900, cp.z + 1200); this.moon.lookAt(cp);
    this.stars.position.set(cp.x, 0, cp.z);
  }
  apply() {
    const k = this.k, e = k * k * (3 - 2 * k), L = (a, b) => a + (b - a) * e;
    this.sun.color.copy(DAY.sun).lerp(NIGHT.sun, e); this.sun.intensity = L(DAY.sunI, NIGHT.sunI);
    this.hemi.color.copy(DAY.hemi).lerp(NIGHT.hemi, e); this.hemi.groundColor.copy(DAY.hemiG).lerp(NIGHT.hemiG, e); this.hemi.intensity = L(DAY.hemiI, NIGHT.hemiI);
    this.scene.fog.color.copy(DAY.fog).lerp(NIGHT.fog, e);
    this.renderer.setClearColor(this.scene.fog.color);
    if (this.sky.sky) this.sky.sky.material.color.copy(DAY.sky).lerp(NIGHT.sky, e);
    if (this.sky.mountains) this.sky.mountains.material.color.copy(DAY.sky).lerp(_c.set(0x232c40), e);
    for (const m of this.cloudMats) { if (m.emissive) m.emissive.copy(DAY.cloud).lerp(NIGHT.cloud, e); if (m.color) m.color.copy(DAY.sky).lerp(_c.set(0x3a4458), e); }
    this.renderer.toneMappingExposure = L(DAY.exp, NIGHT.exp);
    this.moon.material.opacity = Math.max(0, e * 1.4 - 0.4); this.moon.visible = e > 0.3;
    this.stars.material.opacity = Math.max(0, e * 1.3 - 0.3); this.stars.visible = e > 0.25;
    this.torch.intensity = e > 0.35 ? 55 * Math.min(1, (e - 0.35) * 3) : 0;
  }
  // fog distances for the current light (the game sets them every frame)
  fog() { const e = this.k * this.k * (3 - 2 * this.k); return [DAY.near + (NIGHT.near - DAY.near) * e, Math.min(this.dayFar, DAY.far) + (NIGHT.far - Math.min(this.dayFar, DAY.far)) * e]; }
}
