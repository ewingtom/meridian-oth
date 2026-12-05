#!/usr/bin/env node
/**
 * Structural check of the game's unit and weapon tables — hand-written and
 * generated together, as the sim sees them.
 *
 *   node scripts/game-data-check.mjs
 *
 * Exit code 1 on any error. This does not judge whether a number is RIGHT (the
 * database, its sources and the judge reports do that); it checks that every
 * definition is complete enough for the sim to run on, and that nothing refers
 * to something that does not exist.
 */
import { PLATFORMS } from '../src/sim/platforms.db.js';
import { WEAPONS } from '../src/sim/weapons.db.js';
import { OPFOR, availableOpfor } from '../src/sim/opfor.js';
import { LOADOUTS } from '../src/sim/airwing.db.js';

let errors = 0, warnings = 0;
const err = (m) => { errors++; console.log(`ERROR  ${m}`); };
const warn = (m) => { warnings++; console.log(`warn   ${m}`); };
const num = (x) => typeof x === 'number' && Number.isFinite(x);

const CATS = new Set(['ASM', 'SAM', 'CIWS', 'GUN', 'TORPEDO', 'DECOY', 'SONOBUOY']);
for (const [id, w] of Object.entries(WEAPONS)) {
  if (w.id !== id) err(`weapon ${id}: id field is "${w.id}"`);
  if (!w.name) err(`weapon ${id}: no name`);
  if (!CATS.has(w.category)) err(`weapon ${id}: category "${w.category}"`);
  if (!w.side) err(`weapon ${id}: no side`);
  if (!w.nation) warn(`weapon ${id}: no nation`);
  const need = {
    ASM: ['range', 'speed', 'terminalSpeed', 'seekerRange', 'seekerWidth', 'rcs', 'cruiseAlt', 'terminalAlt', 'pkTerminal', 'warhead', 'stealth', 'cyclesToFire'],
    SAM: ['range', 'speed', 'seekerRange', 'rcs', 'pkSingle', 'maxAlt', 'cyclesToFire'],
    CIWS: ['range', 'rate', 'pkSingle'],
    GUN: ['range', 'rate', 'pkSingle', 'shellSpeed'],
    TORPEDO: ['range', 'speed', 'seekerRange', 'pkTerminal', 'warhead'],
    DECOY: ['range', 'seduceChance'],
    SONOBUOY: ['passiveRange', 'activeRange', 'life'],
  }[w.category] || [];
  for (const k of need) if (!num(w[k])) err(`weapon ${id} (${w.category}): ${k} = ${w[k]}`);
  if (w.category === 'ASM') {
    if (w.range < 15000 || w.range > 4500000) warn(`weapon ${id}: range ${w.range} m is outside 15-4500 km`);
    if (w.speed < 180 || w.speed > 3600) warn(`weapon ${id}: speed ${w.speed} m/s is implausible`);
    if (w.pkTerminal <= 0 || w.pkTerminal > 0.95) err(`weapon ${id}: pkTerminal ${w.pkTerminal}`);
  }
  if (w.category === 'SAM' && (w.pkSingle <= 0 || w.pkSingle > 0.95)) err(`weapon ${id}: pkSingle ${w.pkSingle}`);
  if (w.category === 'SAM' && w.needsIllum && w.fireAndForget) err(`weapon ${id}: both needsIllum and fireAndForget`);
  if (w.category === 'TORPEDO' && !w.rocketThrown && (w.speed < 8 || w.speed > 110)) warn(`weapon ${id}: torpedo speed ${w.speed} m/s`);
}

const DOMAINS = new Set(['SURFACE', 'SUBSURFACE', 'AIR', 'MISSILE']);
for (const [id, p] of Object.entries(PLATFORMS)) {
  if (p.id !== id) err(`platform ${id}: id field is "${p.id}"`);
  for (const k of ['type', 'domain', 'display']) if (!p[k]) err(`platform ${id}: no ${k}`);
  if (!p.side) err(`platform ${id}: no side`);
  for (const k of ['length', 'beam', 'maxSpeed', 'accelTime', 'turnRate', 'hp', 'rcs']) if (!num(p[k]) || p[k] <= 0) err(`platform ${id}: ${k} = ${p[k]}`);
  if (!num(p.acoustic)) err(`platform ${id}: acoustic = ${p.acoustic}`);
  if (!p.model && !p.air) warn(`platform ${id}: no model`);
  if (p.air) {
    for (const k of ['cruiseSpeed', 'cruiseAlt', 'maxAlt', 'endurance']) if (!num(p[k]) || p[k] <= 0) err(`aircraft ${id}: ${k} = ${p[k]}`);
    if (p.cruiseSpeed > p.maxSpeed) err(`aircraft ${id}: cruise ${p.cruiseSpeed} faster than max ${p.maxSpeed}`);
    if (p.cruiseAlt > p.maxAlt) err(`aircraft ${id}: cruise altitude above ceiling`);
  } else {
    if (!num(p.draft)) err(`platform ${id}: draft = ${p.draft}`);
    if (!p.sub && !(p.mastHeight > 0)) err(`ship ${id}: mastHeight = ${p.mastHeight}`);
    if (p.maxSpeed > 26) warn(`platform ${id}: ${Math.round(p.maxSpeed * 1.944)} kt`);
  }
  if (p.sub && !(p.maxDepth > 0)) err(`submarine ${id}: maxDepth = ${p.maxDepth}`);
  if (!num(p.fireControlChannels)) err(`platform ${id}: fireControlChannels = ${p.fireControlChannels}`);

  const sids = new Set();
  for (const s of p.sensors || []) {
    const tag = `${id} sensor ${s.id || s.name}`;
    if (!s.id) err(`${tag}: no id`);
    if (sids.has(s.id)) err(`${tag}: duplicate sensor id`);
    sids.add(s.id);
    if (!s.type) err(`${tag}: no type`);
    for (const d of s.domains || []) if (!DOMAINS.has(d)) err(`${tag}: domain "${d}"`);
    if (!(s.domains || []).length) err(`${tag}: no domains`);
    if (s.type === 'RADAR') {
      if (!(s.refRange > 0)) err(`${tag}: refRange = ${s.refRange}`);
      if (!num(s.emitPower)) err(`${tag}: emitPower = ${s.emitPower}`);
      if (!num(s.height)) err(`${tag}: height = ${s.height}`);
    } else if (s.type === 'ESM') {
      if (!num(s.sensitivity)) err(`${tag}: sensitivity = ${s.sensitivity}`);
    } else if (s.type === 'SONAR') {
      if (!s.mode) err(`${tag}: no mode`);
      if (!(s.passiveRange > 0) && !(s.activeRange > 0)) err(`${tag}: no range`);
      if (s.activeRange && !num(s.emitPower)) err(`${tag}: active sonar without emitPower`);
    } else if (s.type === 'VISUAL' || s.type === 'MAD') {
      if (!(s.refRange > 0)) err(`${tag}: refRange = ${s.refRange}`);
    } else err(`${tag}: type "${s.type}"`);
  }
  if (!p.neutral && !(p.sensors || []).length) warn(`platform ${id}: no sensors`);

  const wids = new Set();
  for (const w of p.weapons || []) {
    if (!WEAPONS[w.id]) { err(`${id}: carries unknown weapon ${w.id}`); continue; }
    if (wids.has(w.id)) err(`${id}: weapon ${w.id} listed twice`);
    wids.add(w.id);
    if (!(w.count > 0) || !Number.isInteger(w.count)) err(`${id}: ${w.id} count = ${w.count}`);
    if (WEAPONS[w.id].nation && p.nation && WEAPONS[w.id].nation !== p.nation) {
      warn(`${id} (${p.nation}) carries ${w.id} (${WEAPONS[w.id].nation})`);
    }
  }
  const hasSam = (p.weapons || []).some(w => WEAPONS[w.id]?.category === 'SAM');
  if (hasSam && !(p.fireControlChannels > 0)) err(`${id}: has surface-to-air missiles but no fire-control channels`);
  for (const a of p.aircraft || []) if (!PLATFORMS[a.type]) err(`${id}: embarks unknown aircraft ${a.type}`);
}

for (const [type, sets] of Object.entries(LOADOUTS)) {
  if (!PLATFORMS[type]) err(`load-outs defined for unknown aircraft ${type}`);
  for (const l of Object.values(sets)) for (const w of l.weapons) if (!WEAPONS[w.id]) err(`load-out ${type}/${l.name}: unknown weapon ${w.id}`);
}

// Each opposing navy: every class it offers exists, and its roles can do their jobs.
const asmOf = (cls) => (PLATFORMS[cls]?.weapons || []).map(w => WEAPONS[w.id]).filter(w => w?.category === 'ASM');
for (const o of Object.values(OPFOR)) {
  for (const [role, cls] of Object.entries(o.roles)) {
    if (!PLATFORMS[cls]) { err(`${o.id}: role ${role} names ${cls}, which is not in the platform table`); continue; }
    const p = PLATFORMS[cls];
    if (role === 'LEAD' && !asmOf(cls).length) err(`${o.id}: flagship ${cls} carries no anti-ship missile`);
    if (role === 'BOMBER' && !asmOf(cls).length) err(`${o.id}: bomber ${cls} carries no anti-ship missile`);
    if (role === 'SUB' && !p.sub) err(`${o.id}: SUB role is ${cls}, not a submarine`);
    if ((role === 'MPA' || role === 'BOMBER') && !p.air) err(`${o.id}: ${role} role is ${cls}, not an aircraft`);
    if (role === 'SUB' && !(p.weapons || []).some(w => WEAPONS[w.id]?.category === 'TORPEDO')) err(`${o.id}: submarine ${cls} carries no torpedo`);
    if (role === 'MPA' && !(p.sensors || []).some(s => s.type === 'RADAR')) err(`${o.id}: scout ${cls} has no radar`);
  }
  for (const key of ['surface', 'subs', 'mpa', 'bombers']) {
    for (const cls of o[key] || []) if (!PLATFORMS[cls]) warn(`${o.id}: ${key} list names ${cls}, which is not in the platform table`);
  }
}
const avail = availableOpfor().map(o => o.id);
if (!avail.length) err('no opposing navy has all its role classes present');

const by = (side) => Object.values(PLATFORMS).filter(p => p.side === side).length;
console.log(`\n${Object.keys(PLATFORMS).length} platforms (blue ${by('BLUE')}, red ${by('RED')}, neutral ${by('NEUTRAL')}), ` +
  `${Object.keys(WEAPONS).length} weapons; opposing navies available: ${avail.join(', ') || 'none'} — ${errors} error(s), ${warnings} warning(s)`);
process.exit(errors ? 1 : 0);
