# Judge report: ru/platforms.submarines.1.json

Audited 2026-12-08 by an independent judge. Validator: `node scripts/navaldb-validate.mjs` reports 1 file, 6 entries, 166 datums, **0 errors, 0 warnings**.

**Web access note:** WebSearch was unavailable for this whole run: the shared per-turn search budget was already used up when the first query was made. All checks below were done with WebFetch on pages I chose myself: the ONI 2015 PDF (text extracted locally), RUSI, Covert Shores, RussianShips.info, Wikipedia, Naval Technology, FAS, the NTI/CNS datasheet PDF, Army Recognition, TWZ, Baird Maritime, Barents Observer and United24.

## Verdict

This is a careful, well-sourced file. Most dimensional and performance figures for all six classes match the pages they cite. Hull status for late 2026 is current: Perm was commissioned on 27 Nov 2026 as the fifth 885M (Baird Maritime), Obninsk was decommissioned in June 2026 and the RussianShips list is dated 1 Oct 2026. Source disagreements are mostly kept as min/max rather than hidden. The main weakness is the **Yasen-M silo load**:
- The file uses per-silo numbers that the sources give for the first boat, Severodvinsk: 5 Kalibr, 3 Oniks, and TWZ's "up to 40".
- Covert Shores states that later boats carry "four of either". The Kalibr value of 40 for 885M is therefore an overcount of about 25%.
- Tsirkon is recorded as a single 32 with no range.

Other problems:
- Three citations do not say what is claimed:
  - Army Recognition on Tsirkon integration "from 2024-2025"
  - Barents Observer on Pantera being in reserve
  - Covert Shores 2018 on 24 Oniks for 885M
- The Akula in-service count hides a disagreement over Pantera.
- Two ids invented in this file have no entry anywhere else in the database: RU_LACM_3M10 and RU_SONAR_SKATKS.

There are a few smaller calibration slips. No system is misidentified and no weapon class is wrong.

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| YASENM | status.in_service | 5 | Perm is the fifth 885M | https://www.bairdmaritime.com/security/naval/naval-submersibles/russia-commissions-perm-zircon-submarine | agree |
| YASENM | Perm commissioning | 27 Nov 2026, Pacific | 27 Nov 2026, Sevmash, to join the Pacific Fleet | same | agree |
| YASENM | building_or_planned | 6 [4-6] | Ulyanovsk, Voronezh, Vladivostok, Murmansk building, plus 2 announced; Putin: 3 more Yasen-M by 2030 | https://en.wikipedia.org/wiki/Yasen-class_submarine ; Baird | agree |
| YASENM | length_m | 130 | 130.0 m | https://www.armyrecognition.com/military-products/navy/submarines/cruise-missile-submarines/yasen-m-project-885m | agree |
| YASENM | displacement surf/sub | 8600 / 13800 | 8,600 / 13,800 (Army Recognition, Wikipedia); 9,500 / 11,800 (RussianShips) | Army Recognition; http://russianships.info/eng/submarines/project_885.htm | agree (range recorded) |
| YASENM | max_speed_kn | 31 [28-35] | 31 (ONI 2015 for the class); 28 (RussianShips); 30-35 (Wikipedia); 35 or 31 (Army Recognition) | https://www.govinfo.gov/content/pkg/GOVPUB-D201-PURL-gpo64244/pdf/GOVPUB-D201-PURL-gpo64244.pdf | agree |
| YASENM | surfaced_speed_kn | 16 [15-16] | 15 (Wikipedia, 885M); 16 (RussianShips) | Wikipedia; RussianShips | agree |
| YASENM | crew | 64 [64-68] | 64 or 68 | Army Recognition profile | agree |
| YASENM | torpedo_tubes.count | 10 [8-10] | 8 x 533 mm, 24 torpedoes (Wikipedia infobox, 885M); 10 x 533 mm, 30 weapons (Army Recognition 2026) | Wikipedia; https://armyrecognition.com/news/navy-news/2026/russia-to-replace-all-nuclear-attack-submarines-with-new-yasen-and-yasen-m-units-by-2035 | agree (range recorded) |
| YASENM | vls.silos | 8 [8-10] | 8 (RUSI, Covert Shores, Army Recognition); "ten for 885M" (Wikipedia body) | https://hisutton.com/Pr885_Severodvinsk_Class.html ; Wikipedia | agree |
| YASENM | vls.cells | 32 [32-40] | "up to 32 cruise missiles" from eight modules | Army Recognition 2026 | agree |
| YASENM | armament 3M14 rounds | 40 [32-40] | Covert Shores: first boat 5 Kalibr or 3 Oniks per silo, later boats "four of either", so 32 for 885M; RUSI: 5 Kalibr / 4 Oniks per cell; TWZ "up to 40" refers to Severodvinsk | https://www.hisutton.com/Russian_Submarine_Forces_2018.html ; https://rusi.org/explore-our-research/publications/rusi-defence-systems/yasen-m-and-future-russian-submarine-forces ; https://www.twz.com/40503/russia-just-accepted-its-new-super-quiet-cruise-missile-packed-submarine-into-service | **disagree**: value should be 32, max 40 |
| YASENM | armament P-800 rounds | 32 [24-32] | 32 (RUSI; Covert Shores, later boats); 24 (Wikipedia body "32 Kalibr or 24 Oniks") | as above | value agrees; the citation for the minimum is wrong (see citation audit) |
| YASENM | armament 3M22 rounds | 32 (no range) | Wikipedia infobox only; Tsirkon is of Oniks size, and Oniks loads of 24-32 are reported | Wikipedia | **disagree**: should be 32 [24-32] |
| YASEN | length_m | 139.2 [120-139.2] | 139.2 (RussianShips, Wikipedia); 120 (ONI) | RussianShips; ONI | agree |
| YASEN | displacement_full_t | 13800 [11800-13800] | ONI "11,800-13,800 tons" | ONI 2015 | agree |
| YASEN | crew | 85 [80-85] | 85 (RussianShips, Wikipedia); ~80 (ONI) | RussianShips; ONI | agree |
| YASEN | vls.cells / main armament | 32 [32-40] | ONI "32x VLS KALIBR"; RussianShips "8 x 4 SM-346" | ONI; RussianShips | agree |
| YASEN | torpedo tubes / capacity | 10 / 30 | 10 x 533 mm, 30 weapons | RussianShips | agree |
| YASEN | draft / test depth / endurance | 9.4 / 600 [520-600] / 100 | 9.4 m; 520 m operating, 600 m maximum; 100 days | RussianShips | agree |
| YASEN | surfaced_speed_kn | 16 [16-20] | 16 (RussianShips); 20 (Wikipedia) | both | agree |
| YASEN | 3M22 trials | two launches, 4 Oct 2021 | "On October 4, 2021, Severodvinsk performed two test launches" | Wikipedia | agree |
| OSCAR | status.in_service | 4 [3-5] | Wikipedia: Smolensk, Orel, Omsk, Tomsk active, Tver in reserve; Defense Express via United24: Smolensk, Tver, Orel, Omsk active, Tomsk in repair | https://en.wikipedia.org/wiki/Oscar-class_submarine ; https://united24media.com/latest-news/russia-spent-26-years-upgrading-a-submarine-and-ended-with-scrap-metal-14099 | agree |
| OSCAR | hulls on navy list | 7 | RussianShips 1 Oct 2026: Voronezh, Smolensk, Orel, Chelyabinsk, Tver, Omsk, Tomsk | http://russianships.info/eng/today/ | agree |
| OSCAR | length_m | 154.8 | 154.8 (RussianShips); 154.7 (NTI); 154.0 (FAS); 155 (Wikipedia) | RussianShips; https://www.nti.org/media/pdfs/project_949A_antey_oscarII_1.pdf | agree |
| OSCAR | beam / draft | 18.2 / 9.3 | 18-18.2; 9.0-9.5 | FAS; NTI; RussianShips | agree |
| OSCAR | displacement_surfaced_t | 14700 [13400-15100] | 12,500/14,700 (Wikipedia); 13,400-14,700 (FAS); 14,820 (RussianShips); 15,100 (NTI) | Wikipedia; https://nuke.fas.org/guide/russia/theater/949.htm | partial: the minimum leaves out Wikipedia's 12,500 |
| OSCAR | displacement_full_t | 19400 [18300-25650] | 16,400-24,000 (FAS); 16,500/19,400 (Wikipedia); 25,650, with Jane's 18,300 (NTI); 24,000 (Naval Technology) | FAS; NTI; https://www.naval-technology.com/projects/oscar-submarine/ | partial: the minimum leaves out 16,400-16,500 |
| OSCAR | max_speed_kn | 32 [30-33.4] | 32 (FAS, Wikipedia, Army Recognition); 33.4 (RussianShips, NTI); ~30 (Naval Technology) | all | agree |
| OSCAR | test_depth_m | 600 [500-600] | 600 (NTI, Wikipedia, Naval Technology); 420 operating / 500 maximum (RussianShips); 300-600 (FAS) | FAS | partial: FAS low end of 300 not recorded |
| OSCAR | endurance_days | 120 [50-120] | 120 (RussianShips, NTI, Wikipedia); 50 (FAS) | all | agree |
| OSCAR | crew | 107 [94-109] | 107 (NTI: 48 + 59; Naval Technology; Army Recognition); 94 (FAS); 109 (RussianShips) | all | agree |
| OSCAR | torpedo_tubes.count | 6 [6-8] | 4 x 533 + 2 x 650 (RussianShips, NTI, Wikipedia); 4 + 4 (FAS) | all | agree; confidence label too high (see findings) |
| OSCAR | tube weapons | 28 [24-28]; 18 / 10 | 18 x 533 + 10 x 650 (RussianShips); 28 (Wikipedia); ~24 (FAS) | all | agree |
| OSCAR | P-700 rounds | 24 | 24 | FAS; Wikipedia; RussianShips; Covert Shores | agree |
| OSCAR | mines | 32 | "can carry 32 mines" | NTI; Wikipedia | agree |
| AKULA | status.in_service | 3 [3-5] | Barents Observer: only Vepr and Gepard operational in the Northern Fleet, Leopard on trials from 8 June 2026; Wikipedia lists Pantera "Active" and Kuzbass active | https://www.thebarentsobserver.com/security/nuclearpowered-leopard-heads-to-sea-after-15-years-of-modernisation/452411 ; https://en.wikipedia.org/wiki/Akula-class_submarine | **partial**: the Pantera disagreement is hidden |
| AKULA | displacement surf/sub | 8140 / 12770 [10500-13800] | 8,140 / 12,770 (Naval Technology, Wikipedia); 8,167 / 10,500 (RussianShips) | https://www.naval-technology.com/projects/akula/ ; http://russianships.info/eng/submarines/project_971.htm | agree |
| AKULA | length / beam | 110.3 / 13.6 [13.6-15.4] | 110.3 m; beam 13.78 (RussianShips), 15.4 for Akula I and 13.6 for II/III (Wikipedia), 13.6 x 9.68 hull section (Naval Technology) | all | length agrees; beam mixes variants (see findings) |
| AKULA | max speed / surfaced speed | 33 / 10 | 33 / 10 (Naval Technology); 33.3 / 11.2 (RussianShips) | all | agree |
| AKULA | test depth / crew / endurance | 600 [480-600] / 73 / 100 | the same | all | agree |
| AKULA | tubes 4 x 533 + 4 x 650; weapons 28 + 12 = 40 | same | RussianShips; Wikipedia | agree |
| AKULA | 3M10 rounds | 12 | "Up to 12" SS-N-21 | Naval Technology | agree |
| AKULA | Kalibr on modernised boats | Vepr, Leopard | Izvestia via Barents Observer: Leopard gets Kalibr | Barents Observer | agree |
| SIERRA | displacement surf/sub | 6466 / 8500 | 6,466 / 8,500 (RussianShips); 7,600 / 9,100 (Wikipedia) | http://russianships.info/eng/submarines/project_945.htm ; https://en.wikipedia.org/wiki/Sierra-class_submarine | agree |
| SIERRA | length / beam / draft | 110.6 / 12.28 / 9.5 | 110.62 / 12.28 / 9.5 (RussianShips); 110 / 14.2 / 8.8 (Wikipedia) | both | agree |
| SIERRA | speed / crew | 32.8 / 72 [65-72] | 32.8 (RussianShips); 32 (Wikipedia); crew 65, later 71 (RussianShips), 72 (Wikipedia) | both | agree |
| SIERRA | torpedo tubes / weapons | 6 [6-8] / 36 | 6 x 533 mm, 36 weapons, no 650 mm tubes on 945A | RussianShips | value agrees; the max of 8 belongs to Sierra I |
| SIERRA | mines | 42 | 42 | Wikipedia | agree |
| SIERRA | status | 2 [0-2] | both on the list (RussianShips Oct 2026); "in reserve/minimally active as of 2026" (Wikipedia) | both | agree |
| VICTOR3 | dimensions | 106.1 / 10.78 / 7.8 | the same | http://russianships.info/eng/submarines/project_671rtm.htm | agree |
| VICTOR3 | displacement | 7250 [5890-7250]; surfaced 4600 | 4,600 / 5,890 (RussianShips); 7,250 (Wikipedia) | RussianShips; https://en.wikipedia.org/wiki/Victor-class_submarine | agree |
| VICTOR3 | speed / depth / endurance / crew | 31 / 400 [320-400] / 80 / 92 | 31 / 320 operating, 400 maximum / 80 / 92 (RussianShips); 32 / ~100 (Wikipedia) | both | agree |
| VICTOR3 | tubes 4 x 533 + 2 x 650; 18 + 6 = 24; mines 36 | same | RussianShips; Wikipedia | agree |
| VICTOR3 | in_service / Obninsk | 1; Obninsk decommissioned June 2026 | Tambov is the only 671RTMK on the 1 Oct 2026 list; Obninsk "Decommissioned June 2026" | RussianShips | agree |

Total: 58 figures checked, 51 agree. Of the 7 that do not fully agree, 3 are outright disagreements (3M14 rounds, 3M22 rounds, Akula in-service) and 4 are partial (two Oscar displacement minimums, Oscar test-depth minimum, Akula beam).

## Citation audit

| Datum | Cited source | Does the page support it? |
|---|---|---|
| Yasen cells, "32x VLS KALIBR", speed 31, displacement 11,800-13,800 | oni-russian-navy-2015 | Yes, from the extracted PDF text |
| Yasen-M Kalibr 5 per silo / Oniks 4 per silo | rusi-yasen-m-2021 | Yes. RUSI does not state the number of modules |
| Yasen draft 9.4, depth 600, endurance 100, crew 85, "8x4 SM-346" | russianships-pr885 | Yes |
| Yasen-M crew 64, length 130, displacement 8,600/13,800 | armyrec-yasen-m-profile-2026 | Yes |
| Yasen-M Tsirkon "integration on the class from 2024-2025" (Army Recognition) | armyrec-yasen-m-profile-2026 | **No.** The page ties Zircon only to Perm and says earlier boats' configurations are unconfirmed |
| Yasen-M 3M14 "TWZ 'up to 40'" | twz-kazan-commissioned-2021 | **Partly.** TWZ gives "up to 40 Kalibr" for Severodvinsk, not Kazan |
| Yasen-M P-800 minimum of 24 from Covert Shores 2018 (three per silo) | hisutton-russian-sub-forces-2018 | **No, for 885M.** The page says three Oniks per silo for the first boat only and "four of either" for later boats |
| Yasen-M cells 32 and 10 tubes / 30 weapons; crew 64/85 | armyrec-ssn-replacement-2026 | Yes |
| Perm, 5 in service, Putin's 3 more by 2030 | baird-perm-commissioned-2026 | Yes |
| Oscar crew 107, depth 600, speed 32, 6 tubes | armyrec-949a-zircon-2024 | Yes |
| Oscar displacement 15,100/25,650 and Jane's 18,300; crew 48 + 59; 32 mines | nti-cns-949a-2011 | Yes |
| Oscar status (4 active, Tomsk in repair) | united24-irkutsk-2025 | Yes |
| Akula "Pantera in reserve" (in a note attributed to Barents Observer) | barentsobserver-leopard-2026 | **No.** The article does not mention Pantera |
| Akula up to 12 SS-N-21; SS-N-16 range 100 km | navaltech-akula | Yes |
| Sierra 42 mines | wiki-sierra-class | Yes |
| Victor III figures | russianships-pr671rtm | Yes. The figures sit under the 671RTM heading, which is the same hull |

Audited: 16. Failed or partly failed: 4.

## Findings

1. **Critical: Yasen-M 3M14 rounds = 40 overstates the 885M load.**
   - Covert Shores (https://www.hisutton.com/Russian_Submarine_Forces_2018.html) gives 5 Kalibr per silo for the first boat only and "four of either" for later boats.
   - TWZ's "up to 40" refers to Severodvinsk.
   - Only RUSI supports 5 per cell.
   - Correction: value 32, min 32, max 40, with the note explaining that 40 is RUSI's figure.
   - The same applies to the RU_ASM_3M54 rounds (40 [32-40]).
2. **Major: Yasen-M (and Yasen) 3M22 rounds = 32 with no range, and the only source is the Wikipedia infobox.**
   - Tsirkon is Oniks-sized, and Oniks loads of 24-32 are reported (Wikipedia body text: "32 Kalibr or 24 Oniks").
   - Correction: 32 [24-32] at low confidence. https://en.wikipedia.org/wiki/Yasen-class_submarine
3. **Major (citation): the Yasen-M P-800 minimum of 24 is attributed to Covert Shores 2018 as "three per silo", but that source gives four per silo for 885M.**
   - Correction: re-attribute the 24 to the Wikipedia body text, and say that three per silo applies to Severodvinsk only.
4. **Major: Akula in_service 3 [3-5] hides a disagreement over Pantera.**
   - The file says Pantera is "in reserve" and the note attributes that to Barents Observer, which does not mention Pantera.
   - Wikipedia lists Pantera as active (https://en.wikipedia.org/wiki/Akula-class_submarine).
   - Correction: cite a real source for Pantera's reserve status, or raise the max to 6 and record the Wikipedia view.
   - Also add K-152 Nerpa (971I, ex-INS Chakra) to the hull list. It is on RussianShips' fleet list (http://russianships.info/eng/submarines/project_971.htm).
5. **Minor (citation): the Yasen-M 3M22 note says Army Recognition puts Tsirkon integration on the class "from 2024-2025".**
   - The Army Recognition profile says no such thing; it links Zircon only to Perm.
   - Correction: remove that clause.
6. **Minor: the Yasen-M 3M14 rounds note cites TWZ "up to 40", which describes Severodvinsk, not 885M.**
7. **Minor: Akula beam 13.6 [13.6-15.4] mixes variants against the modelled length of 110.3 m.**
   - Wikipedia gives 15.4 m for Akula I/Improved and 13.6 m for II/III; RussianShips gives 13.78 m.
   - Correction: use 13.78 or note which variant the figure belongs to.
8. **Minor: Oscar displacement ranges leave out published lower figures.**
   - Submerged: FAS gives 16,400 and Wikipedia 16,500. Correction: min 16,400.
   - Surfaced: Wikipedia gives 12,500. Correction: min 12,500.
   - Test depth: FAS gives a low end of 300 m (https://nuke.fas.org/guide/russia/theater/949.htm).
9. **Minor (calibration): Oscar torpedo_tubes.count is labelled "high" although FAS gives 4 x 650 mm against 2 x 650 mm elsewhere.** Correction: medium.
10. **Minor: Sierra torpedo_tubes max of 8 is the Sierra I fit.** RussianShips states that 945A has no 650 mm tubes (http://russianships.info/eng/submarines/project_945.htm). Correction: max 6, or add a note.
11. **Minor (integrity): RU_LACM_3M10 and RU_SONAR_SKATKS are ids invented in this file.** They are not in roster.json or in any ru/*.json entry, so the references dangle. The validator does not catch this.
12. **Minor (stale): Akula's Leopard is listed as "return expected late 2026".** As of 2026-12-08 this was not confirmed either way. Re-check before the next release.
13. **Minor: Arkhangelsk's commissioning date is given as 27 Dec 2024; RussianShips gives 26.12.2024.** Correction: record both dates.

## Confirmed without issue

- Yasen-M: Perm's commissioning and the in-service count of 5; the building and planned list; length, displacement, crew and speed range; tube range; silo count; cell count.
- Severodvinsk: all dimensional and performance figures; the Tsirkon trials of 4 Oct 2021.
- Oscar II: dimensions, speed, crew, tube breakdown and weapon capacity, 24 P-700, 32 mines, and the status split across seven hulls.
- Akula: displacement, length, speed, depth, crew, tube breakdown 28 + 12, up to 12 SS-N-21.
- Sierra II: all figures apart from the tube maximum.
- Victor III: every figure, plus Obninsk's decommissioning in June 2026 and Tambov as the last 671RTMK on the list.

## Resolution

Fix pass 2026-12-08. WebSearch and WebFetch were both available. Pages re-opened: Covert Shores 2018, RUSI, Wikipedia (Yasen, Akula, Oscar, and the new Russian_submarine_Pantera page), TWZ, the Army Recognition Yasen-M profile, the Barents Observer Leopard article, FAS 949, and RussianShips.info (pr885, pr945, pr971, today). No earlier partial fix was found in the file. Validator: 0 errors, 0 warnings.

1. **Accepted.** Covert Shores 2018 says the first boat takes "five Kalibr or three Oniks" and later boats take "four of either". TWZ's "up to 40" refers to Severodvinsk.
   - Yasen-M 3M14 rounds changed to 32 [32-40]. RU_ASM_3M54 rounds changed the same way.
   - The notes now say that 40 comes from RUSI (five per cell) and from the Wikipedia infobox.
   - Added Covert Shores 2018 and Army Recognition 2026 ("up to 32") as sources.
   - The Severodvinsk (RU_SSGN_YASEN) 3M14 figure of 40 is correct for the first boat and was left unchanged.
2. **Accepted (recorded as range).** Tsirkon rounds changed to 32 [24-32] at low confidence on both Yasen-M and Yasen.
   - The note says the figure assumes Tsirkon loads like Oniks.
   - The 24 is taken from the Wikipedia body text and from Covert Shores' three per launcher on Severodvinsk.
3. **Accepted.** The P-800 minimum of 24 is now attributed to the Wikipedia body text ("32 Kalibr or 24 Oniks"). The note says that three per launcher applies to Severodvinsk only.
4. **Accepted, partly.**
   - **Pantera.** The Barents Observer article does not mention Pantera, so that attribution was removed. The new source is Wikipedia's Pantera article ("reported as possibly in reserve" as of 2022), which disagrees with the "Active" status in its own infobox and in the class table.
   - **in_service.** The range is now 3 [3-6], with the disagreement explained in the note. The Barents Observer article does confirm that only Vepr and Gepard are operational in the Northern Fleet.
   - **Nerpa.** K-152 Nerpa was added to the hull list but not counted as in service. RussianShips' project page places it in the Pacific Fleet after its return in August 2021. However, it is **absent** from the RussianShips navy list of 1 Oct 2026, and Wikipedia says it was proposed for decommissioning in 2023.
5. **Accepted.** The Army Recognition profile ties Zircon only to Perm and says earlier boats' configurations are unconfirmed. The "from 2024-2025" clause was removed and the note rewritten.
6. **Accepted.** Covered by finding 1: the note now attributes TWZ's "up to 40" to Severodvinsk.
7. **Accepted (note only).** The value stays at 13.6 [13.6-15.4]; the variant breakdown is now in the note.
   - Wikipedia: 15.4 m for Akula I / Improved Akula, 13.6 m for Akula II/III.
   - RussianShips: 13.78 m.
   - The note says that 13.78-15.4 m is likely closer for the Improved Akula boats modelled here.
8. **Accepted, partly.**
   - Submerged displacement: minimum changed to 16,400, from FAS's range for 949A.
   - Surfaced displacement: Wikipedia's 12,500 **rejected**. Its infobox pair "12,500/14,700" is Oscar I / Oscar II, so 12,500 is the Oscar I figure. The note now says so. For the same reason, Wikipedia's 16,500 submerged figure is also Oscar I.
   - Test depth: minimum changed to 300, from FAS's "300-600 meters by various estimates".
9. **Accepted.** Oscar torpedo_tubes.count confidence lowered from high to medium.
10. **Accepted.** Sierra torpedo_tubes min/max removed.
    - RussianShips says the 650 mm tubes are "not on Project 945A", so 945A has 6 x 533 mm.
    - No source was found that gives eight tubes to Sierra II.
11. **Rejected (no change).**
    - SCHEMA.md section 7 allows ids that follow the naming pattern for items not in roster.json.
    - Both ids are already marked "coined here - not in roster" in the file.
    - game/mapping.mjs already refers to RU_SONAR_SKATKS.
    - The missing weapon and sensor entries are a coverage gap for the weapons and sensors files, not an error in this file.
12. **Accepted (note).** Leopard's note now says its return to service was expected "later this year" (Barents Observer, June 2026) and was not confirmed as of December 2026.
13. **Accepted.** Arkhangelsk's note now gives both dates: 27 Dec 2024 (Wikipedia) and 26 Dec 2024 (RussianShips.info).
