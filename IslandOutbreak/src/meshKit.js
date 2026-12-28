// A small geometry kit for the survivor: flat or smooth vertex-coloured parts, lofted body sections, capsules
// between two points and shells over a shaped sphere. Every part comes out unindexed with position, normal and
// color, so the parts of one bone merge into one mesh with one shared material.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const C = new THREE.Color();
let seed = 1;
export const reseed = (s) => { seed = s; };
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; // looks the same every build
export const hash3 = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
export const shade = (hex, k) => new THREE.Color(hex).multiplyScalar(k).getHex();
export const mixHex = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), t).getHex();
export const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const at = (g, x, y, z, rx = 0, ry = 0, rz = 0) => { g.rotateX(rx); g.rotateY(ry); g.rotateZ(rz); g.translate(x, y, z); return g; };
export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const cyl = (rt, rb, h, s = 8, hs = 1) => new THREE.CylinderGeometry(rt, rb, h, s, hs);
export const mg = (list) => { const g = mergeGeometries(list, false); for (const x of list) x.dispose(); g.computeBoundingSphere(); return g; };

// camouflage: a colour from the pattern by where the point is, so patches run across faces
export function camoAt(pat, x, y, z) {
  const k = pat.stripes ? Math.floor(y * 14 + Math.sin(x * 9) * 1.5) : Math.floor(x * 9) * 7 + Math.floor(y * 8) * 13 + Math.floor(z * 9) * 3;
  return pat[Math.floor(hash3(k, k * 0.37, 1.3) * pat.length)];
}
const colorOf = (c, x, y, z) => { let h = typeof c === 'function' ? c(x, y, z) : c; if (Array.isArray(h)) h = camoAt(h, x, y, z); return h; };

// a flat part (gear, boots, hard edges): one colour per face with a little variation
export function paint(g, hex, vary = 0.05) {
  const out = g.index ? g.toNonIndexed() : g;
  if (out !== g) g.dispose();
  const p = out.attributes.position, cols = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i += 3) {
    const h = colorOf(hex, (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3, (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3, (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3);
    C.setHex(h).multiplyScalar(1 - vary + rnd() * vary * 2);
    for (let k = 0; k < 3; k++) { cols[(i + k) * 3] = C.r; cols[(i + k) * 3 + 1] = C.g; cols[(i + k) * 3 + 2] = C.b; }
  }
  out.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  if (out.attributes.uv) out.deleteAttribute('uv');
  out.computeVertexNormals();
  return out;
}

// a smooth part (skin, hair, cloth): normals shared across faces, so it shades round. Colour per vertex (skin,
// hair: soft gradients) or, with perFace, one colour per face (cloth, camo: crisp patches on a round surface)
export function smooth(g, color, vary = 0.025, perFace = false) {
  if (g.attributes.uv) g.deleteAttribute('uv');
  if (g.attributes.normal) g.deleteAttribute('normal');
  const m = mergeVertices(g); g.dispose();
  m.computeVertexNormals();
  const out = m.toNonIndexed(); m.dispose();
  const p = out.attributes.position, cols = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    if (perFace) { const f = i - (i % 3); x = (p.getX(f) + p.getX(f + 1) + p.getX(f + 2)) / 3; y = (p.getY(f) + p.getY(f + 1) + p.getY(f + 2)) / 3; z = (p.getZ(f) + p.getZ(f + 1) + p.getZ(f + 2)) / 3; }
    C.setHex(colorOf(color, x, y, z)).multiplyScalar(1 - vary + 2 * vary * hash3(x * 53, y * 53, z * 53));
    cols[i * 3] = C.r; cols[i * 3 + 1] = C.g; cols[i * 3 + 2] = C.b;
  }
  out.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  return out;
}

// a capsule (round ends) from a to b
const _d = new THREE.Vector3(), _q = new THREE.Quaternion(), _Y = new THREE.Vector3(0, 1, 0);
export function capsule(a, b, r, radial = 6, caps = 1) {
  _d.subVectors(b, a); const len = Math.max(1e-4, _d.length());
  const g = new THREE.CapsuleGeometry(r, len, caps, radial);
  _q.setFromUnitVectors(_Y, _d.normalize()); g.applyQuaternion(_q);
  g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
  return g;
}
// a chain of capsules through points, radius per point (tapering strands: brows, lips, fingers, a ponytail)
export function chain(pts, radii, radial = 6) {
  const list = [];
  for (let i = 0; i < pts.length - 1; i++) list.push(capsule(pts[i], pts[i + 1], (radii[i] + radii[i + 1]) / 2, radial));
  return mergeGeometries(list.map((g) => { g.deleteAttribute('uv'); return g; }), false);
}

// a lofted body section: rings (ellipses) stacked along y; each ring { y, a: half width, b: half depth, x, z: centre,
// f: front bulge (chest, quads, biceps), k: back bulge (calf, shoulder blades) }. Closed with flat caps (cap: false
// leaves the ends open). wr: wrinkle depth (cloth), wf: wrinkles round the ring
export function loft(rings, seg = 12, o = {}) {
  const pos = [], n = rings.length;
  for (let i = 0; i < n; i++) {
    const R = rings[i];
    for (let j = 0; j < seg; j++) {
      const t = (j / seg) * Math.PI * 2 + (o.t0 || 0), s = Math.sin(t), c = Math.cos(t);
      const bul = 1 + (R.f || 0) * Math.max(0, c) ** 2 + (R.k || 0) * Math.max(0, -c) ** 2;
      const w = o.wr ? 1 + o.wr * Math.sin(t * (o.wf || 5) + R.y * 41 + i * 1.7) * (R.w ?? 1) : 1;
      pos.push((R.x || 0) + R.a * s * w, R.y, (R.z || 0) + R.b * c * bul * w);
    }
  }
  const walls = [], caps0 = [], caps1 = [];
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < seg; j++) {
    const a = i * seg + j, b = i * seg + (j + 1) % seg, c = a + seg, d = b + seg;
    walls.push(a, c, b, b, c, d);
  }
  const cap = o.cap !== false;
  if (cap) {
    const c0 = pos.length / 3; pos.push(rings[0].x || 0, rings[0].y, rings[0].z || 0);
    const c1 = c0 + 1; pos.push(rings[n - 1].x || 0, rings[n - 1].y, rings[n - 1].z || 0);
    for (let j = 0; j < seg; j++) { caps0.push(c0, j, (j + 1) % seg); caps1.push(c1, (n - 1) * seg + (j + 1) % seg, (n - 1) * seg + j); }
  }
  // wind every group outward: walls away from the ring centre, the end caps away from the next ring
  const P = (k) => new THREE.Vector3(pos[k * 3], pos[k * 3 + 1], pos[k * 3 + 2]);
  const facing = (idx, out) => { const a = P(idx[0]), b = P(idx[1]), c = P(idx[2]); return new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(c, a)).dot(out) > 0; };
  const flip = (idx) => { for (let k = 0; k < idx.length; k += 3) { const t = idx[k + 1]; idx[k + 1] = idx[k + 2]; idx[k + 2] = t; } };
  const mid = Math.max(0, Math.floor((n - 2) / 2)), w0 = walls.slice(mid * seg * 6, mid * seg * 6 + 3);
  const ctr = new THREE.Vector3(rings[mid].x || 0, (rings[mid].y + rings[mid + 1].y) / 2, rings[mid].z || 0);
  const cen = P(w0[0]).add(P(w0[1])).add(P(w0[2])).multiplyScalar(1 / 3).sub(ctr); cen.y = 0;
  if (!facing(w0, cen)) flip(walls);
  const axis = new THREE.Vector3(0, rings[n - 1].y - rings[0].y, 0);
  if (cap && !facing(caps1, axis)) flip(caps1);
  if (cap && !facing(caps0, axis.clone().negate())) flip(caps0);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex([...walls, ...caps0, ...caps1]);
  return g;
}

// shells over a shaped sphere: shape(n, out, off) puts the point of unit direction n, off metres out from the skin.
// off(n) and color(n) are read per point; a triangle with no point where keep(n) holds is left out
// an icosphere: even triangles all over, so an edge (the hairline, a beard's line) has no long thin steps
const UNIT = (() => { const g = new THREE.IcosahedronGeometry(1, 12); g.deleteAttribute('uv'); g.deleteAttribute('normal'); const m = mergeVertices(g, 1e-6); g.dispose(); return m; })();
const _n = new THREE.Vector3(), _v = new THREE.Vector3();
export function shell(shape, off, color, keep = null) {
  const P = UNIT.attributes.position, N = P.count, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), ok = new Uint8Array(N);
  for (let i = 0; i < N; i++) {
    _n.fromBufferAttribute(P, i);
    shape(_n, _v, off(_n));
    pos[i * 3] = _v.x; pos[i * 3 + 1] = _v.y; pos[i * 3 + 2] = _v.z;
    C.setHex(color(_n)); col[i * 3] = C.r; col[i * 3 + 1] = C.g; col[i * 3 + 2] = C.b;
    ok[i] = !keep || keep(_n) ? 1 : 0;
  }
  const I = UNIT.index.array, idx = [];
  for (let t = 0; t < I.length; t += 3) if (ok[I[t]] || ok[I[t + 1]] || ok[I[t + 2]]) idx.push(I[t], I[t + 1], I[t + 2]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setIndex(idx); g.computeVertexNormals();
  const out = g.toNonIndexed(); g.dispose();
  return out;
}
