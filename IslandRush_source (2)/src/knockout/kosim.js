// Island Knockout simulation: free movement platforming for players and bots alike.
// Pure JS (no three.js) so whole matches can be simulated and tested headless.

export const KO = {
  R: 0.42, HEIGHT: 1.55, G: 28, MAXV: 7.6, ACC: 60, FRICTION: 46, AIR_ACC: 22,
  JUMP: 10.6, COYOTE: 0.12, BUFFER: 0.15, DIVE_H: 10.5, DIVE_UP: 3.2, DIVE_GROUND_UP: 4.6, RECOVER: 0.38,
  STEP_UP: 0.45, KNOCK: 9.5, STUN: 0.55, RESPAWN: 1.1, GHOST: 1.0,
};
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
// three.js convention: rotation.y = yaw turns local (x, z) into (x cos + z sin, -x sin + z cos)
const rot = (x, z, yaw) => { const c = Math.cos(yaw), s = Math.sin(yaw); return [x * c + z * s, -x * s + z * c]; };
const unrot = (x, z, yaw) => rot(x, z, -yaw);

// door opening curve over one period: shut, swing open, stay open, swing shut
function doorOpen(t, period) {
  const u = ((t % period) + period) % period / period;
  if (u < 0.3) return 0;
  if (u < 0.42) return (u - 0.3) / 0.12;
  if (u < 0.85) return 1;
  if (u < 0.97) return 1 - (u - 0.85) / 0.12;
  return 0;
}

export class KORound {
  constructor(course, entrants, opts = {}) {
    this.c = course;
    this.t = 0; this.step = 0; this.started = false; this.over = false;
    this.rand = rng(opts.seed || 1);
    this.events = [];
    this.colliders = course.colliders.map((c, i) => ({ ...c, id: i, tile: c.tile ? { ...c.tile } : null, pose: { x: c.x, y: c.y, z: c.z, yaw: c.yaw }, prev: { x: c.x, y: c.y, z: c.z, yaw: c.yaw }, gone: false }));
    for (const c of this.colliders) { c.br = Math.hypot(c.hx, c.hz) + (c.move && c.move.type === 'osc' ? c.move.amp : 0) + 1; this.poseAt(c, 0, c.pose); this.poseAt(c, 0, c.prev); }
    this.geysers = (course.geysers || []).map((g, i) => ({ ...g, id: i, state: 'idle', u: 0 }));
    this.racers = entrants.map((e, i) => this.makeRacer(e, i));
    this.place(); this.qualified = []; this.eliminated = [];
    this.autoT = 0;
  }
  makeRacer(e, i) {
    return {
      ...e, idx: i, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, facing: 0, ground: null, coyote: 0, jumpBuf: 0, diving: false, diveUsed: false, recover: 0, stun: 0,
      fallen: 0, ghost: 0, cp: 0, bestZ: -1e9, bestZT: 0, finished: false, finishT: 0, out: false, outStep: 0, lastGroundT: 0, lastGroundY: 0, air: 0,
      input: { mx: 0, mz: 0, jump: false, dive: false }, prevJump: false, prevDive: false,
      bot: e.bot ? { ...e.bot, ni: 1, route: null, holdT: 0, stuckT: 0, lastBest: -1e9, think: 0, door: -1, jitter: 0, tgt: null } : null,
    };
  }
  // ---------------------------------------------------------------- moving things
  poseAt(c, t, out) {
    const m = c.move;
    if (!m) { out.x = c.x; out.y = c.y; out.z = c.z; out.yaw = c.yaw; }
    else if (m.type === 'osc') { const s = Math.sin(m.w * t + m.ph) * m.amp; out.x = c.x + m.ax * s; out.y = c.y + m.ay * s; out.z = c.z + m.az * s; out.yaw = c.yaw; }
    else if (m.type === 'spin') { const yaw = m.ph + m.w * t; const [ox, oz] = rot(m.off, 0, yaw); out.x = m.px + ox; out.z = m.pz + oz; out.y = c.y; out.yaw = yaw; }
    else if (m.type === 'door') { const yaw = -Math.PI / 2 * doorOpen(t + m.ph, m.period); const [ox, oz] = rot(-m.len, 0, yaw); out.x = m.hx + ox; out.z = m.hz + oz; out.y = c.y; out.yaw = yaw; }
    if (c.tile && c.tile.state === 2) out.y = c.y - Math.min(40, 0.5 * 18 * c.tile.t * c.tile.t);
    return out;
  }
  doorInfo(k) {
    const d = this.colliders.filter((c) => c.hazard === 'door')[k];
    const m = d.move, now = doorOpen(this.t + m.ph, m.period);
    let stay = 0; // how long it stays fully open from now
    if (now >= 1) { for (let s = 0; s < 3; s += 0.05) { if (doorOpen(this.t + s + m.ph, m.period) < 1) break; stay = s; } }
    let until = 0; // how long until it is fully open
    if (now < 1) { for (let s = 0; s < m.period; s += 0.05) { if (doorOpen(this.t + s + m.ph, m.period) >= 1) { until = s; break; } } }
    return { open: now, stay, until, x: m.hx - 1.5, z: m.hz };
  }
  geyserSafeAt(x, z, ahead) {
    for (const g of this.geysers) {
      if (Math.hypot(g.x - x, g.z - z) > g.r + 2.5) continue;
      if (g.state === 'blow' || g.state === 'warn') return false;
      // will it start within `ahead` seconds?
      const u = this.geyserPhase(g, this.t + ahead);
      if (u.state !== 'idle') return false;
    }
    return true;
  }
  geyserPhase(g, t) {
    const u = (((t + g.ph) % g.period) + g.period) % g.period;
    const idle = g.period - g.warn - g.blow;
    return u < idle ? { state: 'idle', u } : u < idle + g.warn ? { state: 'warn', u: (u - idle) / g.warn } : { state: 'blow', u: (u - idle - g.warn) / g.blow };
  }
  // ---------------------------------------------------------------- start positions
  place() {
    const c = this.c;
    this.racers.forEach((r, i) => {
      if (c.spawns) { const s = c.spawns[i % c.spawns.length]; r.x = s[0]; r.y = s[1]; r.z = s[2]; r.facing = Math.atan2(-s[0], -s[2]); }
      else {
        const g = c.grid, col = i % g.cols, row = Math.floor(i / g.cols);
        const rows = Math.ceil(this.racers.length / g.cols); r.x = (col - (g.cols - 1) / 2) * g.dx; r.z = g.z + (rows - 1 - row) * g.dz; r.y = g.top; r.facing = 0;
      }
      r.vx = r.vy = r.vz = 0; r.ground = null;
      r.bestZ = r.z; r.bestZT = 0;
    });
  }
  // ---------------------------------------------------------------- collision queries
  local(c, x, z) { const [lx, lz] = unrot(x - c.pose.x, z - c.pose.z, c.pose.yaw); return [lx, lz]; }
  topAt(c, lz) {
    if (c.kind === 'ramp') { const u = clamp((lz + c.hz) / (2 * c.hz), 0, 1); return c.y0 + (c.y1 - c.y0) * u + (c.pose.y - c.y); }
    return c.pose.y + c.hy;
  }
  bottomOf(c) { return c.pose.y - c.hy; }
  solid(c) { return !c.gone && !(c.tile && c.tile.state === 2); }
  // highest walkable top under (x, z) no higher than yMax
  groundAt(x, z, yMax, margin = 0) {
    let best = -1e9, bc = null;
    for (const c of this.colliders) {
      if (!this.solid(c) || c.noStand) continue;
      if (Math.abs(x - c.pose.x) > c.br || Math.abs(z - c.pose.z) > c.br) continue;
      const [lx, lz] = this.local(c, x, z);
      if (Math.abs(lx) > c.hx + margin || Math.abs(lz) > c.hz + margin) continue;
      const top = this.topAt(c, lz);
      if (top <= yMax && top > best) { best = top; bc = c; }
    }
    return bc ? { y: best, c: bc } : null;
  }

  // ---------------------------------------------------------------- the step
  update(h) {
    if (this.over) return;
    this.step++;
    if (this.started) this.t += h;
    const t = this.started ? this.t : 0;
    for (const c of this.colliders) {
      c.prev.x = c.pose.x; c.prev.y = c.pose.y; c.prev.z = c.pose.z; c.prev.yaw = c.pose.yaw;
      if (c.tile && c.tile.state) { c.tile.t += h; if (c.tile.state === 1 && c.tile.t >= this.c.flash) { c.tile.state = 2; c.tile.t = 0; this.events.push({ type: 'tileDrop', c }); } if (c.tile.state === 2 && c.tile.t > 3) c.gone = true; }
      this.poseAt(c, t, c.pose);
    }
    for (const g of this.geysers) {
      const p = this.geyserPhase(g, t);
      if (p.state !== g.state) { g.state = p.state; if (this.started) this.events.push({ type: p.state === 'warn' ? 'geyserWarn' : p.state === 'blow' ? 'geyserBlow' : 'geyserEnd', g }); }
      g.u = p.u;
    }
    if (this.c.kind === 'survival' && this.started) this.autoCollapse(h);
    for (const r of this.racers) {
      if (r.out) continue;
      if (r.bot && this.started && !r.finished) this.think(r, h);
      this.move(r, h);
    }
    this.pushRacers();
    this.rules();
  }
  autoCollapse(h) {
    if (this.t < this.c.autoAfter) return;
    this.autoT -= h;
    if (this.autoT > 0) return;
    this.autoT = Math.max(0.12, 0.6 - (this.t - this.c.autoAfter) * 0.02);
    const live = this.colliders.filter((c) => c.tile && c.tile.state === 0);
    if (live.length) this.trigger(live[Math.floor(this.rand() * live.length)]);
  }
  trigger(c) {
    // the spawn tiles get a short grace period, so nobody starts the final on a tile that is already flashing
    if (c.tile && c.tile.state === 0 && this.t >= (this.c.grace ?? 3)) { c.tile.state = 1; c.tile.t = 0; this.events.push({ type: 'tileFlash', c }); }
  }

  move(r, h) {
    const K = KO;
    if (r.fallen > 0) { r.fallen -= h; if (r.fallen <= 0) this.respawn(r); return; }
    r.ghost = Math.max(0, r.ghost - h);
    r.stun = Math.max(0, r.stun - h);
    r.recover = Math.max(0, r.recover - h);
    const inp = this.started && !r.finished ? r.input : { mx: 0, mz: 0, jump: false, dive: false };
    // edge-triggered buttons
    if (inp.jump && !r.prevJump) r.jumpBuf = K.BUFFER;
    const divePress = inp.dive && !r.prevDive;
    r.prevJump = inp.jump; r.prevDive = inp.dive;
    r.jumpBuf = Math.max(0, r.jumpBuf - h);
    // carried by whatever we stand on
    if (r.ground) {
      const c = r.ground;
      const [lx, lz] = unrot(r.x - c.prev.x, r.z - c.prev.z, c.prev.yaw);
      const [wx, wz] = rot(lx, lz, c.pose.yaw);
      const nx = c.pose.x + wx, nz = c.pose.z + wz;
      r.x = nx; r.z = nz; r.facing += c.pose.yaw - c.prev.yaw;
      r.y += c.pose.y - c.prev.y;
    }
    let mx = inp.mx, mz = inp.mz;
    const ml = Math.hypot(mx, mz);
    if (ml > 1) { mx /= ml; mz /= ml; }
    const control = r.stun > 0 ? 0 : 1;
    const grounded = !!r.ground;
    if (grounded) { r.coyote = K.COYOTE; r.diveUsed = false; } else r.coyote = Math.max(0, r.coyote - h);
    // horizontal movement
    const maxV = K.MAXV * (r.recover > 0 ? 0.35 : 1);
    if (grounded && !r.diving) {
      const tx = mx * maxV * control, tz = mz * maxV * control;
      const a = (ml > 0.05 && control ? K.ACC : K.FRICTION) * h;
      const dx = tx - r.vx, dz = tz - r.vz, dl = Math.hypot(dx, dz);
      if (dl > a) { r.vx += dx / dl * a; r.vz += dz / dl * a; } else { r.vx = tx; r.vz = tz; }
    } else if (control) {
      // air steering: pull towards the wish direction but keep momentum from dives and knocks
      const a = (r.diving ? 6 : K.AIR_ACC) * h;
      const tx = mx * K.MAXV, tz = mz * K.MAXV;
      const sp = Math.hypot(r.vx, r.vz);
      if (ml > 0.05) {
        const dx = tx - r.vx, dz = tz - r.vz, dl = Math.hypot(dx, dz);
        if (dl > 1e-4) { r.vx += dx / dl * Math.min(a, dl); r.vz += dz / dl * Math.min(a, dl); }
        const ns = Math.hypot(r.vx, r.vz), cap = Math.max(K.MAXV, sp);
        if (ns > cap) { r.vx *= cap / ns; r.vz *= cap / ns; }
      }
    }
    // jump (buffered, with coyote time)
    if (r.jumpBuf > 0 && r.coyote > 0 && control && !r.diving && r.recover <= 0.1) {
      r.vy = K.JUMP; r.ground = null; r.coyote = 0; r.jumpBuf = 0;
      this.events.push({ type: 'jump', r });
    }
    // dive: a burst forward, once per airtime
    if (divePress && control && !r.diving && !r.diveUsed) {
      let dx = mx, dz = mz;
      if (Math.hypot(dx, dz) < 0.2) { dx = Math.sin(r.facing); dz = Math.cos(r.facing); }
      const l = Math.hypot(dx, dz);
      r.vx = dx / l * K.DIVE_H; r.vz = dz / l * K.DIVE_H;
      r.vy = r.ground ? K.DIVE_GROUND_UP : Math.max(r.vy, K.DIVE_UP);
      r.ground = null; r.diving = true; r.diveUsed = true; r.coyote = 0;
      this.events.push({ type: 'dive', r });
    }
    if (!r.ground) r.vy = Math.max(-34, r.vy - K.G * h);
    const px = r.x, py = r.y, pz = r.z;
    r.x += r.vx * h; r.y += r.vy * h; r.z += r.vz * h;
    if (!r.ground) r.air += h;
    this.collide(r, px, py, pz, h);
    // face where we are going
    const sp = Math.hypot(r.vx, r.vz);
    if (sp > 0.6 && r.stun <= 0) { const want = Math.atan2(r.vx, r.vz); let d = want - r.facing; d = Math.atan2(Math.sin(d), Math.cos(d)); r.facing += d * Math.min(1, h * 14); }
    // progress and checkpoints, only from solid footing
    if (r.ground && !r.ground.noStand) {
      r.lastGroundT = this.t; r.lastGroundY = r.y;
      if (r.z > r.bestZ + 0.01) { r.bestZ = r.z; r.bestZT = this.t; }
      const cps = this.c.checkpoints;
      if (cps) for (let k = r.cp + 1; k < cps.length; k++) if (r.z >= cps[k].z && r.y > cps[k].y - 1.5) r.cp = k;
      if (r.ground.tile && this.started) this.trigger(r.ground);
    }
    if (r.y < this.c.killY) this.fall(r);
  }
  collide(r, px, py, pz, h) {
    const K = KO, wasGround = r.ground;
    r.ground = null;
    let landed = null, landY = -1e9;
    for (const c of this.colliders) {
      if (!this.solid(c)) continue;
      if (Math.abs(r.x - c.pose.x) > c.br + 1 || Math.abs(r.z - c.pose.z) > c.br + 1) continue;
      let [lx, lz] = this.local(c, r.x, r.z);
      // closest point of the box footprint to the racer's centre
      const qx = clamp(lx, -c.hx, c.hx), qz = clamp(lz, -c.hz, c.hz);
      const ddx = lx - qx, ddz = lz - qz, d2 = ddx * ddx + ddz * ddz;
      if (d2 >= K.R * K.R) continue;
      const top = this.topAt(c, qz), bottom = this.bottomOf(c);
      const feet = r.y, head = r.y + K.HEIGHT;
      // standing: centre over the footprint (a little lip at the edges)
      const over = Math.abs(lx) <= c.hx + K.R * 0.5 && Math.abs(lz) <= c.hz + K.R * 0.5;
      if (c.hazard) {
        if (feet < top + 0.05 && head > bottom) this.knock(r, c, lx, lz, h);
        continue;
      }
      if (!c.noStand && over && r.vy <= 0.5 && feet <= top + 0.02 && (feet >= top - K.STEP_UP || py >= top - 0.05 - (c.pose.y - c.prev.y))) {
        if (top > landY) { landY = top; landed = c; }
        continue;
      }
      if (feet >= top - 0.02 || head <= bottom) continue;
      if (r.vy > 0 && py + K.HEIGHT <= bottom + 0.05) { r.y = bottom - K.HEIGHT - 0.01; r.vy = 0; continue; } // bonk the underside
      // side push: out along the shortest way
      let nx, nz, pen;
      if (d2 > 1e-8) { const d = Math.sqrt(d2); nx = ddx / d; nz = ddz / d; pen = K.R - d; }
      else { // centre inside the footprint
        const ex = c.hx - Math.abs(lx), ez = c.hz - Math.abs(lz);
        if (ex < ez) { nx = Math.sign(lx) || 1; nz = 0; pen = ex + K.R; } else { nx = 0; nz = Math.sign(lz) || 1; pen = ez + K.R; }
      }
      lx += nx * pen; lz += nz * pen;
      const [wx, wz] = rot(lx, lz, c.pose.yaw);
      r.x = c.pose.x + wx; r.z = c.pose.z + wz;
      const [wnx, wnz] = rot(nx, nz, c.pose.yaw);
      const vn = r.vx * wnx + r.vz * wnz;
      if (vn < 0) { r.vx -= vn * wnx; r.vz -= vn * wnz; }
      // a moving wall shoves you along with it
      if (c.move) { const pvx = (c.pose.x - c.prev.x) / h, pvz = (c.pose.z - c.prev.z) / h; const pv = pvx * wnx + pvz * wnz; if (pv > 0) { r.vx += wnx * pv; r.vz += wnz * pv; } }
    }
    if (landed) {
      const impact = r.vy;
      r.y = landY; r.vy = 0; r.ground = landed;
      if (!wasGround) {
        if (r.diving) { r.diving = false; r.recover = K.RECOVER; r.vx *= 0.55; r.vz *= 0.55; }
        else if (impact < -17) r.recover = 0.14;
        this.events.push({ type: 'land', r, hard: impact < -14, air: r.air });
        r.air = 0;
      }
    }
  }
  knock(r, c, lx, lz, h) {
    if (r.stun > 0.25 || r.ghost > 0) return;
    // the velocity of the bit of the obstacle that hit us
    const [wx, wz] = rot(lx, lz, c.prev.yaw);
    const ox = c.prev.x + wx, oz = c.prev.z + wz;
    const [nwx, nwz] = rot(lx, lz, c.pose.yaw);
    const nx = c.pose.x + nwx, nz = c.pose.z + nwz;
    let vx = (nx - ox) / h, vz = (nz - oz) / h, l = Math.hypot(vx, vz);
    if (l < 0.5) { // a still door or pole: bounce off it
      const [ax, az] = rot(Math.sign(lx) * (Math.abs(lx) > c.hx ? 1 : 0), Math.sign(lz) * (Math.abs(lz) > c.hz ? 1 : 0), c.pose.yaw);
      vx = ax || -r.vx; vz = az || -r.vz; l = Math.hypot(vx, vz) || 1;
    }
    const s = KO.KNOCK * (c.hazard === 'door' ? 0.8 : 1);
    r.vx = vx / l * s; r.vz = vz / l * s; r.vy = 6.5;
    r.ground = null; r.stun = KO.STUN; r.diving = false;
    this.events.push({ type: 'knock', r, c });
  }
  pushRacers() {
    const L = this.racers, R2 = KO.R * 2;
    for (let i = 0; i < L.length; i++) {
      const a = L[i];
      if (a.out || a.fallen > 0 || a.ghost > 0) continue;
      for (let j = i + 1; j < L.length; j++) {
        const b = L[j];
        if (b.out || b.fallen > 0 || b.ghost > 0 || Math.abs(a.y - b.y) > KO.HEIGHT) continue;
        const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz);
        if (d >= R2 || d < 1e-5) continue;
        const nx = dx / d, nz = dz / d, p = (R2 - d) / 2;
        a.x -= nx * p; a.z -= nz * p; b.x += nx * p; b.z += nz * p;
        // a diving racer bowls the other one over
        for (const [m, o, s] of [[a, b, 1], [b, a, -1]]) if (m.diving && o.stun <= 0) { o.vx = nx * s * 6; o.vz = nz * s * 6; o.vy = 4; o.ground = null; o.stun = 0.35; this.events.push({ type: 'bump', r: o }); }
      }
    }
  }
  geyserBlast(r) {
    if (r.blastT > this.t) return;
    for (const g of this.geysers) {
      if (g.state !== 'blow' || g.u > 0.7) continue;
      if (Math.hypot(r.x - g.x, r.z - g.z) > g.r || r.y < g.top - 0.5 || r.y > g.top + 6) continue;
      const a = Math.atan2(r.x - g.x, r.z - g.z) || 0;
      r.vy = 15; r.vx = Math.sin(a) * 3 - 0; r.vz = Math.cos(a) * 3 - 4.5;
      r.ground = null; r.stun = 0.7; r.diving = false; r.blastT = this.t + 1.2;
      this.events.push({ type: 'blast', r, g });
      return;
    }
  }
  fall(r) {
    if (r.fallen > 0) return;
    this.events.push({ type: 'splash', r });
    if (this.c.kind === 'survival') { this.eliminate(r); return; }
    r.fallen = KO.RESPAWN; r.vx = r.vy = r.vz = 0; r.ground = null;
  }
  respawn(r) {
    const cp = this.c.checkpoints[r.cp];
    const slot = (r.idx * 7) % 9;
    r.x = cp.x + ((slot % 5) - 2) * (cp.w / 5); r.z = cp.zSpawn + Math.floor(slot / 5) * 1.2 - 0.6;
    const g = this.groundAt(r.x, r.z, cp.y + 3);
    r.y = g ? g.y : cp.y; r.vx = r.vy = r.vz = 0; r.ground = null; r.facing = 0;
    r.stun = 0; r.diving = false; r.recover = 0; r.ghost = KO.GHOST;
    if (r.bot) { r.bot.ni = this.nodeAfter(r.bot.route, r.z); r.bot.holdT = 0; r.bot.stuckT = 0; }
    this.events.push({ type: 'respawn', r });
  }
  eliminate(r) {
    r.out = true; r.outStep = this.step; r.outT = this.t;
    this.eliminated.push(r);
    this.events.push({ type: 'out', r });
  }
  // ---------------------------------------------------------------- qualification and the end of a round
  rules() {
    const c = this.c;
    if (!this.started) return;
    for (const r of this.racers) if (!r.out) this.geyserBlast(r);
    if (c.kind === 'race') {
      for (const r of this.racers) {
        if (r.finished || r.out || r.fallen > 0) continue;
        if (r.z >= c.finishZ && r.y > c.checkpoints[c.checkpoints.length - 1].y - 1.5) {
          r.finished = true; r.finishT = this.t; this.qualified.push(r);
          this.events.push({ type: 'qualify', r, place: this.qualified.length });
        }
      }
      if (this.qualified.length >= c.quota) this.finishRound('full');
      else if (c.timeout && this.t >= c.timeout) this.finishRound('timeout');
    } else {
      const alive = this.racers.filter((r) => !r.out);
      if (alive.length <= 1) this.finishRound('last');
    }
  }
  // ranking of everyone still racing, by valid progress: checkpoint, then furthest point reached on solid
  // ground, then who got there first, then entry order (a stable tie-break)
  progressOrder(list) {
    return [...list].sort((a, b) => (b.cp - a.cp) || (b.bestZ - a.bestZ) || (a.bestZT - b.bestZT) || (a.idx - b.idx));
  }
  finishRound(why) {
    this.over = true; this.why = why;
    const c = this.c;
    if (c.kind === 'race') {
      if (why === 'timeout') {
        const rest = this.progressOrder(this.racers.filter((r) => !r.finished && !r.out));
        for (const r of rest) { if (this.qualified.length >= c.quota) break; r.finished = true; r.byProgress = true; this.qualified.push(r); this.events.push({ type: 'qualify', r, place: this.qualified.length, late: true }); }
      }
      for (const r of this.racers) if (!r.finished && !r.out) this.eliminate(r);
      this.standings = [...this.qualified, ...this.progressOrder(this.racers.filter((r) => !this.qualified.includes(r)))];
    } else {
      // last one standing. If the last racers all drop in the same step, the one who stood on solid
      // ground most recently wins, then the one who stood highest, then entry order.
      const alive = this.racers.filter((r) => !r.out);
      let winner = alive[0] || null;
      if (!winner) {
        const lastStep = Math.max(...this.racers.map((r) => r.outStep));
        const tied = this.racers.filter((r) => r.outStep === lastStep);
        tied.sort((a, b) => (b.lastGroundT - a.lastGroundT) || (b.lastGroundY - a.lastGroundY) || (a.idx - b.idx));
        winner = tied[0]; this.tie = tied.length > 1;
      }
      this.winner = winner;
      const outOrder = [...this.racers].filter((r) => r !== winner).sort((a, b) => (b.outStep - a.outStep) || (b.lastGroundT - a.lastGroundT) || (a.idx - b.idx));
      this.standings = [winner, ...outOrder];
      this.qualified = [winner];
    }
    this.events.push({ type: 'roundOver', why });
  }
  takeEvents() { const e = this.events; this.events = []; return e; }

  // ---------------------------------------------------------------- bots: same controls as a player
  nodeAfter(route, z) {
    if (!route) return 0;
    for (let i = 0; i < route.length; i++) if (route[i][1] > z + 0.5) return i;
    return route.length - 1;
  }
  nodePos(n) {
    const o = n[2] || {};
    return { x: o.track ? o.track(this) : n[0], z: n[1], o };
  }
  think(r, h) {
    const b = r.bot, inp = r.input;
    inp.jump = false; inp.dive = false;
    if (r.fallen > 0) { inp.mx = inp.mz = 0; return; }
    if (this.c.kind === 'survival') return this.thinkSurvive(r, h);
    if (!b.route) { const keys = Object.keys(this.c.routes); b.route = this.c.routes[keys.length > 1 && this.rand() < b.shortcut ? keys[1] : keys[0]]; b.ni = this.nodeAfter(b.route, r.z); }
    const route = b.route;
    let n = route[Math.min(b.ni, route.length - 1)];
    let P = this.nodePos(n);
    // reached? (in x/z, and not far below the point)
    const near = Math.hypot(P.x - r.x, P.z - r.z) < (P.o.post ? 0.75 : P.o.hold ? 0.9 : 1.3) && (!P.o.y || r.y > P.o.y - 1) && (!P.o.post || r.ground);
    if (near && b.ni < route.length - 1) { b.ni++; b.holdT = 0; n = route[b.ni]; P = this.nodePos(n); }
    if (P.o.door && r.z > 52.6 && b.ni < route.length - 1) { b.ni++; n = route[b.ni]; P = this.nodePos(n); b.door = -1; }
    // a closed gate on the next point: wait where we are (or on the previous point)
    let tx = P.x, tz = P.z, wait = false;
    if (P.o.gate && !P.o.gate(this) && (b.holdT < b.patience || P.o.strict)) {
      const prev = this.nodePos(route[Math.max(0, b.ni - 1)]);
      if (Math.hypot(prev.x - r.x, prev.z - r.z) < 2.2) { wait = true; tx = prev.x; tz = prev.z; b.holdT += h; }
    }
    // doors: pick an opening that is (or soon will be) open, hold back while it swings
    if (P.o.door && r.z < 52.4) {
      if (b.door < 0 || r.z < 46) {
        let best = -1, bs = 1e9;
        [-5, 0, 5].forEach((x, k) => { const d = this.doorInfo(k); const s = Math.abs(x - r.x) * 0.25 + (d.open >= 1 ? 0 : d.until) + (this.rand() < 0.2 ? 0.5 : 0); if (s < bs) { bs = s; best = k; } });
        b.door = best;
      }
      const d = this.doorInfo(b.door);
      tx = [-5, 0, 5][b.door] - 0.4; tz = 55;
      const timeToPass = Math.max(0, 53 - r.z) / KO.MAXV + 0.2;
      const ok = d.open >= 1 && d.stay > timeToPass * (1.2 - b.skill * 0.4);
      if (!ok && r.z > 46.5 && r.z < 51.6 && this.rand() > b.reckless) { tz = 47; wait = true; }
      if (r.z > 52.4) b.door = -1;
    }
    let dx = tx - r.x, dz = tz - r.z;
    const dl = Math.hypot(dx, dz);
    if (dl > 1e-3) { dx /= dl; dz /= dl; }
    // a little wobble so bots do not run in single file
    b.jitter += (this.rand() - 0.5) * h * 4; b.jitter = clamp(b.jitter, -0.25, 0.25);
    const [jx, jz] = rot(dx, dz, b.jitter * (1 - b.skill));
    const slow = (wait && dl < 0.5 ? 0 : wait ? 0.6 : 1) * (b.pace || 1);
    inp.mx = jx * slow; inp.mz = jz * slow;
    if (!r.ground) {
      // in the air: aim the landing at the target point
      const gy = P.o.y !== undefined ? P.o.y : (this.groundAt(P.x, P.z, r.y + 2) || { y: null }).y;
      if (gy !== null) {
        const disc = r.vy * r.vy + 2 * KO.G * (r.y - gy);
        if (disc > 0) {
          const tl = (r.vy + Math.sqrt(disc)) / KO.G;
          const want = dl / Math.max(0.05, tl) * (1 + (this.rand() - 0.5) * (1 - b.skill) * 0.3);
          const k = clamp(want / KO.MAXV, 0, 1);
          inp.mx = dx * k; inp.mz = dz * k;
        }
      }
      // falling short? dive to stretch the jump
      if (r.vy < 0 && !r.diving && !r.diveUsed && gy !== null && r.y < gy + 1.2 && !this.groundAt(r.x, r.z, r.y + 0.3, 0.3) && Math.hypot(P.x - r.x, P.z - r.z) > 1.2 && this.rand() < b.skill * 0.3) inp.dive = true;
      return;
    }
    // jump gaps: nothing to stand on just ahead
    const look = 0.55 + Math.hypot(r.vx, r.vz) * 0.08;
    const ax = r.x + dx * look, az = r.z + dz * look;
    const g = this.groundAt(ax, az, r.y + 0.5);
    if ((!g || g.y < r.y - 1.6) && !wait && dl > 0.4) inp.jump = true;
    // something higher ahead within reach: hop up
    const up = this.groundAt(r.x + dx * 1.0, r.z + dz * 1.0, r.y + 2.2);
    if (up && up.y > r.y + KO.STEP_UP && !wait) inp.jump = true;
    // sweepers: hop when a pole is about to come through
    for (const c of this.colliders) {
      if (c.hazard !== 'sweep' || Math.abs(c.pose.z - r.z) > c.hx + 1) continue;
      if (this.poleHitsSoon(c, r, 0.12 + (1 - b.skill) * 0.12) && this.rand() < 0.35 + b.skill * 0.6) inp.jump = true;
    }
    // stuck? jump and wiggle
    if (r.bestZ > b.lastBest + 0.5) { b.lastBest = r.bestZ; b.stuckT = 0; } else if (!wait) b.stuckT += h;
    if (b.stuckT > 3.5) { inp.jump = true; b.jitter = (this.rand() - 0.5); if (b.stuckT > 7) { b.ni = this.nodeAfter(route, r.z - 6); b.stuckT = 0; } }
  }
  gateOpen(n, b) { const o = (n && n[2]) || {}; return !o.gate || o.gate(this) || b.holdT > b.patience; }
  poleHitsSoon(c, r, dt) {
    const m = c.move, yaw = m.ph + m.w * (this.t + dt);
    const [lx, lz] = unrot(r.x - m.px, r.z - m.pz, yaw);
    return Math.abs(lx) < c.hx + 0.3 && Math.abs(lz) < c.hz + KO.R + 0.35 && r.y < c.pose.y + c.hy;
  }
  thinkSurvive(r, h) {
    const b = r.bot, inp = r.input;
    const under = r.ground && r.ground.tile ? r.ground : null;
    const fresh = (c) => c && c.tile && c.tile.state === 0;
    // stay put until the tile under us starts to give, then step to a fresh neighbour
    const leaveAt = 0.25 + (1 - b.skill) * 0.35;
    if (b.tgt && (!fresh(b.tgt) || (under === b.tgt && Math.hypot(b.tgt.pose.x - r.x, b.tgt.pose.z - r.z) < 0.55))) b.tgt = null;
    if (!b.tgt && (!under || under.tile.state !== 0 || under.tile.t >= 0) && (!under || under.tile.state === 0 || under.tile.t > leaveAt)) {
      const layer = under ? under.tile.layer : null;
      let best = null, bs = -1e9;
      for (const c of this.colliders) {
        if (!fresh(c) || (layer !== null && c.tile.layer !== layer)) continue;
        const d = Math.hypot(c.pose.x - r.x, c.pose.z - r.z);
        if (d < 1.2 || d > 6) continue;
        let s = -d * 1.2 - Math.hypot(c.pose.x, c.pose.z) * 0.35 + this.rand() * (2 - b.skill);
        // tiles with fresh neighbours are better
        for (const o of this.colliders) if (o !== c && fresh(o) && o.tile.layer === c.tile.layer && Math.abs(o.pose.x - c.pose.x) < 2.6 && Math.abs(o.pose.z - c.pose.z) < 2.6) s += 0.35;
        for (const o of this.racers) if (o !== r && !o.out && Math.hypot(o.x - c.pose.x, o.z - c.pose.z) < 2) s -= 3;
        if (s > bs) { bs = s; best = c; }
      }
      b.tgt = best;
    }
    let dx = 0, dz = 0, sp = 0;
    if (b.tgt) { dx = b.tgt.pose.x - r.x; dz = b.tgt.pose.z - r.z; const l = Math.hypot(dx, dz) || 1; sp = clamp(l / 2, 0.45, 0.85); dx /= l; dz /= l; }
    inp.mx = dx * sp; inp.mz = dz * sp;
    if (r.ground && b.tgt) {
      // hop over holes on the way
      const hole = (k) => { const g = this.groundAt(r.x + dx * k, r.z + dz * k, r.y + 0.3, 0.2); return !g || g.y < r.y - 1 || (g.c.tile && g.c.tile.state === 1 && g.c.tile.t > 0.6); };
      if (hole(0.7) && hole(1.1) && this.rand() < 0.4 + b.skill * 0.6) inp.jump = true;
    }
  }
}

// ---------------------------------------------------------------- the match: three rounds
export const BOT_NAMES = ['Rusty', 'Boulder', 'Momo', 'Pip', 'Coco', 'Kiki', 'Bongo', 'Tiko', 'Mango', 'Zuzu', 'Pebble'];
export const BOT_ANIMALS = ['fox', 'rhino', 'monkey', 'panda', 'penguin', 'lion', 'tiger', 'fox', 'monkey', 'panda', 'rhino'];
export const BOT_COLORS = [0xe4572e, 0x7b5ea7, 0x3daa4e, 0xff6fae, 0x2bb3a8, 0xffc21a, 0x8a5a2b, 0x5a7dd8, 0xff8a1a, 0x9bd23f, 0x8c99a8];
export function makeRoster(player, seed = 1) {
  const R = rng(seed * 31 + 7);
  const list = [{ id: 0, name: 'You', animal: player.animal || 'tiger', color: player.color || 0x2e86de, human: true }];
  for (let i = 0; i < 11; i++) {
    const skill = 0.25 + R() * 0.7;
    list.push({ id: i + 1, name: BOT_NAMES[i], animal: BOT_ANIMALS[i] === list[0].animal ? 'tiger' : BOT_ANIMALS[i], color: BOT_COLORS[i],
      bot: { skill, patience: 1.5 + R() * 4 * skill, shortcut: 0.15 + skill * 0.6, reckless: 0.05 + (1 - skill) * 0.25 } });
  }
  return list;
}
