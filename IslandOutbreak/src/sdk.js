// Thin, failure-safe wrapper around the CrazyGames HTML5 v3 SDK.
// Outside CrazyGames (or if the script is blocked) every call is a no-op and
// saves fall back to localStorage. In the iOS and Android apps the save also goes to the Capacitor Preferences plugin
// (UserDefaults / SharedPreferences), which the system never clears the way it may clear a web view's localStorage.
const KEY = 'islandOutbreak.save';
// the native key-value store in the Capacitor apps, or null in a browser
export function nativePrefs(w = typeof window !== 'undefined' ? window : null) {
  const C = w && w.Capacitor;
  try { return C && C.isNativePlatform && C.isNativePlatform() && C.Plugins && C.Plugins.Preferences ? C.Plugins.Preferences : null; } catch (e) { return null; }
}
// which stored copy to load: the CrazyGames cloud save, then the app's native copy, then localStorage
export function pickSave(sdkRaw, nativeRaw, localRaw) { return sdkRaw ?? nativeRaw ?? localRaw ?? null; }

export const Platform = {
  ok: false,
  env: 'off',
  device: 'desktop',
  user: null,
  adsOff: false, // the SDK reported that ads are disabled (Basic Launch, kids mode, offline)
  adblock: false, // an ad request reported an ad blocker
  _playing: false,
  _prefs: null, _nativeRaw: null, // the native store and what it held at start
  async init() {
    this._prefs = nativePrefs();
    if (this._prefs) { // read once at start (async); load() is synchronous after this
      try { const r = await Promise.race([this._prefs.get({ key: KEY }), new Promise((res) => setTimeout(() => res(null), 2000))]); this._nativeRaw = r && typeof r.value === 'string' ? r.value : null; } catch (e) { this._nativeRaw = null; }
    }
    try {
      const sdk = window.CrazyGames && window.CrazyGames.SDK;
      if (sdk) {
        await Promise.race([sdk.init(), new Promise((r) => setTimeout(r, 4000))]);
        const env = sdk.environment;
        this.env = env || 'disabled';
        this.ok = env === 'local' || env === 'crazygames';
        if (this.ok) {
          try {
            const info = sdk.user && sdk.user.systemInfo;
            if (info && info.device && info.device.type) this.device = info.device.type;
          } catch (e) { /* ignore */ }
          try {
            const u = await Promise.race([sdk.user.getUser(), new Promise((r) => setTimeout(() => r(null), 1500))]);
            if (u && u.username) this.user = { name: u.username, pic: u.profilePictureUrl || '' };
          } catch (e) { /* guest */ }
        }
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
    try { fn(window.CrazyGames.SDK); } catch (e) { /* never break the game because of the SDK */ }
  },
  loadingStart() { this.call(s => s.game.loadingStart()); },
  loadingStop() { this.call(s => s.game.loadingStop()); },
  // Repeated calls are ignored, so pause/resume and round changes never send doubles.
  gameplayStart() { if (this._playing) return; this._playing = true; this.call(s => s.game.gameplayStart()); },
  gameplayStop() { if (!this._playing) return; this._playing = false; this.call(s => s.game.gameplayStop()); },
  happytime() { this.call(s => s.game.happytime()); },
  // Video ads: resolves true only when the ad was watched to the end.
  // The caller pauses and mutes the game from request until adFinished, adError or timeout.
  ad(type, onStart, onEnd) {
    return new Promise((resolve) => {
      if (!this.ok || this.adsOff || (type === 'rewarded' && this.adblock)) { resolve(false); return; }
      let started = false, settled = false, timer = 0;
      const done = (ok, err) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (started) onEnd && onEnd();
        if (err === 'adsDisabled') this.adsOff = true;
        if (err === 'adblock') this.adblock = true;
        resolve(ok);
      };
      timer = setTimeout(() => done(false, 'timeout'), 15000); // the ad request was never answered
      try {
        window.CrazyGames.SDK.ad.requestAd(type, {
          adStarted: () => {
            if (settled) return;
            started = true;
            // the ad is playing now: a long ad must not hit the request timeout,
            // so restart the timer as a backstop for an ad that never ends
            clearTimeout(timer);
            timer = setTimeout(() => done(false, 'timeout'), 180000);
            onStart && onStart();
          },
          adFinished: () => done(true),
          adError: (e) => done(false, typeof e === 'string' ? e : e && e.code),
        });
      } catch (e) { done(false, 'other'); }
    });
  },
  rewardedOk() { return this.ok && !this.adsOff && !this.adblock; },
  muted() {
    if (!this.ok) return false;
    try { return !!window.CrazyGames.SDK.game.settings.muteAudio; } catch (e) { return false; }
  },
  onSettings(cb) { this.call(s => s.game.addSettingsChangeListener(cb)); },
  // Multiplayer room hooks from the SDK. Each one is optional and never throws.
  updateRoom(roomId, isJoinable, inviteParams) { this.call(s => s.game.updateRoom({ roomId, isJoinable, inviteParams })); },
  leftRoom() { this.call(s => s.game.leftRoom()); },
  joinParam(key) { let v = null; try { if (this.ok) v = window.CrazyGames.SDK.game.getInviteParam(key); } catch (e) { v = null; } return typeof v === 'string' ? v : null; },
  load() {
    let sdkRaw = null, localRaw = null;
    if (this.ok) { try { sdkRaw = window.CrazyGames.SDK.data.getItem(KEY); } catch (e) { sdkRaw = null; } }
    try { localRaw = window.localStorage.getItem(KEY); } catch (e) { localRaw = null; }
    const raw = pickSave(sdkRaw, this._nativeRaw, localRaw);
    // an app update from a version that only used localStorage: copy that save into the native store now
    if (this._prefs && this._nativeRaw == null && raw) this._nativeSet(raw);
    try { return raw ? JSON.parse(raw) : {}; } catch (e) { return {}; }
  },
  save(obj) {
    const raw = JSON.stringify(obj);
    if (this.ok) { try { window.CrazyGames.SDK.data.setItem(KEY, raw); } catch (e) { /* data module off */ } }
    try { window.localStorage.setItem(KEY, raw); } catch (e) { /* ignore */ }
    if (this._prefs) this._nativeSet(raw);
  },
  _nativeSet(raw) { this._nativeRaw = raw; try { const p = this._prefs.set({ key: KEY, value: raw }); if (p && p.catch) p.catch(() => {}); } catch (e) { /* the localStorage copy still holds it */ } },
};
