// The play area round the home safehouse, described and checked rather than redrawn: the island stays as it
// is. Waves are fought round the first house, so this measures that ground and finds where zombies can come
// from:
//   open    : how much of the ring 5..25 m from the door a body can stand in (room to fight and kite)
//   door    : the 4 m in front of the door is clear (the way in and out of the safehouse)
//   approach: the eight compass sectors (45 degrees each) 34..62 m out that have a spawn point with a walkable
//             way to the door; zombies coming from many sides is the point of the arena
//   cover   : solid things (trunks, vehicles, crates, sandbags) 6..30 m from the door to fight round
//   spawns  : up to four checked spawn points per sector, the wave spawner's fallback when its random tries fail
// validate() lists what falls short of ARENA_RULES; the tests run it on the real island.

import { spawnOk } from './zombies.js';

export const ARENA_RULES = { open: 0.55, approaches: 5, cover: 8, spawns: 16, radius: 62 };

export function buildArena(ground, houses, home, { rules = ARENA_RULES } = {}) {
  const N = ground.nav, H0 = houses && houses.list[0];
  const door = H0 ? H0.doorPoint('out', 1.2) : { x: home.x, z: home.z };
  if (N) N.setGoal(door.x, door.z, true);
  const ok = (x, z) => (N ? N.free(Math.floor(x), Math.floor(z)) : ground.walkable(x, z));
  // open ground in the fighting ring, sampled on a 1 m grid
  let cells = 0, open = 0;
  for (let dz = -25; dz <= 25; dz++) for (let dx = -25; dx <= 25; dx++) {
    const d = Math.hypot(dx, dz); if (d < 5 || d > 25) continue;
    const x = door.x + dx, z = door.z + dz;
    if (houses && houses.blocks(x, z, 0.5)) continue; // the houses themselves are not "ground"
    cells++; if (ok(x, z)) open++;
  }
  let doorClear = true;
  for (let k = 0; k <= 8; k++) { const p = H0 ? H0.doorPoint('out', 0.5 + k * 0.45) : door; if (!ok(p.x, p.z)) doorClear = false; }
  // cover round the door
  let cover = 0; const S = ground.solids;
  if (S) for (const s of S.S) { const d = Math.hypot(s.x - door.x, s.z - door.z); if (d > 6 && d < 30) cover++; }
  // spawn points by sector: walkable, free, out of the houses, and joined to the door by the flow field
  const spawns = [], sectors = new Array(8).fill(0);
  for (let sec = 0; sec < 8; sec++) {
    for (let k = 0; k < 60 && sectors[sec] < 4; k++) {
      const a = (sec + ((k * 0.618) % 1)) * (Math.PI / 4), r = 34 + ((k * 7.3) % 28);
      const x = door.x + Math.sin(a) * r, z = door.z + Math.cos(a) * r;
      if (!spawnOk(ground, x, z, houses, null)) continue;
      if (N && !(N.cost(x, z) >= 0)) continue;
      if (spawns.some((p) => Math.hypot(p.x - x, p.z - z) < 6)) continue;
      spawns.push({ x, z, sector: sec, steps: N ? N.cost(x, z) : r }); sectors[sec]++;
    }
  }
  const approaches = sectors.filter((n) => n > 0).length;
  const report = { open: +(open / Math.max(1, cells)).toFixed(3), doorClear, cover, approaches, spawns: spawns.length, sectors };
  const problems = [];
  if (report.open < rules.open) problems.push(`only ${(report.open * 100).toFixed(0)}% of the ring round the door is open ground`);
  if (!doorClear) problems.push('something solid stands in front of the safehouse door');
  if (approaches < rules.approaches) problems.push(`zombies can reach the door from only ${approaches} of 8 directions`);
  if (cover < rules.cover) problems.push(`only ${cover} pieces of cover near the door`);
  if (spawns.length < rules.spawns) problems.push(`only ${spawns.length} checked spawn points`);
  return { door, spawns, report, problems, validate: () => problems.slice() };
}
