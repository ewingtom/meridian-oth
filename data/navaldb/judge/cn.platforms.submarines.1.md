# Judge report: cn/platforms.submarines.1.json

Audited 2026-12-08. Entries: CN_SSN_093, CN_SSN_093A, CN_SSGN_093B, CN_SSN_091, CN_SSBN_094, CN_SSK_039.
Validator: `node scripts/navaldb-validate.mjs` reported 0 errors and 0 warnings (6 entries, 133 datums, 49 null).

Web access: WebFetch worked throughout. The shared WebSearch budget was already used up when I made my first search, so all checks used WebFetch on pages I chose: the cited primary documents plus independent reference pages. USNI News, Naval News and the Naval News SUBPAC article returned HTTP 403, so I could not check those three citations directly.

## Verdict

This is a careful, well-sourced file. Almost every figure I re-derived matched what its source says, and disagreements between sources are recorded openly as min/max with notes rather than hidden. The headline simulation figures are correct and supported by primary sources:
- 12 SLBM tubes per Jin
- JL-3 range of 5,400 nm (about 10,000 km) and JL-2 range of 3,900 nm (about 7,200 km)
- a 24-cell VLS on the Type 093B (ONI, March 2026)
- 2 Shang I, 4 Shang II, 6 Jin and 13 Song

The main problem is the Type 093B `in_service` value of 6. ONI's March 2026 testimony counts "at least two" operational SSGNs, and DoD 2024 projected three operational by 2025. Six is a count of boats *launched*, not boats in service. Because each boat carries 24 cells, this triples the modelled SSGN strike capacity (144 cells instead of about 48). There are also a few small calibration and internal-consistency issues. Score: 8/10.

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| 093 | in_service | 2 | 2 Shang I (DoD 2024 via CRS) | https://www.everycrsreport.com/reports/RL33153.html | agree |
| 093 | length_m | 107 (107-120) | NavTech 107; Wiki 108.5; Seaforces 110; DefenseNews ~110; poster ~120 | https://www.naval-technology.com/projects/shang-class-nuclear-powered-attack-submarines-china/ ; https://en.wikipedia.org/wiki/Type_093_submarine ; https://www.seaforces.org/marint/China-Navy-PLAN/Submarines/Type-093-Shang-class.htm | agree |
| 093 | displacement_full_t | 7000 (6100-8000) | NavTech 7,000; DefenseNews ~6,100; Wiki 6,675; poster ~8,000 | https://www.defensenews.com/naval/2022/05/16/satellite-photos-show-possible-new-chinese-nuclear-submarine-able-to-launch-cruise-missiles/ | agree |
| 093 | max_speed_kn | 28 (28-30) | Wiki 28 for 093; poster "up to 28" | https://en.wikipedia.org/wiki/Type_093_submarine | agree |
| 093 | torpedo tubes / load | 6; 20 torpedoes or 36 mines | 6 tubes (4 above, 2 below); 20 torpedoes or 36 mines | Naval Technology (above) | agree |
| 093 | crew | 100 | 100 | Naval Technology; Seaforces | agree |
| 093 | test_depth_m | 400 | ~400 m on poster ("Type 093", variant not stated) | https://www.armyrecognition.com/archives/archives-naval-defense/naval-news-navy-2025/china-reveals-key-capabilities-of-four-major-submarine-classes-during-navy-day | agree |
| 093A | in_service | 4 | 4 Shang II (DoD 2024 via CRS) | CRS (above) | agree |
| 093A | max_speed_kn | 30 | Wiki 30; NavTech 30 | Wikipedia; Naval Technology | agree |
| 093A | vls.cells | 0 | Hump is likely towed-array stowage, not VLS | Wikipedia; https://rusi.org/explore-our-research/publications/commentary/chinese-submarine-warfare-natural-evolution-or-game-changing-revolution | agree |
| 093B | vls.cells | 24 (12-24) | ONI: "24-cell vertical launch system"; ArmyRec 12-24; DefenseNews model 18 | https://www.uscc.gov/sites/default/files/2026-03/RADM_Brookes_Testimony.pdf ; https://www.armyrecognition.com/archives/archives-naval-defense/naval-news-navy-2025/china-to-expand-its-nuclear-submarine-fleet-as-the-production-of-type-093b-increases | agree |
| 093B | in_service | 6 (2-8) | ONI: "at least two" SSGNs operational; at least 6 of 8 launched. DoD 2024: 3 could be operational by 2025 | ONI PDF (above); CRS (above) | **disagree** (see F1) |
| 093B | total_expected | 8 (8-9) | ONI 8 expected; IISS 9 launched 2022-2026 | ONI PDF; https://breakingdefense.com/2026/02/china-building-more-nuclear-subs-than-america-iiss-report/ | agree |
| 093B | length_m | 110 | ~110 m (DefenseNews, Wiki) | DefenseNews; Wikipedia | agree |
| 093B | displacement | 7000 (6700-8000) | Wiki 6,700-7,000; poster ~8,000 | Wikipedia; ArmyRec Navy Day | agree |
| 091 | in_service | 0 (0-3) | DoD/ONI six SSNs = 2 Shang I + 4 Shang II, so no Han counted; Wikipedia still lists 3 active | CRS; ONI; https://en.wikipedia.org/wiki/Type_091_submarine | agree (judgement correctly recorded as a range) |
| 091 | length / displacement / speed | 106 m / 5,600 t / 25 kn | 403-405: 106 m, 5,600 t, 25 kn | Wikipedia Type 091 | agree |
| 091 | test_depth_m | 300 | Designed maximum depth 300 m, reached by hull 404 in 1988 | Wikipedia Type 091 | agree |
| 094 | in_service | 6 | 6 (DoD via CRS; ONI; Bulletin) | CRS; ONI; https://thebulletin.org/premium/2025-03/chinese-nuclear-weapons-2025/ | agree |
| 094 | building_or_planned | 2 | IISS: 7th and 8th launched 2024 and 2025; ONI: +2 SSBNs by 2027 | Breaking Defense; ONI | agree |
| 094 | vls.cells / SLBM rounds | 12 | 12 per boat (DoD; Bulletin: 12 tubes, not 16; CSIS) | CRS; Bulletin; https://chinapower.csis.org/ssbn/ | agree |
| 094 | JL-3 range_km | 10000 | 5,400 nm (DoD 2024); about 10,000 km (Bulletin; DoD 2025 per Erickson) | CRS; Bulletin; https://www.uscc.gov/sites/default/files/2026-03/Andrew_Erickson_Statement_for_the_Record.pdf | agree |
| 094 | JL-2 range_km | 7200 (7200-9000) | 3,900 nm (DoD); 7,200 km (CSIS ChinaPower, Bulletin); 8,000-9,000 km (CSIS MT) | CRS; ChinaPower; https://missilethreat.csis.org/missile/jl-2/ | agree |
| 094 | length_m | 135 (135-137) | FAS ~135; Seaforces 135; ChinaPower ~137; poster ~135 | https://nuke.fas.org/guide/china/slbm/type_94.htm ; https://www.seaforces.org/marint/China-Navy-PLAN/Submarines/Type-094-Jin-class.htm | agree |
| 094 | displacement | 11,000 sub / 8,000 surf | Poster ~11,000 / ~8,000; Seaforces 11,000 | ArmyRec; Seaforces | agree |
| 094 | speed / depth / crew | 30 kn / 400 m / 140 | Poster 30 kn, 400 m, 140; Seaforces 26+ kn, 300+ m, 120 | ArmyRec; Seaforces | agree |
| 039 | in_service | 13 | DoD: 13 delivered; Seaforces and Wiki: 13 active | CRS; https://www.seaforces.org/marint/China-Navy-PLAN/Submarines/Type-039-Song-class.htm | agree |
| 039 | dimensions | 74.9 / 8.4 / 5.3 m; 2,250 t sub; 1,700 t surf | Same (Wiki, Seaforces; NavTech 75 m) | https://en.wikipedia.org/wiki/Type_039_submarine ; https://www.naval-technology.com/projects/song/ | agree |
| 039 | speeds | 22 sub / 12-15 surf | NavTech 22 kn dived, 12-15 kn surfaced (poster ~20 kn, not used) | Naval Technology | agree |
| 039 | test depth / crew / tubes / load | 300 m / 60 / 6 / 18 or 24-36 mines | Same | NavTech; Wiki; ArmyRec | agree |
| 039 | AIP | none | Wiki and NavTech describe the class as diesel-electric only. ONI's sentence "Yuan- and Song-class vessels with air-independent propulsion" is ambiguous | ONI PDF | agree (see F5) |

## Citation audit

| Datum | Cited source | Page supports? |
|---|---|---|
| 093B vls.cells 24 | oni-brookes-uscc-2026 | Yes, verbatim "24-cell vertical launch system" |
| 093B in_service floor 2 / 6 of 8 launched | oni-brookes-uscc-2026 | Yes |
| 093/093A counts 2/4; Song 13; Jin 12 missiles; JL-2/JL-3 nm ranges | crs-rl33153 | Yes |
| JL-3 ~10,000 km per DoD 2025 | erickson-uscc-2026 | Yes (cites CMPR 2025 p.86) |
| Jin 12 tubes, not 16; JL-2 7,200 km; Yalong | bulletin-nn-china-2025 | Yes |
| JL-2 8,000-9,000 km | csis-mt-jl2 | Yes |
| Jin ~137 m; JL-2 7,200 km | csis-chinapower-ssbn | Yes |
| Jin 135 m; 6 tubes | fas-nuke-type94 | Yes (no beam or displacement on page; the file does not cite it for those) |
| Poster figures for 094/093/039 | armyrec-navyday-2025 | Yes |
| 093 7,000 t, 20 torpedoes or 36 mines, 4+2 tubes | navaltech-shang | Yes |
| 093 ~110 m, ~6,100 t; 18-cell model | defensenews-093b-2022 | Yes |
| 093B "12 tubes", 12-24 | armyrec-093b-2025 | Yes |
| 9 Type 093B launched; 7th/8th Jin | breakingdefense-iiss-2026 | Yes |
| YJ-18/CJ-10 adoption; MK48-class torpedo; ASuW focus | cmsi-undersea-quicklook-2023 | Yes |
| 093A hump = towed array; "about 30 knots" | rusi-sub-warfare-2025 | Partly. RUSI supports the hump being towed-array stowage. It gives 30 kn only as the design requirement, not as achieved 093A speed (minor) |
| Song specs; Han specs | wiki-type039, wiki-type091, seaforces-type039/094/093 | Yes |
| 094 note "2025 DoD report omits SSBN discussion altogether" | fas-cmpr-2025 | Page says the report has "no mention" of SSBNs, but Erickson cites a JL-3 range figure in CMPR 2025. The two sources conflict and the file uses both without reconciling them (minor) |
| usni-oni-subs-2026, navalnews-subpac-2025, navalnews-093b-image-2024 | | Could not verify (HTTP 403) |

## Findings

**F1 (major) CN_SSGN_093B.status.in_service = 6.** ONI's March 2026 testimony counts "at least two" SSGNs as operational, and says at least six of eight expected units have *launched* since 2022. DoD 2024 projected three operational by 2025. Six is a launch count; nine months later it is still not an evidenced in-service figure, and no commissioning has been published. Because each boat has 24 cells, this triples the modelled SSGN VLS capacity.
- **Correction:** set value about 3 (min 2, max 6), keep low confidence, and move launched-boat counts to building_or_planned or a launched note.
- **Sources:** https://www.uscc.gov/sites/default/files/2026-03/RADM_Brookes_Testimony.pdf ; https://www.everycrsreport.com/reports/RL33153.html

**F2 (minor) CN_SSBN_094 status note vs JL-3 range note.** The status note says the 2025 DoD report omits SSBNs altogether (FAS). The JL-3 range datum cites DoD 2025 at about 10,000 km via Erickson, who quotes CMPR 2025 p.86.
- **Correction:** reconcile the two. Say that CMPR 2025 has no SSBN narrative but does include the JL-3 in its missile figure.
- **Sources:** https://www.uscc.gov/sites/default/files/2026-03/Andrew_Erickson_Statement_for_the_Record.pdf ; https://fas.org/publication/the-pentagons-slimmed-down-2025-china-military-power-report/

**F3 (minor) CN_SSN_093A max_speed_kn cites RUSI.** RUSI gives 30 kn only as the design requirement, not as achieved 093A speed.
- **Correction:** drop RUSI from this datum, or reword the note.
- **Source:** RUSI URL above.

**F4 (minor) Calibration.** Several datums have confidence "high" with estimate=true: torpedo_tubes.count on 093, 093A and 039, and vls.cells on 093B. They are legitimate figures. For the 093B VLS, ONI is an official intelligence assessment, so "high" with estimate=true is defensible. For the torpedo tube counts, estimate=false would be more consistent. Separately, `test_depth_m` = 400 on 093, 093A and 093B is marked estimate=false even though the poster does not say which variant or which kind of depth it is. The file already notes this, so it is acceptable; low confidence is appropriate.

**F5 (minor) CN_SSK_039 AIP.** ONI's 2026 testimony wording, "Yuan- and Song-class vessels with air-independent propulsion", could be read as crediting the Song with AIP. All reference sources say the 039/039G is diesel-electric only, so the file's "no AIP" is right.
- **Suggestion:** add a note flagging the ambiguous ONI wording so a later editor does not "correct" it.
- **Source:** ONI PDF above.

**F6 (minor) CN_SSN_091.** in_service 0 is an inference from DoD/ONI SSN totals. Wikipedia and Seaforces still list three active. This is handled correctly as min 0 / max 3 with a note. Medium confidence is slightly generous for an inference; low would be more defensible.

No system was misidentified and no weapon class was wrong. The YJ-19, CJ-10 and YJ-21 attributions are properly hedged, and the YJ-21 is correctly excluded from the 093B's compatible list.

## Resolution

Fix pass 2026-12-08. Web access: WebSearch was not needed. I used WebFetch, plus curl and pdftotext on the two USCC PDFs. I re-read the ONI testimony text (lines on SSGNs, AIP and launches), the CRS RL33153 mirror (DoD 2024 quotations on the SHANG III), the Erickson statement (footnote 6, CMPR 2025 p. 86), the FAS article on CMPR 2025, and the RUSI commentary. None of these findings had been applied before this pass. Validator: 0 errors, 0 warnings.

- **F1: accepted.** I confirmed ONI's wording: "at least two nuclear-powered guided missile submarines (SSGN)" operational, and "at least six of eight expected units have launched since 2022". CRS quotes DoD 2024: the PRC "could have three hulls of this class operational by 2025".
  - `CN_SSGN_093B.status.in_service` is now 3 (min 2, max 6), confidence low. The maximum is ONI's launched floor, and the note explains why the 8 and 9 figures are launch counts.
  - `building_or_planned` changed from null to 5 (min 2, max 7), confidence low. This is launched-or-building minus operational, using an 8-9 total. I added sources: ONI, CRS, IISS/Breaking Defense and Wikipedia.
  - Modelled SSGN VLS capacity drops from 144 to about 72 cells (range 48-144).
- **F2: accepted.** FAS says the 2025 report has "no mention of China's ballistic missile submarines". Erickson cites CMPR 2025 p. 86, where the Fielded Nuclear Ballistic Missiles figure shows the JL-3 at about 10,000 km. I reworded the `CN_SSBN_094` status note to reconcile the two sources and added `erickson-uscc-2026` and `fas-cmpr-2025` to the entry's source list.
- **F3: accepted.** RUSI mentions 30 kn only as the design speed that constrained hull size. I removed `rusi-sub-warfare-2025` from the sources for `CN_SSN_093A` max_speed_kn and reworded the note. The value of 30 kn stays, supported by Naval Technology, Seaforces and Wikipedia.
- **F4: accepted (partly; judge's own calibration).**
  - `torpedo_tubes.count` changed to estimate=false on 093, 093A and 039, since these are directly stated counts.
  - `CN_SSGN_093B` vls.cells keeps high confidence with estimate=true. The ONI figure is an official assessment, and the judge called this defensible.
  - The 093/093A/093B test_depth_m figures are unchanged. Their notes already flag that the poster is ambiguous, and the judge accepted them.
- **F5: accepted as a note.** The ONI sentence was re-read in context: the next sentence credits only the Yuan with AIP. I appended a note to `CN_SSK_039` propulsion explaining the ambiguity and warning against changing it to AIP without an explicit source. The value (no AIP) is unchanged.
- **F6: accepted.** `CN_SSN_091.status.in_service` confidence changed from medium to low. Value 0 (min 0, max 3) is unchanged.
