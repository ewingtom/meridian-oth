import { EMCON, ROE, IDENT, DOMAIN, SIDE, clamp, Rng, WEAPONS_QUALITY_TQ, NM } from './constants.js';
import { weapon } from './weapons.db.js';


/*
 * WHAT A HULL SHOOTS IS READ OFF THE HULL.
 *
 * The opposing commander used to name his weapons — the cruiser's big missile,
 * the escort's small one, the bomber's, the submarine's — which worked while
 * there was exactly one opposing fleet and it was invented. A real order of
 * battle does not come with those four names: a Type 055 carries YJ-18, a
 * Gorshkov carries Oniks, Kalibr or Tsirkon out of the same cells, an H-6J
 * hangs YJ-12 where a Backfire hangs Kh-32. So he now asks each unit what
 * anti-ship weapons it has left and reasons from their range and weight.
 */
/** Anti-ship weapons a unit still has rounds for, longest reach first. */
function asmsOf(u) {
  return (u.cls.weapons || [])
    .map(w => weapon(w.id))
    .filter(w => w.category === 'ASM' && u.ammo(w.id) > 0)
    .sort((a, b) => b.range - a.range);
}
/** A tube-launched torpedo, as opposed to one thrown by a rocket or an aircraft. */
function torpedoOf(u) {
  return (u.cls.weapons || [])
    .map(w => weapon(w.id))
    .find(w => w.category === 'TORPEDO' && !w.airDropped && !w.rocketThrown && u.ammo(w.id) > 0) || null;
}
/** A heavy round is one you ripple in eights; a light one goes in fours. */
const isHeavy = (def) => (def.warhead || 0) >= 300 || def.range >= 350000;

/*
 * The opposing commander.
 *
 * He is playing the same game you are, with the same physics, and he is
 * deliberately legible: he searches, he waits until he has a weapons-quality
 * track, he shoots his whole magazine at once, and he goes loud only when going
 * loud buys him something. If you can read what he is doing from your ESM
 * picture, you can beat him — and reading it is the lesson.
 */
export class RedCommander {
  constructor(world) {
    this.world = world;
    this.phase = 'SEARCH';
    this.lastStrike = -9999;
    this.lastReview = 0;
    this.strikesLaunched = 0;
    this.bombersScrambled = false;
    this.datumAge = 0;
    this.log = [];
    this.emconPolicy = EMCON.PASSIVE;
    this.searchStarted = false;
  }

  step(dt, now) {
    if (now - this.lastReview < 5) return;
    const d = now - this.lastReview;
    this.lastReview = now;
    const w = this.world;
    const table = w.picture(SIDE.RED);
    const red = w.units.filter(u => u.alive && u.side === SIDE.RED);
    if (!red.length) return;

    // Best available picture of the enemy task force
    const targets = table.list.filter(t =>
      !t.faded && t.identity === IDENT.HOSTILE &&
      (t.domain === DOMAIN.SURFACE) && (now - t.lastUpdate) < 900);
    const best = targets.sort((a, b) => (b.tq - a.tq) || (a.sigma - b.sigma))[0] || null;

    this._classify(table, now);
    this._runSearch(red, now, best);
    this._runEmcon(red, now, best, targets);
    this._runSAG(red, now, best);
    this._runAirWing(red, now, best);
    this._runSub(red, now, table);
    this._runBombers(red, now, best);
    this._runStrike(red, now, best, targets);
    this._runReturn(red, now);
  }

  /**
   * Identification by association and behaviour.
   *
   * Without this the opposing commander is paralysed: a task force in EMCON
   * ALPHA radiates nothing, so his ESM has no fingerprint to match, and a radar
   * return alone tells him a ship's size but not whose it is. He would hold six
   * unidentified surface contacts forever and never shoot — which is neither
   * realistic nor playable.
   *
   * What a real commander does is exactly what this does: a group of large
   * contacts, in company, holding formation at twenty knots, inside his declared
   * operating area, is a warship formation whatever it refuses to say about
   * itself. Merchants do not steam in company at that speed. He also stops
   * asking politely the moment somebody shoots at him.
   */
  _classify(table, now) {
    const w = this.world;
    const candidates = table.list.filter(t =>
      !t.own && !t.faded && t.domain === DOMAIN.SURFACE &&
      (t.identity === IDENT.PENDING || t.identity === IDENT.UNKNOWN) &&
      !t.identityLocked && t.tq >= 3 && (now - t.created) > 300);
    for (const t of candidates) {
      // Speed has to be SUSTAINED, not a single noisy estimate. A merchant on a
      // sloppy track will read twenty knots for one update, and a commander who
      // shoots on that will spend his magazines on container ships — which is
      // exactly what this AI used to do, killing more than half the neutral
      // shipping in the box every run.
      t._spdHist = t._spdHist === undefined ? t.speedEst : t._spdHist * 0.82 + t.speedEst * 0.18;
      const fast = t._spdHist > 9.0;                       // ~17.5 kt sustained
      // And formation means a GROUP: two other hulls holding station on it.
      const company = candidates.filter(o => o !== t &&
        Math.hypot(o.x - t.x, o.z - t.z) < 45000).length >= 2;
      // Being shot at makes a commander less patient, but it does not make a
      // trawler into a destroyer. It lowers the bar; it does not remove it.
      const provoked = w.blueStrikeDetected && fast;
      // Kinematic classification needs a track good enough to trust the
      // kinematics. Calling a formation off a TQ3 estimate is how a commander
      // ends up shooting at a shipping lane.
      const solid = t.tq >= 4;
      if ((fast && company && solid) || (provoked && solid)) {
        t.identity = IDENT.HOSTILE;
        if (!this._saidClassify) {
          this._saidClassify = true;
          this.say('Hostile commander has classified the formation as a warship group.', now);
        }
      }
    }
  }

  say(text, now) {
    this.log.push({ t: now, text });
    if (this.log.length > 200) this.log.shift();
  }

  _runSearch(red, now, best) {
    for (const u of red) {
      if (u.type !== 'MPA') continue;
      if (!u.patrol && !u.waypoints.length) {
        const box = this.world.scenario.redSearchBox;
        u.setSearchPattern(box.x, box.z, box.w, box.h, box.axis ?? 0, 62000);
        // A scout that will not radiate is a tourist, as a rule. A drill may make him a listener.
        u.setEmcon(EMCON[this.world.scenario.drill?.redScoutEmcon || 'FULL']);
        this.searchStarted = true;
      }
      // Once the SAG has a good track the scout closes to keep custody.
      if (best && best.tq >= 3 && !best.faded) {
        const d = Math.hypot(best.x - u.x, best.z - u.z);
        if (d > 220000) {
          u.waypoints.length = 0;
          u.patrol = null;
          u.orderWaypoint(best.x, best.z, { speed: u.cls.maxSpeed * 0.85 });
        } else if (d < 150000) {
          u.setOrbit(best.x - Math.sin(u.heading) * 140000, best.z - Math.cos(u.heading) * 140000, 30000);
        }
      }
    }
  }

  _runEmcon(red, now, best, targets) {
    // Doctrine: stay quiet until a scout finds something, then light up the SAG's
    // big air-search radars because from that point survival matters more than
    // stealth. Exactly the trade the player has to make in the other direction.
    let policy = EMCON.PASSIVE;
    if (best && best.tq >= 2) policy = EMCON.FULL;
    if (this.world.blueStrikeDetected) policy = EMCON.FULL;
    // A drill may hold his emissions fixed: a radar the player is meant to hear, or none at all.
    const fixed = this.world.scenario.drill?.redEmcon;
    if (fixed) policy = EMCON[fixed];
    if (policy !== this.emconPolicy) {
      this.emconPolicy = policy;
      this.say(policy === EMCON.FULL ? 'Hostile SAG has gone active — all radars radiating.' : 'Hostile SAG has gone quiet.', now);
    }
    for (const u of red) {
      if (u.isAir) continue;
      if (u.isSub) continue;
      u.setEmcon(policy);
      u.ordered.roe = ROE.FREE;
    }
  }

  _runSAG(red, now, best) {
    const sag = red.filter(u => u.domain === DOMAIN.SURFACE);
    if (!sag.length) return;
    // A carrier is not the guide: the guide closes to missile range, and a carrier does not.
    const flattop = (u) => !!u.deck && u.deck.spots > 1;
    const guide = sag.find(u => u.type === 'CG' || u.type === 'CGN') || sag.find(u => !flattop(u)) || sag[0];
    // Escorts screen the cruiser.
    let i = 0;
    for (const u of sag) {
      if (u === guide) continue;
      if (!u.station) {
        const slots = [[-0.9, 9000], [0.9, 9000], [0, 14000], [Math.PI, 11000]];
        // A carrier rides inside the screen, astern of the guide, where the escorts are between
        // her and the threat axis.
        const s = flattop(u) ? [Math.PI, 7000] : slots[i++ % slots.length];
        u.station = { guide, relBearing: s[0], range: s[1] };
      }
    }
    // The cruiser advances on the best track but stops short of its own missile
    // range — it wants to shoot from outside the enemy's reach, not brawl.
    if (guide.station) guide.station = null;
    if (best && !best.faded) {
      const d = Math.hypot(best.x - guide.x, best.z - guide.z);
      // Outside the enemy's reach if his own weapons allow it — which is a
      // statement about what this particular group carries. A cruiser with a
      // five-hundred-kilometre missile hangs back; a corvette group with a
      // sea-skimmer of half that has to come in.
      const reach = sag.reduce((m, u) => Math.max(m, asmsOf(u)[0]?.range || 0), 0);
      const standoff = clamp(reach * 0.72, 60000, 300000);
      if (d > standoff) {
        guide.orderWaypoint(best.x, best.z, { speed: guide.cls.maxSpeed * 0.75 });
      } else if (d < standoff * 0.8) {
        const away = Math.atan2(guide.x - best.x, guide.z - best.z);
        guide.orderCourse(away, guide.cls.maxSpeed * 0.55);
      } else if (!guide.patrol) {
        guide.setOrbit(guide.x, guide.z, 22000);
      }
    } else if (!guide.patrol || guide.patrol.type !== 'BARRIER') {
      // No contact: hold the barrier. The group is here to deny an approach, not
      // to go looking — that is what the maritime patrol aircraft is for.
      const p = this.world.scenario.redPatrol;
      guide.setBarrier(p.ax, p.az, p.bx, p.bz, guide.cls.maxSpeed * 0.45);
    }
  }

  _runSub(red, now, table) {
    for (const u of red) {
      if (!u.isSub) continue;
      u.ordered.roe = ROE.FREE;
      const targets = table.list.filter(t => !t.faded && t.identity === IDENT.HOSTILE
        && t.domain === DOMAIN.SURFACE && (now - t.lastUpdate) < 1200);
      // Prefer the high value unit, exactly as a real skipper would.
      const prize = targets.sort((a, b) => {
        const av = (a.truthRef?.hvu ? 2 : 0) + a.tq * 0.2;
        const bv = (b.truthRef?.hvu ? 2 : 0) + b.tq * 0.2;
        return bv - av;
      })[0];
      if (!prize) {
        if (!u.patrol && !u.waypoints.length) {
          const b = this.world.scenario.redSubBarrier;
          u.setBarrier(b.ax, b.az, b.bx, b.bz, b.speed || 4.0);
          u.depthOrdered = -140;
        }
        continue;
      }
      const d = Math.hypot(prize.x - u.x, prize.z - u.z);
      const cruise = asmsOf(u)[0] || null;
      const torp = torpedoOf(u);
      // A cruise-missile boat does not close to torpedo range to use a weapon
      // that reaches hundreds of kilometres: given a firing solution from
      // somebody else's sensor she shoots from where she is. An attack boat
      // with a handful of tube-launched missiles closes first, because her own
      // sonar is the only picture she fully trusts.
      const standoff = cruise
        ? (u.type === 'SSGN' ? Math.min(cruise.range * 0.7, 220000) : Math.min(cruise.range * 0.7, 60000))
        : 0;
      const shootMissiles = () => {
        if (!cruise || prize.tq < WEAPONS_QUALITY_TQ || now - (u._lastShot || -999) <= 300) return;
        u._lastShot = now;
        const n = Math.min(u.type === 'SSGN' ? 8 : 4, u.ammo(cruise.id));
        const salvoId = `RED-SUB-${u.id}-${Math.round(now)}`;
        const tot = now + d / Math.max(200, cruise.speed) + 30;
        for (let k = 0; k < n; k++) this.world.ordnance.fire(u, cruise.id, prize, { salvoId, timeOnTop: tot });
        this.say('Hostile submarine has launched cruise missiles.', now);
        this.world.notifyRedStrike(u, n, cruise.id, now);
      };
      if (d > Math.max(60000, standoff)) {
        // Sprint and drift: run fast to close, then slow to listen. Loud, then deaf.
        u.orderWaypoint(prize.x, prize.z, { speed: (u._sprint = !u._sprint) ? u.cls.maxSpeed * 0.75 : 4.0 });
        u.depthOrdered = -160;
      } else if (d > 22000) {
        u.orderWaypoint(prize.x, prize.z, { speed: 5.5 });
        u.depthOrdered = -90;
        if (d < standoff) shootMissiles();
      } else if (d < 22000) {
        u.orderWaypoint(prize.x, prize.z, { speed: 6.5 });
        u.depthOrdered = -70;
        if (torp && prize.tq >= 4 && now - (u._lastTorp || -999) > 240 && d < Math.min(18000, torp.range * 0.6)) {
          u._lastTorp = now;
          for (let k = 0; k < 2; k++) this.world.ordnance.fire(u, torp.id, prize);
        }
      }
    }
  }

  _runBombers(red, now, best) {
    // Anything that flies and is there to deliver anti-ship missiles: a Backfire
    // or H-6 regiment, or a squadron of Su-34s or JH-7s doing the same job closer in.
    // An aircraft off a deck is one only when it was armed for a strike: a MiG-29K flying air
    // defence is a fighter, whatever else the type can carry.
    const bombers = red.filter(u => u.isAir && (u.type === 'BOMBER' || u.cls.strike)
      && (!u.homeBase || u.airRole === 'STRIKE'));
    if (!bombers.length) return;
    for (const u of bombers) {
      if (u._committed || u._rtb) continue;
      // Pylons already empty (a sortie that shot and was then saved and loaded): home, not back in.
      if (u.homeBase && !asmsOf(u).length) { this._turnHome(u); continue; }
      if (!best || best.tq < 3) continue;
      if (this.world.scenario.drill?.redHoldFire) continue;
      u._committed = true;
      u.ordered.roe = ROE.FREE;
      u.setEmcon(EMCON.PASSIVE);
      u.orderWaypoint(best.x, best.z, { speed: u.cls.maxSpeed * 0.8, alt: Math.min(11000, u.cls.maxAlt || 11000) });
      // A deck's package is announced once, when it launches (see _runAirWing).
      if (!u.homeBase) this.say('Bomber regiment has been vectored on your task force.', now);
    }
    for (const u of bombers) {
      if (!u._committed) continue;
      const def = asmsOf(u)[0];
      if (!def) continue;
      const t = best;
      if (!t) continue;
      const d = Math.hypot(t.x - u.x, t.z - u.z);
      if (d < def.range * 0.86 && t.tq >= WEAPONS_QUALITY_TQ) {
        const n = u.ammo(def.id);
        for (let k = 0; k < n; k++) this.world.ordnance.fire(u, def.id, t, { timeOnTop: now + d / def.speed + 30 });
        this.world.notifyRedStrike(u, n, def.id, now);
        // Turn for home the moment the pylons are empty.
        if (u.homeBase) { this._turnHome(u); continue; }
        const home = this.world.scenario.redAirbase;
        u.orderWaypoint(home.x, home.z, { speed: u.cls.maxSpeed * 0.7, alt: 10000 });
      } else if (d < def.range * 1.4 && !u.radiating && t.tq < WEAPONS_QUALITY_TQ) {
        // Nobody has a good enough track: the bomber lights its own attack radar,
        // which is the moment your ESM picket earns its entire existence.
        u.setEmcon(EMCON.FULL);
      }
    }
  }

  _runStrike(red, now, best, targets) {
    if (!best || best.tq < WEAPONS_QUALITY_TQ) return;
    if (this.world.scenario.drill?.redHoldFire) return;      // a drill that is not about his strike
    // Wave interval. A surface action group does not empty every launcher it
    // owns into one salvo and then sit there: it fires a wave, waits for the
    // scout's damage assessment, re-acquires and fires again. Modelling one
    // enormous alpha strike also made the fight a single unwinnable coin-flip
    // for the defender instead of four engagements they could actually manage.
    if (now - this.lastStrike < 1500) return;
    const shooters = red.filter(u => u.alive && u.domain === DOMAIN.SURFACE && asmsOf(u).length);
    if (!shooters.length) return;

    // Pick the prize: the high value unit if it is held, otherwise the biggest
    // warship track. Sinking the amphib wins his war; sinking a destroyer does not.
    const prize = targets.filter(t => t.tq >= WEAPONS_QUALITY_TQ)
      .sort((a, b) => {
        const av = (a.truthRef?.hvu ? 3 : 1) * (a.tq / 6);
        const bv = (b.truthRef?.hvu ? 3 : 1) * (b.tq / 6);
        return bv - av;
      })[0] || best;

    // Who can reach, and with what. Worked out before anything leaves a rail,
    // because the arrival time every round is flown to has to be the SLOWEST
    // weapon's — a subsonic sea-skimmer launched alongside a Mach 2.5 missile
    // only arrives with it if the fast one is held back.
    const plan = [];
    for (const u of shooters) {
      const d = Math.hypot(prize.x - u.x, prize.z - u.z);
      for (const def of asmsOf(u)) if (d <= def.range * 0.9) plan.push({ u, def, d });
    }
    if (!plan.length) return;
    const WAVE_MAX = 14;                       // rounds committed per wave
    const arrival = now + plan.reduce((m, p) => Math.max(m, p.d / Math.max(200, p.def.speed)), 0) + 90;

    let fired = 0, lead = null;
    for (const p of plan) {
      if (fired >= WAVE_MAX) break;
      const salvo = Math.min(p.u.ammo(p.def.id), isHeavy(p.def) ? 8 : 4, WAVE_MAX - fired);
      for (let k = 0; k < salvo; k++) {
        const o = this.world.ordnance.fire(p.u, p.def.id, prize, { salvoId: `RED-${this.strikesLaunched}`, timeOnTop: arrival });
        if (!o) break;
        fired++;
        if (!lead) lead = p;
      }
    }
    if (fired) {
      this.lastStrike = now;
      this.strikesLaunched++;
      // For the debrief: what he fired, at what, and how good his information was.
      this.say(`Strike ${this.strikesLaunched}: ${fired} missiles fired at ${prize.truthRef?.name || 'a contact'}, held at track quality ${prize.tq}.`, now);
      this.world.notifyRedStrike(lead.u, fired, lead.def.id, now);
    }
  }

  _runReturn(red, now) {
    for (const u of red) {
      if (!u.isAir) continue;
      if (u.homeBase) { this._deckReturn(u); continue; }
      if (u.fuel < u.maxFuel * 0.22 && !u._rtb) {
        u._rtb = true;
        const home = this.world.scenario.redAirbase;
        u.waypoints.length = 0; u.patrol = null;
        u.orderWaypoint(home.x, home.z, { speed: u.cls.cruiseSpeed });
        u.setEmcon(EMCON.PASSIVE);
      }
      if (u._rtb) {
        const home = this.world.scenario.redAirbase;
        if (Math.hypot(home.x - u.x, home.z - u.z) < 25000) { u.alive = false; u.despawned = true; }
      }
      if (u.fuel <= 0) { u.alive = false; u.despawned = true; }
    }
  }

  /*
   * THE AIR WING.
   *
   * A carrier in his force flies the same deck the player's does: the same scheduler, the same
   * arming times, aircraft drawn from her own magazine and recovered one at a time. What it does
   * with the deck is doctrine, and deliberately readable from the outside:
   *
   *   Air defence  two fighters up from the start, two more armed behind them, relieved as they
   *                go home. A ski-jump carrier exists to put fighters over her group.
   *   Early warning one radar aircraft up where the wing has one (Ka-31, KJ-600). It radiates when
   *                the group radiates and listens when it does not, so the player's ESM hears the
   *                carrier's picket switch on at the same moment as the cruiser's radars.
   *   Submarines   one helicopter up over the screen with a torpedo.
   *   Strike       nothing until he holds the task force. Then a package goes on the clock, and
   *                thirty minutes later it launches and flies the same attack as his bombers.
   *                That half hour is the player's window, exactly as it is on their own deck.
   */
  _runAirWing(red, now, best) {
    for (const cv of red) {
      const d = cv.deck;
      if (!d || cv.isAir || d.spots <= 1 || !d.frames.length) continue;
      const jobs = d.jobs();
      const mine = red.filter(u => u.isAir && u.homeBase === cv && !u._rtb);
      // Keep `aloft` of a job in the air and `reserve` armed or arming behind them.
      const keep = (job, aloft, reserve) => {
        if (!job) return;
        const { type, ld } = job;
        const up = mine.filter(u => u.className === type && u.loadoutId === ld).length + d.count('LAUNCHING', type, ld);
        if (up < aloft) d.launch(type, ld, aloft - up);
        const behind = d.count('READY', type, ld) + d.count('PREPPING', type, ld);
        if (behind < reserve) d.prep(type, ld, reserve - behind);
      };
      keep(jobs.CAP, 2, 2);
      keep(jobs.AEW, 1, 1);
      keep(jobs.ASW, 1, 1);
      for (const u of mine) if (u.airRole === 'AEW') u.setEmcon(this.emconPolicy);
      for (const u of mine) if (u.airRole === 'ASW' && u.cls.helo && u.sensors.some(s => s.dipping)) this._runDip(u, cv, now);

      const s = jobs.STRIKE;
      if (!s || !best || best.tq < 3 || this.world.scenario.drill?.redHoldFire) continue;
      const out = mine.some(u => u.airRole === 'STRIKE') || d.count('LAUNCHING', s.type, s.ld) > 0;
      if (out) continue;                               // one package at a time
      const ready = d.count('READY', s.type, s.ld), arming = d.count('PREPPING', s.type, s.ld);
      if (!ready && !arming) {
        const n = d.prep(s.type, s.ld, Math.min(4, d.spotsFree));
        if (n) this.say(`${cv.name} is arming ${n} aircraft for an anti-ship strike.`, now);
      } else if (ready && !arming) {
        // Only at a target the package can reach and come back from.
        const cls = this.world.units.find(u => u.className === s.type)?.cls || null;
        const reach = cls ? cls.cruiseSpeed * cls.endurance * 0.4 : Infinity;
        if (Math.hypot(best.x - cv.x, best.z - cv.z) > reach) continue;
        d.launch(s.type, s.ld, ready);
        this.say(`${cv.name} has launched a strike of ${ready}.`, now);
      }
    }
  }

  /**
   * An anti-submarine helicopter off his deck works its dipping sonar the way a screen helicopter
   * does: down at a datum ahead of the group for five minutes, up, and on to the next, so the water
   * the carrier is about to sail into has been listened to. A submarine his side holds near the
   * group takes priority: the helicopter dips on it and keeps re-dipping as the fix moves, and the
   * torpedo is the same air-dropped reflex every helicopter has. It used to fly an orbit, which
   * hears nothing: the sonar is only in the water in the hover.
   */
  _runDip(u, cv, now) {
    let sub = null, near = 40000;
    for (const t of this.world.picture(SIDE.RED).list) {
      if (t.faded || t.own || t.domain !== DOMAIN.SUBSURFACE) continue;
      if (t.identity === IDENT.FRIEND || t.identity === IDENT.NEUTRAL) continue;
      if (now - t.lastUpdate > 600) continue;
      const r = Math.hypot(t.x - cv.x, t.z - cv.z);
      if (r < near) { near = r; sub = t; }
    }
    if (sub) {
      if (!u.dip || Math.hypot(u.dip.x - sub.x, u.dip.z - sub.z) > 1500) { u.setDip(sub.x, sub.z); u._dwellSince = null; }
      return;
    }
    if (u.dippingUntil > now && u._dwellSince == null) u._dwellSince = now;
    if (u.dip && !(u._dwellSince != null && now - u._dwellSince > 300)) return;
    // Five stations across the group's course, worked in turn: the beams first, then further out ahead.
    const SCREEN = [[-0.6, 14000], [0, 18000], [0.6, 14000], [0.3, 24000], [-0.3, 24000]];
    const [b, r] = SCREEN[(u._dipN = (u._dipN || 0) + 1) % SCREEN.length];
    u.setDip(cv.x + Math.sin(cv.heading + b) * r, cv.z + Math.cos(cv.heading + b) * r);
    u._dwellSince = null;
  }

  /** Where an aircraft off a deck goes home to: its ship, or the shore if the ship is gone. */
  _homeOf(u) {
    if (u.homeBase && u.homeBase.alive) return u.homeBase;
    return this.world.scenario.redAirbase;
  }

  _turnHome(u) {
    if (u._rtb) return;
    u._rtb = true;
    u.waypoints.length = 0; u.patrol = null; u.speedOrder = null; u.dip = null;
    const home = this._homeOf(u);
    u.orderWaypoint(home.x, home.z, { speed: u.cls.cruiseSpeed, alt: u.cls.cruiseAlt });
    if (u.airRole !== 'AEW') u.setEmcon(EMCON.PASSIVE);
  }

  /**
   * Fuel and recovery for an aircraft off a deck. Bingo is the same rule the player's aircraft
   * use (the trip home at cruise plus a reserve), and a deck moves, so the aircraft steers for
   * where the ship is now. Within reach of her she is in the groove and the deck takes her back.
   */
  _deckReturn(u) {
    const home = this._homeOf(u);
    const trip = u.cls.cruiseSpeed ? Math.hypot(home.x - u.x, home.z - u.z) / u.cls.cruiseSpeed : 0;
    const bingo = Math.max(u.maxFuel * (u.cls.helo ? 0.30 : 0.20), trip * 1.15 + u.maxFuel * 0.08);
    if (!u._rtb && u.fuel < bingo) this._turnHome(u);
    if (u._rtb) {
      const wp = u.waypoints[u.waypoints.length - 1];
      if (!wp || Math.hypot(wp.x - home.x, wp.z - home.z) > 1000) {
        u.orderWaypoint(home.x, home.z, { speed: u.cls.cruiseSpeed, alt: wp?.alt ?? u.cls.cruiseAlt });
      }
      if (Math.hypot(home.x - u.x, home.z - u.z) < (u.cls.helo ? 1200 : (home.deck ? 30000 : 25000))) {
        u.alive = false; u.despawned = true; u.recovered = true;
        if (u.deckFrame && home === u.homeBase && home.deck) home.deck.recover(u);
        return;
      }
    }
    if (u.fuel <= 0 && u.alive) {
      u.alive = false; u.despawned = true;
      if (u.deckFrame) u.homeBase?.deck?.lost(u);
    }
  }
}

/**
 * Small amount of autonomy for BLUE aircraft so the player is commanding a task
 * force, not micro-managing fuel states.
 */
export class BlueAutonomy {
  constructor(world) { this.world = world; this.lastReview = 0; }

  step(dt, now) {
    if (now - this.lastReview < 4) return;
    this.lastReview = now;
    for (const u of this.world.units) {
      if (!u.alive || u.side !== SIDE.BLUE || !u.isAir) continue;
      this._flyMission(u, now);
      // Bingo is the fuel to get home plus a reserve, not a fixed share of the tank: a fixed
      // thirty per cent sent a helicopter home from two hundred kilometres out with eighty minutes
      // of fuel and a hundred and ten minutes of flying, and she went into the sea.
      // Fuel is counted in seconds at cruise, so the trip home costs distance over cruise speed.
      const bingo = this.bingoFor(u);
      if (u.fuel < bingo && !u.rtb) {
        this._sendHome(u, now, 'BINGO fuel. Returning to base. Time on station expired.');
      } else if (u._sarHomeAt && now > u._sarHomeAt && !u.rtb) {
        u._sarHomeAt = null;
        this._sendHome(u, now, 'Rescue complete. Survivors aboard, returning to base.');
      }
      if (u.rtb) {
        const home = this._homeFor(u);
        // A deck moves. Steer for where she is now, not where she was when we turned for home:
        // after an hour's flight the old position can be thirty kilometres astern of her, and a
        // helicopter used to hover there until the tank ran dry.
        if (home && !home.isAir && home.speed > 0.5) {
          const wp = u.waypoints[u.waypoints.length - 1];
          if (!wp || Math.hypot(wp.x - home.x, wp.z - home.z) > 1000) {
            u.orderWaypoint(home.x, home.z, { speed: u.cls.cruiseSpeed, alt: wp?.alt ?? u.cls.cruiseAlt });
          }
        }
        if (home && Math.hypot(home.x - u.x, home.z - u.z) < (u.cls.helo ? 1200 : 30000)) {
          u.alive = false; u.despawned = true; u.recovered = true;
          // Into the groove. The deck takes the airframe back, holds the
          // catapults while she is on final, and then puts her in cooldown —
          // see FlightDeck.recover.
          if (u.deckFrame && home.deck) {
            home.deck.recover(u);
            home.deck._note(`${u.name} in the groove`);
          } else if (!u.cls.helo) {
            // Shore-based patrol and AEW stations are relieved, not abandoned.
            // Carrier aircraft are not: the player owns that deck.
            this.world.relieveOnStation(u);
          }
          this.world.onAircraftRecovered?.(u);
        }
      }
      if (u.fuel <= 0 && u.alive) {
        u.alive = false; u.despawned = true;
        if (u.deckFrame) u.homeBase?.deck?.lost(u);
        this.world.comms.push({ t: now, from: 'TF-44 OPS', priority: 'FLASH', text: `${u.name} is down — fuel exhaustion.` });
      }
    }
  }

  /**
   * Fly the mission the aircraft was tasked with.
   *
   * A strike aircraft is not a ship with wings. It goes out, it releases, and
   * the useful part of its life is over — everything after that is getting the
   * airframe back so it can be turned round. So this runs three beats:
   *
   *   INGRESS  steer at where the target will be, not where it was seen. Six
   *            minutes of flight against a cruiser doing twenty knots is four
   *            kilometres of lead, and the seeker basket is not that wide.
   *   RELEASE  inside about four fifths of the missile's reach, everything
   *            comes off the rails at once. A single aircraft dribbling shots
   *            is how you feed a defence one target at a time.
   *   EGRESS   turn away and go home. It has nothing left to contribute and it
   *            is now the most fragile thing in the sky.
   *
   * The aircraft shoots at a TRACK, with all the error that carries. If the
   * track is stale the missiles fly at a position the ship left ten minutes
   * ago, which is the honest outcome and the reason scouting matters.
   */
  _flyMission(u, now) {
    const trk = u.strikeTrack;
    if (!trk || u.rtb) return;

    if (trk.faded && now - trk.lastUpdate > 900) {
      this._sendHome(u, now, 'Lost the track. Nothing on the nose — going home with the load.');
      return;
    }

    const asm = (u.cls.weapons || [])
      .map(w => weapon(w.id))
      .filter(w => w && w.category === 'ASM' && u.ammo(w.id) > 0)
      .sort((a, b) => b.range - a.range)[0];
    if (!asm) { this._sendHome(u, now); return; }

    const range = Math.hypot(trk.x - u.x, trk.z - u.z);
    const tof = range / Math.max(60, asm.speed);
    const aim = trk.predictAt ? trk.predictAt(tof) : { x: trk.x, z: trk.z };

    /*
     * WHERE TO RELEASE is the whole judgement of a strike, and it is not a
     * fraction of the missile's range.
     *
     * LRASM will fly 560 km. It does not follow that a 560 km shot is a shot.
     * At 240 m/s that missile is in the air for thirty-nine minutes, and a
     * cruiser doing twenty knots goes twenty-four kilometres in that time — so
     * unless somebody is still watching her, the seeker arrives and searches an
     * empty piece of ocean. The binding constraint is not reach, it is whether
     * the target's position is still going to be inside the seeker's search
     * footprint when the missile gets there.
     *
     * The track's own Kalman covariance answers that. Position error grows as
     * sqrt(sigma_p^2 + (sigma_v * tof)^2); the seeker finds her if two sigma of
     * that still fits inside half the search width. Solve for the time of
     * flight that satisfies it and multiply by the missile's speed, and you get
     * a release range that falls straight out of how well the target is being
     * held.
     *
     * Which is the lesson: a weapons-quality track lets the package shoot from
     * two hundred miles and go home. A stale bearing-only fix makes it fly all
     * the way in and find the enemy itself — through whatever the enemy has put
     * up to stop exactly that.
     */
    const P = trk.P;
    const sigP = P ? Math.sqrt(Math.max(1, P[0])) : 4000;
    const sigV = P ? Math.sqrt(Math.max(0.25, P[10])) : 8;
    const half = (asm.seekerWidth || asm.seekerRange || 20000) * 0.5;
    // Two sigma inside the basket, and never claim more than the weapon's reach.
    const room = Math.sqrt(Math.max(0, (half / 2) ** 2 - sigP ** 2));
    const tofMax = room / Math.max(0.5, sigV);
    // The floor is where a strike aircraft stops being willing to press. Inside
    // about forty-five kilometres it is inside the area-defence envelope of
    // anything worth striking, and an aircraft that flies into an S-300 to
    // improve its firing solution has made a bad trade.
    const releaseAt = Math.min(asm.range * 0.85, Math.max(45000, tofMax * (asm.speed || 240)));
    u.releaseAt = releaseAt;

    /*
     * Going active on the run-in.
     *
     * A package cannot shoot at a track it cannot hold, and the covariance that
     * sets the release range above only shrinks if somebody is actually looking.
     * The aircraft ingresses passive — it has no wish to announce itself across
     * two hundred miles of ocean — and lights its own radar once it is close
     * enough for that radar to be worth the emission. From then on the strike is
     * refining its own targeting, the track tightens, the release range grows to
     * meet the aircraft, and it shoots without having to press any closer.
     *
     * That is also the moment the enemy's ESM hears it coming, which is the
     * price and is supposed to be.
     */
    if (range < 150000 && u.ordered.emcon !== EMCON.FULL) {
      u.setEmcon(EMCON.FULL);
      this.world.comms.push({
        t: now, from: u.name, priority: 'ROUTINE',
        text: 'Going active on the run-in — taking my own picture.',
      });
    }

    // A holding aircraft keeps a tenth in hand: the release range moves a little with every
    // update to the track, and without the margin one tick outside it re-steered the aircraft at
    // the target and the hold was never set again.
    if (range < releaseAt * (u._holding ? 1.1 : 1)) {
      /*
       * The package releases together. Each aircraft used to fire the moment it reached its own
       * release range, and a package comes off the deck thirty seconds apart, so ten Hornets
       * delivered two missiles every half minute for five minutes and a Slava shot down all
       * twenty. An aircraft in position now holds until the rest of the package tasked on this
       * track is in position too, or for six minutes at most, and every round is given one time
       * on top so the defence meets them at once.
       */
      const pkg = this.world.units.filter(x => x !== u && x.alive && x.side === u.side && x.isAir
        && !x.rtb && x.strikeTrack === trk && asmsOf(x).length);
      /*
       * A package can mix weapons: LRASM Hornets release at a hundred and seventy miles, Harpoon
       * Hornets at sixty. Waiting for everyone to reach release range, with a six-minute limit, sent
       * the long-range rounds off alone. What matters is when the rounds arrive, so each member's
       * earliest arrival is worked out (fly to its release range, then the weapon's flight), and an
       * aircraft in position holds until a round fired now would arrive no sooner than the
       * slowest member's. Fifteen minutes at most: past that, fuel says go.
       */
      const speedOf = (x) => Math.max(60, x.cls.cruiseSpeed || x.cls.maxSpeed || 200);
      const arrivalOf = (x) => {
        const def = asmsOf(x)[0];
        const d = Math.hypot(trk.x - x.x, trk.z - x.z);
        const rel = Math.min(d, x.releaseAt || d);
        return (d - rel) / speedOf(x) + rel / Math.max(60, def.speed);
      };
      const mine = arrivalOf(u);
      const latest = pkg.reduce((m, x) => Math.max(m, arrivalOf(x)), 0);
      const waiting = pkg.filter(x => !(x.releaseAt && Math.hypot(trk.x - x.x, trk.z - x.z) < x.releaseAt));
      if (u._holdSince == null) u._holdSince = now;
      if (waiting.length && mine < latest - 30 && now - u._holdSince < 900) {
        if (!u._holding || u.patrol?.type !== 'ORBIT') {
          const first = !u._holding;
          u._holding = true;
          u.waypoints.length = 0;
          u.setOrbit(u.x, u.z, 5000);
          if (first && !pkg.some(x => x !== u && x._holding)) {
            this.world.comms.push({ t: now, from: u.name, priority: 'ROUTINE',
              text: `In position. Holding for the rest of the package: ${waiting.length} still to come.` });
          }
        }
        return;
      }
      // One time on top per target, kept while it can still be met, so members that release
      // minutes apart still arrive together.
      const tots = this.world._packageTot || (this.world._packageTot = new Map());
      let tot = tots.get(trk.id);
      if (!tot || tot.at < now + mine) {
        tot = { set: now, at: now + Math.max(mine, latest) + 20 };
        tots.set(trk.id, tot);
      }
      let fired = 0;
      const salvo = this.world.ordnance.nextSalvoId ? this.world.ordnance.nextSalvoId() : now;
      for (const w of u.cls.weapons.slice()) {
        const def = weapon(w.id);
        if (!def || def.category !== 'ASM') continue;
        while (u.ammo(w.id) > 0) {
          const o = this.world.ordnance.fire(u, w.id, trk, { aim, salvoId: salvo, timeOnTop: tot.at });
          if (!o) break;
          fired++;
        }
      }
      if (fired) {
        this.world.comms.push({
          t: now, from: u.name, priority: 'FLASH',
          text: `Weapons away — ${fired} ${asm.name.split(' ').pop()} on ${trk.label || 'the surface contact'}. Off target, heading home.`,
        });
      }
      this._sendHome(u, now);
      return;
    }

    // Ingress. Re-aim every few seconds rather than every frame; the track only
    // moves when somebody looks at it.
    if (now - (u._ingressAt || 0) > 8) {
      u._ingressAt = now;
      u.waypoints.length = 0;
      u.patrol = null;
      u.orderWaypoint(aim.x, aim.z, { speed: u.cls.cruiseSpeed, alt: u.cls.cruiseAlt });
    }
  }

  /**
   * Turn an aircraft round and point it at the deck.
   *
   * This exists because it was originally three places. Bingo fuel set the
   * course home; releasing on a target and losing the track both set `rtb` and
   * nothing else — so a strike that had just shot its load kept flying the
   * ingress waypoint it had been given, straight into the ship it had shot at,
   * and the package died to the SAG's own air defences a few minutes after a
   * successful attack. From the outside it looked like the strike worked and
   * then the aircraft evaporated.
   */
  _sendHome(u, now, why) {
    if (u.rtb) return;
    u.rtb = true;
    u.strikeTrack = null;
    u.waypoints.length = 0;
    u.patrol = null;
    // Home at cruise, whatever speed she was ordered to patrol at: bingo is
    // reckoned at cruise.
    u.speedOrder = null;
    const home = this._homeFor(u);
    if (home) u.orderWaypoint(home.x, home.z, { speed: u.cls.cruiseSpeed, alt: u.cls.cruiseAlt });
    if (why) {
      this.world.comms.push({ t: now, from: u.name, priority: 'ROUTINE', text: why });
    }
  }

  /**
   * The fuel, in seconds at cruise, below which this aircraft turns for home.
   * One place, because the fuel readout shows the player the same figure the
   * autonomy acts on.
   */
  bingoFor(u) {
    const home = this._homeFor(u);
    const trip = home && u.cls.cruiseSpeed ? Math.hypot(home.x - u.x, home.z - u.z) / u.cls.cruiseSpeed : 0;
    return Math.max(u.maxFuel * (u.cls.helo ? 0.30 : 0.20), trip * 1.15 + u.maxFuel * 0.08);
  }

  _homeFor(u) {
    if (u.homeBase && u.homeBase.alive) return u.homeBase;
    if (u.cls.helo) {
      const deck = this.world.units.find(x => x.alive && x.side === u.side && x.cls.aircraft?.length);
      return deck || null;
    }
    return this.world.scenario.blueAirbase;
  }
}
