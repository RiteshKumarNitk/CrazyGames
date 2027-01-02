// Weathering and trims for the site buildings (buildings.js) and the cabins (houses.js): all geometry and vertex
// colours, made once while loading, so on every Graphics level they cost only their triangles.
// - Weathering: an outside wall darkens toward its foot (dirt splashed up by rain) and moss climbs it, as much as the
//   zone it stands in says (island/zones.js LOOK: a jungle cabin is green to the knee, a city block only grimy).
//   The wall is cut into bands of height so the dirt is a band at the foot, not a gradient over the whole wall.
// - Rain streaks under the window sills, gutters and a downpipe on pitched roofs, rows of tiles on them, air
//   conditioners on the flats, curtains in the glazed windows of homes, and a tag of graffiti on the bigger walls.
// Each building draws these from its own second random stream (trimRand), never from the one that places its
// furniture and loot, so the supplies are where they always were.
import * as THREE from 'three';
import { part, boxAt, rng } from './island/util.js';
import { zoneWeights, LOOK } from './island/zones.js';

// dirtH, mossH: how high the dirt and the moss reach (m); dirt, moss: their strength at full LOOK; band: wall bands (m)
export const WEATHER = { dirtH: 1.3, dirt: 0.36, mossH: 0.85, moss: 0.55, mossC: 0x56702e, band: 0.65, streak: 0.74 };
export const CURTAINS = [0x8a3a3a, 0x3a5a8a, 0xb0a070, 0x5a7a4a, 0x7a5a8a];
export const TAGS = [0xc8342a, 0x2e6fc0, 0x222222, 0xe0c02a, 0x3aa04a, 0xd86aa8];
export const trimRand = (seed) => rng(seed * 7 + 13);

const _c = new THREE.Color(), _moss = new THREE.Color(WEATHER.mossC), _w = {};
// how dirty and mossy walls get at x, z: the zones' LOOK mixed by their weights there
export function lookAt(x, z) {
  zoneWeights(x, z, _w); let moss = 0, dirt = 0;
  for (const id in _w) { const L = LOOK[id]; if (L) { moss += _w[id] * L.moss; dirt += _w[id] * L.dirt; } }
  return { moss, dirt };
}
// a box cut into bands of height, for a wall that is weathered
export const bandedBox = (w, h, d) => new THREE.BoxGeometry(w, h, d, 1, Math.max(1, Math.ceil(h / WEATHER.band)), 1);
// darken a piece toward the floor line and let moss climb it (y: metres above the floor, in the piece's own frame)
export function weather(g, look) {
  const p = g.attributes.position, c = g.attributes.color;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i), kd = Math.min(1, Math.max(0, 1 - y / WEATHER.dirtH)), km = Math.min(1, Math.max(0, 1 - y / WEATHER.mossH));
    _c.setRGB(c.getX(i), c.getY(i), c.getZ(i)).multiplyScalar(1 - look.dirt * WEATHER.dirt * kd).lerp(_moss, look.moss * WEATHER.moss * km * km);
    c.setXYZ(i, _c.r, _c.g, _c.b);
  }
  c.needsUpdate = true;
  return g;
}
const shade = (hex, k) => _c.set(hex).multiplyScalar(k).getHex();

// rows of tiles across a pitched roof's two slabs (w: the slab's length along the ridge; half: the horizontal run from
// the ridge to the eave; ang: the pitch; y0: the wall top)
export function tileRows(list, w, half, ang, y0, hex) {
  const slab = half / Math.cos(ang), rise = half * Math.tan(ang), cy = y0 + rise / 2 + 0.08, c = shade(hex, 0.78);
  for (const side of [-1, 1]) {
    const a = side * ang, cz = (side * half) / 2;
    for (let s = -slab / 2 + 0.3; s < slab / 2 - 0.05; s += 0.44) {
      const y = 0.09 * Math.cos(a) - s * Math.sin(a), z = 0.09 * Math.sin(a) + s * Math.cos(a);
      list.push(boxAt(w + 0.02, 0.035, 0.07, c, [0, cy + y, cz + z], [a, 0, 0]));
    }
  }
}
// a gutter under each eave and one downpipe per side, near the +x corner (d: the wall line's distance from the
// middle; t: the wall's thickness)
export function gutters(list, w, half, y0, d, t, px) {
  for (const side of [-1, 1]) {
    list.push(boxAt(w, 0.12, 0.16, 0x5a5f63, [0, y0 + 0.02, side * (half + 0.03)]));
    const z = side * (d + t / 2 + 0.08);
    list.push(part(new THREE.CylinderGeometry(0.055, 0.055, y0 - 0.2, 6), 0x5a5f63, [px, (y0 - 0.2) / 2 + 0.2, z]));
    list.push(boxAt(0.12, 0.1, Math.abs(side * (half + 0.03) - z) + 0.1, 0x5a5f63, [px, y0 - 0.02, (side * (half + 0.03) + z) / 2]));
    list.push(boxAt(0.12, 0.08, 0.3, 0x5a5f63, [px, 0.22, z + side * 0.12]));
  }
}
// two dark streaks down the wall under a window's sill (c: along the wall; fixed: the wall's line; out: +1 or -1,
// the outside; horiz: the wall runs along x)
export function streaks(list, horiz, c, fixed, out, w, sill, t, hex) {
  const col = shade(hex, WEATHER.streak), f = fixed + out * (t / 2 + 0.006);
  for (const u of [-0.3, 0.28]) {
    const len = 0.5 + Math.abs(u) * 0.6, y = sill - 0.06 - len / 2, a = c + u * w;
    list.push(boxAt(...(horiz ? [0.06, len, 0.01] : [0.01, len, 0.06]), col, horiz ? [a, y, f] : [f, y, a]));
  }
}
// a curtain drawn half across the inside of a glazed window
export function curtain(list, horiz, c, fixed, out, w, y0, y1, t, rnd) {
  const col = CURTAINS[Math.floor(rnd() * CURTAINS.length)], side = rnd() < 0.5 ? -1 : 1, len = w * (0.28 + rnd() * 0.18);
  const a = c + side * (w / 2 - len / 2 - 0.02), f = fixed - out * (t / 2 + 0.05), h = (y1 - y0) * 0.96, y = (y0 + y1) / 2;
  list.push(boxAt(...(horiz ? [len, h, 0.03] : [0.03, h, len]), col, horiz ? [a, y, f] : [f, y, a], [0, 0, 0], [1, 1, 1], 0.12));
}
// a tag of graffiti: a few strokes of spray paint in one colour, on the outside of a wall at (a along it, fixed)
export function graffiti(list, horiz, a, fixed, out, t, rnd) {
  const col = TAGS[Math.floor(rnd() * TAGS.length)], f = fixed + out * (t / 2 + 0.008), n = 4 + Math.floor(rnd() * 3);
  for (let k = 0; k < n; k++) {
    const u = a + (k - n / 2) * 0.32 + (rnd() - 0.5) * 0.12, y = 1.05 + (rnd() - 0.5) * 0.5, len = 0.35 + rnd() * 0.55, r = (rnd() - 0.5) * 2.2;
    list.push(boxAt(...(horiz ? [0.07, len, 0.01] : [0.01, len, 0.07]), col, horiz ? [u, y, f] : [f, y, u], horiz ? [0, 0, r] : [r, 0, 0]));
  }
}
// an air conditioner hung on an outside wall (horiz walls only), its grille facing out
export function acUnit(list, x, y, fixed, out, t) {
  const z = fixed + out * (t / 2 + 0.27);
  list.push(boxAt(0.9, 0.62, 0.5, 0xc9c9c0, [x, y, z], [0, 0, 0], [1, 1, 1], 0.05));
  list.push(part(new THREE.CylinderGeometry(0.22, 0.22, 0.02, 10), 0x45484c, [x + 0.12, y, z + out * 0.26], [Math.PI / 2, 0, 0]));
  list.push(boxAt(0.04, 0.55, 0.04, 0x5a5f63, [x - 0.36, y - 0.55, z - out * 0.1]));
}
