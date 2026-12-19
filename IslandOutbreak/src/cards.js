// Upgrade cards: after every wave the player picks 1 of 3. They last for the run only
// (the shop's upgrades are the permanent ones). Rarer cards are stronger.

export const RARITY = { common: { w: 60, name: 'Common' }, rare: { w: 28, name: 'Rare' }, epic: { w: 12, name: 'Epic' } };

// apply(stats, ctx): ctx = { heal(n), healFull(), doors(mul) }
export const CARDS = [
  { id: 'dmg', name: 'Hollow Tips', icon: '\u2737', desc: '+20% bullet damage', rarity: 'common', max: 5, apply: (s) => { s.dmgMul *= 1.2; } },
  { id: 'rate', name: 'Hair Trigger', icon: '\u21BB', desc: 'Shoot 15% faster', rarity: 'common', max: 4, apply: (s) => { s.rateMul *= 0.85; } },
  { id: 'mag', name: 'Bigger Mag', icon: '\u2261', desc: '+4 rounds per magazine', rarity: 'common', max: 4, apply: (s) => { s.magAdd += 4; } },
  { id: 'reload', name: 'Sleight of Hand', icon: '\u270B', desc: 'Reload 20% faster', rarity: 'common', max: 3, apply: (s) => { s.reloadMul *= 0.8; } },
  { id: 'vit', name: 'Vitality', icon: '\u2665', desc: '+25 max health and heal 25', rarity: 'common', max: 5, apply: (s, c) => { s.hpAdd += 25; c.heal(25); } },
  { id: 'heal', name: 'First Aid', icon: '\u271A', desc: 'Heal to full health', rarity: 'common', max: 99, when: (s, c) => c.hurt > 0.25, apply: (s, c) => { c.healFull(); } },
  { id: 'speed', name: 'Light Feet', icon: '\u27A4', desc: '+8% move speed', rarity: 'common', max: 3, apply: (s) => { s.speedMul *= 1.08; } },
  { id: 'door', name: 'Carpenter', icon: '\u2302', desc: 'Doors +50% stronger, all repaired', rarity: 'common', max: 3, apply: (s, c) => { s.doorMul *= 1.5; c.doors(s.doorMul); } },
  { id: 'head', name: 'Deadeye', icon: '\u25CE', desc: 'Headshots deal +50% more', rarity: 'rare', max: 3, apply: (s) => { s.headAdd += 0.5; } },
  { id: 'pierce', name: 'Piercing Rounds', icon: '\u21E5', desc: 'Bullets go through one more zombie', rarity: 'rare', max: 2, apply: (s) => { s.pierce += 1; } },
  { id: 'steal', name: 'Second Wind', icon: '\u2618', desc: 'Heal 3 health for every kill', rarity: 'rare', max: 3, apply: (s) => { s.lifesteal += 3; } },
  { id: 'luck', name: 'Scavenger', icon: '\u25C9', desc: '+30% coins for the rest of the run', rarity: 'rare', max: 3, apply: (s) => { s.coinMul += 0.3; } },
  { id: 'adren', name: 'Adrenaline', icon: '\u26A1', desc: 'Below 35% health: +35% damage and speed', rarity: 'epic', max: 1, apply: (s) => { s.adrenaline = true; } },
  { id: 'shock', name: 'Shock Rounds', icon: '\u2604', desc: 'Headshot kills blast nearby zombies back', rarity: 'epic', max: 1, apply: (s) => { s.shock = true; } },
  { id: 'regen', name: 'Tough as Nails', icon: '\u2726', desc: 'Regenerate 1 health every second', rarity: 'epic', max: 2, apply: (s) => { s.regen += 1; } },
];

export function newRunStats() {
  return { dmgMul: 1, rateMul: 1, magAdd: 0, reloadMul: 1, hpAdd: 0, speedMul: 1, headAdd: 0, pierce: 0, lifesteal: 0, coinMul: 1, doorMul: 1, adrenaline: false, shock: false, regen: 0, picks: {} };
}

// 3 different cards, weighted by rarity, skipping maxed ones and ones that do nothing now
// ctx.hurt: 0..1 how much health is missing
export function drawCards(stats, ctx, n = 3, r = Math.random) {
  let pool = CARDS.filter((c) => (stats.picks[c.id] || 0) < c.max && (!c.when || c.when(stats, ctx)));
  const out = [];
  while (out.length < n && pool.length) {
    let sum = 0; for (const c of pool) sum += RARITY[c.rarity].w;
    let x = r() * sum, pick = pool[pool.length - 1];
    for (const c of pool) { x -= RARITY[c.rarity].w; if (x <= 0) { pick = c; break; } }
    out.push(pick); pool = pool.filter((c) => c !== pick);
  }
  return out;
}

export function applyCard(stats, card, ctx) {
  stats.picks[card.id] = (stats.picks[card.id] || 0) + 1;
  card.apply(stats, ctx);
}
