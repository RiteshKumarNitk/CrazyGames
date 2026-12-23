// Handling sounds timed to the gun animations in viewmodel.js (GunAnimator): they read the reload's progress
// (1 - reloadT / reload) the same way, so a faster reload from upgrades or cards stays in step. Nothing here
// changes the weapon: it only watches it.

// [progress, sound, volume]: the magazine guns. The magazine drops at 0.12-0.32, a new one goes in by 0.7 with
// a slap at about 0.68, then the slide (pistol) or the charging handle (SMG, rifle) is racked at 0.83-0.9.
const MAG = [[0.02, 'cloth', 0.5], [0.12, 'mag_out', 1], [0.31, 'mag_drop', 0.45], [0.38, 'pouch', 0.5], [0.56, 'mag_in', 0.9], [0.68, 'mag_slap', 1]];
const SLIDE = [[0.83, 'slide_pull', 0.9], [0.875, 'slide_release', 1]];
const HANDLE = [[0.83, 'charge_pull', 0.9], [0.875, 'charge_release', 1]];

// the shotgun: one shell after another (each pushed home half way through its share of 0.1-0.82), then the pump
const BOLT = [[0.02, 'cloth', 0.5], [0.14, 'pouch', 0.6], [0.4, 'cloth', 0.4], [0.62, 'mag_in', 0.6], [0.83, 'charge_pull', 0.9], [0.875, 'charge_release', 1]]; // a crossbow bolt laid in, the string cocked
export function reloadCues(id, shells = 1) {
  if (id === 'crossbow') return BOLT;
  if (id === 'shotgun') {
    const n = Math.max(1, Math.min(8, shells)), L = 0.72 / n, cues = [[0.02, 'cloth', 0.5]];
    for (let k = 0; k < n; k++) cues.push([0.1 + k * L + 0.5 * L, 'shell_in', 1]);
    cues.push([0.885, 'pump_back', 1], [0.94, 'pump_fwd', 1]);
    return cues;
  }
  return MAG.concat(id === 'pistol' ? SLIDE : HANDLE);
}

// after a shot: [delay s, sound, volume]. The shotgun is pumped (GunAnimator: 0.14 s after the shot, 0.42 s long).
export function shotCues(id) { return id === 'shotgun' ? [[0.2, 'pump_back', 0.8], [0.39, 'pump_fwd', 0.85]] : []; }

export class GunFoley {
  constructor() { this.w = null; this.cues = null; this.i = 0; this.p = 0; }
  // call every frame with the weapon in hand; emit(sound, volume) for each cue the reload passed this frame
  update(w, emit) {
    const rl = !!(w && w.reloading);
    if (w !== this.w || !rl) { this.w = w; this.cues = null; if (!rl) return; }
    const p = 1 - w.reloadT / w.G.reload;
    if (!this.cues || p < this.p - 0.05) { this.cues = reloadCues(w.id, Math.min(w.G.mag - w.ammo, w.reserve)); this.i = 0; } // the same shell count as the animation
    this.p = p;
    while (this.i < this.cues.length && p >= this.cues[this.i][0]) { const c = this.cues[this.i++]; emit(c[1], c[2]); }
  }
}

// a foot comes down every half cycle of a walk phase (player.walkT, zombie.walkT)
export const stepCrossed = (a, b) => Math.floor(a / Math.PI) !== Math.floor(b / Math.PI);
