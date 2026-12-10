#!/usr/bin/env node
/**
 * Headless check of the campaign's carry-over (build plan 6.4).
 *
 * Plays each campaign through with nobody at the controls and, between missions, checks that what
 * the force carried out of one mission is what it sails with in the next: a lost hull does not
 * sail, hull damage and magazines are no better than they were, a lost aircraft is not in the
 * hangar, and a port call puts all of that right except the lost hull and costs one more
 * opposing frigate, once, in the first surface group met afterwards. It also damages the force by hand before the first hand-over, so the check
 * does not depend on the other side landing a hit.
 *
 *   node scripts/campaign-check.mjs            30 simulated minutes a mission, both navies
 *   node scripts/campaign-check.mjs 60 RU      minutes, then navies
 */
import { buildScenario, Mission } from '../src/sim/Scenario.js';
import { CAMPAIGNS, campaignSpec, campaignOver, forceState, mergeCarry, portCall, redSunk } from '../src/sim/campaign.db.js';
import { SIDE } from '../src/sim/constants.js';

const minutes = Number(process.argv[2]) || 30;
const nations = process.argv.slice(3);
if (!nations.length) nations.push('RU', 'CN');

let failed = 0;
const bad = (label, msg) => { failed++; console.log(`FAIL ${label}: ${msg}`); };
const blueHulls = (w) => w.units.filter(u => u.side === SIDE.BLUE && !u.isAir);
const redHulls = (spec) => (spec.red?.sag?.units || []).length;

function sail(state) {
  const spec = campaignSpec(state);
  // The spec must survive a trip through JSON: that is how the game hands it to the next page.
  const world = buildScenario(JSON.parse(JSON.stringify(spec)), spec.scenario);
  return { spec, world };
}

for (const nation of nations) {
  for (const c of CAMPAIGNS) {
    for (const takePort of [false, true]) {
      const label = `${c.id} vs ${nation}${takePort ? ' with port call' : ''}`;
      try {
        let state = { id: c.id, seed: 4242, nation, step: 0, carry: {}, portLeft: c.portCalls, reinforceNext: false };
        let lostName = null, paid = 0, endedAt = 0;
        for (let step = 0; step < c.missions.length; step++) {
          state.step = step;
          const plain = redHulls(campaignSpec({ ...state, reinforceNext: false }));
          const { spec, world } = sail(state);
          if (!world.blueGuide) { bad(label, `mission ${step + 1} has no blue force`); break; }
          if (spec.scenario !== c.missions[step]) bad(label, `mission ${step + 1} is ${spec.scenario}, expected ${c.missions[step]}`);
          // The port call's price: one more frigate in the first surface group met after it.
          const owed = state.reinforceNext && plain > 0 ? 1 : 0;
          if (redHulls(spec) !== plain + owed) bad(label, `mission ${step + 1}: red group ${redHulls(spec)}, expected ${plain + owed}`);
          if (!!spec.campaign.reinforced !== !!owed) bad(label, `mission ${step + 1}: reinforced flag ${spec.campaign.reinforced}, expected ${!!owed}`);
          if (owed) paid++;

          // What sails must match what was carried.
          for (const u of blueHulls(world)) {
            const k = state.carry[u.name];
            if (!k) continue;
            if (k.lost) { bad(label, `${u.name} was lost and sails in mission ${step + 1}`); continue; }
            if (k.port) {
              if (u.hp < u.maxHp) bad(label, `${u.name} left port damaged`);
              for (const w of Object.keys(u.magsMax)) if (u.mags[w] > u.magsMax[w]) bad(label, `${u.name} over-full ${w}`);
              continue;
            }
            if (u.hp / u.maxHp > k.hp + 0.002) bad(label, `${u.name} hull ${(u.hp / u.maxHp).toFixed(3)} better than carried ${k.hp}`);
            for (const [w, n] of Object.entries(k.mags || {})) {
              // The helicopter and alert aircraft arm at the start of a sortie, so stocks may be
              // lower than carried; they may never be higher.
              if ((u.mags[w] || 0) > n) bad(label, `${u.name} ${w} ${u.mags[w]} more than carried ${n}`);
            }
            if (u.deck) {
              for (const [type, n] of Object.entries(k.air || {})) {
                const have = u.deck.frames.filter(f => f.type === type).length;
                if (have > n) bad(label, `${u.name} has ${have} ${type}, carried ${n}`);
              }
            }
          }
          if (lostName && blueHulls(world).some(u => u.name === lostName)) bad(label, `${lostName} sails after being lost`);
          // Theirs too: a hull sunk earlier in the campaign does not sail again under the same name.
          for (const u of world.units) if (u.side === SIDE.RED && !u.isAir && (state.redSunk || []).includes(u.name)) bad(label, `${u.name} was sunk and sails again in mission ${step + 1}`);

          // The charge is a real hull of the first mission, by the name the campaign gives.
          if (step === 0 && c.charge && !blueHulls(world).some(u => u.name === c.charge.name)) bad(label, `the charge ${c.charge.name} is not in the first mission`);

          const mission = new Mission(world);
          const t0 = world.time;
          while (world.time - t0 < minutes * 60) { world.step(0.5, 20); mission.step(); }

          // After the first mission, hurt the force by hand: one escort lost, one damaged and
          // emptied, one aircraft gone.
          if (step === 0) {
            // And sink their first hull, so the name check below has something to catch.
            const theirs = world.units.find(u => u.side === SIDE.RED && !u.isAir && u.alive);
            if (theirs) { theirs.alive = false; theirs.hp = 0; }
            const hulls = blueHulls(world).filter(u => u.alive && u.name !== c.charge?.name);
            const victim = hulls[hulls.length - 1];
            if (victim && hulls.length > 1) { victim.alive = false; victim.hp = 0; lostName = victim.name; }
            const hurt = hulls[0];
            hurt.hp = Math.min(hurt.hp, hurt.maxHp * 0.5);
            hurt.damage.sensors = Math.max(hurt.damage.sensors, 0.4);
            for (const w of Object.keys(hurt.mags)) hurt.mags[w] = Math.floor(hurt.mags[w] / 2);
            if (hurt.deck && hurt.deck.frames.length) hurt.deck.frames.pop();
          }
          state.carry = mergeCarry(state.carry, forceState(world));
          state.redSunk = [...new Set([...(state.redSunk || []), ...redSunk(world)])];
          if (spec.campaign.reinforced) state.reinforceNext = false;
          // Nobody is at the controls, so the charge may well be lost; the campaign then ends.
          if (campaignOver(state)) { endedAt = step + 1; break; }
          if (lostName && !state.carry[lostName]?.lost) bad(label, `${lostName} not recorded as lost`);
          if (takePort && step === 0 && state.portLeft) {
            state.carry = portCall(state.carry);
            state.portLeft -= 1;
            state.reinforceNext = true;
            if (lostName && !state.carry[lostName].lost) bad(label, `port call brought ${lostName} back`);
          }
        }
        if (!endedAt && paid !== (takePort ? 1 : 0)) bad(label, `the port call's price was paid ${paid} time(s)`);
        // The same state gives the same mission.
        const a = JSON.stringify(campaignSpec({ ...state, step: 1 })), b = JSON.stringify(campaignSpec({ ...state, step: 1 }));
        if (a !== b) bad(label, 'the same campaign state gave two different specs');
        const lost = Object.values(state.carry).filter(x => x.lost).length;
        console.log(`ok   ${label}: ${endedAt ? `ended after mission ${endedAt} (charge lost)` : `${c.missions.length} missions`}, ${Object.keys(state.carry).length} hulls carried, ${lost} lost`);
      } catch (e) {
        bad(label, e.stack || e.message);
      }
    }
  }
}
// Losing the charge ends the campaign; losing anything else does not.
for (const c of CAMPAIGNS) {
  if (!c.charge) continue;
  const other = { id: c.id, carry: { 'SOME OTHER HULL': { lost: true } } };
  const gone = { id: c.id, carry: { [c.charge.name]: { lost: true } } };
  if (campaignOver(other)) bad(c.id, 'the campaign ends on the loss of a hull that is not the charge');
  if (!campaignOver(gone)) bad(c.id, 'the campaign goes on after the charge is lost');
}
console.log(failed ? `${failed} problem(s)` : 'campaign check: all ok');
process.exit(failed ? 1 : 0);
