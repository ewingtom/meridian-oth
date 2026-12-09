# Judge report: cn/weapons.strike.2.json

Audited 2026-12-08 by an independent judge. Web access: yes (WebSearch and WebFetch). PDFs (DoD CMPR 2023 and 2025, the USCC Guam report, and the ONI Brookes testimony) were downloaded and text-extracted with pdftotext, then searched directly.

Validator: `node scripts/navaldb-validate.mjs` reported 11 entries and 132 datums, with 0 errors and 0 warnings.

## Verdict

This is a careful, well-hedged file. Nearly every headline figure I re-derived matches top-tier sources: DoD CMPR 2023 and 2025, CSIS Missile Threat, CRS RL33153, the USCC Guam report, and ONI testimony. That covers DF-21D, DF-26, DF-17, DF-27, CJ-10, CJ-20, KD-88 and the main 3M-54E range and warhead figures. Most notes say honestly which variant a figure belongs to.

I found three problems that matter:

1. **Moskit status may be wrong (major).** The entry is marked retired with an empty `carried_by`. But April 2026 reporting says the fourth Sovremenny, Ningbo (139), has not yet been refitted. So one hull may still carry the 3M80MBE.
2. **YJ-20 identity is overstated (major).** The entry says the 2022 Type 055 missile is "now assessed" to be the YJ-20. DoD CMPR 2023 explicitly calls that launch the YJ-21, and The War Zone only says the two "align well". The entry still uses DoD's 540 nm YJ-21 figure as a YJ-20 range source.
3. **3M-54E speeds cite the wrong page (major).** The cruise and terminal speeds are cited to the CSIS YJ-18 page, which gives those numbers for the YJ-18, not the 3M-54E.

Everything else is calibration-level. **Score: 8/10.**

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| YJ20 | range_km | 1000 (1000-2000) | "at least 620 miles" (Janes-linked estimate); DoD 540 nm for the 2022 Type 055 missile | https://www.twz.com/news-features/yj-20-high-speed-anti-ship-missile-seen-in-action-on-chinas-type-055-super-destroyer ; DoD CMPR 2023 p.56 | agree on the value; max 2000 is inconsistent with the file's own note |
| YJ20 | range_km max | 2000 | Wikipedia infobox 1,500-2,000; Wikipedia body 1,000-1,500 | https://en.wikipedia.org/wiki/YJ-20 | supported only by the infobox |
| YJ20 | speed_cruise_mach | 6 | "above Mach 6" | TWZ Dec 2025 and Jul 2026 | agree |
| YJ20 | speed_terminal_mach | 9 (6-10) | "region of Mach 9"; Wikipedia Mach 6-10 | TWZ; Wikipedia | agree |
| YJ20 | carried_by 052D | yes | Fired from a Type 052D forward VLS; Aviation Week says the PLA confirmed 052D compatibility | https://www.twz.com/sea/china-fires-yj-20-hypersonic-anti-ship-missile-from-smaller-destroyer ; https://aviationweek.com/defense/missile-defense-weapons/china-fields-yj-20-hypersonic-missile-more-warships | agree |
| YJ20 | status / IOC | limited service, 2025 | "finalization test" (Dec 2025); TWZ Jul 2026: unclear whether in full service | TWZ | agree |
| YJ20 | identity of the 2022 missile | "now assessed" YJ-20 | DoD CMPR 2023: "in 2022, launched the YJ-21 hypersonic missile"; TWZ: YJ-20 "aligns well", YJ-21 name "never confirmed" | DoD CMPR 2023; https://www.twz.com/land/all-the-new-chinese-missiles-spotted-during-its-massive-military-parade-rehearsal | disagree (overstated) |
| CJ10 | range_km | 1500 (1400-2000) | DoD 2023 "approximately 1,500 km"; DoD 2025 CJ-10/CJ-100 1500-2000; CSIS HN-2C 1,400 | DoD CMPR 2023 p.66; CMPR 2025 table p.85; https://missilethreat.csis.org/missile/hong-niao/ | agree |
| CJ10 | warhead_kg | 500 (400-500) | Wikipedia 500 kg; CSIS HN-1 400 kg | https://en.wikipedia.org/wiki/CJ-10_(missile) ; CSIS | agree |
| CJ10 | cruise speed / altitude | Mach 0.8 / 20 m | CSIS HN-1 "around Mach 0.8" at "20 m" | CSIS Hong Niao | agree (family proxy, labelled as such) |
| CJ10 | GLCM force | 150 launchers / 300 missiles | 150 / 300 | DoD CMPR 2023 table | agree |
| CJ10 | carried_by 093B | yes | ONI: 24-cell VLS "capable of launching anti-ship and land-attack cruise missiles" | https://www.uscc.gov/sites/default/files/2026-03/RADM_Brookes_Testimony.pdf | agree |
| CJ20 | range_km | 1500 (1500-2000) | USCC "assessed range of 1,500 km"; Wikipedia CJ-20 >2,000 km | USCC Guam report p.? (line "CJ-20 has an assessed range of 1,500 km"); Wikipedia CJ-10 | agree |
| CJ20 | H-6K carriage | 6 | DoD 2023 "H-6K can carry six LACMs"; USCC "up to six" | DoD CMPR 2023; USCC | agree |
| CJ20 | total reach | 4000-5500 km | "H-6 with YJ-21, CJ-20 ... 4000 - 5500" | DoD CMPR 2025 table p.85 | agree |
| KD88 | range_km | 200 | Wikipedia 200 km; search corroboration (Deagel / GlobalSecurity cluster) ~200 km | https://en.wikipedia.org/wiki/KD-88 | agree (low confidence is correct) |
| KD88 | warhead / weight / length / diameter | 165 / 600 / 4.7 / 0.36 | 165 kg / 600 kg / 470 cm / 36.02 cm | Wikipedia | agree |
| KD88 | export names | TL-7 / TL-17 / CM-802AKG | TL-7 (TV), TL-17 (IIR), CM-802AKG 220 km | Wikipedia | agree |
| KD21 | per-aircraft load | 2 standard, 4 max | TWZ: "a pair ... under its center-wing pylons"; Aviationist: four seen | https://www.twz.com/air/chinas-kd-21-air-launched-ballistic-missile-appears-to-be-operational ; https://theaviationist.com/2024/07/14/chinas-h-6k-bomber-spotted-carrying-four-carrier-killer-ballistic-missiles-for-the-first-time/ | agree |
| KD21 | unit | 10th Bomber Div / 29th Regt, Anqing | same | TWZ | agree |
| KD21 | CM-401 analogue | 290 km, Mach 4-6, ~1,000 km skip-glide | "a little over 180 miles", Mach 4-6, skip-glide "around 600 miles" | TWZ | agree (approx. 965 km) |
| KD21 | range_km | 1500 (500-2000) | CRS-cited press: YJ-21 ~1,500 km (ship-launched claim); DoD 2025 reach math | CRS RL33153; CMPR 2025 | plausible; borrowed figure, low confidence is correct |
| KD21 | speed | Mach 6 cruise, terminal 6 (4-10) | CRS-cited press: cruise Mach 6, terminal Mach 10 | CRS RL33153 | agree |
| KD21 | length_m | 8.3 | Wikipedia "approx. 8.3 m" (variant unclear) | https://en.wikipedia.org/wiki/YJ-21 | agree (caveat recorded) |
| KD21 | revealed / export | May 2024; export shown at Airshow China 2024 | same | DoD CMPR 2025 text | agree |
| DF21D | range_km | 1500 (1450-2000) | DoD "exceeding 1,500 km"; CSIS 1,450-1,550; CRS >1,500 km (810 nm); CMPR 2025 1500-2000 | DoD CMPR 2023 p.66; https://missilethreat.csis.org/missile/df-21/ ; CRS | agree |
| DF21D | min_range_km | 500 | CSIS 500 km (DF-21 family) | CSIS | agree |
| DF21D | warhead / weight / length / dia | 600 / 14700 / 10.7 / 1.4 | 600 kg / 14,700 kg / 10.7 m / 1.4 m (family) | CSIS DF-21 | agree |
| DF21D | CEP | ~20 m | "may have" 20 m CEP | CSIS | agree |
| DF21D | speeds | Mach 10 / terminal 5 (2-10) | Wikipedia Mach 10 pre-reentry; Mach 8-15 re-entry; "not faster than Mach 5"; ~Mach 2 at 3-5 km | https://en.wikipedia.org/wiki/DF-21 | agree |
| DF21D | NATO name | CSS-5 Mod 5 | DoD: "CSS-5 Mod 5 (DF-21D)" (Wikipedia says Mod 4) | DoD CMPR 2023 | agree with DoD |
| DF21D | IOC | 2010 (2006-2010) | USCC "In 2010 China deployed"; CSIS 2006 | USCC; CSIS | agree |
| DF26 | range_km | 4000 (3000-5000) | CSIS 4,000; DoD 3,000-4,000; CRS 3,000-4,000; Bulletin ~4,000 | CSIS; DoD CMPR 2023 & 2025; CRS; Bulletin | agree |
| DF26 | payload | 1200 (1200-1800) | CSIS 1,200-1,800 | https://missilethreat.csis.org/missile/dong-feng-26-df-26/ | agree |
| DF26 | weight / length / dia | 20000 / 14 / 1.4 | 20,000 / 14 / 1.4 "per Chinese sources" | CSIS | agree |
| DF26 | CEP | 150-450 m | USCC/CSIS 150-450 m | USCC; CSIS | agree |
| DF26 | IOC | 2016 | DoD "revealed in 2015 and fielded in 2016" | DoD CMPR 2023 | agree |
| DF26 | force | 250 launchers / 500 missiles | DoD 2023 IRBM 250 / 500; Bulletin ~250 launchers, 7 brigades | DoD; Bulletin | agree |
| DF17 | range_km | 1800 (1500-2500) | CSIS 1,800-2,500; CMPR 2025 1500-2000 | https://missilethreat.csis.org/missile/df-17/ ; CMPR 2025 | agree |
| DF17 | glide speed / altitude | Mach 5-10 / 60 km | Mach 5-10; "around 60 km" | CSIS | agree |
| DF17 | weight / length | 15000 / 11 | 15,000 kg / 11 m | CSIS | agree |
| DF17 | IOC | 2020 (2019-2020) | DoD "fielded in 2020"; CSIS "In Service 2019" | DoD CMPR 2023; CSIS | agree |
| DF17 | tests | at least 9 (2014-2017) | same | CSIS | agree |
| DF27 | range_km | 5000 (5000-8000) | DoD 2023 5,000-8,000 range class; CMPR 2025 "ICBM 5000-8000 Land attack/Anti-ship" | DoD CMPR 2023 p.67; CMPR 2025 p.85 | agree |
| DF27 | Feb 2023 test | ~2,100 km in ~12 min | Bulletin: ~12 minutes, ~2,100 km; leaked assessment "likely fielded in limited numbers in 2022"; SCMP claim of 2019 | https://thebulletin.org/premium/2025-03/chinese-nuclear-weapons-2025/ ; https://missiledefenseadvocacy.org/missile-threat-and-proliferation/todays-missile-threat/china/df-27/ | agree |
| DF27 | NATO name | CH-SS-X-24 | CH-SS-X-24 | https://en.wikipedia.org/wiki/DF-27 | agree |
| MOSKIT | range_km | 120 (120-240) | Naval Technology 10-120 km; Wikipedia 3M80E 120, 3M80MVE 140/240; Sovremenny article 3M80MBE 200 | https://www.naval-technology.com/projects/sovremenny/ ; https://en.wikipedia.org/wiki/P-270_Moskit ; https://en.wikipedia.org/wiki/Sovremenny-class_destroyer | agree for 956E; see finding 4 |
| MOSKIT | speed | 2.2 (2-3) | Wikipedia Mach 2.2 low / Mach 3 high; Naval Technology Mach 2-2.5 | same | agree |
| MOSKIT | warhead / weight | 300 / 4000 (3970-4500) | 300 kg; 4,000 kg (Naval Technology); 4,150 / 3,970 / 4,500 (Wikipedia) | same | agree |
| MOSKIT | length / diameter | 9.385 (to 9.745) / 0.8 | 9.385 specs, 9.745 infobox; 0.8 m | Wikipedia | agree |
| MOSKIT | status / carried_by | retired / [] | Fuzhou: 8 P-270 replaced by 8 YJ-12 (Mar 2022); Taizhou refit with YJ-12 unveiled 24 Apr 2026; **Ningbo (139) "expected to undergo a similar upgrade in the near future"** (Apr 2026); Army Recognition says Ningbo has 48 cells | https://www.globaltimes.cn/page/202203/1255081.shtml ; https://armyrecognition.com/news/navy-news/2026/china-replaces-all-russian-systems-on-taizhou-destroyer-to-gain-wider-and-faster-missile-coverage ; https://www.thedefensenews.com/amp/PLAN-Unveils-Fully-Modernized-Taizhou-Destroyer-During-Navys-77th-Anniversary/ | disagree (contested; "retired" is premature) |
| 3M54E | range_km | 220 (220-300) | CSIS 220 km; DoD SS-N-27b 120 nm; Wikipedia table 300 | https://missilethreat.csis.org/missile/ss-n-27-sizzler/ ; DoD CMPR 2023 p.56 | agree |
| 3M54E | warhead | 200 | CSIS 200 kg | CSIS | agree |
| 3M54E | length / diameter | 8.2 / 0.534 (0.514-0.534) | CSIS 8.2 m; 0.534 (3M54); 0.514 (CSIS YJ-18 page) | CSIS | agree |
| 3M54E | launch_weight | 1930 (1579-2300) | CSIS: 1,930 / 1,920 for the **3M54** (SS-N-27A), 1,579 attributed to 3M-54E on the YJ-18 page | CSIS SS-N-27; https://missilethreat.csis.org/missile/yj-18/ | partly; value is for the domestic 3M54 |
| 3M54E | speed cruise / terminal | 0.8 / 2.5 (2.5-3) | CSIS YJ-18 page gives Mach 0.8 / 2.5-3.0 **for the YJ-18 only**; Russian export catalogue (via search) Club-S 210-270 m/s cruise and Mach 2.9 terminal for the 3M-54E | CSIS YJ-18; https://esp.fsvts.gov.ru/catalog/1113.en.html (search snippet only; page timed out) | value plausible, citation wrong |
| 3M54E | carriers | 8 of 12 Kilos; first 2 retired | "Eight of the PLAN's 12 KILO-class SSs are equipped with ... SS-N-27b"; "In late 2021, the PLAN retired the first two KILO" | DoD CMPR 2023 | agree |
| 3M54E | min_range | 20 | CSIS 20 km for 3M54 (SS-N-27A) | CSIS | agree (variant caveat recorded) |

## Citation audit

I opened each cited page below and checked that it states the figure.

| Datum | Cited source | Supports? |
|---|---|---|
| YJ20 range ≥620 mi, Mach 6 / Mach 9 | twz-yj20-type055-2025 | Yes |
| YJ20 052D launch; status unclear | twz-yj20-052d-2026 | Yes |
| YJ20 540 nm | dod-cmpr-2023 | Yes, but DoD attributes the launch to the YJ-21 (see finding 2) |
| YJ20 052D confirmation | avweek-yj20-052d-2026 | Yes (abstract) |
| YJ20 triple-pack submarine VLS | twz-parade-rehearsal-2025 | Yes |
| CJ10 range ~1,500 km; GLCM 150/300 | dod-cmpr-2023 | Yes |
| CJ10/CJ100 1500-2000; H-6 + CJ-20 4000-5500 | dod-cmpr-2025 | Yes (table p.85) |
| HN-1 Mach 0.8 / 20 m / 400 kg; HN-2C 1,400 km | csis-mt-hongniao | Yes |
| CJ-10 500 kg, 10 m CEP, CJ-20 >2,000 km | wiki-cj10 | Yes |
| CJ-20 1,500 km; up to six on H-6K; 36 H-6K | uscc-guam-2016 | Yes |
| 093B 24-cell VLS for LACM | oni-brookes-uscc-2026 | Yes |
| KD-88 200 km / 165 kg / 600 kg / 4.7 m / 0.3602 m / 2006 | wiki-kd88 | Yes |
| KD-21 two per aircraft, 29th Regt, CM-401 figures | twz-kd21-operational-2025 | Yes (CM-401 skip-glide is "around 600 miles", i.e. about 965 km, which matches "about 1,000 km") |
| KD-21 four per aircraft | aviationist-kd21-four-2024 | Yes |
| YJ-21 1,500 km, Mach 6/10 | crs-rl33153 | Yes (press report cited by CRS) |
| DF-21D 1,450-1,550 km, 500 km min, 600 kg, 14,700 kg, 20 m CEP, 2006 | csis-mt-df21 | Yes |
| DF-21D Mach 10, Mach 5, Mach 2 | wiki-df21 | Yes |
| DF-26 4,000 km, 1,200-1,800 kg, 20 t, 14 m, 1.4 m, 12-18 launchers per brigade | csis-mt-df26 | Yes |
| DF-26 150-450 m CEP; DF-21D 2010 | uscc-guam-2016 | Yes |
| DF-26 "highly precise theater weapon" | dod-cmpr-2025 | Yes |
| DF-17 1,800-2,500 km, Mach 5-10, 60 km, 15 t, 11 m | csis-mt-df17 | Yes |
| DF-27 2,100 km / 12 min; fielded 2022 (leak); SCMP 2019 | bulletin-nn-china-2025 | Yes |
| DF-27 5,000-8,000 km | dod-cmpr-2023, dod-cmpr-2025 | Yes |
| Moskit 10-120 km, 300 kg, 4,000 kg, 20 m, Mach 2-2.5 | navtech-sovremenny | Yes |
| Moskit 3M80MBE 200 km | wiki-moskit | **No.** The figure is in wiki-sovremenny, not the Moskit article. It is cited together with wiki-sovremenny, so this is minor. |
| Fuzhou 8 P-270 replaced by 8 YJ-12 | globaltimes-fuzhou-2022 | Yes |
| Taizhou 24 Apr 2026, YJ-12, Moskit 120-240 km / ~4 t | armyrec-taizhou-2026 | Yes |
| 3M-54E 220 km / 200 kg / 8.2 m | csis-mt-ss-n-27 | Yes |
| 3M-54E cruise Mach 0.8, terminal Mach 2.5-3 | csis-mt-yj18 | **No.** The page gives these speeds for the YJ-18, not the 3M-54E. |
| 3M-54E cruise Mach 0.8 | wiki-kalibr | **No.** Wikipedia gives no 3M-54E cruise speed; its Mach 0.8 is the terminal speed of the 3M-54E1. |
| 8 of 12 Kilos with SS-N-27b | dod-cmpr-2023 | Yes |
| Older Russian-built subs retired by ~2027 | oni-brookes-uscc-2026 | Partly. ONI says the force will grow by 2027 "while retiring older Chinese and Russian built submarines"; it does not say all will be gone by then. |

## Findings

1. **MAJOR: CN_ASM_MOSKIT `status` / `carried_by`.** The entry is "retired" with empty `carried_by`. The note itself admits that Moskit removal on Ningbo (139) is unconfirmed. April 2026 coverage of the Taizhou unveiling says Ningbo "is expected to undergo a similar upgrade in the near future" (https://www.thedefensenews.com/amp/PLAN-Unveils-Fully-Modernized-Taizhou-Destroyer-During-Navys-77th-Anniversary/). Army Recognition says Ningbo has the 48-cell fit but does not say its Moskit launchers were swapped. A 2026 scenario following this file would arm all four hulls with YJ-12.
   **Correction:** set status to "limited service" (being withdrawn). Keep CN_DDG_SOVREMENNY in `carried_by`, with a note restricting it to Ningbo (3M80MBE) until a refit is confirmed.
2. **MAJOR: CN_ASM_YJ20 identity and range sourcing.** `variants_note` says the April 2022 Type 055 missile "is now assessed to have been the YJ-20". The War Zone says only that the YJ-20 "aligns well" with it and that the YJ-21 name was never confirmed (https://www.twz.com/land/all-the-new-chinese-missiles-spotted-during-its-massive-military-parade-rehearsal). DoD CMPR 2023 explicitly says that in 2022 the PLAN "launched the YJ-21 hypersonic missile". The entry also overlaps the roster's CN_ASBM_YJ21 ship-launched entry, and it uses DoD's 540 nm figure as YJ-20 evidence.
   **Correction:** reword to "possibly the same weapon (analyst view)". Keep the DoD 540 nm figure as corroboration only. Lower `range_km` confidence to low: the only YJ-20-specific figure is one Janes-derived estimate.
3. **MAJOR (citation): CN_ASM_3M54E `speed_cruise_mach` and `speed_terminal_mach`.** These cite csis-mt-yj18, but that page gives Mach 0.8 cruise and Mach 2.5-3.0 terminal for the YJ-18, not the 3M-54E (https://missilethreat.csis.org/missile/yj-18/). They also cite wiki-kalibr, which gives no 3M-54E cruise speed; its Mach 0.8 is the 3M-54E1 terminal speed. The values themselves are plausible: search results relay the Russian export catalogue's Club-S cruise speed of 210-270 m/s and a Mach 2.9 terminal speed for the 3M-54E (https://esp.fsvts.gov.ru/catalog/1113.en.html; the page timed out, so this is a search snippet only).
   **Correction:** cite a source that actually describes the 3M-54E, set terminal to max 2.9, mark both as estimates, and lower confidence to low.
4. **MINOR: CN_ASM_MOSKIT `range_km`.** The value of 120 km is the 3M80E on the 956E ships, which are confirmed refitted. The only hull that may still carry Moskit is the 956EM Ningbo, whose 3M80MBE is credited with 200 km (https://en.wikipedia.org/wiki/Sovremenny-class_destroyer). The 200 km figure is also attributed to wiki-moskit, which does not contain it.
5. **MINOR: CN_ASM_YJ20 `range_km.max`.** The max of 2000 contradicts the file's own note that anything above about 1,500 km is unsupported. **Correction:** set max to 1500, or record 2000 only in the note as an infobox outlier.
6. **MINOR: CN_ASM_3M54E `launch_weight_kg`.** The value of 1930 is CSIS's figure for the domestic three-stage 3M54 (SS-N-27A). CSIS attributes 1,579 kg to the 3M-54E (YJ-18 page). The note discloses this, but the headline value is for the wrong variant.
7. **MINOR: CN_ASM_3M54E notes.** "ONI projected ... older Russian-built submarines will be retired by about 2027" overstates the testimony. ONI only says the force will grow by 2027 "while retiring older Chinese and Russian built submarines" (https://www.uscc.gov/sites/default/files/2026-03/RADM_Brookes_Testimony.pdf).
8. **MINOR: CN_ASM_KD21 `range_km`.** The 1,500 km value comes from press claims about the ship-launched YJ-21 (CRS), not the air-launched round. It is correctly labelled low confidence and an estimate, and the note says where it comes from. No change is required beyond noting that the true figure may be far lower (CM-401 class).

## Confirmed without issue

- **DF-21D:** all numeric fields, plus the CSS-5 Mod 5 designation per DoD.
- **DF-26:** all fields.
- **DF-17:** all fields.
- **DF-27:** range class, test data, NATO name and fielding chronology.
- **CJ-10 and CJ-20:** ranges, warhead, carriage and reach.
- **KD-88:** all infobox figures and export names (single-source and correctly labelled low).
- **KD-21:** carriage, unit and chronology.
- **YJ-20:** speeds and platforms.
- **3M-54E:** range, warhead, length and the Kilo fit.

## Resolution

Resolved 2026-12-08. The WebSearch budget for this run was used up after one query, so this pass relied on WebFetch of pages chosen directly: The Defense News Taizhou article, the Wikipedia Sovremenny-class, P-270, 3M-54 Kalibr and Russian Kalibr pages, CSIS YJ-18 and SS-N-27, The War Zone parade-rehearsal article, the DoD CMPR 2023 PDF (text extracted), the ONI Brookes testimony PDF, and CRS RL33153. The Russian export catalogue (esp.fsvts.gov.ru) and Military Today timed out, and GlobalSecurity returned 403. The validator reports 0 errors and 0 warnings.

1. **CN_ASM_MOSKIT status / carried_by (MAJOR): accepted.** The Defense News (25 April 2026) confirms that Ningbo (139) "is expected to undergo a similar upgrade in the near future." Status is now `limited service` and `carried_by` is `["CN_DDG_SOVREMENNY"]`. The notes restrict this to Ningbo with the 3M80MBE (about 200 km) and arm the other three hulls with CN_ASM_YJ12. Added source `defensenews-taizhou-2026`.
2. **CN_ASM_YJ20 identity / range sourcing (MAJOR): accepted.** The CMPR 2023 text confirms the judge's reading: DoD says the PLAN "launched the YJ-21 hypersonic missile" in 2022, and gives 540 NM for the Renhai ASBM. The War Zone says only that the YJ-20 "aligns well" with that missile. `variants_note` now calls them "possibly the same weapon (analyst view)" and flags the overlap with CN_ASBM_YJ21. The DoD 540 nm figure is now described as corroboration only. `range_km` confidence is lowered to low, and the summary notes are reworded to match.
3. **CN_ASM_3M54E speeds (MAJOR): accepted, with a different source.** CSIS's Mach 0.8 / 2.5-3.0 belongs to the YJ-18, and English Wikipedia gives no 3M-54E cruise speed. Both points are confirmed. The export catalogue would not load, so the new source is the Russian Wikipedia Kalibr table (`wiki-ru-kalibr`), which gives the 3M-54E as Mach 0.8 cruise and Mach 2.9 at the target.
   - Cruise is now 0.8, low confidence, estimate.
   - Terminal is now 2.9 (min 2.5, max 2.9), low confidence, estimate. The CSIS YJ-18 figure is kept only as an analogue bound.
   - Both rest on a reliability-C source, so they stay low.
4. **CN_ASM_MOSKIT range_km (minor): accepted.** The P-270 Wikipedia page does not contain 200 km; the Sovremenny-class page does ("from 120 km ... to 200 km"). The note now credits the 200 km figure to the Sovremenny-class page, says the 120 km 956E ships are refitted, and says to use 200 km for Ningbo. The value is unchanged at 120 (the as-delivered 3M80E), because the range already spans 120-240.
5. **CN_ASM_YJ20 range_km.max (minor): accepted.** `max` is now 1500. The 2,000 km infobox figure appears only in the note, as an outlier.
6. **CN_ASM_3M54E launch_weight_kg (minor): recorded as range.** The judge is right that 1,930 kg is CSIS's figure for the domestic 3M54. The CSIS SS-N-27 page gives no 3M-54E weight. However, the CSIS YJ-18 page's 1,579 kg matches CSIS's 1,570 kg for the shorter 3M54M1. Russian Wikipedia gives 2,000 kg for the 3M-54E and 1,500 kg for the 3M-54E1, which fits the 8.2 m three-stage round better. The value is now 2000 (min 1579, max 2300), low confidence, with both figures cited and the disagreement explained.
7. **CN_ASM_3M54E notes, ONI (minor): accepted.** The testimony text was checked. The note now quotes ONI: the force is projected to reach roughly 70 submarines by 2027 "while retiring older Chinese and Russian built submarines". It no longer implies a 2027 end date.
8. **CN_ASM_KD21 range_km (minor): accepted (note only).** CRS relays the 1,500 km press claim for the YJ-21 fired from a Type 055, which is the ship-launched round. The value stays at 1500, low confidence, estimate, because no source gives a better air-launched central figure. The note now says the figure is ship-launched, may be far too high, and that DoD's total reach minus the H-6K radius (about 500-2,000 km) is the better bound.
