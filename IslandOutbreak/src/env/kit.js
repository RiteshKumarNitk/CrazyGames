// The abandoned-island prop kit: low-poly, vertex-coloured pieces in the same style as the island
// (flat shaded, merged). Every builder returns plain geometries in its own frame (y = 0 on the
// ground, front facing +z) and pushes lights it carries into `E` (emitters) and sign faces into `S`.
// Nothing here collides with anything: props are scenery only.
import * as THREE from 'three';
import { part as part0 } from '../island/util.js';

// util.part() reuses a geometry that has no index, so those are cloned first (shared shapes stay intact)
const part = (g, ...a) => part0(g.index ? g : g.clone(), ...a);

let rnd = Math.random;
export const setKitRandom = (r) => { rnd = r; };
const R = (a, b) => a + (b - a) * rnd();
const pick = (a) => a[Math.floor(rnd() * a.length)];

// shared primitive shapes (cloned by part())
const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL6 = new THREE.CylinderGeometry(1, 1, 1, 6);
const CYL8 = new THREE.CylinderGeometry(1, 1, 1, 8);
const CONE5 = new THREE.ConeGeometry(1, 1, 5);
const ROCK = new THREE.DodecahedronGeometry(1, 0);
const TIRE = new THREE.TorusGeometry(1, 0.42, 4, 8);
const BAG = new THREE.CylinderGeometry(1, 1, 1, 6, 1); // squashed into a sandbag

export const B = (w, h, d, c, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => part(BOX, c, [x, y, z], [rx, ry, rz], [w, h, d]);
export const Cy = (r, h, c, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, segs8 = false, r2 = r) => part(segs8 ? CYL8 : CYL6, c, [x, y, z], [rx, ry, rz], [r, h, r2]);
export const Rk = (s, c, x = 0, y = 0, z = 0, sy = 0.7) => part(ROCK, c, [x, y, z], [R(0, 3), R(0, 3), 0], [s, s * sy, s * R(0.8, 1.2)]);

// palettes: faded, rusty, sun-bleached
export const COL = {
  rust: [0x7a4a2c, 0x6b3f22, 0x8a5a36], rustD: 0x4a2c1c,
  olive: [0x4b5634, 0x56603a, 0x434d2f], oliveD: 0x353d26, canvas: [0x6b6a4c, 0x75704f, 0x5e5d42],
  car: [0x8a3b32, 0x3f5d74, 0x9a9a8e, 0x6f7a5a, 0xb59a52, 0x55505a, 0x2f3a46], burned: 0x2f2a27, glass: 0x1c2228,
  tireC: 0x1d1d1f, metal: 0x6f7378, metalD: 0x45484c, concrete: [0xa29e94, 0x9a968a, 0xaaa69a], sand: [0xa38f66, 0x998660, 0xad9a70],
  wood: [0x6e5638, 0x7a6040, 0x635034], woodGrey: [0x8a8070, 0x7d7566, 0x938a78], stone: [0x77736a, 0x6a665e, 0x84807a],
  red: 0xb8382e, white: 0xd8d4c8, yellow: 0xc9a227, black: 0x24221f, leaf: [0x4f7a32, 0x5a8638, 0x466e2c, 0x6b8a3a], dry: [0x8a7a4a, 0x7a6a40, 0x9a8a56],
};

// --------------------------------------------------------------- vehicles
export function car(G, E, burned = false) {
  const body = burned ? COL.burned : pick(COL.car), trim = burned ? 0x221e1c : 0x2a2a2c, glass = COL.glass;
  const tilt = R(-0.05, 0.05), flat = rnd() < 0.5;
  const g = [];
  g.push(B(4.1, 0.62, 1.78, body, 0, 0.62, 0));
  g.push(B(2.1, 0.58, 1.62, body, 0, 1.22, -0.25));
  g.push(B(2.14, 0.4, 1.5, glass, 0, 1.24, -0.25)); // side windows
  g.push(B(0.06, 0.42, 1.5, glass, 0.82, 1.2, -0.25, 0, 0, 0.5)); // windshield
  g.push(B(0.06, 0.4, 1.5, glass, -1.32, 1.2, -0.25, 0, 0, -0.45));
  g.push(B(0.25, 0.22, 1.86, trim, 2.1, 0.45, 0), B(0.25, 0.22, 1.86, trim, -2.1, 0.45, 0)); // bumpers
  if (!burned) g.push(B(0.08, 0.14, 0.3, 0xd8d0a8, 2.06, 0.72, 0.6), B(0.08, 0.14, 0.3, 0xd8d0a8, 2.06, 0.72, -0.6));
  for (let k = 0; k < 5; k++) g.push(B(R(0.3, 0.8), 0.03, R(0.2, 0.5), burned ? 0x55351f : pick(COL.rust), R(-1.6, 1.6), 0.94, R(-0.6, 0.6))); // rust
  if (rnd() < 0.5) g.push(B(1.1, 0.06, 1.6, body, 1.45, 1.08, 0, 0, 0, 0.55)); // hood sprung open
  if (rnd() < 0.5) g.push(B(1.0, 0.55, 0.06, body, 0.1, 0.72, 1.25, 0, -0.9, 0)); // door hanging open
  for (const [x, z] of [[1.3, 0.85], [1.3, -0.85], [-1.3, 0.85], [-1.3, -0.85]]) {
    const f = flat && x > 0 && z > 0;
    g.push(part(CYL8, COL.tireC, [x, f ? 0.22 : 0.34, z], [Math.PI / 2, 0, 0], [0.34, 0.24, f ? 0.22 : 0.34]));
  }
  for (const q of g) q.rotateX(tilt);
  G.push(...g);
  if (burned && rnd() < 0.5) E.push({ type: 'smoke', x: R(-0.5, 0.8), y: 1.3, z: 0, s: 0.8 });
}

export function truck(G, E) {
  const o = pick(COL.olive), cv = pick(COL.canvas);
  G.push(B(2.0, 1.4, 2.2, o, 2.4, 1.3, 0), B(0.06, 0.6, 1.9, COL.glass, 3.42, 1.65, 0)); // cab
  G.push(B(1.1, 0.7, 2.1, o, 3.75, 0.95, 0)); // bonnet
  G.push(B(4.6, 0.25, 2.3, COL.oliveD, -0.9, 0.85, 0)); // bed
  G.push(part(CYL6, cv, [-0.9, 1.4, 0], [0, 0, Math.PI / 2], [1.25, 4.5, 1.15])); // canvas hoop roof (half buried in the bed)
  G.push(B(4.6, 0.9, 0.06, cv, -0.9, 1.4, 1.14), B(4.6, 0.9, 0.06, cv, -0.9, 1.4, -1.14));
  if (rnd() < 0.6) G.push(B(1.2, 0.8, 0.08, 0x2a2a20, -2.4, 1.5, 1.15, 0.2, 0, 0)); // torn flap
  for (const x of [3.3, -0.4, -2.2]) for (const z of [1.05, -1.05]) G.push(part(CYL8, COL.tireC, [x, 0.48, z], [Math.PI / 2, 0, 0], [0.48, 0.34, 0.48]));
  G.push(B(0.3, 0.08, 1.9, 0x8a8a80, 2.4, 2.02, 0)); // roof hatch
  if (rnd() < 0.5) G.push(B(0.7, 0.35, 0.6, COL.white, 0.8, 1.35, 1.2), B(0.16, 0.24, 0.62, COL.red, 0.8, 1.35, 1.2), B(0.5, 0.08, 0.62, COL.red, 0.8, 1.35, 1.2)); // medic cross on the canvas
}

export function jeep(G, E) {
  const o = pick(COL.olive);
  G.push(B(3.3, 0.7, 1.7, o, 0, 0.75, 0), B(1.2, 0.3, 1.6, o, 1.1, 1.18, 0));
  G.push(B(0.05, 0.6, 1.5, 0x3a3a30, 0.5, 1.35, 0, 0, 0, -0.3)); // folded screen frame
  G.push(B(0.8, 0.5, 0.6, COL.oliveD, -0.6, 1.25, 0.4), B(0.8, 0.5, 0.6, COL.oliveD, -0.6, 1.25, -0.4)); // seats
  G.push(Cy(0.4, 0.25, COL.tireC, -1.75, 1.0, 0, 0, 0, Math.PI / 2, true)); // spare wheel
  for (const [x, z] of [[1.1, 0.85], [1.1, -0.85], [-1.0, 0.85], [-1.0, -0.85]]) G.push(part(CYL8, COL.tireC, [x, 0.38, z], [Math.PI / 2, 0, 0], [0.38, 0.28, 0.38]));
}

// --------------------------------------------------------------- crates, barrels, sandbags
export function crate(G, E, kind = pick(['mil', 'mil', 'wood', 'ammo', 'open'])) {
  if (kind === 'ammo') { const c = pick(COL.olive); G.push(B(0.55, 0.3, 0.3, c, 0, 0.15, 0), B(0.57, 0.04, 0.32, COL.oliveD, 0, 0.3, 0), B(0.12, 0.05, 0.06, COL.metal, 0, 0.33, 0)); return; }
  if (kind === 'wood' || kind === 'open') {
    const c = pick(COL.wood), s = R(0.7, 0.95);
    G.push(B(s, s * 0.85, s, c, 0, s * 0.42, 0));
    for (const y of [0.08, 0.76]) G.push(B(s + 0.04, s * 0.1, s + 0.04, 0x4f3e28, 0, s * y, 0));
    if (kind === 'open') G.push(B(s, 0.06, s, c, s * 0.25, s * 0.95, s * 0.55, 0.9, 0, 0)); // lid leaning open
    return;
  }
  const c = pick(COL.olive), w = R(1.1, 1.5), h = R(0.55, 0.75), d = R(0.6, 0.8);
  G.push(B(w, h, d, c, 0, h / 2, 0));
  G.push(B(w + 0.03, 0.08, d + 0.03, COL.oliveD, 0, h * 0.2, 0), B(w + 0.03, 0.08, d + 0.03, COL.oliveD, 0, h * 0.85, 0));
  G.push(B(w * 0.45, 0.12, 0.02, 0xc8c090, 0, h * 0.55, d / 2 + 0.01)); // stencil band
  G.push(B(0.18, 0.06, 0.08, COL.metalD, w * 0.42, h * 0.55, d / 2 + 0.03), B(0.18, 0.06, 0.08, COL.metalD, -w * 0.42, h * 0.55, d / 2 + 0.03)); // latches
}
export function crateStack(G, E, n = 3) {
  const out = [];
  for (let k = 0; k < n; k++) {
    const g = []; crate(g, E, k < 2 ? 'mil' : undefined);
    const lvl = k < 2 ? 0 : 1, x = lvl ? R(-0.3, 0.3) : (k - 0.5) * 1.4, y = lvl ? 0.66 : 0, ry = R(-0.2, 0.2);
    for (const q of g) { q.rotateY(ry); q.translate(x, y, R(-0.1, 0.1)); out.push(q); }
  }
  G.push(...out);
}
export function barrel(G, E, tipped = rnd() < 0.3, c = pick([...COL.rust, 0x3f5a3a, 0x2c4a6a, COL.yellow])) {
  const g = [Cy(0.33, 0.9, c, 0, 0.45, 0, 0, 0, 0, true), Cy(0.345, 0.05, COL.rustD, 0, 0.25, 0, 0, 0, 0, true), Cy(0.345, 0.05, COL.rustD, 0, 0.65, 0, 0, 0, 0, true), Cy(0.3, 0.02, 0x2a2622, 0, 0.905, 0, 0, 0, 0, true)];
  if (tipped) for (const q of g) { q.translate(0, -0.45, 0); q.rotateZ(Math.PI / 2); q.translate(0, 0.33, 0); }
  G.push(...g);
}
export function sandbags(G, len = 3, rows = 3) {
  const n = Math.max(2, Math.round(len / 0.58));
  for (let r = 0; r < rows; r++) for (let k = 0; k < n - (r & 1); k++) {
    const x = (k - (n - 1) / 2 + (r & 1) * 0.5) * 0.58;
    G.push(part(BAG, pick(COL.sand), [x + R(-0.03, 0.03), 0.12 + r * 0.21, R(-0.04, 0.04)], [Math.PI / 2, R(-0.08, 0.08), Math.PI / 2], [0.17, 0.56, 0.3 * 0.82]));
  }
}
// U-shaped sandbag nest (front faces +z)
export function sandbagNest(G, w = 3) {
  const add = (fn, x, z, ry) => { const g = []; fn(g); for (const q of g) { q.rotateY(ry); q.translate(x, 0, z); G.push(q); } };
  add((g) => sandbags(g, w, 3), 0, w / 2, 0);
  add((g) => sandbags(g, w * 0.7, 3), -w / 2, w * 0.15, Math.PI / 2);
  add((g) => sandbags(g, w * 0.5, 2), w / 2, w * 0.25, Math.PI / 2);
}

// --------------------------------------------------------------- barriers
export function jersey(G, broken = false) {
  const c = pick(COL.concrete), L = 2.0;
  const g = [B(L, 0.32, 0.62, c, 0, 0.16, 0), B(L, 0.5, 0.42, c, 0, 0.55, 0, 0, 0, 0), B(L, 0.18, 0.22, c, 0, 0.88, 0)];
  if (rnd() < 0.5) g.push(B(L * 0.5, 0.12, 0.44, COL.red, -L * 0.25, 0.6, 0), B(L * 0.5, 0.12, 0.44, COL.white, L * 0.25, 0.6, 0));
  if (broken) { g.push(Rk(0.25, c, L * 0.6, 0.12, 0.4), Rk(0.18, c, L * 0.7, 0.08, -0.4)); for (const q of g) q.rotateZ(0.12); }
  G.push(...g);
}
export function boomGate(G, E, state = pick(['up', 'snapped', 'down'])) {
  G.push(B(0.35, 1.1, 0.35, COL.metal, 0, 0.55, 0), B(0.5, 0.35, 0.5, COL.red, 0, 1.0, 0));
  const arm = [];
  for (let k = 0; k < 6; k++) arm.push(B(0.6, 0.12, 0.12, k & 1 ? COL.white : COL.red, 0.3 + k * 0.6, 0, 0));
  const L = state === 'snapped' ? 3 : 6;
  for (let k = 0; k < arm.length; k++) {
    const q = arm[k];
    if (state === 'up') { q.rotateZ(1.25); q.translate(0, 1.05, 0); G.push(q); }
    else if (state === 'down') { q.translate(0, 1.05, 0); G.push(q); }
    else if (k < L) { q.rotateZ(-0.12); q.translate(0, 1.05, 0); G.push(q); }
    else { q.rotateY(0.4); q.translate(1.2, 0.06, 0.7); G.push(q); } // the broken half lies on the road
  }
}
export function hedgehog(G) {
  const c = pick(COL.rust);
  G.push(B(1.6, 0.14, 0.14, c, 0, 0.55, 0, 0.6, 0, 0.6), B(1.6, 0.14, 0.14, c, 0, 0.55, 0, -0.6, 0, -0.6), B(0.14, 1.6, 0.14, c, 0, 0.55, 0, 0.6, 0, 0));
}
export function tireStack(G, n = 3) { for (let k = 0; k < n; k++) G.push(part(TIRE, COL.tireC, [R(-0.05, 0.05), 0.15 + k * 0.27, R(-0.05, 0.05)], [Math.PI / 2, 0, 0], [0.38, 0.38, 0.36])); }
export function woodBarricade(G) {
  const c = pick(COL.woodGrey);
  for (const s of [-1, 1]) G.push(B(2.4, 0.16, 0.06, c, 0, 0.7, 0, 0, 0, s * 0.45)); // X
  G.push(B(2.6, 0.18, 0.06, pick(COL.wood), 0, 1.05, 0.05), B(0.12, 1.2, 0.12, c, -1.1, 0.6, -0.1), B(0.12, 1.2, 0.12, c, 1.1, 0.6, -0.1));
}
export function barbedWire(G, len = 4) {
  const n = Math.round(len / 0.5);
  for (let k = 0; k < n; k++) G.push(part(TIRE, 0x5a5a58, [(k - n / 2) * 0.5, 0.42, 0], [0, Math.PI / 2 + R(-0.3, 0.3), 0], [0.42, 0.42, 0.04]));
  G.push(B(0.06, 0.9, 0.06, COL.metalD, -len / 2, 0.45, 0), B(0.06, 0.9, 0.06, COL.metalD, len / 2, 0.45, 0));
}

// --------------------------------------------------------------- structures
export function booth(G, E) {
  const c = pick([0xb7b29e, 0xa9a48f]), dark = 0x3e3e3a;
  const w = 2.2, d = 2.2, h = 2.5;
  G.push(B(w + 0.2, 0.15, d + 0.2, COL.concrete[0], 0, 0.07, 0));
  G.push(B(w, 1.0, 0.12, c, 0, 0.6, d / 2), B(w, 1.0, 0.12, c, 0, 0.6, -d / 2), B(0.12, 1.0, d, c, w / 2, 0.6, 0));
  G.push(B(0.12, 2.3, 0.7, c, -w / 2, 1.25, -0.75)); // door side wall
  for (const [x, z] of [[w / 2, d / 2], [-w / 2, d / 2], [w / 2, -d / 2], [-w / 2, -d / 2]]) G.push(B(0.16, h, 0.16, c, x, h / 2, z));
  G.push(B(w, 0.25, 0.12, c, 0, h - 0.12, d / 2), B(w, 0.25, 0.12, c, 0, h - 0.12, -d / 2), B(0.12, 0.25, d, c, w / 2, h - 0.12, 0));
  G.push(B(w - 0.1, 0.9, 0.04, 0x26323a, 0, 1.6, d / 2 - 0.02)); // glass (missing on one side: broken)
  G.push(B(0.04, 0.9, d - 0.3, 0x26323a, w / 2 - 0.02, 1.6, 0));
  G.push(B(w + 0.6, 0.15, d + 0.6, dark, 0, h + 0.07, 0)); // roof
  G.push(B(0.06, 2.05, 0.9, 0x5d6066, -w / 2 - 0.35, 1.05, 0.6, 0, -1.1, 0)); // door hanging open
  G.push(B(1.4, 0.06, 0.6, 0x5a4a38, 0.2, 1.0, -0.7), B(0.5, 0.3, 0.35, 0x2a2a2a, 0.3, 1.18, -0.7)); // desk + radio
  G.push(Cy(0.16, 0.22, 0x5a1a16, 0.6, h + 0.25, 0.6, 0, 0, 0, true)); // beacon base
  E.push({ type: 'red', x: 0.6, y: h + 0.42, z: 0.6, s: 1 });
}
export function floodlight(G, E, broken = false) {
  const h = 4.2;
  G.push(B(0.1, h, 0.1, COL.metalD, 0, h / 2, 0, 0, 0, broken ? 0.18 : 0));
  for (let k = 0; k < 3; k++) { const a = (k / 3) * 6.28; G.push(B(0.06, 1.4, 0.06, COL.metalD, Math.cos(a) * 0.35, 0.6, Math.sin(a) * 0.35, Math.sin(a) * 0.4, 0, -Math.cos(a) * 0.4)); }
  const tx = broken ? Math.sin(0.18) * -h : 0;
  G.push(B(1.1, 0.7, 0.25, 0x3a3c40, tx, h + 0.2, 0.05, -0.3, 0, broken ? 0.18 : 0), B(0.95, 0.55, 0.04, 0xd8d6c8, tx, h + 0.22, 0.19, -0.3, 0, broken ? 0.18 : 0));
  E.push({ type: broken ? 'dying' : 'flood', x: tx, y: h + 0.2, z: 0.4, s: 1.2 });
  G.push(B(0.5, 0.45, 0.4, pick(COL.olive), 0.5, 0.22, -0.4)); // generator
}
export function streetlight(G, E, state = 'flicker') {
  const h = 6.2, pole = 0x55585c;
  if (state === 'fallen') { // lying on the ground with its base snapped
    G.push(B(0.24, 0.5, 0.24, pole, 0, 0.25, 0), Cy(0.1, h, pole, 0, 0.12, h / 2 + 0.3, Math.PI / 2, 0, 0), B(0.6, 0.18, 0.3, 0x3a3c40, 0.1, 0.12, h + 0.4));
    G.push(B(0.3, 0.02, 0.4, 0xcfd0c8, 0.2, 0.01, h + 1.1), B(0.2, 0.02, 0.25, 0xcfd0c8, -0.3, 0.01, h + 0.8)); // glass bits
    return;
  }
  const lean = state === 'bent' ? R(0.2, 0.38) : R(-0.03, 0.03);
  const g = [B(0.3, 0.4, 0.3, COL.concrete[1], 0, 0.2, 0), Cy(0.1, h, pole, 0, h / 2, 0, 0, 0, 0, false, 0.1), B(0.08, 0.08, 1.5, pole, 0, h - 0.1, 0.7), B(0.32, 0.16, 0.55, 0x3a3c40, 0, h - 0.18, 1.4)];
  if (state !== 'dark') g.push(B(0.24, 0.04, 0.42, 0xe8d8a0, 0, h - 0.27, 1.4));
  for (const q of g) q.rotateX(lean);
  G.push(...g);
  if (state === 'flicker' || state === 'steady' || state === 'dying') {
    const y = h - 0.32, z = 1.4, ly = Math.cos(lean) * y - Math.sin(lean) * z, lz = Math.sin(lean) * y + Math.cos(lean) * z;
    E.push({ type: state === 'steady' ? 'lamp' : state === 'dying' ? 'dying' : 'flicker', x: 0, y: ly, z: lz, s: 1 });
  }
}
export function fence(G, len, broken = 0.3, kind = pick(['wood', 'wood', 'metal'])) {
  const n = Math.max(1, Math.round(len / 2));
  const post = kind === 'wood' ? pick(COL.woodGrey) : COL.metalD, rail = kind === 'wood' ? pick(COL.wood) : 0x6a6c6e;
  for (let k = 0; k <= n; k++) {
    const x = (k - n / 2) * 2;
    if (rnd() < broken * 0.4) { G.push(B(0.12, 1.3, 0.12, post, x + 0.5, 0.08, 0.2, Math.PI / 2, R(0, 3), 0)); continue; } // knocked flat
    const lean = rnd() < broken ? R(-0.4, 0.4) : R(-0.05, 0.05);
    G.push(B(0.12, 1.3, 0.12, post, x, 0.6, 0, lean, 0, R(-0.06, 0.06)));
    if (k === n) break;
    for (const y of kind === 'wood' ? [0.45, 0.95] : [0.3, 0.7, 1.1]) {
      if (rnd() < broken) { if (rnd() < 0.5) G.push(B(1.9, 0.1, 0.04, rail, x + 1, 0.04, R(0.2, 0.7), Math.PI / 2, R(-0.4, 0.4), 0)); continue; } // fallen rail
      G.push(B(2, kind === 'wood' ? 0.12 : 0.04, 0.04, rail, x + 1, y + R(-0.05, 0.05), 0.07, 0, 0, R(-0.06, 0.06)));
    }
  }
}
export function sign(G, E, S, kind, broken = rnd() < 0.3) {
  const lean = broken ? R(0.15, 0.4) * (rnd() < 0.5 ? 1 : -1) : R(-0.04, 0.04), h = 2.1;
  const g = [B(0.08, h, 0.08, COL.metalD, 0, h / 2, -0.05), B(1.5, 0.78, 0.04, 0x5a5c60, 0, h - 0.1, -0.08)];
  for (const q of g) q.rotateZ(lean);
  G.push(...g);
  S.push({ kind, w: 1.44, h: 0.72, x: -Math.sin(lean) * (h - 0.1), y: Math.cos(lean) * (h - 0.1), z: -0.055, rz: lean });
}
export function tent(G, E, collapsed = rnd() < 0.3) {
  const c = pick(COL.canvas), L = R(2.6, 3.4), H = collapsed ? 0.95 : 1.45;
  const tg = new THREE.CylinderGeometry(1, 1, L, 3); // a triangular prism, ridge along z, apex up
  tg.rotateX(-Math.PI / 2); tg.scale(1.3 / 0.866, H / 1.5, 1); tg.translate(0, H / 3, 0);
  if (collapsed) { tg.translate(0, 0, -L / 2); tg.rotateX(-0.22); tg.translate(0, 0, L / 2); } // one pole gave way: the ridge sags to the ground
  G.push(part(tg, c));
  G.push(B(0.06, H + 0.1, 0.06, COL.woodGrey[0], 0, (H + 0.1) / 2, L / 2));
  if (collapsed) G.push(B(0.06, 0.06, H + 0.1, COL.woodGrey[0], 0.3, 0.04, -L / 2 - 0.4, 0, 0.5, 0)); // the snapped pole
  else G.push(B(0.06, H + 0.1, 0.06, COL.woodGrey[0], 0, (H + 0.1) / 2, -L / 2));
  if (!collapsed) G.push(B(0.9, 0.9, 0.04, 0x2a2a20, 0, 0.45, L / 2 + 0.01, 0, 0, 0.6)); // dark opening flap
  else G.push(B(1.2, 0.05, 0.8, c, R(-0.6, 0.6), 0.03, L / 2 + 0.4, 0, R(0, 1), 0)); // canvas torn loose
}
export function campfire(G, E, lit = true) {
  for (let k = 0; k < 8; k++) { const a = (k / 8) * 6.28; G.push(Rk(0.16, pick(COL.stone), Math.cos(a) * 0.48, 0.08, Math.sin(a) * 0.48, 0.6)); }
  G.push(Cy(0.42, 0.03, 0x2a2420, 0, 0.02, 0, 0, 0, 0, true));
  for (let k = 0; k < 3; k++) G.push(Cy(0.06, 0.8, lit ? 0x3a2a1c : 0x2a2420, 0, 0.12, 0, Math.PI / 2 - 0.25, (k / 3) * 3.14, 0));
  E.push({ type: lit ? 'fire' : 'smoke', x: 0, y: 0.15, z: 0, s: lit ? 0.7 : 0.45 });
}
export function campKit(G) { // things left around a camp: log seats, bags, a cooler, a pot
  G.push(Cy(0.18, 1.4, pick(COL.wood), 1.4, 0.18, 0.2, 0, 0.3, Math.PI / 2), Cy(0.18, 1.2, pick(COL.wood), -1.2, 0.18, 0.6, 0, -0.5, Math.PI / 2));
  G.push(B(0.55, 0.4, 0.32, pick([0x3d5a7a, 0x7a3d2a, 0x4a5a2a]), 0.4, 0.2, -1.3, 0, 0.6, 0.3)); // backpack
  G.push(B(0.6, 0.4, 0.38, pick([0x2f6fb0, 0xc0c4c8, 0xb03a2a]), -0.9, 0.2, -1.1, 0, 0.3, 0), B(0.62, 0.06, 0.4, 0xe8e8e0, -0.9, 0.42, -1.1, 0, 0.3, 0)); // cooler
  G.push(B(1.8, 0.14, 0.7, pick([0x2a4a6a, 0x6a2a3a, 0x3a5a3a]), 1.6, 0.07, -1.6, 0, 1.1, 0)); // sleeping bag
  G.push(Cy(0.16, 0.18, 0x3a3a3a, 0.35, 0.2, 0.3, 0, 0, 0, true));
}
export function cabin(G, E, S) {
  const w = 4.2, d = 3.6, h = 2.3, c = pick(COL.wood), cd = 0x4f3e28;
  G.push(B(w + 0.3, 0.3, d + 0.3, COL.stone[1], 0, 0.15, 0));
  // walls made of planks, the right one half caved in
  for (let y = 0.4; y < h; y += 0.32) {
    G.push(B(w, 0.28, 0.1, rnd() < 0.15 ? cd : c, 0, y, -d / 2));
    if (y < 1.3 || y > 1.9) G.push(B(w * 0.36, 0.28, 0.1, c, -w * 0.32, y, d / 2), B(w * 0.3, 0.28, 0.1, c, w * 0.35, y, d / 2)); // front with a window
    else G.push(B(w * 0.36, 0.28, 0.1, c, -w * 0.32, y, d / 2));
    G.push(B(0.1, 0.28, d, c, -w / 2, y, 0));
    if (y < 1.1) G.push(B(0.1, 0.28, d * R(0.4, 1), c, w / 2, y, R(-0.4, 0.4)));
  }
  for (const [x, z] of [[w / 2, d / 2], [-w / 2, d / 2], [w / 2, -d / 2], [-w / 2, -d / 2]]) G.push(B(0.18, h + 0.2, 0.18, cd, x, (h + 0.2) / 2, z));
  G.push(B(0.06, 1.9, 0.85, 0x5a4630, w * 0.12, 0.9, d / 2 + 0.45, 0, 1.2, 0.15)); // door off its hinges
  // roof: one slope still up, the other fallen in
  G.push(B(w + 0.6, 0.1, d * 0.62, 0x5a4a3a, 0, h + 0.55, -d * 0.25, -0.55, 0, 0));
  G.push(B(w * 0.7, 0.1, d * 0.62, 0x4a3c30, -w * 0.15, h - 0.2, d * 0.22, 0.95, 0, 0.12));
  for (let k = 0; k < 6; k++) G.push(B(R(0.8, 2), 0.08, 0.2, pick(COL.woodGrey), R(-w / 2, w / 2), 0.32, R(-d / 2, d / 2), 0, R(0, 3), R(-0.3, 0.3))); // planks inside
  G.push(B(0.6, 1.4, 0.6, COL.stone[0], -w / 2 + 0.4, h + 0.4, -d / 2 + 0.4)); // chimney
  if (rnd() < 0.6) E.push({ type: 'smoke', x: -w / 2 + 0.4, y: h + 1.1, z: -d / 2 + 0.4, s: 0.6 });
  if (S && rnd() < 0.7) S.push({ kind: 'help', w: 1.4, h: 0.7, x: -w * 0.32, y: 1.0, z: d / 2 + 0.06, rz: 0 });
}
export function woodpile(G) { for (let r = 0; r < 3; r++) for (let k = 0; k < 4 - r; k++) G.push(Cy(0.14, 1.4, pick(COL.wood), (k - (3 - r) / 2) * 0.3, 0.14 + r * 0.25, 0, Math.PI / 2, 0, 0)); }

// --------------------------------------------------------------- debris and plants
export function debris(G, kind = pick(['planks', 'tire', 'blocks', 'rubble', 'paper', 'pallet', 'can'])) {
  if (kind === 'planks') for (let k = 0; k < 3; k++) G.push(B(R(1, 2.2), 0.05, 0.18, pick(COL.woodGrey), R(-0.4, 0.4), 0.03 + k * 0.03, R(-0.4, 0.4), 0, R(0, 3), 0));
  else if (kind === 'tire') G.push(part(TIRE, COL.tireC, [0, 0.12, 0], [Math.PI / 2 + R(-0.2, 0.2), 0, 0], [0.36, 0.36, 0.3]));
  else if (kind === 'blocks') for (let k = 0; k < 3; k++) G.push(B(0.4, 0.2, 0.2, COL.concrete[k], R(-0.4, 0.4), 0.1, R(-0.4, 0.4), 0, R(0, 3), 0));
  else if (kind === 'rubble') for (let k = 0; k < 4; k++) G.push(Rk(R(0.12, 0.3), pick(COL.concrete), R(-0.6, 0.6), 0.05, R(-0.6, 0.6)));
  else if (kind === 'paper') for (let k = 0; k < 4; k++) G.push(B(0.22, 0.01, 0.3, pick([0xd8d4c8, 0xc8c0a8, 0xe0d8c0]), R(-1, 1), 0.02, R(-1, 1), 0, R(0, 3), 0));
  else if (kind === 'pallet') { for (let k = 0; k < 5; k++) G.push(B(1.2, 0.03, 0.14, pick(COL.wood), 0, 0.14, (k - 2) * 0.24)); for (const z of [-0.5, 0, 0.5]) G.push(B(1.2, 0.1, 0.1, pick(COL.wood), 0, 0.06, z)); }
  else G.push(Cy(0.05, 0.13, pick([0xb03a2a, 0x2a6ab0, 0xc8a030]), R(-0.3, 0.3), 0.05, R(-0.3, 0.3), Math.PI / 2, R(0, 3), 0));
}
export function bushDry(G) { for (let k = 0; k < 5; k++) G.push(part(CONE5, pick(COL.dry), [R(-0.3, 0.3), 0.35, R(-0.3, 0.3)], [R(-0.5, 0.5), 0, R(-0.5, 0.5)], [0.08, 0.8, 0.08])); }
export function overgrowth(G, n = 3, spread = 1.2) { // weeds and shrubs creeping over what people left behind
  for (let k = 0; k < n; k++) {
    const x = R(-spread, spread), z = R(-spread, spread), s = R(0.25, 0.55);
    if (rnd() < 0.6) G.push(part(ROCK, pick(COL.leaf), [x, s * 0.5, z], [R(0, 3), R(0, 3), 0], [s, s * R(0.7, 1.1), s]));
    else for (let j = 0; j < 4; j++) G.push(part(CONE5, pick(COL.leaf), [x + R(-0.15, 0.15), 0.25, z + R(-0.15, 0.15)], [R(-0.4, 0.4), 0, R(-0.4, 0.4)], [0.05, 0.55, 0.05]));
  }
}
