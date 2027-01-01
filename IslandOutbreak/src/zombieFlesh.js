// The zombies' bodies as people: a lofted trunk, arms and legs with joints and muscle, hands with fingers, shoes, and
// a skull with sunken sockets, cheekbones, a nose and a jaw of its own. These parts are smooth (their vertices are
// shared, so they shade round and cost about a third of the vertices of a faceted part) and painted per vertex, with
// blood and clean, as shape() in zombieModel.js paints the faceted gear per face. Everything here is in rig units,
// facing +Z (the rig's left is +X), in the same places as the parts it replaced, so the animation is unchanged.
import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { loft } from './meshKit.js';

export const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const hashK = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };

// A smooth part, painted per vertex: color(c, x, y, z, k, clean, i) as shape()'s, with k a number from the vertex's
// place (the same point gets the same colour) and i the vertex (for parts that carry tags, built with merge: false).
// jitter roughens the surface a little; ao darkens what faces the ground (under the jaw, the arms, the belly). The
// shapes made here share their vertices already; a three.js shape (with seams) is merged first. tag (optional): an
// object the painters write while they paint a vertex, { v: the surface (0 cloth, 1 skin, 2 hard), g: eye glow on it },
// reset to { v: 1, g: 0 } before each; it becomes the 'surf' attribute that zombieSkin.js shades by.
export function soft(g, { color, rand, jitter = 0.003, ao = 0.18, merge = false, tag = null }) {
  for (const k of Object.keys(g.attributes)) if (k !== 'position') g.deleteAttribute(k);
  let m = g;
  if (merge || !g.index) { m = mergeVertices(g, 1e-5); if (m !== g) g.dispose(); }
  const p = m.attributes.position;
  if (jitter && rand) for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + (rand() - 0.5) * jitter, p.getY(i) + (rand() - 0.5) * jitter, p.getZ(i) + (rand() - 0.5) * jitter);
  m.computeVertexNormals();
  const n = m.attributes.normal, cols = new Float32Array(p.count * 3), clean = new Float32Array(p.count * 3), c = new THREE.Color(), surf = tag ? new Float32Array(p.count * 2) : null;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 0.25 + 0.5 * hashK(x * 31, y * 31, z * 31), d = 1 - ao * Math.max(0, -n.getY(i));
    if (tag) { tag.v = 1; tag.g = 0; }
    color(c, x, y, z, k, false, i); c.multiplyScalar(d); cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b;
    if (tag) { surf[i * 2] = tag.v; surf[i * 2 + 1] = tag.g; }
    color(c, x, y, z, k, true, i); c.multiplyScalar(d); clean[i * 3] = c.r; clean[i * 3 + 1] = c.g; clean[i * 3 + 2] = c.b;
  }
  m.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  m.setAttribute('clean', new THREE.BufferAttribute(clean, 3));
  if (surf) m.setAttribute('surf', new THREE.BufferAttribute(surf, 2));
  return m;
}

// an icosphere of unit directions, indexed, built once per detail
const SPH = new Map();
function unit(detail) {
  let s = SPH.get(detail);
  if (!s) { const g = new THREE.IcosahedronGeometry(1, detail); g.deleteAttribute('uv'); g.deleteAttribute('normal'); const m = mergeVertices(g, 1e-6); g.dispose(); s = { pos: m.attributes.position.array, index: m.index.array }; SPH.set(detail, s); }
  return s;
}
// a closed round shape: at(n, out, i) puts the point of unit direction n; keep(i), if given, keeps a triangle that
// has a vertex it holds for
export function blob(detail, at, keep = null) {
  const S = unit(detail), N = S.pos.length / 3, pos = new Float32Array(N * 3), n = new THREE.Vector3(), o = new THREE.Vector3();
  for (let i = 0; i < N; i++) { n.fromArray(S.pos, i * 3); at(n, o, i); o.toArray(pos, i * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  let idx = S.index;
  if (keep) { const out = []; for (let t = 0; t < idx.length; t += 3) if (keep(idx[t]) || keep(idx[t + 1]) || keep(idx[t + 2])) out.push(idx[t], idx[t + 1], idx[t + 2]); idx = out; }
  g.setIndex(Array.from(idx));
  return g;
}
export const ellipsoid = (detail, cx, cy, cz, rx, ry, rz) => blob(detail, (n, o) => o.set(cx + n.x * rx, cy + n.y * ry, cz + n.z * rz));

// ------------------------------------------------------------------------------------------------ the trunk
// rings up the trunk: [y, half width, half depth, front bulge (chest, belly), back bulge (seat, shoulder blades), z]
const TRUNK = [[0.86, 0.105, 0.082], [0.93, 0.148, 0.1, 0, 0.16], [1.0, 0.147, 0.098, 0.02, 0.1], [1.09, 0.13, 0.088, 0.05, 0.02],
  [1.19, 0.146, 0.097, 0.05, 0.02], [1.29, 0.166, 0.104, 0.13, 0.05], [1.37, 0.188, 0.104, 0.08, 0.1], [1.43, 0.176, 0.092, 0.02, 0.06],
  [1.48, 0.106, 0.076, 0, 0, 0.004], [1.53, 0.066, 0.064, 0, 0, 0.01], [1.6, 0.06, 0.058, 0, 0, 0.018], [1.67, 0.046, 0.046, 0, 0, 0.02]];
export const BELT = 1.0, COLLAR = 1.468;
// The trunk's shape for a body type. w, d: width and depth overall; hips, waist, chest, sh (shoulders): the width
// there, as a share of w; neck: the neck's thickness (the neck goes up into the skull, so a turned head never shows a
// gap); belly: a round front that hangs (sag moves it down over the belt); bust: a soft chest; flat: the chest's own
// front bulge (0 flat .. 1); hump: muscle or fat across the upper back
export function trunkRings({ w = 1, d = 1, neck = 1, hips = 1, waist = 1, chest = 1, sh = 1, belly = 0, bust = 0, flat = 1, hump = 0, sag = 0, round = 0 }) {
  const L = (a, b, t) => a + (b - a) * Math.min(1, Math.max(0, t));
  const zone = (y) => (y <= 0.93 ? hips : y < 1.09 ? L(hips, waist, (y - 0.93) / 0.16) : y < 1.19 ? waist : y < 1.29 ? L(waist, chest, (y - 1.19) / 0.1) : y < 1.37 ? L(chest, sh, (y - 1.29) / 0.08) : sh);
  return TRUNK.map(([y, a, b, f = 0, k = 0, z = 0]) => {
    const nk = y > 1.5 ? 1 : y > 1.46 ? 0.5 : 0, zw = zone(y) * (1 + round * Math.exp(-(((y - (1.04 - sag)) / 0.13) ** 2))), sw = L(w * zw, neck, nk), sd = L(d * (1 + (zw - 1) * 0.6), neck, nk);
    const bel = belly * Math.exp(-(((y - (1.1 - sag)) / 0.11) ** 2)), bu = bust * Math.exp(-(((y - 1.31) / 0.05) ** 2));
    return { y, a: a * sw, b: b * sd, f: f * (y > 1.22 && y < 1.4 ? flat : 1) + bel + bu, k: k + hump * Math.exp(-(((y - 1.42) / 0.05) ** 2)) + belly * 0.25 * Math.exp(-(((y - 1.05) / 0.12) ** 2)), z, w: nk ? 0 : 1 };
  });
}
// a point on the trunk's front (or back, with back true) at a height and a side offset x: for gear, growths and veins
export function trunkFront(rings, y, x = 0, back = false) {
  const R = trunkAt(rings, y), s = Math.max(-0.97, Math.min(0.97, x / R.a)), c = Math.sqrt(1 - s * s), bul = 1 + (back ? R.k : R.f) * c * c;
  return new THREE.Vector3(x, y, R.z + (back ? -1 : 1) * R.b * c * bul);
}
// the trunk's width and depth at a height (for gear that wraps it: bands, belts, straps)
export function trunkAt(rings, y) {
  let i = 0; while (i < rings.length - 2 && rings[i + 1].y < y) i++;
  const A = rings[i], B = rings[i + 1], t = Math.min(1, Math.max(0, (y - A.y) / (B.y - A.y)));
  const L = (k) => (A[k] || 0) + ((B[k] || 0) - (A[k] || 0)) * t;
  return { y, a: L('a'), b: L('b'), f: L('f'), k: L('k'), z: L('z') };
}
// lofted with a ring between every two below the neck, so what is painted on it (tears, stains, wounds) has points to sit on
export function trunk(rings, cloth = true) {
  const fine = []; rings.forEach((R, i) => { fine.push(R); const N = rings[i + 1]; if (N && N.y < 1.47) { const mid = {}; for (const k of Object.keys(R)) mid[k] = (R[k] + N[k]) / 2; fine.push(mid); } });
  return loft(fine, 12, cloth ? { wr: 0.012, wf: 6 } : {});
}
// a band round the trunk between two heights, pad out from the skin
export function band(rings, y0, y1, pad, seg = 12) {
  const r = (y) => { const R = trunkAt(rings, y); return { ...R, a: R.a + pad, b: R.b + pad }; };
  return loft([r(y0), r((y0 + y1) / 2), r(y1)], seg);
}
// a skirt (a gown, a dress) from the waist down, its hem ragged
export function skirt(y0, y1, a0, b0, a1, b1, rand, rag = 0.06) {
  const rings = [{ y: y0, a: a0, b: b0 }, { y: (y0 + y1) / 2, a: (a0 + a1) / 2, b: (b0 + b1) / 2 }, { y: y1, a: a1, b: b1 }];
  const g = loft(rings, 14, { cap: false, wr: 0.05, wf: 7 }), p = g.attributes.position;
  for (let i = 28; i < 42; i++) p.setY(i, p.getY(i) - rand() * rag); // the last ring's 14 points: a torn hem
  return g;
}

// ------------------------------------------------------------------------------------------------ the head
// head units: the pivot at the top of the neck; the skull's middle, its half sizes, and where the eyes sit
export const HEAD_C = V(0, 0.15, -0.005), HEAD_R = V(0.087, 0.112, 0.106), EYE_AT = V(0.034, 0.121, 0.082);
const dirTo = (x, y, z) => V(x, y, z).normalize();
// o: { w: width, d: depth, h: height (a lower crown), brow, gaunt (hollow cheeks), nose (0 rotted away .. 1), eyeD/browD/cheekD/hollowD (set by headOpts) }
export function headOpts(o = {}) {
  const w = o.w || 1, d = o.d || 1, h = o.h || 1, R = V(HEAD_R.x * w, HEAD_R.y * h, HEAD_R.z * d);
  const eyeD = [-1, 1].map((s) => dirTo((s * EYE_AT.x) / R.x, (EYE_AT.y - HEAD_C.y) / R.y, (EYE_AT.z - HEAD_C.z) / R.z));
  return {
    w, d, h, narrow: o.narrow ?? 0.2, cheek: o.cheek ?? 1, brow: o.brow ?? 1, gaunt: o.gaunt ?? 1, nose: o.nose ?? 1, lumps: o.lumps ?? 1, seed: o.seed || 0, eyeD,
    browD: eyeD.map((e) => dirTo(e.x * 0.98, e.y + 0.24, e.z)),
    cheekD: [-1, 1].map((s) => dirTo(s * 0.72, -0.44, 0.55)), hollowD: [-1, 1].map((s) => dirTo(s * 0.62, -0.74, 0.3)),
  };
}
const _d = new THREE.Vector3();
const near = (n, e, sx, sy, sz) => { _d.subVectors(n, e); return Math.exp(-(_d.x * _d.x / sx + _d.y * _d.y / sy + _d.z * _d.z / sz)); };
// the head's surface at direction n; tag (optional) takes how much of a socket, nostril, mouth or scalp the point is
export function headAt(n, o, out, tag = null) {
  const Rx = HEAD_R.x * o.w, Ry = HEAD_R.y * (o.h || 1), Rz = HEAD_R.z * o.d;
  let x = n.x * Rx, y = n.y * Ry, z = n.z * Rz;
  const front = ss(0.15, 0.75, n.z), below = ss(0.05, -0.85, n.y), back = ss(0.1, -0.9, n.z);
  x *= 1 - (o.narrow ?? 0.2) * front * below - 0.06 * ss(0.35, 0.9, n.z) * ss(-0.05, 0.5, n.y); // the face narrows to the mouth; temples
  y += 0.012 * ss(0.4, 1, n.y) * (1 - 0.6 * front); // the crown sits high toward the back
  z -= 0.012 * back * ss(-0.55, 0.25, n.y) - 0.004 * back * ss(0.2, 0.7, n.y); // the back of the skull
  z -= 0.01 * front * ss(0.25, 0.95, n.y); // the forehead slopes back
  z += 0.05 * ss(-0.45, -0.95, n.y) * ss(0.0, 0.5, n.z); // the upper jaw comes forward under the nose to the mouth
  let sock = 0, push = 0;
  for (const e of o.eyeD) sock = Math.max(sock, near(n, e, 0.042, 0.022, 0.04));
  for (const e of o.browD) push += 0.0078 * o.brow * near(n, e, 0.07, 0.01, 0.05);
  for (const e of o.cheekD) push += 0.0062 * (o.cheek ?? 1) * near(n, e, 0.04, 0.03, 0.04);
  for (const e of o.hollowD) push -= 0.0095 * o.gaunt * near(n, e, 0.05, 0.04, 0.05);
  push -= 0.02 * sock;
  if (o.lumps) push += 0.0025 * o.lumps * Math.sin(n.x * 17 + o.seed) * Math.sin(n.y * 13 + o.seed * 1.3) * Math.sin(n.z * 11 + o.seed * 0.7); // swelling and rot
  const mid = Math.exp(-((n.x / (0.075 + 0.08 * ss(-0.35, -0.66, n.y))) ** 2)) * front; // the nose widens to its wings
  const nose = mid * ss(-0.22, -0.58, n.y) * ss(-0.75, -0.62, n.y) * o.nose;
  out.set(HEAD_C.x + x + n.x * push, HEAD_C.y + y + n.y * push, HEAD_C.z + z + n.z * push + 0.024 * nose);
  if (tag) {
    tag.sock = sock; tag.nostril = mid * Math.exp(-(((n.y + 0.7) / 0.06) ** 2)) * (0.4 + 0.6 * (1 - o.nose));
    tag.mouth = front * ss(-0.8, -0.93, n.y);
    tag.scalp = ss(-0.06, 0.2, n.y + 0.5 * Math.max(0, -n.z) - 0.42 * Math.max(0, n.z)); // above the hairline, down to the nape at the back
  }
  return out;
}
// the head: { geo (positions, indexed), tags: { sock, nostril, mouth, scalp } per vertex }
export function headGeo(o, detail = 7) {
  const N = unit(detail).pos.length / 3, T = { sock: new Float32Array(N), nostril: new Float32Array(N), mouth: new Float32Array(N), scalp: new Float32Array(N) }, t = {};
  const geo = blob(detail, (n, out, i) => { headAt(n, o, out, t); T.sock[i] = t.sock; T.nostril[i] = t.nostril; T.mouth[i] = t.mouth; T.scalp[i] = t.scalp; });
  return { geo, tags: T };
}
// a point on the head for a direction (gear, teeth, horns), off metres out along it
export const onHead = (o, x, y, z, off = 0) => { const n = dirTo(x, y, z); return headAt(n, o, new THREE.Vector3()).addScaledVector(n, off); };
// where an eye's ball sits (its glow), deep in the socket
export const eyeAt = (o, s) => { const e = o.eyeD[s < 0 ? 0 : 1]; return headAt(e, o, new THREE.Vector3()).addScaledVector(e, -0.0045); };
// a hood or a helmet over the head: the skull's shape, off metres out; below low (and over the face, for a hood) it
// tucks in under the skin, so its rim is a clean ramp with some thickness instead of a jagged cut
export function hoodGeo(o, off, detail = 5, face = true, low = -0.5) {
  const plain = { ...o, brow: 0, gaunt: 0, nose: 0, lumps: 0, eyeD: [], browD: [], cheekD: [], hollowD: [] };
  return blob(detail, (n, out) => {
    const open = Math.max(ss(low + 0.06, low - 0.06, n.y), face ? ss(0.22, 0.42, n.z) * ss(0.62, 0.48, n.y) * ss(0.86, 0.7, Math.abs(n.x)) : 0);
    headAt(n, plain, out).addScaledVector(n, off + (-0.016 - off) * open);
  });
}

// the jaw, in its own units (the pivot sits at [0, 0.06, 0.01] in head units): a horseshoe from ear to ear round the
// front of the neck, open at the back (hidden in the neck and under the skull), so it never rings the neck like a
// collar; its sides rise to the ears as the cheeks' lower half
export function jawGeo(o, detail = 2) {
  const S = unit(detail), N = S.pos.length / 3, top = new Float32Array(N), lip = new Float32Array(N), nz = new Float32Array(N);
  const Rx = 0.062 * o.w, Ry = 0.03, Rz = 0.06 * o.d;
  const geo = blob(detail, (n, out, i) => {
    let x = n.x * Rx, y = n.y * Ry, z = n.z * Rz;
    const front = ss(-0.1, 0.95, n.z), side = ss(0.35, -0.3, n.z) * ss(0.2, 0.8, Math.abs(n.x));
    x *= 1 - 0.36 * front;
    if (n.y > 0) y *= 0.3; // a flat top: the floor of the mouth
    y += 0.05 * side; z -= 0.012 * side; // the jaw's angle rises toward the ears
    y -= 0.008 * ss(0.6, 1, n.z) * ss(0.2, -0.8, n.y); z += 0.008 * ss(0.6, 1, n.z) * ss(0.1, -0.7, n.y); // the chin
    out.set(x, -0.034 + y, 0.034 + z);
    top[i] = ss(0.3, 0.65, n.y); lip[i] = ss(0.35, 0.85, n.z) * ss(0.0, 0.5, n.y); nz[i] = n.z;
  }, (i) => nz[i] > -0.3);
  return { geo, tags: { top, lip } };
}
// teeth along the mouth: the upper row on the skull, the lower on the jaw (head or jaw units); gaps where n is false
export function upperTeeth(o, rand, missing = 0.3) {
  const out = [];
  for (let t = -2; t <= 2; t++) { if (rand() < missing) continue; const p = onHead(o, t * 0.13, -0.92, 0.38, -0.004); out.push(p); }
  return out;
}
export function lowerTeeth(rand, missing = 0.35) {
  const out = []; for (let t = -2; t <= 2; t++) { if (rand() < missing) continue; out.push(V(t * 0.0165, -0.028, 0.072 - Math.abs(t) * 0.006)); }
  return out;
}

// a tube through points (a finger, a strand of hair): a ring of sides round each point, square to the path, its end a
// point (the tip) and its start open (it starts inside the palm or the scalp). Far fewer triangles than capsules
export function tube(pts, radii, sides = 5) {
  const pos = [], idx = [], n = pts.length, d = new THREE.Vector3(), u = new THREE.Vector3(), w = new THREE.Vector3(), up = new THREE.Vector3(1, 0, 0);
  for (let i = 0; i < n - 1; i++) {
    d.subVectors(pts[Math.min(n - 1, i + 1)], pts[Math.max(0, i - 1)]).normalize();
    u.crossVectors(d, Math.abs(d.x) > 0.9 ? w.set(0, 0, 1) : up).normalize(); w.crossVectors(d, u).normalize();
    for (let j = 0; j < sides; j++) { const a = (j / sides) * Math.PI * 2, c = Math.cos(a) * radii[i], si = Math.sin(a) * radii[i]; pos.push(pts[i].x + u.x * c + w.x * si, pts[i].y + u.y * c + w.y * si, pts[i].z + u.z * c + w.z * si); }
  }
  for (let i = 0; i < n - 2; i++) for (let j = 0; j < sides; j++) { const a = i * sides + j, b = i * sides + ((j + 1) % sides); idx.push(a, b, a + sides, b, b + sides, a + sides); }
  const tip = pos.length / 3; pos.push(pts[n - 1].x, pts[n - 1].y, pts[n - 1].z);
  for (let j = 0; j < sides; j++) idx.push((n - 2) * sides + j, (n - 2) * sides + ((j + 1) % sides), tip);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  // wind outward: a wall's normal points away from the path
  g.computeVertexNormals(); const p = g.attributes.position, nn = g.attributes.normal, c0 = pts[0];
  if ((p.getX(0) - c0.x) * nn.getX(0) + (p.getY(0) - c0.y) * nn.getY(0) + (p.getZ(0) - c0.z) * nn.getZ(0) < 0) { const I = g.index.array; for (let k = 0; k < I.length; k += 3) { const t = I[k + 1]; I[k + 1] = I[k + 2]; I[k + 2] = t; } }
  g.deleteAttribute('normal');
  return g;
}

// ------------------------------------------------------------------------------------------------ arms and hands
const rows = (list, s) => list.map(([y, a, b, f = 0, k = 0]) => ({ y, a: a * s, b: b * s, f, k }));
// the upper arm from the shoulder (y 0) to past the elbow: the shoulder's round, the biceps in front
export const upperArm = (k = 1) => loft(rows([[0.05, 0.6, 0.6], [0.015, 1.16, 1.2, 0.04, 0.04], [-0.06, 1.04, 1.1, 0.06], [-0.15, 0.9, 1.0, 0.16], [-0.25, 0.78, 0.82], [-0.322, 0.74, 0.76]], 0.052 * k), 8, { wr: 0.03, wf: 5 });
// the forearm from above the elbow to the wrist (shoulder units: the elbow at -0.3)
export const forearm = (k = 1) => loft(rows([[-0.27, 0.72, 0.74], [-0.33, 0.82, 0.78, 0, 0.12], [-0.4, 0.86, 0.72], [-0.5, 0.66, 0.56], [-0.575, 0.54, 0.43], [-0.605, 0.52, 0.41]], 0.052 * k), 8);
// the round of a joint (shoulder, elbow, knee) on the part below it: when the joint bends it fills the gap
export const jointCap = (y, r, z = 0) => ellipsoid(0, 0, y, z, r, r * 1.08, r);
export const WRIST = -0.598;
// a hand from the wrist (y 0) down: { palm, fingers: [{ geo, tip, dir }] }; the palm faces -z, the back of the hand +z,
// the fingers curl toward the palm by claw (0 straight .. 1 a fist), the thumb on the side toward the body (side: +1
// left); fl makes the fingers longer (long, bony fingers) or shorter (stubby ones); dir is where a claw at the tip points;
// bony: five-sided, thinner fingers with a knuckle at each joint (the round of a finger shows where it bends)
export function hand(side = 1, claw = 0.4, s = 1, fl = 1, spread = 0.4, bony = false) {
  const fs = bony ? 5 : 3, FR = bony ? [0.0082, 0.0094, 0.0083, 0.0062, 0] : [0.0095, 0.0095, 0.0085, 0.0068, 0], TR = bony ? [0.0098, 0.0108, 0.0088, 0.0066, 0] : [0.011, 0.011, 0.0092, 0.0074, 0];
  const palm = loft([{ y: 0.008, a: 0.026, b: 0.019 }, { y: -0.03, a: 0.035, b: 0.018, f: 0.1 }, { y: -0.068, a: 0.038, b: 0.015 }, { y: -0.086, a: 0.033, b: 0.012 }], 6);
  const fingers = [], c1 = 0.25 + claw * 0.55, c2 = c1 + 0.3 + claw * 0.9;
  for (let f = 0; f < 4; f++) {
    const x = (-1.5 + f) * 0.0175, L = (f === 1 || f === 2 ? 1 : f === 0 ? 0.88 : 0.8) * fl;
    const fan = (f - 1.5) * spread * 0.012; // the fingers spread apart toward their tips
    const a = V(x, -0.078, 0.002), b = a.clone().add(V(fan, -0.038 * L * Math.cos(c1), -0.038 * L * Math.sin(c1))), c = b.clone().add(V(fan * 1.2, -0.032 * L * Math.cos(c2), -0.032 * L * Math.sin(c2)));
    fingers.push({ geo: tube([a.clone().add(V(0, 0.012, 0)), a, b, c, c.clone().addScaledVector(V(0, -Math.cos(c2), -Math.sin(c2)), 0.006)], FR, fs), tip: c, dir: V(0, -Math.cos(c2), -Math.sin(c2)) });
  }
  const ft = Math.sqrt(fl), ta = V(-side * 0.027, -0.022, -0.007), tb = ta.clone().add(V(-side * 0.015 * ft, -0.03 * ft, -0.014 * ft)), tc = tb.clone().add(V(side * 0.002, -0.026 * ft, (-0.012 - claw * 0.01) * ft));
  fingers.push({ geo: tube([ta.clone().add(V(side * 0.006, 0.008, 0.003)), ta, tb, tc, tc.clone().addScaledVector(tc.clone().sub(tb).normalize(), 0.006)], TR, fs), tip: tc, dir: tc.clone().sub(tb).normalize() });
  if (s !== 1) { palm.scale(s, s, s); for (const F of fingers) { F.geo.scale(s, s, s); F.tip.multiplyScalar(s); } }
  return { palm, fingers };
}

// ------------------------------------------------------------------------------------------------ legs and feet
// the thigh from above the hip (y 0) to past the knee, the seat behind and the quadriceps in front
export const thigh = (k = 1) => loft(rows([[0.075, 0.8, 0.84], [0, 1, 1.04, 0, 0.16], [-0.12, 0.96, 0.98, 0.12], [-0.28, 0.78, 0.8, 0.05], [-0.4, 0.64, 0.68], [-0.47, 0.62, 0.66]], 0.092 * k), 8, { wr: 0.035, wf: 5 });
// the shin from above the knee (hip units: the knee at -0.44) to the ankle: the kneecap, the calf behind
export const shin = (k = 1, thin = 1) => loft(rows([[-0.4, 0.6, 0.64], [-0.47, 0.62, 0.66, 0.16], [-0.56, 0.58, 0.64, 0, 0.22], [-0.66, 0.54, 0.6, 0, 0.15], [-0.78, 0.41, 0.43], [-0.875, 0.37, 0.39]], 0.092 * k * thin), 8, { wr: thin < 1 ? 0 : 0.03, wf: 5 });
export const SOLE = -0.915; // the sole in hip units (the ground in the rest pose)
// a shoe or a bare foot along +z from the heel, its sole on SOLE; tall: a boot's shaft up the shin
export function foot({ s = 1, h = 1, bare = false } = {}) {
  const R = bare ? [[-0.07, 0.028, 0.026], [-0.05, 0.036, 0.034], [0, 0.038, 0.04], [0.07, 0.042, 0.026], [0.12, 0.042, 0.017], [0.15, 0.03, 0.012]]
    : [[-0.075, 0.03, 0.03], [-0.058, 0.042, 0.042], [0, 0.046, 0.05], [0.07, 0.05, 0.036], [0.13, 0.047, 0.026], [0.168, 0.034, 0.019]];
  const g = loft(R.map(([y, a, b]) => ({ y: y * s, a: a * s, b: b * s * h, z: -b * s * h })), 8);
  g.rotateX(Math.PI / 2); // the loft's y runs forward, its z down
  g.translate(0, SOLE, 0.01);
  return g;
}
