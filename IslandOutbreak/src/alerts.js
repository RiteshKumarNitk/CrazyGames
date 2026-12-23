// Awareness aids: danger arrows for zombies close by but out of view, and subtitles for the sounds that matter.
// Both are settings (save.threatArrows on by default, save.subs off by default) and both work with the sound off.

export const THREAT = { near: 8, fov: 0.9, max: 3 }; // metres; half the view in radians (~51 degrees, wide screens); arrows at most

// angle of (x, z) seen from (px, pz) looking along yaw: 0 ahead, + to the right, -PI..PI (same as the hurt arc)
export function viewAngle(px, pz, yaw, x, z) { const a = yaw - Math.atan2(x - px, z - pz); return Math.atan2(Math.sin(a), Math.cos(a)); }
// 'ahead', 'to the right', 'to the left' or 'behind you'
export function sideOf(ang) { const a = Math.abs(ang); return a < 0.6 ? 'ahead' : a > 2.3 ? 'behind you' : ang > 0 ? 'to the right' : 'to the left'; }

// the nearest live, risen zombies within near metres that are outside the view: [{ ang, k (1 touching .. 0 at near) }]
export function threats(px, pz, yaw, zombies, out = [], near = THREAT.near, fov = THREAT.fov, max = THREAT.max) {
  out.length = 0;
  for (let i = 0; i < zombies.length; i++) {
    const z = zombies[i]; if (!z.alive || z.rise > 0 || z.lured || z.sleep > 0) continue;
    const d = Math.hypot(z.pos.x - px, z.pos.z - pz); if (d > near) continue;
    const ang = viewAngle(px, pz, yaw, z.pos.x, z.pos.z); if (Math.abs(ang) < fov) continue;
    const k = 1 - d / near;
    if (out.length < max) out.push({ ang, k });
    else { let m = 0; for (let j = 1; j < out.length; j++) if (out[j].k < out[m].k) m = j; if (k > out[m].k) out[m] = { ang, k }; }
  }
  return out.sort((a, b) => b.k - a.k);
}

// what each sound reads as; {side} is filled with where it came from
export const CAPTION = {
  hound: 'Snarling {side}', alpha: 'A deep snarl {side}', rally: 'An Alpha howls {side}', alphaFar: 'An Alpha howls far off {side}', screamer: 'A thin wail {side}', scream: 'A Screamer shrieks {side}', firefighter: 'Muffled groaning {side}', walker: 'Groaning {side}', runner: 'Shrieking {side}', climber: 'Clattering shriek {side}', spitter: 'Gurgling {side}', bloater: 'Wet gurgling {side}',
  brute: 'Heavy roar {side}', boss: 'The Abomination roars {side}', spit: 'Acid spat {side}', burst: 'A Bloater bursts {side}', slam: 'Ground slam {side}',
  rock: 'Rock thrown {side}', windup: 'Something winds up {side}', howl: 'The Howler howls {side}', leap: 'The Howler leaps {side}',
};
export const CAP_GAP = 3.5; // seconds before the same caption may show again
export const CAP_TIME = 2.6;

// a few reused lines at the bottom of the screen; the DOM node is optional (tests run without it)
export class Captions {
  constructor(root = null, lines = 2) {
    this.root = root; this.last = {}; this.t = 0; this.lines = [];
    if (root) for (let i = 0; i < lines; i++) { const d = document.createElement('div'); d.className = 'cap'; root.appendChild(d); this.lines.push({ el: d, t: 0, key: '' }); }
  }
  // returns the text shown, or '' when it is off, unknown or shown too recently
  say(on, key, ang = null) {
    if (!on || !CAPTION[key] || this.t - (this.last[key] ?? -1e9) < CAP_GAP) return '';
    this.last[key] = this.t;
    const text = CAPTION[key].replace(' {side}', ang === null ? '' : ` ${sideOf(ang)}`);
    if (this.lines.length) {
      let L = this.lines.find((l) => l.key === key && l.t > 0) || this.lines.reduce((a, b) => (a.t <= b.t ? a : b)); // the same sound again, or the oldest line
      L.key = key; L.t = CAP_TIME; L.el.textContent = `[${text}]`; L.el.classList.add('on'); this.root.appendChild(L.el); // newest at the bottom
    }
    return text;
  }
  update(dt) {
    this.t += dt;
    for (const L of this.lines) if (L.t > 0 && (L.t -= dt) <= 0) { L.t = 0; L.key = ''; L.el.classList.remove('on'); }
  }
  clear() { for (const L of this.lines) { L.t = 0; L.key = ''; L.el.classList.remove('on'); } }
}

// the arrows: reused <i> elements turned round the crosshair; style only touched when a value changes
export class ThreatArrows {
  constructor(root) { this.root = root; this.els = root ? [...root.children] : []; this.v = this.els.map(() => ''); this.list = []; }
  show(list) {
    for (let i = 0; i < this.els.length; i++) {
      const t = list[i], s = t ? `${Math.round((t.ang * 180) / Math.PI / 3) * 3}|${Math.round((0.35 + 0.65 * t.k) * 10) / 10}` : '';
      if (s === this.v[i]) continue; this.v[i] = s;
      const el = this.els[i];
      if (!t) { el.style.opacity = '0'; continue; }
      const [deg, op] = s.split('|'); el.style.transform = `rotate(${deg}deg)`; el.style.opacity = op; el.classList.toggle('close', t.k > 0.6);
    }
  }
}
export function initAlerts(S) { S.threatArrows = S.threatArrows !== false; S.subs = S.subs === true; }
