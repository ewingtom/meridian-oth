/**
 * What a player is allowed to put in the water, and what to call it.
 *
 * This exists so that the scenario generator and the pre-mission editor argue
 * from the same list. Before it, "what is in this engagement" was four hundred
 * lines of hand-written spawn calls inside buildScenario — which meant the only
 * way to change the order of battle was to edit the source, and the only order
 * of battle anyone ever fought was the one that was written down.
 *
 * A FORCE SPEC is the separation that makes an editor possible: a plain object
 * saying which groups exist, what is in them, and where they are. Two things
 * produce one — `randomSpec()` for Engage Now, and the editor for everything
 * else — and `buildScenario()` consumes it without caring which. That is the
 * whole architecture; the rest of this file is the vocabulary.
 *
 * Names come from pools rather than being generated, because "USS MERIDIAN"
 * reads as a ship and "BLUE DDG 3" reads as a spreadsheet, and the fleet net is
 * most of this game's texture.
 */

import { PLATFORMS } from './platforms.db.js';
import { GEN_HULL_NAMES } from './navaldb.gen.js';
import { opfor, classesFor, shortName } from './opfor.js';
import { weapon } from './weapons.db.js';

const BLUE_HULL_NAMES = {
  DDG_FLIGHT_IIA: [
    ['USS MERIDIAN', 'DDG-121'], ['USS CUTLASS', 'DDG-118'], ['USS RESOLUTE', 'DDG-124'],
    ['USS BLACKWOOD', 'DDG-127'], ['USS ANNAPOLIS', 'DDG-130'],
  ],
  FFG_CONSTELLATION: [
    ['USS SENTINEL', 'FFG-64'], ['USS VANGUARD', 'FFG-67'], ['USS INTREPID', 'FFG-70'],
    ['USS BRISTOL', 'FFG-72'],
  ],
  CVN_FORD: [
    ['USS KEARSARGE BAY', 'CVN-79'], ['USS ENTERPRISE', 'CVN-80'],
  ],
  LPD: [
    ['USS GRANITE BAY', 'LPD-31'], ['USS HARPERS FERRY', 'LPD-33'],
  ],
  AOE: [
    ['USNS CAPE HATTERAS', 'T-AKE-9'], ['USNS POINT LOMA', 'T-AKE-12'],
  ],
  SSN_VIRGINIA: [
    ['USS RAVENNA', 'SSN-796'], ['USS MONTPELIER', 'SSN-802'],
  ],
};

/*
 * The opposing fleets are named from the database: every generated class
 * carries the real hull names and pennant numbers of the ships in service, so
 * the cruiser on the plot is MARSHAL USTINOV or NANCHANG rather than an invented
 * word. Aircraft get the reporting name their side would be called over the net.
 */
export const HULL_NAMES = { ...GEN_HULL_NAMES, ...BLUE_HULL_NAMES };
// American hulls are hailed with their prefix; the database stores the bare name.
for (const [cls, pool] of Object.entries(GEN_HULL_NAMES)) {
  const p = PLATFORMS[cls];
  if (!p || p.nation !== 'US' || BLUE_HULL_NAMES[cls]) continue;
  const prefix = p.auxiliary || /^T-/.test(p.type || '') ? 'USNS' : 'USS';
  HULL_NAMES[cls] = pool.map(([name, hull]) => [`${prefix} ${name}`, hull]);
}

export const MERCHANT_NAMES = [
  'MV NORDIC AURORA', 'MV KESTREL TRADER', 'MV BALTIC PIONEER', 'MV STAR OF LEITH',
  'MV ORION CREST', 'MV SEVEN SISTERS', 'MV ANDALUSIA', 'MV CAPE FINISTERRE',
  'MV THORVALD BANKE', 'MV ARKLOW DAWN', 'MV SUNDA STRAIT', 'MV PELAGIC VENTURE',
];
export const TRAWLER_NAMES = [
  'FV HAVFRUEN', 'FV NORDSTJERNEN', 'FV SILDEBERG', 'FV MAAGEN', 'FV BRISLING',
  'FV HAVGUL', 'FV SOLVEIG',
];

/**
 * The pick-list the editor draws, in the order it draws it.
 *
 * `role` decides where a hull is stationed; `max` is the point past which a
 * group stops being a task force and starts being a parade. `screen` orders the
 * escort stations — 0 takes the forward bows, 1 the flanks and the rear —
 * because a real screen is assigned by what each hull is good at: the frigates
 * carry the towed arrays, so they lead and listen, and the destroyers sit where
 * they can cover the high-value units with SM-2.
 */
export const BLUE_CATALOGUE = [
  { cls: 'DDG_FLIGHT_IIA', label: 'Arleigh Burke DDG', role: 'ESCORT', screen: 1, max: 5, hint: 'Air-defence spine. The first one is your flagship.' },
  { cls: 'FFG_CONSTELLATION', label: 'Constellation FFG', role: 'ESCORT', screen: 0, max: 4, hint: 'Best ear in the force — a towed array that hears further than anything else you own.' },
  { cls: 'CVN_FORD', label: 'Ford-class carrier', role: 'INNER', max: 2, hint: 'Reach. An air wing puts weapons where no launcher here can, if you build the deck in time.' },
  { cls: 'LPD', label: 'San Antonio LPD', role: 'HVU', max: 2, hint: 'The landing force. Cannot defend herself, cannot outrun anything.' },
  { cls: 'AOE', label: 'Lewis and Clark T-AKE', role: 'HVU', max: 2, hint: 'Replenishment. Without her you have four days of missiles and a parade.' },
  { cls: 'SSN_VIRGINIA', label: 'Virginia SSN', role: 'SUB', max: 2, hint: 'The unit they cannot find — and cannot be reached quickly either.' },
  // The rest of the fleet, from the database.
  ...[
    ['US_CG_TICONDEROGA', 'Ticonderoga CG', 'ESCORT', 1, 2, 'The air-defence commander\'s ship: 122 cells and four illuminators. Old, and it shows in the engineering.'],
    ['US_DDG_BURKE_III', 'Burke Flight III DDG', 'ESCORT', 1, 3, 'The newest destroyer. Her SPY-6 radar sees smaller things further out than anything else you have.'],
    ['US_DDG_BURKE_I', 'Burke Flight I DDG', 'ESCORT', 1, 3, 'The original Aegis destroyer: 90 cells, a towed array, and no hangar.'],
    ['US_DDG_ZUMWALT', 'Zumwalt DDG', 'ESCORT', 1, 2, 'Very hard to see on radar, 80 big cells, and no area air defence to speak of.'],
    ['US_LCS_FREEDOM', 'Freedom LCS', 'ESCORT', 0, 3, 'Fast and lightly armed. A helicopter, a 57 mm gun and a point-defence launcher.'],
    ['US_LCS_INDEPENDENCE', 'Independence LCS', 'ESCORT', 0, 3, 'Fast trimaran with eight Naval Strike Missiles and a big flight deck. Thin-skinned.'],
    ['US_CVN_NIMITZ', 'Nimitz-class carrier', 'INNER', null, 2, 'The backbone of the carrier force. Steam catapults: a slightly slower deck than a Ford.'],
    ['US_LHA_AMERICA', 'America LHA', 'HVU', null, 2, 'Big-deck amphibious flagship. Point defence only.'],
    ['US_LHD_WASP', 'Wasp LHD', 'HVU', null, 2, 'Big-deck amphibious assault ship with a well deck. Point defence only.'],
    ['US_LSD_WHIDBEY', 'Whidbey Island LSD', 'HVU', null, 2, 'Carries the landing craft. Slow, old and nearly unarmed.'],
    ['US_TAO_LEWIS', 'John Lewis T-AO', 'HVU', null, 2, 'Fleet oiler, civilian-crewed. No weapons at all.'],
    ['US_TAOE_SUPPLY', 'Supply T-AOE', 'HVU', null, 2, 'The one replenishment ship fast enough to keep up with a carrier.'],
    ['US_SSN_VIRGINIA_V', 'Virginia Block V SSN', 'SUB', null, 2, 'A Virginia lengthened to carry 40 Tomahawks.'],
    ['US_SSN_LA', 'Los Angeles SSN', 'SUB', null, 2, 'The Cold War attack boat, still most of the force. Louder than a Virginia.'],
    ['US_SSN_SEAWOLF', 'Seawolf SSN', 'SUB', null, 1, 'The quietest and best-armed attack boat built: eight tubes, fifty weapons. There are three.'],
  ].filter(([cls]) => PLATFORMS[cls]).map(([cls, label, role, screen, max, hint]) => ({
    cls, label, role, max, ...(screen != null ? { screen } : {}), hint,
  })),
];

/**
 * What the opposing navy can put in a surface action group.
 *
 * Built from the platform table rather than written out, because the list of
 * real classes is whatever the database has produced. A cruiser is offered as
 * the lead; everything else screens it.
 */
export function redCatalogue(nation) {
  const lead = opfor(nation).roles.LEAD;
  return classesFor(nation, 'surface').map((cls) => {
    const p = PLATFORMS[cls];
    const big = cls === lead || p.type === 'CG' || p.type === 'CGN' || p.type === 'CV';
    // A navy with one carrier at sea does not send three to one fight.
    return {
      cls, label: shortName(cls), role: big ? 'LEAD' : 'ESCORT',
      max: p.type === 'CV' ? 1 : big ? 3 : 4, hint: firstSentence(p.role),
    };
  });
}

/**
 * The longest reach of any class of one kind in a navy's catalogue: the figure to assume for a
 * contact whose class is not yet known. `group` is 'surface', 'subs', 'mpa' or 'bombers';
 * `category` is the weapon category ('ASM', 'SAM', 'TORPEDO').
 */
export function worstReach(nation, group, category = 'ASM') {
  let best = null;
  for (const cls of classesFor(nation, group)) {
    for (const w of PLATFORMS[cls]?.weapons || []) {
      const d = weapon(w.id);
      if (d && d.category === category && (!best || d.range > best.range)) best = d;
    }
  }
  return best;
}

/**
 * Everything that is not in the surface group. Each row has a count and a
 * CLASS, because "a submarine" is not one thing: a Kilo on batteries and a
 * Yasen-M with forty cruise missiles are different missions.
 */
export function redOther(nation) {
  const o = opfor(nation);
  return [
    { key: 'subs', clsKey: 'subCls', role: 'SUB', max: 3, options: classesFor(nation, 'subs'), dflt: o.roles.SUB },
    { key: 'mpa', clsKey: 'mpaCls', role: 'MPA', max: 3, options: classesFor(nation, 'mpa'), dflt: o.roles.MPA },
    { key: 'bombers', clsKey: 'bomberCls', role: 'BOMBER', max: 8, options: classesFor(nation, 'bombers'), dflt: o.roles.BOMBER },
  ].map(r => ({ ...r, label: (cls) => shortName(cls), hint: (cls) => firstSentence(PLATFORMS[cls]?.role) }));
}

function firstSentence(t) {
  // The database's role text is written for the manual; a pick-list wants one line. Take the first
  // sentence, drop asides in brackets, and if it still runs on, stop at the last natural break.
  const m = String(t || '').match(/^.*?[.!?](?=\s+[A-Z]|$)/);
  let out = (m ? m[0] : String(t || '')).replace(/\s*\([^)]*\)/g, '').replace(/\s+,/g, ',');
  if (out.length > 110) {
    const head = out.slice(0, 110);
    const cut = Math.max(head.indexOf(': '), head.indexOf('; '), head.indexOf(' — '));
    out = cut > 30 ? head.slice(0, cut).replace(/[,:;\s]+$/, '') + '.' : head.replace(/\s+\S*$/, '') + ' …';
  }
  return out;
}

/**
 * How hot the engagement starts.
 *
 * This is the setting that changes what the mission IS. Cold is the game as
 * designed — a search problem, where the first decision is whether to radiate.
 * Hot skips the search and asks a different question: your emissions are
 * already up, so is everybody else's, and the missiles are coming.
 */
export const POSTURES = [
  {
    id: 'COLD', label: 'Cold — nobody has fired',
    blurb: 'Weapons tight, emissions down, no contact. You have to find him before this becomes a fight, and he has the same problem.',
    blueRoe: 'ROE_TIGHT', blueEmcon: 'PASSIVE',
    redRoe: 'ROE_FREE', redEmcon: 'PASSIVE',
    intelAgeH: 5.5, redKnowsYou: false, opening: null,
  },
  {
    id: 'WARM', label: 'Warm — contact, no shooting',
    blurb: 'A Bear has already found you and is shadowing. He knows roughly where you are; you know roughly where he came from. Nobody has released weapons yet.',
    blueRoe: 'ROE_TIGHT', blueEmcon: 'PASSIVE',
    redRoe: 'ROE_FREE', redEmcon: 'RESTRICTED',
    intelAgeH: 1.5, redKnowsYou: true, opening: 'SHADOWED',
  },
  {
    id: 'HOT', label: 'Hot — engagement in progress',
    blurb: 'Everyone is radiating, he has a firing solution, and the first salvo is already in the air. There is no search phase. Fight the raid.',
    blueRoe: 'ROE_FREE', blueEmcon: 'FULL',
    redRoe: 'ROE_FREE', redEmcon: 'FULL',
    intelAgeH: 0.1, redKnowsYou: true, opening: 'INBOUND',
  },
];

export function posture(id) {
  return POSTURES.find(p => p.id === id) || POSTURES[0];
}

/** Total hulls in a composition list, for the editor's counters. */
export function hullCount(list) {
  return (list || []).reduce((a, e) => a + (e.n || 0), 0);
}

/*
 * WHERE EACH HULL STANDS.
 *
 * A screen is not a shape, it is a set of assignments — so the layout is a
 * table of stations by role and the Nth ship of a role takes the Nth station.
 * With the default order of battle this reproduces the original hand-placed
 * formation exactly: frigates on the bows at 22 km, the second destroyer astern
 * at 12, the high-value units on the disengaged quarter, the carrier tucked
 * inside the screen rather than behind it because she has to turn into the wind
 * and everybody else conforms to her.
 *
 * This lives here rather than in the scenario builder because the SETUP SCREEN
 * needs it too — it is what decides where a newly added hull appears, and what
 * "re-form" means.
 */
export const STATIONS = {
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
  SUB: [{ brg: 8, r: 78000 }, { brg: -14, r: 86000 }],
};

/** A loose box for the surface action group, lead ship at the centre. */
export const RED_OFFSETS = [
  [0, 0], [-11000, 6000], [12500, 5000], [-4000, -12000], [6000, -13500],
  [15000, -4000], [-15000, -6000], [3000, 14000], [-8000, 15000],
];

const D2R_ = Math.PI / 180;

/**
 * Lay a blue composition out into individual hulls with absolute positions.
 *
 * `counts` is [{cls, n}]. Returns one entry per hull. The first escort is the
 * guide and sits at the anchor; everybody else takes a station by role, and
 * station assignment is by what a hull is GOOD at rather than by spawn order —
 * the frigates carry the towed arrays so they lead and listen, the destroyers
 * sit where they can cover the high-value units.
 */
export function layoutBlue(counts, anchor) {
  const flat = [];
  for (const e of counts || []) {
    const meta = BLUE_CATALOGUE.find(c => c.cls === e.cls);
    if (!meta) continue;
    for (let i = 0; i < (e.n || 0); i++) flat.push({ cls: e.cls, role: meta.role, screen: meta.screen ?? 1 });
  }
  const gi = flat.findIndex(f => f.role === 'ESCORT');
  const guide = gi >= 0 ? flat[gi] : flat[0];
  const rest = flat.filter(f => f !== guide);

  // Escorts get their stations in `screen` order, not arrival order.
  const escortOrder = rest
    .map((f, i) => ({ f, i }))
    .filter(o => o.f.role === 'ESCORT')
    .sort((a, b) => a.f.screen - b.f.screen || a.i - b.i)
    .map(o => o.f);

  const taken = {};
  const out = [];
  if (guide) out.push({ cls: guide.cls, x: anchor.x, z: anchor.z, detached: false, guide: true });
  for (const f of rest) {
    const table = STATIONS[f.role] || STATIONS.ESCORT;
    const idx = f.role === 'ESCORT' ? escortOrder.indexOf(f) : (taken[f.role] = (taken[f.role] || 0) + 1) - 1;
    const st = table[idx % table.length];
    const brg = anchor.course + st.brg * D2R_;
    out.push({
      cls: f.cls,
      x: anchor.x + Math.sin(brg) * st.r,
      z: anchor.z + Math.cos(brg) * st.r,
      detached: false, guide: false,
    });
  }
  return out;
}

/** The same, for the surface action group. */
export function layoutRed(counts, anchor) {
  const flat = [];
  for (const e of counts || []) {
    if (!PLATFORMS[e.cls]) continue;
    for (let i = 0; i < (e.n || 0); i++) flat.push(e.cls);
  }
  return flat.map((cls, i) => {
    const [ox, oz] = RED_OFFSETS[i % RED_OFFSETS.length];
    return { cls, x: anchor.x + ox, z: anchor.z + oz, detached: false, guide: i === 0 };
  });
}

/** Counts by class, which is what the editor's steppers show. */
export function countsOf(units) {
  const m = new Map();
  for (const u of units || []) m.set(u.cls, (m.get(u.cls) || 0) + 1);
  return m;
}
