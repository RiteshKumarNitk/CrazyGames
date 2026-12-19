// Main page panels: the avatar editor and the shop. Plain DOM, rebuilt on every change (the lists are small).
import { AVATAR, cleanAvatar, randomAvatar } from './survivorModel.js';
import { CAMP, campCost, buyCamp } from './camp.js';
import { UPGRADES, OUTFITS, GUN_UNLOCKS, upgradeCost, buyUpgrade, buyOutfit, buyGun, equipGun, outfitFor, owns } from './shop.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hex = (n) => `#${n.toString(16).padStart(6, '0')}`;

export const AVATAR_TABS = [
  { id: 'body', name: 'Body', keys: ['build', 'skin'] },
  { id: 'hair', name: 'Hair & face', keys: ['hair', 'hairColor', 'face'] },
  { id: 'clothes', name: 'Clothes', keys: ['top', 'topColor', 'pants', 'pantsColor', 'shoes'] },
  { id: 'gear', name: 'Gear', keys: ['hat', 'extra'] },
];

// ctx: { save, sfx, onPreview(avatar), onSave(), toast(text) }
export class AvatarEditor {
  constructor(root, ctx) { this.root = root; this.ctx = ctx; this.tab = 'body'; this.draft = null; root.addEventListener('click', (e) => this.click(e)); }
  open() { this.draft = { ...this.ctx.save.avatar }; this.render(); }
  unowned() { return OUTFITS.filter((o) => this.draft[o.slot] === o.value && !this.ctx.save.owned.includes(o.id)); }
  render() {
    const S = this.ctx.save, tab = AVATAR_TABS.find((t) => t.id === this.tab);
    let h = `<div class="tabs">${AVATAR_TABS.map((t) => `<button data-tab="${t.id}" class="${t.id === this.tab ? 'on' : ''}">${t.name}</button>`).join('')}</div><div class="opts">`;
    for (const k of tab.keys) {
      const spec = AVATAR[k];
      h += `<div class="optRow"><div class="optLbl">${spec.label}</div><div class="chips">`;
      if (spec.colors) h += spec.colors.map((c, i) => `<button class="sw${this.draft[k] === i ? ' on' : ''}" data-k="${k}" data-v="${i}" style="background:${hex(c)}" aria-label="${spec.label} ${i + 1}"></button>`).join('');
      else h += spec.options.map((o) => {
        const lock = !owns(S, k, o.id), of = outfitFor(k, o.id);
        return `<button class="chip${this.draft[k] === o.id ? ' on' : ''}${lock ? ' lock' : ''}" data-k="${k}" data-v="${o.id}">${esc(o.name)}${lock ? ` <i>&#128274; ${of.price}</i>` : ''}</button>`;
      }).join('');
      h += '</div></div>';
    }
    h += '</div>';
    const need = this.unowned(), cost = need.reduce((a, o) => a + o.price, 0);
    h += need.length ? `<div class="buyBar">Trying on: ${need.map((o) => esc(o.name)).join(', ')}<button class="btn small" data-act="buyAll" ${S.coins < cost ? 'disabled' : ''}>Buy &middot; <span class="coin"></span>${cost}</button></div>` : '';
    h += `<div class="row"><button class="btn grey small" data-act="random">Random</button><button class="btn small" data-act="done">Done</button></div>`;
    this.root.innerHTML = h;
  }
  click(e) {
    const b = e.target.closest('button'); if (!b || !this.draft) return;
    const S = this.ctx.save, sfx = this.ctx.sfx;
    if (b.dataset.tab) { this.tab = b.dataset.tab; sfx.repair(); this.render(); return; }
    if (b.dataset.k) {
      const k = b.dataset.k, v = AVATAR[k].colors ? +b.dataset.v : b.dataset.v;
      this.draft[k] = v; sfx.repair(); this.ctx.onPreview(this.draft); this.render(); return;
    }
    const act = b.dataset.act;
    if (act === 'random') { this.draft = cleanAvatar(randomAvatar()); sfx.repair(); this.ctx.onPreview(this.draft); this.render(); }
    if (act === 'buyAll') {
      for (const o of this.unowned()) { const r = buyOutfit(S, o.id); if (!r.ok) { sfx.deny(); this.ctx.toast('Not enough coins'); this.render(); return; } }
      sfx.buy(); this.ctx.toast('Bought! Looking sharp.'); this.ctx.onSave(); this.render();
    }
    if (act === 'done') {
      // anything still not bought goes back to what was worn before
      for (const o of this.unowned()) this.draft[o.slot] = S.avatar[o.slot];
      S.avatar = cleanAvatar(this.draft); this.ctx.onPreview(S.avatar); this.ctx.onSave(); this.ctx.onClose();
    }
  }
  cancel() { if (this.draft) this.ctx.onPreview(this.ctx.save.avatar); this.draft = null; }
}

// ctx: { save, sfx, onSave(), onWear(slot, value), toast(text) }
export class ShopPanel {
  constructor(root, ctx) { this.root = root; this.ctx = ctx; this.tab = 'upgrades'; root.addEventListener('click', (e) => this.click(e)); }
  open() { this.render(); }
  render() {
    const S = this.ctx.save;
    const tab = (id, name) => `<button data-tab="${id}" class="${this.tab === id ? 'on' : ''}">${name}</button>`;
    let h = `<div class="tabs">${tab('upgrades', 'Upgrades')}${tab('guns', 'Guns')}${tab('outfits', 'Outfits')}</div><div class="shopList">`;
    if (this.tab === 'guns') {
      h += `<div class="item"><div class="iTxt"><b>Pistol</b><span>Always carried. Endless ammo.</span></div><button class="btn small ${S.primary ? '' : 'grey'}" data-equip="" ${S.primary ? '' : 'disabled'}>${S.primary ? 'Pistol only' : 'Equipped'}</button></div>`;
      for (const g of GUN_UNLOCKS) {
        const have = S.guns.includes(g.id), on = S.primary === g.id;
        h += `<div class="item"><div class="iTxt"><b>${esc(g.name)}</b><span>${esc(g.desc)}</span></div>
          ${have ? `<button class="btn small ${on ? 'grey' : ''}" data-equip="${g.id}" ${on ? 'disabled' : ''}>${on ? 'Equipped' : 'Equip'}</button>` : `<button class="btn small" data-gun="${g.id}" ${S.coins < g.price ? 'disabled' : ''}><span class="coin"></span>${g.price}</button>`}</div>`;
      }
      h += '<div class="iTxt" style="padding:0 1vh"><span>Supply drops can also hand you any gun for one run.</span></div>';
    } else if (this.tab === 'upgrades') {
      for (const u of UPGRADES) {
        const lvl = S.upg[u.id] || 0, max = lvl >= u.max, cost = upgradeCost(u, lvl);
        h += `<div class="item"><div class="iTxt"><b>${esc(u.name)}</b><span>${esc(u.desc)}</span><div class="pips">${Array.from({ length: u.max }, (_, i) => `<i class="${i < lvl ? 'on' : ''}"></i>`).join('')}</div></div>
          <button class="btn small" data-up="${u.id}" ${max || S.coins < cost ? 'disabled' : ''}>${max ? 'Max' : `<span class="coin"></span>${cost}`}</button></div>`;
      }
    } else {
      for (const o of OUTFITS) {
        const have = S.owned.includes(o.id), worn = S.avatar[o.slot] === o.value;
        h += `<div class="item"><div class="iTxt"><b>${esc(o.name)}</b><span>${{ top: 'Top', pants: 'Trousers', hat: 'Hat', extra: 'Extra' }[o.slot]}</span></div>
          ${have ? `<button class="btn small ${worn ? 'grey' : ''}" data-wear="${o.id}" ${worn ? 'disabled' : ''}>${worn ? 'Wearing' : 'Wear'}</button>` : `<button class="btn small" data-buy="${o.id}" ${S.coins < o.price ? 'disabled' : ''}><span class="coin"></span>${o.price}</button>`}</div>`;
      }
    }
    h += '</div><div class="row"><button class="btn grey small" data-act="back">Back</button></div>';
    this.root.innerHTML = h;
  }
  click(e) {
    const b = e.target.closest('button'); if (!b) return;
    const S = this.ctx.save, sfx = this.ctx.sfx;
    if (b.dataset.tab) { this.tab = b.dataset.tab; sfx.repair(); this.render(); return; }
    if (b.dataset.up) { const r = buyUpgrade(S, b.dataset.up); if (r.ok) { sfx.buy(); this.ctx.onSave(); } else sfx.deny(); this.render(); return; }
    if (b.dataset.buy) { const r = buyOutfit(S, b.dataset.buy); if (r.ok) { sfx.buy(); const o = OUTFITS.find((x) => x.id === b.dataset.buy); this.ctx.onWear(o.slot, o.value); this.ctx.toast(`${o.name} bought and worn`); this.ctx.onSave(); } else sfx.deny(); this.render(); return; }
    if (b.dataset.gun) { const r = buyGun(S, b.dataset.gun); if (r.ok) { sfx.buy(); this.ctx.toast('Unlocked and equipped'); this.ctx.onSave(); } else sfx.deny(); this.render(); return; }
    if (b.dataset.equip !== undefined) { equipGun(S, b.dataset.equip || null); sfx.repair(); this.ctx.onSave(); this.render(); return; }
    if (b.dataset.wear) { const o = OUTFITS.find((x) => x.id === b.dataset.wear); this.ctx.onWear(o.slot, o.value); sfx.repair(); this.ctx.onSave(); this.render(); return; }
    if (b.dataset.act === 'back') this.ctx.onClose();
  }
}

// ctx: { save, sfx, onBuy(), onClose(), toast(text) }
export class CampPanel {
  constructor(root, ctx) { this.root = root; this.ctx = ctx; root.addEventListener('click', (e) => this.click(e)); }
  open() { this.render(); }
  render() {
    const S = this.ctx.save;
    let h = '<h2>Camp</h2><div class="intro"><span>Your first cabin is your base. Upgrades here stay for good, and you can see them on the island.</span></div><div class="shopList">';
    for (const u of CAMP) {
      const lvl = S.camp[u.id] || 0, cost = campCost(S, u.id);
      h += `<div class="item"><div class="iTxt"><b>${esc(u.name)}</b><span>${esc(u.desc(Math.max(1, cost === null ? lvl : lvl + 1)))}</span><div class="pips">${u.costs.map((_, i) => `<i class="${i < lvl ? 'on' : ''}"></i>`).join('')}</div></div>
        <button class="btn small" data-camp="${u.id}" ${cost === null || S.coins < cost ? 'disabled' : ''}>${cost === null ? 'Max' : `${lvl ? 'Upgrade' : 'Build'} <span class="coin"></span>${cost}`}</button></div>`;
    }
    h += '</div><div class="row"><button class="btn grey small" data-act="back">Back</button></div>';
    this.root.innerHTML = h;
  }
  click(e) {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.camp) { const r = buyCamp(this.ctx.save, b.dataset.camp); if (r.ok) { this.ctx.sfx.buy(); this.ctx.toast('Built!'); this.ctx.onBuy(); } else this.ctx.sfx.deny(); this.render(); return; }
    if (b.dataset.act === 'back') this.ctx.onClose();
  }
}
