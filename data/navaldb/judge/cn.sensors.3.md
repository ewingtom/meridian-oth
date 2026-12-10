# Judge report: cn/sensors.3.json

Judge date: 2026-12-08. File generated 2026-12-04. 10 entries, 77 datums.
Validator (`node scripts/navaldb-validate.mjs`): **0 errors, 0 warnings** (high 4 / medium 16 / low 57; 66 estimates; 39 null).

**Web access note:** the shared WebSearch budget for this turn ran out on my first search. All checking below was done with WebFetch on pages I chose, plus local `pdftotext` extraction of the PDFs that WebFetch downloaded (Dahm USCC testimony 2024, DoD CMPR 2025, Stokes/Project 2049 2009, JHU/APL Dahm 2020). I could not open the RUSI 2020 PDF, CSIS ChinaPower, The Aviationist, Asia Times, APA or the CMSI report in this pass.

## Verdict

This is a careful, conservative file. It deliberately leaves the fighter and bomber radar performance figures null, because no reliable public source gives them. Every non-null figure I traced appears in the cited source with the stated wording. That covers the Dahm satellite counts and resolutions, the CMPR 2025 ISR-satellite totals, Stokes's 3,000 km skywave and 400 km surface-wave figures, the IISS fleet counts as relayed by Wikipedia, the CIMSEC glider ranges, and Sutton's and TWZ's Underwater Great Wall figures. Confidence labels are mostly well calibrated, and contested values are shown as min/max with explanatory notes. There is one material problem. The Yaogan-31/-40 "NOSS-type triplet" count of 15 is a March 2024 figure. By December 2026, Wikipedia's launch table lists four Yaogan-40 triplets (Sept 2023, May 2025, Sept 2025, Sept 2026) on top of four Yaogan-31 triplets, which makes about 24 satellites. The remaining issues are minor:
- the KJ-500 "radome" diameter is really the radar diameter;
- the J-20 T/R-module max (2,200) is an upgrade-potential figure, not the fitted radar;
- the KJ-600 600 km range comes from an export display model (labelled as such, but stored as the value);
- the skywave max range ignores that Dahm's 3,000 km is measured from the coast and the sites are 1,000 km inland;
- a KJ-600 airframe code was left out.

No entry describes a nonexistent or misidentified system.

## Figures independently checked

| Entry | Field | File value | My value | Source | Agree? |
|---|---|---|---|---|---|
| CN_RADAR_J20 | tr_modules | 1856 (max 2200) | Janes via Wikipedia: "Type 1475 (KLJ-5) 100kW AESA with 1856 T/R modules"; 2000-2200 is what the nose "could be upgraded to accept" | https://en.wikipedia.org/wiki/Chengdu_J-20 | Agree on value; max misapplied (minor) |
| CN_RADAR_KJ500 | ioc_year | 2015 (2014-2015) | APL: PLAAF first KJ-500 2015; TWZ: PLAAF end 2014, PLAN late 2015 | https://www.jhuapl.edu/sites/default/files/2022-12/SpecialMissionAircraftandUnmannedSystems.pdf ; https://www.twz.com/chinas-massive-fleet-of-radar-planes-and-the-strategy-behind-it | Agree |
| CN_RADAR_KJ500 | instrumented_range_km | 470 | zh-wiki 探測距離 470 km; TWZ gives 470 km for KJ-2000 Type 88 radar | https://zh.wikipedia.org/wiki/空警-500 | Agree (recycling caveat correctly noted) |
| CN_RADAR_KJ500 | range vs 1 m2 | 480 | CMA: "480km for a 1m2 target" | https://chinese-military-aviation.blogspot.com/p/surveillance-aircraft-ii.html | Agree |
| CN_RADAR_KJ500 | antenna_diameter_m | 7.8 (note says radome) | zh-wiki: 雷达直径 约7.8米 (radar diameter) | https://zh.wikipedia.org/wiki/空警-500 | Value agrees; wording wrong (minor) |
| CN_RADAR_KJ500 | on_station_endurance_h | 10 (10-12) | Dahm: about ten hours of mission endurance; zh-wiki 12 h max cruise | Dahm PDF https://www.uscc.gov/sites/default/files/2024-03/J.Michael_Dahm_Testimony.pdf ; zh-wiki | Agree |
| CN_RADAR_KJ500 | units_in_service | 60 (40-65) | IISS MB2025 via Wikipedia 60+ (40 PLAAF + 20+ KJ-500H); RUSI: closer to 50 in late 2025; TWZ: >40 built in 2023 | https://en.wikipedia.org/wiki/Shaanxi_KJ-500 ; https://www.rusi.org/explore-our-research/publications/insights-papers/evolution-russian-and-chinese-air-power-threats | Agree |
| CN_RADAR_KJ600 | range vs air target | 600 (500-600) | zh-wiki: export model about 600 km; Ming Pao headline 500 km; service set reportedly weaker | https://zh.wikipedia.org/wiki/空警-600 | Agree with source; it is an export-model figure (minor) |
| CN_RADAR_KJ600 | units_in_service | 6 (4-10) | en-wiki: at least six prototypes (FlightGlobal Apr 2026); zh-wiki 7+; CMA: 7101-7106 plus codes 10, 11, 12, 81, 82 | https://en.wikipedia.org/wiki/Xi%27an_KJ-600 ; CMA page above | Broadly agree; code 81 omitted (minor) |
| CN_RADAR_KJ600 | first_flight_year | 2020 | 29 Aug 2020 (Wikipedia, TWZ) | en-wiki, TWZ | Agree |
| CN_RADAR_KQ200 | sonobuoy_capacity | 100 | 100 SQ-4/SQ-5 in four rotary cabinets | https://en.wikipedia.org/wiki/Shaanxi_KQ-200 | Agree (CMSI primary not opened, as file says) |
| CN_RADAR_KQ200 | crew | 13 | 11 mission + 2 flight | en-wiki KQ-200 | Agree |
| CN_RADAR_KQ200 | on_station_endurance_h | 8 (8-10) | "8+ hours"; Dahm about ten hours for the Y-9 family | en-wiki; Dahm | Agree |
| CN_RADAR_KQ200 | units_in_service | 30 (30-40) | IISS MB2026 via Wikipedia "30+"; Dahm "dozens" | en-wiki; Dahm | Agree |
| CN_RADAR_KQ200 | ioc_year | 2015 | APL: PLANAF first KQ-200 in 2015; Defense News: production seen early 2015, service later that year unconfirmed | APL PDF; https://www.defensenews.com/space/2017/06/22/china-deploys-new-anti-submarine-aircraft-to-fringes-of-south-china-sea/ | Agree |
| CN_RADAR_KQ200 | esm_comms (blade antennas) | at least 19 | APL: "At least nineteen VHF/UHF blade antennae" | APL PDF | Agree |
| CN_SAT_YAOGAN | isr_satellites_total | 500 (359-500) | CMPR 2025: 67 launched in 2024, "total ... more than 500"; also "more than 359" as of Jan 2024 | https://www.andrewerickson.com/wp-content/uploads/2025/12/China-Military-Power-Report_20251223.pdf | Agree |
| CN_SAT_YAOGAN | geo_isr_satellites | 14 | Dahm: from six in 2020 to fourteen | Dahm PDF | Agree |
| CN_SAT_YAOGAN | leo launched since 2018 | 213 | Dahm: 213, 162 since 2021 | Dahm PDF | Agree |
| CN_SAT_YAOGAN | yaogan30_elint_satellites | 30 | Dahm: "thirty Yaogan-30 satellites"; wiki launch table 30-1 to 30-10 | Dahm; https://en.wikipedia.org/wiki/Yaogan | Agree |
| CN_SAT_YAOGAN | yaogan30_orbit_altitude_km | 600 (590-610) | wiki: about 592-609 km, 35.0 deg | wiki Yaogan | Agree |
| CN_SAT_YAOGAN | noss_type_triplet_satellites | 15 | Dahm (Mar 2024): 15. Wikipedia: Yaogan-31 x4 triplets (2018, 2021 x3) + Yaogan-40 triplets on 10 Sep 2023, 11 May 2025, 6 Sep 2025, 24 Sep 2026 = 24 | Dahm; https://en.wikipedia.org/wiki/Yaogan | **Disagree: stale; about 24 as of Dec 2026** |
| CN_SAT_YAOGAN | multi_int_train_satellites | 45 | Dahm: five triplets per series of Yaogan-35/-36/-39, forty-five | Dahm | Agree (Mar 2024 count) |
| CN_SAT_YAOGAN | leo_sar_satellites | 8 | Dahm: four Yaogan-33 and four Yaogan-34 | Dahm | Agree (Mar 2024 count) |
| CN_SAT_YAOGAN | jilin1_satellites | 100 (100-130) | CMPR 2025 and Dahm: over 100; wiki 130 as of 15 Jun 2023, goal 300 | CMPR 2025; https://en.wikipedia.org/wiki/Jilin-1 | Agree |
| CN_SAT_YAOGAN | yaogan41 / gaofen13 / ludi tance-4 resolution | 2.5 / 15 / 20 m | Dahm: 2.5-meter, 15-meter, 20-meter (all "reportedly") | Dahm | Agree |
| CN_SAT_YAOGAN | jilin1 / gaofen11 resolution | 0.75 / 0.1 m | Dahm: 75 cm; Gaofen-11 "purported" 10 cm | Dahm; Jilin-1 wiki (about 0.75 m) | Agree |
| CN_OTH_SKYWAVE | instrumented_range_km | 3000 (1000-3000) | Stokes: wide-area surveillance "can extend out to 3,000km"; experimental set tracked aircraft at 1,000 km. Dahm: up to 3,000 km **from the Chinese coast**, sites 1,000 km inland | https://project2049.net/wp-content/uploads/2018/06/chinese_anti_ship_ballistic_missile_asbm.pdf ; Dahm | Agree on value; max understates Dahm (minor) |
| CN_OTH_SKYWAVE | surface-wave range | 400 | Stokes: surface-wave systems "usually have a surveillance range no more than 400km" | Stokes PDF | Agree |
| CN_SOSUS_UGW | claimed_range_deep_ocean_sensors_km | 1000 | TWZ: "more than 620 miles away" (Challenger Deep and Yap, since 2016) | https://www.twz.com/17903/china-reveals-it-has-two-underwater-listening-devices-within-range-of-guam | Agree |
| CN_SOSUS_UGW | glider range vs surface ships | 11 (6.5-14.4) | CIMSEC: 6.5 / 11.4 / 11.2 / 14.4 km | https://cimsec.org/gliders-with-ears-a-new-tool-in-chinas-quest-for-undersea-security/ | Agree |
| CN_SOSUS_UGW | max_sensor_depth_m | 2000 (2000-3000) | Sutton: depths up to 2,000 m; CIMSEC: tests at 800/1,200 m, 4,000 m patent | http://www.hisutton.com/Cn_Underwater_Great_Wall.html | Agree |
| CN_SOSUS_UGW | programme_cost_cny_billion | 2 | Sutton: 2bn yuan (US$313m); TWZ: 2 billion yuan, more than $300 million | Sutton; TWZ | Agree |
| CN_DATALINK | jids_fielding_year | 2007 (2007-2012) | Dahm: "In 2007, the PLA began fielding a joint datalink system that is similar to, if not based on, ... Link-16/JTIDS"; Type 052D wiki: JSIDLS certified June 2012 | Dahm; https://en.wikipedia.org/wiki/Type_052D_destroyer | Agree |
| CN_DATALINK | DTS-03 attestation | "may now be incorporating" | Dahm names DTS-03, developed by CETC | Dahm | Agree |
| CN_RADAR_J16 (notes) | J-16 + PL-17 reach | 1,400 km | CMPR 2025 table: "J-16 with PL-17 ... 1400 ... Anti-air, HVAA" | CMPR 2025 | Agree |
| CN_RADAR_H6K (notes) | H-6 + YJ-12/YJ-83 reach | 3,100-4,000 km | CMPR 2025 table: 3100-4000 | CMPR 2025 | Agree |

40 figures checked; 38 confirmed as stated. One is stale (the triplet count), and one value is right but its description is wrong (KJ-500 radar vs radome).

## Citation audit

| Source id | Datum(s) checked | Result |
|---|---|---|
| uscc-dahm-c4isr-2024 | GEO 14, LEO 213, YG-30 30, triplets 15, trains 45, SAR 8, resolutions, OTH 3000 km / 1000 km inland, Y-9 ten hours, JIDS 2007, DTS-03, KQ-200 "dozens", 359 | All supported (text extracted from PDF) |
| dod-cmpr-2025 | >500 ISR satellites, >100 Jilin-1, skywave first-to-second island chain, J-16/PL-17 1,400 km, H-6 3,100-4,000 km | All supported |
| project2049-stokes-asbm-2009 | 3,000 km, 1,000 km experimental, 400 km surface wave, 2.5 km receive array 100 km from transmitter, "at least one skywave and one surface wave" | All supported |
| wiki-kj500 | 60+, 40 + 20+ KJ-500H, half KJ-500A in 2026 | Supported |
| wiki-zh-kj500 | 470 km, 12 h, 38th Institute | Supported; **7.8 m is "雷达直径" (radar diameter), not radome** (minor mismatch) |
| cma-surveillance-aircraft-2 | 480 km / 1 m2; KJ-600 KLC-7, GaN, 7101-7106, codes | Supported, except the file lists codes 10/11/12/82 and the page also lists 81 |
| wiki-kj600 | first flight 29 Aug 2020, at least six prototypes (FlightGlobal Apr 2026) | Supported |
| wiki-zh-kj600 | 600 km export model, 500 km Ming Pao, single-face service array, 7+, CEC speculation | Supported |
| wiki-chengdu-j20 | 1856 T/R, 100 kW, 2000-2200 | Supported |
| twz-aew-fleet-2023 | KJ-500 18-20 PLAAF / about 25 PLAN / >40 built; 2014/2015 service; 470 km KJ-2000; KJ-600 single rotating antenna, "allegedly" KLC-7 | Supported |
| rusi-bronk-air-power-threats-2026 | about 40 by mid-2023, "closer to 50" late 2025 | Supported |
| wiki-kq200 | 100 sonobuoys, 13 crew, 8+ h, 5,000 km, 30+ (IISS 2026), 2015 | Supported |
| jhuapl-dahm-sma-2020 | first KJ-500 2015, first KQ-200 2015, nineteen blade antennas | Supported |
| defnews-y8q-2017 | Hanzhong early 2015, service later that year unconfirmed | Supported |
| cimsec-gliders-with-ears-2022 | glider ranges, 800/1,200 m tests, 4,000 m patent | Supported |
| twz-guam-listening-2018 | 620 miles, Challenger Deep / Yap, 2 bn yuan | Supported (TWZ says ">$300 million"; the $313m figure is Sutton's, and the file attributes it jointly; trivial) |
| hisutton-underwater-great-wall-2018 | 2,000 m, 2bn yuan / $313m | Supported |
| wiki-jilin-1 | 130 as of Jun 2023, goal 300 | Supported |
| wiki-yaogan | YG-30 orbits; YG-31 / YG-40 launches; L-band earliest SAR | Supported. The same page shows the triplet count is now higher than the stored 15 |
| wiki-type052d | JSIDLS / NCTDL, June 2012 certification | Supported |

20 sources audited, 0 fully failed. One wording mismatch (wiki-zh-kj500). Not opened: aviationist-fujian-flight-ops-2025, csis-chinapower-j20, rusi-2020 PDF, asiatimes, apa-badger, CMSI.

## Calibration

- The null-heavy treatment of J-20, J-16, H-6K and KQ-200 radar performance is correct. I found no reliable public figures for them.
- `isr_satellites_total` and `jilin1_satellites` at **high**: justified (DoD plus Dahm agree).
- `yaogan30_elint_satellites` at **high**: justified (Dahm plus the Wikipedia launch table).
- KJ-500 range at low/estimate with the KJ-2000 recycling caveat: well calibrated.
- `noss_type_triplet_satellites`, `multi_int_train_satellites` and `leo_sar_satellites` are March 2024 snapshots, stored at medium without a date in the field name. For a December 2026 database these are floors, not current values, and they should be marked so with a min/max.

## Findings

1. **MAJOR - CN_SAT_YAOGAN.constellation.noss_type_triplet_satellites = 15 is stale.** Dahm's 15 (Mar 2024) is 12 Yaogan-31 plus 3 Yaogan-40-01. Wikipedia's Yaogan table lists further Yaogan-40 triplets launched 11 May 2025, 6 Sep 2025 and 24 Sep 2026, so the count now stands at about 24. The note admits "the 2026 total is higher than fifteen" but the stored value is not updated. Correction: value 24, min 15 (Dahm 2024), max 24, sources wiki-yaogan + uscc-dahm-c4isr-2024, confidence medium. https://en.wikipedia.org/wiki/Yaogan
2. **MINOR - CN_RADAR_KJ500.antenna_diameter_m note says "radome about 7.8 m".** Chinese Wikipedia actually says 雷达直径 约7.8米 (radar diameter). Correct the wording, or rename the datum. https://zh.wikipedia.org/wiki/空警-500
3. **MINOR - CN_RADAR_J20.tr_modules max = 2200.** Wikipedia gives 2,000-2,200 as what the nose "could be upgraded to accept", not the fitted radar. Set max to 1856, or move the 2,200 figure into the note as growth potential. https://en.wikipedia.org/wiki/Chengdu_J-20
4. **MINOR - CN_RADAR_KJ600 range_vs_targets[0] value = 600 km.** This is the export display-model figure; zh-wiki says the service radar is believed weaker. The target label says so honestly, but a simulation reading `value` gets the export number. Consider value null, or 500 with max 600. https://zh.wikipedia.org/wiki/空警-600
5. **MINOR - CN_OTH_SKYWAVE.instrumented_range_km max = 3000.** Dahm gives up to 3,000 km from the Chinese coast, with the sites 1,000 km inland. Read literally, that is up to about 4,000 km from the radar. The note discusses this, but the min/max does not reflect it. Either set max about 4000 or state "3,000 km from radar (Stokes)" as the only basis. Dahm PDF: https://www.uscc.gov/sites/default/files/2024-03/J.Michael_Dahm_Testimony.pdf
6. **MINOR - CN_RADAR_KJ600.units_in_service.** The CMA page lists PLAN codes 10, 11, 12, 81 and 82 (the file omits 81), plus prototypes 7101-7106. Value 6 is a defensible low floor for Dec 2026, but max 10 may be low. https://chinese-military-aviation.blogspot.com/p/surveillance-aircraft-ii.html
7. **MINOR - CN_SAT_YAOGAN.multi_int_train_satellites (45) and leo_sar_satellites (8)** are March 2024 snapshots. Add an "as of" to the field or note, and mark them as floors.

No critical findings. I found no misidentified systems and no fabricated figures.

## Resolution

Fix pass on 2026-12-08. No earlier fix pass had touched these datums, so every finding was still open. WebSearch was not needed. Evidence was rechecked with WebFetch: the en-wiki Yaogan launch table (both halves of the page), zh-wiki 空警-500 and 空警-600, en-wiki Chengdu J-20, the Chinese Military Aviation surveillance-aircraft page, and the Dahm USCC 2024 PDF (text extracted locally). Validator after the edits: 0 errors, 0 warnings.

1. **Accepted.** CN_SAT_YAOGAN `noss_type_triplet_satellites` is now value 24, min 15, max 24, medium, with sources wiki-yaogan and uscc-dahm-c4isr-2024. The Wikipedia table confirms four Yaogan-31 triplets (2018, plus three in 2021) and four Yaogan-40 triplets (10 Sep 2023, 11 May 2025, 6 Sep 2025, 24 Sep 2026). The note dates both counts and says that 24 assumes every satellite is still operating.
2. **Accepted.** The KJ-500 `antenna_diameter_m` note now says radar diameter (雷达直径 约7.8米), as zh-wiki states. zh-wiki gives no separate radome figure. The value is unchanged.
3. **Accepted.** J-20 `tr_modules`: removed min/max. en-wiki says only that the J-20 "could be upgraded to accept" 2,000-2,200 modules, so the note now describes that figure as growth potential. The value stays 1,856.
4. **Accepted.** KJ-600 `range_vs_targets[0]`: the value is now 500 km (min 500, max 600). zh-wiki ties 600 km explicitly to the export display model and says the service radar is believed weaker. The 500 km figure comes only from a Ming Pao headline that zh-wiki cites. The target label and note were reworded to match. Confidence stays low.
5. **Accepted (recorded as range).** CN_OTH_SKYWAVE `instrumented_range_km`: max is now 4000. The Dahm PDF text confirms "up to 3000 kilometers ... from the Chinese coast" with sites "located 1000 kilometers inland". The value stays at Stokes's 3,000 km from the radar. The note explains that 4,000 km is derived by adding the two Dahm figures and may reflect loose wording. The per-target `range_vs_targets` entries keep max 3000 because they are target-specific and low confidence.
6. **Accepted (recorded as range).** KJ-600 `units_in_service`: max is now 11, and code 81 is added to the note. The CMA page lists prototypes 7101-7106 and PLAN codes 10, 11, 12, 81 and 82, which makes 11 if all are distinct airframes. The value stays at the floor of 6 (FlightGlobal via en-wiki).
7. **Accepted.** `multi_int_train_satellites` (45) and `leo_sar_satellites` (8): the notes now say these are March 2024 counts and floors, and wiki-yaogan was added as a source. The Wikipedia table, checked in December 2026, shows no Yaogan-35/-36/-39 launches after 10 Dec 2023, four successful Yaogan-33 launches and four Yaogan-34 launches. So the Dahm counts still hold for those named series. Newer series (Yaogan-43, -51, -53, and others) are explicitly excluded. No min/max was added, because no source gives a different count for these series.
