// Weapons: the gun table, hitscan firing, and the two-slot arsenal (pistol + one primary gun).
import * as THREE from 'three';

// magScale: how much of the shop's "+2 rounds" a gun gets; zoom: field of view when aiming;
// falloff: [full damage up to, 30% damage at] metres; pierce: zombies a bullet goes through;
// noise: how far a shot wakes the sleeping dead (m; 0 is silent); silent: no flash or smoke (the crossbow);
// flame: a short cone of fire instead of a bullet (spread is its half-angle, range its reach; burn: seconds a hit
// zombie keeps burning, dps: what the burning does each second)
export const GUNS = {
  pistol: { name: 'Pistol', dmg: 34, head: 2, rate: 0.2, mag: 12, reserve: Infinity, reload: 1.1, pellets: 1, spread: 0.0035, range: 140, auto: false, kick: 0.012, magScale: 1, zoom: 46, noise: 18, sound: 'pistol' },
  shotgun: { name: 'Shotgun', dmg: 17, head: 1.5, rate: 0.85, mag: 6, reserve: 30, reload: 2.1, pellets: 9, spread: 0.034, range: 45, auto: false, kick: 0.06, magScale: 0.5, zoom: 50, falloff: [10, 38], noise: 30, sound: 'shotgun' },
  smg: { name: 'SMG', dmg: 17, head: 1.8, rate: 0.075, mag: 32, reserve: 160, reload: 1.7, pellets: 1, spread: 0.014, range: 90, auto: true, kick: 0.007, magScale: 2, zoom: 44, noise: 22, sound: 'smg' },
  rifle: { name: 'Rifle', dmg: 130, head: 2.5, rate: 1.05, mag: 5, reserve: 25, reload: 2.3, pellets: 1, spread: 0.0006, range: 260, auto: false, kick: 0.05, magScale: 0.25, zoom: 20, pierce: 2, noise: 36, sound: 'rifle' },
  crossbow: { name: 'Crossbow', dmg: 150, head: 2.2, rate: 0.3, mag: 1, reserve: 24, reload: 1.35, pellets: 1, spread: 0.0008, range: 160, auto: false, kick: 0.02, magScale: 0, zoom: 30, pierce: 3, noise: 0, silent: true, sound: 'crossbow' },
  flamer: { name: 'Flamethrower', dmg: 5, head: 1, rate: 0.05, mag: 120, reserve: 360, reload: 2.4, pellets: 1, spread: 0.2, range: 8.5, auto: true, kick: 0.001, magScale: 4, zoom: 52, noise: 8, flame: { burn: 3, dps: 12 }, sound: 'flame' },
};
export const PRIMARIES = ['shotgun', 'smg', 'rifle', 'crossbow', 'flamer'];

const _d = new THREE.Vector3(), _o = new THREE.Vector3(), _hit = new THREE.Vector3(), _m = new THREE.Vector3();
const _u = new THREE.Vector3(), _v = new THREE.Vector3(), _o2 = new THREE.Vector3(), _a = new THREE.Vector3(), _b = new THREE.Vector3(), _nrm = new THREE.Vector3();
// the face a bullet hit (for the hole's decal; looks only): two more rays a few centimetres beside the first find the
// wall's plane; if one misses (an edge), the hole faces back along the shot, level
export function wallNormal(o, d, t, cast, out = _nrm) {
  _u.set(-d.z, 0, d.x); if (_u.lengthSq() < 1e-8) _u.set(1, 0, 0); _u.normalize(); _v.crossVectors(d, _u).normalize();
  const t1 = cast(_o2.copy(o).addScaledVector(_u, 0.05), d, Math.max(0, t - 0.6), t + 0.6);
  if (t1 > 0) { _a.copy(_o2).addScaledVector(d, t1); const t2 = cast(_o2.copy(o).addScaledVector(_v, 0.05), d, Math.max(0, t - 0.6), t + 0.6);
    if (t2 > 0) { _b.copy(_o2).addScaledVector(d, t2); _o2.copy(o).addScaledVector(d, t); _a.sub(_o2); _b.sub(_o2); out.crossVectors(_a, _b);
      if (out.lengthSq() > 1e-10) { out.normalize(); if (out.dot(d) > 0) out.negate(); return out; } } }
  out.set(-d.x, 0, -d.z); if (out.lengthSq() < 1e-8) out.set(0, 1, 0); return out.normalize();
}

export class Weapon {
  constructor(id, mods = null) { this.set(id, mods); }
  // mods from the shop and the run's cards: { dmgMul, magAdd, reloadMul, rateMul, headAdd, pierce }
  // keep: keep the rounds loaded and carried (a loadout change mid-run is not a free refill)
  set(id, mods = null, keep = false) {
    const B = GUNS[id], M = mods || {}, P = (M.per && M.per[id]) || {}; // P: this gun's own mods from the Armory
    const had = keep && this.G ? { ammo: this.ammo, reserve: this.reserve } : null;
    this.id = id;
    this.G = { ...B, dmg: B.dmg * (M.dmgMul || 1) * (P.dmgMul || 1), mag: B.mag + Math.round((M.magAdd || 0) * B.magScale) + (P.magAdd || 0), reload: B.reload * (M.reloadMul || 1) * (P.reloadMul || 1),
      rate: B.rate * (M.rateMul || 1) * (P.rateMul || 1), spread: B.spread * (P.spreadMul || 1), head: B.head + (M.headAdd || 0), pierce: (B.pierce || 0) + (M.pierce || 0), noise: (B.noise || 0) * (P.noiseMul || 1) };
    this.ammo = had ? Math.min(had.ammo, this.G.mag) : this.G.mag;
    this.reserve = had ? had.reserve : this.G.reserve;
    this.cool = 0; this.reloadT = 0;
  }
  get reloading() { return this.reloadT > 0; }
  get maxReserve() { return this.G.reserve * 2; }
  addAmmo(n) { if (this.reserve === Infinity) return 0; const before = this.reserve; this.reserve = Math.min(this.maxReserve, this.reserve + n); return this.reserve - before; }
  startReload(sfx) {
    if (this.reloading || this.ammo >= this.G.mag || this.reserve <= 0) return false;
    this.reloadT = this.G.reload; sfx && sfx.reload(); return true;
  }
  update(dt) {
    this.cool = Math.max(0, this.cool - dt);
    if (this.reloadT > 0) {
      this.reloadT -= dt;
      if (this.reloadT <= 0) { const n = Math.min(this.G.mag - this.ammo, this.reserve); this.ammo += n; if (this.reserve !== Infinity) this.reserve -= n; this.reloadT = 0; }
    }
  }
  // fires from the camera centre; returns a list of hits for the game to apply
  // ctx: { cam, ground, zombies, muzzle (Vector3), fx, sfx, houses, solids (cover mode only: trunks, cars and barricades
  // stop bullets), t0 (where hits start counting, metres from the camera) }
  fire(ctx) {
    if (this.cool > 0 || this.reloading) return null;
    if (this.ammo <= 0) { ctx.sfx.empty(); this.cool = 0.25; this.startReload(ctx.sfx); return null; }
    this.ammo--; this.cool = this.G.rate;
    if (this.G.flame) { const hits = this.flameHits(ctx); if (this.ammo === 0) this.startReload(ctx.sfx); return hits; }
    ctx.sfx.shot(this.G.sound);
    if (!this.G.silent) ctx.fx.muzzle(ctx.muzzle);
    const hits = [];
    ctx.cam.getWorldDirection(_d);
    _o.copy(ctx.cam.position);
    // barrelsHit: fuel drums the shot struck (it stops there); lastEnd: where a single round ended (a crossbow bolt lies there)
    const barrelsHit = []; this.barrelsHit = barrelsHit; this.lastEnd = null;
    for (let p = 0; p < this.G.pellets; p++) {
      const d = _m.copy(_d);
      d.x += (Math.random() - 0.5) * this.G.spread * 2; d.y += (Math.random() - 0.5) * this.G.spread * 2; d.z += (Math.random() - 0.5) * this.G.spread * 2; d.normalize();
      const t0 = ctx.t0 ?? 3.2; // skip the space between the camera and the player (first person: almost none)
      // every zombie on the line, nearest first; piercing rounds go through more than one
      const on = [];
      for (const z of ctx.zombies) { const h = z.hitTest(_o, d, this.G.range); if (h && h.t > t0) on.push(h); }
      on.sort((a, b) => a.t - b.t);
      const take = on.slice(0, 1 + this.G.pierce), far = take.length ? take[take.length - 1].t : this.G.range;
      let tg = ctx.ground.ray(_o, d, t0, far), wood = false, surf = 'ground', cast = null, drum = null, shape = null;
      if (ctx.houses) { const tw = ctx.houses.rayHit(_o, d, t0, tg > 0 ? tg : far); if (tw > 0) { tg = tw; wood = true; surf = ctx.houses.hitMat || 'wall'; cast = (a, b, c, e) => ctx.houses.rayHit(a, b, c, e); } }
      if (ctx.solids) { const ts = ctx.solids.rayHit(_o, d, t0, tg > 0 ? tg : far, ctx.ground); if (ts > 0) { tg = ts; wood = true; shape = ctx.solids.hit; surf = shape && shape.tag === 'tree' ? 'tree' : (shape && shape.mat) || 'wall'; cast = (a, b, c, e) => ctx.solids.rayHit(a, b, c, e, ctx.ground); } }
      if (ctx.barrels) { const bh = ctx.barrels.rayHit(_o, d, t0, tg > 0 ? tg : far); if (bh) { tg = bh.t; wood = false; surf = 'metal'; drum = bh.b; if (!barrelsHit.includes(bh.b)) barrelsHit.push(bh.b); } }
      const got = tg > 0 ? take.filter((h) => h.t < tg) : take;
      let end;
      if (tg > 0) { // looks and sound only: the face hit turns the hole's decal and the dust
        end = _hit.copy(_o).addScaledVector(d, tg);
        if (p < 3 || Math.random() < 0.3) {
          const n = drum ? _nrm.set(end.x - drum.x, 0, end.z - drum.z).normalize() // a drum, a trunk: out from the middle
            : surf === 'tree' && shape && shape.k === 0 ? _nrm.set(end.x - shape.x, 0, end.z - shape.z).normalize()
            : surf !== 'ground' ? wallNormal(_o, d, tg, cast) : null;
          ctx.fx.impact(end, wood, p, { dir: d, surf, normal: n });
        }
      }
      else if (got.length) end = _hit.copy(_o).addScaledVector(d, got[got.length - 1].t);
      else end = _hit.copy(_o).addScaledVector(d, this.G.range);
      if (p < 4) ctx.fx.tracer(ctx.muzzle, end);
      if (this.G.pellets === 1 && (tg > 0 || got.length)) this.lastEnd = end.clone();
      const F = this.G.falloff;
      got.forEach((h, i) => {
        const fall = F ? Math.max(0.3, Math.min(1, 1 - (0.7 * (h.t - t0 - F[0])) / (F[1] - F[0]))) : 1;
        hits.push({ z: h.z, head: h.head, cy: h.cy, dmg: this.G.dmg * (h.head ? this.G.head : 1) * Math.pow(0.75, i) * fall, point: _o.clone().addScaledVector(d, h.t), dir: d.clone() });
      });
    }
    if (this.ammo === 0) this.startReload(ctx.sfx);
    return hits;
  }
  // the flamethrower: every zombie whose middle is inside the cone and in reach, with no wall in between
  flameHits(ctx) {
    const o = ctx.muzzle, R = this.G.range, hits = [];
    ctx.cam.getWorldDirection(_d);
    if (ctx.sfx.flame) ctx.sfx.flame();
    if (ctx.fx.flame) ctx.fx.flame(o, _d, R);
    for (const z of ctx.zombies) {
      if (!z.alive) continue;
      z.center(_hit); _m.subVectors(_hit, o); const d = _m.length();
      if (d > R + z.T.radius || (d > 0.4 && _m.dot(_d) / d < Math.cos(this.G.spread + Math.atan2(z.T.radius * 1.5, d)))) continue; // any part of the body in the cone
      _m.divideScalar(Math.max(d, 1e-3));
      if (ctx.houses && d > 0.4 && ctx.houses.rayHit(o, _m, 0, d) > 0) continue;
      hits.push({ z, head: false, cy: 1, dmg: this.G.dmg, point: _hit.clone(), dir: _m.clone(), flame: true });
    }
    return hits;
  }
}

// slot 0: the pistol (endless ammo), slot 1: one primary gun (from the loadout or a supply drop)
export class Arsenal {
  constructor(mods = null, primary = null) { this.mods = mods; this.slots = [new Weapon('pistol', mods), primary ? new Weapon(primary, mods) : null]; this.cur = primary ? 1 : 0; }
  get w() { return this.slots[this.cur]; }
  get primary() { return this.slots[1]; }
  // a gun from a pickup: the same gun refills its ammo; a different one replaces the primary
  give(id) {
    if (id === 'pistol') return 'none';
    if (this.slots[1] && this.slots[1].id === id) { this.slots[1].addAmmo(GUNS[id].reserve); this.slots[1].ammo = this.slots[1].G.mag; return 'ammo'; }
    this.slots[1] = new Weapon(id, this.mods); this.select(1); return 'new';
  }
  // a gun taken off the ground: it goes in slot 2 as it was left (its rounds kept) and is drawn; returns the gun that
  // was there, for the game to drop in its place
  put(w) {
    const old = this.slots[1]; w.set(w.id, this.mods, true); w.reloadT = 0;
    this.slots[1] = w; if (this.cur !== 1) this.select(1); else w.cool = Math.max(w.cool, 0.3);
    return old;
  }
  select(i) {
    if (!this.slots[i] || i === this.cur) return false;
    this.w.reloadT = 0; this.cur = i; this.w.cool = Math.max(this.w.cool, 0.3); return true;
  }
  swap() { return this.select(this.cur ? 0 : 1); }
  apply(mods) { this.mods = mods; for (const s of this.slots) if (s) s.set(s.id, mods, true); }
  update(dt) { this.w.update(dt); }
}
