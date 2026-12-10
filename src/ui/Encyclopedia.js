/**
 * Recognition manual.
 *
 * Every platform and weapon in this game already carries a written note about
 * what it is FOR — the doctrine, not the datasheet. Until now those notes were
 * reachable only as hover tooltips on a moving map, which is a reference book
 * nobody can read.
 *
 * The numbers here are not typed out a second time. Detection ranges are run
 * through the same radarHorizon() and fourth-root RCS scaling that Sensors.js
 * uses in the loop, against two named reference targets, so what the manual
 * prints is what the sim will actually do. If someone retunes a radar, this
 * page changes with it.
 */

import { PRINCIPLES, principle } from './principles.js';
import { PLATFORMS } from '../sim/platforms.db.js';
import { WEAPONS } from '../sim/weapons.db.js';
import { LOADOUTS } from '../sim/airwing.db.js';
import { radarHorizon } from '../sim/constants.js';
import { EXISTING_REFS } from '../sim/navaldb.gen.js';

// Mirrors of the two constants Sensors.js keeps private. Referenced, not guessed.
const REF_RCS_SURFACE = 10000, REF_RCS_AIR = 5;

// Every platform carries its own side and nation now, so nothing here keeps a
// list of which classes belong to whom.
const NATION_NAME = { US: 'United States', RU: 'Russia', CN: 'China' };
const sideOf = (id) => PLATFORMS[id]?.side || 'BLUE';
const flagOf = (x) => NATION_NAME[x?.nation] || (x?.side === 'NEUTRAL' ? 'Civilian' : '');

// The two targets every sensor line is measured against. A warship-sized
// contact and a sea-skimming missile: the whole tactical problem in two rows.
const REF_SHIP = { name: 'warship', rcs: 4200, height: 30 };
const REF_SKIMMER = { name: 'sea-skimmer', rcs: 0.05, alt: 6 };

const kt = (ms) => `${Math.round(ms * 1.94384)} kt`;
const nm = (m) => `${(m / 1852).toFixed(m < 18520 ? 1 : 0)} nm`;
const km = (m) => `${Math.round(m / 1000)} km`;
const rng = (m) => `${nm(m)}  ·  ${km(m)}`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const TABS = [
  { id: 'HOW', label: 'How it works' },
  { id: 'SURFACE', label: 'Surface' },
  { id: 'SUB', label: 'Submarines' },
  { id: 'AIR', label: 'Aircraft' },
  { id: 'WEAPON', label: 'Weapons' },
  { id: 'SENSOR', label: 'Sensors' },
];
const NATIONS = [
  { id: 'ALL', label: 'All' }, { id: 'US', label: 'United States' },
  { id: 'RU', label: 'Russia' }, { id: 'CN', label: 'China' },
];

/*
 * THE OPEN-SOURCE REFERENCE.
 *
 * data/navaldb/ holds what is publicly known about every class, weapon and
 * sensor of the three navies — each figure with its source, a confidence, and
 * the range where sources disagree. The build step packs all of it into one
 * file, and this page shows it: under the game's own numbers for anything that
 * is in play, and as a page of its own for everything that is not. It is a few
 * megabytes, so it is fetched the first time the manual is opened and not before.
 */
let REF = null, refPromise = null;
function loadRef() {
  if (!refPromise) {
    refPromise = import('../sim/navaldb.ref.json')
      .then((m) => { REF = m.default || m; })
      .catch(() => { REF = { entries: {}, sources: [] }; });
  }
  return refPromise;
}
const refKey = (id) => `ref:${id}`;
const isHowKey = (id) => typeof id === 'string' && id.startsWith('how:');
const isRefKey = (id) => typeof id === 'string' && id.startsWith('ref:');
const KIND_TAB = { surface: 'SURFACE', submarine: 'SUB', aircraft: 'AIR' };
const CAT_WORDS = (c) => String(c || '').replace(/_/g, ' ').toLowerCase();

export class Encyclopedia {
  constructor() {
    this.el = document.getElementById('screen-enc');
    this.tabsEl = document.getElementById('enc-tabs');
    this.listEl = document.getElementById('enc-list');
    this.detailEl = document.getElementById('enc-detail');
    this.tab = 'SURFACE';
    this.nation = 'ALL';
    this.sel = null;
    this._built = false;
  }

  /** The database entry behind a game id, a database id, or a reference-page key. */
  _ref(id) {
    if (!REF || !id) return null;
    if (isRefKey(id)) return REF.entries[id.slice(4)] || null;
    const p = PLATFORMS[id] || WEAPONS[id];
    const dbId = p?.ref || EXISTING_REFS[id] || id;
    return REF.entries[dbId] || null;
  }

  /** Where a link to a database id should land: the game's page if it has one. */
  _resolve(id) {
    if (PLATFORMS[id] || WEAPONS[id]) return id;
    const e = REF?.entries[id];
    if (!e) return null;
    if (e.game && (PLATFORMS[e.game] || WEAPONS[e.game])) return e.game;
    return refKey(id);
  }

  /** Prepares the page. The caller drives the screen transition. */
  open(entryId = null) {
    if (!this._built) { this._buildTabs(); this._built = true; }
    if (entryId) {
      const t = this._tabOf(entryId);
      if (t) { this.tab = t; this.sel = entryId; }
    }
    this._render();
    if (!REF) loadRef().then(() => this._render());
  }

  _tabOf(id) {
    if (isHowKey(id)) return principle(id.slice(4)) ? 'HOW' : null;
    if (isRefKey(id)) {
      const e = this._ref(id);
      if (!e) return null;
      return e.b === 'W' ? 'WEAPON' : e.b === 'S' ? 'SENSOR' : (KIND_TAB[e.kind] || 'SURFACE');
    }
    if (WEAPONS[id]) return 'WEAPON';
    const p = PLATFORMS[id];
    if (!p) return null;
    return p.domain === 'AIR' ? 'AIR' : p.domain === 'SUBSURFACE' ? 'SUB' : 'SURFACE';
  }

  _buildTabs() {
    this.tabsEl.innerHTML = TABS
      .map((t) => `<button class="ghost" data-tab="${t.id}">${t.label}</button>`).join('')
      + '<span class="enc-gap"></span>'
      + NATIONS.map((n) => `<button class="ghost nat" data-nat="${n.id}">${n.label}</button>`).join('');
    this.tabsEl.querySelectorAll('button[data-tab]').forEach((b) => {
      b.onclick = () => { this.tab = b.dataset.tab; this.sel = null; this._render(); };
    });
    this.tabsEl.querySelectorAll('button[data-nat]').forEach((b) => {
      b.onclick = () => { this.nation = b.dataset.nat; this.sel = null; this._render(); };
    });
  }

  /**
   * Entries in the current tab: what is in play first (ours, theirs, civil),
   * then everything else the database knows about, marked as reference only.
   */
  _entries() {
    const nat = this.nation;
    const keep = (n) => nat === 'ALL' || n === nat;
    const natRank = { US: 0, RU: 1, CN: 2 };
    const out = [];
    const refs = REF ? Object.entries(REF.entries) : [];

    if (this.tab === 'HOW') {
      return PRINCIPLES.map(p => ({ id: `how:${p.topic}`, name: p.title, sub: p.sub, inPlay: true }));
    }
    if (this.tab === 'SENSOR') {
      for (const [id, e] of refs) {
        if (e.b !== 'S' || !keep(e.cc)) continue;
        out.push({ id: refKey(id), name: e.name, sub: `${CAT_WORDS(e.cat)} · ${NATION_NAME[e.cc] || e.cc}`, nation: e.cc, cat: e.cat || '', inPlay: false });
      }
      return out.sort((a, b) => (natRank[a.nation] - natRank[b.nation]) || a.cat.localeCompare(b.cat) || a.name.localeCompare(b.name));
    }

    if (this.tab === 'WEAPON') {
      const order = ['ASM', 'SAM', 'TORPEDO', 'CIWS', 'GUN', 'DECOY', 'SONOBUOY'];
      for (const w of Object.values(WEAPONS)) {
        if (!keep(w.nation)) continue;
        out.push({ id: w.id, name: w.name, sub: `${w.category} · ${NATION_NAME[w.nation] || w.side}`, nation: w.nation, ord: order.indexOf(w.category), inPlay: true, range: w.range || 0 });
      }
      for (const [id, e] of refs) {
        if (e.b !== 'W' || e.game || !keep(e.cc)) continue;
        out.push({ id: refKey(id), name: e.name, sub: `${CAT_WORDS(e.cat)} · ${NATION_NAME[e.cc] || e.cc} · reference`, nation: e.cc, ord: 99, inPlay: false, range: 0 });
      }
      return out.sort((a, b) => (a.inPlay === b.inPlay ? 0 : a.inPlay ? -1 : 1) || (a.ord - b.ord)
        || (natRank[a.nation] - natRank[b.nation]) || (b.range - a.range) || a.name.localeCompare(b.name));
    }

    const want = this.tab === 'AIR' ? 'AIR' : this.tab === 'SUB' ? 'SUBSURFACE' : 'SURFACE';
    const rank = { BLUE: 0, RED: 1, NEUTRAL: 2 };
    for (const p of Object.values(PLATFORMS)) {
      if (p.domain !== want) continue;
      if (!(keep(p.nation) || (nat === 'ALL' && !p.nation))) continue;
      out.push({ id: p.id, name: p.display, sub: `${p.type} · ${flagOf(p) || sideOf(p.id)}`, nation: p.nation, side: sideOf(p.id), inPlay: true, size: p.displacement || p.length || 0 });
    }
    for (const [id, e] of refs) {
      if (e.b !== 'P' || e.game || KIND_TAB[e.kind] !== this.tab || !keep(e.cc)) continue;
      out.push({ id: refKey(id), name: e.name, sub: `${e.type || ''} · ${NATION_NAME[e.cc] || e.cc} · reference`, nation: e.cc, side: 'REF', inPlay: false, size: 0 });
    }
    return out.sort((a, b) => (a.inPlay === b.inPlay ? 0 : a.inPlay ? -1 : 1)
      || ((rank[a.side] ?? 3) - (rank[b.side] ?? 3)) || ((natRank[a.nation] ?? 3) - (natRank[b.nation] ?? 3))
      || (b.size - a.size) || a.name.localeCompare(b.name));
  }

  _render() {
    this.tabsEl.querySelectorAll('button[data-tab]').forEach((b) => b.classList.toggle('on', b.dataset.tab === this.tab));
    this.tabsEl.querySelectorAll('button[data-nat]').forEach((b) => b.classList.toggle('on', b.dataset.nat === this.nation));
    const list = this._entries();
    if (!this.sel || !list.some((e) => e.id === this.sel)) this.sel = list[0]?.id ?? null;

    let lastPlay = null;
    this.listEl.innerHTML = list.map((e) => {
      const head = (lastPlay !== null && lastPlay !== e.inPlay && !e.inPlay) ? '<div class="enc-div">Reference only — not in play</div>' : '';
      lastPlay = e.inPlay;
      return `${head}<button class="enc-item${e.id === this.sel ? ' on' : ''}${e.inPlay ? '' : ' ref'}" data-id="${esc(e.id)}">
        <div class="n">${esc(e.name)}</div><div class="t">${esc(e.sub)}</div>
      </button>`;
    }).join('') || `<div class="enc-div">${REF ? 'Nothing here for this navy.' : 'Loading the reference…'}</div>`;
    this.listEl.querySelectorAll('.enc-item').forEach((b) => {
      b.onclick = () => { this.sel = b.dataset.id; this._render(); };
    });

    this.tabsEl.classList.toggle('how', this.tab === 'HOW');
    this.detailEl.innerHTML = isHowKey(this.sel) ? this._howBody(principle(this.sel.slice(4)))
      : isRefKey(this.sel) ? this._refBody(this.sel)
      : WEAPONS[this.sel] ? this._weaponBody(WEAPONS[this.sel])
        : PLATFORMS[this.sel] ? this._platformBody(PLATFORMS[this.sel]) : '';
    this.detailEl.scrollTop = 0;
    // Every weapon, sensor and class named on a page is a link to its own.
    this.detailEl.querySelectorAll('[data-jump]').forEach((a) => {
      a.onclick = () => {
        const to = this._resolve(a.dataset.jump);
        const t = to && this._tabOf(to);
        if (!t) return;
        // Following a link out of one navy's list should not land on an empty one.
        const n = PLATFORMS[to]?.nation || WEAPONS[to]?.nation || this._ref(to)?.cc;
        if (this.nation !== 'ALL' && n && n !== this.nation) this.nation = 'ALL';
        this.tab = t; this.sel = to; this._render();
        const on = this.listEl.querySelector('.enc-item.on');
        if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest' });
      };
    });
  }

  /** A "How it works" page: the idea, the numbers the game uses, and where the rule is. */
  _howBody(p) {
    if (!p) return '';
    return `<div class="enc-how"><h2>${esc(p.title)}</h2><div class="pr-sub">${esc(p.sub)}</div>${p.body()}
      <p class="pr-rule">The rule in the game: ${esc(p.rule)}.</p></div>`;
  }

  // ── the open-source record ──────────────────────────────────────────────
  /** A link to another entry, if the manual has a page for it. */
  _link(id, label) {
    const ok = PLATFORMS[id] || WEAPONS[id] || REF?.entries[id];
    return ok ? `<span class="lb" data-jump="${esc(id)}" style="cursor:pointer;text-decoration:underline dotted">${esc(label)}</span>`
      : `<span>${esc(label)}</span>`;
  }

  /**
   * The sourced figures for one entry: every datum with how sure the database
   * is of it, the spread where sources disagree, and the numbered sources.
   */
  _refSection(e, { title = 'Open-source record' } = {}) {
    if (!e) return REF ? '' : '<div class="enc-sec">Open-source record</div><div class="enc-line">Loading…</div>';
    const local = new Map();
    const cite = (idxs) => (idxs || []).map((i) => {
      if (!local.has(i)) local.set(i, local.size + 1);
      return `<sup>${local.get(i)}</sup>`;
    }).join('');
    const rows = (e.rows || []).map((r) => `
      <div class="enc-ref">
        <div class="k">${esc(r.k)}</div>
        <div class="v">${esc(r.v)}${cite(r.s)}</div>
        <div class="c"><span class="conf ${r.c}">${esc(r.c)}</span>${r.e ? '<span class="conf est">estimate</span>' : ''}</div>
        ${r.n ? `<div class="n">${esc(r.n)}</div>` : ''}
      </div>`).join('');
    (e.s || []).forEach((i) => { if (!local.has(i)) local.set(i, local.size + 1); });

    const list = (label, items) => items && items.length
      ? `<div class="enc-sec">${label}</div>${items.join('')}` : '';
    const arm = list('Armament as recorded', (e.arm || []).filter((a) => a.id).map((a) => `<div class="enc-line">${this._link(a.id, a.n)}
        ${a.r ? `<span style="float:right">${esc(a.r)}</span>` : ''}
        ${a.l || a.note ? `<div class="sub">${esc([a.l, a.note].filter(Boolean).join(' — '))}</div>` : ''}</div>`));
    const sens = list('Sensor fit as recorded', (e.sens || []).filter((a) => a.id).map((a) => `<div class="enc-line">${this._link(a.id, a.n)}
        ${a.note ? `<div class="sub">${esc(a.note)}</div>` : ''}</div>`));
    const vls = e.vls ? `<div class="enc-sec">Vertical launcher</div><div class="enc-line">${esc(e.vls.type || '')}
        <div class="sub">${esc([e.vls.split, e.vls.note].filter(Boolean).join(' — '))}</div>
        ${e.vls.compat?.length ? `<div class="sub" style="margin-top:3px">Takes: ${e.vls.compat.map((c) => this._link(c.id, c.n)).join('  ·  ')}</div>` : ''}</div>` : '';
    const loads = list('Published load-outs', (e.loads || []).map((l) => `<div class="enc-line"><span class="lb">${esc(l.n || '')}</span>
        <div class="sub">${esc(l.w || '')}</div>${l.basis ? `<div class="sub">${esc(l.basis)}</div>` : ''}</div>`));
    const carried = list('Carried by', (e.carried || []).map((c) => `<div class="enc-line">${this._link(c.id, c.n)}</div>`));
    const fitted = list('Fitted to', (e.fitted || []).map((c) => `<div class="enc-line">${this._link(c.id, c.n)}</div>`));
    const sig = e.sig ? `<div class="enc-sec">Signature (qualitative)</div>
      ${e.sig.rcs_class ? `<div class="enc-line"><span class="lb">Radar: ${esc(CAT_WORDS(e.sig.rcs_class))}</span><div class="sub">${esc(e.sig.rcs_basis || '')}</div></div>` : ''}
      ${e.sig.acoustic_class ? `<div class="enc-line"><span class="lb">Acoustic: ${esc(CAT_WORDS(e.sig.acoustic_class))}</span><div class="sub">${esc(e.sig.acoustic_basis || '')}</div></div>` : ''}` : '';
    const vis = e.vis ? `<div class="enc-sec">Recognition</div>
      ${e.vis.sil ? `<div class="enc-line">${esc(e.vis.sil)}</div>` : ''}
      ${(e.vis.feat || []).map((f) => `<div class="enc-line"><div class="sub">▸ ${esc(f)}</div></div>`).join('')}
      ${e.vis.paint ? `<div class="enc-line"><div class="sub">Paint: ${esc(e.vis.paint)}</div></div>` : ''}` : '';
    const notes = [e.notes, e.variants].filter(Boolean).map((t) => `<div class="enc-line enc-note">${esc(t)}</div>`).join('');

    const srcs = [...local.entries()].sort((a, b) => a[1] - b[1]).map(([i, n]) => {
      const sdef = REF.sources[i];
      if (!sdef) return '';
      const href = /^https?:\/\//.test(sdef.u || '') ? sdef.u : null;
      return `<div class="enc-src"><span class="num">${n}</span>
        <span>${href ? `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(sdef.t)}</a>` : esc(sdef.t)}
        <span class="pub"> — ${esc(sdef.p || '')}${sdef.d ? `, ${esc(sdef.d)}` : ''} · reliability ${esc(sdef.r || '?')}</span></span></div>`;
    }).join('');

    return `
      ${vis}
      ${rows ? `<div class="enc-sec">${title}</div>
        <div class="enc-refnote">Published figures, each with how far it can be trusted. Where sources disagree the spread is shown in brackets. "Estimate" marks an analyst's figure rather than a stated one.</div>${rows}` : ''}
      ${sig}${arm}${vls}${sens}${loads}${carried}${fitted}
      ${notes ? `<div class="enc-sec">Notes</div>${notes}` : ''}
      ${srcs ? `<div class="enc-sec">Sources</div>${srcs}` : ''}`;
  }

  /** A page for something the database knows about that is not in play. */
  _refBody(key) {
    const e = this._ref(key);
    if (!e) return '';
    const what = e.b === 'S' ? CAT_WORDS(e.cat) : e.b === 'W' ? CAT_WORDS(e.cat) : (e.type || e.kind || '');
    const sub = [e.des, e.nato ? `NATO: ${e.nato}` : null].filter(Boolean).join(' · ');
    const tail = [e.guidance ? `Guidance: ${e.guidance}` : null, e.profile ? `Flight profile: ${CAT_WORDS(e.profile)}` : null,
      e.status ? `Status: ${e.status}` : null].filter(Boolean);
    return `
      <h3>${esc(e.name)}</h3>
      <div class="cls">${esc(what)} · ${esc(NATION_NAME[e.cc] || e.cc)} · reference only${sub ? ` · ${esc(sub)}` : ''}</div>
      ${e.role ? `<div class="role">${esc(e.role)}</div>` : ''}
      ${tail.map((t) => `<div class="enc-line">${esc(t)}</div>`).join('')}
      ${this._refSection(e)}`;
  }

  // ── platform page ───────────────────────────────────────────────────────
  _platformBody(p) {
    const kv = (k, v) => v == null ? '' : `<div class="enc-kv"><div class="k">${k}</div><div class="v">${v}</div></div>`;
    const isAir = p.domain === 'AIR';

    const chars = [
      kv('Length', p.length ? `${p.length} m` : null),
      kv(isAir ? 'Wingspan' : 'Beam', p.beam ? `${p.beam} m` : null),
      kv('Draft', p.draft ? `${p.draft} m` : null),
      kv(isAir ? 'Empty weight' : 'Displacement', p.displacement ? `${p.displacement.toLocaleString()} t` : null),
      kv('Max speed', p.maxSpeed ? kt(p.maxSpeed) : null),
      kv('Crew', p.crew ?? null),
      kv('Hull points', p.hp ?? null),
      kv('Radar cross-section', p.rcs ? `${p.rcs.toLocaleString()} m²` : null),
      kv('Acoustic index', p.acoustic || null),
      kv(isAir ? 'Cruise altitude' : 'Sensor height', isAir ? (p.cruiseAlt ? `${p.cruiseAlt.toLocaleString()} m` : null) : (p.mastHeight ? `${p.mastHeight} m` : null)),
      kv('Fire-control channels', p.fireControlChannels ?? null),
      kv('Endurance', p.endurance ? `${(p.endurance / 3600).toFixed(1)} h` : null),
    ].join('');

    const sensors = (p.sensors || []).map((s) => this._sensorLine(s, p)).join('');

    const weapons = (p.weapons || []).map((w) => {
      const d = WEAPONS[w.id];
      return `<div class="enc-line">
        <span class="lb" data-jump="${w.id}" style="cursor:pointer;text-decoration:underline dotted">${esc(d?.name || w.id)}</span>
        <span style="float:right">×${w.count}</span>
        <div class="sub">${esc(w.launcher || '')}${d ? ` — ${esc(d.category)}${d.range > 0 ? `, ${rng(d.range)}` : ''}` : ''}</div>
      </div>`;
    }).join('');

    const air = (p.aircraft || []).map((a) => {
      const d = PLATFORMS[a.type];
      return `<div class="enc-line">
        <span class="lb" data-jump="${a.type}" style="cursor:pointer;text-decoration:underline dotted">${esc(d?.display || a.type)}</span>
        <span style="float:right">×${a.count}</span></div>`;
    }).join('');

    const lo = LOADOUTS[p.id];
    const loadouts = lo ? Object.values(lo).map((l) => `
      <div class="enc-line">
        <span class="lb">${esc(l.name)}</span>
        <span style="float:right">${Math.round(l.prep / 60)} min to prepare · ${Math.round(l.cooldown / 60)} min turnaround</span>
        <div class="sub" style="margin-top:4px">${esc(l.blurb)}</div>
        <div class="sub" style="margin-top:3px">${l.weapons.map((w) => `${esc(WEAPONS[w.id]?.name || w.id)} ×${w.count}`).join('  ·  ')}</div>
      </div>`).join('') : '';

    return `
      <h3>${esc(p.display)}</h3>
      <div class="cls">${esc(p.type)} · ${esc(flagOf(p) || sideOf(p.id))}${p.nato ? ` · NATO: ${esc(p.nato)}` : ''}${p.hvu ? ' · HIGH VALUE UNIT' : ''}</div>
      <div class="role">${esc(p.role || '')}</div>
      <div class="enc-sec">Characteristics</div><div class="enc-grid">${chars}</div>
      ${sensors ? `<div class="enc-sec">Sensors</div>${sensors}` : ''}
      ${weapons ? `<div class="enc-sec">Armament</div>${weapons}` : ''}
      ${air ? `<div class="enc-sec">Air detachment</div>${air}` : ''}
      ${loadouts ? `<div class="enc-sec">Loadouts</div>${loadouts}` : ''}
      ${this._gameNote(p)}
      ${this._refSection(this._ref(p.id))}`;
  }

  /** Says plainly which numbers above are the game's and which are the world's. */
  _gameNote(x) {
    if (!this._ref(x.id) && REF) return '';
    return `<div class="enc-refnote" style="margin-top:16px">The figures above are what the simulation uses. Dimensions, speeds, ranges, warheads and magazine counts are taken from the open-source record below; hull points, kill probabilities, radar cross-section and sonar reach are the game's own abstractions, computed from those figures by stated rules.</div>`;
  }

  /**
   * One sensor, measured rather than described. For a radar we run the same two
   * limits the sim runs — transmitter power scaled by the fourth root of RCS,
   * and the 4/3-earth horizon — and print whichever binds. At sea the horizon
   * almost always binds, and seeing a 320 km radar reduced to 39 km on the page
   * is the lesson the whole game is built around.
   */
  _sensorLine(s, p) {
    // Unit.sensorHeight(): an airborne sensor sits at the aircraft's altitude,
    // not on a mast. Getting this wrong understates a Hornet's radar by an order
    // of magnitude, and the jump from a 39 km horizon to a 400 km one is the
    // entire reason the task force flies.
    const h = p.domain === 'AIR' ? Math.max(10, p.cruiseAlt ?? 9000)
      : (s.height ?? p.mastHeight ?? 20);
    const bits = [];

    if (s.type === 'RADAR') {
      const ship = Math.min(s.refRange * Math.pow(REF_SHIP.rcs / REF_RCS_SURFACE, 0.25),
        radarHorizon(h, REF_SHIP.height));
      bits.push(`vs ${REF_SHIP.name}: <b>${rng(ship)}</b>`);
      if (s.refAir || s.domains?.includes('MISSILE')) {
        const ref = s.refAir || s.refRange * 0.6;
        const skim = Math.min(ref * Math.pow(REF_SKIMMER.rcs / REF_RCS_AIR, 0.25),
          radarHorizon(h, REF_SKIMMER.alt));
        bits.push(`vs ${REF_SKIMMER.name}: <b>${rng(skim)}</b>`);
      }
      bits.push('emits');
    } else if (s.type === 'ESM') {
      bits.push(`passive · sensitivity ${s.sensitivity}`);
      bits.push(`horizon to a masthead emitter: <b>${rng(radarHorizon(h, 30))}</b>`);
    } else if (s.type === 'SONAR') {
      if (s.passiveRange) bits.push(`passive: <b>${rng(s.passiveRange)}</b>`);
      if (s.activeRange) bits.push(`active: <b>${rng(s.activeRange)}</b> (emits)`);
      bits.push(s.towed
        ? 'streamed BELOW the layer — the reason it exists'
        : (p.domain === 'SUBSURFACE' ? "at the boat's own depth" : 'hull-mounted, above the layer'));
    } else if (s.type === 'VISUAL') {
      bits.push(`<b>${rng(Math.min(s.refRange, radarHorizon(h, REF_SHIP.height)))}</b> in clear weather`);
    }

    return `<div class="enc-line"><span class="lb">${esc(s.name)}</span>
      <span style="float:right;color:var(--muted);font-size:9.5px;letter-spacing:.12em">${s.type}</span>
      <div class="sub">${bits.join('  ·  ')}</div></div>`;
  }

  // ── weapon page ─────────────────────────────────────────────────────────
  _weaponBody(w) {
    const kv = (k, v) => v == null ? '' : `<div class="enc-kv"><div class="k">${k}</div><div class="v">${v}</div></div>`;
    const mach = w.speed ? (w.speed / 340) : 0;
    const speed = w.speed ? (mach >= 0.95 ? `Mach ${mach.toFixed(1)}` : `${kt(w.speed)} (Mach ${mach.toFixed(2)})`) : null;

    const chars = [
      kv('Range', w.range ? rng(w.range) : null),
      kv('Speed', speed),
      kv('Seeker acquisition', w.seekerRange ? rng(w.seekerRange) : null),
      kv('Warhead', w.warhead ? `${w.warhead} kg` : null),
      kv('Single-shot Pk', w.pkSingle != null ? `${Math.round(w.pkSingle * 100)}%` : (w.pkTerminal != null ? `${Math.round(w.pkTerminal * 100)}% terminal` : null)),
      kv('Cruise altitude', w.cruiseAlt != null ? `${w.cruiseAlt} m` : null),
      kv('Terminal altitude', w.terminalAlt != null ? `${w.terminalAlt} m` : null),
      kv('Engagement ceiling', w.maxAlt ? `${w.maxAlt.toLocaleString()} m` : null),
      kv('Rate of fire', w.rate ? `${w.rate}/s` : null),
      kv('Fire-control load', w.cyclesToFire != null ? `${w.cyclesToFire} cycles` : null),
    ].join('');

    // The flags that decide how a shot actually plays out, in plain words.
    const traits = [
      [w.vls, 'VLS — fires from a cell, no launcher to train'],
      [w.quadPacked, 'Quad-packed — four rounds to one cell'],
      [w.fireAndForget, 'Fire-and-forget — no illuminator held on the target'],
      [w.needsIllum, 'Needs illumination — ties up a fire-control channel to impact'],
      [w.datalink, 'Datalinked — the shot can be updated in flight'],
      [w.discriminates, 'Discriminates — picks its target out of a formation'],
      [w.stealth != null && w.stealth < 0.4, 'Low observable — the defender sees it late'],
      [w.wakeHoming, 'Wake-homing — follows the disturbance, ignores decoys'],
    ].filter(([on]) => on).map(([, t]) => `<div class="enc-line">${esc(t)}</div>`).join('');

    return `
      <h3>${esc(w.name)}</h3>
      <div class="cls">${esc(w.category)} · ${esc(flagOf(w) || w.side)}${w.nato ? ` · NATO: ${esc(w.nato)}` : ''}</div>
      <div class="role">${esc(w.blurb || '')}</div>
      <div class="enc-sec">Performance</div><div class="enc-grid">${chars}</div>
      ${traits ? `<div class="enc-sec">Characteristics</div>${traits}` : ''}
      ${this._carriedBy(w.id)}
      ${this._gameNote(w)}
      ${this._refSection(this._ref(w.id))}`;
  }

  /** Who actually shoots it — the fastest way to understand what a weapon is for. */
  _carriedBy(id) {
    const rows = Object.values(PLATFORMS)
      .filter((p) => (p.weapons || []).some((w) => w.id === id))
      .map((p) => `<div class="enc-line"><span class="lb" data-jump="${p.id}" style="cursor:pointer;text-decoration:underline dotted">${esc(p.display)}</span>
        <span style="float:right">×${(p.weapons.find((w) => w.id === id) || {}).count}</span></div>`);

    for (const [type, sets] of Object.entries(LOADOUTS)) {
      for (const l of Object.values(sets)) {
        if (!l.weapons.some((w) => w.id === id)) continue;
        rows.push(`<div class="enc-line"><span class="lb" data-jump="${type}" style="cursor:pointer;text-decoration:underline dotted">${esc(PLATFORMS[type]?.display || type)}</span>
          <span style="float:right">${esc(l.name)} ×${l.weapons.find((w) => w.id === id).count}</span></div>`);
      }
    }
    return rows.length ? `<div class="enc-sec">Carried by</div>${rows.join('')}` : '';
  }
}
