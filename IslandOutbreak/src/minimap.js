// Minimap (corner, turns with the player) and the full island map (M key).
// The island picture is painted once from the ground heights.
import { CAMP, RUINS, VOLCANO, CAVE, LAGOON, PLAINS, LAKE, VALLEY, HILL } from './island/track.js';

export const ZONES = [
  { name: 'Camp', ...CAMP }, { name: 'Ruins', ...RUINS }, { name: 'Volcano', ...VOLCANO }, { name: 'Cave', ...CAVE },
  { name: 'Lagoon', ...LAGOON }, { name: 'Plains', ...PLAINS }, { name: 'Lake', ...LAKE }, { name: 'Dino Valley', ...VALLEY }, { name: 'Hill', ...HILL },
];

const PX = 2; // metres per pixel of the island picture

export class MiniMap {
  // lazy: paint the island picture later, a few rows a frame (bake), so the main page shows sooner; finish() paints
  // what is left at once (a run starts). Not lazy: painted here.
  constructor(ground, mini, full, houses = null, lazy = false) {
    this.G = ground; this.mini = mini; this.full = full; this.houses = houses;
    const B = ground.B;
    this.B = B;
    const w = Math.ceil((B.x1 - B.x0) / PX), h = Math.ceil((B.z1 - B.z0) / PX);
    const img = document.createElement('canvas'); img.width = w; img.height = h;
    const c = img.getContext('2d');
    this.img = img;
    this.open = false;
    this.paint = { c, id: c.createImageData(w, h), row: 0, w, h };
    if (!lazy) this.finish();
  }
  get ready() { return !this.paint; }
  // paints rows of the island picture for about ms milliseconds; true once the picture is done
  bake(ms = 4) {
    const P = this.paint; if (!P) return true;
    const ground = this.G, B = this.B, d = P.id.data, w = P.w, t0 = performance.now();
    while (P.row < P.h) {
      const j = P.row++;
      for (let i = 0; i < w; i++) {
        const x = B.x0 + i * PX, z = B.z0 + j * PX, y = ground.height(x, z);
        const sx = ground.height(x + PX, z) - y, shade = Math.max(-1, Math.min(1, -sx * 0.6));
        let r, g, b;
        const dep = ground.depth(x, z);
        if (dep > 1.1) { r = 38; g = 120; b = 170; }
        else if (dep > 0.05) { r = 70; g = 165; b = 200; }
        else if (y < 0.9) { r = 222; g = 205; b = 150; }
        else if (y < 14) { const t = y / 14; r = 80 - t * 20; g = 150 - t * 30; b = 60 - t * 10; }
        else if (y < 40) { r = 120; g = 110; b = 95; }
        else { r = 90; g = 70; b = 62; }
        const k = (j * w + i) * 4, f = 1 + shade * 0.25;
        d[k] = r * f; d[k + 1] = g * f; d[k + 2] = b * f; d[k + 3] = 255;
      }
      if (performance.now() - t0 > ms) break;
    }
    if (P.row < P.h) return false;
    const c = P.c, houses = this.houses;
    c.putImageData(P.id, 0, 0);
    // houses: roof rectangles with the door side marked
    if (houses) for (const h of houses.list) {
      const o = h.outer, [x0, z0] = this.toPx(o.x0, o.z0), [x1, z1] = this.toPx(o.x1, o.z1);
      c.fillStyle = '#6e3226'; c.fillRect(x0, z0, x1 - x0, z1 - z0);
      c.strokeStyle = '#f2e6c8'; c.lineWidth = 1; c.strokeRect(x0, z0, x1 - x0, z1 - z0);
      const dc = h.doorCenter(), [dx, dz] = this.toPx(dc.x, dc.z); c.fillStyle = '#ffd24a'; c.fillRect(dx - 1.2, dz - 1.2, 2.4, 2.4);
    }
    // the walk-through buildings of the sites: grey roofs
    if (houses && houses.blds) for (const b of houses.blds) {
      const o = b.foot, [x0, z0] = this.toPx(o.x0, o.z0), [x1, z1] = this.toPx(o.x1, o.z1);
      c.fillStyle = b.tpl.container ? '#7a5a48' : '#5e6268'; c.fillRect(x0, z0, Math.max(1.5, x1 - x0), Math.max(1.5, z1 - z0));
      c.strokeStyle = '#d8d4c8'; c.lineWidth = 0.6; c.strokeRect(x0, z0, Math.max(1.5, x1 - x0), Math.max(1.5, z1 - z0));
    }
    this.paint = null;
    return true;
  }
  finish() { this.bake(Infinity); }
  toPx(x, z) { return [(x - this.B.x0) / PX, (z - this.B.z0) / PX]; }
  // a shot's noise: a ring as far as it carries, spreading out and fading (a gun firing on and on pulses it)
  noise(x, z, r) { const now = performance.now(), N = this.noiseRing; if (r > 0 && (!N || now - N.t0 > 350 || r > N.r)) this.noiseRing = { x, z, r, t0: now }; }
  // marks: [{ x, z, color }] such as supply crates, always shown (pinned to the rim when far)
  drawMini(player, zombies, night = false, marks = []) {
    const cv = this.mini, c = cv.getContext('2d'), S = cv.width, R = S / 2;
    const range = 80; // metres from the centre to the edge
    const k = R / range * PX; // canvas px per picture px
    c.clearRect(0, 0, S, S);
    c.save();
    c.beginPath(); c.arc(R, R, R - 2, 0, Math.PI * 2); c.clip();
    c.fillStyle = '#26789f'; c.fillRect(0, 0, S, S);
    c.translate(R, R);
    const fx = Math.sin(player.yaw), fz = Math.cos(player.yaw);
    const rot = -Math.PI / 2 - Math.atan2(fz, fx);
    c.rotate(rot);
    const [px, pz] = this.toPx(player.pos.x, player.pos.z);
    c.drawImage(this.img, -px * k, -pz * k, this.img.width * k, this.img.height * k);
    // search spots within 45 m: gold while there is something to find, grey once searched
    if (this.houses && this.houses.blds) for (const b of this.houses.blds) {
      if (Math.abs(b.cx - player.pos.x) > 60 || Math.abs(b.cz - player.pos.z) > 60) continue;
      for (const L of b.loot) {
        const dx = L.x - player.pos.x, dz = L.z - player.pos.z; if (dx * dx + dz * dz > 45 * 45) continue;
        c.fillStyle = L.stock ? '#ffd23a' : '#7d7d78'; c.globalAlpha = L.stock ? 1 : 0.8;
        c.fillRect((dx / PX) * k - 1.8, (dz / PX) * k - 1.8, 3.6, 3.6);
      }
      c.globalAlpha = 1;
    }
    const N = this.noiseRing;
    if (N) {
      const age = (performance.now() - N.t0) / 700;
      if (age >= 1) this.noiseRing = null;
      else { const mx = ((N.x - player.pos.x) / PX) * k, mz = ((N.z - player.pos.z) / PX) * k; c.strokeStyle = '#ffe9a8'; c.lineWidth = 2; c.globalAlpha = 0.85 * (1 - age); c.beginPath(); c.arc(mx, mz, N.r * (R / range) * Math.min(1, age * 3), 0, Math.PI * 2); c.stroke(); c.globalAlpha = 1; }
    }
    // zombies
    const seen = night ? (night === true ? 40 : night) : range * 1.5; // night: true or a range in metres (the watchtower)
    for (const zb of zombies) {
      if (!zb.alive || zb.sleep > 0) continue; // a sleeper is a surprise
      const dx = zb.pos.x - player.pos.x, dz = zb.pos.z - player.pos.z, d = Math.hypot(dx, dz);
      if (d > seen && !zb.T.leader) continue; // the Alpha always shows
      let mx = (dx / PX) * k, mz = (dz / PX) * k;
      const md = Math.hypot(mx, mz), edge = R - 7;
      if (md > edge) { mx *= edge / md; mz *= edge / md; } // pin far ones to the rim
      c.fillStyle = zb.T.color || '#ff2a2a'; c.globalAlpha = zb.rise > 0 ? 0.5 : 1;
      c.beginPath(); c.arc(mx, mz, (zb.T.scale > 1.2 ? 5 : 3.4), 0, Math.PI * 2); c.fill(); c.globalAlpha = 1;
      if (zb.T.leader) ring(c, mx, mz, 7, '#ff3a2a'); // the Alpha: a red ring round it
    }
    for (const m of marks) {
      let mx = ((m.x - player.pos.x) / PX) * k, mz = ((m.z - player.pos.z) / PX) * k;
      const md = Math.hypot(mx, mz), edge = R - 8;
      if (md > edge) { mx *= edge / md; mz *= edge / md; }
      if (m.ring) { ring(c, mx, mz, 9, m.color); continue; }
      c.save(); c.translate(mx, mz); c.rotate(-rot); c.fillStyle = m.color; c.strokeStyle = '#000'; c.lineWidth = 1.5;
      c.fillRect(-5, -5, 10, 10); c.strokeRect(-5, -5, 10, 10); c.restore();
    }
    c.restore();
    // player arrow (always points up)
    c.fillStyle = '#fff'; c.strokeStyle = '#000a'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(R, R - 8); c.lineTo(R + 6, R + 6); c.lineTo(R, R + 3); c.lineTo(R - 6, R + 6); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.arc(R, R, R - 2, 0, Math.PI * 2); c.stroke();
  }
  drawFull(player, zombies, marks = []) {
    const cv = this.full, c = cv.getContext('2d');
    const W = cv.width = cv.clientWidth * (window.devicePixelRatio > 1 ? 1.5 : 1), H = cv.height = cv.clientHeight * (window.devicePixelRatio > 1 ? 1.5 : 1);
    const sc = Math.min(W / this.img.width, H / this.img.height), ox = (W - this.img.width * sc) / 2, oy = (H - this.img.height * sc) / 2;
    c.clearRect(0, 0, W, H);
    c.fillStyle = '#1f6688'; c.fillRect(0, 0, W, H);
    c.drawImage(this.img, ox, oy, this.img.width * sc, this.img.height * sc);
    const at = (x, z) => { const [a, b] = this.toPx(x, z); return [ox + a * sc, oy + b * sc]; };
    // zones with live zombie counts
    const counts = new Map();
    for (const zb of zombies) if (zb.alive && !(zb.sleep > 0)) { const zn = nearestZone(zb.pos.x, zb.pos.z); counts.set(zn, (counts.get(zn) || 0) + 1); }
    c.textAlign = 'center'; c.font = `bold ${Math.round(12 * sc + 6)}px system-ui, sans-serif`;
    for (const Z of ZONES) {
      const [x, y] = at(Z.x, Z.z), n = counts.get(Z.name) || 0;
      c.fillStyle = '#000a'; c.fillText(Z.name, x + 1, y + 1); c.fillStyle = '#fff'; c.fillText(Z.name, x, y);
      if (n) { c.fillStyle = '#ff4040'; c.fillText(`${n} zombie${n > 1 ? 's' : ''}`, x, y + 14 * sc + 6); }
    }
    if (this.houses) for (const h of this.houses.list) {
      const [x, y] = at(h.cx, h.cz);
      c.font = `bold ${Math.round(9 * sc + 6)}px system-ui, sans-serif`; c.fillStyle = '#000a'; c.fillText(`\u2302 House ${h.id + 1}${h.locked ? ' \uD83D\uDD12' : ''}`, x + 1, y - 7);
      c.fillStyle = '#ffe9b0'; c.fillText(`\u2302 House ${h.id + 1}${h.locked ? ' \uD83D\uDD12' : ''}`, x, y - 8);
    }
    if (this.houses && this.houses.sites) for (const s of this.houses.sites) {
      const [x, y] = s.label ? at(s.label[0], s.label[1]) : at(s.x, s.z); // Downtown's name off Old Flats' own
      c.font = `bold ${Math.round(10 * sc + 6)}px system-ui, sans-serif`; c.fillStyle = '#000a'; c.fillText(s.name, x + 1, y + 1); c.fillStyle = '#bfe3ff'; c.fillText(s.name, x, y);
      // how much is left to search there
      let left = 0, all = 0; for (const b of s.blds || []) for (const L of b.loot) { all++; if (L.stock) left++; }
      if (all) { const t = left ? `${left} of ${all} to search` : 'Searched'; c.font = `${Math.round(8 * sc + 6)}px system-ui, sans-serif`; c.fillStyle = '#000a'; c.fillText(t, x + 1, y + 12 * sc + 7); c.fillStyle = left ? '#ffd23a' : '#b0b0a8'; c.fillText(t, x, y + 12 * sc + 6); }
    }
    for (const zb of zombies) {
      if (!zb.alive || zb.sleep > 0) continue;
      const [x, y] = at(zb.pos.x, zb.pos.z);
      c.fillStyle = zb.T.color || '#ff2a2a'; c.strokeStyle = '#400'; c.lineWidth = 1;
      c.beginPath(); c.arc(x, y, Math.max(2.5, 2 * sc) * (zb.T.scale > 1.2 ? 1.6 : 1), 0, Math.PI * 2); c.fill(); c.stroke();
    }
    for (const m of marks) {
      const [x, y] = at(m.x, m.z);
      if (m.ring) ring(c, x, y, 12, m.color);
      if (m.ring && m.label) { c.font = `bold ${Math.round(9 * sc + 6)}px system-ui, sans-serif`; c.fillStyle = '#000a'; c.fillText(m.label, x + 1, y - 15); c.fillStyle = m.color; c.fillText(m.label, x, y - 16); }
      if (m.ring) continue;
      c.fillStyle = m.color; c.strokeStyle = '#000'; c.lineWidth = 2; c.fillRect(x - 6, y - 6, 12, 12); c.strokeRect(x - 6, y - 6, 12, 12);
      if (m.label) { c.font = `bold ${Math.round(9 * sc + 6)}px system-ui, sans-serif`; c.fillStyle = '#000a'; c.fillText(m.label, x + 1, y - 9); c.fillStyle = m.color; c.fillText(m.label, x, y - 10); }
    }
    const [px, py] = at(player.pos.x, player.pos.z);
    c.save(); c.translate(px, py); c.rotate(Math.PI - player.yaw); // turns the up-pointing arrow to the player's facing (sin yaw, cos yaw)
    c.fillStyle = '#fff'; c.strokeStyle = '#000'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(0, -10); c.lineTo(7, 7); c.lineTo(0, 3); c.lineTo(-7, 7); c.closePath(); c.fill(); c.stroke();
    c.restore();
  }
}

// a pulsing ring (where an Alpha howled, or round the Alpha itself)
function ring(c, x, y, r, color) {
  const k = (performance.now() % 900) / 900;
  c.strokeStyle = color; c.lineWidth = 2; c.globalAlpha = 1 - k * 0.7;
  c.beginPath(); c.arc(x, y, r * (0.7 + 0.6 * k), 0, Math.PI * 2); c.stroke(); c.globalAlpha = 1;
}

export function nearestZone(x, z) {
  let best = ZONES[0], bd = 1e18;
  for (const Z of ZONES) { const d = (Z.x - x) ** 2 + (Z.z - z) ** 2; if (d < bd) { bd = d; best = Z; } }
  return best.name;
}
