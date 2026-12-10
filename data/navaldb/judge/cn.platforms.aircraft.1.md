# Judge report: cn/platforms.aircraft.1.json

Judge pass: 2026-12-08. File: `data/navaldb/cn/platforms.aircraft.1.json` (8 entries, 119 datums). Validator: 0 errors, 0 warnings (high 8 / medium 20 / low 91; 103 estimates; 22 null).

Web access: yes. The shared WebSearch budget ran out after my first query, so all checks below come from pages I opened directly with WebFetch: Wikipedia, CSIS ChinaPower, the DoD 2024 China Military Power Report (PDF text extracted), RUSI, RAeS, TWZ, Defence Security Asia, HK01, Airforce Technology, MilitaryFactory, and the Chinese Military Aviation blog.

## Verdict

This is a careful, well-hedged file. Almost every figure I checked matches the page it cites. Confidence labels are conservative, nearly everything is marked as an estimate, and disagreements between sources are kept as min/max values with explanatory notes rather than hidden. The DoD 2024 claims all check out word for word: the 2023 transfer of about 300 fighters, all H-6J and JH-7 going to the PLAAF, over 225 J-16s in 2023, PL-17 IOC in 2023, and the catapult J-15 and J-15D still listed as "in development". The IISS Military Balance 2026 counts as reproduced on Wikipedia also match: J-15 60, J-15T 50+, J-15D 6, J-35 4+, J-11B/BS 50, J-16 430 + 20 J-16D. I found no wrong weapon class, no non-existent system and no wrong missile count on any platform.

The problems are smaller:
- **J-20 combat radius:** the 2,000 km value is Wikipedia's ambiguous "combat range" read as a radius. That is likely well above the real internal-fuel radius.
- **J-15T count is out of date:** the cited blog now says at least 89 delivered, not 81.
- **Naval J-35 MTOW is capped too low:** the file's range stops at 30 t, but the cited blog puts the naval J-35 above 30 t.
- **A few citations don't support their datum:** CSIS for J-20 crew, the blog homepage for J-20 length, and the J-10CE Pakistan loadout claim.

Score: 8/10.

## Figures independently checked

| Entry | Field | File value | Judge value | Source | Result |
|---|---|---|---|---|---|
| CN_FTR_J15 | status.in_service | 60 (60-66) | IISS MB2026: 60 J-15; TWZ: 66 built in 4 batches | https://en.wikipedia.org/wiki/People%27s_Liberation_Army_Naval_Air_Force ; https://www.twz.com/air/chinas-j-15t-enhanced-carrier-based-flanker-officially-unveiled | agree |
| CN_FTR_J15 | length / span / folded span | 22.28 / 14.7 / 7.4 m | 22.28 / 14.70 / 7.4 m | https://en.wikipedia.org/wiki/Shenyang_J-15 | agree |
| CN_FTR_J15 | empty_weight_kg | 17,500 | TWZ: 38,600 lb = 17,509 kg | https://www.twz.com/21975/china-looks-to-replace-its-j-15-carrier-fighter-jets-amid-reports-of-crashes | agree |
| CN_FTR_J15 | stobar_max_launch_weight_kg | 28,100 | CSIS: about 62,000 lb (= 28,123 kg) | https://chinapower.csis.org/aircraft-carrier/ | agree |
| CN_FTR_J15 | max speed / radius / range / hardpoints / load | 2300 / 1270 / 3500 / 12 / 6500 | identical | https://en.wikipedia.org/wiki/Shenyang_J-15 | agree |
| CN_FTR_J15 | max speed (blog) | Mach 2.4 per note | Mach 2.4, span 15 m | https://chinese-military-aviation.blogspot.com/p/fighters-ii.html | agree |
| CN_FTR_J15T | status.in_service | 81 (50-81) | Blog now: "at least 89 J-15Ts have been delivered by late 2026"; IISS 50+ | https://chinese-military-aviation.blogspot.com/p/fighters-ii.html | **disagree (stale)** |
| CN_FTR_J15T | ew_variant_in_service | 6 | IISS MB2026: 6 J-15D | https://en.wikipedia.org/wiki/People%27s_Liberation_Army_Naval_Air_Force | agree |
| CN_FTR_J15T | ASUW_HEAVY 4 x YJ-83K | 4 | 4 x 700 kg YJ-83K, imagery early July 2026; STOBAR J-15 usually 1-2 | https://defencesecurityasia.com/en/china-fujian-supercarrier-j15t-heavy-anti-ship-strike-capability-indo-pacific | agree |
| CN_FTR_J15T | PL-15 / PL-10, AESA, WS-10, single seat | as file | as file; at least 14 operational Nov 2024 | https://www.twz.com/air/chinas-j-15t-enhanced-carrier-based-flanker-officially-unveiled | agree |
| CN_FTR_J15T | engines | conflict noted (TWZ WS-10 vs blog AL-31F) | Blog: "mostly powered by AL-31F3", 04 batch WS-10H | https://chinese-military-aviation.blogspot.com/p/fighters-ii.html | agree (conflict correctly recorded) |
| CN_FTR_J35 | length / span / Mach / ceiling / radius | 17.3 / 11.5 / 1.8 / 16,000 / 1250 (max 1900) | identical (radius 1,250 internal; 1,900 refuelled; 2,000 with tanks) | https://en.wikipedia.org/wiki/Shenyang_J-35 | agree |
| CN_FTR_J35 | mtow_kg | 28,000 (28,000-30,000) | Wikipedia 28,000; blog: naval J-35 "MTOW is >30t" | https://chinese-military-aviation.blogspot.com/ | **partial disagree** (max too low) |
| CN_FTR_J35 | in_service | 30 (4-30) | Blog: at least 30 produced by mid-2026; IISS 4+; Wikipedia 57+ built, all variants | https://chinese-military-aviation.blogspot.com/ ; https://en.wikipedia.org/wiki/Shenyang_J-35 | agree |
| CN_FTR_J35 | internal_bay_missiles | 6 | TWZ: bay "scaled to carry six" PL-15E (inference); Wikipedia: six internal | https://www.twz.com/air/new-version-of-chinese-pl-15-air-to-air-missile-tailored-for-stealth-fighters-revealed | agree |
| CN_FTR_J35 | hardpoints (external) | 6 | Blog: six for naval J-35, four for J-35A; Wikipedia 6 external | https://chinese-military-aviation.blogspot.com/ | agree |
| CN_FTR_J20 | length | 21.2 (20.3-21.2) | Wikipedia 21.2; CSIS 20.3-20.5 (satellite imagery) | https://chinapower.csis.org/china-chengdu-j-20/ | agree |
| CN_FTR_J20 | span / MTOW | 13.01 (12.88-13.5) / 37,000 (34,000-37,000) | Wikipedia 13.01 / 37,000; CSIS 12.88-13.5 / 34,000-37,000 | https://chinapower.csis.org/china-chengdu-j-20/ | agree |
| CN_FTR_J20 | combat_radius_km | 2000 (1200-2000) | Wikipedia "combat range" 2,000 km; CSIS gives total *range* 1,200-2,700 km and no radius | https://chinapower.csis.org/china-chengdu-j-20/ | **disagree** (range treated as radius) |
| CN_FTR_J20 | internal_bay_missiles | 6 (6-8) | TWZ Zhuhai 2018: 4 PL-15 + 2 PL-10; RUSI: six PL-16 internally | https://www.twz.com/24841/chinas-j-20-stealth-fighter-stuns-by-brandishing-full-load-of-missiles-at-zhuhai-air-show | agree |
| CN_FTR_J20 | in_service | 500 (300-500) | RUSI: ~300 mid-2025, ~120/yr; Wikipedia (Rupprecht): ~500 produced and delivered mid-2026 | https://www.rusi.org/explore-our-research/publications/insights-papers/evolution-russian-and-chinese-air-power-threats | agree (top of range) |
| CN_FTR_J20 | building_or_planned | 1000 | RUSI: ~1,000 J-20/A/S by 2030 | same RUSI URL | agree |
| CN_FTR_J16 | in_service | 450 (350-500) | RUSI ~450 by end-2025; IISS MB2026 430 + 20 J-16D; DoD over 225 in 2023 | https://en.wikipedia.org/wiki/Shenyang_J-16 ; RUSI URL | agree |
| CN_FTR_J16 | length / span / MTOW / speed / ceiling / range / ferry | 21.9 / 14.7 / 35,000 / 2120 / 17,300 / 3000 / 4000 | identical | https://en.wikipedia.org/wiki/Shenyang_J-16 | agree |
| CN_FTR_J16 | PL-17 carriage | external, DoD + RUSI | DoD: J-16 "will be capable of carrying" PL-17, IOC 2023; RUSI: carried externally by J-16 only | https://www.andrewerickson.com/wp-content/uploads/2024/12/DoD_China-Report_2024.pdf | agree |
| CN_FTR_J16 | J-16 builds (note) | ~300, 270 + 30 J-16D early 2023 | identical | https://www.aerosociety.com/news/red-dragon-flankers/ | agree |
| CN_FTR_J11BH | in_service | 50 (50-72) | IISS MB2026: 50 J-11B/BS; 2018: 40 J-11BH + 32 J-11BSH | PLANAF Wikipedia URL; https://en.wikipedia.org/wiki/Shenyang_J-11 | agree |
| CN_FTR_J11BH | speed / ferry / ceiling / hardpoints / MTOW | 2500 / 3530 / 18,500 / 10 / 33,000 | identical (J-11/J-11A spec) | https://en.wikipedia.org/wiki/Shenyang_J-11 | agree |
| CN_FTR_J11BH | weapons PL-12 / PL-8B; BG AESA with PL-10 / PL-15 | as file | as file | https://www.aerosociety.com/news/red-dragon-flankers/ | agree |
| CN_FTR_J10 | length / span / Mach / radius / ferry | 16.9 / 9.8 / 1.8 / 1240 / 2950 | AVIC J-10CE display data: identical; also 1,350 km/h; radius 2,600 km with AAR | HK01 URL in file | agree |
| CN_FTR_J10 | MTOW / ceiling / hardpoints | 19,277 / 18,000 / 11 | Airforce Technology: identical (J-10A-era data) | https://www.airforce-technology.com/projects/j-10/ | agree |
| CN_FTR_J10 | in_service | 300 (220-300) | RUSI: over 300 J-10C in 2025; IISS 2023: 220 J-10C | RUSI URL; https://en.wikipedia.org/wiki/Chengdu_J-10 | agree |
| CN_STK_JH7A | length / span / empty / MTOW / speed / ceiling | 22.32 / 12.8 / 14,500 / 28,475 / 1808 / 16,000 | identical (Wikipedia); MilitaryFactory 22.30 / 28,500 / 1,800 | https://en.wikipedia.org/wiki/Xi%27an_JH-7 ; https://www.militaryfactory.com/aircraft/detail.php?aircraft_id=1176 | agree |
| CN_STK_JH7A | combat_radius_km | 900 (900-1760) | 900 unrefuelled, 1,760 with one AAR (both estimated) | Wikipedia JH-7 URL | agree |
| CN_STK_JH7A | in_service | 200 | ~200 JH-7A (2025); 270 built | Wikipedia JH-7 URL | agree |
| CN_STK_JH7A | hardpoints | 11 (9-11) | Wikipedia 9; MilitaryFactory 9 | Wikipedia JH-7 URL; MilitaryFactory URL | partial disagree (value is the single blog-sourced maximum) |
| CN_STK_JH7A | ferry_range_km | 3700 | MilitaryFactory: operational range 3,700 km | MilitaryFactory URL | agree |
| CN_STK_JH7A | PLAAF transfer | all naval JH-7 to PLAAF | DoD: "all its H-6J bombers and JH-7 maritime strike aircraft" | DoD PDF URL | agree |

## Citation audit

I opened 20 cited sources. 17 fully support what is attributed to them; 3 have problems.

| Source id | Datum | Result |
|---|---|---|
| wiki-planaf | J-15 / J-15T / J-15D / J-35 / J-11B counts | Supports (IISS MB2026 p.254) |
| wiki-shenyang-j15 | J-15 dimensions and performance; July 2026 four YJ-83K; YJ-15 Feb 2026 | Supports |
| twz-j15-crashes-2018 | J-15 empty weight 17,500 kg | Supports (38,600 lb) |
| csis-chinapower-carrier | 28,100 kg ski-jump launch weight | Supports (~62,000 lb) |
| twz-j15t-unveiled-2024 | 66 J-15, 15+ J-15S, at least 14 J-15T, WS-10, PL-15 / PL-10 | Supports |
| dsa-j15t-fujian-yj83k-2026 | 4 YJ-83K; STOBAR usually 1-2; "up to four" YJ-15 analysts' view | Supports |
| cma-fighters-ii | J-15T "at least 81" | **Fails**: page now says at least 89 |
| twz-j35-set-for-service-2025 | "nearly two dozen" J-15T by July 2025 | Mostly supports: TWZ says "almost two-dozen J-15Bs" (J-15B = the J-15T's earlier Western name) |
| wiki-shenyang-j35 | J-35 dimensions, radius, Mach, 6 internal | Supports |
| twz-pl15e-folding-2024 | J-35 bay six; J-20 four to six | Supports (as inference) |
| csis-chinapower-j20 | J-20 length / span / MTOW / range | Supports |
| csis-chinapower-j20 | J-20 crew = 1 (high) | **Fails**: CSIS does not state crew size. The figure itself is right. |
| cma-fighters-stealth | J-20 length 21.2 m | **Fails**: the blog homepage gives no J-20 dimensions, only "more than 300 J-20s ... by 2024". The URL is the blog front page, a moving target. |
| twz-j20-full-load-zhuhai-2018 | 4 PL-15 + 2 PL-10 | Supports |
| rusi-bronk-air-power-threats-2026 | J-20 300 / 1,000; J-16 350 / 450 / 900; J-10C 300+; six PL-16; PL-17 on J-16 | Supports |
| dod-cmpr-2024 | 300 fighters transferred; J-16 >225; PL-17 IOC; J-15T / J-15D in development; J-35 prototype phase | Supports (all verified in extracted text) |
| raes-rupprecht-red-dragon-flankers-2023 | J-15 60+ / J-15S dozen; J-16 300; J-11B 7 batches; Type 1493; J-11BG AESA | Supports. WS-10B "142 kN" in Rupprecht vs file's "about 135 kN (Wikipedia; Rupprecht)" is a small mismatch. |
| hk01-j10ce-dubai-2019 | J-10CE dims, Mach 1.8, radius 1,240, ferry 2,950 | Supports (AVIC exhibition data) |
| aft-j10 | MTOW 19,277; ceiling 18,000; 11 hardpoints; April 2018 induction | Supports |
| twz-j10c-myth-reality-2025 / cma-fighters-ii | Pakistan J-10CE delivered with 2 PL-10E + 4 PL-15E | **Not supported** in either page I opened (TWZ silent; the blog's fighters-ii page has no J-10CE delivery loadout) |
| wiki-xian-jh7 / militaryfactory-jh7 | JH-7A specs, 200 in service | Supports |

## Findings

1. **MAJOR: CN_FTR_J20 performance.combat_radius_km = 2000 (min 1200).** The 2,000 km figure is Wikipedia's infobox "combat range", with no profile. The other cited source, CSIS, gives 1,200-2,700 km as total *range* and explicitly publishes no radius. Treating a range figure as a radius roughly doubles the J-20's reach in the sim. A radius consistent with CSIS's range band is about 600-1,350 km. Correction: either set the value to about 1,100-1,200 km (low, estimate) with min/max about 600-2,000 and a note that 2,000 is a "combat range" of unknown profile, or move 2,000 to a `range_km` datum. https://chinapower.csis.org/china-chengdu-j-20/
2. **MINOR: CN_FTR_J15T status.in_service = 81 is stale.** The cited Chinese Military Aviation page now reads "At least 89 J-15Ts have been delivered by late 2026". Correction: value / max 89, min 50 (IISS 50+), keep low / estimate. https://chinese-military-aviation.blogspot.com/p/fighters-ii.html
3. **MINOR: CN_FTR_J35 dimensions.mtow_kg = 28,000 (max 30,000).** The Chinese Military Aviation blog gives the naval J-35 MTOW as ">30t" and puts the lighter J-35A below 30 t. Wikipedia's 28,000 kg may describe the land or FC-31 lineage. Correction: raise the max above 30,000 (e.g. 32,000, estimate) and note that the naval version is heavier. https://chinese-military-aviation.blogspot.com/
4. **MINOR (citation): CN_FTR_J20 crew** is marked high and cites csis-chinapower-j20, which does not state crew. The figure is right; replace the citation with Wikipedia or TWZ. https://chinapower.csis.org/china-chengdu-j-20/
5. **MINOR (citation): CN_FTR_J20 dimensions.length_m** cites cma-fighters-stealth (the blog homepage), which gives no J-20 length. The 21.2 m figure is Wikipedia-only, against CSIS's 20.3-20.5 m. Drop the blog citation. Consider making the CSIS imagery-derived figure (about 20.4 m) the value, since it is the only measured figure. https://chinapower.csis.org/china-chengdu-j-20/
6. **MINOR (citation): CN_FTR_J10 CAP loadout basis** says Pakistan's first J-10CE batch "was delivered carrying two PL-10E and four PL-15E", but neither cited source (twz-j10c-myth-reality-2025, cma-fighters-ii) states this. Remove the claim or cite a source that does. https://www.twz.com/air/chinas-j-10c-fighter-separating-myth-from-reality
7. **MINOR (calibration): CN_STK_JH7A hardpoints = 11 (min 9).** Wikipedia ("9 in total") and MilitaryFactory ("nine hardpoints") agree on 9; 11 comes from the C-rated blog alone and counts the intake pod stations. Correction: set the value to 9 and note the two intake pod stations separately (they carry pods, not missiles). https://en.wikipedia.org/wiki/Xi%27an_JH-7
8. **MINOR: CN_FTR_J16 propulsion text** attributes "about 135 kN" to Wikipedia and Rupprecht. Rupprecht actually gives about 142 kN (32,000 lbf) for the WS-10B Series 3. Record it as 135-142 kN. https://www.aerosociety.com/news/red-dragon-flankers/
9. **MINOR (status): CN_FTR_J15 embarked_on Liaoning / Shandong.** The cited blog states plainly that "since 2026 all J-15s stationed on the two STOBAR carriers have been replaced by the new J-15Ts". The file discloses this in a note but still lists the carriers. That is acceptable given the C-rated sourcing, but the default carrier air-wing assignment in scenarios should prefer the J-15T. https://chinese-military-aviation.blogspot.com/p/fighters-ii.html

## Confirmed without correction

J-15 and J-15T dimensions and performance; J-15 count 60; J-15D count 6; the 28,100 kg ski-jump limit; the four-YJ-83K Fujian load; J-35 dimensions, radius, six internal missiles and six external stations; J-20 internal load of 4 + 2 (six PL-16 per RUSI); J-20 fleet trajectory and 2030 projection; all J-16 figures and PL-17 carriage; J-11BH count of 50 and its specs; J-10C manufacturer data and fleet count; JH-7A specs, radius, count of about 200 and transfer to the PLAAF; every DoD 2024 statement used in the file.

## Resolution

Fix pass 2026-12-08. No earlier fix pass had touched this file. Web access: WebSearch (one query) and WebFetch. Validator after the fixes: 0 errors, 0 warnings.

1. **J-20 combat_radius_km: recorded as a range.** I re-read the Wikipedia specs: "Combat range: 2,000 km", no profile given. CSIS gives only a total range of 1,200-2,700 km and no radius. A 2011 Jamestown assessment (newly cited) projected 1,000-1,500 nmi, which is even higher. The value is now 1,350 km (the top of the CSIS-implied radius), min 600, max 2,000, low confidence, estimate. The note explains all three sources.
2. **J-15T in_service: accepted.** The blog now reads "at least 89 J-15Ts have been delivered by late 2026". Value and max are now 89; min stays 50 (IISS); low confidence, estimate.
3. **J-35 mtow_kg: accepted.** The blog says the naval J-35's MTOW is ">30t" and the J-35A's is "<30t". Value is now 30,000, min 28,000 (Wikipedia), max 32,000 (estimate; no source gives a ceiling). Note updated.
4. **J-20 crew citation: accepted.** CSIS does not state crew size, so I removed that citation. The datum now cites Wikipedia ("one (pilot)") and Airforce Technology. The value is unchanged.
5. **J-20 length_m citation: accepted in part.** I removed the blog front page from the length citations, because it gives no J-20 dimensions. I kept 21.2 m (Wikipedia) as the value, with CSIS's imagery-measured 20.3 m as the minimum. The note now names both sources. I did not switch the value to 20.4 m: the existing range already covers the CSIS measurement.
6. **J-10 CAP loadout claim: rejected.** The cited cma-fighters-ii page does support it. It says the first six J-10CEs (101-106) were delivered to Pakistan on 4 March 2022, "each armed with 2 PL-10E and 4 PL-15E AAMs". The judge's reading missed that passage. No change.
7. **JH-7A hardpoints: accepted.** Wikipedia specs say "9 in total (6x under-wing, 2x wing-tip, 1x under-fuselage)", and MilitaryFactory agrees. Value is now 9 (min 9, max 11). The note says the blog's two extra intake stations carry pods, not missiles.
8. **J-16 propulsion text: accepted.** Rupprecht says the WS-10B Series 3 gives "about 32,000lb ... (142kN)". The text now reads 135-142 kN per engine, with each figure attributed to its source.
9. **J-15 embarked_on: rejected (no change), as the judge allowed.** The blog does state that "since 2026 all J-15s stationed on the two STOBAR carriers have been replaced by the new J-15Ts". The file already says so, and the claim rests on one C-rated source. I kept the carrier list so that scenarios set before 2026 still work. Scenario authors should default the 2026+ STOBAR air wings to CN_FTR_J15T.
