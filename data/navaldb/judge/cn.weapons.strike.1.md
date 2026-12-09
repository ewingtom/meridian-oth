# Judge report: cn/weapons.strike.1.json

- Judge date: 2026-12-08
- File: `/Users/tje/newwarship/data/navaldb/cn/weapons.strike.1.json` (11 entries, 133 datums)
- Validator: `node scripts/navaldb-validate.mjs`: **0 errors, 0 warnings** (high 1 / medium 27 / low 105; 104 estimates; 66 null)
- Web access: yes (WebSearch and WebFetch). USNI News and Naval News returned HTTP 403, so I used secondary reports of those articles, named below.

## Verdict

This is a careful, well-hedged file. Almost every headline figure I re-derived matches a real source: the YJ-18 / YJ-18A envelope (CSIS, USCC, DoD), the YJ-12 family, the YJ-83 and YJ-82 brochure data (Carlson), the YJ-62 export data, the Kh-31P-derived YJ-91, and the YJ-100 placeholder. The researcher also avoided the usual traps: the YJ-82 is correctly kept separate from the C-802, the YJ-20/YJ-21 naming is untangled, and the YJ-15/17/19 performance fields are left null rather than filled with parade hype. I found three material problems and a set of minor ones. (1) The YJ-21 range of 1,500 km is cited to CRS, but the CRS passage describes the **ship-launched** Type 055 missile (now the YJ-20), not the air-launched weapon this entry models. (2) The YJ-19 status ("in development", "no submarine fit publicly documented") is stale. PRC state media reported in February 2026 that the missile had been accepted for service on Yuan-class AIP boats, after firing tests on a Type 039C. (3) The YJ-15 lists only the J-15T as a carrier, although 2026 reporting shows or claims the J-16 and the H-6K (four rounds) as well. Smaller issues: the YJ-62 uses the export C-602 warhead (300 kg) as the value for the domestic missile, whose reported warhead is 210 kg. The history of DoD range figures (DoD has given three different YJ-62 and YJ-83 ranges across editions) is not recorded. A few citations overstate what a source says. Score: **7.5/10**.

## Independently checked figures

| Entry | Field | File value | My value | Source (opened by me) | Result |
|---|---|---|---|---|---|
| YJ18 | range_km | 540 (220-540) | 220-540 km (CSIS); 290 nm/537 km (DoD 2023 for YJ-18A) | https://missilethreat.csis.org/missile/yj-18/ ; https://www.andrewerickson.com/?p=30145 | agree |
| YJ18 | speed_cruise_mach | 0.8 | Mach 0.8 / "about 600 mph" | CSIS page above; USCC PDF https://www.uscc.gov/sites/default/files/Research/China%E2%80%99s%20New%20YJ-18%20Antiship%20Cruise%20Missile.pdf | agree |
| YJ18 | speed_terminal_mach | 3 (2.5-3) | Mach 2.5-3.0 (CSIS); "up to Mach 3.0" about 20 nm out (USCC) | same | agree |
| YJ18 | sprint_start_range_km | 37 | "about 20 nautical miles" | USCC PDF | agree |
| YJ18 | warhead_kg | 300 (140-300) | CSIS 150-300 kg; USCC 300 kg (Jane's) or 140 kg | CSIS, USCC | agree |
| YJ18 | launch_weight / length | <1,579 kg / <8.2 m | <1,579 kg / <8.2 m incl. booster | CSIS | agree |
| YJ18 | carriers | 052D, 055, Song, Yuan, Shang | Luyang III, Renhai, Song, Yuan, Shang | CSIS; DoD 2023 (Erickson) | agree |
| YJ12 | range_km | 500 (400-546) | DoD 2023 YJ-12A 270 nm; Wikipedia 500 km YJ-12, 460 km YJ-12B; CNBC 295 nm; USCC 216 nm | https://en.wikipedia.org/wiki/YJ-12 ; https://www.cnbc.com/2018/05/02/china-added-missile-systems-on-spratly-islands-in-south-china-sea.html ; USCC PDF | agree |
| YJ12 | speed_cruise_mach | 3 (2-4) | Mach 2.5-4 (Wikipedia); Mach 3-4 (Army Recognition) | Wikipedia; https://armyrecognition.com/news/navy-news/2026/china-replaces-all-russian-systems-on-taizhou-destroyer-to-gain-wider-and-faster-missile-coverage | agree |
| YJ12 | warhead_kg | 250 (205-500) | 205-500 kg; CM-302 250 kg | Wikipedia | agree |
| YJ12 | ship fit | 8 in 2x4 on Sovremenny | "eight YJ-12 ... in the same launcher configuration" | Army Recognition 2026 | agree |
| YJ12 | H-6J load | six | "H-6J (marinized H-6K) carries six YJ-12 ASCMs" | DoD via Erickson | agree |
| YJ83 | range_km | 180 (180-250) | 180 km (Carlson table; Wikipedia; DoD 2020 "YJ-83/YJ83J (97 nm, 180 km)"); DoD 2023 135 nm | https://www.defensemedianetwork.com/stories/chinas-eagle-strike-eight-anti-ship-cruise-missiles-the-yj-83-c803-and-the-family-tree/ ; https://en.wikipedia.org/wiki/YJ-83 ; Erickson | agree (DoD 2020 corroboration not used by file) |
| YJ83 | speed_cruise_mach | 0.9 | Mach 0.8-0.9 brochure; "most definitely a subsonic missile" | Carlson | agree |
| YJ83 | speed_terminal_mach | 0.9 (0.9-1.4) | Wikipedia Mach 1.4 terminal; TKP Mach 1.3 for YJ-83K; Carlson subsonic | Wikipedia; https://www.tkww.hk/a/202509/08/AP68be2301e4b0f2e743950558.html | agree (dispute recorded) |
| YJ83 | alt cruise/terminal | 20 / 5 | 20-30 m / 5-7 m | Wikipedia; TWZ via Yahoo https://www.yahoo.com/news/world/articles/chinese-j-15-fighter-seen-192411309.html | agree |
| YJ83 | warhead/mass/length | 190 kg / 800 kg / 6.38 m | 190 kg / 800 kg / 6.38 m (YJ-83K 165 kg, 600 kg, 5.14 m) | Wikipedia; Carlson | agree |
| YJ62 | range_km | 400 (280-500) | Wikipedia 400 km; Missilery 40-400; C-602 280; DoD 2023 270 nm; DoD 2020 215 nm (400 km); older DoD 120 nm (222 km) | https://en.wikipedia.org/wiki/YJ-62 ; https://en.missilery.info/missile/c-602 ; Erickson | agree on value; min should reflect 222 km DoD figure |
| YJ62 | warhead_kg | 300 (210-300) | domestic YJ-62 **210 kg**; export C-602 300 kg | Wikipedia | **disagree** on value for the modelled domestic variant |
| YJ62 | seeker_range_km | 40 | X-band, 40 km, 80 degree arc | https://www.janes.com/osint-insights/defence-news/defence/pla-exercises-with-yj-62-anti-ship-missile-in-northern-theater-command | agree |
| YJ62 | mass/length/diameter | 1,350 / 7.0 / 0.54 | 1,350 kg, 7.0 m, 0.54 m (Missilery); Wikipedia 0.28 m | Missilery; Wikipedia | agree |
| YJ62 | battery | 4 TELs x 3 | four 8x8 WS2400, three missiles each | Janes | agree |
| YJ82 | range_km | 37 (30-42) | USCC 20 nm; Carlson 30-34 km est. | USCC PDF; Carlson | agree |
| YJ82 | propulsion / capsule | rocket, Sub-Harpoon-like | rocket-propelled; capsule like 6.1 m encapsulated Harpoon | https://www.defensemedianetwork.com/stories/chinas-eagle-strike-eight-anti-ship-cruise-missiles-yj-81-yj-82-and-c802/ | agree |
| YJ82 | mass/length/IOC | 610 / 4.57 / 2003 | 610 kg, 4.57 m, IOC 2003 est. (Carlson table); Wikipedia 682 kg, 6.8 m, 1998 | Carlson; https://en.wikipedia.org/wiki/YJ-82 | agree |
| YJ82 | nato_name | CH-SS-N-7 | CH-SS-N-7 | Wikipedia | agree |
| YJ91 | range_km | 110 (70-120) | Kh-31P up to 110 km; YJ-91 15-120 km | https://en.wikipedia.org/wiki/Kh-31 ; https://en.wikipedia.org/wiki/YJ-91 | agree |
| YJ91 | speed_cruise_mach | 3.5 (2-3.5) | YJ-91 Mach 3.5; Kh-31 2,160-2,520 km/h | same | agree (value picks upper bound) |
| YJ91 | warhead/mass/length | 87 / 600 / 4.7 | 87 kg / 600 kg / 4.7 m | Kh-31 Wikipedia | agree |
| YJ91 | KR-1 inventory | about 200 by 2005 | about 200 KR-1 by 2005; Su-30MKK 3rd Air Division July 2005 | Kh-31 Wikipedia | agree |
| YJ100 | range_km | 800 (800-1500) | 800 km (PopSci); 1,000-1,500 km (Wikipedia via JFQ) | https://www.popsci.com/china-shows-its-deadly-new-cruise-missiles ; https://en.wikipedia.org/wiki/CJ-10_(missile) | agree |
| YJ21 | range_km | 1500 (500-2000) | CRS's 1,500 km figure describes the missile "from a Type 055 destroyer" (ship-launched, now the YJ-20); Ta Kung Pao gives YJ-20 about 1,500 km and the air-launched YJ-21 range as "shorter than DF-21D" | https://www.everycrsreport.com/reports/RL33153.html ; TKP | **disagree** (citation is for a different weapon) |
| YJ21 | speed cruise/terminal | 6 / 10 | TKP: air-launched YJ-21 cruise Mach 6, terminal Mach 10; CRS figures are for the ship-launched missile | TKP; CRS | agree (TKP supports; CRS does not) |
| YJ21 | designation | YJ-21 air-launched; ship weapon = YJ-20 | "the latter [YJ-21] designation now appears to be official"; 2022 ship weapon identified as YJ-20 | https://www.twz.com/air/chinese-yj-21e-s-air-launched-ballistic-missile-that-can-be-carried-by-a-fighter-emerges | agree |
| YJ21 | operational | 2025, two per H-6K seen | 10th Bomber Div 29th Regt, Anqing; two on centre pylons; "appears to now be in operational service" | https://www.twz.com/air/chinas-kd-21-air-launched-ballistic-missile-appears-to-be-operational | agree |
| YJ21 | DoD 2025 | "bomber-launched version of the YJ-21"; H-6 + YJ-21/CJ-20 4,000-5,500 km | same text and table (table labels the target "Land attack") | https://www.andrewerickson.com/wp-content/uploads/2025/12/China-Military-Power-Report_20251223.pdf | agree |
| YJ21 | length_m | 8.3 | approx. 8.3 m | https://en.wikipedia.org/wiki/YJ-21 | agree |
| YJ15 | range_km | null (600-1800) | TKP about 600 km; Wikipedia 1,200-1,800 km; Janes (via The Aviationist) about 1,800 km from body size | TKP; https://en.wikipedia.org/wiki/YJ-15 ; https://theaviationist.com/2026/02/09/pla-navys-j-15t-yj-15-anti-ship-missile/ | agree on null; Janes estimate missing |
| YJ15 | carried_by | J-15T only | J-15T (pair, image of 5 Feb 2026); J-16 image; H-6K with four YJ-15 in a 1 Aug 2026 Southern Theater exercise (The Aviationist; Global Times names YJ-12 for the same drill) | The Aviationist Feb 2026; https://theaviationist.com/2026/08/06/china-h-6-bomber-nuclear-jl-1-albm/ | **disagree** (incomplete) |
| YJ17 | profile / status | boost-glide, in development | no intake, possible detachable HGV; no launch reported | https://www.twz.com/land/all-the-new-chinese-missiles-spotted-during-its-massive-military-parade-rehearsal ; https://en.wikipedia.org/wiki/YJ-17 | agree |
| YJ19 | speed_cruise_mach | 6 (6-10) | TKP Mach 6-8 scramjet cruise after Mach 4-5 boost; Wikipedia Mach 10+ | TKP; https://en.wikipedia.org/wiki/YJ-19 | agree |
| YJ19 | status / ioc | in development, no fit documented | PRC state media (Feb 2026) reports service acceptance on Yuan-class AIP boats; CCTV interview: firing tests and final certification on a Type 039C | https://www.chip.pl/2026/02/chiny-okrety-podwodne-039-bron-hipersoniczna-yj-18 (relaying Naval News, Feb 2026: https://www.navalnews.com/naval-news/2026/02/major-upgrade-sees-hypersonic-ship-killer-missiles-aboard-chinas-aip-submarines/); https://defencesecurityasia.com/en/china-yj19-hypersonic-missile-yuan-class-submarine-carrier-killer-indo-pacific/ | **disagree** (stale) |

42 figures checked; 37 confirmed, 5 disagreements.

## Citation audit

| Source id | Datum(s) checked | Supports? |
|---|---|---|
| csis-mt-yj18 | YJ-18 range, speeds, payload, weight, length, IOC, carriers, YJ-18B land-attack | yes |
| uscc-yj18-2015 | YJ-18 Mach 0.8, 20 nm sprint, 300/140 kg, YJ-82 20 nm, USCC table (YJ-83 100+ nm, YJ-62 150 nm, YJ-12 216 nm) | yes |
| dod-cmpr-2023-via-erickson | YJ-18A 290 nm, YJ-12A 270 nm, YJ-62 270 nm, YJ-83 135 nm, H-6J six YJ-12 | yes. The page also carries the earlier DoD figures (YJ-83/YJ-83J 180 km, YJ-62 400 km and 222 km, YJ-12A 250 nm), which the file does not report |
| dod-cmpr-2025 | "bomber-launched version of the YJ-21"; conventional-strike table | yes |
| crs-rl33153 | YJ-21 range 1,500 km, Mach 6/10 | **no**: the passage concerns test launches "from a Type 055 destroyer", i.e. the ship-launched weapon now called the YJ-20, not the air-launched entry modelled here |
| dmn-carlson-yj83-2013 | YJ-83 table; YJ-82 30-34 km, 610 kg, 4.57 m, IOC 2003 est. | yes |
| dmn-carlson-yj82-2013 | YJ-82 rocket propulsion, capsule, 1997 test | yes |
| missilery-c602 | YJ-62 40-400 km, 0.54 m, 30 m / 7-10 m, seeker 40/30 km | yes. **Partly no** for "1,140 kg missile alone ... repeated by all three sources": Missilery gives 1,350 kg plus a 210 kg booster and does not state 1,140 kg |
| janes-yj62-ntc-2024 | seeker, WS500, battery, 333rd brigade | yes |
| wiki-yj12 / wiki-yj83 / wiki-yj62 / wiki-yj82 / wiki-yj91 / wiki-kh31 / wiki-cj10 / wiki-yj21 / wiki-yj15 / wiki-yj17 / wiki-yj19 | values as listed above | yes |
| popsci-cruise-missiles-2015 | YJ-100 800 km, onboard radar, DH-10 1-1.5 t | yes |
| twz-kd21-operational-2025 | Anqing unit, two per aircraft, CM-401 Mach 4-6 | yes |
| twz-yj21es-2026 | designation, YJ-21E/S | yes |
| twz-yj20-052d-2026 | YJ-20 on 052D, 052D load includes YJ-18 | yes |
| twz-parade-rehearsal-2025 | YJ-15 ramjet, YJ-17 no intake, YJ-19 intake | yes |
| twz-j15t-yj83k-2026 (Yahoo) | YJ-83K figures; J-15T with a YJ-15 pair | yes. The image predates this article (it circulated on 5 Feb 2026), so the file's "July 2026" dating of the sighting is late |
| armyrec-taizhou-2026 | eight YJ-12, 400-500 km, Mach 3-4 | yes |
| cnbc-spratly-missiles-2018 | 295 nm | yes |
| tkww-yj-parade-2025 | YJ-15 600 km / Mach 0.8 / Mach 3; YJ-19 Mach 4-5 then 6-8; YJ-21 Mach 6/10, 10,000 m drop; YJ-83K Mach 1.3 | yes |

29 source records audited, 2 failed (crs-rl33153 for the YJ-21 range; missilery-c602 for the 1,140 kg figure).

## Findings

1. **MAJOR: CN_ASBM_YJ21 range_km is cited to a source about a different weapon.** CRS RL33153 gives "approximately 1,500 kilometers" for the YJ-21 seen in test launches "from a Type 055 destroyer". That is the ship-launched missile which this same entry says is now the YJ-20. Ta Kung Pao in fact gives the YJ-20 about 1,500 km and describes the air-launched YJ-21's range only as shorter than the DF-21D's. Fix: drop crs-rl33153 as support for the air-launched range, or state that the 1,500 km claim belongs to the ship-launched weapon. Keep the value null or a low-confidence estimate with a min/max. https://www.everycrsreport.com/reports/RL33153.html ; https://www.tkww.hk/a/202509/08/AP68be2301e4b0f2e743950558.html
2. **MAJOR: CN_ASM_YJ19 status, ioc_year and carried_by are stale.** In February 2026 PRC state media, reported by Naval News, said the YJ-19 had been accepted for service on Yuan-class AIP submarines (named as Type 039B). A CCTV interview with a Type 039C captain described completed firing tests and final certification. Fix: status "limited service" (PRC claim, low confidence); ioc_year 2026 (low, estimate); lead carried_by with the Yuan family (CN_SSP_039A / CN_SSP_039C) and mark the Type 093A/093B links as inference. Remove the note's statement that no source names a submarine class. https://www.chip.pl/2026/02/chiny-okrety-podwodne-039-bron-hipersoniczna-yj-18 ; https://defencesecurityasia.com/en/china-yj19-hypersonic-missile-yuan-class-submarine-carrier-killer-indo-pacific/
3. **MAJOR: CN_ASM_YJ15 launch platforms are incomplete.** The Aviationist (Feb 2026) reports a J-16 image with the YJ-15 and states the missile also arms the H-6K. It also reports (Aug 2026) H-6Ks carrying four YJ-15 in a Southern Theater exercise, with a video of an H-6K firing one. Global Times names the YJ-12 for the same drill, so the H-6K identification is contested. Fix: add CN_FTR_J16 and CN_BMR_H6K (low confidence, noting the Global Times conflict). Add the Janes body-size estimate of about 1,800 km to the range note. Re-date the J-15T sighting to 5 Feb 2026. https://theaviationist.com/2026/02/09/pla-navys-j-15t-yj-15-anti-ship-missile/ ; https://theaviationist.com/2026/08/06/china-h-6-bomber-nuclear-jl-1-albm/
4. **MINOR to MAJOR: CN_ASM_YJ62 warhead_kg uses the export figure for the domestic missile.** variant_modelled is the domestic YJ-62 / YJ-62A, but the value of 300 kg is the C-602 export figure. Wikipedia gives 210 kg for the domestic YJ-62. Fix: value 210, max 300, with a variant note. https://en.wikipedia.org/wiki/YJ-62
5. **MINOR: DoD range history is not recorded (YJ-62, YJ-83, YJ-12A).** Earlier editions quoted on the same Erickson page give YJ-83/YJ-83J 97 nm (180 km), YJ-62 215 nm (400 km) and, earlier still, 120 nm (222 km), and YJ-12A 250 nm. The YJ-62 min should be 222 rather than 280. For the YJ-83, DoD's own earlier 180 km figure corroborates the chosen value and should be cited. https://www.andrewerickson.com/?p=30145
6. **MINOR: The CN_ASM_YJ62 launch_weight note overstates its sourcing.** Missilery.info does not give 1,140 kg (it gives 1,350 kg plus a 210 kg booster); only Wikipedia gives 1,140 kg. https://en.missilery.info/missile/c-602
7. **MINOR: Calibration of CN_ASM_YJ83 speed_cruise_mach (high).** The support is the Carlson relay of the brochure plus Wikipedia (C); DoD says only "subsonic". Medium is more defensible, though the brochure argument is arguable.
8. **MINOR: CN_ASM_YJ62 min_range_km is marked est=false and low.** It rests on one C-grade source. Mark it estimate=true or drop it.
9. **MINOR: CN_ASM_YJ91 speed_cruise_mach takes the upper bound (3.5) as its value.** The upper bound is Wikipedia's YJ-91 maximum. A mid value with the range retained would be more neutral. https://en.wikipedia.org/wiki/Kh-31
10. **MINOR: The CN_ASBM_YJ21 speed note cites CRS for the Mach 6/10 claim.** The CRS figures are for the ship-launched missile. Ta Kung Pao attributes Mach 6/10 to the air-launched YJ-21, so the datum survives on TKP (C-grade, PRC-affiliated) alone. Keep it low confidence.

Confirmed with no change needed: CN_ASM_YJ18 (all critical figures), CN_ASM_YJ12, CN_ASM_YJ83 core data, CN_ASM_YJ82 (including the correct rejection of the C-802 conflation), CN_ASM_YJ91, CN_ASM_YJ100 (placeholder status justified; no 2025-2026 reporting of H-6 integration found), and CN_ASM_YJ17 (null performance and "in development" are justified; no YJ-17 launch has been reported).

## Resolution

- Resolved 2026-12-08. Validator: 0 errors, 0 warnings (high 0 / medium 27 / low 106).
- Web access: WebFetch worked throughout. The shared WebSearch budget was already used up, so every check below used WebFetch on pages I chose: CRS RL33153, Ta Kung Pao, CHIP.pl, Defence Security Asia, both Aviationist articles, Wikipedia (YJ-62, Kh-31), Missilery.info, the Erickson DoD compilation at offsets 0-500k, and Carlson/DMN. Naval News was not fetched directly; I relied on the CHIP.pl relay.

1. **CN_ASBM_YJ21 range_km: accepted.** CRS RL33153 ties the 1,500 km, Mach 6 and Mach 10 figures to launches "from a Type 055 destroyer". TKP gives the YJ-20 about 1,500 km and says only that the air-launched YJ-21's range was reduced. Changes:
   - Value set to null.
   - Low-confidence planning band of 500-1,500 km kept, sourced to TKP and DoD 2025 (the combined H-6 plus missile reach).
   - crs-rl33153 removed from the datum, and the note now says the 1,500 km belongs to the YJ-20.
   - The entry `notes` text updated to match.
2. **CN_ASM_YJ19 status / ioc_year / carried_by: accepted.** CHIP.pl (17 Feb 2026) relays the Naval News report of service acceptance on Type 039B Yuan boats. It also relays the CCTV interview with a Type 039C captain, via a 15 Feb 2026 post, describing completed firing tests and final certification. Defence Security Asia (16 Feb 2026) confirms the state-media "major upgrade" claim but names no variant. Changes:
   - Status set to "limited service".
   - ioc_year set to 2026 (low confidence, estimate).
   - carried_by now leads with CN_SSP_039A (which covers 039A/B) and CN_SSP_039C. The 093A/093B links are kept but described as an inference.
   - Note rewritten, and two C-grade source records added.
3. **CN_ASM_YJ15 carried_by: accepted.** The Aviationist (9 Feb 2026) gives these points:
   - The J-15T image is dated 5 Feb 2026.
   - It relays a 2022 J-16 image, which it does not verify.
   - It states that the missile "also arms the H-6K".
   - It attributes the 1,800 km body-size estimate to Janes.

   The Aviationist (6 Aug 2026) reports four YJ-15 on H-6Ks in the 1 Aug 2026 Southern Theater Command exercise, plus a firing video. Changes:
   - CN_FTR_J16 and CN_BMR_H6K added to carried_by at low confidence.
   - J-15T sighting re-dated to 5 Feb 2026.
   - Janes estimate added to the range note.

   Caveat: the article I opened does not mention Global Times or the YJ-12. With search unavailable I could not re-verify the judge's Global Times conflict, so the note gives it as reported by the judge and unchecked.
4. **CN_ASM_YJ62 warhead_kg: accepted.** The Wikipedia infobox gives 210 kg for the YJ-62 and 300 kg for the C-602. Changes:
   - Value set to 210 (min 210, max 300).
   - Confidence lowered to low, because the only source for the domestic figure is Wikipedia.
   - Note explains which figure belongs to which variant.
5. **YJ-62 / YJ-83 DoD range history: accepted.** The Erickson compilation gives:
   - DoD 2016: YJ-62 120 nm (222 km); YJ-83 65 nm (120 km).
   - DoD 2020: YJ-62 215 nm (400 km); YJ-83/YJ83J 97 nm (180 km); YJ-12A "250 nm, 285 km". The two YJ-12A numbers contradict each other, so the YJ-12 entry is unchanged.

   Changes:
   - YJ-62 range min set to 222. The note now gives all three DoD editions.
   - YJ-83 range note cites DoD 2020's 180 km as corroboration, and min widened to 120 for the 2016 figure.
   - Source records dod-cmpr-2020-via-erickson and dod-cmpr-2016-via-erickson added.
6. **CN_ASM_YJ62 launch_weight_kg: accepted.** Missilery.info gives 1,350 kg launch weight and a 210 kg booster, and no 1,140 kg figure. The note now attributes 1,140 kg to Wikipedia only.
7. **CN_ASM_YJ83 speed_cruise_mach: accepted.** Downgraded to medium. Carlson relays a CPMIEC brochure figure for the export C-802A (Mach 0.8-0.9); DoD says only "subsonic".
8. **CN_ASM_YJ62 min_range_km: accepted.** estimate set to true. The value of 40 km stays, at low confidence, on the single C-grade source.
9. **CN_ASM_YJ91 speed_cruise_mach: accepted.** Value set to Mach 3; the 2-3.5 range is kept. Wikipedia's Kh-31 article gives 2,160-2,520 km/h for the Kh-31A/P but also "capable of Mach 3.5" in its lead.
10. **CN_ASBM_YJ21 speed_cruise_mach / speed_terminal_mach: accepted.** crs-rl33153 removed from both datums. They stay low confidence on Ta Kung Pao, which I confirmed states "6馬赫" cruise and "10馬赫" terminal for the YJ-21, with Militarnyi as a repeat.
