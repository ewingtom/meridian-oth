/**
 * Platform (unit class) database.
 *
 * `refRange` on a sensor is its detection range against a reference target —
 * 10,000 m² RCS for surface search, 5 m² for air search, acoustic index 1.0 for
 * sonar. Actual range scales as the fourth root of RCS (the radar range equation)
 * and is then hard-clipped by the 4/3-earth horizon, which is usually the binding
 * constraint at sea and the single most important thing this game teaches.
 *
 * `emitPower` is the relative effective radiated power an ESM receiver sees. A
 * hostile ESM set detects the emitter at roughly 1.6x the range at which the
 * emitter detects a large ship, because ESM is a one-way path and radar is a
 * two-way path. That asymmetry — you are seen before you see — is EMCON.
 */

import { DOMAIN } from './constants.js';
import { GEN_PLATFORMS } from './navaldb.gen.js';

const S = DOMAIN.SURFACE, U = DOMAIN.SUBSURFACE, A = DOMAIN.AIR, M = DOMAIN.MISSILE;

// ── sensor factory helpers ────────────────────────────────────────────────
const radar = (o) => ({ mode: 'ACTIVE', type: 'RADAR', emits: true, scan: 4, ...o });
const esm = (o) => ({ mode: 'PASSIVE', type: 'ESM', emits: false, scan: 1, ...o });
const sonar = (o) => ({ type: 'SONAR', scan: 6, ...o });
const eo = (o) => ({ mode: 'PASSIVE', type: 'VISUAL', emits: false, scan: 2, ...o });

const BASE = {
  // Neutral shipping. Every warship and aircraft, of all three navies, is generated from data/navaldb/.
  MERCHANT: {
    id: 'MERCHANT', type: 'MERCHANT', domain: S,
    display: 'Merchant vessel',
    role: 'Neutral shipping. Nine of them will look exactly like a warship on a bearing-only ESM cut.',
    length: 190, beam: 30, mastHeight: 34, draft: 11, displacement: 45000,
    rcs: 22000, acoustic: 2.2, model: 'merchant_ship',
    maxSpeed: 8.7, accelTime: 240, turnRate: 0.018,
    hp: 60, crew: 22, neutral: true,
    sensors: [
      radar({ id: 'NAV', name: 'Furuno navigation radar', height: 28, refRange: 36000, emitPower: 0.12, domains: [S], navRadar: true, fingerprint: 'CIVIL NAV RADAR' }),
      eo({ id: 'LOOKOUT', name: 'Bridge watch', height: 26, refRange: 16000, domains: [S] }),
    ],
    weapons: [],
    fireControlChannels: 0,
    alwaysRadiates: true,
  },
  TRAWLER: {
    id: 'TRAWLER', type: 'TRAWLER', domain: S,
    display: 'Fishing trawler',
    role: 'Fishing fleet. Acoustic clutter, radar clutter, and occasionally an intelligence collector with a very good ESM mast.',
    length: 48, beam: 10, mastHeight: 14, draft: 4, displacement: 900,
    rcs: 420, acoustic: 1.4, model: 'trawler',
    maxSpeed: 6.2, accelTime: 120, turnRate: 0.05,
    hp: 12, crew: 14, neutral: true,
    sensors: [
      radar({ id: 'NAV', name: 'Navigation radar', height: 12, refRange: 22000, emitPower: 0.08, domains: [S], navRadar: true, fingerprint: 'CIVIL NAV RADAR' }),
    ],
    weapons: [],
    fireControlChannels: 0,
    alwaysRadiates: true,
  },
};

/*
 * THE REAL FLEETS.
 *
 * Everything above is neutral shipping. Every American, Russian and Chinese
 * class is generated from data/navaldb/ by scripts/navaldb-build.mjs and
 * merged in here, so the sim, the editor and the recognition manual all see
 * one table.
 *
 * `side` and `nation` are stamped on the hand-written entries so nothing has to
 * keep a separate list of which classes belong to whom.
 */
for (const p of Object.values(BASE)) {
  if (p.side) continue;
  p.side = p.neutral ? 'NEUTRAL' : 'BLUE';
  p.nation = p.neutral ? null : 'US';
}

export const PLATFORMS = { ...BASE, ...GEN_PLATFORMS };

export function platform(id) {
  const p = PLATFORMS[id];
  if (!p) throw new Error(`unknown platform ${id}`);
  return p;
}
