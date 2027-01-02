import * as THREE from 'three';
import { surfaceOf, worldMaterial, treeMaterial } from '../env/pbr.js';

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
export const pbrOn = () => PBR; // Medium and High: geometry for a world material needs the pbr attribute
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
  const B = geom.parameters;
  if (geom.type === 'BoxGeometry' && B.widthSegments === 1 && B.heightSegments === 1 && B.depthSegments === 1 && s[0] > 0 && s[1] > 0 && s[2] > 0) {
    // a plain box: the same triangles from boxPart, without toNonIndexed and applyMatrix4 (most of the houses' parts)
    _e.set(r[0], r[1], r[2]); _q.setFromEuler(_e); _m.compose(_v.set(p[0], p[1], p[2]), _q, _s.set(s[0], s[1], s[2]));
    const b = boxPart(B.width, B.height, B.depth, hex, _m, jitter); // the box itself is left as it was (the kit shares one)
    b.userData.hex = hex; // what it is made of, for a bullet that stops in it (collision.js addPiece)
    return b;
  }
  const g = colored(geom, hex, jitter);
  g.userData.hex = hex;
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

// the same box as part(new THREE.BoxGeometry(w, h, d), hex, ...), written straight into arrays with the matrix m (its
// place and turn, and whatever holds it) already applied. The city's blocks are thousands of small boxes, and making each
// as a BoxGeometry, then toNonIndexed, colours and applyMatrix4 took most of their building time.
const BOXF = [];
for (let a = 0; a < 3; a++) for (const s of [1, -1]) {
  const b = (a + 1) % 3, c = (a + 2) % 3, uv = s > 0 ? [[-1, -1], [1, -1], [1, 1], [-1, 1]] : [[-1, -1], [-1, 1], [1, 1], [1, -1]];
  const cor = uv.map(([u, v]) => { const p = [0, 0, 0]; p[a] = s; p[b] = u; p[c] = v; return p; }), n = [0, 0, 0]; n[a] = s;
  BOXF.push({ n, v: [cor[0], cor[1], cor[2], cor[0], cor[2], cor[3]] });
}
// boxAt(w, h, d, colour, [x,y,z], [rx,ry,rz], [sx,sy,sz], jitter): part(new THREE.BoxGeometry(w, h, d), ...) without
// making the BoxGeometry at all
export function boxAt(w, h, d, hex, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1], jitter = 0) {
  _e.set(r[0], r[1], r[2]); _q.setFromEuler(_e); _m.compose(_v.set(p[0], p[1], p[2]), _q, _s.set(s[0], s[1], s[2]));
  return boxPart(w, h, d, hex, _m, jitter);
}
export function boxPart(w, h, d, hex, m, jitter = 0, rand = Math.random) {
  const { pos, nor, col, pb } = boxArrays(w, h, d, hex, m, jitter, rand);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  if (pb) g.setAttribute('pbr', new THREE.BufferAttribute(pb, 2, true));
  return g;
}
// the same box as plain arrays in the shape merge() reads (attributes.position.array and .count, normal, color, pbr),
// without a BufferGeometry and its attributes: Downtown's blocks are about 20,000 boxes. Only for a part that goes
// straight into merge() (it has no applyMatrix4, clone or the rest)
const liteAttr = (array, itemSize) => ({ array, itemSize, count: array.length / itemSize });
export function boxLite(w, h, d, hex, m, jitter = 0, rand = Math.random) {
  const { pos, nor, col, pb } = boxArrays(w, h, d, hex, m, jitter, rand);
  const attributes = { position: liteAttr(pos, 3), normal: liteAttr(nor, 3), color: liteAttr(col, 3) };
  if (pb) attributes.pbr = liteAttr(pb, 2);
  return { attributes, userData: {} };
}
// BOXF flat (corner signs per vertex, a normal per face), and each colour's linear value once: a box is 36 vertices,
// and the city builds about 20,000 of them
const BV = new Float64Array(108), BN = new Float64Array(18), LIN = new Map();
BOXF.forEach((F, f) => { BN.set(F.n, f * 3); F.v.forEach((c, q) => BV.set(c, (f * 6 + q) * 3)); });
function linear(hex) {
  let c = LIN.get(hex);
  if (!c) { _c.set(hex); LIN.set(hex, (c = [_c.r, _c.g, _c.b])); }
  return c;
}
function boxArrays(w, h, d, hex, m, jitter, rand) {
  const e = m.elements, hw = w / 2, hh = h / 2, hd = d / 2, pos = new Float32Array(108), nor = new Float32Array(108), col = new Float32Array(108);
  const [cr, cg, cb] = linear(hex);
  const e0 = e[0], e1 = e[1], e2 = e[2], e4 = e[4], e5 = e[5], e6 = e[6], e8 = e[8], e9 = e[9], e10 = e[10], e12 = e[12], e13 = e[13], e14 = e[14];
  for (let f = 0; f < 6; f++) {
    const n0 = BN[f * 3], n1 = BN[f * 3 + 1], n2 = BN[f * 3 + 2];
    let nx = e0 * n0 + e4 * n1 + e8 * n2, ny = e1 * n0 + e5 * n1 + e9 * n2, nz = e2 * n0 + e6 * n1 + e10 * n2;
    const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
    for (let t = 0; t < 2; t++) {
      const j = jitter ? 1 + (rand() - 0.5) * jitter : 1, r = cr * j, g = cg * j, b = cb * j;
      for (let o = (f * 6 + t * 3) * 3, end = o + 9; o < end; o += 3) {
        const x = BV[o] * hw, y = BV[o + 1] * hh, z = BV[o + 2] * hd;
        pos[o] = e0 * x + e4 * y + e8 * z + e12; pos[o + 1] = e1 * x + e5 * y + e9 * z + e13; pos[o + 2] = e2 * x + e6 * y + e10 * z + e14;
        nor[o] = nx; nor[o + 1] = ny; nor[o + 2] = nz;
        col[o] = r; col[o + 1] = g; col[o + 2] = b;
      }
    }
  }
  let pb = null;
  if (PBR) { const sf = surfaceOf(hex); if (sf) { pb = new Uint8Array(72); const r = Math.round(sf[0] * 255), mt = Math.round(sf[1] * 255); for (let i = 0; i < 36; i++) { pb[i * 2] = r; pb[i * 2 + 1] = mt; } } }
  return { pos, nor, col, pb };
}

export const MAT = {};
// level: the Graphics setting. Medium and High draw the world physically based (env/pbr.js): the ground and the props
// outside get wet in the rain. Low keeps Lambert, as it always was.
export function makeMaterials(level = 'low') {
  PBR = level === 'medium' || level === 'high';
  MAT.v = PBR ? worldMaterial() : new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  MAT.ground = PBR ? worldMaterial({ wet: true, ground: true }) : MAT.v; // the terrain and the road (damp by zone)
  MAT.prop = PBR ? worldMaterial({ wet: true }) : MAT.v; // rocks, crates and wrecks outdoors
  MAT.vBasic = new THREE.MeshBasicMaterial({ vertexColors: true });
  MAT.tree = PBR ? treeMaterial() : new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide }); // leaves wet, lit through (env/pbr.js)
  MAT.glow = new THREE.MeshBasicMaterial({ color: 0xffd36b });
  MAT.gold = new THREE.MeshLambertMaterial({ color: 0xffc21a, emissive: 0x8a5a00, flatShading: true });
  return MAT;
}
