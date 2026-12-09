# Judge report: ru/weapons.airdefence.2.json

Audited 2026-12-08. The data file was not edited.

## Verdict

This file is well researched and carefully calibrated. It has 12 entries: the Gibka/Igla turret, five naval guns (AK-130, A-192M, A-190, AK-100, AK-176), five air-to-air missiles (R-77, R-27, R-73, R-37M, R-33) and the PK-10/PK-2/PK-16 decoy launchers. The validator reports 0 errors and 0 warnings (12 entries, 166 datums). I checked 64 simulation-critical figures against the cited pages and against independent pages I opened myself. 61 of them agree outright. The other 3 are minor issues: an Igla speed taken from Wikipedia whose m/s and Mach figures don't match each other, a Gibka target-speed limit borrowed from the 9M120-1 Ataka configuration, and R-33 warhead and length values that come from the export R-33E rather than the domestic R-33. I found no critical errors. All 30 citations I audited contain the figures attributed to them. Where sources disagree, the file records min/max ranges honestly. Its confidence labels are conservative, if anything: many figures are marked low even though two sources agree.

Web research note: the shared WebSearch budget ran out after the first query. I did all the verification with WebFetch on pages I chose: NavWeaps, Missilery.info, English and Russian Wikipedia, Naval Technology, RussianShips.info and The War Zone.

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| IGLA_GIBKA | range_km | 5.2 (5.2-6.5) | Igla 5.2, Igla-S 6.0, Verba 6.5 | https://en.wikipedia.org/wiki/9K38_Igla ; https://en.wikipedia.org/wiki/9K333_Verba | agree |
| IGLA_GIBKA | min_range_km | 0.5 | 0.5 | https://en.missilery.info/missile/gibka | agree |
| IGLA_GIBKA | max_altitude_m | 3500 (-4500) | 3.5 km Igla; 4.5 km Verba | missilery-gibka; Verba wiki | agree |
| IGLA_GIBKA | min_altitude_m | 10 | 0.01 km | missilery-gibka | agree |
| IGLA_GIBKA | reaction_time_s | 8 | up to 8 s | missilery-gibka | agree |
| IGLA_GIBKA | rounds_per_mount | 4 (4-8) | 4 or 8 (Missilery); up to 8 (ru.wiki); 4 tubes (Naval Tech); "2x6" (RussianShips) | missilery-gibka; https://ru.wikipedia.org/wiki/Гибка ; https://www.naval-technology.com/projects/buyan-class-corvettes/ ; https://russianships.info/eng/warships/project_21631.htm | agree (sources disagree; recorded) |
| IGLA_GIBKA | engagement_channels | 1 | one target at a time | missilery-gibka | agree |
| IGLA_GIBKA | ioc_year | 2006 | 2006 | missilery-gibka; ru.wiki | agree |
| IGLA_GIBKA | speed_mach | 1.9 | 570 m/s peak (about Mach 1.7 by arithmetic; Wikipedia text says ~1.9) | Igla wiki | minor disagree |
| IGLA_GIBKA | max_target_speed_ms | 400 | Igla 360 receding / 320 approaching; 400 is Igla-S, or the Gibka 9M120-1 configs | Igla wiki; missilery-gibka | minor disagree |
| IGLA_GIBKA | warhead_kg / weight / length / dia | 1.17 / 10.8 / 1.574 / 0.072 | 1.17 / 10.8 / 1.574 / 72 mm | Igla wiki | agree |
| AK130 | rate_of_fire per barrel | 40 (10-40) | 10-40 | http://www.navweaps.com/Weapons/WNRussian_51-70_ak130.php | agree |
| AK130 | rate_of_fire mount | 80 (20-90) | 2x40; Wikipedia "up to 90"; Naval Tech 20-35 | navweaps; https://en.wikipedia.org/wiki/AK-130 ; https://www.naval-technology.com/projects/sovremenny/ | agree |
| AK130 | muzzle_velocity_ms | 850 | 850 | navweaps | agree |
| AK130 | range_km | 23 | 23 km | navweaps; wiki | agree |
| AK130 | air / missile range | 15 / 8 | 15 / 8 km | navweaps; wiki | agree |
| AK130 | shell_weight_kg | 33.4 | 33.4 | navweaps | agree |
| AK130 | fuze miss distance | 8 (8-15) | 8 m missiles / 15 m aircraft | AK-130 wiki | agree |
| AK130 | ready_rounds | 180 (150-180) | 150-180 | navweaps | agree |
| AK130 | mount_weight_t / barrel life / IOC | 102 / 1500 / 1985 | 102 t / ~1500 / 1985 | navweaps | agree |
| A192 | rate_of_fire | 30 | up to 30 | https://ru.wikipedia.org/wiki/А-192 | agree |
| A192 | range / air range | 23 / 18 | 23 / 18 km | ru.wiki A-192 | agree |
| A192 | ready_rounds | 60 (22-60) | 22-60 | ru.wiki A-192 | agree |
| A192 | mount_weight_t | 24 (24-25) | 25 t (A-192), 24 t (A-192M) | ru.wiki A-192 | agree |
| A192 | ioc_year | 2018 (2018-2021) | R&D finished 2018, qualification 2021 | ru.wiki A-192 | agree |
| A190 | rate_of_fire | 80 | 80 | https://ru.wikipedia.org/wiki/А-190 ; https://en.wikipedia.org/wiki/AK-100_(naval_gun) | agree |
| A190 | range / altitude | 21 / 15000 | 21 km / 15 km | ru.wiki A-190 | agree |
| A190 | mount_weight / ready rounds | 15 t / 80 | 15 t / 80 | AK-100 wiki | agree |
| A190 | ioc_year | 1997 (-2012) | 1997; RN deliveries 2012 | AK-100 wiki; ru.wiki | agree |
| AK100 | rate / MV / range | 60 / 880 / 21 | 50-60 / 880 / 21 km | http://www.navweaps.com/Weapons/WNRussian_39-70_ak100.php | agree |
| AK100 | air / missile range | 10 / 5 | 10 / 5 km | navweaps | agree |
| AK100 | shell / mount weight / IOC | 15.6 / 35.5 / 1978 | 15.6 / 35.5 / 1978 | navweaps | agree |
| AK176 | rate_of_fire | 120 (30-150) | 30/60/120(-130); AK-176MA 150 | http://www.navweaps.com/Weapons/WNRussian_3-60_ak176.php ; https://www.naval-technology.com/projects/project-22800-karakurt-class-corvettes/ | agree |
| AK176 | burst / MV | 75 / 980 | 75 / 980 | navweaps | agree |
| AK176 | range_km | 15.7 (15-15.7) | 15.7 (NavWeaps, ru.wiki); 15.5 (en.wiki); 15 (Naval Tech) | navweaps; https://ru.wikipedia.org/wiki/АК-176 | agree |
| AK176 | eff. surface range | 12 (10-12) | 12 (ru.wiki), 10 (en.wiki) | ru.wiki; https://en.wikipedia.org/wiki/AK-176 | agree |
| AK176 | ceiling / shell | 11000 / 5.9 | 11 km / 5.9 kg | navweaps | agree |
| AK176 | ready_rounds | 152 (75-152) | 152 (wikis), 75 (NavWeaps) | as cited | agree |
| AK176 | mount weight | 11.2 (9-16.8) | 11.2 / 10.45 / 16.8 / <9 (MA) | as cited | agree |
| AK176 | rounds per missile kill | 25 | ~25 | navweaps; en.wiki | agree |
| R77 | range_km | 110 (80-110) | R-77 80, R-77-1 110 | https://en.missilery.info/missile/rvv-cd ; https://en.missilery.info/missile/r77 ; https://en.wikipedia.org/wiki/R-77 | agree |
| R77 | range_km_r77m | 190 (160-190) est | Wikipedia 190; TWZ "double", unconfirmed | wiki; twz | agree |
| R77 | min range / altitude | 0.3 / 20-25000 | 0.3 / 20 m-25 km | missilery | agree |
| R77 | speed / target g | 4 (4-4.5) / 12 | M4 (wiki), M4.5 (Missilery table) / 12 g | as cited | agree |
| R77 | warhead / weight / length / dia | 22.5 / 190 / 3.71 / 0.2 | 22.5 / 190 / 3.71 / 0.2 | missilery rvv-sd | agree |
| R27 | range_km (ER) | 100 (80-130) | ER 80 (table) / 130 (text); variant list handles R 58, T 57, ET 74 | https://en.missilery.info/missile/p27 | agree |
| R27 | warhead / weight / length / dia | 39 / 350 / 4.775 / 0.23-0.26 | 39 / 350 / 4,775 / 230-260 mm | missilery p27 | agree |
| R27 | target g / speed | 8 / 4.5 | 8 / M4.5 | missilery p27 | agree |
| R73 | range_km | 30 (20-40) | 20 RMD-1 / 40 RMD-2 (Missilery); ~30 / ~40 (wiki) | https://en.missilery.info/missile/r73 ; https://en.wikipedia.org/wiki/R-73_(missile) | agree |
| R73 | warhead / weight / length / dia | 7.4 / 105 / 2.9 / 0.17 | 7.4 / 105 / 2.90-2.93 / 165-170 mm | as cited | agree |
| R73 | speed / min range | 2.5 / 0.3 | M2.5 / 0.3 | wiki; missilery | agree |
| R37M | range_km | 300 (200-400) est | K-37M 300; RVV-BD 200; Janes 300-400 | https://en.missilery.info/missile/r37 ; https://en.wikipedia.org/wiki/R-37_(missile) | agree |
| R37M | min range / altitude / g | 3.7 / 15-25000 / 8 | 3.7 / 15 m-25 km / 8 | missilery r37 | agree |
| R37M | warhead / weight / length / dia | 60 / 510 / 4.06 / 0.38 | 60 / 510 / 4.06 / 0.38 | missilery; wiki | agree |
| R37M | speed / IOC | 6 (5-6) / 2014 (2014-2019) | Mach 6+ (~5 in text) / trials 2014, wiki 2019 | wiki; https://www.twz.com/36899/russian-air-to-air-missile-tests-signal-potential-new-capabilities-for-flanker-and-felon | agree |
| R33 | range_km | 120 (110-160) | 120; R-33S/E 160; TWZ 68 mi | https://en.missilery.info/missile/r33 ; https://en.wikipedia.org/wiki/R-33_(missile) | agree |
| R33 | warhead_kg | 47 (47-55) | R-33 55, R-33E 47 | missilery r33 | minor disagree (export value used) |
| R33 | length_m | 4.15 (4.14-4.25) | R-33 4.25, R-33E 4.15 | missilery r33 | minor disagree (export value used) |
| R33 | weight / dia / speed / IOC | 490 / 0.38 / 4.5 / 1981 | 490-491 / 0.38 / M4.5 / 1981 | missilery r33 | agree |
| PK10 | calibre / tubes | 120 / 10 | 120 mm / 10 | https://ru.wikipedia.org/wiki/ПК-10 | agree |
| PK10 | range_km | 0.05 (0.02-0.07) | 20-70 m | ru.wiki PK-10 | agree |
| PK10 | launcher weight / IOC | 336 / 1984-85 | 336 kg / 1984 (1985 in lead) | ru.wiki PK-10 | agree |
| PK10 | Buyan fit | 2 x PK-10 | two PK-10 (Naval Tech); 2 x KT-216 "?" (RussianShips) | navaltech-buyan; russianships-21631 | agree |
| PK2 | Project 956 rockets | 200 | 200 rockets total | navtech-sovremenny | agree |

## Citation audit (30 citations opened)

All passed. Every page I opened contains the figure the file attributes to it: navweaps-ak130, navweaps-ak100, navweaps-ak176, missilery-gibka, missilery-r77, missilery-rvv-sd, missilery-r27, missilery-r73, missilery-r37, missilery-r33, wiki-ru-gibka, wiki-ru-a192, wiki-ru-a190, wiki-ru-pk10, wiki-ru-ak176, wiki-ak176, wiki-ak100-naval-gun, wiki-ak130, wiki-r77, wiki-r37, wiki-r33, wiki-r73, wiki-9k38-igla, wiki-9k333-verba, navaltech-buyan, navaltech-karakurt, navtech-sovremenny, russianships-21631 and twz-r37m-su35-tests-2020. Two small caveats:
- The Missilery Gibka page gives the 400 m/s target-speed limit for the 9M120-1 configurations, not for Igla rounds. The file cites it for the Igla mount.
- For R-37M service entry, the Missilery sidebar gives 2012. The file cites Missilery's 2014 trials/production date, which is also on the page, so this is acceptable.

## Calibration

- Confidence labels are deserved, and mostly conservative. Gun figures that both NavWeaps and Wikipedia confirm are correctly marked high or medium. Wikipedia-only figures for the A-192 and A-190 are correctly marked low.
- estimate=true is set appropriately on missile kinematic ranges and speeds.
- Source disagreements are recorded as min/max and explained in the notes: Gibka 4/8/12 rounds, AK-176 mount weight, R-27ER 80/130 km, R-37M 200-400 km.

## Findings

1. **Minor**, RU_SAM_IGLA_GIBKA.speed_mach. The value is 1.9, but the cited 570 m/s works out to about Mach 1.7 at sea level. Wikipedia's "about Mach 1.9" is internally inconsistent. Suggested correction: value 1.7, max 2.3 (800 m/s peak in Wikipedia's comparison chart), with a note on the discrepancy. Source: https://en.wikipedia.org/wiki/9K38_Igla
2. **Minor**, RU_SAM_IGLA_GIBKA.max_target_speed_ms. The value is 400 m/s, but Missilery ties 400 m/s to the 9M120-1 configurations. For the modelled 9M39 Igla, Wikipedia gives 360 m/s receding and 320 m/s approaching; 400/320 is the Igla-S. Suggested correction: value 360, max 400 (Igla-S), with a note. Sources: https://en.wikipedia.org/wiki/9K38_Igla ; https://en.missilery.info/missile/gibka
3. **Minor**, RU_AAM_R33.warhead_kg and length_m. The headline values, 47 kg and 4.15 m, are the export R-33E figures. Russian MiG-31s carry the domestic R-33/R-33S, which Missilery lists at 55 kg and 4.25 m. Both are already in min/max, so this is only about which value is the headline. Source: https://en.missilery.info/missile/r33

No critical or major issues were found. Nothing is fabricated or misidentified, and no system in the file is wrongly described.

## Resolution

Applied 2026-12-08. I re-opened en.wikipedia.org/wiki/9K38_Igla and en.missilery.info/missile/gibka and /missile/r33 with WebFetch.

1. **RU_SAM_IGLA_GIBKA.speed_mach: accepted.** Wikipedia's infobox gives 570 m/s next to "about Mach 1.9", but 570 m/s is about Mach 1.7. Its comparison table gives the Igla 600 m/s average and 800 m/s peak. The value is now 1.7, min 1.5 (Verba 500 m/s), max 2.3 (800 m/s). Confidence stays low and estimate is true. The note explains the inconsistency in the source.
2. **RU_SAM_IGLA_GIBKA.max_target_speed_ms: accepted.** Missilery's 400 m/s figure is stated for the 9M120-1 configurations. The Wikipedia table gives Igla 360 m/s receding and 320 m/s approaching, and Igla-S 400 m/s receding. The value is now 360, min 320, max 400. Wikipedia is now the primary source, and the note says which variant each figure applies to.
3. **RU_AAM_R33.warhead_kg / length_m: accepted.** The Missilery variant table lists R-33 55 kg / 4250 mm and R-33E 47 kg / 4150 mm. The headline values are now 55 kg and 4.25 m. The export figures, plus Wikipedia's 4.14 m, are kept as the minimums.

The validator reports 0 errors and 0 warnings (12 entries, 166 datums).
