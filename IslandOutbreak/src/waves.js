// The wave table: which zombies come in wave n, how many, how tough, and whether it is night.
// New types are introduced one at a time; every 3rd wave is a night, every 5th a horde, every 10th a boss
// (the Abomination; every 20th it is the Howler instead). Hounds come in packs of PACK, more of them at night.
// Endless: there is no last wave and nothing asks the player to stop. Counts, mix and health keep growing after the
// table runs out, and past wave 10 every wave also hits harder and moves faster (RAMP); from wave 30 a boss wave
// brings both bosses.

export const INTRO = { 2: 'runner', 4: 'spitter', 5: 'brute', 6: 'bloater', 7: 'hound', 8: 'climber', 9: 'screamer', 11: 'firefighter', 12: 'alpha' };
export const alphaChance = (e) => (e < 12 ? 0 : Math.min(0.5, 0.25 + 0.02 * (e - 12))); // the share of packs an Alpha leads
export const PACK = 3; // hounds in a pack // the wave where a type first shows up
export const isNight = (n) => n > 0 && n % 3 === 0;
export const isBoss = (n) => n > 0 && n % 10 === 0;
export const bossFor = (n) => (n % 20 === 0 ? 'howler' : 'boss'); // which boss a boss wave brings
export const isHorde = (n) => n > 0 && n % 5 === 0 && !isBoss(n);
// e: how hard the wave plays (its number, plus a mode's offset). dmg and speed per wave past `from`; speed stops at
// +speedMax; from wave twinBoss a boss wave brings both bosses, the second a while after the first
export const RAMP = { from: 10, dmg: 0.02, speed: 0.005, speedMax: 0.15, twinBoss: 30, second: 0.35 };
export const rampDmg = (e) => 1 + RAMP.dmg * Math.max(0, e - RAMP.from);
export const rampSpeed = (e) => 1 + Math.min(RAMP.speedMax, RAMP.speed * Math.max(0, e - RAMP.from));
export const bossesFor = (n) => (!isBoss(n) ? [] : n >= RAMP.twinBoss ? [bossFor(n), bossFor(n) === 'boss' ? 'howler' : 'boss'] : [bossFor(n)]);

// The break before wave n counts down by itself (Start wave or N brings the wave sooner). Before the first wave of a
// run (a random landing to look round) and before a hard wave (a boss, a horde, nightfall) it lasts a minute: time
// to find a room, board up its doorway and get ready. warn: seconds left when the countdown is called out.
// R: the mode rules (night 'always': every wave is a night, so no nightfall). Returns { t, why }.
export const BREAK = { normal: 30, hard: 60, first: 60, warn: 10 };
export function breakFor(n, R = null) {
  const why = n <= 1 ? 'first' : isBoss(n) ? 'boss' : isHorde(n) ? 'horde' : !(R && R.night === 'always') && isNight(n) && !isNight(n - 1) ? 'night' : null;
  return { t: why === 'first' ? BREAK.first : why ? BREAK.hard : BREAK.normal, why };
}

function weighted(mix, r) {
  let sum = 0; for (const k in mix) sum += mix[k];
  let x = r() * sum;
  for (const k in mix) { x -= mix[k]; if (x <= 0) return k; }
  return 'walker';
}

// R: mode rules from modes.js (night 'always', waveOffset, countMul, zombieHp, bias, allTypes); optional
export function waveSpec(n, r = Math.random, R = null) {
  const off = R ? R.waveOffset : 0, e = n + off; // e: how hard the wave plays
  const night = R && R.night === 'always' ? true : isNight(n), horde = isHorde(n), boss = isBoss(n);
  const count = Math.round((6 + e * 3.2) * (horde ? 1.4 : boss ? 0.55 : 1) * (R ? R.countMul : 1));
  const all = R && R.allTypes, bias = (R && R.bias) || {};
  const mix = { walker: 1 };
  if (e >= 2 || all) mix.runner = Math.min(0.4, 0.12 + 0.03 * Math.max(0, e - 2)) * (night ? 1.5 : 1);
  if (e >= 4 || all) mix.spitter = Math.min(0.16, 0.07 + 0.015 * Math.max(0, e - 4));
  if (e >= 6 || all) mix.bloater = Math.min(0.14, 0.07 + 0.01 * Math.max(0, e - 6));
  if (e >= 7 || all) mix.hound = Math.min(0.1, 0.05 + 0.008 * Math.max(0, e - 7)) * (night ? 1.5 : 1); // one draw brings a whole pack
  if (e >= 9 || all) mix.screamer = Math.min(0.07, 0.03 + 0.005 * Math.max(0, e - 9)); // its scream wakes sleepers and drives the rest on
  if (e >= 11 || all) mix.firefighter = Math.min(0.1, 0.04 + 0.006 * Math.max(0, e - 11)); // its helmet takes the first headshots
  if (e >= 8 || all) mix.climber = Math.min(0.14, 0.06 + 0.01 * Math.max(0, e - 8)); // vaults barricades and low cover
  for (const k in bias) if (mix[k]) mix[k] *= bias[k];
  const brutes = e < 5 ? 0 : boss ? Math.floor((n - 10) / 10) : Math.floor((e - 3) / 4) + (horde ? 1 : 0);
  const queue = [];
  for (let i = 0; i < count - brutes; i++) { const k = weighted(mix, r); if (k === 'hound') { if (r() < alphaChance(e) && i < count - brutes) { queue.push('alpha'); i++; } for (let j = 0; j < PACK && i < count - brutes; j++, i++) queue.push(k); i--; } else queue.push(k); }
  // brutes come after the first third, spread out
  for (let b = 0; b < brutes; b++) queue.splice(Math.floor(queue.length * (0.35 + (0.55 * b) / Math.max(1, brutes))), 0, 'brute');
  // the newly introduced type shows up early, twice, so the player meets it
  const intro = off || all ? null : INTRO[n];
  if (intro === 'hound') for (let j = 1; j <= PACK; j++) queue[j] = 'hound'; // the first pack comes early
  else if (intro === 'alpha') { queue[1] = 'alpha'; for (let j = 2; j <= PACK + 1; j++) queue[j] = 'hound'; } // and the first Alpha with its pack
  else if (intro && intro !== 'brute') { queue[1] = intro; queue[4] = intro; }
  const bosses = bossesFor(n), bossKind = bosses[0] || null;
  if (boss) queue.splice(2, 0, bossKind); // the boss rises early; the rest keep coming
  if (bosses[1]) queue.splice(Math.max(3, Math.floor(queue.length * RAMP.second)), 0, bosses[1]); // the second one a while later
  return {
    n, night, horde, boss, bossKind, bosses, intro, queue,
    hpMul: (1 + Math.max(0, e - 6) * 0.06) * (R ? R.zombieHp : 1),
    dmgMul: rampDmg(e), speedMul: rampSpeed(e),
    maxAlive: Math.min(10 + e * 2, 36),
    spawnGap: Math.max(0.18, 0.7 - e * 0.03),
  };
}
