// Low-poly zombies, one look per type so each reads from a distance:
//   Walker   torn, blood-stained clothes, rotting skin, one arm reaching
//   Runner   lean, a ragged red or dark hoodie and track pants, red eyes
//   Brute    huge and muscular in a heavy sleeveless work vest, shoulder plates, knee pads, boots
//   Spitter  hospital gown with acid stains, a mutated split face, glowing green throat sacs and veins
//   Bloater  a swollen, stretched yellowish body covered in glowing pustules
//   Boss     armour-like chitin plates with glowing purple cracks, bone spikes, horns, four eyes
//   Hound    a rotting dog on four legs: mangy fur, bare ribs, a ridge of spine, red eyes (a rig of its own shape)
//   Alpha    a bigger, darker hound with a mane of bone spikes and yellow eyes; it leads a pack
//   Screamer  gaunt and pale in a torn grey dress, long stringy hair, a jaw that drops wide and a magenta-lit throat
//   Firefighter  a turnout coat and trousers with reflective bands, an air tank, and a helmet that can be shot off
// Geometry is built once per type and variant and shared by every zombie that uses it, so a crowd stays
// cheap (one material for all skin and cloth). The rig keeps the limb names of characters.js and adds
// elbows and knees for the animations in zombies.js.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const SKIN = [0x8c9a7c, 0x9c9a88, 0x7c8a6c, 0xa39b8a, 0x8a8f86];
const KIND_SKIN = { screamer: [0xb4b0a4, 0xa8a49c, 0xbab2a6], alpha: [0x2e2a28, 0x3a302a, 0x342c26], firefighter: [0x8c9a7c, 0x9c9a88], hound: [0x5e4e3e, 0x3e3630, 0x6e5e4a, 0x4a4440], howler: [0x5a666a, 0x525e64], climber: [0xa8aca4, 0x9aa09a], brute: [0x7a8070, 0x6e7466], spitter: [0x8fa07e, 0x86997a], bloater: [0xaaa676, 0x9ea070], boss: [0x6c6470, 0x625a68] };
const SHIRT = [0x8a7660, 0x6e7c8a, 0x8e4c40, 0xa8a088, 0x5e6e52, 0x6a6078];
const HOODIE = [0x8a2a24, 0x9a3424, 0x2e3440, 0x3a3a3c]; // runners: mostly red, so a sprinting one is easy to pick out
const PANTS = [0x56606e, 0x6a5a46, 0x707066, 0x4c5a6a];
const BRUISE = new THREE.Color(0x5e5868), ROT = new THREE.Color(0x4e5a3a), WOUND = new THREE.Color(0x46221f);
const BLOOD_HEX = 0x5c1414, BLOOD = new THREE.Color(BLOOD_HEX), ACID = new THREE.Color(0x7aa82a);
const BONE = 0xbcae8c, CAVITY = 0x2a1715, NAIL = 0x3a3428, HAIR = [0x2a2420, 0x3e362c, 0x5a5448];
const CHITIN = 0x3a3442, PLATE = 0x4a4a46, STRIPE = 0xd8d8d0;
export const VARIANTS = 12; // looks per type; walkers 8-9 wear hazmat suits, 10-11 army fatigues
export const SPINE_Y = 0.95; // hip height where the upper body bends
export const LEG = { hip: 0.93, thigh: 0.44, shin: 0.49 }; // rig units: the knee sits 0.44 below the hip
export const ARM = { upper: 0.3 };

const MAT = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
// a hit flashes the body for a moment (a material swap, so nothing is allocated per hit)
const FLASH = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, emissive: 0x420e0e });
const FLASH_HEAD = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, emissive: 0x9a9280 });
const EYE = [new THREE.MeshBasicMaterial({ color: 0xe6ee8a }), new THREE.MeshBasicMaterial({ color: 0xf2f4e4 }), new THREE.MeshBasicMaterial({ color: 0xff7a4a })];
// per-type glow (eyes, sores, sacs, cracks): runners red, spitters acid green, bloaters sickly yellow
const KIND_EYE = { screamer: new THREE.MeshBasicMaterial({ color: 0xff4ad8 }), alpha: new THREE.MeshBasicMaterial({ color: 0xffd23a }), hound: new THREE.MeshBasicMaterial({ color: 0xff5a1a }), howler: new THREE.MeshBasicMaterial({ color: 0xc8ff3a }), climber: new THREE.MeshBasicMaterial({ color: 0x4ae0ff }), runner: new THREE.MeshBasicMaterial({ color: 0xff3a2a }), spitter: new THREE.MeshBasicMaterial({ color: 0x9cff3a }), bloater: new THREE.MeshBasicMaterial({ color: 0xffe04a }), brute: new THREE.MeshBasicMaterial({ color: 0xff8a2a }), boss: new THREE.MeshBasicMaterial({ color: 0xd84aff }) };
export const ZMAT = {
  skin: MAT, flash: FLASH, flashHead: FLASH_HEAD, glow: KIND_EYE,
  fuse: new THREE.MeshBasicMaterial({ color: 0xfffbe0 }), // a bloater about to burst blinks with this
  spitHot: new THREE.MeshBasicMaterial({ color: 0xe4ff9a }), // a spitter's sacs just before it spits
};
export const BOSS_GLOW = [0xd84aff, 0xff4ac8, 0xff4a1a]; // the boss's glow by phase
export const HOWL_GLOW = [0xc8ff3a, 0xfff03a, 0xff6a1a]; // the Howler's: acid green, then yellow, then burning orange
export const KINDS = ['walker', 'runner', 'brute', 'spitter', 'bloater', 'boss', 'climber', 'howler', 'hound', 'alpha', 'firefighter', 'screamer'];
const COAT = [0x9a7a3a, 0x7a6a3e, 0x3a3a36], HELMET = [0x8a1c16, 0xc89a1c, 0x2a2a28], REFLECT = 0xd8d48a; // turnout gear, helmets, reflective bands // new kinds go last (a look's seed uses its index)

function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const n3 = (x, y, z, s) => Math.sin(x * 9.1 + s) * Math.sin(y * 7.3 + s * 1.7) * Math.sin(z * 8.3 + s * 0.6) + 0.5 * Math.sin(x * 23 + y * 19 + z * 17 + s);

// Settings > Blood: off paints the looks without blood: cloth stains turn to grime, skin wounds to rot and bruises,
// the bloody mouth and the open wound to shadow. Every face is painted both ways as a look is built (one random
// draw serves both, so the shapes and the rest of the look stay the same), and setZombieGore() swaps the colours of
// every built look in place: the zombies already out there change too, and nothing is built again.
let GORE = true;
const GRIME = new THREE.Color(0x3d372d), CLEAN_HEX = { [BLOOD_HEX]: 0x2c2724, 0x4a1616: 0x44473a }; // the bloody mouth, the open wound
export function setZombieGore(on) { on = on !== false; if (on === GORE) return; GORE = on; for (const G of Object.values(cache)) if (G.skinned) paint(G.skinned); }
export const zombieGore = () => GORE;
// a look's colours as Blood says: where the clean paint differs (gore.idx), the colours come from gore.blood or gore.clean
function paint(geo) {
  const U = geo.userData.gore; if (!U || U.on === GORE) return;
  const a = geo.attributes.color.array, src = GORE ? U.blood : U.clean;
  for (let j = 0; j < U.idx.length; j++) { const v = U.idx[j] * 3; a[v] = src[j * 3]; a[v + 1] = src[j * 3 + 1]; a[v + 2] = src[j * 3 + 2]; }
  geo.attributes.color.needsUpdate = true; U.on = GORE;
}

// a vertex's place to the mm as one number, for finding the vertices that share a place. It replaces a text key
// (x.toFixed(3) three times), which cost a fifth of every build, and groups exactly as that did: a negative rounds away
// from zero and keeps its sign even at 0 ("-0.000"), so every look comes out as before. Within 16 m of the origin.
// A product that lands on a half (1.0005 x 1000 is 1000.5, though 1.0005 is stored a hair under it) asks toFixed.
const mm = (x) => { const a = Math.abs(x) * 1000; let n = Math.round(a); if (a - Math.floor(a) === 0.5) n = Math.round(+Math.abs(x).toFixed(3) * 1000); return (x < 0 ? -n - 1 : n) + 16384; };
export const posKey = (x, y, z) => (mm(x) * 32768 + mm(y)) * 32768 + mm(z);
// jitter shared vertices (no cracks), then give each face its own colour from its centre: color(c, x, y, z, k, clean)
// with k a random number for the face, once with blood and once clean (the 'clean' attribute)
function shape(g, { jitter = 0, rand, color }) {
  const p = g.attributes.position;
  if (jitter) {
    const seen = new Map(), A = p.array;
    for (let i = 0; i < p.count; i++) {
      const k = posKey(A[i * 3], A[i * 3 + 1], A[i * 3 + 2]);
      let d = seen.get(k); if (!d) { d = [(rand() - 0.5) * jitter, (rand() - 0.5) * jitter, (rand() - 0.5) * jitter]; seen.set(k, d); }
      p.setXYZ(i, p.getX(i) + d[0], p.getY(i) + d[1], p.getZ(i) + d[2]);
    }
  }
  const out = g.index ? g.toNonIndexed() : g;
  const q = out.attributes.position, cols = new Float32Array(q.count * 3), clean = new Float32Array(q.count * 3), c = new THREE.Color();
  for (let i = 0; i < q.count; i += 3) {
    const cx = (q.getX(i) + q.getX(i + 1) + q.getX(i + 2)) / 3, cy = (q.getY(i) + q.getY(i + 1) + q.getY(i + 2)) / 3, cz = (q.getZ(i) + q.getZ(i + 1) + q.getZ(i + 2)) / 3, k = rand();
    color(c, cx, cy, cz, k, false);
    for (let j = 0; j < 3; j++) { cols[(i + j) * 3] = c.r; cols[(i + j) * 3 + 1] = c.g; cols[(i + j) * 3 + 2] = c.b; }
    color(c, cx, cy, cz, k, true);
    for (let j = 0; j < 3; j++) { clean[(i + j) * 3] = c.r; clean[(i + j) * 3 + 1] = c.g; clean[(i + j) * 3 + 2] = c.b; }
  }
  out.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  out.setAttribute('clean', new THREE.BufferAttribute(clean, 3));
  out.deleteAttribute('uv');
  out.computeVertexNormals();
  return out;
}
// unlit glow pieces: same attributes whatever the shape, so they merge
const lit = (g) => { const o = g.index ? g.toNonIndexed() : g; o.deleteAttribute('uv'); return o; };
const place = (g, x, y, z, rx = 0, ry = 0, rz = 0) => { g.rotateX(rx); g.rotateY(ry); g.rotateZ(rz); g.translate(x, y, z); return g; };
// a tapered limb hanging down from its pivot (top at y=0)
const limb = (rTop, rBot, len, segs = 6) => { const g = new THREE.CylinderGeometry(rTop, rBot, len, segs, 2); g.translate(0, -len / 2, 0); return g; };

function painters(r, v, kind) {
  const pal = KIND_SKIN[kind] || SKIN;
  const skin = new THREE.Color(pal[v % pal.length]).offsetHSL(0, 0, (r() - 0.5) * 0.06), seed = r() * 100;
  const gore = { screamer: 0.22, alpha: 0.25, firefighter: 0.28, hound: 0.3, howler: 0.16, climber: 0.24, walker: 0.36, runner: 0.3, brute: 0.26, spitter: 0.18, bloater: 0.2, boss: 0.12 }[kind] ?? 0.3;
  // (c, x, y, z, k, clean): k is the face's random number, clean paints it for Blood off
  const skinFn = (wounds) => (c, x, y, z, k, clean) => {
    const n = n3(x, y, z, seed);
    c.copy(skin);
    if (n > 0.45) c.lerp(BRUISE, 0.55); else if (n < -0.55) c.lerp(ROT, 0.5);
    if (wounds) { const w = n3(x * 2, y * 2, z * 2, seed + 9); if (w > 0.95) c.lerp(clean ? ROT : WOUND, 0.8); else if (w > 0.82) c.lerp(clean ? BRUISE : BLOOD, 0.45); }
    c.multiplyScalar(0.88 + k * 0.16);
  };
  // cloth: dirt, holes, and old blood soaked in from the chest down (grime with Blood off)
  const clothFn = (hex, blood = gore) => { const base = new THREE.Color(hex); return (c, x, y, z, k, clean) => {
    c.copy(base).multiplyScalar(0.78 + 0.25 * (0.5 + 0.5 * n3(x * 1.5, y * 1.5, z * 1.5, seed + 3)));
    if (n3(x * 3, y * 3, z * 3, seed + 5) > 0.95) c.multiplyScalar(0.6); // dirt and holes
    const b = n3(x * 2.4, y * 2.4, z * 2.4, seed + 11) + (y > 1.15 ? 0.25 : 0);
    if (b > 1.25 - blood) c.lerp(clean ? GRIME : BLOOD, clean ? 0.5 : 0.7);
    if (kind === 'spitter' && n3(x * 2, y * 2, z * 2, seed + 13) > 0.75) c.lerp(ACID, 0.55); // acid burns
    c.multiplyScalar(0.85 + 0.2 * Math.min(1, Math.max(0, y)) + k * 0.08); // dirtier near the ground
  }; };
  const flat = (hex) => { const b = new THREE.Color(hex), q = new THREE.Color(CLEAN_HEX[hex] ?? hex); return (c, x, y, z, k, clean) => { c.copy(clean ? q : b).multiplyScalar(0.9 + k * 0.2); }; };
  return { skinFn, clothFn, flat };
}

function buildVariant(v, kind = 'walker') {
  const r = rng(1000 + v * 7919 + KINDS.indexOf(kind) * 104729);
  const P = painters(r, v, kind);
  if (kind === 'hound' || kind === 'alpha') return buildHound(v, r, P, kind === 'alpha');
  const fire = kind === 'firefighter', scream = kind === 'screamer';
  const boss = kind === 'boss', brute = kind === 'brute', heavy = brute || boss, bloat = kind === 'bloater', spit = kind === 'spitter', run = kind === 'runner', climb = kind === 'climber', howl = kind === 'howler', lean = run || climb || howl || scream;
  let shirt = scream ? [0xa8a296, 0x8a8478, 0x6e6472][v % 3] : fire ? COAT[v % COAT.length] : run ? HOODIE[Math.floor(r() * HOODIE.length)] : spit ? 0x9aaea6 : brute ? [0x4a4232, 0x3e4434, 0x4e3a2c][v % 3] : SHIRT[Math.floor(r() * SHIRT.length)];
  let pants = scream ? [0x3a3438, 0x4a4440][v % 2] : fire ? COAT[v % COAT.length] : howl ? 0x24201c : climb ? [0x2e2a26, 0x3a332b][v % 2] : run ? [0x2a2c30, 0x34363e][v % 2] : spit ? 0x8a9e98 : PANTS[Math.floor(r() * PANTS.length)];
  if (kind === 'walker' && v >= 8) { const army = v >= 10; shirt = army ? [0x4e5634, 0x5a5a3e][v % 2] : [0xc8b43a, 0xd0c8b8][v % 2]; pants = army ? 0x434d2f : shirt; } // the clean-up crews and the soldiers sent in
  const ribs = climb || howl || (v % 2 === 0 && kind === 'walker'), bareArm = v % 3 === 0 ? 'L' : v % 3 === 1 ? 'R' : '', tornLeg = r() < 0.6 ? (r() < 0.5 ? 'L' : 'R') : '', bareFoot = r() < 0.5 ? 'L' : 'R';
  const J = { jitter: 0.012, rand: r };
  const skin = (g, wounds = true) => shape(g, { ...J, color: P.skinFn(wounds) });
  const cloth = (g, hex) => shape(g, { ...J, color: P.clothFn(hex) });
  const flat = (g, hex) => shape(g, { rand: r, color: P.flat(hex) });
  const bone = (g) => shape(g, { jitter: 0.005, rand: r, color: P.flat(BONE) });

  // torso: pelvis, ribcage, shoulders, neck. Brutes and bosses are bare-chested under their vest or plates,
  // bloaters burst out of their shirts
  const top = heavy || bloat || climb || howl ? null : shirt; // climbers: bare, pale and bony
  const wear = (g) => (top ? cloth(g, top) : skin(g));
  const chestR = heavy ? 0.29 : lean ? 0.165 : bloat ? 0.24 : 0.2, shoulderW = heavy ? 0.68 : lean ? 0.4 : bloat ? 0.5 : 0.46;
  const body = [
    cloth(place(new THREE.CylinderGeometry(heavy ? 0.19 : 0.15, heavy ? 0.2 : 0.16, 0.2, 7, 1), 0, 1.0, 0), pants),
    wear(place(new THREE.CylinderGeometry(chestR, heavy ? 0.2 : 0.15, 0.44, 7, 2).scale(1, 1, heavy ? 0.8 : lean ? 0.62 : 0.66), 0, 1.22, 0)),
    wear(place(new THREE.BoxGeometry(shoulderW, heavy ? 0.16 : 0.1, heavy ? 0.28 : 0.19), 0, heavy ? 1.4 : 1.42, -0.01)),
    skin(place(new THREE.CylinderGeometry(heavy ? 0.1 : 0.045, heavy ? 0.12 : 0.055, 0.14, 6), 0, 1.5, 0.01)),
  ];
  const glow = []; // glowing sores, sacs, veins and cracks, drawn unlit in the type's colour
  if (heavy) { // muscle: a hump of trapezius, pecs, a row of abs; scars
    body.push(skin(place(new THREE.IcosahedronGeometry(0.2, 1).scale(1.5, 0.8, 0.9), 0, 1.43, -0.1)));
    for (const x of [-0.12, 0.12]) body.push(skin(place(new THREE.BoxGeometry(0.2, 0.13, 0.08), x, 1.33, 0.19, 0.15, 0, x * 0.5)));
    for (let i = 0; i < 6; i++) body.push(skin(place(new THREE.BoxGeometry(0.075, 0.06, 0.05), (i % 2 ? 1 : -1) * 0.045, 1.2 - Math.floor(i / 2) * 0.07, 0.19), false));
    for (let k = 0; k < 3; k++) body.push(flat(place(new THREE.BoxGeometry(0.16, 0.018, 0.02), (r() - 0.5) * 0.2, 1.15 + k * 0.08, 0.215, 0, 0, (r() - 0.5) * 0.8), CAVITY));
  }
  if (brute) { // a heavy open work vest with straps, riveted shoulder plates and a wide belt
    body.push(cloth(place(new THREE.BoxGeometry(0.56, 0.46, 0.07), 0, 1.22, -0.21), shirt));
    for (const x of [-1, 1]) {
      body.push(cloth(place(new THREE.BoxGeometry(0.12, 0.46, 0.34), x * 0.27, 1.2, -0.02), shirt));
      body.push(cloth(place(new THREE.BoxGeometry(0.07, 0.4, 0.06), x * 0.2, 1.24, 0.18, 0, 0, x * 0.08), shirt)); // the vest's open front edges
      body.push(flat(place(new THREE.BoxGeometry(0.24, 0.08, 0.3), x * 0.32, 1.5, -0.01, 0, 0, -x * 0.32), PLATE));
      for (const z of [-0.08, 0.08]) body.push(flat(place(new THREE.BoxGeometry(0.02, 0.02, 0.02), x * 0.38, 1.49, z), 0x9a9a90));
    }
    body.push(flat(place(new THREE.TorusGeometry(0.2, 0.035, 4, 10).rotateX(Math.PI / 2), 0, 1.06, 0), 0x3a2e20));
    body.push(flat(place(new THREE.BoxGeometry(0.09, 0.07, 0.03), 0, 1.06, 0.2), 0x8a7a50));
  }
  if (boss) { // chitin plates over chest, shoulders and back with glowing cracks; bone spikes; a core in the chest
    for (const x of [-1, 1]) {
      body.push(flat(place(new THREE.BoxGeometry(0.22, 0.2, 0.08), x * 0.12, 1.3, 0.2, 0.2, 0, x * 0.2), CHITIN));
      body.push(flat(place(new THREE.IcosahedronGeometry(0.16, 0).scale(1.3, 0.7, 1.2), x * 0.36, 1.5, 0), CHITIN));
      glow.push(lit(place(new THREE.BoxGeometry(0.012, 0.2, 0.012), x * 0.012, 1.3, 0.24)));
    }
    for (let k = 0; k < 3; k++) { body.push(flat(place(new THREE.BoxGeometry(0.44 - k * 0.06, 0.12, 0.08), 0, 1.38 - k * 0.13, -0.24 + k * 0.01, -0.25), CHITIN)); glow.push(lit(place(new THREE.BoxGeometry(0.34 - k * 0.06, 0.012, 0.012), 0, 1.315 - k * 0.13, -0.27))); }
    for (let k = 0; k < 7; k++) body.push(bone(place(new THREE.ConeGeometry(0.035 + r() * 0.02, 0.18 + r() * 0.14, 4), (r() - 0.5) * 0.36, 1.2 + k * 0.045, -0.24 - r() * 0.05, -0.9 - r() * 0.4, 0, (r() - 0.5) * 0.5)));
    for (const x of [-0.36, 0.36]) for (let k = 0; k < 3; k++) body.push(bone(place(new THREE.ConeGeometry(0.03, 0.16, 4), x + (r() - 0.5) * 0.08, 1.58, (r() - 0.5) * 0.1, (r() - 0.5) * 0.6, 0, -Math.sign(x) * (0.4 + r() * 0.5))));
    glow.push(lit(place(new THREE.IcosahedronGeometry(0.075, 0), 0, 1.16, 0.2)));
    for (let k = 0; k < 6; k++) glow.push(lit(place(new THREE.IcosahedronGeometry(0.02 + r() * 0.02, 0), (r() - 0.5) * 0.4, 1.02 + r() * 0.12, 0.19)));
    for (let k = 0; k < 5; k++) body.push(skin(place(new THREE.IcosahedronGeometry(0.06 + r() * 0.05, 0), (r() - 0.5) * 0.45, 1.05 + r() * 0.35, -0.12 + (r() - 0.5) * 0.3)));
  }
  if (howl) { // the Howler: a row of bone spines down its back, a split, glowing throat and cracks across the chest
    for (let k = 0; k < 6; k++) body.push(bone(place(new THREE.ConeGeometry(0.03 + (k < 3 ? 0.012 : 0), 0.2 - k * 0.018, 4), 0, 1.48 - k * 0.085, -0.11, -1.1 - k * 0.05, 0, 0)));
    for (const x of [-1, 1]) for (let k = 0; k < 2; k++) body.push(bone(place(new THREE.ConeGeometry(0.022, 0.13, 4), x * 0.17, 1.47, -0.03 - k * 0.05, -0.4, 0, -x * (0.7 + k * 0.3))));
    for (let k = 0; k < 3; k++) glow.push(lit(place(new THREE.BoxGeometry(0.012, 0.1 + k * 0.02, 0.012), (k - 1) * 0.02, 1.5, 0.05)));
    for (let k = 0; k < 4; k++) glow.push(lit(place(new THREE.BoxGeometry(0.1 + r() * 0.06, 0.01, 0.01), (r() - 0.5) * 0.12, 1.05 + k * 0.05, 0.105, 0, 0, (r() - 0.5) * 0.7)));
    body.push(skin(place(new THREE.IcosahedronGeometry(0.075, 1).scale(1.4, 1, 1.1), 0, 1.49, 0.02))); // a swollen, corded neck
  }
  if (bloat) { // a swollen belly and chest, the last strips of shirt, pustules and glowing veins
    body.push(skin(place(new THREE.IcosahedronGeometry(0.34, 1).scale(1.05, 1, 1), 0, 1.12, 0.08)));
    body.push(skin(place(new THREE.IcosahedronGeometry(0.24, 1).scale(1.2, 0.8, 1), 0, 1.33, 0.02)));
    for (const x of [-0.13, 0.13]) body.push(cloth(place(new THREE.BoxGeometry(0.07, 0.36, 0.3), x, 1.32, 0, 0, 0, x * 0.4), shirt));
    for (let k = 0; k < 14; k++) { const a = (r() - 0.5) * 2.8, y = 0.92 + r() * 0.5; glow.push(lit(place(new THREE.IcosahedronGeometry(0.026 + r() * 0.028, 0), Math.sin(a) * 0.34, y, 0.08 + Math.cos(a) * 0.33))); }
    for (let k = 0; k < 5; k++) { const a = (r() - 0.5) * 2; glow.push(lit(place(new THREE.BoxGeometry(0.01, 0.12 + r() * 0.1, 0.01), Math.sin(a) * 0.3, 1.05 + r() * 0.2, 0.08 + Math.cos(a) * 0.32, 0, 0, (r() - 0.5) * 1.2))); }
  }
  if (scream) { // a torn dress hanging to the knees, a throat swollen and lit from inside
    for (let k = 0; k < 7; k++) { const a = (k / 7) * Math.PI * 2; body.push(cloth(place(new THREE.BoxGeometry(0.11, 0.26 + r() * 0.12, 0.03), Math.sin(a) * 0.16, 0.78 - r() * 0.05, Math.cos(a) * 0.12, 0, a, (r() - 0.5) * 0.2), shirt)); }
    for (let k = 0; k < 3; k++) glow.push(lit(place(new THREE.BoxGeometry(0.012, 0.09 + k * 0.02, 0.012), (k - 1) * 0.022, 1.5, 0.055)));
    body.push(skin(place(new THREE.IcosahedronGeometry(0.07, 1).scale(1.25, 1.1, 1.1), 0, 1.49, 0.02)));
  }
  if (spit) { // a swollen glowing throat, acid sacs on the shoulders and back, green veins up the neck
    for (let k = 0; k < 5; k++) glow.push(lit(place(new THREE.IcosahedronGeometry(0.045 + r() * 0.025, 0), (k % 2 ? 1 : -1) * (0.035 + r() * 0.03), 1.46 + (k >> 1) * 0.035, 0.06)));
    for (let k = 0; k < 6; k++) { const a = r() * Math.PI * 2; glow.push(lit(place(new THREE.IcosahedronGeometry(0.04 + r() * 0.04, 0), Math.cos(a) * 0.2, 1.3 + r() * 0.14, -0.1 + Math.sin(a) * 0.06))); }
    for (let k = 0; k < 4; k++) glow.push(lit(place(new THREE.BoxGeometry(0.008, 0.16, 0.008), (k - 1.5) * 0.05, 1.32, 0.13, 0, 0, (r() - 0.5) * 0.5)));
    body.push(skin(place(new THREE.IcosahedronGeometry(0.09, 1).scale(1.3, 1, 1), 0, 1.48, 0.03))); // the bulging neck
  }
  if (fire) { // reflective bands round the coat, a collar, the air tank and its straps
    for (const y of [1.06, 1.32]) body.push(flat(place(new THREE.CylinderGeometry(chestR * (y > 1.2 ? 1.04 : 0.98), chestR * 0.96, 0.05, 8).scale(1, 1, 0.7), 0, y, 0), REFLECT));
    body.push(cloth(place(new THREE.CylinderGeometry(0.1, 0.13, 0.1, 8), 0, 1.49, 0), shirt));
    body.push(flat(place(new THREE.CylinderGeometry(0.085, 0.085, 0.46, 8), 0, 1.22, -0.21), 0x9a9c98), flat(place(new THREE.CylinderGeometry(0.05, 0.06, 0.06, 8), 0, 1.47, -0.21), 0x3a3a38));
    for (const x of [-0.11, 0.11]) body.push(flat(place(new THREE.BoxGeometry(0.035, 0.42, 0.02), x, 1.24, 0.14), 0x2a2a28));
  }
  if (run) { // a hood hanging behind the neck and a front pocket
    body.push(cloth(place(new THREE.BoxGeometry(0.22, 0.14, 0.12), 0, 1.48, -0.13, 0.3), shirt));
    body.push(cloth(place(new THREE.BoxGeometry(0.2, 0.09, 0.03), 0, 1.1, 0.1), shirt));
  }
  // ragged hem and a torn flap
  if (top) {
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + r(); body.push(cloth(place(new THREE.ConeGeometry(0.035, 0.08 + r() * 0.07, 3), Math.sin(a) * 0.15, 0.98, Math.cos(a) * 0.1, Math.PI), top)); }
    if (!run) body.push(cloth(place(new THREE.BoxGeometry(0.1, 0.16, 0.015), (r() - 0.5) * 0.2, 0.94, 0.12, 0.25, 0, (r() - 0.5) * 0.6), top));
  }
  if (spit) body.push(cloth(place(new THREE.BoxGeometry(0.34, 0.24, 0.24), 0, 0.88, 0), top)); // the gown reaches the knees
  if (ribs) { // torn shirt: dark cavity with bare ribs on the chest
    const side = r() < 0.5 ? -1 : 1;
    body.push(flat(place(new THREE.BoxGeometry(0.17, 0.23, 0.03), 0.065 * side, 1.25, 0.122), CAVITY));
    for (let k = 0; k < 4; k++) {
      const len = k === 1 ? 0.07 : 0.11 + r() * 0.05; // one rib is broken short
      body.push(bone(place(new THREE.BoxGeometry(len, 0.016, 0.022), 0.065 * side + (0.14 - len) * 0.3 * side, 1.16 + k * 0.052 + (r() - 0.5) * 0.01, 0.138, 0, 0, side * (0.2 + r() * 0.15))));
    }
  } else if (!bloat && !boss) body.push(flat(place(new THREE.BoxGeometry(0.1, 0.07, 0.02), (r() - 0.5) * 0.2, 1.12 + r() * 0.2, heavy ? 0.23 : 0.135), 0x4a1616)); // a wound
  if (kind === 'walker') body.push(flat(place(new THREE.BoxGeometry(0.09, 0.05, 0.1), r() < 0.5 ? -0.2 : 0.2, 1.46, 0.02), CAVITY)); // a bite out of the shoulder

  // head (pivot at the neck top): skull, sockets, nose hole, upper teeth, hair patches, one ear
  const headGlow = [];
  const head = [skin(place(new THREE.IcosahedronGeometry(0.145, 1).scale(heavy ? 1.12 : 1, 1.12, 1.05), 0, 0.14, 0))];
  head.push(skin(place(new THREE.BoxGeometry(heavy ? 0.21 : 0.17, heavy ? 0.06 : 0.05, 0.08), 0, 0.17, 0.09), false)); // heavy brow
  for (const x of [-0.05, 0.05]) head.push(flat(place(new THREE.BoxGeometry(0.055, 0.04, 0.03), x, 0.135, 0.125), CAVITY));
  head.push(flat(place(new THREE.BoxGeometry(0.03, 0.035, 0.03), 0, 0.09, 0.14), CAVITY));
  for (let k = 0; k < 6; k++) if (r() > 0.3) head.push(flat(place(new THREE.BoxGeometry(0.018, 0.03, 0.015), -0.045 + k * 0.018, 0.045, 0.128), BONE));
  head.push(flat(place(new THREE.BoxGeometry(0.1, 0.03, 0.02), 0, 0.02, 0.13), BLOOD_HEX)); // a bloody chin
  if (!run && !boss && !fire) { const hair = HAIR[Math.floor(r() * HAIR.length)]; for (let k = 0; k < 3 + Math.floor(r() * 5); k++) head.push(flat(place(new THREE.BoxGeometry(0.06 + r() * 0.05, 0.025, 0.06 + r() * 0.05), (r() - 0.5) * 0.18, 0.25 + r() * 0.03, (r() - 0.6) * 0.18, 0, r() * 3, 0), hair)); }
  if (run) head.push(cloth(place(new THREE.TorusGeometry(0.135, 0.022, 4, 10, Math.PI * 1.3).rotateX(Math.PI / 2).rotateY(Math.PI * 0.85), 0, 0.12, -0.02), shirt)); // the hood's edge round the head
  head.push(skin(place(new THREE.BoxGeometry(0.025, 0.06, 0.04), r() < 0.5 ? -0.135 : 0.135, 0.12, 0)));
  if (spit) { // the face is splitting: an open cheek glowing green, a growth bulging out of the skull
    const s = r() < 0.5 ? -1 : 1;
    head.push(flat(place(new THREE.BoxGeometry(0.03, 0.07, 0.06), s * 0.12, 0.08, 0.07), CAVITY));
    headGlow.push(lit(place(new THREE.BoxGeometry(0.012, 0.05, 0.04), s * 0.125, 0.08, 0.07)));
    head.push(skin(place(new THREE.IcosahedronGeometry(0.08, 0).scale(1, 0.8, 1), -s * 0.08, 0.27, -0.04)));
    headGlow.push(lit(place(new THREE.IcosahedronGeometry(0.04, 0), -s * 0.1, 0.28, -0.02)));
  }
  if (scream) { // long stringy hair down the back and sides; the mouth lit magenta inside
    const hair = HAIR[v % HAIR.length];
    for (let k = 0; k < 11; k++) { const a = Math.PI * (0.35 + 1.3 * (k / 10)), len = 0.32 + r() * 0.16; head.push(flat(place(new THREE.BoxGeometry(0.035, len, 0.025), Math.cos(a) * 0.13, 0.24 - len / 2, -Math.abs(Math.sin(a)) * 0.11 - 0.02, (r() - 0.5) * 0.15, 0, Math.cos(a) * 0.12), hair)); }
    headGlow.push(lit(place(new THREE.BoxGeometry(0.08, 0.03, 0.05), 0, 0.03, 0.08)));
  }
  if (howl) for (const x of [-1, 1]) for (let k = 0; k < 3; k++) head.push(bone(place(new THREE.ConeGeometry(0.02, 0.16 - k * 0.03, 4), x * (0.06 + k * 0.025), 0.26 - k * 0.04, -0.06 - k * 0.03, -1.2, 0, -x * 0.25))); // swept-back horns
  if (boss) for (let k = 0; k < 3; k++) head.push(bone(place(new THREE.ConeGeometry(0.03, 0.18, 4), (k - 1) * 0.07, 0.3, -0.05, -0.5 - Math.abs(k - 1) * 0.3, 0, (k - 1) * 0.5)));
  // a firefighter's helmet: its own part, so a shot can knock it off (a dome, a long back brim, a crest, a badge)
  const helmet = [];
  if (fire) {
    const hc = HELMET[v % HELMET.length];
    helmet.push(flat(place(new THREE.IcosahedronGeometry(0.17, 1).scale(1.05, 0.78, 1.12), 0, 0.22, -0.01), hc));
    helmet.push(flat(place(new THREE.CylinderGeometry(0.2, 0.215, 0.025, 12).scale(1, 1, 1.25), 0, 0.16, -0.05), hc));
    helmet.push(flat(place(new THREE.BoxGeometry(0.03, 0.035, 0.27), 0, 0.33, -0.02), hc), flat(place(new THREE.BoxGeometry(0.075, 0.085, 0.02), 0, 0.25, 0.17, -0.2), 0xd8b040));
  }
  // jaw hangs open from its own pivot
  const jaw = [skin(place(new THREE.BoxGeometry(spit ? 0.15 : heavy ? 0.16 : 0.13, scream ? 0.05 : 0.045, spit || scream ? 0.14 : 0.11), 0, scream ? -0.04 : -0.03, 0.05))];
  if (scream) for (const x of [-0.045, -0.015, 0.015, 0.045]) jaw.push(bone(place(new THREE.ConeGeometry(0.01, 0.05, 4), x, 0.02, 0.11))); // a row of long teeth
  if (spit) { jaw.push(flat(place(new THREE.BoxGeometry(0.1, 0.012, 0.08), 0, -0.005, 0.06), 0x6aa82a)); for (let k = 0; k < 3; k++) jaw.push(flat(place(new THREE.BoxGeometry(0.01, 0.05 + r() * 0.06, 0.01), (k - 1) * 0.04, -0.08, 0.09), 0x8ad03a)); } // acid on the tongue, dripping
  if (howl) for (const x of [-0.05, -0.02, 0.02, 0.05]) jaw.push(bone(place(new THREE.ConeGeometry(0.012, 0.08, 4), x, 0.02, 0.1))); // long fangs
  if (boss) for (const x of [-0.06, 0.06]) jaw.push(bone(place(new THREE.ConeGeometry(0.014, 0.07, 4), x, 0.02, 0.1)));
  for (let k = 0; k < 5; k++) if (r() > 0.35) jaw.push(flat(place(new THREE.BoxGeometry(0.017, 0.025, 0.014), -0.036 + k * 0.018, -0.002, 0.1), BONE));
  const eyes = [], eyeSize = (boss ? 0.026 : 0.02) + r() * 0.006;
  for (const x of [-0.05, 0.05]) eyes.push(lit(place(new THREE.BoxGeometry(eyeSize, eyeSize, 0.01), x + (r() - 0.5) * 0.01, 0.135, 0.142)));
  if (boss) for (const x of [-0.035, 0.035]) eyes.push(lit(place(new THREE.BoxGeometry(0.016, 0.014, 0.01), x, 0.185, 0.135)));

  // arms (pivot at the shoulder, the elbow 0.3 below): sleeve or bare arm, forearm, claw hand or fist
  const sleeveless = heavy || bloat || spit;
  const arm = (bare, big = false) => {
    bare = bare || sleeveless || !top;
    const k = (heavy ? 1.7 : lean ? 0.88 : 1) * (big ? 1.45 : 1);
    const up = [bare ? skin(limb(0.05 * k, 0.042 * k, 0.3)) : cloth(limb(0.062 * k, 0.052 * k, 0.3), shirt)], low = [];
    if (heavy) {
      up.push(skin(place(new THREE.IcosahedronGeometry(0.05 * k, 0).scale(1, 1.4, 1), 0, -0.13, 0.03))); // biceps
      low.push(skin(place(limb(0.042 * k, 0.032 * k * 1.2, 0.28), 0, -0.3, 0)));
      low.push(skin(place(new THREE.BoxGeometry(0.13 * k / 1.7, 0.12 * k / 1.7, 0.06 * k / 1.7), 0, -0.63, 0)));
      if (brute) low.push(flat(place(new THREE.TorusGeometry(0.05 * k, 0.012, 4, 8).rotateX(Math.PI / 2), 0, -0.52, 0), 0x5a5a56)); // a wrist wrap
      if (boss) low.push(flat(place(new THREE.BoxGeometry(0.1 * k / 1.7, 0.2, 0.06), 0, -0.44, 0.045 * k), CHITIN));
      if (big) for (let i = 0; i < 3; i++) low.push(bone(place(new THREE.ConeGeometry(0.025, 0.12, 4), -0.04 + i * 0.04, -0.72, 0.03, Math.PI))); // the boss's huge right fist has bone claws
    } else {
      if (fire) low.push(flat(place(new THREE.CylinderGeometry(0.05, 0.048, 0.045, 8), 0, -0.4, 0), REFLECT), flat(place(new THREE.BoxGeometry(0.085, 0.1, 0.05), 0, -0.63, 0), 0x2a2a26)); // a band on the sleeve, a heavy glove
      if (!bare) for (let i = 0; i < 3; i++) up.push(cloth(place(new THREE.ConeGeometry(0.025, 0.06, 3), (r() - 0.5) * 0.08, -0.31, (r() - 0.5) * 0.08, Math.PI), shirt));
      low.push(skin(place(limb(0.042, 0.032, 0.28), 0, -0.3, 0)));
      low.push(skin(place(new THREE.BoxGeometry(0.07, 0.08, 0.03), 0, -0.62, 0)));
      if (howl) for (let f = 0; f < 4; f++) low.push(bone(place(new THREE.ConeGeometry(0.016, 0.22, 4), -0.03 + f * 0.02, -0.78, 0.03, Math.PI + 0.4))); // hooked claws
      if (climb) for (let f = 0; f < 3; f++) low.push(bone(place(new THREE.ConeGeometry(0.012, 0.13, 4), -0.022 + f * 0.022, -0.74, 0.03, Math.PI + 0.35))); // long bone claws for gripping
      for (let f = 0; f < 3; f++) {
        low.push(skin(place(new THREE.BoxGeometry(0.014, 0.07, 0.014), -0.022 + f * 0.022, -0.69, 0.012, 0.35, 0, 0), false));
        low.push(flat(place(new THREE.BoxGeometry(0.014, 0.018, 0.014), -0.022 + f * 0.022, -0.728, 0.03, 0.6, 0, 0), NAIL));
      }
    }
    for (const g of low) g.translate(0, ARM.upper, 0); // the forearm hangs from the elbow
    return { up: mergeGeometries(up, false), low: mergeGeometries(low, false) };
  };
  // legs (pivot at the hip, the knee 0.44 below): thigh, shin (torn trousers show a bony shin), shoe or bare foot
  const leg = (torn, bare, side) => {
    const k = heavy ? 1.45 : lean ? 0.9 : 1;
    const up = [cloth(limb(0.092 * k, 0.072 * k, 0.44), pants)], low = [];
    if (torn && !heavy) {
      low.push(skin(place(limb(0.055, 0.04, 0.42), 0, -0.44, 0)));
      for (let i = 0; i < 4; i++) low.push(cloth(place(new THREE.ConeGeometry(0.03, 0.08, 3), (r() - 0.5) * 0.1, -0.47, (r() - 0.5) * 0.1, Math.PI), pants));
    } else low.push(cloth(place(limb(0.07 * k, 0.058 * k, 0.42), 0, -0.44, 0), pants));
    if (fire) { low.push(flat(place(new THREE.CylinderGeometry(0.068, 0.062, 0.05, 8), 0, -0.62, 0), REFLECT)); low.push(flat(place(new THREE.BoxGeometry(0.11, 0.14, 0.27), 0, -0.85, 0.04), 0x1e1c1a)); } // a band at the shin, rubber boots
    if (run) { up.push(flat(place(new THREE.BoxGeometry(0.012, 0.42, 0.02), side * 0.08, -0.22, 0), STRIPE)); low.push(flat(place(new THREE.BoxGeometry(0.012, 0.36, 0.02), side * 0.062, -0.64, 0), STRIPE)); }
    if (brute) low.push(flat(place(new THREE.BoxGeometry(0.13, 0.12, 0.05), 0, -0.47, 0.09), PLATE)); // knee pad
    if (boss) low.push(flat(place(new THREE.BoxGeometry(0.11, 0.26, 0.06), 0, -0.6, 0.08), CHITIN));
    if (heavy) low.push(flat(place(new THREE.BoxGeometry(0.16, 0.12, 0.3), 0, -0.87, 0.05), boss ? CHITIN : 0x2a2420)); // boots, or a hoof of chitin
    else if (bare && !run) low.push(skin(place(new THREE.BoxGeometry(0.085, 0.06, 0.22), 0, -0.89, 0.05)));
    else { low.push(flat(place(new THREE.BoxGeometry(0.1, 0.06, 0.25), 0, -0.88, 0.05), run ? 0x3a3a3c : 0x2a2420)); if (run) low.push(flat(place(new THREE.BoxGeometry(0.104, 0.02, 0.26), 0, -0.91, 0.05), 0xd0ccc0)); }
    for (const g of low) g.translate(0, LEG.thigh, 0); // the shin hangs from the knee
    return { up: mergeGeometries(up, false), low: mergeGeometries(low, false) };
  };
  const m = (list) => mergeGeometries(list, false);
  return {
    glow: glow.length ? mergeGeometries(glow, false) : null, glowMat: KIND_EYE[kind] || null, headGlow: headGlow.length ? mergeGeometries(headGlow, false) : null,
    body: m(body), head: m(head), jaw: m(jaw), eyes: mergeGeometries(eyes, false), helmet: helmet.length ? m(helmet) : null,
    // the rig faces +Z, so its right side is -X
    armL: arm(bareArm === 'L'), armR: arm(bareArm === 'R', boss),
    legL: leg(tornLeg === 'L', bareFoot === 'L', 1), legR: leg(tornLeg === 'R', bareFoot === 'R', -1),
    eye: KIND_EYE[kind] || EYE[v % 5 === 4 ? 2 : v % 2], tilt: (r() - 0.5) * 0.7, limp: r() < 0.5 ? 'L' : 'R', reach: r() < 0.5 ? 'L' : 'R',
    wide: heavy ? 0.33 : bloat ? 0.27 : lean ? 0.22 : 0.25, hipW: heavy ? 0.13 : bloat ? 0.12 : 0.1,
  };
}

// where a hound's joints sit (rig units, facing +Z): the body pitches at the hips, the front legs ride the body,
// the back legs hang from the hips; [x, y, z, how far below the joint the lower leg hangs]
export const HOUND = { spine: [0, 0.58, -0.3], head: [0, 0.2, 0.78], jaw: [0, -0.035, 0.06], arm: [0.1, -0.02, 0.56, 0.27], leg: [0.1, 0.56, -0.3, 0.26] };
function buildHound(v, r, P, alpha = false) {
  const J = { jitter: 0.01, rand: r };
  const fur = (g, wounds = true) => shape(g, { ...J, color: P.skinFn(wounds) });
  const flat = (g, hex) => shape(g, { rand: r, color: P.flat(hex) });
  const bone = (g) => shape(g, { jitter: 0.004, rand: r, color: P.flat(BONE) });
  const lean = 0.9 + (v % 3) * 0.06; // some are thinner than others
  // the body, in rig units: a deep chest tapering to the hips, shoulders and haunches, the neck reaching up and forward
  const body = [
    fur(place(new THREE.CylinderGeometry(0.15 * lean, 0.11 * lean, 0.62, 7, 2).rotateX(Math.PI / 2).scale(1, 1.2, 1), 0, 0.62, -0.02)),
    fur(place(new THREE.IcosahedronGeometry(0.12, 1).scale(1, 1.05, 1.1), 0, 0.63, -0.3)),
    fur(place(new THREE.IcosahedronGeometry(0.12, 1).scale(1.05, 1.1, 1), 0, 0.66, 0.24)),
    fur(place(new THREE.CylinderGeometry(0.065, 0.09, 0.34, 6, 1), 0, 0.73, 0.39, 0.98)),
    fur(place(new THREE.ConeGeometry(0.035, 0.3, 5), 0, 0.59, -0.5, -1.95)), // the tail, hanging
  ];
  for (let k = 0; k < 6; k++) body.push(bone(place(new THREE.ConeGeometry(alpha ? 0.026 : 0.018, (alpha ? 0.1 : 0.06) + r() * 0.04, 4), 0, 0.775 + Math.sin(k * 0.6) * 0.01, -0.28 + k * 0.11))); // the spine through the skin
  if (alpha) for (let k = 0; k < 7; k++) { const a = (k / 6 - 0.5) * 2.2; body.push(bone(place(new THREE.ConeGeometry(0.022, 0.13 + r() * 0.06, 4), Math.sin(a) * 0.1, 0.8 + Math.cos(a) * 0.04, 0.34 + r() * 0.06, -0.5, 0, -a * 0.6))); } // a mane of bone spikes
  const side = v % 2 ? 1 : -1; // bare ribs on one flank
  body.push(flat(place(new THREE.BoxGeometry(0.03, 0.16, 0.28), side * 0.145 * lean, 0.6, 0.04), CAVITY));
  for (let k = 0; k < 4; k++) body.push(bone(place(new THREE.BoxGeometry(0.02, 0.15, 0.02), side * 0.155 * lean, 0.6, -0.07 + k * 0.07, 0, 0, side * 0.12)));
  for (let k = 0; k < 3; k++) body.push(flat(place(new THREE.BoxGeometry(0.06 + r() * 0.05, 0.04, 0.05), (r() - 0.5) * 0.2, 0.52 + r() * 0.18, (r() - 0.5) * 0.5), 0x4a1616)); // open sores
  // the head (pivot at the top of the neck): skull, muzzle, nose, ears (one torn), sockets, a row of teeth
  const head = [
    fur(place(new THREE.BoxGeometry(0.17, 0.15, 0.18), 0, 0.03, 0.04)),
    fur(place(new THREE.BoxGeometry(0.1, 0.08, 0.16), 0, -0.005, 0.19), false),
    fur(place(new THREE.BoxGeometry(0.15, 0.035, 0.05), 0, 0.09, 0.11), false),
    flat(place(new THREE.BoxGeometry(0.05, 0.035, 0.03), 0, 0.02, 0.27), 0x1a1614),
  ];
  for (const x of [-1, 1]) head.push(fur(place(new THREE.ConeGeometry(0.035, x === side && r() < 0.6 ? 0.05 : 0.11, 4), x * 0.055, 0.13, -0.01, -0.3, 0, -x * 0.35)));
  for (const x of [-0.05, 0.05]) head.push(flat(place(new THREE.BoxGeometry(0.045, 0.032, 0.02), x, 0.06, 0.128), CAVITY));
  for (let k = 0; k < 5; k++) head.push(flat(place(new THREE.BoxGeometry(0.014, 0.03, 0.014), (k % 2 ? 1 : -1) * (0.03 + (k >> 1) * 0.005), -0.05, 0.13 + k * 0.025), BONE));
  const jaw = [fur(place(new THREE.BoxGeometry(0.085, 0.035, 0.17), 0, -0.02, 0.12), false), flat(place(new THREE.BoxGeometry(0.07, 0.012, 0.1), 0, 0.0, 0.12), BLOOD_HEX)];
  for (let k = 0; k < 4; k++) jaw.push(flat(place(new THREE.BoxGeometry(0.013, 0.03, 0.013), (k % 2 ? 1 : -1) * 0.03, 0.012, 0.1 + (k >> 1) * 0.07), BONE));
  const eyes = [-0.05, 0.05].map((x) => lit(place(new THREE.BoxGeometry(0.024, 0.02, 0.01), x, 0.06, 0.141)));
  if (alpha) for (const x of [-1, 1]) head.push(bone(place(new THREE.ConeGeometry(0.016, 0.07, 4), x * 0.035, -0.06, 0.24, Math.PI))); // long fangs
  // legs: upper and lower (the lower hangs from its joint), a paw with claws
  const legOf = (front) => {
    const lu = front ? HOUND.arm[3] : HOUND.leg[3], k = front ? 1 : 1.15;
    const up = [fur(limb(0.062 * k, 0.046, lu))], low = [fur(place(limb(0.044, 0.034, 0.27), 0, -lu, 0))];
    low.push(fur(place(new THREE.BoxGeometry(0.07, 0.04, 0.1), 0, -lu - 0.28, 0.03), false));
    for (let f = 0; f < 3; f++) low.push(flat(place(new THREE.ConeGeometry(0.008, 0.03, 3), (f - 1) * 0.022, -lu - 0.29, 0.085, Math.PI / 2), NAIL));
    for (const g of low) g.translate(0, lu, 0);
    return { up: mergeGeometries(up, false), low: mergeGeometries(low, false) };
  };
  const m = (list) => mergeGeometries(list, false);
  return {
    glow: null, glowMat: null, headGlow: null, body: m(body), head: m(head), jaw: m(jaw), eyes: mergeGeometries(eyes, false),
    armL: legOf(true), armR: legOf(true), legL: legOf(false), legR: legOf(false),
    eye: alpha ? KIND_EYE.alpha : KIND_EYE.hound, tilt: (r() - 0.5) * 0.3, limp: 'L', reach: 'L', wide: HOUND.arm[0], hipW: HOUND.leg[0], lay: HOUND,
  };
}

const cache = {};
// A pool of finished zombie rigs by type and variant: a zombie that is gone hands its rig back, and the next one
// of that look takes it instead of building a new one (no geometry, skeleton or garbage at spawn time).
const POOL = new Map(), POOL_MAX = 8;
export const poolStats = { built: 0, reused: 0, pooled: 0 };
export function takeZombieRig(variant, scale, kind) {
  const v = ((variant % VARIANTS) + VARIANTS) % VARIANTS, list = POOL.get(kind + v);
  if (list && list.length) {
    const R = list.pop(); poolStats.reused++; poolStats.pooled--;
    for (const [o, p, q, s] of R.rest) { o.position.copy(p); o.quaternion.copy(q); o.scale.copy(s); }
    R.defaults.forEach((m, i) => R.setSlot(i, m));
    R.root.scale.setScalar(scale); R.root.visible = true;
    return R;
  }
  poolStats.built++;
  return buildZombieRig(variant, scale, kind);
}
export function releaseZombieRig(R) {
  R.root.removeFromParent();
  const k = R.kind + R.variant; let list = POOL.get(k); if (!list) POOL.set(k, (list = []));
  if (list.length < POOL_MAX) { list.push(R); poolStats.pooled++; } else R.mesh.skeleton.dispose();
}
// before play: build one rig of every type and variant (into the pool), and compile their shaders once, so the
// first of each kind to rise does not stall the frame. step() does one per call; done() says when all are ready.
export function zombieWarmer(kinds) {
  const todo = []; for (const k of kinds) for (let v = 0; v < VARIANTS; v++) todo.push([k, v]);
  return {
    step() { const t = todo.shift(); if (t) { const R = buildZombieRig(t[1], 1, t[0]); poolStats.built++; releaseZombieRig(R); } return todo.length; },
    done: () => !todo.length,
    // put one of each type in the scene for a shader compile; returns the function that takes them away again
    stage(scene, camera) {
      const rigs = kinds.map((k) => takeZombieRig(0, 1, k));
      rigs.forEach((R, i) => { R.root.position.set(camera.position.x + i, camera.position.y - 50, camera.position.z); scene.add(R.root); });
      return () => rigs.splice(0).forEach(releaseZombieRig);
    },
    compile(renderer, scene, camera) { const off = this.stage(scene, camera); try { renderer.compile(scene, camera); } finally { off(); } },
  };
}
// the parts, baked where they stand in the rest pose, with each vertex tied to its part's bone; one geometry
// group per material slot (0 body, 1 head and jaw, 2 eyes, 3 glow). Built once per type and variant.
function skinnedGeometry(parts, root) {
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), m = new THREE.Matrix4();
  const list = [];
  parts.forEach(([mesh, slot], i) => {
    let g = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color', 'clean'].includes(k)) g.deleteAttribute(k);
    if (!g.attributes.normal) g.computeVertexNormals();
    const n = g.attributes.position.count;
    if (!g.attributes.color) g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(n * 3).fill(1), 3));
    if (!g.attributes.clean) g.setAttribute('clean', g.attributes.color.clone()); // eyes and glow: the same both ways
    g.applyMatrix4(m.multiplyMatrices(inv, mesh.matrixWorld));
    const si = new Uint16Array(n * 4), sw = new Float32Array(n * 4);
    for (let v = 0; v < n; v++) { si[v * 4] = i; sw[v * 4] = 1; }
    g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
    list.push([g, slot]);
  });
  list.sort((a, b) => a[1] - b[1]);
  const out = mergeGeometries(list.map((x) => x[0]), true);
  // join the per-part groups into one group per slot
  const groups = []; let start = 0;
  list.forEach(([g, slot], i) => {
    const cnt = g.attributes.position.count, last = groups[groups.length - 1];
    if (last && last.materialIndex === slot) last.count += cnt; else groups.push({ start, count: cnt, materialIndex: slot });
    start += cnt;
  });
  out.clearGroups(); for (const gr of groups) out.addGroup(gr.start, gr.count, gr.materialIndex);
  out.computeBoundingSphere();
  // keep only where the clean paint differs (both colours), not a second colour attribute on the GPU
  const col = out.attributes.color.array, cl = out.attributes.clean.array, idx = [];
  for (let v = 0; v < col.length / 3; v++) if (Math.abs(col[v * 3] - cl[v * 3]) + Math.abs(col[v * 3 + 1] - cl[v * 3 + 1]) + Math.abs(col[v * 3 + 2] - cl[v * 3 + 2]) > 1e-6) idx.push(v);
  const gore = { idx: Uint32Array.from(idx), blood: new Float32Array(idx.length * 3), clean: new Float32Array(idx.length * 3), on: true };
  idx.forEach((v, j) => { for (let t = 0; t < 3; t++) { gore.blood[j * 3 + t] = col[v * 3 + t]; gore.clean[j * 3 + t] = cl[v * 3 + t]; } });
  out.deleteAttribute('clean'); out.userData.gore = gore;
  return out;
}
// returns { root, body, spine, head, jaw, armL, armR, elbowL, elbowR, legL, legR, kneeL, kneeR, mesh, torso, setSlot, ... }
export function buildZombieRig(variant, scale = 1, kind = 'walker') {
  const v = ((variant % VARIANTS) + VARIANTS) % VARIANTS, key = `${kind}${v}`;
  const G = cache[key] || (cache[key] = buildVariant(v, kind));
  const skinMeshes = [];
  const mesh = (g, mat = MAT) => { const o = new THREE.Mesh(g, mat); if (mat === MAT) skinMeshes.push(o); return o; };
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  // the upper body bends at the hip (SPINE_Y): hunch, flinch; the legs stay planted
  const L = G.lay || { spine: [0, SPINE_Y, 0], head: [0, 1.56 - SPINE_Y, 0.02], jaw: [0, 0.06, 0.01], arm: [G.wide, 1.41 - SPINE_Y, 0, ARM.upper], leg: [G.hipW, LEG.hip, 0, LEG.thigh] };
  const spine = new THREE.Group(); spine.position.set(...L.spine); body.add(spine);
  const torso = mesh(G.body); torso.position.set(-L.spine[0], -L.spine[1], -L.spine[2]); spine.add(torso);
  const glow = G.glow ? new THREE.Mesh(G.glow, G.glowMat) : null;
  if (glow) torso.add(glow);
  const head = new THREE.Group(); head.position.set(...L.head); spine.add(head);
  const headMesh = mesh(G.head), eyes = new THREE.Mesh(G.eyes, G.eye);
  head.add(headMesh, eyes);
  if (G.headGlow) head.add(new THREE.Mesh(G.headGlow, G.glowMat));
  const helmetMesh = G.helmet ? mesh(G.helmet) : null; if (helmetMesh) head.add(helmetMesh);
  const jaw = new THREE.Group(); jaw.position.set(...L.jaw); head.add(jaw);
  const jawMesh = mesh(G.jaw); jaw.add(jawMesh);
  const limbPair = (A, x, y, lowY, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.add(mesh(A.up)); const j = new THREE.Group(); j.position.y = -lowY; j.add(mesh(A.low)); g.add(j); return [g, j]; };
  const [armL, elbowL] = limbPair(G.armL, L.arm[0], L.arm[1], L.arm[3], L.arm[2]), [armR, elbowR] = limbPair(G.armR, -L.arm[0], L.arm[1], L.arm[3], L.arm[2]);
  spine.add(armL, armR);
  const [legL, kneeL] = limbPair(G.legL, L.leg[0], L.leg[1], L.leg[3], L.leg[2]), [legR, kneeR] = limbPair(G.legR, -L.leg[0], L.leg[1], L.leg[3], L.leg[2]);
  body.add(legL, legR);
  // one skinned mesh instead of a dozen: every part rides a bone under its own joint (rigid skinning), so the
  // animation still turns the same groups, and the whole zombie draws in one call per material slot
  const parts = [...skinMeshes.filter((m) => m !== headMesh && m !== jawMesh).map((m) => [m, 0]), [headMesh, 1], [jawMesh, 1], [eyes, 2]];
  if (glow) parts.push([glow, 3]);
  for (const o of head.children) if (o.isMesh && o !== headMesh && o !== eyes && o !== helmetMesh) parts.push([o, 3]); // the boss's head glow
  const torsoBone = new THREE.Bone(); // stands in for the torso mesh: the bloater's breathing scales it
  root.updateMatrixWorld(true);
  const bones = parts.map(([m]) => { const b = m === torso ? torsoBone : new THREE.Bone(); b.position.copy(m.position); b.quaternion.copy(m.quaternion); b.scale.copy(m.scale); m.parent.add(b); return b; });
  if (glow) { bones[parts.findIndex(([m]) => m === glow)].removeFromParent(); torsoBone.add(bones[parts.findIndex(([m]) => m === glow)]); }
  const helmet = helmetMesh ? bones[parts.findIndex(([m]) => m === helmetMesh)] : null; // scaled to nothing when it is shot off
  const geo = G.skinned || (G.skinned = skinnedGeometry(parts, root));
  paint(geo); // as Settings > Blood says
  for (const [m] of parts) m.removeFromParent();
  root.updateMatrixWorld(true);
  const mats = [MAT, MAT, G.eye, G.glowMat || G.eye];
  const sk = new THREE.SkinnedMesh(geo, mats); sk.name = 'zombie';
  root.add(sk); root.updateMatrixWorld(true);
  sk.bind(new THREE.Skeleton(bones));
  sk.boundingSphere = geo.boundingSphere.clone(); sk.boundingSphere.radius *= 1.5; // poses reach a little beyond the rest pose
  root.scale.setScalar(scale);
  const setSlot = (i, m) => { if (mats[i] !== m) { mats[i] = m; } };
  const rest = []; root.traverse((o) => rest.push([o, o.position.clone(), o.quaternion.clone(), o.scale.clone()]));
  return { helmet, helmetGeo: G.helmet || null, key, variant: v, kind, rest, defaults: mats.slice(), root, body, spine, head, jaw, armL, armR, elbowL, elbowR, legL, legR, kneeL, kneeR, mesh: sk, torso: torsoBone, hasGlow: !!glow, setSlot, mats, tilt: G.tilt, limp: G.limp, reach: G.reach };
}
