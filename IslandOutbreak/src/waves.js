// The wave table: which zombies come in wave n, how many, how tough, and whether it is night.
// New types are introduced one at a time; every 3rd wave is a night, every 5th a horde, every 10th a boss.
// Endless: counts, mix and health keep growing after the table runs out.

export const INTRO = { 2: 'runner', 4: 'spitter', 5: 'brute', 6: 'bloater' }; // the wave where a type first shows up
export const isNight = (n) => n > 0 && n % 3 === 0;
export const isBoss = (n) => n > 0 && n % 10 === 0;
export const isHorde = (n) => n > 0 && n % 5 === 0 && !isBoss(n);

function weighted(mix, r) {
  let sum = 0; for (const k in mix) sum += mix[k];
  let x = r() * sum;
  for (const k in mix) { x -= mix[k]; if (x <= 0) return k; }
  return 'walker';
}

export function waveSpec(n, r = Math.random) {
  const night = isNight(n), horde = isHorde(n), boss = isBoss(n);
  const count = Math.round((6 + n * 3.2) * (horde ? 1.4 : boss ? 0.55 : 1));
  const mix = { walker: 1 };
  if (n >= 2) mix.runner = Math.min(0.4, 0.12 + 0.03 * (n - 2)) * (night ? 1.5 : 1);
  if (n >= 4) mix.spitter = Math.min(0.16, 0.07 + 0.015 * (n - 4));
  if (n >= 6) mix.bloater = Math.min(0.14, 0.07 + 0.01 * (n - 6));
  const brutes = n < 5 ? 0 : boss ? Math.floor((n - 10) / 10) : Math.floor((n - 3) / 4) + (horde ? 1 : 0);
  const queue = [];
  for (let i = 0; i < count - brutes; i++) queue.push(weighted(mix, r));
  // brutes come after the first third, spread out
  for (let b = 0; b < brutes; b++) queue.splice(Math.floor(queue.length * (0.35 + (0.55 * b) / Math.max(1, brutes))), 0, 'brute');
  // the newly introduced type shows up early, twice, so the player meets it
  const intro = INTRO[n];
  if (intro && intro !== 'brute') { queue[1] = intro; queue[4] = intro; }
  if (boss) queue.splice(2, 0, 'boss'); // the boss rises early; the rest keep coming
  return {
    n, night, horde, boss, intro, queue,
    hpMul: 1 + Math.max(0, n - 6) * 0.06,
    maxAlive: Math.min(10 + n * 2, 36),
    spawnGap: Math.max(0.18, 0.7 - n * 0.03),
  };
}
