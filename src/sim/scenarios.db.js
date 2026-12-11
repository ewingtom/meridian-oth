import { SIDE, DOMAIN, IDENT, D2R, KNOT, NM, WEAPONS_QUALITY_TQ } from './constants.js';
import { layoutBlue, layoutRed } from './forces.db.js';
import { DRILLS } from './drills.db.js';

/**
 * The missions.
 *
 * Until this file existed there was one scenario, and it was not a scenario —
 * it was the scenario builder. Objectives were six literals indexed by number
 * inside Mission.step, the win condition named a specific hull by its pennant,
 * and the phase readout was a chain of ifs about POINT OSCAR. Which meant the
 * second time anybody played, they played the first time again.
 *
 * A scenario is now a definition: who is there, what counts as done, what
 * counts as over, and what the watch is called. Mission consumes it and knows
 * nothing about landing forces or cruisers.
 *
 * Each objective owns its own test. Each scenario owns its phase readout and
 * its outcome. The shared per-step context is computed once and handed to all
 * of them, because otherwise every check re-scans the picture.
 */

const MIN = 60, H = 3600;

// For the sentence at the top of a mission's debrief (debriefLine): plain counts and times from
// the sortie's ledger, about the one thing that mission is for.
const nmText = (m) => `${Math.round(m / NM)} nm`;
const minText = (s) => (s < 60 ? 'under a minute' : `${Math.round(s / 60)} min`);
const asmRounds = (w, side) => (w.stats.ledger ? w.stats.ledger.rounds.filter(r => r.side === side && r.cat === 'ASM') : []);
const hits = (rounds) => rounds.filter(r => r.fate === 'HIT').length;
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

/** Everything a check might want, worked out once per step. */
export function missionContext(w, m) {
  const table = w.picture(SIDE.BLUE) || { list: [] };
  const redSurface = w.units.filter(u => u.side === SIDE.RED && u.domain === DOMAIN.SURFACE);
  const redSubs = w.units.filter(u => u.side === SIDE.RED && u.isSub);
  const blueShips = w.units.filter(u => u.side === SIDE.BLUE && !u.isAir && !u.isSub);
  const sagTracks = table.list.filter(t => !t.faded && t.identity === IDENT.HOSTILE
    && t.domain === DOMAIN.SURFACE && redSurface.some(r => r.id === t.truthId));
  const subTracks = table.list.filter(t => !t.faded && t.domain === DOMAIN.SUBSURFACE
    && redSubs.some(r => r.id === t.truthId));
  return {
    table, redSurface, redSubs, blueShips, sagTracks, subTracks,
    redAlive: redSurface.filter(u => u.alive),
    hvus: w.units.filter(u => u.side === SIDE.BLUE && u.hvu),
    bestTq: sagTracks.reduce((a, t) => Math.max(a, t.tq), 0),
    subTq: subTracks.reduce((a, t) => Math.max(a, t.tq), 0),
    // What the player's picture holds inbound, not what is truly in the air: the phase shown in
    // the top bar and the staff's raid advice follow the plot.
    inbound: w.heldInbound(SIDE.BLUE).missiles,
    inboundTorpedoes: w.heldInbound(SIDE.BLUE).torpedoes,
    elapsed: w.time - m.startedAt,
  };
}

/**
 * Shared sea. Every scenario is fought on the same chart; which real sea it
 * stands for — the Norwegian Sea against the Northern Fleet, the Philippine Sea
 * against the PLA Navy — comes from the opposing navy (see opfor.js). The
 * islets on it are navigational furniture, not real geography.
 */
const KESTREL = {
  datum: { lat: 62.0, lon: 8.0 },
  islands: [
    { id: 'KESTREL', name: 'KESTREL I.', x: 34000, z: 6000, radius: 5200, height: 620, seed: 17 },
    { id: 'SKUA', name: 'SKUA ROCK', x: 12000, z: 26000, radius: 1500, height: 120, seed: 44 },
    { id: 'BRANT', name: 'BRANT I.', x: 58000, z: 30000, radius: 3100, height: 430, seed: 91 },
    { id: 'GANNET', name: 'GANNET SKERRIES', x: -8000, z: 44000, radius: 900, height: 46, seed: 63 },
  ],
  // Names are filled in from the opposing navy when the scenario is built.
  redAirbase: { x: 210000, z: 415000, name: 'HOSTILE AIR BASE' },
  blueAirbase: { x: -330000, z: -430000, name: 'MARITIME PATROL BASE', alive: true },
};

/**
 * Is the opposing flagship gone? The flagship is whichever hull the scenario
 * builder marked as leading the surface group — a Slava against the Northern
 * Fleet, a Type 055 against the PLA Navy, or whatever the player put there.
 */
function flagshipSunk(w) {
  const lead = w.units.find(u => u.sagLead);
  return !!lead && !lead.alive;
}

/** A blue force at an anchor, laid out in formation. */
function blue(x, z, courseDeg, ships) {
  const a = { x, z, course: courseDeg * D2R };
  return { ...a, units: layoutBlue(ships, a) };
}
function redSag(x, z, courseDeg, ships) {
  const a = { x, z, course: courseDeg * D2R };
  return { ...a, units: layoutRed(ships, a) };
}

export const MISSIONS = [
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'VAMPIRE',
    name: 'OPERATION IRON RAIN',
    tag: 'Air defence · survival',
    blurb: 'You are the target. The salvo is already in the air and more is coming. Fight the raid, keep the high value units afloat, and last the hour.',
    subtitle: '{SEA} · under attack',
    startTime: 17 * H + 5 * MIN,
    timeLimit: 1.5 * H,
    difficulty: 'No search, no choices, just the next four minutes',
    briefing: [
      'It has already started. A {ADJ} surface action group inside two hundred miles emptied half its launchers at us four minutes ago, and a {BOMBER} regiment is staging out of {AIRBASE} behind them.',
      'There is no search phase and no clever answer. Everything is radiating, everyone knows where everyone is, and the only question is whether the screen holds.',
      'Layer the defence. SM-2 reaches furthest and needs a channel; ESSM is quad-packed and quick; RAM and the Phalanx are what is left when the rest has failed. Soft kill costs nothing and works more often than anybody admits.',
      'Keep GRANITE BAY and CAPE HATTERAS afloat for ninety minutes. That is the whole mission.',
    ],
    objectivePoint: { x: -20000, z: -140000, name: 'STATION KILO', radius: 50000 },
    intent: [
      'The salvo is already in the air. Layer the defence: SM-2 reaches furthest and needs a fire-control channel, ESSM is quad-packed and quick, RAM and the Phalanx are what is left when everything upstream has failed.',
      'Soft kill costs nothing and works more often than anyone admits. Spend decoys early — a seeker that takes the Nulka is a round you never had to shoot at.',
    ],
    caution: 'Keep GRANITE BAY and CAPE HATTERAS afloat. Nothing else on this sheet matters if they are not.',
    objectives: [
      { id: 'SURVIVE', text: 'Both high value units survive the raid', key: true, negative: true,
        check: (w, m, c) => c.hvus.length > 0 && c.hvus.every(u => u.alive) },
      { id: 'LEAKERS', text: 'Stop the first salvo — no leakers reach the HVUs', negative: true,
        check: (w, m, c) => c.hvus.every(u => u.hp >= u.maxHp * 0.999) },
      { id: 'COUNTER', text: 'Hit back — destroy two hostile combatants',
        check: (w, m, c) => c.redSurface.filter(u => !u.alive).length >= 2 },
      { id: 'SCREEN', text: 'Lose no more than one escort', negative: true,
        check: (w, m, c) => c.blueShips.filter(u => !u.alive && !u.hvu).length <= 1 },
    ],
    phase: (w, m, c) => {
      if (c.inbound > 0) return 'DEFEND';
      if (c.elapsed > w.scenario.timeLimit) return 'COMPLETE';
      return 'REARM';
    },
    outcome: (w, m, c) => {
      if (c.hvus.length && c.hvus.some(u => !u.alive)) {
        return { status: 'FAILURE', reason: 'A high value unit is gone. The screen did not hold.' };
      }
      if (c.elapsed > w.scenario.timeLimit) {
        return { status: 'SUCCESS', reason: 'Ninety minutes, and both of them are still afloat. The screen held.' };
      }
      return null;
    },
    debriefLine: (w, m, c) => {
      const red = asmRounds(w, SIDE.RED);
      if (!red.length) return 'No anti-ship round was fired at the force.';
      const d = Object.values(w.stats.ledger.defence[SIDE.BLUE] || {}).reduce((a, r) => [a[0] + r.fired, a[1] + r.kills], [0, 0]);
      return `${plural(red.length, 'anti-ship round was', 'anti-ship rounds were')} fired at the force and ${hits(red)} reached a ship. The screen fired ${plural(d[0], 'interceptor', 'interceptors')} for ${plural(d[1], 'kill', 'kills')}.`;
    },
    spec: (seed, rng, R) => {
      const brg = rng.range(-1.1, 1.1), rge = rng.range(150000, 220000);
      const bx = -20000, bz = -140000;
      const rx = bx + Math.sin(brg) * rge, rz = bz + Math.cos(brg) * rge;
      return {
        posture: 'HOT',
        blue: blue(bx, bz, 8, [
          { cls: 'DDG_FLIGHT_IIA', n: 2 }, { cls: 'FFG_CONSTELLATION', n: 2 },
          { cls: 'LPD', n: 1 }, { cls: 'AOE', n: 1 },
        ]),
        red: {
          sag: redSag(rx, rz, (Math.atan2(bx - rx, bz - rz)) / D2R, [
            { cls: R.LEAD, n: 1 }, { cls: R.DDG, n: 2 }, { cls: R.FFG, n: 1 },
          ]),
          subs: 0, mpa: 1, bombers: 6,
        },
        neutral: { merchants: 5, trawlers: 2 },
      };
    },
  },

  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'ALPHA',
    name: 'OPERATION HAMMERFALL',
    tag: 'Carrier strike · deck management',
    blurb: 'The SAG is located and you have a carrier. Build the strike, launch it, and put the flagship on the bottom before the window closes.',
    subtitle: '{SEA} · Carrier Strike Group',
    startTime: 6 * H + 30 * MIN,
    timeLimit: 3.5 * H,
    difficulty: 'A clock, not a search',
    briefing: [
      'Intelligence has them. A {ADJ} surface action group, two hundred and sixty miles north-east, holding a barrier across the approaches. The track is fresh and somebody is keeping it that way.',
      'This is not a search problem. You know where he is. What you do not have is time: the window closes in three and a half hours, and an anti-ship fit is thirty minutes of ordnance work per aircraft before anything leaves the deck.',
      'Twelve spots. Nothing catapults while an aircraft is landing. Decide what you are building before you know you need it, because you will not get to change your mind quickly.',
      'And keep custody. The missiles fly at the track, not at the ship — if the fix goes stale while they are in the air, they will search the water where he used to be.',
      '{CV_LINE}',
    ],
    objectivePoint: { x: 30000, z: 20000, name: 'POINT OSCAR', radius: 30000 },
    intent: [
      'This is a deck problem wearing a strike problem\'s clothes. The air wing can reach further than anything else in the force, but an anti-ship fit is thirty minutes of ordnance work per aircraft, nothing launches while somebody is recovering, and the window does not wait for you.',
      'Decide the package before you have the track. If you start building the strike when the solution firms up, the solution will be stale by the time the aircraft are ready.',
    ],
    caution: 'A strike launched at a track you have stopped watching is a strike at where he used to be.',
    objectives: [
      { id: 'ARMED', text: 'Build a strike package', detail: 'Four or more aircraft armed with an anti-ship fit', key: true,
        check: (w) => w.units.some(u => u.alive && u.deck
          && (u.deck.count('READY', 'FA18E', 'STRIKE') + u.deck.count('AIRBORNE', 'FA18E', 'STRIKE')) >= 4) },
      { id: 'AIRBORNE', text: 'Get the package airborne', key: true,
        check: (w) => w.units.filter(u => u.alive && u.airRole === 'STRIKE').length >= 2 },
      { id: 'CG', text: 'Sink the {LEAD}', key: true,
        check: (w) => flagshipSunk(w) },
      { id: 'ESCORTS', text: 'Break the escort — three or more hostile hulls',
        check: (w, m, c) => c.redSurface.filter(u => !u.alive).length >= 3 },
      { id: 'REDCV', text: 'Sink his carrier', detail: 'Not needed to win, and the hardest ship in the group to reach',
        check: (w) => { const cv = w.units.find(u => u.side === SIDE.RED && u.cls.flightDeck?.spots > 1); return !!cv && !cv.alive; } },
      { id: 'CVN', text: 'The carrier survives', negative: true,
        check: (w) => { const cv = w.units.find(u => u.className === 'CVN_FORD'); return !cv || cv.alive; } },
    ],
    phase: (w, m, c) => {
      if (c.inbound > 0) return 'DEFEND';
      if (m.done('CG')) return 'COMPLETE';
      if (!m.done('ARMED')) return 'ARMING';
      if (!m.done('AIRBORNE')) return 'LAUNCH';
      return 'STRIKE';
    },
    outcome: (w, m, c) => {
      const cv = w.units.find(u => u.className === 'CVN_FORD');
      if (cv && !cv.alive) return { status: 'FAILURE', reason: 'The carrier is lost. Without her there is no strike and no air cover.' };
      if (m.done('CG')) return { status: 'SUCCESS', reason: 'The flagship is gone and the wing came home. That is what a carrier is for.' };
      if (c.elapsed > w.scenario.timeLimit) return { status: 'FAILURE', reason: 'The window has closed with the flagship still afloat.' };
      return null;
    },
    debriefLine: (w, m, c) => {
      const blue = asmRounds(w, SIDE.BLUE);
      if (!blue.length) return 'No anti-ship round was fired.';
      const first = blue[0];
      return `The first anti-ship round left ${minText(first.t0 - m.startedAt)} in, on a track of quality ${first.tq ?? 'unknown'}. ${hits(blue)} of ${plural(blue.length, 'round', 'rounds')} hit.`;
    },
    spec: (seed, rng, R) => {
      const brg = rng.range(-0.9, 0.9) + 0.6, rge = rng.range(230000, 300000);
      const rx = 30000 + Math.sin(brg) * rge, rz = 20000 + Math.cos(brg) * rge;
      return {
        posture: 'WARM',
        blue: blue(-10000, -150000, 20, [
          { cls: 'DDG_FLIGHT_IIA', n: 2 }, { cls: 'FFG_CONSTELLATION', n: 1 },
          { cls: 'CVN_FORD', n: 1 }, { cls: 'AOE', n: 1 },
        ]),
        red: {
          // Carrier against carrier. His deck is now the strike threat, so the shore-based
          // regiment is halved: the Backfires or H-6s that are left come from the other direction.
          sag: redSag(rx, rz, (Math.atan2(-rx, -rz) + rng.range(-0.3, 0.3)) / D2R, [
            { cls: R.LEAD, n: 1 }, { cls: R.CV, n: 1 }, { cls: R.DDG, n: 2 }, { cls: R.FFG, n: 2 },
          ]),
          subs: 0, mpa: 1, bombers: 2,
        },
        neutral: { merchants: 7, trawlers: 2 },
      };
    },
  },

  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'BARRIER',
    name: 'OPERATION COLD IRON',
    tag: 'Anti-submarine · search',
    blurb: 'A hostile nuclear submarine is somewhere ahead of the convoy lane. Find it with sonobuoys, dipping sonar and a towed array before it finds the ships behind you.',
    subtitle: '{SEA} · barrier patrol',
    startTime: 4 * H + 40 * MIN,
    timeLimit: 5 * H,
    difficulty: 'One problem, done properly',
    briefing: [
      'A {ADJ} {SUB} came out through {GATE} nine hours ago and has not been seen since. Sound surveillance holds a probable transit into the {SEA}, and the convoy lane runs straight through it.',
      'You are the barrier. Four hulls, two Poseidons and whatever you can put in the water. He is quiet, he is deep, and he is between you and the ships you are covering.',
      'A towed array only hears at slow speed. A sonobuoy hears for an hour after you have gone home. A dipping sonar hears exactly where you put it and nowhere else. Use all three, and remember that going active tells him precisely where you are.',
      'Kill him before he reaches the lane. If you cannot kill him, at least hold contact — a submarine being tracked is a submarine that cannot set up.',
    ],
    objectivePoint: { x: -20000, z: -30000, name: 'BARRIER CENTRE', radius: 40000 },
    intent: [
      'Hold the barrier. Something is trying to get through it submerged, and the only thing that finds a quiet boat is patience and a sensor in the right water — a towed array below the layer, or buoys laid where he has to cross.',
      'Your helicopters are the reach here, not your missiles. A dipping sonar puts an ear anywhere you like for twenty minutes at a time, and a barrier laid an hour ago has run out of battery. Relay them so the line never has a hole in it.',
    ],
    caution: 'Active sonar finds him faster and tells him exactly where you are. Choose deliberately which of those two you would rather have.',
    objectives: [
      { id: 'DETECT', text: 'Gain contact on the submarine', detail: 'Any track, any quality, on the subsurface contact', key: true,
        check: (w, m, c) => c.subTracks.length > 0 },
      { id: 'HOLD', text: 'Develop the contact to TQ3 or better', detail: 'A torpedo needs somewhere to be dropped', key: true,
        check: (w, m, c) => c.subTq >= 3 },
      { id: 'KILL', text: 'Sink the submarine', key: true,
        check: (w, m, c) => c.redSubs.length > 0 && c.redSubs.every(u => !u.alive) },
      { id: 'INTACT', text: 'No friendly losses', negative: true,
        check: (w, m, c) => c.blueShips.every(u => u.alive) },
    ],
    phase: (w, m, c) => {
      if (c.inbound > 0 || c.inboundTorpedoes > 0) return 'DEFEND';
      if (m.done('KILL')) return 'COMPLETE';
      if (!m.done('DETECT')) return 'SEARCH';
      if (!m.done('HOLD')) return 'DEVELOP';
      return 'PROSECUTE';
    },
    outcome: (w, m, c) => {
      if (m.done('KILL')) return { status: 'SUCCESS', reason: 'The submarine is on the bottom. The lane is open.' };
      const lost = c.blueShips.filter(u => !u.alive).length;
      if (lost >= 2) return { status: 'FAILURE', reason: 'Two hulls lost to a submarine you never held. The barrier has failed.' };
      if (c.elapsed > w.scenario.timeLimit) {
        return { status: 'FAILURE', reason: 'The convoy is entering the lane and the submarine is still out there somewhere.' };
      }
      return null;
    },
    debriefLine: (w, m, c) => {
      const first = w.stats.ledger?.firsts.find(f => f.side === SIDE.BLUE && c.redSubs.some(r => r.id === f.targetId));
      if (!first) return 'The submarine was never held.';
      return `The submarine was first held by ${first.by} at ${nmText(first.range)}, ${minText(first.t - m.startedAt)} in.${m.done('KILL') ? ' She was sunk.' : m.done('HOLD') ? ' She was tracked but not sunk.' : ' Contact was not developed into a track that could be attacked.'}`;
    },
    spec: (seed, rng, R) => {
      const brg = rng.range(-2.2, 2.2), rge = rng.range(45000, 95000);
      return {
        posture: 'COLD',
        blue: blue(-20000, -120000, 12, [
          { cls: 'DDG_FLIGHT_IIA', n: 1 }, { cls: 'FFG_CONSTELLATION', n: 3 },
          { cls: 'SSN_VIRGINIA', n: 1 },
        ]),
        red: {
          sag: redSag(240000, 250000, 200, []),
          subs: 1, mpa: 0, bombers: 0,
          subAnchor: { x: -20000 + Math.sin(brg) * rge, z: -30000 + Math.cos(brg) * rge },
          // The transit the briefing describes: from where he is now, through the barrier centre,
          // and on out the far side towards the lane.
          subBarrier: { ax: -20000 + Math.sin(brg) * rge, az: -30000 + Math.cos(brg) * rge,
            bx: -20000 - Math.sin(brg) * 90000, bz: -30000 - Math.cos(brg) * 90000,
            speed: 5.5 },   // a transit, at about eleven knots: faster than a patrol, and louder
        },
        neutral: { merchants: 6, trawlers: 4 },
      };
    },
  },

  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'NORTH_ANCHOR',
    name: 'OPERATION NORTH ANCHOR',
    tag: 'Escort · search · strike',
    blurb: 'Get the landing force to POINT OSCAR. A hostile surface action group is somewhere in four hundred miles of empty water and outranges everything you own.',
    subtitle: '{SEA} · Task Force 44',
    startTime: 5 * H + 15 * MIN,
    timeLimit: 7.5 * H,
    difficulty: 'The full problem',
    briefing: [
      'Two hours ago a {ADJ} surface action group came out through {GATE} and went dark. Fleet intelligence puts them somewhere in the shaded box — a hundred and sixty thousand square miles of empty grey water, five and a half hours stale.',
      'Task Force 44 is escorting GRANITE BAY and CAPE HATTERAS north to POINT OSCAR. The landing force embarked in GRANITE BAY has to be there. That is the mission; everything else is in support of it.',
      'The SAG is built around a {LEAD} carrying {LEAD_ASM} with a reach of {LEAD_REACH_WORDS}. If he finds you first, you will not get to choose the terms of the engagement.',
      'Find him. Get a weapons-quality track. Hold it long enough for your missiles to arrive. And keep your emissions off the air until the moment shooting is better than hiding.',
    ],
    objectivePoint: { x: 30000, z: 20000, name: 'POINT OSCAR', radius: 30000 },
    intent: [
      'Find the surface action group before it finds you. Build a firing solution out of whatever sensors you can put over the horizon, keep custody of it while your missiles are in the air, and get GRANITE BAY to POINT OSCAR.',
      'KEARSARGE BAY is your reach. Her wing can put weapons where no launcher in this force can, but a deck is a queue — an anti-ship fit is thirty minutes of ordnance work per aircraft, and nothing is catapulted while somebody is landing. Decide what you are building before you know you need it.',
    ],
    caution: 'Positive identification before launch. There is neutral traffic all over this water, and a seeker cannot tell a frigate from a container ship.',
    hints: true,
    objectives: [
      { id: 'FIND', text: 'Locate the {ADJ} surface action group', detail: 'Gain a track of any quality on a hostile surface combatant', key: true,
        check: (w, m, c) => c.sagTracks.length > 0 },
      { id: 'TQ', text: 'Develop a weapons-quality track (TQ4+)', detail: 'A firing solution needs an error ellipse smaller than a missile seeker basket', key: true,
        check: (w, m, c) => c.bestTq >= WEAPONS_QUALITY_TQ },
      { id: 'CG', text: 'Neutralise the {LEAD}', detail: 'She carries {LEAD_ASM} with a {LEAD_REACH} reach — she is the threat', key: true,
        check: (w) => flagshipSunk(w) },
      { id: 'ESCORTS', text: 'Destroy at least three hostile escorts',
        check: (w, m, c) => c.redSurface.filter(u => !u.alive && !u.sagLead).length >= 3 },
      { id: 'OSCAR', text: 'Escort GRANITE BAY to POINT OSCAR', detail: 'The landing force has to arrive. That is the mission.', key: true,
        check: (w, m) => m.reached('LPD') },
      { id: 'HVU', text: 'Both high value units survive', negative: true,
        check: (w, m, c) => c.hvus.every(u => u.alive) },
    ],
    phase: (w, m, c) => {
      if (c.inbound > 0) return 'DEFEND';
      if (!m.done('FIND')) return 'SEARCH';
      if (!m.done('TQ')) return 'DEVELOP';
      if (!m.done('CG')) return 'STRIKE';
      if (!m.done('OSCAR')) return 'TRANSIT';
      return 'COMPLETE';
    },
    outcome: (w, m, c) => {
      const lpd = w.units.find(u => u.className === 'LPD');
      if (lpd && !lpd.alive) return { status: 'FAILURE', reason: 'GRANITE BAY is lost with the landing force embarked. The operation is over.' };
      if (m.done('OSCAR') && m.done('CG')) return { status: 'SUCCESS', reason: 'GRANITE BAY is at POINT OSCAR and the hostile surface action group has been broken.' };
      if (m.done('OSCAR') && c.redAlive.length === 0) return { status: 'SUCCESS', reason: `Objective secured. The ${w.scenario.lex.SEA} belongs to Task Force 44.` };
      if (c.elapsed > w.scenario.timeLimit) return { status: 'FAILURE', reason: 'The landing window has closed. GRANITE BAY did not reach POINT OSCAR in time.' };
      return null;
    },
    debriefLine: (w, m, c) => {
      const tq = w.stats.timeToFirstWeaponsQuality;
      const blue = asmRounds(w, SIDE.BLUE);
      const a = tq !== null ? `The first weapons-quality track came ${minText(tq)} in` : 'There was never a weapons-quality track';
      const b = blue.length ? `the first anti-ship round left ${minText(blue[0].t0 - m.startedAt)} in (${hits(blue)} of ${blue.length} hit)` : 'no anti-ship round was fired';
      return `${a}; ${b}. GRANITE BAY ${m.done('OSCAR') ? 'reached' : 'did not reach'} POINT OSCAR.`;
    },
    spec: (seed, rng, R) => {
      // The enemy in polar coordinates about the objective, so the bearing is a
      // real unknown rather than a memorised one.
      const OBJ = { x: 30000, z: 20000 };
      const brg = (-75 + rng.range(0, 150)) * D2R;
      const rge = rng.range(185000, 295000);
      const rx = OBJ.x + Math.sin(brg) * rge, rz = OBJ.z + Math.cos(brg) * rge;
      return {
        posture: 'COLD',
        blue: blue(-20000, -200000, 8, [
          { cls: 'DDG_FLIGHT_IIA', n: 2 }, { cls: 'FFG_CONSTELLATION', n: 2 },
          { cls: 'CVN_FORD', n: 1 }, { cls: 'LPD', n: 1 },
          { cls: 'AOE', n: 1 }, { cls: 'SSN_VIRGINIA', n: 1 },
        ]),
        red: {
          sag: redSag(rx, rz, (Math.atan2(OBJ.x - rx, OBJ.z - rz) + rng.range(-0.22, 0.22)) / D2R, [
            { cls: R.LEAD, n: 1 }, { cls: R.DDG, n: 2 }, { cls: R.FFG, n: 2 },
          ]),
          subs: 1, mpa: 1, bombers: 4,
        },
        neutral: { merchants: 9, trawlers: 3 },
      };
    },
  },

  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'GAUNTLET',
    name: 'OPERATION CLEAN HANDS',
    tag: 'Identification · rules of engagement',
    blurb: 'Heavy neutral traffic, a hostile hiding inside it, and weapons free. Get through without killing anybody who did not deserve it.',
    subtitle: '{SEA} · congested waters',
    startTime: 11 * H + 10 * MIN,
    timeLimit: 4 * H,
    difficulty: 'The hardest thing this game asks',
    briefing: [
      'The northern shipping lanes are packed. Fourteen merchant hulls and a fishing fleet working the shelf edge, and somewhere in the middle of it a {ADJ} task group that has been told to look exactly like everybody else.',
      'A seeker cannot tell a frigate from a container ship. You can — but only if you go and look, and looking takes a sensor that is then not looking anywhere else.',
      'Weapons are free. That is not permission, it is exposure. Every hull you put on the bottom that turns out to be carrying grain is an international incident and it will be in your record.',
      'Positive identification before launch. Take the time. The one thing worse than a hostile getting through is a neutral that did not.',
    ],
    objectivePoint: { x: 40000, z: 60000, name: 'WAYPOINT ROMEO', radius: 34000 },
    intent: [
      'This water is full of people who are not shooting at you. Get the task force through it without killing any of them, and without letting the one that is hostile get inside your screen because you were being careful.',
      'Identification is the whole mission. An emitter fingerprint, a visual pass by a helicopter, a course that makes no commercial sense — build the picture before the rules of engagement force your hand rather than after.',
    ],
    caution: 'Every round you fire here is one you will have to justify. So is every one you did not.',
    objectives: [
      { id: 'ID', text: 'Positively identify six surface contacts', detail: 'Visual or electro-optical identification — not a radar return', key: true,
        check: (w, m, c) => c.table.list.filter(t => t.identityLocked && t.domain === DOMAIN.SURFACE).length >= 6 },
      { id: 'HOSTILE', text: 'Find the hostile group inside the traffic', key: true,
        check: (w, m, c) => c.sagTracks.length > 0 },
      { id: 'KILL', text: 'Destroy at least two hostile combatants', key: true,
        check: (w, m, c) => c.redSurface.filter(u => !u.alive).length >= 2 },
      { id: 'CLEAN', text: 'No neutral vessel destroyed by TF-44', negative: true, key: true,
        check: (w) => !w.stats.neutralLosses.some(l => l.by === SIDE.BLUE) },
    ],
    phase: (w, m, c) => {
      if (c.inbound > 0) return 'DEFEND';
      if (m.done('KILL')) return 'COMPLETE';
      if (!m.done('HOSTILE')) return 'SORT';
      return 'ENGAGE';
    },
    outcome: (w, m, c) => {
      const killed = w.stats.neutralLosses.filter(l => l.by === SIDE.BLUE).length;
      if (killed >= 2) return { status: 'FAILURE', reason: `${killed} neutral vessels destroyed by this task force. The operation is finished and so are you.` };
      if (m.done('KILL') && m.done('CLEAN')) return { status: 'SUCCESS', reason: 'The hostile group is broken and not one neutral hull was touched. That is the job.' };
      if (c.elapsed > w.scenario.timeLimit) {
        return killed === 0
          ? { status: 'SUCCESS', reason: 'Transit complete with clean hands, though the hostile group slipped away.' }
          : { status: 'FAILURE', reason: 'Time expired, and there is a neutral hull on the bottom with your name on it.' };
      }
      return null;
    },
    debriefLine: (w, m, c) => {
      const blue = asmRounds(w, SIDE.BLUE);
      const neutral = w.stats.neutralLosses.filter(l => l.by === SIDE.BLUE).length;
      return `${plural(blue.length, 'anti-ship round', 'anti-ship rounds')} fired, ${hits(blue)} hit. ${neutral ? `${plural(neutral, 'neutral hull was', 'neutral hulls were')} sunk by the force.` : 'No neutral hull was sunk.'}`;
    },
    spec: (seed, rng, R) => {
      const brg = rng.range(-1.3, 1.3), rge = rng.range(90000, 150000);
      const rx = 40000 + Math.sin(brg) * rge, rz = 60000 + Math.cos(brg) * rge;
      return {
        posture: 'WARM',
        blue: blue(-10000, -90000, 18, [
          { cls: 'DDG_FLIGHT_IIA', n: 2 }, { cls: 'FFG_CONSTELLATION', n: 2 },
          { cls: 'LPD', n: 1 },
        ]),
        red: {
          sag: redSag(rx, rz, (Math.atan2(-rx, -rz) + rng.range(-0.5, 0.5)) / D2R, [
            { cls: R.DDG, n: 1 }, { cls: R.FFG, n: 2 },
          ]),
          subs: 0, mpa: 1, bombers: 0,
        },
        neutral: { merchants: 14, trawlers: 7 },
      };
    },
  },
];

/**
 * Everything that can be played: the drills first, shortest and simplest, then the missions. A
 * player who has never chosen starts at the top of this list, and "next" walks down it.
 */
export const SCENARIOS = [...DRILLS, ...MISSIONS];
export { DRILLS };

export function scenarioById(id) {
  return SCENARIOS.find(s => s.id === id) || SCENARIOS[0];
}

export { KESTREL };
