// The closed blocks of Downtown (buildings.js templates block12 to block30, placed by island/city.js): a row of
// shopfronts (glass, shutters, boards) under a fascia with a sign, storeys of windows with sills and cornices, a
// parapet and the roof's stair hut, tank, units and masts, a fire escape down one side, graffiti and rain streaks.
// Signs and a few windows glow after dark (one shared material, brighter at night: setCityGlow). All of it is
// vertex-coloured geometry made once while loading, in the block's own random stream (trimRand), and the blocks of
// each 80 m tile are merged into one mesh and one glow mesh, so the whole city costs a handful of draw calls.
// Graphics Low leaves out the back windows, the fire escapes and the streaks.
import * as THREE from 'three';
import { part, boxAt, merge, MAT, pbrOn, boxLite } from './island/util.js';
import { weather, bandedBox, lookAt, trimRand, streaks, graffiti, acUnit } from './trim.js';

// ground: the shop storey's height; storey: each one above; bay: a shopfront's width; win: a window's size;
// step: window spacing; lit, broken, boarded: shares of the upper windows
export const BLOCK = { ground: 3.9, storey: 3.2, bay: 3.6, win: [1.3, 1.6], step: 2.9, lit: 0.06, broken: 0.1, boarded: 0.07, tile: 80 };
export const BLOCK_WALLS = [0x8a4a3a, 0x9a968e, 0xc2b294, 0x6e7378, 0xa86a4a, 0xb9b3a6, 0x7c8a8e];
export const SIGN_COLORS = [0xe8403a, 0x3ab0e8, 0xf0c838, 0x48d868, 0xe868c8, 0xf08a30];
const GLASS = 0x26323a, HOLE = 0x101214, IRON = 0x45484c, BOARD = 0xb08a5a, SHUTTER = 0x7d8185, LIT = 0xffcf7a;

// the glow of signs and lit windows: their own colour, dim by day, bright at night (main.js: setCityGlow(dayNight.k))
export const GLOW = new THREE.MeshBasicMaterial({ vertexColors: true });
export const setCityGlow = (night) => GLOW.color.setScalar(0.55 + 0.95 * night);

const _c = new THREE.Color(), QUAD = new THREE.PlaneGeometry(1, 1);
const shade = (hex, k) => _c.set(hex).multiplyScalar(k).getHex();

// a block's storeys and height (the collision box uses it too)
export function blockSize(tpl, seed) {
  const [a, b] = tpl.floors, r = trimRand(seed ^ 0x5bd1)();
  const floors = a + Math.floor(r * (b - a + 1));
  return { floors, H: BLOCK.ground + (floors - 1) * BLOCK.storey };
}

// the geometry of one block in its own frame (front +z, floor at y 0): { S: walls and trims, GL: glowing parts }
// m: the block's place in the world, already applied to the boxes (flagged userData.world); the other parts are in the
// block's frame and addBlock moves them
const _L = new THREE.Matrix4(), _W = new THREE.Matrix4(), _Q = new THREE.Quaternion(), _E = new THREE.Euler(), _P = new THREE.Vector3(), ONE = new THREE.Vector3(1, 1, 1);
export function blockGeometry(b, m = new THREE.Matrix4()) {
  const tpl = b.tpl, w = tpl.w, d = tpl.d, n = b.floors, H = b.H, G = BLOCK.ground, SH = BLOCK.storey, low = !pbrOn();
  const S = [], GL = [], Rt = trimRand(b.seed), wl = lookAt(b.cx, b.cz);
  const wallC = BLOCK_WALLS[Math.floor(Rt() * BLOCK_WALLS.length)], trimC = shade(wallC, 0.72), capC = shade(wallC, 0.86);
  const box = (list, dims, c, p, r = [0, 0, 0], j = 0.04) => {
    _E.set(r[0], r[1], r[2]); _L.compose(_P.set(p[0], p[1], p[2]), _Q.setFromEuler(_E), ONE); _W.multiplyMatrices(m, _L);
    const g = boxLite(dims[0], dims[1], dims[2], c, _W, j); g.userData.world = true; list.push(g); // plain arrays: merged in flushBlocks
  };
  // the four faces: u runs left to right as seen from outside, o out from the wall
  const F = [
    { len: w, horiz: true, fixed: d / 2, out: 1, at: (u, y, o) => [u, y, d / 2 + o], dims: (a, h, t) => [a, h, t], rot: (x) => [0, 0, x] },
    { len: w, horiz: true, fixed: -d / 2, out: -1, at: (u, y, o) => [-u, y, -d / 2 - o], dims: (a, h, t) => [a, h, t], rot: (x) => [0, 0, -x] },
    { len: d, horiz: false, fixed: w / 2, out: 1, at: (u, y, o) => [w / 2 + o, y, -u], dims: (a, h, t) => [t, h, a], rot: (x) => [x, 0, 0] },
    { len: d, horiz: false, fixed: -w / 2, out: -1, at: (u, y, o) => [-w / 2 - o, y, u], dims: (a, h, t) => [t, h, a], rot: (x) => [-x, 0, 0] },
  ];
  const on = (list, f, u, y, a, h, t, o, c, r = 0, j = 0.04) => box(list, f.dims(a, h, t), c, f.at(u, y, o), f.rot(r), j);
  const along = (f, u) => (f.horiz ? (f.out > 0 ? u : -u) : f.out > 0 ? -u : u); // u as the building's own x or z

  // the foundation down to the lowest ground, and the core: one box cut in bands, dirty at its foot
  const fh = Math.max(0.2, b.floorY - b.minG + 0.6);
  S.push(weather(boxAt(w + 0.3, fh, d + 0.3, 0x7a7a72, [0, -fh / 2 - 0.02, 0], [0, 0, 0], [1, 1, 1], 0.08), wl));
  S.push(weather(part(bandedBox(w, H, d), wallC, [0, H / 2, 0], [0, 0, 0], [1, 1, 1], 0.05), wl));
  // cornices: one at the shop storey's top, a thinner band at every floor above
  box(S, [w + 0.3, 0.26, d + 0.3], trimC, [0, G, 0]);
  for (let k = 2; k < n; k++) box(S, [w + 0.14, 0.14, d + 0.14], trimC, [0, G + (k - 1) * SH, 0]);

  // the shop storey's front: bays of glass, shutters or boards between pillars, a fascia and its sign
  const f0 = F[0], bays = Math.max(2, Math.round(w / BLOCK.bay)), bw = w / bays;
  for (let i = 0; i <= bays; i++) on(S, f0, -w / 2 + i * bw, G / 2, 0.34, G, 0.22, 0.06, trimC);
  for (let i = 0; i < bays; i++) {
    const u = -w / 2 + (i + 0.5) * bw, r = Rt(), y0 = 0.35, y1 = G - 0.85;
    if (r < 0.42) { on(S, f0, u, (y0 + y1) / 2, bw - 0.34, y1 - y0, 0.06, 0.0, r < 0.08 ? HOLE : GLASS); on(S, f0, u, y0 - 0.1, bw - 0.3, 0.2, 0.3, 0.1, capC); } // a shop window and its step
    else if (r < 0.78) { on(S, f0, u, (y0 + y1) / 2 - 0.15, bw - 0.34, y1 - y0 + 0.3, 0.08, 0.02, SHUTTER, 0, 0.08); for (let y = 0.7; y < y1; y += 0.55) on(S, f0, u, y, bw - 0.36, 0.05, 0.03, 0.08, shade(SHUTTER, 0.8)); } // a roller shutter
    else if (r < 0.9) { on(S, f0, u, 1.25, 1.5, 2.5, 0.05, 0.0, HOLE); on(S, f0, u, 2.55, 1.7, 0.12, 0.1, 0.05, trimC); on(S, f0, u - 0.8, 1.25, 0.12, 2.5, 0.1, 0.05, trimC); on(S, f0, u + 0.8, 1.25, 0.12, 2.5, 0.1, 0.05, trimC); } // a doorway into the dark
    else { on(S, f0, u, (y0 + y1) / 2, bw - 0.34, y1 - y0, 0.05, 0.0, HOLE); for (const a of [0.45, -0.35, 0.1]) on(S, f0, u, 0.9 + (a + 0.5) * 1.4, bw - 0.2, 0.2, 0.05, 0.05, BOARD, a * 0.4, 0.1); } // boarded up
  }
  const fascia = shade(SIGN_COLORS[Math.floor(Rt() * SIGN_COLORS.length)], 0.32);
  on(S, f0, 0, G - 0.42, w, 0.72, 0.24, 0.12, fascia, 0, 0.03);
  for (let k = 0, ns = 1 + (Rt() < 0.55 ? 1 : 0); k < ns; k++) { // the signs: painted boards that light up at night
    const u = ns === 1 ? (Rt() - 0.5) * (w - 4) : (k ? 1 : -1) * w / 4, sw = 2.2 + Rt() * 1.6, c = SIGN_COLORS[Math.floor(Rt() * SIGN_COLORS.length)];
    on(Rt() < 0.2 ? S : GL, f0, u, G - 0.42, sw, 0.44, 0.05, 0.26, c, 0, 0); // a sign that no longer lights is painted on
  }

  // the windows of the storeys above, all round (Low: not on the back); sills, rain streaks, some lit, broken or boarded
  const fr = [2, 3, 1][Math.floor(Rt() * 3)], fire = low ? -1 : fr; // the face with the fire escape (2, 3 or the back, 1); Rt drawn on Low too
  const fireU = (Rt() - 0.5) * Math.max(0, F[fr].len - 6);
  for (let fi = 0; fi < 4; fi++) {
    const f = F[fi]; if (low && fi === 1) continue;
    const m = Math.max(1, Math.floor((f.len - 1.0) / BLOCK.step)), sp = f.len / m;
    for (let k = fi === 0 ? 1 : 0; k < n; k++) {
      const yb = k === 0 ? 0 : G + (k - 1) * SH, wy = yb + (k === 0 ? 1.55 : 1.7);
      if (k === 0 && fi > 1 && Rt() < 0.5) continue; // the side walls of the shop storey: some bare (graffiti goes there)
      for (let i = 0; i < m; i++) {
        const u = -f.len / 2 + (i + 0.5) * sp;
        if (fi === fire && Math.abs(u - fireU) < 2.2 && k > 0) continue; // the fire escape's door is behind it
        const r = Rt(), [ww, wh] = BLOCK.win;
        on(S, f, u, wy - wh / 2 - 0.08, ww + 0.24, 0.09, 0.16, 0.06, trimC); // the sill
        if (r < BLOCK.lit && k > 0) on(GL, f, u, wy, ww, wh, 0.05, 0.0, LIT, 0, 0.18);
        else if (r < BLOCK.lit + BLOCK.broken) on(S, f, u, wy, ww, wh, 0.05, 0.0, HOLE);
        else if (r < BLOCK.lit + BLOCK.broken + BLOCK.boarded) { on(S, f, u, wy, ww, wh, 0.05, 0.0, HOLE); on(S, f, u, wy + 0.3, ww + 0.2, 0.16, 0.05, 0.04, BOARD, 0.3, 0.1); on(S, f, u, wy - 0.3, ww + 0.2, 0.16, 0.05, 0.04, BOARD, -0.25, 0.1); }
        else on(S, f, u, wy, ww, wh, 0.05, 0.0, GLASS);
        if (!low && r > 0.75) streaks(S, f.horiz, along(f, u), f.fixed, f.out, ww, wy - wh / 2 - 0.08, 0, wallC); // rain run off the sill
      }
    }
  }

  // a fire escape: a landing at each floor above the shops, rails, and a stair down to the landing below
  if (fire >= 0) {
    const f = F[fire], u = fireU;
    for (let k = 1; k < n; k++) {
      const y = G + (k - 1) * SH;
      on(S, f, u, y, 3.6, 0.08, 1.2, 0.6, IRON, 0, 0.02);
      on(S, f, u, y + 1.0, 3.6, 0.05, 0.05, 1.18, IRON, 0, 0); on(S, f, u - 1.78, y + 0.5, 0.05, 1.0, 1.2, 0.6, IRON, 0, 0); on(S, f, u + 1.78, y + 0.5, 0.05, 1.0, 1.2, 0.6, IRON, 0, 0);
      on(S, f, u, y + 1.15, 1.0, 2.1, 0.06, 0.0, HOLE); // the door onto it
      if (k > 1) on(S, f, u + 0.2, y - SH / 2, Math.hypot(3.0, SH), 0.07, 0.7, 0.85, IRON, Math.atan2(SH, 3.0) * (k & 1 ? 1 : -1), 0.02);
      else for (const s of [-0.3, 0.3]) on(S, f, u + 1.2 + s, y - 1.0, 0.05, 2.0, 0.05, 1.1, IRON, 0, 0); // the drop ladder, pulled up
    }
  }
  // graffiti on the shop storey's side walls
  for (const fi of [2, 3]) if (Rt() < 0.6) { const f = F[fi]; graffiti(S, f.horiz, along(f, (Rt() - 0.5) * (f.len - 3)), f.fixed, f.out, 0, Rt); }

  // the roof: a parapet with a cap, the stair hut, a water tank on legs, units and a mast
  const slab = shade(wallC, 0.55);
  box(S, [w - 0.2, 0.1, d - 0.2], slab, [0, H + 0.05, 0], [0, 0, 0], 0.03);
  for (const z of [-1, 1]) { box(S, [w, 0.9, 0.24], wallC, [0, H + 0.45, z * (d / 2 - 0.12)]); box(S, [w + 0.12, 0.1, 0.36], capC, [0, H + 0.93, z * (d / 2 - 0.12)]); }
  for (const x of [-1, 1]) { box(S, [0.24, 0.9, d - 0.48], wallC, [x * (w / 2 - 0.12), H + 0.45, 0]); box(S, [0.36, 0.1, d - 0.36], capC, [x * (w / 2 - 0.12), H + 0.93, 0]); }
  const hx = (Rt() - 0.5) * (w - 5), hz = (Rt() - 0.5) * (d - 5);
  box(S, [2.6, 2.5, 2.6], wallC, [hx, H + 1.25, hz]); box(S, [2.8, 0.14, 2.8], capC, [hx, H + 2.55, hz]); box(S, [0.9, 1.9, 0.06], HOLE, [hx, H + 1.0, hz + 1.31]);
  if (Rt() < 0.6) {
    const tx = hx > 0 ? hx - 4 : hx + 4, tz = -hz * 0.5;
    S.push(part(new THREE.CylinderGeometry(1.1, 1.1, 1.9, 8), 0x7a6a5a, [tx, H + 2.55, tz], [0, 0, 0], [1, 1, 1], 0.06), part(new THREE.ConeGeometry(1.2, 0.5, 8), 0x5a4e44, [tx, H + 3.75, tz]));
    for (const [lx, lz] of [[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]]) box(S, [0.12, 1.6, 0.12], IRON, [tx + lx, H + 0.8, tz + lz], [0, 0, 0], 0);
  }
  for (let k = 0, na = 1 + Math.floor(Rt() * 3); k < na; k++) { const ax = (Rt() - 0.5) * (w - 3), az = (Rt() - 0.5) * (d - 3); if (Math.abs(ax - hx) < 2.4 && Math.abs(az - hz) < 2.4) continue; box(S, [1.1, 0.75, 0.9], 0xc9c9c0, [ax, H + 0.48, az], [0, 0, 0], 0.05); S.push(part(new THREE.CylinderGeometry(0.3, 0.3, 0.04, 8), 0x45484c, [ax, H + 0.87, az])); }
  if (Rt() < 0.35) { const mx = -hx * 0.6, mz = hz; S.push(part(new THREE.CylinderGeometry(0.05, 0.05, 4.5, 6), IRON, [mx, H + 2.25, mz])); box(S, [1.4, 0.05, 0.05], IRON, [mx, H + 3.9, mz], [0, 0, 0], 0); }
  // air conditioners hung under some front windows
  if (!low) for (let k = 0; k < n - 1; k++) if (Rt() < 0.45) acUnit(S, (Rt() - 0.5) * (w - 3), G + k * SH + 0.55, d / 2, 1, 0);

  // the far version (past CITY_LOD in main.js): the core and its foundation, the cornice and the shop sign's fascia, a
  // dark band of windows per storey on every face, the parapet as one cap and the stair hut, so the block keeps its shape
  // and its colours in the haze (the lit windows stay: they are in GL). No random numbers, so nothing above changes
  const FAR = [
    weather(boxAt(w + 0.3, fh, d + 0.3, 0x7a7a72, [0, -fh / 2 - 0.02, 0], [0, 0, 0], [1, 1, 1], 0.08), wl),
    weather(part(new THREE.BoxGeometry(w, H, d, 1, Math.max(1, Math.ceil(H / 4)), 1), wallC, [0, H / 2, 0], [0, 0, 0], [1, 1, 1], 0.05), wl), // fewer bands than near
  ];
  box(FAR, [w + 0.3, 0.26, d + 0.3], trimC, [0, G, 0]);
  on(FAR, f0, 0, G - 0.42, w, 0.72, 0.24, 0.12, fascia, 0, 0.03);
  for (let fi = 0; fi < 4; fi++) for (let k = 1; k < n; k++) { // one quad per storey and face, just off the wall
    const f = F[fi], [x, y, z] = f.at(0, G + (k - 1) * SH + 1.7, 0.03), ry = f.horiz ? (f.out > 0 ? 0 : Math.PI) : f.out > 0 ? Math.PI / 2 : -Math.PI / 2;
    FAR.push(part(QUAD, GLASS, [x, y, z], [0, ry, 0], [f.len - 1.2, BLOCK.win[1], 1], 0.02));
  }
  box(FAR, [w, 0.95, d], wallC, [0, H + 0.47, 0]); box(FAR, [w + 0.12, 0.1, d + 0.12], capC, [0, H + 0.97, 0]);
  box(FAR, [2.6, 2.5, 2.6], wallC, [hx, H + 1.25, hz]);
  return { S, GL, FAR };
}

// every block of a tile merged into one mesh (and one for their glow)
const TILES = new Map();
export function addBlock(b) {
  const m = new THREE.Matrix4().makeRotationY(b.rot).setPosition(b.cx, b.floorY, b.cz);
  const { S, GL, FAR } = blockGeometry(b, m);
  const key = Math.floor(b.cx / BLOCK.tile) + ':' + Math.floor(b.cz / BLOCK.tile);
  let t = TILES.get(key); if (!t) TILES.set(key, (t = { S: [], GL: [], FAR: [] }));
  for (const g of S) { if (!g.userData.world) g.applyMatrix4(m); t.S.push(g); }
  for (const g of GL) { if (!g.userData.world) g.applyMatrix4(m); t.GL.push(g); }
  for (const g of FAR) { if (!g.userData.world) g.applyMatrix4(m); t.FAR.push(g); }
}
export function flushBlocks(scene) {
  const out = [];
  for (const t of TILES.values()) {
    if (t.S.length) { const m = new THREE.Mesh(merge(t.S), MAT.v); m.castShadow = true; m.receiveShadow = true; m.matrixAutoUpdate = false; m.userData.city = true; m.userData.cityLod = 'near'; scene.add(m); out.push(m); }
    if (t.FAR.length) { const m = new THREE.Mesh(merge(t.FAR), MAT.v); m.castShadow = true; m.receiveShadow = true; m.matrixAutoUpdate = false; m.userData.city = true; m.userData.cityLod = 'far'; m.visible = false; scene.add(m); out.push(m); }
    if (t.GL.length) { const m = new THREE.Mesh(merge(t.GL), GLOW); m.matrixAutoUpdate = false; m.userData.city = true; m.userData.glow = true; scene.add(m); out.push(m); }
  }
  TILES.clear();
  return out;
}
