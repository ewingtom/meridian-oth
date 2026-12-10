#!/usr/bin/env node
/**
 * Build the per-class hull models from their specs.
 *
 *   node scripts/models-build.mjs [name ...] [--preview]
 *
 * Runs tools/models/shipgen.py in headless Blender once per spec in
 * tools/models/specs/ and writes public/assets/models/<spec>.glb. With
 * --preview it also renders check views into tools/models/preview/ (ignored by
 * git). Run `node scripts/navaldb-build.mjs` afterwards so the classes pick up
 * their new hulls.
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BLENDER = process.env.BLENDER || '/Applications/Blender.app/Contents/MacOS/Blender';
const args = process.argv.slice(2);
const preview = args.includes('--preview');
const only = args.filter(a => !a.startsWith('--'));
const specDir = path.join(REPO, 'tools/models/specs');
const names = fs.readdirSync(specDir).filter(f => f.endsWith('.json')).map(f => f.replace(/\.json$/, ''))
  .filter(n => !only.length || only.includes(n));
let failed = 0;
for (const n of names) {
  const cmd = ['-b', '-P', path.join(REPO, 'tools/models/shipgen.py'), '--',
    path.join(specDir, `${n}.json`), path.join(REPO, 'public/assets/models', `${n}.glb`)];
  if (preview) cmd.push(path.join(REPO, 'tools/models/preview', `${n}.png`));
  const r = spawnSync(BLENDER, cmd, { encoding: 'utf8' });
  const line = (r.stdout || '').split('\n').find(l => l.startsWith('shipgen: ') && l.includes('tris'));
  const bad = r.status !== 0 || !line || /Traceback|Error:/.test(r.stdout + r.stderr);
  if (bad) { failed++; console.log(`FAILED ${n}\n${(r.stdout + r.stderr).split('\n').filter(l => /Error|Traceback|File "|shipgen/.test(l)).slice(-12).join('\n')}`); }
  else console.log(line.replace('shipgen: ', ''));
}
console.log(`${names.length - failed}/${names.length} model(s) built`);
process.exit(failed ? 1 : 0);
