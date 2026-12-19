// Low-poly "dead man" zombies: gaunt human proportions, skull-like head with sunken glowing eyes,
// hanging jaw and broken teeth, rotting mottled skin, torn dirty clothes, exposed ribs on some.
// No blood: wounds are dark and dry. Geometry is built once per variant and shared by every zombie
// that uses it, so a crowd stays cheap. The rig keeps the same limb names as characters.js.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const SKIN = [0x8c9a7c, 0x9c9a88, 0x7c8a6c, 0xa39b8a, 0x8a8f86];
const SHIRT = [0x8a7660, 0x6e7c8a, 0x8e4c40, 0xa8a088, 0x5e6e52, 0x6a6078];
const PANTS = [0x56606e, 0x6a5a46, 0x707066, 0x4c5a6a];
const BRUISE = new THREE.Color(0x5e5868), ROT = new THREE.Color(0x4e5a3a), WOUND = new THREE.Color(0x46221f);
const BONE = 0xbcae8c, CAVITY = 0x2a1715, NAIL = 0x3a3428, HAIR = [0x2a2420, 0x3e362c, 0x5a5448];
export const VARIANTS = 8;
export const SPINE_Y = 0.95; // hip height where the upper body bends

const MAT = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
const EYE = [new THREE.MeshBasicMaterial({ color: 0xe6ee8a }), new THREE.MeshBasicMaterial({ color: 0xf2f4e4 }), new THREE.MeshBasicMaterial({ color: 0xff7a4a })];
// per-type glow (eyes and sores): runners red, spitters acid green, bloaters sickly yellow
const KIND_EYE = { runner: new THREE.MeshBasicMaterial({ color: 0xff3a2a }), spitter: new THREE.MeshBasicMaterial({ color: 0x9cff3a }), bloater: new THREE.MeshBasicMaterial({ color: 0xffe04a }), brute: new THREE.MeshBasicMaterial({ color: 0xff8a2a }), boss: new THREE.MeshBasicMaterial({ color: 0xd84aff }) };
export const KINDS = ['walker', 'runner', 'brute', 'spitter', 'bloater', 'boss'];

function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const n3 = (x, y, z, s) => Math.sin(x * 9.1 + s) * Math.sin(y * 7.3 + s * 1.7) * Math.sin(z * 8.3 + s * 0.6) + 0.5 * Math.sin(x * 23 + y * 19 + z * 17 + s);

// jitter shared vertices (no cracks), then give each face its own colour from its centre
function shape(g, { jitter = 0, rand, color }) {
  const p = g.attributes.position;
  if (jitter) {
    const seen = new Map();
    for (let i = 0; i < p.count; i++) {
      const k = `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
      let d = seen.get(k); if (!d) { d = [(rand() - 0.5) * jitter, (rand() - 0.5) * jitter, (rand() - 0.5) * jitter]; seen.set(k, d); }
      p.setXYZ(i, p.getX(i) + d[0], p.getY(i) + d[1], p.getZ(i) + d[2]);
    }
  }
  const out = g.index ? g.toNonIndexed() : g;
  const q = out.attributes.position, cols = new Float32Array(q.count * 3), c = new THREE.Color();
  for (let i = 0; i < q.count; i += 3) {
    const cx = (q.getX(i) + q.getX(i + 1) + q.getX(i + 2)) / 3, cy = (q.getY(i) + q.getY(i + 1) + q.getY(i + 2)) / 3, cz = (q.getZ(i) + q.getZ(i + 1) + q.getZ(i + 2)) / 3;
    color(c, cx, cy, cz);
    for (let k = 0; k < 3; k++) { cols[(i + k) * 3] = c.r; cols[(i + k) * 3 + 1] = c.g; cols[(i + k) * 3 + 2] = c.b; }
  }
  out.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  out.deleteAttribute('uv');
  out.computeVertexNormals();
  return out;
}
const place = (g, x, y, z, rx = 0, ry = 0, rz = 0) => { g.rotateX(rx); g.rotateY(ry); g.rotateZ(rz); g.translate(x, y, z); return g; };
// a tapered limb hanging down from its pivot (top at y=0)
const limb = (rTop, rBot, len, segs = 6) => { const g = new THREE.CylinderGeometry(rTop, rBot, len, segs, 2); g.translate(0, -len / 2, 0); return g; };

function painters(r, v) {
  const skin = new THREE.Color(SKIN[v % SKIN.length]).offsetHSL(0, 0, (r() - 0.5) * 0.06), seed = r() * 100;
  const skinFn = (wounds) => (c, x, y, z) => {
    const n = n3(x, y, z, seed);
    c.copy(skin);
    if (n > 0.45) c.lerp(BRUISE, 0.55); else if (n < -0.55) c.lerp(ROT, 0.5);
    if (wounds && n3(x * 2, y * 2, z * 2, seed + 9) > 0.95) c.lerp(WOUND, 0.8);
    c.multiplyScalar(0.88 + r() * 0.16);
  };
  const clothFn = (hex) => { const base = new THREE.Color(hex); return (c, x, y, z) => {
    c.copy(base).multiplyScalar(0.78 + 0.25 * (0.5 + 0.5 * n3(x * 1.5, y * 1.5, z * 1.5, seed + 3)));
    if (n3(x * 3, y * 3, z * 3, seed + 5) > 0.95) c.multiplyScalar(0.6); // dirt and holes
    c.multiplyScalar(0.85 + 0.2 * Math.min(1, Math.max(0, y)) + r() * 0.08); // dirtier near the ground
  }; };
  const flat = (hex) => { const b = new THREE.Color(hex); return (c) => { c.copy(b).multiplyScalar(0.9 + r() * 0.2); }; };
  return { skinFn, clothFn, flat };
}

// kind changes the body: runner lean, brute huge and shirtless, spitter with glowing throat sacs,
// bloater with a swollen belly covered in glowing sores
function buildVariant(v, kind = 'walker') {
  const r = rng(1000 + v * 7919 + KINDS.indexOf(kind) * 104729);
  const P = painters(r, v);
  const shirt = SHIRT[Math.floor(r() * SHIRT.length)], pants = PANTS[Math.floor(r() * PANTS.length)];
  const boss = kind === 'boss', brute = kind === 'brute' || boss, bloat = kind === 'bloater', spit = kind === 'spitter', run = kind === 'runner';
  const ribs = v % 2 === 0 && !brute && !bloat, bareArm = v % 3 === 0 ? 'L' : v % 3 === 1 ? 'R' : '', tornLeg = r() < 0.6 ? (r() < 0.5 ? 'L' : 'R') : '', bareFoot = r() < 0.5 ? 'L' : 'R';
  const J = { jitter: 0.012, rand: r };
  const skin = (g, wounds = true) => shape(g, { ...J, color: P.skinFn(wounds) });
  const cloth = (g, hex) => shape(g, { ...J, color: P.clothFn(hex) });
  const flat = (g, hex) => shape(g, { rand: r, color: P.flat(hex) });

  // torso: pelvis, hunched ribcage, shoulders, neck
  const top = brute ? null : shirt; // the brute's shirt burst long ago
  const wear = (g) => (top ? cloth(g, top) : skin(g));
  const body = [
    cloth(place(new THREE.CylinderGeometry(0.15, 0.16, 0.2, 7, 1), 0, 1.0, 0), pants),
    wear(place(new THREE.CylinderGeometry(brute ? 0.27 : run ? 0.17 : 0.2, 0.15, 0.44, 7, 2).scale(1, 1, brute ? 0.8 : 0.66), 0, 1.22, 0)),
    wear(place(new THREE.BoxGeometry(brute ? 0.62 : run ? 0.42 : 0.46, brute ? 0.16 : 0.1, brute ? 0.26 : 0.19), 0, brute ? 1.4 : 1.42, -0.01)),
    skin(place(new THREE.CylinderGeometry(brute ? 0.09 : 0.045, brute ? 0.11 : 0.055, 0.14, 6), 0, 1.5, 0.01)),
  ];
  const glow = []; // glowing sores and sacs, drawn unlit in the type's colour
  if (brute) { // hunched muscle hump, rope belt, scars
    body.push(skin(place(new THREE.IcosahedronGeometry(0.2, 1).scale(1.4, 0.8, 0.9), 0, 1.42, -0.1)));
    body.push(flat(place(new THREE.TorusGeometry(0.16, 0.025, 4, 10).rotateX(Math.PI / 2), 0, 1.08, 0), 0x5a4a30));
    for (let k = 0; k < 3; k++) body.push(flat(place(new THREE.BoxGeometry(0.16, 0.018, 0.02), (r() - 0.5) * 0.2, 1.15 + k * 0.08, 0.2, 0, 0, (r() - 0.5) * 0.8), CAVITY));
  }
  if (boss) { // bone spikes along the back and shoulders, a glowing core in the chest, a crust of growths
    for (let k = 0; k < 7; k++) body.push(shape(place(new THREE.ConeGeometry(0.035 + r() * 0.02, 0.16 + r() * 0.12, 4), (r() - 0.5) * 0.36, 1.2 + k * 0.045, -0.2 - r() * 0.05, -0.9 - r() * 0.4, 0, (r() - 0.5) * 0.5), { jitter: 0.005, rand: r, color: P.flat(BONE) }));
    for (const x of [-0.3, 0.3]) for (let k = 0; k < 3; k++) body.push(shape(place(new THREE.ConeGeometry(0.03, 0.14, 4), x + (r() - 0.5) * 0.08, 1.5, (r() - 0.5) * 0.1, (r() - 0.5) * 0.6, 0, -Math.sign(x) * (0.4 + r() * 0.5)), { rand: r, color: P.flat(BONE) }));
    glow.push(place(new THREE.IcosahedronGeometry(0.075, 0), 0.04, 1.28, 0.22));
    for (let k = 0; k < 6; k++) glow.push(place(new THREE.IcosahedronGeometry(0.02 + r() * 0.02, 0), (r() - 0.5) * 0.4, 1.05 + r() * 0.35, 0.2));
    for (let k = 0; k < 5; k++) body.push(skin(place(new THREE.IcosahedronGeometry(0.06 + r() * 0.05, 0), (r() - 0.5) * 0.45, 1.1 + r() * 0.35, -0.1 + (r() - 0.5) * 0.3)));
  }
  if (bloat) { // swollen belly
    body.push(skin(place(new THREE.IcosahedronGeometry(0.3, 1).scale(1.05, 1, 1), 0, 1.12, 0.08)));
    for (let k = 0; k < 9; k++) { const a = (r() - 0.5) * 2.6, y = 0.95 + r() * 0.35; glow.push(place(new THREE.IcosahedronGeometry(0.028 + r() * 0.025, 0), Math.sin(a) * 0.31, y, 0.08 + Math.cos(a) * 0.3)); }
  }
  if (spit) { // a swollen, glowing throat and acid sacs on the shoulders and back
    for (let k = 0; k < 5; k++) glow.push(place(new THREE.IcosahedronGeometry(0.045 + r() * 0.025, 0), (k % 2 ? 1 : -1) * (0.035 + r() * 0.03), 1.46 + (k >> 1) * 0.035, 0.06));
    for (let k = 0; k < 6; k++) { const a = r() * Math.PI * 2; glow.push(place(new THREE.IcosahedronGeometry(0.04 + r() * 0.04, 0), Math.cos(a) * 0.2, 1.3 + r() * 0.14, -0.1 + Math.sin(a) * 0.06)); }
    body.push(skin(place(new THREE.IcosahedronGeometry(0.09, 1).scale(1.3, 1, 1), 0, 1.48, 0.03))); // the bulging neck
  }
  // ragged hem
  if (top) for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + r(); body.push(cloth(place(new THREE.ConeGeometry(0.035, 0.08 + r() * 0.07, 3), Math.sin(a) * 0.15, 0.98, Math.cos(a) * 0.1, Math.PI), top)); }
  if (ribs) { // torn shirt: dark cavity with bare ribs on the chest
    const side = r() < 0.5 ? -1 : 1;
    body.push(flat(place(new THREE.BoxGeometry(0.17, 0.23, 0.03), 0.065 * side, 1.25, 0.122), CAVITY));
    for (let k = 0; k < 4; k++) {
      const len = k === 1 ? 0.07 : 0.11 + r() * 0.05; // one rib is broken short
      body.push(shape(place(new THREE.BoxGeometry(len, 0.016, 0.022), 0.065 * side + (0.14 - len) * 0.3 * side, 1.16 + k * 0.052 + (r() - 0.5) * 0.01, 0.138, 0, 0, side * (0.2 + r() * 0.15)), { jitter: 0.006, rand: r, color: P.flat(BONE) }));
    }
  } else if (!bloat) body.push(flat(place(new THREE.BoxGeometry(0.1, 0.07, 0.02), (r() - 0.5) * 0.2, 1.12 + r() * 0.2, brute ? 0.21 : 0.135), 0x3a2420)); // a dry wound

  // head (pivot at the neck top): skull, sockets, nose hole, upper teeth, hair patches, one ear
  const head = [skin(place(new THREE.IcosahedronGeometry(0.145, 1).scale(1, 1.12, 1.05), 0, 0.14, 0))];
  head.push(skin(place(new THREE.BoxGeometry(0.17, 0.05, 0.08), 0, 0.17, 0.09), false)); // heavy brow
  for (const x of [-0.05, 0.05]) head.push(flat(place(new THREE.BoxGeometry(0.055, 0.04, 0.03), x, 0.135, 0.125), CAVITY));
  head.push(flat(place(new THREE.BoxGeometry(0.03, 0.035, 0.03), 0, 0.09, 0.14), CAVITY));
  for (let k = 0; k < 6; k++) if (r() > 0.3) head.push(flat(place(new THREE.BoxGeometry(0.018, 0.03, 0.015), -0.045 + k * 0.018, 0.045, 0.128), BONE));
  const hair = HAIR[Math.floor(r() * HAIR.length)];
  for (let k = 0; k < 3 + Math.floor(r() * 5); k++) head.push(flat(place(new THREE.BoxGeometry(0.06 + r() * 0.05, 0.025, 0.06 + r() * 0.05), (r() - 0.5) * 0.18, 0.25 + r() * 0.03, (r() - 0.6) * 0.18, 0, r() * 3, 0), hair));
  head.push(skin(place(new THREE.BoxGeometry(0.025, 0.06, 0.04), r() < 0.5 ? -0.135 : 0.135, 0.12, 0)));
  // jaw hangs open from its own pivot
  const jaw = [skin(place(new THREE.BoxGeometry(spit ? 0.15 : 0.13, 0.045, spit ? 0.13 : 0.11), 0, -0.03, 0.05))];
  if (spit) jaw.push(flat(place(new THREE.BoxGeometry(0.1, 0.012, 0.08), 0, -0.005, 0.06), 0x6aa82a)); // acid on the tongue
  for (let k = 0; k < 5; k++) if (r() > 0.35) jaw.push(flat(place(new THREE.BoxGeometry(0.017, 0.025, 0.014), -0.036 + k * 0.018, -0.002, 0.1), BONE));
  const eyes = [], eyeSize = 0.016 + r() * 0.006;
  for (const x of [-0.05, 0.05]) eyes.push(place(new THREE.BoxGeometry(eyeSize, eyeSize, 0.01), x + (r() - 0.5) * 0.01, 0.135, 0.142));

  // arms (pivot at the shoulder): sleeve or bare bony arm, forearm, claw hand
  const arm = (bare, big = false) => {
    bare = bare || !top;
    const k = (brute ? 1.7 : run ? 0.9 : 1) * (big ? 1.45 : 1);
    const g = [bare ? skin(limb(0.05 * k, 0.042 * k, 0.3)) : cloth(limb(0.062 * k, 0.052 * k, 0.3), shirt)];
    if (brute) { g.push(skin(place(limb(0.042 * k, 0.032 * k * 1.2, 0.28), 0, -0.3, 0))); g.push(skin(place(new THREE.BoxGeometry(0.13 * k / 1.7, 0.12 * k / 1.7, 0.06 * k / 1.7), 0, -0.63, 0))); if (big) for (let i = 0; i < 3; i++) g.push(shape(place(new THREE.ConeGeometry(0.025, 0.12, 4), -0.04 + i * 0.04, -0.72, 0.03, Math.PI), { rand: r, color: P.flat(BONE) })); return g; } // club fists (the boss's right one is huge, with bone claws)
    if (!bare) for (let i = 0; i < 3; i++) g.push(cloth(place(new THREE.ConeGeometry(0.025, 0.06, 3), (r() - 0.5) * 0.08, -0.31, (r() - 0.5) * 0.08, Math.PI), shirt));
    g.push(skin(place(limb(0.042, 0.032, 0.28), 0, -0.3, 0)));
    g.push(skin(place(new THREE.BoxGeometry(0.07, 0.08, 0.03), 0, -0.62, 0)));
    for (let f = 0; f < 3; f++) {
      g.push(skin(place(new THREE.BoxGeometry(0.014, 0.07, 0.014), -0.022 + f * 0.022, -0.69, 0.012, 0.35, 0, 0), false));
      g.push(flat(place(new THREE.BoxGeometry(0.014, 0.018, 0.014), -0.022 + f * 0.022, -0.728, 0.03, 0.6, 0, 0), NAIL));
    }
    return g;
  };
  // legs (pivot at the hip): thigh, shin (torn trousers show a bony shin), shoe or bare foot
  const leg = (torn, bare) => {
    const k = brute ? 1.45 : 1;
    const g = [cloth(limb(0.092 * k, 0.072 * k, 0.44), pants)];
    if (torn) {
      g.push(skin(place(limb(0.055, 0.04, 0.42), 0, -0.44, 0)));
      for (let i = 0; i < 4; i++) g.push(cloth(place(new THREE.ConeGeometry(0.03, 0.08, 3), (r() - 0.5) * 0.1, -0.47, (r() - 0.5) * 0.1, Math.PI), pants));
    } else g.push(cloth(place(limb(0.07, 0.058, 0.42), 0, -0.44, 0), pants));
    g.push(bare ? skin(place(new THREE.BoxGeometry(0.085, 0.06, 0.22), 0, -0.89, 0.05)) : flat(place(new THREE.BoxGeometry(0.1, 0.075, 0.25), 0, -0.885, 0.05), 0x2a2420));
    return g;
  };
  const m = (list) => mergeGeometries(list, false);
  return {
    glow: glow.length ? mergeGeometries(glow, false) : null, glowMat: KIND_EYE[kind] || null,
    body: m(body), head: m(head), jaw: m(jaw), eyes: mergeGeometries(eyes, false),
    // the rig faces +Z, so its right side is -X
    armL: m(arm(bareArm === 'L')), armR: m(arm(bareArm === 'R', boss)),
    legL: m(leg(tornLeg === 'L', bareFoot === 'L')), legR: m(leg(tornLeg === 'R', bareFoot === 'R')),
    eye: KIND_EYE[kind] || EYE[v % 5 === 4 ? 2 : v % 2], tilt: (r() - 0.5) * 0.7, limp: r() < 0.5 ? 'L' : 'R', reach: r() < 0.5 ? 'L' : 'R',
  };
}

const cache = {};
export function buildZombieRig(variant, scale = 1, kind = 'walker') {
  const v = ((variant % VARIANTS) + VARIANTS) % VARIANTS, key = `${kind}${v}`;
  const G = cache[key] || (cache[key] = buildVariant(v, kind));
  const mesh = (g, mat = MAT) => new THREE.Mesh(g, mat);
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  // the upper body bends at the hip (SPINE_Y): hunch, flinch; the legs stay planted
  const spine = new THREE.Group(); spine.position.y = SPINE_Y; body.add(spine);
  const torso = mesh(G.body); torso.position.y = -SPINE_Y; spine.add(torso);
  if (G.glow) torso.add(mesh(G.glow, G.glowMat));
  const head = new THREE.Group(); head.position.set(0, 1.56 - SPINE_Y, 0.02); spine.add(head);
  head.add(mesh(G.head)); head.add(mesh(G.eyes, G.eye));
  const jaw = new THREE.Group(); jaw.position.set(0, 0.06, 0.01); head.add(jaw); jaw.add(mesh(G.jaw));
  const armL = new THREE.Group(), armR = new THREE.Group();
  armL.position.set(0.25, 1.41 - SPINE_Y, 0); armR.position.set(-0.25, 1.41 - SPINE_Y, 0);
  armL.add(mesh(G.armL)); armR.add(mesh(G.armR)); spine.add(armL, armR);
  const legL = new THREE.Group(), legR = new THREE.Group();
  legL.position.set(0.1, 0.93, 0); legR.position.set(-0.1, 0.93, 0);
  legL.add(mesh(G.legL)); legR.add(mesh(G.legR)); body.add(legL, legR);
  root.scale.setScalar(scale);
  return { root, body, spine, head, jaw, armL, armR, legL, legR, tilt: G.tilt, limp: G.limp, reach: G.reach };
}
