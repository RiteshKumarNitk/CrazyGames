// Weather: clear, mist, fog, rain, storm (heavy rain, wind and lightning) and dust.
// Purely visual (plus rain/thunder sound): it never changes zombie speed, damage, spawns or the
// waves. Fog is only allowed to close in so far (see MIN_FAR in daynight.js), so zombies stay
// visible. Rain and dust are GPU particles in a box that follows the camera (one draw each, no
// per-frame CPU work); lightning is a short flash of light plus a bolt far away.
import * as THREE from 'three';
import { WIND } from './wind.js';

// fog: fog distance factor, sun/hemi: light factors, tint/tintK: fog colour pull, overcast: grey sky
export const WEATHER = {
  clear: { rain: 0, dust: 0, motes: 1, fog: 1, sun: 1, hemi: 1, wind: 0.35, tint: 0xaab4bc, tintK: 0, overcast: 0, bolts: 0 },
  mist: { rain: 0, dust: 0, motes: 0.7, fog: 0.75, sun: 0.85, hemi: 1, wind: 0.15, tint: 0xb4c0ca, tintK: 0.3, overcast: 0.25, bolts: 0 },
  fog: { rain: 0, dust: 0, motes: 0.4, fog: 0.6, sun: 0.62, hemi: 0.96, wind: 0.12, tint: 0xa8b2ba, tintK: 0.55, overcast: 0.6, bolts: 0 },
  rain: { rain: 0.4, dust: 0, motes: 0, fog: 0.8, sun: 0.5, hemi: 0.72, wind: 0.6, tint: 0x8c96a0, tintK: 0.45, overcast: 0.7, bolts: 0 },
  storm: { rain: 1, dust: 0, motes: 0, fog: 0.66, sun: 0.28, hemi: 0.52, wind: 1.25, tint: 0x6a7480, tintK: 0.6, overcast: 0.92, bolts: 1 },
  dust: { rain: 0, dust: 1, motes: 0.3, fog: 0.42, sun: 0.7, hemi: 0.95, wind: 1.0, tint: 0xc9a476, tintK: 0.75, overcast: 0.55, bolts: 0 },
};
export const WEATHER_NAMES = { clear: 'Clear', mist: 'Mist', fog: 'Fog', rain: 'Rain', storm: 'Storm', dust: 'Dust storm' };
// sun colour pull: dust warms the light, rain and storms cool it
const SUN_TINT = { clear: [0xffffff, 0], mist: [0xe8f0ff, 0.2], fog: [0xdce6f0, 0.35], rain: [0xb8c6d8, 0.45], storm: [0x9aa8c0, 0.55], dust: [0xffbe80, 0.55] };
const KEYS = ['rain', 'dust', 'motes', 'fog', 'sun', 'hemi', 'wind', 'tintK', 'overcast', 'bolts', 'sunK'];

// the weather for a wave (pure: easy to test). The first wave is always clear, boss waves get a storm.
export function pickWeather(wave, { night = false, boss = false, prev = null } = {}, rnd = Math.random) {
  if (wave <= 1) return 'clear';
  if (boss) return 'storm';
  const w = night ? { clear: 30, fog: 30, rain: 22, storm: wave >= 4 ? 18 : 0 } : { clear: 46, dust: 14, rain: 16, fog: 12, storm: wave >= 4 ? 10 : 0 };
  if (prev && w[prev]) w[prev] *= 0.5; // the same sky three waves running is dull
  let tot = 0; for (const k in w) tot += w[k];
  let r = rnd() * tot;
  for (const k in w) { if ((r -= w[k]) <= 0) return k; }
  return 'clear';
}

const RAIN_VS = `
attribute vec3 aBase;
uniform float uTime; uniform vec3 uCam; uniform vec2 uWindD; uniform float uWindS; uniform float uIndoor;
varying float vA; varying float vV;
const vec3 BOX = vec3(26.0, 14.0, 26.0);
void main() {
  float speed = 20.0 + aBase.x * 7.0;
  vec3 p;
  p.xz = uCam.xz + mod(aBase.xz * BOX.xz - uCam.xz, BOX.xz) - BOX.xz * 0.5;
  p.y = uCam.y - 4.0 + mod(aBase.y * BOX.y - uTime * speed - uCam.y, BOX.y);
  vec2 slant = uWindD * uWindS * 5.0;
  p.xz += slant * (p.y - uCam.y) / speed;
  // a thin streak along the fall direction, turned to face the camera
  vec3 dir = normalize(vec3(-slant.x, speed, -slant.y));
  vec3 side = normalize(cross(dir, p - cameraPosition));
  float len = 0.7 + aBase.z * 0.5;
  p += dir * position.y * len + side * position.x * 0.022;
  float d = length(p.xz - uCam.xz);
  vV = position.y;
  vA = smoothstep(1.5, 3.5, distance(p, cameraPosition)) * (1.0 - smoothstep(8.0, 13.0, d)) * (1.0 - uIndoor * (1.0 - smoothstep(4.0, 6.0, d)));
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;
const RAIN_FS = `
uniform vec3 uCol; uniform float uAlpha; varying float vA; varying float vV;
void main() { gl_FragColor = vec4(uCol, vA * uAlpha * (1.0 - 0.85 * vV)); }`;
const DUST_VS = `
attribute vec3 aBase;
uniform float uTime; uniform vec3 uCam; uniform vec2 uWindD; uniform float uWindS; uniform float uScale; uniform float uSize; uniform float uBox;
uniform vec3 uTorchP; uniform vec3 uTorchD; uniform float uTorchK;
varying float vA; varying float vLit;
void main() {
  vec2 drift = uWindD * uTime * (0.6 + uWindS * 6.0) * (0.6 + aBase.y * 0.8);
  vec3 p;
  p.xz = uCam.xz + mod(aBase.xz * uBox + drift - uCam.xz, vec2(uBox)) - uBox * 0.5;
  p.y = uCam.y - 2.5 + aBase.y * 9.0 + sin(uTime * 0.7 + aBase.x * 40.0) * 0.6;
  p.x += sin(uTime * 1.3 + aBase.z * 30.0) * 0.4;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float d = -mv.z;
  gl_PointSize = clamp(uSize * (0.6 + aBase.z) * uScale / max(d, 0.3), 1.0, 26.0);
  vA = smoothstep(0.6, 2.5, d) * (1.0 - smoothstep(uBox * 0.3, uBox * 0.5, length(p.xz - uCam.xz)));
  // motes inside the flashlight's beam catch its light (the beam's volume, seen in the dust)
  vec3 tp = p - uTorchP; float along = dot(tp, uTorchD), cosA = along / max(length(tp), 0.001);
  vLit = uTorchK * smoothstep(0.9, 0.965, cosA) * smoothstep(0.8, 2.0, along) * (1.0 - smoothstep(7.0, 15.0, along));
}`;
const DUST_FS = `
uniform vec3 uCol; uniform float uAlpha; varying float vA; varying float vLit;
void main() { float d = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(uCol + vec3(1.0, 0.93, 0.8) * vLit * 1.5, smoothstep(1.0, 0.0, d) * vA * min(1.0, uAlpha + vLit * 0.6)); }`;

export class Weather {
  constructor(scene, gfx) {
    this.scene = scene; this.gfx = gfx;
    this.name = 'clear'; this.cur = { ...WEATHER.clear, sunK: 0 }; this.to = this.cur; this.sunCol = 0xffffff; this._tint = new THREE.Color(); this._sun = new THREE.Color();
    this.enabled = true;
    this.flash = 0; this.boltT = 8; this.flashSeq = null;
    this.onThunder = null; // (delay seconds, volume) for the sound
    // rain: one thin quad per drop (instanced), placed and moved in the vertex shader
    const N = gfx.rain;
    const quad = new THREE.PlaneGeometry(1, 1); quad.translate(0, 0.5, 0); // y 0 = head of the drop, 1 = tail
    const rg = new THREE.InstancedBufferGeometry(); rg.index = quad.index; rg.setAttribute('position', quad.attributes.position);
    const base = new Float32Array(N * 3); for (let i = 0; i < base.length; i++) base[i] = Math.random();
    rg.setAttribute('aBase', new THREE.InstancedBufferAttribute(base, 3)); rg.instanceCount = 0;
    this.u = { uTime: { value: 0 }, uCam: { value: new THREE.Vector3() }, uWindD: WIND.dir, uWindS: WIND.strength, uIndoor: { value: 0 },
      uTorchP: { value: new THREE.Vector3() }, uTorchD: { value: new THREE.Vector3(0, 0, -1) }, uTorchK: { value: 0 } }; // the flashlight's beam (beams.js sets it)
    this.rainU = { ...this.u, uCol: { value: new THREE.Color(0xb8c4d0) }, uAlpha: { value: 0.55 } };
    this.rain = new THREE.Mesh(rg, new THREE.ShaderMaterial({ uniforms: this.rainU, vertexShader: RAIN_VS, fragmentShader: RAIN_FS, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
    this.rain.frustumCulled = false; this.rain.renderOrder = 7; scene.add(this.rain);
    // floating dust and motes: two point clouds (fine motes always, thick dust in dust storms)
    const mkPts = (n, size, box, col) => {
      const g = new THREE.BufferGeometry(), b = new Float32Array(n * 3);
      for (let i = 0; i < b.length; i++) b[i] = Math.random();
      g.setAttribute('aBase', new THREE.BufferAttribute(b, 3)); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
      const u = { ...this.u, uScale: { value: 400 }, uSize: { value: size }, uBox: { value: box }, uCol: { value: new THREE.Color(col) }, uAlpha: { value: 0 } };
      const p = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: u, vertexShader: DUST_VS, fragmentShader: DUST_FS, transparent: true, depthWrite: false }));
      p.frustumCulled = false; p.renderOrder = 7; g.setDrawRange(0, 0); scene.add(p); p.userData.n = n; p.userData.u = u;
      return p;
    };
    this.motes = mkPts(gfx.motes, 0.045, 30, 0xfff2d0);
    this.dust = mkPts(Math.round(gfx.motes * 4), 0.32, 34, 0xc8ad80);
    // lightning bolt: a thin ribbon rebuilt for each strike
    this.bolt = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: 0xe8eeff, transparent: true, opacity: 0, fog: false, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
    this.bolt.frustumCulled = false; this.bolt.visible = false; this.bolt.renderOrder = -8; scene.add(this.bolt);
  }
  // change the weather (blends over a few seconds unless instant)
  set(name, instant = false) {
    if (!this.enabled) name = 'clear';
    if (!WEATHER[name]) name = 'clear';
    this.name = name; this.to = { ...WEATHER[name], sunK: SUN_TINT[name][1] }; this.sunCol = SUN_TINT[name][0];
    if (instant) { for (const k of KEYS) this.cur[k] = this.to[k]; this.snap = true; }
  }
  setEnabled(on) { this.enabled = on; if (!on) this.set('clear'); }
  // drives everything for this frame; writes its light and fog effect into dayNight.wx
  update(dt, t, cam, dayNight, { indoor = false, viewH = 720, fov = 60 } = {}) {
    const c = this.cur, to = this.to, b = Math.min(1, dt * 0.25); // ~4 s blend
    for (const k of KEYS) c[k] += (to[k] - c[k]) * b;
    const W = dayNight.wx, e = dayNight.e;
    W.fog = c.fog; W.sun = c.sun; W.hemi = c.hemi; W.overcast = c.overcast;
    const bt = this.snap ? 1 : b; this.snap = false;
    W.tint.lerp(this._tint.set(to.tint), bt); W.tintK = c.tintK;
    W.sunTint.lerp(this._sun.set(this.sunCol), bt); W.sunK = c.sunK;
    this.windTarget = c.wind;
    // lightning: only while the storm is really on
    if (c.bolts > 0.6) { this.boltT -= dt; if (this.boltT <= 0) { this.boltT = 5 + Math.random() * 10; this.strike(cam); } }
    if (this.flashSeq) {
      this.flashSeq.t += dt; const s = this.flashSeq.t;
      this.flash = s < 0.08 ? 1 : s < 0.16 ? 0.25 : s < 0.24 ? 0.85 : Math.max(0, 0.85 - (s - 0.24) * 3);
      this.bolt.material.opacity = Math.min(1, this.flash * 1.3);
      if (s > 0.6) { this.flashSeq = null; this.flash = 0; this.bolt.visible = false; }
    }
    W.flash = this.flash * (0.6 + 0.4 * e);
    // particles
    this.u.uTime.value = t; this.u.uCam.value.copy(cam); this.u.uIndoor.value += ((indoor ? 1 : 0) - this.u.uIndoor.value) * Math.min(1, dt * 4);
    const nr = Math.round(this.gfx.rain * c.rain);
    this.rain.geometry.instanceCount = nr; this.rain.visible = nr > 0;
    const lit = 0.35 + 0.65 * (1 - e); // rain and dust are lit by the sky
    this.rainU.uCol.value.setRGB(0.72, 0.77, 0.84).multiplyScalar(lit + this.flash);
    this.rainU.uAlpha.value = 0.42 + 0.25 * c.rain;
    const scale = viewH / (2 * Math.tan((fov * Math.PI) / 360));
    for (const [p, amt, a] of [[this.motes, c.motes, 0.55], [this.dust, c.dust, 0.45]]) {
      const n = Math.round(p.userData.n * Math.min(1, amt)); p.geometry.setDrawRange(0, n); p.visible = n > 0;
      const u = p.userData.u; u.uScale.value = scale; u.uAlpha.value = a * Math.min(1, amt * 1.5);
    }
    // motes catch the sun by day and turn faint and blue at night
    this.motes.userData.u.uCol.value.setRGB(1, 0.94, 0.8).lerp(new THREE.Color(0.55, 0.62, 0.8), e).multiplyScalar(0.5 + 0.5 * dayNight.sunUp);
    this.dust.userData.u.uCol.value.setRGB(0.78, 0.68, 0.5).multiplyScalar(0.3 + 0.7 * lit);
  }
  // a lightning strike somewhere far off, with thunder a moment later
  strike(cam) {
    const a = Math.random() * Math.PI * 2, d = 140 + Math.random() * 160;
    const x0 = cam.x + Math.cos(a) * d, z0 = cam.z + Math.sin(a) * d, top = 170, bottom = cam.y - 5;
    // ribbon facing the camera
    const toCam = new THREE.Vector3(cam.x - x0, 0, cam.z - z0).normalize(), side = new THREE.Vector3(-toCam.z, 0, toCam.x);
    const pts = []; let x = x0, z = z0;
    for (let y = top; y > bottom; y -= 9 + Math.random() * 8) { pts.push(new THREE.Vector3(x, y, z)); x += (Math.random() - 0.5) * 14; z += (Math.random() - 0.5) * 14; }
    pts.push(new THREE.Vector3(x, bottom, z));
    const v = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p = pts[i], q = pts[i + 1], w0 = 1.6 * (1 - i / pts.length) + 0.4, w1 = 1.6 * (1 - (i + 1) / pts.length) + 0.4;
      const a0 = p.clone().addScaledVector(side, -w0), b0 = p.clone().addScaledVector(side, w0), a1 = q.clone().addScaledVector(side, -w1), b1 = q.clone().addScaledVector(side, w1);
      v.push(...a0.toArray(), ...b0.toArray(), ...a1.toArray(), ...a1.toArray(), ...b0.toArray(), ...b1.toArray());
    }
    this.bolt.geometry.dispose();
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    this.bolt.geometry = g; this.bolt.visible = true;
    this.flashSeq = { t: 0 };
    if (this.onThunder) this.onThunder(Math.min(2.5, d / 340 + 0.25), Math.max(0.25, 1 - d / 400));
  }
  get rainLevel() { return this.cur.rain; }
}
