// Zombie navigation: a flow field on a 1 m grid around the place zombies are heading for (the player, or the
// door of the house the player is in). Every walkable cell knows how far it is from that goal, walking round
// trunks, rocks, vehicles, houses and deep water; a zombie that cannot see its goal walks downhill on that
// distance. One field serves every zombie, so the cost does not grow with the horde.
//
// Cells are tested once and kept (the island does not change), in 16 x 16 chunks, only where a field has been.
// The field is rebuilt when the goal moves a couple of metres, at most a few times a second, with Dial's
// algorithm (integer costs 2 straight and 3 diagonal, a close match for 1 and 1.41) in linear time.

import { W as HW, D as HD } from './houses.js';

const CH = 16; // chunk size in cells
const INF = 0xffff;
const DIRS = [[1, 0, 2], [-1, 0, 2], [0, 1, 2], [0, -1, 2], [1, 1, 3], [1, -1, 3], [-1, 1, 3], [-1, -1, 3]];

export class NavField {
  // size: the field's width in cells (metres); bodyR: how much room a zombie needs
  constructor(ground, houses, { size = 144, bodyR = 0.4 } = {}) {
    this.ground = ground; this.houses = houses; this.N = size; this.bodyR = bodyR;
    this.chunks = new Map();
    this.dist = new Uint16Array(size * size).fill(INF);
    this.ox = 0; this.oz = 0; this.gx = NaN; this.gz = NaN; this.ready = false; this.age = 0; this.builds = 0; this.cellsTested = 0;
    this.buckets = [[], [], [], []];
  }
  _chunk(cx, cz) {
    const key = cx * 65536 + cz; let c = this.chunks.get(key);
    if (!c) {
      c = new Uint8Array(CH * CH);
      for (let j = 0; j < CH; j++) for (let i = 0; i < CH; i++) c[j * CH + i] = this.test(cx * CH + i + 0.5, cz * CH + j + 0.5) ? 1 : 2;
      this.chunks.set(key, c); this.cellsTested += CH * CH;
    }
    return c;
  }
  // can a zombie stand in world cell (ix, iz) (the 1 m cell whose corner is there)? cached per chunk
  free(ix, iz) { const cx = Math.floor(ix / CH), cz = Math.floor(iz / CH); return this._chunk(cx, cz)[(iz - cz * CH) * CH + (ix - cx * CH)] === 1; }
  test(x, z) {
    const G = this.ground;
    if (!G.walkable(x, z)) return false;
    if (G.solids && G.solids.blocked(x, z, this.bodyR)) return false;
    if (this.houses) for (const h of this.houses.list) { // the walls of every house (the way in is by its door)
      const [lx, lz] = h.toLocal(x, z); if (Math.abs(lx) < HW / 2 + 0.3 && Math.abs(lz) < HD / 2 + 0.3) return false;
    }
    return true;
  }
  // something solid was put down or taken away around (x, z) (a barricade): forget those chunks and rebuild next time
  invalidate(x, z, r = 3) {
    for (let cz = Math.floor((z - r) / CH); cz <= Math.floor((z + r) / CH); cz++) for (let cx = Math.floor((x - r) / CH); cx <= Math.floor((x + r) / CH); cx++) this.chunks.delete(cx * 65536 + cz);
    this.ready = false;
  }
  // head for (x, z); rebuilds when the goal has moved more than `move` metres (or force)
  setGoal(x, z, force = false, move = 1.5) {
    if (!force && this.ready && Math.hypot(x - this.gx, z - this.gz) < move) return false;
    this.gx = x; this.gz = z; this.build(); return true;
  }
  build() {
    const N = this.N, D = this.dist, M = this.mask || (this.mask = new Uint8Array(N * N)); D.fill(INF);
    const ox = (this.ox = Math.floor(this.gx) - (N >> 1)), oz = (this.oz = Math.floor(this.gz) - (N >> 1));
    // the window's free cells, copied chunk by chunk; the outer ring stays blocked so no step leaves the window
    for (let cz = Math.floor(oz / CH); cz * CH < oz + N; cz++) for (let cx = Math.floor(ox / CH); cx * CH < ox + N; cx++) {
      const c = this._chunk(cx, cz);
      for (let j = 0; j < CH; j++) {
        const wj = cz * CH + j - oz; if (wj < 0 || wj >= N) continue;
        for (let i = 0; i < CH; i++) { const wi = cx * CH + i - ox; if (wi >= 0 && wi < N) M[wj * N + wi] = c[j * CH + i] === 1 && wi > 0 && wj > 0 && wi < N - 1 && wj < N - 1 ? 1 : 0; }
      }
    }
    const B = this.buckets; for (const b of B) b.length = 0;
    // the goal cell, or the nearest free cells round it when the goal stands against a trunk
    const gi = Math.floor(this.gx) - ox, gj = Math.floor(this.gz) - oz;
    for (let r = 0; r <= 3 && !B[0].length; r++) for (let j = gj - r; j <= gj + r; j++) for (let i = gi - r; i <= gi + r; i++) {
      if (Math.max(Math.abs(i - gi), Math.abs(j - gj)) !== r || i < 1 || j < 1 || i >= N - 1 || j >= N - 1) continue;
      if (M[j * N + i]) { D[j * N + i] = 0; B[0].push(j * N + i); }
    }
    // Dial's algorithm: four buckets in a ring (the largest step costs 3); diagonals may not cut a corner
    const O = this.offs || (this.offs = [1, -1, N, -N]);
    let cur = 0, empty = 0;
    while (empty < 4) {
      const list = B[cur & 3];
      if (!list.length) { empty++; cur++; continue; }
      empty = 0;
      const n2 = cur + 2, n3 = cur + 3, b2 = B[n2 & 3], b3 = B[n3 & 3];
      for (let q = 0; q < list.length; q++) {
        const id = list[q]; if (D[id] !== cur) continue; // a stale entry (found shorter since)
        for (let k = 0; k < 4; k++) { const nid = id + O[k]; if (M[nid] && n2 < D[nid]) { D[nid] = n2; b2.push(nid); } }
        const e = M[id + 1], w = M[id - 1], sN = M[id + N], nN = M[id - N];
        if (e && sN && M[id + N + 1] && n3 < D[id + N + 1]) { D[id + N + 1] = n3; b3.push(id + N + 1); }
        if (w && sN && M[id + N - 1] && n3 < D[id + N - 1]) { D[id + N - 1] = n3; b3.push(id + N - 1); }
        if (e && nN && M[id - N + 1] && n3 < D[id - N + 1]) { D[id - N + 1] = n3; b3.push(id - N + 1); }
        if (w && nN && M[id - N - 1] && n3 < D[id - N - 1]) { D[id - N - 1] = n3; b3.push(id - N - 1); }
      }
      list.length = 0; cur++;
    }
    this.ready = true; this.builds++; this.age = 0;
  }
  // steps from (x, z) to the goal (in metres), or -1: outside the field or cut off from the goal
  cost(x, z) {
    const i = Math.floor(x) - this.ox, j = Math.floor(z) - this.oz, N = this.N;
    if (!this.ready || i < 0 || j < 0 || i >= N || j >= N) return -1;
    const d = this.dist[j * N + i]; return d === INF ? -1 : d / 2;
  }
  inside(x, z) { const i = Math.floor(x) - this.ox, j = Math.floor(z) - this.oz; return this.ready && i >= 0 && j >= 0 && i < this.N && j < this.N; }
  // which way to walk from (x, z): a unit vector into out, or null (outside the field, cut off, or at the goal).
  // The direction is the sum of the downhill steps to every neighbour, which turns smoothly round corners.
  dir(x, z, out) {
    const N = this.N, i = Math.floor(x) - this.ox, j = Math.floor(z) - this.oz;
    if (!this.ready || i < 1 || j < 1 || i >= N - 1 || j >= N - 1) return null;
    const D = this.dist; let d0 = D[j * N + i];
    if (d0 === INF) { // standing in a blocked cell (pressed against a trunk): use the best free neighbour's value
      let best = INF; for (const [di, dj] of DIRS) best = Math.min(best, D[(j + dj) * N + i + di]);
      if (best === INF) return null; d0 = best + 3;
    }
    if (d0 === 0) return null;
    let sx = 0, sz = 0;
    for (const [di, dj, w] of DIRS) {
      const dn = D[(j + dj) * N + i + di]; if (dn === INF || dn >= d0) continue;
      const k = (d0 - dn) / w, l = w === 3 ? Math.SQRT1_2 : 1; sx += di * l * k; sz += dj * l * k;
    }
    const L = Math.hypot(sx, sz); if (L < 1e-6) return null;
    out.x = sx / L; out.z = sz / L; return out;
  }
}
