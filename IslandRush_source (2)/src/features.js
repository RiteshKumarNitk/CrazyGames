// Ride rules shared by the game and the planning code: speed, curves, jumps, level split.
// Pure functions only (no DOM), so they can be tested in node.

export const CRUISE = 8.5;
export const LAT_WARN = 6.0; // m/s² of sideways push the banking does not cancel: the train starts to wobble
export const LAT_DERAIL = 9.0; // at this push the wobble meter fills in under half a second
export const JUMP_LEN = 7; // metres of broken track

const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
const _f = { p: null, t: null, r: null, u: null };

// sideways push on the riders at track position s (absolute) and speed v
export function lateral(track, s, v) {
  const i = track.idx(s);
  return v * v * track.hk[i] - 9.81 * Math.tan(Math.abs(track.bank[i]));
}

// acceleration from gravity, drag, lift chain, booster tyres, scenic slow zones and the station launch
export function baseAccel(track, s, v, distInLevel, slowZones, dist) {
  const slope = track.tan[track.idx(s + 1.2) * 3 + 1];
  let a = -9.81 * slope - 0.0075 * v * v - 0.12;
  let lift = false;
  if (slope > 0.035 && v < 6.2) { a = Math.max(a, (6.2 - v) * 2.5); lift = true; }
  else if (v < CRUISE) a = Math.max(a, (CRUISE - v) * 1.1);
  for (const z of slowZones) if (dist > z[0] && dist < z[1] && v > z[2]) a = Math.min(a, -(v - z[2]) * 0.8);
  if (distInLevel < 30) a = Math.max(a, (7 - v) * 1.4);
  return { a, lift };
}
export function stationCap(remaining) { return remaining < 70 ? Math.sqrt(2 * 1.9 * Math.max(remaining, 0)) + 0.3 : 99; }

// split each station-to-station run in two, ending the first half at a calm spot (checkpoint)
export function splitLevels(base, track, s0, names, avoid) {
  const L = track.L, out = [];
  base.forEach((b, bi) => {
    const len = b.end - b.start;
    let best = b.start + len / 2, bestScore = 1e9;
    for (let d = b.start + len * 0.38; d < b.start + len * 0.62; d += 2) {
      const i = track.idx((s0 + d) % L);
      if (track.tunnel[i] || (avoid && avoid(d))) continue;
      let sc = 0;
      for (let j = -40; j <= 20; j += 4) { const k = track.idx((s0 + d + j) % L); sc += Math.abs(track.tan[k * 3 + 1]) * 10 + track.hk[k] * 30 + (track.tunnel[k] ? 5 : 0); }
      sc += Math.abs(d - (b.start + len / 2)) * 0.004;
      if (sc < bestScore) { bestScore = sc; best = d; }
    }
    out.push({ name: names[bi * 2], start: b.start, end: best, checkpoint: true, half: 0, base: bi });
    out.push({ ...b, name: names[bi * 2 + 1], start: best, half: 1, base: bi });
  });
  return out;
}

// ride every level with no buttons pressed: how fast does the train go by itself?
export function speedProfile(track, s0, levels, slowZones) {
  const L = track.L, h = 1 / 60;
  const prof = new Float32Array(Math.ceil(L) + 1);
  for (const l of levels) {
    let d = l.start, v = 0, n = 0;
    while (d < l.end - 0.05 && n < 60 * 600) {
      const s = (s0 + d) % L;
      const { a } = baseAccel(track, s, v, d - l.start, slowZones, d);
      v = clamp(v + a * h, 0, 21);
      v = Math.min(v, stationCap(l.end - d));
      prof[Math.floor(d)] = Math.max(prof[Math.floor(d)], v);
      d += Math.max(v, 0.3) * h; n++;
    }
  }
  return prof;
}

// the speed a curve can take before the wobble starts
export function safeSpeed(track, s) {
  const i = track.idx(s), k = track.hk[i];
  return k < 1e-4 ? 99 : Math.sqrt((LAT_WARN + 9.81 * Math.tan(Math.abs(track.bank[i]))) / k);
}
// trim brakes: where the train alone would come into a curve too fast, it brakes by itself,
// so only boosting can derail it
export function autoTrims(track, s0, levels, slowZones) {
  const zones = slowZones.slice();
  for (let pass = 0; pass < 3; pass++) {
    const prof = speedProfile(track, s0, levels, zones);
    let added = 0;
    for (let d = 0; d < prof.length - 1; d += 1) {
      const v = prof[d]; if (!v) continue;
      const vs = safeSpeed(track, (s0 + d) % track.L);
      if (v > vs * 0.97 && !zones.some((z) => d > z[0] && d < z[1])) { zones.push([Math.max(0, d - 30), d + 6, Math.max(4.5, vs * 0.9)]); added++; d += 6; }
    }
    if (!added) break;
  }
  return zones;
}

// broken-track jumps: on straight, fairly flat stretches, one in most levels after the first two
export function planJumps(track, s0, levels, prof, ok) {
  const L = track.L, jumps = [];
  levels.forEach((l, i) => {
    if (i < 2) return;
    const want = i >= 5 ? 2 : 1;
    const cands = [];
    for (let d = l.start + 90; d < l.end - 110; d += 3) {
      if (ok && !ok(d)) continue;
      let bad = false, maxK = 0, slopeSum = 0;
      for (let j = -45; j <= JUMP_LEN + 15; j += 1.5) {
        const k = track.idx((s0 + d + j) % L);
        if (track.tunnel[k]) { bad = true; break; }
        maxK = Math.max(maxK, track.hk[k]);
        if (j > -45 && j < JUMP_LEN) slopeSum += track.tan[k * 3 + 1];
      }
      if (bad || maxK > 0.02) continue;
      const v0 = prof[Math.floor(d)] || 0;
      if (v0 < 5.5 || v0 > 13) continue;
      cands.push({ d, v0, score: maxK * 100 + Math.abs(slopeSum) * 0.05 });
    }
    cands.sort((a, b) => a.score - b.score);
    const picked = [];
    for (const c of cands) {
      if (picked.length >= want) break;
      if (picked.some((p) => Math.abs(p.d - c.d) < 160)) continue;
      picked.push(c);
    }
    for (const c of picked) jumps.push({ d: c.d, end: c.d + JUMP_LEN, need: Math.min(c.v0 + 2.6, 14), lv: i });
  });
  return jumps.sort((a, b) => a.d - b.d);
}

// sharp curves where boosting (or a fast run in) can derail: warn the rider before them
export function planCurves(track, s0, levels) {
  const L = track.L, out = [];
  for (const l of levels) {
    let last = -1e9;
    for (let d = l.start + 30; d < l.end - 40; d += 2) {
      const s = (s0 + d) % L;
      const k = track.hk[track.idx(s)];
      if (k < 1e-4) continue;
      const safe = safeSpeed(track, s);
      if (safe < 15 && d - last > 90) { out.push({ d, safe: Math.max(6, safe), lv: l.i }); last = d; }
    }
  }
  return out;
}
