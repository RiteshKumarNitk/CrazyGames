// Keyboard controls a player can change (Settings > Keys, on a computer). save.keys maps an action to a key code
// (KeyboardEvent.code, so it follows the key's place, not the letter printed on it). The arrow keys, right Shift,
// left Ctrl (roll) and 1 / 2 (guns) keep working whatever is chosen; Escape always pauses and frees the mouse.

export const KEY_ACTIONS = [
  { id: 'up', name: 'Move forward', def: 'KeyW' }, { id: 'down', name: 'Move back', def: 'KeyS' },
  { id: 'left', name: 'Move left', def: 'KeyA' }, { id: 'right', name: 'Move right', def: 'KeyD' },
  { id: 'sprint', name: 'Sprint (hold)', def: 'ShiftLeft' }, { id: 'jump', name: 'Jump', def: 'Space' },
  { id: 'reload', name: 'Reload', def: 'KeyR' }, { id: 'swap', name: 'Switch gun', def: 'KeyQ' },
  { id: 'grenade', name: 'Grenade', def: 'KeyG' }, { id: 'melee', name: 'Melee', def: 'KeyV' },
  { id: 'roll', name: 'Dodge roll', def: 'KeyC' }, { id: 'use', name: 'Use, open a door (hold to repair)', def: 'KeyE' },
  { id: 'lock', name: 'Lock a door', def: 'KeyL' }, { id: 'build', name: 'Build a barricade', def: 'KeyB' },
  { id: 'wave', name: 'Start the next wave', def: 'KeyN' },
  { id: 'flare', name: 'Flare', def: 'KeyX' }, { id: 'torch', name: 'Flashlight', def: 'KeyF' },
  { id: 'map', name: 'Island map', def: 'KeyM' }, { id: 'pause', name: 'Pause', def: 'KeyP' },
];
// keys that always do the same thing, so they cannot be given to an action
export const RESERVED = new Set(['Escape', 'Digit1', 'Digit2', 'Digit3', 'Enter', 'Tab', 'MetaLeft', 'MetaRight', 'ContextMenu']);
const KEY_OK = /^(Key[A-Z]|Digit[0-9]|Numpad\w+|F([1-9]|1[0-2])|Shift(Left|Right)|Control(Left|Right)|Alt(Left|Right)|Space|Backquote|Minus|Equal|Bracket(Left|Right)|Backslash|Semicolon|Quote|Comma|Period|Slash|CapsLock|Arrow(Up|Down|Left|Right))$/;
export const defaultKeys = () => Object.fromEntries(KEY_ACTIONS.map((a) => [a.id, a.def]));

// the save's keys, cleaned: every action has one key, no key does two things, nothing reserved
export function initKeys(S) {
  const K = S.keys && typeof S.keys === 'object' ? S.keys : {}, out = {}, used = new Set();
  for (const a of KEY_ACTIONS) { const c = K[a.id]; if (typeof c === 'string' && KEY_OK.test(c) && !RESERVED.has(c) && !used.has(c)) { out[a.id] = c; used.add(c); } }
  for (const a of KEY_ACTIONS) if (!out[a.id]) { const c = used.has(a.def) ? null : a.def; if (c) { out[a.id] = c; used.add(c); } }
  for (const a of KEY_ACTIONS) if (!out[a.id]) { out[a.id] = ''; } // its default went to another action: unbound until chosen
  S.keys = out; return out;
}
// give action the key code; a key already used by another action swaps over to it. Returns { ok, reason, swapped }
export function bindKey(S, action, code) {
  if (!KEY_ACTIONS.some((a) => a.id === action)) return { ok: false, reason: 'unknown' };
  if (RESERVED.has(code)) return { ok: false, reason: 'reserved' };
  if (!KEY_OK.test(code)) return { ok: false, reason: 'unsupported' };
  const other = Object.keys(S.keys).find((k) => k !== action && S.keys[k] === code) || null;
  if (other) S.keys[other] = S.keys[action];
  S.keys[action] = code;
  return { ok: true, swapped: other };
}
// code -> action, for the keydown handler (rebuilt when the keys change)
export function keyLookup(keys) {
  const m = new Map(Object.entries(keys).filter(([, c]) => c).map(([a, c]) => [c, a]));
  if (!m.has('ControlLeft')) m.set('ControlLeft', 'roll');
  if (!m.has('ShiftRight')) m.set('ShiftRight', 'sprint');
  for (const [c, a] of [['ArrowUp', 'up'], ['ArrowDown', 'down'], ['ArrowLeft', 'left'], ['ArrowRight', 'right']]) if (!m.has(c)) m.set(c, a);
  return m;
}
// a key's name for the screen: KeyG -> G, ShiftLeft -> Left Shift, Digit4 -> 4
export function keyName(code) {
  if (!code) return 'None';
  if (/^Key[A-Z]$/.test(code)) return code.slice(3);
  if (/^Digit\d$/.test(code)) return code.slice(5);
  const m = code.match(/^(Shift|Control|Alt)(Left|Right)$/); if (m) return `${m[2]} ${m[1] === 'Control' ? 'Ctrl' : m[1]}`;
  if (code.startsWith('Arrow')) return `${code.slice(5)} arrow`;
  if (code.startsWith('Numpad')) return `Num ${code.slice(6)}`;
  return { Space: 'Space', Backquote: '`', Minus: '-', Equal: '=', BracketLeft: '[', BracketRight: ']', Backslash: '\\', Semicolon: ';', Quote: "'", Comma: ',', Period: '.', Slash: '/', CapsLock: 'Caps Lock' }[code] || code;
}
