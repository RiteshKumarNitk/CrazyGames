import * as THREE from 'three';
import { surfaceOf, worldMaterial } from '../env/pbr.js';

export function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};

function hash(ix, iz) {
  let h = (ix * 374761393 + iz * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

export function noise2(x, z) {
  const ix = Math.floor(x), iz = Math.floor(z);
  const fx = x - ix, fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx), uz = fz * fz * (3 - 2 * fz);
  const a = hash(ix, iz), b = hash(ix + 1, iz), c = hash(ix, iz + 1), d = hash(ix + 1, iz + 1);
  return lerp(lerp(a, b, ux), lerp(c, d, ux), uz) * 2 - 1;
}

export function fbm(x, z, oct = 4) {
  let s = 0, amp = 1, f = 1, norm = 0;
  for (let i = 0; i < oct; i++) {
    s += noise2(x * f, z * f) * amp;
    norm += amp;
    amp *= 0.5;
    f *= 2.03;
  }
  return s / norm;
}

// ---------- geometry helpers: everything is non-indexed with a colour attribute ----------
const _c = new THREE.Color();

export function colored(geom, hex, jitter = 0, rand = Math.random) {
  const g = geom.index ? geom.toNonIndexed() : geom;
  const n = g.attributes.position.count;
  const col = new Float32Array(n * 3);
  _c.set(hex);
  for (let i = 0; i < n; i += 3) {
    const j = jitter ? 1 + (rand() - 0.5) * jitter : 1;
    for (let k = 0; k < 3 && i + k < n; k++) {
      col[(i + k) * 3] = _c.r * j;
      col[(i + k) * 3 + 1] = _c.g * j;
      col[(i + k) * 3 + 2] = _c.b * j;
    }
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  if (g.attributes.uv) g.deleteAttribute('uv');
  if (!g.attributes.normal) g.computeVertexNormals();
  return g;
}

// Graphics Medium and High: each part keeps what it is made of (glass, metal, paint ...), and merge() writes it as the
// 'pbr' attribute for the world material (env/pbr.js). Low draws with Lambert and skips it.
let PBR = false;
// a geometry drawn with a world material needs the attribute, even all zeros: without it the shader reads whatever
// value another program left at that slot
export function addPbr(g) {
  if (PBR && !g.attributes.pbr) g.setAttribute('pbr', new THREE.BufferAttribute(new Uint8Array(g.attributes.position.count * 2), 2, true));
  return g;
}
export function merge(list) {
  let total = 0;
  for (const g of list) total += g.attributes.position.count;
  const pb = PBR ? new Uint8Array(total * 2) : null;
  const pos = new Float32Array(total * 3), nor = new Float32Array(total * 3), col = new Float32Array(total * 3);
  let o = 0;
  for (const g of list) {
    const n = g.attributes.position.count;
    pos.set(g.attributes.position.array.subarray(0, n * 3), o * 3);
    if (!g.attributes.normal) g.computeVertexNormals();
    nor.set(g.attributes.normal.array.subarray(0, n * 3), o * 3);
    if (g.attributes.color) col.set(g.attributes.color.array.subarray(0, n * 3), o * 3);
    else col.fill(1, o * 3, (o + n) * 3);
    if (pb) {
      if (g.attributes.pbr) pb.set(g.attributes.pbr.array.subarray(0, n * 2), o * 2);
    }
    o += n;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('color', new THREE.BufferAttribute(col, 3));
  if (pb) out.setAttribute('pbr', new THREE.BufferAttribute(pb, 2, true));
  out.computeBoundingSphere();
  return out;
}

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3();
// part(geometry, colour, [x,y,z], [rx,ry,rz], [sx,sy,sz])
export function part(geom, hex, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1], jitter = 0) {
  const g = colored(geom, hex, jitter);
  _e.set(r[0], r[1], r[2]);
  _q.setFromEuler(_e);
  _m.compose(_v.set(p[0], p[1], p[2]), _q, _s.set(s[0], s[1], s[2]));
  g.applyMatrix4(_m);
  if (PBR) { // the surface rides on the geometry as an attribute, so it survives a clone() before merge()
    const sf = surfaceOf(hex);
    if (sf) { const n = g.attributes.position.count, a = new Uint8Array(n * 2), r = Math.round(sf[0] * 255), m = Math.round(sf[1] * 255); for (let i = 0; i < n; i++) { a[i * 2] = r; a[i * 2 + 1] = m; } g.setAttribute('pbr', new THREE.BufferAttribute(a, 2, true)); }
  }
  return g;
}

export const MAT = {};
// level: the Graphics setting. Medium and High draw the world physically based (env/pbr.js): the ground and the props
// outside get wet in the rain. Low keeps Lambert, as it always was.
export function makeMaterials(level = 'low') {
  PBR = level === 'medium' || level === 'high';
  MAT.v = PBR ? worldMaterial() : new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  MAT.ground = PBR ? worldMaterial({ wet: true }) : MAT.v; // the terrain
  MAT.prop = PBR ? worldMaterial({ wet: true }) : MAT.v; // rocks, crates and wrecks outdoors
  MAT.vBasic = new THREE.MeshBasicMaterial({ vertexColors: true });
  MAT.tree = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide });
  MAT.glow = new THREE.MeshBasicMaterial({ color: 0xffd36b });
  MAT.gold = new THREE.MeshLambertMaterial({ color: 0xffc21a, emissive: 0x8a5a00, flatShading: true });
  return MAT;
}
