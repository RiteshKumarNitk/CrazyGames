// The race course on Island 1: one closed lap of road, rail and water.
// Pure data and math (no scene objects), so the race rules can be tested in node.
import * as THREE from 'three';
import { smoothstep, lerp, clamp } from './util.js';
import { baseHeightRaw } from './track.js';

export const ROAD = 0, RAIL = 1, WATER = 2, STAIRS = 3, GAP = 4;
export const TERRAIN_NAME = ['Road', 'Rail', 'Water', 'Stairs', 'Cliff jump'];
export const LANE = 3.1; // metres between lane centres
export const WLV = -0.35; // water level of the race river
export const HALF = [6.4, 6.4, 8.2, 6.0, 7.0]; // half width of the corridor per terrain
const STAIR_H = 7.5, RAVINE = 7; // stairs climb, ravine depth under the glide

// [x, z, terrain of the stretch that starts here]
const RAW = [
  [-58, 252, ROAD], [-98, 246, ROAD],
  [-136, 250, RAIL], [-174, 263, RAIL], [-204, 289, RAIL], [-220, 325, RAIL], [-222, 364, RAIL],
  [-238, 401, WATER], [-268, 426, WATER], [-304, 442, WATER], [-330, 472, WATER],
  [-333, 512, ROAD], [-316, 548, STAIRS], [-279, 566, GAP], [-236, 566, ROAD],
  [-196, 552, RAIL], [-163, 530, RAIL], [-141, 500, RAIL],
  [-126, 465, WATER], [-110, 430, WATER], [-93, 398, WATER],
  [-78, 362, ROAD], [-66, 325, ROAD], [-57, 290, ROAD],
];

let C = null;
export function getCourse() {
  if (C) return C;
  const pts = RAW.map((p) => new THREE.Vector3(p[0], 0, p[1]));
  const curve = new THREE.CatmullRomCurve3(pts, true, 'centripetal', 0.5);
  curve.arcLengthDivisions = 5000;
  const L = curve.getLength();
  const N = Math.ceil(L);
  const ds = L / N;
  const x = new Float32Array(N), z = new Float32Array(N), y = new Float32Array(N);
  const type = new Uint8Array(N);
  const p = new THREE.Vector3();
  for (let i = 0; i < N; i++) { curve.getPointAt(i / N, p); x[i] = p.x; z[i] = p.z; }
  // where each control point sits along the lap: the terrain changes there
  const marks = RAW.map((r) => {
    let best = 0, bd = 1e9;
    for (let i = 0; i < N; i++) { const d = (x[i] - r[0]) ** 2 + (z[i] - r[1]) ** 2; if (d < bd) { bd = d; best = i; } }
    return best;
  });
  for (let j = 0; j < RAW.length; j++) {
    const a = marks[j], b = j + 1 < RAW.length ? marks[j + 1] : N;
    for (let i = a; i < b; i++) type[i] = RAW[j][2];
  }
  for (let i = 0; i < marks[0]; i++) type[i] = RAW[RAW.length - 1][2];
  // heights: follow the land, smoothly; water sits at the river level, with ramps in and out
  const raw = new Float32Array(N);
  for (let i = 0; i < N; i++) raw[i] = baseHeightRaw(x[i], z[i]);
  const smooth = (src, R) => { const o = new Float32Array(N); for (let i = 0; i < N; i++) { let s = 0; for (let j = -R; j <= R; j++) s += src[(i + j + N) % N]; o[i] = s / (2 * R + 1); } return o; };
  let h = smooth(smooth(raw, 18), 18);
  const dW = new Float32Array(N).fill(1e9); // distance to the nearest water
  for (let i = 0; i < N; i++) if (type[i] === WATER) dW[i] = 0;
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i < 2 * N; i++) { const a = i % N, b = (i + 1) % N; dW[b] = Math.min(dW[b], dW[a] + ds); }
  for (let pass = 0; pass < 2; pass++) for (let i = 2 * N; i > 0; i--) { const a = i % N, b = (i - 1 + N) % N; dW[b] = Math.min(dW[b], dW[a] + ds); }
  for (let i = 0; i < N; i++) {
    if (type[i] === WATER) { y[i] = WLV; continue; }
    const land = Math.max(h[i], WLV + 0.8);
    y[i] = lerp(WLV - 0.25, land, smoothstep(0, 18, dW[i]));
  }
  const ys = smooth(y, 3);
  for (let i = 0; i < N; i++) if (type[i] !== WATER) y[i] = ys[i];
  // stairs climb a hill; the glide drops from its top over a ravine back to the road
  const floor = new Float32Array(N).fill(NaN);
  for (let i = 0; i < N; i++) {
    if (type[i] !== STAIRS || type[(i - 1 + N) % N] === STAIRS) continue;
    let a = i, b = i; while (type[b % N] === STAIRS) b++;
    let c2 = b; while (type[c2 % N] === GAP) c2++;
    const base = y[(a - 1 + N) % N], top = base + STAIR_H, end = y[c2 % N];
    for (let j = a; j < b; j++) y[j % N] = base + STAIR_H * (j - a + 1) / (b - a);
    for (let j = b; j < c2; j++) { const u = (j - b) / Math.max(1, c2 - b); y[j % N] = lerp(top, end, u * u * (3 - 2 * u)); floor[j % N] = Math.min(top, end) - RAVINE; }
  }
  C = finishCourse({ L, N, ds, x, z, y, type, bank: new Float32Array(N), floor });
  return C;
}

// tangents, curvature, a lookup grid and terrain changes, shared by every course
export function finishCourse(c) {
  const { N, ds, x, z, type } = c;
  const tx = new Float32Array(N), tz = new Float32Array(N), k = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const a = (i - 1 + N) % N, b = (i + 1) % N;
    const dx = x[b] - x[a], dz = z[b] - z[a], l = Math.hypot(dx, dz) || 1;
    tx[i] = dx / l; tz[i] = dz / l;
  }
  const kr = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const a = (i - 3 + N) % N, b = (i + 3) % N;
    const cr = tx[a] * tz[b] - tz[a] * tx[b], dt = tx[a] * tx[b] + tz[a] * tz[b];
    kr[i] = Math.atan2(cr, dt) / (6 * ds);
  }
  for (let i = 0; i < N; i++) { let s = 0; for (let j = -5; j <= 5; j++) s += kr[(i + j + N) % N]; k[i] = s / 11; }
  // a lookup grid: nearest course sample for any point near it
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
  for (let i = 0; i < N; i++) { x0 = Math.min(x0, x[i]); x1 = Math.max(x1, x[i]); z0 = Math.min(z0, z[i]); z1 = Math.max(z1, z[i]); }
  const PAD = 34, G = 2, y = c.y;
  x0 -= PAD; z0 -= PAD; x1 += PAD; z1 += PAD;
  const gw = Math.ceil((x1 - x0) / G) + 1, gh = Math.ceil((z1 - z0) / G) + 1;
  // every other sample goes into 8 m buckets; each cell looks at the buckets within 40 m. Within 40 m of the
  // course this is the exact nearest sample (ties to the lower index, as a full scan gives); further out no caller
  // cares which sample it gets (they all give up past 30 m), so it keeps the first one. ~25x faster than a full scan.
  const grid = new Int32Array(gw * gh), B = 8, K = 5;
  const bw = Math.ceil((x1 - x0) / B) + 1, bh = Math.ceil((z1 - z0) / B) + 1, head = new Int32Array(bw * bh).fill(-1), next = new Int32Array(N);
  // sat: the samples in the buckets summed from the corner (a summed-area table), so a cell with none in its 11 x 11
  // buckets keeps the first sample at once without reading them: most of the grid is far from the course
  const W1 = bw + 1, sat = new Int32Array(W1 * (bh + 1));
  for (let i = 0; i < N; i += 2) { const k = Math.floor((z[i] - z0) / B) * bw + Math.floor((x[i] - x0) / B); next[i] = head[k]; head[k] = i; sat[(Math.floor(k / bw) + 1) * W1 + (k % bw) + 1]++; }
  for (let v = 1; v <= bh; v++) for (let u = 1; u <= bw; u++) sat[v * W1 + u] += sat[(v - 1) * W1 + u] + sat[v * W1 + u - 1] - sat[(v - 1) * W1 + u - 1];
  for (let gj = 0; gj < gh; gj++) for (let gi = 0; gi < gw; gi++) {
    const px = x0 + gi * G, pz = z0 + gj * G, bi = Math.floor((px - x0) / B), bj = Math.floor((pz - z0) / B);
    let best = 0, bd = 1e18;
    const va = Math.max(0, bj - K), vb = Math.min(bh - 1, bj + K), ua = Math.max(0, bi - K), ub = Math.min(bw - 1, bi + K);
    if (sat[(vb + 1) * W1 + ub + 1] - sat[va * W1 + ub + 1] - sat[(vb + 1) * W1 + ua] + sat[va * W1 + ua] === 0) { grid[gj * gw + gi] = 0; continue; }
    // the buckets ring by ring out from the cell's own; a ring is left out once even its nearest point ((ring - 1) x 8 m
    // away at least) is further than the best sample found. The same answer (the least distance, then the least index,
    // in any order)
    const scan = (k) => { for (let i = head[k]; i >= 0; i = next[i]) { const d = (x[i] - px) ** 2 + (z[i] - pz) ** 2; if (d < bd || (d === bd && i < best)) { bd = d; best = i; } } };
    for (let r = 0; r <= K; r++) {
      if (r > 1 && ((r - 1) * B) ** 2 > bd) break;
      const r0 = bj - r, r1 = bj + r, c0 = bi - r, c1 = bi + r;
      for (let v = Math.max(va, r0), ve = Math.min(vb, r1); v <= ve; v++) {
        if (v === r0 || v === r1) { for (let u = Math.max(ua, c0), ue = Math.min(ub, c1); u <= ue; u++) scan(v * bw + u); }
        else { if (c0 >= ua) scan(v * bw + c0); if (c1 <= ub) scan(v * bw + c1); } // (r > 0 here, so the two sides differ)
      }
    }
    grid[gj * gw + gi] = best;
  }
  const boundaries = [];
  for (let i = 0; i < N; i++) if (type[i] !== type[(i - 1 + N) % N]) boundaries.push({ d: i * ds, from: type[(i - 1 + N) % N], to: type[i] });
  return Object.assign(c, { tx, tz, k, boundaries, grid: { x0, z0, gw, gh, G, idx: grid } });
}

const wrap = (d, L) => ((d % L) + L) % L;
export function idxAt(c, d) { return Math.floor(wrap(d, c.L) / c.ds) % c.N; }
export function terrainAt(c, d) { return c.type[idxAt(c, d)]; }
// position on the course at distance d and sideways offset ox (metres, + = right)
export function pointAt(c, d, ox, out) {
  const u = wrap(d, c.L) / c.ds, i = Math.floor(u) % c.N, j = (i + 1) % c.N, f = u - Math.floor(u);
  const tx = lerp(c.tx[i], c.tx[j], f), tz = lerp(c.tz[i], c.tz[j], f), l = Math.hypot(tx, tz) || 1;
  out.tx = tx / l; out.tz = tz / l;
  out.rx = -out.tz; out.rz = out.tx; // right-hand side, looking along the course
  out.x = lerp(c.x[i], c.x[j], f) + out.rx * ox;
  out.z = lerp(c.z[i], c.z[j], f) + out.rz * ox;
  out.y = lerp(c.y[i], c.y[j], f);
  out.type = c.type[i];
  return out;
}
// next change of terrain ahead of d
export function nextBoundary(c, d) {
  const w = wrap(d, c.L);
  if (!c.boundaries.length) return { d: Infinity, to: c.type[0], from: c.type[0] };
  for (const b of c.boundaries) if (b.d > w + 0.01) return { d: d + (b.d - w), to: b.to, from: b.from };
  const b = c.boundaries[0];
  return { d: d + (c.L - w + b.d), to: b.to, from: b.from };
}

// nearest course point to (px, pz): sample index and distance
export function nearestCourse(px, pz, course) {
  const c = course || getCourse(), g = c.grid;
  const gi = Math.round((px - g.x0) / g.G), gj = Math.round((pz - g.z0) / g.G);
  if (gi < 0 || gj < 0 || gi >= g.gw || gj >= g.gh) return null;
  const i0 = g.idx[gj * g.gw + gi];
  let best = i0, bd = 1e18;
  for (let o = -4; o <= 4; o++) { const i = (i0 + o + c.N) % c.N; const d = (c.x[i] - px) ** 2 + (c.z[i] - pz) ** 2; if (d < bd) { bd = d; best = i; } }
  return { i: best, dist: Math.sqrt(bd) };
}

// terrain shaping around the course: flat road and rail beds, a river channel with banks
export function courseCarve(px, pz, h) {
  const q = nearestCourse(px, pz);
  if (!q || q.dist > 30) return h;
  const c = C || getCourse(), t = c.type[q.i], y = c.y[q.i], hw = HALF[t];
  if (t === GAP) {
    const fl = c.floor[q.i];
    if (q.dist < hw + 3) return fl;
    return lerp(fl, Math.max(h, y), smoothstep(hw + 3, hw + 14, q.dist));
  }
  if (t === WATER) {
    if (q.dist < hw + 1.6) return lerp(WLV - 2.4, WLV + 0.45, smoothstep(hw - 4, hw + 1.6, q.dist));
    return lerp(Math.max(h, WLV + 0.45), h, smoothstep(hw + 1.6, hw + 14, q.dist));
  }
  return lerp(h, y - (t === STAIRS ? 0.5 : 0.12), 1 - smoothstep(hw + 0.5, hw + 13, q.dist));
}
// true where trees and plants should not grow
export function courseClear(px, pz) {
  if (!C) getCourse();
  const q = nearestCourse(px, pz);
  return !!q && q.dist < HALF[C.type[q.i]] + 5;
}

// ---------------------------------------------------------------- the trail road (old coaster path)
export const TRAIL_HALF = 5.6; // half width of the asphalt
let T = null;
export function getTrail(track) {
  if (T) return T;
  const N = Math.ceil(track.L), ds = track.L / N;
  const x = new Float32Array(N), z = new Float32Array(N), y = new Float32Array(N), type = new Uint8Array(N), bank = new Float32Array(N);
  const g = new Float32Array(N), ty = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const j = track.idx(i * ds);
    x[i] = track.pos[j * 3]; z[i] = track.pos[j * 3 + 2]; ty[i] = track.pos[j * 3 + 1];
    g[i] = track.cfg.baseHeight(x[i], z[i]);
  }
  const wrapI = (i) => (i + N) % N;
  // where the old path passes over itself (the spiral round the giant tree, the west trestle),
  // the upper road keeps the coaster's height: a flyover
  // (the samples j within 16 m on both axes are in the 16 m cells round i's: only those are read, not every pair;
  // minH only ever takes the larger value, so the order does not matter)
  const minH = new Float32Array(N).fill(-1e9), cells = new Map(), ck = (cx, cz) => cx * 4096 + cz;
  for (let j = 0; j < N; j += 2) { const k = ck(Math.floor(x[j] / 16), Math.floor(z[j] / 16)); let a = cells.get(k); if (!a) cells.set(k, (a = [])); a.push(j); }
  for (let i = 0; i < N; i += 2) {
    const cx = Math.floor(x[i] / 16), cz = Math.floor(z[i] / 16);
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
      const L = cells.get(ck(cx + a, cz + b)); if (!L) continue;
      for (const j of L) {
        const gap = Math.min(Math.abs(i - j), N - Math.abs(i - j));
        if (gap < 80 || Math.abs(x[i] - x[j]) > 16 || Math.abs(z[i] - z[j]) > 16) continue;
        if (Math.hypot(x[i] - x[j], z[i] - z[j]) < 16 && ty[i] > ty[j] + 4) for (let o = -2; o <= 2; o++) minH[wrapI(i + o)] = Math.max(minH[wrapI(i + o)], Math.max(g[j], 1.2) + 7.2);
      }
    }
  }
  // follow the ground, stay above water, then smooth and limit the slope
  let h = new Float32Array(N);
  for (let i = 0; i < N; i++) h[i] = Math.max(g[i] < -1 ? 1.4 : g[i], minH[i]);
  const smooth = (src, R) => { const o = new Float32Array(N); for (let i = 0; i < N; i++) { let s = 0; for (let j = -R; j <= R; j++) s += src[wrapI(i + j)]; o[i] = s / (2 * R + 1); } return o; };
  h = smooth(smooth(h, 18), 18);
  const MAXS = 0.085 * ds;
  // first the natural line (cuts and fills both allowed)...
  for (let pass = 0; pass < 6; pass++) {
    for (let i = 1; i < 2 * N; i++) { const a = wrapI(i - 1), b = wrapI(i); h[b] = clamp(h[b], h[a] - MAXS, h[a] + MAXS); }
    for (let i = 2 * N; i > 0; i--) { const a = wrapI(i), b = wrapI(i - 1); h[b] = clamp(h[b], h[a] - MAXS, h[a] + MAXS); }
  }
  // ...then the flyovers and water decks, with ramps that only ever lift the road
  for (let i = 0; i < N; i++) h[i] = Math.max(h[i], minH[i], g[i] < -1 ? 1.4 : -1e9);
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 1; i < 2 * N; i++) { const a = wrapI(i - 1), b = wrapI(i); h[b] = Math.max(h[b], h[a] - MAXS); }
    for (let i = 2 * N; i > 0; i--) { const a = wrapI(i), b = wrapI(i - 1); h[b] = Math.max(h[b], h[a] - MAXS); }
  }
  h = smooth(h, 3);
  for (let i = 0; i < N; i++) y[i] = h[i];
  T = finishCourse({ L: track.L, N, ds, x, z, y, type, bank, ground: g });
  // banking into the turns
  for (let i = 0; i < N; i++) bank[i] = -clamp(Math.atan2(15 * 15 * T.k[i], 9.81), -0.32, 0.32);
  // where the road runs well above the ground it is a bridge
  T.bridge = new Uint8Array(N);
  for (let i = 0; i < N; i++) T.bridge[i] = y[i] - g[i] > 2.5 ? 1 : 0;
  // a coarse hash of road samples, so the ground never covers a road that passes close to another: 8 m cells as one
  // flat table (each cell's samples in order), and the bank's sine per sample, for trailCarve
  {
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (let i = 0; i < N; i++) { const cx = Math.floor(x[i] / 8), cz = Math.floor(z[i] / 8); x0 = Math.min(x0, cx); x1 = Math.max(x1, cx); z0 = Math.min(z0, cz); z1 = Math.max(z1, cz); }
    const W = x1 - x0 + 1, H = z1 - z0 + 1, start = new Int32Array(W * H + 1), at = new Int32Array(W * H), idx = new Int32Array(N);
    const cellOf = (i) => (Math.floor(x[i] / 8) - x0) * H + Math.floor(z[i] / 8) - z0;
    for (let i = 0; i < N; i++) start[cellOf(i) + 1]++;
    for (let k = 0; k < W * H; k++) { start[k + 1] += start[k]; at[k] = start[k]; }
    for (let i = 0; i < N; i++) idx[at[cellOf(i)]++] = i;
    T.flat = { x0, z0, W, H, start, idx };
    T.sinBank = new Float64Array(N); for (let i = 0; i < N; i++) T.sinBank[i] = Math.sin(bank[i]);
  }
  return T;
}
export function trailReady() { return T; }
// the ground around the trail: cut down to the road, filled up to it, but never under a bridge
export function trailCarve(px, pz, h) {
  if (!T) return h;
  const q = nearestCourse(px, pz, T);
  if (!q || q.dist > 30) return h;
  // follow the banked road surface across its width, then level out beyond the edge
  const i = q.i, ox = clamp((px - T.x[i]) * -T.tz[i] + (pz - T.z[i]) * T.tx[i], -TRAIL_HALF - 1, TRAIL_HALF + 1);
  const y = T.y[i] + ox * T.sinBank[i] - 0.45;
  let out = T.bridge[i] && h < y - 2.5 ? h : lerp(h, y, 1 - smoothstep(TRAIL_HALF + 1.5, TRAIL_HALF + 13, q.dist));
  // any road strip right here (not only the nearest one) must stay clear of the ground
  const F = T.flat, cx = Math.floor(px / 8) - F.x0, cz = Math.floor(pz / 8) - F.z0, R2 = (TRAIL_HALF + 2) ** 2;
  for (let a = -1; a <= 1; a++) {
    const u = cx + a; if (!(u >= 0 && u < F.W)) continue;
    for (let b = -1; b <= 1; b++) {
      const v = cz + b; if (!(v >= 0 && v < F.H)) continue;
      for (let q2 = F.start[u * F.H + v], e = F.start[u * F.H + v + 1]; q2 < e; q2++) {
        const j = F.idx[q2], dx = px - T.x[j], dz = pz - T.z[j];
        if (dx * dx + dz * dz > R2) continue;
        const oj = clamp(dx * -T.tz[j] + dz * T.tx[j], -TRAIL_HALF - 1, TRAIL_HALF + 1);
        const yj = T.y[j] + oj * T.sinBank[j] - 0.45;
        if (T.bridge[j] && out < yj - 2.5) continue;
        if (Math.abs(dx * T.tx[j] + dz * T.tz[j]) < 1.2) out = Math.min(out, yj);
      }
    }
  }
  return out;
}
export function trailClear(px, pz) {
  if (!T) return false;
  const q = nearestCourse(px, pz, T);
  return !!q && q.dist < TRAIL_HALF + 4;
}

// the same loop, re-indexed so that distance 0 is at absolute distance d0 (a stage start)
export function rotateCourse(c, d0) {
  const N = c.N, sh = Math.round((((d0 % c.L) + c.L) % c.L) / c.ds) % N;
  const rot = (a) => { if (!a) return a; const o = new a.constructor(N); for (let i = 0; i < N; i++) o[i] = a[(i + sh) % N]; return o; };
  const g = c.grid, idx = new Int32Array(g.idx.length);
  for (let i = 0; i < idx.length; i++) idx[i] = (g.idx[i] - sh + N) % N;
  const out = { ...c, x: rot(c.x), z: rot(c.z), y: rot(c.y), tx: rot(c.tx), tz: rot(c.tz), k: rot(c.k), type: rot(c.type), bank: rot(c.bank), bridge: rot(c.bridge), ground: rot(c.ground), floor: rot(c.floor), grid: { ...g, idx }, shift: sh * c.ds };
  out.boundaries = [];
  for (let i = 0; i < N; i++) if (out.type[i] !== out.type[(i - 1 + N) % N]) out.boundaries.push({ d: i * c.ds, from: out.type[(i - 1 + N) % N], to: out.type[i] });
  return out;
}
// stage starts on the trail: equal quarters, nudged to calm straight spots on solid ground
export function trailStages(T, s0) {
  const out = [];
  for (let q = 0; q < 4; q++) {
    let best = s0 + (q * T.L) / 4, bs = 1e9;
    for (let o = -90; o <= 90; o += 2) {
      const d = s0 + (q * T.L) / 4 + o;
      let sc = Math.abs(o) * 0.01;
      for (let j = -50; j <= 30; j += 2) { const i = Math.floor(((((d + j) % T.L) + T.L) % T.L) / T.ds) % T.N; sc += Math.abs(T.k[i]) * 40 + (T.bridge[i] ? 1 : 0) + Math.abs(T.y[(i + 1) % T.N] - T.y[i]) * 3; }
      if (sc < bs) { bs = sc; best = d; }
    }
    out.push(best);
  }
  return out.map((d, q) => ({ start: d, end: q < 3 ? out[q + 1] : out[0] + T.L, len: (q < 3 ? out[q + 1] : out[0] + T.L) - d }));
}
