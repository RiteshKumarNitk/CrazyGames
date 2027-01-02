import { courseClear, getTrail, nearestCourse } from './course.js';
import * as THREE from 'three';
import { rng, colored, merge, part, MAT, smoothstep, fbm, clamp, lerp, addPbr, pbrOn } from './util.js';
import { baseHeight, hillPart, volcanoPart, polyDist, shoreZ, LAKE, LAGOON, CLIFF, VALLEY, CAMP, HELIX, HILL, CAVE, VOLCANO, RUINS, PLAINS, RIVER, GORGE, SEA_Y } from './track.js';
import { makePlants } from './trees.js';
import { groundColor, zonePick, zoneVec, ZI, GROWTH, ROAD, roadKind } from './zones.js';
import { CITY, streetSegments } from './city.js';

const rand = rng(1234);
const R = (a, b) => a + (b - a) * rand();
const pick = arr => arr[Math.floor(rand() * arr.length)];
const C = new THREE.Color();
const V = () => new THREE.Vector3();

export const BOUNDS1 = { x0: -380, x1: 650, z0: -262, z1: 800 };
export const BOUNDS = BOUNDS1;
// a little less saturated than Island Rush: the island has been left to grow wild
export const GRASS = [0x5b9a3d, 0x519038, 0x64a044, 0x5c983f, 0x4b8a35];
export const QUALITY = { trees: 1, shadows: true, far: 420 };
let PLANTS = null;
export const plants = () => (PLANTS || (PLANTS = makePlants()));

// ======================= TERRAIN =======================
function island1Color(mx, my, mz, ny, n, g) {
  const grass = GRASS;
    const dl = Math.hypot(mx - LAKE.x, mz - LAKE.z);
    const dv = Math.hypot(mx - VALLEY.x, mz - VALLEY.z);
    const dc = Math.hypot(mx - CAMP.x, mz - CAMP.z);
    let hex;
    const sz = shoreZ(mx);
    const vp = volcanoPart(mx, mz);
    const dr = polyDist(mx, mz, RIVER), dgo = polyDist(mx, mz, GORGE);
    const dlg = Math.hypot(mx - LAGOON.x, mz - LAGOON.z);
    if (my < LAKE.y + 0.35 && dl < LAKE.r + 6) hex = my < LAKE.y - 0.4 ? 0x7d8c6a : 0xd8c48c;
    else if (my < LAGOON.y + 0.4 && dlg < LAGOON.r + 10) hex = my < LAGOON.y - 0.4 ? 0x6f8a6a : 0xd8c48c;
    else if (mz > sz - 42 && my < 2.2) hex = my < SEA_Y + 0.2 ? 0xc9b07a : g > 0.2 ? 0xead7a4 : 0xe2cd96;
    else if (vp > 2) hex = vp > 58 ? 0x5b3b30 : vp > 30 ? (g > 0 ? 0x4e4540 : 0x57504a) : ny < 0.8 ? 0x5f5650 : (g > 0.15 ? 0x6b6a4a : 0x5d5a46);
    else if (dgo < 26 && my < -2) hex = my < -12 ? 0x6e6a5e : g > 0 ? 0x8a7e6a : 0x7c705e;
    else if (dr < 6 && my < -0.8) hex = 0x8c8a70;
    else if (ny < 0.72) hex = g > 0 ? 0x8b8477 : 0x7a7468;
    else if (n && n.d < 3.4 && n.y - my < 2.2 && !n.tunnel) hex = roadKind(mx, mz) === 'dirt' ? ROAD.dirt.side : ROAD.asphalt.gravel; // under the road strip (buildRoad), its own edge colour where the 4 m faces reach past it
    else if (n && n.d < 6.5 && n.y - my < 2.5 && !n.tunnel) hex = 0x9b7a52;
    else if (dc < 30) hex = g > 0.1 ? 0xa3825a : 0x9a7b55;
    else if (Math.hypot(mx - RUINS.x, mz - RUINS.z) < 34) hex = g > 0.1 ? 0xa89a7a : 0x8f9a5a;
    else if (dv < VALLEY.r || Math.hypot(mx - PLAINS.x, mz - PLAINS.z) < 60) hex = groundColor(mx, mz, g, g > 0 ? 0x9fbb5a : 0x8fae50);
    else if (hillPart(mx, mz) > 9 && g > 0.25) hex = 0x8d8a76;
    else {
      // untended ground: patches of dry, overgrown grass and darker, lusher hollows
      const wild = fbm(mx * 0.021 + 7.3, mz * 0.021 - 3.1, 2);
      hex = wild > 0.3 ? (g > 0 ? 0x86884a : 0x7b8244) : wild < -0.42 ? 0x467a36 : grass[Math.floor((g * 0.5 + 0.5) * 4.99)];
      hex = groundColor(mx, mz, g, hex); // the zone's ground (src/island/zones.js); the old colour where the wild forest is
    }
  return hex;
}

export function buildTerrain(track, I = {}) {
  const BOUNDS = I.bounds || BOUNDS1;
  const colorFn = I.color || island1Color;
  const S = 4;
  const nx = Math.round((BOUNDS.x1 - BOUNDS.x0) / S) + 1, nz = Math.round((BOUNDS.z1 - BOUNDS.z0) / S) + 1;
  const H = new Float32Array(nx * nz);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const x = BOUNDS.x0 + i * S, z = BOUNDS.z0 + j * S;
    H[j * nx + i] = track.groundAt(x, z);
  }
  // built in tiles so the camera only draws the part of the island it is looking at
  const CH = 32, group = new THREE.Group(), pbr = pbrOn();
  let pos, col, pb, o = 0;
  group.userData.height = terrainSampler(H, nx, nz, BOUNDS.x0, BOUNDS.z0, S);
  const face = (ax, ay, az, bx, by, bz, cx, cy, cz) => {
    pos.set([ax, ay, az, bx, by, bz, cx, cy, cz], o * 9);
    const mx = (ax + bx + cx) / 3, my = (ay + by + cy) / 3, mz = (az + bz + cz) / 3;
    const ux = bx - ax, uy = by - ay, uz = bz - az, vx = cx - ax, vy = cy - ay, vz = cz - az;
    const nxv = uy * vz - uz * vy, nyv = uz * vx - ux * vz, nzv = ux * vy - uy * vx;
    const ny = Math.abs(nyv) / Math.hypot(nxv, nyv, nzv);
    const n = track.nearest(mx, mz);
    const g = fbm(mx * 0.05, mz * 0.05, 2);
    const hex = colorFn(mx, my, mz, ny, n, g);
    C.set(hex);
    const j = 0.94 + rand() * 0.12;
    for (let k = 0; k < 3; k++) col.set([C.r * j, C.g * j, C.b * j], o * 9 + k * 3);
    // the zone's dampness (Medium and High): a jungle floor keeps a wet sheen and small puddles without rain
    if (pb) { const zw = zoneVec(mx, mz), d = Math.round(255 * (zw[ZI.jungle] * DAMP.jungle + zw[ZI.pine] * DAMP.pine + zw[ZI.farm] * DAMP.farm)); if (d) pb.set([0, d, 0, d, 0, d], o * 6); }
    o++;
  };
  for (let cj = 0; cj < nz - 1; cj += CH) for (let ci = 0; ci < nx - 1; ci += CH) {
    const ej = Math.min(nz - 1, cj + CH), ei = Math.min(nx - 1, ci + CH);
    const tris = (ej - cj) * (ei - ci) * 2;
    pos = new Float32Array(tris * 9); col = new Float32Array(tris * 9); pb = pbr ? new Uint8Array(tris * 6) : null; o = 0;
    for (let j = cj; j < ej; j++) for (let i = ci; i < ei; i++) {
      const x0 = BOUNDS.x0 + i * S, z0 = BOUNDS.z0 + j * S, x1 = x0 + S, z1 = z0 + S;
      const h00 = H[j * nx + i], h10 = H[j * nx + i + 1], h01 = H[(j + 1) * nx + i], h11 = H[(j + 1) * nx + i + 1];
      if ((i + j) & 1) {
        face(x0, h00, z0, x0, h01, z1, x1, h10, z0);
        face(x1, h10, z0, x0, h01, z1, x1, h11, z1);
      } else {
        face(x0, h00, z0, x0, h01, z1, x1, h11, z1);
        face(x0, h00, z0, x1, h11, z1, x1, h10, z0);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    if (pb) geo.setAttribute('pbr', new THREE.BufferAttribute(pb, 2, true));
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(addPbr(geo), MAT.ground || MAT.v);
    mesh.matrixAutoUpdate = false;
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  return group;
}

// how damp each zone's ground stays without rain (0-1; env/pbr.js reads it from the terrain's pbr.y)
export const DAMP = { jungle: 0.5, pine: 0.16, farm: 0.08 };
// the sea's waves near the beach: k of their height up to z = from, full height from z = to (the water's edge is at
// z 649-677); the foam sits lift over SEA_Y, above the calm water (0.65 * k at most)
export const SEA_CALM = { k: 0.15, from: 690, to: 760, lift: 0.14 };

// the terrain's own surface at a point: the same two triangles per 4 m cell the mesh is drawn with
export function terrainSampler(H, nx, nz, x0, z0, S) {
  return (x, z) => {
    const fx0 = (x - x0) / S, fz0 = (z - z0) / S, i = clamp(Math.floor(fx0), 0, nx - 2), j = clamp(Math.floor(fz0), 0, nz - 2);
    const fx = clamp(fx0 - i, 0, 1), fz = clamp(fz0 - j, 0, 1);
    const h00 = H[j * nx + i], h10 = H[j * nx + i + 1], h01 = H[(j + 1) * nx + i], h11 = H[(j + 1) * nx + i + 1];
    if ((i + j) & 1) return fx + fz <= 1 ? h00 + fx * (h10 - h00) + fz * (h01 - h00) : h11 + (1 - fx) * (h01 - h11) + (1 - fz) * (h10 - h11);
    return fz >= fx ? h00 + fz * (h01 - h00) + fx * (h11 - h01) : h00 + fx * (h10 - h00) + fz * (h11 - h10);
  };
}

// ======================= ROAD =======================
// The island's road was only a band of colour on the 4 m terrain faces, so its edges were saw teeth. Now it is a
// strip of its own laid on the ground along the track: worn asphalt with a gravel shoulder, a dashed centre line
// and edge lines where the land is open (wild, dry, coast, ash), a dirt track with two ruts and grass between them
// in the jungle, the pine woods and the farms (zones.js roadKind). Its own random numbers, so nothing else moves.
// Returns the strip's tiles (drawn to the fog, like the terrain) and the lines (near the camera only).
const PEN = [0, 0.2, 0.4, 0.6, 0.8, 1];
// where the strip is laid: where the trail carved the ground to the road (course.js trailCarve; not its bridges, whose
// decks were never built), the ground's middle within centre of the carved surface, no step over jump between cross
// samples cross metres apart (a bridge's end is a cliff across the road), and in runs of at least run samples. Before,
// the old coaster's height decided, so about half the carved road had no strip and the strip broke up at the bridges.
export const ROAD_FIT = { centre: 0.6, cross: 1.1, jump: 0.55, run: 3 };
// a strip of quads laid on the ground (the road, the city's streets): piece() lays one across from o0 to o1 between
// two samples ({ x, z, rx, rz }: a point and the unit vector across, to the right of the way on), lift metres above
// the ground; mark: a painted line (drawn near the camera only). done() adds the meshes to tiles and marks.
function groundStrip(at, pbr) {
  const P = [], Cl = [], Pb = [], M = [], MC = [];
  // the corners sit on the ground; where a crease of the 4 m terrain faces rises inside the piece, the whole piece
  // lifts by that much, so the ground never comes up through the road (and the road never floats off a slope).
  // Written out without arrays: the road and the streets lay about 60,000 pieces. A corner of the PEN grid is skipped:
  // the piece's own corner sits lift over the ground there, below lift * 0.6, so it never raises pen
  const NP = PEN.length;
  const piece = (a, b, o0, o1, lift, mark, hex, j = 1, rough = 0) => {
    const a0x = a.x + a.rx * o0, a0z = a.z + a.rz * o0, a1x = a.x + a.rx * o1, a1z = a.z + a.rz * o1;
    const b0x = b.x + b.rx * o0, b0z = b.z + b.rz * o0, b1x = b.x + b.rx * o1, b1z = b.z + b.rz * o1;
    let a0y = at(a0x, a0z) + lift, a1y = at(a1x, a1z) + lift, b0y = at(b0x, b0z) + lift, b1y = at(b1x, b1z) + lift;
    let pen = 0;
    for (let iu = 0; iu < NP; iu++) {
      const u = PEN[iu], eu = iu === 0 || iu === NP - 1;
      for (let iv = 0; iv < NP; iv++) {
        if (eu && (iv === 0 || iv === NP - 1)) continue;
        const v = PEN[iv];
        const xa = a0x + (a1x - a0x) * v, xb = b0x + (b1x - b0x) * v, x = xa + (xb - xa) * u;
        const za = a0z + (a1z - a0z) * v, zb = b0z + (b1z - b0z) * v, z = za + (zb - za) * u;
        const ya = a0y + (a1y - a0y) * v, yb = b0y + (b1y - b0y) * v, y = ya + (yb - ya) * u;
        pen = Math.max(pen, at(x, z) + lift * 0.6 - y);
      }
    }
    if (pen > 0) { a0y += pen; a1y += pen; b0y += pen; b1y += pen; }
    const list = mark ? M : P, cols = mark ? MC : Cl;
    C.set(hex); const r = C.r * j, g = C.g * j, bl = C.b * j;
    list.push(a0x, a0y, a0z, a1x, a1y, a1z, b0x, b0y, b0z, b0x, b0y, b0z, a1x, a1y, a1z, b1x, b1y, b1z); // facing up
    for (let q = 0; q < 6; q++) cols.push(r, g, bl);
    if (!mark) for (let q = 0; q < 6; q++) Pb.push(rough, 0);
  };
  const done = (tiles, marks) => {
    if (P.length) {
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(Cl, 3));
      if (pbr) g.setAttribute('pbr', new THREE.BufferAttribute(new Uint8Array(Pb.map((v) => Math.round(v * 255))), 2, true));
      g.computeVertexNormals(); g.computeBoundingSphere();
      const m = new THREE.Mesh(addPbr(g), MAT.ground || MAT.v); m.matrixAutoUpdate = false; m.receiveShadow = true; tiles.push(m);
    }
    if (M.length) {
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(M, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(MC, 3));
      g.computeVertexNormals(); g.computeBoundingSphere();
      const m = new THREE.Mesh(addPbr(g), MAT.ground || MAT.v); m.matrixAutoUpdate = false; m.receiveShadow = true;
      m.userData.lod = 'cover'; m.boundingSphere = g.boundingSphere; marks.push(m); // drawn within 120 m (main.js cullVeg)
    }
  };
  return { piece, done };
}
export function buildRoad(track, terrain) {
  const at = terrain.userData.height, rr = rng(4242), pbr = pbrOn(), tiles = [], marks = [];
  const f = { p: V(), t: V(), r: V(), u: V() }, STEP = 2, n = Math.floor(track.L / STEP);
  const T = track.cfg && track.cfg.road ? getTrail(track) : null, F = ROAD_FIT, W = Math.max(ROAD.asphalt.half + ROAD.asphalt.shoulder, ROAD.dirt.half);
  // every 2 m along the track: where it lies on the ground, and which kind of road it is there
  const S = [];
  for (let k = 0; k <= n; k++) {
    const s = (k % n) * STEP; track.frame(s, f);
    const i = Math.floor(s / track.ds) % track.N, rl = Math.hypot(f.r.x, f.r.z) || 1, rx = f.r.x / rl, rz = f.r.z / rl;
    const x = f.p.x, z = f.p.z, gy = at(x, z);
    let on;
    if (T) {
      const q = nearestCourse(x, z, T);
      on = !!q && !T.bridge[q.i] && Math.abs(gy - (T.y[q.i] - 0.45)) < F.centre && gy > SEA_Y + 0.25;
      for (let o = -W, prev = null; on && o <= W + 1e-6; o += F.cross) { const h = at(x + rx * o, z + rz * o); if (prev !== null && Math.abs(h - prev) > F.jump) on = false; prev = h; }
    } else on = !track.tunnel[i] && f.p.y - gy < 2.2 && f.p.y - gy > -0.8 && gy > SEA_Y + 0.25;
    S.push({ x, z, rx, rz, on, kind: roadKind(x, z) });
  }
  // no scraps: a run shorter than F.run samples is left off
  for (let k = 0; k <= n;) { if (!S[k].on) { k++; continue; } let e = k; while (e + 1 <= n && S[e + 1].on) e++; if (e - k + 1 < F.run) for (let q = k; q <= e; q++) S[q].on = false; k = e + 1; }
  const CH = 40; // samples per tile (80 m)
  for (let c0 = 0; c0 < n; c0 += CH) {
    const st = groundStrip(at, pbr);
    const piece = st.piece;
    for (let k = c0; k < Math.min(n, c0 + CH); k++) {
      const a = S[k], b = S[k + 1]; if (!a.on || !b.on) continue;
      const w = fbm(a.x * 0.08, a.z * 0.08, 2), j = 0.94 + rr() * 0.1;
      if (a.kind === 'asphalt') {
        const A = ROAD.asphalt, patch = w > 0.35 ? A.worn : w < -0.4 ? A.patch : A.base;
        for (let q = 0; q < 4; q++) { const o0 = -A.half + (q * A.half) / 2, crack = rr() < 0.06; piece(a, b, o0, o0 + A.half / 2, A.lift, false, crack ? A.crack : patch, j, A.rough); }
        piece(a, b, -A.half - A.shoulder, -A.half, A.lift * 0.6, false, A.gravel, j, 0);
        piece(a, b, A.half, A.half + A.shoulder, A.lift * 0.6, false, A.gravel, j, 0);
        // the lines: a 3 m dash every 9 m down the middle, the edges solid, both worn away in places
        const ML = A.lift + 0.015;
        if (k % 9 < 3 && w < 0.55) piece(a, b, -A.dash / 2, A.dash / 2, ML, true, A.line, 1, 0);
        if (rr() > 0.12) { piece(a, b, -A.edge - A.dash / 2, -A.edge + A.dash / 2, ML, true, A.line, 0.92, 0); piece(a, b, A.edge - A.dash / 2, A.edge + A.dash / 2, ML, true, A.line, 0.92, 0); }
      } else {
        const D = ROAD.dirt;
        piece(a, b, -D.half, -D.rut1, D.lift, false, D.side, j, 0);
        piece(a, b, -D.rut1, -D.rut0, D.lift, false, D.rut, j, D.rough);
        piece(a, b, -D.rut0, D.rut0, D.lift + 0.02, false, w > 0.3 ? D.grass2 : D.grass, j, 0);
        piece(a, b, D.rut0, D.rut1, D.lift, false, D.rut, j, D.rough);
        piece(a, b, D.rut1, D.half, D.lift, false, D.side, j, 0);
      }
    }
    st.done(tiles, marks);
  }
  return { tiles, marks };
}

// ======================= DOWNTOWN'S STREETS =======================
// The city's grid (island/city.js): asphalt with a dashed middle line and zebra crossings, pavements of slabs on both
// sides with a kerb at the asphalt's edge. The through streets run across every crossing; the others, their pavements
// too, stop at the through streets' pavements. Laid like the road (groundStrip), with their own random numbers.
export const STREET = { step: 2, walkLift: 0.1, kerb: 0.28, slab: [0x9a968c, 0x918d84], kerbC: 0x7e7a72, drain: 0x2e3032, zebra: 6 };
export function buildStreets(terrain) {
  const at = terrain.userData.height, rr = rng(5151), pbr = pbrOn(), tiles = [], marks = [], A = ROAD.asphalt, SEG = streetSegments();
  const hw = CITY.half, walk = CITY.walk, T = CITY.through, lift = A.lift, wl = STREET.walkLift;
  // how far (u along this street) is from the nearest crossing street's middle, counting only the streets in list
  const cross = (i, s, u, list) => { let best = 1e9; for (const j of list) { if (j === i) continue; const o = SEG[j]; if (o.alongX === s.alongX) continue; if (s.c < o.u0 - hw - walk || s.c > o.u1 + hw + walk) continue; best = Math.min(best, Math.abs(u - o.c)); } return best; };
  const through = [...Array(T).keys()], cut = [...Array(SEG.length).keys()].filter((i) => i >= T), all = [...Array(SEG.length).keys()];
  SEG.forEach((s, i) => {
    const n = Math.round((s.u1 - s.u0) / STREET.step), CH = 40, rx = s.alongX ? 0 : -1, rz = s.alongX ? 1 : 0;
    const smp = (k) => { const u = s.u0 + k * STREET.step; return { u, x: s.alongX ? u : s.c, z: s.alongX ? s.c : u, rx, rz }; };
    for (let c0 = 0; c0 < n; c0 += CH) {
      const st = groundStrip(at, pbr);
      for (let k = c0; k < Math.min(n, c0 + CH); k++) {
        const a = smp(k), b = smp(k + 1), um = (a.u + b.u) / 2, w = fbm(a.x * 0.08, a.z * 0.08, 2), j = 0.94 + rr() * 0.1;
        const inThrough = i >= T && cross(i, s, um, through) < hw + walk; // a crossing the through street covers
        if (!inThrough) { // the asphalt, in four strips of wear and patches
          const patch = w > 0.35 ? A.worn : w < -0.4 ? A.patch : A.base;
          for (let q = 0; q < 4; q++) { const o0 = -hw + (q * hw) / 2; st.piece(a, b, o0, o0 + hw / 2, lift, false, rr() < 0.05 ? A.crack : patch, j, A.rough); }
          const dc = cross(i, s, um, all), ML = lift + 0.015;
          if (dc > hw + walk + 1 && k % 6 < 2 && w < 0.6) st.piece(a, b, -A.dash / 2, A.dash / 2, ML, true, A.line, 1, 0); // the middle line, not over a crossing
          if (i >= T && dc > hw + walk && dc < hw + walk + STREET.zebra) for (let o = -hw + 0.45; o < hw - 0.5; o += 1) st.piece(a, b, o, o + 0.5, ML, true, A.line, 0.97, 0); // zebra bars before the crossing
        }
        // the pavements: slabs and a kerb, broken by the streets that cross (by their pavements too, on a cut street)
        const gap = i < T ? cross(i, s, um, cut) < hw : cross(i, s, um, through) < hw + walk;
        if (gap || (i < T && cross(i, s, um, through) < hw)) continue;
        const slab = STREET.slab[k & 1];
        for (const sd of [-1, 1]) {
          const k0 = sd * hw, k1 = sd * (hw + STREET.kerb), p1 = sd * (hw + walk);
          st.piece(a, b, Math.min(k0, k1), Math.max(k0, k1), wl + 0.02, false, STREET.kerbC, j, 0);
          st.piece(a, b, Math.min(k1, p1), Math.max(k1, p1), wl, false, slab, j * (0.97 + 0.06 * rr()), 0);
        }
      }
      st.done(tiles, marks);
    }
  });
  return { tiles, marks };
}

// ======================= WATER =======================
export function buildWater(track, group) {
  const waterMat = new THREE.MeshPhongMaterial({ color: 0x2fa3c8, emissive: 0x0a3550, specular: 0xbfe8ff, shininess: 90, flatShading: true });
  const disc = (x, z, r, y, segs = 48) => {
    const g = new THREE.CircleGeometry(r, segs, 0, Math.PI * 2);
    const m = new THREE.Mesh(g, waterMat);
    m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); group.add(m);
  };
  disc(LAKE.x, LAKE.z, LAKE.r + 4, LAKE.y);
  disc(LAGOON.x, LAGOON.z, LAGOON.r + 6, LAGOON.y, 40);
  // ribbons of water along a polyline (river and gorge)
  const ribbon = (poly, width, yFn, mat) => {
    const pts = [];
    for (let i = 0; i < poly.length - 1; i++) {
      const [ax, az] = poly[i], [bx, bz] = poly[i + 1];
      const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 3);
      for (let k = 0; k < n; k++) pts.push([lerp(ax, bx, k / n), lerp(az, bz, k / n)]);
    }
    pts.push(poly[poly.length - 1]);
    const v = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, az] = pts[i], [bx, bz] = pts[i + 1];
      const dx = bx - ax, dz = bz - az, l = Math.hypot(dx, dz);
      const nx = -dz / l * width, nz = dx / l * width;
      const ya = yFn(ax, az, i / pts.length), yb = yFn(bx, bz, (i + 1) / pts.length);
      v.push(ax - nx, ya, az - nz, bx - nx, yb, bz - nz, ax + nx, ya, az + nz, ax + nx, ya, az + nz, bx - nx, yb, bz - nz, bx + nx, yb, bz + nz);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat); group.add(m); return m;
  };
  const riverMat = new THREE.MeshPhongMaterial({ color: 0x3bb0d0, emissive: 0x0d4560, specular: 0xbfe8ff, shininess: 70, side: THREE.DoubleSide });
  ribbon(RIVER, 6.5, (x, z, t) => -1.9 - t * 1.2, riverMat);
  ribbon(GORGE, 15, () => -15.8, riverMat);
  // the sea: a big plane with a foam line along the shore
  const seaG = new THREE.PlaneGeometry(1600, 700, 64, 28);
  const sea = new THREE.Mesh(seaG, new THREE.MeshPhongMaterial({ color: 0x2a9fd0, emissive: 0x093552, specular: 0xd8f2ff, shininess: 120, flatShading: true }));
  sea.rotation.x = -Math.PI / 2; sea.position.set(130, SEA_Y, 1000);
  group.add(sea);
  // foam where the sea meets the beach: a broken white band, thickest along its middle and fading to both sides (vertex
  // alpha, so no hard edge), in two lines that wash up and back out of step. The water's edge is about 11 m out from
  // shoreZ (where the sand comes down to SEA_Y), so each band is laid along that edge (waterZ), on the sand where it is
  // above the sea and just over the calm water next to it (the sea's waves die down near the shore, see SEA_CALM)
  // (the same 0.5 m steps, but 2 m at a time while the sand 2 m on is still above the sea: on this island no beach dips
  // under and back up within 2 m, so the edge found is the same; and once per x, as both bands ask for the same ones)
  const WZ = new Map();
  const waterZ = (x) => {
    if (WZ.has(x)) return WZ.get(x);
    let z = shoreZ(x), h = baseHeight(x, z), k = 0, out = null;
    while (k + 4 <= 80 && h > SEA_Y) { const h4 = baseHeight(x, z + 2); if (h4 <= SEA_Y) break; z += 2; h = h4; k += 4; }
    for (; k < 80 && h > SEA_Y; k++) { const h2 = baseHeight(x, z + 0.5); if (h2 <= SEA_Y) { out = z + 0.5 * (h - SEA_Y) / (h - h2); break; } z += 0.5; h = h2; }
    if (out === null) out = z;
    WZ.set(x, out); return out;
  };
  const foamBand = (seed, half, out) => {
    const fr = rng(seed), xs = [], A = [], W = [];
    for (let x = -380; x <= 650; x += 3) { xs.push(x); W.push(waterZ(x) + out); A.push(fr() < 0.18 ? 0.05 : 0.35 + fr() * 0.65); } // gaps where the foam has broken up
    const P = [], C = [];
    const yAt = (x, z) => Math.max(baseHeight(x, z) + 0.05, SEA_Y + SEA_CALM.lift);
    // the height at each x's three rows (inner edge, middle, outer edge) once: every vertex sits on one of them
    const OFF = [-half, 0, half], Y = xs.map((x, i) => OFF.map((o) => yAt(x, W[i] + o)));
    for (let i = 0; i < xs.length - 1; i++) {
      for (const [ra, rb, ka, kb] of [[0, 1, 0, 1], [1, 2, 1, 0]]) { // the inner half and the outer half (rows of OFF)
        const q = [[i, ra, A[i] * ka], [i + 1, ra, A[i + 1] * ka], [i, rb, A[i] * kb], [i, rb, A[i] * kb], [i + 1, ra, A[i + 1] * ka], [i + 1, rb, A[i + 1] * kb]];
        for (const [j, r, a] of q) { P.push(xs[j], Y[j][r], W[j] + OFF[r]); C.push(1, 1, 1, a); }
      }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 4));
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xf4fbfc, vertexColors: true, transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide }));
    m.renderOrder = 1; group.add(m); return m;
  };
  const foamLine = foamBand(606, 1.6, 0), foamOut = foamBand(607, 1.1, 2.6);
  // gentle waves on the sea surface, calmer near the shore so the water's edge stays where the foam is
  const base = seaG.attributes.position.array.slice();
  const calm = new Float32Array(base.length / 3);
  for (let i = 0; i < calm.length; i++) { const z = 1000 - base[i * 3 + 1], u = Math.min(1, Math.max(0, (z - SEA_CALM.from) / (SEA_CALM.to - SEA_CALM.from))); calm[i] = SEA_CALM.k + (1 - SEA_CALM.k) * u * u * (3 - 2 * u); }
  const waves = (t) => {
    const a = seaG.attributes.position.array;
    for (let i = 0, j = 0; i < a.length; i += 3, j++) a[i + 2] = (Math.sin(base[i] * 0.05 + t * 1.3) * 0.35 + Math.cos(base[i + 1] * 0.07 + t) * 0.3) * calm[j];
    seaG.attributes.position.needsUpdate = true;
    seaG.computeVertexNormals();
    foamLine.material.opacity = 0.62 + Math.sin(t * 1.6) * 0.18; foamLine.position.z = Math.sin(t * 0.7) * 0.9; // the wash up the beach and back
    foamLine.position.y = Math.max(0, -0.2 * foamLine.position.z); // up the sand's slope as it washes in
    const w = Math.sin(t * 0.7 + 2.2); foamOut.position.z = w * 1.4; foamOut.material.opacity = 0.15 + 0.45 * Math.max(0, w); // the next wave breaking
  };

  // channel beside the trench
  let channelMat = null;
  const verts = [], cols = [];
  const f = { p: V(), t: V(), r: V(), u: V() };
  let prev = null;
  for (let i = 0; i < track.N; i += 4) {
    const s = i * track.ds;
    track.frame(s, f);
    const ok = f.p.y < 0.2 && !track.tunnel[i];
    if (!ok) { prev = null; continue; }
    const a = f.p.clone().addScaledVector(f.r, 2.3).setY(f.p.y - 0.78);
    const b = f.p.clone().addScaledVector(f.r, 4.0).setY(f.p.y - 0.78);
    if (prev) {
      verts.push(...prev[0].toArray(), ...a.toArray(), ...prev[1].toArray(), ...prev[1].toArray(), ...a.toArray(), ...b.toArray());
    }
    prev = [a, b];
  }
  if (verts.length) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: 0x46b6d6, emissive: 0x0d4a63, side: THREE.DoubleSide }));
    group.add(m); channelMat = m.material;
  }

  // waterfall on the cliff, falling into the lake
  const dir = new THREE.Vector2(LAKE.x - CLIFF.x, LAKE.z - CLIFF.z).normalize();
  const fx = CLIFF.x + dir.x * 11.5, fz = CLIFF.z + dir.y * 11.5;
  const top = baseHeight(CLIFF.x + dir.x * 7, CLIFF.z + dir.y * 7);
  const hgt = top - LAKE.y;
  const cv = document.createElement('canvas'); cv.width = 32; cv.height = 128;
  const cx = cv.getContext('2d');
  cx.fillStyle = '#7fd4ef'; cx.fillRect(0, 0, 32, 128);
  for (let k = 0; k < 40; k++) { cx.fillStyle = `rgba(255,255,255,${0.35 + Math.random() * 0.5})`; cx.fillRect(Math.random() * 32, Math.random() * 128, 2 + Math.random() * 3, 10 + Math.random() * 30); }
  const tex = new THREE.CanvasTexture(cv);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(2, hgt / 10);
  const fall = new THREE.Mesh(new THREE.PlaneGeometry(6, hgt), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.92, side: THREE.DoubleSide }));
  fall.position.set(fx, LAKE.y + hgt / 2, fz);
  fall.rotation.y = Math.atan2(dir.x, dir.y);
  group.add(fall);
  // foam at the bottom
  const foam = new THREE.Mesh(colored(new THREE.CircleGeometry(5, 10), 0xffffff), MAT.vBasic);
  foam.rotation.x = -Math.PI / 2; foam.position.set(fx + dir.x * 2, LAKE.y + 0.05, fz + dir.y * 2);
  group.add(foam);
  // mats: the water materials, so the day/night light can tint them (sunset glow, dark night water)
  return { tex, waves, fallPos: new THREE.Vector3(fx, LAKE.y + hgt / 2, fz), mats: [waterMat, riverMat, sea.material, channelMat] };
}

// ======================= TRACK =======================
const RED = 0xd63a2f, RED_D = 0xa52a22, RED_S = 0xb9322a;

function tube(list, pts, rs, us, radius, sides, hex) {
  C.set(hex);
  for (let i = 0; i < pts.length - 1; i++) {
    for (let k = 0; k < sides; k++) {
      const a0 = (k / sides) * Math.PI * 2, a1 = ((k + 1) / sides) * Math.PI * 2;
      const ring = (j, a) => {
        const p = pts[j], r = rs[j], u = us[j];
        return [p.x + (r.x * Math.cos(a) + u.x * Math.sin(a)) * radius,
          p.y + (r.y * Math.cos(a) + u.y * Math.sin(a)) * radius,
          p.z + (r.z * Math.cos(a) + u.z * Math.sin(a)) * radius];
      };
      const A = ring(i, a0), B = ring(i, a1), Cc = ring(i + 1, a0), D = ring(i + 1, a1);
      list.pos.push(...A, ...Cc, ...B, ...B, ...Cc, ...D);
      const sh = 0.82 + 0.18 * Math.sin((a0 + a1) / 2);
      for (let q = 0; q < 6; q++) list.col.push(C.r * sh, C.g * sh, C.b * sh);
    }
  }
}

function boxInto(list, f, cx, cy, cz, sx, sy, sz, hex, worldUp = false) {
  // box in frame coords (r, u, -t) centred at p + r*cx + u*cy - t*cz
  const g = new THREE.BoxGeometry(sx, sy, sz).toNonIndexed();
  const m = new THREE.Matrix4();
  if (worldUp) m.makeBasis(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1));
  else m.makeBasis(f.r, f.u, f.t.clone().negate());
  const c = f.p.clone().addScaledVector(f.r, cx).addScaledVector(f.u, cy).addScaledVector(f.t, -cz);
  m.setPosition(c);
  g.applyMatrix4(m);
  C.set(hex);
  const p = g.attributes.position.array;
  for (let i = 0; i < p.length; i++) list.pos.push(p[i]);
  const n = p.length / 3;
  for (let i = 0; i < n; i++) { const sh = i < 12 ? 0.85 : i < 24 ? 1 : 0.92; list.col.push(C.r * sh, C.g * sh, C.b * sh); }
}

function cylInto(list, x, y0, z, y1, r, hex) {
  const g = new THREE.CylinderGeometry(r * 0.85, r, y1 - y0, 6, 1, true).toNonIndexed();
  g.translate(x, (y0 + y1) / 2, z);
  C.set(hex);
  const p = g.attributes.position.array;
  for (let i = 0; i < p.length; i++) list.pos.push(p[i]);
  for (let i = 0; i < p.length / 3; i++) { const sh = 0.8 + 0.2 * ((Math.floor(i / 6) % 3) / 2); list.col.push(C.r * sh, C.g * sh, C.b * sh); }
}

function flush(list, material) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(list.pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(list.col, 3));
  g.computeVertexNormals();
  g.computeBoundingSphere();
  const m = new THREE.Mesh(addPbr(g), material);
  m.matrixAutoUpdate = false;
  return m;
}

export function buildTrack(track, group, stationS, gaps = []) {
  const f = { p: V(), t: V(), r: V(), u: V() };
  const Lt = track.L;
  const inGap = (sv) => gaps.some(([a, b]) => { const d = ((sv - a) % Lt + Lt) % Lt; return d < b - a; });
  const CH = 200; // samples per chunk (100 m)
  for (let c0 = 0; c0 < track.N; c0 += CH) {
    const list = { pos: [], col: [] };
    const L = [], Rr = [], S = [], rs = [], us = [];
    const end = Math.min(track.N, c0 + CH);
    const idxs = [];
    for (let i = c0; i < end; i += 3) idxs.push(i);
    idxs.push(end);
    const flushRails = () => {
      if (L.length > 1) { tube(list, L, rs, us, 0.085, 5, RED); tube(list, Rr, rs, us, 0.085, 5, RED); tube(list, S, rs, us, 0.17, 6, RED_S); }
      L.length = 0; Rr.length = 0; S.length = 0; rs.length = 0; us.length = 0;
    };
    for (const i of idxs) {
      const s = Math.min(i, track.N) * track.ds;
      if (inGap(s)) { flushRails(); continue; }
      track.frame(s, f);
      L.push(f.p.clone().addScaledVector(f.r, -0.56));
      Rr.push(f.p.clone().addScaledVector(f.r, 0.56));
      S.push(f.p.clone().addScaledVector(f.u, -0.42));
      rs.push(f.r.clone()); us.push(f.u.clone());
    }
    flushRails();
    // ties
    for (let i = c0; i < end; i += 3) {
      if (inGap(i * track.ds)) continue;
      track.frame(i * track.ds, f);
      boxInto(list, f, 0, -0.1, 0, 1.18, 0.07, 0.12, RED_D);
      boxInto(list, f, 0, -0.27, 0, 0.1, 0.3, 0.1, RED_D);
    }
    // supports
    for (let i = c0; i < end; i += 12) {
      if (track.tunnel[i] || inGap(i * track.ds)) continue;
      track.frame(i * track.ds, f);
      if (Math.abs(i * track.ds - stationS) < 24) continue;
      const base = f.p.clone().addScaledVector(f.u, -0.55);
      const g = track.surfaceAt(base.x, base.z);
      if (base.y - g < 0.9) continue;
      cylInto(list, base.x, g - 0.4, base.z, base.y, 0.2, RED_S);
      boxInto(list, { p: new THREE.Vector3(base.x, g + 0.15, base.z), r: f.r, u: new THREE.Vector3(0, 1, 0), t: f.t }, 0, 0, 0, 0.9, 0.3, 0.9, 0x8f8a80, true);
      boxInto(list, { p: base, r: f.r, u: f.u, t: f.t }, 0, 0.05, 0, 0.5, 0.12, 0.5, RED_S);
    }
    const tm = flush(list, MAT.v);
    tm.castShadow = QUALITY.shadows; tm.receiveShadow = QUALITY.shadows;
    group.add(tm);
  }
}

// ======================= TUNNEL =======================
export function buildTunnel(track, group, decor = (p) => (Math.hypot(p.x - CAVE.x, p.z - CAVE.z) < 45 ? 'crystal' : null)) {
  const f = { p: V(), t: V(), r: V(), u: V() };
  const matRock = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide });
  const lanterns = [];
  for (const [a, b] of track.ranges) {
    const inner = { pos: [], col: [] };
    const capL = { pos: [], col: [] };
    const sa = a * track.ds, sb = b * track.ds;
    const W = 2.7, TOP = 4.0, BOT = -0.95;
    const lanternS = [];
    for (let s = sa + 4; s < sb - 2; s += 7) lanternS.push(s);
    const bake = (s, side) => {
      let lit = 0.16;
      for (let k = 0; k < lanternS.length; k++) {
        const d = s - lanternS[k];
        const sameSide = (k % 2 ? 1 : -1) === side ? 1 : 0.55;
        lit += 1.25 * Math.exp(-(d * d) / 14) * sameSide;
      }
      return Math.min(lit, 1.35);
    };
    const wall = [0x4a3020, 0x553826, 0x3f2a1c];
    let prev = null;
    for (let s = sa; s <= sb + 0.01; s += 1) {
      track.frame(s, f);
      const P = (x, y) => f.p.clone().addScaledVector(f.r, x).addScaledVector(f.u, y);
      const cur = { s, lb: P(-W, BOT), lt: P(-W, TOP), rb: P(W, BOT), rt: P(W, TOP), lm: P(-W, 1.6), rm: P(W, 1.6) };
      if (prev) {
        const q = (A, B, Cc, D, hex, side, sA, sB) => {
          inner.pos.push(...A.toArray(), ...B.toArray(), ...Cc.toArray(), ...Cc.toArray(), ...B.toArray(), ...D.toArray());
          C.set(hex);
          const la = bake(sA, side), lb = bake(sB, side);
          const warm = (l) => [C.r * l * 1.15, C.g * l * 0.95, C.b * l * 0.7];
          inner.col.push(...warm(la), ...warm(la), ...warm(lb), ...warm(lb), ...warm(la), ...warm(lb));
        };
        const wcol = wall[Math.floor(rand() * 3)];
        q(prev.lb, prev.lm, cur.lb, cur.lm, wcol, -1, prev.s, s);
        q(prev.lm, prev.lt, cur.lm, cur.lt, wall[Math.floor(rand() * 3)], -1, prev.s, s);
        q(prev.rm, prev.rb, cur.rm, cur.rb, wcol, 1, prev.s, s);
        q(prev.rt, prev.rm, cur.rt, cur.rm, wall[Math.floor(rand() * 3)], 1, prev.s, s);
        q(prev.lt, prev.rt, cur.lt, cur.rt, 0x3a2618, 0, prev.s, s);
        q(prev.rb, prev.lb, cur.rb, cur.lb, 0x4b4038, 0, prev.s, s);
      }
      prev = cur;
    }
    // timber frames
    for (let s = sa + 1; s < sb; s += 3.5) {
      track.frame(s, f);
      const l = bake(s, 0) * 1.1;
      const timber = 0x8a5a32;
      const add = (cx, cy, sx, sy) => {
        const tmp = { pos: [], col: [] };
        boxInto(tmp, f, cx, cy, 0, sx, sy, 0.35, timber);
        inner.pos.push(...tmp.pos);
        for (let i = 0; i < tmp.col.length; i += 3) inner.col.push(tmp.col[i] * l * 1.2, tmp.col[i + 1] * l, tmp.col[i + 2] * l * 0.8);
      };
      add(-W + 0.2, (TOP + BOT) / 2, 0.35, TOP - BOT);
      add(W - 0.2, (TOP + BOT) / 2, 0.35, TOP - BOT);
      add(0, TOP - 0.2, W * 2, 0.35);
    }
    for (let k = 0; k < lanternS.length; k++) {
      track.frame(lanternS[k], f);
      const side = k % 2 ? 1 : -1;
      lanterns.push(f.p.clone().addScaledVector(f.r, side * (W - 0.45)).addScaledVector(f.u, 2.7));
    }
    // glowing crystals in the bat cave
    const midS = (sa + sb) / 2;
    track.frame(midS, f);
    const style = decor(f.p);
    if (style) {
      const hues = style === 'gold' ? [0xffd23f, 0xffb81a, 0xfff08a] : [0x5ff3ff, 0xb98bff, 0x7dffb0];
      for (let s = sa + 3; s < sb - 3; s += 2.2) {
        track.frame(s, f);
        for (const side of [-1, 1]) {
          if (rand() < 0.35) continue;
          const g = colored(new THREE.OctahedronGeometry(R(0.25, 0.6)), pick(hues));
          g.scale(1, R(1.6, 2.8), 1);
          g.rotateZ(side * R(0.2, 0.7)); g.rotateX(R(-0.4, 0.4));
          const c = f.p.clone().addScaledVector(f.r, side * (W - 0.15)).addScaledVector(f.u, R(-0.6, 3.4));
          g.translate(c.x, c.y, c.z);
          const pa = g.attributes.position.array, ca = g.attributes.color.array;
          for (let i = 0; i < pa.length; i++) inner.pos.push(pa[i]);
          for (let i = 0; i < ca.length; i++) inner.col.push(ca[i] * 1.25);
        }
      }
    }
    const m = flush(inner, MAT.vBasic);
    group.add(m);

    // cap over the slot + portal faces
    const grassish = (x, z, y) => (hillPart(x, z) > 9 && fbm(x * 0.05, z * 0.05, 2) > 0.25) ? 0x8d8a76 : 0x52a038;
    let prow = null;
    for (let s = sa - 2; s <= sb + 2.01; s += 2.5) {
      track.frame(s, f);
      const row = [];
      for (let k = -4; k <= 4; k++) {
        const x = f.p.x + f.r.x * k * 2.8, z = f.p.z + f.r.z * k * 2.8;
        row.push(new THREE.Vector3(x, Math.max(baseHeight(x, z), f.p.y + TOP + 0.2) + 0.25, z));
      }
      if (prow) for (let k = 0; k < row.length - 1; k++) {
        const A = prow[k], B = prow[k + 1], Cc = row[k], D = row[k + 1];
        capL.pos.push(...A.toArray(), ...Cc.toArray(), ...B.toArray(), ...B.toArray(), ...Cc.toArray(), ...D.toArray());
        C.set(grassish(A.x, A.z, A.y));
        for (let q = 0; q < 6; q++) capL.col.push(C.r, C.g, C.b);
      }
      prow = row;
    }
    // portal faces
    for (const [s, dirSign] of [[sa, -1], [sb, 1]]) {
      track.frame(s, f);
      const P = (x, y) => f.p.clone().addScaledVector(f.r, x).addScaledVector(f.u, y);
      const topY = Math.max(baseHeight(f.p.x, f.p.z) - f.p.y, TOP + 1.5) + 0.5;
      const quads = [
        [P(-12, BOT - 1), P(-W, BOT - 1), P(-12, topY), P(-W, topY)],
        [P(W, BOT - 1), P(12, BOT - 1), P(W, topY), P(12, topY)],
        [P(-W, TOP), P(W, TOP), P(-W, topY), P(W, topY)],
      ];
      for (const [A, B, Cc, D] of quads) {
        capL.pos.push(...A.toArray(), ...B.toArray(), ...Cc.toArray(), ...Cc.toArray(), ...B.toArray(), ...D.toArray());
        C.set(0x7d6f60);
        for (let q = 0; q < 6; q++) capL.col.push(C.r * (0.9 + rand() * 0.15), C.g, C.b);
      }
      // big timber portal frame
      const tmp = { pos: [], col: [] };
      boxInto(tmp, f, -W - 0.25, (TOP + BOT) / 2, 0, 0.6, TOP - BOT + 0.6, 0.6, 0x7a4a26);
      boxInto(tmp, f, W + 0.25, (TOP + BOT) / 2, 0, 0.6, TOP - BOT + 0.6, 0.6, 0x7a4a26);
      boxInto(tmp, f, 0, TOP + 0.3, 0, W * 2 + 1.4, 0.6, 0.7, 0x6b3f20);
      capL.pos.push(...tmp.pos); capL.col.push(...tmp.col);
    }
    group.add(flush(capL, matRock));
  }
  // lantern meshes
  const lg = merge([
    part(new THREE.BoxGeometry(0.34, 0.44, 0.34), 0xffd56a),
    part(new THREE.BoxGeometry(0.42, 0.06, 0.42), 0x2b1d12, [0, 0.25, 0]),
    part(new THREE.BoxGeometry(0.42, 0.06, 0.42), 0x2b1d12, [0, -0.25, 0]),
    part(new THREE.BoxGeometry(0.05, 0.6, 0.05), 0x2b1d12, [0, 0.55, 0]),
  ]);
  const inst = new THREE.InstancedMesh(lg, MAT.vBasic, Math.max(1, lanterns.length));
  const m4 = new THREE.Matrix4();
  lanterns.forEach((p, i) => { m4.makeTranslation(p.x, p.y, p.z); inst.setMatrixAt(i, m4); });
  inst.count = lanterns.length;
  group.add(inst);
  return lanterns;
}

// ======================= PROPS =======================
function hutGeo(w, d, h, tilt) {
  const parts = [];
  const planks = [0x7a5233, 0x8b6040, 0x6d4a2e, 0x936846];
  for (let y = 0; y < h; y += 0.42) {
    const hex = pick(planks);
    parts.push(part(new THREE.BoxGeometry(w, 0.38, 0.12), hex, [0, y + 0.2, d / 2]));
    parts.push(part(new THREE.BoxGeometry(w, 0.38, 0.12), pick(planks), [0, y + 0.2, -d / 2]));
    parts.push(part(new THREE.BoxGeometry(0.12, 0.38, d), pick(planks), [w / 2, y + 0.2, 0]));
    if (rand() > 0.15) parts.push(part(new THREE.BoxGeometry(0.12, 0.38, d), pick(planks), [-w / 2, y + 0.2, 0]));
  }
  parts.push(part(new THREE.BoxGeometry(0.8, 1.6, 0.14), 0x3a2516, [w * 0.15, 0.8, d / 2 + 0.03]));
  const roof = pick([0x8a8f96, 0x9c6b46, 0x7d828a]);
  parts.push(part(new THREE.BoxGeometry(w + 0.8, 0.12, d / 2 + 0.6), roof, [0, h + 0.55, d / 4 + 0.1], [0.5 + tilt, 0, 0]));
  parts.push(part(new THREE.BoxGeometry(w + 0.8, 0.12, d / 2 + 0.6), roof, [0, h + 0.55, -d / 4 - 0.1], [-0.5 + tilt, 0, 0]));
  if (rand() > 0.4) parts.push(part(new THREE.BoxGeometry(0.9, 0.05, 0.7), 0xa3542a, [w * 0.2, h + 0.7, d / 4], [0.5, 0, 0]));
  return parts;
}

export function buildProps(track, group, stationS, solids = null) {
  const f = { p: V(), t: V(), r: V(), u: V() };
  const statics = [];
  const place = (geoms, x, z, rotY, yOff = 0, solid = true) => {
    const y = track.surfaceAt(x, z) + yOff;
    if (solids && solid) solids.addPiece(geoms, x, z, rotY, 'island', 0.3);
    const m = new THREE.Matrix4().makeRotationY(rotY).setPosition(x, y, z);
    for (const g of geoms) { g.applyMatrix4(m); statics.push(g); }
  };
  const clearOf = (x, z, min) => { const n = track.nearest(x, z); return !n || n.d > min; };

  // --- station ---
  for (let s = stationS - 16; s <= stationS + 16; s += 4) {
    track.frame(s, f);
    const g = [part(new THREE.BoxGeometry(4, 0.9, 2.4), 0xb07a45)];
    const th = f.t.clone().setY(0).normalize();
    const m = new THREE.Matrix4().makeBasis(th, new THREE.Vector3(0, 1, 0), th.clone().cross(new THREE.Vector3(0, 1, 0)));
    const c = f.p.clone().addScaledVector(f.r, 2.15).setY(f.p.y - 0.75);
    m.setPosition(c); g[0].applyMatrix4(m); statics.push(g[0]);
    const e = part(new THREE.BoxGeometry(4, 0.08, 0.25), 0xf2c21b); e.applyMatrix4(new THREE.Matrix4().copy(m).multiply(new THREE.Matrix4().makeTranslation(0, 0.47, -1.08))); statics.push(e);
  }
  for (let s = stationS - 15; s <= stationS + 15; s += 6) {
    track.frame(s, f);
    for (const side of [-1, 1]) {
      const b = f.p.clone().addScaledVector(f.r, side * (side > 0 ? 3.4 : 1.6));
      const gy = track.surfaceAt(b.x, b.z);
      const post = part(new THREE.CylinderGeometry(0.14, 0.16, f.p.y + 3.7 - gy, 6), 0x6b4423, [b.x, (gy + f.p.y + 3.7) / 2, b.z]);
      statics.push(post);
    }
    const mid = f.p.clone().addScaledVector(f.r, 0.9).setY(f.p.y + 3.8);
    const m = new THREE.Matrix4().makeBasis(f.r, new THREE.Vector3(0, 1, 0), f.t.clone().negate());
    m.multiply(new THREE.Matrix4().makeRotationZ(0.12));
    m.setPosition(mid);
    const roof = part(new THREE.BoxGeometry(6.4, 0.16, 6.2), 0xd2473a); roof.applyMatrix4(m); statics.push(roof);
  }
  // --- mine camp ---
  let huts = 0, tries = 0;
  while (huts < 7 && tries < 400) {
    tries++;
    const x = CAMP.x + R(-26, 26), z = CAMP.z + R(-26, 26);
    const n = track.nearest(x, z);
    if (!n || n.d < 5.5 || n.d > 16) continue;
    const w = R(3, 4.5), d = R(3, 4), h = R(2, 2.6);
    place(hutGeo(w, d, h, R(-0.12, 0.12)), x, z, R(0, Math.PI));
    huts++;
  }
  // barrels, crates, ore carts
  for (let k = 0; k < 40; k++) {
    const x = CAMP.x + R(-34, 34), z = CAMP.z + R(-34, 34);
    if (!clearOf(x, z, 3.2)) continue;
    const t = rand();
    if (t < 0.45) place([part(new THREE.CylinderGeometry(0.35, 0.35, 0.9, 7), pick([0x7a4b2a, 0x8a5a33]), [0, 0.45, 0]),
      part(new THREE.CylinderGeometry(0.37, 0.37, 0.08, 7), 0x4a4a4a, [0, 0.7, 0])], x, z, 0);
    else if (t < 0.8) place([part(new THREE.BoxGeometry(0.8, 0.8, 0.8), pick([0xb98b52, 0xa87b45]), [0, 0.4, 0])], x, z, R(0, 3));
    else place([part(new THREE.BoxGeometry(1.6, 0.7, 1.1), 0x6e5a4a, [0, 0.75, 0]),
      part(new THREE.DodecahedronGeometry(0.5), 0xffc21a, [0, 1.15, 0], [0, 0, 0], [1.3, 0.6, 0.9]),
      part(new THREE.CylinderGeometry(0.22, 0.22, 0.15, 8), 0x2a2a2a, [0.55, 0.25, 0.58], [Math.PI / 2, 0, 0]),
      part(new THREE.CylinderGeometry(0.22, 0.22, 0.15, 8), 0x2a2a2a, [-0.55, 0.25, 0.58], [Math.PI / 2, 0, 0])], x, z, R(0, 3));
  }
  // water tower
  {
    let x = CAMP.x + 18, z = CAMP.z - 14;
    for (let k = 0; k < 30 && !clearOf(x, z, 7); k++) { x = CAMP.x + R(-30, 30); z = CAMP.z + R(-30, 30); }
    const g = [];
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.push(part(new THREE.BoxGeometry(0.25, 6, 0.25), 0x6b4423, [a * 1.2, 3, b * 1.2]));
    g.push(part(new THREE.CylinderGeometry(1.8, 1.8, 2.4, 10), 0x8a5a33, [0, 7.2, 0]));
    g.push(part(new THREE.ConeGeometry(2.1, 1.2, 10), 0x6d7378, [0, 9, 0]));
    place(g, x, z, 0);
  }
  // giant tree at the helix centre
  {
    const g = plants().giant.clone();
    place([g], HELIX.x, HELIX.z, 0, -0.5, false);
    if (solids) { // the trunk and the seven roots where they meet the ground (canopy and branches are not solid)
      solids.addCircle(HELIX.x, HELIX.z, 4.6, 'tree');
      for (let k = 0; k < 7; k++) solids.addCircle(HELIX.x + Math.cos(k * 0.9) * 5.4, HELIX.z + Math.sin(k * 0.9) * 5.4, 0.6, 'tree');
    }
  }
  // mine truck under nothing: parked by the dirt track near the low jungle
  // rocks around the cliff and lake
  for (let k = 0; k < 18; k++) {
    const a = rand() * Math.PI * 2, r = R(6, 16);
    const x = CLIFF.x + Math.cos(a) * r, z = CLIFF.z + Math.sin(a) * r;
    place([part(new THREE.DodecahedronGeometry(R(1.5, 3.5)), pick([0x8b8477, 0x7a7468, 0x96907f]), [0, 0.6, 0], [R(0, 3), R(0, 3), 0], [1, R(0.6, 1.2), 1])], x, z, 0);
  }
  const g = merge(statics);
  const mesh = new THREE.Mesh(g, MAT.v);
  mesh.matrixAutoUpdate = false;
  group.add(mesh);
  // station sign
  track.frame(stationS - 15, f);
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 128;
  const cx = cv.getContext('2d');
  cx.fillStyle = '#5a3418'; cx.fillRect(0, 0, 512, 128);
  cx.fillStyle = '#ffcc33'; cx.font = 'bold 52px Arial, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
  cx.fillText('ISLAND RUSH', 256, 66, 490);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(4, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv) }));
  sign.position.copy(f.p).addScaledVector(f.r, 0.9).setY(f.p.y + 3.2);
  sign.lookAt(sign.position.clone().sub(f.t));
  group.add(sign);
}

// ======================= STATIONS between levels =======================
export function buildStation(track, group, sAt, side, name, roofHex = 0x2f8fd0) {
  const f = { p: V(), t: V(), r: V(), u: V() };
  const statics = [];
  for (let s = sAt - 16; s <= sAt + 16; s += 4) {
    track.frame(s, f);
    const th = f.t.clone().setY(0).normalize();
    const m = new THREE.Matrix4().makeBasis(th, new THREE.Vector3(0, 1, 0), th.clone().cross(new THREE.Vector3(0, 1, 0)));
    const c = f.p.clone().addScaledVector(f.r, 2.15 * side).setY(f.p.y - 0.75);
    m.setPosition(c);
    const g = part(new THREE.BoxGeometry(4, 0.9, 2.4), 0xb07a45); g.applyMatrix4(m); statics.push(g);
    const gy = track.surfaceAt(c.x, c.z);
    if (c.y - 0.45 > gy) { const leg = part(new THREE.BoxGeometry(0.4, c.y - gy, 0.4), 0x6b4423, [0, -(c.y - gy) / 2, 0]); leg.applyMatrix4(m); statics.push(leg); }
    const e = part(new THREE.BoxGeometry(4, 0.08, 0.25), 0xf2c21b); e.applyMatrix4(new THREE.Matrix4().copy(m).multiply(new THREE.Matrix4().makeTranslation(0, 0.47, side > 0 ? -1.08 : 1.08))); statics.push(e);
  }
  for (let s = sAt - 15; s <= sAt + 15; s += 6) {
    track.frame(s, f);
    for (const k of [-1, 1]) {
      const off = k === side ? 3.4 : 1.6;
      const b = f.p.clone().addScaledVector(f.r, k * off);
      const gy = track.surfaceAt(b.x, b.z);
      statics.push(part(new THREE.CylinderGeometry(0.14, 0.16, f.p.y + 3.7 - gy, 6), 0x6b4423, [b.x, (gy + f.p.y + 3.7) / 2, b.z]));
    }
    const mid = f.p.clone().addScaledVector(f.r, 0.9 * side).setY(f.p.y + 3.8);
    const m = new THREE.Matrix4().makeBasis(f.r, new THREE.Vector3(0, 1, 0), f.t.clone().negate());
    m.multiply(new THREE.Matrix4().makeRotationZ(0.12 * side));
    m.setPosition(mid);
    const roof = part(new THREE.BoxGeometry(6.4, 0.16, 6.2), roofHex); roof.applyMatrix4(m); statics.push(roof);
  }
  const mesh = new THREE.Mesh(merge(statics), MAT.v);
  mesh.matrixAutoUpdate = false; mesh.castShadow = QUALITY.shadows; mesh.receiveShadow = QUALITY.shadows;
  group.add(mesh);
  track.frame(sAt - 15, f);
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 128;
  const cx = cv.getContext('2d');
  cx.fillStyle = '#5a3418'; cx.fillRect(0, 0, 512, 128);
  cx.fillStyle = '#ffcc33'; cx.font = 'bold 52px Arial, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
  cx.fillText(name.toUpperCase(), 256, 66, 490);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(4, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv) }));
  sign.position.copy(f.p).addScaledVector(f.r, 0.9 * side).setY(f.p.y + 3.2);
  sign.lookAt(sign.position.clone().sub(f.t));
  group.add(sign);
}

// ======================= VEGETATION =======================
// which plants grow where
function zoneMix(x, z, y) {
  if (z > shoreZ(x) - 70) return [['palm', 5], ['palm2', 4], ['banana', 2], ['round', 1]];
  const dvo = Math.hypot(x - VOLCANO.x, z - VOLCANO.z);
  if (dvo < VOLCANO.r + 10) return [['dead', 5], ['pine', 2]];
  if (dvo < VOLCANO.r + 45) return [['pine', 4], ['dead', 1], ['round', 2], ['acacia', 1]];
  if (Math.hypot(x - RUINS.x, z - RUINS.z) < 80) return [['palm', 3], ['kapok', 3], ['banana', 3], ['round2', 1]];
  if (Math.hypot(x - PLAINS.x, z - PLAINS.z) < 75 || Math.hypot(x - VALLEY.x, z - VALLEY.z) < VALLEY.r + 30) return [['acacia', 5], ['round', 2], ['palm', 1]];
  if (hillPart(x, z) > 6) return [['pine', 5], ['round', 3]];
  if (z < 40 || x < -160) return [['kapok', 3], ['kapok2', 2], ['round', 3], ['round2', 2], ['palm', 2], ['banana', 3]]; // southern & western jungle
  return [['pine', 4], ['round', 3], ['round2', 2], ['kapok', 2], ['banana', 1]]; // northern forest
}
function choose(mix) {
  let tot = 0; for (const [, w] of mix) tot += w;
  let r = rand() * tot;
  for (const [n, w] of mix) { if ((r -= w) <= 0) return n; }
  return mix[0][0];
}
function isWet(track, x, z, y) {
  if (y < LAKE.y + 0.6 && Math.hypot(x - LAKE.x, z - LAKE.z) < LAKE.r + 6) return true;
  if (y < LAGOON.y + 0.6 && Math.hypot(x - LAGOON.x, z - LAGOON.z) < LAGOON.r + 8) return true;
  if (z > shoreZ(x) - 3) return true;
  if (polyDist(x, z, RIVER) < 8 || polyDist(x, z, GORGE) < 22) return true;
  return false;
}

function island1Exclude(x, z) {
  if (courseClear(x, z)) return true;
  const helixR = 27;
    if (Math.hypot(x - HELIX.x, z - HELIX.z) < helixR) return true;
    const dv = Math.hypot(x - VALLEY.x, z - VALLEY.z);
    if (dv < VALLEY.r - 4 && rand() > 0.06) return true;
    if (Math.hypot(x - CAMP.x, z - CAMP.z) < 30 && rand() > 0.12) return true;
    if (Math.hypot(x - RUINS.x + 15, z - RUINS.z) < 22) return true;
    if (Math.hypot(x - PLAINS.x, z - PLAINS.z) < 60 && rand() > 0.25) return true;
    if (Math.hypot(x - CLIFF.x, z - CLIFF.z) < 12) return true;
    const dvol = Math.hypot(x - VOLCANO.x, z - VOLCANO.z);
    if (dvol < 55 || (dvol < VOLCANO.r + 70 && rand() < 0.6)) return true;
    if (Math.hypot(x - PLAINS.x, z - PLAINS.z) < 40) return true;
  return false;
}

export function buildVegetation(track, group, I = {}) {
  const BOUNDS = I.bounds || BOUNDS1;
  const mixFn = I.zoneMix || zoneMix, wetFn = I.isWet || isWet, excl = I.exclude || island1Exclude;
  const count0 = I.trees || 12000;
  const P = plants();
  const types = P.trees;
  const treeMat = MAT.tree;
  const TILE = 80;
  const tiles = new Map();
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const col = new THREE.Color();
  const tp = { p: V(), t: V(), r: V(), u: V() };
  const helixR = 27;
  let count = 0;
  const want = Math.round(count0 * QUALITY.trees);
  for (let k = 0; k < want * 2.2 && count < want; k++) {
    let x, z;
    if (k % 5 === 0) { // some anywhere on the island, for the distant view
      x = R(BOUNDS.x0 + 4, BOUNDS.x1 - 4); z = R(BOUNDS.z0 + 4, BOUNDS.z1 - 4);
    } else { // most of them near the ride
      const i = Math.floor(rand() * track.N);
      track.frame(i * track.ds, tp);
      const side = rand() < 0.5 ? -1 : 1;
      const off = 3 + Math.pow(rand(), 1.6) * 150;
      x = tp.p.x + tp.r.x * off * side + R(-6, 6); z = tp.p.z + tp.r.z * off * side + R(-6, 6);
    }
    if (x < BOUNDS.x0 || x > BOUNDS.x1 || z < BOUNDS.z0 || z > BOUNDS.z1) continue;
    const n = track.nearest(x, z);
    const d = n ? n.d : 999;
    const y = track.surfaceAt(x, z);
    if (excl(x, z, y)) continue;
    if (wetFn(track, x, z, y)) continue;
    // the island's zones pick the trees and how thickly they grow (src/island/zones.js); another map brings its own mix
    const zone = I.zoneMix ? 'wild' : zonePick(x, z, rand()), G = GROWTH[zone];
    if (zone !== 'wild' && rand() > G.keep) continue;
    const name = choose(zone === 'wild' || !G.trees ? mixFn(x, z, y) : G.trees);
    const T = types[name];
    const s = R(0.8, 1.3);
    const h = T.h * s;
    if (n) {
      const above = n.y - y;
      const clearance = above > h + 1.3;
      if (!clearance) {
        if (above < 3.5) {
          const canopyLow = T.low * s;
          if (d < 2.6) continue;
          if (d < T.canopyR * s + 1.2 && canopyLow < above + 3.0) continue;
        } else if (d < T.canopyR * s + 1.6) continue;
      } else if (d < 1.6) continue;
    }
    const rot = rand() * Math.PI * 2;
    if (I.block && I.block(x, z)) continue; // Island Outbreak: keep houses and streets clear (after this tree's every draw, so a new house moves no other tree)
    // Island Outbreak: the trunk is solid. false: it would stand too close to another, so the tree is left out, but it
    // still counts, or the loop would run on and every later random draw (the ground cover's) would move
    if (I.onTree && I.onTree(x, z, name, s) === false) { count++; continue; }
    const key = Math.floor((x - BOUNDS.x0) / TILE) + ':' + Math.floor((z - BOUNDS.z0) / TILE) + ':' + name;
    let a = tiles.get(key);
    if (!a) tiles.set(key, (a = []));
    a.push([x, y - 0.15, z, s, rot, G.tint]);
    count++;
  }
  const meshes = [];
  for (const [key, arr] of tiles) {
    const name = key.split(':')[2];
    const hi = new THREE.InstancedMesh(types[name].g, treeMat, arr.length);
    const lo = new THREE.InstancedMesh(types[name].gLo, treeMat, arr.length);
    const far = new THREE.InstancedMesh(types[name].gFar, treeMat, arr.length); // past ~140 m (src/island/trees.js impostor)
    arr.forEach(([x, y, z, s, rot, tint], i) => {
      q.setFromAxisAngle(up, rot);
      m4.compose(p.set(x, y, z), q, sc.set(s, s * R(0.9, 1.12), s));
      hi.setMatrixAt(i, m4); lo.setMatrixAt(i, m4); far.setMatrixAt(i, m4);
      const k2 = R(0.85, 1.12);
      col.setRGB(k2 * R(0.9, 1.06) * tint[0], k2 * R(0.96, 1.04) * tint[1], k2 * R(0.85, 1.0) * tint[2]);
      hi.setColorAt(i, col); lo.setColorAt(i, col); far.setColorAt(i, col);
    });
    for (const mesh of [hi, lo, far]) {
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere();
      mesh.matrixAutoUpdate = false;
      group.add(mesh);
    }
    hi.castShadow = QUALITY.shadows;
    hi.userData.lod = 'hi'; lo.userData.lod = 'lo'; far.userData.lod = 'far';
    meshes.push(hi, lo, far);
  }

  // ground cover along the ride
  const C2 = P.cover;
  const sets = [[C2.grass, 5200, 1.8, 14], [C2.fern, 2200, 2.4, 12], [C2.bush, 1300, 3, 18], [C2.flower, 900, 2.0, 9], [C2.rock, 420, 3, 40]];
  const flowerCols = [0xff5d8f, 0xffd23f, 0xffffff, 0xb57cff, 0xff8a3d];
  const coverMax = [0, 1, 2, 3, 4].map((k) => Math.max(...Object.values(GROWTH).map((G) => G.cover[k])));
  for (const [geo, num0, dmin, dmax] of sets) {
    const num = Math.round(num0 * QUALITY.trees), ci = sets.findIndex((e) => e[0] === geo);
    const list = [];
    for (let k = 0; k < num * 3 && list.length < num; k++) {
      const i = Math.floor(rand() * track.N);
      if (track.tunnel[i]) continue;
      track.frame(i * track.ds, tp);
      const side = rand() < 0.5 ? -1 : 1;
      const off = R(dmin, dmax);
      const x = tp.p.x + tp.r.x * off * side + R(-1, 1), z = tp.p.z + tp.r.z * off * side + R(-1, 1);
      const n = track.nearest(x, z);
      if (n && n.d < dmin - 0.3) continue;
      const y = track.surfaceAt(x, z);
      if (wetFn(track, x, z, y)) continue;
      if (I.exclude && excl(x, z, y)) continue;
      if (I.block && I.block(x, z)) continue; // Island Outbreak: keep houses clear
      if (I.coverSkip && I.coverSkip(x, z, y, geo === C2.rock)) continue;
      const sand = !I.bounds && z > shoreZ(x) - 42 && y < 2.2;
      if (sand && geo !== C2.rock && rand() > 0.15) continue;
      if (!I.bounds && Math.hypot(x - VOLCANO.x, z - VOLCANO.z) < VOLCANO.r && geo !== C2.rock && rand() > 0.3) continue;
      const zone = I.bounds ? 'wild' : zonePick(x, z, rand()), G = GROWTH[zone]; // each zone's own amount of each plant
      if (rand() > G.cover[ci] / coverMax[ci]) continue;
      list.push([x, y, z, G.tint]);
    }
    // in tiles, so ground cover far from the camera is skipped
    const ct = new Map();
    for (const it of list) { const kk = Math.floor((it[0] - BOUNDS.x0) / TILE) + ':' + Math.floor((it[2] - BOUNDS.z0) / TILE); let a = ct.get(kk); if (!a) ct.set(kk, (a = [])); a.push(it); }
    for (const part of ct.values()) {
      const mesh = new THREE.InstancedMesh(geo, treeMat, part.length);
      part.forEach(([x, y, z, tint], i) => {
        const s = R(0.7, 1.4);
        q.setFromAxisAngle(up, rand() * 6.28);
        m4.compose(p.set(x, y - 0.05, z), q, sc.set(s, s, s));
        mesh.setMatrixAt(i, m4);
        if (geo === C2.flower) mesh.setColorAt(i, col.set(pick(flowerCols)));
        else mesh.setColorAt(i, col.setRGB(R(0.85, 1.1) * tint[0], R(0.9, 1.1) * tint[1], R(0.85, 1.05) * tint[2]));
      });
      mesh.computeBoundingSphere();
      mesh.matrixAutoUpdate = false;
      mesh.userData.lod = geo === C2.rock ? undefined : 'cover';
      group.add(mesh);
      meshes.push(mesh);
    }
  }
  return meshes;
}

// ======================= LANDMARKS: volcano, temple ruins, lighthouse, wreck =======================
let landmarkUpdate = () => ({});
export function buildLandmarks(track, group, solids = null) {
  const statics = [];
  const at = (geoms, x, z, rotY, y) => {
    if (solids) solids.addPiece(geoms, x, z, rotY, 'landmark', 0.3);
    const m = new THREE.Matrix4().makeRotationY(rotY).setPosition(x, y ?? track.surfaceAt(x, z), z);
    for (const g of geoms) { g.applyMatrix4(m); statics.push(g); }
  };
  const tp = { p: V(), t: V(), r: V(), u: V() };
  // --- volcano: lava pool, lava streams, smoke ---
  const top = baseHeight(VOLCANO.x, VOLCANO.z);
  const lavaMat = new THREE.MeshBasicMaterial({ color: 0xff6a1a, toneMapped: false });
  const pool = new THREE.Mesh(new THREE.CircleGeometry(VOLCANO.crater - 2, 24), lavaMat);
  pool.rotation.x = -Math.PI / 2; pool.position.set(VOLCANO.x, top + 1.2, VOLCANO.z); group.add(pool);
  // flowing lava rivers down the slopes (a scrolling glowing texture)
  const lcv = document.createElement('canvas'); lcv.width = 64; lcv.height = 256;
  const lx = lcv.getContext('2d');
  const grd = lx.createLinearGradient(0, 0, 64, 0);
  grd.addColorStop(0, '#9a1c00'); grd.addColorStop(0.3, '#ff6a10'); grd.addColorStop(0.5, '#ffb030'); grd.addColorStop(0.7, '#ff6a10'); grd.addColorStop(1, '#9a1c00');
  lx.fillStyle = grd; lx.fillRect(0, 0, 64, 256);
  for (let k = 0; k < 90; k++) {
    lx.fillStyle = Math.random() < 0.5 ? 'rgba(255,230,120,0.55)' : 'rgba(120,20,0,0.45)';
    lx.beginPath(); lx.ellipse(8 + Math.random() * 48, Math.random() * 256, 2 + Math.random() * 6, 4 + Math.random() * 14, 0, 0, Math.PI * 2); lx.fill();
  }
  const lavaTex = new THREE.CanvasTexture(lcv);
  lavaTex.wrapS = lavaTex.wrapT = THREE.RepeatWrapping;
  const flowMat = new THREE.MeshBasicMaterial({ map: lavaTex, side: THREE.DoubleSide, toneMapped: false });
  for (const a0 of [0.6, 2.4, 4.3, 5.4]) {
    const v = [], uv = [];
    let prev = null, dist = 0, last = null;
    for (let r = VOLCANO.crater - 1; r < 92; r += 2.5) {
      const a = a0 + Math.sin(r * 0.08 + a0) * 0.18;
      const x = VOLCANO.x + Math.cos(a) * r, z = VOLCANO.z + Math.sin(a) * r;
      const w = 1.4 + r * 0.03;
      const nx = -Math.sin(a) * w, nz = Math.cos(a) * w;
      const y = baseHeight(x, z) + 0.3;
      if (last) dist += Math.hypot(x - last[0], z - last[1], y - last[2]);
      last = [x, z, y];
      const cur = [x - nx, y, z - nz, x + nx, y, z + nz], cv = dist / 10;
      if (prev) {
        v.push(...prev.p.slice(0, 3), ...cur.slice(0, 3), ...prev.p.slice(3), ...prev.p.slice(3), ...cur.slice(0, 3), ...cur.slice(3));
        uv.push(0, prev.v, 0, cv, 1, prev.v, 1, prev.v, 0, cv, 1, cv);
      }
      prev = { p: cur, v: cv };
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    group.add(new THREE.Mesh(g, flowMat));
  }
  // eruption: a lava fountain plus big lava bombs every so often
  const N = 220;
  const lavaGeo = new THREE.IcosahedronGeometry(1, 0);
  const blobs = new THREE.InstancedMesh(lavaGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), N);
  blobs.frustumCulled = false; group.add(blobs);
  for (let i = 0; i < N; i++) { blobs.setColorAt(i, new THREE.Color(0xff8a20)); blobs.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0)); }
  const P = Array.from({ length: N }, () => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0, size: 1, max: 1 }));
  let next = 0, fountainAcc = 0, boomT = /[?&]boom/.test(location.search) ? 0.3 : 6;
  const crater = new THREE.Vector3(VOLCANO.x, top + 2, VOLCANO.z);
  const spawn = (speed, spread, size) => {
    const q = P[next]; next = (next + 1) % N;
    q.p.copy(crater).add(new THREE.Vector3((Math.random() - 0.5) * 6, 0, (Math.random() - 0.5) * 6));
    const a = Math.random() * Math.PI * 2, s2 = Math.random() * spread;
    q.v.set(Math.cos(a) * s2, speed * (0.75 + Math.random() * 0.4), Math.sin(a) * s2);
    q.size = size * (0.6 + Math.random() * 0.8); q.life = q.max = 4 + Math.random() * 3;
  };
  const col = new THREE.Color(), hot = new THREE.Color(0xffd54a), warm = new THREE.Color(0xff5a10), cold = new THREE.Color(0x3a2018);
  const m4b = new THREE.Matrix4(), qb = new THREE.Quaternion(), sb = new THREE.Vector3();
  // --- smoke (darker and bigger during an eruption) ---
  const smokeMat = new THREE.MeshLambertMaterial({ color: 0x7a7570, transparent: true, opacity: 0.75, flatShading: true, depthWrite: false });
  const puffs = [];
  for (let k = 0; k < 22; k++) {
    const m = new THREE.Mesh(new THREE.IcosahedronGeometry(5, 0), smokeMat.clone());
    group.add(m); puffs.push({ m, ph: k / 22 });
  }
  let rage = 0;
  landmarkUpdate = (t, dt, cam) => {
    let boom = false;
    // fountain
    fountainAcc += dt * (14 + rage * 60);
    while (fountainAcc > 1) { fountainAcc--; spawn(24 + rage * 14, 4 + rage * 6, 2.2); }
    boomT -= dt;
    if (boomT < 0) {
      boomT = 14 + Math.random() * 10; rage = 1; boom = true;
      for (let k = 0; k < 45; k++) spawn(38 + Math.random() * 16, 10 + Math.random() * 12, 4);
    }
    rage = Math.max(0, rage - dt * 0.35);
    for (let i = 0; i < N; i++) {
      const q = P[i];
      if (q.life > 0) {
        q.life -= dt; q.v.y -= 9.8 * dt; q.p.addScaledVector(q.v, dt);
        if (q.p.y < baseHeight(q.p.x, q.p.z) + 0.5 && q.v.y < 0) { q.life = Math.min(q.life, 0.6); q.v.multiplyScalar(0.1); }
      }
      const k = Math.max(0, q.life / q.max);
      const sz = q.life > 0 ? q.size * (0.5 + k * 0.6) : 0;
      m4b.compose(q.p, qb, sb.set(sz, sz, sz));
      blobs.setMatrixAt(i, m4b);
      col.copy(cold).lerp(warm, Math.min(1, k * 1.6)).lerp(hot, Math.max(0, k - 0.6) * 2.2);
      blobs.setColorAt(i, col);
    }
    blobs.instanceMatrix.needsUpdate = true; blobs.instanceColor.needsUpdate = true;
    lavaTex.offset.y -= dt * 0.22;
    const glow = 0.85 + Math.sin(t * 2.3) * 0.1 + Math.sin(t * 5.1) * 0.05 + rage * 0.2;
    lavaMat.color.setRGB(1, 0.42 * glow, 0.1 * glow);
    for (const p of puffs) {
      const kk = (t * 0.05 + p.ph) % 1;
      p.m.position.set(VOLCANO.x + Math.sin(p.ph * 40) * 4 + kk * 30, top + 4 + kk * 80, VOLCANO.z + Math.cos(p.ph * 30) * 4 + kk * 10);
      p.m.scale.setScalar((0.6 + kk * 2.8) * (1 + rage * 0.6));
      p.m.material.opacity = 0.72 * (1 - kk);
      p.m.material.color.setRGB(0.48 - rage * 0.2, 0.46 - rage * 0.2, 0.44 - rage * 0.2);
    }
    const d = cam ? Math.hypot(cam.x - VOLCANO.x, cam.z - VOLCANO.z) : 9999;
    return { boom: boom && d < 420, near: d < 190, dist: d };
  };
  // --- stepped temple pyramid by the ruins ---
  {
    const px = RUINS.x - 18, pz = RUINS.z;
    const y0 = track.surfaceAt(px, pz) - 0.5;
    const g = [];
    const stone = [0xa49b84, 0x9a917b, 0xaea68f];
    for (let k = 0; k < 6; k++) {
      const w = 26 - k * 3.8;
      g.push(part(new THREE.BoxGeometry(w, 2.6, w), stone[k % 3], [0, 1.3 + k * 2.6, 0], [0, 0, 0], [1, 1, 1], 0.08));
      g.push(part(new THREE.BoxGeometry(w + 0.3, 0.35, w + 0.3), 0x6f8a4a, [0, 2.65 + k * 2.6, 0])); // moss lip
    }
    for (let k = 0; k < 16; k++) g.push(part(new THREE.BoxGeometry(4.2, 0.5, 1.0), 0xb8b099, [0, 0.25 + k * 0.98, 13 - k * 0.72]));
    g.push(part(new THREE.BoxGeometry(5, 4, 5), 0x9a917b, [0, 17.6, 0]));
    g.push(part(new THREE.BoxGeometry(1.6, 2.4, 0.4), 0x2a2420, [0, 17, 2.5]));
    g.push(part(new THREE.BoxGeometry(6, 0.6, 6), 0x857c66, [0, 19.9, 0]));
    at(g, px, pz, Math.PI / 2, y0);
  }
  // --- columns and a stone arch the train goes through ---
  for (let k = 0; k < 18; k++) {
    const i = track.idx(track.sOf(RUINS.x + 30, RUINS.z) + R(-60, 60));
    track.frame(i * track.ds, tp);
    const side = rand() < 0.5 ? -1 : 1, off = R(5, 22);
    const x = tp.p.x + tp.r.x * off * side, z = tp.p.z + tp.r.z * off * side;
    const n = track.nearest(x, z); if (n && n.d < 4.5) continue;
    const broken = rand() < 0.55, h = broken ? R(1.5, 4.5) : R(5.5, 7);
    const g = [part(new THREE.BoxGeometry(1.6, 0.5, 1.6), 0x9a917b, [0, 0.25, 0]),
      part(new THREE.CylinderGeometry(0.55, 0.62, h, 8), pick([0xb4ab93, 0xa79e86]), [0, 0.5 + h / 2, 0], [0, 0, 0], [1, 1, 1], 0.06)];
    if (!broken) g.push(part(new THREE.BoxGeometry(1.5, 0.5, 1.5), 0x9a917b, [0, h + 0.75, 0]));
    else g.push(part(new THREE.CylinderGeometry(0.55, 0.55, 1.2, 8), 0xa79e86, [1.2, 0.5, 0.3], [0, 0, Math.PI / 2]));
    g.push(part(new THREE.IcosahedronGeometry(0.7, 0), 0x5f8a3a, [0.2, broken ? h * 0.6 : h * 0.4, 0.4], [0, 0, 0], [1, 1.6, 0.6]));
    at(g, x, z, rand() * 3);
  }
  {
    const s = track.sOf(512, 532);
    track.frame(s, tp);
    const P = (x, y) => tp.p.clone().addScaledVector(tp.r, x).addScaledVector(tp.u, y);
    const th = tp.t.clone().setY(0).normalize();
    const rot = Math.atan2(th.x, th.z);
    for (const side of [-1, 1]) {
      const b = P(side * 3.4, 0);
      const gy = track.surfaceAt(b.x, b.z);
      at([part(new THREE.BoxGeometry(1.4, tp.p.y + 6.5 - gy, 1.4), 0xaea68f, [0, (tp.p.y + 6.5 - gy) / 2, 0], [0, 0, 0], [1, 1, 1], 0.08)], b.x, b.z, rot, gy);
    }
    const lt = P(0, 6.9);
    at([part(new THREE.BoxGeometry(9.2, 1.4, 1.6), 0xa49b84, [0, 0, 0], [0, 0, 0], [1, 1, 1], 0.08),
      part(new THREE.BoxGeometry(2, 1, 1.7), 0xd2a836, [0, 0.2, 0])], lt.x, lt.z, rot + Math.PI / 2, lt.y);
  }
  // --- lighthouse on the beach ---
  {
    const x = 205, z = 652, y = track.surfaceAt(x, z);
    const g = [part(new THREE.CylinderGeometry(3.4, 3.8, 2, 10), 0x8a8478, [0, 1, 0])];
    for (let k = 0; k < 6; k++) g.push(part(new THREE.CylinderGeometry(2.6 - k * 0.22, 2.8 - k * 0.22, 3, 10), k % 2 ? 0xd8342c : 0xf4f1ea, [0, 3.5 + k * 3, 0]));
    g.push(part(new THREE.CylinderGeometry(1.9, 1.9, 0.4, 10), 0x2a2a2a, [0, 20.2, 0]));
    g.push(part(new THREE.ConeGeometry(1.9, 2.2, 10), 0xd8342c, [0, 23.4, 0]));
    at(g, x, z, 0, y);
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 2, 10), new THREE.MeshBasicMaterial({ color: 0xfff2a8 }));
    lamp.position.set(x, y + 21.4, z); group.add(lamp);
  }
  // --- shipwreck in the bay, seen from the pier ---
  {
    const g = [part(new THREE.BoxGeometry(6, 3, 18), 0x6b4a30, [0, 0, 0], [0, 0, 0], [1, 1, 1], 0.1),
      part(new THREE.ConeGeometry(3.1, 5, 4), 0x6b4a30, [0, 0, 11], [Math.PI / 2, Math.PI / 4, 0], [1, 1, 0.7]),
      part(new THREE.CylinderGeometry(0.3, 0.35, 14, 6), 0x5a3e28, [0, 7, 1]),
      part(new THREE.BoxGeometry(7, 5, 0.15), 0xe8dcc0, [0, 9, 1], [0.1, 0, 0.2]),
      part(new THREE.CylinderGeometry(0.25, 0.3, 9, 6), 0x5a3e28, [0, 4, -6], [0.3, 0, 0])];
    const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0.12, 0.7, 0.32)).setPosition(395, SEA_Y - 0.6, 800);
    for (const q of g) { q.applyMatrix4(m); statics.push(q); }
  }
  // --- beach huts and boats near the coast ---
  for (let k = 0; k < 5; k++) {
    const x = 250 + k * 34 + R(-6, 6), z = shoreZ(x) - R(20, 30);
    const n = track.nearest(x, z); if (n && n.d < 9) continue;
    const g = [];
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.push(part(new THREE.CylinderGeometry(0.12, 0.14, 2.6, 5), 0x7a5a3a, [a * 1.4, 1.3, b * 1.4]));
    g.push(part(new THREE.ConeGeometry(2.8, 1.8, 6), 0xd9b968, [0, 3.3, 0], [0, 0.5, 0], [1, 1, 1], 0.1));
    g.push(part(new THREE.BoxGeometry(1.2, 0.5, 0.6), pick([0xff6f5a, 0x5ab3ff, 0xffd34d]), [2.4, 0.25, 0.4]));
    at(g, x, z, rand() * 3);
  }
  const mesh = new THREE.Mesh(merge(statics), MAT.v);
  mesh.matrixAutoUpdate = false; mesh.castShadow = QUALITY.shadows; mesh.receiveShadow = QUALITY.shadows;
  group.add(mesh);

  return { update: (t, dt, cam) => landmarkUpdate(t, dt, cam) };
}

// ======================= SKY, MOUNTAINS, CLOUDS =======================
export function buildSky(scene, I = {}) {
  const SC = I.skyCenter || { x: 140, z: 260 };
  const sky = new THREE.SphereGeometry(1900, 24, 14);
  const cols = [];
  const pos = sky.attributes.position;
  const top = new THREE.Color(0x3d8fe0), hor = new THREE.Color(0xd4ecf6);
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i) / 1900;
    const t = Math.pow(clamp(y, 0, 1), 0.55);
    const c = hor.clone().lerp(top, t);
    cols.push(c.r, c.g, c.b);
  }
  sky.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  const skyMesh = new THREE.Mesh(sky, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }));
  skyMesh.renderOrder = -10;
  scene.add(skyMesh);

  // face normals baked in (not flatShading): far away, screen-space normals lose precision and go black
  const mats = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false });
  const parts = [];
  for (let k = 0; k < 46; k++) {
    const a = (k / 46) * Math.PI * 2 + R(-0.04, 0.04), r = R(950, 1150), h = R(110, 230);
    const x = SC.x + Math.cos(a) * r, z = SC.z + Math.sin(a) * r;
    if (!I.skyCenter && z > 900 && rand() > 0.25) continue; // keep the sea horizon mostly open
    if (I.skyCenter && rand() < 0.55) continue;
    parts.push(part(new THREE.ConeGeometry(R(110, 190), h, 7), pick([0x6f9a8a, 0x7aa596, 0x88ae9f]), [x, h / 2 - 14, z], [0, rand() * 3, 0], [1, 1, R(0.7, 1.2)], 0.08));
    if (h > 170) parts.push(part(new THREE.ConeGeometry(34, 34, 7), 0xf2f6f8, [x, h - 30, z]));
  }
  let mg = merge(parts); if (mg.index) mg = mg.toNonIndexed(); mg.computeVertexNormals();
  const mountains = new THREE.Mesh(mg, mats);
  scene.add(mountains);

  const clouds = new THREE.Group();
  const cm = new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x9aa7b0, flatShading: true, fog: false });
  for (let k = 0; k < 26; k++) {
    const c = new THREE.Group();
    for (let j = 0; j < 4; j++) {
      const m = new THREE.Mesh(new THREE.IcosahedronGeometry(R(10, 18), 0), cm);
      m.position.set(j * R(10, 16), R(-3, 4), R(-6, 6));
      m.scale.y = 0.55;
      c.add(m);
    }
    const a = rand() * Math.PI * 2, r = R(150, 750);
    c.position.set(SC.x + Math.cos(a) * r, R(140, 230), SC.z + Math.sin(a) * r);
    clouds.add(c);
  }
  scene.add(clouds);
  return { clouds, sky: skyMesh, mountains };
}
