// Buildings to walk through, grouped into named sites round the island: Pine Hollow (houses with several rooms),
// Old Flats (two blocks of flats round a yard), Harbour Yard (a warehouse and stacks of shipping containers),
// Fuel Stop (a shop under a forecourt canopy) and Miller Farm (a barn and a farmhouse). Downtown (island/city.js)
// is a planned quarter round Old Flats: closed blocks of 3 to 6 storeys along its streets (solid, drawn by
// facade.js) and three walk-in shops.
//
// Unlike the safehouse cabins they have no doors to lock. Doorways stand open, 2 m wide, so zombies and their flow
// field get through. Windows let bullets through but not bodies. Wardrobes, fridges, racks and crates can be
// searched for supplies.
//
// Each building is turned in 90 degree steps, so every wall is a box. Walls and big furniture go into the island's
// collision grid (ground.solids), which handles movement, the zombie flow field and spawning. The same walls in 3D,
// with window gaps, answer bullet, grenade and camera rays through Houses.rayHit, and Houses.segBlocked answers
// bites, melee and zombie line of sight. Furniture is placed by a seeded routine along each room's walls, never
// in front of a doorway, so every island is the same every time.

import * as THREE from 'three';
import { part, boxAt, merge, MAT, rng } from './island/util.js';
import { trimRand, lookAt, bandedBox, weather, tileRows, gutters, streaks, curtain, graffiti, acUnit } from './trim.js';
import { addBlock, blockSize, BLOCK } from './facade.js';
import { CITY, CITY_BLOCKS } from './island/city.js';
// how likely a building is to carry graffiti, and how many tags (the city's walls get more: src/trim.js)
const TAGGED = { warehouse: [1, 2], flats: [0.8, 2], shop: [0.7, 1], barn: [0.35, 1], bungalow: [0.15, 1], cottage: [0.1, 1] };
const HOMES = new Set(['bungalow', 'cottage', 'flats']); // glazed windows get curtains

export const T = 0.24; // wall thickness
// entrance steps (cabins and site buildings): treads 0.4 m deep, every riser the same and never over STEP.h, so the
// player and zombies walk up them one tread at a time; slow: speed on steps; the walkable heights come from stairY
export const STEP = { h: 0.28, d: 0.4, slow: 0.85 };
export const stepCount = (rise) => (rise > STEP.h ? Math.ceil(rise / STEP.h) - 1 : 0);
// the tread tops of n steps between a floor and the ground rise below it: tread k (0 at the door) stands k + 1
// equal risers down
export const treadTop = (rise, n, k) => -rise * (k + 1) / (n + 1);
// a flight of steps out of a doorway, in its owner's local frame: along the wall from a0 to a1, the wall's face at
// fixed (local z if horiz, else local x), going out (out: +1 or -1), the first tread s0 past the face; top: the floor
export function stairs(owner, horiz, fixed, out, a0, a1, s0, top, rise) {
  const n = stepCount(rise), len = s0 + n * STEP.d + 0.02;
  if (!n && s0 < 0.01) return null;
  const [p0, p1] = horiz ? [owner.toWorld(a0, fixed), owner.toWorld(a1, fixed + out * len)] : [owner.toWorld(fixed, a0), owner.toWorld(fixed + out * len, a1)];
  return { owner, horiz, fixed, out, a0, a1, s0, n, top, rise, len, x0: Math.min(p0[0], p1[0]), x1: Math.max(p0[0], p1[0]), z0: Math.min(p0[1], p1[1]), z1: Math.max(p0[1], p1[1]) };
}
// the lowest ground in front of a doorway, out to where the longest flight ends: the steps go down to it, so the last
// riser onto the ground is no higher than the others
export function lowGround(owner, horiz, fixed, out, a0, a1, ground) {
  let lo = Infinity;
  for (let d = 0; d <= 2.2; d += 0.25) for (const a of [a0, (a0 + a1) / 2, a1]) {
    const lf = fixed + out * d, [x, z] = horiz ? owner.toWorld(a, lf) : owner.toWorld(lf, a), y = ground.terrain ? ground.terrain(x, z) : ground.height(x, z);
    if (y < lo) lo = y;
  }
  return lo;
}
// the height to stand at on a flight of steps (NaN off it): the floor on the threshold, then each tread
export function stairY(S, x, z) {
  if (x < S.x0 || x > S.x1 || z < S.z0 || z > S.z1) return NaN;
  const [lx, lz] = S.owner.toLocal(x, z), a = S.horiz ? lx : lz, d = ((S.horiz ? lz : lx) - S.fixed) * S.out;
  if (a < S.a0 || a > S.a1 || d < -0.002 || d > S.len) return NaN; // (a hair inside the wall: no gap to the floor)
  if (d < S.s0) return S.top;
  if (!S.n) return NaN;
  return S.top + treadTop(S.rise, S.n, Math.min(S.n - 1, Math.floor((d - S.s0) / STEP.d)));
}
export const DOOR_H = 2.25, SILL = 0.95, WIN_TOP = 2.05;
const _m4 = new THREE.Matrix4();

// ---------------------------------------------------------------- templates (local metres; the front is +z)
// walls: [x0, z0, x1, z1, openings]; an opening is [centre (x along a wall in x, z along a wall in z), width,
// 'd' doorway or 'w' window, doorway height]. rooms: [x0, x1, z0, z1, kind].
export const TEMPLATES = {
  bungalow: {
    name: 'House', w: 12, d: 9, h: 2.9, roof: 'gable',
    walls: [
      [-6, 4.5, 6, 4.5, [[-2.6, 2, 'd'], [-5, 1.1, 'w'], [1.6, 1.4, 'w'], [4.4, 1.1, 'w']]],
      [-6, -4.5, 6, -4.5, [[-3.4, 1.2, 'w'], [3.2, 1.2, 'w']]],
      [-6, -4.5, -6, 4.5, [[1.9, 1.2, 'w'], [-2.6, 1.0, 'w']]],
      [6, -4.5, 6, 4.5, [[2.6, 2, 'd'], [-2.6, 1.0, 'w']]],
      [-6, -0.5, 6, -0.5, [[-3, 2, 'd'], [3, 2, 'd']]],
      [0, -4.5, 0, -0.5, []],
      [0.5, -0.5, 0.5, 4.5, [[2.1, 2.2, 'd']]],
    ],
    rooms: [[-6, 0.5, -0.5, 4.5, 'living'], [0.5, 6, -0.5, 4.5, 'kitchen'], [-6, 0, -4.5, -0.5, 'bed'], [0, 6, -4.5, -0.5, 'bed']],
  },
  cottage: {
    name: 'Cottage', w: 9, d: 7, h: 2.8, roof: 'gable',
    walls: [
      [-4.5, 3.5, 4.5, 3.5, [[-1.4, 2, 'd'], [2.6, 1.2, 'w']]],
      [-4.5, -3.5, 4.5, -3.5, [[-2.2, 1.2, 'w'], [2.8, 1.0, 'w']]],
      [-4.5, -3.5, -4.5, 3.5, [[0, 1.2, 'w']]],
      [4.5, -3.5, 4.5, 3.5, [[-1.4, 2, 'd']]],
      [1.2, -3.5, 1.2, 3.5, [[1.0, 2, 'd']]],
    ],
    rooms: [[-4.5, 1.2, -3.5, 3.5, 'livkit'], [1.2, 4.5, -3.5, 3.5, 'bed']],
  },
  flats: {
    name: 'Flats', w: 22, d: 12, h: 3, roof: 'flat', upper: 1,
    walls: [
      [-11, 6, 11, 6, [[-8.4, 1.4, 'w'], [-3, 1.4, 'w'], [3, 1.4, 'w'], [8.4, 1.4, 'w']]],
      [-11, -6, 11, -6, [[-8.4, 1.4, 'w'], [-3, 1.4, 'w'], [3, 1.4, 'w'], [8.4, 1.4, 'w']]],
      [-11, -6, -11, 6, [[0, 2, 'd'], [3.6, 1.1, 'w'], [-3.6, 1.1, 'w']]],
      [11, -6, 11, 6, [[0, 2, 'd'], [3.6, 1.1, 'w'], [-3.6, 1.1, 'w']]],
      [-11, 1.2, 11, 1.2, [[-8, 2, 'd'], [8, 2, 'd']]],
      [-11, -1.2, 11, -1.2, [[-8, 2, 'd'], [8, 2, 'd']]],
      [-5.5, 1.2, -5.5, 6, [[3.6, 2, 'd']]], [-5.5, -6, -5.5, -1.2, [[-3.6, 2, 'd']]],
      [5.5, 1.2, 5.5, 6, [[3.6, 2, 'd']]], [5.5, -6, 5.5, -1.2, [[-3.6, 2, 'd']]],
      [0, 1.2, 0, 6, []], [0, -6, 0, -1.2, []],
    ],
    rooms: [
      [-11, 11, -1.2, 1.2, 'hall'],
      [-11, -5.5, 1.2, 6, 'livkit'], [-5.5, 0, 1.2, 6, 'bed'], [5.5, 11, 1.2, 6, 'living'], [0, 5.5, 1.2, 6, 'bed'],
      [-11, -5.5, -6, -1.2, 'kitchen'], [-5.5, 0, -6, -1.2, 'bed'], [5.5, 11, -6, -1.2, 'kitchen'], [0, 5.5, -6, -1.2, 'bath'],
    ],
  },
  warehouse: {
    name: 'Warehouse', w: 20, d: 14, h: 5, roof: 'shed', metal: true,
    walls: [
      [-10, 7, 10, 7, [[-4, 4.2, 'd', 3.8], [6.5, 2, 'd']]],
      [-10, -7, 10, -7, [[-5, 3.2, 'd', 3.4]]],
      [-10, -7, -10, 7, [[0, 2, 'd']]],
      [10, -7, 10, 7, []],
      [5, -7, 5, -2, [[-4.4, 2, 'd']]],
      [5, -2, 10, -2, [[7.5, 1.6, 'w']]],
    ],
    rooms: [[-10, 10, -7, 7, 'store'], [5, 10, -7, -2, 'office']],
  },
  barn: {
    name: 'Barn', w: 16, d: 12, h: 4.6, roof: 'gable', barn: true,
    walls: [
      [-8, 6, 8, 6, [[0, 4.2, 'd', 3.8]]],
      [-8, -6, 8, -6, [[3, 2.4, 'd', 2.8]]],
      [-8, -6, -8, 6, [[-2, 1.2, 'w'], [2.5, 1.2, 'w']]],
      [8, -6, 8, 6, [[0, 2, 'd']]],
    ],
    rooms: [[-8, 8, -6, 6, 'barn']],
  },
  shop: {
    name: 'Shop', w: 10, d: 7, h: 3.2, roof: 'flat', sign: true,
    walls: [
      [-5, 3.5, 5, 3.5, [[-2.2, 2, 'd'], [1.6, 2.4, 'w'], [4, 1.0, 'w']]],
      [-5, -3.5, 5, -3.5, []],
      [-5, -3.5, -5, 3.5, [[0.5, 1.4, 'w']]],
      [5, -3.5, 5, 3.5, [[-1.5, 2, 'd']]],
      [2.4, -3.5, 2.4, 0, [[-2.2, 2, 'd']]],
      [2.4, 0, 5, 0, []],
    ],
    rooms: [[-5, 5, -3.5, 3.5, 'shop'], [2.4, 5, -3.5, 0, 'storeroom']],
  },
  canopy: { name: 'Forecourt', w: 13, d: 8, h: 4.6, roof: 'canopy', walls: [], rooms: [] },
  container: { name: 'Container', w: 6.06, d: 2.44, h: 2.6, roof: 'box', container: true, walls: [], rooms: [] },
};
// shipping containers: closed (stacked too), open at one end, open at both
TEMPLATES.boxOpen = { ...TEMPLATES.container, open: 1, walls: [[-3.03, 1.22, 3.03, 1.22, []], [-3.03, -1.22, 3.03, -1.22, []], [-3.03, -1.22, -3.03, 1.22, []]], rooms: [[-3.03, 3.03, -1.22, 1.22, 'container']] };
TEMPLATES.boxThrough = { ...TEMPLATES.container, open: 2, walls: [[-3.03, 1.22, 3.03, 1.22, []], [-3.03, -1.22, 3.03, -1.22, []]], rooms: [[-3.03, 3.03, -1.22, 1.22, 'container']] };
TEMPLATES.boxStack = { ...TEMPLATES.container, stack: true };
// Downtown's closed blocks: solid from outside (one box for bodies and bullets), no way in; floors: fewest, most
const BLOCKT = { name: 'Block', h: BLOCK.storey, roof: 'city', solid: true, walls: [], rooms: [] };
TEMPLATES.block12 = { ...BLOCKT, w: 12, d: 12, floors: [5, 6] };
TEMPLATES.block16 = { ...BLOCKT, w: 16, d: 12, floors: [4, 6] };
TEMPLATES.block22 = { ...BLOCKT, w: 22, d: 12, floors: [3, 5] };
TEMPLATES.block30 = { ...BLOCKT, w: 30, d: 14, floors: [3, 4] };

// ---------------------------------------------------------------- sites: parts [template, dx, dz, quarter turns]
export const SITES = [
  { id: 'hollow', name: 'Pine Hollow', at: { x: 10, z: 30 }, land: [0, 11],
    parts: [['bungalow', 0, -6, 0], ['cottage', 17, 1, 3], ['cottage', -17, 0, 1], ['cottage', 1, 20, 2]] },
  { id: 'flats', name: 'Old Flats', at: { x: 320, z: -110 }, land: [15, 0],
    parts: [['flats', 0, -13, 0], ['flats', 0, 13, 2], ['boxStack', -16, 0, 1]] },
  { id: 'harbour', name: 'Harbour Yard', at: { x: 250, z: 585 }, land: [2, 4], shore: 16,
    parts: [['warehouse', -2, -14, 0],
      ['boxStack', -12, 5, 0], ['boxOpen', -12, 8.4, 2], ['boxThrough', -4, 5, 0], ['boxStack', 9, 5, 0], ['boxOpen', 9, 8.4, 0],
      ['boxStack', -12, 15, 0], ['boxThrough', -3, 15, 0], ['container', 6, 15, 0], ['boxOpen', 13.5, 15, 2], ['container', 0, 18.4, 0]] },
  { id: 'fuel', name: 'Fuel Stop', at: { x: -40, z: 250 }, land: [0, 25],
    parts: [['shop', 0, -5, 0], ['canopy', 0, 8, 0], ['container', 12, -6, 1]] },
  { id: 'farm', name: 'Miller Farm', at: { x: -240, z: -150 }, land: [10, 22],
    parts: [['barn', 0, 0, 0], ['bungalow', 24, 1, 3], ['boxOpen', -2, 14, 1]] },
  // more places to hold (the island had more trees than houses): a village street, a crossroads, huts by the lake
  { id: 'village', name: 'Birch Village', at: { x: -230, z: 380 }, land: [0, 0],
    parts: [['cottage', -8, -11, 0], ['cottage', 8, -11, 0], ['cottage', -8, 11, 2], ['cottage', 8, 11, 2]] },
  { id: 'cross', name: 'Old Crossroads', at: { x: 480, z: 120 }, land: [0, 6],
    parts: [['shop', 0, -9, 0], ['bungalow', 15, 6, 3], ['bungalow', -15, 6, 1]] },
  { id: 'lakeside', name: 'Lakeside Huts', at: { x: 60, z: 405 }, land: [0, -2],
    parts: [['cottage', -11, 0, 1], ['cottage', 11, 0, 3], ['cottage', 0, 12, 2]] },
  // Downtown: every part stands where island/city.js draws it (fixed), round Old Flats; no run lands here (noLand),
  // and its trees are cleared only by its buildings and streets, not by a circle round the whole quarter (grid)
  { id: 'downtown', name: 'Downtown', at: CITY.at, land: [0, 0], fixed: true, grid: true, noLand: true, label: [392, -95],
    parts: CITY_BLOCKS.map(([t, x, z, q]) => [t, x - CITY.at.x, z - CITY.at.z, q]) },
];

// ---------------------------------------------------------------- furniture: [width along the wall, depth, height]
// tall pieces never stand in front of a window; loot pieces can be searched
const FURN = {
  bed: { w: 1.6, d: 2.1, h: 0.55 }, wardrobe: { w: 1.2, d: 0.6, h: 2, tall: 1, loot: 'wardrobe' }, nightstand: { w: 0.5, d: 0.45, h: 0.55 },
  sofa: { w: 2, d: 0.9, h: 0.85 }, armchair: { w: 0.9, d: 0.85, h: 0.85 }, tv: { w: 1.4, d: 0.45, h: 1.2, tall: 1 },
  shelf: { w: 1, d: 0.36, h: 1.8, tall: 1, loot: 'shelf' }, counter: { w: 2.4, d: 0.62, h: 0.92, loot: 'cabinet' },
  fridge: { w: 0.75, d: 0.7, h: 1.8, tall: 1, loot: 'fridge' }, cabinet: { w: 1, d: 0.5, h: 0.9, loot: 'cabinet' },
  table: { w: 1.4, d: 0.9, h: 0.76 }, coffeetable: { w: 1, d: 0.6, h: 0.42 }, rug: { w: 2, d: 1.4, h: 0.01, flat: 1 },
  tub: { w: 1.7, d: 0.75, h: 0.55 }, toilet: { w: 0.45, d: 0.65, h: 0.75 }, desk: { w: 1.4, d: 0.7, h: 0.75 },
  locker: { w: 0.9, d: 0.5, h: 1.9, tall: 1, loot: 'locker' }, rack: { w: 2.6, d: 0.9, h: 2.4, tall: 1, loot: 'rack' },
  crates: { w: 1.1, d: 1.1, h: 1, loot: 'crate' }, shopshelf: { w: 2, d: 0.6, h: 1.6, tall: 1, loot: 'shelf' },
  till: { w: 2, d: 0.7, h: 1 }, pallet: { w: 1.2, d: 1, h: 0.9, loot: 'crate' }, hay: { w: 1.4, d: 0.9, h: 0.9 },
};
const ROOM_ITEMS = {
  living: { wall: ['sofa', 'tv', 'shelf', 'armchair'], mid: ['rug', 'coffeetable'] },
  bed: { wall: ['bed', 'wardrobe', 'nightstand'], mid: ['rug'] },
  kitchen: { wall: ['counter', 'fridge', 'cabinet'], mid: ['table'] },
  livkit: { wall: ['counter', 'fridge', 'sofa', 'shelf'], mid: ['table'] },
  bath: { wall: ['tub', 'toilet', 'cabinet'], mid: [] },
  hall: { wall: ['cabinet', 'shelf'], mid: [] },
  office: { wall: ['desk', 'locker', 'shelf', 'cabinet'], mid: [] },
  shop: { wall: ['shopshelf', 'shopshelf', 'fridge', 'till', 'shopshelf'], mid: ['pallet'] },
  storeroom: { wall: ['crates', 'shelf'], mid: [] },
  store: { wall: ['rack', 'rack', 'locker', 'rack', 'crates', 'crates'], mid: ['pallet', 'pallet'] },
  barn: { wall: ['hay', 'hay', 'crates', 'hay', 'locker', 'crates'], mid: ['hay', 'pallet'] },
  container: { wall: ['crates'], mid: [] },
};

const WALLS = [0xcfc3a4, 0xa9b7a0, 0xc9a184, 0xb8c4cc, 0xd8d2c2, 0xb7a58f];
const ROOFS = [0x5b3f37, 0x3f4a55, 0x6e3226, 0x4a4a44];
const BOXES = [0x9a3b2a, 0x2f5f8a, 0x3f7a4a, 0xc0702a, 0x6b6e70, 0x8a2f4a, 0xb09a3a];
const FLOOR = { living: 0x8a6a4a, bed: 0x7f6248, kitchen: 0xc9c6b8, livkit: 0x8a6a4a, bath: 0xd2d6d2, hall: 0x9c9284, office: 0x7a7a72, shop: 0xcfcabb, storeroom: 0x8a8a82, store: 0x84837c, barn: 0x8c7552, container: 0x5c4a3a };

// ---------------------------------------------------------------- one building
export class Building {
  constructor(tplId, id, cx, cz, rot, floorY, minG, seed, site = null) {
    const tpl = TEMPLATES[tplId];
    Object.assign(this, { tplId, tpl, id, cx, cz, rot, floorY, minG, site, seed });
    this.c = Math.round(Math.cos(rot)); this.s = Math.round(Math.sin(rot));
    this.H = tpl.h; this.loot = []; this.roofs = [];
    const R = (this.rand = rng(seed));
    this.wallC = tpl.metal ? 0x8a9096 : tpl.barn ? 0x8a2f25 : tpl.container ? BOXES[Math.floor(R() * BOXES.length)] : tpl.tplWall || (tplId === 'flats' ? 0xb8b0a4 : tplId === 'shop' ? 0xe0ddd2 : WALLS[Math.floor(R() * WALLS.length)]);
    this.roofC = tpl.metal ? 0x6f767c : tpl.barn ? 0x4a4a44 : ROOFS[Math.floor(R() * ROOFS.length)];
    // walls: 3D pieces (rays), 2D runs between doorways (movement), the openings
    this.pieces = []; this.runs = []; this.ops = [];
    for (const W of tpl.walls) this.wall(W);
    // the steps out of each outside doorway (or just its threshold, when the floor is near the ground); build() sets
    // them again from the ground in front of each doorway
    this.setStairs(() => minG);
    if (tpl.container && !tpl.walls.length) { const b = [-tpl.w / 2, tpl.w / 2, -tpl.d / 2, tpl.d / 2, 0, tpl.h * (tpl.stack ? 2 : 1)]; this.pieces.push(b); this.runs.push(b); }
    if (tpl.solid) { const sz = blockSize(tpl, seed); this.floors = sz.floors; this.H = sz.H; const b = [-tpl.w / 2, tpl.w / 2, -tpl.d / 2, tpl.d / 2, 0, this.H]; this.pieces.push(b); this.runs.push(b); }
    if (tpl.roof === 'canopy') for (const [x, z] of this.posts()) { const b = [x - 0.18, x + 0.18, z - 0.18, z + 0.18, 0, tpl.h]; this.pieces.push(b); this.runs.push(b); }
    this.nWall = this.pieces.length; // pieces past this are the container roof and furniture (not drawn as walls)
    if (tpl.container && tpl.walls.length) this.pieces.push([-tpl.w / 2, tpl.w / 2, -tpl.d / 2, tpl.d / 2, tpl.h - 0.05, tpl.h]); // a container's roof stops bullets from above
    this.rooms = tpl.rooms.map(([x0, x1, z0, z1, kind]) => ({ x0, x1, z0, z1, kind }));
    this.furn = []; // placed furniture: { id, x, z, rot, hx, hz, h }
    this.placeFurniture();
    if (tplId === 'canopy') for (const [x, z] of [[-2.4, 0], [2.4, 0]]) this.addItem('pump', x, z, 0, 0.5, 0.35, 1.7);
    for (const f of this.furn) if (!FURN[f.id] || !FURN[f.id].flat) { this.pieces.push([f.x - f.hx, f.x + f.hx, f.z - f.hz, f.z + f.hz, 0, f.h]); this.runs.push([f.x - f.hx, f.x + f.hx, f.z - f.hz, f.z + f.hz, 0, f.h]); }
    this.w3 = this.pieces.map((b) => this.worldBox(b));
    this.w2 = this.runs.map((b) => this.worldBox(b));
    const m = 0.4; this.outer = this.worldBox([-tpl.w / 2 - m, tpl.w / 2 + m, -tpl.d / 2 - m, tpl.d / 2 + m, -1, (tpl.solid ? this.H : tpl.h * (tpl.upper ? 2 : tpl.stack ? 2 : 1)) + 2]);
    this.foot = this.worldBox([-tpl.w / 2, tpl.w / 2, -tpl.d / 2, tpl.d / 2, 0, 0]);
  }
  // the steps out of each outside doorway: low(o) gives the ground they go down to
  setStairs(low) {
    this.stairs = [];
    for (const o of this.ops) {
      if (o.k === 'w' || !o.ext) continue;
      const a0 = o.c - (o.w + 0.4) / 2, a1 = o.c + (o.w + 0.4) / 2, r = this.floorY - low(o, a0, a1), rise = r > 0.25 ? Math.min(1.2, r) : 0;
      o.stair = stairs(this, o.horiz, o.fixed, Math.sign(o.fixed), a0, a1, T / 2 + 0.01, this.floorY, rise);
      if (o.stair) this.stairs.push(o.stair);
    }
  }
  // local <-> world, as for a cabin (a quarter turn about the centre)
  toWorld(lx, lz) { return [this.cx + lx * this.c + lz * this.s, this.cz - lx * this.s + lz * this.c]; }
  toLocal(x, z) { const dx = x - this.cx, dz = z - this.cz; return [dx * this.c - dz * this.s, dx * this.s + dz * this.c]; }
  worldBox([x0, x1, z0, z1, y0, y1]) {
    const [ax, az] = this.toWorld(x0, z0), [bx, bz] = this.toWorld(x1, z1);
    return { x0: Math.min(ax, bx), x1: Math.max(ax, bx), z0: Math.min(az, bz), z1: Math.max(az, bz), y0: this.floorY + y0, y1: this.floorY + y1 };
  }
  posts() { const { w, d } = this.tpl; return [[-w / 2 + 0.6, -d / 2 + 0.6], [w / 2 - 0.6, -d / 2 + 0.6], [-w / 2 + 0.6, d / 2 - 0.6], [w / 2 - 0.6, d / 2 - 0.6]]; }
  // a wall along x or z: solid pieces round the openings, a lintel over each doorway, sill and head round each window
  wall([x0, z0, x1, z1, ops = []]) {
    const horiz = z0 === z1, fixed = horiz ? z0 : x0, H = this.H;
    let A0 = Math.min(horiz ? x0 : z0, horiz ? x1 : z1) - T / 2, A1 = Math.max(horiz ? x0 : z0, horiz ? x1 : z1) + T / 2;
    const ext = horiz ? Math.abs(Math.abs(fixed) - this.tpl.d / 2) < 1e-6 : Math.abs(Math.abs(fixed) - this.tpl.w / 2) < 1e-6;
    if (!ext) { const lim = horiz ? this.tpl.w / 2 : this.tpl.d / 2; if (Math.abs(A0 + T / 2 + lim) < 1e-6) A0 += T; if (Math.abs(A1 - T / 2 - lim) < 1e-6) A1 -= T; } // an inner wall stops at the outer wall's inside face
    const box = (u0, u1, y0, y1) => (horiz ? [u0, u1, fixed - T / 2, fixed + T / 2, y0, y1] : [fixed - T / 2, fixed + T / 2, u0, u1, y0, y1]);
    const list = ops.map(([c, w, k, h]) => ({ u0: c - w / 2, u1: c + w / 2, k, h: h || DOOR_H, c, w })).sort((p, q) => p.u0 - q.u0);
    let u = A0, run0 = A0;
    const P = this.pieces, Rn = this.runs;
    for (const o of list) {
      if (o.u0 > u) P.push(box(u, o.u0, 0, H));
      if (o.k === 'd') { if (H > o.h) P.push(box(o.u0, o.u1, o.h, H)); if (o.u0 > run0) Rn.push(box(run0, o.u0, 0, H)); run0 = o.u1; }
      else { P.push(box(o.u0, o.u1, 0, SILL), box(o.u0, o.u1, WIN_TOP, H)); }
      this.ops.push({ horiz, fixed, ext, ...o });
      u = o.u1;
    }
    if (A1 > u) P.push(box(u, A1, 0, H));
    if (A1 > run0) Rn.push(box(run0, A1, 0, H));
    (this.wallSegs || (this.wallSegs = [])).push({ horiz, fixed, ext, A0, A1 });
  }
  // ------------------------------------------------------------ furniture along the walls of each room, seeded
  addItem(id, x, z, rot, hx, hz, h) { const f = { id, x, z, rot, hx, hz, h }; this.furn.push(f); return f; }
  placeFurniture() {
    const R = this.rand, zones = [];
    // the floor in front of and behind every doorway stays clear (1.3 m deep), and the opening of a container
    for (const o of this.ops) if (o.k === 'd') {
      if (o.horiz) zones.push([o.u0 - 0.15, o.u1 + 0.15, o.fixed - 1.4, o.fixed + 1.4]); else zones.push([o.fixed - 1.4, o.fixed + 1.4, o.u0 - 0.15, o.u1 + 0.15]);
    }
    if (this.tpl.open) for (const sx of this.tpl.open === 2 ? [-1, 1] : [1]) zones.push(sx > 0 ? [this.tpl.w / 2 - 1.6, this.tpl.w / 2 + 1, -2, 2] : [-this.tpl.w / 2 - 1, -this.tpl.w / 2 + 1.6, -2, 2]);
    const hit = (a, list) => list.some((b) => a[0] < b[1] - 0.02 && a[1] > b[0] + 0.02 && a[2] < b[3] - 0.02 && a[3] > b[2] + 0.02);
    // the floor in front of a searchable piece (FRONT m deep) stays clear, so the player and a sleeper fit there;
    // rooms can overlap (a warehouse's store holds its office), so this list is kept across the rooms
    const fronts = [], FRONT = 1;
    for (const room of this.rooms) {
      const I = ROOM_ITEMS[room.kind]; if (!I) continue;
      const taken = this.furn.map((f) => [f.x - f.hx, f.x + f.hx, f.z - f.hz, f.z + f.hz]);
      // windows on this room's walls: tall pieces keep clear of them
      const wins = this.ops.filter((o) => o.k === 'w').map((o) => (o.horiz ? [o.u0 - 0.1, o.u1 + 0.1, o.fixed - 1, o.fixed + 1] : [o.fixed - 1, o.fixed + 1, o.u0 - 0.1, o.u1 + 0.1]));
      const sides = [['n', 0], ['s', Math.PI], ['w', Math.PI / 2], ['e', -Math.PI / 2]];
      const ix0 = room.x0 + T / 2 + 0.03, ix1 = room.x1 - T / 2 - 0.03, iz0 = room.z0 + T / 2 + 0.03, iz1 = room.z1 - T / 2 - 0.03;
      const list = I.wall.slice(), order = sides.slice();
      for (const id of list) {
        const F = FURN[id]; let placed = false;
        for (let k = order.length - 1; k > 0; k--) { const j = Math.floor(R() * (k + 1)); [order[k], order[j]] = [order[j], order[k]]; }
        for (const [side, rot] of order) {
          if (placed) break;
          const along = side === 'n' || side === 's', lo = along ? ix0 : iz0, hi = along ? ix1 : iz1, half = F.w / 2;
          if (hi - lo < F.w + 0.1 || (along ? iz1 - iz0 : ix1 - ix0) < F.d + 1.1) continue;
          const n = Math.max(1, Math.floor((hi - lo - F.w) / 0.3)), start = Math.floor(R() * (n + 1));
          for (let t = 0; t <= n && !placed; t++) {
            const u = lo + half + (((start + t) % (n + 1)) * (hi - lo - F.w)) / Math.max(1, n);
            const x = along ? u : side === 'w' ? ix0 + F.d / 2 : ix1 - F.d / 2, z = along ? (side === 'n' ? iz0 + F.d / 2 : iz1 - F.d / 2) : u;
            const hx = along ? F.w / 2 : F.d / 2, hz = along ? F.d / 2 : F.w / 2, r = [x - hx, x + hx, z - hz, z + hz];
            const fx = Math.sin(rot), fz = Math.cos(rot), fd = (along ? hz : hx) + FRONT / 2, cx = x + fx * fd, cz = z + fz * fd;
            const front = along ? [cx - hx, cx + hx, cz - FRONT / 2, cz + FRONT / 2] : [cx - FRONT / 2, cx + FRONT / 2, cz - hz, cz + hz];
            if (hit(r, zones) || hit(r, taken) || hit(r, fronts) || (F.tall && hit(r, wins)) || (F.loot && hit(front, taken))) continue;
            this.addItem(id, x, z, rot, hx, hz, F.h); taken.push(r); if (F.loot) fronts.push(front); placed = true;
          }
        }
      }
      // the middle of the room: a table, a rug, a pallet (rugs may lie under things)
      for (const id of I.mid) {
        const F = FURN[id], cx = (room.x0 + room.x1) / 2, cz = (room.z0 + room.z1) / 2, rot = (room.x1 - room.x0) >= (room.z1 - room.z0) ? 0 : Math.PI / 2;
        const hx = rot ? F.d / 2 : F.w / 2, hz = rot ? F.w / 2 : F.d / 2;
        for (const [ox, oz] of [[0, 0], [1.2, 0], [-1.2, 0], [0, 1.2], [0, -1.2], [2.4, 1], [-2.4, -1]]) {
          const x = cx + ox, z = cz + oz, r = [x - hx - 0.6, x + hx + 0.6, z - hz - 0.6, z + hz + 0.6];
          if (x - hx < ix0 + 0.9 || x + hx > ix1 - 0.9 || z - hz < iz0 + 0.9 || z + hz > iz1 - 0.9) continue;
          if (hit(r, zones) || (!F.flat && (hit(r, taken) || hit([x - hx, x + hx, z - hz, z + hz], fronts)))) continue;
          this.addItem(id, x, z, rot, hx, hz, F.h); if (!F.flat) taken.push([x - hx, x + hx, z - hz, z + hz]); break;
        }
      }
    }
    // loot: in front of each searchable piece
    for (const f of this.furn) {
      const F = FURN[f.id]; if (!F || !F.loot) continue;
      const fx = Math.sin(f.rot), fz = Math.cos(f.rot), d = (Math.abs(fx) > 0.5 ? f.hx : f.hz) + 0.55;
      const [x, z] = this.toWorld(f.x + fx * d, f.z + fz * d), [px, pz] = this.toWorld(f.x, f.z);
      this.loot.push({ x, z, px, pz, kind: F.loot, stock: true, y: this.floorY + Math.min(f.h, 1.4) + 0.35, b: this });
    }
  }
  // inside one of the rooms (a little in from the walls), and standing on its floor
  inside(x, z) { const [lx, lz] = this.toLocal(x, z); for (const r of this.rooms) if (lx > r.x0 + T / 2 && lx < r.x1 - T / 2 && lz > r.z0 + T / 2 && lz < r.z1 - T / 2) return true; return false; }
  onFloor(x, z) { const [lx, lz] = this.toLocal(x, z); return Math.abs(lx) < this.tpl.w / 2 + 0.05 && Math.abs(lz) < this.tpl.d / 2 + 0.05; }

  // ------------------------------------------------------------ meshes
  build(scene, ground = null) {
    if (this.tpl.solid) { addBlock(this); return; } // a closed city block: merged with its tile's others (facade.js)
    if (ground) this.setStairs((o, a0, a1) => lowGround(this, o.horiz, o.fixed, Math.sign(o.fixed), a0, a1, ground));
    const g = new THREE.Group(); g.position.set(this.cx, this.floorY, this.cz); g.rotation.y = this.rot;
    const S = [], RS = [], tpl = this.tpl, H = this.H, R = this.rand, inner = tpl.metal ? 0x9aa0a4 : tpl.barn ? 0x7a5236 : 0xd9d3c5;
    const Rt = trimRand(this.seed), wl = lookAt(this.cx, this.cz); // the trims' own random numbers; the zone's dirt and moss
    this.wl = wl;
    const box = (list, w, h, d, c, x, y, z, ry = 0, j = 0.05) => list.push(boxAt(w, h, d, c, [x, y, z], [0, ry, 0], [1, 1, 1], j));
    // floor slab and foundation down to the lowest ground under it
    const fh = Math.max(0.2, this.floorY - this.minG + 0.6);
    if (!tpl.container) S.push(weather(boxAt(tpl.w + 0.3, fh, tpl.d + 0.3, tpl.roof === 'canopy' ? 0x8a8a84 : 0x7a7a72, [0, -fh / 2 - 0.02, 0], [0, 0, 0], [1, 1, 1], 0.08), wl));
    this.rooms.forEach((r, i) => box(S, r.x1 - r.x0 - 0.02, 0.04, r.z1 - r.z0 - 0.02, FLOOR[r.kind] || 0x8a8a82, (r.x0 + r.x1) / 2, 0.004 * i, (r.z0 + r.z1) / 2, 0, 0.04)); // a room inside another sits a hair higher
    if (tpl.container) this.buildContainer(S, RS, box);
    // walls: outer walls in the building's colour, inner walls in plaster
    for (const p of this.pieces.slice(0, this.nWall)) {
      if (tpl.container) continue;
      const [x0, x1, z0, z1, y0, y1] = p, ext = Math.abs(Math.abs((x0 + x1) / 2) - tpl.w / 2) < T || Math.abs(Math.abs((z0 + z1) / 2) - tpl.d / 2) < T;
      if (tpl.roof === 'canopy') { box(S, x1 - x0, y1 - y0, z1 - z0, 0xd8d8d0, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); continue; }
      if (ext) S.push(weather(part(bandedBox(x1 - x0, y1 - y0, z1 - z0), this.wallC, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [0, 0, 0], [1, 1, 1], 0.06), wl)); // dirt at the foot, moss by the zone
      else box(S, x1 - x0, y1 - y0, z1 - z0, inner, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, 0, 0.03);
    }
    // windows: frame and glass (some broken, some boarded); doorways: a frame
    for (const o of this.ops) {
      const along = (len, h, y, off = 0, c = 0x4e4030, th = T + 0.06) => (o.horiz ? box(S, len, h, th, c, o.c + off, y, o.fixed) : box(S, th, h, len, c, o.fixed, y, o.c + off));
      const trim = tpl.metal ? 0x5a5f63 : 0x4e4030;
      if (o.k === 'w') {
        along(o.w + 0.16, 0.08, SILL, 0, trim); along(o.w + 0.16, 0.08, WIN_TOP, 0, trim);
        along(0.08, WIN_TOP - SILL, (SILL + WIN_TOP) / 2, -o.w / 2, trim); along(0.08, WIN_TOP - SILL, (SILL + WIN_TOP) / 2, o.w / 2, trim);
        const look = R();
        if (look < 0.55) along(o.w - 0.04, WIN_TOP - SILL - 0.06, (SILL + WIN_TOP) / 2, 0, 0x26323a, 0.04);
        if (o.ext && !tpl.metal) streaks(S, o.horiz, o.c, o.fixed, Math.sign(o.fixed), o.w, SILL, T, this.wallC); // rain run off the sill
        if (o.ext && look < 0.55 && HOMES.has(this.tplId) && Rt() < 0.6) curtain(S, o.horiz, o.c, o.fixed, Math.sign(o.fixed), o.w, SILL + 0.04, WIN_TOP - 0.04, T, Rt);
        else if (look < 0.8) { for (const a of [0.5, -0.4]) { const L = o.w + 0.1; if (o.horiz) S.push(boxAt(L, 0.12, T + 0.14, 0xb08a5a, [o.c, (SILL + WIN_TOP) / 2, o.fixed], [0, 0, a], [1, 1, 1], 0.1)); else S.push(boxAt(T + 0.14, 0.12, L, 0xb08a5a, [o.fixed, (SILL + WIN_TOP) / 2, o.c], [a, 0, 0], [1, 1, 1], 0.1)); } }
      } else {
        along(0.1, o.h, o.h / 2, -o.w / 2 - 0.04, trim); along(0.1, o.h, o.h / 2, o.w / 2 + 0.04, trim); if (H > o.h) along(o.w + 0.2, 0.12, o.h - 0.05, 0, trim); // the frame laps 1 cm over the wall's edges (no flicker)
        if (o.stair && o.stair.n) { // steps down to the ground outside (their treads: see stairs)
          const { rise, n, out } = o.stair;
          for (let k = 0; k < n; k++) { const hh = rise + treadTop(rise, n, k), off = out * (T / 2 + 0.22 + 0.4 * k); if (o.horiz) box(S, o.w + 0.4, hh, 0.42, 0x7a7a72, o.c, -rise + hh / 2, o.fixed + off); else box(S, 0.42, hh, o.w + 0.4, 0x7a7a72, o.fixed + off, -rise + hh / 2, o.c); }
        }
      }
    }
    // corners and eaves
    if (!tpl.container && tpl.walls.length) for (const x of [-tpl.w / 2, tpl.w / 2]) for (const z of [-tpl.d / 2, tpl.d / 2]) box(S, 0.34, H + 0.06, 0.34, tpl.metal ? 0x5a5f63 : 0x6a5a4a, x, H / 2, z);
    if (tpl.metal || tpl.barn) for (let x = -tpl.w / 2 + 0.6; x < tpl.w / 2; x += 0.8) for (const z of [-tpl.d / 2 - T / 2 - 0.02, tpl.d / 2 + T / 2 + 0.02]) { // ribs or boards on the long walls, round the openings
      if (this.ops.some((o) => o.horiz && Math.abs(o.fixed - Math.sign(z) * tpl.d / 2) < 0.01 && x > o.u0 - 0.1 && x < o.u1 + 0.1)) continue;
      box(S, 0.08, H - 0.1, 0.05, tpl.barn ? 0x74261e : 0x767c82, x, H / 2, z);
    }
    if (tpl.barn) for (const z of [-tpl.d / 2 - T / 2 - 0.04, tpl.d / 2 + T / 2 + 0.04]) { box(S, tpl.w, 0.14, 0.05, 0xe8e0d0, 0, H - 0.1, z); }
    this.buildFurniture(S);
    this.buildRoof(RS, box, Rt);
    this.buildTags(S, Rt);
    if (tpl.sign) { box(S, tpl.w * 0.8, 0.7, 0.12, 0xb8302a, 0, H + 0.45, tpl.d / 2 + 0.1); box(S, tpl.w * 0.5, 0.26, 0.04, 0xf0e6c8, 0, H + 0.45, tpl.d / 2 + 0.18); }
    const body = new THREE.Mesh(merge(S), MAT.v); body.castShadow = true; body.receiveShadow = true; g.add(body);
    if (RS.length) { const roof = new THREE.Mesh(merge(RS), MAT.v); roof.castShadow = true; g.add(roof); this.roofs.push(roof); }
    // the loot glint: a small turning diamond over each searchable piece, shown when close and stocked
    for (const L of this.loot) {
      const m = new THREE.Mesh(GLINT_GEO, GLINT_MAT); m.position.set(L.px, L.y, L.pz); m.visible = false; scene.add(m); L.mesh = m;
    }
    scene.add(g); this.group = g;
  }
  // graffiti on the outside of the long walls, clear of the windows and doorways
  buildTags(S, Rt) {
    const [p, n] = TAGGED[this.tplId] || [0, 0], tpl = this.tpl;
    if (!n || Rt() > p) return;
    const spots = [];
    for (const [x0, z0, x1, z1, ops = []] of tpl.walls) {
      const horiz = z0 === z1, fixed = horiz ? z0 : x0;
      if (Math.abs(Math.abs(fixed) - (horiz ? tpl.d : tpl.w) / 2) > 1e-6) continue; // outside walls only
      const a0 = Math.min(horiz ? x0 : z0, horiz ? x1 : z1) + 1.3, a1 = Math.max(horiz ? x0 : z0, horiz ? x1 : z1) - 1.3;
      for (let a = a0; a <= a1; a += 0.5) if (ops.every(([c, w]) => Math.abs(a - c) > w / 2 + 1.2)) spots.push([horiz, a, fixed]);
    }
    for (let k = 0; k < n && spots.length; k++) { const [horiz, a, fixed] = spots.splice(Math.floor(Rt() * spots.length), 1)[0]; graffiti(S, horiz, a, fixed, Math.sign(fixed), T, Rt); }
  }
  buildRoof(RS, box, Rt = Math.random) {
    const tpl = this.tpl, H = this.H, w = tpl.w, d = tpl.d;
    if (tpl.roof === 'gable') {
      const ang = tpl.barn ? 0.6 : 0.48, half = d / 2 + 0.45, slab = half / Math.cos(ang), rise = half * Math.tan(ang);
      for (const side of [-1, 1]) RS.push(boxAt(w + 0.7, 0.16, slab, this.roofC, [0, H + rise / 2 + 0.08, (side * half) / 2], [side * ang, 0, 0], [1, 1, 1], 0.06));
      const gable = new THREE.Shape(); gable.moveTo(-d / 2, 0); gable.lineTo(d / 2, 0); gable.lineTo(0, rise - 0.3); gable.closePath();
      for (const x of [-w / 2, w / 2 - 0.2]) { const eg = new THREE.ExtrudeGeometry(gable, { depth: 0.2, bevelEnabled: false }); eg.rotateY(Math.PI / 2); eg.translate(x, H, 0); RS.push(part(eg, this.wallC)); }
      if (!tpl.barn) RS.push(boxAt(0.5, 1.1, 0.5, 0x6a5a52, [w / 4, H + rise * 0.6, -0.8]));
      tileRows(RS, w + 0.7, half, ang, H, this.roofC); // rows of tiles (the barn's tin has its ribs)
      if (!tpl.barn) gutters(RS, w + 0.7, half, H, d / 2, T, w / 2 - 0.45);
    } else if (tpl.roof === 'shed') {
      box(RS, w + 0.5, 0.18, d + 0.5, this.roofC, 0, H + 0.4, 0, 0, 0.04);
      for (const z of [-d / 2, d / 2]) box(RS, w + 0.5, 0.5, 0.12, this.wallC, 0, H + 0.2, z);
      for (const x of [-w / 2, w / 2]) box(RS, 0.12, 0.5, d + 0.5, this.wallC, x, H + 0.2, 0);
      for (let x = -w / 2 + 1; x < w / 2; x += 1.2) box(RS, 0.06, 0.06, d + 0.5, 0x5a6064, x, H + 0.52, 0);
    } else if (tpl.roof === 'flat') {
      const top = tpl.upper ? H * 2 : H;
      if (tpl.upper) this.buildUpper(RS, box);
      box(RS, w + 0.3, 0.22, d + 0.3, 0x8a857c, 0, top + 0.11, 0, 0, 0.04);
      for (const z of [-d / 2, d / 2]) box(RS, w + 0.3, 0.5, 0.2, this.wallC, 0, top + 0.45, z);
      for (const x of [-w / 2, w / 2]) box(RS, 0.2, 0.5, d + 0.3, this.wallC, x, top + 0.45, 0);
      if (tpl.upper) { box(RS, 1.4, 1.2, 1.4, 0x6a6e70, -w / 4, top + 0.8, -d / 4); box(RS, 1.0, 0.6, 0.7, 0x9aa0a4, w / 4, top + 0.5, 0); }
      if (tpl.upper) for (const [x, z] of [[-5.7, -1], [5.7, 1], [0, -1]]) if (Rt() < 0.75) acUnit(RS, x, H + 1.5, z * d / 2, z, T); // air conditioners between the upper windows
    } else if (tpl.roof === 'canopy') {
      box(RS, w, 0.5, d, 0xe8e4dc, 0, H + 0.25, 0, 0, 0.03);
      for (const z of [-d / 2, d / 2]) box(RS, w + 0.1, 0.3, 0.06, 0xb8302a, 0, H + 0.3, z); // a red band round the edge
      for (const x of [-w / 2, w / 2]) box(RS, 0.06, 0.3, d + 0.1, 0xb8302a, x, H + 0.3, 0);
      for (let x = -w / 2 + 2; x < w / 2 - 1; x += 3) box(RS, 1.2, 0.04, 0.3, 0xfff4d0, x, H - 0.02, 0); // strip lights
    }
  }
  // a second storey of flats: walls with windows and balconies (looks only: there is no way up)
  buildUpper(RS, box) {
    const tpl = this.tpl, H = this.H, w = tpl.w, d = tpl.d;
    box(RS, w + 0.2, 0.3, d + 0.2, 0x8a857c, 0, H + 0.15, 0);
    for (const z of [-d / 2, d / 2]) {
      box(RS, w, H - 0.3, T, this.wallC, 0, H + 0.3 + (H - 0.3) / 2, z, 0, 0.05);
      for (const x of [-8.4, -3, 3, 8.4]) {
        box(RS, 1.4, 1.1, 0.06, 0x26323a, x, H + 1.55, z + Math.sign(z) * (T / 2 + 0.02));
        box(RS, 1.56, 0.08, 0.1, 0x4e4030, x, H + 1.0, z + Math.sign(z) * (T / 2 + 0.03));
        if (z > 0) { box(RS, 2.2, 0.14, 1.0, 0x8a857c, x, H + 0.4, z + 0.6); box(RS, 2.2, 0.8, 0.05, 0x5a5a5a, x, H + 0.85, z + 1.08); }
      }
    }
    for (const x of [-w / 2, w / 2]) box(RS, T, H - 0.3, d, this.wallC, x, H + 0.3 + (H - 0.3) / 2, 0, 0, 0.05);
  }
  buildContainer(S, RS, box) {
    const tpl = this.tpl, w = tpl.w, d = tpl.d, H = tpl.h, c = this.wallC, rib = 0.06;
    const levels = tpl.stack ? 2 : 1;
    for (let L = 0; L < levels; L++) {
      const y0 = L * H, col = L ? BOXES[Math.floor(this.rand() * BOXES.length)] : c;
      if (!tpl.walls.length || L > 0) box(L ? RS : S, w, H - 0.04, d, col, 0, y0 + H / 2, 0, 0, 0.05);
      else { // open: two long walls, a back wall, floor, roof
        box(S, w, H, 0.06, col, 0, H / 2, d / 2 - 0.03); box(S, w, H, 0.06, col, 0, H / 2, -d / 2 + 0.03);
        if (tpl.open === 1) box(S, 0.06, H, d, col, -w / 2 + 0.03, H / 2, 0);
        box(RS, w, 0.06, d, col, 0, H - 0.03, 0);
        box(S, w - 0.1, 0.05, d - 0.1, 0x5c4a3a, 0, 0.02, 0);
        // the doors swung open against the sides
        for (const sx of tpl.open === 2 ? [-1, 1] : [1]) for (const sz of [-1, 1]) box(S, 0.06, H - 0.1, d / 2, col, sx * (w / 2 + d / 4 - 0.05), H / 2, sz * (d / 2 + 0.05), 0);
      }
      for (let x = -w / 2 + 0.3; x < w / 2 - 0.1; x += 0.35) for (const z of [-d / 2 - rib / 2, d / 2 + rib / 2]) box(L || !tpl.walls.length ? (L ? RS : S) : S, 0.1, H - 0.2, rib, col, x, y0 + H / 2, z, 0, 0.08);
      for (const x of [-w / 2, w / 2]) for (const z of [-d / 2, d / 2]) box(L ? RS : S, 0.16, H, 0.16, 0x3a3a3a, x, y0 + H / 2, z);
      if (!tpl.walls.length || L > 0) for (const x of [-w / 2 - 0.02, w / 2 + 0.02]) for (const z of [-0.5, 0.5]) box(L ? RS : S, 0.05, H - 0.3, 0.05, 0x2a2a2a, x, y0 + H / 2, z);
    }
  }
  buildFurniture(S) {
    for (const f of this.furn) {
      const geoms = FURN_MESH[f.id] ? FURN_MESH[f.id](this.rand) : [];
      _m4.makeRotationY(f.rot).setPosition(f.x, 0, f.z);
      for (const gm of geoms) { gm.applyMatrix4(_m4); S.push(gm); }
    }
  }
}
const GLINT_GEO = new THREE.OctahedronGeometry(0.11, 0);
const GLINT_MAT = new THREE.MeshBasicMaterial({ color: 0xffd36b });

// ---------------------------------------------------------------- furniture meshes (local: back at -z, front at +z)
const B = (w, h, d, c, x, y, z, rx = 0, ry = 0, rz = 0, j = 0.06) => boxAt(w, h, d, c, [x, y, z], [rx, ry, rz], [1, 1, 1], j);
const C = (r, h, c, x, y, z, n = 8) => part(new THREE.CylinderGeometry(r, r, h, n), c, [x, y, z]);
const pick = (R, list) => list[Math.floor(R() * list.length)];
const FURN_MESH = {
  bed: (R) => [B(1.6, 0.3, 2.1, 0x6e4a2c, 0, 0.15, 0), B(1.5, 0.18, 2, 0xe8e2d2, 0, 0.39, 0), B(1.52, 0.1, 1.3, pick(R, [0x5a6e8a, 0x8a4a4a, 0x5a7a5a, 0x7a6a8a]), 0, 0.5, 0.36), B(0.55, 0.12, 0.35, 0xf4f0e6, -0.38, 0.54, -0.75), B(0.55, 0.12, 0.35, 0xf4f0e6, 0.38, 0.54, -0.75), B(1.6, 0.9, 0.08, 0x5e3a22, 0, 0.45, -1.03)],
  wardrobe: () => [B(1.2, 2, 0.6, 0x6a4628, 0, 1, 0), B(0.02, 1.8, 0.02, 0x3a2414, 0, 1, 0.31), B(0.04, 0.2, 0.04, 0xc9a24a, -0.08, 1.05, 0.32), B(0.04, 0.2, 0.04, 0xc9a24a, 0.08, 1.05, 0.32)],
  nightstand: () => [B(0.5, 0.55, 0.45, 0x6e4a2c, 0, 0.275, 0), C(0.06, 0.25, 0x3a3a3a, 0, 0.68, 0), part(new THREE.CylinderGeometry(0.09, 0.16, 0.18, 8), 0xf0e2b8, [0, 0.86, 0])],
  sofa: (R) => { const c = pick(R, [0x5a6a7a, 0x7a4a3a, 0x4a5a4a, 0x8a7a5a]); return [B(2, 0.42, 0.9, c, 0, 0.21, 0), B(2, 0.5, 0.22, c, 0, 0.62, -0.34), B(0.2, 0.62, 0.9, c, -0.9, 0.31, 0), B(0.2, 0.62, 0.9, c, 0.9, 0.31, 0), B(0.8, 0.12, 0.7, 0xd8d0b8, -0.45, 0.48, 0.05, 0, 0, 0.05), B(0.8, 0.12, 0.7, 0xd8d0b8, 0.45, 0.48, 0.05, 0, 0, -0.04)]; },
  armchair: (R) => { const c = pick(R, [0x6a5a4a, 0x5a6a7a, 0x7a3a3a]); return [B(0.9, 0.42, 0.85, c, 0, 0.21, 0), B(0.9, 0.5, 0.2, c, 0, 0.62, -0.32), B(0.16, 0.6, 0.85, c, -0.37, 0.3, 0), B(0.16, 0.6, 0.85, c, 0.37, 0.3, 0)]; },
  tv: () => [B(1.4, 0.5, 0.45, 0x4a3a2a, 0, 0.25, 0), B(1.1, 0.66, 0.06, 0x111111, 0, 0.86, -0.05), B(1.0, 0.56, 0.02, 0x1d2a33, 0, 0.86, -0.01), B(0.2, 0.1, 0.15, 0x222222, 0, 0.54, -0.05)],
  shelf: (R) => { const out = [B(0.05, 1.8, 0.36, 0x6a4628, -0.48, 0.9, 0), B(0.05, 1.8, 0.36, 0x6a4628, 0.48, 0.9, 0), B(1, 1.8, 0.03, 0x5a3a20, 0, 0.9, -0.17)]; for (let k = 0; k < 5; k++) { out.push(B(0.96, 0.04, 0.34, 0x7a5432, 0, 0.05 + k * 0.42, 0)); if (k < 4) for (let j = 0; j < 6; j++) if (R() < 0.75) out.push(B(0.1, 0.24 + R() * 0.08, 0.24, pick(R, [0xb8302a, 0x2f6fb0, 0xd8b030, 0x3f7a3a, 0x6a4a8a, 0xd8d0c0]), -0.38 + j * 0.15, 0.2 + k * 0.42, 0.02)); } return out; },
  counter: () => [B(2.4, 0.86, 0.6, 0xd8d2c2, 0, 0.43, 0), B(2.44, 0.05, 0.64, 0x5a5a5a, 0, 0.885, 0), B(0.6, 0.04, 0.42, 0x8a9aa2, -0.6, 0.9, 0.02), C(0.025, 0.3, 0xaaaaaa, -0.6, 1.05, -0.22), B(0.6, 0.03, 0.5, 0x2a2a2a, 0.6, 0.92, 0), C(0.09, 0.02, 0x3a3a3a, 0.45, 0.94, 0.1), C(0.09, 0.02, 0x3a3a3a, 0.75, 0.94, -0.1), B(2.2, 0.02, 0.02, 0x8a8478, 0, 0.75, 0.3)],
  fridge: (R) => [B(0.75, 1.8, 0.7, pick(R, [0xe8e8e0, 0xd8dcd8, 0xbfc5c8]), 0, 0.9, 0), B(0.73, 0.02, 0.02, 0x8a8a8a, 0, 1.2, 0.36), B(0.04, 0.4, 0.05, 0x8a8a8a, 0.28, 1.45, 0.37), B(0.04, 0.3, 0.05, 0x8a8a8a, 0.28, 0.9, 0.37)],
  cabinet: () => [B(1, 0.9, 0.5, 0x7a5a3a, 0, 0.45, 0), B(1.02, 0.04, 0.52, 0x5a4028, 0, 0.92, 0), B(0.02, 0.8, 0.02, 0x3a2414, 0, 0.45, 0.26), B(0.15, 0.03, 0.04, 0xc9a24a, -0.12, 0.7, 0.27), B(0.15, 0.03, 0.04, 0xc9a24a, 0.12, 0.7, 0.27)],
  table: (R) => { const c = pick(R, [0x8a6040, 0x6e4a2c, 0xa07850]); const out = [B(1.4, 0.06, 0.9, c, 0, 0.74, 0)]; for (const x of [-0.62, 0.62]) for (const z of [-0.38, 0.38]) out.push(B(0.06, 0.72, 0.06, 0x5e3a22, x, 0.36, z)); for (const [x, z, ry] of [[-0.35, 0.62, 0], [0.35, 0.62, 0], [-0.35, -0.62, Math.PI], [0.35, -0.62, Math.PI]]) { out.push(B(0.42, 0.05, 0.42, c, x, 0.45, z)); out.push(B(0.42, 0.45, 0.05, c, x, 0.68, z + (ry ? -0.2 : 0.2))); for (const lx of [-0.17, 0.17]) out.push(B(0.04, 0.45, 0.04, 0x5e3a22, x + lx, 0.22, z)); } return out; },
  coffeetable: () => [B(1, 0.06, 0.6, 0x5e3a22, 0, 0.4, 0), B(0.9, 0.04, 0.5, 0x5e3a22, 0, 0.14, 0), ...[-0.44, 0.44].flatMap((x) => [-0.24, 0.24].map((z) => B(0.05, 0.4, 0.05, 0x4a2c18, x, 0.2, z)))],
  rug: (R) => [B(2, 0.012, 1.4, pick(R, [0x8a3a2a, 0x3a5a6a, 0x6a5a3a, 0x5a3a5a]), 0, 0.012, 0, 0, 0, 0, 0.04), B(1.6, 0.014, 1.0, pick(R, [0xd8c8a0, 0xb8a080]), 0, 0.014, 0, 0, 0, 0, 0.04)],
  tub: () => [B(1.7, 0.55, 0.75, 0xf0f0ea, 0, 0.275, 0), B(1.5, 0.06, 0.55, 0xb8c8d0, 0, 0.53, 0)],
  toilet: () => [B(0.4, 0.4, 0.5, 0xf0f0ea, 0, 0.2, 0.05), B(0.42, 0.06, 0.52, 0xe0e0da, 0, 0.43, 0.05), B(0.42, 0.4, 0.16, 0xf0f0ea, 0, 0.6, -0.25)],
  desk: () => [B(1.4, 0.05, 0.7, 0x7a6a5a, 0, 0.74, 0), B(0.05, 0.72, 0.66, 0x5a5048, -0.66, 0.36, 0), B(0.4, 0.72, 0.66, 0x6a5a4a, 0.48, 0.36, 0), B(0.5, 0.34, 0.04, 0x1a1a1a, -0.1, 0.96, -0.2), B(0.46, 0.04, 0.46, 0x2a2a2a, -0.2, 0.46, 0.55), B(0.46, 0.5, 0.05, 0x2a2a2a, -0.2, 0.72, 0.78)],
  locker: (R) => { const c = pick(R, [0x6a7a6a, 0x5a6a7a, 0x8a8a84]); return [B(0.9, 1.9, 0.5, c, 0, 0.95, 0), B(0.02, 1.8, 0.02, 0x2a2a2a, 0, 0.95, 0.26), ...[-0.22, 0.22].flatMap((x) => [1.65, 1.55, 1.45].map((y) => B(0.25, 0.03, 0.02, 0x2a2a2a, x, y, 0.26)))]; },
  rack: (R) => { const out = []; for (const x of [-1.25, 1.25]) for (const z of [-0.4, 0.4]) out.push(B(0.08, 2.4, 0.08, 0xd8702a, x, 1.2, z)); for (let k = 0; k < 3; k++) { out.push(B(2.6, 0.06, 0.9, 0x5a5f63, 0, 0.15 + k * 0.85, 0)); for (let j = 0; j < 4; j++) if (R() < 0.8) { const s = 0.4 + R() * 0.25; out.push(B(s, s * 0.8, 0.6, pick(R, [0xa87b45, 0x9a7040, 0xb89060, 0x6a7a8a]), -0.95 + j * 0.63, 0.18 + k * 0.85 + s * 0.4, 0)); } } return out; },
  crates: (R) => { const out = [B(1.1, 0.12, 1.1, 0x8a6a40, 0, 0.06, 0)]; out.push(B(1, 0.6, 1, 0xa87b45, 0, 0.42, 0, 0, R() * 0.3)); out.push(B(0.6, 0.4, 0.6, 0x9a7040, 0.1, 0.92, -0.05, 0, R() * 0.6)); return out; },
  pallet: (R) => [B(1.2, 0.14, 1, 0x8a6a40, 0, 0.07, 0), B(1.1, 0.6, 0.9, pick(R, [0xa87b45, 0x5a7a9a, 0xb8b0a0]), 0, 0.44, 0), B(1.12, 0.02, 0.92, 0xdcdcd0, 0, 0.75, 0)],
  shopshelf: (R) => { const out = [B(2, 1.6, 0.06, 0xd8d8d0, 0, 0.8, -0.27), B(0.05, 1.6, 0.6, 0xc8c8c0, -0.98, 0.8, 0), B(0.05, 1.6, 0.6, 0xc8c8c0, 0.98, 0.8, 0)]; for (let k = 0; k < 4; k++) { out.push(B(1.96, 0.04, 0.56, 0xe0e0d8, 0, 0.1 + k * 0.45, 0)); for (let j = 0; j < 7; j++) if (R() < 0.7) out.push(B(0.18, 0.2 + R() * 0.1, 0.3, pick(R, [0xd8302a, 0x2f8fd0, 0xe8c030, 0x3faa4a, 0xf0f0e8, 0xe87a2a]), -0.8 + j * 0.27, 0.24 + k * 0.45, 0.05)); } return out; },
  till: () => [B(2, 1, 0.7, 0x6a6e70, 0, 0.5, 0), B(2.04, 0.05, 0.74, 0x3a3a3a, 0, 1.02, 0), B(0.4, 0.24, 0.35, 0x2a2a2a, 0.4, 1.16, -0.05), B(0.3, 0.18, 0.04, 0x1d2a33, 0.4, 1.32, -0.16, -0.3)],
  hay: (R) => [B(1.4, 0.45, 0.9, 0xc8a85a, 0, 0.225, 0, 0, R() * 0.2), B(1.4, 0.45, 0.9, 0xd0b060, 0.05, 0.675, 0, 0, R() * 0.3 - 0.15)],
  pump: () => [B(0.9, 0.2, 0.6, 0x8a8a84, 0, 0.1, 0), B(0.7, 1.5, 0.45, 0xe8e4dc, 0, 0.95, 0), B(0.6, 0.4, 0.05, 0x1d2a33, 0, 1.3, 0.24), B(0.72, 0.18, 0.47, 0xb8302a, 0, 1.62, 0), C(0.03, 0.7, 0x2a2a2a, 0.4, 0.8, 0.1)],
};

// ---------------------------------------------------------------- placing the sites
// each site goes to the first spot near its anchor (in a growing spiral, turned 0..3 quarter turns) where every
// building stands on flat, dry ground, clear of roads, the race course, landmarks, cabins and other sites
export function planSites(ground, track, { avoid = [], houses = [], shoreZ, courseClear } = {}) {
  const sites = [], blds = [];
  let id = 0;
  for (const SD of SITES) {
    if (SD.fixed) { // a planned quarter: each part where it is drawn, or left out where the ground will not take it
      const put = [];
      for (const [tid, dx, dz, rq] of SD.parts) {
        const x = SD.at.x + dx, z = SD.at.z + dz, rot = (rq % 4) * (Math.PI / 2);
        const f = fits(ground, track, TEMPLATES[tid], x, z, rot, { avoid, houses, shoreZ, courseClear, shore: SD.shore || 50, others: blds.concat(put) });
        if (f) put.push({ tid, x, z, rot, ...f });
      }
      const done = { ...SD, x: SD.at.x, z: SD.at.z, rot: 0, land: { x: SD.at.x + SD.land[0], z: SD.at.z + SD.land[1] }, blds: [], left: SD.parts.length - put.length };
      for (const p of put) { const b = new Building(p.tid, id++, p.x, p.z, p.rot, p.floorY, p.minG, hashSeed(SD.id, p.x, p.z), done); done.blds.push(b); blds.push(b); }
      let R = 0; for (const b of done.blds) R = Math.max(R, Math.hypot(b.cx - done.x, b.cz - done.z) + Math.hypot(b.tpl.w, b.tpl.d) / 2);
      done.r = R + 4; sites.push(done);
      continue;
    }
    let done = null;
    for (let r = 0; r <= 140 && !done; r += 6) {
      const n = Math.max(1, Math.round((2 * Math.PI * r) / 8));
      for (let k = 0; k < n && !done; k++) {
        const a = (k / n) * Math.PI * 2, sx = SD.at.x + Math.cos(a) * r, sz = SD.at.z + Math.sin(a) * r;
        for (let q = 0; q < 4 && !done; q++) {
          const c = Math.round(Math.cos((q * Math.PI) / 2)), s = Math.round(Math.sin((q * Math.PI) / 2));
          const put = [];
          let ok = true;
          for (const [tid, dx, dz, rq] of SD.parts) {
            const x = sx + dx * c + dz * s, z = sz - dx * s + dz * c, rot = ((q + rq) % 4) * (Math.PI / 2);
            const f = fits(ground, track, TEMPLATES[tid], x, z, rot, { avoid, houses, shoreZ, courseClear, shore: SD.shore || 50, others: blds.concat(put) });
            if (!f) { ok = false; break; }
            put.push({ tid, x, z, rot, ...f });
          }
          if (!ok) continue;
          const lx = sx + SD.land[0] * c + SD.land[1] * s, lz = sz - SD.land[0] * s + SD.land[1] * c;
          if (!ground.walkable(lx, lz) || ground.depth(lx, lz) > 0) continue;
          done = { ...SD, x: sx, z: sz, rot: q, land: { x: lx, z: lz }, blds: [] };
          for (const p of put) { const b = new Building(p.tid, id++, p.x, p.z, p.rot, p.floorY, p.minG, hashSeed(SD.id, p.x, p.z), done); done.blds.push(b); blds.push(b); }
          let R = 0; for (const b of done.blds) R = Math.max(R, Math.hypot(b.cx - sx, b.cz - sz) + Math.hypot(b.tpl.w, b.tpl.d) / 2);
          done.r = R + 4;
        }
      }
    }
    if (done) sites.push(done);
  }
  return { sites, blds };
}
const hashSeed = (s, x, z) => { let h = 2166136261; for (const ch of `${s}:${Math.round(x)}:${Math.round(z)}`) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
// can template tpl stand at (x, z) turned rot? its floor height and the lowest ground under it, or null
function fits(ground, track, tpl, x, z, rot, { avoid, houses, shoreZ, courseClear, shore, others }) {
  const c = Math.round(Math.cos(rot)), s = Math.round(Math.sin(rot)), hw = (Math.abs(c) * tpl.w + Math.abs(s) * tpl.d) / 2, hd = (Math.abs(s) * tpl.w + Math.abs(c) * tpl.d) / 2;
  for (const [ax, az, r] of avoid) if (Math.hypot(x - ax, z - az) < r + Math.max(hw, hd)) return null;
  for (const h of houses) if (Math.abs(h.cx - x) < hw + 12 && Math.abs(h.cz - z) < hd + 12) return null;
  for (const o of others) { const ow = (Math.abs(Math.round(Math.cos(o.rot))) * TEMPLATES[o.tid || o.tplId].w + Math.abs(Math.round(Math.sin(o.rot))) * TEMPLATES[o.tid || o.tplId].d) / 2, od = (Math.abs(Math.round(Math.sin(o.rot))) * TEMPLATES[o.tid || o.tplId].w + Math.abs(Math.round(Math.cos(o.rot))) * TEMPLATES[o.tid || o.tplId].d) / 2; const ox = o.x ?? o.cx, oz = o.z ?? o.cz; if (Math.abs(ox - x) < hw + ow + 0.6 && Math.abs(oz - z) < hd + od + 0.6) return null; }
  let lo = 1e9, hi = -1e9;
  const m = 2.5;
  for (let px = x - hw - m; px <= x + hw + m + 0.01; px += 1.5) for (let pz = z - hd - m; pz <= z + hd + m + 0.01; pz += 1.5) {
    if (!ground.inside(px, pz, 25) || ground.depth(px, pz) > 0) return null;
    if (shoreZ && pz > shoreZ(px) - shore) return null;
    if (courseClear && courseClear(px, pz)) return null;
    const n = track.nearest(px, pz); if (n && n.d < 12) return null;
    if (Math.abs(px - x) <= hw + 0.3 && Math.abs(pz - z) <= hd + 0.3) { const y = ground.terrain ? ground.terrain(px, pz) : ground.height(px, pz); lo = Math.min(lo, y); hi = Math.max(hi, y); }
  }
  if (hi - lo > (tpl.container ? 0.9 : tpl.solid ? 2.0 : 1.6)) return null; // a closed city block stands on its foundation down to the lowest ground
  return { floorY: hi + (tpl.container ? 0.08 : 0.15), minG: lo };
}
