// The player's avatar: a low-poly survivor in the same style as the zombies, built from avatar options.
// Rig parts keep the names used by player.js: root, body, head, armL, armR, legL, legR, hand.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const AVATAR = {
  build: { label: 'Body', options: [{ id: 'broad', name: 'Broad' }, { id: 'slim', name: 'Slim' }] },
  skin: { label: 'Skin', colors: [0xf3d2b3, 0xe8b98f, 0xc98f62, 0xa8704a, 0x7d4f32, 0x5a3622] },
  hair: { label: 'Hair', options: [{ id: 'short', name: 'Short' }, { id: 'buzz', name: 'Buzz' }, { id: 'long', name: 'Long' }, { id: 'ponytail', name: 'Ponytail' }, { id: 'curly', name: 'Curly' }, { id: 'bald', name: 'Bald' }] },
  hairColor: { label: 'Hair colour', colors: [0x1e1a17, 0x3e2a1c, 0x6a4428, 0xc9a25a, 0x9a3c1e, 0x9a9a9a] },
  face: { label: 'Face', options: [{ id: 'none', name: 'Clean' }, { id: 'stubble', name: 'Stubble' }, { id: 'beard', name: 'Beard' }, { id: 'moustache', name: 'Moustache' }] },
  top: { label: 'Top', options: [{ id: 'tshirt', name: 'T-shirt' }, { id: 'jacket', name: 'Jacket' }, { id: 'hoodie', name: 'Hoodie' }, { id: 'vest', name: 'Tactical vest' }] },
  topColor: { label: 'Top colour', colors: [0xe8742e, 0x2f6fb0, 0x3f7a3a, 0xb8302a, 0x3a3a40, 0xe8e2d0, 0x7a4fa0, 0xd8b030] },
  pants: { label: 'Trousers', options: [{ id: 'jeans', name: 'Jeans' }, { id: 'cargo', name: 'Cargo' }, { id: 'shorts', name: 'Shorts' }] },
  pantsColor: { label: 'Trouser colour', colors: [0x2f4f80, 0x3a3a40, 0x6a5a3e, 0x4e5e3a, 0x8a7a60, 0x7a2a2a] },
  shoes: { label: 'Shoes', colors: [0x2a2422, 0x6a4a2e, 0xe8e8e8, 0xb8302a] },
  hat: { label: 'Hat', options: [{ id: 'none', name: 'None' }, { id: 'cap', name: 'Cap' }, { id: 'beanie', name: 'Beanie' }, { id: 'bandana', name: 'Bandana' }, { id: 'helmet', name: 'Army helmet' }] },
  extra: { label: 'Extra', options: [{ id: 'none', name: 'None' }, { id: 'backpack', name: 'Backpack' }, { id: 'glasses', name: 'Glasses' }, { id: 'scarf', name: 'Scarf' }] },
};
export const DEFAULT_AVATAR = { build: 'broad', skin: 1, hair: 'short', hairColor: 1, face: 'stubble', top: 'jacket', topColor: 0, pants: 'jeans', pantsColor: 0, shoes: 0, hat: 'cap', extra: 'backpack' };

export function cleanAvatar(a) {
  const out = { ...DEFAULT_AVATAR };
  for (const k of Object.keys(DEFAULT_AVATAR)) {
    const spec = AVATAR[k], v = a && a[k];
    if (spec.options && spec.options.some((o) => o.id === v)) out[k] = v;
    if (spec.colors && Number.isInteger(v) && v >= 0 && v < spec.colors.length) out[k] = v;
  }
  return out;
}
export function randomAvatar(rand = Math.random) {
  const a = {};
  for (const [k, spec] of Object.entries(AVATAR)) a[k] = spec.options ? spec.options[Math.floor(rand() * spec.options.length)].id : Math.floor(rand() * spec.colors.length);
  return a;
}

const MAT = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
const C = new THREE.Color();
function paint(g, hex, shade = 0.06) {
  const out = g.index ? g.toNonIndexed() : g;
  const p = out.attributes.position, cols = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i += 3) {
    C.setHex(hex).multiplyScalar(1 - shade + Math.random() * shade * 2);
    for (let k = 0; k < 3; k++) { cols[(i + k) * 3] = C.r; cols[(i + k) * 3 + 1] = C.g; cols[(i + k) * 3 + 2] = C.b; }
  }
  out.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  out.deleteAttribute('uv'); out.computeVertexNormals();
  return out;
}
const at = (g, x, y, z, rx = 0, ry = 0, rz = 0) => { g.rotateX(rx); g.rotateY(ry); g.rotateZ(rz); g.translate(x, y, z); return g; };
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const limb = (rt, rb, len, segs = 7) => { const g = new THREE.CylinderGeometry(rt, rb, len, segs, 1); g.translate(0, -len / 2, 0); return g; };
const merge = (list) => new THREE.Mesh(mergeGeometries(list, false), MAT);

export function buildSurvivorRig(avatar, o = {}) {
  const A = cleanAvatar(avatar);
  const skin = AVATAR.skin.colors[A.skin], hairC = AVATAR.hairColor.colors[A.hairColor];
  const top = AVATAR.topColor.colors[A.topColor], pants = AVATAR.pantsColor.colors[A.pantsColor], shoe = AVATAR.shoes.colors[A.shoes];
  const slim = A.build === 'slim', sw = slim ? 0.2 : 0.235; // half shoulder width
  const sleeveLong = A.top !== 'tshirt' && A.top !== 'vest';
  const darker = new THREE.Color(top).multiplyScalar(0.7).getHex();

  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  // torso
  const t = [
    paint(at(new THREE.CylinderGeometry(0.15, 0.155, 0.2, 8).scale(1, 1, 0.75), 0, 1.0, 0), pants),
    paint(at(new THREE.CylinderGeometry(slim ? 0.19 : 0.215, slim ? 0.15 : 0.165, 0.42, 8).scale(1, 1, 0.66), 0, 1.22, 0), top),
    paint(at(box(sw * 2, 0.1, 0.2), 0, 1.42, 0), top),
    paint(at(new THREE.CylinderGeometry(0.05, 0.058, 0.12, 7), 0, 1.5, 0.01), skin),
    paint(at(box(0.31, 0.05, 0.22), 0, 0.92, 0), 0x3a2a1a), // belt
  ];
  if (A.top === 'jacket') { t.push(paint(at(box(0.02, 0.4, 0.02), 0, 1.22, 0.142), 0x9a9a9a)); t.push(paint(at(box(0.16, 0.06, 0.18), 0, 1.47, 0.02), darker)); }
  if (A.top === 'hoodie') { t.push(paint(at(new THREE.TorusGeometry(0.09, 0.04, 5, 8, Math.PI), 0, 1.47, -0.07, 0, 0, Math.PI), top)); t.push(paint(at(box(0.18, 0.1, 0.03), 0, 1.12, 0.14), darker)); }
  if (A.top === 'vest') { t.push(paint(at(box(0.36, 0.34, 0.25), 0, 1.22, 0), 0x4e5a3a)); for (const x of [-0.09, 0.09]) t.push(paint(at(box(0.1, 0.09, 0.04), x, 1.18, 0.135), 0x3e4a2e)); }
  if (A.extra === 'backpack') { t.push(paint(at(box(0.3, 0.38, 0.16), 0, 1.2, -0.2), 0x5a4a32)); t.push(paint(at(box(0.26, 0.12, 0.05), 0, 1.1, -0.3), 0x4a3c28)); }
  if (A.extra === 'scarf') t.push(paint(at(new THREE.TorusGeometry(0.075, 0.035, 5, 10), 0, 1.47, 0.01, Math.PI / 2), 0xb8302a));
  body.add(merge(t));

  // head (pivot at the neck top)
  const head = new THREE.Group(); head.position.set(0, 1.55, 0.02); body.add(head);
  const h = [paint(at(new THREE.IcosahedronGeometry(0.135, 1).scale(1, 1.1, 1.05), 0, 0.14, 0), skin, 0.03)];
  h.push(paint(at(box(0.045, 0.05, 0.04), 0, 0.12, 0.14), skin, 0.03)); // nose
  for (const x of [-0.05, 0.05]) {
    h.push(paint(at(box(0.04, 0.025, 0.01), x, 0.16, 0.135), 0xf4f4f0, 0));
    h.push(paint(at(box(0.018, 0.022, 0.01), x, 0.16, 0.141), 0x2a1e16, 0));
    h.push(paint(at(box(0.05, 0.014, 0.012), x, 0.19, 0.137, 0, 0, x > 0 ? -0.08 : 0.08), hairC, 0));
  }
  h.push(paint(at(box(0.06, 0.012, 0.01), 0, 0.07, 0.138), 0x8a4a3a, 0)); // mouth
  for (const x of [-0.14, 0.14]) h.push(paint(at(box(0.025, 0.05, 0.035), x, 0.13, 0), skin, 0.03));
  if (A.face === 'stubble') h.push(paint(at(box(0.2, 0.08, 0.06).translate(0, 0, 0), 0, 0.05, 0.1), new THREE.Color(hairC).lerp(new THREE.Color(skin), 0.55).getHex(), 0.05));
  if (A.face === 'beard') { h.push(paint(at(box(0.22, 0.12, 0.08), 0, 0.04, 0.095), hairC)); h.push(paint(at(box(0.09, 0.05, 0.05), 0, -0.03, 0.12), hairC)); }
  if (A.face === 'moustache' || A.face === 'beard') h.push(paint(at(box(0.08, 0.02, 0.02), 0, 0.09, 0.142), hairC));
  // hair styles
  const hatOn = A.hat !== 'none' && A.hat !== 'bandana';
  if (A.hair === 'short' || A.hair === 'curly' || A.hair === 'long' || A.hair === 'ponytail') {
    // a rounded shell a little larger than the skull, shifted up and back: covers the crown and the back of the head, leaves the face
    h.push(paint(at(new THREE.IcosahedronGeometry(0.146, 1).scale(1.02, 1.04, 1), 0, 0.165, -0.026), hairC, 0.02));
  }
  if (A.hair === 'buzz' && !hatOn) h.push(paint(at(new THREE.SphereGeometry(0.143, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.42), 0, 0.165, 0), new THREE.Color(hairC).lerp(new THREE.Color(skin), 0.3).getHex()));
  if (A.hair === 'curly') for (let k = 0; k < 7; k++) { const a = (k / 7) * Math.PI * 2; h.push(paint(at(new THREE.IcosahedronGeometry(0.045, 0), Math.sin(a) * 0.12, 0.26, Math.cos(a) * 0.11 - 0.02), hairC)); }
  if (A.hair === 'long') h.push(paint(at(box(0.27, 0.26, 0.08), 0, 0.03, -0.11), hairC));
  if (A.hair === 'ponytail') h.push(paint(at(limb(0.04, 0.025, 0.22), 0, 0.2, -0.15, -0.5), hairC));
  // hats
  if (A.hat === 'cap') { h.push(paint(at(new THREE.SphereGeometry(0.152, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.48), 0, 0.18, 0), top)); h.push(paint(at(box(0.2, 0.02, 0.13), 0, 0.2, 0.17), darker)); }
  if (A.hat === 'beanie') { h.push(paint(at(new THREE.SphereGeometry(0.155, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.55), 0, 0.17, 0), 0x3a4a5a)); h.push(paint(at(new THREE.CylinderGeometry(0.157, 0.157, 0.05, 8), 0, 0.2, 0), 0x2e3c4a)); }
  if (A.hat === 'bandana') h.push(paint(at(new THREE.CylinderGeometry(0.146, 0.146, 0.05, 8), 0, 0.22, 0), 0xb8302a));
  if (A.hat === 'helmet') { h.push(paint(at(new THREE.SphereGeometry(0.17, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.5), 0, 0.17, 0), 0x4e5a3a)); h.push(paint(at(new THREE.CylinderGeometry(0.18, 0.18, 0.03, 8), 0, 0.17, 0), 0x3e4a2e)); }
  if (A.extra === 'glasses') { for (const x of [-0.05, 0.05]) h.push(paint(at(box(0.055, 0.04, 0.012), x, 0.16, 0.146), 0x1a1a1a, 0)); h.push(paint(at(box(0.04, 0.01, 0.01), 0, 0.17, 0.146), 0x1a1a1a, 0)); }
  head.add(merge(h));

  // arms (the rig faces +Z, so its right side is -X)
  const arm = () => {
    const g = [sleeveLong ? paint(limb(0.058, 0.05, 0.3), top) : paint(limb(0.062, 0.058, 0.13), top)];
    if (!sleeveLong) g.push(paint(at(limb(0.048, 0.044, 0.18), 0, -0.12, 0), skin, 0.03));
    g.push(sleeveLong ? paint(at(limb(0.048, 0.04, 0.27), 0, -0.3, 0), top) : paint(at(limb(0.044, 0.036, 0.27), 0, -0.3, 0), skin, 0.03));
    if (sleeveLong) g.push(paint(at(limb(0.042, 0.042, 0.04), 0, -0.55, 0), darker));
    g.push(paint(at(box(0.07, 0.085, 0.04), 0, -0.62, 0.005), skin, 0.03));
    return merge(g);
  };
  const armL = new THREE.Group(), armR = new THREE.Group();
  armL.position.set(sw + 0.02, 1.41, 0); armR.position.set(-sw - 0.02, 1.41, 0);
  armL.add(arm()); armR.add(arm()); body.add(armL, armR);
  const hand = new THREE.Group(); hand.position.set(0, -0.6, 0.02); armR.add(hand);

  // legs
  const leg = () => {
    const g = [];
    if (A.pants === 'shorts') { g.push(paint(limb(0.1, 0.085, 0.3), pants)); g.push(paint(at(limb(0.065, 0.055, 0.18), 0, -0.28, 0), skin, 0.03)); }
    else g.push(paint(limb(0.095, 0.075, 0.46), pants));
    g.push(A.pants === 'shorts' ? paint(at(limb(0.06, 0.05, 0.42), 0, -0.44, 0), skin, 0.03) : paint(at(limb(0.074, 0.062, 0.42), 0, -0.44, 0), pants));
    if (A.pants === 'cargo') g.push(paint(at(box(0.05, 0.13, 0.12), 0.09, -0.3, 0), new THREE.Color(pants).multiplyScalar(0.8).getHex()));
    g.push(paint(at(box(0.11, 0.08, 0.26), 0, -0.885, 0.05), shoe));
    g.push(paint(at(box(0.115, 0.025, 0.27), 0, -0.915, 0.05), 0x1a1a1a, 0));
    return merge(g);
  };
  const legL = new THREE.Group(), legR = new THREE.Group();
  legL.position.set(0.1, 0.93, 0); legR.position.set(-0.1, 0.93, 0);
  legL.add(leg()); legR.add(leg()); body.add(legL, legR);
  root.traverse((m) => { if (m.isMesh) m.castShadow = !!o.shadow; });
  return { root, body, head, armL, armR, legL, legR, hand, avatar: A };
}

export function disposeRig(rig) { rig.root.traverse((m) => { if (m.isMesh) m.geometry.dispose(); }); }
