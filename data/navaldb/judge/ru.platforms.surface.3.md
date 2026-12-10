# Judge report: ru/platforms.surface.3.json

Audited 2026-12-08 by an independent judge. File: `/Users/tje/newwarship/data/navaldb/ru/platforms.surface.3.json` (7 entries: Karakurt, Nanuchka III, Tarantul III, Grisha V, Ropucha, Ivan Gren, Project 23130 / fleet oilers).

Validator: `node scripts/navaldb-validate.mjs` reports 1 file, 7 entries, 166 datums (high 7 / medium 95 / low 64; 25 estimates; 25 null), **0 errors, 0 warnings**.

Web access: WebFetch worked throughout. **WebSearch was unavailable**: the first call returned "budget used up" (the 200-call per-turn limit shared across the workflow). All checks below were therefore made with WebFetch on pages I chose: the cited primary and secondary pages, plus Wikipedia class and ship pages for corroboration. No figure below comes from memory.

## Verdict

This is a careful, well-calibrated file. Every simulation-critical figure I re-derived matched what I found: the UKSK cell count, missile and gun fits with their magazine counts, displacement, speed, range, crew and the ship-by-ship status lists. Every cited page I opened (13) supports the figures attributed to it, with one small exception. Confidence labels are conservative. Most datums rest on RussianShips.info (B) plus KCHF.ru or Wikipedia (C), so they are labelled medium or low, and the 7 "high" datums all have two or more B-grade sources that agree. Disagreements between sources are consistently kept as min/max with explanatory notes rather than hidden. I found no critical errors. There are four minor findings:
- a Pantsir-M round count cited to a page that does not state it;
- an "11 planned" Ivan Gren figure that conflicts with Wikipedia's current "6 planned";
- a missing commissioning date for Tsezar Kunikov;
- the Ivan Gren gun fit omits the two 14.5 mm mounts.

Score: 8.5/10.

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| Karakurt | vls.cells | 8 | 8 UKSK cells, Kalibr or Oniks | https://tass.com/defense/2128491 ; https://www.naval-technology.com/projects/project-22800-karakurt-class-corvettes/ | agree |
| Karakurt | displacement_full_t | 870 [800-870] | 800 std / 870 full; Wikipedia 800 (860 after the first two) | https://russianships.info/eng/warships/project_22800.htm ; https://en.wikipedia.org/wiki/Karakurt-class_corvette | agree |
| Karakurt | length / beam / draft | 67 / 11 / 3.3 m | 67 / 11 / 3.3 m | https://www.bairdmaritime.com/security/naval/naval-ships/vessel-review-burya-cruise-missile-capable-stealth-corvette-for-russian-navy ; RussianShips; Wikipedia | agree |
| Karakurt | max_speed_kn / range_nm | 30 kn / 2,500 nm | 30 kn / 2,500 nmi | Naval Technology; Baird; RussianShips | agree |
| Karakurt | endurance_days | 15 [12-15] | 15 days (Naval Tech, Baird, RussianShips); 12 days (KCHF) | https://www.kchf.ru/eng/ship/warfarecorvettes/amur.htm | agree |
| Karakurt | crew | 39 [39-70] | 39 (RussianShips, KCHF); 50 (Baird); 50-70 (Wikipedia) | as above | agree |
| Karakurt | Pantsir-M rounds | 32 | 32 x 57E6 and 1,000 x 30 mm; fit listed for Shkval/Odintsovo onward | RussianShips; KCHF amur | agree |
| Karakurt | MANPADS | 8 | 8 x 9M342 / 9M336 | RussianShips | agree |
| Karakurt | in_service | 7 [7-10] | Wikipedia table: Mytishchi, Sovetsk, Odintsovo, Burya (8 May 2026), Amur, Tucha, Taifun active; Tsiklon destroyed; Rzhev, Udomlya and Kozelsk "2026 (est.)" | Wikipedia Karakurt; TASS 8 May 2026 | agree |
| Karakurt | building_or_planned | 8 | RussianShips: 8 completed + 8 under construction | RussianShips | agree |
| Nanuchka III | missiles | 6 x P-120; Smerch 16 x Uran | 2x3 KT-84, 6 P-120; Smerch refit to 4x4 Uran | https://russianships.info/eng/warships/project_1234.htm ; https://en.wikipedia.org/wiki/Nanuchka-class_corvette | agree |
| Nanuchka III | displacement / dims | 730 t; 59.3 x 11.8 x 3.08 m | 639/730 t; 59.3 x 11.8 x 3.08 m | RussianShips | agree |
| Nanuchka III | speed / range | 34 kn; 3,500 nm @12 | 34 kn; 3,500/2,100/415 nmi | RussianShips | agree |
| Nanuchka III | Osa / AK-176 / AK-630 rounds | 20 / 316 / 3,000 | 20 / 316 / 3,000 | RussianShips | agree |
| Nanuchka III | in_service | 5 [5-8] | Wikipedia 5 active plus Iney and Razliv unclear; text gives 5-7 | Wikipedia Nanuchka | agree |
| Tarantul III | missiles | 4 x Moskit | 2x2 KT-152M, 4 Moskit (3M80; 3M82 on later hulls) | https://russianships.info/eng/warfareboats/project_12411.htm | agree |
| Tarantul III | displacement / speed / range | 493 t; 41 kn; 1,600 nm | 436/493 t; 41 kn; 1,600 nmi @14, 450 @36 | RussianShips 12411 | agree |
| Tarantul III | gun / CIWS rounds | 314 / 2,000 | 314 / 2,000 | RussianShips 12411 | agree |
| Tarantul III | in_service | 16 [15-17] | Wikipedia: about 16 (10 Pacific, 4 Baltic, 2 Black Sea) | https://en.wikipedia.org/wiki/Tarantul-class_corvette | agree |
| Tarantul III | Project 12418 notes | 2 x 4 Uran, ~29 kn diesel, ~500 t, drone strike July 2026 | same on Wikipedia; RussianShips gives 2x4 Uran for 01301/01302 | Wikipedia Tarantul; RussianShips | agree |
| Tarantul / Shuya | Project 12417 fit | 4 x P-15M, 2x2 KT-138; Pantsir-M prototype from Jan 2021 | same | https://www.kchf.ru/eng/ship/warfarecorvettes/r71.htm | agree (see finding 1 on the round count) |
| Grisha V | displacement / dims | 1,055 t; 71.07 x 10.15 x 3.71 m | 910/1,055 t; 71.07 x 10.15 x 3.71 m | https://russianships.info/eng/warships/project_1124.htm ; https://www.kchf.ru/eng/ship/aswcorvettes/suzdaletc.htm | agree |
| Grisha V | speed / range / crew | 32 kn; 2,727 nm; 90 | 31.67 kn; 2,727 nmi @14.56; 90 | RussianShips; KCHF | agree |
| Grisha V | weapons | 20 Osa; 304 x 76 mm; 3,000 x 30 mm; 48 RGB-60; 4 x 533 mm, 4 torpedoes; 18 mines; 8 MANPADS | identical | RussianShips; KCHF | agree |
| Grisha V | Osa channel note | 1 channel, 2-round salvo, 16-21 s reload | 2 ready rounds, 20 stored, full reload 16-21 s | https://naval-encyclopedia.com/cold-war/ussr/grisha-class-corvettes.php | agree |
| Grisha V | in_service | 16 [15-16] | Wikipedia 16 (6/6/4); RussianShips 1 x 1124 + 15 x 1124M | https://en.wikipedia.org/wiki/Grisha-class_corvette ; RussianShips | agree |
| Ropucha | displacement / dims | 4,012 t; 112.6 x 15 x 4.05 m | 2,768/4,012 t; 112.6 x 15 x 4.05 m (Wikipedia 4,080 t, 3.7 m) | https://russianships.info/eng/warships/project_775.htm ; https://en.wikipedia.org/wiki/Ropucha-class_landing_ship | agree |
| Ropucha | speed / range / crew | 17.6 kn; 4,000 nm; 98 | 17.59 kn; 4,000 nmi @12; 98 | RussianShips | agree |
| Ropucha | weapons | 2,200 x 57 mm; 550 x 76 mm; 2 x 40 Grad-M, 320 rockets | identical | RussianShips | agree |
| Ropucha | in_service | 11 [9-12] | Wikipedia: 8 + 3 active, 3 lost; Azov damaged 18 Apr 2026, Yamal possibly | Wikipedia Ropucha | agree |
| Ropucha | Tsezar Kunikov commissioned | null | 30 Sep 1986 | RussianShips; Wikipedia | disagree (minor) |
| Ivan Gren | dims / displacement | 135 [135-145] m; 16.5 m; 6,600 [6,000-6,600] t | Wikipedia 135 m, 6,600 t; RussianShips "145?", 6,000 t | https://russianships.info/eng/warships/project_11711.htm ; https://en.wikipedia.org/wiki/Ivan_Gren-class_landing_ship | agree |
| Ivan Gren | draft | 6.1 m (low) | 6.1 m RussianShips only; Wikipedia gives none | RussianShips | agree (caveat is appropriate) |
| Ivan Gren | speed / range / crew / endurance | 18 kn; 3,500 nm @16; 100; 30 days | identical | RussianShips; Wikipedia | agree |
| Ivan Gren | gun fit | AK-630M-2 Duet + 2 x AK-630M | same, plus 2 x 14.5 mm MTPU / KPV | RussianShips; Wikipedia | partial (minor omission) |
| Ivan Gren | helicopters | 2 x Ka-29 / Ka-27 | hangar for 2 Ka-27 or Ka-29 | Wikipedia | agree |
| Ivan Gren | Pyotr Morgunov in the Black Sea | yes | yes, based there since 2022 | https://en.wikipedia.org/wiki/Russian_landing_ship_Pyotr_Morgunov | agree |
| Ivan Gren | planned total (bop max 9, "11 planned") | 11 | Wikipedia class page now gives 6 planned | Wikipedia Ivan Gren class | disagree (minor) |
| 23130 | dims / displacement | 130 x 21.5 x 7 m; 14,000 t | 130.15 x 21.5 x 7 m; 5,000/14,000 t | https://russianships.info/eng/support/project_23130.htm ; https://en.wikipedia.org/wiki/Project_23130_replenishment_oiler | agree |
| 23130 | speed / range / endurance / crew | 16 kn; 8,000 nm; 60 days; 24 | identical | RussianShips; Wikipedia | agree |
| 23130 | in_service / bop | 2 / 4 [2-4] | Pashin 2020, Nikitin 23 Apr 2025; Kotov launched 5 Dec 2024, Shein 14 Jul 2026, 2 ordered | Wikipedia; RussianShips | agree |
| Boris Chilikin (related) | in_service / dims / displacement | 3; 162.3 x 21.4 x 9 m; 22,460 t | Osipov, Bubnov, Butoma active; same dims; 6,950/22,460 t | https://en.wikipedia.org/wiki/Boris_Chilikin-class_fleet_oiler | agree |

Totals: 40 figures or figure groups checked. 37 agree, 3 disagree or are partial, all minor.

## Citation audit

| Source id | URL | Claim checked | Result |
|---|---|---|---|
| tass-karakurt-factbox | https://tass.com/defense/2128491 | Burya entered service 8 May 2026; 8 VLS cells for Kalibr or Oniks; Pantsir-M; portable SAMs; Orlan-10 | Supported. TASS gives no total ship count; the file's "eight commissioned" is a reasonable tally of the ships TASS names. TASS places Tsiklon and Amur at Zelenodolsk, which is a TASS error, not the file's. |
| russianships-22800 | https://russianships.info/eng/warships/project_22800.htm | 800/870 t, 67/11/3.3 m, 30 kn, 2,500 nmi, 15 days, 39 crew, 8 x 3M14T, 32 x 57E6, 8 MANPADS, Pozitiv on 251/252, 8+8 ships | Supported |
| navaltech-karakurt | https://www.naval-technology.com/projects/project-22800-karakurt-class-corvettes/ | 67 m, 11 m, 30 kn, 2,500 nmi, 15 days, 8-cell UKSK, AK-176MA 150 rpm / 15 km, Sfera-2 | Supported. The page gives no draft, and the file correctly does not cite it for draft. |
| baird-burya | Baird Maritime Burya review | 3.3 m draft, 50 crew, Oniks and Kalibr, delay from 2021 to 2026 | Supported |
| kchf-amur | https://www.kchf.ru/eng/ship/warfarecorvettes/amur.htm | 12 kn economical, 12 days, 39 crew, 32 x 57E6, 4 radar panels, sea state 5 | Supported |
| wiki-karakurt | https://en.wikipedia.org/wiki/Karakurt-class_corvette | 800/860 t, 50-70 crew, Tor-M2KM on the first two, ship table | Supported |
| russianships-1234 | https://russianships.info/eng/warships/project_1234.htm | All Project 12341 figures and ammunition counts | Supported |
| russianships-12411 | https://russianships.info/eng/warfareboats/project_12411.htm | All 12411 figures; 2x2 KT-138 for the 12417-type | Supported |
| kchf-r71 | https://www.kchf.ru/eng/ship/warfarecorvettes/r71.htm | Project 12417; 4 x P-15M; Pantsir-M prototype from January 2021; Kortik removed 2005; and the Pantsir-M "32" rounds | Partly supported: the page states no 32-round magazine (finding 1) |
| russianships-1124 / kchf-suzdalets | as in the table | All 1124M figures and weapon counts | Supported |
| navalencyc-grisha | https://naval-encyclopedia.com/cold-war/ussr/grisha-class-corvettes.php | Osa 16-21 s reload; Platina 15 km, Argun 10 km, Shelon 2-50 km; Topaz 100/40 km; RBU 1.5-5.8 km; tactics | Supported |
| russianships-775 | https://russianships.info/eng/warships/project_775.htm | All Project 775 figures and ammunition counts | Supported |
| russianships-11711 | https://russianships.info/eng/warships/project_11711.htm | 6,000 t, "145?" m, 6.1 m, 18 kn, 3,500 nmi, 30 days, 100 crew, 8 x 9M39, Pozitiv, 2 x Ka-29 | Supported |
| wiki-project-23130 / russianships-23130 | as in the table | All 23130 figures and dates | Supported |
| wiki-boris-chilikin | https://en.wikipedia.org/wiki/Boris_Chilikin-class_fleet_oiler | 3 active, dims, 22,460 t, 75-93 crew | Supported |

Result: 15 sources audited, covering well over 6 datums. One datum was not supported by its cited page.

## Calibration

- The 7 "high" datums (Karakurt length, beam, draft, max speed, range, VLS cells and 3M14 rounds) each rest on two or more B-grade sources that agree. They are deserved under SCHEMA.md.
- Datums resting only on C-grade sources (KCHF.ru, Wikipedia, Naval Encyclopedia) are held at low or medium. The related-class oiler figures are explicitly marked low for this reason.
- Disagreements are recorded as min/max throughout, for example Karakurt crew 39-70, Nanuchka beam 11.8-12.6 and Ropucha range 3,400-6,100.
- Nulls are used where no source gives a figure, for example ready-use ammunition and mast heights. I found no null where a reliable public figure was available, except Tsezar Kunikov's commissioning date.

## Findings

1. **minor, citation.** RU_PCG_TARANTUL armament RU_SAM_PANTSIRM (Shuya trials fit): rounds = 32, sourced only to kchf-r71. That page states the prototype was installed in January 2021 but gives no missile count. The RussianShips.info dates ("added 2020, removed February 2022") quoted in the note are not among the datum's sources. Correction: cite russianships-12411 for the dates, or set the rounds to null. The fit is a trials installation, so this has little effect on the simulation.
2. **minor, stale or unsupported.** RU_LST_GREN status.building_or_planned: the max of 9 comes from "Wikipedia lists 11 planned in total". The current Wikipedia class page gives 6 planned (2 completed plus 4 enlarged ships, three of them named), which would make the max 4 (https://en.wikipedia.org/wiki/Ivan_Gren-class_landing_ship). Correction: max 4, or cite a source that states 11.
3. **minor, completeness.** RU_LST_ROPUCHA hull_names: Tsezar Kunikov has commissioned null. Both cited sources give 30 September 1986 (https://russianships.info/eng/warships/project_775.htm , https://en.wikipedia.org/wiki/Ropucha-class_landing_ship). RussianShips.info also places it in Project 775/II, not plain 775.
4. **minor, completeness.** RU_LST_GREN armament omits the 2 x 14.5 mm MTPU / KPV machine-gun mounts that RussianShips.info and Wikipedia list. RussianShips.info also lists 2 x twin 25 mm 2M-3M and 7.62 mm PKT added on the modernised Ivan Gren.

Observations that are not findings:
- The roster id RU_AOR_KALININGRADNEFT conflates three classes, and the file flags and handles this correctly.
- RussianShips.info lists a "Liven (1005)" as still in Pacific service and a different Liven (83) as struck in 2025. The file's "Iney (ex-Liven)" with status unclear is consistent with the ambiguity.
- Wikipedia now says the first two Karakurts were upgraded with Tor-M2KM. The file mentions this but treats it as uncorroborated, which is an appropriate level of caution.

## Resolution

Fix pass on 2026-12-08. WebSearch was not needed: each finding was checked with WebFetch against the judge's evidence pages and the file's own citations. The validator reports 0 errors and 0 warnings (7 entries, 166 datums).

1. **Accepted (corrected).** Tarantul / Shuya Pantsir-M rounds. RussianShips.info project_12411 says: "On R-71 in 2020 added - 1 module 3M87-1F Pancyr-M (8 SAM, 2x6 30 mm)", removed February 2022. The value is changed from 32 to 8, and russianships-12411 is added as a source next to kchf-r71, which supports only the dates. Confidence stays low because there is a single source. The note now explains that 32 was the Karakurt magazine figure.
2. **Accepted (corrected).** Ivan Gren building_or_planned max. The current Wikipedia class page infobox gives Planned 6, Completed 2 and Building 3. The max is changed from 9 to 4; the value stays 3 and the min stays 3. The note records that the same article reports Putin's announcement of "seven more vessels by 2035". That is an aspiration, not counted in the class total, and is not included here. The stale "11 planned" text is removed.
3. **Accepted (corrected).** Tsezar Kunikov commissioning. RussianShips.info project_775 gives "30.09.1986" (laid down 4.09.1985, launched 12.03.1986) and lists the ship under Project 775/II. The commissioned date is set to 1986-09-30, and the hull status string now records the 775/II subtype and those dates.
4. **Accepted (corrected).** Ivan Gren minor weapons. RussianShips.info project_11711 lists "2x1 14,5 mm MTPU Zhalo" in the base fit, plus 2x2 25 mm 2M-3M and 2x1 7.62 mm PKT added on Ivan Gren only. Wikipedia gives 2 x 14.5 mm KPV-type guns. All of these are now recorded in the AK-630 armament note. This follows the existing database convention in ru/platforms.surface.2.json, where MTPU mounts appear in notes, not as separate weapon entries, because roster.json has no id for them.

The accessed dates of the re-opened sources (russianships-12411, russianships-775, russianships-11711, wiki-ivan-gren-class) are updated to 2026-12-08.
