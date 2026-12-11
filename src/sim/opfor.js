/**
 * Who the opposing force is.
 *
 * The opposition used to be an invented country with invented ship classes on
 * roughly Soviet-pattern statistics. It is now a real navy, chosen before the
 * mission: the Russian Northern Fleet or the PLA Navy, each fielding its real
 * classes with weapons and sensors taken from the sourced database in
 * data/navaldb/.
 *
 * A scenario does not name hulls. It asks for ROLES — a flagship, an area-defence
 * escort, a light escort, a submarine, a scout, a bomber — and this file says
 * which real class fills each role for each navy. That is what lets one mission
 * be fought against either fleet, and it is also the honest way to do it: the
 * two navies do not field equivalent ships, so the same tasking produces a
 * different fight.
 *
 * It also owns the words. Briefings, signals and the debrief are written with
 * tokens ({ADJ} surface action group, the {LEAD}) and filled in here, so the
 * text always names the fleet that is actually in the water.
 */
import { PLATFORMS } from './platforms.db.js';
import { WEAPONS } from './weapons.db.js';

export const OPFOR = {
  RU: {
    id: 'RU',
    navy: 'Russian Navy',
    adj: 'Russian',
    fleet: 'Northern Fleet',
    label: 'Russian Navy — Northern Fleet',
    blurb: 'Fewer hulls, heavier missiles. Soviet-built cruisers and destroyers carrying very large supersonic anti-ship weapons, modern frigates with Kalibr and Oniks, quiet nuclear submarines, and Backfire regiments ashore.',
    sea: 'Norwegian Sea',
    // The gap the group came out through, and where its bombers are based.
    gate: 'the Bear Gap',
    airbase: 'OLENYA AIR BASE',
    blueAirbase: 'KEFLAVIK AIR BASE',
    roles: {
      LEAD: 'RU_CG_SLAVA', DDG: 'RU_DDG_UDALOY', FFG: 'RU_FSG_STEREGUSHCHIY',
      SUB: 'RU_SSN_AKULA', MPA: 'RU_MPA_TU142', BOMBER: 'RU_BMR_TU22M3',
      // The Northern Fleet's carrier, for a mission that sails one.
      CV: 'RU_CV_KUZNETSOV',
    },
    // What the pre-mission editor offers, in the order it offers it.
    surface: [
      'RU_CGN_KIROV', 'RU_CG_SLAVA', 'RU_CV_KUZNETSOV', 'RU_DDG_SOVREMENNY', 'RU_DDG_UDALOY', 'RU_DDG_UDALOY_MOD',
      'RU_FFG_GORSHKOV', 'RU_FFG_GRIGOROVICH', 'RU_FSG_STEREGUSHCHIY', 'RU_FSG_GREMYASHCHIY',
      'RU_FSG_BUYANM', 'RU_FSG_KARAKURT',
    ],
    subs: ['RU_SSN_AKULA', 'RU_SSGN_YASENM', 'RU_SSGN_OSCAR', 'RU_SSK_KILO636'],
    mpa: ['RU_MPA_TU142', 'RU_MPA_IL38N'],
    bombers: ['RU_BMR_TU22M3', 'RU_STK_SU34', 'RU_FTR_SU30SM'],
  },
  CN: {
    id: 'CN',
    navy: 'PLA Navy',
    adj: 'Chinese',
    fleet: 'Southern Theater Navy',
    label: "People's Liberation Army Navy",
    blurb: 'More hulls, deeper magazines. Large modern destroyers with phased-array radars and universal VLS, a long-range anti-ship missile on almost everything, bomber regiments with supersonic YJ-12, and the reach of land-based missiles behind them.',
    sea: 'Philippine Sea',
    gate: 'the Bashi Channel',
    airbase: 'GUIPING AIR BASE',
    blueAirbase: 'KADENA AIR BASE',
    roles: {
      LEAD: 'CN_CG_055', DDG: 'CN_DDG_052D', FFG: 'CN_FFG_054A',
      SUB: 'CN_SSN_093A', MPA: 'CN_MPA_KQ200', BOMBER: 'CN_BMR_H6J',
      // Shandong is home-ported at Sanya: the Southern Theater's own carrier.
      CV: 'CN_CV_SHANDONG',
    },
    surface: [
      'CN_CG_055', 'CN_CV_FUJIAN', 'CN_CV_SHANDONG', 'CN_CV_LIAONING', 'CN_DDG_052D', 'CN_DDG_052C', 'CN_DDG_SOVREMENNY',
      'CN_FFG_054B', 'CN_FFG_054A', 'CN_FSG_056A', 'CN_PCG_022',
    ],
    subs: ['CN_SSN_093A', 'CN_SSGN_093B', 'CN_SSP_039A', 'CN_SSK_KILO'],
    mpa: ['CN_MPA_KQ200'],
    bombers: ['CN_BMR_H6J', 'CN_BMR_H6K', 'CN_STK_JH7A', 'CN_FTR_J16'],
  },
};

export const DEFAULT_OPFOR = 'RU';

/** Is this class actually in the game's platform table? */
const has = (cls) => !!PLATFORMS[cls];

/** Navies whose core roles are all present — what the editor may offer. */
export function availableOpfor() {
  return Object.values(OPFOR).filter(o => Object.values(o.roles).every(has));
}

export function opfor(id) {
  const o = OPFOR[id];
  if (o && Object.values(o.roles).every(has)) return o;
  return availableOpfor()[0] || OPFOR[DEFAULT_OPFOR];
}

/** The classes a navy can put in a list, dropping any the database has not produced yet. */
export function classesFor(nation, key) {
  return (opfor(nation)[key] || []).filter(has);
}

const SPELL = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
  'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
const spell = (n) => SPELL[n] ?? String(n);

/** "Slava-class cruiser (Project 1164 Atlant)" -> "Slava-class cruiser" */
export function shortName(cls) {
  const p = PLATFORMS[cls];
  if (!p) return 'hostile unit';
  return p.short_display || String(p.display).replace(/\s*\(.*\)\s*$/, '');
}

/** The heaviest anti-ship weapon a class carries, with how many. */
function mainBattery(cls) {
  const p = PLATFORMS[cls];
  if (!p) return null;
  const asm = (p.weapons || [])
    .map(w => ({ ...w, def: WEAPONS[w.id] }))
    .filter(w => w.def && w.def.category === 'ASM')
    .sort((a, b) => b.def.range - a.def.range)[0];
  return asm || null;
}

/**
 * The words for one mission: which navy, and which classes are filling the
 * roles. `red` is the spec's red block, so a player who swapped the flagship in
 * the editor reads about the ship they actually chose.
 */
export function lexicon(nation, red = null) {
  const o = opfor(nation);
  const sagUnits = red?.sag?.units || [];
  // The flagship is the biggest hull in the group; failing that, the role default.
  const carrier = (c) => PLATFORMS[c].flightDeck?.spots > 1;
  const pool = sagUnits.map(u => u.cls).filter(has);
  const lead = (pool.some(c => !carrier(c)) ? pool.filter(c => !carrier(c)) : pool)
    .sort((a, b) => (PLATFORMS[b].displacement || 0) - (PLATFORMS[a].displacement || 0))[0] || o.roles.LEAD;
  const sub = red?.subCls || o.roles.SUB;
  const mpa = red?.mpaCls || o.roles.MPA;
  const bomber = red?.bomberCls || o.roles.BOMBER;
  const cv = pool.find(carrier) || null;
  const bat = mainBattery(lead);
  const reachNm = bat ? Math.round(bat.def.range / 1852 / 10) * 10 : 0;
  return {
    NAVY: o.navy, ADJ: o.adj, FLEET: o.fleet, SEA: o.sea, SEA_UPPER: o.sea.toUpperCase(),
    GATE: o.gate, AIRBASE: o.airbase,
    LEAD: shortName(lead), LEAD_CLS: lead,
    LEAD_ASM: bat ? `${spell(bat.count)} ${bat.def.name}` : 'anti-ship missiles',
    LEAD_ASM_NAME: bat ? bat.def.name : 'anti-ship missile',
    LEAD_REACH: bat ? `${reachNm} nm` : 'long',
    LEAD_REACH_WORDS: bat ? `${reachNm} nautical miles` : 'a long way',
    SUB: shortName(sub), SUB_CLS: sub,
    MPA: shortName(mpa), MPA_CLS: mpa,
    BOMBER: shortName(bomber), BOMBER_CLS: bomber,
    // The carrier sailing with the group, if one is. A briefing paragraph that is only {CV_LINE}
    // vanishes when there is none, so a player who takes her out on the setup screen is not
    // briefed on a ship that is not there.
    CV: cv ? shortName(cv) : '', CV_CLS: cv || '',
    CV_LINE: cv ? cvLine(cv) : '',
  };
}

/** The briefing's paragraph on an opposing carrier: what her deck holds and what it will do. */
function cvLine(cls) {
  const p = PLATFORMS[cls];
  const wing = (p.aircraft || []).map(a => {
    const t = PLATFORMS[a.type];
    // "Su-33 Flanker", "Ka-31 Helix-B": the reporting name keeps a variant letter only where two
    // types in one wing would otherwise share it.
    const nm = t ? (t.nato ? `${t.display.split(/\s/)[0]} ${/^Helix-B/.test(t.nato) ? 'Helix-B' : t.nato.split('-')[0]}` : t.display.split(/\s/)[0]) : a.type;
    return `${spell(a.count)} ${nm}`;
  });
  const list = wing.length > 1 ? `${wing.slice(0, -1).join(', ')} and ${wing[wing.length - 1]}` : wing[0];
  return `He has a carrier with him: the ${shortName(cls).replace(/\s+aircraft carrier$/i, '')}, inside his screen, with ${list}. `
    + 'Her fighters sit between you and his cruiser and will be waiting for your strike. '
    + 'Her own strike aircraft go on the clock the moment he holds you, and they take the same half hour to arm that yours do.';
}

/** Fill {TOKENS} in a string from a lexicon. Unknown tokens are left alone. */
export function fmt(text, lex) {
  if (typeof text !== 'string' || !lex) return text;
  return text.replace(/\{([A-Z_]+)\}/g, (m, k) => (lex[k] != null ? lex[k] : m));
}
