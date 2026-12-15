// Island Rush race: course meshes, racer models, effects, chase camera and race HUD.
// The rules live in racesim.js; this file draws them.
import * as THREE from 'three';
import { getCourse, getTrail, rotateCourse, trailStages, TRAIL_HALF, pointAt, terrainAt, nextBoundary, idxAt, ROAD, RAIL, WATER, STAIRS, GAP, LANE, WLV, HALF, TERRAIN_NAME } from './course.js';
const tx0 = new THREE.Vector3(), tx1 = new THREE.Vector3();
import { RaceSim, FORMS, FORM_FOR, FORM_KEY, FORM_NAME, PERFECT_ZONE, BIKE_LAT } from './racesim.js';
import { merge, part, clamp, lerp, rng, MAT } from './util.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// many strips with the same material become one mesh: far fewer draw calls on phones
function batchAdd(group) {
  const byMat = new Map();
  return {
    add(m) { const a = byMat.get(m.material) || []; a.push(m); byMat.set(m.material, a); return m; },
    flush() {
      for (const [mat, ms] of byMat) {
        const geos = ms.map((m) => { m.updateMatrixWorld(); const g = m.geometry.index ? m.geometry : m.geometry; const c = g.clone(); c.applyMatrix4(m.matrixWorld); for (const k of Object.keys(c.attributes)) if (!['position', 'normal', 'uv'].includes(k)) c.deleteAttribute(k); return c; });
        const merged = mergeGeometries(geos, false);
        if (!merged) { for (const m of ms) group.add(m); continue; }
        const mesh = new THREE.Mesh(merged, mat); mesh.receiveShadow = true; mesh.castShadow = ms.some((m) => m.castShadow);
        group.add(mesh);
      }
    },
  };
}

const $ = (id) => document.getElementById(id);
const V = () => new THREE.Vector3();
const TCOL = { [ROAD]: '#3fb64f', [RAIL]: '#ff8a1a', [WATER]: '#2e86de', [STAIRS]: '#d2452f', [GAP]: '#7b5ea7' };
const VEHMAT = () => new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.5, metalness: 0.08 });

// ---------------------------------------------------------------- canvas textures
export function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  if (repeat) t.repeat.set(repeat[0], repeat[1]);
  return t;
}
function speckle(g, w, h, base, cols, n, R) {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) { g.fillStyle = cols[Math.floor(R() * cols.length)]; const s = 1 + R() * 3; g.fillRect(R() * w, R() * h, s, s); }
}
function chevronBoard() {
  const t = canvasTex(192, 108, (g, w, h) => {
    g.fillStyle = '#ffd23f'; g.fillRect(0, 0, w, h); g.strokeStyle = '#1b1b22'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
    g.fillStyle = '#1b1b22'; for (let k = 0; k < 3; k++) { const x = 40 + k * 46; g.beginPath(); g.moveTo(x, 22); g.lineTo(x + 26, 54); g.lineTo(x, 86); g.lineTo(x + 14, 86); g.lineTo(x + 40, 54); g.lineTo(x + 14, 22); g.closePath(); g.fill(); }
  });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}
function textBoard(text, col) {
  const t = canvasTex(320, 110, (g, w, h) => {
    g.fillStyle = col; g.fillRect(0, 0, w, h); g.strokeStyle = '#fff'; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12);
    g.fillStyle = '#fff'; g.font = 'bold 52px Trebuchet MS, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 2);
  });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}
const ROAD_TEX = () => canvasTex(256, 256, (g, w, h) => {
  const R = rng(3);
  speckle(g, w, h, '#c99a5c', ['#b5864b', '#d8ad72', '#a87a45', '#e0bd86'], 2600, R);
  // grass edges and lane grooves
  const gr = g.createLinearGradient(0, 0, w, 0);
  gr.addColorStop(0, 'rgba(92,150,60,0.95)'); gr.addColorStop(0.07, 'rgba(92,150,60,0)'); gr.addColorStop(0.93, 'rgba(92,150,60,0)'); gr.addColorStop(1, 'rgba(92,150,60,0.95)');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(120,84,44,0.28)';
  for (const u of [0.2, 0.3, 0.45, 0.55, 0.7, 0.8]) g.fillRect(u * w - 3, 0, 6, h);
  g.fillStyle = 'rgba(255,240,210,0.35)';
  for (const u of [0.335, 0.665]) for (let y = 0; y < h; y += 64) g.fillRect(u * w - 2, y, 4, 34);
});
const BALLAST_TEX = () => canvasTex(256, 256, (g, w, h) => {
  const R = rng(5);
  speckle(g, w, h, '#8d8478', ['#7a7268', '#a39a8c', '#6c645a', '#b3aa9b'], 4200, R);
  const gr = g.createLinearGradient(0, 0, w, 0);
  gr.addColorStop(0, 'rgba(92,150,60,0.9)'); gr.addColorStop(0.06, 'rgba(92,150,60,0)'); gr.addColorStop(0.94, 'rgba(92,150,60,0)'); gr.addColorStop(1, 'rgba(92,150,60,0.9)');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
});
const WATER_TEX = () => canvasTex(256, 256, (g, w, h) => {
  const R = rng(9);
  g.fillStyle = '#2b9fd0'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) {
    const x = R() * w, y = R() * h, l = 10 + R() * 30;
    g.strokeStyle = `rgba(255,255,255,${0.12 + R() * 0.22})`; g.lineWidth = 2 + R() * 2;
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 4, x + l, y); g.stroke();
  }
  const gr = g.createLinearGradient(0, 0, w, 0);
  gr.addColorStop(0, 'rgba(255,255,255,0.75)'); gr.addColorStop(0.06, 'rgba(255,255,255,0)'); gr.addColorStop(0.94, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(255,255,255,0.75)');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
});
function chevronTex(color) {
  return canvasTex(128, 128, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.fillStyle = color; g.globalAlpha = 0.85;
    for (let y = 0; y < h; y += 64) { g.beginPath(); g.moveTo(10, y + 46); g.lineTo(64, y + 10); g.lineTo(118, y + 46); g.lineTo(118, y + 62); g.lineTo(64, y + 26); g.lineTo(10, y + 62); g.closePath(); g.fill(); }
  });
}
// pictograms of the three forms, for gates and buttons
export function drawForm(g, form, x, y, s, col) {
  g.save(); g.translate(x, y); g.scale(s, s); g.lineWidth = 7; g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = col; g.fillStyle = col;
  if (form === 'cart') {
    g.beginPath(); g.moveTo(-40, -22); g.lineTo(40, -22); g.lineTo(30, 14); g.lineTo(-30, 14); g.closePath(); g.stroke();
    g.beginPath(); g.arc(-18, 24, 9, 0, 7); g.arc(18, 24, 9, 0, 7); g.fill();
    g.beginPath(); g.moveTo(-50, 36); g.lineTo(50, 36); g.stroke();
  } else if (form === 'buggy') {
    g.beginPath(); g.moveTo(-44, 8); g.lineTo(-40, -6); g.lineTo(-14, -8); g.lineTo(-4, -26); g.lineTo(18, -26); g.lineTo(26, -6); g.lineTo(44, 0); g.lineTo(44, 8); g.closePath(); g.stroke();
    g.beginPath(); g.arc(-26, 18, 13, 0, 7); g.arc(28, 18, 13, 0, 7); g.fill();
  } else if (form === 'runner') {
    g.beginPath(); g.arc(8, -30, 8, 0, 7); g.fill();
    g.beginPath(); g.moveTo(4, -20); g.lineTo(-4, 4); g.lineTo(-22, 26); g.moveTo(-4, 4); g.lineTo(14, 10); g.lineTo(10, 32); g.moveTo(2, -14); g.lineTo(-18, -4); g.moveTo(2, -14); g.lineTo(22, -8); g.stroke();
  } else if (form === 'glider') {
    g.beginPath(); g.moveTo(-52, -6); g.lineTo(0, -30); g.lineTo(52, -6); g.lineTo(0, -14); g.closePath(); g.stroke();
    g.beginPath(); g.moveTo(0, -14); g.lineTo(0, 10); g.moveTo(-14, 10); g.lineTo(14, 10); g.stroke();
    g.beginPath(); g.arc(0, 22, 8, 0, 7); g.fill();
  } else {
    g.beginPath(); g.moveTo(-46, -4); g.lineTo(40, -4); g.lineTo(50, -16); g.lineTo(34, 14); g.lineTo(-40, 14); g.closePath(); g.stroke();
    g.beginPath(); g.moveTo(-6, -4); g.lineTo(6, -24); g.lineTo(18, -4); g.stroke();
    g.beginPath(); g.moveTo(-52, 28); g.quadraticCurveTo(-36, 20, -20, 28); g.quadraticCurveTo(-4, 36, 12, 28); g.quadraticCurveTo(28, 20, 44, 28); g.stroke();
  }
  g.restore();
}
function gateMat(form, terrain) {
  const tex = canvasTex(512, 160, (g, w, h) => {
    g.fillStyle = TCOL[terrain]; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(0, h - 18, w, 18);
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(92, 80, 60, 0, 7); g.fill();
    drawForm(g, form, 92, 76, 0.95, TCOL[terrain]);
    g.fillStyle = '#ffffff'; g.font = '900 58px sans-serif'; g.textBaseline = 'middle';
    g.fillText(FORM_NAME[form].toUpperCase(), 172, 62);
    g.font = '800 34px sans-serif'; g.fillText(`PRESS ${FORM_KEY[form]}`, 174, 114);
  });
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  return new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide });
}

// ---------------------------------------------------------------- course meshes
function ribbon(c, d0, d1, w0, w1, yOff, step, vScale, mat, yFn) {
  const pos = [], uv = [], idx = [];
  const f = {};
  let n = 0;
  for (let d = d0; d <= d1 + 0.001; d += step) {
    pointAt(c, d, 0, f);
    const y = (yFn ? yFn(d, f) : f.y) + yOff;
    pos.push(f.x + f.rx * w0, y, f.z + f.rz * w0, f.x + f.rx * w1, y, f.z + f.rz * w1);
    uv.push(0, d / vScale, 1, d / vScale);
    if (n) { const a = (n - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    n++;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat); m.receiveShadow = true;
  return m;
}
function runs(c) {
  const out = [];
  let s = 0;
  for (let i = 1; i <= c.N; i++) {
    if (i === c.N || c.type[i] !== c.type[s]) { out.push({ t: c.type[s], d0: s * c.ds, d1: Math.min(i, c.N) * c.ds }); s = i; }
  }
  return out;
}

export function buildCourse(scene) {
  const c = getCourse();
  const group = new THREE.Group(); group.name = 'raceCourse';
  const B = batchAdd(group);
  const roadMat = new THREE.MeshLambertMaterial({ map: ROAD_TEX() });
  const ballMat = new THREE.MeshLambertMaterial({ map: BALLAST_TEX() });
  const waterTex = WATER_TEX();
  const waterMat = new THREE.MeshPhongMaterial({ map: waterTex, color: 0xffffff, specular: 0xcff2ff, shininess: 80, transparent: true, opacity: 0.92 });
  const railMat = new THREE.MeshStandardMaterial({ color: 0xc9ccd4, metalness: 0.7, roughness: 0.3 });
  const R = rng(11);
  const sleepers = [], posts = [], rocks = [], reeds = [], steps = [], hoops = [];
  const f = {};
  for (const r of runs(c)) {
    // overlap the strips a little so seams never show
    const d0 = r.d0 - 0.6, d1 = r.d1 + 0.6;
    if (r.t === STAIRS || r.t === GAP) { /* drawn below: steps and hoops */ }
    else if (r.t === ROAD) B.add(ribbon(c, d0, d1, -HALF[ROAD], HALF[ROAD], 0.06, 1, 10, roadMat));
    else if (r.t === RAIL) {
      B.add(ribbon(c, d0, d1, -HALF[RAIL], HALF[RAIL], 0.05, 1, 10, ballMat));
      for (const lane of [-1, 0, 1]) for (const side of [-0.62, 0.62]) {
        const pts = [];
        for (let d = r.d0; d <= r.d1; d += 2) { pointAt(c, d, lane * LANE + side, f); pts.push(new THREE.Vector3(f.x, f.y + 0.26, f.z)); }
        if (pts.length > 1) { const tg = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), pts.length * 2, 0.075, 5, false); const m = new THREE.Mesh(tg, railMat); m.castShadow = true; B.add(m); }
      }
      for (let d = r.d0; d < r.d1; d += 0.9) for (const lane of [-1, 0, 1]) { pointAt(c, d, lane * LANE, f); sleepers.push([f.x, f.y + 0.12, f.z, Math.atan2(f.tx, f.tz)]); }
      for (let d = r.d0 + 6; d < r.d1; d += 16) for (const s of [-1, 1]) { pointAt(c, d, s * (HALF[RAIL] + 0.4), f); posts.push([f.x, f.y, f.z, Math.atan2(f.tx, f.tz)]); }
    } else {
      const wm = ribbon(c, d0, d1, -HALF[WATER] - 1.7, HALF[WATER] + 1.7, 0, 1, 14, waterMat, () => WLV);
      wm.receiveShadow = false; B.add(wm);
      for (let d = r.d0 + 3; d < r.d1; d += 4.5) for (const s of [-1, 1]) if (R() < 0.7) { pointAt(c, d, s * (HALF[WATER] + 1.5 + R() * 2), f); reeds.push([f.x, WLV, f.z, R() * 6]); }
    }
    if (r.t === STAIRS) {
      for (let d = r.d0; d < r.d1; d += 0.9) { pointAt(c, d, 0, f); steps.push([f.x, f.y, f.z, Math.atan2(f.tx, f.tz)]); }
      for (const sd of [-1, 1]) for (let d = r.d0; d < r.d1; d += 3) { pointAt(c, d, sd * (HALF[STAIRS] + 0.3), f); posts.push([f.x, f.y, f.z, Math.atan2(f.tx, f.tz)]); }
    }
    if (r.t === GAP) for (let d = r.d0 + 6; d < r.d1 - 4; d += 9) { pointAt(c, d, 0, f); hoops.push([f.x, f.y + 1.6, f.z, Math.atan2(f.tx, f.tz)]); }
    if (r.t !== WATER && r.t !== STAIRS && r.t !== GAP) for (let d = r.d0 + 4; d < r.d1; d += 7) for (const s of [-1, 1]) if (R() < 0.55) { pointAt(c, d, s * (HALF[r.t] + 1.2 + R() * 3), f); rocks.push([f.x, f.y, f.z, R()]); }
  }
  // instanced details
  const inst = (geo, mat, list, place) => {
    const m = new THREE.InstancedMesh(geo, mat, list.length);
    const o = new THREE.Object3D();
    list.forEach((a, i) => { place(o, a); o.updateMatrix(); m.setMatrixAt(i, o.matrix); });
    m.castShadow = true; m.receiveShadow = true; group.add(m); return m;
  };
  if (steps.length) inst(merge([part(new THREE.BoxGeometry(2 * HALF[STAIRS], 2.4, 0.95), 0xb9b2a4, [0, -1.2, 0]), part(new THREE.BoxGeometry(2 * HALF[STAIRS], 0.12, 0.3), 0xd2452f, [0, -0.02, 0.32])]), MAT.v, steps, (o, a) => { o.position.set(a[0], a[1] + 0.2, a[2]); o.rotation.set(0, a[3], 0); o.scale.set(1, 1, 1); });
  if (hoops.length) inst(part(new THREE.TorusGeometry(2.6, 0.18, 6, 20), 0xffc21a), MAT.v, hoops, (o, a) => { o.position.set(a[0], a[1], a[2]); o.rotation.set(0, a[3], 0); o.scale.set(1, 1, 1); });
  inst(part(new THREE.BoxGeometry(2.1, 0.16, 0.42), 0x7a5232), MAT.v, sleepers, (o, a) => { o.position.set(a[0], a[1], a[2]); o.rotation.set(0, a[3], 0); });
  inst(merge([part(new THREE.CylinderGeometry(0.12, 0.14, 2.4, 6), 0x6b4a2e, [0, 1.2, 0]), part(new THREE.BoxGeometry(0.34, 0.4, 0.34), 0x3a3030, [0, 2.5, 0]), part(new THREE.BoxGeometry(0.22, 0.26, 0.22), 0xffd36b, [0, 2.5, 0])]), MAT.v, posts, (o, a) => { o.position.set(a[0], a[1], a[2]); o.rotation.set(0, a[3], 0); });
  inst(part(new THREE.DodecahedronGeometry(0.6, 0), 0x9b958a), MAT.v, rocks, (o, a) => { o.position.set(a[0], a[1] + 0.15, a[2]); o.rotation.set(a[3] * 3, a[3] * 5, 0); const s = 0.6 + a[3] * 1.1; o.scale.set(s, s * 0.7, s); });
  inst(merge([0, 1, 2, 3].map((k) => part(new THREE.ConeGeometry(0.07, 1.6, 4), k % 2 ? 0x6f9f3a : 0x88b84a, [Math.cos(k * 1.7) * 0.25, 0.8, Math.sin(k * 1.7) * 0.25], [Math.cos(k) * 0.2, 0, Math.sin(k) * 0.2]))), MAT.v, reeds, (o, a) => { o.position.set(a[0], a[1] - 0.2, a[2]); o.rotation.set(0, a[3], 0); });
  // transition zones and gates
  const chev = {}, gates = {};
  for (const b of c.boundaries) {
    const form = FORM_FOR[b.to];
    if (!chev[b.to]) { const t = chevronTex(TCOL[b.to]); t.repeat.set(3, 1); chev[b.to] = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }); }
    const ty = (d, ff) => (terrainAt(c, d) === WATER ? WLV + 0.04 : ff.y + 0.1);
    B.add(ribbon(c, b.d - PERFECT_ZONE, b.d, -HALF[b.from] + 0.6, HALF[b.from] - 0.6, 0.0, 1, 2.2, chev[b.to], ty));
    if (b.from === GAP) continue; // no arch hanging in mid-air: the chevrons are enough
    gates[form] = gates[form] || gateMat(form, b.to);
    const gd = b.d - PERFECT_ZONE - 1;
    pointAt(c, gd, 0, f);
    const gy = terrainAt(c, gd) === WATER ? WLV : f.y;
    const w = HALF[b.from] + 0.6;
    const yaw = Math.atan2(f.tx, f.tz);
    const g = new THREE.Group(); g.position.set(f.x, gy, f.z); g.rotation.y = yaw;
    g.add(new THREE.Mesh(merge([
      part(new THREE.CylinderGeometry(0.28, 0.32, 8.2, 8), 0xf4f1ea, [-w, 4.1, 0]), part(new THREE.CylinderGeometry(0.28, 0.32, 8.2, 8), 0xf4f1ea, [w, 4.1, 0]),
      part(new THREE.SphereGeometry(0.42, 10, 8), 0xffc21a, [-w, 8.3, 0]), part(new THREE.SphereGeometry(0.42, 10, 8), 0xffc21a, [w, 8.3, 0]),
      part(new THREE.BoxGeometry(2 * w + 0.6, 0.3, 0.5), 0x2b2b33, [0, 7.9, 0]),
    ]), MAT.v));
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 2.4), gates[form]);
    pl.position.set(0, 6.5, 0); pl.rotation.y = Math.PI; g.add(pl);
    group.add(g);
  }
  // start / finish arch and grid
  const chk = canvasTex(512, 128, (g, w, h) => {
    for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#ffffff' : '#1b1b22'; g.fillRect(i * 32, j * 32, 32, 32); }
    g.fillStyle = '#ffc21a'; g.fillRect(120, 22, 272, 84); g.fillStyle = '#1b1b22'; g.font = '900 62px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('FINISH', 256, 66);
  });
  chk.wrapS = chk.wrapT = THREE.ClampToEdgeWrapping;
  pointAt(c, 0, 0, f);
  const arch = new THREE.Group(); arch.position.set(f.x, f.y, f.z); arch.rotation.y = Math.atan2(f.tx, f.tz);
  const aw = HALF[ROAD] + 0.8;
  arch.add(new THREE.Mesh(merge([
    part(new THREE.BoxGeometry(0.7, 7.4, 0.7), 0xe63946, [-aw, 3.7, 0]), part(new THREE.BoxGeometry(0.7, 7.4, 0.7), 0xe63946, [aw, 3.7, 0]),
    part(new THREE.BoxGeometry(2 * aw + 0.7, 0.4, 0.8), 0x1b1b22, [0, 7.2, 0]),
  ]), MAT.v));
  const banner = new THREE.Mesh(new THREE.PlaneGeometry(2 * aw, 2.4), new THREE.MeshBasicMaterial({ map: chk, side: THREE.DoubleSide }));
  banner.position.set(0, 5.8, 0); banner.rotation.y = Math.PI; arch.add(banner);
  group.add(arch);
  const lineTex = canvasTex(256, 32, (g) => { for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#ffffff' : '#1b1b22'; g.fillRect(i * 16, j * 16, 16, 16); } });
  group.add(ribbon(c, -1.2, 1.2, -HALF[ROAD], HALF[ROAD], 0.09, 0.4, 2.4, new THREE.MeshLambertMaterial({ map: lineTex, polygonOffset: true, polygonOffsetFactor: -2 })));
  B.flush();
  scene.add(group);
  return { group, waterTex, update(t) { waterTex.offset.y = -t * 0.35; waterTex.offset.x = Math.sin(t * 0.6) * 0.01; } };
}

// ---------------------------------------------------------------- the trail road
const ASPHALT_TEX = () => canvasTex(256, 512, (g, w, h) => {
  const R = rng(21);
  speckle(g, w, h, '#4b4f57', ['#43474e', '#555a62', '#3d4148', '#5d626b'], 5200, R);
  g.fillStyle = '#f4f1ea'; g.fillRect(w * 0.035, 0, w * 0.03, h); g.fillRect(w * 0.935, 0, w * 0.03, h);
  g.fillStyle = '#ffc21a'; for (let y = 0; y < h; y += 128) { g.fillRect(w * 0.322, y, w * 0.018, 70); g.fillRect(w * 0.66, y, w * 0.018, 70); }
  g.fillStyle = 'rgba(0,0,0,0.18)'; for (const u of [0.17, 0.5, 0.83]) g.fillRect(u * w - 6, 0, 12, h);
});
const CURB_TEX = () => canvasTex(16, 64, (g, w, h) => { g.fillStyle = '#e63946'; g.fillRect(0, 0, w, h / 2); g.fillStyle = '#f6f2ea'; g.fillRect(0, h / 2, w, h / 2); });
// height of the road surface at a sideways offset (the road is banked in turns)
export function roadY(c, d, ox, f) { const i = idxAt(c, d); return f.y + ox * Math.sin(c.bank ? c.bank[i] : 0); }
function bankRibbon(c, d0, d1, w0, w1, yOff, step, vScale, mat) {
  const pos = [], uv = [], idx = [], f = {};
  let n = 0;
  for (let d = d0; d <= d1 + 0.001; d += step) {
    pointAt(c, d, 0, f);
    const ya = roadY(c, d, w0, f) + yOff, yb = roadY(c, d, w1, f) + yOff;
    pos.push(f.x + f.rx * w0, ya, f.z + f.rz * w0, f.x + f.rx * w1, yb, f.z + f.rz * w1);
    uv.push(0, d / vScale, 1, d / vScale);
    if (n) { const a = (n - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    n++;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat); m.receiveShadow = true;
  return m;
}
function archMesh(c, d, label, col, half) {
  const f = {};
  pointAt(c, d, 0, f);
  const tex = canvasTex(512, 128, (g, w, h) => {
    for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#ffffff' : '#1b1b22'; g.fillRect(i * 32, j * 32, 32, 32); }
    g.fillStyle = col; g.fillRect(96, 20, 320, 88); g.fillStyle = '#1b1b22'; g.font = '900 54px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(label, 256, 66);
  });
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  const arch = new THREE.Group(); arch.position.set(f.x, f.y, f.z); arch.rotation.y = Math.atan2(f.tx, f.tz);
  arch.add(new THREE.Mesh(merge([
    part(new THREE.BoxGeometry(0.7, 7.4, 0.7), 0xe63946, [-half, 3.7, 0]), part(new THREE.BoxGeometry(0.7, 7.4, 0.7), 0xe63946, [half, 3.7, 0]),
    part(new THREE.BoxGeometry(2 * half + 0.7, 0.4, 0.8), 0x1b1b22, [0, 7.2, 0]),
  ]), MAT.v));
  const banner = new THREE.Mesh(new THREE.PlaneGeometry(2 * half, 2.4), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide }));
  banner.position.set(0, 5.8, 0); banner.rotation.y = Math.PI; arch.add(banner);
  return arch;
}
export function buildRoad(scene, T, stages) {
  const group = new THREE.Group(); group.name = 'trailRoad';
  const B = batchAdd(group);
  const W = TRAIL_HALF;
  B.add(bankRibbon(T, 0, T.L, -W, W, 0.08, 1, 14, new THREE.MeshLambertMaterial({ map: ASPHALT_TEX() })));
  // curbs on the tighter turns, side walls and rails on bridges
  const curbMat = new THREE.MeshLambertMaterial({ map: CURB_TEX() });
  const sideMat = new THREE.MeshLambertMaterial({ color: 0x8c8f96 });
  const runsOf = (test) => { const out = []; let a = -1; for (let i = 0; i <= T.N; i++) { const on = i < T.N && test(i); if (on && a < 0) a = i; if (!on && a >= 0) { out.push([a * T.ds, i * T.ds]); a = -1; } } return out; };
  for (const [a, b] of runsOf((i) => Math.abs(T.k[i]) > 0.012 && !T.bridge[i])) for (const sd of [-1, 1]) B.add(bankRibbon(T, a, b, sd * W, sd * (W + 0.7), 0.1, 1, 2, curbMat));
  const posts = [], pillars = [], f = {};
  const railStd = new THREE.MeshStandardMaterial({ color: 0xd9dde3, metalness: 0.6, roughness: 0.35 });
  for (const [a, b] of runsOf((i) => T.bridge[i])) {
    for (const sd of [-1, 1]) B.add(bankRibbon(T, a, b, sd * W, sd * (W + 0.35), -0.9, 1, 4, sideMat));
    B.add(bankRibbon(T, a, b, -W - 0.35, W + 0.35, -0.9, 1, 4, sideMat));
    for (const sd of [-1, 1]) {
      const pts = [];
      for (let d = a; d <= b; d += 2) { pointAt(T, d, sd * (W + 0.2), f); pts.push(new THREE.Vector3(f.x, roadY(T, d, sd * (W + 0.2), f) + 0.95, f.z)); posts.push([f.x, roadY(T, d, sd * (W + 0.2), f), f.z]); d += 0; }
      if (pts.length > 1) B.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), pts.length, 0.07, 5, false), railStd));
    }
    for (let d = a + 4; d < b; d += 11) {
      pointAt(T, d, 0, f); const i = idxAt(T, d); const gy = T.ground[i]; const top = T.y[i] - 0.9;
      // never stand a pillar on another stretch of road passing underneath
      let blocked = false;
      for (let j = 0; j < T.N && !blocked; j += 2) { const gap = Math.min(Math.abs(i - j), T.N - Math.abs(i - j)); if (gap > 40 && Math.hypot(T.x[j] - f.x, T.z[j] - f.z) < TRAIL_HALF + 2.5) blocked = true; }
      if (!blocked && top - gy > 1) pillars.push([f.x, Math.min(gy, -2), f.z, top - Math.min(gy, -2), Math.atan2(f.tx, f.tz)]);
    }
  }
  const o = new THREE.Object3D();
  const inst = (geo, mat, list, place) => { const m = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length)); m.count = list.length; list.forEach((a, k) => { place(o, a); o.updateMatrix(); m.setMatrixAt(k, o.matrix); }); m.castShadow = true; m.receiveShadow = true; group.add(m); return m; };
  inst(part(new THREE.BoxGeometry(0.12, 1.0, 0.12), 0x8c8f96, [0, 0.5, 0]), MAT.v, posts.filter((_, k) => k % 2 === 0), (ob, a) => { ob.position.set(a[0], a[1], a[2]); ob.rotation.set(0, 0, 0); ob.scale.set(1, 1, 1); });
  inst(merge([part(new THREE.BoxGeometry(1.4, 1, 1.4), 0xb8b2a6, [0, 0.5, 0])]), MAT.v, pillars, (ob, a) => { ob.position.set(a[0], a[1], a[2]); ob.rotation.set(0, a[4], 0); ob.scale.set(1, a[3], 1); });
  // checkpoint arches at each stage start
  stages.forEach((st, q) => group.add(archMesh(T, st.start, q === 0 ? 'START' : `STAGE ${q + 1}`, '#ffc21a', W + 0.8)));
  B.flush();
  scene.add(group);
  return { group, update() {} };
}

// ---------------------------------------------------------------- racer models
const FUR = { tiger: 0xf28c28, fox: 0xe4572e, rhino: 0x8c99a8, monkey: 0x8b5a3c, panda: 0xf6f4ee, penguin: 0x2b2f3a, lion: 0xe0a64a };
export function driverGeo(animal, shirt) {
  const fur = FUR[animal], light = animal === 'monkey' ? 0xe9b98f : animal === 'rhino' ? 0xa9b5c2 : 0xfff4e6, ink = 0x1b2430;
  const L = [
    part(new THREE.CapsuleGeometry(0.3, 0.32, 4, 10), shirt, [0, 0.48, 0]),
    part(new THREE.CapsuleGeometry(0.09, 0.42, 3, 6), shirt, [-0.3, 0.55, 0.25], [1.1, 0, 0.25]),
    part(new THREE.CapsuleGeometry(0.09, 0.42, 3, 6), shirt, [0.3, 0.55, 0.25], [1.1, 0, -0.25]),
    part(new THREE.SphereGeometry(0.1, 8, 6), fur, [-0.24, 0.48, 0.5]), part(new THREE.SphereGeometry(0.1, 8, 6), fur, [0.24, 0.48, 0.5]),
    part(new THREE.SphereGeometry(0.42, 14, 10), fur, [0, 1.12, 0.02], [0, 0, 0], [1, 0.95, 0.96]),
    part(new THREE.SphereGeometry(0.1, 8, 6), 0xffffff, [-0.15, 1.2, 0.35]), part(new THREE.SphereGeometry(0.1, 8, 6), 0xffffff, [0.15, 1.2, 0.35]),
    part(new THREE.SphereGeometry(0.055, 6, 5), ink, [-0.14, 1.2, 0.43]), part(new THREE.SphereGeometry(0.055, 6, 5), ink, [0.14, 1.2, 0.43]),
    part(new THREE.BoxGeometry(0.18, 0.04, 0.04), ink, [-0.15, 1.33, 0.39], [0, 0, -0.35]), part(new THREE.BoxGeometry(0.18, 0.04, 0.04), ink, [0.15, 1.33, 0.39], [0, 0, 0.35]),
  ];
  if (animal === 'tiger') {
    L.push(part(new THREE.SphereGeometry(0.22, 10, 8), light, [0, 1.0, 0.3], [0, 0, 0], [1.1, 0.75, 0.8]));
    L.push(part(new THREE.SphereGeometry(0.06, 6, 5), 0xe0475b, [0, 1.06, 0.48]));
    L.push(part(new THREE.SphereGeometry(0.14, 8, 6), fur, [-0.3, 1.45, 0]), part(new THREE.SphereGeometry(0.14, 8, 6), fur, [0.3, 1.45, 0]));
    for (const x of [-0.08, 0, 0.08]) L.push(part(new THREE.BoxGeometry(0.035, 0.16, 0.04), ink, [x, 1.46, 0.29], [0.5, 0, 0]));
    for (const s of [-1, 1]) L.push(part(new THREE.BoxGeometry(0.16, 0.035, 0.04), ink, [s * 0.38, 1.12, 0.12], [0, s * 0.9, 0]));
  } else if (animal === 'fox') {
    L.push(part(new THREE.ConeGeometry(0.17, 0.42, 8), light, [0, 1.06, 0.38], [Math.PI / 2, 0, 0]));
    L.push(part(new THREE.SphereGeometry(0.06, 6, 5), ink, [0, 1.06, 0.6]));
    L.push(part(new THREE.ConeGeometry(0.14, 0.38, 6), fur, [-0.24, 1.52, 0], [0, 0, 0.3]), part(new THREE.ConeGeometry(0.14, 0.38, 6), fur, [0.24, 1.52, 0], [0, 0, -0.3]));
  } else if (animal === 'rhino') {
    L.push(part(new THREE.SphereGeometry(0.26, 10, 8), light, [0, 1.0, 0.3], [0, 0, 0], [1.1, 0.8, 0.9]));
    L.push(part(new THREE.ConeGeometry(0.1, 0.42, 8), 0xf3e6c8, [0, 1.26, 0.48], [0.5, 0, 0]));
    L.push(part(new THREE.SphereGeometry(0.1, 8, 6), fur, [-0.32, 1.42, -0.02], [0, 0, 0], [0.7, 1.4, 0.7]), part(new THREE.SphereGeometry(0.1, 8, 6), fur, [0.32, 1.42, -0.02], [0, 0, 0], [0.7, 1.4, 0.7]));
  } else if (animal === 'panda') {
    L.push(part(new THREE.SphereGeometry(0.2, 10, 8), 0xffffff, [0, 1.0, 0.3], [0, 0, 0], [1.1, 0.8, 0.8]));
    L.push(part(new THREE.SphereGeometry(0.07, 6, 5), ink, [0, 1.06, 0.48]));
    for (const sd of [-1, 1]) {
      L.push(part(new THREE.SphereGeometry(0.15, 8, 6), ink, [sd * 0.3, 1.45, 0]));
      L.push(part(new THREE.SphereGeometry(0.12, 8, 6), ink, [sd * 0.15, 1.19, 0.32], [0, 0, sd * 0.5], [1, 1.3, 0.6]));
    }
  } else if (animal === 'penguin') {
    L.push(part(new THREE.SphereGeometry(0.33, 12, 8), 0xffffff, [0, 1.08, 0.14], [0, 0, 0], [1, 0.95, 0.85]));
    L.push(part(new THREE.ConeGeometry(0.09, 0.26, 8), 0xff9a1a, [0, 1.04, 0.5], [Math.PI / 2, 0, 0]));
  } else if (animal === 'lion') {
    for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2; L.push(part(new THREE.SphereGeometry(0.17, 7, 5), 0x9a5a22, [Math.cos(a) * 0.42, 1.12 + Math.sin(a) * 0.42, -0.08])); }
    L.push(part(new THREE.SphereGeometry(0.22, 10, 8), 0xfff0d6, [0, 1.0, 0.3], [0, 0, 0], [1.1, 0.75, 0.8]));
    L.push(part(new THREE.SphereGeometry(0.06, 6, 5), 0x7a3a2a, [0, 1.06, 0.48]));
  } else {
    L.push(part(new THREE.SphereGeometry(0.33, 12, 8), light, [0, 1.06, 0.18], [0, 0, 0], [1, 0.9, 0.85]));
    L.push(part(new THREE.SphereGeometry(0.16, 8, 6), fur, [-0.45, 1.12, 0]), part(new THREE.SphereGeometry(0.16, 8, 6), fur, [0.45, 1.12, 0]));
    L.push(part(new THREE.SphereGeometry(0.08, 6, 5), light, [-0.47, 1.12, 0.06]), part(new THREE.SphereGeometry(0.08, 6, 5), light, [0.47, 1.12, 0.06]));
    L.push(part(new THREE.TorusGeometry(0.1, 0.025, 4, 10, Math.PI), ink, [0, 0.97, 0.43], [0, 0, Math.PI]));
  }
  return merge(L);
}
function wheel(r, w, rim) {
  return merge([part(new THREE.CylinderGeometry(r, r, w, 14), 0x26262c, [0, 0, 0], [0, 0, Math.PI / 2]), part(new THREE.CylinderGeometry(r * 0.55, r * 0.55, w + 0.02, 10), rim, [0, 0, 0], [0, 0, Math.PI / 2]), part(new THREE.BoxGeometry(w + 0.04, r * 1.3, 0.08), 0x1b1b20)]);
}
function buggyGeo(col) {
  const prof = new THREE.Shape();
  prof.moveTo(-1.15, 0.38); prof.lineTo(-1.2, 0.86); prof.lineTo(-0.55, 0.9); prof.lineTo(-0.3, 0.7); prof.lineTo(0.35, 0.72); prof.lineTo(1.05, 0.62); prof.lineTo(1.3, 0.42); prof.lineTo(1.2, 0.3); prof.lineTo(-1.1, 0.3); prof.closePath();
  const body = new THREE.ExtrudeGeometry(prof, { depth: 1.36, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.06, bevelSegments: 1 });
  body.rotateY(-Math.PI / 2); body.translate(-0.68, 0, 0);
  const cage = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V().set(-0.62, 0.86, -0.62), V().set(-0.55, 1.75, -0.66), V().set(0.55, 1.75, -0.66), V().set(0.62, 0.86, -0.62)]), 16, 0.06, 6, false);
  return merge([
    part(body, col),
    part(new THREE.BoxGeometry(1.5, 0.12, 2.2), 0x2b2b33, [0, 0.26, 0]),
    part(cage, 0x2b2b33),
    part(new THREE.BoxGeometry(1.6, 0.08, 0.4), 0x2b2b33, [0, 1.06, -1.18]), part(new THREE.BoxGeometry(0.08, 0.3, 0.1), 0x2b2b33, [-0.55, 0.92, -1.15]), part(new THREE.BoxGeometry(0.08, 0.3, 0.1), 0x2b2b33, [0.55, 0.92, -1.15]),
    part(new THREE.SphereGeometry(0.11, 8, 6), 0xfff3b0, [-0.45, 0.62, 1.22]), part(new THREE.SphereGeometry(0.11, 8, 6), 0xfff3b0, [0.45, 0.62, 1.22]),
    part(new THREE.BoxGeometry(1.2, 0.05, 0.6), 0xffffff, [0, 0.74, 0.7], [0.12, 0, 0]),
    part(new THREE.TorusGeometry(0.2, 0.035, 5, 12), 0x1b1b20, [0, 1.02, 0.18], [-1.0, 0, 0]),
  ]);
}
function cartGeo(col) {
  const sh = new THREE.Shape();
  sh.moveTo(-0.62, 0); sh.lineTo(0.62, 0); sh.lineTo(0.84, 0.8); sh.lineTo(-0.84, 0.8); sh.closePath();
  const bucket = new THREE.ExtrudeGeometry(sh, { depth: 2.0, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 1 });
  bucket.translate(0, 0.32, -1.0);
  return merge([
    part(bucket, col),
    part(new THREE.BoxGeometry(1.58, 0.06, 1.92), 0x3a2f28, [0, 1.1, 0]),
    part(new THREE.BoxGeometry(1.8, 0.12, 0.12), 0x5a4a3c, [0, 1.12, 1.02]), part(new THREE.BoxGeometry(1.8, 0.12, 0.12), 0x5a4a3c, [0, 1.12, -1.02]),
    part(new THREE.BoxGeometry(0.12, 0.12, 2.1), 0x5a4a3c, [0.86, 1.12, 0]), part(new THREE.BoxGeometry(0.12, 0.12, 2.1), 0x5a4a3c, [-0.86, 1.12, 0]),
    part(new THREE.BoxGeometry(1.5, 0.1, 0.06), 0xc9a227, [0, 0.7, 1.06]), part(new THREE.BoxGeometry(1.5, 0.1, 0.06), 0xc9a227, [0, 0.7, -1.06]),
    part(new THREE.BoxGeometry(1.3, 0.14, 2.1), 0x2b2b33, [0, 0.28, 0]),
    part(new THREE.BoxGeometry(0.22, 0.26, 0.2), 0x2b2b33, [0, 0.9, 1.14]), part(new THREE.BoxGeometry(0.15, 0.18, 0.06), 0xffd36b, [0, 0.9, 1.24]),
  ]);
}
function boatGeo(col) {
  const top = new THREE.Shape();
  top.moveTo(-0.78, -1.3); top.lineTo(0.78, -1.3); top.quadraticCurveTo(0.95, 0.3, 0, 1.75); top.quadraticCurveTo(-0.95, 0.3, -0.78, -1.3);
  const hull = new THREE.ExtrudeGeometry(top, { depth: 0.55, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.08, bevelSegments: 2 });
  hull.rotateX(-Math.PI / 2); hull.translate(0, 0.05, 0);
  const deck = new THREE.ExtrudeGeometry(top, { depth: 0.06, bevelEnabled: false });
  deck.rotateX(-Math.PI / 2); deck.scale(0.86, 1, 0.86); deck.translate(0, 0.68, 0);
  return merge([
    part(hull, col),
    part(deck, 0xf6f2e8),
    part(new THREE.BoxGeometry(1.75, 0.12, 0.1), 0xffffff, [0, 0.36, -1.32]),
    part(new THREE.BoxGeometry(0.42, 0.62, 0.36), 0x2b2b33, [0, 0.75, -1.45]), part(new THREE.BoxGeometry(0.16, 0.5, 0.16), 0x2b2b33, [0, 0.28, -1.5]),
    part(new THREE.BoxGeometry(0.28, 0.08, 0.3), col, [0, 1.08, -1.45]),
    part(new THREE.TorusGeometry(0.18, 0.035, 5, 12), 0x1b1b20, [0, 1.0, 0.28], [-1.0, 0, 0]),
  ]);
}
function bikeGeo(col, type = 'sport') {
  if (type === 'scooter') return merge([
    part(new THREE.BoxGeometry(0.5, 0.12, 1.3), col, [0, 0.42, -0.1]),
    part(new THREE.BoxGeometry(0.5, 0.5, 0.5), col, [0, 0.62, -0.55]),
    part(new THREE.BoxGeometry(0.4, 0.1, 0.55), 0x1b1b20, [0, 0.9, -0.55]),
    part(new THREE.BoxGeometry(0.46, 0.75, 0.14), col, [0, 0.74, 0.62], [-0.25, 0, 0]),
    part(new THREE.CylinderGeometry(0.03, 0.03, 0.7, 6), 0x2b2b33, [0, 1.12, 0.6], [0, 0, Math.PI / 2]),
    part(new THREE.SphereGeometry(0.12, 8, 6), 0xfff3b0, [0, 0.98, 0.72]),
    part(new THREE.SphereGeometry(0.2, 8, 6), 0xffffff, [0, 0.56, 0.78], [0, 0, 0], [1, 0.6, 0.6]),
  ]);
  if (type === 'chopper') return merge([
    part(new THREE.SphereGeometry(0.3, 10, 8), col, [0, 0.82, 0.2], [0, 0, 0], [0.8, 0.6, 1.4]),
    part(new THREE.BoxGeometry(0.4, 0.1, 0.7), 0x1b1b20, [0, 0.72, -0.45]),
    part(new THREE.BoxGeometry(0.06, 0.5, 0.06), 0x9aa0a8, [0, 0.98, -0.82]),
    part(new THREE.CylinderGeometry(0.035, 0.035, 1.4, 6), 0xc8ccd4, [0, 0.7, 1.08], [0.85, 0, 0]),
    part(new THREE.CylinderGeometry(0.03, 0.03, 1.0, 6), 0xc8ccd4, [0, 1.25, 0.6], [0, 0, Math.PI / 2]),
    part(new THREE.CylinderGeometry(0.07, 0.09, 0.9, 8), 0xd9d9d9, [0.22, 0.42, -0.5], [1.5, 0, 0]),
    part(new THREE.SphereGeometry(0.13, 8, 6), 0xfff3b0, [0, 0.95, 1.12]),
  ]);
  if (type === 'dirt') return merge([
    part(new THREE.BoxGeometry(0.32, 0.3, 0.9), col, [0, 0.95, 0.15]),
    part(new THREE.BoxGeometry(0.3, 0.1, 0.8), 0x1b1b20, [0, 1.08, -0.4]),
    part(new THREE.BoxGeometry(0.36, 0.08, 0.6), col, [0, 1.15, 1.0], [-0.4, 0, 0]),
    part(new THREE.BoxGeometry(0.3, 0.08, 0.5), col, [0, 1.02, -1.0], [0.3, 0, 0]),
    part(new THREE.CylinderGeometry(0.035, 0.035, 1.0, 6), 0xffb21a, [0, 0.72, 0.9], [0.35, 0, 0]),
    part(new THREE.CylinderGeometry(0.03, 0.03, 0.85, 6), 0x2b2b33, [0, 1.25, 0.72], [0, 0, Math.PI / 2]),
    part(new THREE.BoxGeometry(0.3, 0.32, 0.45), 0x2b2b33, [0, 0.6, 0]),
    part(new THREE.CylinderGeometry(0.06, 0.08, 0.7, 8), 0x9aa0a8, [0.22, 0.75, -0.6], [1.3, 0, 0]),
  ]);
  return bikeGeoSport(col);
}
function bikeGeoSport(col) {
  const tank = new THREE.Shape();
  tank.moveTo(-0.55, 0.62); tank.lineTo(-0.2, 0.9); tank.lineTo(0.45, 0.88); tank.lineTo(0.72, 0.7); tank.lineTo(0.55, 0.5); tank.lineTo(-0.4, 0.46); tank.closePath();
  const body = new THREE.ExtrudeGeometry(tank, { depth: 0.42, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 1 });
  body.rotateY(-Math.PI / 2); body.translate(-0.21, 0, 0);
  return merge([
    part(body, col),
    part(new THREE.BoxGeometry(0.34, 0.12, 0.7), 0x1b1b20, [0, 0.86, -0.5]),
    part(new THREE.BoxGeometry(0.3, 0.32, 0.5), 0x2b2b33, [0, 0.42, -0.05]),
    part(new THREE.CylinderGeometry(0.035, 0.035, 0.85, 6), 0x9aa0a8, [0, 0.62, 0.86], [0.45, 0, 0]),
    part(new THREE.CylinderGeometry(0.03, 0.03, 0.8, 6), 0x2b2b33, [0, 1.02, 0.66], [0, 0, Math.PI / 2]),
    part(new THREE.CylinderGeometry(0.03, 0.03, 0.75, 6), 0x9aa0a8, [0, 0.5, -0.8], [1.1, 0, 0]),
    part(new THREE.CylinderGeometry(0.07, 0.09, 0.7, 8), 0xb8bcc4, [0.2, 0.42, -0.6], [1.45, 0, 0]),
    part(new THREE.BoxGeometry(0.28, 0.08, 0.5), col, [0, 0.82, 0.98], [-0.35, 0, 0]),
    part(new THREE.SphereGeometry(0.1, 8, 6), 0xfff3b0, [0, 0.84, 1.06]),
    part(new THREE.BoxGeometry(0.3, 0.06, 0.4), col, [0, 0.88, -1.0], [0.2, 0, 0]),
  ]);
}
const glassMat = () => new THREE.MeshPhongMaterial({ color: 0xbfe8ff, transparent: true, opacity: 0.45, shininess: 100, side: THREE.DoubleSide });

class RacerView {
  constructor(r, scene, opts = {}) {
    this.r = r;
    this.root = new THREE.Group();
    const mat = VEHMAT();
    this.forms = {};
    const mk = (geo) => { const m = new THREE.Mesh(geo, mat); m.castShadow = !opts.cheap; m.receiveShadow = true; return m; };
    this.wheels = []; this.cartWheels = [];
    this.list = r.form === 'bike' ? ['bike'] : FORMS;
    if (r.form === 'bike') {
      const bt = r.bikeType || 'sport';
      const bk = new THREE.Group(); bk.add(mk(bikeGeo(r.color, bt)));
      const rad = bt === 'dirt' ? 0.44 : bt === 'scooter' ? 0.26 : 0.36;
      const wh = bt === 'dirt' ? wheel(rad, 0.2, 0xffb21a) : wheel(rad, 0.16, 0xd9d9d9);
      const zs = bt === 'chopper' ? [1.5, -0.85] : bt === 'scooter' ? [0.72, -0.72] : [0.95, -0.82];
      for (const z of zs) { const w = mk(wh); w.position.set(0, rad, z); bk.add(w); this.wheels.push(w); }
      this.wheelR = rad;
      this.forms.bike = bk;
      this.seatY = { bike: bt === 'dirt' ? 0.82 : bt === 'scooter' ? 0.5 : bt === 'chopper' ? 0.42 : 0.62 };
    } else this.buildForms(r, mk);
    for (const k of this.list) { this.root.add(this.forms[k]); this.forms[k].visible = k === r.form; }
    this.driver = mk(driverGeo(r.animal, r.color === 0x2e86de ? 0xffc21a : 0xffffff));
    this.driver.position.set(0, this.seatY[r.form], r.form === 'bike' ? -0.35 : -0.25);
    if (r.form === 'bike') this.driver.scale.setScalar(0.92);
    this.root.add(this.driver);
    this.addTag(r, opts);
    this.shown = r.form; this.swap = 1; this.from = r.form;
    this.yaw = 0; this.pitch = 0; this.roll = 0; this.bob = Math.random() * 6; this.lastYaw = null; this.turn = 0; this.airMax = 1;
    scene.add(this.root);
  }
  buildForms(r, mk) {
    // buggy
    const bg = new THREE.Group(); bg.add(mk(buggyGeo(r.color)));
    const wg = wheel(0.42, 0.36, 0xd9d9d9), wr = wheel(0.5, 0.42, 0xd9d9d9);
    this.wheels = [];
    for (const [x, z, g] of [[-0.86, 0.82, wg], [0.86, 0.82, wg], [-0.88, -0.8, wr], [0.88, -0.8, wr]]) { const w = mk(g); w.position.set(x, g === wr ? 0.5 : 0.42, z); bg.add(w); this.wheels.push(w); }
    const ws = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.42), glassMat()); ws.position.set(0, 1.0, 0.62); ws.rotation.x = -0.5; bg.add(ws);
    this.forms.buggy = bg;
    // minecart
    const cg = new THREE.Group(); cg.add(mk(cartGeo(r.color)));
    const cw = wheel(0.27, 0.16, 0x9aa0a8);
    this.cartWheels = [];
    for (const [x, z] of [[-0.62, 0.7], [0.62, 0.7], [-0.62, -0.7], [0.62, -0.7]]) { const w = mk(cw); w.position.set(x, 0.27, z); cg.add(w); this.cartWheels.push(w); }
    this.forms.cart = cg;
    // speedboat
    const sg = new THREE.Group(); sg.add(mk(boatGeo(r.color)));
    const bws = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.5), glassMat()); bws.position.set(0, 0.98, 0.7); bws.rotation.x = -0.6; sg.add(bws);
    this.forms.boat = sg;
    // on foot: running legs and shoes
    const rg = new THREE.Group();
    this.legs = [];
    for (const sd of [-1, 1]) {
      const leg = new THREE.Group(); leg.position.set(sd * 0.16, 0.62, -0.25);
      leg.add(mk(merge([part(new THREE.CapsuleGeometry(0.1, 0.4, 3, 6), 0x2b2b33, [0, -0.28, 0]), part(new THREE.BoxGeometry(0.2, 0.12, 0.32), 0xffffff, [0, -0.58, 0.06])])));
      rg.add(leg); this.legs.push(leg);
    }
    this.forms.runner = rg;
    // hang glider: a bright wing over the rider
    const gl = new THREE.Group();
    const wing = new THREE.Shape(); wing.moveTo(0, 1.6); wing.lineTo(3.0, -0.7); wing.lineTo(0, -0.25); wing.lineTo(-3.0, -0.7); wing.closePath();
    const wingGeo = new THREE.ShapeGeometry(wing); wingGeo.rotateX(-Math.PI / 2 + 0.12);
    const wm = new THREE.Mesh(wingGeo, new THREE.MeshLambertMaterial({ color: r.color, side: THREE.DoubleSide })); wm.position.set(0, 2.25, 0); wm.castShadow = true; gl.add(wm);
    gl.add(mk(merge([part(new THREE.CylinderGeometry(0.03, 0.03, 1.4, 5), 0x2b2b33, [0, 1.55, 0.1]), part(new THREE.CylinderGeometry(0.03, 0.03, 1.3, 5), 0x2b2b33, [0, 0.95, 0.35], [0, 0, Math.PI / 2]), part(new THREE.BoxGeometry(6.0, 0.05, 0.08), 0xffffff, [0, 2.2, -0.55])])));
    this.forms.glider = gl;
    this.seatY = { buggy: 0.52, cart: 0.62, boat: 0.48, runner: 0.66, glider: 0.5 };
  }
  addTag(r, opts) {
    // name tag for opponents
    if (!r.player && !opts.noTag) {
      const tex = canvasTex(256, 64, (g, w, h) => {
        g.fillStyle = 'rgba(20,24,32,0.72)'; g.beginPath(); g.roundRect(4, 6, w - 8, h - 12, 24); g.fill();
        g.fillStyle = '#' + r.color.toString(16).padStart(6, '0'); g.beginPath(); g.arc(34, 32, 12, 0, 7); g.fill();
        g.fillStyle = '#fff'; g.font = '800 30px sans-serif'; g.textBaseline = 'middle'; g.fillText(r.name, 56, 33);
      });
      tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
      this.tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
      this.tag.scale.set(1.9, 0.48, 1); this.tag.position.set(0, 2.8, 0); this.tag.renderOrder = 5;
      this.root.add(this.tag);
    }
  }
  startSwap(from, to) { this.from = from; this.shown = to; this.swap = 0; for (const k of this.list) this.forms[k].visible = k === from || k === to; }
  dispose() { this.root.parent && this.root.parent.remove(this.root); this.root.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.map) o.material.map.dispose(); }); }
}


// ---------------------------------------------------------------- placing racer models on the course
const _f = {}, _f2 = {};
export function poseViews(views, c, dt, camera, puffs) {
  const f = _f, f2 = _f2;
  for (const v of views) {
    const r = v.r, terr = terrainAt(c, r.d), bike = r.form === 'bike';
    pointAt(c, r.d, r.x, f); pointAt(c, r.d + 2.2, r.x, f2);
    let y = bike ? roadY(c, r.d, r.x, f) + 0.06 : f.y;
    const onWater = terr === WATER;
    v.bob += dt * (2 + r.v * 0.25);
    if (onWater && !bike) {
      y = WLV + (r.form === 'boat' ? 0.05 + Math.sin(v.bob) * 0.06 : r.form === 'buggy' ? -0.45 : -0.6);
    } else if (r.form === 'boat') y += 0.1;
    if (r.form === 'cart' && terr !== RAIL) y += Math.abs(Math.sin(v.bob * 3)) * 0.12; // rattling off the rails
    if (terr === GAP && r.form !== 'glider') y = c.floor[idxAt(c, r.d)] + 0.05; // no wing: down in the ravine
    if (r.form === 'glider' && terr !== GAP) y += 0.0;
    if (r.form === 'runner') { y += Math.abs(Math.sin(v.bob * 2.2)) * 0.08; if (v.legs) { v.legs[0].rotation.x = Math.sin(v.bob * 2.2) * 0.9; v.legs[1].rotation.x = -Math.sin(v.bob * 2.2) * 0.9; } }
    y += Math.sin(Math.PI * r.hop) * (bike ? 0.12 : 0.7);
    // jumps off ramps: a proper arc
    if (r.air > 0) { if (r.air > v.airMax - 0.01 || v.airLast <= 0) v.airMax = Math.max(r.air, 0.3); const u = 1 - r.air / v.airMax; y += 4 * Math.min(2.6, v.airMax * 2.4) * u * (1 - u); }
    v.airLast = r.air;
    const y2 = !bike && terrainAt(c, r.d + 2.2) === WATER ? WLV : (bike ? roadY(c, r.d + 2.2, r.x, f2) : f2.y);
    const yawBase = Math.atan2(f.tx, f.tz);
    // how hard we are turning, for the bike lean
    if (v.lastYaw !== null) { let dy = yawBase - v.lastYaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); const w = dt > 0 ? dy / dt : 0; v.turn += (w - v.turn) * Math.min(1, dt * 6); }
    v.lastYaw = yawBase;
    const yaw = yawBase + (r.hitT > 0 ? Math.sin(r.hitT * 22) * 0.35 * r.hitT : 0) + (r.derailT > 0 && bike ? Math.sin(r.derailT * 9) * 0.5 * r.derailT : 0);
    let pitch = onWater && !bike ? (r.form === 'boat' ? -0.06 - Math.min(0.1, r.v * 0.004) : 0) : -Math.atan2(y2 - (bike ? roadY(c, r.d, r.x, f) : f.y), 2.2);
    if (bike && r.boosting && r.air <= 0) pitch -= 0.2 + Math.sin(v.bob * 2) * 0.03; // wheelie
    if (bike && r.air > 0) pitch -= 0.12;
    const lateral = (r.lane * LANE - r.x);
    let roll = clamp(lateral * 0.08, -0.25, 0.25) + (r.derailT > 0 ? Math.sin(r.derailT * 16) * 0.3 * r.derailT : 0) + (onWater && !bike ? Math.sin(v.bob * 0.7) * 0.04 : 0);
    if (bike) roll = clamp(-v.turn * r.v / 9.81, -0.7, 0.7) + clamp(lateral * 0.12, -0.3, 0.3) + (r.derailT > 0 ? 0.9 * Math.min(1, r.derailT) : 0);
    v.root.position.set(f.x, y, f.z);
    v.root.rotation.set(0, 0, 0);
    v.root.rotateY(yaw);
    if (r.stunt) { v.root.translateY(0.8); v.root.rotateY(r.stunt.dir * Math.PI * 2 * r.stunt.t); v.root.translateY(-0.8); }
    if (bike && r.boosting && r.air <= 0) v.root.translateZ(-0.6);
    v.root.rotateX(pitch);
    if (bike && r.boosting && r.air <= 0) v.root.translateZ(0.6);
    v.root.rotateZ(-roll);
    // transformation: old form shrinks away, new one pops in
    if (v.swap < 1) {
      v.swap = Math.min(1, v.swap + dt / 0.32);
      const k = v.swap;
      const out = Math.max(0, 1 - k * 2.6);
      const u = clamp((k - 0.3) / 0.7, 0, 1), c1 = 1.9, back = 1 + (c1 + 1) * (u - 1) ** 3 + c1 * (u - 1) ** 2; // ease-out-back
      if (v.from !== v.shown) v.forms[v.from].scale.setScalar(Math.max(0.001, out));
      v.forms[v.shown].scale.setScalar(Math.max(0.001, u <= 0 ? 0.001 : back));
      if (k >= 1) { for (const fm of v.list) { v.forms[fm].visible = fm === v.shown; v.forms[fm].scale.setScalar(1); } }
    }
    const seat = v.seatY[v.shown] + (v.swap < 1 ? Math.sin(v.swap * Math.PI) * 0.7 : 0) + (r.finished && r.place === 1 ? Math.abs(Math.sin(v.bob * 1.6)) * 0.25 : 0);
    v.driver.position.y += (seat - v.driver.position.y) * Math.min(1, dt * 14);
    v.driver.rotation.z = bike ? 0 : -roll * 0.6; v.driver.rotation.x = (r.boosting ? -0.2 : 0) + (r.braking ? 0.15 : 0) + (bike ? 0.25 : 0);
    if (v.tag) { const dc = camera.position.distanceTo(v.root.position); v.tag.visible = dc > 11 && dc < 90; }
    if (r.form === 'glider' && terr === GAP) v.root.rotateZ(Math.sin(v.bob * 0.6) * 0.08);
    for (const w of v.wheels) w.rotation.x += (r.v * dt) / (bike ? v.wheelR || 0.36 : 0.45);
    for (const w of v.cartWheels) w.rotation.x += (r.v * dt) / 0.27;
    if (!puffs) continue;
    // trails: wake, dust, sparks, boost flames
    v.fx = (v.fx || 0) - dt;
    if (v.fx <= 0 && r.v > 3) {
      v.fx = bike ? 0.06 : 0.035;
      const back = V().set(f.x - f.tx * 1.6, y + 0.2, f.z - f.tz * 1.6);
      if (bike) { if (r.boosting || r.derailT > 0) puffs.emit(back, V().set(-f.tx * 3, 0.8, -f.tz * 3), 1.2, r.derailT > 0 ? 0xc8c2b8 : 0x9aa0a8, 0.45, 0.45, 0); }
      else if (onWater) puffs.emit(back, V().set(-f.tx * 2, 1.5, -f.tz * 2), 2.5, 0xe8f8ff, 0.6, 0.55, -6);
      else if (terr === ROAD || r.form !== 'cart') puffs.emit(back, V().set(-f.tx, 0.8, -f.tz), 1.5, 0xd8b98a, 0.7, 0.6, -1);
      else if (r.braking || r.danger > 0.2) puffs.emit(back, V().set(-f.tx * 2, 2, -f.tz * 2), 3, 0xffc04a, 0.35, 0.25, -8);
      if (r.boosting) puffs.emit(back.add(V().set(0, 0.3, 0)), V().set(-f.tx * 6, 0.5, -f.tz * 6), 1, 0xff8a1a, 0.3, 0.45, 0);
    }
  }
}

// ---------------------------------------------------------------- bikes riding the trail in the background
export class AmbientBikes {
  constructor(scene, T) {
    const cols = [0xe63946, 0x2e86de, 0xffb21a, 0x3daa4e, 0x7b5ea7];
    const animals = ['fox', 'tiger', 'monkey', 'rhino', 'fox'];
    const roster = cols.map((color, i) => ({ name: 'b' + i, animal: animals[i], color, ai: { react: 0.4, lead: [0.3, 0.6], mistake: 0, laneSkill: 0.8, boost: 0.3, brake: 0.95, pace: 0.78 + (i % 3) * 0.05 } }));
    this.sim = new RaceSim({ course: T, length: 1e12, mode: 'bike', noItems: true, roster, seed: 5 });
    this.sim.racers.forEach((r, i) => { r.d = (i * T.L) / roster.length + 30; r.lane = i % 2 ? 1 : -1; r.x = r.lane * LANE; r.v = 12; });
    this.sim.started = true;
    this.views = this.sim.racers.map((r) => new RacerView(r, scene, { noTag: true, cheap: true }));
    this.c = T; this.acc = 0; this.visible = true;
  }
  // title screen: a slow cinematic camera riding along with one of the bikes, switching every few seconds
  chase(camera, t) {
    const n = this.views.length, k = Math.floor(t / 9) % Math.max(1, n), v = this.views[k];
    if (!v) return;
    const r = v.r, f = _f;
    const ph = (t % 9) / 9, side = Math.sin(ph * Math.PI * 2) * 5;
    pointAt(this.c, r.d - 9 + ph * 4, r.x + side, f);
    const p = v.root.position;
    camera.position.set(f.x, Math.max(f.y, p.y) + 2.5 + Math.sin(ph * Math.PI) * 1.0, f.z); // stays under the arch banners (4.6 m up)
    pointAt(this.c, r.d + 10, r.x * 0.5, f);
    camera.lookAt(f.x, p.y + 2.6, f.z);
  }
  update(dt, camera, show) {
    if (show !== this.visible) { this.visible = show; for (const v of this.views) v.root.visible = show; }
    if (!show) return;
    this.acc += Math.min(dt, 0.1);
    let n = 0;
    while (this.acc >= 1 / 60 && n < 8) { this.sim.step(1 / 60); this.acc -= 1 / 60; n++; }
    this.sim.takeEvents();
    poseViews(this.views, this.c, dt, camera, null);
  }
}

// ---------------------------------------------------------------- garage: your racer on a turntable by the road
export class GaragePreview {
  constructor(scene, T, d) { this.scene = scene; this.T = T; this.d = d; this.view = null; }
  show(cfg, camera) {
    this.hide();
    const r = { name: 'You', player: true, animal: cfg.animal, color: cfg.color, form: 'bike', bikeType: cfg.bike, d: this.d, x: 0, lane: 0, v: 0, hop: 0, air: 0, hitT: 0, derailT: 0, danger: 0, boosting: false, braking: false, finished: false, place: 2 };
    this.view = new RacerView(r, this.scene, { noTag: true });
    poseViews([this.view], this.T, 0.016, camera, null);
  }
  hide() { if (this.view) { this.view.dispose(); this.view = null; } }
  orbit(camera, t) {
    if (!this.view) return;
    const p = this.view.root.position, a = t * 0.45;
    camera.position.set(p.x + Math.sin(a) * 4.6, p.y + 1.9, p.z + Math.cos(a) * 4.6);
    camera.lookAt(p.x, p.y + 0.9, p.z);
    // the garage card covers the left of the screen: show the racer on the right
    const W = window.innerWidth, H = window.innerHeight;
    if (W > H) camera.setViewOffset(W, H, -W * 0.22, 0, W, H); else camera.clearViewOffset();
  }
}

// ---------------------------------------------------------------- rain around the camera
export class Rain {
  constructor(scene) {
    const n = 900, pos = new Float32Array(n * 6);
    this.n = n; this.p = pos;
    for (let i = 0; i < n; i++) { const x = (Math.random() - 0.5) * 60, y = Math.random() * 30, z = (Math.random() - 0.5) * 60; pos.set([x, y, z, x - 0.15, y - 1.1, z], i * 6); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.mesh = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xcfe6ff, transparent: true, opacity: 0.55 }));
    this.mesh.frustumCulled = false; this.mesh.visible = false;
    scene.add(this.mesh);
  }
  update(dt, cam, on) {
    this.mesh.visible = on;
    if (!on) return;
    this.mesh.position.set(cam.x, cam.y - 12, cam.z);
    const p = this.p;
    for (let i = 0; i < this.n; i++) { const o = i * 6; p[o + 1] -= 34 * dt; p[o + 4] -= 34 * dt; if (p[o + 1] < 0) { p[o + 1] += 30; p[o + 4] += 30; } }
    this.mesh.geometry.attributes.position.needsUpdate = true;
  }
}

// ---------------------------------------------------------------- particles
class Puffs {
  constructor(scene, n = 420) {
    this.n = n; this.i = 0;
    this.mesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.22, 0), new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true }), n);
    this.mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3);
    this.p = Array.from({ length: n }, () => ({ life: 0, max: 1, pos: V(), vel: V(), s: 1, g: 0 }));
    this.o = new THREE.Object3D(); this.col = new THREE.Color();
    this.mesh.frustumCulled = false;
    scene.add(this.mesh);
  }
  emit(pos, vel, spread, color, life, size, grav = -6) {
    const q = this.p[this.i]; this.i = (this.i + 1) % this.n;
    q.life = q.max = life; q.s = size; q.g = grav;
    q.pos.copy(pos);
    q.vel.set(vel.x + (Math.random() - 0.5) * spread, vel.y + Math.random() * spread * 0.6, vel.z + (Math.random() - 0.5) * spread);
    this.col.set(color); this.mesh.setColorAt((this.i + this.n - 1) % this.n, this.col);
  }
  update(dt) {
    for (let k = 0; k < this.n; k++) {
      const q = this.p[k];
      if (q.life > 0) {
        q.life -= dt; q.vel.y += q.g * dt; q.pos.addScaledVector(q.vel, dt);
        const s = q.s * Math.max(0, q.life / q.max) ** 0.6;
        this.o.position.copy(q.pos); this.o.scale.setScalar(Math.max(0.001, s)); this.o.rotation.set(q.life * 3, q.life * 2, 0);
      } else this.o.scale.setScalar(0.0001);
      this.o.updateMatrix(); this.mesh.setMatrixAt(k, this.o.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
}

// ---------------------------------------------------------------- the race
const ORD = ['1st', '2nd', '3rd', '4th'];
// each rival has a voice: a line at the start, one when they pass you, one when you pass them
const TAUNTS = {
  Rusty: ['Nobody beats me on this island!', 'Catch me if you can!', 'Lucky move...'],
  Boulder: ['Boulder rolls over everything.', 'Make way, little one!', 'Hmph. Not for long.'],
  Momo: ['Bananas for the winner!', 'Wheee! Bye bye!', 'Hey! No fair!'],
  'King Croc': ['This is MY island. Nobody beats the King!', 'Too slow for the King!', 'Impossible! Come back here!'],
};
export class Race {
  constructor({ scene, camera, sound, coinGeo, getSave, onEnd, kind = 'isle', track, s0 = 0 }) {
    this.scene = scene; this.camera = camera; this.sound = sound; this.coinGeo = coinGeo; this.getSave = getSave; this.onEnd = onEnd;
    this.kind = kind;
    if (kind === 'trail') {
      this.trail = getTrail(track);
      this.stages = trailStages(this.trail, s0);
      this.course = buildRoad(scene, this.trail, this.stages);
      this.c = this.trail;
    } else {
      this.course = buildCourse(scene);
      this.c = getCourse();
    }
    this.puffs = new Puffs(scene);
    this.views = []; this.sim = null; this.state = 'off';
    this.camPos = V(); this.camLook = V(); this.fov = 62;
    this.f = {}; this.f2 = {};
    this.acc = 0; this.t = 0;
    this.objects = new THREE.Group(); scene.add(this.objects);
  }
  get on() { return this.state !== 'off'; }

  start(seed = 7, ease = 1, stage = 0, opts = {}) {
    this.stop();
    const save = this.getSave();
    this.opts = opts;
    const player = opts.player;
    if (this.kind === 'trail') {
      const st = this.stages[stage];
      this.stage = stage;
      this.c = rotateCourse(this.trail, st.start);
      this.sim = new RaceSim({ seed, up: save.up, course: this.c, length: st.len, mode: 'bike', player, solo: opts.solo });
      this.curves = [];
      let last = -1e9;
      for (let d = 30; d < st.len - 20; d += 2) {
        const i = idxAt(this.c, d), k = Math.abs(this.c.k[i]);
        if (k < 1e-4) continue;
        const safe = Math.sqrt((BIKE_LAT + 9.81 * Math.tan(Math.abs(this.c.bank[i]))) / k);
        if (safe < 19 && d - last > 70) { this.curves.push({ d, safe }); last = d; }
      }
    } else this.sim = new RaceSim({ seed, up: save.up, player: player && { animal: player.animal, color: player.color }, solo: opts.solo, boss: opts.boss });
    // the ghost of your best run, and a recorder for this one
    this.rec = []; this.recT = 0;
    if (this.ghostView) { this.ghostView.dispose(); this.ghostView = null; }
    this.ghost = opts.ghost || null;
    if (this.ghost) {
      const gr = { name: 'Best', animal: this.sim.player.animal, color: 0xffffff, form: this.sim.player.form, bikeType: this.sim.player.bikeType, d: 0, x: 0, lane: 0, v: 0, hop: 0, air: 0, hitT: 0, derailT: 0, danger: 0, boosting: false, braking: false, finished: false, place: 2 };
      this.ghostView = new RacerView(gr, this.scene, { noTag: true, cheap: true });
      this.ghostView.root.traverse((o) => { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0.35; o.material.depthWrite = false; } });
    }
    for (const r of this.sim.racers) if (r.ai) r.ai = { ...r.ai, pace: r.ai.pace * ease };
    this.views = this.sim.racers.map((r) => new RacerView(r, this.scene));
    this.buildItems();
    this.state = 'intro'; this.t = 0; this.acc = 0; this.count = 3; this.finishShown = false; this.endT = 0;
    this.hintsDone = new Set(); this.wrongWarnT = 0;
    // first-race coach: slows time near each change until you pick the right form
    this.combo = 0; this.lastPlace = 0; this.burst = 0; this.tauntT = 0; this.aheadId = -1;
    $('rTaunt').classList.remove('show');
    this.tut = !!opts.tutorial; this.slow = 1; this.coachKey = ''; this.tutDone = new Set();
    $('rCoach').classList.remove('show');
    this.placeCameraBehind(true);
    this.updateHud(0, true);
    document.body.classList.add('race');
    document.body.classList.toggle('bikes', this.kind === 'trail');
    $('raceHud').classList.remove('hidden');
  }
  debugSkip(dd) {
    const sim = this.sim;
    for (const r of sim.racers) { r.d += dd; r.form = sim.formFor(terrainAt(this.c, r.d)); r.v = 12; const v = this.views[r.id]; v.shown = v.from = r.form; for (const k of v.list) v.forms[k].visible = k === r.form; }
    this.state = 'race'; sim.started = true; this.t = 0;
    this.placeCameraBehind(true);
  }
  stop() {
    if (this.ghostView) { this.ghostView.dispose(); this.ghostView = null; }
    for (const v of this.views) v.dispose();
    this.views = [];
    this.objects.clear();
    this.state = 'off';
    document.body.classList.remove('race', 'bikes');
    if ($('speedLines')) $('speedLines').style.opacity = '0';
    $('raceHud') && $('raceHud').classList.add('hidden');
    $('rCount') && $('rCount').classList.remove('show');
    if (this.sound && this.sound.engine) this.sound.engine(0, 'buggy', false);
  }
  buildItems() {
    const c = this.c, f = this.f;
    // obstacles
    const geo = {
      rock: merge([part(new THREE.DodecahedronGeometry(0.95, 0), 0x8f8a80, [0, 0.75, 0], [0.3, 0.5, 0], [1.1, 0.85, 1]), part(new THREE.DodecahedronGeometry(0.5, 0), 0xa39e93, [0.6, 0.4, 0.3])]),
      log: merge([part(new THREE.CylinderGeometry(0.38, 0.4, 2.7, 9), 0x7a5232, [0, 0.4, 0], [0, 0, Math.PI / 2]), part(new THREE.CylinderGeometry(0.3, 0.3, 2.72, 9), 0xc79a5c, [0, 0.4, 0], [0, 0, Math.PI / 2], [0.98, 1, 0.98])]),
      crate: merge([part(new THREE.BoxGeometry(1.4, 1.2, 1.2), 0xb07a3e, [0, 0.85, 0]), part(new THREE.BoxGeometry(1.46, 0.16, 1.26), 0x6b4423, [0, 0.4, 0]), part(new THREE.BoxGeometry(1.46, 0.16, 1.26), 0x6b4423, [0, 1.3, 0]), part(new THREE.BoxGeometry(0.16, 1.26, 1.26), 0x6b4423, [0.65, 0.85, 0]), part(new THREE.BoxGeometry(0.16, 1.26, 1.26), 0x6b4423, [-0.65, 0.85, 0])]),
      cone: merge([part(new THREE.ConeGeometry(0.35, 0.9, 10), 0xff7a1a, [0, 0.5, 0]), part(new THREE.CylinderGeometry(0.27, 0.3, 0.14, 10), 0xffffff, [0, 0.5, 0]), part(new THREE.BoxGeometry(0.8, 0.08, 0.8), 0x2b2b33, [0, 0.04, 0])]),
      mud: merge([part(new THREE.CylinderGeometry(1.4, 1.5, 0.08, 14), 0x5b3a20, [0, 0.04, 0], [0, 0, 0], [1, 1, 1.5]), part(new THREE.SphereGeometry(0.28, 6, 5), 0x6b4a2e, [0.5, 0.05, 0.4], [0, 0, 0], [1, 0.4, 1]), part(new THREE.SphereGeometry(0.22, 6, 5), 0x6b4a2e, [-0.6, 0.05, -0.3], [0, 0, 0], [1, 0.4, 1])]),
      barrel: merge([part(new THREE.CylinderGeometry(0.55, 0.55, 1.2, 12), 0xd2452f, [0, 0.35, 0]), part(new THREE.CylinderGeometry(0.57, 0.57, 0.1, 12), 0x3a3030, [0, 0.72, 0]), part(new THREE.CylinderGeometry(0.57, 0.57, 0.1, 12), 0x3a3030, [0, 0, 0]), part(new THREE.CylinderGeometry(0.3, 0.3, 0.04, 8), 0xffffff, [0, 0.96, 0])]),
    };
    this.obst = this.sim.obstacles.map((o) => {
      const m = new THREE.Mesh(geo[o.kind], MAT.v); m.castShadow = true;
      pointAt(c, o.d, o.lane * LANE, f);
      m.position.set(f.x, this.kind === 'trail' ? roadY(c, o.d, o.lane * LANE, f) + 0.06 : o.terrain === WATER ? WLV : f.y + 0.05, f.z);
      m.rotation.y = Math.atan2(f.tx, f.tz) + (o.kind === 'log' ? 0 : Math.random());
      m.userData.o = o; m.userData.base = m.position.y; m.userData.ph = Math.random() * 6;
      this.objects.add(m); return m;
    });
    // coins
    const cg = this.coinGeo();
    this.coinMesh = new THREE.InstancedMesh(cg, MAT.gold, this.sim.coins.length);
    this.coinMesh.castShadow = true;
    this.coinPos = this.sim.coins.map((k) => {
      pointAt(c, k.d, k.lane * LANE, f);
      const base = this.kind === 'trail' ? roadY(c, k.d, k.lane * LANE, f) : terrainAt(c, k.d) === WATER ? WLV : f.y;
      return [f.x, base + (k.air ? 3.4 : 1.05), f.z];
    });
    this.objects.add(this.coinMesh);
    if (this.kind === 'trail') this.buildTrailItems();
  }

  buildTrailItems() {
    const c = this.c, f = this.f, len = this.sim.length;
    // ramps across the road
    const rampGeo = merge([
      part(new THREE.BoxGeometry(2 * TRAIL_HALF - 0.6, 0.12, 5.2), 0xffc21a, [0, 0.62, 0], [-0.24, 0, 0]),
      part(new THREE.BoxGeometry(2 * TRAIL_HALF - 0.6, 1.25, 0.25), 0x2b2b33, [0, 0.62, 2.5]),
      ...[-3, -1, 1, 3].map((x) => part(new THREE.BoxGeometry(0.9, 0.13, 5.0), 0x1b1b22, [x, 0.64, 0], [-0.24, 0, 0])),
    ]);
    for (const rp of this.sim.ramps) {
      pointAt(c, rp.d - 2.6, 0, f);
      const m = new THREE.Mesh(rampGeo, MAT.v); m.castShadow = true;
      m.position.set(f.x, f.y, f.z); m.rotation.y = Math.atan2(f.tx, f.tz);
      this.objects.add(m);
    }
    // shortcut ramps: one lane, with a sign
    const scGeo = merge([
      part(new THREE.BoxGeometry(2.6, 0.12, 6.4), 0x3fb64f, [0, 0.95, 0], [-0.3, 0, 0]),
      part(new THREE.BoxGeometry(2.6, 1.9, 0.25), 0x1d5a2a, [0, 0.95, 3.1]),
      ...[-0.8, 0.8].map((x) => part(new THREE.BoxGeometry(0.5, 0.13, 6.2), 0xffffff, [x, 0.97, 0], [-0.3, 0, 0])),
    ]);
    const scSign = new THREE.MeshBasicMaterial({ map: textBoard('SHORTCUT', '#3fb64f'), side: THREE.DoubleSide });
    for (const sc of this.sim.shortcuts) {
      pointAt(c, sc.d - 3.2, sc.lane * LANE, f);
      const m = new THREE.Mesh(scGeo, MAT.v); m.castShadow = true;
      m.position.set(f.x, roadY(c, sc.d - 3.2, sc.lane * LANE, f), f.z); m.rotation.y = Math.atan2(f.tx, f.tz);
      this.objects.add(m);
      const sd = sc.lane;
      pointAt(c, sc.d - 30, sd * (TRAIL_HALF + 1.4), f);
      const g = new THREE.Group(); g.position.set(f.x, roadY(c, sc.d - 30, sd * (TRAIL_HALF + 1.4), f), f.z); g.rotation.y = Math.atan2(f.tx, f.tz) + Math.PI;
      g.add(new THREE.Mesh(part(new THREE.CylinderGeometry(0.1, 0.1, 3, 6), 0x8c8f96, [0, 1.5, 0]), MAT.v));
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.1), scSign); pl.position.y = 3.3; g.add(pl);
      this.objects.add(g);
    }
    // warning boards before sharp turns
    const board = new THREE.MeshBasicMaterial({ map: chevronBoard(), side: THREE.DoubleSide });
    for (const cv of this.curves) {
      const d = Math.max(10, cv.d - 45);
      for (const sd of [-1, 1]) {
        pointAt(c, d, sd * (TRAIL_HALF + 1.2), f);
        const g = new THREE.Group(); g.position.set(f.x, roadY(c, d, sd * (TRAIL_HALF + 1.2), f), f.z); g.rotation.y = Math.atan2(f.tx, f.tz) + Math.PI;
        g.add(new THREE.Mesh(part(new THREE.CylinderGeometry(0.08, 0.08, 2.2, 6), 0x8c8f96, [0, 1.1, 0]), MAT.v));
        const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.0), board); pl.position.y = 2.4; g.add(pl);
        this.objects.add(g);
      }
    }
    // finish arch at the end of this stage (unless it is the start arch of the next one, already standing)
    if (this.stage === this.stages.length - 1 || true) {
      const a = archMesh(c, len, 'FINISH', '#7ee08a', TRAIL_HALF + 1.4);
      this.objects.add(a);
    }
  }

  // ---------------------------------------------------------------- input
  pressForm(form) {
    if (!this.sim || this.state !== 'race' || this.kind === 'trail') return;
    const p = this.sim.player;
    if (p.form === form) return;
    this.sim.transform(p, form);
  }
  lane(dir) { if (this.sim && this.state === 'race') this.sim.changeLane(this.sim.player, dir); }

  // ---------------------------------------------------------------- frame
  update(dt, input) {
    if (!this.sim) return;
    this.t += dt;
    const sim = this.sim, p = sim.player;
    if (this.state === 'intro') {
      // a quick look down the grid, then the countdown
      const k = clamp(this.t / 0.6, 0, 1);
      if (this.t > 0.6) { this.state = 'count'; this.t = 0; this.count = 3; this.beep(3); }
      this.placeCameraBehind(false, 1 - k);
    } else if (this.state === 'count') {
      const n = 3 - Math.floor(this.t / 0.6);
      if (n !== this.count) { this.count = n; if (n > 0) this.beep(n); else { this.go(); } }
      this.placeCameraBehind(false, 0);
    }
    if (this.state === 'race' || this.state === 'done') {
      const want = this.state === 'race' && this.tut ? this.coach(p) : 1;
      this.slow += (want - this.slow) * Math.min(1, dt * 6);
      this.acc += dt * this.slow;
      let n = 0;
      while (this.acc >= 1 / 120 && n < (this.maxSteps || 16)) { sim.step(1 / 120, this.state === 'race' ? input : null); this.acc -= 1 / 120; n++; }
      this.handleEvents();
      if (this.state === 'race' && (p.finished || p.wrecked)) { this.state = 'done'; this.endT = 0; this.onPlayerDone(); }
      if (this.state === 'done') {
        this.endT += dt;
        // let the others finish; if they are far behind, time them from their pace
        if (this.endT > 6 && !this.finishShown) {
          for (const r of sim.racers) if (!r.finished && !r.wrecked) { r.finished = true; r.finishTime = sim.t + (sim.length - r.d) / Math.max(8, r.v); }
          sim.rank();
        }
        if (!this.finishShown && (sim.racers.every((r) => r.finished || r.wrecked) || this.endT > 6)) { this.finishShown = true; this.onEnd(this.result()); }
      }
      this.placeCamera(dt);
    }
    this.updateViews(dt);
    if (this.state === 'race' && !p.finished && !p.wrecked) { this.recT -= dt; if (this.recT <= 0) { this.recT = 0.1; this.rec.push([+sim.t.toFixed(2), +p.d.toFixed(1), +p.x.toFixed(2), FORMS.indexOf(p.form)]); } }
    if (this.ghostView && this.ghost) {
      const g = this.ghost, t = sim.t;
      let i = 0; while (i < g.length - 2 && g[i + 1][0] < t) i++;
      const a = g[i], b = g[Math.min(i + 1, g.length - 1)], u = b[0] > a[0] ? clamp((t - a[0]) / (b[0] - a[0]), 0, 1) : 0;
      const gr = this.ghostView.r;
      gr.d = lerp(a[1], b[1], u); gr.x = lerp(a[2], b[2], u); gr.v = (b[1] - a[1]) / Math.max(0.05, b[0] - a[0]);
      if (a[3] >= 0 && FORMS[a[3]] !== gr.form && this.ghostView.list.includes(FORMS[a[3]])) { this.ghostView.startSwap(gr.form, FORMS[a[3]]); gr.form = FORMS[a[3]]; }
      this.ghostView.root.visible = this.state !== 'intro' && t < g[g.length - 1][0] + 2;
      poseViews([this.ghostView], this.c, dt, this.camera, null);
    }
    this.updateItems(dt);
    this.puffs.update(dt);
    this.course.update(this.t + sim.t);
    this.updateHud(dt);
    if (this.sound && this.sound.engine) this.sound.engine(p.v, p.form, this.state === 'race', terrainAt(this.c, p.d));
  }
  // returns the time scale; shows a big card telling a new player what to do next
  coach(p) {
    const c = this.c, touch = document.body.classList.contains('touch');
    let key = '', head = '', sub = '', slow = 1, f = '';
    if (p.finished || p.wrecked) key = '';
    else if (this.kind === 'trail') {
      const cv = this.curves.find((q) => q.d > p.d - 4 && q.d - p.d < 45);
      const rp = this.sim.ramps && this.sim.ramps.find((q) => q.d > p.d && q.d - p.d < 40);
      if (cv && p.v > cv.safe + 1 && !p.braking) { key = `c${cv.d}`; head = 'Sharp turn!'; sub = touch ? 'Hold BRAKE' : 'Hold S to brake'; slow = 0.45; }
      else if (rp && p.v < rp.need && !p.boosting && p.boost > 0.15) { key = `r${rp.d}`; head = 'Ramp ahead!'; sub = touch ? 'Tap BOOST for big air' : 'Press Space to boost'; slow = 0.6; }
    } else {
      const nb = nextBoundary(c, p.d), dist = nb.d - p.d, need = FORM_FOR[nb.to], here = terrainAt(c, p.d), needNow = FORM_FOR[here];
      if (p.form !== needNow && !(p.form === need && dist <= PERFECT_ZONE)) { f = needNow; key = `h${here}`; head = `Wrong ride for the ${TERRAIN_NAME[here].toLowerCase()}!`; slow = 0.35; }
      else if (dist < 40 && p.form !== need) { f = need; key = `n${nb.d}`; head = `${TERRAIN_NAME[nb.to]} ahead!`; slow = dist < PERFECT_ZONE + 4 ? 0.3 : 1; }
      if (f) sub = touch ? `Tap ${FORM_NAME[f].toUpperCase()}` : `Press ${FORM_KEY[f]}: ${FORM_NAME[f].toUpperCase()}`;
    }
    const el = $('rCoach');
    if (key !== this.coachKey) {
      this.coachKey = key;
      if (key) { el.querySelector('b').textContent = head; el.querySelector('span').textContent = sub; el.dataset.f = f; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show'); }
      else el.classList.remove('show');
    }
    return slow;
  }
  taunt(r, k) {
    const L = TAUNTS[r.name];
    if (!L || this.tauntT > 0) return;
    this.tauntT = 5;
    const el = $('rTaunt');
    el.querySelector('b').textContent = r.name; el.querySelector('b').style.color = `#${r.color.toString(16).padStart(6, '0')}`;
    el.querySelector('span').textContent = L[k];
    el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
    clearTimeout(this.tauntTo); this.tauntTo = setTimeout(() => el.classList.remove('show'), 2600);
  }
  beep(n) { const el = $('rCount'); el.textContent = n; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show'); if (this.sound) this.sound.countdown(false); }
  go() {
    this.state = 'race'; this.sim.started = true;
    const el = $('rCount'); el.textContent = 'GO!'; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
    if (this.sound) this.sound.countdown(true);
    setTimeout(() => el.classList.remove('show'), 700);
    const rivals = this.sim.racers.filter((r) => r.ai);
    if (rivals.length && !this.tut) setTimeout(() => { if (this.state === 'race') this.taunt(rivals.find((r) => r.boss) || rivals[Math.floor(Math.random() * rivals.length)], 0); }, 3400);
    if (this.tut) {}
    else if (this.kind === 'trail') this.popup(document.body.classList.contains('touch') ? 'Boost on straights, brake before sharp turns!' : 'Space = boost, S = brake before sharp turns!', 'tip', 3.2);
    else this.popup(document.body.classList.contains('touch') ? 'Tap MINECART before the rails!' : 'Press 2 for MINECART before the rails!', 'tip', 3.2);
  }
  onPlayerDone() {
    const p = this.sim.player;
    if (p.wrecked) { this.popup('Wrecked! Out of hearts', 'bad', 3); if (this.sound) this.sound.bonk(); }
    else { this.popup(`${ORD[p.place - 1]} place!`, p.place === 1 ? 'gold' : 'good', 3); if (this.sound) (p.place <= 3 ? this.sound.fanfare() : this.sound.bell()); }
  }
  result() {
    const sim = this.sim, p = sim.player;
    return {
      place: p.wrecked ? 4 : p.place, wrecked: p.wrecked, time: p.finished ? p.finishTime : 0, coins: p.coins, perfects: p.perfects, hits: p.hits,
      kind: this.kind, stage: this.stage || 0, stunts: p.stunts, rec: p.finished && !p.wrecked ? this.rec.concat([[+p.finishTime.toFixed(2), +sim.length.toFixed(1), +p.x.toFixed(2), FORMS.indexOf(p.form)]]) : null, solo: !!(this.opts && this.opts.solo),
      order: sim.order.map((r) => ({ name: r.name, color: r.color, player: !!r.player, time: r.finished ? r.finishTime : 0, wrecked: r.wrecked })),
    };
  }

  handleEvents() {
    const p = this.sim.player;
    for (const e of this.sim.takeEvents()) {
      const v = this.views[e.r.id], mine = e.r === p;
      if (e.type === 'transform') {
        v.startSwap(v.shown, e.form);
        const at = v.root.position;
        for (let k = 0; k < (mine ? 26 : 14); k++) this.puffs.emit(at.clone().add(V().set(0, 1, 0)), V().set(0, 2.5, 0), 6, k % 3 ? 0xffffff : e.r.color, 0.55, 0.9);
        if (mine) {
          if (this.sound) this.sound.transform(e.grade === 'perfect');
          if (e.grade === 'perfect') { this.combo = (this.combo || 0) + 1; this.popup(this.combo > 1 ? `PERFECT x${this.combo}! +Boost` : 'PERFECT! +Boost', 'gold', 1.2); }
          else if (e.grade === 'wrong') { this.combo = 0; this.popup(`${FORM_NAME[e.form]}? Wrong for this ground!`, 'bad', 1.4); }
          // a pop of light, a little kick of the camera and a burst of speed lines
          const tf = $('tflash'); tf.className = e.grade === 'perfect' ? 'gold' : ''; void tf.offsetWidth; tf.classList.add('on');
          this.fov += e.grade === 'perfect' ? 9 : 3; this.shake = Math.max(this.shake || 0, e.grade === 'perfect' ? 0.5 : 0.25);
          if (e.grade === 'perfect') this.burst = 0.7;
          $('rForms').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.f === e.form));
        }
      } else if (e.type === 'coin' && mine) {
        if (this.sound) this.sound.coin(1);
        const cb = $('rCoinBox'); cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump');
      } else if (e.type === 'hit') {
        const at = v.root.position;
        for (let k = 0; k < 18; k++) this.puffs.emit(at.clone().add(V().set(0, 0.8, 0)), V().set(0, 3, 0), 7, e.kind === 'barrel' ? 0xd2452f : 0x9b8f80, 0.7, 0.7);
        if (mine) {
          if (this.sound) this.sound.bonk();
          this.shake = 1;
          const fl = $('flash'); fl.classList.add('on'); setTimeout(() => fl.classList.remove('on'), 60);
          this.popup(e.kind === 'derail' ? 'Too fast on the curve! Derailed!' : e.kind === 'slide' ? 'Too fast! You slid out on the turn!' : 'Ouch! Steer around obstacles!', 'bad', 1.4);
          this.renderHearts(true);
        }
      } else if (e.type === 'shield' && mine) { this.popup('Shield saved you!', 'good', 1.2); if (this.sound) this.sound.gem(); this.renderHearts(true); }
      else if (e.type === 'bump' && mine) { this.shake = Math.max(this.shake || 0, 0.4); if (this.sound) this.sound.bonk(); }
      else if (e.type === 'enter') {
        if (e.terrain === WATER) { const at = v.root.position; for (let k = 0; k < (mine ? 30 : 12); k++) this.puffs.emit(at.clone(), V().set(0, 5, 0), 5, 0xdff6ff, 0.8, 0.8, -12); if (mine && this.sound) this.sound.splash(); }
        if (mine && !e.fit) { const need = FORM_FOR[e.terrain]; this.popup(document.body.classList.contains('touch') ? `Wrong vehicle! Tap ${FORM_NAME[need]}` : `Wrong vehicle! Press ${FORM_KEY[need]}`, 'bad', 1.6); }
      } else if (e.type === 'lane' && mine && this.sound) this.sound.tap();
      else if (e.type === 'jump' && mine) {
        if (e.big) { this.popup('BIG AIR! +Boost', 'gold', 1.2); if (this.sound) this.sound.whoosh(); if (this.onMission) this.onMission('jumps', 1); if (this.onMission) this.onMission('air', 1); }
        else this.popup('Too slow for a big jump: BOOST before ramps!', 'tip', 1.6);
      } else if (e.type === 'mud' && mine) { this.popup('Mud! Slowed down', 'bad', 1.0); if (this.sound) this.sound.splash(); }
      else if (e.type === 'fall' && mine) { this.popup(document.body.classList.contains('touch') ? 'No wings! Tap GLIDER before the cliff!' : 'No wings! Press 5 for GLIDER before the cliff!', 'bad', 1.8); if (this.sound) this.sound.bonk(); }
      else if (e.type === 'stunt' && mine) { this.popup(`STUNT! +5 \u00B7 x${e.r.stunts}`, 'gold', 1.0); if (this.sound) this.sound.transform(true); }
      else if (e.type === 'stuntStart' && mine) { if (this.sound) this.sound.whooshUp(); }
      else if (e.type === 'badland' && mine) { this.popup('Bad landing! Finish the spin in the air', 'bad', 1.4); if (this.sound) this.sound.bonk(); this.shake = 0.8; }
      else if (e.type === 'land') {
        const at = v.root.position;
        for (let k = 0; k < (mine ? 16 : 6); k++) this.puffs.emit(at.clone(), V().set(0, 1.2, 0), 5, 0xcbbfa8, 0.6, 0.7, -2);
        if (mine) { if (this.sound) this.sound.land(); this.shake = Math.max(this.shake || 0, 0.45); }
      }
    }
  }

  // ---------------------------------------------------------------- visuals
  updateViews(dt) { poseViews(this.views, this.c, dt, this.camera, this.puffs); }
  updateItems(dt) {
    const p = this.sim.player, o = new THREE.Object3D(), tt = this.t + this.sim.t;
    for (const m of this.obst) {
      if (m.userData.o.terrain === WATER) { m.position.y = m.userData.base + Math.sin(tt * 2 + m.userData.ph) * 0.12; m.rotation.z = Math.sin(tt * 1.3 + m.userData.ph) * 0.12; }
    }
    this.sim.coins.forEach((k, i) => {
      const a = this.coinPos[i];
      const gone = k.taken.has(p.id);
      o.position.set(a[0], a[1] + Math.sin(tt * 3 + i * 0.4) * 0.12, a[2]);
      o.rotation.set(0, tt * 3 + i * 0.3, 0);
      o.scale.setScalar(gone ? 0.0001 : 1);
      o.updateMatrix(); this.coinMesh.setMatrixAt(i, o.matrix);
    });
    this.coinMesh.instanceMatrix.needsUpdate = true;
  }
  // camera directly behind the player, looking down the course
  placeCameraBehind(snap, intro = 0) {
    const p = this.sim.player, c = this.c, f = this.f;
    const back = 9.5 + intro * 10, high = 4.2 + intro * 4;
    pointAt(c, p.d - back, p.x * 0.6, f);
    const cy = Math.max(f.y, WLV) + high;
    this.camPos.set(f.x, cy, f.z);
    pointAt(c, p.d + 14, p.x * 0.4, f);
    this.camLook.set(f.x, Math.max(f.y, WLV) + 1.2, f.z);
    this.camera.position.copy(this.camPos); this.camera.lookAt(this.camLook);
  }
  placeCamera(dt) {
    const p = this.sim.player, c = this.c, f = this.f, v = this.views[p.id];
    const spd = clamp(p.v / 22, 0, 1.4);
    const bike = this.kind === 'trail';
    const back = (bike ? 7.2 : 8.8) + spd * 1.6, high = (bike ? 3.0 : 3.7) + spd * 0.5;
    pointAt(c, p.d - back, p.x * 0.65, f);
    const gy = terrainAt(c, p.d - back) === WATER ? WLV : f.y;
    const py = v.root.position.y;
    const tx = f.x, ty = Math.max(gy + 1.6, lerp(gy, py, 0.6) + high), tz = f.z;
    const k = 1 - Math.exp(-dt * 7);
    this.camPos.x += (tx - this.camPos.x) * k; this.camPos.y += (ty - this.camPos.y) * (1 - Math.exp(-dt * 4)); this.camPos.z += (tz - this.camPos.z) * k;
    pointAt(c, p.d + 13 + spd * 4, p.x * 0.5, f);
    const ly = (terrainAt(c, p.d + 13) === WATER ? WLV : f.y) + 1.1;
    const kl = 1 - Math.exp(-dt * 9);
    this.camLook.x += (f.x - this.camLook.x) * kl; this.camLook.y += (ly - this.camLook.y) * kl; this.camLook.z += (f.z - this.camLook.z) * kl;
    if (this.state === 'done' && p.finished && !p.wrecked) {
      // victory lap: swing round to the front of your racer
      const a = Math.min(1, this.endT / 1.2), pr = v.root.position;
      pointAt(c, p.d + 6 * a - 8 * (1 - a), p.x + 5 * Math.sin(a * 2.2), f);
      tx0.set(f.x, Math.max(pr.y + 3, f.y + 3), f.z);
      this.camPos.lerp(tx0, 1 - Math.exp(-dt * 3)); this.camLook.lerp(tx1.set(pr.x, pr.y + 1.4, pr.z), 1 - Math.exp(-dt * 5));
    }
    this.shake = Math.max(0, (this.shake || 0) - dt * 2.5);
    const sh = this.shake * 0.12;
    this.camera.position.set(this.camPos.x + (Math.random() - 0.5) * sh, this.camPos.y + (Math.random() - 0.5) * sh, this.camPos.z);
    this.camera.lookAt(this.camLook);
    const tf = 60 + spd * 9 + (p.boosting ? 6 : 0);
    this.fov += (tf - this.fov) * (1 - Math.exp(-dt * 3));
    if (Math.abs(this.camera.fov - this.fov) > 0.05) { this.camera.fov = this.fov; this.camera.updateProjectionMatrix(); }
  }

  // ---------------------------------------------------------------- HUD
  popup(text, kind, dur) {
    const el = $('rPop'); el.textContent = text; el.className = `show ${kind}`; this.popT = dur;
  }
  renderHearts(bump) {
    const p = this.sim.player, save = this.getSave();
    let h = '';
    for (let k = 0; k < 3 + save.up.heart; k++) h += `<span class="h${k < p.hearts ? '' : ' off'}">♥</span>`;
    for (let k = 0; k < p.shield; k++) h += '<span class="sh">\u{1F6E1}</span>';
    const el = $('rHearts'); el.innerHTML = h;
    if (bump) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
  }
  updateHud(dt, first) {
    const sim = this.sim, p = sim.player, c = this.c;
    if (first) {
      this.renderHearts(false);
      $('rBoard').innerHTML = sim.racers.map((r) => `<li data-id="${r.id}"><i style="background:#${r.color.toString(16).padStart(6, '0')}"></i><span></span><b>${r.player ? 'You' : r.name}</b></li>`).join('');
      $('rDots').innerHTML = sim.racers.map((r) => `<i data-id="${r.id}" class="${r.player ? 'me' : ''}" style="background:#${r.color.toString(16).padStart(6, '0')}"></i>`).join('');
      $('rForms').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.f === p.form));
      $('rPop').className = '';
      this.popT = 0;
    }
    if (this.popT > 0) { this.popT -= dt; if (this.popT <= 0) $('rPop').className = ''; }
    if (sim.racers.length === 1) {
      const gd = this.ghostView ? this.ghostView.r.d : null;
      $('rPos').innerHTML = gd === null ? 'Solo' : `${p.d >= gd ? '+' : '-'}${Math.round(Math.abs(p.d - gd))}<small>m</small>`;
      $('rPos').style.color = gd === null ? '' : p.d >= gd ? '#7ee08a' : '#ff8a7a';
    } else { $('rPos').innerHTML = `${ORD[p.place - 1]}<small>/${sim.racers.length}</small>`; $('rPos').style.color = ''; }
    const tt = p.finished ? p.finishTime : Math.max(0, sim.t);
    $('rTime').textContent = `${Math.floor(tt / 60)}:${(tt % 60).toFixed(1).padStart(4, '0')}`;
    $('rCoins').textContent = p.coins;
    // leaderboard rows, sorted
    const rows = $('rBoard').children;
    const pos = {};
    sim.order.forEach((r, i) => { pos[r.id] = i; });
    for (const li of rows) { const id = +li.dataset.id; li.style.transform = `translateY(${pos[id] * 100}%)`; li.querySelector('span').textContent = pos[id] + 1; li.classList.toggle('me', !!sim.racers[id].player); }
    for (const dot of $('rDots').children) { const r = sim.racers[+dot.dataset.id]; dot.style.left = `${clamp(r.d / sim.length, 0, 1) * 100}%`; }
    // what's coming
    const nextEl = $('rNext');
    if (this.kind === 'trail') { this.bikeHud(p, sim, nextEl); this.commonHud(p, dt); return; }
    const nb = nextBoundary(c, p.d), dist = nb.d - p.d, need = FORM_FOR[nb.to], here = terrainAt(c, p.d), needNow = FORM_FOR[here];
    if (p.d < sim.length - 5 && dist < 120) {
      nextEl.className = `t${nb.to}${dist <= PERFECT_ZONE ? ' now' : ''}`;
      nextEl.querySelector('b').textContent = TERRAIN_NAME[nb.to].toUpperCase();
      nextEl.querySelector('span').textContent = dist <= PERFECT_ZONE ? `PRESS ${FORM_KEY[need]} NOW!` : `in ${Math.round(dist)} m · ${FORM_NAME[need]} (${FORM_KEY[need]})`;
    } else nextEl.className = 'hide';
    $('rForms').querySelectorAll('button').forEach((b) => {
      const f = b.dataset.f;
      b.classList.toggle('need', (f === need && dist < 60 && p.form !== need) || (f === needNow && p.form !== needNow && !(dist <= PERFECT_ZONE && p.form === need)));
    });
    this.commonHud(p, dt);
  }
  bikeHud(p, sim, nextEl) {
    const items = [];
    for (const cv of this.curves) if (cv.d > p.d - 5 && cv.d - p.d < 110) items.push({ d: cv.d, cls: 't1', b: 'SHARP TURN', t: `slow to ${Math.round(cv.safe * 3.6)} km/h (S)`, now: p.v > cv.safe && cv.d - p.d < 40 });
    for (const rp of sim.ramps) if (rp.d > p.d && rp.d - p.d < 110) items.push({ d: rp.d, cls: 't0', b: 'RAMP', t: `BOOST to ${Math.round(rp.need * 3.6)}+ km/h for a big jump`, now: p.v < rp.need && rp.d - p.d < 40 });
    for (const sc of sim.shortcuts) if (sc.d > p.d && sc.d - p.d < 110) items.push({ d: sc.d, cls: 't0', b: 'SHORTCUT', t: `${sc.lane < 0 ? 'left' : 'right'} lane, BOOST to ${Math.round(sc.need * 3.6)}+ km/h`, now: sc.d - p.d < 40 });
    if (sim.length - p.d < 110 && !p.finished) items.push({ d: sim.length, cls: 't2', b: 'FINISH', t: `${Math.round(sim.length - p.d)} m`, now: false });
    items.sort((a, b) => a.d - b.d);
    const it = items[0];
    if (it && !p.finished) {
      nextEl.className = `${it.cls}${it.now ? ' now' : ''}`;
      nextEl.querySelector('b').textContent = it.b;
      nextEl.querySelector('span').textContent = it.d - p.d > 3 ? `in ${Math.round(Math.max(0, it.d - p.d))} m \u00B7 ${it.t}` : it.t;
    } else nextEl.className = 'hide';
  }
  commonHud(p, dt = 1 / 60) {
    const sim = this.sim;
    const bst = $('rBoost');
    bst.style.setProperty('--m', `${Math.round(p.boost * 100)}%`);
    bst.classList.toggle('ready', p.boost > 0.25); bst.classList.toggle('on', p.boosting);
    $('rWobble').classList.toggle('show', p.danger > 0.05);
    $('rWobble').querySelector('i').style.width = `${p.danger * 100}%`;
    $('danger').style.opacity = (p.danger * 0.8).toFixed(2);
    $('rSpeed').textContent = Math.round(p.v * 3.6);
    this.burst = Math.max(0, (this.burst || 0) - dt);
    $('speedLines').style.opacity = this.state === 'race' ? clamp((p.v - 17) / 9 + (p.boosting ? 0.3 : 0) + this.burst, 0, 0.8).toFixed(2) : '0';
    // overtakes
    if (this.state === 'race' && sim.t > 3 && this.lastPlace && p.place < this.lastPlace && !p.finished && !(this.popT > 0.3)) { this.popup(p.place === 1 ? 'Into the lead!' : `Overtake! ${ORD[p.place - 1]}`, 'good', 1.0); if (this.sound) this.sound.gem(); }
    this.lastPlace = p.place;
    // who is just ahead of you; when that changes, someone got passed
    this.tauntT -= dt;
    if (this.state === 'race' && sim.t > 2 && !p.finished) {
      const ahead = sim.racers.find((r) => r.place === p.place - 1), id = ahead ? ahead.id : -1;
      if (id !== this.aheadId && this.aheadId >= 0) {
        const old = sim.racers[this.aheadId];
        if (old && old.place > p.place && old.ai) this.taunt(old, 2); // you passed them
        else if (ahead && ahead.ai && ahead.place < p.place && ahead.d - p.d < 12) this.taunt(ahead, 1); // they passed you
      }
      this.aheadId = id;
    }
  }
}
