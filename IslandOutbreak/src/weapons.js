// Weapons: the gun table, hitscan firing, and the two-slot arsenal (pistol + one primary gun).
import * as THREE from 'three';

// magScale: how much of the shop's "+2 rounds" a gun gets; zoom: field of view when aiming;
// falloff: [full damage up to, 30% damage at] metres; pierce: zombies a bullet goes through
export const GUNS = {
  pistol: { name: 'Pistol', dmg: 34, head: 2, rate: 0.2, mag: 12, reserve: Infinity, reload: 1.1, pellets: 1, spread: 0.0035, range: 140, auto: false, kick: 0.012, magScale: 1, zoom: 46, sound: 'pistol' },
  shotgun: { name: 'Shotgun', dmg: 17, head: 1.5, rate: 0.85, mag: 6, reserve: 30, reload: 2.1, pellets: 9, spread: 0.034, range: 45, auto: false, kick: 0.06, magScale: 0.5, zoom: 50, falloff: [10, 38], sound: 'shotgun' },
  smg: { name: 'SMG', dmg: 17, head: 1.8, rate: 0.075, mag: 32, reserve: 160, reload: 1.7, pellets: 1, spread: 0.014, range: 90, auto: true, kick: 0.007, magScale: 2, zoom: 44, sound: 'smg' },
  rifle: { name: 'Rifle', dmg: 130, head: 2.5, rate: 1.05, mag: 5, reserve: 25, reload: 2.3, pellets: 1, spread: 0.0006, range: 260, auto: false, kick: 0.05, magScale: 0.25, zoom: 20, pierce: 2, sound: 'rifle' },
};
export const PRIMARIES = ['shotgun', 'smg', 'rifle'];

const _d = new THREE.Vector3(), _o = new THREE.Vector3(), _hit = new THREE.Vector3(), _m = new THREE.Vector3();

export class Weapon {
  constructor(id, mods = null) { this.set(id, mods); }
  // mods from the shop and the run's cards: { dmgMul, magAdd, reloadMul, rateMul, headAdd, pierce }
  // keep: keep the rounds loaded and carried (a loadout change mid-run is not a free refill)
  set(id, mods = null, keep = false) {
    const B = GUNS[id], M = mods || {}, P = (M.per && M.per[id]) || {}; // P: this gun's own mods from the Armory
    const had = keep && this.G ? { ammo: this.ammo, reserve: this.reserve } : null;
    this.id = id;
    this.G = { ...B, dmg: B.dmg * (M.dmgMul || 1) * (P.dmgMul || 1), mag: B.mag + Math.round((M.magAdd || 0) * B.magScale) + (P.magAdd || 0), reload: B.reload * (M.reloadMul || 1) * (P.reloadMul || 1),
      rate: B.rate * (M.rateMul || 1) * (P.rateMul || 1), spread: B.spread * (P.spreadMul || 1), head: B.head + (M.headAdd || 0), pierce: (B.pierce || 0) + (M.pierce || 0) };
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
    ctx.sfx.shot(this.G.sound);
    ctx.fx.muzzle(ctx.muzzle);
    const hits = [];
    ctx.cam.getWorldDirection(_d);
    _o.copy(ctx.cam.position);
    for (let p = 0; p < this.G.pellets; p++) {
      const d = _m.copy(_d);
      d.x += (Math.random() - 0.5) * this.G.spread * 2; d.y += (Math.random() - 0.5) * this.G.spread * 2; d.z += (Math.random() - 0.5) * this.G.spread * 2; d.normalize();
      const t0 = ctx.t0 ?? 3.2; // skip the space between the camera and the player (first person: almost none)
      // every zombie on the line, nearest first; piercing rounds go through more than one
      const on = [];
      for (const z of ctx.zombies) { const h = z.hitTest(_o, d, this.G.range); if (h && h.t > t0) on.push(h); }
      on.sort((a, b) => a.t - b.t);
      const take = on.slice(0, 1 + this.G.pierce), far = take.length ? take[take.length - 1].t : this.G.range;
      let tg = ctx.ground.ray(_o, d, t0, far), wood = false;
      if (ctx.houses) { const tw = ctx.houses.rayHit(_o, d, t0, tg > 0 ? tg : far); if (tw > 0) { tg = tw; wood = true; } }
      if (ctx.solids) { const ts = ctx.solids.rayHit(_o, d, t0, tg > 0 ? tg : far, ctx.ground); if (ts > 0) { tg = ts; wood = true; } }
      const got = tg > 0 ? take.filter((h) => h.t < tg) : take;
      let end;
      if (tg > 0) { end = _hit.copy(_o).addScaledVector(d, tg); if (p < 3 || Math.random() < 0.3) ctx.fx.impact(end, wood, p); } // looks and sound only
      else if (got.length) end = _hit.copy(_o).addScaledVector(d, got[got.length - 1].t);
      else end = _hit.copy(_o).addScaledVector(d, this.G.range);
      if (p < 4) ctx.fx.tracer(ctx.muzzle, end);
      const F = this.G.falloff;
      got.forEach((h, i) => {
        const fall = F ? Math.max(0.3, Math.min(1, 1 - (0.7 * (h.t - t0 - F[0])) / (F[1] - F[0]))) : 1;
        hits.push({ z: h.z, head: h.head, cy: h.cy, dmg: this.G.dmg * (h.head ? this.G.head : 1) * Math.pow(0.75, i) * fall, point: _o.clone().addScaledVector(d, h.t), dir: d.clone() });
      });
    }
    if (this.ammo === 0) this.startReload(ctx.sfx);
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
  select(i) {
    if (!this.slots[i] || i === this.cur) return false;
    this.w.reloadT = 0; this.cur = i; this.w.cool = Math.max(this.w.cool, 0.3); return true;
  }
  swap() { return this.select(this.cur ? 0 : 1); }
  apply(mods) { this.mods = mods; for (const s of this.slots) if (s) s.set(s.id, mods, true); }
  update(dt) { this.w.update(dt); }
}
