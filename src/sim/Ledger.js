/**
 * The ledger: a plain record of the sortie, kept for the debrief.
 *
 * The world already raised an event for every launch, hit, miss, intercept and first contact, and
 * threw nearly all of it away: the debrief was built from eight counters. A review against other
 * games in the genre found that the debrief said what happened without saying why, and that the
 * material for a round-by-round account was "mostly already recorded and never shown". This keeps
 * it.
 *
 * Everything here is plain data (strings and numbers, no object references) because the statistics
 * block it lives in is copied through JSON when a watch is saved.
 *
 * It records what truly happened, for both sides. Nothing in play may read it: it is the debrief's
 * source, and the debrief is the one place the truth is meant to be shown.
 */
import { SIDE } from './constants.js';

/** Weapon categories that are fired AT something, and so get a line each. */
const TRACKED = new Set(['ASM', 'TORPEDO']);
/** Categories that defend, counted per weapon type. */
const DEFENSIVE = new Set(['SAM', 'CIWS']);

export function newLedger() {
  return {
    rounds: [],                 // one per anti-ship missile or torpedo fired, either side
    salvos: {},                 // salvo id -> what was fired, at what, and the forecast if one was shown
    defence: { BLUE: {}, RED: {} },   // weapon name -> { fired, kills }
    guns: { BLUE: 0, RED: 0 },        // rounds stopped by close-in guns
    decoyed: { BLUE: 0, RED: 0 },     // rounds drawn off by decoys, by the side that was defending
    firsts: [],                 // the first time each side located each opposing unit
  };
}

/** The ledger of a world, made if a saved watch from before it existed has none. */
export function ledgerOf(world) {
  const s = world.stats;
  if (!s.ledger) s.ledger = newLedger();
  return s.ledger;
}

const other = (side) => (side === SIDE.BLUE ? SIDE.RED : SIDE.BLUE);

/** A weapon has left its launcher. */
export function noteLaunch(world, o, shooter, now) {
  const L = ledgerOf(world);
  const cat = o.category;
  if (DEFENSIVE.has(cat)) {
    const d = L.defence[o.side] || (L.defence[o.side] = {});
    const row = d[o.def.name] || (d[o.def.name] = { fired: 0, kills: 0 });
    row.fired++;
    return;
  }
  if (!TRACKED.has(cat)) return;
  const trk = o.track;
  L.rounds.push({
    id: o.id, side: o.side, w: o.def.name, cat,
    from: shooter ? shooter.name : '—',
    salvo: o.salvoId || null,
    tgt: trk ? trk.id : null,
    tq: trk ? trk.tq : null,
    t0: now, t1: null, fate: null, by: null, victim: null,
  });
  if (o.salvoId) {
    // The forecast can arrive first (it is noted the moment the order is given, and launches are
    // recorded a step later), so the entry may already exist holding only that.
    const s = L.salvos[o.salvoId] || (L.salvos[o.salvoId] = {});
    if (s.n === undefined) {
      Object.assign(s, {
        side: o.side, t: now, w: o.def.name, n: 0, tgt: trk ? trk.id : null, tq: trk ? trk.tq : null,
        label: trk ? (trk.label || trk.classification || null) : null,
        forecast: s.forecast || null, closed: false,
      });
    }
    s.n++;
  }
}

/** The forecast the firing panel showed for a salvo, kept so the debrief can set it beside the result. */
export function noteForecast(world, salvoId, forecast) {
  if (!salvoId || !forecast) return;
  const L = ledgerOf(world);
  const s = L.salvos[salvoId] || (L.salvos[salvoId] = {});
  s.forecast = forecast;
}

/** A defensive weapon stopped something. */
export function noteDefenceKill(world, interceptor) {
  const d = ledgerOf(world).defence[interceptor.side];
  const row = d && d[interceptor.def.name];
  if (row) row.kills++;
}

/**
 * Close the line for every weapon that has finished since the last look.
 *
 * Done as a sweep, not from the events, because not every ending raises one: a round that runs out
 * of fuel simply stops. A finished weapon stays in the world for a few seconds before it is
 * removed, which is long enough for this to see it. Returns the salvos that have just completed.
 */
export function sweep(world, now) {
  const L = ledgerOf(world);
  const done = [];
  for (const o of world.weapons) {
    if (o.alive || o._ledgered) continue;
    o._ledgered = true;
    // The marker on the contact ("weapons in flight against this track") was never taken off.
    if (o.track && o.track.engagedBy) o.track.engagedBy.delete(o.id);
    if (!TRACKED.has(o.category)) continue;
    let r = null;
    for (let i = L.rounds.length - 1; i >= 0; i--) if (L.rounds[i].id === o.id) { r = L.rounds[i]; break; }
    if (!r || r.fate) continue;
    r.t1 = now;
    r.fate = o.result || 'SPENT';
    if (o._stoppedBy) r.by = o._stoppedBy;
    if (o._victim) r.victim = o._victim;
    if (r.fate === 'CIWS') L.guns[other(o.side)]++;
    if (r.fate === 'DECOYED') L.decoyed[other(o.side)]++;
    if (r.salvo) {
      const s = L.salvos[r.salvo];
      if (s && !s.closed && !L.rounds.some(x => x.salvo === r.salvo && !x.fate)) {
        s.closed = true;
        done.push(r.salvo);
      }
    }
  }
  return done;
}

/** How a salvo's rounds ended, counted. */
export function salvoResult(world, salvoId) {
  const L = ledgerOf(world);
  const rounds = L.rounds.filter(r => r.salvo === salvoId);
  const out = { n: rounds.length, hit: 0, shotDown: 0, guns: 0, decoyed: 0, noAcq: 0, spent: 0, victims: [] };
  out.mixed = new Set(rounds.map(r => r.w)).size > 1;
  for (const r of rounds) {
    if (r.fate === 'HIT') { out.hit++; if (r.victim && !out.victims.includes(r.victim)) out.victims.push(r.victim); }
    else if (r.fate === 'SHOT DOWN') out.shotDown++;
    else if (r.fate === 'CIWS') out.guns++;
    else if (r.fate === 'DECOYED') out.decoyed++;
    else if (r.fate === 'NO ACQUISITION') out.noAcq++;
    else out.spent++;
  }
  return out;
}

/** The first time a side locates an opposing unit: who did it, with what, and how far away. */
export function noteFirstContact(world, e, now) {
  const u = e.unit, t = e.track;
  const truth = t && t.truthRef;
  if (!u || !truth || !truth.cls || truth.side === u.side || truth.side === SIDE.NEUTRAL) return;
  if (typeof truth.salvoId !== 'undefined') return;        // a weapon in flight, not a unit
  const L = ledgerOf(world);
  if (L.firsts.some(f => f.side === u.side && f.targetId === truth.id)) return;
  L.firsts.push({
    side: u.side, by: u.name, sensor: e.source || '—',
    targetId: truth.id, target: truth.name, cls: truth.cls.display || truth.className || '',
    t: now, range: Math.round(Math.hypot(truth.x - u.x, truth.z - u.z)),
  });
}
