// One-time tips during play: each one shows once per save, at the moment it is useful (a zombie at arm's
// length, the first bad bite, a crowd), never two close together, never over another message.
// The game checks the conditions and asks; this file decides whether a tip may show and remembers it.

// text(touch, key): what to say, with the key on a computer (key(action) names the player's chosen key) or the button on a phone
const DEF_KEY = { melee: 'V', roll: 'C', grenade: 'G' };
export const TIPS = {
  shoot: (t) => `${t ? 'Hold Fire' : 'Click'} to shoot. Aim for the head: headshots pay more coins.`,
  knife: (t, k = (a) => DEF_KEY[a]) => `Too close? ${t ? 'Tap Melee' : `Press ${k('melee')}`} to swing and knock them back.`,
  roll: (t, k = (a) => DEF_KEY[a]) => `${t ? 'Tap Roll' : `Press ${k('roll')}`} to roll clear. Bites miss while you roll.`,
  grenade: (t, k = (a) => DEF_KEY[a]) => `A crowd! ${t ? 'Tap Grenade' : `Press ${k('grenade')}`} to throw a grenade.`,
  drum: () => 'A fuel drum: shoot it when the dead are close to it.',
};
// The first-run tutorial: three steps on the landing (move, shoot, search), each done by doing it, never by
// waiting. It shows on a new save only (an old save with a run or a best wave is past it), Settings > Tips
// off skips it, and a Skip button ends it. save.tut: steps done (TUTORIAL.length = finished).
// done(f, b): f are the facts now, b at the start of the step: { moved: metres walked, shots, searched }
const MK = { up: 'W', left: 'A', down: 'S', right: 'D', use: 'E', wave: 'N' };
export const TUTORIAL = [
  { id: 'move', title: 'Move', need: 5, done: (f, b) => f.moved - b.moved >= 5,
    text: (t, k = (a) => MK[a]) => (t ? 'Drag the left stick to walk. Push it to the rim to run.' : `${k('up')} ${k('left')} ${k('down')} ${k('right')} to walk. Move the mouse to look.`) },
  { id: 'shoot', title: 'Shoot', done: (f, b) => f.shots > b.shots,
    text: (t) => (t ? 'Tap or hold Fire. Drag anywhere on the right to aim.' : 'Click to shoot. Headshots pay more coins.') },
  { id: 'search', title: 'Search', done: (f, b) => f.searched > b.searched,
    text: (t, k = (a) => MK[a]) => `${t ? 'Hold Use' : `Hold ${k('use')}`} at a cupboard, fridge or crate in a building. The yellow marks on the map show them.` },
];
// after the last step the first break starts counting down (it waits while the tutorial runs): in, its time ("1:00")
export const TUT_DONE = (t, k = (a) => MK[a], inT = '1:00') => `Tutorial done. The first wave comes in ${inT}: look round and find a room to hold, or ${t ? 'tap Start wave' : `press ${k('wave')}`} to bring it now.`;
export class Tutorial {
  constructor(save) { this.save = save; this.base = null; }
  get active() { return this.save.tipsOn !== false && this.save.tut < TUTORIAL.length; }
  get index() { return this.save.tut; }
  get step() { return this.active ? TUTORIAL[this.save.tut] : null; }
  begin(f) { this.base = { ...f }; } // a new run: each step counts from here
  // the step just finished, or null; the next one counts from now
  update(f) {
    if (!this.active) return null;
    if (!this.base) this.begin(f);
    const s = TUTORIAL[this.save.tut];
    if (!s.done(f, this.base)) return null;
    this.save.tut++; this.base = { ...f }; return s;
  }
  skip() { this.save.tut = TUTORIAL.length; }
}
export const TIP_GAP = 12; // seconds between two tips
export const TIP_TIME = 3.4; // seconds a tip stays up

export class Tips {
  // save.tips: { [id]: true } once shown; save.tipsOn: the setting (on by default)
  constructor(save) { this.save = save; this.cool = 4; this.key = undefined; } // key(action): the game sets it to name chosen keys
  reset() { this.cool = 4; } // a new run: nothing in the first seconds
  update(dt) { if (this.cool > 0) this.cool -= dt; }
  // may this tip show now? busy: another message is on screen
  can(id, busy = false) { return !!TIPS[id] && this.save.tipsOn !== false && !this.save.tips[id] && this.cool <= 0 && !busy; }
  // shows it (through say(text, seconds)) and remembers it; false when it may not show
  show(id, touch, say, busy = false) {
    if (!this.can(id, busy)) return false;
    this.save.tips[id] = true; this.cool = TIP_GAP;
    say(TIPS[id](touch, this.key), TIP_TIME);
    return true;
  }
}
// the save's tip fields, cleaned (old saves have none)
export function initTips(S) {
  const t = S.tips && typeof S.tips === 'object' && !Array.isArray(S.tips) ? S.tips : {};
  S.tips = {}; for (const k of Object.keys(t)) if (t[k] === true) S.tips[k] = true;
  S.tipsOn = S.tipsOn !== false;
  // the tutorial: a new save starts it; a save that has played (a run, a kill or a best wave) is past it
  const played = (S.best || 0) > 0 || (S.kills || 0) > 0 || (S.metrics && S.metrics.runs > 0);
  S.tut = Number.isInteger(S.tut) ? Math.max(0, Math.min(TUTORIAL.length, S.tut)) : played ? TUTORIAL.length : 0;
  // the first kill's bonus is paid once (FIRST_KILL in gameplay.js); a save with a kill or a best wave is past it
  S.firstKill = S.firstKill === true || (S.kills || 0) > 0 || (S.best || 0) > 0;
}
