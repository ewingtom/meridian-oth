/**
 * Weapon database.
 *
 * The numbers here are deliberately in the public-knowledge ballpark of the real
 * systems they evoke, because the whole point of the game is that the geometry of
 * modern naval combat is a consequence of those numbers: a 550 km missile fired by
 * a ship whose own radar horizon is 40 km is, by definition, shooting on somebody
 * else's picture. Every system here is a real one under its real designation.
 * All of them are generated from the sourced database in data/navaldb/.
 *
 * Key fields:
 *   range        max kinematic range, metres
 *   speed        cruise speed, m/s
 *   terminalSpeed  speed once it goes terminal (supersonic sprinters differ)
 *   seekerRange  how far ahead the seeker sees once it activates
 *   seekerWidth  half-width of the seeker's search fan (metres at seekerRange)
 *   rcs          missile's own radar cross-section, m² — what the defender sees
 *   cruiseAlt    metres; sea-skimmers hide below the defender's radar horizon
 *   pkTerminal   base probability the warhead achieves a kill given it acquires
 */

import { GEN_WEAPONS } from './navaldb.gen.js';

const BASE = {
  // The sonobuoy is a sensor the game treats as a store; every weapon proper is generated from data/navaldb/.
  SONOBUOY: {
    id: 'SONOBUOY', name: 'SSQ-53/62 Sonobuoy', category: 'SONOBUOY', side: 'BLUE',
    passiveRange: 14000, activeRange: 9000, life: 2400,
    blurb: 'A disposable hydrophone on a parachute. Lay a barrier across the threat axis and wait.',
  },
};

for (const w of Object.values(BASE)) if (!w.nation) w.nation = 'US';

/*
 * American, Russian and Chinese weapons are generated from data/navaldb/ by scripts/navaldb-build.mjs. Their ranges,
 * speeds, flight profiles and warheads are converted from sourced figures; see
 * data/navaldb/game/DERIVATION.md for where each number came from.
 */
export const WEAPONS = { ...BASE, ...GEN_WEAPONS };

export function weapon(id) {
  const w = WEAPONS[id];
  if (!w) throw new Error(`unknown weapon ${id}`);
  return w;
}
