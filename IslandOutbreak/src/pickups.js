// Pickups and grenades.
// Pickups: ammo boxes, medkits and grenades that zombies drop, crossbow bolts to take back, and supply crates that parachute in
// after a wave (a gun and grenades inside). Walk over one to take it.
// Grenades: thrown in an arc, bounce off the ground and walls, burst after a short fuse.
import * as THREE from 'three';

const M = (hex) => new THREE.MeshLambertMaterial({ color: hex, flatShading: true });
const BEAM = new THREE.MeshBasicMaterial({ color: 0xffe36a, transparent: true, opacity: 0.22, depthWrite: false });
const add = (g, geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); g.add(m); return m; };

function model(kind) {
  const g = new THREE.Group();
  if (kind === 'ammo') {
    add(g, new THREE.BoxGeometry(0.46, 0.26, 0.3), M(0x5a6a38), 0, 0.13, 0);
    add(g, new THREE.BoxGeometry(0.47, 0.06, 0.31), M(0xd8b83a), 0, 0.18, 0);
    for (const x of [-0.12, 0, 0.12]) add(g, new THREE.CylinderGeometry(0.025, 0.025, 0.1, 6), M(0xd8a83a), x, 0.31, 0);
  } else if (kind === 'med') {
    add(g, new THREE.BoxGeometry(0.44, 0.3, 0.3), M(0xf2f2ee), 0, 0.15, 0);
    add(g, new THREE.BoxGeometry(0.26, 0.08, 0.31), M(0xd02a2a), 0, 0.17, 0);
    add(g, new THREE.BoxGeometry(0.08, 0.24, 0.31), M(0xd02a2a), 0, 0.17, 0);
  } else if (kind === 'grenade') {
    add(g, new THREE.IcosahedronGeometry(0.14, 1), M(0x3e5a2a), 0, 0.15, 0);
    add(g, new THREE.CylinderGeometry(0.04, 0.05, 0.08, 6), M(0x8a8a80), 0, 0.31, 0);
  } else if (kind === 'bolt') { // a crossbow bolt lying where it ended: walk over it to take it back
    const s = add(g, new THREE.CylinderGeometry(0.014, 0.014, 0.52, 5), M(0x7a5a32), 0, 0.08, 0); s.rotation.z = Math.PI / 2;
    const tip = add(g, new THREE.ConeGeometry(0.03, 0.08, 5), M(0xb0b6ba), 0.3, 0.08, 0); tip.rotation.z = -Math.PI / 2;
    for (const a of [0, 2.1, 4.2]) { const f = add(g, new THREE.BoxGeometry(0.09, 0.045, 0.005), M(0xe8dcc0), -0.22, 0.08 + Math.sin(a) * 0.022, Math.cos(a) * 0.022); f.rotation.x = a; }
  } else if (kind === 'crate') {
    add(g, new THREE.BoxGeometry(1, 0.7, 0.7), M(0x8a5a30), 0, 0.35, 0);
    for (const y of [0.1, 0.6]) add(g, new THREE.BoxGeometry(1.02, 0.08, 0.72), M(0x5a3a20), 0, y, 0);
    add(g, new THREE.BoxGeometry(0.4, 0.4, 0.02), M(0xf0e0b0), 0, 0.35, 0.36); // stencil plate
    // parachute (removed on landing) and a light beam so it is easy to find
    const chute = new THREE.Group(); chute.name = 'chute'; g.add(chute);
    add(chute, new THREE.SphereGeometry(1.6, 8, 4, 0, Math.PI * 2, 0, Math.PI / 2.4), new THREE.MeshLambertMaterial({ color: 0xe8e0c8, side: THREE.DoubleSide, flatShading: true }), 0, 3.2, 0);
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const l = add(chute, new THREE.CylinderGeometry(0.01, 0.01, 2.6, 3), M(0x333333), x * 0.6, 2.0, z * 0.6); l.rotation.set(z * 0.3, 0, -x * 0.3); }
    const beam = add(g, new THREE.CylinderGeometry(0.35, 0.35, 40, 8, 1, true), BEAM, 0, 20, 0); beam.name = 'beam';
  }
  g.traverse((o) => { if (o.isMesh && o.material !== BEAM) o.castShadow = true; });
  return g;
}

export class Pickups {
  constructor(scene) { this.scene = scene; this.list = []; }
  // extra: anything the game wants back when it is taken (e.g. { gun, grenades } in a crate)
  spawn(kind, x, z, ground, extra = {}) {
    const m = model(kind), y = ground.height(x, z);
    const P = { kind, m, x, z, y, life: kind === 'crate' ? 120 : 25, fall: kind === 'crate' ? 45 : 0, hop: kind === 'crate' ? 0 : 0.5, t: Math.random() * 6, ...extra };
    m.position.set(x, y + P.fall, z);
    this.scene.add(m); this.list.push(P);
    return P;
  }
  // onTake(pickup) returns false to leave it (e.g. full health); onLand(pickup) for a crate touching down
  update(dt, player, ground, onTake, onLand) {
    for (let i = this.list.length - 1; i >= 0; i--) {
      const P = this.list[i];
      P.t += dt; P.life -= dt;
      if (P.fall > 0) { // a crate floating down under its parachute
        P.fall = Math.max(0, P.fall - dt * 7);
        P.m.position.set(P.x + Math.sin(P.t * 0.8) * 0.3 * Math.min(1, P.fall / 5), P.y + P.fall, P.z);
        P.m.rotation.y += dt * 0.3;
        if (P.fall === 0) { const c = P.m.getObjectByName('chute'); if (c) P.m.remove(c); P.m.position.set(P.x, P.y, P.z); onLand && onLand(P); }
        continue;
      }
      if (P.kind !== 'crate') { // small pickups bob and spin
        P.hop = Math.max(0, P.hop - dt);
        P.m.position.y = P.y + 0.1 + Math.sin(P.t * 3) * 0.06 + Math.sin(Math.min(1, P.hop * 2) * Math.PI) * 0.6;
        P.m.rotation.y += dt * 1.5;
        P.m.visible = P.life > 5 || Math.sin(P.t * 18) > 0; // blinks before it goes
      }
      const d = Math.hypot(player.pos.x - P.x, player.pos.z - P.z);
      if (player.hp > 0 && d < (P.kind === 'crate' ? 1.4 : 1.2) && Math.abs(player.pos.y - P.y) < 1.5 && onTake(P) !== false) { this.remove(i); continue; }
      if (P.life <= 0) this.remove(i);
    }
  }
  remove(i) { this.scene.remove(this.list[i].m); this.list.splice(i, 1); }
  get crates() { return this.list.filter((p) => p.kind === 'crate'); }
  clear() { for (const P of this.list) this.scene.remove(P.m); this.list = []; }
}

// Grenades
const NADE_GEO = new THREE.IcosahedronGeometry(0.11, 0), NADE_MAT = M(0x3e5a2a);
const GRAV = 14, _a = new THREE.Vector3(), _b = new THREE.Vector3();
export const FUSE = 2;
export class Grenades {
  constructor(scene) { this.scene = scene; this.list = []; }
  throw(from, dir, speed = 20) {
    const m = new THREE.Mesh(NADE_GEO, NADE_MAT); m.position.copy(from); m.castShadow = true; this.scene.add(m);
    const v = dir.clone().normalize().multiplyScalar(speed); v.y += 4.5; // a lob
    this.list.push({ m, p: from.clone(), v, t: FUSE });
  }
  // onBounce(vol) for a sound; onBurst(position) when the fuse runs out
  update(dt, ground, houses, onBounce, onBurst) {
    for (let i = this.list.length - 1; i >= 0; i--) {
      const g = this.list[i];
      g.t -= dt;
      _a.copy(g.p);
      g.v.y -= GRAV * dt;
      g.p.addScaledVector(g.v, dt);
      if (houses) { // a wall in the way: bounce back off it
        _b.subVectors(g.p, _a); const len = _b.length();
        if (len > 1e-5 && houses.rayHit(_a, _b.divideScalar(len), 0, len + 0.12) >= 0) { g.p.copy(_a); g.v.x *= -0.45; g.v.z *= -0.45; onBounce && onBounce(Math.min(1, g.v.length() / 10)); }
      }
      const h = ground.height(g.p.x, g.p.z) + 0.1;
      if (g.p.y < h) {
        g.p.y = h;
        if (Math.abs(g.v.y) > 1.5) onBounce && onBounce(Math.min(1, Math.abs(g.v.y) / 10));
        g.v.y = Math.abs(g.v.y) * 0.4; g.v.x *= 0.65; g.v.z *= 0.65;
        if (g.v.y < 0.6) g.v.y = 0;
      }
      g.m.position.copy(g.p); g.m.rotation.x += dt * 9; g.m.rotation.z += dt * 6;
      if (g.t <= 0) { this.scene.remove(g.m); this.list.splice(i, 1); onBurst(g.p.clone()); }
    }
  }
  clear() { for (const g of this.list) this.scene.remove(g.m); this.list = []; }
}
