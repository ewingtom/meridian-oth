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
asm(CN, 'CN_ASBM_YJ21', { vls: true });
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
export const SENSORS = {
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
};

// ─────────────────────────────────────────────────────────────── platforms ──
const P = {};
const plat = (ref, type, model, o = {}) => { P[o.id || ref] = { ref, type, model, nation: ref.slice(0, 2), side: ref.startsWith('US_') ? 'BLUE' : 'RED', ...o }; };

// Until each class has its own 3D model, it borrows the nearest one.
const BIG = 'enemy_destroyer', ESC = 'escort_hull', SUBM = 'enemy_submarine', CVM = 'carrier_cvn', AMPH = 'lpd', AUX = 'take';
const LAND_ATTACK = 'the remaining cells hold land-attack missiles, which the game does not model';
const UKSK = (extra) => ({ why: `load-out mix is not public; an anti-ship load for a fleet action. ${extra || LAND_ATTACK}` });
const TUBES = (n, cap) => [n, `torpedo-room mix is not published: ${n} of the ${cap} weapons carried`];

// Russia — surface
plat('RU_CV_KUZNETSOV', 'CV', CVM, {
  hvu: true, modelAxes: { len: 'z', up: 'y', beam: 'x', upSign: 1, lenSign: 1 },
  fc: 8, fcBasis: 'four Kinzhal directors, each credited with two simultaneous targets here; the class entry gives no figure',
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
plat('RU_FTR_SU30SM', 'FIGHTER', 'aircraft_fa18', { strike: true, loadout: 'ASUW' });
plat('RU_FTR_SU35S', 'FIGHTER', 'aircraft_fa18', { strike: true, loadout: 'ASUW_KH35' });
plat('RU_FTR_SU33', 'FIGHTER', 'aircraft_fa18', { loadout: 'CAP' });
plat('RU_FTR_MIG29K', 'FIGHTER', 'aircraft_fa18', { strike: true, loadout: 'ASUW_KH35' });
plat('RU_FTR_MIG31', 'FIGHTER', 'aircraft_fa18', { loadout: 'INTERCEPT_BM' });
plat('RU_AEW_A50U', 'AEW', 'aircraft_e2d', { relay: true });
plat('RU_HELO_KA27', 'HELO', 'aircraft_mh60', { helo: true });
plat('RU_HELO_KA31', 'HELO', 'aircraft_mh60', { helo: true, relay: true });

// China — surface
const CVAXES = { len: 'z', up: 'y', beam: 'x', upSign: 1, lenSign: 1 };
plat('CN_CV_LIAONING', 'CV', CVM, { hvu: true, modelAxes: CVAXES });
plat('CN_CV_SHANDONG', 'CV', CVM, { hvu: true, modelAxes: CVAXES });
plat('CN_CV_FUJIAN', 'CV', CVM, { hvu: true, modelAxes: CVAXES });
const AESA_FC = (n, set) => ({ fc: n, fcBasis: `the class entry gives no channel count. ${set} is a four-face active array; ${n} simultaneous engagements is the figure the game credits to a ship of this generation, the same footing as an Aegis destroyer` });
plat('CN_CG_055', 'CG', BIG, {
  vls: { CN_SAM_HHQ9B: 64, CN_ASM_YJ18: 24, CN_ASBM_YJ21: 8, CN_ASW_YU8: 8, why: 'load-out mix is not public; an analyst-typical fleet-action load using 104 of the 112 cells. The other 8 hold land-attack missiles, which the game does not model' },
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
plat('CN_FTR_J16', 'FIGHTER', 'aircraft_fa18', { strike: true });
plat('CN_FTR_J15', 'FIGHTER', 'aircraft_fa18', { strike: true });
plat('CN_FTR_J15T', 'FIGHTER', 'aircraft_fa18', { strike: true });
plat('CN_FTR_J35', 'FIGHTER', 'aircraft_fa18');
plat('CN_FTR_J20', 'FIGHTER', 'aircraft_fa18');
plat('CN_FTR_J11BH', 'FIGHTER', 'aircraft_fa18');
plat('CN_FTR_J10', 'FIGHTER', 'aircraft_fa18');
plat('CN_AEW_KJ500', 'AEW', 'aircraft_e2d', { relay: true });
plat('CN_AEW_KJ600', 'AEW', 'aircraft_e2d', { relay: true });
plat('CN_AEW_KJ200', 'AEW', 'aircraft_e2d', { relay: true });
plat('CN_HELO_Z9C', 'HELO', 'aircraft_mh60', { helo: true });
plat('CN_HELO_Z20F', 'HELO', 'aircraft_mh60', { helo: true });
plat('CN_HELO_Z18F', 'HELO', 'aircraft_mh60', { helo: true });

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
};
for (const [id, name] of Object.entries(DISPLAY)) if (P[id]) P[id].display = name;

export const PLATFORMS = P;
