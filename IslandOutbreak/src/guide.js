// The guide (How to play on the main page): what everything does, in six tabs. Most of it comes from the game's own
// tables (the zombies, the wave they first come in, the guns, the camp, the barricade, the break), so it never goes
// stale. On a phone it names the buttons and shows no keyboard keys (kOnly / tOnly spans, as the rest of the page).
import { TYPES } from './zombies.js';
import { INTRO, BREAK } from './waves.js';
import { GUNS } from './weapons.js';
import { CAMP } from './camp.js';
import { BARRICADE } from './gameplay.js';
import { NIGHTS_UNLOCK } from './modes.js';
import { UPGRADES } from './shop.js';

export const GUIDE_TABS = [['basics', 'Basics'], ['zombies', 'Zombies'], ['guns', 'Guns'], ['build', 'Build & hide'], ['items', 'Items'], ['coins', 'Coins']];

// the wave each zombie first comes in (Classic): walkers from the start, the bosses on their waves
export function zombieWaves() {
  const first = { walker: 1, boss: 10, howler: 20 };
  for (const [n, k] of Object.entries(INTRO)) if (!(k in first) || +n < first[k]) first[k] = +n;
  return Object.keys(TYPES).filter((k) => first[k]).sort((a, b) => first[a] - first[b]).map((k) => ({ id: k, name: TYPES[k].name, wave: first[k], tip: TYPES[k].tip, boss: !!TYPES[k].boss }));
}
// what each gun is for
export const GUN_ROLES = {
  pistol: 'Always with you, never out of ammo. Aim for heads: a headshot does double.',
  shotgun: 'A wall of pellets up close. Holds a doorway; weak past 10 m.',
  smg: 'Fast and full-auto. Good for runners and hounds; reload early.',
  rifle: 'Huge damage at long range and goes through two zombies. Slow: one careful shot at a time.',
  crossbow: 'Silent: shots wake no sleepers and draw no stragglers. Bolts go through three; walk over them to take them back.',
  flamer: 'Short range, sets the dead alight and the fire spreads. Keep it off fuel drums you stand next to.',
};

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// a key on a computer, the button's name on a phone
const kt = (key, button) => `<b class="kOnly">${esc(key)}</b><b class="tOnly">${esc(button)}</b>`;
const row = (title, body) => `<div class="gRow"><b>${title}</b><span>${body}</span></div>`;

// tab: one of GUIDE_TABS; K(action): the player's key for an action (Settings > Controls)
export function guideHtml(tab, K = (a) => a) {
  const k = (a, button) => kt(K(a), button);
  if (tab === 'zombies') {
    return `<p>New kinds come one at a time. Every 3rd wave is a <b>night</b> (they are faster, and pay 50% more), every 5th a <b>horde</b>, every 10th a <b>boss</b>.</p>`
      + `<div class="gList">${zombieWaves().map((z) => row(`${esc(z.name)}<small>${z.boss ? 'Boss, wave' : 'From wave'} ${z.wave}</small>`, esc(z.tip))).join('')}</div>`
      + `<p>Sleepers lie in the buildings. Walk past quietly, or stab one before it gets up: the knife does triple damage to a sleeper. A gunshot wakes the ones nearby.</p>`;
  }
  if (tab === 'guns') {
    return `<p>You carry the pistol and one more gun. Pick it in <b>Loadout</b>, buy and upgrade guns in the <b>Armory</b>, or find one in a supply drop. ${k('swap', 'Switch')} changes gun, ${k('reload', 'Reload')} reloads.</p>`
      + `<div class="gList">${Object.entries(GUNS).map(([id, G]) => row(`${esc(G.name)}<small>${G.pellets > 1 ? `${G.pellets} x ${G.dmg}` : G.dmg} damage${G.mag > 1 ? `, ${G.mag} a magazine` : ''}</small>`, esc(GUN_ROLES[id] || ''))).join('')}</div>`
      + `<p>Gun mods (a suppressor, a longer magazine, a faster reload and more) are in the Armory too. A suppressor makes a gun quieter, so fewer of the dead hear it.</p>`;
  }
  if (tab === 'build') {
    return `<p><b>Barricade</b> (${BARRICADE.cost} coins, up to ${BARRICADE.max} at a time): between waves, ${k('build', 'Build')} puts one up in front of you. In a building's doorway it boards the doorway up. The dead come to it and tear it down, so stand behind it and shoot. Brutes break it fast; Climbers jump over it. Hold ${k('use', 'Use')} next to one to take it down and get up to half back.</p>`
      + `<p><b>Safehouse cabins</b> have real doors: ${k('use', 'Use')} opens and shuts, ${k('lock', 'Lock')} locks. The dead push an unlocked door open and bash a locked one until it breaks; hold ${k('use', 'Use')} at a broken door to repair it.</p>`
      + `<p><b>Buildings</b> at the sites (houses, flats, a warehouse, a shop, a farm) have open doorways and windows. Bullets go through windows, bodies do not. Pick a room with one doorway, board it up, and the dead have to come through the planks.</p>`
      + `<p><b>Camp</b> (on the main page) builds at your first cabin, for good:</p>`
      + `<div class="gList">${CAMP.map((c) => row(`${esc(c.name)}<small>${c.costs.join(' / ')} coins</small>`, esc(c.desc(1)))).join('')}</div>`;
  }
  if (tab === 'items') {
    return `<div class="gList">`
      + row('Supply drop', 'After every wave a crate parachutes in. Follow the beam: a free gun and grenades.')
      + row('Ammo, medkit, grenade', 'The dead drop them. Walk over one to take it.')
      + row('Cupboards and crates', `Hold ${k('use', 'Use')} at a cupboard, fridge or crate in a building to search it. Yellow marks on the map show them.`)
      + row('Grenade', `${k('grenade', 'Grenade')} throws one. Best into a crowd at a doorway.`)
      + row('Flare', `Night waves give you one. ${k('flare', 'Flare')} throws it: the dead go after it for 12 s.`)
      + row('Flashlight', `${k('torch', 'Light')} turns it on at night. Its battery charges in a cabin.`)
      + row('Fuel drums', 'Drums by the buildings. Shoot one near a crowd and it goes up a moment later; fire spreads.')
      + row('Bonus', 'Some waves hide a supply cache to open or a radio to guard for extra coins.')
      + `</div>`;
  }
  if (tab === 'coins') {
    return `<p><b>Earn</b>: every kill pays, headshots pay more, clearing a wave pays a bonus (night waves 50% more). Missions pay and come back harder. The Daily challenge pays once a day. <b>Endless Nights</b> (from wave ${NIGHTS_UNLOCK} in Classic) pays double.</p>`
      + `<p><b>Spend</b>: guns and mods in the Armory; Camp builds a turret, a med station and more; Survivor has looks. In a run, barricades cost ${BARRICADE.cost} coins. <b>Upgrades</b> last for good:</p>`
      + `<div class="gList">${UPGRADES.map((u) => row(`${esc(u.name)}<small>${u.max} levels</small>`, esc(u.desc))).join('')}</div>`
      + `<p>After a wave you pick one of three <b>cards</b> (more damage, health, faster reload...) for the rest of the run. After a boss wave a helicopter offers to take you out with a bonus.</p>`
      + `<p>The line under Play shows the next unlock; tap it for everything still to earn.</p>`;
  }
  // basics
  return `<div class="keys"><span><b>${esc(K('up') + K('left') + K('down') + K('right'))}</b>Move</span><span><b>Mouse</b>Aim</span><span><b>Click</b>Shoot</span><span><b>Right-click</b>Zoom</span>`
    + [['reload', 'Reload'], ['sprint', 'Sprint'], ['jump', 'Jump'], ['map', 'Map'], ['use', 'Door, search'], ['lock', 'Lock'], ['swap', 'Switch gun'], ['grenade', 'Grenade'], ['melee', 'Knife'], ['roll', 'Dodge roll'], ['build', 'Barricade'], ['wave', 'Start the wave'], ['flare', 'Flare'], ['torch', 'Flashlight'], ['pause', 'Pause']].map(([a, n]) => `<span><b>${esc(K(a))}</b>${n}</span>`).join('') + `</div>`
    + `<p class="touchOnly"><b>On a phone</b>: the stick moves you, and comes to your thumb if you touch away from it. Drag anywhere else to look; the buttons on the right fire, aim, reload and jump. Settings &gt; Controls has look sensitivity, button size and your own button layout.</p>`
    + `<p>Zombies come in <b>waves</b>. Between waves you have a break to look round: ${BREAK.normal} s, and a full minute before the first wave and before a hard one (a boss, a horde, nightfall). The countdown is at the top left; ${kt(`press ${K('wave')}`, 'tap Start wave')} to bring the wave sooner.</p>`
    + `<p>Use the break: search buildings for supplies, find a room to hold and board up its doorway. ${kt(K('build'), 'Build')} puts up a barricade (${BARRICADE.cost} coins), and the dead have to come through it.</p>`
    + `<p>Cabins are <b>safehouses</b>: walk in, ${kt('press', 'tap')} ${k('use', 'Use')} to shut the door and ${k('lock', 'Lock')} to lock it.</p>`
    + `<p>${k('melee', 'Melee')} slashes with the knife and knocks them back; ${k('roll', 'Roll')} rolls out of harm's way. Every 10th wave a <b>boss</b> rises: aim for its head, and move when it raises its arms.</p>`
    + `<p><b>Armor</b> is the extra health from Tough Skin upgrades and Vitality cards. It sits on top of your health and goes first when you are hit.</p>`
    + `<p>The other tabs tell what every zombie, gun, building and item does, and where coins come from.</p>`;
}

export class GuidePanel {
  // root: the panel's scrolling box; ctx: { sfx, K }
  constructor(root, ctx) {
    this.root = root; this.ctx = ctx; this.tab = 'basics';
    root.addEventListener('click', (e) => { const b = e.target.closest('button[data-gtab]'); if (!b) return; this.tab = b.dataset.gtab; ctx.sfx && ctx.sfx.click(); this.render(); });
  }
  open() { this.render(); this.root.scrollTop = 0; }
  render() {
    const tab = this.tab;
    this.root.innerHTML = `<div class="tabs gTabs" role="tablist">${GUIDE_TABS.map(([id, n]) => `<button data-gtab="${id}" class="${tab === id ? 'on' : ''}" role="tab" aria-selected="${tab === id}">${n}</button>`).join('')}</div>`
      + `<div class="gBody">${guideHtml(tab, this.ctx.K)}</div>`;
  }
}
