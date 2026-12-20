// The player's avatar: a low-poly military survivor in the same flat-shaded style as the island,
// built from avatar options (saved in save.avatar; paid options are the shop's OUTFITS).
// Rig (joints you can turn), all facing +Z with the character's right side at -X:
//   root (at the feet) > body (bob, lean, falls) > hips > legL / legR (hip) > kneeL / kneeR
//                                               > spine (waist) > head (neck), armL / armR (shoulder)
//                                                 > elbowL / elbowR > handL / hand (fist)
//                                               > gunMount (the held gun, placed by the player's pose; the arms reach it by IK)
// Geometry is merged into one mesh per bone, vertex coloured, with one shared material, and cached per
// look (the main page rebuilds the avatar on every click while dressing up).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const AVATAR = {
  build: { label: 'Body', options: [{ id: 'broad', name: 'Broad' }, { id: 'slim', name: 'Slim' }] },
  skin: { label: 'Skin', colors: [0xf3d2b3, 0xe8b98f, 0xc98f62, 0xa8704a, 0x7d4f32, 0x5a3622] },
  hair: { label: 'Hair', options: [{ id: 'short', name: 'Short' }, { id: 'buzz', name: 'Buzz' }, { id: 'long', name: 'Long' }, { id: 'ponytail', name: 'Ponytail' }, { id: 'curly', name: 'Curly' }, { id: 'mohawk', name: 'Mohawk' }, { id: 'afro', name: 'Afro' }, { id: 'bald', name: 'Bald' }] },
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
// slots (vest, backpack, gloves, camo) at these defaults
export const DEFAULT_AVATAR = { build: 'broad', skin: 1, hair: 'short', hairColor: 1, face: 'stubble', top: 'combat', topColor: 8, camo: 'none', pants: 'combat', pantsColor: 2, shoes: 1, gloves: 'fingerless', vest: 'chestrig', vestColor: 0, pack: 'daypack', hat: 'none', extra: 'none' };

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
  tiger: [0x5a6a3a, 0x2a2e22, 0x8a8a5a, 0x3e4a2a],
  night: [0x2a3040, 0x1a1e28, 0x3a4252, 0x22262e],
};
// the colour of the outfit's sleeves and of the gloves (the first-person hands match them)
export function outfitColors(avatar) {
  const A = cleanAvatar(avatar), skin = AVATAR.skin.colors[A.skin];
  const sleeve = A.top === 'vest' || A.top === 'tshirt' ? skin : A.camo !== 'none' ? CAMO[A.camo][0] : AVATAR.topColor.colors[A.topColor];
  const glove = A.gloves === 'tactical' ? 0x2a2a28 : A.gloves === 'fingerless' ? 0x4a3e2e : skin;
  return { sleeve, glove, skin, bareSleeve: A.top === 'vest' || A.top === 'tshirt' };
}
const hash3 = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };

const MAT = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
const C = new THREE.Color();
let seed = 1; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; // looks the same every build
// paint(geometry, colour or camo pattern, shade): flat colour per face with a little variation
function paint(g, hex, shade = 0.05) {
  const out = g.index ? g.toNonIndexed() : g;
  if (out !== g) g.dispose();
  const p = out.attributes.position, cols = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i += 3) {
    let h = hex;
    if (Array.isArray(hex)) { // camo
      const cx = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3, cy = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3, cz = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3;
      const k = hex === CAMO.tiger ? Math.floor(cy * 14 + Math.sin(cx * 9) * 1.5) : Math.floor(cx * 9) * 7 + Math.floor(cy * 8) * 13 + Math.floor(cz * 9) * 3;
      h = hex[Math.floor(hash3(k, k * 0.37, 1.3) * hex.length)];
    }
    C.setHex(h).multiplyScalar(1 - shade + rnd() * shade * 2);
    for (let k = 0; k < 3; k++) { cols[(i + k) * 3] = C.r; cols[(i + k) * 3 + 1] = C.g; cols[(i + k) * 3 + 2] = C.b; }
  }
  out.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  if (out.attributes.uv) out.deleteAttribute('uv');
  out.computeVertexNormals();
  return out;
}
const at = (g, x, y, z, rx = 0, ry = 0, rz = 0) => { g.rotateX(rx); g.rotateY(ry); g.rotateZ(rz); g.translate(x, y, z); return g; };
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt, rb, h, s = 8, hs = 1) => new THREE.CylinderGeometry(rt, rb, h, s, hs);
// a limb hanging down from its joint (y 0 to -len)
const limb = (rt, rb, len, segs = 8, hs = 2) => { const g = new THREE.CylinderGeometry(rt, rb, len, segs, hs); g.translate(0, -len / 2, 0); return g; };
const shade = (hex, k) => new THREE.Color(hex).multiplyScalar(k).getHex();

// joint positions (metres, standing, facing +Z); grip: from the wrist to the middle of the fist
export const SKEL = {
  hip: 0.95, hipX: 0.1, thigh: 0.44, shin: 0.44,
  spine: 1.0, shoulderY: 1.41, shoulderX: 0.205, upper: 0.3, fore: 0.27, grip: 0.04, neck: 1.5,
};

// one merged mesh per bone, cached per look (least recently used looks are dropped)
const CACHE = new Map();
function cached(key, make) {
  let v = CACHE.get(key);
  if (v) { CACHE.delete(key); CACHE.set(key, v); return v; }
  v = make(); CACHE.set(key, v);
  if (CACHE.size > 40) { const [k0, old] = CACHE.entries().next().value; CACHE.delete(k0); for (const g of Object.values(old)) g.dispose(); }
  return v;
}
const mg = (list) => { const g = mergeGeometries(list, false); for (const x of list) x.dispose(); g.computeBoundingSphere(); return g; };

function makeGeometry(A) {
  seed = 7;
  const S = SKEL, slim = A.build === 'slim', wk = slim ? 0.9 : 1; // width factor
  const skin = AVATAR.skin.colors[A.skin], hairC = AVATAR.hairColor.colors[A.hairColor];
  const topBase = AVATAR.topColor.colors[A.topColor], pantsBase = AVATAR.pantsColor.colors[A.pantsColor], boot = AVATAR.shoes.colors[A.shoes];
  const camo = A.camo !== 'none' ? CAMO[A.camo] : null;
  const top = camo || topBase, pants = camo && A.pants !== 'jeans' ? camo : pantsBase;
  const topD = shade(camo ? camo[0] : topBase, 0.72), pantsD = shade(camo ? camo[2] : pantsBase, 0.75);
  const vestC = AVATAR.vestColor.colors[A.vestColor], vestD = shade(vestC, 0.75);
  const webbing = shade(vestC, 0.6), strap = A.vest === 'none' ? 0x3e3428 : webbing;
  const gloveC = A.gloves === 'tactical' ? 0x2a2a28 : 0x4a3e2e;
  const longSleeve = ['jacket', 'hoodie', 'field'].includes(A.top), rolled = A.top === 'combat', bare = A.top === 'vest';
  const hatOn = ['cap', 'beanie', 'boonie', 'helmet'].includes(A.hat);

  // ---------------- torso (spine space: origin at the waist, y up)
  const sy = S.spine, T = [];
  const tw = 0.175 * wk, cw = 0.205 * wk; // waist and chest half widths
  T.push(paint(at(cyl(cw, tw, 0.42, 10, 3).scale(1, 1, 0.62), 0, 1.22 - sy, 0), top)); // torso
  T.push(paint(at(box(cw * 2 + 0.02, 0.09, 0.2), 0, 1.415 - sy, -0.005), top)); // shoulders
  T.push(paint(at(cyl(0.052, 0.06, 0.1, 8), 0, 1.47 - sy, 0.0), skin)); // neck
  if (A.top === 'jacket' || A.top === 'field') { T.push(paint(at(box(0.012, 0.36, 0.012), 0, 1.22 - sy, 0.132), 0x8a8a84)); T.push(paint(at(box(0.17, 0.06, 0.17), 0, 1.465 - sy, 0.01), topD)); } // zip, collar
  if (A.top === 'field') { for (const x of [-0.09, 0.09]) T.push(paint(at(box(0.1, 0.1, 0.03), x * wk, 1.3 - sy, 0.13), topD)); T.push(paint(at(cyl(tw + 0.012, tw + 0.03, 0.14, 10).scale(1, 1, 0.66), 0, 0.92 - sy, 0), top)); } // pockets, skirt over the hips
  if (A.top === 'hoodie') { T.push(paint(at(new THREE.TorusGeometry(0.09, 0.045, 5, 9, Math.PI), 0, 1.47 - sy, -0.075, 0, 0, Math.PI), top)); T.push(paint(at(box(0.2, 0.1, 0.03), 0, 1.1 - sy, 0.13), topD)); }
  if (A.top === 'combat') { T.push(paint(at(box(0.15, 0.05, 0.16), 0, 1.465 - sy, 0.02), topD)); for (const x of [-0.12, 0.12]) T.push(paint(at(box(0.05, 0.08, 0.1), x * wk, 1.39 - sy, 0.0), topD)); } // collar, shoulder pockets
  // vest
  if (A.vest === 'plate' || A.top === 'vest') {
    const vc = A.vest === 'plate' ? vestC : 0x4e5a3a, vd = shade(vc, 0.75);
    T.push(paint(at(box(0.3 * wk, 0.32, 0.07), 0, 1.24 - sy, 0.115), vc), paint(at(box(0.3 * wk, 0.32, 0.06), 0, 1.24 - sy, -0.12), vc)); // front and back plates
    T.push(paint(at(cyl(cw + 0.025, tw + 0.03, 0.16, 10).scale(1, 1, 0.66), 0, 1.12 - sy, 0), vd)); // cummerbund
    for (const x of [-0.17, 0.17]) T.push(paint(at(box(0.07, 0.03, 0.2), x * wk, 1.43 - sy, 0), vd)); // shoulder pads
    for (let i = 0; i < 3; i++) T.push(paint(at(box(0.075, 0.12, 0.05), (i - 1) * 0.085 * wk, 1.16 - sy, 0.17), vd), paint(at(box(0.077, 0.02, 0.055), (i - 1) * 0.085 * wk, 1.225 - sy, 0.172), shade(vc, 0.6))); // magazine pouches
    T.push(paint(at(box(0.12, 0.07, 0.04), 0.06 * wk, 1.33 - sy, 0.165), vd)); // admin pouch
  } else if (A.vest === 'chestrig') {
    for (let i = 0; i < 3; i++) T.push(paint(at(box(0.07, 0.13, 0.05), (i - 1) * 0.08 * wk, 1.17 - sy, 0.135), vestC), paint(at(box(0.072, 0.02, 0.055), (i - 1) * 0.08 * wk, 1.24 - sy, 0.137), vestD));
    T.push(paint(at(box(0.27 * wk, 0.03, 0.03), 0, 1.25 - sy, 0.13), webbing));
    T.push(paint(at(box(0.07, 0.09, 0.045), -0.13 * wk, 1.3 - sy, 0.125), vestD)); // radio pouch
  }
  // straps over the shoulders (vest harness or backpack straps)
  if (A.vest !== 'none' || A.pack !== 'none') for (const x of [-0.1, 0.1]) {
    T.push(paint(at(box(0.045, 0.32, 0.015), x * wk, 1.27 - sy, 0.132, -0.05), strap), paint(at(box(0.045, 0.05, 0.2), x * wk, 1.445 - sy, 0), strap), paint(at(box(0.045, 0.3, 0.015), x * wk, 1.29 - sy, -0.133, 0.05), strap));
  }
  // backpack
  if (A.pack === 'daypack') {
    const pc = 0x5a4a32, pd = shade(pc, 0.78);
    T.push(paint(at(box(0.3 * wk, 0.38, 0.15), 0, 1.24 - sy, -0.21), pc), paint(at(box(0.26 * wk, 0.13, 0.05), 0, 1.13 - sy, -0.3), pd), paint(at(box(0.3 * wk, 0.06, 0.16), 0, 1.44 - sy, -0.21), pd));
  } else if (A.pack === 'rucksack') {
    const pc = 0x4e5434, pd = shade(pc, 0.75);
    T.push(paint(at(box(0.36 * wk, 0.5, 0.22), 0, 1.2 - sy, -0.24), pc), paint(at(box(0.3 * wk, 0.16, 0.06), 0, 1.1 - sy, -0.37), pd));
    T.push(paint(at(cyl(0.07, 0.07, 0.42, 8), 0, 1.5 - sy, -0.24, 0, 0, Math.PI / 2), 0x6a6a5a)); // bedroll
    for (const x of [-0.2, 0.2]) T.push(paint(at(cyl(0.035, 0.035, 0.16, 7), x * wk, 1.08 - sy, -0.24), 0x3a4a5a)); // bottles
  } else if (A.pack === 'radio') {
    const pc = 0x3a3e30;
    T.push(paint(at(box(0.3 * wk, 0.34, 0.16), 0, 1.25 - sy, -0.21), pc), paint(at(box(0.18, 0.1, 0.02), 0, 1.3 - sy, -0.3), 0x22241e));
    T.push(paint(at(cyl(0.006, 0.008, 0.62, 5), 0.11, 1.68 - sy, -0.25, -0.12), 0x1e1e1e), paint(at(box(0.05, 0.1, 0.04), -0.12 * wk, 1.36 - sy, -0.2), 0x22241e)); // antenna, handset
  }
  if (A.extra === 'scarf') T.push(paint(at(new THREE.TorusGeometry(0.075, 0.035, 5, 10), 0, 1.47 - sy, 0.01, Math.PI / 2), 0xb8302a));
  if (A.extra === 'shemagh') { T.push(paint(at(new THREE.TorusGeometry(0.08, 0.042, 5, 10), 0, 1.47 - sy, 0.01, Math.PI / 2), CAMO.desert)); T.push(paint(at(box(0.12, 0.1, 0.03), 0, 1.38 - sy, 0.1, -0.3), 0xc8b48c)); }

  // ---------------- hips: belt, pouches, knife (hips space: origin at the hip joint height)
  const hy = S.hip, H = [];
  H.push(paint(at(cyl(tw + 0.005, tw * 0.95, 0.2, 10).scale(1, 1, 0.66), 0, 0.98 - hy, 0), pants)); // pelvis
  H.push(paint(at(cyl(tw + 0.018, tw + 0.018, 0.05, 10).scale(1, 1, 0.68), 0, 1.04 - hy, 0), 0x2e2820)); // belt
  H.push(paint(at(box(0.05, 0.04, 0.02), 0, 1.04 - hy, 0.125), 0x8a8a80)); // buckle
  for (const [x, z, w] of [[0.14, 0.05, 0.06], [0.11, -0.09, 0.07], [-0.12, -0.08, 0.06]]) H.push(paint(at(box(w, 0.08, 0.05), x * wk, 1.0 - hy, z), A.vest === 'none' ? 0x4a3c2a : vestD)); // utility pouches
  H.push(paint(at(box(0.03, 0.16, 0.05), 0.15 * wk, 0.96 - hy, 0.07, 0, 0, 0.12), 0x2a2622)); // knife sheath

  // ---------------- legs (thigh in leg space, shin and boot in knee space)
  const legGeo = (side) => { // +1 left leg (+X), -1 right leg
    const th = [], sh = [], pk = A.pants;
    if (pk === 'shorts') { th.push(paint(limb(0.095, 0.082, 0.34), pants)); th.push(paint(at(limb(0.066, 0.058, 0.12), 0, -0.32, 0), skin, 0.03)); }
    else th.push(paint(limb(0.092, 0.075, S.thigh + 0.02), pants));
    if (pk === 'cargo' || pk === 'combat') th.push(paint(at(box(0.04, 0.13, 0.13), side * 0.085, -0.24, 0.0), pantsD), paint(at(box(0.042, 0.02, 0.135), side * 0.087, -0.17, 0.0), shade(camo ? camo[1] : pantsBase, 0.6))); // thigh pockets
    if (pk === 'combat' && side < 0) th.push(paint(at(box(0.05, 0.16, 0.09), -0.095, -0.17, 0.02), 0x2a2622), paint(at(box(0.05, 0.03, 0.1), -0.095, -0.05, 0.02), 0x2a2622)); // drop-leg holster
    const tuck = pk === 'combat' || pk === 'cargo'; // trousers tucked into the boots
    if (pk === 'shorts') sh.push(paint(limb(0.058, 0.05, S.shin - 0.12), skin, 0.03), paint(at(limb(0.056, 0.056, 0.08), 0, -0.2, 0), 0xd8d4c8)); // socks
    else sh.push(paint(limb(0.074, 0.06, S.shin - 0.1), pants));
    if (pk === 'combat') sh.push(paint(at(box(0.11, 0.12, 0.05), 0, -0.04, 0.06), 0x2a2a28)); // knee pad
    // boots: shaft, upper, toe, laces, sole
    const by = -S.shin;
    sh.push(paint(at(cyl(0.064, 0.068, tuck ? 0.2 : 0.14, 8), 0, by + (tuck ? 0.16 : 0.13), 0.0), boot));
    sh.push(paint(at(box(0.115, 0.09, 0.2), 0, by + 0.0, 0.045), boot), paint(at(box(0.105, 0.06, 0.08), 0, by - 0.01, 0.15), shade(boot, 0.85)));
    for (let i = 0; i < 3; i++) sh.push(paint(at(box(0.07, 0.008, 0.012), 0, by + 0.07 + i * 0.04, 0.06 + (i < 1 ? 0.03 : 0)), shade(boot, 1.5), 0));
    sh.push(paint(at(box(0.125, 0.035, 0.27), 0, by - 0.055, 0.05), 0x1a1816, 0));
    return { thigh: mg(th), shin: mg(sh) };
  };

  // ---------------- arms (upper arm in shoulder space, forearm and hand in elbow space)
  const armGeo = (side) => {
    const up = [], fo = [];
    if (bare) up.push(paint(limb(0.055, 0.048, S.upper), skin, 0.03));
    else if (A.top === 'tshirt') { up.push(paint(limb(0.064, 0.058, 0.14), top)); up.push(paint(at(limb(0.05, 0.047, S.upper - 0.12), 0, -0.12, 0), skin, 0.03)); }
    else up.push(paint(limb(0.062, 0.054, S.upper), top));
    if (rolled) up.push(paint(at(cyl(0.058, 0.058, 0.05, 8), 0, -S.upper + 0.03, 0), topD)); // rolled sleeve
    if (A.vest === 'plate' && !bare) up.push(paint(at(box(0.07, 0.035, 0.08), side * 0.055, -0.08, 0), shade(vestC, 0.8))); // shoulder patch
    // forearm
    if (longSleeve) { fo.push(paint(limb(0.052, 0.044, S.fore - 0.03), top)); fo.push(paint(at(cyl(0.046, 0.046, 0.035, 8), 0, -S.fore + 0.04, 0), topD)); }
    else fo.push(paint(limb(0.046, 0.038, S.fore - 0.02), skin, 0.03));
    // hand: palm, fingers curled round a grip, thumb; gloved or bare
    const hc = A.gloves === 'none' ? skin : gloveC, fc = A.gloves === 'fingerless' ? skin : hc;
    const hy2 = -S.fore;
    fo.push(paint(at(box(0.075, 0.08, 0.04), 0, hy2 - 0.02, 0.005), hc, 0.03));
    fo.push(paint(at(box(0.075, 0.035, 0.05), 0, hy2 - 0.07, 0.022), fc, 0.03)); // curled fingers
    fo.push(paint(at(box(0.022, 0.05, 0.025), -side * 0.042, hy2 - 0.03, 0.025, 0.3), fc, 0.03)); // thumb
    if (A.gloves === 'tactical') fo.push(paint(at(box(0.07, 0.025, 0.012), 0, hy2 - 0.045, 0.03), 0x3e3e38, 0)); // knuckle pad
    if (A.gloves !== 'none') fo.push(paint(at(cyl(0.042, 0.04, 0.03, 8), 0, hy2 + 0.02, 0), hc)); // cuff
    return { upper: mg(up), fore: mg(fo) };
  };

  // ---------------- head (neck space)
  const Hd = [];
  Hd.push(paint(at(new THREE.IcosahedronGeometry(0.118, 1).scale(0.95, 1.1, 1.02), 0, 0.13, 0.01), skin, 0.025)); // skull
  Hd.push(paint(at(box(0.15, 0.06, 0.1), 0, 0.045, 0.045), skin, 0.02)); // jaw
  Hd.push(paint(at(box(0.034, 0.05, 0.04), 0, 0.115, 0.125, -0.15), shade(skin, 0.96), 0.02)); // nose
  for (const x of [-0.042, 0.042]) {
    Hd.push(paint(at(box(0.034, 0.018, 0.008), x, 0.15, 0.111), 0xf2f0ea, 0)); // eye white
    Hd.push(paint(at(box(0.016, 0.018, 0.008), x + (x > 0 ? -0.002 : 0.002), 0.15, 0.116), 0x2a2016, 0)); // iris
    Hd.push(paint(at(box(0.046, 0.012, 0.014), x, 0.176, 0.112, 0, 0, x > 0 ? -0.1 : 0.1), shade(hairC, 0.9), 0)); // brow
    Hd.push(paint(at(box(0.022, 0.045, 0.032), x * 2.75, 0.13, 0.0), shade(skin, 0.94), 0.02)); // ears
  }
  Hd.push(paint(at(box(0.05, 0.01, 0.008), 0, 0.072, 0.108), 0x8a4a3a, 0)); // mouth
  const hairMix = (k) => new THREE.Color(hairC).lerp(new THREE.Color(skin), k).getHex();
  if (A.face === 'stubble') Hd.push(paint(at(box(0.155, 0.065, 0.06), 0, 0.05, 0.07), hairMix(0.55), 0.04));
  if (A.face === 'beard') { Hd.push(paint(at(box(0.165, 0.1, 0.075), 0, 0.045, 0.065), hairC)); Hd.push(paint(at(box(0.08, 0.05, 0.05), 0, -0.01, 0.09), hairC)); }
  if (A.face === 'goatee') Hd.push(paint(at(box(0.055, 0.065, 0.045), 0, 0.01, 0.1), hairC));
  if (A.face === 'bandage') Hd.push(paint(at(box(0.05, 0.034, 0.008), -0.062, 0.1, 0.108, 0, 0, 0.3), 0xe8e2d0, 0), paint(at(box(0.034, 0.05, 0.008), -0.062, 0.1, 0.109, 0, 0, 0.3), 0xd8d0bc, 0));
  if (A.face === 'moustache' || A.face === 'beard' || A.face === 'goatee') Hd.push(paint(at(box(0.065, 0.016, 0.016), 0, 0.088, 0.112), hairC));
  if (A.face === 'scar') Hd.push(paint(at(box(0.008, 0.06, 0.006), 0.068, 0.12, 0.095, 0, 0, 0.35), shade(skin, 1.25), 0));
  if (A.face === 'paint') for (const x of [-0.05, 0.05]) Hd.push(paint(at(box(0.05, 0.016, 0.01), x, 0.125, 0.105), 0x2a3020, 0), paint(at(box(0.04, 0.012, 0.01), x * 1.1, 0.1, 0.1), 0x3a4430, 0));
  if (['short', 'curly', 'long', 'ponytail'].includes(A.hair)) Hd.push(paint(at(new THREE.IcosahedronGeometry(0.128, 1).scale(0.98, 1.0, 1.02), 0, 0.158, -0.012), hairC, 0.02));
  if (A.hair === 'short' && !hatOn) Hd.push(paint(at(box(0.16, 0.035, 0.05), 0, 0.235, 0.075, -0.25), hairC)); // fringe
  if (A.hair === 'buzz' && !hatOn) Hd.push(paint(at(new THREE.SphereGeometry(0.125, 9, 5, 0, Math.PI * 2, 0, Math.PI * 0.42), 0, 0.15, 0.005), hairMix(0.3)));
  if (A.hair === 'curly') for (let k = 0; k < 7; k++) { const a = (k / 7) * Math.PI * 2; Hd.push(paint(at(new THREE.IcosahedronGeometry(0.04, 0), Math.sin(a) * 0.1, 0.24, Math.cos(a) * 0.09 - 0.02), hairC)); }
  if (A.hair === 'mohawk') { Hd.push(paint(at(new THREE.SphereGeometry(0.125, 9, 5, 0, Math.PI * 2, 0, Math.PI * 0.42), 0, 0.15, 0.005), hairMix(0.25))); if (!hatOn) for (let k = 0; k < 5; k++) Hd.push(paint(at(box(0.035, 0.075 - Math.abs(k - 1.5) * 0.008, 0.05), 0, 0.27 - Math.abs(k - 1.5) * 0.012, 0.09 - k * 0.05, -0.2 + k * 0.12), hairC)); }
  if (A.hair === 'afro') Hd.push(paint(at(new THREE.IcosahedronGeometry(hatOn ? 0.135 : 0.17, 1).scale(1.05, 0.95, 1.05), 0, hatOn ? 0.16 : 0.2, -0.02), hairC, 0.03));
  if (A.hair === 'long') Hd.push(paint(at(box(0.23, 0.24, 0.07), 0, 0.04, -0.1), hairC));
  if (A.hair === 'ponytail') Hd.push(paint(at(limb(0.035, 0.022, 0.2), 0, 0.18, -0.13, -0.5), hairC));
  const capC = camo ? camo[0] : topBase;
  if (A.hat === 'cap') { Hd.push(paint(at(new THREE.SphereGeometry(0.133, 9, 5, 0, Math.PI * 2, 0, Math.PI * 0.48), 0, 0.165, 0.0), capC)); Hd.push(paint(at(box(0.17, 0.016, 0.11), 0, 0.185, 0.15), shade(capC, 0.72))); }
  if (A.hat === 'beanie') { Hd.push(paint(at(new THREE.SphereGeometry(0.135, 9, 5, 0, Math.PI * 2, 0, Math.PI * 0.55), 0, 0.155, 0), 0x3a4a5a)); Hd.push(paint(at(cyl(0.137, 0.137, 0.045, 9), 0, 0.185, 0), 0x2e3c4a)); }
  if (A.hat === 'beret') { const bc = camo ? camo[0] : 0x6a1e22; Hd.push(paint(at(cyl(0.14, 0.13, 0.04, 10).scale(1, 1, 1.05), -0.02, 0.24, -0.005, 0, 0, 0.22), bc), paint(at(cyl(0.128, 0.128, 0.022, 10), 0, 0.205, 0), shade(bc, 0.6))); }
  if (A.hat === 'bandana') Hd.push(paint(at(cyl(0.128, 0.128, 0.045, 9), 0, 0.2, 0), 0xb8302a));
  if (A.hat === 'boonie') { const bc = camo || 0x6b6a4c; Hd.push(paint(at(cyl(0.12, 0.132, 0.1, 9), 0, 0.225, 0), bc), paint(at(cyl(0.22, 0.22, 0.012, 12), 0, 0.18, 0), bc), paint(at(cyl(0.134, 0.134, 0.02, 9), 0, 0.19, 0), shade(camo ? camo[2] : 0x6b6a4c, 0.7))); }
  if (A.hat === 'helmet') { const hc = camo || 0x4e5a3a; Hd.push(paint(at(new THREE.SphereGeometry(0.15, 10, 5, 0, Math.PI * 2, 0, Math.PI * 0.52), 0, 0.15, -0.005), hc), paint(at(cyl(0.155, 0.158, 0.03, 10), 0, 0.155, -0.005), shade(camo ? camo[2] : 0x4e5a3a, 0.8)), paint(at(box(0.05, 0.035, 0.03), 0, 0.27, 0.12), 0x2a2a28)); } // NVG mount
  if (A.hat === 'headset') { for (const x of [-0.13, 0.13]) Hd.push(paint(at(cyl(0.04, 0.04, 0.035, 9), x, 0.13, 0, 0, 0, Math.PI / 2), 0x2a2c2a)); Hd.push(paint(at(new THREE.TorusGeometry(0.13, 0.01, 4, 10, Math.PI), 0, 0.14, 0), 0x2a2c2a), paint(at(cyl(0.005, 0.005, 0.11, 4), -0.1, 0.08, 0.08, Math.PI / 2, -0.6, 0), 0x2a2c2a)); }
  if (A.extra === 'glasses') { for (const x of [-0.042, 0.042]) Hd.push(paint(at(box(0.046, 0.032, 0.01), x, 0.15, 0.122), 0x1a1a1a, 0)); Hd.push(paint(at(box(0.04, 0.008, 0.008), 0, 0.16, 0.122), 0x1a1a1a, 0)); }
  if (A.extra === 'goggles') { const gy = A.hat === 'helmet' ? 0.245 : 0.2; Hd.push(paint(at(box(0.15, 0.05, 0.04), 0, gy, 0.11, -0.3), 0x24282a, 0), paint(at(box(0.12, 0.03, 0.01), 0, gy, 0.132, -0.3), 0x6a8a9a, 0), paint(at(cyl(0.128, 0.128, 0.02, 9), 0, gy - 0.01, 0), 0x2a2a28)); }

  const L = legGeo(1), Rg = legGeo(-1), AL = armGeo(1), AR = armGeo(-1);
  return { torso: mg(T), hips: mg(H), head: mg(Hd), thighL: L.thigh, shinL: L.shin, thighR: Rg.thigh, shinR: Rg.shin, upperL: AL.upper, foreL: AL.fore, upperR: AR.upper, foreR: AR.fore };
}

export function buildSurvivorRig(avatar, o = {}) {
  const A = cleanAvatar(avatar), S = SKEL;
  const G = cached(JSON.stringify(A), () => makeGeometry(A));
  const meshes = [];
  const mesh = (g, parent) => { const m = new THREE.Mesh(g, MAT); m.castShadow = !!o.shadow; parent.add(m); meshes.push(m); return m; };
  const wk = A.build === 'slim' ? 0.9 : 1;
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const hips = new THREE.Group(); hips.position.y = S.hip; body.add(hips); mesh(G.hips, hips);
  const legL = new THREE.Group(), legR = new THREE.Group(), kneeL = new THREE.Group(), kneeR = new THREE.Group();
  legL.position.set(S.hipX, 0, 0); legR.position.set(-S.hipX, 0, 0); hips.add(legL, legR);
  kneeL.position.y = -S.thigh; kneeR.position.y = -S.thigh; legL.add(kneeL); legR.add(kneeR);
  mesh(G.thighL, legL); mesh(G.thighR, legR); mesh(G.shinL, kneeL); mesh(G.shinR, kneeR);
  const spine = new THREE.Group(); spine.position.y = S.spine; body.add(spine); mesh(G.torso, spine);
  const head = new THREE.Group(); head.position.set(0, S.neck - S.spine, 0.005); spine.add(head); mesh(G.head, head);
  const arm = (side) => {
    const sh = new THREE.Group(); sh.position.set(side * (S.shoulderX * wk + 0.02), S.shoulderY - S.spine, 0); spine.add(sh);
    const el = new THREE.Group(); el.position.y = -S.upper; sh.add(el);
    const hd = new THREE.Group(); hd.position.set(0, -S.fore - S.grip, 0); el.add(hd); // the middle of the fist
    mesh(side > 0 ? G.upperL : G.upperR, sh); mesh(side > 0 ? G.foreL : G.foreR, el);
    return [sh, el, hd];
  };
  const [armL, elbowL, handL] = arm(1), [armR, elbowR, hand] = arm(-1);
  const gunMount = new THREE.Group(); body.add(gunMount); // placed in body space by the player's pose; both hands reach for it
  return { root, body, hips, spine, head, armL, armR, elbowL, elbowR, handL, hand, legL, legR, kneeL, kneeR, gunMount, meshes, avatar: A, wk };
}

// geometry is cached and shared between rigs of the same look, so there is nothing to free per rig
export function disposeRig(rig) { rig.root.removeFromParent(); }
