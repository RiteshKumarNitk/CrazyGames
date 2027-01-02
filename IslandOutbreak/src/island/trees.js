// Procedural low-poly plants with proper silhouettes: trunks, branches, clustered
// canopies with light-to-dark gradients, palm fronds, jagged pine tiers.
import * as THREE from 'three';
import { rng, clamp, lerp } from './util.js';

let LO = false; // build the low-detail (far away) version
const _a = new THREE.Color(), _b = new THREE.Color(), _c = new THREE.Color();
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

// stable pseudo-random offset for a vertex position (so shared corners stay shared)
function h3(x, y, z) {
  const s = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453;
  return s - Math.floor(s);
}

class Builder {
  constructor() { this.pos = []; this.col = []; }
  tri(a, b, c, ca, cb, cc) {
    this.pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    this.col.push(ca.r, ca.g, ca.b, cb.r, cb.g, cb.b, cc.r, cc.g, cc.b);
  }
  geo(g, colorFn) {
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i += 3) {
      const a = V3().fromBufferAttribute(p, i), b = V3().fromBufferAttribute(p, i + 1), c = V3().fromBufferAttribute(p, i + 2);
      this.tri(a, b, c, colorFn(a).clone(), colorFn(b).clone(), colorFn(c).clone());
    }
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.computeVertexNormals();
    g.computeBoundingSphere();
    return g;
  }
}

// lumpy canopy blob with a vertical colour gradient (dark underside, sunlit top)
function blob(B, c, r, sc, top, bot, rnd, bumpy = 0.28) {
  let g = new THREE.IcosahedronGeometry(r, LO || r < 1.2 ? 0 : 1);
  if (g.index) g = g.toNonIndexed();
  const p = g.attributes.position;
  const seed = rnd() * 100;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const k = 1 + (h3(x + seed, y, z) - 0.5) * bumpy * 2;
    p.setXYZ(i, c.x + x * k * sc[0], c.y + y * k * sc[1], c.z + z * k * sc[2]);
  }
  const y0 = c.y - r * sc[1], y1 = c.y + r * sc[1];
  _a.set(top); _b.set(bot);
  B.geo(g, (v) => {
    const t = clamp((v.y - y0) / (y1 - y0), 0, 1);
    return _c.copy(_b).lerp(_a, Math.pow(t, 0.8)).multiplyScalar(0.92 + h3(v.x, v.z, v.y) * 0.16);
  });
}

// tapered tube along a polyline
function tube(B, pts, r0, r1, sides, hexBot, hexTop) {
  if (LO) { sides = Math.max(3, Math.ceil(sides / 2)); if (pts.length > 3) pts = [pts[0], pts[Math.floor(pts.length / 2)], pts[pts.length - 1]]; }
  _a.set(hexBot); _b.set(hexTop);
  const rings = [];
  for (let i = 0; i < pts.length; i++) {
    const t = i / (pts.length - 1);
    const dir = (i < pts.length - 1 ? pts[i + 1].clone().sub(pts[i]) : pts[i].clone().sub(pts[i - 1])).normalize();
    const side = Math.abs(dir.y) > 0.95 ? V3(1, 0, 0) : V3(0, 1, 0);
    const u = V3().crossVectors(dir, side).normalize();
    const v = V3().crossVectors(dir, u).normalize();
    const r = lerp(r0, r1, t);
    const ring = [];
    for (let k = 0; k < sides; k++) {
      const a = (k / sides) * Math.PI * 2;
      ring.push(pts[i].clone().addScaledVector(u, Math.cos(a) * r).addScaledVector(v, Math.sin(a) * r));
    }
    rings.push({ ring, col: _c.copy(_a).lerp(_b, t).clone() });
  }
  for (let i = 0; i < rings.length - 1; i++) {
    const A = rings[i], C = rings[i + 1];
    for (let k = 0; k < sides; k++) {
      const k2 = (k + 1) % sides;
      const sh = 0.82 + 0.18 * Math.cos((k / sides) * Math.PI * 2 - 0.8);
      const ca = A.col.clone().multiplyScalar(sh), cc = C.col.clone().multiplyScalar(sh);
      B.tri(A.ring[k], C.ring[k], A.ring[k2], ca, cc, ca);
      B.tri(A.ring[k2], C.ring[k], C.ring[k2], ca, cc, cc);
    }
  }
}

// a palm / banana style leaf: drooping spine with a V-folded blade
function leaf(B, base, yaw, len, lift, droop, width, hexIn, hexOut, segs = 7, fold = 0.35) {
  if (LO) segs = 3;
  const dir = V3(Math.cos(yaw), 0, Math.sin(yaw));
  const side = V3(-dir.z, 0, dir.x);
  _a.set(hexIn); _b.set(hexOut);
  let prev = null;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const spine = base.clone().addScaledVector(dir, len * t);
    spine.y += lift * t - droop * t * t;
    const w = width * Math.sin(Math.PI * Math.min(1, t * 1.15 + 0.08));
    const L = spine.clone().addScaledVector(side, -w); L.y -= w * fold;
    const R = spine.clone().addScaledVector(side, w); R.y -= w * fold;
    const col = _c.copy(_a).lerp(_b, t).clone();
    if (prev) {
      const cl = col.clone().multiplyScalar(0.86);
      B.tri(prev.s, spine, prev.L, prev.c, col, prev.c.clone().multiplyScalar(0.86));
      B.tri(prev.L, spine, L, prev.c.clone().multiplyScalar(0.86), col, cl);
      B.tri(prev.s, prev.R, spine, prev.c, prev.c, col);
      B.tri(prev.R, R, spine, prev.c, col, col);
    }
    prev = { s: spine, L, R, c: col };
  }
}

// a jagged cone tier for pines
function tier(B, y, r, h, sides, top, bot, rnd) {
  if (LO) sides = 5;
  const tip = V3(0, y + h, 0);
  const pts = [];
  for (let k = 0; k < sides * 2; k++) {
    const a = (k / (sides * 2)) * Math.PI * 2 + rnd() * 0.1;
    const rr = k % 2 ? r * 0.72 : r;
    pts.push(V3(Math.cos(a) * rr, y + (k % 2 ? 0.25 : -0.12) * h * 0.4, Math.sin(a) * rr));
  }
  _a.set(top); _b.set(bot);
  const ct = _a.clone(), cb = _b.clone();
  for (let k = 0; k < pts.length; k++) {
    const p0 = pts[k], p1 = pts[(k + 1) % pts.length];
    const sh = 0.85 + 0.2 * Math.cos((k / pts.length) * Math.PI * 2 - 0.8);
    B.tri(p0, p1, tip, cb.clone().multiplyScalar(sh), cb.clone().multiplyScalar(sh), ct);
    B.tri(p1, p0, V3(0, y + h * 0.15, 0), cb.clone().multiplyScalar(0.55), cb.clone().multiplyScalar(0.55), cb.clone().multiplyScalar(0.45));
  }
}

const BARK = 0x6b4a32, BARK_L = 0x8a6446, BARK_D = 0x4a3222;

function kapok(rnd) {
  const B = new Builder();
  const H = 13.5;
  const trunk = [V3(0, -0.3, 0), V3(0.2, 4, 0.1), V3(-0.1, 8, 0.2), V3(0.1, H - 1.5, 0)];
  tube(B, trunk, 0.6, 0.3, 7, BARK_D, BARK_L);
  // buttress roots
  for (let k = 0; k < 5; k++) {
    const a = k * 1.256 + rnd() * 0.3;
    const out = V3(Math.cos(a) * 1.9, -0.2, Math.sin(a) * 1.9);
    const s = V3(-Math.sin(a) * 0.12, 0, Math.cos(a) * 0.12);
    const c1 = _a.set(BARK_D).clone(), c2 = _b.set(BARK).clone();
    const t0 = V3(0, 2.6, 0);
    B.tri(V3().copy(out).add(s), t0, V3(0, -0.2, 0).add(s), c1, c2, c1);
    B.tri(V3().copy(out).sub(s), V3(0, -0.2, 0).sub(s), t0, c1, c1, c2);
  }
  const tops = [];
  for (let k = 0; k < 4; k++) {
    const a = k * 1.57 + rnd() * 0.5;
    const r = 3.2 + rnd() * 1.2;
    const end = V3(Math.cos(a) * r, H - 0.8 + rnd() * 0.8, Math.sin(a) * r);
    tube(B, [V3(0, H - 3.5 - k * 0.4, 0), V3(Math.cos(a) * r * 0.5, H - 1.6, Math.sin(a) * r * 0.5), end], 0.22, 0.1, 5, BARK, BARK_L);
    tops.push(end);
  }
  tops.push(V3(0, H, 0));
  for (const t of tops) blob(B, t.clone().add(V3(0, 0.7, 0)), 2.5 + rnd() * 0.6, [1.25, 0.55, 1.25], 0x7cc44a, 0x2f6b2a, rnd);
  if (!LO) vines(B, tops.slice(0, 4), 1, 4.5, 8, rnd); // lianas hanging from the crown (near version only)
  blob(B, V3(0, H + 1.1, 0), 2.6, [1.5, 0.5, 1.5], 0x86cc52, 0x3a7a2e, rnd);
  return { g: B.build(), h: H + 2.4, canopyR: 5.8, low: H - 1.4 };
}

function roundTree(rnd) {
  const B = new Builder();
  const H = 4.2;
  tube(B, [V3(0, -0.3, 0), V3(0.15, H * 0.6, 0), V3(0, H, 0.1)], 0.34, 0.2, 6, BARK_D, BARK);
  const ends = [V3(0, H + 2.3, 0)];
  for (let k = 0; k < 3; k++) {
    const a = k * 2.1 + rnd() * 0.6;
    const e = V3(Math.cos(a) * 1.6, H + 1.4 + rnd() * 0.6, Math.sin(a) * 1.6);
    tube(B, [V3(0, H - 0.4, 0), e], 0.14, 0.07, 4, BARK, BARK_L);
    ends.push(e);
  }
  for (const e of ends) blob(B, e, 1.9 + rnd() * 0.5, [1.1, 0.85, 1.1], 0x8fd157, 0x2f7230, rnd);
  blob(B, V3(0, H + 1.2, 0), 2.2, [1.2, 0.7, 1.2], 0x6fb846, 0x2a5f28, rnd);
  return { g: B.build(), h: H + 4.2, canopyR: 3.6, low: H - 0.3 };
}

function palm(rnd) {
  const B = new Builder();
  const H = 8.5, lean = 0.9 + rnd() * 1.2;
  const pts = [];
  for (let i = 0; i <= 9; i++) {
    const t = i / 9;
    pts.push(V3(lean * t * t, H * t, 0));
  }
  // ringed trunk: alternate colours per segment
  if (LO) tube(B, pts, 0.32, 0.19, 5, 0x86664a, 0xa8855c);
  else for (let i = 0; i < pts.length - 1; i++) {
    tube(B, [pts[i], pts[i + 1]], lerp(0.32, 0.2, i / 9), lerp(0.3, 0.19, (i + 1) / 9), 6, i % 2 ? 0x9c7a55 : 0x86664a, i % 2 ? 0xa8855c : 0x8c6c4e);
  }
  const top = pts[pts.length - 1];
  const n = 12;
  for (let k = 0; k < n; k++) {
    const yaw = (k / n) * Math.PI * 2 + rnd() * 0.3;
    const up = k % 3 === 0;
    leaf(B, top, yaw, (up ? 3.2 : 4.2) + rnd() * 1.1, up ? 1.6 : 0.8, (up ? 2.2 : 3.4) + rnd() * 0.8, 0.85, 0x3a8a2c, 0x8ccf4c, 8, 0.45);
  }
  for (let k = 0; k < (LO ? 0 : 3); k++) {
    const a = k * 2.1;
    blob(B, top.clone().add(V3(Math.cos(a) * 0.3, -0.35, Math.sin(a) * 0.3)), 0.24, [1, 1, 1], 0x8a6a32, 0x5a4220, rnd, 0.05);
  }
  return { g: B.build(), h: H + 1.2, canopyR: 4.4, low: H - 2.6 };
}

function pine(rnd) {
  const B = new Builder();
  const H = 11;
  tube(B, [V3(0, -0.3, 0), V3(0, H * 0.75, 0)], 0.3, 0.14, 6, BARK_D, BARK);
  if (!LO) flare(B, 0.3, 4, BARK_D, BARK, rnd); // the trunk spreads into roots at the ground
  const tiers = LO ? 6 : 7;
  for (let i = 0; i < tiers; i++) {
    const t = i / tiers;
    tier(B, 1.6 + t * (H - 3), lerp(2.9, 0.9, t), lerp(2.6, 2.4, t), 9, i % 2 ? 0x3f8a4a : 0x4a9853, 0x1f4f2c, rnd);
  }
  return { g: B.build(), h: H + 0.6, canopyR: 2.9, low: 1.3 };
}

function banana(rnd) {
  const B = new Builder();
  tube(B, [V3(0, -0.2, 0), V3(0, 1.6, 0)], 0.22, 0.16, 6, 0x5d7f3a, 0x7a9c46);
  const n = 7;
  for (let k = 0; k < n; k++) {
    const yaw = (k / n) * Math.PI * 2 + rnd() * 0.4;
    leaf(B, V3(0, 1.5, 0), yaw, 2.4 + rnd() * 0.6, 1.7, 2.2, 0.55, 0x4c9a34, 0x9ad35a, 6, 0.15);
  }
  const g = B.build(); g.scale(1.45, 1.45, 1.45);
  return { g, h: 4.9, canopyR: 3.4, low: 0.8 };
}

function deadTree(rnd) {
  const B = new Builder();
  const H = 6.5;
  tube(B, [V3(0, -0.3, 0), V3(0.2, H * 0.5, 0), V3(-0.1, H, 0.1)], 0.32, 0.1, 6, 0x3a302a, 0x5a4e46);
  for (let k = 0; k < 4; k++) {
    const a = k * 1.6 + rnd();
    const y = H * (0.45 + k * 0.12);
    tube(B, [V3(0, y, 0), V3(Math.cos(a) * 1.2, y + 0.9, Math.sin(a) * 1.2), V3(Math.cos(a) * 2, y + 1.8, Math.sin(a) * 2)], 0.12, 0.04, 4, 0x3a302a, 0x5a4e46);
  }
  return { g: B.build(), h: H + 1, canopyR: 2.2, low: 2.5 };
}

function acacia(rnd) {
  const B = new Builder();
  const H = 5.2;
  tube(B, [V3(0, -0.3, 0), V3(0.5, H * 0.5, 0.1), V3(0.2, H, 0)], 0.28, 0.16, 6, BARK_D, BARK);
  for (let k = 0; k < 3; k++) {
    const a = k * 2.1 + rnd() * 0.5;
    tube(B, [V3(0.2, H - 0.6, 0), V3(Math.cos(a) * 2.2, H + 0.6, Math.sin(a) * 2.2)], 0.12, 0.06, 4, BARK, BARK_L);
  }
  blob(B, V3(0, H + 0.9, 0), 2.6, [1.7, 0.32, 1.7], 0x9ccf5a, 0x3d7a2e, rnd, 0.22);
  blob(B, V3(0.8, H + 1.3, 0.5), 1.8, [1.4, 0.3, 1.4], 0xaad866, 0x4a8a34, rnd, 0.22);
  return { g: B.build(), h: H + 1.8, canopyR: 4.6, low: H };
}

// ---------------- more kinds, one per zone's own look (src/island/zones.js) ----------------
// lianas or aerial roots: thin tubes hanging from points, n of them, lengths lo..hi
function vines(B, from, n, lo, hi, rnd) {
  for (let k = 0; k < n * from.length; k++) {
    const f = from[k % from.length], a = rnd() * Math.PI * 2, r = 0.4 + rnd() * 1.6, x = f.x + Math.cos(a) * r, z = f.z + Math.sin(a) * r, y = f.y - 0.2, len = lo + rnd() * (hi - lo);
    tube(B, [V3(x, y, z), V3(x + 0.25, y - len * 0.55, z + 0.1), V3(x + 0.05, y - len, z + 0.2)], 0.06, 0.035, 3, 0x3f6a2a, 0x5c8a38);
  }
}
// roots spreading from a trunk's foot
function flare(B, r, n, c0, c1, rnd) {
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2 + rnd() * 0.5, out = r * 3 + rnd() * r;
    tube(B, [V3(0, 0.9, 0), V3(Math.cos(a) * out * 0.55, 0.15, Math.sin(a) * out * 0.55), V3(Math.cos(a) * out, -0.25, Math.sin(a) * out)], r * 0.55, r * 0.18, 4, c0, c1);
  }
}
// spruce: tall and narrow, dark blue-green tiers that droop (the pine woods)
function spruce(rnd) {
  const B = new Builder();
  const H = 15;
  tube(B, [V3(0, -0.3, 0), V3(0, H * 0.8, 0)], 0.36, 0.12, 6, BARK_D, 0x5a4030);
  if (!LO) flare(B, 0.36, 5, BARK_D, BARK, rnd);
  const tiers = LO ? 6 : 8;
  for (let i = 0; i < tiers; i++) {
    const t = i / tiers;
    tier(B, 1.9 + t * (H - 3.2), lerp(2.3, 0.55, t), lerp(2.1, 1.7, t), LO ? 7 : 9, i % 2 ? 0x2f6a42 : 0x386f48, 0x163a24, rnd);
  }
  return { g: B.build(), h: H + 0.8, canopyR: 2.4, low: 1.6 };
}
// birch: a slender white trunk with black marks, light leaves in small clumps (farmland and villages)
function birch(rnd) {
  const B = new Builder();
  const H = 7.5, pts = [];
  for (let i = 0; i <= 6; i++) pts.push(V3(Math.sin(i * 1.3) * 0.12, (H * i) / 6 - 0.3, Math.cos(i * 0.9) * 0.08));
  if (LO) tube(B, pts, 0.18, 0.08, 5, 0xcac6b8, 0xe2ddd0);
  else for (let i = 0; i < 6; i++) { // white bark with thin dark bands, not whole black lengths
    const r0 = lerp(0.18, 0.08, i / 6), r1 = lerp(0.18, 0.08, (i + 1) / 6), a = pts[i], b = pts[i + 1];
    if (rnd() < 0.7) {
      const u = 0.3 + rnd() * 0.4, w = 0.08, p = a.clone().lerp(b, u), q = a.clone().lerp(b, u + w), rp = lerp(r0, r1, u), rq = lerp(r0, r1, u + w);
      tube(B, [a, p], r0, rp, 6, 0xd8d4c8, 0xe8e4da); tube(B, [p, q], rp * 1.04, rq * 1.04, 6, 0x2e2a26, 0x4a4540); tube(B, [q, b], rq, r1, 6, 0xd8d4c8, 0xe8e4da);
    } else tube(B, [a, b], r0, r1, 6, 0xd8d4c8, 0xe8e4da);
  }
  const ends = [V3(0, H + 0.6, 0)];
  for (let k = 0; k < 4; k++) {
    const a = k * 1.6 + rnd() * 0.5, y = H * (0.5 + k * 0.1), e = V3(Math.cos(a) * 1.3, y + 1.2, Math.sin(a) * 1.3);
    tube(B, [V3(0, y, 0), e], 0.07, 0.03, 4, 0xbdb8aa, 0xd8d4c8); ends.push(e);
  }
  for (const e of ends) blob(B, e, 1.1 + rnd() * 0.35, [1, 1.15, 1], 0xb4d86a, 0x4f8a34, rnd, 0.32);
  return { g: B.build(), h: H + 2, canopyR: 2.4, low: H * 0.45 };
}
// burnt: a charred trunk snapped off, a few black stubs (the ash fields)
function burnt(rnd) {
  const B = new Builder();
  const H = 4.5 + rnd() * 3;
  tube(B, [V3(0, -0.3, 0), V3(0.15, H * 0.55, 0.05), V3(-0.1, H, 0.12)], 0.38, 0.16, 6, 0x1c1a18, 0x2e2a26);
  if (!LO) flare(B, 0.34, 4, 0x1a1816, 0x2a2622, rnd);
  for (let k = 0; k < 3; k++) {
    const a = k * 2.2 + rnd(), y = H * (0.45 + k * 0.15);
    tube(B, [V3(0, y, 0), V3(Math.cos(a) * 0.9, y + 0.5, Math.sin(a) * 0.9)], 0.1, 0.05, 4, 0x221f1c, 0x35302b);
  }
  // a glowing split near the foot, the fire not quite out
  B.tri(V3(0.3, 0.2, 0.2), V3(0.34, 1.1, 0.12), V3(0.36, 0.3, 0.02), _a.set(0xc0501a).clone(), _b.set(0xff8a3a).clone(), _a.clone());
  return { g: B.build(), h: H + 0.4, canopyR: 1.2, low: H };
}
// strangler fig: twisted roots for a trunk, a wide dark crown and aerial roots hanging down (the jungle)
function fig(rnd) {
  const B = new Builder();
  const H = 12;
  for (let k = 0; k < (LO ? 3 : 4); k++) {
    const a = (k / 4) * Math.PI * 2 + rnd() * 0.4;
    tube(B, [V3(Math.cos(a) * 1.5, -0.3, Math.sin(a) * 1.5), V3(Math.cos(a + 0.8) * 0.6, H * 0.35, Math.sin(a + 0.8) * 0.6), V3(Math.cos(a + 1.6) * 0.3, H * 0.75, Math.sin(a + 1.6) * 0.3)], 0.34, 0.2, 5, 0x5a4a38, 0x7a6a52);
  }
  const tops = [];
  for (let k = 0; k < 5; k++) {
    const a = k * 1.26 + rnd() * 0.4, r = 3.5 + rnd() * 1.5, e = V3(Math.cos(a) * r, H + rnd(), Math.sin(a) * r);
    tube(B, [V3(0, H * 0.72, 0), V3(Math.cos(a) * r * 0.5, H - 0.6, Math.sin(a) * r * 0.5), e], 0.24, 0.1, 5, 0x5a4a38, 0x7a6a52); tops.push(e);
  }
  for (const t of tops) blob(B, t.clone().add(V3(0, 0.6, 0)), 2.6 + rnd() * 0.7, [1.3, 0.6, 1.3], 0x5fae3e, 0x1f5424, rnd);
  blob(B, V3(0, H + 1.4, 0), 3, [1.4, 0.55, 1.4], 0x6cb845, 0x24602a, rnd);
  if (!LO) vines(B, tops, 2, 5, 10, rnd);
  return { g: B.build(), h: H + 2.6, canopyR: 6, low: H - 1.5 };
}
// tree fern: a shaggy trunk and a crown of long fronds (jungle understorey)
function treefern(rnd) {
  const B = new Builder();
  const H = 3 + rnd() * 1.2;
  tube(B, [V3(0, -0.2, 0), V3(0.15, H * 0.5, 0), V3(0, H, 0.08)], 0.2, 0.15, LO ? 4 : 6, 0x3f3024, 0x5a4634);
  const n = LO ? 7 : 11;
  for (let k = 0; k < n; k++) leaf(B, V3(0, H, 0), (k / n) * Math.PI * 2 + rnd() * 0.3, 2.4 + rnd() * 0.5, 0.9, 1.9, 0.5, 0x2f7a2c, 0x7ccc4e, 7, 0.2);
  return { g: B.build(), h: H + 1.2, canopyR: 2.6, low: H - 0.6 };
}
// street tree: a straight trunk in mottled bark and a round, clipped crown (the town)
function plane(rnd) {
  const B = new Builder();
  const H = 5.2;
  tube(B, [V3(0, -0.3, 0), V3(0, H, 0)], 0.26, 0.2, 6, 0x7a7466, 0xa09888);
  for (let k = 0; k < 3; k++) { const a = k * 2.1 + rnd() * 0.4; tube(B, [V3(0, H - 0.5, 0), V3(Math.cos(a) * 1.3, H + 1.3, Math.sin(a) * 1.3)], 0.12, 0.07, 4, 0x8a8474, 0xa09888); }
  blob(B, V3(0, H + 1.9, 0), 2.5, [1.05, 0.95, 1.05], 0x8acb52, 0x2e6a2a, rnd, 0.18);
  return { g: B.build(), h: H + 4.3, canopyR: 2.8, low: H - 0.2 };
}

// ---------------- ground cover ----------------
function fern(rnd) {
  const B = new Builder();
  for (let k = 0; k < 8; k++) leaf(B, V3(0, 0.05, 0), (k / 8) * Math.PI * 2 + rnd() * 0.3, 1.6, 1.0, 1.3, 0.3, 0x2f7a2c, 0x6fbf4a, 5, 0.1);
  const g = B.build(); g.scale(1.3, 1.3, 1.3); return g;
}
function bush(rnd) {
  const B = new Builder();
  blob(B, V3(0, 0.55, 0), 0.95, [1.2, 0.8, 1.1], 0x74bd4a, 0x2c6428, rnd);
  blob(B, V3(0.7, 0.5, 0.3), 0.7, [1, 0.85, 1], 0x86c955, 0x2f6a2b, rnd);
  blob(B, V3(-0.5, 0.45, -0.4), 0.6, [1, 0.85, 1], 0x6db446, 0x2a5f27, rnd);
  return B.build();
}
function grass(rnd) {
  const B = new Builder();
  const c0 = new THREE.Color(0x3f7f2c), c1 = new THREE.Color(0x9ccd5c);
  for (let k = 0; k < 9; k++) {
    const a = rnd() * Math.PI * 2, r = rnd() * 0.35;
    const x = Math.cos(a) * r, z = Math.sin(a) * r, w = 0.06;
    const h = 0.5 + rnd() * 0.5, lean = (rnd() - 0.5) * 0.4;
    const s = V3(Math.cos(a + 1.57) * w, 0, Math.sin(a + 1.57) * w);
    B.tri(V3(x, 0, z).add(s), V3(x + lean, h, z + lean * 0.5), V3(x, 0, z).sub(s), c0, c1, c0);
  }
  return B.build();
}
function flower(rnd) {
  const B = new Builder();
  const st = new THREE.Color(0x3f8f34), wh = new THREE.Color(0xffffff), core = new THREE.Color(0xffe066);
  B.tri(V3(-0.02, 0, 0), V3(0, 0.5, 0), V3(0.02, 0, 0), st, st, st);
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2;
    const c = V3(0, 0.52, 0);
    B.tri(c, V3(Math.cos(a) * 0.2, 0.56, Math.sin(a) * 0.2), V3(Math.cos(a + 0.6) * 0.2, 0.56, Math.sin(a + 0.6) * 0.2), core, wh, wh);
  }
  return B.build();
}
function rock(rnd) {
  const B = new Builder();
  blob(B, V3(0, 0.25, 0), 0.8, [1.2, 0.7, 1], 0xa39d90, 0x5f5a52, rnd, 0.32);
  return B.build();
}

// a stand-in for trees seen from far off (past ~140 m): the canopy as a six-sided spindle (pointed for tall, narrow
// trees like pines, flat-topped for wide ones) and the trunk as a three-sided post, 30-42 triangles instead of the 60-190 of the low version. Its size and colours come from the
// low version's own vertices, so each kind keeps its outline (wide palm, tall pine) and colour. No texture and no
// alpha test, so it costs nothing extra on a phone's GPU.
export function impostor(g, low) {
  const P = g.attributes.position.array, Cl = g.attributes.color.array, n = P.length / 3, cut = low * 0.85;
  const can = [], trunk = [], cc = [0, 0, 0], tc = [0, 0, 0];
  let top = 0;
  for (let i = 0; i < n; i++) {
    const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], r = Math.hypot(x, z), c = y >= cut ? cc : tc;
    (y >= cut ? can : trunk).push([y, r]); c[0] += Cl[i * 3]; c[1] += Cl[i * 3 + 1]; c[2] += Cl[i * 3 + 2];
    if (y > top) top = y;
  }
  const pct = (a, k) => { if (!a.length) return 0; const s = a.slice().sort((p, q) => p - q); return s[Math.min(s.length - 1, Math.floor(s.length * k))]; };
  const avg = (c, m) => (m ? [c[0] / m, c[1] / m, c[2] / m] : [0.3, 0.25, 0.2]);
  const canC = avg(cc, can.length), trC = avg(tc, trunk.length);
  const y0 = can.length ? pct(can.map((v) => v[0]), 0.04) : cut, ym = can.length ? pct(can.map((v) => v[0]), 0.5) : (cut + top) / 2;
  const R = pct(can.map((v) => v[1]), 0.88) || 1, tr = Math.min(0.6, Math.max(0.12, pct(trunk.map((v) => v[1]), 0.8) * 0.8));
  const pos = [], col = [];
  const tri = (a, b, c, k) => { // wound to face outwards (the material is double-sided, but the light should fall right)
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    const nx = uy * vz - uz * vy, nz = ux * vy - uy * vx, mx = a[0] + b[0] + c[0], mz = a[2] + b[2] + c[2];
    if (nx * mx + nz * mz < 0) { const t = b; b = c; c = t; }
    pos.push(...a, ...b, ...c); for (let j = 0; j < 3; j++) col.push(...k);
  };
  const ring = (y, r, m, off = 0) => { const o = []; for (let i = 0; i < m; i++) { const a = ((i + off) / m) * Math.PI * 2; o.push([Math.cos(a) * r, y, Math.sin(a) * r]); } return o; };
  const dark = canC.map((v) => v * 0.78), apex = [0, top, 0];
  const A = ring(y0, R * 0.55, 6), B = ring(ym, R, 6, 0.5);
  const pointed = top - y0 > 2.2 * R, Ct = ring(top - (top - ym) * 0.12, R * 0.62, 6), cap = [0, top, 0];
  for (let i = 0; i < 6; i++) {
    const j = (i + 1) % 6; tri(A[i], A[j], B[i], dark); tri(A[j], B[j], B[i], dark); tri(A[i], A[j], [0, y0 + (ym - y0) * 0.2, 0], dark);
    if (pointed) tri(B[i], B[j], apex, canC);
    else { tri(B[i], B[j], Ct[i], canC); tri(B[j], Ct[j], Ct[i], canC); tri(Ct[i], Ct[j], cap, canC); }
  }
  if (y0 > 0.4) { const T0 = ring(0, tr, 3), T1 = ring(y0 + 0.3, tr * 0.7, 3); for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; tri(T0[i], T0[j], T1[i], trC); tri(T0[j], T1[j], T1[i], trC); } }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  out.computeVertexNormals();
  return out;
}

// builds the near and far versions of a plant from the same seed
function twin(fn, seed) {
  LO = false; const hi = fn(rng(seed));
  LO = true; const lo = fn(rng(seed));
  LO = false;
  hi.gLo = lo.g;
  hi.gFar = impostor(lo.g, hi.low);
  return hi;
}

export function makePlants() {
  const rnd = rng(4242);
  const trees = {
    kapok: twin(kapok, 11), round: twin(roundTree, 12), palm: twin(palm, 13), pine: twin(pine, 14),
    banana: twin(banana, 15), dead: twin(deadTree, 16), acacia: twin(acacia, 17),
    round2: twin(roundTree, 22), palm2: twin(palm, 23), kapok2: twin(kapok, 21),
    spruce: twin(spruce, 31), birch: twin(birch, 32), burnt: twin(burnt, 33), fig: twin(fig, 34), treefern: twin(treefern, 35), plane: twin(plane, 36),
  };
  const cover = { fern: fern(rnd), bush: bush(rnd), grass: grass(rnd), flower: flower(rnd), rock: rock(rnd) };
  return { trees, cover, giant: giantTree(rnd) };
}

// the huge tree in the middle of the helix
function giantTree(rnd) {
  const B = new Builder();
  const H = 34;
  tube(B, [V3(0, -1, 0), V3(0.6, 10, 0.3), V3(-0.4, 22, 0), V3(0, H, 0.2)], 3.8, 1.6, 10, BARK_D, BARK_L);
  for (let k = 0; k < 7; k++) {
    const a = k * 0.9;
    const out = V3(Math.cos(a) * 6.5, -0.6, Math.sin(a) * 6.5);
    tube(B, [V3(Math.cos(a) * 2, 5, Math.sin(a) * 2), V3(Math.cos(a) * 4.2, 1.5, Math.sin(a) * 4.2), out], 1.0, 0.4, 6, BARK_D, BARK);
  }
  const ends = [V3(0, H + 2, 0)];
  for (let k = 0; k < 6; k++) {
    const a = k * 1.05 + rnd() * 0.4, r = 9 + rnd() * 3;
    const e = V3(Math.cos(a) * r, H - 2 + rnd() * 4, Math.sin(a) * r);
    tube(B, [V3(0, H - 8 - k, 0), V3(Math.cos(a) * r * 0.5, H - 2, Math.sin(a) * r * 0.5), e], 0.9, 0.35, 6, BARK, BARK_L);
    ends.push(e);
  }
  for (const e of ends) blob(B, e.clone().add(V3(0, 1.5, 0)), 6 + rnd() * 1.5, [1.2, 0.6, 1.2], 0x84cc52, 0x2c6a2a, rnd);
  // hanging vines
  for (let k = 0; k < 14; k++) {
    const a = rnd() * Math.PI * 2, r = 5 + rnd() * 8;
    const x = Math.cos(a) * r, z = Math.sin(a) * r, y = H - 2 + rnd() * 2, len = 6 + rnd() * 9;
    tube(B, [V3(x, y, z), V3(x + 0.3, y - len * 0.5, z), V3(x, y - len, z + 0.2)], 0.08, 0.05, 3, 0x3f7a2c, 0x5f9a3c);
  }
  return B.build();
}
