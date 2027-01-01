// Volumetric light, faked: soft cones of light through the haze under the lamps and floodlights at night, and the
// flashlight's beam. No real volume is traced: each cone is a see-through mesh drawn additively, brightest through
// its middle (where a look crosses the most lit air), fading toward its edges, its far end, the fog and the camera, so
// it never turns into a sheet over the view. The lamps' cones are one instanced draw, the beam one more. Fog and rain
// make them stronger (more in the air to catch the light). Graphics Low has none. Looks only.
import * as THREE from 'three';

export const BEAMS = {
  lamp: 1.8, // a lamp's cone at full strength (the cones skip tone mapping, so the numbers look high)
  torch: 0.38, // the flashlight's beam
  torchLen: 15, // m
  torchR: 0.32, // the beam's radius for each metre of its length (the spot is 0.42 rad; the bright core is narrower)
  radius: { lamp: 2.6, flicker: 2.6, dying: 2.2, flood: 4.4 }, // the cone's radius on the ground (m)
};

const VS = /* glsl */`
attribute float aI; attribute vec3 aCol;
varying float vY; varying vec3 vN; varying vec3 vV; varying float vI; varying vec3 vCol; varying float vDist;
void main() {
  vY = -position.y; vI = aI; vCol = aCol;
  mat4 m = modelMatrix * instanceMatrix;
  vec4 mv = viewMatrix * m * vec4(position, 1.0);
  vV = -mv.xyz; vDist = length(mv.xyz);
  vN = normalize(mat3(viewMatrix) * mat3(m) * normal);
  gl_Position = projectionMatrix * mv;
}`;
const FS = /* glsl */`
uniform float uK; uniform float uFar; uniform float uNear; uniform float uPow;
varying float vY; varying vec3 vN; varying vec3 vV; varying float vI; varying vec3 vCol; varying float vDist;
void main() {
  float face = abs(dot(normalize(vN), normalize(vV)));
  float a = vI * uK * pow(face, uPow)                    // soft sides
    * pow(1.0 - vY, 1.3) * smoothstep(0.0, 0.06, vY)   // strong at the light, gone at the far end
    * (1.0 - smoothstep(uFar * 0.3, uFar * 0.75, vDist))  // into the fog
    * smoothstep(uNear, uNear + 2.5, vDist);             // never a sheet over the camera
  if (a < 0.002) discard;
  gl_FragColor = vec4(vCol * a, 1.0);
}`;

function coneMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { uK: { value: 1 }, uFar: { value: 300 }, uNear: { value: 0.6 }, uPow: { value: 1.6 } }, vertexShader: VS, fragmentShader: FS,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  });
}
// an open cone, the light at y 0, the far end at y -1, the far radius 1
function coneGeo(top) { const g = new THREE.CylinderGeometry(top, 1, 1, 18, 1, true); g.translate(0, -0.5, 0); return g; }

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _c = new THREE.Color(), _down = new THREE.Vector3(0, -1, 0);

export class LightBeams {
  // lamps: the lamp sources (EnvLights.pooled, with x, y, z, type, cur); ground(x, z): the terrain height; camera: the
  // flashlight is on it; torch: its SpotLight
  constructor(scene, gfx, lamps, ground, camera, torch) {
    this.on = !!gfx.beams; this.lamps = []; this.beam = null; this.torch = torch;
    if (!this.on) return;
    this.lamps = lamps.filter((e) => BEAMS.radius[e.type] && e.y - ground(e.x, e.z) > 1.2);
    const n = this.lamps.length;
    if (n) {
      const g = coneGeo(0.05);
      this.aI = new THREE.InstancedBufferAttribute(new Float32Array(n), 1).setUsage(THREE.DynamicDrawUsage);
      const col = new Float32Array(n * 3);
      g.setAttribute('aI', this.aI); g.setAttribute('aCol', new THREE.InstancedBufferAttribute(col, 3));
      this.cones = new THREE.InstancedMesh(g, coneMaterial(), n);
      this.lamps.forEach((e, i) => {
        const gy = ground(e.x, e.z), h = e.y - 0.15 - gy, r = BEAMS.radius[e.type] * (e.s || 1);
        this.cones.setMatrixAt(i, _m.compose(_p.set(e.x, e.y - 0.15, e.z), _q.identity(), _s.set(r, h, r)));
        _c.set(e.type === 'flood' ? 0xdfe9ff : e.type === 'dying' ? 0xffc880 : 0xffb45a); col.set([_c.r, _c.g, _c.b], i * 3);
      });
      this.cones.frustumCulled = false; this.cones.renderOrder = 5; this.cones.computeBoundingSphere();
      scene.add(this.cones);
    }
    // the flashlight's beam: from the torch on the camera toward its target
    const bg = coneGeo(0.02);
    bg.setAttribute('aI', (this.bI = new THREE.InstancedBufferAttribute(new Float32Array(1), 1).setUsage(THREE.DynamicDrawUsage)));
    _c.set(0xfff1d0); bg.setAttribute('aCol', new THREE.InstancedBufferAttribute(new Float32Array([_c.r, _c.g, _c.b]), 3));
    this.beam = new THREE.InstancedMesh(bg, coneMaterial(), 1);
    const dir = _p.copy(torch.target.position).sub(torch.position).normalize(), L = BEAMS.torchLen, R = L * BEAMS.torchR;
    this.beam.setMatrixAt(0, _m.compose(torch.position, _q.setFromUnitVectors(_down, dir), _s.set(R, L, R)));
    this.beam.material.uniforms.uNear.value = 1.2; this.beam.material.uniforms.uPow.value = 2.6; // seen from near its tip: softer sides
    this.beam.frustumCulled = false; this.beam.renderOrder = 5;
    camera.add(this.beam);
  }
  // haze: how much the air holds (fog, rain, dust); fogFar: the fog's far distance; torchK: the flashlight's light 0..1
  update(haze, fogFar, torchK) {
    if (!this.on) return;
    if (this.cones) {
      const I = this.aI.array; let any = false;
      for (let i = 0; i < this.lamps.length; i++) { I[i] = this.lamps[i].cur || 0; any ||= I[i] > 0.01; }
      this.aI.needsUpdate = true; this.cones.visible = any;
      const u = this.cones.material.uniforms; u.uK.value = BEAMS.lamp * haze; u.uFar.value = fogFar;
    }
    this.bI.array[0] = torchK; this.bI.needsUpdate = true; this.beam.visible = torchK > 0.01;
    const b = this.beam.material.uniforms; b.uK.value = BEAMS.torch * haze; b.uFar.value = fogFar;
  }
  get stats() { return { cones: this.lamps.length, beam: !!this.beam }; }
  get table() { return BEAMS; } // (the debug tools tune it)
}
