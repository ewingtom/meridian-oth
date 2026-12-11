import { CAMPAIGNS, campaignById, campaignSpec, campaignOver, forceState, mergeCarry, portCall, redSunk } from './sim/campaign.db.js';
import { Recorder } from './ui/Recorder.js';
import * as THREE from 'three';
import './ui/styles.css';
import { RenderPipeline } from './core/renderer.js';
import { CameraDirector, CAM } from './core/CameraDirector.js';
import { PipDirector } from './core/PipDirector.js';
import { SceneView } from './view/SceneView.js';
import { preloadModels } from './view/UnitView.js';
import { TacticalOverlay } from './ui/TacticalOverlay.js';
import { Hud, fmt, objectivesHtml } from './ui/Hud.js';
import { ledgerHtml } from './ui/DebriefLedger.js';
import { recordResult, recordHtml, cardLine, dailyResult, campaignRank } from './ui/Results.js';
import { principle } from './ui/principles.js';

/** The three levels of help. One choice controls coaching, forecasts and (later) the opponent. */
const ASSIST = {
  NEWCOMER: { label: 'Newcomer', blurb: 'The staff advise you with cards, and the clock waits while you read. Forecasts shown.' },
  REGULAR: { label: 'Regular', blurb: 'Staff advice in the message log; the clock keeps running. Forecasts shown.' },
  PURIST: { label: 'Purist', blurb: 'No advice and no forecasts: only what your sensors report.' },
};
import { GameAudio } from './audio/GameAudio.js';
import { buildScenario, defaultSpec, Mission } from './sim/Scenario.js';
import { SCENARIOS, MISSIONS, DRILLS, scenarioById, missionContext } from './sim/scenarios.db.js';
import { availableOpfor, opfor, fmt as fill } from './sim/opfor.js';
import { serialise, deserialise, listSaves, writeSave, deleteSave } from './sim/Save.js';
import { SetupScreen } from './ui/SetupScreen.js';
import { Encyclopedia } from './ui/Encyclopedia.js';
import { weapon } from './sim/weapons.db.js';
import { PLATFORMS } from './sim/platforms.db.js';
import { loadout } from './sim/airwing.db.js';
import {
  EMCON, EMCON_ORDER, ROE, SIDE, IDENT, DOMAIN, NM, KNOT, clamp, angDiff,
  WEAPONS_QUALITY_TQ,
} from './sim/constants.js';

const $ = (id) => document.getElementById(id);

/**
 * Pick up a force spec left by the setup screen, and consume it.
 *
 * Read-and-clear on purpose: the composed engagement is for the launch it was
 * composed for. Leaving it in place would mean every later reload silently
 * re-sailed a battle the player set up once, including the browser restoring
 * the tab days later.
 */
/**
 * Pick up a save the player asked to load, and consume it.
 *
 * Read-and-clear for the same reason the setup handoff is: a restore is for the
 * launch it was requested for. Left in place, every later reload would silently
 * resurrect the same watch — including the browser restoring the tab days later.
 */
function readLoadRequest() {
  try {
    const raw = sessionStorage.getItem('oth.load');
    if (!raw) return null;
    sessionStorage.removeItem('oth.load');
    const o = JSON.parse(raw);
    return (o && o.spec && o.units) ? o : null;
  } catch (e) {
    return null;
  }
}

function readSetupHandoff() {
  try {
    const raw = sessionStorage.getItem('oth.setup');
    if (!raw) return null;
    sessionStorage.removeItem('oth.setup');
    const o = JSON.parse(raw);
    return (o && o.spec && o.spec.blue && o.spec.red) ? o : null;
  } catch (e) {
    return null;
  }
}

class Game {
  constructor() {
    this.canvas = $('gl');
    this.pipeline = new RenderPipeline(this.canvas);
    this.camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 1, 400000);
    this.cam = new CameraDirector(this.camera, this.canvas);

    /*
     * Where the order of battle comes from, in priority order.
     *
     * A spec left in sessionStorage by the setup screen wins, because the
     * player has just composed it and pressed Begin. The world and everything
     * bound to it — the view, the mission, the HUD, the overlay — are built in
     * this constructor and wired to each other, so handing a new force spec to
     * a RUNNING game would mean rebuilding all of that live. A reload is one
     * line, cannot leave a half-rewired object behind, and costs a second
     * against cached assets. The boundary is honest: a different order of
     * battle is a different game.
     *
     * Failing that, ?seed=12345 replays a specific sortie, and failing that
     * every launch is new.
     */
    const handoff = readSetupHandoff();
    const restore = readLoadRequest();
    const q = new URLSearchParams(location.search);
    const seedParam = q.get('seed');
    // ?mission=ALPHA picks one directly; otherwise the menu chooses.
    // With neither, the mission played last; and for someone who has never played, the first in
    // the list, which is ordered shortest and simplest first. The default used to be the
    // seven-hour full problem, so a newcomer's first click was the hardest way in.
    let lastMission = null;
    try { lastMission = localStorage.getItem('oth.mission'); } catch (e) { /* private mode */ }
    this.missionId = scenarioById(restore ? restore.scenario
      : handoff ? (handoff.spec.scenario || lastMission)
        : (q.get('mission') || lastMission)).id;
    // Which navy is on the other side. A saved watch or an edited engagement
    // carries its own; otherwise ?opfor=CN, then whatever was fought last.
    let lastOpfor = null;
    try { lastOpfor = localStorage.getItem('oth.opfor'); } catch (e) { /* private mode */ }
    this.nation = opfor(handoff ? handoff.spec.red?.nation : (q.get('opfor') || lastOpfor)).id;

    // How much help: NEWCOMER (staff advice as cards that stop the clock, forecasts shown),
    // REGULAR (advice in the message log, forecasts shown) or PURIST (neither). A sortie that
    // is handed over or restored carries its own; otherwise the last choice, and for someone
    // who has never chosen, NEWCOMER.
    let lastAssist = null;
    try { lastAssist = localStorage.getItem('oth.assist'); } catch (e) { /* private mode */ }
    this.assist = ASSIST[restore ? restore.spec?.assist : handoff ? handoff.spec.assist : null]
      ? (restore ? restore.spec.assist : handoff.spec.assist)
      : (ASSIST[lastAssist] ? lastAssist : 'NEWCOMER');
    if (handoff) handoff.spec.assist = this.assist;

    if (restore) {
      // A saved watch rebuilds its own world and mission together — the state
      // is written over a world built from the same spec, so everything downstream
      // is constructed against the finished article exactly as it would be for a
      // new game.
      const r = deserialise(restore);
      this.world = r.world;
      this.mission = r.mission;
      this._restored = restore;
    } else {
      const built0 = handoff ? handoff.spec
        : defaultSpec(seedParam ? (parseInt(seedParam, 10) | 0) : undefined, this.missionId, this.nation);
      built0.assist = this.assist;
      this.world = buildScenario(built0, this.missionId, this.nation);
      this.mission = new Mission(this.world);
    }
    this._handoff = handoff;
    // Is this the stock sortie for its seed, or one the player edited on the setup screen?
    // The debrief says which, because only the stock one is reproduced by the address alone.
    // (The help level is the player's own preference, not part of the sortie, so it is left out.)
    const built = restore ? restore.spec : handoff ? handoff.spec : null;
    const bare = (sp) => { const c = JSON.parse(JSON.stringify(sp)); delete c.assist; return JSON.stringify(c); };
    this._stock = !built || bare(built) === bare(defaultSpec(built.seed, built.scenario, built.red?.nation));
    this.world.mission = this.mission;
    this.nation = this.world.scenario.nation || this.nation;

    this.view = new SceneView(this.pipeline, this.cam, this.world);
    // Warm the model cache while the player is still on the menu or the brief.
    // The first cut to a launch should not be the first time a hull is fetched.
    preloadModels(this.world.units);
    // The bridge camera places its eye from the ship's own geometry rather than
    // from class numbers — see UnitView._measureBridgeEye.
    this.cam.bridgeEyeFor = (u) => this.view.views.get(u)?.bridgeEye || null;
    // The wheelhouse, once SceneView has built one for this ship.
    this.cam.bridgeRoomFor = (u) => (this.view._bridgeUnit === u ? this.view._bridge : null);
    // Zooming the plot in over one of our own submerged submarines takes the
    // chase camera, which follows her under — see CameraDirector.zoom.
    this.cam.subNear = (x, z) => {
      let best = null, bestD = 400;
      for (const u of this.world.units) {
        if (!u.alive || !u.isSub || u.side !== SIDE.BLUE || u.alt > -9) continue;
        const d = Math.hypot(u.x - x, u.z - z);
        if (d < bestD) { best = u; bestD = d; }
      }
      return best;
    };
    this.pipeline.setup(this.view.scene, this.camera);
    // The inset. It borrows the scene, so it has to be told which parts of it
    // are laid out for the main camera and therefore need re-framing — see
    // PipView.bindWorld.
    this.pipeline.pip.bindWorld({
      scene: this.view.scene, sky: this.view.sky, ocean: this.view.ocean,
      clouds: this.view.clouds, camDirector: this.cam,
      underwater: this.view.underwater,
    });
    this.pipDir = new PipDirector(this.pipeline.pip, this.cam, this.world);
    this._buildPipChrome();
    // Remembered across sessions: a player who had to drop to Medium to get a
    // smooth frame should not have to do it again every time they load.
    this.quality = 'high';
    try {
      const saved = localStorage.getItem('oth.quality');
      if (saved) this.quality = saved;
    } catch (e) { /* private mode */ }
    this.pipeline.setQuality(this.quality);
    this.view.setQuality(this.quality);
    this.quality = this.pipeline._quality;   // setQuality validates and may clamp
    document.body.classList.toggle(
      'cheap-ui', this.quality === 'low' || this.quality === 'medium',
    );
    this.view.setSeaState(this.world.weather.seaState);

    this.overlay = new TacticalOverlay($('overlay'), this.cam, this.world);
    this.audio = new GameAudio();
    this.hud = new Hud(this);

    this.selection = [];
    this.selectedTrack = null;
    this.pendingOrder = null;
    // A mission opens at 1x. It used to open at 4x, so a newcomer met a moving plot before
    // they had read anything; the time bar is the first thing the hint line points at.
    this.timeScale = 1;
    this.lastScale = 1;
    this.running = false;
    this.keys = new Set();
    this.autoMissileCam = true;

    this.cam.focus.set(this.world.blueGuide.x, this.world.blueGuide.z);
    this.cam.focusTarget.copy(this.cam.focus);
    this.cam.distTarget = 52000;
    this.cam.dist = 52000;

    this._wireWorld();
    this._wireInput();
    this._wireScreens();
    this._clock = new THREE.Clock();
    this._perf = [];
    // Off by default — it is a diagnostic, and an art review quite rightly
    // called it out for printing over the middle of every frame in the shipped
    // build. Shift+F brings it back when a frame rate needs explaining.
    this._perfOn = false;
  }

  /** DOM chrome for the inset. The picture is WebGL; the type is not. */
  _buildPipChrome() {
    const el = document.createElement('div');
    el.id = 'pip-frame';
    el.innerHTML = '<div class="pip-bar"><span class="pip-rec"></span><span class="pip-t"></span></div>'
      + '<i class="pip-corner tl"></i><i class="pip-corner tr"></i>'
      + '<i class="pip-corner bl"></i><i class="pip-corner br"></i>';
    document.getElementById('app').appendChild(el);
    this._pipEl = el;
    this._pipT = el.querySelector('.pip-t');
    this._pipLabel = '';
  }

  /**
   * Where the inset is allowed to live: the plot, minus the panels either side
   * and the hint strip along the bottom. Measured rather than guessed, because
   * both panels are sized by their content and change width with the layout.
   */
  _pipSafeArea() {
    const L = document.getElementById('left')?.getBoundingClientRect();
    const R = document.getElementById('right')?.getBoundingClientRect();
    const T = document.getElementById('topbar')?.getBoundingClientRect();
    const x = L ? L.right : 0;
    const right = R ? R.left : window.innerWidth;
    const y = T ? T.bottom : 0;
    // Clear of the control hint strip and the selection bar along the bottom.
    const bottom = window.innerHeight - 74;
    this.pipeline.pip.safeArea = { x, y, w: Math.max(200, right - x), h: Math.max(140, bottom - y) };
  }

  _syncPipChrome() {
    const el = this._pipEl, r = this.pipeline.pip?.rect;
    if (!el) return;
    if (!r || r.opacity < 0.02) {
      if (el.style.opacity !== '0') el.style.opacity = '0';
      this._pipShown = false;
      return;
    }
    // Re-measure as each cut opens. The panels do not exist yet when the game is
    // constructed — measuring there gave a 200 px "safe area" at the origin —
    // and they change width with the layout, so once per cut is both correct
    // and cheap: three getBoundingClientRect calls, a few times a minute.
    if (!this._pipShown) { this._pipShown = true; this._pipSafeArea(); }
    el.style.opacity = r.opacity.toFixed(3);
    el.style.left = `${Math.round(r.x)}px`;
    el.style.top = `${Math.round(r.y)}px`;
    el.style.width = `${Math.round(r.w)}px`;
    el.style.height = `${Math.round(r.h)}px`;
    const label = this.pipDir.label;
    if (label !== this._pipLabel) { this._pipLabel = label; this._pipT.textContent = label; }
  }

  // ── world event → presentation ────────────────────────────────────────────
  /**
   * May the 3D scene and the inset camera show this unit or weapon?
   *
   * The player's own side always. Anything else only while the player's picture holds it: for a
   * unit, a contact that has not faded; for a weapon, the same test the plot uses before it
   * draws a hostile round. After the sortie (the debrief and its chart review) everything is
   * shown, because by then the point is to see what was really there.
   */
  shown(x) {
    if (this._showAll || !x) return true;
    if (x.side === SIDE.BLUE) return true;
    const t = this.world.picture(SIDE.BLUE)?.find(x.id);
    if (!t || t.faded) return false;
    return x.ordered ? true : (this.world.time - t.lastUpdate) < 25;
  }

  _wireWorld() {
    // The record of the sortie for the chart review (6.3). Reads the world, never changes it.
    this.recorder = new Recorder(this.world);
    const see = (x) => this.shown(x);
    this.view.shown = see;
    this.pipDir.shown = see;
    this.world.on((ev) => {
      const cam = this.cam;
      const dist = (x, z) => Math.hypot(x - cam.focus.x, z - cam.focus.y);
      // Smoke, flash and sound from something the player's picture does not hold are not shown
      // either: a launch cloud on an empty sea gives away the ship under it.
      switch (ev.type) {
        case 'LAUNCH': {
          const o = ev.ord, u = ev.unit;
          if (u && !see(u)) break;
          if (u) {
            this.view.launchCloud(u.x, u.z, u.isAir ? u.alt : 12, o.heading,
              o.category === 'ASM' ? 1.5 : 1, o.phase === 'VLAUNCH');
          }
          this.audio.launch(o.category, dist(o.x, o.z));
          // Sea Power's signature move: when anti-ship missiles leave the rails,
          // ride one out. This used to take the MAIN camera and fly it away with
          // the round, which meant the spectacle cost you the tactical picture
          // at the exact moment you needed it — the reason it was so easy to
          // turn off. It goes in the inset now, so you get both.
          /*
           * Anything worth watching leave the rails, not just anti-ship
           * missiles: a SAM going up under a raid and a torpedo entering the
           * water are both moments the player should see. One cut per salvo,
           * and the director picks between ships that fire together.
           *
           * The old cap of 8x was backwards. High compression is exactly when
           * a launch is missed, so that is when a cut is worth most; it is only
           * at the extreme end that a five-second shot stops meaning anything.
           */
          if (this.autoMissileCam && !this._rodeSalvo?.has(o.salvoId)
            && ['ASM', 'SAM', 'TORPEDO'].includes(o.category)) {
            this._rodeSalvo = this._rodeSalvo || new Set();
            this._rodeSalvo.add(o.salvoId);
            if (this.timeScale <= 32) {
              const salvoSize = this.world.weapons.filter(x => x.alive && x.salvoId === o.salvoId).length;
              this.pipDir.offerLaunch({
                ord: o, unit: u, from: u, x: o.x, z: o.z, alt: o.alt,
                category: o.category, salvoSize,
                own: u.side === SIDE.BLUE,
                nearSelection: this.selection.includes(u) || this.selection.length === 0,
              });
            }
          }
          break;
        }
        case 'CATSHOT': {
          // An aircraft off the bow. Worth the inset: it is the one moment that
          // shows what a carrier actually is.
          if (!see(ev.unit)) break;
          // Catapult steam; a ski-jump deck has none, only the jet's own wash off the bow.
          if (ev.unit.deck?.catapults > 0) this.view.launchCloud(ev.unit.x, ev.unit.z, 22, ev.unit.heading, 1.1, false);
          this.audio.launch('ASM', dist(ev.unit.x, ev.unit.z));
          this.pipDir.offer('CATSHOT', {
            unit: ev.unit, ord: ev.aircraft, x: ev.unit.x, z: ev.unit.z, alt: 22,
          });
          break;
        }
        case 'HIT': {
          // Seen if the target is held, or the round was the player's own (they watched it go).
          if (!see(ev.target) && !see(ev.ord)) break;
          // A 450 kg warhead going off inside a frigate is not a modest event.
          // Scale with the actual charge rather than a two-bucket guess.
          const wh = ev.ord.def.warhead || 200;
          const big = wh > 300 || ev.torpedo;
          const sc = Math.min(4.2, 1.15 * Math.pow(wh / 200, 0.45)) * (ev.torpedo ? 1.6 : 1);
          this.view.boom(ev.x, ev.z, ev.torpedo ? 1 : 10, {
            scale: sc, underwater: !!ev.torpedo,
          });
          this.audio.boom(big, dist(ev.x, ev.z));
          if (ev.target && !ev.torpedo) {
            this.view.markDamage(ev.target, ev.ord.x ?? ev.x, ev.ord.z ?? ev.z);
          }
          const d = dist(ev.x, ev.z);
          if (d < 6000) this.cam.shake(clamp(1.4 - d / 6000, 0, 1.4));
          if (ev.target.side === SIDE.BLUE) this.hud.pushAlert(`${ev.target.name} HIT`, 'danger', 4);
          this.pipDir.offer('HIT', {
            unit: ev.target, x: ev.x, z: ev.z,
            orbit0: Math.atan2(ev.x - ev.target.x, ev.z - ev.target.z),
          });
          break;
        }
        case 'INTERCEPT': {
          if (ev.success) {
            this.view.boom(ev.x, ev.z, Math.max(20, ev.alt), { scale: 0.65, airburst: true });
            this.audio.boom(false, dist(ev.x, ev.z));
            this.pipDir.offer('INTERCEPT', { unit: ev.unit, x: ev.x, z: ev.z, alt: ev.alt });
          }
          break;
        }
        case 'CIWS_KILL': {
          if (ev.unit && !see(ev.unit) && !see(ev.ord)) break;
          this.view.boom(ev.x, ev.z, Math.max(8, ev.alt), { scale: 0.4, airburst: true });
          this.audio.ciws(dist(ev.x, ev.z));
          break;
        }
        case 'CIWS_FIRE': {
          const u = ev.unit, o = ev.ord;
          if (!see(u)) break;
          if (Math.hypot(u.x - cam.focus.x, u.z - cam.focus.y) < 14000) {
            const dir = new THREE.Vector3(o.x - u.x, 0, o.z - u.z).normalize();
            this.view.fx.ciwsBurst(
              new THREE.Vector3(cam.rx(u.x), 22, cam.rz(u.z)), dir,
              Math.hypot(o.x - u.x, o.z - u.z), { rounds: 5 },
            );
            this.audio.ciws(dist(u.x, u.z));
          }
          this.pipDir.offer('CIWS', { unit: u, x: o.x, z: o.z, alt: o.alt });
          break;
        }
        case 'DECOY': {
          if (ev.unit && !see(ev.unit)) break;
          this.view.fx.launchCloud(
            new THREE.Vector3(cam.rx(ev.x), 14, cam.rz(ev.z)),
            new THREE.Vector3(0, 1, 0), { scale: 1.6, color: 0xd8dde2, hot: 0xfff0d0 },
          );
          break;
        }
        case 'SUNK': {
          const u = ev.unit;
          if (!u.despawned && see(u)) {
            this.view.boom(u.x, u.z, 14, { scale: 3.2 });
            this.audio.boom(true, dist(u.x, u.z));
            this.pipDir.offer('SUNK', { unit: u, x: u.x, z: u.z, orbit0: u.heading + 2.2 });
          }
          break;
        }
        // A hostile seeker switching on is not announced from here: the warning is the
        // 'SEEKER' event below, raised when one of the player's own receivers hears it.
        case 'COACH': {
          // Important staff advice. A newcomer gets it as a card; everyone else has it in the
          // message log already.
          if (this.world.scenario.assist === 'NEWCOMER') this.hud.coach(ev);
          break;
        }
        case 'RAID_HELD': {
          // Raised by the world when the player's own picture holds something inbound, with the
          // number it holds. The opposing launch itself is no longer announced.
          if (!ev.first) { this.hud.pushAlert(`RAID COUNT NOW ${ev.count} HELD`, 'danger', 5); break; }
          this.hud.pushAlert(`VAMPIRE VAMPIRE VAMPIRE — ${ev.count} HELD INBOUND`, 'danger', 8);
          this.audio.alarm(7, 0.38);
          // Slow down for the raid, and give the speed back when it is over. It used to be
          // slowed and left there, which the decision cards never did.
          if (this.timeScale > 4 && !this._raidHold) {
            this._raidHold = { was: this.timeScale, set: 2 };
            this.setTimeScale(2);
            this.hud.pushAlert('TIME 2× — RAID INBOUND', 'info', 3);
          }
          break;
        }
        case 'CONTACT': {
          this.audio.blip();
          break;
        }
        case 'SIGNAL_OPENED': {
          // A SCORED DECISION NEEDS REAL SECONDS TO ANSWER IN.
          //
          // Deadlines are held in SIM time — a signal typically allows four
          // minutes. At 64x compression those four minutes are three and a half
          // real seconds, so the player watched decisions expire against them
          // faster than the card could be read, and the debrief then marked them
          // down for it.
          //
          // Time compression is the player's tool for skipping the empty ocean;
          // the moment something actually asks them a question, the empty ocean
          // is over. So the clock stops at 1x while the card is up — and, the
          // part that was missing, IT GOES BACK AFTERWARDS. It used to drop to
          // 4x and simply stay there, so a watch spent at 64x was silently
          // ratcheted down to a crawl by its own signal traffic and the player
          // had to keep reaching for the time bar to undo it.
          if (ev.scored) this._holdTimeForDecision();
          // Snapshot the watch as this decision opens, so the debrief can offer "replay from
          // here". Taken after the current step finishes (see _frameBody), not in the middle of it.
          if (ev.scored && ev.sig) this._decisionSavePending = ev.sig;
          break;
        }
        case 'SIGNAL_ANSWERED': {
          this._releaseTimeAfterDecision();
          break;
        }
        case 'ILLUM': case 'SEEKER': case 'TORPEDO': {
          // A torpedo in the water holds longer than a radar painting us.
          this.audio.alarm(ev.type === 'TORPEDO' ? 5 : 2.5, ev.type === 'TORPEDO' ? 0.34 : 0.26);
          break;
        }
        case 'NEUTRAL_HIT': {
          this.hud.pushAlert('NEUTRAL VESSEL STRUCK', 'danger', 8);
          break;
        }
        case 'MISSION_END': {
          this.showDebrief(ev);
          break;
        }
        default: break;
      }
    });
  }

  // ── input ─────────────────────────────────────────────────────────────────
  _wireInput() {
    const c = this.canvas;
    let dragging = null, lastX = 0, lastY = 0, downX = 0, downY = 0, moved = 0;

    c.addEventListener('contextmenu', e => e.preventDefault());

    c.addEventListener('pointerdown', (e) => {
      // Pointer capture is a nicety, not a requirement — it keeps a drag alive if
      // the pointer leaves the canvas. It THROWS for a pointer id the browser
      // does not consider active, and because it was the first statement in this
      // handler, that throw aborted the whole thing: no drag state was set, so
      // the matching pointerup did nothing and the click was swallowed. Losing
      // capture is survivable; losing every click is not.
      try { c.setPointerCapture(e.pointerId); } catch (err) { /* capture is optional */ }
      lastX = e.clientX; lastY = e.clientY; downX = e.clientX; downY = e.clientY; moved = 0;
      if (e.button === 2) dragging = 'orbit';
      else if (e.button === 1) dragging = 'pan';
      else if (e.shiftKey) {
        // Shift is the box-select modifier now — see below.
        dragging = 'select';
        this.overlay.dragBox = { x0: e.clientX, y0: e.clientY, x1: e.clientX, y1: e.clientY };
      } else {
        // LEFT-DRAG PANS THE PLOT.
        //
        // Panning used to be middle-drag only, which on a laptop trackpad is no
        // button at all — so on the machine this is played on there was no way
        // to move the view except the arrow keys. Dragging the map with the
        // primary button is what every map application does, and a plot is a
        // map. A left press that does not move is still a click, so selection
        // is unaffected; box-select moves to shift-drag.
        dragging = 'pan';
      }
    });

    window.addEventListener('pointermove', (e) => {
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      moved += Math.abs(dx) + Math.abs(dy);
      if (dragging === 'orbit') this.cam.orbit(dx, dy);
      else if (dragging === 'pan') this.cam.pan(dx, dy);
      else if (dragging === 'select' && this.overlay.dragBox) {
        this.overlay.dragBox.x1 = e.clientX;
        this.overlay.dragBox.y1 = e.clientY;
      }
      if (this.cam.mode === CAM.BRIDGE && !dragging && document.pointerLockElement === c) {
        this.cam.orbit(e.movementX * 2.2, e.movementY * 2.2);
      }
      // Hover feedback
      const hit = this.overlay.pick(e.clientX, e.clientY);
      c.style.cursor = this.pendingOrder ? 'crosshair' : (hit ? 'pointer' : 'default');
      // While an order is armed, a line from the lead unit to the cursor with the bearing,
      // distance and time of the leg, before the click commits it. The drawing code was
      // already there; nothing ever fed it.
      let preview = null;
      if (this.pendingOrder && !dragging && this.cam.mode !== CAM.BRIDGE && e.target === c) {
        const lead = this.selection.find(u => u.alive && u.side === SIDE.BLUE);
        const sea = lead && this.cam.screenToSea(
          (e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
        if (sea) {
          preview = { from: lead, to: sea, kind: this.pendingOrder,
            speed: lead.ordered?.speed > 0.5 ? lead.ordered.speed : lead.speed };
        }
      }
      this.overlay.orderPreview = preview;
    });

    window.addEventListener('pointerup', (e) => {
      const wasDrag = dragging;
      const box = this.overlay.dragBox;
      dragging = null;
      this.overlay.dragBox = null;
      if (wasDrag === 'pan' && e.button === 0) {
        if (moved <= 8) this._click(e, false);   // a press that didn't move is a click
        return;
      }
      if (wasDrag === 'select') {
        if (moved > 8 && box) {
          const hits = this.overlay.pickInBox(box.x0, box.y0, box.x1, box.y1)
            .filter(h => h.unit && h.unit.side === SIDE.BLUE && h.unit.alive);
          if (hits.length) { this.selection = hits.map(h => h.unit); this.selectedTrack = null; this.audio.ui('click'); }
          return;
        }
        this._click(e, false);
      } else if (wasDrag === 'orbit' && moved < 6) {
        this._click(e, true);
      }
    });

    // Double-click the plot to go there.
    //
    // The roster and the contact panel have always done this — double a row and
    // the camera follows that ship or jumps to that track. But the plot IS the
    // primary display, and the symbol on it is the same object as the row: if
    // one responds to a double-click and the other ignores it, the interface is
    // teaching two different rules for the same act.
    c.addEventListener('dblclick', (e) => {
      if (this.cam.mode === CAM.BRIDGE) return;
      if (this.pendingOrder) return;          // mid-order; the click means a waypoint
      e.preventDefault();
      const hit = this.overlay.pick(e.clientX, e.clientY);

      // A round in flight: ride it. This is the single best-looking thing the
      // game does, and until now the only way to reach it was to know that V was
      // the key for it. Double-clicking the thing you want to watch is what
      // everyone tries first.
      if (hit?.ord && hit.ord.alive) {
        if (this.cam.rideMissile(hit.ord)) {
          this.autoMissileCam = false;   // an explicit choice outranks the director
          this.audio.ui('confirm');
          return;
        }
      }
      // A unit we own: chase it, exactly as the roster does.
      if (hit?.unit && hit.unit.alive) {
        this.selectUnit(hit.unit, false);
        this.cam.follow(hit.unit);
        this.audio.ui('confirm');
        return;
      }
      // A contact: close on its position, exactly as the contact panel does.
      if (hit?.track) {
        this.selectTrack(hit.track);
        this.cam.jumpTo(hit.track.x, hit.track.z, 26000);
        this.audio.ui('confirm');
        return;
      }
      // Empty water: step the camera in toward that point rather than doing
      // nothing. Every map in every strategy game does this, and a plot that
      // ignores a double-click on open sea feels broken even when it isn't.
      const sea = this.cam.screenToSea(
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1,
      );
      if (sea) {
        this.cam.jumpTo(sea.x, sea.z, Math.max(900, this.cam.distTarget * 0.42));
        this.audio.ui('click');
      }
    });

    c.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.cam.zoom(e.deltaY);
    }, { passive: false });

    window.addEventListener('keydown', (e) => {
      // A menu, briefing or debrief is a page: the scroll keys scroll it. Focus sits on the body,
      // which does not scroll, so Page Down and the arrows did nothing and Space paused the game
      // behind the menu instead.
      if (this._scrollScreenKey(e)) return;
      if (e.repeat) return;
      this.keys.add(e.code);
      this._key(e);
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));

    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.pipeline.resize();
      this.overlay.resize();
      this._pipSafeArea();
    });

    window.addEventListener('blur', () => this.keys.clear());
  }

  _click(e, right) {
    if (this.cam.mode === CAM.BRIDGE) return;
    const sea = this.cam.screenToSea(
      (e.clientX / window.innerWidth) * 2 - 1,
      -(e.clientY / window.innerHeight) * 2 + 1,
    );

    if (!right && this.pendingOrder) {
      if (!sea) return;
      if (this.pendingOrder === 'MOVE') {
        for (const u of this.selection) u.orderWaypoint(sea.x, sea.z, { append: e.shiftKey });
        this.audio.ui('confirm');
      } else if (this.pendingOrder === 'SEARCH') {
        for (const u of this.selection) {
          if (!u.isAir) continue;
          u.setSearchPattern(sea.x, sea.z, 300000, 190000, 0, 58000);
          u.setEmcon(EMCON.RESTRICTED);
        }
        this.world.comms.push({
          t: this.world.time, from: this.selection[0]?.name || 'AIR', priority: 'ROUTINE',
          text: 'Commencing expanding ladder search. Surface-search radar to intermittent sweeps.',
        });
        this.audio.ui('confirm');
      }
      /*
       * The order mode STAYS ARMED until it is cancelled.
       *
       * It used to clear itself after one click unless shift was held, which
       * made a second waypoint order silently impossible: the mode was gone, so
       * the next click fell through to the selection branch, and a click on open
       * sea there clears the selection. Directing a unit to one point and then
       * to another — the most ordinary thing anyone does with this — dropped the
       * selection and left the first waypoint standing.
       *
       * The HUD has always told the player "SHIFT to queue, ESC to cancel",
       * which describes a mode that persists. This makes the code agree with it:
       * shift means queue, escape means cancel, and clicking means order.
       */
      return;
    }

    const hit = this.overlay.pick(e.clientX, e.clientY);
    if (right) {
      // Right-click on the sea = steer there; on a hostile track = designate it.
      if (hit && hit.track && !hit.track.own && hit.track.identity !== IDENT.FRIEND) {
        this.selectTrack(hit.track);
        return;
      }
      if (sea && this.selection.length) {
        for (const u of this.selection) u.orderWaypoint(sea.x, sea.z, { append: e.shiftKey });
        this.audio.ui('click');
        // A right-click is a complete order in itself, so it also ends an armed
        // mode rather than leaving the crosshair up afterwards.
        this.pendingOrder = null;
      }
      return;
    }

    if (hit) {
      if (hit.unit && hit.unit.side === SIDE.BLUE) this.selectUnit(hit.unit, e.shiftKey);
      else if (hit.track) this.selectTrack(hit.track);
      return;
    }

    /*
     * SELECT A UNIT, CLICK THE SEA, IT GOES THERE.
     *
     * This is the one thing everybody tries first, and until now it did the
     * opposite: a click on open water cleared the selection, so the intuitive
     * gesture threw away the thing you had just selected. Moving a ship
     * required either arming a mode first or knowing to use the right button —
     * neither of which is discoverable, and one of which does not exist on a
     * trackpad.
     *
     * Escape still clears the selection, and clicking another unit still
     * selects it, so nothing is lost by making the empty-water click mean the
     * order the player was trying to give.
     */
    if (sea && this.selection.length) {
      for (const u of this.selection) u.orderWaypoint(sea.x, sea.z, { append: e.shiftKey });
      this.audio.ui('confirm');
      const lead = this.selection[0];
      this.world.comms.push({
        t: this.world.time, from: lead.name, priority: 'ROUTINE',
        text: this.selection.length > 1
          ? `${this.selection.length} units coming to new course.`
          : (e.shiftKey ? 'Waypoint added.' : 'Coming to new course.'),
      });
      return;
    }
    if (!e.shiftKey) { this.selection = []; this.selectedTrack = null; }
  }

  /** Scroll keys on a full-screen page (menu, briefing, help, debrief). True if handled. */
  _scrollScreenKey(e) {
    const steps = { PageDown: 0.9, PageUp: -0.9, ArrowDown: 60, ArrowUp: -60, Space: e.shiftKey ? -0.9 : 0.9, Home: -Infinity, End: Infinity };
    if (!(e.code in steps) || e.metaKey || e.ctrlKey || e.altKey) return false;
    const a = document.activeElement;
    if (a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return false;
    // Space on a focused button presses it, as it should.
    if (e.code === 'Space' && a && /^(BUTTON|A)$/.test(a.tagName)) return false;
    const screen = [...document.querySelectorAll('.screen')]
      .find(x => !x.classList.contains('gone') && !x.classList.contains('hidden'));
    if (!screen) return false;
    const scrolls = (x) => /(auto|scroll)/.test(getComputedStyle(x).overflowY) && x.scrollHeight > x.clientHeight + 2;
    const box = scrolls(screen) ? screen : [...screen.querySelectorAll('*')].find(scrolls);
    if (!box) return false;
    // A focused element inside a scroller that is not this one keeps its own keys.
    if (a && a !== document.body && !box.contains(a) && screen.contains(a) && a.closest('[class*=scroll], .brief')) return false;
    e.preventDefault();
    const st = steps[e.code];
    const dy = Math.abs(st) <= 1 ? st * box.clientHeight : st;
    if (dy === -Infinity) box.scrollTop = 0;
    else if (dy === Infinity) box.scrollTop = box.scrollHeight;
    else box.scrollTop += dy;
    return true;
  }

  _key(e) {
    const k = e.code;
    if (k === 'Escape') {
      const enc = $('screen-enc');
      if (enc && !enc.classList.contains('gone')) { this.closeEncyclopedia(); return; }
      if (this.hud.engage) { this.hud.closeEngage(); return; }
      if (this.hud._objOpen) { this.hud.toggleObjectives(false); return; }
      if (this.pendingOrder) { this.pendingOrder = null; return; }
      if (this.cam.mode === CAM.MISSILE) { this.cam.exitMissile(); return; }
      if (this.cam.mode === CAM.BRIDGE) { document.exitPointerLock?.(); this.cam.setTactical(); return; }
      this.selection = []; this.selectedTrack = null;
      return;
    }
    if (k === 'Space') { e.preventDefault(); this.setTimeScale(this.timeScale === 0 ? this.lastScale || 4 : 0); return; }
    if (k === 'KeyM') {
      // Three stops: the sea, the chart, and the whole theatre.
      //
      // The theatre stop frames every unit the player actually holds — their own
      // force plus every live contact — so "show me everything" is one key rather
      // than scrolling the plot around with the arrows trying to find the edges
      // of a fight that is six hundred kilometres across.
      const d = this.cam.dist;
      if (d < 30000) {
        this.cam.distTarget = 90000;
      } else if (d < 200000) {
        const pts = [];
        for (const u of this.world.units) {
          if (!u.alive || u.despawned) continue;
          if (u.side === SIDE.BLUE) pts.push({ x: u.x, z: u.z });
        }
        const table = this.world.picture(SIDE.BLUE);
        if (table) for (const t of table.list) if (!t.faded) pts.push({ x: t.x, z: t.z });
        const obj = this.world.scenario?.objectivePoint;
        if (obj) pts.push({ x: obj.x, z: obj.z });
        this.cam.frameAll(pts);
        this.hud.pushAlert('THEATRE VIEW', 'info', 1.8);
      } else {
        this.cam.distTarget = 3000;
      }
      return;
    }
    if (k === 'KeyF') {
      // Shift+F toggles the frame-time readout; plain F still follows.
      if (e.shiftKey) {
        this._perfOn = !this._perfOn;
        $('perf').classList.toggle('on', this._perfOn);
        return;
      }
      if (this.selection[0]) this.cam.follow(this.selection[0]);
      return;
    }
    if (k === 'KeyB') { if (this.selection[0]) this.boardUnit(this.selection[0]); return; }
    if (k === 'KeyE') { if (this.selectedTrack) this.hud.openEngage(this.selectedTrack); return; }
    if (k === 'KeyO') { this.hud.toggleObjectives(); return; }
    if (k === 'KeyV') {
      if (this.cam.mode === CAM.MISSILE) this.cam.exitMissile();
      else {
        const o = this.world.weapons.find(x => x.alive && x.side === SIDE.BLUE && x.category === 'ASM')
          || this.world.weapons.find(x => x.alive && x.category === 'ASM');
        if (o) this.cam.rideMissile(o);
      }
      return;
    }
    if (k === 'KeyT') { this.overlay.showWeb = !this.overlay.showWeb; return; }
    if (k === 'F1') { e.preventDefault(); this.openEncyclopedia(this._manualSubject()); return; }
    if (k === 'KeyR') { this.overlay.showRings = !this.overlay.showRings; return; }
    if (k === 'KeyL') { this.overlay.showLabels = !this.overlay.showLabels; return; }
    if (k === 'KeyG') { this.beginOrder('MOVE'); return; }
    if (k === 'Tab') {
      e.preventDefault();
      const blue = this.world.units.filter(u => u.alive && u.side === SIDE.BLUE);
      const i = blue.indexOf(this.selection[0]);
      const n = blue[(i + 1) % blue.length];
      if (n) { this.selectUnit(n, false); this.cam.jumpTo(n.x, n.z); }
      return;
    }
    if (k.startsWith('Digit')) {
      const n = +k.slice(5);
      if (n >= 1 && n <= 4 && this.selection.length) { this.orderEmcon(EMCON_ORDER[n - 1]); return; }
    }
    if (this.cam.mode === CAM.BRIDGE) {
      const u = this.cam.bridgeUnit;
      if (!u) return;
      if (k === 'KeyW') u.ordered.speed = clamp(u.ordered.speed + u.cls.maxSpeed * 0.22, 0, u.maxSpeedNow);
      if (k === 'KeyS') u.ordered.speed = clamp(u.ordered.speed - u.cls.maxSpeed * 0.22, 0, u.maxSpeedNow);
    }
  }

  // ── orders ────────────────────────────────────────────────────────────────
  selectUnit(u, add) {
    if (add) {
      if (this.selection.includes(u)) this.selection = this.selection.filter(x => x !== u);
      else this.selection.push(u);
    } else this.selection = [u];
    this.audio.ui('click');
  }

  selectTrack(t) {
    this.selectedTrack = t;
    this.overlay.selectedTrack = t;
    this.audio.ui('click');
  }

  beginOrder(kind) { this.pendingOrder = this.pendingOrder === kind ? null : kind; }

  orderEmcon(e) {
    // Say so on screen. Keys 1 to 4 change what a ship is radiating, which is the most
    // consequential setting in the game, and the only acknowledgement was a line in the
    // message log. A stray key press silenced or lit up a ship without the player noticing.
    const NAME = { [EMCON.SILENT]: 'ALPHA — SILENT, NOTHING RADIATING', [EMCON.PASSIVE]: 'BRAVO — LISTENING ONLY',
      [EMCON.RESTRICTED]: 'CHARLIE — OCCASIONAL SURFACE-SEARCH SWEEPS', [EMCON.FULL]: 'DELTA — EVERYTHING RADIATING' };
    let changed = 0, last = null;
    for (const u of this.selection) {
      if (u.ordered.emcon !== e) { changed++; last = u; }
    }
    if (changed) {
      const who = changed === 1 ? last.name : `${changed} UNITS`;
      this.hud.pushAlert(`${who}: EMCON ${NAME[e] || e}`, e === EMCON.FULL ? 'warn' : 'info', 4);
    }
    for (const u of this.selection) {
      if (u.setEmcon(e)) {
        this.world.comms.push({
          t: this.world.time, from: u.name, priority: 'ROUTINE',
          text: `Setting ${e === EMCON.SILENT ? 'EMCON ALPHA' : e === EMCON.PASSIVE ? 'EMCON BRAVO' : e === EMCON.RESTRICTED ? 'EMCON CHARLIE' : 'EMCON DELTA'}.`,
        });
      }
    }
    this.audio.ui('confirm');
  }

  orderSpeed(frac) {
    for (const u of this.selection) {
      u.ordered.speed = u.cls.maxSpeed * frac;
      // Remembered, so a patrol or an orbit flies at the speed ordered instead
      // of putting it back to cruise on the next step — see Unit.speedOrder.
      u.speedOrder = u.ordered.speed;
    }
    this.audio.ui('click');
  }

  orderDepth(v) {
    for (const u of this.selection) {
      if (u.isSub) u.depthOrdered = v;
      else if (u.isAir) u.ordered.alt = clamp(v, 200, u.cls.maxAlt);
    }
    this.audio.ui('click');
  }

  orderRoe(r) {
    for (const u of this.selection) u.ordered.roe = r;
    this.audio.ui('confirm');
  }

  rejoinScreen(u) {
    const guide = this.world.blueGuide;
    if (!guide || u === guide || !guide.alive) return;
    const i = this.world.units.filter(x => x.side === SIDE.BLUE && x.isSurface).indexOf(u);
    const slots = [[-35, 22000], [35, 22000], [180, 12000], [155, 6500], [-155, 7200], [0, 26000]];
    const s = slots[i % slots.length];
    u.station = { guide, relBearing: s[0] * Math.PI / 180, range: s[1] };
    u.waypoints.length = 0; u.patrol = null;
    this.audio.ui('confirm');
  }

  /**
   * The escort's helicopter, through the deck like everything else.
   *
   * This used to call launchAircraft directly, which meant an escort could put
   * an unlimited number of Seahawks in the air instantly while the carrier
   * three miles away needed ten minutes to arm one. Every ship's hangar is a
   * deck now, so this goes through the same scheduler — but each escort starts
   * the watch with an alert aircraft already armed and on the pad, so the
   * button still does what it always did the first time it is pressed. After
   * that the player is paying the same ten minutes anybody else pays.
   */
  launchHelo(parent) {
    const d = parent.deck;
    if (!d) return;
    const ready = d.count('READY', 'MH60R');
    if (ready > 0) {
      const ld = d.frames.find(f => f.state === 'READY' && f.type === 'MH60R')?.loadout || 'ASW';
      d.launch('MH60R', ld, 1);
      this.audio.ui('confirm');
      this.hud.pushAlert(`${parent.name} — Seahawk to the pad`, 'info', 3);
    } else if (d.count('PREPPING', 'MH60R') > 0) {
      const f = d.frames.find(x => x.state === 'PREPPING' && x.type === 'MH60R');
      this.audio.ui('deny');
      this.hud.pushAlert(`${parent.name} — aircraft arming, ${fmt.dur(Math.max(0, f.timer))} to go`, 'warn', 4);
    } else if (d.prep('MH60R', 'ASW', 1)) {
      this.audio.ui('confirm');
      this.hud.pushAlert(`${parent.name} — arming the Seahawk, ten minutes`, 'info', 4);
    } else {
      this.audio.ui('deny');
      this.hud.pushAlert(`${parent.name} — no aircraft available`, 'warn', 4);
    }
    this.hud.dirty = true;
  }

  // ── save and load ─────────────────────────────────────────────────────────
  saveGame() {
    if (!this.running) { this.hud.pushAlert('Nothing to save yet', 'warn', 3); return; }
    const r = writeSave(this);
    if (r.ok) {
      this.audio.ui('confirm');
      this.hud.pushAlert(`WATCH SAVED — ${r.count} save${r.count === 1 ? '' : 's'} held`
        + (r.trimmed ? ' (older ones dropped for space)' : ''), 'info', 4);
    } else {
      this.audio.ui('deny');
      this.hud.pushAlert(r.error || 'Save failed', 'danger', 6);
    }
    this.hud.dirty = true;
  }

  /**
   * Loading goes through a reload, like every other change of world in this
   * game. The view, HUD, overlay and inset are all wired to the world they were
   * constructed with, and swapping it underneath them leaves every unit view
   * pointing at a ship that no longer exists.
   */
  loadGame(at) {
    const rec = listSaves().find(s => s.at === at);
    if (!rec) { this.audio.ui('deny'); return; }
    try {
      sessionStorage.setItem('oth.load', JSON.stringify(rec.data));
    } catch (e) {
      this.hud.pushAlert('Could not hand the save across — storage is full', 'danger', 6);
      return;
    }
    location.reload();
  }

  openSaves() {
    this.hud.openSaves();
  }

  // ── flight deck ───────────────────────────────────────────────────────────
  deckPrep(ship, type, loadoutId, n) {
    const got = ship.deck?.prep(type, loadoutId, n) || 0;
    if (got) {
      this.audio.ui('confirm');
      const ld = loadout(type, loadoutId);
      this.hud.pushAlert(`${ship.name} — ${got} armed for ${ld.name}, up in ${Math.round(ld.prep / 60)} min`, 'info', 4);
    } else {
      this.audio.ui('deny');
      this.hud.pushAlert(`${ship.name} — no deck space or no ordnance for that fit`, 'warn', 4);
    }
    this.hud.dirty = true;
    this.hud._deckBody();
  }

  deckStandDown(ship, type, loadoutId, n) {
    if (ship.deck?.standDown(type, loadoutId, n)) this.audio.ui('confirm');
    else this.audio.ui('deny');
    this.hud.dirty = true;
    this.hud._deckBody();
  }

  deckLaunch(ship, type, loadoutId, n) {
    const got = ship.deck?.launch(type, loadoutId, n) || 0;
    if (got) {
      this.audio.ui('confirm');
      this.hud.pushAlert(`${ship.name} — ${got} to the catapults`, 'info', 4);
    } else this.audio.ui('deny');
    this.hud.dirty = true;
    this.hud._deckBody();
  }

  /**
   * Send every airborne strike aircraft at a designated contact.
   *
   * The player designates a TRACK, not a ship — so the strike inherits whatever
   * error the track carries. A six-minute flight against a stale bearing-only
   * fix puts two LRASM where the cruiser was, and that is the honest answer.
   */
  taskStrike(track) {
    if (!track) return;
    const pkg = this.world.units.filter(u => u.alive && u.side === SIDE.BLUE && u.isAir
      && u.airRole === 'STRIKE' && !u.rtb && !u.strikeTrack);
    if (!pkg.length) {
      this.audio.ui('deny');
      this.hud.pushAlert('No strike aircraft airborne. Arm an anti-ship fit on the carrier.', 'warn', 5);
      return;
    }
    for (const u of pkg) { u.strikeTrack = track; u._ingressAt = 0; }
    this.audio.ui('confirm');
    this.hud.pushAlert(`${pkg.length} aircraft tasked against ${track.label || 'contact'}`, 'info', 5);
    this.world.comms.push({
      t: this.world.time, from: pkg[0].name, priority: 'PRIORITY',
      text: `Package of ${pkg.length} outbound on ${track.label || 'the surface contact'}. Feet wet.`,
    });
    this.hud.dirty = true;
  }

  dropBuoy(u) {
    const b = this.world.dropSonobuoy(u);
    if (b) this.audio.ui('confirm');
    else this.audio.ui('deny');
  }

  toggleDip(u) {
    if (!u?.cls?.helo) return;
    if (u.dip) {
      u.dip = null;
      u.setOrbit(u.x, u.z, 6000);
      this.hud.pushAlert(`${u.name} — sonar raised, resuming patrol`, 'info', 4);
    } else {
      u.setDip(u.x, u.z);
      this.hud.pushAlert(`${u.name} — dipping on this datum`, 'info', 4);
    }
    this.audio.ui('confirm');
  }

  boardUnit(u) {
    if (!u || u.isAir || u.isSub) return;
    this.cam.board(u);
    this.canvas.requestPointerLock?.();
  }

  eligibleShooters(track) {
    return this.world.units.filter(u =>
      u.alive && u.side === SIDE.BLUE &&
      (u.cls.weapons || []).some(w => {
        const d = weapon(w.id);
        const ok = track.domain === DOMAIN.SUBSURFACE
          ? d.category === 'TORPEDO'
          : (track.domain === DOMAIN.AIR || track.domain === DOMAIN.MISSILE)
            ? d.category === 'SAM'
            : d.category === 'ASM';
        return ok && u.ammo(w.id) > 0;
      }));
  }

  weaponOptions(track, shooters) {
    const cats = track.domain === DOMAIN.SUBSURFACE ? ['TORPEDO']
      : (track.domain === DOMAIN.AIR || track.domain === DOMAIN.MISSILE) ? ['SAM'] : ['ASM'];
    const ids = new Set();
    for (const s of shooters) for (const w of s.cls.weapons || []) {
      if (cats.includes(weapon(w.id).category)) ids.add(w.id);
    }
    return [...ids].map(id => {
      const d = weapon(id);
      let total = 0, inRange = false;
      for (const s of shooters) {
        const n = s.ammo(id);
        if (n <= 0) continue;
        const r = Math.hypot(track.x - s.x, track.z - s.z);
        if (r < d.range * 0.95) { total += n; inRange = true; }
      }
      return { id, total, inRange, range: d.range };
    }).sort((a, b) => b.range - a.range);
  }

  fireSalvo(track, weaponId, count, seekerRange) {
    const d = weapon(weaponId);
    const shooters = this.eligibleShooters(track)
      .filter(s => s.ammo(weaponId) > 0 && Math.hypot(track.x - s.x, track.z - s.z) < d.range * 0.95)
      .sort((a, b) => b.ammo(weaponId) - a.ammo(weaponId));
    if (!shooters.length) return { fired: 0, reason: 'no shooter in range' };

    // Spread the salvo across every shooter that can reach, so no single ship
    // empties its cells and the rounds arrive from more than one bearing.
    let remaining = count;
    const per = [];
    for (const s of shooters) per.push({ s, n: 0 });
    let idx = 0, guard = 0;
    while (remaining > 0 && guard++ < 500) {
      const p = per[idx % per.length];
      if (p.s.ammo(weaponId) > p.n) { p.n++; remaining--; }
      idx++;
      if (per.every(q => q.s.ammo(weaponId) <= q.n)) break;
    }
    // Coordinated time on top, computed ONCE across the whole raid. Working it
    // out per shooter (which is what happens if you let world.engage derive it)
    // means each ship's rounds arrive when they personally get there — the
    // Poseidon's two missiles turn up nine minutes ahead of the destroyers' six
    // and are shot down on their own. Arriving together is the entire point.
    const now = this.world.time;
    let slowest = 0;
    for (const p of per) {
      if (p.n <= 0) continue;
      slowest = Math.max(slowest, Math.hypot(track.x - p.s.x, track.z - p.s.z) / d.speed);
    }
    const arrival = now + slowest + 45;
    let fired = 0, salvoId = null;
    for (const p of per) {
      if (p.n <= 0) continue;
      const r = this.world.engage([p.s], track, weaponId, p.n, {
        seekerActivateRange: seekerRange, timeOnTop: arrival,
      });
      fired += r.fired;
      salvoId = salvoId || r.salvoId;
    }
    if (fired) this._rodeSalvo = new Set();
    return { fired, salvoId };
  }

  /**
   * Alpha strike: commit every anti-ship weapon that can reach, from every ship
   * that has one, on a single shared time-on-top.
   *
   * This exists because the arithmetic of the defence demands it. A modern
   * surface action group can service twenty-odd subsonic rounds in the two
   * minutes they are inside its horizon; beating it is not a matter of aiming
   * better, it is a matter of sending more than it can service, all arriving at
   * once. Doing that one weapon type at a time — which is all the per-weapon
   * dialog can do — hands the defender three separate small raids to defeat in
   * sequence. This is the button that turns the lesson into an action.
   */
  /**
   * Who would fire what in an alpha strike on this track, without firing it.
   *
   * One list, used both by the strike itself and by the forecast the panel shows before the
   * player confirms, so the preview is of exactly the strike that will be ordered.
   */
  alphaPlan(track) {
    const out = { plan: [], slowest: 0, total: 0 };
    if (!track) return out;
    const cats = track.domain === DOMAIN.SUBSURFACE ? ['TORPEDO'] : ['ASM'];
    for (const u of this.world.units) {
      if (!u.alive || u.side !== SIDE.BLUE) continue;
      for (const w of u.cls.weapons || []) {
        const d = weapon(w.id);
        if (!cats.includes(d.category)) continue;
        const n = u.ammo(w.id);
        if (n <= 0) continue;
        const r = Math.hypot(track.x - u.x, track.z - u.z);
        if (r > d.range * 0.95) continue;
        out.plan.push({ u, id: w.id, n, tof: r / d.speed });
        out.slowest = Math.max(out.slowest, r / d.speed);
        out.total += n;
      }
    }
    return out;
  }

  alphaStrike(track) {
    if (!track) return { fired: 0 };
    const now = this.world.time;
    const { plan, slowest } = this.alphaPlan(track);
    if (!plan.length) return { fired: 0, reason: 'nothing in range' };
    const arrival = now + slowest + 45;
    let fired = 0, salvoId = null;
    const kinds = new Set();
    for (const p of plan) {
      const res = this.world.engage([p.u], track, p.id, p.n, { timeOnTop: arrival });
      fired += res.fired;
      salvoId = salvoId || res.salvoId;
      if (res.fired) kinds.add(weapon(p.id).name);
    }
    if (fired) {
      this._rodeSalvo = new Set();
      this.world.comms.push({
        t: now, from: 'TF-44 CO', priority: 'FLASH',
        text: `ALPHA STRIKE. ${fired} rounds committed on ${track.id} — ${[...kinds].join(', ')}. Every round arrives together in ${Math.round(slowest / 60)} minutes. Hold that track.`,
      });
    }
    return { fired, salvoId };
  }

  setTimeScale(s) {
    if (s !== 0) this.lastScale = s;
    this.timeScale = s;
    this.audio.ui('click');
  }

  // ── screens ───────────────────────────────────────────────────────────────
  /**
   * Screens cross-fade rather than cut. `.hidden` drives the opacity transition
   * and `.gone` takes the element out of the layout once the fade has finished,
   * so a faded-out screen still cannot eat clicks meant for the one behind it.
   */
  /**
   * The recognition manual. Openable from the menu, and from anywhere in a
   * watch — passing a class or weapon id lands straight on that page, which is
   * what makes it useful mid-engagement rather than only before one.
   */
  /**
   * What the manual should open on: whatever the player is looking at. A
   * selected own unit opens its own class; a designated contact opens the class
   * it has been identified as, when we know it well enough to say.
   */
  _manualSubject() {
    const u = this.selection[0];
    if (u) return u.cls.id;
    const t = this.selectedTrack;
    if (t && t.truthRef && t.identityLocked) return t.truthRef.cls.id;
    return null;
  }

  openEncyclopedia(entryId = null) {
    if (!this.enc) this.enc = new Encyclopedia();
    this.enc.open(entryId);
    this._showScreen('screen-enc');
    this.holdTimeForPanel('manual');
  }

  /** The manual at one of its "How it works" pages. False if there is no page on that topic. */
  openDoctrine(topic) {
    if (!principle(topic)) return false;
    this.openEncyclopedia(`how:${topic}`);
    return true;
  }

  closeEncyclopedia() {
    this._hideScreen('screen-enc');
    this.releaseTimeAfterPanel('manual');
  }

  /**
   * The clock stops while a panel that has to be READ is open, and comes back when it closes.
   *
   * The manual, the firing panel, the flight deck and the saved watches all sat on top of a
   * running war. A learner who opened the manual at 32x to look up the ship in front of them
   * came back twenty game minutes later, possibly under attack, so the one thing a learner
   * should use freely cost them time. A review against other games in the genre listed "no
   * pause" among the mistakes to avoid; this is the same mistake one screen at a time.
   *
   * Several panels can be open at once, so the hold counts them and lets go with the last.
   * Like the decision hold below, it only gives the speed back if the scale is still where
   * this put it: a player who changes speed with a panel open has taken the wheel.
   */
  holdTimeForPanel(key) {
    if (!this.running) return;                 // menus: there is no clock yet
    if (!this._panelHold) {
      this._panelHold = { was: this.timeScale, keys: new Set() };
      this.timeScale = 0;                      // not setTimeScale: no click, and lastScale stays the player's
    }
    this._panelHold.keys.add(key);
  }

  releaseTimeAfterPanel(key) {
    const h = this._panelHold;
    if (!h) return;
    h.keys.delete(key);
    if (h.keys.size) return;
    this._panelHold = null;
    if (this.timeScale !== 0 || !h.was) return;   // the player took the wheel, or it was already paused
    // A decision card that arrived while the panel was open still gets its real seconds.
    const pending = this.world.signals.active.some(x => !x.resolved && x.choices?.length);
    if (pending && h.was > 1) {
      this._decisionHold = this._decisionHold || { was: h.was, set: 1 };
      this.timeScale = 1;
      return;
    }
    this.timeScale = h.was;
  }

  /** Give back the speed a raid alert took, once nothing inbound has been held for a while. */
  _releaseTimeAfterRaid() {
    const h = this._raidHold;
    if (!h) return;
    const r = this.world.raid;
    if (r && (r.held > 0 || this.world.time - r.lastHeldAt < 30)) return;
    this._raidHold = null;
    if (this.timeScale !== h.set) return;      // the player took the wheel; leave it
    this.setTimeScale(h.was);
    this.hud.pushAlert(`TIME ${h.was}× RESUMED`, 'info', 2.5);
  }

  _hideScreen(id) {
    const e = $(id);
    e.classList.add('hidden');
    clearTimeout(e._goneT);
    e._goneT = setTimeout(() => e.classList.add('gone'), 600);
  }

  _showScreen(id) {
    const e = $(id);
    clearTimeout(e._goneT);
    e.classList.remove('gone');
    // One frame with `gone` removed but `hidden` still set, so the browser has a
    // starting opacity to transition FROM. Without it the fade never plays.
    requestAnimationFrame(() => requestAnimationFrame(() => e.classList.remove('hidden')));
  }

  /**
   * The mission picker on the menu.
   *
   * Choosing a different mission REBUILDS the world, because a scenario decides
   * the forces, the clock, the objectives and the sea state — there is no
   * meaningful sense in which you can switch mission without starting again.
   * The rebuild happens here rather than through a reload because nothing has
   * started yet: the view is showing an attract shot and no state is worth
   * preserving.
   */
  _buildMissionPicker() {
    const host = $('mission-pick');
    if (!host) return;
    host.innerHTML = '';
    // The drills: one row of small cards, one idea each, above the missions.
    const drills = document.createElement('div');
    drills.className = 'drill-row';
    drills.innerHTML = '<div class="drill-h">Drills · one idea each, about ten minutes</div>';
    for (const d of DRILLS) {
      const b = document.createElement('button');
      b.className = `mcard drill${d.id === this.missionId ? ' on' : ''}`;
      b.innerHTML = `<div class="mt">${d.name.replace(/^DRILL \d+ · /, '')}</div>`
        + `<div class="mg">Drill ${d.drill.order}</div>`
        + `<div class="mb">${d.drill.idea}</div>`
        + `<div class="mr">${cardLine(d.id)}</div>`;
      b.title = d.blurb;
      b.onclick = () => { this.selectMission(d.id); };
      drills.appendChild(b);
    }
    host.appendChild(drills);
    for (const d of MISSIONS) {
      const b = document.createElement('button');
      b.className = `mcard${d.id === this.missionId ? ' on' : ''}`;
      // How long it runs and how hard it is, on the card. Both were written for every mission
      // and neither was shown, so nothing told a newcomer which one to start with.
      const hours = d.timeLimit / 3600;
      const length = hours < 2 ? `${Math.round(hours * 60)} MIN` : `${+hours.toFixed(1)} H`;
      b.innerHTML = `<div class="mt">${d.name.replace(/^OPERATION /, '')}</div>`
        + `<div class="mg">${d.tag}</div>`
        + `<div class="ml"><span>${MISSIONS.indexOf(d) + 1} OF ${MISSIONS.length}</span><span>UP TO ${length}</span></div>`
        + `<div class="mb">${d.blurb}</div>`
        + (d.difficulty ? `<div class="md">${d.difficulty}.</div>` : '')
        + `<div class="mr">${cardLine(d.id)}</div>`;
      b.onclick = () => { this.selectMission(d.id); };
      host.appendChild(b);
    }
    host.appendChild(this._dailyCard());
    host.appendChild(this._campaignCard());
    this._buildOpforPicker();
    this._buildAssistPicker();
  }

  /**
   * Today's sortie: one mission, one navy and one seed, the same for everyone on the same day.
   *
   * Worked out from the date alone (UTC), so two people who both press it are fighting the same
   * sea and can compare a debrief. It only became possible when a sortie became repeatable from
   * its seed. The mission and the navy rotate by day.
   */
  _daily() {
    const now = new Date();
    const date = `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}-${String(now.getUTCDate()).padStart(2, '0')}`;
    const dayNo = Math.floor(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) / 86400000);
    let h = 2166136261;
    for (let i = 0; i < date.length; i++) { h ^= date.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    const navies = availableOpfor();
    const mission = MISSIONS[dayNo % MISSIONS.length];
    const navy = navies[dayNo % navies.length];
    const seed = (h & 0x7fffffff) || 1;
    return { date, mission, navy, seed,
      url: `${location.pathname}?mission=${mission.id}&opfor=${navy.id}&seed=${seed}&daily=${date}` };
  }

  // ── campaign (6.4) ─────────────────────────────────────────────────────────
  _campaignState() {
    try { return JSON.parse(localStorage.getItem('oth.campaign') || 'null'); } catch (e) { return null; }
  }

  _campaignSave(st) {
    try {
      if (st) localStorage.setItem('oth.campaign', JSON.stringify(st));
      else localStorage.removeItem('oth.campaign');
    } catch (e) { /* private mode: the campaign lasts as long as the page */ }
  }

  /** Launch the campaign's current mission. */
  _campaignLaunch(st) {
    const c = campaignById(st.id);
    // Every hull a mission needs may already be gone. Then there is nobody to send: the mission
    // is recorded as not sailed and the campaign moves to the next one that can be.
    const skipped = [];
    let spec = null;
    while (st.step < c.missions.length) {
      spec = campaignSpec(st);
      let sails = true;
      try { sails = !!buildScenario(JSON.parse(JSON.stringify(spec)), spec.scenario).blueGuide; } catch (e) { sails = true; }
      if (sails) break;
      skipped.push(scenarioById(c.missions[st.step]).name);
      st.results = [...(st.results || []), { mission: c.missions[st.step], status: 'NOT SAILED', rank: '—', total: 0 }];
      st.step += 1;
      spec = null;
    }
    if (skipped.length) alert(`${skipped.join(' and ')} could not be sailed: every ship ${skipped.length > 1 ? 'they' : 'it'} needed has been lost.${spec ? '' : ' That was the last of the campaign.'}`);
    if (!spec) {
      this._campaignArchive(st, 'No ship left to send.');
      this._campaignSave(null);
      this._buildMissionPicker();
      return;
    }
    this._campaignSave(st);
    spec.assist = this.assist;
    this._launchMission(spec);
  }

  /** The menu card: start the campaign, or carry on with the one in progress. */
  _campaignCard() {
    const c = CAMPAIGNS[0];
    const st = this._campaignState();
    const b = document.createElement('button');
    b.className = 'mcard campaign';
    const names = c.missions.map(id => scenarioById(id).name.replace(/^OPERATION /, ''));
    if (st && st.id === c.id && st.step < c.missions.length && !campaignOver(st)) {
      const lost = Object.values(st.carry || {}).filter(x => x.lost).length;
      b.innerHTML = `<div class="mg">Campaign · in progress</div>`
        + `<div class="mt">${c.name} <span>mission ${st.step + 1} of ${c.missions.length}: ${names[st.step]}</span></div>`
        + `<div class="mb">${lost ? `${lost} hull${lost > 1 ? 's' : ''} lost so far` : 'No hull lost so far'} · port call ${st.portLeft ? 'still available' : 'used'} · against the ${opfor(st.nation).label}.</div>`
        + `<div class="mr">Press to sail. <span class="camp-abandon" role="button" tabindex="0">Abandon the campaign</span></div>`;
      b.onclick = (e) => {
        if (e.target.closest('.camp-abandon')) {
          e.stopPropagation();
          this._campaignSave(null);
          this._buildMissionPicker();
          return;
        }
        this.audio.ui('click');
        this._campaignLaunch(st);
      };
    } else {
      b.innerHTML = `<div class="mg">Campaign</div>`
        + `<div class="mt">${c.name} <span>${names.join(' · ')}</span></div>`
        + `<div class="mb">${c.blurb}</div>`
        + `<div class="mr">Against the navy chosen below. No Run It Again inside a campaign.${this._campaignLast(c)}</div>`;
      b.onclick = () => {
        this.audio.ui('click');
        const st0 = {
          id: c.id, seed: (Math.random() * 0x7fffffff) | 0, nation: this.nation,
          step: 0, carry: {}, portLeft: c.portCalls, reinforceNext: false, results: [],
        };
        this._campaignSave(st0);
        this._campaignLaunch(st0);
      };
    }
    return b;
  }

  /** The force table: one row a hull, from what the campaign carries (see forceState). */
  _campaignRows(carry, w) {
    return Object.entries(carry).map(([name, x]) => {
      if (x.lost) return `<tr class="lost"><td>${name}</td><td colspan="3">LOST</td></tr>`;
      const u = w.units.find(v => v.name === name);
      // Anti-ship and air-defence rounds: what decides the next fight. (Sonobuoys and torpedoes
      // are drawn down by the helicopter arming at the start of every sortie, so a total of all
      // stocks reads as spent when nothing was fired.)
      // A hull that sat this mission out is not in this world; what it carries is in the record.
      const max = u ? u.magsMax : (x.magsMax || x.mags || {});
      const count = (cat) => Object.keys(max).filter(k => max[k] > 0 && weapon(k)?.category === cat)
        .reduce((a, k) => [a[0] + (x.port ? max[k] : (x.mags?.[k] ?? max[k])), a[1] + max[k]], [0, 0]);
      const asm = count('ASM'), sam = count('SAM');
      const mags = x.port ? 'full' : [asm[1] ? `anti-ship ${asm[0]}/${asm[1]}` : '', sam[1] ? `air defence ${sam[0]}/${sam[1]}` : ''].filter(Boolean).join(' · ');
      // After a port call the record holds only that she was made good; her aircraft are her
      // class's full complement.
      const air = x.port ? (PLATFORMS[x.cls]?.aircraft || []).reduce((a, slot) => a + (slot.count || 0), 0)
        : Object.values(x.air || {}).reduce((a, n) => a + n, 0);
      return `<tr${u ? '' : ' class="away"'}><td>${name}${u ? '' : ' <span class="camp-away">not in this mission</span>'}</td><td>${x.port ? 'repaired' : `hull ${Math.round((x.hp ?? 1) * 100)}%`}</td>`
        + `<td>${mags || '—'}</td><td>${air ? `${air} aircraft` : ''}</td></tr>`;
    }).join('');
  }

  /**
   * The campaign's part of the briefing: which mission this is, and the force as it sails. Before
   * the first mission there is nothing carried and the table is the force as built.
   */
  _campaignBrief() {
    const w = this.world, sc = w.scenario.campaign;
    if (!sc) return '';
    const c = campaignById(sc.id);
    const st = this._campaignState();
    if (!c) return '';
    // Hulls in this mission are shown as they are now, which is what was carried in (or made
    // good in port); hulls that are lost or elsewhere come from the record.
    const carry = mergeCarry(st && st.id === sc.id ? st.carry : {}, forceState(w));
    const lost = Object.values(carry).filter(x => x.lost).length;
    return `<h3>CAMPAIGN · ${c.name} · MISSION ${sc.step + 1} OF ${sc.of}</h3>`
      + `<p>${sc.step === 0
        ? `This task force fights all ${sc.of} missions. What it loses stays lost, what it fires stays fired, and it may put into port once.`
        : `${sc.fromPort ? 'The force sails from port, repaired and rearmed' : 'The force sails as the last mission left it'}${lost ? `, ${lost} hull${lost > 1 ? 's' : ''} short` : ''}.`}`
      + `${sc.reinforced ? ' The days in port were days for them too: their surface group has one more frigate than it would have had.' : ''}`
      + `${c.charge ? ` If ${c.charge.name} is lost the campaign ends.` : ''}`
      + `${lost ? ' Where the orders below name a ship that is lost, read them without her.' : ''}</p>`
      + `<table class="camp-t"><tr><th>Hull</th><th>Hull state</th><th>Magazines</th><th>Air</th></tr>${this._campaignRows(carry, w)}</table>`;
  }

  /**
   * The campaign's part of the debrief: record this mission once, show what the force carries
   * on, and offer the next mission with or without the port call.
   */
  _campaignDebrief(ev, g) {
    const w = this.world, sc = w.scenario.campaign;
    if (!sc) return '';
    const c = campaignById(sc.id);
    if (!c) return '';
    // Recorded once, at the end of the sortie: there is no Run It Again inside a campaign. The
    // debrief may be drawn again (after the chart review), so what it shows is kept from the
    // first time.
    if (!this._campaignView) {
      const st = this._campaignState();
      if (!st || st.id !== sc.id || st.step !== sc.step) {
        this._campaignView = { stale: true };
      } else {
        st.carry = mergeCarry(st.carry, forceState(w));
        st.results = [...(st.results || []), { mission: w.scenario.id, status: ev.status, rank: g.rank, total: g.total }];
        st.redSunk = [...new Set([...(st.redSunk || []), ...redSunk(w)])];
        st.step += 1;
        st.fromPort = false;
        // The port call's price is paid once, by the first mission with a surface group.
        if (sc.reinforced) st.reinforceNext = false;
        const over = campaignOver(st);
        const ended = !!over || st.step >= c.missions.length;
        if (ended) { this._campaignArchive(st, over); this._campaignSave(null); }
        else this._campaignSave(st);
        this._campaignView = { st, over, ended };
      }
    }
    const v = this._campaignView;
    // A sortie fought again from a save or a reload after it was recorded changes nothing.
    if (v.stale) return '<p class="db-lead">This sortie is not the campaign\'s current mission, so it changes nothing in the campaign.</p>';
    const st = v.st;
    const head = `<h3>CAMPAIGN · ${c.name} · MISSION ${sc.step + 1} OF ${c.missions.length}</h3>`
      + `<table class="camp-t"><tr><th>Hull</th><th>Hull state</th><th>Magazines</th><th>Air</th></tr>${this._campaignRows(st.carry, w)}</table>`;
    if (v.ended) {
      const total = st.results.reduce((a, r) => a + (r.total || 0), 0);
      const won = st.results.filter(r => r.status === 'SUCCESS').length;
      const fought = st.results.length;
      const tally = `${won} of ${fought} mission${fought > 1 ? 's' : ''} accomplished, ${total > 0 ? '+' : ''}${total} points in all`;
      const list = `<table class="camp-t"><tr><th>Mission</th><th>Outcome</th><th>Points</th></tr>${st.results.map(r =>
        `<tr${r.status === 'SUCCESS' ? '' : ' class="away"'}><td>${scenarioById(r.mission).name}</td><td>${r.status === 'SUCCESS' ? 'Accomplished' : r.status === 'NOT SAILED' ? 'Not sailed' : 'Failed'}</td><td>${r.total > 0 ? '+' : ''}${r.total}</td></tr>`).join('')}</table>`;
      const rank = campaignRank(st.results, c.missions.length, !!v.over);
      return `${head}${list}<p class="db-lead">${v.over
        ? `The campaign ends here. ${v.over} ${fought} of ${c.missions.length} missions fought: ${tally}.`
        : `The campaign is complete: ${tally}.`} Campaign rank: <b>${rank}</b>.</p>`;
    }
    const nextName = scenarioById(c.missions[st.step]).name.replace(/^OPERATION /, '');
    return `${head}<div class="menu-btns camp-btns">`
      + `<button class="camp-next">Sail for ${nextName} as you are</button>`
      + (st.portLeft ? `<button class="ghost camp-port" title="Repair, rearm and replace aircraft. Lost hulls stay lost. The days in port are days for them too: the next surface group you meet has one more frigate.">Put into port first (${st.portLeft} left)</button>` : '')
      + `</div>`
      + (st.portLeft ? `<p class="led-note" style="text-align:center">A port call repairs, rearms and replaces aircraft; lost hulls stay lost. The next surface group you meet will have one more frigate.</p>` : '');
  }

  /** One line for the menu card: how the last finished campaign went. */
  _campaignLast(c) {
    try {
      const all = JSON.parse(localStorage.getItem('oth.campaignResults') || '[]').filter(r => r.id === c.id);
      const r = all[all.length - 1];
      if (!r) return '';
      const won = r.results.filter(x => x.status === 'SUCCESS').length;
      const total = r.results.reduce((a, x) => a + (x.total || 0), 0);
      return ` Last time: ${campaignRank(r.results, c.missions.length, !!r.endedEarly)}, ${won} of ${c.missions.length} accomplished, ${total > 0 ? '+' : ''}${total} points${r.endedEarly ? ', ended early' : ''}.`;
    } catch (e) { return ''; }
  }

  /** Keep a finished campaign's results (the last twenty). */
  _campaignArchive(st, over) {
    try {
      const all = JSON.parse(localStorage.getItem('oth.campaignResults') || '[]');
      all.push({ id: st.id, nation: st.nation, results: st.results || [], endedEarly: over || null, at: Date.now() });
      localStorage.setItem('oth.campaignResults', JSON.stringify(all.slice(-20)));
    } catch (e) { /* private mode */ }
  }

  _wireCampaignDebrief() {
    const body = $('db-body');
    const go = (port) => {
      const st = this._campaignState();
      if (!st) return;
      if (port && st.portLeft) { st.carry = portCall(st.carry); st.portLeft -= 1; st.reinforceNext = true; st.fromPort = true; }
      this._campaignSave(st);
      this._campaignLaunch(st);
    };
    body.querySelector('.camp-next')?.addEventListener('click', () => go(false));
    body.querySelector('.camp-port')?.addEventListener('click', () => go(true));
  }

  _dailyCard() {
    const d = this._daily();
    const b = document.createElement('button');
    const mine = dailyResult(d.date);
    b.className = 'mcard daily';
    b.innerHTML = `<div class="mg">Today's sortie · ${d.date}</div>`
      + `<div class="mt">${d.mission.name.replace(/^OPERATION /, '')} <span>against the ${d.navy.label}</span></div>`
      + `<div class="mb">One sea, the same for everyone today. Sortie ${d.seed}.</div>`
      + `<div class="mr">${mine ? `Your result today: ${mine.rank} · ${mine.total > 0 ? '+' : ''}${mine.total}` : 'Not yet fought today'}</div>`;
    b.onclick = () => { this.audio.ui('click'); location.href = d.url; };
    return b;
  }

  /**
   * Who you are fighting.
   *
   * The same five missions against either navy, because the two fleets pose
   * different problems with the same tasking: the Northern Fleet has fewer
   * hulls carrying very large supersonic missiles and a bomber force behind
   * them; the PLA Navy has more hulls, deeper magazines and a long-range
   * missile on almost everything. The choice is remembered between sessions.
   */
  _buildOpforPicker() {
    const host = $('opfor-pick');
    if (!host) return;
    host.innerHTML = '';
    const navies = availableOpfor();
    if (navies.length < 2) { host.style.display = 'none'; return; }
    for (const o of navies) {
      const b = document.createElement('button');
      b.className = `mcard opfor${o.id === this.nation ? ' on' : ''}`;
      b.innerHTML = `<div class="mg">Opposing force</div><div class="mt">${o.label}</div><div class="mb">${o.blurb}</div>`;
      b.onclick = () => { this.selectOpfor(o.id); };
      host.appendChild(b);
    }
  }

  /** The help level, chosen on the menu beside the navy. */
  _buildAssistPicker() {
    const host = $('assist-pick');
    if (!host) return;
    host.innerHTML = '';
    for (const [id, a] of Object.entries(ASSIST)) {
      const b = document.createElement('button');
      b.className = `mcard assist${id === this.assist ? ' on' : ''}`;
      b.innerHTML = `<div class="mg">Help</div><div class="mt">${a.label}</div><div class="mb">${a.blurb}</div>`;
      b.onclick = () => {
        this.assist = id;
        try { localStorage.setItem('oth.assist', id); } catch (e) { /* private mode */ }
        this._buildAssistPicker();
        this.audio.ui('click');
      };
      host.appendChild(b);
    }
  }

  selectOpfor(id) {
    this.nation = opfor(id).id;
    try { localStorage.setItem('oth.opfor', this.nation); } catch (e) { /* private mode */ }
    this._editSpec = null;
    this.setup = null;
    this._buildOpforPicker();
    this.audio.ui('click');
  }

  /**
   * Choosing a mission records the choice; it does not rebuild anything yet.
   *
   * A scenario decides the forces, the clock, the objectives and the outcome
   * tests, so switching mission means building a different world — and the view,
   * the HUD and the overlay are all wired to the world they were constructed
   * with. Swapping it underneath them leaves every unit view pointing at a ship
   * that no longer exists. Nothing has started at this point, so the cheap and
   * safe move is to remember the choice and build it when the player commits,
   * through the same reload boundary the setup screen already uses.
   */
  selectMission(id) {
    this.missionId = id;
    try { localStorage.setItem('oth.mission', id); } catch (e) { /* private mode */ }
    this._editSpec = null;
    this.setup = null;
    this._buildMissionPicker();
    this.audio.ui('click');
  }

  /** True when the built world is not the mission the player has chosen. */
  get _missionStale() {
    return this.world.scenario.id !== this.missionId || this.world.scenario.nation !== this.nation;
  }

  /**
   * Keep a snapshot of the watch at the moment a staff decision opens.
   *
   * The most useful question after a sortie is "what if I had answered that one differently",
   * and the only way to ask it was to play the whole sortie again and hope the same signal came
   * up. The snapshots are held in memory for this sortie only (at most twelve, newest kept) and
   * offered on the debrief beside each decision.
   */
  _saveAtDecision() {
    const sig = this._decisionSavePending;
    this._decisionSavePending = null;
    if (this.mission.status !== 'ACTIVE') return;
    try {
      const data = JSON.parse(JSON.stringify(serialise(this)));
      // The decision hold has just dropped the clock to 1x; replay at the speed it was.
      if (this._decisionHold) data.timeScale = this._decisionHold.was;
      data._fromDecision = sig.subject || sig.kind;
      (this._decisionSaves || (this._decisionSaves = new Map())).set(sig.id, data);
      if (this._decisionSaves.size > 12) this._decisionSaves.delete(this._decisionSaves.keys().next().value);
    } catch (e) { /* a snapshot that fails is a missing button, not a broken sortie */ }
  }

  /** Go back to the moment a decision opened and fight on from there. */
  replayFromDecision(sigId) {
    const data = this._decisionSaves?.get(sigId);
    if (!data) return;
    try {
      sessionStorage.setItem('oth.load', JSON.stringify(data));
      location.reload();
    } catch (e) {
      this.hud.pushAlert('Could not store the snapshot for replay', 'warn', 4);
    }
  }

  /** The spec this world was built from, as plain data, for fighting the same sortie again. */
  _specCopy() { return JSON.parse(JSON.stringify(this.world.spec)); }

  /**
   * The address that reproduces this sortie: mission, opposing navy and seed.
   *
   * Set when the operation begins, not when the page loads, so that reloading the menu still
   * draws a new sea. It reproduces the stock sortie for that seed; a setup the player edited is
   * carried between screens, not in the address.
   */
  _sortieUrl() {
    const sc = this.world.scenario;
    const daily = new URLSearchParams(location.search).get('daily');
    return `${location.origin}${location.pathname}?mission=${sc.id}&opfor=${sc.nation}&seed=${sc.seed}${daily ? `&daily=${daily}` : ''}`;
  }

  /** Commit to a mission by handing it through a reload, as the editor does. */
  _launchMission(spec) {
    try {
      sessionStorage.setItem('oth.setup', JSON.stringify({ spec, autostart: true }));
    } catch (e) { /* private mode: fall through and sail what is already built */ }
    location.reload();
  }

  _wireScreens() {
    /*
     * The setup screen builds a force spec and hands it back through a reload.
     * It never touches the running world — see the constructor for why.
     */
    $('btn-setup').onclick = () => {
      this.audio.unlock();
      if (!this.setup) {
        this.setup = new SetupScreen(this._editSpec || (this._editSpec = defaultSpec(undefined, this.missionId, this.nation)), {
          onBegin: (spec) => {
            spec.assist = ASSIST[spec.assist] ? spec.assist : this.assist;
            try { localStorage.setItem('oth.assist', spec.assist); } catch (e) { /* private mode */ }
            try {
              sessionStorage.setItem('oth.setup', JSON.stringify({ spec, autostart: true }));
            } catch (e) { /* private mode: fall through and sail the default */ }
            location.reload();
          },
          onBack: () => { this._hideScreen('screen-setup'); this._showScreen('screen-menu'); },
          onRandomise: () => {
            // A fresh draw of everything the generator decides — enemy bearing,
            // range and course — with the player's composition left alone,
            // because they did not ask to have their ships taken away.
            const fresh = defaultSpec(undefined, this.missionId, this.nation);
            const keep = this._editSpec;
            // Keep what the player composed; redraw only what the generator
            // decides — the enemy's bearing, range and course. Randomise should
            // not take somebody's ships away.
            fresh.blue.units = keep.blue.units;
            fresh.blue.mpa = keep.blue.mpa; fresh.blue.aew = keep.blue.aew; fresh.weather = keep.weather;
            fresh.blue.x = keep.blue.x; fresh.blue.z = keep.blue.z;
            fresh.blue.course = keep.blue.course;
            fresh.red.subs = keep.red.subs;
            fresh.red.mpa = keep.red.mpa;
            fresh.red.bombers = keep.red.bombers;
            fresh.red.subCls = keep.red.subCls; fresh.red.mpaCls = keep.red.mpaCls;
            fresh.red.bomberCls = keep.red.bomberCls;
            fresh.neutral = keep.neutral;
            fresh.posture = keep.posture;
            this._editSpec = fresh;
            this.setup.setSpec(fresh);
          },
          onNation: (id) => {
            // A different navy is a different order of battle: redraw the whole
            // opposing force from its own classes, and leave the player's ships,
            // the traffic and the posture exactly as they set them.
            this.selectOpfor(id);
            const fresh = defaultSpec(undefined, this.missionId, this.nation);
            const keep = this.setup.spec;
            fresh.blue = keep.blue;
            fresh.neutral = keep.neutral;
            fresh.posture = keep.posture;
            fresh.weather = keep.weather;
            this._editSpec = fresh;
            // selectOpfor drops the editor so the menu rebuilds it; this one is live.
            this.setup = setupScreen;
            setupScreen.setSpec(fresh);
          },
        });
        const setupScreen = this.setup;
        window.addEventListener('resize', () => {
          if (!$('screen-setup').classList.contains('gone')) this.setup.resize();
        });
      }
      this._hideScreen('screen-menu');
      this._showScreen('screen-setup');
      this.setup.render();
    };

    $('btn-start').onclick = () => {
      this.audio.unlock();
      if (this._missionStale) {
        const sp = defaultSpec(undefined, this.missionId, this.nation);
        sp.assist = this.assist;
        this._launchMission(sp);
        return;
      }
      // Same sortie, different help level: rebuild it with the level the player just chose.
      if (this.assist !== this.world.scenario.assist) {
        const sp = this._specCopy();
        sp.assist = this.assist;
        this._launchMission(sp);
        return;
      }
      this._hideScreen('screen-menu');
      this._fillBrief();
      this._wireScroll('brief-body');
      this._showScreen('screen-brief');
    };
    $('btn-howto').onclick = () => { this._fillHelp(); this._wireScroll('help-body'); this._showScreen('screen-help'); };
    $('btn-help-close').onclick = () => this._hideScreen('screen-help');
    $('btn-enc').onclick = () => this.openEncyclopedia();
    $('btn-load').onclick = () => { this.audio.unlock(); this.hud.openSaves(true); };
    $('btn-manual').onclick = () => this.openEncyclopedia(this._manualSubject());
    $('btn-enc-close').onclick = () => this.closeEncyclopedia();
    this._attractShot();
    this._buildMissionPicker();
    $('btn-brief-go').onclick = () => {
      this._hideScreen('screen-brief');
      $('hud').style.display = '';
      $('perf').classList.toggle('on', !!this._perfOn);
      $('hud').classList.add('entering');
      setTimeout(() => $('hud').classList.remove('entering'), 900);
      this._attract = null;
      this.running = true;
      this.audio.unlock();
      this._openingShot();
      try { history.replaceState(null, '', this._sortieUrl()); } catch (e) { /* file: or sandboxed */ }
    };
    $('btn-db-chart').onclick = () => this.openChartReview();
    // A link that reproduces this sortie, for someone else to fight the same sea.
    $('btn-db-link').onclick = async () => {
      const url = this._sortieUrl();
      const btn = $('btn-db-link');
      let ok = false;
      try { await navigator.clipboard.writeText(url); ok = true; } catch (e) { /* no clipboard permission */ }
      btn.textContent = ok ? 'Link copied' : 'Copy from below';
      const box = $('db-link');
      box.style.display = '';
      box.textContent = `${url}${this._stock ? '' : '   (this link gives the stock sortie for the seed; your setup changes are not in it)'}`;
      setTimeout(() => { btn.textContent = 'Copy Link'; }, 2500);
    };
    $('rv-back').onclick = () => this.closeChartReview();
    for (const [id, key] of [['rv-yours', 'yours'], ['rv-truth', 'truth'], ['rv-his', 'his']]) {
      $(id).onclick = () => {
        const r = this.overlay.review;
        if (!r) return;
        r[key] = !r[key];
        $(id).classList.toggle('on', r[key]);
        this._reviewLegend();
      };
    }
    // RUN IT AGAIN is the same sortie: same seed, same forces, same weather. It used to reload
    // the page, which drew a new seed, so "again" meant a different sea and nothing learned in
    // the debrief could be tried against the fight it came from.
    $('btn-db-again').onclick = () => { $('hud').style.opacity = ''; this._launchMission(this._specCopy()); };
    // The same sea with the setup screen open on it, to change one thing and fight it again.
    $('btn-db-change').onclick = () => {
      try {
        sessionStorage.setItem('oth.setup', JSON.stringify({ spec: this._specCopy(), openSetup: true }));
      } catch (e) { /* private mode: the reload below still returns to the menu */ }
      location.reload();
    };
    // A new sortie: leave the seed out of the address so the next one is drawn fresh.
    $('btn-db-menu').onclick = () => { location.href = location.pathname; };
  }

  /**
   * Wire the "scroll for more" marker under a long text panel: it shows only
   * while there is more below, and retires itself the moment the reader reaches
   * the end.
   */
  _wireScroll(id) {
    const body = $(id);
    const tag = body.parentElement.querySelector('.scroll-more');
    if (!tag) return;
    const sync = () => {
      const more = body.scrollHeight - body.clientHeight - body.scrollTop > 12;
      tag.classList.toggle('at-end', !more);
    };
    body.onscroll = sync;
    setTimeout(sync, 30);
    sync();
  }

  _fillBrief() {
    const s = this.world.scenario;
    // The seed is printed so a sortie can be replayed or handed on. Every game
    // generates a new one; ?seed=N reruns exactly this sea.
    // The heading was static markup, so every mission was titled OPERATION
    // NORTH ANCHOR regardless of which one had been built.
    $('brief-title').textContent = s.name;
    $('brief-sub').textContent = `${s.subtitle.toUpperCase()} · SORTIE ${s.seed}`;
    const oob = this.world.units.filter(u => u.side === SIDE.BLUE)
      .map(u => `<div style="display:flex;justify-content:space-between"><span>${u.hullNo ? u.hullNo + '  ' : ''}${u.name}</span><span style="color:var(--dim)">${u.cls.display}</span></div>`).join('');
    /*
     * Everything here comes from the scenario. It used to be half generic and
     * half hardcoded: the stamp read OPERATION NORTH ANCHOR and the commander's
     * intent named GRANITE BAY, POINT OSCAR and KEARSARGE BAY — in all five
     * missions. A player who picked HAMMERFALL got a HAMMERFALL world with a
     * NORTH ANCHOR briefing, and reasonably concluded the picker was broken.
     */
    const def = scenarioById(s.id);
    const w0 = this.world;
    $('brief-body').innerHTML = `
      <div class="stamp">SECRET // ${s.name} // ${fmt.clock(this.world.time)}Z</div>
      ${def.drill ? `<p class="drill-idea">${def.drill.idea}</p>` : ''}
      ${this._campaignBrief()}
      <h3${w0.scenario.campaign ? ' style="margin-top:22px"' : ''}>SITUATION</h3>
      ${s.briefing.map(p => `<p>${p}</p>`).join('')}
      <h3 style="margin-top:22px">OBJECTIVES</h3>
      ${objectivesHtml(this.mission.objectives, { timeLimit: s.timeLimit })}
      <h3 style="margin-top:22px">ORDER OF BATTLE</h3>
      <div style="font-size:11px;line-height:1.9;color:var(--txt)">${oob}</div>
      <h3 style="margin-top:22px">COMMANDER'S INTENT</h3>
      ${(def.intent || []).map(p => `<p>${fill(p, s.lex)}</p>`).join('')}
      ${def.caution ? `<p style="color:var(--dim);font-size:11px">${fill(def.caution, s.lex)}</p>` : ''}
    `;
  }

  _fillHelp() {
    $('help-body').innerHTML = `
      <h3>CAMERA</h3>
      <div class="legend">
        <div><b>Left-drag</b> pan the plot</div><div><b>Wheel</b> zoom · sea level to 260 km</div>
        <div><b>Right-drag</b> orbit</div><div><b>M</b> cycle sea → chart → whole theatre</div>
        <div><b>F</b> follow selected unit</div><div><b>B</b> take the bridge (ships only)</div>
        <div><b>V</b> ride a weapon</div><div><b>Tab</b> cycle own units</div>
      </div>
      <h3 style="margin-top:20px">COMMAND</h3>
      <div class="legend">
        <div><b>Click a unit</b> select it</div><div><b>Then click the sea</b> it goes there</div>
        <div><b>Double-click</b> go to it — ship, contact or missile</div><div><b>Esc</b> clear the selection</div>
        <div><b>Shift + drag</b> box-select several</div><div><b>Double-click sea</b> zoom in there</div>
        <div><b>Right-click sea</b> steer there (same thing)</div><div><b>Shift + click</b> queue waypoints</div>
        <div><b>1 2 3 4</b> EMCON alpha → delta</div><div><b>E</b> engage designated track</div>
        <div><b>G</b> set course mode</div><div><b>Space</b> pause · click the time bar to change speed</div>
        <div><b>T</b> toggle kill web</div><div><b>R</b> toggle sensor rings</div>
        <div><b>O</b> objectives and time remaining</div><div><b>F1</b> manual — the clock stops while it is open</div>
      </div>
      <h3 style="margin-top:20px">THE FLIGHT DECK</h3>
      <p style="font-size:11.5px">Select the carrier — or any ship with a hangar — and open
      <b style="color:var(--accent)">FLIGHT DECK</b>. Choose a loadout to arm airframes; the timer next to it is
      how long the ordnance crew needs. Armed aircraft occupy deck spots, so what you build now is in the way
      of what you want later, and nothing launches while an aircraft is landing.</p>
      <p style="font-size:11.5px">Fighters take a barrier station and engage on their own. To send a strike,
      designate a hostile surface contact and press <b style="color:var(--accent)">TASK STRIKE</b>. The package flies at
      the TRACK, not the ship — so how well you are holding her decides how far out they can shoot. A good
      track means they release at two hundred miles and go home; a poor one means they fly all the way in.</p>

      <h3 style="margin-top:20px">DOCTRINE — THE FOUR THINGS THAT DECIDE THIS FIGHT</h3>
      <p><b style="color:var(--accent)">1 · The horizon, not the radar.</b> A mast at 30 m sees another ship at
      21 nautical miles no matter how good the radar is. An aircraft at 28,000 feet sees the same ship at
      205. If you cannot find the enemy, the answer is almost always altitude.</p>
      <p><b style="color:var(--accent)">2 · Radiating is a decision, not a setting.</b> Your SPY radar is a
      beacon: a hostile ESM receiver holds you at roughly 1.6 times the range at which you can see him.
      EMCON ALPHA makes you invisible and blind; EMCON DELTA makes you omniscient and obvious.</p>
      <p><b style="color:var(--accent)">3 · Track quality is permission to shoot.</b> Every contact carries
      an error ellipse. Below TQ4 that ellipse is wider than a missile seeker's search basket, and the
      salvo will fly to a patch of empty ocean. Cross-fix passive bearings, or get a sensor closer.</p>
      <p><b style="color:var(--accent)">4 · Custody wins engagements.</b> A missile fired at 300 nautical
      miles is in the air for eleven minutes. If the sensor holding the track drops off, the target moves
      out of the basket. Keep something looking at him until impact.</p>
    `;
  }

  showDebrief(ev) {
    this._showAll = true;       // the sortie is over: the scene and the chart may show everything
    this.recorder?.sample(true);  // the last frame is the moment it ended
    const g = ev.grade;
    const w = this.world;
    const s = w.stats;
    $('db-title').textContent = ev.status === 'SUCCESS' ? 'MISSION ACCOMPLISHED' : 'MISSION FAILED';
    $('db-sub').textContent = ev.reason.toUpperCase();
    const rows = g.pts.map(p => `<div class="score-row">
      <div><div class="lbl">${p.label}</div><div class="det">${p.detail || ''}</div></div>
      <div class="pt${p.value < 0 ? ' neg' : ''}">${p.value > 0 ? '+' : ''}${p.value}</div></div>`).join('');

    /*
     * Name the opposition from the force that was actually there. The lessons
     * below used to say "the Volna" and "the Volsk salvos" in every scenario,
     * because when they were written there was only one — so a player who had
     * just fought a submarine barrier was told about a cruiser they never saw.
     */
    const redSurface = w.units.filter(u => u.side === SIDE.RED && u.domain === DOMAIN.SURFACE);
    // Losses record a class name, not a domain, so resolve it back through the
    // platform table — otherwise the first thing shot down names the enemy, and
    // a maritime patrol aircraft ends up "closing on" the amphibious group.
    const sunkSurface = w.stats.redLosses
      .map(l => Object.values(PLATFORMS).find(p => p.display === l.cls))
      .filter(p => p && p.domain === DOMAIN.SURFACE);
    const foe = redSurface[0]?.cls.display || sunkSurface[0]?.display || 'the opposing force';
    const hvu = w.units.find(u => u.hvu);
    const guarded = hvu ? hvu.name : 'the units you were covering';

    // ── the decisions ────────────────────────────────────────────────────
    // Every signal that carried weight, heaviest first. This is the part of a
    // watch a commander is actually judged on, and until now it reached the
    // player as a single line reading "3 signals handled well, 1 ignored".
    let decisions = (w.signals?.log || [])
      .filter(sig => sig.resolved && sig.choices)
      .map(sig => {
        const c = sig.choices.find(x => x.key === sig.answer) || null;
        const credit = c?.credit || 0, demerit = c?.demerit || 0;
        return { sig, c, credit, demerit, weight: credit + demerit + (sig.expired ? 1 : 0) };
      })
      .filter(d => d.weight > 0);

    /*
     * One signal type recurring through a long watch — three merchant maydays,
     * say — is one decision made three times, not three decisions. Collapse it
     * to the first, carrying a count, or a repeated routine call crowds the
     * genuinely consequential orders out of the list entirely.
     */
    const seen = new Map();
    for (const d of decisions) {
      const k = `${d.sig.kind}|${d.sig.answer}|${d.sig.expired ? 'X' : ''}`;
      const prev = seen.get(k);
      if (prev) { prev.repeats = (prev.repeats || 1) + 1; continue; }
      seen.set(k, d);
    }
    /*
     * Failures first. A commander learns more from the signal that ran out
     * than from the three they answered well, and ranking purely by points
     * buried every expiry beneath the credits.
     */
    const uniq = [...seen.values()];
    const bad = uniq.filter(d => d.sig.expired || d.demerit > 0).sort((a, b) => b.weight - a.weight);
    const good = uniq.filter(d => !d.sig.expired && !d.demerit).sort((a, b) => b.weight - a.weight);
    decisions = [...bad.slice(0, 4), ...good.slice(0, Math.max(2, 6 - Math.min(4, bad.length)))];

    const decisionRows = decisions.map(d => {
      const good = d.credit > 0 && !d.sig.expired;
      const mark = d.sig.expired ? 'NO ANSWER' : good ? `+${d.credit}` : `−${d.demerit || 1}`;
      const col = d.sig.expired || !good ? 'var(--danger)' : 'var(--good)';
      return `<div class="score-row">
        <div style="padding-right:16px">
          <div class="lbl">${fmt.clock(d.sig.opened)} · ${d.sig.subject || d.sig.from}${d.repeats ? ` <span style="color:var(--dim)">×${d.repeats}</span>` : ''}</div>
          <div class="det">${d.sig.expired
            ? 'The deadline passed with no order from the flag; the standing orders decided it.'
            : `You ordered: ${d.c ? d.c.label : '—'}`}</div>
          ${this._decisionSaves?.has(d.sig.id) ? `<button class="replay-here" data-sig="${d.sig.id}" title="Go back to the moment this signal arrived and fight on from there">Replay from here</button>` : ''}
        </div>
        <div class="pt" style="color:${col}">${mark}</div>
      </div>`;
    }).join('');

    // ── the watch, in order ──────────────────────────────────────────────
    // Same rule for the timeline: a line the player has already read is not
    // news the second time, and nine slots are too few to spend on repeats.
    const seenText = new Set();
    const moments = [...(s.moments || [])]
      .sort((a, b) => b.rank - a.rank || a.t - b.t)
      .filter(m => { const k = m.text.replace(/\d+/g, '#'); if (seenText.has(k)) return false; seenText.add(k); return true; })
      .slice(0, 9)
      .sort((a, b) => a.t - b.t)
      .map(m => `<div class="score-row">
        <div><div class="lbl">${m.text}</div></div>
        <div class="pt" style="color:var(--dim)">${fmt.clock(w.startedAt + m.t)}</div></div>`).join('');

    // ── what it means ────────────────────────────────────────────────────
    const lessons = [];
    if (s.timeToFirstWeaponsQuality !== null) {
      const mins = Math.round(s.timeToFirstWeaponsQuality / 60);
      lessons.push(mins <= 25
        ? `You had a weapons-quality track <b>${mins} minutes</b> in. Finding him first is most of this — everything downstream is easier from there.`
        : `It took <b>${mins} minutes</b> to develop a weapons-quality track. Every one of those minutes was a minute ${foe} spent closing on ${guarded}, and a minute your own shot was not in the air.`);
    } else {
      lessons.push('You never developed a weapons-quality track. Detection is not targeting — a contact you cannot localise to within a seeker basket is a contact you cannot shoot.');
    }
    if (s.asmFired) {
      const eff = s.asmHit / s.asmFired;
      lessons.push(eff > 0.5
        ? `<b>${Math.round(eff * 100)}%</b> of your anti-ship missiles found a target. That is what maintained custody looks like.`
        : `Only <b>${Math.round(eff * 100)}%</b> of your anti-ship missiles found a target. The rest searched empty water: the track went stale between launch and arrival, or the aim point was never good enough to begin with.`);
    }
    if (s.redAsmFired) {
      const leaked = s.redAsmLeakers;
      lessons.push(leaked
        ? `${s.redAsmFired} hostile missiles were fired at you and <b>${leaked}</b> reached terminal homing on a ship. Everything that gets that far is being handled by the last two layers, and those layers do not miss often enough to rely on.`
        : `${s.redAsmFired} hostile missiles were fired at you and none reached terminal homing. The intercepts happened far enough out that you never had to find out how good the Phalanx is.`);
    }
    const ourNeutrals = s.neutralLosses.filter(l => l.by === SIDE.BLUE);
    const theirNeutrals = s.neutralLosses.filter(l => l.by !== SIDE.BLUE);
    if (ourNeutrals.length) {
      lessons.push(`<b>${ourNeutrals.length}</b> neutral ${ourNeutrals.length === 1 ? 'vessel was' : 'vessels were'} destroyed by our own ordnance. An active seeker takes the largest return inside its basket, and a loaded merchant is a far larger return than a warship — positive identification before launch is not a formality.`);
    }
    if (theirNeutrals.length) {
      lessons.push(`Hostile salvos destroyed <b>${theirNeutrals.length}</b> neutral merchant ${theirNeutrals.length === 1 ? 'vessel that was' : 'vessels that were'} nowhere near this action. Their seekers made the same choice ours would have. It is worth remembering which way that cuts: a shipping lane is cover.`);
    }
    if (s.blueLosses.length) {
      lessons.push(`You lost ${s.blueLosses.map(l => l.name).join(', ')}. Check whether ${s.blueLosses.length === 1 ? 'she was' : 'they were'} radiating when the strike came in.`);
    }
    const expired = decisions.filter(d => d.sig.expired).length;
    if (expired) {
      lessons.push(`<b>${expired}</b> signal${expired === 1 ? '' : 's'} ran out of time without an order from you. A deadline that passes is still a decision — it is simply one your standing orders made on your behalf.`);
    }

    // Keep the result, once. A sortie restored from a save and finished counts like any other.
    const run = {
      at: Date.now(), seed: w.scenario.seed, nation: w.scenario.nation, stock: !!this._stock,
      replay: this._restored?._fromDecision || null,
      assist: w.scenario.assist,
      daily: (this._stock && !this._restored && new URLSearchParams(location.search).get('daily')) || null,
      status: ev.status, rank: g.rank, total: g.total,
      minutes: Math.round((w.time - this.mission.startedAt) / 60),
    };
    const outcome = this._recorded || (this._recorded = recordResult(w.scenario.id, run));
    // The next operation in the list, offered once this one is accomplished.
    const order = SCENARIOS.map(d => d.id);
    const nextId = order[order.indexOf(w.scenario.id) + 1];
    const nextBtn = $('btn-db-next');
    if (nextBtn) {
      const offer = ev.status === 'SUCCESS' && nextId;
      nextBtn.style.display = offer ? '' : 'none';
      if (offer) {
        nextBtn.textContent = `Next: ${scenarioById(nextId).name.replace(/^OPERATION /, '')}`;
        nextBtn.onclick = () => {
          try { localStorage.setItem('oth.mission', nextId); } catch (e) { /* private mode */ }
          location.href = `${location.pathname}?mission=${nextId}`;
        };
      }
    }

    // One line written for this mission alone, before anything general.
    const defD = scenarioById(w.scenario.id);
    let lead = '';
    try { lead = defD.debriefLine ? defD.debriefLine(w, this.mission, missionContext(w, this.mission)) : ''; } catch (e) { lead = ''; }
    $('db-body').innerHTML = `
      ${this._campaignDebrief(ev, g)}
      ${defD.drill ? `<p class="drill-idea">${defD.drill.idea}</p>` : ''}
      ${lead ? `<p class="db-lead">${lead}</p>` : ''}
      ${defD.drill && principle(defD.drill.topic) ? `<p style="text-align:center"><button class="ghost how-link" data-topic="${defD.drill.topic}">How it works: ${principle(defD.drill.topic).title}</button></p>` : ''}
      <div class="rank ${ev.status === 'SUCCESS' ? 'good' : 'bad'}">${g.rank}</div>
      <div class="rank-pts">${g.total > 0 ? '+' : ''}${g.total} POINTS</div>
      <p class="led-note" style="text-align:center">SORTIE ${w.scenario.seed} · ${this._restored?._fromDecision ? `replayed from the decision “${this._restored._fromDecision}”` : w.scenario.campaign ? 'campaign mission' : this._stock ? 'stock setup' : 'setup edited before sailing'} · help: ${(ASSIST[w.scenario.assist] || ASSIST.REGULAR).label.toLowerCase()}${w.scenario.campaign ? '' : ' · Run It Again fights exactly this sortie from the start'}</p>
      ${rows}
      ${moments ? `<h3 style="margin-top:22px">THE WATCH</h3>${moments}` : ''}
      ${decisionRows ? `<h3 style="margin-top:22px">DECISIONS THAT MATTERED</h3>${decisionRows}` : ''}
      ${ledgerHtml(w)}
      <h3 style="margin-top:22px">AFTER ACTION</h3>
      ${lessons.map(l => `<p>${l}</p>`).join('')}
      ${recordHtml(w.scenario.id, run, outcome)}
    `;
    for (const b of $('db-body').querySelectorAll('.replay-here')) b.onclick = () => this.replayFromDecision(b.dataset.sig);
    for (const b of $('db-body').querySelectorAll('.how-link')) b.onclick = () => this.openDoctrine(b.dataset.topic);
    this._wireCampaignDebrief();
    // Inside a campaign what happened stays happened: no do-overs from the debrief.
    const inCampaign = !!w.scenario.campaign;
    for (const id of ['btn-db-again', 'btn-db-change', 'btn-db-next', 'btn-db-link']) { const e = $(id); if (e && inCampaign) e.style.display = 'none'; }
    if (inCampaign) for (const b of $('db-body').querySelectorAll('.replay-here')) b.remove();
    // Stop the world FIRST. The debrief used to fade in over a HUD that had
    // already reset itself to 04:10:00 with an empty roster, so two application
    // states were on screen at once for about a second.
    this.running = false;
    this.audio.stopAlarm();
    $('hud').style.opacity = '0.25';
    this._wireScroll('db-body');
    this._showScreen('screen-debrief');
  }

  // ── main loop ─────────────────────────────────────────────────────────────
  /**
   * Development capture: render one frame at an explicit resolution and hand
   * back a composited PNG of the 3-D view plus the tactical overlay. Used to
   * judge the art at full size instead of a scaled-down browser pane.
   */
  grab(w = 1920, h = 1080, withHud = true) {
    const prevW = window.innerWidth, prevH = window.innerHeight;
    const r = this.pipeline.renderer;
    // The dynamic-resolution controller would otherwise resize the framebuffer
    // out from under the capture.
    const prevDyn = this.pipeline.dynamicResolution;
    this.pipeline.dynamicResolution = false;
    r.setPixelRatio(1);
    r.setSize(w, h, false);
    this.pipeline.composer?.setSize(w, h);
    if (this.pipeline.bloomPass) this.pipeline.bloomPass.setSize(w * 0.5, h * 0.5);
    if (this.pipeline.ssaoPass) this.pipeline.ssaoPass.setSize(w * 0.5, h * 0.5);
    if (this.pipeline.fxaaPass) this.pipeline.fxaaPass.material.uniforms.resolution.value.set(1 / w, 1 / h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    // Camera FIRST, then the world. The camera's update can rebase the floating
    // origin, and every mesh position is computed relative to it — doing them in
    // the other order renders one frame in which the camera has moved to the new
    // origin and the hulls are still placed against the old one, which puts the
    // subject a kilometre off frame.
    this.cam.update(0.0001, this.view.ocean, this.view.elapsed);
    this.pipDir?.update(0.0001);
    // The inset renders on alternate frames; a capture is a single frame, so
    // line the parity up rather than gambling on it.
    if (this.pipeline.pip) this.pipeline.pip._frame = 0;
    this.view.update(0.0001, this.world, this.selection);
    this.pipeline.render(this.view.elapsed);
    const out = document.createElement('canvas');
    out.width = w; out.height = h;
    const c = out.getContext('2d');
    // Render, then read the canvas IN THE SAME TASK.
    //
    // The drawing buffer is only guaranteed to hold its contents until the end
    // of the current task, so the render and the drawImage have to be adjacent —
    // capture on a later tick comes back empty. Reading an offscreen target
    // instead does NOT work here: with post-processing on, the composer renders
    // into its own buffers and straight to the screen, ignoring any target bound
    // beforehand, so the readback finds a buffer nothing ever wrote to.
    this.pipeline.render(this.view.elapsed);
    c.drawImage(this.canvas, 0, 0, w, h);
    if (withHud) {
      const ov = this.overlay;
      const sw = ov.w, sh = ov.h;
      ov.w = w; ov.h = h; ov.dpr = 1;
      ov.canvas.width = w; ov.canvas.height = h;
      ov.draw(0.0001);
      c.drawImage(ov.canvas, 0, 0);
      ov.w = sw; ov.h = sh;
      ov.resize();
    }
    const url = out.toDataURL('image/png');
    this.pipeline.dynamicResolution = prevDyn;
    this.pipeline._lastFrameT = 0;
    r.setSize(prevW, prevH, false);
    this.pipeline.resize();
    this.camera.aspect = prevW / prevH;
    this.camera.updateProjectionMatrix();
    return url;
  }

  /**
   * The establishing shot.
   *
   * Dropping the player straight onto a top-down plot the instant the briefing
   * closes throws away the one moment the game has to say what it is. Instead
   * the camera starts high and wide over the task force and eases down and in
   * over four seconds, so the first thing the player sees is their formation on
   * a real ocean — and it hands over to the normal tactical camera at exactly
   * the altitude the tactical camera would have been at anyway, so there is no
   * cut at the end of it either.
   */
  /**
   * Attract mode.
   *
   * The main menu was a title over a black rectangle. Every naval game worth
   * comparing this one to opens on its own ocean — the menu IS a shot of the
   * game — and there was a fully rendered sea sitting behind ours the whole
   * time under a scrim that was 97% opaque. This puts the camera on a slow
   * beauty pass around the flagship and lets the sim run at a crawl underneath,
   * so the water moves, the wake streams and the light changes while the player
   * reads the blurb.
   */
  /**
   * Camera yaw that looks toward the sun, in this camera's convention (the view
   * direction is +sin(yaw), +cos(yaw), so a yaw in compass radians looks along
   * that bearing). Falls back to the guide's heading if the sky has not solved
   * a sun position yet.
   */
  _dawnYaw(g) {
    // From the clock, not from the sky. The menu camera is placed before
    // SceneView has ever solved a sun position, so reading the sky's azimuth
    // there silently fell back to the ship's heading and pointed the shot away
    // from the light — which is the bug this was written to fix. Same curve as
    // the one in SceneView.update: east at sunrise, south at noon, west at
    // sunset over a sixteen-hour day.
    const hours = ((this.world?.time ?? 0) / 3600) % 24;
    const az = 90.0 + (hours - 5.0) * (180.0 / 16.0);
    return Number.isFinite(az) ? THREE.MathUtils.degToRad(az) : (g.heading + Math.PI * 0.62);
  }

  _attractShot() {
    const g = this.world.blueGuide;
    if (!g) return;
    const cam = this.cam;
    cam.setTactical({ x: g.x, z: g.z });
    cam.focus.set(g.x, g.z);
    cam.focusTarget.copy(cam.focus);
    cam.dist = cam.distTarget = 300;
    cam.pitch = cam.pitchTarget = 0.085;
    // Face the dawn. The menu camera used to be aimed off the ship's heading,
    // which meant the best thing in the frame — a sun three degrees up laying a
    // path down the water — was usually somewhere behind the viewer. Sitting
    // the sun about thirty degrees off the axis keeps it out of the middle,
    // where the title block is, and puts the hull in front of the light rather
    // than beside it.
    cam.yaw = cam.yawTarget = this._dawnYaw(g) + 0.52;
    this._attract = { yaw: cam.yaw };
  }

  _stepAttract(dt) {
    const a = this._attract;
    if (!a) return;
    const g = this.world.blueGuide;
    if (!g) return;
    const cam = this.cam;
    // A slow drift, well under a degree a second — enough that the frame is
    // alive, slow enough that nobody notices it as motion.
    a.yaw += dt * 0.021;
    cam.yaw = cam.yawTarget = a.yaw;
    // Aim off the ship, not at it. The title block owns the middle of the frame,
    // so the camera looks at a point three hundred metres abeam and the
    // hull falls into the lower left third where there is nothing over it.
    const ox = Math.sin(a.yaw + Math.PI / 2) * 300;
    const oz = Math.cos(a.yaw + Math.PI / 2) * 300;
    cam.focusTarget.set(g.x + ox, g.z + oz);
    cam.distTarget = 300;
    cam.pitchTarget = 0.085;
    // The world does NOT tick behind the menu. It used to, at one tenth speed, to keep the frame
    // alive, which meant a sortie began in a slightly different state depending on how long the
    // player had spent reading the menu, and no seed could repeat it. The sea is animated by the
    // view's own clock, so the frame is still alive.
  }

  _openingShot() {
    const g = this.world.blueGuide;
    if (!g) return;
    const cam = this.cam;
    cam.setTactical({ x: g.x, z: g.z });
    cam.focus.set(g.x, g.z);
    cam.focusTarget.copy(cam.focus);
    cam.dist = 1700;
    cam.distTarget = 1700;
    cam.pitch = cam.pitchTarget = 0.22;
    // Land the pull-out looking into the sunrise, allowing for the 0.55 rad the
    // move itself adds.
    cam.yaw = cam.yawTarget = this._dawnYaw(g) + 0.42 - 0.55;
    this._openT = 0;
    this._opening = { fromDist: 1700, toDist: 42000, fromYaw: cam.yaw, dur: 5.5 };
  }

  _stepOpening(dt) {
    const o = this._opening;
    if (!o) return;
    this._openT += dt;
    const t = Math.min(1, this._openT / o.dur);
    // Ease out cubic: quick lift off the deck, long settle into the plot.
    const e = 1 - Math.pow(1 - t, 3);
    const cam = this.cam;
    cam.dist = cam.distTarget = o.fromDist + (o.toDist - o.fromDist) * e;
    cam.yaw = cam.yawTarget = o.fromYaw + 0.55 * e;
    const g = this.world.blueGuide;
    if (g) { cam.focusTarget.set(g.x, g.z); }
    if (t >= 1) this._opening = null;
  }

  /**
   * Development: park the camera at an explicit pose and hold it there. The main
   * loop re-poses the camera every frame from the director, so a manually placed
   * camera snaps back before the next capture — freezing the director is the only
   * way to frame a specific shot.
   */
  freezeCamera(pos, look, fov = 45) {
    if (!this._camFrozen) {
      this._camFrozen = this.cam.update.bind(this.cam);
      this.cam.update = () => {};
    }
    this.camera.position.set(pos[0], pos[1], pos[2]);
    this.camera.lookAt(look[0], look[1], look[2]);
    this.camera.fov = fov;
    this.camera.near = 0.5;
    this.camera.far = 400000;
    this.camera.updateProjectionMatrix();
  }

  unfreezeCamera() {
    if (this._camFrozen) { this.cam.update = this._camFrozen; this._camFrozen = null; }
  }

  frame() {
    // The render loop must never die. A single exception anywhere in the sim
    // used to take requestAnimationFrame with it, leaving a frozen picture that
    // looks exactly like a pause — the game appears to be running, the HUD is
    // there, and nothing moves. Catch, report once per kind, and keep going.
    try {
      this._frameBody();
    } catch (err) {
      const key = String(err && err.message);
      this._errSeen = this._errSeen || new Set();
      if (!this._errSeen.has(key)) {
        this._errSeen.add(key);
        // eslint-disable-next-line no-console
        console.error('[frame]', err);
        this.hud?.pushAlert('SIMULATION FAULT — see console', 'warn', 6);
      }
    }
    requestAnimationFrame(() => this.frame());
  }

  _frameBody() {
    const dtRaw = this._clock.getDelta();
    const dt = Math.min(0.05, dtRaw);
    this._perfTick(dtRaw);

    // Split the frame into its three real costs so a slow frame can be
    // attributed instead of guessed at. Without this a 200 ms frame is just a
    // number — sim, scene-graph/overlay/HUD, and draw are completely different
    // problems with completely different fixes.
    const _t0 = performance.now();
    if (this.running) {
      // At most 8 ms of simulation a frame; see World.step.
      this.world.step(dt, this.timeScale, 8);
      this.recorder?.sample();
      this.mission.step();
      if (this._decisionSavePending) this._saveAtDecision();
      if (this._raidHold) this._releaseTimeAfterRaid();
      this._stepOpening(dt);
      this._bridgeControls(dt);
      this._edgePan(dt);
    } else {
      this._stepAttract(dt);
    }
    const _t1 = performance.now();

    this.cam.update(dt, this.view.ocean, this.view.elapsed);
    // After the main camera has settled, so the inset's curvature lift is
    // computed against where the main camera actually is this frame.
    // The director asks for meshes; SceneView streams them the same frame, so
    // a cut is never composed against a subject that has not been built.
    this.pipDir.update(dt, this.view);
    this.view.pinned = this.pipDir.pinned;
    this.view.update(dt, this.world, this.selection);
    this.overlay.selection = this.selection;
    this.overlay.selectedTrack = this.selectedTrack;
    this.overlay.draw(dt);
    if (this.running) this.hud.update(dt);
    const _t2 = performance.now();

    this.audio.setContext(this.cam.mode, this.camera.position.y);
    // Ambient occlusion is measured in metres, so tell the pipeline what scale
    // the shot is at — bridge wing, ship's length, or whole task force.
    this.pipeline.setSubjectDistance(
      this.cam.mode === 'BRIDGE' ? 26
        : this.cam.mode === 'MISSILE' ? 22
          : Math.max(30, this.cam.dist));
    this.pipeline.render(this.view.elapsed);
    this._syncPipChrome();
    const _t3 = performance.now();
    this._simMs = _t1 - _t0;
    this._viewMs = _t2 - _t1;
    this._drawMs = _t3 - _t2;

    // Cull dead selections
    if (this.selection.some(u => !u.alive)) this.selection = this.selection.filter(u => u.alive);
    if (this.selectedTrack && this.selectedTrack.faded && this.world.time - this.selectedTrack.lastUpdate > 2400) {
      this.selectedTrack = null;
    }
  }

  /**
   * Frame-time readout.
   *
   * Reports the MEDIAN of the last two seconds, not the mean: a single 200 ms
   * hitch from a shader compile or an env-map refresh drags a mean far enough to
   * hide a real regression, and the median is what the frame actually feels
   * like. Also shows the dynamic resolution scale, because a renderer that is
   * holding 60 by quietly dropping to 60% of native is not the same as one
   * holding 60 at native and the difference has to be visible.
   */
  _perfTick(dtRaw) {
    const p = this._perf;
    p.push(dtRaw * 1000);
    if (p.length > 120) p.shift();
    this._perfT = (this._perfT || 0) + dtRaw;
    if (this._perfT < 0.4) return;
    if (!this._perfOn) {
      const off = $('perf');
      if (off) off.classList.remove('on');
      this._perfT = 0;
      return;
    }
    this._perfT = 0;
    const box0 = $('perf');
    if (box0 && box0.classList.contains('on') !== !!this._perfOn) {
      box0.classList.toggle('on', !!this._perfOn);
    }
    const sorted = p.slice().sort((a, b) => a - b);
    const ms = sorted[sorted.length >> 1] || 0;
    const fps = ms > 0 ? Math.round(1000 / ms) : 0;
    const box = $('perf');
    $('perf-fps').textContent = String(fps);
    $('perf-ms').textContent = ms.toFixed(1);
    $('perf-sim').textContent = (this._simMs ?? 0).toFixed(0);
    // View and draw reported together as "draw": the useful split for tuning is
    // simulation versus everything downstream of it.
    $('perf-gpu').textContent = ((this._viewMs ?? 0) + (this._drawMs ?? 0)).toFixed(0);
    const scale = this.pipeline._dynScale ?? 1;
    $('perf-res').textContent = scale < 0.995 ? `${Math.round(scale * 100)}% res` : 'native';
    box.classList.toggle('warn', fps < 55 && fps >= 40);
    box.classList.toggle('bad', fps < 40);
  }

  /**
   * Stop the clock while a decision is on the table, and give the player back
   * exactly the speed they were running at once it is off.
   *
   * Two things make this less trivial than saving a number. Several decisions
   * can be open at once, so the speed is only restored when the LAST one is
   * resolved — otherwise answering the first of three hands the player 64x with
   * two cards still up. And the player may deliberately change speed while
   * reading; that is their call, so the restore only fires if the scale is
   * still the one this put them at. Anything else means they have taken the
   * wheel and it is not ours to move.
   */
  _holdTimeForDecision() {
    if (this._decisionHold) return;         // already stopped for an earlier card
    if (this.timeScale <= 1) return;        // nothing to give back
    this._decisionHold = { was: this.timeScale, set: 1 };
    this.setTimeScale(1);
    this.hud.pushAlert('TIME 1× — DECISION PENDING', 'info', 3);
  }

  _releaseTimeAfterDecision() {
    const h = this._decisionHold;
    if (!h) return;
    // Wait for the stack to clear.
    if (this.world.signals.active.some(s => !s.resolved && s.choices?.length)) return;
    this._decisionHold = null;
    if (this.timeScale !== h.set) return;   // the player took the wheel; leave it
    this.setTimeScale(h.was);
    this.hud.pushAlert(`TIME ${h.was}× RESUMED`, 'info', 2.5);
  }

  /**
   * The final plot with the fog lifted, opened from the debrief.
   *
   * The world is stopped where the mission ended. Three layers can be shown together: what
   * the player's own plot held, where everything really was, and what the other commander's
   * plot held, with a line from each of his contacts to the thing it really was. Seeing the
   * three side by side is the short form of a full replay: it answers "where was he?" and
   * "did he know where I was?", which the score and the ledgers can only describe.
   *
   * It is reachable only from the debrief, because this is the one view that reads the truth.
   */
  openChartReview() {
    this._hideScreen('screen-debrief');
    $('hud').style.display = 'none';
    this.selection = []; this.selectedTrack = null; this.pendingOrder = null;
    this.overlay.review = { yours: true, truth: true, his: false };
    // The inset camera was left holding its last cut over the chart.
    this._pipWasEnabled = this.pipDir.enabled;
    this.pipDir.enabled = false;
    for (const [id, on] of [['rv-yours', true], ['rv-truth', true], ['rv-his', false]]) $(id).classList.toggle('on', on);
    $('review-bar').classList.add('on');
    this._reviewLegend();
    this._reviewTimeline();
    // Frame everything that was there, both sides, afloat or not.
    const pts = this.world.units.filter(u => !u.despawned && u.side !== SIDE.NEUTRAL).map(u => ({ x: u.x, z: u.z }));
    if (this.cam.mode !== CAM.TACTICAL) this.cam.setTactical();
    this.cam.frameAll(pts);
  }

  /**
   * The time slider. Its last position is the moment the mission ended, drawn from the live
   * world with everything the review already shows; every earlier position is a recorded frame.
   */
  _reviewTimeline() {
    const rec = this.recorder;
    const slider = $('rv-slider'), play = $('rv-play'), clock = $('rv-clock');
    if (!slider) return;
    const frames = rec ? rec.frames : [];
    const start = this.mission.startedAt;
    const at = (t) => `${fmt.clock(t)}Z · ${Math.floor((t - start) / 3600)}:${String(Math.floor(((t - start) % 3600) / 60)).padStart(2, '0')} in`;
    slider.min = 0; slider.max = Math.max(0, frames.length - 1); slider.value = slider.max;
    const show = (i) => {
      const last = i >= frames.length - 1;
      this.overlay.review.frame = last ? null : frames[i];
      this.overlay.review.meta = rec?.meta;
      clock.textContent = frames.length ? `${at(frames[Math.min(i, frames.length - 1)].t)}${last ? ' · the end' : ''}` : 'the end';
    };
    show(+slider.value);
    slider.oninput = () => { this._stopReviewPlay(); show(+slider.value); };
    play.textContent = 'Play';
    play.onclick = () => {
      if (this._reviewPlay) { this._stopReviewPlay(); return; }
      if (+slider.value >= +slider.max) slider.value = 0;
      play.textContent = 'Pause';
      this._reviewPlay = setInterval(() => {
        const i = +slider.value + 1;
        if (i > +slider.max) { this._stopReviewPlay(); return; }
        slider.value = i; show(i);
      }, 110);
    };
  }

  _stopReviewPlay() {
    clearInterval(this._reviewPlay);
    this._reviewPlay = null;
    const play = $('rv-play');
    if (play) play.textContent = 'Play';
  }

  closeChartReview() {
    this._stopReviewPlay();
    this.overlay.review = null;
    this.pipDir.enabled = this._pipWasEnabled !== false;
    $('review-bar').classList.remove('on');
    $('hud').style.display = '';
    this._showScreen('screen-debrief');
  }

  _reviewLegend() {
    const r = this.overlay.review;
    if (!r) return;
    const adj = this.world.scenario.lex?.ADJ || 'opposing';
    const parts = [];
    if (r.yours) parts.push('<b style="color:var(--accent)">Your picture</b>: the usual symbols, where your plot put them.');
    if (r.truth) parts.push(`<b style="color:#ff8b84">The truth</b>: solid diamonds are ${adj} units where they really were; a cross marks a unit lost.`);
    if (r.his) parts.push('<b style="color:#ffc046">His picture</b>: hollow squares are his contacts, with his error ellipse; a dotted line runs to where the thing really was.');
    $('rv-legend').innerHTML = parts.join(' &nbsp; ') || 'All layers are off.';
  }

  /** Switch graphics preset live. */
  setQuality(q) {
    this.pipeline.setQuality(q);
    this.quality = this.pipeline._quality;
    this.view.setQuality(this.quality);
    // Interface compositing is a real part of the frame budget — see the
    // cheap-ui block in styles.css. Below High, drop the backdrop blurs.
    document.body.classList.toggle(
      'cheap-ui', this.quality === 'low' || this.quality === 'medium',
    );
    // The inset is a second render of the scene. It is small and it only runs
    // during an event, but Low exists for machines that are already short of a
    // frame, and spectacle is the first thing that should go there.
    if (this.pipeline.pip) this.pipeline.pip.enabled = this.quality !== 'low';
    try { localStorage.setItem('oth.quality', this.quality); } catch (e) { /* private mode */ }
    this.hud?.pushAlert(`Graphics: ${this.quality.toUpperCase()}`, 'info', 2.2);
  }

  _bridgeControls(dt) {
    if (this.cam.mode !== CAM.BRIDGE) return;
    const u = this.cam.bridgeUnit;
    if (!u?.alive) { this.cam.setTactical(); return; }
    const k = this.keys;
    let rud = 0;
    if (k.has('KeyA')) rud -= 1;
    if (k.has('KeyD')) rud += 1;
    if (rud !== 0) {
      u.waypoints.length = 0; u.patrol = null; u.station = null;
      u.ordered.heading = (u.ordered.heading + rud * 0.55 * dt * this.timeScale) % (Math.PI * 2);
    }
  }

  _edgePan(dt) {
    const k = this.keys;
    if (this.cam.mode === CAM.BRIDGE) return;
    let vx = 0, vz = 0;
    const sp = this.cam.dist * 0.85 * dt;
    if (k.has('ArrowUp')) vz += sp;
    if (k.has('ArrowDown')) vz -= sp;
    // Left and right were the wrong way round: pressing Right walked the view
    // left. The sign here has to match the mouse-pan convention a few lines up
    // in CameraDirector.pan(), which negates dx because dragging the map moves
    // the world WITH the pointer — the opposite sense to a key that moves the
    // CAMERA.
    if (k.has('ArrowLeft')) vx += sp;
    if (k.has('ArrowRight')) vx -= sp;
    if (vx || vz) this.cam.panBy(vx, vz);
  }
}

// ── boot ──────────────────────────────────────────────────────────────────
async function boot() {
  const bar = $('load-bar'), lbl = $('load-lbl');
  const step = (p, t) => { bar.style.width = `${p}%`; lbl.textContent = t; };
  step(12, 'BUILDING OPERATING AREA');
  await new Promise(r => setTimeout(r, 30));

  const game = new Game();
  window.GAME = game;
  // Development capture helper (see Game.grab). Kept on the window so a full
  // reload after a shader edit does not lose the framing harness.
  window.SHOT = async (n, o = {}) => {
    if (!game.running) {
      document.getElementById('btn-start')?.click();
      document.getElementById('btn-brief-go')?.click();
    }
    const c = game.cam;
    if (o.dist !== undefined) { c.distTarget = o.dist; c.dist = o.dist; }
    if (o.pitch !== undefined) { c.pitchTarget = o.pitch; c.pitch = o.pitch; }
    if (o.yaw !== undefined) { c.yaw = c.yawTarget = o.yaw; }
    if (o.focus) { c.focus.set(o.focus[0], o.focus[1]); c.focusTarget.set(o.focus[0], o.focus[1]); }
    if (o.ts !== undefined) game.setTimeScale(o.ts);
    await new Promise(r => setTimeout(r, o.wait ?? 2200));
    const u = game.grab(o.w || 1920, o.h || 1080, !!o.hud);
    await fetch('http://127.0.0.1:5199/shot?n=' + n, { method: 'POST', body: u });
    return 'saved ' + n;
  };
  // Capture the DOM interface as an image.
  //
  // The 3-D capture path renders the WebGL canvas directly, which misses the
  // entire HUD — every panel, the contact list, the decision cards, the type.
  // There is no screenshot API available here, so the interface is serialised
  // into an SVG foreignObject with the stylesheet inlined and rasterised through
  // an Image. It is not pixel-identical to the browser's own compositor
  // (backdrop-filter and blur do not survive), but layout, type and colour do,
  // which is what a design review needs to see.
  window.SHOTUI = async (n, o = {}) => {
    const w = o.w || window.innerWidth, h = o.h || window.innerHeight;
    let css = '';
    for (const sheet of document.styleSheets) {
      try { for (const r of sheet.cssRules) css += r.cssText + '\n'; } catch (e) { /* cross-origin */ }
    }
    // Strip what foreignObject cannot rasterise, so it fails soft rather than blank.
    css = css.replace(/backdrop-filter:[^;}]*;?/g, '').replace(/-webkit-backdrop-filter:[^;}]*;?/g, '');
    // CSS animations do not run in a static rasterisation, so anything that
    // fades IN from opacity 0 stays at zero. That is why the fleet-net log came
    // back as an empty panel: .msg is opacity:0 with a fade-in animation, and in
    // a still frame the animation never plays.
    css = css.replace(/animation:[^;}]*;?/g, '').replace(/opacity:\s*0;/g, 'opacity:1;');
    const target = o.sel ? document.querySelector(o.sel) : document.getElementById('app');
    const clone = target.cloneNode(true);
    if (o.sel) clone.style.cssText += ';position:relative;inset:auto;';
    const glCanvas = clone.querySelector('#gl');
    if (glCanvas) glCanvas.remove();
    // position:fixed does not survive a foreignObject rasterisation — the
    // element has no fixed-position containing block inside the SVG and Chrome
    // drops it entirely, which is why the menu (absolute) captured and the
    // briefing (fixed) came back as an empty layer over the sea.
    clone.style.cssText += ';position:relative;width:100%;height:100%;';
    for (const e of clone.querySelectorAll('.screen, #loading')) {
      e.style.position = 'absolute';
      e.style.inset = '0';
    }
    // Scroll containers do not survive the rasterisation: foreignObject lays the
    // clone out fresh, with no scroll position and (in practice) no clipping, so
    // a panel scrolled to its newest message came back either blank or spilling
    // hundreds of pixels past its own border. Freeze each scroller to the height
    // and offset it actually has on screen.
    const liveScrollers = target.querySelectorAll('.scroll');
    const cloneScrollers = clone.querySelectorAll('.scroll');
    for (let i = 0; i < cloneScrollers.length; i++) {
      const live = liveScrollers[i], cs = cloneScrollers[i];
      if (!live) continue;
      cs.style.height = `${live.clientHeight}px`;
      cs.style.maxHeight = `${live.clientHeight}px`;
      cs.style.overflow = 'hidden';
      // Drop the rows that are scrolled off the top outright. Offsetting them
      // with a transform (or a margin) does not survive the rasterisation — the
      // fleet-net log, three thousand pixels deep and scrolled to its newest
      // message, came back as an empty panel every time. Deleting what is above
      // the fold leaves the visible rows where the flow puts them, which is
      // exactly where they are on screen.
      const top = live.scrollTop;
      if (top > 1) {
        const kids = [...live.children];
        let cut = 0;
        for (let k = 0; k < kids.length; k++) {
          if (kids[k].offsetTop + kids[k].offsetHeight > top) { cut = k; break; }
        }
        for (let k = 0; k < cut && cs.firstChild; k++) cs.removeChild(cs.firstChild);
      }
    }

    // cloneNode does not copy a canvas's pixels, so every canvas-drawn element
    // of the interface — the bridge compass strip above all — came back blank.
    // Swap each one for an <img> of its current contents.
    const liveCanvases = target.querySelectorAll('canvas');
    const cloneCanvases = clone.querySelectorAll('canvas');
    for (let i = 0; i < cloneCanvases.length; i++) {
      const live = liveCanvases[i], cc = cloneCanvases[i];
      if (!live || !live.width || !live.height) continue;
      let data;
      try { data = live.toDataURL('image/png'); } catch (e) { continue; }
      const im = document.createElement('img');
      im.setAttribute('src', data);
      im.setAttribute('width', String(cc.getAttribute('width') || live.clientWidth));
      im.setAttribute('height', String(cc.getAttribute('height') || live.clientHeight));
      im.style.cssText = cc.style.cssText + ';max-width:100%;height:auto;display:block';
      im.className = cc.className;
      cc.replaceWith(im);
    }

    const html = new XMLSerializer().serializeToString(clone);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">`
      + `<foreignObject width="100%" height="100%">`
      + `<div xmlns="http://www.w3.org/1999/xhtml" style="width:${w}px;height:${h}px">`
      + `<style>${css.replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]))}</style>`
      + html + `</div></foreignObject></svg>`;
    const img = new Image();
    await new Promise((res, rej) => {
      img.onload = res; img.onerror = rej;
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
    const out = document.createElement('canvas');
    out.width = w; out.height = h;
    const c = out.getContext('2d');
    // The 3-D frame first, then the interface over it.
    if (o.world !== false) {
      game.cam.update(0.0001, game.view.ocean, game.view.elapsed);
      game.view.update(0.0001, game.world, game.selection);
      game.pipeline.render(game.view.elapsed);
      c.drawImage(game.canvas, 0, 0, w, h);
      const ov = game.overlay;
      // The overlay only redraws when the frame loop asks it to, and the frame
      // loop is not running during a capture — without this the tactical plot
      // comes back as an empty sea with no symbology on it at all.
      ov.selection = game.selection;
      ov.selectedTrack = game.selectedTrack;
      ov.draw(0.0001);
      c.drawImage(ov.canvas, 0, 0, w, h);
    } else {
      c.fillStyle = '#04080c'; c.fillRect(0, 0, w, h);
    }
    c.drawImage(img, 0, 0);
    await fetch('http://127.0.0.1:5199/shot?n=' + n, { method: 'POST', body: out.toDataURL('image/png') });
    return 'saved ' + n;
  };

  // Headless sim driver. requestAnimationFrame does not fire when the browser
  // pane is not the front-most surface, which freezes the world at t0 and makes
  // every capture a picture of the first frame. This advances the simulation and
  // the view explicitly, so a capture harness never depends on the compositor.
  window.TICK = (seconds, scale = 1, sub = 0.05) => {
    let done = 0;
    while (done < seconds) {
      const dt = Math.min(sub, seconds - done);
      game.world.step(dt, scale);
      game.mission.step();
      game.cam.update(dt, game.view.ocean, game.view.elapsed);
      game.pipDir.update(dt, game.view);
      game.view.pinned = game.pipDir.pinned;
      game.view.update(dt, game.world, game.selection);
      done += dt;
    }
    return Math.round(game.world.time);
  };
  step(48, 'GENERATING SEA STATE');
  await new Promise(r => setTimeout(r, 30));

  // Warm the shaders and the glTF cache with one hidden frame before the player
  // ever sees the plot, so the first real frame is not a compile hitch.
  step(72, 'COMPILING SHADERS');
  game.view.update(0.016, game.world, []);
  game.cam.update(0.016, game.view.ocean, 0);
  game.pipeline.render(0);
  game.pipeline.validateShaders(game.view.scene);
  await new Promise(r => setTimeout(r, 120));
  step(94, 'ESTABLISHING LINK 16');
  await new Promise(r => setTimeout(r, 120));
  step(100, 'READY');
  $('loading').classList.add('hidden');
  game.frame();

  /*
   * A restored watch goes straight back in, not to the briefing.
   *
   * The player did not ask to start a mission — they asked to carry on with one
   * that is already three hours old. Showing them the opening brief for a
   * situation that has long since moved on, and asking them to press Begin, is
   * a menu standing between them and their own game.
   */
  if (game._restored) {
    for (const id of ['screen-menu', 'screen-brief']) $(id).classList.add('hidden', 'gone');
    $('hud').style.display = '';
    game.running = true;
    game.setTimeScale(game._restored.timeScale || 1);
    game._attract = null;
    game._opening = null;
    game.cam.setTactical({ x: game.world.blueGuide.x, z: game.world.blueGuide.z });
    game.hud.pushAlert(`WATCH RESTORED — ${game.world.scenario.name.replace(/^OPERATION /, '')}`, 'info', 5);
  }

  // Straight to the briefing when the player has just composed this engagement.
  // Sending them back to the main menu to press Begin a second time would be
  // asking them to confirm a decision they have already made.
  if (game._handoff && game._handoff.autostart) {
    $('screen-menu').classList.add('hidden', 'gone');
    game._fillBrief();
    game._wireScroll('brief-body');
    game._showScreen('screen-brief');
  }
  // Today's sortie, or a shared link opened with &go: straight to the briefing.
  if (!game._handoff && !game._restored && /[?&](daily|go)\b/.test(location.search)) {
    $('screen-menu').classList.add('hidden', 'gone');
    game._fillBrief();
    game._wireScroll('brief-body');
    game._showScreen('screen-brief');
  }
  // "Change one thing" from a debrief: the setup screen, open on the same sea.
  if (game._handoff && game._handoff.openSetup) {
    game._editSpec = game._specCopy();
    $('btn-setup').click();
  }

  // ?skip jumps straight into the operation. Used by the automated checks, and
  // convenient when iterating on something forty minutes into a mission.
  if (/[?&]skip/.test(location.search)) {
    for (const id of ['screen-menu', 'screen-brief']) {
      $(id).classList.add('hidden', 'gone');
    }
    $('hud').style.display = '';
    game.running = true;
  }
}

boot();
