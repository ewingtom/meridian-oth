# Judge report: data/navaldb/us/weapons.asw.1.json

Judge: independent audit, 2026-12-08. Validator: `node scripts/navaldb-validate.mjs` reports 11 entries, 117 datums, 0 errors, 0 warnings.

Web access: WebFetch worked throughout. WebSearch hit its shared per-turn budget on the first call ("web search budget is used up"), so every check below was made with WebFetch on pages I chose: the cited pages plus a few independent ones (navweaps, FAS, Wikipedia class pages, GAO, CRS, manufacturer PDFs). Because I could not search, I had fewer independent second sources than planned. Where the only page I could reach was the one the file cites, the table says so.

## Verdict

This is a careful, well-hedged file. Every simulation-critical number I could reach checks out against the page it cites and, where I found one, against a second page. That covers Mk 48 ADCAP range, speed, depth, warhead and weight; Mk 54, Mk 46 and Mk 50 performance and dimensions; VLA range, weight and IOC; HAAWC release altitude and glide time; the sonobuoy datasheet values; Quickstrike-ER stand-off; Nixie tow and speed rules; the Orca order and delivery count; and CAT dimensions. Declared floors (">28 kn", "40+ kn", ">1,200 ft") are clearly separated from open-source estimates, and min/max ranges record real disagreements between sources. I found no critical errors. The problems are small:
- a few citations that do not hold the figure they are attached to (VLA warhead, VLA cells per round);
- one unsupported technical claim in a variants note (the propulsion type for Mk 54 Mod 2);
- some calibration slips (Mk 50 IOC labelled medium on one reliability-C source; Mk 46 IOC given for a different mod than the entry's designation);
- small misquotes in notes (Quickstrike-ER range).

Score: 8.5 / 10.

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| US_TORP_MK48 | range_km | 38 (27-50), est | ADCAP 42,530 yd (38.9 km) at 55 kt; 54,685 yd (50 km) at 40 kt; official ">5 miles" | https://man.fas.org/dod-101/sys/ship/weaps/mk-48.htm | agree |
| US_TORP_MK48 | range_km min | 27 | 27.4 km at 65 kn (ADCAP) | https://en.wikipedia.org/wiki/Mark_48_torpedo | agree |
| US_TORP_MK48 | speed_kn | 55 (55-65) | FAS "actual 55 kt"; NavWeaps "estimated 63 knot"; Wikipedia 65 kn est. | FAS above; http://www.navweaps.com/Weapons/WTUS_PostWWII.php ; Wikipedia | agree |
| US_TORP_MK48 | max_depth_m | 800 (366-914) | official >1,200 ft; FAS "reportedly 3,000 ft"; Wikipedia 800 m est. | FAS, Wikipedia | agree |
| US_TORP_MK48 | warhead_kg | 293 | 650 lb (292.5 kg) PBXN-103; Mil+Aero "650-pound" | FAS; NavWeaps; https://www.militaryaerospace.com/sensors/article/14290740/torpedo-submarine-sonar | agree |
| US_TORP_MK48 | launch_weight_kg | 1676 (1597-1676) | 3,695 lb ADCAP (=1,676 kg; FAS's own conversion of 1,662.75 kg is an arithmetic slip); NavWeaps Mod 6 3,520 lb | FAS; NavWeaps | agree |
| US_TORP_MK48 | length_m / diameter | 5.79 / 533 mm | 19 ft (5.79 m) / 21 in | FAS | agree |
| US_TORP_MK48 | ioc_year | 1988 | ADCAP operational 1988 | FAS; NavWeaps | agree |
| US_TORP_MK48 | notes (IRIS Dena) | 4 Mar 2026, USS Charlotte, 2 fired / 1 hit, ~19 nm off Galle | same | https://en.wikipedia.org/wiki/IRIS_Dena | agree (Wikipedia only, as the file says) |
| US_TORP_MK54 | range_km | 9.1, low, est | 10,000 yd (9.1 km), Wikipedia; NavWeaps "Classified" | https://en.wikipedia.org/wiki/Mark_54_lightweight_torpedo ; NavWeaps | agree |
| US_TORP_MK54 | speed_kn | 40 | "over 40 kn"; Naval Technology 74.1 km/h | Wikipedia; https://www.naval-technology.com/projects/mk-54-lightweight-torpedo/ | agree (a floor) |
| US_TORP_MK54 | max_depth_m | 450, low, est | ">450 m, estimated" | Wikipedia | agree |
| US_TORP_MK54 | warhead_kg | 43.9 | 96.8 lb / 43.9 kg; NavWeaps calls it shaped charge | Wikipedia; Naval Technology; NavWeaps | agree |
| US_TORP_MK54 | launch_weight / length | 276 kg / 2.72 m | 608 lb (276 kg) / 106.9 in (2.715 m); Naval Technology 275.7 kg / 2.71 m | Wikipedia; NavWeaps; Naval Technology | agree |
| US_TORP_MK54 | ioc_year | 2004 | full-rate production Oct 2004 | Naval Technology; NavWeaps | agree |
| US_TORP_MK54 | variants_note Mod 1 array | 52 -> 112 elements | "from 52 to 112 elements" | https://www.militaryaerospace.com/sensors/article/14300516/software-torpedo-p-8a-poseidon | agree |
| US_TORP_MK54 | variants_note Mod 2 propulsion | "stored-chemical-energy propulsion" | sources say only "new propulsion system" (Aerojet Rocketdyne contract, 2020) | Naval Technology; Mil+Aero above | **unsupported** |
| US_TORP_MK46 | range_km | 11 (7.3-11) | Wikipedia 12,000 yd; FAS official 8,000 yd, reported 11,400-12,000 yd | https://en.wikipedia.org/wiki/Mark_46_torpedo ; https://man.fas.org/dod-101/sys/ship/weaps/mk-46.htm | agree |
| US_TORP_MK46 | speed_kn | 45 (40-45) | FAS 45 kt "actual"; Wikipedia ">40 kn" | FAS; Wikipedia | agree |
| US_TORP_MK46 | max_depth_m | 366 (366-457) | >1,200 ft official; reportedly 1,500 ft | FAS | agree |
| US_TORP_MK46 | warhead / weight | 44 kg / 231-235 kg | 98 lb PBXN-103 bulk; 508 lb (Wikipedia) / 517.65 lb (FAS) | FAS; Wikipedia | agree |
| US_TORP_MK46 | ioc_year | 1979 (1979-1984) | Mod 5 1979 (FAS, Wikipedia), 1984 (NavWeaps); 5A(SW) 1996 (Wikipedia); NavWeaps 5A/5A(S) 1989 | FAS; Wikipedia; NavWeaps | figure agrees for Mod 5, but see finding 5 |
| US_TORP_MK50 | range_km | 15, low, est | ~16,000 yd (15 km), Wikipedia; FAS blank; NavWeaps classified | https://en.wikipedia.org/wiki/Mark_50_torpedo ; https://man.fas.org/dod-101/sys/ship/weaps/mk-50.htm | agree |
| US_TORP_MK50 | speed / depth | 40 / 580 | 40+ kn / 1,900+ ft (floors) | FAS; Wikipedia | agree |
| US_TORP_MK50 | weight / length | 340 (340-363) / 2.85 (2.85-2.9) | FAS 750 lb table, ~775 lb narrative; Wikipedia ~800 lb, 9.5 ft; FAS 112 in | FAS; Wikipedia; NavWeaps | agree |
| US_TORP_MK50 | notes cost / objective | $2.9M, 1,000 | $2.9M average; 1,000 systems; low-rate only | FAS | agree |
| US_ASW_VLA | range_km | 22 (22-28) | Wikipedia 12 nmi (22 km); Seaforces 24,000 yd; designation-systems 28 km | https://en.wikipedia.org/wiki/RUM-139_VL-ASROC ; https://www.seaforces.org/wpnsys/SURFACE/RUM-139-VL-ASROC.htm ; https://www.designation-systems.net/dusrm/m-139.html | agree |
| US_ASW_VLA | launch_weight_kg | 639 (630-748) | 1,409 lb; 630 kg; 1,650 lb | same three | agree |
| US_ASW_VLA | length / diameter | 4.89 / 358 | 4.89 m (Seaforces 5.1 m) / 14.1 in | same | agree |
| US_ASW_VLA | speed_mach | 1 | Mach 1 | designation-systems; Wikipedia | agree |
| US_ASW_VLA | ioc_year / variants | 1993; B retrofit 1996-2001; Mk 54 IOC 2010 | same | designation-systems; Wikipedia; Seaforces | agree |
| US_ASW_HAAWC | release_altitude_m | 9144 | "as high as 30,000 feet" | https://www.militaryaerospace.com/computers/article/16715935/boeing-to-make-flying-torpedoes-able-to-attack-enemy-submarines-from-30000-feet ; https://www.militaryaerospace.com/sensors/article/55306544/boeing-anti-submarine-warfare-asw-flying-torpedoes-on-maritime-patrol-aircraft | agree |
| US_ASW_HAAWC | glide_time_min | 10 (7-10) | 7-10 minutes from 30,000 ft | same | agree |
| US_ASW_HAAWC | notes contracts | $19.2M (to $47M) 2013; $61.2M July 2025, work to Jan 2028 | same | same | agree |
| US_SONOBUOY | SSQ-53G frequency | DIFAR 5-2,400 Hz; CSO 30-5,000 Hz; CO 5-20 kHz; XCO 5-40 kHz | same | https://umaritime.com/wp-content/uploads/2026/03/53G-US.pdf | agree |
| US_SONOBUOY | life / channels / launch envelope | 0.5-8 h; 97 RF channels; 30,000 ft, 370 KIAS | same | 53G and 62F datasheets | agree |
| US_SONOBUOY | ping budgets | DICASS 100, SSQ-125 200 ping-seconds | 62F: 100; 125B: 200 | https://umaritime.com/wp-content/uploads/2026/03/AN-SSQ-62F.pdf ; https://umaritime.com/wp-content/uploads/2026/03/AN-SSQ-125B.pdf | agree |
| US_MINE_QUICKSTRIKE | range_km | 74 (64-80) | Navy Lookout "up to 40nm ... from about 35,000 ft"; TWZ "over 40 miles", "nearly 50 miles" | https://www.navylookout.com/should-the-royal-navy-rebuild-its-minelaying-capability/ ; https://www.twz.com/23705/b-52-tested-2000lb-quickstrike-er-winged-standoff-naval-mines-during-valiant-shield | agree (wording slip, finding 6) |
| US_MINE_QUICKSTRIKE | release_altitude_m | 10668 | ~35,000 ft | Navy Lookout | agree |
| US_MINE_QUICKSTRIKE | max_depth_m | 91 | "about 300 feet or less" | TWZ above | agree |
| US_MINE_QUICKSTRIKE | notes laying | below 500 ft, about 300 kn | same | TWZ above | agree |
| US_MINE_QUICKSTRIKE | notes Mk 67 SLMM | 13 ft, 1,765 lb, 330 lb charge, 600 ft, 1983 | same | https://www.twz.com/41309/navy-offers-glimpse-of-its-submarine-launched-mine-capabilities-in-the-mediterranean | agree |
| US_DECOY_NIXIE | tow_length_min_m | 305 | do not transmit with <1,000 ft FOTC deployed | https://man.fas.org/dod-101/sys/ship/weaps/an-slq-25.htm | agree |
| US_DECOY_NIXIE | deploy_speed_kn | 15 (10-25) | manual 10-25 kn; do not exceed 15 kn recommended | FAS | agree |
| US_DECOY_NIXIE | ping amplification | 2-3x | "amplifies it 2 to 3 times" | FAS | agree |
| US_DECOY_NIXIE | ioc_year / variants | 1987 (25A); C 2007; D/X cancelled 2018; E from 2022 | same | https://en.wikipedia.org/wiki/AN/SLQ-25_Nixie | agree |
| US_DECOY_NIXIE | carried_by T-AKE | included | infobox "AN/SLQ-25 Nixie" | https://en.wikipedia.org/wiki/Lewis_and_Clark-class_dry_cargo_ship | agree |
| US_UUV_ORCA | number_ordered | 6 | five prototypes plus a separately purchased test vehicle (Vehicle 0) | https://www.gao.gov/products/gao-22-105974 ; https://www.everycrsreport.com/files/2025-03-25_R45757_1887273494ed22327286d364f244e12fc3434b7e.html | agree |
| US_UUV_ORCA | number_delivered | 1 (1-6), low | test asset Dec 2023; "five prototypes delivered by the end of this year" expected (June 2025) | CRS; https://breakingdefense.com/2025/06/after-885-million-gao-warns-its-unclear-if-navys-major-uuv-program-will-become-program-of-record/ | agree (Breaking Defense calls the 2023 vehicle the "first prototype") |
| US_UUV_ORCA | notes cost / FY26-29 | +$242M (64%), >=3 years late; $885M; $113.3-120.4M per vehicle FY26-29 | same | GAO; Breaking Defense; CRS | agree |
| US_ATT_CAT | diameter / length / weight | 171 mm / 2.16 m / 100 kg | 6.75 in, ~85 in, ~220 lb (CVLWT family) | https://www.twz.com/27386/u-s-navy-looking-to-arm-its-subs-with-tiny-torpedoes-that-intercept-incoming-torpedoes | agree |
| US_ATT_CAT | notes history | 5 carriers; suspended Sep 2018; >$760M; 7 intercepts; 2035 target | same (removal "by the end of 2023") | https://www.twz.com/26347/the-navy-is-ripping-out-underperforming-anti-torpedo-torpedoes-from-its-supercarriers ; https://www.twz.com/5543/the-navy-is-quietly-arming-its-supercarriers-with-anti-torpedo-torpedoes | agree |

## Citation audit (cited URL opened, figure checked)

| Datum | Cited source | Supports? |
|---|---|---|
| MK48 range 38 / 50 km | fas-mk48 | Yes (42,530 / 54,685 yd) |
| MK48 speed 63 kn estimate in note | navweaps-us-torpedoes-postwwii | Yes ("estimated 63 knot speed") |
| MK48 warhead 650 lb | milaero-mk48-cbass-2023 | Yes |
| MK48 Dena sinking | wiki-iris-dena | Yes |
| MK54 Mod 1 52->112 elements | milaero-mk54-mod2-p8-2023 | Yes |
| MK54 Mod 2 "stored-chemical-energy" propulsion | navaltech-mk54 / milaero | **No**: both say only "new propulsion system" |
| MK54 Mod 0 production ceased 2020; Mod 1 IOC/FRP 2023 | navaltech-mk54 | Yes |
| MK46 depth 366-457 | fas-mk46 | Yes |
| MK50 weight 750 / 775 / 800 lb | fas-mk50, wiki-mk50 | Yes |
| VLA range 28 km | designation-systems-rum139 | Yes |
| VLA warhead_kg 43.9 | designation-systems-rum139, wiki-mk54 | **Partly**: designation-systems gives no warhead weight; only wiki-mk54 supports it |
| VLA cells_per_round 1 | seaforces-rum139, wiki-rum139 | **No**: neither page states a cell count (the fact itself is correct) |
| VLA launch weight 748 kg | seaforces-rum139 | Yes (1,650 lb) |
| HAAWC 30,000 ft / 7-10 min | milaero-haawc-2013, -2025 | Yes |
| Sonobuoy frequencies / ping budgets | ultra-ssq53g / 62f / 125b datasheets | Yes |
| Quickstrike-ER 40 nm from 35,000 ft | navylookout-minelaying-2023 | Yes (page says "Quickstrike" with wing kit, not "-ER") |
| Quickstrike-ER "up to 40 miles" (note) | twz-quickstrike-er-2018 | Wording: the page says "over 40 miles" and "nearly 50 miles" |
| Nixie 1,000 ft / 10-25 kn / 15 kn | fas-slq25 | Yes |
| Orca 5 + test asset; $242M / 64% | gao-22-105974 | Yes |
| Orca $885M; 5 expected end-2025 | breakingdefense-xluuv-gao-2025 | Yes |
| CAT 6.75 in / 85 in / 220 lb / SCEPS | twz-craw-2019 | Yes |
| ATT removal / DOT&E quotes / $760M | twz-att-removal-2019 | Yes ("end of 2023", not fiscal year) |

That is 22 citations audited, with 2 outright failures (Mk 54 Mod 2 propulsion type, VLA cells_per_round) and 1 partial (VLA warhead).

## Findings

1. **minor, US_TORP_MK54 variants_note: Mk 54 Mod 2 propulsion type is unsupported.** The file says Mod 2 has "a new stored-chemical-energy propulsion system", and the notes for US_TORP_MK50 repeat that SCEPS "returns in the Mk 54 Mod 2". Naval Technology says only that Aerojet Rocketdyne received a 2020 contract to develop a new propulsion system. Military + Aerospace Electronics says Mod 2 has "a new propulsion system and a new warhead". Neither names SCEPS. Correction: say "new propulsion system (type not confirmed in sources)" or cite a source that names SCEPS. https://www.naval-technology.com/projects/mk-54-lightweight-torpedo/ , https://www.militaryaerospace.com/sensors/article/14300516/software-torpedo-p-8a-poseidon
2. **minor, US_ASW_VLA warhead_kg: wrong citation.** The datum cites designation-systems-rum139, which gives no warhead or payload weight. Correction: cite wiki-mk54 (and navaltech-mk54) only. https://www.designation-systems.net/dusrm/m-139.html
3. **minor, US_ASW_VLA cells_per_round: citations do not state the figure.** Neither Seaforces nor Wikipedia gives a cell count. The value (1 per Mk 41 cell, not quad-packed) is correct, but the sources should be replaced with ones that say so, or the label lowered. https://en.wikipedia.org/wiki/RUM-139_VL-ASROC
4. **minor, US_TORP_MK50 ioc_year: confidence too high.** The value 1992 is labelled medium on a single reliability-C source (Seaforces). Under SCHEMA rules, "single secondary source" means low. Wikipedia gives production from 1991, and FAS gives OPEVAL 1990-91 and IOT&E resumed in 1992. Correction: low, or add FAS as context. https://man.fas.org/dod-101/sys/ship/weaps/mk-50.htm
5. **minor, US_TORP_MK46 ioc_year: date is for a different mod.** The entry's designation is Mod 5A(SW), but ioc_year 1979 (1979-1984) is the Mod 5 date. Wikipedia dates 5A(SW) to the 1996 service-life extension, and NavWeaps lists 5A/5A(S) at 1989. The note explains this, but a simulation reading the datum will apply 1979 to 5A(SW). Correction: either relabel the datum as Mod 5 family IOC or set the value to 1996, the Mod 5A(SW) fleet date. https://en.wikipedia.org/wiki/Mark_46_torpedo
6. **minor, US_MINE_QUICKSTRIKE range_km note: misquote.** The note says The War Zone gives "up to 40 miles". The page says "over 40 miles" and "nearly 50 miles". The Navy Lookout text attributes the 40 nm figure to Quickstrike with a wing kit and never uses the name "Quickstrike-ER". The value and range are unaffected. https://www.twz.com/23705/b-52-tested-2000lb-quickstrike-er-winged-standoff-naval-mines-during-valiant-shield
7. **minor, US_ATT_CAT notes: removal date wording.** The notes put hardware removal "through fiscal year 2023". The cited War Zone article says "by the end of 2023". https://www.twz.com/26347/the-navy-is-ripping-out-underperforming-anti-torpedo-torpedoes-from-its-supercarriers
8. **minor, US_TORP_MK54 speed_kn and US_TORP_MK50 speed_kn / max_depth_m: floors stored as performance values.** Declared floors (40+ kn, 1,900+ ft) are stored as performance values with estimate=false and confidence medium. The notes say they are floors, but the simulation will treat them as maxima, and both weapons are almost certainly faster or deeper. Consider recording the floor as `min` and labelling the value an estimate. https://man.fas.org/dod-101/sys/ship/weaps/mk-50.htm
9. **minor, US_TORP_MK48 carried_by: includes a boat not yet in service.** US_SSBN_COLUMBIA is not in commission at 2026-12-08. That is acceptable as a design fit, but worth a note so a 2026 scenario does not field it. (Columbia status is from general knowledge; I could not search to confirm it.)
10. **gap (not scored), US_ASW_HAAWC ioc_year is null.** I could not confirm an IOC date with fetch-only access, so the null stands. A follow-up search with a working WebSearch budget is recommended.

All other figures checked are confirmed (see table). No entry describes a non-existent or misidentified system. The status labels hold up against the pages opened: CAT cancelled, Orca in development, Mk 50 and Mk 46 limited.

## Resolution

Fix pass 2026-12-08. WebSearch and WebFetch both worked. Some publisher pages returned 403 (Naval News, EDR, USNI, Space Foundation), so other pages were used for the same facts. Validator: 0 errors, 0 warnings.

1. **Mk 54 Mod 2 propulsion: rejected, with a better citation added.** The judge is right that the two cited pages do not name SCEPS, but the claim itself is correct. Naval Technology (25 Feb 2020, https://www.naval-technology.com/news/aerojet-propulsion-mk-54/) describes Aerojet Rocketdyne's $63.2M award for an "advanced prototype stored chemical energy propulsion system (SCEPS) power plant" for the MK 54 MOD 2 ALWT. L3Harris (1 Aug 2025, https://www.l3harris.com/newsroom/editorial/2025/08/l3harris-successfully-tests-new-power-plant-system-advanced-lightweight) names the SCEPS that "will power the U.S. Navy's MK 54 MOD 2 Increment 2". The variants note now names SCEPS and cites both pages. The same two sources were added to the Mk 50 entry for its "SCEPS returns in Mk 54 Mod 2" remark.
2. **VLA warhead_kg citation: accepted.** designation-systems was dropped. The datum now cites wiki-mk54 and navaltech-mk54. Confidence was lowered from high to medium, because the figure rests on one B source plus Wikipedia and is the payload torpedo's warhead.
3. **VLA cells_per_round citation: accepted.** The non-supporting citations were replaced with weaponsystems.net, which says "Single weapon per Strike length or Tactical length cell" and "Mk 15 canister ... holds a single missile". Wikipedia's Mk 41 article was added for the general rule of one, two or four missiles per cell by diameter. Confidence was lowered from medium to low, because the explicit statement comes from a reliability-C source.
4. **Mk 50 ioc_year confidence: accepted.** Confidence was lowered to low (single reliability-C source). The note now gives the FAS test chronology (OPEVAL 1990-91, IOT&E resumed 1992) and the Wikipedia production start (1991) as context.
5. **Mk 46 ioc_year mod mismatch: accepted, recorded as range.** The value is now 1996, the Mod 5A(SW) fleet date: Seaforces gives "September 1996" and Wikipedia gives the 1996 SLEP. min is 1979 (Mod 5) and max is 1996, confidence low. The note keeps the NavWeaps dates (1984 for Mod 5, 1989 for 5A/5A(S)).
6. **Quickstrike-ER note misquote: accepted.** The War Zone wording now reads "over 40 miles" (64 km) and "nearly 50 miles" (80 km), both re-checked on the page. The note now says Navy Lookout's 40 nm figure is for Quickstrike with a wing kit and that the page does not use "-ER". Value and min/max are unchanged.
7. **CAT removal date: accepted.** "through fiscal year 2023" became "by the end of 2023", re-checked on the War Zone page, with a remark that the article does not say whether it means a calendar or fiscal year.
8. **Floors stored as values: accepted in part.** Mk 54 speed, Mk 50 speed and Mk 50 depth now carry min = value, and each note starts with "FLOOR:" and tells the simulation to treat the figure as a lower bound. The values were not raised and not relabelled as estimates, because no sourced higher figure exists (Naval Technology's 74.1 km/h is the same 40 kn) and the floors themselves are declared figures.
9. **Columbia in Mk 48 carried_by: accepted (note added).** Wikipedia (https://en.wikipedia.org/wiki/USS_District_of_Columbia_(SSBN-826)) lists SSBN-826 as under construction, about 65% complete in February 2026, with delivery targeted for 2028. The Mk 48 notes now say the class is a design fit only and should not be fielded in a 2026 scenario. It stays in carried_by as the future fit.
10. **HAAWC ioc_year gap: filled.** ioc_year is now 2022, confidence high. The Boeing release of 22 Nov 2022 (https://boeing.mediaroom.com/news-releases-statements?item=131177) says the Navy declared IOC, and The War Zone reported it the same day (https://www.twz.com/navy-p-8-poseidon-can-now-drop-winged-torpedos-in-combat).
