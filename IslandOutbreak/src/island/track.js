import * as THREE from 'three';
import { fbm, smoothstep, lerp, clamp } from './util.js';
import { courseCarve, getTrail, trailCarve } from './course.js';

// ---------- layout: [x, z, height] ----------
function controlPoints() {
  const P = [
    [-30, 160, 1.6], [0, 160, 1.6], [30, 160, 1.6],               // station straight
    [58, 172, 1.8], [80, 198, 2.4], [92, 232, 3.2],                // north into the forest
    [96, 272, 3.4], [88, 312, 3.0], [96, 352, 3.2], [114, 388, 4.2], // river canyon
    [128, 420, 7], [138, 452, 7.5], [150, 484, 7],                 // trestle bridge over the gorge
    [172, 520, 5], [196, 560, 3.2], [228, 596, 2], [270, 620, 1.6], // down to the coast
    [318, 634, 1.6], [332, 678, 2.6], [362, 716, 3], [410, 732, 3], // pier out over the sea
    [456, 714, 2.8], [474, 672, 2.4], [480, 626, 2.2],
    [498, 576, 2.4], [512, 532, 2.8], [508, 490, 3],               // temple ruins
    [520, 446, 3.2], [516, 402, 4], [498, 360, 6], [470, 324, 9],  // round the volcano
    [436, 302, 14], [400, 294, 19], [366, 300, 23], [340, 312, 24], // lift hill
    [316, 316, 15], [296, 306, 5], [278, 292, 1.4],                // big drop
    [258, 282, 1.0], [240, 272, 0.9], [222, 262, 1.0], [204, 252, 1.2], // bat cave
    [180, 236, 1.6], [152, 214, 2], [124, 188, 2], [104, 160, 1.9],  // dino plains
    [82, 124, 1.8], [78, 98, 2.2],                                 // mine camp
    [95, 70, 4], [130, 52, 9], [168, 62, 14],                      // lift climb
    [205, 45, 15], [214, 10, 15], [198, -22, 13],                  // high, dino valley view
    [170, -36, 6], [148, -48, 2],                                  // big drop
    [120, -36, 1.5], [100, -62, 1.4], [72, -54, 1.4], [48, -82, 1.6], // low jungle weave
  ];
  // helix around the giant tree, one turn, climbing
  const cx = 10, cz = -125, r = 21;
  for (let k = 0; k <= 12; k++) {
    const th = (-45 - k * 30) * Math.PI / 180;
    P.push([cx + r * Math.cos(th), cz + r * Math.sin(th), 2 + (k / 12) * 8.5]);
  }
  P.push(
    [-22, -152, 11.5], [-58, -122, 13], [-90, -96, 14], [-120, -60, 13], // high over the lake
    [-140, -30, 7], [-150, 0, 0.6],                                     // second drop
    [-146, 30, -1.2], [-126, 52, -1.2],                                 // trench
    [-104, 72, 0.8], [-86, 92, 0.8], [-72, 112, 1.0],                   // tunnel
    [-80, 140, 2.5], [-118, 152, 5], [-160, 142, 8.5], [-200, 122, 10],  // high trestle west
    [-242, 98, 8], [-274, 62, 5], [-284, 22, 3], [-266, -14, 2],         // round the lagoon
    [-230, -22, 1.6], [-198, 2, 1.5], [-188, 44, 1.5], [-180, 88, 1.5],
    [-172, 130, 1.5], [-156, 174, 1.8], [-120, 194, 2], [-82, 188, 1.8], // under the trestle, home
    [-56, 170, 1.6]
  );
  return P;
}

export const HELIX = { x: 10, z: -125 };
export const HILL = { x: -88, z: 92, s: 22, h: 26 };
export const CAVE = { x: 240, z: 272, s: 21, h: 27 };
export const LAKE = { x: -95, z: -72, r: 48, y: -1.7 };
export const CLIFF = { x: -142, z: -100, s: 13, h: 24 };
export const VALLEY = { x: 268, z: 0, r: 55 };
export const CAMP = { x: 92, z: 128 };
export const VOLCANO = { x: 400, z: 420, r: 100, h: 80, crater: 13 };
export const RUINS = { x: 470, z: 530 };
export const PLAINS = { x: 150, z: 250 };
export const SEA_Y = -1.5;
export const LAGOON = { x: -232, z: 40, r: 30, y: -1.6 };
export const RIVER = [[118, 236], [112, 276], [106, 314], [113, 352], [130, 392], [140, 430]];
export const GORGE = [[20, 470], [80, 455], [140, 445], [200, 450], [270, 440]];
export const shoreZ = (x) => 652 + 14 * Math.sin(x * 0.013) + 6 * Math.sin(x * 0.041);

const gauss = (x, z, cx, cz, s) => Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / (2 * s * s));

// distance from a point to a polyline (horizontal). Every caller only asks about the first 44 m (the river's and the
// gorge's banks, their water), so a point more than POLY_FAR from the line's box gets the distance to that box: a
// smaller number than the true one but still over every caller's limit, and the terrain asks this for every vertex
const POLY_FAR = 50, PBOX = new WeakMap();
export function polyDist(x, z, poly) {
  let b = PBOX.get(poly);
  if (!b) { b = [1e9, 1e9, -1e9, -1e9]; for (const [px, pz] of poly) { b[0] = Math.min(b[0], px); b[1] = Math.min(b[1], pz); b[2] = Math.max(b[2], px); b[3] = Math.max(b[3], pz); } PBOX.set(poly, b); }
  const ox = Math.max(b[0] - x, 0, x - b[2]), oz = Math.max(b[1] - z, 0, z - b[3]);
  if (ox > POLY_FAR || oz > POLY_FAR) return Math.hypot(ox, oz);
  let best = 1e9, bt = 0;
  for (let i = 0; i < poly.length - 1; i++) {
    const [ax, az] = poly[i], [bx, bz] = poly[i + 1];
    const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz;
    const t = clamp(((x - ax) * dx + (z - az) * dz) / l2, 0, 1);
    const d = Math.hypot(x - ax - dx * t, z - az - dz * t);
    if (d < best) { best = d; bt = i + t; }
  }
  return best;
}

export function hillPart(x, z) {
  return HILL.h * gauss(x, z, HILL.x, HILL.z, HILL.s) + CAVE.h * gauss(x, z, CAVE.x, CAVE.z, CAVE.s);
}

export function volcanoPart(x, z) {
  const r = Math.hypot(x - VOLCANO.x, z - VOLCANO.z);
  if (r > VOLCANO.r) return 0;
  let h = VOLCANO.h * Math.pow(1 - r / VOLCANO.r, 1.8);
  h += fbm(x * 0.06, z * 0.06, 2) * 2.5 * (1 - r / VOLCANO.r);
  if (r < VOLCANO.crater) h -= 14 * (1 - smoothstep(VOLCANO.crater - 6, VOLCANO.crater, r));
  return h;
}

export function baseHeight(x, z) { return courseCarve(x, z, baseHeightRaw(x, z)); }
export function baseHeightRaw(x, z) {
  let h = fbm(x * 0.011, z * 0.011) * 3.4 + fbm(x * 0.05 + 40, z * 0.05 - 17, 3) * 0.8;
  h += hillPart(x, z);
  h += CLIFF.h * gauss(x, z, CLIFF.x, CLIFF.z, CLIFF.s);
  h += volcanoPart(x, z);
  const dl = Math.hypot(x - LAKE.x, z - LAKE.z);
  if (dl < LAKE.r) h -= 7.5 * (1 - smoothstep(0, LAKE.r, dl));
  const dg2 = Math.hypot(x - LAGOON.x, z - LAGOON.z);
  if (dg2 < LAGOON.r + 8) h = lerp(h, -4.5, 1 - smoothstep(LAGOON.r - 12, LAGOON.r + 8, dg2));
  const dv = Math.hypot(x - VALLEY.x, z - VALLEY.z);
  if (dv < VALLEY.r + 25) h = lerp(h, -0.8 + fbm(x * 0.03, z * 0.03) * 0.6, 1 - smoothstep(VALLEY.r - 10, VALLEY.r + 25, dv));
  // river canyon: raised banks, carved channel
  const dr = polyDist(x, z, RIVER);
  if (dr < 40) {
    h += 3.5 * smoothstep(8, 30, dr) * (1 - smoothstep(30, 40, dr));
    h = lerp(h, -2.6, 1 - smoothstep(3, 8, dr));
  }
  // deep gorge with steep rocky walls
  const dg = polyDist(x, z, GORGE);
  if (dg < 44) {
    h += 4 * smoothstep(22, 34, dg) * (1 - smoothstep(34, 44, dg));
    h = lerp(h, -18 + fbm(x * 0.08, z * 0.08, 2) * 1.5, 1 - smoothstep(12, 24, dg));
  }
  // beach and sea in the north
  const sz = shoreZ(x);
  if (z > sz - 40) {
    const t = smoothstep(sz - 40, sz - 6, z);
    h = lerp(h, 0.35 + fbm(x * 0.04, z * 0.04, 2) * 0.25, t * 0.9);
    h = lerp(h, -6, smoothstep(sz - 4, sz + 40, z));
  }
  // rise at the far edges so the world feels enclosed (not on the sea side)
  const ex = Math.max(0, x - 600) + Math.max(0, -325 - x), ez = Math.max(0, -225 - z);
  h += (ex + ez) * 0.35;
  return h;
}

export const ISLAND1 = { points: () => controlPoints(), baseHeight: (x, z) => baseHeight(x, z), hillPart: (x, z) => hillPart(x, z), road: true };

export class Track {
  constructor(cfg = ISLAND1) {
    this.cfg = cfg;
    const pts = cfg.points().map(p => new THREE.Vector3(p[0], p[2], p[1]));
    this.curve = new THREE.CatmullRomCurve3(pts, true, 'centripetal', 0.5);
    this.curve.arcLengthDivisions = 6000;
    this.L = this.curve.getLength();
    this.N = Math.ceil(this.L / 0.5);
    this.ds = this.L / this.N;
    const N = this.N;
    this.pos = new Float32Array(N * 3);
    this.tan = new Float32Array(N * 3);
    this.rgt = new Float32Array(N * 3);
    this.up = new Float32Array(N * 3);
    this.bank = new Float32Array(N);
    this.vcurv = new Float32Array(N); // vertical curvature (for dips)
    this.tunnel = new Uint8Array(N);
    const p = new THREE.Vector3(), t = new THREE.Vector3();
    for (let i = 0; i < N; i++) {
      const u = i / N;
      this.curve.getPointAt(u, p);
      this.curve.getTangentAt(u, t);
      this.pos.set([p.x, p.y, p.z], i * 3);
      this.tan.set([t.x, t.y, t.z], i * 3);
    }
    // bank from horizontal curvature
    const raw = new Float32Array(N);
    const kraw = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const a = ((i - 3 + N) % N) * 3, b = ((i + 3) % N) * 3;
      const ax = this.tan[a], az = this.tan[a + 2], bx = this.tan[b], bz = this.tan[b + 2];
      const la = Math.hypot(ax, az) || 1, lb = Math.hypot(bx, bz) || 1;
      const cross = (az / la) * (bx / lb) - (ax / la) * (bz / lb); // y of cross(a,b)
      const dot = (ax * bx + az * bz) / (la * lb);
      const ang = Math.atan2(cross, dot);
      const k = ang / (6 * this.ds);
      kraw[i] = Math.abs(k);
      raw[i] = -clamp(Math.atan2((this.cfg.bankSpeed || 81) * Math.abs(k), 9.81), 0, this.cfg.maxBank || 0.42) * Math.sign(ang);
      const ay = this.tan[a + 1], by = this.tan[b + 1];
      this.vcurv[i] = (by - ay) / (6 * this.ds);
    }
    let src = raw;
    for (let pass = 0; pass < 3; pass++) {
      const dst = new Float32Array(N);
      const R = 14;
      for (let i = 0; i < N; i++) {
        let s = 0;
        for (let j = -R; j <= R; j++) s += src[(i + j + N) % N];
        dst[i] = s / (2 * R + 1);
      }
      src = dst;
    }
    this.bank = src;
    // smoothed horizontal curvature (1/m), for the speed-on-curves check
    this.hk = new Float32Array(N);
    for (let i = 0; i < N; i++) { let m = 0; for (let j = -6; j <= 6; j++) m += kraw[(i + j + N) % N]; this.hk[i] = m / 13; }
    const Y = new THREE.Vector3(0, 1, 0), r = new THREE.Vector3(), u = new THREE.Vector3();
    for (let i = 0; i < N; i++) {
      t.fromArray(this.tan, i * 3);
      r.crossVectors(t, Y).normalize();
      u.crossVectors(r, t).normalize();
      const b = this.bank[i], cb = Math.cos(b), sb = Math.sin(b);
      const rx = r.x * cb - u.x * sb, ry = r.y * cb - u.y * sb, rz = r.z * cb - u.z * sb;
      const ux = u.x * cb + r.x * sb, uy = u.y * cb + r.y * sb, uz = u.z * cb + r.z * sb;
      this.rgt.set([rx, ry, rz], i * 3);
      this.up.set([ux, uy, uz], i * 3);
    }
    // spatial grid (every 2nd sample)
    this.cell = 12;
    this.grid = new Map();
    for (let i = 0; i < N; i += 2) {
      const k = this.key(Math.floor(this.pos[i * 3] / this.cell), Math.floor(this.pos[i * 3 + 2] / this.cell));
      let a = this.grid.get(k);
      if (!a) this.grid.set(k, (a = []));
      a.push(i);
    }
    // the same cells as one flat table (each cell's samples in the same order), which nearest() reads: the terrain, the
    // trees and the props ask it hundreds of thousands of times, and the Map lookups were most of its time
    {
      let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
      for (let i = 0; i < N; i += 2) { const cx = Math.floor(this.pos[i * 3] / this.cell), cz = Math.floor(this.pos[i * 3 + 2] / this.cell); x0 = Math.min(x0, cx); x1 = Math.max(x1, cx); z0 = Math.min(z0, cz); z1 = Math.max(z1, cz); }
      const W = x1 - x0 + 1, H = z1 - z0 + 1, start = new Int32Array(W * H + 1), at = new Int32Array(W * H), idx = new Int32Array(Math.ceil(N / 2));
      const cellOf = (i) => (Math.floor(this.pos[i * 3] / this.cell) - x0) * H + Math.floor(this.pos[i * 3 + 2] / this.cell) - z0;
      for (let i = 0; i < N; i += 2) start[cellOf(i) + 1]++;
      for (let k = 0; k < W * H; k++) { start[k + 1] += start[k]; at[k] = start[k]; }
      for (let i = 0; i < N; i += 2) idx[at[cellOf(i)]++] = i;
      this.flat = { x0, z0, W, H, start, idx };
    }
    // tunnel: inside the hill only
    for (let i = 0; i < N; i++) {
      const x = this.pos[i * 3], y = this.pos[i * 3 + 1], z = this.pos[i * 3 + 2];
      if (cfg.hillPart(x, z) > 4 && cfg.baseHeight(x, z) > y + 4.8) this.tunnel[i] = 1;
    }
    // close small gaps and add margins
    const tun = this.tunnel.slice();
    for (let i = 0; i < N; i++) if (this.tunnel[i]) for (let j = -6; j <= 6; j++) tun[(i + j + N) % N] = 1;
    this.tunnel = tun;
    this.ranges = [];
    let start = -1;
    for (let i = 0; i <= N; i++) {
      const v = i < N ? this.tunnel[i] : 0;
      if (v && start < 0) start = i;
      if (!v && start >= 0) { this.ranges.push([start, i - 1]); start = -1; }
    }
  }
  key(cx, cz) { return cx * 100003 + cz; }
  idx(s) { const n = s / this.ds; return ((Math.floor(n) % this.N) + this.N) % this.N; }
  frame(s, out) {
    const N = this.N, f = s / this.ds, i0 = ((Math.floor(f) % N) + N) % N, i1 = (i0 + 1) % N, a = f - Math.floor(f);
    const L = (arr, v) => v.set(
      lerp(arr[i0 * 3], arr[i1 * 3], a), lerp(arr[i0 * 3 + 1], arr[i1 * 3 + 1], a), lerp(arr[i0 * 3 + 2], arr[i1 * 3 + 2], a));
    L(this.pos, out.p); L(this.tan, out.t).normalize(); L(this.rgt, out.r).normalize(); L(this.up, out.u).normalize();
    return out;
  }
  // nearest sample by horizontal distance
  nearest(x, z) {
    const F = this.flat, P = this.pos, cx = Math.floor(x / this.cell) - F.x0, cz = Math.floor(z / this.cell) - F.z0;
    let best = -1, bd = 1e9;
    for (let a = -1; a <= 1; a++) {
      const u = cx + a; if (!(u >= 0 && u < F.W)) continue;
      for (let b = -1; b <= 1; b++) {
        const v = cz + b; if (!(v >= 0 && v < F.H)) continue;
        for (let q = F.start[u * F.H + v], e = F.start[u * F.H + v + 1]; q < e; q++) {
          const i = F.idx[q], dx = P[i * 3] - x, dz = P[i * 3 + 2] - z, d = dx * dx + dz * dz;
          if (d < bd) { bd = d; best = i; }
        }
      }
    }
    return best < 0 ? null : { i: best, d: Math.sqrt(bd), y: this.pos[best * 3 + 1], tunnel: this.tunnel[best] };
  }
  groundAt(x, z) {
    if (this.cfg.road) { getTrail(this); return trailCarve(x, z, this.cfg.baseHeight(x, z)); }
    let h = this.cfg.baseHeight(x, z);
    const n = this.nearest(x, z);
    if (n) {
      const target = n.y - 0.95;
      if (n.tunnel) { if (n.d < 9 && h > target) h = target; }
      else if (h > target) h = lerp(h, target, 1 - smoothstep(3.6, 12, n.d));
    }
    return h;
  }
  // surface for placing things: inside the tunnel slot we use the hill top
  surfaceAt(x, z) {
    if (this.cfg.road) return this.groundAt(x, z);
    const n = this.nearest(x, z);
    if (n && n.tunnel && n.d < 10.5) return this.cfg.baseHeight(x, z);
    return this.groundAt(x, z);
  }
  sOf(x, z) { const n = this.nearest(x, z); return n ? n.i * this.ds : 0; }
}
