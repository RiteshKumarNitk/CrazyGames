// Fast ground and water lookups for the player, zombies and bullets.
// The island terrain mesh is built on a 4 m grid from track.groundAt(); we sample the same grid once
// and interpolate, so feet stay on the drawn ground and per-frame lookups stay cheap.
// Water exists only where the island draws it (lake, lagoon, river, gorge, sea); low dry ground is land.
import { Vector3 } from 'three';
import { BOUNDS1 } from './island/world.js';
import { LAKE, LAGOON, RIVER, GORGE, SEA_Y, polyDist } from './island/track.js';

const S = 4;
export const WADE_DEPTH = 0.25; // water deeper than this slows you down
export const DEEP_DEPTH = 1.1; // water deeper than this cannot be walked into

// water surface height drawn by buildWater() at a point, or NaN for none
function waterLevel(x, z) {
  if (Math.hypot(x - LAKE.x, z - LAKE.z) < LAKE.r + 4) return LAKE.y;
  if (Math.hypot(x - LAGOON.x, z - LAGOON.z) < LAGOON.r + 6) return LAGOON.y;
  if (polyDist(x, z, GORGE) < 15) return -15.8;
  if (polyDist(x, z, RIVER) < 6.5) return -2.2;
  if (z > 650) return SEA_Y;
  return NaN;
}

export class Ground {
  constructor(track) {
    const B = (this.B = BOUNDS1);
    this.nx = Math.round((B.x1 - B.x0) / S) + 1;
    this.nz = Math.round((B.z1 - B.z0) / S) + 1;
    this.H = new Float32Array(this.nx * this.nz);
    this.D = new Float32Array(this.nx * this.nz); // water depth (0 = dry)
    for (let j = 0; j < this.nz; j++) for (let i = 0; i < this.nx; i++) {
      const x = B.x0 + i * S, z = B.z0 + j * S, k = j * this.nx + i;
      const h = track.groundAt(x, z), w = waterLevel(x, z);
      this.H[k] = h; this.D[k] = w === w && w > h ? w - h : 0;
    }
  }
  _lerp(A, x, z) {
    const B = this.B;
    const fx = Math.min(Math.max((x - B.x0) / S, 0), this.nx - 1.001), fz = Math.min(Math.max((z - B.z0) / S, 0), this.nz - 1.001);
    const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, n = this.nx;
    const a = A[j * n + i], b = A[j * n + i + 1], c = A[(j + 1) * n + i], d = A[(j + 1) * n + i + 1];
    return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
  }
  // houses add raised floors: inside a house footprint the ground is its floor
  setHouses(h) { this.houses = h; }
  // and on the steps up to a doorway, each tread (or the ground, where it stands higher)
  height(x, z) {
    if (this.houses) { const f = this.houses.floorAt(x, z); if (f === f) return f; const t = this._lerp(this.H, x, z), s = this.houses.stepAt ? this.houses.stepAt(x, z) : NaN; return s > t ? s : t; }
    return this._lerp(this.H, x, z);
  }
  // on a flight of steps (not where the ground has risen over them)
  onStairs(x, z) { if (!this.houses || !this.houses.stepAt) return false; const s = this.houses.stepAt(x, z); return s === s && s > this._lerp(this.H, x, z) + 0.03; }
  terrain(x, z) { return this._lerp(this.H, x, z); }
  depth(x, z) { if (this.houses) { const f = this.houses.floorAt(x, z); if (f === f) return 0; } return this._lerp(this.D, x, z); } // a house's floor (not NaN) is dry
  wading(x, z) { return this.depth(x, z) > WADE_DEPTH; }
  inside(x, z, m = 12) { const B = this.B; return x > B.x0 + m && x < B.x1 - m && z > B.z0 + m && z < B.z1 - m; }
  walkable(x, z) { return this.inside(x, z) && this.depth(x, z) < DEEP_DEPTH; }
  // land good for spawning: dry and not too steep
  dry(x, z) {
    if (!this.inside(x, z, 20) || this.depth(x, z) > 0.01) return false;
    const h = this.height(x, z);
    return Math.abs(this.height(x + 2, z) - h) < 1.6 && Math.abs(this.height(x, z + 2) - h) < 1.6;
  }
  // first hit of a ray with the ground, or -1 within maxT
  ray(o, d, t0, maxT) {
    let prev = t0;
    for (let t = t0; t <= maxT; t += 1) {
      const x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t;
      if (y < this.height(x, z)) {
        let a = prev, b = t;
        for (let k = 0; k < 8; k++) { const m = (a + b) / 2; if (o.y + d.y * m < this.height(o.x + d.x * m, o.z + d.z * m)) b = m; else a = m; }
        return b;
      }
      prev = t;
    }
    return -1;
  }
}

// turns yaw and pitch so the camera's centre ray (where bullets go) points at a world point
export function aimAt(player, cam, target) {
  for (let k = 0; k < 4; k++) {
    player.placeCamera(cam);
    const dx = target.x - cam.position.x, dy = target.y - cam.position.y, dz = target.z - cam.position.z;
    cam.updateMatrixWorld();
    const f = cam.getWorldDirection(_f);
    const wantYaw = Math.atan2(dx, dz), haveYaw = Math.atan2(f.x, f.z);
    const wantPitch = Math.atan2(dy, Math.hypot(dx, dz)), havePitch = Math.asin(Math.max(-1, Math.min(1, f.y)));
    player.yaw += Math.atan2(Math.sin(wantYaw - haveYaw), Math.cos(wantYaw - haveYaw));
    player.pitch = Math.max(-1.1, Math.min(1.2, player.pitch + wantPitch - havePitch));
  }
}
const _f = new Vector3();
