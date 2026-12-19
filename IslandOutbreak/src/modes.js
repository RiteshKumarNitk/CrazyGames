// Game modes and their rules: Classic, Endless Nights (unlocked at wave 6) and the Daily Challenge
// (two modifiers picked from the date, the same for everyone that day).
// Rules are plain data the waves, the zombies and the player read.

export function baseRules() {
  return { mode: 'classic', night: 'cycle', coinMul: 1, zombieHp: 1, zombieSpeed: 1, countMul: 1, bias: {}, allTypes: false, playerHp: 1, dmgMul: 1, playerSpeed: 1, startGun: null, grenades: null, waveOffset: 0, mods: [] };
}

export const NIGHTS_UNLOCK = 6; // best classic wave needed

export const DAILY_MODS = [
  { id: 'night', name: 'Eternal Night', desc: 'Every wave is a night', apply: (R) => { R.night = 'always'; } },
  { id: 'runners', name: 'Marathon', desc: 'Twice as many Runners', apply: (R) => { R.bias.runner = 2; R.allTypes = true; } },
  { id: 'bloat', name: 'Gas Leak', desc: 'Bloaters from wave 1, three times as many', apply: (R) => { R.bias.bloater = 3; R.allTypes = true; } },
  { id: 'glass', name: 'Glass Cannon', desc: 'Half health, double damage', apply: (R) => { R.playerHp *= 0.5; R.dmgMul *= 2; } },
  { id: 'shotgun', name: 'Boomstick', desc: 'Start with a shotgun', gun: true, apply: (R) => { R.startGun = 'shotgun'; } },
  { id: 'rifle', name: 'Marksman', desc: 'Start with a rifle', gun: true, apply: (R) => { R.startGun = 'rifle'; } },
  { id: 'smg', name: 'Spray and Pray', desc: 'Start with an SMG', gun: true, apply: (R) => { R.startGun = 'smg'; } },
  { id: 'tank', name: 'Thick Skulls', desc: 'Zombies have 50% more health, coins +50%', apply: (R) => { R.zombieHp *= 1.5; R.coinMul *= 1.5; } },
  { id: 'nades', name: 'Demolition', desc: 'Start with 5 grenades', apply: (R) => { R.grenades = 5; } },
  { id: 'swarm', name: 'Swarm', desc: '50% more zombies, but weaker', apply: (R) => { R.countMul *= 1.5; R.zombieHp *= 0.7; } },
  { id: 'fast', name: 'Rush Hour', desc: 'Everyone moves 20% faster', apply: (R) => { R.zombieSpeed *= 1.2; R.playerSpeed *= 1.2; } },
];

export const todayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
function seeded(str) { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }
// the two modifiers of a day (never two starting guns)
export function dailyMods(key = todayKey()) {
  const r = seeded(`outbreak-${key}`), pool = DAILY_MODS.slice(), out = [];
  while (out.length < 2) {
    const m = pool.splice(Math.floor(r() * pool.length), 1)[0];
    if (m.gun && out.some((o) => o.gun)) continue;
    out.push(m);
  }
  return out;
}
export const DAILY_GOAL = 5, DAILY_REWARD = 200; // reach wave 5 for the day's coins

export function rulesFor(mode, key = todayKey()) {
  const R = baseRules(); R.mode = mode;
  if (mode === 'nights') { R.night = 'always'; R.coinMul = 2; R.waveOffset = 2; }
  if (mode === 'daily') for (const m of dailyMods(key)) { m.apply(R); R.mods.push(m.id); }
  return R;
}
export const nightAt = (R, n) => R.night === 'always' || (n > 0 && n % 3 === 0);

export function initDaily(save, key = todayKey()) {
  const D = save.daily && typeof save.daily === 'object' ? save.daily : {};
  if (D.date !== key) {
    // keep the streak only if yesterday was played
    const [Y, Mo, Da] = key.split('-').map(Number), y = new Date(Y, Mo - 1, Da - 1); // local date, the day before
    const kept = D.lastPlayed === todayKey(y) ? D.streak || 0 : 0;
    save.daily = { date: key, best: 0, claimed: false, streak: kept, lastPlayed: D.lastPlayed || null };
  } else save.daily = { best: 0, claimed: false, streak: 0, lastPlayed: null, ...D };
  return save.daily;
}
// called when a daily run ends; returns coins earned for the goal (once a day)
export function finishDaily(save, wave, key = todayKey()) {
  const D = initDaily(save, key);
  if (D.lastPlayed !== key) { D.streak = (D.streak || 0) + 1; D.lastPlayed = key; }
  D.best = Math.max(D.best, wave);
  if (!D.claimed && wave >= DAILY_GOAL) { D.claimed = true; const bonus = DAILY_REWARD + 25 * Math.min(10, D.streak - 1); save.coins += bonus; return bonus; }
  return 0;
}
