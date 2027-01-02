// Safehouses: log cabins you can walk into, with a door you can open, close, lock and unlock.
// Zombies open unlocked doors, bash locked ones until they break, and a broken door can be repaired.
// Walls block the player, zombies, bullets and the camera. Houses are axis-aligned (turned in 90 degree
// steps), so every wall is a simple box.
import * as THREE from 'three';
import { part, boxAt, merge, MAT } from './island/util.js';
import { lookAt, weather, tileRows, gutters } from './trim.js';
import { flushBlocks } from './facade.js';
import { onStreet } from './island/city.js';
import { courseClear } from './island/course.js';
import { planSites, stairs, stairY, stepCount, treadTop, lowGround } from './buildings.js';
import { CAMP, PLAINS, LAGOON, VALLEY, LAKE, VOLCANO, RUINS, HELIX, CLIFF, shoreZ } from './island/track.js';

export const W = 7.2, D = 5.6, H = 2.8, T = 0.22; // outer size, wall height and thickness (metres)
export const DOOR_W = 1.3, DOOR_H = 2.15, DOOR_X = 1.4; // door width, height, offset along the front wall
export const DOOR_HP = 400;
const OPEN_ANGLE = 1.65; // radians, swings into the house
const REPAIR_TIME = 2.5;

const LOCKED_MAT = new THREE.MeshBasicMaterial({ color: 0xff3b2e });
const OPEN_MAT = new THREE.MeshBasicMaterial({ color: 0x4bd65a });
const LAMP_MAT = new THREE.MeshBasicMaterial({ color: 0xffd98a });

// one axis of a ray-box test (slab method) on the shared span S (t0..t1): narrows it; false when the ray misses
const S = { t0: 0, t1: 0 };
function slab(o, d, lo, hi) {
  if (Math.abs(d) < 1e-9) return o >= lo && o <= hi;
  let a = (lo - o) / d, c = (hi - o) / d; if (a > c) { const t = a; a = c; c = t; }
  if (a > S.t0) S.t0 = a; if (c < S.t1) S.t1 = c; return S.t0 <= S.t1;
}

export class House {
  constructor(id, cx, cz, rot, floorY, minG, outsideY) {
    this.id = id; this.cx = cx; this.cz = cz; this.rot = rot; this.floorY = floorY; this.minG = minG; this.outsideY = outsideY;
    this.c = Math.round(Math.cos(rot)); this.s = Math.round(Math.sin(rot));
    this.open = false; this.locked = false; this.broken = false; this.hp = DOOR_HP; this.maxHp = DOOR_HP;
    this.angle = 0; this.repairT = 0; this.pushT = 0; this.bashT = 0;
    // collision boxes in local space: [x0, x1, z0, z1, y0, y1] (y relative to the floor)
    const fz = D / 2, dl = DOOR_X - DOOR_W / 2, dr = DOOR_X + DOOR_W / 2;
    this.localWalls = [
      [-W / 2, W / 2, -fz, -fz + T, -1, H], [-W / 2, -W / 2 + T, -fz, fz, -1, H], [W / 2 - T, W / 2, -fz, fz, -1, H],
      [-W / 2, dl, fz - T, fz, -1, H], [dr, W / 2, fz - T, fz, -1, H], [dl, dr, fz - T, fz, DOOR_H, H],
    ];
    this.localDoor = [dl, dr, fz - T, fz, -1, DOOR_H];
    this.localFurniture = [[-W / 2 + T, -W / 2 + T + 1.05, -fz + T, -fz + T + 2.05, 0, 0.6], [0.4, 1.6, -1.65, -0.75, 0, 0.8], [W / 2 - T - 0.35, W / 2 - T, -1.3, 0.3, 0, 1.7]];
    this.walls = this.localWalls.map((b) => this.worldBox(b));
    this.door = this.worldBox(this.localDoor);
    this.furniture = this.localFurniture.map((b) => this.worldBox(b));
    const o = this.worldBox([-W / 2, W / 2, -D / 2, D / 2, -1, H + 2]);
    this.outer = o;
    this.stair = stairs(this, true, fz, 1, DOOR_X - (DOOR_W + 0.6) / 2, DOOR_X + (DOOR_W + 0.6) / 2, 0, floorY, Math.max(0, floorY - outsideY)); // the porch steps
  }
  // local <-> world (rotation by a multiple of 90 degrees about the house centre)
  toWorld(lx, lz) { return [this.cx + lx * this.c + lz * this.s, this.cz - lx * this.s + lz * this.c]; }
  toLocal(x, z) { const dx = x - this.cx, dz = z - this.cz; return [dx * this.c - dz * this.s, dx * this.s + dz * this.c]; }
  worldBox([x0, x1, z0, z1, y0, y1]) {
    const [ax, az] = this.toWorld(x0, z0), [bx, bz] = this.toWorld(x1, z1);
    return { x0: Math.min(ax, bx), x1: Math.max(ax, bx), z0: Math.min(az, bz), z1: Math.max(az, bz), y0: this.floorY + y0, y1: this.floorY + y1 };
  }
  inside(x, z) { const [lx, lz] = this.toLocal(x, z); return lx > -W / 2 + T && lx < W / 2 - T && lz > -D / 2 + T && lz < D / 2 - T * 0.5; }
  onFloor(x, z) { const [lx, lz] = this.toLocal(x, z); return Math.abs(lx) < W / 2 && Math.abs(lz) < D / 2; }
  // a point in front of (out) or behind (in) the door, `d` metres from the wall
  doorPoint(side, d = 1) { const [x, z] = this.toWorld(DOOR_X, side === 'out' ? D / 2 + d : D / 2 - T - d); return { x, z }; }
  doorCenter() { const [x, z] = this.toWorld(DOOR_X, D / 2 - T / 2); return { x, z }; }
  passable() { return this.open || this.broken; }
  closedBox() { return this.passable() ? null : this.door; }
  hitDoor(dmg) {
    if (this.passable()) return false;
    this.hp -= dmg; this.bashT = 0.25;
    if (this.hp <= 0) { this.hp = 0; this.broken = true; this.locked = false; this.open = false; return true; }
    return false;
  }
  repairStep(dt) {
    this.repairT += dt;
    if (this.repairT >= REPAIR_TIME) { this.repairT = 0; this.broken = false; this.hp = this.maxHp; this.open = false; return true; }
    return false;
  }

  build(scene, ground) {
    const g = new THREE.Group();
    g.position.set(this.cx, this.floorY, this.cz); g.rotation.y = this.rot;
    const S = [], logA = 0x8a5a36, logB = 0x7a4e2e, fz = D / 2, wl = lookAt(this.cx, this.cz); // the zone's dirt and moss on the logs (src/trim.js)
    if (ground) { // the porch steps go down to the lowest ground in front of the door
      const a0 = DOOR_X - (DOOR_W + 0.6) / 2, a1 = DOOR_X + (DOOR_W + 0.6) / 2;
      this.outsideY = Math.min(this.outsideY, lowGround(this, true, fz, 1, a0, a1, ground));
      this.stair = stairs(this, true, fz, 1, a0, a1, 0, this.floorY, Math.max(0, this.floorY - this.outsideY));
    }
    const logs = (x0, x1, z0, z1, y0, y1) => { // a wall of stacked logs between two corners
      for (let y = y0, k = 0; y < y1 - 0.01; y += 0.4, k++) {
        const h = Math.min(0.4, y1 - y);
        S.push(weather(boxAt(x1 - x0, h * 0.96, z1 - z0, k % 2 ? logA : logB, [(x0 + x1) / 2, y + h / 2, (z0 + z1) / 2], [0, 0, 0], [1, 1, 1], 0.08), wl));
      }
    };
    for (const [x0, x1, z0, z1, y0, y1] of this.localWalls) logs(x0, x1, z0, z1, Math.max(0, y0), y1);
    // corner posts
    for (const x of [-W / 2, W / 2]) for (const z of [-fz, fz]) S.push(weather(part(new THREE.CylinderGeometry(0.16, 0.16, H + 0.1, 6, 4), 0x5e3a22, [x, (H + 0.1) / 2, z]), wl));
    // windows: dark glass with boards nailed across (visual only, walls stay solid)
    const win = (x, z, ry) => {
      S.push(boxAt(1.0, 0.8, T + 0.06, 0x1d2a33, [x, 1.5, z], [0, ry, 0]));
      S.push(boxAt(1.16, 0.1, T + 0.1, 0x5e3a22, [x, 1.95, z], [0, ry, 0]));
      S.push(boxAt(1.16, 0.1, T + 0.1, 0x5e3a22, [x, 1.05, z], [0, ry, 0]));
      for (const a of [0.55, -0.45]) S.push(boxAt(1.15, 0.12, T + 0.12, 0xb08a5a, [x, 1.5, z], [0, ry, a], [1, 1, 1], 0.1));
    };
    win(-1.8, -fz + T / 2, 0); win(1.4, -fz + T / 2, 0); win(-W / 2 + T / 2, 0, Math.PI / 2); win(W / 2 - T / 2, 1.2, Math.PI / 2);
    // door frame
    S.push(boxAt(0.1, DOOR_H, T + 0.08, 0x4e2e18, [DOOR_X - DOOR_W / 2 - 0.05, DOOR_H / 2, fz - T / 2]));
    S.push(boxAt(0.1, DOOR_H, T + 0.08, 0x4e2e18, [DOOR_X + DOOR_W / 2 + 0.05, DOOR_H / 2, fz - T / 2]));
    S.push(boxAt(DOOR_W + 0.2, 0.12, T + 0.08, 0x4e2e18, [DOOR_X, DOOR_H + 0.06, fz - T / 2]));
    // floor and stone foundation down to the lowest ground under the house
    S.push(boxAt(W - 0.05, 0.1, D - 0.05, 0x9a7048, [0, -0.05, 0], [0, 0, 0], [1, 1, 1], 0.05));
    for (let x = -W / 2 + 0.6; x < W / 2; x += 0.6) S.push(boxAt(0.02, 0.012, D - 2 * T, 0x6e4a2c, [x, 0.002, 0]));
    const fh = this.floorY - this.minG + 0.7;
    S.push(weather(boxAt(W + 0.3, fh, D + 0.3, 0x7a7a72, [0, -0.1 - fh / 2, 0], [0, 0, 0], [1, 1, 1], 0.1), wl));
    // porch steps if the floor stands above the ground at the door
    const rise = this.floorY - this.outsideY, steps = stepCount(rise);
    for (let k = 0; k < steps; k++) { const hh = rise + treadTop(rise, steps, k); S.push(boxAt(DOOR_W + 0.6, hh, 0.42, 0x7a7a72, [DOOR_X, -rise + hh / 2, fz + 0.2 + 0.4 * k], [0, 0, 0], [1, 1, 1], 0.08)); }
    // furniture: bed, table and stools, shelf with tins, crate, rug, lantern
    const bx = -W / 2 + T + 0.52, bz = -fz + T + 1.02;
    S.push(boxAt(1.0, 0.32, 2.0, 0x6e4a2c, [bx, 0.16, bz]));
    S.push(boxAt(0.92, 0.14, 1.92, 0xd8d0b8, [bx, 0.39, bz]));
    S.push(boxAt(0.94, 0.1, 1.2, 0x5a6e8a, [bx, 0.48, bz + 0.35], [0, 0, 0], [1, 1, 1], 0.1));
    S.push(boxAt(0.6, 0.12, 0.35, 0xf0ece0, [bx, 0.52, bz - 0.72]));
    S.push(boxAt(1.2, 0.06, 0.9, 0x8a6040, [1.0, 0.77, -1.2]));
    for (const lx of [0.48, 1.52]) for (const lz of [-1.58, -0.82]) S.push(boxAt(0.06, 0.74, 0.06, 0x5e3a22, [lx, 0.37, lz]));
    for (const lx of [0.55, 1.45]) S.push(part(new THREE.CylinderGeometry(0.18, 0.16, 0.45, 6), 0x7a5232, [lx, 0.225, -0.35]));
    const shx = W / 2 - T - 0.17;
    S.push(boxAt(0.32, 1.7, 1.55, 0x6e4a2c, [shx, 0.85, -0.5]));
    for (let k = 0; k < 3; k++) {
      S.push(boxAt(0.34, 0.04, 1.5, 0x8a6040, [shx - 0.02, 0.35 + k * 0.5, -0.5]));
      for (let j = 0; j < 4; j++) S.push(part(new THREE.CylinderGeometry(0.06, 0.06, 0.14, 6), [0xb8302a, 0x2f6fb0, 0xd8b030, 0x3f7a3a][(j + k) % 4], [shx - 0.04, 0.44 + k * 0.5, -1.0 + j * 0.32]));
    }
    S.push(boxAt(0.7, 0.7, 0.7, 0xa87b45, [-W / 2 + T + 0.45, 0.35, fz - T - 0.55], [0, 0.3, 0], [1, 1, 1], 0.08));
    S.push(boxAt(2.0, 0.015, 1.4, 0x8a3a2a, [-0.3, 0.008, 0.4], [0, 0, 0], [1, 1, 1], 0.05));
    const body = new THREE.Mesh(merge(S), MAT.v); body.castShadow = true; body.receiveShadow = true; g.add(body);
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.18, 0.12), LAMP_MAT); lamp.position.set(1.2, 0.89, -1.3); g.add(lamp);
    // roof (hidden while the player is inside so the camera can see in)
    const RS = [], ang = 0.5, half = D / 2 + 0.45, slab = half / Math.cos(ang), ridge = H + half * Math.tan(ang);
    for (const side of [-1, 1]) RS.push(boxAt(W + 0.7, 0.14, slab, 0x6e3226, [0, H + (half * Math.tan(ang)) / 2 + 0.07, (side * half) / 2], [side * ang, 0, 0], [1, 1, 1], 0.08));
    const gable = new THREE.Shape(); gable.moveTo(-D / 2, 0); gable.lineTo(D / 2, 0); gable.lineTo(0, ridge - H); gable.closePath();
    for (const x of [-W / 2, W / 2 - 0.2]) { const eg = new THREE.ExtrudeGeometry(gable, { depth: 0.2, bevelEnabled: false }); eg.rotateY(Math.PI / 2); eg.translate(x, H, 0); RS.push(part(eg, 0x7a4e2e)); }
    RS.push(part(new THREE.CylinderGeometry(0.1, 0.1, 0.25, 6), 0x5a5a5a, [-W / 4, ridge + 0.05, -0.6]));
    tileRows(RS, W + 0.7, half, ang, H, 0x6e3226); gutters(RS, W + 0.7, half, H, fz, T, W / 2 - 0.45); // shingle rows, gutters and a downpipe
    this.roof = new THREE.Mesh(merge(RS), MAT.v); this.roof.castShadow = true; g.add(this.roof);
    // the door: hinge at the left edge, opening inward
    const hinge = new THREE.Group(); hinge.position.set(DOOR_X - DOOR_W / 2, 0, fz - T / 2); g.add(hinge);
    const DS = [boxAt(DOOR_W - 0.04, DOOR_H - 0.03, 0.08, 0x6a3f22, [DOOR_W / 2, DOOR_H / 2, 0], [0, 0, 0], [1, 1, 1], 0.06)];
    for (const y of [0.4, 1.75]) DS.push(boxAt(DOOR_W - 0.12, 0.12, 0.12, 0x5a3418, [DOOR_W / 2, y, 0]));
    DS.push(boxAt(0.12, 1.5, 0.12, 0x5a3418, [DOOR_W / 2, 1.07, 0], [0, 0, 0.62]));
    for (const z of [-0.08, 0.08]) DS.push(part(new THREE.SphereGeometry(0.045, 6, 4), 0xc9a24a, [DOOR_W - 0.16, 1.02, z]));
    this.leaf = new THREE.Mesh(merge(DS), MAT.v); this.leaf.castShadow = true; hinge.add(this.leaf);
    this.lockLights = [];
    for (const z of [-0.075, 0.075]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.02), OPEN_MAT); l.position.set(DOOR_W - 0.16, 1.18, z); hinge.add(l); this.lockLights.push(l); }
    this.hinge = hinge;
    // pieces of a broken door on the floor
    const BR = [];
    for (let k = 0; k < 4; k++) BR.push(boxAt(0.3, 0.06, 1.1 + k * 0.15, 0x6a3f22, [DOOR_X - 0.5 + k * 0.33, 0.04, fz - T - 0.9 - k * 0.1], [0, k * 0.4 - 0.6, 0]));
    this.debris = new THREE.Mesh(merge(BR), MAT.v); this.debris.visible = false; g.add(this.debris);
    scene.add(g); this.group = g;
  }
  update(dt, roofHidden) {
    const target = this.broken ? 0 : this.open ? OPEN_ANGLE : 0;
    this.angle += (target - this.angle) * Math.min(1, dt * 9);
    this.hinge.rotation.y = this.angle;
    this.leaf.visible = !this.broken; this.debris.visible = this.broken;
    for (const l of this.lockLights) { l.visible = !this.broken; l.material = this.locked ? LOCKED_MAT : OPEN_MAT; }
    // shake while being bashed
    if (this.bashT > 0) { this.bashT -= dt; this.hinge.position.x = DOOR_X - DOOR_W / 2 + (Math.random() - 0.5) * 0.04; } else this.hinge.position.x = DOOR_X - DOOR_W / 2;
    this.roof.visible = !roofHidden;
  }
}

// ---------------------------------------------------------------- the set of houses on the island
const ANCHORS = [
  { x: CAMP.x + 55, z: CAMP.z + 10 }, { x: PLAINS.x + 20, z: PLAINS.z + 70 }, { x: LAGOON.x + 55, z: LAGOON.z - 20 },
  { x: VALLEY.x - 20, z: VALLEY.z + 85 }, { x: LAKE.x + 60, z: LAKE.z + 40 },
  // four more, out where the island was all trees
  { x: 560, z: -40 }, { x: -320, z: 250 }, { x: 60, z: 560 }, { x: 380, z: 240 },
];
const AVOID = [[CAMP.x, CAMP.z, 42], [VOLCANO.x, VOLCANO.z, VOLCANO.r + 15], [RUINS.x, RUINS.z, 45], [HELIX.x, HELIX.z, 38], [CLIFF.x, CLIFF.z, 25], [LAKE.x, LAKE.z, LAKE.r + 10], [LAGOON.x, LAGOON.z, LAGOON.r + 12]];

export const TREES = { count: 7200, clear: 6, site: 4, land: 14 };
// the largest margin blocks() answers from its grid (a larger one reads every cabin and building)
export const BLOCK_M = 12;
export class Houses {
  // list: the safehouse cabins; blds: the walk-through buildings of the sites (src/buildings.js)
  constructor() { this.list = []; this.player = null; this.sites = []; this.blds = []; }
  // pick flat, dry spots away from roads, camp props and landmarks; the same island always gives the same houses
  plan(ground, track) {
    const ok = (cx, cz, rot) => {
      const tmp = new House(0, cx, cz, rot, 0, 0, 0), o = tmp.outer;
      for (const h of this.list) if (Math.hypot(h.cx - cx, h.cz - cz) < 45) return null;
      for (const [ax, az, r] of AVOID) if (Math.hypot(cx - ax, cz - az) < r) return null;
      let lo = 1e9, hi = -1e9;
      for (let x = o.x0 - 2.5; x <= o.x1 + 2.5; x += 1.2) for (let z = o.z0 - 2.5; z <= o.z1 + 2.5; z += 1.2) {
        if (!ground.inside(x, z, 25) || ground.depth(x, z) > 0 || z > shoreZ(x) - 50 || courseClear(x, z)) return null;
        const n = track.nearest(x, z); if (n && n.d < 15) return null;
        const y = ground.height(x, z); lo = Math.min(lo, y); hi = Math.max(hi, y);
      }
      if (hi - lo > 1.3) return null;
      const dp = tmp.doorPoint('out', 1.2), outY = ground.height(dp.x, dp.z);
      return { floorY: hi + 0.2, minG: lo, outY };
    };
    for (const A of ANCHORS) {
      let done = false;
      for (let r = 0; r <= 64 && !done; r += 4) {
        const n = Math.max(1, Math.round((2 * Math.PI * r) / 4));
        for (let k = 0; k < n && !done; k++) {
          const a = (k / n) * Math.PI * 2, cx = A.x + Math.cos(a) * r, cz = A.z + Math.sin(a) * r;
          let best = null;
          for (let q = 0; q < 4; q++) { // choose the turn whose door step is lowest
            const rot = (q * Math.PI) / 2, f = ok(cx, cz, rot);
            if (f && (!best || f.floorY - f.outY < best.f.floorY - best.f.outY)) best = { rot, f };
          }
          if (best) { this.list.push(new House(this.list.length, cx, cz, best.rot, best.f.floorY, best.f.minG, best.f.outY)); done = true; }
        }
      }
    }
    const S = planSites(ground, track, { avoid: AVOID, houses: this.list, shoreZ, courseClear });
    this.sites = S.sites; this.blds = S.blds;
    return this.list;
  }
  build(scene, ground) {
    for (const h of this.list) h.build(scene, ground);
    for (const b of this.blds) b.build(scene, ground);
    this.city = flushBlocks(scene); // Downtown's closed blocks, a mesh per tile (facade.js)
    this.stN = -1; // the steps were set again from the ground
    if (ground.solids) this.addSolids(ground.solids);
  }
  // the buildings' walls and big furniture are solid for bodies (and so for the zombie flow field); top: how tall each stands
  addSolids(solids) {
    for (const b of this.blds) for (const w of b.w2) { const id = solids.addBox((w.x0 + w.x1) / 2, (w.z0 + w.z1) / 2, (w.x1 - w.x0) / 2, (w.z1 - w.z0) / 2, 0, 'wall'); if (id >= 0) solids.S[id].top = w.y1 - b.floorY; }
  }
  // the walk-through building whose rooms (x, z) is in, or null
  buildingAt(x, z) { for (const b of this.blds) if (x > b.foot.x0 && x < b.foot.x1 && z > b.foot.z0 && z < b.foot.z1 && b.inside(x, z)) return b; return null; }
  // indoors at all: a cabin or a building's room (roofs, sound, footsteps)
  indoorAt(x, z) { return this.houseOf(x, z) || this.buildingAt(x, z); }
  // the site (x, z) is in (its clearing), or null
  // trees: 40% fewer than the island's 12000 (it had far more trees than houses to hold), and none in a clearing
  // round each cabin and building, each site, and the spot where a run lands
  treeBlock(x, z) {
    if (this.blocks(x, z, TREES.clear) || onStreet(x, z, 1.2)) return true; // Downtown's streets and pavements too
    for (const s of this.sites) if (!s.grid && Math.hypot(x - s.x, z - s.z) < s.r + TREES.site) return true; // Downtown: only its blocks
    for (const s of this.sites) if (Math.hypot(x - s.land.x, z - s.land.z) < TREES.land) return true;
    return false;
  }
  siteAt(x, z, m = 0) { for (const s of this.sites) if (Math.hypot(x - s.x, z - s.z) < s.r + m) return s; return null; }
  // the nearest stocked search spot within reach of p, or null
  lootNear(p, reach = 1.4) {
    let best = null, bd = reach;
    for (const b of this.blds) {
      if (p.x < b.foot.x0 - 3 || p.x > b.foot.x1 + 3 || p.z < b.foot.z0 - 3 || p.z > b.foot.z1 + 3) continue;
      for (const L of b.loot) { if (!L.stock) continue; const d = Math.hypot(L.x - p.x, L.z - p.z); if (d < bd && Math.abs(p.y - b.floorY) < 1.5) { bd = d; best = L; } }
    }
    return best;
  }
  *lootSpots() { for (const b of this.blds) for (const L of b.loot) yield L; }
  // the nearest doorway of a walk-through building within reach of p (in front of yaw, or right at it):
  // { x, z, yaw, w, b } where yaw turns a barricade across it, or null
  doorwayNear(p, yaw = null, reach = 2.6) {
    let best = null, bd = reach;
    const fx = yaw === null ? 0 : Math.sin(yaw), fz = yaw === null ? 0 : Math.cos(yaw);
    for (const b of this.blds) {
      if (b.tpl.container || p.x < b.foot.x0 - 4 || p.x > b.foot.x1 + 4 || p.z < b.foot.z0 - 4 || p.z > b.foot.z1 + 4) continue;
      for (const o of b.ops) {
        if (o.k !== 'd') continue;
        const [x, z] = o.horiz ? b.toWorld(o.c, o.fixed) : b.toWorld(o.fixed, o.c);
        const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz);
        if (d >= bd || (yaw !== null && d > 1.2 && (dx * fx + dz * fz) / d < 0.35)) continue;
        const [ax, az] = o.horiz ? [b.c, -b.s] : [b.s, b.c]; // the wall's direction in the world
        bd = d; best = { x, z, yaw: Math.atan2(-az, ax), w: o.w, b };
      }
    }
    return best;
  }
  // ground hooks
  // the height of the porch and doorway steps at x, z (NaN off them): the highest flight there
  stepAt(x, z) {
    const L = this.stairCell(x, z); if (!L) return NaN;
    let y = NaN; for (const S of L) { const v = stairY(S, x, z); if (v === v && !(v <= y)) y = v; }
    return y;
  }
  // the flights in a 16 m cell (built again when a cabin or a building is added)
  stairCell(x, z) {
    const n = this.list.length + this.blds.length;
    if (this.stN !== n) {
      this.stN = n; this.stGrid = new Map();
      for (const S of [...this.list.map((h) => h.stair), ...this.blds.flatMap((b) => b.stairs || [])]) {
        if (!S) continue;
        for (let i = Math.floor(S.x0 / 16); i <= Math.floor(S.x1 / 16); i++) for (let j = Math.floor(S.z0 / 16); j <= Math.floor(S.z1 / 16); j++) {
          const k = (i + 1024) * 4096 + j + 1024; if (!this.stGrid.has(k)) this.stGrid.set(k, []); this.stGrid.get(k).push(S);
        }
      }
    }
    return this.stGrid.get((Math.floor(x / 16) + 1024) * 4096 + Math.floor(z / 16) + 1024);
  }
  // the cabins and the buildings over a 16 m cell, each in list order (built again when one is added); Downtown made the
  // lists long, and the ground's depth asks this for every body every frame
  floorCell(x, z) {
    const n = this.list.length + this.blds.length;
    if (this.flN !== n) {
      this.flN = n; this.flGrid = new Map();
      const put = (x0, x1, z0, z1, it, kind) => {
        for (let i = Math.floor(x0 / 16); i <= Math.floor(x1 / 16); i++) for (let j = Math.floor(z0 / 16); j <= Math.floor(z1 / 16); j++) {
          const k = (i + 1024) * 4096 + j + 1024; let c = this.flGrid.get(k); if (!c) this.flGrid.set(k, (c = { h: [], b: [] })); c[kind].push(it);
        }
      };
      for (const h of this.list) put(h.outer.x0, h.outer.x1, h.outer.z0, h.outer.z1, h, 'h');
      for (const b of this.blds) put(b.foot.x0 - 0.05, b.foot.x1 + 0.05, b.foot.z0 - 0.05, b.foot.z1 + 0.05, b, 'b');
    }
    return this.flGrid.get((Math.floor(x / 16) + 1024) * 4096 + Math.floor(z / 16) + 1024);
  }
  floorAt(x, z) {
    const c = this.floorCell(x, z); if (!c) return NaN;
    for (const h of c.h) if (x > h.outer.x0 && x < h.outer.x1 && z > h.outer.z0 && z < h.outer.z1 && h.onFloor(x, z)) return h.floorY;
    for (const b of c.b) if (x > b.foot.x0 - 0.05 && x < b.foot.x1 + 0.05 && z > b.foot.z0 - 0.05 && z < b.foot.z1 + 0.05) return b.floorY;
    return NaN;
  }
  // is (x, z) within m of a cabin (or the way to its door) or a building? Within BLOCK_M it reads only the ones near
  // its 16 m cell (blockCell): the trees and the props ask tens of thousands of times, and Downtown made the lists long
  blocks(x, z, m = 3) {
    const c = m <= BLOCK_M ? this.blockCell(x, z) : null;
    if (m <= BLOCK_M && !c) return false;
    for (const h of c ? c.h : this.list) {
      if (x > h.outer.x0 - m && x < h.outer.x1 + m && z > h.outer.z0 - m && z < h.outer.z1 + m + 2) return true;
      const d = h.doorOut || (h.doorOut = h.doorPoint('out', 2.6)); if (Math.hypot(x - d.x, z - d.z) < m + 1.6) return true; // the way to the door, whichever way the cabin faces
    }
    for (const b of c ? c.b : this.blds) if (x > b.foot.x0 - m && x < b.foot.x1 + m && z > b.foot.z0 - m && z < b.foot.z1 + m) return true;
    return false;
  }
  // the cabins and the buildings that blocks() can find from a 16 m cell with any m up to BLOCK_M, each in list order
  // (built again when one is added)
  blockCell(x, z) {
    const n = this.list.length + this.blds.length;
    if (this.bkN !== n) {
      this.bkN = n; this.bkGrid = new Map(); const M = BLOCK_M;
      const put = (x0, x1, z0, z1, it, kind) => {
        for (let i = Math.floor(x0 / 16); i <= Math.floor(x1 / 16); i++) for (let j = Math.floor(z0 / 16); j <= Math.floor(z1 / 16); j++) {
          const k = (i + 1024) * 4096 + j + 1024; let c = this.bkGrid.get(k); if (!c) this.bkGrid.set(k, (c = { h: [], b: [] }));
          const L = c[kind]; if (L[L.length - 1] !== it) L.push(it);
        }
      };
      for (const h of this.list) {
        put(h.outer.x0 - M, h.outer.x1 + M, h.outer.z0 - M, h.outer.z1 + M + 2, h, 'h');
        const d = h.doorOut || (h.doorOut = h.doorPoint('out', 2.6)), r = M + 1.6; put(d.x - r, d.x + r, d.z - r, d.z + r, h, 'h');
      }
      for (const b of this.blds) put(b.foot.x0 - M, b.foot.x1 + M, b.foot.z0 - M, b.foot.z1 + M, b, 'b');
    }
    return this.bkGrid.get((Math.floor(x / 16) + 1024) * 4096 + Math.floor(z / 16) + 1024);
  }
  houseOf(x, z) { for (const h of this.list) if (h.inside(x, z)) return h; return null; }
  near(x, z, m) { return this.blocks(x, z, m); }
  *boxes(withFurniture = true, x = null, z = null, range = 20) {
    for (const h of this.list) {
      if (x !== null && (x < h.outer.x0 - range || x > h.outer.x1 + range || z < h.outer.z0 - range || z > h.outer.z1 + range)) continue;
      for (const b of h.walls) yield b;
      const d = h.closedBox(); if (d) yield d;
      if (withFurniture) for (const b of h.furniture) yield b;
    }
  }
  // push a circle (radius r, feet at y, ~1.7 m tall) out of every wall it overlaps; returns true on contact
  collide(p, r, y) {
    let hit = false;
    const push = (b) => { // every zombie, every frame: plain loops, no generator
      if (y > b.y1 - 0.05 || y + 1.7 < b.y0) return;
      if (p.x < b.x0 - r || p.x > b.x1 + r || p.z < b.z0 - r || p.z > b.z1 + r) return;
      const pl = p.x - (b.x0 - r), pr = b.x1 + r - p.x, pb = p.z - (b.z0 - r), pf = b.z1 + r - p.z, m = Math.min(pl, pr, pb, pf);
      if (m === pl) p.x = b.x0 - r; else if (m === pr) p.x = b.x1 + r; else if (m === pb) p.z = b.z0 - r; else p.z = b.z1 + r;
      hit = true;
    };
    for (let it = 0; it < 2; it++) for (const h of this.list) {
      if (p.x < h.outer.x0 - 4 || p.x > h.outer.x1 + 4 || p.z < h.outer.z0 - 4 || p.z > h.outer.z1 + 4) continue;
      for (const b of h.walls) push(b); const c = h.closedBox(); if (c) push(c); for (const b of h.furniture) push(b);
    }
    return hit;
  }
  // 3D ray against walls, closed doors and furniture: distance to the first hit or -1
  // hitMat: what the nearest hit is made of, for the bullet's impact (effects.js SURF): log cabins and barns wood,
  // warehouses and containers metal, the plastered buildings concrete
  rayHit(o, d, t0, maxT) {
    let best = -1, mat = 'wall';
    const test = (b, m) => { // no arrays per box: this runs for every acid glob and shot, every frame
      S.t0 = t0; S.t1 = best > 0 ? best : maxT;
      if (slab(o.x, d.x, b.x0, b.x1) && slab(o.y, d.y, b.y0, b.y1) && slab(o.z, d.z, b.z0, b.z1)) { best = S.t0; mat = m; }
    };
    for (const h of this.list) { for (const b of h.walls) test(b, 'wood'); const c = h.closedBox(); if (c) test(c, 'wood'); for (const b of h.furniture) test(b, 'wood'); }
    if (this.blds.length) { // the buildings whose box the ray's span touches: their walls (windows are gaps) and furniture
      const ex = o.x + d.x * maxT, ez = o.z + d.z * maxT, rx0 = Math.min(o.x, ex), rx1 = Math.max(o.x, ex), rz0 = Math.min(o.z, ez), rz1 = Math.max(o.z, ez);
      for (const B of this.blds) { const u = B.outer; if (rx1 < u.x0 || rx0 > u.x1 || rz1 < u.z0 || rz0 > u.z1) continue; const m = B.tpl.metal || B.tpl.container ? 'metal' : B.tpl.barn ? 'wood' : 'concrete'; for (const b of B.w3) test(b, m); }
    }
    this.hitMat = best > 0 ? mat : null;
    return best;
  }
  // is the straight line between two feet positions cut by a wall or closed door (melee through walls)?
  segBlocked(a, b) {
    const d = { x: b.x - a.x, y: 0, z: b.z - a.z }, len = Math.hypot(d.x, d.z); if (len < 1e-6) return false;
    d.x /= len; d.z /= len;
    const range = len + 2, hit = (box) => { S.t0 = 0; S.t1 = len; return slab(a.x, d.x, box.x0, box.x1) && slab(a.z, d.z, box.z0, box.z1); };
    for (const h of this.list) {
      if (a.x < h.outer.x0 - range || a.x > h.outer.x1 + range || a.z < h.outer.z0 - range || a.z > h.outer.z1 + range) continue;
      for (const box of h.walls) if (hit(box)) return true;
      const c = h.closedBox(); if (c && hit(c)) return true;
    }
    for (const B of this.blds) { // building walls between doorways, windows included (nothing bites or stabs through a window)
      const u = B.outer; if (Math.max(a.x, b.x) < u.x0 || Math.min(a.x, b.x) > u.x1 || Math.max(a.z, b.z) < u.z0 || Math.min(a.z, b.z) > u.z1) continue;
      for (const box of B.w2) if (box.y1 - B.floorY > 1.2 && hit(box)) return true;
    }
    return false;
  }
  // the door the player can use (within reach), if any
  doorNear(p, reach = 2.0) {
    let best = null, bd = reach;
    for (const h of this.list) { const c = h.doorCenter(), d = Math.hypot(c.x - p.x, c.z - p.z); if (d < bd && Math.abs(p.y - h.floorY) < 2) { bd = d; best = h; } }
    return best;
  }
  // can the door close now? (nobody standing in the doorway)
  doorwayClear(h, bodies) {
    const b = h.door, m = 0.3;
    for (const p of bodies) if (p.x > b.x0 - m && p.x < b.x1 + m && p.z > b.z0 - m && p.z < b.z1 + m) return false;
    return true;
  }
  update(dt, viewer) {
    const inside = viewer ? this.houseOf(viewer.x, viewer.z) : null;
    for (const h of this.list) h.update(dt, h === inside);
    const inB = viewer ? this.buildingAt(viewer.x, viewer.z) : null;
    for (const b of this.blds) for (const r of b.roofs) r.visible = b !== inB;
    // loot glints near the viewer: turning, and only while there is something to find
    this.glintT = (this.glintT || 0) + dt;
    for (const b of this.blds) {
      const near = viewer && viewer.x > b.foot.x0 - 14 && viewer.x < b.foot.x1 + 14 && viewer.z > b.foot.z0 - 14 && viewer.z < b.foot.z1 + 14;
      for (const L of b.loot) { if (!L.mesh) continue; const on = !!near && L.stock && Math.hypot(L.x - viewer.x, L.z - viewer.z) < 10; L.mesh.visible = on; if (on) { L.mesh.rotation.y = this.glintT * 2.5; L.mesh.position.y = L.y + Math.sin(this.glintT * 3 + L.x) * 0.06; } }
    }
  }
  // where a zombie should walk to reach the player when walls are in the way
  // returns { x, z, door } where door is a closed house door the zombie is standing at
  nav(z, target) {
    const hp = this.houseOf(target.x, target.z), hz = this.houseOf(z.x, z.z);
    if (hp === hz) return { x: target.x, z: target.z, door: null };
    const H = hz || hp, side = hz ? 'in' : 'out';
    const ap = H.doorPoint(side, 0.9), through = H.doorPoint(side === 'out' ? 'in' : 'out', 1.2);
    const dAp = Math.hypot(ap.x - z.x, ap.z - z.z);
    if (H.passable()) return dAp < 1.0 ? { x: through.x, z: through.z, door: null } : { x: ap.x, z: ap.z, door: null };
    return { x: ap.x, z: ap.z, door: dAp < 1.0 ? H : null };
  }
  setDoorStrength(mul) { for (const h of this.list) { const was = h.maxHp; h.maxHp = Math.round(DOOR_HP * mul); if (!h.broken) h.hp = Math.min(h.maxHp, h.hp + (h.maxHp - was)); } }
  reset() { for (const h of this.list) { h.open = false; h.locked = false; h.broken = false; h.hp = h.maxHp; h.repairT = 0; h.angle = 0; } }
}
