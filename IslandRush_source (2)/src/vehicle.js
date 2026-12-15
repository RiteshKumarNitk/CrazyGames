// The ride vehicles (mine train, dino car, dragon coaster) with living eyes,
// plus the rider's own arms and passengers in the back cars.
import * as THREE from 'three';
import { part, merge, MAT, clamp, lerp } from './util.js';

const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const EYE_W = new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x3a3a3a });
const PUPIL = new THREE.MeshBasicMaterial({ color: 0x14100e });
const SHINE = new THREE.MeshBasicMaterial({ color: 0xffffff });
const SKIN = [0xf1c27d, 0xc68642, 0x8d5524, 0xffdbac, 0xe0ac69];
const SHIRTS = [0x3a8fe0, 0xff6f5a, 0xffd34d, 0x6fcf5a, 0xb57cff, 0xff9ad5];
const HAIR = [0x2a1a10, 0x5a3a1a, 0xd9a54a, 0x1a1a1a, 0x8a3a1a];

// an eye that can blink and look around; faces -z (forward) by default
function makeEye(r) {
  const g = new THREE.Group();
  const white = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), EYE_W);
  const pivot = new THREE.Group();
  const pupil = new THREE.Mesh(new THREE.SphereGeometry(r * 0.52, 12, 10), PUPIL);
  pupil.scale.set(1, 1, 0.45); pupil.position.z = -r * 0.82;
  const shine = new THREE.Mesh(new THREE.SphereGeometry(r * 0.16, 8, 6), SHINE);
  shine.position.set(r * 0.22, r * 0.25, -r * 1.02);
  pivot.add(pupil, shine);
  const lid = new THREE.Group(); lid.add(white, pivot);
  g.add(lid);
  g.userData = { lid, pivot };
  return g;
}

function kid(seed) {
  const g = new THREE.Group();
  const skin = SKIN[seed % SKIN.length], shirt = SHIRTS[(seed * 3) % SHIRTS.length], hair = HAIR[(seed * 7) % HAIR.length];
  g.add(new THREE.Mesh(merge([
    part(new THREE.CylinderGeometry(0.2, 0.24, 0.55, 8), shirt, [0, 0.95, 0]),
    part(new THREE.SphereGeometry(0.2, 12, 10), skin, [0, 1.42, 0]),
    part(new THREE.SphereGeometry(0.21, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), hair, [0, 1.46, 0.02]),
    part(new THREE.SphereGeometry(0.035, 6, 5), 0x111111, [0.07, 1.45, -0.18]),
    part(new THREE.SphereGeometry(0.035, 6, 5), 0x111111, [-0.07, 1.45, -0.18]),
    part(new THREE.TorusGeometry(0.06, 0.015, 4, 8, Math.PI), 0x8a2a2a, [0, 1.36, -0.18], [0, 0, Math.PI]),
  ]), MAT.v));
  const arms = [];
  for (const sx of [-1, 1]) {
    const a = new THREE.Group(); a.position.set(sx * 0.22, 1.15, 0);
    a.add(new THREE.Mesh(merge([part(new THREE.CylinderGeometry(0.055, 0.05, 0.5, 6), shirt, [0, -0.25, 0]), part(new THREE.SphereGeometry(0.07, 8, 6), skin, [0, -0.52, 0])]), MAT.v));
    g.add(a); arms.push(a);
  }
  g.userData.arms = arms;
  return g;
}

export const VEHICLES = [
  { id: 'train', name: 'Mine Train', price: 0 },
  { id: 'dino', name: 'Dino Car', price: 300 },
  { id: 'dragon', name: 'Dragon Coaster', price: 700 },
  { id: 'ship', name: 'Pirate Ship', price: 500 },
  { id: 'shark', name: 'Shark Sub', price: 800 },
];

export class Vehicle {
  constructor(type, sk) {
    this.type = type; this.sk = sk;
    this.front = new THREE.Group();     // attached to the rig (front car)
    this.cars = [];                     // trailing cars, placed on the track each frame
    this.eyes = []; this.kids = [];
    this.blinkT = 2; this.blinkK = 0; this.lookBackT = 0; this.happy = 0; this.t = 0;
    this.buildFront();
    this.buildRider();
    for (let k = 1; k <= 3; k++) this.cars.push(this.buildCar(k));
  }
  carGeo(withTail) {
    const { body: B, dark: D, trim: Y } = this.sk;
    const parts = [
      part(new THREE.BoxGeometry(1.5, 0.14, 2.6), D, [0, 0.32, 0]),
      part(new THREE.BoxGeometry(0.12, 0.72, 2.6), B, [0.76, 0.72, 0]),
      part(new THREE.BoxGeometry(0.12, 0.72, 2.6), B, [-0.76, 0.72, 0]),
      part(new THREE.BoxGeometry(1.5, 0.72, 0.12), B, [0, 0.72, -1.3]),
      part(new THREE.BoxGeometry(1.5, 0.72, 0.12), B, [0, 0.72, 1.3]),
      part(new THREE.BoxGeometry(1.64, 0.08, 0.14), Y, [0, 1.1, -1.3]),
      part(new THREE.BoxGeometry(1.2, 0.5, 0.5), 0x3a2a24, [0, 0.62, 0.6]),
      part(new THREE.CylinderGeometry(0.05, 0.05, 1.3, 8), 0xc9ccd1, [0, 1.0, -0.6], [0, 0, Math.PI / 2]),
    ];
    if (this.type === 'dino' || this.type === 'dragon') {
      for (let k = 0; k < 3; k++) parts.push(part(new THREE.ConeGeometry(0.16, 0.42, 4), Y, [0, 1.25, -0.9 + k * 0.9]));
    }
    if (this.type === 'ship') {
      for (const sx of [-0.8, 0.8]) parts.push(part(new THREE.BoxGeometry(0.16, 0.12, 2.7), 0x6b4423, [sx, 1.12, 0]));
      parts.push(part(new THREE.BoxGeometry(1.66, 0.12, 0.16), 0x6b4423, [0, 1.12, 1.3]));
      for (const sx of [-0.83, 0.83]) parts.push(part(new THREE.BoxGeometry(0.06, 0.3, 2.6), 0x5a3a22, [sx, 0.55, 0]));
    }
    if (this.type === 'shark') {
      for (const sx of [-0.83, 0.83]) for (const z of [-0.6, 0.6]) parts.push(part(new THREE.CylinderGeometry(0.17, 0.17, 0.05, 12), 0x9fe6ff, [sx, 0.75, z], [0, 0, Math.PI / 2]));
    }
    if (withTail && this.type === 'ship') {
      parts.push(part(new THREE.CylinderGeometry(0.07, 0.09, 3.4, 6), 0x6b4423, [0, 2.6, 0.9]));
      parts.push(part(new THREE.BoxGeometry(1.6, 1.3, 0.04), 0xf2e6c8, [0, 2.9, 0.75]));
      parts.push(part(new THREE.BoxGeometry(0.7, 0.42, 0.03), 0x111111, [0.35, 4.1, 0.9]));
    } else if (withTail && this.type === 'shark') {
      parts.push(part(new THREE.ConeGeometry(0.5, 1.6, 4), B, [0, 1.2, 2.0], [0.5, 0, 0], [0.25, 1, 1]));
      parts.push(part(new THREE.ConeGeometry(0.5, 1.4, 4), B, [0, 0.4, 2.1], [2.5, 0, 0], [0.25, 1, 1]));
    } else if (withTail && this.type !== 'train') {
      parts.push(part(new THREE.ConeGeometry(0.3, 2.2, 6), B, [0, 0.8, 2.3], [-Math.PI / 2 - 0.25, 0, 0]));
      if (this.type === 'dragon') parts.push(part(new THREE.ConeGeometry(0.26, 0.5, 3), Y, [0, 0.55, 3.45], [-Math.PI / 2, 0, 0]));
    }
    return merge(parts);
  }
  buildCar(k) {
    const g = new THREE.Group();
    const m = new THREE.Mesh(this.carGeo(k === 3), MAT.v); m.castShadow = true; g.add(m);
    for (const sx of [-0.36, 0.36]) {
      const c = kid(k * 5 + (sx > 0 ? 2 : 0) + (this.type.length));
      c.position.set(sx, 0.05, 0.35); c.scale.setScalar(0.95);
      g.add(c); this.kids.push(c);
    }
    return g;
  }
  buildFront() {
    const { body: B, dark: D, trim: Y, top: K } = this.sk;
    const parts = [
      part(new THREE.BoxGeometry(1.5, 0.14, 2.7), D, [0, 0.32, 0.25]),
      part(new THREE.BoxGeometry(0.12, 0.72, 2.7), B, [0.76, 0.72, 0.25]),
      part(new THREE.BoxGeometry(0.12, 0.72, 2.7), B, [-0.76, 0.72, 0.25]),
      part(new THREE.BoxGeometry(1.64, 0.08, 0.14), Y, [0, 1.1, -0.98]),
      part(new THREE.BoxGeometry(1.52, 0.7, 0.5), B, [0, 0.72, -1.0]),
      part(new THREE.BoxGeometry(1.5, 0.72, 0.12), B, [0, 0.72, 1.58]),
      part(new THREE.BoxGeometry(1.2, 0.5, 0.5), 0x3a2a24, [0, 0.62, 0.95]),
      part(new THREE.CylinderGeometry(0.05, 0.05, 1.3, 8), 0xc9ccd1, [0, 0.86, -0.5], [0, 0, Math.PI / 2]),
      part(new THREE.CylinderGeometry(0.04, 0.04, 0.3, 6), 0xc9ccd1, [0.55, 0.72, -0.5]),
      part(new THREE.CylinderGeometry(0.04, 0.04, 0.3, 6), 0xc9ccd1, [-0.55, 0.72, -0.5]),
    ];
    const head = new THREE.Group();
    if (this.type === 'train') {
      parts.push(
        part(new THREE.CylinderGeometry(0.38, 0.38, 1.15, 14), B, [0, 0.76, -1.8], [Math.PI / 2, 0, 0]),
        part(new THREE.CylinderGeometry(0.4, 0.4, 0.1, 14), Y, [0, 0.76, -1.45], [Math.PI / 2, 0, 0]),
        part(new THREE.CylinderGeometry(0.1, 0.13, 0.42, 8), K, [0, 1.2, -1.9]),
        part(new THREE.CylinderGeometry(0.17, 0.1, 0.14, 8), K, [0, 1.46, -1.9]),
        part(new THREE.BoxGeometry(1.0, 0.2, 0.5), K, [0, 0.3, -2.25]),
        part(new THREE.CylinderGeometry(0.5, 0.5, 0.08, 18), 0xd9d4c8, [0, 0.8, -2.4], [Math.PI / 2, 0, 0]),
        part(new THREE.TorusGeometry(0.17, 0.035, 5, 10, Math.PI), 0x3a1a12, [0, 0.66, -2.45], [0, 0, Math.PI]),
        part(new THREE.SphereGeometry(0.07, 8, 6), 0xe88a8a, [0.3, 0.7, -2.44]),
        part(new THREE.SphereGeometry(0.07, 8, 6), 0xe88a8a, [-0.3, 0.7, -2.44]),
      );
      for (const sx of [-0.17, 0.17]) { const e = makeEye(0.13); e.position.set(sx, 0.9, -2.42); this.front.add(e); this.eyes.push(e); }
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), MAT.glow); lamp.position.set(0, 1.18, -2.25); this.front.add(lamp);
    } else if (this.type === 'shark') {
      // a shark head is the nose of the car, with a fin on top
      parts.push(part(new THREE.SphereGeometry(0.9, 16, 12), B, [0, 0.78, -1.75], [0, 0, 0], [0.88, 0.62, 1.25]));
      parts.push(part(new THREE.SphereGeometry(0.86, 16, 12), 0xeef2f5, [0, 0.62, -1.82], [0, 0, 0], [0.8, 0.42, 1.18]));
      parts.push(part(new THREE.ConeGeometry(0.42, 1.0, 4), D, [0, 1.42, -1.35], [-0.35, 0, 0], [0.28, 1, 1]));
      for (let k = -3; k <= 3; k++) parts.push(part(new THREE.ConeGeometry(0.05, 0.14, 4), 0xffffff, [k * 0.1, 0.55, -2.78 + Math.abs(k) * 0.05], [Math.PI, 0, 0]));
      parts.push(part(new THREE.BoxGeometry(0.75, 0.04, 0.1), 0x2a1a12, [0, 0.6, -2.82]));
      for (const sx of [-0.36, 0.36]) { const e = makeEye(0.16); e.position.set(sx, 1.08, -2.35); e.rotation.y = sx * 0.6; this.front.add(e); this.eyes.push(e); }
    } else {
      // a long neck and a head that can turn to look at the rider
      const neckTop = V3(0, 0.98, -2.55);
      parts.push(part(new THREE.CylinderGeometry(0.2, 0.3, 1.0, 10), this.type === 'ship' ? 0x6b4423 : B, [0, 0.74, -2.0], [-0.95, 0, 0]));
      head.position.copy(neckTop); head.scale.setScalar(0.78);
      const hp = [
        part(new THREE.SphereGeometry(0.5, 16, 12), B, [0, 0.12, -0.2], [0, 0, 0], [1, 0.82, 1.1]),
        part(new THREE.SphereGeometry(0.38, 14, 10), B, [0, -0.02, -0.72], [0, 0, 0], [1, 0.75, 1.05]),
        part(new THREE.SphereGeometry(0.3, 12, 8), Y, [0, -0.14, -0.62], [0, 0, 0], [1.1, 0.4, 1.0]),
        part(new THREE.TorusGeometry(0.2, 0.03, 5, 10, Math.PI), 0x3a1a12, [0, -0.1, -1.05], [0.3, 0, Math.PI]),
        part(new THREE.SphereGeometry(0.04, 6, 5), 0x2a1a12, [0.1, 0.08, -1.1]),
        part(new THREE.SphereGeometry(0.04, 6, 5), 0x2a1a12, [-0.1, 0.08, -1.1]),
      ];
      if (this.type === 'ship') {
        hp.length = 0;
        hp.push(part(new THREE.SphereGeometry(0.5, 16, 12), 0xe8352a, [0, 0.15, -0.2], [0, 0, 0], [0.95, 1, 1]));
        hp.push(part(new THREE.ConeGeometry(0.22, 0.6, 8), 0xffc61a, [0, 0.0, -0.75], [-Math.PI / 2 - 0.4, 0, 0]));
        hp.push(part(new THREE.SphereGeometry(0.2, 10, 8), 0x2f7fe0, [0, 0.62, 0.05], [0, 0, 0], [0.6, 1, 1.2]));
        hp.push(part(new THREE.SphereGeometry(0.22, 10, 8), 0xffffff, [0, 0.12, -0.55], [0, 0, 0], [1.4, 0.6, 0.5]));
      } else if (this.type === 'dragon') {
        hp.push(part(new THREE.ConeGeometry(0.09, 0.5, 6), 0xf2ead8, [0.25, 0.55, 0.0], [-0.5, 0, -0.35]));
        hp.push(part(new THREE.ConeGeometry(0.09, 0.5, 6), 0xf2ead8, [-0.25, 0.55, 0.0], [-0.5, 0, 0.35]));
        hp.push(part(new THREE.ConeGeometry(0.06, 0.14, 4), 0xffffff, [0.14, -0.24, -0.95], [Math.PI, 0, 0]));
        hp.push(part(new THREE.ConeGeometry(0.06, 0.14, 4), 0xffffff, [-0.14, -0.24, -0.95], [Math.PI, 0, 0]));
      } else {
        for (let k = 0; k < 3; k++) hp.push(part(new THREE.ConeGeometry(0.1, 0.28, 4), Y, [0, 0.52 - k * 0.04, 0.05 + k * 0.22], [0.3, 0, 0]));
      }
      const hm = new THREE.Mesh(merge(hp), MAT.v); hm.castShadow = true; head.add(hm);
      for (const sx of [-0.24, 0.24]) { const e = makeEye(0.17); e.position.set(sx, 0.42, -0.42); head.add(e); this.eyes.push(e); }
      this.front.add(head);
      if (this.type === 'dragon') {
        this.wings = [];
        for (const sx of [-1, 1]) {
          const w = new THREE.Group(); w.position.set(sx * 0.8, 0.8, 0.4); w.scale.setScalar(0.75);
          const g = new THREE.BufferGeometry();
          g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -0.9, sx * 2.2, 0.3, -0.2, 0, 0, 0.9, sx * 2.2, 0.3, -0.2, sx * 1.6, 0.1, 0.8, 0, 0, 0.9], 3));
          g.computeVertexNormals();
          const mat = new THREE.MeshLambertMaterial({ color: this.sk.dark, side: THREE.DoubleSide });
          w.add(new THREE.Mesh(g, mat));
          this.front.add(w); this.wings.push(w);
        }
      }
    }
    this.head = head;
    const m = new THREE.Mesh(merge(parts), MAT.v); m.castShadow = true;
    this.front.add(m);
  }
  // the rider's own arms, reaching from just below the view to the lap bar
  buildRider() {
    const skin = 0xe9b88a, sleeve = 0x3a8fe0;
    this.arms = [];
    for (const sx of [-1, 1]) {
      const a = new THREE.Group(); a.position.set(sx * 0.3, 1.38, 0.28);
      const len = 0.78;
      a.add(new THREE.Mesh(merge([
        part(new THREE.CylinderGeometry(0.05, 0.048, len * 0.55, 8), sleeve, [0, -len * 0.275, 0]),
        part(new THREE.CylinderGeometry(0.042, 0.04, len * 0.45, 8), skin, [0, -len * 0.775, 0]),
        part(new THREE.SphereGeometry(0.085, 10, 8), skin, [0, -len - 0.02, 0], [0, 0, 0], [1, 0.8, 1.15]),
        part(new THREE.BoxGeometry(0.15, 0.06, 0.05), skin, [0, -len - 0.05, -0.06]),
      ]), MAT.v));
      a.userData.sx = sx;
      this.front.add(a); this.arms.push(a);
    }
  }
  attach(rig, scene) {
    rig.add(this.front);
    for (const c of this.cars) scene.add(c);
  }
  dispose() {
    for (const o of [this.front, ...this.cars]) {
      o.parent && o.parent.remove(o);
      o.traverse((m) => { if (m.isMesh && m.geometry) m.geometry.dispose(); });
    }
  }
  lookBack(sec = 1.6) { if (this.type !== 'train') this.lookBackT = sec; }
  // info: { dt, lean, turn (-1..1, curve ahead), drop (0..1), happy (bool) }
  update(i) {
    const dt = i.dt; this.t += dt;
    // blinking
    this.blinkT -= dt;
    if (this.blinkT < 0) { this.blinkK = 0.16; this.blinkT = 2.5 + Math.random() * 3; }
    this.blinkK = Math.max(0, this.blinkK - dt);
    const lidY = this.blinkK > 0 ? 0.12 : i.happy ? 0.55 : 1;
    // pupils look into the curve (and at the rider when the head turns back)
    for (const e of this.eyes) {
      const { lid, pivot } = e.userData;
      lid.scale.y += (lidY - lid.scale.y) * Math.min(1, dt * 25);
      const tx = clamp(-i.turn * 0.6, -0.55, 0.55) + Math.sin(this.t * 0.7) * 0.08, ty = i.drop > 0.3 ? -0.3 : 0.05 + Math.sin(this.t * 0.5) * 0.05;
      pivot.rotation.y += (tx - pivot.rotation.y) * Math.min(1, dt * 6);
      pivot.rotation.x += (ty - pivot.rotation.x) * Math.min(1, dt * 6);
    }
    if (this.head && this.type !== 'train') {
      this.lookBackT = Math.max(0, this.lookBackT - dt);
      const want = this.lookBackT > 0.2 ? Math.PI * 0.92 : clamp(-i.turn * 0.5, -0.5, 0.5);
      this.head.rotation.y += (want - this.head.rotation.y) * Math.min(1, dt * 4);
      this.head.rotation.x = Math.sin(this.t * 2.2) * 0.04 + (i.happy ? Math.sin(this.t * 7) * 0.12 : 0) + i.drop * 0.25;
    }
    if (this.wings) {
      const flap = Math.sin(this.t * (2 + i.speed * 0.25)) * (0.25 + i.drop * 0.4);
      this.wings[0].rotation.z = -flap; this.wings[1].rotation.z = flap;
    }
    // hands up on the big drops, otherwise holding the bar
    const up = i.drop > 0.35 || i.happy ? 1 : 0;
    this.handsUp = lerp(this.handsUp || 0, up, Math.min(1, dt * 4));
    const hu = this.handsUp;
    for (const a of this.arms) {
      a.position.x = a.userData.sx * lerp(0.3, 0.24, hu) + i.lean * 0.42;
      const sx = a.userData.sx;
      a.rotation.x = lerp(0.95, -1.0, hu);
      a.rotation.z = sx * lerp(0.12, 2.72 + Math.sin(this.t * 9 + sx) * 0.1 * hu, hu);
      a.position.y = lerp(1.38, 1.5, hu);
    }
    for (let k = 0; k < this.kids.length; k++) {
      const c = this.kids[k];
      const [l, r] = c.userData.arms;
      const wave = Math.sin(this.t * 8 + k) * 0.25 * hu;
      l.rotation.z = lerp(-0.3, -2.8 + wave, hu); r.rotation.z = lerp(0.3, 2.8 - wave, hu);
      c.rotation.z = Math.sin(this.t * 3 + k) * 0.04 - i.lean * 0.08;
    }
  }
}
