// The Camp: the first safehouse is your base. Its upgrades are bought with coins and stay for good,
// and they are real things on the island: a sentry turret, a watchtower, a med station, a workbench
// and a radio.
import * as THREE from 'three';

export const CAMP = [
  { id: 'turret', name: 'Sentry Turret', costs: [250, 500, 900], desc: (l) => `Shoots zombies near the camp (${[0, 20, 30, 45][l]} damage, ${[0, 16, 20, 24][l]} m)` },
  { id: 'med', name: 'Med Station', costs: [200, 400, 700], desc: (l) => `Heals ${[0, 2, 4, 6][l]} health a second inside the camp cabin` },
  { id: 'tower', name: 'Watchtower', costs: [300, 600], desc: (l) => `Minimap shows zombies ${[40, 70, 120][l]} m away at night` },
  { id: 'bench', name: 'Workbench', costs: [150, 300, 500], desc: (l) => `Start every run with ${1 + l} grenade${l ? 's' : ''}` },
  { id: 'radio', name: 'Radio', costs: [200, 450], desc: (l) => (l ? `Supply drops land ${l > 1 ? 'much closer' : 'closer'} and bring +${l} grenade${l > 1 ? 's' : ''}` : 'Supply drops land closer and bring more grenades') },
];
export const TURRET = { dmg: [0, 20, 30, 45], rate: [0, 0.5, 0.4, 0.3], range: [0, 16, 20, 24] };
export const MED_HPS = [0, 2, 4, 6];
export const TOWER_RANGE = [40, 70, 120];

export function initCamp(save) {
  const C = save.camp && typeof save.camp === 'object' ? save.camp : {};
  save.camp = {};
  for (const u of CAMP) save.camp[u.id] = Math.min(u.costs.length, Math.max(0, Math.floor(C[u.id] || 0)));
  return save.camp;
}
export const campCost = (save, id) => { const u = CAMP.find((x) => x.id === id), l = save.camp[id] || 0; return l >= u.costs.length ? null : u.costs[l]; };
export function buyCamp(save, id) {
  const cost = campCost(save, id); if (cost === null) return { ok: false, reason: 'max' };
  if (save.coins < cost) return { ok: false, reason: 'coins' };
  save.coins -= cost; save.camp[id]++; return { ok: true };
}

const M = (hex, e = 0) => new THREE.MeshLambertMaterial({ color: hex, emissive: e, flatShading: true });
const box = (w, h, d, mat, x, y, z, g) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = true; g.add(m); return m; };
const WOOD = M(0x7a5232), DARK = M(0x2b2f36), METAL = M(0x55606a);
const _v = new THREE.Vector3(), _d = new THREE.Vector3();

export class Camp {
  constructor(scene, ground, house) {
    this.scene = scene; this.ground = ground; this.H = house; this.group = new THREE.Group(); scene.add(this.group);
    this.levels = {}; this.cool = 0; this.target = null; this.turret = null;
  }
  // a spot next to the camp cabin in its own frame (lx across, lz out from the door side)
  spot(lx, lz) { const [x, z] = this.H.toWorld(lx, lz); return { x, z, y: this.ground.terrain ? this.ground.terrain(x, z) : this.ground.height(x, z) }; }
  // rebuild what the levels show
  refresh(levels) {
    this.levels = { ...levels };
    for (const c of [...this.group.children]) this.group.remove(c);
    this.turret = null;
    if (!this.H) return;
    const rot = this.H.rot;
    if (levels.turret > 0) { // tripod, body and barrel that swing toward the target
      const p = this.spot(-1.6, 5.2), g = new THREE.Group(); g.position.set(p.x, p.y, p.z);
      for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2, leg = box(0.06, 0.9, 0.06, METAL, Math.sin(a) * 0.3, 0.42, Math.cos(a) * 0.3, g); leg.rotation.set(Math.cos(a) * 0.35, 0, -Math.sin(a) * 0.35); }
      const head = new THREE.Group(); head.position.y = 0.95; g.add(head);
      box(0.4, 0.3, 0.5, levels.turret > 2 ? M(0x3a4a2a) : DARK, 0, 0, 0, head);
      box(0.08, 0.08, 0.6 + 0.1 * levels.turret, METAL, 0.08, 0.02, 0.45, head);
      if (levels.turret > 1) box(0.08, 0.08, 0.7, METAL, -0.08, 0.02, 0.45, head);
      box(0.12, 0.06, 0.04, M(0xff4030, 0xff2010), 0, 0.12, 0.26, head); // sensor light
      const muzzle = new THREE.Object3D(); muzzle.position.set(0, 0.02, 0.85); head.add(muzzle);
      this.group.add(g); this.turret = { g, head, muzzle, pos: new THREE.Vector3(p.x, p.y + 0.95, p.z) };
    }
    if (levels.tower > 0) { // a wooden lookout beside the cabin
      const p = this.spot(-5.4, -1), g = new THREE.Group(); g.position.set(p.x, p.y, p.z); g.rotation.y = rot;
      const h = 3.4 + levels.tower * 1.2;
      for (const [x, z] of [[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]]) box(0.14, h, 0.14, WOOD, x, h / 2, z, g);
      box(1.9, 0.12, 1.9, WOOD, 0, h, 0, g);
      for (const [x, z, w, d] of [[0, -0.9, 1.9, 0.08], [0, 0.9, 1.9, 0.08], [-0.9, 0, 0.08, 1.9], [0.9, 0, 0.08, 1.9]]) box(w, 0.5, d, WOOD, x, h + 0.3, z, g);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(1.5, 0.8, 4), M(0x6e3226)); roof.position.y = h + 1.6; roof.rotation.y = Math.PI / 4; g.add(roof);
      for (let y = 0.4; y < h; y += 0.45) box(0.5, 0.05, 0.05, WOOD, 0, y, 0.78, g); // ladder
      this.group.add(g);
    }
    // inside the cabin: med station on the back wall, workbench on the side
    const inside = (lx, lz) => { const [x, z] = this.H.toWorld(lx, lz); return { x, z, y: this.H.floorY }; };
    if (levels.med > 0) {
      const p = inside(-1.2, -2.4), g = new THREE.Group(); g.position.set(p.x, p.y, p.z); g.rotation.y = rot;
      box(0.7, 0.9, 0.3, M(0xf0f0ea), 0, 0.95, 0, g);
      box(0.4, 0.1, 0.32, M(0xd02a2a, 0x400000), 0, 1.0, 0, g); box(0.1, 0.4, 0.32, M(0xd02a2a, 0x400000), 0, 1.0, 0, g);
      for (let k = 0; k < levels.med; k++) box(0.1, 0.18, 0.1, M(0xe8e0c0), -0.2 + k * 0.2, 0.3, 0.05, g); // bottles
      this.group.add(g);
    }
    if (levels.bench > 0) {
      const p = inside(2.75, 1.7), g = new THREE.Group(); g.position.set(p.x, p.y, p.z); g.rotation.y = rot + Math.PI / 2;
      box(1.2, 0.08, 0.6, WOOD, 0, 0.85, 0, g);
      for (const [x, z] of [[-0.5, -0.24], [0.5, -0.24], [-0.5, 0.24], [0.5, 0.24]]) box(0.07, 0.85, 0.07, WOOD, x, 0.42, z, g);
      for (let k = 0; k < levels.bench; k++) { const n = new THREE.Mesh(new THREE.IcosahedronGeometry(0.08, 0), M(0x3e5a2a)); n.position.set(-0.35 + k * 0.2, 0.97, 0); g.add(n); }
      box(0.3, 0.12, 0.15, METAL, 0.35, 0.95, 0, g);
      this.group.add(g);
    }
    if (levels.radio > 0) {
      const p = inside(1.3, -1.45), g = new THREE.Group(); g.position.set(p.x, p.y, p.z); g.rotation.y = rot; // on the table
      box(0.4, 0.25, 0.2, M(0x4a5a3a), 0, 0.93, 0, g); box(0.02, 0.5 + 0.2 * levels.radio, 0.02, METAL, 0.12, 1.3, 0, g);
      box(0.06, 0.04, 0.02, M(0x60ff60, 0x208020), -0.08, 0.98, 0.11, g);
      this.group.add(g);
    }
  }
  // the turret: aims at the nearest zombie in range with a clear line and fires; onHit(zombie, dmg, dir)
  update(dt, zombies, houses, fx, sfx, onHit, active = true) {
    const T = this.turret; if (!T) return;
    const L = this.levels.turret, R = TURRET.range[L];
    this.cool -= dt;
    let best = null, bd = R;
    if (active) for (const z of zombies) {
      if (!z.alive || z.rise > 0.3) continue;
      const d = Math.hypot(z.pos.x - T.pos.x, z.pos.z - T.pos.z);
      if (d < bd && !(houses && houses.segBlocked(T.pos, z.pos))) { bd = d; best = z; }
    }
    if (!best) { T.head.rotation.y += dt * 0.5; return; } // idle sweep
    const want = Math.atan2(best.pos.x - T.pos.x, best.pos.z - T.pos.z);
    let da = want - T.head.rotation.y; da = Math.atan2(Math.sin(da), Math.cos(da));
    T.head.rotation.y += da * Math.min(1, dt * 10);
    if (this.cool <= 0 && Math.abs(da) < 0.25) {
      this.cool = TURRET.rate[L];
      T.muzzle.getWorldPosition(_v); best.center(_d);
      fx.tracer(_v, _d); fx.muzzle(_v); fx.burst(_d, 5, 0x4a3d30, { speed: 3, life: 0.4, size: 0.08 });
      sfx && sfx.turret && sfx.turret(Math.max(0.05, 0.3 - bd * 0.01), _v); // heard from where the turret stands
      onHit(best, TURRET.dmg[L], _d.clone().sub(_v).normalize());
    }
  }
}
