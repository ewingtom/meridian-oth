# Judge report: cn/platforms.surface.4.json

Auditor: independent judge. Date: 2026-12-08. File holds one entry: `CN_MM_TRAWLER` (maritime militia trawler: Sansha professional fleet plus Spratly backbone fleet).

Web access: WebFetch worked throughout. WebSearch hit the shared per-turn budget limit on the first query, so every check below comes from pages I chose and opened with WebFetch (the cited pages plus the full C4ADS/AMTI PDF, which I extracted to text). Nothing below is from memory.

Validator: `node scripts/navaldb-validate.mjs` reports 1 entry, 19 datums, 0 errors, 0 warnings.

## Verdict

This file is accurate and honestly calibrated. I re-derived 30 figures and claims from primary or top-tier sources (the full CSIS/C4ADS "Pulling Back the Curtain" report, the three AMTI annual militia reports, the AMTI Hainan update, CMSI Report No. 1, the ONI 2018 guide as reproduced by Erickson, RFA, Martinson/CIMSEC). 28 of them match. The key simulation figures all hold up: 84 purpose-built Sansha hulls, length about 59 m (55-60), beam 9-9.2 m, crew 20-22, displacement about 750 t (estimate), 1,244 kW backbone engines, daily averages of 195/232/241, no missiles or fire control, water cannon plus ramming plus stowed light arms. Nulls for speed, range and draft are correct: no reliable public figure exists. The problems are small:
1. The six sensor and weapon ids the entry points to are defined nowhere in the database.
2. The `type` code "MM" is not in SCHEMA.md's list.
3. Five of the 13 listed hull names could not be checked, and one is written in a different form from its sources ("00212"; the sources write "000212").
4. One claim (Yue Tai Yu weekly water-cannon drills reported by Vietnamese officials) is not supported by any cited source I opened.
5. A few notes overstate their sources slightly ("84 with high confidence"; Mischief Reef "above 200" in 2024).
6. The engine-power datum describes the backbone fleet but sits on an entry whose modelled variant is the Sansha hull.

Score: 8.5/10.

## Figures independently checked

| # | Entry / field | File value | My value | Source URL | Result |
|---|---|---|---|---|---|
| 1 | status.in_service | 84 (high) | DoD CMPR 2023 p.81: "at least 84 purpose-built vessels"; AMTI 2024: 84 Sansha-registered | https://www.andrewerickson.com/?p=30145 ; https://amti.csis.org/behind-the-curtain-an-update-on-hainans-maritime-militia/ | Agree |
| 2 | in_service note: 64 operating by 2018 | 64 | "64 vessels already in operation by 2018" (C4ADS p.21, from an online post) | https://c4ads.org/wp-content/uploads/2021/11/PullingBacktheCurtain-Report.pdf | Agree |
| 3 | backbone_fleet_vessels | 235 (min 185, low) | "235 or more large steel hulls" is an Erickson annotation, not verified DoD text; Guangdong 2021 quota: 185 backbone boats of 255 | https://www.andrewerickson.com/?p=30145 ; https://maritime-executive.com/editorials/no-ordinary-boats-identifying-china-s-maritime-militia | Agree (low confidence is right) |
| 4 | hainan_militia_vessels_identified | 152 (105 high + 47 likely; 69 in 2021) | 152 = 105 + 47; up from 69 | https://amti.csis.org/behind-the-curtain-an-update-on-hainans-maritime-militia/ | Agree |
| 5 | deployed_daily_average 2023 | 195, 9 features | 195, nine features | https://amti.csis.org/wherever-they-may-roam-chinas-militia-in-2023/ | Agree |
| 6 | deployed_daily_average 2024 | 232, 11 features | 232 across 11 features | https://amti.csis.org/dropping-the-act-chinas-militia-in-2024/ | Agree |
| 7 | deployed_daily_average 2025 | 241, 12 features, highest measured | 241, 12 reefs, "highest level measured in any year" | https://amti.csis.org/all-together-now-chinas-militia-in-2025/ | Agree |
| 8 | method: 45-65 m hulls, about 4 looks/month, linear interpolation | as stated | Confirmed in the 2024 and 2025 reports | https://amti.csis.org/all-together-now-chinas-militia-in-2025/ | Agree |
| 9 | roughly 300 per day (2018-21); 400 peak July 2022 | 300; 400 | "roughly 300 ... on any given day"; "peaked at 400 in early July" | https://amti.csis.org/pulling-back-the-curtain-on-chinas-maritime-militia/ ; https://amti.csis.org/the-ebb-and-flow-of-beijings-south-china-sea-militia/ | Agree |
| 10 | dimensions.length_m | 59 (55-60, high) | CMSI: largest 59 m; RFA: 00209 is 58.5 m; ONI: FT-16/FT-17 60 m, FT-18 55-59 m | https://www.andrewerickson.com/2017/03/cmsi-china-maritime-report-1-chinas-third-sea-force-the-peoples-armed-forces-maritime-militia-tethered-to-the-pla/ ; https://www.rfa.org/english/news/china/maritime-militia-05182021094638.html ; https://www.andrewerickson.com/2018/07/onis-new-2018-china-recognition-identification-guide-shows-3-different-types-of-maritime-militia-vessels/ | Agree |
| 11 | ONI type designations | FT-16 / FT-17 / FT-18 WAG, hull series 00000-00100 / 00200 / 00300 | Same | ONI via Erickson (as above) | Agree |
| 12 | dimensions.beam_m | 9.2 (9-9.2) | RFA 9.2 m; CMSI 9 m | RFA, CMSI (as above) | Agree |
| 13 | draft_m | null (CMSI assumed no more than 3 m) | CMSI footnote: draft estimated at "no more than 3 meters" | CMSI (as above) | Agree (null is correct) |
| 14 | displacement_full_t | 750 (600-1000, low, estimate) | CMSI: about 750 t largest, about 600 t smaller (estimates); C4ADS: "at least 1,000 tons each" | CMSI ; C4ADS PDF | Agree |
| 15 | displacement note: Spratly fleet averaging over 50 m and about 550 t; 48 m trawler at 577 t; SBFV minimum 200 t / 35 m | as stated | C4ADS p.~9: "averaged over 50 meters and about 550 tons"; "at least 35 meters ... at least 200 tons"; Martinson: 48 m, 577 t | C4ADS PDF ; Martinson (as above) | Agree |
| 16 | performance.engine_power_kw | 1,244 (min 1,200) | Martinson: "large (1244kW) engines typical of the backbone fleet", 63.6 m boats delivered 2017; C4ADS: subsidy band at least 55 m and 1,200 kW | Martinson ; C4ADS PDF | Agree on figure; wrong variant (see F6) |
| 17 | crew | 20 (6-22, medium) | RFA: 00209 crew 20; C4ADS: 88 personnel for 4 hulls = 22/vessel; Tanmen 11; SBFV example with 6 crew vs 15 needed for a 58 m vessel | RFA ; C4ADS PDF | Agree |
| 18 | max_speed / cruise / range | null | No figure in any source opened | n/a | Agree (nulls justified) |
| 19 | fire_control.area_sam_channels | 0 (high) | No missile, gun mount or fire-control system in any source; armament is water cannon, reinforced hull and stowed light weapons | CMSI ; https://cimsec.org/?p=27689 | Agree |
| 20 | armament: mast-mounted water cannon | fitted to professional hulls | DoD: "mast-mounted water cannons"; CMSI: "all of which boast mast-mounted water cannons" | Erickson ?p=30145 ; CMSI | Agree |
| 21 | armament: reinforced hull / rub rails | as stated | DoD "reinforced steel hulls for ramming"; CIMSEC "extra rub strakes" | Erickson ?p=30145 ; CIMSEC | Agree |
| 22 | armament: weapons room and ammunition store; "light weapons" crates | as stated | CMSI footnote (Qiongsanshayu 000212): weapons-and-equipment room and ammunition store; crates labelled "light weapons" | CMSI | Agree |
| 23 | sensors: Class B AIS | Class B | C4ADS: militia vessels "equipped with Class B transceivers" | C4ADS PDF | Agree |
| 24 | sensors: SX command system CNY 63.7 m from CASC institute; 00209 Ku-band satcom trial | as stated | RFA: CNY 63,710,000 to Space Star Technology (CASC 503rd Institute); 00209 experimental satcom per Feb 2018 EIA | RFA | Agree |
| 25 | notes: CNY 21 m per hull; salaries CNY 90,000 crew / 170,000 captain | as stated | C4ADS: 21 million CNY per vessel; CIMSEC: 90,000 / 170,000 RMB | C4ADS PDF ; CIMSEC | Agree |
| 26 | notes: 24,175 CNY/day; 280 days | as stated | C4ADS: CNY 24,175/day for at least 55 m and 1,200 kW; 280 days in specially designated waters | C4ADS PDF | Agree |
| 27 | status.note: builders; SFDC founded Feb 2015; first hulls 2015 | Chuandong, Wenchong, Xijiang, Taizhou 7816; 10 delivered 2015 | CIMSEC: Chuandong, Huangpu Wenchong, Xijiang; 10 delivered 2015. C4ADS: Taizhou 7816 contract; SFDC founded 10 Feb 2015; 12 operating by 2015 | CIMSEC ; C4ADS PDF | Agree (C4ADS says 12, not 10; minor) |
| 28 | notes: incidents (Whitsun about 200 in 2021; Thitu 95 in Dec 2018; Gem-Ver sunk by Yue Mao Bin Yu 42212, June 2019; Bowditch 2002; Impeccable March 2009) | as stated | All in C4ADS report | C4ADS PDF | Agree |
| 29 | notes: Mischief Reef "peaks above 200 in 2024-2025" | above 200 both years | 2025: four peaks above 200; 2024: peak "of 200" in late October (not above) | AMTI 2024 ; AMTI 2025 | Partial disagree (minor) |
| 30 | armament note: Vietnamese officials reported the nine Yue Tai Yu vessels of Taishan Fancheng drilling with water cannon weekly | as stated | C4ADS confirms the nine Taishan Fancheng hulls (Yue Tai Yu 18000-18999) but says nothing about water-cannon drills; nor does Wikipedia or any other cited page I opened | C4ADS PDF ; https://en.wikipedia.org/wiki/Maritime_Militia_(China) | Unsupported |

## Citation audit

| Datum / claim | Cited source | Opened? | Supports? |
|---|---|---|---|
| in_service 84 | dod-cmpr-2023-via-erickson | Yes | Yes ("at least 84 purpose-built vessels", p.81) |
| in_service note: "AMTI identified 84 ... with high confidence" | amti-hainan-militia-update-2024 | Yes | Partly. AMTI gives high confidence to every Sansha hull *with AIS data*; at least 00102 is only presumed and sits among the "likely" hulls |
| backbone_fleet_vessels 235 | dod-cmpr-2023-via-erickson | Yes | Only as Erickson's own annotation, which the file already says; low confidence is right |
| backbone min 185 | cimsec-martinson-no-ordinary-boats-2021 | Yes | Yes |
| hainan 152 / 105 / 47 | amti-hainan-militia-update-2024 | Yes | Yes |
| daily averages 195 / 232 / 241 | amti-militia-2023 / 2024 / 2025 | Yes | Yes |
| length 59 / 58.5 / 60 / 55-59 | cmsi, rfa, oni-via-erickson | Yes, all three | Yes |
| beam 9.2 | rfa | Yes | Yes |
| displacement 750 / 600 / 1,000 | cmsi, csis-amti-pulling-back-curtain | Yes (full PDF) | Yes |
| engine 1,244 kW, min 1,200 | martinson, csis report | Yes | Yes (backbone fleet only) |
| crew 20 / 22 / 6 / 15 / 11 | rfa, csis report | Yes | Yes |
| area_sam_channels 0 | csis report, cimsec-kennedy-erickson | Yes | Yes (by omission: no fire control described) |
| Yue Tai Yu water-cannon drills | entry sources (none specific) | C4ADS PDF, Wikipedia | No |

13 datums or claims audited; 1 fails outright (Yue Tai Yu drills) and 1 partly (AMTI "high confidence" wording).

## Calibration

- in_service 84 at high confidence, estimate=false: justified. DoD and AMTI agree independently. The status note already says it is unclear whether all 84 are operating (C4ADS).
- length_m high: justified (three sources agree within 1.5 m).
- beam_m medium: could be high (RFA and CMSI agree), but medium is defensible.
- displacement low/estimate: correct. All figures are analyst estimates or vague "tonnage".
- engine_power_kw medium, estimate=false: the figure is real, but it describes a different population from `variant_modelled` (see F6).
- deployed_daily_average uses min/max to carry three different years with three different feature counts (9, 11, 12). That is a time series, not a disagreement between sources. The note explains it, so this is a minor misuse of min/max.
- All nulls (draft, mast height, speeds, range, rounds) are honest: I found no published figures.

## Findings

- **F1 (major):** Dangling references. `CN_RADAR_NAV_CIVIL`, `CN_DATALINK_BEIDOU_FISHERY`, `CN_AIS_CLASS_B`, `CN_WATER_CANNON`, `CN_HULL_RAMMING` and `CN_GUN_SMALL_ARMS` are not in roster.json and are not defined in any file under data/navaldb, so the simulation cannot resolve the entry's sensors or weapons. Either add sensor/weapon entries (and roster ids) for them or mark them as placeholders.
- **F2 (minor):** `type: "MM"` is not one of the hull type codes in SCHEMA.md section 3. Add "MM" (maritime militia) to the schema, or note it as a deliberate extension.
- **F3 (minor):** The armament note says Vietnamese officials reported the nine Yue Tai Yu vessels of Taishan Fancheng Fisheries drilling with water cannon weekly. None of the cited sources I opened supports this. The C4ADS report (https://c4ads.org/wp-content/uploads/2021/11/PullingBacktheCurtain-Report.pdf) names the nine hulls but not the drills. Cite a source that actually reports this, or remove it.
- **F4 (minor):** Hull names. 00001, 00111, 00113, 00122 (AMTI Hainan update) and 00209 (RFA) are confirmed. Problems:
  - The sources write "Qiong Sansha Yu 000212" (six digits; CMSI and C4ADS), not "00212".
  - I could find no source for 00210, 00310, 00317, 00401 and 00402. The 00400 series falls outside ONI's three type series (00000-00100, 00200, 00300).
  - C4ADS names 00312, which could be used instead.
- **F5 (minor):** The in_service note says AMTI found the 84 Sansha hulls "with high confidence". AMTI actually says every Sansha-registered vessel *with AIS data* was rated high confidence, and 00102 is only presumed to exist (https://amti.csis.org/behind-the-curtain-an-update-on-hainans-maritime-militia/). The notes also say "Mischief Reef peaks above 200 in 2024-2025", but the 2024 peak was exactly 200 (https://amti.csis.org/dropping-the-act-chinas-militia-in-2024/).
- **F6 (minor):** `engine_power_kw` (1,244 kW, medium, estimate=false) is a backbone-trawler figure. The entry's `variant_modelled` is the Sansha professional hull, whose engine power is not public. The note says so, but a consumer reading `value` gets a figure for the wrong population. Consider null for the modelled variant, with 1,244 kW in the note, or rename the field to make clear it applies to the backbone fleet.
- **F7 (minor):** The status note says "First 10 Sansha hulls delivered in 2015" (CIMSEC). C4ADS says 12 were operating by 2015, and CIMSEC itself notes that AIS showed 29 "Qiongsanshayu" names by December 2015. Give it as about 10-12.
- **F8 (minor):** deployed_daily_average puts year-to-year values (with different feature counts) into min/max. Acceptable because the note explains it, but strictly this is not a source disagreement.

Confirmed and unchanged: the 84-hull Sansha programme, FT-16/17/18 types and lengths, 59 m x 9-9.2 m, 600-1,000 t, crew 20-22, AMTI counts, subsidy rules, builders, incident history, Class B AIS, the RFA satcom/SX details, and the absence of any missile, gun mount or fire-control fit.

## Resolution

Fix pass, 2026-12-08. No earlier fix pass had touched this file, so every finding below was still open. WebSearch and WebFetch both worked. The validator reports 0 errors and 0 warnings.

- **F1 (dangling ids): accepted as placeholders.** SCHEMA.md section 7 allows coining ids that follow the naming pattern. The six ids are kept, and each sensor and armament note now says it was coined here and is a placeholder until it is added to roster.json and a sensors or weapons file. Adding those entries is outside this file's scope and is still needed.
- **F2 (type "MM"): accepted (documented).** The `role` text now says "MM" (maritime militia) is a deliberate extension of the section 3 list, as "WPS" already is in cn/platforms.surface.3.json, and that it should be added to the schema. SCHEMA.md was not edited (out of scope).
- **F3 (Yue Tai Yu water-cannon drills): rejected; citation clarified.** The CSIS-hosted PDF of the same report (https://csis-website-prod.s3.amazonaws.com/s3fs-public/publication/211118_Poling_Maritime_Militia.pdf) does support the claim. It says one article cited Vietnam Fisheries Resources Surveillance officials saying the nine Yue Tai Yu vessels of Taishan Fancheng "conduct water cannon exercises weekly" and called them "shock ships". The note now gives this attribution, marks the claim as second-hand, and cites the PDF.
- **F4 (hull names): mostly rejected.** RFA's special report (https://www.rfa.org/english/news/special/maritime-militia/) names 00310 (July 2016 exercise), 00317 and 00402 (Scarborough, April 2021), 00401 and 00212 (Spratlys, April 2021), and "000210" (photo caption). All are kept, each with a note, and the source is added. 00212 is kept because RFA writes it in five digits; the note records the CMSI/C4ADS spelling "000212". 00210's note records the caption's "000210". The 00400 series lies outside ONI's 2018 three type series, but RFA's report confirms the hulls exist.
- **F5 (wording): accepted.** The in_service note now repeats AMTI's AIS-data condition and that 00102 is only presumed to exist. The notes now say Mischief Reef peaked at 200 in late October 2024 (AMTI 2024) and above 200 in 2025.
- **F6 (engine power, wrong population): accepted.** For the modelled Sansha variant, `engine_power_kw` is now null with low confidence and estimate=true. The 1,244 kW and 1,200 kW backbone figures stay in the note, which says to use them for backbone trawlers only.
- **F7 (first hulls 2015): accepted, recorded as a range.** The status note now gives about 10-12 hulls in 2015: CIMSEC says 10 were delivered, and CSIS/C4ADS says "12 of them were operating by 2015" and that SFDC was founded on 10 February 2015 (checked in the PDF text).
- **F8 (min/max as a time series): accepted (note only).** The values are unchanged. The note now says that min/max span successive years rather than a disagreement between sources, and that the 2025 value is the current one.
