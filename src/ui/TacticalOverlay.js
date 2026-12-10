import * as THREE from 'three';
import {
  IDENT, DOMAIN, SIDE, NM, KNOT, clamp, tqBand, radarHorizon, EMCON_INFO,
  WEAPONS_QUALITY_TQ, AO_HALF,
} from '../sim/constants.js';
import { weapon } from '../sim/weapons.db.js';
import { worstReach } from '../sim/forces.db.js';
/*
 * Grid references have to be positions, not distances wearing hemisphere letters.
 *
 * The graticule printed nautical miles from the scenario origin and appended N,
 * S, E or W, so a line 150 nm south of the datum came out as "150S". Read as a
 * latitude that is not merely wrong, it is impossible — latitude stops at 90. An
 * art review quoted it straight back.
 *
 * The theatre is fictional, so it gets a datum and the same grid prints real
 * positions. One nautical mile is one minute of latitude by definition; a minute
 * of longitude shrinks with the cosine of the latitude, which at 62 north is a
 * factor of about two.
 */
const CHART_DATUM = { lat: 62.0, lon: 8.0 };

function dm(deg, hemis, pad) {
  const h = deg < 0 ? hemis[1] : hemis[0];
  const a = Math.abs(deg);
  const d = Math.floor(a);
  const m = Math.round((a - d) * 60);
  // 59.7 minutes rounds to 60, which is the next degree, not "62 deg 60".
  const dd = d + (m === 60 ? 1 : 0);
  const mm = m === 60 ? 0 : m;
  return `${String(dd).padStart(pad, '0')}\u00b0${String(mm).padStart(2, '0')}'${h}`;
}

// Tried in order: stay put, then alternate up and down in row-height steps.
const LABEL_OFFSETS = [0, -15, 15, -30, 30, -45, 45, -60, 60, -76, 76];

function gridLat(gz) {
  return dm(CHART_DATUM.lat + gz / NM / 60, 'NS', 2);
}

// gz here is the latitude the scale is taken at — the focus line, not the
// meridian being labelled, which is not in scope where these are drawn anyway.
function gridLon(gx, gz) {
  const lat = CHART_DATUM.lat + gz / NM / 60;
  const scale = Math.max(0.15, Math.cos(lat * Math.PI / 180));
  return dm(CHART_DATUM.lon + gx / NM / 60 / scale, 'EW', 3);
}

/**
 * The tactical plot.
 *
 * Drawn as a 2-D canvas on top of the 3-D scene, with every symbol projected
 * from its real world position — so the plot and the seascape are the same
 * thing seen at two different zoom levels rather than two separate screens.
 *
 * The symbology follows APP-6 closely enough to be legible to anyone who has
 * seen a real plot: the FRAME tells you what side it is on (circle friend,
 * diamond hostile, square neutral, quatrefoil unknown) and the FILL tells you
 * what it is. The thing that is not standard, and is the whole point of this
 * game, is the ellipse: every uncertain track is drawn with its actual Kalman
 * error ellipse, at true scale, so "I do not know where he is" is a shape on
 * the screen rather than a number in a panel.
 */

export const COLORS = {
  friend: '#5ec8ff',
  friendDim: 'rgba(94,200,255,0.55)',
  hostile: '#ff5f56',
  hostileDim: 'rgba(255,95,86,0.5)',
  neutral: '#5fdc8b',
  unknown: '#ffd23f',
  pending: '#c9d3dc',
  missile: '#ff8a3d',
  torpedo: '#ff4fd8',
  web: 'rgba(120,220,255,0.30)',
  webHot: 'rgba(160,255,200,0.75)',
  grid: 'rgba(140,190,220,0.10)',
  text: '#dbe7f0',
};

function identColor(t) {
  switch (t.identity) {
    case IDENT.FRIEND: return COLORS.friend;
    case IDENT.HOSTILE: return COLORS.hostile;
    case IDENT.NEUTRAL: return COLORS.neutral;
    case IDENT.UNKNOWN: return COLORS.unknown;
    default: return COLORS.pending;
  }
}

export class TacticalOverlay {
  constructor(canvas, cam, world) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.cam = cam;
    this.world = world;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.hoverTrack = null;
    this.hoverUnit = null;
    this.selection = [];
    this.selectedTrack = null;
    this.showWeb = true;
    this.showRings = true;
    this.showEllipses = true;
    this.showLabels = true;
    this.engagePreview = null;
    this.dragBox = null;
    this.orderPreview = null;
    this.pickables = [];
    // Rectangles already claimed by a label this frame; see _label.
    this._labelBoxes = [];
    this.time = 0;
    this.resize();
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.floor(w * this.dpr);
    this.canvas.height = Math.floor(h * this.dpr);
    this.canvas.style.width = w + 'px';
    this.canvas.style.height = h + 'px';
    this.w = w; this.h = h;
  }

  /** Project a sim-space point to screen pixels. Returns null if behind camera. */
  project(x, z, y = 0) {
    const rx = this.cam.rx(x), rz = this.cam.rz(z);
    const v = new THREE.Vector3(rx, y - this.cam.drop(rx, rz), rz);
    v.project(this.cam.camera);
    if (v.z > 1) return null;
    return { x: (v.x * 0.5 + 0.5) * this.w, y: (-v.y * 0.5 + 0.5) * this.h, depth: v.z };
  }

  /** Metres per screen pixel at the plot centre — the plot's working scale. */
  get metresPerPixel() {
    const a = this.project(this.cam.focus.x, this.cam.focus.y);
    const b = this.project(this.cam.focus.x + 1000, this.cam.focus.y);
    if (!a || !b) return 100;
    const d = Math.hypot(b.x - a.x, b.y - a.y);
    return d > 0.001 ? 1000 / d : 100;
  }

  /*
   * Shapes on the sea, drawn from projected points.
   *
   * The plot can be turned and tilted. Rings used to be perfect screen circles sized from one
   * east-west measurement at the centre, ellipses and weapon arrows were rotated as if north
   * were always up, and the seeker fan was mirrored north to south. Turn the plot a quarter
   * turn and every missile pointed ninety degrees wrong. These helpers put each point through
   * the same projection as the symbols, so a ring is where the range really is and an arrow
   * points where the thing is really going.
   */

  /** Trace a true circle of `r` metres about (x, z). Returns the screen point of its top edge, or null. */
  _seaCircle(ctx, x, z, r, n = 48) {
    let top = null, any = false;
    ctx.beginPath();
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2;
      const p = this.project(x + Math.sin(a) * r, z + Math.cos(a) * r, 0);
      if (!p) { any = false; continue; }
      if (any) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y);
      any = true;
      if (!top || p.y < top.y) top = p;
    }
    return top;
  }

  /** Trace an ellipse on the sea: semi-axes a and b in metres, `ang` measured in world XZ. */
  _seaEllipse(ctx, x, z, a, b, ang, n = 40) {
    const ca = Math.cos(ang), sa = Math.sin(ang);
    let ok = true, first = true;
    ctx.beginPath();
    for (let i = 0; i <= n; i++) {
      const t = (i / n) * Math.PI * 2;
      const ex = a * Math.cos(t), ez = b * Math.sin(t);
      const p = this.project(x + ex * ca - ez * sa, z + ex * sa + ez * ca, 0);
      if (!p) { ok = false; break; }
      if (first) { ctx.moveTo(p.x, p.y); first = false; } else ctx.lineTo(p.x, p.y);
    }
    return ok;
  }

  /** The screen direction (unit vector) of a compass heading at a point on the plot. */
  _screenDir(x, z, heading, alt = 0) {
    const a = this.project(x, z, alt);
    const b = this.project(x + Math.sin(heading) * 800, z + Math.cos(heading) * 800, alt);
    if (!a || !b) return { dx: Math.sin(heading), dy: -Math.cos(heading) };
    const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    return { dx: (b.x - a.x) / d, dy: (b.y - a.y) / d };
  }

  /** A labelled range ring of `r` metres about (x, z), true to scale. */
  _seaRing(ctx, x, z, r, color, dash, label, mpp) {
    const px = r / mpp;
    if (px < 6 || px > 22000) return;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.2;
    if (dash) ctx.setLineDash(dash);
    const top = this._seaCircle(ctx, x, z, r);
    ctx.stroke();
    ctx.setLineDash([]);
    if (label && top && px > 46) {
      ctx.font = '600 9px ui-monospace, Menlo, monospace';
      ctx.textAlign = 'center';
      const w = ctx.measureText(label).width;
      ctx.fillStyle = 'rgba(6,12,18,0.62)';
      ctx.fillRect(top.x - w / 2 - 4, top.y - 13, w + 8, 12);
      ctx.fillStyle = color;
      ctx.fillText(label, top.x, top.y - 4);
      ctx.textAlign = 'left';
    }
    ctx.restore();
  }

  draw(dt) {
    const ctx = this.ctx;
    this.time += dt;
    // Real seconds, for the display smoother — see _view().
    this._lastDt = Math.min(0.1, dt || 0.016);
    if (!this._viewPos) this._viewPos = new Map();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.w, this.h);
    this.pickables.length = 0;
    this._labelBoxes.length = 0;

    const chart = this.cam.chartness;
    const mpp = this.metresPerPixel;

    // On the bridge you are looking out of a window, not at a plot. Dropping the
    // full symbology is most of what makes the first-person view feel like a
    // different job rather than the same screen with a lower camera.
    if (this.cam.mode === 'BRIDGE') { this._drawBridgeMarks(ctx); return; }

    // The chart review, wound back to an earlier moment: everything comes from the recording.
    if (this.review && this.review.frame) {
      if (chart > 0.05) this._drawGrid(ctx, chart, mpp);
      this._drawObjective(ctx);
      this._drawGeography(ctx, mpp);
      this._drawFrame(ctx, mpp, this.review.frame, this.review.meta);
      this._drawScaleBar(ctx, mpp);
      return;
    }

    // The plot is a PLOT. Once the camera comes down to look at a ship — or
    // rides a missile — the same symbology stops being information and becomes
    // an obstruction: a radar horizon ring belonging to an aircraft at nine
    // thousand metres projects as a two-hundred-kilometre disc that fills most
    // of the frame, and kill-web lines and bearing cuts run across the sea in
    // front of the subject. Cinematic modes keep only the small contact marks.
    const cinematic = this.cam.mode === 'MISSILE' || chart < 0.12;

    if (chart > 0.05) this._drawGrid(ctx, chart, mpp);
    if (!cinematic) {
      this._drawIntelBox(ctx, chart);
      this._drawObjective(ctx);
      this._drawOrders(ctx);
      this._drawBuoys(ctx, mpp);
      this._drawGeography(ctx, mpp);
      this._drawWeather(ctx, mpp);
      // In the debrief's chart these belong to the player's own picture and go with it.
      const mine = !this.review || this.review.yours;
      if (mine) this._drawSignalPins(ctx);
      if (mine && this.showRings) this._drawSensorRings(ctx, mpp);
      if (mine && this.showRings) this._drawContactReach(ctx, mpp);
      if (mine && this.showWeb) this._drawKillWeb(ctx);
      if (mine) this._drawBearingCuts(ctx);
    }
    if (!this.review || this.review.yours) this._drawTracks(ctx, chart, mpp);
    this._drawOrdnance(ctx, mpp);
    if (this.review) this._drawReview(ctx, mpp);
    if (!cinematic) this._drawEngagePreview(ctx, mpp);
    this._drawDragBox(ctx);
    if (!cinematic) this._drawScaleBar(ctx, mpp);
  }

  /**
   * One recorded moment of the sortie, for the chart review's time slider (see Recorder.js).
   * The same three layers as _drawReview, drawn from the recording instead of the live world.
   */
  _drawFrame(ctx, mpp, f, meta) {
    const r = this.review;
    const pos = new Map(f.units.map(u => [u[0], u]));
    const vis = (p) => p && p.x > -40 && p.x < this.w + 40 && p.y > -40 && p.y < this.h + 40;
    const identCol = (id) => identColor({ identity: id });
    ctx.save();
    ctx.font = '9.5px ui-monospace, monospace';
    ctx.textAlign = 'left';
    const ellipse = (x, z, maj, min, ang, col) => {
      if (!maj) return;
      const px = (maj * 2) / mpp;
      if (px < 3 || px > 6000) return;
      ctx.save();
      this._seaEllipse(ctx, x, z, maj * 2, min * 2, ang);
      ctx.strokeStyle = this._alpha(col, 0.45); ctx.setLineDash([4, 4]); ctx.lineWidth = 1; ctx.stroke();
      ctx.restore();
    };

    if (r.yours) {
      // Own units, where they were.
      for (const u of f.units) {
        const m = meta.get(u[0]);
        if (!m || m.side !== SIDE.BLUE || !u[3]) continue;
        const p = this.project(u[1], u[2], 0);
        if (!vis(p)) continue;
        ctx.strokeStyle = COLORS.friend; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(p.x, p.y, m.air ? 4 : 6, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = COLORS.friendDim; ctx.fillText(m.name, p.x + 9, p.y + 3);
      }
      // And what the plot held.
      for (const t of f.blue) {
        const [id, x, z, maj, min, ang, tq, ident, , , faded] = t;
        const col = identCol(ident);
        ellipse(x, z, maj, min, ang, col);
        const p = this.project(x, z, 0);
        if (!vis(p)) continue;
        ctx.strokeStyle = this._alpha(col, faded ? 0.45 : 1); ctx.lineWidth = 1.5;
        ctx.strokeRect(p.x - 5, p.y - 5, 10, 10);
        ctx.fillStyle = this._alpha(col, faded ? 0.5 : 0.95);
        ctx.fillText(`${id} TQ${tq}`, p.x + 9, p.y + 3);
      }
    }

    if (r.truth) {
      for (const u of f.units) {
        const m = meta.get(u[0]);
        if (!m) continue;
        const p = this.project(u[1], u[2], 0);
        if (!vis(p)) continue;
        if (m.side === SIDE.NEUTRAL) {
          ctx.fillStyle = 'rgba(190,200,210,0.55)'; ctx.fillRect(p.x - 2, p.y - 2, 4, 4);
          continue;
        }
        const red = m.side === SIDE.RED;
        const col = red ? '#ff8b84' : '#5ec8ff';
        if (!u[3]) {
          ctx.strokeStyle = col; ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(p.x - 6, p.y - 6); ctx.lineTo(p.x + 6, p.y + 6);
          ctx.moveTo(p.x + 6, p.y - 6); ctx.lineTo(p.x - 6, p.y + 6);
          ctx.stroke();
          ctx.fillStyle = this._alpha(col, 0.9); ctx.fillText(`${m.name} · LOST`, p.x + 10, p.y + 3);
          continue;
        }
        if (!red) continue;
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - 6); ctx.lineTo(p.x + 6, p.y); ctx.lineTo(p.x, p.y + 6); ctx.lineTo(p.x - 6, p.y);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(255,205,200,0.95)'; ctx.fillText(m.name, p.x + 10, p.y - 1);
        ctx.fillStyle = 'rgba(255,170,160,0.65)'; ctx.fillText(m.short, p.x + 10, p.y + 10);
      }
      for (const [side, x, z, cat] of f.weapons) {
        const p = this.project(x, z, 0);
        if (!vis(p)) continue;
        ctx.fillStyle = cat === 'TORPEDO' ? COLORS.torpedo : side === SIDE.BLUE ? COLORS.friend : COLORS.missile;
        ctx.beginPath(); ctx.arc(p.x, p.y, cat === 'SAM' ? 1.5 : 2.5, 0, Math.PI * 2); ctx.fill();
      }
    }

    if (r.his) {
      const col = '#ffc046';
      for (const t of f.red) {
        const [id, x, z, maj, min, ang, tq, , , truthId, faded] = t;
        ellipse(x, z, maj, min, ang, col);
        const p = this.project(x, z, 0);
        if (!p) continue;
        const u = truthId != null ? pos.get(truthId) : null;
        if (u) {
          const q = this.project(u[1], u[2], 0);
          if (q && Math.hypot(q.x - p.x, q.y - p.y) > 6) {
            ctx.strokeStyle = this._alpha(col, 0.6); ctx.setLineDash([2, 4]); ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
            ctx.setLineDash([]);
          }
        }
        if (!vis(p)) continue;
        ctx.strokeStyle = this._alpha(col, faded ? 0.5 : 1); ctx.lineWidth = 1.5;
        ctx.strokeRect(p.x - 5, p.y - 5, 10, 10);
        ctx.fillStyle = this._alpha(col, 0.9); ctx.fillText(`HIS ${id} TQ${tq}`, p.x + 9, p.y + 3);
      }
    }
    ctx.restore();
  }

  /**
   * The debrief's chart: the truth, and the other side's picture.
   *
   * Drawn only when `this.review` is set, which only the debrief does. Everything else on this
   * overlay draws what the player's own plot holds; this is the one method that reads where
   * things really were, and it must never be reachable during play.
   */
  _drawReview(ctx, mpp) {
    const w = this.world, r = this.review;
    const clockOf = (t) => `${String(Math.floor(t / 3600) % 24).padStart(2, '0')}:${String(Math.floor((t / 60) % 60)).padStart(2, '0')}`;
    ctx.save();
    ctx.font = '9.5px ui-monospace, monospace';
    ctx.textAlign = 'left';

    if (r.truth) {
      for (const u of w.units) {
        if (u.despawned) continue;
        const p = this.project(u.x, u.z, 0);
        if (!p || p.x < -40 || p.x > this.w + 40 || p.y < -40 || p.y > this.h + 40) continue;
        if (u.side === SIDE.NEUTRAL) {
          ctx.fillStyle = 'rgba(190,200,210,0.55)';
          ctx.fillRect(p.x - 2, p.y - 2, 4, 4);
          continue;
        }
        const red = u.side === SIDE.RED;
        const col = red ? '#ff8b84' : '#5ec8ff';
        if (!u.alive) {
          // Lost: a cross where she went down, and when.
          ctx.strokeStyle = col; ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(p.x - 6, p.y - 6); ctx.lineTo(p.x + 6, p.y + 6);
          ctx.moveTo(p.x + 6, p.y - 6); ctx.lineTo(p.x - 6, p.y + 6);
          ctx.stroke();
          ctx.fillStyle = this._alpha(col, 0.9);
          ctx.fillText(`${u.name} · LOST${u.sunkAt ? ' ' + clockOf(u.sunkAt) : ''}`, p.x + 10, p.y + 3);
          continue;
        }
        if (!red) continue;               // own units afloat are already on the player's picture
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - 6); ctx.lineTo(p.x + 6, p.y); ctx.lineTo(p.x, p.y + 6); ctx.lineTo(p.x - 6, p.y);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(255,205,200,0.95)';
        ctx.fillText(u.name, p.x + 10, p.y - 1);
        ctx.fillStyle = 'rgba(255,170,160,0.65)';
        ctx.fillText(u.cls.short || u.cls.type || u.cls.display || '', p.x + 10, p.y + 10);
      }
    }

    if (r.his) {
      const table = w.picture(SIDE.RED);
      const col = '#ffc046';
      for (const t of (table ? table.list : [])) {
        if (t.own) continue;
        if (t.domain === DOMAIN.MISSILE || t.domain === DOMAIN.TORPEDO) continue;
        const p = this.project(t.x, t.z, 0);
        if (!p) continue;
        if (t.ellipse) {
          const rMaj = (t.ellipse.major * 2) / mpp, rMin = (t.ellipse.minor * 2) / mpp;
          if (rMaj >= 3 && rMaj < 6000) {
            ctx.save();
            this._seaEllipse(ctx, t.x, t.z, t.ellipse.major * 2, t.ellipse.minor * 2, t.ellipse.angle);
            ctx.strokeStyle = this._alpha(col, 0.45); ctx.setLineDash([4, 4]); ctx.lineWidth = 1; ctx.stroke();
            ctx.restore();
          }
        }
        // From what he believed to what was there.
        const truth = t.truthRef;
        if (truth && typeof truth.x === 'number') {
          const q = this.project(truth.x, truth.z, 0);
          if (q && Math.hypot(q.x - p.x, q.y - p.y) > 6) {
            ctx.strokeStyle = this._alpha(col, 0.6); ctx.setLineDash([2, 4]); ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
            ctx.setLineDash([]);
          }
        }
        ctx.strokeStyle = this._alpha(col, t.faded ? 0.5 : 1); ctx.lineWidth = 1.5; ctx.setLineDash([]);
        ctx.strokeRect(p.x - 5, p.y - 5, 10, 10);
        ctx.fillStyle = this._alpha(col, t.faded ? 0.55 : 0.95);
        const off = truth ? Math.hypot(truth.x - t.x, truth.z - t.z) : null;
        ctx.fillText(`HIS ${t.id} · TQ${t.tq}${t.faded ? ' · STALE' : ''}${off != null ? ` · off by ${(off / NM).toFixed(off < 18520 ? 1 : 0)} nm` : ''}`, p.x + 9, p.y + 18);
      }
    }
    ctx.restore();
  }

  /**
   * Geography: the land, and the shipping lanes.
   *
   * Both belong on a tactical display for the same reason — they explain
   * contacts. A large slow return sitting exactly on the NORTHERN APPROACH is
   * almost certainly a merchant, and a headland between you and a bearing means
   * the reason you are not holding anything there may be geometry rather than
   * an absence of ships.
   */
  _drawGeography(ctx, mpp) {
    const w = this.world;
    ctx.save();
    // ── shipping lanes ────────────────────────────────────────────────────
    if (w.lanes && this.cam.chartness > 0.15) {
      ctx.setLineDash([12, 10]);
      ctx.lineWidth = 1;
      ctx.strokeStyle = `rgba(140,170,190,${0.16 * this.cam.chartness})`;
      ctx.font = '8.5px ui-monospace, monospace';
      ctx.fillStyle = `rgba(150,180,200,${0.4 * this.cam.chartness})`;
      for (const ln of w.lanes) {
        const a = this.project(ln.a.x, ln.a.z, 0);
        const b = this.project(ln.b.x, ln.b.z, 0);
        if (!a || !b) continue;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        ctx.save();
        ctx.translate(mx, my);
        ctx.rotate(Math.atan2(b.y - a.y, b.x - a.x));
        ctx.textAlign = 'center';
        ctx.fillText(ln.name, 0, -4);
        ctx.restore();
      }
      ctx.setLineDash([]);
    }
    // ── land ──────────────────────────────────────────────────────────────
    for (const isl of (w.scenario?.islands || [])) {
      const p = this.project(isl.x, isl.z, 0);
      if (!p) continue;
      const r = isl.radius / mpp;
      if (r < 2) continue;
      ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(120,132,104,0.20)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(178,190,150,0.45)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      if (r > 12) {
        ctx.font = '9px ui-monospace, monospace';
        ctx.fillStyle = 'rgba(200,210,170,0.72)';
        ctx.textAlign = 'center';
        ctx.fillText(isl.name, p.x, p.y - r - 5);
      }
    }
    ctx.restore();
  }

  /**
   * Squall cells on the plot. A body of rain is a hole in everybody's radar
   * picture, so it belongs on the tactical display next to the sensor rings —
   * it is terrain, and steering into it is a move.
   */
  _drawWeather(ctx, mpp) {
    const ws = this.world.weatherSys;
    if (!ws || !ws.squalls.length) return;
    ctx.save();
    for (const c of ws.squalls) {
      const p = this.project(c.x, c.z, 0);
      if (!p) continue;
      const r = c.r / mpp;
      // NaN SLIPS THROUGH A RANGE CHECK. `NaN < 5` is false and `NaN > 3000` is
      // false, so a non-finite radius passed both guards and went into
      // createRadialGradient, which throws — taking down the ENTIRE tactical
      // plot render for that frame, not just the squall. Test for finite
      // explicitly; a range check is not a validity check.
      if (!Number.isFinite(r) || !Number.isFinite(p.x) || !Number.isFinite(p.y)) continue;
      if (r < 5 || r > 3000) continue;
      const g = ctx.createRadialGradient(p.x, p.y, r * 0.2, p.x, p.y, r);
      g.addColorStop(0, `rgba(120,150,175,${0.16 * c.strength})`);
      g.addColorStop(1, 'rgba(120,150,175,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.setLineDash([3, 6]);
      ctx.strokeStyle = `rgba(150,180,200,${0.22 * c.strength})`;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);
      if (r > 34) {
        ctx.font = '8px ui-monospace, monospace';
        ctx.fillStyle = 'rgba(160,190,208,0.55)';
        ctx.textAlign = 'center';
        ctx.fillText('SQUALL', p.x, p.y + 3);
      }
    }
    ctx.restore();
  }

  /**
   * Where the thing you have been asked about actually IS. A decision card that
   * says "a neutral is inside the screen" is abstract; a pulsing ring on the plot
   * with a line to the card's subject is a place you can look at and reason about.
   */
  _drawSignalPins(ctx) {
    const sys = this.world.signals;
    if (!sys || !sys.active.length) return;
    const t = this.time;
    ctx.save();
    for (const sig of sys.active) {
      if (!sig.pin) continue;
      const p = this.project(sig.pin.x, sig.pin.z, 0);
      if (!p) continue;
      const pulse = 0.5 + 0.5 * Math.sin(t * 2.6);
      const col = sig.priority === 'FLASH' ? '255,110,96' : '255,209,102';
      for (let i = 0; i < 2; i++) {
        const r = 12 + i * 9 + pulse * 7;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${col},${(0.5 - i * 0.2) * (0.45 + 0.55 * pulse)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(p.x - 7, p.y); ctx.lineTo(p.x + 7, p.y);
      ctx.moveTo(p.x, p.y - 7); ctx.lineTo(p.x, p.y + 7);
      ctx.strokeStyle = `rgba(${col},0.9)`;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.font = '9px ui-monospace, monospace';
      ctx.fillStyle = `rgba(${col},0.95)`;
      ctx.textAlign = 'center';
      ctx.fillText(sig.subject || sig.kind, p.x, p.y - 26);
    }
    // The cued intel box, when CTF-40 has given you one.
    const box = sys.standing.intelBox;
    if (box) {
      const c = this.project(box.x, box.z, 0);
      if (c) {
        const rPix = box.r / this.metresPerPixel;
        if (rPix > 4 && rPix < 4000) {
          const top = this._seaCircle(ctx, box.x, box.z, box.r) || { x: c.x, y: c.y - rPix };
          ctx.setLineDash([7, 5]);
          ctx.strokeStyle = 'rgba(255,209,102,0.42)';
          ctx.lineWidth = 1.3;
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.font = '9px ui-monospace, monospace';
          ctx.fillStyle = 'rgba(255,209,102,0.8)';
          ctx.textAlign = 'center';
          // A cue is only good for a while, and says how long it has left.
          const left = Math.max(0, Math.round((box.until - this.world.time) / 60));
          ctx.fillText(`CUED DATUM · NATIONAL · GOOD FOR ${left} MIN`, top.x, top.y - 6);
        }
      }
    }
    ctx.restore();
  }

  /**
   * Sonobuoy field. Drawn small and quiet — a laid barrier should read as
   * texture on the plot, not as a fleet of contacts — with a listening circle
   * that fades as the buoy's battery runs down, so the player can see the hole
   * opening in the barrier before a submarine walks through it.
   */
  _drawBuoys(ctx, mpp) {
    const buoys = this.world.buoys;
    if (!buoys || !buoys.length) return;
    const now = this.world.time;
    ctx.save();
    for (const b of buoys) {
      const p = this.project(b.x, b.z, 0);
      if (!p) continue;
      const life = Math.max(0, Math.min(1, (b.expiresAt - now) / Math.max(1, b.expiresAt - b.droppedAt)));
      const rPix = b.range / mpp;
      if (rPix > 6 && rPix < 3000) {
        this._seaCircle(ctx, b.x, b.z, b.range, 28);
        ctx.strokeStyle = `rgba(120,214,255,${0.05 + 0.10 * life})`;
        ctx.setLineDash([2, 6]);
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.4, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(150,226,255,${0.35 + 0.5 * life})`;
      ctx.fill();
    }
    ctx.restore();
  }

  /**
   * Bridge view marks: a thin caret on the horizon for each contact the ship's
   * own sensors are holding, with bearing and range. This is the bridge-wing
   * equivalent of a lookout's call — not the CIC picture.
   */
  _drawBridgeMarks(ctx) {
    const u = this.cam.bridgeUnit;
    if (!u) return;
    const table = this.world.picture(u.side);
    if (!table) return;
    const now = this.world.time;
    ctx.save();
    ctx.font = '500 10px ui-monospace, Menlo, monospace';
    for (const t of table.list) {
      if (t.faded || t.tq < 1) continue;
      if (t.truthId === u.id) continue;
      const isOwn = t.own;
      const alt = t.domain === DOMAIN.AIR ? Math.max(0, t.alt) : 0;
      const p = this.project(t.x, t.z, alt);
      if (!p || p.x < 0 || p.x > this.w) continue;
      const rng = Math.hypot(t.x - u.x, t.z - u.z);
      if (rng > 90000) continue;
      const col = identColor(t);
      const a = clamp(1 - (now - t.lastUpdate) / 120, 0.25, 1);
      ctx.globalAlpha = a * (isOwn ? 0.5 : 0.9);
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(p.x - 7, p.y - 12); ctx.lineTo(p.x, p.y - 4); ctx.lineTo(p.x + 7, p.y - 12);
      ctx.stroke();
      ctx.fillStyle = col;
      ctx.textAlign = 'center';
      ctx.fillText(`${isOwn ? (t.label || '') : t.id}  ${(rng / NM).toFixed(1)}nm`, p.x, p.y - 17);
    }
    ctx.restore();
  }

  // ── background furniture ──────────────────────────────────────────────────
  _drawGrid(ctx, chart, mpp) {
    // A lat/long-ish graticule that snaps to a sensible spacing for the zoom.
    const targetPx = 140;
    const raw = targetPx * mpp;
    const steps = [10 * NM, 25 * NM, 50 * NM, 100 * NM, 200 * NM];
    let step = steps[steps.length - 1];
    for (const s of steps) { if (s > raw * 0.6) { step = s; break; } }
    const fx = this.cam.focus.x, fz = this.cam.focus.y;
    const half = Math.min(14, Math.ceil((Math.max(this.w, this.h) * mpp) / step) + 2);
    ctx.save();
    ctx.strokeStyle = COLORS.grid;
    ctx.lineWidth = 1;
    ctx.globalAlpha = chart * 0.9;
    ctx.beginPath();
    for (let i = -half; i <= half; i++) {
      const gx = Math.round(fx / step) * step + i * step;
      const a = this.project(gx, fz - half * step);
      const b = this.project(gx, fz + half * step);
      if (a && b) { ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); }
      const gz = Math.round(fz / step) * step + i * step;
      const c = this.project(fx - half * step, gz);
      const d = this.project(fx + half * step, gz);
      if (c && d) { ctx.moveTo(c.x, c.y); ctx.lineTo(d.x, d.y); }
    }
    ctx.stroke();

    // Grid reference labels. A graticule with no numbers on it is decoration;
    // with numbers it is a chart you can pass a position over the net from.
    ctx.globalAlpha = chart * 0.75;
    ctx.font = '8.5px ui-monospace, monospace';
    ctx.fillStyle = COLORS.gridLabel || 'rgba(140,175,200,0.65)';
    // Grid lines are evenly spaced on the sea; their labels are not evenly spaced
    // on the screen. Under any tilt the projection compresses hard toward the
    // horizon, so the far ones pile into each other — a chart tipped back to the
    // horizontal printed 008 deg 20008 deg 40'E where two labels had landed on
    // the same pixels. Draw one, then skip anything that would touch it.
    const LON_GAP = 52, LAT_GAP = 11;
    let lastLonX = -1e9, lastLatY = -1e9;
    for (let i = -half; i <= half; i++) {
      const gx = Math.round(fx / step) * step + i * step;
      const p = this.project(gx, fz);
      if (p && p.x > 40 && p.x < this.w - 40 && Math.abs(p.x - lastLonX) >= LON_GAP) {
        lastLonX = p.x;
        ctx.textAlign = 'center';
        ctx.fillText(gridLon(gx, fz), p.x, 14);
      }
      const gz = Math.round(fz / step) * step + i * step;
      const q = this.project(fx, gz);
      if (q && q.y > 30 && q.y < this.h - 30 && Math.abs(q.y - lastLatY) >= LAT_GAP) {
        lastLatY = q.y;
        ctx.textAlign = 'left';
        ctx.fillText(gridLat(gz), 6, q.y - 3);
      }
    }
    ctx.restore();

    this._drawCompass(ctx, chart);
  }

  /**
   * Compass rose, north-up, in the corner of the plot. The plot rotates with the
   * camera, so without one there is nothing on screen that says which way north
   * is — and every bearing in the radio traffic is a true bearing.
   */
  _drawCompass(ctx, chart) {
    const r = 26;
    // Clear of the floating panels: inboard of the right-hand column and above
    // the order bar, so it is on the sea rather than under an instrument.
    const cx = this.w - r - 346, cy = this.h - r - 116;
    // Screen-space direction of true north: project two points and take the delta.
    const a = this.project(this.cam.focus.x, this.cam.focus.y);
    const b = this.project(this.cam.focus.x, this.cam.focus.y + 8000);
    if (!a || !b) return;
    const ang = Math.atan2(b.x - a.x, -(b.y - a.y));
    ctx.save();
    ctx.globalAlpha = 0.35 + chart * 0.4;
    ctx.translate(cx, cy);
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(140,175,200,0.45)'; ctx.lineWidth = 1; ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const t = (i / 12) * Math.PI * 2 + ang;
      const long = i % 3 === 0;
      ctx.beginPath();
      ctx.moveTo(Math.sin(t) * (r - (long ? 8 : 4)), -Math.cos(t) * (r - (long ? 8 : 4)));
      ctx.lineTo(Math.sin(t) * r, -Math.cos(t) * r);
      ctx.strokeStyle = `rgba(140,175,200,${long ? 0.7 : 0.35})`;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(Math.sin(ang) * (r - 6), -Math.cos(ang) * (r - 6));
    ctx.lineTo(Math.sin(ang + 2.5) * 6, -Math.cos(ang + 2.5) * 6);
    ctx.lineTo(Math.sin(ang - 2.5) * 6, -Math.cos(ang - 2.5) * 6);
    ctx.closePath();
    ctx.fillStyle = 'rgba(120,200,255,0.85)';
    ctx.fill();
    ctx.font = '9px ui-monospace, monospace';
    ctx.fillStyle = 'rgba(180,215,235,0.9)';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('N', Math.sin(ang) * (r + 9), -Math.cos(ang) * (r + 9));
    ctx.restore();
  }

  _drawIntelBox(ctx, chart) {
    const b = this.world.scenario.intelBox;
    if (!b) return;
    const mission = this.world.mission;
    if (mission && mission.objectives[1].done) return;   // stop nagging once you have him
    /*
     * The report was already hours old at the start and gets older as the watch goes on. The
     * label used to be a fixed "5.5 HRS OLD" whatever the opening and however long had passed.
     * Now it counts up, and the box widens by how far a ship could have gone since the start at
     * an assumed 18 knots: the same cue is worth less every hour, and looks it.
     */
    const elapsed = Math.max(0, this.world.time - (mission ? mission.startedAt : this.world.startedAt || this.world.time));
    const ageH = ((b.age || 0) + elapsed) / 3600;
    const grow = elapsed * 18 * KNOT;
    const hw = b.w / 2 + grow, hh = b.h / 2 + grow;
    const pts = [
      this.project(b.x - hw, b.z - hh),
      this.project(b.x + hw, b.z - hh),
      this.project(b.x + hw, b.z + hh),
      this.project(b.x - hw, b.z + hh),
    ];
    if (pts.some(p => !p)) return;
    ctx.save();
    ctx.setLineDash([9, 7]);
    ctx.lineDashOffset = -this.time * 12;
    ctx.strokeStyle = 'rgba(255,120,90,0.5)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < 4; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath();
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(255,110,80,0.045)';
    ctx.fill();
    ctx.fillStyle = 'rgba(255,150,120,0.85)';
    ctx.font = '600 11px ui-monospace, Menlo, monospace';
    const ageTxt = ageH < 1 ? `${Math.round(ageH * 60)} MIN OLD` : `${ageH.toFixed(1)} HRS OLD`;
    // Fresh intelligence is drawn firmly; it fades as it ages.
    ctx.globalAlpha = clamp(1.15 - ageH / 9, 0.45, 1);
    ctx.fillText(`INTEL — PROBABLE SAG OPERATING AREA · ${ageTxt} · ${b.confidence || 'MODERATE'} CONFIDENCE`, Math.min(...pts.map(q => q.x)) + 8, Math.min(...pts.map(q => q.y)) + 18);
    if (grow > 4000) {
      ctx.font = '9px ui-monospace, Menlo, monospace';
      ctx.fillText(`widened ${Math.round(grow / NM)} nm since the start, at an assumed 18 kt`, Math.min(...pts.map(q => q.x)) + 8, Math.min(...pts.map(q => q.y)) + 32);
    }
    ctx.restore();
  }

  _drawObjective(ctx) {
    const o = this.world.scenario.objectivePoint;
    const p = this.project(o.x, o.z);
    if (!p) return;
    const r = Math.max(8, o.radius / this.metresPerPixel);
    ctx.save();
    ctx.strokeStyle = 'rgba(120,255,190,0.6)';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([5, 5]);
    if (r > 8) this._seaCircle(ctx, o.x, o.z, o.radius); else { ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(p.x - 7, p.y); ctx.lineTo(p.x + 7, p.y);
    ctx.moveTo(p.x, p.y - 7); ctx.lineTo(p.x, p.y + 7);
    ctx.stroke();
    ctx.fillStyle = 'rgba(150,255,205,0.9)';
    ctx.font = '600 11px ui-monospace, Menlo, monospace';
    ctx.fillText(o.name, p.x + 11, p.y - 9);
    ctx.restore();
  }

  _drawOrders(ctx) {
    for (const u of this.selection) {
      if (!u.alive) continue;
      const start = this.project(u.x, u.z, u.isAir ? u.alt : 0);
      if (!start) continue;
      ctx.save();
      ctx.strokeStyle = 'rgba(120,220,255,0.55)';
      ctx.lineWidth = 1.3;
      ctx.setLineDash([6, 5]);
      let prev = start;
      for (const wp of u.waypoints) {
        const p = this.project(wp.x, wp.z);
        if (!p) break;
        ctx.beginPath(); ctx.moveTo(prev.x, prev.y); ctx.lineTo(p.x, p.y); ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([6, 5]);
        prev = p;
      }
      if (u.patrol) this._drawPatrol(ctx, u);
      ctx.restore();
    }
    if (this.orderPreview) {
      const { from, to, kind } = this.orderPreview;
      const a = this.project(from.x, from.z);
      const b = this.project(to.x, to.z);
      if (a && b) {
        ctx.save();
        ctx.strokeStyle = kind === 'ATTACK' ? 'rgba(255,110,90,0.8)' : 'rgba(140,240,255,0.8)';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([8, 6]);
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        ctx.setLineDash([]);
        const d = Math.hypot(to.x - from.x, to.z - from.z);
        const brg = ((Math.atan2(to.x - from.x, to.z - from.z) * 180 / Math.PI) + 360) % 360;
        ctx.fillStyle = '#dbe7f0';
        ctx.font = '600 11px ui-monospace, Menlo, monospace';
        const spd = this.orderPreview.speed || 0;
        const eta = spd > 0.5 ? ` · ${d / spd < 5400 ? `${Math.round(d / spd / 60)} min` : `${(d / spd / 3600).toFixed(1)} h`} at ${Math.round(spd / KNOT)} kt` : '';
        ctx.fillText(`${String(Math.round(brg)).padStart(3, '0')}° / ${(d / NM).toFixed(d < 20 * NM ? 1 : 0)} nm${eta}`, b.x + 10, b.y - 8);
        ctx.restore();
      }
    }
  }

  _drawPatrol(ctx, u) {
    const p = u.patrol;
    if (p.type === 'ORBIT') {
      const c = this.project(p.x, p.z);
      if (!c) return;
      this._seaCircle(ctx, p.x, p.z, p.radius, 36); ctx.stroke();
    } else if (p.type === 'LADDER' && p.legs) {
      ctx.beginPath();
      let first = true;
      for (const l of p.legs) {
        const q = this.project(l.x, l.z);
        if (!q) continue;
        if (first) { ctx.moveTo(q.x, q.y); first = false; } else ctx.lineTo(q.x, q.y);
      }
      ctx.stroke();
    } else if (p.type === 'BARRIER') {
      const a = this.project(p.ax, p.az), b = this.project(p.bx, p.bz);
      if (a && b) { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
    }
  }

  /**
   * Sensor rings for the selected unit — and this is the single most useful
   * teaching diagram in the game. Two circles: what I can SEE, and where I can
   * BE SEEN. Under EMCON DELTA the second is much bigger than the first, and
   * the player can watch that happen the instant they change posture.
   */
  _drawSensorRings(ctx, mpp) {
    for (const u of this.selection) {
      if (!u.alive || u.side !== SIDE.BLUE) continue;
      const c = this.project(u.x, u.z, 0);
      if (!c) continue;

      // Detection horizon against a typical warship
      let detect = 0, esmSeen = 0, esmHear = 0;
      for (const s of u.sensors) {
        if (!s.ok) continue;
        if (s.type === 'RADAR' && u.radiating) {
          const hs = u.sensorHeight(s);
          const r = Math.min(s.refRange * Math.pow(6800 / 10000, 0.25), radarHorizon(hs, 24));
          detect = Math.max(detect, r);
          esmSeen = Math.max(esmSeen, Math.min(s.refRange * 1.65 * (s.emitPower || 0.5), radarHorizon(hs, 30)));
        } else if (s.type === 'ESM') {
          const hs = u.sensorHeight(s);
          esmHear = Math.max(esmHear, Math.min(260000 * (s.sensitivity || 1), radarHorizon(hs, 34)));
        } else if (s.type === 'SONAR' && s.passiveRange) {
          const r = s.passiveRange * u.sonarSelfNoiseFactor;
          this._seaRing(ctx, u.x, u.z, r, 'rgba(120,255,220,0.22)', [3, 4], 'PASSIVE SONAR', mpp);
        }
      }
      if (esmHear / mpp > 8) this._seaRing(ctx, u.x, u.z, esmHear, 'rgba(150,215,255,0.40)', [2, 6], 'OWN ESM HORIZON', mpp);
      this._seaRing(ctx, u.x, u.z, detect, 'rgba(110,230,255,0.62)', null, 'OWN RADAR HORIZON', mpp);
      this._seaRing(ctx, u.x, u.z, esmSeen, 'rgba(255,95,80,0.70)', [7, 5], 'HOSTILE ESM HOLDS US HERE', mpp);

      // How far this unit can strike: its longest-ranged anti-ship weapon with rounds left.
      // "How far must I close before I can shoot" used to be found by opening the firing panel
      // again and again until a row stopped saying out of range.
      let reach = null;
      for (const w of u.cls.weapons || []) {
        const d = weapon(w.id);
        if (!d || d.category !== 'ASM' || u.ammo(w.id) <= 0) continue;
        if (!reach || d.range > reach.range) reach = d;
      }
      if (reach) {
        const short = reach.name.replace(/\s*\(.*\)\s*$/, '').toUpperCase();
        this._seaRing(ctx, u.x, u.z, reach.range * 0.95, 'rgba(255,190,90,0.55)', [12, 5], `OWN REACH · ${short}`, mpp);
      }
    }
  }

  /**
   * What the selected contact can do: how far its weapons reach.
   *
   * A contact used to show a short course line and nothing about what it could do to you. If
   * the class has been seen (a positive identification), the rings are that class's own
   * longest anti-ship weapon and longest air-defence weapon. If not, one dashed ring at the
   * longest reach of anything of that kind in this navy: until you know what it is, plan for
   * the worst it could be.
   */
  _drawContactReach(ctx, mpp) {
    const t = this.selectedTrack;
    if (!t || t.own || t.faded) return;
    if (t.identity === IDENT.FRIEND || t.identity === IDENT.NEUTRAL) return;
    if (t.domain === DOMAIN.MISSILE || t.domain === DOMAIN.TORPEDO) return;
    const nm = (r) => `${Math.round(r / NM)} NM`;
    const short = (d) => d.name.replace(/\s*\(.*\)\s*$/, '').toUpperCase();
    const cls = t.visualId && t.truthRef ? t.truthRef.cls : null;
    if (cls) {
      let asm = null, sam = null;
      for (const w of cls.weapons || []) {
        const d = weapon(w.id);
        if (!d) continue;
        if ((d.category === 'ASM' || d.category === 'TORPEDO') && (!asm || d.range > asm.range)) asm = d;
        if (d.category === 'SAM' && (!sam || d.range > sam.range)) sam = d;
      }
      if (asm) this._seaRing(ctx, t.x, t.z, asm.range, 'rgba(255,110,90,0.75)', null, `${t.id} CAN STRIKE TO HERE · ${short(asm)} · ${nm(asm.range)}`, mpp);
      if (sam) this._seaRing(ctx, t.x, t.z, sam.range, 'rgba(255,170,90,0.6)', [3, 4], `${t.id} AIR DEFENCE · ${short(sam)} · ${nm(sam.range)}`, mpp);
      return;
    }
    // A hull the radar image says is a merchant gets no warship ring unless you have called it hostile.
    if (/^MERCHANT/.test(t.classification || '') && t.identity !== IDENT.HOSTILE) return;
    const group = t.domain === DOMAIN.SUBSURFACE ? 'subs' : t.domain === DOMAIN.AIR ? 'bombers' : 'surface';
    const nation = this.world.scenario.nation;
    const d = worstReach(nation, group, 'ASM') || worstReach(nation, group, 'TORPEDO');
    if (d) this._seaRing(ctx, t.x, t.z, d.range, 'rgba(255,110,90,0.5)', [10, 8], `${t.id} CLASS NOT KNOWN · WORST CASE FOR THIS NAVY · ${nm(d.range)}`, mpp);
  }

  _ring(ctx, c, r, color, dash, label) {
    if (r > 22000) return;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.2;
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.arc(c.x, c.y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    if (label && r > 46) {
      ctx.font = '600 9px ui-monospace, Menlo, monospace';
      ctx.textAlign = 'center';
      const w = ctx.measureText(label).width;
      ctx.fillStyle = 'rgba(6,12,18,0.62)';
      ctx.fillRect(c.x - w / 2 - 4, c.y - r - 13, w + 8, 12);
      ctx.fillStyle = color;
      ctx.fillText(label, c.x, c.y - r - 4);
      ctx.textAlign = 'left';
    }
    ctx.restore();
  }

  /**
   * The kill web. Lines from every unit currently contributing sensor data to a
   * track, plus a heavier line from any shooter with a weapon in flight against
   * it. This is normally an abstraction in a briefing slide; here it is drawn
   * live, and when a contributor drops off you watch the line go out.
   */
  _drawKillWeb(ctx) {
    const table = this.world.picture(SIDE.BLUE);
    if (!table) return;
    const now = this.world.time;
    ctx.save();
    for (const t of table.list) {
      if (t.own || t.faded) continue;
      if (t.identity === IDENT.FRIEND) continue;
      if (!t.contributors.size) continue;
      const focus = this.selectedTrack && this.selectedTrack.id === t.id;
      if (!focus && t.identity !== IDENT.HOSTILE && t.tq < 2) continue;
      const tp = this.project(t.x, t.z, t.domain === DOMAIN.AIR ? t.alt : 0);
      if (!tp) continue;
      for (const [uid, c] of t.contributors) {
        const u = c.unit;
        if (!u || !u.alive || u.side !== SIDE.BLUE) continue;
        const up = this.project(u.x, u.z, u.isAir ? u.alt : 0);
        if (!up) continue;
        const age = now - c.t;
        const a = clamp(1 - age / 90, 0, 1);
        ctx.strokeStyle = c.link
          ? `rgba(120,235,255,${0.10 + a * (focus ? 0.6 : 0.28)})`
          : `rgba(255,205,110,${0.08 + a * (focus ? 0.5 : 0.2)})`;
        ctx.lineWidth = focus ? 1.6 : 1;
        ctx.setLineDash(c.link ? [] : [3, 4]);
        ctx.beginPath(); ctx.moveTo(up.x, up.y); ctx.lineTo(tp.x, tp.y); ctx.stroke();
        ctx.setLineDash([]);
      }
    }
    // Weapons in flight: the other half of the web.
    for (const o of this.world.weapons) {
      if (!o.alive || o.side !== SIDE.BLUE || o.category !== 'ASM') continue;
      const a = this.project(o.x, o.z, o.alt);
      const b = this.project(o.aim.x, o.aim.z, 0);
      if (!a || !b) continue;
      ctx.strokeStyle = 'rgba(255,150,70,0.30)';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 5]);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  /** Lines of bearing from passive cuts — the raw material of a passive fix. */
  _drawBearingCuts(ctx) {
    const table = this.world.picture(SIDE.BLUE);
    if (!table) return;
    const now = this.world.time;
    ctx.save();
    for (const t of table.list) {
      if (t.own || t.faded || !t.bearingCuts.length) continue;
      if (t.tq >= 4 && this.selectedTrack?.id !== t.id) continue;
      for (const b of t.bearingCuts) {
        const age = now - b.t;
        const a = clamp(1 - age / 45, 0, 1);
        if (a <= 0.02) continue;
        const p0 = this.project(b.x, b.z);
        const p1 = this.project(b.x + Math.sin(b.b) * b.range, b.z + Math.cos(b.b) * b.range);
        if (!p0 || !p1) continue;
        ctx.strokeStyle = b.kind === 'SONAR'
          ? `rgba(120,255,220,${a * 0.35})` : `rgba(255,220,120,${a * 0.4})`;
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
      }
    }
    ctx.restore();
  }

  // ── track symbology ───────────────────────────────────────────────────────
  /**
   * Where to DRAW a track, as opposed to where the filter believes it is.
   *
   * A bearing-only contact's estimate legitimately swings kilometres every time
   * a new cut arrives from a different receiver — measured at 3.6 km average and
   * 10.5 km peak per ten seconds, for ships actually making 70 m in that time.
   * That is the triangulation working, and the error ellipse already says so.
   * But a symbol that teleports across the plot reads as a rendering glitch
   * rather than as uncertainty, which is how it was reported.
   *
   * So the symbol is eased toward the estimate in REAL time — a display concern,
   * kept out of the sim, and in real time because a constant in sim-seconds
   * would vanish at 64x compression, which is exactly when the plot is busiest.
   * Weapons, targeting and every gate still read t.x/t.z; only the drawing lags.
   * A genuine re-seed jumps too far to ease across, so those snap.
   */
  _view(t, dt) {
    let v = this._viewPos.get(t.id);
    if (!v) { v = { x: t.x, z: t.z }; this._viewPos.set(t.id, v); }
    const d = Math.hypot(t.x - v.x, t.z - v.z);
    if (d > 45000) { v.x = t.x; v.z = t.z; return v; }   // re-seed: snap, don't slide
    // ~0.4 s to close most of the gap; fast enough to never feel laggy.
    const k = 1 - Math.exp(-dt / 0.4);
    v.x += (t.x - v.x) * k;
    v.z += (t.z - v.z) * k;
    return v;
  }

  _drawTracks(ctx, chart, mpp) {
    const table = this.world.picture(SIDE.BLUE);
    if (!table) return;
    const now = this.world.time;
    const list = table.list;

    // Error ellipses first, underneath everything.
    if (this.showEllipses) {
      for (const t of list) {
        if (t.own || t.faded || !t.ellipse) continue;
        if (t.tq >= 5) continue;
        const ev = this._view(t, this._lastDt);
        const p = this.project(ev.x, ev.z, 0);
        if (!p) continue;
        const rMaj = (t.ellipse.major * 2) / mpp;
        const rMin = (t.ellipse.minor * 2) / mpp;
        if (rMaj < 3 || rMaj > 6000) continue;
        const col = identColor(t);
        ctx.save();
        // Traced on the sea point by point, so it lies along its own bearing line however the
        // plot is turned.
        if (!this._seaEllipse(ctx, ev.x, ev.z, t.ellipse.major * 2, t.ellipse.minor * 2, t.ellipse.angle)) { ctx.restore(); continue; }
        ctx.strokeStyle = col.replace(')', ',0.34)').replace('rgb', 'rgba').startsWith('#')
          ? this._alpha(col, 0.32) : col;
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = this._alpha(col, 0.05);
        ctx.fill();
        ctx.restore();
      }
    }

    for (const t of list) {
      if (t.faded && now - t.lastUpdate > 900) continue;
      // A track no sensor has measured yet is a placeholder at the contact's real position, made
      // the moment a sensor has the faintest chance of it. Drawing one put a faded symbol exactly
      // on a submarine nobody had heard.
      if (!t.own && !t.measured) continue;
      const isAir = t.domain === DOMAIN.AIR;
      const alt = isAir ? Math.max(0, t.alt) : 0;
      // Own units report their own position and never jitter; only estimates
      // are smoothed, so our own force stays exactly where it is.
      const vp = t.own ? t : this._view(t, this._lastDt);
      const p = this.project(vp.x, vp.z, alt);
      if (!p) continue;
      if (p.x < -80 || p.x > this.w + 80 || p.y < -80 || p.y > this.h + 80) continue;
      if (t.domain === DOMAIN.MISSILE || t.domain === DOMAIN.TORPEDO) continue;  // drawn with ordnance

      const unit = t.own ? t.truthRef : null;
      // Fade symbols out when we are down at sea level looking at real hulls.
      const near = clamp((this.cam.dist - 900) / 2600, 0, 1);
      const alpha = t.faded ? 0.4 : (0.35 + 0.65 * near);
      if (alpha < 0.06) continue;

      const size = clamp(9 + chart * 3, 8, 13);
      const col = identColor(t);
      ctx.save();
      ctx.globalAlpha = alpha;

      // Air symbols float above the surface with a drop line, exactly as on a
      // real plot, so an aircraft never gets confused with the ship beneath it.
      if (isAir && alt > 100) {
        const base = this.project(vp.x, vp.z, 0);
        if (base) {
          ctx.strokeStyle = this._alpha(col, 0.35);
          ctx.lineWidth = 1;
          ctx.setLineDash([2, 3]);
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(base.x, base.y); ctx.stroke();
          ctx.setLineDash([]);
        }
      }

      this._frame(ctx, p.x, p.y, size, t, col);

      // Velocity leader — length proportional to a 6-minute run, the classic
      // "where will he be" stick.
      const spd = t.own && unit ? unit.speed : t.speedEst;
      const crs = t.own && unit ? unit.heading : t.courseEst;
      if (spd > 1.2) {
        // Project the END of the leader through the same camera as everything
        // else. Drawing it in screen space from the world heading only happens
        // to be right when the plot is north-up and level; the moment the player
        // orbits, every course vector on the display points somewhere the
        // contact is not going — which is worse than having no vector at all.
        const RUN = 360;                       // six minutes at present speed
        const q = this.project(vp.x + Math.sin(crs) * spd * RUN,
                               vp.z + Math.cos(crs) * spd * RUN, alt);
        if (q) {
          const dx = q.x - p.x, dy = q.y - p.y;
          const len = Math.hypot(dx, dy);
          if (len > 1) {
            // Clamp the drawn length so a fast contact at a close zoom does not
            // throw a leader across the whole screen, but keep the direction.
            const k = Math.min(1, clamp(len, 8, 120) / len);
            ctx.strokeStyle = col;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x + dx * k, p.y + dy * k);
            ctx.stroke();
            // Speed ticks: one per ten knots, the way a manoeuvring board does it.
            const ticks = Math.min(4, Math.floor((spd / KNOT) / 10));
            for (let i = 1; i <= ticks; i++) {
              const f = (i / (ticks + 1));
              const tx = p.x + dx * k * f, ty = p.y + dy * k * f;
              const nx = -dy / len * 2.6, ny = dx / len * 2.6;
              ctx.beginPath();
              ctx.moveTo(tx - nx, ty - ny); ctx.lineTo(tx + nx, ty + ny);
              ctx.stroke();
            }
          }
        }
      }

      if (this.showLabels && (near > 0.2 || chart > 0.2)) this._label(ctx, p, t, unit, col, size, mpp);

      if (this.selectedTrack?.id === t.id || (unit && this.selection.includes(unit))) {
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([3, 3]);
        ctx.lineDashOffset = -this.time * 14;
        ctx.beginPath(); ctx.arc(p.x, p.y, size + 7, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();

      this.pickables.push({ x: p.x, y: p.y, r: size + 8, track: t, unit });
    }
  }

  /** APP-6 style affiliation frame plus a domain glyph. */
  _frame(ctx, x, y, s, t, col) {
    ctx.strokeStyle = col;
    ctx.lineWidth = t.own ? 2 : 1.7;
    ctx.fillStyle = this._alpha(col, t.own ? 0.18 : 0.12);
    ctx.beginPath();
    const sub = t.domain === DOMAIN.SUBSURFACE;
    const air = t.domain === DOMAIN.AIR;
    const half = s * 0.5;
    switch (t.identity) {
      case IDENT.FRIEND:
        if (air) { ctx.arc(x, y + half * 0.4, s * 0.72, Math.PI, 0); ctx.closePath(); }
        else if (sub) { ctx.arc(x, y - half * 0.4, s * 0.72, 0, Math.PI); ctx.closePath(); }
        else ctx.arc(x, y, s * 0.7, 0, Math.PI * 2);
        break;
      case IDENT.HOSTILE: {
        const d = s * 0.92;
        if (air) { ctx.moveTo(x - d * 0.8, y + d * 0.35); ctx.lineTo(x, y - d * 0.75); ctx.lineTo(x + d * 0.8, y + d * 0.35); ctx.closePath(); }
        else if (sub) { ctx.moveTo(x - d * 0.8, y - d * 0.35); ctx.lineTo(x, y + d * 0.75); ctx.lineTo(x + d * 0.8, y - d * 0.35); ctx.closePath(); }
        else { ctx.moveTo(x, y - d); ctx.lineTo(x + d, y); ctx.lineTo(x, y + d); ctx.lineTo(x - d, y); ctx.closePath(); }
        break;
      }
      case IDENT.NEUTRAL: {
        const d = s * 0.68;
        ctx.rect(x - d, y - d, d * 2, d * 2);
        break;
      }
      default: {
        // Quatrefoil for unknown / pending — deliberately fussy so it reads as
        // "we have not solved this yet".
        const r = s * 0.44;
        for (let i = 0; i < 4; i++) {
          const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
          ctx.moveTo(x + Math.cos(a) * r + r, y + Math.sin(a) * r);
          ctx.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, r, 0, Math.PI * 2);
        }
        break;
      }
    }
    ctx.fill();
    ctx.stroke();

    // Domain glyph
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    if (sub) {
      ctx.moveTo(x - 3, y + 1); ctx.lineTo(x, y + 4.5); ctx.lineTo(x + 3, y + 1);
    } else if (air) {
      ctx.moveTo(x - 3, y + 2); ctx.lineTo(x, y - 2); ctx.lineTo(x + 3, y + 2);
    } else {
      ctx.moveTo(x - 3.5, y); ctx.lineTo(x + 3.5, y);
    }
    ctx.stroke();

    // Track-quality pips: how good is this belief, at a glance.
    if (!t.own && t.tq > 0) {
      const band = tqBand(t.tq);
      ctx.fillStyle = band.color;
      for (let i = 0; i < t.tq; i++) {
        ctx.fillRect(x - s - 4, y - s + i * 3.1, 2.2, 2.2);
      }
    }
    if (!t.own && t.engagedBy.size) {
      ctx.strokeStyle = COLORS.missile;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(x, y, s + 3.5, -0.6, 0.6);
      ctx.arc(x, y, s + 3.5, Math.PI - 0.6, Math.PI + 0.6);
      ctx.stroke();
    }
  }

  _label(ctx, p, t, unit, col, size, mpp) {
    const now = this.world.time;
    const lines = [];
    if (t.own && unit) {
      lines.push(unit.name);
      const em = EMCON_INFO[unit.emcon];
      const dipping = unit.dip && unit.dippingUntil > this.world.time - 2;
      const post = dipping ? '  DIPPING' : unit.dip ? '  →DATUM' : '';
      lines.push(`${Math.round(unit.speedKts)}kt  ${em.short}${post}${unit.damage.fire > 0.1 ? '  ⚠DMG' : ''}`);
    } else {
      const band = tqBand(t.tq);
      lines.push(`${t.id}  ${t.label || t.classification}`);
      const age = Math.round(now - t.lastUpdate);
      lines.push(`TQ${t.tq} ${band.label}${age > 12 ? `  +${age > 90 ? `${Math.round(age / 60)}m` : `${age}s`}` : ''}`);
      if (t.tq <= 3 && t.sigma < 1e6) lines.push(`±${(t.sigma / NM).toFixed(1)} nm`);
    }
    ctx.font = '500 10.5px ui-monospace, Menlo, Consolas, monospace';
    ctx.textAlign = 'left';
    const x = p.x + size + 8;
    const wmax = Math.max(...lines.map(l => ctx.measureText(l).width));
    const bw = wmax + 6, bh = lines.length * 12 + 4;

    /*
     * A screen full of overlapping name boxes is not a plot.
     *
     * Labels were drawn wherever the symbol happened to be, so a task group in
     * formation — which is the normal case, since that is what a screen IS —
     * stacked four of them on the same pixels: USS GRANITE BAY over USNS CAPE
     * HATTERAS over USS MERIDIAN, none of them readable.
     *
     * Nudge each one vertically until it finds clear space, alternating up and
     * down so the cluster opens symmetrically rather than sliding off one way.
     * A label that has moved gets a leader back to its own symbol, or you have
     * solved the collision and created an ambiguity instead.
     */
    let dy = 0;
    for (const off of LABEL_OFFSETS) {
      if (!this._labelHits(x - 3, p.y - 14 + off, bw, bh)) { dy = off; break; }
      dy = off;
    }
    const y0 = p.y - 4 + dy;
    this._labelBoxes.push({ x: x - 3, y: y0 - 10, w: bw, h: bh });

    if (Math.abs(dy) > 6) {
      ctx.strokeStyle = 'rgba(150,180,205,0.42)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(p.x + size + 2, p.y - 4);
      ctx.lineTo(x - 3, y0 - 4);
      ctx.stroke();
    }

    let y = y0;
    ctx.fillStyle = 'rgba(6,12,18,0.62)';
    ctx.fillRect(x - 3, y - 10, bw, bh);
    for (let i = 0; i < lines.length; i++) {
      ctx.fillStyle = i === 0 ? col : 'rgba(210,226,238,0.82)';
      ctx.fillText(lines[i], x, y);
      y += 12;
    }
  }

  _labelHits(x, y, w, h) {
    for (const b of this._labelBoxes) {
      if (x < b.x + b.w && x + w > b.x && y < b.y + b.h && y + h > b.y) return true;
    }
    return false;
  }

  // ── ordnance ──────────────────────────────────────────────────────────────
  _drawOrdnance(ctx, mpp) {
    const now = this.world.time;
    const table = this.world.picture(SIDE.BLUE);
    // When each inbound round the picture holds will arrive. Labelled on the three soonest, so
    // a raid of thirty reads as "first one in 1:10" and not as thirty stacked numbers.
    const etas = this.world.heldInboundEta ? this.world.heldInboundEta(SIDE.BLUE) : new Map();
    const soonest = new Set([...etas.entries()].sort((a, b) => a[1].eta - b[1].eta).slice(0, 3).map(e => e[0]));
    ctx.save();
    for (const o of this.world.weapons) {
      if (!o.alive) continue;
      // Hostile rounds are only drawn if the fleet actually HOLDS them. This is
      // the difference between a game and a diagram: you defend what you detect.
      let known = o.side === SIDE.BLUE;
      if (!known && table) {
        const t = table.find(o.id);
        known = !!(t && !t.faded && (now - t.lastUpdate) < 25);
      }
      if (!known) continue;
      const p = this.project(o.x, o.z, Math.max(0, o.alt));
      if (!p) continue;
      const hostile = o.side !== SIDE.BLUE;
      const col = o.category === 'TORPEDO' ? COLORS.torpedo : (hostile ? COLORS.hostile : COLORS.missile);
      const s = o.category === 'SAM' ? 3.4 : 4.6;
      // Which way it is going ON THE SCREEN, whatever way the plot is turned.
      const dir = this._screenDir(o.x, o.z, o.heading, Math.max(0, o.alt));
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(Math.atan2(-dir.dx, dir.dy));
      ctx.beginPath();
      ctx.moveTo(0, s * 1.5); ctx.lineTo(-s * 0.75, -s); ctx.lineTo(s * 0.75, -s); ctx.closePath();
      ctx.fillStyle = col; ctx.fill();
      ctx.restore();

      // A round in flight is a thing the player wants to LOOK at, so it has to be
      // clickable like everything else on the plot. The hit radius is deliberately
      // generous — a missile symbol is a few pixels of arrowhead crossing the
      // screen at five hundred knots, and asking for pixel accuracy on that is
      // asking for a target nobody can hit.
      this.pickables.push({ x: p.x, y: p.y, r: Math.max(15, s + 10), ord: o, track: null, unit: null });

      if (o.category === 'ASM' || o.category === 'TORPEDO') {
        const lead = clamp((o.speed * 120) / mpp, 6, 90);
        ctx.strokeStyle = this._alpha(col, 0.7);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + dir.dx * lead, p.y + dir.dy * lead);
        ctx.stroke();
        if (hostile) {
          const pulse = 0.5 + 0.5 * Math.sin(this.time * 8);
          ctx.strokeStyle = `rgba(255,80,70,${0.35 + pulse * 0.5})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.arc(p.x, p.y, 10 + pulse * 4, 0, Math.PI * 2); ctx.stroke();
          const e = soonest.has(o.id) ? etas.get(o.id) : null;
          if (e) {
            const s2 = Math.max(0, Math.round(e.eta));
            const txt = `${e.rough ? '~' : ''}${Math.floor(s2 / 60)}:${String(s2 % 60).padStart(2, '0')} TO ${e.target.name.replace(/^US[NS]S? /, '')}`;
            ctx.font = '600 10px ui-monospace, Menlo, monospace';
            const tw = ctx.measureText(txt).width;
            ctx.fillStyle = 'rgba(6,12,18,0.7)';
            ctx.fillRect(p.x + 14, p.y - 18, tw + 8, 13);
            ctx.fillStyle = '#ff8a7a';
            ctx.fillText(txt, p.x + 18, p.y - 8);
          }
        }
        if (o.seekerActive && o.side === SIDE.BLUE) {
          // Draw the seeker basket: the fan the missile can actually see. When it
          // is smaller than the target's error ellipse, you are about to find out
          // why custody matters.
          const r = (o.def.seekerRange || 25000) / mpp;
          const hw = Math.atan2(o.def.seekerWidth || 10000, o.def.seekerRange || 25000);
          if (r > 6 && r < 4000) {
            ctx.strokeStyle = 'rgba(255,190,90,0.5)';
            ctx.fillStyle = 'rgba(255,190,90,0.06)';
            // The fan on the sea ahead of the round, point by point. It used to be drawn
            // mirrored north to south, so it was right only for a round flying east or west.
            const R = o.def.seekerRange || 25000;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            for (let k = 0; k <= 12; k++) {
              const h = o.heading - hw + (2 * hw * k) / 12;
              const q = this.project(o.x + Math.sin(h) * R, o.z + Math.cos(h) * R, 0);
              if (q) ctx.lineTo(q.x, q.y);
            }
            ctx.closePath();
            ctx.fill(); ctx.stroke();
          }
        }
      }
    }
    ctx.restore();
  }

  _drawEngagePreview(ctx, mpp) {
    const e = this.engagePreview;
    if (!e) return;
    const t = e.track;
    const p = this.project(t.x, t.z, 0);
    if (!p) return;
    ctx.save();
    // The predicted intercept point: where the salvo is actually aimed, which is
    // not where the target is now.
    const aim = t.predictAt(e.tof);
    const ap = this.project(aim.x, aim.z, 0);
    if (ap) {
      ctx.strokeStyle = 'rgba(255,170,60,0.85)';
      ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(ap.x, ap.y); ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(ap.x, ap.y, 6, 0, Math.PI * 2); ctx.stroke();
      // Growth of the error ellipse over the missile's time of flight — the
      // reason a 40-minute-old track cannot be shot at.
      const grow = Math.sqrt(t.P[0] + (t.domain === DOMAIN.SURFACE ? 0.7 : 26) * Math.pow(e.tof, 3) / 3);
      const r = (grow * 2) / mpp;
      if (r > 3 && r < 4000) {
        ctx.strokeStyle = 'rgba(255,120,60,0.55)';
        ctx.setLineDash([3, 4]);
        this._seaCircle(ctx, aim.x, aim.z, grow * 2, 36); ctx.stroke();
        ctx.setLineDash([]);
      }
      const basket = (e.def.seekerWidth || 12000) / mpp;
      if (basket > 3 && basket < 4000) {
        ctx.strokeStyle = 'rgba(120,255,180,0.5)';
        this._seaCircle(ctx, aim.x, aim.z, e.def.seekerWidth || 12000, 36); ctx.stroke();
      }
      ctx.fillStyle = '#ffcf7a';
      ctx.font = '600 11px ui-monospace, Menlo, monospace';
      ctx.fillText(`PREDICTED INTERCEPT  T+${Math.round(e.tof / 60)}:${String(Math.round(e.tof % 60)).padStart(2, '0')}`, ap.x + 10, ap.y + 16);
    }
    for (const s of e.shooters) {
      const sp = this.project(s.x, s.z, 0);
      if (!sp) continue;
      ctx.strokeStyle = 'rgba(255,140,60,0.5)';
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(sp.x, sp.y); ctx.lineTo(p.x, p.y); ctx.stroke();
    }
    ctx.restore();
  }

  _drawDragBox(ctx) {
    const b = this.dragBox;
    if (!b) return;
    ctx.save();
    ctx.strokeStyle = 'rgba(140,235,255,0.9)';
    ctx.fillStyle = 'rgba(140,235,255,0.08)';
    ctx.lineWidth = 1;
    const x = Math.min(b.x0, b.x1), y = Math.min(b.y0, b.y1);
    const w = Math.abs(b.x1 - b.x0), h = Math.abs(b.y1 - b.y0);
    ctx.fillRect(x, y, w, h);
    ctx.strokeRect(x, y, w, h);
    ctx.restore();
  }

  _drawScaleBar(ctx, mpp) {
    const targetPx = 160;
    const raw = targetPx * mpp / NM;
    const nice = [1, 2, 5, 10, 20, 50, 100, 200, 500];
    let n = nice[nice.length - 1];
    for (const v of nice) if (v >= raw * 0.55) { n = v; break; }
    const px = (n * NM) / mpp;
    // Clear of the floating left column and the order bar.
    const x = 310, y = this.h - 118;
    ctx.save();
    ctx.strokeStyle = 'rgba(200,225,240,0.75)';
    ctx.fillStyle = 'rgba(200,225,240,0.9)';
    ctx.lineWidth = 1.4;
    // A DIVIDED bar: five alternating segments, which is how a chart scale is
    // drawn and what lets you read an intermediate distance off it.
    ctx.beginPath();
    ctx.moveTo(x, y - 6); ctx.lineTo(x, y); ctx.lineTo(x + px, y); ctx.lineTo(x + px, y - 6);
    ctx.stroke();
    for (let i = 0; i < 5; i++) {
      if (i % 2) continue;
      ctx.fillRect(x + (px * i) / 5, y - 4, px / 5, 4);
    }
    ctx.beginPath();
    for (let i = 1; i < 5; i++) {
      ctx.moveTo(x + (px * i) / 5, y); ctx.lineTo(x + (px * i) / 5, y - 4);
    }
    ctx.stroke();
    ctx.font = '600 10px ui-monospace, Menlo, monospace';
    ctx.textAlign = 'left';
    ctx.fillText('0', x - 3, y - 9);
    ctx.fillText(`${n} NM`, x + px - 10, y - 9);
    ctx.restore();
  }

  _alpha(hex, a) {
    if (hex.startsWith('rgba')) return hex;
    const h = hex.replace('#', '');
    const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
    return `rgba(${r},${g},${b},${a})`;
  }

  /** Hit test in screen space. */
  pick(sx, sy) {
    let best = null, bestD = 1e9;
    for (const p of this.pickables) {
      const d = Math.hypot(p.x - sx, p.y - sy);
      if (d < p.r && d < bestD) { bestD = d; best = p; }
    }
    return best;
  }

  pickInBox(x0, y0, x1, y1) {
    const xa = Math.min(x0, x1), xb = Math.max(x0, x1);
    const ya = Math.min(y0, y1), yb = Math.max(y0, y1);
    return this.pickables.filter(p => p.x >= xa && p.x <= xb && p.y >= ya && p.y <= yb);
  }
}
