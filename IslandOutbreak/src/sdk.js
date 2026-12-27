// Thin, failure-safe wrapper around the web portals' SDKs: the CrazyGames HTML5 v3 SDK, or the Playgama Bridge v2
// (wiki.playgama.com/playgama/bridge-sdk), whichever script the page loaded (npm run playgama swaps them).
// With neither (or if the script is blocked) every call is a no-op and saves fall back to localStorage. In the iOS and Android apps the save also goes to the Capacitor Preferences plugin
// (UserDefaults / SharedPreferences), which the system never clears the way it may clear a web view's localStorage.
import { VERSION, BUILD } from './version.js';
const KEY = 'islandOutbreak.save';
// the build's label in Playgama's error reports and analytics (bridge.gameVersion), like the archive names: 1.0.0-b1
export const GAME_VERSION = `${VERSION}-b${BUILD}`;
// the native key-value store in the Capacitor apps, or null in a browser
export function nativePrefs(w = typeof window !== 'undefined' ? window : null) {
  const C = w && w.Capacitor;
  try { return C && C.isNativePlatform && C.isNativePlatform() && C.Plugins && C.Plugins.Preferences ? C.Plugins.Preferences : null; } catch (e) { return null; }
}
// which stored copy to load: the CrazyGames cloud save, then the app's native copy, then localStorage
export function pickSave(sdkRaw, nativeRaw, localRaw) { return sdkRaw ?? nativeRaw ?? localRaw ?? null; }
// which portal SDK the page loaded: 'playgama' (window.bridge), 'crazygames' (window.CrazyGames.SDK) or 'off'
export function detectSdk(w) {
  try { if (w && w.bridge && typeof w.bridge.initialize === 'function') return 'playgama'; if (w && w.CrazyGames && w.CrazyGames.SDK) return 'crazygames'; } catch (e) { /* ignore */ }
  return 'off';
}
// a stored value from Bridge storage as the save's JSON text (v2 may hand back parsed JSON), or null
export function bridgeRaw(v) { if (typeof v === 'string') return v || null; if (v && typeof v === 'object') { try { return JSON.stringify(v); } catch (e) { return null; } } return null; }
const wait = (ms, v = null) => new Promise((r) => setTimeout(() => r(v), ms));

export const Platform = {
  ok: false,
  kind: 'off', // which portal SDK: 'crazygames', 'playgama' or 'off'
  env: 'off',
  device: 'desktop',
  user: null,
  adsOff: false, // the SDK reported that ads are disabled (Basic Launch, kids mode, offline)
  adblock: false, // an ad request reported an ad blocker
  _playing: false,
  _prefs: null, _nativeRaw: null, // the native store and what it held at start
  _bridgeRaw: null, _ready: false, _adCb: null, _adType: '', _listening: false, _saving: false, _pending: null,
  adShowing: false, // a Playgama ad was asked for and is not over (the platform's own pause events are ignored meanwhile)
  // Playgama: the game must not use Esc (rule 1.5.2), and the Bridge alone spaces interstitials (no timer of our own)
  get noEsc() { return this.kind === 'playgama'; },
  get ownAdTimer() { return this.kind !== 'playgama'; },
  // Settings > Blood for a player who never chose: off on Playgama, whose QA files blood as sensitive content (the
  // game can then be hidden from children's catalogs and strict partner sites); on elsewhere, as before
  get bloodDefault() { return this.kind !== 'playgama'; },
  async init() {
    this._prefs = nativePrefs();
    if (this._prefs) { // read once at start (async); load() is synchronous after this
      try { const r = await Promise.race([this._prefs.get({ key: KEY }), new Promise((res) => setTimeout(() => res(null), 2000))]); this._nativeRaw = r && typeof r.value === 'string' ? r.value : null; } catch (e) { this._nativeRaw = null; }
    }
    this.kind = detectSdk(typeof window !== 'undefined' ? window : null);
    if (this.kind === 'playgama') { await this._initBridge(); return; }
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
    this._noSdkDevice();
  },
  _noSdkDevice() {
    if (!this.ok) {
      try { if (window.matchMedia('(pointer: coarse)').matches) this.device = 'mobile'; } catch (e) { /* ignore */ }
    }
  },
  // Playgama Bridge: initialise before anything else, take the device and player from it, and read the save once
  async _initBridge() {
    const B = window.bridge;
    // the version first, before initialize: errors and events sent from then on carry it (the telemetry guide)
    try { B.gameVersion = GAME_VERSION; } catch (e) { /* an older Bridge: reports go without a version */ }
    try {
      const r = await Promise.race([B.initialize().then(() => 'ok'), wait(10000, 'timeout')]);
      this.ok = r === 'ok'; this.env = this.ok ? 'playgama' : 'disabled';
    } catch (e) { this.ok = false; this.env = 'disabled'; }
    if (this.ok) {
      try { const t = B.device && B.device.type; this.device = t === 'mobile' || t === 'tablet' ? t : 'desktop'; } catch (e) { /* desktop */ }
      // the player's name only: their picture would be a file from another site (rule 1.2.5)
      try { const P = B.player; if (P && P.isAuthorized && typeof P.name === 'string' && P.name) this.user = { name: P.name.slice(0, 24), pic: '' }; } catch (e) { /* guest */ }
      try { const d = await Promise.race([B.storage.get([KEY]), wait(4000)]); this._bridgeRaw = bridgeRaw(d && d[0]); } catch (e) { this._bridgeRaw = null; }
    }
    this._noSdkDevice();
  },
  _bridge(fn) { if (this.kind !== 'playgama' || !this.ok) return; try { fn(window.bridge); } catch (e) { /* never break the game because of the SDK */ } },
  call(fn) {
    if (!this.ok || this.kind !== 'crazygames') return;
    try { fn(window.CrazyGames.SDK); } catch (e) { /* never break the game because of the SDK */ }
  },
  loadingStart() { this.call(s => s.game.loadingStart()); },
  // Playgama: the game's loading progress (0..1) goes to the Bridge as 0-100 (Bridge required step 2), never before
  // the Bridge is initialised and never after game_ready
  loadingProgress(p) { if (!this._ready) this._bridge((B) => { if (typeof B.setGameLoadingProgress === 'function') B.setGameLoadingProgress(Math.max(0, Math.min(100, Math.round(p * 100)))); }); },
  // the main page is on screen and answers input: CrazyGames' loading stop, Playgama's required game_ready (once)
  loadingStop() { this.call(s => s.game.loadingStop()); if (!this._ready) { this.loadingProgress(1); this._bridge((B) => { this._ready = true; B.platform.sendMessage('game_ready'); }); } },
  // Repeated calls are ignored, so pause/resume and round changes never send doubles.
  gameplayStart() { if (this._playing) return; this._playing = true; this.call(s => s.game.gameplayStart()); },
  gameplayStop() { if (!this._playing) return; this._playing = false; this.call(s => s.game.gameplayStop()); },
  happytime() { this.call(s => s.game.happytime()); },
  // one of the game's own analytics events (src/telemetry.js) to Playgama: bridge.analytics.send (Bridge 2.3 and
  // later); nothing anywhere else, and nothing from a Bridge without the analytics module
  track(name, data) { this._bridge((B) => { if (B.analytics && typeof B.analytics.send === 'function') B.analytics.send(name, data); }); },
  // Video ads: resolves true only when the ad was watched to the end.
  // quiet(true) runs at the request and quiet(false) once it is over (finished, stopped, failed or timed out): the
  // game is silent from the moment it asks, as a platform may show its ad window before it reports the ad as started
  // (Playgama's QA Tool did, for an ad closed early). Nothing runs when no ad is asked for at all.
  ad(type, quiet) {
    if (this.kind === 'playgama') return this._bridgeAd(type, quiet);
    return new Promise((resolve) => {
      if (!this.ok || this.adsOff || (type === 'rewarded' && this.adblock)) { resolve(false); return; }
      let started = false, settled = false, timer = 0;
      const done = (ok, err) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        quiet && quiet(false);
        this.lastAdStarted = started; // false: no ad came; true with no reward: the player stopped it early
        if (err === 'adsDisabled') this.adsOff = true;
        if (err === 'adblock') this.adblock = true;
        resolve(ok);
      };
      quiet && quiet(true);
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
          },
          adFinished: () => done(true),
          adError: (e) => done(false, typeof e === 'string' ? e : e && e.code),
        });
      } catch (e) { done(false, 'other'); }
    });
  },
  // Playgama ads: an interstitial ('midgame') or a rewarded video. The Bridge reports states (loading, opened,
  // rewarded, closed, failed) through one event per kind; the docs give no way to unsubscribe, so one listener per
  // kind is added once and passes the states to the ad in progress. A reward counts only after 'rewarded' (2.2.5).
  _bridgeAd(type, quiet) {
    return new Promise((resolve) => {
      const B = window.bridge, A = B && B.advertisement, rewarded = type === 'rewarded';
      if (!this.ok || !A || this._adCb || !(rewarded ? A.isRewardedSupported : A.isInterstitialSupported)) { resolve(false); return; }
      let started = false, settled = false, got = false, timer = 0;
      const done = (ok) => {
        if (settled) return;
        settled = true; clearTimeout(timer); this._adCb = null; this.adShowing = false; this.lastAdStarted = started;
        quiet && quiet(false);
        resolve(ok);
      };
      this._adType = rewarded ? 'rewarded' : 'midgame';
      // from the request on, the platform's own pause and sound events must not bring the game's sound back
      this.adShowing = true; quiet && quiet(true);
      this._adCb = (state) => {
        if (state === 'opened' && !started) { started = true; clearTimeout(timer); timer = setTimeout(() => done(false), 180000); }
        else if (state === 'rewarded') got = true;
        else if (state === 'closed') done(rewarded ? got : started);
        else if (state === 'failed') done(false); // also an interstitial asked for before the Bridge's minimum delay
      };
      this._listenAds();
      timer = setTimeout(() => done(false), 15000); // never answered
      try { if (rewarded) A.showRewarded(); else A.showInterstitial(); } catch (e) { done(false); }
    });
  },
  _listenAds() {
    if (this._listening) return; this._listening = true;
    const A = window.bridge.advertisement, E = window.bridge.EVENT_NAME || {};
    A.on(E.INTERSTITIAL_STATE_CHANGED || 'interstitial_state_changed', (s) => { if (this._adType === 'midgame' && this._adCb) this._adCb(s); });
    A.on(E.REWARDED_STATE_CHANGED || 'rewarded_state_changed', (s) => { if (this._adType === 'rewarded' && this._adCb) this._adCb(s); });
  },
  rewardedOk() {
    if (this.kind === 'playgama') { try { return this.ok && !!window.bridge.advertisement.isRewardedSupported; } catch (e) { return false; } }
    return this.ok && !this.adsOff && !this.adblock;
  },
  muted() {
    if (!this.ok) return false;
    if (this.kind === 'playgama') { try { return window.bridge.platform.isAudioEnabled === false; } catch (e) { return false; } }
    try { return !!window.CrazyGames.SDK.game.settings.muteAudio; } catch (e) { return false; }
  },
  // cb({ muteAudio }): the portal muted or unmuted the game
  onSettings(cb) {
    this.call(s => s.game.addSettingsChangeListener(cb));
    this._bridge((B) => B.platform.on(B.EVENT_NAME.AUDIO_STATE_CHANGED, (on) => cb({ muteAudio: !on })));
  },
  // cb(paused): the portal paused or resumed the game (Playgama: tab switches, its own overlays)
  onPause(cb) { this._bridge((B) => B.platform.on(B.EVENT_NAME.PAUSE_STATE_CHANGED, (p) => cb(!!p))); },
  // Multiplayer room hooks from the SDK. Each one is optional and never throws.
  updateRoom(roomId, isJoinable, inviteParams) { this.call(s => s.game.updateRoom({ roomId, isJoinable, inviteParams })); },
  leftRoom() { this.call(s => s.game.leftRoom()); },
  joinParam(key) { let v = null; try { if (this.ok) v = window.CrazyGames.SDK.game.getInviteParam(key); } catch (e) { v = null; } return typeof v === 'string' ? v : null; },
  // Playgama: the save lives only in Bridge storage (rule 3.2.1: never localStorage directly)
  get _bridgeStore() { return this.kind === 'playgama' && this.ok; },
  load() {
    let sdkRaw = null, localRaw = null;
    if (this._bridgeStore) sdkRaw = this._bridgeRaw;
    else if (this.ok) { try { sdkRaw = window.CrazyGames.SDK.data.getItem(KEY); } catch (e) { sdkRaw = null; } }
    if (!this._bridgeStore) { try { localRaw = window.localStorage.getItem(KEY); } catch (e) { localRaw = null; } }
    const raw = pickSave(sdkRaw, this._nativeRaw, localRaw);
    // an app update from a version that only used localStorage: copy that save into the native store now
    if (this._prefs && this._nativeRaw == null && raw) this._nativeSet(raw);
    try { return raw ? JSON.parse(raw) : {}; } catch (e) { return {}; }
  },
  save(obj) {
    const raw = JSON.stringify(obj);
    if (this._bridgeStore) { this._bridgeSet(raw); return; }
    if (this.ok) { try { window.CrazyGames.SDK.data.setItem(KEY, raw); } catch (e) { /* data module off */ } }
    try { window.localStorage.setItem(KEY, raw); } catch (e) { /* ignore */ }
    if (this._prefs) this._nativeSet(raw);
  },
  // one Bridge write at a time; saves made meanwhile fold into one write of the newest state when it finishes
  _bridgeSet(raw) {
    this._bridgeRaw = raw;
    if (this._saving) { this._pending = raw; return; }
    this._saving = true;
    const next = () => { this._saving = false; const p = this._pending; this._pending = null; if (p != null && p !== raw) this._bridgeSet(p); };
    try { Promise.resolve(window.bridge.storage.set([KEY], [raw])).then(next, next); } catch (e) { next(); }
  },
  _nativeSet(raw) { this._nativeRaw = raw; try { const p = this._prefs.set({ key: KEY, value: raw }); if (p && p.catch) p.catch(() => {}); } catch (e) { /* the localStorage copy still holds it */ } },
};
