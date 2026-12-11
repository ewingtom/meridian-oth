import * as THREE from 'three';

/**
 * Missile airframes.
 *
 * Every anti-ship round used to be one model at one of two scales, and every interceptor one
 * generic tube. These are the families a naval officer would tell apart at a glance: the
 * Harpoon-pattern sea-skimmer, the faceted stealth round, the Tomahawk, the Kalibr with its
 * narrower terminal dart, the ramjets that breathe through a nose ring (Oniks, Granit) or through
 * four side ducts (Moskit, YJ-12, Kh-31), the slim hypersonic and aeroballistic darts, the
 * Standard's long strakes, the Buk-pattern Shtil's long-chord wings, the bare S-300 tube, and the
 * small canard-steered rounds.
 *
 * Each is built at the round's real length and diameter, nose to +Z, origin at the body's centre,
 * once per weapon, and cloned for every round in a salvo (clones share geometry and materials).
 * A booster, where one rides on the tail, is a child tagged `userData.booster`; the view drops it
 * when the motor burns out.
 */

// ── materials ────────────────────────────────────────────────────────────────

const _mats = new Map();
function m(key, make) {
  if (!_mats.has(key)) _mats.set(key, make());
  return _mats.get(key);
}
const std = (color, metalness, roughness) =>
  new THREE.MeshStandardMaterial({ color, metalness, roughness, side: THREE.DoubleSide, envMapIntensity: 0.9 });

/**
 * Sheet-metal skin, generated from object space: section joints around the body every half metre
 * or so, a few longitudinal seams, and a faint panel-to-panel tonal drift. Without them a missile
 * is a solid of revolution, and up close in the weapon camera it read as a painted dowel.
 */
function skinned(mat, period = 0.55) {
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vMslPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvMslPos = position;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
varying vec3 vMslPos;
float mHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float mLine(float x, float period, float w) {
  float t = abs(fract(x / period + 0.5) - 0.5) * period;
  return 1.0 - smoothstep(0.0, w, t);
}`)
      .replace('#include <map_fragment>', `#include <map_fragment>
{
  vec3 P = vMslPos;
  float ang = atan(P.y, P.x);
  float joint = mLine(P.z, ${period.toFixed(3)}, 0.010);
  float seam = mLine(ang, 1.5708, 0.018) * 0.6;
  vec3 c = diffuseColor.rgb;
  c *= 1.0 - clamp(joint * 0.22 + seam * 0.12, 0.0, 0.3);
  c *= 1.0 + (mHash(floor(vec2(P.z / ${period.toFixed(3)}, ang * 0.64))) - 0.5) * 0.06;
  diffuseColor.rgb = c;
}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + (mHash(floor(vMslPos.xz * 3.0)) - 0.5) * 0.1, 0.05, 1.0);`);
  };
  mat.customProgramCacheKey = () => `msl-skin-${period}`;
  mat.needsUpdate = true;
  return mat;
}

/**
 * A navy's paint. American rounds are white with the yellow warhead band and the brown motor band
 * of the US marking code; Russian ones a grey-green with a red band; Chinese a pale grey with a
 * dark radome.
 */
function palette(nation, kind) {
  const n = nation === 'RU' ? 'RU' : nation === 'CN' ? 'CN' : 'US';
  const key = `${n}:${kind}`;
  return m(key, () => {
    const body = {
      US: kind === 'SAM' ? 0xe2e4e3 : 0xb9bec2,
      RU: kind === 'SAM' ? 0xcfd2c8 : 0x8f988c,
      CN: kind === 'SAM' ? 0xd5d8da : 0xaeb4b8,
    }[n];
    return {
      body: skinned(std(body, 0.1, 0.48)),
      radome: std(n === 'CN' ? 0x4a4f55 : n === 'RU' ? 0x6e7468 : 0xd8d6cc, 0.02, 0.66),
      dark: std(0x24272b, 0.35, 0.55),
      nozzle: std(0x34373a, 0.85, 0.35),
      bandA: std(n === 'US' ? 0xd8b02a : n === 'RU' ? 0x9a2c22 : 0xc9a12a, 0.1, 0.55),
      bandB: std(n === 'US' ? 0x7a5634 : 0x2d3034, 0.1, 0.6),
      booster: skinned(std(n === 'US' ? 0xd0d2d0 : 0x5f665c, 0.15, 0.55), 0.4),
    };
  });
}

// ── geometry helpers ─────────────────────────────────────────────────────────

/** A revolved body from [z, r] pairs, nose first. */
function lathe(profile, mat, seg = 16) {
  const pts = profile.map(([z, r]) => new THREE.Vector2(Math.max(0.0005, r), z));
  const geo = new THREE.LatheGeometry(pts, seg);
  geo.rotateX(Math.PI / 2);
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, mat);
}

/**
 * A faceted body: one polygonal cross-section carried through stations of [z, sx, sy, dy],
 * tail first. A station with zero scale closes to a point. Flat-shaded, because the facets are the
 * point of a stealth airframe.
 */
function loft(section, stations, mat) {
  const pos = [];
  const P = (s, i) => {
    const [z, sx, sy, dy = 0] = stations[s];
    const [x, y] = section[i % section.length];
    return [x * sx, y * sy + dy, z];
  };
  const n = section.length;
  for (let s = 0; s < stations.length - 1; s++) {
    for (let i = 0; i < n; i++) {
      const a = P(s, i), b = P(s, i + 1), c = P(s + 1, i + 1), d = P(s + 1, i);
      pos.push(...a, ...b, ...c, ...a, ...c, ...d);
    }
  }
  // Tail cap.
  const [z0, , , dy0 = 0] = stations[0];
  for (let i = 0; i < n; i++) pos.push(0, dy0, z0, ...P(0, i + 1), ...P(0, i));
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, mat);
}

/** A tapered fin plate standing out along +Y from its root, root centred on the origin. */
function finGeo(span, root, tip, sweep, thick) {
  const h = thick * 0.5;
  const r0 = root * 0.5, r1 = -root * 0.5;
  const t0 = r0 - sweep, t1 = t0 - tip;
  const v = [
    [-h, 0, r0], [h, 0, r0], [h, 0, r1], [-h, 0, r1],
    [-h * 0.4, span, t0], [h * 0.4, span, t0], [h * 0.4, span, t1], [-h * 0.4, span, t1],
  ];
  const idx = [0, 1, 2, 0, 2, 3, 4, 6, 5, 4, 7, 6, 0, 4, 5, 0, 5, 1, 3, 2, 6, 3, 6, 7, 1, 5, 6, 1, 6, 2, 0, 3, 7, 0, 7, 4];
  const pos = new Float32Array(idx.length * 3);
  idx.forEach((k, i) => pos.set(v[k], i * 3));
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.computeVertexNormals();
  return geo;
}

/**
 * A ring of fins around the body.
 * @param {number} n       how many
 * @param {number} roll    first fin's angle from the top, radians (PI/4 for an X)
 * @param {number} rootR   radius the roots sit at
 * @param {number} z       station of the root chord's centre
 */
function fins(g, { n = 4, roll = Math.PI / 4, rootR, z, span, root, tip, sweep = 0, thick, mat, only }) {
  const geo = finGeo(span, root, tip, sweep, thick);
  for (let i = 0; i < n; i++) {
    if (only && !only.includes(i)) continue;
    const arm = new THREE.Group();
    arm.rotation.z = roll + (i / n) * Math.PI * 2;
    const f = new THREE.Mesh(geo, mat);
    f.position.y = rootR;
    arm.add(f);
    arm.position.z = z;
    g.add(arm);
  }
}

/** A painted band round a cylindrical section. */
function band(g, R, z, w, mat, seg = 16) {
  const b = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.012, R * 1.012, w, seg, 1, true), mat);
  b.rotation.x = Math.PI / 2;
  b.position.z = z;
  g.add(b);
}

/** A nozzle cup on the tail. */
function nozzle(g, R, z, mat, k = 0.62) {
  const n = lathe([[z, R * k * 0.95], [z - R * 0.35, R * k], [z - R * 0.38, R * k * 0.8], [z - R * 0.1, R * k * 0.55]], mat, 14);
  g.add(n);
}

/** An ogive nose from the body radius to a point, as [z, r] pairs from the tip back. */
function ogive(zTip, len, R, k = 1, steps = 9) {
  const out = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;                 // 0 at tip, 1 at the shoulder
    out.push([zTip - t * len, R * Math.pow(Math.sin(t * Math.PI / 2), k)]);
  }
  return out;
}

/** A grid fin: a lattice frame standing out from the body, its cells facing the airflow. */
function gridFin(g, { roll, rootR, z, w, h, depth, mat }) {
  const arm = new THREE.Group();
  arm.rotation.z = roll;
  arm.position.z = z;
  const bar = (bw, bh, x, y) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, depth), mat);
    b.position.set(x, rootR + y, 0);
    arm.add(b);
  };
  const t = Math.max(0.006, w * 0.05);
  bar(w, t, 0, h); bar(t, h, -w / 2, h / 2); bar(t, h, w / 2, h / 2); bar(w, t, 0, 0.0);
  for (let i = 1; i < 3; i++) bar(t * 0.6, h, -w / 2 + (w * i) / 3, h / 2);
  for (let i = 1; i < 4; i++) bar(w, t * 0.6, 0, (h * i) / 4);
  g.add(arm);
}

// ── families ─────────────────────────────────────────────────────────────────
// Each takes the round's length L and body radius R in metres and its paint P.

const D = {
  /** Harpoon / Kh-35 / YJ-83 pattern: a plain tube, cruciform mid wings and tail fins, ventral inlet. */
  skimmer(L, R, P) {
    const g = new THREE.Group();
    g.add(lathe([...ogive(L / 2, L * 0.13, R, 0.7), [-L * 0.46, R], [-L * 0.5, R * 0.86]], P.body));
    g.add(lathe(ogive(L / 2, L * 0.13, R * 1.006, 0.7).slice(0, 6), P.radome));
    band(g, R, L * 0.2, L * 0.03, P.bandA);
    fins(g, { rootR: R * 0.9, z: -L * 0.02, span: R * 1.9, root: L * 0.15, tip: L * 0.07, sweep: L * 0.06, thick: R * 0.08, mat: P.body });
    fins(g, { rootR: R * 0.9, z: -L * 0.42, span: R * 1.3, root: L * 0.1, tip: L * 0.05, sweep: L * 0.04, thick: R * 0.08, mat: P.body });
    const inlet = new THREE.Mesh(new THREE.BoxGeometry(R * 0.9, R * 0.5, L * 0.2), P.dark);
    inlet.position.set(0, -R * 1.05, -L * 0.18);
    g.add(inlet);
    nozzle(g, R, -L / 2, P.nozzle);
    return g;
  },

  /** Tomahawk: long round-nosed tube, plank wings, cruciform tail, ventral scoop; a booster on launch. */
  tomahawk(L, R, P) {
    const g = new THREE.Group();
    g.add(lathe([...ogive(L / 2, L * 0.07, R, 0.45), [-L * 0.47, R], [-L * 0.5, R * 0.8]], P.body));
    band(g, R, L * 0.33, L * 0.02, P.bandA);
    band(g, R, -L * 0.3, L * 0.02, P.bandB);
    // Pop-out plank wings, unswept, under the body's centreline.
    fins(g, { n: 2, roll: Math.PI / 2, rootR: R * 0.6, z: L * 0.02, span: L * 0.2, root: L * 0.07, tip: L * 0.06, sweep: L * 0.008, thick: R * 0.07, mat: P.body });
    fins(g, { rootR: R * 0.9, z: -L * 0.44, span: R * 1.6, root: L * 0.07, tip: L * 0.04, sweep: L * 0.035, thick: R * 0.07, mat: P.body });
    const scoop = new THREE.Mesh(new THREE.BoxGeometry(R * 0.8, R * 0.42, L * 0.12), P.dark);
    scoop.position.set(0, -R * 0.98, -L * 0.28);
    g.add(scoop);
    nozzle(g, R, -L / 2, P.nozzle, 0.5);
    booster(g, L, R, P, { len: L * 0.12, k: 1.0 });
    return g;
  },

  /** LRASM / JASSM: a faceted trapezoid body with a chisel nose, swept shoulder wings and one fin. */
  stealth(L, R, P) {
    const g = new THREE.Group();
    const W = R * 1.25, H = R * 0.85;
    const sec = [[-1, -0.55], [1, -0.55], [0.62, 0.45], [0.25, 0.62], [-0.25, 0.62], [-0.62, 0.45]];
    g.add(loft(sec, [
      [-L / 2, W * 0.78, H * 0.72, 0], [-L * 0.38, W, H, 0], [L * 0.22, W, H, 0],
      [L * 0.38, W * 0.82, H * 0.7, -H * 0.12], [L / 2, W * 0.12, H * 0.08, -H * 0.3],
    ], P.body));
    fins(g, { n: 2, roll: Math.PI / 2, rootR: 0, z: L * 0.02, span: L * 0.32, root: L * 0.16, tip: L * 0.06, sweep: L * 0.12, thick: R * 0.06, mat: P.body });
    g.children.slice(-2).forEach((a) => { a.position.y = H * 0.5; });
    fins(g, { n: 1, roll: 0, rootR: H * 0.45, z: -L * 0.42, span: R * 1.2, root: L * 0.12, tip: L * 0.05, sweep: L * 0.07, thick: R * 0.06, mat: P.body });
    const inlet = new THREE.Mesh(new THREE.BoxGeometry(W * 0.7, H * 0.18, L * 0.16), P.dark);
    inlet.position.set(0, -H * 0.6, -L * 0.05);
    g.add(inlet);
    return g;
  },

  /** NSM / JSM: a smaller faceted body with a wedge nose, folding wings and an X tail. */
  nsm(L, R, P) {
    const g = new THREE.Group();
    const W = R * 1.2, H = R * 0.9;
    const sec = [[-1, -0.4], [-0.55, -0.75], [0.55, -0.75], [1, -0.4], [0.55, 0.7], [-0.55, 0.7]];
    g.add(loft(sec, [
      [-L / 2, W * 0.75, H * 0.75, 0], [L * 0.18, W, H, 0], [L * 0.35, W * 0.86, H * 0.8, 0],
      [L / 2, W * 0.05, H * 0.35, -H * 0.15],
    ], P.body));
    fins(g, { n: 2, roll: Math.PI / 2, rootR: W * 0.7, z: L * 0.0, span: L * 0.13, root: L * 0.13, tip: L * 0.06, sweep: L * 0.07, thick: R * 0.06, mat: P.body });
    fins(g, { rootR: R * 0.8, z: -L * 0.43, span: R * 1.15, root: L * 0.09, tip: L * 0.04, sweep: L * 0.04, thick: R * 0.07, mat: P.body });
    for (const s of [-1, 1]) {
      const inlet = new THREE.Mesh(new THREE.BoxGeometry(W * 0.22, H * 0.3, L * 0.14), P.dark);
      inlet.position.set(s * W * 0.72, -H * 0.4, -L * 0.1);
      g.add(inlet);
    }
    return g;
  },

  /** Kalibr / Klub / YJ-18: a cruise body with plank wings, ahead of it a narrower supersonic dart. */
  kalibr(L, R, P) {
    const g = new THREE.Group();
    const r2 = R * 0.72, zs = L * 0.08;
    g.add(lathe([
      ...ogive(L / 2, L * 0.1, r2, 0.65), [zs + L * 0.01, r2], [zs, R * 0.97], [-L * 0.47, R], [-L * 0.5, R * 0.86],
    ], P.body));
    g.add(lathe(ogive(L / 2, L * 0.1, r2 * 1.006, 0.65).slice(0, 6), P.radome));
    band(g, r2, L * 0.28, L * 0.025, P.bandA);
    band(g, R, zs - L * 0.02, L * 0.02, P.dark);
    // The dart's own control fins, just ahead of the joint.
    fins(g, { rootR: r2 * 0.95, z: zs + L * 0.05, span: r2 * 0.9, root: L * 0.06, tip: L * 0.025, sweep: L * 0.03, thick: R * 0.06, mat: P.body });
    // Sustainer's plank wings, folded out of the body's flanks.
    fins(g, { n: 2, roll: Math.PI / 2, rootR: R * 0.85, z: -L * 0.12, span: L * 0.17, root: L * 0.06, tip: L * 0.05, sweep: L * 0.01, thick: R * 0.06, mat: P.body });
    fins(g, { rootR: R * 0.9, z: -L * 0.43, span: R * 1.15, root: L * 0.07, tip: L * 0.04, sweep: L * 0.03, thick: R * 0.07, mat: P.body });
    const inlet = new THREE.Mesh(new THREE.BoxGeometry(R * 0.7, R * 0.4, L * 0.12), P.dark);
    inlet.position.set(0, -R * 1.0, -L * 0.3);
    g.add(inlet);
    nozzle(g, R, -L / 2, P.nozzle, 0.55);
    // The launch booster wears grid fins.
    booster(g, L, R, P, { len: L * 0.16, k: 1.0, grid: true });
    return g;
  },

  /** Oniks / Brahmos pattern: annular nose intake round a central cone, trapezoid wings, X tail. */
  oniks(L, R, P) {
    const g = new THREE.Group();
    noseRing(g, L, R, P, 0.09);
    fins(g, { rootR: R * 0.92, z: -L * 0.12, span: R * 1.25, root: L * 0.14, tip: L * 0.08, sweep: L * 0.05, thick: R * 0.07, mat: P.body });
    fins(g, { rootR: R * 0.92, z: -L * 0.43, span: R * 1.15, root: L * 0.09, tip: L * 0.045, sweep: L * 0.045, thick: R * 0.07, mat: P.body });
    band(g, R, L * 0.25, L * 0.02, P.bandA);
    nozzle(g, R, -L / 2, P.nozzle, 0.75);
    return g;
  },

  /** Granit / Vulkan / Bazalt: the big nose-ring ramjet, cropped-delta wings, a ring booster. */
  granit(L, R, P) {
    const g = new THREE.Group();
    noseRing(g, L, R, P, 0.06);
    fins(g, { n: 2, roll: Math.PI / 2, rootR: R * 0.85, z: -L * 0.15, span: R * 1.9, root: L * 0.22, tip: L * 0.07, sweep: L * 0.13, thick: R * 0.07, mat: P.body });
    fins(g, { rootR: R * 0.9, z: -L * 0.43, span: R * 1.2, root: L * 0.1, tip: L * 0.04, sweep: L * 0.05, thick: R * 0.07, mat: P.body });
    const keel = new THREE.Mesh(new THREE.BoxGeometry(R * 0.5, R * 0.35, L * 0.34), P.body);
    keel.position.set(0, -R * 0.95, -L * 0.12);
    g.add(keel);
    band(g, R, L * 0.2, L * 0.02, P.bandA);
    nozzle(g, R, -L / 2, P.nozzle, 0.7);
    booster(g, L, R, P, { len: L * 0.1, k: 1.05 });
    return g;
  },

  /** Moskit / YJ-12 / Kh-31: four ramjet ducts along the body, small mid wings, X tail. */
  ducted(L, R, P) {
    const g = new THREE.Group();
    g.add(lathe([...ogive(L / 2, L * 0.17, R, 0.7), [-L * 0.47, R], [-L * 0.5, R * 0.9]], P.body));
    g.add(lathe(ogive(L / 2, L * 0.17, R * 1.006, 0.7).slice(0, 5), P.radome));
    for (let i = 0; i < 4; i++) {
      const arm = new THREE.Group();
      arm.rotation.z = Math.PI / 4 + (i * Math.PI) / 2;
      const duct = new THREE.Mesh(new THREE.BoxGeometry(R * 0.5, R * 0.42, L * 0.42), P.body);
      duct.position.set(0, R * 1.05, -L * 0.12);
      const mouth = new THREE.Mesh(new THREE.BoxGeometry(R * 0.38, R * 0.3, R * 0.05), P.dark);
      mouth.position.set(0, R * 1.07, -L * 0.12 + L * 0.21 + R * 0.01);
      arm.add(duct, mouth);
      g.add(arm);
    }
    fins(g, { roll: 0, rootR: R * 0.95, z: -L * 0.02, span: R * 0.95, root: L * 0.12, tip: L * 0.05, sweep: L * 0.06, thick: R * 0.07, mat: P.body });
    fins(g, { roll: 0, rootR: R * 0.95, z: -L * 0.44, span: R * 1.0, root: L * 0.08, tip: L * 0.04, sweep: L * 0.035, thick: R * 0.07, mat: P.body });
    band(g, R, L * 0.17, L * 0.02, P.bandA);
    nozzle(g, R, -L / 2, P.nozzle, 0.7);
    return g;
  },

  /** P-15 Termit / P-120: an old aeroplane of a missile — fat body, mid delta wings, a fin and tailplanes. */
  termit(L, R, P) {
    const g = new THREE.Group();
    g.add(lathe([...ogive(L / 2, L * 0.16, R, 0.6), [-L * 0.4, R], [-L * 0.5, R * 0.7]], P.body));
    g.add(lathe(ogive(L / 2, L * 0.16, R * 1.006, 0.6).slice(0, 5), P.radome));
    fins(g, { n: 2, roll: Math.PI / 2, rootR: R * 0.7, z: -L * 0.05, span: R * 2.0, root: L * 0.3, tip: L * 0.06, sweep: L * 0.22, thick: R * 0.06, mat: P.body });
    fins(g, { n: 1, roll: 0, rootR: R * 0.8, z: -L * 0.4, span: R * 1.5, root: L * 0.16, tip: L * 0.06, sweep: L * 0.1, thick: R * 0.06, mat: P.body });
    fins(g, { n: 2, roll: Math.PI / 2, rootR: R * 0.7, z: -L * 0.42, span: R * 1.0, root: L * 0.1, tip: L * 0.04, sweep: L * 0.05, thick: R * 0.06, mat: P.body });
    nozzle(g, R, -L / 2, P.nozzle, 0.6);
    return g;
  },

  /** Zircon: a long slender scramjet body, a ventral wedge inlet, small tail fins. */
  zircon(L, R, P) {
    const g = new THREE.Group();
    g.add(lathe([...ogive(L / 2, L * 0.3, R, 0.85, 12), [-L * 0.48, R], [-L * 0.5, R * 0.85]], P.body));
    g.add(lathe(ogive(L / 2, L * 0.3, R * 1.006, 0.85, 12).slice(0, 4), P.dark));
    const sec = [[-1, 0], [1, 0], [0.7, -1], [-0.7, -1]];
    const wedge = loft(sec, [[-L * 0.3, R * 0.75, R * 0.55, -R * 0.62], [L * 0.05, R * 0.75, R * 0.55, -R * 0.62], [L * 0.16, R * 0.4, R * 0.05, -R * 0.62]], P.dark);
    g.add(wedge);
    fins(g, { rootR: R * 0.9, z: -L * 0.45, span: R * 0.95, root: L * 0.08, tip: L * 0.03, sweep: L * 0.05, thick: R * 0.07, mat: P.body });
    nozzle(g, R, -L / 2, P.nozzle, 0.75);
    return g;
  },

  /** YJ-20 / Kinzhal: an aeroballistic dart — long cone, a short flare aft, four small fins. */
  dart(L, R, P) {
    const g = new THREE.Group();
    g.add(lathe([[L / 2, 0.002], [L * 0.1, R * 0.9], [-L * 0.36, R], [-L * 0.46, R * 1.12], [-L * 0.5, R * 1.1]], P.body, 18));
    g.add(lathe([[L / 2, 0.002], [L * 0.38, R * 0.3]], P.dark, 18));
    band(g, R, -L * 0.2, L * 0.03, P.bandA);
    fins(g, { rootR: R * 1.0, z: -L * 0.44, span: R * 0.8, root: L * 0.1, tip: L * 0.05, sweep: L * 0.05, thick: R * 0.08, mat: P.dark });
    nozzle(g, R * 1.1, -L / 2, P.nozzle, 0.8);
    return g;
  },

  /** Kh-22 / Kh-32: a big supersonic body under low delta wings, a tall fin above and a ventral one below. */
  kitchen(L, R, P) {
    const g = new THREE.Group();
    g.add(lathe([...ogive(L / 2, L * 0.16, R, 0.7), [-L * 0.46, R], [-L * 0.5, R * 0.8]], P.body));
    g.add(lathe(ogive(L / 2, L * 0.16, R * 1.006, 0.7).slice(0, 7), P.radome));
    fins(g, { n: 2, roll: Math.PI / 2, rootR: R * 0.6, z: -L * 0.1, span: R * 1.8, root: L * 0.3, tip: L * 0.04, sweep: L * 0.24, thick: R * 0.05, mat: P.body });
    fins(g, { n: 2, roll: 0, rootR: R * 0.9, z: -L * 0.4, span: R * 1.3, root: L * 0.16, tip: L * 0.05, sweep: L * 0.1, thick: R * 0.05, mat: P.body });
    fins(g, { n: 2, roll: Math.PI / 2, rootR: R * 0.9, z: -L * 0.44, span: R * 0.8, root: L * 0.08, tip: L * 0.04, sweep: L * 0.04, thick: R * 0.05, mat: P.body });
    nozzle(g, R, -L / 2, P.nozzle, 0.75);
    return g;
  },

  /** Anti-radiation rockets: slim body, long-chord cropped-delta mid wings, X tail. */
  arm(L, R, P) {
    const g = new THREE.Group();
    g.add(lathe([...ogive(L / 2, L * 0.13, R, 0.75), [-L * 0.48, R], [-L * 0.5, R * 0.85]], P.body));
    g.add(lathe(ogive(L / 2, L * 0.13, R * 1.006, 0.75).slice(0, 6), P.radome));
    fins(g, { rootR: R * 0.95, z: L * 0.02, span: R * 1.4, root: L * 0.22, tip: L * 0.05, sweep: L * 0.16, thick: R * 0.07, mat: P.body });
    fins(g, { rootR: R * 0.95, z: -L * 0.44, span: R * 1.3, root: L * 0.08, tip: L * 0.04, sweep: L * 0.035, thick: R * 0.07, mat: P.body });
    band(g, R, L * 0.25, L * 0.025, P.bandA);
    band(g, R, -L * 0.25, L * 0.025, P.bandB);
    nozzle(g, R, -L / 2, P.nozzle, 0.6);
    return g;
  },

  // ── interceptors ───────────────────────────────────────────────────────────

  /** Standard Missile: long low dorsal strakes, clipped tail controls; SM-6 rides a fat booster. */
  standard(L, R, P, o) {
    const g = new THREE.Group();
    g.add(lathe([...ogive(L / 2, L * 0.13, R, 0.75), [-L * 0.48, R], [-L * 0.5, R * 0.9]], P.body));
    g.add(lathe(ogive(L / 2, L * 0.13, R * 1.006, 0.75).slice(0, 4), P.radome));
    band(g, R, L * 0.25, L * 0.025, P.bandA);
    band(g, R, -L * 0.05, L * 0.025, P.bandB);
    fins(g, { rootR: R * 0.95, z: -L * 0.08, span: R * 0.55, root: L * 0.5, tip: L * 0.38, sweep: L * 0.06, thick: R * 0.05, mat: P.body });
    fins(g, { rootR: R * 0.95, z: -L * 0.44, span: R * 1.35, root: L * 0.1, tip: L * 0.05, sweep: L * 0.04, thick: R * 0.06, mat: P.body });
    nozzle(g, R, -L / 2, P.nozzle, 0.6);
    if (o?.booster) booster(g, L, R, P, { len: L * 0.26, k: 1.55, fins: true });
    return g;
  },

  /** ESSM / 9M96 / small VLS rounds: a slender tube, short strakes, tail controls. */
  slender(L, R, P) {
    const g = new THREE.Group();
    g.add(lathe([...ogive(L / 2, L * 0.12, R, 0.75), [-L * 0.48, R], [-L * 0.5, R * 0.9]], P.body));
    g.add(lathe(ogive(L / 2, L * 0.12, R * 1.006, 0.75).slice(0, 4), P.radome));
    band(g, R, L * 0.26, L * 0.03, P.bandA);
    fins(g, { rootR: R * 0.95, z: -L * 0.15, span: R * 0.45, root: L * 0.28, tip: L * 0.22, sweep: L * 0.04, thick: R * 0.06, mat: P.body });
    fins(g, { rootR: R * 0.95, z: -L * 0.44, span: R * 1.5, root: L * 0.1, tip: L * 0.04, sweep: L * 0.05, thick: R * 0.07, mat: P.body });
    nozzle(g, R, -L / 2, P.nozzle, 0.6);
    return g;
  },

  /** S-300F / Rif / HHQ-9: a bare, heavy tube with four small tail fins. */
  s300(L, R, P) {
    const g = new THREE.Group();
    g.add(lathe([...ogive(L / 2, L * 0.15, R, 0.7), [-L * 0.48, R], [-L * 0.5, R * 0.92]], P.body));
    g.add(lathe(ogive(L / 2, L * 0.15, R * 1.006, 0.7).slice(0, 5), P.radome));
    band(g, R, L * 0.22, L * 0.025, P.bandA);
    band(g, R, -L * 0.1, L * 0.012, P.dark);
    fins(g, { roll: 0, rootR: R * 0.95, z: -L * 0.43, span: R * 0.85, root: L * 0.12, tip: L * 0.07, sweep: L * 0.04, thick: R * 0.06, mat: P.body });
    fins(g, { roll: 0, rootR: R * 0.95, z: -L * 0.3, span: R * 0.35, root: L * 0.12, tip: L * 0.09, sweep: L * 0.02, thick: R * 0.05, mat: P.body });
    nozzle(g, R, -L / 2, P.nozzle, 0.7);
    return g;
  },

  /** Shtil / Uragan / HHQ-16: the Buk round — four long-chord, low wings and tail controls. */
  buk(L, R, P) {
    const g = new THREE.Group();
    g.add(lathe([...ogive(L / 2, L * 0.14, R, 0.7), [-L * 0.48, R], [-L * 0.5, R * 0.9]], P.body));
    g.add(lathe(ogive(L / 2, L * 0.14, R * 1.006, 0.7).slice(0, 5), P.radome));
    band(g, R, L * 0.24, L * 0.025, P.bandA);
    fins(g, { roll: 0, rootR: R * 0.95, z: -L * 0.15, span: R * 1.15, root: L * 0.36, tip: L * 0.12, sweep: L * 0.22, thick: R * 0.05, mat: P.body });
    fins(g, { roll: 0, rootR: R * 0.95, z: -L * 0.45, span: R * 1.05, root: L * 0.08, tip: L * 0.04, sweep: L * 0.04, thick: R * 0.06, mat: P.body });
    nozzle(g, R, -L / 2, P.nozzle, 0.6);
    return g;
  },

  /** RAM / Sidewinder / R-73 / short-range rounds: canards at the nose, fins at the tail. */
  canard(L, R, P) {
    const g = new THREE.Group();
    g.add(lathe([[L / 2, R * 0.55], [L * 0.49, R * 0.8], ...ogive(L * 0.48, L * 0.03, R, 0.6).slice(1), [-L * 0.49, R], [-L * 0.5, R * 0.9]], P.body));
    const dome = new THREE.Mesh(new THREE.SphereGeometry(R * 0.56, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), P.dark);
    dome.rotation.x = Math.PI / 2;
    dome.position.z = L / 2;
    g.add(dome);
    band(g, R, L * 0.3, L * 0.03, P.bandA);
    fins(g, { rootR: R * 0.95, z: L * 0.36, span: R * 1.3, root: L * 0.06, tip: L * 0.015, sweep: L * 0.04, thick: R * 0.07, mat: P.body });
    fins(g, { rootR: R * 0.95, z: -L * 0.43, span: R * 1.7, root: L * 0.1, tip: L * 0.03, sweep: L * 0.07, thick: R * 0.07, mat: P.body });
    nozzle(g, R, -L / 2, P.nozzle, 0.6);
    return g;
  },

  /** AMRAAM / PL-12 / PL-15 / R-27 / R-33 / R-37M: small mid wings and tail controls. */
  aam(L, R, P) {
    const g = new THREE.Group();
    g.add(lathe([...ogive(L / 2, L * 0.11, R, 0.75), [-L * 0.48, R], [-L * 0.5, R * 0.9]], P.body));
    g.add(lathe(ogive(L / 2, L * 0.11, R * 1.006, 0.75).slice(0, 5), P.radome));
    band(g, R, L * 0.27, L * 0.03, P.bandA);
    fins(g, { rootR: R * 0.95, z: L * 0.02, span: R * 1.2, root: L * 0.1, tip: L * 0.02, sweep: L * 0.07, thick: R * 0.06, mat: P.body });
    fins(g, { rootR: R * 0.95, z: -L * 0.44, span: R * 1.4, root: L * 0.08, tip: L * 0.04, sweep: L * 0.035, thick: R * 0.06, mat: P.body });
    nozzle(g, R, -L / 2, P.nozzle, 0.6);
    return g;
  },

  /** R-77: strakes along the body and the unmistakable lattice fins on the tail. */
  r77(L, R, P) {
    const g = new THREE.Group();
    g.add(lathe([...ogive(L / 2, L * 0.11, R, 0.7), [-L * 0.48, R], [-L * 0.5, R * 0.9]], P.body));
    g.add(lathe(ogive(L / 2, L * 0.11, R * 1.006, 0.7).slice(0, 5), P.radome));
    fins(g, { rootR: R * 0.95, z: -L * 0.05, span: R * 0.5, root: L * 0.3, tip: L * 0.26, sweep: L * 0.02, thick: R * 0.05, mat: P.body });
    for (let i = 0; i < 4; i++) {
      gridFin(g, { roll: Math.PI / 4 + (i * Math.PI) / 2, rootR: R * 0.95, z: -L * 0.47, w: R * 1.3, h: R * 1.4, depth: L * 0.02, mat: P.dark });
    }
    nozzle(g, R, -L / 2, P.nozzle, 0.6);
    return g;
  },
};

/** The annular nose intake of a ramjet, with the radome as its centre-body. */
function noseRing(g, L, R, P, coneK) {
  const zf = L / 2 - L * coneK;           // the intake lip's station
  g.add(lathe([
    [zf - L * 0.002, R * 0.62], [zf, R * 0.74], [zf - L * 0.04, R * 0.94], [zf - L * 0.1, R],
    [-L * 0.47, R], [-L * 0.5, R * 0.88],
  ], P.body));
  // The duct's dark throat, and the cone standing in it.
  const throat = new THREE.Mesh(new THREE.CircleGeometry(R * 0.66, 18), P.dark);
  throat.position.z = zf - L * 0.01;
  g.add(throat);
  g.add(lathe([[L / 2, 0.002], [L / 2 - L * coneK * 0.6, R * 0.32], [zf - L * 0.01, R * 0.42]], P.radome, 16));
}

/**
 * A launch booster on the tail, dropped by the view once the motor burns out.
 * @param {number} len  booster length, metres
 * @param {number} k    its radius as a multiple of the body's
 */
function booster(g, L, R, P, { len, k = 1, fins: withFins = false, grid = false }) {
  const b = new THREE.Group();
  const Rb = R * k;
  b.add(lathe([[-L / 2 + R * 0.05, Rb * 0.9], [-L / 2, Rb], [-L / 2 - len, Rb], [-L / 2 - len - Rb * 0.25, Rb * 0.7]], P.booster, 16));
  band({ add: (x) => b.add(x) }, Rb, -L / 2 - len * 0.12, len * 0.06, P.bandB);
  if (withFins) fins(b, { rootR: Rb * 0.95, z: -L / 2 - len * 0.78, span: Rb * 1.1, root: len * 0.35, tip: len * 0.2, sweep: len * 0.1, thick: R * 0.06, mat: P.booster });
  if (grid) {
    for (let i = 0; i < 4; i++) {
      gridFin(b, { roll: Math.PI / 4 + (i * Math.PI) / 2, rootR: Rb * 0.95, z: -L / 2 - len * 0.85, w: Rb * 1.5, h: Rb * 1.3, depth: len * 0.05, mat: P.dark });
    }
  }
  b.userData.booster = true;
  b.userData.boosterLen = len + Rb * 0.25;
  g.add(b);
}

// ── which airframe each weapon is ────────────────────────────────────────────

const DESIGN = {
  HARPOON: 'skimmer', RU_ASM_KH35: 'skimmer', CN_ASM_YJ83: 'skimmer', CN_ASM_YJ82: 'skimmer',
  CN_ASM_KD88: 'skimmer', RU_ASM_KH59MK: 'skimmer', CN_ASM_YJ62: 'skimmer',
  US_ASM_MST: 'tomahawk',
  LRASM: 'stealth', NSM: 'nsm', US_ASM_JSM: 'nsm',
  RU_ASM_3M54: 'kalibr', CN_ASM_3M54E: 'kalibr', CN_ASM_YJ18: 'kalibr',
  RU_ASM_P800: 'oniks',
  RU_ASM_P700: 'granit', RU_ASM_P1000: 'granit',
  RU_ASM_P270: 'ducted', CN_ASM_MOSKIT: 'ducted', CN_ASM_YJ12: 'ducted', RU_ASM_KH31: 'ducted', CN_ASM_YJ91: 'ducted',
  RU_ASM_P15: 'termit', RU_ASM_P120: 'termit',
  RU_ASM_3M22: 'zircon',
  CN_ASM_YJ20: 'dart', RU_ALBM_KINZHAL: 'dart',
  RU_ASM_KH22: 'kitchen', RU_ASM_KH32: 'kitchen',
  RU_ARM_KH58: 'arm', US_ARM_AARGMER: 'arm',
  SM2: 'standard', US_SAM_SM6: 'standard', US_AAM_AIM174: 'standard',
  ESSM: 'slender', RU_SAM_REDUT_9M96: 'slender', RU_SAM_REDUT_9M100: 'slender', CN_SAM_HHQ10: 'canard',
  RU_SAM_S300F: 's300', RU_SAM_S300FM: 's300', CN_SAM_RIF: 's300', CN_SAM_HHQ9: 's300', CN_SAM_HHQ9B: 's300',
  RU_SAM_SHTIL1: 'buk', CN_SAM_SHTIL: 'buk', RU_SAM_URAGAN: 'buk', CN_SAM_HHQ16: 'buk',
  RAM: 'canard', SIDEWINDER: 'canard', RU_AAM_R73: 'canard', CN_AAM_PL10: 'canard', CN_AAM_PL8: 'canard',
  RU_SAM_IGLA_GIBKA: 'canard', RU_SAM_OSAMA: 'canard', CN_SAM_HHQ7: 'canard', RU_SAM_KINZHAL: 'canard',
  AMRAAM: 'aam', CN_AAM_PL12: 'aam', CN_AAM_PL15: 'aam', RU_AAM_R27: 'aam', RU_AAM_R33: 'aam', RU_AAM_R37M: 'aam',
  RU_AAM_R77: 'r77',
};

/** Rounds that ride a separable booster out of the launcher. */
const BOOSTED = new Set(['US_SAM_SM6']);

/**
 * Sizes the database does not publish, for drawing only. The P-1000 is the P-500's airframe; the
 * HHQ-9B the HHQ-9's; the NSM and JSM are given an equivalent body diameter for their faceted
 * section; the YJ-20's figures are an estimate from launch-cell imagery.
 */
const DIMS = {
  RU_ASM_P1000: [11.7, 0.88], CN_SAM_HHQ9B: [6.8, 0.7], NSM: [3.96, 0.5], US_ASM_JSM: [4.0, 0.5], CN_ASM_YJ20: [8.0, 0.85],
};

/** The family a weapon is drawn as. */
export function missileDesign(def) {
  if (DESIGN[def.id]) return DESIGN[def.id];
  if (def.category === 'SAM') return (def.speed || 0) > 1500 ? 's300' : 'slender';
  if ((def.speed || 0) > 1200) return 'dart';
  if ((def.speed || 0) > 500) return 'ducted';
  return 'skimmer';
}

/** Length and body diameter in metres. */
export function missileDims(def) {
  const d = DIMS[def.id];
  const sam = def.category === 'SAM';
  const big = (def.warhead || 200) > 400;
  return {
    len: def.length || d?.[0] || (sam ? 5.2 : big ? 11 : 5.5),
    dia: def.diameter || d?.[1] || (sam ? 0.34 : big ? 0.84 : 0.4),
  };
}

const _templates = new Map();

/**
 * A ready airframe for this weapon: a clone of one built once per weapon id.
 * @returns {THREE.Group} nose +Z, centred, in metres; `userData.booster` marks a booster child.
 */
export function buildMissile(def) {
  let t = _templates.get(def.id);
  if (!t) {
    const { len, dia } = missileDims(def);
    const kind = def.category === 'SAM' ? 'SAM' : 'ASM';
    const P = palette(def.nation, kind);
    const design = missileDesign(def);
    t = D[design](len, dia / 2, P, { booster: BOOSTED.has(def.id) });
    t.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
    t.userData.design = design;
    _templates.set(def.id, t);
  }
  const g = t.clone(true);
  g.userData.design = t.userData.design;
  g.traverse((o) => { if (o.userData.booster) g.userData.booster = o; });
  return g;
}
