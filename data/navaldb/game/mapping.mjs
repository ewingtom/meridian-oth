/**
 * The game-design layer between the sourced database and the game.
 *
 * The database (data/navaldb/<cc>/) records what is publicly known about each
 * class, weapon and sensor, with a source and a confidence on every figure.
 * This file records the things that are NOT facts about the world:
 *
 *   - which entries are in the game at all, and what the game calls their type;
 *   - how each missile homes, in the five words the air-defence model needs
 *     (the generator checks that against the database entry's own description);
 *   - how a shared vertical launcher is loaded — never public, always a choice;
 *   - which sonar generation a set belongs to (performance is not public);
 *   - which 3D model stands in for a class until it has its own.
 *
 * Everything else — dimensions, speeds, ranges, warheads, magazine counts,
 * which sensors and weapons a class carries — is read from the database by
 * scripts/navaldb-build.mjs. Every line here that changes a number carries the
 * reason, and the reason is printed in data/navaldb/game/DERIVATION.md.
 */

export const GENERATED = '2026-12-04';

// ───────────────────────────────────────────────────────────────── weapons ──
const W = {};
const add = (ref, o) => { W[o.id || ref] = { ref, ...o }; };
const RU = { nation: 'RU', side: 'RED' }, CN = { nation: 'CN', side: 'RED' }, US = { nation: 'US', side: 'BLUE' };

const asm = (nat, ref, o = {}) => add(ref, { ...nat, cat: 'ASM', ...o });
const sam = (nat, ref, guidance, o = {}) => add(ref, { ...nat, cat: 'SAM', guidance, ...o });
const ciws = (nat, ref, o = {}) => add(ref, { ...nat, cat: 'CIWS', ...o });
const gun = (nat, ref, o = {}) => add(ref, { ...nat, cat: 'GUN', ...o });
const torp = (nat, ref, o = {}) => add(ref, { ...nat, cat: 'TORPEDO', ...o });
const decoy = (nat, ref, o = {}) => add(ref, { ...nat, cat: 'DECOY', ...o });

const MAXR = { use: { range_km: 'max' }, why: { range: 'the long end of the published range: the game models the current service variant flying its best profile' } };

// Russia — anti-ship
asm(RU, 'RU_ASM_P700');
asm(RU, 'RU_ASM_P1000');
asm(RU, 'RU_ASM_P800', { vls: true });
asm(RU, 'RU_ASM_P270');
asm(RU, 'RU_ASM_3M54', { vls: true });
asm(RU, 'RU_ASM_3M22', { vls: true });
asm(RU, 'RU_ASM_KH35');
asm(RU, 'RU_ASM_P120');
asm(RU, 'RU_ASM_P15');
asm(RU, 'RU_ASM_KH22');
asm(RU, 'RU_ASM_KH32');
asm(RU, 'RU_ASM_KH31');
asm(RU, 'RU_ASM_KH59MK');
asm(RU, 'RU_ARM_KH58', { passive: true });
asm(RU, 'RU_ALBM_KINZHAL');
// Russia — air defence
sam(RU, 'RU_SAM_S300F', 'TVM', { vls: true });
sam(RU, 'RU_SAM_S300FM', 'TVM', { vls: true });
sam(RU, 'RU_SAM_REDUT_9M96', 'ARH', { vls: true });
sam(RU, 'RU_SAM_REDUT_9M100', 'IR', { vls: true, perCell: 4, quadPacked: true });
sam(RU, 'RU_SAM_SHTIL1', 'SARH', { vls: true });
sam(RU, 'RU_SAM_URAGAN', 'SARH');
sam(RU, 'RU_SAM_KINZHAL', 'CMD', { vls: true });
sam(RU, 'RU_SAM_OSAMA', 'CMD');
sam(RU, 'RU_SAM_IGLA_GIBKA', 'IR');
sam(RU, 'RU_AAM_R77', 'ARH');
sam(RU, 'RU_AAM_R27', 'SARH');
sam(RU, 'RU_AAM_R73', 'IR');
sam(RU, 'RU_AAM_R37M', 'ARH');
sam(RU, 'RU_AAM_R33', 'SARH');
ciws(RU, 'RU_SAM_PANTSIRM', { gunMissile: true });
ciws(RU, 'RU_CIWS_KASHTAN', { gunMissile: true });
ciws(RU, 'RU_CIWS_PALMA', { gunMissile: true });
ciws(RU, 'RU_CIWS_AK630');
gun(RU, 'RU_GUN_AK130');
gun(RU, 'RU_GUN_A192');
gun(RU, 'RU_GUN_A190');
gun(RU, 'RU_GUN_AK100');
gun(RU, 'RU_GUN_AK176');
decoy(RU, 'RU_DECOY_PK10');
// Russia — under water
torp(RU, 'RU_TORP_5365', { wakeHoming: true });
torp(RU, 'RU_TORP_6576', { wakeHoming: true });
torp(RU, 'RU_TORP_USET80');
torp(RU, 'RU_TORP_UGST', { wireGuided: true });
torp(RU, 'RU_TORP_TEST71', { wireGuided: true });
torp(RU, 'RU_TORP_SET65', { shipTube: true });
torp(RU, 'RU_TORP_PAKETNK', { light: true, shipTube: true });
torp(RU, 'RU_TORP_APR3', { light: true, airDropped: true });
torp(RU, 'RU_TORP_UMGT1', { light: true, airDropped: true });
torp(RU, 'RU_ASW_RPK6', { light: true, rocketThrown: true });
torp(RU, 'RU_ASW_RPK7', { light: true, rocketThrown: true });
torp(RU, 'RU_ASW_91R', { light: true, rocketThrown: true, vls: true });
torp(RU, 'RU_ASW_RASTRUB', { light: true, rocketThrown: true });

// China — anti-ship
asm(CN, 'CN_ASM_YJ18', { vls: true });
asm(CN, 'CN_ASM_YJ12');
asm(CN, 'CN_ASM_YJ83');
asm(CN, 'CN_ASM_YJ62');
asm(CN, 'CN_ASM_YJ82');
asm(CN, 'CN_ASM_YJ91', { passive: true });
// The ship-launched ballistic anti-ship missile is the YJ-20. The judge found that the range once
// entered for the YJ-21 belonged to it; the YJ-21 is the air-launched weapon, has no published
// range, and is not in play.
asm(CN, 'CN_ASM_YJ20', { vls: true });
asm(CN, 'CN_ASM_MOSKIT');
asm(CN, 'CN_ASM_3M54E');
asm(CN, 'CN_ASM_KD88');
// China — air defence
sam(CN, 'CN_SAM_HHQ9', 'TVM', { vls: true });
sam(CN, 'CN_SAM_HHQ9B', 'ARH', { vls: true });
sam(CN, 'CN_SAM_HHQ16', 'SARH', { vls: true });
sam(CN, 'CN_SAM_HHQ10', 'RF_IR');
sam(CN, 'CN_SAM_HHQ7', 'CMD');
sam(CN, 'CN_SAM_RIF', 'TVM', { vls: true });
sam(CN, 'CN_SAM_SHTIL', 'SARH');
sam(CN, 'CN_AAM_PL15', 'ARH');
sam(CN, 'CN_AAM_PL12', 'ARH');
sam(CN, 'CN_AAM_PL10', 'IR');
sam(CN, 'CN_AAM_PL8', 'IR');
ciws(CN, 'CN_CIWS_1130');
ciws(CN, 'CN_CIWS_730');
ciws(CN, 'CN_CIWS_AK630');
gun(CN, 'CN_GUN_PJ38');
gun(CN, 'CN_GUN_PJ87');
gun(CN, 'CN_GUN_PJ26');
gun(CN, 'CN_GUN_AK130');
decoy(CN, 'CN_DECOY_726');
// China — under water
torp(CN, 'CN_TORP_YU6', { wireGuided: true });
torp(CN, 'CN_TORP_YU9', { wireGuided: true,
  set: { range: 45000 }, why: { range: 'no reliable public range for the Yu-9/Yu-10; the game gives it the Yu-6 figure it replaces, and no more' } });
torp(CN, 'CN_TORP_YU3');
torp(CN, 'CN_TORP_5365KE', { wakeHoming: true });
torp(CN, 'CN_TORP_YU7', { light: true, shipTube: true, airDropped: true });
torp(CN, 'CN_TORP_YU11', { light: true, shipTube: true, airDropped: true,
  set: { range: 14100 }, why: { range: 'no reliable public range for the Yu-11; the database notes it should at least match the Yu-7 (about 14 km), which is the figure used' } });
torp(CN, 'CN_ASW_YU8', { light: true, rocketThrown: true, vls: true });
torp(CN, 'CN_ASW_CY5', { light: true, rocketThrown: true, vls: true });

// United States. The ids the game already used (SM2, ESSM, LRASM ...) are kept,
// because the interface, the air plan and saved games name them; every number
// now comes from the database like everyone else's.
asm(US, 'US_ASM_LRASM', { id: 'LRASM', lowObservable: true,
  blurb: 'Stealthy, autonomous, long legs, and it flies low. Low observability plus a sea-skimming profile means the defender is fighting both the radar equation and the horizon at once. Air-launched: it comes off a Super Hornet, a P-8 or a bomber, not out of a ship.' });
asm(US, 'US_ASM_NSM', { id: 'NSM', lowObservable: true, passive: true,
  blurb: 'Passive imaging-infrared seeker: it never radiates, so the target gets no warning from ESM. Sea-skimming the whole way.' });
asm(US, 'US_ASM_HARPOON', { id: 'HARPOON',
  blurb: 'The workhorse. Active radar seeker turns on at a set range from the aim point: early turn-on finds a stale track, but announces the shot.' });
asm(US, 'US_ASM_MST', { vls: true,
  blurb: 'A Tomahawk with a seeker. It outranges every sensor in the task force many times over, flies for the better part of two hours to get there, and arrives subsonic. Whether there is still a ship where it was sent is the whole question.' });
asm(US, 'US_ASM_JSM', { lowObservable: true, passive: true });
asm(US, 'US_ARM_AARGMER', { passive: true });
sam(US, 'US_SAM_SM2', 'SARH', { id: 'SM2', vls: true,
  blurb: 'Area air defence. Reaches far, but only as far as the ship can see, and it needs an illuminator for its last seconds. A sea-skimmer stays under the horizon until about 30 km.' });
sam(US, 'US_SAM_SM6', 'ARH', { vls: true,
  blurb: 'The long arm. Its own active seeker means no illuminator, and with another unit\'s track it can be fired at something the ship itself cannot see.' });
sam(US, 'US_SAM_ESSM', 'ARH', { id: 'ESSM', vls: true, perCell: 4, quadPacked: true,
  blurb: 'Quad-packed point defence. Four to a VLS cell, which is how a destroyer survives a saturation raid instead of running dry.' });
sam(US, 'US_SAM_RAM', 'RF_IR', { id: 'RAM',
  blurb: 'Last-ditch, fire-and-forget. Passive RF/IR homing: no illuminator needed, so it works when the fire-control channels are saturated.' });
sam(US, 'US_AAM_AIM120', 'ARH', { id: 'AMRAAM',
  blurb: 'The reason a fighter on station is worth more than another cell of SM-2: it carries its own launcher three hundred miles from the ship and shoots the archer instead of the arrow.' });
sam(US, 'US_AAM_AIM9X', 'IR', { id: 'SIDEWINDER',
  blurb: 'Short-range infrared. No radar warning for the target until it is far too late to matter.' });
sam(US, 'US_AAM_AIM174', 'ARH');
ciws(US, 'US_CIWS_PHALANX', { id: 'CIWS',
  blurb: 'Twenty millimetres of last resort, closed-loop spotting. If it is shooting, everything upstream has already failed.' });
gun(US, 'US_GUN_MK45', { id: 'GUN127',
  blurb: 'Naval gunfire: still the cheapest way to kill a small boat or a merchant hull.' });
gun(US, 'US_GUN_MK110');
decoy(US, 'US_DECOY_NULKA', { id: 'NULKA',
  set: { seduceChance: 0.42 }, why: { seduceChance: 'an active hovering repeater holds a seeker better than a chaff cloud does; credited 0.42 against 0.36 for chaff' },
  blurb: 'Soft kill. A hovering rocket radiating a false ship-sized return. Cheaper than a SAM and it does not need a fire-control channel.' });
decoy(US, 'US_DECOY_SRBOC');
torp(US, 'US_TORP_MK48', { id: 'MK48', wireGuided: true,
  blurb: 'Heavyweight, wire-guided. The submarine keeps steering it from the firing point, which is why a submarine must stay quiet and stay close.' });
torp(US, 'US_TORP_MK54', { id: 'MK54', light: true, shipTube: true, airDropped: true,
  blurb: 'Dropped by helo or MPA onto a datum, or fired over the side. Runs a search pattern; a stale datum means it searches empty water.' });
torp(US, 'US_ASW_VLA', { id: 'VLA', light: true, rocketThrown: true, vls: true,
  blurb: 'A lightweight torpedo flown to the datum on a rocket. Puts a weapon in the water a dozen miles away a minute after the sonar contact.' });

export const WEAPONS = W;

/** Hand-written United States weapon ids, and what kind each is, for classes that carry them. */
export const EXISTING_WEAPONS = {
  LRASM: 'ASM', NSM: 'ASM', HARPOON: 'ASM', SM2: 'SAM', ESSM: 'SAM', AMRAAM: 'SAM', SIDEWINDER: 'SAM', RAM: 'SAM',
  CIWS: 'CIWS', GUN127: 'GUN', MK54: 'TORPEDO', MK48: 'TORPEDO', VLA: 'TORPEDO', NULKA: 'DECOY', SONOBUOY: 'SONOBUOY',
};

/** Game id -> database id for the hand-written United States entries. */
export const EXISTING_REFS = {
  DDG_FLIGHT_IIA: 'US_DDG_BURKE_IIA', FFG_CONSTELLATION: 'US_FFG_CONSTELLATION', LPD: 'US_LPD_SANANTONIO',
  AOE: 'US_TAKE_LEWISCLARK', CVN_FORD: 'US_CVN_FORD', FA18E: 'US_FTR_FA18E', SSN_VIRGINIA: 'US_SSN_VIRGINIA',
  MPA_P8: 'US_MPA_P8A', AEW_E2D: 'US_AEW_E2D', MH60R: 'US_HELO_MH60R',
  LRASM: 'US_ASM_LRASM', NSM: 'US_ASM_NSM', HARPOON: 'US_ASM_HARPOON', SM2: 'US_SAM_SM2', ESSM: 'US_SAM_ESSM',
  AMRAAM: 'US_AAM_AIM120', SIDEWINDER: 'US_AAM_AIM9X', RAM: 'US_SAM_RAM', CIWS: 'US_CIWS_PHALANX',
  GUN127: 'US_GUN_MK45', MK54: 'US_TORP_MK54', MK48: 'US_TORP_MK48', VLA: 'US_ASW_VLA', NULKA: 'US_DECOY_NULKA',
  SONOBUOY: 'US_SONOBUOY',
};

// ───────────────────────────────────────────────────────────────── sensors ──
/*
 * Said once per set. `skip` leaves a set the class entry lists out of the game,
 * with the reason. `tier` ranks sonars against each other (2 = the SQS-53C /
 * BQQ-10 benchmark the hand-written US fits were built to); it is a judgement,
 * because sonar performance is not public, and it is labelled as one in the
 * derivation report.
 */
const GUN_FC = 'gun fire-control director: not a search sensor';
const ASM_FC = 'anti-ship missile guidance link: not a search sensor';
/*
 * A camera an aircraft's class entry lists, where the sensors database has no entry for the set.
 * The automatic fit drops a set it cannot look up. For these three that removed the only means
 * of identifying a ship by eye from the air: the helicopter's pass, the patrol aircraft's turret
 * and the fighter's pod. They are fitted here with the reach the hand-written tables gave them.
 */
const CAMERA = (id, name, eo) => ({ standIn: { id, name, eo, height: 0, domains: 'S', extra: { identifies: true },
  why: 'the class entry lists this set but the sensors database has no entry for it; the reach is the figure the hand-written table used, not a sourced one' } });

export const SENSORS = {
  // United States: aircraft cameras with no database entry (see CAMERA above)
  US_EO_MX20: CAMERA('MX20', 'MX-20HD electro-optical turret', 40000),
  US_EO_AAS44: CAMERA('FLIR', 'AN/AAS-44 FLIR', 22000),
  US_EO_ATFLIR: CAMERA('ATFLIR', 'AN/ASQ-228 ATFLIR', 32000),
  // Russia
  RU_RADAR_PUMA: { skip: GUN_FC },
  RU_RADAR_VYMPEL: { skip: GUN_FC },
  RU_RADAR_ARGON: { skip: ASM_FC },
  RU_RADAR_VAYGACH: { nav: true },
  RU_RADAR_MR231: { nav: true },
  RU_RADAR_SNOOP: { skip: 'submarine mast radar' },
  RU_SONAR_POLINOM: { tier: 2, why: 'very large low-frequency set (1980s): the best Soviet surface-ship sonar' },
  RU_SONAR_ZVEZDA: { tier: 2, why: 'Polinom\'s successor in a smaller hull' },
  RU_SONAR_PLATINA: { tier: 1, why: 'medium-frequency set of the 1970s' },
  RU_SONAR_TITAN2: { tier: 0.5, why: 'medium-frequency set of the 1960s' },
  RU_SONAR_ZARYA: { tier: 2, why: 'current digital hull set' },
  RU_SONAR_VINYETKA: { tier: 2, why: 'current low-frequency active/passive towed set' },
  RU_SONAR_MINOTAVR: { tier: 2, why: 'current towed array' },
  RU_SONAR_SKAT3: { tier: 1.5, why: 'third-generation digital suite; Western assessments put it behind its US contemporaries' },
  RU_SONAR_SKATKS: { tier: 1, why: 'second-generation suite' },
  RU_SONAR_SKAT_BDRM: { tier: 1, why: 'second-generation suite' },
  RU_SONAR_IRTYSH: { tier: 2, why: 'fourth-generation spherical-array suite, the first Russian set of that layout' },
  RU_SONAR_RUBIKON: { tier: 1.5, why: 'compact passive/active set; a quiet diesel boat makes it better than its size' },
  RU_SONAR_LIRA: { tier: 2, why: 'current conformal bow array' },
  // China
  CN_SONAR_SJD9: { tier: 1.5, why: 'bow set derived from the French DUBV-23 line' },
  CN_SONAR_MGK335: { tier: 1, why: 'Russian medium-frequency set of the 1970s' },
  CN_SONAR_SJG206: { tier: 1.5, why: 'passive towed array' },
  CN_SONAR_SJG311: { tier: 2, why: 'current low-frequency active/passive towed set' },
  CN_SONAR_SUB: { tier: 1.5, why: 'ONI places Chinese submarine sonar behind Russian and US contemporaries' },
  CN_SONAR_DIP: { tier: 2 },
  // United States
  US_RADAR_SPG62: { skip: 'missile illuminator: not a search sensor (it is what the fire-control channel count is built on)' },
  US_RADAR_SPS67: { nav: true },
  US_RADAR_NAV_COMMERCIAL: { nav: true },
  US_SONAR_SQS53: { tier: 2, why: 'the benchmark hull set the scale is anchored on' },
  US_SONAR_SQS60: { tier: 2, why: 'dual-band hull set of the Zumwalt class' },
  US_SONAR_SQR19: { tier: 2, why: 'tactical towed array of the 1980s' },
  US_SONAR_TB37: { tier: 2.5, why: 'current multi-function towed array' },
  US_SONAR_CAPTAS4: { tier: 2.5, why: 'low-frequency variable-depth set: gets below the layer, which a hull sonar cannot' },
  US_SONAR_BQQ10: { tier: 2.5, why: 'the benchmark submarine suite, with regular processing refreshes' },
  US_SONAR_BQQ5: { tier: 2, why: 'the previous generation of spherical-array suite' },
  US_SONAR_TB29: { tier: 3, why: 'thin-line towed array: the longest-reaching passive sensor in any navy' },
  US_SONAR_TB16: { skip: 'second towed array; the game streams one' },
  US_SONAR_AQS22: { tier: 2 },
};

// ─────────────────────────────────────────────────────────────── platforms ──
const P = {};
const plat = (ref, type, model, o = {}) => { P[o.id || ref] = { ref, type, model, nation: ref.slice(0, 2), side: ref.startsWith('US_') ? 'BLUE' : 'RED', ...o }; };

// Until each class has its own 3D model, it borrows the nearest one.
const BIG = 'enemy_destroyer', ESC = 'escort_hull', SUBM = 'enemy_submarine', CVM = 'carrier_cvn', AMPH = 'lpd', AUX = 'take';
const LAND_ATTACK = 'the remaining cells hold land-attack missiles, which the game does not model';
const UKSK = (extra) => ({ why: `load-out mix is not public; an anti-ship load for a fleet action. ${extra || LAND_ATTACK}` });
const TUBES = (n, cap) => [n, `torpedo-room mix is not published: ${n} of the ${cap} weapons carried`];

/*
 * FLIGHT DECKS.
 *
 * What a deck costs in time is the game's, not the database's, and it is the same for every navy:
 * an air-defence fit is five minutes to build, an anti-ship fit half an hour, and so on. These are
 * the figures the US air plan in src/sim/airwing.db.js already uses, so that a Flanker and a Hornet
 * are armed by the same clock and the difference between two carriers is in their decks and wings.
 */
export const DECK_TIMES = {
  CAP: { prep: 300, cooldown: 420 },
  STRIKE: { prep: 1800, cooldown: 900 },
  AEW: { prep: 157, cooldown: 600 },
  ASW: { prep: 600, cooldown: 480 },
};
/*
 * A ski-jump deck against a catapult deck. The US carriers launch one aircraft every 32 to 38
 * seconds from four catapults and park twelve armed aircraft. A ski-jump ship has no catapults:
 * each aircraft taxis to one of three launch positions behind a blast deflector and runs the bow,
 * and only the aftmost position gives the run a loaded aircraft needs. So she launches less than
 * half as fast, and her deck park is smaller because the take-off runs cross it. The numbers are
 * game abstractions scaled from the US deck; what is sourced is the catapult count and, for the
 * Kuznetsov, the three launch positions.
 */
const SKI_DECK = (spots, cycleTime) => ({ catapults: 0, skiJump: true, spots, cycleTime, recoverTime: 55 });
const SKI_WHY = 'no catapults (sourced). Three launch positions feeding one ski-jump, against four catapults launching every 32 s on a US deck: one launch every 75 to 80 s. The deck park is two thirds of a US carrier\'s twelve because the take-off runs cross it. Scaled from the US deck, not published figures';
const STORES_WHY = (cap, strike) => `what the air wing arms from. The quantities carried are not published; this is enough for about ${cap} air-defence sorties and ${strike} anti-ship sorties, the same scale as the US carrier's aviation magazine in the game`;

// Russia — surface
plat('RU_CV_KUZNETSOV', 'CV', CVM, {
  hvu: true, modelAxes: { len: 'z', up: 'y', beam: 'x', upSign: 1, lenSign: 1 },
  fc: 8, fcBasis: 'four Kinzhal directors, each credited with two simultaneous targets here; the class entry gives no figure',
  // Her full name, Admiral Flota Sovetskogo Soyuza Kuznetsov, is too long for the plot; the fleet calls her this.
  names: [['ADMIRAL KUZNETSOV', '063']],
  aircraft: [{ type: 'RU_FTR_SU33', count: 14 }, { type: 'RU_FTR_MIG29K', count: 14 }, { type: 'RU_HELO_KA27', count: 6 }, { type: 'RU_HELO_KA31', count: 2 }],
  wingWhy: 'the nominal wing the class entry lists: 14 Su-33, 14 MiG-29K and both Ka-31. Six of the fifteen Ka-27 are flown, as six Seahawks are from the US carrier. The wing actually embarked in 2016 was far smaller (6 to 8 Su-33 and 4 MiG-29K); the game gives her the wing she was built to carry',
  flightDeck: SKI_DECK(8, 80), deckWhy: SKI_WHY,
  airStores: { RU_AAM_R27: 64, RU_AAM_R77: 48, RU_AAM_R73: 80, RU_ASM_KH35: 24, RU_TORP_UMGT1: 12 },
  storesWhy: STORES_WHY(28, 12),
});
plat('RU_CGN_KIROV', 'CGN', BIG);
plat('RU_CGN_KIROV_MOD', 'CGN', BIG, {
  vls: { RU_ASM_3M22: 24, RU_ASM_P800: 16, RU_ASM_3M54: 16, RU_ASW_91R: 8, ...UKSK('64 of the 80 universal cells; the other 16 hold land-attack missiles, which the game does not model') },
});
plat('RU_CG_SLAVA', 'CG', BIG);
plat('RU_DDG_SOVREMENNY', 'DDG', BIG);
plat('RU_DDG_UDALOY', 'DDG', BIG, {
  fc: 8, fcBasis: 'two Kinzhal directors, four targets each (the published capability of the system); the class has no area-defence missile',
});
plat('RU_DDG_UDALOY_MOD', 'DDG', BIG, {
  vls: { RU_ASM_P800: 4, RU_ASM_3M54: 8, RU_ASW_91R: 4, ...UKSK('all 16 cells') },
  fc: 8, fcBasis: 'two Kinzhal directors, four targets each; the class has no area-defence missile',
});
plat('RU_FFG_GORSHKOV', 'FFG', ESC, {
  vls: { RU_ASM_3M22: 8, RU_ASM_P800: 4, RU_ASW_91R: 4, ...UKSK('all 16 cells of the first three ships') },
});
plat('RU_FFG_GRIGOROVICH', 'FFG', ESC, {
  vls: { RU_ASM_3M54: 4, RU_ASM_P800: 4, ...UKSK('all 8 cells') },
});
plat('RU_FFG_NEUSTRASHIMY', 'FFG', ESC, {
  fc: 4, fcBasis: 'one Kinzhal director, four targets (the published capability of the system)',
});
plat('RU_FFG_KRIVAK', 'FFG', ESC, {
  fc: 2, fcBasis: 'two Osa-MA launchers, one target each',
});
plat('RU_FSG_STEREGUSHCHIY', 'FSG', ESC, {
  fc: 4, fcBasis: 'Redut fires active-homing missiles; four simultaneous engagements credited to the Furke / Zaslon fit, which the class entry does not quantify',
});
plat('RU_FSG_GREMYASHCHIY', 'FSG', ESC, {
  vls: { RU_ASM_P800: 4, RU_ASM_3M54: 4, ...UKSK('all 8 cells') },
  fc: 4, fcBasis: 'Redut fires active-homing missiles; four simultaneous engagements credited to the Zaslon fit, which the class entry does not quantify',
});
plat('RU_FSG_BUYANM', 'FSG', ESC, {
  vls: { RU_ASM_3M54: 8, ...UKSK('all 8 cells. In service these ships have mostly fired the land-attack 3M14') },
});
plat('RU_FSG_KARAKURT', 'FSG', ESC, {
  vls: { RU_ASM_3M54: 4, RU_ASM_P800: 4, ...UKSK('all 8 cells') },
});
plat('RU_FSG_NANUCHKA', 'FSG', ESC, { omit: ['RU_ASM_KH35'] });
plat('RU_PCG_TARANTUL', 'PCG', ESC, { omit: ['RU_ASM_P15', 'RU_SAM_PANTSIRM', 'RU_CIWS_PALMA'] });
plat('RU_FF_GRISHA', 'FF', ESC);
plat('RU_LST_ROPUCHA', 'LST', AMPH, { auxiliary: true });
plat('RU_LST_GREN', 'LST', AMPH, { auxiliary: true });
plat('RU_AOR_KALININGRADNEFT', 'AOR', AUX, { auxiliary: true, softHvu: true });

// Russia — submarines
plat('RU_SSGN_YASENM', 'SSGN', SUBM, {
  vls: { RU_ASM_P800: 16, RU_ASM_3M54: 8, RU_ASM_3M22: 8, why: 'load-out mix is not public; an anti-ship load. Counted in rounds against the 32-Oniks capacity of the eight silos' },
  counts: { RU_TORP_UGST: TUBES(20, 30) },
});
plat('RU_SSGN_YASEN', 'SSGN', SUBM, {
  vls: { RU_ASM_P800: 16, RU_ASM_3M54: 16, why: 'load-out mix is not public; an anti-ship load. Counted in rounds against the 32-Oniks capacity of the eight silos' },
  counts: { RU_TORP_UGST: TUBES(20, 30) },
});
plat('RU_SSGN_OSCAR', 'SSGN', SUBM, {
  counts: { RU_TORP_USET80: TUBES(16, 28), RU_TORP_6576: TUBES(8, 28) },
});
plat('RU_SSN_AKULA', 'SSN', SUBM, {
  counts: { RU_TORP_USET80: TUBES(24, 40), RU_TORP_6576: TUBES(8, 40), RU_ASW_RPK6: TUBES(4, 40) },
});
plat('RU_SSN_SIERRA', 'SSN', SUBM, {
  counts: { RU_TORP_USET80: TUBES(28, 40), RU_ASW_RPK6: TUBES(4, 40) },
});
plat('RU_SSN_VICTOR3', 'SSN', SUBM, {
  counts: { RU_TORP_USET80: TUBES(12, 24), RU_TORP_5365: TUBES(6, 24) },
});
plat('RU_SSBN_BOREI', 'SSBN', SUBM, { hvu: true, counts: { RU_TORP_UGST: TUBES(12, 12) } });
plat('RU_SSBN_DELTA4', 'SSBN', SUBM, { hvu: true, counts: { RU_TORP_5365: TUBES(12, 12) } });
plat('RU_SSK_KILO', 'SSK', SUBM, {
  counts: { RU_TORP_5365: TUBES(10, 18), RU_TORP_TEST71: TUBES(8, 18) },
});
plat('RU_SSK_KILO636', 'SSK', SUBM, {
  counts: { RU_ASM_3M54: [4, 'the class entry credits four tube-launched Kalibr; taken here as the anti-ship 3M54'], RU_TORP_UGST: TUBES(8, 18), RU_TORP_5365: TUBES(6, 18) },
});
plat('RU_SSK_LADA', 'SSK', SUBM, {
  counts: { RU_ASM_3M54: [4, 'tube-launched Kalibr, the same allowance as the Improved Kilo'], RU_TORP_UGST: TUBES(8, 18), RU_TORP_USET80: TUBES(6, 18) },
});

// Russia — aircraft
plat('RU_MPA_TU142', 'MPA', 'aircraft_bear', { relay: true });
plat('RU_MPA_IL38N', 'MPA', 'aircraft_p8', { relay: true });
plat('RU_BMR_TU22M3', 'BOMBER', 'aircraft_backfire', { loadout: 'ASUW_KH32' });
plat('RU_BMR_TU95MS', 'BOMBER', 'aircraft_bear');
plat('RU_BMR_TU160', 'BOMBER', 'aircraft_backfire');
plat('RU_STK_SU34', 'STRIKE', 'aircraft_fa18', { strike: true, loadout: 'ASUW_KH31' });
plat('RU_STK_SU24M', 'STRIKE', 'aircraft_fa18', { strike: true, loadout: 'ASUW_KH31' });
plat('RU_FTR_SU30SM', 'FIGHTER', 'aircraft_flanker_canard', { strike: true, loadout: 'ASUW' });
plat('RU_FTR_SU35S', 'FIGHTER', 'aircraft_flanker', { strike: true, loadout: 'ASUW_KH35' });
plat('RU_FTR_SU33', 'FIGHTER', 'aircraft_flanker_canard', { loadout: 'CAP',
  deckLoads: [{ load: 'CAP_LIGHT' }] });
plat('RU_FTR_MIG29K', 'FIGHTER', 'aircraft_fulcrum', { strike: true, loadout: 'ASUW_KH35',
  deckLoads: [{ load: 'CAP' }, { load: 'ASUW_KH35', trim: { RU_ASM_KH35: 2 },
    trimWhy: 'four is the stated maximum; the entry itself says a deck-launched load is more likely two missiles plus tanks' }] });
plat('RU_FTR_MIG31', 'FIGHTER', 'aircraft_fa18', { loadout: 'INTERCEPT_BM' });
plat('RU_AEW_A50U', 'AEW', 'aircraft_e2d', { relay: true });
plat('RU_HELO_KA27', 'HELO', 'aircraft_ka27', { helo: true, deckLoads: [{ load: 'ASW_DIP_TORPEDO' }] });
plat('RU_HELO_KA31', 'HELO', 'aircraft_ka31', { helo: true, relay: true,
  deckLoads: [{ load: 'AEW', role: 'AEW', name: 'Radar picket', bare: 'a radar picket carries no stores; the entry lists no load-outs' }] });

// China — surface
const CVAXES = { len: 'z', up: 'y', beam: 'x', upSign: 1, lenSign: 1 };
const Z18J_GAP = 'The Z-18J radar pickets the entry lists are not flown: the database has no entry for their radar, so the ski-jump carriers have no airborne early warning of their own in the game';
plat('CN_CV_LIAONING', 'CV', CVM, { hvu: true, modelAxes: CVAXES,
  aircraft: [{ type: 'CN_FTR_J15', count: 24 }, { type: 'CN_HELO_Z18F', count: 6 }],
  wingWhy: `the wing the class entry lists: 24 J-15 and six Z-18F anti-submarine helicopters. ${Z18J_GAP}. The two Z-9C plane guards are not flown`,
  flightDeck: SKI_DECK(8, 80), deckWhy: SKI_WHY,
  airStores: { CN_AAM_PL12: 72, CN_AAM_PL8: 72, CN_ASM_YJ83: 24, CN_TORP_YU7: 12 },
  storesWhy: STORES_WHY(24, 12) });
plat('CN_CV_SHANDONG', 'CV', CVM, { hvu: true, modelAxes: CVAXES,
  aircraft: [{ type: 'CN_FTR_J15', count: 32 }, { type: 'CN_HELO_Z18F', count: 4 }],
  wingWhy: `32 J-15, the top of the 24 to 32 the class entry gives as a realistic embarked number (36 is the capacity claim), and its four Z-18. ${Z18J_GAP}. The two Z-9C plane guards are not flown`,
  flightDeck: SKI_DECK(9, 75), deckWhy: `${SKI_WHY}. One more spot and a slightly quicker cycle than Liaoning for the extended sponson park the class entry describes`,
  airStores: { CN_AAM_PL12: 96, CN_AAM_PL8: 96, CN_ASM_YJ83: 32, CN_TORP_YU7: 12 },
  storesWhy: STORES_WHY(32, 16) });
plat('CN_CV_FUJIAN', 'CV', CVM, { hvu: true, modelAxes: CVAXES,
  aircraft: [{ type: 'CN_FTR_J35', count: 20 }, { type: 'CN_FTR_J15T', count: 20 }, { type: 'CN_AEW_KJ600', count: 4 }, { type: 'CN_HELO_Z20F', count: 6 }],
  wingWhy: 'the wing the class entry lists: 20 J-35, 20 J-15T, four KJ-600 and six Z-20F. The even fighter split is the entry\'s own analyst assumption. The four Z-18 are not flown: the Z-20F does their job here',
  flightDeck: { catapults: 3, spots: 11, cycleTime: 42, recoverTime: 46 },
  deckWhy: 'three electromagnetic catapults (sourced). Three catapults against a Ford\'s four launching every 32 s: one launch every 42 s. Eleven spots against twelve for a slightly smaller deck. Scaled from the US deck, not published figures',
  airStores: { CN_AAM_PL15: 120, CN_AAM_PL10: 56, CN_ASM_YJ83: 48, CN_TORP_YU7: 12 },
  storesWhy: STORES_WHY(22, 12) });
const AESA_FC = (n, set) => ({ fc: n, fcBasis: `the class entry gives no channel count. ${set} is a four-face active array; ${n} simultaneous engagements is the figure the game credits to a ship of this generation, the same footing as an Aegis destroyer` });
plat('CN_CG_055', 'CG', BIG, {
  vls: { CN_SAM_HHQ9B: 64, CN_ASM_YJ18: 24, CN_ASM_YJ20: 8, CN_ASW_YU8: 8, why: 'load-out mix is not public; an analyst-typical fleet-action load using 104 of the 112 cells. The other 8 hold land-attack missiles, which the game does not model' },
  counts: { CN_GUN_PJ38: [1, 'one mount (class entry)'], CN_CIWS_1130: [1, 'one mount (class entry)'] },
  ...AESA_FC(12, 'Type 346B'),
});
plat('CN_DDG_052D', 'DDG', BIG, {
  vls: { CN_SAM_HHQ9B: 40, CN_ASM_YJ18: 16, CN_ASW_YU8: 6, why: 'load-out mix is not public; an analyst-typical fleet-action load using 62 of the 64 cells' },
  omit: ['CN_CIWS_730'],
  ...AESA_FC(8, 'Type 346A'),
});
plat('CN_DDG_052DL', 'DDG', BIG, {
  vls: { CN_SAM_HHQ9B: 40, CN_ASM_YJ18: 16, CN_ASW_YU8: 6, why: 'load-out mix is not public; an analyst-typical fleet-action load using 62 of the 64 cells' },
  ...AESA_FC(8, 'Type 346A'),
});
plat('CN_DDG_052C', 'DDG', BIG, { ...AESA_FC(6, 'Type 346') });
plat('CN_DDG_051C', 'DDG', BIG);
plat('CN_DDG_052B', 'DDG', BIG, { omit: ['CN_SAM_HHQ16', 'CN_ASW_YU8', 'CN_ASM_YJ12'] });
plat('CN_DDG_SOVREMENNY', 'DDG', BIG, {
  vls: { CN_SAM_HHQ16: 32, why: 'all 32 cells as HHQ-16, the fit the modernised ships are reported with' },
  omit: ['CN_ASM_MOSKIT', 'CN_SAM_SHTIL', 'CN_CIWS_AK630'],
  fc: 4, fcBasis: 'four Front Dome illuminators, one target each',
});
plat('CN_FFG_054A', 'FFG', ESC, {
  vls: { CN_SAM_HHQ16: 24, CN_ASW_YU8: 8, why: 'load-out mix is not public; the commonly assumed split of the 32 cells' },
  omit: ['CN_CIWS_730', 'CN_GUN_PJ87'],
});
plat('CN_FFG_054B', 'FFG', ESC, {
  vls: { CN_SAM_HHQ16: 24, CN_ASW_YU8: 8, why: 'load-out mix is not public; the commonly assumed split of the 32 cells' },
  fc: 6, fcBasis: 'the class entry gives no channel count; a rotating dual-face active array with illuminators is credited six here',
});
plat('CN_FSG_056A', 'FSG', ESC, {
  fc: 2, fcBasis: 'HHQ-10 is fire-and-forget; two simultaneous engagements credited to the launcher',
});
plat('CN_PCG_022', 'PCG', ESC);
plat('CN_LHD_075', 'LHD', AMPH, { hvu: true, auxiliary: true });
plat('CN_LPD_071', 'LPD', AMPH, { hvu: true, auxiliary: true });
plat('CN_AOE_901', 'AOE', AUX, { auxiliary: true, softHvu: true });
plat('CN_AOR_903A', 'AOR', AUX, { auxiliary: true, softHvu: true });

// China — submarines
plat('CN_SSN_093', 'SSN', SUBM, {
  counts: { CN_TORP_YU6: TUBES(14, 20), CN_ASM_YJ82: TUBES(6, 20) } });
plat('CN_SSN_093A', 'SSN', SUBM, {
  counts: { CN_TORP_YU6: TUBES(12, 20), CN_ASM_YJ18: TUBES(8, 20) } });
plat('CN_SSGN_093B', 'SSGN', SUBM, {
  vls: { CN_ASM_YJ18: 16, why: 'load-out of the 24 vertical tubes is not public; sixteen anti-ship YJ-18 here, the rest land-attack missiles the game does not model' },
  counts: { CN_TORP_YU6: [16, 'torpedo-room capacity is not published for the Type 093B; taken as the Type 093A allowance of 20, with 16 of them torpedoes'] } });
plat('CN_SSN_091', 'SSN', SUBM, {
  counts: { CN_TORP_YU3: [12, 'torpedo-room capacity is not published for the Type 091; 18 weapons assumed, 12 of them torpedoes'], CN_ASM_YJ82: [6, 'six of an assumed 18 weapons'] } });
plat('CN_SSBN_094', 'SSBN', SUBM, { hvu: true,
  counts: { CN_TORP_YU6: [12, 'torpedo-room capacity is not published for the Type 094; 12 assumed, a self-defence outfit'] } });
plat('CN_SSK_039', 'SSK', SUBM, {
  counts: { CN_TORP_YU6: TUBES(12, 18), CN_ASM_YJ82: TUBES(6, 18) } });
plat('CN_SSP_039A', 'SSP', SUBM, {
  counts: { CN_TORP_YU6: TUBES(12, 18), CN_ASM_YJ18: TUBES(6, 18) } });
plat('CN_SSP_039C', 'SSP', SUBM, {
  counts: { CN_TORP_YU6: TUBES(12, 18), CN_ASM_YJ18: TUBES(6, 18) } });
plat('CN_SSK_KILO', 'SSK', SUBM, {
  counts: { CN_TORP_5365KE: TUBES(14, 18) } });

// China — aircraft
plat('CN_MPA_KQ200', 'MPA', 'aircraft_p8', { relay: true,
  set: { length: 36 }, why: { length: 'no length is published for the KQ-200; its parent airframes are 34.0 m (Y-8) and 36.1 m (Y-9), and it adds a tail boom — taken as 36 m' } });
plat('CN_BMR_H6J', 'BOMBER', 'aircraft_backfire');
plat('CN_BMR_H6K', 'BOMBER', 'aircraft_backfire');
plat('CN_BMR_H6N', 'BOMBER', 'aircraft_backfire');
plat('CN_STK_JH7A', 'STRIKE', 'aircraft_fa18', { strike: true });
plat('CN_FTR_J16', 'FIGHTER', 'aircraft_flanker', { strike: true });
plat('CN_FTR_J15', 'FIGHTER', 'aircraft_flanker_canard', { strike: true, deckLoads: [{ load: 'CAP' }, { load: 'ASUW' }] });
plat('CN_FTR_J15T', 'FIGHTER', 'aircraft_flanker_canard', { strike: true, deckLoads: [{ load: 'CAP' }, { load: 'ASUW_HEAVY' }] });
plat('CN_FTR_J35', 'FIGHTER', 'aircraft_j35', { deckLoads: [{ load: 'STEALTH_CAP' }] });
plat('CN_FTR_J20', 'FIGHTER', 'aircraft_j20');
plat('CN_FTR_J11BH', 'FIGHTER', 'aircraft_flanker');
plat('CN_FTR_J10', 'FIGHTER', 'aircraft_fa18');
plat('CN_AEW_KJ500', 'AEW', 'aircraft_e2d', { relay: true });
plat('CN_AEW_KJ600', 'AEW', 'aircraft_e2d', { relay: true,
  deckLoads: [{ load: 'AEW', role: 'AEW', name: 'Early warning', bare: 'an early-warning aircraft carries no stores; the entry lists no load-outs' }] });
plat('CN_AEW_KJ200', 'AEW', 'aircraft_e2d', { relay: true });
plat('CN_HELO_Z9C', 'HELO', 'aircraft_mh60', { helo: true });
plat('CN_HELO_Z20F', 'HELO', 'aircraft_mh60', { helo: true, deckLoads: [{ load: 'ASW' }] });
plat('CN_HELO_Z18F', 'HELO', 'aircraft_mh60', { helo: true, deckLoads: [{ load: 'ASW' }] });

// ───────────────────────────────────────────────────────── United States ──
// The classes the game shipped with keep their ids (scenarios, the air plan and
// saved games name them); the rest take their database ids.
const AEGIS = (n) => ({ fc: n * 4, fcBasis: `${n} SPG-62 illuminators (sourced). An SM-2 needs one only for the last seconds of its flight, so each illuminator is credited with four engagements in hand at once; SM-6 and ESSM Block 2 home by themselves and take no channel` });
const MK41 = (used, cells) => `load-out mix is not public; an analyst-typical fleet-action load using ${used} of the ${cells} cells. The rest hold Tomahawk land-attack missiles and ballistic-missile interceptors, which the game does not model`;
const MST_NOTE = 'Maritime Strike Tomahawk (Block Va) fits any strike-length Mk 41 cell that takes a Tomahawk';
const AVIATION = (buoys, torps) => [
  { id: 'SONOBUOY', n: buoys, launcher: 'aviation stores', why: 'sonobuoy stock for the embarked helicopters; the quantity carried is not published' },
  ...(torps ? [{ id: 'MK54', n: torps, launcher: 'aviation magazine', why: 'air-launched torpedoes for the embarked helicopters; the quantity carried is not published' }] : []),
];
const NOT_MODELLED = ['US_SAM_SM3', 'US_LACM_TLAM', 'US_GUN_MK38', 'US_DECOY_NIXIE', 'US_ECM_SLQ32', 'US_LASER_HELIOS', 'US_ASM_HELLFIRE', 'US_HGV_CPS', 'US_GUN_AGS', 'US_GUN_M2_50CAL', 'US_ASM_SM6'];
const CVAXES_US = { len: 'z', up: 'y', beam: 'x', upSign: 1, lenSign: 1 };
const US_WING = [{ type: 'FA18E', count: 24 }, { type: 'AEW_E2D', count: 4 }, { type: 'MH60R', count: 6 }];
const WING_WHY = 'the part of the air wing the game flies: two strike-fighter squadrons\' worth of the 44 Super Hornets the class entry lists, four of the five Hawkeyes, six Seahawks';

plat('US_CVN_FORD', 'CVN', CVM, { id: 'CVN_FORD', hvu: true, modelAxes: CVAXES_US, omit: NOT_MODELLED,
  aircraft: US_WING, flightDeck: { catapults: 4, spots: 12, cycleTime: 32, recoverTime: 46 },
  fc: 4, fcBasis: 'two Mk 29 launchers under a radar that illuminates for itself; no channel count is public, four assumed',
  role: 'The task force\'s reach. Everything else here shoots as far as it can see; she puts armed aircraft six hundred kilometres away and brings them back for another one.' });
plat('US_CVN_NIMITZ', 'CVN', CVM, { hvu: true, modelAxes: CVAXES_US, omit: NOT_MODELLED,
  aircraft: US_WING, flightDeck: { catapults: 4, spots: 12, cycleTime: 38, recoverTime: 46 },
  fc: 4, fcBasis: 'two Mk 29 launchers with their own directors; no channel count is public, four assumed' });
plat('US_CG_TICONDEROGA', 'CG', 'player_ship', { ...AEGIS(4), omit: NOT_MODELLED,
  vls: { US_SAM_SM2: 60, US_SAM_SM6: 16, US_SAM_ESSM: 32, US_ASM_MST: 16, US_ASW_VLA: 6, why: MK41(106, 122) }, vlsAlso: { US_ASM_MST: MST_NOTE },
  aircraft: [{ type: 'MH60R', count: 2 }], extraWeapons: AVIATION(60) });
plat('US_DDG_BURKE_IIA', 'DDG', 'player_ship', { id: 'DDG_FLIGHT_IIA', ...AEGIS(3), omit: [...NOT_MODELLED, 'US_SAM_RAM'],
  vls: { US_SAM_SM2: 32, US_SAM_SM6: 16, US_SAM_ESSM: 32, US_ASM_MST: 16, US_ASW_VLA: 8, why: MK41(80, 96) }, vlsAlso: { US_ASM_MST: MST_NOTE },
  aircraft: [{ type: 'MH60R', count: 2 }], extraWeapons: AVIATION(60),
  role: 'Guided missile destroyer: the fleet\'s air defence spine and its longest reach.' });
plat('US_DDG_BURKE_I', 'DDG', 'player_ship', { ...AEGIS(3), omit: [...NOT_MODELLED, 'US_SAM_RAM', 'US_ASM_NSM'],
  vls: { US_SAM_SM2: 34, US_SAM_SM6: 12, US_SAM_ESSM: 24, US_ASM_MST: 12, US_ASW_VLA: 8, why: MK41(72, 90) }, vlsAlso: { US_ASM_MST: MST_NOTE } });
plat('US_DDG_BURKE_III', 'DDG', 'player_ship', { omit: NOT_MODELLED,
  fc: 12, fcBasis: 'three SPG-62 illuminators as in the earlier flights (the class entry gives no figure), four engagements each',
  vls: { US_SAM_SM6: 24, US_SAM_SM2: 24, US_SAM_ESSM: 32, US_ASM_MST: 16, US_ASW_VLA: 8, why: MK41(80, 96) },
  counts: { US_GUN_MK45: [1, 'one 5-inch gun, as in every Burke (the class entry gives no mount count)'], US_CIWS_PHALANX: [1, 'one Phalanx aft, as in Flight IIA (the class entry gives no mount count)'] },
  aircraft: [{ type: 'MH60R', count: 2 }], extraWeapons: AVIATION(60) });
plat('US_DDG_ZUMWALT', 'DDG', 'player_ship', { omit: NOT_MODELLED,
  fc: 8, fcBasis: 'the SPY-3 illuminates for itself; no channel count is public, eight assumed',
  vls: { US_SAM_ESSM: 64, US_SAM_SM2: 24, US_ASM_MST: 24, US_ASW_VLA: 8, why: MK41(72, 80).replace('ballistic-missile interceptors', 'the hypersonic strike missiles in their own tubes') }, vlsAlso: { US_ASM_MST: 'Maritime Strike Tomahawk fits the Mk 57 cells that take a Tomahawk' },
  aircraft: [{ type: 'MH60R', count: 1 }], extraWeapons: AVIATION(40, 6) });
plat('US_FFG_CONSTELLATION', 'FFG', ESC, { id: 'FFG_CONSTELLATION', omit: NOT_MODELLED,
  fc: 4, fcBasis: 'no illuminator count is public for the class; four engagements assumed',
  vls: { US_SAM_ESSM: 32, US_SAM_SM2: 16, US_SAM_SM6: 8, why: 'load-out mix is not public; all 32 cells used' },
  counts: { US_GUN_MK110: [1, 'one 57 mm gun forward (the class entry gives no mount count)'] },
  aircraft: [{ type: 'MH60R', count: 1 }], extraWeapons: AVIATION(60, 6),
  role: 'Multi-mission escort built around a variable-depth sonar. The programme was cut back and no ship is yet in service; she is here as the escort the Navy intended to have.' });
plat('US_LCS_FREEDOM', 'LCS', ESC, { omit: NOT_MODELLED, fc: 2, fcBasis: 'RAM homes by itself after launch, so no channel count exists; two targets at once is this game\'s limit for a ship with no fire-control radar for missiles',
  counts: { US_GUN_MK110: [1, 'one 57 mm gun forward (the class entry gives no mount count)'] },
  aircraft: [{ type: 'MH60R', count: 1 }], extraWeapons: AVIATION(25, 4) });
plat('US_LCS_INDEPENDENCE', 'LCS', ESC, { omit: NOT_MODELLED, fc: 2, fcBasis: 'RAM homes by itself after launch, so no channel count exists; two targets at once is this game\'s limit for a ship with no fire-control radar for missiles',
  counts: { US_GUN_MK110: [1, 'one 57 mm gun forward (the class entry gives no mount count)'] } });
plat('US_LHA_AMERICA', 'LHA', AMPH, { hvu: true, omit: NOT_MODELLED,
  fc: 2, fcBasis: 'two Mk 29 launchers; no channel count is public, two assumed' });
plat('US_LHD_WASP', 'LHD', AMPH, { hvu: true, omit: NOT_MODELLED,
  fc: 2, fcBasis: 'two Mk 29 launchers; no channel count is public, two assumed' });
plat('US_LPD_SANANTONIO', 'LPD', AMPH, { id: 'LPD', hvu: true, omit: NOT_MODELLED, fc: 2, fcBasis: 'RAM homes by itself after launch, so no channel count exists; two targets at once is this game\'s limit for a ship with no fire-control radar for missiles',
  role: 'HIGH VALUE UNIT. Carries the landing force. She cannot defend herself beyond her own decks and she cannot outrun anything.' });
plat('US_LSD_WHIDBEY', 'LSD', AMPH, { hvu: true, omit: NOT_MODELLED, fc: 2, fcBasis: 'RAM homes by itself after launch, so no channel count exists; two targets at once is this game\'s limit for a ship with no fire-control radar for missiles' });
plat('US_TAKE_LEWISCLARK', 'T-AKE', AUX, { id: 'AOE', hvu: true, softHvu: true, auxiliary: true, omit: NOT_MODELLED,
  role: 'Fleet replenishment. Without her the task force has what is in its magazines and then it is a very expensive parade.' });
plat('US_TAO_LEWIS', 'T-AO', AUX, { hvu: true, softHvu: true, auxiliary: true, omit: NOT_MODELLED });
plat('US_TAOE_SUPPLY', 'T-AOE', AUX, { hvu: true, softHvu: true, auxiliary: true, omit: NOT_MODELLED });

plat('US_SSN_VIRGINIA', 'SSN', SUBM, { id: 'SSN_VIRGINIA', omit: NOT_MODELLED,
  vls: { US_ASM_MST: 6, why: 'load-out of the twelve vertical tubes is not public; half Maritime Strike Tomahawk here, half land-attack' },
  role: 'The one unit the enemy cannot find. Slow, silent, and lethal, but she is only in your kill web when she comes shallow.' });
plat('US_SSN_VIRGINIA_V', 'SSGN', SUBM, { omit: NOT_MODELLED,
  vls: { US_ASM_MST: 16, why: 'load-out of the forty vertical tubes is not public; sixteen Maritime Strike Tomahawk here, the rest land-attack' } });
plat('US_SSN_LA', 'SSN', SUBM, { omit: [...NOT_MODELLED, 'US_ASM_HARPOON'],
  vls: { US_ASM_MST: 6, why: 'load-out of the twelve vertical tubes is not public; half Maritime Strike Tomahawk here, half land-attack' } });
plat('US_SSN_SEAWOLF', 'SSN', SUBM, { omit: [...NOT_MODELLED, 'US_ASM_HARPOON'] });

plat('US_FTR_FA18E', 'VFA', 'aircraft_fa18', { id: 'FA18E', noLoad: 'armed from the air plan when it launches',
  sensors: { US_RADAR_APG79: { extra: { isar: true } } },
  role: 'Strike fighter. What it is carrying decides what it is: the airframe is the same one whether it is holding a CAP station or putting two anti-ship missiles into a cruiser.' });
plat('US_AEW_E2D', 'AEW', 'aircraft_e2d', { id: 'AEW_E2D', relay: true,
  sensors: { US_RADAR_APY9: { extra: { airPriority: true, isar: true } } },
  role: 'Airborne early warning. Lifts the air picture off the sea surface: the only way to see a sea-skimmer before it is ninety seconds out.' });
plat('US_MPA_P8A', 'MPA', 'aircraft_p8', { id: 'MPA_P8', loadout: 'ASUW_LRASM',
  extraWeapons: [
    { id: 'MK54', n: 5, launcher: 'weapons bay', why: 'the entry\'s anti-submarine load (five in the bay), carried together with the wing-pylon load: the bay and the pylons are separate stations' },
    { id: 'SONOBUOY', n: 120, launcher: 'rotary launchers', why: 'sonobuoy load; the entry gives no count' },
  ],
  role: 'Maritime patrol. Puts a radar horizon hundreds of miles wide over the ocean: the difference between a task force that can see and one that cannot.' });
plat('US_HELO_MH60R', 'HELO', 'aircraft_mh60', { id: 'MH60R', helo: true, loadout: 'ASW',
  extraWeapons: [{ id: 'SONOBUOY', n: 25, launcher: 'sonobuoy launcher', why: 'the 25-tube launcher' }],
  role: 'Embarked ASW and surface-search helicopter. Short legs, but she can put a dipping sonar exactly where the towed array heard something.' });

/*
 * What the game calls each class. The database's display names are written for
 * a reference book ("Project 1164 Atlant (Slava-class) missile cruiser"); the
 * plot, the briefing and the signals need something a watch officer would say.
 * Form: the name people know it by first, the formal designation in brackets.
 * The part before the bracket is what briefings and signals use.
 */
const DISPLAY = {
  RU_CV_KUZNETSOV: 'Admiral Kuznetsov aircraft carrier (Project 11435)',
  RU_CGN_KIROV: 'Kirov-class battlecruiser (Project 1144.2 Orlan)',
  RU_CGN_KIROV_MOD: 'Admiral Nakhimov battlecruiser (Project 11442M, modernised Kirov)',
  RU_CG_SLAVA: 'Slava-class cruiser (Project 1164 Atlant)',
  RU_DDG_SOVREMENNY: 'Sovremenny-class destroyer (Project 956 Sarych)',
  RU_DDG_UDALOY: 'Udaloy-class destroyer (Project 1155 Fregat)',
  RU_DDG_UDALOY_MOD: 'Modernised Udaloy-class frigate (Project 1155M)',
  RU_FFG_GORSHKOV: 'Admiral Gorshkov-class frigate (Project 22350)',
  RU_FFG_GRIGOROVICH: 'Admiral Grigorovich-class frigate (Project 11356R)',
  RU_FFG_NEUSTRASHIMY: 'Neustrashimy-class frigate (Project 11540)',
  RU_FFG_KRIVAK: 'Krivak-class frigate (Project 1135 Burevestnik)',
  RU_FSG_STEREGUSHCHIY: 'Steregushchiy-class corvette (Project 20380)',
  RU_FSG_GREMYASHCHIY: 'Gremyashchiy-class corvette (Project 20385)',
  RU_FSG_BUYANM: 'Buyan-M missile corvette (Project 21631)',
  RU_FSG_KARAKURT: 'Karakurt-class missile corvette (Project 22800)',
  RU_FSG_NANUCHKA: 'Nanuchka III-class missile corvette (Project 1234.1)',
  RU_PCG_TARANTUL: 'Tarantul III-class missile boat (Project 12411)',
  RU_FF_GRISHA: 'Grisha V-class ASW corvette (Project 1124M)',
  RU_LST_ROPUCHA: 'Ropucha-class landing ship (Project 775)',
  RU_LST_GREN: 'Ivan Gren-class landing ship (Project 11711)',
  RU_AOR_KALININGRADNEFT: 'Akademik Pashin-class fleet oiler (Project 23130)',
  RU_SSGN_YASENM: 'Yasen-M-class submarine (Project 885M)',
  RU_SSGN_YASEN: 'Yasen-class submarine (Project 885, Severodvinsk)',
  RU_SSGN_OSCAR: 'Oscar II-class submarine (Project 949A Antey)',
  RU_SSN_AKULA: 'Akula-class submarine (Project 971 Shchuka-B)',
  RU_SSN_SIERRA: 'Sierra II-class submarine (Project 945A Kondor)',
  RU_SSN_VICTOR3: 'Victor III-class submarine (Project 671RTMK)',
  RU_SSBN_BOREI: 'Borei-class ballistic missile submarine (Project 955/955A)',
  RU_SSBN_DELTA4: 'Delta IV-class ballistic missile submarine (Project 667BDRM)',
  RU_SSK_KILO: 'Kilo-class submarine (Project 877 Paltus)',
  RU_SSK_KILO636: 'Improved Kilo-class submarine (Project 636.3 Varshavyanka)',
  RU_SSK_LADA: 'Lada-class submarine (Project 677)',
  RU_MPA_TU142: 'Tu-142 Bear-F maritime patrol aircraft',
  RU_MPA_IL38N: 'Il-38N May maritime patrol aircraft',
  RU_BMR_TU22M3: 'Tu-22M3 Backfire-C bomber',
  RU_BMR_TU95MS: 'Tu-95MS Bear-H bomber',
  RU_BMR_TU160: 'Tu-160 Blackjack bomber',
  RU_STK_SU34: 'Su-34 Fullback strike aircraft',
  RU_STK_SU24M: 'Su-24M Fencer strike aircraft',
  RU_FTR_SU30SM: 'Su-30SM Flanker-H fighter',
  RU_FTR_SU35S: 'Su-35S Flanker-E fighter',
  RU_FTR_SU33: 'Su-33 Flanker-D carrier fighter',
  RU_FTR_MIG29K: 'MiG-29K Fulcrum-D carrier fighter',
  RU_FTR_MIG31: 'MiG-31BM Foxhound interceptor',
  RU_AEW_A50U: 'A-50U Mainstay early warning aircraft',
  RU_HELO_KA27: 'Ka-27 Helix helicopter',
  RU_HELO_KA31: 'Ka-31 Helix-B early warning helicopter',
  CN_CV_LIAONING: 'Liaoning aircraft carrier (Type 001)',
  CN_CV_SHANDONG: 'Shandong aircraft carrier (Type 002)',
  CN_CV_FUJIAN: 'Fujian aircraft carrier (Type 003)',
  CN_CG_055: 'Type 055 Renhai-class cruiser',
  CN_DDG_052D: 'Type 052D Luyang III-class destroyer',
  CN_DDG_052DL: 'Type 052DL Luyang III-class destroyer (stretched flight deck)',
  CN_DDG_052C: 'Type 052C Luyang II-class destroyer',
  CN_DDG_051C: 'Type 051C Luzhou-class destroyer',
  CN_DDG_052B: 'Type 052B Luyang I-class destroyer',
  CN_DDG_SOVREMENNY: 'Sovremenny-class destroyer (Project 956E/EM, modernised)',
  CN_FFG_054A: 'Type 054A Jiangkai II-class frigate',
  CN_FFG_054B: 'Type 054B Jiangkai III-class frigate',
  CN_FSG_056A: 'Type 056A Jiangdao-class corvette',
  CN_PCG_022: 'Type 022 Houbei-class missile boat',
  CN_LHD_075: 'Type 075 Yushen-class assault ship',
  CN_LPD_071: 'Type 071 Yuzhao-class transport dock',
  CN_AOE_901: 'Type 901 Fuyu-class support ship',
  CN_AOR_903A: 'Type 903A Fuchi-class replenishment ship',
  CN_SSN_093: 'Type 093 Shang-class submarine',
  CN_SSN_093A: 'Type 093A Shang II-class submarine',
  CN_SSGN_093B: 'Type 093B Shang III-class submarine',
  CN_SSN_091: 'Type 091 Han-class submarine',
  CN_SSBN_094: 'Type 094 Jin-class ballistic missile submarine',
  CN_SSK_039: 'Type 039 Song-class submarine',
  CN_SSP_039A: 'Type 039A Yuan-class submarine',
  CN_SSP_039C: 'Type 039C Yuan-class submarine (angled sail)',
  CN_SSK_KILO: 'Kilo-class submarine (Project 636M, PLAN)',
  CVN_FORD: 'Gerald R. Ford-class carrier',
  US_CVN_NIMITZ: 'Nimitz-class carrier',
  US_CG_TICONDEROGA: 'Ticonderoga-class cruiser',
  DDG_FLIGHT_IIA: 'Arleigh Burke-class destroyer (Flight IIA)',
  US_DDG_BURKE_I: 'Arleigh Burke-class destroyer (Flight I/II)',
  US_DDG_BURKE_III: 'Arleigh Burke-class destroyer (Flight III)',
  US_DDG_ZUMWALT: 'Zumwalt-class destroyer',
  FFG_CONSTELLATION: 'Constellation-class frigate (building)',
  US_LCS_FREEDOM: 'Freedom-class littoral combat ship',
  US_LCS_INDEPENDENCE: 'Independence-class littoral combat ship',
  US_LHA_AMERICA: 'America-class assault ship',
  US_LHD_WASP: 'Wasp-class assault ship',
  LPD: 'San Antonio-class amphibious transport dock',
  US_LSD_WHIDBEY: 'Whidbey Island-class dock landing ship',
  AOE: 'Lewis and Clark-class dry cargo ship',
  US_TAO_LEWIS: 'John Lewis-class fleet oiler',
  US_TAOE_SUPPLY: 'Supply-class fast combat support ship',
  SSN_VIRGINIA: 'Virginia-class attack submarine',
  US_SSN_VIRGINIA_V: 'Virginia-class submarine (Block V)',
  US_SSN_LA: 'Los Angeles-class attack submarine',
  US_SSN_SEAWOLF: 'Seawolf-class attack submarine',
  FA18E: 'F/A-18E Super Hornet',
  AEW_E2D: 'E-2D Advanced Hawkeye',
  MPA_P8: 'P-8A Poseidon',
  MH60R: 'MH-60R Seahawk',
};
for (const [id, name] of Object.entries(DISPLAY)) if (P[id]) P[id].display = name;

export const PLATFORMS = P;
