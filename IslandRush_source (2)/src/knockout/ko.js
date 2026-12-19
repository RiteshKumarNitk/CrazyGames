// Island Knockout: the 3D view, controls, camera, HUD and the three-round match flow.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { KORound, KO, makeRoster } from './kosim.js';
import { ROUNDS } from './courses.js';
import { canvasTex, driverGeo } from '../race.js';
import { part, merge, MAT } from '../util.js';
import { Platform } from '../sdk.js';

const $ = (id) => document.getElementById(id);
const capture = (el, id) => { try { el.setPointerCapture(id); } catch (e) { /* synthetic or already released pointer */ } };
const STEP = 1 / 120;
const hex = (c) => `#${c.toString(16).padStart(6, '0')}`;
const fmt = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

// ---------------------------------------------------------------- materials
let MATS = null;
function mats() {
  if (MATS) return MATS;
  const tex = (draw, w = 128, h = 128) => canvasTex(w, h, draw);
  const planks = tex((g, w, h) => {
    g.fillStyle = '#b07a43'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) { g.fillStyle = ['#b98450', '#a86f3b', '#c08a55', '#a26c3a'][i]; g.fillRect(0, i * 32 + 2, w, 28); }
    g.fillStyle = '#6e4420'; for (let i = 0; i < 4; i++) g.fillRect(0, i * 32, w, 2);
    g.fillStyle = '#5a3818'; for (let i = 0; i < 8; i++) { g.beginPath(); g.arc(8 + (i % 2) * 110, i * 16 + 8, 2.2, 0, 7); g.fill(); }
  });
  const bamboo = (base, ring) => tex((g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 16) { g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(x + 2, 0, 4, h); g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(x + 13, 0, 3, h); }
    g.fillStyle = ring; for (let y = 10; y < h; y += 42) g.fillRect(0, y, w, 4);
  });
  const rock = tex((g, w, h) => {
    g.fillStyle = '#4a3f3b'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { g.fillStyle = ['#5a4d47', '#3c3330', '#62534b', '#2f2826'][i % 4]; const s = 3 + Math.random() * 10; g.fillRect(Math.random() * w, Math.random() * h, s, s * 0.7); }
    g.strokeStyle = '#ff7a2a55'; g.lineWidth = 2; g.beginPath(); g.moveTo(10, 120); g.lineTo(40, 90); g.lineTo(60, 100); g.lineTo(110, 60); g.stroke();
  });
  const lift = tex((g, w, h) => {
    g.fillStyle = '#8c8478'; g.fillRect(0, 0, w, h); g.strokeStyle = '#5d564c'; g.lineWidth = 6; g.strokeRect(6, 6, w - 12, h - 12);
    g.strokeStyle = '#ffb347'; g.lineWidth = 5; g.beginPath(); g.moveTo(64, 26); g.lineTo(96, 64); g.lineTo(64, 102); g.lineTo(32, 64); g.closePath(); g.stroke();
  });
  const check = tex((g, w, h) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#1b1b22' : '#ffffff'; g.fillRect(i * 32, j * 32, 32, 32); } });
  const dock = tex((g, w, h) => {
    g.fillStyle = '#c99a5c'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#bb8b4e' : '#d4a66a'; g.fillRect(i * 16 + 1, 0, 14, h); }
    g.fillStyle = '#e63946'; g.fillRect(0, 0, w, 8); g.fillRect(0, h - 8, w, 8);
  });
  const L = (map, extra = {}) => new THREE.MeshLambertMaterial({ map, ...extra });
  MATS = {
    boards: L(planks), dock: L(dock), post: L(bamboo('#7fae3a', '#55801f')), pole: L(bamboo('#9ccc4a', '#e63946')), hub: L(bamboo('#c08a55', '#6e4420')),
    fence: L(bamboo('#a8c35a', '#6f8b2c')), door: L(bamboo('#e2b65a', '#b5462d')), finish: L(check), rock: L(rock), lift: L(lift, { emissive: 0x2a1500 }),
    basalt: L(rock), stilt: new THREE.MeshLambertMaterial({ color: 0x6e4a26 }),
    tile: new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true }),
    vent: new THREE.MeshBasicMaterial({ color: 0x1b1412 }),
    warn: new THREE.MeshBasicMaterial({ color: 0xff7a1a, transparent: true, opacity: 0.8, depthWrite: false }),
    steam: new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x88aacc, transparent: true, opacity: 0.42, depthWrite: false }),
    shadow: new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.28, depthWrite: false }),
    foam: new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide }),
  };
  return MATS;
}
// a box whose texture repeats every 2 m on every face, so long decks do not stretch their planks
function boxGeo(hx, hy, hz, tile = 2) {
  const g = new THREE.BoxGeometry(hx * 2, hy * 2, hz * 2);
  const uv = g.attributes.uv, sz = [[hz, hy], [hz, hy], [hx, hz], [hx, hz], [hx, hy], [hx, hy]];
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * sz[f][0] * 2 / tile, uv.getY(i) * sz[f][1] * 2 / tile); }
  return g;
}
function rampGeo(c) {
  const g = boxGeo(c.hx, c.hy, c.hz);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) { const u = (p.getZ(i) + c.hz) / (2 * c.hz); p.setY(i, c.y0 + (c.y1 - c.y0) * u - c.y); }
  g.computeVertexNormals();
  return g;
}

// ---------------------------------------------------------------- a course in 3D
class CourseView {
  constructor(course, parent) {
    const M = mats();
    this.group = new THREE.Group(); parent.add(this.group);
    this.dyn = []; this.tiles = [];
    const statics = new Map();
    const add = (mat, geo) => { if (!statics.has(mat)) statics.set(mat, []); statics.get(mat).push(geo); };
    const tileSets = new Map();
    course.colliders.forEach((c, i) => {
      if (c.tile) { const k = c.look; if (!tileSets.has(k)) tileSets.set(k, []); tileSets.get(k).push(i); return; }
      const mat = M[c.look] || M.boards;
      const geo = c.kind === 'ramp' ? rampGeo(c) : boxGeo(c.hx, c.hy, c.hz, c.look === 'pole' || c.look === 'post' || c.look === 'hub' ? 1.2 : 2);
      if (c.move) { const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; this.group.add(m); this.dyn.push({ m, i }); }
      else {
        geo.rotateY(c.yaw); geo.translate(c.x, c.y, c.z); add(mat, geo);
        // supports down to the sea, kept inside the footprint so they never stick out of the collision box
        const bottom = c.y - c.hy;
        if (c.look === 'boards' || c.look === 'finish') {
          for (const sx of [-1, 1]) for (let z = -c.hz + 1.2; z <= c.hz - 1.2 + 0.01; z += Math.max(4, (2 * c.hz - 2.4) / Math.max(1, Math.round((2 * c.hz - 2.4) / 5)))) {
            const s = new THREE.CylinderGeometry(0.22, 0.26, bottom + 0.6, 7); s.translate(c.x + sx * (c.hx - 0.9), (bottom - 0.6) / 2, c.z + z); add(M.stilt, s);
          }
        } else if (c.look === 'rock' && bottom > 0.5) {
          const s = c.kind === 'ramp' ? boxGeo(c.hx * 0.92, (c.lo + 0.6) / 2, c.hz * 0.95) : boxGeo(c.hx * 0.92, (bottom + 0.6) / 2, c.hz * 0.92);
          s.translate(c.x, ((c.kind === 'ramp' ? c.lo : bottom) - 0.6) / 2, c.z); add(M.basalt, s);
        }
      }
    });
    for (const [mat, list] of statics) { const m = new THREE.Mesh(mergeGeometries(list, false), mat); m.castShadow = true; m.receiveShadow = true; this.group.add(m); }
    // collapsing tiles: one instanced mesh per layer
    const TILE_COL = { tile0: 0xff8f70, tile1: 0x52c7c0, tile2: 0xf2d27a };
    for (const [look, ids] of tileSets) {
      const c0 = course.colliders[ids[0]];
      const im = new THREE.InstancedMesh(new THREE.BoxGeometry(c0.hx * 2, c0.hy * 2, c0.hz * 2), M.tile, ids.length);
      im.castShadow = true; im.receiveShadow = true;
      const base = new THREE.Color(TILE_COL[look] || 0xffffff);
      ids.forEach((id, k) => { im.setColorAt(k, base); });
      this.group.add(im);
      this.tiles.push({ im, ids, base });
    }
    // geysers
    this.geysers = (course.geysers || []).map((g, gi) => {
      const grp = new THREE.Group(); grp.position.set(g.x, g.top + 0.04, g.z);
      const vent = new THREE.Mesh(new THREE.CircleGeometry(g.r * 0.55, 18), M.vent); vent.rotation.x = -Math.PI / 2; grp.add(vent);
      const ring = new THREE.Mesh(new THREE.RingGeometry(g.r * 0.85, g.r, 28), M.warn.clone()); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.06; grp.add(ring);
      const col = new THREE.Mesh(new THREE.CylinderGeometry(g.r * 0.22, g.r * 0.8, 1, 10, 1, true), M.steam); col.position.y = 0.5; col.visible = false; grp.add(col);
      this.group.add(grp);
      return { g, gi, grp, ring, col };
    });
    // start and finish arches
    const arch = (z, w, y, label, col) => {
      const a = new THREE.Group(); a.position.set(0, y, z);
      a.add(new THREE.Mesh(merge([part(new THREE.CylinderGeometry(0.25, 0.25, 5, 8), 0x7fae3a, [-w, 2.5, 0]), part(new THREE.CylinderGeometry(0.25, 0.25, 5, 8), 0x7fae3a, [w, 2.5, 0])]), MAT.v));
      const tx = canvasTex(512, 96, (g2, W, H) => { g2.fillStyle = col; g2.fillRect(0, 0, W, H); g2.fillStyle = '#fff'; g2.font = '900 64px Trebuchet MS, Arial, sans-serif'; g2.textAlign = 'center'; g2.textBaseline = 'middle'; g2.fillText(label, W / 2, H / 2 + 3); });
      tx.wrapS = tx.wrapT = THREE.ClampToEdgeWrapping;
      const b = new THREE.Mesh(new THREE.PlaneGeometry(w * 2 + 0.6, 1.2), new THREE.MeshBasicMaterial({ map: tx, side: THREE.DoubleSide })); b.position.y = 5; b.rotation.y = Math.PI; a.add(b);
      this.group.add(a);
    };
    if (course.kind === 'race') {
      arch(course.finishZ, 6, course.checkpoints[course.checkpoints.length - 1].y, 'FINISH', '#e63946');
      const ltex = M.finish.map.clone(); ltex.repeat.set(8, 1); ltex.needsUpdate = true;
      const line = new THREE.Mesh(new THREE.PlaneGeometry(course.grid.cols * course.grid.dx + 1.6, 1.1), new THREE.MeshLambertMaterial({ map: ltex }));
      line.rotation.x = -Math.PI / 2; line.position.set(0, course.grid.top + 0.03, course.grid.z + course.grid.dz + 1.1);
      this.group.add(line);
      // checkpoint flags
      course.checkpoints.slice(1, -1).forEach((cp) => {
        for (const sx of [-1, 1]) {
          const f = new THREE.Group(); f.position.set(cp.x + sx * (cp.w / 2 + 0.6), cp.y, cp.z + 0.5);
          f.add(new THREE.Mesh(merge([part(new THREE.CylinderGeometry(0.06, 0.06, 2.6, 6), 0xffffff, [0, 1.3, 0]), part(new THREE.BoxGeometry(0.9, 0.55, 0.04), 0x3fb64f, [sx * -0.45, 2.3, 0])]), MAT.v));
          this.group.add(f);
        }
      });
    }
    // a ring of foam around everything that stands in the sea
    const foam = [];
    for (const c of course.colliders) if (!c.move && !c.tile && c.y - c.hy < 1.5 && c.look !== 'pole') { const f = new THREE.RingGeometry(0.3, 0.75, 10); f.rotateX(-Math.PI / 2); f.translate(c.x + c.hx * 0.6, 0.05, c.z); foam.push(f); }
    if (foam.length) this.group.add(new THREE.Mesh(mergeGeometries(foam, false), M.foam));
    this.palms(course);
    this.dress(course);
  }
  // scenery beside the route: torches, buoys, volcano spires and tidepool stacks
  dress(course) {
    const M = mats();
    const geos = [], foam = [];
    const race = course.kind === 'race';
    if (race) {
      const half = course.grid.cols * course.grid.dx / 2;
      for (const [x, z] of [[-(half + 3), course.grid.z + 5], [half + 3, course.grid.z + 5], [-(half + 4), course.finishZ], [half + 4, course.finishZ]]) {
        geos.push(part(new THREE.CylinderGeometry(0.09, 0.12, 2.8, 6), 0x6e4a26, [x, 1.4, z]));
        geos.push(part(new THREE.CylinderGeometry(0.34, 0.22, 0.24, 8), 0x3a2412, [x, 2.86, z]));
        geos.push(part(new THREE.IcosahedronGeometry(0.24, 0), 0xffb21a, [x, 3.05, z]));
      }
      for (let z = 16; z < course.finishZ - 8; z += 18) for (const s of [-1, 1]) {
        const x = s * 19;
        geos.push(part(new THREE.CylinderGeometry(0.5, 0.62, 0.8, 8), s > 0 ? 0xe63946 : 0xf4f1e4, [x, 0.4, z]));
        geos.push(part(new THREE.ConeGeometry(0.42, 0.55, 8), 0xffffff, [x, 1.05, z]));
      }
    }
    if (course.id === 'volcano') {
      for (const [x, z, h] of [[-15, 37, 7], [16, 63, 9], [-16, 89, 6]]) {
        geos.push(part(new THREE.CylinderGeometry(0.9, 2.2, h, 7), 0x4a3f3b, [x, h / 2, z]));
        geos.push(part(new THREE.CylinderGeometry(2.3, 2.3, 0.4, 7), 0xff7a1a, [x, h * 0.62, z]));
      }
    }
    if (course.id === 'tidepool') {
      for (const [x, z, h] of [[-15, -10, 7], [15, 7, 5], [-7, 16, 8]]) {
        geos.push(part(new THREE.CylinderGeometry(2.2, 3, h, 8), 0x4a3f3b, [x, h / 2, z]));
        geos.push(part(new THREE.CylinderGeometry(2.4, 2.4, 0.3, 9), 0x52c7c0, [x, h + 0.15, z]));
        const f = new THREE.RingGeometry(2.8, 3.5, 16); f.rotateX(-Math.PI / 2); f.translate(x, 0.05, z); foam.push(f);
      }
    }
    if (geos.length) this.group.add(new THREE.Mesh(merge(geos), MAT.v));
    if (foam.length) this.group.add(new THREE.Mesh(mergeGeometries(foam, false), M.foam));
  }
  palms(course) {
    // little sand islets with palms beside the course, well away from where anyone can run
    const rnd = (() => { let a = course.id.length * 977; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; })();
    const geos = [];
    const span = course.kind === 'race' ? course.finishZ : 0;
    const spots = course.kind === 'race' ? Array.from({ length: 7 }, (_, k) => [(k % 2 ? 1 : -1) * (26 + rnd() * 12), 10 + (span / 6) * k]) : [[24, 10], [-22, -14], [4, -26], [-8, 26]];
    for (const [x, z] of spots) {
      geos.push(part(new THREE.CylinderGeometry(4 + rnd() * 2, 6, 1.2, 12), 0xf0d9a0, [x, 0.1, z]));
      for (let k = 0; k < 2; k++) {
        const px = x + (rnd() - 0.5) * 4, pz = z + (rnd() - 0.5) * 4, h = 5 + rnd() * 3;
        geos.push(part(new THREE.CylinderGeometry(0.18, 0.3, h, 6), 0x8a5a2b, [px, 0.6 + h / 2, pz], [0, 0, (rnd() - 0.5) * 0.3]));
        for (let l = 0; l < 6; l++) { const a = (l / 6) * Math.PI * 2; geos.push(part(new THREE.BoxGeometry(0.5, 0.06, 2.6), 0x3f9a3a, [px + Math.sin(a) * 1.2, 0.6 + h - 0.2, pz + Math.cos(a) * 1.2], [0.45, a, 0])); }
      }
    }
    this.group.add(new THREE.Mesh(merge(geos), MAT.v));
  }
  sync(sim, t) {
    for (const d of this.dyn) { const c = sim.colliders[d.i]; d.m.position.set(c.pose.x, c.pose.y, c.pose.z); d.m.rotation.y = c.pose.yaw; }
    const m4 = new THREE.Matrix4(), col = new THREE.Color(), white = new THREE.Color(0xffffff), red = new THREE.Color(0xff3b3b);
    for (const T of this.tiles) {
      T.ids.forEach((id, k) => {
        const c = sim.colliders[id];
        if (c.gone) m4.makeScale(0, 0, 0);
        else m4.makeTranslation(c.pose.x, c.pose.y, c.pose.z);
        T.im.setMatrixAt(k, m4);
        if (c.tile.state === 1) { const f = Math.sin(c.tile.t * (12 + c.tile.t * 18)) > 0; col.copy(f ? white : red).lerp(T.base, 0.15); T.im.setColorAt(k, col); }
        else if (c.tile.state === 0) T.im.setColorAt(k, T.base);
        else T.im.setColorAt(k, red);
      });
      T.im.instanceMatrix.needsUpdate = true; if (T.im.instanceColor) T.im.instanceColor.needsUpdate = true;
    }
    for (const G of this.geysers) {
      const g = sim.geysers[G.gi];
      const st = g.state;
      G.ring.material.opacity = st === 'warn' ? 0.45 + 0.5 * Math.abs(Math.sin(t * 14)) : st === 'blow' ? 0.9 : 0.18;
      G.ring.scale.setScalar(st === 'warn' ? 1 + 0.15 * Math.sin(t * 14) : 1);
      G.col.visible = st === 'blow' || (st === 'warn' && g.u > 0.6);
      const hgt = st === 'blow' ? 5.4 * Math.min(1, g.u * 4) * (1 - Math.max(0, g.u - 0.75) * 3) : 0.6 + Math.sin(t * 30) * 0.2;
      G.col.scale.set(1, Math.max(0.05, hgt), 1); G.col.position.y = hgt / 2;
    }
  }
  dispose() {
    this.group.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material && !Object.values(MATS).includes(o.material) && o.material !== MAT.v) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } });
    this.group.removeFromParent();
  }
}

// ---------------------------------------------------------------- racers
const SHIRT = (r) => (r.human ? 0xffc21a : r.color);
class RacerView {
  constructor(r, parent) {
    this.r = r;
    this.root = new THREE.Group(); parent.add(this.root);
    this.body = new THREE.Group(); this.body.position.y = 0.7; this.root.add(this.body);
    const vm = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.55 });
    this.driver = new THREE.Mesh(driverGeo(r.animal, SHIRT(r)), vm); this.driver.position.set(0, -0.04, 0); this.driver.castShadow = true; this.body.add(this.driver);
    this.legs = [];
    for (const sd of [-1, 1]) {
      const leg = new THREE.Group(); leg.position.set(sd * 0.16, -0.08, 0);
      const lm = new THREE.Mesh(merge([part(new THREE.CapsuleGeometry(0.1, 0.36, 3, 6), r.color, [0, -0.26, 0]), part(new THREE.BoxGeometry(0.2, 0.12, 0.32), 0xffffff, [0, -0.54, 0.06])]), MAT.v);
      lm.castShadow = true; leg.add(lm); this.body.add(leg); this.legs.push(leg);
    }
    this.shadow = new THREE.Mesh(new THREE.CircleGeometry(0.5, 14), mats().shadow); this.shadow.rotation.x = -Math.PI / 2; parent.add(this.shadow);
    if (!r.human) {
      const tx = canvasTex(256, 64, (g, w, h) => { g.fillStyle = 'rgba(20,24,32,0.72)'; g.beginPath(); g.roundRect(4, 6, w - 8, h - 12, 24); g.fill(); g.fillStyle = hex(r.color); g.beginPath(); g.arc(34, 32, 12, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '800 30px sans-serif'; g.textBaseline = 'middle'; g.fillText(r.name, 56, 33); });
      tx.wrapS = tx.wrapT = THREE.ClampToEdgeWrapping;
      this.tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, depthTest: false, transparent: true })); this.tag.scale.set(1.8, 0.45, 1); this.tag.position.y = 2.25; this.tag.renderOrder = 5; this.root.add(this.tag);
    } else {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.46, 4), new THREE.MeshBasicMaterial({ color: 0xffc21a })); cone.rotation.x = Math.PI; cone.position.y = 2.35; this.marker = cone; this.root.add(cone);
      // a gold ring on the deck marks the human racer even in the middle of a pack
      this.ring = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.78, 22), new THREE.MeshBasicMaterial({ color: 0xffd23a, transparent: true, opacity: 0.95, depthWrite: false, side: THREE.DoubleSide }));
      this.ring.rotation.x = -Math.PI / 2; parent.add(this.ring); this.ring.renderOrder = 2;
    }
    this.phase = Math.random() * 6; this.spin = 0;
  }
  sync(sim, dt, t, cam, tagOff = null) {
    const r = this.r, vis = !r.out && r.fallen <= 0;
    this.root.visible = vis; this.shadow.visible = vis;
    if (this.ring) this.ring.visible = vis;
    if (!vis) return;
    if (this.ring) {
      const d = Math.hypot(r.x - cam.x, r.z - cam.z);
      this.ring.position.set(r.x, r.y + 0.05, r.z);
      this.ring.scale.setScalar(1 + 0.06 * Math.sin(t * 5));
      this.ring.material.opacity = Math.min(0.95, 0.35 + d * 0.05);
    }
    if (this.tag) {
      const d = Math.hypot(r.x - cam.x, r.y + 1 - cam.y, r.z - cam.z);
      const on = !!tagOff && sim.started && d > 2.2 && d < 30;
      const w = Math.min(3.2, Math.max(0.9, d * 0.19));
      this.tag.visible = on;
      this.tag.scale.set(w, w * 0.25, 1);
      this.tag.material.opacity = on ? Math.min(1, (30 - d) / 6) : 0;
      if (on) {
        // lift the tag along the screen's up direction, turned back into this racer's own frame
        const cs = Math.cos(r.facing), sn = Math.sin(r.facing);
        this.tag.position.set(tagOff.x * cs - tagOff.z * sn, 2.25 + tagOff.y, tagOff.x * sn + tagOff.z * cs);
      } else this.tag.position.set(0, 2.25, 0);
    }
    this.root.position.set(r.x, r.y, r.z);
    this.root.rotation.y = r.facing;
    const sp = Math.hypot(r.vx, r.vz);
    this.phase += dt * (4 + sp * 1.6);
    let lean = 0, legA = 0, legB = 0;
    if (r.diving) { lean = 1.35; legA = legB = -0.3; }
    else if (!r.ground) { legA = 0.7; legB = -0.5; lean = 0.15; }
    else { const k = Math.min(1, sp / 6); legA = Math.sin(this.phase) * 0.9 * k; legB = -legA; lean = 0.12 * k; if (r.recover > 0) lean = 0.9; }
    this.body.rotation.x += (lean - this.body.rotation.x) * Math.min(1, dt * 14);
    this.body.position.y = 0.7 + (r.ground && sp > 1 ? Math.abs(Math.sin(this.phase)) * 0.07 : 0) - (r.diving ? 0.25 : 0);
    this.legs[0].rotation.x = legA; this.legs[1].rotation.x = legB;
    if (r.stun > 0) { this.spin += dt * 14; this.body.rotation.z = Math.sin(this.spin) * 0.5; } else this.body.rotation.z *= 0.8;
    if (r.ghost > 0) this.body.visible = Math.floor(t * 12) % 2 === 0; else this.body.visible = true;
    if (this.marker) { this.marker.position.y = 2.35 + Math.sin(t * 4) * 0.08; this.marker.rotation.y = t * 2; }
    // blob shadow on whatever is below
    const g = sim.groundAt(r.x, r.z, r.y + 0.1, 0.1);
    if (g) { this.shadow.visible = true; this.shadow.position.set(r.x, g.y + 0.03, r.z); const s = Math.max(0.35, 1 - (r.y - g.y) * 0.12); this.shadow.scale.setScalar(s); }
    else this.shadow.visible = false;
  }
  dispose() {
    for (const o of [this.root, this.shadow, this.ring].filter(Boolean)) { o.traverse((m) => { if (m.geometry) m.geometry.dispose(); if (m.material && m.material !== MAT.v && m.material !== MATS.shadow) { if (m.material.map) m.material.map.dispose(); m.material.dispose(); } }); o.removeFromParent(); }
  }
}

// small puffs: splashes, dust and geyser spray
class Puffs {
  constructor(parent, n = 140) {
    this.n = n; this.i = 0;
    this.im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.18, 0), new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true }), n);
    this.im.frustumCulled = false; parent.add(this.im);
    this.p = Array.from({ length: n }, () => ({ x: 0, y: -99, z: 0, vx: 0, vy: 0, vz: 0, life: 0, s: 1 }));
    this.m4 = new THREE.Matrix4(); this.col = new THREE.Color();
    for (let k = 0; k < n; k++) { this.im.setMatrixAt(k, this.m4.makeScale(0, 0, 0)); this.im.setColorAt(k, this.col.set(0xffffff)); }
  }
  emit(x, y, z, count, speed, color, up = 1, size = 1) {
    for (let k = 0; k < count; k++) {
      const q = this.p[this.i]; this.im.setColorAt(this.i, this.col.set(color)); this.i = (this.i + 1) % this.n;
      const a = Math.random() * Math.PI * 2, s = speed * (0.4 + Math.random() * 0.6);
      Object.assign(q, { x, y, z, vx: Math.cos(a) * s, vz: Math.sin(a) * s, vy: up * (2 + Math.random() * 4), life: 0.7 + Math.random() * 0.4, s: size * (0.6 + Math.random() * 0.8) });
    }
    this.im.instanceColor.needsUpdate = true;
  }
  update(dt) {
    this.p.forEach((q, k) => {
      if (q.life <= 0) return;
      q.life -= dt; q.vy -= 12 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt;
      const s = Math.max(0, q.life) * q.s * 1.4;
      this.im.setMatrixAt(k, q.life > 0 ? this.m4.makeScale(s, s, s).setPosition(q.x, q.y, q.z) : this.m4.makeScale(0, 0, 0));
    });
    this.im.instanceMatrix.needsUpdate = true;
  }
  dispose() { this.im.geometry.dispose(); this.im.material.dispose(); this.im.removeFromParent(); }
}

// ---------------------------------------------------------------- input: keyboard, joystick and buttons
export class KOInput {
  constructor(isActive) {
    this.isActive = isActive;
    this.k = {}; this.stick = { x: 0, y: 0, id: null }; this.btn = { jump: false, dive: false };
    const map = { KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r', Space: 'j', ShiftLeft: 'd', ShiftRight: 'd' };
    this.onDown = (e) => { if (!this.isActive()) return; const m = map[e.code]; if (m) { this.k[m] = true; e.preventDefault(); } };
    this.onUp = (e) => { const m = map[e.code]; if (m) this.k[m] = false; };
    this.onBlur = () => this.clear();
    window.addEventListener('keydown', this.onDown); window.addEventListener('keyup', this.onUp); window.addEventListener('blur', this.onBlur);
    // left-thumb joystick: appears where you put your thumb
    const zone = $('koStick'), R = () => Math.max(46, window.innerHeight * 0.08);
    const setKnob = (x, y) => { zone.style.setProperty('--kx', `${x}px`); zone.style.setProperty('--ky', `${y}px`); };
    const setBase = (x, y) => { zone.style.setProperty('--bx', `${x}px`); zone.style.setProperty('--by', `${y}px`); };
    zone.addEventListener('pointerdown', (e) => {
      if (this.stick.id !== null) return;
      e.preventDefault(); capture(zone, e.pointerId);
      const b = zone.getBoundingClientRect(); this.stick = { x: 0, y: 0, id: e.pointerId, bx: e.clientX - b.left, by: e.clientY - b.top };
      setBase(this.stick.bx, this.stick.by); setKnob(this.stick.bx, this.stick.by);
    });
    zone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.stick.id) return;
      const b = zone.getBoundingClientRect(); let dx = e.clientX - b.left - this.stick.bx, dy = e.clientY - b.top - this.stick.by;
      const l = Math.hypot(dx, dy), r = R(); if (l > r) { dx *= r / l; dy *= r / l; }
      this.stick.x = dx / r; this.stick.y = -dy / r; setKnob(this.stick.bx + dx, this.stick.by + dy);
    });
    const end = (e) => { if (e.pointerId !== this.stick.id) return; this.stick = { x: 0, y: 0, id: null }; zone.style.removeProperty('--kx'); zone.style.removeProperty('--ky'); zone.style.removeProperty('--bx'); zone.style.removeProperty('--by'); };
    zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end); zone.addEventListener('lostpointercapture', end);
    // jump and dive buttons work while the other thumb steers
    for (const [id, key] of [['koJump', 'jump'], ['koDive', 'dive']]) {
      const el = $(id);
      const on = (e) => { e.preventDefault(); this.btn[key] = true; el.classList.add('down'); capture(el, e.pointerId); };
      const off = () => { this.btn[key] = false; el.classList.remove('down'); };
      el.addEventListener('pointerdown', on); el.addEventListener('pointerup', off); el.addEventListener('pointercancel', off); el.addEventListener('lostpointercapture', off);
    }
  }
  clear() { this.k = {}; this.btn.jump = this.btn.dive = false; this.stick = { x: 0, y: 0, id: null }; for (const id of ['koJump', 'koDive']) $(id).classList.remove('down'); }
  // right / forward in screen terms, -1..1
  read() {
    let x = (this.k.r ? 1 : 0) - (this.k.l ? 1 : 0) + this.stick.x, y = (this.k.f ? 1 : 0) - (this.k.b ? 1 : 0) + this.stick.y;
    const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; }
    return { x, y, jump: !!this.k.j || this.btn.jump, dive: !!this.k.d || this.btn.dive };
  }
}

// ---------------------------------------------------------------- the match
export class Knockout {
  constructor({ scene, camera, sound, seaY, getPlayer, onExit, onResult, onWinFx, onNetLost, debug, input }) {
    this.scene = scene; this.camera = camera; this.sound = sound; this.getPlayer = getPlayer; this.onExit = onExit; this.onResult = onResult || (() => {}); this.onWinFx = onWinFx || null; this.onNetLost = onNetLost || null; this.debug = debug || {};
    // the arena sits out at sea in front of the island, its forward (+z) pointing back at the island
    this.root = new THREE.Group(); this.root.position.set(130, seaY, 1012); this.root.rotation.y = Math.PI; scene.add(this.root);
    this.root.updateMatrixWorld(true);
    this.backdrop = new CourseView(ROUNDS[0](), this.root);
    this.backSim = new KORound(ROUNDS[0](), [], {}); this.backSim.started = true;
    this.active = false; this.phase = 'idle'; this.acc = 0; this.t = 0;
    this.input = input; // one shared input handler for the whole session, so listeners never pile up
    this.camPos = new THREE.Vector3(); this.camLook = new THREE.Vector3(); this.camYaw = 0; this.timers = [];
    this.online = false; this.net = null; this.netH = null; this.seat = -1; this.snapBuf = []; this.netHud = null; this.votes = null; this.tilePos = null;
  }
  // ---------------------------------------------------------------- home screen
  titleCam(camera, t, dt) {
    this.backSim.update(Math.min(dt, 0.05));
    this.backdrop.sync(this.backSim, t);
    const a = Math.sin(t * 0.07) * 0.9;
    const p = new THREE.Vector3(Math.sin(a) * 38, 26 + Math.sin(t * 0.11) * 2.5, 16 - Math.cos(a) * 50);
    this.root.localToWorld(p);
    const l = this.root.localToWorld(new THREE.Vector3(0, 0, 72));
    if (camera.parent !== this.scene) this.scene.add(camera);
    camera.position.copy(p); camera.lookAt(l);
  }
  // ---------------------------------------------------------------- match flow
  start(seed = (Date.now() % 100000) + 1) {
    this.stopRound();
    const pl = this.getPlayer();
    this.ease = pl.ease || 0.9;
    this.match = { seed, roster: makeRoster(pl, seed), round: 0, spectating: false, playerOut: false, results: [] };
    this.active = true; this.paused = false;
    document.body.classList.add('ko');
    $('koHud').classList.remove('hidden');
    this.backdrop.group.visible = false;
    this.startRound(0, this.match.roster);
  }
  startRound(i, entrants) {
    this.stopRound();
    const M = this.match;
    M.round = i; M.entrants = entrants;
    const course = ROUNDS[i]();
    if (this.debug.timeout && course.timeout) course.timeout = this.debug.timeout;
    this.course = course;
    const list = entrants.map((e) => (e.bot ? { ...e, bot: { ...e.bot, pace: this.ease * (0.78 + 0.22 * e.bot.skill) } } : { ...e }));
    this.sim = new KORound(course, list, { seed: M.seed * 7 + i * 101 });
    this.cview = new CourseView(course, this.root);
    this.views = this.sim.racers.map((r) => new RacerView(r, this.root));
    this.puffs = new Puffs(this.root);
    this.player = this.sim.racers.find((r) => r.human) || null;
    this.spectate = this.player ? null : this.sim.racers[0];
    this.sim.update(STEP); this.sim.takeEvents();
    this.placeCam(true);
    this.phase = 'intro'; this.phaseT = 0; this.acc = 0;
    $('koIntroNum').textContent = `Round ${i + 1} of 3`;
    $('koIntroName').textContent = course.name;
    $('koIntroRule').textContent = course.rule;
    this.overlay('koIntro');
    this.hud();
    $('koSpec').classList.toggle('hidden', !!this.player);
    if (this.spectate) $('koSpecName').textContent = this.spectate.name;
    Platform.gameplayStart(); // intro, countdown and race count as gameplay
  }
  // ---------------------------------------------------------------- online match (the server runs the simulation)
  startOnline(net) {
    this.stopRound();
    this.online = true; this.net = net; this.seat = net.seat;
    this.match = { seed: 0, round: 0, spectating: false, playerOut: false, results: [] };
    this.active = true; this.paused = false;
    document.body.classList.add('ko', 'koonline');
    $('koHud').classList.remove('hidden');
    this.backdrop.group.visible = false;
    const h = this.netH = {
      round: (m) => this.startOnlineRound(m),
      phase: (m) => this.onlinePhase(m),
      snap: (m) => this.onlineSnap(m),
      roundEnd: (m) => this.onlineRoundEnd(m),
      votes: (m) => this.onlineVotes(m),
      close: () => this.onlineClosed(),
    };
    for (const k in h) net.on(k, h[k]);
  }
  startOnlineRound(m) {
    this.stopRound();
    const i = m.round, M = this.match;
    M.round = i; M.seed = m.seed || 1;
    const course = ROUNDS[i]();
    if (m.timeout) course.timeout = m.timeout;
    this.course = course;
    // my racer is the only "human" on this screen; every other racer gets a name tag and its own shirt colour
    const list = m.ents.map(([id, name, animal, color]) => ({ id, name, animal, color, human: id === m.you, bot: null }));
    this.sim = new KORound(course, list, { seed: M.seed });
    this.tilePos = new Map();
    this.sim.colliders.forEach((c, k) => { if (c.tile) this.tilePos.set(k, this.tilePos.size); });
    this.cview = new CourseView(course, this.root);
    this.views = this.sim.racers.map((r) => new RacerView(r, this.root));
    this.puffs = new Puffs(this.root);
    this.player = m.you >= 0 ? this.sim.racers.find((r) => r.id === m.you) || null : null;
    this.spectate = this.player || this.sim.racers[0];
    this.sim.update(STEP); this.sim.takeEvents(); // starting poses only: the server owns the clock
    this.snapBuf = []; this.netHud = null; this.votes = null; this.pendingEv = [];
    this.phase = 'intro'; this.phaseT = 0;
    this.placeCam(true);
    $('koIntroNum').textContent = `Round ${i + 1} of 3`;
    $('koIntroName').textContent = course.name;
    $('koIntroRule').textContent = course.rule;
    this.overlay('koIntro');
    this.hud();
    $('koSpec').classList.toggle('hidden', !!this.player);
    if (this.spectate) $('koSpecName').textContent = this.spectate.name;
    $('koRetry').classList.add('hidden');
    Platform.gameplayStart();
  }
  onlinePhase(m) {
    if (!this.online || !this.sim) return;
    if (m.p === 'count' && this.phase === 'intro') { this.overlay(null); this.phase = 'count'; this.phaseT = 0; this.count = 4; return; }
    if (m.p !== 'run' || this.phase === 'run' || this.phase === 'end' || this.phase === 'over') return;
    if (this.phase === 'intro') this.overlay(null);
    if (this.phase === 'count') {
      const el = $('koCount'); el.textContent = 'GO!'; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
      if (this.sound) this.sound.countdown(true);
    }
    this.phase = 'run';
  }
  onlineSnap(m) {
    if (!this.online) return;
    m.at = performance.now() / 1000;
    this.snapBuf.push(m);
    if (this.snapBuf.length > 48) this.snapBuf.shift();
    if (m.ev && m.ev.length) this.onlineEvents(m.ev);
  }
  onlineEvents(ev) {
    const sim = this.sim;
    if (!sim || !this.views) return;
    const out = [];
    for (const e of ev) {
      const o = { type: e.type };
      if (e.r !== undefined) o.r = sim.racers[e.r];
      if (e.c !== undefined) o.c = sim.colliders[e.c];
      if (e.g !== undefined) o.g = sim.geysers[e.g];
      if (e.place !== undefined) o.place = e.place;
      if (e.late) o.late = true;
      if (e.air !== undefined) o.air = e.air;
      out.push(o);
    }
    this.events(out);
  }
  // draw the game a little in the past and blend between two server frames
  applyInterpolated(now) {
    const buf = this.snapBuf;
    if (!buf.length || !this.sim) return;
    const latest = buf[buf.length - 1];
    const target = latest.tm + (now - latest.at) - 0.09;
    if (target <= buf[0].tm) { this.applySnap(buf[0], buf[0], 0, buf[0].tm); return; }
    if (target >= latest.tm) { this.applySnap(latest, latest, 0, latest.tm); return; }
    let b = buf.length - 1;
    while (b > 0 && buf[b - 1].tm > target) b--;
    const s1 = buf[b - 1], s2 = buf[b];
    const k = (target - s1.tm) / Math.max(1e-6, s2.tm - s1.tm);
    this.applySnap(s1, s2, Math.max(0, Math.min(1, k)), target);
  }
  applySnap(a, b, k, tm) {
    const sim = this.sim;
    if (!sim) return;
    sim.t = tm; sim.started = !!b.st; sim.over = !!b.ov;
    if (b.tl) {
      for (const [id, j] of this.tilePos) {
        const c = sim.colliders[id], v = b.tl[j];
        if (!c || !v) continue;
        c.tile.state = v[0]; c.tile.t = v[1]; c.gone = !!v[2];
      }
    }
    if (b.gs) {
      for (let j = 0; j < sim.geysers.length && j < b.gs.length; j++) {
        const g = sim.geysers[j], v = b.gs[j];
        g.state = v[0] === 1 ? 'warn' : v[0] === 2 ? 'blow' : 'idle'; g.u = v[1];
      }
    }
    for (const c of sim.colliders) sim.poseAt(c, tm, c.pose);
    for (let i = 0; i < sim.racers.length; i++) {
      const ra = a.rs[i], rb = b.rs[i], r = sim.racers[i];
      if (!ra || !rb) continue;
      r.x = ra[0] + (rb[0] - ra[0]) * k; r.y = ra[1] + (rb[1] - ra[1]) * k; r.z = ra[2] + (rb[2] - ra[2]) * k;
      r.vx = ra[3] + (rb[3] - ra[3]) * k; r.vy = ra[4] + (rb[4] - ra[4]) * k; r.vz = ra[5] + (rb[5] - ra[5]) * k;
      let df = rb[6] - ra[6]; df = Math.atan2(Math.sin(df), Math.cos(df));
      r.facing = ra[6] + df * k;
      const f = rb[7];
      r.out = !!(f & 1); r.finished = !!(f & 2); r.diving = !!(f & 8); r.ghost = (f & 16) ? 1 : 0;
      r.ground = null;
      if (f & 4) { const g = sim.groundAt(r.x, r.z, r.y + 0.35, 0.15); if (g) r.ground = g.c; }
      r.fallen = rb[8]; r.stun = rb[9]; r.recover = rb[10];
    }
    this.netHud = { t: b.tm, q: b.q, al: b.al, ov: b.ov };
  }
  updateOnline(dt) {
    if (!this.sim) return;
    const now = performance.now() / 1000;
    if (this.phase === 'count') {
      this.phaseT += dt;
      const n = 3 - Math.floor(this.phaseT / 0.75);
      if (n !== this.count) {
        this.count = n;
        const el = $('koCount'); el.textContent = n > 0 ? n : 'GO!'; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
        if (this.sound) this.sound.countdown(n <= 0);
        if (n <= 0) this.phase = 'run';
      }
    }
    if (this.net && this.player && !this.player.out) {
      let inp = { x: 0, y: 0, jump: false, dive: false };
      if (this.phase === 'run' && !this.paused) inp = this.input.read();
      const fx = Math.sin(this.camYaw), fz = Math.cos(this.camYaw);
      this.net.input(fx * inp.y - fz * inp.x, fz * inp.y + fx * inp.x, inp.jump, inp.dive, false);
    }
    this.applyInterpolated(now);
    if (!this.sim || !this.views || !this.puffs) return;
    const camLocal = this.root.worldToLocal(this.camera.getWorldPosition(new THREE.Vector3()));
    const tags = this.phase !== 'over' && this.phase !== 'end' ? this.layoutTags(this.sim, camLocal) : null;
    for (const v of this.views) v.sync(this.sim, dt, this.t, camLocal, tags && tags.get(v.r.idx) || null);
    this.cview.sync(this.sim, this.t);
    this.puffs.update(dt);
    this.placeCam(false, dt);
    this.hud();
    if (this.popT > 0) { this.popT -= dt; if (this.popT <= 0) $('koPop').classList.remove('show'); }
  }
  onlineRoundEnd(m) {
    if (!this.online) return;
    for (const t of this.timers) clearTimeout(t); this.timers = [];
    this.phase = 'end';
    Platform.gameplayStop(); // result cards and the wait for the next round are a break
    this.votes = null;
    if (m.final) {
      this.later(1100, () => this.showOnlineWin(m));
      return;
    }
    const mine = m.standings.find((r) => r.seat === this.seat);
    if (mine && mine.q) {
      const nextCourse = ROUNDS[m.round + 1]();
      this.later(1000, () => {
        if (this.phase !== 'end') return;
        $('koQualHead').textContent = 'Qualified!';
        $('koQualSub').textContent = `${nextCourse.name} is next: ${nextCourse.rule.toLowerCase()}.`;
        this.onlineList($('koQualList'), m.standings, m.qualified || []);
        const btn = $('koNextRound');
        btn.classList.remove('hidden'); btn.disabled = false; btn.textContent = 'Next round';
        this.overlay('koQual');
      });
    } else if (mine) {
      this.match.playerOut = true;
      this.later(1000, () => {
        if (this.phase !== 'end') return;
        this.showOnlineElim(m.why === 'timeout' ? 'Time ran out before you made the cut.' : `The top ${this.course.quota} were faster this time.`);
      });
    }
  }
  onlineVotes(m) {
    this.votes = m;
    if (!this.online) return;
    const me = this.seat;
    if (m.needNext && m.needNext.includes(me)) {
      const voted = m.next.includes(me);
      const n = m.next.filter((s) => m.needNext.includes(s)).length;
      const b = $('koNextRound');
      b.disabled = voted; b.textContent = voted ? `Waiting for others (${n}/${m.needNext.length})` : 'Next round';
    }
    if (m.needRematch && m.needRematch.includes(me)) {
      const voted = m.rematch.includes(me);
      const n = m.rematch.filter((s) => m.needRematch.includes(s)).length;
      const b = $('koAgain');
      b.disabled = voted; b.textContent = voted ? `Waiting for others (${n}/${m.needRematch.length})` : 'Play Again';
    }
  }
  voteNext() {
    const v = this.votes;
    if (this.online && this.net && v && v.needNext && v.needNext.includes(this.seat) && !v.next.includes(this.seat)) this.net.voteNext();
  }
  voteRematch() {
    const v = this.votes;
    if (this.online && this.net && v && v.needRematch && v.needRematch.includes(this.seat) && !v.rematch.includes(this.seat)) this.net.voteRematch();
  }
  onlineList(el, standings, qualifiedIds) {
    el.innerHTML = '';
    for (const r of standings) {
      const li = document.createElement('li');
      const me = r.seat === this.seat;
      if (me) li.className = 'me';
      if (!qualifiedIds.includes(r.id)) li.classList.add('out');
      const dot = document.createElement('i'); dot.style.background = hex(r.color);
      li.append(dot, document.createTextNode(me ? 'You' : r.name));
      el.appendChild(li);
    }
  }
  showOnlineElim(msg) {
    if (!this.active || !this.online || this.phase === 'over') return;
    this.match.playerOut = true;
    $('koElimSub').textContent = msg;
    $('koSpectate').classList.remove('hidden');
    $('koRetry').classList.add('hidden');
    this.overlay('koElim');
  }
  showOnlineWin(m) {
    if (!this.active || !this.online || this.phase !== 'end') return;
    const w = m.winner;
    const won = !!w && w.seat === this.seat;
    $('koWinHead').textContent = won ? 'You win!' : `${w ? w.name : 'Nobody'} wins!`;
    $('koWinSub').textContent = (won ? 'Last one standing on Tidepool Tower. Island champion!' : 'Better luck next match!') + (m.tie ? ' (Photo finish: the last racer on solid ground wins.)' : '');
    this.onlineList($('koWinList'), m.standings, w ? [w.id] : []);
    this.overlay('koWin');
    $('koSpec').classList.add('hidden');
    const b = $('koAgain');
    b.disabled = false; b.textContent = 'Play Again';
    if (won && this.sound) this.sound.fanfare();
    if (won && this.onWinFx) this.onWinFx();
    this.phase = 'over';
    if (this.votes) this.onlineVotes(this.votes);
  }
  onlineClosed() {
    if (!this.online) return;
    const cb = this.onNetLost;
    this.stop();
    if (cb) cb();
  }
  stopRound() {
    for (const t of this.timers) clearTimeout(t); this.timers = [];
    if (this.cview) { this.cview.dispose(); this.cview = null; }
    if (this.views) { for (const v of this.views) v.dispose(); this.views = null; }
    if (this.puffs) { this.puffs.dispose(); this.puffs = null; }
    this.sim = null;
  }
  stop() {
    this.stopRound();
    Platform.gameplayStop();
    this.active = false; this.phase = 'idle'; this.match = null;
    this.input.clear();
    if (this.net && this.netH && this.net.off) { for (const k in this.netH) this.net.off(k, this.netH[k]); }
    this.net = null; this.netH = null; this.online = false;
    this.snapBuf = []; this.netHud = null; this.votes = null; this.tilePos = null;
    document.body.classList.remove('ko', 'koonline');
    $('koHud').classList.add('hidden');
    for (const id of ['koIntro', 'koQual', 'koElim', 'koWin']) $(id).classList.add('hidden');
    $('koRetry').classList.remove('hidden');
    const again = $('koAgain'); again.disabled = false; again.textContent = 'Play Again';
    this.backdrop.group.visible = true;
  }
  overlay(id) { for (const o of ['koIntro', 'koQual', 'koElim', 'koWin']) $(o).classList.toggle('hidden', o !== id); if (id) { this.popT = 0; $('koPop').classList.remove('show'); } }
  later(ms, fn) { const h = setTimeout(fn, ms); this.timers.push(h); }

  update(dt) {
    if (!this.active) return;
    this.t += dt;
    if (this.online) { this.updateOnline(dt); return; }
    if (!this.sim) return;
    const sim = this.sim;
    if (this.phase === 'intro') {
      this.phaseT += dt;
      if (this.phaseT > 2.3) { this.overlay(null); this.phase = 'count'; this.phaseT = 0; this.count = 4; }
    } else if (this.phase === 'count') {
      this.phaseT += dt;
      const n = 3 - Math.floor(this.phaseT / 0.75);
      if (n !== this.count) {
        this.count = n;
        const el = $('koCount'); el.textContent = n > 0 ? n : 'GO!'; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
        if (this.sound) this.sound.countdown(n <= 0);
        if (n <= 0) { this.phase = 'run'; sim.started = true; }
      }
    }
    // the player's controls, turned from screen directions into course directions
    if (this.player && !this.player.out && !this.player.bot) {
      const inp = this.phase === 'run' && !this.paused ? this.input.read() : { x: 0, y: 0, jump: false, dive: false };
      const fx = Math.sin(this.camYaw), fz = Math.cos(this.camYaw);
      this.player.input.mx = fx * inp.y - fz * inp.x; this.player.input.mz = fz * inp.y + fx * inp.x;
      this.player.input.jump = inp.jump; this.player.input.dive = inp.dive;
    }
    this.acc = Math.min(this.acc + dt, 0.25);
    while (this.acc >= STEP) { sim.update(STEP); this.acc -= STEP; this.events(sim.takeEvents()); if (!this.sim) return; }
    if (!this.sim || !this.views || !this.puffs) return;
    const camLocal = this.root.worldToLocal(this.camera.getWorldPosition(new THREE.Vector3()));
    // only the closest six bots keep a name tag, fanned upward when they would overlap
    const tags = this.phase !== 'over' ? this.layoutTags(sim, camLocal) : null;
    for (const v of this.views) v.sync(sim, dt, this.t, camLocal, tags && tags.get(v.r.idx) || null);
    this.cview.sync(sim, this.t);
    this.puffs.update(dt);
    this.placeCam(false, dt);
    this.hud();
    if (this.popT > 0) { this.popT -= dt; if (this.popT <= 0) $('koPop').classList.remove('show'); }
  }
  // place bot name tags without overlaps: nearest first at its own head, others lifted in rows above it,
  // and a tag that still has no clear spot is hidden for this frame
  layoutTags(sim, camLocal) {
    const out = new Map();
    if (!sim.started) return out;
    const cand = [];
    for (const r of sim.racers) {
      if (r.human || r.out || r.fallen > 0) continue;
      const d = Math.hypot(r.x - camLocal.x, r.y + 1 - camLocal.y, r.z - camLocal.z);
      if (d > 2.2 && d < 30) cand.push({ r, d });
    }
    if (!cand.length) return out;
    cand.sort((a, b) => a.d - b.d);
    cand.length = Math.min(cand.length, 6);
    const cam = this.camera;
    cam.updateMatrixWorld();
    if (!this._tagTmp) this._tagTmp = { p: new THREE.Vector3(), v: new THREE.Vector3(), up: new THREE.Vector3(), q: new THREE.Quaternion() };
    const { p, v, up, q } = this._tagTmp;
    up.setFromMatrixColumn(cam.matrixWorld, 1).normalize();
    this.root.getWorldQuaternion(q).invert();
    const W = window.innerWidth || 1280, H = window.innerHeight || 720;
    const f = (H * 0.5) / Math.tan((cam.fov * Math.PI) / 360); // screen pixels per world unit at depth 1
    const rows = [];
    for (const c of cand) {
      const r = c.r;
      p.set(r.x, r.y + 2.25, r.z); this.root.localToWorld(p);
      v.copy(p).applyMatrix4(cam.matrixWorldInverse);
      const depth = -v.z;
      if (depth < 0.2) continue;
      v.copy(p).project(cam);
      if (v.z > 1) continue;
      const sx = (v.x * 0.5 + 0.5) * W, sy = (1 - (v.y * 0.5 + 0.5)) * H; // screen pixels, y down
      const w = Math.min(3.2, Math.max(0.9, c.d * 0.19));
      const pw = Math.max(24, (w * f) / depth), ph = pw * 0.25, gap = Math.max(3, ph * 0.12);
      const maxRow = Math.max(0, Math.min(2, Math.floor((0.15 * H) / (ph + gap))));
      for (let row = 0; row <= maxRow; row++) {
        const y1 = sy + ph / 2 - row * (ph + gap), y0 = y1 - ph, x0 = sx - pw / 2, x1 = sx + pw / 2;
        if (y0 < 6) break;
        if (rows.some((b) => x0 < b.x1 + gap && x1 > b.x0 - gap && y0 < b.y1 + gap * 0.5 && y1 > b.y0 - gap * 0.5)) continue;
        rows.push({ x0, x1, y0, y1 });
        out.set(r.idx, row > 0 ? up.clone().multiplyScalar((row * (ph + gap) * depth) / f).applyQuaternion(q) : new THREE.Vector3());
        break;
      }
    }
    return out;
  }
  pop(text, kind = 'gold', dur = 1.4) { const el = $('koPop'); el.textContent = text; el.className = `show ${kind}`; this.popT = dur; }
  events(list) {
    const S = this.sound, me = this.player;
    for (const e of list) {
      const r = e.r, mine = r && r === me, watched = r && r === this.focus();
      if (e.type === 'jump' && mine && S) S.whoosh();
      else if (e.type === 'dive' && mine && S) S.whoosh();
      else if (e.type === 'land' && r) { if (e.air > 0.35) this.puffs.emit(r.x, r.y + 0.1, r.z, mine ? 8 : 3, 2, 0xe8dcc0, 0.4, 0.8); if (mine && S && e.air > 0.35) S.land(); }
      else if (e.type === 'knock' && r) { this.puffs.emit(r.x, r.y + 1, r.z, 8, 3, 0xffe27a, 0.6); if (mine) { if (S) S.bonk(); this.pop('BONK!', 'bad', 0.9); } }
      else if (e.type === 'bump' && mine && S) S.bonk();
      else if (e.type === 'splash' && r) { this.puffs.emit(r.x, 0.2, r.z, 16, 3, 0xd8f4ff, 1.4); if ((mine || watched) && S) S.splash(); if (mine && this.course.kind === 'race') this.pop('Splash! Back to the checkpoint', 'bad', 1.4); }
      else if (e.type === 'blast' && r) { this.puffs.emit(r.x, r.y, r.z, 10, 2, 0xffffff, 1.6); if (mine) { if (S) S.boom(40); this.pop('Geyser!', 'bad', 1); } }
      else if (e.type === 'geyserBlow') { const near = me && Math.hypot(me.x - e.g.x, me.z - e.g.z) < 25; this.puffs.emit(e.g.x, e.g.top + 0.5, e.g.z, 12, 1.5, 0xffffff, 2.2, 1.4); if (near && S) S.whoosh(); }
      else if (e.type === 'tileDrop') { if (me && Math.hypot(me.x - e.c.pose.x, me.z - e.c.pose.z) < 6 && S) S.tap && S.tap(); }
      else if (e.type === 'qualify') {
        if (mine) { if (S) S.bell(); this.pop(e.late ? 'Qualified on progress!' : `QUALIFIED! #${e.place}`, 'good', 2); }
      } else if (e.type === 'out' && mine && this.course.kind === 'survival') {
        this.pop('Eliminated!', 'bad', 1.5);
        // if the final round ends during the short wait (you fell as the last racer out), skip the
        // elimination card and go straight to the winner card instead of flashing one over the other
        this.later(900, () => {
          if (this.online) { if (this.phase === 'run' && !(this.netHud && this.netHud.ov)) this.showOnlineElim('You fell into the tidepool.'); }
          else if (this.sim && !this.sim.over) this.showElim('You fell into the tidepool.');
        });
      }
      else if (e.type === 'roundOver') this.roundOver();
    }
  }
  // ---------------------------------------------------------------- end of a round
  roundOver() {
    const sim = this.sim, M = this.match, c = this.course;
    this.phase = 'end';
    Platform.gameplayStop(); // result cards and the next-round wait are a break
    const playerIn = !!this.player;
    const qualifiedIds = sim.qualified.map((r) => r.id);
    M.results.push({ round: M.round, course: c.name, standings: sim.standings.map((r) => ({ id: r.id, name: r.name, color: r.color, human: !!r.human, q: qualifiedIds.includes(r.id) })) });
    const next = M.entrants.filter((e) => qualifiedIds.includes(e.id)).sort((a, b) => qualifiedIds.indexOf(a.id) - qualifiedIds.indexOf(b.id));
    const playerQualified = playerIn && qualifiedIds.includes(0);
    if (c.kind === 'survival') {
      const w = sim.winner;
      this.later(1400, () => this.showWin(w, sim.tie));
      return;
    }
    if (playerIn && !playerQualified) {
      M.playerOut = true;
      this.pop('Out of slots!', 'bad', 1.5);
      this.later(1300, () => this.showElim(sim.why === 'timeout' ? 'Time ran out before you made the cut.' : `The top ${c.quota} were faster this time.`, next));
      return;
    }
    if (playerQualified) this.onResult({ type: 'qualified', round: M.round });
    this.later(1300, () => {
      $('koQualHead').textContent = playerQualified ? 'Qualified!' : `Round ${M.round + 1} over`;
      $('koQualSub').textContent = playerQualified ? `${ROUNDS[M.round + 1]().name} is next: ${ROUNDS[M.round + 1]().rule.toLowerCase()}.` : `${next.length} racers go through to ${ROUNDS[M.round + 1]().name}.`;
      this.list($('koQualList'), sim.standings, qualifiedIds);
      this.overlay('koQual');
      this.nextEntrants = next;
      // move on by itself after a moment
      this.later(playerQualified ? 6000 : 3500, () => this.goNext());
    });
  }
  goNext() { if (!this.active || this.phase !== 'end' || !this.nextEntrants) return; const n = this.nextEntrants; this.nextEntrants = null; this.startRound(this.match.round + 1, n); }
  list(el, standings, qualifiedIds) {
    el.innerHTML = '';
    for (const r of standings) {
      const li = document.createElement('li');
      if (r.human) li.className = 'me'; if (!qualifiedIds.includes(r.id)) li.classList.add('out');
      const dot = document.createElement('i'); dot.style.background = hex(r.color);
      li.append(dot, document.createTextNode(r.human ? 'You' : r.name));
      el.appendChild(li);
    }
  }
  showElim(msg, next) {
    if (!this.active) return;
    this.match.playerOut = true;
    this.nextEntrants = next || this.nextEntrants;
    Platform.gameplayStop();
    $('koElimSub').textContent = msg;
    $('koSpectate').classList.toggle('hidden', false);
    this.overlay('koElim');
    this.onResult({ type: 'out', round: this.match.round });
  }
  spectateOn() {
    this.match.spectating = true;
    this.overlay(null);
    if (this.online) {
      // keep watching the server match; the next round starts when the room is ready
      this.player = null; this.nextSpectate();
      $('koSpec').classList.remove('hidden');
      return;
    }
    if (this.phase === 'end' && this.nextEntrants) { this.goNext(); return; }
    // still racing (the final): watch whoever is left
    this.player = null;
    this.nextSpectate();
    $('koSpec').classList.remove('hidden');
  }
  nextSpectate() {
    if (!this.sim) return;
    const live = this.sim.racers.filter((r) => !r.out && !r.human);
    if (!live.length) return;
    const i = live.indexOf(this.spectate);
    this.spectate = live[(i + 1) % live.length];
    $('koSpecName').textContent = this.spectate.name;
  }
  showWin(w, tie) {
    if (!this.active) return;
    const won = w && w.human;
    $('koWinHead').textContent = won ? 'You win!' : `${w ? w.name : 'Nobody'} wins!`;
    $('koWinSub').textContent = (won ? 'Last one standing on Tidepool Tower. Island champion!' : 'Better luck next match!') + (tie ? ' (Photo finish: the last racer on solid ground wins.)' : '');
    const st = this.sim.standings;
    this.list($('koWinList'), st, [w.id]);
    this.overlay('koWin');
    $('koSpec').classList.add('hidden');
    if (won && this.sound) this.sound.fanfare();
    if (won && this.onWinFx) this.onWinFx();
    this.phase = 'over';
    this.onResult({ type: won ? 'win' : 'final', round: 2 });
  }
  focus() { return this.player && !this.player.out ? this.player : this.spectate && !this.spectate.out ? this.spectate : this.sim && this.sim.racers.find((r) => !r.out); }
  // ---------------------------------------------------------------- camera: keep the next obstacle and the landing in view
  placeCam(snap, dt = 0) {
    if (this.phase === 'over' && this.sim && this.sim.winner) {
      // winner's lap of honour: a high, slow orbit of the whole tower, clear of the tiers
      const a = this.t * 0.25;
      const P = this.root.localToWorld(new THREE.Vector3(Math.sin(a) * 24, 27, Math.cos(a) * 24));
      const L = this.root.localToWorld(new THREE.Vector3(0, 13, 0));
      this.camPos.lerp(P, 1 - Math.exp(-dt * 3)); this.camLook.lerp(L, 1 - Math.exp(-dt * 4));
      this.camera.position.copy(this.camPos); this.camera.lookAt(this.camLook);
      this.camera.fov = 62; this.camera.updateProjectionMatrix();
      return;
    }
    const r = this.focus();
    if (!r || !this.sim) return;
    if (this.spectate && this.spectate.out) this.nextSpectate();
    const c = this.course;
    let px, py, pz, lx, ly, lz;
    const ry = r.fallen > 0 ? (this.lastFocusY ?? r.y) : r.y;
    if (r.fallen <= 0) this.lastFocusY = r.y;
    if (c.kind === 'race') {
      this.camYaw = 0;
      const ahead = 7.5 + Math.min(4, Math.max(0, r.vz) * 0.3);
      px = r.x; py = ry + 5.4; pz = r.z - 8.6;
      lx = r.x; ly = ry + 1.2; lz = r.z + ahead;
    } else {
      // survival: look from outside the tower towards its middle. Lower tiers sit under the one above,
      // so the camera drops closer to that tier to keep the player and the landing edge in view.
      let dx = r.x, dz = r.z; const l = Math.hypot(dx, dz);
      if (l < 1.5) { dx = Math.sin(this.camYaw + Math.PI); dz = Math.cos(this.camYaw + Math.PI); } else { dx /= l; dz /= l; }
      const want = Math.atan2(-dx, -dz);
      let d = want - this.camYaw; d = Math.atan2(Math.sin(d), Math.cos(d));
      this.camYaw += snap ? d : d * Math.min(1, dt * 1.5);
      const fx = Math.sin(this.camYaw), fz = Math.cos(this.camYaw);
      const top = !r.ground || !r.ground.tile || r.ground.tile.layer === 0;
      const dist = top ? 12 : 9, hgt = top ? 8.2 : 3.8;
      px = r.x - fx * dist; py = ry + hgt; pz = r.z - fz * dist;
      lx = r.x + fx * 2; ly = ry - (top ? 1.6 : 0.3); lz = r.z + fz * 2;
    }
    const P = this.root.localToWorld(new THREE.Vector3(px, py, pz)), L = this.root.localToWorld(new THREE.Vector3(lx, ly, lz));
    const k = snap ? 1 : 1 - Math.exp(-dt * 6), kl = snap ? 1 : 1 - Math.exp(-dt * 8);
    this.camPos.lerp(P, k); this.camLook.lerp(L, kl);
    if (snap) { this.camPos.copy(P); this.camLook.copy(L); }
    if (this.camera.parent !== this.scene) this.scene.add(this.camera);
    this.camera.position.copy(this.camPos); this.camera.lookAt(this.camLook);
    if (Math.abs(this.camera.fov - 62) > 0.1) { this.camera.fov = 62; this.camera.updateProjectionMatrix(); }
  }
  hud() {
    const sim = this.sim, c = this.course;
    if (!sim) return;
    $('koRound').textContent = `Round ${this.match.round + 1}/3`;
    if (this.online) {
      const h = this.netHud || { t: 0, q: 0, al: sim.racers.length };
      const t = c.kind === 'race' && c.timeout ? Math.max(0, c.timeout - h.t) : h.t;
      $('koTime').textContent = fmt(t);
      $('koStatus').textContent = c.kind === 'race' ? `Qualified ${h.q}/${c.quota}` : `Players Left ${h.al}`;
      return;
    }
    const t = c.kind === 'race' && c.timeout ? Math.max(0, c.timeout - sim.t) : sim.t;
    $('koTime').textContent = fmt(t);
    $('koStatus').textContent = c.kind === 'race' ? `Qualified ${sim.qualified.length}/${c.quota}` : `Players Left ${sim.racers.filter((r) => !r.out).length}`;
  }
}
