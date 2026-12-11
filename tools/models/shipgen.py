"""
Parametric warship generator for headless Blender.

    blender -b -P tools/models/shipgen.py -- <spec.json> <out.glb> [preview.png]

A class is described in a JSON spec (tools/models/specs/): a hull given by its
real dimensions and a handful of shape numbers, a list of superstructure blocks,
and a list of fittings (masts, radars, funnels, launchers, guns) placed by how
far along the ship they are. The proportions and the layout come from published
drawings and photographs, recorded as prose in data/navaldb/<cc>/visual.json;
this script turns them into geometry.

Frame. Everything is placed with (t, y, z): t is the fraction of the length from
the stern (0) to the bow (1), y is metres to starboard of the centreline, z is
metres above the waterline. The exported glTF has bow = +Z, up = +Y, waterline
at y = 0 — the game's own frame — so the class declares
modelAxes {len:'z', up:'y', beam:'x', upSign:1, lenSign:1} and nothing has to
be guessed.

Materials are named for what they are (Hull, Super, Deck_NonSkid, BootTop,
Keel_Antifoul, Glass, Radome, ArrayFace, VLS_Hatch, DarkMetal, FunnelBlack,
Mark_White, DeckRed, SubHull). The game's renderer classifies surfaces by those
names and generates plating, weathering and wetting itself, so the models carry
no textures.
"""
import bpy, bmesh, sys, json, math, os
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
SPEC_PATH = argv[0]
OUT_PATH = argv[1]
PREVIEW = argv[2] if len(argv) > 2 else None
spec = json.load(open(SPEC_PATH))

MATS = {
    'Hull': (0.36, 0.39, 0.41), 'Super': (0.38, 0.41, 0.43),
    'Deck_NonSkid': (0.16, 0.18, 0.20), 'DeckRed': (0.33, 0.15, 0.11), 'DeckGreen': (0.17, 0.26, 0.20),
    'BootTop': (0.02, 0.02, 0.025), 'Keel_Antifoul': (0.34, 0.11, 0.08),
    'Glass': (0.01, 0.015, 0.02), 'Radome': (0.74, 0.76, 0.78), 'Aircraft': (0.50, 0.53, 0.56), 'ArrayFace': (0.2, 0.21, 0.22),
    'VLS_Hatch': (0.13, 0.15, 0.17), 'DarkMetal': (0.2, 0.21, 0.22), 'FunnelBlack': (0.03, 0.03, 0.035),
    'Mark_White': (0.86, 0.86, 0.84), 'Mark_Red': (0.6, 0.08, 0.06), 'Mark_Yellow': (0.8, 0.62, 0.1),
    'SubHull': (0.035, 0.04, 0.045), 'SubRubber': (0.025, 0.028, 0.03),
}
for k, v in (spec.get('colors') or {}).items():
    MATS[k] = tuple(v)

clamp = lambda x, a, b: max(a, min(b, x))
lerp = lambda a, b, u: a + (b - a) * u
def smooth(a, b, x):
    if a == b: return 0.0 if x < a else 1.0
    u = clamp((x - a) / (b - a), 0.0, 1.0)
    return u * u * (3 - 2 * u)
def pw(table, x):
    """Piecewise-linear lookup in [[x, y], ...]."""
    if x <= table[0][0]: return table[0][1]
    for (x0, y0), (x1, y1) in zip(table, table[1:]):
        if x <= x1:
            return y0 if x1 == x0 else lerp(y0, y1, (x - x0) / (x1 - x0))
    return table[-1][1]


class Ship:
    def __init__(self, spec):
        self.spec = spec
        self.bm = bmesh.new()
        self.mat_index = {}
        self.mat_names = []
        H = spec.get('hull') or {'L': spec['sub']['L'], 'B': spec['sub'].get('W', spec['sub']['D'])}
        self.L, self.B, self.T = H['L'], H['B'], H.get('T', 6.0)
        self.H = H
        self.block_tops = {}

    # ── materials ──────────────────────────────────────────────────────────
    def mi(self, name):
        if name not in self.mat_index:
            self.mat_index[name] = len(self.mat_names)
            self.mat_names.append(name)
        return self.mat_index[name]

    # ── frame ──────────────────────────────────────────────────────────────
    def P(self, s, y, z):
        """Metres from the stern, metres to starboard, metres above the waterline -> Blender."""
        return Vector((-y, self.L * 0.5 - s, z))

    def deck_z(self, t):
        return pw(self.H['deck'], t)

    def frame(self, t, y=0.0, z=None, yaw=0.0, pitch=0.0, roll=0.0):
        """A local frame at a station: returns f(fwd, stbd, up) -> world point."""
        s0 = t * self.L
        z0 = self.deck_z(t) if z is None else z
        cy, sy = math.cos(math.radians(yaw)), math.sin(math.radians(yaw))
        cp, sp = math.cos(math.radians(pitch)), math.sin(math.radians(pitch))
        cr, sr = math.cos(math.radians(roll)), math.sin(math.radians(roll))
        def f(a, b, c):
            # roll about the forward axis, pitch (nose up), then yaw (to starboard)
            b, c = b * cr - c * sr, b * sr + c * cr
            a, c = a * cp - c * sp, a * sp + c * cp
            a, b = a * cy - b * sy, a * sy + b * cy
            return self.P(s0 + a, y + b, z0 + c)
        return f

    # ── primitives ─────────────────────────────────────────────────────────
    def face(self, verts, mat, smooth_=False):
        try:
            f = self.bm.faces.new(verts)
        except ValueError:
            return None
        f.material_index = self.mi(mat)
        f.smooth = smooth_
        return f

    def frustum(self, fr, a0, a1, b0, b1, c0, c1, mat, top=None, cap_mat=None):
        """A box from (a0..a1, b0..b1) at height c0 to a (possibly smaller, shifted) top rectangle at c1.
        top = (a0, a1, b0, b1) of the top face; defaults to the same as the base."""
        ta0, ta1, tb0, tb1 = top if top else (a0, a1, b0, b1)
        lo = [fr(a0, b0, c0), fr(a1, b0, c0), fr(a1, b1, c0), fr(a0, b1, c0)]
        hi = [fr(ta0, tb0, c1), fr(ta1, tb0, c1), fr(ta1, tb1, c1), fr(ta0, tb1, c1)]
        vl = [self.bm.verts.new(p) for p in lo]
        vh = [self.bm.verts.new(p) for p in hi]
        for i in range(4):
            j = (i + 1) % 4
            self.face((vl[i], vl[j], vh[j], vh[i]), mat)
        self.face(vh, cap_mat or mat)
        self.face(list(reversed(vl)), mat)
        return vl, vh

    def box(self, fr, a0, a1, b0, b1, c0, c1, mat, cap_mat=None):
        return self.frustum(fr, a0, a1, b0, b1, c0, c1, mat, cap_mat=cap_mat)

    def cyl(self, fr, p0, p1, r0, r1=None, n=12, mat='DarkMetal', smooth_=True, caps=True, cap_mat=None):
        """A (tapered) cylinder between two local points."""
        r1 = r0 if r1 is None else r1
        A, Bp = fr(*p0), fr(*p1)
        axis = (Bp - A)
        if axis.length < 1e-6: return
        w = axis.normalized()
        ref = Vector((0, 0, 1)) if abs(w.z) < 0.9 else Vector((1, 0, 0))
        u = w.cross(ref).normalized(); v = w.cross(u).normalized()
        ra, rb = [], []
        for i in range(n):
            ang = 2 * math.pi * i / n
            d = u * math.cos(ang) + v * math.sin(ang)
            ra.append(self.bm.verts.new(A + d * r0))
            rb.append(self.bm.verts.new(Bp + d * r1))
        for i in range(n):
            j = (i + 1) % n
            self.face((ra[i], ra[j], rb[j], rb[i]), mat, smooth_)
        if caps:
            self.face(list(reversed(ra)), cap_mat or mat)
            self.face(rb, cap_mat or mat)

    def dome(self, fr, c, r, mat='Radome', n=14, rings=5, hemi=True, squash=1.0):
        """A hemisphere (or sphere) with its base centre (or centre) at local point c."""
        rows = []
        lo = 0.0 if hemi else -math.pi / 2
        for k in range(rings + 1):
            phi = lerp(lo, math.pi / 2, k / rings)
            rr, hh = r * math.cos(phi), r * math.sin(phi) * squash
            if k == rings:
                rows.append([self.bm.verts.new(fr(c[0], c[1], c[2] + hh))])
            elif (not hemi) and k == 0:
                rows.append([self.bm.verts.new(fr(c[0], c[1], c[2] + hh))])
            else:
                rows.append([self.bm.verts.new(fr(c[0] + rr * math.cos(2 * math.pi * i / n), c[1] + rr * math.sin(2 * math.pi * i / n), c[2] + hh)) for i in range(n)])
        for A, Bq in zip(rows, rows[1:]):
            if len(A) == 1 and len(Bq) == 1: continue
            for i in range(n):
                j = (i + 1) % n
                if len(A) == 1: self.face((A[0], Bq[j], Bq[i]), mat, True)
                elif len(Bq) == 1: self.face((A[i], A[j], Bq[0]), mat, True)
                else: self.face((A[i], A[j], Bq[j], Bq[i]), mat, True)
        if hemi:
            self.face(list(reversed(rows[0])), mat)

    def plate(self, fr, c, w, h, thick, mat, tilt=0.0, yaw=0.0):
        """A thin slab centred at local c, w wide (stbd axis), h tall, facing forward; tilt leans it back, yaw turns it."""
        g = self._sub(fr, c, yaw=yaw, pitch=tilt)
        self.box(g, -thick / 2, thick / 2, -w / 2, w / 2, -h / 2, h / 2, mat)

    def _sub(self, fr, c, yaw=0.0, pitch=0.0):
        """A frame nested inside another: local origin c, turned by yaw then pitched back."""
        cy, sy = math.cos(math.radians(yaw)), math.sin(math.radians(yaw))
        cp, sp = math.cos(math.radians(pitch)), math.sin(math.radians(pitch))
        def g(a, b, cc):
            a, cc = a * cp - cc * sp, a * sp + cc * cp
            a, b = a * cy - b * sy, a * sy + b * cy
            return fr(c[0] + a, c[1] + b, c[2] + cc)
        return g

    # ── hull ───────────────────────────────────────────────────────────────
    def beam_frac(self, t):
        b = self.H.get('beam', {})
        tr, a, c = b.get('transom', 0.72), b.get('max_from', 0.32), b.get('max_to', 0.56)
        sp_, bp = b.get('stern_pow', 2.0), b.get('bow_pow', 1.75)
        if t < a: return tr + (1 - tr) * (1 - ((a - t) / a) ** sp_)
        if t <= c: return 1.0
        u = (t - c) / (1 - c)
        return max(0.0, 1 - u ** bp)

    def section(self, t):
        """Half cross-section at t: list of (y, z) from the keel up to the deck edge."""
        H = self.H
        f = self.beam_frac(t)
        bd = self.B * 0.5 * f
        flare = H.get('flare', 0.22)
        b = H.get('beam', {})
        c = b.get('max_to', 0.56)
        u = clamp((t - c) / (1 - c), 0, 1)
        wl_f = 1 - flare * (u ** 0.8) - H.get('stern_tuck', 0.06) * (1 - smooth(0.0, 0.3, t))
        bw = bd * wl_f
        h = self.deck_z(t)
        kra = H.get('keel_rise_aft', 0.45)
        d = self.T * lerp(kra, 1.0, smooth(0.0, 0.2, t))
        d *= 1 - (clamp((t - 0.86) / 0.14, 0, 1) ** 2.2) * H.get('forefoot', 0.85)
        bt = min(H.get('boot', 0.9), h * 0.5)
        kn = H.get('knuckle')          # [z, extra flare fraction]: a chine where the topsides kick out
        def y_at(z):
            if z <= 0: return bw
            k = z / h
            if kn:
                zk = min(kn[0], h * 0.9)
                if z <= zk: return lerp(bw, bw + (bd - bw) * kn[1], z / zk)
                return lerp(bw + (bd - bw) * kn[1], bd, (z - zk) / (h - zk))
            return lerp(bw, bd, k ** H.get('flare_exp', 1.0))
        tumble = H.get('tumblehome', 0.0)
        pts = [(0.0, -d), (bw * 0.55, -d), (bw * 0.9, -d * 0.5), (bw, 0.0), (y_at(bt), bt)]
        zm = min(kn[0], h * 0.9) if kn else h * 0.55
        zm = max(zm, bt + 0.05)
        pts.append((y_at(zm), zm))
        pts.append((bd * (1 - tumble), h))
        return pts

    def build_hull(self):
        H = self.H
        n = H.get('stations', 44)
        ts = []
        for i in range(n + 1):
            x = i / n
            # cluster stations toward the ends, where the shape changes fastest
            ts.append(0.5 - 0.5 * math.cos(math.pi * x) if H.get('cluster', True) else x)
        ts[-1] = 0.9992
        # add stations either side of every break in the deck line, so a step stays a step
        for (t0, z0), (t1, z1) in zip(H['deck'], H['deck'][1:]):
            if abs(t1 - t0) < 0.004 and abs(z1 - z0) > 0.2:
                ts += [t0, t1]
        ts = sorted(set(round(t, 5) for t in ts))
        rake_b, rake_s = H.get('rake_bow', 8.0), H.get('rake_stern', 1.5)
        cut = H.get('forefoot_cut', 3.0)
        hb = self.deck_z(1.0)
        rings = []
        for t in ts:
            sec = self.section(t)
            s = t * self.L
            wb = smooth(0.62, 1.0, t)
            ws = 1 - smooth(0.0, 0.14, t)
            h = self.deck_z(t)
            ring = []
            for (y, z) in sec:
                ds = 0.0
                if z > 0:
                    ds += rake_b * (z / hb) * wb * wb - rake_b * wb * wb
                    ds -= rake_s * (z / max(h, 0.1)) * ws
                else:
                    ds += -rake_b * wb * wb - cut * (-z / self.T) * wb * wb
                    ds += H.get('stern_under', 2.0) * (-z / self.T) * ws
                ring.append((s + ds, y, z))
            rings.append(ring)
        # vertices: starboard then port (mirrored), sharing the keel point
        vr = []
        for ring in rings:
            st = [self.bm.verts.new(self.P(s, y, z)) for (s, y, z) in ring]
            pt = [st[0]] + [self.bm.verts.new(self.P(s, -y, z)) for (s, y, z) in ring[1:]]
            vr.append((st, pt))
        m = len(rings[0])
        def strip_mat(i):
            z_hi = rings[len(rings) // 2][i + 1][2]
            if z_hi <= 0.001: return 'Keel_Antifoul'
            if z_hi <= H.get('boot', 0.9) + 0.001: return 'BootTop'
            return 'Hull'
        for (A, Ap), (Bq, Bp) in zip(vr, vr[1:]):
            for i in range(m - 1):
                mat = strip_mat(i)
                self.face((A[i], A[i + 1], Bq[i + 1], Bq[i]), mat)
                self.face((Ap[i], Bp[i], Bp[i + 1], Ap[i + 1]), mat)
            deck = H.get('deck_mat', 'Deck_NonSkid')
            self.face((A[m - 1], Ap[m - 1], Bp[m - 1], Bq[m - 1]), deck)
        # transom and stem caps
        A, Ap = vr[0]
        self.face(list(A) + list(reversed(Ap[1:])), 'Hull')
        Bq, Bp = vr[-1]
        self.face(list(reversed(Bq)) + list(Bp[1:]), 'Hull')
        # sonar dome under the forefoot
        sd = H.get('sonar_dome')
        if sd:
            # The underwater bow is drawn back by the stem rake and the forefoot cut, so the
            # dome is placed on the keel as actually built: its nose stands just proud of the
            # stem at its own depth, wherever the spec's t would have put it.
            r = sd.get('r', 2.2)
            t0 = min(sd.get('t', 0.9), 0.93)
            keel = self.section(t0)[0][1]
            zc = keel + r * sd.get('proud', 0.25)
            wb = smooth(0.62, 1.0, t0)
            ds = -rake_b * wb * wb - cut * min(1.0, -zc / self.T) * wb * wb
            # where the stem is at the dome's depth
            stem = self.L * 0.9992 - rake_b - cut * min(1.0, -zc / self.T)
            nose = min(t0 * self.L + ds, stem - r * 0.2)
            fr = self.frame(0.0, 0, zc)
            self.dome(fr, (nose, 0, 0), r, 'Keel_Antifoul', n=12, rings=4, hemi=False, squash=0.8)
            self.cyl(fr, (nose - sd.get('len', 8.0), 0, 0), (nose, 0, 0), r * 0.8, r, 12, 'Keel_Antifoul')
        # bulwark / bow anchor: left to fittings

    def deck_edge(self, t):
        """Where the deck edge really is at station t, after the stem and transom rake: (s, y, z)."""
        H = self.H
        t = clamp(t, 0.0, 0.9992)
        h = self.deck_z(t); hb = self.deck_z(1.0)
        wb = smooth(0.62, 1.0, t); ws = 1 - smooth(0.0, 0.14, t)
        ds = H.get('rake_bow', 8.0) * wb * wb * (h / hb - 1) - H.get('rake_stern', 1.5) * ws
        return (t * self.L + ds, self.section(t)[-1][0], h)

    def fit_bulwark(self, f):
        """A solid bulwark standing on the deck edge and following it, both sides, from t[0] to t[1].
        Run it to t = 1 and the two sides meet at the stem. h is its height at the forward end,
        h_aft at the after end (so it can fade out); flare leans the top outboard."""
        t0, t1 = f['t']
        hf = f.get('h', 1.1); ha = f.get('h_aft', hf)
        th = f.get('thick', 0.14); fl = f.get('flare', 0.0)
        mat = f.get('mat', 'Hull')
        n = max(2, int(round((t1 - t0) / 0.012)))
        for sg in ([1, -1] if f.get('sides', 'both') == 'both' else [1 if f.get('sides') == 'starboard' else -1]):
            prev = None
            for i in range(n + 1):
                u = i / n
                s_, y, z = self.deck_edge(lerp(t0, t1, u))
                hh = lerp(ha, hf, u)
                yo = y + hh * fl
                yi = max(0.0, y - th)
                cur = [self.bm.verts.new(self.P(s_, sg * y, z - 0.05)), self.bm.verts.new(self.P(s_, sg * yo, z + hh)),
                       self.bm.verts.new(self.P(s_, sg * max(0.0, yo - th), z + hh)), self.bm.verts.new(self.P(s_, sg * yi, z - 0.05))]
                if prev:
                    for k in range(4):
                        j = (k + 1) % 4
                        q = (prev[k], prev[j], cur[j], cur[k])
                        self.face(q if sg > 0 else tuple(reversed(q)), mat)
                prev = cur

    def half_beam_at(self, t, z=None):
        sec = self.section(t)
        return sec[-1][0]

    # ── superstructure ─────────────────────────────────────────────────────
    def build_blocks(self):
        for i, b in enumerate(self.spec.get('blocks', [])):
            t0, t1 = b['t']
            tm = (t0 + t1) / 2
            if 'on' in b:
                z0 = self.block_tops[b['on']]
            else:
                z0 = b.get('z0', min(self.deck_z(t0), self.deck_z(t1), self.deck_z(tm)))
            z0 += b.get('lift', 0.0)
            h = b['h']
            w = b['w']
            wt = b.get('w_top', w)
            y0 = b.get('y', 0.0)
            ln = (t1 - t0) * self.L
            rf, ra = b.get('rake_f', 0.0), b.get('rake_a', 0.0)
            fr = self.frame(t0, y0, z0)
            mat = b.get('mat', 'Super')
            cap = b.get('top_mat', 'Deck_NonSkid' if b.get('walk', False) else mat)
            ch = b.get('chamfer', 0.0)
            if ch > 0:
                # eight-sided plan: corners cut, for faceted deckhouses and stealth mounts
                def ring(a0, a1, hw, z):
                    c = min(ch, hw * 0.9, (a1 - a0) * 0.45)
                    pts = [(a0 + c, -hw), (a1 - c, -hw), (a1, -hw + c), (a1, hw - c), (a1 - c, hw), (a0 + c, hw), (a0, hw - c), (a0, -hw + c)]
                    return [self.bm.verts.new(fr(a, bb, z)) for (a, bb) in pts]
                lo = ring(0, ln, w / 2, 0); hi = ring(ra, ln - rf, wt / 2, h)
                for k in range(8):
                    j = (k + 1) % 8
                    self.face((lo[k], lo[j], hi[j], hi[k]), mat)
                self.face(hi, cap); self.face(list(reversed(lo)), mat)
            else:
                wf = b.get('w_f', w)                 # width at the forward end, for a house that narrows in plan
                wtf = b.get('w_top_f', wt * wf / w)
                lo = [self.bm.verts.new(fr(0, -w / 2, 0)), self.bm.verts.new(fr(ln, -wf / 2, 0)), self.bm.verts.new(fr(ln, wf / 2, 0)), self.bm.verts.new(fr(0, w / 2, 0))]
                hi = [self.bm.verts.new(fr(ra, -wt / 2, h)), self.bm.verts.new(fr(ln - rf, -wtf / 2, h)), self.bm.verts.new(fr(ln - rf, wtf / 2, h)), self.bm.verts.new(fr(ra, wt / 2, h))]
                for k in range(4):
                    j = (k + 1) % 4
                    self.face((lo[k], lo[j], hi[j], hi[k]), mat)
                self.face(hi, cap); self.face(list(reversed(lo)), mat)
            self.block_tops[b.get('id', i)] = z0 + h
            self.block_tops[i] = z0 + h
            win = b.get('windows')
            if win:
                # a band of bridge glazing, stood a hand's breadth proud of the plating
                zc = h * win.get('at', 0.72)
                wh = win.get('h', 1.1)
                k = zc / h
                wf_ = b.get('w_f', w); wtf_ = b.get('w_top_f', wt * wf_ / w)
                def hw(a):
                    u = clamp(a / max(ln, 0.01), 0, 1)
                    return lerp(lerp(w, wf_, u), lerp(wt, wtf_, u), k) / 2 + 0.04
                a_f = ln - rf * k + 0.04
                a_b = a_f - win.get('len', ln * 0.5)
                lo = [self.bm.verts.new(fr(a, sg * hw(a), zc - wh / 2)) for (a, sg) in ((a_b, -1), (a_f, -1), (a_f, 1), (a_b, 1))]
                hi = [self.bm.verts.new(fr(a, sg * hw(a), zc + wh / 2)) for (a, sg) in ((a_b, -1), (a_f, -1), (a_f, 1), (a_b, 1))]
                for q in range(4):
                    j = (q + 1) % 4
                    self.face((lo[q], lo[j], hi[j], hi[q]), 'Glass')
                self.face(hi, 'Glass'); self.face(list(reversed(lo)), 'Glass')
            for d in b.get('doors', []):
                # a panel lying on the fore or aft face of the block: hangar door, roller shutter
                dw, dh = d.get('w', w * 0.6), d.get('h', h * 0.8)
                dy = d.get('y', 0.0); zc = d.get('z', 0.0) + dh / 2
                if d.get('face', 'aft') == 'aft':
                    a = ra * (zc / h) - 0.05; tilt = -math.degrees(math.atan2(ra, h))
                else:
                    a = ln - rf * (zc / h) + 0.05; tilt = math.degrees(math.atan2(rf, h))
                self.plate(fr, (a, dy, zc), dw, dh, 0.1, d.get('mat', 'DarkMetal'), tilt=tilt)

    def build_flight_deck(self):
        """A carrier's or assault ship's flight deck: a slab whose plan is given station by station.
        outline rows are [t, y_port, y_starboard] (metres either side of the centreline, both positive);
        the underside draws in toward the hull so the overhangs read as sponsons. A ski-jump is a rise
        in the deck height over the last part of the run."""
        fd = self.spec.get('flight_deck')
        if not fd: return
        z0 = fd['z']; th = fd.get('thick', 3.2)
        ski = fd.get('ski_jump')            # [t_start, rise in metres]
        mat = fd.get('mat', 'Deck_NonSkid'); side = fd.get('side_mat', 'Hull')
        rows = fd['outline']
        # resample so a ski-jump curves and long straight runs still light evenly
        ts = sorted(set([r[0] for r in rows] + [i / 40 for i in range(41) if rows[0][0] <= i / 40 <= rows[-1][0]]))
        def at(t):
            for (t0, p0, s0), (t1, p1, s1) in zip(rows, rows[1:]):
                if t0 <= t <= t1:
                    u = 0 if t1 == t0 else (t - t0) / (t1 - t0)
                    return lerp(p0, p1, u), lerp(s0, s1, u)
            return rows[-1][1], rows[-1][2]
        def zt(t):
            if ski and t > ski[0]:
                u = (t - ski[0]) / (1 - ski[0])
                return z0 + ski[1] * u * u
            return z0
        rings = []
        for t in ts:
            yp, ys = at(t)
            hb = self.half_beam_at(min(t, 0.999))
            z = zt(t)
            # underside: pulled in halfway toward the hull's own side
            up_, us_ = min(yp, max(hb, yp * 0.55)), min(ys, max(hb, ys * 0.55))
            s_ = t * self.L
            rings.append([self.bm.verts.new(self.P(s_, -yp, z)), self.bm.verts.new(self.P(s_, ys, z)),
                          self.bm.verts.new(self.P(s_, us_, z - th)), self.bm.verts.new(self.P(s_, -up_, z - th))])
        for A, Bq in zip(rings, rings[1:]):
            self.face((A[0], A[1], Bq[1], Bq[0]), mat)
            self.face((A[1], A[2], Bq[2], Bq[1]), side)
            self.face((A[2], A[3], Bq[3], Bq[2]), side)
            self.face((A[3], A[0], Bq[0], Bq[3]), side)
        self.face(list(reversed(rings[0])), side); self.face(rings[-1], side)
        self.flight_deck_z = zt
        self.block_tops['flight_deck'] = z0

    def base_z(self, f):
        if 'on' in f: return self.block_tops[f['on']] + f.get('lift', 0.0)
        if 'z' in f: return f['z']
        return self.deck_z(f['t']) + f.get('lift', 0.0)

    # ── fittings ───────────────────────────────────────────────────────────
    def build_fittings(self):
        for f in self.spec.get('fittings', []):
            kind = f['type']
            fn = getattr(self, 'fit_' + kind, None)
            if kind == 'bulwark':
                self.fit_bulwark(f); continue
            if kind == 'airwing':
                # Parked aircraft: "spots": [[t, y, yaw, style?], ...] on the deck named by "on".
                for sp in f.get('spots', []):
                    g = dict(f); g['t'] = sp[0]; g['style'] = sp[3] if len(sp) > 3 else f.get('style', 'jet')
                    fr = self.frame(sp[0], sp[1], self.base_z(g), yaw=sp[2] if len(sp) > 2 else 0.0)
                    self.fit_aircraft(fr, g, 1)
                continue
            if not fn:
                print('shipgen: unknown fitting', kind); continue
            ys = [f.get('y', 0.0)]
            if f.get('mirror') and abs(f.get('y', 0.0)) > 1e-6: ys.append(-f.get('y', 0.0))
            for k, y in enumerate(ys):
                yaw = f.get('yaw', 0.0)
                if k == 1: yaw = -yaw
                roll = f.get('roll', 0.0) * (-1 if k == 1 else 1)
                fr = self.frame(f['t'], y, self.base_z(f), yaw=yaw, pitch=f.get('pitch', 0.0), roll=roll)
                fn(fr, f, -1 if k == 1 else 1)

    # masts ----------------------------------------------------------------
    def fit_tower(self, fr, f, side):
        """A plated, tapering mast: the Soviet pyramid, or an enclosed stealth mast."""
        h, w, l = f['h'], f.get('w', 4.0), f.get('l', 4.0)
        k = f.get('taper', 0.45)
        sh = f.get('lean', 0.0)
        self.frustum(fr, -l / 2, l / 2, -w / 2, w / 2, 0, h, f.get('mat', 'Super'),
                     top=(-l * k / 2 + sh, l * k / 2 + sh, -w * k / 2, w * k / 2))
        for p in f.get('platforms', []):
            z = h * p[0]; r = p[1]
            kk = lerp(1, k, p[0])
            self.box(fr, -l * kk / 2 - r + sh * p[0], l * kk / 2 + r + sh * p[0], -w * kk / 2 - r, w * kk / 2 + r, z, z + 0.25, f.get('mat', 'Super'))
        for yz in f.get('yards', []):
            z = h * yz[0]; span = yz[1]
            self.cyl(fr, (sh * yz[0], -span / 2, z), (sh * yz[0], span / 2, z), 0.12, n=6, mat='DarkMetal')
        fc = f.get('faces')
        if fc:
            # fixed array faces let into the mast's own sloping sides, at a fraction of its height
            at = fc.get('at', 0.6); fw, fh = fc.get('w', 2.2), fc.get('h', 2.2)
            kk = lerp(1, k, at); z = h * at
            tf = math.degrees(math.atan2(l / 2 - (l * k / 2 + sh), h))
            ta = math.degrees(math.atan2(l / 2 - (l * k / 2 - sh), h))
            ts_ = math.degrees(math.atan2(w / 2 - w * k / 2, h))
            mat = fc.get('mat', 'ArrayFace')
            for (c, yaw, tl) in (((l * kk / 2 + sh * at + 0.06, 0, z), 0, tf), ((-l * kk / 2 + sh * at - 0.06, 0, z), 180, ta),
                                 ((sh * at, w * kk / 2 + 0.06, z), 90, ts_), ((sh * at, -w * kk / 2 - 0.06, z), -90, ts_)):
                if fc.get('sides') == 'fore_aft' and yaw in (90, -90): continue
                if fc.get('sides') == 'beam' and yaw in (0, 180): continue
                g = self._sub(fr, c, yaw=yaw, pitch=tl)
                self.box(g, -0.05, 0.05, -fw / 2, fw / 2, -fh / 2, fh / 2, mat)
        lt = f.get('lattice_top')
        if lt:
            g = self._sub(fr, (sh, 0, h))
            self.fit_lattice(g, {'h': lt.get('h', 5.0), 'w': lt.get('w', w * k), 'l': lt.get('l', l * k), 'taper': lt.get('taper', 0.5),
                                 'bays': lt.get('bays', 3), 'platforms': lt.get('platforms', []), 'yards': lt.get('yards', []), 'pole': lt.get('pole')}, side)
        if f.get('pole'):
            self.cyl(fr, (sh, 0, h), (sh, 0, h + f['pole']), 0.22, 0.1, 8, 'Super')

    def fit_lattice(self, fr, f, side):
        """An open lattice mast: four legs and bracing."""
        h, w, l = f['h'], f.get('w', 4.0), f.get('l', 4.0)
        k = f.get('taper', 0.4)
        r = f.get('leg', 0.16)
        corners = [(-1, -1), (1, -1), (1, 1), (-1, 1)]
        def pt(c, z):
            kk = lerp(1, k, z / h)
            return (c[0] * l * kk / 2, c[1] * w * kk / 2, z)
        for c in corners:
            self.cyl(fr, pt(c, 0), pt(c, h), r, r * 0.7, 6, 'Super')
        bays = f.get('bays', 5)
        for b in range(bays):
            z0, z1 = h * b / bays, h * (b + 1) / bays
            for i in range(4):
                a, c = corners[i], corners[(i + 1) % 4]
                self.cyl(fr, pt(a, z1), pt(c, z1), r * 0.55, n=5, mat='Super')
                self.cyl(fr, pt(a, z0), pt(c, z1), r * 0.5, n=5, mat='Super')
        for p in f.get('platforms', []):
            z = h * p[0]; rr = p[1]; kk = lerp(1, k, p[0])
            self.box(fr, -l * kk / 2 - rr, l * kk / 2 + rr, -w * kk / 2 - rr, w * kk / 2 + rr, z, z + 0.22, 'Super')
        for yz in f.get('yards', []):
            z = h * yz[0]
            self.cyl(fr, (0, -yz[1] / 2, z), (0, yz[1] / 2, z), 0.11, n=6, mat='DarkMetal')
        if f.get('pole'):
            self.cyl(fr, (0, 0, h), (0, 0, h + f['pole']), 0.2, 0.09, 8, 'Super')

    def fit_pole(self, fr, f, side):
        self.cyl(fr, (0, 0, 0), (f.get('lean', 0.0), 0, f['h']), f.get('r', 0.25), f.get('r', 0.25) * 0.5, 8, f.get('mat', 'Super'))
        for yz in f.get('yards', []):
            self.cyl(fr, (0, -yz[1] / 2, f['h'] * yz[0]), (0, yz[1] / 2, f['h'] * yz[0]), 0.09, n=6, mat='DarkMetal')

    def fit_whips(self, fr, f, side):
        for i in range(f.get('n', 2)):
            a = (i - (f.get('n', 2) - 1) / 2) * f.get('gap', 1.5)
            self.cyl(fr, (a, 0, 0), (a + f.get('lean', 0.4), 0, f.get('h', 9.0)), 0.06, 0.02, 5, 'DarkMetal')

    # radars ---------------------------------------------------------------
    def _pedestal(self, fr, h, r):
        self.cyl(fr, (0, 0, 0), (0, 0, h), r, r * 0.8, 10, 'Super')

    def fit_radar_planar(self, fr, f, side):
        """One or two flat array faces on a turning pedestal: Fregat 'Top Plate', Type 382, SPS-48."""
        w, h, ped = f.get('w', 6.0), f.get('h', 3.0), f.get('ped', 1.5)
        self._pedestal(fr, ped, f.get('ped_r', 0.5))
        tilt = f.get('tilt', 22.0)
        mat = f.get('mat', 'DarkMetal')
        self.plate(fr, (0.35, 0, ped + h / 2), w, h, 0.25, mat, tilt=-tilt)
        if f.get('double', True):
            self.plate(fr, (-0.35, 0, ped + h / 2), w * f.get('back_scale', 1.0), h * f.get('back_scale', 1.0), 0.25, mat, tilt=tilt)
        self.box(fr, -0.5, 0.5, -0.5, 0.5, ped, ped + h * 0.5, 'Super')

    def fit_radar_mesh(self, fr, f, side):
        """A big open-mesh parabolic antenna (or two back to back): 'Top Pair', 'Top Sail', 'Big Net', SPS-49."""
        w, h, ped = f.get('w', 8.5), f.get('h', 3.2), f.get('ped', 2.0)
        self._pedestal(fr, ped, f.get('ped_r', 0.6))
        segs = 7
        for sgn in ([1, -1] if f.get('double', False) else [1]):
            off = 0.9 * sgn if f.get('double', False) else 0.3
            prev = None
            for i in range(segs + 1):
                u = i / segs * 2 - 1
                x = off + sgn * (0.9 * (1 - u * u)) * f.get('curve', 1.0)
                zc = ped + h / 2
                p = (x, u * w / 2)
                if prev:
                    g = lambda a, b, c: fr(a, b, c)
                    v = [self.bm.verts.new(g(prev[0], prev[1], zc - h / 2)), self.bm.verts.new(g(p[0], p[1], zc - h / 2)),
                         self.bm.verts.new(g(p[0], p[1], zc + h / 2)), self.bm.verts.new(g(prev[0], prev[1], zc + h / 2))]
                    self.face(v, 'DarkMetal'); self.face(list(reversed([self.bm.verts.new(q.co) for q in v])), 'DarkMetal')
                prev = p
            # feed horn boom
            self.cyl(fr, (off, 0, ped + h * 0.1), (off - sgn * 2.4, 0, ped + h * 0.45), 0.1, n=5, mat='DarkMetal')
        self.box(fr, -0.6, 0.6, -0.8, 0.8, ped, ped + 0.9, 'Super')

    def fit_radar_bar(self, fr, f, side):
        """A slotted-waveguide bar on a small pedestal: navigation and surface-search sets."""
        w, ped = f.get('w', 3.0), f.get('ped', 0.8)
        self._pedestal(fr, ped, 0.22)
        self.box(fr, -0.15, 0.15, -w / 2, w / 2, ped, ped + f.get('h', 0.35), 'DarkMetal')

    def fit_radar_yagi(self, fr, f, side):
        """A long-wave air-search array: a ladder of dipoles on a frame (Type 517)."""
        w, h, ped = f.get('w', 7.0), f.get('h', 4.0), f.get('ped', 1.2)
        self._pedestal(fr, ped, 0.3)
        self.box(fr, -0.08, 0.08, -w / 2, w / 2, ped + h * 0.48, ped + h * 0.52, 'DarkMetal')
        n = f.get('n', 8)
        for i in range(n):
            y = lerp(-w / 2, w / 2, i / (n - 1))
            self.cyl(fr, (0, y, ped), (0, y, ped + h), 0.05, n=4, mat='DarkMetal')
            self.cyl(fr, (-1.2, y, ped + h * 0.5), (1.2, y, ped + h * 0.5), 0.04, n=4, mat='DarkMetal')

    def fit_dome(self, fr, f, side):
        """A radome: hemisphere on a drum ('Band Stand', 'Top Dome', satcom)."""
        r, ped = f.get('r', 2.0), f.get('ped', 0.6)
        if ped > 0: self.cyl(fr, (0, 0, 0), (0, 0, ped), r * f.get('drum', 0.92), n=14, mat=f.get('ped_mat', 'Super'))
        self.dome(fr, (0, 0, ped), r, f.get('mat', 'Radome'), n=14, rings=5, hemi=not f.get('ball', False), squash=f.get('squash', 1.0))

    def fit_ball(self, fr, f, side):
        r, ped = f.get('r', 1.0), f.get('ped', 0.8)
        self.cyl(fr, (0, 0, 0), (0, 0, ped), r * 0.35, n=8, mat='Super')
        self.dome(fr, (0, 0, ped + r), r, f.get('mat', 'Radome'), n=12, rings=8, hemi=False)

    def fit_director(self, fr, f, side):
        """A fire-control director: a drum on a pedestal carrying a dish."""
        r, ped = f.get('r', 1.0), f.get('ped', 1.2)
        self._pedestal(fr, ped, r * 0.5)
        style = f.get('style', 'dish')
        if style == 'dome':
            # a hemispherical illuminator on a trainable yoke: 'Front Dome', Type 345
            self.box(fr, -r * 0.5, r * 0.3, -r * 0.7, r * 0.7, ped, ped + r * 0.9, 'Super')
            g = self._sub(fr, (r * 0.1, 0, ped + r * 0.9), pitch=-f.get('elev', 25) + 90)
            self.dome(g, (0, 0, 0), r, f.get('mat', 'Radome'), n=12, rings=4)
            return
        if style == 'slab':
            # a trainable turret with a flat phased-array face: 'Cross Sword', 'Tomb Stone', 'Flap Lid'
            w_, h_, l_ = f.get('w', r * 2.2), f.get('h', r * 2.4), f.get('l', r * 1.6)
            self.frustum(fr, -l_ / 2, l_ / 2, -w_ / 2, w_ / 2, ped, ped + h_, 'Super', top=(-l_ / 2, l_ / 2 - h_ * 0.25, -w_ / 2, w_ / 2))
            tl = math.degrees(math.atan2(h_ * 0.25, h_))
            self.plate(fr, (l_ / 2 - h_ * 0.125 + 0.05, 0, ped + h_ / 2), w_ * 0.82, h_ * 0.82, 0.08, f.get('mat', 'ArrayFace'), tilt=tl)
            if f.get('top'):
                # the search antenna some carry on the roof
                self._pedestal(self._sub(fr, (-l_ * 0.15, 0, ped + h_)), 0.6, 0.18)
                self.box(fr, -l_ * 0.15 - 0.15, -l_ * 0.15 + 0.15, -f['top'] / 2, f['top'] / 2, ped + h_ + 0.6, ped + h_ + 1.2, 'DarkMetal')
            return
        self.box(fr, -r * 0.6, r * 0.6, -r * 0.8, r * 0.8, ped, ped + r * 1.2, 'Super')
        self.cyl(fr, (r * 0.6, 0, ped + r * 0.6), (r * 0.95, 0, ped + r * 0.6), r * 0.9, r * 1.0, 12, f.get('mat', 'Radome'))
        if f.get('twin'):
            self.cyl(fr, (r * 0.6, 0, ped + r * 1.9), (r * 0.85, 0, ped + r * 1.9), r * 0.5, r * 0.55, 10, f.get('mat', 'Radome'))

    def fit_array_face(self, fr, f, side):
        """A fixed phased-array face let into a sloping bulkhead."""
        w, h = f.get('w', 4.0), f.get('h', 4.0)
        c = f.get('cut', 0.0)
        g = self._sub(fr, (0, 0, h / 2), pitch=f.get('tilt', 12.0))
        if c > 0:
            pts = [(-w / 2 + c, -h / 2), (w / 2 - c, -h / 2), (w / 2, -h / 2 + c), (w / 2, h / 2 - c), (w / 2 - c, h / 2), (-w / 2 + c, h / 2), (-w / 2, h / 2 - c), (-w / 2, -h / 2 + c)]
        else:
            pts = [(-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2)]
        fv = [self.bm.verts.new(g(0.12, y, z)) for (y, z) in pts]
        bv = [self.bm.verts.new(g(0.0, y, z)) for (y, z) in pts]
        self.face(fv, f.get('mat', 'ArrayFace'))
        n = len(pts)
        for i in range(n):
            j = (i + 1) % n
            self.face((bv[i], bv[j], fv[j], fv[i]), 'Super')

    # funnels --------------------------------------------------------------
    def fit_funnel(self, fr, f, side):
        l, w, h = f.get('l', 8.0), f.get('w', 5.0), f['h']
        rake = f.get('rake', 1.5)
        k = f.get('taper', 0.8)
        ch = min(f.get('chamfer', w * 0.25), w * 0.45, l * 0.45)
        cant = math.tan(math.radians(f.get('cant', 0.0))) * side      # degrees the funnel leans outboard (paired funnels)
        def ring(a0, a1, hw, z, cc):
            pts = [(a0 + cc, -hw), (a1 - cc, -hw), (a1, -hw + cc), (a1, hw - cc), (a1 - cc, hw), (a0 + cc, hw), (a0, hw - cc), (a0, -hw + cc)]
            return [self.bm.verts.new(fr(a, bb + cant * z, z)) for (a, bb) in pts]
        cap_h = f.get('cap', 0.9)
        lo = ring(-l / 2, l / 2, w / 2, 0, ch)
        mid = ring(-l * k / 2 - rake, l * k / 2 - rake, w * k / 2, h - cap_h, ch * k)
        top = ring(-l * k / 2 - rake * 1.05, l * k / 2 - rake * 1.05, w * k / 2, h, ch * k)
        for A, Bq, m in ((lo, mid, f.get('mat', 'Super')), (mid, top, 'FunnelBlack')):
            for i in range(8):
                j = (i + 1) % 8
                self.face((A[i], A[j], Bq[j], Bq[i]), m)
        self.face(top, 'FunnelBlack')
        for u in f.get('uptakes', []):
            self.cyl(fr, (u - rake * 1.05, 0, h - 0.2), (u - rake * 1.1, 0, h + 0.9), min(w, l) * k * 0.22, n=10, mat='FunnelBlack')

    # guns -----------------------------------------------------------------
    def fit_gun(self, fr, f, side):
        """A gun mount: a faceted or rounded house and one or two barrels."""
        w, l, h = f.get('w', 4.0), f.get('l', 5.0), f.get('h', 2.6)
        cal, bl = f.get('cal', 0.13), f.get('barrel', 7.0)
        el = f.get('elev', 6.0)
        self.cyl(fr, (0, 0, 0), (0, 0, 0.5), min(w, l) * 0.45, n=14, mat='Super')
        if f.get('round'):
            self.dome(fr, (0, 0, 0.5), w * 0.5, 'Super', n=14, rings=4, squash=h / (w * 0.5) * 0.9)
        else:
            k = f.get('taper', 0.6)
            self.frustum(fr, -l * 0.45, l * 0.55, -w / 2, w / 2, 0.5, 0.5 + h, 'Super',
                         top=(-l * 0.4, l * 0.2, -w * k / 2, w * k / 2))
        g = self._sub(fr, (l * 0.3, 0, 0.5 + h * 0.55), pitch=el)
        offs = [-(f.get('gap', 0.9)) / 2, f.get('gap', 0.9) / 2] if f.get('twin') else [0.0]
        for o in offs:
            self.cyl(g, (0, o, 0), (bl, o, 0), cal * 1.5, cal * 0.9, 8, 'DarkMetal')

    def fit_ciws(self, fr, f, side):
        """A close-in weapon: AK-630 drum turret, Kashtan / Pantsir with missile tubes, Type 730 / 1130, Phalanx."""
        style = f.get('style', 'ak630')
        if style == 'ak630':
            self.cyl(fr, (0, 0, 0), (0, 0, 0.5), 0.75, n=12, mat='Super')
            self.dome(fr, (0, 0, 0.5), 0.72, 'Super', n=12, rings=4, squash=1.25)
            g = self._sub(fr, (0.4, 0, 1.0), pitch=10)
            self.cyl(g, (0, 0, 0), (1.7, 0, 0), 0.16, n=8, mat='DarkMetal')
        elif style in ('kashtan', 'pantsir'):
            self.cyl(fr, (0, 0, 0), (0, 0, 0.6), 1.3, n=12, mat='Super')
            self.box(fr, -0.9, 0.9, -0.8, 0.8, 0.6, 2.6, 'Super')
            self.dome(fr, (0, 0, 2.6), 0.55, 'Radome', n=10, rings=3)
            for sg in (-1, 1):
                g = self._sub(fr, (0.5, sg * 1.35, 1.5), pitch=12)
                self.cyl(g, (0, 0, 0), (2.2, 0, 0), 0.2, n=8, mat='DarkMetal')
                g2 = self._sub(fr, (0.0, sg * 1.35, 2.3), pitch=25)
                self.box(g2, -0.2, 2.4, -0.42, 0.42, -0.25, 0.25, 'Super')
        elif style in ('730', '1130'):
            self.cyl(fr, (0, 0, 0), (0, 0, 0.7), 1.3, n=12, mat='Super')
            self.frustum(fr, -1.2, 1.3, -1.25, 1.25, 0.7, 2.7, 'Super', top=(-0.9, 0.7, -0.9, 0.9))
            self.dome(fr, (-0.2, 0, 2.7), 0.6, 'Radome', n=10, rings=4, hemi=False)
            g = self._sub(fr, (1.0, 0, 1.6), pitch=8)
            self.cyl(g, (0, 0, 0), (2.6, 0, 0), 0.24 if style == '1130' else 0.18, n=8, mat='DarkMetal')
        elif style == 'palash':
            # Palash / Palma: two six-barrel guns either side of a pedestal, an electro-optical ball above, no radar
            self.cyl(fr, (0, 0, 0), (0, 0, 0.6), 1.1, n=12, mat='Super')
            self.box(fr, -0.6, 0.6, -0.55, 0.55, 0.6, 2.2, 'Super')
            self.dome(fr, (0.1, 0, 2.2 + 0.4), 0.4, 'DarkMetal', n=10, rings=4, hemi=False)
            for sg in (-1, 1):
                self.box(fr, -0.7, 0.5, sg * 0.55, sg * 1.25, 0.9, 1.8, 'Super')
                g = self._sub(fr, (0.5, sg * 0.9, 1.35), pitch=10)
                self.cyl(g, (0, 0, 0), (2.0, 0, 0), 0.19, n=8, mat='DarkMetal')
        elif style == 'duet':
            # AK-630M-2 Duet: a low faceted stealth turret with two guns one above the other
            self.cyl(fr, (0, 0, 0), (0, 0, 0.4), 1.2, n=12, mat='Super')
            self.frustum(fr, -1.4, 1.5, -1.2, 1.2, 0.4, 2.3, 'Super', top=(-0.9, 0.5, -0.6, 0.6))
            for zz in (1.0, 1.6):
                g = self._sub(fr, (0.9, 0, zz), pitch=6)
                self.cyl(g, (0, 0, 0), (2.0, 0, 0), 0.17, n=8, mat='DarkMetal')
        elif style == 'ram':
            # RAM / HHQ-10 / SeaRAM-style box launcher on a trainable mount
            n_ = f.get('cells', 21)
            w_ = 1.5 if n_ <= 11 else 2.0 if n_ <= 21 else 2.3
            self.cyl(fr, (0, 0, 0), (0, 0, 1.0), 0.6, n=10, mat='Super')
            g = self._sub(fr, (0, 0, 1.0 + w_ * 0.45), pitch=f.get('elev', 20))
            self.box(g, -1.3, 1.3, -w_ / 2, w_ / 2, -w_ * 0.4, w_ * 0.4, 'Super')
            self.box(g, 1.3, 1.36, -w_ / 2 * 0.88, w_ / 2 * 0.88, -w_ * 0.34, w_ * 0.34, 'DarkMetal')
        else:   # phalanx
            self.cyl(fr, (0, 0, 0), (0, 0, 1.2), 0.8, n=10, mat='Super')
            self.cyl(fr, (0, 0, 1.2), (0, 0, 3.3), 0.62, n=12, mat='Radome')
            self.dome(fr, (0, 0, 3.3), 0.62, 'Radome', n=12, rings=4)
            g = self._sub(fr, (0.5, 0, 1.7), pitch=10)
            self.cyl(g, (0, 0, 0), (1.5, 0, 0), 0.14, n=8, mat='DarkMetal')

    # launchers ------------------------------------------------------------
    def fit_tubes(self, fr, f, side):
        """Inclined launch canisters: n across, rows high, on a sloping rack.
        The Slava's Bazalt tubes, the Sovremenny's Moskit quads, Uran / YJ-83 / Harpoon racks."""
        n, rows = f.get('n', 2), f.get('rows', 1)
        r, ln = f.get('r', 0.9), f.get('len', 11.0)
        el = f.get('elev', 10.0)
        gap = f.get('gap', r * 2.15)
        g = self._sub(fr, (0, 0, f.get('lift0', r + 0.3)), pitch=el)
        box = f.get('boxed', False)
        if f.get('framed'):
            # one box launcher holding all the tubes (KT-100 Rastrub, KT-190 Moskit quads), muzzle ends showing
            y0, y1 = -(n - 1) / 2 * gap - r * 1.1, (n - 1) / 2 * gap + r * 1.1
            self.box(g, 0, ln, y0, y1, -r * 1.1, (rows - 1) * gap + r * 1.1, f.get('mat', 'Super'))
            for j in range(rows):
                for i in range(n):
                    y = (i - (n - 1) / 2) * gap
                    self.cyl(g, (ln, y, j * gap), (ln + 0.1, y, j * gap), r * 0.88, n=12, mat='DarkMetal')
                    self.cyl(g, (-0.1, y, j * gap), (0, y, j * gap), r * 0.88, n=12, mat='DarkMetal')
            rows = 0
        for j in range(rows):
            for i in range(n):
                y = (i - (n - 1) / 2) * gap
                z = j * gap
                if box:
                    self.box(g, 0, ln, y - r, y + r, z - r, z + r, f.get('mat', 'Super'))
                    self.box(g, ln, ln + 0.08, y - r * 0.85, y + r * 0.85, z - r * 0.85, z + r * 0.85, 'DarkMetal')
                else:
                    self.cyl(g, (0, y, z), (ln, y, z), r, n=12, mat=f.get('mat', 'Super'), cap_mat='DarkMetal')
                    self.cyl(g, (ln * 0.15, y, z), (ln * 0.2, y, z), r * 1.07, n=12, mat='Super')
                    self.cyl(g, (ln * 0.8, y, z), (ln * 0.85, y, z), r * 1.07, n=12, mat='Super')
        # cradle
        if f.get('cradle', True):
            wtot = (n - 1) * gap + 2 * r
            self.box(fr, ln * 0.1, ln * 0.35, -wtot / 2 * 0.8, wtot / 2 * 0.8, 0, f.get('lift0', r + 0.3) + math.sin(math.radians(el)) * ln * 0.2, 'Super')
            self.box(fr, ln * 0.6, ln * 0.78, -wtot / 2 * 0.8, wtot / 2 * 0.8, 0, f.get('lift0', r + 0.3) + math.sin(math.radians(el)) * ln * 0.66 - r * 0.5, 'Super')

    def fit_vls(self, fr, f, side):
        """A field of flush launcher hatches: rows fore-and-aft by cols athwartships."""
        rows, cols = f['rows'], f['cols']
        cs = f.get('cell', 0.95)
        cl, cw = f.get('cell_l', cs), f.get('cell_w', cs)       # hatch length fore-and-aft and width, if not square
        gap = f.get('gap', 0.12)
        gg = f.get('group_gap', 0.0)
        gs = f.get('group', 0)
        W = cols * (cw + gap) + (gg * ((cols - 1) // gs) if gs else 0)
        Lr = rows * (cl + gap)
        up = f.get('raise', 0.25)
        self.box(fr, -Lr / 2 - 0.3, Lr / 2 + 0.3, -W / 2 - 0.3, W / 2 + 0.3, 0, up, f.get('base_mat', 'Deck_NonSkid'))
        for i in range(rows):
            for j in range(cols):
                a = -Lr / 2 + i * (cl + gap) + gap / 2
                b = -W / 2 + j * (cw + gap) + gap / 2 + (gg * (j // gs) if gs else 0)
                if f.get('round'):
                    self.cyl(fr, (a + cl / 2, b + cw / 2, up), (a + cl / 2, b + cw / 2, up + 0.1), min(cl, cw) / 2, n=12, mat='VLS_Hatch')
                else:
                    self.box(fr, a, a + cl, b, b + cw, up, up + 0.07, 'VLS_Hatch')

    def fit_rbu(self, fr, f, side):
        """An anti-submarine rocket launcher: a horseshoe of tubes on a training mount."""
        self.cyl(fr, (0, 0, 0), (0, 0, 0.9), 0.7, n=10, mat='Super')
        g = self._sub(fr, (0, 0, 1.6), pitch=f.get('elev', 30))
        n = f.get('n', 12)
        for i in range(n):
            ang = math.pi * (0.15 + 0.7 * i / (n - 1)) * 2 - math.pi * 0.5
            y, z = math.cos(ang) * 0.75, math.sin(ang) * 0.75
            self.cyl(g, (-0.9, y, z), (0.9, y, z), 0.13, n=6, mat='DarkMetal')

    def fit_torpedo_tubes(self, fr, f, side):
        n = f.get('n', 2)
        r, ln = f.get('r', 0.3), f.get('len', 7.5)
        self.cyl(fr, (0, 0, 0), (0, 0, 0.6), 0.9, n=10, mat='Super')
        for i in range(n):
            y = (i - (n - 1) / 2) * r * 2.3
            self.cyl(fr, (-ln / 2, y, 0.6 + r), (ln / 2, y, 0.6 + r), r, n=10, mat='Super', cap_mat='DarkMetal')

    def fit_arm_launcher(self, fr, f, side):
        """A single- or twin-arm missile launcher on a pedestal (Uragan / Shtil, Osa pop-up, Mk 13/26)."""
        self.cyl(fr, (0, 0, 0), (0, 0, 1.6), 1.0, 0.8, 12, 'Super')
        self.box(fr, -0.5, 0.5, -0.9 if f.get('twin') else -0.4, 0.9 if f.get('twin') else 0.4, 1.6, 2.4, 'Super')
        g = self._sub(fr, (0, 0, 2.4), pitch=f.get('elev', 20))
        for y in ([-1.1, 1.1] if f.get('twin') else [0.6]):
            self.box(g, -1.6, 2.2, y - 0.12, y + 0.12, -0.15, 0.15, 'DarkMetal')
            if f.get('loaded', True):
                self.cyl(g, (-2.0, y, 0.4), (2.6, y, 0.4), 0.2, 0.12, 8, 'Mark_White')

    # deck furniture -------------------------------------------------------
    def fit_box(self, fr, f, side):
        l, w, h = f.get('l', 2.0), f.get('w', 2.0), f.get('h', 2.0)
        self.frustum(fr, -l / 2, l / 2, -w / 2, w / 2, 0, h, f.get('mat', 'Super'),
                     top=(-l / 2 + f.get('rake_a', 0), l / 2 - f.get('rake_f', 0), -f.get('w_top', w) / 2, f.get('w_top', w) / 2))

    def fit_cyl(self, fr, f, side):
        self.cyl(fr, tuple(f.get('p0', (0, 0, 0))), tuple(f.get('p1', (0, 0, 1))), f.get('r', 0.5), f.get('r1'), f.get('n', 12), f.get('mat', 'Super'))

    def fit_boat(self, fr, f, side):
        l, w = f.get('l', 8.0), f.get('w', 2.6)
        # a pulling boat under davits: a short lofted hull, flat-topped
        rows = []
        for i in range(7):
            u = i / 6
            hw = w / 2 * (1 - (2 * u - 1) ** 2 * 0.85) + 0.05
            a = -l / 2 + u * l
            rows.append([self.bm.verts.new(fr(a, -hw, 1.0)), self.bm.verts.new(fr(a, -hw * 0.6, 0.2)), self.bm.verts.new(fr(a, hw * 0.6, 0.2)), self.bm.verts.new(fr(a, hw, 1.0))])
        for A, Bq in zip(rows, rows[1:]):
            for k in range(3):
                self.face((A[k], A[k + 1], Bq[k + 1], Bq[k]), f.get('mat', 'Mark_White'))
            self.face((A[3], A[0], Bq[0], Bq[3]), 'DarkMetal')
        for a in (-l * 0.3, l * 0.3):
            self.cyl(fr, (a, -side * w * 0.6, 0), (a, 0, 2.2), 0.12, n=5, mat='Super')

    def fit_rafts(self, fr, f, side):
        n = f.get('n', 4)
        for i in range(n):
            a = (i - (n - 1) / 2) * 1.5
            self.cyl(fr, (a, -0.55, 0.5), (a, 0.55, 0.5), 0.36, n=8, mat='Mark_White')

    def fit_crane(self, fr, f, side):
        self.cyl(fr, (0, 0, 0), (0, 0, f.get('h', 5.0)), 0.5, 0.4, 8, 'Super')
        g = self._sub(fr, (0, 0, f.get('h', 5.0)), pitch=f.get('elev', 25))
        self.box(g, 0, f.get('jib', 10.0), -0.3, 0.3, -0.3, 0.3, 'Super')

    def fit_helipad(self, fr, f, side):
        """Flight-deck markings: a circle, a centreline and an athwartships line, laid just proud of the deck."""
        r = f.get('r', 5.0)
        n = 28
        for i in range(n):
            a0, a1 = 2 * math.pi * i / n, 2 * math.pi * (i + 1) / n
            v = [self.bm.verts.new(fr(math.cos(a) * rr, math.sin(a) * rr, 0.04)) for (a, rr) in ((a0, r), (a1, r), (a1, r - 0.28), (a0, r - 0.28))]
            self.face(v, 'Mark_White')
        ln = f.get('len', r * 2.6)
        self.box(fr, -ln / 2, ln / 2, -0.14, 0.14, 0.03, 0.045, 'Mark_White')
        self.box(fr, -0.14, 0.14, -r * 1.05, r * 1.05, 0.03, 0.045, 'Mark_White')

    def _slab(self, fr, pts, c0, c1, mat):
        """Extrude a plan polygon [(a, b), ...] between heights c0 and c1 (each point may carry its own lift)."""
        lo = [self.bm.verts.new(fr(p[0], p[1], c0 + (p[2] if len(p) > 2 else 0))) for p in pts]
        hi = [self.bm.verts.new(fr(p[0], p[1], c1 + (p[2] if len(p) > 2 else 0))) for p in pts]
        n = len(pts)
        for i in range(n):
            j = (i + 1) % n
            self.face((lo[i], lo[j], hi[j], hi[i]), mat)
        self.face(hi, mat)
        self.face(list(reversed(lo)), mat)

    def fit_aircraft(self, fr, f, side):
        """A parked aircraft, low-poly: enough to read as a strike fighter or a helicopter from the masthead.
        style 'jet' (wings spread), 'jet_folded' (outer panels up), 'helo' (blades folded aft), 'e2' (rotodome)."""
        style = f.get('style', 'jet')
        skin = f.get('mat', 'Aircraft')
        if style == 'helo':
            self._slab(fr, [(-2.6, -1.05), (3.6, -1.05), (5.2, -0.45), (5.2, 0.45), (3.6, 1.05), (-2.6, 1.05)], 0.7, 2.7, skin)
            self._slab(fr, [(-9.6, -0.22), (-2.6, -0.5), (-2.6, 0.5), (-9.6, 0.22)], 1.7, 2.5, skin)
            self.box(fr, -10.2, -9.2, -0.12, 0.12, 2.3, 4.4, skin)                     # tail pylon
            self.box(fr, 3.4, 5.0, -0.8, 0.8, 1.9, 2.5, 'Glass')
            self.box(fr, -0.6, 1.4, -0.6, 0.6, 2.7, 3.4, 'DarkMetal')                   # rotor head
            for b in (-0.75, -0.25, 0.25, 0.75):                                        # four blades folded aft
                self.box(fr, -8.6, 0.4, b - 0.14, b + 0.14, 3.35, 3.45, 'DarkMetal')
            return
        if style == 'e2':
            self._slab(fr, [(-8.2, -0.5), (-6.5, -1.0), (5.0, -1.0), (8.4, -0.35), (8.4, 0.35), (5.0, 1.0), (-6.5, 1.0), (-8.2, 0.5)], 1.3, 3.3, skin)
            self.box(fr, -0.2, 2.6, -12.2, 12.2, 3.3, 3.6, skin)                        # straight wing
            for b in (-3.6, 3.6):
                self.box(fr, -0.6, 4.6, b - 0.7, b + 0.7, 2.6, 3.78, skin)              # nacelles (proud of the wing: coplanar tops flicker)
            self.cyl(fr, (-2.2, 0, 3.4), (-2.2, 0, 4.7), 0.5, n=6, mat=skin)
            self.cyl(fr, (-2.2, 0, 4.7), (-2.2, 0, 5.3), 3.7, n=18, mat='DarkMetal')    # rotodome
            self.box(fr, -8.6, -7.0, -4.0, 4.0, 3.0, 3.2, skin)
            for b in (-4.0, -1.4, 1.4, 4.0):
                self.box(fr, -8.6, -7.2, b - 0.08, b + 0.08, 3.2, 4.9, skin)
            return
        # a twin-tailed strike fighter, about 17 m by 12 m
        self._slab(fr, [(-8.3, -1.25), (4.4, -1.25), (5.6, -0.8), (5.6, 0.8), (4.4, 1.25), (-8.3, 1.25)], 1.1, 2.5, skin)
        self._slab(fr, [(5.6, -0.8), (9.0, -0.18), (9.0, 0.18), (5.6, 0.8)], 1.35, 2.3, skin)             # nose
        self.box(fr, 3.0, 5.9, -0.5, 0.5, 2.5, 3.05, 'Glass')                                           # canopy
        self.box(fr, -9.0, -8.3, -1.1, 1.1, 1.3, 2.3, 'DarkMetal')                                      # nozzles
        folded = style == 'jet_folded'
        for sg in (-1, 1):
            # leading-edge extension and inner wing
            self._slab(fr, [(5.0, sg * 0.9), (1.2, sg * 2.0), (-3.4, sg * 2.0), (-3.4, sg * 0.9)], 2.05, 2.25, skin)
            self._slab(fr, [(1.2, sg * 2.0), (-0.4, sg * 4.3), (-3.6, sg * 4.3), (-3.4, sg * 2.0)], 2.05, 2.25, skin)
            if folded:
                self._slab(fr, [(-0.4, sg * 4.3, 0), (-1.3, sg * 4.5, 2.2), (-3.5, sg * 4.5, 2.2), (-3.6, sg * 4.3, 0)], 2.05, 2.25, skin)
            else:
                self._slab(fr, [(-0.4, sg * 4.3), (-1.5, sg * 6.1), (-3.5, sg * 6.1), (-3.6, sg * 4.3)], 2.05, 2.25, skin)
            # stabilator, and a fin canted outboard
            self._slab(fr, [(-5.6, sg * 1.2), (-7.4, sg * 3.6), (-9.0, sg * 3.6), (-8.4, sg * 1.2)], 1.9, 2.05, skin)
            self._slab(fr, [(-4.2, sg * 0.95, 0), (-6.6, sg * 1.75, 2.9), (-8.0, sg * 1.75, 2.9), (-7.8, sg * 0.95, 0)], 2.4, 2.52, skin)

    def fit_stripe(self, fr, f, side):
        self.box(fr, 0, f.get('l', 10.0), -f.get('w', 0.3) / 2, f.get('w', 0.3) / 2, 0.03, 0.05, f.get('mat', 'Mark_White'))

    def fit_net(self, fr, f, side):
        """Safety nets / bulwark along a deck edge: a thin raised strip."""
        self.box(fr, 0, f.get('l', 10.0), -0.06, 0.06, 0, f.get('h', 1.0), f.get('mat', 'Super'))

    # ── submarines ─────────────────────────────────────────────────────────
    def build_sub(self):
        S = self.spec['sub']
        L, D = S['L'], S['D']                 # length, hull diameter
        W = S.get('W', D)                     # a wide double hull (Oscar, Typhoon) is broader than it is deep
        axis = S.get('axis_z', -D * 0.5 + S.get('freeboard', D * 0.18))   # centreline height above the waterline
        self.L = L
        prof = S.get('profile') or [[0.0, 0.04], [0.04, 0.3], [0.1, 0.62], [0.2, 0.9], [0.3, 1.0], [0.82, 1.0], [0.92, 0.86], [0.97, 0.6], [0.995, 0.25], [1.0, 0.02]]
        n = S.get('stations', 46)
        seg = 20
        casing = S.get('casing')              # a flat-topped free-flood deck along the top: [t0, t1, half-width, height above the pressure hull top]
        rings = []
        for i in range(n + 1):
            x = i / n
            t = 0.5 - 0.5 * math.cos(math.pi * x)
            k = pw(prof, t)
            ring = []
            for j in range(seg):
                a = 2 * math.pi * j / seg
                y, z = math.sin(a) * W * 0.5 * k, math.cos(a) * D * 0.5 * k
                if casing and casing[0] <= t <= casing[1] and z > 0:
                    ramp = smooth(casing[0], casing[0] + 0.05, t) * (1 - smooth(casing[1] - 0.05, casing[1], t))
                    top = D * 0.5 * k + casing[3] * ramp
                    if abs(y) < casing[2] * ramp + 1e-6:
                        z = max(z, top)
                    else:
                        # shoulder: blend from the casing edge down to the round hull
                        e = clamp((abs(y) - casing[2] * ramp) / max(0.3, casing[2] * 0.6), 0, 1)
                        z = lerp(top, z, e)
                ring.append(self.bm.verts.new(self.P(t * L, y, axis + z)))
            rings.append(ring)
        mat = S.get('mat', 'SubHull')
        for A, Bq in zip(rings, rings[1:]):
            for j in range(seg):
                k2 = (j + 1) % seg
                self.face((A[j], A[k2], Bq[k2], Bq[j]), mat, True)
        self.face(list(reversed(rings[0])), mat); self.face(rings[-1], mat)
        self.sub_axis = axis
        self.H = {'deck': [[0, axis + D * 0.5], [1, axis + D * 0.5]]}
        # sail
        sl = S['sail']
        t0, t1 = sl['t']
        top_of_hull = axis + D * 0.5 * pw(prof, (t0 + t1) / 2) + (casing[3] if casing else 0)
        z0 = top_of_hull - 0.4
        h = sl['h'] + 0.4
        ln = (t1 - t0) * L
        w = sl.get('w', 2.6)
        fr = self.frame(t0, 0, z0)
        rf, ra = sl.get('rake_f', 0.5), sl.get('rake_a', 1.5)
        nose = sl.get('nose', 0.35)            # how far the leading edge is rounded, as a fraction of the length
        tail = sl.get('tail', 0.3)
        def plan(k_len0, k_len1, hw, z):
            pts = []
            m = 6
            for i in range(m + 1):              # starboard side, stern to bow
                u = i / m
                a = lerp(k_len0, k_len1, u)
                e = 1.0
                if u < tail: e = (u / tail) ** 0.6
                if u > 1 - nose: e = math.sqrt(max(0.0, 1 - ((u - (1 - nose)) / nose) ** 2))
                pts.append((a, hw * max(e, 0.04)))
            return pts
        lo, hi = plan(0, ln, w / 2, 0), plan(ra, ln - rf, w / 2 * sl.get('taper', 0.85), h)
        rl = [self.bm.verts.new(fr(a, b, 0)) for (a, b) in lo] + [self.bm.verts.new(fr(a, -b, 0)) for (a, b) in reversed(lo)]
        rh = [self.bm.verts.new(fr(a, b, h)) for (a, b) in hi] + [self.bm.verts.new(fr(a, -b, h)) for (a, b) in reversed(hi)]
        m2 = len(rl)
        for i in range(m2):
            j = (i + 1) % m2
            self.face((rl[i], rl[j], rh[j], rh[i]), sl.get('mat', mat), True)
        self.face(rh, sl.get('mat', mat))
        self.sail_top = z0 + h
        self.sail_frame = fr
        # masts on the sail
        for mk in sl.get('masts', [[0.5, 2.5], [0.62, 1.6]]):
            self.cyl(fr, (ln * mk[0], 0, h), (ln * mk[0], 0, h + mk[1]), 0.16, n=6, mat='DarkMetal')
        if sl.get('windows'):
            self.box(fr, ln - rf - ln * 0.22, ln - rf * 0.6, -w * 0.3, w * 0.3, h * 0.72, h * 0.82, 'Glass')
        if sl.get('planes'):                    # fairwater planes
            pl = sl['planes']
            self.box(fr, ln * pl[0] - pl[2] / 2, ln * pl[0] + pl[2] / 2, -pl[1] / 2, pl[1] / 2, h * pl[3], h * pl[3] + 0.3, mat)
        # bow planes on the hull
        if S.get('bow_planes'):
            bp = S['bow_planes']
            frb = self.frame(bp[0], 0, axis + bp[3] if len(bp) > 3 else axis)
            self.box(frb, -bp[2] / 2, bp[2] / 2, -bp[1] / 2, bp[1] / 2, -0.15, 0.15, mat)
        # tail: cruciform (or X) control surfaces
        tl = S.get('tail', {})
        tt = tl.get('t', 0.06)
        span, chord = tl.get('span', D * 0.95), tl.get('chord', D * 0.5)
        frt = self.frame(tt, 0, axis)
        if tl.get('x_form'):
            for ang in (45, 135, 225, 315):
                c, s_ = math.cos(math.radians(ang)), math.sin(math.radians(ang))
                p = [(-chord / 2, 0, 0), (chord / 2, 0, 0), (chord * 0.25, c * span / 2, s_ * span / 2), (-chord * 0.35, c * span / 2, s_ * span / 2)]
                v = [self.bm.verts.new(frt(*q)) for q in p]
                self.face(v, mat); self.face(list(reversed([self.bm.verts.new(q.co) for q in v])), mat)
        else:
            self.box(frt, -chord / 2, chord / 2, -span / 2, span / 2, -0.15, 0.15, mat)        # stern planes
            up = tl.get('upper', span * 0.55); dn = tl.get('lower', span * 0.5)
            self.frustum(frt, -chord / 2, chord / 2, -0.18, 0.18, -dn, up, mat, top=(-chord * 0.4, chord * 0.25, -0.12, 0.12))
            pod = tl.get('pod')                   # the towed-array pod on the upper rudder: the Akula's and Victor III's signature
            if pod:
                g = self._sub(frt, (0, 0, up + pod.get('r', 1.0) * 0.6))
                R = pod.get('r', 1.0); PL = pod.get('len', 7.0)
                pr = [[0.0, 0.05], [0.12, 0.6], [0.3, 0.95], [0.5, 1.0], [0.75, 0.8], [1.0, 0.1]]
                prev = None
                for i in range(11):
                    u = i / 10
                    rr = R * pw(pr, u)
                    ring = [self.bm.verts.new(g(-PL * 0.55 + u * PL, math.sin(2 * math.pi * j / 10) * rr, math.cos(2 * math.pi * j / 10) * rr)) for j in range(10)]
                    if prev:
                        for j in range(10):
                            k2 = (j + 1) % 10
                            self.face((prev[j], prev[k2], ring[k2], ring[j]), mat, True)
                    prev = ring
        # propulsor
        pr = S.get('prop', {})
        frp = self.frame(0.0, 0, axis)
        if pr.get('pumpjet'):
            self.cyl(frp, (-pr.get('len', 3.0), 0, 0), (0.3, 0, 0), pr.get('r', D * 0.3), pr.get('r', D * 0.3) * 0.9, 16, mat)
        else:
            R = pr.get('r', D * 0.24)
            self.cyl(frp, (-1.4, 0, 0), (0.2, 0, 0), 0.5, 0.25, 10, 'DarkMetal')
            nb = pr.get('blades', 7)
            for i in range(nb):
                a = 2 * math.pi * i / nb
                c, s_ = math.cos(a), math.sin(a)
                p = [(-0.9, c * 0.3, s_ * 0.3), (-0.5, c * 0.3 - s_ * 0.25, s_ * 0.3 + c * 0.25), (-0.2, c * R - s_ * R * 0.45, s_ * R + c * R * 0.45), (-1.1, c * R * 0.9 + s_ * R * 0.2, s_ * R * 0.9 - c * R * 0.2)]
                v = [self.bm.verts.new(frp(*q)) for q in p]
                self.face(v, 'DarkMetal'); self.face(list(reversed([self.bm.verts.new(q.co) for q in v])), 'DarkMetal')
        # missile hatches along the casing
        for hrow in S.get('hatches', []):
            # [t0, t1, count, y offset, size]
            for i in range(hrow[2]):
                t = lerp(hrow[0], hrow[1], i / max(1, hrow[2] - 1))
                for sgn in ((1, -1) if abs(hrow[3]) > 1e-6 else (1,)):
                    k = pw(prof, t)
                    y = hrow[3] * sgn
                    zc = axis + D * 0.5 * k * math.sqrt(max(0.0, 1 - (y / (W * 0.5 * k)) ** 2)) + (casing[3] if casing and casing[0] <= t <= casing[1] and abs(y) < casing[2] else 0)
                    frh = self.frame(t, y, zc)
                    self.box(frh, -hrow[4] / 2, hrow[4] / 2, -hrow[4] / 2, hrow[4] / 2, -0.05, 0.06, 'DarkMetal')
        # anything else, placed like a ship's fittings
        self.build_fittings()

    # ── finish ─────────────────────────────────────────────────────────────
    def finish(self, name):
        bm = self.bm
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.0005)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        me = bpy.data.meshes.new(name)
        bm.to_mesh(me); bm.free()
        for n_ in self.mat_names:
            m = bpy.data.materials.get(n_) or bpy.data.materials.new(n_)
            m.use_nodes = True
            bsdf = m.node_tree.nodes.get('Principled BSDF')
            col = MATS.get(n_, (0.4, 0.42, 0.44))
            if bsdf:
                bsdf.inputs['Base Color'].default_value = (*col, 1.0)
                bsdf.inputs['Roughness'].default_value = 0.08 if n_ == 'Glass' else 0.7
                bsdf.inputs['Metallic'].default_value = 0.8 if n_ == 'DarkMetal' else 0.0
            m.diffuse_color = (*col, 1.0)
            me.materials.append(m)
        ob = bpy.data.objects.new(name, me)
        bpy.context.scene.collection.objects.link(ob)
        return ob


def bake_ao(ob):
    """Bake ambient occlusion into vertex colours (COLOR_0). The renderer multiplies it in, softened,
    so fittings sit ON the deck instead of floating over it and recesses read as recesses."""
    try:
        sc = bpy.context.scene
        sc.render.engine = 'CYCLES'
        sc.cycles.device = 'CPU'
        sc.cycles.samples = 48
        if sc.world is None:
            sc.world = bpy.data.worlds.new('BakeWorld')
        sc.world.light_settings.distance = 9.0
        me = ob.data
        attr = me.color_attributes.new('Col', 'BYTE_COLOR', 'CORNER')
        me.color_attributes.active_color = attr
        me.color_attributes.render_color_index = me.color_attributes.find('Col')
        bpy.ops.object.select_all(action='DESELECT')
        ob.select_set(True)
        bpy.context.view_layer.objects.active = ob
        sc.render.bake.target = 'VERTEX_COLORS'
        bpy.ops.object.bake(type='AO')
        return True
    except Exception as e:
        print('shipgen: AO bake skipped:', e)
        return False


def main():
    # empty scene
    bpy.ops.wm.read_factory_settings(use_empty=True)
    ship = Ship(spec)
    if spec.get('kind') == 'submarine':
        ship.build_sub()
    else:
        ship.build_hull()
        ship.build_flight_deck()
        ship.build_blocks()
        ship.build_fittings()
    name = spec.get('name', 'Ship')
    # The renderer classifies surfaces by material AND mesh name, so the mesh gets a name
    # that means nothing: a class id containing 'dark' or 'gun' would repaint the ship.
    ob = ship.finish('Body')
    tris = sum(len(p.vertices) - 2 for p in ob.data.polygons)
    print(f'shipgen: {name}: {len(ob.data.vertices)} verts, {tris} tris, materials: {", ".join(ship.mat_names)}')

    os.makedirs(os.path.dirname(os.path.abspath(OUT_PATH)), exist_ok=True)
    bpy.ops.object.select_all(action='DESELECT')
    ob.select_set(True)
    bpy.context.view_layer.objects.active = ob
    baked = bake_ao(ob)
    kw = dict(export_vertex_color='ACTIVE', export_active_vertex_color_when_no_material=True) if baked else {}
    bpy.ops.export_scene.gltf(filepath=OUT_PATH, export_format='GLB', use_selection=True, export_apply=True,
                              export_yup=True, export_materials='EXPORT', export_normals=True, export_texcoords=False, **kw)

    if PREVIEW:
        render_preview(ob, PREVIEW, ship)


def render_preview(ob, path, ship):
    """Two looks at the model for checking it against the drawings: a beam profile and a bow quarter."""
    sc = bpy.context.scene
    world = bpy.data.worlds.new('W'); sc.world = world
    world.use_nodes = True
    world.node_tree.nodes['Background'].inputs[0].default_value = (0.62, 0.72, 0.82, 1)
    world.node_tree.nodes['Background'].inputs[1].default_value = 0.9
    sun = bpy.data.lights.new('Sun', 'SUN'); sun.energy = 3.2; sun.angle = math.radians(3)
    so = bpy.data.objects.new('Sun', sun); sc.collection.objects.link(so)
    so.rotation_euler = (math.radians(52), 0, math.radians(-130))
    # the sea, at the waterline, so the profile reads the way a ship is seen
    bpy.ops.mesh.primitive_plane_add(size=4000, location=(0, 0, 0))
    sea = bpy.context.active_object
    sm = bpy.data.materials.new('Sea'); sm.use_nodes = True
    b = sm.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (0.03, 0.09, 0.14, 1); b.inputs['Roughness'].default_value = 0.25
    sea.data.materials.append(sm)
    sc.render.engine = 'CYCLES'
    sc.cycles.samples = 24
    sc.cycles.use_denoising = False
    try:
        sc.cycles.device = 'CPU'
    except Exception:
        pass
    sc.view_settings.view_transform = 'Standard'
    cam = bpy.data.cameras.new('Cam'); co = bpy.data.objects.new('Cam', cam); sc.collection.objects.link(co)
    sc.camera = co
    L = ship.L
    top = max(v.co.z for v in ob.data.vertices)
    views = [
        ('profile', 'ORTHO', Vector((-L * 2, 0, top * 0.35)), Vector((0, 0, top * 0.35)), L * 1.08, (1600, 520)),
        ('quarter', 'PERSP', Vector((-L * 0.55, -L * 0.85, L * 0.22)), Vector((0, 0, top * 0.25)), None, (1600, 800)),
        ('stern', 'PERSP', Vector((-L * 0.5, L * 0.9, L * 0.3)), Vector((0, 0, top * 0.2)), None, (1600, 800)),
        ('top', 'ORTHO', Vector((0, 0, 400)), Vector((0, 0, 0)), L * 1.08, (1600, 420)),
    ]
    base, ext = os.path.splitext(path)
    for (nm, kind, loc, look, scale, res) in views:
        cam.type = kind
        if kind == 'ORTHO': cam.ortho_scale = scale
        else: cam.lens = 38
        cam.clip_end = 5000
        co.location = loc
        d = (look - loc)
        if nm == 'top':
            # looking straight down, bow to the right
            co.rotation_euler = (0, 0, math.radians(90))
        else:
            co.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
        sc.render.resolution_x, sc.render.resolution_y = res
        sc.render.filepath = f'{base}_{nm}{ext}'
        bpy.ops.render.render(write_still=True)
    print('shipgen: previews written', base)


main()
