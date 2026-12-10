# Judge report: ru/visual.2.json

Judge: independent audit, 2026-12-08. File: `data/navaldb/ru/visual.2.json` (13 visual entries, no datums). Validator: 0 errors, 0 warnings.

Research notes: one WebSearch call was attempted and refused because the shared search budget for this run was used up. Every check below was made by opening pages directly with WebFetch: Wikipedia, KCHF.ru, RussianShips.info, Naval Technology, Ship Technology, Naval Encyclopedia, Covert Shores (hisutton.com), RUSI, FAS, The Aviationist, PortNews and www1.ru. All the cited pages I tried to open loaded. I did not open the two Army Recognition Odintsovo pages, the Army Recognition 11711 page, the Covert Shores 2018 submarine-forces page or the Naval Technology Akula and Buyan pages.

## Verdict

This is a careful, honestly sourced visual file. Every dimension I checked independently agrees with at least one good source, and in most cases with the cited source. That covers the Buyan-M, Karakurt, Nanuchka III, Tarantul III, Grisha V, Ropucha, Ivan Gren, Project 23130, Yasen, Yasen-M, Oscar II, Akula and Sierra II. These also check out:

- weapon fits and counts (8-cell UKSK, 24 Granit tubes in 12 hatch pairs at about 40 degrees, Sierra II 6 x 533 mm)
- weapon positions that are stated in text sources
- board numbers (Buyan-M and Ropucha lists, Ivan Gren 135/010, Pyotr Morgunov 117/017, Grisha Muromets 064)
- camouflage claims (Covert Shores, both articles)

The `sourcing_note` fields are unusually frank about what was observed and what was inferred. I found no critical errors and no major errors. The minor problems are:

- one entry lists itself as its own look-alike
- several places where credible sources disagree, but the file gives only one figure (Akula beam, Nanuchka beam and draft, Ivan Gren draft, Yasen-M torpedo-tube count)
- three statements credited to a source that does not actually say them (Zircon per cell to RUSI, Yasen-M hull construction to Covert Shores, Zircon for Oscar)
- one unverified detail (Ivan Gren's 16 t crane)

Score: 8.5/10.

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| RU_FSG_BUYANM | length / beam / draft / full disp. | 74.1 m / 11 m / 2.6 m / 949 t | 74.1 / 11 / 2.6 / 949 t | https://en.wikipedia.org/wiki/Buyan-M-class_corvette ; https://kchf.ru/eng/ship/warfarecorvettes/grayvoron.htm | agree |
| RU_FSG_BUYANM | weapons | A-190-01 100 mm, 2 Gibka, 8-cell 3S14, 1 Duet, 2 MTPU | same | Wikipedia; KCHF Grayvoron; https://russianships.info/eng/warships/project_21631.htm | agree |
| RU_FSG_BUYANM | Gibka position | forward of bridge (per photo caption) | the Wikipedia Serpukhov caption places the A-190 and Gibka-R forward of the bridge; no text source gives anything more | Wikipedia | agree (single weak source, honestly flagged) |
| RU_FSG_BUYANM | propulsion | 2 pump-jets; MTU, then CHD622V20, then Kolomna | 2 waterjets; MTU 631-635, CHD622V20 636-639, Kolomna 16D49 640-642 | Wikipedia; KCHF | agree |
| RU_FSG_BUYANM | sensors | 5P-26 Pozitiv-M, MR-231, Laska, 2 KT-216 | 5P-26 Pozitiv, MR-231, 5P-10-03 Laska, PK-10 with 2 KT-216 | KCHF Grayvoron | agree |
| RU_FSG_BUYANM | board numbers | 652, 653, 651, 562, 563, 575, 595, 555, 609, 626, 630, 600 | identical | https://russianships.info/eng/warships/project_21631.htm | agree |
| RU_FSG_BUYANM | dark-ends camouflage | Grayvoron 600, Vyshny Volochyok 609, Ingushetiya 630 (2023) | same (9 Jul 2023 update) | https://hisutton.com/Russian-Navy-Deceptive-Camouflage.html | agree |
| RU_FSG_BUYANM | ModelWarships paint advice | Baltic Fleet grey, Russian deck red, Cavalry Brown underwater | WEM Baltic Fleet Grey M20, Deck Red M13, Vallejo 982 Cavalry Brown | https://www.modelwarships.com/reviews/ships/ru/misc/BuyanMClass-700-YG-ab/index.htm | agree |
| RU_FSG_KARAKURT | length / beam / draft / displacement | 67 / 11 / 3.3 m; about 800 t std / 870 t full | 67 / 11 / 3.3; 800 std / 870 full | https://www.kchf.ru/eng/ship/warfarecorvettes/amur.htm ; https://en.wikipedia.org/wiki/Karakurt-class_corvette | agree |
| RU_FSG_KARAKURT | propellers | three fixed-pitch propellers, bow thruster | 3 FPP, 3 shafts, 1 bow thruster | KCHF Amur | agree |
| RU_FSG_KARAKURT | aft weapon | 2 AK-630M on Mytishchi and Sovetsk; Pantsir-M (8 tubes, 2 x 6 30 mm) from Odintsovo | same; Odintsovo entered service with Pantsir-M Nov 2020 | Wikipedia; KCHF Amur | agree |
| RU_FSG_KARAKURT | mast | integrated mast with 4 phased-array panels | same | KCHF Amur; Wikipedia | agree |
| RU_FSG_KARAKURT | gun / Sfera-2 | AK-176MA in faceted turret; Sfera-2 | AK-176MA in a turret "designed to deflect electromagnetic waves"; Sfera-2 optronic station | https://www.naval-technology.com/projects/project-22800-karakurt-class-corvettes/ | agree |
| RU_FSG_KARAKURT | dazzle | Mytishchi: black bow with white rectangles, chevron/checker stern, finer checker aft, two wavy bands; Burya: bow scheme | same; Burya has no wavy lines | https://www.hisutton.com/Russian-Dazzle-Camo.html | agree |
| RU_FSG_NANUCHKA | length | 59.3 m | 59.3 m | https://naval-encyclopedia.com/cold-war/ussr/nanuchka-class-corvette.php ; https://en.wikipedia.org/wiki/Nanuchka-class_corvette | agree |
| RU_FSG_NANUCHKA | beam | 11.8 m | 11.8 m (Naval Encyclopedia) vs 12.6 m (Wikipedia) | as above | partly agree (disagreement not recorded) |
| RU_FSG_NANUCHKA | draft | 2.7 m | 2.7 m (Wikipedia) vs 3.08 m (Naval Encyclopedia) | as above | partly agree |
| RU_FSG_NANUCHKA | weapons and layout | Osa-M in A position; 2 triple KT-120 (6 P-120); AK-176 aft; AK-630M on aft superstructure | same; AK-176 in aft "B" position | Naval Encyclopedia; Wikipedia | agree |
| RU_FSG_NANUCHKA | sensors | DO-1 radome on wheelhouse roof (Titanit); four-legged truss mast; MR-123 moved forward | same | Naval Encyclopedia | agree |
| RU_PCG_TARANTUL | dimensions | 56 m, 10.2-10.5 m, 2.5 m, about 490-550 t | 56.1 x 10.2 x 2.5 m, 493 t full (KCHF); 10.5 m beam, 540 t (Wikipedia) | https://www.kchf.ru/eng/ship/warfarecorvettes/r60.htm ; https://en.wikipedia.org/wiki/Tarantul-class_corvette | agree (range recorded) |
| RU_PCG_TARANTUL | Moskit | 4 in 2 twin KT-152, fixed elevation, angled, blast deflectors | 2 x 2 KT-152; fixed in elevation, axes angled from the centreline, fire deflectors | KCHF R-60; https://naval-encyclopedia.com/cold-war/ussr/tarantul-class-corvette.php | agree |
| RU_PCG_TARANTUL | CIWS | 2 AK-630M; R-60 has 2 Palash (2005); one boat Kashtan | KCHF: 2 x Palash replaced 2 AK-630M in 2005; Wikipedia says "a Palash" | KCHF R-60; Wikipedia | agree (follows KCHF) |
| RU_PCG_TARANTUL | propulsion / speed | M-15A gas turbine + diesel per shaft, about 41-42 kn | 2 x M-15A (M-510 diesel + M-70 GT), 41 kn; Wikipedia 42 kn | KCHF R-60; Wikipedia | agree |
| RU_PCG_TARANTUL | Pacific Fleet survivors | 10 | Pacific 10, Baltic 4, Black Sea 2 (all Tarantul types) | Wikipedia | agree |
| RU_FF_GRISHA | dimensions | 71.1 x 10.15 x 3.7 m, 1,055 t | 71.07 x 10.15 x 3.71 m, 1,055 t full | https://www.kchf.ru/eng/ship/aswcorvettes/suzdaletc.htm | agree |
| RU_FF_GRISHA | weapons | Osa-MA, 1 RBU-6000, 2 x 2 533 mm TT, AK-630M, AK-176 | same | KCHF Suzdalets; https://naval-encyclopedia.com/cold-war/ussr/grisha-class-corvettes.php | agree |
| RU_FF_GRISHA | variant naming | 1124M = Grisha V (Russian refs), Grisha III in English Wikipedia | KCHF: 1124M Grisha V with AK-176; Wikipedia lists Muromets and Suzdalets under Grisha III | KCHF; https://en.wikipedia.org/wiki/Grisha-class_corvette | agree (the file explains the conflict correctly) |
| RU_FF_GRISHA | masts / Fregat-MA | square-section foremast, tripod mainmast; Fregat-MA on 1124MU | same | Naval Encyclopedia | agree |
| RU_FF_GRISHA | Muromets 064 false bow | June 2023 | "reportedly dated June 16", 064 | hisutton deceptive camo | agree |
| RU_LST_ROPUCHA | dimensions | 112.5-112.6 m, 15 m, about 4 m, 4,012 t | 112.55-112.63 m, 15 m, 4.05 m, 4,012 t (RussianShips); 3.7 m, 4,080 t (Wikipedia) | https://russianships.info/eng/warships/project_775.htm ; https://en.wikipedia.org/wiki/Ropucha-class_landing_ship | agree |
| RU_LST_ROPUCHA | armament by variant | 775 and 775/II: 2 x 2 57 mm; 775/III: AK-176M + 2 AK-630M; 2 Grad-M | same | RussianShips 775 | agree |
| RU_LST_ROPUCHA | radars | MR-302 Rubka; Pozitiv-E on 775/III | same | RussianShips 775 | agree |
| RU_LST_ROPUCHA | pennants | 027, 031, 016, 012, 066, 055, 077, 110, 130, 102, 156, 151 | identical | Wikipedia; RussianShips 775 | agree |
| RU_LST_GREN | length / beam / displacement | 135 m (120-145), 16.5 m, 6,000-6,600 t | 135 m (Wikipedia), 120 m (Naval Technology), 145? m (RussianShips); 16.5 m; 6,600 t (Wikipedia, Naval Technology), 6,000 t (RussianShips) | https://en.wikipedia.org/wiki/Ivan_Gren-class_landing_ship ; https://www.naval-technology.com/projects/project-11711-ivan-gren-class-landing-ships/ ; https://russianships.info/eng/warships/project_11711.htm | agree |
| RU_LST_GREN | draft | about 3.8 m | 3.8 m (Naval Technology) vs 6.1 m (RussianShips) | as above | partly agree (disagreement not recorded) |
| RU_LST_GREN | guns | 1 Duet + 2 AK-630M + 2 MTPU; Ivan Gren extra 2 x 2 2M-3M | same | RussianShips 11711 | agree |
| RU_LST_GREN | aviation | landing spot at stern up to 12 t; hangar for 2 Ka-29 | 12 t spot, hangar (Naval Technology); 2 Ka-27/29 (Wikipedia) | as above | agree |
| RU_LST_GREN | board numbers | 135 (later 010); 117 (later 017) | same | RussianShips 11711 | agree |
| RU_LST_GREN | follow-on ships | about 160 m | 160 m, up to 9,240 t, single superstructure | Wikipedia | agree |
| RU_AOR_KALININGRADNEFT (Pr.23130) | dimensions | 130 x 21.5 x 7 m; 9,000 dwt; 14,000 t | 130.15 x 21.5 x 7 m; 9,000 dwt; 14,000 t | https://en.wikipedia.org/wiki/Project_23130_replenishment_oiler ; https://russianships.info/eng/support/project_23130.htm | agree |
| RU_AOR_KALININGRADNEFT | shaft / ice class | single shaft, bow thruster; Arc 4 double hull | single shaft, Arc 4 (Ship Technology); double hull, Arc 4 (Wikipedia) | https://www.ship-technology.com/?p=10607 | agree |
| RU_AOR_KALININGRADNEFT | RAS to 3 ships / Ka-27PS trials | yes | liquid cargo to 3 ships at once; Ka-27PS cargo trials early 2019 | https://en.portnews.ru/news/282385 ; https://en.wikipedia.org/wiki/Russian_replenishment_oiler_Academic_Pashin | agree |
| RU_SSGN_YASENM | length shortening | 9-12 m shorter, about 130 m | about 9 m (RUSI); 10-12 m (Covert Shores); 139.2 vs 130 m (Wikipedia) | https://rusi.org/explore-our-research/publications/rusi-defence-systems/the-yasen-m-and-the-future-of-russian-submarine-forces ; https://hisutton.com/Pr885_Severodvinsk_Class.html ; https://en.wikipedia.org/wiki/Yasen-class_submarine | agree |
| RU_SSGN_YASENM | VLS | 8 tubes, about 10 m x 2 m, 5 Kalibr or 4 Oniks/Zircon | 8 cells about 10 m x 2 m, 5 Kalibr or 4 Oniks (RUSI); 4 Zircon (Wikipedia, not RUSI) | RUSI; Wikipedia | agree on figures; citation partly wrong |
| RU_SSGN_YASENM | flank array removed; sail slightly longer | yes | yes | RUSI; Covert Shores | agree |
| RU_SSGN_YASENM | torpedo tubes | "fewer than on Severodvinsk" | Wikipedia: Yasen 10, Yasen-M 8; RUSI: ten 533 mm | as above | disputed |
| RU_SSGN_YASEN | length / beam | 139 m, 13 m | 139.2 m, 13 m | Wikipedia | agree |
| RU_SSGN_YASEN | tubes, CM launchers, hull, masts | 10 TT angled outboard; 6 external CM (4 forward, 2 aft); single hull amidships, double aft; penetrating masts | identical | Covert Shores Pr885 | agree |
| RU_SSGN_OSCAR | length / beam / draft | 154-155 m, 18.2 m, 9 m | 154 m (155 m in the Wikipedia infobox and Naval Technology), 18.2 m, 9 m | https://nuke.fas.org/guide/russia/theater/949.htm ; https://en.wikipedia.org/wiki/Oscar-class_submarine ; https://www.naval-technology.com/projects/oscar-submarine/ | agree |
| RU_SSGN_OSCAR | Granit tubes | 24, 2 rows of 12 at about 40 degrees between the hulls; 6 hatches per side | identical; 3.5 m hull gap | FAS 949 | agree |
| RU_SSGN_OSCAR | propellers | twin seven-bladed | 2 props (FAS table); seven blades on Oscar II (Wikipedia) | FAS; Wikipedia | agree |
| RU_SSGN_OSCAR | fin details | bulge at top, side doors hinged at bottom, open and enclosed bridges, ice cover, retracting bow planes | all present | Wikipedia; Naval Technology | agree |
| RU_SSN_AKULA | length | 110.3 m (I/Improved), 113.3 m (II/III) | same | https://en.wikipedia.org/wiki/Akula-class_submarine | agree |
| RU_SSN_AKULA | beam | 13.6 m | 13.6 m for II/III only; 15.4 m for I/Improved (Wikipedia) | Wikipedia | partly agree |
| RU_SSN_AKULA | tubes / propeller / SOKS / scoops / Gepard | 4 x 533 + 4 x 650; one 7-blade propeller; SOKS on all Improved except Leopard; long scoops before Bratsk; Gepard enlarged sail and different dispenser | identical | Wikipedia | agree |
| RU_SSN_SIERRA | length / beam | 110-110.6 m; 12.3-14.2 m | 110.62 m, 12.28 m (RussianShips); 110 m, 14.2 m (Wikipedia) | http://russianships.info/eng/submarines/project_945.htm ; https://en.wikipedia.org/wiki/Sierra-class_submarine | agree (range recorded) |
| RU_SSN_SIERRA | tubes / sonar | 6 x 533 mm; Skat-3, MGK-540M on Pskov | 6 x 533 mm (no 650 mm on 945A); Kizhuch-945M on K-336 Pskov | RussianShips 945 | agree |
| RU_SSN_SIERRA | sail / escape pods / sensor | sail 5 m longer, flat front; masts offset to starboard; 2 escape pods; 10-point sensor | identical | Wikipedia | agree |
| RU_SSN_SIERRA | status | both largely laid up / in reserve | 2024 TASS report: both docked at Nerpa awaiting modernisation; Nizhny Novgorod listed "reserve/minimally active" | Wikipedia | agree |
| (paint, all) | www1.ru paint claim | matte grey over epoxy primer, polyurethane finish; "sharovaya" grey | matte "spherical" grey in all shades; 3-layer epoxy primer / epoxy enamel / polyurethane; no specification. The article uses "sharovy" only as a possible origin of the name. | https://www1.ru/en/articles/2025/07/19/maskirovka-i-desevizna-eksperty-amurskogo-sudostroitelnogo-zavoda-obieiasnili-pocemu-voennye-korabl.html | agree |
| (paint, subs) | Kazan missing tiles, Havana, June 2024 | yes | yes | https://theaviationist.com/2024/06/19/submarines-missing-tiles/ | agree |

## Citation audit

I opened 22 cited sources. Every one loaded, and every one supports what the file credits to it, with four exceptions:

1. **rusi-yasen-m-2021 (Yasen-M VLS).** The file says each tube holds "4 Oniks/Zircon per RUSI". RUSI gives 5 Kalibr or 4 Oniks and says Zircon is being "incorporated". It does not give a number of Zircon per cell. The figure of 4 Zircon comes from Wikipedia. *Minor.*
2. **hisutton-pr885 (Yasen-M hull).** The Yasen-M entry says its hull is single-hull amidships and double-hull aft. Covert Shores says this only of Pr.885 Severodvinsk and states nothing about Yasen-M hull construction. *Minor.*
3. **wiki-oscar-class / navaltech-oscar (Oscar modernisation).** The file says Oscars were to take "Kalibr/Oniks/Zircon". Wikipedia says 72 Kalibr or Oniks and does not mention Zircon. *Minor.*
4. **navaltech-ivan-gren / RussianShips / Wikipedia (Ivan Gren crane).** None of these pages mentions a 16 t crane. The figure may come from the Army Recognition page, which I did not open. Treat it as unverified. *Minor.*

These citations were confirmed:

- Wikipedia: Buyan-M caption, Karakurt, Ropucha, Ivan Gren, 23130, Akula, Sierra, Oscar
- KCHF: Grayvoron, Amur, R-60, Suzdalets
- RussianShips: 21631, 775, 11711, 945
- Covert Shores: both camouflage articles, Pr885
- FAS 949
- Naval Technology: Karakurt, Ivan Gren
- Naval Encyclopedia: Nanuchka, Tarantul, Grisha
- Ship Technology 23130
- PortNews RAS
- The Aviationist
- www1.ru
- ModelWarships

## Findings

1. **RU_AOR_KALININGRADNEFT, confusable_with (minor).** The only look-alike listed is the entry's own id, RU_AOR_KALININGRADNEFT, while the text describes the Boris Chilikin class (Project 1559V). The roster has no separate Boris Chilikin id. Either drop this item or use a new id such as RU_AOR_BORIS_CHILIKIN. The roster's mixed label "Boris Chilikin / Project 23130" is correctly flagged in the sourcing_note and should be split at roster level. Evidence that 23130 is a distinct class: https://en.wikipedia.org/wiki/Project_23130_replenishment_oiler
2. **RU_SSN_AKULA, key_proportions beam (minor).** The file gives a single beam of 13.6 m. Wikipedia gives 15.4 m for Akula I and Improved Akula and 13.6 m for Akula II and III. Record both values by variant (https://en.wikipedia.org/wiki/Akula-class_submarine).
3. **RU_FSG_NANUCHKA, beam and draft (minor).** Wikipedia gives a beam of 12.6 m against the file's 11.8 m. Naval Encyclopedia gives a draft of 3.08 m against the file's 2.7 m. Record the ranges: https://en.wikipedia.org/wiki/Nanuchka-class_corvette ; https://naval-encyclopedia.com/cold-war/ussr/nanuchka-class-corvette.php
4. **RU_SSGN_YASENM, weapons_layout torpedo tubes (minor).** The file says only "fewer than on Severodvinsk". Wikipedia gives 8 tubes for Yasen-M against 10 for Yasen, but RUSI gives ten 533 mm tubes in its Yasen-M article. State the 8-10 disagreement explicitly. Also move the Zircon-per-cell figure from RUSI to Wikipedia (https://en.wikipedia.org/wiki/Yasen-class_submarine).
5. **RU_SSGN_YASENM, hull (minor).** The single/double-hull description is Covert Shores' account of Severodvinsk. Label it as inferred for Yasen-M (https://hisutton.com/Pr885_Severodvinsk_Class.html).
6. **RU_LST_GREN, draft and crane (minor).** Sources disagree on draft: 3.8 m (Naval Technology) against 6.1 m (RussianShips). Record both: https://russianships.info/eng/warships/project_11711.htm. The 16 t crane is not supported by any page I opened. Either cite the page that states it or mark it unverified.
7. **RU_SSGN_OSCAR, weapons_layout (minor).** The cited page does not include Zircon in the planned 949AM missile set. It says up to 72 Kalibr or Oniks (https://en.wikipedia.org/wiki/Oscar-class_submarine).
8. **Paint note wording (minor).** The www1.ru article mentions "sharovy" only as a possible origin of the name of the matte "spherical" grey. It does not name a shade "sharovaya grey". The substance is fine, but the wording overstates what the source says.

There are no critical or major findings. Weapon fits, cell and tube counts, launcher positions and board numbers all check out.

## Resolution

Fix pass, 2026-12-08. I checked every finding against the pages themselves with WebFetch and one WebSearch. The validator reports 0 errors and 0 warnings after the changes.

1. **RU_AOR_KALININGRADNEFT confusable_with: accepted.** I removed the entry that pointed to itself. Its Boris Chilikin (Project 1559V) comparison text now sits in the sourcing_note. I did not invent a new RU_AOR_BORIS_CHILIKIN id, because the roster has no such id. The roster label should be split at roster level.
2. **RU_SSN_AKULA beam: accepted.** key_proportions now gives the beam by variant: 15.4 m for Akula I and Improved Akula, 13.6 m for Akula II and III. Both figures are confirmed on Wikipedia.
3. **RU_FSG_NANUCHKA beam and draft: recorded as a range.**
   - Beam: Naval Encyclopedia gives 12.6 m for the baseline Project 1234 and says the beam of Nanuchka III (1234.1) "was reduced to 11.8 m". The file's 11.8 m for Nanuchka III therefore stands. The 12.6 m in Wikipedia is the Nanuchka I figure, and the note now says so.
   - Draft: changed to 2.7-3.08 m. 2.7 m is the baseline figure in Wikipedia and Naval Encyclopedia. 3.08 m is the Nanuchka III average waterline figure in Naval Encyclopedia.
4. **RU_SSGN_YASENM torpedo tubes and Zircon citation: recorded as a range, citation fixed.**
   - Tubes: the file now states the disagreement. The Wikipedia infobox gives 8 x 533 mm for Yasen-M against 10 for Yasen. RUSI gives ten 533 mm tubes for both.
   - Zircon: the figure of 4 Zircon per cell is now credited to Wikipedia. RUSI says only that Zircon will be incorporated. I added the source wiki-yasen-class.
5. **RU_SSGN_YASENM hull: accepted.** I re-checked Covert Shores: it describes single-hull construction amidships and a double hull aft for Pr.885 only. The Yasen-M hull text is now labelled as inferred from Severodvinsk.
6. **RU_LST_GREN draft and crane.**
   - **Draft: recorded as a range.** Naval Technology gives 3.8 m and RussianShips gives 6.1 m; I re-checked both. The silhouette and sourcing_note now carry both figures. The word "beaching" was removed, because no source says that.
   - **Crane: kept, as a weak single source.** Naval Technology and RussianShips do not mention a crane; I re-checked both. A WebSearch result quotes GlobalSecurity's Project 11711 page saying the auxiliary loading method is "a crane (16 t) through the cargo hatch". Fetching the page itself returned HTTP 403, so I saw the figure only in the search result. I kept the crane, credited it to GlobalSecurity with that caveat, and added the source globalsecurity-11711.
7. **RU_SSGN_OSCAR Zircon: accepted.** I re-checked Wikipedia: it says up to 72 Kalibr or Oniks and does not mention Zircon. I removed Zircon from the planned 949AM missile load.
8. **Paint wording: accepted in part.** I re-checked www1.ru. The article does use the name "spherical" (Russian *sharovaya*) for the matte grey, and gives "sharovy" (a grey-smoky shade) as one possible origin of the name. It does not give a shade specification. In all 7 entries that had the old wording, the paint text now reads "the matte 'spherical' grey, Russian 'sharovaya', per www1.ru; the article gives no shade specification" instead of the old phrase "sharovaya grey".
