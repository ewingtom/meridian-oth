# Judge report — us/platforms.submarines.1.json

Audited 2026-12-04. File: `data/navaldb/us/platforms.submarines.1.json` (6 entries, 128 datums, 29 sources).
Validator: `navaldb-validate.mjs` reports 0 errors, 0 warnings.

## Verdict

This is a careful file. Every sim-critical count I re-derived (VLS cells, torpedo tubes, torpedo-room capacity, Tomahawk and Trident loads, hulls in service, dimensions) matches the sources I opened, and the late-2026 status items (26 Virginias, Georgia's retirement, Connecticut's slip to 2027, the 3 August 2026 SSGN redesignation) are all supported by the cited pages. Nulls are used honestly and most disagreements are recorded as min/max. The real defects are in sensor fit and cross-referencing, not in the numbers: AN/BLQ-10 ESM is wrongly left off the Los Angeles, Seawolf and Ohio SSGN entries (a source already used by the sibling `sensors.2.json` states the fit); three coined ids (`US_SONAR_TB16`, `US_RADAR_BPS16`, `US_SLBM_TRIDENT_D5`) point at nothing anywhere in the database; and Virginia speed and depth are stored as the official floor while Los Angeles and Seawolf use reported actual figures, which makes a Virginia slower and shallower than the boat it replaces if the sim reads `value` directly. No critical errors found. Score 7.5/10.

## Limits of this audit

- **WebSearch was not available**: the shared search budget for this run was exhausted before my first query. All verification was done with WebFetch on pages I chose and opened directly (CRS, GAO, FAS, CSIS, Bulletin, Naval Technology, Military & Aerospace Electronics, TWZ, Stars and Stripes, Military Times, Army Recognition, Marine Insight, Seaforces, Wikipedia). That means my "independent" sources overlap heavily with the file's own; the genuinely independent ones are Seaforces, CSIS Missile Threat, Military & Aerospace Electronics, the Wikipedia fleet list and the individual ship articles.
- **The Navy fact file could not be opened** (`navy.mil` returns HTTP 403 to WebFetch; `nvr.navy.mil` fails on a certificate error; `congress.gov` and `globalsecurity.org` also 403). So the one datum pair that cites `usn-factfile-attack-submarines-ssn` is unverified, and I could not check official crew figures against it.
- Wikipedia and CRS pages are longer than one fetch; I read the first 100,000 characters of each (plus characters 100,000-200,000 of CRS RL32418).

## Figures independently checked

| # | Entry | Field | File value | My value | Source I opened | Result |
|---|---|---|---|---|---|---|
| 1 | US_SSN_VIRGINIA | status.in_service | 26 | 26 active (4/6/8/8); latest Massachusetts 28 Mar 2026, Idaho 25 Apr 2026; Arkansas and Utah launched only | https://en.wikipedia.org/wiki/Virginia-class_submarine ; CRS "26 Virginia" https://www.everycrsreport.com/reports/RL32418.html | agree |
| 2 | US_SSN_VIRGINIA | status.building_or_planned | 2 (Block IV) | 2 Block IV building (SSN-800, SSN-801) | https://en.wikipedia.org/wiki/Virginia-class_submarine | agree |
| 3 | US_SSN_VIRGINIA | vls.cells | 12 | 12 (12 VLS tubes Blk I-II; 2 VPT x 6 Blk III-IV) | https://www.everycrsreport.com/reports/RL32418.html ; https://www.seaforces.org/usnships/ssn/Virginia-class.htm | agree |
| 4 | US_SSN_VIRGINIA | torpedo_tubes.count | 4 | four 21-inch | https://www.everycrsreport.com/reports/RL32418.html | agree |
| 5 | US_SSN_VIRGINIA | torpedo_tubes.weapons_capacity | 25 [25..26] | "about 25 torpedoes", ~37 total; NT 26 | https://www.everycrsreport.com/reports/RL32418.html ; https://www.naval-technology.com/projects/nssn/ | agree |
| 6 | US_SSN_VIRGINIA | length / beam | 114.9 m / 10.4 m | 377 ft / 34 ft | https://www.everycrsreport.com/reports/RL32418.html | agree |
| 7 | US_SSN_VIRGINIA | displacement_full_t | 7800 [7300..7900] | ~7,800 tons (CRS); 7,300 t dived (NT); 7,900 t (Wikipedia, Seaforces) | as above ; https://www.seaforces.org/usnships/ssn/Virginia-class.htm | agree (unit caveat, finding 10) |
| 8 | US_SSN_VIRGINIA | max_speed_kn | 25 [25..35] | "25+ knots" official; "allegedly up to 35" | https://man.fas.org/dod-101/sys/ship/nssn.htm ; https://en.wikipedia.org/wiki/Virginia-class_submarine | figure agrees, treatment disputed (finding 5) |
| 9 | US_SSN_VIRGINIA | test_depth_m | 240 [240..490] | ">800 ft"; "allegedly around 1,600 ft (490 m)" | same | figure agrees, treatment disputed (finding 5) |
| 10 | US_SSN_VIRGINIA | crew | 134 [113..135] | NT 134; Wikipedia 135 infobox / 134 text; FAS 113; Seaforces 135 | https://www.naval-technology.com/projects/nssn/ | agree |
| 11 | US_SSN_VIRGINIA | sensors (BQQ-10, LAB, TB-29, TB-16/34, BLQ-10, 2 x BVS-1, BPS-16) | as listed | same fit | https://www.seaforces.org/usnships/ssn/Virginia-class.htm ; https://www.naval-technology.com/projects/nssn/ | agree |
| 12 | US_SSN_VIRGINIA_V | status.in_service | 0 | 0; first boat SSGN 803 due FY2029 | https://www.armyrecognition.com/news/navy-news/2026/u-s-navy-reclassifies-19-planned-virginia-class-submarines-to-form-next-generation-strike-fleet | agree |
| 13 | US_SSN_VIRGINIA_V | status.building_or_planned | 11 [10..12] | 10 Block V VPM boats + 9 Block VI = 19 SSGNs (Navy, via Marine Insight and TWZ); TWZ: 11 Block V of which Oklahoma has no module; Wikipedia: "Block V has twelve boats" | https://www.twz.com/sea/stretched-virginia-class-recategorized-as-guided-missile-submarines-ssgns ; https://www.marineinsight.com/us-navy-reclassifies-19-virginia-class-submarines-to-expand-guided-missile-strike-capability/ | disagree on best value (finding 6) |
| 14 | US_SSN_VIRGINIA_V | vls.cells / TLAM rounds | 40 (12 + 28) | 4 tubes x 7 = 28, plus 12 = 40 | https://www.everycrsreport.com/reports/RL32418.html ; Army Recognition (above) | agree |
| 15 | US_SSN_VIRGINIA_V | length_m | 140.5 | ~461 ft (377 + 84) | https://www.everycrsreport.com/reports/RL32418.html | agree |
| 16 | US_SSN_VIRGINIA_V | displacement_full_t | 10200 | ~10,200 tons (CRS, Army Recognition); Seaforces 10,400 | same ; https://www.seaforces.org/usnships/ssn/Virginia-class.htm | agree |
| 17 | US_SSN_VIRGINIA_V | torpedo_tubes.count / capacity | 4 / 25 | four 21-inch; weapons rise ~37 to ~65 | TWZ and CRS (above) | agree |
| 18 | US_SSN_VIRGINIA_V | reclassification date, FY2038 | 3 Aug 2026; not before FY2038 | announced 3 Aug 2026; full 19 not before FY2038 | TWZ (above) | agree |
| 19 | US_SSN_LA | status.in_service | 17 [17..18] | Wikipedia hull table 17 "Active, in commission"; infobox 18; Stripes/NVR 18 + six decommissioning | https://en.wikipedia.org/wiki/Los_Angeles-class_submarine ; https://www.stripes.com/branches/navy/2026-08-07/navy-decommissions-submarine-uss-san-juan-22484496.html | agree |
| 20 | US_SSN_LA | hull_names (17 boats) | 753, 756, 758-763, 765-773 | identical set | https://en.wikipedia.org/wiki/Los_Angeles-class_submarine | agree |
| 21 | US_SSN_LA | vls.cells | 12 | 12 bow VLS on the final 31 boats (SSN-719+) | https://www.everycrsreport.com/reports/RL32418.html ; https://man.fas.org/dod-101/sys/ship/ssn-688.htm | agree |
| 22 | US_SSN_LA | torpedo_tubes.count / capacity | 4 / 26 [24..26] | four 21-inch; "about 26"; NT 26; Seaforces ~25; Wikipedia 24 | CRS (above) ; https://www.naval-technology.com/projects/la/ ; https://www.seaforces.org/usnships/ssn/Los-Angeles-class.htm | agree |
| 23 | US_SSN_LA | length / beam / displacement | 109.7 m / 10.1 m / 6927 | 360 ft / 33 ft / 6,927 tons (FAS, Seaforces), ~6,900 (CRS) | https://man.fas.org/dod-101/sys/ship/ssn-688.htm | agree |
| 24 | US_SSN_LA | draft_m | 9.4 | 9.4 m | https://www.seaforces.org/usnships/ssn/Los-Angeles-class.htm | agree |
| 25 | US_SSN_LA | max_speed_kn | 32 [25..33] | official 20+; "30-32 knots maximum submerged"; Wikipedia 25+ official, 33+ reported | https://man.fas.org/dod-101/sys/ship/ssn-688.htm | agree |
| 26 | US_SSN_LA | test_depth_m | 290 [240..450] | 950 ft test, 1,475 ft collapse (FAS); Wikipedia infobox 450 m | same | agree |
| 27 | US_SSN_LA | crew | 129 | 13 officers + 116 enlisted (FAS); Wikipedia 129; Seaforces 130 | same | agree (official fact file not reachable) |
| 28 | US_SSN_LA | sensors: ESM | BLQ-10 deliberately omitted | AN/BLQ-10 "helps Virginia-, Los Angeles-, and Seawolf-class fast-attack submarines" | https://www.militaryaerospace.com/sensors/article/14303475/lockheed-martin-electronic-warfare-ew-submarine-radar | **disagree** (finding 1) |
| 29 | US_SSN_SEAWOLF | status.in_service | 3 (2 usable) | three boats; Connecticut back summer 2027; Seawolf availability May 2027-Feb 2030 | https://www.twz.com/sea/heavily-damaged-submarine-uss-connecticut-now-wont-return-to-service-until-2027 | agree |
| 30 | US_SSN_SEAWOLF | torpedo_tubes.count / capacity | 8 / 50 | eight tubes, 50 torpedoes or cruise missiles | https://www.everycrsreport.com/reports/RL32418.html ; https://man.fas.org/dod-101/sys/ship/ssn-21.htm | agree |
| 31 | US_SSN_SEAWOLF | torpedo_tubes.calibre_mm | 660 | 660 mm (FAS, NT, Seaforces "26-inch"); Wikipedia 26.5 in; CRS 30 in | https://www.naval-technology.com/projects/seawolf/ ; https://www.seaforces.org/usnships/ssn/Seawolf-class.htm | agree (note wording, finding 12) |
| 32 | US_SSN_SEAWOLF | vls.cells | 0 | no VLS; all weapons tube-launched | https://www.naval-technology.com/projects/seawolf/ | agree (citation issue, finding 8) |
| 33 | US_SSN_SEAWOLF | length / beam / displacement | 107.6 / 12.2 / 9138 | 353 ft / 40 ft / 9,138 (CRS), 9,137 (FAS, NT) | CRS and FAS (above) | agree |
| 34 | US_SSN_SEAWOLF | max_speed_kn / cruise | 35 / 20 [20..25] | official 25+; 35 max; 20 silent (table), 25 (text) | https://man.fas.org/dod-101/sys/ship/ssn-21.htm | agree |
| 35 | US_SSN_SEAWOLF | test_depth_m | 490 [240..610] | ~1,600 ft (FAS, Wikipedia, Seaforces); NT 610 m; Jane's 2,000 ft per FAS | same ; https://www.naval-technology.com/projects/seawolf/ | agree |
| 36 | US_SSN_SEAWOLF | crew | 140 [116..140] | Wikipedia 140 (14 + 126); FAS 133; NT 116; Seaforces 140 | https://en.wikipedia.org/wiki/Seawolf-class_submarine | agree |
| 37 | US_SSN_SEAWOLF | sensors: ESM | none listed | AN/BLQ-10 fitted to Seawolf class | https://www.militaryaerospace.com/sensors/article/14303475/lockheed-martin-electronic-warfare-ew-submarine-radar | **disagree** (finding 2) |
| 38 | US_SSGN_OHIO | status.in_service | 3 [3..4] | Georgia returned 27 Jul 2026, not deploying again; Ohio, Florida, Michigan remain; USS Ohio still "in active service" | https://www.twz.com/sea/prized-ohio-class-guided-missile-submarine-uss-georgia-heading-into-retirement ; https://en.wikipedia.org/wiki/USS_Ohio_(SSGN-726) | agree |
| 39 | US_SSGN_OHIO | vls.cells / TLAM rounds | 154 [100..154] | 22 tubes x 7 = 154; typically ~100 | CRS RL32418 ; TWZ (above) | agree |
| 40 | US_SSGN_OHIO | torpedo_tubes.count | 4 | four 533 mm | https://www.naval-technology.com/projects/ohio/ | agree |
| 41 | US_SSGN_OHIO | length / beam / displacement | 170.7 / 12.8 / 18750 | 560 ft / 42 ft / 18,750 tons | https://www.everycrsreport.com/reports/R41129.html | agree |
| 42 | US_SSGN_OHIO | max_speed_kn | 25 [20..25] | official 20+; 25 actual | https://man.fas.org/dod-101/sys/ship/ssgn-726.htm ; NT (above) | agree |
| 43 | US_SSGN_OHIO | special_operations.troops / DDS | 66 [66..102] / 2 | 66 (FAS, NT, Wikipedia, Army Recognition); 102 (NT); two dry deck shelters | NT, Army Recognition, TWZ (above) | agree |
| 44 | US_SSGN_OHIO | retirement schedule | Ohio FY2027, Florida FY2028, Michigan FY2029; Georgia Jul 2027 | same | TWZ and Army Recognition (above) | agree |
| 45 | US_SSGN_OHIO | sensors: ESM | none listed (legacy WLR-8/WLR-10 in fire_control) | AN/BLQ-10 covers "Ohio-class conventional guided-missile submarines" | https://www.militaryaerospace.com/sensors/article/14303475/lockheed-martin-electronic-warfare-ew-submarine-radar | **disagree** (finding 3) |
| 46 | US_SSBN_OHIO | status.in_service | 14 (8 Bangor / 6 Kings Bay) | 14; eight at Bangor, six at Kings Bay; SSBN-730 still in active service | https://www.everycrsreport.com/reports/R41129.html ; https://en.wikipedia.org/wiki/USS_Henry_M._Jackson | agree |
| 47 | US_SSBN_OHIO | missile_tubes.count / Trident rounds | 20 [20..24] | 24 built, 4 deactivated, 20 operational; "each carries 20 Trident D5s" | CRS R41129 ; https://missilethreat.csis.org/missile/trident/ | agree |
| 48 | US_SSBN_OHIO | endurance_days | 77 [70..140] | patrols ~77 days; Pennsylvania 140 days (2014), Alabama 132 (2021); NT 70/25 cycle | https://thebulletin.org/premium/2025-01/united-states-nuclear-weapons-2025/ | agree |
| 49 | US_SSBN_OHIO | Trident range (armament note) | >12,000 km | 12,000 km (CSIS); >12,000 km (Bulletin) | https://missilethreat.csis.org/missile/trident/ | agree |
| 50 | US_SSBN_OHIO | sensors: ESM | no BLQ-10 | BLQ-10 "is not for existing Ohio-class ballistic-missile submarines" | https://www.militaryaerospace.com/sensors/article/14303475/lockheed-martin-electronic-warfare-ew-submarine-radar | agree |
| 51 | US_SSBN_OHIO / US_SSGN_OHIO | draft_m, crew | 10.8 m; 155 | 10.8 m (35 ft 5 in); 15 officers + 140 enlisted | https://www.seaforces.org/usnships/ssbn/Ohio-class.htm | agree |

51 figures checked; 47 confirmed; 4 disputed (rows 13, 28, 37, 45), plus the treatment issue on rows 8-9.

## Citation audit

I opened the cited page and checked the cited claim for 38 datum/claim-to-source pairs.

**Supported (35)**

- `crs-rl32418`: Virginia 377 ft / 34 ft / ~7,800 tons / 4 tubes / ~25 torpedoes / 12 Tomahawks / ~37 total; Los Angeles 360 ft / 33 ft / ~6,900 tons / 4 tubes / ~26 / 12 VLS on final 31; Seawolf 353 ft / 40 ft / 9,138 tons / 8 tubes / 50 weapons, Jimmy Carter 12,158 tons; VPM 84 ft, 461 ft, ~10,200 tons, 4 x 7 = 28, 37 to 65; 49 SSNs (20 / 3 / 26) at start of FY2026; 62 built, 42 retired; 41 procured through FY2025; 1.1-1.2 boats a year; 24-36 month delay statement; SSGN retirement FY2026-FY2028. All present.
- `crs-r41129`: 14 SSBNs, 24 tubes with 4 deactivated, 560 ft / 42 ft / 18,750 tons, 42-year life, SSBN-730 out in 2027, up to five life extensions, Columbia 17 months late with first patrol late 2030 or 2031, 8 Bangor / 6 Kings Bay, Blue/Gold crews. All present.
- `gao-26-109256`: 24 Virginia + 20 Los Angeles in FY2025; ~11 percent on time; more than 15,000 days lost; 3,287 inactive idle days (all Los Angeles class); 7,296 active idle days (Los Angeles class); Pasadena idle from 1 Jan 2025, induction 15 Nov 2028; Seawolf excluded; both 2025 deliveries over three years late. All present.
- `bulletin-nuclear-notebook-us-2025`: every figure in the SSBN entry (20 missiles, 280/240, 4-5 warheads, ~90 per boat, yields, >12,000 km, 8-10 at sea, 4-5 hard alert, 30-36 patrols, 77 days, 140 and 132 day patrols, >60 percent Pacific, ~950 deployed, February 2023 overhauls, Jackson FY2027, Alabama 2028, Alaska extension, "dip below ... 12 boats for three years") is present.
- `fas-dod101-nssn`: 7,800 tons, 377 ft, 34 ft, draft 32 ft, 25+ kn, >800 ft, crew 113, 4 tubes, 12 VLS, 38 weapons, 1 internal + 14 external countermeasure launchers. Present.
- `fas-dod101-ssn688`: 6,927 tons, 360 ft, 33 ft, official 20+ kn, actual 30-32 kn, 950 ft test / 1,475 ft collapse, 13 + 116 crew, VLS from SSN-719, 688I from SSN-751 with mine-laying and under-ice changes. Present.
- `fas-dod101-ssn21`: 9,137 tons, 353 ft, 40 ft, draft 35 ft, 35 kn / 20 kn silent (25 kn in text), ~1,600 ft and Jane's 2,000 ft, eight 660 mm tubes, 50 weapons or 100 mines, 12 + 121 crew, 52,000 shp, ten-times and 70-times quieting claims, 29 planned. Present.
- `fas-dod101-ssgn726`: 16,764 / 18,750 tons, 560 ft, 42 ft, 20+ official and 25 kn actual, >1,000 ft, 15 + 140 crew, 4 tubes, 154 Tomahawk, 66 SEALs, 60,000 hp. Present.
- `navaltech-nssn-virginia`, `navaltech-los-angeles`, `navaltech-seawolf`, `navaltech-ohio`: all quoted figures present (7,300 t, crew 134, 26 weapons, 16-missile salvo, 29.84 MW; 26 weapons, BQQ-10(V4), legacy ESM set, Gulf War and 2003 counts; 35 kn / 20 kn, 610 m, crew 116, eight 660 mm tubes, 50 weapons, WLQ-4(V)1; 18 kn surfaced / 25 submerged, Mk 118, eight decoy launchers, 70/25 cycle, 66 and 102 SOF, two forward tubes as lock-out chambers).
- `twz-vpm-ssgn-reclassification-2026`: 3 Aug 2026; 11 Block V (Oklahoma without module) + 9 Block VI against the Navy's 19; 12 + 28 = 40 Tomahawks; 84 ft; four 21-inch tubes; FY2038; IRCPS from module tubes. Present.
- `twz-uss-georgia-retirement-2026`: return 27 Jul 2026; inactivation moved to July 2027 at Norfolk; Ohio FY2027 / Florida FY2028 / Michigan FY2029; 154 maximum, about 100 typical; two dry deck shelters; Isfahan judgement; Epic Fury unclear. Present.
- `twz-uss-connecticut-2027`: summer 2027; October 2021 grounding; retirement 2031; Seawolf May 2027 to February 2030. Present.
- `stripes-uss-san-juan-decom-2026`: 18 active in commission per NVR, six more in decommissioning. Present.
- `stripes-uss-alexandria-inactivation-2026`: Virginia boats quieter and able to work in shallower water. Present.
- `militarytimes-fy2026-inactivation-list`: Newport News, Alexandria, Georgia listed; Scranton absent. Present.
- `militarytimes-uss-georgia-farewell-2026`: "roughly 185 sailors". Present.
- `armyrecognition-vpm-ssgn-2026`: SSGN 803 in FY2029; 461 ft; ~10,200 tons; 84 ft; 4 x 7 + 2 x 6 = 40; 616 and 760; 66 SOF; two shelters. Present.
- `marineinsight-vpm-ssgn-2026`: 10 Block V + 9 Block VI; SSGN 803 FY2029; 70-foot module (correctly flagged as an outlier). Present.
- `wiki-virginia-class-submarine`, `wiki-los-angeles-class-submarine`, `wiki-seawolf-class-submarine`, `wiki-ohio-class-submarine`, `wiki-tomahawk-missile`, `wiki-harpoon-missile`: the attributed statements are present (26 active and the hull table; 17-boat table, 18 infobox, 450 m, 90 days, 129 crew, 37 and 24 weapons; 140 crew, 1,600 ft, 26.5-inch tubes; 35.5 ft draft, 12 kn surfaced, 35,000 shp, Georgia "inactivated July 31, 2026"; MST "to attack submarines to follow in FY26", Florida January 2024, 30 TLAMs June 2025; 1997 retirement, Olympia at RIMPAC 2018, January 2021 $10 million contract).

**Failed or partly failed (3)**

1. `US_SSN_SEAWOLF.vls.cells = 0` cites `crs-rl32418`. CRS does not address VLS on the Seawolf class at all. `navaltech-seawolf` ("no external weapons") carries the datum alone.
2. `US_SSBN_OHIO.missile_tubes.count` note says the deactivation was "completed 2017" and cites `crs-r41129` and `bulletin-nuclear-notebook-us-2025`. Neither gives the year. It is in `wiki-ohio-class-submarine` (and Seaforces), which is not cited on that datum.
3. Source record `wiki-an-bqq-10` (`https://en.wikipedia.org/wiki/AN/BQQ-10`) is a redirect to the Los Angeles-class article. It is the same page as `wiki-los-angeles-class-submarine`, not a separate source, and its title is misleading.

**Could not be verified (1, not counted as failed)**

- `usn-factfile-attack-submarines-ssn` (cited for Seawolf `torpedo_tubes.count` and `weapons_capacity`): HTTP 403. Both datums are fully supported by CRS, FAS and Naval Technology regardless.

**Minor attribution slips inside notes** (figures unaffected): the Ohio sensors note credits "TB-16 ... (Naval Technology, Wikipedia)" but Naval Technology lists only a BQR-15 towed array, with TB-16 coming from Wikipedia; TWZ does not give "seven per tube" or hull numbers, which come from CRS, Army Recognition and Wikipedia.

## Calibration audit

- Confidence labels are generally conservative and correct. Wikipedia-only datums (LA draft, LA surfaced speed, LA endurance, Ohio draft, Ohio surfaced speed, Virginia Block IV building count) are all `low`, as SCHEMA requires.
- `estimate: true` is set on the reported-actual speeds and depths for Los Angeles, Seawolf and Ohio. It is **not** set on Virginia `max_speed_kn` / `submerged_speed_kn` (25 kn), which is defensible because 25 is a declared figure, but the declared figure is a floor, not a maximum (finding 5).
- Same figure, two labels: Virginia `torpedo_tubes.weapons_capacity` (25, min 25, max 26) is `high` while `armament[US_TORP_MK48].rounds` (same value, same range, same sources) is `medium` (finding 11).
- Disagreements are recorded rather than hidden (Seawolf tube calibre, Ohio shaft power, LA weapon count, Block V boat count).

## Findings

### Major

1. **US_SSN_LA `sensors` — AN/BLQ-10 ESM wrongly omitted.** The entry lists no ESM and `fire_control.note` says a BLQ-10 backfit "is not confirmed in the sources consulted". Military & Aerospace Electronics (10 Jan 2024) states the AN/BLQ-10 "helps Virginia-, Los Angeles-, and Seawolf-class fast-attack submarines", and the sibling `us/sensors.2.json` already lists `US_SSN_LA` in `US_ESM_BLQ10.fitted_to` with a note that the legacy BRD-7/WLR-8/WLR-10 set is superseded. As written, a Los Angeles boat has no ESM in the sim. Correction: add `{ "sensor_id": "US_ESM_BLQ10", "count": 1 }` and rewrite the fire_control note. https://www.militaryaerospace.com/sensors/article/14303475/lockheed-martin-electronic-warfare-ew-submarine-radar

2. **US_SSN_SEAWOLF `sensors` — no ESM listed.** Same source names the Seawolf class as a BLQ-10 platform; `sensors.2.json` lists `US_SSN_SEAWOLF`. The entry mentions only the as-built WLQ-4(V)1 in a note. Correction: add `US_ESM_BLQ10`. Same URL.

3. **US_SSGN_OHIO `sensors` — no ESM listed.** Same source: BLQ-10 covers "Ohio-class conventional guided-missile submarines" and "is not for existing Ohio-class ballistic-missile submarines". So the SSGN should carry `US_ESM_BLQ10` and the SSBN should not (the SSBN entry is right). `sensors.2.json` lists `US_SSGN_OHIO`. Correction: add `US_ESM_BLQ10` to the SSGN entry only. Same URL.

4. **Dangling coined ids (all six entries).** `US_SONAR_TB16` and `US_RADAR_BPS16` are referenced by every entry and `US_SLBM_TRIDENT_D5` is the SSBN's main armament, but none of the three is defined in any `us/*.json` file or in `roster.json`. For the towed array the database already has a home: `US_SONAR_TB29` in `sensors.2.json` explicitly covers the fat-line TB-16/TB-34 family and lists all six classes in `fitted_to`, so the coined `US_SONAR_TB16` is both redundant and unresolvable. That also leaves a cross-file contradiction: `sensors.2.json` says `US_SONAR_TB29` is fitted to `US_SSGN_OHIO` and `US_SSBN_OHIO`, while this file gives the Ohio boats only the undefined `US_SONAR_TB16`. Correction: map the fat-line array to `US_SONAR_TB29` (or have a sensors file define `US_SONAR_TB16`), and add sensor and weapon entries for the BPS-15/16 radar and Trident II D5 or drop the references. Evidence: `data/navaldb/us/sensors.2.json` (entries `US_SONAR_TB29`, `US_ESM_BLQ10`).

5. **US_SSN_VIRGINIA and US_SSN_VIRGINIA_V `max_speed_kn`, `submerged_speed_kn`, `test_depth_m` — official floor stored as the value, inconsistently with the other entries.** Virginia is stored at 25 kn and 240 m (the declared "25+ knots" and "greater than 800 ft"), while Los Angeles is stored at 32 kn and 290 m and Seawolf at 35 kn and 490 m using FAS "actual" figures. The Los Angeles and Ohio official figures are floors of exactly the same kind (20+ kn, >800 ft) but were not used as the value there. Read literally, the sim gets a Virginia that is 7 kn slower and 50 m shallower than the Los Angeles class it replaces, and no faster than an Ohio SSBN. The file's own note says the true figure is "probably near 30", which has no source. The figures themselves are correctly quoted; the problem is treatment. Correction: either set `estimate: true` and flag in a machine-readable way that `value` is a lower bound, or apply one rule across all six entries (declared floor everywhere, or best reported figure everywhere). The only reported figures I saw for Virginia are Wikipedia's "allegedly up to 35 knots" and "allegedly around 1,600 feet (490 m)", which are already the file's max. https://man.fas.org/dod-101/sys/ship/nssn.htm and https://man.fas.org/dod-101/sys/ship/ssn-688.htm

### Minor

6. **US_SSN_VIRGINIA_V `status.building_or_planned` = 11.** The value is TWZ's count of Block V hulls, which includes Oklahoma, a boat the entry itself says has no payload module and is not the variant modelled. For the modelled variant the reported Navy figure is 10 Block V boats with the module, 19 in all with Block VI (Marine Insight; TWZ "the other 10"). Wikipedia says "Block V has twelve boats". Correction: value 10 (Block V payload-module boats), or 19 if the entry is meant to cover every planned payload-module SSGN, with the 10-19 spread in min/max and Oklahoma moved out of `hull_names` or clearly excluded from the count. https://www.twz.com/sea/stretched-virginia-class-recategorized-as-guided-missile-submarines-ssgns

7. **US_SSN_VIRGINIA `role` and `vls.compatible` — Maritime Strike Tomahawk stated more firmly than the evidence.** The role says "from FY2026 anti-ship strike" as fact and `US_ASM_MST` is in `vls.compatible` for Virginia, Block V and Los Angeles. The only basis is a 2025 Navy spokesperson's plan quoted by Wikipedia ("deployment to attack submarines to follow in FY26"); nothing I opened confirms it happened, and the armament notes in the same entries say so. The sibling `weapons.strike.1.json` lists no submarine in `US_ASM_MST.carried_by`. Correction: reword the role as planned, and make the platform and weapon files agree. https://en.wikipedia.org/wiki/Tomahawk_(missile)

8. **US_SSN_SEAWOLF `vls.cells` cites `crs-rl32418`,** which does not address VLS on the class. Drop the CRS citation or lower to `medium` (one reliable source). https://www.everycrsreport.com/reports/RL32418.html

9. **US_SSBN_OHIO `missile_tubes.count` note "completed 2017"** is not in either cited source. Add `wiki-ohio-class-submarine` or remove the year. https://en.wikipedia.org/wiki/Ohio-class_submarine

10. **`displacement_full_t` unit on all six entries.** The values are US "tons" as printed by CRS and FAS (long tons) under the unit `t`. Wikipedia converts 7,800 to 7,900 t for Virginia; the same conversion gives about 19,050 t for Ohio, 9,285 t for Seawolf, 7,040 t for Los Angeles and 10,360 t for Block V. A 1.6 percent effect, noted only in the Virginia entry. Correction: convert, or state the long-ton basis in every note. https://en.wikipedia.org/wiki/Virginia-class_submarine

11. **US_SSN_VIRGINIA `torpedo_tubes.weapons_capacity`** is `high` while the identical figure in `armament[US_TORP_MK48].rounds` is `medium`. With CRS saying "about 25" and Naval Technology 26, pick one label for both. https://www.everycrsreport.com/reports/RL32418.html

12. **US_SSN_SEAWOLF `torpedo_tubes.weapons_capacity` note** says "660 mm (26.5 in) per FAS, Naval Technology and Wikipedia". FAS and Naval Technology say 660 mm; Wikipedia says 26.5 inches, which is 673 mm; Seaforces says 26-inch (660 mm). Reword. https://en.wikipedia.org/wiki/Seawolf-class_submarine

13. **US_SSN_LA `status.in_service` note does not reconcile.** "CRS counted 20 at the start of FY2026; since then Newport News, Boise, Alexandria and San Juan have left service" gives 16, not 17. San Juan was decommissioned at Bremerton on 6 Aug 2026 after an inactivation that began earlier, so it was probably not among CRS's 20. The value 17 [17..18] itself matches the Wikipedia hull table and Stars and Stripes. Correction: fix the note's arithmetic. https://www.stripes.com/branches/navy/2026-08-07/navy-decommissions-submarine-uss-san-juan-22484496.html

14. **Source record `wiki-an-bqq-10`** is a redirect to the Los Angeles-class article and duplicates `wiki-los-angeles-class-submarine`. Remove or retitle. https://en.wikipedia.org/wiki/AN/BQQ-10

15. **US_SSN_SEAWOLF `status.fleets` "homeports not verified".** The Wikipedia fleet list gives Bangor, WA for Connecticut and Jimmy Carter (Seawolf's row fell outside the part I could read). Low-value gap, easily filled. https://en.wikipedia.org/wiki/List_of_current_ships_of_the_United_States_Navy

### Checked and found sound

- No system in the file is invented or misidentified. Launcher counts, cell counts and per-tube Tomahawk numbers are right for every block and class.
- The SSBN entry correctly has no BLQ-10.
- Status as of December 2026 holds up: USS Ohio and USS Henry M. Jackson are still shown in active service; Georgia is out; no Virginia after Idaho has commissioned.
- The Seawolf Tomahawk and Harpoon lines and the Los Angeles Harpoon line are left with null rounds and explicit "unconfirmed" notes. I found nothing to settle them either way.

## Resolution

Resolved 2026-12-08. WebSearch's shared budget was already used up when this pass started, so all checks were done with WebFetch on pages chosen directly: the Military & Aerospace Electronics BLQ-10 article, TWZ's VPM reclassification article, FAS DoD-101 NSSN, Seaforces Virginia class, the Wikipedia articles on Tomahawk, the Ohio class, USS Seawolf (SSN-21) and the list of current USN ships, and Stars and Stripes on San Juan. Validator: 0 errors, 0 warnings after the changes.

1. **LA BLQ-10: accepted.** Military & Aerospace Electronics (10 Jan 2024) says BLQ-10 "helps Virginia-, Los Angeles-, and Seawolf-class fast-attack submarines". Added `US_ESM_BLQ10` to the LA entry, rewrote the fire_control note, and added source `mae-blq10-lockheed-2024`.
2. **Seawolf BLQ-10: accepted.** Same source. Added the sensor, and the note now says it replaced the WLQ-4(V)1.
3. **Ohio SSGN BLQ-10: accepted.** Same source covers the SSGNs and says it "is not for existing Ohio-class ballistic-missile submarines". Added the sensor to the SSGN only. The SSBN fire_control note now records why it has none.
4. **Dangling ids: partly accepted.**
   - `US_SONAR_TB16` is replaced by `US_SONAR_TB29`, which sensors.2.json defines as the thin-line plus fat-line family. On the SSN entries it is now count 2 (one thin line, one fat line). On the Ohio entries it is count 1, the fat-line TB-16. This matches sensors.2.json `fitted_to`.
   - `US_RADAR_BPS16` references are removed from all six entries. Each radar description moves into that entry's fire_control note, flagged as needing a sensors-file id.
   - `US_SLBM_TRIDENT_D5` is **kept**. It is the SSBN's main armament and us/platforms.submarines.2.json shares it. Dropping it would leave the SSBN with no weapon. The fix belongs in a us/weapons file and roster.json, which are out of scope for this file. The datum note now says so.
5. **Virginia speed/depth floors: accepted (flag), value unchanged.** FAS confirms "25+ knots submerged" and "Greater than 800 feet". Seaforces also gives only "25+ knots". No reported actual figure from a reliable source exists, so no point value above the floor can honestly be recorded. The unsourced "probably near 30" is removed. The six speed/depth datums of both Virginia entries now carry `value_is_floor: true`, a machine-readable flag that SCHEMA.md does not yet define. Their notes and the entry notes tell the sim to pick a value within min-max, not the floor.
6. **Block V count: accepted.** The value is now 10 [10..11]: the payload-module boats, the variant modelled. TWZ says "the other 10 boats in this batch" carry the module and Oklahoma does not; Marine Insight and Seaforces both say 10. Oklahoma is explicitly excluded from the count in hull_names. Block VI (9) is noted as additional.
7. **MST: accepted.** Wikipedia only reports the 2025 plan ("deployment to attack submarines to follow in FY26"), with no confirmation of fielding. The Virginia role is reworded as planned and unconfirmed. The MST armament lines in the Virginia, Block V and LA entries are marked "PLANNED, FIELDING UNCONFIRMED", with the weapons-file disagreement noted. `vls.compatible` keeps MST as planned compatibility. Updating `carried_by` in weapons.strike.1.json is out of scope.
8. **Seawolf vls.cells CRS citation: accepted.** CRS is removed and confidence is now medium (Naval Technology alone).
9. **Ohio "completed 2017": accepted.** Wikipedia says "four tubes on each SSBN were deactivated in 2017". `wiki-ohio-class-submarine` is added to the datum sources and the note is clarified.
10. **Displacement unit: accepted (note, not conversion).** Every displacement note now states the long-ton basis and gives the metric equivalent. Values are kept as sourced.
11. **Virginia weapons_capacity confidence: accepted.** Lowered to medium to match the Mk 48 rounds datum.
12. **Seawolf tube calibre wording: accepted.** The note now gives 660 mm (FAS, Naval Technology, Seaforces 26-inch), Wikipedia 26.5 in (673 mm) and CRS 30 in.
13. **LA in_service arithmetic: accepted.** The note now reads 20 - 3 (Newport News, Boise, Alexandria) = 17, with San Juan taken as already in inactivation. That last point is flagged as an inference. Stars and Stripes gives the 6 Aug 2026 decommissioning but not the start of inactivation. The value 17 [17..18] is unchanged.
14. **`wiki-an-bqq-10`: accepted.** The source record is removed, along with its citation in the LA entry; `wiki-los-angeles-class-submarine` already covers it.
15. **Seawolf homeports: accepted.** All three boats are at Naval Base Kitsap-Bangor: the Wikipedia fleet list covers Connecticut and Jimmy Carter, and the USS Seawolf article covers Seawolf (moved from Groton in 2007). Both sources are added.
