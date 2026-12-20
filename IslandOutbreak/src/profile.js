// The player's level on the main page, worked out from what the save already keeps:
// every zombie ever defeated and every mission finished. Nothing new is stored.

export const XP = { kill: 10, mission: 150 };
export const levelNeed = (L) => 300 + 150 * (L - 1); // xp from level L to L + 1
const RANKS = [[30, 'Colonel'], [23, 'Major'], [17, 'Captain'], [12, 'Lieutenant'], [8, 'Sergeant'], [5, 'Corporal'], [3, 'Private'], [1, 'Recruit']];

export function profileXp(save) {
  const missions = save.mLevel && typeof save.mLevel === 'object' ? Object.values(save.mLevel).reduce((a, b) => a + (Number(b) || 0), 0) : 0;
  return (Number(save.kills) || 0) * XP.kill + missions * XP.mission;
}
// { level, xp (into this level), need (for the next), rank }
export function levelOf(xp) {
  let L = 1, x = Math.max(0, Math.floor(xp || 0));
  while (L < 99 && x >= levelNeed(L)) { x -= levelNeed(L); L++; }
  return { level: L, xp: x, need: levelNeed(L), rank: RANKS.find(([min]) => L >= min)[1] };
}
