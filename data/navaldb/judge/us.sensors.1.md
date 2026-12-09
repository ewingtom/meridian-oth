# Judge report: us/sensors.1.json

Auditor: independent judge (second pass). Date: 2026-12-08.
File: `data/navaldb/us/sensors.1.json` (12 entries, 99 datums).
Validator: `node scripts/navaldb-validate.mjs` -> 0 errors, 0 warnings (high 17 / medium 21 / low 61; 35 estimates; 23 null).

Research note: the shared WebSearch budget for this run was already exhausted when this audit started, so every check below was made with WebFetch on pages chosen directly (FAS, CSIS Missile Threat, RTX, Saab, Naval Technology, Breaking Defense, The War Zone, Wikipedia). A few current-status items (Stennis redelivery, Zumwalt radar decisions after 2020) could therefore not be independently re-searched; they are flagged where relevant.

## Verdict

This is a careful, well-hedged file. Every simulation-critical figure I re-derived (SPY-1 face count and open-source range band, SPG-62 illuminator counts per class, SPY-6 RMA/face counts for (V)1-(V)4, SPQ-9B 30 rpm / 1-degree beam / 20 nmi ASMD sector, SPS-49 250 nmi / 6-12 rpm / 360 kW / 3.3 deg, SPS-48 250 nmi / 7.5-15 rpm, SPS-67 C-band 104 km / 280 kW, TRS-4D 250 km / >1,000 tracks, Sea Giraffe 180 km / 1 s revisit, SQS-53 3 kHz / 4.8 m array, hull counts for cruisers, destroyers and LCS) matched the pages I opened, and the cited pages do say what the file claims in every spot-check but two small attribution slips. Nulls are honest (no invented SPY-6 or SPG-62 ranges). Problems are calibration and wording only: one medium-confidence datum resting solely on Wikipedia, one source disagreement (SPQ-9B range) recorded in a note but not as min/max, a stale min on the SPY-6(V)1 hull count, a schema-awkward datum on the SQS-53 entry, and two misattributions (SPS-49(V)5 on Nimitz credited implicitly to FAS; SPY-1 average power credited to the Wikipedia infobox). No critical findings. Score 8.5/10.

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| US_RADAR_SPY1D | antenna.faces | 4 | 4 ("Each radar has four faces") | https://missilethreat.csis.org/defsys/an-spy-1-radar/ | agree |
| US_RADAR_SPY1D | instrumented_range_km | 324 (190-370) | spec 175 nmi/324 km; infobox 370 km; CSIS ~370 km | https://en.wikipedia.org/wiki/AN/SPY-1 ; https://missilethreat.csis.org/defsys/an-spy-1-radar/ | agree (see finding 7 on choice of value) |
| US_RADAR_SPY1D | range_vs_targets sea-skimmer | 83 km | 45 nmi | https://en.wikipedia.org/wiki/AN/SPY-1 | agree |
| US_RADAR_SPY1D | simultaneous_tracks max | 800 | "200 each array, 800 total" | https://en.wikipedia.org/wiki/AN/SPY-1 | agree |
| US_RADAR_SPY1D | peak/average power | 6,000 / 58 kW | 6 MW (infobox+spec); 58 kW (spec section only) | https://en.wikipedia.org/wiki/AN/SPY-1 | agree (attribution slip, finding 6) |
| US_RADAR_SPY1D | radiating elements | 4,350 (1B), 4,096 (1A) | same | https://en.wikipedia.org/wiki/AN/SPY-1 | agree |
| US_RADAR_SPY1D | reaction time (notes) | <10 s | "less than 10 sec" | https://man.fas.org/dod-101/sys/ship/weaps/an-spy-1.htm | agree |
| US_RADAR_SPY1D | SPY-1D(V) OT May 1996 / LRIP Dec 1996 | as file | as file | https://man.fas.org/dod-101/sys/ship/weaps/an-spy-1.htm | agree |
| US_RADAR_SPY1D | units_in_service | 74 | 21 Flt I + 7 Flt II + 46 Flt IIA active = 74; DDG-127 delivered, not commissioned | https://en.wikipedia.org/wiki/List_of_Arleigh_Burke-class_destroyers | agree |
| US_RADAR_SPY1D | simultaneous_engagements | 3 (SPG-62) | 3 x AN/SPG-62 | https://www.naval-technology.com/projects/burke/ ; https://en.wikipedia.org/wiki/AN/SPG-62 | agree |
| US_RADAR_SPY1B | units_in_service | 5 | "As of September 2026, five ships remain active" (CG-59, 62, 64, 65, 71) | https://en.wikipedia.org/wiki/Ticonderoga-class_cruiser | agree |
| US_RADAR_SPY1B | simultaneous_engagements | 4 | four AN/SPG-62 | https://www.naval-technology.com/projects/ticonderoga/ | agree |
| US_RADAR_SPY1B | SPY-1B(V) in CG-59 and remaining cruisers | as file | as file | https://man.fas.org/dod-101/sys/ship/weaps/an-spy-1.htm | agree |
| US_RADAR_SPY6V1 | antenna.faces / rma_per_face | 4 / 37 | "4 array faces - each with 37 RMAs" | https://www.rtx.com/raytheon/what-we-do/sea/spy6-radars | agree |
| US_RADAR_SPY6V1 | rma_edge_m | 0.61 | "2'x2'x2' box" | https://www.rtx.com/raytheon/what-we-do/sea/spy6-radars | agree |
| US_RADAR_SPY6V1 | variants_note (V)4 | 4 x 24 RMAs | 4 fixed faces, 24 RMAs each | https://www.rtx.com/raytheon/what-we-do/sea/spy6-radars | agree |
| US_RADAR_SPY6V1 | sensitivity_gain_db | 15 dB | 15 dB / "30 times more sensitive" | https://en.wikipedia.org/wiki/AN/SPY-6 | agree |
| US_RADAR_SPY6V1 | aperture_m | 4.3 | 14 ft (4.3 m); 20 ft needed | https://en.wikipedia.org/wiki/AN/SPY-6 | agree |
| US_RADAR_SPY6V1 | units_in_service | 2 (min 1) | DDG-125 + DDG-128 (commissioned 3 Oct 2026, active) | https://en.wikipedia.org/wiki/USS_Ted_Stevens ; https://en.wikipedia.org/wiki/List_of_Arleigh_Burke-class_destroyers | agree on 2; min 1 stale (finding 3) |
| US_RADAR_SPY6V2 | rma_per_face / faces | 9; (V)2 1 rotating; (V)3 3 fixed | same | https://www.rtx.com/raytheon/what-we-do/sea/spy6-radars | agree |
| US_RADAR_SPY6V2 | units_in_service | 1 (McCool) | McCool commissioned 7 Sep 2024 with SPY-6(V)2; Stennis RCOH "expected to be completed by October 2026", no redelivery found | https://en.wikipedia.org/wiki/USS_Richard_M._McCool_Jr. ; https://en.wikipedia.org/wiki/USS_John_C._Stennis | agree |
| US_RADAR_SPY6V2 | CVN-79 status | sea trials, delivery March 2027 | "scheduled to be delivered to the Navy in March 2027" | https://en.wikipedia.org/wiki/USS_John_F._Kennedy_(CVN-79) | agree |
| US_RADAR_SPY6V2 | unit_cost_usd_million | 180 | ~$180M vs ~$500M DBR | https://en.wikipedia.org/wiki/Gerald_R._Ford-class_aircraft_carrier | agree |
| US_RADAR_SPY3 | instrumented_range_km | 320 (low, estimate) | infobox "200 mi (320 km)" | https://en.wikipedia.org/wiki/AN/SPY-3 | agree |
| US_RADAR_SPY3 | SPY-4 deleted from DDG-1000 June 2010 | as file | as file | https://en.wikipedia.org/wiki/Zumwalt-class_destroyer | agree |
| US_RADAR_SPY3 | antenna.faces | null | no page opened states a count; TWZ caption "two fixed-face AN/SPY-3 antenna arrays" | https://www.twz.com/37082/navys-troubled-stealth-destroyers-may-have-radars-replaced-before-ever-sailing-on-a-mission | agree (null is honest) |
| US_RADAR_SPY3 | illumination for ESSM and SM-2 | as file | "fire-control illumination for the ESSM and standard missiles" | https://www.naval-technology.com/projects/dd21/ | agree |
| US_RADAR_SPQ9B | rotation_rate_rpm | 30 | "30 Revolutions Per Minute" | https://man.fas.org/dod-101/sys/ship/weaps/an-spq-9.htm | agree |
| US_RADAR_SPQ9B | beamwidth_deg | 1 | "one-degree beam" | https://man.fas.org/dod-101/sys/ship/weaps/an-spq-9.htm | agree |
| US_RADAR_SPQ9B | instrumented_range_km | 37 | FAS 20 nmi ASMD sector; Wikipedia 9B "twice the range" of 9A (20 nm) | FAS above; https://en.wikipedia.org/wiki/AN/SPQ-9 | partial (finding 2) |
| US_RADAR_SPQ9B | Oldendorf Oct 2002 | as file | as file | https://en.wikipedia.org/wiki/AN/SPQ-9 | agree |
| US_RADAR_SPS48 | instrumented_range_km | 460 | 250 nmi (460 km); FAS gives no range | https://en.wikipedia.org/wiki/AN/SPS-48 ; https://man.fas.org/dod-101/sys/ship/weaps/an-sps-48.htm | agree on value; confidence too high (finding 1) |
| US_RADAR_SPS48 | rotation_rate_rpm | 15 (7.5-15) | "7.5 or 15 rpm" | https://en.wikipedia.org/wiki/AN/SPS-48 | agree |
| US_RADAR_SPS48 | ROAR 29 radars / $169.3M / 87% / 104% | as file | as file | https://en.wikipedia.org/wiki/AN/SPS-48 | agree |
| US_RADAR_SPS49 | instrumented_range_km | 463 (463-474) | FAS 250 nm; Wiki 256 nmi A(V)1 | https://man.fas.org/dod-101/sys/ship/weaps/an-sps-49.htm ; https://en.wikipedia.org/wiki/AN/SPS-49 | agree |
| US_RADAR_SPS49 | small fighter range | 417 km | "in excess of 225 nautical miles" | https://man.fas.org/dod-101/sys/ship/weaps/an-sps-49.htm | agree |
| US_RADAR_SPS49 | rotation / peak power / beam / antenna | 6-12 rpm; 360 (280) kW; 3.3 deg; 7.3 x 4.3 m | same | FAS above | agree |
| US_RADAR_SPS49 | Nimitz variant (V)5 | (V)5 | Wikipedia Nimitz infobox "AN/SPS-49(V)5"; FAS lists CV/CVN under (V)1 | https://en.wikipedia.org/wiki/Nimitz-class_aircraft_carrier ; FAS above | partial (finding 5) |
| US_RADAR_SPS67 | band / range / power / rpm / beam | 5.45-5.825 GHz; 104.1 km; 280 kW; 15-30 rpm; 1.5 deg | same (Wiki says "280 kW", not explicitly peak) | https://en.wikipedia.org/wiki/AN/SPS-67 | agree |
| US_RADAR_SPS67 | Burke (V)3 C-band, DRS | as file | "DRS Technologies AN/SPS-67(V)3 C-band (5.4-5.8GHz)" | https://www.naval-technology.com/projects/burke/ | agree |
| US_RADAR_SPG62 | average_power_kw / band | 10 kW; X | "10 kW (average)"; 8-12 GHz | https://en.wikipedia.org/wiki/AN/SPG-62 | agree |
| US_RADAR_SPG62 | per_ship CG / DDG | 4 / 3 | 4 / 3 | https://en.wikipedia.org/wiki/AN/SPG-62 ; navaltech pages | agree |
| US_RADAR_TRS4D | instrumented range / min range / tracks / elevation | 250 km; <200 m; >1,000; -2 to +70 (track +90) | same | https://en.wikipedia.org/wiki/TRS-4D | agree |
| US_RADAR_TRS4D | 8 US sets, first installed 2019 | as file | "8 rotating TRS-4D (AN/SPS-80) ordered for the Freedom-class LCS" | https://en.wikipedia.org/wiki/TRS-4D | agree |
| US_RADAR_TRS4D | alt_system range / altitude / revisit / band | 180 km; 20,000 m; 1 s; C | 180 km; 20,000 m (Wiki); "1-second target revisit time", C-band (Saab) | https://en.wikipedia.org/wiki/Giraffe_radar ; https://www.saab.com/products/sea-giraffe-amb | agree |
| US_RADAR_TRS4D | SPS-77 (V)1 LCS 2/4, (V)2 LCS 6-22, (V)4 LCS 24+ | as file | as file | https://en.wikipedia.org/wiki/Giraffe_radar | agree |
| US_RADAR_TRS4D | units_in_service | 25 (8 + 17) | 10 Freedom active (TRS-4D from LCS-17 = 8); 17 Independence active (LCS-6 to 38) | https://en.wikipedia.org/wiki/Freedom-class_littoral_combat_ship ; https://en.wikipedia.org/wiki/Independence-class_littoral_combat_ship | agree |
| US_SONAR_SQS53 | operating_frequency_khz | 3 (3-4) | SQS-53 3 kHz; SQS-26 active 3-4 kHz | https://en.wikipedia.org/wiki/AN/SQS-53 | agree |
| US_SONAR_SQS53 | array diameter / height | 4.8 / 1.6 m | 4.8 / 1.6 m | https://en.wikipedia.org/wiki/AN/SQS-53 | agree |
| US_SONAR_SQS53 | predecessor range | 18-64 km (SQS-26) | 18 to 64 km for SQS-26 only | https://en.wikipedia.org/wiki/AN/SQS-53 | agree |
| US_SONAR_SQS53 | modes / SQS-53D / radar comparison | as file | "Surface duct, Bottom bounce and Convergence zone"; 53D COTS conversion; surface ships at greater range than most radars | https://man.fas.org/dod-101/sys/ship/weaps/an-sqs-53.htm | agree |

Total figures checked: 52. Confirmed: 48. Partial / calibration issues: 4 (SPS-48 range confidence, SPQ-9B range, SPS-49(V)5 attribution, SPY-6(V)1 min).

## Citation audit

| # | Datum | Cited source | Page says it? |
|---|---|---|---|
| 1 | SPY-1D range_vs_targets 370 km | csis-mt-an-spy-1 | Yes: "track quality data to a range of around 370 km". |
| 2 | SPY-1D/B faces = 4 | csis-mt-an-spy-1, fas-an-spy-1 | Yes. |
| 3 | SPY-1D peak 6 MW / avg 58 kW ("Wikipedia infobox") | wiki-an-spy-1 | Partly: 6 MW in infobox and spec; 58 kW only in spec section, not infobox. |
| 4 | SPY-6 37/24/9 RMAs, 2 ft cube | rtx-spy6-radars | Yes. |
| 5 | SPY-6(V)1 units 2 | wiki-list-arleigh-burke, csis-mt-aegis | Yes (list shows DDG-125 + DDG-128 active; CSIS still "only one", page updated 17 Sep 2026). |
| 6 | SPY-1D units 74 ("CSIS 76 destroyers and 7 cruisers") | csis-mt-aegis | Yes, CSIS: "7 Ticonderoga ... and 76 Arleigh Burke". |
| 7 | SPY-3 range 320 km | wiki-an-spy-3 | Yes, infobox "200 mi (320 km)". |
| 8 | SPY-3 units 4 | rtx-zumwalt | Weak: RTX page only says "a class of three"; supports the Zumwalt part only. Other two sources cover the rest. |
| 9 | SPY-3 "nowhere near the performance" | twz-zumwalt-radar-2020 | Yes. |
| 10 | SPQ-9B 30 rpm, 1 deg, 20 nmi, 40,000 yd | fas-an-spq-9 | Yes. |
| 11 | SPS-49 250 nm, 225 nm fighter, 6/12 rpm, 360/280 kW, 7.3 x 4.3 m | fas-an-sps-49 | Yes. |
| 12 | SPS-48 460 km, 7.5/15 rpm, 35 kW | wiki-an-sps-48 | Yes. |
| 13 | SPS-67 104.1 km, 280 kW, 15/30 rpm | wiki-an-sps-67 | Yes (Wiki does not say "peak"). |
| 14 | SPG-62 per-ship 3 / 4 | wiki-an-spg-62, navaltech-burke, navaltech-ticonderoga | Yes. |
| 15 | Sea Giraffe 1 s revisit | saab-sea-giraffe-amb | Yes. |
| 16 | TRS-4D >1,000 targets, 250 km | wiki-trs-4d | Yes. |
| 17 | SQS-53 3 kHz, 4.8 m x 1.6 m, MTBF 2,000 h | wiki-an-sqs-53 | Yes. |
| 18 | SPY-1B units 5 | wiki-ticonderoga-class | Yes ("As of September 2026, five ships remain active"). |

18 citations audited; 0 outright failures; 2 partial (items 3 and 8).

## Findings

1. **minor - US_RADAR_SPS48.instrumented_range_km**: confidence "medium" rests on a single Wikipedia (C) source; the FAS page cited alongside it gives no range figure. Under SCHEMA a datum resting only on C sources is at most "low". Correction: set confidence "low" (value 460 km itself matches https://en.wikipedia.org/wiki/AN/SPS-48).
2. **minor - US_RADAR_SPQ9B.instrumented_range_km**: FAS gives 20 nmi (37 km) for the ASMD sector, while Wikipedia says the 9B has "twice the range" of the 9A (20 nm), implying ~74 km. The note mentions this but no min/max is recorded, contrary to SCHEMA ("present whenever credible sources disagree"). Correction: keep value 37 km, add min 37 / max 74 with the note. Sources: https://man.fas.org/dod-101/sys/ship/weaps/an-spq-9.htm ; https://en.wikipedia.org/wiki/AN/SPQ-9
3. **minor - US_RADAR_SPY6V1.units_in_service**: min 1 is stale. USS Ted Stevens (DDG-128) "was commissioned on 3 October 2026" and is in active service, so the count is 2 without dispute; CSIS's "only one" is an older snapshot. Correction: value 2, drop min/max, keep the CSIS remark in the note. https://en.wikipedia.org/wiki/USS_Ted_Stevens
4. **minor - US_SONAR_SQS53.detection_range_km**: a datum with value null but min 18 / max 64 and an empty sources array, duplicating predecessor_range_km. Bounds carried without a source break the spirit of SCHEMA (sources required for any figure) and a consumer may read the min/max as SQS-53C performance. Correction: drop min/max from detection_range_km (leave it null) and rely on predecessor_range_km, which is properly sourced to https://en.wikipedia.org/wiki/AN/SQS-53 (the SQS-26 range lives on that page).
5. **minor - US_RADAR_SPS49.variants_note**: the sentence "Nimitz-class carry (V)5" sits inside a passage introduced as "FAS lists nine configurations", but FAS lists CV/CVN (and LSD-41) under (V)1 and describes (V)5 only as the NTU automatic-detection version. The (V)5-on-Nimitz claim comes from the Wikipedia Nimitz infobox. Correction: attribute (V)5 on Nimitz to https://en.wikipedia.org/wiki/Nimitz-class_aircraft_carrier and note FAS's (V)1 listing (https://man.fas.org/dod-101/sys/ship/weaps/an-sps-49.htm).
6. **minor - US_RADAR_SPY1D.antenna.peak_power_kw / average_power_kw**: notes say "Wikipedia infobox: 6 MW peak, 58 kW average"; the 58 kW figure appears only in the specification section, not the infobox. Figures correct; wording wrong. https://en.wikipedia.org/wiki/AN/SPY-1
7. **minor - US_RADAR_SPY1D / SPY1B.instrumented_range_km**: the best value (324 km) is taken from the Wikipedia specification section, while the only A-rated source (CSIS) gives ~370 km, which also matches the Wikipedia infobox. Defensible as a conservative choice, but the note should state why the C-source figure was preferred over the A-source one; alternatively use 370 as value with min 324. https://missilethreat.csis.org/defsys/an-spy-1-radar/
8. **minor - US_RADAR_SPY3.units_in_service sources**: rtx-zumwalt only says the class numbers three ships and does not mention SPY-3; it supports the hull count, not the radar fit. Acceptable because wiki-an-spy-3 and twz cover the radar, but the RTX source should not be read as manufacturer confirmation of the radar count. https://www.rtx.com/raytheon/what-we-do/sea/zumwalt-class-destroyer
9. **minor - US_RADAR_SPY3 / SPY6V2 (CVN-79 fit)**: the file states CVN-79 uses SPY-6(V)3 plus SPQ-9B instead of DBR, which matches the Ford-class page, but the USS John F. Kennedy (CVN-79) Wikipedia infobox also lists an AN/SPY-3. Sources conflict; worth a one-line note that CVN-79's X-band fit is reported inconsistently. https://en.wikipedia.org/wiki/USS_John_F._Kennedy_(CVN-79) ; https://en.wikipedia.org/wiki/Gerald_R._Ford-class_aircraft_carrier
10. **minor - US_RADAR_SPS67.peak_power_kw**: Wikipedia gives "280 kW" without saying peak; the label "peak" is an inference (reasonable for a magnetron set). Add "(peak assumed)" to the note. https://en.wikipedia.org/wiki/AN/SPS-67

Not findings (checked and confirmed): SPG-62 counts (3 per DDG including Flight III, 4 per CG); SPY-6 family RMA/face counts; SPY-1B five-ship count; LCS radar hull split (TRS-4D LCS-17 to 31 = 8 ships; Sea Giraffe (V)2/(V)4 on 17 active Independence hulls); SPS-49 and SPS-48 core performance; SQS-53 frequency and array; Stennis RCOH not confirmed complete (Wikipedia still "expected to be completed by October 2026").

## Resolution

Fix pass 2026-12-08. No earlier partial fix was found in the file; all ten findings were open. Web check made with WebFetch on the judge's evidence pages. Validator after fixes: 0 errors, 0 warnings.

1. **SPS48.instrumented_range_km** - accepted. Wikipedia re-read: "range exceeding 250 nautical miles (290 mi; 460 km)"; FAS gives no range. Value 460 kept; confidence lowered medium -> low (single C source); note quotes the page.
2. **SPQ9B.instrumented_range_km** - recorded as range. Wikipedia confirmed: 9A range "20 nm (37 km)" and 9B "provides twice the range compared to the SPQ-9A". Value 37 km (FAS) kept; min 37 / max 74 added; note explains the disagreement. Confidence stays medium (FAS B source states the 37 km figure directly).
3. **SPY6V1.units_in_service** - accepted. USS Ted Stevens page: "commissioned on 3 October 2026", status "In active service". min/max dropped, value 2; new source wiki-uss-ted-stevens added; CSIS "only one" kept in the note as a pre-commissioning snapshot.
4. **SQS53.detection_range_km** - accepted. Unsourced min 18 / max 64 removed; datum is now a plain null with a note pointing to the sourced predecessor_range_km (AN/SQS-26).
5. **SPS49.variants_note** - accepted. Nimitz infobox confirmed "AN/SPS-49(V)5 2-D air search radar"; note now attributes (V)5-on-Nimitz to the Wikipedia Nimitz infobox and states that FAS lists CV/CVN under (V)1.
6. **SPY1D peak/average power notes** - accepted. Wikipedia re-read: infobox gives only "6 MW"; "Average Power: 58 kW" is in the specification section. Notes corrected; figures unchanged.
7. **SPY1D / SPY1B.instrumented_range_km** - note accepted, value change rejected. CSIS's "around 370 km" is footnoted to a Lewis and Postol blog estimate of Aegis range against a ballistic-missile warhead target, i.e. a target-specific analyst estimate rather than an instrumented-range figure, so the 324 km specification figure stays as best value with 370 as max (already present). Notes now state this reasoning.
8. **SPY3.units_in_service sources** - accepted (note only). Note now says the RTX page supports the three-ship class count only and the radar fit rests on Wikipedia and The War Zone.
9. **CVN-79 X-band fit** - accepted. Ford-class page: "DBR is replaced with AN/SPY-6(V)3 S band multifunction radar and an AN/SPQ-9B X band surface search radar"; CVN-79 article infobox also lists "AN/SPY-3 X Band Air Search Radar". One-line inconsistency note added to SPY3 and SPY6V2 variants_note; new source wiki-uss-jfk-cvn79 added. CVN-79 not counted as a SPY-3 ship (units stays 4).
10. **SPS67.peak_power_kw** - accepted. Wikipedia gives "280 kW" with no peak/average label; note now says "peak assumed".
