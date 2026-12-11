import { SIDE, EMCON, ROE, IDENT, DOMAIN, NM, KNOT, AO_HALF, Rng, D2R, WEAPONS_QUALITY_TQ } from './constants.js';
import { World } from './World.js';
import { weapon } from './weapons.db.js';
import { platform } from './platforms.db.js';
import {
  HULL_NAMES, MERCHANT_NAMES, TRAWLER_NAMES,
  BLUE_CATALOGUE, posture, layoutBlue, layoutRed,
} from './forces.db.js';
import { opfor, lexicon, fmt, DEFAULT_OPFOR } from './opfor.js';
import { SCENARIOS, scenarioById, missionContext, KESTREL } from './scenarios.db.js';

/*
 * OPERATION NORTH ANCHOR — the Kestrel Sea, 0515 local.
 *
 * The scenario is built so that every phase forces one specific lesson, and the
 * player discovers each lesson by running into the physics rather than by reading
 * a tutorial box:
 *
 *   You cannot see. Your masts are 30 m tall and the enemy is 400 km away.
 *      -> the only fix is to put a sensor in the air. (radar horizon)
 *   The moment you radiate, he knows where you are and you still do not know
 *      where he is.                                    -> (EMCON asymmetry)
 *   You have a contact but you cannot shoot it, because "somewhere in this
 *      twenty-mile ellipse" is not a firing solution.  -> (track quality)
 *   You shot, and the missiles found nothing, because the ellipse was stale by
 *      the time they arrived.                          -> (custody / kill web)
 *   He shoots back with forty rounds arriving together. -> (saturation, layers)
 */

// Two pools, because a fishing vessel is an FV and a freighter is an MV.
//
// There was one list of ten for twelve hulls, and the last two wrapped — so the
// two trawlers on the bank were called MV NORDIC AURORA and MV KESTREL TRADER,
// which were also the names of two merchants out on the northern lane. Duplicate
// contacts on the same plot, with the wrong prefix, in an identification scenario
// where telling one neutral from another is the whole problem.

/*
 * A DIFFERENT SEA EVERY TIME.
 *
 * The seed defaulted to a constant, so every sortie was byte-identical: the same
 * surface group in the same water on the same bearing, the same submarine, the
 * same trawlers on the same bank. A player who had run it once already knew
 * where to look, and scouting — which is the entire first act — became a
 * formality they could skip.
 *
 * Pass a seed to reproduce a specific sortie (the briefing prints it, so a good
 * one can be replayed or handed to someone else). Pass nothing and you get a new
 * one.
 */
/**
 * The default order of battle — what Engage Now sails with, and what the editor
 * opens pre-filled so the player is editing a real task force rather than
 * assembling one from nothing.
 */
/**
 * The order of battle a scenario sails with — what Engage Now uses, and what
 * the editor opens pre-filled.
 *
 * Each scenario owns its own generator, because "where does the enemy start"
 * is the question that makes one mission different from another. The seed
 * feeds a private stream so the same seed replays the same sortie.
 */
export function defaultSpec(seed = (Math.random() * 0x7fffffff) | 0, scenarioId = 'NORTH_ANCHOR', nation = DEFAULT_OPFOR) {
  const rng = new Rng(seed);
  const def = scenarioById(scenarioId);
  // The scenario asks for roles; the navy says which real class fills each.
  const of = opfor(nation);
  const spec = def.spec(seed, rng, of.roles);
  spec.seed = seed;
  spec.scenario = def.id;
  spec.red.nation = of.id;
  spec.red.subCls = of.roles.SUB;
  spec.red.mpaCls = of.roles.MPA;
  spec.red.bomberCls = of.roles.BOMBER;
  return spec;
}

/**
 * Build the world from a FORCE SPEC — or from a seed, which makes one.
 *
 * The split is what lets a pre-mission editor exist at all. Everything about
 * which hulls are present and where they start now lives in a plain object that
 * either the generator or the player can produce, and this function does not
 * care which one handed it over.
 */
export function buildScenario(specOrSeed, scenarioId, nation) {
  const spec = (specOrSeed && typeof specOrSeed === 'object')
    ? specOrSeed
    : defaultSpec(specOrSeed === undefined ? undefined : specOrSeed, scenarioId, nation);
  const seed = spec.seed ?? 1;
  const rng = new Rng(seed);
  const def = scenarioById(spec.scenario || scenarioId);
  const OBJ = def.objectivePoint;
  const redX = spec.red.sag.x, redZ = spec.red.sag.z, redCourse = spec.red.sag.course;
  // Which navy this is, and the words for it. Everything the player reads —
  // briefing, objectives, signals, debrief — is filled in from this, so the text
  // names the fleet and the classes that are actually in the water.
  const of = opfor(spec.red.nation);
  spec.red.nation = of.id;
  const lex = lexicon(of.id, spec.red);

  // The world's own record of the mission it is. Everything scenario-specific
  // comes from the definition; everything about the sea is shared, because it
  // is the same sea.
  const scenario = {
    seed,
    id: def.id,
    name: def.name,
    subtitle: `${fmt(def.subtitle, lex)} · ${def.name.replace(/^OPERATION /, '')}`,
    // A paragraph whose tokens came out empty (the carrier line, when no carrier sails) is dropped.
    briefing: def.briefing.map(p => fmt(p, lex)).filter(p => p.trim()),
    nation: of.id,
    lex,
    startTime: def.startTime,
    timeLimit: def.timeLimit,
    objectivePoint: def.objectivePoint,
    posture: spec.posture,
    seaState: 3,
    weather: spec.weather || null,      // a lever on the setup screen; null is the usual changing weather
    // How much help the player asked for: NEWCOMER, REGULAR or PURIST. See Mission._coach.
    assist: spec.assist || 'REGULAR',
    // A drill narrows the game to one idea (see drills.db.js). Plain data only: what the world and
    // the interface need to know. The drill's own advice and debrief line stay on the definition.
    drill: def.drill ? { ...def.drill } : null,
    // A campaign mission: which campaign, which step (see campaign.db.js).
    campaign: spec.campaign || null,
    windDir: 210 * D2R,
    datum: KESTREL.datum,
    islands: KESTREL.islands,
    redAirbase: { ...KESTREL.redAirbase, name: of.airbase },
    blueAirbase: { ...KESTREL.blueAirbase, name: of.blueAirbase },
    redTruth: { x: redX, z: redZ, course: redCourse },
    // What INTELLIGENCE thinks, which is not the same thing. Deliberately a
    // vast box that does not start centred on the truth: the enemy commander
    // has the same problem the player does, and the time it takes him to solve
    // it is the time the player has to solve theirs first.
    redSearchBox: { x: rng.range(-90000, 90000), z: 70000, w: 600000, h: 280000, axis: 0 },
    intelBox: {
      x: redX + rng.range(-70000, 70000),
      z: redZ + rng.range(-55000, 55000),
      w: 300000, h: 210000,
      confidence: 'MODERATE',
      age: 5.5 * 3600,
    },
    // Where the SAG waits. A surface action group with no contact holds a
    // barrier across the approaches it is there to deny rather than charging at
    // an assumed position — which is also what makes the player's search a
    // solvable problem instead of a chase after a target that has left the box.
    redAdvanceTo: { x: redX * 0.6, z: redZ - 40000 },
    redPatrol: {
      ax: redX - 140000, az: redZ - 25000,
      bx: redX + 140000, bz: redZ + 25000,
    },
    // Where a submarine with no target patrols. A mission may give its own: this line belongs to
    // NORTH ANCHOR's geography, and in COLD IRON the boat used to start beside the barrier and then
    // sail eighty kilometres north to patrol it, so the barrier never had anything to catch.
    redSubBarrier: spec.red.subBarrier || { ax: -120000, az: 60000, bx: 120000, bz: 20000 },
  };

  const world = new World(scenario);
  // The world keeps the spec it was built from, so a save can rebuild this
  // exact order of battle rather than re-rolling a fresh one.
  world.spec = spec;
  world.time = scenario.startTime;
  world.startedAt = scenario.startTime;

  // ── force generation ───────────────────────────────────────────────────────
  spawnBlue(world, spec, scenario);
  spawnRed(world, spec, scenario, rng);
  spawnNeutrals(world, spec, scenario, rng);
  applyPosture(world, spec, scenario);
  // What a drill fixes, whatever the opening says.
  if (def.drill) {
    const dr = def.drill;
    if (dr.blueEmcon) {
      for (const u of world.units) if (u.side === SIDE.BLUE && !u.isAir) u.setEmcon(EMCON[dr.blueEmcon]);
    }
    if (dr.intelAgeH !== undefined) scenario.intelBox.age = dr.intelAgeH * 3600;
    // Where the opposing scout searches, when the drill needs him over the player's route.
    if (spec.red.searchBox) scenario.redSearchBox = { axis: 0, ...spec.red.searchBox };
  }

  return world;
}

/*
 * WHERE EACH HULL STANDS.
 *
 * A screen is not a shape, it is a set of assignments — so the layout is a
 * table of stations by role and the Nth ship of a role takes the Nth station.
 * With the default order of battle this reproduces the hand-placed formation
 * exactly: frigates on the bows at 22 km, the second destroyer astern at 12,
 * the high-value units on the disengaged quarter, the carrier tucked inside the
 * screen rather than behind it because she has to be able to turn into the wind
 * and everybody else conforms to her. Add a sixth escort and it keeps working,
 * which is the entire reason this is a table and not five literals.
 */
const STATIONS = {
  ESCORT: [
    { brg: -35, r: 22000 }, { brg: 35, r: 22000 }, { brg: 180, r: 12000 },
    { brg: -105, r: 20000 }, { brg: 105, r: 20000 }, { brg: 0, r: 26000 },
    { brg: -150, r: 17000 }, { brg: 150, r: 17000 },
  ],
  INNER: [{ brg: 175, r: 9000 }, { brg: 195, r: 11000 }],
  HVU: [
    { brg: 160, r: 15000 }, { brg: -160, r: 16000 },
    { brg: 148, r: 19000 }, { brg: -148, r: 20000 },
  ],
};

/** Flatten a composition list into one entry per hull, in catalogue order. */
function roster(list, catalogue) {
  const out = [];
  for (const entry of list || []) {
    const meta = catalogue.find(c => c.cls === entry.cls);
    if (!meta) continue;
    for (let i = 0; i < (entry.n || 0); i++) out.push({ cls: entry.cls, role: meta.role, i });
  }
  return out;
}

/**
 * Pull the next unused name for a class. `sunk` holds names a campaign has already sent to the
 * bottom: VICE-ADMIRAL KULAKOV, sunk in HAMMERFALL, used to sail again in IRON RAIN.
 */
function nameFor(cls, used, sunk = null) {
  for (let guard = 0; ; guard++) {
    const n = (used[cls] = (used[cls] || 0) + 1) - 1;
    let out;
    // A class the database has no ship names for is called by its class and a
    // serial, the way a plot labels a hull nobody has identified by name.
    if (!HULL_NAMES[cls]) {
      const p = platform(cls);
      const word = String(p.display).replace(/\s*\(.*$/, '').replace(/-class.*$/, '').toUpperCase();
      out = { name: `${word} ${n + 1}`, hullNo: null };
    } else {
      const pool = HULL_NAMES[cls];
      const [name, hull] = pool[n % pool.length];
      out = { name: n < pool.length ? name : `${name} (${n + 1})`, hullNo: hull };
    }
    if (!sunk || !sunk.has(out.name) || guard > 50) return out;
  }
}

/**
 * What the plot calls a hostile aircraft. Nobody knows the tail number of the
 * bomber on the scope; the watch calls it by its reporting name and a serial —
 * BACKFIRE 3, BEAR 1 — which is also how a real air picture reads.
 */
function callsign(cls, i) {
  const p = platform(cls);
  const word = (p.nato || p.short || p.display).split(/[\s-]/)[0].toUpperCase();
  return `${word} ${i + 1}`;
}

/** Put a hull into the state it ended its last campaign mission in. */
function applyCarry(u, c) {
  if (typeof c.hp === 'number') u.hp = Math.max(1, c.hp * u.maxHp);
  if (c.damage) u.damage = { ...u.damage, ...c.damage };
  if (c.mags) {
    for (const [k, v] of Object.entries(c.mags)) {
      if (u.magsMax[k] !== undefined) u.mags[k] = Math.max(0, Math.min(v, u.magsMax[k]));
    }
  }
  if (c.air && u.deck) {
    // Aircraft lost in earlier missions are not in the hangar.
    for (const [type, have] of Object.entries(c.air)) {
      let extra = u.deck.frames.filter(f => f.type === type).length - have;
      for (let i = u.deck.frames.length - 1; i >= 0 && extra > 0; i--) {
        if (u.deck.frames[i].type === type) { u.deck.frames.splice(i, 1); extra--; }
      }
    }
    for (const type of new Set(u.deck.frames.map(f => f.type))) {
      if (c.air[type] === undefined) u.deck.frames = u.deck.frames.filter(f => f.type !== type);
    }
  }
}

function spawnBlue(world, spec, scenario) {
  const b = spec.blue;
  const course = b.course;
  const used = {};
  const created = [], hvus = [];
  let guide = null;

  /*
   * Every hull is placed individually, and STATION KEEPING IS DERIVED FROM
   * WHERE IT IS.
   *
   * A ship that is where the formation expects it gets a station — a bearing
   * and range off the guide — and holds it. A ship the player has picked up and
   * put somewhere else is marked detached and gets none, so it starts where it
   * was put and steams on the base course until ordered otherwise. Without that
   * distinction, dragging the carrier two hundred kilometres away would have
   * been undone in the first few minutes by the station keeper quietly steering
   * her back into the screen, which is not what anybody dragging a carrier two
   * hundred kilometres away is asking for.
   */
  for (const h of b.units || []) {
    const meta = BLUE_CATALOGUE.find(c => c.cls === h.cls);
    if (!meta) continue;
    const nm = nameFor(h.cls, used);
    // In a campaign, what this hull carried out of the last mission (see campaign.db.js). A hull
    // lost earlier does not sail; the name it held is not given to another ship.
    const carried = b.carry ? b.carry[nm.name] : null;
    if (carried && carried.lost) continue;
    const isSub = meta.role === 'SUB';
    const u = world.spawn({
      className: h.cls, side: SIDE.BLUE, id: nm.hullNo || `BLUE-${created.length}`,
      name: nm.name, hullNo: nm.hullNo,
      x: h.x, z: h.z, heading: course, speed: (isSub ? 6 : 16) * KNOT,
      alt: isSub ? -120 : 0,
      emcon: isSub ? EMCON.SILENT : EMCON.PASSIVE, roe: ROE.TIGHT,
    });
    if (isSub) u.depthOrdered = -120;
    if (!guide) { guide = u; u.flagship = true; }
    else if (!h.detached && !isSub) {
      const dx = h.x - b.x, dz = h.z - b.z;
      u.station = {
        guide,
        relBearing: Math.atan2(dx, dz) - course,
        range: Math.hypot(dx, dz),
      };
    }
    if (meta.role === 'HVU') hvus.push(u);
    if (platform(h.cls).flightDeck?.catapults > 0) {
      // Aviation ordnance. The air wing draws from the ship's magazine, so this
      // is the real limit on how many anti-ship sorties she can fly.
      const load = { LRASM: 24, HARPOON: 16, AMRAAM: 96, SIDEWINDER: 48, MK54: 18, SONOBUOY: 400 };
      for (const [k, v] of Object.entries(load)) { u.mags[k] = v; u.magsMax[k] = v; }
    }
    if (carried && !carried.port) applyCarry(u, carried);
    created.push(u);
  }
  if (!guide) return;

  // Alert aircraft. A carrier does not start a watch with a cold deck, and an
  // escort keeps a Seahawk armed on the pad — which is what keeps LAUNCH HELO
  // doing what it has always done the first time it is pressed, now that every
  // hangar goes through the deck scheduler.
  const alert = (ship, type, ld, n) => {
    if (!ship.deck) return;
    ship.deck.prep(type, ld, n);
    for (const f of ship.deck.frames) if (f.state === 'PREPPING') { f.state = 'READY'; f.timer = 0; }
    ship.deck.log.length = 0;
  };
  for (const u of created) {
    if (!u.deck) continue;
    if (u.deck.catapults > 0) alert(u, 'FA18E', 'CAP', 2);
    else alert(u, 'MH60R', 'ASW', 1);
  }

  // Shore-based aviation. Two Poseidons — one on station as a hint in the shape
  // of an asset that the answer to "I cannot see" is altitude, and one held back
  // because losing the first to a SAM envelope is a common and instructive
  // mistake, and a scenario where it is unrecoverable teaches only to reload.
  // How many of each is a lever on the setup screen (spec.blue.mpa 0 to 2, spec.blue.aew 0 or 1),
  // so the same sea can be fought again with one of them taken away. The defaults are the
  // numbers every mission was written for.
  const nMpa = b.mpa ?? 2, nAew = b.aew ?? 1;
  const air = [];
  if (nMpa >= 1) {
    // A drill may put her somewhere else: over the ship, so that she and the ship hear along the
    // same line and the player has to move her to make a second one.
    const at = b.mpaAt || { dx: -25000, dz: 55000, ox: 0, oz: 60000, r: 26000 };
    const mpa = world.spawn({
      className: 'MPA_P8', side: SIDE.BLUE, id: 'VP-71', name: 'POSEIDON 71',
      x: b.x + at.dx, z: b.z + at.dz, heading: course, alt: 8000,
      emcon: EMCON.PASSIVE, roe: ROE.TIGHT,
    });
    mpa.fuel = mpa.maxFuel * 0.86;
    mpa.setOrbit(b.x + at.ox, b.z + at.oz, at.r);
    air.push(mpa);
  }
  if (nMpa >= 2) {
    const mpa2 = world.spawn({
      className: 'MPA_P8', side: SIDE.BLUE, id: 'VP-72', name: 'POSEIDON 72',
      x: b.x + 40000, z: b.z - 60000, heading: course, alt: 8000,
      emcon: EMCON.PASSIVE, roe: ROE.TIGHT,
    });
    mpa2.setOrbit(b.x + 30000, b.z - 40000, 24000);
    air.push(mpa2);
  }

  // Airborne early warning: the answer to the central problem of task-force air
  // defence. A ship's radar horizon against a sea-skimmer is about thirty
  // kilometres, which is ninety seconds; the only way to buy more is to lift the
  // radar off the sea. It also lets the force shoot on the Hawkeye's picture
  // while staying silent itself.
  if (nAew >= 1) {
    const aew = world.spawn({
      className: 'AEW_E2D', side: SIDE.BLUE, id: 'VAW-121', name: 'HAWKEYE 601',
      x: b.x - 8000, z: b.z + 22000, heading: course, alt: 9000,
      emcon: EMCON.FULL, roe: ROE.TIGHT,
    });
    aew.setOrbit(b.x, b.z + 30000, 22000);
    air.push(aew);
  }

  world.blueGuide = guide;
  world.blueHvu = hvus;
  world.blueUnitsOrder = [...created, ...air];
}

function spawnRed(world, spec, scenario, rng) {
  const r = spec.red;
  const used = {};
  const sunk = r.sunk?.length ? new Set(r.sunk) : null;
  const sag = [];
  const roles = opfor(r.nation).roles;
  const subCls = r.subCls || roles.SUB, mpaCls = r.mpaCls || roles.MPA, bomberCls = r.bomberCls || roles.BOMBER;
  (r.sag.units || []).forEach((h, i) => {
    const nm = nameFor(h.cls, used, sunk);
    sag.push(world.spawn({
      className: h.cls, side: SIDE.RED, id: `RED-S${i}`, name: nm.name, hullNo: nm.hullNo,
      x: h.x, z: h.z, heading: r.sag.course, speed: 15 * KNOT,
      emcon: EMCON.PASSIVE, roe: ROE.FREE,
    }));
  });
  // The flagship is the biggest hull in the group. Objectives that say "sink
  // the flagship" test this flag rather than a class name, so they stay true
  // whichever navy — and whichever cruiser — the player chose to fight.
  // A carrier in the group is not it unless she sails alone: the briefing's flagship is the ship
  // whose missiles set the stand-off range, and the missions were written around that ship.
  const surface = sag.filter(u => !(u.cls.flightDeck?.spots > 1));
  const lead = [...(surface.length ? surface : sag)].sort((a, b) => (b.cls.displacement || 0) - (a.cls.displacement || 0))[0];
  if (lead) lead.sagLead = true;
  // A carrier puts to sea with two fighters armed on deck, as the player's does.
  for (const cv of sag) {
    const job = cv.deck && cv.deck.spots > 1 ? cv.deck.jobs().CAP : null;
    if (!job) continue;
    cv.deck.prep(job.type, job.ld, 2);
    for (const f of cv.deck.frames) if (f.state === 'PREPPING') { f.state = 'READY'; f.timer = 0; }
    cv.deck.log.length = 0;
  }

  for (let i = 0; i < (r.subs || 0); i++) {
    // Its own bearing, independent of the surface group — a submarine that
    // always sat in the same box was the one contact nobody had to search for.
    const sub = world.spawn({
      className: subCls, side: SIDE.RED, id: `RED-SS${i}`,
      name: nameFor(subCls, used, sunk).name,
      // A scenario may say where the boat is hunting; otherwise it takes its own
      // bearing about the objective, independent of the surface group — a
      // submarine that always sat in the same box was the one contact nobody
      // had to search for.
      x: (r.subAnchor ? r.subAnchor.x : scenario.objectivePoint.x)
        + Math.sin(rng.range(-2.4, 2.4)) * rng.range(r.subAnchor ? 12000 : 40000, r.subAnchor ? 45000 : 130000),
      z: (r.subAnchor ? r.subAnchor.z : scenario.objectivePoint.z)
        + Math.cos(rng.range(-2.4, 2.4)) * rng.range(r.subAnchor ? 10000 : 30000, r.subAnchor ? 40000 : 110000),
      heading: Math.PI, speed: 5 * KNOT, alt: -150, emcon: EMCON.SILENT, roe: ROE.FREE,
    });
    sub.depthOrdered = -150;
  }

  for (let i = 0; i < (r.mpa || 0); i++) {
    world.spawn({
      className: mpaCls, side: SIDE.RED, id: `RED-MPA${i}`,
      name: callsign(mpaCls, i),
      // A drill may say where he starts; otherwise somewhere behind his surface group.
      x: r.mpaAt ? r.mpaAt.x : r.sag.x + rng.range(-120000, 120000),
      z: r.mpaAt ? r.mpaAt.z : r.sag.z + rng.range(50000, 130000),
      heading: Math.PI, alt: 7000, emcon: EMCON.FULL, roe: ROE.TIGHT,
    });
  }

  for (let i = 0; i < (r.bombers || 0); i++) {
    const b = world.spawn({
      className: bomberCls, side: SIDE.RED, id: `RED-BMR${i}`,
      name: callsign(bomberCls, i),
      x: scenario.redAirbase.x + i * 3000, z: scenario.redAirbase.z,
      heading: Math.PI, alt: 10500, emcon: EMCON.SILENT, roe: ROE.TIGHT, speed: 260,
    });
    b.fuel = b.maxFuel;
  }

  world.redSag = sag;
}

function spawnNeutrals(world, spec, scenario, rng) {
  /*
   * Lanes have to cross the track the task group is actually going to steam.
   *
   * These were once laid out against the corners of the area of operations, and
   * measured against the real transit corridor the nearest neutral in the whole
   * scenario passed 71 km abeam. Everything downstream depended on it: the
   * signal that fires when a merchant closes inside the screen needs one within
   * 26 km of a high-value unit, and neither that nor the fishing-fleet condition
   * was ever satisfiable, so the sea was empty and five generators never fired.
   *
   * A task group does not get a private ocean. One lane crosses the corridor
   * early, another late, and the third stays out wide as background traffic.
   */
  const LANES = [
    { name: 'KESTREL PASSAGE', a: { x: -AO_HALF * 0.62, z: -AO_HALF * 0.52 }, b: { x: AO_HALF * 0.70, z: -AO_HALF * 0.16 } },
    { name: 'NORTHERN APPROACH', a: { x: -AO_HALF * 0.80, z: AO_HALF * 0.02 }, b: { x: AO_HALF * 0.86, z: -AO_HALF * 0.24 } },
    { name: 'COASTAL', a: { x: AO_HALF * 0.42, z: AO_HALF * 0.55 }, b: { x: AO_HALF * 0.95, z: -AO_HALF * 0.30 } },
  ];
  world.lanes = LANES;

  const nMerch = spec.neutral.merchants, nTrawl = spec.neutral.trawlers;
  // The fishing bank sits on the shelf edge the group crosses about an hour
  // out, which is exactly the kind of place a warship at twenty knots has to
  // think about gear in the water.
  const bank = { x: spec.blue.x + 11000, z: spec.blue.z + 48000 };

  for (let i = 0; i < nMerch + nTrawl; i++) {
    const isTrawler = i >= nMerch;
    let x, z, hdg;
    if (isTrawler) {
      x = bank.x + rng.range(-15000, 15000);
      z = bank.z + rng.range(-11000, 11000);
      hdg = rng.range(0, 360) * D2R;
    } else {
      const lane = LANES[i % LANES.length];
      const t = rng.next();
      const along = { x: lane.b.x - lane.a.x, z: lane.b.z - lane.a.z };
      const len = Math.hypot(along.x, along.z) || 1;
      const nx = -along.z / len, nz = along.x / len;
      // Traffic separation: a couple of miles of scatter either side of the
      // track, and half the hulls running the reciprocal.
      const off = rng.range(-5000, 5000);
      x = lane.a.x + along.x * t + nx * off;
      z = lane.a.z + along.z * t + nz * off;
      const rev = i % 2 === 1;
      hdg = Math.atan2(rev ? -along.x : along.x, rev ? -along.z : along.z);
    }
    const m = world.spawn({
      className: isTrawler ? 'TRAWLER' : 'MERCHANT', side: SIDE.NEUTRAL, id: `NEU-${i}`,
      name: isTrawler
        ? TRAWLER_NAMES[(i - nMerch) % TRAWLER_NAMES.length]
        : MERCHANT_NAMES[i % MERCHANT_NAMES.length],
      x, z, heading: hdg, speed: (isTrawler ? 5 : 15) * KNOT,
      emcon: EMCON.RESTRICTED, roe: ROE.HOLD,
    });
    m.orderCourse(hdg, m.cls.maxSpeed * (isTrawler ? 0.35 : 0.8));
    m.lane = isTrawler ? 'FISHING' : LANES[i % LANES.length].name;
  }
}

/**
 * How hot it starts.
 *
 * COLD is the game as designed: a search problem where the first decision is
 * whether to radiate. WARM has already been found — a Bear is overhead and the
 * intelligence is ninety minutes old rather than five and a half hours. HOT
 * skips the search entirely and asks a different question, because the salvo
 * is already in the air and the only thing that matters is the next four
 * minutes.
 */
function applyPosture(world, spec, scenario) {
  const p = posture(spec.posture);
  for (const u of world.units) {
    if (u.side === SIDE.BLUE && !u.isAir) {
      u.ordered.roe = p.blueRoe === 'ROE_FREE' ? ROE.FREE : ROE.TIGHT;
      if (p.blueEmcon === 'FULL') u.setEmcon(EMCON.FULL);
    } else if (u.side === SIDE.RED && !u.isAir && !u.isSub) {
      if (p.redEmcon === 'FULL') u.setEmcon(EMCON.FULL);
      else if (p.redEmcon === 'RESTRICTED') u.setEmcon(EMCON.RESTRICTED);
    }
  }
  scenario.intelBox.age = p.intelAgeH * 3600;
  scenario.posture = p.id;

  if (!p.redKnowsYou) return;
  // He has a solution on the task force. Hand the red commander the truth
  // rather than making him search for it.
  world.redKnowsBlue = { x: world.blueGuide.x, z: world.blueGuide.z, t: world.time };

  if (p.opening === 'INBOUND') {
    /*
     * The salvo the posture promises.
     *
     * HOT says "the first salvo is already in the air", and for a while it said
     * only that — it set weapons free, lit everybody up and then handed the
     * player a perfectly quiet ocean. A posture that describes a raid has to
     * produce a raid.
     *
     * The shot is taken at the guide's actual position rather than through the
     * track system, because the fiction is that he solved the targeting problem
     * ten minutes ago and this is the consequence. Half the launchers, not all
     * of them: the point is to open the game inside a defended-zone problem,
     * not to decide it before the player has touched anything.
     */
    const target = world.blueGuide;
    let fired = 0;
    // A drill may fix the size of the raid, so its lesson does not depend on which navy is chosen.
    const cap = scenario.drill?.openingRounds ?? Infinity;
    const shooters = world.redSag.filter(u => (u.cls.weapons || []).some(w => (u.mags[w.id] || 0) > 0 && weapon(w.id)?.category === 'ASM'));
    const perShip = Number.isFinite(cap) ? Math.ceil(cap / Math.max(1, shooters.length)) : Infinity;
    for (const u of world.redSag) {
      if (fired >= cap) break;
      const asm = (u.cls.weapons || [])
        .map(w => w.id)
        .find(id => (u.mags[id] || 0) > 0 && weapon(id)?.category === 'ASM');
      if (!asm) continue;
      const n = Math.min(perShip, cap - fired, Math.max(1, Math.floor((u.mags[asm] || 0) / 2)));
      for (let i = 0; i < n; i++) {
        const o = world.ordnance.fire(u, asm, null, { aim: { x: target.x, z: target.z } });
        if (!o) break;
        fired++;
      }
      u.setEmcon(EMCON.FULL);
    }
    if (fired) {
      world.comms.push({
        t: world.time, from: 'TF-44 TAO', priority: 'FLASH',
        text: 'He shot first. A raid is on its way; the count is whatever we hold when it comes over the horizon.',
      });
    }
  }

  if (p.opening === 'SHADOWED') {
    // Put the Bear where a shadower would be: overhead, and already radiating.
    const bear = world.units.find(u => u.alive && u.side === SIDE.RED && u.type === 'MPA');
    if (bear) {
      bear.x = world.blueGuide.x + 60000;
      bear.z = world.blueGuide.z + 40000;
      bear.setOrbit(world.blueGuide.x, world.blueGuide.z, 55000);
    }
  }
}

/**
 * Mission state machine and scoring. Phases are not gates the player has to
 * unlock — they are a readout of what the situation currently demands, so the
 * objective panel always says something true and useful.
 */
export class Mission {
  constructor(world) {
    this.world = world;
    this.def = scenarioById(world.scenario.id);
    this.phase = 'SEARCH';
    this.status = 'ACTIVE';
    this.startedAt = world.time;
    // Objectives come from the scenario and carry their own tests. They used to
    // be six literals indexed by number in step(), which is why there was only
    // ever one mission.
    const lex = world.scenario.lex;
    this.objectives = this.def.objectives.map(o => ({
      ...o, text: fmt(o.text, lex), detail: fmt(o.detail, lex), done: false,
    }));
    this.failReason = null;
    this.hints = [];
    this._hintsShown = new Set();
    this.grade = null;
    this.oscarProgress = 0;
    this._reached = new Set();
    // The world runs the mission's tests itself, on its own fixed step (see World.step). They
    // used to run once per rendered frame, so when an objective latched or a hint fired depended
    // on the frame rate, and with it everything the mission then did to the world.
    world.mission = this;
  }

  /** Has the objective with this id been met? Used by phase and outcome tests. */
  done(id) {
    const o = this.objectives.find(x => x.id === id);
    return !!o && o.done;
  }

  /**
   * Has any live blue unit of this class reached the objective point?
   * Also drives the progress readout, so a long transit shows movement rather
   * than a boolean that flips at the end.
   */
  reached(clsFragment) {
    if (this._reached.has(clsFragment)) return true;
    const w = this.world, pt = w.scenario.objectivePoint;
    if (!pt) return false;
    for (const u of w.units) {
      if (!u.alive || u.side !== SIDE.BLUE || !u.className.includes(clsFragment)) continue;
      const d = Math.hypot(u.x - pt.x, u.z - pt.z);
      this.oscarProgress = Math.max(this.oscarProgress, 1 - Math.min(1, d / 430000));
      if (d < pt.radius) { this._reached.add(clsFragment); return true; }
    }
    return false;
  }

  hint(id, text, opts = {}) {
    if (this._hintsShown.has(id)) return;
    // A drill allows only the general advice it names, and its own.
    const dr = this.def.drill;
    if (dr && !opts.drill && !(dr.hints || []).includes(id)) return;
    this._hintsShown.add(id);
    this.hints.push({ id, text, t: this.world.time, ...opts });
    this.world.comms.push({
      t: this.world.time, from: opts.from || 'TF-44 TAO', priority: opts.priority || 'ROUTINE', text, hint: true,
    });
    // Advice that matters is also offered as a card. Whether the card is shown, and whether the
    // clock waits for it, is the interface's decision (see the COACH handler in main.js).
    if (opts.card ?? (opts.priority === 'FLASH')) {
      this.world.emit?.({ type: 'COACH', id, text, from: opts.from || 'TF-44 TAO', topic: opts.topic || null });
    }
  }

  /**
   * Kept for callers that used to drive the mission once a frame. The world now calls tick()
   * on its own fixed step; this only makes sure the tests have run once before the first step,
   * so the briefing and the first frame show real objective states.
   */
  step() {
    if (this.world.tick === 0 && !this._primed) { this._primed = true; this.tick(); }
  }

  tick() {
    const w = this.world;
    const now = w.time;
    const c = missionContext(w, this);

    // Objectives latch, except the ones phrased as a standing condition — "both
    // high value units survive" has to be able to become false again.
    for (const o of this.objectives) {
      const v = !!o.check(w, this, c);
      o.done = o.negative ? v : (o.done || v);
      if (o.done && o.doneAt === undefined && !o.negative) o.doneAt = w.time;
    }

    this.phase = this.def.phase(w, this, c) || this.phase;

    // Staff coaching. General advice runs in every mission; a mission may add its own. A
    // purist gets none of it.
    if (w.scenario.assist !== 'PURIST') {
      this._hints(now, c.table, c.bestTq, c.sagTracks, c.inbound, c);
      if (this.def.hints === true) this._missionHints(now, c);
      if (this.def.coach) this.def.coach(this, w, c);
    }

    if (this.status !== 'ACTIVE') return;
    const out = this.def.outcome(w, this, c);
    if (out) this._end(out.status, out.reason);
  }

  /**
   * Advice that belongs to one mission: it names that mission's units and its particular
   * problem. NORTH ANCHOR is the only mission with any so far.
   */
  _missionHints(now, c) {
    const w = this.world;
    const elapsed = now - this.startedAt;
    const mpa = w.units.find(u => u.alive && u.type === 'MPA' && u.side === 'BLUE');
    if (elapsed > 25 && mpa) {
      this.hint('INTRO',
        `Sir, our masthead horizon is twenty-one miles. The SAG could be four hundred miles out and we would never know. Recommend we work ${mpa.name} north and put her radar where it can do some good.`,
        { priority: 'PRIORITY', card: true, topic: 'horizon' });
    }
    if (elapsed > 100 && mpa && mpa.emcon === 'PASSIVE' && !this._hintsShown.has('MPA_RADAR')) {
      this.hint('MPA_RADAR',
        `${mpa.name} is passive. Her ESM will hear anything that radiates, but the SAG is running quiet — if we want to find them we have to light her radar and accept that they will hear it.`,
        { priority: 'ROUTINE', topic: 'emcon' });
    }
  }

  /**
   * Advice that holds in any mission. It used to run in one mission only, with that mission's
   * ship names written into it, so four of the five missions had no staff voice at all.
   */
  _hints(now, table, bestTq, sagTracks, inbound, c = {}) {
    const w = this.world;
    const elapsed = now - this.startedAt;
    const guide = w.blueGuide;

    // Formation recognition. Three or more unidentified hulls close together and making way may be
    // a warship group, or a shipping lane: at these ranges the plot's courses and spacings are too
    // noisy to tell, and in CLEAN HANDS four merchants crossing on opposite courses matched. The
    // advice used to say "designate the group hostile", which sank neutrals for anyone who did as
    // they were told. It now says what the plot can support and what would settle it.
    const pend = table.list.filter(t => !t.own && !t.faded && t.domain === 'SURFACE'
      && (t.identity === 'PENDING' || t.identity === 'UNKNOWN') && t.tq >= 2 && t.speedEst > 6.5);
    for (const t of pend) {
      const company = pend.filter(o => o !== t && Math.hypot(o.x - t.x, o.z - t.z) < 45000).length;
      if (company >= 2) {
        this.hint('FORMATION',
          `${company + 1} large contacts close together and all making way. That may be a warship group keeping station, or it may be a shipping lane; the plot cannot tell which from here. Before you designate them, settle it: a military emitter, or a camera on one of them.`,
          { priority: 'PRIORITY', topic: 'identification' });
        break;
      }
    }

    if (sagTracks.some(t => t.tq <= 2 && t.bearingCuts.length) && !this._hintsShown.has('CUT')) {
      this.hint('CUT',
        'That is a bearing, not a position — the ellipse runs three hundred miles down the line of sight. Get a second cut from a unit well off that bearing and we can cross-fix it.',
        { priority: 'PRIORITY', topic: 'bearing' });
    }
    if (sagTracks.length && bestTq < WEAPONS_QUALITY_TQ && elapsed > 400) {
      this.hint('NEED_TQ',
        'We hold the SAG, but not well enough to shoot. TQ four is the line — below that the seeker basket lands in empty water and we have thrown away the salvo.',
        { priority: 'PRIORITY', topic: 'track-quality' });
    }
    if (bestTq >= WEAPONS_QUALITY_TQ) {
      this.hint('CAN_SHOOT',
        'Weapons quality on the SAG. Your missiles will take ten minutes or more to get there — whatever is holding that track has to keep holding it the whole way, or the missiles arrive at a memory.',
        { priority: 'FLASH', topic: 'custody' });
    }
    // Only once nothing of ours is still flying. A fixed fifteen minutes called a Tomahawk salvo a
    // failure while every round was still five minutes out.
    if (w.stats.asmFired >= 4 && w.stats.asmHit === 0 && now - this._firstStrikeAt > 900 && this._firstStrikeAt
      && !w.weapons.some(o => o.alive && o.side === 'BLUE' && o.category === 'ASM')) {
      this.hint('SATURATE',
        'That salvo achieved nothing. Their air defence can service about twenty rounds inside the two minutes we are visible to it — anything smaller it kills one at a time. Close to Naval Strike Missile range and commit EVERYTHING on one time-on-top, or do not shoot at all.',
        { priority: 'FLASH', topic: 'saturation', from: 'TF-44 CO' });
    }
    if (w.stats.asmFired > 0 && !this._firstStrikeAt) this._firstStrikeAt = now;
    if (w.stats.asmFired > 0 && !this._hintsShown.has('CUSTODY')) {
      this.hint('CUSTODY',
        'Birds are away. Keep custody. If the track goes stale before they get there, they will search the ocean where the SAG used to be.',
        { priority: 'FLASH', topic: 'custody' });
    }
    if (inbound > 0) {
      this.hint('INBOUND',
        'VAMPIRE. Multiple inbound. Get the HVUs turned away, weapons free on the escorts, and stand by for hard kill at the outer edge.',
        { priority: 'FLASH', topic: 'defence', from: 'TF-44 AAW' });
    }
    if (inbound >= 8) {
      // Counted, not assumed: the text said "six" whatever the force was. IRON RAIN's has 34.
      const channels = w.units.filter(u => u.alive && u.side === 'BLUE' && !u.isAir)
        .reduce((n, u) => n + Math.max(0, (u.fcChannels || 0) - Math.round(u.damage.weapons * (u.fcChannels || 0))), 0);
      this.hint('SATURATION',
        `This is a saturation raid — they are all arriving together on purpose. We have ${channels} fire control channels across the force, and every one engagement holds a channel until it is assessed. Prioritise the ones heading for the high value units.`,
        { priority: 'FLASH', topic: 'saturation', from: 'TF-44 AAW' });
    }
    // The shadower, and the decision it forces.
    const shadow = table.list.find(t => !t.faded && t.identity === 'HOSTILE' && t.domain === 'AIR'
      && Math.hypot(t.x - guide.x, t.z - guide.z) < 160000);
    if (shadow) {
      this.hint('KILL_THE_SCOUT',
        'That patrol aircraft is inside Standard range. He is holding us on radar and every round the SAG fires is aimed by him — kill him and their picture goes with him. But we cannot put a missile on him without a fire-control solution, and that means going active. Radiate, or accept being targeted.',
        { priority: 'FLASH', topic: 'scout', from: 'TF-44 TAO' });
    }

    const redMpa = table.list.find(t => !t.faded && t.identity === 'HOSTILE' && t.domain === 'AIR');
    if (redMpa) {
      this.hint('RED_MPA',
        `Airborne emitter — that is a ${w.scenario.lex.ADJ} ${w.scenario.lex.MPA} and he is looking for us. His radar reaches a hundred and fifty miles. We hear him long before he sees us, but we cannot shoot him without going active ourselves.`,
        { priority: 'PRIORITY', topic: 'scout' });
    }

    // Scouts wandering into the SAM umbrella.
    for (const a of w.units) {
      if (!a.alive || a.side !== 'BLUE' || !a.isAir) continue;
      for (const t of table.list) {
        if (t.own || t.faded || t.domain !== 'SURFACE') continue;
        if (t.identity === 'FRIEND' || t.identity === 'NEUTRAL') continue;
        if (t.speedEst < 6) continue;                     // a formation, not a merchant
        // Only for a contact that is hostile or looks like a warship: this used to warn about
        // "the SAG's missiles" beside any unidentified ship making way, merchants included.
        if (t.identity !== 'HOSTILE' && !/WARSHIP/.test(t.classification || '')) continue;
        const d = Math.hypot(t.x - a.x, t.z - a.z);
        if (d > 105000) continue;
        // What the plot knows: how far she is from a warship. It used to say she was inside the
        // envelope with the battery reaching "nearly fifty miles past" her, which put a cruiser's
        // missiles at a hundred miles, from eighty kilometres out of a seventy-five kilometre reach.
        this.hint('SAM_ENVELOPE',
          `${a.name} is ${Math.round(d / NM)} miles from ${t.identity === 'HOSTILE' ? 'a hostile warship' : 'a ship the radar images as a warship'}. A long-range naval missile battery reaches about that far. Pull her back and hold custody from outside it, or we lose our eyes.`,
          { priority: 'FLASH', topic: 'scout', from: 'TF-44 TAO' });
        break;
      }
    }

    // The single most important warning in the game.
    const passive = w.units.filter(u => u.alive && u.side === 'BLUE' && u.isSurface
      && (u.emcon === 'SILENT' || u.emcon === 'PASSIVE'));
    if (inbound > 0 && passive.length >= 3) {
      this.hint('GO_ACTIVE',
        'Sir — we are in EMCON BRAVO and we hold missile seekers inbound. All we have is their bearings: we cannot engage what our own radar has not seen. SPY has to come up NOW, weapons free, or this raid arrives unopposed.',
        { priority: 'FLASH', topic: 'emcon', from: 'TF-44 AAW' });
    }
    const redFound = table.list.some(t => !t.faded && t.identity === 'HOSTILE'
      && t.domain === 'SURFACE' && t.fingerprint);
    if (redFound) {
      this.hint('THEY_ARE_LOUD',
        'The SAG has gone active — every one of their air-search sets is radiating. They would not do that unless they thought they had us. Assume we are being targeted.',
        { priority: 'PRIORITY', topic: 'emcon' });
    }
    // Not when the raid is already in the air, or when the mission opens with everyone radiating on
    // purpose: IRON RAIN's first card told the force to go quiet while the briefing said the only
    // question was whether the screen holds.
    if (guide && guide.emcon === 'FULL' && !this._hintsShown.has('EMCON_WARN') && inbound === 0
      && w.scenario.posture !== 'HOT') {
      this.hint('EMCON_WARN',
        'We are radiating. SPY is a hundred-kilowatt beacon — their ESM will hold us at better than twice the range we can see them. Recommend we get the picture we need and go quiet again.',
        { priority: 'PRIORITY', topic: 'emcon' });
    }
    if (c.inboundTorpedoes > 0) {
      this.hint('TORPEDO',
        'Torpedo in the water. Turn the ships it is running at away from it and put on speed, decoys out. A torpedo has a short reach and a long memory: the ship that keeps opening the range is the one it runs out of fuel behind.',
        { priority: 'FLASH', from: 'TF-44 ASW', topic: 'defence' });
    }
    if ((c.subTracks || []).some(t => t.tq <= 2) && !this._hintsShown.has('DATUM')) {
      this.hint('DATUM',
        'That submarine contact is a datum, not a track: it tells us where he was, roughly. Get a helicopter over it with the dipping sonar, or lay buoys across where he is going, before the area he could be in outgrows what we can search.',
        { priority: 'PRIORITY', card: true, from: 'TF-44 ASW', topic: 'bearing' });
    }
    if (w.stats.neutralLosses.length > 0) {
      this.hint('NEUTRAL',
        'We killed a neutral. The seeker took the biggest return in the basket, and that is exactly what it is designed to do. Positive identification before launch, every time.',
        { priority: 'FLASH', topic: 'identification', from: 'TF-44 CO' });
    }
  }

  _end(status, reason) {
    // Status first: score() reads it to cap the rank on a failure.
    this.status = status;
    this.failReason = reason;
    this.endedAt = this.world.time;
    this.grade = this.score();
    this.world.emit({ type: 'MISSION_END', status, reason, grade: this.grade });
  }

  score() {
    const w = this.world;
    const s = w.stats;
    const pts = [];
    let total = 0;
    const add = (label, value, detail) => { pts.push({ label, value, detail }); total += value; };

    const redKills = s.redLosses.filter(l => !l.id.includes('BMR')).length;
    add('Hostile combatants destroyed', redKills * 120,
      `${redKills} hostile ${redKills === 1 ? 'unit' : 'units'} destroyed`);
    const hvuAll = w.units.filter(u => u.hvu).length;
    const hvuUp = w.units.filter(u => u.hvu && u.alive).length;
    if (hvuAll) add('High value units intact', hvuUp * 250, `${hvuUp} of ${hvuAll} HVUs afloat`);
    add('Own losses', -s.blueLosses.length * 200,
      `${s.blueLosses.length} friendly ${s.blueLosses.length === 1 ? 'unit' : 'units'} lost`);
    const ourNeutrals = s.neutralLosses.filter(l => l.by === 'BLUE');
    add('Neutral vessels destroyed by TF-44', -ourNeutrals.length * 400,
      ourNeutrals.length ? 'Rules of engagement violation' : 'None — clean engagement');
    // A 0-for-0 rendered as "0 %" reads as a failure when in fact nothing was
    // fired; say so instead.
    const eff = s.asmFired ? s.asmHit / s.asmFired : 0;
    add('Strike efficiency', Math.round(eff * 300), s.asmFired
      ? `${s.asmHit} ${s.asmHit === 1 ? 'hit' : 'hits'} from ${s.asmFired} anti-ship ${s.asmFired === 1 ? 'missile' : 'missiles'} (${Math.round(eff * 100)}%)`
      : 'No anti-ship missiles were fired');
    if (s.timeToFirstWeaponsQuality !== null) {
      const mins = s.timeToFirstWeaponsQuality / 60;
      add('Time to weapons-quality track', Math.round(Math.max(0, 260 - mins * 3)),
        `${Math.round(mins)} minutes from mission start`);
    }
    /*
     * Objectives, scored from the scenario's own list.
     *
     * This used to be `this.objectives[4].done` — the fifth objective, by
     * index, which happened to be POINT OSCAR in the one mission that existed.
     * Every scenario with fewer than five objectives threw on the debrief
     * screen, which is a spectacular way to lose a player's session at the
     * exact moment they wanted to see how they did.
     */
    const key = this.objectives.filter(o => o.key);
    const keyDone = key.filter(o => o.done);
    if (key.length) {
      add('Mission objectives', keyDone.length * Math.round(900 / key.length),
        `${keyDone.length} of ${key.length} key objectives met`);
    }
    const bonus = this.objectives.filter(o => !o.key && o.done);
    if (bonus.length) add('Secondary objectives', bonus.length * 90,
      bonus.map(o => o.text).join('; '));

    // Command judgement: the signals you answered well, and the ones you let run
    // out. A task force commander is graded on more than missiles.
    const sig = w.signals;
    if (sig && (sig.credit || sig.demerit)) {
      add('Command decisions', sig.credit * 60 - sig.demerit * 40,
        `${sig.credit} signal${sig.credit === 1 ? '' : 's'} handled well, ${sig.demerit} ignored or mishandled`);
    }

    // Calibrated against the points actually reachable. Simply bringing the task
    // force home intact is +500 before anything else happens, so thresholds that
    // started at 500 graded a clean run — two HVUs afloat, no losses, no neutrals
    // killed — as UNSATISFACTORY. UNSATISFACTORY should mean you lost something.
    /*
     * A failed mission cannot be graded DISTINGUISHED.
     *
     * The rank was a pure function of points, and points come mostly from
     * things that are true whether or not you succeeded — hulls afloat, no
     * neutrals killed, objectives partially met. A barrier patrol that let the
     * submarine through and lost nothing scored 1650 and was told it had done
     * distinguished work. Failing the mission is the mission's verdict on you,
     * and the rank has to say so.
     */
    let rank = total > 1400 ? 'DISTINGUISHED'
      : total > 850 ? 'EFFECTIVE'
        : total > 300 ? 'MARGINAL' : 'UNSATISFACTORY';
    if (this.status === 'FAILURE') {
      const ORDER = ['UNSATISFACTORY', 'MARGINAL', 'EFFECTIVE', 'DISTINGUISHED'];
      rank = ORDER[Math.min(ORDER.indexOf(rank), ORDER.indexOf('MARGINAL'))];
    }
    return { total, pts, rank, status: this.status };
  }
}
