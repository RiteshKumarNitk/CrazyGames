// Day and night: blends the light, fog, sky, clouds and water between a sunny day, a warm sunset
// and a cold moonlit night, and runs the player's flashlight. k = 0 is day, 1 is night; it slides
// toward the target at the same pace as always (the waves decide when it is night, not this file).
// The weather (src/env/weather.js) can darken the light, thicken and tint the fog, add an overcast
// sky and lightning flashes through `this.wx`; with no weather the light is the plain palette.
import * as THREE from 'three';

const C = (h) => new THREE.Color(h);
const V = (x, y, z) => new THREE.Vector3(x, y, z).normalize().multiplyScalar(120);
// three keys: day (k 0), sunset (k 0.5), night (k 1)
const DAY = { sun: C(0xfff0d6), sunI: 2.9, hemi: C(0xe6f4ff), hemiG: C(0x4f6e38), hemiI: 1.75, fog: C(0xcfe6f2), top: C(0x3d8fe0), hor: C(0xd4ecf6), cloud: C(0x9aa7b0), cloudC: C(0xffffff), mount: C(0xffffff), exp: 1.08, near: 45, far: 300, off: V(55, 100, 35), water: C(0xffffff), waterE: C(0x000000) };
const DUSK = { sun: C(0xff9a58), sunI: 2.25, hemi: C(0xffc8a2), hemiG: C(0x4a3b2e), hemiI: 1.3, fog: C(0xd8a07c), top: C(0x4a5f9a), hor: C(0xf4a066), cloud: C(0xb8704e), cloudC: C(0xffd2b4), mount: C(0x9a7c80), exp: 1.04, near: 32, far: 200, off: V(100, 32, 28), water: C(0xd8b0a0), waterE: C(0x2a1410) };
const NIGHT = { sun: C(0x6f8ee8), sunI: 0.62, hemi: C(0x55699e), hemiG: C(0x1a261c), hemiI: 0.72, fog: C(0x0a1322), top: C(0x060a16), hor: C(0x18233e), cloud: C(0x141a28), cloudC: C(0x323c50), mount: C(0x1e2638), exp: 0.95, near: 12, far: 95, off: V(-50, 65, 87), water: C(0x34465e), waterE: C(0x020610) };
const MIN_FAR = 75; // weather never pulls the fog closer than this, so zombies stay easy to see
const _c = new THREE.Color(), _d = new THREE.Color(), _grey = new THREE.Color();

export class DayNight {
  constructor({ scene, sun, hemi, sky, renderer, camera, far }) {
    Object.assign(this, { scene, sun, hemi, sky, renderer, camera });
    this.dayFar = far; this.k = 0; this.target = 0; this.torchK = 1;
    this.sunOff = DAY.off.clone(); // where the sun (or moon) light comes from, relative to the player
    this.e = 0; this.sunUp = 1; // eased k, and how much direct sunlight there is (0 at night)
    // weather inputs (written by the weather system): fog distance factor, fog tint, light factors, overcast, flash
    this.wx = { fog: 1, tint: new THREE.Color(0xaab4bc), tintK: 0, sun: 1, hemi: 1, overcast: 0, flash: 0, sunTint: new THREE.Color(0xffffff), sunK: 0 };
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
    // the sky dome keeps its gradient in vertex colours: remember each vertex's height so the
    // gradient can be repainted for sunset, night and overcast weather
    this.skyT = null;
    if (sky.sky && sky.sky.geometry.attributes.color) {
      const p = sky.sky.geometry.attributes.position, r = sky.sky.geometry.boundingSphere ? sky.sky.geometry.boundingSphere.radius : 1900;
      this.skyT = new Float32Array(p.count);
      for (let i = 0; i < p.count; i++) this.skyT[i] = Math.pow(Math.min(1, Math.max(0, p.getY(i) / r)), 0.55);
      sky.sky.material.color.set(0xffffff);
    }
    this.water = []; // [material, day colour, day emissive, day specular]
    this.apply();
  }
  // water materials tint with the light (sunset glow, dark night water)
  setWater(mats) { this.water = mats.filter(Boolean).map((m) => [m, m.color.clone(), m.emissive ? m.emissive.clone() : null, m.specular ? m.specular.clone() : null]); this.apply(); }
  set(night, instant = false) { this.target = night ? 1 : 0; if (instant) { this.k = this.target; this.apply(); } }
  // holds the light part of the way to night (the main page uses a dusk)
  hold(k) { this.k = this.target = Math.max(0, Math.min(1, k)); this.apply(); }
  get night() { return this.k > 0.5; }
  update(dt) {
    if (this.k !== this.target) { const s = Math.sign(this.target - this.k) * dt * 0.3; this.k = Math.abs(this.target - this.k) < Math.abs(s) ? this.target : this.k + s; }
    this.apply(); // every frame: the weather can change the light at any time (cheap: a few colour blends)
    // moon and stars follow the camera so they stay on the sky
    const cp = this.camera.position;
    this.moon.position.set(cp.x - 700, 900, cp.z + 1200); this.moon.lookAt(cp);
    this.stars.position.set(cp.x, 0, cp.z);
  }
  // blends one value along day -> sunset -> night
  _mix(key, out) {
    const e = this.e;
    if (e < 0.5) return out.copy(DAY[key]).lerp(DUSK[key], e * 2);
    return out.copy(DUSK[key]).lerp(NIGHT[key], (e - 0.5) * 2);
  }
  _num(key) { const e = this.e; return e < 0.5 ? DAY[key] + (DUSK[key] - DAY[key]) * e * 2 : DUSK[key] + (NIGHT[key] - DUSK[key]) * (e - 0.5) * 2; }
  apply() {
    const k = this.k, e = (this.e = k * k * (3 - 2 * k)), W = this.wx, oc = W.overcast;
    this.sunUp = 1 - e;
    this._mix('sun', this.sun.color); this.sun.intensity = this._num('sunI') * W.sun;
    if (W.sunK > 0) this.sun.color.lerp(W.sunTint, W.sunK);
    this._mix('hemi', this.hemi.color); this._mix('hemiG', this.hemi.groundColor);
    if (W.sunK > 0) this.hemi.color.lerp(W.sunTint, W.sunK * 0.5);
    this.hemi.intensity = this._num('hemiI') * W.hemi + W.flash * 2.6;
    this._mix('off', this.sunOff); this.sunOff.setLength(120);
    // fog: the palette colour, pulled toward the weather's tint (at the same brightness as the light)
    const fog = this.scene.fog.color;
    this._mix('fog', fog);
    if (W.tintK > 0) { const lum = 0.25 + 0.75 * (1 - e) ** 1.5; _d.copy(W.tint).multiplyScalar(lum); fog.lerp(_d, W.tintK); }
    if (W.flash > 0) fog.lerp(_c.set(0xc8d4ff), W.flash * 0.35);
    this.renderer.setClearColor(fog);
    // sky gradient, washed toward the fog colour when it is overcast
    const skyKey = `${e.toFixed(3)}|${oc.toFixed(3)}|${W.flash.toFixed(2)}|${fog.getHexString()}`;
    if (this.skyT && skyKey !== this._skyKey) { // repaint the dome only when its colours change
      this._skyKey = skyKey;
      const top = this._mix('top', new THREE.Color()), hor = this._mix('hor', new THREE.Color());
      if (oc > 0) { _grey.copy(fog).multiplyScalar(0.92); top.lerp(_grey, oc * 0.85); hor.lerp(fog, oc); }
      if (W.flash > 0) { top.lerp(_c.set(0x9aa8d8), W.flash * 0.6); hor.lerp(_c.set(0xd0d8ff), W.flash * 0.5); }
      const col = this.sky.sky.geometry.attributes.color, a = col.array;
      for (let i = 0; i < this.skyT.length; i++) { _c.copy(hor).lerp(top, this.skyT[i]); a[i * 3] = _c.r; a[i * 3 + 1] = _c.g; a[i * 3 + 2] = _c.b; }
      col.needsUpdate = true;
    } else if (!this.skyT && this.sky.sky) this._mix('cloudC', this.sky.sky.material.color);
    if (this.sky.mountains) { this._mix('mount', this.sky.mountains.material.color); if (oc > 0) this.sky.mountains.material.color.lerp(_c.copy(fog).multiplyScalar(1.6), oc * 0.6); }
    for (const m of this.cloudMats) {
      if (m.emissive) { this._mix('cloud', m.emissive); if (oc > 0) m.emissive.multiplyScalar(1 - oc * 0.45); }
      if (m.color) { this._mix('cloudC', m.color); if (oc > 0) m.color.lerp(_c.set(0x6c727a), oc * 0.8); }
    }
    for (const [m, c0, e0, s0] of this.water) {
      this._mix('water', _c); m.color.copy(c0).multiply(_c).lerp(fog, oc * 0.25);
      if (e0) { this._mix('waterE', _d); m.emissive.copy(e0).multiplyScalar(1 - e * 0.85).add(_d); }
      if (s0) m.specular.copy(s0).multiply(this.sun.color).multiplyScalar(1 - oc * 0.6);
    }
    this.renderer.toneMappingExposure = this._num('exp');
    const clear = 1 - oc;
    this.moon.material.opacity = Math.max(0, e * 1.4 - 0.4) * (0.25 + 0.75 * clear); this.moon.visible = e > 0.3;
    this.stars.material.opacity = Math.max(0, e * 1.3 - 0.3) * clear; this.stars.visible = e > 0.25 && clear > 0.05;
    this.torch.intensity = (e > 0.35 ? 55 * Math.min(1, (e - 0.35) * 3) : 0) * this.torchK; // torchK: switched off or the battery (the game sets it)
  }
  // fog distances for the current light and weather (the game sets them every frame)
  fog() {
    const e = this.k * this.k * (3 - 2 * this.k), f = this.wx.fog;
    const far0 = Math.min(this.dayFar, DAY.far) + (NIGHT.far - Math.min(this.dayFar, DAY.far)) * e;
    const near0 = DAY.near + (NIGHT.near - DAY.near) * e;
    return [near0 * (0.4 + 0.6 * f), Math.max(Math.min(far0, MIN_FAR), far0 * f)];
  }
}
