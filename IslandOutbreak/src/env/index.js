// The island environment in one place: abandoned props, lamps and fires, weather, wind, sun and
// light shafts. main.js builds it once after the island and calls update() every frame.
// It reads the game (camera, player position, whether the player is indoors, wave number) but
// never changes gameplay: no collisions, no zombie or wave rules, no damage.
import * as THREE from 'three';
import { MAT } from '../island/util.js';
import { plants } from '../island/world.js';
import { buildProps } from './props.js';
import { EnvLights } from './lights.js';
import { Weather, pickWeather } from './weather.js';
import { Atmosphere } from './atmosphere.js';
import { LightBeams } from './beams.js';
import { WIND, addWind, updateWind } from './wind.js';

export { pickWeather, WIND };

// trees and bushes that grew right where a prop now stands (a cabin, a truck, a tent) are taken
// out, so nothing pokes through a roof; their instances are just scaled to nothing, and their trunks stop being solid
// (solids), or an unseen trunk would stand in a field or a cabin
export function clearTrees(meshes, taken, solids = null) {
  const cell = 16, grid = new Map(), key = (i, j) => i * 100003 + j;
  for (const t of taken) {
    if (t.r < 0.9) continue; // small things can sit under a tree
    const i0 = Math.floor((t.x - t.r - 3) / cell), i1 = Math.floor((t.x + t.r + 3) / cell), j0 = Math.floor((t.z - t.r - 3) / cell), j1 = Math.floor((t.z + t.r + 3) / cell);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const k = key(i, j); let a = grid.get(k); if (!a) grid.set(k, (a = [])); a.push(t); }
  }
  const m = new THREE.Matrix4(), zero = new THREE.Matrix4().makeScale(0, 0, 0);
  let n = 0;
  for (const mesh of meshes) {
    if (!mesh.isInstancedMesh || (mesh.userData.lod !== 'hi' && mesh.userData.lod !== 'lo' && mesh.userData.lod !== 'far')) continue;
    let hit = false;
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i, m);
      const x = m.elements[12], z = m.elements[14], list = grid.get(key(Math.floor(x / cell), Math.floor(z / cell)));
      if (list && list.some((t) => Math.hypot(t.x - x, t.z - z) < t.r + 1.6)) { mesh.setMatrixAt(i, zero); hit = true; n++; if (solids) solids.removeTreeAt(x, z); }
    }
    if (hit) mesh.instanceMatrix.needsUpdate = true;
  }
  return n;
}

export class Environment {
  constructor({ scene, track, ground, houses, gfx, sun, dayNight, water = [], stationS = 0, vegMeshes = [] }) {
    Object.assign(this, { scene, ground, houses, gfx, sun, dayNight });
    const t0 = performance.now();
    this.props = buildProps({ track, ground, houses, gfx, scene, stationS });
    // wind: tree leaves and grass sway; rocks in the ground cover share the plant material, so they get a still copy
    const still = MAT.tree.clone(), rock = plants().cover.rock;
    for (const m of vegMeshes) if (m.geometry === rock) m.material = still;
    addWind(MAT.tree);
    this.cleared = clearTrees(vegMeshes, this.props.taken, ground.solids);
    this.lights = new EnvLights(scene, this.props.emitters, gfx);
    this.lights.setGround((x, z) => ground.terrain(x, z));
    this.weather = new Weather(scene, gfx);
    this.atmo = new Atmosphere(scene, gfx);
    // light through the haze: cones under the lamps at night and the flashlight's beam (not on Low)
    this.beams = new LightBeams(scene, gfx, this.lights.pooled, (x, z) => ground.terrain(x, z), dayNight.camera, dayNight.torch);
    this._tp = new THREE.Vector3(); this._td = new THREE.Vector3();
    dayNight.setWater(water);
    this.cullT = 0; this.prevWeather = null;
    this._dir = new THREE.Vector3(); this._smoke = new THREE.Color();
    this.buildMs = Math.round(performance.now() - t0);
  }
  // meshes that the main vegetation culling should look after too (dead trees, weeds)
  get vegMeshes() { return this.props.vegMeshes; }

  // the weather for the next wave (visual only); boss waves bring a storm
  weatherForWave(n, W) {
    const name = pickWeather(n, { night: !!(W && W.night), boss: !!(W && W.boss), prev: this.prevWeather });
    this.prevWeather = name; this.weather.set(name);
    return name;
  }
  setWeather(name, instant = false) { this.prevWeather = name; this.weather.set(name, instant); }

  // focus: where the sun's shadow box is centred (the player); indoor: player inside a safehouse
  update(dt, t, camera, { focus, indoor = false, viewH = 720 } = {}) {
    const dn = this.dayNight, cam = camera.position;
    updateWind(dt, this.weather.windTarget ?? 0.35);
    this.weather.update(dt, t, cam, dn, { indoor, viewH, fov: camera.fov });
    // lamps also come on when a storm darkens the day
    const dark = Math.max(dn.e, (1 - dn.wx.sun) * 0.75);
    this._smoke.setRGB(0.47, 0.45, 0.42).multiplyScalar(0.3 + 0.7 * dn.sunUp * dn.wx.sun + 0.15);
    this.lights.update(dt, t, cam, dark, this.scene.fog.far, viewH, camera.fov, this._smoke);
    camera.getWorldDirection(this._dir);
    const w = this.weather.cur, haze = 0.7 + (1 - w.fog) * 1.2 + w.dust * 0.6;
    this.atmo.update(dt, cam, this._dir, dn, (x, z) => this.ground.terrain(x, z), haze);
    // the flashlight's beam and the motes in it: more in fog, rain and dust; none indoors is not needed (walls hide it)
    const torchK = this.beams.on ? Math.min(1, dn.torch.intensity / 55) : 0, air = haze + w.rain * 0.6;
    this.beams.update(air, this.scene.fog.far, torchK);
    const U = this.weather.u; U.uTorchK.value = torchK;
    if (torchK > 0) { dn.torch.getWorldPosition(this._tp); dn.torch.target.getWorldPosition(this._td); U.uTorchP.value.copy(this._tp); U.uTorchD.value.copy(this._td.sub(this._tp).normalize()); }
    // the sun (or moon) light comes from the time of day's direction, its shadow box on the player
    if (focus) { this.sun.target.position.copy(focus); this.sun.position.copy(focus).add(dn.sunOff); }
    // draw distance for the props
    this.cullT -= dt;
    if (this.cullT <= 0) {
      this.cullT = 0.3;
      const fogFar = this.scene.fog.far + 25;
      for (const m of this.props.meshes) {
        const bs = m.geometry.boundingSphere;
        m.visible = bs.center.distanceTo(cam) - bs.radius < Math.min(m.userData.envFar, fogFar);
      }
    }
  }
  get stats() { return { ...this.props.stats, cleared: this.cleared, buildMs: this.buildMs, lights: this.gfx.lights, weather: this.weather.name, beams: this.beams.stats }; }
}
