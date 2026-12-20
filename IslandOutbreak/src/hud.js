// The in-game HUD. Every write is cached: text, classes and bar sizes only touch the DOM when the
// value changes, and bars move with transform: scaleX (no layout). Flashes use the Web Animations API,
// so a burst of hits never forces a reflow.
import { GUN_ICONS, ICON } from './icons.js';

const $ = (id) => document.getElementById(id);
const IDS = ['waveN', 'wavePlate', 'leftT', 'killChip', 'runCoins', 'safeT', 'hpFill', 'hpGhost', 'hpText', 'armorFill', 'armorT', 'lowhp', 'hurt',
  'slots', 'gunIco', 'gunName', 'ammoMag', 'ammoRes', 'rl', 'reload', 'nades', 'dropT', 'dropArrow', 'dropD', 'bossBar', 'bossFill', 'bossGhost', 'bossName', 'bossPhase',
  'cross', 'hitmark', 'vIco', 'aIco', 'aRow'];

export class Hud {
  constructor() {
    this.el = {}; this.v = {};
    for (const id of IDS) this.el[id] = $(id);
    this.el.vIco.innerHTML = ICON.cross; this.el.aIco.innerHTML = ICON.shield;
    this.el.killChip.innerHTML = `${ICON.skull}<b id="killsT">0</b>`; this.el.killsT = $('killsT');
    this.reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  text(id, s) { s = String(s); if (this.v[id] !== s) { this.v[id] = s; this.el[id].textContent = s; } }
  html(id, s) { if (this.v[`${id}#`] !== s) { this.v[`${id}#`] = s; this.el[id].innerHTML = s; } }
  cls(id, c, on) { const k = `${id}.${c}`; on = !!on; if (this.v[k] !== on) { this.v[k] = on; this.el[id].classList.toggle(c, on); } }
  bar(id, k) { const p = Math.round(Math.max(0, Math.min(1, k || 0)) * 500) / 500; if (this.v[`${id}~`] !== p) { this.v[`${id}~`] = p; this.el[id].style.transform = `scaleX(${p})`; } }
  // base: health without armor; anything above it is armor (from upgrades and cards) and goes first
  health(hp, maxHp, base, adr) {
    const armorMax = Math.max(0, maxHp - base), armor = Math.max(0, Math.min(armorMax, hp - base)), h = Math.min(hp, base);
    const k = base > 0 ? h / base : 0, low = k < 0.3 && hp > 0;
    this.bar('hpFill', k); this.bar('hpGhost', Math.max(k, 0));
    this.bar('armorFill', armorMax ? armor / armorMax : 0);
    this.text('armorT', Math.ceil(armor)); this.cls('aRow', 'none', !armorMax);
    this.text('hpText', Math.ceil(h));
    this.cls('hpFill', 'low', low && !adr); this.cls('hpFill', 'adr', adr); this.cls('hpText', 'low', low); this.cls('lowhp', 'on', low);
  }
  wave(n, night, left, fight) {
    this.text('waveN', n ? String(n).padStart(2, '0') : '-');
    this.cls('wavePlate', 'night', night);
    this.text('leftT', left); this.cls('leftT', 'fight', fight);
  }
  counters(kills, coins) { this.text('killsT', kills); this.text('runCoins', coins); }
  safe(text, warn) { this.text('safeT', text); this.cls('safeT', 'warn', warn); }
  // the arsenal: slot chips, gun icon, ammo, reload progress
  weapon(arsenal) {
    const w = arsenal.w, key = `${arsenal.cur}|${arsenal.slots.map((s) => s && s.id).join()}`;
    if (this.v.slotKey !== key) this.v.slotKey = key; else return this.ammo(w);
    this.html('slots', arsenal.slots.filter(Boolean).length < 2 ? '' : arsenal.slots.map((s, i) => s ? `<span class="${i === arsenal.cur ? 'on' : ''}">${i + 1} ${s.G.name}</span>` : '').join(''));
    this.html('gunIco', GUN_ICONS[w.id] || '');
    this.text('gunName', w.G.name);
    this.ammo(w);
  }
  ammo(w) {
    this.text('ammoMag', w.reloading ? '--' : w.ammo);
    this.text('ammoRes', w.reserve === Infinity ? '/ \u221E' : `/ ${w.reserve}`);
    this.cls('ammoMag', 'empty', !w.reloading && w.ammo === 0);
    this.cls('ammoMag', 'low', !w.reloading && w.ammo > 0 && w.ammo <= Math.max(1, Math.floor(w.G.mag * 0.25)));
    this.cls('rl', 'on', w.reloading);
    if (w.reloading) this.bar('reload', 1 - w.reloadT / w.G.reload);
  }
  grenades(n, max) { if (this.v.nades === n) return; this.v.nades = n; this.html('nades', `${Array.from({ length: max }, (_, i) => ICON.grenade.replace('<svg', `<svg class="${i < n ? 'on' : ''}"`)).join('')}<kbd>G</kbd>`); }
  drop(crate, angle, dist) {
    this.cls('dropT', 'hidden', !crate);
    if (crate) { const a = Math.round(angle * 50) / 50; if (this.v.dropA !== a) { this.v.dropA = a; this.el.dropArrow.style.transform = `rotate(${-a}rad)`; } this.text('dropD', `Supply drop ${Math.round(dist)} m`); }
  }
  boss(z) {
    this.cls('bossBar', 'hidden', !z);
    if (!z) return;
    const k = z.hp / z.maxHp;
    this.bar('bossFill', k); this.bar('bossGhost', k);
    this.text('bossName', z.T.name); this.text('bossPhase', `Phase ${z.phase} of 3`);
  }
  // crosshair kick on a shot; bigger for heavy guns
  fire(heavy) {
    if (this.reduced) return;
    const s = heavy ? 20 : 14;
    this.el.cross.animate([{ '--s': `${s}px` }, { '--s': '9px' }], { duration: heavy ? 220 : 130, easing: 'ease-out' });
  }
  hit(kind) {
    const el = this.el.hitmark;
    el.className = kind;
    el.animate([{ opacity: 1, transform: 'scale(1.25)' }, { opacity: 1, transform: 'scale(1)', offset: 0.3 }, { opacity: 0, transform: 'scale(1)' }], { duration: kind === 'kill' ? 320 : 200, easing: 'ease-out' });
  }
  hurt() { this.el.hurt.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450, easing: 'ease-out' }); }
}
