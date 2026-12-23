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
  { id: 'crossbow', name: 'Crossbow', desc: 'Silent: sleepers stay asleep. Bolts go through 3 zombies.', price: 750 },
  { id: 'flamer', name: 'Flamethrower', desc: 'Sprays fire 8 m ahead; everything it touches keeps burning.', price: 1100 },
];
// gun mods: three per gun, each bought once in the Armory and always fitted after that (only to its own gun)
export const GUN_MODS = [
  { id: 'p_mag', gun: 'pistol', name: 'Long Mag', desc: '+4 rounds per magazine', price: 150, magAdd: 4 },
  { id: 'p_trig', gun: 'pistol', name: 'Hair Trigger', desc: 'Fires 15% faster', price: 220, rateMul: 0.87 },
  { id: 'p_comp', gun: 'pistol', name: 'Compensator', desc: 'Tighter spread and +10% damage', price: 280, spreadMul: 0.6, dmgMul: 1.1 },
  { id: 's_choke', gun: 'shotgun', name: 'Choke', desc: 'Pellets spread 30% less, so they carry further', price: 300, spreadMul: 0.7 },
  { id: 's_saddle', gun: 'shotgun', name: 'Side Saddle', desc: '+2 shells per load', price: 280, magAdd: 2 },
  { id: 's_loader', gun: 'shotgun', name: 'Speed Loader', desc: 'Reloads 25% faster', price: 350, reloadMul: 0.75 },
  { id: 'm_drum', gun: 'smg', name: 'Drum Mag', desc: '+12 rounds per magazine', price: 380, magAdd: 12 },
  { id: 'm_grip', gun: 'smg', name: 'Fore Grip', desc: 'Spread 30% tighter', price: 320, spreadMul: 0.7 },
  { id: 'm_release', gun: 'smg', name: 'Quick Release', desc: 'Reloads 20% faster', price: 340, reloadMul: 0.8 },
  { id: 'r_barrel', gun: 'rifle', name: 'Match Barrel', desc: '+20% damage', price: 480, dmgMul: 1.2 },
  { id: 'r_bolt', gun: 'rifle', name: 'Straight-Pull Bolt', desc: 'Fires 15% faster', price: 420, rateMul: 0.85 },
  { id: 'c_limbs', gun: 'crossbow', name: 'Heavy Limbs', desc: '+20% damage', price: 420, dmgMul: 1.2 },
  { id: 'c_crank', gun: 'crossbow', name: 'Cranequin', desc: 'Reloads 25% faster', price: 400, reloadMul: 0.75 },
  { id: 'c_quiver', gun: 'crossbow', name: 'Side Quiver', desc: '+1 bolt loaded, so two shots before a reload', price: 460, magAdd: 1 },
  { id: 'f_tank', gun: 'flamer', name: 'Big Tank', desc: '+40 fuel per tank', price: 450, magAdd: 40 },
  { id: 'f_nozzle', gun: 'flamer', name: 'Wide Nozzle', desc: 'The cone of fire is 30% wider', price: 420, spreadMul: 1.3 },
  { id: 'f_napalm', gun: 'flamer', name: 'Napalm Mix', desc: '+25% fire damage, and the burning too', price: 520, dmgMul: 1.25 },
  { id: 'r_clips', gun: 'rifle', name: 'Stripper Clips', desc: 'Reloads 20% faster and +1 round', price: 400, reloadMul: 0.8, magAdd: 1 },
  // suppressors: the shot is heard half as far, so fewer sleepers wake (and a break stays quiet longer)
  { id: 'p_supp', gun: 'pistol', name: 'Suppressor', desc: 'Heard half as far: fewer sleepers wake', price: 260, noiseMul: 0.5 },
  { id: 'm_supp', gun: 'smg', name: 'Suppressor', desc: 'Heard half as far: fewer sleepers wake', price: 360, noiseMul: 0.5 },
];
// what the bought mods add, per gun: { pistol: { dmgMul, magAdd, rateMul, reloadMul, spreadMul, noiseMul }, ... }
export function gunMods(save) {
  const per = {};
  for (const m of GUN_MODS) {
    if (!(save.gunMods || []).includes(m.id)) continue;
    const P = per[m.gun] || (per[m.gun] = { dmgMul: 1, magAdd: 0, rateMul: 1, reloadMul: 1, spreadMul: 1, noiseMul: 1 });
    P.dmgMul *= m.dmgMul || 1; P.magAdd += m.magAdd || 0; P.rateMul *= m.rateMul || 1; P.reloadMul *= m.reloadMul || 1; P.spreadMul *= m.spreadMul || 1; P.noiseMul *= m.noiseMul || 1;
  }
  return per;
}
export const hasGun = (save, gun) => gun === 'pistol' || (save.guns || []).includes(gun);
export function buyGunMod(save, id) {
  const m = GUN_MODS.find((x) => x.id === id); if (!m) return { ok: false, reason: 'unknown' };
  if (save.gunMods.includes(id)) return { ok: false, reason: 'owned' };
  if (!hasGun(save, m.gun)) return { ok: false, reason: 'locked' };
  if (save.coins < m.price) return { ok: false, reason: 'coins' };
  save.coins -= m.price; save.gunMods.push(id); return { ok: true };
}
// melee weapons: the knife, or a machete or spiked bat bought in the Armory (multipliers on MELEE in gameplay.js)
export const MELEES = [
  { id: 'knife', name: 'Knife', desc: 'A quick slash that knocks them back', price: 0, dmg: 1, range: 0, cone: 1, cool: 1, knock: 1, stagger: 1 },
  { id: 'machete', name: 'Machete', desc: '50% more damage in a wider sweep', price: 500, dmg: 1.5, range: 0.2, cone: 1.25, cool: 1.05, knock: 1.1, stagger: 1.1 },
  { id: 'bat', name: 'Spiked Bat', desc: '30% more damage, longer reach, sends them flying and staggers longer', price: 700, dmg: 1.3, range: 0.5, cone: 1, cool: 1.15, knock: 1.9, stagger: 1.7 },
];
export function buyMelee(save, id) {
  const m = MELEES.find((x) => x.id === id); if (!m || !m.price) return { ok: false, reason: 'unknown' };
  if (save.melees.includes(id)) return { ok: false, reason: 'owned' };
  if (save.coins < m.price) return { ok: false, reason: 'coins' };
  save.coins -= m.price; save.melees.push(id); save.melee = id; return { ok: true };
}
export function equipMelee(save, id) { if (id !== 'knife' && !save.melees.includes(id)) return false; save.melee = id; return true; }
export const outfitFor = (slot, value) => OUTFITS.find((o) => o.slot === slot && o.value === value) || null;

export function initShop(save) {
  save.coins = Number.isFinite(save.coins) ? Math.max(0, Math.floor(save.coins)) : 0;
  save.upg = save.upg && typeof save.upg === 'object' ? save.upg : {};
  for (const u of UPGRADES) save.upg[u.id] = Math.min(u.max, Math.max(0, Math.floor(save.upg[u.id] || 0)));
  save.owned = Array.isArray(save.owned) ? save.owned.filter((id) => OUTFITS.some((o) => o.id === id)) : [];
  save.guns = Array.isArray(save.guns) ? save.guns.filter((id) => GUN_UNLOCKS.some((g) => g.id === id)) : [];
  if (!save.guns.includes(save.primary)) save.primary = null;
  save.gunMods = Array.isArray(save.gunMods) ? save.gunMods.filter((id, i, a) => GUN_MODS.some((m) => m.id === id) && a.indexOf(id) === i) : [];
  save.melees = Array.isArray(save.melees) ? save.melees.filter((id) => MELEES.some((m) => m.id === id && m.price > 0)) : [];
  if (save.melee !== 'knife' && !save.melees.includes(save.melee)) save.melee = 'knife';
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
