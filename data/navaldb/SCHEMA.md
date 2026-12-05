# Naval database — schema

Open-source order-of-battle data for Russia (`ru`), China (`cn`) and the United
States (`us`). Everything here is drawn from publicly available sources. Every
figure carries its citation and a confidence level; nothing is invented to fill
a gap.

```
data/navaldb/
  SCHEMA.md                  this file
  roster.json                canonical ids — the cross-reference vocabulary
  <cc>/platforms.surface.json
  <cc>/platforms.submarines.json
  <cc>/platforms.aircraft.json
  <cc>/weapons.strike.json        anti-ship, land-attack, ballistic, hypersonic, ARM
  <cc>/weapons.airdefence.json    SAM, AAM, CIWS, guns, decoys / soft-kill
  <cc>/weapons.asw.json           torpedoes, ASW rockets/missiles, depth charges, mines
  <cc>/sensors.json               radars, sonars, ESM/ECM, EO/IR, off-board targeting
  <cc>/visual.json                recognition and paint notes for the art side
  judge/<cc>.<category>.md        independent judge reports
  sources.json                    every source cited anywhere, merged (generated)
```

## 1. The datum — how every figure is stored

A number is never a bare number. Every quantitative field is a **datum**:

```json
{
  "value": 540,
  "unit": "km",
  "min": 220,
  "max": 540,
  "confidence": "medium",
  "estimate": false,
  "sources": ["csis-mt-yj18", "dod-cmpr-2024"],
  "note": "CSIS gives 220-540 km; DoD CMPR 2024 gives 290 nm (537 km)."
}
```

| field | rule |
|---|---|
| `value` | The single best figure, or `null` when no reliable public figure exists. **Never guess.** |
| `unit` | SI / naval units as named by the field (`km`, `m`, `kn`, `mach`, `kg`, `t`, `count`, `nm`, `h`, `rpm`, `mm`). |
| `min`, `max` | Present whenever credible sources disagree or the source itself gives a range. Omit if there is one undisputed figure. |
| `confidence` | `high` = official or manufacturer figure, or 2+ independent reliable sources agree. `medium` = one reliable source, or reliable sources differ modestly. `low` = single secondary source, analyst speculation, or sources differ widely. |
| `estimate` | `true` when the figure is an analyst/intelligence estimate rather than a declared or measured figure (most Russian/Chinese weapon performance is). |
| `sources` | One or more source ids that actually state this figure. Required whenever `value` is not null. |
| `note` | Required when min/max present, when `estimate` is true and the basis matters, or when the figure applies to a specific variant. |

A missing datum is written as `{"value": null, "confidence": "low", "estimate": true, "sources": [], "note": "No reliable public figure."}`
or the field is omitted. A null is always better than a made-up number.

Non-numeric facts (guidance type, launcher name, radar band) are plain strings,
and the entry's `sources` array must cover them.

## 2. File envelope

Every data file has the same envelope:

```json
{
  "country": "RU",
  "category": "weapons.strike",
  "generated": "2026-12-04",
  "entries": [ ... ],
  "sources": [ ... ]
}
```

### Source record

```json
{
  "id": "csis-mt-yj18",
  "title": "YJ-18",
  "publisher": "CSIS Missile Threat",
  "url": "https://missilethreat.csis.org/missile/yj-18/",
  "published": "2024-04-23",
  "accessed": "2026-12-04",
  "type": "think_tank",
  "reliability": "A"
}
```

`type`: `government` (ONI, DoD CMPR, CRS, DIA, DOT&E, GAO, Navy fact file),
`manufacturer` (Rosoboronexport, CASIC/CPMIEC brochures, Raytheon, Lockheed),
`think_tank` (CSIS, IISS, RUSI, CNA, CMSI, CSBA), `reference` (Jane's public
material, Naval Technology, GlobalSecurity, Navy Recognition), `trade_press`
(Naval News, USNI News, The War Zone, Defense News, Janes news), `encyclopedia`
(Wikipedia — allowed only as a corroborating source, never as the sole source for
a `high` confidence datum), `other`.

`reliability`: `A` primary/official or top-tier analytical; `B` established
trade press and reference works; `C` secondary aggregation (Wikipedia,
enthusiast sites). A datum resting only on `C` sources is at most `low`
confidence. Source ids are lower-case kebab-case and globally unique, prefixed
with the publisher (`csis-mt-…`, `oni-…`, `dod-cmpr-2024`, `crs-rl33153`,
`navalnews-…`, `usni-…`, `roe-…` for Rosoboronexport, `wiki-…`).

## 3. Platform entry (`platforms.*.json`)

```json
{
  "id": "CN_DDG_055",
  "country": "CN",
  "kind": "surface",
  "type": "CG",
  "class_name": "Type 055",
  "nato_name": "Renhai",
  "display_name": "Type 055 Renhai-class cruiser",
  "variant_modelled": "Type 055 Batch I",
  "role": "One-paragraph plain-English description of what the class is for.",
  "status": {
    "in_service": { datum, unit "count" },
    "building_or_planned": { datum },
    "first_commissioned": 2020,
    "fleets": "Northern, Eastern, Southern Theater Navies",
    "note": "..."
  },
  "hull_names": [ { "name": "Nanchang", "pennant": "101" } ],
  "dimensions": {
    "length_m": datum, "beam_m": datum, "draft_m": datum,
    "displacement_full_t": datum,
    "mast_height_m": datum          // above waterline; usually an estimate from drawings
  },
  "performance": {
    "max_speed_kn": datum, "cruise_speed_kn": datum, "range_nm": datum,
    "propulsion": "COGAG, 4 x QC-280 gas turbines"
  },
  "crew": datum,
  "signature": {
    "rcs_class": "very_large | large | medium | reduced | low | very_low",
    "rcs_basis": "why — shaping, enclosed mast, etc. (qualitative, sourced where possible)",
    "acoustic_class": "very_noisy | noisy | average | quiet | very_quiet",
    "acoustic_basis": "e.g. ONI 2009 relative-quieting chart places it ..."
  },
  "sensors": [
    { "sensor_id": "CN_RADAR_346B", "count": 4, "note": "four fixed faces on the integrated mast", "height_m": datum }
  ],
  "armament": [
    { "weapon_id": "CN_ASM_YJ18A", "launcher": "GJB 5860-2006 universal VLS", "rounds": datum, "note": "shares the 112 cells" }
  ],
  "vls": { "cells": datum, "type": "GJB 5860-2006 850 mm universal VLS", "split": "64 forward, 48 aft",
           "compatible": ["CN_SAM_HHQ9B", "CN_ASM_YJ18A", "CN_LACM_CJ10", "CN_ASW_YU8", "CN_ASBM_YJ21"],
           "typical_loadout_note": "Loadout mix is not public; any mix quoted is an analyst assumption." },
  "aviation": { "hangar": 2, "aircraft": [ { "platform_id": "CN_HELO_Z20F", "count": 2 } ], "note": "" },
  "fire_control": { "area_sam_channels": datum, "note": "how many targets it can engage at once and why" },
  "notes": "Anything a wargame designer should know: doctrine, known weaknesses, how it is used.",
  "sources": ["..."]
}
```

Submarines add to `performance`: `submerged_speed_kn`, `surfaced_speed_kn`,
`test_depth_m`, `endurance_days`, `aip` (string or null), and
`"torpedo_tubes": { "count": datum, "calibre_mm": 533, "weapons_capacity": datum }`.

Aircraft use `kind: "aircraft"` and:

```json
"dimensions": { "length_m": datum, "wingspan_m": datum, "mtow_kg": datum },
"performance": { "max_speed_kmh": datum, "cruise_speed_kmh": datum, "ceiling_m": datum,
                 "combat_radius_km": datum, "ferry_range_km": datum, "endurance_h": datum },
"basing": "carrier | land | shipboard_helo | carrier_and_land",
"hardpoints": datum,
"loadouts": [
  { "id": "ASUW", "name": "Anti-ship strike", "role": "STRIKE",
    "weapons": [ { "weapon_id": "CN_ASM_YJ12", "count": 4 } ],
    "basis": "observed in PLA imagery / stated by manufacturer / analyst assumption", "sources": ["..."] }
]
```

`type` uses standard hull/aircraft type codes: `CV CVN CG CGN DDG DD FFG FF FSG
(corvette) PCG (missile boat) LHD LHA LPD AOE AOR T-AKE SSN SSGN SSBN SSK SSP`,
and `FIGHTER STRIKE BOMBER MPA AEW EW HELO_ASW HELO_AEW HELO_ATTACK UAV TANKER`.

## 4. Weapon entry (`weapons.*.json`)

```json
{
  "id": "RU_ASM_P800",
  "country": "RU",
  "category": "ASCM",
  "designation": "P-800 Oniks (3M55)",
  "nato_name": "SS-N-26 Strobile",
  "display_name": "P-800 Oniks",
  "export_name": "Yakhont",
  "variants_note": "3M55 domestic vs Yakhont export (300 km MTCR-limited); Oniks-M reported 800 km.",
  "launch_platforms": ["surface", "submarine", "coastal", "air"],
  "range_km": datum,
  "min_range_km": datum,
  "speed_cruise_mach": datum,
  "speed_terminal_mach": datum,
  "flight_profile": {
    "type": "sea_skimming | hi_lo | lo_lo | high_dive | ballistic | boost_glide | subsonic_cruise_supersonic_sprint",
    "cruise_alt_m": datum, "terminal_alt_m": datum, "note": ""
  },
  "guidance": {
    "midcourse": "inertial + satnav", "terminal": "active radar / IIR / passive RF / SARH / TVM / command",
    "seeker_range_km": datum, "datalink": true, "salvo_cooperation": "note if published", "note": ""
  },
  "warhead_kg": datum, "warhead_type": "HE semi-armour-piercing",
  "launch_weight_kg": datum, "length_m": datum, "diameter_m": datum,
  "ioc_year": datum,
  "status": "operational | limited service | in development | retired",
  "carried_by": ["RU_FFG_GORSHKOV", "RU_SSGN_YASENM"],
  "notes": "",
  "sources": ["..."]
}
```

`category`: `ASCM LACM ASBM HGV ARM ASM_TACTICAL SAM_LONG SAM_MEDIUM SAM_SHORT
AAM CIWS GUN DECOY TORPEDO_HEAVY TORPEDO_LIGHT ASW_MISSILE ASW_ROCKET
ANTI_TORPEDO MINE SONOBUOY`.

Category-specific fields (all datums):

- SAM / AAM: `range_km`, `min_range_km`, `max_altitude_m`, `min_altitude_m`,
  `speed_mach`, `guidance` (as above; say plainly SARH / ARH / TVM / command /
  IR, because whether a missile needs an illuminator is the whole air-defence
  model), `fire_control_radar` (sensor id), `quad_packed` (bool), `cells_per_round`.
- CIWS / GUN: `calibre_mm`, `rate_of_fire_rpm`, `range_km` (effective, against
  the stated target type), `barrels`, `muzzle_velocity_ms`.
- TORPEDO: `range_km`, `speed_kn`, `max_depth_m`, `guidance` (`wire`, `active/passive acoustic`,
  `wake_homing`), `warhead_kg`, `diameter_mm`.
- ASW_MISSILE / ASW_ROCKET: `range_km`, `payload` (weapon id or description).
- DECOY: `type` (chaff / IR / active offboard / towed acoustic), `effective_against`.

## 5. Sensor entry (`sensors.json`)

```json
{
  "id": "RU_RADAR_POLIMENT",
  "country": "RU",
  "category": "RADAR_MULTIFUNCTION",
  "designation": "5P-20K Poliment",
  "nato_name": null,
  "display_name": "5P-20K Poliment AESA",
  "technology": "AESA | PESA | mechanical | phased array, rotating | passive | ...",
  "band": "X",
  "role": "fire control and tracking for Redut",
  "instrumented_range_km": datum,
  "range_vs_targets": [ { "target": "fighter-size, 3-5 m2", "range_km": datum } ],
  "simultaneous_tracks": datum,
  "simultaneous_engagements": datum,
  "fitted_to": ["RU_FFG_GORSHKOV"],
  "notes": "",
  "sources": ["..."]
}
```

`category`: `RADAR_AIR_SEARCH RADAR_SURFACE_SEARCH RADAR_MULTIFUNCTION
RADAR_FIRE_CONTROL RADAR_OTH_TARGETING RADAR_AIRBORNE RADAR_AEW SONAR_HULL
SONAR_BOW_SPHERE SONAR_FLANK SONAR_TOWED SONAR_VDS SONAR_DIPPING SONOBUOY MAD
ESM ECM EO_IR DATALINK SATELLITE_TARGETING OTH_SKYWAVE`.

Sonar entries use `frequency` ("low/medium/high" or kHz), `mode`
("active/passive/both"), and `detection_range_km` (datum — almost always a
low-confidence estimate; say so and give the conditions).

## 6. Visual reference entry (`visual.json`)

For the art side. One entry per platform id.

```json
{
  "platform_id": "RU_CGN_KIROV",
  "silhouette": "One paragraph: overall profile read from the beam.",
  "hull": "bow shape, sheer, flare, knuckle, stern, bulbous bow",
  "superstructure": "blocks fore to aft",
  "masts_and_sensors": "what is where, and what it looks like",
  "weapons_layout": "fore to aft, visible launchers/hatches/mounts",
  "aviation_facilities": "",
  "paint": {
    "hull": "description", "hull_hex_estimate": "#6f777a",
    "deck": "description", "deck_hex_estimate": "#5a2f2a",
    "boot_topping": "", "waterline_and_antifouling": "",
    "pennant_style": "white three-digit, shadowed, on bow",
    "markings": "flight deck markings, funnel bands, crests",
    "weathering": "typical rust/streaking seen in photos",
    "note": "Hex values are eyeball estimates from published photographs, not official paint specifications."
  },
  "distinguishing_features": ["..."],
  "confusable_with": [ { "platform_id": "…", "tell": "how to tell them apart" } ],
  "key_proportions": "ratios an artist needs — funnel at 55% of length, bridge height vs beam, etc. (estimates)",
  "reference_pages": ["source ids of pages with good photographs/drawings"],
  "sources": ["..."]
}
```

## 7. Id conventions

`<CC>_<TYPE>_<NAME>`, upper-case, ASCII, no spaces: `RU_CGN_KIROV`,
`CN_DDG_052D`, `US_DDG_BURKE_IIA`, `RU_ASM_P800`, `CN_SAM_HHQ9B`,
`US_RADAR_SPY6V1`. `roster.json` is the canonical list — use the id given there
for anything it names, and follow the same pattern for anything it does not.

## 8. What is NOT in this database

Game-balance abstractions (hit points, kill probabilities, relative radar
cross-section in m², acoustic index) are **not real-world figures** and are not
stored here. They are derived in `src/sim/navaldb/` by documented formulas from
the sourced figures in this database, and labelled as game abstractions.
