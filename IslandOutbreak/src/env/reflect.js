// Planar reflections on the sea, the lake and the lagoon (Graphics High only; Medium and Low keep the plain water).
// The three lie within 0.2 m of one height, so one mirror serves them: while the camera is within NEAR of one of
// them, the scene is drawn a second time from the camera mirrored in that water's plane, at half the resolution, into
// a texture the water reads (rippled, and stronger at a grazing look, as real water). Away from water nothing is drawn.
// The mirror view skips the shadow maps (it reuses this frame's) and the water itself; whatever else the camera
// would see is in it: the island, the sky, the zombies, the lamps at night.
import * as THREE from 'three';
import { LAKE, LAGOON, SEA_Y, shoreZ } from '../island/track.js';

// every: the mirror view is drawn every 2nd frame (the water shows the last one, with the matrix it was drawn with)
export const MIRROR = { near: 140, scale: 0.5, bias: 0.02, every: 2 };
// the water bodies: how far the camera is from each one's edge, the height of its surface, and a box round it (only
// a body in the camera's view is mirrored: behind a hill or behind the player it costs nothing)
const box = (x0, z0, x1, z1, y) => new THREE.Box3(new THREE.Vector3(x0, y - 0.8, z0), new THREE.Vector3(x1, y + 0.8, z1));
const BODIES = [
  { y: SEA_Y, box: box(-670, 630, 930, 1350, SEA_Y), dist: (p) => (p.x < -660 || p.x > 920 ? 1e9 : Math.max(0, shoreZ(p.x) - p.z)) },
  { y: LAKE.y, box: box(LAKE.x - LAKE.r - 4, LAKE.z - LAKE.r - 4, LAKE.x + LAKE.r + 4, LAKE.z + LAKE.r + 4, LAKE.y), dist: (p) => Math.max(0, Math.hypot(p.x - LAKE.x, p.z - LAKE.z) - LAKE.r - 4) },
  { y: LAGOON.y, box: box(LAGOON.x - LAGOON.r - 6, LAGOON.z - LAGOON.r - 6, LAGOON.x + LAGOON.r + 6, LAGOON.z + LAGOON.r + 6, LAGOON.y), dist: (p) => Math.max(0, Math.hypot(p.x - LAGOON.x, p.z - LAGOON.z) - LAGOON.r - 6) },
];
const _fr = new THREE.Frustum(), _pv = new THREE.Matrix4();

// the body the camera is nearest to within MIRROR.near, above, and (with a camera) in its view; null: none
export function mirrorBody(p, camera = null) {
  if (camera) _fr.setFromProjectionMatrix(_pv.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  let best = null, bd = MIRROR.near;
  for (const b of BODIES) { const d = b.dist(p); if (d < bd && p.y > b.y + 0.3 && (!camera || _fr.intersectsBox(b.box))) { bd = d; best = b; } }
  return best;
}

const _n = new THREE.Vector3(0, 1, 0), _rp = new THREE.Vector3(), _cp = new THREE.Vector3(), _rot = new THREE.Matrix4(),
  _look = new THREE.Vector3(), _view = new THREE.Vector3(), _tgt = new THREE.Vector3(), _plane = new THREE.Plane(),
  _clip = new THREE.Vector4(), _q = new THREE.Vector4(), _size = new THREE.Vector2();

export class WaterMirror {
  // mats: the water materials that show the reflection (the same ones the day and night tint)
  constructor(scene, mats) {
    this.mats = mats.filter(Boolean);
    this.cam = new THREE.PerspectiveCamera();
    this.rt = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, depthBuffer: true });
    this.rt.texture.generateMipmaps = false;
    this.U = { mirrorTex: { value: this.rt.texture }, mirrorMatrix: { value: new THREE.Matrix4() }, mirrorOn: { value: 0 }, mirrorTime: { value: 0 } };
    this.on = false; this.frames = 0; this.tick = 0; this.last = null;
    const set = new Set(this.mats);
    this.water = []; scene.traverse((o) => { if (o.isMesh && set.has(o.material)) this.water.push(o); });
    for (const m of this.mats) this.hook(m);
  }
  hook(m) {
    const U = this.U;
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, U);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 mirrorMatrix;\nvarying vec4 vMirror;\nvarying vec3 vMirrorW;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\n  vec4 mw4 = modelMatrix * vec4(transformed, 1.0); vMirrorW = mw4.xyz; vMirror = mirrorMatrix * mw4;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D mirrorTex;\nuniform float mirrorOn;\nuniform float mirrorTime;\nvarying vec4 vMirror;\nvarying vec3 vMirrorW;')
        .replace('#include <envmap_fragment>', /* glsl */`#include <envmap_fragment>
  if (mirrorOn > 0.0) {
    // ripples bend the reflection a little; a grazing look reflects most, a look straight down least
    vec2 rip = vec2(sin(vMirrorW.x * 0.37 + vMirrorW.z * 0.11 + mirrorTime * 1.3), cos(vMirrorW.z * 0.31 - vMirrorW.x * 0.07 + mirrorTime * 1.05)) * 0.005;
    vec4 mc = vMirror; mc.xy += rip * mc.w;
    vec3 refl = texture2DProj(mirrorTex, mc).rgb;
    float ndv = clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
    float fr = mix(0.08, 0.62, pow(1.0 - ndv, 4.0));
    outgoingLight = mix(outgoingLight, refl * vec3(0.62, 0.8, 0.9), fr * mirrorOn); // the water's own blue tints what it mirrors
  }`);
    };
    m.customProgramCacheKey = () => 'mirror1';
    m.needsUpdate = true;
  }
  // before the frame's render: draw the mirror view if the camera is near water (time: seconds, for the ripples)
  update(renderer, scene, camera, time) {
    camera.updateMatrixWorld();
    const body = mirrorBody(camera.position, camera);
    this.U.mirrorTime.value = time;
    this.on = !!body; this.U.mirrorOn.value = body ? 1 : 0;
    if (!body) { this.last = null; return false; }
    if (++this.tick % MIRROR.every && this.last === body) return true; // the last view will do for this frame
    this.last = body;
    renderer.getDrawingBufferSize(_size);
    const w = Math.max(2, Math.round(_size.x * MIRROR.scale)), h = Math.max(2, Math.round(_size.y * MIRROR.scale));
    if (this.rt.width !== w || this.rt.height !== h) this.rt.setSize(w, h);
    // the camera mirrored in the plane y = body.y (after three's Reflector)
    _rp.set(camera.position.x, body.y, camera.position.z);
    _cp.setFromMatrixPosition(camera.matrixWorld);
    _rot.extractRotation(camera.matrixWorld);
    _view.subVectors(_rp, _cp);
    if (_view.dot(_n) > 0) { this.U.mirrorOn.value = 0; this.last = null; return false; }
    _view.reflect(_n).negate().add(_rp);
    _look.set(0, 0, -1).applyMatrix4(_rot).add(_cp);
    _tgt.subVectors(_rp, _look).reflect(_n).negate().add(_rp);
    const V = this.cam;
    V.position.copy(_view); V.up.set(0, 1, 0).applyMatrix4(_rot).reflect(_n); V.lookAt(_tgt);
    V.updateMatrixWorld(); V.projectionMatrix.copy(camera.projectionMatrix); // (the same lens: the sky dome sits far out)
    this.U.mirrorMatrix.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(V.projectionMatrix).multiply(V.matrixWorldInverse);
    // an oblique near plane on the water, so nothing under it (the lake bed, the shore's underside) shows
    _plane.setFromNormalAndCoplanarPoint(_n, _rp).applyMatrix4(V.matrixWorldInverse);
    _clip.set(_plane.normal.x, _plane.normal.y, _plane.normal.z, _plane.constant);
    const P = V.projectionMatrix.elements;
    _q.set((Math.sign(_clip.x) + P[8]) / P[0], (Math.sign(_clip.y) + P[9]) / P[5], -1, (1 + P[10]) / P[14]);
    _clip.multiplyScalar(2 / _clip.dot(_q));
    P[2] = _clip.x; P[6] = _clip.y; P[10] = _clip.z + 1 - MIRROR.bias; P[14] = _clip.w;
    V.projectionMatrixInverse.copy(V.projectionMatrix).invert();
    // draw it: no shadow maps (this frame's are reused), no water
    for (const o of this.water) o.visible = false;
    const sh = renderer.shadowMap.autoUpdate, rt0 = renderer.getRenderTarget();
    renderer.shadowMap.autoUpdate = false;
    renderer.setRenderTarget(this.rt); renderer.clear(); renderer.render(scene, V);
    renderer.setRenderTarget(rt0); renderer.shadowMap.autoUpdate = sh;
    for (const o of this.water) o.visible = true;
    this.frames++;
    return true;
  }
}
