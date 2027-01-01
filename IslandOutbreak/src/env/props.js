// Places the abandoned-island scenery: military checkpoints on the road, wrecked cars, a deserted
// army camp, campsites, damaged cabins, streetlights, fences, signs, debris and dead trees.
// Everything is placed in small "stories" (a checkpoint has its booth, barriers, sandbags, signs and
// a floodlight together) so the island looks left behind rather than randomly decorated.
//
// Scenery only: nothing is added to collisions, walkable ground, zombie navigation or bullet rays.
// Props keep clear of the safehouses, their doors, the camp upgrade spots and water.
// Draw calls stay low: props are merged into one mesh per 80 m tile (big props) plus one per tile
// for small debris (drawn closer), dead trees and weeds are instanced, signs share one texture.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rng, merge, MAT } from '../island/util.js';
import { plants, BOUNDS1, QUALITY } from '../island/world.js';
import { TREE_R } from '../collision.js';
import { CAMP, PLAINS, VALLEY, RUINS, VOLCANO, HELIX, CLIFF } from '../island/track.js';
import { W as HW, D as HD } from '../houses.js';
import * as K from './kit.js';

const TILE = 80;
const SIGN_KINDS = ['quarantine', 'danger', 'keepout', 'evac', 'checkpoint', 'stop', 'infected', 'help'];

export function buildProps({ track, ground, houses, gfx, scene, stationS = 0 }) {
  const rnd = rng(90210);
  K.setKitRandom(rnd);
  const R = (a, b) => a + (b - a) * rnd();
  const chance = (p) => rnd() < p;
  const dens = gfx.props; // optional extras scale with the graphics setting; story pieces always stay
  const tiles = new Map(); // key -> { big: [], detail: [] }
  const emitters = [], signs = [], taken = [], deadTrees = [], weeds = [], spots = []; // spots: where each story is (for debug views)
  const stats = { pieces: 0, skipped: 0 };

  // ---------------------------------------------------------------- where things may go
  const reserved = [];
  for (const H of houses.list) {
    const d = H.doorPoint('out', 3.5); reserved.push({ x: d.x, z: d.z, r: 4.2 }); // the way in and out of every safehouse
  }
  const H0 = houses.list[0];
  if (H0) for (const [lx, lz] of [[-1.6, 5.2], [-5.4, -1]]) { const [x, z] = H0.toWorld(lx, lz); reserved.push({ x, z, r: 2.6 }); } // camp turret and lookout
  const landmarks = [[RUINS.x - 15, RUINS.z, 26], [HELIX.x, HELIX.z, 32], [CLIFF.x, CLIFF.z, 16], [VOLCANO.x, VOLCANO.z, 60]];
  const near = (list, x, z, r) => list.some((o) => Math.hypot(o.x - x, o.z - z) < o.r + r);
  // ok(x, z, r): dry, gentle, not on a house, its door or the road (unless road is allowed)
  const ok = (x, z, r, { road = false, house = 1.6, roadMin = 3.6 } = {}) => {
    if (!ground.inside(x, z, 24)) return false;
    const h = ground.terrain(x, z);
    for (const [dx, dz] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) {
      if (ground.depth(x + dx, z + dz) > 0.01) return false;
      if (Math.abs(ground.terrain(x + dx, z + dz) - h) > 0.35 + r * 0.32) return false;
    }
    if (houses.blocks(x, z, r + house)) return false;
    if (near(reserved, x, z, r) || near(taken, x, z, r * 0.8)) return false;
    for (const [lx, lz, lr] of landmarks) if (Math.hypot(lx - x, lz - z) < lr + r) return false;
    const n = track.nearest(x, z);
    if (n && n.d < (road ? roadMin : 7) + r * (road ? 0.3 : 1)) return false;
    return true;
  };
  const yAt = (x, z, r) => {
    let y = ground.terrain(x, z);
    for (const [dx, dz] of [[r, 0], [-r, 0], [0, r], [0, -r]]) y = Math.min(y, ground.terrain(x + dx, z + dz));
    return y - 0.04;
  };

  // ---------------------------------------------------------------- putting one piece in the world
  const _m = new THREE.Matrix4(), _v = new THREE.Vector3();
  // place(builder, x, z, rotY, r, opts): builds the piece in its own frame and moves it into place
  const place = (fn, x, z, rot, r, opts = {}) => {
    if (!opts.force && !ok(x, z, r, opts)) { stats.skipped++; return false; }
    const G = [], E = [], S = [];
    fn(G, E, S);
    if (!opts.detail && ground.solids) ground.solids.addPiece(G, x, z, rot, 'prop'); // collision shapes from the parts, before they move
    const y = opts.y ?? yAt(x, z, r);
    _m.makeRotationY(rot).setPosition(x, y, z);
    const key = Math.floor((x - BOUNDS1.x0) / TILE) + ':' + Math.floor((z - BOUNDS1.z0) / TILE);
    let t = tiles.get(key); if (!t) tiles.set(key, (t = { big: [], detail: [] }));
    for (const g of G) { g.applyMatrix4(_m); t[opts.detail ? 'detail' : 'big'].push(g); }
    for (const e of E) { _v.set(e.x, e.y, e.z).applyMatrix4(_m); emitters.push({ ...e, x: _v.x, y: _v.y, z: _v.z, seed: rnd() }); }
    for (const s of S) signs.push({ ...s, m: _m.clone() });
    if (!opts.detail) taken.push({ x, z, r });
    stats.pieces++;
    if (opts.weeds) for (let k = 0; k < opts.weeds; k++) { const a = rnd() * 6.28, d = r + R(0.1, 1.2); weeds.push([x + Math.cos(a) * d, z + Math.sin(a) * d]); }
    return true;
  };
  const faceTo = (dx, dz) => Math.atan2(dx, dz); // rotY that turns the piece's front (+z) toward (dx, dz)
  const alongX = (dx, dz) => Math.atan2(-dz, dx); // rotY that turns the piece's +x along (dx, dz)

  // ---------------------------------------------------------------- the road
  const f = { p: new THREE.Vector3(), t: new THREE.Vector3(), r: new THREE.Vector3(), u: new THREE.Vector3() };
  const L = track.N * track.ds;
  const roadOk = (s) => {
    const i = Math.floor(((s % L) + L) % L / track.ds);
    if (track.tunnel[i]) return false;
    track.frame(((s % L) + L) % L, f);
    return Math.abs(ground.terrain(f.p.x, f.p.z) - f.p.y) < 1.6 && ground.inside(f.p.x, f.p.z, 30) && ground.depth(f.p.x, f.p.z) < 0.01;
  };
  const at = (s, d) => { track.frame(((s % L) + L) % L, f); return { x: f.p.x + f.r.x * d, z: f.p.z + f.r.z * d, tx: f.t.x, tz: f.t.z, rx: f.r.x, rz: f.r.z }; };
  const nearStation = (s) => Math.abs(((s - stationS + L * 1.5) % L) - L / 2) < 55;

  // military checkpoints across the road
  const checkpoints = [];
  for (let k = 0; k < 4; k++) {
    let s = L * (0.06 + k * 0.25) + R(-30, 30);
    for (let tries = 0; tries < 60 && (!roadOk(s) || nearStation(s) || checkpoints.some((c) => Math.abs(c - s) < 120)); tries++) s += 9;
    if (!roadOk(s) || nearStation(s)) continue;
    checkpoints.push(s);
    { const c = at(s, 0); spots.push({ kind: 'checkpoint', x: c.x, z: c.z }); }
    const side = chance(0.5) ? 1 : -1;
    const P = at(s, side * 8), toRoad = faceTo(-P.rx * side, -P.rz * side);
    place((G, E) => K.booth(G, E), P.x, P.z, toRoad, 1.8, { road: true, weeds: 3 });
    const gate = at(s, side * 4.1); place((G, E) => K.boomGate(G, E), gate.x, gate.z, alongX(-gate.rx * side, -gate.rz * side), 0.5, { road: true, roadMin: 3.4 });
    for (const [ds, dd] of [[-9, 4.3], [-6, -4.4], [7, 4.5], [10, -4.2]]) { const q = at(s + ds, dd); place((G) => K.jersey(G, chance(0.3)), q.x, q.z, alongX(q.tx, q.tz) + R(-0.25, 0.25), 1.0, { road: true }); }
    const nest = at(s + 6, side * 11); place((G) => K.sandbagNest(G, 3), nest.x, nest.z, faceTo(nest.tx * -1, nest.tz * -1), 1.8, { road: true, weeds: 2 });
    for (const [ds, kind] of [[-20, chance(0.5) ? 'checkpoint' : 'stop'], [20, chance(0.5) ? 'quarantine' : 'danger']]) {
      const q = at(s + ds, side * 4.8), dir = ds < 0 ? -1 : 1;
      place((G, E, S) => K.sign(G, E, S, kind), q.x, q.z, faceTo(q.tx * dir, q.tz * dir), 0.5, { road: true });
    }
    const fl = at(s - 4, -side * 7.5); place((G, E) => K.floodlight(G, E, chance(0.4)), fl.x, fl.z, faceTo(-fl.rx * -side, -fl.rz * -side), 0.9, { road: true });
    for (let j = 0; j < 3; j++) { const q = at(s + R(-4, 4), side * R(10.5, 13)); place((G, E) => K.crateStack(G, E, 2 + Math.floor(rnd() * 2)), q.x, q.z, R(0, 6.28), 1.2, { road: true, weeds: 1 }); }
    for (let j = 0; j < 3; j++) { const q = at(s + R(-12, 12), -side * R(4.5, 6)); place((G) => K.hedgehog(G), q.x, q.z, R(0, 6.28), 0.9, { road: true }); }
    const bw = at(s + R(-3, 3), -side * 9.5); place((G) => K.barbedWire(G, 6), bw.x, bw.z, alongX(bw.tx, bw.tz), 1.5, { road: true });
    const v = at(s - 14, -side * 6); place((G, E) => (chance(0.5) ? K.jeep(G, E) : K.truck(G, E)), v.x, v.z, alongX(v.tx, v.tz) + R(-0.4, 0.4), 2.6, { road: true, weeds: 3 });
    const br = at(s + 3, side * 6.2); place((G, E) => { K.barrel(G, E, false, K.COL.rust[0]); E.push({ type: 'fire', x: 0, y: 0.95, z: 0, s: 0.5 }); }, br.x, br.z, 0, 0.5, { road: true });
    for (let j = 0; j < 6; j++) { const q = at(s + R(-14, 14), R(-9, 9)); place((G) => K.debris(G), q.x, q.z, R(0, 6.28), 0.6, { road: true, roadMin: 0, detail: true }); }
  }

  // streetlights, wrecks, fences and litter along the road
  let side = 1;
  for (let s = 20; s < L; s += 38) {
    if (!roadOk(s) || nearStation(s)) continue;
    side = -side;
    const q = at(s, side * 4.7), r = rnd();
    const state = r < 0.38 ? 'flicker' : r < 0.52 ? 'steady' : r < 0.7 ? 'dark' : r < 0.85 ? 'bent' : 'fallen';
    place((G, E) => K.streetlight(G, E, state === 'bent' ? (chance(0.5) ? 'dying' : 'bent') : state), q.x, q.z, faceTo(-q.rx * side, -q.rz * side), 0.4, { road: true, roadMin: 4.0 });
  }
  for (let s = 40; s < L; s += 64) {
    if (!roadOk(s) || nearStation(s) || checkpoints.some((c) => Math.abs(c - s) < 30) || !chance(0.42 * (0.4 + dens * 0.6))) continue;
    const n = chance(0.3) ? 2 + Math.floor(rnd() * 2) : 1, sd = chance(0.5) ? 1 : -1;
    for (let j = 0; j < n; j++) {
      const q = at(s + j * R(5, 7), sd * R(4.6, 6.2)), burned = chance(0.22);
      place((G, E) => { K.car(G, E, burned); if (burned && chance(0.4)) E.push({ type: 'fire', x: 1.3, y: 0.9, z: 0, s: 0.8 }); }, q.x, q.z, alongX(q.tx, q.tz) + R(-0.6, 0.6) + (chance(0.5) ? Math.PI : 0), 2.3, { road: true, weeds: burned ? 0 : 3 });
    }
    for (let j = 0; j < 4; j++) { const q = at(s + R(-8, 12), R(-7, 7)); place((G) => K.debris(G), q.x, q.z, R(0, 6.28), 0.6, { road: true, roadMin: 0, detail: true }); }
  }
  for (let s = 30; s < L; s += 90) {
    if (!roadOk(s) || !chance(0.5 * dens)) continue;
    const sd = chance(0.5) ? 1 : -1, len = R(6, 14), q = at(s, sd * R(8.5, 10.5));
    place((G) => K.fence(G, len, 0.35), q.x, q.z, alongX(q.tx, q.tz), len / 2, { road: true, weeds: 3 });
  }
  for (let s = 10; s < L; s += 14) {
    if (!roadOk(s) || !chance(0.45 * dens)) continue;
    const q = at(s, R(-8, 8));
    place((G) => (chance(0.25) ? K.bushDry(G) : K.debris(G)), q.x, q.z, R(0, 6.28), 0.5, { road: true, roadMin: chance(0.5) ? 0 : 3.4, detail: true });
  }

  // ---------------------------------------------------------------- off the road: camps, campsites, cabins
  // find(cx, cz, rMin, rMax, need): a free spot for a cluster of the given radius
  const find = (cx, cz, r0, r1, need) => {
    for (let k = 0; k < 120; k++) {
      const a = rnd() * 6.28, d = R(r0, r1), x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
      if (ok(x, z, need, { house: 12 })) return { x, z };
    }
    return null;
  };
  // the deserted army camp (by the old mine camp and on the plains)
  for (const [cx, cz] of [[CAMP.x, CAMP.z], [PLAINS.x, PLAINS.z]]) {
    const c = find(cx, cz, 20, 60, 9); if (!c) continue;
    spots.push({ kind: 'army camp', x: c.x, z: c.z });
    const rot = R(0, 6.28), ax = Math.cos(rot), az = -Math.sin(rot), bx = Math.sin(rot), bz = Math.cos(rot);
    const P = (u, v) => [c.x + ax * u + bx * v, c.z + az * u + bz * v];
    for (let j = 0; j < 3; j++) { const [x, z] = P(-5 + j * 4.5, -3); place((G, E) => K.tent(G, E, j === 2 ? undefined : false), x, z, rot + R(-0.1, 0.1), 1.8, { weeds: 2 }); }
    { const [x, z] = P(0, 4); place((G, E) => K.truck(G, E), x, z, rot + 0.2, 3.5, { weeds: 3 }); }
    { const [x, z] = P(-7, 4); place((G, E) => K.campfire(G, E, false), x, z, 0, 0.8); }
    for (let j = 0; j < 4; j++) { const [x, z] = P(R(-8, 8), R(-8, -5) + (j & 1) * 13); place((G, E) => K.crateStack(G, E, 2 + Math.floor(rnd() * 2)), x, z, rot + R(-0.4, 0.4), 1.2, { weeds: 1 }); }
    { const [x, z] = P(7, -1); place((G) => K.sandbagNest(G, 3.2), x, z, rot + Math.PI / 2, 1.9); }
    { const [x, z] = P(9, 5); place((G, E) => { G.push(K.B(0.12, 3.2, 0.12, K.COL.metalD, 0, 1.6, 0), K.Cy(0.16, 0.22, 0x5a1a16, 0, 3.3, 0, 0, 0, 0, true)); E.push({ type: 'red', x: 0, y: 3.5, z: 0, s: 1.1 }); }, x, z, 0, 0.4); }
    { const [x, z] = P(-9, -6); place((G, E) => K.floodlight(G, E, chance(0.5)), x, z, rot, 0.9); }
    { const [x, z] = P(0, -9); place((G) => K.fence(G, 12, 0.4, 'metal'), x, z, rot, 6, { weeds: 3 }); }
    { const [x, z] = P(4, 9); place((G, E, S) => K.sign(G, E, S, 'quarantine'), x, z, rot, 0.5); }
    for (let j = 0; j < 5; j++) { const [x, z] = P(R(-10, 10), R(-10, 10)); place((G, E) => (chance(0.5) ? K.barrel(G, E) : K.debris(G)), x, z, R(0, 6.28), 0.5, { detail: true }); }
    for (let j = 0; j < 4; j++) deadTrees.push([...P(R(-16, 16), R(-16, 16)), R(0.8, 1.2)]);
  }
  // campsites people left in a hurry
  for (let k = 0; k < 6; k++) {
    const i = Math.floor(rnd() * track.N); track.frame(i * track.ds, f);
    const sd = chance(0.5) ? 1 : -1, d = R(16, 55);
    const c = find(f.p.x + f.r.x * d * sd, f.p.z + f.r.z * d * sd, 0, 12, 4); if (!c) continue;
    const rot = R(0, 6.28), lit = chance(0.5);
    spots.push({ kind: lit ? 'campsite (fire)' : 'campsite', x: c.x, z: c.z });
    place((G, E) => K.campfire(G, E, lit), c.x, c.z, 0, 0.8);
    place((G) => K.campKit(G), c.x, c.z, rot, 0.1, { force: true, detail: true });
    const tx = c.x + Math.sin(rot) * 3.2, tz = c.z + Math.cos(rot) * 3.2;
    place((G, E) => K.tent(G, E), tx, tz, rot + Math.PI / 2, 1.7, { weeds: 2 });
    if (chance(0.6)) { const x = c.x - Math.sin(rot) * 3, z = c.z - Math.cos(rot) * 3; place((G, E) => { K.crate(G, E, 'wood'); E.push({ type: 'lantern', x: 0, y: 0.9, z: 0, s: 0.5 }); }, x, z, rot, 0.6); }
    deadTrees.push([c.x + R(-8, 8), c.z + R(-8, 8), R(0.7, 1.1)]);
  }
  // damaged cabins in the woods
  for (let k = 0; k < 5; k++) {
    const i = Math.floor(rnd() * track.N); track.frame(i * track.ds, f);
    const sd = chance(0.5) ? 1 : -1, d = R(18, 60);
    const c = find(f.p.x + f.r.x * d * sd, f.p.z + f.r.z * d * sd, 0, 15, 3.6); if (!c) continue;
    const rot = faceTo(f.p.x - c.x, f.p.z - c.z) + R(-0.4, 0.4);
    spots.push({ kind: 'cabin', x: c.x, z: c.z });
    place((G, E, S) => K.cabin(G, E, S), c.x, c.z, rot, 3.2, { force: true, weeds: 6 });
    const bx = Math.sin(rot), bz = Math.cos(rot), rx = Math.cos(rot), rz = -Math.sin(rot);
    place((G) => K.fence(G, 8, 0.5), c.x + bx * 6 + rx * 2, c.z + bz * 6 + rz * 2, rot, 4, { weeds: 2 });
    place((G) => K.woodpile(G), c.x - rx * 3.4, c.z - rz * 3.4, rot + Math.PI / 2, 0.8);
    place((G, E) => K.barrel(G, E), c.x + rx * 3, c.z + rz * 3 + 1, 0, 0.5, { detail: true });
    for (let j = 0; j < 3; j++) place((G) => K.debris(G, 'planks'), c.x + R(-5, 5), c.z + R(-5, 5), R(0, 6.28), 0.5, { detail: true });
  }

  // ---------------------------------------------------------------- around the safehouses
  houses.list.forEach((H, idx) => {
    const W = (lx, lz) => H.toWorld(lx, lz);
    const o = { house: 0.6 };
    { const [x, z] = W(0.5, -HD / 2 - 3.8); place((G) => K.fence(G, 8, 0.45), x, z, H.rot, 4, { ...o, weeds: 4 }); }
    { const [x, z] = W(HW / 2 + 2.6, -1.2); place((G, E) => K.crateStack(G, E, 2), x, z, H.rot + R(-0.3, 0.3), 1.1, o); }
    { const [x, z] = W(HW / 2 + 2.2, 1.4); place((G, E) => K.barrel(G, E), x, z, R(0, 6), 0.45, o); }
    { const [x, z] = W(-HW / 2 - 1.8, -HD / 2 - 1.5); place((G) => K.woodpile(G), x, z, H.rot + Math.PI / 2, 0.8, o); }
    if (idx > 0 && chance(0.6)) { const [x, z] = W(HW / 2 + 6.5, -3); place((G, E) => K.car(G, E, chance(0.3)), x, z, H.rot + R(1.2, 1.9), 2.3, { house: 1, weeds: 3 }); }
    // a lamp by the door: it flickers on at dusk (the home cabin's is the one on the main page)
    { const [x, z] = W(HW / 2 + 2.2, HD / 2 + 1.0); place((G, E) => K.streetlight(G, E, idx === 0 ? 'flicker' : chance(0.5) ? 'flicker' : 'dying'), x, z, H.rot - Math.PI / 2 + 0.6, 0.35, { force: true }); }
    for (let j = 0; j < 3; j++) { const [x, z] = W(R(-HW, HW), -HD / 2 - R(2, 5)); place((G) => K.debris(G), x, z, R(0, 6), 0.5, { house: 0.4, detail: true }); }
  });

  // ---------------------------------------------------------------- dead trees and dry bushes on open ground
  const B = BOUNDS1;
  const openSpot = (x, z) => Math.hypot(x - PLAINS.x, z - PLAINS.z) < 80 || Math.hypot(x - VALLEY.x, z - VALLEY.z) < VALLEY.r + 25 || Math.hypot(x - CAMP.x, z - CAMP.z) < 60 || Math.abs(Math.hypot(x - VOLCANO.x, z - VOLCANO.z) - VOLCANO.r - 70) < 25;
  for (let k = 0, n = 0; k < 4000 && n < Math.round(110 * dens); k++) {
    const x = R(B.x0 + 30, B.x1 - 30), z = R(B.z0 + 30, B.z1 - 30);
    if (!openSpot(x, z) && !chance(0.12)) continue;
    if (!ok(x, z, 1.2, { road: true, roadMin: 5, house: 3 })) continue;
    deadTrees.push([x, z, R(0.7, 1.25)]); n++;
    if (chance(0.5)) place((G) => K.bushDry(G), x + R(-3, 3), z + R(-3, 3), 0, 0.4, { detail: true });
  }

  // ---------------------------------------------------------------- meshes
  const meshes = [], vegMeshes = [];
  for (const [, t] of tiles) {
    for (const cat of ['big', 'detail']) {
      if (!t[cat].length) continue;
      const m = new THREE.Mesh(merge(t[cat]), MAT.prop || MAT.v);
      m.matrixAutoUpdate = false; m.updateMatrix();
      m.castShadow = cat === 'big' && gfx.shadows; m.receiveShadow = gfx.shadows;
      m.userData.envFar = cat === 'big' ? gfx.propFar : gfx.detailFar;
      scene.add(m); meshes.push(m);
    }
  }
  const signMesh = buildSigns(signs);
  if (signMesh) { scene.add(signMesh); meshes.push(signMesh); signMesh.userData.envFar = gfx.propFar; }
  // dead trees use the island's own dead-tree model (instanced, with the near/far versions the forest uses)
  const P = plants(), dead = P.trees.dead;
  const byTile = new Map();
  for (const [x, z, s] of deadTrees) {
    if (!ground.inside(x, z, 20) || ground.depth(x, z) > 0.01 || houses.blocks(x, z, 3)) continue;
    const key = Math.floor((x - B.x0) / TILE) + ':' + Math.floor((z - B.z0) / TILE);
    let a = byTile.get(key); if (!a) byTile.set(key, (a = [])); a.push([x, ground.terrain(x, z) - 0.15, z, s]);
    if (ground.solids) ground.solids.addCircle(x, z, TREE_R.dead * s, 'tree');
  }
  const q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), m4 = new THREE.Matrix4(), p = new THREE.Vector3(), sc = new THREE.Vector3(), col = new THREE.Color();
  for (const arr of byTile.values()) {
    const hi = new THREE.InstancedMesh(dead.g, MAT.tree, arr.length), lo = new THREE.InstancedMesh(dead.gLo, MAT.tree, arr.length);
    arr.forEach(([x, y, z, s], i) => {
      m4.compose(p.set(x, y, z), q.setFromAxisAngle(up, rnd() * 6.28), sc.set(s, s * R(0.9, 1.2), s));
      hi.setMatrixAt(i, m4); lo.setMatrixAt(i, m4);
      const k2 = R(0.75, 0.95); col.setRGB(k2, k2 * 0.95, k2 * 0.9); hi.setColorAt(i, col); lo.setColorAt(i, col);
    });
    for (const m of [hi, lo]) { m.computeBoundingSphere(); m.matrixAutoUpdate = false; scene.add(m); vegMeshes.push(m); }
    hi.castShadow = QUALITY.shadows; hi.userData.lod = 'hi'; lo.userData.lod = 'lo';
  }
  // weeds and ferns growing up around everything that was left behind
  const wt = new Map();
  for (const [x, z] of weeds) {
    if (!ground.inside(x, z, 20) || ground.depth(x, z) > 0.01 || houses.blocks(x, z, 0.5) || near(reserved, x, z, 0)) continue;
    const key = Math.floor((x - B.x0) / TILE) + ':' + Math.floor((z - B.z0) / TILE);
    let a = wt.get(key); if (!a) wt.set(key, (a = [])); a.push([x, ground.terrain(x, z) - 0.05, z]);
  }
  const weedGeos = [P.cover.grass, P.cover.fern, P.cover.bush];
  for (const arr of wt.values()) {
    const groups = weedGeos.map(() => []);
    for (const it of arr) groups[Math.floor(rnd() * 2.6)].push(it);
    groups.forEach((list, gi) => {
      if (!list.length) return;
      const m = new THREE.InstancedMesh(weedGeos[gi], MAT.tree, list.length);
      list.forEach(([x, y, z], i) => { const s = R(0.7, 1.3); m.setMatrixAt(i, m4.compose(p.set(x, y, z), q.setFromAxisAngle(up, rnd() * 6.28), sc.set(s, s, s))); m.setColorAt(i, col.setRGB(R(0.8, 1), R(0.85, 1), R(0.7, 0.9))); });
      m.computeBoundingSphere(); m.matrixAutoUpdate = false; m.userData.lod = 'cover'; scene.add(m); vegMeshes.push(m);
    });
  }
  stats.emitters = emitters.length; stats.signs = signs.length; stats.deadTrees = deadTrees.length; stats.meshes = meshes.length; stats.checkpoints = checkpoints.length;
  return { meshes, vegMeshes, emitters, stats, taken, spots };
}

// ---------------------------------------------------------------- signs: one shared, weathered texture
let SIGN_TEX = null;
function signTexture() {
  if (SIGN_TEX) return SIGN_TEX;
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 512;
  const c = cv.getContext('2d'), r = rng(77);
  const cells = {
    quarantine: ['#d9b22a', '#1a1a1a', 'QUARANTINE', 'ZONE', true],
    danger: ['#a8261e', '#f2ece0', 'DANGER', 'INFECTED AREA'],
    keepout: ['#e8e4d8', '#b0241c', 'KEEP OUT', 'BY ORDER OF THE ARMY'],
    evac: ['#2f6b3a', '#f2ece0', 'EVACUATION', 'ROUTE  >>'],
    checkpoint: ['#4b5634', '#f2ece0', 'MILITARY', 'CHECKPOINT'],
    stop: ['#b0241c', '#ffffff', 'STOP', 'SHOW YOUR PAPERS'],
    infected: ['#1c1c1c', '#d9b22a', 'INFECTED', 'DO NOT ENTER', true],
    help: ['#6e5638', '#c0261e', 'HELP', '', false, true],
  };
  SIGN_KINDS.forEach((k, i) => {
    const [bg, fg, a, b, stripes, spray] = cells[k], x = (i % 4) * 256, y = Math.floor(i / 4) * 128;
    c.save(); c.beginPath(); c.rect(x, y, 256, 128); c.clip();
    c.fillStyle = bg; c.fillRect(x, y, 256, 128);
    if (spray) { for (let j = 0; j < 9; j++) { c.fillStyle = j & 1 ? '#5f4a30' : '#7a6040'; c.fillRect(x, y + j * 15, 256, 13); } }
    if (stripes) { c.fillStyle = fg; for (let j = -2; j < 14; j++) { c.beginPath(); c.moveTo(x + j * 22, y + 128); c.lineTo(x + j * 22 + 11, y + 128); c.lineTo(x + j * 22 + 23, y + 108); c.lineTo(x + j * 22 + 12, y + 108); c.fill(); } }
    else if (!spray) { c.strokeStyle = fg; c.lineWidth = 5; c.strokeRect(x + 8, y + 8, 240, 112); }
    c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle';
    if (spray) { c.font = 'bold 74px Impact, Arial Black, sans-serif'; c.save(); c.translate(x + 128, y + 66); c.rotate(-0.06); c.fillText(a, 0, 0); c.restore(); for (let j = 0; j < 6; j++) c.fillRect(x + 50 + r() * 150, y + 90 + r() * 20, 3, 8 + r() * 22); }
    else { c.font = `bold ${b ? 40 : 60}px Impact, Arial Black, sans-serif`; c.fillText(a, x + 128, y + (b ? (stripes ? 42 : 48) : 64), 230); if (b) { c.font = 'bold 22px Arial, sans-serif'; c.fillText(b, x + 128, y + (stripes ? 80 : 88), 230); } }
    // weathering: rust, grime, bullet holes
    for (let j = 0; j < 26; j++) { c.fillStyle = `rgba(${90 + r() * 40},${50 + r() * 20},20,${0.15 + r() * 0.3})`; c.beginPath(); c.arc(x + r() * 256, y + r() * 128, 2 + r() * 10, 0, 6.28); c.fill(); }
    c.fillStyle = 'rgba(30,25,20,0.25)'; c.fillRect(x, y + 100 + r() * 20, 256, 30);
    for (let j = 0; j < 3 + r() * 4; j++) { const hx = x + 20 + r() * 216, hy = y + 15 + r() * 98; c.fillStyle = '#111'; c.beginPath(); c.arc(hx, hy, 2.5 + r() * 2, 0, 6.28); c.fill(); c.strokeStyle = 'rgba(200,200,190,0.6)'; c.lineWidth = 1; c.beginPath(); c.arc(hx, hy, 5, 0, 6.28); c.stroke(); }
    c.restore();
  });
  SIGN_TEX = new THREE.CanvasTexture(cv);
  SIGN_TEX.colorSpace = THREE.SRGBColorSpace; SIGN_TEX.anisotropy = 4;
  return SIGN_TEX;
}
function buildSigns(list) {
  if (!list.length) return null;
  const geos = [], lm = new THREE.Matrix4();
  for (const s of list) {
    const i = SIGN_KINDS.indexOf(s.kind); if (i < 0) continue;
    const g = new THREE.PlaneGeometry(s.w, s.h), uv = g.attributes.uv, u0 = (i % 4) / 4, v0 = 1 - (Math.floor(i / 4) + 1) / 4;
    for (let k = 0; k < uv.count; k++) uv.setXY(k, u0 + uv.getX(k) / 4, v0 + uv.getY(k) / 4);
    lm.makeRotationZ(s.rz || 0).setPosition(s.x, s.y, s.z);
    g.applyMatrix4(lm); g.applyMatrix4(s.m);
    geos.push(g);
  }
  const g = mergeGeometries(geos);
  g.computeBoundingSphere();
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: signTexture() }));
  m.matrixAutoUpdate = false; m.updateMatrix();
  return m;
}
