// Pooled visual effects: particles (one instanced mesh), bullet tracers, the muzzle flash, muzzle smoke,
// bullet impacts (dust, chips or splinters, a soft cloud of dust, sparks off metal, and a hole that stays a while on
// the ground or the wall it hit), a mist where a bullet hits a zombie, and spent casings (brass and red shotgun
// shells) that bounce on the ground. Nothing is allocated per shot.
import * as THREE from 'three';
import { gunMaterials, flashTexture } from './gunModels.js';
import { zoneAt, LOOK } from './island/zones.js';

const CASE = { brass: { n: 40, r: 0.0065, len: 0.03 }, shell: { n: 12, r: 0.0125, len: 0.07 } }; // a little larger than real, to read at a distance

const MAXP = 400, MAXS = 40, MAXH = 32, MAXW = 48, MAXF = 72, MAXK = 60, MAXL = 48;
// impacts: how long a hole in a wall and in the ground stays (s), the soft dust clouds (size m, life s) and sparks
export const IMPACT = { wallLife: 20, groundLife: 10, puff: { size: 0.32, life: 0.9 }, spark: { speed: 7, life: 0.22 }, flake: { life: 3.2, fall: 0.9 }, ripple: { life: 0.9, size: 1.4, a: 0.55 } };
// what each surface throws when a bullet stops in it: chips (colour, count), a dust cloud (colour, size), the colour of
// the hole left in it, sparks, and flakes that drift down (leaves from a tree, ash from a burnt one, glass glints)
export const SURF = {
  wall: { chip: 0x8a5a36, n: 6, puff: 0xcfc6b4, ps: 0.6, hole: 0xd8d0c0 }, // plaster and wood (a house's walls)
  wood: { chip: 0x7a5434, n: 7, puff: 0xb8a078, ps: 0.45, hole: 0x4a3426, splinter: true }, // boards, logs, crates
  concrete: { chip: 0x9a9890, n: 6, puff: 0xd0ccc4, ps: 0.7, hole: 0x8a8880 },
  brick: { chip: 0x8a4a34, n: 6, puff: 0xb07860, ps: 0.65, hole: 0x5a3026 },
  glass: { chip: 0xdff2f8, n: 8, puff: 0, ps: 0, hole: 0xf0f6f8, glint: true }, // shards that catch the light, a star crack
  tree: { chip: 0x5a4030, n: 6, puff: 0x9a8060, ps: 0.4, hole: 0x2a2018, flakes: true }, // bark, and leaves shaken loose
  metal: { sparks: true, puff: 0x8a8680, ps: 0.35, hole: 0x3a3a3a },
};
// a bullet hole made in code (no file): a dark, chipped core and a ring of lighter, broken surface round it, soft at the rim.
// Grey, so each hole takes the colour of what it hit (instance colours)
function holeTexture() {
  const N = 32, a = new Uint8Array(N * N * 4);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const dx = ((x + 0.5) / N) * 2 - 1, dy = ((y + 0.5) / N) * 2 - 1, r = Math.hypot(dx, dy), ang = Math.atan2(dy, dx);
    const jag = 0.07 * Math.sin(ang * 5 + 1.3) + 0.05 * Math.sin(ang * 11 + 0.4) + 0.03 * Math.sin(ang * 23);
    const core = 0.26 + jag * 0.6, ring = 0.72 + jag, i = (y * N + x) * 4;
    const l = r < core ? 14 : 170, al = r < core ? 240 : r < ring ? 150 * (1 - (r - core) / (ring - core)) : 0;
    a[i] = a[i + 1] = a[i + 2] = l; a[i + 3] = Math.round(Math.max(0, al));
  }
  const t = new THREE.DataTexture(a, N, N); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  return t;
}
// soft clouds of dust (and the mist of a hit): round points that swell and fade, lit by the light of the moment
const PUFF_VS = /* glsl */`
attribute float aSize; attribute float aA; attribute vec3 aCol;
uniform float uScale; varying float vA; varying vec3 vCol;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
  float d = -mv.z; gl_PointSize = clamp(aSize * uScale / max(d, 0.2), 1.0, 160.0);
  vA = aA * (1.0 - smoothstep(70.0, 130.0, d)); vCol = aCol;
}`;
const PUFF_FS = /* glsl */`
uniform float uLight; varying float vA; varying vec3 vCol;
void main() {
  vec2 q = gl_PointCoord - 0.5; float d = length(q) * 2.0;
  float lumpy = 0.85 + 0.15 * sin(q.x * 17.0 + q.y * 11.0) * sin(q.y * 13.0 - q.x * 7.0); // not a clean disc
  float a = (1.0 - smoothstep(0.15, 1.0, d * lumpy)) * vA;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vCol * uLight, a);
}`;
// a particle near the eye is drawn smaller, and not at all within hide (m): a chip of a hit a metre away that flies at
// the camera would cover half the view (seen in the promo capture as big brown squares round the crosshair)
export const NEAR = { hide: 0.4, full: 1.5 };
// tracers by gun: streak length (m), thickness, how fast the streak flies (m/s), colour; every: one in n rounds shows
const TRACER = { crossbow: { len: 0.8, w: 0.026, speed: 110, col: 0xc8a070 }, pistol: { len: 2.5, w: 0.03, speed: 260, col: 0xffe0a0 }, smg: { len: 2.2, w: 0.028, speed: 280, col: 0xffd890, every: 2 }, shotgun: { len: 1.4, w: 0.022, speed: 220, col: 0xffd6a0 }, rifle: { len: 5, w: 0.04, speed: 340, col: 0xfff2c0 }, turret: { len: 2.5, w: 0.03, speed: 260, col: 0xfff1a0 } };
// the third-person muzzle flash: size (m) by gun
const FLASH = { crossbow: 0, flamer: 0, pistol: 0.42, smg: 0.36, shotgun: 0.75, rifle: 0.6, turret: 0.4 };
const _zAxis = new THREE.Vector3(0, 0, 1), _up = new THREE.Vector3(0, 1, 0), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _c = new THREE.Color(), _e = new THREE.Euler(), _dq = new THREE.Quaternion();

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
    // the hole texture on the ground holes too (a chipped ring, not a flat dark disc)
    const HT = holeTexture();
    this.holes.material.dispose(); this.holes.material = new THREE.MeshLambertMaterial({ color: 0x8a7a64, map: HT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
    // holes in walls, doors and drums: flat quads turned to the face that was hit, tinted by what it is
    this.decals = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshLambertMaterial({ color: 0xffffff, map: HT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), MAXW);
    this.decals.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.decals.frustumCulled = false; this.decals.count = 0; this.decals.setColorAt(0, _c.set(0xffffff)); scene.add(this.decals);
    this.decalList = []; for (let i = 0; i < MAXW; i++) this.decalList.push({ on: false, p: new THREE.Vector3(), q: new THREE.Quaternion(), s: 0.05, life: 0, col: new THREE.Color() });
    this.di = 0;
    // soft dust clouds and the mist of a hit: one Points draw
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(MAXF * 3), 3).setUsage(THREE.DynamicDrawUsage));
    pg.setAttribute('aSize', new THREE.BufferAttribute(new Float32Array(MAXF), 1).setUsage(THREE.DynamicDrawUsage));
    pg.setAttribute('aA', new THREE.BufferAttribute(new Float32Array(MAXF), 1).setUsage(THREE.DynamicDrawUsage));
    pg.setAttribute('aCol', new THREE.BufferAttribute(new Float32Array(MAXF * 3), 3).setUsage(THREE.DynamicDrawUsage));
    pg.setDrawRange(0, 0);
    this.puffU = { uScale: { value: 400 }, uLight: { value: 1 } };
    this.puffs = new THREE.Points(pg, new THREE.ShaderMaterial({ uniforms: this.puffU, vertexShader: PUFF_VS, fragmentShader: PUFF_FS, transparent: true, depthWrite: false }));
    this.puffs.frustumCulled = false; this.puffs.renderOrder = 3; scene.add(this.puffs);
    this.puffList = []; for (let i = 0; i < MAXF; i++) this.puffList.push({ on: false, p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0, max: 1, size: 0.3, a: 0.5, col: new THREE.Color() });
    this.fi = 0;
    // sparks: thin bright streaks along their flight (metal hits, headshots)
    const kg = new THREE.BoxGeometry(1, 1, 1); kg.translate(0, 0, -0.5);
    this.sparkMesh = new THREE.InstancedMesh(kg, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), MAXK);
    this.sparkMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.sparkMesh.frustumCulled = false; this.sparkMesh.count = 0; this.sparkMesh.setColorAt(0, _c.set(0xffffff)); scene.add(this.sparkMesh);
    this.sparkList = []; for (let i = 0; i < MAXK; i++) this.sparkList.push({ on: false, p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0, max: 1, col: new THREE.Color() });
    // flakes: leaves shaken off a tree (or ash off a burnt one), small flat quads that flutter down
    const lg = new THREE.PlaneGeometry(1, 0.6); lg.translate(0, 0, 0);
    this.flakes = new THREE.InstancedMesh(lg, new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide }), MAXL);
    this.flakes.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.flakes.frustumCulled = false; this.flakes.count = 0; this.flakes.setColorAt(0, _c.set(0xffffff)); scene.add(this.flakes);
    this.flakeList = []; for (let i = 0; i < MAXL; i++) this.flakeList.push({ on: false, p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0, s: 0.08, ph: 0, spin: 0, col: new THREE.Color() });
    this.li = 0;
    this.ki = 0;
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
    // rings that spread on the water where a bullet goes in (made now, so their shader compiles while loading)
    this.ripples = [];
    const rw = new THREE.RingGeometry(0.88, 1, 28).rotateX(-Math.PI / 2);
    for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(rw, new THREE.MeshBasicMaterial({ color: 0xe8f4f6, transparent: true, opacity: 0, depthWrite: false })); m.visible = false; m.renderOrder = 2; m.userData.t = 0; scene.add(m); this.ripples.push(m); }
    this.rpi = 0;
  }
  // a ring on the water at (x, y, z), starting after wait seconds
  ripple(x, y, z, wait = 0, size = 1) {
    const m = this.ripples[this.rpi]; this.rpi = (this.rpi + 1) % this.ripples.length;
    m.position.set(x, y + 0.03, z); m.userData.t = -wait; m.userData.size = size; m.scale.setScalar(0.1); m.material.opacity = 0; m.visible = true;
  }
  // a bullet hit on a zombie: blood (or dust), a mist, sparks for a headshot, more for a kill; kind tints it
  hit(pos, dir, o = {}) {
    const blood = this.blood, k = o.kind;
    const col = k === 'spitter' ? 0x86c83a : k === 'bloater' ? 0xc6bc3a : blood ? 0x7a1010 : 0x4a3d30;
    const n = (o.head ? 12 : 7) + (o.kill ? 8 : 0);
    this.burst(pos, n, col, { speed: o.head ? 4.5 : 3.2, life: 0.5, size: 0.045, dir, jitter: 0.3, grav: 12 }); // small chips: the mist below is the body of the hit
    if (o.head) this.sparks(pos, 7, 0xfff0c0, { speed: 5, life: 0.16, dir }); // the crack of a headshot
    // a mist where the bullet went in: red with Blood on, a grey-brown dust with it off, the spitter's and bloater's own colour
    const mist = k === 'spitter' ? 0x7ab83a : k === 'bloater' ? 0xb8ac3a : blood ? 0x6a0c0c : 0x6a5c4a;
    this.puff(pos, o.head ? 4 : o.kill ? 3 : 2, mist, { size: o.head ? 0.7 : 0.5, life: 0.6, a: blood || k ? 0.75 : 0.6, speed: 0.8, dir, rise: 0.15 });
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
  // soft clouds that swell and fade: o.size (m), o.life (s), o.a (opacity), o.speed, o.dir (pushed along it), o.rise (m/s up)
  puff(pos, n, color, o = {}) {
    for (let k = 0; k < n; k++) {
      const F = this.puffList[this.fi]; this.fi = (this.fi + 1) % MAXF;
      F.on = true; F.p.copy(pos); const sp = o.speed ?? 0.6;
      F.v.set((Math.random() - 0.5) * 2, Math.random() * 0.8, (Math.random() - 0.5) * 2).multiplyScalar(sp * (0.5 + Math.random()));
      if (o.dir) F.v.addScaledVector(o.dir, sp * 0.8);
      F.v.y += o.rise ?? 0.35;
      F.max = F.life = (o.life ?? IMPACT.puff.life) * (0.75 + Math.random() * 0.5);
      F.size = (o.size ?? IMPACT.puff.size) * (0.7 + Math.random() * 0.6); F.a = o.a ?? 0.5;
      F.col.set(color).offsetHSL(0, 0, (Math.random() - 0.5) * 0.06);
    }
  }
  // bright streaks that fly off and fall (o.speed, o.life, o.dir: thrown back along it, o.normal: off this face)
  sparks(pos, n, color, o = {}) {
    for (let k = 0; k < n; k++) {
      const S = this.sparkList[this.ki]; this.ki = (this.ki + 1) % MAXK;
      S.on = true; S.p.copy(pos); const sp = (o.speed ?? IMPACT.spark.speed) * (0.5 + Math.random() * 0.8);
      S.v.set((Math.random() - 0.5) * 2, Math.random() * 1.4 - 0.2, (Math.random() - 0.5) * 2).normalize();
      if (o.normal) { S.v.addScaledVector(o.normal, 1.2); } else if (o.dir) S.v.addScaledVector(o.dir, -0.8);
      S.v.normalize().multiplyScalar(sp);
      S.max = S.life = (o.life ?? IMPACT.spark.life) * (0.6 + Math.random() * 0.8); S.col.set(color);
    }
  }
  // a hole on a wall, a door or a drum, turned to the face n, tinted col
  decal(pos, n, size, col) {
    const D = this.decalList[this.di]; this.di = (this.di + 1) % MAXW;
    D.on = true; D.p.copy(pos).addScaledVector(n, 0.004); D.q.setFromUnitVectors(_zAxis, n); D.q.multiply(_dq.setFromAxisAngle(_zAxis, Math.random() * 6.28));
    D.s = size; D.life = IMPACT.wallLife; D.col.set(col);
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
  // a bullet stopped by the ground (chips, a dust cloud and a hole), a wall (splinters, plaster dust and a hole in it)
  // or a drum (sparks and a dent); p: the pellet (one sound a shot); o.surf 'ground' | 'wall' | 'metal', o.normal the
  // face hit, o.dir the shot (looks only: the sound is as before, wood or ground)
  impact(pos, wood, p = 0, o = {}) {
    const surf = o.surf || (wood ? 'wall' : 'ground'), n = o.normal, back = n ? _p.copy(n) : null, few = p > 0, S = SURF[surf];
    if (surf === 'ground' && this.ground && this.ground.depth && this.ground.depth(pos.x, pos.z) > 0.08) this.splash(pos, few);
    else if (S && S.sparks) {
      this.sparks(pos, few ? 5 : 12, 0xffd27a, { normal: n, dir: o.dir });
      this.puff(pos, 1, S.puff, { size: S.ps, life: 0.6, a: 0.45, speed: 0.4, dir: back, rise: 0.2 });
      if (n) this.decal(pos, n, 0.03 + Math.random() * 0.015, S.hole);
    } else if (S) {
      const k = few ? 0.5 : 1;
      this.burst(pos, Math.max(1, Math.round(S.n * k)), S.chip, S.glint ? { speed: 3.6, life: 0.55, size: 0.03, grav: 11, jitter: 0.1, dir: back, up: 1.6 }
        : { speed: S.splinter ? 3.8 : 3.2, life: 0.45, size: S.splinter ? 0.06 : 0.05, grav: 10, jitter: 0.3, dir: back });
      if (S.puff) this.puff(pos, few ? 1 : 2, S.puff, { size: S.ps, life: 1.1, a: 0.6, speed: 0.5, dir: back, rise: 0.12 });
      if (S.glint) this.sparks(pos, few ? 2 : 4, 0xe8f6ff, { normal: n, dir: o.dir, speed: 3, life: 0.14 });
      if (n) this.decal(pos, n, (S.glint ? 0.07 : 0.045) + Math.random() * 0.025, S.hole);
      if (S.flakes) this.shake(pos, few ? 2 : 5);
    } else {
      const zone = zoneAt(pos.x, pos.z), dust = LOOK[zone].dust; // the ground's own dust: sand on the coast, ash by the volcano
      this.burst(pos, few ? 2 : 4, zone === 'ash' ? 0x2a2624 : 0x6e5e44, { speed: 3.4, up: 2.2, life: 0.5, size: 0.045, grav: 12, jitter: 0.3 }); // chips of dirt
      this.puff(pos, few ? 1 : 2, dust, { size: 0.6, life: 1.1, a: 0.6, speed: 0.5, rise: 0.4 }); // a cloud of dust
      const H = this.holeList[this.hi]; this.hi = (this.hi + 1) % MAXH;
      H.on = true; H.p.set(pos.x, (this.ground ? this.ground.height(pos.x, pos.z) : pos.y) + 0.02, pos.z); H.s = 0.05 + Math.random() * 0.035; H.a = Math.random() * 6; H.life = IMPACT.groundLife;
    }
    if (p === 0 && this.onImpact) this.onImpact(pos, wood);
  }
  // a bullet into water: a spout of white drops and a ring on the surface
  splash(pos, few) {
    const y = this.ground.height(pos.x, pos.z) + this.ground.depth(pos.x, pos.z), at = _s.set(pos.x, y, pos.z);
    this.burst(at, few ? 4 : 9, 0xdfeef2, { speed: 2.6, up: 4, life: 0.6, size: 0.04, grav: 9, jitter: 0.08 });
    this.puff(at, 1, 0xe8f2f4, { size: 0.5, life: 0.5, a: 0.5, speed: 0.2, rise: 0.6 });
    this.ripple(at.x, at.y, at.z, 0, few ? 0.8 : 1.1); if (!few) this.ripple(at.x, at.y, at.z, 0.16, 0.75); // a ring, and a second inside it
  }
  // leaves shaken loose from the crown above a hit on a trunk (ash flakes off a burnt tree), drifting down
  shake(pos, n) {
    const zone = zoneAt(pos.x, pos.z), ash = zone === 'ash', dry = zone === 'dry';
    for (let k = 0; k < n; k++) {
      const F = this.flakeList[this.li]; this.li = (this.li + 1) % MAXL;
      F.on = true; F.p.set(pos.x + (Math.random() - 0.5) * 3, pos.y + 2 + Math.random() * 4, pos.z + (Math.random() - 0.5) * 3);
      F.v.set((Math.random() - 0.5) * 0.6, -IMPACT.flake.fall * (0.7 + Math.random() * 0.6), (Math.random() - 0.5) * 0.6);
      F.life = IMPACT.flake.life * (0.7 + Math.random() * 0.6); F.s = ash ? 0.07 : 0.13 + Math.random() * 0.06; F.ph = Math.random() * 6; F.spin = 2 + Math.random() * 3;
      F.col.set(ash ? 0x3a3634 : dry ? 0x9aa050 : k % 3 ? 0x4f8a34 : 0x6fa844).offsetHSL(0, 0, (Math.random() - 0.5) * 0.08);
    }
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
    this.updateImpacts(dt);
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
    for (const m of this.ripples) {
      if (!m.visible) continue;
      const u = m.userData; u.t += dt; if (u.t < 0) continue;
      const k = u.t / IMPACT.ripple.life; if (k >= 1) { m.visible = false; continue; }
      m.scale.setScalar(u.size * IMPACT.ripple.size * (0.1 + 0.9 * (1 - (1 - k) * (1 - k)))); m.material.opacity = IMPACT.ripple.a * (1 - k);
    }
    for (const m of this.rings) {
      if (!m.visible) continue;
      const u = m.userData; u.t += dt; const k = u.t / u.max;
      if (k >= 1) { m.visible = false; continue; }
      m.scale.setScalar(Math.max(0.1, u.r * (1 - (1 - k) * (1 - k)))); m.material.opacity = 0.9 * (1 - k);
    }
  }
  // wall holes, dust clouds and sparks
  updateImpacts(dt) {
    let n = 0;
    for (const F of this.flakeList) {
      if (!F.on) continue;
      F.life -= dt; if (F.life <= 0) { F.on = false; continue; }
      F.ph += dt * F.spin; F.p.addScaledVector(F.v, dt); F.p.x += Math.sin(F.ph) * 0.5 * dt; F.p.z += Math.cos(F.ph * 0.7) * 0.4 * dt;
      if (this.ground) { const g = this.ground.height(F.p.x, F.p.z) + 0.02; if (F.p.y < g) { F.p.y = g; F.v.set(0, 0, 0); F.spin = 0; } }
      const s = F.s * Math.min(1, F.life * 1.5);
      _m.compose(F.p, _dq.setFromEuler(_e.set(Math.sin(F.ph) * 1.2, F.ph * 0.6, Math.cos(F.ph) * 0.8)), _s.set(s, s, s));
      this.flakes.setMatrixAt(n, _m); this.flakes.setColorAt(n, F.col); n++;
    }
    this.flakes.count = n; if (n) { this.flakes.instanceMatrix.needsUpdate = true; this.flakes.instanceColor.needsUpdate = true; }
    n = 0;
    for (const D of this.decalList) {
      if (!D.on) continue;
      D.life -= dt; if (D.life <= 0) { D.on = false; continue; }
      const s = D.s * Math.min(1, D.life * 0.5);
      _m.compose(D.p, D.q, _s.set(s, s, 1)); this.decals.setMatrixAt(n, _m); this.decals.setColorAt(n, D.col); n++;
    }
    this.decals.count = n; if (n) { this.decals.instanceMatrix.needsUpdate = true; this.decals.instanceColor.needsUpdate = true; }
    const G = this.puffs.geometry, pa = G.attributes.position.array, sa = G.attributes.aSize.array, aa = G.attributes.aA.array, ca = G.attributes.aCol.array;
    n = 0;
    for (const F of this.puffList) {
      if (!F.on) continue;
      F.life -= dt; if (F.life <= 0) { F.on = false; continue; }
      F.p.addScaledVector(F.v, dt); F.v.multiplyScalar(1 - 2.2 * dt);
      const k = 1 - F.life / F.max; let a = F.a * Math.min(1, k * 8) * (1 - k) * (1 - k);
      if (this.eye) { const d = F.p.distanceTo(this.eye); if (d < 1.2) a *= Math.max(0, (d - 0.5) / 0.7); } // never a cloud over the eye
      pa[n * 3] = F.p.x; pa[n * 3 + 1] = F.p.y; pa[n * 3 + 2] = F.p.z; sa[n] = F.size * (0.55 + 1.3 * Math.sqrt(k)); aa[n] = a;
      ca[n * 3] = F.col.r; ca[n * 3 + 1] = F.col.g; ca[n * 3 + 2] = F.col.b; n++;
    }
    G.setDrawRange(0, n); this.puffs.visible = n > 0;
    if (n) for (const at of ['position', 'aSize', 'aA', 'aCol']) G.attributes[at].needsUpdate = true;
    n = 0;
    for (const S of this.sparkList) {
      if (!S.on) continue;
      S.life -= dt; if (S.life <= 0) { S.on = false; continue; }
      S.v.y -= 9 * dt; S.p.addScaledVector(S.v, dt);
      const sp = S.v.length(), k = S.life / S.max;
      if (sp < 1e-3) continue;
      _q.setFromUnitVectors(_zAxis, _p.copy(S.v).divideScalar(sp)); // the streak (local -z) trails behind the spark
      _m.compose(S.p, _q, _s.set(0.012, 0.012, Math.min(0.25, sp * 0.02) * (0.4 + 0.6 * k)));
      this.sparkMesh.setMatrixAt(n, _m); this.sparkMesh.setColorAt(n, _c.copy(S.col).multiplyScalar(0.4 + 0.6 * k)); n++;
    }
    this.sparkMesh.count = n; if (n) { this.sparkMesh.instanceMatrix.needsUpdate = true; this.sparkMesh.instanceColor.needsUpdate = true; }
  }
  // points are sized in pixels: the game passes the view's height and field of view (as the glows do)
  setView(viewH, fov) { this.puffU.uScale.value = viewH / (2 * Math.tan((fov * Math.PI) / 360)); }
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
  setLight(k) { this.pm.material.color.setScalar(k); this.puffU.uLight.value = k; }
  clear() { for (const S of this.splatList) S.on = false; this.splats.count = 0; for (const m of this.rings) m.visible = false; for (const m of this.ripples) m.visible = false; for (const P of this.parts) P.on = false; for (const m of this.tracers) m.visible = false; for (const H of this.holeList) H.on = false; this.holes.count = 0; for (const D of this.decalList) D.on = false; this.decals.count = 0; for (const F of this.puffList) F.on = false; this.puffs.geometry.setDrawRange(0, 0); for (const S of this.sparkList) S.on = false; this.sparkMesh.count = 0; for (const F of this.flakeList) F.on = false; this.flakes.count = 0; this.pm.count = 0; for (const K of Object.values(this.cases)) { for (const c of K.list) c.on = false; for (const m of K.meshes) m.count = 0; } }
}
