/**
 * The debrief's account of the sortie, built from the ledger (src/sim/Ledger.js).
 *
 * Five sections, each answering a question the score cannot:
 *   - who located whom first, with what, and how far away;
 *   - what became of every round each side fired, and how each salvo compared with its forecast;
 *   - how each loss came about;
 *   - what the defence spent;
 *   - what the other side did, in order.
 *
 * This is the one screen that shows the truth for both sides. During play none of it is available.
 */
import { SIDE, NM } from '../sim/constants.js';
import { ledgerOf, salvoResult } from '../sim/Ledger.js';

const clock = (t) => {
  const m = Math.floor((t / 60) % 60), h = Math.floor(t / 3600) % 24;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
};
const nm = (m) => `${Math.round(m / NM)} nm`;
const mins = (s) => `${Math.max(1, Math.round(s / 60))} min`;
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

const SENSOR = {
  RADAR: 'radar', ESM: 'listening for radar emissions', 'SONAR-P': 'passive sonar', 'SONAR-A': 'active sonar',
  EO: 'visual or electro-optical', MAD: 'magnetic detector',
};
const sensor = (k) => SENSOR[k] || String(k || 'unknown').toLowerCase();

const FATE = [
  ['HIT', 'hit'], ['SHOT DOWN', 'shot down by missiles'], ['CIWS', 'stopped by close-in guns'],
  ['DECOYED', 'drawn off by decoys'], ['NO ACQUISITION', 'searched and found nothing'],
];
const fateWord = (f) => (FATE.find(x => x[0] === f) || [null, 'ran out of fuel or time'])[1];

/** Count rounds by how they ended, as a phrase. */
function fateLine(rounds) {
  const parts = [];
  const flying = rounds.filter(r => !r.fate).length;
  for (const [key, word] of FATE) {
    const n = rounds.filter(r => r.fate === key).length;
    if (n) parts.push(`<b>${n}</b> ${word}`);
  }
  const rest = rounds.filter(r => r.fate && !FATE.some(x => x[0] === r.fate)).length;
  if (rest) parts.push(`<b>${rest}</b> ran out of fuel or time`);
  if (flying) parts.push(`<b>${flying}</b> still in flight`);
  return parts.join(' · ') || 'none';
}

const row = (left, sub, right = '', colour = 'var(--dim)') => `<div class="score-row">
  <div style="padding-right:16px"><div class="lbl">${left}</div>${sub ? `<div class="det">${sub}</div>` : ''}</div>
  <div class="pt" style="color:${colour};white-space:nowrap">${right}</div></div>`;

const h3 = (t) => `<h3 style="margin-top:22px">${t}</h3>`;
const note = (t) => `<p class="led-note">${t}</p>`;

// ── who located whom ─────────────────────────────────────────────────────────
function firstsSection(L, lex) {
  const ours = L.firsts.filter(f => f.side === SIDE.BLUE).sort((a, b) => a.t - b.t);
  const theirs = L.firsts.filter(f => f.side === SIDE.RED).sort((a, b) => a.t - b.t);
  if (!ours.length && !theirs.length) return '';
  const line = (f) => row(
    `${f.target} <span style="color:var(--dimmer)">· ${f.cls}</span>`,
    `by ${f.by}, ${sensor(f.sensor)}, at ${nm(f.range)}`, clock(f.t));
  const cap = (list) => list.slice(0, 7).map(line).join('')
    + (list.length > 7 ? note(`…and ${list.length - 7} more.`) : '');

  // The one-line verdict: who had the other first, and by how long.
  let verdict = '';
  const a = ours[0], b = theirs[0];
  if (a && b) {
    const lead = Math.abs(a.t - b.t);
    verdict = lead < 90
      ? 'Each side located the other at about the same moment. Neither had the first move.'
      : a.t < b.t
        ? `You located him <b>${mins(lead)}</b> before he located you. That lead is the time in which only one side can act.`
        : `He located you <b>${mins(lead)}</b> before you located him. For that long he could act on you and you could not act on him.`;
  } else if (a) verdict = 'You located him and he never located you.';
  else if (b) verdict = 'He located you and you never located him.';

  return h3('WHO LOCATED WHOM FIRST')
    + (verdict ? `<p>${verdict}</p>` : '')
    + (ours.length ? `<div class="led-sub">You located</div>${cap(ours)}` : note('You located nothing of his.'))
    + (theirs.length ? `<div class="led-sub">The ${lex?.ADJ || 'opposing'} force located</div>${cap(theirs)}`
      : note('He located nothing of yours.'));
}

// ── every round ──────────────────────────────────────────────────────────────
function roundsSection(world, L) {
  const blue = L.rounds.filter(r => r.side === SIDE.BLUE);
  const red = L.rounds.filter(r => r.side === SIDE.RED);
  if (!blue.length && !red.length) return '';
  let html = h3('WHAT BECAME OF EVERY ROUND');

  // Ours, salvo by salvo, with the forecast beside the result.
  html += `<div class="led-sub">Yours — ${plural(blue.length, 'round')} fired</div>`;
  if (!blue.length) html += note('You fired no anti-ship missiles or torpedoes.');
  else {
    html += `<p class="led-note">${fateLine(blue)}</p>`;
    const ids = [...new Set(blue.map(r => r.salvo || `single-${r.id}`))];
    for (const id of ids) {
      const rounds = blue.filter(r => (r.salvo || `single-${r.id}`) === id);
      const s = L.salvos[id] || {};
      const res = s.n !== undefined ? salvoResult(world, id) : { hit: rounds.filter(r => r.fate === 'HIT').length, victims: [] };
      const first = rounds[0];
      const tq = first.tq != null ? `TQ${first.tq} at launch` : 'no track';
      const fc = s.forecast
        ? `Forecast <b>${s.forecast.hits.toFixed(1)}</b> hits · result <b>${res.hit}</b>`
        : `Result <b>${res.hit}</b> ${res.hit === 1 ? 'hit' : 'hits'} · no forecast was shown for this salvo`;
      const stoppers = [...new Set(rounds.filter(r => r.by).map(r => r.by))].slice(0, 3);
      const sub = `${fateLine(rounds)}`
        + (res.victims && res.victims.length ? `<br>Struck: ${res.victims.join(', ')}` : '')
        + (stoppers.length ? `<br>Stopped by: ${stoppers.join('; ')}` : '')
        + `<br>${fc}`;
      const colour = res.hit ? 'var(--good)' : 'var(--danger)';
      // Count each weapon in a mixed salvo: "20 × Tomahawk + LRASM" read as twenty of each.
      const kinds = [...new Set(rounds.map(r => r.w))];
      const what = kinds.length === 1 ? `${rounds.length} × ${kinds[0]}`
        : kinds.map(k => `${rounds.filter(r => r.w === k).length} × ${k}`).join(' + ');
      html += row(`${clock(first.t0)} · ${what} on ${first.tgt || 'an aim point'} <span style="color:var(--dimmer)">· ${tq}</span>`,
        sub, `${res.hit}/${rounds.length}`, colour);
    }
  }

  // Theirs, by weapon type: what he fired and what stopped it.
  html += `<div class="led-sub">His — ${plural(red.length, 'round')} fired</div>`;
  if (!red.length) html += note('He fired no anti-ship missiles or torpedoes.');
  else {
    const types = [...new Set(red.map(r => r.w))];
    for (const w of types) {
      const rounds = red.filter(r => r.w === w);
      const from = [...new Set(rounds.map(r => r.from))];
      const hits = rounds.filter(r => r.fate === 'HIT');
      const victims = [...new Set(hits.map(r => r.victim).filter(Boolean))];
      const stoppers = {};
      for (const r of rounds) if (r.by) { const k = r.by.replace(/ from .*/, ''); stoppers[k] = (stoppers[k] || 0) + 1; }
      const top = Object.entries(stoppers).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, n]) => `${k} (${n})`);
      const sub = `from ${from.slice(0, 3).join(', ')}${from.length > 3 ? ` and ${from.length - 3} more` : ''}<br>${fateLine(rounds)}`
        + (victims.length ? `<br>Struck: ${victims.join(', ')}` : '')
        + (top.length ? `<br>Stopped by: ${top.join('; ')}` : '');
      html += row(`${rounds.length} × ${w}`, sub, `${hits.length}/${rounds.length}`, hits.length ? 'var(--danger)' : 'var(--good)');
    }
  }
  return html;
}

// ── losses ───────────────────────────────────────────────────────────────────
function lossesSection(world, L, lex) {
  const s = world.stats;
  const all = [
    ...s.blueLosses.map(l => ({ ...l, side: SIDE.BLUE })),
    ...s.redLosses.map(l => ({ ...l, side: SIDE.RED })),
    ...s.neutralLosses.map(l => ({ ...l, side: SIDE.NEUTRAL })),
  ].sort((a, b) => a.t - b.t);
  if (!all.length) return '';
  const lines = all.map(l => {
    const cause = l.weapon
      ? `${l.weapon}${l.from ? ` from ${l.from}` : ''}`
      : 'cause not recorded';
    // How the side that sank her first located her: the start of the chain that ended here.
    const finder = l.side === SIDE.NEUTRAL ? null
      : L.firsts.find(f => f.targetId === l.id && f.side !== l.side);
    const found = finder
      ? `First located ${mins(l.t - finder.t)} earlier by ${finder.by}, ${sensor(finder.sensor)}, at ${nm(finder.range)}.`
      : l.side === SIDE.NEUTRAL ? 'A neutral: nobody was looking for her. A seeker chose her.'
        : 'Never located as a contact by the side that sank her: the weapon found her itself.';
    const whose = l.side === SIDE.BLUE ? 'Yours' : l.side === SIDE.RED ? (lex?.ADJ || 'His') : 'Neutral';
    const colour = l.side === SIDE.BLUE ? 'var(--danger)' : l.side === SIDE.RED ? 'var(--good)' : 'var(--warn)';
    return row(`${whose}: ${l.name} <span style="color:var(--dimmer)">· ${l.cls}</span>`,
      `Lost to ${cause}.<br>${found}`, clock(l.t), colour);
  }).join('');
  return h3('LOSSES, AND HOW EACH CAME ABOUT') + lines;
}

// ── the defence ──────────────────────────────────────────────────────────────
function defenceSection(L, lex) {
  const side = (key, title) => {
    const d = L.defence[key] || {};
    const names = Object.keys(d);
    const guns = L.guns[key] || 0, decoyed = L.decoyed[key] || 0;
    if (!names.length && !guns && !decoyed) return '';
    const rows = names.map(n => {
      const r = d[n];
      const rate = r.fired ? Math.round((r.kills / r.fired) * 100) : 0;
      return row(n, `${plural(r.fired, 'round')} fired · ${plural(r.kills, 'kill')} · ${rate}% of rounds fired`, `${r.kills}/${r.fired}`);
    }).join('');
    const tail = (guns || decoyed)
      ? note(`${guns ? `${plural(guns, 'round')} stopped by close-in guns. ` : ''}${decoyed ? `${plural(decoyed, 'round')} drawn off by decoys.` : ''}`)
      : '';
    return `<div class="led-sub">${title}</div>${rows}${tail}`;
  };
  const html = side(SIDE.BLUE, 'Your defence') + side(SIDE.RED, `The ${lex?.ADJ || 'opposing'} defence`);
  return html ? h3('WHAT THE DEFENCE SPENT') + html : '';
}

// ── the other side's account ─────────────────────────────────────────────────
function opponentSection(world, lex) {
  const log = world.red?.log || [];
  if (!log.length) return '';
  const seen = new Set();
  const lines = log
    .filter(e => { if (seen.has(e.text)) return false; seen.add(e.text); return true; })
    .slice(0, 14)
    .map(e => row(e.text, '', clock(e.t))).join('');
  return h3(`WHAT THE ${(lex?.ADJ || 'OPPOSING').toUpperCase()} COMMANDER DID`) + lines;
}

/** All five sections, as HTML for the debrief body. */
export function ledgerHtml(world) {
  const L = ledgerOf(world);
  const lex = world.scenario?.lex;
  return firstsSection(L, lex)
    + roundsSection(world, L)
    + lossesSection(world, L, lex)
    + defenceSection(L, lex)
    + opponentSection(world, lex);
}
