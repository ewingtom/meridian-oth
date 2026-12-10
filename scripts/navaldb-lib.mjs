/**
 * Shared loader for the naval database: reads every data file under
 * data/navaldb/<cc>/, whether it is still in research chunks
 * (weapons.strike.2.json) or merged (weapons.strike.json), and indexes it.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const DB_ROOT = path.join(REPO, 'data', 'navaldb');
export const COUNTRIES = ['ru', 'cn', 'us'];

export function listDataFiles(cc) {
  const dir = path.join(DB_ROOT, cc);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort().map(f => path.join(dir, f));
}

/** "weapons.strike.2.json" -> "weapons.strike" */
export function categoryOf(file) {
  return path.basename(file).replace(/\.json$/, '').replace(/\.\d+$/, '');
}

export function loadDb() {
  const db = {
    platforms: new Map(), weapons: new Map(), sensors: new Map(), visual: new Map(),
    sources: new Map(), byId: new Map(), files: [], problems: [],
  };
  for (const cc of COUNTRIES) {
    for (const file of listDataFiles(cc)) {
      let doc;
      try { doc = JSON.parse(fs.readFileSync(file, 'utf8')); }
      catch (e) { db.problems.push(`${path.basename(file)}: invalid JSON (${e.message})`); continue; }
      db.files.push(file);
      const cat = categoryOf(file);
      for (const s of doc.sources || []) {
        if (!s || !s.id) continue;
        const had = db.sources.get(s.id);
        if (had && had.url !== s.url) db.problems.push(`source id ${s.id} has two different urls`);
        if (!had) db.sources.set(s.id, s);
      }
      for (const e of doc.entries || []) {
        const bucket = cat.startsWith('platforms') ? db.platforms
          : cat.startsWith('weapons') ? db.weapons
            : cat.startsWith('sensors') ? db.sensors
              : cat.startsWith('visual') ? db.visual : null;
        if (!bucket) continue;
        const id = cat.startsWith('visual') ? e.platform_id : e.id;
        if (!id) continue;
        e._file = path.relative(REPO, file);
        e._cat = cat;
        bucket.set(id, e);
        if (!cat.startsWith('visual')) db.byId.set(id, e);
      }
    }
  }
  return db;
}

/** Is this object a datum? */
export const isDatum = (o) => !!o && typeof o === 'object' && !Array.isArray(o) && 'confidence' in o && 'value' in o;

/** Numeric value of a datum (or a bare number), else null. */
export function val(d) {
  if (d == null) return null;
  if (typeof d === 'number') return d;
  if (isDatum(d)) return typeof d.value === 'number' ? d.value : null;
  return null;
}

/** Walk a dotted path through an entry. */
export function get(entry, pathStr) {
  let o = entry;
  for (const k of pathStr.split('.')) { if (o == null) return undefined; o = o[k]; }
  return o;
}

/** Human-readable datum: "540 km (220–540)". */
export function fmtDatum(d) {
  if (!isDatum(d)) return d == null ? '—' : String(d);
  if (d.value === null) return 'no reliable public figure';
  const u = d.unit && d.unit !== 'count' ? ` ${d.unit}` : '';
  const n = (x) => typeof x === 'number' ? x.toLocaleString('en-US', { maximumFractionDigits: 2 }) : String(x);
  let s = `${n(d.value)}${u}`;
  if (typeof d.min === 'number' && typeof d.max === 'number' && d.min !== d.max) s += ` (${n(d.min)}–${n(d.max)})`;
  return s;
}
