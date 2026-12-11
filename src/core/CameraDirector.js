import * as THREE from 'three';
import { clamp, angDiff, wrapAngle, NM, D2R } from '../sim/constants.js';
import { curvatureDrop } from './ocean.js';

/**
 * Camera director.
 *
 * Sea Power's central conceit is that the player is nowhere in particular: a
 * god's-eye over the plot, able to drop into any unit at any moment. So this
 * owns four cameras that are really one camera being persuaded:
 *
 *   TACTICAL  free orbit over the ocean, 200 m to 260 km up. At altitude it is a
 *             chart; at sea level it is a seascape, and the transition is
 *             continuous because it is literally the same camera moving.
 *   FOLLOW    chase a unit, cinematic.
 *   BRIDGE    first person on the bridge wing, conning the ship yourself.
 *   MISSILE   ride a weapon to its end.
 *
 * The world is 680 km across, far past float32's comfortable range for shader
 * maths, so everything renders in a FLOATING ORIGIN frame that gets rebased
 * whenever the camera wanders more than 12 km from it.
 */

const _v3a = new THREE.Vector3();

/** Hard ceiling on camera distance, metres. */
export const MAX_DIST = 1600000;

export const CAM = {
  TACTICAL: 'TACTICAL',
  FOLLOW: 'FOLLOW',
  BRIDGE: 'BRIDGE',
  MISSILE: 'MISSILE',
};

const REBASE_DIST = 12000;

/** Chase distance, metres, inside which the camera goes under with a submarine, and the
 *  larger one outside which it comes back up. */
const DIVE_IN = 520;
const DIVE_OUT = 640;

export class CameraDirector {
  constructor(camera, domElement) {
    this.camera = camera;
    this.dom = domElement;

    this.mode = CAM.TACTICAL;
    this.origin = new THREE.Vector2(0, 0);   // sim-space origin of the render frame

    // Tactical orbit state (sim coordinates for the focus point)
    this.focus = new THREE.Vector2(0, -250000);
    this.focusTarget = this.focus.clone();
    // Height of the orbit centre. Zero over the sea; the unit's altitude when
    // following something that flies, or a chase camera pinned to sea level ends
    // up looking up at an aircraft from underneath the waves.
    this.focusY = 0;
    this.focusYTarget = 0;
    this.dist = 42000;
    this.distTarget = 42000;
    this.yaw = 0;
    this.yawTarget = 0;
    this.pitch = 1.05;
    this.pitchTarget = 1.05;

    this.followUnit = null;
    // Following a submerged submarine from close in takes the camera under the
    // surface with her. `dive` is the decision, `diveT` the eased 0..1 the pose
    // is blended by, `diveY` the depth being looked at.
    this.dive = false;
    this.diveT = 0;
    this.diveY = -20;
    /** Set by the game: a submerged own submarine near a sim point, or null. */
    this.subNear = null;
    this.bridgeUnit = null;
    this.missile = null;
    this._missileHold = 0;
    this._missilePos = new THREE.Vector3();
    this._returnFrom = null;
    this._returnT = 1;

    // Bridge look
    this.lookYaw = 0;
    this.lookPitch = 0;
    this.bridgeStation = 'BRIDGE';
    this.fovTarget = 55;

    this._shake = 0;
    this._shakeV = new THREE.Vector3();

    this.onRebase = null;
  }

  // ── frame conversion ──────────────────────────────────────────────────────
  rx(x) { return x - this.origin.x; }
  rz(z) { return z - this.origin.y; }
  toRender(x, z, out = new THREE.Vector3()) { return out.set(x - this.origin.x, 0, z - this.origin.y); }

  /**
   * How far the sea surface (and anything floating on it) has dropped below the
   * flat y = 0 plane at this render-space point, because of the earth's
   * curvature. Every hull, symbol and wake applies the same offset as the far
   * sea shader, which is what puts distant ships properly hull-down.
   */
  drop(rx, rz) {
    const cx = this.camera.position.x, cz = this.camera.position.z;
    return curvatureDrop(Math.hypot(rx - cx, rz - cz));
  }
  toSim(vx, vz) { return { x: vx + this.origin.x, z: vz + this.origin.y }; }

  _maybeRebase() {
    const fx = this.focus.x, fz = this.focus.y;
    if (Math.abs(fx - this.origin.x) > REBASE_DIST || Math.abs(fz - this.origin.y) > REBASE_DIST) {
      const prev = this.origin.clone();
      this.origin.set(Math.round(fx / 1000) * 1000, Math.round(fz / 1000) * 1000);
      const dx = this.origin.x - prev.x, dz = this.origin.y - prev.y;
      this.camera.position.x -= dx;
      this.camera.position.z -= dz;
      this._missilePos.x -= dx; this._missilePos.z -= dz;
      if (this._returnFrom) { this._returnFrom.pos.x -= dx; this._returnFrom.pos.z -= dz; }
      this.onRebase?.(dx, dz);
    }
  }

  // ── mode switching ────────────────────────────────────────────────────────
  setTactical(focusSim) {
    if (this.mode !== CAM.TACTICAL) this._beginBlend(0.7);
    if (focusSim) { this.focusTarget.set(focusSim.x, focusSim.z); }
    this.mode = CAM.TACTICAL;
    this.followUnit = null;
    this.bridgeUnit = null;
    this.fovTarget = 55;
  }

  follow(unit) {
    if (this.mode !== CAM.FOLLOW || this.followUnit !== unit) this._beginBlend(0.7);
    if (!unit) return;
    this.followUnit = unit;
    this.mode = CAM.FOLLOW;
    this.focusTarget.set(unit.x, unit.z);
    this.distTarget = clamp(this.distTarget, 200, 3000);
    if (this.distTarget > 2800) this.distTarget = 900;
    this.pitchTarget = 0.28;
    this.fovTarget = 48;
  }

  /**
   * Capture the current pose so the next frame can ease out of it instead of
   * cutting. Any mode change routes through this: the machinery already existed
   * for coming home from a missile ride and simply was not applied anywhere
   * else, so switching to the bridge teleported the eyepoint nine hundred metres
   * in a single frame.
   */
  _beginBlend(seconds = 0.8) {
    this._returnFrom = {
      pos: this.camera.position.clone(),
      quat: this.camera.quaternion.clone(),
      fov: this.camera.fov,
    };
    this._returnT = 0;
    this._returnDur = seconds;
  }

  board(unit) {
    if (!unit || unit.isSub || unit.isAir === undefined) return;
    this._beginBlend(0.85);
    this.bridgeUnit = unit;
    this.mode = CAM.BRIDGE;
    this.lookYaw = 0;
    this.lookPitch = -0.02;
    this.fovTarget = 62;
  }

  rideMissile(ord) {
    if (!ord || !ord.alive) return false;
    this.missile = ord;
    this._prevMode = this.mode;
    this._prevState = { follow: this.followUnit, bridge: this.bridgeUnit };
    this.mode = CAM.MISSILE;
    this._missileHold = 0;
    this._missilePos.set(0, 0, 0);
    this._missileOff = null;
    this._prevFocus = this.focus.clone();
    this.fovTarget = 50;
    return true;
  }

  exitMissile() {
    if (this.mode !== CAM.MISSILE) return;
    this._returnFrom = {
      pos: this.camera.position.clone(),
      quat: this.camera.quaternion.clone(),
      fov: this.camera.fov,
    };
    this._returnT = 0;
    this.missile = null;
    // Never restore MISSILE as the "previous" mode: riding a second round would
    // then store MISSILE as the thing to go back to, and the ride would end with
    // the director in MISSILE mode holding no missile — an orbit camera parked
    // three hundred kilometres from anything, staring at empty water.
    this.mode = (this._prevMode && this._prevMode !== CAM.MISSILE) ? this._prevMode : CAM.TACTICAL;
    this.followUnit = this._prevState?.follow || null;
    this.bridgeUnit = this._prevState?.bridge || null;
    // The ride dragged the focus downrange with the round; put it back where the
    // player left the plot, or on the unit they were following.
    const home = this.followUnit || this.bridgeUnit;
    if (home) this.focusTarget.set(home.x, home.z);
    else if (this._prevFocus) this.focusTarget.copy(this._prevFocus);
    this.focus.copy(this.focusTarget);
    this.fovTarget = this.mode === CAM.BRIDGE ? 62 : this.mode === CAM.FOLLOW ? 48 : 55;
  }

  shake(amount) { this._shake = Math.min(1.6, this._shake + amount); }

  // ── input ─────────────────────────────────────────────────────────────────
  /**
   * Frame a set of points — the whole force, or the whole known picture. Used by
   * the chart/theatre toggle so "show me everything" is one keystroke rather
   * than a minute of scrolling.
   */
  frameAll(points, pad = 1.35) {
    if (!points || !points.length) return;
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const p of points) {
      minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x);
      minZ = Math.min(minZ, p.z); maxZ = Math.max(maxZ, p.z);
    }
    const cx = (minX + maxX) * 0.5, cz = (minZ + maxZ) * 0.5;
    const spanX = Math.max(1000, maxX - minX), spanZ = Math.max(1000, maxZ - minZ);
    // Fit the larger span into the vertical field of view, allowing for the fact
    // that a pitched camera sees less ground than a plan view would.
    const aspect = this.camera.aspect || 1.7;
    const vFov = (this.camera.fov * Math.PI) / 180;
    const needV = spanZ / (2 * Math.tan(vFov * 0.5));
    const needH = spanX / (2 * Math.tan(vFov * 0.5) * aspect);
    this.focusTarget.set(cx, cz);
    this.distTarget = clamp(Math.max(needV, needH) * pad, 800, MAX_DIST);
    this.pitchTarget = 1.30;                       // near plan view
    if (this.mode === CAM.FOLLOW || this.mode === CAM.BRIDGE) {
      this.mode = CAM.TACTICAL; this.followUnit = null; this.bridgeUnit = null;
    }
  }

  zoom(delta) {
    if (this.mode === CAM.BRIDGE) {
      this.fovTarget = clamp(this.fovTarget * (1 + delta * 0.0016), 6, 70);
      return;
    }
    const f = Math.exp(delta * 0.0013);
    const min = this.mode === CAM.FOLLOW ? 90 : 260;
    // Far enough out to actually SEE THE WHOLE FIGHT.
    //
    // The theatre in this scenario spans about 550 by 675 kilometres, and the cap
    // was 300 km of camera DISTANCE — which at a shallow pitch frames rather less
    // ground than that. So the one view the game is really about, the whole
    // engagement at once, was the one view it would not give you: you had to
    // scroll around with the keys and hold the picture in your head.
    this.distTarget = clamp(this.distTarget * f, min, MAX_DIST);
    if (this.mode === CAM.FOLLOW && this.distTarget > 12000) { this.mode = CAM.TACTICAL; this.followUnit = null; }
    // Zooming the plot in on a submerged submarine is asking to see her. From
    // the plot there is only water there, so take the chase camera — which
    // goes under with her — rather than stopping at an empty patch of sea.
    // Only on a zoom IN, so panning away afterwards is not fought.
    if (this.mode === CAM.TACTICAL && delta < 0 && this.distTarget < DIVE_IN) {
      const sub = this.subNear?.(this.focusTarget.x, this.focusTarget.y);
      if (sub) {
        const d = this.distTarget;
        this.follow(sub);
        this.distTarget = clamp(d, 90, 3000);
      }
    }
  }

  orbit(dx, dy) {
    if (this.mode === CAM.BRIDGE) {
      const s = (this.camera.fov / 55) * 0.0022;
      this.lookYaw = wrapAngle(this.lookYaw - dx * s);
      this.lookPitch = clamp(this.lookPitch - dy * s, -0.55, 0.5);
      return;
    }
    this.yawTarget -= dx * 0.0032;
    // Under water there is no sea to stay above: the camera may drop below the
    // boat and look up at her against the surface.
    this.pitchTarget = clamp(this.pitchTarget + dy * 0.0026, this.dive ? -1.1 : 0.06, 1.5);
  }

  pan(dx, dy) {
    if (this.mode === CAM.BRIDGE) return;
    if (this.mode === CAM.FOLLOW) { this.mode = CAM.TACTICAL; this.followUnit = null; }
    /*
     * The chart follows the pointer.
     *
     * This moved the world AGAINST the drag: pulling the mouse left sent the
     * plot right, which is the sense a key has — a key moves the CAMERA, and
     * moving the camera left shows you what was on the left, so the world slides
     * right. A drag is not a key. Every map application in existence treats a
     * drag as picking the paper up and moving it, so the thing under the cursor
     * stays under the cursor.
     *
     * Measured before this change: a rightward drag of 120 px moved a ship from
     * NDC 0.000 to -0.418 — the content ran away from the hand pulling it.
     *
     * Only the HORIZONTAL was wrong. Vertical already tracked the pointer, and
     * flipping it too sent a downward drag upward — worth stating, because the
     * two axes do not have the same sign here and the symmetry is misleading.
     *
     * The rotation into world space also had the wrong handedness. It was
     * rotating the screen vector by +yaw where the camera's screen-right is at
     * -yaw, which is invisible at yaw 0 and yaw pi — sin is zero at both — and
     * exactly inverted at the quarter turns. Measured across four yaws, a drag
     * tracked the pointer at 0 and 3.1 and ran backwards at 1.6 and 4.7, on both
     * axes. That is why this felt inconsistent rather than simply reversed: it
     * depended on which way the plot happened to be facing.
     *
     * The arrow keys keep the opposite sign and go through panBy, because there
     * the camera-moving sense is the correct one — but panBy shares this
     * rotation and had the same handedness bug.
     */
    const scale = this.dist * 0.0016;
    const c = Math.cos(this.yaw), s = Math.sin(this.yaw);
    const ex = dx * scale, ez = dy * scale;
    this.focusTarget.x += ex * c + ez * s;
    this.focusTarget.y += -ex * s + ez * c;
  }

  panBy(vx, vz) {
    if (this.mode === CAM.FOLLOW) { this.mode = CAM.TACTICAL; this.followUnit = null; }
    // Same handedness fix as pan(): the camera's screen-right is at -yaw, so the
    // arrow keys walked the view backwards whenever the plot was turned a
    // quarter turn from north.
    const c = Math.cos(this.yaw), s = Math.sin(this.yaw);
    this.focusTarget.x += vx * c + vz * s;
    this.focusTarget.y += -vx * s + vz * c;
  }

  jumpTo(x, z, dist) {
    this.focusTarget.set(x, z);
    if (dist) this.distTarget = dist;
    if (this.mode === CAM.FOLLOW || this.mode === CAM.BRIDGE) { this.mode = CAM.TACTICAL; this.followUnit = null; this.bridgeUnit = null; }
  }

  /** Altitude-driven "map-ness": 0 = seascape, 1 = chart. */
  get chartness() {
    return clamp((this.dist - 5000) / 32000, 0, 1);
  }

  get altitude() { return this.camera.position.y; }

  // ── per-frame ─────────────────────────────────────────────────────────────
  update(dt, ocean, elapsed) {
    const k = 1 - Math.exp(-dt * 7);
    if (this.mode === CAM.MISSILE && !this.missile) this.mode = CAM.TACTICAL;

    if (this.mode === CAM.MISSILE && this.missile) {
      this.dive = false; this.diveT = 0;
      this._updateMissile(dt, k);
    } else if (this.mode === CAM.BRIDGE && this.bridgeUnit?.alive) {
      this.dive = false; this.diveT = 0;
      this._updateBridge(dt, k, ocean, elapsed);
    } else {
      if (this.mode === CAM.FOLLOW) {
        if (!this.followUnit?.alive) { this.mode = CAM.TACTICAL; this.followUnit = null; this.focusYTarget = 0; }
        else {
          this.focusTarget.set(this.followUnit.x, this.followUnit.z);
          const u = this.followUnit;
          this.focusYTarget = u.isAir ? Math.max(4, u.alt)
            : u.isSub ? Math.min(-2, u.alt * 0.35) : 6;
          // Go under with a submerged boat once the player has zoomed close
          // enough to be looking for her. Two thresholds each way so neither
          // the zoom nor a boat hovering at periscope depth makes it flap.
          const deepEnough = u.isSub && u.alt < (this.dive ? -6 : -9);
          const closeEnough = this.distTarget < (this.dive ? DIVE_OUT : DIVE_IN);
          const was = this.dive;
          this.dive = deepEnough && closeEnough;
          if (this.dive && !was && this.diveT < 0.01) this.diveY = Math.min(-4, u.alt);
          if (this.dive) this.diveY += (Math.min(-4, u.alt) - this.diveY) * clamp(dt * 4, 0, 1);
        }
      } else {
        this.focusYTarget = 0;
      }
      if (this.mode !== CAM.FOLLOW) this.dive = false;
      if (!this.dive && this.pitchTarget < 0.06) this.pitchTarget = 0.06;
      // About a second to go through the surface: long enough to read as a
      // plunge, short enough that the waterline is on screen for a few frames.
      this.diveT = clamp(this.diveT + (this.dive ? 1 : -1) * dt / 0.9, 0, 1);
      if (this.mode === CAM.BRIDGE) this.mode = CAM.TACTICAL;
      this._updateOrbit(dt, k, ocean, elapsed);
    }

    // Ease home from a missile ride onto the live station pose.
    if (this._returnT < 1 && this._returnFrom) {
      this._returnT = Math.min(1, this._returnT + dt / (this._returnDur || 0.9));
      const e = this._returnT * this._returnT * (3 - 2 * this._returnT);
      this.camera.position.lerpVectors(this._returnFrom.pos, this._stationPos, e);
      this.camera.quaternion.slerpQuaternions(this._returnFrom.quat, this._stationQuat, e);
      if (this._returnT >= 1) this._returnFrom = null;
    }

    // Camera shake from nearby detonations
    if (this._shake > 0.001) {
      this._shake *= Math.exp(-dt * 3.2);
      const a = this._shake * (this.mode === CAM.BRIDGE ? 0.9 : 2.2);
      this.camera.position.x += (Math.random() - 0.5) * a;
      this.camera.position.y += (Math.random() - 0.5) * a;
      this.camera.position.z += (Math.random() - 0.5) * a;
    }

    if (Math.abs(this.camera.fov - this.fovTarget) > 0.02) {
      this.camera.fov += (this.fovTarget - this.camera.fov) * clamp(dt * 8, 0, 1);
      this._updateProjection();
    }
    this._maybeRebase();
  }

  _updateProjection() {
    const alt = Math.max(2, this.camera.position.y);
    // Dynamic near/far keeps a 24-bit depth buffer honest across five orders of
    // magnitude of scale without needing a logarithmic depth buffer (which would
    // mean patching every custom shader in the game).
    //
    // The near plane must follow the distance to what the camera is LOOKING AT,
    // not its altitude. Deriving it from altitude alone put the near plane at
    // 180 m whenever the camera was up at an aircraft's cruising level — which
    // meant that flying the chase camera up to a Hawkeye at nine thousand metres
    // clipped the Hawkeye itself out of the frame, and every aircraft in the game
    // appeared never to be rendered at all.
    const subject = this.mode === CAM.MISSILE ? 24
      : (this.mode === CAM.FOLLOW || this.mode === CAM.TACTICAL) ? Math.max(6, this.dist)
        : alt;
    const near = this.mode === CAM.BRIDGE ? 0.25
      : clamp(Math.min(alt, subject) * 0.02, 0.25, 900);
    // The far plane has to reach past the horizon at whatever altitude the zoom
    // has climbed to, or the sea is clipped away into empty space at the top of
    // the range.
    const far = clamp(alt * 90 + 90000, 90000, 6000000);
    this.camera.near = near;
    this.camera.far = far;
    this.camera.updateProjectionMatrix();
  }

  _updateOrbit(dt, k, ocean, elapsed) {
    if (this.mode === CAM.FOLLOW) {
      /*
       * Lock onto the unit and ease out only the offset left over from switching to it.
       *
       * This used to lerp the focus toward the unit's position every frame, which trails a moving
       * target by its speed / 5: nothing on a ship, but 64 m behind a fighter at cruise, so a jet
       * followed from close range sat off the edge of the frame (it looked as if the follow camera
       * could not find aircraft at altitude). The switch is still a smooth glide; the tracking is not.
       */
      if (this._followRef !== this.followUnit) {
        this._followRef = this.followUnit;
        this._followOff = { x: this.focus.x - this.focusTarget.x, y: this.focus.y - this.focusTarget.y };
      }
      const e = 1 - clamp(dt * 5, 0, 1);
      this._followOff.x *= e; this._followOff.y *= e;
      this.focus.set(this.focusTarget.x + this._followOff.x, this.focusTarget.y + this._followOff.y);
    } else {
      this._followRef = null;
      this.focus.lerp(this.focusTarget, k);
    }
    this.dist += (this.distTarget - this.dist) * clamp(dt * 6, 0, 1);
    this.yaw += angDiff(this.yaw, this.yawTarget) * k;

    // Automatic pitch: looking down from orbit, looking across from sea level.
    const t = clamp((this.dist - 900) / 26000, 0, 1);
    const autoPitch = 0.16 + t * 1.16;
    const blend = clamp((this.dist - 2500) / 12000, 0, 1);
    const desiredPitch = this.pitchTarget * (1 - blend) + autoPitch * blend;
    this.pitch += (desiredPitch - this.pitch) * clamp(dt * 4, 0, 1);

    this.focusY += (this.focusYTarget - this.focusY) * clamp(dt * 5, 0, 1);
    const cx = this.rx(this.focus.x);
    const cz = this.rz(this.focus.y);
    const cy = this.focusY;
    const h = Math.sin(this.pitch) * this.dist;
    const r = Math.cos(this.pitch) * this.dist;
    let px = cx - Math.sin(this.yaw) * r;
    let py = Math.max(3.5, cy + h);
    let pz = cz - Math.cos(this.yaw) * r;
    let ty = cy;
    if (this.diveT > 0) {
      // The pose under water: the same orbit about the boat at her true depth,
      // but with the sea as a CEILING. Rather than clamp the height, which
      // would pull the camera in toward the boat, cap the pitch so the orbit
      // radius is kept — a shallow boat is then seen from the side or below.
      const dy = this.diveY;
      const cap = Math.asin(clamp((-3 - dy) / Math.max(1, this.dist), -1, 1));
      const p = Math.min(this.pitch, cap);
      const hd = Math.sin(p) * this.dist, rd = Math.cos(p) * this.dist;
      const e = this.diveT * this.diveT * (3 - 2 * this.diveT);
      px += (cx - Math.sin(this.yaw) * rd - px) * e;
      pz += (cz - Math.cos(this.yaw) * rd - pz) * e;
      py += (Math.min(-3, dy + hd) - py) * e;
      ty += (dy - ty) * e;
    }
    this.camera.position.set(px, py, pz);
    this.camera.lookAt(cx, ty, cz);
    this._stationPos = this.camera.position.clone();
    this._stationQuat = this.camera.quaternion.clone();
    this._updateProjection();
  }

  _updateBridge(dt, k, ocean, elapsed) {
    const u = this.bridgeUnit;
    this.focus.set(u.x, u.z);
    this.focusTarget.copy(this.focus);
    const cx = this.rx(u.x), cz = this.rz(u.z);

    // Eye position on the STARBOARD BRIDGE WING, riding the sea with the hull.
    //
    // It used to sit on the centreline at 62 % of masthead height, which on
    // every hull in the game is inside the deckhouse — the first-person view was
    // a full screen of interior bulkhead. A bridge wing is the right answer for
    // both reasons: it is outboard of the superstructure so nothing can be in
    // front of it, and it is where you would actually be standing.
    // Measured off the ship's own model where we have it (UnitView publishes a
    // bridgeEye once the hull streams in), class numbers only as a fallback.
    // Inside the wheelhouse if one has been built for this ship, otherwise the
    // open bridge wing as before.
    const room = this.bridgeRoomFor?.(u);
    const eye = this.bridgeEyeFor?.(u);
    const eyeH = eye?.h ?? u.cls.bridgeEyeH ?? (u.cls.mastHeight || 28) * 0.46;
    // Far enough forward to be at the FRONT of the bridge rather than halfway
    // down the deckhouse, so the view is mostly sea and bow rather than mostly
    // the side of a building.
    const fwdOff = eye?.fwd ?? (u.cls.length || 150) * 0.21;
    // ON the bridge wing: beam is the ship's WIDTH, so the wing tip is at half a
    // beam from the centreline. Outboard of that the eye hangs over open water;
    // inboard it ends up inside the deckhouse.
    const sideOff = eye?.side ?? (u.cls.beam || 18) * 0.48;
    const sh = Math.sin(u.heading), ch = Math.cos(u.heading);
    if (room) {
      const e = room.eyeLocal();
      // Rotate the room's local eye point out of the ship's frame. The room is
      // parented to the ship's view and so already carries its vertical motion —
      // rideWave must be false or the eye ends up in the deckhead.
      const ex2 = cx + sh * e.z + (-ch) * e.x;
      const ez2 = cz + ch * e.z + (sh) * e.x;
      return this._bridgePose(dt, k, ocean, elapsed, u, ex2, ez2, e.y, sh, ch, false);
    }
    // Starboard. Forward is (sin h, cos h) in x/z; in three.js's right-handed
    // frame the vector ninety degrees to the right of that is (-cos h, sin h).
    // The sign was inverted, which put the "starboard bridge wing" on the PORT
    // side — so the deckhouse sat in the right of frame instead of the left.
    const rx2 = -ch, rz2 = sh;
    const ex = cx + sh * fwdOff + rx2 * sideOff;
    const ez = cz + ch * fwdOff + rz2 * sideOff;
    this._bridgePose(dt, k, ocean, elapsed, u, ex, ez, eyeH, sh, ch, true);
  }

  /**
   * Place and aim the camera for a bridge station, given an eye point already
   * resolved in render space. Shared by the wheelhouse and the open-wing
   * fallback so both ride the sea identically.
   */
  _bridgePose(dt, k, ocean, elapsed, u, ex, ez, eyeH, sh, ch, rideWave = true) {
    let waveY = 0, roll = 0, pitch = 0;
    if (ocean) {
      const t = elapsed;
      waveY = ocean.getHeightAt(ex, ez, t);
      const dl = 30;
      const fwdY = ocean.getHeightAt(ex + sh * dl, ez + ch * dl, t);
      const sideY = ocean.getHeightAt(ex - ch * dl, ez + sh * dl, t);
      pitch = Math.atan2(fwdY - waveY, dl) * 0.55;
      roll = Math.atan2(sideY - waveY, dl) * 0.75;
    }

    this.camera.position.set(ex, eyeH + (rideWave ? waveY * 0.8 : 0), ez);
    const q = new THREE.Quaternion();
    const e = new THREE.Euler(
      this.lookPitch + pitch,
      u.heading + this.lookYaw + Math.PI,
      roll * 0.8,
      'YXZ',
    );
    // The GLB hulls are bow = +Z, and a camera looks down -Z, so a bridge camera
    // facing forward is the hull's yaw plus a half turn.
    q.setFromEuler(e);
    this.camera.quaternion.copy(q);
    this._stationPos = this.camera.position.clone();
    this._stationQuat = this.camera.quaternion.clone();
    this._updateProjection();
  }

  _updateMissile(dt, k) {
    const m = this.missile;
    // The plot focus follows the round. Everything downstream keys off it — the
    // floating origin, the curvature drop, and the detail bubble that decides
    // which meshes exist at all — so leaving the focus back with the task force
    // meant that once a missile was a hundred kilometres downrange the weapon
    // camera was pointing at an empty sea with the round culled out of it.
    if (m.alive) { this.focus.set(m.x, m.z); this.focusTarget.copy(this.focus); }
    const px = this.rx(m.x), pz = this.rz(m.z), py = Math.max(2, m.alt);
    const fwd = new THREE.Vector3(Math.sin(m.heading), 0, Math.cos(m.heading)).normalize();
    const up = new THREE.Vector3(0, 1, 0);
    const side = new THREE.Vector3().crossVectors(fwd, up).normalize();

    if (!m.alive) {
      this._missileHold += dt;
      this.camera.position.copy(this._missilePos);
      this.camera.lookAt(px, py, pz);
      if (this._missileHold > 1.6) this.exitMissile();
      this._updateProjection();
      return;
    }

    // Chase pose. Close enough that the round fills a real part of the frame —
    // this shot is the game's signature and a missile that reads as a speck in
    // the middle distance wastes it — and offset to one side so it is a 3/4 view
    // against the sea rather than a dead-astern silhouette.
    // Smooth the OFFSET from the round, not the camera's absolute position.
    // Lerping the absolute position against a target moving at 240 m/s leaves a
    // steady-state lag of v/k — about forty metres at any usable smoothing rate —
    // so the signature shot of the game framed the missile as a speck in the
    // middle distance no matter what chase offset was asked for. Smoothing the
    // offset instead keeps the round pinned exactly where it was framed while
    // still easing through the round's own manoeuvres.
    const desiredOff = _v3a.set(0, 0, 0)
      .addScaledVector(fwd, -19)
      .addScaledVector(up, 5.5)
      .addScaledVector(side, 4.2);
    if (!this._missileOff) this._missileOff = desiredOff.clone();
    this._missileOff.lerp(desiredOff, 1 - Math.exp(-dt * 5));
    this._missilePos.set(px, py, pz).add(this._missileOff);
    this._missilePos.y = Math.max(this._missilePos.y, 3.5);
    this.camera.position.copy(this._missilePos);
    const look = new THREE.Vector3(px, py, pz).addScaledVector(fwd, 11);
    this.camera.lookAt(look);
    this._updateProjection();
  }

  /** Screen ray -> sea-surface point in SIM coordinates. */
  screenToSea(ndcX, ndcY) {
    const ray = new THREE.Raycaster();
    ray.setFromCamera({ x: ndcX, y: ndcY }, this.camera);
    const d = ray.ray.direction;
    if (Math.abs(d.y) < 1e-6) return null;
    const t = -ray.ray.origin.y / d.y;
    if (t < 0) return null;
    const p = ray.ray.origin.clone().addScaledVector(d, t);
    return { x: p.x + this.origin.x, z: p.z + this.origin.y };
  }
}
