# Judge report: ru/weapons.asw.2.json

Audited 2026-12-08 by an independent judge. File: `/Users/tje/newwarship/data/navaldb/ru/weapons.asw.2.json` (7 entries, 159 datums). Validator: `node scripts/navaldb-validate.mjs` reports 0 errors and 0 warnings.

Web access: WebFetch worked throughout. The shared WebSearch budget was already used up on the first search call, so every check below was made by opening pages directly with WebFetch: the cited pages, plus independent pages (Naval Technology, Russian and English Wikipedia articles the file does not cite for that figure, and RussianShips.info).

## Verdict

This is a careful, honest file. Every simulation-critical figure I re-derived matched what I found: 91RE1/91RE2 range, speed, mass and length; Rastrub-B range, speed, altitude and torpedo data; RBU-6000, RBU-1000 and Udav-1M range, depth, barrels and calibre; mine and sonobuoy data. The file records source conflicts openly as min/max, for example Rastrub range 55 vs 90 km and the APR-3 vs MPT-1UM payload split. Nulls are used where nothing public exists, such as modern buoy detection range and RGB-41/48. The weaknesses are mostly calibration:
- Several `high` labels rest on one B source plus Wikipedia.
- Two datums break the rule that C-only datums are at most `low`.
- Same-site sources are rated B and C inconsistently.
- One citation does not state the figure attributed to it: Rastrub minimum range (Missilery says 6 km, not 5).

The one material problem is the family headline `warhead_kg` of 1,100 kg for the mine entry. It comes from an unfootnoted Russian Wikipedia infobox that gives a 1,100 kg TNT-equivalent charge for a mine that weighs 960 kg in total. As a headline value it is not credible. No critical errors were found.

## Figures independently checked

| Entry | Field | File value | Judge value | Source URL | Result |
|---|---|---|---|---|---|
| RU_ASW_91R | range_km | 50 (35-50) | 91RE1 5-50 km (35 km from 150 m depth); 91RE2 40 km | https://en.missilery.info/missile/91re ; https://ru.wikipedia.org/wiki/Калибр_(крылатая_ракета) | agree |
| RU_ASW_91R | min_range_km | 5 | 5 km | https://en.missilery.info/missile/91re | agree |
| RU_ASW_91R | speed_mach | 2.5 (2-2.5) | 91RE1 M2.5; 91RE2 M2.0 | https://en.missilery.info/missile/91re | agree |
| RU_ASW_91R | launch_weight_kg | 2100 (1200-2100) | 2,100 / 1,200 kg | https://en.missilery.info/missile/91re | agree |
| RU_ASW_91R | length_m | 7.65 (6.2-7.65) | 7.65 / 6.20 m | https://ru.wikipedia.org/wiki/Калибр_(крылатая_ракета) | agree |
| RU_ASW_91R | diameter_m | 0.533 | 533 mm | https://en.missilery.info/missile/91re | agree |
| RU_ASW_91R | launch_depth_m | 150 (20-150) | 20-150 m | https://en.missilery.info/missile/91re | agree |
| RU_ASW_91R | launch_preparation_s | 10 | 10 s | https://en.missilery.info/missile/91re | agree |
| RU_ASW_91R | warhead_kg | 74 (60-74) | APR-3ME 74 kg; MPT-1UME "BC" 60 kg | https://en.missilery.info/missile/apr3 ; https://en.missilery.info/missile/91re | agree |
| RU_ASW_91R | payload_details APR-3ME weight / speed | 475 kg / 130 km/h | 475 kg / up to 130 km/h | https://en.missilery.info/missile/apr3 | agree |
| RU_ASW_91R | payload split (which round carries which) | disagreement recorded | en-wiki: 91R1 APR-3M, 91RT MPT-UM; ru-wiki: 91RE1 MPT-1UME, 91RTE2 APR-3ME; Missilery: either payload on both | https://en.wikipedia.org/wiki/3M-54_Kalibr | agree (conflict correctly recorded) |
| RU_ASW_91R | carried_by: Shaposhnikov (1155M) | carries Otvet via 16 x 3S14 cells | 16 UKSK cells incl. Otvet; Otvet fired Dec 2021 per TASS | https://en.wikipedia.org/wiki/Russian_destroyer_Marshal_Shaposhnikov ; https://russianships.info/eng/warships/project_1155.htm | agree |
| RU_ASW_91R | ioc / Kasatonov trials | 2020 (2000-2021) | Otvet state trials finished Nov 2020 (TASS via Wikipedia) | https://en.wikipedia.org/wiki/Russian_frigate_Admiral_Kasatonov | agree |
| RU_ASW_RASTRUB | range_km | 55 (55-90) | Missilery 6-55 km; ru-wiki max 90 km; en-wiki 5-90 km ASW | https://en.missilery.info/missile/rastrub ; https://ru.wikipedia.org/wiki/Метель_(ракетный_комплекс) | agree |
| RU_ASW_RASTRUB | min_range_km | 5 (5-10) | ru-wiki 5 km (sub) / 10 km (ship); Missilery 6 km | same as above | agree on value; citation issue (see findings) |
| RU_ASW_RASTRUB | speed_mach | 0.95 | M0.95 (Missilery); 290 m/s (ru-wiki) | https://en.missilery.info/missile/rastrub | agree |
| RU_ASW_RASTRUB | cruise / terminal alt | 400 / 15 m | 400 m ASW, 15 m anti-ship | https://en.missilery.info/missile/rastrub | agree |
| RU_ASW_RASTRUB | launch_weight_kg | 3930 (3930-4000) | ~4,000 kg (Missilery); 3,930 kg (en-wiki family) | https://en.missilery.info/missile/rastrub ; https://en.wikipedia.org/wiki/Metel_Anti-Ship_Complex | agree |
| RU_ASW_RASTRUB | length / diameter | 7.2 m / 0.574 m | 7.2 m / 574 mm | https://en.missilery.info/missile/rastrub | agree |
| RU_ASW_RASTRUB | warhead_kg | 185 | 185 kg | https://en.missilery.info/missile/rastrub | agree |
| RU_ASW_RASTRUB | UMGT-1 41 kn / 8 km / 500 m / 1.5 km | as stated | 41 kn / 8 km / 500 m / 1.5 km | https://en.missilery.info/missile/rastrub | agree |
| RU_ASW_RASTRUB | reaction_time_s | 15 | 15 s readiness after target designation | https://ru.wikipedia.org/wiki/Метель_(ракетный_комплекс) | agree |
| RU_ASW_RASTRUB | ioc_year | 1984 (1984-87) | 1984 (Missilery, ru-wiki history); ru-wiki variants say 1987 | https://en.missilery.info/missile/rastrub | agree |
| RU_ASW_RASTRUB | Udaloy I fit | 2x4, 8 missiles | 2x4 KT-100M-1155, 8 x 85RU; Naval Technology "eight SS-N-14" | https://russianships.info/eng/warships/project_1155.htm ; https://www.naval-technology.com/projects/udaloy-class/ | agree |
| RU_ASW_RASTRUB | Krivak I fit | 1x4, 4 missiles; Ladny and Pytlivy | 1x4 URK-5, 4 x 85RU; Ladny and Pytlivy only ones not decommissioned | https://russianships.info/eng/warships/project_1135.htm | agree |
| RU_ASW_RBU6000 | range_km | 5.5 (5.23-6) | en-wiki 5,500 m; ru-wiki 5,230 m | https://en.wikipedia.org/wiki/RBU-6000 ; https://ru.wikipedia.org/wiki/РБУ-6000 | agree |
| RU_ASW_RBU6000 | min_range_km | 0.35 | 350 m | https://en.wikipedia.org/wiki/RBU-6000 | agree |
| RU_ASW_RBU6000 | range_90r_km | 4.3 (0.6-4.3) | 600-4,300 m | https://en.missilery.info/missile/rpk8 | agree |
| RU_ASW_RBU6000 | max_depth_m | 500 (450-1000) | RGB-60 500 m (en) / 450 m (ru); 90R 1,000 m | https://en.missilery.info/missile/rpk8 ; https://ru.wikipedia.org/wiki/РБУ-6000 | agree |
| RU_ASW_RBU6000 | rocket / warhead kg | 113.5 / 23 (19.5-23) | 113.5 (en) / 113.6 (ru); 23 kg; 90R 112.5 / 19.5 kg | https://en.wikipedia.org/wiki/RBU-6000 ; https://en.missilery.info/missile/rpk8 | agree |
| RU_ASW_RBU6000 | sink rate / rocket speed | 11.6 m/s / 300 m/s | 11.6 / 300 m/s | https://ru.wikipedia.org/wiki/РБУ-6000 | agree |
| RU_ASW_RBU6000 | reaction_time_s | 15 (15-120) | RPK-8 15 s max; ru-wiki 1-2 min for RBU-6000 | https://en.missilery.info/missile/rpk8 ; https://ru.wikipedia.org/wiki/РБУ-6000 | agree |
| RU_ASW_RBU6000 | claimed pk | 0.8 | up to 0.8 per salvo | https://en.missilery.info/missile/rpk8 | agree |
| RU_ASW_RBU6000 | magazine per launcher | 48 (48-96) | 96 RGB-60 for 2 launchers on 1155 and 1135 = 48 each | https://russianships.info/eng/warships/project_1155.htm | agree |
| RU_ASW_RBU12000 | range / min range | 3 / 0.1 km | 100-3,000 m | https://en.missilery.info/missile/udav-1m ; https://en.wikipedia.org/wiki/RBU-12000 | agree |
| RU_ASW_RBU12000 | max_depth_m | 600 | 600 m | https://en.missilery.info/missile/udav-1m | agree |
| RU_ASW_RBU12000 | barrels / calibre | 10 / 300 | 10 / 300 mm | https://en.missilery.info/missile/udav-1m | agree |
| RU_ASW_RBU12000 | rocket weight / warhead | 230 (196-250) / 80 | 111SZG 230 kg, 111SO2 201 kg; ru-wiki 196-250; 80 kg HE | https://en.missilery.info/missile/udav-1m ; https://ru.wikipedia.org/wiki/РБУ-12000 | agree |
| RU_ASW_RBU12000 | reaction / reload | 15 s / 52-72 s | 15 s / 52-72 s | https://en.missilery.info/missile/udav-1m | agree |
| RU_ASW_RBU12000 | pk vs torpedo / homing / sub | 0.9 / 0.76 / 0.8 | 0.9 / 0.76 / up to 0.8 | https://en.missilery.info/missile/udav-1m | agree |
| RU_ASW_RBU12000 | magazine | 40 (30-60) | Kirov Udav-1 40 rockets; en-wiki 40-60 | https://www.naval-technology.com/projects/kirov/ | agree |
| RU_ASW_RBU1000 | range / barrels / calibre | 1 km / 6 / 300 | 100-1,000 m / 6 / 300 mm | https://en.wikipedia.org/wiki/RBU-1000 ; https://www.naval-technology.com/projects/sovremenny/ | agree |
| RU_ASW_RBU1000 | warhead_kg | 100 (55-100) | en-wiki 100 kg; Naval Technology 55 kg | same as above | agree (conflict recorded) |
| RU_ASW_RBU1000 | sink rate / speed / depth | 11.8 / 350 / 450 | 11.8 m/s / 350 m/s / 450 m | https://ru.wikipedia.org/wiki/РБУ-1000 | agree |
| RU_ASW_RBU1000 | magazine | 24 (24-60) | Sovremenny 48 for 2 launchers; Kirov 102 for 2; en-wiki 48 or 60 | https://www.naval-technology.com/projects/sovremenny/ ; https://www.naval-technology.com/projects/kirov/ | agree |
| RU_ASW_RBU1000 | ioc_year | 1961 (1961-63) | ru-wiki 1961; en-wiki c.1962-63 | https://ru.wikipedia.org/wiki/РБУ-1000 | agree |
| RU_MINE_NAVAL | MDM-1 weight / length / depth | 960 kg / 2.86 m / 8-120 m | 960 kg / 2,860 mm / 8-120 m | https://ru.wikipedia.org/wiki/МДМ_(мина) | agree |
| RU_MINE_NAVAL | warhead_kg (headline) | 1100 | ru-wiki infobox "1100 kg TNT equivalent" in a 960 kg mine; unfootnoted, physically implausible | https://ru.wikipedia.org/wiki/МДМ_(мина) | disagree (see finding 1) |
| RU_MINE_NAVAL | PMR-1 data | 1,700 kg / 200 kg / 7.8 m / 200-800 m / 340 m / 80 m/s / 1970, 1973 | identical | https://ru.wikipedia.org/wiki/ПМР-1_(противолодочная_мина-ракета) | agree |
| RU_MINE_NAVAL | Kilo mine load | 24 | 24 DM-1 | https://en.wikipedia.org/wiki/Kilo-class_submarine | agree |
| RU_MINE_NAVAL | Udaloy / Krivak mine loads | 26 or 22; 4-18 | 26 (KSM, RM-2, PMR) or 22 RM-1; Krivak alternative loads as listed | https://russianships.info/eng/warships/project_1155.htm ; https://russianships.info/eng/warships/project_1135.htm | agree |
| RU_SONOBUOY_RGB | RGB-1 weight / endurance / radio / detection / set | 14 kg / 3 h (0.75-3) / 40-50 km / 1.5-2 km / 24 | identical | https://ru.wikipedia.org/wiki/Радиогидроакустический_буй | agree |
| RU_SONOBUOY_RGB | RGB-2 and RGB-3 | 40 kg, 40-45 min, set 10; 185 kg, 5 min active, 2 km active / 1-1.5 km passive, set 4 | identical | https://ru.wikipedia.org/wiki/Радиогидроакустический_буй | agree |
| RU_SONOBUOY_RGB | Ka-27PL buoys | 36 RGB-NM / NM-1 | "up to 36 sonobuoys", RGB-NM / NM-1 | https://en.wikipedia.org/wiki/Kamov_Ka-27 | agree |
| RU_SONOBUOY_RGB | Il-38N Novella claim | new-generation buoys, fourfold search gain | as stated (Kozhin quote) | https://www.armyrecognition.com/archives/archives-naval-defense/naval-defense-2017/russian-navy-to-receive-about-30-upgraded-il-38-maritime-patrol-aircraft | agree |

Totals: 55 figures or figure groups checked, 54 confirmed. One disagreement: the MDM-1 headline warhead.

## Citation audit

I opened 18 cited URLs and checked the attributed figures against them.

| Source id | Datum(s) checked | Supports? |
|---|---|---|
| missilery-91re | 91R range, min range, speed, mass, length, launch depth, preparation time | Yes. The page labels the rounds "91PE1/91PE2" in its table, and does not name "91RTE2". |
| missilery-apr3 | APR-3ME 475 kg, 74 kg, 130 km/h | Yes |
| missilery-rastrub | speed, altitudes, length, diameter, 185 kg, UMGT-1 data, 1984 | Yes |
| missilery-rastrub | min_range_km = 5 | **No.** The page gives 6 km (6-55 km). 5 km is from ru-wiki only. |
| missilery-rpk8 | 90R 0.6-4.3 km, 112.5 kg, 19.5 kg, 15 s, Pk 0.8, depth 1,000 m | Yes |
| missilery-udav-1m | range, depth, weights, 6,200 kg launcher, reaction and reload times, Pk values, 1986 / 2001 | Yes |
| wiki-rbu6000 | 5.5 km, 0.35 km, 113.5 kg, 23 kg, 11.6 m/s, 130 m homing radius | Yes |
| ruwiki-rbu6000 | 5.23 km, 113.6 kg, 11.6 m/s, 450 m, 300 m/s, 1961 | Yes |
| wiki-rbu1000 | 1 km, 0.1 km, 195 kg, 100 kg, 11.8 m/s, 450 m, 2 min / 3 min | Yes |
| ruwiki-rbu1000 | 196 kg, 350 m/s, 1961, 11.8 m/s | Yes |
| wiki-rbu12000 | 3 km, 600 m, 10 barrels, 15 s, 0.9 / 0.76 | Yes |
| navtech-sovremenny | 2 x RBU-1000, 48 rockets, 1,000 m, 55 kg | Yes |
| navtech-kirov | Udav 40 rockets; RBU-1000 on Kirov | Yes |
| navtech-udaloy | 8 SS-N-14, 2 x RBU-6000, 213 mm | Yes |
| navaltech-grigorovich | RBU-6000 fires 90R and RGB-60 | Yes. Launcher count not stated on the page. |
| wiki-metel | 3,930 kg, M0.95, 400 m, 185 kg | Yes. The 7.2 m length there is for the 85R, not the 85RU. |
| ruwiki-metel | 90 km max, 5 / 10 km min, 290 m/s, 15 s, UMGT-1 data | Yes |
| ruwiki-mdm, ruwiki-pmr1, ruwiki-rgb, wiki-kilo, wiki-ka27, armyrec-il38n-2017, wiki-marshal-shaposhnikov, wiki-admiral-kasatonov, rsi-project-1155, russianships-1135 | figures as tabulated above | Yes |

Result: 18 audited source ids (24 URLs opened in total, including independents). One citation does not support its figure: missilery-rastrub for min_range 5 km.

## Calibration audit

- Under SCHEMA.md a datum resting only on C sources is at most `low`. Two datums break this:
  - `RU_ASW_RBU1000.calibre_mm` is `high` on wiki-rbu1000 and ruwiki-rbu1000 only.
  - `RU_SONOBUOY_RGB.loads.ka27_count` is `medium` on wiki-ka27, ruwiki-ka27 and redsamovar, all rated C.
- Several datums are `high` with only one B source (Missilery or Naval Technology) plus Wikipedia. Wikipedia is not an independent reliable source, so these should be `medium`:
  - Rastrub speed_mach and length_m
  - RBU-6000 range_90r_km, barrels, calibre_mm and rocket_weight_kg
  - RBU-12000 range_km, max_depth_m, barrels and calibre_mm
  - RBU-1000 range_km
  - 91R diameter_m

  Barrels and calibre are so uncontroversial that `high` is harmless in practice, but it is not what the rule allows.
- Source reliability is inconsistent. `russianships-1135` and `russianships-1124` are rated B, while the same site's other five pages (`rsi-project-*`) are rated C with an explicit "enthusiast site" note. The krivak_frigate and grisha_corvette mine-capacity datums get `medium` only because of the B rating.
- `estimate` is `false` on export-brochure performance figures (91R, Udav, RPK-8). That is acceptable: these are declared figures, not analyst estimates. The file says plainly that the domestic figures are unknown.
- Disagreements are well handled and recorded as min/max. Examples: Rastrub 55 vs 90 km, RBU-1000 warhead 55 vs 100 kg, the payload split, and RBU-6000 depth.

## Completeness

- Nulls are justified: modern sonobuoy detection range, RGB-41 / RGB-48, SMDM transit range and mine stockpile.
- 91R carriers: `RU_FFG_GRIGOROVICH` (Project 11356, 8 x 3S14) is not listed. That is consistent with Russian Wikipedia, which says the 3S14 on 11356M holds Kalibr only. Acceptable.
- No entry describes a non-existent or misidentified system.

## Findings

1. **major** RU_MINE_NAVAL `warhead_kg` (headline) and MDM-1 `variants[].warhead_kg` = 1,100 kg.
   - Problem: The only source is an unfootnoted Russian Wikipedia infobox, flagged as having no references. It claims a 1,100 kg TNT-equivalent charge inside a mine whose total weight is 960 kg. The file's note admits the inconsistency but still makes 1,100 kg the family headline, and a simulation reading `warhead_kg` will over-state mine lethality.
   - Fix: Null the MDM-1 charge, or keep it only in the variant note as an unverified TNT-equivalent claim. Set the headline to a credible representative value, for example SMDM 500 kg, or null with a min/max note.
   - Evidence: https://ru.wikipedia.org/wiki/МДМ_(мина)
2. **minor** RU_ASW_RASTRUB `min_range_km`.
   - Problem: The value 5 km is attributed partly to missilery-rastrub, which states 6 km (6-55 km).
   - Fix: Attribute 5 km (submarine target) and 10 km (ship target) to ruwiki-metel, and add Missilery's 6 km to the note or the min/max.
   - Evidence: https://en.missilery.info/missile/rastrub
3. **minor** RU_ASW_RBU1000 `calibre_mm`: `high` on C-only sources breaks SCHEMA.md. Lower it to `low`, or add a B source that states 300 mm.
4. **minor** RU_SONOBUOY_RGB `loads.ka27_count`: `medium` on C-only sources breaks SCHEMA.md. Lower it to `low`.
5. **minor** Several `high` labels rest on one B source plus Wikipedia (Rastrub speed and length, RBU-6000 and RBU-12000 range, depth and barrels, RBU-1000 range, 91R diameter). Under the "2+ independent reliable sources" rule they should be `medium`.
6. **minor** Source reliability for russianships-1135 and russianships-1124 (B) is inconsistent with the rsi-project-* pages from the same site (C).
   - Fix: Harmonise the ratings, which drops the Krivak and Grisha mine-capacity datums to `low`.
7. **minor** RU_ASW_RASTRUB `length_m`: wiki-metel gives 7.2 m for the 85R missile, not the 85RU. Missilery supports 7.2 m for the URK-5, so the figure stands, but the wiki citation is for the wrong variant.

## Resolution

Fix pass 2026-12-08. WebFetch and WebSearch both worked. Opened again: ru-wiki MDM (мина), Missilery Rastrub, Naval Technology Sovremenny, RussianShips.info Project 1135, and Military Periscope MDM-1 (new). The Rosoboronexport MDM-1 page could not be fetched because of a certificate error. Validator: 0 errors, 0 warnings.

1. **RU_MINE_NAVAL warhead_kg 1,100 kg: rejected in substance, recorded as a range, notes tightened.**
   - A second, independent source agrees with ru-wiki: Military Periscope says the charge is "equivalent to 2,470 lb (1,120 kg) of TNT". It is added as `periscope-mdm1` (B).
   - A TNT equivalent above the 960 kg total mine weight is not physically impossible. With a high-energy aluminised underwater filling, the real charge mass is smaller than its TNT equivalent. So the figure is not nulled.
   - The headline and the MDM-1 variant values stay at 1,100, now with min/max 1,100-1,120 (headline 80-1,120). Both cite ru-wiki and Military Periscope, and confidence stays low.
   - Both notes now say plainly that the figure is a TNT equivalent and not a physical charge mass. They warn against comparing it directly with the physical charge weights of the other mines: SMDM 500, MShM 320, RM-2 200, PMR-1 200, PMT-1 80 kg.
2. **RU_ASW_RASTRUB min_range_km: accepted.**
   - Confirmed that Missilery says 6-55 km.
   - The 5 km (submarine) and 10 km (ship) figures are now attributed to ru-wiki and en-wiki. Missilery is cited only for its 6 km. The value stays 5, range 5-10.
3. **RU_ASW_RBU1000 calibre_mm: accepted.** Naval Technology's Sovremenny page does not state the calibre, so no B source was found. Lowered from high to low.
4. **RU_SONOBUOY_RGB loads.ka27_count: accepted.** Lowered from medium to low, because all three sources are C.
5. **High labels resting on one B source plus Wikipedia: accepted.** Lowered to medium:
   - Rastrub speed_mach and length_m
   - RBU-6000 range_90r_km, barrels, calibre_mm and rocket_weight_kg
   - RBU-12000 range_km, max_depth_m, barrels and calibre_mm
   - RBU-1000 range_km
   - 91R diameter_m
6. **RussianShips.info reliability: accepted.**
   - The Project 1135 page has no author or sources section. `russianships-1135` and `russianships-1124` are now rated C with the same enthusiast-site note as the `rsi-project-*` sources.
   - As a result, the krivak_frigate and grisha_corvette mine capacities and RU_ASW_RBU6000 magazine_rounds_per_launcher dropped from medium to low.
7. **RU_ASW_RASTRUB length_m wiki-metel variant mismatch: accepted.** Dropped wiki-metel from the sources, and the note explains why. The figure is now on Missilery alone, at medium.
