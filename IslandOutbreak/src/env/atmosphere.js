// Sun disc with a soft halo, and subtle light shafts slanting down through the haze.
// The shafts are a handful of additive ribbons scattered around the camera, lined up with the sun
// and turned to face the viewer; each fades in and out on its own so they never pop.
// Medium and High only; they show by day and at sunset and fade under heavy cloud.
import * as THREE from 'three';
import { zoneWeights } from '../island/zones.js';
// under a canopy the sun comes down in more and brighter shafts: how much each zone has (the rest, open ground, few)
export const SHAFTS = { forest: { jungle: 1, pine: 0.85, wild: 0.5, farm: 0.15, coast: 0.3, dry: 0.1, city: 0.15, ash: 0.35 }, boost: 1.5 };

function radialTex(stops) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const c = cv.getContext('2d'), g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [o, col] of stops) g.addColorStop(o, col);
  c.fillStyle = g; c.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function shaftTex() {
  const cv = document.createElement('canvas'); cv.width = 64; cv.height = 256;
  const c = cv.getContext('2d');
  for (let y = 0; y < 256; y++) {
    const v = y / 255, a = Math.pow(1 - v, 1.2) * Math.min(1, v * 6); // bright up high, gone at the ground
    const g = c.createLinearGradient(0, 0, 64, 0);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, `rgba(255,255,255,${a})`); g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; c.fillRect(0, y, 64, 1);
  }
  return new THREE.CanvasTexture(cv);
}

export class Atmosphere {
  constructor(scene, gfx) {
    this.sun = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTex([[0, 'rgba(255,255,245,1)'], [0.12, 'rgba(255,250,225,1)'], [0.2, 'rgba(255,230,170,0.5)'], [0.5, 'rgba(255,200,130,0.12)'], [1, 'rgba(255,180,120,0)']]), blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true }));
    this.sun.scale.set(420, 420, 1); this.sun.renderOrder = -9; scene.add(this.sun);
    this.shafts = [];
    const n = gfx.shafts ? (gfx.level === 'high' ? 8 : 5) : 0; // all of them under a canopy, about half in the open (SHAFTS)
    if (n) {
      const geo = new THREE.PlaneGeometry(1, 1); geo.translate(0, 0.5, 0); // origin at the bottom end
      const tex = shaftTex();
      for (let k = 0; k < n; k++) {
        const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, color: 0xfff0c8, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide }));
        m.matrixAutoUpdate = false; m.frustumCulled = false; m.renderOrder = 3;
        m.userData = { life: 0, age: 1, w: 2, len: 30, p: new THREE.Vector3(), seed: Math.random() };
        scene.add(m); this.shafts.push(m);
      }
    }
    this._b = { x: new THREE.Vector3(), y: new THREE.Vector3(), z: new THREE.Vector3(), m: new THREE.Matrix4() };
    this._zw = {}; this.forest = 0;
  }
  // dn: the DayNight; ground(x, z) for heights; haze: how much haze shows the beams (weather)
  update(dt, cam, camDir, dn, ground, haze = 1) {
    const sunDir = this._b.y.copy(dn.sunOff).normalize();
    const day = dn.sunUp, oc = dn.wx.overcast;
    // the sun sits on the sky in the light's direction; by night it is gone (the moon takes over)
    this.sun.position.copy(cam).addScaledVector(sunDir, 1500);
    this.sun.material.color.copy(dn.sun.color);
    this.sun.material.opacity = Math.max(0, day * 1.4 - 0.4) * (1 - oc * 0.9);
    this.sun.visible = this.sun.material.opacity > 0.01 && sunDir.y > -0.05;
    // light shafts
    const zw = zoneWeights(cam.x, cam.z, this._zw); let forest = 0;
    for (const id in SHAFTS.forest) forest += (zw[id] || 0) * SHAFTS.forest[id];
    this.forest += (forest - this.forest) * Math.min(1, dt * 0.5); // eases as the player walks from one zone to the next
    const strength = Math.max(0, day * 1.3 - 0.3) * (1 - oc * 0.85) * haze * (0.55 + this.forest * SHAFTS.boost);
    const shown = Math.ceil(this.shafts.length * (0.45 + 0.55 * this.forest));
    for (let i = 0; i < this.shafts.length; i++) {
      const s = this.shafts[i], u = s.userData;
      if (i >= shown && u.age >= u.life) { s.visible = false; continue; } // a beam past the zone's count ends its life and rests
      u.age += dt;
      if (u.age >= u.life) { // a new beam somewhere ahead of the camera
        const a = Math.atan2(camDir.x, camDir.z) + (Math.random() - 0.5) * 2.2, d = 9 + Math.random() * 32;
        u.p.set(cam.x + Math.sin(a) * d, 0, cam.z + Math.cos(a) * d); u.p.y = ground(u.p.x, u.p.z) - 0.5;
        u.life = 7 + Math.random() * 8; u.age = 0; u.w = (1.2 + Math.random() * 2.6) * (1 - this.forest * 0.35); u.len = 26 + Math.random() * 16; // narrower through gaps in a canopy
      }
      const f = Math.sin((u.age / u.life) * Math.PI);
      const d = Math.hypot(u.p.x - cam.x, u.p.z - cam.z);
      s.material.opacity = strength * f * 0.085 * Math.min(1, d / 8);
      s.material.color.copy(dn.sun.color).lerp(new THREE.Color(1, 1, 1), 0.3);
      s.visible = s.material.opacity > 0.002;
      if (!s.visible) continue;
      // basis: y along the sun ray, x across it facing the camera
      const B = this._b, toCam = B.z.subVectors(cam, u.p);
      B.x.crossVectors(sunDir, toCam).normalize(); B.z.crossVectors(B.x, sunDir).normalize();
      B.m.makeBasis(B.x.multiplyScalar(u.w), B.y.clone().multiplyScalar(u.len), B.z).setPosition(u.p);
      s.matrix.copy(B.m); s.matrixWorldNeedsUpdate = true;
      B.y.copy(dn.sunOff).normalize();
    }
  }
}
