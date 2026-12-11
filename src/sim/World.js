import { newLedger, noteLaunch, noteForecast, noteDefenceKill, noteFirstContact, sweep as sweepLedger, salvoResult } from './Ledger.js';
import { SIDE, EMCON, ROE, DOMAIN, IDENT, clamp, NM, KNOT, Rng, WEAPONS_QUALITY_TQ, tqFromSigma } from './constants.js';
import { Unit, resetUnitIds } from './Unit.js';
import { TrackTable, resetTrackIds } from './Tracks.js';
import { SensorSystem } from './Sensors.js';
import { OrdnanceSystem, resetOrdnanceIds } from './Ordnance.js';
import { DefenseSystem } from './Defense.js';
import { RedCommander, BlueAutonomy } from './AI.js';
import { weapon } from './weapons.db.js';
import { platform } from './platforms.db.js';
import { FlightDeck, FRAME, loadout } from './FlightDeck.js';
import { Sonobuoy } from './Sonobuoy.js';
import { SignalSystem, reloadableAtSea, missileFraction, resetSignalIds } from './Signals.js';
import { WeatherSystem } from './Weather.js';

/**
 * The simulation world. Owns everything that is TRUE; the track tables own
 * everything that is merely BELIEVED. Keeping those two apart is what makes fog
 * of war a mechanic instead of a UI filter.
 */
/**
 * The simulation's one step size, in seconds of game time.
 *
 * The world used to be advanced by whatever the last frame took, cut into pieces of at most half
 * a second, so the same sortie came out differently on a fast machine and a slow one, and at 4x
 * and at 64x. A review against other games in the genre listed this first among the things that
 * made "the same fight again" impossible. Every step is now exactly this long, whatever the frame
 * rate and whatever the time compression; compression only changes how many are run per frame.
 *
 * A thirtieth of a second is the largest step that still looks continuous at 1x without the view
 * having to interpolate, and at 64x costs about five milliseconds a frame (measured).
 */
export const SIM_STEP = 1 / 30;

/** Fixed steps between runs of the mission's tests: half a second of game time. */
const MISSION_EVERY = 15;

const clockMs = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());

/** Mix a stream name into a seed, so each system draws from its own repeatable sequence. */
function mixSeed(seed, name) {
  let h = (seed >>> 0) ^ 0x9e3779b9;
  for (let i = 0; i < name.length; i++) { h ^= name.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d) >>> 0; h ^= h >>> 12;
  return (h >>> 0) || 1;
}

export class World {
  constructor(scenario) {
    this.scenario = scenario;
    // Numbering starts again with each world, so the same sortie gives the same track, weapon
    // and signal numbers. The counters were shared by every world built in the page.
    resetUnitIds(); resetTrackIds(); resetOrdnanceIds(); resetSignalIds();
    this.seed = (scenario.seed || 20260825) >>> 0;
    this.tick = 0;            // fixed steps taken
    this._owed = 0;           // game time asked for and not yet simulated
    this.time = 0;
    this.units = [];
    this.weapons = [];
    this.tables = {
      [SIDE.BLUE]: new TrackTable(SIDE.BLUE),
      [SIDE.RED]: new TrackTable(SIDE.RED),
    };
    this.comms = [];
    this.buoys = [];
    this._buoyN = 0;
    this.rng = new Rng(scenario.seed || 20260825);

    this.weather = {
      seaState: scenario.seaState ?? 3,
      windDir: scenario.windDir ?? 2.4,
      windSpeed: 9,
      visFactor: 1.0,
      radarFactor: 1.0,
      acousticFactor: 1.0,
      czRange: 55000,
      // Depth of the thermocline, and how sharp it is. See layerFactor().
      layerDepth: 85,
      layerStrength: 1.0,
      name: 'MODERATE SEA — GOOD VISIBILITY',
    };
    this._applyWeather();

    this.sensors = new SensorSystem(this);
    this.ordnance = new OrdnanceSystem(this);
    this.defense = new DefenseSystem(this);
    this.red = new RedCommander(this);
    this.blueAuto = new BlueAutonomy(this);

    this._sensorAccum = 0;
    this.blueStrikeDetected = false;
    this.stats = {
      blueLosses: [], redLosses: [], neutralLosses: [],
      asmFired: 0, asmHit: 0, samFired: 0, samHit: 0,
      redAsmFired: 0, redAsmLeakers: 0,
      timeToFirstWeaponsQuality: null,
      emconViolations: 0,
      /*
       * The watch, as it will be remembered. A short ledger of the handful of
       * things that actually turned the engagement — first contact, the shot,
       * the hit, the loss — so the debrief can show a player what happened
       * rather than only what it added up to. Ranked, and capped, because a
       * two-hour action produces thousands of events and about eight moments.
       */
      moments: [],
      // Round by round, salvo by salvo, first contact by first contact: see Ledger.js.
      ledger: newLedger(),
    };
    this.listeners = [];
    this.paused = false;
    this.startedAt = 0;
    this.signals = new SignalSystem(this);
    this.weatherSys = new WeatherSystem(this);
  }

  on(fn) { this.listeners.push(fn); }
  emit(ev) { for (const f of this.listeners) f(ev); }

  /**
   * Record a moment for the after-action. `rank` is how much it mattered, so
   * the debrief can show the top of a busy watch rather than the start of it.
   */
  moment(rank, text) {
    const m = this.stats.moments;
    m.push({ t: this.time - this.startedAt, rank, text });
    // A hard cap. If a long action overflows it, drop the least important
    // half rather than the oldest — the opening contact still matters at 21:00.
    if (m.length > 240) {
      m.sort((x, y) => y.rank - x.rank || x.t - y.t);
      m.length = 120;
      m.sort((x, y) => x.t - y.t);
    }
  }

  picture(side) { return this.tables[side]; }

  add(unit) { unit.rng = this._damageRng || (this._damageRng = this.stream('damage')); this.units.push(unit); return unit; }

  /** A random stream of its own for one system, derived from the sortie seed. */
  stream(name) { return new Rng(mixSeed(this.seed, name)); }

  spawn(opts) {
    const u = this.add(new Unit(opts));
    u.world = this;
    if ((u.cls.aircraft || []).length) u.deck = new FlightDeck(u);
    // What an air wing arms from: the ship's aviation magazine, which no launcher of hers fires.
    for (const [k, v] of Object.entries(u.cls.airStores || {})) { u.mags[k] = v; u.magsMax[k] = v; }
    return u;
  }

  byId(id) { return this.units.find(u => u.id === id); }

  get blue() { return this.units.filter(u => u.alive && u.side === SIDE.BLUE); }
  get redUnits() { return this.units.filter(u => u.alive && u.side === SIDE.RED); }

  _applyWeather() {
    const w = this.weather;
    const ss = w.seaState;
    w.visFactor = clamp(1.25 - ss * 0.11, 0.35, 1.25);
    w.radarFactor = clamp(1.05 - ss * 0.045, 0.6, 1.05);
    // A rough sea is a wall of noise: passive sonar ranges collapse.
    w.acousticFactor = clamp(1.25 - ss * 0.13, 0.4, 1.25);
    /*
     * The layer. A rough sea mixes the top of the water column, which pushes
     * the boundary deeper and blunts it; a calm sunlit sea leaves a shallow,
     * knife-sharp one. So heavy weather is bad for passive sonar in general and
     * simultaneously takes away the submarine's best hiding place — which is
     * the sort of trade this game should be making the player think about.
     */
    w.layerDepth = clamp(45 + ss * 17, 40, 150);
    w.layerStrength = clamp(1.25 - ss * 0.14, 0.35, 1.25);
    w.windSpeed = 3 + ss * 3.1;
    w.name = ss <= 2 ? 'CALM — EXCELLENT VISIBILITY'
      : ss <= 3 ? 'MODERATE SEA — GOOD VISIBILITY'
        : ss <= 4 ? 'ROUGH SEA — REDUCED SONAR' : 'HEAVY SEA — DEGRADED SENSORS';
  }

  setSeaState(ss) { this.weather.seaState = clamp(ss, 0, 6); this._applyWeather(); }

  /**
   * Advance the simulation. dt is REAL seconds; scale is the time-compression
   * factor. Kinematics are subdivided so a 64x step never lets a Mach 4 missile
   * teleport through a ship.
   */
  step(dtReal, scale, budgetMs = 0) {
    if (this.paused) return;
    // Game time is owed, then paid off in whole steps of SIM_STEP. What is left over (less than
    // one step) carries to the next call, so nothing is lost and nothing is rounded.
    // Never owe more than 8 s at once: a tab that stalls does not fast-forward when it wakes.
    // The mission's tests run once before the first step, always, so that whether they have
    // been run at time zero does not depend on how long the first frame happened to be.
    if (this.tick === 0 && this.mission) this.mission.step();
    this._owed = Math.min(this._owed + dtReal * scale, 8 + SIM_STEP);
    const t0 = budgetMs ? clockMs() : 0;
    let n = 0;
    while (this._owed >= SIM_STEP) {
      this._owed -= SIM_STEP;
      this._substep(SIM_STEP);
      this.tick++;
      // The mission's objective and outcome tests, twice a game second, on the same fixed beat.
      if (this.tick % MISSION_EVERY === 0) {
        this._watchRaid();
        if (this.mission) this.mission.tick();
      }
      // A frame that cannot afford every step it owes runs fewer and forgets the rest: the game
      // slows a little at the highest compression on a slow machine, and the result is the same.
      if (budgetMs && (++n & 7) === 0 && clockMs() - t0 > budgetMs) { this._owed = Math.min(this._owed, SIM_STEP); break; }
    }
  }

  _substep(dt) {
    this.time += dt;
    const now = this.time;

    for (const u of this.units) {
      u._wasRadiating = u.radiating;
      if (u.alive) u.step(dt, this);
    }
    this.ordnance.step(dt, now);
    this.defense.step(dt, now);
    for (const u of this.units) {
      if (u.alive && u.deck) u.deck.step(dt, now, this);
    }
    this.signals.step(dt);
    this.weatherSys.step(dt);
    this._detachedTasks(now);

    // Buoys run out of battery. A barrier laid an hour ago is not a barrier.
    if (this.buoys.length) {
      for (let i = this.buoys.length - 1; i >= 0; i--) {
        const b = this.buoys[i];
        if (now >= b.expiresAt) { b.alive = false; this.buoys.splice(i, 1); }
      }
    }

    // Sensors are expensive and slow-moving: run them on a 2-second cadence.
    this._sensorAccum += dt;
    if (this._sensorAccum >= 2) {
      const sdt = this._sensorAccum;
      this._sensorAccum = 0;
      this.sensors.run(sdt, now);
    }
    for (const side of [SIDE.BLUE, SIDE.RED]) this.tables[side].step(dt, now);

    /*
     * Time to a weapons-quality track. This stat was declared, scored and
     * written into the after-action text, and nothing ever assigned it — so
     * every debrief ever shown told the player they never developed one, and
     * the score line for it never fired. It is the single number this game is
     * about: detection is not targeting.
     */
    if (this.stats.timeToFirstWeaponsQuality === null) {
      for (const t of this.tables[SIDE.BLUE].tracks.values()) {
        // Surface and subsurface only. A radar fix on an inbound bomber is
        // free and instantaneous, and counting it would report "two seconds to
        // weapons quality" on a watch where the enemy surface group was never
        // localised at all — which is the opposite of what this measures.
        if (!t.weaponsQuality || t.truthRef?.side !== SIDE.RED) continue;
        if (t.domain !== DOMAIN.SURFACE && t.domain !== DOMAIN.SUBSURFACE) continue;
        this.stats.timeToFirstWeaponsQuality = now - this.startedAt;
        this.moment(8, `Weapons-quality track on ${t.id} — ${t.classification.toLowerCase()}.`);
        break;
      }
    }

    this.red.step(dt, now);
    this.blueAuto.step(dt, now);

    this._friendlyPicture(now);
    this._drainEvents(now);
    this._reap(now);
  }

  /**
   * Friendly units are on the link, so their positions are known exactly — until
   * a unit goes EMCON silent, at which point the rest of the force is navigating
   * on its last reported position too.
   */
  _friendlyPicture(now) {
    for (const side of [SIDE.BLUE, SIDE.RED]) {
      const table = this.tables[side];
      for (const u of this.units) {
        if (!u.alive || u.side !== side) continue;
        const t = table.ensure(u, now);
        if (u.linkTx || u.emcon === EMCON.PASSIVE || u.emcon === EMCON.RESTRICTED || u.emcon === EMCON.FULL) {
          t.x = u.x; t.z = u.z; t.vx = Math.sin(u.heading) * u.speed; t.vz = Math.cos(u.heading) * u.speed;
          t.alt = u.alt; t.sigma = 25; t.tq = 6; t.lastUpdate = now;
          t.P[0] = 625; t.P[5] = 625;
          t.lastReport = now;
        } else {
          /*
           * DEAD RECKONING, not filter decay.
           *
           * A unit under EMCON silence used to be left to coast on its Kalman
           * estimate, which coasts toward nothing in particular: measured 88 km
           * of error after five minutes silent and 211 km after fifteen, and
           * then the symbol SNAPPED back to truth the moment the unit rejoined
           * the link. Ordering a silent aircraft to search an area puts it back
           * on the link, so the snap landed exactly on the order — reported as
           * "I ordered it to search an area and it just jumped there".
           *
           * Nobody loses their own aircraft by two hundred kilometres. A silent
           * consort is not an unknown contact: the force knows the course and
           * speed it was ordered to hold, and that is what dead reckoning is.
           * So the position stays good and only the CONFIDENCE decays, which
           * shows as a growing ellipse — the honest cost of going quiet —
           * instead of a symbol wandering off the plot.
           */
          t.x = u.x; t.z = u.z;
          t.vx = Math.sin(u.heading) * u.speed; t.vz = Math.cos(u.heading) * u.speed;
          t.alt = u.alt;
          t.lastUpdate = now;
          const stale = now - (t.lastReport ?? now);
          const err = Math.min(3500, 90 + stale * 1.2);
          t.sigma = err;
          t.P[0] = err * err; t.P[5] = err * err;
          t.tq = tqFromSigma(err);
        }
        t.measured = true;
        t.identity = IDENT.FRIEND;
        t.identityLocked = true;
        t.classification = u.cls.display;
        t.label = u.name;
        t.own = true;
        t.faded = false;
      }
    }
  }

  _drainEvents(now) {
    for (const e of this.sensors.drain()) this._onSensorEvent(e, now);
    for (const e of this.ordnance.drain()) this._onOrdnanceEvent(e, now);
    for (const e of this.defense.drain()) this._onDefenseEvent(e, now);
    // After the events, so each finished round already carries what stopped it or what it hit.
    this._closeSalvos(now);
  }

  _onSensorEvent(e, now) {
    const t = e.track;
    if (e.kind === 'NEW_CONTACT') noteFirstContact(this, e, now);   // both sides, for the debrief
    if (e.unit && e.unit.side !== SIDE.BLUE) return;   // the player only hears his own net
    if (e.kind === 'NEW_CONTACT') {
      if (t.identity === IDENT.FRIEND) return;
      const brg = e.unit ? Math.round((((Math.atan2(t.x - e.unit.x, t.z - e.unit.z) * 180 / Math.PI) + 360) % 360)) : 0;
      this.comms.push({
        t: now, from: e.unit.name, priority: t.identity === IDENT.HOSTILE ? 'PRIORITY' : 'ROUTINE',
        text: `New contact ${t.id} — ${t.classification.toLowerCase()} bearing ${String(brg).padStart(3, '0')}${t.fingerprint ? `, emitter ${t.fingerprint}` : ''}.`,
        trackId: t.id,
      });
      this.emit({ type: 'CONTACT', track: t, unit: e.unit, source: e.source });
      if (!this._firstContact && t.identity !== IDENT.FRIEND) {
        this._firstContact = true;
        this.moment(6, `First contact — ${t.classification.toLowerCase()} bearing ${String(brg).padStart(3, '0')}, held by ${e.unit.name}.`);
      }
    } else if (e.kind === 'ILLUM' || e.kind === 'SEEKER' || e.kind === 'TORPEDO') {
      this.comms.push({ t: now, from: e.unit.name, priority: 'FLASH', text: e.text, trackId: t?.id });
      this.emit({ type: e.kind, track: t, unit: e.unit });
    }
  }

  _onOrdnanceEvent(e, now) {
    const o = e.ord;
    if (e.kind === 'LAUNCH') {
      noteLaunch(this, o, e.shooter, now);
      if (o.category === 'ASM') {
        if (o.side === SIDE.BLUE) this.stats.asmFired++;
        else this.stats.redAsmFired++;
      }
      if (o.category === 'SAM') this.stats.samFired++;
      this.emit({ type: 'LAUNCH', ord: o, unit: e.shooter });
      if (o.category === 'ASM' && o.side === SIDE.BLUE && !this._firstShot) {
        this._firstShot = true;
        this.moment(7, `First anti-ship missile away — ${o.def.name} from ${e.shooter ? e.shooter.name : 'the task force'}.`);
      }
    } else if (e.kind === 'HIT') {
      const tgt = e.target;
      // Remember whose weapon did it. Without this the debrief cannot tell a
      // neutral the player shot from a neutral the enemy shot, and scored the
      // player for both — which is not merely unfair, it teaches the wrong thing
      // about a mechanic (seekers taking the biggest return) that is doing
      // exactly what it should.
      tgt._lastHitBy = o.side;
      // And which weapon, from whom: the debrief's account of a loss names its cause.
      tgt._lastHitWith = o.def.name;
      tgt._lastHitFrom = o.shooter ? o.shooter.name : null;
      o._victim = tgt.side === SIDE.NEUTRAL ? `neutral ${tgt.name}` : tgt.name;
      if (o.category === 'ASM' && o.side === SIDE.BLUE) this.stats.asmHit++;
      this.emit({ type: 'HIT', ord: o, target: tgt, x: e.x, z: e.z, killed: e.killed, torpedo: e.torpedo });
      const isBlue = tgt.side === SIDE.BLUE;
      this.comms.push({
        t: now, from: isBlue ? tgt.name : 'TF-44 OPS', priority: 'FLASH',
        text: isBlue
          ? `WE ARE HIT. ${e.torpedo ? 'Torpedo' : 'Missile'} impact${e.killed ? ' — abandoning ship' : `, ${Math.round((tgt.hp / tgt.maxHp) * 100)} percent combat capability remaining`}.`
          : `${e.torpedo ? 'Torpedo' : 'Missile'} impact on ${tgt.side === SIDE.NEUTRAL ? 'NEUTRAL VESSEL' : tgt.name}${e.killed ? ' — target destroyed' : ''}.`,
      });
      if (tgt.side === SIDE.NEUTRAL) {
        this.emit({ type: 'NEUTRAL_HIT', target: tgt });
        this.moment(o.side === SIDE.BLUE ? 10 : 6,
          o.side === SIDE.BLUE
            ? `Our ${o.def.name} struck the neutral ${tgt.name}.`
            : `A hostile round struck the neutral ${tgt.name}.`);
      } else if (isBlue && (tgt.alive || e.killed)) {
        this.moment(e.killed ? 9 : 7,
          e.killed ? `${tgt.name} lost.`
            : `${tgt.name} hit — ${Math.round((tgt.hp / tgt.maxHp) * 100)} percent capability remaining.`);
      } else if (e.killed) {
        this.moment(8, `${tgt.name} destroyed — ${tgt.cls.display}.`);
      }
    } else if (e.kind === 'MISS') {
      if (o.side === SIDE.BLUE) {
        this.comms.push({ t: now, from: 'WEAPONS', priority: 'ROUTINE', text: `${o.def.name} ${o.id}: ${e.reason.toLowerCase()}. Round expended.` });
      }
      this.emit({ type: 'MISS', ord: o });
    } else if (e.kind === 'ACQUIRE') {
      this.emit({ type: 'ACQUIRE', ord: o, target: e.target });
      if (o.side === SIDE.RED && e.target.side === SIDE.BLUE) this.stats.redAsmLeakers++;
    } else if (e.kind === 'SEEKER_ON') {
      this.emit({ type: 'SEEKER_ON', ord: o });
    } else if (e.kind === 'INTERCEPT') {
      this.emit({ type: 'INTERCEPT', ord: o, target: e.target, success: e.success, x: e.x, z: e.z, alt: e.alt });
      if (e.success && o.side === SIDE.BLUE) this.stats.samHit++;
      if (e.success) {
        noteDefenceKill(this, o);
        if (e.target) e.target._stoppedBy = `${o.def.name} from ${o.shooter ? o.shooter.name : 'unknown'}`;
        // An aircraft brought down by a missile raises no HIT, so its cause is noted here.
        if (e.target && typeof e.target.applyDamage === 'function') {
          e.target._lastHitBy = o.side;
          e.target._lastHitWith = o.def.name;
          e.target._lastHitFrom = o.shooter ? o.shooter.name : null;
        }
      }
    } else if (e.kind === 'DECOYED') {
      this.emit({ type: 'DECOYED', ord: o });
    }
  }

  _onDefenseEvent(e, now) {
    if (e.kind === 'SAM_LAUNCH') {
      this.emit({ type: 'LAUNCH', ord: e.ord, unit: e.unit });
      if (e.unit.side === SIDE.BLUE && now - (this._lastSamCall || -99) > 6) {
        this._lastSamCall = now;
        this.comms.push({ t: now, from: e.unit.name, priority: 'FLASH', text: `Engaging inbound — birds away.` });
      }
    } else if (e.kind === 'CIWS_KILL') {
      if (e.ord) e.ord._stoppedBy = `close-in guns of ${e.unit.name}`;
      this.emit({ type: 'CIWS_KILL', ord: e.ord, x: e.x, z: e.z, alt: e.alt, unit: e.unit });
    } else if (e.kind === 'CIWS_FIRE') {
      this.emit({ type: 'CIWS_FIRE', unit: e.unit, ord: e.ord });
    } else if (e.kind === 'DECOY') {
      this.emit({ type: 'DECOY', unit: e.unit, x: e.x, z: e.z });
      if (e.unit.side === SIDE.BLUE) {
        this.comms.push({ t: now, from: e.unit.name, priority: 'PRIORITY', text: `Launching decoys, coming hard to starboard.` });
      }
    } else if (e.kind === 'ASW_LAUNCH') {
      this.emit({ type: 'LAUNCH', ord: e.ord, unit: e.unit });
      // Named for what went: every launch used to be "ASROC away", a helicopter's dropped
      // torpedo included, and an enemy escort's launches were read out on our own circuit.
      if (e.unit.side === SIDE.BLUE) {
        const what = e.ord.def?.rocketThrown ? 'ASROC away' : e.unit.isAir ? 'Torpedo dropped' : 'Torpedo away';
        this.comms.push({ t: now, from: e.unit.name, priority: 'PRIORITY', text: `${what} on ${e.track.id}.` });
      }
    }
  }

  /**
   * A destroyed contact stops being a contact.
   *
   * Nothing used to clear a track when its truth died: the symbol simply
   * stopped being updated, so it sat on the plot at full quality for about two
   * minutes and then decayed out over another ten — all while the comms channel
   * had already reported "confirmed kill". The player was told it was dead and
   * shown that it wasn't.
   *
   * The track is dropped only for a side that was actually HOLDING it when it
   * died. A kill you had no sensor on does not quietly confirm itself, and a
   * stale track on something that sank an hour ago is a real and useful mistake
   * to be able to make — it just should not be the normal case for a target you
   * were watching at the moment it blew up.
   */
  _dropTracksOn(u, now) {
    for (const side of [SIDE.BLUE, SIDE.RED]) {
      const table = this.tables[side];
      const t = table.find(u.id);
      if (!t || t.own) continue;
      // Held means: we had it, and it had not already gone stale on us.
      const held = !t.faded && (now - t.lastUpdate) < 180;
      if (!held) continue;
      table.remove(u.id);
      if (side === SIDE.BLUE) {
        this.comms.push({
          t: now, from: 'TF-44 OPS', priority: 'ROUTINE',
          text: `${t.id} drops from the plot — target destroyed.`,
        });
      }
    }
  }

  _reap(now) {
    for (const u of this.units) {
      if (u.alive || u._reaped) continue;
      u._reaped = true;
      u.sunkAt = now;
      if (u.despawned) continue;
      const list = u.side === SIDE.BLUE ? this.stats.blueLosses
        : u.side === SIDE.RED ? this.stats.redLosses : this.stats.neutralLosses;
      list.push({
        id: u.id, name: u.name, cls: u.cls.display, t: now, by: u._lastHitBy || 'UNKNOWN',
        weapon: u._lastHitWith || null, from: u._lastHitFrom || null,
      });
      this._dropTracksOn(u, now);
      this.emit({ type: 'SUNK', unit: u });
      if (u.side === SIDE.BLUE) {
        this.comms.push({ t: now, from: 'TF-44 OPS', priority: 'FLASH', text: `${u.name} is lost. All hands, search and rescue.` });
      } else if (u.side === SIDE.RED) {
        this.comms.push({ t: now, from: 'TF-44 OPS', priority: 'PRIORITY', text: `Splash ${u.name} — ${u.cls.display}. Confirmed kill.` });
      } else {
        const ours = u._lastHitBy === SIDE.BLUE;
        this.comms.push({
          t: now, from: 'TF-44 OPS', priority: 'FLASH',
          text: ours
            ? `NEUTRAL VESSEL ${u.name} DESTROYED BY OUR ORDNANCE. Log the position. There will be an inquiry.`
            : `${u.name} has been sunk by a ${this.scenario.lex.ADJ} anti-ship missile. She was a merchant on a declared route. Their seekers are taking the biggest return in the basket and they do not appear to care.`,
        });
      }
    }
  }

  /**
   * Close the books on weapons that have finished, and say how each of our salvos ended.
   *
   * One line when the last round of a salvo is gone. The net used to carry a line per round
   * ("round expended"), so the result of a twelve-round salvo was twelve lines spread over
   * several minutes that nobody added up. What is reported is what the firing ship would know:
   * impacts, rounds that searched and found nothing, and rounds that stopped answering. Which
   * defence stopped them is in the debrief, where the other side's account is available.
   */
  _closeSalvos(now) {
    for (const id of sweepLedger(this, now)) {
      const s = this.stats.ledger.salvos[id];
      if (!s || s.side !== SIDE.BLUE) continue;
      const r = salvoResult(this, id);
      const lost = r.shotDown + r.guns + r.decoyed + r.spent;
      const parts = [`${r.hit} ${r.hit === 1 ? 'impact' : 'impacts'}`];
      if (r.noAcq) parts.push(`${r.noAcq} searched and found nothing`);
      if (lost) parts.push(`${lost} lost in flight`);
      this.comms.push({
        t: now, from: 'TF-44 WEAPONS', priority: r.hit ? 'PRIORITY' : 'ROUTINE',
        text: `Salvo complete: ${r.n} × ${r.mixed ? 'mixed weapons' : s.w} on ${s.tgt || 'the aim point'} — ${parts.join(', ')}.`
          + (s.forecast ? ` Forecast was ${s.forecast.hits.toFixed(1)}.` : ''),
        trackId: s.tgt || undefined,
      });
      this.emit({ type: 'SALVO_DONE', salvoId: id, result: r, salvo: s });
    }
  }

  /** The forecast the firing panel showed, kept beside the salvo it was shown for. */
  noteForecast(salvoId, forecast) { noteForecast(this, salvoId, forecast); }

  notifyRedStrike(shooter, count, wid, now) {
    // Kept for the record of the sortie. The player's raid warning no longer comes from here:
    // it comes from _watchRaid, when their own picture holds something inbound.
    this.emit({ type: 'RED_STRIKE', shooter, count, wid });
  }

  /**
   * Hostile missiles and torpedoes that a side's picture holds at this moment.
   *
   * The same test the plot uses to decide whether to draw a hostile round (TacticalOverlay
   * _drawOrdnance), so the warning, the phase and the plot can never disagree about a raid.
   */
  heldInbound(side = SIDE.BLUE) {
    const out = { missiles: 0, torpedoes: 0 };
    const table = this.picture(side);
    if (!table) return out;
    const now = this.time;
    for (const o of this.weapons) {
      if (!o.alive || o.side === side) continue;
      if (o.category !== 'ASM' && o.category !== 'TORPEDO') continue;
      const t = table.find(o.id);
      if (!t || t.faded || now - t.lastUpdate >= 25) continue;
      if (o.category === 'ASM') out.missiles++; else out.torpedoes++;
    }
    return out;
  }

  /**
   * For each inbound missile or torpedo a side's picture holds: how long until it reaches the
   * nearest ship of that side, worked from the track's own position and speed (not the round's
   * true ones). Returns a Map from the weapon's id to { eta, target, rough }; `rough` is set
   * when the track has no speed yet and a typical one was assumed.
   */
  heldInboundEta(side = SIDE.BLUE) {
    const out = new Map();
    const table = this.picture(side);
    if (!table) return out;
    const now = this.time;
    const ships = this.units.filter(u => u.alive && u.side === side && !u.isAir);
    if (!ships.length) return out;
    for (const o of this.weapons) {
      if (!o.alive || o.side === side) continue;
      if (o.category !== 'ASM' && o.category !== 'TORPEDO') continue;
      const t = table.find(o.id);
      if (!t || t.faded || now - t.lastUpdate >= 25) continue;
      let best = null, bestD = Infinity;
      for (const u of ships) {
        const d = Math.hypot(u.x - t.x, u.z - t.z);
        if (d < bestD) { bestD = d; best = u; }
      }
      const rough = !(t.speedEst > 5);
      const speed = rough ? (o.category === 'TORPEDO' ? 25 : 270) : t.speedEst;
      out.set(o.id, { eta: bestD / speed, target: best, rough, trackId: t.id });
    }
    return out;
  }

  /**
   * The raid warning, raised by the player's own picture.
   *
   * It used to be raised by the opposing commander's launch order, with the exact count, at the
   * moment of firing and at any range, while the plot (which only draws what is held) stayed
   * empty. Now the warning is raised when the picture first holds something inbound, says how
   * many it holds, and says so again when that number has grown a good deal. A force that is
   * not looking gets no warning until something of its own detects the raid.
   */
  _watchRaid() {
    const r = this.raid || (this.raid = { held: 0, told: 0, lastHeldAt: -1e9 });
    const n = this.heldInbound(SIDE.BLUE).missiles;
    r.held = n;
    if (n > 0) {
      r.lastHeldAt = this.time;
      if (r.told === 0) { r.told = n; this.emit({ type: 'RAID_HELD', count: n, first: true }); }
      else if (n >= r.told + 4 && n >= r.told * 1.5) { r.told = n; this.emit({ type: 'RAID_HELD', count: n, first: false }); }
    } else if (r.told && this.time - r.lastHeldAt > 60) {
      r.told = 0;                       // nothing held for a minute: the next one is a new raid
    }
  }

  // ─────────────────────────── player command API ───────────────────────────

  /** Fire a salvo at a track. Returns { fired, reason }. */
  engage(shooters, track, weaponId, count, opts = {}) {
    if (!track) return { fired: 0, reason: 'no track designated' };
    const def = weapon(weaponId);
    let fired = 0;
    const now = this.time;
    // Coordinated time on top: every round in the salvo arrives together, so the
    // defender has to solve all of them at once instead of one at a time.
    let tot = 0;
    for (const s of shooters) {
      const d = Math.hypot(track.x - s.x, track.z - s.z);
      tot = Math.max(tot, d / def.speed);
    }
    // A caller that is splitting one raid across several ships passes the raid's
    // shared arrival time in; only fall back to this ship's own flight time when
    // nobody has coordinated it.
    const arrival = opts.timeOnTop || (now + tot + 45);
    // Unique per call: two salvos ordered in the same second, at different targets, used to share an
    // id and were reported as one ("32 x NSM on T027" for sixteen at each of two ships).
    this._salvoSeq = (this._salvoSeq || 0) + 1;
    const salvoId = `BLUE-${Math.floor(now)}-${this._salvoSeq}`;
    for (const s of shooters) {
      if (!s.alive) continue;
      const d = Math.hypot(track.x - s.x, track.z - s.z);
      if (d > def.range * 0.95) continue;
      const n = Math.min(count, s.ammo(weaponId));
      for (let i = 0; i < n; i++) {
        const o = this.ordnance.fire(s, weaponId, track, {
          salvoId,
          timeOnTop: opts.coordinated === false ? null : arrival,
          seekerActivateRange: opts.seekerActivateRange,
        });
        if (o) fired++;
      }
    }
    if (fired) {
      this.comms.push({
        t: now, from: 'TF-44 WEAPONS', priority: 'PRIORITY',
        text: `${fired} × ${def.name} away on ${track.id}. Time of flight ${Math.round(tot / 60)} minutes. Track quality at launch: TQ${track.tq}.`,
      });
      this.blueStrikeDetected = true;
    }
    return { fired, salvoId: fired ? salvoId : null, reason: fired ? null : 'out of range or magazine empty' };
  }

  /**
   * Relieve an aircraft that has landed.
   *
   * A maritime patrol station is not one sortie, it is a rotation: the squadron
   * launches a relief before the aircraft on station reaches bingo. Modelling a
   * single sortie meant the task force permanently lost its eyes five hours in,
   * which is not how anybody operates and made the back half of the mission a
   * fight the player could not see.
   */
  relieveOnStation(u) {
    if (!u || u._relieved) return null;
    u._relieved = true;
    const base = this.scenario.blueAirbase;
    const n = (this._reliefCount = (this._reliefCount || 0) + 1);
    const relief = this.spawn({
      className: u.className, side: u.side,
      id: `${u.id}-R${n}`,
      name: `${u.name.replace(/ \d+$/, '')} ${70 + n}`,
      x: base.x + 20000, z: base.z + 20000,
      heading: Math.atan2(u.x - base.x, u.z - base.z),
      alt: u.cls.cruiseAlt, emcon: u.emcon, roe: u.ordered.roe,
    });
    // Send the relief to whatever station its predecessor was holding.
    if (u.patrol && u.patrol.type === 'ORBIT') relief.setOrbit(u.patrol.x, u.patrol.z, u.patrol.radius);
    else relief.orderWaypoint(u.x, u.z, { speed: relief.cls.cruiseSpeed, alt: relief.cls.cruiseAlt });
    this.comms.push({
      t: this.time, from: 'TF-44 OPS', priority: 'ROUTINE',
      text: `${u.name} is down safe. ${relief.name} launched to relieve on station — she will be up in about ${Math.round(Math.hypot(u.x - base.x, u.z - base.z) / relief.cls.cruiseSpeed / 60)} minutes.`,
    });
    return relief;
  }

  /**
   * Ships sent away from the screen on a signal — replenishment, a prosecution,
   * a rescue — come back when the job is done. Without this the player pays for
   * every "yes" forever, which makes the only safe answer "no" and kills the
   * whole point of asking.
   */
  _detachedTasks(now) {
    const win = this.signals.standing.emconWindow;
    for (const u of this.units) {
      if (!u.alive || u.side !== SIDE.BLUE) continue;
      if (win && !win.violated && u.radiating) {
        win.violated = true;
        this.comms.push({
          t: now, from: 'TF-44 TAO', priority: 'FLASH',
          text: `${u.name} is radiating inside the quiet window. We have just burned the collection pass.`,
        });
      }
      if (u._rasUntil && now > u._rasUntil) {
        u._rasUntil = null;
        // Only what can be passed across alongside, and only if the supply ship is still there
        // to pass it. See reloadableAtSea: missiles and torpedoes fired are gone for the sortie.
        const supply = this.units.find(x => x.alive && x.side === SIDE.BLUE && x.cls.softHvu);
        const alongside = supply && Math.hypot(supply.x - u.x, supply.z - u.z) < 6000;
        if (alongside) {
          for (const k in u.magsMax) if (reloadableAtSea(k)) u.mags[k] = u.magsMax[k];
          if (u.cls.endurance) u.fuel = u.cls.endurance;
        }
        this.rejoinScreen?.(u);
        this.comms.push({
          t: now, from: u.name, priority: 'ROUTINE',
          text: alongside
            ? 'Replenishment complete: decoys, gun rounds and sonobuoys topped up. No missiles taken on; cells are reloaded in port. Rejoining the screen.'
            : supply ? `Could not get alongside ${supply.name} in the time. Nothing taken on. Rejoining the screen.`
              : 'The supply ship is gone. Nothing taken on. Rejoining the screen.',
        });
      }
      // Said once per ship, the first time a missile magazine runs low: there is no more coming.
      if (!u._magWarned && !u.isAir && !u.isSub && u.cls.weapons && missileFraction(u) < 0.34) {
        u._magWarned = true;
        this.comms.push({
          t: now, from: u.name, priority: 'PRIORITY',
          text: `Down to ${Math.round(missileFraction(u) * 100)} percent on our lowest missile magazine. They cannot be reloaded at sea: what is left is what we have for the rest of this operation.`,
        });
      }
      if (u._prosecuting && now > u._prosecuting) {
        u._prosecuting = null;
        u.ordered.emcon = EMCON.PASSIVE;
        this.rejoinScreen?.(u);
        this.comms.push({ t: now, from: u.name, priority: 'ROUTINE', text: 'Datum is cold. Breaking off and rejoining the screen.' });
      }
      if (u._shoulderUntil && now > u._shoulderUntil) {
        u._shoulderUntil = null;
        this.rejoinScreen?.(u);
        this.comms.push({ t: now, from: u.name, priority: 'ROUTINE', text: 'He has altered clear. Rejoining the screen.' });
      }
      if (u._sarUntil && now > u._sarUntil) {
        u._sarUntil = null;
        this.rejoinScreen?.(u);
        this.comms.push({ t: now, from: u.name, priority: 'ROUTINE', text: 'Survivors are aboard and stable. Rejoining the screen.' });
      }
    }
  }

  /** Put a detached escort back on a screening station around the guide. */
  rejoinScreen(u) {
    const g = this.blueGuide;
    if (!g || !u || !u.alive) return;
    const peers = this.units.filter(x => x.alive && x.side === SIDE.BLUE && !x.isAir && !x.isSub && !x.hvu);
    const i = Math.max(0, peers.indexOf(u));
    const slots = [[35, 11000], [-35, 11000], [110, 9000], [-110, 9000], [180, 12000], [0, 14000]];
    const s = slots[i % slots.length];
    u.station = { guide: g, relBearing: s[0] * Math.PI / 180, range: s[1] };
    u.waypoints.length = 0; u.patrol = null; u.dip = null;
  }

  /**
   * Drop a sonobuoy from an aircraft. The buoy is a listening post that outlives
   * the aircraft's time on station — which is the whole reason airborne ASW is a
   * search you can actually win.
   */
  dropSonobuoy(u) {
    if (!u || !u.alive || !u.isAir) return null;
    if ((u.mags.SONOBUOY || 0) <= 0) return null;
    u.mags.SONOBUOY -= 1;
    const b = new Sonobuoy(u.side, u.x, u.z, {
      id: `SB${String(++this._buoyN).padStart(2, '0')}`,
      droppedAt: this.time,
      expiresAt: this.time + 3600,
      range: 9000,
    });
    this.buoys.push(b);
    this.emit({ type: 'BUOY', unit: u, buoy: b, x: b.x, z: b.z });
    this.comms.push({
      t: this.time, from: u.name, priority: 'ROUTINE',
      text: `Buoy ${b.id} away. ${u.mags.SONOBUOY} remaining on the rack.`,
    });
    return b;
  }

  /** Launch an embarked aircraft from a parent unit. */
  /**
   * Put an airframe in the air. `ld` is the loadout it was armed with — the
   * airframe's own class carries no weapons, so this is where a Super Hornet
   * finds out whether it is an interceptor or an anti-ship strike.
   */
  /**
   * Put an aircraft that is armed and on deck in the air now, for an order that cannot wait in
   * the catapult queue (a signal answered with "launch the helo"). It goes through the deck, so
   * the frame is marked airborne and its weapons have already come out of the magazine. Signals
   * used to call launchAircraft directly, which made a helicopter out of nothing, armed it for
   * free, and left the ready one on the pad besides; losing it cost the ship nothing.
   * Returns null if nothing is ready.
   */
  launchReady(parent, type) {
    const d = parent?.deck;
    const f = d?.frames.find(x => x.state === FRAME.READY && x.type === type);
    if (!f) return null;
    const u = this.launchAircraft(parent, type, loadout(f.type, f.loadout));
    if (!u) return null;
    f.state = FRAME.AIRBORNE; f.unit = u; u.deckFrame = f;
    this.emit({ type: 'CATSHOT', unit: parent, aircraft: u, t: this.time });
    return u;
  }

  /** Nearest ship to (x, z) with that type armed and on deck. */
  nearestReady(side, type, x, z) {
    return this.units.filter(u => u.alive && u.side === side && !u.isAir && u.deck
        && u.deck.frames.some(f => f.state === FRAME.READY && f.type === type))
      .sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z))[0] || null;
  }

  launchAircraft(parent, type, ld = null) {
    const slot = (parent.cls.aircraft || []).find(a => a.type === type);
    if (!slot) return null;
    const already = this.units.filter(u => u.alive && u.homeBase === parent && u.className === type).length;
    if (already >= slot.count) return null;
    const callsign = this._callsign(parent, type, ld);
    const u = this.spawn({
      className: type, side: parent.side,
      name: callsign,
      x: parent.x + Math.sin(parent.heading) * 400,
      z: parent.z + Math.cos(parent.heading) * 400,
      heading: parent.heading, emcon: EMCON.PASSIVE,
    });
    u.homeBase = parent;
    u.alt = 40;
    u.ordered.alt = u.cls.cruiseAlt;
    if (ld) {
      u.airRole = ld.role;
      u.loadoutId = ld.id;
      // The loadout is the magazine. Overwrite rather than add: the class
      // defines no weapons for a strike fighter on purpose.
      for (const w of ld.weapons) {
        u.mags[w.id] = w.count;
        u.magsMax[w.id] = w.count;
      }
      u.cls = { ...u.cls, weapons: ld.weapons.slice() };
    }
    if (parent.side !== SIDE.BLUE) u.ordered.roe = parent.ordered.roe;
    this._stationOnLaunch(u, parent, ld);
    // The fleet net is the player's: an opposing deck does not announce its launches on it.
    if (parent.side === SIDE.BLUE) {
      this.comms.push({
        t: this.time, from: parent.name, priority: 'ROUTINE',
        text: `${u.name} is airborne${ld ? ` — ${ld.name}` : ''}.`,
      });
    }
    return u;
  }

  /**
   * Put a newly-launched aircraft somewhere sensible.
   *
   * Without this an aircraft came off the catapult with no orders at all and
   * flew the carrier's heading in a straight line until it ran out of fuel —
   * which is not a thing that has ever happened on a flight deck, and it made
   * the whole air wing feel like it needed babysitting from the second it left.
   *
   * A fighter goes to a barrier station between the force and the threat. Early
   * warning goes further out on the same bearing, because that is the whole
   * point of it. A helicopter stays close. Strike aircraft hold overhead and
   * wait to be told where to go, since sending them anywhere before the player
   * has designated a target would just burn the fuel they need to get there.
   */
  _stationOnLaunch(u, parent, ld) {
    const role = ld ? ld.role : null;
    // Threat bearing: toward the nearest thing we hold that is not ours.
    const table = this.picture(parent.side);
    let bx = parent.x + Math.sin(parent.heading) * 1000;
    let bz = parent.z + Math.cos(parent.heading) * 1000;
    let best = Infinity;
    for (const t of (table ? table.list : [])) {
      if (t.faded || t.own) continue;
      if (t.identity === 'FRIEND' || t.identity === 'NEUTRAL') continue;
      const d = Math.hypot(t.x - parent.x, t.z - parent.z);
      if (d < best) { best = d; bx = t.x; bz = t.z; }
    }
    const brg = Math.atan2(bx - parent.x, bz - parent.z);
    const at = (r) => ({ x: parent.x + Math.sin(brg) * r, z: parent.z + Math.cos(brg) * r });

    // A strike released by the flag is tasked as it comes off the deck, so the
    // player does not have to re-designate the target for each aircraft in a
    // package that takes two minutes to launch.
    if ((role === 'STRIKE' || role === 'RECON') && this.pendingStrikeTrack && parent.side === SIDE.BLUE) {
      const t = this.pendingStrikeTrack;
      if (!t.faded && this.time - t.lastUpdate < 900) {
        u.strikeTrack = t;
        u._ingressAt = 0;
        return;
      }
      this.pendingStrikeTrack = null;
    }

    if (role === 'CAP') {
      const p = at(55000);
      u.setOrbit(p.x, p.z, 18000);
    } else if (role === 'AEW' && u.cls.helo) {
      // A radar helicopter (Ka-31, Z-18J) is a picket close over the force, not a Hawkeye: at a
      // hundred and twenty knots a station ninety-five kilometres out is most of its fuel.
      const p = at(35000);
      u.setOrbit(p.x, p.z, 12000);
    } else if (role === 'AEW') {
      const p = at(95000);
      u.setOrbit(p.x, p.z, 26000);
    } else if (role === 'STRIKE' || role === 'RECON') {
      // Overhead, waiting for tasking. Tight orbit so it is easy to find.
      u.setOrbit(parent.x, parent.z, 12000);
    } else {
      // Helicopters: a short leg out on the threat bearing.
      const p = at(14000);
      u.setOrbit(p.x, p.z, 7000);
    }
  }

  /**
   * Callsigns, because "MERIDIAN AIR 3" is not how anybody talks and the fleet
   * net is most of this game's texture. Squadron names by mission, a two-digit
   * modex that increments.
   */
  _callsign(parent, type, ld) {
    // The other side's aircraft are called what the plot would call them: FLANKER 3, HELIX 1.
    if (parent.side !== SIDE.BLUE) {
      const p = platform(type);
      // A reporting name loses its suffix (Flanker-D is a FLANKER); a designation keeps its hyphen (J-35).
      const word = (p?.nato ? p.nato.split(/[\s-]/)[0] : ((p && p.display) || type).split(/\s/)[0]).toUpperCase();
      this._redAir = this._redAir || {};
      // Counted from what is already in the world the first time, so a loaded watch carries on
      // from FLANKER 7 rather than starting a second FLANKER 1.
      if (this._redAir[word] === undefined) {
        this._redAir[word] = this.units.reduce((m, x) => {
          const k = x.side === parent.side && x.isAir && x.name?.startsWith(word + ' ') ? parseInt(x.name.slice(word.length + 1), 10) : 0;
          return Math.max(m, k || 0);
        }, 0);
      }
      const n = (this._redAir[word] = this._redAir[word] + 1);
      return `${word} ${n}`;
    }
    const stem = type === 'MH60R' ? 'SABRE'
      : type === 'AEW_E2D' ? 'WALLBANGER'
        : ld && ld.role === 'CAP' ? 'VICTORY'
          : ld && ld.role === 'STRIKE' ? 'HAMMER'
            : 'RANGER';
    this._modex = this._modex || {};
    const n = (this._modex[stem] = (this._modex[stem] || 100) + 1);
    return `${stem} ${n}`;
  }
}
