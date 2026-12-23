// Main page: the home menu and its panels (Survivor, Loadout, Armory, Upgrades, Camp, Missions, Daily, Settings).
// Plain DOM, rebuilt on every change (the lists are small). Buying and equipping go through shop.js and camp.js,
// so the rules and the save stay exactly as they were.
import { AVATAR, PRESETS, cleanAvatar, randomAvatar } from './survivorModel.js';
import { DIFFICULTY, CLASSES, clock } from './gameplay.js';
import { KEY_ACTIONS, bindKey, keyName, defaultKeys } from './controls.js';
import { CAMP, campCost, buyCamp } from './camp.js';
import { UPGRADES, OUTFITS, GUN_UNLOCKS, upgradeCost, buyUpgrade, buyOutfit, buyGun, equipGun, outfitFor, owns, mods, GUN_SKINS, skinUnlocked, missionsCompleted, GUN_MODS, gunMods, buyGunMod, MELEES, buyMelee, equipMelee } from './shop.js';
import { missionText } from './missions.js';
import { savedRun } from './modes.js';
import { dailyMods, initDaily, NIGHTS_UNLOCK, DAILY_GOAL, DAILY_REWARD, weeklyMutator, initWeekly, WEEKLY_UNLOCK, WEEKLY_GOAL, WEEKLY_REWARD } from './modes.js';
import { WEAPON_ORDER, WEAPON_INFO, RARITY_NAMES, CATEGORIES, gunStats } from './armory.js';
import { GUNS } from './weapons.js';
import { GUN_ICONS, ICON } from './icons.js';
import { levelOf, profileXp } from './profile.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hex = (n) => `#${n.toString(16).padStart(6, '0')}`;
const coin = (n) => `<span class="coin"></span>${n}`;
const head = (title, save) => `<div class="pHead"><button class="back" data-act="back" aria-label="Back">${ICON.back}</button><h2>${title}</h2><div class="wallet">${coin(`<span class="coinVal">${save.coins}</span>`)}</div></div>`;
const pips = (n, max) => `<div class="pips">${Array.from({ length: max }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div>`;
export const MODE_NAMES = { classic: 'Classic', nights: 'Endless Nights', daily: 'Daily challenge' };
const SURVIVOR_UPS = ['hp', 'speed', 'door'], WEAPON_UPS = ['dmg', 'mag', 'reload'];

// one shop upgrade as a row with level pips and a price button
function upgradeRow(S, u) {
  const lvl = S.upg[u.id] || 0, max = lvl >= u.max, cost = upgradeCost(u, lvl);
  return `<div class="item">${ICON.upgrades}<div class="iTxt"><b>${esc(u.name)}</b><span>${esc(u.desc)} per level</span>${pips(lvl, u.max)}</div>
    <button class="btn small ${max ? '' : 'primary'}" data-up="${u.id}" ${max || S.coins < cost ? 'disabled' : ''}>${max ? 'Max' : coin(cost)}</button></div>`;
}
// the mission list (main page panel and the game-over screen)
export function missionRows(save) {
  return save.missions.map((m) => `<div class="item"><div class="mis"><span class="misT">${esc(missionText(m))}</span><span class="misR">${coin(m.reward)}</span>
    <div class="misBar"><i style="width:${Math.min(100, (100 * m.n) / m.goal)}%"></i></div><small>${Math.min(m.n, m.goal)} / ${m.goal}</small></div></div>`).join('');
}
// a click handler that finds the button and hands its data to fn
const onButton = (root, fn) => root.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && root.contains(b) && !b.disabled) fn(b, b.dataset); });

// ------------------------------------------------------------------ home
// ctx: { save, sfx, onPlay(mode), onPanel(id), onSetting(key) }
export class HomeMenu {
  constructor(ctx) {
    this.ctx = ctx; this.mode = MODE_NAMES[ctx.save.lastMode] ? ctx.save.lastMode : 'classic';
    $('playIco').innerHTML = ICON.play; $('contIco').innerHTML = ICON.resume; $('pRankIco').innerHTML = ICON.rank; $('pBestIco').innerHTML = ICON.wave;
    $('modeNights').insertAdjacentHTML('afterbegin', `<span id="nightsIco">${ICON.moon}</span>`);
    onButton($('modeSel'), (b, d) => { this.mode = d.mode; ctx.sfx.repair(); this.render(); });
    $('btnPlay').addEventListener('click', () => ctx.onPlay(this.mode));
    $('btnContinue').addEventListener('click', () => ctx.onContinue());
    onButton($('tiles'), (b, d) => ctx.onPanel(d.panel));
    // class and difficulty for the next run (the same save keys as Settings)
    onButton($('runSel'), (b, d) => {
      if (d.mut) { ctx.save.mutOn = d.mut === 'on'; ctx.sfx.repair(); ctx.onSetting && ctx.onSetting('mutOn'); this.render(); return; }
      const key = d.cls ? 'cls' : d.dif ? 'difficulty' : null; if (!key) return;
      ctx.save[key] = d.cls || d.dif; ctx.sfx.repair(); ctx.onSetting && ctx.onSetting(key); this.render();
    });
  }
  renderRun() {
    const S = this.ctx.save, daily = this.mode === 'daily';
    const row = (label, list, key, cur, off) => `<span>${label}</span>` + list.map(([id, name, tip]) => `<button data-${key}="${id}" class="${id === cur ? 'on' : ''}" ${off ? 'disabled' : ''} title="${esc(tip || '')}" aria-pressed="${id === cur}">${esc(name)}</button>`).join('');
    const cls = $('clsSel'), dif = $('difSel');
    cls.style.setProperty('--n', Object.keys(CLASSES).length); dif.style.setProperty('--n', Object.keys(DIFFICULTY).length);
    cls.innerHTML = row('Class', Object.entries(CLASSES).map(([k, c]) => [k, c.name, c.desc]), 'cls', CLASSES[S.cls] ? S.cls : 'none', false);
    dif.innerHTML = row('Difficulty', Object.entries(DIFFICULTY).map(([k, v]) => [k, v.name]), 'dif', daily ? 'normal' : DIFFICULTY[S.difficulty] ? S.difficulty : 'normal', daily);
    // the weekly mutator: off or on, once the best wave reaches WEEKLY_UNLOCK; never in the daily challenge
    const M = weeklyMutator(), Wk = initWeekly(S), open = S.best >= WEEKLY_UNLOCK, mutOn = open && !daily && S.mutOn;
    const mut = $('mutSel'); mut.style.setProperty('--n', 2);
    mut.innerHTML = row('Weekly', [['off', 'Off'], ['on', open ? M.name : `Wave ${WEEKLY_UNLOCK}`, open ? M.desc : `Reach wave ${WEEKLY_UNLOCK} to unlock`]], 'mut', mutOn ? 'on' : 'off', !open || daily);
    const c = CLASSES[S.cls];
    const mutNote = mutOn ? `${M.name}: ${M.desc}. Coins +${Math.round((M.coins - 1) * 100)}%.${Wk.claimed ? ' This week\u2019s goal is done.' : ` Reach wave ${WEEKLY_GOAL} for ${WEEKLY_REWARD} coins this week.`}` : '';
    $('rsNote').textContent = [c && S.cls !== 'none' ? `${c.name}: ${c.desc}` : '', mutNote, daily ? 'The daily challenge is the same for everyone, so it always runs at Normal.' : ''].filter(Boolean).join(' ');
  }
  render() {
    const S = this.ctx.save, D = initDaily(S), nightsOpen = S.best >= NIGHTS_UNLOCK;
    if (this.mode === 'nights' && !nightsOpen) this.mode = 'classic';
    // profile: level, coins, best wave
    const L = levelOf(profileXp(S));
    $('pLevel').textContent = `Level ${L.level}`; $('pRank').innerHTML = `${L.rank}<span class="xpTo">, ${L.need - L.xp} xp to go</span>`;
    $('pXp').style.width = `${(100 * L.xp) / L.need}%`;
    $('pBest').textContent = S.best ? S.best : '-';
    // modes and the play button
    const nb = $('modeNights'); nb.disabled = !nightsOpen; nb.title = nightsOpen ? '' : `Reach wave ${NIGHTS_UNLOCK} in Classic to unlock`;
    $('nightsIco').innerHTML = nightsOpen ? ICON.moon : ICON.lock;
    for (const b of $('modeSel').children) b.classList.toggle('on', b.dataset.mode === this.mode);
    const today = dailyMods(), reward = DAILY_REWARD + 25 * Math.min(10, D.streak);
    const sub = {
      classic: S.best ? `Waves of the dead and a boss every 10th wave. Best wave ${S.best}.` : 'Waves of the dead and a boss every 10th wave.',
      nights: `Every wave is a night and coins pay double.${S.bestNights ? ` Best wave ${S.bestNights}.` : ''}`,
      daily: `${today.map((m) => m.name).join(' + ')}. ${D.claimed ? 'Today\u2019s reward is claimed.' : `Reach wave ${DAILY_GOAL} for ${reward} coins.`}`,
    }[this.mode];
    $('playSub').textContent = sub;
    this.renderRun();
    const play = $('btnPlay'); play.classList.toggle('night', this.mode === 'nights'); play.classList.toggle('daily', this.mode === 'daily');
    // continue: the run the player quit, from the break where they left it (Play starts a new one)
    const C = savedRun(S);
    $('btnContinue').classList.toggle('hidden', !C);
    if (C) $('contSub').textContent = `${MODE_NAMES[C.mode]}, wave ${C.wave + 1} next`;
    if (C) $('playSub').textContent = `New run. ${sub}`;
    // the tiles
    const ownedGuns = S.guns.length, upLv = UPGRADES.reduce((a, u) => a + (S.upg[u.id] || 0), 0), upMax = UPGRADES.reduce((a, u) => a + u.max, 0);
    const built = CAMP.filter((u) => S.camp[u.id] > 0).length;
    const nearest = S.missions.slice().sort((a, b) => b.n / b.goal - a.n / a.goal)[0];
    const tiles = [
      { id: 'loadout', icon: ICON.loadout, name: 'Loadout', sub: S.primary ? `Pistol + ${GUNS[S.primary].name}` : 'Pistol only' },
      { id: 'armory', icon: ICON.armory, name: 'Armory', sub: `${ownedGuns + 1} of ${WEAPON_ORDER.length} guns` },
      { id: 'upgrades', icon: ICON.upgrades, name: 'Upgrades', sub: `${upLv} of ${upMax} levels` },
      { id: 'avatar', icon: ICON.survivor, name: 'Survivor', sub: 'Look and outfits' },
      { id: 'camp', icon: ICON.camp, name: 'Camp', sub: built ? `${built} of ${CAMP.length} built` : 'Build your base' },
      { id: 'missions', icon: ICON.missions, name: 'Missions', sub: nearest ? `${missionText(nearest)} (${Math.min(nearest.n, nearest.goal)}/${nearest.goal})` : '' },
      { id: 'daily', icon: ICON.daily, name: 'Daily rewards', sub: D.claimed ? 'Claimed today' : `${reward} coins today`, badge: D.claimed ? '' : 'Ready' },
      { id: 'settings', icon: ICON.settings, name: 'Settings', sub: 'Sound and controls' },
      { id: 'how', icon: ICON.how, name: 'How to play', sub: 'Controls and tips' },
    ];
    $('tiles').innerHTML = tiles.map((t) => `<button class="tile" data-panel="${t.id}">${t.icon}<b>${t.name}</b><small>${esc(t.sub)}</small>${t.badge ? `<span class="badge">${t.badge}</span>` : ''}</button>`).join('');
  }
}

// ------------------------------------------------------------------ survivor (avatar editor)
export const AVATAR_TABS = [
  { id: 'looks', name: 'Outfits', keys: [] },
  { id: 'body', name: 'Body', keys: ['build', 'skin'] },
  { id: 'hair', name: 'Hair and face', keys: ['hair', 'hairColor', 'face'] },
  { id: 'clothes', name: 'Clothes', keys: ['top', 'topColor', 'camo', 'pants', 'pantsColor', 'shoes', 'gloves'] },
  { id: 'gear', name: 'Gear', keys: ['vest', 'vestColor', 'pack', 'hat', 'extra'] },
];
// a ready-made outfit changes the clothes and gear only, never the body, hair or face
const LOOK_KEYS = ['top', 'topColor', 'camo', 'pants', 'pantsColor', 'shoes', 'gloves', 'vest', 'vestColor', 'pack', 'hat', 'extra'];
const lookPieces = (look) => LOOK_KEYS.map((k) => outfitFor(k, look[k])).filter(Boolean);

// ctx: { save, sfx, onPreview(avatar), onSave(), onClose(), toast(text) }
export class AvatarEditor {
  constructor(root, ctx) { this.root = root; this.ctx = ctx; this.tab = 'looks'; this.draft = null; onButton(root, (b) => this.click(b)); }
  open() { this.draft = { ...this.ctx.save.avatar }; this.render(); }
  unowned() { return OUTFITS.filter((o) => this.draft[o.slot] === o.value && !this.ctx.save.owned.includes(o.id)); }
  render() {
    const S = this.ctx.save, tab = AVATAR_TABS.find((t) => t.id === this.tab);
    let h = `${head('Survivor', S)}<div class="tabs">${AVATAR_TABS.map((t) => `<button data-tab="${t.id}" class="${t.id === this.tab ? 'on' : ''}">${t.name}</button>`).join('')}</div><div class="opts">`;
    if (tab.id === 'looks') for (const group of ['Survival', 'Military']) {
      h += `<div><div class="optLbl">${group}</div><div class="chips">`;
      h += PRESETS.filter((p) => p.group === group).map((p) => {
        const wearing = LOOK_KEYS.every((k) => this.draft[k] === p.look[k]);
        const cost = lookPieces(p.look).filter((o) => !S.owned.includes(o.id)).reduce((a, o) => a + o.price, 0);
        return `<button class="chip${wearing ? ' on' : ''}${cost ? ' lock' : ''}" data-look="${p.id}">${esc(p.name)}${cost ? `<i>${cost}</i>` : ''}</button>`;
      }).join('');
      h += '</div></div>';
    }
    if (tab.id === 'looks') h += `<p class="optNote">An outfit dresses you in a set of pieces. Try it on, then buy the pieces you do not own yet.</p>`;
    for (const k of tab.keys) {
      const spec = AVATAR[k];
      h += `<div><div class="optLbl">${spec.label}</div><div class="chips">`;
      if (spec.colors) h += spec.colors.map((c, i) => `<button class="sw${this.draft[k] === i ? ' on' : ''}" data-k="${k}" data-v="${i}" style="background:${hex(c)}" aria-label="${spec.label} ${i + 1}"></button>`).join('');
      else h += spec.options.map((o) => {
        const lock = !owns(S, k, o.id), of = outfitFor(k, o.id);
        return `<button class="chip${this.draft[k] === o.id ? ' on' : ''}${lock ? ' lock' : ''}" data-k="${k}" data-v="${o.id}">${esc(o.name)}${lock ? `<i>${of.missions ? `${of.missions} missions` : of.price}</i>` : ''}</button>`;
      }).join('');
      h += '</div></div>';
    }
    h += '</div>';
    const need = this.unowned(), cost = need.reduce((a, o) => a + o.price, 0), earned = need.filter((o) => o.missions);
    if (earned.length) h += `<div class="buyBar"><span>${earned.map((o) => `${esc(o.name)} unlocks after ${o.missions} missions (${missionsCompleted(S)} done)`).join('. ')}</span></div>`;
    else h += need.length ? `<div class="buyBar"><span>Trying on ${need.map((o) => esc(o.name)).join(', ')}</span><button class="btn small primary" data-act="buyAll" ${S.coins < cost ? 'disabled' : ''}>Buy ${coin(cost)}</button></div>` : '';
    h += `<div class="pFoot"><button class="btn small ghost" data-act="random">Random</button><button class="btn small primary" data-act="done">Save look</button></div>`;
    this.root.innerHTML = h;
  }
  click(b) {
    if (!this.draft) return;
    const S = this.ctx.save, sfx = this.ctx.sfx, d = b.dataset;
    if (d.tab) { this.tab = d.tab; sfx.repair(); this.render(); return; }
    if (d.look) { const p = PRESETS.find((x) => x.id === d.look); if (p) { for (const k of LOOK_KEYS) this.draft[k] = p.look[k]; sfx.repair(); this.ctx.onPreview(this.draft); this.render(); } return; }
    if (d.k) { const k = d.k; this.draft[k] = AVATAR[k].colors ? +d.v : d.v; sfx.repair(); this.ctx.onPreview(this.draft); this.render(); return; }
    if (d.act === 'random') { this.draft = cleanAvatar(randomAvatar()); sfx.repair(); this.ctx.onPreview(this.draft); this.render(); }
    if (d.act === 'buyAll') {
      for (const o of this.unowned()) { const r = buyOutfit(S, o.id); if (!r.ok) { sfx.deny(); this.ctx.toast('Not enough coins'); this.render(); return; } }
      sfx.buy(); this.ctx.toast('Bought. Looking sharp.'); this.ctx.onSave(); this.render();
    }
    if (d.act === 'done' || d.act === 'back') {
      // anything still not bought goes back to what was worn before
      for (const o of this.unowned()) this.draft[o.slot] = S.avatar[o.slot];
      S.avatar = cleanAvatar(this.draft); this.ctx.onPreview(S.avatar); this.ctx.onSave(); this.ctx.onClose();
    }
  }
  cancel() { if (this.draft) this.ctx.onPreview(this.ctx.save.avatar); this.draft = null; }
}

// ------------------------------------------------------------------ armory: weapon preview, stats, unlocks and weapon upgrades
// ctx: { save, sfx, onSave(), onClose(), toast(text) }
export class ArmoryPanel {
  constructor(root, ctx) { this.root = root; this.ctx = ctx; this.cat = 'all'; this.sel = null; onButton(root, (b, d) => this.click(b, d)); }
  open() { this.sel = this.ctx.save.primary || this.sel || 'pistol'; this.render(); }
  owned(id) { return id === 'pistol' || this.ctx.save.guns.includes(id); }
  render() {
    const S = this.ctx.save, list = WEAPON_ORDER.filter((id) => this.cat === 'all' || WEAPON_INFO[id].cat === this.cat);
    if (!list.includes(this.sel)) this.sel = list[0];
    const id = this.sel, I = WEAPON_INFO[id], G = GUNS[id], unlock = GUN_UNLOCKS.find((g) => g.id === id);
    const have = this.owned(id), equipped = id === 'pistol' ? !S.primary : S.primary === id;
    const status = (w) => w === 'pistol' ? 'Always carried' : S.primary === w ? '<span class="eq">Equipped</span>' : this.owned(w) ? 'Owned' : coin(GUN_UNLOCKS.find((g) => g.id === w).price);
    let h = `${head('Armory', S)}<div class="tabs">${CATEGORIES.map((c) => `<button data-cat="${c.id}" class="${c.id === this.cat ? 'on' : ''}">${c.name}</button>`).join('')}</div><div class="arWrap"><div class="arList">`;
    h += list.map((w) => { const R = WEAPON_INFO[w].rarity; return `<button class="wcard r-${R}${w === id ? ' on' : ''}${this.owned(w) ? '' : ' locked'}" data-sel="${w}"><b>${GUNS[w].name}</b><span class="wi">${GUN_ICONS[w]}</span><small><span class="rar">${RARITY_NAMES[R]}</span>${status(w)}</small></button>`; }).join('');
    h += '</div><div class="arDetail">';
    // preview
    h += `<div class="stage r-${I.rarity}${have ? '' : ' locked'}"><span class="tagR">${RARITY_NAMES[I.rarity]}</span><span class="tagL">${have ? (equipped ? `${ICON.check}Equipped` : 'Owned') : `${ICON.lock}Locked`}</span><div class="big" data-k="${id}">${GUN_ICONS[id]}</div><i class="floor"></i></div>`;
    // name, role and actions
    let act;
    if (!have) act = `<button class="btn primary" data-gun="${id}" ${S.coins < unlock.price ? 'disabled' : ''}>Unlock ${coin(unlock.price)}</button>`;
    else if (id === 'pistol') act = S.primary ? '<button class="btn" data-equip="">Carry pistol only</button>' : '<button class="btn" disabled>Carried</button>';
    else act = equipped ? '<button class="btn" disabled>Equipped</button>' : `<button class="btn primary" data-equip="${id}">Equip</button>`;
    h += `<div class="arHead"><div><h3>${G.name}</h3><p>${I.role}. ${esc(I.desc)}</p></div><div class="arAct">${act}</div></div>`;
    // stats, with the next level of each weapon upgrade shown striped
    const per = gunMods(S), M = { ...mods(S), per }, now = gunStats(id, M);
    const nextOf = (up) => { const u = UPGRADES.find((x) => x.id === up); if ((S.upg[up] || 0) >= u.max) return null; const N = { ...mods({ upg: { ...S.upg, [up]: (S.upg[up] || 0) + 1 } }), per }; return gunStats(id, N); };
    const next = { dmg: nextOf('dmg'), mag: nextOf('mag'), reload: nextOf('reload') };
    h += '<div class="stats">' + now.map((s, i) => {
      const n = next[s.id] ? next[s.id][i].k - s.k : 0;
      return `<div class="stat"><span>${s.name}</span><div class="sbar"><i style="width:${(s.k * 100).toFixed(1)}%;animation-delay:${i * 0.05}s"></i>${n > 0.001 ? `<i class="next" style="width:${(n * 100).toFixed(1)}%"></i>` : ''}</div><output>${s.text}</output></div>`;
    }).join('') + '</div>';
    // this gun's own mods: bought once, always fitted
    h += `<p class="secT">${G.name} mods <span style="font-family:var(--body);font-weight:400;font-size:.85em">${have ? 'bought once, always fitted to this gun.' : 'unlock the gun to fit them.'}</span></p><div class="ups">`;
    for (const m of GUN_MODS.filter((x) => x.gun === id)) {
      const got = S.gunMods.includes(m.id);
      h += `<div class="up"><b>${esc(m.name)}</b><span>${esc(m.desc)}</span><button class="btn small ${got ? '' : 'primary'}" data-mod="${m.id}" ${got || !have || S.coins < m.price ? 'disabled' : ''}>${got ? 'Fitted' : coin(m.price)}</button></div>`;
    }
    h += '</div>';
    // weapon upgrades (they apply to every gun)
    h += '<p class="secT">Weapon upgrades <span style="font-family:var(--body);font-weight:400;font-size:.85em">apply to every gun. Stripes show what the next level adds.</span></p><div class="ups">';
    for (const up of WEAPON_UPS) {
      const u = UPGRADES.find((x) => x.id === up), lvl = S.upg[up] || 0, max = lvl >= u.max, cost = upgradeCost(u, lvl);
      h += `<div class="up"><b>${esc(u.name)}</b><span>${esc(u.desc)}</span>${pips(lvl, u.max)}<button class="btn small ${max ? '' : 'primary'}" data-up="${up}" ${max || S.coins < cost ? 'disabled' : ''}>${max ? 'Max' : coin(cost)}</button></div>`;
    }
    h += '</div>';
    // the melee weapon (V, or the Melee button)
    h += '<p class="secT">Melee <span style="font-family:var(--body);font-weight:400;font-size:.85em">V, or the Melee button. One is carried.</span></p><div class="ups">';
    for (const m of MELEES) {
      const got = m.id === 'knife' || S.melees.includes(m.id), on = S.melee === m.id;
      const btn = on ? '<button class="btn small" disabled>Equipped</button>' : got ? `<button class="btn small primary" data-meq="${m.id}">Equip</button>` : `<button class="btn small primary" data-mbuy="${m.id}" ${S.coins < m.price ? 'disabled' : ''}>${coin(m.price)}</button>`;
      h += `<div class="up"><b>${esc(m.name)}</b><span>${esc(m.desc)}</span>${btn}</div>`;
    }
    h += '</div></div></div>';
    this.root.innerHTML = h;
  }
  click(b, d) {
    const S = this.ctx.save, sfx = this.ctx.sfx;
    if (d.act === 'back') { this.ctx.onClose(); return; }
    if (d.mod) { const r = buyGunMod(S, d.mod); if (r.ok) { sfx.buy(); this.ctx.toast(`${GUN_MODS.find((m) => m.id === d.mod).name} fitted`); this.ctx.onSave(); } else sfx.deny(); this.render(); return; }
    if (d.mbuy) { const r = buyMelee(S, d.mbuy); if (r.ok) { sfx.buy(); this.ctx.toast(`${MELEES.find((m) => m.id === d.mbuy).name} bought and equipped`); this.ctx.onSave(); } else sfx.deny(); this.render(); return; }
    if (d.meq) { if (equipMelee(S, d.meq)) { sfx.swap(); this.ctx.toast(`${MELEES.find((m) => m.id === d.meq).name} equipped`); this.ctx.onSave(); } this.render(); return; }
    if (d.cat) { this.cat = d.cat; sfx.repair(); this.render(); return; }
    if (d.sel) { if (d.sel !== this.sel) { this.sel = d.sel; sfx.swap(); this.render(); } return; }
    if (d.gun) { const r = buyGun(S, d.gun); if (r.ok) { sfx.buy(); this.ctx.toast(`${GUNS[d.gun].name} unlocked and equipped`); this.ctx.onSave(); } else sfx.deny(); this.render(); return; }
    if (d.equip !== undefined) { equipGun(S, d.equip || null); sfx.swap(); this.ctx.toast(d.equip ? `${GUNS[d.equip].name} equipped` : 'Pistol only'); this.ctx.onSave(); this.render(); return; }
    if (d.up) { const r = buyUpgrade(S, d.up); if (r.ok) { sfx.buy(); this.ctx.onSave(); } else sfx.deny(); this.render(); }
  }
}

// ------------------------------------------------------------------ loadout: what you carry into a run
// ctx: { save, sfx, onSave(), onClose(), onPanel(id) }
export class LoadoutPanel {
  constructor(root, ctx) { this.root = root; this.ctx = ctx; onButton(root, (b, d) => this.click(b, d)); }
  open() { this.render(); }
  render() {
    const S = this.ctx.save, nades = 1 + (S.camp.bench || 0);
    const row = (id, right) => { const I = WEAPON_INFO[id]; return `<div class="item r-${I.rarity}"><span class="wi" style="width:clamp(64px,7vw,96px);color:#d6d0c0;flex:none">${GUN_ICONS[id]}</span><div class="iTxt"><b>${GUNS[id].name}</b><span>${esc(I.desc)}</span></div>${right}</div>`; };
    let h = `${head('Loadout', S)}<p class="pIntro">You carry the pistol and one primary gun. Supply drops can hand you any gun for one run.</p><div class="list">`;
    h += `<p class="secT">Sidearm</p>${row('pistol', '<button class="btn small" disabled>Always</button>')}`;
    h += '<p class="secT">Primary</p>';
    for (const g of GUN_UNLOCKS) {
      const have = S.guns.includes(g.id), on = S.primary === g.id;
      h += row(g.id, have ? (on ? '<button class="btn small" disabled>Equipped</button>' : `<button class="btn small primary" data-equip="${g.id}">Equip</button>`) : `<button class="btn small ghost" data-panel="armory">${ICON.lock.replace('<svg', '<svg style="width:1em;height:1em"')} ${g.price}</button>`);
    }
    h += `<div class="item"><div class="iTxt"><b>No primary</b><span>Go in with the pistol alone.</span></div>${S.primary ? '<button class="btn small" data-equip="">Choose</button>' : '<button class="btn small" disabled>Chosen</button>'}</div>`;
    h += `<p class="secT">Gear</p><div class="item">${ICON.grenade}<div class="iTxt"><b>${nades} grenade${nades > 1 ? 's' : ''} at the start</b><span>The Workbench in Camp adds more.</span></div><button class="btn small ghost" data-panel="camp">Camp</button></div>`;
    h += '</div>';
    this.root.innerHTML = h;
  }
  click(b, d) {
    if (d.act === 'back') { this.ctx.onClose(); return; }
    if (d.panel) { this.ctx.onPanel(d.panel); return; }
    if (d.equip !== undefined) { equipGun(this.ctx.save, d.equip || null); this.ctx.sfx.swap(); this.ctx.onSave(); this.render(); }
  }
}

// ------------------------------------------------------------------ survivor upgrades and outfits
// ctx: { save, sfx, onSave(), onWear(slot, value), onClose(), toast(text) }
export class UpgradesPanel {
  constructor(root, ctx) { this.root = root; this.ctx = ctx; this.tab = 'survivor'; onButton(root, (b, d) => this.click(b, d)); }
  open() { this.render(); }
  render() {
    const S = this.ctx.save, tab = (id, name) => `<button data-tab="${id}" class="${this.tab === id ? 'on' : ''}">${name}</button>`;
    let h = `${head('Upgrades', S)}<div class="tabs">${tab('survivor', 'Survivor')}${tab('weapons', 'Weapons')}${tab('outfits', 'Outfits')}</div><div class="list">`;
    if (this.tab === 'outfits') {
      for (const o of OUTFITS) {
        const have = S.owned.includes(o.id), worn = S.avatar[o.slot] === o.value;
        h += `<div class="item">${ICON.survivor}<div class="iTxt"><b>${esc(o.name)}</b><span>${{ top: 'Top', pants: 'Trousers', hat: 'Hat', extra: 'Extra', hair: 'Hair', face: 'Face', camo: 'Camo', vest: 'Vest', pack: 'Backpack', gloves: 'Gloves' }[o.slot] || ''}</span></div>
          ${have ? `<button class="btn small" data-wear="${o.id}" ${worn ? 'disabled' : ''}>${worn ? 'Wearing' : 'Wear'}</button>` : o.missions ? `<button class="btn small" disabled>${missionsCompleted(S)} / ${o.missions} missions</button>` : `<button class="btn small primary" data-buy="${o.id}" ${S.coins < o.price ? 'disabled' : ''}>${coin(o.price)}</button>`}</div>`;
      }
    } else {
      if (this.tab === 'survivor') h += '<p class="pIntro">Upgrades stay for good. Tough Skin adds armor on top of your health.</p>';
      for (const id of this.tab === 'survivor' ? SURVIVOR_UPS : WEAPON_UPS) h += upgradeRow(S, UPGRADES.find((u) => u.id === id));
    }
    this.root.innerHTML = `${h}</div>`;
  }
  click(b, d) {
    const S = this.ctx.save, sfx = this.ctx.sfx;
    if (d.act === 'back') { this.ctx.onClose(); return; }
    if (d.tab) { this.tab = d.tab; sfx.repair(); this.render(); return; }
    if (d.up) { const r = buyUpgrade(S, d.up); if (r.ok) { sfx.buy(); this.ctx.onSave(); } else sfx.deny(); this.render(); return; }
    if (d.buy) { const r = buyOutfit(S, d.buy); if (r.ok) { sfx.buy(); const o = OUTFITS.find((x) => x.id === d.buy); this.ctx.onWear(o.slot, o.value); this.ctx.toast(`${o.name} bought and worn`); this.ctx.onSave(); } else sfx.deny(); this.render(); return; }
    if (d.wear) { const o = OUTFITS.find((x) => x.id === d.wear); this.ctx.onWear(o.slot, o.value); sfx.repair(); this.ctx.onSave(); this.render(); }
  }
}

// ------------------------------------------------------------------ camp
// ctx: { save, sfx, onBuy(), onClose(), toast(text) }
export class CampPanel {
  constructor(root, ctx) { this.root = root; this.ctx = ctx; onButton(root, (b, d) => this.click(b, d)); }
  open() { this.render(); }
  render() {
    const S = this.ctx.save;
    let h = `${head('Camp', S)}<p class="pIntro">Your first cabin is your base. What you build here stays for good, and you can see it on the island.</p><div class="list">`;
    for (const u of CAMP) {
      const lvl = S.camp[u.id] || 0, cost = campCost(S, u.id);
      h += `<div class="item">${ICON.camp}<div class="iTxt"><b>${esc(u.name)}</b><span>${esc(u.desc(Math.max(1, cost === null ? lvl : lvl + 1)))}</span>${pips(lvl, u.costs.length)}</div>
        <button class="btn small ${cost === null ? '' : 'primary'}" data-camp="${u.id}" ${cost === null || S.coins < cost ? 'disabled' : ''}>${cost === null ? 'Max' : `${lvl ? 'Upgrade' : 'Build'} ${coin(cost)}`}</button></div>`;
    }
    this.root.innerHTML = `${h}</div>`;
  }
  click(b, d) {
    if (d.act === 'back') { this.ctx.onClose(); return; }
    if (d.camp) { const r = buyCamp(this.ctx.save, d.camp); if (r.ok) { this.ctx.sfx.buy(); this.ctx.toast('Built'); this.ctx.onBuy(); } else this.ctx.sfx.deny(); this.render(); }
  }
}

// ------------------------------------------------------------------ missions
export class MissionsPanel {
  constructor(root, ctx) {
    this.root = root; this.ctx = ctx; this.tab = 'missions';
    onButton(root, (b, d) => { if (d.act === 'back') ctx.onClose(); else if (d.tab) { this.tab = d.tab; ctx.sfx && ctx.sfx.repair(); this.render(); } });
  }
  open(tab) { if (tab) this.tab = tab; this.render(); }
  render() {
    const S = this.ctx.save, tab = (id, name) => `<button data-tab="${id}" class="${this.tab === id ? 'on' : ''}">${name}</button>`;
    let h = `${head('Missions', S)}<div class="tabs">${tab('missions', 'Missions')}${tab('records', 'Records')}</div>`;
    if (this.tab === 'records') h += `<p class="pIntro">Your survivor's records over every run.</p>${recordRows(S)}`;
    else h += `<p class="pIntro">Three at a time. Progress carries over between runs. A finished mission pays out right away, and a harder one takes its place.</p><div class="list">${missionRows(S)}</div>`;
    this.root.innerHTML = h;
  }
}
// the records tab: groups of figures (a dash for one not set yet)
export function recordRows(S) {
  const R = S.records || {}, M = S.metrics || {}, d = S.daily || {}, v = (n) => (n ? n : '-');
  const groups = [
    ['Waves', [['Best wave, Classic', v(S.best)], ['Best wave, Endless Nights', v(S.bestNights)], ['Best daily wave', v(d.best)], ['Highest extraction', R.extractWave ? `wave ${R.extractWave}` : '-']]],
    ['Fighting', [['Zombies killed', S.kills || 0], ['Headshots', R.heads || 0], ['Bosses beaten', R.bosses || 0], ['Knife kills', R.knife || 0], ['Best kill streak', R.bestStreak ? `x${R.bestStreak}` : '-']]],
    ['Runs', [['Runs played', M.runs || 0], ['Longest run', R.longestRun ? clock(R.longestRun) : '-'], ['Extractions', M.extracted || 0], ['Second chances used', (M.revAd || 0) + (M.revCoins || 0)]]],
    ['Exploring', [['Cupboards searched', M.searched || 0], ['Doorways boarded up', M.boarded || 0], ['Average break', M.breaks ? clock(Math.round(M.breakS / M.breaks)) : '-']]],
  ];
  const L = Object.values(S.landings || {}).filter((e) => e.runs).sort((a, b) => b.runs - a.runs);
  if (L.length) groups.push(['Landings', L.map((e) => [e.name, `best wave ${e.best || '-'}, ${e.runs} run${e.runs > 1 ? 's' : ''}`])]);
  return groups.map(([t, rows]) => `<p class="secT">${t}</p><div class="recs">${rows.map(([k, n]) => `<div><small>${esc(k)}</small><b>${esc(n)}</b></div>`).join('')}</div>`).join('');
}

// ------------------------------------------------------------------ daily challenge and streak
// ctx: { save, sfx, onClose(), onPlay(mode) }
export class DailyPanel {
  constructor(root, ctx) { this.root = root; this.ctx = ctx; onButton(root, (b, d) => { if (d.act === 'back') ctx.onClose(); if (d.act === 'play') ctx.onPlay('daily'); }); }
  open() { this.render(); }
  render() {
    const S = this.ctx.save, D = initDaily(S), today = dailyMods(), reward = DAILY_REWARD + 25 * Math.min(10, D.streak);
    const days = Array.from({ length: 7 }, (_, i) => `<i class="${i < Math.min(7, D.streak) ? 'on' : ''}">${i + 1}</i>`).join('');
    this.root.innerHTML = `${head('Daily rewards', S)}
      <p class="pIntro">A new challenge every day, the same for everyone. Reach wave ${DAILY_GOAL} to collect the reward. Each day in a row adds 25 coins, up to 250 more.</p>
      <div class="dailyMods">${today.map((m) => `<div class="dMod"><b>${esc(m.name)}</b><span>${esc(m.desc)}</span></div>`).join('')}</div>
      <div class="goal"><div><b>${D.claimed ? 'Reward collected' : `Reach wave ${DAILY_GOAL}`}</b><div class="pIntro">${D.best ? `Best today: wave ${D.best}` : 'Not played today'}</div></div>${D.claimed ? `<span class="done">${ICON.check.replace('<svg', '<svg style="width:1.6em;height:1.6em"')}</span>` : `<span class="wallet">${coin(reward)}</span>`}</div>
      <p class="secT">${D.streak ? `${D.streak} day streak` : 'No streak yet'}</p><div class="streak">${days}</div>
      <div class="pFoot"><button class="btn primary" data-act="play">${ICON.play.replace('<svg', '<svg style="width:1em;height:1em"')} Play today\u2019s challenge</button></div>`;
  }
}

// ------------------------------------------------------------------ settings (main page and pause screen)
// ctx: { save, sfx, onChange(key), onClose(), compact }
export class SettingsPanel {
  constructor(root, ctx) {
    this.root = root; this.ctx = ctx;
    onButton(root, (b, d) => {
      if (d.act === 'back') { ctx.onClose(); return; }
      if (d.act === 'editLayout') { ctx.onEditLayout && ctx.onEditLayout(); return; }
      if (d.act === 'resetKeys') { ctx.save.keys = defaultKeys(); this.msg = 'Keys are back to the defaults.'; ctx.sfx.repair(); ctx.onChange('keys'); this.render(); return; }
      if (d.key) { this.listenKey(d.key); return; }
      if (d.set) { const v = d.v === 'true' ? true : d.v === 'false' ? false : d.v; ctx.save[d.set] = v; for (const x of b.parentNode.children) x.classList.toggle('on', x === b); ctx.sfx.repair(); ctx.onChange(d.set); }
    });
    root.addEventListener('input', (e) => { const r = e.target; if (!r.dataset.range) return; const v = +r.value / 100; ctx.save[r.dataset.range] = v; r.parentNode.querySelector('output').textContent = r.dataset.unit === '%' ? `${r.value}%` : `${v.toFixed(2)}x`; ctx.onChange(r.dataset.range, true); });
    root.addEventListener('change', (e) => { if (e.target.dataset.range) ctx.onChange(e.target.dataset.range); });
  }
  open() { this.msg = ''; this.render(); }
  // Settings > Keys: the next key pressed goes to action (Escape cancels); a key already in use swaps over
  listenKey(action) {
    const S = this.ctx.save, A = KEY_ACTIONS.find((a) => a.id === action);
    if (this.onKey) window.removeEventListener('keydown', this.onKey, true);
    this.listen = action; this.msg = `Press a key for ${A.name}. Esc cancels.`; this.render();
    this.onKey = (e) => {
      e.preventDefault(); e.stopImmediatePropagation(); // the game never sees this key press
      window.removeEventListener('keydown', this.onKey, true); this.onKey = null; this.listen = null;
      if (e.code === 'Escape') this.msg = '';
      else {
        const r = bindKey(S, action, e.code);
        if (r.ok) { this.ctx.sfx.repair(); this.ctx.onChange('keys'); this.msg = r.swapped ? `${keyName(e.code)} was on ${KEY_ACTIONS.find((a) => a.id === r.swapped).name}; that now uses ${keyName(S.keys[r.swapped])}.` : `${A.name}: ${keyName(e.code)}`; }
        else { this.ctx.sfx.deny(); this.msg = r.reason === 'reserved' ? `${keyName(e.code)} is kept for the game (Esc, Enter, Tab, 1, 2, 3).` : 'That key cannot be used.'; }
      }
      this.render();
    };
    window.addEventListener('keydown', this.onKey, true);
  }
  render() {
    const S = this.ctx.save, seg = (key, opts) => `<div class="seg">${opts.map(([v, name]) => `<button data-set="${key}" data-v="${v}" class="${String(S[key]) === String(v) ? 'on' : ''}">${name}</button>`).join('')}</div>`;
    let h = this.ctx.compact ? '' : `${head('Settings', S)}<div class="list">`;
    h += `<div class="set"><b>Camera</b>${seg('view', [['first', 'First person'], ['third', 'Over the shoulder']])}</div>`;
    // gameplay: difficulty and class are chosen before a run; the defaults are the game as it always was
    if (!this.ctx.compact) {
      h += `<div class="set"><b>Difficulty</b>${seg('difficulty', Object.entries(DIFFICULTY).map(([k, d]) => [k, d.name]))}<span>Easy: zombies have less health and hit softer, and pay 20% less. Hard: tougher, faster and harder-hitting, and pay 35% more. The daily challenge is always Normal.</span></div>`;
      h += `<div class="set"><b>Class</b>${seg('cls', Object.entries(CLASSES).map(([k, c]) => [k, c.name]))}<span>${CLASSES[S.cls] ? CLASSES[S.cls].desc : ''}</span></div>`;
      const skins = GUN_SKINS.filter((k) => skinUnlocked(S, k.id)), locked = GUN_SKINS.filter((k) => !skinUnlocked(S, k.id));
      h += `<div class="set"><b>Gun skin</b>${seg('gunSkin', skins.map((k) => [k.id, k.name]))}<span>${locked.length ? `Earn more by reaching a wave: ${locked.map((k) => `${k.name} at wave ${k.wave}`).join(', ')}.` : 'Every skin earned.'}</span></div>`;
      h += `<div class="set"><b>Cover</b>${seg('cover', [[false, 'Off'], [true, 'On']])}<span>On: trunks, vehicles and barricades stop your bullets (and hide zombies behind them).</span></div>`;
    }
    h += `<div class="set"><b>Flashlight battery</b>${seg('battery', [[false, 'Off'], [true, 'On']])}<span>On: the flashlight runs down at night (F switches it) and charges in a house or between waves.</span></div>`;    const pct = (key, name) => `<div class="set"><b>${name}</b><output>${Math.round(S[key] * 100)}%</output><input type="range" min="0" max="100" step="5" value="${Math.round(S[key] * 100)}" data-range="${key}" data-unit="%" aria-label="${name}"></div>`;
    h += `<div class="set"><b>Sound</b>${seg('sound', [[true, 'On'], [false, 'Muted']])}</div>`;
    h += pct('vol', 'Master volume') + pct('musicVol', 'Music') + pct('sfxVol', 'Sound effects') + pct('ambVol', 'Ambience');
    h += `<div class="set"><b>Mouse sensitivity</b><output>${S.sens.toFixed(2)}x</output><input type="range" min="20" max="250" step="5" value="${Math.round(S.sens * 100)}" data-range="sens" aria-label="Mouse sensitivity"></div>`;
    if (document.body.classList.contains('touch')) { // phone controls
      h += `<div class="set"><b>Look sensitivity (touch)</b><output>${S.touchSens.toFixed(2)}x</output><input type="range" min="30" max="250" step="5" value="${Math.round(S.touchSens * 100)}" data-range="touchSens" aria-label="Touch look sensitivity"></div>`;
      h += pct('tSize', 'Button size') + pct('tOpacity', 'Button opacity');
      h += `<div class="set"><b>Controls</b>${seg('tLeft', [[false, 'Stick left'], [true, 'Stick right']])}</div>`;
      h += `<div class="set"><b>Joystick</b>${seg('tFloat', [[false, 'Fixed'], [true, 'Under your thumb']])}</div>`;
      h += `<div class="set"><b>Aim help</b>${seg('aimAssist', [[true, 'On'], [false, 'Off']])}<span>While you fire, aim or look, the view leans gently toward the zombie nearest the crosshair.</span></div>`;
      h += `<div class="set"><b>Auto-fire</b>${seg('autoFire', [[false, 'Off'], [true, 'On']])}<span>Fires on its own while a zombie is under the crosshair.</span></div>`;
      h += '<div class="set"><b>Button layout</b><button class="btn small" data-act="editLayout">Customize</button><span>Drag each button where your thumb wants it, make it bigger or smaller, or hide the ones you never use.</span></div>';
      h += `<div class="set"><b>Vibration</b>${seg('haptics', [[true, 'On'], [false, 'Off']])}<span>A short buzz when you are hit, for headshot kills, melee hits and blasts nearby.</span></div>`;
    }
    h += `<div class="set"><b>Camera shake</b>${seg('shake', [[true, 'On'], [false, 'Off']])}</div>`;
    h += `<div class="set"><b>Slow motion</b>${seg('slowmo', [[true, 'On'], [false, 'Off']])}<span>The world slows for a moment on the last kill of a wave and on a boss, and stops for a split second on a headshot kill.</span></div>`;
    h += `<div class="set"><b>Blood</b>${seg('blood', [[true, 'On'], [false, 'Off']])}</div>`;
    h += `<div class="set"><b>Danger arrows</b>${seg('threatArrows', [[true, 'On'], [false, 'Off']])}<span>Arrows round the crosshair point at zombies close behind or beside you.</span></div>`;
    h += `<div class="set"><b>Subtitles</b>${seg('subs', [[false, 'Off'], [true, 'On']])}<span>Says what you hear and where from: groans, roars, acid, a ground slam. Works with the sound off.</span></div>`;
    h += `<div class="set"><b>Tips</b>${seg('tipsOn', [[true, 'On'], [false, 'Off']])}<span>Short hints during play (knife, roll, grenade), each shown once.</span></div>`;
    if (!this.ctx.compact && !document.body.classList.contains('touch')) { // a computer: the keys can be changed
      h += '<p class="secT">Keys <span style="font-family:var(--body);font-weight:400;font-size:.85em">click one, then press the new key. The arrow keys, right Shift, left Ctrl and 1 / 2 always work too.</span></p><div class="keys">';
      for (const a of KEY_ACTIONS) h += `<div class="key"><span>${esc(a.name)}</span><button class="btn small${this.listen === a.id ? ' primary' : ''}" data-key="${a.id}" aria-label="${esc(a.name)}: ${esc(keyName(S.keys[a.id]))}">${this.listen === a.id ? 'Press a key' : esc(keyName(S.keys[a.id]))}</button></div>`;
      h += `</div><div class="keyFoot"><p class="keyMsg" aria-live="polite">${esc(this.msg || '')}</p><button class="btn small" data-act="resetKeys">Reset keys</button></div>`;
    }
    h += `<div class="set"><b>Frame rate</b>${seg('perf', [[false, 'Hidden'], [true, 'Shown']])}<span>Shows frames per second, draw calls, zombies and resolution while you play, to check how a device copes.</span></div>`;
    h += `<div class="set"><b>Weather</b>${seg('weather', [[true, 'On'], [false, 'Off']])}</div>`;
    if (!this.ctx.compact) h += `<div class="set"><b>Graphics</b>${seg('gfx', [['auto', 'Auto'], ['low', 'Low'], ['medium', 'Medium'], ['high', 'High']])}<span>Low runs best on older devices. High adds denser rain, softer shadows and more lamplight. Applies on the next load.</span></div></div>`;
    this.root.innerHTML = h;
  }
}
