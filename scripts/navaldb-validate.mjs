#!/usr/bin/env node
/**
 * Validate naval database files against data/navaldb/SCHEMA.md.
 *
 *   node scripts/navaldb-validate.mjs data/navaldb/ru/weapons.strike.1.json
 *   node scripts/navaldb-validate.mjs            (every file under data/navaldb/<cc>/)
 *   node scripts/navaldb-validate.mjs --xref     (also check cross-file id references)
 *
 * Exit code 1 if any error is found. Warnings do not fail the run.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'data', 'navaldb');
const CONF = new Set(['high', 'medium', 'low']);
const REL = new Set(['A', 'B', 'C']);
const SRC_TYPES = new Set(['government', 'manufacturer', 'think_tank', 'reference', 'trade_press', 'encyclopedia', 'other']);

const args = process.argv.slice(2);
const xref = args.includes('--xref');
let files = args.filter(a => !a.startsWith('--'));
if (!files.length) {
  for (const cc of ['ru', 'cn', 'us']) {
    const dir = path.join(ROOT, cc);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir)) if (f.endsWith('.json')) files.push(path.join(dir, f));
  }
}

let errors = 0, warnings = 0;
const err = (f, m) => { errors++; console.log(`ERROR  ${path.relative(process.cwd(), f)}: ${m}`); };
const warn = (f, m) => { warnings++; console.log(`warn   ${path.relative(process.cwd(), f)}: ${m}`); };

const allIds = new Map();      // id -> file
const refs = [];               // {file, from, id}
const stats = { entries: 0, datums: 0, nulls: 0, byConf: { high: 0, medium: 0, low: 0 }, estimates: 0 };

function isDatum(o) {
  return o && typeof o === 'object' && !Array.isArray(o) && ('confidence' in o) && ('value' in o);
}

function walk(f, node, where, srcIds, entryId) {
  if (Array.isArray(node)) { node.forEach((n, i) => walk(f, n, `${where}[${i}]`, srcIds, entryId)); return; }
  if (!node || typeof node !== 'object') return;
  if (isDatum(node)) {
    stats.datums++;
    if (!CONF.has(node.confidence)) err(f, `${where}: confidence "${node.confidence}" is not high|medium|low`);
    else stats.byConf[node.confidence]++;
    if (typeof node.estimate !== 'boolean') err(f, `${where}: datum needs boolean "estimate"`);
    else if (node.estimate) stats.estimates++;
    if (!Array.isArray(node.sources)) err(f, `${where}: datum needs "sources" array`);
    if (node.value === null) { stats.nulls++; return; }
    if (typeof node.value !== 'number' && typeof node.value !== 'string' && typeof node.value !== 'boolean') {
      err(f, `${where}: datum value must be number, string, boolean or null`);
    }
    if (typeof node.value === 'number' && !node.unit) warn(f, `${where}: numeric datum without "unit"`);
    if (Array.isArray(node.sources)) {
      if (!node.sources.length) err(f, `${where}: non-null datum with no sources`);
      for (const s of node.sources) if (!srcIds.has(s)) err(f, `${where}: source "${s}" is not in this file's sources[]`);
    }
    if (('min' in node || 'max' in node) && !node.note) warn(f, `${where}: range given without a note explaining it`);
    if (typeof node.min === 'number' && typeof node.max === 'number' && node.min > node.max) err(f, `${where}: min > max`);
    if (typeof node.value === 'number' && typeof node.min === 'number' && node.value < node.min) warn(f, `${where}: value below min`);
    if (typeof node.value === 'number' && typeof node.max === 'number' && node.value > node.max) warn(f, `${where}: value above max`);
    return;
  }
  for (const [k, v] of Object.entries(node)) {
    if (k === 'sources' && Array.isArray(v)) {
      for (const s of v) if (typeof s === 'string' && !srcIds.has(s)) err(f, `${where}.sources: "${s}" is not in this file's sources[]`);
      continue;
    }
    if ((k === 'weapon_id' || k === 'sensor_id' || k === 'platform_id' || k === 'fire_control_radar' || k === 'payload_id') && typeof v === 'string') {
      refs.push({ file: f, from: entryId, id: v });
    }
    if ((k === 'carried_by' || k === 'fitted_to' || k === 'compatible') && Array.isArray(v)) {
      for (const id of v) if (typeof id === 'string') refs.push({ file: f, from: entryId, id });
    }
    walk(f, v, `${where}.${k}`, srcIds, entryId);
  }
}

for (const f of files) {
  let doc;
  try { doc = JSON.parse(fs.readFileSync(f, 'utf8')); }
  catch (e) { err(f, `not valid JSON: ${e.message}`); continue; }
  for (const k of ['country', 'category', 'entries', 'sources']) if (!(k in doc)) err(f, `missing envelope key "${k}"`);
  if (!Array.isArray(doc.entries) || !Array.isArray(doc.sources)) continue;
  const cc = String(doc.country || '').toUpperCase();
  const srcIds = new Set();
  for (const s of doc.sources) {
    if (!s.id) { err(f, 'source without id'); continue; }
    if (srcIds.has(s.id)) err(f, `duplicate source id ${s.id}`);
    srcIds.add(s.id);
    for (const k of ['title', 'publisher', 'url', 'type', 'reliability']) if (!s[k]) err(f, `source ${s.id}: missing "${k}"`);
    if (s.type && !SRC_TYPES.has(s.type)) err(f, `source ${s.id}: type "${s.type}" not recognised`);
    if (s.reliability && !REL.has(s.reliability)) err(f, `source ${s.id}: reliability must be A|B|C`);
    if (s.url && !/^https?:\/\//.test(s.url)) err(f, `source ${s.id}: url is not http(s)`);
  }
  const isVisual = String(doc.category).startsWith('visual');
  for (const e of doc.entries) {
    stats.entries++;
    const id = isVisual ? e.platform_id : e.id;
    if (!id) { err(f, `entry without ${isVisual ? 'platform_id' : 'id'}`); continue; }
    if (!/^[A-Z0-9_]+$/.test(id)) err(f, `${id}: id must be upper-case A-Z 0-9 _`);
    if (cc && !id.startsWith(cc + '_')) err(f, `${id}: id does not start with ${cc}_`);
    if (!isVisual) {
      if (allIds.has(id)) err(f, `${id}: duplicate id (also in ${path.basename(allIds.get(id))})`);
      allIds.set(id, f);
      if (!e.display_name) err(f, `${id}: missing display_name`);
    }
    if (!Array.isArray(e.sources) || !e.sources.length) err(f, `${id}: entry needs a non-empty sources[]`);
    walk(f, e, id, srcIds, id);
  }
}

if (xref) {
  const seen = new Set();
  for (const r of refs) {
    if (allIds.has(r.id)) continue;
    const key = `${r.from}->${r.id}`;
    if (seen.has(key)) continue;
    seen.add(key);
    warn(r.file, `${r.from} references ${r.id}, which no file defines`);
  }
}

console.log(`\n${files.length} file(s), ${stats.entries} entries, ${stats.datums} datums ` +
  `(high ${stats.byConf.high} / medium ${stats.byConf.medium} / low ${stats.byConf.low}; ` +
  `${stats.estimates} estimates; ${stats.nulls} null) — ${errors} error(s), ${warnings} warning(s)`);
process.exit(errors ? 1 : 0);
