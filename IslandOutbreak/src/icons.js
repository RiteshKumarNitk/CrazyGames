// Inline SVG icons for the menus and the HUD: weapon silhouettes (filled) and small line icons.
// Strings only (no DOM), so they cost nothing until a panel draws them.

// side views of the guns, muzzle to the right
export const GUN_ICONS = {
  pistol: '<svg viewBox="0 0 72 40" fill="currentColor" aria-hidden="true"><path d="M8 9h52l3 2v3h4v3h-4v2H36l-1 3c-.6 2-2 3-4 3h-3l-4 12H11l4.5-16L13 19H8z"/><path d="M27 19h7v2.5c0 1.6-1.2 2.5-2.6 2.5H27z" opacity=".55"/><rect x="40" y="12" width="16" height="1.6" opacity=".4"/></svg>',
  shotgun: '<svg viewBox="0 0 170 40" fill="currentColor" aria-hidden="true"><path d="M2 15l36-5h22v4h106v5H60v5H40l-6 2-22 7H2z"/><rect x="64" y="20" width="84" height="4"/><path d="M72 18h34l2 3v5l-2 2H72l-2-2v-5z"/><path d="M44 24h9l-3 9h-7z" opacity=".55"/></svg>',
  smg: '<svg viewBox="0 0 124 40" fill="currentColor" aria-hidden="true"><path d="M30 10h66v4h14v5H96v4H30z"/><path d="M52 23h10l-3 15h-9z"/><path d="M72 23h9l-3 11h-8z"/><path d="M4 12h26v4H8v10h-4z" opacity=".8"/><rect x="40" y="6" width="22" height="4" rx="1"/></svg>',
  rifle: '<svg viewBox="0 0 184 40" fill="currentColor" aria-hidden="true"><path d="M2 15l46-4h66v4h66v4h-66v4H52l-30 8H2z"/><rect x="62" y="3" width="40" height="7" rx="3"/><rect x="68" y="10" width="4" height="2"/><rect x="92" y="10" width="4" height="2"/><path d="M84 23h10v10h-9z"/><path d="M64 23h8l-2 10h-7z" opacity=".55"/></svg>',
  crossbow: '<svg viewBox="0 0 152 40" fill="currentColor" aria-hidden="true"><path d="M2 16l30-3h86v6H40l-4 3-22 8H2z"/><path d="M40 19h10l-3 13h-8z" opacity=".55"/><rect x="113" y="3" width="6" height="34" rx="2.5"/><path d="M115 5L72 14.5h3.5L116 7.5zM115 35L72 18.5h3.5L116 32.5z" opacity=".6"/><rect x="56" y="10.5" width="88" height="2"/><path d="M144 8.5l7 3-7 3z"/><path d="M56 9l-5-3v10l5-3z" opacity=".7"/></svg>',
  flamer: '<svg viewBox="0 0 162 40" fill="currentColor" aria-hidden="true"><path d="M4 12h30v4H10v12H4z" opacity=".8"/><path d="M30 10h104v8H30z"/><rect x="134" y="7" width="12" height="14" rx="2"/><path d="M146 11h6l8 3-8 3h-6z" opacity=".55"/><rect x="56" y="21" width="56" height="12" rx="6"/><path d="M40 18h10l-3 14h-8z"/><path d="M118 18h8l-2 12h-7z"/><rect x="60" y="5" width="44" height="4" rx="1" opacity=".5"/></svg>',
};

const line = (d, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true" ${extra}>${d}</svg>`;

export const ICON = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',
  resume: line('<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 3v5h5"/>'),
  loadout: line('<circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>'),
  armory: line('<path d="M3 9h15l3 2v2h-6l-1 2h-3l-1.5 5H5l1.5-6H3z"/>'),
  upgrades: line('<path d="M5 14l7-6 7 6"/><path d="M5 20l7-6 7 6"/>'),
  survivor: line('<path d="M6 11a6 6 0 0 1 12 0v1H6z"/><path d="M4 12h16"/><path d="M8 15c1 3 2.5 4 4 4s3-1 4-4"/>'),
  camp: line('<path d="M3 20L12 5l9 15z"/><path d="M12 20v-6"/><path d="M1 20h22"/>'),
  missions: line('<path d="M5 21V4"/><path d="M5 4h12l-2 4 2 4H5"/>'),
  daily: line('<rect x="3" y="5" width="18" height="16"/><path d="M3 10h18M8 2v5M16 2v5"/><path d="M9 15l2 2 4-4"/>'),
  settings: line('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>'),
  how: line('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7v.5"/><path d="M12 17v.5"/>'),
  back: line('<path d="M15 5l-7 7 7 7"/>'),
  lock: line('<rect x="5" y="11" width="14" height="10"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
  check: line('<path d="M5 12l5 5 9-10"/>'),
  skull: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C7 2 4 5.5 4 10c0 2.6 1.1 4.4 3 5.5V19h2v-2h2v2h2v-2h2v2h2v-3.5c1.9-1.1 3-2.9 3-5.5 0-4.5-3-8-8-8zm-3.5 7.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm7 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5z"/></svg>',
  cross: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/></svg>',
  grenade: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 3h4v3h-4z"/><path d="M14 4h3l2 2-1 1-2-1h-2z" opacity=".7"/><ellipse cx="12" cy="14.5" rx="6" ry="7"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15 3a9 9 0 1 0 6 13.5A7.5 7.5 0 0 1 15 3z"/></svg>',
  sun: line('<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>'),
  wave: line('<path d="M3 17l4-4 4 3 5-7 5 4"/><path d="M3 21h18"/>'),
  rank: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 4l8 4 8-4v4l-8 4-8-4z"/><path d="M4 11l8 4 8-4v4l-8 4-8-4z" opacity=".6"/></svg>',
  flame: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z"/></svg>',
  sound: line('<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>'),
  muted: line('<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>'),
  mute: line('<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>'),
  tune: line('<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>'),
  unlock: line('<rect x="5" y="11" width="14" height="10"/><path d="M8 11V8a4 4 0 0 1 7.6-1.8"/>'),
  next: line('<path d="M9 5l7 7-7 7"/>'),
  minus: line('<path d="M5 12h14"/>'),
  plus: line('<path d="M5 12h14M12 5v14"/>'),
  // what was picked up (the loot cards, Hud.loot)
  coin: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="currentColor"/><circle cx="12" cy="12" r="6" fill="none" stroke="#0008" stroke-width="1.6"/><path d="M12 8v8M10 10h4" stroke="#0009" stroke-width="1.6"/></svg>',
  ammo: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 9c0-3 1-5 2-6 1 1 2 3 2 6v12H5zM10 9c0-3 1-5 2-6 1 1 2 3 2 6v12h-4zM15 9c0-3 1-5 2-6 1 1 2 3 2 6v12h-4z"/><path d="M4 17h16v1.5H4z" fill="#0007"/></svg>',
  bolt: line('<path d="M4 20L18 6"/><path d="M13 5h6v6"/><path d="M4 16l2 2M6 14l2 2"/>'),
  food: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 6h10l-1 15H8z"/><path d="M6 3h12v3H6z" opacity=".7"/><path d="M9 11h6v4H9z" fill="#0006"/></svg>',
};

// touch controls (src/touch.js)
export const TOUCH_ICONS = {
  wave: line('<path d="M7 5l12 7-12 7z"/>'),
  fire: line('<circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>'),
  aim: line('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>'),
  reload: line('<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/>'),
  jump: line('<path d="M5 14l7-7 7 7"/><path d="M5 20h14"/>'),
  nade: line('<circle cx="11" cy="14" r="6"/><path d="M9 8V6h4v2M13 6l4-2"/>'),
  swap: line('<path d="M4 8h14l-3-3M20 16H6l3 3"/>'),
  sprint: line('<path d="M5 6l6 6-6 6M12 6l6 6-6 6"/>'),
  use: line('<path d="M6 3h10v18H6z"/><circle cx="13" cy="12" r="1" fill="currentColor"/>'),
  lock: line('<rect x="5" y="11" width="14" height="9"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
  pause: line('<path d="M8 5v14M16 5v14"/>'),
  melee: line('<path d="M4 20l9-9"/><path d="M13 11l6-7 1 1-7 6"/><path d="M6 15l3 3"/>'),
  roll: line('<path d="M4 14a8 8 0 0 0 15 2"/><path d="M19 10a8 8 0 0 0-14-3"/><path d="M19 20v-4h-4M5 3v4h4"/>'),
  build: line('<path d="M3 9h18M3 15h18M6 5v14M18 5v14"/>'),
  flare: line('<path d="M9 21l6-12"/><path d="M15 9l2-4M18 7l3-1M14 4l1-2"/>'),
  light: line('<path d="M9 3h6l-1 6h-4z"/><path d="M10 9v11h4V9"/><path d="M5 4l2 2M19 4l-2 2"/>'),
};
