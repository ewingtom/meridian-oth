#!/usr/bin/env node
/**
 * Headless smoke test for the simulation layer.
 *
 * Builds every scenario and steps the world through a stretch of simulated time
 * with no renderer attached. It does not judge balance — it catches the class of
 * break a data change causes: an unknown platform or weapon id, a NaN in a
 * derived field, an AI branch that names a weapon nobody carries.
 *
 *   node scripts/sim-smoke.mjs            every scenario, 90 simulated minutes
 *   node scripts/sim-smoke.mjs 240 RU CN  minutes, then opposing nations to run
 */
import { buildScenario, defaultSpec, Mission } from '../src/sim/Scenario.js';
import { SCENARIOS } from '../src/sim/scenarios.db.js';
import { SIDE } from '../src/sim/constants.js';

const minutes = Number(process.argv[2]) || 90;
const nations = process.argv.slice(3);
if (!nations.length) nations.push(null);

let failed = 0;
for (const nation of nations) {
  for (const def of SCENARIOS) {
    for (const posture of [null, 'HOT']) {
      const label = `${def.id}${nation ? ' vs ' + nation : ''}${posture ? ' ' + posture : ''}`;
      try {
        const spec = defaultSpec(12345, def.id, nation || undefined);
        if (posture) spec.posture = posture;
        const world = buildScenario(spec, def.id);
        const mission = new Mission(world);
        const t0 = world.time;
        // Lay a few sonobuoys, so the buoy's path through the sensors runs every time. It had no
        // test, and from the thermal-layer change until the campaign playthrough the first buoy
        // dropped stopped the simulation.
        const layer = world.units.find(u => u.side === SIDE.BLUE && u.isAir && (u.mags.SONOBUOY || 0) > 0);
        if (layer) for (let k = 0; k < 3; k++) world.dropSonobuoy(layer);
        const fired = { BLUE: 0, RED: 0 };
        const seen = new Set();
        while (world.time - t0 < minutes * 60) {
          world.step(0.5, 20);
          mission.step();
          for (const o of world.weapons) {
            if (seen.has(o.id)) continue;
            seen.add(o.id);
            if (o.side === SIDE.BLUE) fired.BLUE++; else if (o.side === SIDE.RED) fired.RED++;
            for (const k of ['x', 'z', 'alt', 'speed']) {
              if (!Number.isFinite(o[k])) throw new Error(`ordnance ${o.weaponId} has non-finite ${k}`);
            }
          }
          for (const u of world.units) {
            for (const k of ['x', 'z', 'alt', 'speed', 'heading', 'hp']) {
              if (!Number.isFinite(u[k])) throw new Error(`${u.className} ${u.name} has non-finite ${k}`);
            }
          }
        }
        const alive = (s) => world.units.filter(u => u.side === s && u.alive && !u.despawned).length;
        const total = (s) => world.units.filter(u => u.side === s).length;
        const redTypes = [...new Set(world.units.filter(u => u.side === SIDE.RED).map(u => u.className))].join(',');
        console.log(`ok    ${label.padEnd(34)} blue ${alive(SIDE.BLUE)}/${total(SIDE.BLUE)}  red ${alive(SIDE.RED)}/${total(SIDE.RED)}  rounds B${fired.BLUE} R${fired.RED}  [${redTypes}]`);
      } catch (e) {
        failed++;
        console.log(`FAIL  ${label}: ${e.stack.split('\n').slice(0, 4).join('\n      ')}`);
      }
    }
  }
}
process.exit(failed ? 1 : 0);
