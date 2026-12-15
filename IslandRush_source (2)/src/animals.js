import * as THREE from 'three';
import { rng, part, merge, MAT, colored, clamp, lerp } from './util.js';
import { VALLEY, LAKE, HELIX, LAGOON, CAVE, VOLCANO, RUINS, PLAINS, SEA_Y, shoreZ } from './track.js';
import { spawn } from './models.js';

const rand = rng(777);
const R = (a, b) => a + (b - a) * rand();
const V = () => new THREE.Vector3();
const mesh = (g) => { const m = new THREE.Mesh(g, MAT.v); return m; };
const F = () => ({ p: V(), t: V(), r: V(), u: V() });

function wingGeo(span, chord, hex, sign) {
  const g = new THREE.BufferGeometry();
  const v = [0, 0, chord * 0.55, sign * span, 0, -chord * 0.1, 0, 0, -chord * 0.6,
    0, 0, chord * 0.55, 0, 0, -chord * 0.6, sign * span, 0, -chord * 0.1];
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  g.computeVertexNormals();
  return colored(g, hex);
}


class Birds {
  constructor(scene, count) {
    this.n = count;
    const body = colored(new THREE.OctahedronGeometry(0.16), 0xffffff);
    body.scale(0.8, 0.8, 2);
    this.body = new THREE.InstancedMesh(body, MAT.v, count);
    this.wl = new THREE.InstancedMesh(wingGeo(0.5, 0.35, 0xffffff, -1), MAT.v, count);
    this.wr = new THREE.InstancedMesh(wingGeo(0.5, 0.35, 0xffffff, 1), MAT.v, count);
    for (const m of [this.body, this.wl, this.wr]) { m.frustumCulled = false; scene.add(m); }
    this.b = [];
    const cols = [0xe84a3c, 0x3d7be0, 0xf2c230, 0xffffff, 0x2bb3a3, 0xff8a2a];
    const c = new THREE.Color();
    for (let i = 0; i < count; i++) {
      c.set(cols[i % cols.length]);
      this.body.setColorAt(i, c); this.wl.setColorAt(i, c); this.wr.setColorAt(i, c);
      this.b.push({ home: V(), p: V(), v: V(), mode: 'hide', t: 0, ph: rand() * 6, circle: null });
    }
    this.m4 = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.q2 = new THREE.Quaternion(); this.e = new THREE.Euler();
    this.next = 0;
  }
  perchFlock(x, y, z, away, num) {
    for (let k = 0; k < num && this.next < this.n; k++, this.next++) {
      const b = this.b[this.next];
      b.home.set(x + R(-2, 2), y + 0.15, z + R(-2, 2));
      b.p.copy(b.home); b.mode = 'perch'; b.away = away.clone();
    }
  }
  circleFlock(cx, cy, cz, r, num) {
    for (let k = 0; k < num && this.next < this.n; k++, this.next++) {
      const b = this.b[this.next];
      b.mode = 'circle'; b.circle = { cx, cy: cy + R(-3, 3), cz, r: r + R(-6, 6), w: R(0.25, 0.4), ph: k * 0.4 };
    }
  }
  update(t, dt, cam) {
    const s = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    let chirp = false;
    for (let i = 0; i < this.n; i++) {
      const b = this.b[i];
      let flap = 0, scale = 1, yaw = 0, pitch = 0;
      if (b.mode === 'perch') {
        const d = b.p.distanceTo(cam);
        b.p.y = b.home.y + Math.max(0, Math.sin(t * 6 + b.ph)) * 0.12;
        yaw = Math.sin(t * 0.7 + b.ph) * 2;
        if (d < 32) {
          b.mode = 'fly'; b.t = 0; chirp = true;
          b.v.copy(b.away).multiplyScalar(R(4, 7)).add(new THREE.Vector3(R(-2, 2), R(5, 8), R(-2, 2)));
        }
      } else if (b.mode === 'fly') {
        b.t += dt;
        b.v.y += dt * 0.6;
        b.p.addScaledVector(b.v, dt);
        flap = Math.sin(t * 22 + b.ph) * 0.9;
        yaw = Math.atan2(b.v.x, b.v.z); pitch = -0.3;
        if (b.t > 9) b.mode = 'gone';
      } else if (b.mode === 'circle') {
        const c = b.circle, a = c.ph + t * c.w;
        b.p.set(c.cx + Math.cos(a) * c.r, c.cy + Math.sin(t + c.ph) * 1.5, c.cz + Math.sin(a) * c.r);
        yaw = Math.atan2(-Math.sin(a), Math.cos(a));
        flap = Math.sin(t * 12 + b.ph) > 0.3 ? Math.sin(t * 18 + b.ph) * 0.8 : 0.1;
      } else scale = 0;
      this.e.set(pitch, yaw, 0, 'YXZ');
      this.q.setFromEuler(this.e);
      this.m4.compose(b.p, this.q, s.set(scale, scale, scale));
      this.body.setMatrixAt(i, this.m4);
      this.q2.setFromAxisAngle(new THREE.Vector3(0, 0, 1), -flap);
      this.m4.compose(b.p, this.q.clone().multiply(this.q2), s);
      this.wl.setMatrixAt(i, this.m4);
      this.q2.setFromAxisAngle(new THREE.Vector3(0, 0, 1), flap);
      this.m4.compose(b.p, this.q.clone().multiply(this.q2), s);
      this.wr.setMatrixAt(i, this.m4);
    }
    this.body.instanceMatrix.needsUpdate = this.wl.instanceMatrix.needsUpdate = this.wr.instanceMatrix.needsUpdate = true;
    return chirp;
  }
}

// ---------------- BUTTERFLIES (instanced) ----------------
class Butterflies {
  constructor(scene, centers) {
    this.n = centers.length;
    const wing = (sign) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.12, sign * 0.28, 0, 0.2, sign * 0.22, 0, -0.18, 0, 0, 0.12, sign * 0.22, 0, -0.18, 0, 0, -0.1], 3));
      g.computeVertexNormals();
      return colored(g, 0xffffff);
    };
    this.wl = new THREE.InstancedMesh(wing(-1), new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), this.n);
    this.wr = new THREE.InstancedMesh(wing(1), this.wl.material, this.n);
    const cols = [0xff7ab8, 0xffd23f, 0x8ad6ff, 0xffffff, 0xff9a3c, 0xc79bff];
    const c = new THREE.Color();
    this.c = centers;
    this.ph = centers.map(() => rand() * 10);
    for (let i = 0; i < this.n; i++) { c.set(cols[i % cols.length]); this.wl.setColorAt(i, c); this.wr.setColorAt(i, c); }
    this.wl.frustumCulled = this.wr.frustumCulled = false;
    scene.add(this.wl, this.wr);
    this.m4 = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.q2 = new THREE.Quaternion(); this.e = new THREE.Euler(); this.p = V();
  }
  update(t, cam) {
    const s = new THREE.Vector3(1.4, 1.4, 1.4), z = new THREE.Vector3(0, 0, 1);
    for (let i = 0; i < this.n; i++) {
      const c = this.c[i], ph = this.ph[i];
      this.p.set(c.x + Math.sin(t * 0.7 + ph) * 1.6, c.y + 0.9 + Math.sin(t * 1.9 + ph) * 0.5, c.z + Math.cos(t * 0.53 + ph) * 1.6);
      const yaw = Math.atan2(Math.cos(t * 0.7 + ph), -Math.sin(t * 0.53 + ph));
      this.e.set(0, yaw, 0); this.q.setFromEuler(this.e);
      const flap = Math.sin(t * 16 + ph) * 1.1;
      this.q2.setFromAxisAngle(z, -flap); this.m4.compose(this.p, this.q.clone().multiply(this.q2), s); this.wl.setMatrixAt(i, this.m4);
      this.q2.setFromAxisAngle(z, flap); this.m4.compose(this.p, this.q.clone().multiply(this.q2), s); this.wr.setMatrixAt(i, this.m4);
    }
    this.wl.instanceMatrix.needsUpdate = this.wr.instanceMatrix.needsUpdate = true;
  }
}

// ---------------- ANIMATED MODEL ANIMALS ----------------
const SCALE = { pirate: 1.15, ghost_skull: 1.1, jelly_flyer: 0.7, blob_bird: 0.32, chest: 1.6, dragon: 1.9, dragon_whelp: 0.9, trex: 0.42, triceratops: 0.4, raptor: 0.36, wyvern: 1.35, bat: 0.34, fox: 0.4, deer: 0.45, frog: 0.55, crab: 0.55, fish: 2.0 };

class Critter {
  constructor(scene, name, tint, scale = 1) {
    this.g = new THREE.Group();
    const m = spawn(name, tint);
    this.ok = !!m;
    if (m) {
      m.root.scale.setScalar(SCALE[name] * scale);
      this.g.add(m.root);
      this.mixer = m.mixer; this.play = m.play; this.clips = m.clips;
    } else {
      this.play = () => {};
    }
    scene.add(this.g);
    this.alwaysOn = false;
  }
  tick(dt) { if (this.mixer) this.mixer.update(dt); }
  face(dx, dz, dt, k = 4) {
    const want = Math.atan2(dx, dz);
    let d = want - this.g.rotation.y;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    this.g.rotation.y += d * Math.min(1, dt * k);
  }
}

// stands, grazes and strolls around a home spot
class Grazer extends Critter {
  constructor(scene, track, name, x, z, opts = {}) {
    super(scene, name, opts.tint, opts.scale || 1);
    this.track = track; this.home = new THREE.Vector3(x, 0, z);
    this.r = opts.r ?? 6; this.speed = opts.speed ?? 1.2;
    this.idle = opts.idle || ['Idle', 'Eating', 'Idle_2'];
    this.walk = opts.walk || 'Walk';
    this.state = 'idle'; this.timer = R(1, 5); this.target = new THREE.Vector3(x, 0, z);
    this.g.position.set(x, track.surfaceAt(x, z), z);
    this.g.rotation.y = rand() * 6.28;
    this.pickIdle();
  }
  pickIdle() {
    const opts = this.idle.filter((n) => this.clips && this.clips[n]);
    this.play(opts.length ? opts[Math.floor(rand() * opts.length)] : 'Idle');
  }
  update(t, dt) {
    this.timer -= dt;
    if (this.state === 'idle' && this.timer < 0) {
      this.state = 'walk'; this.timer = R(4, 9);
      const a = rand() * 6.28, r = rand() * this.r;
      this.target.set(this.home.x + Math.cos(a) * r, 0, this.home.z + Math.sin(a) * r);
      this.play(this.walk);
    } else if (this.state === 'walk') {
      const dx = this.target.x - this.g.position.x, dz = this.target.z - this.g.position.z, d = Math.hypot(dx, dz);
      if (d < 0.6 || this.timer < 0) { this.state = 'idle'; this.timer = R(3, 8); this.pickIdle(); }
      else {
        this.face(dx, dz, dt, 3);
        const step = this.speed * dt;
        this.g.position.x += Math.sin(this.g.rotation.y) * step;
        this.g.position.z += Math.cos(this.g.rotation.y) * step;
      }
    }
    this.g.position.y = this.track.surfaceAt(this.g.position.x, this.g.position.z);
    this.tick(dt);
  }
}

// waits beside the track, then races the train
class Runner extends Critter {
  constructor(scene, track, name, s, side, off, opts = {}) {
    super(scene, name, opts.tint, opts.scale || 1);
    this.track = track; this.s0 = s; this.s = s; this.side = side; this.off = off;
    this.run = opts.run || 'Gallop'; this.idleClip = opts.idle || 'Idle';
    this.maxRun = opts.maxRun || 80; this.minV = opts.minV || 5; this.maxV = opts.maxV || 13;
    this.cycle = opts.cycle || 6; // metres per animation loop
    this.f = F(); this.mode = 'idle'; this.dist = 0;
    this.play(this.idleClip);
  }
  update(t, dt, cam, train) {
    const tr = this.track;
    const ahead = ((this.s - train.s) % tr.L + tr.L) % tr.L;
    if (this.mode === 'idle' && ahead < 28 && ahead > 5) { this.mode = 'run'; this.dist = 0; this.started = true; this.play(this.run, 0.2); }
    let v = 0;
    if (this.mode === 'run') {
      v = clamp(train.v * 1.02, this.minV, this.maxV);
      this.s += v * dt; this.dist += v * dt;
      if (this.dist > this.maxRun || tr.tunnel[tr.idx(this.s)]) { this.mode = 'done'; this.play(this.idleClip, 0.5); }
      const clip = this.clips && this.clips[this.run];
      if (clip) this.play(this.run, 0.2, clamp(v / this.cycle * clip.duration, 0.5, 2.2));
    }
    tr.frame(this.s, this.f);
    const x = this.f.p.x + this.f.r.x * this.side * this.off, z = this.f.p.z + this.f.r.z * this.side * this.off;
    this.g.position.set(x, tr.surfaceAt(x, z), z);
    if (this.mode === 'run') this.g.rotation.y = Math.atan2(this.f.t.x, this.f.t.z);
    else if (this.mode === 'idle') this.face(-this.f.r.x * this.side, -this.f.r.z * this.side, dt, 1);
    this.tick(dt);
  }
  reset() { this.s = this.s0; this.mode = 'idle'; this.play(this.idleClip); }
}

// a T-rex that turns to the train and roars
class Roarer extends Critter {
  constructor(scene, track, x, z) {
    super(scene, 'trex');
    this.track = track; this.home = new THREE.Vector3(x, 0, z);
    this.g.position.set(x, track.surfaceAt(x, z), z);
    this.s = track.sOf(x, z); this.mode = 'idle'; this.timer = 0;
    this.play('Idle');
  }
  update(t, dt, cam, train) {
    const tr = this.track;
    const ahead = ((this.s - train.s) % tr.L + tr.L) % tr.L;
    if (this.mode === 'idle' && ahead < 45 && ahead > 8) { this.mode = 'roar'; this.timer = 0; this.play('Attack', 0.25); this.roared = true; }
    if (this.mode === 'roar') {
      this.timer += dt;
      this.face(cam.x - this.g.position.x, cam.z - this.g.position.z, dt, 3);
      if (this.timer > 2.6) { this.mode = 'after'; this.play('Idle', 0.5); }
    } else if (this.mode === 'after') this.face(cam.x - this.g.position.x, cam.z - this.g.position.z, dt, 1.5);
    else this.g.rotation.y += Math.sin(t * 0.3) * dt * 0.2;
    this.tick(dt);
  }
  reset() { this.mode = 'idle'; this.play('Idle'); }
}

// pterodactyls: orbit, fly beside the train, then return
class Flyer extends Critter {
  constructor(scene, tint, orbit, scale = 1, name = 'wyvern') {
    super(scene, name, tint, scale);
    this.o = orbit; this.mode = 'orbit'; this.prev = V(); this.tmp = V(); this.alwaysOn = true;
    this.isDragon = name === 'dragon' || name === 'dragon_whelp';
    this.flyClip = name === 'bat' ? 'Bat_Flying' : this.isDragon ? 'Flying_Idle' : 'Dragon_Flying';
    this.fastClip = this.isDragon ? 'Fast_Flying' : this.flyClip;
    if (this.clips && this.clips.Flying_Idle) { this.flyClip = 'Flying_Idle'; this.fastClip = this.clips.Fast_Flying ? 'Fast_Flying' : 'Flying_Idle'; }
    this.play(this.flyClip);
    this.orbitPos(0, this.g.position);
  }
  orbitPos(t, out) {
    const o = this.o, a = o.ph + t * o.w;
    return out.set(o.x + Math.cos(a) * o.r, o.y + Math.sin(t * 0.4 + o.ph) * 3, o.z + Math.sin(a) * o.r);
  }
  update(t, dt, cam, train) {
    const target = this.tmp;
    if (this.mode === 'escort' && !this.fastOn) { this.fastOn = true; this.play(this.fastClip, 0.3); }
    if (this.mode !== 'escort' && this.fastOn) { this.fastOn = false; this.play(this.flyClip, 0.5); }
    if (this.mode === 'escort') {
      this.escortT += dt;
      const f = train.front;
      target.copy(f.p).addScaledVector(f.r, this.side * 7.5).addScaledVector(f.u, 4 + Math.sin(t * 1.3)).addScaledVector(f.t, 4 + Math.sin(t * 0.7) * 2.5);
      if (this.escortT > 9) this.mode = 'leave';
      this.g.position.lerp(target, 1 - Math.exp(-dt * 2.2));
    } else if (this.mode === 'leave') {
      this.orbitPos(t, target);
      this.g.position.lerp(target, 1 - Math.exp(-dt * 0.5));
      if (this.g.position.distanceTo(target) < 3) this.mode = 'orbit';
    } else {
      this.orbitPos(t, target);
      this.g.position.copy(target);
    }
    const vel = target.copy(this.g.position).sub(this.prev);
    if (vel.lengthSq() > 1e-6) {
      const yaw = Math.atan2(vel.x, vel.z);
      let d = yaw - this.g.rotation.y;
      while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
      this.g.rotation.y += d * Math.min(1, dt * 5);
      this.g.rotation.z = clamp(-d * 2, -0.5, 0.5);
    }
    this.prev.copy(this.g.position);
    this.tick(dt);
  }
}

// crabs scuttle on the beach and dance when the train passes
class Crab extends Critter {
  constructor(scene, track, x, z) {
    super(scene, 'crab');
    this.track = track; this.home = new THREE.Vector3(x, 0, z); this.ph = rand() * 6;
    this.g.position.set(x, track.surfaceAt(x, z), z);
    this.g.rotation.y = rand() * 6.28; this.mode = '';
  }
  update(t, dt, cam) {
    const d = this.g.position.distanceTo(cam);
    const want = d < 22 ? 'Dance' : 'Walk';
    if (want !== this.mode) { this.mode = want; this.play(want, 0.3); }
    if (want === 'Walk') {
      const k = Math.sin(t * 0.5 + this.ph) * 2.2;
      const sx = Math.cos(this.g.rotation.y), sz = -Math.sin(this.g.rotation.y);
      this.g.position.x = this.home.x + sx * k; this.g.position.z = this.home.z + sz * k;
      this.g.position.y = this.track.surfaceAt(this.g.position.x, this.g.position.z);
    } else this.face(cam.x - this.g.position.x, cam.z - this.g.position.z, dt, 2);
    this.tick(dt);
  }
}

// frogs sit by the water and hop now and then
class Frog extends Critter {
  constructor(scene, track, x, z) {
    super(scene, 'frog');
    this.track = track; this.g.position.set(x, track.surfaceAt(x, z) + 0.05, z);
    this.g.rotation.y = rand() * 6.28; this.timer = R(1, 6); this.play('Frog_Idle');
  }
  update(t, dt, cam) {
    this.timer -= dt;
    if (this.timer < 0) { this.timer = R(2.5, 6); this.play('Frog_Jump', 0.1); this.hop = 0.9; }
    if (this.hop > 0) {
      this.hop -= dt;
      const step = dt * 1.6;
      this.g.position.x += Math.sin(this.g.rotation.y) * step; this.g.position.z += Math.cos(this.g.rotation.y) * step;
      if (this.hop <= 0) { this.play('Frog_Idle', 0.2); this.g.rotation.y += R(-1.5, 1.5); }
    }
    this.tick(dt);
  }
}

// fish leap out of the water in arcs
class Fish extends Critter {
  constructor(scene, x, z, y) {
    super(scene, 'fish');
    this.c = new THREE.Vector3(x, y, z); this.timer = R(0, 4); this.jump = -1; this.dir = rand() * 6.28;
    if (this.g.children[0]) this.g.children[0].visible = false;
  }
  update(t, dt) {
    if (this.jump < 0) {
      this.timer -= dt; this.g.children[0] && (this.g.children[0].visible = false);
      if (this.timer < 0) { this.jump = 0; this.dir = rand() * 6.28; this.splash = true; }
    } else {
      this.jump += dt / 1.1;
      const k = this.jump;
      if (this.g.children[0]) this.g.children[0].visible = true;
      this.g.position.set(this.c.x + Math.sin(this.dir) * (k - 0.5) * 4, this.c.y + Math.sin(k * Math.PI) * 2.6, this.c.z + Math.cos(this.dir) * (k - 0.5) * 4);
      this.g.rotation.set(-Math.cos(k * Math.PI) * 1.1, this.dir, 0, 'YXZ');
      if (k >= 1) { this.jump = -1; this.timer = R(2, 7); }
    }
  }
}

// dragon fire: a cone of glowing puffs
class FireBreath {
  constructor(scene) {
    this.n = 90;
    this.mesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.5, 0), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, transparent: true, opacity: 0.9, depthWrite: false }), this.n);
    this.mesh.frustumCulled = false; scene.add(this.mesh);
    this.p = Array.from({ length: this.n }, () => ({ p: V(), v: V(), life: 0 }));
    this.next = 0; this.acc = 0;
    this.m4 = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.s = V(); this.c = new THREE.Color();
    for (let i = 0; i < this.n; i++) { this.mesh.setColorAt(i, this.c.set(0xffaa30)); this.mesh.setMatrixAt(i, this.m4.makeScale(0, 0, 0)); }
  }
  update(dt, emit, from, dir) {
    if (emit) {
      this.acc += dt * 70;
      while (this.acc > 1) {
        this.acc--;
        const q = this.p[this.next]; this.next = (this.next + 1) % this.n;
        q.p.copy(from); q.v.copy(dir).multiplyScalar(14 + rand() * 6).add(V().set(R(-2, 2), R(-1.5, 2), R(-2, 2)));
        q.life = 0.7 + rand() * 0.3;
      }
    }
    for (let i = 0; i < this.n; i++) {
      const q = this.p[i];
      if (q.life > 0) { q.life -= dt; q.p.addScaledVector(q.v, dt); q.v.multiplyScalar(1 - dt * 1.2); q.v.y += dt * 3; }
      const k = Math.max(0, q.life);
      const sz = q.life > 0 ? 0.4 + (1 - k) * 2.2 : 0;
      this.m4.compose(q.p, this.q, this.s.set(sz, sz, sz));
      this.mesh.setMatrixAt(i, this.m4);
      this.mesh.setColorAt(i, this.c.setRGB(1, 0.35 + k * 0.6, k * 0.35));
    }
    this.mesh.instanceMatrix.needsUpdate = true; this.mesh.instanceColor.needsUpdate = true;
  }
}

export class Zoo {
  constructor(scene, track) {
    this.track = track;
    this.scene = scene;
    this.list = [];
    this.hints = [];
    const f = F();
    const nearS = (x, z) => track.sOf(x, z);
    const sideOf = (s, x, z) => { track.frame(s, f); return (x - f.p.x) * f.r.x + (z - f.p.z) * f.r.z > 0 ? 'right' : 'left'; };
    const beside = (x, z, side, off, along = 0) => {
      track.frame(nearS(x, z) + along, f);
      return [f.p.x + f.r.x * side * off, f.p.z + f.r.z * side * off];
    };
    const hint = (x, z, text, lead = 45, key) => this.hints.push({ s: nearS(x, z) - lead, text, key });
    const look = (x, z, tx, tz, what, lead = 45) => { const s = nearS(x, z); this.hints.push({ s: s - lead, text: `Look ${sideOf(s, tx, tz)}! ${what}` }); };
    const add = (a) => { if (a.ok) this.list.push(a); return a; };

    // --- dino valley (south-east ridge) ---
    add(new Grazer(scene, track, 'triceratops', VALLEY.x - 8, VALLEY.z + 6, { r: 14, speed: 1.1, idle: ['Idle'] }));
    add(new Grazer(scene, track, 'triceratops', VALLEY.x + 6, VALLEY.z - 10, { r: 14, speed: 1.1, idle: ['Idle'], scale: 0.8 }));
    add(new Grazer(scene, track, 'triceratops', VALLEY.x + 14, VALLEY.z + 14, { r: 10, speed: 1, idle: ['Idle'], scale: 0.55 }));
    add(new Grazer(scene, track, 'trex', VALLEY.x - 20, VALLEY.z - 20, { r: 26, speed: 2.2, idle: ['Idle'] }));
    look(VALLEY.x - 55, VALLEY.z + 10, VALLEY.x, VALLEY.z, 'Dinosaur valley!', 50);

    // --- dino plains: herd + a roaring T-rex right by the track ---
    for (let k = 0; k < 4; k++) add(new Grazer(scene, track, 'triceratops', PLAINS.x + R(-25, 25), PLAINS.z + 30 + R(-10, 10), { r: 16, speed: 1, idle: ['Idle'], scale: k === 3 ? 0.55 : R(0.8, 1) }));
    {
      const s = nearS(166, 225);
      const side = sideOf(s, PLAINS.x, PLAINS.z) === 'right' ? 1 : -1;
      const [x, z] = beside(166, 225, side, 15);
      add(new Roarer(scene, track, x, z));
      hint(166, 225, 'T-REX! Hold on tight!', 40, 'trex');
    }
    {
      const [x, z] = beside(VALLEY.x - 60, VALLEY.z + 40, -1, 18);
      add(new Roarer(scene, track, x, z));
    }

    // --- raptors racing at the ruins and in the jungle ---
    this.runners = [];
    for (let k = 0; k < 3; k++) this.runners.push(add(new Runner(scene, track, 'raptor', nearS(498, 576) + k * 4, k % 2 ? 1 : -1, 4.5 + k * 1.5, { run: 'Velociraptor_Run', idle: 'Velociraptor_Idle', cycle: 5, maxRun: 110, maxV: 15 })));
    hint(498, 576, 'Raptors! They are racing you!', 20, 'raptor');
    add(new Grazer(scene, track, 'raptor', RUINS.x - 18, RUINS.z + 2, { r: 3, idle: ['Velociraptor_Idle'], walk: 'Velociraptor_Walk' }));
    this.runners.push(add(new Runner(scene, track, 'raptor', nearS(48, -82) - 10, -1, 5, { run: 'Velociraptor_Run', idle: 'Velociraptor_Idle', cycle: 5, maxRun: 70 })));

    // --- foxes ---
    for (const [x, z, side] of [[82, 124, 1], [120, -36, -1], [-188, 44, 1], [58, 172, -1]]) {
      this.runners.push(add(new Runner(scene, track, 'fox', nearS(x, z), side, 4, { run: 'Gallop', idle: 'Idle', cycle: 3.2, maxRun: 70, maxV: 12 })));
    }

    // --- deer ---
    for (const [x, z, side, off] of [[80, 198, -1, 13], [96, 352, 1, 12], [-82, 188, -1, 12], [-230, -22, 1, 14], [100, -62, 1, 12], [LAKE.x + 40, LAKE.z + 30, 0, 0]]) {
      const [dx, dz] = off ? beside(x, z, side, off) : [x, z];
      add(new Grazer(scene, track, 'deer', dx, dz, { r: 5, speed: 1, idle: ['Eating', 'Idle', 'Idle_Headlow'] }));
    }
    look(90, 330, 112, 340, 'A river in the canyon!', 30);

    // --- pterodactyls ---
    this.pteros = [
      add(new Flyer(scene, 'wyvern', { x: 140, z: 450, y: -7, r: 30, w: 0.22, ph: 0 })),
      add(new Flyer(scene, 'ptero2', { x: 120, z: 455, y: -10, r: 36, w: -0.17, ph: 2 }, 0.9)),
      add(new Flyer(scene, 'dragonGreen', { x: VOLCANO.x, z: VOLCANO.z, y: 105, r: 60, w: 0.13, ph: 1 }, 1, 'dragon')),
      add(new Flyer(scene, 'dragonRed', { x: VOLCANO.x, z: VOLCANO.z, y: 60, r: 115, w: -0.09, ph: 3 }, 1, 'dragon')),
      add(new Flyer(scene, 'ptero2', { x: LAKE.x, z: LAKE.z, y: 26, r: 40, w: 0.18, ph: 0 })),
      add(new Flyer(scene, 'ptero3', { x: VALLEY.x - 20, z: VALLEY.z, y: 30, r: 45, w: -0.15, ph: 2 })),
      add(new Flyer(scene, 'wyvern', { x: HELIX.x - 20, z: HELIX.z + 10, y: 34, r: 50, w: 0.13, ph: 4 })),
    ];
    hint(128, 420, 'Look down! Pterodactyls in the gorge!', 30);
    look(498, 360, VOLCANO.x, VOLCANO.z, 'The volcano!', 30);
    // baby dragons playing round the temple top, and a big dragon that flies with the train
    for (let k = 0; k < 3; k++) add(new Flyer(scene, k % 2 ? 'whelpBlue' : 'whelpPurple', { x: RUINS.x - 18, z: RUINS.z, y: 32 + k * 2, r: 9 + k * 3, w: 0.5 - k * 0.35, ph: k * 2 }, 1, 'dragon_whelp'));
    look(498, 576, RUINS.x - 18, RUINS.z, 'Baby dragons on the temple!', 40);
    this.fire = new FireBreath(scene);
    this.escorts = [
      { s: nearS(470, 324), p: this.pteros[3], side: -1, done: false, dragon: true },
      { s: nearS(150, 484), p: this.pteros[0], side: 1, done: false },
      { s: nearS(-74, -110), p: this.pteros[4], side: -1, done: false },
    ];
    for (const e of this.escorts) this.hints.push({ s: e.s + 6, text: e.dragon ? 'A DRAGON is flying with you!' : 'A pterodactyl is flying with you!', key: 'escort' });

    // --- bats around the cave mouths ---
    for (let k = 0; k < 7; k++) add(new Flyer(scene, null, { x: CAVE.x + 26, z: CAVE.z + 14, y: 12 + k, r: 9 + k * 1.5, w: 0.9 + k * 0.1, ph: k }, 1, 'bat')).alwaysOn = false;
    for (let k = 0; k < 4; k++) add(new Flyer(scene, null, { x: -100, z: 64, y: 10 + k, r: 8 + k * 2, w: -1 - k * 0.1, ph: k }, 1, 'bat')).alwaysOn = false;
    hint(258, 282, 'Into the bat cave!', 30);

    // --- crabs on the beach, fish by the pier and in the lakes ---
    for (let k = 0; k < 9; k++) {
      const x = 240 + k * 26 + R(-5, 5), z = shoreZ(x) - R(6, 14);
      const n = track.nearest(x, z); if (n && n.d < 3) continue;
      add(new Crab(scene, track, x, z));
    }
    hint(270, 620, 'Crabs on the beach!', 20);
    this.fish = [];
    for (let k = 0; k < 10; k++) this.fish.push(add(new Fish(scene, R(330, 470), R(690, 760), SEA_Y)));
    for (let k = 0; k < 4; k++) this.fish.push(add(new Fish(scene, LAKE.x + R(-25, 25), LAKE.z + R(-25, 25), LAKE.y)));
    for (let k = 0; k < 3; k++) this.fish.push(add(new Fish(scene, LAGOON.x + R(-15, 15), LAGOON.z + R(-15, 15), LAGOON.y)));
    hint(332, 678, 'Out over the sea! Watch for jumping fish!', 25);
    for (let k = 0; k < 6; k++) { const [x, z] = [113 + R(-3, 3), 260 + k * 30]; add(new Frog(scene, track, x - 6, z)); }
    for (let k = 0; k < 5; k++) { const a = rand() * 6.28; add(new Frog(scene, track, LAGOON.x + Math.cos(a) * (LAGOON.r + 2), LAGOON.z + Math.sin(a) * (LAGOON.r + 2))); }
    for (let k = 0; k < 4; k++) { const a = rand() * 6.28; add(new Frog(scene, track, LAKE.x + Math.cos(a) * (LAKE.r + 1), LAKE.z + Math.sin(a) * (LAKE.r + 1))); }
    hint(-172, 130, 'Under the track! Duck!', 25);
    look(-274, 62, LAGOON.x, LAGOON.z, 'The hidden lagoon!', 30);

    // --- birds ---
    this.birds = new Birds(scene, 130);
    for (let k = 0; k < 14; k++) {
      const i = Math.floor(((k + 0.5) / 14) * track.N);
      if (track.tunnel[i]) continue;
      track.frame(i * track.ds, f);
      const side = k % 2 ? 1 : -1;
      const x = f.p.x + f.r.x * side * 7, z = f.p.z + f.r.z * side * 7;
      const y = track.surfaceAt(x, z);
      if (f.p.y - y > 5) continue;
      this.birds.perchFlock(x, y, z, f.r.clone().multiplyScalar(side), 7);
    }
    this.birds.circleFlock(VALLEY.x, 22, VALLEY.z, 30, 8);
    this.birds.circleFlock(HELIX.x, 46, HELIX.z, 24, 8);
    this.birds.circleFlock(360, 16, 690, 40, 10);
    this.birds.circleFlock(LAGOON.x, 18, LAGOON.z, 26, 8);

    // --- butterflies near flowers ---
    const centers = [];
    for (let k = 0; k < 70; k++) {
      const i = Math.floor(rand() * track.N);
      if (track.tunnel[i]) continue;
      track.frame(i * track.ds, f);
      const side = rand() < 0.5 ? -1 : 1, off = R(2.5, 6);
      const x = f.p.x + f.r.x * off * side, z = f.p.z + f.r.z * off * side;
      const y = track.surfaceAt(x, z);
      if (f.p.y - y > 4) continue;
      centers.push(new THREE.Vector3(x, y, z));
    }
    this.butterflies = new Butterflies(scene, centers);
  }

  update(t, dt, cam, train) {
    const tr = this.track;
    for (const e of this.escorts) {
      const ahead = ((e.s - train.s) % tr.L + tr.L) % tr.L;
      if (!e.done && ahead < 12) { e.done = true; e.p.mode = 'escort'; e.p.escortT = 0; e.p.side = e.side; this.escorted = true; }
    }
    let foxRun = false, roar = false, splash = false, raptor = false;
    for (const a of this.list) {
      const d = a.g.position.distanceTo(cam);
      const far = !a.alwaysOn && d > 160;
      if (a instanceof Fish) { if (d < 160) a.update(t, dt); if (a.splash) { a.splash = false; if (d < 45) splash = true; } continue; }
      a.g.visible = !far || a.alwaysOn;
      if (!far || (a.alwaysOn && d < 400)) a.update(t, dt, cam, train, tr);
      if (a.started) { a.started = false; foxRun = true; }
      if (a.roared) { a.roared = false; roar = true; }
    }
    // the escorting dragon breathes fire ahead of the train
    let fire = false;
    const dg = this.escorts[0].p;
    let emit = false;
    if (dg && dg.mode === 'escort' && dg.escortT > 3 && dg.escortT < 6.2) {
      emit = true;
      if (!this.fireOn) { this.fireOn = true; fire = true; }
      const fwd = V().set(Math.sin(dg.g.rotation.y), -0.15, Math.cos(dg.g.rotation.y)).normalize();
      this._from = (this._from || V()).copy(dg.g.position).addScaledVector(fwd, 2.4).add(V().set(0, 3.4, 0));
      this._dir = fwd;
    } else this.fireOn = false;
    if (this._from) this.fire.update(dt, emit, this._from, this._dir);
    const chirp = this.birds.update(t, dt, cam);
    this.butterflies.update(t, cam);
    return { chirp, foxRun, roar, splash, raptor, fire };
  }
  reset() {
    this.escorted = false;
    for (const e of this.escorts) e.done = false;
    for (const a of this.list) if (a.reset) a.reset();
    for (const b of this.birds.b) if (b.mode === 'fly' || b.mode === 'gone') { b.mode = 'perch'; b.p.copy(b.home); }
    for (const p of this.pteros) if (p.mode !== 'orbit') p.mode = 'leave';
  }
}

export { Critter, Grazer, Runner, Roarer, Flyer, Crab, Frog, Fish, Birds, Butterflies, FireBreath, SCALE };
