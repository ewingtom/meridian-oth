import { TQ_BANDS, WEAPONS_QUALITY_TQ, EMCON, EMCON_INFO, radarHorizon } from '../sim/constants.js';

/**
 * "How it works": one page per idea the game is built on, for the manual.
 *
 * Every figure on these pages is read from, or worked out from, the rule in the code that the
 * game actually runs, and each page names where that rule lives. They describe this simulation,
 * not any navy's procedures. Staff advice cards link here by topic ("Why?"), and so does the
 * debrief of each drill.
 */

const km = (m) => `${Math.round(m / 1000)} km`;
const nmi = (m) => `${Math.round(m / 1852)} nm`;

const MAST = 25, SKIMMER = 5, AIRCRAFT = 8000, HULL = 20;

export const PRINCIPLES = [
  {
    topic: 'horizon',
    title: 'The horizon',
    sub: 'Why a ship cannot see far, and an aircraft can',
    rule: 'radarHorizon() in src/sim/constants.js; used by every sensor in src/sim/Sensors.js',
    body: () => `
      <p>Every radar, every ESM receiver and every camera in the game is limited by the curve of the earth. Two things can see each other only if the line between them clears the sea, and the distance at which it does depends on how high each one is:</p>
      <p class="pr-f">horizon ≈ 4.12 km × (√ height of the sensor in metres + √ height of the target in metres)</p>
      <p>A radar at the masthead, about ${MAST} m up, looking for a missile skimming at ${SKIMMER} m: <b>${km(radarHorizon(MAST, SKIMMER))}</b>. That missile covers the distance in about a minute and a half. The same radar looking for a ship's mast ${HULL} m up: <b>${km(radarHorizon(MAST, HULL))}</b>.</p>
      <p>An aircraft at ${AIRCRAFT} m looking at the same ship: <b>${km(radarHorizon(AIRCRAFT, HULL))}</b>. That is why the patrol aircraft and the early-warning aircraft matter: height is the only way to see further.</p>
      <p>Conditions over the sea can stretch the surface horizon by up to about a third (a duct); they never shorten it below this.</p>`,
  },
  {
    topic: 'bearing',
    title: 'Listening and bearings',
    sub: 'What ESM tells you, and how two lines make a position',
    rule: 'Sensors._esm in src/sim/Sensors.js; tracks in src/sim/Tracks.js',
    body: () => `
      <p>ESM is a receiver. It hears radars, and it hears them from further away than they can see, because the radar's pulse has to go out and come back while the receiver needs it only to arrive. The horizon still applies: a ship hears another ship's radar only when both antennas are above each other's horizon.</p>
      <p>What it gives is a <b>bearing</b>: a direction, and the name of the radar. It does not give a range. On the plot that is a line, and the contact is shown as <b>BEARING ONLY</b>, track quality 0.</p>
      <p>A position comes from more than one bearing:</p>
      <ul>
        <li><b>Two receivers in different places</b> each draw a line. Where they cross is the position. If the two receivers are close together, or in line with the target, the lines cross at a shallow angle and the error is long and thin. Moving one of them out to the side sharpens the cross.</li>
        <li><b>One receiver that moves</b> draws a line from each place it passes. An aircraft flying across the bearing builds a fix this way faster than a ship does.</li>
      </ul>
      <p>Listening costs nothing and gives nothing away. It tells you where to look, not where he is.</p>`,
  },
  {
    topic: 'stale',
    title: 'Old information',
    sub: 'A report is about the past',
    rule: 'TacticalOverlay._drawIntelBox and the cued datum in src/ui/TacticalOverlay.js',
    body: () => `
      <p>An intelligence report, a cued datum or a lost track all say where something was. The plot draws the area it could be in now, growing at an assumed <b>18 knots</b> from the moment the information was true, and counts the age up beside it.</p>
      <p>At 18 knots a ship can be one nautical mile further away every 3⅓ minutes, in any direction. A report an hour old means a circle of 18 nm radius; two hours old, 36 nm. The area to search grows with the square of the age.</p>
      <p>So the question with old information is never "where was he?" but "where could he be by the time I look?"</p>`,
  },
  {
    topic: 'track-quality',
    title: 'Track quality',
    sub: 'How good a position is, as one number',
    rule: 'TQ_BANDS and WEAPONS_QUALITY_TQ in src/sim/constants.js',
    body: () => `
      <p>Every contact carries an error: how far the real thing could be from where the plot draws it. The game turns that error (one standard deviation, in metres) into a track quality from 0 to 6:</p>
      <table class="pr-t"><tr><th>TQ</th><th>Name</th><th>Error up to</th></tr>
      ${TQ_BANDS.map(b => `<tr><td>${b.tq}</td><td>${b.label}</td><td>${Number.isFinite(b.sigma) ? `${b.sigma.toLocaleString()} m` : 'unknown range'}</td></tr>`).join('')}
      </table>
      <p>TQ ${WEAPONS_QUALITY_TQ} is the line the engagement panel calls <b>weapons quality</b>: below it the error is larger than the area a missile's seeker searches when it arrives.</p>
      <p>Quality is not kept. When nothing updates a track its error grows with time and the speed the contact could be making, and the number falls.</p>`,
  },
  {
    topic: 'custody',
    title: 'Custody',
    sub: 'Keeping hold of a contact while something is on its way',
    rule: 'mid-course guidance in Ordnance.step, src/sim/Ordnance.js',
    body: () => `
      <p>A long-range missile flies towards where the track says the target will be. On the way, if the force still holds the target, it is told again. In the game that happens every 12 seconds, and only when all three are true:</p>
      <ul>
        <li>the track is shared over the link;</li>
        <li>something updated it in the last <b>90 seconds</b>;</li>
        <li>it is at least <b>track quality 3</b>.</li>
      </ul>
      <p>If any of them fails, the missile keeps flying to the last point it was given. A ship that has turned or sped up since then is somewhere else when the seeker opens. Holding a contact for the whole of a flight that may last ten minutes or more is called keeping custody, and it is usually harder than finding it was.</p>`,
  },
  {
    topic: 'emcon',
    title: 'Emission control',
    sub: 'Radiating shows you more, and shows you to them',
    rule: 'EMCON and EMCON_INFO in src/sim/constants.js',
    body: () => `
      <p>Each unit has an emission state. The more it radiates, the more its own sensors find, and the further off it can be heard:</p>
      <table class="pr-t"><tr><th>State</th><th>Radar</th><th>What it means here</th></tr>
      ${[EMCON.SILENT, EMCON.PASSIVE, EMCON.RESTRICTED, EMCON.FULL].map(k => EMCON_INFO[k]).map(i => `<tr><td>${i.label}<br><span class="pr-d">${i.short}</span></td><td>${Math.round(i.radarDuty * 100)}%</td><td>${i.desc}</td></tr>`).join('')}
      </table>
      <p>The asymmetry is the whole game: a radar can be heard well beyond the range it can see. A ship that turns its radar on to look for an enemy will usually be heard by him before it finds him.</p>`,
  },
  {
    topic: 'defence',
    title: 'Defending against missiles',
    sub: 'What a ship needs before it can shoot back',
    rule: 'Defense._area and Defense._softKill in src/sim/Defense.js',
    body: () => `
      <p>A ship's missiles engage only what its own picture holds well. In the game a ship will fire at an incoming missile only when that track is:</p>
      <ul>
        <li>at least <b>track quality 3</b>, and updated in the last <b>12 seconds</b>;</li>
        <li>at least <b>15 seconds old</b>: nobody fires at the first return;</li>
        <li>inside 180 km, and closing.</li>
      </ul>
      <p>A ship that is not radiating hears an incoming seeker as a bearing, track quality 0. It knows the missile is coming and from where, and it cannot engage it. Radar has to be on.</p>
      <p>Decoys are automatic: when a missile is within 8.5 km a ship puts a false target about 1.4 km off its beam, at most one every 22 seconds. A missile with a passive seeker is less than half as likely to be drawn off.</p>`,
  },
  {
    topic: 'saturation',
    title: 'Fire-control channels',
    sub: 'Why a raid that arrives together is worse than the same raid spread out',
    rule: 'fire-control channels in Defense._area, src/sim/Defense.js',
    body: () => `
      <p>Each ship can guide a fixed number of interceptors at once: its fire-control channels. A channel is busy for the whole engagement: the flight out, the intercept, and then about <b>13 seconds</b> to see whether the target died, before it can take another.</p>
      <p>So the number of missiles a ship can deal with depends on time as much as on magazines. A raid spread over ten minutes is a queue the channels can work through. The same raid arriving inside a minute or two is more than the channels can take, and the rest get through to the decoys and the guns.</p>`,
  },
];

export function principle(topic) {
  return PRINCIPLES.find(p => p.topic === topic) || null;
}
