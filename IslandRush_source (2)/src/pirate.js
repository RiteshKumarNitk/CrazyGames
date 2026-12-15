// Island 2: Pirate Cove. A main island with Skull Mountain, a coral islet, a pirate
// ship the train rides through, an underwater glass tunnel and a stormy kraken sea.
import * as THREE from 'three';
import { rng, part, merge, MAT, colored, clamp, lerp, smoothstep, fbm } from './util.js';
import { buildStation, plants, QUALITY, GRASS } from './world.js';
import { spawn } from './models.js';
import { Critter, Flyer, Crab, Birds, SCALE } from './animals.js';

const rand = rng(2468);
const R = (a, b) => a + (b - a) * rand();
const pick = (a) => a[Math.floor(rand() * a.length)];
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const F = () => ({ p: V(), t: V(), r: V(), u: V() });

export const SEA2 = -1.5;
export const MAIN = { x: 0, z: 0, r: 212, inner: 7, seed: 1.3 };
export const ISLET = { x: 440, z: -70, r: 80, inner: 3, seed: 4.1 };
export const SKULL = { x: -82, z: -108, s: 28, h: 62 };
export const KRAKEN = { x: -345, z: 105 };
export const SHIP = { x: 221, z: -28 };
const REEFS = [[316, -96], [274, -62], [312, -42], [280, -8], [256, -122]];
const BOUNDS2 = { x0: -470, x1: 560, z0: -330, z1: 300 };

// ------------------------------------------------------------------ track
function points() {
  const P = [
    [-30, 195, 2], [0, 195, 2], [30, 195, 2],                        // Pirate Cove station
    [60, 193, 2.4], [88, 186, 3.5],
    [115, 175, 8], [140, 160, 14], [160, 142, 19],                   // lift up the cliff
    [178, 118, 10], [192, 96, 3.2],                                  // big drop to the bay
    [204, 72, 9], [212, 50, 3.5], [218, 28, 8], [222, 8, 3.2],       // airtime hills
    [222, -12, 3.0], [220, -32, 3.0], [216, -50, 3.2],               // through the pirate ship
    [208, -75, 3], [204, -95, 3], [205, -115, 3],                    // Harbour Station
    [214, -135, 8], [232, -148, 13], [252, -150, 9],                 // crest, then plunge
    [270, -142, -2], [288, -128, -9],                                // into the sea
    [302, -104, -11], [300, -76, -7], [288, -50, -11], [296, -22, -8], [322, -8, -11], [348, -18, -7], // glass tunnel
    [362, -40, -3], [372, -62, 1.2],
    [376, -85, 2.4], [378, -105, 2.4], [376, -125, 2.6],            // Coral Isle station
    [366, -150, 7], [340, -178, 14], [300, -200, 21], [250, -210, 24], // high over the sea
    [205, -202, 14], [170, -188, 4],
    [135, -180, 11], [100, -176, 3], [66, -182, 10], [30, -176, 3],  // camelbacks
    [0, -160, 2], [-25, -142, 1.5],
    [-55, -124, 1.2], [-85, -108, 1.2], [-112, -94, 1.4],            // through Skull Mountain
    [-140, -82, 2], [-165, -70, 2.5], [-185, -50, 2.5], [-195, -28, 2.4], [-197, -6, 2.4], // Skull Cove station
    [-195, 15, 3], [-205, 38, 8], [-225, 55, 15], [-252, 62, 18],    // lift out to sea
    [-280, 58, 6], [-300, 50, 2.5],                                  // drop to the waves
  ];
  // a wave-like loop round the kraken
  const hs = [4, 11, 3.5, 12, 3.5, 11, 4, 10, 3.5];
  for (let k = 0; k < 9; k++) {
    const a = (-80 - k * 30) * Math.PI / 180;
    P.push([KRAKEN.x + 55 * Math.cos(a), KRAKEN.z + 55 * Math.sin(a), hs[k]]);
  }
  P.push([-300, 160, 3], [-268, 192, 9], [-232, 205, 3], [-196, 214, 10], [-160, 212, 3], [-120, 206, 8], [-84, 200, 2.5], [-56, 196, 2]);
  return P;
}

// ------------------------------------------------------------------ terrain
function shape(x, z, c) {
  const dx = x - c.x, dz = z - c.z, d = Math.hypot(dx, dz), a = Math.atan2(dz, dx);
  const rr = c.r * (1 + 0.12 * Math.sin(a * 3 + c.seed) + 0.06 * Math.sin(a * 7 + c.seed * 2) + 0.05 * fbm(x * 0.01, z * 0.01, 2));
  return d / rr;
}
function landH(x, z, c) {
  const t = shape(x, z, c);
  const land = 1 - smoothstep(0.86, 1.06, t);
  const sea = lerp(-19 + fbm(x * 0.02, z * 0.02, 2) * 2, -0.6, 1 - smoothstep(1.0, 1.3, t));
  const top = 0.9 + c.inner * (1 - smoothstep(0.25, 0.9, t)) + fbm(x * 0.03 + c.seed, z * 0.03, 3) * 2.2 * (1 - smoothstep(0.55, 0.9, t));
  return lerp(sea, top, land);
}
const gauss = (x, z, cx, cz, s) => Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / (2 * s * s));
export function hillPart2(x, z) { return SKULL.h * gauss(x, z, SKULL.x, SKULL.z, SKULL.s); }
export function baseHeight2(x, z) {
  let h = Math.max(landH(x, z, MAIN), landH(x, z, ISLET));
  h += hillPart2(x, z);
  const dsx = (x - SHIP.x) / 26, dsz = (z - SHIP.z) / 44, ds = Math.hypot(dsx, dsz);
  if (ds < 1.4) h = lerp(h, -7, 1 - smoothstep(0.8, 1.4, ds)); // a deep cove for the ship
  if (h < -4) for (const [rx, rz] of REEFS) h += 4.5 * gauss(x, z, rx, rz, 11);
  return h;
}

export const PIRATE_CFG = { points, baseHeight: baseHeight2, hillPart: hillPart2, maxBank: 0.72, bankSpeed: 150 };

function color2(mx, my, mz, ny, n, g) {
  if (my < SEA2 - 0.4) {
    const k = clamp((SEA2 - my) / 17, 0, 1);
    const reef = REEFS.some(([x, z]) => Math.hypot(mx - x, mz - z) < 16);
    if (reef && my > -14) return g > 0 ? 0xd98a7a : 0xc77fbf;
    return new THREE.Color(0xe0cc94).lerp(new THREE.Color(0x4f8a94), k).getHex();
  }
  if (my < 2.2 && ny > 0.7) return g > 0.2 ? 0xead7a4 : 0xe2cd96;
  if (hillPart2(mx, mz) > 10) return ny < 0.8 ? 0x5d5852 : g > 0 ? 0x6f6a62 : 0x7a7468;
  if (ny < 0.72) return g > 0 ? 0x8b8477 : 0x7a7468;
  if (n && n.d < 3.4 && n.y - my < 2.2 && !n.tunnel) return 0xa09583;
  if (n && n.d < 6.5 && n.y - my < 2.5 && !n.tunnel) return 0xb08a5a;
  return GRASS[Math.floor((g * 0.5 + 0.5) * 4.99)];
}

function zoneMix2(x, z, y) {
  if (y < 3.2) return [['palm', 6], ['palm2', 5], ['banana', 2]];
  if (hillPart2(x, z) > 6) return [['dead', 3], ['pine', 3], ['palm', 1]];
  if (shape(x, z, ISLET) < 1.1) return [['palm', 5], ['palm2', 4], ['banana', 3]];
  return [['kapok', 3], ['kapok2', 2], ['round', 3], ['round2', 2], ['palm', 3], ['banana', 3]];
}
const isWet2 = (track, x, z, y) => y < SEA2 + 0.6;
function exclude2(x, z) {
  if (Math.hypot(x - SHIP.x, z - SHIP.z) < 34) return true;
  if (Math.hypot(x - SKULL.x, z - SKULL.z) < 22) return true;
  return false;
}

// ------------------------------------------------------------------ helpers
class Tri {
  constructor() { this.pos = []; this.col = []; }
  add(a, b, c, hex) {
    const k = new THREE.Color(hex);
    this.pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    for (let i = 0; i < 3; i++) this.col.push(k.r, k.g, k.b);
  }
  quad(a, b, c, d, hex) { this.add(a, b, c, hex); this.add(a, c, d, hex); }
  geo() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.computeVertexNormals();
    return g;
  }
}
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function skullIcon(x, cx, cy, r, fg) {
  x.fillStyle = fg;
  x.beginPath(); x.arc(cx, cy - r * 0.15, r, 0, Math.PI * 2); x.fill();
  x.fillRect(cx - r * 0.55, cy + r * 0.5, r * 1.1, r * 0.5);
  x.fillStyle = '#000';
  x.beginPath(); x.arc(cx - r * 0.38, cy - r * 0.15, r * 0.27, 0, Math.PI * 2); x.arc(cx + r * 0.38, cy - r * 0.15, r * 0.27, 0, Math.PI * 2); x.fill();
  x.fillStyle = fg; x.lineWidth = r * 0.28; x.strokeStyle = fg;
  x.beginPath(); x.moveTo(cx - r * 1.5, cy + r * 1.2); x.lineTo(cx + r * 1.5, cy + r * 2.0); x.moveTo(cx + r * 1.5, cy + r * 1.2); x.lineTo(cx - r * 1.5, cy + r * 2.0); x.stroke();
}

// ------------------------------------------------------------------ world
export function buildPirateWorld(track, scene) {
  const group = new THREE.Group(); scene.add(group);
  const statics = [], treeStatics = [];
  const f = F();
  const at = (geoms, x, z, rotY, y) => {
    const m = new THREE.Matrix4().makeRotationY(rotY).setPosition(x, y ?? track.surfaceAt(x, z), z);
    for (const g of geoms) { g.applyMatrix4(m); statics.push(g); }
  };

  // ---- sea with waves, seen from above and from below
  const seaG = new THREE.PlaneGeometry(2600, 2200, 90, 76);
  const seaMat = new THREE.MeshPhongMaterial({ color: 0x2a9fd0, emissive: 0x093552, specular: 0xd8f2ff, shininess: 110, flatShading: true, side: THREE.DoubleSide });
  const sea = new THREE.Mesh(seaG, seaMat);
  sea.rotation.x = -Math.PI / 2; sea.position.set(40, SEA2, -10);
  group.add(sea);
  const seaBase = seaG.attributes.position.array.slice();
  // foam rings round the islands
  const foamV = [];
  for (const c of [MAIN, ISLET]) {
    let prev = null;
    for (let k = 0; k <= 180; k++) {
      const a = (k / 180) * Math.PI * 2;
      let lo = 0.5 * c.r, hi = 1.8 * c.r;
      for (let it = 0; it < 18; it++) { const m = (lo + hi) / 2; if (baseHeight2(c.x + Math.cos(a) * m, c.z + Math.sin(a) * m) > SEA2) lo = m; else hi = m; }
      const x = c.x + Math.cos(a) * lo, z = c.z + Math.sin(a) * lo;
      const nx = Math.cos(a), nz = Math.sin(a);
      const cur = [x - nx * 0.8, z - nz * 0.8, x + nx * 2.4, z + nz * 2.4];
      if (prev) {
        const y = SEA2 + 0.07;
        foamV.push(prev[0], y, prev[1], cur[0], y, cur[1], prev[2], y, prev[3], prev[2], y, prev[3], cur[0], y, cur[1], cur[2], y, cur[3]);
      }
      prev = cur;
    }
  }
  const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.Float32BufferAttribute(foamV, 3));
  const foam = new THREE.Mesh(fg, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7, side: THREE.DoubleSide, depthWrite: false }));
  group.add(foam);

  // ---- underwater glass tunnel
  const tubeIdx = [];
  for (let i = 0; i < track.N; i++) if (track.pos[i * 3 + 1] < SEA2 + 2.2 && baseHeight2(track.pos[i * 3], track.pos[i * 3 + 2]) < SEA2 - 1) tubeIdx.push(i);
  const glass = new Tri(), ribs = [];
  const TR = 3.1, SIDES = 14;
  let prevRing = null, lastI = -99;
  for (let q = 0; q < tubeIdx.length; q += 2) {
    const i = tubeIdx[q];
    if (i - lastI > 3) prevRing = null;
    track.frame(i * track.ds, f);
    const c = f.p.clone().addScaledVector(f.u, 1.45);
    const ring = [];
    for (let k = 0; k < SIDES; k++) {
      const a = (k / SIDES) * Math.PI * 2;
      ring.push(c.clone().addScaledVector(f.r, Math.cos(a) * TR).addScaledVector(f.u, Math.sin(a) * TR));
    }
    if (prevRing) for (let k = 0; k < SIDES; k++) { const k2 = (k + 1) % SIDES; glass.quad(prevRing[k], ring[k], ring[k2], prevRing[k2], 0xbfefff); }
    if (q % 12 === 0) {
      const tg = new THREE.TorusGeometry(TR + 0.05, 0.13, 5, SIDES);
      const m = new THREE.Matrix4().makeBasis(f.r, f.u, f.t.clone().negate()).setPosition(c);
      ribs.push(part(tg, 0xc9a24a).applyMatrix4(m));
    }
    prevRing = ring; lastI = i;
  }
  const glassMesh = new THREE.Mesh(glass.geo(), new THREE.MeshPhongMaterial({ vertexColors: true, transparent: true, opacity: 0.16, shininess: 120, specular: 0xffffff, side: THREE.DoubleSide, depthWrite: false }));
  glassMesh.renderOrder = 2;
  group.add(glassMesh);
  if (ribs.length) statics.push(...ribs);

  // ---- reef: corals, kelp, starfish, rocks and sunken treasure near the tunnel
  const coralCols = [0xff6f7f, 0xffa64d, 0xc77dff, 0x4dd8c8, 0xffe066, 0xff5ab0];
  const kelp = [];
  for (let k = 0; k < 220 && tubeIdx.length; k++) {
    const i = pick(tubeIdx);
    track.frame(i * track.ds, f);
    const side = rand() < 0.5 ? -1 : 1, off = R(4.5, 26);
    const x = f.p.x + f.r.x * off * side, z = f.p.z + f.r.z * off * side;
    const y = baseHeight2(x, z);
    if (y > SEA2 - 2) continue;
    const kind = rand();
    if (kind < 0.45) { // branching coral
      const col = pick(coralCols), g = [];
      for (let b = 0; b < 5; b++) {
        const a = rand() * 6.28, h = R(1, 2.6);
        g.push(part(new THREE.CylinderGeometry(0.12, 0.2, h, 5), col, [Math.cos(a) * 0.4, h / 2, Math.sin(a) * 0.4], [Math.cos(a) * 0.4, 0, Math.sin(a) * 0.4]));
        g.push(part(new THREE.SphereGeometry(0.24, 6, 4), col, [Math.cos(a) * 0.7, h, Math.sin(a) * 0.7]));
      }
      at(g, x, z, rand() * 6, y);
    } else if (kind < 0.62) { // brain coral / sea fan
      at([part(new THREE.SphereGeometry(R(0.8, 1.6), 8, 6), pick(coralCols), [0, 0.3, 0], [0, 0, 0], [1, 0.6, 1], 0.1)], x, z, 0, y);
    } else if (kind < 0.82) { // kelp, swaying
      const h = R(4, 9);
      const g = merge([part(new THREE.BoxGeometry(0.35, h, 0.06), 0x3f9a4a, [0, h / 2, 0]), part(new THREE.BoxGeometry(0.06, h * 0.8, 0.3), 0x2f8a3a, [0, h * 0.4, 0])]);
      const m = new THREE.Mesh(g, MAT.tree); m.position.set(x, y, z); m.userData.ph = rand() * 6; group.add(m); kelp.push(m);
    } else if (kind < 0.92) { // starfish
      const g = [];
      for (let a = 0; a < 5; a++) g.push(part(new THREE.ConeGeometry(0.16, 0.7, 4), pick([0xff7a3a, 0xffd23f, 0xff5ab0]), [Math.cos(a * 1.256) * 0.3, 0.08, Math.sin(a * 1.256) * 0.3], [0, -a * 1.256, Math.PI / 2]));
      at(g, x, z, rand() * 6, y + 0.05);
    } else {
      at([part(new THREE.IcosahedronGeometry(R(0.8, 2.2), 0), 0x7f8a8a, [0, 0.4, 0], [0, 0, 0], [1.3, 0.7, 1], 0.1)], x, z, rand() * 6, y);
    }
  }
  // sunken treasure piles beside the tunnel
  const treasureSpots = [];
  for (let k = 0; k < 5 && tubeIdx.length; k++) {
    const i = tubeIdx[Math.floor((k + 0.5) / 5 * tubeIdx.length)];
    track.frame(i * track.ds, f);
    const side = k % 2 ? 1 : -1;
    const x = f.p.x + f.r.x * 7 * side, z = f.p.z + f.r.z * 7 * side;
    const y = baseHeight2(x, z);
    const g = [part(new THREE.SphereGeometry(1.4, 8, 5), 0xffc61a, [0, 0, 0], [0, 0, 0], [1.4, 0.5, 1.2], 0.1)];
    for (let c = 0; c < 8; c++) g.push(part(new THREE.CylinderGeometry(0.22, 0.22, 0.05, 10), 0xffd84a, [R(-1.8, 1.8), R(0.2, 0.6), R(-1.4, 1.4)], [R(0, 1.5), 0, R(0, 1.5)]));
    at(g, x, z, rand() * 6, y);
    treasureSpots.push(V(x + 1.2, y + 0.5, z));
  }
  // anchor
  {
    const i = tubeIdx[Math.floor(tubeIdx.length * 0.4)] || 0;
    track.frame(i * track.ds, f);
    const x = f.p.x - f.r.x * 10, z = f.p.z - f.r.z * 10, y = baseHeight2(x, z);
    at([part(new THREE.CylinderGeometry(0.25, 0.25, 6, 6), 0x4a4a4a, [0, 3, 0]), part(new THREE.TorusGeometry(2, 0.25, 5, 10, Math.PI), 0x4a4a4a, [0, 1, 0], [0, 0, Math.PI]),
      part(new THREE.TorusGeometry(0.6, 0.18, 5, 10), 0x4a4a4a, [0, 6.4, 0]), part(new THREE.BoxGeometry(3, 0.3, 0.3), 0x4a4a4a, [0, 5.2, 0])], x, z, 0.6, y - 0.2);
  }

  // ---- the pirate ship the train rides through
  const sc = track.sOf(SHIP.x, SHIP.z);
  const hull = new Tri();
  const LEN = 25;
  let top0 = 0;
  const ringAt = (s) => {
    track.frame(s, f);
    const t = (s - sc) / LEN; // -1 stern .. 1 bow
    const w = 5.8 * (1 - 0.8 * Math.pow(Math.max(0, t), 2.4)) * (1 - 0.12 * Math.pow(Math.max(0, -t), 2));
    const yTop = f.p.y + 5.4 + Math.pow(Math.abs(t), 2) * 1.2, yBot = SEA2 - 1.3;
    const r = V(f.r.x, 0, f.r.z).normalize();
    const P = (side, k, y) => V(f.p.x + r.x * side * w * k, y, f.p.z + r.z * side * w * k);
    return { L: [P(-1, 0.72, yBot), P(-1, 1.06, (yBot + yTop) / 2), P(-1, 1, yTop)], R: [P(1, 0.72, yBot), P(1, 1.06, (yBot + yTop) / 2), P(1, 1, yTop)], yTop, t, p: f.p.clone(), r, tg: f.t.clone() };
  };
  let prev = null;
  const rings = [];
  for (let s = sc - LEN; s <= sc + LEN + 0.01; s += 2) {
    const cur = ringAt(s);
    rings.push(cur);
    if (prev) {
      for (const side of ['L', 'R']) {
        const a = prev[side], b = cur[side];
        hull.quad(a[0], b[0], b[1], a[1], 0x6a2a1e);
        hull.quad(a[1], b[1], b[2], a[2], 0x5a3a22);
      }
      hull.quad(prev.L[2], cur.L[2], cur.R[2], prev.R[2], 0x9a6a3e); // deck
      // gold band below the rail
      for (const side of ['L', 'R']) {
        const a = prev[side][2].clone(), b = cur[side][2].clone();
        const a2 = a.clone(); a2.y -= 0.5; const b2 = b.clone(); b2.y -= 0.5;
        const o = side === 'L' ? -0.05 : 0.05;
        hull.quad(a2.addScaledVector(prev.r, o), b2.addScaledVector(cur.r, o), b.addScaledVector(cur.r, o), a.addScaledVector(prev.r, o), 0xc9a24a);
      }
    }
    prev = cur;
  }
  top0 = rings[Math.floor(rings.length / 2)].yTop;
  // lanterns, barrels and crates inside the hull
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xffd86a, toneMapped: false });
  for (let k = 2; k < rings.length - 2; k += 3) {
    const r = rings[k];
    for (const side of [-1, 1]) {
      const w = 5.2 * (1 - 0.8 * Math.pow(Math.max(0, r.t), 2.4));
      const p = r.p.clone().addScaledVector(r.r, side * (w - 0.5)); p.y = r.p.y + 3.6;
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 6), lampMat); lamp.position.copy(p); group.add(lamp);
      if (k % 2) {
        const b = r.p.clone().addScaledVector(r.r, side * (w - 1.3));
        statics.push(part(new THREE.CylinderGeometry(0.45, 0.45, 1.0, 10), 0x8a5a32, [b.x, r.p.y - 0.2, b.z]));
        statics.push(part(new THREE.BoxGeometry(0.9, 0.9, 0.9), 0xa0703e, [b.x, r.p.y + 0.75, b.z], [0, rand(), 0]));
      }
    }
  }
  // stern castle with windows and a doorway for the track
  {
    const st = rings[0], back = st.tg.clone().negate();
    const w = 5.6, H = 4.2;
    const base = st.p.clone(); const yT = st.yTop;
    const Pp = (x, y, z) => base.clone().addScaledVector(st.r, x).addScaledVector(back, z).setY(y);
    // raised deck walls
    hull.quad(Pp(-w, yT, 0), Pp(w, yT, 0), Pp(w, yT + H, 0), Pp(-w, yT + H, 0), 0x5a3a22);
    // wall with a doorway round the track
    const yb = SEA2 - 1.3, door = 2.2, dTop = st.p.y + 4.6;
    hull.quad(Pp(-w, yb, 0.02), Pp(-door, yb, 0.02), Pp(-door, yT, 0.02), Pp(-w, yT, 0.02), 0x6a2a1e);
    hull.quad(Pp(door, yb, 0.02), Pp(w, yb, 0.02), Pp(w, yT, 0.02), Pp(door, yT, 0.02), 0x6a2a1e);
    hull.quad(Pp(-door, dTop, 0.02), Pp(door, dTop, 0.02), Pp(door, yT, 0.02), Pp(-door, yT, 0.02), 0x6a2a1e);
    for (const x of [-3.6, -1.2, 1.2, 3.6]) hull.quad(Pp(x - 0.5, yT + 1.4, 0.05), Pp(x + 0.5, yT + 1.4, 0.05), Pp(x + 0.5, yT + 2.6, 0.05), Pp(x - 0.5, yT + 2.6, 0.05), 0xffd86a);
    statics.push(part(new THREE.BoxGeometry(2 * w, 0.3, 7), 0x8a5a32, [0, 0, 0]).applyMatrix4(new THREE.Matrix4().makeBasis(st.r, V(0, 1, 0), back).setPosition(Pp(0, yT + H, -3))));
    // lanterns either side of the doorway
    for (const x of [-door - 0.6, door + 0.6]) statics.push(part(new THREE.SphereGeometry(0.35, 8, 6), 0xffe9a0).translate(...Pp(x, dTop - 0.6, 0.3).toArray()));
  }
  // bow opening frame and bowsprit
  {
    const b = rings[rings.length - 1];
    const tip = b.p.clone().addScaledVector(b.tg, 2).setY(b.yTop + 0.3);
    const end = tip.clone().addScaledVector(b.tg, 12); end.y += 4;
    const d = end.clone().sub(tip);
    const g = new THREE.CylinderGeometry(0.18, 0.32, d.length(), 6);
    g.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize())));
    g.translate((tip.x + end.x) / 2, (tip.y + end.y) / 2, (tip.z + end.z) / 2);
    statics.push(colored(g.toNonIndexed ? g.toNonIndexed() : g, 0x6b4423));
  }
  group.add(new THREE.Mesh(hull.geo(), MAT.tree));
  // masts, sails and flags
  const sailTex = canvasTex(256, 256, (x, w, h) => {
    x.fillStyle = '#f2e6c8'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#c0392b'; for (let k = 0; k < 4; k++) x.fillRect(0, k * 64 + 40, w, 14);
    skullIcon(x, w / 2, h / 2 - 20, 34, '#222');
  });
  const flagTex = canvasTex(128, 80, (x, w, h) => { x.fillStyle = '#111'; x.fillRect(0, 0, w, h); skullIcon(x, w / 2, h / 2 - 8, 14, '#fff'); });
  const sailMat = new THREE.MeshLambertMaterial({ map: sailTex, side: THREE.DoubleSide });
  const flagMat = new THREE.MeshLambertMaterial({ map: flagTex, side: THREE.DoubleSide });
  const flags = [];
  for (const [t, H] of [[-0.45, 20], [0.05, 25], [0.55, 18]]) {
    const ring = rings[Math.round((t + 1) / 2 * (rings.length - 1))];
    const base = ring.p.clone().setY(ring.yTop);
    statics.push(part(new THREE.CylinderGeometry(0.3, 0.42, H, 8), 0x6b4423, [base.x, base.y + H / 2, base.z]));
    const fwd = ring.tg.clone().setY(0).normalize();
    const rot = Math.atan2(fwd.x, fwd.z);
    for (const [hy, sw, sh] of [[0.45, 10, 6], [0.78, 7.5, 4.6]]) {
      const yy = base.y + H * hy;
      const yard = new THREE.CylinderGeometry(0.14, 0.14, sw + 1, 6); yard.rotateZ(Math.PI / 2); yard.rotateY(rot); yard.translate(base.x, yy + sh / 2, base.z);
      statics.push(colored(yard.toNonIndexed(), 0x5a3a22));
      const sg = new THREE.PlaneGeometry(sw, sh, 6, 3);
      const sp = sg.attributes.position;
      for (let i = 0; i < sp.count; i++) { const x = sp.getX(i) / (sw / 2); sp.setZ(i, (1 - x * x) * 0.9); }
      sg.computeVertexNormals();
      const s = new THREE.Mesh(sg, sailMat);
      s.position.set(base.x, yy, base.z); s.rotation.y = rot; group.add(s);
    }
    statics.push(part(new THREE.CylinderGeometry(1.1, 0.9, 1, 8, 1, true), 0x5a3a22, [base.x, base.y + H * 0.88, base.z]));
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.9, 6, 1), flagMat);
    flag.position.set(base.x, base.y + H + 0.6, base.z); flag.rotation.y = rot + Math.PI / 2;
    flag.geometry.translate(1.5, 0, 0);
    group.add(flag); flags.push(flag);
  }
  // cannons poking out of both sides
  for (let k = 0; k < 4; k++) {
    const ring = rings[3 + k * Math.floor((rings.length - 6) / 4)];
    for (const side of [-1, 1]) {
      const p0 = ring.p.clone().addScaledVector(ring.r, side * 6.1).setY(ring.p.y + 2.6);
      const g = new THREE.CylinderGeometry(0.28, 0.36, 1.8, 8); g.rotateZ(Math.PI / 2);
      g.rotateY(Math.atan2(ring.r.x, ring.r.z) - Math.PI / 2);
      g.translate(p0.x, p0.y, p0.z);
      statics.push(colored(g.toNonIndexed(), 0x2a2a2a));
    }
  }
  const shipDeck = rings.map((r) => r.p.clone().setY(r.yTop));

  // ---- shipwrecks in the shallows
  for (const [x, z, ry, tilt] of [[256, 64, 0.7, 0.35], [262, 4, 2.2, -0.4], [-262, 150, 1.2, 0.3], [150, 230, 0.2, -0.3]]) {
    const g = [part(new THREE.BoxGeometry(6, 3.4, 18), 0x5a3a22, [0, 0, 0], [0, 0, 0], [1, 1, 1], 0.12),
      part(new THREE.ConeGeometry(3.2, 5, 4), 0x5a3a22, [0, 0, 11], [Math.PI / 2, Math.PI / 4, 0], [1, 1, 0.7]),
      part(new THREE.CylinderGeometry(0.3, 0.35, 11, 6), 0x4a3020, [0, 5.5, 1], [0.25, 0, 0.1]),
      part(new THREE.BoxGeometry(5, 3.5, 0.12), 0xd8ccb0, [0, 7, 1.4], [0.2, 0, 0.3])];
    const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0.1, ry, tilt)).setPosition(x, SEA2 - 0.4, z);
    for (const q of g) { q.applyMatrix4(m); statics.push(q); }
  }

  // ---- Skull Mountain: a giant skull whose mouth is the tunnel
  const eyes = [];
  {
    let best = null;
    for (const [a] of track.ranges) {
      const p = V(track.pos[a * 3], track.pos[a * 3 + 1], track.pos[a * 3 + 2]);
      const d = Math.hypot(p.x - SKULL.x, p.z - SKULL.z);
      if (!best || d < best.d) best = { a, d };
    }
    if (best) {
      track.frame(best.a * track.ds, f);
      const out = f.t.clone().setY(0).normalize().negate(); // facing the train
      const r = V(-out.z, 0, out.x);
      const base = f.p.clone().addScaledVector(out, 2.5);
      const P = (x, y, z) => base.clone().addScaledVector(r, x).addScaledVector(out, z).add(V(0, y, 0));
      const bone = 0xe8e0c8, dark = 0x1a1410;
      const g = [];
      g.push(part(new THREE.SphereGeometry(13, 16, 12), bone, P(0, 19, -9).toArray(), [0, 0, 0], [1.05, 0.95, 0.85], 0.04));
      g.push(part(new THREE.SphereGeometry(5.5, 12, 8), bone, P(-7.5, 7, -3).toArray(), [0, 0, 0], [1, 1.1, 0.9], 0.04));
      g.push(part(new THREE.SphereGeometry(5.5, 12, 8), bone, P(7.5, 7, -3).toArray(), [0, 0, 0], [1, 1.1, 0.9], 0.04));
      for (const sx of [-5, 5]) g.push(part(new THREE.SphereGeometry(3.4, 12, 8), dark, P(sx, 17, 1.6).toArray(), [0, 0, 0], [1, 1.1, 0.5]));
      g.push(part(new THREE.ConeGeometry(1.8, 3.2, 3), dark, P(0, 12.2, 2.4).toArray(), [Math.PI, 0, 0], [1, 1, 0.4]));
      for (let k = -3; k <= 3; k++) {
        g.push(part(new THREE.BoxGeometry(1.25, 1.8, 1.0), bone, P(k * 1.4, f.p.y - base.y + 5.6, 1.2).toArray(), [0, 0, 0], [1, 1, 1], 0.05));
        g.push(part(new THREE.BoxGeometry(1.25, 1.4, 1.0), bone, P(k * 1.4, f.p.y - base.y - 0.1, 1.2).toArray()));
      }
      g.push(part(new THREE.BoxGeometry(11, 1.2, 1.4), bone, P(0, f.p.y - base.y + 6.8, 0.8).toArray()));
      for (const q of g) statics.push(q);
      for (const sx of [-5, 5]) {
        const e = new THREE.Mesh(new THREE.SphereGeometry(1.1, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff3a1a, toneMapped: false }));
        e.position.copy(P(sx, 17, 2.6)); group.add(e); eyes.push(e);
      }
    }
  }

  // ---- beach huts, a pirate flag at the main station, treasure chests on the sand
  for (let k = 0; k < 6; k++) {
    const x = -90 + k * 34 + R(-6, 6), z = 214 + R(-4, 6);
    const n = track.nearest(x, z); if (n && n.d < 9) continue;
    const y = track.surfaceAt(x, z); if (y < SEA2 + 0.6) continue;
    const g = [];
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.push(part(new THREE.CylinderGeometry(0.12, 0.14, 2.6, 5), 0x7a5a3a, [a * 1.4, 1.3, b * 1.4]));
    g.push(part(new THREE.ConeGeometry(2.8, 1.8, 6), 0xd9b968, [0, 3.3, 0], [0, 0.5, 0], [1, 1, 1], 0.1));
    at(g, x, z, rand() * 3);
  }
  {
    track.frame(track.sOf(0, 195), f);
    const b = f.p.clone().addScaledVector(f.r, -4.5);
    statics.push(part(new THREE.CylinderGeometry(0.12, 0.15, 9, 6), 0x6b4423, [b.x, track.surfaceAt(b.x, b.z) + 4.5, b.z]));
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.9, 6, 1), flagMat);
    fl.geometry.translate(1.5, 0, 0);
    fl.position.set(b.x, track.surfaceAt(b.x, b.z) + 8, b.z); group.add(fl); flags.push(fl);
  }

  const mesh = new THREE.Mesh(merge(statics), MAT.v);
  mesh.matrixAutoUpdate = false; mesh.castShadow = QUALITY.shadows; mesh.receiveShadow = QUALITY.shadows;
  group.add(mesh);

  // ---- weather: rain and lightning for the kraken storm
  const RAIN = 700;
  const rainG = new THREE.BoxGeometry(0.03, 1.4, 0.03);
  const rain = new THREE.InstancedMesh(rainG, new THREE.MeshBasicMaterial({ color: 0xcfe0ff, transparent: true, opacity: 0.55 }), RAIN);
  rain.frustumCulled = false; rain.visible = false; group.add(rain);
  const drops = Array.from({ length: RAIN }, () => V(R(-40, 40), R(0, 30), R(-40, 40)));
  const bolt = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }));
  bolt.visible = false; group.add(bolt);
  let boltT = 0, nextBolt = 3;
  const m4 = new THREE.Matrix4();
  // underwater light rays and bubbles
  const bubbleG = new THREE.SphereGeometry(0.08, 6, 4);
  const bubbles = new THREE.InstancedMesh(bubbleG, new THREE.MeshBasicMaterial({ color: 0xe8fbff, transparent: true, opacity: 0.6 }), 160);
  bubbles.frustumCulled = false; bubbles.visible = false; group.add(bubbles);
  const bub = Array.from({ length: 160 }, () => V(R(-20, 20), R(-14, 0), R(-20, 20)));

  return {
    group, tubeIdx, shipDeck, treasureSpots, eyes,
    tex: null,
    waves(t) {
      const a = seaG.attributes.position.array;
      const amp = 1 + this.storm * 2.2;
      for (let i = 0; i < a.length; i += 3) a[i + 2] = (Math.sin(seaBase[i] * 0.05 + t * 1.3) * 0.32 + Math.cos(seaBase[i + 1] * 0.07 + t) * 0.28) * amp;
      seaG.attributes.position.needsUpdate = true;
      seaG.computeVertexNormals();
      foam.material.opacity = 0.55 + Math.sin(t * 1.6) * 0.2;
    },
    storm: 0,
    update(t, dt, cam, env) {
      for (const k of kelp) k.rotation.z = Math.sin(t * 0.8 + k.userData.ph) * 0.12;
      for (const fl of flags) fl.rotation.x = Math.sin(t * 3 + fl.position.x) * 0.15;
      for (const e of eyes) e.material.color.setRGB(1, 0.15 + Math.sin(t * 7 + e.position.x) * 0.1 + 0.1, 0.05);
      // weather blend: storm in the kraken sea, underwater inside the tunnel
      const storm = 1 - smoothstep(-255, -190, cam.x);
      this.storm = clamp(storm, 0, 1);
      const under = cam.y < SEA2 - 0.4 ? 1 : 0;
      const fog = env.fog;
      if (under) {
        fog.color.setHex(0x1e7a9a); fog.near = 4; fog.far = 75;
        env.sky.visible = false; env.mountains.visible = false; env.clouds.visible = false;
        env.scene.background = fog.color;
        env.hemi.intensity = 1.5; env.sun.intensity = 1.6;
      } else {
        env.sky.visible = true; env.mountains.visible = true; env.clouds.visible = true;
        env.scene.background = null;
        const s = this.storm;
        fog.color.setHex(0xcfe6f2).lerp(new THREE.Color(0x4a5562), s);
        fog.near = lerp(env.near, 30, s); fog.far = lerp(env.far, 230, s);
        env.hemi.intensity = lerp(1.75, 0.8, s); env.sun.intensity = lerp(2.9, 0.6, s);
        env.sky.material.color.setScalar(lerp(1, 0.35, s));
        seaMat.color.setHex(0x2a9fd0).lerp(new THREE.Color(0x24506a), s);
      }
      // rain
      rain.visible = this.storm > 0.2 && !under;
      if (rain.visible) {
        for (let i = 0; i < RAIN; i++) {
          const d = drops[i];
          d.y -= dt * 28; if (d.y < -4) { d.y = 30; d.x = R(-40, 40); d.z = R(-40, 40); }
          m4.makeTranslation(cam.x + d.x, cam.y + d.y, cam.z + d.z);
          rain.setMatrixAt(i, m4);
        }
        rain.instanceMatrix.needsUpdate = true;
      }
      // lightning
      let thunder = false;
      boltT -= dt;
      if (bolt.visible && boltT < 0) bolt.visible = false;
      if (this.storm > 0.6 && !under) {
        nextBolt -= dt;
        if (nextBolt < 0) {
          nextBolt = R(3, 7); boltT = 0.18; thunder = true;
          const a = R(0, 6.28), dist = R(90, 200);
          const x0 = cam.x + Math.cos(a) * dist, z0 = cam.z + Math.sin(a) * dist;
          const v = []; let px = x0, py = 120, pz = z0;
          for (let k = 0; k < 10; k++) {
            const nx = px + R(-6, 6), ny = py - 12.5, nz = pz + R(-6, 6);
            const w = 0.5;
            v.push(px - w, py, pz, nx - w, ny, nz, px + w, py, pz, px + w, py, pz, nx - w, ny, nz, nx + w, ny, nz);
            px = nx; py = ny; pz = nz;
          }
          bolt.geometry.dispose();
          bolt.geometry = new THREE.BufferGeometry(); bolt.geometry.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
          bolt.visible = true;
        }
        if (boltT > 0) { env.hemi.intensity = 3; env.sky.material.color.setScalar(0.9); }
      }
      // bubbles in the tunnel
      bubbles.visible = !!under;
      if (under) {
        for (let i = 0; i < 160; i++) {
          const b = bub[i]; b.y += dt * R(0.8, 1.6);
          if (b.y > 0) { b.y = R(-14, -8); b.x = R(-20, 20); b.z = R(-20, 20); }
          m4.makeTranslation(cam.x + b.x, Math.min(cam.y + b.y + 6, SEA2 - 0.2), cam.z + b.z);
          bubbles.setMatrixAt(i, m4);
        }
        bubbles.instanceMatrix.needsUpdate = true;
      }
      return { thunder, under: !!under, storm: this.storm };
    },
  };
}

// ------------------------------------------------------------------ procedural sea creatures
const eyeW = new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x333333 });
const eyeB = new THREE.MeshBasicMaterial({ color: 0x111111 });
function googly(r) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), eyeW));
  const p = new THREE.Mesh(new THREE.SphereGeometry(r * 0.5, 10, 8), eyeB); p.position.z = r * 0.7; p.scale.z = 0.5; g.add(p);
  return g;
}
// a swimmer built from parts; swims along a circular path, tail wagging
class Swimmer {
  constructor(scene, kind, path) {
    this.g = new THREE.Group(); this.path = path; this.kind = kind; this.ph = rand() * 6;
    const body = new THREE.Group(); this.g.add(body); this.body = body;
    let tail;
    if (kind === 'shark') {
      body.add(new THREE.Mesh(merge([
        part(new THREE.SphereGeometry(1, 14, 10), 0x6f8ea6, [0, 0, 0], [0, 0, 0], [0.8, 0.75, 2.6]),
        part(new THREE.SphereGeometry(0.98, 14, 10), 0xe8eef2, [0, -0.18, 0.05], [0, 0, 0], [0.7, 0.55, 2.4]),
        part(new THREE.ConeGeometry(0.5, 1.6, 4), 0x5f7e96, [0, 1.1, -0.2], [-0.35, 0, 0], [0.3, 1, 1]),
        part(new THREE.ConeGeometry(0.45, 1.5, 4), 0x5f7e96, [1, -0.4, 0.4], [0, 0, -2.0], [0.25, 1, 1]),
        part(new THREE.ConeGeometry(0.45, 1.5, 4), 0x5f7e96, [-1, -0.4, 0.4], [0, 0, 2.0], [0.25, 1, 1]),
        part(new THREE.BoxGeometry(0.9, 0.05, 0.12), 0x2a2a2a, [0, -0.35, 2.1]),
      ]), MAT.v));
      for (const sx of [-0.45, 0.45]) { const e = googly(0.2); e.position.set(sx, 0.25, 1.85); e.rotation.y = sx * 0.9; body.add(e); }
      tail = new THREE.Mesh(merge([part(new THREE.ConeGeometry(0.55, 1.6, 4), 0x6f8ea6, [0, 0.6, -0.4], [-0.6, 0, 0], [0.25, 1, 1]), part(new THREE.ConeGeometry(0.45, 1.2, 4), 0x6f8ea6, [0, -0.45, -0.3], [-2.4, 0, 0], [0.25, 1, 1])]), MAT.v);
      tail.position.set(0, 0, -2.4); body.add(tail); this.g.scale.setScalar(1.3);
    } else if (kind === 'whale') {
      body.add(new THREE.Mesh(merge([
        part(new THREE.SphereGeometry(1, 16, 12), 0x3f6fae, [0, 0, 0], [0, 0, 0], [2.2, 1.8, 5.5]),
        part(new THREE.SphereGeometry(0.98, 16, 12), 0xdfe8f0, [0, -0.6, 0.6], [0, 0, 0], [1.9, 1.2, 4.6]),
        part(new THREE.ConeGeometry(0.8, 2.6, 4), 0x3f6fae, [2.3, -0.6, 1.4], [0.4, 0, -1.9], [0.3, 1, 1]),
        part(new THREE.ConeGeometry(0.8, 2.6, 4), 0x3f6fae, [-2.3, -0.6, 1.4], [0.4, 0, 1.9], [0.3, 1, 1]),
        part(new THREE.TorusGeometry(0.9, 0.08, 4, 10, Math.PI), 0x1a2a44, [0, -0.5, 4.6], [0.3, 0, Math.PI]),
      ]), MAT.v));
      for (const sx of [-1.75, 1.75]) { const e = googly(0.42); e.position.set(sx, 0.2, 3.6); e.rotation.y = sx * 0.5; body.add(e); }
      tail = new THREE.Mesh(merge([part(new THREE.BoxGeometry(5, 0.2, 1.6), 0x3f6fae, [0, 0, -0.8], [0, 0, 0], [1, 1, 1])]), MAT.v);
      tail.position.set(0, 0, -5.4); body.add(tail); this.g.scale.setScalar(1.6);
    } else if (kind === 'turtle') {
      body.add(new THREE.Mesh(merge([
        part(new THREE.SphereGeometry(1, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0x5a9a3a, [0, 0, 0], [0, 0, 0], [1.1, 0.55, 1.3], 0.08),
        part(new THREE.CylinderGeometry(1.1, 1.1, 0.12, 12), 0xd8c88a, [0, 0, 0], [0, 0, 0], [1, 1, 1.18]),
        part(new THREE.SphereGeometry(0.42, 10, 8), 0x8ac25a, [0, 0.1, 1.55]),
      ]), MAT.v));
      for (const sx of [-0.18, 0.18]) { const e = googly(0.12); e.position.set(sx, 0.32, 1.8); body.add(e); }
      this.flips = [];
      for (const [x, z] of [[-1, 0.6], [1, 0.6], [-0.8, -0.8], [0.8, -0.8]]) {
        const fl = new THREE.Mesh(part(new THREE.BoxGeometry(0.9, 0.1, 0.4), 0x7ab24a, [x * 0.45, 0, 0]), MAT.v);
        fl.position.set(x * 0.9, 0, z); body.add(fl); this.flips.push(fl);
      }
    } else if (kind === 'dolphin') {
      body.add(new THREE.Mesh(merge([
        part(new THREE.SphereGeometry(1, 12, 10), 0x7a9ab8, [0, 0, 0], [0, 0, 0], [0.55, 0.55, 1.8]),
        part(new THREE.ConeGeometry(0.18, 0.7, 6), 0x7a9ab8, [0, -0.05, 2.0], [Math.PI / 2, 0, 0]),
        part(new THREE.ConeGeometry(0.3, 0.8, 4), 0x6a8aa8, [0, 0.7, -0.1], [-0.4, 0, 0], [0.25, 1, 1]),
        part(new THREE.BoxGeometry(1.4, 0.08, 0.5), 0x6a8aa8, [0, 0, -1.9]),
      ]), MAT.v));
      for (const sx of [-0.3, 0.3]) { const e = googly(0.12); e.position.set(sx, 0.2, 1.3); e.rotation.y = sx; body.add(e); }
      this.g.scale.setScalar(1.3);
    }
    this.tail = tail;
    scene.add(this.g);
    this.prev = V(); this.tmp = V();
  }
  update(t, dt) {
    const p = this.path, a = p.ph + t * p.w;
    let x = p.x + Math.cos(a) * p.r, z = p.z + Math.sin(a) * p.r * (p.flat || 1), y = p.y + Math.sin(t * 0.5 + this.ph) * (p.bob || 1);
    if (this.kind === 'dolphin') { // leaps out of the water
      const k = ((t * 0.35 + this.ph) % 1);
      y = SEA2 - 1.5 + Math.max(0, Math.sin(k * Math.PI * 2)) * 4.5 - (Math.sin(k * Math.PI * 2) < 0 ? 0.5 : 0);
    }
    this.g.position.set(x, y, z);
    const vel = this.tmp.set(x, y, z).sub(this.prev);
    if (vel.lengthSq() > 1e-6) { this.g.rotation.y = Math.atan2(vel.x, vel.z); this.g.rotation.x = -Math.atan2(vel.y, Math.hypot(vel.x, vel.z)) * 0.8; }
    this.prev.set(x, y, z);
    const sw = Math.sin(t * (this.kind === 'whale' ? 1.2 : 5) + this.ph);
    if (this.tail) { if (this.kind === 'whale') this.tail.rotation.x = sw * 0.3; else this.tail.rotation.y = sw * 0.5; }
    this.body.rotation.y = sw * (this.kind === 'whale' ? 0.02 : 0.08);
    if (this.flips) this.flips.forEach((fl, i) => { fl.rotation.z = Math.sin(t * 3 + i * 1.6) * 0.5; });
  }
}

// the kraken: a big head with googly eyes and waving tentacles
class Kraken {
  constructor(scene) {
    this.g = new THREE.Group(); this.g.position.set(KRAKEN.x, SEA2 - 3, KRAKEN.z); scene.add(this.g);
    const C = 0xa83a6a, C2 = 0xe0739a;
    this.head = new THREE.Group(); this.g.add(this.head);
    this.head.add(new THREE.Mesh(merge([
      part(new THREE.SphereGeometry(8, 18, 14), C, [0, 7, 0], [0, 0, 0], [1, 1.35, 1], 0.05),
      part(new THREE.SphereGeometry(4, 12, 8), C2, [0, 2, 5.5], [0, 0, 0], [1.4, 0.8, 0.8]),
      part(new THREE.BoxGeometry(3.2, 0.7, 0.6), 0x5a1a3a, [-3, 10.6, 6.6], [0, 0, 0.35]),
      part(new THREE.BoxGeometry(3.2, 0.7, 0.6), 0x5a1a3a, [3, 10.6, 6.6], [0, 0, -0.35]),
    ]), MAT.v));
    this.eyes = [];
    for (const sx of [-3, 3]) { const e = googly(2.1); e.position.set(sx, 8.4, 6.6); this.head.add(e); this.eyes.push(e); }
    this.tent = [];
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      const root = new THREE.Group(); root.position.set(Math.cos(a) * 7, 0, Math.sin(a) * 7); root.rotation.y = -a + Math.PI / 2;
      this.g.add(root);
      let parent = root; const segs = [];
      for (let s = 0; s < 12; s++) {
        const r0 = 1.6 * (1 - s / 13) + 0.2, len = 3.2;
        const seg = new THREE.Group(); seg.position.y = s === 0 ? 0 : len;
        const m = new THREE.Mesh(merge([part(new THREE.CylinderGeometry(r0 * 0.85, r0, len, 7), C, [0, len / 2, 0]), part(new THREE.SphereGeometry(r0 * 0.35, 6, 4), C2, [0, len / 2, r0 * 0.85])]), MAT.v);
        seg.add(m); parent.add(seg); segs.push(seg); parent = seg;
      }
      this.tent.push({ root, segs, ph: k * 0.9, reach: k % 2 });
    }
    this.rise = 0;
  }
  update(t, dt, cam, near) {
    this.rise = lerp(this.rise, near ? 1 : 0.35, Math.min(1, dt * 0.8));
    this.g.position.y = SEA2 - 12 + this.rise * 9;
    for (const T of this.tent) {
      T.root.rotation.x = 0.5 + (T.reach ? 0.35 : 0) * this.rise;
      T.segs.forEach((s, i) => { s.rotation.x = Math.sin(t * 1.4 + T.ph - i * 0.45) * 0.22 + (T.reach ? 0.03 : 0.06); s.rotation.z = Math.cos(t * 0.9 + T.ph - i * 0.3) * 0.08; });
    }
    const d = V().copy(cam).sub(this.g.position);
    this.head.rotation.y = Math.atan2(d.x, d.z) * 0.6;
    for (const e of this.eyes) e.lookAt(cam);
  }
}

// ------------------------------------------------------------------ zoo for Pirate Cove
export class PirateZoo {
  constructor(scene, track, world) {
    this.track = track; this.list = []; this.hints = [];
    const f = F();
    const nearS = (x, z) => track.sOf(x, z);
    const sideOf = (s, x, z) => { track.frame(s, f); return (x - f.p.x) * f.r.x + (z - f.p.z) * f.r.z > 0 ? 'right' : 'left'; };
    const hint = (x, z, text, lead = 40, key) => this.hints.push({ s: nearS(x, z) - lead, text, key });
    const look = (x, z, tx, tz, what, lead = 40) => { const s = nearS(x, z); this.hints.push({ s: s - lead, text: `Look ${sideOf(s, tx, tz)}! ${what}` }); };
    const add = (a) => { if (a && a.ok !== false) this.list.push(a); return a; };

    // pirates on the deck of the ship, waving
    const deck = world.shipDeck;
    for (const [k, clip] of [[0.15, 'Wave'], [0.35, 'Sword'], [0.6, 'Wave'], [0.82, 'Idle']]) {
      const p = deck[Math.floor(k * (deck.length - 1))];
      const c = add(new Critter(scene, 'pirate'));
      if (c.ok) { c.g.position.copy(p).add(V(R(-2, 2), 0, R(-1, 1))); c.g.rotation.y = R(0, 6); c.play(clip); c.alwaysOn = false; c.update = function (t, dt, cam) { this.face(cam.x - this.g.position.x, cam.z - this.g.position.z, dt, 1); this.tick(dt); }; }
    }
    look(204, 72, SHIP.x, SHIP.z, 'A pirate ship!', 20);
    hint(222, 8, 'Through the pirate ship!', 15);
    // pirates at the stations
    for (const [x, z] of [[0, 195], [204, -95], [378, -105], [-196, -17]]) {
      track.frame(nearS(x, z), f);
      const p = f.p.clone().addScaledVector(f.r, -4.2);
      const c = add(new Critter(scene, 'pirate'));
      if (c.ok) { c.g.position.set(p.x, track.surfaceAt(p.x, p.z) + 0.05, p.z); c.play('Wave'); c.update = function (t, dt, cam) { this.face(cam.x - this.g.position.x, cam.z - this.g.position.z, dt, 2); this.tick(dt); }; }
    }
    // parrots dancing on the ship rail and in the palms
    for (let k = 0; k < 5; k++) {
      const p = deck[Math.floor((0.1 + k * 0.18) * (deck.length - 1))];
      const c = add(new Critter(scene, 'blob_bird', pick(['parrotRed', 'parrotGreen', 'parrotBlue'])));
      if (c.ok) { c.g.position.copy(p).add(V(R(-4, 4), 0.2, 0)); c.play('Dance'); c.update = function (t, dt) { this.tick(dt); }; }
    }
    // sea creatures round the glass tunnel
    const tube = world.tubeIdx;
    const tp = (k) => { const i = tube[Math.floor(k * (tube.length - 1))] || 0; return V(track.pos[i * 3], track.pos[i * 3 + 1], track.pos[i * 3 + 2]); };
    if (tube.length) {
      const s0 = tp(0.05), s1 = tp(0.3), s2 = tp(0.55), s3 = tp(0.8);
      this.sharks = [];
      for (const [c, r, w, y] of [[s1, 12, 0.35, 2], [s1, 16, -0.28, -2], [s2, 10, 0.4, 3], [s2, 18, -0.22, -1], [s3, 13, 0.32, 1], [s0, 14, -0.3, 0]]) add(new Swimmer(scene, 'shark', { x: c.x, z: c.z, y: c.y + y, r, w, ph: rand() * 6 }));
      add(new Swimmer(scene, 'whale', { x: s2.x, z: s2.z, y: s2.y - 2, r: 32, w: 0.07, ph: 1, bob: 1.5 }));
      for (let k = 0; k < 4; k++) { const c = tp(0.2 + k * 0.2); add(new Swimmer(scene, 'turtle', { x: c.x, z: c.z, y: c.y + R(-2, 3), r: R(7, 11), w: R(0.15, 0.3) * (k % 2 ? 1 : -1), ph: k })); }
      for (let k = 0; k < 9; k++) {
        const c = tp(0.08 + k * 0.1);
        const j = add(new Flyer(scene, k % 2 ? 'jellyPink' : 'jellyBlue', { x: c.x + R(-6, 6), z: c.z + R(-6, 6), y: c.y + R(-1, 4), r: R(1, 3), w: R(0.2, 0.5), ph: k }, 1, 'jelly_flyer'));
        j.alwaysOn = false;
      }
      look(288, -128, s2.x - 30, s2.z, 'A whale!', 10);
      hint(270, -142, 'Diving under the sea!', 35, 'drop');
      hint(300, -76, 'Sharks! They love the glass tunnel!', 10);
      // fish schools: instanced little fish swirling
      this.school = new FishSchools(scene, [tp(0.15), tp(0.45), tp(0.7), tp(0.92)]);
      // treasure chests on the seabed
      for (const p of world.treasureSpots) { const c = add(new Critter(scene, 'chest')); if (c.ok) { c.g.position.copy(p); c.g.rotation.y = R(0, 6); c.update = () => {}; } }
    }
    // dolphins in the bays and gulls overhead
    for (const [x, z, r] of [[260, 120, 20], [140, 240, 25], [-280, 220, 22], [-40, 250, 18]]) for (let k = 0; k < 2; k++) add(new Swimmer(scene, 'dolphin', { x, z, y: SEA2 - 1, r, w: 0.25 * (k ? -1 : 1), ph: k * 3 }));
    look(192, 96, 260, 120, 'Dolphins!', 30);
    // ghosts round Skull Mountain
    for (let k = 0; k < 5; k++) add(new Flyer(scene, 'ghost', { x: SKULL.x, z: SKULL.z, y: 40 + k * 6, r: 26 + k * 7, w: 0.3 * (k % 2 ? 1 : -1), ph: k }, 1, 'ghost_skull'));
    hint(-25, -142, 'Into Skull Mountain... if you dare!', 40);
    // crabs on the beaches
    for (let k = 0; k < 10; k++) {
      const a = R(0.6, 2.6), rr = MAIN.r * R(0.9, 0.98);
      const x = MAIN.x + Math.cos(a) * rr, z = MAIN.z + Math.sin(a) * rr;
      const y = track.surfaceAt(x, z); if (y < SEA2 + 0.5) continue;
      const n = track.nearest(x, z); if (n && n.d < 3) continue;
      add(new Crab(scene, track, x, z));
    }
    // the kraken
    this.kraken = new Kraken(scene);
    hint(-300, 50, 'The KRAKEN is awake! Hold on!', 20, 'kraken');
    look(-252, 62, KRAKEN.x, KRAKEN.z, 'Something is in the water...', 40);
    this.birds = new Birds(scene, 60);
    this.birds.circleFlock(SHIP.x, 30, SHIP.z, 26, 10);
    this.birds.circleFlock(0, 26, 200, 30, 10);
    this.birds.circleFlock(ISLET.x, 24, ISLET.z, 24, 8);
    this.birds.circleFlock(SKULL.x, 80, SKULL.z, 30, 8);
    this.escorts = [];
  }
  update(t, dt, cam, train) {
    let roar = false;
    for (const a of this.list) {
      const d = a.g.position.distanceTo(cam);
      const far = !a.alwaysOn && d > 170;
      a.g.visible = !far;
      if (!far) a.update(t, dt, cam, train, this.track);
    }
    const kd = Math.hypot(cam.x - KRAKEN.x, cam.z - KRAKEN.z);
    const near = kd < 110;
    if (near && !this.krakenRoared) { this.krakenRoared = true; roar = true; }
    if (kd < 260) this.kraken.update(t, dt, cam, near);
    if (this.school) this.school.update(t, dt, cam);
    const chirp = this.birds.update(t, dt, cam);
    return { chirp, roar, foxRun: false, splash: false, fire: false };
  }
  reset() { this.krakenRoared = false; for (const a of this.list) if (a.reset) a.reset(); }
}

class FishSchools {
  constructor(scene, centers) {
    this.centers = centers; this.n = 36 * centers.length;
    const g = merge([part(new THREE.ConeGeometry(0.18, 0.7, 5), 0xffffff, [0, 0, 0], [Math.PI / 2, 0, 0]), part(new THREE.ConeGeometry(0.16, 0.3, 3), 0xffffff, [0, 0, -0.45], [-Math.PI / 2, 0, 0])]);
    this.mesh = new THREE.InstancedMesh(g, MAT.v, this.n); this.mesh.frustumCulled = false; scene.add(this.mesh);
    const cols = [0xffb02a, 0x3fd0ff, 0xffe04a, 0xff6fa0];
    const c = new THREE.Color();
    this.f = [];
    for (let i = 0; i < this.n; i++) { const k = Math.floor(i / 36); this.mesh.setColorAt(i, c.set(cols[k % 4])); this.f.push({ k, r: R(2, 6), ph: R(0, 6.28), y: R(-2, 3), sp: R(0.6, 1.0) }); }
    this.m4 = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.s = V(1, 1, 1); this.p = V(); this.e = new THREE.Euler();
  }
  update(t) {
    for (let i = 0; i < this.n; i++) {
      const fi = this.f[i], c = this.centers[fi.k];
      const a = fi.ph + t * fi.sp * (fi.k % 2 ? 1 : -1);
      this.p.set(c.x + 9 + Math.cos(a) * fi.r, c.y + fi.y + Math.sin(t + i) * 0.3, c.z + Math.sin(a) * fi.r);
      this.q.setFromEuler(this.e.set(0, a + (fi.k % 2 ? Math.PI : 0), 0));
      this.mesh.setMatrixAt(i, this.m4.compose(this.p, this.q, this.s));
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

// ------------------------------------------------------------------ island definition
export const PIRATE = {
  id: 2,
  name: 'Pirate Cove',
  cfg: PIRATE_CFG,
  bounds: BOUNDS2,
  station: [0, 195],
  levelNames: ['Beach Hills', 'Shipwreck Bay', 'The Big Dive', 'Under the Sea', 'High Trestle', 'Skull Mountain', 'Kraken Bay', 'Storm Home'],
  loadingText: 'Sailing to Pirate Cove...',
  terrain: { bounds: BOUNDS2, color: color2 },
  veg: { bounds: BOUNDS2, zoneMix: zoneMix2, isWet: isWet2, exclude: exclude2, trees: 7000, coverSkip: (x, z, y) => y < SEA2 + 0.5 },
  sky: { skyCenter: { x: 40, z: -10 } },
  tunnelDecor: (p) => (Math.hypot(p.x - SKULL.x, p.z - SKULL.z) < 60 ? 'gold' : null),
  levels(at, L) {
    const s1 = at(204, -95), s2 = at(378, -105), s3 = at(-196, -17);
    return [
      { name: 'Shipwreck Bay', start: 0, end: s1, station: 'Harbour Station', side: -1, roof: 0x2f8fd0 },
      { name: 'Under the Sea', start: s1, end: s2, station: 'Coral Isle', side: 1, roof: 0xff6f7f },
      { name: 'Skull Mountain', start: s2, end: s3, station: 'Skull Cove', side: -1, roof: 0x4a4a4a },
      { name: "Kraken's Storm", start: s3, end: L, station: 'Pirate Cove', side: 1, roof: 0x8a3a1a },
    ];
  },
  slowZones(at) { return [[at(222, 8) - 5, at(216, -50), 6.5]]; },
  extraHints() { return []; },
  view(t, camera) {
    const a = Math.sin(t * 0.04) * 0.35;
    camera.position.set(196 + Math.sin(a) * 30, 17 + Math.sin(t * 0.11) * 1.5, 52 + Math.cos(a) * 6);
    camera.lookAt(212, 42, -40);
  },
};
