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
import { CITY, streetSegments, onStreet } from '../island/city.js';
import { ZONES, zoneVec, ZI } from '../island/zones.js';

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
  // the props placed so far are also kept in a 16 m grid, so "is anything here?" reads a few cells, not every prop
  const TG = 16, tgrid = new Map(), tkey = (i, j) => (i + 512) * 1024 + j + 512;
  const addTaken = (o) => {
    taken.push(o);
    for (let i = Math.floor((o.x - o.r) / TG); i <= Math.floor((o.x + o.r) / TG); i++) for (let j = Math.floor((o.z - o.r) / TG); j <= Math.floor((o.z + o.r) / TG); j++) {
      const k = tkey(i, j); let a = tgrid.get(k); if (!a) tgrid.set(k, (a = [])); a.push(o);
    }
  };
  const nearTaken = (x, z, r) => {
    for (let i = Math.floor((x - r) / TG); i <= Math.floor((x + r) / TG); i++) for (let j = Math.floor((z - r) / TG); j <= Math.floor((z + r) / TG); j++) {
      const a = tgrid.get(tkey(i, j)); if (a && a.some((o) => Math.hypot(o.x - x, o.z - z) < o.r + r)) return true;
    }
    return false;
  };
  // ok(x, z, r): dry, gentle, not on a house, its door or the road (unless road is allowed)
  const ok = (x, z, r, { road = false, house = 1.6, roadMin = 3.6 } = {}) => {
    if (!ground.inside(x, z, 24)) return false;
    if (onStreet(x, z, r)) return false; // Downtown's streets get their own props (below)
    const h = ground.terrain(x, z);
    for (const [dx, dz] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) {
      if (ground.depth(x + dx, z + dz) > 0.01) return false;
      if (Math.abs(ground.terrain(x + dx, z + dz) - h) > 0.35 + r * 0.32) return false;
    }
    if (houses.blocks(x, z, r + house)) return false;
    if (near(reserved, x, z, r) || nearTaken(x, z, r * 0.8)) return false;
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
    const rc = Math.cos(rot), rs = Math.sin(rot);
    const key = Math.floor((x - BOUNDS1.x0) / TILE) + ':' + Math.floor((z - BOUNDS1.z0) / TILE);
    let t = tiles.get(key); if (!t) tiles.set(key, (t = { big: [], detail: [] }));
    for (const g of G) { moveY(g, rc, rs, x, y, z); t[opts.detail ? 'detail' : 'big'].push(g); }
    for (const e of E) { _v.set(e.x, e.y, e.z).applyMatrix4(_m); emitters.push({ ...e, x: _v.x, y: _v.y, z: _v.z, seed: rnd() }); }
    for (const s of S) signs.push({ ...s, m: _m.clone() });
    if (!opts.detail) addTaken(opts.water ? { x, z, r, water: true } : { x, z, r }); // water: built out over the water on purpose (a jetty, a moored boat)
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

  // ---------------------------------------------------------------- Downtown (island/city.js)
  // lamps along the pavements, traffic lights at the crossings, wrecked cars and two buses on the asphalt, bus stops,
  // hydrants, bins and planters, a checkpoint at each end of the north avenue, and litter. Their own random numbers,
  // so nothing above moves; solid like the other props, litter excepted.
  {
    const cr = rng(31337), CR = (a, b) => a + (b - a) * cr(), cc = (p) => cr() < p; K.setKitRandom(cr);
    const SEG = streetSegments(), hw = CITY.half, walk = CITY.walk;
    const pt = (s, u, o) => (s.alongX ? { x: u, z: s.c + o } : { x: s.c + o, z: u }); // u along street s, o across it (+z or +x)
    const across = (s, sd) => (s.alongX ? [0, sd] : [sd, 0]), along = (s) => (s.alongX ? [1, 0] : [0, 1]);
    const crossD = (i, u) => { let best = 1e9; SEG.forEach((o, j) => { if (j !== i && o.alongX !== SEG[i].alongX && SEG[i].c > o.u0 - hw - walk && SEG[i].c < o.u1 + hw + walk) best = Math.min(best, Math.abs(u - o.c)); }); return best; };
    const mine = [], free = (x, z, r) => !mine.some((m) => Math.hypot(m.x - x, m.z - z) < m.r + r) && !houses.blocks(x, z, r) && ground.depth(x, z) < 0.01;
    const put = (fn, x, z, rot, r, detail = false) => { if (!free(x, z, r)) return false; const y = ground.terrain(x, z) + (onStreetAsphalt(x, z) ? 0.05 : onStreet(x, z) ? 0.1 : 0); /* on the asphalt or the pavement */ place(fn, x, z, rot, r, { force: true, detail, y }); if (!detail) mine.push({ x, z, r }); return true; };
    const onStreetAsphalt = (x, z) => SEG.some((s) => { const u = s.alongX ? x : z, v = s.alongX ? z : x; return u > s.u0 && u < s.u1 && Math.abs(v - s.c) < hw; });
    const bus = (G) => {
      const c = cc(0.5) ? 0xd8a83a : 0xcfcac0;
      G.push(K.B(10.4, 2.3, 2.5, c, 0, 1.75, 0), K.B(10.2, 0.32, 2.4, 0x3a3c40, 0, 0.5, 0), K.B(10.3, 0.2, 2.45, 0x8a8a84, 0, 2.98, 0));
      for (const z of [-1.26, 1.26]) G.push(K.B(8.6, 0.9, 0.04, 0x1d2a33, -0.6, 2.2, z));
      G.push(K.B(0.04, 1.2, 2.2, 0x1d2a33, 5.21, 2.0, 0), K.B(0.04, 0.9, 1.9, 0x1d2a33, -5.21, 2.2, 0));
      for (const x of [-3.4, 3.2]) for (const z of [-1.1, 1.1]) G.push(K.Cy(0.5, 0.36, 0x1d1d1f, x, 0.5, z, Math.PI / 2, 0, 0, true));
    };
    const shelter = (G) => {
      G.push(K.B(3.4, 0.1, 1.5, 0x5a5f63, 0, 2.5, 0), K.B(0.1, 2.5, 0.1, 0x5a5f63, -1.6, 1.25, -0.65), K.B(0.1, 2.5, 0.1, 0x5a5f63, 1.6, 1.25, -0.65));
      G.push(K.B(3.2, 1.9, 0.04, cc(0.4) ? 0x101214 : 0x26323a, 0, 1.3, -0.68), K.B(2.2, 0.08, 0.45, 0x6a5a4a, 0, 0.5, -0.4), K.B(0.9, 1.6, 0.06, 0xd8c8a0, 1.2, 1.3, -0.62));
      for (const x of [-0.9, 0.9]) G.push(K.B(0.08, 0.45, 0.3, 0x5a5f63, x, 0.25, -0.4));
    };
    const signal = (G) => {
      G.push(K.B(0.15, 4.3, 0.15, 0x3a3c40, 0, 2.15, 0), K.B(0.1, 0.1, 2.4, 0x3a3c40, 0, 4.2, 1.2), K.B(0.36, 1.0, 0.3, 0x222426, 0, 3.75, 2.3));
      for (const [y, c] of [[4.05, 0x5a1a16], [3.75, 0x5a4a16], [3.45, 0x1a4a22]]) G.push(K.Cy(0.11, 0.05, c, 0, y, 2.46, Math.PI / 2, 0, 0, true));
    };
    // the lamps, every 24 m down each street, the sides taking turns, clear of the crossings
    SEG.forEach((s, i) => {
      let sd = 1;
      for (let u = s.u0 + 8; u < s.u1 - 4; u += 24) {
        if (crossD(i, u) < hw + walk + 2.5) continue;
        sd = -sd; const p = pt(s, u, sd * (hw + walk - 0.45)), [ax, az] = across(s, -sd), r = cr();
        const state = r < 0.5 ? 'steady' : r < 0.72 ? 'flicker' : r < 0.86 ? 'dark' : r < 0.95 ? 'bent' : 'fallen';
        put((G, E) => K.streetlight(G, E, state), p.x, p.z, faceTo(ax, az), 0.4);
      }
    });
    // traffic lights on two corners of every crossing, their heads over the asphalt
    SEG.forEach((s, i) => { if (!s.alongX) return; SEG.forEach((o, j) => {
      if (o.alongX || s.c < o.u0 - hw || s.c > o.u1 + hw || o.c < s.u0 || o.c > s.u1) return;
      for (const [ex, ez] of [[1, 1], [-1, -1]]) { const e = hw + walk - 0.4; put((G) => signal(G), o.c + ex * e, s.c + ez * e, faceTo(0, -ez) + (cc(0.2) ? CR(-0.4, 0.4) : 0), 0.3); }
    }); });
    // wrecks: cars left in the lanes, some turned across them or burnt out, and two buses
    for (let k = 0, got = 0; k < 60 && got < 18; k++) {
      const i = Math.floor(cr() * SEG.length), s = SEG[i], u = CR(s.u0 + 6, s.u1 - 6), p = pt(s, u, (cc(0.5) ? 1 : -1) * CR(1.0, 2.2));
      const [dx, dz] = along(s), rot = alongX(dx, dz) + (cc(0.5) ? Math.PI : 0) + (cc(0.25) ? CR(-1.1, 1.1) : CR(-0.2, 0.2)), burned = cc(0.25), fire = burned && cc(0.25);
      if (put((G, E) => { K.car(G, E, burned); if (fire) E.push({ type: 'fire', x: 1.3, y: 0.9, z: 0, s: 0.8 }); }, p.x, p.z, rot, 2.4)) got++;
    }
    for (let k = 0, got = 0; k < 20 && got < 2; k++) {
      const i = Math.floor(cr() * 2), s = SEG[i], u = CR(s.u0 + 20, s.u1 - 20);
      if (crossD(i, u) < hw + walk + 8) continue;
      const p = pt(s, u, (cc(0.5) ? 1 : -1) * 1.6), [dx, dz] = along(s);
      if (put((G) => bus(G), p.x, p.z, alongX(dx, dz) + CR(-0.1, 0.1) + (cc(0.5) ? Math.PI : 0), 5.4)) got++;
    }
    // bus stops on the avenues' pavements, facing the asphalt
    for (const [i, u, sd] of [[0, 330, -1], [1, 398, 1]]) { const s = SEG[i], p = pt(s, u, sd * (hw + walk - 1.0)), [ax, az] = across(s, -sd); put((G) => shelter(G), p.x, p.z, faceTo(ax, az), 1.2); }
    // hydrants, bins and planters along the pavements
    SEG.forEach((s, i) => {
      for (let u = s.u0 + 15; u < s.u1 - 4; u += CR(14, 22)) {
        if (crossD(i, u) < hw + walk + 1.5) continue;
        const sd = cc(0.5) ? 1 : -1, p = pt(s, u, sd * (hw + 0.7)), r = cr();
        if (r < 0.3) put((G) => { G.push(K.Cy(0.15, 0.62, 0xb8302a, 0, 0.31, 0), K.Cy(0.19, 0.12, 0x8a241e, 0, 0.66, 0), K.Cy(0.07, 0.34, 0xb8302a, 0, 0.42, 0, 0, 0, Math.PI / 2)); }, p.x, p.z, CR(0, 6.28), 0.25);
        else if (r < 0.6) put((G) => { G.push(K.B(0.62, 0.92, 0.62, cc(0.5) ? 0x2f4a3a : 0x3a3c40, 0, 0.46, 0, cc(0.2) ? 1.4 : 0, 0, 0), K.B(0.66, 0.06, 0.66, 0x222426, 0, 0.94, 0)); }, p.x, p.z, CR(0, 6.28), 0.4);
        else if (r < 0.8) { const q = pt(s, u, sd * (hw + walk - 0.8)); put((G) => { G.push(K.B(1.2, 0.55, 1.2, K.COL.concrete[0], 0, 0.27, 0), K.B(1.05, 0.06, 1.05, 0x3a2e22, 0, 0.55, 0)); K.overgrowth(G, 2, 0.35); }, q.x, q.z, 0, 0.7); }
      }
    });
    // a checkpoint at each end of the north avenue: barriers across it, sandbags, a booth, a floodlight, a sign
    for (const [u, dir] of [[226, 1], [458, -1]]) {
      const s = SEG[0];
      for (const o of [-2.4, 0, 2.4]) { const p = pt(s, u + CR(-0.4, 0.4), o); put((G) => K.jersey(G, cc(0.3)), p.x, p.z, alongX(0, 1) + CR(-0.2, 0.2), 1.0); }
      const b = pt(s, u - dir * 5, hw + walk - 1.3); put((G, E) => K.booth(G, E), b.x, b.z, faceTo(0, -1), 1.6);
      const sb = pt(s, u + dir * 4, -(hw + walk - 1.2)); put((G) => K.sandbagNest(G, 3), sb.x, sb.z, faceTo(dir, 0), 1.6);
      const fl = pt(s, u - dir * 9, -(hw + walk - 0.6)); put((G, E) => K.floodlight(G, E, cc(0.3)), fl.x, fl.z, faceTo(dir, 0), 0.8);
      const sg = pt(s, u + dir * 12, hw + walk - 0.5); put((G, E, S) => K.sign(G, E, S, cc(0.5) ? 'quarantine' : 'checkpoint', false), sg.x, sg.z, faceTo(dir, 0), 0.5);
    }
    // litter: paper, planks, tyres and rubble on the asphalt and the pavements (not solid)
    for (let k = 0; k < 70; k++) { const s = SEG[Math.floor(cr() * SEG.length)], p = pt(s, CR(s.u0, s.u1), CR(-hw - walk, hw + walk)); put((G) => K.debris(G), p.x, p.z, CR(0, 6.28), 0.5, true); }
    K.setKitRandom(rnd);
  }

  // ---------------------------------------------------------------- the zones' own things (island/zones.js)
  // farmland: fields of crop rows, round hay bales, a tractor, a scarecrow, fences and a windmill (one on each dry plain
  // too); the pine woods: a logging camp (log piles, stumps, a loaded trailer, a shed); the coast: jetties out into the
  // water, a boat moored at the end and one upturned on the beach; the ash fields: vents that smoke and glow; old
  // billboards along the road. Their own random numbers, so nothing above moves.
  const zoneThings = {};
  {
    const zr = rng(50505), ZR = (a, b) => a + (b - a) * zr(), zc = (p) => zr() < p, zpick = (a) => a[Math.floor(zr() * a.length)]; K.setKitRandom(zr);
    const wOf = (id, x, z) => zoneVec(x, z)[ZI[id]];
    const count = (k) => { zoneThings[k] = (zoneThings[k] || 0) + 1; };
    // a free spot in zone id round (cx, cz), r0-r1 m away, with room of radius need
    const zspot = (id, cx, cz, r0, r1, need, w = 0.55, test = null) => {
      for (let k = 0; k < 160; k++) {
        const a = zr() * 6.28, d = ZR(r0, r1), x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
        if (wOf(id, x, z) >= w && ok(x, z, need, { house: 8 }) && (!test || test(x, z))) return { x, z };
      }
      return null;
    };
    const flat = (x, z, r, lim) => {
      let lo = 1e9, hi = -1e9;
      for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) {
        const px = x + (i * r) / 2, pz = z + (j * r) / 2; if (ground.depth(px, pz) > 0.01) return false;
        const h = ground.terrain(px, pz); lo = Math.min(lo, h); hi = Math.max(hi, h);
      }
      return hi - lo < lim;
    };
    const frame = (c, rot) => { const ax = Math.cos(rot), az = -Math.sin(rot), bx = Math.sin(rot), bz = Math.cos(rot); return (u, v) => [c.x + ax * u + bx * v, c.z + az * u + bz * v]; };
    const WOOD = [0x6a4a2e, 0x5a4026], CUT = 0xb8944c, HAY = [0xc8a45a, 0xb8944c];

    // --- farmland
    const CROPS = [[0x5a7a2e, 0x6a8a36], [0xb8a048, 0xa89040], [0x3f6a2a, 0x4f7a30], null]; // cabbages, wheat, potatoes, ploughed
    // a 4 m piece of one row, tilted to the slope along it (tilt), so neither end floats
    const row = (crop, tilt) => (G) => {
      const g = [K.B(4.1, 0.4, 0.7, 0x5a4630, 0, -0.08, 0)]; // the ridge (low: nothing in a field is solid)
      if (crop) for (let k = 0; k < 5; k++) { const h = ZR(0.18, 0.25); g.push(K.B(ZR(0.5, 0.66), h, ZR(0.42, 0.56), zc(0.5) ? crop[0] : crop[1], -1.6 + k * 0.8 + ZR(-0.1, 0.1), 0.08 + h / 2, ZR(-0.05, 0.05), 0, ZR(0, 1.5), 0)); }
      for (const q of g) q.rotateZ(tilt);
      G.push(...g);
    };
    const bale = (G) => { G.push(K.Cy(0.62, 1.15, zpick(HAY), 0, 0.62, 0, Math.PI / 2, 0, 0, true)); };
    const tractor = (G, E) => {
      const c = zpick([0xa83a2a, 0x2a5a3a, 0x4a6a8a]);
      G.push(K.B(2.0, 0.75, 0.95, c, 0.4, 1.05, 0), K.B(1.3, 0.55, 1.5, c, -0.9, 0.95, 0), K.B(0.1, 0.5, 0.9, 0x222426, 1.42, 1.0, 0)); // bonnet, body, grille
      G.push(K.B(1.0, 0.08, 1.2, 0x3a3c40, -0.9, 2.5, 0), K.B(0.5, 0.1, 0.5, 0x2a2622, -1.0, 1.3, 0), K.Cy(0.05, 1.0, 0x2a2622, 1.0, 1.9, 0.3)); // roof, seat, exhaust
      for (const [x, z] of [[-1.35, -0.55], [-1.35, 0.55], [-0.45, -0.55], [-0.45, 0.55]]) G.push(K.B(0.06, 1.3, 0.06, 0x3a3c40, x, 1.85, z)); // the cab's posts
      for (const z of [-1, 1]) {
        G.push(K.Cy(0.78, 0.45, 0x1d1d1f, -0.9, 0.78, z * 0.98, Math.PI / 2, 0, 0, true), K.Cy(0.4, 0.47, c, -0.9, 0.78, z * 0.98, Math.PI / 2, 0, 0, true)); // big wheels
        G.push(K.Cy(0.42, 0.3, 0x1d1d1f, 1.15, 0.42, z * 0.72, Math.PI / 2, 0, 0, true)); // small ones
      }
      if (zc(0.3)) E.push({ type: 'smoke', x: 1.0, y: 2.5, z: 0.3, s: 0.35 });
    };
    const scarecrow = (G) => {
      G.push(K.B(0.08, 2.2, 0.08, 0x6e5638, 0, 1.1, 0), K.B(1.5, 0.07, 0.07, 0x6e5638, 0, 1.62, 0), K.B(0.55, 0.75, 0.28, zpick([0x6a5a3a, 0x5a3a2a, 0x3f4a5a]), 0, 1.4, 0, 0, 0, ZR(-0.1, 0.1)));
      G.push(K.Rk(0.19, 0xc8b078, 0, 2.02, 0), K.Cy(0.32, 0.04, 0x5a4a2a, 0, 2.18, 0, 0.1, 0, 0, true), K.Cy(0.15, 0.2, 0x5a4a2a, 0, 2.3, 0, 0.1, 0, 0, true)); // sack head, hat
      for (const s of [-1, 1]) G.push(K.B(0.5, 0.16, 0.16, 0x6a5a3a, s * 0.55, 1.6, 0), K.Cy(0.06, 0.16, 0xc8a45a, s * 0.82, 1.56, 0, 0, 0, Math.PI / 2)); // sleeves, straw
    };
    const windmill = (G) => {
      const H = 9;
      for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) G.push(K.B(0.1, H + 0.4, 0.1, 0x6f7378, x * 0.75, H / 2, z * 0.75, -z * 0.072, 0, x * 0.072));
      for (const y of [2.6, 5.2, 7.6]) { const w = 1.1 - (y / H) * 0.66; for (const s of [-1, 1]) G.push(K.B(w * 2, 0.05, 0.05, 0x6f7378, 0, y, s * w), K.B(0.05, 0.05, w * 2, 0x6f7378, s * w, y, 0)); }
      G.push(K.B(0.9, 0.08, 0.9, 0x5a5f63, 0, H, 0), K.Cy(0.16, 0.5, 0x45484c, 0, H + 0.4, 0.15, Math.PI / 2, 0, 0, true), K.B(0.04, 0.9, 1.7, 0x9aa0a4, 0, H + 0.45, -1.2)); // platform, hub, tail vane
      const gone = Math.floor(zr() * 14);
      for (let k = 0; k < 14; k++) { if (k === gone || k === (gone + 5) % 14) continue; const a = (k / 14) * 6.2832; G.push(K.B(0.24, 1.35, 0.03, 0x9aa0a4, Math.cos(a) * 0.95, H + 0.4 + Math.sin(a) * 0.95, 0.45, 0, 0.25, a + Math.PI / 2)); }
      G.push(K.B(0.05, H, 0.05, 0x45484c, 0.1, H / 2, 0.1), K.Cy(1.1, 1.5, 0x6f7378, 2.7, 0.75, 0, 0, 0, 0, true), K.Cy(1.13, 0.06, 0x45484c, 2.7, 1.52, 0, 0, 0, 0, true)); // pump rod, water tank
    };
    const farmRegions = ZONES.farm.regions.map(([x, z]) => [x, z, 'farm']).concat(ZONES.dry.regions.map(([x, z]) => [x, z, 'dry']));
    for (const [cx, cz, id] of farmRegions) {
      // the windmill first (it stands on its own), then up to three fields with their fence, bales, a tractor and a scarecrow
      { const c = zspot(id, cx, cz, 0, 60, 3.2, 0.6); if (c && place((G) => windmill(G), c.x, c.z, ZR(0, 6.28), 3.2)) { count('windmills'); spots.push({ kind: 'windmill', x: c.x, z: c.z }); } }
      if (id !== 'farm') continue;
      for (let f = 0; f < 3; f++) {
        const c = zspot('farm', cx, cz, 0, 75, 13, 0.65, (x, z) => flat(x, z, 14, 1.8)); if (!c) continue;
        const rot = ZR(0, 6.28), P = frame(c, rot), L = 24, W = 12, crop = zpick(CROPS);
        spots.push({ kind: 'field', x: c.x, z: c.z }); count('fields');
        const prior = taken.slice(); // what stood here before the field (a windmill, a cabin): the rows keep off it
        { const [x, z] = P(0, W / 2 + 1.6); place((G) => K.fence(G, 18, 0.35, 'wood'), x, z, rot, 9); }
        for (let v = -W / 2; v <= W / 2 + 0.01; v += 1.5) for (let u = -L / 2 + 2; u < L / 2; u += 4) {
          const [x, z] = P(u + ZR(-0.15, 0.15), v);
          if (houses.blocks(x, z, 2.2) || ground.depth(x, z) > 0.01 || onStreet(x, z, 2) || near(prior, x, z, 1.6)) continue;
          const n = track.nearest(x, z); if (n && n.d < 7) continue;
          const [x0, z0] = P(u - 2, v), [x1, z1] = P(u + 2, v), tilt = Math.atan2(ground.terrain(x1, z1) - ground.terrain(x0, z0), 4);
          place(row(crop, tilt), x, z, rot, 2, { force: true, y: ground.terrain(x, z) - 0.03 }); count('rows');
        }
        for (let k = 0, n = 2 + Math.floor(zr() * 4); k < n; k++) { const [x, z] = P(ZR(-L / 2, L / 2), -W / 2 - ZR(1.6, 3.5)); if (place((G) => bale(G), x, z, rot + ZR(-0.5, 0.5), 0.9)) count('bales'); }
        if (zc(0.7)) { const [x, z] = P(L / 2 + 4, ZR(-3, 3)); if (place((G, E) => tractor(G, E), x, z, rot + Math.PI / 2 + ZR(-0.5, 0.5), 2.2)) count('tractors'); }
        if (zc(0.6)) { const [x, z] = P(ZR(-6, 6), ZR(-2, 2)); place((G) => scarecrow(G), x, z, rot + ZR(-0.6, 0.6), 0.4, { force: true, y: ground.terrain(x, z) - 0.05 }); count('scarecrows'); }
      }
    }

    // --- a logging camp in each pine wood
    const logPile = (G) => {
      for (let r = 0; r < 3; r++) for (let k = 0; k < 3 - r; k++) {
        const z = (k - (2 - r) / 2) * 0.58, y = 0.28 + r * 0.49, L = ZR(5.6, 6.4), c = zpick(WOOD);
        G.push(K.Cy(0.28, L, c, ZR(-0.2, 0.2), y, z, 0, 0, Math.PI / 2, true), K.Cy(0.25, 0.02, CUT, L / 2 + 0.01, y, z, 0, 0, Math.PI / 2, true));
      }
      for (const x of [-2, 2]) for (const s of [-1, 1]) G.push(K.B(0.1, 1.4, 0.1, zpick(WOOD), x, 0.7, s * 1.0));
    };
    const stump = (G) => { const r = ZR(0.24, 0.38), h = ZR(0.3, 0.6); G.push(K.Cy(r, h, zpick(WOOD), 0, h / 2, 0, 0, 0, 0, true), K.Cy(r * 0.92, 0.02, CUT, 0, h + 0.01, 0, 0, 0, 0, true)); };
    const trailer = (G) => {
      G.push(K.B(7, 0.2, 2.2, 0x3a3c40, 0, 1.0, 0), K.B(1.2, 0.15, 0.3, 0x3a3c40, 4.0, 0.95, 0)); // the bed and its hitch
      for (const x of [-2.6, -1.5, 2.4]) for (const z of [-1.0, 1.0]) G.push(K.Cy(0.45, 0.35, 0x1d1d1f, x, 0.45, z, Math.PI / 2, 0, 0, true));
      for (const x of [-3.2, -0.2, 3.0]) for (const s of [-1, 1]) G.push(K.B(0.1, 1.5, 0.1, 0x45484c, x, 1.85, s * 1.05));
      for (let r = 0; r < 2; r++) for (let k = 0; k < 3 - r; k++) { const z = (k - (2 - r) / 2) * 0.62, y = 1.4 + r * 0.52; G.push(K.Cy(0.3, 7.2, zpick(WOOD), 0, y, z, 0, 0, Math.PI / 2, true), K.Cy(0.27, 0.02, CUT, 3.61, y, z, 0, 0, Math.PI / 2, true)); }
    };
    const shed = (G) => {
      for (const [x, z] of [[-2.4, -1.6], [2.4, -1.6], [-2.4, 1.6], [2.4, 1.6]]) G.push(K.B(0.16, z < 0 ? 2.9 : 2.4, 0.16, zpick(WOOD), x, z < 0 ? 1.45 : 1.2, z));
      G.push(K.B(5.3, 0.08, 3.8, 0x6a6a64, 0, 2.7, 0, 0.14, 0, 0)); // the roof, sloping to the front
      for (let k = 0; k < 5; k++) G.push(K.B(5, 0.5, 0.05, zpick([0x6e5638, 0x635034]), 0, 0.35 + k * 0.52, -1.62)); // the back wall
      G.push(K.B(2.2, 0.08, 0.8, 0x7a6040, -1, 0.9, -1.1), K.B(0.08, 0.9, 0.7, 0x635034, -2.0, 0.45, -1.1), K.B(0.08, 0.9, 0.7, 0x635034, 0, 0.45, -1.1)); // a workbench
      G.push(K.B(0.9, 0.5, 0.5, zpick(K.COL.olive), 1.3, 0.25, -1.0), K.Cy(0.33, 0.9, 0xc9a227, 1.6, 0.45, 0.6, 0, 0, 0, true)); // a box, a fuel drum
    };
    for (const [cx, cz] of ZONES.pine.regions) {
      const c = zspot('pine', cx, cz, 0, 70, 9, 0.6, (x, z) => flat(x, z, 10, 2.2)); if (!c) continue;
      const rot = ZR(0, 6.28), P = frame(c, rot);
      spots.push({ kind: 'logging camp', x: c.x, z: c.z }); count('camps');
      { const [x, z] = P(0, -5); place((G) => shed(G), x, z, rot, 3, { weeds: 0 }); }
      for (const [u, v] of [[-6, 2], [5, 3]]) { const [x, z] = P(u, v); if (place((G) => logPile(G), x, z, rot + ZR(-0.2, 0.2), 3.2)) count('logPiles'); }
      { const [x, z] = P(0, 8); if (place((G) => trailer(G), x, z, rot + ZR(-0.3, 0.3), 3.6)) count('trailers'); }
      for (let k = 0; k < 16; k++) { const [x, z] = P(ZR(-16, 16), ZR(-14, 16)); if (place((G) => stump(G), x, z, ZR(0, 6.28), 0.45)) count('stumps'); }
      for (let k = 0; k < 4; k++) { const [x, z] = P(ZR(-9, 9), ZR(-3, 5)); place((G) => K.debris(G, 'planks'), x, z, ZR(0, 6.28), 0.5, { detail: true }); }
    }

    // --- jetties on the coast, and boats
    const boat = (G, upturned) => {
      const c = zpick([0x2f5f8a, 0xb8382e, 0xd8d4c8, 0x3f7a4a]), g = [];
      g.push(K.B(3.0, 0.42, 1.2, c, 0, 0.3, 0), K.B(0.9, 0.42, 0.8, c, 1.85, 0.32, 0, 0, 0, 0.18), K.B(2.9, 0.06, 1.1, 0x5a4a36, 0, 0.12, 0)); // hull, bow, floor
      g.push(K.B(0.3, 0.06, 1.1, 0x7a6040, -0.6, 0.45, 0), K.B(0.3, 0.06, 1.1, 0x7a6040, 0.7, 0.45, 0), K.B(3.05, 0.08, 0.06, 0xd8d4c8, 0, 0.52, 0.6), K.B(3.05, 0.08, 0.06, 0xd8d4c8, 0, 0.52, -0.6)); // seats, gunwales
      if (upturned) for (const q of g) { q.rotateX(Math.PI); q.translate(0, 0.62, 0); }
      G.push(...g);
    };
    let jetties = 0;
    for (let k = 0; k < 700 && jetties < 4; k++) {
      const x = ZR(B.x0 + 40, B.x1 - 40), z = ZR(B.z0 + 40, B.z1 - 40);
      if (wOf('coast', x, z) < 0.7 || !ok(x, z, 2.5, { house: 6 }) || jetties && spots.some((s) => s.kind === 'jetty' && Math.hypot(s.x - x, s.z - z) < 150)) continue;
      // the way out to the water: the first of 12 directions where the water starts within 3-10 m and is deep 14 m on
      let dir = null;
      for (let a = 0; a < 12 && !dir; a++) {
        const dx = Math.cos((a / 12) * 6.2832), dz = Math.sin((a / 12) * 6.2832);
        let wet = 0; for (let d = 2; d <= 11; d += 1) if (ground.depth(x + dx * d, z + dz * d) > 0.3) { wet = d; break; }
        if (wet >= 3 && ground.depth(x + dx * (wet + 14), z + dz * (wet + 14)) > 1.2 && ground.depth(x + dx * (wet + 6), z + dz * (wet + 6)) > 0.6) dir = { dx, dz, wet };
      }
      if (!dir) continue;
      const level = ground.terrain(x + dir.dx * (dir.wet + 14), z + dir.dz * (dir.wet + 14)) + ground.depth(x + dir.dx * (dir.wet + 14), z + dir.dz * (dir.wet + 14));
      const deck = Math.max(level + 0.6, ground.terrain(x, z) + 0.25); if (deck - ground.terrain(x, z) > 1.0) continue; // a bank too high for a jetty
      const len = dir.wet + 14, rot = alongX(dir.dx, dir.dz);
      for (let u = 0; u < len; u += 2) {
        const px = x + dir.dx * (u + 1), pz = z + dir.dz * (u + 1), floor = ground.terrain(px, pz), gap = u > 2 && zc(0.08);
        place((G) => {
          if (!gap) for (let p = 0; p < 4; p++) G.push(K.B(0.46, 0.08, 2.2, zpick(K.COL.woodGrey), -0.75 + p * 0.5, 0, ZR(-0.04, 0.04), 0, 0, ZR(-0.03, 0.03)));
          G.push(K.B(2.02, 0.16, 0.14, 0x635034, 0, -0.12, 1.0), K.B(2.02, 0.16, 0.14, 0x635034, 0, -0.12, -1.0)); // the stringers
          if (u % 4 === 0) { const h = deck - floor + 0.4; for (const s of [-1, 1]) G.push(K.Cy(0.11, h, 0x5a4026, -1, -h / 2 + 0.05, s * 1.05, 0, 0, 0, true)); } // posts to the bottom
        }, px, pz, rot, 1.2, { force: true, detail: false, y: deck, water: true });
        if (u % 4 === 0 && ground.solids) for (const s of [-1, 1]) ground.solids.addCircle(px - dir.dx - dir.dz * s * 1.05, pz - dir.dz + dir.dx * s * 1.05, 0.14, 'prop'); // the posts (the deck is above the body band)
      }
      { const ex = x + dir.dx * (len - 0.6), ez = z + dir.dz * (len - 0.6); place((G) => { G.push(K.Cy(0.12, 0.5, 0x45484c, 0, 0.29, 0.9, 0, 0, 0, true)); }, ex, ez, rot, 0.2, { force: true, detail: true, y: deck }); }
      { const bx = x + dir.dx * (len - 3) - dir.dz * 2.4, bz = z + dir.dz * (len - 3) + dir.dx * 2.4; if (ground.depth(bx, bz) > 0.6) place((G) => boat(G, false), bx, bz, rot + ZR(-0.2, 0.2), 1.6, { force: true, y: level - 0.18, water: true }); }
      { const c = zspot('coast', x, z, 4, 14, 1.8, 0.5); if (c) { place((G) => boat(G, true), c.x, c.z, ZR(0, 6.28), 1.8); count('boats'); } }
      jetties++; count('jetties'); spots.push({ kind: 'jetty', x, z });
    }

    // --- vents in the ash fields: a crack ringed with dark rock, smoking, a few glowing at the bottom
    for (let k = 0; k < 8; k++) {
      const a = zr() * 6.28, d = ZR(66, VOLCANO.r + 40), x = VOLCANO.x + Math.cos(a) * d, z = VOLCANO.z + Math.sin(a) * d;
      if (wOf('ash', x, z) < 0.6 || !ok(x, z, 1.6, { house: 6 })) continue;
      const glow = zc(0.5);
      place((G, E) => {
        for (let j = 0; j < 7; j++) { const b = (j / 7) * 6.28 + ZR(-0.3, 0.3), r = ZR(0.9, 1.4); G.push(K.Rk(ZR(0.3, 0.55), zpick([0x2a2624, 0x35302c, 0x1f1c1a]), Math.cos(b) * r, 0.12, Math.sin(b) * r)); }
        G.push(K.B(1.6, 0.03, 0.5, glow ? 0x7a2a12 : 0x1a1816, 0, 0.02, 0, 0, ZR(0, 3), 0));
        E.push({ type: 'smoke', x: 0, y: 0.3, z: 0, s: ZR(0.9, 1.4) });
        if (glow) E.push({ type: 'fire', x: 0, y: 0.05, z: 0, s: 0.3 });
      }, x, z, ZR(0, 6.28), 1.6);
      count('vents'); spots.push({ kind: 'vent', x, z });
    }

    // --- old billboards along the road, set back and facing it
    const AD = [[0xc8b890, 0xa8382e, 0x2f3a46], [0xd8d4c8, 0x2f5f8a, 0xc9a227], [0x2f3a46, 0xc9a227, 0xd8d4c8], [0xb8a048, 0x3f7a4a, 0x2a2622]];
    const billboard = (G) => {
      const [bg, a, t] = zpick(AD), torn = zc(0.5);
      for (const x of [-2.2, 2.2]) G.push(K.B(0.22, 6.2, 0.22, 0x45484c, x, 3.1, -0.2), K.B(0.5, 0.12, 0.5, 0x3a3c40, x, 0.06, -0.2));
      G.push(K.B(6.4, 3.2, 0.12, 0x3a3c40, 0, 5.6, -0.08)); // the frame
      G.push(K.B(torn ? 4.2 : 6.2, 3.0, 0.04, bg, torn ? -1.0 : 0, 5.6, 0.0)); // the paper, a torn end hanging
      if (torn) G.push(K.B(2.0, 1.4, 0.03, bg, 2.1, 4.6, 0.04, 0.2, 0, 0.5));
      G.push(K.B(2.4, 2.2, 0.03, a, -1.6, 5.6, 0.03), K.B(2.8, 0.34, 0.03, t, 1.2, 6.5, 0.03), K.B(2.2, 0.2, 0.03, t, 1.0, 5.9, 0.03), K.B(1.6, 0.2, 0.03, t, 0.7, 5.4, 0.03)); // a picture and lines of words
      G.push(K.B(6.4, 0.06, 0.7, 0x5a5f63, 0, 3.95, 0.3), K.B(6.4, 0.05, 0.05, 0x5a5f63, 0, 4.5, 0.62)); // the walkway and its rail
    };
    const boardOk = (x, z, rot) => {
      if (!ground.inside(x, z, 24) || onStreet(x, z, 3) || houses.blocks(x, z, 4) || near(reserved, x, z, 3) || nearTaken(x, z, 2.6)) return false;
      for (const [lx, lz, lr] of landmarks) if (Math.hypot(lx - x, lz - z) < lr + 3) return false;
      const n = track.nearest(x, z); if (n && n.d < 8) return false;
      const ax = Math.cos(rot) * 2.2, az = -Math.sin(rot) * 2.2;
      if (ground.depth(x + ax, z + az) > 0.01 || ground.depth(x - ax, z - az) > 0.01) return false;
      return Math.abs(ground.terrain(x + ax, z + az) - ground.terrain(x - ax, z - az)) < 2.2;
    };
    let boards = 0;
    for (let s = L * 0.11, tries = 0; s < L && tries < 80; s += L / 7 + ZR(-20, 20), tries++) {
      let t = s; for (let j = 0; j < 40 && (!roadOk(t) || nearStation(t)); j++) t += 7; // much of the road is cut into a hill or raised
      if (!roadOk(t) || nearStation(t)) continue;
      const sd0 = zc(0.5) ? 1 : -1, back = ZR(9.5, 12);
      for (const [sd, ds] of [[sd0, 0], [-sd0, 0], [sd0, 14], [-sd0, 14], [sd0, -14]]) { // this side, the other, a little on
        const q = at(t + ds, sd * back), rot = faceTo(-q.rx * sd, -q.rz * sd);
        if (!roadOk(t + ds) || !boardOk(q.x, q.z, rot)) continue;
        // it stands on its posts, so a bank under it is fine: the board sits on the lower post's ground
        const ax = Math.cos(rot) * 2.2, az = -Math.sin(rot) * 2.2, y = Math.min(ground.terrain(q.x + ax, q.z + az), ground.terrain(q.x - ax, q.z - az)) - 0.05;
        place((G) => billboard(G), q.x, q.z, rot, 2.6, { force: true, y }); boards++; spots.push({ kind: 'billboard', x: q.x, z: q.z, rot }); break;
      }
    }
    zoneThings.billboards = boards;
    K.setKitRandom(rnd);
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
  stats.zones = zoneThings; stats.emitters = emitters.length; stats.signs = signs.length; stats.deadTrees = deadTrees.length; stats.meshes = meshes.length; stats.checkpoints = checkpoints.length;
  return { meshes, vegMeshes, emitters, stats, taken, spots };
}

// turns a part about the vertical axis by (c, s) = (cos, sin) and moves it to (x, y, z): what applyMatrix4 with that
// matrix does, straight on the arrays (the generic path was a fifth of the props' loading time)
const _mm = new THREE.Matrix4();
function moveY(g, c, s, x, y, z) {
  const P = g.attributes.position, N = g.attributes.normal;
  if (P.isInterleavedBufferAttribute || P.itemSize !== 3 || (N && (N.isInterleavedBufferAttribute || N.itemSize !== 3)) || g.attributes.tangent) {
    g.applyMatrix4(_mm.set(c, 0, s, x, 0, 1, 0, y, -s, 0, c, z, 0, 0, 0, 1)); return;
  }
  const a = P.array;
  for (let i = 0, n = P.count * 3; i < n; i += 3) { const px = a[i], pz = a[i + 2]; a[i] = c * px + s * pz + x; a[i + 1] += y; a[i + 2] = c * pz - s * px + z; }
  if (N) { const b = N.array; for (let i = 0, n = N.count * 3; i < n; i += 3) { const nx = b[i], nz = b[i + 2]; b[i] = c * nx + s * nz; b[i + 2] = c * nz - s * nx; } }
  g.boundingBox = null; g.boundingSphere = null;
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
