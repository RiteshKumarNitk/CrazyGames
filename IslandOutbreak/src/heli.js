// The drop-off at the start of a run: a low-poly helicopter comes in over the landing spot, hangs there for a
// moment and flies off. Looks only: it never touches anything and it is gone a few seconds into the run.
import * as THREE from 'three';
import { part, merge, MAT } from './island/util.js';

const IN = 2.6, HOVER = 1.2, OUT = 3.4; // seconds: flying in, hanging over the landing spot, flying off
const ease = (t) => t * t * (3 - 2 * t);

function heliMesh() {
  const g = new THREE.Group(), S = [];
  const B = (w, h, d, c, x, y, z, rx = 0, ry = 0, rz = 0) => S.push(part(new THREE.BoxGeometry(w, h, d), c, [x, y, z], [rx, ry, rz], [1, 1, 1], 0.05));
  const olive = 0x4d5a3a, dark = 0x2a2f2a;
  B(2.1, 1.7, 4.2, olive, 0, 0, 0); B(1.9, 1.0, 1.2, 0x223038, 0, 0.25, 2.3, -0.35); B(1.7, 0.5, 1.0, olive, 0, -0.55, 2.2);
  B(0.5, 0.5, 4.6, olive, 0, 0.35, -4.2); B(0.12, 1.4, 0.9, olive, 0, 0.95, -6.3, 0.3); B(1.6, 0.1, 0.6, olive, 0, 0.45, -5.8);
  for (const x of [-0.95, 0.95]) { B(0.12, 0.12, 3.6, dark, x, -1.35, 0.1); for (const z of [-0.9, 1.1]) B(0.08, 0.6, 0.08, dark, x * 0.9, -1.05, z); }
  B(0.9, 0.35, 0.9, dark, 0, 1.0, 0); B(1.05, 0.06, 0.6, 0x1d1d1d, 0, -0.2, 0.6); // engine housing, a door stripe
  for (const x of [-1.06, 1.06]) B(0.02, 0.9, 1.3, 0x1d2a33, x, 0.15, 0.6);
  const body = new THREE.Mesh(merge(S), MAT.v); body.castShadow = true; g.add(body);
  const rotor = new THREE.Mesh(merge([part(new THREE.BoxGeometry(10, 0.06, 0.32), dark), part(new THREE.BoxGeometry(0.32, 0.06, 10), dark), part(new THREE.CylinderGeometry(0.18, 0.18, 0.4, 6), dark, [0, 0.1, 0])]), MAT.v);
  rotor.position.y = 1.3; rotor.castShadow = true; g.add(rotor);
  const tail = new THREE.Mesh(merge([part(new THREE.BoxGeometry(0.04, 1.4, 0.18), dark), part(new THREE.BoxGeometry(0.04, 0.18, 1.4), dark)]), MAT.v);
  tail.position.set(0.12, 1.0, -6.5); g.add(tail);
  return { g, rotor, tail };
}

export class DropShip {
  constructor(scene) { this.scene = scene; this.m = null; this.t = -1; }
  get busy() { return this.t >= 0; }
  // land: { x, z, yaw } the spot; y: the ground there
  start(land, y) {
    if (!this.m) { this.m = heliMesh(); this.scene.add(this.m.g); }
    const dx = Math.sin(land.yaw), dz = Math.cos(land.yaw);
    this.a = new THREE.Vector3(land.x - dx * 75, y + 32, land.z - dz * 75); // from behind the player
    this.b = new THREE.Vector3(land.x + dx * 16 - dz * 7, y + 11, land.z + dz * 16 + dx * 7); // just ahead of the landing spot, where the player can see it
    this.c = new THREE.Vector3(land.x + dx * 130 + dz * 45, y + 45, land.z + dz * 130 - dx * 45); // away over the trees
    this.t = 0; this.m.g.visible = true; this.update(0);
  }
  stop() { this.t = -1; if (this.m) this.m.g.visible = false; }
  update(dt) {
    if (this.t < 0 || !this.m) return;
    this.t += dt;
    const g = this.m.g, P = g.position; let dir = null, tilt = 0;
    if (this.t < IN) { const k = ease(this.t / IN); P.lerpVectors(this.a, this.b, k); dir = _v.subVectors(this.b, this.a); tilt = 0.25 * (1 - k); }
    else if (this.t < IN + HOVER) { P.copy(this.b); P.y += Math.sin(this.t * 3) * 0.15; tilt = -0.05; }
    else if (this.t < IN + HOVER + OUT) { const k = (this.t - IN - HOVER) / OUT, e = k * k; P.lerpVectors(this.b, this.c, e); dir = _v.subVectors(this.c, this.b); tilt = 0.3 * Math.min(1, k * 3); }
    else { this.stop(); return; }
    if (dir) this.yaw = Math.atan2(dir.x, dir.z);
    g.rotation.set(tilt, this.yaw || 0, 0, 'YXZ');
    this.m.rotor.rotation.y += dt * 28; this.m.tail.rotation.x += dt * 40;
  }
}
const _v = new THREE.Vector3();
