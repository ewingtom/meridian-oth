import * as THREE from 'three';
import { SKY_LAYER } from './SkyLayerPass.js';

/*
 * The view from under the sea.
 *
 * A submarine at depth was invisible: the sea surface is opaque, the chase
 * camera could not go below 3.5 m, and the boat was drawn at a third of her
 * depth and not at all below 55 m. The camera now follows her down (see
 * CameraDirector), and this module supplies what it sees there.
 *
 * Water is fog. Everything seen through it fades into the water's own colour
 * within a few hundred metres, and that colour is brighter looking up toward
 * the light than looking down. Three pieces draw it, and they have to agree
 * exactly or a seam shows where one hands over to the next:
 *
 *   1. three.js's fog slot, for every ordinary material (hulls, weapons,
 *      particles). The stock fog fades to one flat colour; the chunks are
 *      replaced below so it fades to the same up-bright gradient as the rest.
 *   2. The sea surface seen from below (ocean.js, the uUnder branch).
 *   3. A backdrop sphere, standing in for the sky dome, which is hidden.
 *
 * All three evaluate uwWater(), defined once here. Colours are LINEAR, as the
 * grade pass expects, not display values.
 *
 * The fog object stays on the scene all the time with a density of zero above
 * water. Swapping scene.fog between null and a fog would recompile every
 * material in the game on the first dive; a zero density costs one exp().
 */

/** Water colour in a direction with vertical component y, from the up-looking colour. */
export const UW_WATER_GLSL = /* glsl */`
vec3 uwWater(vec3 base, float y) {
  float t = clamp(y * 0.5 + 0.5, 0.0, 1.0);
  // Up toward the light: full. Level: about two fifths. Straight down: a tenth,
  // and bluer, because the long path has lost what green it had.
  float g = 0.10 + 0.90 * pow(t, 1.6);
  return base * g * mix(vec3(0.62, 0.86, 1.14), vec3(1.0), t);
}
`;

/**
 * Sun shafts. Parallel beams through the water converge, in perspective, on
 * the point the sun appears at — so they are streaks radiating from that
 * direction. uUwAxis is that direction; uUwShaft is their strength, which
 * falls to nothing with depth and under cloud.
 */
export const UW_SHAFT_GLSL = /* glsl */`
uniform vec3 uUwAxis;
uniform float uUwShaft;
uniform float uUwTime;
float uwShafts(vec3 d) {
  if (uUwShaft < 0.002) return 0.0;
  vec3 a = normalize(uUwAxis);
  vec3 e1 = normalize(cross(a, vec3(0.0, 0.0, 1.0)));
  vec3 e2 = cross(a, e1);
  float c = dot(d, a);
  float phi = atan(dot(d, e2), dot(d, e1));
  // Several incommensurate trains, so the beams come in uneven clumps of
  // uneven width and never repeat round the circle.
  float s = sin(phi * 11.0 + uUwTime * 0.21) * sin(phi * 23.0 - uUwTime * 0.16 + 1.7)
          + 0.55 * sin(phi * 47.0 + uUwTime * 0.33 + 4.1)
          + 0.35 * sin(phi * 83.0 - uUwTime * 0.27 + 2.3);
  s = smoothstep(0.25, 1.75, s);
  // Strongest a little off the sun's own direction, gone by the level.
  float cone = smoothstep(-0.05, 0.75, c) * (1.0 - smoothstep(0.985, 1.0, c) * 0.6);
  return s * cone * uUwShaft;
}
`;

// ── the fog slot ───────────────────────────────────────────────────────────
// Replaced once, at import, before any material has been compiled. Linear and
// near/far fog (unused in this game) keep the stock behaviour.
THREE.ShaderChunk.fog_pars_vertex = /* glsl */`
#ifdef USE_FOG
  varying float vFogDepth;
  varying vec3 vFogDir;
#endif
`;
THREE.ShaderChunk.fog_vertex = /* glsl */`
#ifdef USE_FOG
  vFogDepth = length( mvPosition.xyz );
  // View space back to world space: the view matrix's rotation, transposed.
  vFogDir = mvPosition.xyz * mat3( viewMatrix );
#endif
`;
THREE.ShaderChunk.fog_pars_fragment = /* glsl */`
#ifdef USE_FOG
  uniform vec3 fogColor;
  varying float vFogDepth;
  varying vec3 vFogDir;
  #ifdef FOG_EXP2
    uniform float fogDensity;
    ${UW_WATER_GLSL}
  #else
    uniform float fogNear;
    uniform float fogFar;
  #endif
#endif
`;
THREE.ShaderChunk.fog_fragment = /* glsl */`
#ifdef USE_FOG
  #ifdef FOG_EXP2
    float fogFactor = 1.0 - exp( - fogDensity * vFogDepth );
    gl_FragColor.rgb = mix( gl_FragColor.rgb, uwWater( fogColor, normalize( vFogDir ).y ), fogFactor );
  #else
    float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
    gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
  #endif
#endif
`;

/** How far you can see: transmission is exp(-density * metres). */
const DENSITY = 0.0036;

/**
 * Uniform holders shared with materials outside this module (the submarine
 * hulls). UnderwaterView writes them; everything else only reads.
 */
export const UW = {
  on: { value: 0 },
  base: { value: new THREE.Color() },
  time: { value: 0 },
  caustic: { value: 0 },
};

/**
 * Light on a submarine's hull under water.
 *
 * A black hull lit by the game's sun and sky alone is a hole in the frame:
 * anechoic tile reflects a few per cent, and the fog takes half of that. What
 * you actually see on a boat under water is the water's own light coming
 * DOWN on her — a blue-green sheen along the back and the top of the sail, a
 * dark belly — and, near the surface, the moving net of caustics the waves
 * focus onto her. Both are added here, on top of the ordinary lighting.
 */
export function applySubWater(m) {
  if (!m || m._subWater || !m.isMeshStandardMaterial) return;
  m._subWater = true;
  const prev = m.onBeforeCompile;
  const prevKey = m.customProgramCacheKey;
  m.onBeforeCompile = (shader, renderer) => {
    prev?.call(m, shader, renderer);
    shader.uniforms.uUwOn = UW.on;
    shader.uniforms.uUwBase = UW.base;
    shader.uniforms.uUwClock = UW.time;
    shader.uniforms.uUwCaustic = UW.caustic;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vUwPos;\nvarying vec3 vUwNrm;')
      .replace('#include <project_vertex>', `#include <project_vertex>
        vUwPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vUwNrm = normalize(mat3(modelMatrix) * objectNormal);`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
varying vec3 vUwPos;
varying vec3 vUwNrm;
uniform float uUwOn;
uniform vec3 uUwBase;
uniform float uUwClock;
uniform float uUwCaustic;
// The bright net waves focus onto anything under them.
float uwCaustic(vec2 uv, float t) {
  vec2 p = mod(uv * 6.28318, 6.28318) - 250.0;
  vec2 i = p;
  float c = 1.0;
  for (int n = 0; n < 4; n++) {
    float tt = t * (1.0 - 3.5 / float(n + 1));
    i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    c += 1.0 / length(vec2(p.x / (sin(i.x + tt) / 0.005), p.y / (cos(i.y + tt) / 0.005)));
  }
  c = 1.17 - pow(c / 4.0, 1.4);
  return pow(abs(c), 8.0);
}`)
      .replace('#include <opaque_fragment>', `
  if (uUwOn > 0.5) {
    vec3 n = normalize(vUwNrm);
    float up = clamp(n.y * 0.5 + 0.5, 0.0, 1.0);
    vec3 down = uUwBase * (0.10 + 1.25 * up * up);
    if (uUwCaustic > 0.004) {
      float c = uwCaustic(vUwPos.xz * 0.05, uUwClock * 0.55);
      down += uUwBase * c * 5.0 * uUwCaustic * exp(min(vUwPos.y, 0.0) / 42.0) * smoothstep(0.50, 0.92, up);
    }
    outgoingLight += (diffuseColor.rgb * 0.8 + vec3(0.10)) * down;
  }
#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => `subwater|${prevKey ? prevKey.call(m) : ''}`;
  m.needsUpdate = true;
}

const DOME_VERT = /* glsl */`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;
const DOME_FRAG = /* glsl */`
uniform vec3 uBase;
varying vec3 vDir;
${UW_WATER_GLSL}
${UW_SHAFT_GLSL}
void main() {
  vec3 d = normalize(vDir);
  vec3 col = uwWater(uBase, d.y);
  col += uBase * uwShafts(d);
  gl_FragColor = vec4(col, 1.0);
}
`;

// Suspended matter. Without it there is nothing between the camera and the
// boat to move against, and a submarine making twenty knots looks parked.
const SNOW_N = 1400;
const SNOW_L = 70;
const SNOW_VERT = /* glsl */`
uniform vec3 uCam;
uniform float uTime;
uniform float uPx;
attribute float aSeed;
varying float vA;
void main() {
  vec3 p = position * ${SNOW_L.toFixed(1)};
  p.y -= uTime * (0.03 + aSeed * 0.05);
  p.x += sin(uTime * 0.3 + aSeed * 40.0) * 0.25;
  // Wrap a fixed cloud of points around the camera so it never runs out.
  vec3 rel = mod(p - uCam, ${SNOW_L.toFixed(1)}) - ${(SNOW_L / 2).toFixed(1)};
  vec4 mv = viewMatrix * vec4(uCam + rel, 1.0);
  gl_Position = projectionMatrix * mv;
  float dist = length(rel);
  gl_PointSize = clamp(uPx * (0.030 + aSeed * 0.035) / max(0.5, -mv.z), 1.0, 5.0);
  vA = smoothstep(${(SNOW_L / 2).toFixed(1)}, ${(SNOW_L * 0.3).toFixed(1)}, dist) * smoothstep(1.0, 4.0, dist)
     * (0.35 + 0.65 * aSeed);
}
`;
const SNOW_FRAG = /* glsl */`
uniform vec3 uTint;
varying float vA;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c)) * vA;
  gl_FragColor = vec4(uTint, a);
}
`;

export class UnderwaterView {
  /**
   * @param scene  the main scene
   * @param parts  { sky, ocean, clouds, rain } — what has to be hidden or told
   */
  constructor(scene, { sky, ocean, clouds, rain }) {
    this.scene = scene;
    this.sky = sky; this.ocean = ocean; this.clouds = clouds; this.rain = rain;

    this.fog = new THREE.FogExp2(0x000000, 0);
    scene.fog = this.fog;

    /** True while the camera is below the surface. */
    this.active = false;
    this._applied = null;
    this._base = new THREE.Color();
    this._axis = new THREE.Vector3(0, 1, 0);

    // The sea surface draws its own underside and owns these; the backdrop and
    // the drifting matter share the same holders so all three stay in step.
    const ou = ocean.uniforms;
    ou.uUnder.value = 0;
    ou.uUwBase.value = this._base;
    ou.uUwDensity.value = DENSITY;
    ou.uUwAxis.value = this._axis;
    this.shaftUniforms = { uUwAxis: ou.uUwAxis, uUwShaft: ou.uUwShaft, uUwTime: ou.uUwTime };

    this.dome = new THREE.Mesh(
      new THREE.SphereGeometry(1, 48, 24),
      new THREE.ShaderMaterial({
        vertexShader: DOME_VERT,
        fragmentShader: DOME_FRAG,
        uniforms: { uBase: { value: this._base }, ...this.shaftUniforms },
        side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
      }),
    );
    this.dome.scale.setScalar(2000);
    this.dome.frustumCulled = false;
    this.dome.visible = false;
    this.dome.layers.set(SKY_LAYER);
    // Background. It ignores depth, so if the sky layer is ever drawn inline
    // with the rest (the half-resolution pass switched off) it must go first.
    this.dome.renderOrder = -99999;
    scene.add(this.dome);

    const pos = new Float32Array(SNOW_N * 3), seed = new Float32Array(SNOW_N);
    for (let i = 0; i < SNOW_N; i++) {
      pos[i * 3] = Math.random(); pos[i * 3 + 1] = Math.random(); pos[i * 3 + 2] = Math.random();
      seed[i] = Math.random();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    this.snow = new THREE.Points(g, new THREE.ShaderMaterial({
      vertexShader: SNOW_VERT,
      fragmentShader: SNOW_FRAG,
      uniforms: {
        uCam: { value: new THREE.Vector3() },
        uTime: this.shaftUniforms.uUwTime,
        uPx: { value: 900 },
        uTint: { value: new THREE.Color() },
      },
      transparent: true, depthWrite: false, fog: false,
    }));
    this.snow.frustumCulled = false;
    this.snow.visible = false;
    this.snow.renderOrder = 5;
    scene.add(this.snow);

  }

  /**
   * @param camera   the main camera
   * @param elapsed  seconds, for the shafts and the drift
   * @param surfaceY height of the sea surface above the camera's position
   */
  update(camera, elapsed, surfaceY = 0) {
    const y = camera.position.y;
    // A little hysteresis, so a camera sitting in the waterline does not flicker.
    const under = this.active ? y < surfaceY + 0.15 : y < surfaceY - 0.15;
    this.active = under;
    this._apply(under);
    if (!under) return;

    // Rain sets its own visibility every frame; overrule it while we are down here.
    if (this.rain?.mesh) this.rain.mesh.visible = false;

    const depth = Math.max(0, -y);
    const day = this.sky.dayFactor ?? 1;
    const wx = this.sky.weatherLight ?? 1;
    // Light falls off with depth, but never to nothing: this is a view for
    // looking at a submarine, and a black screen shows nobody anything.
    const light = (0.10 + 0.90 * Math.exp(-depth / 85)) * (0.24 + 0.76 * day) * (0.45 + 0.55 * wx);
    // North Atlantic green-blue, going bluer with depth.
    const shallow = 1 - Math.min(1, depth / 160);
    this._base.setRGB(
      (0.030 + 0.050 * shallow) * light,
      (0.250 + 0.130 * shallow) * light,
      (0.330 + 0.050 * shallow) * light,
    );
    this.fog.color.copy(this._base);
    this.fog.density = DENSITY;
    UW.base.value.copy(this._base);
    UW.time.value = elapsed;

    // Where the sun appears from below: its direction bent toward the vertical
    // by refraction (Snell, n = 1.333).
    const s = this.sky.sunDirection;
    const horiz = Math.hypot(s.x, s.z) / 1.333;
    const up = Math.sqrt(Math.max(0, 1 - horiz * horiz));
    const hl = Math.hypot(s.x, s.z) || 1;
    this._axis.set((s.x / hl) * horiz, up, (s.z / hl) * horiz).normalize();
    const sunUp = THREE.MathUtils.smoothstep(s.y, 0.03, 0.30);
    const beam = THREE.MathUtils.clamp(((this.sky.weatherLight ?? 1) - 0.3) / 0.7, 0, 1);
    this.shaftUniforms.uUwShaft.value = 0.40 * Math.exp(-depth / 45) * sunUp * beam;
    UW.caustic.value = sunUp * beam;
    this.shaftUniforms.uUwTime.value = elapsed;

    // Sunlight and skylight on the boat go down with the water's own light.
    // Not physical below the first few tens of metres — at 120 m a real hull
    // is a shadow — but the point of coming down here is to see her.
    const hull = (0.34 + 0.66 * Math.exp(-depth / 90));
    this._lastLight = [hull * 1.7, hull * 1.6];
    this.sky.setWaterLight(this._lastLight[0], this._lastLight[1]);

    this.dome.position.copy(camera.position);
    const sn = this.snow.material.uniforms;
    sn.uCam.value.copy(camera.position);
    // Pale and nearly neutral: it is lit by the same light as the water, but it
    // is matter, not water, and a saturated speck reads as a glowing thing.
    const lum = this._base.r * 0.2 + this._base.g * 0.7 + this._base.b * 0.1;
    sn.uTint.value.setRGB(lum * 1.5 + this._base.r, lum * 1.5 + this._base.g * 0.6, lum * 1.5 + this._base.b * 0.6);
  }

  _apply(under) {
    if (this._applied === under) return;
    this._applied = under;
    this.dome.visible = under;
    this.snow.visible = under;
    this.sky.sky.visible = !under;
    if (this.clouds?.mesh) this.clouds.mesh.visible = !under;
    this.ocean.skirt.visible = !under;
    this.ocean.uniforms.uUnder.value = under ? 1 : 0;
    UW.on.value = under ? 1 : 0;
    if (!under) {
      this.fog.density = 0;
      this.sky.setWaterLight(1, 1);
    }
  }

  /**
   * The inset view shares this scene but has its own camera, which is above
   * water. Put the scene back in air for the length of its render.
   */
  suspend() {
    this._resumeTo = this._applied;
    if (this._applied) {
      this._savedDensity = this.fog.density;
      this._apply(false);
    }
  }

  resume() {
    if (this._resumeTo) {
      this._apply(true);
      this.fog.density = this._savedDensity;
      // _apply(false) put the lights back to full; update() runs again before
      // the next main frame only if the caller orders it so, so restore here.
      if (this._lastLight) this.sky.setWaterLight(this._lastLight[0], this._lastLight[1]);
    }
    this._resumeTo = null;
  }
}
