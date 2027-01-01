// Zombies that look like people who died, one look per type so each reads from a distance:
//   Walker   torn, blood-stained clothes, rotting skin, one arm reaching
//   Runner   lean, a ragged red or dark hoodie and track pants, red eyes
//   Brute    huge and muscular in a heavy sleeveless work vest, shoulder plates, knee pads, boots
//   Spitter  a bald man in a torn hospital shirt with acid stains, a mutated split face, glowing green throat sacs and veins
//   Bloater  a swollen, stretched yellowish body covered in glowing pustules
//   Boss     armour-like chitin plates with glowing purple cracks, bone spikes, horns, four eyes
//   Hound    a rotting dog on four legs: mangy fur, bare ribs, a ridge of spine, red eyes (a rig of its own shape)
//   Alpha    a bigger, darker hound with a mane of bone spikes and yellow eyes; it leads a pack
//   Screamer  gaunt and pale in a torn grey dress, long stringy hair, a jaw that drops wide and a magenta-lit throat
//   Firefighter  a turnout coat and trousers with reflective bands, an air tank, and a helmet that can be shot off
// The bodies are smooth and shaped like people (zombieFlesh.js: a lofted trunk, muscled arms and legs, hands with
// fingers, a skull with sunken sockets, cheekbones and a jaw of its own); the gear on them (plates, straps, spikes,
// teeth) stays faceted. Geometry is built once per type and variant and shared by every zombie that uses it, so a
// crowd stays cheap (one material for all skin and cloth). The rig keeps the limb names of characters.js and adds
// elbows and knees for the animations in zombies.js.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { loft } from './meshKit.js';
import { fleshMaterial, bakeShade } from './zombieSkin.js';
import { soft, ss, hashK, ellipsoid, trunkRings, trunkAt, trunkFront, trunk, band, skirt, tube, BELT, COLLAR, headOpts, headGeo, onHead, eyeAt, hoodGeo, jawGeo, lowerTeeth, upperArm, forearm, jointCap, WRIST, hand, thigh, shin, foot, SOLE, HEAD_C } from './zombieFlesh.js';

const SKIN = [0x8c9a7c, 0x9c9a88, 0x7c8a6c, 0xa39b8a, 0x8a8f86];
const KIND_SKIN = { screamer: [0xb4b0a4, 0xa8a49c, 0xbab2a6], alpha: [0x2e2a28, 0x3a302a, 0x342c26], firefighter: [0x8c9a7c, 0x9c9a88], hound: [0x5e4e3e, 0x3e3630, 0x6e5e4a, 0x4a4440], howler: [0x5a666a, 0x525e64], climber: [0xa8aca4, 0x9aa09a], brute: [0x7a8070, 0x6e7466], spitter: [0x7a8e62, 0x80926a, 0x76885c], bloater: [0xb0aa78, 0xa6a274, 0xaaa070], runner: [0x9aa08a, 0x8e9682, 0xa09e8c], boss: [0x6c6470, 0x625a68] };
const SHIRT = [0x8a7660, 0x6e7c8a, 0x8e4c40, 0xa8a088, 0x4a5a72, 0x6a6078];
const HOODIE = [0x8a2a24, 0x9a3424, 0x2e3440, 0x3a3a3c]; // runners: mostly red, so a sprinting one is easy to pick out
const PANTS = [0x56606e, 0x6a5a46, 0x707066, 0x4c5a6a];
const DECAY = new THREE.Color(0x3a3626), BRUISE = new THREE.Color(0x5e5868), ROT = new THREE.Color(0x4e5a3a), WOUND = new THREE.Color(0x46221f);
const BLOOD_HEX = 0x5c1414, BLOOD = new THREE.Color(BLOOD_HEX), ACID = new THREE.Color(0x7aa82a);
const TOOTH = 0xa8996a, CLAW = 0x16120e, UP = new THREE.Vector3(0, 1, 0), _q = new THREE.Quaternion();
const BONE = 0xbcae8c, CAVITY = 0x2a1715, NAIL = 0x3a3428, SOCKET = 0x170e0c, GUM = 0x4a1c18, GUM_CLEAN = 0x2e2522, HAIR = [0x2a2420, 0x3e362c, 0x5a5448];
const CHITIN = 0x3a3442, PLATE = 0x4a4a46, STRIPE = 0xd8d8d0;
const HARD = new Set([TOOTH, CLAW, BONE, NAIL, CHITIN]); // teeth, claws, bone: hard and a little glossy (zombieSkin.js)
const STAIN = 0x4e3c22; // a tooth's rotten root
export const VARIANTS = 12; // looks per type; walkers 8-9 wear hazmat suits, 10-11 army fatigues
export const SPINE_Y = 0.95; // hip height where the upper body bends
export const LEG = { hip: 0.93, thigh: 0.44, shin: 0.49 }; // rig units: the knee sits 0.44 below the hip
export const ARM = { upper: 0.3 };

// a low-poly look: every face shaded flat (the parts still share their vertices, so they cost no more to draw)
const MAT = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
// a hit flashes the body for a moment (a material swap, so nothing is allocated per hit)
const FLASH = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, emissive: 0x420e0e });
const FLASH_HEAD = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, emissive: 0x9a9280 });
// walkers' eyes: a sick yellow glow that the night's fog does not swallow
// (vertex colours: a small dark pupil in the glow)
const EYE = [0xf0e86a, 0xfff2a8, 0xff7a4a].map((color) => new THREE.MeshBasicMaterial({ color, fog: false, vertexColors: true }));
// walkers' flesh (zombieSkin.js): round shading, wet raw flesh, lumpy skin, a cold edge of sky light, the eyes' glow
// in their sockets; the hit flash is the same shader with an emissive. The other kinds keep MAT for now.
const FLESH = { skin: fleshMaterial(), flash: fleshMaterial({ emissive: 0x420e0e }), flashHead: fleshMaterial({ emissive: 0x9a9280 }) };
// Settings > Graphics low (phones by default): the head and jaw a step coarser, plain round eyes, the old fingers, so
// a crowd costs about what it did before the flesh came in. Set once at start, before any look is built.
let LOW_DETAIL = false;
export function setZombieDetail(level) { LOW_DETAIL = level === 'low'; }
// per-type glow (eyes, sores, sacs, cracks): runners red, spitters acid green, bloaters sickly yellow
// (vertex colours: a growth is brightest where it faces out of the skin, so it seems lit from inside, not flat)
const glowMat = (hex) => new THREE.MeshBasicMaterial({ color: hex, vertexColors: true });
const KIND_EYE = { screamer: glowMat(0xff4ad8), alpha: glowMat(0xffd23a), hound: glowMat(0xff5a1a), howler: glowMat(0xc8ff3a), climber: glowMat(0x4ae0ff), runner: glowMat(0xff3a2a), spitter: glowMat(0x9cff3a), bloater: glowMat(0xffe04a), brute: glowMat(0xff8a2a), boss: glowMat(0xd84aff), firefighter: glowMat(0xff7a2a) };
export const ZMAT = {
  skin: MAT, flash: FLASH, flashHead: FLASH_HEAD, glow: KIND_EYE, flesh: FLESH,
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
function shape(g, { jitter = 0, rand, color, tag = null }) {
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
  const q = out.attributes.position, cols = new Float32Array(q.count * 3), clean = new Float32Array(q.count * 3), c = new THREE.Color(), surf = tag ? new Float32Array(q.count * 2) : null;
  for (let i = 0; i < q.count; i += 3) {
    const cx = (q.getX(i) + q.getX(i + 1) + q.getX(i + 2)) / 3, cy = (q.getY(i) + q.getY(i + 1) + q.getY(i + 2)) / 3, cz = (q.getZ(i) + q.getZ(i + 1) + q.getZ(i + 2)) / 3, k = rand();
    if (tag) { tag.v = 1; tag.g = 0; }
    color(c, cx, cy, cz, k, false);
    if (tag) for (let j = 0; j < 3; j++) { surf[(i + j) * 2] = tag.v; surf[(i + j) * 2 + 1] = tag.g; }
    for (let j = 0; j < 3; j++) { cols[(i + j) * 3] = c.r; cols[(i + j) * 3 + 1] = c.g; cols[(i + j) * 3 + 2] = c.b; }
    color(c, cx, cy, cz, k, true);
    for (let j = 0; j < 3; j++) { clean[(i + j) * 3] = c.r; clean[(i + j) * 3 + 1] = c.g; clean[(i + j) * 3 + 2] = c.b; }
  }
  out.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  out.setAttribute('clean', new THREE.BufferAttribute(clean, 3));
  if (surf) out.setAttribute('surf', new THREE.BufferAttribute(surf, 2));
  out.deleteAttribute('uv');
  out.computeVertexNormals();
  return out;
}
// a part with no index gets one (0, 1, 2 ...), so faceted parts merge with the smooth, indexed ones
const ix = (g) => { if (!g.index) { const n = g.attributes.position.count, a = n > 65535 ? new Uint32Array(n) : new Uint16Array(n); for (let i = 0; i < n; i++) a[i] = i; g.setIndex(new THREE.BufferAttribute(a, 1)); } return g; };
// unlit glow pieces: same attributes whatever the shape, so they merge. out: a face turned that way is brightest and
// one turned away darker (a growth glows from its top); k: one brightness for the whole piece
const _fn = new THREE.Vector3(), _e1 = new THREE.Vector3(), _e2 = new THREE.Vector3();
const lit = (g, out = null, k = 1) => {
  const o = g.index ? g.toNonIndexed() : g; o.deleteAttribute('uv'); o.deleteAttribute('normal');
  const p = o.attributes.position, col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i += 3) {
    let b = k;
    if (out) { _e1.set(p.getX(i + 1) - p.getX(i), p.getY(i + 1) - p.getY(i), p.getZ(i + 1) - p.getZ(i)); _e2.set(p.getX(i + 2) - p.getX(i), p.getY(i + 2) - p.getY(i), p.getZ(i + 2) - p.getZ(i)); _fn.crossVectors(_e1, _e2).normalize(); b = 0.42 + 0.58 * ss(-0.3, 0.85, _fn.dot(out)); }
    col.fill(b, i * 3, i * 3 + 9);
  }
  o.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return o;
};
const place = (g, x, y, z, rx = 0, ry = 0, rz = 0) => { g.rotateX(rx); g.rotateY(ry); g.rotateZ(rz); g.translate(x, y, z); return g; };

function painters(r, v, kind) {
  const pal = KIND_SKIN[kind] || SKIN;
  const skin = new THREE.Color(pal[v % pal.length]).offsetHSL(0, 0, (r() - 0.5) * 0.06), seed = r() * 100;
  const gore = { screamer: 0.22, alpha: 0.25, firefighter: 0.28, hound: 0.3, howler: 0.16, climber: 0.24, walker: 0.44, runner: 0.36, brute: 0.32, spitter: 0.18, bloater: 0.2, boss: 0.12 }[kind] ?? 0.3;
  // (c, x, y, z, k, clean): k is the face's random number, clean paints it for Blood off
  const tag = { v: 1, g: 0 }; // what a painter just painted (zombieSkin.js): 0 cloth, 1 skin, 2 hard; g the eyes' glow on it
  const skinFn = (wounds) => (c, x, y, z, k, clean) => {
    tag.v = 1;
    const n = n3(x, y, z, seed);
    c.copy(skin);
    if (n > 0.45) c.lerp(BRUISE, 0.6); else if (n < -0.5) c.lerp(ROT, 0.6);
    const n2 = n3(x * 4.3, y * 4.3, z * 4.3, seed + 5); if (n2 > 0.55) c.lerp(DECAY, 0.5 * ss(0.55, 0.95, n2)); // dark, rotten patches
    if (wounds) { const w = n3(x * 2, y * 2, z * 2, seed + 9); if (w > 0.95) c.lerp(clean ? ROT : WOUND, 0.8); else if (w > 0.82) c.lerp(clean ? BRUISE : BLOOD, 0.45); }
    c.multiplyScalar(0.8 + k * 0.28);
  };
  // cloth: dirt, holes, and old blood soaked in from the chest down (grime with Blood off)
  const clothFn = (hex, blood = gore) => { const base = new THREE.Color(hex); return (c, x, y, z, k, clean) => {
    tag.v = 0;
    c.copy(base).multiplyScalar(0.78 + 0.25 * (0.5 + 0.5 * n3(x * 1.5, y * 1.5, z * 1.5, seed + 3)));
    if (n3(x * 3, y * 3, z * 3, seed + 5) > 0.95) c.multiplyScalar(0.6); // dirt and holes
    const b = n3(x * 2.4, y * 2.4, z * 2.4, seed + 11) + (y > 1.15 ? 0.25 : 0);
    if (b > 1.25 - blood) c.lerp(clean ? GRIME : BLOOD, clean ? 0.5 : 0.7);
    if (kind === 'spitter' && n3(x * 2, y * 2, z * 2, seed + 13) > 0.75) c.lerp(ACID, 0.55); // acid burns
    c.multiplyScalar(0.85 + 0.2 * Math.min(1, Math.max(0, y)) + k * 0.08); // dirtier near the ground
  }; };
  const flat = (hex) => { const b = new THREE.Color(hex), q = new THREE.Color(CLEAN_HEX[hex] ?? hex), sv = HARD.has(hex) ? 2 : 0.35; return (c, x, y, z, k, clean) => { tag.v = sv; c.copy(clean ? q : b).multiplyScalar(0.9 + k * 0.2); }; };
  return { skinFn, clothFn, flat, tag };
}

// each type's build: the trunk's shape (trunkRings), how thick the arms and legs are (and how long the arms), the
// head's size (the skull and everything on it), how far the hands curl (0 open .. 1 a fist), where the legs sit
const BUILD = {
  walker: { t: { w: 0.92, d: 0.86, hips: 0.95, waist: 0.82, sh: 1.02, flat: 0.6 }, arm: 0.84, leg: 0.96, head: 1.2, claw: 0.35, hip: 0.1 },
  runner: { t: { w: 0.86, d: 0.8, hips: 0.94, waist: 0.8, chest: 1.0, sh: 1.04, neck: 0.95, flat: 0.45 }, arm: 0.8, leg: 0.92, head: 1.12, claw: 0.3, hip: 0.1 }, // a lean young man
  brute: { t: { w: 1.5, d: 1.36, hips: 0.92, waist: 0.9, chest: 1.12, sh: 1.2, neck: 1.4, flat: 0.25, hump: 0.3 }, arm: 1.75, armUp: 2.05, armLow: 2.3, leg: 1.5, head: 1.12, claw: 0.7, hip: 0.13, headAt: [0, 0.58, 0.05] },
  spitter: { t: { w: 0.9, d: 0.86, waist: 0.86, chest: 0.98, sh: 1.0, neck: 1.3, flat: 0.5 }, arm: 0.84, leg: 0.9, head: 1.18, claw: 0.6, hip: 0.1 },
  bloater: { t: { w: 1.42, d: 1.3, hips: 1.18, waist: 1.36, chest: 1.2, sh: 1.0, neck: 1.5, belly: 1.4, sag: 0.15, flat: 0.8, hump: 0.2, round: 0.34 }, arm: 1.45, armUp: 1.95, armLow: 1.7, armLen: 0.84, leg: 1.6, head: 1.22, claw: 0.4, hip: 0.15, headAt: [0, 0.575, 0.05] },
  boss: { t: { w: 1.55, d: 1.5, hips: 0.95, waist: 0.92, chest: 1.14, sh: 1.2, neck: 1.6, flat: 0.5, hump: 0.4 }, arm: 1.7, armLow: 1.95, leg: 1.45, head: 1.1, claw: 0.9, hip: 0.13, headAt: [0, 0.585, 0.05] },
  climber: { t: { w: 0.84, d: 0.8, waist: 0.78, neck: 0.95, flat: 0.4, hump: 0.28 }, arm: 0.8, armLen: 1.12, leg: 0.88, head: 1.12, claw: 0.95, hip: 0.1 },
  howler: { t: { w: 0.9, d: 0.86, waist: 0.78, sh: 1.12, neck: 1.2, flat: 0.4, hump: 0.42 }, arm: 0.9, armLen: 1.15, leg: 0.92, head: 1.12, claw: 0.95, hip: 0.1 },
  firefighter: { t: { w: 1.06, d: 1.06, neck: 1.05 }, arm: 1.06, leg: 1.06, head: 1.18, claw: 0.4, hip: 0.105 },
  screamer: { t: { w: 0.84, d: 0.82, hips: 1.08, waist: 0.82, chest: 0.92, sh: 0.88, neck: 0.9, bust: 0.12, flat: 0.4 }, arm: 0.84, leg: 0.88, head: 1.15, claw: 0.55, hip: 0.1 },
};
// claws per type: [length, thickness, finger length]; a firefighter's gloves have none
const CLAWS = { walker: [0.042, 0.0062, 1.3], runner: [0.042, 0.005, 1.32], brute: [0.055, 0.0095, 1.15], spitter: [0.034, 0.005, 1.25], bloater: [0.024, 0.0085, 0.85], boss: [0.065, 0.012, 1.2], climber: [0.045, 0.006, 1.32], howler: [0.06, 0.007, 1.32], screamer: [0.038, 0.005, 1.3] };
const DRESS = [0x1e1a1e, 0x262024, 0x2c2026, 0x1a1a20]; // runners: a torn black dress
const GOWN = [0xcfd4c2, 0xc4ccc0, 0xd6d0bc]; // spitters (men): a torn light hospital shirt over ragged trousers

function buildVariant(v, kind = 'walker') {
  const r = rng(1000 + v * 7919 + KINDS.indexOf(kind) * 104729);
  const P = painters(r, v, kind);
  if (kind === 'hound' || kind === 'alpha') return buildHound(v, r, P, kind === 'alpha');
  const B = BUILD[kind] || BUILD.walker;
  const fire = kind === 'firefighter', scream = kind === 'screamer', walk = kind === 'walker';
  const boss = kind === 'boss', brute = kind === 'brute', heavy = brute || boss, bloat = kind === 'bloater', spit = kind === 'spitter', run = kind === 'runner', climb = kind === 'climber', howl = kind === 'howler';
  const hazmat = walk && (v === 8 || v === 9), army = walk && v >= 10;
  const dress = scream; // a dress over bare legs (the Screamer only: the Spitter is a man in a torn shirt)
  let shirt = scream ? [0xa8a296, 0x8a8478, 0x6e6472][v % 3] : fire ? COAT[v % COAT.length] : run ? HOODIE[v % HOODIE.length] : spit ? GOWN[v % GOWN.length] : brute ? [0x4a4232, 0x3e4434, 0x4e3a2c][v % 3] : SHIRT[Math.floor(r() * SHIRT.length)];
  let pants = fire ? COAT[v % COAT.length] : howl ? 0x24201c : run ? [0x1e2026, 0x262a30, 0x2a2622][v % 3] : climb ? [0x2e2a26, 0x3a332b][v % 2] : PANTS[Math.floor(r() * PANTS.length)];
  if (hazmat || army) { shirt = army ? [0x4e5634, 0x5a5a3e][v % 2] : [0xc8b43a, 0xd0c8b8][v % 2]; pants = army ? 0x434d2f : shirt; } // the clean-up crews and the soldiers sent in
  const ribs = climb || howl || (walk && !hazmat), bareArm = walk && !hazmat && !army ? ['L', 'R', ''][v % 3] : '';
  const flesh = true, tag = P.tag; // the shaded flesh (zombieSkin.js) on every type, so every part says what it is
  const surfed = (g) => { if (flesh && !g.attributes.surf) { const a = new Float32Array(g.attributes.position.count * 2); for (let i = 0; i < a.length; i += 2) a[i] = 1; g.setAttribute('surf', new THREE.BufferAttribute(a, 2)); } return g; };
  const m = (list) => mergeGeometries(list.map((g) => surfed(ix(g))), false); // one bone's parts: smooth ones are indexed, so every part gets an index
  const J = { jitter: 0.01, rand: r, tag };
  // faceted gear (plates, straps, teeth, spikes): one colour per face
  const skin = (g, wounds = true) => shape(g, { ...J, color: P.skinFn(wounds) });
  const cloth = (g, hex) => shape(g, { ...J, color: P.clothFn(hex) });
  const flat = (g, hex) => shape(g, { rand: r, color: P.flat(hex), tag });
  const bone = (g) => shape(g, { jitter: 0.005, rand: r, color: P.flat(BONE), tag });
  // the body's own parts share their vertices (zombieFlesh.js): skin, cloth on it, and gear of one colour
  const sm = (g, color, o = {}) => soft(g, { rand: r, color, tag, ...o });
  const fabric = (g, hex) => sm(g, P.clothFn(hex));
  const tint = (g, hex) => sm(g, P.flat(hex), { jitter: 0.001 });
  const ts = r() * 100; // this look's own noise
  const spike = (rad, len, at, dir, hex) => { const g = new THREE.ConeGeometry(rad, len, 3, 1, true); g.translate(0, len / 2, 0); g.applyQuaternion(_q.setFromUnitVectors(UP, dir.clone().normalize())); g.translate(at.x, at.y, at.z); return flat(g, hex); };
  const c2 = new THREE.Color();

  // infected growths (spitters, bloaters): a swelling of flesh with a glowing core breaking through its top, and the
  // skin round it stained the glow's colour, so the light seems to come from under the skin; veins are glowing threads
  const glowHex = (KIND_EYE[kind] || EYE[0]).color.getHex(), spots = [];
  const INF = new THREE.Color(glowHex).multiplyScalar(0.5).lerp(new THREE.Color(0x3a2a1e), 0.3);
  const infect = (c, x, y, z) => { for (const S of spots) { const d2 = (x - S.p.x) ** 2 + (y - S.p.y) ** 2 + (z - S.p.z) ** 2, R2 = (S.s * 2.6) ** 2; if (d2 < R2 * 4) c.lerp(INF, 0.75 * Math.exp(-d2 / R2 * 2)); } };
  const glow = [], headGlow = []; // drawn unlit in the type's colour, brightest where they face out
  const growthAt = (list, flesh, p, n, s) => {
    n = n.clone().normalize();
    const b = p.clone().addScaledVector(n, -s * 0.5);
    flesh.push(sm(ellipsoid(0, b.x, b.y, b.z, s * 1.3, s * 1.3, s * 1.3), (c, x, y, z, k, clean) => { P.skinFn(false)(c, x, y, z, k, clean); c.lerp(INF, 0.6 + 0.3 * k); }, { ao: 0.1 }));
    const g = p.clone().addScaledVector(n, s * 0.22);
    list.push(lit(place(new THREE.IcosahedronGeometry(s * 0.7, 0), g.x, g.y, g.z), n));
  };
  const vein = (list, pts) => list.push(lit(tube(pts, pts.map((_, i) => (i === pts.length - 1 ? 0 : 0.0045)), 3), null, 0.8));

  // the trunk: hips, waist, ribs, chest, shoulders and neck in one piece; what it wears is painted on it
  const rings = trunkRings(B.t);
  const belt = bloat ? 0.9 : BELT; // the bloater's belly hangs over its belt
  const frontAt = (y, x = 0) => trunkFront(rings, y, x).z, backAt = (y, x = 0) => trunkFront(rings, y, x, true).z;
  const top = heavy || climb || howl ? null : shirt; // climbers and howlers: bare, pale and bony; brutes: an open vest
  const skinT = P.skinFn(true), shirtT = top ? P.clothFn(top) : null, vestT = brute ? P.clothFn(shirt) : null, pantsT = dress ? P.clothFn(shirt) : P.clothFn(pants);
  const wounds = []; for (let k = boss ? 0 : walk || brute ? 3 : bloat ? 2 : 1; k > 0; k--) wounds.push([(r() - 0.5) * (brute ? 0.3 : 0.2), 1.06 + r() * 0.26, 0.0007 + r() * 0.0008, r() < 0.5 ? 1 : -1]); // open wounds, front and back
  const bite = walk ? [r() < 0.5 ? -0.15 : 0.15, 1.42] : null; // a bite out of the shoulder
  const ribSide = r() < 0.5 ? -1 : 1, open = ribs ? [0.065 * ribSide, 1.24] : null; // the shirt torn open over bare ribs
  const drop = walk ? (r() < 0.5 ? 1 : -1) : 0; // a walker's dislocated shoulder: that arm hangs lower
  const burns = fire ? [0, 1, 2, 3].map((k) => { const y = 1.05 + r() * 0.36, x = (r() - 0.5) * 1.5 * trunkAt(rings, y).a; return { p: trunkFront(rings, y, x, k === 3), s: 0.05 + r() * 0.035, back: k === 3 }; }) : []; // a firefighter's coat burnt through in patches
  const covers = (x, y, z) => { // where the clothes cover the trunk (holes: the skin shows through, with a frayed dark rim)
    if (!top) return 0;
    const fr = Math.max(0, z) / 0.12, hole = n3(x * 5, y * 5, z * 5, ts + 21);
    let on = y < COLLAR - 0.05 * fr;
    if (spit) on = y < COLLAR - 0.07 * fr - 0.02; // a torn shirt's wide neckline
    if (bloat) on = (Math.abs(x) > 0.15 && y > 1.2 && y < COLLAR) || (z < -0.05 && y > 1.24 && y < COLLAR); // the last strips of a burst shirt
    if (!on) return 0;
    if (open && z > 0 && Math.abs(x - open[0]) < 0.09 && Math.abs(y - open[1]) < 0.13) return 0;
    return hole > 0.8 ? 0 : hole > 0.66 ? 0.5 : 1;
  };
  const trunkPaint = (c, x, y, z, k, clean) => {
    if (y < belt + 0.012 * Math.sin(x * 40 + z * 31 + ts)) { if (top && dress) shirtT(c, x, y, z, k, clean); else pantsT(c, x, y, z, k, clean); return; }
    for (const Bn of burns) { const d = Math.hypot(x - Bn.p.x, y - Bn.p.y, z - Bn.p.z) / Bn.s + 0.25 * n3(x * 9, y * 9, z * 9, ts + 9); if (d < 1) { c.setHex(d < 0.55 ? 0x14100e : 0x2e2016).multiplyScalar(0.8 + k * 0.4); infect(c, x, y, z); return; } } // burnt through the coat
    if (fire && (Math.abs(y - 1.06) < 0.022 || Math.abs(y - 1.32) < 0.022)) return void c.setHex(REFLECT).multiplyScalar(0.85 + k * 0.25);
    const cov = covers(x, y, z);
    if (vestT && (Math.abs(x) > 0.13 + 0.03 * Math.sin(y * 40 + ts) || z < 0) && y < COLLAR - 0.02) { vestT(c, x, y, z, k, clean); if (n3(x * 6, y * 6, z * 6, ts + 4) > 0.75) c.multiplyScalar(0.55); } // an open work vest, torn
    else if (cov) { shirtT(c, x, y, z, k, clean); if (cov < 1) c.multiplyScalar(0.5); } // a frayed edge round a hole
    else skinT(c, x, y, z, k, clean);
    if (bloat && !cov && z > 0.05 && y < 1.25 && Math.abs(Math.sin(y * 70 + x * 9 + ts)) < 0.16) c.lerp(c2.setHex(0xd8c8a8), 0.35); // stretch marks on the belly
    if (open && !cov && z > 0 && Math.abs(x - open[0]) < 0.075 && Math.abs(y - open[1]) < 0.11) c.lerp(c2.setHex(CAVITY), 0.85); // the hole the ribs show in
    for (const [wx, wy, wr, wz] of wounds) if (z * wz > 0) { const d = (x - wx) ** 2 + ((y - wy) * 0.7) ** 2; if (d < wr) c.setHex(clean ? CLEAN_HEX[0x4a1616] : 0x4a1616).multiplyScalar(0.7 + k * 0.4); else if (d < wr * 2.2) c.lerp(clean ? GRIME : BLOOD, 0.6); } // torn flesh, a bloody rim
    if (bite && (x - bite[0]) ** 2 + (y - bite[1]) ** 2 + (z - 0.02) ** 2 < 0.0016) c.lerp(c2.setHex(CAVITY), 0.8);
    infect(c, x, y, z);
  };
  // where the growths go (before the trunk is painted: the skin round them takes their colour)
  const spotsOn = (n, yA, yB, xs, back = false, s0 = 0.02, s1 = 0.02) => {
    for (let k = 0; k < n; k++) {
      const y = yA + r() * (yB - yA), R = trunkAt(rings, y), x = (r() - 0.5) * 2 * R.a * xs, p = trunkFront(rings, y, x, back);
      spots.push({ p, n: new THREE.Vector3(x / R.a, 0.15, (back ? -1 : 1) * 0.9).normalize(), s: s0 + r() * s1 });
    }
  };
  if (bloat) { spotsOn(8, 0.98, 1.3, 0.85, false, 0.018, 0.022); spotsOn(4, 1.05, 1.4, 0.8, true, 0.018, 0.016); spotsOn(2, 1.5, 1.56, 0.7, false, 0.014, 0.008); }
  if (spit) { spotsOn(2, 1.28, 1.42, 0.55, false, 0.016, 0.01); spotsOn(2, 1.3, 1.45, 0.7, true, 0.018, 0.012); }
  if (boss) { spots.push({ p: trunkFront(rings, 1.16, 0), n: new THREE.Vector3(0, 0, 1), s: 0.05 }); spotsOn(5, 0.99, 1.1, 0.75, false, 0.014, 0.012); spotsOn(3, 1.12, 1.3, 0.6, true, 0.012, 0.01); } // an exposed core, sores
  if (howl) spotsOn(4, 1.04, 1.3, 0.6, false, 0.011, 0.008);
  if (climb) spotsOn(3, 1.2, 1.42, 0.35, true, 0.009, 0.006); // along the spine
  for (const Bn of burns) spots.push({ p: Bn.p, n: new THREE.Vector3(Bn.p.x * 5, 0.1, Bn.back ? -1 : 1).normalize(), s: 0.011 + r() * 0.006 }); // embers still glowing in each burn
  const hang = (g, lean) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) + Math.max(0, 1.01 - p.getY(i)) * Math.tan(lean)); return g; };
  const tg = trunk(rings, !!top || brute);
  if (drop) { const p = tg.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) * drop, y = p.getY(i); if (x > 0.08 && y > 1.32 && y < 1.5) p.setY(i, y - 0.035 * ss(0.08, 0.16, x) * ss(1.32, 1.42, y)); } }
  const body = [sm(tg, trunkPaint)];
  for (const S of spots) growthAt(glow, body, S.p, S.n, S.s);
  if (heavy) for (let k = 0; k < 3; k++) { const y = 1.12 + k * 0.08; body.push(flat(place(new THREE.BoxGeometry(0.15, 0.016, 0.02), (r() - 0.5) * 0.16, y, frontAt(y) + 0.002, 0, 0, (r() - 0.5) * 0.8), CAVITY)); } // scars
  if (brute) { // torn armour: rounded shoulder pads, a cracked chest plate hanging from one strap, a wide belt and its buckle
    for (const x of [-1, 1]) {
      body.push(flat(place(new THREE.IcosahedronGeometry(1, 1).scale(0.14, 0.065, 0.15), x * 0.31, 1.5, -0.01, 0, 0, -x * 0.42), PLATE));
      body.push(flat(place(new THREE.BoxGeometry(0.03, 0.03, 0.03), x * 0.34, 1.53, 0.05), 0x9a9a90));
    }
    const ps = r() < 0.5 ? -1 : 1;
    body.push(flat(place(new THREE.BoxGeometry(0.17, 0.2, 0.03), ps * 0.12, 1.31, frontAt(1.31, ps * 0.12) + 0.012, -0.1, -ps * 0.35, ps * 0.25), PLATE));
    body.push(flat(place(new THREE.BoxGeometry(0.035, 0.36, 0.015), ps * 0.06, 1.3, frontAt(1.3, ps * 0.06) + 0.006, 0, 0, -ps * 0.55), 0x2a2420)); // the strap across the chest
    body.push(tint(band(rings, 1.025, 1.09, 0.012), 0x3a2e20));
    body.push(flat(place(new THREE.BoxGeometry(0.09, 0.07, 0.03), 0, 1.06, frontAt(1.06) + 0.02), 0x8a7a50));
  }
  if (boss) { // chitin plates grown out of chest, shoulders and back; cracks glowing under the skin between them, out from
    // a core that beats in a cage of ribs; bone spikes through the shoulders and down the back
    // one broad, angular breastplate across the chest (two round pads read as a woman's chest from afar)
    body.push(flat(place(new THREE.IcosahedronGeometry(1, 0).scale(0.25, 0.085, 0.05), 0, 1.355, frontAt(1.355, 0) + 0.006, 0.22, 0, 0), CHITIN));
    for (const x of [-1, 1]) {
      body.push(flat(place(new THREE.IcosahedronGeometry(1, 1).scale(0.2, 0.1, 0.18), x * 0.33, 1.5, -0.01, 0, 0, -x * 0.4), CHITIN));
      for (let k = 0; k < 3; k++) { const y = 1.08 + k * 0.055, rx = x * 0.075; body.push(bone(place(new THREE.BoxGeometry(0.075, 0.013, 0.016), rx, y, frontAt(y, rx) + 0.003, 0, -x * 0.5, x * 0.3))); } // the ribs round the core
    }
    for (let k = 0; k < 3; k++) { const y = 1.38 - k * 0.13; body.push(flat(place(new THREE.IcosahedronGeometry(1, 1).scale(0.19 - k * 0.025, 0.06, 0.045), 0, y, backAt(y) - 0.005, -0.25), CHITIN)); }
    for (let k = 0; k < 7; k++) { // cracks from the core out over the chest
      const a = (k / 7) * Math.PI * 2 + 0.4, pts = [];
      for (let j = 0; j < 5; j++) { const t = 0.15 + (j / 4) * 0.85, y = 1.16 + Math.sin(a) * 0.19 * t + Math.sin(j * 1.9 + k) * 0.01, x = Math.cos(a) * 0.25 * t + Math.cos(j * 2.3 + k) * 0.008; pts.push(trunkFront(rings, y, x).add(new THREE.Vector3(0, 0, 0.0015))); }
      vein(glow, pts);
    }
    for (let k = 0; k < 2; k++) { const y = 1.315 - k * 0.13, pts = []; for (let j = 0; j < 6; j++) pts.push(trunkFront(rings, y + Math.sin(j * 2.3 + k) * 0.01, (j / 5 - 0.5) * 0.34, true).add(new THREE.Vector3(0, 0, -0.0015))); vein(glow, pts); } // and between the back plates
    for (let k = 0; k < 7; k++) body.push(bone(place(new THREE.ConeGeometry(0.035 + r() * 0.02, 0.18 + r() * 0.14, 4), (r() - 0.5) * 0.36, 1.2 + k * 0.045, backAt(1.2 + k * 0.045) - 0.02 - r() * 0.05, -0.9 - r() * 0.4, 0, (r() - 0.5) * 0.5)));
    for (const x of [-0.34, 0.34]) for (let k = 0; k < 3; k++) body.push(bone(place(new THREE.ConeGeometry(0.03, 0.16, 4), x + (r() - 0.5) * 0.08, 1.57, (r() - 0.5) * 0.1, (r() - 0.5) * 0.6, 0, -Math.sign(x) * (0.4 + r() * 0.5))));
  }
  if (howl) { // the Howler: a row of bone spines down its back, a split, glowing throat and cracks across the chest
    for (let k = 0; k < 6; k++) { const y = 1.48 - k * 0.085; body.push(bone(place(new THREE.ConeGeometry(0.03 + (k < 3 ? 0.012 : 0), 0.2 - k * 0.018, 4), 0, y, backAt(y) + 0.01, -1.1 - k * 0.05, 0, 0))); }
    for (const x of [-1, 1]) for (let k = 0; k < 2; k++) body.push(bone(place(new THREE.ConeGeometry(0.022, 0.13, 4), x * 0.15, 1.46, -0.03 - k * 0.05, -0.4, 0, -x * (0.7 + k * 0.3))));
    const n0 = frontAt(1.53);
    body.push(sm(ellipsoid(1, 0, 1.525, n0 - 0.03, 0.07, 0.08, 0.055), (c, x, y, z, k, clean) => { P.skinFn(false)(c, x, y, z, k, clean); c.lerp(INF, 0.3 + 0.35 * ss(0.02, -0.02, Math.abs(x) - 0.012)); }, { ao: 0.14 })); // the swollen throat
    for (const [x, y, sz] of [[0, 1.545, 0.02], [0, 1.51, 0.018], [-0.004, 1.48, 0.014], [0.006, 1.575, 0.013]]) growthAt(glow, body, new THREE.Vector3(x, y, n0 + 0.02), new THREE.Vector3(x * 6, 0.05, 1), sz); // the split, lit inside
    for (let k = 0; k < 6; k++) { // cracks out from the throat over the chest and onto the shoulders
      const sd = k % 2 ? 1 : -1, pts = [];
      for (let j = 0; j < 5; j++) { const t = j / 4, y = 1.49 - t * (0.12 + (k >> 1) * 0.1), x = sd * (0.02 + t * (0.06 + (k >> 1) * 0.06)) + Math.sin(j * 2.1 + k) * 0.008; pts.push(trunkFront(rings, y, x).add(new THREE.Vector3(0, 0, 0.0015))); }
      vein(glow, pts);
    }
  }
  if (spit) { // a throat swollen into a sac, growths and glowing veins down the neck and chest
    const n0 = frontAt(1.54);
    body.push(sm(ellipsoid(2, 0, 1.535, n0 - 0.03, 0.078, 0.07, 0.06), (c, x, y, z, k, clean) => { P.skinFn(false)(c, x, y, z, k, clean); c.lerp(INF, 0.35 + 0.3 * ss(1.5, 1.57, y)); }, { ao: 0.12 }));
    for (const [x, y, s] of [[0, 1.55, 0.026], [-0.034, 1.515, 0.02], [0.038, 1.53, 0.018], [-0.05, 1.56, 0.015], [0.052, 1.575, 0.016], [0.018, 1.495, 0.014]]) growthAt(glow, body, new THREE.Vector3(x * 1.15, y, n0 + 0.03 - Math.abs(x) * 0.35), new THREE.Vector3(x * 9, 0.15, 1), s * 1.55); // a cluster bursting from the throat
    for (let k = 0; k < 5; k++) { // veins from the throat down over the chest
      const x0 = (k - 2) * 0.024, pts = [];
      for (let j = 0; j < 5; j++) { const y = 1.5 - j * 0.055, x = x0 * (1 + j * 0.45) + Math.sin(j * 1.7 + k * 2.1) * 0.012; pts.push(trunkFront(rings, y, x).add(new THREE.Vector3(0, 0, 0.001))); }
      vein(glow, pts);
    }
  }
  if (scream) { // a torn dress hanging to the knees, a throat swollen and lit from inside
    const W = trunkAt(rings, 1.0);
    body.push(sm(hang(skirt(1.01, 0.6, W.a + 0.012, W.b + 0.012, 0.2, 0.15, r, 0.12), 0.45), P.clothFn(shirt)));
    const n0 = frontAt(1.53);
    body.push(sm(ellipsoid(1, 0, 1.53, n0 - 0.025, 0.055, 0.065, 0.045), (c, x, y, z, k, clean) => { P.skinFn(false)(c, x, y, z, k, clean); c.lerp(INF, 0.25 + 0.3 * ss(1.49, 1.55, y)); }, { ao: 0.12 }));
    for (const [x, y, sz] of [[0, 1.54, 0.014], [-0.02, 1.515, 0.01], [0.022, 1.525, 0.01]]) growthAt(glow, body, new THREE.Vector3(x, y, n0 + 0.022), new THREE.Vector3(x * 8, 0.1, 1), sz);
    for (let k = 0; k < 4; k++) { const sd = k % 2 ? 1 : -1, pts = []; for (let j = 0; j < 4; j++) { const t = j / 3, y = 1.5 - t * 0.12, x = sd * (0.015 + t * (0.03 + (k >> 1) * 0.04)); pts.push(trunkFront(rings, y, x).add(new THREE.Vector3(0, 0, 0.0015))); } vein(glow, pts); } // veins down the throat
  }
  if (fire) { // the coat's collar, the air tank and its straps (the reflective bands are painted on the coat)
    body.push(fabric(band(rings, 1.45, 1.535, 0.022, 12), shirt));
    body.push(flat(place(new THREE.CylinderGeometry(0.085, 0.085, 0.46, 8), 0, 1.22, backAt(1.22) - 0.08), 0x9a9c98), flat(place(new THREE.CylinderGeometry(0.05, 0.06, 0.06, 8), 0, 1.47, backAt(1.22) - 0.08), 0x3a3a38));
    for (const x of [-0.11, 0.11]) body.push(flat(place(new THREE.BoxGeometry(0.035, 0.42, 0.02), x, 1.24, frontAt(1.24, x) + 0.006), 0x2a2a28));
  }
  if (top && !dress && !bloat) { // a shirt's ragged hem and a torn flap
    const W = trunkAt(rings, 1.0);
    for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2 + r() * 0.5, L = 0.08 + r() * 0.12; body.push(cloth(place(new THREE.BoxGeometry(0.035 + r() * 0.02, L, 0.006), Math.sin(a) * (W.a + 0.004), 1.0 - L / 2, Math.cos(a) * (W.b + 0.004), Math.cos(a) * 0.12, a, (r() - 0.5) * 0.3), top)); }
    body.push(cloth(place(new THREE.BoxGeometry(0.1, 0.15, 0.015), (r() - 0.5) * 0.2, 0.95, frontAt(0.95) + 0.008, 0.25, 0, (r() - 0.5) * 0.6), top));
  }
  if (climb || howl) for (let k = 0; k < 7; k++) { const y = 1.1 + k * 0.055; if (!howl || y < 1.12) body.push(bone(place(new THREE.ConeGeometry(0.012, 0.035, 3), 0, y, backAt(y) + 0.004, -Math.PI / 2 - 0.3))); } // the spine through the skin
  if (climb) for (let k = 0; k < 2; k++) { const sd = k ? 1 : -1, pts = []; for (let j = 0; j < 5; j++) { const y = 1.12 + j * 0.07; pts.push(trunkFront(rings, y, sd * (0.025 + Math.sin(j * 1.7 + k) * 0.012), true).add(new THREE.Vector3(0, 0, -0.0015))); } vein(glow, pts); } // cold blue veins down its back
  if (ribs) for (let k = 0; k < 4; k++) { // bare ribs in the hole: one is broken short
    const len = k === 1 ? 0.045 : 0.07 + r() * 0.03, y = 1.16 + k * 0.05 + (r() - 0.5) * 0.01, x = open[0] + ribSide * 0.01;
    body.push(bone(place(new THREE.BoxGeometry(len, 0.014, 0.016), x, y, frontAt(y, x) - 0.006, 0, -ribSide * 0.5, ribSide * (0.2 + r() * 0.15))));
  }

  // head (pivot at the top of the neck): a skull with deep sockets, brow and cheekbones, a nose (rotting away on some),
  // the upper teeth bare, hair painted on the scalp, the ears; each type its own face
  const H = headOpts(
    brute ? { w: 1.18, d: 1.06, brow: 2, gaunt: 0.4, nose: 0.7, lumps: 1.5, seed: r() * 10 }
      : boss ? { w: 1.14, d: 1.06, brow: 1.8, gaunt: 0.6, nose: 0.3, seed: r() * 10 }
      : bloat ? { w: 1.12, d: 1.05, brow: 0.8, gaunt: 0, nose: 0.8, lumps: 2.2, seed: r() * 10 }
      : run ? { w: 0.98, d: 1, brow: 1.3, gaunt: 1.3, nose: 0.85, lumps: 0.8, seed: r() * 10 }
      : spit ? { w: 1, d: 1, brow: 1.2, gaunt: 1.3, nose: 0.5, lumps: 2, seed: r() * 10 }
      : { w: (climb || howl || scream ? 0.95 : walk ? 1.01 : 0.97) + r() * 0.08, d: 0.96 + r() * 0.08, h: walk ? 0.86 : 1, narrow: walk ? 0.1 : 0.2, cheek: walk ? 1.7 : 1, brow: 1 + r() * 0.6, gaunt: climb || howl || scream ? 1.5 : 1 + r() * 0.6, nose: r() < 0.45 ? 0.1 + r() * 0.2 : 0.6 + r() * 0.35, lumps: 0.8 + r() * 1.2, seed: r() * 10 });
  const hasHair = !boss && !fire && !spit && !(walk && hazmat), hairHex = (scream || run) ? HAIR[v % HAIR.length] : HAIR[Math.floor(r() * HAIR.length)];
  const hairAmt = (scream ? 1 : run ? 1.6 : brute || bloat ? 0.35 : 0.6 + r() * 0.4) * 0.5, bald = scream || run ? -2 : brute ? 0.1 : -0.35; // a runner's short hair, a screamer's full head of it
  const HG = headGeo(H, LOW_DETAIL ? 5 : 6), T = HG.tags, hp = HG.geo.attributes.position, hairC = new THREE.Color(hairHex);
  const patch = new Float32Array(hp.count);
  for (let i = 0; i < hp.count; i++) {
    const x = hp.getX(i), y = hp.getY(i), z = hp.getZ(i);
    patch[i] = hasHair ? T.scalp[i] * hairAmt * ss(bald - 0.35, bald + 0.05, n3(x * 6, y * 6, z * 6, ts + 3)) : 0; // thinning, with bald patches
    if (patch[i] > 0.02 && !flesh) { const dx = x - HEAD_C.x, dy = y - HEAD_C.y, dz = z - HEAD_C.z, L = Math.hypot(dx, dy, dz) || 1, lift = 0.005 * patch[i]; hp.setXYZ(i, x + (dx / L) * lift, y + (dy / L) * lift, z + (dz / L) * lift); }
  }
  const spitSide = r() < 0.5 ? -1 : 1, spitHole = spit ? onHead(H, spitSide * 0.8, -0.42, 0.42) : null;
  const cheek = (walk && v % 2 === 0) || (run && v % 3 === 1) || (brute && v % 3 === 0) || (scream && v % 2) ? (r() < 0.5 ? -1 : 1) : 0, cheekAt = cheek ? onHead(H, cheek * 0.66, -0.62, 0.5) : null; // a cheek torn open
  const headT = P.skinFn(true);
  const eyeP = flesh ? [eyeAt(H, -1), eyeAt(H, 1)] : null, ep = new THREE.Vector3();
  const headPaint = (c, x, y, z, k, clean, i) => {
    headT(c, x, y, z, k, clean);
    if (patch[i] > 0.02) c.lerp(c2.copy(hairC).multiplyScalar(0.7 + 0.6 * hashK(x * 300, y * 300, z * 300)), Math.min(1, patch[i] * 1.4));
    if (eyeP) { // hair is matte; the eyes' glow lights the sockets round them
      P.tag.v = 1 - 0.75 * Math.min(1, patch[i] * 1.4);
      const d = Math.min(eyeP[0].distanceTo(ep.set(x, y, z)), eyeP[1].distanceTo(ep)); P.tag.g = 0.45 * ss(0.024, 0.006, d);
    }
    if (T.sock[i] > 0.04) c.lerp(c2.setHex(SOCKET), Math.min(1, T.sock[i] * 1.15) * 0.92);
    if (T.nostril[i] > 0.04) c.lerp(c2.setHex(SOCKET), Math.min(1, T.nostril[i]) * 0.85);
    if (spitHole && (x - spitHole.x) ** 2 + (y - spitHole.y) ** 2 + (z - spitHole.z) ** 2 < 0.0006) c.lerp(INF, 0.9);
    if (cheekAt) { const d = (x - cheekAt.x) ** 2 + (y - cheekAt.y) ** 2 + (z - cheekAt.z) ** 2; if (d < 0.0005) c.setHex(CAVITY).multiplyScalar(0.8 + 0.3 * k); else if (d < 0.0011) c.lerp(clean ? GRIME : BLOOD, 0.75); }
    if (!T.mouth[i] && z > 0.06 && y < 0.09 && n3(x * 30, y * 30, z * 30, ts + 17) > 0.1) c.lerp(clean ? GRIME : BLOOD, (clean ? 0.3 : 0.6) * ss(0.09, 0.06, y)); // blood round the mouth
    if (T.mouth[i] > 0.55) c.setHex(clean ? CLEAN_HEX[BLOOD_HEX] : BLOOD_HEX).multiplyScalar(0.8 + 0.3 * k); // lips rotted off: a bloody upper gum
    else if (T.mouth[i] > 0.1) c.lerp(c2.setHex(clean ? CLEAN_HEX[BLOOD_HEX] : BLOOD_HEX), T.mouth[i]);
  };
  const head = [sm(HG.geo, headPaint, { merge: false, jitter: 0.0015, ao: 0.12 })];
  head.push(sm(ellipsoid(0, 0, 0.034, 0.028, 0.044 * H.w, 0.032, 0.05), (c, x, y, z, k) => { c.setHex(SOCKET).multiplyScalar(0.8 + 0.4 * k); }, { ao: 0 })); // the mouth's dark inside, seen when the jaw drops
  // a walker's tooth: wider at the root, flat front to back, stained toward the gum, a fang for a canine; Blood on
  // leaves blood at the tips (Blood off, only the stain)
  const tooth = (list, p, down, w, len, fang, toward) => {
    const g = fang ? new THREE.ConeGeometry(w * 0.62, len, 5) : new THREE.CylinderGeometry(w * 0.56, w * 0.4, len, 4);
    if (!fang) { g.rotateY(Math.PI / 4); g.scale(1, 1, 0.55); }
    if (fang) g.rotateX(Math.PI); // the cone's point downward
    g.translate(0, -len / 2, 0);
    if (!down) g.rotateX(Math.PI);
    g.rotateX((r() - 0.5) * 0.35 + (down ? 0.12 : -0.12)); g.rotateZ((r() - 0.5) * 0.4); g.rotateY(Math.atan2(toward.x, toward.z));
    g.translate(p.x, p.y, p.z);
    const stain = 0.15 + r() * 0.5, tipBlood = r() < 0.5 ? 0.25 + r() * 0.3 : 0, y0 = p.y, base = new THREE.Color(TOOTH), dark = new THREE.Color(STAIN), red = new THREE.Color(BLOOD_HEX);
    list.push(shape(g, { jitter: 0.0006, rand: r, tag, color: (c, x, y, z, k, clean) => {
      P.tag.v = 2; const f = Math.min(1, Math.abs(y - y0) / len); // 0 at the gum, 1 at the tip
      c.copy(base).multiplyScalar(0.8 + k * 0.3).lerp(dark, stain * (1 - f) + 0.15);
      if (!clean && tipBlood) c.lerp(red, tipBlood * f);
    } }));
  };
  for (let t = -4; t <= 4; t++) { // every type: the walker's rotten, uneven teeth
    if (r() < 0.12) continue; // a gap
    const p = onHead(H, t * 0.08, -0.9, 0.4, -0.007), fang = Math.abs(t) === 3, broken = r() < 0.18;
    tooth(head, p, true, (Math.abs(t) <= 1 ? 0.0098 : 0.0082) * (0.9 + r() * 0.2), (fang ? 0.032 : 0.023) * (0.8 + r() * 0.35) * (broken ? 0.5 : 1), fang && !broken, p);
  }
  if (cheek) { const p = onHead(H, cheek * 0.66, -0.62, 0.5, -0.008); for (let t = 0; t < 2; t++) head.push(spike(0.005, 0.016, p.clone().add(new THREE.Vector3(-cheek * 0.004, 0.006 - t * 0.003, -0.004 - t * 0.006)), new THREE.Vector3(0, -1, 0.1), TOOTH)); } // teeth seen through the torn cheek
  for (const s of [-1, 1]) { // the ears: one may be torn half away
    const torn = r() < 0.5, e = onHead(H, s, -0.12, -0.1, -0.006);
    head.push(sm(place(ellipsoid(0, 0, 0, 0, 0.011, torn ? 0.017 : 0.029, 0.02), e.x, e.y + (torn ? -0.008 : 0), e.z, 0, s * 0.35, 0), P.skinFn(false), { ao: 0.1 }));
  }
  if (spit) { // the face is splitting: an open cheek glowing green, a growth bulging out of the skull
    const sh = onHead(H, spitSide * 0.8, -0.42, 0.42, -0.004);
    headGlow.push(lit(place(new THREE.IcosahedronGeometry(0.014, 1), sh.x, sh.y, sh.z), new THREE.Vector3(spitSide, 0, 1)));
    const g = onHead(H, -spitSide * 0.45, 0.8, -0.3, 0.004);
    growthAt(headGlow, head, g, new THREE.Vector3(-spitSide * 0.45, 0.8, -0.3), 0.026);
  }
  if (bloat) for (let k = 0; k < 2; k++) { const d = new THREE.Vector3((r() - 0.5) * 1.4, 0.2 + r() * 0.6, -0.2 - r() * 0.6), g = onHead(H, d.x, d.y, d.z, 0.002); growthAt(headGlow, head, g, d, 0.014 + r() * 0.006); } // blisters on the scalp
  const strands = (n, len0, len1, back0, back1, w0) => { // long hair hanging from the scalp down the back and sides
    for (let k = 0; k < n; k++) {
      const a = Math.PI * (0.3 + 1.4 * (k / (n - 1))), p0 = onHead(H, Math.cos(a) * 0.82, 0.38, -Math.abs(Math.sin(a)) * 0.9 - 0.1, -0.006), len = len0 + r() * (len1 - len0), sx = Math.cos(a) * 0.05;
      const pts = [p0, p0.clone().add(new THREE.Vector3(sx, -len * 0.3, back0)), p0.clone().add(new THREE.Vector3(sx * 1.5 + (r() - 0.5) * 0.02, -len * 0.66, back1)), p0.clone().add(new THREE.Vector3(sx * 1.7 + (r() - 0.5) * 0.03, -len, back1 * 0.6))];
      head.push(sm(tube(pts, [w0, w0 * 0.85, w0 * 0.65, 0], 4), (c, x, y, z, k2) => { c.copy(hairC).multiplyScalar(0.65 + 0.55 * k2); }, { ao: 0.1, jitter: 0.001 }));
    }
  };
  if (scream) { strands(11, 0.32, 0.48, -0.02, -0.012, 0.016); headGlow.push(lit(place(new THREE.IcosahedronGeometry(1, 1).scale(0.022, 0.01, 0.016), 0, 0.032, 0.036), new THREE.Vector3(0, -0.3, 1))); } // stringy hair; the mouth lit magenta inside
  if (howl) for (const x of [-1, 1]) for (let k = 0; k < 3; k++) { const p = onHead(H, x * (0.4 + k * 0.17), 0.82 - k * 0.2, -0.4 - k * 0.15, -0.01); head.push(bone(place(new THREE.ConeGeometry(0.02, 0.16 - k * 0.03, 4), p.x, p.y, p.z, -1.2, 0, -x * 0.25))); } // swept-back horns
  if (boss) for (let k = 0; k < 3; k++) { const p = onHead(H, (k - 1) * 0.45, 1, -0.25, -0.01); head.push(bone(place(new THREE.ConeGeometry(0.03, 0.18, 4), p.x, p.y + 0.03, p.z, -0.5 - Math.abs(k - 1) * 0.3, 0, (k - 1) * 0.5))); }
  if (hazmat) head.push(fabric(hoodGeo(H, 0.018, 4, true), shirt)); // the suit's hood
  // a firefighter's helmet: its own part, so a shot can knock it off (a dome, a long back brim, a crest, a badge)
  const helmet = [];
  if (fire) {
    const hc = HELMET[v % HELMET.length];
    helmet.push(tint(hoodGeo(H, 0.022, 4, false, 0.18), hc));
    helmet.push(flat(place(new THREE.CylinderGeometry(0.128, 0.142, 0.018, 14).scale(1, 1, 1.28), 0, 0.2, -0.035, 0.12), hc));
    helmet.push(flat(place(new THREE.BoxGeometry(0.022, 0.026, 0.2), 0, 0.3, -0.02), hc), flat(place(new THREE.BoxGeometry(0.06, 0.068, 0.016), 0, 0.245, 0.112, -0.3), 0xd8b040));
  }
  // jaw hangs open from its own pivot: the chin, the floor of the mouth dark and bloody, the lower teeth
  const JG = jawGeo(H, LOW_DETAIL ? 2 : 3), JT = JG.tags, jawT = P.skinFn(false);
  const JS = spit ? [1.22, 1.3, 1.2] : scream ? [1.08, 1.35, 1.18] : heavy ? [1.12, 1.15, 1.06] : bloat ? [1.12, 1.18, 1.08] : howl ? [1.12, 1.4, 1.2] : [1, 1, 1]; // a swollen jaw, a long one, a heavy one, a double chin
  JG.geo.scale(...JS);
  const jawPaint = (c, x, y, z, k, clean, i) => {
    jawT(c, x, y, z, k, clean);
    if (spit) c.lerp(INF, 0.3 * ss(-0.02, -0.07, y));
    if (z > 0.045 && n3(x * 40, y * 12, z * 40, ts + 19) > -0.1) c.lerp(clean ? GRIME : BLOOD, clean ? 0.3 : 0.65); // blood down the chin
    if (JT.top[i] > 0.05) c.lerp(c2.setHex(clean ? GUM_CLEAN : GUM), Math.min(1, JT.top[i] * 1.1));
    if (JT.lip[i] > 0.55) c.setHex(clean ? CLEAN_HEX[BLOOD_HEX] : BLOOD_HEX).multiplyScalar(0.78 + 0.3 * k);
  };
  const jaw = [sm(JG.geo, jawPaint, { merge: false, jitter: 0.001, ao: 0.1 })];
  if (scream) for (const x of [-0.04, -0.013, 0.013, 0.04]) jaw.push(bone(place(new THREE.ConeGeometry(0.009, 0.045, 4), x, -0.015, 0.078))); // a row of long teeth
  const jawGlow = [];
  if (spit) { // acid pooled in the mouth and dripping from the lip
    jawGlow.push(lit(place(new THREE.IcosahedronGeometry(1, 1).scale(0.038, 0.008, 0.034), 0, -0.024, 0.04), new THREE.Vector3(0, 1, 0)));
    for (let k = 0; k < 3; k++) jawGlow.push(lit(place(new THREE.ConeGeometry(0.0065, 0.05 + r() * 0.05, 3, 1, true), (k - 1) * 0.026, -0.075 - r() * 0.02, 0.07, Math.PI), null, 0.85));
  }
  if (howl) for (const x of [-0.042, -0.016, 0.016, 0.042]) jaw.push(bone(place(new THREE.ConeGeometry(0.011, 0.07, 4), x, -0.005, 0.07))); // long fangs
  if (boss) for (const x of [-0.05, 0.05]) jaw.push(bone(place(new THREE.ConeGeometry(0.013, 0.065, 4), x, -0.002, 0.068)));
  for (let t = -3.5; t <= 3.5; t++) { // the lower teeth, on the jaw as it is scaled
    if (r() < 0.15) continue;
    const p = new THREE.Vector3(t * 0.0122 * JS[0], -0.031 * JS[1], (0.073 - Math.abs(t) * 0.0042) * JS[2]), fang = Math.abs(t) === 2.5;
    tooth(jaw, p, false, 0.0078 * (0.9 + r() * 0.2), (fang ? 0.026 : 0.019) * (0.8 + r() * 0.35) * (r() < 0.15 ? 0.5 : 1), fang, p);
  }
  // a walker's eye: a round glow with a small dark pupil looking out of the socket (a little off, so the gaze wanders)
  const gaze = new THREE.Vector3((r() - 0.5) * 0.3, (r() - 0.5) * 0.2, 0); // the gaze wanders a little
  const pupil = (rad, at, out) => {
    const g = new THREE.IcosahedronGeometry(rad, 2); g.deleteAttribute('uv'); g.deleteAttribute('normal');
    const p = g.attributes.position, col = new Float32Array(p.count * 3), d = out.clone().add(gaze).normalize(), q = new THREE.Vector3();
    // turn the sphere so one of its corners looks along the gaze: the pupil is that corner's dark fan (about 20 deg), the rest glows
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(q.fromBufferAttribute(p, 0).normalize(), d));
    for (let i = 0; i < p.count; i++) { const c = q.fromBufferAttribute(p, i).normalize().dot(d), k = (1 - 0.94 * ss(0.9, 0.99, c)) * (0.72 + 0.28 * ss(0.3, 0.9, c)); col.fill(k, i * 3, i * 3 + 3); }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.translate(at.x, at.y, at.z);
    return g.index ? g.toNonIndexed() : g;
  };
  const eyes = [], eyeR = ((boss ? 0.015 : 0.0118) + r() * 0.0022) * (run || walk ? 1.3 : 1.2); // the runner's red eyes catch the light first
  for (const s of [-1, 1]) { const e = eyeAt(H, s); if (run) e.addScaledVector(H.eyeD[s < 0 ? 0 : 1], 0.005); eyes.push(LOW_DETAIL ? lit(place(new THREE.IcosahedronGeometry(eyeR, 0), e.x, e.y, e.z)) : pupil(eyeR, e, H.eyeD[s < 0 ? 0 : 1])); }
  if (boss) for (const s of [-1, 1]) { const e = onHead(H, s * 0.26, 0.24, 0.93, -0.006); eyes.push(lit(place(new THREE.IcosahedronGeometry(0.009, 1), e.x, e.y, e.z))); }

  // arms (pivot at the shoulder, the elbow below): a sleeve or bare arm, an elbow, the forearm, a hand with fingers
  const AL = B.armLen || 1, NAIL_C = new THREE.Color(NAIL);
  const sleeves = !!top && !dress && !bloat && !heavy && !spit; // (the Spitter's shirt is torn off at the shoulders: its sick skin shows)
  const arm = (bare, side, big = false) => {
    bare = bare || !sleeves;
    const k = B.arm * (big ? 1.45 : 1), kU = (B.armUp || B.arm) * (big ? 1.45 : 1), kL = (B.armLow || B.arm) * (big ? 1.45 : 1), armT = bare ? P.skinFn(true) : P.clothFn(shirt), foreT = fire ? P.clothFn(shirt) : P.skinFn(true);
    const up = [sm(upperArm(kU), armT), sm(ellipsoid(0, 0, -0.03, 0, 0.064 * kU, 0.088 * kU, 0.066 * kU), armT)], low = []; // the shoulder's round
    if (!bare) for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + r(), L = 0.05 + r() * 0.07, R = 0.05 * kU; up.push(cloth(place(new THREE.BoxGeometry(0.026, L, 0.005), Math.sin(a) * R, -0.2 - L / 2, Math.cos(a) * R, Math.cos(a) * 0.15, a, 0), shirt)); } // strips of a torn sleeve
    low.push(sm(forearm(kL), foreT), sm(jointCap(-0.3, 0.043 * kL, -0.004), foreT));
    const hs = (heavy ? (big ? 2 : 1.65) : bloat ? 1.3 : scream ? 0.92 : 1) * (1 / AL), claw = Math.min(1, B.claw + (r() - 0.5) * 0.15);
    const CL = CLAWS[kind], Hd = hand(side, claw, hs, CL ? CL[2] : 1, spit ? 0.2 : 0.55, !LOW_DETAIL && !heavy && !bloat && !fire), skinH = fire ? P.flat(0x2a2a26) : P.skinFn(false); // a firefighter's heavy gloves
    const handT = fire ? skinH : (c, x, y, z, kk, clean) => { skinH(c, x, y, z, kk, clean); const b = n3(x * 14, y * 14, z * 14, ts + 31) + ss(WRIST - 0.05, WRIST - 0.14, y); if (b > 0.35) c.lerp(clean ? GRIME : BLOOD, (clean ? 0.3 : 0.6) * ss(0.35, 0.9, b)); }; // blood on the hands
    low.push(sm(Hd.palm.translate(0, WRIST, 0), handT));
    for (const F of Hd.fingers) {
      const tip = F.tip.clone(); tip.y += WRIST;
      low.push(sm(F.geo.translate(0, WRIST, 0), (c, x, y, z, kk, clean) => { handT(c, x, y, z, kk, clean); if (!fire && (x - tip.x) ** 2 + (y - tip.y) ** 2 + (z - tip.z) ** 2 < (0.011 * hs) ** 2) c.lerp(NAIL_C, 0.85); }, { ao: 0.1, jitter: 0.001 }));
      if (CL) { const th = F === Hd.fingers[4] ? 0.8 : 1, big2 = big ? 1.5 : 1; low.push(spike(CL[1] * hs * big2 * th, CL[0] * hs * big2 * th * (0.85 + r() * 0.3), tip.clone().addScaledVector(F.dir, 0.002 * hs), F.dir.clone().add(new THREE.Vector3(0, 0, -0.25)), CLAW)); } // a sharp black claw
    }
    if (brute) low.push(flat(place(new THREE.TorusGeometry(0.6 * 0.052 * kL + 0.006, 0.014, 4, 10).rotateX(Math.PI / 2), 0, -0.53, 0), 0x5a5a56)); // a wrist wrap
    if (boss) low.push(flat(place(new THREE.IcosahedronGeometry(1, 1).scale(0.05 * k / 1.7, 0.11, 0.028), 0, -0.44, 0.035 * k, -0.15), CHITIN), flat(place(new THREE.IcosahedronGeometry(1, 1).scale(0.04 * k / 1.7, 0.06, 0.024), 0.02 * side, -0.12, 0.04 * k), CHITIN));
    if (fire) low.push(tint(loft([{ y: -0.385, a: 0.049, b: 0.043 }, { y: -0.42, a: 0.049, b: 0.043 }], 10), REFLECT)); // a band on the sleeve
    const upGlow = [], lowGlow = [];
    if (bloat) for (let i = 0; i < 3; i++) { const y = -0.06 - r() * 0.38, a = (r() - 0.5) * 2.6 + (i ? 0 : Math.PI), R = 0.052 * (y < -0.3 ? kL * 0.82 : kU * 0.98), n = new THREE.Vector3(Math.sin(a) * side, 0, Math.cos(a)); growthAt(y < -0.3 ? lowGlow : upGlow, y < -0.3 ? low : up, new THREE.Vector3(n.x * R, y, n.z * R), n, 0.012 + r() * 0.006); } // blisters bursting on the arms
    for (const g of [...up, ...upGlow]) g.scale(1, AL, 1);
    for (const g of [...low, ...lowGlow]) { g.translate(0, ARM.upper, 0); g.scale(1, AL, 1); } // the forearm hangs from the elbow
    return { up: m(up), low: m(low), upGlow: upGlow.length ? mergeGeometries(upGlow, false) : null, lowGlow: lowGlow.length ? mergeGeometries(lowGlow, false) : null };
  };
  // legs (pivot at the hip, the knee 0.44 below): thigh, knee, shin, and both feet the same: shoes, boots or bare
  const feet = heavy ? 'boot' : fire ? 'rubber' : spit || scream || climb || howl || bloat || (walk && v % 4 === 3 && !hazmat && !army) ? 'bare' : 'shoe';
  const hemY = dress ? 2 : bloat ? -0.5 : spit ? -0.58 - (v % 3) * 0.06 : climb ? -0.4 - (v % 3) * 0.05 : run ? (v % 2 ? -0.72 : -2) : walk && !hazmat && !army ? -0.62 - (v % 3) * 0.06 : -2; // trousers torn off at the knee or the shin (both legs alike)
  const leg = (side) => {
    const k = B.leg, legT = dress || climb && v % 2 ? P.skinFn(true) : P.clothFn(pants), shinSkin = P.skinFn(true);
    const holes = (fn) => (dress || fire || hazmat ? fn : (c, x, y, z, kk, clean) => { const h = n3(x * 7, y * 7, z * 7, ts + side * 3); if (h > 0.84) shinSkin(c, x, y, z, kk, clean); else { fn(c, x, y, z, kk, clean); if (h > 0.72) c.multiplyScalar(0.5); } }); // torn holes, frayed dark round the edge
    const stripe = (fn) => (army ? (c, x, y, z, kk, clean) => { fn(c, x, y, z, kk, clean); if (Math.abs(y + 0.25) < 0.05 && Math.abs(Math.atan2(x, z) - side * Math.PI / 2) < 0.5) c.multiplyScalar(0.7); } : fn); // a cargo pocket
    const boots = fire ? (c, x, y, z, kk, clean) => { if (y < -0.64) c.setHex(0x1e1c1a).multiplyScalar(0.9 + kk * 0.2); else if (y < -0.6) c.setHex(REFLECT).multiplyScalar(0.85 + kk * 0.25); else legT(c, x, y, z, kk, clean); } : null;
    const lowT = boots || ((c, x, y, z, kk, clean) => (y < hemY + 0.012 * Math.sin(Math.atan2(x, z) * 5 + ts) ? shinSkin : holes(legT))(c, x, y, z, kk, clean));
    const up = [sm(thigh(k), holes(stripe(legT)))], low = [];
    low.push(sm(shin(k, hemY > -0.9 && hemY < 1 ? 0.95 : 1), lowT), sm(jointCap(-0.44, 0.062 * k, 0.008), lowT));
    if (hemY > -0.9 && hemY < 1) for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2 + side, R = 0.055 * k; low.push(cloth(place(new THREE.ConeGeometry(0.022, 0.05 + r() * 0.03, 3), Math.sin(a) * R, hemY - 0.02, Math.cos(a) * R, Math.PI), pants)); } // the ragged hem
    if (brute) low.push(flat(place(new THREE.BoxGeometry(0.13, 0.12, 0.05), 0, -0.47, 0.1), PLATE)); // knee pad
    if (boss) low.push(flat(place(new THREE.IcosahedronGeometry(1, 1).scale(0.058, 0.13, 0.032), 0, -0.6, 0.07, -0.1), CHITIN));
    if (feet === 'boot') low.push(tint(foot({ s: 1.4, h: 1.25 }), boss ? CHITIN : 0x2a2420)); // boots, or a hoof of chitin
    else if (feet === 'rubber') low.push(tint(foot({ s: 1.12, h: 1.3 }), 0x1e1c1a)); // rubber boots
    else if (feet === 'bare') low.push(sm(foot({ bare: true, s: bloat ? 1.3 : 1.04, h: bloat ? 1.2 : 1 }), P.skinFn(true), { ao: 0.25 }));
    else { const sole = run ? 0x3a3630 : 0x1a1612, upperC = run ? [0x8a8478, 0x2a2a2c, 0x5a2a24][v % 3] : army ? 0x2e2a22 : 0x2a2420; low.push(sm(foot({ s: 1.06 }), (c, x, y, z, kk) => { c.setHex(y < SOLE + 0.013 ? sole : upperC).multiplyScalar(0.85 + kk * 0.3); })); }
    for (const g of low) g.translate(0, LEG.thigh, 0); // the shin hangs from the knee
    return { up: m(up), low: m(low) };
  };
  // the head and everything on it at the type's size (the jaw's pivot moves with it)
  const HS = B.head, sc = (g) => (g && g.scale(HS, HS, HS), g);
  const shA = trunkAt(rings, 1.41).a;
  return {
    glow: glow.length ? mergeGeometries(glow, false) : null, glowMat: KIND_EYE[kind] || null, headGlow: headGlow.length ? sc(mergeGeometries(headGlow, false)) : null,
    body: m(body), head: sc(m(head)), jaw: sc(m(jaw)), jawGlow: jawGlow.length ? sc(mergeGeometries(jawGlow, false)) : null, eyes: sc(mergeGeometries(eyes, false)), helmet: helmet.length ? sc(m(helmet)) : null, jawAt: [0, 0.06 * HS, 0.01 * HS],
    // the rig faces +Z, so its right side is -X
    armL: arm(bareArm === 'L', 1), armR: arm(bareArm === 'R', -1, boss),
    legL: leg(1), legR: leg(-1), armUp: ARM.upper * AL, drop: drop * 0.035, headAt: B.headAt || null,
    eye: KIND_EYE[kind] || EYE[v % 3 === 2 ? 1 : 0], flesh, tilt: (r() - 0.5) * 0.7, limp: r() < 0.5 ? 'L' : 'R', reach: drop > 0 ? 'R' : drop < 0 ? 'L' : r() < 0.5 ? 'L' : 'R',
    wide: shA + 0.03 * B.arm + 0.008, hipW: B.hip,
  };
}

// where a hound's joints sit (rig units, facing +Z): the body pitches at the hips, the front legs ride the body,
// the back legs hang from the hips; [x, y, z, how far below the joint the lower leg hangs]
export const HOUND = { spine: [0, 0.58, -0.3], head: [0, 0.2, 0.78], jaw: [0, -0.035, 0.06], arm: [0.1, -0.02, 0.56, 0.27], leg: [0.1, 0.56, -0.3, 0.26] };
function buildHound(v, r, P, alpha = false) {
  const tag = P.tag, sm = (g, color, o = {}) => soft(g, { rand: r, color, tag, ...o }); // the same flesh as the others (zombieSkin.js)
  const flat = (g, hex) => shape(g, { rand: r, color: P.flat(hex), tag });
  const bone = (g) => shape(g, { jitter: 0.004, rand: r, color: P.flat(BONE), tag });
  const spike = (rad, len, at, dir, hex) => { const g = new THREE.ConeGeometry(rad, len, 3, 1, true); g.translate(0, len / 2, 0); g.applyQuaternion(_q.setFromUnitVectors(UP, dir.clone().normalize())); g.translate(at.x, at.y, at.z); return flat(g, hex); };
  const m = (list) => mergeGeometries(list.map(ix), false);
  const lean = 0.9 + (v % 3) * 0.06, A = alpha ? 1.08 : 1, ts = r() * 100; // some thinner than others; the alpha bigger
  const side = v % 2 ? 1 : -1, c2 = new THREE.Color(), furT = P.skinFn(true), faceT = P.skinFn(false);
  // mange: bald grey patches, a darker back, the ribs showing through one flank
  const mange = (base) => (c, x, y, z, k, clean) => {
    base(c, x, y, z, k, clean);
    const n = n3(x * 9, y * 9, z * 9, ts);
    if (n > 0.6) c.lerp(c2.setHex(0x8a7e6e), 0.4);
    else if (n < -0.7) c.multiplyScalar(0.7);
  };
  const furPaint = mange(furT);
  // the body, in rig units, lofted nose to tail (rings along z): haunches, a tucked waist, a deep chest, the shoulders
  const R = (z, a, b, cy, f = 0, k = 0) => ({ y: z, a: a * lean * A, b: b * A, z: -cy, f, k });
  const RING = [R(-0.56, 0.035, 0.035, 0.635), R(-0.48, 0.085, 0.09, 0.64, 0, 0.08), R(-0.36, 0.112, 0.112, 0.64, 0, 0.12), R(-0.22, 0.095, 0.098, 0.635), R(-0.1, 0.082, 0.094, 0.63, 0.12), R(0.02, 0.098, 0.122, 0.61, 0.3), R(0.14, 0.112, 0.142, 0.6, 0.35), R(0.25, 0.112, 0.128, 0.63, 0.1, 0.12), R(0.34, 0.082, 0.088, 0.68)];
  const topY = (z) => { let i = 0; while (i < RING.length - 2 && RING[i + 1].y < z) i++; const a = RING[i], b = RING[i + 1], t = Math.min(1, Math.max(0, (z - a.y) / (b.y - a.y))); return -(a.z + (b.z - a.z) * t) + (a.b * (1 + a.k) + (b.b * (1 + b.k) - a.b * (1 + a.k)) * t); };
  const sideX = (z) => { let i = 0; while (i < RING.length - 2 && RING[i + 1].y < z) i++; const a = RING[i], b = RING[i + 1], t = Math.min(1, Math.max(0, (z - a.y) / (b.y - a.y))); return a.a + (b.a - a.a) * t; };
  const body = [
    sm(loft(RING, 10, { wr: 0.05, wf: 7 }).rotateX(Math.PI / 2), (c, x, y, z, k, clean) => {
      furPaint(c, x, y, z, k, clean);
      if (y > 0.69) c.multiplyScalar(0.82); // the darker back
      if (x * side > 0.06 && y > 0.52 && y < 0.68 && z > -0.12 && z < 0.2) c.lerp(c2.setHex(CAVITY), 0.7); // where the ribs show
    }, { ao: 0.2 }),
    sm(tube([new THREE.Vector3(0, 0.63, 0.22), new THREE.Vector3(0, 0.69, 0.33), new THREE.Vector3(0, 0.75, 0.42), new THREE.Vector3(0, 0.79, 0.5)], [0.088 * A, 0.078 * A, 0.066 * A, 0.058 * A], 7), furPaint), // the neck, reaching up and forward
    sm(tube([new THREE.Vector3(0, 0.645, -0.54), new THREE.Vector3(0, 0.6, -0.62), new THREE.Vector3(0, 0.52, -0.67), new THREE.Vector3(0.01, 0.43, -0.68)], [0.03, 0.024, 0.016, 0.004], 5), furPaint), // the tail, hanging
  ];
  for (let k = 0; k < 7; k++) { const z = -0.36 + k * 0.1; body.push(spike(alpha ? 0.02 : 0.013, (alpha ? 0.09 : 0.05) + r() * 0.035, new THREE.Vector3(0, topY(z) - 0.006, z), new THREE.Vector3(0, 1, -0.35), BONE)); } // the spine through the skin
  if (alpha) for (let k = 0; k < 7; k++) { const a = (k / 6 - 0.5) * 2.2; body.push(spike(0.02, 0.12 + r() * 0.06, new THREE.Vector3(Math.sin(a) * 0.075, 0.74 + Math.cos(a) * 0.05, 0.36 + r() * 0.05), new THREE.Vector3(Math.sin(a) * 0.9, 0.7, -0.5), BONE)); } // a mane of bone spikes
  for (let k = 0; k < 4; k++) { const z = -0.08 + k * 0.07, x = side * (sideX(z) + 0.002); body.push(bone(place(new THREE.BoxGeometry(0.012, 0.13, 0.016), x, 0.6, z, 0, 0, side * 0.18))); } // bare ribs on one flank
  // the head (pivot at the top of the neck): a skull with sunken sockets, a long snout with bare gums and teeth, ears
  const sockets = [-1, 1].map((s) => new THREE.Vector3(s * 0.044, 0.062, 0.082));
  const headPaint = mange((c, x, y, z, k, clean) => {
    faceT(c, x, y, z, k, clean);
    for (const S of sockets) { const d = (x - S.x) ** 2 + (y - S.y) ** 2 + (z - S.z) ** 2; if (d < 0.0005) c.lerp(c2.setHex(SOCKET), 0.85 * Math.exp(-d / 0.00025)); }
    if (z > 0.25) c.setHex(0x1a1614).multiplyScalar(0.9 + k * 0.2); // the nose
    else if (y < -0.012 && z > 0.07) c.lerp(c2.setHex(clean ? GUM_CLEAN : GUM), 0.85); // bare gums along the snout
  });
  const head = [
    sm(ellipsoid(1, 0, 0.035, 0.02, 0.078 * A, 0.07 * A, 0.09 * A), headPaint, { ao: 0.15 }),
    sm(loft([{ y: 0.05, a: 0.058, b: 0.052, z: -0.008 }, { y: 0.13, a: 0.047, b: 0.042, z: 0.002, f: 0.1 }, { y: 0.21, a: 0.036, b: 0.032, z: 0.01 }, { y: 0.27, a: 0.026, b: 0.026, z: 0.01 }], 8).rotateX(Math.PI / 2), headPaint), // the snout
  ];
  for (const x of [-1, 1]) { const torn = x === side && r() < 0.6; head.push(shape(place(new THREE.ConeGeometry(0.032, torn ? 0.05 : 0.11, 4), x * 0.052, 0.11, -0.005, -0.35, 0, -x * 0.35), { jitter: 0.004, rand: r, color: faceT, tag })); } // ears, one torn
  for (let k = 0; k < 5; k++) for (const x of [-1, 1]) head.push(spike(0.0055, k === 4 ? 0.04 : 0.022, new THREE.Vector3(x * (0.034 - k * 0.003), -0.014, 0.1 + k * 0.035), new THREE.Vector3(0, -1, 0.15), TOOTH)); // the upper teeth, fangs at the front
  if (alpha) for (const x of [-1, 1]) head.push(spike(0.009, 0.07, new THREE.Vector3(x * 0.03, -0.012, 0.235), new THREE.Vector3(0, -1, 0.1), BONE)); // long fangs
  // the jaw (its own pivot): a long lower jaw, the bloody floor of the mouth, the lower teeth
  const jaw = [
    sm(loft([{ y: 0.03, a: 0.046, b: 0.024, z: 0.022 }, { y: 0.12, a: 0.04, b: 0.022, z: 0.024 }, { y: 0.2, a: 0.028, b: 0.016, z: 0.022 }], 7).rotateX(Math.PI / 2), mange(faceT)),
    flat(place(new THREE.BoxGeometry(0.058, 0.008, 0.13), 0, 0.0, 0.11), BLOOD_HEX),
  ];
  for (let k = 0; k < 4; k++) for (const x of [-1, 1]) jaw.push(spike(0.005, k === 3 ? 0.03 : 0.018, new THREE.Vector3(x * (0.03 - k * 0.003), -0.002, 0.07 + k * 0.035), new THREE.Vector3(0, 1, 0.1), TOOTH));
  const eyes = sockets.map((S) => lit(place(new THREE.IcosahedronGeometry(0.0125 * A, 0), S.x, S.y, S.z + 0.006)));
  // legs: a muscled upper leg, a knee, a thin lower leg hanging from it, a paw with four black claws
  const legOf = (front) => {
    const lu = front ? HOUND.arm[3] : HOUND.leg[3], k = (front ? 1 : 1.15) * A;
    const up = [sm(loft([{ y: 0.045, a: 0.045 * k, b: 0.055 * k }, { y: -0.03, a: 0.06 * k, b: 0.072 * k, f: front ? 0.05 : 0.18, k: front ? 0.12 : 0 }, { y: -lu * 0.6, a: 0.044 * k, b: 0.05 * k }, { y: -lu - 0.012, a: 0.032, b: 0.035 }], 7), furPaint)];
    const low = [sm(loft([{ y: 0.012, a: 0.033, b: 0.036 }, { y: -0.13, a: 0.028, b: 0.03, k: front ? 0 : 0.1 }, { y: -0.262, a: 0.021, b: 0.024 }], 6), furPaint), sm(ellipsoid(0, 0, 0, 0, 0.036, 0.04, 0.038), furPaint)];
    low.push(sm(ellipsoid(0, 0, -0.282, 0.026, 0.038, 0.022, 0.054), mange(faceT), { ao: 0.25 }));
    for (let f = 0; f < 4; f++) low.push(spike(0.0065, 0.03, new THREE.Vector3((f - 1.5) * 0.018, -0.29, 0.072), new THREE.Vector3(0, -0.45, 1), CLAW)); // black claws
    return { up: m(up), low: m(low) };
  };
  return {
    glow: null, glowMat: null, headGlow: null, body: m(body), head: m(head), jaw: m(jaw), eyes: mergeGeometries(eyes, false),
    armL: legOf(true), armR: legOf(true), legL: legOf(false), legR: legOf(false),
    eye: alpha ? KIND_EYE.alpha : KIND_EYE.hound, flesh: true, tilt: (r() - 0.5) * 0.3, limp: 'L', reach: 'L', wide: HOUND.arm[0], hipW: HOUND.leg[0], lay: HOUND,
  };
}

const cache = {};
export const buildZombieLook = (v, kind) => buildVariant(v, kind); // a look's parts, not kept (a test compares detail levels)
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
// flesh (walkers): keep each vertex's surface ('surf', zombieSkin.js) and darken the folds of the body (bakeShade)
function skinnedGeometry(parts, root, flesh = false) {
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), m = new THREE.Matrix4();
  const list = [], keep = flesh ? ['position', 'normal', 'color', 'clean', 'surf'] : ['position', 'normal', 'color', 'clean'];
  parts.forEach(([mesh, slot], i) => {
    const g = mesh.geometry.clone(); // indexed: the smooth parts share their vertices
    for (const k of Object.keys(g.attributes)) if (!keep.includes(k)) g.deleteAttribute(k);
    if (!g.attributes.normal) g.computeVertexNormals();
    ix(g);
    const n = g.attributes.position.count;
    if (!g.attributes.color) g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(n * 3).fill(1), 3));
    if (!g.attributes.clean) g.setAttribute('clean', g.attributes.color.clone()); // eyes and glow: the same both ways
    if (flesh && !g.attributes.surf) g.setAttribute('surf', new THREE.Float32BufferAttribute(new Float32Array(n * 2), 2));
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
    const cnt = g.index.count, last = groups[groups.length - 1];
    if (last && last.materialIndex === slot) last.count += cnt; else groups.push({ start, count: cnt, materialIndex: slot });
    start += cnt;
  });
  out.clearGroups(); for (const gr of groups) out.addGroup(gr.start, gr.count, gr.materialIndex);
  out.computeBoundingSphere();
  if (flesh) { // the vertices of the body and the head come first (sorted by slot): shade their folds, both paints alike
    let upto = 0; for (const [g, slot] of list) if (slot <= 1) upto += g.attributes.position.count;
    bakeShade(out, upto, 0.5, [out.attributes.color.array, out.attributes.clean.array]);
  }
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
  const L = G.lay || { spine: [0, SPINE_Y, 0], head: G.headAt || [0, 1.56 - SPINE_Y, 0.02], jaw: G.jawAt || [0, 0.06, 0.01], arm: [G.wide, 1.41 - SPINE_Y, 0, G.armUp || ARM.upper], leg: [G.hipW, LEG.hip, 0, LEG.thigh] };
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
  const glows = []; // glowing pieces on the jaw and the limbs (acid, blisters): drawn in the glow slot
  const glowOn = (g, parent) => { if (!g) return; const o = new THREE.Mesh(g, G.glowMat); parent.add(o); glows.push(o); };
  glowOn(G.jawGlow, jaw);
  const limbPair = (A, x, y, lowY, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.add(mesh(A.up)); glowOn(A.upGlow, g); const j = new THREE.Group(); j.position.y = -lowY; j.add(mesh(A.low)); glowOn(A.lowGlow, j); g.add(j); return [g, j]; };
  const [armL, elbowL] = limbPair(G.armL, L.arm[0], L.arm[1] + Math.max(0, G.drop || 0) * -1, L.arm[3], L.arm[2]), [armR, elbowR] = limbPair(G.armR, -L.arm[0], L.arm[1] + Math.min(0, G.drop || 0), L.arm[3], L.arm[2]);
  spine.add(armL, armR);
  const [legL, kneeL] = limbPair(G.legL, L.leg[0], L.leg[1], L.leg[3], L.leg[2]), [legR, kneeR] = limbPair(G.legR, -L.leg[0], L.leg[1], L.leg[3], L.leg[2]);
  body.add(legL, legR);
  // one skinned mesh instead of a dozen: every part rides a bone under its own joint (rigid skinning), so the
  // animation still turns the same groups, and the whole zombie draws in one call per material slot
  const parts = [...skinMeshes.filter((m) => m !== headMesh && m !== jawMesh).map((m) => [m, 0]), [headMesh, 1], [jawMesh, 1], [eyes, 2]];
  if (glow) parts.push([glow, 3]);
  for (const o of glows) parts.push([o, 3]);
  for (const o of head.children) if (o.isMesh && o !== headMesh && o !== eyes && o !== helmetMesh && !glows.includes(o)) parts.push([o, 3]); // the head's glow
  const torsoBone = new THREE.Bone(); // stands in for the torso mesh: the bloater's breathing scales it
  root.updateMatrixWorld(true);
  const bones = parts.map(([m]) => { const b = m === torso ? torsoBone : new THREE.Bone(); b.position.copy(m.position); b.quaternion.copy(m.quaternion); b.scale.copy(m.scale); m.parent.add(b); return b; });
  if (glow) { bones[parts.findIndex(([m]) => m === glow)].removeFromParent(); torsoBone.add(bones[parts.findIndex(([m]) => m === glow)]); }
  const helmet = helmetMesh ? bones[parts.findIndex(([m]) => m === helmetMesh)] : null; // scaled to nothing when it is shot off
  const geo = G.skinned || (G.skinned = skinnedGeometry(parts, root, !!G.flesh));
  paint(geo); // as Settings > Blood says
  for (const [m] of parts) m.removeFromParent();
  root.updateMatrixWorld(true);
  const S = G.flesh ? FLESH : null, base = S ? S.skin : MAT; // the hit flash swaps to S.flash and S.flashHead
  const mats = [base, base, G.eye, G.glowMat || G.eye];
  const sk = new THREE.SkinnedMesh(geo, mats); sk.name = 'zombie';
  root.add(sk); root.updateMatrixWorld(true);
  sk.bind(new THREE.Skeleton(bones));
  sk.boundingSphere = geo.boundingSphere.clone(); sk.boundingSphere.radius *= 1.5; // poses reach a little beyond the rest pose
  root.scale.setScalar(scale);
  const setSlot = (i, m) => { if (mats[i] !== m) { mats[i] = m; } };
  const rest = []; root.traverse((o) => rest.push([o, o.position.clone(), o.quaternion.clone(), o.scale.clone()]));
  return { helmet, helmetGeo: G.helmet || null, key, variant: v, kind, rest, defaults: mats.slice(), root, body, spine, head, jaw, armL, armR, elbowL, elbowR, legL, legR, kneeL, kneeR, mesh: sk, skinMats: S, torso: torsoBone, hasGlow: !!glow || glows.length > 0, setSlot, mats, tilt: G.tilt, limp: G.limp, reach: G.reach, broken: G.drop > 0 ? 'L' : G.drop < 0 ? 'R' : '' };
}
