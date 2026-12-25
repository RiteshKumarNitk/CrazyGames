// tools/promo: page-side helpers for directing the shots, as window.__P (capture.mjs evaluates this file in the game
// page once the run has started). Needs the game's ?debug API (window.__dbg) and the shim (window.__V).
window.__P = (() => {
  const D = window.__dbg, V = window.__V;
  const v3 = () => D.camera.position.clone();
  const P = {
    yaw: D.player.yaw,
    // hide what a viewer should not see: the fps meter, toasts, prompts, and the wave banner (the video has its own text)
    style() {
      if (document.getElementById('promoStyle')) return;
      const st = document.createElement('style'); st.id = 'promoStyle';
      st.textContent = '#fps,#toast,#prompt,#banner{display:none!important}';
      document.head.appendChild(st);
    },
    // turn a little toward a point each frame (k of the way): reads like a quick human flick, not a snap
    aimAt(t, k = 0.3) {
      const c = D.camera.position, v = v3(); D.camera.getWorldDirection(v);
      let dy = Math.atan2(t.x - c.x, t.z - c.z) - Math.atan2(v.x, v.z); dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      const dp = Math.atan2(t.y - c.y, Math.hypot(t.x - c.x, t.z - c.z)) - Math.asin(Math.max(-1, Math.min(1, v.y)));
      D.player.yaw += dy * k; D.player.pitch += dp * k;
      return Math.abs(dy) + Math.abs(dp);
    },
    risen() { return D.zombies.filter((z) => z.alive && z.rise === 0); },
    nearest(f = null) { let b = null, bd = 1e9; for (const z of P.risen()) { if (f && !f(z)) continue; const d = z.pos.distanceTo(D.player.pos); if (d < bd) { bd = d; b = z; } } return b; },
    head(z) { return z.headPoint(z.pos.clone()); },
    body(z) { return z.center(z.pos.clone()); },
    gun(id) { if (D.arsenal.w.id !== id) D.arsenal.give(id); D.player.setGun(D.arsenal.w.id); D.vm.setGun(D.arsenal.w.id, true); D.sfx().setGun(D.arsenal.w.id); },
    // full health and ammo, so a shot never ends in a death or a reload
    keep() { const p = D.player; p.hp = p.maxHp; const w = D.arsenal.w; if (w.reserve !== undefined) w.reserve = 999; if (w.ammo !== undefined && w.G && w.G.mag && w.ammo < 2) w.ammo = w.G.mag; },
    // stand at a point of the island (x, z)
    goto([x, z]) { D.player.pos.x = x; D.player.pos.z = z; P.idle(2); },
    // spawn at a world bearing: dist metres ahead along yaw y, side metres to the right
    at(kind, y, dist, side) {
      const f = Math.sin(y), g = Math.cos(y), p = D.player.pos;
      const z = D.spawn(kind, 0.1, 0); z.place(p.x + f * dist - g * side, p.z + g * dist + f * side, D.ground); z.rise = 0; return z;
    },
    atXY(kind, x, zz) { const z = D.spawn(kind, 0.1, 0); z.place(x, zz, D.ground); z.rise = 0; return z; },
    yawTo(x, zz) { const p = D.player.pos; return Math.atan2(x - p.x, zz - p.z); },
    clearAll() { for (const z of D.zombies) if (z.alive) D.slay(z); },
    // a wave of our own: its number, light and weather, with only the zombies we place (the wave's own first ones stay
    // out on the island, its queue is emptied). The light is set after the wave, which sets its own at its start.
    wave(n, tod, weather) { D.wave(n); D.run.queue.length = 0; D.tod(tod); if (weather) D.weather(weather); },
    // n frames of game time without recording
    idle(n) { for (let i = 0; i < n; i++) { P.keep(); V.tick(1000 / 30); } },
    face(y, pitch = 0) { D.player.yaw = y; D.player.pitch = pitch; },
    // the fuel drums within r metres of (x, z) that have not gone up yet, nearest to the player first
    drums(x, z, r = 4) {
      const p = D.player.pos;
      return D.barrels.list.filter((b) => !b.gone && Math.hypot(b.x - x, b.z - z) < r).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z));
    },
  };
  return P;
})();
