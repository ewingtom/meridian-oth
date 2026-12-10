import { SIDE } from './constants.js';
import { loadout } from './airwing.db.js';
import { defaultSpec } from './Scenario.js';
import { opfor } from './opfor.js';

/**
 * Campaigns: missions fought one after another by the same task force.
 *
 * What a mission costs carries into the next. Each hull is known by its name (the first destroyer
 * of a force is always the same ship, see nameFor in Scenario.js), and carries its hull damage,
 * what is left in its magazines, and the aircraft it still has. A hull that is lost stays lost.
 * A mission that brings a hull the force has not had before gets it fresh: it joined from
 * elsewhere.
 *
 * One port call may be taken between any two missions. It rearms, repairs and replaces aircraft;
 * hulls that were lost stay lost. It costs time, and the other side uses that time too: the
 * next opposing surface group the force meets has one more frigate. (A mission with no surface
 * group, the submarine barrier, is fought as written and the price waits for the one after.)
 *
 * A campaign has a charge: the ship the whole passage is for. Any other hull that is lost simply
 * does not sail again, and the missions after it are fought without her. If the charge is lost
 * the campaign is over, because the missions that remain exist to get her there.
 *
 * Everything a mission needs is in its spec (spec.blue.carry, spec.campaign), so a campaign
 * mission is as repeatable from its spec as any other sortie.
 */
export const CAMPAIGNS = [
  {
    id: 'PASSAGE',
    name: 'THE NORTHERN PASSAGE',
    blurb: 'Five missions, one task force, one landing ship to get through. What you lose stays lost, what you fire stays fired, and there is one chance to put into port.',
    // Through the crowded lanes, past the submarine, the carrier's strike, the raid on the
    // transports, and the landing. The carrier sails in the third and the last, so what her air
    // wing and magazine spend on the strike is what she has for the landing.
    missions: ['GAUNTLET', 'BARRIER', 'ALPHA', 'VAMPIRE', 'NORTH_ANCHOR'],
    portCalls: 1,
    charge: { name: 'USS GRANITE BAY', why: 'She carries the landing force, and the missions that remain exist to get her there.' },
  },
];

export function campaignById(id) {
  return CAMPAIGNS.find(c => c.id === id) || null;
}

/**
 * What the player's force carries out of a sortie: per hull, by name. Aircraft are counted by
 * type among the frames the deck still has (a lost aircraft leaves its deck); one airborne when
 * the mission ends is counted as coming home.
 */
export function forceState(world) {
  const out = {};
  for (const u of world.units) {
    if (u.side !== SIDE.BLUE || u.isAir || !u.cls) continue;
    const air = {};
    const mags = { ...u.mags };
    if (u.deck) {
      for (const f of u.deck.frames) {
        air[f.type] = (air[f.type] || 0) + 1;
        // Weapons on an aircraft armed on deck or still flying are the ship's, and come home with
        // it. Counting only the magazine lost the alert helicopter's load every mission.
        const ld = f.loadout ? loadout(f.type, f.loadout) : null;
        if (!ld) continue;
        const flying = f.unit && f.unit.alive ? f.unit : null;
        for (const w of ld.weapons) {
          const n = flying ? Math.min(w.count, Math.max(0, flying.mags?.[w.id] || 0))
            : (f.state === 'PREPPING' || f.state === 'READY' || f.state === 'LAUNCHING') ? w.count : 0;
          if (n) mags[w.id] = (mags[w.id] || 0) + n;
        }
      }
    }
    out[u.name] = {
      cls: u.className || u.cls.id || null,
      lost: !u.alive,
      hp: u.alive ? +(u.hp / u.maxHp).toFixed(3) : 0,
      damage: { ...u.damage },
      mags,
      magsMax: { ...u.magsMax },
      air,
    };
  }
  return out;
}

/**
 * Why the campaign cannot go on, or null. It cannot go on once its charge is lost.
 */
export function campaignOver(state) {
  const c = campaignById(state.id);
  if (!c || !c.charge) return null;
  return state.carry?.[c.charge.name]?.lost ? `${c.charge.name} is lost. ${c.charge.why}` : null;
}

/** Merge a sortie's result into what the campaign carries: hulls not in this sortie keep theirs. */
export function mergeCarry(carry, state) {
  return { ...(carry || {}), ...state };
}

/** A port call: every surviving hull repaired, rearmed and given its aircraft back. */
export function portCall(carry) {
  const out = {};
  for (const [name, c] of Object.entries(carry || {})) out[name] = c.lost ? c : { cls: c.cls, lost: false, port: true };
  return out;
}

/**
 * The spec for a campaign's next mission. Its own seed comes from the campaign's seed and the
 * step, so a campaign started from the same seed is the same campaign.
 */
/** Names of enemy hulls on the bottom after this mission. */
export function redSunk(world) {
  return world.units.filter(u => u.side === 'RED' && !u.isAir && !u.alive && !u.despawned).map(u => u.name);
}

export function campaignSpec(state) {
  const c = campaignById(state.id);
  const missionId = c.missions[state.step];
  const seed = (state.seed + state.step * 7919) | 0;
  const spec = defaultSpec(seed, missionId, state.nation);
  spec.blue.carry = state.carry || {};
  // Sunk is sunk for them too: their next group is not given a name already on the bottom.
  if (spec.red) spec.red.sunk = (state.redSunk || []).slice();
  // The port call's price: the other side had the same days. It is paid in the first mission
  // after the port call that has a surface group to reinforce.
  const reinforced = !!(state.reinforceNext && spec.red?.sag?.units?.length);
  spec.campaign = { id: c.id, step: state.step, of: c.missions.length, reinforced, fromPort: !!state.fromPort };
  if (reinforced) {
    const ffg = opfor(state.nation).roles.FFG;
    const last = spec.red.sag.units[spec.red.sag.units.length - 1];
    spec.red.sag.units.push({ ...last, cls: ffg, x: last.x + 9000, z: last.z - 6000 });
  }
  return spec;
}
