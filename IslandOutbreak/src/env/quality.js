// Graphics presets for the island. One table decides how much the environment draws, so Low, Medium
// and High stay in one place. Nothing here touches gameplay: zombie counts, AI and fog-free ranges
// are the same on every setting.
export const GFX = {
  low: {
    level: 'low', trees: 0.5, shadows: false, shadowMap: 0, softShadows: false, far: 300, pixel: 1.25, aa: false,
    props: 0.5, // share of the optional props (debris, extra wrecks, dead trees); story spots always stay
    propFar: 150, detailFar: 45, // how far big props and small debris are drawn
    lights: 0, // real point lights for lamps and fires (glows are always drawn)
    rain: 1200, motes: 120, shafts: false, smoke: 0.5, corpses: 4,
    beams: false, // light through the haze (lamp cones, the flashlight's beam): env/beams.js
  },
  medium: {
    level: 'medium', trees: 0.8, shadows: true, shadowMap: 2048, softShadows: false, far: 420, pixel: 1.5, aa: true,
    props: 0.8, propFar: 210, detailFar: 70, lights: 2, rain: 3000, motes: 260, shafts: true, smoke: 0.8, corpses: 10, beams: true,
  },
  high: {
    level: 'high', trees: 1, shadows: true, shadowMap: 2048, softShadows: true, far: 420, pixel: 1.75, aa: true,
    props: 1, propFar: 260, detailFar: 95, lights: 4, rain: 5000, motes: 420, shafts: true, smoke: 1, corpses: 10, beams: true,
  },
};
export const GFX_LEVELS = ['low', 'medium', 'high'];

// the saved setting ('auto', 'low', 'medium', 'high') and the device give the preset to use;
// auto picks Medium on desktop (what desktop drew before this setting had three steps) and Low elsewhere
export function resolveGfx(setting, device, forceLow = false) {
  if (forceLow) return GFX.low;
  if (GFX[setting]) return GFX[setting];
  return device === 'desktop' ? GFX.medium : GFX.low;
}
