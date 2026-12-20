// Shop: permanent upgrades and avatar outfits bought with coins. Pure data and logic (no DOM), so it is testable.

export const UPGRADES = [
  { id: 'dmg', name: 'Hollow Points', desc: '+10% bullet damage', max: 5, base: 120 },
  { id: 'mag', name: 'Extended Mag', desc: '+2 rounds per magazine', max: 4, base: 100 },
  { id: 'reload', name: 'Quick Hands', desc: '10% faster reload', max: 4, base: 110 },
  { id: 'hp', name: 'Tough Skin', desc: '+15 max health', max: 5, base: 130 },
  { id: 'speed', name: 'Running Shoes', desc: '+5% move speed', max: 3, base: 150 },
  { id: 'door', name: 'Steel Hinges', desc: '+50% door strength', max: 3, base: 140 },
];
export const upgradeCost = (u, lvl) => Math.round((u.base * Math.pow(1.6, lvl)) / 10) * 10;

// outfits unlock avatar options (see AVATAR in survivorModel.js); everything not listed here is free.
// Ids are kept in save.owned, so an id never changes once shipped (new pieces are only added).
export const OUTFITS = [
  { id: 'hoodie', slot: 'top', value: 'hoodie', name: 'Hoodie', price: 150 },
  { id: 'vest', slot: 'top', value: 'vest', name: 'Sleeveless vest', price: 400 },
  { id: 'cargo', slot: 'pants', value: 'cargo', name: 'Cargo trousers', price: 120 },
  { id: 'beanie', slot: 'hat', value: 'beanie', name: 'Beanie', price: 100 },
  { id: 'bandana', slot: 'hat', value: 'bandana', name: 'Bandana', price: 120 },
  { id: 'helmet', slot: 'hat', value: 'helmet', name: 'Army helmet', price: 500 },
  { id: 'glasses', slot: 'extra', value: 'glasses', name: 'Glasses', price: 80 },
  { id: 'scarf', slot: 'extra', value: 'scarf', name: 'Red scarf', price: 150 },
  // the military survivor update
  { id: 'field', slot: 'top', value: 'field', name: 'Field jacket', price: 200 },
  { id: 'camoWood', slot: 'camo', value: 'woodland', name: 'Woodland camo', price: 250 },
  { id: 'camoDesert', slot: 'camo', value: 'desert', name: 'Desert camo', price: 250 },
  { id: 'camoUrban', slot: 'camo', value: 'urban', name: 'Urban camo', price: 300 },
  { id: 'camoTiger', slot: 'camo', value: 'tiger', name: 'Tiger stripe camo', price: 400 },
  { id: 'camoNight', slot: 'camo', value: 'night', name: 'Night ops camo', price: 600 },
  { id: 'plate', slot: 'vest', value: 'plate', name: 'Plate carrier', price: 450 },
  { id: 'rucksack', slot: 'pack', value: 'rucksack', name: 'Rucksack', price: 300 },
  { id: 'radio', slot: 'pack', value: 'radio', name: 'Radio pack', price: 500 },
  { id: 'tacGloves', slot: 'gloves', value: 'tactical', name: 'Tactical gloves', price: 120 },
  { id: 'boonie', slot: 'hat', value: 'boonie', name: 'Boonie hat', price: 150 },
  { id: 'headset', slot: 'hat', value: 'headset', name: 'Headset', price: 250 },
  { id: 'facePaint', slot: 'face', value: 'paint', name: 'Face paint', price: 100 },
  { id: 'shemagh', slot: 'extra', value: 'shemagh', name: 'Shemagh', price: 180 },
  { id: 'goggles', slot: 'extra', value: 'goggles', name: 'Goggles', price: 150 },
  // earned, not bought: they unlock after this many missions are completed
  { id: 'mohawk', slot: 'hair', value: 'mohawk', name: 'Mohawk', price: 0, missions: 3 },
  { id: 'beret', slot: 'hat', value: 'beret', name: 'Beret', price: 0, missions: 8 },
];
// how many missions have been completed in all (every level of every mission)
export const missionsCompleted = (save) => Object.values(save.mLevel || {}).reduce((a, n) => a + (Number.isFinite(n) ? n : 0), 0);
// hands out the outfits earned by missions; returns the ones that just unlocked
export function syncUnlocks(save) {
  const n = missionsCompleted(save), got = [];
  for (const o of OUTFITS) if (o.missions && n >= o.missions && !save.owned.includes(o.id)) { save.owned.push(o.id); got.push(o); }
  return got;
}
// gun skins: earned by the best wave reached; Standard is the look the guns always had
export const GUN_SKINS = [{ id: 'standard', name: 'Standard', wave: 0 }, { id: 'tan', name: 'Desert tan', wave: 5 }, { id: 'woodland', name: 'Woodland', wave: 10 }, { id: 'gold', name: 'Gold', wave: 20 }];
export const skinUnlocked = (save, id) => { const k = GUN_SKINS.find((s) => s.id === id); return !!k && (save.best || 0) >= k.wave; };
// guns unlock for good; one of them is carried as the primary next to the pistol
export const GUN_UNLOCKS = [
  { id: 'shotgun', name: 'Shotgun', desc: '9 pellets. Brutal up close, weak far away.', price: 300 },
  { id: 'smg', name: 'SMG', desc: 'Hold to fire. 32 rounds, fast.', price: 600 },
  { id: 'rifle', name: 'Rifle', desc: 'Huge damage, goes through 2 zombies. Right-click to scope.', price: 900 },
];
export const outfitFor = (slot, value) => OUTFITS.find((o) => o.slot === slot && o.value === value) || null;

export function initShop(save) {
  save.coins = Number.isFinite(save.coins) ? Math.max(0, Math.floor(save.coins)) : 0;
  save.upg = save.upg && typeof save.upg === 'object' ? save.upg : {};
  for (const u of UPGRADES) save.upg[u.id] = Math.min(u.max, Math.max(0, Math.floor(save.upg[u.id] || 0)));
  save.owned = Array.isArray(save.owned) ? save.owned.filter((id) => OUTFITS.some((o) => o.id === id)) : [];
  save.guns = Array.isArray(save.guns) ? save.guns.filter((id) => GUN_UNLOCKS.some((g) => g.id === id)) : [];
  if (!save.guns.includes(save.primary)) save.primary = null;
  return save;
}
export const owns = (save, slot, value) => { const o = outfitFor(slot, value); return !o || save.owned.includes(o.id); };

// returns { ok, reason }
export function buyUpgrade(save, id) {
  const u = UPGRADES.find((x) => x.id === id); if (!u) return { ok: false, reason: 'unknown' };
  const lvl = save.upg[id] || 0; if (lvl >= u.max) return { ok: false, reason: 'max' };
  const cost = upgradeCost(u, lvl); if (save.coins < cost) return { ok: false, reason: 'coins' };
  save.coins -= cost; save.upg[id] = lvl + 1; return { ok: true };
}
export function buyOutfit(save, id) {
  const o = OUTFITS.find((x) => x.id === id); if (!o) return { ok: false, reason: 'unknown' };
  if (save.owned.includes(id)) return { ok: false, reason: 'owned' };
  if (o.missions) return { ok: false, reason: 'locked' }; // earned by missions only
  if (save.coins < o.price) return { ok: false, reason: 'coins' };
  save.coins -= o.price; save.owned.push(id); return { ok: true };
}
export function buyGun(save, id) {
  const g = GUN_UNLOCKS.find((x) => x.id === id); if (!g) return { ok: false, reason: 'unknown' };
  if (save.guns.includes(id)) return { ok: false, reason: 'owned' };
  if (save.coins < g.price) return { ok: false, reason: 'coins' };
  save.coins -= g.price; save.guns.push(id); save.primary = id; return { ok: true };
}
export function equipGun(save, id) { if (id !== null && !save.guns.includes(id)) return false; save.primary = id; return true; }
// numbers the run uses
export function mods(save) {
  const L = (id) => (save.upg && save.upg[id]) || 0;
  return { dmgMul: 1 + 0.1 * L('dmg'), magAdd: 2 * L('mag'), reloadMul: Math.pow(0.9, L('reload')), hpAdd: 15 * L('hp'), speedMul: 1 + 0.05 * L('speed'), doorMul: 1 + 0.5 * L('door') };
}
// coins: per kill (more for a headshot kill) and a bonus when a wave is cleared
export const killCoins = (type, head) => (type.coins || 5) + (head ? 2 : 0);
export const waveBonus = (wave) => 10 * wave;
