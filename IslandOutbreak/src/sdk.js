// Thin, failure-safe wrapper around the CrazyGames HTML5 v3 SDK.
// Outside CrazyGames (or if the script is blocked) every call is a no-op and
// saves fall back to localStorage.
const KEY = 'islandOutbreak.save';

export const Platform = {
  ok: false,
  env: 'off',
  device: 'desktop',
  user: null,
  adsOff: false, // the SDK reported that ads are disabled (Basic Launch, kids mode, offline)
  adblock: false, // an ad request reported an ad blocker
  _playing: false,
  async init() {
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
