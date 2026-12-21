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
};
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
}
