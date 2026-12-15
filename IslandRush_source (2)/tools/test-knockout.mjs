// Headless checks for Island Knockout: run with `node tools/test-knockout.mjs`
import assert from 'node:assert/strict';
import { KORound, makeRoster } from '../src/knockout/kosim.js';
import { ROUNDS } from '../src/knockout/courses.js';

const run = (sim, maxT = 200) => { sim.started = true; for (let k = 0; k < 120 * maxT && !sim.over; k++) sim.update(1 / 120); sim.takeEvents(); return sim; };
const botMe = (ros) => { ros[0] = { ...ros[0], bot: { skill: 0.6, patience: 3, shortcut: 0.4, reckless: 0.1, pace: 1 } }; return ros; };

// 1. whole matches with bots only: 12 -> 8 -> 4 -> 1, every round ends on its own
for (let seed = 1; seed <= 6; seed++) {
  let entrants = botMe(makeRoster({ animal: 'tiger' }, seed));
  const sizes = [];
  for (let i = 0; i < 3; i++) {
    const sim = run(new KORound(ROUNDS[i](), entrants, { seed: seed * 13 + i }));
    assert.ok(sim.over, `seed ${seed} round ${i + 1} ended`);
    sizes.push(entrants.length);
    if (i < 2) assert.equal(sim.qualified.length, ROUNDS[i]().quota, `seed ${seed} round ${i + 1} filled its slots`);
    else assert.ok(sim.winner, `seed ${seed} final has a winner`);
    const ids = sim.qualified.map((r) => r.id);
    entrants = entrants.filter((e) => ids.includes(e.id));
  }
  assert.deepEqual(sizes, [12, 8, 4]);
  console.log(`match ${seed}: ok`);
}

// 2. timeout: open slots go to the best progress, with a stable tie-break
{
  const c = ROUNDS[0](); c.timeout = 3;
  const ros = makeRoster({ animal: 'tiger' }, 3).map((r) => ({ ...r, bot: null })); // nobody moves
  const sim = run(new KORound(c, ros, { seed: 1 }));
  assert.equal(sim.why, 'timeout');
  assert.equal(sim.qualified.length, 8);
  // all stood still on the start grid: front row (furthest forward) first, then entry order
  const again = run(new KORound(c, ros, { seed: 99 }));
  assert.deepEqual(sim.qualified.map((r) => r.id), again.qualified.map((r) => r.id), 'same result every time');
  console.log('timeout fill: ok', sim.qualified.map((r) => r.name).join(' '));
}

// 3. the final: racers who hit the water in the same step. The one on solid ground most recently wins,
//    then the one who stood highest, then entry order.
{
  const c = ROUNDS[2]();
  c.colliders = c.colliders.filter((t) => t.tile.layer === 2 && Math.abs(t.x) < 0.1 && Math.abs(t.z) < 0.1);
  c.spawns = [[-0.3, 5, 0], [0.3, 5, 0]];
  const ros = makeRoster({ animal: 'tiger' }, 1).slice(0, 2).map((r) => ({ ...r, bot: null }));
  const sim = run(new KORound(c, ros, { seed: 1 }), 10);
  assert.ok(sim.tie, 'both fell in the same step');
  assert.equal(sim.winner.id, 0, 'tie goes to entry order when everything else is equal');
  const sim2 = new KORound(c, ros, { seed: 1 }); sim2.started = true;
  for (let k = 0; k < 1200 && !sim2.over; k++) { sim2.racers[0].input.jump = k === 100; sim2.update(1 / 120); }
  assert.equal(sim2.winner.id, 0, 'the racer who jumped stays up longer and wins');
  console.log('final tie-break: ok');
}
console.log('all knockout checks passed');
