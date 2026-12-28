// Game modes and their rules: Classic, Endless Nights (unlocked at wave 6) and the Daily Challenge
// (two modifiers picked from the date, the same for everyone that day), plus the weekly mutator: one twist a week,
// picked from the week's date, that a player can switch on for Classic or Endless Nights for more coins.
// Rules are plain data the waves, the zombies and the player read.

export function baseRules() {
  return { mode: 'classic', night: 'cycle', coinMul: 1, zombieHp: 1, zombieSpeed: 1, countMul: 1, bias: {}, allTypes: false, playerHp: 1, dmgMul: 1, playerSpeed: 1, startGun: null, grenades: null, waveOffset: 0, mods: [], headAdd: 0, lifesteal: 0, noMed: false, mutator: null };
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

// mut: the weekly mutator to add (a WEEKLY entry; never in the daily challenge)
export function rulesFor(mode, key = todayKey(), mut = null) {
  const R = baseRules(); R.mode = mode;
  if (mode === 'nights') { R.night = 'always'; R.coinMul = 2; R.waveOffset = 2; }
  if (mode === 'daily') for (const m of dailyMods(key)) { m.apply(R); R.mods.push(m.id); }
  if (mut && mode !== 'daily') { mut.apply(R); R.coinMul *= mut.coins; R.mods.push(mut.id); R.mutator = mut.id; }
  return R;
}

// ---- the weekly mutator
export const WEEKLY = [
  { id: 'blackout', name: 'Blackout', desc: 'Every wave is a night', coins: 1.3, apply: (R) => { R.night = 'always'; } },
  { id: 'vertigo', name: 'Vertigo', desc: 'Climbers come three times as often', coins: 1.2, apply: (R) => { R.bias.climber = 3; } },
  { id: 'headhunter', name: 'Headhunter', desc: 'Headshots hit far harder, body shots 20% softer', coins: 1.25, apply: (R) => { R.headAdd += 1; R.dmgMul *= 0.8; } },
  { id: 'bloodthirst', name: 'Bloodthirst', desc: 'Every kill heals 2 health, but no medkits drop', coins: 1.2, apply: (R) => { R.lifesteal += 2; R.noMed = true; } },
  { id: 'quick', name: 'Quick Feet', desc: 'You and the dead move 15% faster', coins: 1.15, apply: (R) => { R.zombieSpeed *= 1.15; R.playerSpeed *= 1.15; } },
  { id: 'iron', name: 'Iron Skulls', desc: 'Zombies have 40% more health', coins: 1.4, apply: (R) => { R.zombieHp *= 1.4; } },
];
export const WEEKLY_UNLOCK = 5, WEEKLY_GOAL = 10, WEEKLY_REWARD = 400; // best wave to switch it on; the week's goal and its coins
// the ISO week of a date: '2026-W51' (weeks start on Monday, the same for everyone)
export function weekKey(d = new Date()) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())), day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const w = Math.ceil(((t - Date.UTC(t.getUTCFullYear(), 0, 1)) / 864e5 + 1) / 7);
  return `${t.getUTCFullYear()}-W${String(w).padStart(2, '0')}`;
}
// the mutators come round in a shuffled order, each once per round of six weeks; a new round never starts with the one
// the last round ended on, so no mutator runs two weeks in a row
const order = (c) => {
  const r = seeded(`mutator-${c}`), p = WEEKLY.map((_, i) => i);
  for (let i = p.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
  return p;
};
export function weeklyMutator(d = new Date()) {
  const mon = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7)); // this week's Monday
  const n = Math.max(0, Math.round((mon - Date.UTC(2024, 0, 1)) / (7 * 864e5))), L = WEEKLY.length, c = Math.floor(n / L), p = order(c);
  if (c > 0 && p[0] === order(c - 1)[L - 1]) [p[0], p[1]] = [p[1], p[0]];
  return WEEKLY[p[n % L]];
}
export function initWeekly(save, key = weekKey()) {
  const W = save.weekly && typeof save.weekly === 'object' ? save.weekly : {};
  save.weekly = W.week === key ? { best: 0, claimed: false, ...W } : { week: key, best: 0, claimed: false };
  save.mutOn = save.mutOn === true;
  return save.weekly;
}
// a run with the mutator on ended at wave; returns the coins for reaching the week's goal (once a week)
export function finishWeekly(save, wave, key = weekKey()) {
  const W = initWeekly(save, key);
  W.best = Math.max(W.best, wave);
  if (!W.claimed && wave >= WEEKLY_GOAL) { W.claimed = true; save.coins += WEEKLY_REWARD; return WEEKLY_REWARD; }
  return 0;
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

// ---------------------------------------------------------------- saved runs: quitting keeps one per mode, Play picks it up
// The game writes save.runs[mode] at the start of every break between waves (and when the player quits during one):
// the wave reached, cards, guns and ammo, health, grenades, where the player stood. Quitting mid-wave goes back to
// the break before it. Dying ends the run and clears its mode's slot (there is no last wave). Each mode keeps its own,
// so a Classic run waits while the player tries Endless Nights. A daily run only continues on the same day.
// Saves before this kept one run in save.cont; initRuns moves it into its mode's slot.
export const CONT_V = 1;
export const RUN_MODES = ['classic', 'nights', 'daily'];
const whole = (C, key) => !!C && C.v === CONT_V && RUN_MODES.includes(C.mode) && C.wave >= 0 && Array.isArray(C.guns) && !(C.mode === 'daily' && C.day !== key);
export function initRuns(S, key = todayKey()) {
  if (!S.runs || typeof S.runs !== 'object' || Array.isArray(S.runs)) S.runs = {};
  if (S.cont) { if (whole(S.cont, key) && !S.runs[S.cont.mode]) S.runs[S.cont.mode] = S.cont; delete S.cont; }
  for (const m of Object.keys(S.runs)) if (!whole(S.runs[m], key) || S.runs[m].mode !== m) delete S.runs[m]; // a daily of another day, a broken one
  return S.runs;
}
// mode's saved run; with no mode, the one played last (t, the time it was saved)
export function savedRun(S, key = todayKey(), mode = null) {
  if (!S) return null;
  const all = RUN_MODES.map((m) => (S.runs && S.runs[m]) || (S.cont && S.cont.mode === m ? S.cont : null)).filter((C) => whole(C, key));
  if (mode) return all.find((C) => C.mode === mode) || null;
  return all.sort((a, b) => (b.t || 0) - (a.t || 0))[0] || null;
}
