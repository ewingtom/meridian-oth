import { SIDE, DOMAIN, EMCON, D2R, NM } from './constants.js';
import { layoutBlue, layoutRed } from './forces.db.js';

/**
 * The drills: five short missions, one idea each.
 *
 * Each is an ordinary mission entry (see scenarios.db.js) with a `drill` block that narrows the
 * game down to the one idea it teaches:
 *
 *   order       its place on the ladder
 *   topic       the manual page ("How it works") that explains it
 *   idea        the one sentence it teaches, shown on the card, the briefing and the debrief
 *   hide        controls the drill takes away ('engage': no offensive fire from the contact panel)
 *   signals     staff signal kinds that may fire (an empty list: none)
 *   hints       general staff advice that may be given (Mission._hints ids)
 *   redEmcon    hold the opposing ships' emissions fixed ('FULL' or 'PASSIVE')
 *   redHoldFire the opposing commander launches no strike of his own
 *   blueEmcon   the force's emissions at the start, whatever the opening says
 *   intelAgeH   how old the intelligence box is at the start, in hours
 *
 * The definition also carries `coach` (drill advice, called with the mission each check) and
 * `debriefLine` (the sentence at the top of the debrief), both written for that drill alone.
 *
 * These are the first rung of the seventeen-drill ladder in docs/c5isrt/proposal-curriculum.md.
 */

const MIN = 60, H = 3600;

function blue(x, z, courseDeg, ships) {
  const a = { x, z, course: courseDeg * D2R };
  return { ...a, units: layoutBlue(ships, a) };
}
function redSag(x, z, courseDeg, ships) {
  const a = { x, z, course: courseDeg * D2R };
  return { ...a, units: layoutRed(ships, a) };
}
const nm = (m) => `${Math.round(m / NM)} nm`;
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/** Tracks in the player's picture that are truly an opposing surface ship. */
function redShipTracks(c) {
  return c.table.list.filter(t => !t.faded && c.redSurface.some(r => r.id === t.truthId));
}
function heardBy(t) {
  return [...t.contributors.values()].filter(k => k.kind === 'ESM');
}
/** Has any ship of the force radiated since the drill began? Remembered, so it cannot unhappen. */
function shipsRadiated(m, c) {
  if (!m._loud) {
    const loud = c.blueShips.find(u => u.alive && u.emcon === EMCON.FULL);
    if (loud) m._loud = { t: m.world.time, name: loud.name };
  }
  return m._loud;
}

/** Opposing rounds that reached one of the player's ships. */
function redHits(w) {
  const L = w.stats.ledger;
  return L ? L.rounds.filter(r => r.side === SIDE.RED && r.fate === 'HIT').length : 0;
}

const QUIET = {
  id: 'QUIET', text: 'No ship of yours radiates', negative: true,
  detail: 'Aircraft may use their radar; the ships stay passive',
  check: (w, m, c) => !shipsRadiated(m, c),
};

export const DRILLS = [
  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'D_LISTEN',
    name: 'DRILL 1 · LISTENING WATCH',
    tag: 'Drill · what a bearing tells you',
    blurb: 'Your destroyer is silent. Somebody to the north has a radar on. Turn what you hear into a position without lighting up your ship.',
    subtitle: '{SEA} · drill',
    startTime: 9 * H,
    timeLimit: 40 * MIN,
    difficulty: 'One idea, about ten minutes',
    drill: {
      topic: 'bearing', order: 1, idea: 'Listening is safe and cheap. It tells you where to look, not where he is.',
      hide: ['engage'], signals: [], hints: [], redEmcon: 'FULL', redHoldFire: true, blueEmcon: 'PASSIVE',
    },
    briefing: [
      'A {ADJ} warship is somewhere to the north with its surface-search radar turned on. Your destroyer is passive: her ESM will hear that radar long before it can see you.',
      'What ESM gives you is a bearing: a line on the plot that the ship is somewhere along. It does not say how far.',
      'POSEIDON 71 is airborne. Fly her down the bearing and let her find the end of it, by her own radar or by a second bearing from a different angle.',
      'Your ships stay passive. The aircraft may radiate.',
    ],
    objectivePoint: { x: 0, z: -40000, name: 'STATION LIMA', radius: 30000 },
    intent: ['Hear the radar, then turn the bearing into a position good enough to steer a sensor onto: track quality 3.'],
    caution: 'Keep the ships passive. A ship that radiates is heard as far off as she can hear.',
    objectives: [
      { id: 'HEAR', text: 'Hear the hostile radar', detail: 'An ESM bearing on the hostile ship', key: true,
        check: (w, m, c) => redShipTracks(c).some(t => heardBy(t).length) },
      { id: 'FIX', text: 'Turn the bearing into a position', detail: 'Track quality 3 or better on the hostile ship', key: true,
        check: (w, m, c) => redShipTracks(c).some(t => t.tq >= 3) },
      QUIET,
    ],
    phase: (w, m, c) => (!m.done('HEAR') ? 'LISTEN' : !m.done('FIX') ? 'FIX' : 'COMPLETE'),
    outcome: (w, m, c) => {
      if (m.done('FIX')) {
        return { status: 'SUCCESS', reason: m.done('QUIET') ? 'Fixed, and the ships never made a sound.' : 'Fixed, though a ship radiated to do it.' };
      }
      if (c.elapsed > w.scenario.timeLimit) return { status: 'FAILURE', reason: 'Time is up and the bearing is still only a bearing.' };
      return null;
    },
    coach: (m, w, c) => {
      if (m.done('HEAR') && !m.done('FIX')) {
        m.hint('D_LISTEN_LINE',
          'That line on the plot is everything ESM knows: a direction. He could be twenty miles down it or two hundred. Send POSEIDON 71 along it.',
          { priority: 'PRIORITY', card: true, topic: 'bearing', drill: true });
      }
    },
    debriefLine: (w, m, c) => {
      const first = w.stats.ledger?.firsts.find(f => f.side === SIDE.BLUE && c.redSurface.some(r => r.id === f.targetId));
      const fixT = m.objectives.find(o => o.id === 'FIX')?.doneAt;
      return first
        ? `First heard by ${first.by} at ${nm(first.range)}, ${mmss(first.t - m.startedAt)} into the drill.${m.done('FIX') ? ' Fixed by the end.' : ' Never fixed.'}${m._loud ? ` ${m._loud.name} radiated at ${mmss(m._loud.t - m.startedAt)}.` : ''}`
        : 'The radar was never heard.';
    },
    spec: (seed, rng, R) => {
      const bx = 0, bz = -40000;
      const brg = rng.range(-0.7, 0.7), rge = rng.range(150000, 210000);
      const rx = bx + Math.sin(brg) * rge, rz = bz + Math.cos(brg) * rge;
      return {
        posture: 'COLD',
        // POSEIDON 71 starts in a tight orbit over the destroyer, so the two of them hear along
        // the same line and nothing is fixed until the player sends her somewhere else.
        blue: { ...blue(bx, bz, 0, [{ cls: 'DDG_FLIGHT_IIA', n: 1 }]), mpa: 1, aew: 0, mpaAt: { dx: 0, dz: -4000, ox: 0, oz: -4000, r: 5000 } },
        red: { sag: redSag(rx, rz, rng.range(0, 360), [{ cls: R.FFG, n: 1 }]), subs: 0, mpa: 0, bombers: 0 },
        neutral: { merchants: 3, trawlers: 1 },
      };
    },
  },

  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'D_CROSS',
    name: 'DRILL 2 · CROSS THE BEARINGS',
    tag: 'Drill · two lines make a fix',
    blurb: 'Two silent frigates both hear the same radar. One bearing is a line; two from well apart are a position. Get the angle between them wide enough.',
    subtitle: '{SEA} · drill',
    startTime: 10 * H,
    timeLimit: 12 * MIN,
    difficulty: 'One idea, about ten minutes',
    drill: {
      topic: 'bearing', order: 2, idea: 'Two bearings from well apart make a position. The wider the angle between them, the smaller the error.',
      hide: ['engage'], signals: [], hints: [], redEmcon: 'FULL', redHoldFire: true, blueEmcon: 'PASSIVE',
    },
    briefing: [
      'A {ADJ} destroyer is radiating somewhere ahead, close: a ship can only hear a radar that is above her own horizon. Both your frigates will hear her, and each will draw its own bearing on the plot.',
      'Where the two lines cross is where she is, give or take. If the two frigates are close together the lines cross at a shallow angle and the error is long and thin. Move one of them out to the side and the cross sharpens.',
      'There is no aircraft on this one, and the visibility is too poor to see her. The ships do the work, passive, by moving.',
    ],
    objectivePoint: { x: 0, z: -60000, name: 'STATION MIKE', radius: 30000 },
    intent: ['Hold the destroyer on two bearings at once, and move the frigates until the fix reaches track quality 3. You have twelve minutes.'],
    caution: 'Keep the ships passive. The point is to fix her without being heard.',
    objectives: [
      { id: 'HEAR', text: 'Hear the hostile radar', detail: 'An ESM bearing on the hostile ship', key: true,
        check: (w, m, c) => redShipTracks(c).some(t => heardBy(t).length) },
      { id: 'TWO', text: 'Hold her on two bearings at once', detail: 'ESM from two different ships on the same track',
        check: (w, m, c) => redShipTracks(c).some(t => new Set(heardBy(t).map(k => k.unit?.id)).size >= 2) },
      { id: 'FIX', text: 'Cross-fix her', detail: 'Track quality 3 or better', key: true,
        check: (w, m, c) => redShipTracks(c).some(t => t.tq >= 3) },
      QUIET,
    ],
    phase: (w, m, c) => (!m.done('HEAR') ? 'LISTEN' : !m.done('FIX') ? 'CROSS' : 'COMPLETE'),
    outcome: (w, m, c) => {
      if (m.done('FIX')) return { status: 'SUCCESS', reason: m.done('QUIET') ? 'Cross-fixed on bearings alone, and never heard doing it.' : 'Fixed, though a ship radiated to do it.' };
      if (c.elapsed > w.scenario.timeLimit) return { status: 'FAILURE', reason: 'Time is up. The bearings never crossed well enough to make a position.' };
      return null;
    },
    coach: (m, w, c) => {
      if (m.done('TWO') && !m.done('FIX')) {
        m.hint('D_CROSS_ANGLE',
          'Both frigates hold her, but they are looking from nearly the same place, so the lines cross at a shallow angle. Take one of them out to the side, across the line of bearing.',
          { priority: 'PRIORITY', card: true, topic: 'bearing', drill: true });
      }
    },
    debriefLine: (w, m, c) => {
      const fixT = m.objectives.find(o => o.id === 'FIX')?.doneAt;
      const best = Math.max(0, ...redShipTracks(c).map(x => x.tq));
      // Left where they started, the two bearings run nearly parallel and take the best part of
      // an hour to make a position (measured on three seeds: 16, 20 and 64 minutes).
      return fixT !== undefined
        ? `Cross-fixed ${mmss(fixT - m.startedAt)} in. Left where they started, the same two frigates take between a quarter of an hour and an hour.`
        : `Not fixed; best track quality ${best}. Two bearings from nearly the same place cross at a shallow angle and make a long, thin error.`;
    },
    spec: (seed, rng, R) => {
      const bx = 0, bz = -60000;
      // A ship hears a radar only over the horizon it shares with it: some forty kilometres
      // between masts. So she is close, and the frigates start close together, so the first
      // cross is poor and moving one of them out is the lesson.
      const brg = rng.range(-0.4, 0.4), rge = rng.range(38000, 46000);
      const rx = bx + Math.sin(brg) * rge, rz = bz + Math.cos(brg) * rge;
      return {
        posture: 'COLD',
        // Low cloud and rain: at this range a camera would otherwise see her mast and the lesson
        // would be over before it started.
        weather: 'OVERCAST',
        blue: (() => {
          // One frigate eight kilometres astern of the other along the line of bearing, so the
          // two bearings start nearly parallel.
          const f = blue(bx, bz, brg / D2R, [{ cls: 'FFG_CONSTELLATION', n: 2 }]);
          f.units[1].x = bx - Math.sin(brg) * 8000; f.units[1].z = bz - Math.cos(brg) * 8000;
          return { ...f, mpa: 0, aew: 0 };
        })(),
        red: { sag: redSag(rx, rz, rng.range(0, 360), [{ cls: R.DDG, n: 1 }]), subs: 0, mpa: 0, bombers: 0 },
        neutral: { merchants: 3, trawlers: 1 },
      };
    },
  },

  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'D_STALE',
    name: 'DRILL 3 · THE STALE BOX',
    tag: 'Drill · old information covers more sea',
    blurb: 'An hour-old report puts a quiet group inside a box. Every minute you wait, the box is bigger. Find them before it outgrows your search.',
    subtitle: '{SEA} · drill',
    startTime: 13 * H,
    timeLimit: 75 * MIN,
    difficulty: 'One idea, about ten minutes',
    drill: {
      topic: 'stale', order: 3, idea: 'A report is about the past. The longer since it was true, the more sea it covers.',
      hide: ['engage'], signals: [], hints: [], redEmcon: 'PASSIVE', redHoldFire: true, blueEmcon: 'PASSIVE', intelAgeH: 1,
    },
    briefing: [
      'An hour ago something reported a {ADJ} surface group inside the box on your plot. They are not radiating, so there is nothing to hear.',
      'The box grows on the plot at the speed they could be making. It is already bigger than it was when the report was written, and it will keep growing until something looks.',
      'POSEIDON 71 is yours. Her radar will find them, and they will hear it when she turns it on. Decide where to look first.',
    ],
    objectivePoint: { x: 0, z: -80000, name: 'STATION NOVEMBER', radius: 30000 },
    intent: ['Find the group, then fix them to track quality 3, before the time runs out.'],
    caution: 'Every minute you spend deciding is sea they could have crossed.',
    objectives: [
      { id: 'FIND', text: 'Find the surface group', detail: 'Any track on an opposing ship', key: true,
        check: (w, m, c) => redShipTracks(c).length > 0 },
      { id: 'FIX', text: 'Fix them', detail: 'Track quality 3 or better', key: true,
        check: (w, m, c) => redShipTracks(c).some(t => t.tq >= 3) },
    ],
    phase: (w, m, c) => (!m.done('FIND') ? 'SEARCH' : !m.done('FIX') ? 'FIX' : 'COMPLETE'),
    outcome: (w, m, c) => {
      if (m.done('FIX')) return { status: 'SUCCESS', reason: 'Found and fixed inside the box.' };
      if (c.elapsed > w.scenario.timeLimit) return { status: 'FAILURE', reason: 'Time is up. The box grew faster than the search.' };
      return null;
    },
    coach: (m, w, c) => {
      if (c.elapsed > 8 * MIN && !m.done('FIND')) {
        m.hint('D_STALE_GROW',
          'The report gets older every minute you search. At eighteen knots they cover a mile every three and a half minutes, in any direction. Search where they could be now, not where they were reported.',
          { priority: 'PRIORITY', card: true, topic: 'stale', drill: true });
      }
    },
    debriefLine: (w, m, c) => {
      const fT = m.objectives.find(o => o.id === 'FIND')?.doneAt;
      const age = (w.scenario.intelBox?.age || 0) + ((fT ?? w.time) - m.startedAt);
      const grow = age * 18 * 0.514444;
      return fT !== undefined
        ? `Found ${mmss(fT - m.startedAt)} in, when the report was ${(age / 3600).toFixed(1)} hours old and could have been ${nm(grow)} out in any direction.`
        : `Never found. By the end the report was ${(age / 3600).toFixed(1)} hours old: ${nm(grow)} of possible movement in any direction.`;
    },
    spec: (seed, rng, R) => {
      const bx = 0, bz = -80000;
      // Far enough out that her radar, switched on where she starts, does not reach them: she
      // has to be sent somewhere, and the box says where.
      const brg = rng.range(-0.6, 0.6), rge = rng.range(480000, 560000);
      const rx = bx + Math.sin(brg) * rge, rz = bz + Math.cos(brg) * rge;
      return {
        posture: 'COLD',
        blue: { ...blue(bx, bz, 0, [{ cls: 'DDG_FLIGHT_IIA', n: 1 }]), mpa: 1, aew: 0, mpaAt: { dx: 0, dz: 10000, ox: 0, oz: 10000, r: 12000 } },
        red: { sag: redSag(rx, rz, rng.range(0, 360), [{ cls: R.DDG, n: 1 }, { cls: R.FFG, n: 1 }]), subs: 0, mpa: 0, bombers: 0 },
        neutral: { merchants: 4, trawlers: 2 },
      };
    },
  },

  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'D_DARK',
    name: 'DRILL 4 · DARK TRANSIT',
    tag: 'Drill · radiating gets you found',
    blurb: 'Take two ships forty miles north while a patrol aircraft hunts for you. Your radar would show you more, and show you to him.',
    subtitle: '{SEA} · drill',
    startTime: 2 * H,
    timeLimit: 3 * H,
    difficulty: 'One idea, about ten minutes at speed',
    drill: {
      topic: 'emcon', order: 4, idea: 'Whatever you radiate is heard further off than it can see. Silence is a defence.',
      hide: ['engage'], signals: [], hints: ['EMCON_WARN', 'RED_MPA'], redHoldFire: true, blueEmcon: 'PASSIVE',
      // He searches by listening, as a patrol aircraft does when it does not want to be heard.
      redScoutEmcon: 'PASSIVE',
    },
    briefing: [
      'You have to get a destroyer and a frigate to STATION OSCAR, forty miles north. A {ADJ} {MPA} is searching this water for you.',
      'He is listening, not radiating: his ESM hears any radar well beyond the range it can see. A ship that radiates gives him a bearing, and from a moving aircraft enough bearings make a position.',
      'Get there without him ever holding you well enough to report a position.',
    ],
    objectivePoint: { x: 0, z: -45000, name: 'STATION OSCAR', radius: 15000 },
    intent: ['Reach STATION OSCAR without the patrol aircraft holding either ship at track quality 3 or better.'],
    caution: 'Speed shortens the transit; silence shortens the range he can find you at. You may need both.',
    objectives: [
      { id: 'ARRIVE', text: 'Reach STATION OSCAR', key: true,
        check: (w, m, c) => { const g = w.blueGuide, p = w.scenario.objectivePoint; return !!g && g.alive && Math.hypot(g.x - p.x, g.z - p.z) < p.radius; } },
      { id: 'UNSEEN', text: 'Never held well by the hunter', detail: 'His picture never holds a ship of yours at track quality 3', negative: true, key: true,
        check: (w, m) => {
          const red = w.picture(SIDE.RED);
          const best = red ? red.list.filter(t => !t.faded && t.truthRef?.side === SIDE.BLUE && t.domain === DOMAIN.SURFACE)
            .reduce((a, t) => Math.max(a, t.tq), 0) : 0;
          if (best > (m._redBest?.tq || 0)) m._redBest = { tq: best, t: w.time };
          return (m._redBest?.tq || 0) < 3;
        } },
    ],
    phase: (w, m, c) => (m.done('ARRIVE') ? 'COMPLETE' : 'TRANSIT'),
    outcome: (w, m, c) => {
      if (m.done('ARRIVE')) return { status: m.done('UNSEEN') ? 'SUCCESS' : 'FAILURE', reason: m.done('UNSEEN') ? 'Across, and he never held you.' : 'Across, but he held you well enough to report.' };
      if (c.elapsed > w.scenario.timeLimit) return { status: 'FAILURE', reason: 'Time is up short of STATION OSCAR.' };
      return null;
    },
    debriefLine: (w, m, c) => {
      const b = m._redBest;
      return `${b && b.tq ? `The hunter's best hold on you was track quality ${b.tq}, ${mmss(b.t - m.startedAt)} in.` : 'The hunter never held you at all.'}${m._loud ? ` ${m._loud.name} first radiated ${mmss(m._loud.t - m.startedAt)} in.` : ' Neither ship radiated.'}`;
    },
    coach: (m, w, c) => { shipsRadiated(m, c); },
    spec: (seed, rng, R) => {
      const bx = rng.range(-20000, 20000), bz = -120000;
      return {
        posture: 'COLD',
        blue: { ...blue(bx, bz, 0, [{ cls: 'DDG_FLIGHT_IIA', n: 1 }, { cls: 'FFG_CONSTELLATION', n: 1 }]), mpa: 0, aew: 0 },
        // The surface group is far off and holds fire; it is there because a navy has one. The
        // hunter starts a hundred kilometres north and works a box over the route.
        red: {
          sag: redSag(rng.range(-150000, 150000), 420000, 180, [{ cls: R.FFG, n: 1 }]), subs: 0, mpa: 1, bombers: 0,
          mpaAt: { x: rng.range(-40000, 40000), z: 0 },
          searchBox: { x: 0, z: -80000, w: 140000, h: 90000 },
        },
        neutral: { merchants: 6, trawlers: 3 },
      };
    },
  },

  // ════════════════════════════════════════════════════════════════════════
  {
    id: 'D_LIGHT',
    name: 'DRILL 5 · LIGHT UP',
    tag: 'Drill · you cannot shoot what you cannot see',
    blurb: 'Your force is silent and missiles are inbound. Your defences need your own radar to see them. Bring it up, in time.',
    subtitle: '{SEA} · drill',
    startTime: 18 * H,
    timeLimit: 20 * MIN,
    difficulty: 'One idea, about five minutes',
    drill: {
      topic: 'defence', order: 5, idea: 'Silence protects you until they have found you. Once the missiles are coming, the radar must come up.',
      hide: ['engage'], signals: [], hints: ['INBOUND', 'GO_ACTIVE'], redHoldFire: true, blueEmcon: 'PASSIVE',
      openingRounds: 12,
    },
    briefing: [
      'Your force has been found, and the salvo is in the air. Your ships are still passive from the night before.',
      'ESM will hear the seekers when they turn on. But your missiles are guided by your own radar: a ship that is not radiating cannot engage what it can only hear.',
      'Let nothing through.',
    ],
    objectivePoint: { x: 0, z: -100000, name: 'STATION PAPA', radius: 40000 },
    intent: ['Bring the force\'s radars up in time to engage the raid, so that no round reaches a ship.'],
    caution: 'There is no prize for staying quiet once they are shooting at you.',
    objectives: [
      { id: 'RADAR', text: 'Radar up while the raid is inbound', key: true,
        check: (w, m, c) => {
          if (!m._radarUpAt && c.blueShips.some(u => u.alive && u.emcon === EMCON.FULL)) m._radarUpAt = w.time;
          return !!m._radarUpAt;
        } },
      { id: 'CLEAN', text: 'No round reaches a ship', key: true, negative: true,
        check: (w) => redHits(w) === 0 },
    ],
    phase: (w, m, c) => (c.inbound > 0 ? 'DEFEND' : 'COMPLETE'),
    outcome: (w, m, c) => {
      // Measured with this twelve-round raid on three seeds against each navy: with the ships
      // left silent, rounds reached a ship in five runs of six; with the radars up, in none.
      const quiet = !w.weapons.some(o => o.alive && o.side === SIDE.RED);
      if ((c.elapsed > 4 * MIN && quiet) || c.elapsed > w.scenario.timeLimit) {
        const n = redHits(w);
        return n === 0
          ? { status: 'SUCCESS', reason: 'The raid is over and nothing reached a ship.' }
          : { status: 'FAILURE', reason: `${n === 1 ? 'One round' : `${n} rounds`} reached a ship.` };
      }
      return null;
    },
    debriefLine: (w, m, c) => {
      const L = w.stats.ledger;
      const red = L ? L.rounds.filter(r => r.side === SIDE.RED && r.cat === 'ASM') : [];
      const up = m._radarUpAt;
      const when = up ? `Radar came up ${mmss(up - m.startedAt)} in.` : 'The radars never came up.';
      return `${when} ${red.filter(r => r.fate === 'HIT').length} of ${red.length} rounds reached a ship.`;
    },
    spec: (seed, rng, R) => {
      const bx = 0, bz = -100000;
      const brg = rng.range(-1, 1), rge = rng.range(110000, 150000);
      const rx = bx + Math.sin(brg) * rge, rz = bz + Math.cos(brg) * rge;
      return {
        posture: 'HOT',
        blue: { ...blue(bx, bz, 10, [{ cls: 'DDG_FLIGHT_IIA', n: 1 }, { cls: 'FFG_CONSTELLATION', n: 1 }, { cls: 'AOE', n: 1 }]), mpa: 0, aew: 0 },
        red: { sag: redSag(rx, rz, Math.atan2(bx - rx, bz - rz) / D2R, [{ cls: R.DDG, n: 2 }, { cls: R.FFG, n: 2 }]), subs: 0, mpa: 0, bombers: 0 },
        neutral: { merchants: 2, trawlers: 1 },
      };
    },
  },
];
