// The player's avatar: a survivor with a real person's build and face (smooth skin and cloth, flat hard gear),
// built from avatar options (saved in save.avatar; paid options are the shop's OUTFITS).
// Rig (joints you can turn), all facing +Z with the character's right side at -X:
//   root (at the feet) > body (bob, lean, falls) > hips > legL / legR (hip) > kneeL / kneeR
//                                               > spine (waist) > head (neck) > eyes (look), lids (blink)
//                                                 armL / armR (shoulder) > elbowL / elbowR > handL / hand (fist)
//                                               > gunMount (the held gun, placed by the player's pose; the arms reach it by IK)
// Geometry is merged into one mesh per bone (plus the eyes and the lids), vertex coloured, with one shared
// material, and cached per look (the main page rebuilds the avatar on every click while dressing up).
// The head is in survivorHead.js; the geometry kit (lofts, shells, capsules) in meshKit.js.
import * as THREE from 'three';
import { paint, smooth, loft, chain, mg, at, box, cyl, shade, reseed } from './meshKit.js';
import { buildHead } from './survivorHead.js';
import { addRim } from './env/rim.js';

export const AVATAR = {
  frame: { label: 'Body type', options: [{ id: 'a', name: 'Body A' }, { id: 'b', name: 'Body B' }] },
  build: { label: 'Build', options: [{ id: 'broad', name: 'Broad' }, { id: 'slim', name: 'Slim' }] },
  skin: { label: 'Skin', colors: [0xf3d2b3, 0xe8b98f, 0xc98f62, 0xa8704a, 0x7d4f32, 0x5a3622] },
  faceShape: { label: 'Face shape', options: [{ id: 'oval', name: 'Oval' }, { id: 'round', name: 'Round' }, { id: 'square', name: 'Square' }, { id: 'long', name: 'Long' }, { id: 'sharp', name: 'Angular' }] },
  eyeColor: { label: 'Eye colour', colors: [0x3a2414, 0x6a4424, 0x8a6a2a, 0x4e6a38, 0x3c6a96, 0x6e7c84] },
  hair: { label: 'Hair', options: [{ id: 'short', name: 'Short' }, { id: 'buzz', name: 'Buzz' }, { id: 'fade', name: 'Fade' }, { id: 'long', name: 'Long' }, { id: 'ponytail', name: 'Ponytail' }, { id: 'bun', name: 'Bun' }, { id: 'curly', name: 'Curly' }, { id: 'mohawk', name: 'Mohawk' }, { id: 'afro', name: 'Afro' }, { id: 'bald', name: 'Bald' }] },
  hairColor: { label: 'Hair colour', colors: [0x1e1a17, 0x3e2a1c, 0x6a4428, 0xc9a25a, 0x9a3c1e, 0x9a9a9a] },
  face: { label: 'Face', options: [{ id: 'none', name: 'Clean' }, { id: 'stubble', name: 'Stubble' }, { id: 'beard', name: 'Beard' }, { id: 'moustache', name: 'Moustache' }, { id: 'scar', name: 'Scar' }, { id: 'paint', name: 'Face paint' }, { id: 'goatee', name: 'Goatee' }, { id: 'bandage', name: 'Bandage' }] },
  top: { label: 'Top', options: [{ id: 'combat', name: 'Combat shirt' }, { id: 'tshirt', name: 'T-shirt' }, { id: 'jacket', name: 'Jacket' }, { id: 'hoodie', name: 'Hoodie' }, { id: 'field', name: 'Field jacket' }, { id: 'vest', name: 'Sleeveless' }] },
  topColor: { label: 'Top colour', colors: [0xe8742e, 0x2f6fb0, 0x3f7a3a, 0xb8302a, 0x3a3a40, 0xe8e2d0, 0x7a4fa0, 0xd8b030, 0x56603a, 0xa08a62, 0x7a6548, 0x26282a, 0x8a8a62] },
  camo: { label: 'Camo', options: [{ id: 'none', name: 'Plain' }, { id: 'woodland', name: 'Woodland' }, { id: 'desert', name: 'Desert' }, { id: 'urban', name: 'Urban' }, { id: 'tiger', name: 'Tiger stripe' }, { id: 'night', name: 'Night ops' }] },
  pants: { label: 'Trousers', options: [{ id: 'combat', name: 'Combat' }, { id: 'jeans', name: 'Jeans' }, { id: 'cargo', name: 'Cargo' }, { id: 'shorts', name: 'Shorts' }] },
  pantsColor: { label: 'Trouser colour', colors: [0x2f4f80, 0x3a3a40, 0x6a5a3e, 0x4e5e3a, 0x8a7a60, 0x7a2a2a, 0x2a2a2c, 0xa08a62, 0x434d2f] },
  shoes: { label: 'Boots', colors: [0x2a2422, 0x6a4a2e, 0xe8e8e8, 0xb8302a, 0x8a7050, 0x3a3a34] },
  gloves: { label: 'Gloves', options: [{ id: 'fingerless', name: 'Fingerless' }, { id: 'tactical', name: 'Tactical' }, { id: 'none', name: 'None' }] },
  vest: { label: 'Vest', options: [{ id: 'chestrig', name: 'Chest rig' }, { id: 'plate', name: 'Plate carrier' }, { id: 'none', name: 'None' }] },
  vestColor: { label: 'Vest colour', colors: [0x4b5634, 0x7a6548, 0x2a2c2e, 0xa58c64, 0x5a5e62] },
  pack: { label: 'Backpack', options: [{ id: 'daypack', name: 'Day pack' }, { id: 'rucksack', name: 'Rucksack' }, { id: 'radio', name: 'Radio pack' }, { id: 'none', name: 'None' }] },
  hat: { label: 'Hat', options: [{ id: 'none', name: 'None' }, { id: 'cap', name: 'Cap' }, { id: 'beanie', name: 'Beanie' }, { id: 'bandana', name: 'Bandana' }, { id: 'boonie', name: 'Boonie hat' }, { id: 'helmet', name: 'Army helmet' }, { id: 'beret', name: 'Beret' }, { id: 'headset', name: 'Headset' }] },
  extra: { label: 'Extra', options: [{ id: 'none', name: 'None' }, { id: 'glasses', name: 'Glasses' }, { id: 'scarf', name: 'Scarf' }, { id: 'shemagh', name: 'Shemagh' }, { id: 'goggles', name: 'Goggles' }] },
};
// new players start as the island survivor; saves from before keep their own look and get the new
// slots (vest, backpack, gloves, camo; body type, face shape, eye colour) at these defaults
export const DEFAULT_AVATAR = { frame: 'a', build: 'broad', skin: 1, faceShape: 'oval', eyeColor: 1, hair: 'short', hairColor: 1, face: 'stubble', top: 'combat', topColor: 8, camo: 'none', pants: 'combat', pantsColor: 2, shoes: 1, gloves: 'fingerless', vest: 'chestrig', vestColor: 0, pack: 'daypack', hat: 'none', extra: 'none' };

// ready-made looks (each piece is still bought on its own in the shop: a look only dresses you)
export const PRESETS = [
  { id: 'survivor', name: 'Island survivor', group: 'Survival', look: { ...DEFAULT_AVATAR } },
  { id: 'scavenger', name: 'Scavenger', group: 'Survival', look: { top: 'hoodie', topColor: 4, camo: 'none', pants: 'cargo', pantsColor: 2, shoes: 0, gloves: 'fingerless', vest: 'none', pack: 'rucksack', hat: 'beanie', extra: 'scarf' } },
  { id: 'hunter', name: 'Hunter', group: 'Survival', look: { top: 'field', topColor: 10, camo: 'none', pants: 'jeans', pantsColor: 2, shoes: 1, gloves: 'none', vest: 'chestrig', vestColor: 1, pack: 'daypack', hat: 'boonie', extra: 'none' } },
  { id: 'ranger', name: 'Ranger', group: 'Military', look: { top: 'combat', topColor: 8, camo: 'woodland', pants: 'combat', pantsColor: 8, shoes: 0, gloves: 'tactical', vest: 'plate', vestColor: 0, pack: 'radio', hat: 'helmet', extra: 'none' } },
  { id: 'desert', name: 'Desert patrol', group: 'Military', look: { top: 'combat', topColor: 9, camo: 'desert', pants: 'combat', pantsColor: 7, shoes: 4, gloves: 'tactical', vest: 'plate', vestColor: 3, pack: 'daypack', hat: 'boonie', extra: 'shemagh' } },
  { id: 'nightops', name: 'Night ops', group: 'Military', look: { top: 'combat', topColor: 11, camo: 'night', pants: 'combat', pantsColor: 6, shoes: 5, gloves: 'tactical', vest: 'plate', vestColor: 2, pack: 'none', hat: 'headset', extra: 'goggles' } },
];

export function cleanAvatar(a) {
  const out = { ...DEFAULT_AVATAR };
  for (const k of Object.keys(DEFAULT_AVATAR)) {
    const spec = AVATAR[k], v = a && a[k];
    if (spec.options && spec.options.some((o) => o.id === v)) out[k] = v;
    if (spec.colors && Number.isInteger(v) && v >= 0 && v < spec.colors.length) out[k] = v;
  }
  if (a && a.extra === 'backpack' && !a.pack) out.pack = 'daypack'; // older saves had the backpack as an extra
  return out;
}
export function randomAvatar(rand = Math.random) {
  const a = {};
  for (const [k, spec] of Object.entries(AVATAR)) a[k] = spec.options ? spec.options[Math.floor(rand() * spec.options.length)].id : Math.floor(rand() * spec.colors.length);
  return a;
}

// camouflage: each face takes a colour from the pattern by where it is, so patches run across faces
export const CAMO = {
  woodland: [0x4b5634, 0x6b5a3a, 0x2f3426, 0x7a7650],
  desert: [0xc2a878, 0xa48a5e, 0xd8c49a, 0x8a7050],
  urban: [0x8a8c8e, 0x5a5c60, 0xb8bab8, 0x3a3c40],
  tiger: Object.assign([0x5a6a3a, 0x2a2e22, 0x8a8a5a, 0x3e4a2a], { stripes: true }),
  night: [0x2a3040, 0x1a1e28, 0x3a4252, 0x22262e],
};
// the colour of the outfit's sleeves, the gloves and the fingertips (the first-person hands match them)
export function outfitColors(avatar) {
  const A = cleanAvatar(avatar), skin = AVATAR.skin.colors[A.skin];
  const sleeve = A.top === 'vest' || A.top === 'tshirt' ? skin : A.camo !== 'none' ? CAMO[A.camo][0] : AVATAR.topColor.colors[A.topColor];
  const glove = A.gloves === 'tactical' ? 0x2a2a28 : A.gloves === 'fingerless' ? 0x4a3e2e : skin;
  return { sleeve, glove, skin, tips: A.gloves === 'tactical' ? glove : skin, bareSleeve: A.top === 'vest' || A.top === 'tshirt' };
}

// skin and cloth take a soft sheen; the gear is flat-shaded by its own normals
const MAT = addRim(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.74, metalness: 0 }), 0.8);

// joint positions (metres, standing, facing +Z); grip: from the wrist to the middle of the fist
export const SKEL = {
  hip: 0.95, hipX: 0.1, thigh: 0.44, shin: 0.44,
  spine: 1.0, shoulderY: 1.41, shoulderX: 0.205, upper: 0.3, fore: 0.27, grip: 0.06, neck: 1.5,
};
// the eyelids turn about the eyes' centre: open, and shut (a blink, or death)
export const LIDS = { open: -0.55, shut: 0.3 };
// how many triangles one survivor may have at most (the head and the hands are most of it)
export const TRI_BUDGET = 19000;

// one merged mesh per bone, cached per look (least recently used looks are dropped). The head is most of the work
// (about 55 of 100 ms), so it has a cache of its own keyed by what it is made from: a new top, trousers or boots
// reuses it. A geometry is freed only when neither cache holds it any more.
const CACHE = new Map(), HEADS = new Map();
const headParts = (h) => [h.head, h.eyes, h.lids];
const inHeads = (g) => [...HEADS.values()].some((h) => headParts(h).includes(g));
const inLooks = (g) => [...CACHE.values()].some((v) => v.head === g || v.eyes === g || v.lids === g);
function cached(key, make) {
  let v = CACHE.get(key);
  if (v) { CACHE.delete(key); CACHE.set(key, v); return v; }
  v = make(); CACHE.set(key, v);
  if (CACHE.size > 40) { const [k0, old] = CACHE.entries().next().value; CACHE.delete(k0); for (const g of Object.values(old)) if (g && g.dispose && !inHeads(g)) g.dispose(); }
  return v;
}
function cachedHead(key, make) {
  let v = HEADS.get(key);
  if (v) { HEADS.delete(key); HEADS.set(key, v); return v; }
  v = make(); HEADS.set(key, v);
  if (HEADS.size > 24) { const [k0, old] = HEADS.entries().next().value; HEADS.delete(k0); for (const g of headParts(old)) if (!inLooks(g)) g.dispose(); }
  return v;
}
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// the torso's rings (spine space: y up from the waist): half width a, half depth b, front bulge f, back bulge k
function torsoRings(B, wk) {
  const r = B
    ? [[-0.09, 0.15, 0.098], [0, 0.128, 0.094], [0.08, 0.132, 0.1, 0.04], [0.17, 0.148, 0.11, 0.16], [0.25, 0.158, 0.116, 0.3, 0.03], [0.31, 0.162, 0.112, 0.18, 0.05], [0.365, 0.164, 0.102, 0, 0.04], [0.405, 0.142, 0.088], [0.44, 0.098, 0.068], [0.465, 0.058, 0.054]]
    : [[-0.09, 0.15, 0.1], [0, 0.142, 0.098], [0.1, 0.15, 0.104], [0.2, 0.162, 0.112, 0.08], [0.28, 0.172, 0.118, 0.12, 0.04], [0.34, 0.178, 0.116, 0.08, 0.06], [0.385, 0.176, 0.104, 0, 0.04], [0.42, 0.152, 0.088], [0.448, 0.105, 0.07], [0.47, 0.064, 0.058]];
  return r.map(([y, a, b, f = 0, k = 0], i) => ({ y, a: a * (i < r.length - 2 ? wk : 1), b, f, k, z: -0.004 }));
}
// the torso's surface in front of (and behind) the middle at height y: where gear sits
const ringAt = (R, y) => { for (let i = 1; i < R.length; i++) if (y <= R[i].y) { const t = (y - R[i - 1].y) / (R[i].y - R[i - 1].y), a = R[i - 1], b = R[i]; return { a: a.a + (b.a - a.a) * t, front: a.b * (1 + a.f) + (b.b * (1 + b.f) - a.b * (1 + a.f)) * t, back: a.b * (1 + a.k) + (b.b * (1 + b.k) - a.b * (1 + a.k)) * t }; } const L = R[R.length - 1]; return { a: L.a, front: L.b, back: L.b }; };

// the hand is moved so the hole of the fist sits just in front of the forearm's line, where the IK puts the grip
const HAND_SHIFT = { y: 0.006, z: -0.015 };
// a hand in elbow space (the wrist at -fore), fingers curled round a grip across the palm (+Z is the palm side).
// side: +1 left hand, -1 right hand; the thumb is on the -side side. skinC, gloveC: what covers the palm and the
// fingers (fingerless gloves leave the last two joints bare)
function handGeo(side, skin, glove, kind, slimK) {
  const parts = [], w = slimK, wy = -SKEL.fore;
  const palmC = kind === 'none' ? skin : glove, tipC = kind === 'tactical' ? glove : skin, baseC = kind === 'none' ? skin : glove;
  parts.push(smooth(loft([{ y: wy + 0.005, a: 0.026 * w, b: 0.017 }, { y: wy - 0.025, a: 0.035 * w, b: 0.018, f: 0.1 }, { y: wy - 0.062, a: 0.04 * w, b: 0.016, f: 0.15 }, { y: wy - 0.078, a: 0.038 * w, b: 0.014 }], 10).translate(0, 0, -0.002), palmC, 0.02));
  if (kind !== 'none') parts.push(smooth(loft([{ y: wy + 0.012, a: 0.031 * w, b: 0.024 }, { y: wy - 0.008, a: 0.031 * w, b: 0.024 }], 10), shade(glove, 0.8), 0.02)); // cuff
  // fingers: index (by the thumb) to little; each three joints curling forward round the grip
  const F = [[0.028, 0.02, 0.016, -0.08, 0.0083], [0.031, 0.022, 0.017, -0.083, 0.0085], [0.029, 0.021, 0.016, -0.081, 0.0081], [0.023, 0.016, 0.014, -0.075, 0.0072]];
  const curl = [1.45, 1.28, 0.95];
  F.forEach(([l1, l2, l3, y0, r], i) => {
    const x = -side * (0.027 - i * 0.018) * w;
    let p = V(x, wy + y0, 0.002), c = 0; const pts = [p];
    [l1, l2, l3].forEach((L, j) => { c += curl[j]; p = p.clone().add(V(0, -Math.cos(c) * L, Math.sin(c) * L)); pts.push(p); });
    parts.push(smooth(chain([pts[0], pts[1]], [r, r * 0.95], 5), baseC, 0.02));
    parts.push(smooth(chain([pts[1], pts[2], pts[3]], [r * 0.95, r * 0.88, r * 0.8], 5), tipC, 0.02));
    if (kind === 'tactical') parts.push(paint(at(box(0.017 * w, 0.01, 0.012), x, wy + y0 - 0.002, -0.006), 0x3e3e38, 0)); // knuckle pad
  });
  const t0 = V(-side * 0.024 * w, wy - 0.02, 0.006), t1 = V(-side * 0.037 * w, wy - 0.043, 0.026), t2 = V(-side * 0.025 * w, wy - 0.058, 0.041), t3 = V(-side * 0.01 * w, wy - 0.064, 0.046);
  parts.push(smooth(chain([t0, t1], [0.0115, 0.0098], 6), baseC, 0.02), smooth(chain([t1, t2, t3], [0.0098, 0.0088, 0.0078], 5), tipC, 0.02));
  for (const g of parts) g.translate(0, HAND_SHIFT.y, HAND_SHIFT.z);
  return parts;
}

function makeGeometry(A) {
  reseed(7);
  const S = SKEL, B = A.frame === 'b', slim = A.build === 'slim';
  const wk = (slim ? 0.9 : 1) * (B ? 0.94 : 1), hk = B ? 1.07 : 1, lk = slim ? 0.92 : 1, ak = (slim ? 0.9 : 1) * (B ? 0.86 : 1);
  const skin = AVATAR.skin.colors[A.skin], hairC = AVATAR.hairColor.colors[A.hairColor], eyeC = AVATAR.eyeColor.colors[A.eyeColor];
  const topBase = AVATAR.topColor.colors[A.topColor], pantsBase = AVATAR.pantsColor.colors[A.pantsColor], boot = AVATAR.shoes.colors[A.shoes];
  const camo = A.camo !== 'none' ? CAMO[A.camo] : null;
  const top = camo || topBase, pants = camo && A.pants !== 'jeans' ? camo : pantsBase;
  const topD = shade(camo ? camo[0] : topBase, 0.72), pantsD = shade(camo ? camo[2] : pantsBase, 0.75);
  const vestC = AVATAR.vestColor.colors[A.vestColor], vestD = shade(vestC, 0.75);
  const webbing = shade(vestC, 0.6), strap = A.vest === 'none' ? 0x3e3428 : webbing;
  const gloveC = A.gloves === 'tactical' ? 0x2a2a28 : 0x4a3e2e;
  const longSleeve = ['jacket', 'hoodie', 'field'].includes(A.top), rolled = A.top === 'combat', bare = A.top === 'vest', tee = A.top === 'tshirt';
  const hatOn = ['cap', 'beanie', 'boonie', 'helmet', 'beret'].includes(A.hat);
  const cloth = (g, c, vary = 0.025) => smooth(g, c, vary, true); // cloth: soft shading, crisp camo patches

  // ---------------- torso (spine space: origin at the waist, y up)
  const sy = S.spine, T = [], TR = torsoRings(B, wk), at$ = (y) => ringAt(TR, y);
  T.push(cloth(loft(TR, 18, { wr: 0.012, wf: 7 }), top));
  T.push(smooth(loft([{ y: 0.43, a: 0.057, b: 0.054, z: -0.006 }, { y: 0.49, a: 0.054, b: 0.052, z: -0.004 }, { y: 0.56, a: 0.05, b: 0.05 }], 12), shade(skin, 0.97), 0.015)); // neck
  const frontOf = (y, out = 0) => at$(y).front - 0.004 + out, backOf = (y, out = 0) => -at$(y).back - 0.004 - out;
  if (A.top === 'combat') { T.push(cloth(loft([{ y: 0.438, a: 0.074, b: 0.07 }, { y: 0.485, a: 0.068, b: 0.064 }], 12, { cap: false }), topD)); for (const x of [-0.13, 0.13]) T.push(paint(at(box(0.05, 0.08, 0.1), x * wk, 0.385, 0.0), topD)); } // collar, shoulder pockets
  if (A.top === 'jacket' || A.top === 'field') {
    for (const y of [0.06, 0.16, 0.26, 0.35]) T.push(paint(at(box(0.012, 0.1, 0.008), 0, y, frontOf(y, 0.004)), 0x8a8a84, 0)); // zip
    T.push(cloth(loft([{ y: 0.43, a: 0.08, b: 0.074 }, { y: 0.5, a: 0.07, b: 0.066 }], 12, { cap: false }), topD)); // collar
  }
  if (A.top === 'field') { for (const x of [-0.09, 0.09]) T.push(paint(at(box(0.1, 0.1, 0.022), x * wk, 0.3, frontOf(0.3, 0.008)), topD)); T.push(cloth(loft([{ y: -0.02, a: at$(0).a + 0.014, b: 0.112 }, { y: -0.13, a: at$(0).a + 0.03, b: 0.122 }], 16, { cap: false }), top)); } // pockets, skirt over the hips
  if (A.top === 'hoodie') { T.push(cloth(at(new THREE.TorusGeometry(0.085, 0.036, 6, 12, Math.PI), 0, 0.465, -0.05, 0, 0, Math.PI), top)); T.push(paint(at(box(0.2, 0.1, 0.02), 0, 0.1, frontOf(0.1, 0.008)), topD)); }
  // vest: a carrier that wraps the chest, its pouches on the front
  if (A.vest === 'plate' || A.top === 'vest') {
    const vc = A.vest === 'plate' ? vestC : 0x4e5a3a, vd = shade(vc, 0.75);
    const rings = [0.08, 0.14, 0.24, 0.33, 0.385].map((y) => { const r = at$(y); return { y, a: r.a + 0.016, b: (r.front + r.back) / 2 + 0.022, z: (r.front - r.back) / 2 }; });
    T.push(cloth(loft(rings, 18), vc, 0.03));
    for (const x of [-0.17, 0.17]) T.push(paint(at(box(0.07, 0.03, 0.2), x * wk, 0.42, 0), vd)); // shoulder pads
    const fz = (y) => rings[2].z + rings[2].b;
    for (let i = 0; i < 3; i++) T.push(paint(at(box(0.075, 0.12, 0.05), (i - 1) * 0.085 * wk, 0.16, fz(0.16) + 0.018), vd), paint(at(box(0.077, 0.02, 0.055), (i - 1) * 0.085 * wk, 0.225, fz(0.16) + 0.02), shade(vc, 0.6))); // magazine pouches
    T.push(paint(at(box(0.12, 0.07, 0.035), 0.06 * wk, 0.32, fz(0.32) + 0.01), vd)); // admin pouch
  } else if (A.vest === 'chestrig') {
    for (let i = 0; i < 3; i++) T.push(paint(at(box(0.07, 0.13, 0.05), (i - 1) * 0.08 * wk, 0.17, frontOf(0.17, 0.026)), vestC), paint(at(box(0.072, 0.02, 0.055), (i - 1) * 0.08 * wk, 0.24, frontOf(0.17, 0.028)), vestD));
    T.push(paint(at(box(0.27 * wk, 0.03, 0.03), 0, 0.25, frontOf(0.25, 0.01)), webbing));
    T.push(paint(at(box(0.07, 0.09, 0.045), -0.13 * wk, 0.3, frontOf(0.3, 0.012)), vestD)); // radio pouch
  }
  // straps over the shoulders (vest harness or backpack straps)
  if (A.vest !== 'none' || A.pack !== 'none') for (const x of [-0.088, 0.088]) {
    const fy = 0.27, by = 0.29, f = A.vest === 'plate' || A.top === 'vest' ? frontOf(fy, 0.03) : frontOf(fy, 0.006);
    T.push(paint(at(box(0.045, 0.32, 0.012), x * wk, fy, f, -0.05), strap), paint(at(box(0.045, 0.03, 0.19), x * wk, 0.437, 0), strap), paint(at(box(0.045, 0.3, 0.012), x * wk, by, backOf(by, 0.004), 0.05), strap));
  }
  // backpack
  const packZ = (y, d) => backOf(y, d / 2 + 0.006);
  if (A.pack === 'daypack') {
    const pc = 0x5a4a32, pd = shade(pc, 0.78);
    T.push(cloth(at(box(0.3 * wk, 0.38, 0.15), 0, 0.24, packZ(0.24, 0.15)), pc), paint(at(box(0.26 * wk, 0.13, 0.05), 0, 0.13, packZ(0.24, 0.15) - 0.09), pd), paint(at(box(0.3 * wk, 0.06, 0.16), 0, 0.44, packZ(0.24, 0.15)), pd));
  } else if (A.pack === 'rucksack') {
    const pc = 0x4e5434, pd = shade(pc, 0.75), z = packZ(0.2, 0.22);
    T.push(cloth(at(box(0.36 * wk, 0.5, 0.22), 0, 0.2, z), pc), paint(at(box(0.3 * wk, 0.16, 0.06), 0, 0.1, z - 0.13), pd));
    T.push(smooth(at(cyl(0.07, 0.07, 0.42, 10), 0, 0.5, z, 0, 0, Math.PI / 2), 0x6a6a5a, 0.03)); // bedroll
    for (const x of [-0.2, 0.2]) T.push(smooth(at(cyl(0.035, 0.035, 0.16, 8), x * wk, 0.08, z), 0x3a4a5a, 0.02)); // bottles
  } else if (A.pack === 'radio') {
    const pc = 0x3a3e30, z = packZ(0.25, 0.16);
    T.push(paint(at(box(0.3 * wk, 0.34, 0.16), 0, 0.25, z), pc), paint(at(box(0.18, 0.1, 0.02), 0, 0.3, z - 0.09), 0x22241e));
    T.push(paint(at(cyl(0.006, 0.008, 0.62, 5), 0.11, 0.68, z - 0.04, -0.12), 0x1e1e1e), paint(at(box(0.05, 0.1, 0.04), -0.12 * wk, 0.36, z + 0.01), 0x22241e)); // antenna, handset
  }
  if (A.extra === 'scarf') T.push(cloth(at(new THREE.TorusGeometry(0.072, 0.03, 7, 14), 0, 0.47, 0.004, Math.PI / 2), 0xb8302a));
  if (A.extra === 'shemagh') { T.push(cloth(at(new THREE.TorusGeometry(0.076, 0.036, 7, 14), 0, 0.47, 0.004, Math.PI / 2), CAMO.desert)); T.push(cloth(at(box(0.12, 0.1, 0.03), 0, 0.38, frontOf(0.38, 0.018), -0.3), 0xc8b48c)); }

  // ---------------- hips: pelvis, belt, pouches, knife (hips space: origin at the hip joint height)
  const H = [], hip = [[0.11, 0.15], [0.05, 0.157], [-0.02, 0.16], [-0.07, 0.142], [-0.105, 0.1]].map(([y, a], i) => ({ y, a: a * hk * (slim ? 0.94 : 1), b: [0.1, 0.104, 0.102, 0.092, 0.072][i], k: i === 2 ? 0.08 : 0, z: -0.004 }));
  H.push(cloth(loft(hip, 16, { wr: 0.008, wf: 6 }), pants));
  const bw = hip[1].a + 0.012;
  H.push(smooth(loft([{ y: 0.07, a: bw, b: 0.112 }, { y: 0.115, a: bw, b: 0.112 }], 16), 0x2e2820, 0.03)); // belt
  H.push(paint(at(box(0.05, 0.04, 0.012), 0, 0.093, 0.118), 0x8a8a80)); // buckle
  for (const [x, z, w] of [[0.14, 0.06, 0.06], [0.11, -0.09, 0.07], [-0.12, -0.08, 0.06]]) H.push(paint(at(box(w, 0.08, 0.05), x * hk, 0.05, z + Math.sign(z) * 0.03), A.vest === 'none' ? 0x4a3c2a : vestD)); // utility pouches
  H.push(paint(at(box(0.03, 0.16, 0.05), 0.165 * hk, 0.01, 0.07, 0, 0, 0.12), 0x2a2622)); // knife sheath

  // ---------------- legs (thigh in leg space, shin and boot in knee space)
  const legGeo = (side) => {
    const th = [], sh = [], pk = A.pants, l = lk * (B ? 1.02 : 1);
    const thighRings = (out) => [[0.07, 0.09, 0.098], [0, 0.087, 0.095], [-0.1, 0.081, 0.088, 0.06], [-0.22, 0.073, 0.078, 0.05], [-0.34, 0.063, 0.066], [-0.45, 0.058, 0.061]].map(([y, a, b, f = 0]) => ({ y, a: a * l + out, b: b * l + out, f, x: -side * 0.006 }));
    if (pk === 'shorts') {
      th.push(smooth(loft(thighRings(-0.004), 12), skin, 0.015));
      th.push(cloth(loft(thighRings(0.006).slice(0, 4).concat([{ y: -0.3, a: 0.074 * l + 0.008, b: 0.076 * l + 0.008 }]), 12, { wr: 0.01, wf: 5 }), pants));
    } else th.push(cloth(loft(thighRings(0), 12, { wr: 0.012, wf: 5 }), pants));
    if (pk === 'cargo' || pk === 'combat') th.push(paint(at(box(0.03, 0.13, 0.12), side * 0.085 * l, -0.24, 0.0), pantsD), paint(at(box(0.032, 0.02, 0.125), side * 0.087 * l, -0.17, 0.0), shade(camo ? camo[1] : pantsBase, 0.6))); // thigh pockets
    if (pk === 'combat' && side < 0) th.push(paint(at(box(0.05, 0.16, 0.09), -0.1 * l, -0.17, 0.02), 0x2a2622), paint(at(box(0.05, 0.03, 0.1), -0.1 * l, -0.05, 0.02), 0x2a2622)); // drop-leg holster
    const tuck = pk === 'combat' || pk === 'cargo'; // trousers tucked into the boots
    const shinRings = (out) => [[0.03, 0.058, 0.062], [-0.08, 0.057, 0.062, 0, 0.14], [-0.2, 0.05, 0.053, 0, 0.05], [-0.3, 0.043, 0.044], [-0.37, 0.04, 0.041]].map(([y, a, b, f = 0, k = 0]) => ({ y, a: a * l + out, b: b * l + out, f, k }));
    const knee = (c, out) => smooth(at(new THREE.SphereGeometry(0.06 * l + out, 8, 6), 0, 0, 0.004), c, 0.015, Array.isArray(c));
    if (pk === 'shorts') { sh.push(smooth(loft(shinRings(0), 12), skin, 0.015), knee(skin, 0), smooth(loft([{ y: -0.26, a: 0.046, b: 0.047 }, { y: -0.34, a: 0.045, b: 0.046 }], 10), 0xd8d4c8, 0.02)); } // socks
    else sh.push(cloth(loft(shinRings(0.004), 12, { wr: 0.012, wf: 5 }), pants), knee(pants, 0.004));
    if (pk === 'combat') sh.push(paint(at(box(0.11, 0.12, 0.04), 0, -0.04, 0.064 * l + 0.012), 0x2a2a28)); // knee pad
    // boots: shaft, upper, rounded toe, laces, sole
    const by = -S.shin;
    sh.push(smooth(loft([{ y: by + (tuck ? 0.26 : 0.2), a: 0.062, b: 0.064 }, { y: by + 0.1, a: 0.06, b: 0.066 }, { y: by - 0.02, a: 0.056, b: 0.07 }], 12), boot, 0.03));
    sh.push(paint(at(box(0.108, 0.08, 0.16), 0, by + 0.0, 0.04), boot));
    sh.push(smooth(at(new THREE.SphereGeometry(1, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.55).scale(0.056, 0.05, 0.07), 0, by - 0.03, 0.11), shade(boot, 0.9), 0.02)); // toe
    for (let i = 0; i < 3; i++) sh.push(paint(at(box(0.07, 0.008, 0.012), 0, by + 0.06 + i * 0.04, 0.07 + (i < 1 ? 0.025 : 0)), shade(boot, 1.5), 0));
    sh.push(paint(at(box(0.122, 0.034, 0.28), 0, by - 0.055, 0.05), 0x1a1816, 0));
    return { thigh: mg(th), shin: mg(sh) };
  };

  // ---------------- arms (upper arm in shoulder space, forearm and hand in elbow space)
  const skinA = (g) => smooth(g, skin, 0.015);
  const armGeo = (side) => {
    const up = [], fo = [], a = ak;
    const upperRings = (out) => [[0.028, 0.024, 0.024], [0.005, 0.05, 0.048], [-0.04, 0.056, 0.054, 0.05], [-0.12, 0.05, 0.05, 0.1], [-0.2, 0.045, 0.046, 0.05], [-0.29, 0.042, 0.042], [-0.31, 0.041, 0.041]].map(([y, aa, b, f = 0]) => ({ y, a: aa * a + out, b: b * a + out, f, x: side * 0.004 }));
    const deltoid = (c, out) => smooth(at(new THREE.SphereGeometry(0.053 * a + out, 10, 7), side * 0.004, -0.014, 0), c, 0.02, Array.isArray(c));
    if (bare) up.push(skinA(loft(upperRings(0), 12)), deltoid(skin, 0));
    else if (tee) { up.push(skinA(loft(upperRings(0), 12))); up.push(cloth(loft(upperRings(0.008).slice(1, 4).concat([{ y: -0.14, a: 0.056 * a + 0.009, b: 0.056 * a + 0.009 }]), 12, { wr: 0.02, wf: 4 }), top), deltoid(top, 0.008)); }
    else { up.push(cloth(loft(upperRings(0.005), 12, { wr: 0.02, wf: 4 }), top), deltoid(top, 0.005)); }
    if (rolled) up.push(cloth(loft([{ y: -0.2, a: 0.056 * a, b: 0.056 * a }, { y: -0.25, a: 0.056 * a, b: 0.056 * a }], 12), topD)); // rolled sleeve
    if (A.vest === 'plate' && !bare) up.push(paint(at(box(0.012, 0.06, 0.07), side * 0.06 * a, -0.08, 0), shade(vestC, 0.8))); // shoulder patch
    // forearm: the elbow, the muscle by it, a narrow wrist
    const foreRings = (out) => [[0.01, 0.045, 0.045], [-0.05, 0.05, 0.047, 0.04], [-0.13, 0.043, 0.038], [-0.22, 0.034, 0.028], [-0.26, 0.031, 0.026], [-0.275, 0.03, 0.025]].map(([y, aa, b, f = 0]) => ({ y, a: aa * a + out, b: b * a + out, f }));
    const elbow = (c, out) => smooth(at(new THREE.SphereGeometry(0.044 * a + out, 8, 6), 0, 0.0, 0), c, 0.02, Array.isArray(c));
    fo.push(skinA(loft(foreRings(0), 12)));
    if (longSleeve) { fo.push(cloth(loft(foreRings(0.006).slice(0, 4).concat([{ y: -0.235, a: 0.036 * a + 0.006, b: 0.031 * a + 0.006 }]), 12, { wr: 0.02, wf: 4 }), top), elbow(top, 0.006)); fo.push(cloth(loft([{ y: -0.225, a: 0.041 * a, b: 0.036 * a }, { y: -0.25, a: 0.04 * a, b: 0.035 * a }], 12), topD)); }
    else if (rolled || tee || bare) fo.push(elbow(rolled ? skin : skin, 0));
    // hand: palm, five fingers curled round a grip, gloved or bare
    fo.push(...handGeo(side, skin, gloveC, A.gloves, B ? 0.92 : slim ? 0.96 : 1));
    return { upper: mg(up), fore: mg(fo) };
  };

  // ---------------- head (neck space)
  // the top's colour and the camo reach the head only through a hat (the cap takes the top's colour)
  const headKey = JSON.stringify([A.frame, A.faceShape, A.hair, A.face, A.hat, A.extra, skin, hairC, eyeC, hatOn, hatOn ? camo : 0, A.hat === 'cap' ? topBase : 0]);
  const hd = cachedHead(headKey, () => { const h = buildHead(A, { skin, hairC, eyeC, hatOn, camo, topBase }); return { head: mg(h.head), eyes: mg(h.eyes), lids: mg(h.lids), eye: h.eye }; });

  const L = legGeo(1), Rg = legGeo(-1), AL = armGeo(1), AR = armGeo(-1);
  return { torso: mg(T), hips: mg(H), head: hd.head, eyes: hd.eyes, lids: hd.lids, eye: hd.eye, thighL: L.thigh, shinL: L.shin, thighR: Rg.thigh, shinR: Rg.shin, upperL: AL.upper, foreL: AL.fore, upperR: AR.upper, foreR: AR.fore };
}

// triangles in one survivor of this look (the budget check in the tests)
export function triangles(avatar) {
  const G = cached(JSON.stringify(cleanAvatar(avatar)), () => makeGeometry(cleanAvatar(avatar)));
  let n = 0; for (const g of Object.values(G)) if (g && g.isBufferGeometry) n += (g.index ? g.index.count : g.attributes.position.count) / 3;
  return n;
}

export function buildSurvivorRig(avatar, o = {}) {
  const A = cleanAvatar(avatar), S = SKEL;
  const G = cached(JSON.stringify(A), () => makeGeometry(A));
  const meshes = [];
  const mesh = (g, parent) => { const m = new THREE.Mesh(g, MAT); m.castShadow = !!o.shadow; parent.add(m); meshes.push(m); return m; };
  const wk = (A.build === 'slim' ? 0.9 : 1) * (A.frame === 'b' ? 0.94 : 1);
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const hips = new THREE.Group(); hips.position.y = S.hip; body.add(hips); mesh(G.hips, hips);
  const legL = new THREE.Group(), legR = new THREE.Group(), kneeL = new THREE.Group(), kneeR = new THREE.Group();
  legL.position.set(S.hipX, 0, 0); legR.position.set(-S.hipX, 0, 0); hips.add(legL, legR);
  kneeL.position.y = -S.thigh; kneeR.position.y = -S.thigh; legL.add(kneeL); legR.add(kneeR);
  mesh(G.thighL, legL); mesh(G.thighR, legR); mesh(G.shinL, kneeL); mesh(G.shinR, kneeR);
  const spine = new THREE.Group(); spine.position.y = S.spine; body.add(spine); mesh(G.torso, spine);
  const head = new THREE.Group(); head.position.set(0, S.neck - S.spine, 0.005); spine.add(head); mesh(G.head, head);
  const eyes = new THREE.Group(); head.add(eyes); mesh(G.eyes, eyes);
  const lids = new THREE.Group(); lids.position.set(0, G.eye.y, G.eye.z); lids.rotation.x = LIDS.open; head.add(lids); const lm = mesh(G.lids, lids); lm.castShadow = false;
  const arm = (side) => {
    const sh = new THREE.Group(); sh.position.set(side * (S.shoulderX * wk - 0.008), S.shoulderY - S.spine, 0); spine.add(sh);
    const el = new THREE.Group(); el.position.y = -S.upper; sh.add(el);
    const hd = new THREE.Group(); hd.position.set(0, -S.fore - S.grip, 0); el.add(hd); // the middle of the fist
    mesh(side > 0 ? G.upperL : G.upperR, sh); mesh(side > 0 ? G.foreL : G.foreR, el);
    return [sh, el, hd];
  };
  const [armL, elbowL, handL] = arm(1), [armR, elbowR, hand] = arm(-1);
  const gunMount = new THREE.Group(); body.add(gunMount); // placed in body space by the player's pose; both hands reach for it
  return { root, body, hips, spine, head, eyes, lids, armL, armR, elbowL, elbowR, handL, hand, legL, legR, kneeL, kneeR, gunMount, meshes, avatar: A, wk };
}

// geometry is cached and shared between rigs of the same look, so there is nothing to free per rig
export function disposeRig(rig) { rig.root.removeFromParent(); }
