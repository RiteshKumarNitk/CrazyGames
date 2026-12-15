// Island Knockout courses. Local coordinates: +z is forward, +x is to the racer's LEFT when facing +z,
// y is up and the sea surface is y = 0. Every solid thing is a box (or a ramp box) so what you see is
// exactly what you collide with.

const TAU = Math.PI * 2;

// a flat platform from its x / z extents and the height of its top
function plat(x0, x1, z0, z1, top, look = 'boards', extra = {}) {
  const thick = extra.thick || 0.8;
  return { kind: 'box', look, x: (x0 + x1) / 2, z: (z0 + z1) / 2, y: top - thick / 2, hx: (x1 - x0) / 2, hz: (z1 - z0) / 2, hy: thick / 2, yaw: 0, ...extra };
}
// a ramp that rises along +z from top y0 at z0 to y1 at z1
function ramp(x0, x1, z0, z1, y0, y1, look = 'rock') {
  const lo = Math.min(y0, y1) - 0.8;
  return { kind: 'ramp', look, x: (x0 + x1) / 2, z: (z0 + z1) / 2, y: (lo + Math.max(y0, y1)) / 2, hx: (x1 - x0) / 2, hz: (z1 - z0) / 2, hy: (Math.max(y0, y1) - lo) / 2, yaw: 0, y0, y1, lo };
}

// ---------------------------------------------------------------- Round 1: Bamboo Boardwalk
export function bambooBoardwalk() {
  const C = [];
  const T = 3;
  C.push(plat(-9, 9, 0, 16, T, 'boards'));
  // sweeper deck: two spinning bamboo poles around a hub
  C.push(plat(-8, 8, 16, 42, T, 'boards'));
  for (const [pz, w, ph] of [[23.5, 1.25, 0], [35, -1.45, 1.2]]) {
    C.push({ kind: 'box', look: 'hub', x: 0, z: pz, y: T + 0.8, hx: 0.55, hz: 0.55, hy: 0.8, yaw: 0, noStand: true });
    C.push({ kind: 'box', look: 'pole', hazard: 'sweep', noStand: true, x: 0, z: pz, y: T + 0.62, hx: 7.2, hz: 0.22, hy: 0.22, yaw: ph, move: { type: 'spin', px: 0, pz, w, ph, off: 0 } });
  }
  // gate deck: a bamboo fence with three doors that swing open towards you
  C.push(plat(-8, 8, 42, 66, T, 'boards'));
  const GZ = 52, wallH = 2.4;
  for (const [a, b] of [[-8, -6.5], [-3.5, -1.5], [1.5, 3.5], [6.5, 8]]) C.push({ kind: 'box', look: 'fence', noStand: true, x: (a + b) / 2, z: GZ, y: T + wallH / 2, hx: (b - a) / 2, hz: 0.25, hy: wallH / 2, yaw: 0 });
  [-5, 0, 5].forEach((cx, k) => {
    const hingeX = cx + 1.5; // doors hinge on their left post and swing back towards the runners
    C.push({ kind: 'box', look: 'door', hazard: 'door', noStand: true, x: hingeX - 1.5, z: GZ, y: T + 1.1, hx: 1.42, hz: 0.14, hy: 1.1, yaw: 0, move: { type: 'door', hx: hingeX, hz: GZ, len: 1.5, period: 3.6, ph: k * 1.25 } });
  });
  // the split: left is the wide dock route, right is the shortcut over bamboo posts
  C.push(plat(-12, 12, 66, 72, T, 'boards'));
  C.push(plat(-13, -4, 72, 79, T, 'boards'));
  const docks = [];
  [[82, 0], [88, 2.1], [94, 4.2]].forEach(([z, ph], k) => {
    const d = plat(-11, -6, z - 2, z + 2, T, 'dock', { thick: 0.7, move: { type: 'osc', ax: 1, ay: 0, az: 0, amp: 2.4, w: 0.95, ph } });
    d.dock = k; C.push(d); docks.push(d);
  });
  const posts = [[74.6, 6, 3.2], [79.2, 7.2, 3.6], [83.8, 5.6, 4.0], [88.4, 6.8, 3.6], [93, 6, 3.2]];
  for (const [z, x, top] of posts) C.push(plat(x - 0.8, x + 0.8, z - 0.8, z + 0.8, top, 'post', { thick: top + 0.4 }));
  C.push(plat(-13, 12, 97, 107, T, 'boards'));
  // home straight with one last sweeper, then the finish deck
  C.push(plat(-7, 7, 107, 126, T, 'boards'));
  C.push({ kind: 'box', look: 'hub', x: 0, z: 116, y: T + 0.8, hx: 0.55, hz: 0.55, hy: 0.8, yaw: 0, noStand: true });
  C.push({ kind: 'box', look: 'pole', hazard: 'sweep', noStand: true, x: 0, z: 116, y: T + 0.62, hx: 6.2, hz: 0.22, hy: 0.22, yaw: 0, move: { type: 'spin', px: 0, pz: 116, w: 1.6, ph: 0.4, off: 0 } });
  C.push(plat(-10, 10, 126, 136, T, 'finish'));

  const dockGate = (k, fromX) => (sim) => Math.abs(sim.colliders.find((c) => c.dock === k).pose.x - fromX) < 2.2;
  const dockX = (k) => (sim) => sim.colliders.find((c) => c.dock === k).pose.x;
  return {
    id: 'bamboo', name: 'Bamboo Boardwalk', kind: 'race', quota: 8, timeout: 100, finishZ: 128, killY: -0.4,
    rule: 'First 8 to the finish qualify',
    colliders: C,
    grid: { z: 3, top: T, cols: 6, dx: 2.6, dz: 2.8 },
    checkpoints: [
      { z: 0, x: 0, y: T, zSpawn: 6, w: 10 },
      { z: 42, x: 0, y: T, zSpawn: 44, w: 10 },
      { z: 56, x: 0, y: T, zSpawn: 60, w: 10 },
      { z: 97, x: 0, y: T, zSpawn: 100, w: 14 },
      { z: 126, x: 0, y: T, zSpawn: 128, w: 10 },
    ],
    // bot routes: [x, z, opts]. 'gate' holds the bot at the previous point until it returns true
    routes: {
      wide: [[0, 14], [0, 40], [0, 49.5, { door: true }], [0, 56], [-8.5, 70], [-8.5, 78.2], [-8.5, 82, { gate: dockGate(0, -8.5), track: dockX(0), y: T }], [-8.5, 88, { gate: (s) => Math.abs(dockX(1)(s) - dockX(0)(s)) < 2.4, track: dockX(1), y: T }], [-8.5, 94, { gate: (s) => Math.abs(dockX(2)(s) - dockX(1)(s)) < 2.4, track: dockX(2), y: T }], [-8.5, 99], [0, 108], [0, 133]],
      short: [[0, 14], [0, 40], [0, 49.5, { door: true }], [0, 56], [6, 70.6], ...posts.map(([z, x, top]) => [x, z, { y: top, post: true }]), [6, 99], [0, 108], [0, 133]],
    },
    doors: [[-5, GZ], [0, GZ], [5, GZ]],
  };
}

// ---------------------------------------------------------------- Round 2: Volcano Switchback
export function volcanoSwitchback() {
  const C = [];
  C.push(plat(-8, 8, 0, 12, 3, 'rock'));
  C.push(ramp(-8, -2, 12, 30, 3, 8, 'rock'));
  C.push(plat(-8, 8, 30, 38, 8, 'rock'));
  C.push(ramp(2, 8, 38, 56, 8, 13, 'rock'));
  C.push(plat(-4, 8, 56, 62, 13, 'rock'));
  // stone lifts carry you up to the next ledge
  [[4, 0], [-2, Math.PI]].forEach(([x, ph], k) => {
    const l = plat(x - 2, x + 2, 64, 68, 15.75, 'lift', { thick: 0.9, move: { type: 'osc', ax: 0, ay: 1, az: 0, amp: 2.85, w: 1.05, ph } });
    l.lift = k; C.push(l);
  });
  C.push(plat(-8, 8, 70, 80, 18, 'rock'));
  C.push(ramp(-8, -2, 80, 98, 18, 22, 'rock'));
  C.push(plat(-9, 9, 98, 114, 22, 'finish'));
  // geysers: a warning glow and bubbles, then a blast that throws you
  const geysers = [
    { x: -5, z: 21.5, top: 5.6, ph: 0.0 }, { x: -1.5, z: 34, top: 8, ph: 1.6 }, { x: 4.5, z: 35.5, top: 8, ph: 3.1 },
    { x: 5, z: 47, top: 10.5, ph: 0.8 }, { x: -3.5, z: 74.5, top: 18, ph: 2.2 }, { x: 3, z: 76.5, top: 18, ph: 0.4 },
    { x: -5, z: 89, top: 20, ph: 1.4 }, { x: 0, z: 104, top: 22, ph: 2.8 },
  ].map((g) => ({ ...g, r: 1.7, period: 4.6, warn: 1.3, blow: 1.0 }));
  const liftTop = (k) => (sim) => { const l = sim.colliders.find((c) => c.lift === k); return l.pose.y + l.hy; };
  const geyserSafe = (x, z) => (sim) => sim.geyserSafeAt(x, z, 1.6);
  return {
    id: 'volcano', name: 'Volcano Switchback', kind: 'race', quota: 4, timeout: 110, finishZ: 106, killY: -0.4,
    rule: 'First 4 to the top qualify',
    colliders: C, geysers,
    grid: { z: 2.5, top: 3, cols: 4, dx: 3, dz: 3 },
    checkpoints: [
      { z: 0, x: 0, y: 3, zSpawn: 4, w: 8 },
      { z: 30, x: 0, y: 8, zSpawn: 32, w: 8 },
      { z: 56, x: 2, y: 13, zSpawn: 58.5, w: 6 },
      { z: 70, x: 0, y: 18, zSpawn: 72, w: 8 },
      { z: 98, x: 0, y: 22, zSpawn: 100, w: 8 },
    ],
    routes: {
      main: [[-5, 11], [-5, 18, { gate: geyserSafe(-5, 21.5) }], [-5, 29], [-1, 33], [5, 37], [5, 44, { gate: geyserSafe(5, 47) }], [5, 55], [4, 61.2], [4, 66, { gate: (s) => liftTop(0)(s) < 13.6, strict: true, y: 12.5 }], [4, 72, { gate: (s) => liftTop(0)(s) > 17.9, strict: true, y: 18 }], [-5, 79], [-5, 86, { gate: geyserSafe(-5, 89) }], [-5, 97], [0, 112]],
      alt: [[-5, 11], [-5, 18, { gate: geyserSafe(-5, 21.5) }], [-5, 29], [-3, 33], [5, 37], [5, 44, { gate: geyserSafe(5, 47) }], [5, 55], [-2, 61.2], [-2, 66, { gate: (s) => liftTop(1)(s) < 13.6, strict: true, y: 12.5 }], [-2, 72, { gate: (s) => liftTop(1)(s) > 17.9, strict: true, y: 18 }], [-5, 79], [-5, 86, { gate: geyserSafe(-5, 89) }], [-5, 97], [0, 112]],
    },
  };
}

// ---------------------------------------------------------------- Round 3: Tidepool Tower
export function tidepoolTower() {
  const C = [];
  const layers = [15, 10, 5], R = 9.6, size = 2.2, pitch = 2.45;
  layers.forEach((top, L) => {
    for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) {
      const x = i * pitch + (L % 2 ? pitch / 2 : 0), z = j * pitch;
      if (Math.hypot(x, z) > R) continue;
      C.push({ kind: 'box', look: `tile${L}`, x, z, y: top - 0.3, hx: size / 2, hz: size / 2, hy: 0.3, yaw: 0, tile: { layer: L, state: 0, t: 0 } });
    }
  });
  return {
    id: 'tidepool', name: 'Tidepool Tower', kind: 'survival', timeout: 0, killY: -0.4,
    rule: 'Tiles crumble under you. Last one standing wins!',
    colliders: C, layers, radius: R,
    spawns: [[0, 15, -4.9], [4.9, 15, 0], [0, 15, 4.9], [-4.9, 15, 0]],
    flash: 1.0, autoAfter: 30,
  };
}

export const ROUNDS = [bambooBoardwalk, volcanoSwitchback, tidepoolTower];
export { TAU };
