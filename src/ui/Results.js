/**
 * Results kept between sessions, in the browser's own storage.
 *
 * Nothing was kept: a player who finished a sortie had no record that they had, no best to beat
 * and nothing on the mission list to show which operations they had done. The review against
 * other games in the genre found every one of them keeps at least this much.
 *
 * Per mission: the last five sorties and the best one. Stored locally only; nothing is sent
 * anywhere.
 */
const KEY = 'oth.results';
const KEEP = 5;

/** The rank table, lowest first, with the points each one starts above. Mirrors Mission.score(). */
export const RANKS = [
  { id: 'UNSATISFACTORY', above: -Infinity },
  { id: 'MARGINAL', above: 300 },
  { id: 'EFFECTIVE', above: 850 },
  { id: 'DISTINGUISHED', above: 1400 },
];
/**
 * Par: the mission accomplished at EFFECTIVE. One figure for every mission, taken from the rank
 * table, because a per-mission par has to be measured by playing each one many times and there
 * is no scripted player yet to do it (see docs/BUILD-PLAN.md, 6.1g).
 */
export const PAR = { rank: 'EFFECTIVE', points: 850 };

/**
 * A campaign's rank: the mission rank table applied to the average over every mission in the
 * campaign, with one not sailed counting nothing. A campaign that ended early cannot rank above
 * MARGINAL, and DISTINGUISHED needs every mission accomplished.
 */
export function campaignRank(results, missionCount, endedEarly) {
  const total = (results || []).reduce((a, r) => a + (r.total || 0), 0);
  const avg = total / Math.max(1, missionCount);
  let i = RANKS.length - 1;
  while (i > 0 && !(avg > RANKS[i].above)) i--;
  const won = (results || []).filter(r => r.status === 'SUCCESS').length;
  if (won < missionCount) i = Math.min(i, RANKS.length - 2);
  if (endedEarly) i = Math.min(i, 1);
  return RANKS[i].id;
}

function load() {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; }
}
function save(all) {
  try { localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) { /* private mode: nothing is kept */ }
}

/** Record one finished sortie. Returns { isBest, previousBest }. */
export function recordResult(missionId, entry) {
  const all = load();
  const m = all[missionId] || (all[missionId] = { runs: [], best: null, played: 0 });
  const previousBest = m.best;
  m.played = (m.played || 0) + 1;
  m.runs.unshift(entry);
  m.runs.length = Math.min(m.runs.length, KEEP);
  // A sortie replayed from a decision is a second attempt at a known problem: it is listed, and
  // it does not count as a best.
  const isBest = !entry.replay && (!m.best || entry.total > m.best.total);
  if (isBest) m.best = entry;
  // The day's sortie keeps the FIRST result: it is the same sea for everyone, fought once.
  if (entry.daily) {
    const d = all._daily || (all._daily = {});
    if (!d[entry.daily]) d[entry.daily] = { rank: entry.rank, total: entry.total, status: entry.status };
    const keys = Object.keys(d).sort();
    while (keys.length > 30) delete d[keys.shift()];
  }
  save(all);
  return { isBest, previousBest };
}

/** The player's first result on a given day's sortie, if they have fought it. */
export function dailyResult(date) {
  const all = load();
  return (all._daily && all._daily[date]) || null;
}

export function resultsFor(missionId) {
  return load()[missionId] || { runs: [], best: null, played: 0 };
}

const pts = (n) => `${n > 0 ? '+' : ''}${Math.round(n).toLocaleString('en-US')}`;
const day = (ms) => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

/** One line for a mission card. */
export function cardLine(missionId) {
  const r = resultsFor(missionId);
  if (!r.best) return 'Not yet fought';
  return `Best: ${r.best.rank} · ${pts(r.best.total)}${r.played > 1 ? ` · fought ${r.played} times` : ''}`;
}

/** The debrief's record section: par, where this sortie stands, and the last few. */
export function recordHtml(missionId, thisRun, outcome) {
  const r = resultsFor(missionId);
  const next = RANKS.find(k => k.above > thisRun.total);
  const parMet = thisRun.status === 'SUCCESS' && thisRun.total > PAR.points;
  const lines = [];
  lines.push(`<p>${parMet
    ? `<b>Par met.</b> Par is the mission accomplished at ${PAR.rank} (more than ${PAR.points} points).`
    : `<b>Under par.</b> Par is the mission accomplished at ${PAR.rank} (more than ${PAR.points} points).`}`
    + (next && Number.isFinite(next.above) ? ` ${next.id} starts above ${next.above.toLocaleString('en-US')}.` : '')
    + (outcome.isBest
      ? (outcome.previousBest ? ` <b>A new best</b>: the previous was ${pts(outcome.previousBest.total)}.` : ' This is your first recorded sortie here.')
      : r.best ? ` Your best here is ${pts(r.best.total)}.` : '')
    + '</p>');
  const rows = r.runs.map((x, i) => `<div class="score-row">
    <div><div class="lbl">${day(x.at)} · sortie ${x.seed} · ${x.nation}${x.replay ? ' · replayed from a decision' : x.stock ? '' : ' · edited setup'}${i === 0 ? ' <span style="color:var(--accent)">· this one</span>' : ''}</div>
    <div class="det">${x.status === 'SUCCESS' ? 'Accomplished' : 'Failed'} · ${x.rank} · ${x.minutes} min of game time${x.assist ? ` · ${x.assist.toLowerCase()}` : ''}</div></div>
    <div class="pt${x.total < 0 ? ' neg' : ''}">${pts(x.total)}</div></div>`).join('');
  return `<h3 style="margin-top:22px">YOUR RECORD ON THIS OPERATION</h3>${lines.join('')}${rows}`;
}
