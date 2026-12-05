#!/usr/bin/env node
/**
 * Receives captures from the game's development hooks.
 *
 *   node scripts/shot-server.mjs [dir]
 *
 * window.SHOT / window.SHOTUI (src/main.js) POST a PNG data-URL to
 * http://127.0.0.1:5199/shot?n=<name>; this writes it to <dir>/<name>.png
 * (default .review/shots, which git ignores). Local only.
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.resolve(REPO, process.argv[2] || '.review/shots');
fs.mkdirSync(dir, { recursive: true });
http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', '*');
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
  const url = new URL(req.url, 'http://x');
  if (req.method !== 'POST' || url.pathname !== '/shot') { res.writeHead(404); return res.end(); }
  const name = (url.searchParams.get('n') || 'shot').replace(/[^\w.-]/g, '_');
  const chunks = [];
  req.on('data', c => chunks.push(c));
  req.on('end', () => {
    const body = Buffer.concat(chunks).toString('utf8');
    const b64 = body.replace(/^data:image\/\w+;base64,/, '');
    fs.writeFileSync(path.join(dir, `${name}.png`), Buffer.from(b64, 'base64'));
    res.writeHead(200); res.end('ok');
  });
}).listen(5199, '127.0.0.1', () => console.log(`shots -> ${dir}`));
