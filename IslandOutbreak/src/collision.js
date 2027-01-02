// Solid things on the island that are not houses: tree trunks, rocks, vehicles, checkpoints, sandbags, fences,
// tents, crates, ruins. Collision shapes live apart from the meshes: circles (trunks, barrels, boulders) and boxes
// turned about the vertical axis (everything else), kept in a uniform grid so a lookup only reads the few cells
// around a point. Leaves, roofs, lamp heads and small litter are never solid.
//
// The player and the zombies call resolve() after they move: it pushes a circle (the body) out of every shape
// it overlaps, a few passes so a body in a corner between two shapes settles instead of shaking. blocked() and
// segBlocked() answer "is there room here?" and "is the way clear?" for spawning and navigation.

import { impactOf } from './env/pbr.js';

const CELL = 4;

// trunk radius at body height (1 m), per tree type, before the tree's own scale; kapok has buttress roots
export const TREE_R = { kapok: 0.85, kapok2: 0.85, round: 0.32, round2: 0.32, palm: 0.3, palm2: 0.3, pine: 0.3, banana: 0.22, dead: 0.3, acacia: 0.27,
  spruce: 0.34, birch: 0.2, burnt: 0.36, fig: 1.1, treefern: 0.2, plane: 0.28 };
// the band a body fills (above its feet): parts entirely below or above it are never solid
export const BAND = [0.35, 1.7];
// no two trunks stand closer than this, surface to surface, unless they touch: a body (the player is 0.7 m wide, a hound
// 0.66) pushed into a narrower gap from both sides at once stayed wedged in a trunk (addTrunk)
export const TREE_GAP = 0.75;
export const CLIMB_TOP = 1.6; // a climber vaults anything this low (barricades, sandbags, fences, cars)
// how tall a shape stands (pieces remember their top; a barricade is 1.4 m; trees and unknown shapes count as tall)
export const shapeTop = (S) => S.top ?? (S.tag === 'barricade' ? 1.4 : Infinity);

export class Colliders {
  // B: { x0, x1, z0, z1 } the area that can hold shapes
  constructor(B) {
    this.B = B; this.nx = Math.ceil((B.x1 - B.x0) / CELL) + 1; this.nz = Math.ceil((B.z1 - B.z0) / CELL) + 1;
    this.cells = new Map(); // cell index -> shape ids
    // shapes: kind 0 circle (x, z, r), kind 1 box (x, z centre, hx, hz half sizes, c, s rotation); tag for tests
    this.S = []; this.count = { circle: 0, box: 0 };
    this._q = []; this._stamp = 0; this._seen = new Uint32Array(64);
  }
  _key(ix, iz) { return iz * this.nx + ix; }
  _ix(x) { return Math.max(0, Math.min(this.nx - 1, Math.floor((x - this.B.x0) / CELL))); }
  _iz(z) { return Math.max(0, Math.min(this.nz - 1, Math.floor((z - this.B.z0) / CELL))); }
  _insert(id, x0, z0, x1, z1) {
    for (let iz = this._iz(z0); iz <= this._iz(z1); iz++) for (let ix = this._ix(x0); ix <= this._ix(x1); ix++) {
      const k = this._key(ix, iz); let a = this.cells.get(k); if (!a) this.cells.set(k, (a = [])); a.push(id);
    }
    if (this._seen.length < this.S.length) { const n = new Uint32Array(this.S.length * 2); n.set(this._seen); this._seen = n; }
  }
  addCircle(x, z, r, tag = '') {
    if (!(r > 0.05)) return -1;
    const id = this.S.length; this.S.push({ k: 0, x, z, r, tag, top: undefined }); this.count.circle++;
    this._insert(id, x - r, z - r, x + r, z + r); return id;
  }
  // a box of half sizes hx (along its own x) and hz, turned rot about the vertical axis (three.js rotation.y)
  addBox(x, z, hx, hz, rot = 0, tag = '') {
    if (!(hx > 0.02 && hz > 0.02)) return -1;
    const c = Math.cos(rot), s = Math.sin(rot), id = this.S.length;
    this.S.push({ k: 1, x, z, hx, hz, c, s, tag, top: undefined }); this.count.box++;
    const ex = Math.abs(c) * hx + Math.abs(s) * hz, ez = Math.abs(s) * hx + Math.abs(c) * hz;
    this._insert(id, x - ex, z - ez, x + ex, z + ez); return id;
  }
  // a tree's trunk that stands at (x, z) (its centre within 5 cm) stops being solid: the tree was cleared for a prop
  removeTreeAt(x, z) {
    const a = this.cells.get(this._key(this._ix(x), this._iz(z))); if (!a) return false;
    for (const id of a) { const S = this.S[id]; if (S.k === 0 && S.tag === 'tree' && !S.gone && Math.abs(S.x - x) < 0.05 && Math.abs(S.z - z) < 0.05) return this.remove(id); }
    return false;
  }
  // a tree's trunk, unless it would leave a gap narrower than TREE_GAP to another trunk (touching is fine): then false,
  // and buildVegetation leaves that tree out (after its every random draw, so no other tree moves). A hound pushed between
  // two spruces 0.52 m apart stayed wedged in one; closing such gaps with a filler instead made pockets that trapped hounds.
  addTrunk(x, z, r) {
    for (const id of this.near(x, z, r + TREE_GAP + 1.5)) {
      const S = this.S[id]; if (S.k !== 0 || S.tag !== 'tree' || S.gone) continue;
      const g = Math.hypot(S.x - x, S.z - z) - S.r - r; if (g > 0 && g < TREE_GAP) { this.count.tight = (this.count.tight || 0) + 1; return false; }
    }
    return this.addCircle(x, z, r, 'tree');
  }
  // take a shape away again (a barricade that broke); its id stays reserved
  remove(id) {
    const S = this.S[id]; if (!S || S.gone) return false;
    S.gone = true; this.count[S.k === 0 ? 'circle' : 'box']--;
    const e = S.k === 0 ? [S.r, S.r] : [Math.abs(S.c) * S.hx + Math.abs(S.s) * S.hz, Math.abs(S.s) * S.hx + Math.abs(S.c) * S.hz];
    for (let iz = this._iz(S.z - e[1]); iz <= this._iz(S.z + e[1]); iz++) for (let ix = this._ix(S.x - e[0]); ix <= this._ix(S.x + e[0]); ix++) {
      const a = this.cells.get(this._key(ix, iz)); if (!a) continue; const i = a.indexOf(id); if (i >= 0) a.splice(i, 1);
    }
    return true;
  }
  // cover: where a bullet ray (o, d unit 3D, from t0 to t1) first meets a shape at a height the shape really has (trunks
  // stand 9 m, barricades 1.4 m, everything else to the top of the body band), or -1. Walks the grid cells under the ray.
  rayHit(o, d, t0, t1, ground = null) {
    if (!this.S.length) return -1;
    const h = Math.hypot(d.x, d.z); if (h < 1e-6) return -1;
    const st = ++this._stamp, seen = this._seen; let best = -1;
    this.hit = null; // the shape the ray stopped in (its tag and mat say what a bullet hit: a trunk, a car, a crate)
    const step = CELL * 0.5, n = Math.ceil((t1 - t0) * h / step) + 1;
    for (let k = 0; k <= n; k++) {
      const t = t0 + (k * step) / h; if (best > 0 && t > best + CELL / h) break;
      const x = o.x + d.x * t, z = o.z + d.z * t;
      for (let iz = this._iz(z - 1); iz <= this._iz(z + 1); iz++) for (let ix = this._ix(x - 1); ix <= this._ix(x + 1); ix++) {
        const a = this.cells.get(this._key(ix, iz)); if (!a) continue;
        for (let i = 0; i < a.length; i++) {
          const id = a[i]; if (seen[id] === st) continue; seen[id] = st;
          const S = this.S[id], tt = this._rayShape(S, o, d, t0, t1);
          if (tt < 0 || (best > 0 && tt >= best)) continue;
          const px = o.x + d.x * tt, pz = o.z + d.z * tt, y = o.y + d.y * tt, g = ground ? ground.height(px, pz) : 0;
          const top = S.tag === 'tree' ? 9 : S.tag === 'barricade' ? 1.4 : BAND[1];
          if (y >= g - 0.1 && y <= g + top) { best = tt; this.hit = S; }
        }
      }
    }
    return best;
  }
  // where the ray first enters shape S, in t (the ray's own length), or -1
  _rayShape(S, o, d, t0, t1) {
    if (S.k === 0) {
      const fx = o.x - S.x, fz = o.z - S.z, a = d.x * d.x + d.z * d.z, b = fx * d.x + fz * d.z, c = fx * fx + fz * fz - S.r * S.r;
      if (c <= 0) return t0; const disc = b * b - a * c; if (disc < 0) return -1;
      const t = (-b - Math.sqrt(disc)) / a; return t >= t0 && t <= t1 ? t : -1;
    }
    const dx = o.x - S.x, dz = o.z - S.z, u = dx * S.c - dz * S.s, v = dx * S.s + dz * S.c, du = d.x * S.c - d.z * S.s, dv = d.x * S.s + d.z * S.c;
    let lo = t0, hi = t1;
    for (const [p, q, e] of [[u, du, S.hx], [v, dv, S.hz]]) {
      if (Math.abs(q) < 1e-9) { if (Math.abs(p) > e) return -1; continue; }
      let a = (-e - p) / q, b = (e - p) / q; if (a > b) { const t = a; a = b; b = t; }
      lo = Math.max(lo, a); hi = Math.min(hi, b); if (lo > hi) return -1;
    }
    return lo;
  }
  // the shapes whose cells touch the square around (x, z), each once
  near(x, z, r) {
    const q = this._q; q.length = 0;
    const st = ++this._stamp, seen = this._seen;
    for (let iz = this._iz(z - r); iz <= this._iz(z + r); iz++) for (let ix = this._ix(x - r); ix <= this._ix(x + r); ix++) {
      const a = this.cells.get(this._key(ix, iz)); if (!a) continue;
      for (let i = 0; i < a.length; i++) { const id = a[i]; if (seen[id] !== st) { seen[id] = st; q.push(id); } }
    }
    return q;
  }
  // how far a circle at (x, z) of radius r sinks into shape S, and which way is out: writes _o.{x, z, d}
  _pen(S, x, z, r, o) {
    if (S.k === 0) {
      const dx = x - S.x, dz = z - S.z, d = Math.hypot(dx, dz), R = S.r + r;
      if (d >= R) return false;
      if (d < 1e-6) { o.x = 1; o.z = 0; } else { o.x = dx / d; o.z = dz / d; }
      o.d = R - d; return true;
    }
    // into the box's frame: u along its x, v along its z
    const dx = x - S.x, dz = z - S.z, u = dx * S.c - dz * S.s, v = dx * S.s + dz * S.c;
    const cu = Math.max(-S.hx, Math.min(S.hx, u)), cv = Math.max(-S.hz, Math.min(S.hz, v));
    let nu = u - cu, nv = v - cv, d = Math.hypot(nu, nv), pen;
    if (d > 1e-6) { if (d >= r) return false; nu /= d; nv /= d; pen = r - d; }
    else { // the centre is inside: leave by the nearest face
      const fu = S.hx - Math.abs(u), fv = S.hz - Math.abs(v);
      if (fu < fv) { nu = u < 0 ? -1 : 1; nv = 0; pen = fu + r; } else { nu = 0; nv = v < 0 ? -1 : 1; pen = fv + r; }
    }
    o.x = nu * S.c + nv * S.s; o.z = -nu * S.s + nv * S.c; o.d = pen; return true;
  }
  // push the circle p.{x, z} of radius r out of every shape; true if it touched one
  // low: shapes this low or lower are ignored (a climber goes over them)
  resolve(p, r, low = 0) {
    if (!this.S.length) return false;
    let hit = false; const o = _o;
    for (let it = 0; it < 3; it++) {
      let moved = false;
      const ids = this.near(p.x, p.z, r + 0.1);
      for (let i = 0; i < ids.length; i++) {
        if (low && shapeTop(this.S[ids[i]]) <= low) continue;
        if (!this._pen(this.S[ids[i]], p.x, p.z, r, o)) continue;
        p.x += o.x * (o.d + 1e-4); p.z += o.z * (o.d + 1e-4); moved = hit = true;
      }
      if (!moved) break;
    }
    return hit;
  }
  // is there room for a circle of radius r at (x, z)?
  blocked(x, z, r = 0.4, low = 0) {
    if (!this.S.length) return false;
    const ids = this.near(x, z, r + 0.1), o = _o;
    for (let i = 0; i < ids.length; i++) { const S = this.S[ids[i]]; if (low && shapeTop(S) <= low) continue; if (this._pen(S, x, z, r, o) && o.d > 1e-3) return true; }
    return false;
  }
  // like blocked(), for the zombie flow field: 0 room, 1 something solid, 2 only a barricade (planks that can be torn down)
  blockedKind(x, z, r = 0.4) {
    if (!this.S.length) return 0;
    const ids = this.near(x, z, r + 0.1), o = _o; let bar = false;
    for (let i = 0; i < ids.length; i++) { const S = this.S[ids[i]]; if (this._pen(S, x, z, r, o) && o.d > 1e-3) { if (S.tag !== 'barricade') return 1; bar = true; } }
    return bar ? 2 : 0;
  }
  // the top of the tallest low shape (<= low) a circle at (x, z) stands in, or 0: how high a climber is lifted
  lowUnder(x, z, r, low = CLIMB_TOP) {
    if (!this.S.length) return 0;
    const ids = this.near(x, z, r + 0.1), o = _o; let top = 0;
    for (let i = 0; i < ids.length; i++) { const S = this.S[ids[i]], t = shapeTop(S); if (t <= low && t > top && this._pen(S, x, z, r * 0.6, o)) top = t; }
    return top;
  }
  // does a circle of radius r sweeping from a to b touch a shape? (sampled every half metre)
  segBlocked(a, b, r = 0.3) {
    if (!this.S.length) return false;
    const dx = b.x - a.x, dz = b.z - a.z, L = Math.hypot(dx, dz), n = Math.max(1, Math.ceil(L / 0.5));
    for (let i = 1; i <= n; i++) { const t = i / n; if (this.blocked(a.x + dx * t, a.z + dz * t, r)) return true; }
    return false;
  }
  // a free spot near (x, z) for radius r: the point itself, else the nearest on growing rings; null if none
  free(x, z, r, ok = null, maxR = 12) {
    if (!this.blocked(x, z, r) && (!ok || ok(x, z))) return { x, z };
    for (let d = 0.75; d <= maxR; d += 0.75) {
      const n = Math.max(8, Math.round(d * 6));
      for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d; if (!this.blocked(px, pz, r) && (!ok || ok(px, pz))) return { x: px, z: pz }; }
    }
    return null;
  }

  // ---------------------------------------------------------------- shapes from a built piece
  // geoms: the parts of one piece, in the piece's own frame (y up from its base); x, z, rot: where it stands.
  // Each part that reaches into the body band becomes a box (or a circle when it is round, like a barrel or a
  // boulder); thin parts get a little thickness; tiny parts and parts inside another part's shape are dropped.
  addPiece(geoms, x, z, rot, tag = '', minSize = 0.3) {
    const c = Math.cos(rot), s = Math.sin(rot), boxes = [];
    for (const g of geoms) {
      const P = g.attributes && g.attributes.position; if (!P || !P.count) continue;
      const A = P.isInterleavedBufferAttribute || P.itemSize !== 3 || P.normalized ? null : P.array; // read the array straight when it can
      let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity, z0 = Infinity, z1 = -Infinity;
      for (let i = 0; i < P.count; i++) {
        const px = A ? A[i * 3] : P.getX(i), py = A ? A[i * 3 + 1] : P.getY(i), pz = A ? A[i * 3 + 2] : P.getZ(i);
        if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py; if (pz < z0) z0 = pz; if (pz > z1) z1 = pz;
      }
      if (y1 < BAND[0] || y0 > BAND[1]) continue; // under foot or overhead
      const hx = (x1 - x0) / 2, hz = (z1 - z0) / 2;
      const tallPole = y0 < BAND[0] && y1 > BAND[1] && Math.max(hx, hz) * 2 >= 0.08; // lamp posts, sign posts, gate posts
      if (Math.max(hx, hz) * 2 < minSize && !tallPole) continue; // litter, bolts, handles
      const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
      // round? a box has vertices in its corners; a cylinder or a rock has none
      let corner = 0;
      if (hx > 0.05 && hz > 0.05) for (let i = 0; i < P.count; i++) corner = Math.max(corner, Math.abs((A ? A[i * 3] : P.getX(i)) - cx) / hx + Math.abs((A ? A[i * 3 + 2] : P.getZ(i)) - cz) / hz);
      boxes.push({ cx, cz, hx: Math.max(hx, 0.08), hz: Math.max(hz, 0.08), round: corner < 1.65 && hx / hz > 0.75 && hx / hz < 1.33, top: y1, mat: impactOf(g.userData && g.userData.hex) });
    }
    // drop parts that sit inside a bigger part's box (a door inside a wall, a lid on a crate)
    const keep = boxes.filter((b, i) => !boxes.some((o, j) => j !== i && (o.hx * o.hz > b.hx * b.hz || (o.hx * o.hz === b.hx * b.hz && j < i)) &&
      b.cx - b.hx >= o.cx - o.hx - 0.02 && b.cx + b.hx <= o.cx + o.hx + 0.02 && b.cz - b.hz >= o.cz - o.hz - 0.02 && b.cz + b.hz <= o.cz + o.hz + 0.02));
    // a part whose colour says nothing (a stripe, a band) is made of what the piece's biggest known part is made of
    let main = null, mainA = 0; for (const b of keep) if (b.mat && b.hx * b.hz > mainA) { main = b.mat; mainA = b.hx * b.hz; }
    for (const b of keep) {
      if (!b.mat) b.mat = main;
      // local (cx, cz) -> world: three.js rotation.y turns +x toward -z
      const wx = x + b.cx * c + b.cz * s, wz = z - b.cx * s + b.cz * c;
      const id = b.round ? this.addCircle(wx, wz, Math.max(b.hx, b.hz) * 0.92, tag) : this.addBox(wx, wz, b.hx, b.hz, rot, tag);
      if (id >= 0 && this.S[id]) { this.S[id].top = b.top; if (b.mat) this.S[id].mat = b.mat; } // how tall it stands (a climber vaults the low ones); what it is made of (weapons.js)
    }
    return keep.length;
  }
}
const _o = { x: 0, z: 0, d: 0 };
