// Fuel barrels: red drums against the outside walls of the site buildings, most of them at the Fuel Stop. A bullet,
// a blast or the flamethrower sets one off: a short fuse (the flamethrower's is longer: the drum catches first and
// burns), then a blast that throws the dead back, sets the ones near it burning and sets off the drums beside it.
// What is left is a scorched wreck, still solid. Every run starts with them whole again.
// All the drums are two instanced meshes (bodies and rims): two draw calls whatever the count. The drum under
// the crosshair gets a pulsing red rim (one more mesh, drawn only while a drum is aimed at).
import * as THREE from 'three';
import { rng } from './island/util.js';

export const BARREL = {
  r: 0.4, h: 0.95,
  perSite: { fuel: 6, harbour: 4, farm: 3, flats: 2, hollow: 2 },
  fuse: 0.12, flameFuse: 1.4, chain: 3.6, chainFuse: 0.28, // seconds to the blast: shot, lit by the flamethrower, set off by a blast nearby
  blast: { radius: 5.5, dmg: 35, zdmg: 300, door: 160, fire: 7, burn: 3.5, burnDps: 14, cause: 'barrel' },
};
const RED = new THREE.Color(0xb3261e), WRECK = new THREE.Color(0x2b2522);
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0), _tilt = new THREE.Euler();

export class Barrels {
  constructor(scene) { this.scene = scene; this.list = []; this.body = null; this.rims = null; this.mark = null; this.aimed = null; }
  // seeded spots by the outside walls of the site buildings: off the doorways, clear of everything solid, on dry
  // ground and away from where the helicopter sets down; each one is solid (zombies walk round it)
  place(houses, ground, seed = 1771) {
    const R = rng(seed), spots = [];
    for (const s of houses.sites || []) {
      const want = BARREL.perSite[s.id] || 0, doors = [];
      for (const b of s.blds) for (const o of b.ops) if (o.k === 'd') doors.push(o.horiz ? b.toWorld(o.c, o.fixed) : b.toWorld(o.fixed, o.c));
      const ok = (x, z) => !houses.buildingAt(x, z) && !(ground.depth && ground.depth(x, z) > 0) && !(ground.walkable && !ground.walkable(x, z))
        && !(ground.solids && ground.solids.blocked(x, z, BARREL.r + 0.15)) && !doors.some(([dx, dz]) => Math.hypot(dx - x, dz - z) < 2.4)
        && !spots.some((p) => Math.hypot(p.x - x, p.z - z) < 0.85) && !(s.land && Math.hypot(s.land.x - x, s.land.z - z) < 7);
      let got = 0;
      for (let tries = 0; got < want && tries < want * 40 && s.blds.length; tries++) {
        const b = s.blds[Math.floor(R() * s.blds.length)], side = Math.floor(R() * 4), u = (R() * 2 - 1) * 0.8, w = b.tpl.w / 2, d = b.tpl.d / 2, out = BARREL.r + 0.35;
        const [lx, lz] = side === 0 ? [u * w, d + out] : side === 1 ? [u * w, -d - out] : side === 2 ? [w + out, u * d] : [-w - out, u * d];
        const [x, z] = b.toWorld(lx, lz);
        if (!ok(x, z)) continue;
        spots.push({ x, z }); got++;
        if (got < want && R() < 0.5) { // now and then a second drum beside it
          const a = R() * Math.PI * 2, x2 = x + Math.cos(a) * 0.86, z2 = z + Math.sin(a) * 0.86;
          if (ok(x2, z2)) { spots.push({ x: x2, z: z2 }); got++; }
        }
      }
    }
    const n = Math.max(1, spots.length);
    const geo = new THREE.CylinderGeometry(BARREL.r, BARREL.r, BARREL.h, 12); geo.translate(0, BARREL.h / 2, 0);
    const rim = new THREE.CylinderGeometry(BARREL.r + 0.018, BARREL.r + 0.018, 0.05, 12);
    this.body = new THREE.InstancedMesh(geo, new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true }), n);
    this.rims = new THREE.InstancedMesh(rim, new THREE.MeshLambertMaterial({ color: 0x4a1410, flatShading: true }), n * 2);
    for (const M of [this.body, this.rims]) { M.castShadow = true; M.receiveShadow = true; M.frustumCulled = false; this.scene.add(M); }
    // the aimed-at rim: the drum's shape a little bigger, inside out, so only its edge shows round the drum
    const shell = new THREE.CylinderGeometry(BARREL.r * 1.13, BARREL.r * 1.13, BARREL.h * 1.07, 12); shell.translate(0, BARREL.h / 2, 0);
    this.mark = new THREE.Mesh(shell, new THREE.MeshBasicMaterial({ color: 0xff4a24, side: THREE.BackSide, transparent: true, opacity: 0.7, depthWrite: false, fog: false }));
    this.mark.visible = false; this.mark.renderOrder = 2; this.scene.add(this.mark);
    this.list = spots.map((p, i) => {
      const y = ground.height(p.x, p.z), id = ground.solids ? ground.solids.addCircle(p.x, p.z, BARREL.r, 'barrel') : -1;
      return { i, x: p.x, z: p.z, y, yaw: R() * Math.PI * 2, fuse: -1, gone: false, flame: false, solid: id };
    });
    this.count = spots.length;
    this.reset();
    return this.count;
  }
  // the drum the crosshair is on (or null): a red rim that pulses with time t
  aim(b, t = 0) {
    this.aimed = b && !b.gone ? b : null; if (!this.mark) return;
    this.mark.visible = !!this.aimed; if (!this.aimed) return;
    this.mark.position.set(b.x, b.y - BARREL.h * 0.035, b.z); this.mark.material.opacity = 0.5 + 0.3 * Math.sin(t * 7);
  }
  // whole again (a new run)
  reset() {
    this.aim(null);
    if (!this.body) return;
    for (const b of this.list) { b.fuse = -1; b.gone = false; b.flame = false; this.draw(b); }
    this.body.instanceMatrix.needsUpdate = true; this.rims.instanceMatrix.needsUpdate = true; if (this.body.instanceColor) this.body.instanceColor.needsUpdate = true;
  }
  draw(b) {
    _q.setFromAxisAngle(_up, b.yaw);
    if (b.gone) { _tilt.set(0.18, b.yaw, 0.12); _q.setFromEuler(_tilt); } // a burst drum: squat, split and leaning
    _p.set(b.x, b.y, b.z); _s.set(b.gone ? 1.08 : 1, b.gone ? 0.5 : 1, b.gone ? 1.08 : 1);
    this.body.setMatrixAt(b.i, _m.compose(_p, _q, _s)); this.body.setColorAt(b.i, b.gone ? WRECK : RED);
    for (let k = 0; k < 2; k++) {
      _p.set(b.x, b.y + (k ? 0.68 : 0.3), b.z); _s.setScalar(b.gone ? 0 : 1);
      this.rims.setMatrixAt(b.i * 2 + k, _m.compose(_p, _q, _s));
    }
  }
  // the nearest whole drum a ray (o, unit d) meets between t0 and max: { b, t } or null
  rayHit(o, d, t0, max) {
    let best = null; const a = d.x * d.x + d.z * d.z; if (a < 1e-9) return null;
    for (const b of this.list) {
      if (b.gone) continue;
      const ox = o.x - b.x, oz = o.z - b.z, bq = 2 * (ox * d.x + oz * d.z), c = ox * ox + oz * oz - BARREL.r * BARREL.r, disc = bq * bq - 4 * a * c;
      if (disc < 0) continue;
      const t = (-bq - Math.sqrt(disc)) / (2 * a); if (t < t0 || t > max || (best && t > best.t)) continue;
      const y = o.y + d.y * t; if (y < b.y - 0.05 || y > b.y + BARREL.h + 0.05) continue;
      best = { b, t };
    }
    return best;
  }
  // whole drums within r of p (on the ground plane)
  near(p, r) { return this.list.filter((b) => !b.gone && Math.hypot(b.x - p.x, b.z - p.z) < r); }
  // whole drums inside a cone from o along unit dir (cos of its half angle), up to reach metres
  inCone(o, dir, cos, reach) {
    return this.list.filter((b) => {
      if (b.gone) return false;
      const dx = b.x - o.x, dy = b.y + BARREL.h / 2 - o.y, dz = b.z - o.z, d = Math.hypot(dx, dy, dz);
      return d < reach + BARREL.r && (dx * dir.x + dy * dir.y + dz * dir.z) / (d || 1) > cos;
    });
  }
  // set one off: the sooner fuse wins; flame: it burns until it goes
  ignite(b, fuse, flame = false) { if (b.gone) return false; if (b.fuse < 0 || fuse < b.fuse) b.fuse = fuse; b.flame = b.flame || flame; return true; }
  get burning() { return this.list.filter((b) => !b.gone && b.fuse >= 0); }
  // onBlast(drum) when one goes; onBurn(drum, dt) while one counts down
  update(dt, onBlast, onBurn) {
    let changed = false;
    for (const b of this.list) {
      if (b.gone || b.fuse < 0) continue;
      b.fuse -= dt;
      if (b.fuse > 0) { if (onBurn) onBurn(b, dt); continue; }
      b.gone = true; b.fuse = -1; this.draw(b); changed = true;
      if (onBlast) onBlast(b);
    }
    if (changed) { this.body.instanceMatrix.needsUpdate = true; this.rims.instanceMatrix.needsUpdate = true; if (this.body.instanceColor) this.body.instanceColor.needsUpdate = true; }
  }
}
