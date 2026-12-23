// Missions: three at a time, progress kept between runs. Finishing one pays coins and deals a new one;
// each mission gets harder (and pays more) every time it comes back.

// ev: the event it counts; test(data): which events count; max: progress is the best single value, not a sum
export const MISSIONS = [
  { id: 'kill', ev: 'kill', goals: [60, 150, 400, 900], text: (g) => `Defeat ${g} zombies` },
  { id: 'head', ev: 'kill', goals: [25, 60, 150, 300], test: (d) => d.head, text: (g) => `Get ${g} headshot kills` },
  { id: 'runner', ev: 'kill', goals: [15, 40, 100], test: (d) => d.type === 'runner', text: (g) => `Defeat ${g} Runners` },
  { id: 'spitter', ev: 'kill', goals: [8, 20, 50], test: (d) => d.type === 'spitter', text: (g) => `Defeat ${g} Spitters` },
  { id: 'climber', ev: 'kill', goals: [8, 20, 50], test: (d) => d.type === 'climber', when: (s) => (s.best || 0) >= 8, text: (g) => `Stop ${g} Climbers` },
  { id: 'hound', ev: 'kill', goals: [9, 24, 60], test: (d) => d.type === 'hound', when: (s) => (s.best || 0) >= 7, text: (g) => `Put down ${g} Hounds` },
  { id: 'alpha', ev: 'kill', goals: [2, 6, 15], test: (d) => d.type === 'alpha', when: (s) => (s.best || 0) >= 12, text: (g) => `Bring down ${g} Alpha Hound${g > 1 ? 's' : ''}` },
  { id: 'screamer', ev: 'kill', goals: [5, 12, 30], test: (d) => d.type === 'screamer', when: (s) => (s.best || 0) >= 9, text: (g) => `Silence ${g} Screamers` },
  { id: 'firefighter', ev: 'kill', goals: [6, 15, 40], test: (d) => d.type === 'firefighter', when: (s) => (s.best || 0) >= 11, text: (g) => `Stop ${g} Firefighters` },
  { id: 'bloater', ev: 'kill', goals: [6, 15, 40], test: (d) => d.type === 'bloater', text: (g) => `Pop ${g} Bloaters` },
  { id: 'brute', ev: 'kill', goals: [3, 8, 20], test: (d) => d.type === 'brute', text: (g) => `Bring down ${g} Brutes` },
  { id: 'boom', ev: 'kill', goals: [10, 30, 80], test: (d) => d.cause === 'grenade' || d.cause === 'bloater' || d.cause === 'barrel', text: (g) => `Defeat ${g} zombies with explosions` },
  // quiet play: sleepers put down without a sound, breaks spent searching without a shot, fuel drums
  { id: 'silent', ev: 'silent', goals: [5, 15, 40], text: (g) => `Make ${g} silent kills (a sleeper, with a knife or the Crossbow)` },
  { id: 'quiet', ev: 'quiet', goals: [2, 5, 12], text: (g) => `Have ${g} quiet breaks: search 2 cupboards, fire no shot` },
  { id: 'drum', ev: 'kill', goals: [8, 20, 50], test: (d) => d.cause === 'barrel', text: (g) => `Blow up ${g} zombies with fuel drums` },
  { id: 'shotgun', ev: 'kill', goals: [30, 80, 200], test: (d) => d.cause === 'shotgun', text: (g) => `Defeat ${g} zombies with the shotgun` },
  { id: 'crossbow', ev: 'kill', goals: [20, 60, 150], test: (d) => d.cause === 'crossbow', when: (s) => (s.guns || []).includes('crossbow'), text: (g) => `Defeat ${g} zombies with the Crossbow` },
  { id: 'flamer', ev: 'kill', goals: [30, 90, 220], test: (d) => d.cause === 'flamer', when: (s) => (s.guns || []).includes('flamer'), text: (g) => `Burn ${g} zombies with the Flamethrower` },
  { id: 'smg', ev: 'kill', goals: [40, 100, 250], test: (d) => d.cause === 'smg', text: (g) => `Defeat ${g} zombies with the SMG` },
  { id: 'rifle', ev: 'kill', goals: [20, 50, 120], test: (d) => d.cause === 'rifle', text: (g) => `Defeat ${g} zombies with the rifle` },
  { id: 'turret', ev: 'kill', goals: [20, 60, 150], test: (d) => d.cause === 'turret', when: (s) => s.camp && s.camp.turret > 0, text: (g) => `Your turret defeats ${g} zombies` },
  { id: 'wave', ev: 'wave', max: true, goals: [5, 8, 12, 16, 20], text: (g) => `Reach wave ${g} in one run` },
  { id: 'night', ev: 'night', goals: [2, 5, 10, 20], text: (g) => `Survive ${g} nights` },
  { id: 'boss', ev: 'boss', goals: [1, 3, 6], text: (g) => (g === 1 ? 'Defeat a boss' : `Defeat ${g} bosses`) },
  { id: 'crate', ev: 'crate', goals: [3, 8, 20], text: (g) => `Open ${g} supply drops` },
];
const REWARD = [120, 220, 400, 650, 900];

export function initMissions(save) {
  save.mLevel = save.mLevel && typeof save.mLevel === 'object' ? save.mLevel : {};
  save.missions = Array.isArray(save.missions) ? save.missions.filter((m) => m && MISSIONS.some((d) => d.id === m.id)) : [];
  while (save.missions.length < 3) deal(save);
  return save.missions;
}
function deal(save, r = Math.random) {
  const pool = MISSIONS.filter((d) => !save.missions.some((m) => m.id === d.id) && (!d.when || d.when(save)));
  const d = pool[Math.floor(r() * pool.length)];
  const lvl = Math.min(d.goals.length - 1, save.mLevel[d.id] || 0);
  save.missions.push({ id: d.id, goal: d.goals[lvl], n: 0, reward: REWARD[Math.min(REWARD.length - 1, lvl)] });
}
export const missionDef = (id) => MISSIONS.find((d) => d.id === id);
export const missionText = (m) => missionDef(m.id).text(m.goal);

// counts an event; returns the missions it finished (already paid and replaced)
export function track(save, ev, data = {}, amount = 1) {
  const done = [];
  for (const m of save.missions) {
    const d = missionDef(m.id);
    if (d.ev !== ev || (d.test && !d.test(data))) continue;
    m.n = d.max ? Math.max(m.n, data.value || 0) : m.n + amount;
    if (m.n >= m.goal) done.push(m);
  }
  for (const m of done) {
    save.coins += m.reward;
    save.mLevel[m.id] = (save.mLevel[m.id] || 0) + 1;
    save.missions.splice(save.missions.indexOf(m), 1);
    deal(save);
  }
  return done;
}
