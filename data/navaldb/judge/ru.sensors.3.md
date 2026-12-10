# Judge report: ru/sensors.3.json

Auditor: independent judge (second pass). Date: 2026-12-08.
Validator: `node scripts/navaldb-validate.mjs data/navaldb/ru/sensors.3.json` -> 1 file, 12 entries, 72 datums (high 1 / medium 18 / low 53; 34 estimates; 10 null), **0 errors, 0 warnings**.

Web access: yes (WebFetch throughout; WebSearch budget for this run was exhausted on the first query, so all checks below were made by opening pages directly, mostly the file's own cited pages plus a few others such as the MiG-29K and Lada Wikipedia articles and RussianShips.info pages).

## Verdict

This is a careful, conservative file. Nearly every number I could re-open checks out against its cited page: the VGS-3 trial figures (8 km passive, 7 km active against a Project 613 boat, 150 m lowering depth, 30 s / 7.5-30 s / 45-110 s scan times, 10-12 min dip cycle) match airwar.ru word for word. The Irbis-E, Bars, N001, Zhuk-ME and Zaslon figures match Wikipedia, Air Power Australia and Airforce Technology. The TK-25 brochure figures (256 targets, 1,000-emitter library, 4 jammed radars, 64-2000 MHz) match Russian Wikipedia. Where no public figure exists (Irtysh-Amfora, Lira, submarine ESM, MTK-201 ranges), the file correctly leaves a null instead of inventing one. The problems are in how a few values are placed and labelled, not invented data: (1) the Rubikon `simultaneous_tracks = 5` is a combat-system limit put in a sonar field at medium confidence; (2) the Rubikon `active_sector_deg = 30` is a half-angle (the source says +/-30 deg), so an engine that reads it as a total width will halve the sector; (3) one Irbis citation points to the Bars article, which does not hold the figure; (4) the Zaslon-AM engagement count uses the high end (8) when the sources mostly say 6. No critical errors. Score: 8.5 / 10.

## Figures independently checked

| Entry | Field | File value | My value | Source URL | Result |
|---|---|---|---|---|---|
| RU_SONAR_RUBIKON | rvt submarine 0.05 Pa/Hz | 16 km | 16 km (MGK-400E) | https://en.wikipedia.org/wiki/Kilo-class_submarine | agree (export variant, correctly low) |
| RU_SONAR_RUBIKON | rvt surface ship 10 Pa/Hz | 100 km | 100 km | https://en.wikipedia.org/wiki/Kilo-class_submarine | agree |
| RU_SONAR_RUBIKON | active_sector_deg | 30 | +/-30 deg, i.e. a 60 deg total sector | https://www.naval-technology.com/projects/kilo/ | disagree on how the value is stored (half-angle vs total width) |
| RU_SONAR_RUBIKON | simultaneous_tracks | 5 (medium) | 5 is the combat information system's limit (2 automatic + 3 manual); nothing is published for the sonar | https://www.naval-technology.com/projects/kilo877/ | disagree (wrong field) |
| RU_SONAR_RUBIKON | designations MGK-400 / 400E / 400V1 / 400EM, MG-519 Arfa | as file | same | http://russianships.info/eng/submarines/project_877.htm | agree |
| RU_SONAR_IRTYSH | MGK-600 spherical bow + flank + towed | as file | same | https://en.wikipedia.org/wiki/Yasen-class_submarine | agree |
| RU_SONAR_IRTYSH | Borei variant MGK-600B | as file | "MGK-600B Irtysh-Amfora-B-055" | http://russianships.info/eng/submarines/project_955.htm | agree |
| RU_SONAR_IRTYSH | Naval Technology list re-uses MGK-500 Shark Gill / Mouse Roar / Skat 3 | as file | same | https://www.naval-technology.com/projects/yasengraneysubmarine/ | agree (file rightly treats it with caution) |
| RU_SONAR_IRTYSH | detection range | null | no public figure found | (none) | agree |
| RU_SONAR_LIRA | detection range | null | none published | https://en.wikipedia.org/wiki/Lada-class_submarine | agree |
| RU_SONAR_LIRA | status: B-585 decommissioned 5 Feb 2024; Kronshtadt 31 Jan 2024; Velikiye Luki 16 Dec 2025 | as file | same | https://en.wikipedia.org/wiki/Lada-class_submarine | agree |
| RU_SONAR_VGS3 | rvt passive (ShP) | 8 km | 8 km (1977 Black Sea trials, Pr.613, 6-8 kn, 100 m, sea state 2) | http://www.airwar.ru/enc/sh/ka27.html | agree |
| RU_SONAR_VGS3 | rvt active (EP) | 7 km | 7 km | http://www.airwar.ru/enc/sh/ka27.html | agree |
| RU_SONAR_VGS3 | max_depth_m | 150 | 150 m | http://www.airwar.ru/enc/sh/ka27.html | agree |
| RU_SONAR_VGS3 | scan_time_s | 30 (7.5-110) | passive <=30 s; active 7.5-30 s all-round, 45-110 s sector | http://www.airwar.ru/enc/sh/ka27.html | agree |
| RU_SONAR_VGS3 | dip_cycle_min | 11 (10-12) | 10-12 min; search speed 50-60 km/h | http://www.airwar.ru/enc/sh/ka27.html | agree |
| RU_SONAR_VGS3 | modes, five frequency standards | 6 modes; 5 standards | same | http://www.airwar.ru/enc/sh/ka27.html | agree |
| RU_ESM_SUB | Akula MRP-21A (MRP-23 on some) | as file | same | http://russianships.info/eng/submarines/project_971.htm | agree |
| RU_ESM_SUB | Akula Bukhta ESM/ECM | as file | same | https://en.wikipedia.org/wiki/Akula-class_submarine | agree |
| RU_ESM_SUB | Oscar II Rim Hat | as file | "Rim Hat intercept array" | https://nuke.fas.org/guide/russia/theater/949.htm | agree |
| RU_ESM_SUB | Yasen Rim Hat | as file | same | https://www.naval-technology.com/projects/yasengraneysubmarine/ | agree |
| RU_ESM_SUB | Kilo MRP-25 | as file | same | http://russianships.info/eng/submarines/project_877.htm | agree |
| RU_ESM_TK25 | simultaneous_tracks | 256 | "detection of up to 256 targets" | https://ru.wikipedia.org/wiki/%D0%9A%D0%BE%D1%80%D0%B2%D0%B5%D1%82%D1%8B_%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82%D0%B0_20380 | agree (the ref there is KRET's TK-25E export page) |
| RU_ESM_TK25 | emitter_library | 1000 | 1000 | same | agree |
| RU_ESM_TK25 | simultaneous_engagements | 4 | "jamming of up to 4 radars at once" | same | agree |
| RU_ESM_TK25 | fit: TK-25-2 on 20380 | as file | "TK-25-2 ESM radar system" | http://russianships.info/eng/warships/project_20380.htm | agree |
| RU_ESM_TK25 | fit: 1155 2xMP-401S + 2xMP-407 (Panteleyev 4xMP-401S); 1155M TK-25-2 | as file | same | http://russianships.info/eng/warships/project_1155.htm | agree |
| RU_ESM_TK25 | 22350 uses "5P-28 / TK-28" + Prosvet-M | as file | RussianShips: "TK-28 ESM", Prosvet-M decoy system, 5P42 Filin; no "5P-28" | http://russianships.info/eng/warships/project_22350.htm | partly agree ("5P-28" unsourced) |
| RU_EO_SANDAL | 20380: MTK-201M, 2x Sandal-V, MR-123-02 Sfera | as file | same | http://russianships.info/eng/warships/project_20380.htm | agree |
| RU_EO_SANDAL | 22350: 2x MTK-201M + 2x 5P-520 | as file | same | https://en.wikipedia.org/wiki/Admiral_Gorshkov-class_frigate | agree |
| RU_EO_SANDAL | Bagira on Udaloy | 1155M Shaposhnikov (replaced MR-145) | RussianShips also lists Bagira on Vinogradov, Severomorsk (2013) and Tributs (2008-09), replacing MR-123 Vympel | http://russianships.info/eng/warships/project_1155.htm | partly agree (incomplete) |
| RU_RADAR_N011M | antenna_diameter_m | 0.96 (0.9-0.96) | 960 mm (Wiki); 0.9 m (APA) | https://en.wikipedia.org/wiki/Bars_radar | agree |
| RU_RADAR_N011M | peak_power_kw | 4.8 (4-7) | 4-5 kW (Wiki); 4-7 kW, 4.8 / 6.5 tabulated (APA) | https://www.ausairpower.net/APA-Flanker-Radars.html | agree |
| RU_RADAR_N011M | average_power_kw | 1.2 (1.2-1.6) | 1.2 / 1.6 kW | https://www.ausairpower.net/APA-Flanker-Radars.html | agree |
| RU_RADAR_N011M | rvt fighter head-on / tail-on | 140 / 60 (60-93) | 140 / 60 km (Wiki); 76 / 50 nmi (APA) | https://en.wikipedia.org/wiki/Bars_radar | agree |
| RU_RADAR_N011M | destroyer 80-120 km | 100 (80-120), estimate | figure is for the original N011, not N011M | https://en.wikipedia.org/wiki/Bars_radar | agree (note already says "N011 family") |
| RU_RADAR_N011M | tracks / engagements | 15 / 4 | 15 / 4 | https://en.wikipedia.org/wiki/Bars_radar | agree |
| RU_RADAR_N011M | instrumented_range_km | 400 (200-400) | Wiki: 400 km search, 200 km track | https://en.wikipedia.org/wiki/Bars_radar | agree (low/estimate is right) |
| RU_RADAR_IRBIS | antenna 0.9 m, 1,772 elements | as file | same | https://en.wikipedia.org/wiki/Irbis-E | agree |
| RU_RADAR_IRBIS | peak / average power | 20 (18.6-20) / 5 | 20 kW (2x10 kW Chelnok), table 18.6; 5 kW average | https://www.ausairpower.net/APA-Flanker-Radars.html | agree |
| RU_RADAR_IRBIS | rvt 3 m2 narrow sector / normal | 400 (350-400) / 200 | 350-400 km; 400 narrow, 200 otherwise | https://en.wikipedia.org/wiki/Irbis-E | agree |
| RU_RADAR_IRBIS | rvt 0.01 m2 | 90 | 90 km | https://www.airforce-technology.com/projects/su-35/ | agree (but one of its cited sources is wrong; see C-1) |
| RU_RADAR_IRBIS | rvt 1 m2 | 283 | ~153 nmi (table) | https://www.ausairpower.net/APA-Flanker-Radars.html | agree |
| RU_RADAR_IRBIS | tracks / engagements | 30 / 8 (2-8) | 30; 8 active-radar / 2 semi-active | https://www.ausairpower.net/APA-Flanker-Radars.html | agree |
| RU_RADAR_N001 | antenna_diameter_m | 1.075 (1.075-1.1) | 1.075 m (Wiki); 1.1 m (APA) | https://en.wikipedia.org/wiki/N001_Myech | agree |
| RU_RADAR_N001 | peak / average power | 4 / 1 | 4.0 / 1.0 kW (APA table); Wiki gives average 1 kW only | https://www.ausairpower.net/APA-Flanker-Radars.html | agree |
| RU_RADAR_N001 | rvt head-on / pursuit / track / bomber | 90 (80-100) / 40 / 65 / 140 | 80-100 / 40 / 65 / 140 km | https://en.wikipedia.org/wiki/N001_Myech | agree |
| RU_RADAR_N001 | tracks / engagements / MTBF | 10 / 1 / 100 (5-200) | 10 / 1 / 5 -> 100 -> 200 h | https://en.wikipedia.org/wiki/N001_Myech | agree |
| RU_RADAR_ZHUK | antenna / weight / scan | 0.624 (-0.7) / 220 / +/-85, +56/-40 | 624 mm (Wiki), APA 0.7 m for MiG-29 config; 220 kg; same scan | https://en.wikipedia.org/wiki/Zhuk_(radar) | agree |
| RU_RADAR_ZHUK | rvt 5 m2 / destroyer / bridge / tank | 120 / 300 / 120 / 25 | 120 / 300 / 120 / 25 km | https://en.wikipedia.org/wiki/Mikoyan_MiG-29K | agree |
| RU_RADAR_ZHUK | tracks / engagements | 10 / 4 | 10 / 4 (air); 2 surface tracks | https://en.wikipedia.org/wiki/Zhuk_(radar) | agree |
| RU_RADAR_ZASLON_M | antenna 1.1 (1.1-1.4) | as file | 1.1 m base (infobox 1.4); 1.4 m Zaslon-M | https://en.wikipedia.org/wiki/Zaslon | agree |
| RU_RADAR_ZASLON_M | rvt 320 / 400 / 282 / 200 | as file | 320 km (BM); 400 vs 19-20 m2 and 282 vs 5 m2 (Zaslon-M); 200 vs 16-19 m2 (base); 35 km rear vs 3 m2 | https://en.wikipedia.org/wiki/Mikoyan_MiG-31 | agree |
| RU_RADAR_ZASLON_M | simultaneous_tracks | 24 (10-24) | 24 (BM / A / M); 10 base | https://en.wikipedia.org/wiki/Zaslon | agree |
| RU_RADAR_ZASLON_M | simultaneous_engagements | 8 (4-8) | 6 for Zaslon-A / M and in the MiG-31 radar section; "up to eight" only in the BM variant section; 4 base | https://en.wikipedia.org/wiki/Zaslon | partly disagree (value should be 6) |
| RU_RADAR_ZASLON_M | aft-mig31 200 km scan, 10 / 4 | as file | "scan 200km distance", 10 tracked / 4 engaged | https://www.airforce-technology.com/projects/mig-31/ | agree |

## Citation audit

Pages opened and checked against the datum they are cited for:

1. wiki-kilo-class -> Rubikon 16 km / 100 km: **supported** (MGK-400E). It also gives the NATO name Shark Gill (see F-6).
2. navaltech-kilo636 -> active_sector 30: **supported as +/-30 deg** (see F-2).
3. navaltech-kilo877 -> simultaneous_tracks 5: the page states it, but for the combat information system, not the sonar (see F-1).
4. airwar-ka27 -> VGS-3 detection 8/7 km, depth 150 m, scan times, dip cycle, modes: **all supported** (page is cp1251; I decoded it).
5. ruwiki-pr20380 -> TK-25 256 / 1000 / 4: **supported** (the footnote is KRET's TK-25E page).
6. wiki-irbis-e -> 0.9 m, 1,772 elements, 20 kW, 5 kW, 400/200 km, 30 tracks, 8 engagements: **supported**.
7. apa-flanker-radars -> Irbis 350-400 km, 90 km vs 0.01 m2, 153 nmi; Bars 76/50 nmi, 4-7 kW, 1.2/1.6 kW; N001 4.0/1.0 kW, 43-53 nmi: **supported**.
8. aft-su35 -> Irbis 0.9 m, 90 km vs 0.01 m2, 30 tracks, 400 km: **supported**.
9. wiki-bars-radar -> cited for the Irbis 0.01 m2 / 90 km rvt: **not supported** (the Bars article has no Irbis-E 0.01 m2 figure). See C-1.
10. wiki-bars-radar -> Bars 0.96 m, 1.2 kW, 140/60 km, 15/4, 400 km: **supported**.
11. wiki-n001-myech -> all N001 range, track and MTBF figures: **supported**.
12. wiki-zhuk-radar / wiki-mig29k -> all Zhuk-ME figures: **supported**.
13. wiki-zaslon / wiki-mig31 -> 320, 400, 282, 200, 24: **supported**. The engagement value 8 is supported only by the BM variant section; the radar section and the Zaslon article say 6.
14. aft-mig31 -> 200 km, 10/4: **supported**.
15. wiki-lada-class -> listed as a source for RU_SONAR_LIRA: the article says **nothing** about Lira or the sonar, only the Litiy CICS. A weak citation (C-2).
16. russianships pr877, pr971, pr955, pr20380, pr1155, pr22350 -> equipment designations: **supported** ("5P-28" is not on the 22350 page, which says TK-28).
17. fas-pr949, wiki-akula-class, navaltech-yasen-graney, wiki-gorshkov-class -> ESM and EO designations: **supported**.

Citations audited: 17 source/datum groups. Failures: 2 (wiki-bars-radar for the Irbis 0.01 m2 figure; wiki-lada-class for the Lira sonar). Also partly failing: navaltech-kilo877, which is used for a figure the page attributes to a different system.

## Findings

**F-1 (major) RU_SONAR_RUBIKON.simultaneous_tracks = 5, medium.** Naval Technology says the five tracks (two automatic, three manual) belong to the 877EKM combat information system, not the MGK-400 sonar. The file's note admits this, but the value still sits in a sonar track-capacity field at medium confidence, where an engine will read it as a sonar limit. Correction: set value null (low, estimate) with the CIS figure moved to the note, or move it to a platform field. https://www.naval-technology.com/projects/kilo877/

**F-2 (major) RU_SONAR_RUBIKON.active_sector_deg = 30.** The source says echo-ranging works in a "+/-30 deg sector" about the target bearing, so the total sector width is 60 deg. The value 30 is a half-angle, and only the note says so; SCHEMA.md does not define the field as a half-angle. An engine that reads it as a total width gets half the real coverage. Correction: store 60 (total width) with a note saying +/-30 deg, or rename the field to make the half-angle explicit. https://www.naval-technology.com/projects/kilo/

**F-3 (minor) RU_RADAR_ZASLON_M.simultaneous_engagements = 8 (4-8).** The Zaslon article gives 6 for Zaslon-A and Zaslon-M, and the MiG-31 article's radar section gives 6. Only the MiG-31BM variant section says "up to eight", and Airforce Technology gives 4 for the base set. Correction: value 6, min 4, max 8. https://en.wikipedia.org/wiki/Zaslon ; https://en.wikipedia.org/wiki/Mikoyan_MiG-31

**C-1 (minor, citation) RU_RADAR_IRBIS rvt "0.01 m2, 90 km" cites wiki-bars-radar.** That page does not state the figure. The figure itself is right (Airforce Technology and APA both give 90 km). Correction: drop wiki-bars-radar from this datum's sources. https://www.airforce-technology.com/projects/su-35/

**C-2 (minor, citation) RU_SONAR_LIRA lists wiki-lada-class.** That article has no sonar content (it mentions only the Litiy CICS). It supports the status dates in the notes, which do check out (decommissioned 5 Feb 2024; 31 Jan 2024; 16 Dec 2025), but not the sonar claims. https://en.wikipedia.org/wiki/Lada-class_submarine

**F-4 (minor) RU_ESM_TK25: export-variant figures applied to the domestic TK-25-2.** The 256 / 1000 / 4 figures in Russian Wikipedia are footnoted to KRET's "TK-25E" export product page, while the ships listed carry TK-25 or TK-25-2. The low confidence is right; the note should name TK-25E as the variant. https://ru.wikipedia.org/wiki/%D0%9A%D0%BE%D1%80%D0%B2%D0%B5%D1%82%D1%8B_%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82%D0%B0_20380

**F-5 (minor) RU_ESM_TK25 fitted_to_note: "5P-28 / TK-28" for Project 22350.** RussianShips.info lists "TK-28 ESM radar system", the Prosvet-M decoy system (KT-308 / KT-216) and the 5P42 Filin. "5P-28" appears in none of the cited pages; drop it or source it. http://russianships.info/eng/warships/project_22350.htm

**F-6 (minor) RU_SONAR_RUBIKON nato_name "Shark Gill".** Only Wikipedia gives this name for MGK-400, and the Akula article gives the same name to MGK-540 Skat-3. The file already marks it as uncited there. I could not reach a better source (FAS and GlobalSecurity Kilo pages returned 404/403), so the label should stay explicitly unverified. https://en.wikipedia.org/wiki/Akula-class_submarine

**F-7 (minor) RU_EO_SANDAL fit is incomplete for Udaloy.** RussianShips.info records MR-123-02/3 Bagira fitted to Admiral Vinogradov and Severomorsk (2013) and Admiral Tributs (2008-09), replacing MR-123 Vympel, not only to Marshal Shaposhnikov. If Bagira's optical channel is the reason for the RU_DDG_UDALOY_MOD fit, the note should name those ships too. http://russianships.info/eng/warships/project_1155.htm

**F-8 (minor, completeness) RU_ESM_SUB.fitted_to** omits Borei, Yasen-M, Lada and Belgorod. The note openly flags this ("certainly carry an equivalent mast"). It is acceptable as documented, but the simulation will give those boats no ESM unless the platform files cover it.

## Things that check out and should be kept

- All VGS-3 figures (airwar.ru, exact).
- All Irbis-E, Bars, N001 and Zhuk-ME numeric figures, including variant caveats (Bars destroyer range is N011-family; Zhuk figures are export).
- The Zaslon-M vs Zaslon-AM distinction: correctly explained, and the Zaslon-M ranges are correctly marked as possibly not applying to the fielded radar.
- Nulls for Irtysh-Amfora, Lira, submarine ESM and EO ranges. No public figures exist and none were invented.
- Lada fleet status and Su-30SM naval numbers (about 17 SM + 8+ SM2 in 2024, 21 SM2 contracted 2020).

## Resolution

Fix pass 2026-12-08. The file was in its original state for every finding, so no earlier partial fix had been applied. Web access: WebFetch only, used to re-open the judge's evidence pages. The web.archive.org copy of the KRET TK-25E page could not be fetched. Validator after the fixes: 12 entries, 72 datums, **0 errors, 0 warnings**.

- **F-1 (accepted).** I re-opened Naval Technology kilo877. It gives "five targets to be tracked simultaneously, two automatically and three manually" for the MVU-110EM combat information system, not for the MGK-400 sonar. `RU_SONAR_RUBIKON.simultaneous_tracks` is now null (low confidence, estimate). The combat-system figure is kept in the note as context.
- **F-2 (accepted).** Naval Technology kilo says "echo-ranging in a ±30° sector of the target relative bearing". `active_sector_deg` now stores the total width, 60, and the note says +/-30 deg.
- **F-3 (accepted).** The Zaslon article gives 6 for Zaslon-A and Zaslon-M. The MiG-31 article gives 6 in its radar and variant-differences sections and "up to eight" only in the BM variants paragraph. The value is now 6 with min 4 and max 8. Confidence stays low. aft-mig31 is added as the source for 4, and the note explains the disagreement.
- **C-1 (accepted).** I dropped wiki-bars-radar from the Irbis 0.01 m2 / 90 km datum. aft-su35 and apa-flanker-radars remain as its sources.
- **C-2 (accepted, citation kept and narrowed).** The Lada article was re-opened. It has no sonar content, but it does support the status dates (5 Feb 2024, 31 Jan 2024, 16 Dec 2025). wiki-lada-class stays an entry-level source because it backs those statements in the notes. The notes now say it supports only the status dates, and the dates are now exact.
- **F-4 (accepted).** Russian Wikipedia's footnote [38] on the Project 20380 article is titled "КРЭТ :: Продукты :: Корабельный комплекс радиоэлектронного подавления ТК-25Э". I added a TK-25E export-variant caveat to the notes on simultaneous_tracks, simultaneous_engagements and emitter_library. The entry notes now say that TK-25E is confirmed as the source of these figures. Confidence stays low.
- **F-5 (accepted).** RussianShips.info 22350 lists "TK-28 ESM radar system", the Prosvet-M decoy system (4 KT-308, 8 KT-216) and the 5P42 Filin. The unsourced "5P-28" is removed from fitted_to_note.
- **F-6 (no change to the value; label clarified).** I found no better source for "Shark Gill" for MGK-400. nato_name now marks it as UNVERIFIED and notes that the same name is used for MGK-540 Skat-3.
- **F-7 (accepted).** The RU_EO_SANDAL fitted_to_note now lists Bagira on Admiral Tributs (2008-09) and on Admiral Vinogradov and Severomorsk (2013), where it replaced an MR-123 Vympel-A, as well as on Marshal Shaposhnikov (1155M), where it replaced the MR-145 Lev-218-100. Source: RussianShips.info pr1155.
- **F-8 (rejected / no change).** The judge rated this acceptable as documented. No source opened names the ESM mast on Borei, Yasen-M, Lada or Belgorod, so adding fitted_to links would be unsourced. The existing note already flags the gap. Platform files should cover ESM for those boats.
