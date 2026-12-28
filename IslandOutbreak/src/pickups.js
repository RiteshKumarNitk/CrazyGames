// Pickups and grenades.
// Pickups: ammo boxes, medkits and grenades that zombies drop, crossbow bolts to take back, and supply crates that parachute in
// after a wave (a gun and grenades inside). Walk over one to take it. A gun lying on the ground (the one a new gun
// replaced) is taken the same way, once the player has stepped away from it (no swapping back and forth on the spot).
// A crate and a gun carry a name tag over them (label), so the player knows what is there before walking to it.
// When one is taken it flies to the player and shrinks (a crate shrinks where it stands), so the eye follows it to the
// card the HUD shows (Hud.loot). With calm set (reduced motion) it just goes.
// Grenades: thrown in an arc, bounce off the ground and walls, burst after a short fuse.
import * as THREE from 'three';
import { buildGunModel } from './gunModels.js';

const M = (hex) => new THREE.MeshLambertMaterial({ color: hex, flatShading: true });
const BEAM = new THREE.MeshBasicMaterial({ color: 0xffe36a, transparent: true, opacity: 0.22, depthWrite: false });
const add = (g, geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); g.add(m); return m; };

// a name tag that always faces the camera: one texture per text, kept
const TAGS = new Map(), DISPLAY = 'Bahnschrift, "DIN Condensed", "Roboto Condensed", "Arial Narrow", sans-serif';
function tag(text, color) {
  if (typeof document === 'undefined' || !text) return null; // the Node tests have no canvas
  let tex = TAGS.get(text + color);
  if (!tex) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 96; const g = c.getContext('2d');
    g.font = `600 44px ${DISPLAY}`; const w = Math.min(500, g.measureText(text).width + 52), x = (512 - w) / 2;
    g.fillStyle = 'rgba(10,12,13,0.8)'; g.beginPath(); g.roundRect ? g.roundRect(x, 12, w, 72, 16) : g.rect(x, 12, w, 72); g.fill();
    g.strokeStyle = color; g.lineWidth = 4; g.stroke();
    g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 50);
    tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; TAGS.set(text + color, tex);
  }
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false, fog: false }));
  s.scale.set(2.6, 0.49, 1); s.renderOrder = 20; s.name = 'tag';
  return s;
}
const RING = new THREE.MeshBasicMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide });
function model(kind, extra = {}) {
  const g = new THREE.Group();
  if (kind === 'gun') { // the gun itself on its side, a little over the ground, with a pale ring under it
    const M = buildGunModel(extra.gun), spin = new THREE.Group(); spin.name = 'spin';
    M.root.rotation.z = Math.PI / 2; M.root.scale.setScalar(1.5); spin.add(M.root); spin.position.y = 0.28; g.add(spin);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.58, 24), RING); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.04; g.add(ring);
  }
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
  g.traverse((o) => { if (o.isMesh && o.material !== BEAM && o.material !== RING) o.castShadow = true; });
  const t = tag(extra.label, kind === 'gun' ? '#9fd8ff' : '#ffe36a'); if (t) { t.position.y = kind === 'crate' ? 1.55 : 1.05; g.add(t); }
  return g;
}
const TAG_FAR = { crate: 45, gun: 28 }; // the name tag shows within this far

export class Pickups {
  constructor(scene) { this.scene = scene; this.list = []; this.flying = []; this.calm = false; }
  // extra: anything the game wants back when it is taken (e.g. { gun, grenades } in a crate; { gun, weapon } for a gun
  // on the ground); label: its name tag; away: metres the player must first step away before it can be taken
  spawn(kind, x, z, ground, extra = {}) {
    const m = model(kind, extra), y = ground.height(x, z);
    const P = { kind, m, x, z, y, life: kind === 'crate' ? 120 : kind === 'gun' ? 120 : 25, fall: kind === 'crate' ? 45 : 0, hop: kind === 'crate' || kind === 'gun' ? 0 : 0.5, t: Math.random() * 6, ...extra };
    m.position.set(x, y + P.fall, z);
    this.scene.add(m); this.list.push(P);
    return P;
  }
  // onTake(pickup) returns false to leave it (e.g. full health); onLand(pickup) for a crate touching down
  update(dt, player, ground, onTake, onLand) {
    this.fly(dt, player);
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
      if (P.kind === 'gun') { // a gun turns slowly over its ring; it blinks in its last 10 s
        const s = P.m.getObjectByName('spin'); s.rotation.y += dt * 0.9; s.position.y = 0.28 + Math.sin(P.t * 2.4) * 0.05;
        P.m.visible = P.life > 10 || Math.sin(P.t * 14) > 0;
      } else if (P.kind !== 'crate') { // small pickups bob and spin
        P.hop = Math.max(0, P.hop - dt);
        P.m.position.y = P.y + 0.1 + Math.sin(P.t * 3) * 0.06 + Math.sin(Math.min(1, P.hop * 2) * Math.PI) * 0.6;
        P.m.rotation.y += dt * 1.5;
        P.m.visible = P.life > 5 || Math.sin(P.t * 18) > 0; // blinks before it goes
      }
      const d = Math.hypot(player.pos.x - P.x, player.pos.z - P.z);
      const tg = P.m.getObjectByName('tag'); if (tg) tg.visible = d < (TAG_FAR[P.kind] || 20) && d > 1.6;
      if (P.away && d > P.away) P.away = 0; // stepped away once: now it can be taken
      if (player.hp > 0 && !P.away && d < (P.kind === 'crate' ? 1.4 : 1.2) && Math.abs(player.pos.y - P.y) < 1.5 && onTake(P) !== false) { this.taken(i); continue; }
      if (P.life <= 0) this.remove(i);
    }
  }
  // taken: off the list at once (it can't be taken twice); its model flies to the player for a moment, then goes
  taken(i) {
    const P = this.list[i]; this.list.splice(i, 1);
    if (this.calm) { this.drop(P); return; }
    const t = P.m.getObjectByName('tag'); if (t) t.visible = false;
    P.m.visible = true; this.flying.push({ P, t: 0, from: P.m.position.clone(), s: P.m.scale.x });
  }
  fly(dt, player) {
    for (let i = this.flying.length - 1; i >= 0; i--) {
      const F = this.flying[i], P = F.P; F.t += dt;
      const k = Math.min(1, F.t / FLY.t), e = k * k;
      if (P.kind === 'crate') P.m.position.y = F.from.y + Math.sin(k * Math.PI) * 0.35; // a crate pops open where it is
      else P.m.position.set(F.from.x + (player.pos.x - F.from.x) * e, F.from.y + (player.pos.y + FLY.up - F.from.y) * e + Math.sin(k * Math.PI) * 0.4, F.from.z + (player.pos.z - F.from.z) * e);
      P.m.scale.setScalar(F.s * Math.max(0.05, 1 - e * 0.85)); P.m.rotation.y += dt * 8;
      if (k >= 1) { this.drop(P); this.flying.splice(i, 1); }
    }
  }
  remove(i) { this.drop(this.list[i]); this.list.splice(i, 1); }
  drop(P) { this.scene.remove(P.m); const t = P.m.getObjectByName('tag'); if (t) t.material.dispose(); } // the tag's texture is kept for the next
  get crates() { return this.list.filter((p) => p.kind === 'crate'); }
  get guns() { return this.list.filter((p) => p.kind === 'gun'); }
  clear() { for (const P of this.list) this.drop(P); for (const F of this.flying) this.drop(F.P); this.list = []; this.flying = []; }
}
const FLY = { t: 0.3, up: 1.1 }; // seconds a taken pickup takes to reach the player, and how high on them it ends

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
