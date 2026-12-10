# Judge report: ru/platforms.surface.2.json

Audited 2026-12-08. Entries: RU_FFG_GORSHKOV, RU_FFG_GRIGOROVICH, RU_FFG_NEUSTRASHIMY, RU_FFG_KRIVAK, RU_FSG_STEREGUSHCHIY, RU_FSG_GREMYASHCHIY, RU_FSG_BUYANM.

Validator: `node scripts/navaldb-validate.mjs` gave 0 errors and 0 warnings (7 entries, 171 datums: 41 high, 77 medium, 53 low; 38 estimates; 34 null).

Web access: WebFetch worked throughout. The shared WebSearch budget was already used up on my first query, so every check below was done with WebFetch on pages I picked myself. These were mostly the file's own cited pages plus related Wikipedia ship pages. I found no ONI, CRS or IISS material for these classes. Most comparisons are therefore against RussianShips.info, Naval Technology, Army Recognition, TWZ, Militarnyi, Kyiv Post, Baird Maritime, KCHF and Wikipedia.

## Verdict

The file is accurate. I re-checked about 60 simulation-critical figures: VLS and launcher cell counts, SAM fits and guidance, displacements, speeds, ranges, crews, in-service counts and the 2026 damage and loss events. All matched the sources. This includes the 16+32 UKSK/Redut fit on 22350, 8 UKSK + 24 Shtil-1 on 11356R, 32 Kinzhal + 2 Kortik on 11540, 4 Rastrub + 2 Osa-M on 1135, 12 Redut + 8 Kh-35 on 20380, 8 UKSK + 16 Redut on 20385, and 8 UKSK on 21631. The late-2026 events also check out: Merkury lost at Benghazi on 22 Nov 2026, Boikiy burned in dry dock at Kronstadt on 3 Jun 2026, Essen and Makarov hit at Novorossiysk in Mar and Aug 2026, Grozny launched on 23 Oct 2026, and Naro-Fominsk hit in Nov 2026. Status uncertainty is handled honestly with min/max.

The one material error is the launcher layout of Project 20385. The file puts the 16-cell Redut on the forecastle and the UKSK amidships. Both of the Wikipedia pages it cites say the UKSK replaced the bow Redut and that the 16-cell Redut is on the stern. The rest are minor:
- one note misstates what RussianShips.info says about Rastrub on the Krivaks;
- one displacement max (4,035 t) has no source;
- one citation (Naval Technology for the 11356R UKSK count) does not state the figure;
- the Neustrashimy status leaves out the November 2026 refuelling collision.

Score: 8.5/10.

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| GORSHKOV | vls.cells (UKSK) | 16 (2x8); later hulls 24 or 32 | 16 (2x8); RussianShips gives 24 from hull 925, Wikipedia gives 32 (4x8 3S14M) for the upgraded ships | https://russianships.info/eng/warships/project_22350.htm ; https://en.wikipedia.org/wiki/Admiral_Gorshkov-class_frigate | agree |
| GORSHKOV | vls_air_defence.cells | 32 | 32 (4x8) | same two pages, plus https://armyrecognition.com/military-products/navy/frigates/admiral-gorshkov-class-frigate-project-22350 | agree |
| GORSHKOV | displacement_full_t | 5400 | 5,400 full; 4,500 or 4,550 standard | RussianShips; Wikipedia | agree |
| GORSHKOV | length / beam / draft | 135 / 16 / 4.5 | 135 / 16 (AR 16.4) / 4.5 (4.53) | RussianShips; Wikipedia; Army Recognition | agree |
| GORSHKOV | max_speed_kn | 29.5 (29-30) | 29 RS, 29.5 Wiki, 29+ AR | as above | agree |
| GORSHKOV | range_nm | 4500 (4000-4850) | 4,500 RS/AR; 4,850 at 14 kn Wiki | as above | agree |
| GORSHKOV | crew | 210 (172-210) | 172 RS, 180-210 AR, 210 Wiki | as above | agree |
| GORSHKOV | status.in_service | 3 | 3 (Gorshkov, Kasatonov, Golovko); Isakov launched 27 Sep 2024 and not commissioned | Wikipedia; RussianShips; https://www.defensenews.com/naval/2023/12/27/russian-frigate-enters-service-with-plans-for-hypersonic-armaments/ | agree |
| GORSHKOV | building_or_planned | 7 (7-9) | 7 per Wikipedia, 9 per RussianShips (hulls 924-932) | as above | agree |
| GORSHKOV | pennants 454 / 461 / 456 | 454, 461, 456 | 454 (ex-417), 461 (ex-431), 456 | RussianShips | agree |
| GORSHKOV | Paket-NK tubes | 8 | 2x4 | RussianShips; Wikipedia; AR | agree |
| GORSHKOV | decoy launchers | 2x KT-308 + 8x KT-216 (RS 4x KT-308) | AR 2x KT-308 + 8x KT-216; RS 4x KT-308 + 8x KT-216 | AR; RS | agree |
| GORSHKOV | Oniks firing March 2021 | stated | 24 Mar 2021 Onyx launch, Barents Sea | https://en.wikipedia.org/wiki/Russian_frigate_Admiral_Gorshkov | agree |
| GORSHKOV | fire_control.area_sam_channels | 16 (low, est.) | S-350 page: 16 aerodynamic / 12 ballistic targets, 32 missiles guided | https://en.wikipedia.org/wiki/S-350_missile_system | agree (correctly labelled low) |
| GRIGOROVICH | vls.cells (UKSK) | 8 | 8 (KCHF 1x8; Wikipedia "2x4") | https://www.kchf.ru/eng/ship/frigates/admiral_grigorovich.htm ; https://en.wikipedia.org/wiki/Admiral_Grigorovich-class_frigate | agree |
| GRIGOROVICH | vls_air_defence.cells (Shtil-1) | 24 (2x12) | 24 (2x12) | KCHF; Wikipedia; https://russianships.info/eng/warships/project_11356.htm | agree |
| GRIGOROVICH | MR-90 Orekh count / channels | 4 (4-12) | Talwar: "4 x MR-90 Orekh"; Naval Technology: Shtil-1 engages up to 12 targets | https://en.wikipedia.org/wiki/Talwar-class_frigate ; https://www.naval-technology.com/projects/project-11356-admiral-grigorovich-class-frigates/ | agree |
| GRIGOROVICH | displacement_full_t | 3860 (3860-4035) | 3,860 (RS/NT/KCHF); 4,000 (Wikipedia) | as above | value agrees; max of 4,035 has no source (see F3) |
| GRIGOROVICH | max_speed / range | 30 kn / 4850 nm | 30 kn; 4,850 nm at 14 kn (NT 5,000) | KCHF; RS; NT | agree |
| GRIGOROVICH | crew | 220 (180-220) | 220 RS/NT/KCHF; 200 Wiki; 180 Kyiv Post | https://www.kyivpost.com/post/71311 | agree |
| GRIGOROVICH | torpedo tubes | 4 (2x2 533 mm) | 2x2 DTA-53-11356 | KCHF; RS | agree |
| GRIGOROVICH | RBU-6000 rounds | 48 | 48 RGB-60 or 90R | RS | agree |
| GRIGOROVICH | in_service | 3 (1-3) | 3 commissioned; Essen and Makarov hit 2 Mar and 12 Aug 2026; OSINT says UKSK modules destroyed | https://militarnyi.com/en/news/russia-may-have-lost-two-kalibr-missile-carriers-admiral-makarov-and-admiral-essen/ ; Kyiv Post | agree |
| GRIGOROVICH | pennants 494 / 490 / 499 | as file | 494 (ex-745), 490 (ex-751), 499 (ex-799) | RS | agree |
| GRIGOROVICH | warning shots 16 Jun 2026 | stated | Wikipedia reports it | Wikipedia class page | agree |
| GRIGOROVICH | TK-25 damaged on Essen, 2 Mar 2026 | stated | Kyiv Post (SBU sources) | Kyiv Post | agree |
| NEUSTRASHIMY | Kinzhal cells | 32 (4x8) | 32 | https://russianships.info/eng/warships/project_11540.htm ; https://en.wikipedia.org/wiki/Neustrashimy-class_frigate | agree |
| NEUSTRASHIMY | Kinzhal channels | 4 targets / 8 missiles | "guide eight missiles on up to four targets" | https://en.wikipedia.org/wiki/Tor_missile_system | agree |
| NEUSTRASHIMY | Kortik missiles | 64 | 64 9M311 + 6,000 rounds | RS | agree |
| NEUSTRASHIMY | Kh-35 | 8 (0-16) | 2x4 on Yaroslav Mudry only; NT says 16 | Wikipedia class and ship pages; https://www.naval-technology.com/projects/neustrashimy/ | agree |
| NEUSTRASHIMY | AK-100 rounds | 350 | 350 | RS; NT | agree |
| NEUSTRASHIMY | RBU-6000 rounds | 48 (48-96) | RS 48; NT 96 | RS; NT | agree |
| NEUSTRASHIMY | displacement / length | 4350 / 129.6 | RS 4,350 / 129.8; NT 4,250-4,400 / 129.6; Wiki 4,400 / 129 | as above | agree |
| NEUSTRASHIMY | range_nm | 3000 (3000-5100) | RS 3,000 at 18 kn; Wiki ship page 4,500 at 16 kn | RS; https://en.wikipedia.org/wiki/Russian_frigate_Neustrashimy | agree |
| NEUSTRASHIMY | pennants | 772 / 777 | 772 (ex-712); 777 (ex-727) | RS | agree |
| KRIVAK | Rastrub rounds | 4 | 1x4 URK-5 on yard nos. 16 (Ladny) and 169 (Pytlivy) | https://russianships.info/eng/warships/project_1135.htm | figure agrees; note wording wrong (see F2) |
| KRIVAK | Osa-M rounds | 40 | 2x2 launchers, 40 9M33 | RS | agree |
| KRIVAK | AK-726 / AK-100 rounds | 2000 / 1250 | 2,000 / 1,250 | RS | agree |
| KRIVAK | RBU-6000 | 2x12, 96 | 2x12, 96 | RS | agree |
| KRIVAK | torpedo tubes | 8 | 2x4 533 mm, 4 SET-65 + 4 53-65K | RS | agree |
| KRIVAK | displacement_full_t | 3190 (3190-3575) | 1135: 3,190; 1135M: 3,305; Ladny wiki 3,420 | RS; https://en.wikipedia.org/wiki/Russian_frigate_Ladny ; https://en.wikipedia.org/wiki/Soviet_frigate_Pytlivyy | agree |
| KRIVAK | speed / range / crew | 32 / 4000 / 192 | 32 kn; 4,000 nm at 14 kn; 192 | RS | agree |
| KRIVAK | in_service | 2 (0-2), low | Ladny last active 2023; Pytlivy moved east in Jul 2024 | Wikipedia ship pages | agree (low is appropriate) |
| KRIVAK | pennants | 861 / 868 | 861 / 868 | RS | agree |
| STEREGUSHCHIY | vls.cells (Redut) | 12 | 12 (3x4) | https://www.twz.com/sea/russias-baltic-fleet-successfully-attacked-by-ukrainian-drones ; Army Recognition; Wikipedia | agree |
| STEREGUSHCHIY | Kh-35 | 8 | 2x4 | TWZ; AR; RS | agree |
| STEREGUSHCHIY | Paket-NK tubes | 8 | 2x4 | TWZ; AR | agree |
| STEREGUSHCHIY | lead-ship Kortik-M, 64 missiles | stated | RS: Kortik-M on 1001 only, 64 9M311 | https://russianships.info/eng/warships/project_20380.htm | agree |
| STEREGUSHCHIY | displacement / length / draft | 2200 / 104.5 / 3.7 | Wiki/AR/Baird 2,200; NT 2,100; RS 2,250; 104.5 m; 3.7 m (RS 5.45) | https://en.wikipedia.org/wiki/Steregushchiy-class_corvette ; https://www.naval-technology.com/projects/steregushchy-class/ ; Baird | agree |
| STEREGUSHCHIY | range_nm | 4000 (3800-4400) | RS/NT 4,000; Wiki/AR 3,800; Baird 4,400 | as above | agree |
| STEREGUSHCHIY | in_service | 8 (6-9) | 9 commissioned; Merkury destroyed at Benghazi 22 Nov 2026; Boikiy burned 3 Jun 2026; Steregushchiy in modernisation | https://militarnyi.com/en/news/russian-corvette-mercury-explodes-in-libya/ ; TWZ; Wikipedia | agree |
| STEREGUSHCHIY | building | 3 | Grozny (launched 23 Oct 2026), Bravy, Strogiy | https://www.armyrecognition.com/news/navy-news/2026/russia-launches-9th-steregushchiy-class-corvette-grozny-to-expand-anti-submarine-patrols-in-the-pacific ; RS | agree |
| STEREGUSHCHIY | pennants (530/550, 531, 532, 545, 333, 335, 339, 343, 535) | as file | as RS and Wikipedia | RS; Wikipedia | agree |
| GREMYASHCHIY | vls (UKSK) / Redut cells | 8 / 16 | 8 / 16 | https://en.wikipedia.org/wiki/Gremyashchiy-class_corvette ; RS | counts agree |
| GREMYASHCHIY | UKSK and Redut positions | UKSK amidships; Redut on forecastle | UKSK forward in place of the bow Redut; 16-cell Redut "placed on the stern" | Wikipedia class page; https://en.wikipedia.org/wiki/Russian_corvette_Gremyashchiy | **disagree** (F1) |
| GREMYASHCHIY | length / disp / speed / range | 106 / 2500 / 27 / 4000 | 106 / 2,500 / 27 / 4,000 at 14 kn | Wikipedia; RS | agree |
| GREMYASHCHIY | in_service / building | 1 / 5 | 1; 5 (Provorny plus 4 at Amur) | Wikipedia; RS | agree |
| BUYANM | vls.cells | 8 | 8 (3S14-21631) | https://russianships.info/eng/warships/project_21631.htm ; https://en.wikipedia.org/wiki/Buyan-M-class_corvette | agree |
| BUYANM | Gibka | 2 turrets, 12 (8-16) | RS 2x6; Wiki: 2 Gibka-R, 4 or 8 per launcher per Rosoboronexport | RS; Wikipedia | agree |
| BUYANM | A-190 rounds | 600 | 600 | RS | agree |
| BUYANM | disp / length / speed / range / crew | 949 / 74.1 / 25 / 2500 / 52 | 949 / 74.1 / 25 / 2,500 at 12 kn / 52 | RS; Wikipedia | agree |
| BUYANM | in_service | 12 (9-12) | 12 commissioned, last Stavropol 28 Aug 2025; Grad disputed; Naro-Fominsk hit Nov 2026 | Wikipedia; RS | agree |
| BUYANM | pennants (12 ships) | as file | all 12 match the RS and Wikipedia hull numbers | RS; Wikipedia | agree |

## Citation audit

| Datum | Cited source | Result |
|---|---|---|
| GORSHKOV vls.cells = 16, later 24 or 32 | russianships-22350, wiki-gorshkov-class | Supported |
| GORSHKOV decoy launcher counts | russianships-22350, armyrec-gorshkov-22350 | Supported (4 vs 2 KT-308 as the note says) |
| GORSHKOV fire_control 16 | wiki-s350 | Supported. The 150 km / Feb 2019 remark in the note comes from the Gorshkov class page, not the S-350 page, which gives 120 km and March 2019 tests |
| GORSHKOV in_service | defnews-golovko-2023 | Supported (Golovko commissioned 25 Dec 2023) |
| GRIGOROVICH vls.cells = 8 | navaltech-grigorovich (among others) | **Not supported by Naval Technology**: the page does not mention UKSK. Supported by KCHF and RussianShips (F4) |
| GRIGOROVICH area_sam_channels 4-12 | wiki-talwar-class, navaltech-grigorovich | Supported |
| GRIGOROVICH status / damage | militarnyi-makarov-essen-2026, kyivpost-essen-2026 | Supported |
| GRIGOROVICH range / draft | kchf-grigorovich | Supported (4,850 nm; 4.66 m) |
| NEUSTRASHIMY point_sam_channels 4 | wiki-tor-system | Supported |
| NEUSTRASHIMY Kh-35 note "16 (4 x 4)" | navaltech-neustrashimy | Partly: NT says 16 missiles in "two eight-cell launchers", not 4x4 (F5) |
| KRIVAK Rastrub note "upgraded" | russianships-1135 | **Misstated**: RS lists Ladny (yard 16) and Pytlivy (yard 169) as fitted with Rastrub-B, not in the URPK-4-to-URK-5 upgrade list (F2) |
| STEREGUSHCHIY Redut 12 / Kh-35 8 / Paket 8 | twz-boikiy-2026, armyrec-grozny-launch-2026 | Supported |
| STEREGUSHCHIY Merkury loss | militarnyi-merkury-2026 | Supported (Naval News assessment, 22 Nov 2026) |
| STEREGUSHCHIY beam 13 m | baird-merkury-2023 | Baird gives only 11.6 m; the note acknowledges this. Minor citation looseness |
| STEREGUSHCHIY draft 3.7 / disp 2100 | navaltech-steregushchy | Supported |
| GREMYASHCHIY launcher positions | wiki-gremyashchiy-class, wiki-gremyashchiy-ship | **Contradicted** by the cited pages (F1) |
| BUYANM A-190 600 rounds / Gibka 2x6 | russianships-21631 | Supported |

Of 17 citations audited, 14 support the datum and 3 fail: the Grigorovich UKSK cell count against Naval Technology, the Krivak Rastrub note, and the Gremyashchiy launcher positions.

## Findings

**F1 (major) RU_FSG_GREMYASHCHIY armament[0].launcher / armament[5].launcher / vls.split / vls_air_defence.split.** The file places the 3S14 UKSK "amidships, in place of the Kh-35 launchers of Project 20380" and the 16-cell Redut "on the forecastle aft of the gun". Both cited Wikipedia pages say the opposite. The class page says "The bow has no Redut system... UKSK cells are forward, Redut cells are aft". The ship page says "The Redut VLS system with 16 launchers has been placed on the stern". Correction: UKSK on the forecastle aft of the gun, in place of the 20380 bow Redut; 2x8 (RussianShips: 4x4) Redut aft. The visual file and any firing-arc or damage-location model should be checked as well.
Sources: https://en.wikipedia.org/wiki/Gremyashchiy-class_corvette ; https://en.wikipedia.org/wiki/Russian_corvette_Gremyashchiy

**F2 (minor) RU_FFG_KRIVAK armament[0].rounds.note.** The note says "Ladny and Pytlivy are among the hulls RussianShips.info lists as upgraded from URPK-4 Metel to URK-5 Rastrub-B." In fact RussianShips lists yard numbers 14, 16, 17, 168 and 169 as carrying URK-5 Rastrub-B. Ladny is yard 16 and Pytlivy is yard 169. Neither appears in the upgrade list (Gromky, Deyatelny, Zadorny, Letuchy, Neukrotimy, Razitelny, Rezky). The figure (4 x 85RU) is correct; the note should say the two ships carried Rastrub-B from build.
Source: https://russianships.info/eng/warships/project_1135.htm

**F3 (minor) RU_FFG_GRIGOROVICH dimensions.displacement_full_t.max = 4035.** No source consulted gives 4,035 t, and the note itself quotes Wikipedia as 4,000 t full. Set max to 4000.
Source: https://en.wikipedia.org/wiki/Admiral_Grigorovich-class_frigate

**F4 (minor) RU_FFG_GRIGOROVICH vls.cells sources.** This includes navaltech-grigorovich, but that page does not mention UKSK or a cell count. Drop it from this datum. KCHF (1x8) and RussianShips support the figure. Wikipedia describes the 8 cells as 2x4, which contradicts the vls.split "single module" without comment. Add a note.
Sources: https://www.naval-technology.com/projects/project-11356-admiral-grigorovich-class-frigates/ ; https://www.kchf.ru/eng/ship/frigates/admiral_grigorovich.htm

**F5 (minor) RU_FFG_NEUSTRASHIMY armament[0].rounds.note.** The note says the design figure of 16 is "(4 x 4), the figure Naval Technology ... quote". Naval Technology actually says "two eight-cell launchers, 16 Kh-35". Reword.
Source: https://www.naval-technology.com/projects/neustrashimy/

**F6 (minor, stale) RU_FFG_NEUSTRASHIMY status.** The Wikipedia ship page (edited 23 Nov 2026) reports Neustrashimy active in the North Sea, live firing off Plymouth in July 2026, and a collision with the supply vessel Valentin Rykov during refuelling off Essex in November 2026 (sourced to The Telegraph). The file's status note does not mention the collision. Add it as a possible availability caveat.
Source: https://en.wikipedia.org/wiki/Russian_frigate_Neustrashimy

**F7 (minor) RU_FFG_GORSHKOV fire_control.note.** The note pairs "150 km range" and "state testing complete February 2019" with an S-350 citation. Those come from the Gorshkov class page. The S-350 page gives 1.5-120 km against aircraft and has the tests passing in 2018 / March 2019. The range disagreement between the two Wikipedia pages should be recorded, not merged into one figure.
Sources: https://en.wikipedia.org/wiki/S-350_missile_system ; https://en.wikipedia.org/wiki/Admiral_Gorshkov-class_frigate

**F8 (minor) RU_FFG_KRIVAK status.note.** Ladny's commissioning is given as 29 Dec 1980 (RussianShips). The Wikipedia ship infobox gives 25 Feb 1982 and its text says 1981. Record the discrepancy.
Source: https://en.wikipedia.org/wiki/Russian_frigate_Ladny

## Not verified

- RussianShips.info listing MR-123-02 Vympel for 11356R: my extraction of the 11356 page did not show it.
- Admiral Grigorovich's Kalibr strike on Syria on 15 Nov 2016.
- The Buyan-M 22 Mar 2022 full-salvo claim.

The WebSearch budget was gone, so I could not look for independent pages on these. They are narrative notes, not simulation figures.

## Resolution

Fix pass 2026-12-08. Web access: WebFetch and WebSearch both worked. Naval News, Zona Militar, Global Military and Wikiwand returned 403, so the Naval News Provorny article (https://www.navalnews.com/?p=59322) is cited from its WebSearch result summary only. The Wikipedia raw wikitext for both Gremyashchiy pages was read directly. Validator: 0 errors, 0 warnings after the changes.

- **F1 (Gremyashchiy launcher positions): accepted.** The Wikipedia ship page says "The Redut VLS system with 16 launchers has been placed on the stern". Its gallery captions show two Redut systems aft, one to port next to the helicopter control post. Both Wikipedia pages contrast the 20380's 12-cell Redut "on the bow" with the 20385's UKSK. The Naval News summary says the UKSK replaced the Redut ahead of the superstructure and that the two 3S97 Redut modules sit aft on either side of the landing pad. The current Wikipedia class page does not contain the judge's quoted sentence "UKSK cells are forward, Redut cells are aft", but the substance holds. Changes: armament[0].launcher and vls.split now put the UKSK on the forecastle ahead of the superstructure. The Redut armament launcher and vls_air_defence.split now put it aft. Notes were added, plus the source navalnews-provorny-2024. Counts are unchanged. The visual and firing-arc models outside this file were not touched, as this task's scope requires, but they should be checked.
- **F2 (Krivak Rastrub note): accepted.** RussianShips.info gives yard numbers 14, 16, 17, 168 and 169 as built with URK-5. Ladny is yard 16 and Pytlivy is yard 169, and neither is in the 1984-on Metel-to-Rastrub refit list. The note was reworded. The figure (4) is unchanged.
- **F3 (Grigorovich displacement max 4,035): accepted.** Wikipedia gives "Full: 4,000 tons" and no source gives 4,035. Max set to 4000 and the note updated.
- **F4 (Grigorovich vls.cells citing Naval Technology): rejected as to the citation, accepted as to the note.** Naval Technology does state the figure: "eight-cell 3S-14E under-deck launcher". It never says "UKSK", but 3S-14 is the UKSK, so the citation stays. Added a note recording that KCHF ("1x8"), RussianShips and Naval Technology give one 8-cell module while Wikipedia gives "8 (2 x 4)".
- **F5 (Neustrashimy Kh-35 "4 x 4"): accepted.** Naval Technology says "two eight-cell launchers (16 missiles)". The note was reworded to quote it.
- **F6 (Neustrashimy status, Nov 2026 collision): already dealt with.** The status note already records the reported collision with Valentin Rykov during refuelling off Essex in November 2026, and the July 2026 Plymouth firing. No change.
- **F7 (Gorshkov fire_control note): accepted.** The note now records both views. The Wikipedia Gorshkov-class page gives a 150 km system with state testing completed in February 2019. The Wikipedia S-350 page gives 1.5-120 km against aircraft, with the naval 9M96E passing state tests in 2018 and the land S-350 in March 2019. area_sam_channels (16, low, estimate) is unchanged.
- **F8 (Ladny commissioning date): accepted, recorded as a discrepancy.** RussianShips.info gives 29.12.1980. The Wikipedia infobox gives 25 February 1982 and its text says 1981. All three are now in status.note, with RussianShips kept as primary.
