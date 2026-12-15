// Thin, failure-safe wrapper around the CrazyGames HTML5 v3 SDK.
// Outside CrazyGames (or if the script is blocked) every call is a no-op and
// saves fall back to localStorage.
const KEY = 'jungleExpress.save';

export const Platform = {
  ok: false,
  device: 'desktop',
  async init() {
    try {
      const sdk = window.CrazyGames && window.CrazyGames.SDK;
      if (sdk) {
      await sdk.init();
      this.ok = sdk.environment !== 'disabled';
      try {
        const info = sdk.user && sdk.user.systemInfo;
        if (info && info.device && info.device.type) this.device = info.device.type;
      } catch (e) { /* ignore */ }
      }
    } catch (e) {
      this.ok = false;
    }
    if (!this.ok) {
      try { if (window.matchMedia('(pointer: coarse)').matches) this.device = 'mobile'; } catch (e) { /* ignore */ }
    }
  },
  call(fn) {
    if (!this.ok) return;
    try { fn(window.CrazyGames.SDK); } catch (e) { /* ignore */ }
  },
  loadingStart() { this.call(s => s.game.loadingStart()); },
  loadingStop() { this.call(s => s.game.loadingStop()); },
  gameplayStart() { this.call(s => s.game.gameplayStart()); },
  gameplayStop() { this.call(s => s.game.gameplayStop()); },
  happytime() { this.call(s => s.game.happytime()); },
  // video ads: resolves true when an ad was watched to the end, false otherwise
  ad(type, onStart, onEnd) {
    return new Promise((resolve) => {
      if (!this.ok) { resolve(false); return; }
      let started = false, settled = false;
      const done = (ok) => { if (settled) return; settled = true; if (started) onEnd && onEnd(); resolve(ok); };
      try {
        window.CrazyGames.SDK.ad.requestAd(type, {
          adStarted: () => { started = true; onStart && onStart(); },
          adFinished: () => done(true),
          adError: () => done(false),
        });
      } catch (e) { done(false); }
      setTimeout(() => { if (!started) done(false); }, 12000); // never leave the player stuck
    });
  },
  muted() {
    if (!this.ok) return false;
    try { return !!window.CrazyGames.SDK.game.settings.muteAudio; } catch (e) { return false; }
  },
  onSettings(cb) { this.call(s => s.game.addSettingsChangeListener(cb)); },
  load() {
    let raw = null;
    if (this.ok) { try { raw = window.CrazyGames.SDK.data.getItem(KEY); } catch (e) { raw = null; } }
    if (raw == null) { try { raw = window.localStorage.getItem(KEY); } catch (e) { raw = null; } }
    try { return raw ? JSON.parse(raw) : {}; } catch (e) { return {}; }
  },
  save(obj) {
    const raw = JSON.stringify(obj);
    if (this.ok) { try { window.CrazyGames.SDK.data.setItem(KEY, raw); } catch (e) { /* data module off */ } }
    try { window.localStorage.setItem(KEY, raw); } catch (e) { /* ignore */ }
  },
};
