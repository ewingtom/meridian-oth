#!/usr/bin/env node
/**
 * Build the game's unit and weapon definitions from the sourced naval database.
 *
 *   node scripts/navaldb-build.mjs           write the generated modules
 *   node scripts/navaldb-build.mjs --check   exit 1 if the generated modules are stale
 *
 * Reads   data/navaldb/<cc>/*.json            the sourced facts
 *         data/navaldb/game/mapping.mjs       which entries are in the game, and the game-design choices
 * Writes  src/sim/navaldb.gen.js              PLATFORMS / WEAPONS in the sim's own format
 *         src/sim/navaldb.ref.json            every sourced figure, for the in-game reference pages
 *         data/navaldb/game/DERIVATION.md     where every generated number came from
 *
 * THE RULE THIS FILE EXISTS TO ENFORCE: a real-world figure in the game comes
 * from a datum in the database, by a conversion written down here. A number
 * that is NOT a real-world figure — hit points, kill probability, radar
 * cross-section in square metres, acoustic index, sonar reach — is a game
 * abstraction, is computed by a formula stated here from sourced inputs, and is
 * labelled as an abstraction in the derivation report. Nothing is typed in by
 * hand without a recorded reason.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { REPO, DB_ROOT, loadDb, val, get, isDatum, fmtDatum } from './navaldb-lib.mjs';

/**
 * Hulls built for a particular class by tools/models/shipgen.py. A spec names
 * the class it models (and any sister classes that share the hull); it counts
 * only once its .glb has actually been generated into the game's assets.
 */
const OWN_MODELS = new Map();
{
  const specDir = path.join(REPO, 'tools/models/specs');
  for (const f of fs.existsSync(specDir) ? fs.readdirSync(specDir).filter(f => f.endsWith('.json')) : []) {
    const spec = JSON.parse(fs.readFileSync(path.join(specDir, f), 'utf8'));
    const model = f.replace(/\.json$/, '');
    if (!fs.existsSync(path.join(REPO, 'public/assets/models', `${model}.glb`))) continue;
    const length = spec.kind === 'submarine' ? spec.sub.L : spec.hull.L;
    // Weather-deck height amidships: the renderer starts rust weeps at the deck edge.
    const dk = spec.hull?.deck;
    let deck = 0;
    if (dk) { for (let i = 1; i < dk.length; i++) if (dk[i][0] >= 0.5) { const [t0, z0] = dk[i - 1], [t1, z1] = dk[i]; deck = +(z0 + (z1 - z0) * (0.5 - t0) / Math.max(1e-6, t1 - t0)).toFixed(1); break; } }
    for (const id of [spec.name, ...(spec.also || [])]) OWN_MODELS.set(id, { model, length, deck });
  }
}

const CHECK = process.argv.includes('--check');
const OUT_GEN = path.join(REPO, 'src', 'sim', 'navaldb.gen.js');
const OUT_REF = path.join(REPO, 'src', 'sim', 'navaldb.ref.json');
const OUT_REPORT = path.join(DB_ROOT, 'game', 'DERIVATION.md');

const db = loadDb();
const mapping = await import(pathToFileURL(path.join(DB_ROOT, 'game', 'mapping.mjs')).href);

const KN = 0.514444;                 // m/s per knot
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const round = (x, n = 0) => { const k = 10 ** n; return Math.round(x * k) / k; };
const sig = (x, n = 3) => (x === 0 ? 0 : Number(x.toPrecision(n)));

const warnings = [];
const warn = (m) => { warnings.push(m); };

// ── derivation report ──────────────────────────────────────────────────────
const report = [];
class Rep {
  constructor(id, ref, title) { this.id = id; this.ref = ref; this.title = title; this.rows = []; }
  /** A value converted from a sourced datum. */
  src(field, value, datumPath, d, how = '') {
    const conf = isDatum(d) ? `${d.confidence}${d.estimate ? ', estimate' : ''}` : 'stated';
    this.rows.push([field, value, `**sourced** — \`${datumPath}\` = ${fmtDatum(d)} [${conf}]${how ? '; ' + how : ''}`]);
    return value;
  }
  /** A game abstraction computed from sourced inputs. */
  abs(field, value, how) { this.rows.push([field, value, `game abstraction — ${how}`]); return value; }
  /** A design choice recorded in mapping.mjs. */
  set(field, value, why) { this.rows.push([field, value, `**design choice** — ${why || 'no reason recorded'}`]); return value; }
  /** A sourced figure was missing and a stand-in was used. */
  gap(field, value, how) {
    this.rows.push([field, value, `**GAP** — no sourced figure; ${how}`]);
    warn(`${this.id}.${field}: no sourced figure (${how})`);
    return value;
  }
}

// ── speed of sound, so Mach means the right thing at altitude ───────────────
const soundSpeed = (altM) => (altM > 9000 ? 297 : altM > 3000 ? 318 : 340);

// ── weapons ────────────────────────────────────────────────────────────────
const PROFILE_DEFAULTS = {
  sea_skimming: { cruise: 15, terminal: 5 },
  lo_lo: { cruise: 15, terminal: 5 },
  subsonic_cruise_supersonic_sprint: { cruise: 20, terminal: 5 },
  hi_lo: { cruise: 12000, terminal: 15 },
  high_dive: { cruise: 20000, terminal: 400 },
  ballistic: { cruise: 30000, terminal: 400 },
  boost_glide: { cruise: 30000, terminal: 400 },
};

/** Generation of the guidance electronics, from the year it entered service. */
function generation(e) {
  const y = val(e.ioc_year);
  if (y == null) return { y: null, tier: 1 };
  return { y, tier: y >= 2012 ? 3 : y >= 1995 ? 2 : y >= 1980 ? 1 : 0 };
}

function deriveWeapon(id, m) {
  const e = m.ref ? db.weapons.get(m.ref) : null;
  if (m.ref && !e) { warn(`weapon ${id}: database entry ${m.ref} not found — skipped`); return null; }
  const rep = new Rep(id, m.ref, e?.display_name || m.name || id);
  const set = m.set || {};
  const why = m.why || {};
  const w = { id, name: m.name || e?.display_name || id, category: m.cat, side: m.side, nation: m.nation };
  if (m.ref) w.ref = m.ref;
  if (e?.nato_name && !/^no\b/i.test(e.nato_name)) w.nato = String(e.nato_name).split(/[(;]/)[0].trim();
  const gen = e ? generation(e) : { y: null, tier: 2 };

  const pick = (field, datum, which) => {
    if (!isDatum(datum) || datum.value == null) return null;
    if (which === 'max' && typeof datum.max === 'number') return datum.max;
    if (which === 'min' && typeof datum.min === 'number') return datum.min;
    return typeof datum.value === 'number' ? datum.value : null;
  };
  const use = m.use || {};

  // Range — every category has one.
  if (e) {
    const rk = pick('range_km', e.range_km, use.range_km);
    if (rk != null) w.range = rep.src('range', Math.round(rk * 1000), 'range_km', e.range_km,
      use.range_km ? `the ${use.range_km} of the published range is used (${why.range || 'see mapping'})` : 'km to m');
  }
  if (w.range == null && set.range != null) w.range = rep.gap('range', set.range, why.range || 'stand-in from mapping');

  const cat = m.cat;
  if (cat === 'ASM') {
    const fp = e?.flight_profile || {};
    const def = PROFILE_DEFAULTS[fp.type] || PROFILE_DEFAULTS.sea_skimming;
    const ca = val(fp.cruise_alt_m);
    w.cruiseAlt = ca != null ? rep.src('cruiseAlt', Math.round(ca), 'flight_profile.cruise_alt_m', fp.cruise_alt_m)
      : rep.abs('cruiseAlt', def.cruise, `no published cruise altitude; typical for a "${fp.type || 'sea_skimming'}" profile`);
    const ta = val(fp.terminal_alt_m);
    w.terminalAlt = ta != null ? rep.src('terminalAlt', Math.round(ta), 'flight_profile.terminal_alt_m', fp.terminal_alt_m)
      : rep.abs('terminalAlt', def.terminal, `no published terminal altitude; typical for a "${fp.type || 'sea_skimming'}" profile`);
    const mc = val(e?.speed_cruise_mach) ?? val(e?.speed_mach);
    const a = soundSpeed(w.cruiseAlt);
    if (mc != null) w.speed = rep.src('speed', Math.round(mc * a), e?.speed_cruise_mach ? 'speed_cruise_mach' : 'speed_mach',
      e?.speed_cruise_mach || e?.speed_mach, `Mach x ${a} m/s (speed of sound at cruise altitude)`);
    else w.speed = rep.gap('speed', set.speed ?? 250, 'stand-in');
    const mt = val(e?.speed_terminal_mach);
    w.terminalSpeed = mt != null
      ? rep.src('terminalSpeed', Math.round(mt * soundSpeed(w.terminalAlt)), 'speed_terminal_mach', e.speed_terminal_mach, 'Mach x speed of sound at terminal altitude')
      : rep.abs('terminalSpeed', w.speed, 'no separate terminal speed published; same as cruise');
    const sk = val(e?.guidance?.seeker_range_km);
    const dia = val(e?.diameter_m) ?? 0.5;
    w.seekerRange = sk != null ? rep.src('seekerRange', Math.round(sk * 1000), 'guidance.seeker_range_km', e.guidance.seeker_range_km)
      : rep.abs('seekerRange', dia >= 0.6 ? 60000 : dia >= 0.45 ? 40000 : 25000,
        `no published seeker range; scaled by missile diameter (${dia} m) as a proxy for antenna aperture`);
    w.seekerWidth = rep.abs('seekerWidth', Math.round(w.seekerRange * 0.4), 'search fan half-width = 0.4 x seeker range');
    const lo = !!m.lowObservable;
    w.rcs = rep.abs('rcs', sig(2.0 * dia * dia * (lo ? 0.2 : 1), 2),
      `2.0 x diameter^2 (${dia} m)${lo ? ' x 0.2 for low-observable shaping' : ''} — relative frontal radar size, not a measured RCS`);
    w.stealth = rep.abs('stealth', round(clamp(Math.sqrt(w.rcs / 0.4), 0.25, 1.6), 2), 'detectability multiplier = sqrt(rcs / 0.4), clamped 0.25-1.6');
    w.pkTerminal = rep.abs('pkTerminal', [0.58, 0.64, 0.72, 0.8][gen.tier] + (m.passive ? 0.02 : 0),
      `terminal hit probability by guidance generation (in service ${gen.y ?? 'unknown'})`);
    const wk = val(e?.warhead_kg);
    if (wk != null) w.warhead = rep.src('warhead', Math.round(wk), 'warhead_kg', e.warhead_kg);
    else w.warhead = rep.gap('warhead', set.warhead ?? 200, 'stand-in');
    w.datalink = e?.guidance?.datalink === true;
    w.discriminates = gen.tier >= 2 || !!m.passive;
    w.cyclesToFire = rep.abs('cyclesToFire', (w.warhead >= 300 || w.range >= 350000) ? 3 : 2, 'launcher cycle load: 3 for heavy rounds, 2 for light');
    if (m.passive) w.passive = true;
  } else if (cat === 'SAM') {
    const ms = val(e?.speed_mach);
    if (ms != null) w.speed = rep.src('speed', Math.round(ms * 320), 'speed_mach', e.speed_mach, 'Mach x 320 m/s (mean over the flyout)');
    else w.speed = rep.abs('speed', set.speed ?? 900, 'no published speed; typical for the class');
    w.seekerRange = rep.abs('seekerRange', w.range >= 100000 ? 30000 : w.range >= 30000 ? 20000 : Math.min(w.range ?? 9000, 12000), 'terminal homing basket by range class');
    w.rcs = rep.abs('rcs', w.range >= 100000 ? 0.12 : 0.05, 'relative radar size by range class');
    const g = m.guidance;   // ARH | SARH | TVM | CMD | IR | RF_IR
    const pkBase = [0.52, 0.6, 0.68, 0.76][gen.tier];
    w.pkSingle = rep.abs('pkSingle', round(pkBase + (g === 'ARH' || g === 'IR' || g === 'RF_IR' ? 0.03 : 0), 2),
      `single-shot kill probability by generation (in service ${gen.y ?? 'unknown'}) and guidance (${g})`);
    const mn = val(e?.min_altitude_m), mx = val(e?.max_altitude_m);
    if (mn != null) w.minAlt = rep.src('minAlt', Math.round(mn), 'min_altitude_m', e.min_altitude_m);
    if (mx != null) w.maxAlt = rep.src('maxAlt', Math.round(mx), 'max_altitude_m', e.max_altitude_m);
    else w.maxAlt = rep.abs('maxAlt', w.range >= 100000 ? 25000 : w.range >= 30000 ? 15000 : 6000, 'no published ceiling; typical for the range class');
    // The mapping says how it homes because the air-defence model turns on it;
    // check that against what the database entry says, so the two cannot drift.
    const term = `${e?.guidance?.terminal || ''} ${e?.guidance?.midcourse || ''} ${e?.guidance?.note || ''}`;
    const says = { ARH: /active/i, SARH: /semi/i, TVM: /tvm|track.via|semi/i, CMD: /command|clos/i, IR: /infra|\bir\b|iir|imaging|heat/i, RF_IR: /infra|\bir\b|passive/i }[g];
    if (e && says && term.trim() && !says.test(term) ) warn(`weapon ${id}: mapping says ${g} guidance but the database entry says "${String(e.guidance?.terminal).slice(0, 80)}"`);
    if (g === 'SARH' || g === 'TVM' || g === 'CMD') w.needsIllum = true;
    if (g === 'ARH' || g === 'IR' || g === 'RF_IR') w.fireAndForget = true;
    w.guidance = g;
    w.cyclesToFire = rep.abs('cyclesToFire', w.range >= 30000 ? 1 : 0.5, 'engagement cycle load by range class');
    if (e?.quad_packed === true || m.quadPacked) w.quadPacked = true;
  } else if (cat === 'CIWS') {
    const rpm = val(e?.rate_of_fire_rpm);
    if (rpm != null) w.rate = rep.src('rate', round(rpm / 60, 1), 'rate_of_fire_rpm', e.rate_of_fire_rpm, 'rounds per minute / 60');
    else w.rate = rep.abs('rate', 70, 'no published rate; typical rotary cannon');
    w.pkSingle = rep.abs('pkSingle', m.gunMissile ? 0.55 : (rpm != null && rpm >= 9000 ? 0.56 : 0.5), 'close-in kill probability per engagement window');
    w.cyclesToFire = 0.2;
    // The published "effective range" of a rotary cannon is against aircraft.
    // Against a sea-skimming missile no gun is credited with stopping one much
    // beyond two kilometres, so the engagement window is capped there for every
    // navy alike; a mount that also carries missiles reaches further.
    const cap = m.gunMissile ? 5000 : 2000;
    if (w.range == null || w.range > cap) w.range = rep.abs('range', cap, `anti-missile engagement window capped at ${cap / 1000} km (published effective range ${w.range != null ? w.range / 1000 + ' km' : 'not given'} is against aircraft)`);
  } else if (cat === 'GUN') {
    const rpm = val(e?.rate_of_fire_rpm);
    if (rpm != null) w.rate = rep.src('rate', round(rpm / 60, 2), 'rate_of_fire_rpm', e.rate_of_fire_rpm, 'rounds per minute / 60');
    else w.rate = rep.abs('rate', 0.4, 'no published rate');
    const mv = val(e?.muzzle_velocity_ms);
    w.shellSpeed = mv != null ? rep.src('shellSpeed', Math.round(mv), 'muzzle_velocity_ms', e.muzzle_velocity_ms) : rep.abs('shellSpeed', 850, 'typical');
    w.pkSingle = rep.abs('pkSingle', 0.2, 'per-salvo hit probability against a surface target');
  } else if (cat === 'TORPEDO') {
    const sk = val(e?.speed_kn);
    const fm = val(e?.speed_mach);
    if (m.rocketThrown) w.speed = fm != null
      ? rep.src('speed', Math.round(fm * 330), 'speed_mach', e.speed_mach, 'Mach x 330 m/s: the rocket flight out to the datum')
      : rep.abs('speed', 300, 'rocket flight out to the datum; no flight speed published');
    else if (sk != null) w.speed = rep.src('speed', round(sk * KN, 1), 'speed_kn', e.speed_kn, 'knots to m/s');
    else if (set.speed != null) w.speed = rep.set('speed', set.speed, why.speed);
    else w.speed = rep.gap('speed', 22, 'stand-in');
    const wk = val(e?.warhead_kg);
    if (wk != null) w.warhead = rep.src('warhead', Math.round(wk), 'warhead_kg', e.warhead_kg);
    else w.warhead = rep.abs('warhead', m.light ? 45 : 250, 'no published warhead; typical for the size');
    w.seekerRange = rep.abs('seekerRange', m.light ? 2200 : m.wakeHoming ? 5000 : 4000, 'homing acquisition range by torpedo class');
    w.pkTerminal = rep.abs('pkTerminal', round((m.light ? 0.5 : 0.72) + gen.tier * 0.05, 2), `terminal hit probability by size and generation (in service ${gen.y ?? 'unknown'})`);
    for (const k of ['wakeHoming', 'wireGuided', 'airDropped', 'rocketThrown', 'shipTube']) if (m[k]) w[k] = true;
    w.cyclesToFire = m.light ? 1 : 2;
  } else if (cat === 'DECOY') {
    w.seduceChance = rep.abs('seduceChance', set.seduceChance ?? 0.36, 'soft-kill seduction chance per attempt');
    w.cyclesToFire = 0.2;
    if (w.range == null) w.range = rep.abs('range', 4000, 'effective soft-kill radius');
  }

  if (m.vls) w.vls = true;
  // Its size, for drawing it. Every anti-ship round used to be one airframe at one of two scales,
  // so a 12-metre Bazalt and a 4.6-metre Harpoon looked like the same missile.
  if (cat === 'ASM' || cat === 'SAM') {
    const L = val(e?.length_m), D = val(e?.diameter_m);
    if (L != null) w.length = rep.src('length', round(L, 2), 'length_m', e.length_m);
    if (D != null) w.diameter = rep.src('diameter', round(D, 3), 'diameter_m', e.diameter_m);
  }
  // Explicit design choices override whatever was derived, and say why.
  for (const [k, v] of Object.entries(set)) {
    if (k === 'range' && w.range === v) continue;
    if (w[k] !== v) { w[k] = v; rep.set(k, v, why[k]); }
  }
  w.blurb = m.blurb || firstSentences(e?.notes || e?.variants_note || '', 2);
  for (const k of ['range', 'speed']) {
    if (cat !== 'DECOY' && cat !== 'CIWS' && cat !== 'GUN' && w[k] == null) warn(`weapon ${id}: no ${k}`);
  }
  if (!Number.isFinite(w.range)) warn(`weapon ${id}: range is not a number`);
  report.push(rep);
  return w;
}

function firstSentences(text, n) {
  const parts = String(text).replace(/\s+/g, ' ').trim().match(/[^.!?]+[.!?]+(\s|$)/g) || [];
  return parts.slice(0, n).join('').trim();
}

// ── sensors ────────────────────────────────────────────────────────────────
const DOM = { S: 'SURFACE', U: 'SUBSURFACE', A: 'AIR', M: 'MISSILE' };
const SONAR_BASE = {
  SONAR_HULL: { mode: 'DUAL', passive: 20000, active: 30000, emit: 1.3 },
  SONAR_BOW_SPHERE: { mode: 'DUAL', passive: 52000, active: 28000, emit: 1.3 },
  SONAR_FLANK: { mode: 'PASSIVE', passive: 40000 },
  SONAR_TOWED: { mode: 'PASSIVE', passive: 60000, towed: true },
  SONAR_VDS: { mode: 'DUAL', passive: 42000, active: 40000, emit: 1.6, towed: true },
  SONAR_DIPPING: { mode: 'DUAL', passive: 12000, active: 16000, emit: 1.0, dipping: true },
};
const TIER_K = { 0: 0.6, 1: 0.8, 2: 1.0, 3: 1.25, 4: 1.55 };

function deriveSensor(platId, s, rep, idx) {
  // A line with no database entry behind it (lookouts, a generic ESM mast).
  if (!s.ref) {
    if (s.esm != null) {
      rep.set(`sensor[${idx}] ${s.name}`, `ESM sensitivity ${s.esm}`, s.why || 'generic fit; no database entry');
      return { mode: 'PASSIVE', type: 'ESM', emits: false, scan: 1, id: s.id || `ESM${idx}`, name: s.name, height: s.height ?? 0, sensitivity: s.esm, domains: (s.domains || 'SAM').split('').map(c => DOM[c]), ...(s.extra || {}) };
    }
    if (s.eo != null) {
      rep.set(`sensor[${idx}] ${s.name}`, `visual ${s.eo} m`, s.why || 'lookouts / optical directors; no database entry');
      return { mode: 'PASSIVE', type: 'VISUAL', emits: false, scan: 2, id: s.id || `EO${idx}`, name: s.name, height: s.height ?? 0, refRange: s.eo, domains: (s.domains || 'SAM').split('').map(c => DOM[c]), ...(s.extra || {}) };
    }
    if (s.raw) { rep.set(`sensor[${idx}] ${s.raw.name}`, 'as written', s.why); return s.raw; }
    warn(`${platId}: sensor line ${idx} has neither ref nor esm/eo`);
    return null;
  }
  const e = db.sensors.get(s.ref);
  if (!e) { warn(`${platId}: sensor ${s.ref} not in database — line dropped`); return null; }
  const c = e.category || '';
  const name = s.name || e.display_name;
  const tag = `sensor[${idx}] ${name}`;
  const base = { id: s.id || s.ref.replace(/^[A-Z]{2}_[A-Z]+_/, ''), name, ref: s.ref };
  // What the intercept operator calls the emitter: a name, not the database's notes on it. Remarks
  // in brackets and alternatives after a semicolon are dropped, and an entry whose designation is
  // itself a remark ("not published") is called by its display name.
  const plain = (x) => {
    const str = String(x || '');
    let out = '', depth = 0;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (depth) { if (ch === '(') depth++; else if (ch === ')') depth--; continue; }
      // A bracket after a space opens a remark. One joined to the word before it is part of the
      // designation, as in AN/SPY-6(V)1.
      if (ch === '(' && (i === 0 || /\s/.test(str[i - 1]))) { depth = 1; continue; }
      out += ch;
    }
    return out.split(/;|:| - | AND (?=AN\/)/i)[0].replace(/\s+/g, ' ').trim();
  };
  const des = /^(designation )?not (officially )?(public|published)/i.test(plain(e.designation)) ? '' : plain(e.designation);
  const fp = (plain(e.nato_name) ? `${des ? des.split(/\s/)[0] + ' ' : ''}${plain(e.nato_name)}` : (des || plain(name) || name)).toUpperCase();

  if (c.startsWith('RADAR')) {
    const instr = val(e.instrumented_range_km);
    const air = (e.range_vs_targets || []).map(r => ({ t: String(r.target || ''), km: val(r.range_km) })).filter(r => r.km != null);
    const fighter = air.find(r => /fighter|aircraft|air target|m2|m²/i.test(r.t)) || null;
    let refRange, how;
    if (s.refRange != null) { refRange = s.refRange; how = `design choice: ${s.why || 'see mapping'}`; }
    else if (instr != null) { refRange = Math.round(Math.min(instr, 450) * 1000); how = `instrumented_range_km = ${fmtDatum(e.instrumented_range_km)} [${e.instrumented_range_km.confidence}]`; }
    else if (fighter) { refRange = Math.round(Math.min(fighter.km * 1.15, 450) * 1000); how = `1.15 x published range vs "${fighter.t}" (${fighter.km} km); no instrumented range published`; }
    else { refRange = defaultRadarRange(c); how = `GAP: no published range; typical for ${c}`; warn(`${platId}: ${s.ref} has no published range — using class default`); }
    const out = { mode: 'ACTIVE', type: 'RADAR', emits: true, scan: 4, ...base, height: s.height ?? 0, refRange };
    const isSurf = c === 'RADAR_SURFACE_SEARCH' || c === 'RADAR_OTH_TARGETING';
    const isFc = c === 'RADAR_FIRE_CONTROL';
    if (!isSurf) {
      const refAir = s.refAir != null ? s.refAir : fighter ? Math.round(Math.min(fighter.km, 480) * 1000) : Math.round(refRange * 0.88);
      out.refAir = refAir;
      how += `; refAir ${fighter && s.refAir == null ? `= published range vs "${fighter.t}"` : s.refAir != null ? 'design choice' : '= 0.88 x refRange'}`;
    }
    out.emitPower = s.emitPower ?? round(clamp(Math.pow(refRange / 300000, 0.7), 0.08, 1.4), 2);
    out.domains = (s.domains || (isSurf ? 'SM' : isFc ? 'AM' : 'SAM')).split('').map(ch => DOM[ch]);
    if (isFc) out.fireControl = true;
    if (s.nav) out.navRadar = true;
    out.fingerprint = s.fingerprint || fp;
    Object.assign(out, s.extra || {});
    rep.rows.push([tag, `refRange ${out.refRange}${out.refAir ? `, refAir ${out.refAir}` : ''}, emitPower ${out.emitPower}`,
      `${how.startsWith('GAP') ? '**GAP** — ' : '**sourced** — '}${how}; emitPower = (refRange / 300 km)^0.7 (game abstraction)`]);
    return out;
  }
  if (c.startsWith('SONAR')) {
    const b = SONAR_BASE[c] || SONAR_BASE.SONAR_HULL;
    const tier = s.tier ?? 2;
    const lo = Math.floor(tier), hi = Math.ceil(tier);
    const k = round(TIER_K[lo] + (TIER_K[hi] - TIER_K[lo]) * (tier - lo), 3);
    const out = { type: 'SONAR', scan: 6, ...base, mode: s.mode || b.mode, domains: (s.domains || 'U').split('').map(ch => DOM[ch]) };
    if (b.passive && out.mode !== 'ACTIVE') out.passiveRange = Math.round(b.passive * k / 1000) * 1000;
    if (b.active && out.mode !== 'PASSIVE') { out.activeRange = Math.round(b.active * k / 1000) * 1000; out.emitPower = b.emit; }
    if (b.towed) out.towed = true;
    if (b.dipping) out.dipping = true;
    Object.assign(out, s.extra || {});
    rep.abs(tag, `passive ${out.passiveRange ?? '—'}, active ${out.activeRange ?? '—'}`,
      `sonar performance is not public. Reach is the class baseline for ${c} x ${k} (tier ${tier}: ${s.why || 'contemporary'}). Tiers rank sets against each other; they are not measured ranges.`);
    return out;
  }
  if (c === 'ESM' || c === 'ECM') {
    const out = { mode: 'PASSIVE', type: 'ESM', emits: false, scan: 1, ...base, height: s.height ?? 0, sensitivity: s.sensitivity ?? 1.0, domains: (s.domains || 'SAM').split('').map(ch => DOM[ch]), ...(s.extra || {}) };
    rep.abs(tag, `sensitivity ${out.sensitivity}`, `relative ESM sensitivity (${s.why || 'contemporary set = 1.0'})`);
    return out;
  }
  if (c === 'EO_IR') {
    const out = { mode: 'PASSIVE', type: 'VISUAL', emits: false, scan: 2, ...base, height: s.height ?? 0, refRange: s.refRange ?? 24000, domains: (s.domains || 'SAM').split('').map(ch => DOM[ch]), ...(s.extra || {}) };
    rep.abs(tag, `visual ${out.refRange} m`, 'electro-optical reach in clear weather, horizon-limited in play');
    return out;
  }
  if (c === 'MAD') {
    return { type: 'MAD', id: base.id, name, ref: s.ref, mode: 'PASSIVE', emits: false, scan: 1, refRange: s.refRange ?? 1200, domains: ['SUBSURFACE'] };
  }
  warn(`${platId}: sensor ${s.ref} has category ${c}, which the game does not model — line dropped`);
  return null;
}

function defaultRadarRange(c) {
  return { RADAR_AIR_SEARCH: 250000, RADAR_MULTIFUNCTION: 250000, RADAR_SURFACE_SEARCH: 60000, RADAR_FIRE_CONTROL: 90000,
    RADAR_OTH_TARGETING: 200000, RADAR_AIRBORNE: 150000, RADAR_AEW: 350000 }[c] || 120000;
}

// ── platforms ──────────────────────────────────────────────────────────────
const RCS_FACTOR = { very_large: 3.8, large: 2.3, medium: 1.4, reduced: 0.7, low: 0.35, very_low: 0.12 };
const ACOUSTIC_SURFACE = { very_noisy: 2.4, noisy: 1.9, average: 1.4, quiet: 0.95, very_quiet: 0.8 };
const ACOUSTIC_SUB = { very_noisy: 1.2, noisy: 0.8, average: 0.45, quiet: 0.24, very_quiet: 0.12 };
const AIR_TABLE = {
  FIGHTER: { rcs: 3, hp: 10, accel: 14, turn: 0.22 },
  STRIKE: { rcs: 6, hp: 12, accel: 18, turn: 0.16 },
  BOMBER: { rcs: 100, hp: 26, accel: 50, turn: 0.04 },
  MPA: { rcs: 60, hp: 24, accel: 45, turn: 0.045 },
  AEW: { rcs: 45, hp: 18, accel: 45, turn: 0.06 },
  EW: { rcs: 5, hp: 10, accel: 16, turn: 0.2 },
  HELO: { rcs: 12, hp: 8, accel: 20, turn: 0.28 },
  UAV: { rcs: 4, hp: 6, accel: 30, turn: 0.08 },
  TANKER: { rcs: 80, hp: 22, accel: 50, turn: 0.04 },
};
const AIR_RCS_K = { very_large: 1.6, large: 1, medium: 1, reduced: 0.35, low: 0.03, very_low: 0.004 };

function derivePlatform(id, m, weaponsOut) {
  const e = m.ref ? db.platforms.get(m.ref) : null;
  if (m.ref && !e) { warn(`platform ${id}: database entry ${m.ref} not found — skipped`); return null; }
  const rep = new Rep(id, m.ref, e?.display_name || id);
  const set = m.set || {}, why = m.why || {};
  const kind = e?.kind || m.kind;
  const air = kind === 'aircraft', sub = kind === 'submarine';
  const p = { id, type: m.type, domain: air ? 'AIR' : sub ? 'SUBSURFACE' : 'SURFACE', nation: m.nation, side: m.side };
  if (m.ref) p.ref = m.ref;
  p.display = m.display || e.display_name;
  if (e.nato_name && !/^no\b/i.test(e.nato_name)) p.nato = String(e.nato_name).split(/[(;,/]/)[0].trim();
  // The database's role paragraph is written for a reference book; the game
  // shows its opening, and the whole of it on the recognition page.
  const r1 = firstSentences(e.role || '', 1), r2 = firstSentences(e.role || '', 2);
  p.role = m.role || (r2.length <= 300 ? r2 : r1);
  if (m.short) p.short = m.short;

  const D = e.dimensions || {}, P = e.performance || {};
  const need = (field, pathStr, conv = (x) => x, how = '') => {
    const d = get(e, pathStr);
    const v = val(d);
    if (v != null) return rep.src(field, conv(v), pathStr, d, how);
    if (set[field] != null) return rep.gap(field, set[field], why[field] || 'stand-in from mapping');
    return null;
  };

  p.length = need('length', 'dimensions.length_m', (x) => round(x, 1));
  // A helicopter has no wingspan; its rotor disc is what it occupies.
  const spanPath = air && val(D.wingspan_m) == null && val(D.rotor_diameter_m) != null ? 'dimensions.rotor_diameter_m' : 'dimensions.wingspan_m';
  p.beam = need('beam', air ? spanPath : 'dimensions.beam_m', (x) => round(x, 1));
  if (!air) {
    p.draft = need('draft', 'dimensions.draft_m', (x) => round(x, 1)) ?? 0;
    p.displacement = need('displacement', sub && val(D.displacement_submerged_t) != null ? 'dimensions.displacement_submerged_t' : 'dimensions.displacement_full_t', Math.round);
  } else { p.draft = 0; p.mastHeight = 0; }
  p.crew = need('crew', 'crew', Math.round) ?? 0;

  if (air) {
    const T = AIR_TABLE[m.airClass || m.type] || AIR_TABLE.FIGHTER;
    p.air = true;
    if (m.helo) p.helo = true;
    p.maxSpeed = need('maxSpeed', 'performance.max_speed_kmh', (x) => Math.round(x / 3.6), 'km/h to m/s');
    const cr = val(P.cruise_speed_kmh);
    p.cruiseSpeed = cr != null ? rep.src('cruiseSpeed', Math.round(cr / 3.6), 'performance.cruise_speed_kmh', P.cruise_speed_kmh, 'km/h to m/s')
      : rep.abs('cruiseSpeed', Math.round((p.maxSpeed || 250) * 0.6), 'no published cruise speed; 0.6 x maximum');
    const ceil = val(P.ceiling_m);
    p.maxAlt = ceil != null ? rep.src('maxAlt', Math.round(ceil), 'performance.ceiling_m', P.ceiling_m) : rep.abs('maxAlt', 12000, 'no published ceiling');
    p.cruiseAlt = rep.set('cruiseAlt', set.cruiseAlt ?? Math.round(p.maxAlt * 0.7 / 500) * 500, why.cruiseAlt || 'patrol altitude, about 70% of service ceiling');
    const end = val(P.endurance_h), rad = val(P.combat_radius_km);
    if (end != null) p.endurance = rep.src('endurance', Math.round(end * 3600), 'performance.endurance_h', P.endurance_h, 'hours to seconds');
    else if (rad != null) p.endurance = rep.src('endurance', Math.round((2 * rad * 1000 / p.cruiseSpeed) * 1.25), 'performance.combat_radius_km', P.combat_radius_km, 'time to fly out and back at cruise speed, plus 25% on station');
    else p.endurance = rep.gap('endurance', set.endurance ?? 3 * 3600, 'stand-in');
    const k = AIR_RCS_K[e.signature?.rcs_class] ?? 1;
    p.rcs = rep.abs('rcs', sig(T.rcs * k, 2), `relative radar size: ${m.airClass || m.type} baseline ${T.rcs} m² x ${k} for rcs_class "${e.signature?.rcs_class || 'unstated'}"`);
    p.acoustic = 0;
    p.hp = rep.abs('hp', T.hp, `damage capacity by aircraft class (${m.airClass || m.type})`);
    p.accelTime = T.accel; p.turnRate = T.turn;
  } else {
    const kn = sub ? (val(P.submerged_speed_kn) != null ? 'performance.submerged_speed_kn' : 'performance.max_speed_kn') : 'performance.max_speed_kn';
    p.maxSpeed = need('maxSpeed', kn, (x) => round(x * KN, 1), 'knots to m/s');
    const disp = p.displacement || 5000, L = p.length || 120, B = p.beam || 15;
    if (!sub) {
      const mh = val(D.mast_height_m);
      p.mastHeight = mh != null ? rep.src('mastHeight', Math.round(mh), 'dimensions.mast_height_m', D.mast_height_m)
        : rep.abs('mastHeight', Math.round(L * 0.22), 'no published mast height; 0.22 x length, the ratio typical of modern combatants');
      const rc = e.signature?.rcs_class;
      const f = RCS_FACTOR[rc];
      if (!f) warn(`${id}: signature.rcs_class "${rc}" not recognised — using medium`);
      p.rcs = rep.abs('rcs', sig(L * B * (f || 1.4), 2), `relative radar size = length x beam x ${f || 1.4} (rcs_class "${rc || 'unstated'}": ${firstSentences(e.signature?.rcs_basis || '', 1) || 'no basis recorded'})`);
      const ac = e.signature?.acoustic_class;
      p.acoustic = rep.abs('acoustic', ACOUSTIC_SURFACE[ac] ?? 1.4, `radiated-noise index for acoustic_class "${ac || 'unstated'}"`);
    } else {
      p.mastHeight = 0;
      p.sub = true;
      p.rcs = rep.abs('rcs', 90, 'a surfaced or mast-up submarine is a small radar target');
      const ac = e.signature?.acoustic_class;
      if (ACOUSTIC_SUB[ac] == null) warn(`${id}: signature.acoustic_class "${ac}" not recognised — using average`);
      p.acoustic = rep.abs('acoustic', ACOUSTIC_SUB[ac] ?? 0.45, `radiated-noise index for acoustic_class "${ac || 'unstated'}": ${firstSentences(e.signature?.acoustic_basis || '', 1) || 'no basis recorded'}`);
      const td = val(P.test_depth_m);
      p.maxDepth = td != null ? rep.src('maxDepth', Math.round(td), 'performance.test_depth_m', P.test_depth_m) : rep.abs('maxDepth', 300, 'no published test depth');
      p.periscopeDepth = 18;
    }
    const aux = !!m.auxiliary;
    p.hp = rep.abs('hp', Math.round(0.42 * Math.pow(disp, 0.6) * (sub ? 0.6 : aux ? 0.75 : 1)),
      `damage capacity = 0.42 x displacement^0.6${sub ? ' x 0.6 (pressure hull: one hit is usually fatal)' : aux ? ' x 0.75 (built to merchant standards)' : ''}`);
    p.accelTime = rep.abs('accelTime', Math.round(22 * Math.pow(disp, 0.155) * (aux ? 1.5 : sub ? 1.35 : 1)), 'seconds to work up to speed = 22 x displacement^0.155, slower for auxiliaries and submarines');
    p.turnRate = rep.abs('turnRate', round(clamp(8.6 / L, 0.022, 0.08) * (sub ? 0.65 : 1), 3), 'rad/s = 8.6 / length, clamped');
  }
  if (m.model) p.model = m.model;
  if (m.modelAxes) p.modelAxes = m.modelAxes;
  // A class with its own generated hull (tools/models/specs) uses it in place of
  // the stand-in the mapping names.
  const own = OWN_MODELS.get(id);
  if (own) { p.model = own.model; p.modelAxes = { len: 'z', up: 'y', beam: 'x', upSign: 1, lenSign: 1, waterline: true, length: own.length, ...(own.deck ? { deck: own.deck } : {}) }; }
  if (m.hvu) p.hvu = true;
  if (m.softHvu) p.softHvu = true;
  if (m.relay) p.relay = true;
  if (m.strike) p.strike = true;

  // ── sensors ──────────────────────────────────────────────────────────────
  // The fit comes from the database entry: every set it lists that the game has
  // a model for goes aboard. mapping.SENSORS says, once per set, anything the
  // database cannot (which sonar generation it is, that a director serves the
  // guns and not the missiles); the platform's own `sensors` block overrides
  // per class; `m.sensorLines` replaces the automatic fit entirely.
  p.sensors = [];
  const sensorOpts = mapping.SENSORS || {};
  const lines = [];
  if (m.sensorLines) lines.push(...m.sensorLines);
  else {
    const mast = p.mastHeight || 0;
    const frac = { RADAR_AIR_SEARCH: 0.95, RADAR_AEW: 0, RADAR_MULTIFUNCTION: 0.82, RADAR_SURFACE_SEARCH: 0.72,
      RADAR_OTH_TARGETING: 0.7, RADAR_FIRE_CONTROL: 0.76, RADAR_AIRBORNE: 0, ESM: 0.88, ECM: 0.88, EO_IR: 0.7 };
    let haveEsm = false, haveEo = false;
    const standIns = [];
    const seen = new Set();
    for (const ln of e.sensors || []) {
      const sid = ln.sensor_id;
      if (!sid || seen.has(sid)) continue;
      seen.add(sid);
      const o = { ...(sensorOpts[sid] || {}), ...((m.sensors || {})[sid] || {}) };
      const se = db.sensors.get(sid);
      if (o.skip) { rep.set(`not fitted: ${se?.display_name || sid}`, '—', o.skip === true ? 'not modelled' : o.skip); continue; }
      // A set the database cannot describe is fitted only where the mapping states a stand-in for it.
      if (!se && o.standIn) { standIns.push({ ...o.standIn }); continue; }
      if (!se) { rep.gap(`not fitted: ${sid}`, '—', 'the class entry lists this set but the database has no entry for it yet'); continue; }
      const c = se.category || '';
      if (/^(DATALINK|SATELLITE|OTH_SKYWAVE|SONOBUOY|SOSUS)/.test(c)) continue;
      if (c === 'MAD' && !air) continue;
      if (sub && c.startsWith('RADAR')) { rep.set(`not fitted: ${se.display_name}`, '—', 'a submarine that radiates has stopped being a submarine; the mast radar is not modelled'); continue; }
      if ((c === 'ESM' || c === 'ECM')) { if (haveEsm) continue; haveEsm = true; }
      const line = { ref: sid, ...o };
      const h = val(ln.height_m);
      if (line.height == null) {
        if (sub) line.height = c.startsWith('SONAR') ? 0 : 6;
        else if (air) line.height = 0;
        else if (h != null) line.height = Math.round(h);
        else if (frac[c] != null) line.height = Math.round(mast * frac[c]);
      }
      const extra = { ...(line.extra || {}) };
      if (sub && !c.startsWith('SONAR')) extra.needsShallow = true;
      if (sub && c.startsWith('SONAR') && !line.domains) line.domains = 'US';
      if (air && c.startsWith('RADAR') && (m.type === 'MPA' || m.strike || m.type === 'BOMBER' || m.type === 'HELO') && extra.isar == null) extra.isar = true;
      if (air && c === 'EO_IR') { extra.identifies = true; line.domains = line.domains || 'S'; }
      if (c === 'EO_IR') haveEo = true;
      line.extra = extra;
      lines.push(line);
    }
    if (!haveEsm) lines.push(sub
      ? { esm: 0.95, name: 'ESM mast', height: 6, domains: 'SA', extra: { needsShallow: true }, why: 'every submarine carries an intercept mast; the class entry does not name the set' }
      : air ? { esm: m.type === 'MPA' || m.type === 'AEW' ? 1.2 : 0.9, name: 'Radar warning / ESM', height: 0, why: 'generic warning receiver; the class entry does not name the set' }
        : { esm: 0.9, name: 'ESM intercept', height: Math.round(mast * 0.88), why: 'every warship carries an intercept set; the class entry does not name it' });
    if (!air && !haveEo) lines.push(sub
      ? { eo: 14000, name: 'Periscope', height: 6, domains: 'S', extra: { needsShallow: true } }
      : { eo: Math.round(clamp(14000 + mast * 320, 16000, 26000) / 1000) * 1000, name: 'Lookouts / optical directors', height: Math.round(mast * 0.7) });
    if (!air && !sub && !lines.some(l => l.ref && (db.sensors.get(l.ref)?.category || '').startsWith('RADAR'))) {
      // Every ship that goes to sea has a navigation set, whether or not anyone has published its name.
      lines.push({ raw: { mode: 'ACTIVE', type: 'RADAR', emits: true, scan: 4, id: 'NAV', name: 'Navigation radar', height: Math.round(mast * 0.72),
        refRange: 40000, emitPower: 0.15, domains: ['SURFACE'], navRadar: true, fingerprint: 'COMMERCIAL NAV RADAR' },
        why: 'the class entry names no radar the database describes; a commercial-pattern navigation set is assumed (40 km, the legacy figure for auxiliaries)' });
    }
    // After the automatic lines, so the generic sets keep the ids they had.
    lines.push(...standIns);
    for (const x of m.addSensors || []) lines.push(x);
  }
  lines.forEach((ln, i) => { const out = deriveSensor(id, ln, rep, i); if (out) p.sensors.push(out); });
  // Search radars first, biggest first, so the plot and the recognition page lead with the main set.
  const rank = (x) => (x.type === 'RADAR' ? (x.fireControl ? 2 : x.navRadar ? 3 : 1) : x.type === 'ESM' ? 4 : x.type === 'SONAR' ? 5 : 6);
  p.sensors.sort((a, b) => rank(a) - rank(b) || (b.refRange || 0) - (a.refRange || 0));
  const ids = new Set();
  for (const x of p.sensors) { let k = x.id, n = 2; while (ids.has(k)) k = `${x.id}_${n++}`; x.id = k; ids.add(k); }

  // ── weapons ──────────────────────────────────────────────────────────────
  // Also from the database entry: every weapon it lists that the game models
  // goes aboard with the number the entry gives. What the entry cannot give —
  // how a shared VLS is loaded, or a count nobody publishes — is stated in the
  // mapping with its reason. Every count is checked against the entry.
  p.weapons = [];
  const arm = new Map();
  for (const a of e.armament || []) if (a.weapon_id && !arm.has(a.weapon_id)) arm.set(a.weapon_id, a);
  const compat = new Set(e.vls?.compatible || []);
  const cells = val(e.vls?.cells);
  const omit = new Set(m.omit || []);
  const loadVls = m.vls || {};
  const counts = m.counts || {};
  let cellUse = 0;
  const gidOf = (dbId) => refToGame.get(dbId) || dbId;
  // A launcher is SHARED when the rounds the entry credits to the weapons that
  // fit it add up to more than its cells: those figures are alternatives, and
  // the load-out is a choice. When they fit, each weapon has its own cells.
  const creditSum = [...compat].reduce((t, wid) => t + (val(arm.get(wid)?.rounds) || 0), 0);
  const sharedVls = cells != null && cells > 0 && (creditSum > cells * 1.01 || [...compat].some(wid => arm.has(wid) && val(arm.get(wid).rounds) == null && [...compat].length > 1));
  const put = (gid, n, launcher) => { if (n > 0) p.weapons.push({ id: gid, count: n, launcher: launcher || '' }); };
  const short = (t) => String(t || '').split(/[;,(]/)[0].trim().slice(0, 48);
  const done = new Set();

  if (air) {
    // An aircraft carries one of its published load-outs.
    // Named in the mapping, or else the first anti-ship load the entry lists, or its first load of any kind.
    const los = e.loadouts || [];
    const isAsm = (l) => (l.weapons || []).some(x => weaponsOut[gidOf(x.weapon_id)]?.category === 'ASM');
    const lo = m.noLoad ? null : (los.find(l => l.id === m.loadout) || (m.loadout ? undefined : (los.find(isAsm) || los[0] || null)));
    if (m.noLoad) rep.set('weapons', 'none aboard', typeof m.noLoad === 'string' ? m.noLoad : 'armed when launched');
    if (m.loadout && !lo) warn(`${id}: load-out "${m.loadout}" is not in the database entry (has: ${(e.loadouts || []).map(l => l.id).join(', ') || 'none'})`);
    for (const wl of lo?.weapons || []) {
      const gid = gidOf(wl.weapon_id);
      if (omit.has(wl.weapon_id) || !weaponsOut[gid]) { if (!weaponsOut[gid]) rep.set(`not carried: ${gid}`, '—', 'in the load-out but not a weapon the game models'); continue; }
      const n = typeof wl.count === 'number' ? wl.count : val(wl.count);
      rep.rows.push([`weapon ${weaponsOut[gid].name}`, `x${n}`, `**sourced** — load-out "${lo.name}" (${lo.basis || 'basis not stated'})`]);
      put(gid, n, 'pylon'); done.add(gid);
    }
  } else {
    for (const [dbId, a] of arm) {
      const gid = gidOf(dbId);
      const wdef = weaponsOut[gid];
      if (!wdef || omit.has(dbId) || done.has(gid)) continue;
      if (loadVls[dbId] != null || counts[dbId] != null) continue;    // handled below
      const perMount = wdef.category === 'CIWS' || wdef.category === 'GUN';
      let n = val(perMount ? a.mounts : a.rounds);
      let basis = `**sourced** — \`armament[${dbId}].${perMount ? 'mounts' : 'rounds'}\` = ${n}${isDatum(a.rounds) && !perMount ? ` [${a.rounds.confidence}]` : ''}`;
      if (n == null && perMount) {
        const mm = /^\s*(\d+)\s*[x×]/i.exec(a.launcher || '');
        if (mm) { n = Number(mm[1]); basis = `**sourced** — mount count read from the entry's launcher text ("${short(a.launcher)}")`; }
      }
      if (compat.has(dbId) && sharedVls && !perMount) {
        // Shares a universal launcher: the entry's figure is a maximum, not a load.
        rep.set(`not carried: ${wdef.name}`, '—', 'shares the vertical launcher and the mapping gives it no cells in this load-out');
        continue;
      }
      if (n == null || n <= 0) {
        if (wdef.category === 'DECOY') { n = Math.round(clamp((p.displacement || 3000) / 700, 4, 16)); basis = 'game abstraction — decoy salvoes carried scale with displacement (the entry gives no count): displacement / 700, 4 to 16'; }
        else { rep.gap(`not carried: ${wdef.name}`, '—', 'the entry lists it without a count and the mapping does not supply one'); continue; }
      } else if (wdef.category === 'DECOY') {
        const salvo = Math.round(clamp(n / 25, 4, 16));
        basis = `game abstraction — ${n} rounds carried (sourced), fired in salvoes of about 25: ${salvo} salvoes`;
        n = salvo;
      }
      rep.rows.push([`weapon ${wdef.name}`, `x${n}`, basis]);
      put(gid, n, short(a.launcher)); done.add(gid);
    }
    for (const [dbId, spec] of Object.entries(counts)) {
      const gid = gidOf(dbId);
      const wdef = weaponsOut[gid];
      if (!wdef) { warn(`${id}: counts names ${dbId}, which is not in the generated weapon set`); continue; }
      const [n, whyN] = Array.isArray(spec) ? spec : [spec, null];
      const a = arm.get(dbId);
      if (!a && !compat.has(dbId)) warn(`${id}: mapping arms ${dbId}, which the database entry does not list for this class`);
      if (!whyN) warn(`${id}: ${dbId} count ${n} has no recorded reason`);
      rep.set(`weapon ${wdef.name}`, `x${n}`, whyN || 'count not in database');
      put(gid, n, short(a?.launcher)); done.add(gid);
    }
    for (const [dbId, n] of Object.entries(loadVls)) {
      if (dbId === 'why') continue;
      const gid = gidOf(dbId);
      const wdef = weaponsOut[gid];
      if (!wdef) { warn(`${id}: VLS load names ${dbId}, which is not in the generated weapon set`); continue; }
      const also = (m.vlsAlso || {})[dbId];
      if (!compat.has(dbId) && !arm.has(dbId)) {
        if (also) rep.set(`fits the launcher: ${wdef.name}`, 'yes', `${also} (the class entry does not list it)`);
        else warn(`${id}: VLS load includes ${dbId}, which the database entry does not list for this class`);
      }
      const per = (mapping.WEAPONS[gid] || {}).perCell || 1;
      cellUse += n / per;
      const max = arm.get(dbId) ? val(arm.get(dbId).rounds) : null;
      if (max != null && n > max * per) warn(`${id}: VLS load has ${n} x ${dbId} but the entry's maximum is ${max}`);
      rep.set(`weapon ${wdef.name}`, `x${n}`, `vertical-launcher load${per > 1 ? ` (${per} per cell)` : ''} — ${loadVls.why || 'the mix is not public; an analyst-typical load'}`);
      put(gid, n, short(arm.get(dbId)?.launcher || e.vls?.type)); done.add(gid);
    }
    if (cellUse > 0) {
      if (cells == null) warn(`${id}: VLS load-out given but the database has no cell count`);
      else if (cellUse > cells + 1e-6) warn(`${id}: VLS load-out uses ${cellUse} cells but the class has ${cells}`);
      else rep.rows.push(['VLS cells', `${cellUse} of ${cells} used`, `**sourced** — \`vls.cells\` = ${fmtDatum(e.vls.cells)} [${e.vls.cells.confidence}]`]);
    }
  }
  for (const x of m.extraWeapons || []) {     // hand-written blue ids (aviation stores and the like)
    if (!weaponsOut[x.id]) { warn(`${id}: extra weapon ${x.id} unknown`); continue; }
    rep.set(`weapon ${x.id}`, `x${x.n}`, x.why || 'no reason recorded');
    put(x.id, x.n, x.launcher);
  }
  // Longest-ranged first within each kind, so the engagement logic and the UI lead with the main battery.
  const catRank = { ASM: 0, SAM: 1, TORPEDO: 2, CIWS: 3, GUN: 4, DECOY: 5 };
  p.weapons.sort((a, b) => {
    const A = weaponsOut[a.id], B = weaponsOut[b.id];
    return (catRank[A.category] ?? 9) - (catRank[B.category] ?? 9) || (B.range || 0) - (A.range || 0);
  });
  if (m.aircraft) p.aircraft = m.aircraft;
  if (m.flightDeck) p.flightDeck = m.flightDeck;
  // A carrier's air wing, its deck and what her aviation magazines hold. The wing is the class
  // entry's own listing; the deck figures and the stores are game abstractions, said to be so.
  if (m.aircraft && m.wingWhy) rep.set('air wing', m.aircraft.map(a => `${a.count} x ${a.type}`).join(', '), m.wingWhy);
  if (m.flightDeck && m.deckWhy) {
    const fd = m.flightDeck;
    rep.abs('flight deck', `${fd.catapults ? `${fd.catapults} catapults` : 'ski-jump'}, ${fd.spots} spots, one launch every ${fd.cycleTime} s, one landing every ${fd.recoverTime} s`, m.deckWhy);
  }
  if (m.airStores) {
    p.airStores = {};
    for (const [wid, n] of Object.entries(m.airStores)) {
      if (!weaponsOut[wid]) { warn(`${id}: aviation store ${wid} unknown`); continue; }
      p.airStores[wid] = n;
    }
    rep.abs('aviation magazine', Object.entries(p.airStores).map(([k, v]) => `${v} x ${k}`).join(', '), m.storesWhy || 'what the air wing arms from; the quantities carried are not published');
  }
  // Deck fits: which of an airframe's published load-outs a flight deck may build. The weapons
  // and their numbers are the database's; the minutes on deck are the game's, by mission.
  if (air && m.deckLoads) {
    p.loadouts = [];
    for (const d of m.deckLoads) {
      const src = (e.loadouts || []).find(l => l.id === d.load) || null;
      if (!src && !d.bare) { warn(`${id}: deck fit "${d.load}" is not in the database entry (has: ${(e.loadouts || []).map(l => l.id).join(', ') || 'none'})`); continue; }
      const role = d.role || src.role;
      const times = mapping.DECK_TIMES[role];
      if (!times) { warn(`${id}: deck fit "${d.load}" has role ${role}, which the game has no deck times for`); continue; }
      const weapons = [];
      for (const wl of src?.weapons || []) {
        const gid = gidOf(wl.weapon_id);
        if (!weaponsOut[gid]) { rep.set(`deck fit ${d.load}: not carried ${gid}`, '—', 'in the load-out but not a weapon the game models'); continue; }
        const full = typeof wl.count === 'number' ? wl.count : val(wl.count);
        const n = d.trim?.[gid] ?? full;
        if (n !== full) rep.set(`deck fit ${d.id || role}: ${gid}`, `x${n} of ${full}`, d.trimWhy);
        weapons.push({ id: gid, count: n, launcher: 'pylon' });
      }
      p.loadouts.push({
        id: d.id || role, name: d.name || String(src?.name || role).replace(/\s*\(.*\)\s*$/, ''), role,
        prep: times.prep, cooldown: times.cooldown, weapons,
        blurb: d.blurb || src?.basis || '',
      });
      rep.rows.push([`deck fit ${d.id || role}`, weapons.map(w => `${w.count} x ${w.id}`).join(', ') || 'no weapons',
        src ? `**sourced** — load-out "${src.name}" (${src.basis || 'basis not stated'}); ${times.prep} s to arm and ${times.cooldown} s to turn round are the game's times for a ${role} sortie`
          : `**design choice** — ${d.bare}; ${times.prep} s to arm and ${times.cooldown} s to turn round are the game's times for a ${role} sortie`]);
    }
  }

  // Fire-control channels: how many air targets the ship can have missiles in
  // the air against at once. Sourced where the entry gives it.
  const FC = e.fire_control || {};
  const area = val(FC.area_sam_channels), point = val(FC.point_defence_channels);
  if (m.fc != null) {
    p.fireControlChannels = rep.set('fireControlChannels', m.fc, m.fcBasis || 'no basis recorded');
    if (!m.fcBasis) warn(`${id}: fireControlChannels has no recorded basis`);
  } else if (area != null || point != null) {
    p.fireControlChannels = (area || 0) + (point || 0);
    rep.rows.push(['fireControlChannels', p.fireControlChannels,
      `**sourced** — \`fire_control.area_sam_channels\` = ${area ?? '—'}${point != null ? ` + \`point_defence_channels\` = ${point}` : ''}${isDatum(FC.area_sam_channels) ? ` [${FC.area_sam_channels.confidence}]` : ''}`]);
  } else {
    const hasSam = p.weapons.some(x => weaponsOut[x.id].category === 'SAM');
    p.fireControlChannels = air ? (hasSam || m.noLoad ? 2 : p.weapons.length ? 1 : 0) : sub ? 4 : hasSam ? 2 : 0;
    if (hasSam && !air) rep.gap('fireControlChannels', p.fireControlChannels, 'the entry gives no channel count; 2 assumed for a ship with missiles');
    else rep.abs('fireControlChannels', p.fireControlChannels, air ? 'targets one aircraft can prosecute at once' : sub ? 'fire-control solutions a submarine can hold at once' : 'no air-defence missiles');
  }
  for (const [k, v] of Object.entries(set)) {
    if (p[k] === v) continue;
    p[k] = v; rep.set(k, v, why[k]);
  }
  for (const k of ['length', 'beam', 'maxSpeed', 'hp']) if (!Number.isFinite(p[k])) warn(`platform ${id}: ${k} is missing`);
  report.push(rep);
  return p;
}

// ── run ────────────────────────────────────────────────────────────────────
const WEAPONS = {};
for (const [id, m] of Object.entries(mapping.WEAPONS)) {
  const w = deriveWeapon(id, m);
  if (w) WEAPONS[id] = w;
}
// Weapons the hand-written blue database already defines can be carried by generated platforms.
const known = { ...Object.fromEntries(Object.entries(mapping.EXISTING_WEAPONS || {}).map(([id, category]) => [id, { id, name: id, category }])), ...WEAPONS };
const refToGame = new Map(Object.entries(mapping.WEAPONS).map(([id, m]) => [m.ref || id, id]));
const PLATFORMS = {};
for (const [id, m] of Object.entries(mapping.PLATFORMS)) {
  const p = derivePlatform(id, m, known);
  if (p) PLATFORMS[id] = p;
}

// Hull-name pools straight from the database.
const HULLS = {};
for (const [id, p] of Object.entries(PLATFORMS)) {
  const e = db.platforms.get(p.ref);
  // Ships that are in the water now: a name the watch would use, and the number
  // painted on the hull. The database records lost, retired and unbuilt hulls
  // too, and unconfirmed names; none of those go to sea in the game.
  const GONE = /sunk|lost\b|decommission|retired|scrapp|museum|out of service|inactive|stricken|rebuilt|converted to|disposed|written off|under construction|fitting out|laid down|planned|ordered|cancel/i;
  const clean = (list) => list
    .map(h => {
      const nm = h.name.replace(/\s*\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
      const pn = h.pennant == null ? '' : String(h.pennant).trim();
      return [nm.toUpperCase(), /^[A-Za-z]{0,4}[- ]?\d{1,4}$/.test(pn) ? pn : null];
    })
    .filter(([nm]) => nm && nm.length <= 34 && !/unconfirmed|unknown|unnamed|not named|tbd|\d\s*[-–]\s*\d|,/i.test(nm));
  const all = (e?.hull_names || []).filter(h => h && typeof h.name === 'string');
  const live = all
    .filter(h => !GONE.test(`${typeof h.status === 'string' ? h.status : ''} ${h.note || ''}`) || /^(in service|active|operational)/i.test(String(h.status || '')));
  // A class with no hull left in service still has a page and can still be put
  // to sea in the editor, under the names its ships carried.
  let names = clean(live);
  if (!names.length) names = clean(all);
  const inSvc = val(e?.status?.in_service);
  if (inSvc === 0) p.outOfService = true;
  const extra = mapping.PLATFORMS[id].names;
  if (extra) HULLS[id] = extra;
  else if (names.length) HULLS[id] = names;
}

// ── reference pages: every sourced figure in the database ───────────────────
const LABELS = {
  range_km: 'Range', min_range_km: 'Minimum range', speed_cruise_mach: 'Cruise speed', speed_terminal_mach: 'Terminal speed',
  speed_mach: 'Speed', warhead_kg: 'Warhead', launch_weight_kg: 'Launch weight', length_m: 'Length', diameter_m: 'Diameter',
  ioc_year: 'In service', max_altitude_m: 'Engagement ceiling', min_altitude_m: 'Minimum altitude', speed_kn: 'Speed',
  max_depth_m: 'Maximum depth', calibre_mm: 'Calibre', rate_of_fire_rpm: 'Rate of fire', muzzle_velocity_ms: 'Muzzle velocity',
  beam_m: 'Beam', draft_m: 'Draft', displacement_full_t: 'Displacement (full load)', displacement_submerged_t: 'Displacement (submerged)',
  displacement_surfaced_t: 'Displacement (surfaced)', mast_height_m: 'Mast height', max_speed_kn: 'Maximum speed',
  cruise_speed_kn: 'Cruise speed', range_nm: 'Range', submerged_speed_kn: 'Submerged speed', surfaced_speed_kn: 'Surfaced speed',
  test_depth_m: 'Test depth', endurance_days: 'Endurance', crew: 'Crew', in_service: 'In service', building_or_planned: 'Building or planned',
  wingspan_m: 'Wingspan', mtow_kg: 'Maximum take-off weight', max_speed_kmh: 'Maximum speed', cruise_speed_kmh: 'Cruise speed',
  ceiling_m: 'Service ceiling', combat_radius_km: 'Combat radius', ferry_range_km: 'Ferry range', endurance_h: 'Endurance',
  hardpoints: 'Hardpoints', cells: 'VLS cells', instrumented_range_km: 'Instrumented range', simultaneous_tracks: 'Simultaneous tracks',
  simultaneous_engagements: 'Simultaneous engagements', seeker_range_km: 'Seeker range', cruise_alt_m: 'Cruise altitude',
  terminal_alt_m: 'Terminal altitude', area_sam_channels: 'Area-defence channels', detection_range_km: 'Detection range',
  count: 'Tubes', weapons_capacity: 'Weapons carried', rounds: 'Rounds', barrels: 'Barrels', diameter_mm: 'Diameter',
};
const pretty = (k) => LABELS[k] || k.replace(/_/g, ' ').replace(/\b(m|km|kn|kg|t|mm|nm|h|kmh|ms|rpm|mach)$/, '').trim().replace(/^./, c => c.toUpperCase());

const srcIndex = new Map();
const srcList = [];
const srcIdx = (id) => {
  if (!srcIndex.has(id)) {
    const s = db.sources.get(id);
    if (!s) return -1;
    srcIndex.set(id, srcList.length);
    srcList.push({ t: s.title, p: s.publisher, u: s.url, r: s.reliability, d: s.published || null });
  }
  return srcIndex.get(id);
};

function datumRows(e) {
  const rows = [];
  const walk = (node, label, depth) => {
    if (depth > 4 || node == null) return;
    if (isDatum(node)) {
      rows.push({
        k: label, v: fmtDatum(node), c: node.confidence, e: !!node.estimate,
        n: node.note || undefined, s: (node.sources || []).map(srcIdx).filter(i => i >= 0),
      });
      return;
    }
    if (Array.isArray(node)) {
      for (const it of node) {
        if (!it || typeof it !== 'object') continue;
        const tagName = it.weapon_id || it.sensor_id || it.target || it.platform_id || it.name || it.id || '';
        const nice = db.byId.get(tagName)?.display_name || tagName;
        for (const [k, v] of Object.entries(it)) if (isDatum(v)) walk(v, `${nice ? nice + ' — ' : ''}${pretty(k).toLowerCase()}`, depth + 1);
      }
      return;
    }
    if (typeof node === 'object') {
      for (const [k, v] of Object.entries(node)) {
        if (k.startsWith('_') || k === 'sources') continue;
        if (isDatum(v)) walk(v, pretty(k), depth + 1);
        else if (v && typeof v === 'object') walk(v, label, depth + 1);
      }
    }
  };
  walk(e, '', 0);
  return rows;
}

const REF = { generated: mapping.GENERATED || null, sources: srcList, entries: {} };
const gameIdByRef = new Map();
for (const [id, w] of Object.entries(WEAPONS)) if (w.ref) gameIdByRef.set(w.ref, id);
for (const [id, p] of Object.entries(PLATFORMS)) if (p.ref) gameIdByRef.set(p.ref, id);
for (const [gid, ref] of Object.entries(mapping.EXISTING_REFS || {})) gameIdByRef.set(ref, gid);

for (const [id, e] of db.byId) {
  const bucket = e._cat.startsWith('platforms') ? 'P' : e._cat.startsWith('weapons') ? 'W' : 'S';
  const txt = (k) => (typeof e[k] === 'string' && e[k].trim() ? e[k].trim() : undefined);
  const entry = {
    b: bucket, cc: e.country || id.slice(0, 2), cat: e.category || e.type || e._cat,
    name: e.display_name, des: txt('designation') || txt('class_name'), nato: txt('nato_name'),
    kind: e.kind, type: e.type, status: typeof e.status === 'string' ? e.status : (e.status?.note || undefined),
    role: txt('role'), notes: txt('notes'), variants: txt('variants_note'),
    rows: datumRows(e),
    s: (e.sources || []).map(srcIdx).filter(i => i >= 0),
    game: gameIdByRef.get(id) || undefined,
  };
  if (e.guidance && typeof e.guidance === 'object') {
    entry.guidance = [e.guidance.midcourse, e.guidance.terminal].filter(x => typeof x === 'string').join(' → ') || undefined;
  }
  if (e.flight_profile?.type) entry.profile = e.flight_profile.type;
  const names = (arr, key) => (arr || []).map(x => typeof x === 'string' ? x : x?.[key]).filter(Boolean);
  const link = (ids) => ids.map(x => ({ id: x, n: db.byId.get(x)?.display_name || x }));
  if (e.carried_by) entry.carried = link(names(e.carried_by));
  if (e.fitted_to) entry.fitted = link(names(e.fitted_to));
  if (Array.isArray(e.armament)) entry.arm = e.armament.map(a => ({ id: a.weapon_id, n: db.byId.get(a.weapon_id)?.display_name || a.weapon_id, l: a.launcher || undefined, r: isDatum(a.rounds) ? fmtDatum(a.rounds) : undefined, note: a.note || undefined }));
  if (Array.isArray(e.sensors)) entry.sens = e.sensors.map(a => ({ id: a.sensor_id, n: db.byId.get(a.sensor_id)?.display_name || a.sensor_id, note: a.note || undefined }));
  if (e.vls) entry.vls = { type: e.vls.type, split: e.vls.split, note: e.vls.typical_loadout_note, compat: link(names(e.vls.compatible)) };
  if (Array.isArray(e.loadouts)) entry.loads = e.loadouts.map(l => ({ n: l.name, basis: l.basis, w: (l.weapons || []).map(x => `${x.count}× ${db.byId.get(x.weapon_id)?.display_name || x.weapon_id}`).join(', ') }));
  if (e.signature) entry.sig = e.signature;
  const vis = db.visual.get(id);
  if (vis) entry.vis = { sil: vis.silhouette, feat: vis.distinguishing_features, paint: vis.paint ? [vis.paint.hull, vis.paint.deck, vis.paint.pennant_style].filter(Boolean).join(' · ') : undefined };
  REF.entries[id] = entry;
}

// ── emit ───────────────────────────────────────────────────────────────────
const header = `/**
 * GENERATED by scripts/navaldb-build.mjs — do not edit by hand.
 *
 * Unit and weapon definitions for the real fleets, derived from the sourced
 * database in data/navaldb/. To change a real-world figure, change the datum in
 * the database. To change a game-design choice (which classes are playable,
 * a VLS load-out mix, a model), change data/navaldb/game/mapping.mjs. Then run
 *   node scripts/navaldb-build.mjs
 * Where every number came from is in data/navaldb/game/DERIVATION.md.
 */
`;
const genSrc = `${header}
export const GEN_WEAPONS = ${JSON.stringify(WEAPONS, null, 2)};

export const GEN_PLATFORMS = ${JSON.stringify(PLATFORMS, null, 2)};

export const GEN_HULL_NAMES = ${JSON.stringify(HULLS, null, 2)};

/** Game id -> database id for the hand-written blue entries that predate the database. */
export const EXISTING_REFS = ${JSON.stringify(mapping.EXISTING_REFS || {}, null, 2)};
`;
const refSrc = JSON.stringify(REF);

const lines = ['# Where every generated number came from', '',
  'Generated by `scripts/navaldb-build.mjs`. Three kinds of row:', '',
  '- **sourced** — converted from a datum in the database (shown with its confidence).',
  '- game abstraction — not a real-world figure; computed by the stated formula from sourced inputs.',
  '- **design choice** — set in `data/navaldb/game/mapping.mjs`, with the recorded reason.',
  '- **GAP** — the database has no figure and a stand-in was used. These are the things to research next.', ''];
for (const r of report) {
  lines.push(`## ${r.title} — \`${r.id}\`${r.ref && r.ref !== r.id ? ` (database: \`${r.ref}\`)` : ''}`, '', '| field | value | basis |', '|---|---|---|');
  for (const [f, v, b] of r.rows) lines.push(`| ${f} | ${String(v).replace(/\|/g, '/')} | ${String(b).replace(/\|/g, '/').replace(/\n/g, ' ')} |`);
  lines.push('');
}
if (warnings.length) { lines.push('## Build warnings', ''); for (const w of warnings) lines.push(`- ${w}`); lines.push(''); }
const reportSrc = lines.join('\n');

const targets = [[OUT_GEN, genSrc], [OUT_REF, refSrc], [OUT_REPORT, reportSrc]];
if (CHECK) {
  const stale = targets.filter(([f, s]) => !fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== s).map(([f]) => path.relative(REPO, f));
  if (stale.length) { console.log(`STALE: ${stale.join(', ')} — run node scripts/navaldb-build.mjs`); process.exit(1); }
  console.log('generated files are current');
} else {
  for (const [f, s] of targets) { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); }
}
for (const p of db.problems) console.log(`database: ${p}`);
for (const w of warnings) console.log(`warn  ${w}`);
console.log(`${Object.keys(WEAPONS).length} weapons, ${Object.keys(PLATFORMS).length} platforms generated; ` +
  `${Object.keys(REF.entries).length} reference entries, ${srcList.length} sources; ${warnings.length} warning(s)`);
