// Race rules: the same simulation drives the player and the three AI racers.
// No scene objects here, so whole races can be run and checked in node.
import { getCourse, terrainAt, nextBoundary, idxAt, ROAD, RAIL, WATER, STAIRS, GAP, LANE } from './course.js';
import { clamp, rng } from './util.js';

export const FORMS = ['cart', 'buggy', 'boat', 'runner', 'glider'];
export const BIKE_LAT = 9.5; // sideways push a bike takes before it starts to slide
export const FORM_KEY = { runner: 1, cart: 2, buggy: 3, boat: 4, glider: 5 };
export const FORM_NAME = { cart: 'Minecart', buggy: 'Buggy', boat: 'Speedboat', runner: 'Runner', glider: 'Glider' };
export const FORM_FOR = { [ROAD]: 'buggy', [RAIL]: 'cart', [WATER]: 'boat', [STAIRS]: 'runner', [GAP]: 'glider' };
const VMAX = { cart: 21, buggy: 19.5, boat: 20.5, bike: 23.5, runner: 13, glider: 22 };
// how well each form copes with each terrain (share of its top speed)
const EFF = {
  cart: { [RAIL]: 1, [ROAD]: 0.4, [WATER]: 0.16, [STAIRS]: 0.15, [GAP]: 0.2 },
  buggy: { [RAIL]: 0.48, [ROAD]: 1, [WATER]: 0.26, [STAIRS]: 0.3, [GAP]: 0.25 },
  boat: { [RAIL]: 0.18, [ROAD]: 0.24, [WATER]: 1, [STAIRS]: 0.12, [GAP]: 0.2 },
  runner: { [RAIL]: 0.45, [ROAD]: 0.55, [WATER]: 0.25, [STAIRS]: 1, [GAP]: 0.3 },
  glider: { [RAIL]: 0.3, [ROAD]: 0.35, [WATER]: 0.3, [STAIRS]: 0.25, [GAP]: 1 },
  bike: { [RAIL]: 1, [ROAD]: 1, [WATER]: 1, [STAIRS]: 1, [GAP]: 1 },
};
export const PERFECT_ZONE = 14; // metres before a terrain change where a switch counts as perfect
const MORPH = 0.32; // seconds a transformation takes
const LAT_SAFE = 9; // sideways push a minecart takes on a rail curve before it wobbles
export const BOOST_DRAIN = 0.32; // share of the boost meter used per second

export class RaceSim {
  constructor(opts = {}) {
    this.c = opts.course || getCourse();
    this.mode = opts.mode || 'transform';
    this.bike = this.mode === 'bike';
    this.formFor = this.bike ? () => 'bike' : (t) => FORM_FOR[t];
    this.seed = opts.seed ?? 7;
    this.rand = rng(this.seed);
    this.laps = 1;
    this.length = opts.length || this.c.L * this.laps;
    this.ramps = [];
    this.t = 0; // race clock, from GO
    this.events = [];
    this.up = Object.assign({ magnet: 0, shield: 0, turbo: 0, heart: 0 }, opts.up || {});
    this.shortcuts = [];
    if (opts.noItems) { this.obstacles = []; this.coins = []; }
    else { if (this.bike) { this.placeRamps(); this.placeShortcuts(); } this.placeObstacles(); this.placeCoins(); }
    let roster = opts.roster || [
      { name: 'You', animal: 'tiger', color: 0x2e86de, player: true },
      { name: 'Rusty', animal: 'fox', color: 0xe4572e, ai: { react: 0.28, lead: [0.35, 0.65], mistake: 0.06, laneSkill: 0.9, boost: 0.85, brake: 0.9, pace: 1.0 } },
      { name: 'Boulder', animal: 'rhino', color: 0x7b5ea7, ai: { react: 0.45, lead: [0.2, 0.8], mistake: 0.12, laneSkill: 0.75, boost: 0.6, brake: 0.75, pace: 0.975 } },
      { name: 'Momo', animal: 'monkey', color: 0x3daa4e, ai: { react: 0.6, lead: [0.1, 0.9], mistake: 0.2, laneSkill: 0.6, boost: 0.45, brake: 0.6, pace: 0.95 } },
    ];
    // the player's own racer from the garage; opponents never share the player's animal
    if (!opts.roster && opts.player) {
      roster[0] = { ...roster[0], ...opts.player };
      const spare = ['tiger', 'fox', 'rhino', 'monkey'].filter((a) => a !== roster[0].animal && !roster.slice(1).some((r) => r.animal === a));
      for (const r of roster.slice(1)) if (r.animal === roster[0].animal) r.animal = spare.shift() || 'tiger';
    }
    if (opts.boss) {
      // the boss takes the front-row spot beside you
      roster[1] = { name: 'King Croc', animal: roster[0].animal === 'lion' ? 'rhino' : 'lion', color: 0xd4a017, boss: true,
        ai: { react: 0.2, lead: [0.45, 0.6], mistake: 0.025, laneSkill: 0.97, boost: 0.95, brake: 0.95, pace: 1.035 } };
    }
    if (opts.solo) roster = roster.slice(0, 1);
    // starting grid: two rows behind the line
    const grid = [[-6, -1], [-6, 1], [-14, -1], [-14, 1]];
    this.racers = roster.map((r, i) => ({
      ...r, id: i, d: grid[i % 4][0] - Math.floor(i / 4) * 16, x: grid[i % 4][1] * LANE, lane: grid[i % 4][1], v: 0,
      form: this.bike ? 'bike' : 'buggy', prevForm: this.bike ? 'bike' : 'buggy', air: 0, morph: 1, hearts: r.player ? 3 + this.up.heart : 3, shield: r.player ? this.up.shield : 0,
      boost: 0.35, boosting: false, braking: false, finished: false, finishTime: 0, place: i + 1,
      hitT: 0, danger: 0, derailT: 0, coins: 0, perfects: 0, hits: 0, wrecked: false, hop: 0, stunts: 0, stunt: null, bikeType: r.bikeType || 'sport',
      skipRate: 0, mind: r.ai ? { wrongT: 0, decided: -1, laneT: 0, err: 0 } : null,
    }));
    this.player = this.racers.find((r) => r.player) || null;
    this.started = false;
    this.rank();
  }

  // ---------------------------------------------------------------- layout
  placeObstacles() {
    const c = this.c, R = rng(this.seed * 3 + 1);
    this.obstacles = [];
    const nearBoundary = (d) => c.boundaries.some((b) => Math.abs(b.d - d) < 26) || this.ramps.some((r) => d > r.d - 40 && d < r.d + 30) || this.shortcuts.some((q) => d > q.d - 30 && d < q.d + 55);
    let d = 112;
    while (d < this.length - 40) {
      if (!nearBoundary(d) && terrainAt(c, d) !== STAIRS && terrainAt(c, d) !== GAP) {
        const t = terrainAt(c, d);
        const lanes = [-1, 0, 1];
        const block = d > 420 && R() < 0.35 ? 2 : 1;
        for (let k = 0; k < block; k++) {
          const lane = lanes.splice(Math.floor(R() * lanes.length), 1)[0];
          let kind = t === ROAD ? (R() < 0.6 ? 'rock' : 'log') : t === RAIL ? 'crate' : 'barrel';
          if (this.bike) { const br = c.bridge && c.bridge[idxAt(c, d)]; kind = br ? 'cone' : R() < 0.3 ? 'mud' : R() < 0.6 ? 'rock' : 'log'; }
          this.obstacles.push({ d, lane, terrain: t, kind, hit: new Set() });
        }
        d += 34 + R() * 22;
      } else d += 6;
    }
  }
  // jump ramps across the whole road, on straight stretches that are not bridges
  placeRamps() {
    const c = this.c;
    const cand = [];
    for (let d = 140; d < this.length - 90; d += 4) {
      let ok = true;
      for (let o = -24; o <= 30; o += 2) { const i = idxAt(c, d + o); if (Math.abs(c.k[i]) > 0.011 || (c.bridge && c.bridge[i])) { ok = false; break; } }
      if (ok) cand.push(d);
    }
    const want = Math.max(1, Math.round(this.length / 420));
    for (const d of cand) { if (this.ramps.length >= want) break; if (this.ramps.every((r) => Math.abs(r.d - d) > 220)) this.ramps.push({ d, need: 15.5, len: 16 }); }
    this.ramps.sort((a, b) => a.d - b.d);
  }
  // shortcut ramps: one lane only, just before a tight bend. Hit it fast enough and you fly over the corner
  placeShortcuts() {
    const c = this.c, R = rng(this.seed * 7 + 3), want = Math.max(1, Math.round(this.length / 480));
    const kAt = (d) => Math.abs(c.k[idxAt(c, d)]);
    for (let d = 110; d < this.length - 120 && this.shortcuts.length < want; d += 4) {
      let straight = true, tight = 0;
      for (let o = -22; o <= 2; o += 2) if (kAt(d + o) > 0.012) { straight = false; break; }
      if (!straight) continue;
      for (let o = 16; o <= 56; o += 2) tight = Math.max(tight, kAt(d + o));
      if (tight < 0.016) continue;
      if (this.ramps.some((r) => Math.abs(r.d - d) < 90) || this.shortcuts.some((q) => Math.abs(q.d - d) < 260)) continue;
      if (c.bridge && c.bridge[idxAt(c, d)]) continue;
      this.shortcuts.push({ d, lane: R() < 0.5 ? -1 : 1, need: 18.5, skip: 34 });
      d += 200;
    }
  }
  placeCoins() {
    const c = this.c, R = rng(this.seed * 7 + 3);
    this.coins = [];
    let d = 24, lane = 0;
    while (d < this.length - 20) {
      const blocked = (dd, ln) => this.obstacles.some((o) => o.lane === ln && dd > o.d - 14 && dd < o.d + 6);
      const opts = [-1, 0, 1].filter((ln) => !blocked(d, ln) && !blocked(d + 12, ln));
      if (opts.length) {
        lane = opts.includes(lane) && R() < 0.4 ? lane : opts[Math.floor(R() * opts.length)];
        for (let k = 0; k < 5; k++) this.coins.push({ d: d + k * 3, lane, taken: new Set() });
      }
      d += 26 + R() * 16;
    }
    // a line of coins in the air after each ramp, only reachable with a big jump
    for (const rp of this.ramps) for (let k = 0; k < 5; k++) this.coins.push({ d: rp.d + 5 + k * 2.6, lane: 0, taken: new Set(), air: true });
  }

  // ---------------------------------------------------------------- controls
  transform(r, form) {
    if (r.form === form || r.finished || r.wrecked) return false;
    const c = this.c;
    const nb = nextBoundary(c, r.d), here = terrainAt(c, r.d);
    const fitsNext = this.formFor(nb.to) === form && nb.d - r.d <= PERFECT_ZONE;
    // a switch just after crossing, while still wrong, is "late"
    const justCrossed = this.lastBoundaryDist(r) < 6 && this.formFor(here) === form;
    r.prevForm = r.form; r.form = form; r.morph = 0;
    let grade = 'ok';
    if (fitsNext) { grade = 'perfect'; r.perfects++; r.boost = Math.min(1, r.boost + 0.22); r.v += 1.6; }
    else if (justCrossed) grade = 'good';
    else if (FORM_FOR[here] !== form && !(this.formFor(nb.to) === form && nb.d - r.d < 40)) grade = 'wrong';
    this.events.push({ type: 'transform', r, form, grade });
    return true;
  }
  lastBoundaryDist(r) {
    const c = this.c, w = ((r.d % c.L) + c.L) % c.L;
    let best = 1e9;
    for (const b of c.boundaries) { const dd = w - b.d; if (dd >= 0 && dd < best) best = dd; }
    return best;
  }
  changeLane(r, dir) {
    if (r.finished || r.wrecked) return;
    if (this.bike && r.air > 0.2) { if (!r.stunt) { r.stunt = { t: 0, dir }; this.events.push({ type: 'stuntStart', r }); } return; }
    const nl = clamp(r.lane + dir, -1, 1);
    if (nl === r.lane) return;
    r.lane = nl;
    if (terrainAt(this.c, r.d) === RAIL && r.form === 'cart') r.hop = 1; // hop across to the next rail
    if (this.bike) r.hop = 0.35;
    this.events.push({ type: 'lane', r, dir });
  }

  // ---------------------------------------------------------------- simulation
  step(h, input) {
    const c = this.c;
    if (this.started) this.t += h;
    const p = this.player;
    if (p && input && !p.finished && !p.wrecked) { p.boosting = !!input.boost && p.boost > 0.02; p.braking = !!input.brake; }
    for (const r of this.racers) {
      if (r.mind && this.started) this.think(r, h);
      if (r.player && (r.finished || r.wrecked)) this.autopilot(r, h);
      this.move(r, h);
    }
    this.collide();
    this.rank();
  }

  move(r, h) {
    const c = this.c;
    const terr = terrainAt(c, r.d);
    r.morph = Math.min(1, r.morph + h / MORPH);
    r.hitT = Math.max(0, r.hitT - h);
    r.derailT = Math.max(0, r.derailT - h);
    r.hop = Math.max(0, r.hop - h * 3.2);
    if (!this.started) { r.v = 0; return; }
    // the strip just before a terrain change is a transition ramp: the next form already works there
    const nb = nextBoundary(c, r.d);
    const early = !this.bike && FORM_FOR[nb.to] === r.form && nb.d - r.d <= PERFECT_ZONE;
    const fit = this.formFor(terr) === r.form || early;
    let target = VMAX[r.form] * (early ? 0.96 : EFF[r.form][terr]);
    if (this.bike) target *= r.bikeType === 'chopper' ? 1.04 : r.bikeType === 'scooter' ? 0.98 : 1;
    if (r.mind) target *= r.ai.pace * this.catchUp(r);
    if (r.morph < 1) target *= 0.88;
    if (r.boosting && r.boost > 0) {
      target *= 1.34 + (r.player ? this.up.turbo * 0.05 : 0.05);
      r.boost = Math.max(0, r.boost - BOOST_DRAIN * h);
      if (r.boost <= 0) r.boosting = false;
    }
    if (r.derailT > 0 || r.hitT > 0.6) target = Math.min(target, 5);
    const wasAir = r.air > 0;
    r.air = Math.max(0, r.air - h);
    if (r.stunt) {
      r.stunt.t += h / 0.55;
      if (r.stunt.t >= 1) { r.stunts++; r.coins += 5; r.boost = Math.min(1, r.boost + 0.15); this.events.push({ type: 'stunt', r }); r.stunt = null; }
    }
    if (wasAir && r.air <= 0) {
      if (r.stunt) { r.stunt = null; r.v *= 0.55; this.events.push({ type: 'badland', r }); }
      else this.events.push({ type: 'land', r });
    }
    if (r.finished) target = Math.min(target, 9);
    if (r.wrecked) target = 0;
    let a = r.v < target ? Math.min(9, (target - r.v) * (fit ? 1.5 : 0.9) + 1.2) : (target - r.v) * (fit ? 1.1 : 3.2);
    if (r.braking && r.v > 3) a -= 13;
    if (terr !== WATER && terr !== STAIRS && terr !== GAP && r.air <= 0) {
      const i = idxAt(c, r.d), j = (i + 2) % c.N;
      a -= 9.81 * (this.bike ? 0.35 : 0.5) * (c.y[j] - c.y[i]) / (2 * c.ds);
    }
    r.v = clamp(r.v + a * h, 0, 30);
    // rail curves: a minecart going too fast wobbles, then jumps the rails
    if (terr === RAIL && r.form === 'cart' && r.derailT <= 0) {
      const lat = r.v * r.v * Math.abs(c.k[idxAt(c, r.d)]);
      if (lat > LAT_SAFE) r.danger = Math.min(1, r.danger + Math.min(1, (lat - LAT_SAFE) / 4) * h * 1.6);
      else r.danger = Math.max(0, r.danger - h * 0.7);
      if (r.danger >= 1) { r.danger = 0; r.derailT = 1.4; r.v = Math.min(r.v, 6); this.hurt(r, 'derail'); }
    } else if (this.bike && r.derailT <= 0 && r.air <= 0) {
      // a bike pushed too hard through a turn starts to slide, then goes down (it never leaves the road)
      const i = idxAt(c, r.d), lat = r.v * r.v * Math.abs(c.k[i]) - 9.81 * Math.tan(Math.abs(c.bank[i]));
      if (lat > BIKE_LAT) r.danger = Math.min(1, r.danger + Math.min(1, (lat - BIKE_LAT) / 6) * h * 1.0);
      else r.danger = Math.max(0, r.danger - h * 0.7);
      if (r.danger >= 1) { r.danger = 0; r.derailT = 1.4; r.v = Math.min(r.v, 6); this.hurt(r, 'slide'); }
    } else r.danger = Math.max(0, r.danger - h * 2);
    // lane
    const tx = r.lane * LANE;
    const ls = r.bikeType === 'dirt' ? 12 : r.bikeType === 'chopper' ? 7 : 10;
    r.x += clamp((tx - r.x) * 9, -ls, ls) * h;
    const prev = r.d;
    r.d += r.v * h;
    // obstacles and coins
    for (const rp of this.ramps) {
      if (rp.d <= prev || rp.d > r.d) continue;
      if (r.v >= rp.need) { r.air = 0.75 + Math.min(0.5, (r.v - rp.need) * 0.08); r.boost = Math.min(1, r.boost + 0.2); this.events.push({ type: 'jump', r, big: true }); }
      else { r.air = 0.3; this.events.push({ type: 'jump', r, big: false }); }
    }
    for (const sc of this.shortcuts) {
      if (sc.d <= prev || sc.d > r.d || r.air > 0.1 || Math.abs(r.x - sc.lane * LANE) > 1.5) continue;
      if (r.v >= sc.need) { r.air = 1.15; r.skipRate = sc.skip / 1.15; r.boost = Math.min(1, r.boost + 0.15); this.events.push({ type: 'shortcut', r, ok: true }); }
      else { r.air = 0.35; this.events.push({ type: 'shortcut', r, ok: false }); }
    }
    if (r.skipRate) { if (r.air > 0) r.d += r.skipRate * h; else r.skipRate = 0; }
    for (const o of this.obstacles) {
      if (o.d <= prev || o.d > r.d || o.hit.has(r.id) || r.air > 0.15) continue;
      if (Math.abs(r.x - o.lane * LANE) < 1.55) {
        o.hit.add(r.id);
        if (o.kind === 'mud') { if (r.bikeType !== 'dirt') { r.v *= 0.6; this.events.push({ type: 'mud', r }); } continue; }
        r.v *= 0.35; r.hitT = 1.0; this.hurt(r, o.kind);
      }
    }
    const reach = 1.4 + (r.player ? this.up.magnet * 0.55 : 0);
    for (const k of this.coins) {
      if (k.taken.has(r.id) || k.d <= prev - 0.5 || k.d > r.d + 0.5) continue;
      if (k.air && r.air < 0.3) continue;
      if (Math.abs(r.x - k.lane * LANE) < reach) { k.taken.add(r.id); r.coins++; r.boost = Math.min(1, r.boost + 0.045 * (r.bikeType === 'scooter' ? 1.4 : 1)); this.events.push({ type: 'coin', r, k }); }
    }
    if (terr === GAP && r.form !== 'glider' && !r.fell) { r.fell = true; this.events.push({ type: 'fall', r }); }
    if (terr !== GAP) r.fell = false;
    // terrain change events
    const tPrev = terrainAt(c, prev);
    if (tPrev !== terr) this.events.push({ type: 'enter', r, terrain: terr, fit });
    if (!r.finished && r.d >= this.length) {
      r.finished = true; r.finishTime = this.t - (r.d - this.length) / Math.max(r.v, 1);
      r.boosting = false; r.braking = false;
      this.events.push({ type: 'finish', r });
    }
  }
  hurt(r, kind) {
    if (r.shield > 0) { r.shield--; this.events.push({ type: 'shield', r, kind }); return; }
    r.hits++;
    if (r.player) r.hearts--;
    this.events.push({ type: 'hit', r, kind });
    if (r.player && r.hearts <= 0 && !r.finished) { r.wrecked = true; r.boosting = false; this.events.push({ type: 'wrecked', r }); }
  }
  // gentle catch-up so the pack stays together (AI only, a few percent)
  catchUp(r) {
    const p = this.player;
    if (!p || p.finished || p.wrecked) return 1;
    return 1 + clamp((p.d - r.d) / 120, r.boss ? -0.035 : -0.1, 0.06);
  }
  collide() {
    const rs = this.racers;
    for (let i = 0; i < rs.length; i++) for (let j = i + 1; j < rs.length; j++) {
      const a = rs[i], b = rs[j];
      if (Math.abs(a.d - b.d) > 2.6 || Math.abs(a.x - b.x) > 1.5) continue;
      const [back, front] = a.d < b.d ? [a, b] : [b, a];
      if (back.v > front.v) { back.v = Math.max(0, front.v - 0.4); }
      const push = (back.x <= front.x ? -1 : 1) * 0.08;
      back.x += push; front.x -= push * 0.5;
      if (!back.bumpT || this.t - back.bumpT > 0.8) { back.bumpT = this.t; this.events.push({ type: 'bump', r: back, other: front }); }
    }
  }
  rank() {
    const order = [...this.racers].sort((a, b) => {
      if (a.finished && b.finished) return a.finishTime - b.finishTime;
      if (a.finished !== b.finished) return a.finished ? -1 : 1;
      if (a.wrecked !== b.wrecked) return a.wrecked ? 1 : -1;
      return b.d - a.d;
    });
    order.forEach((r, i) => { r.place = i + 1; });
    this.order = order;
  }

  // ---------------------------------------------------------------- AI
  think(r, h) {
    const c = this.c, m = r.mind, ai = r.ai;
    if (r.finished) { r.boosting = false; r.braking = false; return; }
    const here = terrainAt(c, r.d), nb = nextBoundary(c, r.d);
    const want = this.formFor(here);
    if (this.bike) { this.thinkBike(r, h); return; }
    // plan the switch for the coming terrain change, a little before it
    if (m.decided !== Math.round(nb.d)) {
      if (m.lead === undefined) m.lead = ai.lead[0] + this.rand() * (ai.lead[1] - ai.lead[0]);
      if (nb.d - r.d < Math.max(3, r.v * m.lead)) {
        m.decided = Math.round(nb.d); m.lead = undefined;
        let f = FORM_FOR[nb.to];
        if (this.rand() < ai.mistake) { const others = FORMS.filter((x) => x !== f); f = others[Math.floor(this.rand() * others.length)]; }
        this.transform(r, f);
      }
    }
    // noticed it is in the wrong form: fix it after its reaction time
    if (r.form !== want && !(FORM_FOR[nb.to] === r.form && nb.d - r.d < PERFECT_ZONE + 6)) {
      m.wrongT += h;
      if (m.wrongT > ai.react) { this.transform(r, want); m.wrongT = 0; }
    } else m.wrongT = 0;
    // lanes: look ahead for obstacles and coins, re-think every reaction period
    m.laneT -= h;
    if (m.laneT <= 0) {
      m.laneT = ai.react * (0.6 + this.rand() * 0.8);
      const see = 18 + r.v * 1.6 * ai.laneSkill;
      const score = (ln) => {
        let s = 0;
        for (const o of this.obstacles) if (o.lane === ln && o.d > r.d && o.d - r.d < see) s -= 100 / (1 + (o.d - r.d) * 0.05);
        for (const k of this.coins) if (!k.taken.has(r.id) && k.lane === ln && k.d > r.d && k.d - r.d < see) s += 3;
        for (const o of this.racers) if (o !== r && o.lane === ln && o.d > r.d && o.d - r.d < 7 && o.v < r.v) s -= 20;
        return s - Math.abs(ln - r.lane) * 2;
      };
      let best = r.lane, bs = -1e9;
      for (const ln of [r.lane - 1, r.lane, r.lane + 1]) {
        if (ln < -1 || ln > 1) continue;
        const s = score(ln) + (this.rand() > ai.laneSkill ? (this.rand() - 0.5) * 60 : 0);
        if (s > bs) { bs = s; best = ln; }
      }
      if (best !== r.lane) this.changeLane(r, best - r.lane);
      m.err = (this.rand() - 0.5) * (1 - ai.brake) * 0.5;
    }
    // brake for tight rail curves, boost on safe stretches
    let safe = 99;
    if (r.form === 'cart') {
      for (let dd = 4; dd < 46; dd += 3) {
        if (terrainAt(c, r.d + dd) !== RAIL) continue;
        const k = Math.abs(c.k[idxAt(c, r.d + dd)]);
        if (k > 1e-4) safe = Math.min(safe, Math.sqrt(LAT_SAFE / k));
      }
    }
    r.braking = r.v > safe * (1.02 + m.err) && this.rand() < ai.brake + 0.3;
    const fitNow = r.form === want;
    r.boosting = !r.braking && fitNow && r.morph >= 1 && r.boost > 0.25 && r.v * 1.3 < safe && this.rand() < ai.boost * h * 30 ? true : (r.boosting && r.boost > 0.05 && fitNow && r.v < safe);
  }
  thinkBike(r, h) {
    const c = this.c, m = r.mind, ai = r.ai;
    const sc = this.shortcuts.find((q) => q.d > r.d && q.d - r.d < 70);
    if (sc && m.scD !== sc.d) { m.scD = sc.d; m.scTake = this.rand() < ai.laneSkill * 0.6 && r.boost > 0.2; if (m.scTake) m.laneT = 0; }
    const goSc = sc && m.scTake;
    m.laneT -= h;
    if (m.laneT <= 0) {
      m.laneT = ai.react * (0.6 + this.rand() * 0.8);
      const see = 18 + r.v * 1.6 * ai.laneSkill;
      const score = (ln) => {
        let s = 0;
        for (const o of this.obstacles) if (o.lane === ln && o.d > r.d && o.d - r.d < see) s -= (o.kind === 'mud' ? 40 : 100) / (1 + (o.d - r.d) * 0.05);
        for (const k of this.coins) if (!k.air && !k.taken.has(r.id) && k.lane === ln && k.d > r.d && k.d - r.d < see) s += 3;
        for (const o of this.racers) if (o !== r && o.lane === ln && o.d > r.d && o.d - r.d < 7 && o.v < r.v) s -= 20;
        return s - Math.abs(ln - r.lane) * 2 + (goSc && ln === sc.lane ? 80 : 0);
      };
      let best = r.lane, bs = -1e9;
      for (const ln of [r.lane - 1, r.lane, r.lane + 1]) {
        if (ln < -1 || ln > 1) continue;
        const s = score(ln) + (this.rand() > ai.laneSkill ? (this.rand() - 0.5) * 60 : 0);
        if (s > bs) { bs = s; best = ln; }
      }
      if (best !== r.lane) this.changeLane(r, best - r.lane);
      m.err = (this.rand() - 0.5) * (1 - ai.brake) * 0.5;
    }
    let safe = 99;
    for (let dd = 4; dd < 52; dd += 3) {
      const i = idxAt(c, r.d + dd), k = Math.abs(c.k[i]);
      if (k > 1e-4) safe = Math.min(safe, Math.sqrt((BIKE_LAT + 9.81 * Math.tan(Math.abs(c.bank[i]))) / k));
    }
    if (r.air > 0.6 && !r.stunt && this.rand() < ai.boost * h * 6) this.changeLane(r, this.rand() < 0.5 ? -1 : 1);
    const ramp = this.ramps.find((rp) => rp.d > r.d && rp.d - r.d < 60);
    r.braking = r.v > safe * (1.02 + m.err) && this.rand() < ai.brake + 0.3;
    const wantRamp = ramp && r.v < ramp.need + 1 && this.rand() < ai.boost + 0.2;
    if (goSc) { r.braking = false; r.boosting = r.boost > 0.02 && r.v < sc.need + 2; return; }
    r.boosting = !r.braking && r.boost > 0.05 && (wantRamp || (r.boost > 0.25 && r.v * 1.3 < safe && this.rand() < ai.boost * h * 30) || (r.boosting && r.v < safe));
  }
  // after the player finishes (or wrecks), drive their racer sensibly
  autopilot(r, h) {
    const want = this.formFor(terrainAt(this.c, r.d));
    if (r.form !== want && r.morph >= 1) this.transform(r, want);
    r.boosting = false; r.braking = false;
  }
  takeEvents() { const e = this.events; this.events = []; return e; }
}
