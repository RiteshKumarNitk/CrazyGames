// Armory data for the menus: weapon rarity and category, and the stats the shop shows as bars.
// Pure data and logic (no DOM), so it is testable. The numbers come straight from the gun table.
import { GUNS } from './weapons.js';

export const WEAPON_ORDER = ['pistol', 'shotgun', 'smg', 'rifle', 'crossbow', 'flamer'];
export const RARITY_NAMES = { common: 'Common', rare: 'Rare', epic: 'Epic', legendary: 'Legendary' };
export const WEAPON_INFO = {
  pistol: { rarity: 'common', cat: 'sidearm', role: 'Sidearm', desc: 'Always carried. Never runs out of ammo.' },
  shotgun: { rarity: 'rare', cat: 'close', role: 'Close range', desc: '9 pellets. Brutal up close, weak far away.' },
  smg: { rarity: 'epic', cat: 'auto', role: 'Automatic', desc: 'Hold to fire. 32 rounds that go fast.' },
  rifle: { rarity: 'legendary', cat: 'long', role: 'Long range', desc: 'Huge damage, goes through 2 zombies. Right-click to scope.' },
  crossbow: { rarity: 'epic', cat: 'special', role: 'Silent', desc: 'Makes no sound, so sleepers stay asleep. One bolt at a time, through 3 zombies.' },
  flamer: { rarity: 'legendary', cat: 'special', role: 'Fire', desc: 'Hold to spray fire 8 m ahead. Everything it touches keeps burning.' },
};
export const CATEGORIES = [
  { id: 'all', name: 'All' },
  { id: 'sidearm', name: 'Sidearms' },
  { id: 'close', name: 'Close range' },
  { id: 'auto', name: 'Automatic' },
  { id: 'long', name: 'Long range' },
  { id: 'special', name: 'Special' },
];
// which shop upgrade raises which stat
export const STAT_UPGRADE = { dmg: 'dmg', mag: 'mag', reload: 'reload' };

// stats with the shop's mods ({ dmgMul, magAdd, reloadMul }); k is 0..1 for the bar
export function gunStats(id, M = {}) {
  const B = GUNS[id], P = (M.per && M.per[id]) || {}; // P: the gun's own mods
  const per = B.dmg * (M.dmgMul || 1) * (P.dmgMul || 1), dmg = per * B.pellets, rps = 1 / (B.rate * (P.rateMul || 1));
  const acc = Math.max(0, Math.min(1, 1 - (B.spread * (P.spreadMul || 1)) / 0.04));
  const reload = B.reload * (M.reloadMul || 1) * (P.reloadMul || 1), mag = B.mag + Math.round((M.magAdd || 0) * B.magScale) + (P.magAdd || 0);
  const clamp = (x) => Math.max(0.04, Math.min(1, x));
  const flame = !!B.flame; // the flamethrower: damage each second, plus the burning
  const noise = (B.noise || 0) * (P.noiseMul || 1);
  return [
    { id: 'dmg', name: 'Damage', k: clamp(flame ? (dmg * rps) / 220 : dmg / 160), text: flame ? `${Math.round(dmg * rps)}/s + burn` : B.pellets > 1 ? `${Math.round(per)} x${B.pellets}` : `${Math.round(dmg)}` },
    { id: 'rate', name: 'Fire rate', k: clamp(rps / 14), text: `${rps.toFixed(1)}/s` },
    { id: 'acc', name: 'Accuracy', k: clamp(acc), text: `${Math.round(acc * 100)}%` },
    { id: 'reload', name: 'Reload speed', k: clamp((3 - reload) / 2.5), text: `${reload.toFixed(1)} s` },
    { id: 'mag', name: 'Magazine', k: clamp(mag / 40), text: B.reserve === Infinity ? `${mag}` : `${mag} + ${B.reserve}` },
    { id: 'stealth', name: 'Stealth', k: clamp(1 - noise / 40), text: noise ? `heard ${Math.round(noise)} m` : 'Silent' }, // how far a shot wakes the dead (a suppressor halves it)
  ];
}
