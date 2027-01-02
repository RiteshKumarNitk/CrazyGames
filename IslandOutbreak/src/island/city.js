// Downtown: the city zone's street grid round Old Flats (zones.js 'city'). Data and small helpers only (no meshes):
// world.js lays the streets and pavements on the ground (buildStreets), buildings.js puts the blocks up as one site
// (SITES 'downtown', parts from CITY.blocks), props.js dresses the streets (lamps, wrecks, a bus stop, a checkpoint),
// and houses.js keeps trees off the streets (onStreet).
// The blocks are closed from outside (tall 'block*' templates in buildings.js, solid to bodies and bullets); the three
// shops are the ordinary walk-in shop, with its shelves to search. Zombies come down the streets and the alleys.

// streets: centre lines along x or along z. The first two (along x) run through every crossing; the others stop at
// them. half: the asphalt's half width; walk: the pavement beside it; front: where the building fronts stand
export const CITY = {
  at: { x: 330, z: -110 },
  streets: [
    { a: [215, -60], b: [468, -60] }, { a: [215, -160], b: [468, -160] },
    { a: [280, -205], b: [280, -16] }, { a: [360, -205], b: [360, -16] }, { a: [440, -205], b: [440, -16] },
  ],
  half: 3.5, walk: 2.6, front: 6.7,
  through: 2, // how many of the streets (from the first) run through the crossings
};

// the blocks: [template, x, z, facing] in world metres; facing is the street the front looks onto: 0 +z, 1 +x,
// 2 -z, 3 -x (a building's front is its local +z: buildings.js). A block's depth is 12 m (14 for 'block30').
const F = CITY.front, D = 6; // a 12 m deep block stands with its middle 6 m behind the front line
export const CITY_BLOCKS = [
  // the north row, fronts on the street at z -60, looking south
  ['block22', 298, -60 + F + D, 2], ['block12', 316, -60 + F + D, 2], ['block22', 340, -60 + F + D, 2],
  ['block30', 382, -60 + F + 7, 2], ['block16', 410, -60 + F + D, 2], ['block12', 427, -60 + F + D, 2],
  ['block22', 262, -60 + F + D, 2], ['block12', 453, -60 + F + D, 2],
  // the south row, fronts on the street at z -160, looking north
  ['shop', 296, -160 - F - 3.5, 0], ['block22', 318, -160 - F - D, 0], ['block12', 341, -160 - F - D, 0],
  ['block22', 378, -160 - F - D, 0], ['block16', 400, -160 - F - D, 0], ['block12', 420, -160 - F - D, 0],
  // round Old Flats (the middle block): fronts on the streets north and south, and one on the west street
  ['block22', 298, -60 - F - D, 0], ['block22', 335, -60 - F - D, 0],
  ['shop', 300, -160 + F + 3.5, 2], ['block16', 332, -160 + F + D, 2],
  ['block16', 280 + F + D, -110, 3],
  // the east block: a ring of fronts with a yard inside
  ['block22', 378, -60 - F - D, 0], ['block22', 404, -60 - F - D, 0], ['block12', 425, -60 - F - D, 0],
  ['block30', 385, -160 + F + 7, 2], ['block16', 420, -160 + F + D, 2],
  ['block16', 360 + F + D, -110, 3], ['block22', 440 - F - D, -110, 1],
  // the west block: fronts on the street at x 280, one on each avenue
  ['block22', 280 - F - D, -90, 1], ['block16', 280 - F - D, -130, 1],
  ['block12', 240, -60 - F - D, 0], ['shop', 250, -160 + F + 3.5, 2],
];

// the asphalt and pavement bands: is (x, z) within `m` metres of a street's asphalt (m = walk: of its pavement too)?
const SEG = CITY.streets.map((s) => {
  const alongX = s.a[1] === s.b[1];
  return alongX ? { alongX, c: s.a[1], u0: Math.min(s.a[0], s.b[0]), u1: Math.max(s.a[0], s.b[0]) }
    : { alongX, c: s.a[0], u0: Math.min(s.a[1], s.b[1]), u1: Math.max(s.a[1], s.b[1]) };
});
export const streetSegments = () => SEG;
// the box round every street's asphalt (onStreet answers no at once outside it, grown by m)
const SEG_BOX = SEG.reduce((B, s) => {
  const [x0, x1, z0, z1] = s.alongX ? [s.u0, s.u1, s.c - CITY.half, s.c + CITY.half] : [s.c - CITY.half, s.c + CITY.half, s.u0, s.u1];
  return { x0: Math.min(B.x0, x0), x1: Math.max(B.x1, x1), z0: Math.min(B.z0, z0), z1: Math.max(B.z1, z1) };
}, { x0: Infinity, x1: -Infinity, z0: Infinity, z1: -Infinity });
export function onStreet(x, z, m = CITY.walk) {
  const e = m + 1e-6; // (a hair of slack: the box is summed in another order than the bands below)
  if (x < SEG_BOX.x0 - e || x > SEG_BOX.x1 + e || z < SEG_BOX.z0 - e || z > SEG_BOX.z1 + e) return false;
  for (const s of SEG) {
    const u = s.alongX ? x : z, v = s.alongX ? z : x;
    if (u > s.u0 - m && u < s.u1 + m && Math.abs(v - s.c) < CITY.half + m) return true;
  }
  return false;
}
// the street (index into CITY.streets) whose asphalt holds (x, z), or -1
export function streetAt(x, z) {
  for (let i = 0; i < SEG.length; i++) {
    const s = SEG[i], u = s.alongX ? x : z, v = s.alongX ? z : x;
    if (u > s.u0 && u < s.u1 && Math.abs(v - s.c) < CITY.half) return i;
  }
  return -1;
}
