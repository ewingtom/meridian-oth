#!/usr/bin/env node
/**
 * Is a sortie exactly repeatable from its seed?
 *
 *   node scripts/sim-determinism.mjs [minutes] [NATION ...]
 *
 * For every mission against every navy named, with the shooting already started so that there is
 * something to disagree about, this runs the same seed:
 *   1. twice in a row, stepped the same way: the two must end identically;
 *   2. once more stepped the way a browser would step it (small uneven frames at a changing time
 *      compression): it must end identically too, because the result must not depend on frame
 *      rate or on how fast the player chose to run the clock;
 *   3. once with a different seed: it must end DIFFERENTLY, or the seed is not reaching the dice.
 *
 * "Identically" is a fingerprint of every unit's position, heading, speed and damage, every
 * weapon in flight, the message log and the whole debrief ledger.
 *
 * There is no player in these runs, so they say nothing about balance. Exit code 1 on any failure.
 */
import { buildScenario, defaultSpec, Mission } from '../src/sim/Scenario.js';
import { SCENARIOS } from '../src/sim/scenarios.db.js';
import { SIM_STEP } from '../src/sim/World.js';

const minutes = Number(process.argv[2]) || 20;
const nations = process.argv.slice(3);
if (!nations.length) nations.push('RU', 'CN');
const TICKS = Math.round((minutes * 60) / SIM_STEP);

function fingerprint(world, mission) {
  const r = (v) => (typeof v === 'number' ? Math.round(v * 1000) / 1000 : v);
  const parts = [world.tick, r(world.time), mission.status];
  for (const u of world.units) parts.push(u.id, r(u.x), r(u.z), r(u.alt), r(u.heading), r(u.speed), r(u.hp), u.alive ? 1 : 0, JSON.stringify(u.mags));
  for (const o of world.weapons) parts.push(o.id, r(o.x), r(o.z), r(o.alt), o.alive ? 1 : 0, o.result || '');
  for (const side of ['BLUE', 'RED']) for (const t of world.picture(side).list) parts.push(t.id, r(t.x), r(t.z), t.tq);
  parts.push(JSON.stringify(world.stats));
  parts.push(world.comms.map(c => c.text).join('|'));
  // A short hash, so a mismatch prints something comparable.
  let h = 2166136261;
  const s = parts.join(';');
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  return { hash: h.toString(16).padStart(8, '0'), size: s.length, rounds: world.stats.ledger.rounds.length };
}

function make(seed, id, nation) {
  const spec = defaultSpec(seed, id, nation);
  spec.posture = 'HOT';
  const world = buildScenario(spec, id);
  return { world, mission: new Mission(world) };
}

/** Even steps: ten seconds of game time a call, as the smoke test does. */
function runEven(seed, id, nation) {
  const { world, mission } = make(seed, id, nation);
  while (world.tick < TICKS) {
    world.step(Math.min(10, (TICKS - world.tick) * SIM_STEP + 1e-9), 1);
    mission.step();
  }
  return fingerprint(world, mission);
}

/** Uneven steps: frames of 7 to 40 ms at a compression that keeps changing. */
function runRagged(seed, id, nation) {
  const { world, mission } = make(seed, id, nation);
  let k = 0;
  const scales = [1, 4, 64, 16, 2, 32, 8];
  while (world.tick < TICKS) {
    k++;
    const frame = 0.007 + ((k * 37) % 34) / 1000;
    const scale = scales[Math.floor(k / 200) % scales.length];
    const left = (TICKS - world.tick) * SIM_STEP - world._owed;
    world.step(Math.min(frame * scale, Math.max(0, left) + 1e-9), 1);
    if (world.tick > TICKS) throw new Error('overshot');
    mission.step();
    if (k > 5e7) throw new Error('did not finish');
  }
  return fingerprint(world, mission);
}

let failed = 0;
for (const nation of nations) {
  for (const def of SCENARIOS) {
    const label = `${def.id} vs ${nation}`.padEnd(22);
    try {
      const a = runEven(4242, def.id, nation);
      const b = runEven(4242, def.id, nation);
      const c = runRagged(4242, def.id, nation);
      const d = runEven(777, def.id, nation);
      const same = a.hash === b.hash, frameFree = a.hash === c.hash, seedMatters = a.hash !== d.hash;
      const ok = same && frameFree && seedMatters;
      if (!ok) failed++;
      console.log(`${ok ? 'ok  ' : 'FAIL'}  ${label} ${a.hash}  repeat ${same ? 'same' : 'DIFFERS ' + b.hash}  ·  uneven frames ${frameFree ? 'same' : 'DIFFERS ' + c.hash}  ·  other seed ${seedMatters ? 'differs' : 'SAME'}  ·  ${a.rounds} rounds fired`);
    } catch (e) {
      failed++;
      console.log(`FAIL  ${label} ${e.stack.split('\n').slice(0, 3).join('\n      ')}`);
    }
  }
}
console.log(failed ? `\n${failed} FAILED` : `\nAll repeatable: ${minutes} game minutes each, ${TICKS} steps of ${SIM_STEP.toFixed(4)} s.`);
process.exit(failed ? 1 : 0);
