# Judge report: cn/weapons.airdefence.2.json

Audited 2026-12-08. The validator reports 11 entries and 100 datums (5 high, 21 medium, 74 low; 53 estimates; 34 nulls), with 0 errors and 0 warnings.

Web access: WebFetch worked throughout. The shared WebSearch budget was already used up on my first search call, so every check below comes from pages I chose and fetched directly: the cited URLs, Wikipedia, NavWeaps, and the DoD CMPR 2024 and RUSI PDFs, both downloaded and searched as text. I could not search for developments in 2026 beyond what those pages contain.

## Verdict

This is a careful, conservatively labelled file. Every simulation-critical figure I re-derived matches what the sources actually say:
- gun calibre, rate of fire, range, muzzle velocity, shell weight and ready rounds for the H/PJ-87, H/PJ-26 and H/PJ-17;
- AAM range, speed, dimensions and IOC for the PL-8, PL-10, PL-12, PL-15 and PL-17;
- decoy tube counts and launcher fits.

Disagreements between sources are kept as min/max ranges rather than hidden. Parent-design figures (French 100 mm Compact, AK-176) are clearly labelled as such. Unpublished figures are nulled instead of invented. The LY-1 is correctly held at "in development" with no operational carrier. I found no critical or major errors. The findings are minor:
- one note attributes a "150 kW LWSD" comparison to The War Zone that the article does not make;
- the PL-15 domestic range bracket uses the export PL-15E figure as its minimum;
- the NATO name is missing for the PL-10;
- the PL-12A NATO name is applied to the baseline PL-12.

Score: 9/10.

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| CN_GUN_PJ87 | rate_of_fire_rpm | 90 (10-90) | 90 rpm max (Naval Technology); 10-90 (zh wiki); 90 for a single round type (en wiki) | https://www.naval-technology.com/projects/luyangclassmissilede/ ; https://zh.wikipedia.org/wiki/H/PJ-87型单管100毫米舰炮 | agree |
| CN_GUN_PJ87 | range_km | 12 (12-17.5) | 12 km effective / 17.5 km max (zh wiki); 12 km / 17.26 km (NavWeaps, French parent) | https://www.navweaps.com/Weapons/WNFR_39-55_Compact.php | agree |
| CN_GUN_PJ87 | range_aa_km | 6 (6-8) | 6 km effective / 8 km max (zh wiki); 6,000 m ceiling (NavWeaps) | zh wiki and NavWeaps, as above | agree |
| CN_GUN_PJ87 | muzzle_velocity_ms | 870 (855-870) | 870 (zh wiki); 867 / 855 (NavWeaps) | as above | agree |
| CN_GUN_PJ87 | shell_weight_kg | 13.5 | 13.5 kg (French parent) | NavWeaps Compact | agree |
| CN_GUN_PJ87 | mount_weight_t | 17 (14-19) | 17 t H/PJ-87, 19 t Type 210, 14 t (zh wiki); 14.2 t / 19 t (NavWeaps) | as above | agree |
| CN_GUN_PJ87 | carried_by 054A (late hulls only) | 054AG hulls | H/PJ-26 replaced by H/PJ-87 on Linfen 543 and "Ordos 580" (AMR); zh wiki: 76 mm on the first 40 hulls, PJE087B on the last 10 | https://www.asianmilitaryreview.com/2026/01/china-commissions-improved-frigates-and-destroyers-foc/ ; https://zh.wikipedia.org/wiki/054A型导弹护卫舰 | agree |
| CN_GUN_PJ26 | rate_of_fire_rpm | 120 (30-130) | 30 / 60 / 120-130; 75-round burst limit | https://www.navweaps.com/Weapons/WNRussian_3-60_ak176.php | agree |
| CN_GUN_PJ26 | max_ballistic_range_km | 15.7 | 15,700 m | NavWeaps AK-176 | agree |
| CN_GUN_PJ26 | aa_ceiling_km | 11 | 11,000 m | NavWeaps AK-176 | agree |
| CN_GUN_PJ26 | muzzle_velocity / shell | 980 m/s / 5.9 kg | 980 m/s / 5.9 kg | NavWeaps AK-176 | agree |
| CN_GUN_PJ26 | ready_rounds | 150 (75-152) | 150 "instead of 75" | https://en.wikipedia.org/wiki/H/PJ-26_76_mm_naval_gun | agree |
| CN_GUN_PJ26 | carried_by 056A, 071, Zhaotou | yes | Type 056 1 x H/PJ-26; Type 071 one 76 mm (listed as AK-176); Zhaotou listed | https://en.wikipedia.org/wiki/Type_056_corvette ; https://en.wikipedia.org/wiki/Type_071_amphibious_transport_dock | agree |
| CN_GUN_PJ17 | rate_of_fire_rpm | 320 (300-350) | 300 (en wiki) | https://en.wikipedia.org/wiki/H/PJ-17 | agree (bracket includes it) |
| CN_GUN_PJ17 | range_km | 3 (3-8) | 3,000 m effective, 8,000 m max | en wiki H/PJ-17 | agree |
| CN_GUN_PJ17 | ready_rounds / weight | 100 / 1,500 kg | 100 / 1,500 kg | en wiki H/PJ-17 | agree |
| CN_GUN_PJ17 | ioc_year | 2011 (2010-2011) | certified 2010 | en wiki H/PJ-17 | agree |
| CN_GUN_PJ17 | fit on 056A (x2), 903A (inferred) | 2 per 056 | 2 x H/PJ-17 on Type 056; "4 x single-barrel 30 mm RCWS" on Type 903 | Type 056 wiki ; https://en.wikipedia.org/wiki/Type_903_replenishment_ship | agree (903A inference correctly flagged) |
| CN_AAM_PL15 | range_km | 200 (145-300) | 200 km class (RUSI 2020); 124 mi (TWZ); 150-300 km and 200 km (Wikipedia) | https://static.rusi.org/russian_and_chinese_combat_air_trends_whr_final_web_version.pdf ; https://www.twz.com/air/chinas-pl-15-air-to-air-missile-appears-to-have-been-used-in-combat-for-first-time ; https://en.wikipedia.org/wiki/PL-15 | central value agrees; the min uses an export figure (finding 2) |
| CN_AAM_PL15 | export_range_km | 145 | 90 mi (TWZ); about 145 km (Wikipedia); ">200 km" (CMA) | as above ; https://chinese-military-aviation.blogspot.com/p/missiles-i.html | agree |
| CN_AAM_PL15 | speed_mach | 5 | Mach 5+ | Wikipedia PL-15 | agree |
| CN_AAM_PL15 | length / diameter / weight | 3.996 m / 0.203 m / 210 kg | 3,996 mm / 203 mm / 210 kg (PL-15E) | CMA Missiles I | agree |
| CN_AAM_PL15 | ioc_year | 2016 (2015-2017) | late 2016 (TWZ); about 2015 (RUSI 2026) | https://www.twz.com/a-guide-to-chinas-increasingly-impressive-air-to-air-missile-inventory ; https://www.rusi.org/explore-our-research/publications/insights-papers/evolution-russian-and-chinese-air-power-threats | agree |
| CN_AAM_PL12 | range_km | 70 (60-100) | 44-62 mi (TWZ); 70-100 km (Wikipedia); 60-90 km (ThePrint) | TWZ guide ; https://en.wikipedia.org/wiki/PL-12 ; https://theprint.in/defence/how-china-is-fast-catching-up-with-the-west-in-the-race-for-air-to-air-missile-superiority/597206/ | agree |
| CN_AAM_PL12 | export_range_km | 70 (60-71) | SD-10 60-70 km; SD-10A 60-71 km | CMA ; Wikipedia | agree |
| CN_AAM_PL12 | speed / g / weight / length | M4 / 38 g / 180 kg / 3.85 m | M4 / 38 g / 180 kg / 3,850 mm (SD-10) | CMA Missiles I | agree |
| CN_AAM_PL12 | ioc_year | 2005 | entered service 2005 (RUSI); approved 2005 (TWZ) | RUSI WHR 2020 ; TWZ guide | agree |
| CN_AAM_PL10 | range_km | 20 (20-40) | max 20 km (CMA); 30-40 km (ThePrint) | CMA ; ThePrint | agree |
| CN_AAM_PL10 | max_g | 55 (55-60) | 55 g (CMA); over 60 g (Wikipedia) | CMA ; https://en.wikipedia.org/wiki/PL-10 | agree |
| CN_AAM_PL10 | off_boresight_deg | 90 | 90 degrees | TWZ guide ; CMA | agree |
| CN_AAM_PL10 | length / diameter / weight | 3.0 m / 0.16 m / 105 kg | 3.0 m (wiki), 3.05 m / 0.16 m / 105 kg (CMA) | as above | agree |
| CN_AAM_PL8 | range_km | 20 (19-20) | about 12 mi (TWZ); 20 km (Wikipedia) | TWZ guide ; https://en.wikipedia.org/wiki/PL-8_(missile) | agree |
| CN_AAM_PL8 | speed / g / warhead / weight | M3.5 (3.5-4) / 35 (35-38) / 11 kg / 115 kg | about M3.5 infobox, M4 in text; over 38 g; 11 kg; 115 kg | Wikipedia PL-8 | agree |
| CN_AAM_PL17 | range_km | 400 (300-500) | "believed to be able to strike targets from 400 km away" (DoD 2024); "400-km class" (RUSI); about 250 mi (TWZ 2026) | https://www.andrewerickson.com/wp-content/uploads/2024/12/DoD_China-Report_2024.pdf ; RUSI WHR ; https://www.twz.com/air/chinas-massive-pl-17-air-to-air-missile-seen-up-close | agree |
| CN_AAM_PL17 | ioc_year | 2023 (2023-2024) | "In 2023 ... likely reached initial operating capability" (DoD); in service 2024 (Wikipedia) | DoD 2024 ; https://en.wikipedia.org/wiki/PL-17 | agree |
| CN_AAM_PL17 | speed / length | M4 / 6 m | at least M4; roughly 20 ft; around 6 m | TWZ 2026 ; RUSI WHR | agree |
| CN_AAM_PL17 | nato_name / carriers | CH-AA-12 Auger / J-16 only | CH-AA-12 Auger; J-16 confirmed, J-20 assumed | TWZ 2026 | agree |
| CN_DECOY_726 | fit on Type 055 | 4 x 24-cell | "four Type 726-series" launchers, "24-cell" | https://www.twz.com/our-most-detailed-look-yet-at-chinas-type-055-super-destroyer | agree |
| CN_DECOY_726 | fit on Type 054A | 2 launchers, 18 vs 24 disputed | zh wiki: 24-tube H/RJZ-726-4A x 2 | https://zh.wikipedia.org/wiki/054A型导弹护卫舰 | agree (the dispute is recorded) |
| CN_DECOY_726 | fit on Type 071 | 4 x 18-tube Type 726-4 | "4 x 18-tube Type 726-4" | Type 071 wiki | agree |
| CN_LASER_LY1 | units_seen | 5 | "at least 5 units: 1 shipborne test, 4 parade" | https://zh.wikipedia.org/wiki/燎原-1激光武器系统 | agree |
| CN_LASER_LY1 | power_kw / range_km | null | not disclosed (TWZ, en and zh wiki) | https://www.twz.com/news-features/chinas-imposing-ly-1-high-power-laser-weapon-unveiled-at-huge-military-parade ; https://en.wikipedia.org/wiki/LY-1 | agree |
| CN_LASER_LY1 | status / carried_by | in development / [] | No operational fit; the only ship installation is Type 071 hull 986 in 2024. Wikipedia pages revised in Sept and Nov 2026 report nothing newer. | as above | agree |

That is 42 figures checked, of which 41 were confirmed. The PL-15 range min is the variant-mixing issue in finding 2.

## Citation audit

| Cited source | Datum | Supports? |
|---|---|---|
| dod-cmpr-2024 | PL-17 400 km; IOC 2023 | Yes. The text extracted from the PDF has both statements verbatim. |
| rusi-bronk-whr-2020 | PL-15 "200 km class"; PL-17 "400-km class", "around 6 m"; PL-12 service 2005; PL-10 comparable to ASRAAM/IRIS-T | Yes |
| rusi-bronk-air-power-threats-2026 | PL-15 in service about 2015; PL-16 CH-AA-X-13; PL-17 J-16 external only | Yes |
| twz-china-aam-guide-2022 | PL-15 124 mi / PL-15E 90 mi; PL-12 44-62 mi; SD-10 37-44 mi; PL-10 90 degrees off-boresight; PL-8B about 12 mi | Yes |
| twz-pl15-combat-2025 | PL-15 124 mi; PL-15E 90 mi | Yes. The Pakistani 200 km claim is not on this page but is on wiki-pl-15, which is also cited. |
| twz-pl17-up-close-2026 | PL-17 about 250 mi, M4+, about 20 ft, CH-AA-12 | Yes |
| cma-missiles-i | PL-10 20 km / 55 g / 105 kg; SD-10 figures; PL-15E figures | Yes |
| navweaps-ak176 | ROF, range, ceiling, MV, shell, 75 ready rounds | Yes |
| navweaps-100mm-compact | 12 / 17.26 km, 6 km ceiling, 13.5 kg, 867 / 855 m/s, 14.2 / 19 t | Yes |
| zhwiki-hpj87 | 17 t, 870 m/s, 85 degrees, ranges | Yes |
| navaltech-type052c | 100 mm, 90 rpm; phased-array jammers | Yes |
| amr-054ag-2026 | H/PJ-26 replaced by H/PJ-87 on Linfen 543 / Ordos 580 | Yes |
| wiki-hpj17 | 300 rpm, 3 / 8 km, 100 rds, 1.5 t, certified 2010 | Yes |
| twz-type055-detailed-look | 4 x 24-cell; munition types; EW arrays | Yes |
| twz-ly1-parade-2025 | (notes) similarity to HELIOS on USS Preble and "the 150 kW LWSD tested on USS Portland" | Partly. TWZ mentions HELIOS on Preble and that "another laser was also notably tested on the USS Portland", but it does not use "LWSD" or "150 kW". The power figure is not from TWZ. |
| zhwiki-ly-1 | at least 5 units | Yes |

Of the 16 citations audited, 15 fully support their figures and 1 only partly supports a descriptive note (no numeric datum is affected).

## Findings

1. **Minor, CN_LASER_LY1.notes.** The note says TWZ compares the LY-1 to "the 150 kW LWSD tested on USS Portland". The TWZ article says only that another laser was tested on USS Portland, with no LWSD name and no 150 kW figure. Either drop "150 kW LWSD" or attribute it to a source that states it. Evidence: https://www.twz.com/news-features/chinas-imposing-ly-1-high-power-laser-weapon-unveiled-at-huge-military-parade
2. **Minor, CN_AAM_PL15.range_km min.** The domestic-missile range bracket uses 145 km as its min, but 145 km is the export PL-15E brochure figure, which already has its own field (export_range_km). Estimates for the domestic missile run 150-300 km (Wikipedia) or "200 km class" (RUSI), and TWZ gives 124 mi. Set min to 150 or 200. Evidence: https://en.wikipedia.org/wiki/PL-15
3. **Minor, CN_AAM_PL10.nato_name.** The field is missing. Wikipedia gives CH-AA-9. Evidence: https://en.wikipedia.org/wiki/PL-10
4. **Minor, CN_AAM_PL12.nato_name.** The file gives CH-AA-7A, which Wikipedia assigns to the PL-12A. The baseline PL-12 is CH-AA-7 Adze, and the entry models PL-12/PL-12A together. Give "CH-AA-7 Adze (PL-12A: CH-AA-7A)". Evidence: https://en.wikipedia.org/wiki/PL-12
5. **Minor, CN_AAM_PL15.nato_name.** Wikipedia gives the full name as CH-AA-10 "Abaddon"; the file has only CH-AA-10. Cosmetic. Evidence: https://en.wikipedia.org/wiki/PL-15

## Confirmed and well handled

- The H/PJ-87 versus H/PJ-26 split across the Type 054A production run is supported by AMR and zh wiki.
- The H/PJ-17 is correctly called a light 30 mm gun, not a Gatling CIWS.
- The PL-17 range and IOC rest on DoD CMPR 2024, labelled medium / estimate.
- The disputed 18- versus 24-tube decoy count on the 054A is recorded openly rather than resolved silently.
- The LY-1 power and range are correctly nulled.

## Resolution

Checked on 2026-12-08 by opening the judge's evidence pages with WebFetch. The validator reports 0 errors and 0 warnings.

1. **CN_LASER_LY1 notes (TWZ / LWSD 150 kW): accepted.** The TWZ article says only that another laser was tested on USS Portland. It does not name the LWSD or give a 150 kW figure, and it says the LY-1's power rating is unknown. The note now refers to "another laser tested on the amphibious ship USS Portland" and points out that the article gives no name or power for it.
2. **CN_AAM_PL15 range_km min: accepted.** The PL-15 Wikipedia page gives 150-300 km (infobox) and 200-300 km (variants section) for the domestic missile. The 145 km figure belongs to the export PL-15E. Min changed from 145 to 150, with value 200 and max 300 unchanged, and the note updated. The 145 km figure stays only in export_range_km.
3. **CN_AAM_PL10 nato_name: accepted.** The PL-10 Wikipedia page gives "CH-AA-9", so nato_name is now "CH-AA-9". The entry already cites wiki-pl-10.
4. **CN_AAM_PL12 nato_name: accepted.** The PL-12 Wikipedia page gives "CH-AA-7 Adze" for the PL-12 and "CH-AA-7A" for the PL-12A. Set to "CH-AA-7 Adze (PL-12A: CH-AA-7A)".
5. **CN_AAM_PL15 nato_name: accepted.** The PL-15 Wikipedia page gives "CH-AA-10 Abaddon". Set to that.
