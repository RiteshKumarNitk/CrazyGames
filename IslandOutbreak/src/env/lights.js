// Lamps, emergency beacons, floodlights, fires and smoke placed by props.js.
// - every light source draws a soft additive glow (one Points draw for all of them) and, for lamps,
//   a pool of light on the ground (one instanced draw);
// - a small, fixed pool of real PointLights (0 / 2 / 4 by graphics setting) is handed to the
//   nearest sources each moment, so the number of lights never changes and shaders never recompile;
// - flames and smoke are GPU particles: positions are worked out in the vertex shader from time,
//   so they cost no CPU and one draw call each.
// The flicker of each source is worked out here once per frame and shared by its glow and its light.
import * as THREE from 'three';
import { WIND } from './wind.js';

// colour, glow size (m), light intensity, light range, active at night only
const TYPES = {
  lamp: { col: 0xffb45a, size: 2.6, li: 26, range: 20, night: true },
  flicker: { col: 0xffb45a, size: 2.6, li: 26, range: 20, night: true },
  dying: { col: 0xffc880, size: 2.2, li: 18, range: 16, night: true },
  flood: { col: 0xdfe9ff, size: 3.4, li: 42, range: 26, night: true },
  lantern: { col: 0xffc070, size: 1.4, li: 9, range: 10, night: true },
  red: { col: 0xff2a1a, size: 2.4, li: 8, range: 12, night: false },
  fire: { col: 0xff7a2a, size: 3.0, li: 24, range: 18, night: false },
  smoke: null,
};
// soft round falloff for the pools of lamplight on the ground
function poolTexture() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 64;
  const c = cv.getContext('2d'), g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, '#fff'); g.addColorStop(0.35, 'rgba(255,255,255,0.6)'); g.addColorStop(0.7, 'rgba(255,255,255,0.18)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = g; c.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(cv);
}
const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// how bright a source is right now (0..1), before day/night
export function flickerAt(type, t, seed) {
  if (type === 'flicker') {
    const blk = Math.floor(t * 0.45 + seed * 17); // now and then the lamp drops out for a moment
    if (hash(blk + seed * 3) < 0.16) return hash(Math.floor(t * 14) + seed) < 0.25 ? 0.7 : 0.05;
    return hash(Math.floor(t * 11) + seed * 91) < 0.07 ? 0.25 : 0.92 + 0.08 * Math.sin(t * 60 + seed * 9);
  }
  if (type === 'dying') { const on = hash(Math.floor(t * 7) + seed * 53) < 0.22 || (hash(Math.floor(t * 0.8) + seed) < 0.3 && hash(Math.floor(t * 24) + seed) < 0.6); return on ? 0.85 : 0.04; }
  if (type === 'red') { const ph = (t * 1.1 + seed) % 1; return ph < 0.5 ? Math.sin(ph * 2 * Math.PI) ** 2 * 0.9 + 0.1 : 0.08; }
  if (type === 'fire') return 0.72 + 0.18 * Math.sin(t * 13 + seed * 40) * Math.sin(t * 7.3 + seed * 11) + 0.1 * hash(Math.floor(t * 20) + seed);
  if (type === 'lantern') return 0.88 + 0.12 * Math.sin(t * 9 + seed * 20);
  if (type === 'flood') return hash(Math.floor(t * 9) + seed * 7) < 0.02 ? 0.3 : 1;
  return 1;
}

const GLOW_VS = `
attribute vec3 aCol; attribute float aSize; attribute float aI;
uniform float uScale; uniform float uFogFar;
varying vec3 vCol; varying float vA;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  float d = -mv.z;
  gl_PointSize = min(320.0, aSize * uScale / max(d, 0.5));
  vCol = aCol;
  vA = aI * (1.0 - smoothstep(uFogFar * 0.55, uFogFar * 1.25, d)); // glows cut through fog a little further than geometry
  if (aI < 0.01) gl_PointSize = 0.0;
}`;
const GLOW_FS = `
varying vec3 vCol; varying float vA;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = exp(-d * d * 5.0) + 0.6 * exp(-d * d * 40.0);
  gl_FragColor = vec4(vCol * a * vA, 1.0);
}`;
const PART_VS = `
attribute vec3 aOrigin; attribute float aSeed; attribute float aScale;
uniform float uTime; uniform vec2 uWindD; uniform float uWindS; uniform float uFogFar;
varying vec2 vUv; varying float vA; varying float vT;
void main() {
#ifdef FLAME
  float t = fract(uTime / 0.85 + aSeed);
  vec3 p = aOrigin;
  p.y += t * 1.15 * aScale;
  p.x += sin(aSeed * 40.0 + uTime * 6.0) * 0.09 * aScale + uWindD.x * t * uWindS * 0.4 * aScale;
  p.z += cos(aSeed * 31.0 + uTime * 5.0) * 0.09 * aScale + uWindD.y * t * uWindS * 0.4 * aScale;
  float size = aScale * (0.62 - 0.45 * t);
  vA = (1.0 - t) * smoothstep(0.0, 0.12, t);
#else
  float t = fract(uTime / 7.0 + aSeed);
  vec3 p = aOrigin;
  p.y += t * 7.5 * aScale;
  p.xz += uWindD * (t * t * 5.0 * (0.3 + uWindS)) * aScale + vec2(sin(aSeed * 20.0), cos(aSeed * 20.0)) * t * 0.9;
  float size = aScale * (0.45 + t * 2.6);
  vA = smoothstep(0.0, 0.12, t) * (1.0 - t) * 0.55;
#endif
  vec4 mv = viewMatrix * vec4(p, 1.0);
  float r = aSeed * 6.28 + uTime * 0.25 * (1.0 + aSeed);
  vec2 c = mat2(cos(r), -sin(r), sin(r), cos(r)) * position.xy;
  mv.xy += c * size;
  gl_Position = projectionMatrix * mv;
  vUv = position.xy + 0.5; vT = t;
  vA *= 1.0 - smoothstep(uFogFar * 0.6, uFogFar * 1.1, -mv.z);
}`;
const FLAME_FS = `
varying vec2 vUv; varying float vA; varying float vT;
void main() {
  float d = length(vUv - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.1, d) * vA;
  vec3 c = mix(vec3(1.0, 0.85, 0.45), vec3(1.0, 0.28, 0.05), smoothstep(0.1, 0.8, vT));
  gl_FragColor = vec4(c * a * 1.6, 1.0);
}`;
const SMOKE_FS = `
uniform vec3 uSmoke; varying vec2 vUv; varying float vA; varying float vT;
void main() {
  float d = length(vUv - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.2, d) * vA;
  gl_FragColor = vec4(uSmoke * (0.8 + 0.2 * (1.0 - vT)), a);
}`;

export class EnvLights {
  constructor(scene, emitters, gfx) {
    this.scene = scene; this.gfx = gfx;
    this.list = emitters.filter((e) => TYPES[e.type]);
    this.smokers = emitters.filter((e) => e.type === 'fire' || e.type === 'smoke');
    const n = this.list.length;
    // glows
    const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), size = new Float32Array(n), I = new Float32Array(n), c = new THREE.Color();
    this.list.forEach((e, i) => { const T = TYPES[e.type]; pos.set([e.x, e.y, e.z], i * 3); c.set(T.col); col.set([c.r, c.g, c.b], i * 3); size[i] = T.size * (e.s || 1); });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aCol', new THREE.BufferAttribute(col, 3));
    g.setAttribute('aSize', new THREE.BufferAttribute(size, 1)); g.setAttribute('aI', (this.aI = new THREE.BufferAttribute(I, 1).setUsage(THREE.DynamicDrawUsage)));
    this.glowU = { uScale: { value: 400 }, uFogFar: { value: 300 } };
    this.glows = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: this.glowU, vertexShader: GLOW_VS, fragmentShader: GLOW_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.glows.frustumCulled = false; this.glows.renderOrder = 5;
    if (n) scene.add(this.glows);
    // pools of lamp light on the ground under lamps and floodlights
    this.pooled = this.list.filter((e) => ['lamp', 'flicker', 'dying', 'flood'].includes(e.type));
    const disc = new THREE.CircleGeometry(1, 20); disc.rotateX(-Math.PI / 2);
    this.pools = new THREE.InstancedMesh(disc, new THREE.MeshBasicMaterial({ color: 0xffffff, map: poolTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, fog: false }), Math.max(1, this.pooled.length));
    this.pools.count = this.pooled.length; this.pools.frustumCulled = false;
    this.pooled.forEach((e, i) => { const r = e.type === 'flood' ? 6 : 4.2; this.pools.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(e.x, e.gy ?? 0, e.z), new THREE.Quaternion(), new THREE.Vector3(r, 1, r))); this.pools.setColorAt(i, c.setRGB(0, 0, 0)); });
    if (this.pooled.length) scene.add(this.pools);
    // the real lights
    this.lights = [];
    for (let k = 0; k < gfx.lights; k++) { const L = new THREE.PointLight(0xffffff, 0, 20, 1.6); L.userData.src = null; scene.add(L); this.lights.push(L); }
    this.pickT = 0;
    // flames and smoke
    const quad = new THREE.PlaneGeometry(1, 1);
    const mk = (flame, items) => {
      if (!items.length) return null;
      const ig = new THREE.InstancedBufferGeometry(); ig.index = quad.index; ig.setAttribute('position', quad.attributes.position);
      const o = new Float32Array(items.length * 3), s = new Float32Array(items.length), sc = new Float32Array(items.length);
      items.forEach((it, i) => { o.set(it.p, i * 3); s[i] = it.seed; sc[i] = it.scale; });
      ig.setAttribute('aOrigin', new THREE.InstancedBufferAttribute(o, 3)); ig.setAttribute('aSeed', new THREE.InstancedBufferAttribute(s, 1)); ig.setAttribute('aScale', new THREE.InstancedBufferAttribute(sc, 1));
      ig.instanceCount = items.length;
      const u = { uTime: { value: 0 }, uWindD: WIND.dir, uWindS: WIND.strength, uFogFar: this.glowU.uFogFar, uSmoke: { value: new THREE.Color(0x6a6560) } };
      const m = new THREE.Mesh(ig, new THREE.ShaderMaterial({ uniforms: u, vertexShader: PART_VS, fragmentShader: flame ? FLAME_FS : SMOKE_FS, defines: flame ? { FLAME: 1 } : {}, transparent: true, depthWrite: false, blending: flame ? THREE.AdditiveBlending : THREE.NormalBlending }));
      m.frustumCulled = false; m.renderOrder = flame ? 6 : 4; scene.add(m);
      return m;
    };
    const flames = [], smoke = [], q = gfx.smoke;
    for (const e of this.smokers) {
      const s = e.s || 1;
      if (e.type === 'fire') for (let k = 0; k < Math.max(5, Math.round(12 * q)); k++) flames.push({ p: [e.x + (Math.random() - 0.5) * 0.35 * s, e.y, e.z + (Math.random() - 0.5) * 0.35 * s], seed: Math.random(), scale: s * (0.7 + Math.random() * 0.5) });
      for (let k = 0; k < Math.max(4, Math.round((e.type === 'fire' ? 9 : 12) * q)); k++) smoke.push({ p: [e.x, e.y + (e.type === 'fire' ? 0.6 * s : 0), e.z], seed: Math.random(), scale: s * (0.8 + Math.random() * 0.5) });
    }
    this.flames = mk(true, flames); this.smoke = mk(false, smoke);
    this.night = 0;
  }
  // put the lamp pools on the ground (props know their ground height)
  setGround(fn) { this.pooled.forEach((e, i) => { const m = new THREE.Matrix4(); this.pools.getMatrixAt(i, m); m.elements[13] = fn(e.x, e.z) + 0.06; this.pools.setMatrixAt(i, m); }); this.pools.instanceMatrix.needsUpdate = true; }

  // night: 0 day .. 1 night; dim: weather darkening (storms make lamps matter in the day too)
  update(dt, t, cam, night, fogFar, viewH, fov, smokeCol) {
    this.night = night;
    const on = Math.min(1, Math.max(0, (night - 0.2) / 0.5));
    const I = this.aI.array, c = new THREE.Color();
    for (let i = 0; i < this.list.length; i++) {
      const e = this.list[i], T = TYPES[e.type];
      e.cur = flickerAt(e.type, t, e.seed) * (T.night ? on : e.type === 'red' ? 0.45 + 0.55 * on : 0.6 + 0.4 * on);
      I[i] = e.cur;
    }
    this.aI.needsUpdate = true;
    for (let i = 0; i < this.pooled.length; i++) { const e = this.pooled[i], d = Math.hypot(e.x - cam.x, e.z - cam.z), k = e.cur * (e.type === 'flood' ? 0.2 : 0.22) * (1 - Math.min(1, Math.max(0, (d - fogFar * 0.45) / (fogFar * 0.4)))); this.pools.setColorAt(i, c.set(TYPES[e.type].col).multiplyScalar(k)); }
    if (this.pooled.length) this.pools.instanceColor.needsUpdate = true;
    this.glowU.uScale.value = viewH / (2 * Math.tan((fov * Math.PI) / 360));
    this.glowU.uFogFar.value = fogFar;
    if (this.flames) this.flames.material.uniforms.uTime.value = t;
    if (this.smoke) { this.smoke.material.uniforms.uTime.value = t; this.smoke.material.uniforms.uSmoke.value.copy(smokeCol); }
    // hand the real lights to the strongest sources near the camera
    if (this.lights.length) {
      this.pickT -= dt;
      if (this.pickT <= 0) {
        this.pickT = 0.25;
        const cand = [];
        for (const e of this.list) { const d = Math.hypot(e.x - cam.x, e.z - cam.z); if (d < 50) cand.push([d / (TYPES[e.type].night ? on + 0.01 : 1), e]); }
        cand.sort((a, b) => a[0] - b[0]);
        this.lights.forEach((L, k) => { const e = cand[k] && cand[k][1]; L.userData.src = e || null; if (e) { L.position.set(e.x, e.y - 0.3, e.z); L.color.set(TYPES[e.type].col); L.distance = TYPES[e.type].range; } });
      }
      for (const L of this.lights) { const e = L.userData.src; L.intensity = e ? TYPES[e.type].li * e.cur : 0; }
    }
  }
  setVisible(v) { for (const o of [this.glows, this.pools, this.flames, this.smoke]) if (o) o.visible = v; }
}
