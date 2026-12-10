/**
 * The six steps from finding a contact to knowing what a shot did, as a strip on the contact
 * panel: FIND, FIX, TRACK, TARGET, ENGAGE, ASSESS.
 *
 * The plot already draws lines between sensors and contacts. Nothing showed the steps
 * themselves, who is supplying each one, or which would give way first. Every cell is built
 * from what the contact already carries (its contributors, its quality, the weapons in flight
 * against it, the record of salvos fired at it), so the strip never knows more than the player.
 *
 * Each cell says its state three ways, so it does not depend on colour: a shape (a filled
 * square for held, a half square for weak, an empty square for missing), a word, and the tint.
 */
import { IDENT, DOMAIN, SIDE, WEAPONS_QUALITY_TQ } from '../sim/constants.js';
import { weapon } from '../sim/weapons.db.js';
import { salvoResult } from '../sim/Ledger.js';

const SHAPE = { ok: '■', part: '◧', none: '□' };
const WORD = { ok: 'HELD', part: 'WEAK', none: 'NONE' };

const short = (name) => String(name || '').replace(/^US[NS]S? /, '');
const list = (names, max = 2) => {
  const u = [...new Set(names.map(short))];
  return u.length > max ? `${u.slice(0, max).join(', ')} +${u.length - max}` : u.join(', ');
};

/** The six cells for one contact. Pure: reads the world, changes nothing. */
export function chainFor(world, game, t) {
  const now = world.time;
  const age = now - t.lastUpdate;
  const held = [...t.contributors.values()].filter(c => now - c.t < 90);
  const names = held.map(c => c.unit?.name || '—');
  const kinds = new Set(held.map(c => c.kind));
  const L = world.stats.ledger;
  const first = L && t.truthRef ? L.firsts.find(f => f.side === SIDE.BLUE && f.targetId === t.truthRef.id) : null;

  // FIND: somebody detected it at all.
  const find = {
    key: 'FIND', state: 'ok',
    who: first ? `${short(first.by)} · ${first.sensor}` : (names[0] ? short(names[0]) : 'earlier report'),
    note: first ? 'First detected by this unit.' : 'Detected.',
  };

  // FIX: a position, not just a direction.
  const bearingOnly = !kinds.has('RADAR') && !kinds.has('EO') && !kinds.has('SONAR-A') && !kinds.has('MAD')
    && t.tq <= 2 && (t.bearingCuts?.length || 0) > 0;
  const fix = {
    key: 'FIX',
    state: t.tq >= 3 ? 'ok' : bearingOnly ? 'none' : 'part',
    who: bearingOnly ? 'bearing only' : `±${t.sigma < 1852 ? `${Math.round(t.sigma)} m` : `${(t.sigma / 1852).toFixed(1)} nm`}`,
    note: bearingOnly
      ? 'A direction, not a position. A second bearing from a unit well off this line, or a radar, would fix it.'
      : t.tq >= 3 ? 'A position good enough to steer sensors onto.' : 'A rough position. A radar or a second sensor would tighten it.',
  };

  // TRACK: somebody is holding it now, so the position stays fresh.
  const track = {
    key: 'TRACK',
    state: held.length && age < 60 ? (held.length > 1 ? 'ok' : 'part') : 'none',
    who: held.length ? list(names) : `lost ${Math.round(age / 60)} min ago`,
    note: !held.length || age >= 60 ? 'Nothing is holding this contact: its position is a prediction that gets worse every minute.'
      : held.length > 1 ? 'More than one unit holds it: losing one does not lose the contact.'
        : 'One unit holds it. If that unit turns away, goes silent or is lost, so is the contact.',
  };

  // TARGET: good enough to shoot, identified, and somebody in reach.
  const hostile = t.identity === IDENT.HOSTILE;
  const wq = t.tq >= WEAPONS_QUALITY_TQ;
  const shooters = game.eligibleShooters ? game.eligibleShooters(t) : [];
  const inReach = shooters.filter(s => (s.cls.weapons || []).some((w) => {
    const d = weapon(w.id);
    return d && s.ammo(w.id) > 0 && Math.hypot(t.x - s.x, t.z - s.z) < d.range * 0.95
      && (t.domain === DOMAIN.SUBSURFACE ? d.category === 'TORPEDO'
        : (t.domain === DOMAIN.AIR || t.domain === DOMAIN.MISSILE) ? d.category === 'SAM' : d.category === 'ASM');
  }));
  const target = {
    key: 'TARGET',
    state: wq && hostile && inReach.length ? 'ok' : (wq || inReach.length) ? 'part' : 'none',
    who: !wq ? `needs TQ${WEAPONS_QUALITY_TQ}` : !hostile ? `identity ${String(t.identity).toLowerCase()}` : inReach.length ? list(inReach.map(s => s.name)) : 'nobody in reach',
    note: !wq ? 'Not yet good enough to aim a weapon at.'
      : !hostile ? `Weapons quality. Identity is ${String(t.identity).toLowerCase()}.`
        : inReach.length ? 'Weapons quality, identified, and these units can reach it.' : 'Weapons quality and identified, but no unit with a suitable weapon is in reach.',
  };

  // ENGAGE: weapons in the air against it.
  const flying = L ? L.rounds.filter(r => r.side === SIDE.BLUE && r.tgt === t.id && r.t1 === null) : [];
  const engage = {
    key: 'ENGAGE',
    state: flying.length ? 'ok' : 'none',
    who: flying.length ? `${flying.length} in flight · ${list(flying.map(r => r.from))}` : 'nothing in flight',
    note: flying.length ? 'These rounds fly at the contact as it is held. If TRACK goes to NONE before they arrive, they search where it used to be.'
      : 'No weapon is in flight against this contact.',
  };

  // ASSESS: what the last salvo at it is known to have done.
  const salvos = L ? Object.entries(L.salvos).filter(([, s]) => s.side === SIDE.BLUE && s.tgt === t.id && s.closed) : [];
  let assess = { key: 'ASSESS', state: 'none', who: 'no salvo yet', note: 'Nothing has been fired at this contact, so there is nothing to assess.' };
  if (salvos.length) {
    const [id] = salvos[salvos.length - 1];
    const r = salvoResult(world, id);
    const seen = held.length && age < 60;
    assess = {
      key: 'ASSESS',
      state: seen ? 'ok' : 'part',
      who: `${r.hit} of ${r.n} hit${seen ? '' : ' · not held now'}`,
      note: seen ? 'The contact is still held, so what the salvo did can be seen.'
        : 'The salvo is over but nothing holds the contact now: what it did to the target is not known until something looks.',
    };
  }
  return [find, fix, track, target, engage, assess];
}

/** A short signature, so the panel is rebuilt only when something a cell shows has changed. */
export function chainSig(cells) {
  return cells.map(c => `${c.state}:${c.who}`).join('|');
}

/** The strip, and under it the first step that is not held, which is the one to work on. */
export function chainHtml(cells) {
  const weakest = cells.slice(0, 4).find(c => c.state !== 'ok');
  return `<div class="chain">${cells.map(c => `
    <div class="chain-cell ${c.state}" title="${c.key}: ${c.note.replace(/"/g, '&quot;')}">
      <div class="ck"><span class="cs" aria-hidden="true">${SHAPE[c.state]}</span> ${c.key}</div>
      <div class="cw">${WORD[c.state]}</div>
      <div class="cn">${c.who}</div>
    </div>`).join('')}</div>
    <div class="chain-line">${weakest ? `<b>${weakest.key}</b> is the step to work on. ${weakest.note}` : 'Every step up to the shot is held.'}</div>`;
}
