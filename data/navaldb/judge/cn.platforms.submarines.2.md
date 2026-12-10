# Judge report: cn/platforms.submarines.2.json

Auditor: independent judge (second pass). Audit date: 2026-12-08.
File under audit: `data/navaldb/cn/platforms.submarines.2.json`. It has 5 entries: CN_SSP_039A, CN_SSP_039C, CN_SSK_KILO, CN_SSN_095 and CN_SSBN_096, with 112 datums.
Validator: `node scripts/navaldb-validate.mjs` reports 0 errors and 0 warnings, for this file alone and for the whole tree.

**Research limits.** WebSearch was unavailable for the whole audit because the shared per-turn search budget was already used up. All checks below were made with WebFetch on pages I picked myself, mostly the cited primary pages. Some pages could not be read:
- Naval News (2025 review) returned HTTP 403, so the Kilo and Yuan counts attributed to it are unverified.
- The ONI and Erickson USCC PDFs came back as binary. I extracted their text locally with pdftotext and read the passages myself.

## Verdict

This is a careful, well-hedged file. Every load-bearing figure I could check against a primary or top-tier source holds up:
- **Yuan:** 21 boats per DoD via CRS; 77.6 m, 3,600 t, six 533 mm tubes.
- **Kilo:** 12 bought, the two 877EKM retired in 2021, 8 able to fire ASCMs; Club-S 3M-54E has 220 km range and a 200 kg warhead.
- **Type 095:** none in service. ONI says late 2020s to 2030s. Janes reports three hulls at Huludao. Beam about 12 m, displacement 9,000-11,000 t. VLS estimates of 8 cells (Defense News), 12-16 (Sutton) and 12-18 (Naval War College).
- **Type 096:** ONI (March 2026) says it will carry the JL-4. The Nuclear Notebook judges 12-16 tubes more likely and treats 24 as an anonymous claim. Wikipedia gives about 20,000 t.

Confidence labels are mostly conservative. Disagreements between sources are kept as min/max values with notes rather than hidden. I found no critical errors. The problems are minor:
- The Type 095 length value (110 m) no longer matches any hull: Janes now says the first boat is about 107 m and the other two are about 122 m.
- The Type 095 VLS range mixes cell counts with tube and missile counts.
- Range and endurance figures from the S20 export derivative are folded into Yuan ranges.
- The JL-3 and JL-4 weapon ids point to nothing, because neither is in `roster.json`.
- The Yuan hull list stops at 346 although seaforces lists 347.
- A few datums rest on pages the researcher could not open.

**Score: 8.5 / 10.**

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| CN_SSP_039A | status.in_service | 21 (17-21) | DoD via CRS: "21 YUAN class ... (Type 039A/B)" delivered; IISS 4+16 = 20 (via Wikipedia) | https://www.everycrsreport.com/files/2025-04-24_RL33153_e7d0d9c799c5e97e4cb6e661498b2bed09b722c6.html ; https://en.wikipedia.org/wiki/Type_039A_submarine | agree |
| CN_SSP_039A | dimensions.length_m | 77.6 | 77.6 m | https://en.wikipedia.org/wiki/Type_039A_submarine ; https://www.seaforces.org/marint/China-Navy-PLAN/Submarines/Type-039A-Yuan-class.htm | agree |
| CN_SSP_039A | beam / draft | 8.4 / 6.7 | 8.4 / 6.7 m | same two sources | agree |
| CN_SSP_039A | displacement_full_t | 3600 | 3,600 t submerged; TWZ "approximately 3,600 tons" | Wikipedia; seaforces; https://www.twz.com/41230/chinas-latest-submarine-seems-to-have-lifted-its-sail-design-from-swedens-new-a26-class | agree |
| CN_SSP_039A | displacement_surfaced_t | 2300 | 2,300 t (seaforces only) | seaforces | agree (single C-grade source; labelled low, which is correct) |
| CN_SSP_039A | max_speed_kn | 20 | 20 kn | Wikipedia; seaforces | agree |
| CN_SSP_039A | aip_speed_kn | 5 (4-6) | 4-6 kn for conventional AIP generally | https://cimsec.org/neither-fish-nor-fowl-chinas-development-of-a-nuclear-battery-aip-submarine/ | agree |
| CN_SSP_039A | aip_submerged_endurance_days | 20 | "surface every 20 days" for Chinese Stirling boats | CIMSEC (above) | agree |
| CN_SSP_039A | range_nm | 6500 (6500-8000) | 6,500 nm (seaforces). The Wikipedia infobox gives no range for 039A/B; 8,000 nm is the S20 export brochure figure | seaforces; Wikipedia | value agrees; max comes from the export variant (finding F3) |
| CN_SSP_039A | test_depth_m | 250 | 250 m (Wikipedia infobox) | Wikipedia | agree |
| CN_SSP_039A | torpedo_tubes.count | 6 | 6 x 533 mm | Wikipedia; seaforces | agree |
| CN_SSP_039A | crew | 36 (36-65) | Wikipedia 36; seaforces 65 | both | agree (spread recorded) |
| CN_SSP_039A | armament YJ-19 | listed (039B) | Defense News: PLAN "accepted the YJ-19 for service on its Type 039B" | https://www.defensenews.com/global/asia-pacific/2026/02/24/chinas-new-nuclear-submarine-breaks-cover-amid-shipbuilding-spree/ | agree |
| CN_SSP_039A | armament YJ-18 | listed | CSIS lists the Yuan as a YJ-18 carrier (CSIS mislabels it "Type 041") | https://missilethreat.csis.org/missile/yj-18/ | agree |
| CN_SSP_039A | hull_names | 330-346 (17) | seaforces lists 330-347, with 347 commissioned in 2018 | seaforces | partial (finding F5) |
| CN_SSP_039C | status.in_service | 3 (2-3) | Wikipedia 3 commissioned plus 5 more under development; seaforces 2 (2021) | Wikipedia; seaforces | agree |
| CN_SSP_039C | weapons_capacity | 18 (16-18) | Sutton: 18 normally reported, may be 16 | https://www.hisutton.com/Chinese-Type-039C-Yuan-Class-Submarine.html | agree |
| CN_SSP_039C | sensors (towed array) | integral towed array | Erickson: "integral towed array sonar (the PLAN's first conventional submarine...)"; Sutton the same | https://www.uscc.gov/sites/default/files/2026-03/Andrew_Erickson_Statement_for_the_Record.pdf ; Sutton | agree |
| CN_SSK_KILO | status.in_service | 10 (8-10) | 12 bought, first two (non-ASCM) retired late 2021, giving 10 | CRS (above); https://en.wikipedia.org/wiki/Kilo-class_submarine | agree (Naval News figure itself unverifiable: HTTP 403) |
| CN_SSK_KILO | hull_names 364-375 | 2 x 877EKM, 2 x 636, 8 x 636M; years as filed | same | Wikipedia Kilo-class | agree |
| CN_SSK_KILO | length_m | 73.8 (72.6-73.8) | 636.3: 73.8; 877: 72.6 | Wikipedia; https://www.naval-technology.com/projects/kilo877/ | agree |
| CN_SSK_KILO | displacement_full_t | 3950 (3075-3950) | 636.3: 3,950; 877: 3,075 (Wikipedia); 877EKM: 3,950 (Naval Technology) | both | agree |
| CN_SSK_KILO | range / submerged range | 6000 (6000-7500) / 400 | 6,000-7,500 nmi at 7 kn; 400 nmi at 3 kn | both | agree |
| CN_SSK_KILO | test_depth / endurance / crew | 300 / 45 / 52 | 300 m max, 240 m operating / 45 days / 52 | both | agree |
| CN_SSK_KILO | weapons_capacity / mines | 18 / 24 | 18 torpedoes (6 in tubes + 12 on racks) / 24 mines | both | agree |
| CN_SSK_KILO | 3M-54E (Club-S) | 4 rounds; 220 km, 200 kg | 3M-54E: 8.2 m, 220 km, 200 kg. Wikipedia: "4 Kalibr/Club (some versions)" | https://missilethreat.csis.org/missile/ss-n-27-sizzler/ ; Wikipedia | agree |
| CN_SSK_KILO | ASCM-capable count | 8 of 12 | DoD via CRS: "12 ... eight of which can launch ASCMs" | CRS | agree |
| CN_SSN_095 | status.in_service | 0 | ONI: Type 095/096 "expected to enter service during the late 2020s through 2030s"; Defense News: service could be "as far away as 2029" | https://www.uscc.gov/sites/default/files/2026-03/RADM_Brookes_Testimony.pdf ; Defense News | agree |
| CN_SSN_095 | building_or_planned | 3 (1-3) | Janes, 17 Nov 2026: one 107 m hull plus two 122 m hulls at Huludao | https://www.janes.com/defence-intelligence-insights/defence-news/industry/china-to-launch-third-122-m-type-095-nuclear-attack-submarine | agree |
| CN_SSN_095 | length_m | 110 (105-122) | First hull: Janes now about 107 m; Defense News, TWZ and Army Recognition 110 m; Sutton 105-110 m. Follow-on hulls: Janes 122 m; TWZ 120 m | Janes; Defense News; https://www.hisutton.com/China-Type-095-Submarine-Launched.html ; https://www.twz.com/sea/chinese-next-generation-submarine-developments-spotted-in-new-satellite-imagery | range agrees; value is stale (finding F1) |
| CN_SSN_095 | beam_m | 12 (12-13) | Janes 12 m; Defense News about 12 m; Army Recognition "approaching 12 meters" | Janes; Defense News; https://www.armyrecognition.com/news/navy-news/2026/satellite-images-reveal-chinas-new-type-095-nuclear-attack-submarine | agree |
| CN_SSN_095 | displacement_full_t | 10000 (7000-11000) | Defense News 9,000-10,000 t; Janes 10,000-11,000 t (122 m hulls); Army Recognition >7,000 t | as above | agree |
| CN_SSN_095 | vls.cells | null (8-18) | Defense News: 8 cells, perhaps 3 missiles each; Sutton: "perhaps 12-16 missiles"; NWC: 12-18 VLS tubes; Luck: "too early to be sure" | Defense News; Sutton; https://digital-commons.usnwc.edu/cmsi-maritime-reports/30/ ; TWZ | agree on null; units mixed (finding F2) |
| CN_SSN_095 | weapons_capacity max | 40 | Sutton: "up to 40 weapons", speculation | Sutton | agree (labelled as a guess) |
| CN_SSN_095 | propulsion (pumpjet, X-tail) | pumpjet confirmed in imagery of Sept 2026 | TWZ: pumpjet "immediately stands out"; X-shaped stern | TWZ | agree |
| CN_SSBN_096 | status.in_service | 0 | ONI: late 2020s through 2030s; DoD 2024 (quoted by Erickson): "late 2020s or early 2030s" | ONI; Erickson | agree |
| CN_SSBN_096 | armament JL-4 | JL-4 | ONI: "The Type 096 SSBN equipped with JL-4 SLBMs" | ONI | agree |
| CN_SSBN_096 | vls.cells | null (12-24) | Nuclear Notebook: "more likely carry 12 to 16 missiles"; 24 from anonymous sources | https://thebulletin.org/premium/2026-07/chinese-nuclear-weapons-2026/ | agree |
| CN_SSBN_096 | displacement_full_t | 20000 | about 20,000 t submerged, an estimate (Wikipedia) | https://en.wikipedia.org/wiki/Type_096_submarine | agree (low/estimate is correct) |
| CN_SSBN_096 | fleets note | 8-10 future SSBNs | Nuclear Notebook: "future fleet of eight to 10 SSBNs" | Bulletin | agree |
| ONI projections | notes (039A, KILO, 095) | all-nuclear shift; retirements by 2027; 20-30 new SSGNs/SSBNs by the early 2040s | ONI states all three | ONI | agree |

## Citation audit

I opened 20 cited sources and checked the specific datums against them.

| Source id | Datum(s) checked | Supports? |
|---|---|---|
| crs-rl33153 | 21 Yuan; 25+ by 2025; 12 Kilo, 8 ASCM-capable; 2 retired late 2021; Type 096 "follow-on longer range SLBM" | Yes |
| uscc-oni-brookes-2026 | 095/096 late 2020s-2030s; 096 with JL-4; all-nuclear shift; Type 041 Zhou; 2027 retirements; 20-30 by the early 2040s | Yes |
| uscc-erickson-2026 | 039C towed array; YJ-18/YJ-19/CJ-10; new heavyweight torpedo comparable to Mk 48 / Black Shark; 096 "late 2020s or early 2030s" | Yes |
| wiki-type-039a | 77.6 / 8.4 / 6.7 / 3,600 / 20 kn / 250 m / 36; IISS 4+16; 039C 3+5; fleets by hull number | Yes for these. **No for range_nm**: the infobox gives no 039A/B range, only the S20 export figure |
| seaforces-type039a | 6,500 nm; 2,300 t; crew 65; 039C = 2 | Yes |
| cimsec-nuclear-battery-2025 | 4-6 kn; 20 days; 7.1 m pressure hull; 2 x 1.5 MW generators | Yes |
| hisutton-039c-2021 | 16-18 stows; YJ-18 about 290 nm; YJ-82 about 20 nm; towed array; Stirling AIP; mines; 20-25 guess | Yes |
| twz-039c-sail-2021 | about 250 ft; about 3,600 t | Yes |
| wiki-kilo-class | All dimension and performance figures; 4 Club; hull table | Yes |
| navaltech-kilo877 | 72.6 m; 2,300 / 3,950 t; 10 / 17 kn; 6,000 / 400 nm; 300 m; 45 days; 52 crew; 18 torpedoes / 24 mines; TEST-71MKE | Yes |
| csis-mt-ss-n-27 | 3M-54E: 220 km / 200 kg / 8.2 m | Yes |
| csis-mt-yj18 | Yuan listed as a carrier | Yes (CSIS's own mislabel "Type 041" for Yuan, not the file's fault) |
| janes-type095-third-2026 | 3 hulls; 122 m; 10,000-11,000 t; first hull 107 m with 12 m beam | Yes |
| defensenews-type09v-2026 | 110 m; 12 m; 9,000-10,000 t; 8 VLS cells; YJ-19 on 039B; service possibly 2029 | Yes |
| hisutton-type095-launched-2026 | 105-110 m; 12-16 missiles; up to 40 weapons; YJ-17/YJ-20; sonar not ascertained | Yes |
| twz-nextgen-subs-2026 | 120 m; pumpjet; X-tail; Luck "too early"; bow openings; Jiangnan 120 m boat | Yes |
| armyrecognition-type095-2026 | 110 m; about 12 m; >7,000 t | Yes |
| cmsi-cmr30 | 12-18 VLS tubes; Improved Akula I; Dolgorukiy | Yes |
| bulletin-nuclear-notebook-cn-2026 | 12-16 likely; 24 anonymous; 8-10 SSBN fleet; Huludao hall 2022 | Yes (JL-4 not mentioned there; the file correctly attributes JL-4 to ONI) |
| wiki-type-096 | 20,000 t; Reuters "on track"; Nov 2023 hull sections | Yes (Wikipedia lists JL-3?, not JL-4) |

Sources I could not open (HTTP 403): navalnews-plan-review-2025-pt2. The researcher also flagged usni-carlson-yuan-2015, iiss-boomtime-bohai-2026 and scmp-type095-2026 as read from search-result summaries only. These are disclosed in the source notes. None carries a datum on its own above low confidence, except navalnews for the Kilo count; that count is independently derivable from CRS.

## Findings

- **F1 (minor), CN_SSN_095.dimensions.length_m.** The value of 110 m describes only the first hull, as first reported. Janes (17 Nov 2026) now gives about 107 m for hull 1 and about 122 m for hulls 2 and 3; TWZ gives about 120 m for the September 2026 boat. The note acknowledges this, but the headline value matches no current measurement and does not represent the production standard (2 of 3 hulls). **Correction:** set the value to 122 (range 105-122) and keep the note that hull 1 is about 107 m. Alternatively, split the first hull out as a separate variant. Displacement should then be 10,000-11,000 t. Source: https://www.janes.com/defence-intelligence-insights/defence-news/industry/china-to-launch-third-122-m-type-095-nuclear-attack-submarine
- **F2 (minor), CN_SSN_095.vls.cells.** The min/max of 8-18 mixes different units:
  - Defense News gives 8 large cells holding about 3 missiles each, roughly 24 weapons.
  - NWC gives 12-18 tubes.
  - Sutton gives 12-16 missiles.

  The min of 8 counts cells while the max of 18 counts tubes, so the range would confuse a simulation. **Correction:** state the range in missiles, about 12-24, or record the 8-cell multi-round option in the note only. Source: https://www.defensenews.com/global/asia-pacific/2026/02/24/chinas-new-nuclear-submarine-breaks-cover-amid-shipbuilding-spree/
- **F3 (minor), CN_SSP_039A.performance.range_nm.** The max of 8,000 nm and the citation of wiki-type-039a both come from the S20 export-derivative brochure; the Wikipedia infobox gives no range for the 039A/B. The citation does not support a PLAN-boat figure. **Correction:** cite seaforces only for 6,500 nm, drop the max or move it into the note as an S20 figure, and remove wiki-type-039a from sources. Source: https://en.wikipedia.org/wiki/Type_039A_submarine
- **F4 (minor), CN_SSBN_096.armament weapon ids CN_SLBM_JL4 / CN_SLBM_JL3.** Neither id is in `roster.json`, and no weapons file defines them, so the references dangle. The validator does not check this. **Correction:** add canonical SLBM ids to the roster and a weapons entry, or map the JL-3 to whatever id `platforms.submarines.1.json` uses for the Type 094 once that id is made canonical. Source: ONI testimony https://www.uscc.gov/sites/default/files/2026-03/RADM_Brookes_Testimony.pdf for the JL-4 fit.
- **F5 (minor), CN_SSP_039A.hull_names.** The list stops at 346, but seaforces lists SS 347 (2018) as a Type 039B. Add 347, marked low confidence, to match the in_service note. Source: https://www.seaforces.org/marint/China-Navy-PLAN/Submarines/Type-039A-Yuan-class.htm
- **F6 (minor), CN_SSK_KILO.armament.0 note.** The note says the eight ASCM-capable boats are "the eight Project 636M boats". DoD (via CRS) gives only the count of eight and says the two retired 877EKM boats were non-ASCM. The mapping to 636M is the researcher's inference, plausible but unsourced, and should be worded as such. The two 1997-98 Project 636 hulls (366/367) would then be ASCM-incapable, which matters for the in_service range of 8-10. Source: https://www.everycrsreport.com/files/2025-04-24_RL33153_e7d0d9c799c5e97e4cb6e661498b2bed09b722c6.html
- **F7 (minor, calibration), CN_SSK_KILO.dimensions.** The length of 73.8 m and displacement of 3,950 t are Wikipedia's Project 636.3 (Russian domestic) figures. PLAN boats are 636/636M export boats. The difference is negligible for simulation, but the note should say the figures are 636.3. Source: https://en.wikipedia.org/wiki/Kilo-class_submarine
- **F8 (minor, citation provenance).** Four sources were read only through search-result snippets: Naval News, USNI/Carlson, IISS and SCMP. Their single figures are kept at low or medium confidence, which is acceptable. CN_SSK_KILO.status.in_service is medium and leans on Naval News, but CRS independently supports it (12 minus 2 = 10), so medium is earned.

No critical findings. I found no misidentified systems or missing major classes in this file's scope. The Type 041 Zhou and the Jiangnan sail-less boat are mentioned in notes and belong in another file.

## Resolution

Fix pass, 2026-12-08. WebSearch and WebFetch were both available. I re-opened Janes (third Type 095 hull), Defense News (Type 09V), seaforces (Yuan), Wikipedia (Type 039A, Kilo class), and one new source, Militarnyi (Improved Kilo). Nothing in the file had been changed for these findings before this pass. The validator now reports 0 errors and 0 warnings.

- **F1 (CN_SSN_095 length): accepted.** Janes confirms "approximately 107 m" for hull 1 and "approximately 122 m" for hulls 2 and 3, with "between 10,000 tonnes and 11,000 tonnes" for the 122 m boats.
  - length_m: value changed from 110 to 122. The range stays 105-122. The note now treats 122 m as the production standard and gives 107-110 m for the first hull.
  - displacement_full_t: value changed from 10,000 to 10,500 and the min from 7,000 to 9,000, giving a range of 9,000-11,000. Defense News (9,000-10,000 t for the 110 m hull) sets the floor. Army Recognition's ">7,000 t" is a lower bound only, so the note keeps it but no longer uses it as the min.
  - The entry notes now say "107-110 m" for the first hull.
- **F2 (CN_SSN_095 vls.cells): accepted.** Defense News confirms "eight" universal cells with "perhaps three missiles each". The cells datum now counts only single-missile tubes, with min 12 and max 18 (NWC 12-18 tubes, Sutton 12-16). The 8-cell, three-round layout moves to the note, which also gives the overall missile-load spread of about 12-24. The value stays null.
- **F3 (CN_SSP_039A range_nm): accepted.** Wikipedia gives no 039A/B range; its only range is the S20 export figure of "8000 nautical miles at 16 knots". Seaforces gives 6,500 nmi.
  - The 8,000 nm max is removed, and the min goes with it as redundant.
  - wiki-type-039a is removed from this datum's sources.
  - The S20 figure is kept in the note only, labelled as an export figure that is not used.
- **F4 (CN_SLBM_JL4 / CN_SLBM_JL3 ids not in the roster): rejected for this pass, out of scope.** This pass may edit only this file and its report, and the fix needs a change to `roster.json` plus a weapons entry.
  - CN_SLBM_JL3 is the same id that `cn/platforms.submarines.1.json` uses for the Type 094, so both files will resolve once a roster or weapons pass adds canonical SLBM ids.
  - The JL-4 fit stays as it is, because ONI supports it.
  - Follow-up: add CN_SLBM_JL3 and CN_SLBM_JL4 to the roster.
- **F5 (CN_SSP_039A hull_names): accepted.** Seaforces lists SS 347 as a Type 039B commissioned in 2018. Changcheng 347 is added. hull_names entries have no confidence field, so the hull_names_note marks 347 as low confidence, seaforces only.
- **F6 (Kilo 636M ASCM mapping): accepted, with new evidence.** Militarnyi states that "All submarines of the second Chinese order were initially equipped with the Kalibr missile system (export name Club-S)". That order is the 2002 contract for eight boats delivered 2004-06. This supports the eight-boat mapping.
  - Militarnyi does not use the label "636M" for the Chinese boats, and no source says the 1997-98 pair (366/367) lack Club-S.
  - The Club-S note and the entry notes now present the mapping as the file's inference, backed by CRS plus Militarnyi.
  - militarnyi-improved-kilo is added as a source (trade_press, reliability B).
- **F7 (Kilo dimensions are 636.3 figures): accepted.** Wikipedia confirms that 73.8 m and 3,950 t are Project 636.3 figures and that it gives no separate Project 636 figure. The values are unchanged. The length_m and displacement_full_t notes now say this, and that the difference does not matter for simulation.
- **F8 (citations read only through snippets): no change needed.** The judge found the confidence labels acceptable. The Kilo in_service count of 10 can also be derived from CRS (12 minus 2), so medium confidence stands.
