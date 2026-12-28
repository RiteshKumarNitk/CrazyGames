// The in-game HUD. Every write is cached: text, classes and bar sizes only touch the DOM when the
// value changes, and bars move with transform: scaleX (no layout). Flashes use the Web Animations API,
// so a burst of hits never forces a reflow.
import { GUN_ICONS, ICON } from './icons.js';

const $ = (id) => document.getElementById(id);
const IDS = ['waveN', 'wavePlate', 'leftT', 'killChip', 'runCoins', 'safeT', 'hpFill', 'hpGhost', 'hpText', 'armorFill', 'armorT', 'lowhp', 'hurt',
  'slots', 'gunIco', 'gunName', 'ammoMag', 'ammoRes', 'rl', 'reload', 'nades', 'dropT', 'dropArrow', 'dropD', 'bossBar', 'bossFill', 'bossGhost', 'bossName', 'bossPhase',
  'cross', 'hitmark', 'vIco', 'aIco', 'aRow', 'hitDir', 'killPop', 'lootFeed'];
// what was picked up: the icon on its card and the HUD spot it flies to (Hud.loot)
const LOOT = {
  coins: { icon: ICON.coin, to: 'runCoins' }, ammo: { icon: ICON.ammo, to: 'ammoRes' }, bolt: { icon: ICON.bolt, to: 'ammoRes' },
  health: { icon: ICON.cross, to: 'hpText' }, food: { icon: ICON.food, to: 'hpText' }, grenade: { icon: ICON.grenade, to: 'nades' },
  flare: { icon: ICON.flame, to: null }, gun: { icon: null, to: 'gunIco' },
};
export const LOOT_SHOW = { card: 1.7, gun: 3, max: 3, fly: 0.55, wait: 0.35 }; // seconds a card shows, at most 3 at once

export class Hud {
  constructor() {
    this.el = {}; this.v = {};
    for (const id of IDS) this.el[id] = $(id);
    this.el.vIco.innerHTML = ICON.cross; this.el.aIco.innerHTML = ICON.shield;
    this.el.killChip.innerHTML = `${ICON.skull}<b id="killsT">0</b>`; this.el.killsT = $('killsT');
    this.reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.arcs = [...this.el.hitDir.children]; this.ai = 0;
    // kill confirmations: a few reused lines under the crosshair
    this.pops = []; for (let i = 0; i < 3; i++) { const d = document.createElement('div'); this.el.killPop.appendChild(d); this.pops.push(d); }
    this.pi = 0; this.streak = 0; this.streakT = 0;
    this.weaponEl = this.el.gunIco.parentNode;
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
    if (this.v.slotKey !== key) { const first = this.v.slotKey === undefined; this.v.slotKey = key; if (!first && !this.reduced) this.weaponEl.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' }); } else return this.ammo(w);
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
  grenades(n, max, key = 'G') { if (this.v.nades === n && this.v.nadeKey === key) return; this.v.nades = n; this.v.nadeKey = key; this.html('nades', `${Array.from({ length: max }, (_, i) => ICON.grenade.replace('<svg', `<svg class="${i < n ? 'on' : ''}"`)).join('')}<kbd>${key}</kbd>`); }
  drop(crate, angle, dist) {
    this.cls('dropT', 'hidden', !crate);
    if (crate) { const a = Math.round(angle * 50) / 50; if (this.v.dropA !== a) { this.v.dropA = a; this.el.dropArrow.style.transform = `rotate(${-a}rad)`; } this.text('dropD', `${crate.label || 'Supply drop'} ${Math.round(dist)} m`); }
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
  // kind: 'body', 'head', 'kill', 'kill head' or 'boss' (a hit on the boss's plates)
  hit(kind) {
    const el = this.el.hitmark, kill = kind.startsWith('kill'), big = kill || kind === 'head';
    el.className = kind;
    el.animate([{ opacity: 1, transform: `scale(${big ? 1.45 : 1.2}) rotate(${kill ? 8 : 0}deg)` }, { opacity: 1, transform: 'scale(1)', offset: 0.3 }, { opacity: 0, transform: 'scale(1)' }], { duration: kill ? 380 : big ? 260 : 180, easing: 'ease-out' });
  }
  // a kill by the player's gun: the coins it paid, "Headshot", and a streak counter for kills close together
  kill(head, coins, boss) {
    const now = performance.now() / 1000;
    this.streak = now - this.streakT < 2.2 ? this.streak + 1 : 1; this.streakT = now;
    const d = this.pops[this.pi]; this.pi = (this.pi + 1) % this.pops.length;
    d.innerHTML = `${ICON.skull}${boss ? '<span class="h">Boss down</span>' : head ? '<span class="h">Headshot</span>' : ''}<span class="c">+${coins}</span>${this.streak > 1 ? `<span class="x">x${this.streak}</span>` : ''}`;
    this.el.killPop.appendChild(d); // newest at the bottom
    d.animate(this.reduced ? [{ opacity: 1 }, { opacity: 0 }] : [{ opacity: 0, transform: 'translateY(6px) scale(1.15)' }, { opacity: 1, transform: 'none', offset: 0.12 }, { opacity: 1, transform: 'none', offset: 0.75 }, { opacity: 0, transform: 'translateY(-6px)' }], { duration: 1300, easing: 'ease-out', fill: 'forwards' });
  }
  // something picked up: a card with its icon, name and amount (o: { kind, title, amount, sub, gun }); then the icon
  // flies to its place in the HUD (coins, ammo, grenades, health, the gun), which pulses. A gun gets a bigger card.
  loot(o) {
    const L = LOOT[o.kind] || LOOT.coins, feed = this.el.lootFeed; if (!feed) return null;
    const card = document.createElement('div'); card.className = `loot ${o.kind}`;
    const ico = document.createElement('i'); ico.innerHTML = o.kind === 'gun' ? GUN_ICONS[o.gun] || GUN_ICONS.pistol : L.icon; card.appendChild(ico);
    const txt = document.createElement('span'); txt.className = 'lt';
    const b = document.createElement('b'); b.textContent = o.title; txt.appendChild(b);
    if (o.amount) { const e = document.createElement('em'); e.textContent = o.amount; txt.appendChild(e); }
    if (o.sub) { const s = document.createElement('small'); s.textContent = o.sub; txt.appendChild(s); }
    card.appendChild(txt);
    feed.prepend(card); while (feed.children.length > LOOT_SHOW.max) feed.lastChild.remove();
    const show = (o.kind === 'gun' ? LOOT_SHOW.gun : LOOT_SHOW.card) * 1000;
    setTimeout(() => card.classList.add('out'), show); setTimeout(() => card.remove(), show + 400);
    const to = L.to && this.el[L.to];
    if (to && !this.reduced) setTimeout(() => this.fly(ico, to, o.kind), LOOT_SHOW.wait * 1000);
    else if (to) this.pulse(to);
    return card;
  }
  fly(ico, to, kind) {
    if (!ico.isConnected || document.querySelectorAll('.lootFly').length > 4) { this.pulse(to); return; }
    const a = ico.getBoundingClientRect(), t = to.getBoundingClientRect(); if (!a.width || !t.width) return;
    const f = document.createElement('div'); f.className = `lootFly ${kind}`; f.innerHTML = ico.innerHTML;
    Object.assign(f.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px` });
    document.body.appendChild(f);
    const dx = t.left + t.width / 2 - (a.left + a.width / 2), dy = t.top + t.height / 2 - (a.top + a.height / 2);
    const anim = f.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 30}px) scale(0.9)`, opacity: 1, offset: 0.5 }, { transform: `translate(${dx}px, ${dy}px) scale(0.45)`, opacity: 0.85 }],
      { duration: LOOT_SHOW.fly * 1000, easing: 'cubic-bezier(.45,0,.75,.6)' });
    let done = false; const end = () => { if (done) return; done = true; f.remove(); this.pulse(to); };
    anim.onfinish = end; setTimeout(end, LOOT_SHOW.fly * 1000 + 120); // a hidden tab may hold the animation back: never leave it on screen
  }
  pulse(el) { el.animate([{ transform: 'scale(1)', filter: 'brightness(1)' }, { transform: 'scale(1.3)', filter: 'brightness(1.8)' }, { transform: 'scale(1)', filter: 'brightness(1)' }], { duration: 320, easing: 'ease-out' }); }
  // a hit on the boss: its bar flashes
  bossHit() { if (!this.reduced) this.el.bossFill.animate([{ filter: 'brightness(2.2)' }, { filter: 'none' }], { duration: 160, easing: 'ease-out' }); }
  // the counter ticks with every round fired; a dry fire shakes it red
  shot() { if (!this.reduced) this.el.ammoMag.animate([{ transform: 'scale(1.14)' }, { transform: 'none' }], { duration: 120, easing: 'ease-out' }); }
  dry() { this.el.ammoMag.animate(this.reduced ? [{ opacity: 0.4 }, { opacity: 1 }] : [{ transform: 'translateX(0)' }, { transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' }, { transform: 'translateX(-2px)' }, { transform: 'none' }], { duration: 220, easing: 'linear' }); }
  // angle: where the hit came from, relative to the view (0 ahead, positive to the right); none: a plain flash
  hurt(angle) {
    this.el.hurt.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450, easing: 'ease-out' });
    if (angle === undefined || angle === null) return;
    const a = this.arcs[this.ai]; this.ai = (this.ai + 1) % this.arcs.length;
    a.style.transform = `rotate(${Math.round((angle * 180) / Math.PI)}deg)`;
    a.animate([{ opacity: 1 }, { opacity: 1, offset: 0.25 }, { opacity: 0 }], { duration: 1100, easing: 'ease-out' });
  }
}
