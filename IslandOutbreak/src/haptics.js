// Haptics: a short buzz for the moments that matter (taking a hit, a headshot kill, a blast close by, a melee hit).
// In the iOS and Android apps it uses the Capacitor Haptics plugin (real taptic engine patterns); in a phone browser
// it falls back to navigator.vibrate (Android Chrome; iOS Safari has no vibration API, so it stays silent there).
// On a computer, or with Haptics turned off in Settings, nothing happens.
const STYLE = { light: 'LIGHT', medium: 'MEDIUM', heavy: 'HEAVY' };
const BUZZ = { light: 12, medium: 25, heavy: [40, 30, 50] }; // vibrate() fallback, milliseconds
export const HAPTIC_EVENTS = { hurt: 'medium', kill: 'light', head: 'light', blast: 'heavy', melee: 'medium', heavyShot: 'light', build: 'light', broke: 'medium' };

export class Haptics {
  constructor() { this.on = true; this.enabled = false; this.last = 0; this.sent = 0; }
  // touch: a phone or tablet (the only place a buzz makes sense)
  setup(touch) {
    const C = typeof window !== 'undefined' && window.Capacitor;
    this.plugin = C && C.isNativePlatform && C.isNativePlatform() && C.Plugins && C.Plugins.Haptics ? C.Plugins.Haptics : null;
    this.vibrate = !this.plugin && typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function' ? (p) => navigator.vibrate(p) : null;
    this.enabled = !!touch && !!(this.plugin || this.vibrate);
    return this.enabled;
  }
  // ev: a name from HAPTIC_EVENTS; never more than one buzz every 70 ms (an SMG kill streak is not a drill)
  fire(ev, now = typeof performance !== 'undefined' ? performance.now() : Date.now()) {
    if (!this.on || !this.enabled) return false;
    const k = HAPTIC_EVENTS[ev]; if (!k || now - this.last < 70) return false;
    this.last = now; this.sent++;
    try {
      if (this.plugin) { const p = this.plugin.impact({ style: STYLE[k] }); if (p && p.catch) p.catch(() => {}); }
      else if (this.vibrate) this.vibrate(BUZZ[k]);
    } catch (e) { /* a buzz is never worth an error */ }
    return true;
  }
}
