// Blocky low-poly people built from boxes: the survivor and the zombies share this rig.
// Shared geometries and materials keep draw setup cheap when many zombies are on screen.
import * as THREE from 'three';

const GEO = {};
const box = (w, h, d, pivotTop = false) => {
  const k = `${w},${h},${d},${pivotTop}`;
  if (!GEO[k]) { const g = new THREE.BoxGeometry(w, h, d); if (pivotTop) g.translate(0, -h / 2, 0); GEO[k] = g; }
  return GEO[k];
};
const MATS = new Map();
export const mat = (hex, emissive = 0) => {
  const k = `${hex}|${emissive}`;
  if (!MATS.has(k)) MATS.set(k, new THREE.MeshLambertMaterial({ color: hex, emissive, flatShading: true }));
  return MATS.get(k);
};

// colors: { skin, shirt, pants, shoes, hair, eyes }
// returns { root, body, head, armL, armR, legL, legR, hand } where limbs rotate about the shoulder / hip
export function buildRig(c, o = {}) {
  const root = new THREE.Group();
  const body = new THREE.Group(); root.add(body);
  const legL = new THREE.Group(), legR = new THREE.Group();
  legL.position.set(-0.13, 0.78, 0); legR.position.set(0.13, 0.78, 0);
  for (const L of [legL, legR]) {
    const leg = new THREE.Mesh(box(0.22, 0.62, 0.24, true), mat(c.pants)); L.add(leg);
    const shoe = new THREE.Mesh(box(0.24, 0.16, 0.32, true), mat(c.shoes)); shoe.position.set(0, -0.62, 0.04); L.add(shoe);
    body.add(L);
  }
  const torso = new THREE.Mesh(box(0.56, 0.62, 0.3), mat(c.shirt)); torso.position.y = 1.08; body.add(torso);
  if (c.trim != null) { const belt = new THREE.Mesh(box(0.58, 0.08, 0.32), mat(c.trim)); belt.position.y = 0.8; body.add(belt); }
  const head = new THREE.Group(); head.position.y = 1.39; body.add(head);
  const skull = new THREE.Mesh(box(0.4, 0.4, 0.4), mat(c.skin)); skull.position.y = 0.2; head.add(skull);
  if (c.hair != null) { const hair = new THREE.Mesh(box(0.42, 0.12, 0.42), mat(c.hair)); hair.position.y = 0.42; head.add(hair); }
  if (c.cap != null) { const brim = new THREE.Mesh(box(0.3, 0.04, 0.18), mat(c.cap)); brim.position.set(0, 0.36, 0.26); head.add(brim); }
  const eyeM = mat(c.eyes ?? 0x222222, c.glow ? c.eyes : 0);
  for (const x of [-0.09, 0.09]) { const e = new THREE.Mesh(box(0.08, 0.07, 0.02), eyeM); e.position.set(x, 0.24, 0.205); head.add(e); }
  if (c.mouth != null) { const m = new THREE.Mesh(box(0.2, 0.05, 0.02), mat(c.mouth)); m.position.set(0, 0.1, 0.205); head.add(m); }
  const armL = new THREE.Group(), armR = new THREE.Group();
  // the rig faces +Z, so its right side is -X
  armL.position.set(0.36, 1.34, 0); armR.position.set(-0.36, 1.34, 0);
  let hand = null;
  for (const A of [armL, armR]) {
    const sleeve = new THREE.Mesh(box(0.17, 0.3, 0.2, true), mat(c.shirt)); A.add(sleeve);
    const fore = new THREE.Mesh(box(0.15, 0.32, 0.17, true), mat(c.skin)); fore.position.y = -0.3; A.add(fore);
    body.add(A);
  }
  hand = new THREE.Group(); hand.position.set(0, -0.6, 0.02); armR.add(hand);
  for (const m of [legL, legR, armL, armR, head, body]) m.traverse((x) => { if (x.isMesh) x.castShadow = !!o.shadow; });
  if (o.scale) root.scale.setScalar(o.scale);
  return { root, body, head, armL, armR, legL, legR, hand };
}

// a simple blocky pistol, pointing down the hand's -Y (arm) axis when the arm is raised forward
export function buildPistol() {
  const g = new THREE.Group();
  const slide = new THREE.Mesh(box(0.08, 0.32, 0.1), mat(0x2b2f36)); slide.position.set(0, -0.12, 0.05); g.add(slide);
  const grip = new THREE.Mesh(box(0.07, 0.1, 0.16), mat(0x5a3b22)); grip.position.set(0, 0.02, -0.04); g.add(grip);
  const muzzle = new THREE.Object3D(); muzzle.position.set(0, -0.3, 0.05); g.add(muzzle);
  g.userData.muzzle = muzzle;
  return g;
}

// the other guns, built the same way: the barrel runs down the hand's -Y axis, the muzzle at its end
const part = (g, w, h, d, x, y, z, hex) => { const m = new THREE.Mesh(box(w, h, d), mat(hex)); m.position.set(x, y, z); m.castShadow = true; g.add(m); return m; };
export function buildGun(id) {
  if (id === 'pistol' || !id) return buildPistol();
  const g = new THREE.Group(), METAL = 0x2b2f36, DARK = 0x1c1f24, WOOD = 0x6a4428;
  let tip = -0.4;
  if (id === 'shotgun') {
    part(g, 0.07, 0.62, 0.07, 0, -0.3, 0.07, METAL);       // barrel
    part(g, 0.08, 0.32, 0.06, 0, -0.28, 0.0, DARK);        // magazine tube
    part(g, 0.09, 0.16, 0.1, 0, -0.2, 0.01, WOOD);         // pump
    part(g, 0.1, 0.2, 0.12, 0, 0.04, 0.04, METAL);         // receiver
    part(g, 0.08, 0.32, 0.12, 0, 0.26, -0.02, WOOD);       // stock
    tip = -0.62;
  } else if (id === 'smg') {
    part(g, 0.1, 0.34, 0.12, 0, -0.08, 0.05, DARK);        // body
    part(g, 0.05, 0.18, 0.05, 0, -0.32, 0.07, METAL);      // barrel
    part(g, 0.06, 0.06, 0.24, 0, -0.06, -0.12, METAL);     // magazine (down)
    part(g, 0.06, 0.08, 0.14, 0, 0.06, -0.05, DARK);       // grip
    part(g, 0.04, 0.2, 0.04, 0, 0.2, 0.06, METAL);         // wire stock
    tip = -0.42;
  } else if (id === 'rifle') {
    part(g, 0.06, 0.82, 0.06, 0, -0.4, 0.07, METAL);       // long barrel
    part(g, 0.1, 0.5, 0.12, 0, -0.12, 0.03, WOOD);         // furniture
    part(g, 0.07, 0.24, 0.08, 0, -0.08, 0.16, DARK);       // scope
    part(g, 0.08, 0.04, 0.09, 0, -0.22, 0.16, DARK);
    part(g, 0.09, 0.3, 0.13, 0, 0.28, -0.01, WOOD);        // stock
    tip = -0.82;
  }
  const muzzle = new THREE.Object3D(); muzzle.position.set(0, tip, 0.07); g.add(muzzle);
  g.userData.muzzle = muzzle;
  return g;
}
