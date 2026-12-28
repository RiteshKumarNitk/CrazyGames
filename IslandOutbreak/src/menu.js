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
import { VERSION, BUILD } from './version.js';
import { Platform } from './sdk.js';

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

// ------------------------------------------------------------------ modes and unlocks (plain data: sim-test checks them)
// the three modes as cards: open, or locked with what opens it and how close the player is
export function modeCards(S, D = initDaily(S), today = dailyMods()) {
  const best = S.best || 0, open = best >= NIGHTS_UNLOCK, reward = DAILY_REWARD + 25 * Math.min(10, D.streak || 0);
  return [
    { id: 'classic', name: 'Classic', icon: 'skull', open: true, status: best ? `Best wave ${best}` : 'Start here',
      desc: `Waves of the dead and a boss every 10th wave.${best ? ` Best wave ${best}.` : ''}` },
    { id: 'nights', name: 'Endless Nights', short: 'Nights', icon: 'moon', open, status: open ? (S.bestNights ? `Best wave ${S.bestNights}` : 'Coins pay double') : `Wave ${NIGHTS_UNLOCK} in Classic`,
      progress: open ? null : Math.min(1, best / NIGHTS_UNLOCK), lock: `Endless Nights opens at wave ${NIGHTS_UNLOCK} in Classic. Your best is ${best}.`,
      desc: `Every wave is a night and coins pay double.${S.bestNights ? ` Best wave ${S.bestNights}.` : ''}` },
    { id: 'daily', name: 'Daily', icon: 'daily', open: true, status: D.claimed ? 'Done today' : `${reward} coins today`,
      desc: `${today.map((m) => m.name).join(' + ')}. ${D.claimed ? 'Today\u2019s reward is claimed.' : `Reach wave ${DAILY_GOAL} for ${reward} coins.`}` },
  ].map((c) => { const C = c.open && savedRun(S, undefined, c.id); return C ? { ...c, status: `Saved, wave ${C.wave + 1}`, saved: true } : c; }); // a mode's card says when it has a saved run
}
// everything there is to earn: what it takes, how far along (have of need), and whether it is done
export function unlockList(S) {
  const best = S.best || 0, n = missionsCompleted(S), out = [];
  const add = (group, name, how, have, need, done = have >= need) => out.push({ group, name, how, have: Math.max(0, Math.min(have, need)), need, done: !!done });
  add('Modes', 'Endless Nights', `Reach wave ${NIGHTS_UNLOCK} in Classic`, best, NIGHTS_UNLOCK);
  add('Modes', 'Weekly challenge', `Reach wave ${WEEKLY_UNLOCK} in Classic`, best, WEEKLY_UNLOCK);
  for (const g of GUN_UNLOCKS) add('Guns', g.name, `${g.price} coins in the Armory`, S.coins || 0, g.price, (S.guns || []).includes(g.id));
  for (const k of GUN_SKINS) if (k.wave) add('Gun skins', k.name, `Reach wave ${k.wave} in Classic`, best, k.wave);
  for (const o of OUTFITS) if (o.missions) add('Outfits', o.name, `Finish ${o.missions} missions`, n, o.missions);
  return out;
}
// the next thing within reach: the nearest wave unlock, then an outfit from missions, then the cheapest gun
export function nextUnlock(S) {
  const L = unlockList(S).filter((u) => !u.done), near = (g) => L.filter((u) => g.includes(u.group)).sort((a, b) => a.need - b.need)[0];
  return near(['Modes', 'Gun skins']) || near(['Outfits']) || near(['Guns']) || null;
}

// ------------------------------------------------------------------ home
// the mode cards, Play (and Continue), the run setup in one line, the next unlock, and six tiles; daily rewards,
// settings and help sit as icons beside the profile
// ctx: { save, sfx, toast(text), onPlay(mode) (the mode's saved run, else a new one), onNew(mode), onPanel(id), onContinue(mode) }
export class HomeMenu {
  constructor(ctx) {
    this.ctx = ctx; this.mode = MODE_NAMES[ctx.save.lastMode] ? ctx.save.lastMode : 'classic';
    $('playIco').innerHTML = ICON.play; $('contIco').innerHTML = ICON.resume; $('pRankIco').innerHTML = ICON.rank; $('pBestIco').innerHTML = ICON.wave;
    $('setupIco').outerHTML = ICON.tune; $('setupGo').insertAdjacentHTML('beforeend', ICON.next);
    for (const b of $('util').children) b.insertAdjacentHTML('afterbegin', ICON[b.dataset.panel]);
    onButton($('modeSel'), (b, d) => this.pick(d.mode, b));
    // the mode cards are a radio group: the arrow keys move between them
    $('modeSel').addEventListener('keydown', (e) => {
      const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!k) return;
      e.preventDefault(); const open = modeCards(ctx.save).filter((c) => c.open).map((c) => c.id), i = open.indexOf(this.mode);
      this.pick(open[(i + k + open.length) % open.length]); const on = $('modeSel').querySelector('.on'); if (on) on.focus();
    });
    $('btnPlay').addEventListener('click', () => ctx.onPlay(this.mode));
    // the row under Play: with a saved run of this mode it starts over, on a second press within 4 s (the saved run is
    // lost); otherwise it goes on with another mode's saved run
    $('btnContinue').addEventListener('click', () => {
      const b = $('btnContinue');
      if (b.dataset.act !== 'new') { ctx.onContinue(b.dataset.mode || null); return; }
      if (!this.armed) {
        this.armed = true; ctx.sfx.click(); clearTimeout(this.armT); this.armT = setTimeout(() => { this.armed = false; this.render(); }, 4000);
        b.classList.add('armed'); b.querySelector('b').textContent = 'Press again to start over'; $('contSub').textContent = `Your saved run at wave ${b.dataset.wave} will be lost`;
        return;
      }
      clearTimeout(this.armT); this.armed = false; ctx.onNew(this.mode);
    });
    $('btnSetup').addEventListener('click', () => ctx.onPanel('run'));
    $('nextUp').addEventListener('click', () => ctx.onPanel('unlocks'));
    onButton($('tiles'), (b, d) => ctx.onPanel(d.panel));
    onButton($('util'), (b, d) => ctx.onPanel(d.panel));
  }
  // a locked mode says what opens it (and shakes) instead of being picked
  pick(mode, b = null) {
    const c = modeCards(this.ctx.save).find((m) => m.id === mode); if (!c) return;
    if (!c.open) {
      this.ctx.sfx.deny(); if (this.ctx.toast) this.ctx.toast(c.lock, 3);
      if (b) { b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); }
      return;
    }
    if (this.mode !== mode) { this.mode = mode; this.ctx.sfx.click(); this.render(); }
  }
  // difficulty, class and the weekly challenge as chips (a dim chip is off)
  setupChips() {
    const S = this.ctx.save, daily = this.mode === 'daily', dif = daily ? 'normal' : DIFFICULTY[S.difficulty] ? S.difficulty : 'normal';
    const c = S.cls !== 'none' && CLASSES[S.cls], wOpen = (S.best || 0) >= WEEKLY_UNLOCK, wOn = wOpen && !daily && S.mutOn;
    const chip = (on, t) => `<span class="${on ? '' : 'off'}">${esc(t)}</span>`;
    return chip(true, DIFFICULTY[dif].name) + chip(!!c, c ? c.name : 'No class') + chip(wOn, wOn ? weeklyMutator().name : daily ? 'No weekly' : wOpen ? 'Weekly off' : `Weekly at wave ${WEEKLY_UNLOCK}`);
  }
  render() {
    const S = this.ctx.save, D = initDaily(S), cards = modeCards(S, D);
    if (!cards.some((c) => c.id === this.mode && c.open)) this.mode = 'classic';
    // profile: level, coins, best wave
    const L = levelOf(profileXp(S));
    $('pLevel').textContent = `Level ${L.level}`; $('pRank').innerHTML = `${L.rank}<span class="xpTo">, ${L.need - L.xp} xp to go</span>`;
    $('pXp').style.width = `${(100 * L.xp) / L.need}%`;
    $('pBest').textContent = S.best ? S.best : '-';
    // the mode cards
    const focused = document.activeElement && $('modeSel').contains(document.activeElement);
    $('modeSel').innerHTML = cards.map((c) => `<button class="mCard m-${c.id}${c.id === this.mode ? ' on' : ''}${c.open ? '' : ' locked'}" data-mode="${c.id}" role="radio" aria-checked="${c.id === this.mode}" tabindex="${c.id === this.mode ? 0 : -1}" title="${esc(c.open ? c.desc : c.lock)}"><span class="mIco">${c.open ? ICON[c.icon] : ICON.lock}</span><b>${c.short ? `<span class="mFull">${esc(c.name)}</span><span class="mShort">${esc(c.short)}</span>` : esc(c.name)}</b><small>${esc(c.status)}</small>${c.progress != null ? `<i class="mBar"><i style="width:${Math.round(c.progress * 100)}%"></i></i>` : ''}</button>`).join('');
    if (focused) { const on = $('modeSel').querySelector('.on'); if (on) on.focus(); }
    const cur = cards.find((c) => c.id === this.mode);
    $('playSub').textContent = cur.desc;
    const play = $('btnPlay'); play.classList.toggle('night', this.mode === 'nights'); play.classList.toggle('daily', this.mode === 'daily');
    play.setAttribute('aria-label', `Play ${MODE_NAMES[this.mode]}`);
    // a saved run of this mode: Play goes on from it (the break where the player left it) and the row under it starts
    // over; with none, the row offers the run of another mode that was saved last
    const mine = savedRun(S, undefined, this.mode), other = mine ? null : savedRun(S), row = $('btnContinue');
    play.classList.toggle('goOn', !!mine); play.querySelector('.pl').textContent = mine ? 'CONTINUE' : 'PLAY';
    $('playIco').innerHTML = mine ? ICON.resume : ICON.play;
    if (mine) { $('playSub').textContent = `Wave ${mine.wave + 1} next. Your ${MODE_NAMES[this.mode]} run is saved.`; play.setAttribute('aria-label', `Continue ${MODE_NAMES[this.mode]}, wave ${mine.wave + 1} next`); }
    clearTimeout(this.armT); this.armed = false; row.classList.remove('armed');
    row.classList.toggle('hidden', !mine && !other);
    Object.assign(row.dataset, { act: mine ? 'new' : 'other', mode: (mine || other || {}).mode || '', wave: mine ? mine.wave + 1 : '' });
    $('contIco').innerHTML = mine ? ICON.play : ICON.resume;
    row.querySelector('b').textContent = mine ? 'New run' : 'Continue survival';
    $('contSub').textContent = mine ? `Start ${MODE_NAMES[this.mode]} again from wave 1` : other ? `${MODE_NAMES[other.mode]}, wave ${other.wave + 1} next` : '';
    // the run setup line and the next unlock
    $('setupChips').innerHTML = this.setupChips();
    const N = nextUnlock(S), gun = N && N.group === 'Guns';
    $('nextUp').innerHTML = N ? `${gun ? ICON.armory : ICON.unlock}<span>Next unlock: <b>${esc(N.name)}</b>. ${esc(N.how)}</span><em>${N.have}/${N.need}</em><i class="nuBar"><i style="width:${Math.round((100 * N.have) / N.need)}%"></i></i>` : '';
    $('nextUp').setAttribute('aria-label', N ? `Unlocks. Next: ${N.name}, ${N.how}, ${N.have} of ${N.need}` : 'Unlocks');
    $('uDailyDot').classList.toggle('hidden', !!D.claimed);
    // the tiles
    const ownedGuns = (S.guns || []).length, upLv = UPGRADES.reduce((a, u) => a + (S.upg[u.id] || 0), 0), upMax = UPGRADES.reduce((a, u) => a + u.max, 0);
    const built = CAMP.filter((u) => S.camp[u.id] > 0).length, buy = GUN_UNLOCKS.some((g) => !(S.guns || []).includes(g.id) && S.coins >= g.price);
    const nearest = S.missions.slice().sort((a, b) => b.n / b.goal - a.n / a.goal)[0];
    const tiles = [
      { id: 'loadout', icon: ICON.loadout, name: 'Loadout', sub: S.primary ? `Pistol + ${GUNS[S.primary].name}` : 'Pistol only' },
      { id: 'armory', icon: ICON.armory, name: 'Armory', sub: `${ownedGuns + 1} of ${WEAPON_ORDER.length} guns`, badge: buy ? 'Buy' : '' },
      { id: 'upgrades', icon: ICON.upgrades, name: 'Upgrades', sub: `${upLv} of ${upMax} levels` },
      { id: 'avatar', icon: ICON.survivor, name: 'Survivor', sub: 'Look and outfits' },
      { id: 'camp', icon: ICON.camp, name: 'Camp', sub: built ? `${built} of ${CAMP.length} built` : 'Build your base' },
      { id: 'missions', icon: ICON.missions, name: 'Missions', sub: nearest ? `${missionText(nearest)} (${Math.min(nearest.n, nearest.goal)}/${nearest.goal})` : '' },
    ];
    $('tiles').innerHTML = tiles.map((t) => `<button class="tile" data-panel="${t.id}" aria-label="${esc(`${t.name}: ${t.sub}`)}">${t.icon}<b>${t.name}</b><small>${esc(t.sub)}</small>${t.badge ? `<span class="badge">${t.badge}</span>` : ''}</button>`).join('');
  }
}

// ------------------------------------------------------------------ run setup: difficulty, class, the weekly challenge
// ctx: { save, sfx, mode(), onClose(), onPlay(mode), onSetting(key) }
export class RunPanel {
  constructor(root, ctx) {
    this.root = root; this.ctx = ctx;
    onButton(root, (b, d) => {
      const S = ctx.save;
      if (d.act === 'back') { ctx.onClose(); return; }
      if (d.act === 'play') { ctx.onPlay(ctx.mode()); return; }
      const key = d.dif ? 'difficulty' : d.cls ? 'cls' : d.mut ? 'mutOn' : null; if (!key) return;
      S[key] = key === 'mutOn' ? d.mut === 'on' : d.dif || d.cls;
      ctx.sfx.click(); if (ctx.onSetting) ctx.onSetting(key); this.render();
    });
  }
  open() { this.render(); }
  render() {
    const S = this.ctx.save, mode = this.ctx.mode(), daily = mode === 'daily';
    const pct = (k) => `${Math.round(k * 100)}%`, more = (k) => (k === 1 ? 'Normal' : `${k > 1 ? '+' : '\u2212'}${Math.round(Math.abs(k - 1) * 100)}%`);
    const dif = daily ? 'normal' : DIFFICULTY[S.difficulty] ? S.difficulty : 'normal', cls = CLASSES[S.cls] ? S.cls : 'none';
    let h = `${head('Run setup', S)}<p class="pIntro">Kept for every new run until you change it. Health and damage are the zombies'.</p><div class="list">`;
    h += `<p class="secT">Difficulty</p><div class="optGrid three">${Object.entries(DIFFICULTY).map(([k, v]) => `<button class="opt${k === dif ? ' on' : ''}" data-dif="${k}" aria-pressed="${k === dif}" ${daily ? 'disabled' : ''}><b>${v.name}</b><span class="st">Health<em>${pct(v.hp)}</em></span><span class="st">Damage<em>${pct(v.dmg)}</em></span><span class="st">Coins<em>${more(v.coins)}</em></span></button>`).join('')}</div>`;
    if (daily) h += '<p class="optNote">The daily challenge is the same for everyone, so it always runs at Normal.</p>';
    h += `<p class="secT">Class</p><div class="optGrid two">${Object.entries(CLASSES).map(([k, c]) => `<button class="opt${k === cls ? ' on' : ''}" data-cls="${k}" aria-pressed="${k === cls}"><b>${k === 'none' ? 'No class' : esc(c.name)}</b><span>${esc(k === 'none' ? 'The plain survivor: no bonus and no catch.' : c.desc)}</span></button>`).join('')}</div>`;
    const M = weeklyMutator(), Wk = initWeekly(S), best = S.best || 0, open = best >= WEEKLY_UNLOCK, on = open && !daily && S.mutOn;
    h += '<p class="secT">Weekly challenge</p>';
    if (!open) h += `<div class="lockBox">${ICON.lock}<b>Opens at wave ${WEEKLY_UNLOCK} in Classic</b><span>Your best is ${best}. Every week brings a new twist that pays extra coins.</span><div class="misBar"><i style="width:${Math.round((100 * best) / WEEKLY_UNLOCK)}%"></i></div></div>`;
    else {
      h += `<div class="optGrid two"><button class="opt${on ? '' : ' on'}" data-mut="off" aria-pressed="${!on}" ${daily ? 'disabled' : ''}><b>Off</b><span>The island as it always is.</span></button>`;
      h += `<button class="opt${on ? ' on' : ''}" data-mut="on" aria-pressed="${on}" ${daily ? 'disabled' : ''}><b>${esc(M.name)}</b><span>${esc(M.desc)}. Coins +${Math.round((M.coins - 1) * 100)}%. ${Wk.claimed ? 'This week\u2019s goal is done.' : `Reach wave ${WEEKLY_GOAL} for ${WEEKLY_REWARD} coins this week.`}</span></button></div>`;
      if (daily) h += '<p class="optNote">The daily challenge runs without the weekly twist.</p>';
    }
    h += `</div><div class="pFoot"><button class="btn primary" data-act="play">${ICON.play.replace('<svg', '<svg style="width:1em;height:1em"')} Play ${esc(MODE_NAMES[mode])}</button></div>`;
    this.root.innerHTML = h;
  }
}

// ------------------------------------------------------------------ unlocks: everything there is to earn
// ctx: { save, sfx, onClose() }
export class UnlocksPanel {
  constructor(root, ctx) { this.root = root; this.ctx = ctx; onButton(root, (b, d) => { if (d.act === 'back') ctx.onClose(); }); }
  open() { this.render(); }
  render() {
    const S = this.ctx.save, L = unlockList(S), done = L.filter((u) => u.done).length;
    let h = `${head('Unlocks', S)}<p class="pIntro">${done} of ${L.length} earned. Waves count your best run in Classic; guns are bought with coins in the Armory; outfits come with finished missions.</p><div class="list">`;
    for (const g of [...new Set(L.map((u) => u.group))]) {
      h += `<p class="secT">${g}</p>`;
      for (const u of L.filter((x) => x.group === g)) {
        const n = u.done ? (g === 'Guns' ? 'Owned' : 'Unlocked') : g === 'Guns' ? (u.have >= u.need ? '<span class="uBuy">Buy now</span>' : coin(u.need)) : `${u.have}/${u.need}`;
        h += `<div class="unl${u.done ? ' done' : ''}">${u.done ? ICON.check : ICON.lock}<b>${esc(u.name)}</b><small>${esc(u.how)}</small><span class="uN">${n}</span>${u.done ? '' : `<div class="misBar"><i style="width:${Math.round((100 * u.have) / u.need)}%"></i></div>`}</div>`;
      }
    }
    this.root.innerHTML = h + '</div>';
  }
}

// ------------------------------------------------------------------ survivor (avatar editor)
export const AVATAR_TABS = [
  { id: 'looks', name: 'Outfits', keys: [] },
  { id: 'body', name: 'Body', keys: ['frame', 'build', 'skin'] },
  { id: 'hair', name: 'Hair and face', keys: ['faceShape', 'eyeColor', 'hair', 'hairColor', 'face'] },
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
    if (d.tab) { this.tab = d.tab; sfx.click(); this.render(); return; }
    if (d.look) { const p = PRESETS.find((x) => x.id === d.look); if (p) { for (const k of LOOK_KEYS) this.draft[k] = p.look[k]; sfx.click(); this.ctx.onPreview(this.draft); this.render(); } return; }
    if (d.k) { const k = d.k; this.draft[k] = AVATAR[k].colors ? +d.v : d.v; sfx.click(); this.ctx.onPreview(this.draft); this.render(); return; }
    if (d.act === 'random') { this.draft = cleanAvatar(randomAvatar()); sfx.click(); this.ctx.onPreview(this.draft); this.render(); }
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
    h += `<p class="secT">${G.name} mods <span style="font-family:var(--body);font-weight:400;font-size:.85em">${have ? 'bought once, always fitted to this gun.' : 'unlock the gun to fit them.'}</span></p><div class="ups${GUN_MODS.filter((x) => x.gun === id).length > 3 ? ' four' : ''}">`;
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
    if (d.cat) { this.cat = d.cat; sfx.click(); this.render(); return; }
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
    if (d.tab) { this.tab = d.tab; sfx.click(); this.render(); return; }
    if (d.up) { const r = buyUpgrade(S, d.up); if (r.ok) { sfx.buy(); this.ctx.onSave(); } else sfx.deny(); this.render(); return; }
    if (d.buy) { const r = buyOutfit(S, d.buy); if (r.ok) { sfx.buy(); const o = OUTFITS.find((x) => x.id === d.buy); this.ctx.onWear(o.slot, o.value); this.ctx.toast(`${o.name} bought and worn`); this.ctx.onSave(); } else sfx.deny(); this.render(); return; }
    if (d.wear) { const o = OUTFITS.find((x) => x.id === d.wear); this.ctx.onWear(o.slot, o.value); sfx.click(); this.ctx.onSave(); this.render(); }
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
    onButton(root, (b, d) => { if (d.act === 'back') ctx.onClose(); else if (d.tab) { this.tab = d.tab; ctx.sfx && ctx.sfx.click(); this.render(); } });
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
    ['Waves', [['Best wave, Classic', v(S.best)], ['Best wave, Endless Nights', v(S.bestNights)], ['Best daily wave', v(d.best)]]],
    ['Fighting', [['Zombies killed', S.kills || 0], ['Headshots', R.heads || 0], ['Bosses beaten', R.bosses || 0], ['Knife kills', R.knife || 0], ['Best kill streak', R.bestStreak ? `x${R.bestStreak}` : '-']]],
    ['Runs', [['Runs played', M.runs || 0], ['Longest run', R.longestRun ? clock(R.longestRun) : '-'], ['Second chances used', (M.revAd || 0) + (M.revCoins || 0)]]],
    ['Exploring', [['Cupboards searched', M.searched || 0], ['Doorways boarded up', M.boarded || 0], ['Barricades taken down', M.unbuilt || 0], ['Average break', M.breaks ? clock(Math.round(M.breakS / M.breaks)) : '-']]],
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
// four tabs (Game, Controls, Sound, Display) instead of one long list; sliders have - / + steps for a thumb
// ctx: { save, sfx, onChange(key), onClose(), compact }
export const SETTING_TABS = [['game', 'Game'], ['controls', 'Controls'], ['sound', 'Sound'], ['display', 'Display']];
export class SettingsPanel {
  constructor(root, ctx) {
    this.root = root; this.ctx = ctx; this.tab = 'game';
    onButton(root, (b, d) => {
      if (d.act === 'back') { ctx.onClose(); return; }
      if (d.stab) { this.tab = d.stab; this.render(); return; }
      if (d.step) { const r = b.parentNode.querySelector('input'); r.value = Math.min(+r.max, Math.max(+r.min, +r.value + Math.sign(+d.d) * +r.step * 2)); r.dispatchEvent(new Event('input', { bubbles: true })); r.dispatchEvent(new Event('change', { bubbles: true })); return; }
      if (d.act === 'editLayout') { ctx.onEditLayout && ctx.onEditLayout(); return; }
      if (d.act === 'resetKeys') { ctx.save.keys = defaultKeys(); this.msg = 'Keys are back to the defaults.'; ctx.sfx.click(); ctx.onChange('keys'); this.render(); return; }
      if (d.key) { this.listenKey(d.key); return; }
      if (d.set) { const v = d.v === 'true' ? true : d.v === 'false' ? false : d.v; ctx.save[d.set] = v; for (const x of b.parentNode.children) x.classList.toggle('on', x === b); ctx.sfx.click(); ctx.onChange(d.set); }
    });
    root.addEventListener('input', (e) => {
      const r = e.target; if (!r.dataset.range) return; const v = +r.value / 100; ctx.save[r.dataset.range] = v;
      r.style.setProperty('--p', `${(100 * (r.value - r.min)) / (r.max - r.min)}%`);
      r.closest('.set').querySelector('output').textContent = r.dataset.unit === '%' ? `${r.value}%` : `${v.toFixed(2)}x`; ctx.onChange(r.dataset.range, true);
    });
    root.addEventListener('change', (e) => { if (e.target.dataset.range) ctx.onChange(e.target.dataset.range); });
  }
  open() { this.msg = ''; if (this.listen) this.tab = 'controls'; this.render(); }
  // Settings > Keys: the next key pressed goes to action (Escape cancels); a key already in use swaps over
  // (the same button again cancels too; on Playgama only that, as the game may not use Esc there)
  listenKey(action) {
    const S = this.ctx.save, A = KEY_ACTIONS.find((a) => a.id === action);
    if (this.onKey) window.removeEventListener('keydown', this.onKey, true);
    if (this.listen === action) { this.onKey = null; this.listen = null; this.msg = ''; this.render(); return; }
    this.listen = action; this.msg = `Press a key for ${A.name}. ${Platform.noEsc ? 'Click it again to cancel.' : 'Esc cancels.'}`; this.render();
    this.onKey = (e) => {
      if (e.code === 'Escape' && Platform.noEsc) return; // left to the browser
      e.preventDefault(); e.stopImmediatePropagation(); // the game never sees this key press
      window.removeEventListener('keydown', this.onKey, true); this.onKey = null; this.listen = null;
      if (e.code === 'Escape') this.msg = '';
      else {
        const r = bindKey(S, action, e.code);
        if (r.ok) { this.ctx.sfx.click(); this.ctx.onChange('keys'); this.msg = r.swapped ? `${keyName(e.code)} was on ${KEY_ACTIONS.find((a) => a.id === r.swapped).name}; that now uses ${keyName(S.keys[r.swapped])}.` : `${A.name}: ${keyName(e.code)}`; }
        else { this.ctx.sfx.deny(); this.msg = r.reason === 'reserved' ? `${keyName(e.code)} is kept for the game (Esc, Enter, Tab, 1, 2, 3).` : 'That key cannot be used.'; }
      }
      this.render();
    };
    window.addEventListener('keydown', this.onKey, true);
  }
  render() {
    const S = this.ctx.save, touch = document.body.classList.contains('touch'), compact = this.ctx.compact, tab = this.tab;
    const seg = (key, opts) => `<div class="seg">${opts.map(([v, name]) => `<button data-set="${key}" data-v="${v}" class="${String(S[key]) === String(v) ? 'on' : ''}" aria-pressed="${String(S[key]) === String(v)}">${name}</button>`).join('')}</div>`;
    const set = (name, body, note = '') => `<div class="set"><b>${name}</b>${body}${note ? `<span>${note}</span>` : ''}</div>`;
    // a slider: value shown on the right, - and + either side of it, the filled part of the track in orange
    const rng = (key, name, min, max, unit = '%') => {
      const val = Math.round(S[key] * 100), p = (100 * (val - min)) / (max - min);
      return `<div class="set"><b>${name}</b><output>${unit === '%' ? `${val}%` : `${S[key].toFixed(2)}x`}</output><div class="rng"><button data-step="${key}" data-d="-1" aria-label="Lower ${name}">${ICON.minus}</button><input type="range" min="${min}" max="${max}" step="5" value="${val}" data-range="${key}" ${unit === '%' ? 'data-unit="%"' : ''} aria-label="${name}" style="--p:${p}%"><button data-step="${key}" data-d="1" aria-label="Raise ${name}">${ICON.plus}</button></div></div>`;
    };
    let h = compact ? '' : head('Settings', S);
    h += `<div class="tabs" role="tablist">${SETTING_TABS.map(([id, n]) => `<button data-stab="${id}" class="${tab === id ? 'on' : ''}" role="tab" aria-selected="${tab === id}">${n}</button>`).join('')}</div><div class="list">`;
    if (tab === 'game') {
      h += set('Camera', seg('view', [['first', 'First person'], ['third', 'Over the shoulder']]));
      if (!compact) {
        const skins = GUN_SKINS.filter((k) => skinUnlocked(S, k.id)), locked = GUN_SKINS.filter((k) => !skinUnlocked(S, k.id));
        h += set('Gun skin', seg('gunSkin', skins.map((k) => [k.id, k.name])), locked.length ? `Earn more by reaching a wave in Classic: ${locked.map((k) => `${k.name} at wave ${k.wave}`).join(', ')}.` : 'Every skin earned.');
        h += set('Cover', seg('cover', [[false, 'Off'], [true, 'On']]), 'On: trunks, vehicles and barricades stop your bullets (and hide zombies behind them).');
      }
      h += set('Flashlight battery', seg('battery', [[false, 'Off'], [true, 'On']]), `On: the flashlight runs down at night (${touch ? 'the Light button' : 'F'} switches it) and charges in a house or between waves.`);
      h += set('Slow motion', seg('slowmo', [[true, 'On'], [false, 'Off']]), 'The world slows for a moment on the last kill of a wave and on a boss (you keep most of your speed), and stops for a split second on a headshot kill with a single-shot gun.');
      h += set('Danger arrows', seg('threatArrows', [[true, 'On'], [false, 'Off']]), 'Arrows round the crosshair point at zombies close behind or beside you.');
      h += set('Subtitles', seg('subs', [[false, 'Off'], [true, 'On']]), 'Says what you hear and where from: groans, roars, acid, a ground slam. Works with the sound off.');
      h += set('Tips', seg('tipsOn', [[true, 'On'], [false, 'Off']]), 'The first-run tutorial and short hints during play (knife, roll, grenade), each shown once.');
      if (!compact) h += '<p class="optNote">Difficulty, class and the weekly challenge are in Run setup on the main page.</p>';
      h += `<p class="optNote" id="appVer">Island Outbreak ${VERSION} (build ${BUILD})</p>`;
    } else if (tab === 'controls') {
      if (!touch) h += rng('sens', 'Mouse sensitivity', 20, 250, 'x');
      if (touch) { // phone controls
        h += rng('touchSens', 'Look sensitivity', 30, 250, 'x') + rng('tSize', 'Button size', 80, 130) + rng('tOpacity', 'Button opacity', 30, 100);
        h += set('Button layout', '<button class="btn small" data-act="editLayout">Customize</button>', 'Drag each button where your thumb wants it, make it bigger or smaller, or hide the ones you never use.');
        h += set('Controls', seg('tLeft', [[false, 'Stick left'], [true, 'Stick right']]));
        h += set('Joystick', seg('tFloat', [[false, 'Fixed'], [true, 'Under your thumb']]), 'Fixed: the stick stays put, but a thumb that lands away from it brings it along. Under your thumb: it appears wherever you touch.');
        h += set('Aim help', seg('aimAssist', [[true, 'On'], [false, 'Off']]), 'While you fire, aim or look, the view leans gently toward the zombie nearest the crosshair.');
        h += set('Auto-fire', seg('autoFire', [[false, 'Off'], [true, 'On']]), 'Fires on its own while a zombie is under the crosshair.');
        h += set('Vibration', seg('haptics', [[true, 'On'], [false, 'Off']]), 'A short buzz when you are hit, for headshot kills, melee hits and blasts nearby.');
      }
      if (!compact && !touch) { // a computer: the keys can be changed
        h += '<p class="secT">Keys <span style="font-family:var(--body);font-weight:400;font-size:.85em">click one, then press the new key. The arrow keys, right Shift, left Ctrl and 1 / 2 always work too.</span></p><div class="keys">';
        for (const a of KEY_ACTIONS) h += `<div class="key"><span>${esc(a.name)}</span><button class="btn small${this.listen === a.id ? ' primary' : ''}" data-key="${a.id}" aria-label="${esc(a.name)}: ${esc(keyName(S.keys[a.id]))}">${this.listen === a.id ? 'Press a key' : esc(keyName(S.keys[a.id]))}</button></div>`;
        h += `</div><div class="keyFoot"><p class="keyMsg" aria-live="polite">${esc(this.msg || '')}</p><button class="btn small" data-act="resetKeys">Reset keys</button></div>`;
      }
    } else if (tab === 'sound') {
      h += set('Sound', seg('sound', [[true, 'On'], [false, 'Muted']]));
      h += rng('vol', 'Master volume', 0, 100) + rng('musicVol', 'Music', 0, 100) + rng('sfxVol', 'Sound effects', 0, 100) + rng('ambVol', 'Ambience', 0, 100);
    } else {
      h += set('Camera shake', seg('shake', [[true, 'On'], [false, 'Off']]));
      h += set('Blood', seg('blood', [[true, 'On'], [false, 'Off']]));
      h += set('Weather', seg('weather', [[true, 'On'], [false, 'Off']]));
      h += set('Frame rate', seg('perf', [[false, 'Hidden'], [true, 'Shown']]), 'Shows frames per second, draw calls, zombies and resolution while you play, to check how a device copes.');
      if (!compact) h += set('Graphics', seg('gfx', [['auto', 'Auto'], ['low', 'Low'], ['medium', 'Medium'], ['high', 'High']]), 'Low runs best on older devices. High adds denser rain, softer shadows and more lamplight. Applies on the next load.');
    }
    h += '</div>';
    this.root.innerHTML = h;
  }
}
