// The island's zones: where the jungle, the town, the farmland, the pine woods, the coast, the ash fields and the dry
// plains are. One table decides, per zone, the ground's colours, which trees grow and how thickly, the ground cover,
// the tint of the leaves, the dust a bullet throws up and how weathered the walls are. Borders are soft and ragged (a
// little noise on the distance), so one zone grows into the next. Visual only: nothing here moves a road, a site or a
// cabin; trees follow the zones, so where a trunk stands changes with them.
import { fbm, smoothstep, clamp } from './util.js';
import { shoreZ, VOLCANO } from './track.js';

// regions: soft ellipses [centre x, centre z, radius x, radius z]; a zone's weight is 1 inside and falls to 0 at the
// rim (with noise); `band` is the coast, measured from the shore line; `ring` the ash round the volcano
export const ZONES = {
  wild: { name: 'Wild forest', base: 0.32 },
  jungle: { name: 'Jungle', regions: [[-245, 60, 125, 115], [480, 560, 115, 105], [135, 420, 150, 72]] },
  city: { name: 'Downtown', regions: [[330, -95, 178, 122]] },
  farm: { name: 'Farmland', regions: [[-255, -150, 125, 98], [-232, 378, 105, 92]] },
  pine: { name: 'Pine woods', regions: [[-40, 60, 140, 112], [240, 272, 78, 74]] },
  dry: { name: 'Dry plains', regions: [[40, 252, 150, 78], [485, 130, 130, 105]] },
  ash: { name: 'Ash fields', ring: [VOLCANO.x, VOLCANO.z, VOLCANO.r + 52] },
  coast: { name: 'Coast', band: [125, 70] }, // from 125 m inland of the shore line, full from 70 m
};
export const ZONE_IDS = Object.keys(ZONES);
const NZ = ZONE_IDS.length;

// what grows where: [tree, weight] lists (names from trees.js), how many of the trees offered a spot are kept there,
// the ground cover's amounts (grass, fern, bush, flower, rock) and the leaves' tint (multiplies the tree's colours)
export const GROWTH = {
  wild: { trees: null, keep: 0.85, cover: [1, 1, 1, 1, 1], tint: [1, 1, 1] },
  jungle: { trees: [['kapok', 3], ['kapok2', 2], ['fig', 2.5], ['banana', 3], ['treefern', 3], ['palm', 1.5], ['round2', 1]], keep: 1, cover: [1, 1.6, 1.3, 0.6, 0.8], tint: [0.86, 1.0, 0.82] },
  city: { trees: [['plane', 4], ['dead', 1], ['round', 1]], keep: 0.06, cover: [0.35, 0.1, 0.35, 0.15, 0.4], tint: [0.95, 0.97, 0.88] },
  farm: { trees: [['birch', 3], ['round', 3], ['round2', 2], ['plane', 1]], keep: 0.22, cover: [0.8, 0.2, 0.8, 1.6, 0.5], tint: [1.02, 1.02, 0.92] },
  pine: { trees: [['pine', 5], ['spruce', 5], ['birch', 0.6], ['dead', 0.4]], keep: 1, cover: [0.7, 1.0, 0.8, 0.3, 1.1], tint: [0.9, 0.96, 0.92] },
  dry: { trees: [['acacia', 6], ['dead', 1], ['round', 1]], keep: 0.32, cover: [1.4, 0.15, 0.7, 0.4, 1.3], tint: [1.12, 1.0, 0.72] },
  ash: { trees: [['burnt', 6], ['dead', 3], ['pine', 0.3]], keep: 0.5, cover: [0.15, 0.05, 0.2, 0, 2.2], tint: [0.55, 0.52, 0.5] },
  coast: { trees: [['palm', 5], ['palm2', 4], ['banana', 2], ['round', 1]], keep: 0.9, cover: [0.8, 0.5, 0.9, 0.6, 1], tint: [1.03, 1.02, 0.9] },
};

// what the ground, walls and dust look like: wall weathering (moss, dirt), the dust of a bullet in the ground
export const LOOK = {
  wild: { moss: 0.25, dirt: 0.45, dust: 0xc4b08a },
  jungle: { moss: 0.9, dirt: 0.5, dust: 0x7a6440 },
  city: { moss: 0.12, dirt: 0.8, dust: 0xb0aaa0 },
  farm: { moss: 0.3, dirt: 0.6, dust: 0xa88a5c },
  pine: { moss: 0.55, dirt: 0.45, dust: 0x8a7650 },
  dry: { moss: 0.02, dirt: 0.7, dust: 0xd6c28a },
  ash: { moss: 0, dirt: 1, dust: 0x55504c },
  coast: { moss: 0.15, dirt: 0.35, dust: 0xe2cd96 },
};

// ---------------------------------------------------------------- weights
// the zones in ZONE_IDS order, as arrays (the grid asks 19,000 times, and a lookup by name was most of its time)
const ZL = ZONE_IDS.map((id) => ZONES[id]), WILD = ZONE_IDS.indexOf('wild');
// the border noise is at most 0.28, so a region or ring whose distance is over FAR (1.3) adds nothing (its weight
// is 0 from 1.02): it is skipped before the square root, with the same result
const FAR2 = 1.3 * 1.3;
// the weights at a point into out (a Float64Array in ZONE_IDS order)
function rawWeights(x, z, out) {
  const n = fbm(x * 0.013 + 11.7, z * 0.013 - 5.3, 3) * 0.22 + fbm(x * 0.05, z * 0.05, 2) * 0.06; // ragged borders
  for (let q = 0; q < NZ; q++) {
    const Z = ZL[q];
    let w = 0;
    if (Z.base != null) w = Z.base;
    if (Z.regions) for (let k = 0; k < Z.regions.length; k++) {
      const R = Z.regions[k], a = (x - R[0]) / R[2], b = (z - R[1]) / R[3];
      if (a * a + b * b >= FAR2) continue;
      const d = Math.hypot(a, b) + n;
      w = Math.max(w, 1 - smoothstep(0.72, 1.02, d));
    }
    if (Z.ring) {
      const [cx, cz, r] = Z.ring, a = (x - cx) / r, b = (z - cz) / r;
      if (a * a + b * b < FAR2) { const d = Math.hypot(x - cx, z - cz) / r + n; w = Math.max(w, 1 - smoothstep(0.7, 1.0, d)); }
    }
    if (Z.band) { const [a, b] = Z.band, s = shoreZ(x); w = Math.max(w, smoothstep(s - a, s - b, z + n * 60)); }
    out[q] = w;
  }
  // a strong zone pushes the wild forest out instead of mixing with it
  let top = 0; for (let q = 0; q < NZ; q++) if (q !== WILD) top = Math.max(top, out[q]);
  out[WILD] *= 1 - top; let sum = 0; for (let q = 0; q < NZ; q++) sum += out[q];
  for (let q = 0; q < NZ; q++) out[q] /= sum || 1;
  return out;
}

// a grid of weights (8 m), built once, read bilinearly: the terrain and the trees ask tens of thousands of times.
// One array with the zones side by side per cell, read into one reused vector (ZI: a zone's place in it); the last
// point is remembered, because the terrain asks twice for each face (its colour, then its dampness)
const CELL = 8, GX0 = -400, GZ0 = -280, GW = 136, GH = 140;
export const ZI = Object.fromEntries(ZONE_IDS.map((id, q) => [id, q]));
let GRID = null;
function grid() {
  if (GRID) return GRID;
  const G = new Float32Array(GW * GH * NZ), w = new Float64Array(NZ);
  for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
    rawWeights(GX0 + i * CELL, GZ0 + j * CELL, w);
    G.set(w, (j * GW + i) * NZ);
  }
  return (GRID = G);
}
const VEC = new Float64Array(NZ); let LX = NaN, LZ = NaN;
// the weights at a point, in ZONE_IDS order (the same vector every call: read it before the next)
export function zoneVec(x, z) {
  if (x === LX && z === LZ) return VEC;
  const G = grid(), fx = clamp((x - GX0) / CELL, 0, GW - 1.001), fz = clamp((z - GZ0) / CELL, 0, GH - 1.001);
  const i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = (j * GW + i) * NZ, k1 = k + NZ, k2 = k + GW * NZ, k3 = k2 + NZ;
  for (let q = 0; q < NZ; q++) VEC[q] = (G[k + q] * (1 - u) + G[k1 + q] * u) * (1 - v) + (G[k2 + q] * (1 - u) + G[k3 + q] * u) * v;
  LX = x; LZ = z; return VEC;
}
export function zoneWeights(x, z, out = {}) {
  const V = zoneVec(x, z);
  for (let q = 0; q < NZ; q++) out[ZONE_IDS[q]] = V[q];
  return out;
}
export function zoneAt(x, z) {
  const V = zoneVec(x, z); let best = 0, bw = -1;
  for (let q = 0; q < NZ; q++) if (V[q] > bw) { bw = V[q]; best = q; }
  return ZONE_IDS[best];
}
// one zone picked by its weight (r in 0..1): a tree or a plant at a border belongs to either side
export function zonePick(x, z, r) {
  const V = zoneVec(x, z); let acc = 0;
  for (let q = 0; q < NZ; q++) { acc += V[q]; if (r <= acc) return ZONE_IDS[q]; }
  return 'wild';
}

// The road (island/world.js buildRoad): asphalt where the land is open, a dirt track in the woods and the farms.
// half: half its width in metres (the terrain's road colour reaches 3.4 m), lift: above the ground against the
// 4 m terrain faces; rough: its roughness on Medium and High (asphalt has a little sheen and holds puddles, env/pbr.js)
export const ROAD = {
  asphalt: { half: 3.3, shoulder: 1.1, lift: 0.07, dash: 0.14, edge: 2.85, rough: 0.74,
    base: 0x4f5054, worn: 0x5c5d5f, patch: 0x434448, crack: 0x333437, gravel: 0x8d8270, line: 0xd6d0b8 },
  dirt: { half: 3.2, rut0: 0.55, rut1: 1.45, lift: 0.06, rough: 0.86,
    side: 0x9b8460, rut: 0x7a6142, grass: 0x6b8a3c, grass2: 0x5f7e36 },
};
const DIRT = ['jungle', 'pine', 'farm'].map((id) => ZI[id]);
export function roadKind(x, z) {
  const V = zoneVec(x, z); let d = 0;
  for (const q of DIRT) d += V[q];
  return d > 0.5 ? 'dirt' : 'asphalt';
}

// ---------------------------------------------------------------- ground
// farmland: fields about 38 x 26 m, turned 0.35 rad, each sown with one crop or left as soil or fallow
export const FIELD = { w: 38, d: 26, turn: 0.35 };
export function fieldCell(x, z) {
  const c = Math.cos(FIELD.turn), s = Math.sin(FIELD.turn), u = x * c - z * s, v = x * s + z * c;
  const fu = Math.floor(u / FIELD.w), fv = Math.floor(v / FIELD.d);
  return { u, v, fu, fv, eu: Math.min(u - fu * FIELD.w, (fu + 1) * FIELD.w - u), ev: Math.min(v - fv * FIELD.d, (fv + 1) * FIELD.d - v) };
}
export function fieldKind(x, z) {
  const { fu, fv } = fieldCell(x, z), k = Math.abs(Math.sin(fu * 12.9898 + fv * 78.233) * 43758.5453) % 1;
  return k < 0.3 ? 'crop' : k < 0.55 ? 'grain' : k < 0.78 ? 'soil' : 'fallow';
}
function field(x, z, g) {
  const kind = fieldKind(x, z), k = g > 0; // one colour per field: the ground is drawn in 4 m faces, too coarse for rows
  if (kind === 'crop') return k ? 0x7f9c42 : 0x77943e; // the crop plants themselves stand on it (env/props.js)
  if (kind === 'grain') return k ? 0xc2a858 : 0xb89e50;
  if (kind === 'soil') return k ? 0x7a5a3a : 0x70533a;
  return k ? 0x8f9a4e : 0x86914a; // fallow, gone to grass
}
// the ground colour of one zone at a point (g: small-scale noise -1..1, wild: the old untended-ground colour)
export function zoneGround(id, x, z, g, wild) {
  switch (id) {
    case 'jungle': { const m = fbm(x * 0.04 - 3, z * 0.04 + 9, 2); return m > 0.32 ? 0x5a4a2e : m < -0.3 ? 0x2f6a26 : g > 0 ? 0x3f7a2e : 0x36702a; } // mud, deep moss, leaf floor
    case 'pine': { const m = fbm(x * 0.05 + 2, z * 0.05, 2); return m > 0.25 ? 0x6e5a3c : g > 0.1 ? 0x5d6b3a : 0x55643a; } // needles and bare earth
    case 'farm': return field(x, z, g);
    case 'city': { const m = fbm(x * 0.06 + 4, z * 0.06 - 8, 2); return m > 0.35 ? 0x6f8a48 : m < -0.28 ? 0x7d786e : g > 0 ? 0x8e8a80 : 0x86827a; } // broken paving, weeds through it
    case 'dry': { const m = fbm(x * 0.03, z * 0.03 + 5, 2); return m > 0.3 ? 0x9a8456 : g > 0 ? 0xb9ab68 : 0xa99b5c; } // dry grass and bare dirt
    case 'ash': { const m = fbm(x * 0.07, z * 0.07, 2); return m > 0.3 ? 0x2f2c2a : g > 0 ? 0x4a4542 : 0x3e3a38; } // ash, cinders
    case 'coast': return g > 0.2 ? 0x94b05e : 0x88a656; // salt-bleached grass
    default: return wild;
  }
}
// the blended ground colour: each zone's colour by its weight, so borders fade
// (each zone's colour by its share of the zones over 2%; no arrays, the terrain asks for every face)
export function groundColor(x, z, g, wild) {
  const V = zoneVec(x, z); let s = 0, n = 0, one = 0;
  for (let q = 0; q < NZ; q++) if (V[q] > 0.02) { s += V[q]; n++; one = q; }
  if (n === 1) return zoneGround(ZONE_IDS[one], x, z, g, wild);
  let r = 0, gg = 0, b = 0;
  for (let q = 0; q < NZ; q++) if (V[q] > 0.02) {
    const w = V[q] / s, hex = zoneGround(ZONE_IDS[q], x, z, g, wild);
    r += ((hex >> 16) & 255) * w; gg += ((hex >> 8) & 255) * w; b += (hex & 255) * w;
  }
  return (Math.round(r) << 16) | (Math.round(gg) << 8) | Math.round(b);
}

// the debug map's colour of a zone (tools and tests)
export const ZONE_COLOR = { wild: [70, 140, 60], jungle: [20, 90, 30], city: [150, 150, 160], farm: [210, 190, 80], pine: [40, 110, 90], dry: [200, 160, 90], ash: [60, 50, 50], coast: [240, 220, 160] };
export function zoneColorDebug(x, z) { const V = zoneVec(x, z), c = [0, 0, 0]; ZONE_IDS.forEach((id, k) => { for (let q = 0; q < 3; q++) c[q] += ZONE_COLOR[id][q] * V[k]; }); return c; }
