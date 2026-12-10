# Judge report: cn/platforms.aircraft.2.json

Judge: independent audit, 2026-12-08. Validator: `node scripts/navaldb-validate.mjs` reports 8 entries, 102 datums, 0 errors, 0 warnings.

Web access: WebFetch worked throughout. The shared WebSearch budget ran out on my first query, so I did the rest of the research with WebFetch on pages I chose: Wikipedia, the DoD CMPR PDFs (2023, 2024, 2025, text extracted locally), the JHU APL Dahm PDF, TWZ, The Aviationist, Asia Times, CSIS Missile Threat, Defense News, the Bulletin and the USNWC repository. I could not open CMSI China Maritime Report 38 itself (HTTP 403).

## Verdict

This is a careful, well-hedged file. Every simulation-critical figure I could check holds up against the sources. That covers the H-6K/J six-pylon fit, six LACMs or six YJ-12, the ~3,500 km combat radius (DoD CMPR 2025), the single centreline ALBM station on the H-6N, the 2020 H-6N fielding date and the IISS 2026 inventory counts. The KJ-200, KJ-500 and KQ-200 figures and the Dahm 750 km / 5-8 h patrol figure also hold up. Confidence labels are mostly conservative (79 of 102 datums are low), and disagreements are usually recorded as min/max. I found no critical errors. The problems are citation drift and over-statement:
- the four-KD-21 load is presented as observed, but the source saw three and inferred the fourth;
- two DoD statements about the H-6J are attributed to the H-6K;
- a TWZ "performance penalty" is paraphrased as a "range penalty";
- the H-6K count cites the H-6 Wikipedia article, which does not give it;
- a "231 (2020)" figure is really IISS 2010;
- the KJ-500 service-entry year differs from TWZ;
- the 6,000 km ferry range is internally inconsistent with the 3,500 km radius (the note acknowledges this);
- the 750 km radius has lost its South China Sea outpost context.

Score: 8/10.

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| H6K | in_service | 110 (low, est) | 110 H-6K (IISS MB 2026 p.255) | https://en.wikipedia.org/wiki/List_of_active_People%27s_Liberation_Army_aircraft | agree |
| H6K | first_commissioned | 2009 | entered service Oct 2009 | https://en.wikipedia.org/wiki/Xi%27an_H-6 | agree |
| H6K | length / span / MTOW | 34.8 m / 33 m / 95,000 kg | 34.8 / 33 / 95,000 | https://en.wikipedia.org/wiki/Xi%27an_H-6 | agree |
| H6K | max / cruise speed, ceiling | 1050 / 768 km/h, 12,800 m | 1,050 / 768 km/h, 12,800 m | https://en.wikipedia.org/wiki/Xi%27an_H-6 | agree |
| H6K | combat_radius_km | 3500 (medium, est) | "H-6K/N bomber (~3,500km) combat radius" | https://www.andrewerickson.com/wp-content/uploads/2025/12/China-Military-Power-Report_20251223.pdf | agree |
| H6K | ferry_range_km | 6000 (floor) | "range of 3,700 miles" (~5,950 km); Wikipedia "Range 6,000 km" | https://www.twz.com/air/chinas-kd-21-air-launched-ballistic-missile-appears-to-be-operational | agree (see finding F6 on consistency) |
| H6K | crew | 4 (3-4) | 4 | https://en.wikipedia.org/wiki/Xi%27an_H-6 | agree |
| H6K | hardpoints | 6 (high) | "six underwing hardpoints"; DoD "H-6K can carry six LACMs" | https://www.andrewerickson.com/wp-content/uploads/2024/12/DoD_China-Report_2024.pdf | agree |
| H6K | LACM loadout | 6 x CJ-20 | DoD: six LACMs; CMPR 2025: "H-6 with YJ-21, CJ-20" | CMPR 2024 / CMPR 2025 (URLs above) | agree |
| H6K | ASUW loadout | 6 x YJ-12 | Wikipedia "up to six YJ-12"; DoD gives six YJ-12 only for the H-6J | https://en.wikipedia.org/wiki/Xi%27an_H-6 | agree on figure (F2 on attribution) |
| H6K | ALBM2 loadout | 2 x KD-21 | "a pair of KD-21 missiles under its center-wing pylons", 10th Bomber Division | https://www.twz.com/air/chinas-kd-21-air-launched-ballistic-missile-appears-to-be-operational | agree |
| H6K | ALBM4 loadout | 4 x KD-21 "observed" | three visible, fourth "likely" | https://theaviationist.com/2024/07/14/chinas-h-6k-bomber-spotted-carrying-four-carrier-killer-ballistic-missiles-for-the-first-time/ | partly (F1) |
| H6J | in_service | 18 | 18 H-6J (IISS 2026) | https://en.wikipedia.org/wiki/List_of_active_People%27s_Liberation_Army_aircraft | agree |
| H6J | first_commissioned | 2018 | at least four at Guiping-Mengshu, Sept 2018 imagery | https://missilethreat.csis.org/chinas-planaf-acquires-new-h-6j-bomber/ | agree |
| H6J | hardpoints | 6 (min 6, max 8) | DoD "six weapons pylons"; Asia Times "eight wing hardpoints" | http://www.andrewerickson.com/wp-content/uploads/2024/01/DoD_China-Report_2023.pdf ; https://asiatimes.com/2026/01/chinas-ship-hunting-h-6j-has-a-vulnerable-kill-chain/ | agree |
| H6J | ASUW loadout | 6 x YJ-12 | DoD 2023: "carries six supersonic long-range YJ-12" | CMPR 2023 (above) | agree |
| H6J | ASUW_OBSERVED | 4 x YJ-12 | caption "H-6J carrying 4 YJ-12 AShMs" | https://en.wikipedia.org/wiki/Xi%27an_H-6 | agree |
| H6J | combat_radius_km | 3500 | "around 3,500 kilometers" (Chinese media via Asia Times) | https://asiatimes.com/2026/01/chinas-ship-hunting-h-6j-has-a-vulnerable-kill-chain/ | agree |
| H6N | in_service | 20 (12-20, medium) | FAS "cautiously estimate 20 aircraft ... up to 20 missiles"; IISS 12+ | https://thebulletin.org/premium/2025-03/chinese-nuclear-weapons-2025/ | agree (F8 on confidence) |
| H6N | first_commissioned | 2020 | "In 2020, the PLAAF operationally fielded the H-6N" | CMPR 2023 / 2024 (above) | agree |
| H6N | hardpoints / loadout | 1 centreline, 1 ALBM | single semi-recessed centreline station; FAS 20 missiles / 20 aircraft | https://www.twz.com/29975/new-photos-point-to-chinese-bomber-being-able-to-carry-huge-anti-ship-ballistic-missiles | agree |
| KJ600 | in_service | 6 (3-6) | Wikipedia 6+ (2026); IISS 3+; TWZ at least three on Fujian | https://en.wikipedia.org/wiki/Xi%27an_KJ-600 ; https://www.twz.com/air/chinas-aircraft-carrier-capability-just-made-a-stunning-leap-forward | agree |
| KJ600 | length/span/MTOW/speed/ferry | 18.14 m / 25 m / 30,481 kg / 693 km/h / 2,800 km | same (uncited on Wikipedia) | https://en.wikipedia.org/wiki/Xi%27an_KJ-600 | agree (low/est is correct) |
| KJ600 | crew | 5 (5-6) | 5-6 | https://en.wikipedia.org/wiki/Xi%27an_KJ-600 | agree |
| KJ500 | in_service | 60 (min 50) | PLAAF 40 + PLAN 20+ (IISS 2026); TWZ 2023 ~18-20 + 7-8 KJ-500A + ~25 naval | List page; https://www.twz.com/chinas-massive-fleet-of-radar-planes-and-the-strategy-behind-it | agree |
| KJ500 | first_commissioned | 2015 | TWZ: first series aircraft entered PLAAF service "at the end of 2014" | https://www.twz.com/chinas-massive-fleet-of-radar-planes-and-the-strategy-behind-it | minor disagree (F5) |
| KJ500 | MTOW / speed / range | 77 t / 550 km/h / 5,700 km | 77 t / 550 / 5,700; Dahm Y-9 >5,000 km | https://en.wikipedia.org/wiki/Shaanxi_KJ-500 ; Dahm PDF | agree |
| KJ500 | radar range (note) | 470 km vs fighter (claim) | "Range against fighter sized targets (km): 470" | https://en.wikipedia.org/wiki/Shaanxi_KJ-500 | agree |
| KJ500/KQ200/Y9 | combat_radius_km | 750 (medium, est) | "5-8 hours up to 750 kilometers (400 nautical miles) from the PLA SCS outposts" | https://www.jhuapl.edu/sites/default/files/2022-12/SpecialMissionAircraftandUnmannedSystems.pdf | agree on figure (F7 on context) |
| KJ200 | in_service | 6 (PLAN) | TWZ "six KJ-200Hs"; IISS PLAN 6, PLAAF 4; 11 built | https://www.twz.com/chinas-massive-fleet-of-radar-planes-and-the-strategy-behind-it ; https://en.wikipedia.org/wiki/KJ-200 | agree |
| KJ200 | first_commissioned | 2007 | 2007 | https://en.wikipedia.org/wiki/KJ-200 | agree |
| KJ200 | ferry_range_km | 5000 (3,100-5,000) | TWZ 5,000 km; Dahm Y-8 nominal 3,100 km | TWZ (above); Dahm PDF | agree |
| KJ200 | dims/MTOW/speed | 34.02 m / 38 m / 61 t / 660 km/h | same | https://en.wikipedia.org/wiki/Shaanxi_Y-8 | agree |
| KQ200 | in_service | 30 (min 30) | 30+ (IISS 2026); Dahm saw seven at Qionghai-Bo'ao; DN saw four at Lingshui | https://en.wikipedia.org/wiki/Shaanxi_KQ-200 ; Dahm PDF; https://www.defensenews.com/space/2017/06/22/china-deploys-new-anti-submarine-aircraft-to-fringes-of-south-china-sea/ | agree |
| KQ200 | first_commissioned | 2015 | "PLANAF received its first KQ-200 in 2015" | Dahm PDF | agree |
| KQ200 | crew / speed / ferry | 13 / 600 km/h / 5,000 km | 11+2 / 600 / 5,000 (CMR 38 via Wikipedia); Dahm 5,000 | https://en.wikipedia.org/wiki/Shaanxi_KQ-200 | agree |
| KQ200 | ASW loadout | 10 Yu-7, 100 sonobuoys | "10 x Yu-7", "100 x SQ-4/SQ-5" (CMR 38 via Wikipedia) | https://en.wikipedia.org/wiki/Shaanxi_KQ-200 | agree (primary not openable) |
| KQ200 | hardpoints | null | DN: wing hardpoints suggested, no evidence seen | Defense News (above) | agree |
| Y9 EW | in_service | 10 (8-10) | Y-9JZ 10 with PLAN (IISS 2026) | List page | agree |
| Y9 EW | dims/MTOW/speed/ferry | 36.065 m / 38 m / 65 t / 660 km/h / 5,700 km | same (Jane's via Wikipedia) | https://en.wikipedia.org/wiki/Shaanxi_Y-9 | agree |

## Citation audit

| # | Datum | Cited source | Supports? |
|---|---|---|---|
| 1 | H-6J 6 x YJ-12, six pylons | dod-cmpr-2023 | Yes, verbatim |
| 2 | H-6K six LACMs | dod-cmpr-2024 | Yes, verbatim |
| 3 | H-6K/N ~3,500 km radius | dod-cmpr-2025 | Yes, strike-range table footnote |
| 4 | H-6N fielded 2020 | dod-cmpr-2024 | Yes |
| 5 | H-6N 20 aircraft / 20 missiles | bulletin-nn-china-2025 | Yes ("cautiously estimate") |
| 6 | IISS 2026 counts (H-6K 110, H-6J 18, H-6N 12+, KJ-600 3+, KJ-500 40+20+, KJ-200 6/4, KQ-200 30+, Y-9JZ 10) | wiki-pla-aircraft-list | Yes |
| 7 | H-6K in_service 110 | wiki-h6 (second source) | No. The H-6 article gives only about 15 H-6K (2015) and about 219 of all variants (2025). |
| 8 | "231 (2020)" all-variant figure (note) | wiki-h6 | No. Wikipedia attributes 231+ to IISS Military Balance **2010**. |
| 9 | 2 x KD-21, 10th Bomber Division, Anqing | twz-kd21-operational-2025 | Yes |
| 10 | 4 x KD-21 "observed" | aviationist-h6k-four-kd21-2024 | Partly. Three are visible and the fourth is "likely". |
| 11 | "TWZ expects a severe range penalty above two" | twz-h6k-albm-2022 | Partly. TWZ says "severe performance penalty", not range. |
| 12 | H-6K ASUW "US DoD: six pylons / six YJ-12 on the H-6K family" | dod-cmpr-2023/2024 | Partly. DoD states six pylons and six YJ-12 for the H-6J. For the H-6K it says only that the aircraft was photographed with YJ-12 and has trained for maritime strike since 2020. |
| 13 | H-6J eight hardpoints, 6 x YJ-12, 3,500 km | asiatimes-h6j-killchain-2026 | Yes |
| 14 | At least four H-6J at Guiping-Mengshu, 2018 | csis-mt-h6j-2018 | Yes |
| 15 | Dahm 750 km / 5-8 h; Y-9 5,000 km | jhuapl-dahm-sma-2020 | Yes, but measured from the SCS island outposts |
| 16 | KJ-500 5,700 km ferry (Dahm cited) | jhuapl-dahm-sma-2020 | Dahm gives only "over 5,000 km". 5,700 comes from Wikipedia; the min/max covers this. |
| 17 | KJ-200 6 PLAN / 5 PLAAF, 5,000 km | twz-aew-fleet-2023 | Yes |
| 18 | At least three KJ-600 on Fujian | twz-fujian-catapult-ops-2025 | Yes |
| 19 | KQ-200 crew, speed, loadout | wiki-kq200 | Yes (relaying CMR 38, which I could not open) |
| 20 | Four Y-8Q at Lingshui May 2017 | defnews-y8q-2017 | Yes |
| 21 | Y-9 EW in_service 10 | wiki-y9 (second source) | No. The Y-9 article gives no inventory counts. |

21 citations audited; 3 fail outright (#7, #8, #21) and 4 are partial (#10, #11, #12, #16).

## Findings

- **F1 (minor). CN_BMR_H6K loadouts[ALBM4] basis.** It says an H-6K was seen "taking off with four KD-21". The Aviationist could see only three and inferred the fourth as "likely". Reword to "three visible, fourth inferred". The load should stay a maximum, not an observed one. https://theaviationist.com/2024/07/14/chinas-h-6k-bomber-spotted-carrying-four-carrier-killer-ballistic-missiles-for-the-first-time/
- **F2 (minor). CN_BMR_H6K hardpoints note and loadouts[ASUW] basis.** Two DoD quotes about the H-6J are attributed to the H-6K: "six weapons pylons instead of four" and six YJ-12. For the H-6K, DoD says it "can carry six LACMs" and was photographed with YJ-12. The six-YJ-12 H-6K figure rests on Wikipedia. http://www.andrewerickson.com/wp-content/uploads/2024/01/DoD_China-Report_2023.pdf
- **F3 (minor). CN_BMR_H6K loadouts[ALBM4] basis.** TWZ wrote "severe performance penalty", not "range penalty". https://www.twz.com/chinas-h-6k-bomber-spotted-with-new-air-launched-ballistic-missile
- **F4 (minor). CN_BMR_H6K status.in_service sources and note.** wiki-h6 does not support 110; drop it or say it gives 219 for all variants. The note's "231 (2020)" is IISS Military Balance 2010. Similarly, wiki-y9 does not support the Y-9 EW count of 10. https://en.wikipedia.org/wiki/Xi%27an_H-6
- **F5 (minor). CN_AEW_KJ500 status.first_commissioned.** The file gives 2015. TWZ says the first series aircraft entered PLAAF service at the end of 2014. Use 2014 or note the disagreement. https://www.twz.com/chinas-massive-fleet-of-radar-planes-and-the-strategy-behind-it
- **F6 (minor). CN_BMR_H6K/J/N performance.ferry_range_km.** A 6,000 km ferry range is less than twice the 3,500 km combat radius, so a fuel model using both would be inconsistent. The note calls 6,000 km a floor, but the `max` should be set or the inconsistency stated. Either the radius is generous or the range is understated. TWZ's 3,700 miles does not say whether it is a combat or a ferry figure. https://www.twz.com/air/chinas-kd-21-air-launched-ballistic-missile-appears-to-be-operational
- **F7 (minor). KJ-500 / KQ-200 / Y-9 EW performance.combat_radius_km = 750.** Dahm's 750 km comes with 5-8 h on station, is measured from the South China Sea island outposts, and assumes 80-100% of maximum endurance. The notes say "from base", which drops that context. It is a patrol radius with long loiter, not a maximum radius. The KJ-500's 12 h endurance would allow more radius with less loiter. https://www.jhuapl.edu/sites/default/files/2022-12/SpecialMissionAircraftandUnmannedSystems.pdf
- **F8 (minor). CN_BMR_H6N status.in_service = 20, medium.** Both sources are estimates and they differ by 40% (IISS 12+, FAS "cautiously" 20). Under SCHEMA "sources differ widely" this is low confidence. The point value could be 12-16 with max 20. https://thebulletin.org/premium/2025-03/chinese-nuclear-weapons-2025/
- **F9 (minor, completeness). CN_EW_Y9 status.first_commissioned = null.** CMPR 2024 dates the public debut of the Y-9 jammer (GX-11) to 2019. Dahm records the Y-9JB in PLANAF service by 2019 (new paint scheme seen late 2019) and says it has replaced the Y-8JB. At least a low-confidence estimate should be recorded. https://www.andrewerickson.com/wp-content/uploads/2024/12/DoD_China-Report_2024.pdf
- **F10 (minor, unverified). CN_BMR_H6N hardpoints = 1.** I could not confirm or refute whether the H-6K underwing pylons are kept, because WebSearch was exhausted and TWZ does not mention them. The note handles this honestly; it is listed here as an open question only.

No critical or major errors found.

## Resolution

Fix pass 2026-12-08. The file had not been touched since the audit, so every finding was still open. Web access: WebFetch worked. One WebSearch query was used. The Dahm (JHU/APL), DoD CMPR 2023 and CMPR 2024 PDFs were downloaded and their text extracted locally so the passages could be quoted. Validator: 0 errors and 0 warnings after the fixes.

- **F1, accepted.** The Aviationist confirms three KD-21 are visible and says the right wing "is likely carrying another missile". ALBM4 is renamed "maximum (inferred) load". Its basis now says three were seen and the fourth inferred, and that four is a maximum, not a routine load. The H-6K notes were reworded to match.
- **F2, partly accepted and partly rejected.** Accepted: the CMPR 2023 phrase "six weapons pylons instead of four" refers to the H-6J (described there as "a naval variant of the H-6K"). The hardpoints note now attributes it correctly. Rejected: the six-YJ-12 figure for the H-6K does not rest only on Wikipedia. The CMPR 2024 H-6K paragraph says, right after "The H-6K can carry six LACMs": "This aircraft carries six supersonic long-range YJ-12 ASCMs". The ASUW basis now quotes CMPR 2024 directly, and dod-cmpr-2024 was added to the hardpoints sources. Hardpoints stay at high confidence, supported by two DoD statements, Wikipedia and APA.
- **F3, accepted.** TWZ (2022) does say "would likely impose a severe performance penalty". The basis now quotes this and notes that TWZ does not say what kind of penalty.
- **F4, mostly accepted.** wiki-h6 was removed from the H-6K in_service sources. The note now says the H-6 article gives no current H-6K count (about 15 in 2015) and gives about 219 for all variants (April 2025). It also says the "231+" figure is labelled 2020 in the article but footnoted to IISS Military Balance 2010. The Y-9 EW part is **rejected**: the Wikipedia Shaanxi Y-9 operators section does say "8 unit Y-9JZ (GX-8)" for the navy, citing Rupprecht 2018. So wiki-y9 does support the minimum of 8. The note now names where each figure comes from.
- **F5, recorded as a range.** TWZ: "entered service with the PLAAF at the end of 2014". Dahm, citing Janes: "The PLAAF received its first KJ-500 in 2015". Both are credible, and `first_commissioned` is a single integer, so it keeps 2015, the A-grade source's year. The status note quotes both and says to read it as 2014-2015.
- **F6, accepted (inconsistency stated).** No source gives a true H-6K ferry range, so no `max` could be sourced. Wikipedia's "Range 6,000 km" is not labelled as ferry range, and TWZ's 3,700 miles is ambiguous. The H-6K ferry-range note now carries an explicit consistency warning that the figures cannot be literal ferry range and loaded radius at the same time, and that a fuel model should derive one from the other. H-6J and H-6N refer to that note.
- **F7, accepted.** Dahm was checked verbatim: "can operate for 5-8 hours up to 750 kilometers (400 nautical miles) from the PLA SCS outposts", with endurance taken as "80-100 percent of advertised maximum endurance". The combat_radius notes for KJ-500, KQ-200 and Y-9 EW now say "patrol radius with long loiter, not a maximum radius" and that it is measured from the Spratly airfields. The entry notes for the KJ-500, the KQ-200 and the Y-9 EW were also corrected, including one that wrongly said "from mainland bases". The value of 750 is kept.
- **F8, accepted on confidence; value kept.** FAS says the numbers "are unknown" and "cautiously" estimates 20. IISS gives 12+, which is a floor. Confidence was lowered from medium to low. The value stays at 20 with a minimum of 12, because 20 is the only explicit point estimate and IISS's 12+ does not contradict it.
- **F9, accepted.** CN_EW_Y9 `first_commissioned` is set to 2014 as a low-confidence estimate. That is the year the GX-8 was first intercepted on an operational flight (the Janes 2014 headline cited by the Wikipedia Y-9 article), and the note says it is not a declared service entry. Dahm's line that the Y-9JB has replaced the Y-8JB, with naval markings seen in late 2019, is also cited. The CMPR 2024 2019 debut date belongs to the Y-9 GX-11 jammer, not the modelled ELINT variant, and the note says so.
- **F10, left open (no change).** One search found only an unsourced equipment-database claim of six wing hardpoints plus one belly station, which is not citable. The TWZ 2019 photos show only the centreline station. Hardpoints stay at 1, with the existing note explaining that the wing pylons appear to be kept but are unconfirmed.
