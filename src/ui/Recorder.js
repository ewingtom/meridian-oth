import { SIDE, DOMAIN } from '../sim/constants.js';

/**
 * A record of the sortie for the debrief's chart review: where everything really was, and what
 * each side's picture held, every twenty game seconds.
 *
 * It belongs to the interface, not to the simulation. It only reads the world, draws no random
 * numbers and is never saved, so it cannot change how a sortie plays or break the repeatability
 * test. A sortie restored from a save is recorded from the moment it was restored.
 *
 * Positions are rounded to the metre and kept as short arrays: a seven-hour watch is about
 * 1,300 frames.
 */
export const EVERY = 20;

const r = Math.round;

export class Recorder {
  constructor(world) {
    this.world = world;
    this.frames = [];
    this.meta = new Map();        // unit id → { name, side, short }
    this._next = world.time;
  }

  /** Take a frame if one is due, or now if `force`. */
  sample(force = false) {
    const w = this.world;
    if (!force && w.time < this._next) return;
    this._next = w.time + EVERY;
    if (this.frames.length && this.frames[this.frames.length - 1].t === w.time) return;

    const units = [];
    for (const u of w.units) {
      if (u.despawned) continue;
      if (!this.meta.has(u.id)) {
        this.meta.set(u.id, { name: u.name, side: u.side, short: u.cls?.short || u.cls?.type || '', air: !!u.isAir });
      }
      units.push([u.id, r(u.x), r(u.z), u.alive ? 1 : 0]);
    }
    const weapons = [];
    for (const o of w.weapons) {
      if (!o.alive) continue;
      if (o.category !== 'ASM' && o.category !== 'TORPEDO' && o.category !== 'SAM') continue;
      weapons.push([o.side, r(o.x), r(o.z), o.category]);
    }
    const pic = (side) => {
      const table = w.picture(side);
      const out = [];
      for (const t of (table ? table.list : [])) {
        if (t.own) continue;
        if (t.domain === DOMAIN.MISSILE || t.domain === DOMAIN.TORPEDO) continue;
        const e = t.ellipse;
        out.push([t.id, r(t.x), r(t.z), e ? r(e.major) : 0, e ? r(e.minor) : 0, e ? +e.angle.toFixed(3) : 0,
          t.tq, t.identity, t.domain, t.truthId ?? null, t.faded ? 1 : 0]);
      }
      return out;
    };
    this.frames.push({ t: w.time, units, weapons, blue: pic(SIDE.BLUE), red: pic(SIDE.RED) });
  }
}
