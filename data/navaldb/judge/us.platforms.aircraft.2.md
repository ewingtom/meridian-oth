# Judge report: `us/platforms.aircraft.2.json`

Auditor: independent judge (second pass). Date: 2026-12-08.
File: 8 entries (MQ-4C, MQ-25A, MQ-8C, CMV-22B, B-1B, B-52H, B-2A, F-15E/EX), 107 datums.
Validator: `node scripts/navaldb-validate.mjs` reported **0 errors, 0 warnings** (33 high / 33 medium / 41 low; 29 estimates; 23 null).

**Web access note.** The shared WebSearch budget was already used up when this audit started (the first search came back "budget used up"). All checks below were therefore made with WebFetch on pages I picked myself: the cited pages, plus Wikipedia, Boeing, Northrop Grumman and Air & Space Forces pages for independent cross-checks. Fetches to af.mil fact sheets returned HTTP 403, so the Air & Space Forces Magazine almanac pages (which repeat the official fact-sheet figures) stand in for the official USAF numbers.

## Verdict

This is a careful, well-sourced file. Nearly every figure I checked matches its cited page, and most uncertain figures are honestly marked as low-confidence or estimates, with min/max ranges. Dimensions, weights, speeds, ceilings, unrefuelled ranges and crew for all eight aircraft match the manufacturer, Naval Technology or Air & Space Forces almanac figures. So do the weapon capacities that matter most to the simulation: B-1B 24 JASSM/LRASM, 84 Mk 62 or 8 Mk 65 Quickstrike; B-52H 12 external + 8 internal JASSM; B-2 16 JASSM / 16 GBU-31 / 80 GBU-38 / 80 Mk 62; F-15E five JASSM. The 2026 status items also check out: MQ-4C loss on 9 April 2026, MQ-25 Milestone C and LRIP Lot 1, B-2 LRASM shot on 27 June 2026, B-52 loss leaving 75, B-1 inventory of 44.

There is one significant error. The B-1B `combat_radius_km` of 5,543 km is Wikipedia's "combat range" stored as a radius. It does not fit the file's own range figures and roughly doubles the bomber's unrefuelled strike reach. Other problems:
- The F-15EX planned buy is stored as 129, although the newest figure the file itself cites is 267.
- There are a handful of statements in notes that the cited pages do not support.
- There are some minor schema and wording problems.

Score: 8/10.

## Independently checked figures

| Entry | Field | File value | My value | Source URL | Result |
|---|---|---|---|---|---|
| MQ-4C | length_m | 14.5 | 14.5 m (47.6 ft) | https://www.naval-technology.com/projects/mq-4c-triton-bams-uas-us/ | agree |
| MQ-4C | wingspan_m | 39.9 | 39.9 m; NG "130 feet" | naval-technology (above); https://www.northropgrumman.com/what-we-do/aircraft/triton | agree |
| MQ-4C | mtow_kg | 14,628 | 14,628 kg gross take-off | naval-technology (above) | agree |
| MQ-4C | max_speed_kmh | 575 | 357 mph (574.5 km/h) | naval-technology (above) | agree |
| MQ-4C | ceiling_m | 17,000 (15,240-18,290) | 60,000 ft max (NT); "above 50,000 ft" (NG) | naval-technology; northropgrumman (above) | agree |
| MQ-4C | ferry_range_km | 13,700 (13,700-18,430) | 7,400 nmi (NG); 9,950 nmi max unrefuelled (NT); 8,200 nmi (Aviationist) | northropgrumman; naval-technology; https://theaviationist.com/2026/04/15/u-s-navy-confirms-mq-4c-triton-crash/ | agree |
| MQ-4C | endurance_h | 24 | "more than 24 hours" | northropgrumman; https://breakingdefense.com/2026/04/navy-mq-4c-triton-suffers-class-a-mishap/ | agree |
| MQ-4C | in_service | 19 (18-20) | 20 delivered (FY26 budget docs); one lost 9 Apr 2026; one damaged Dec 2025 | breakingdefense 2026/04 (above); aviationist (above) | agree (derived, correctly marked estimate) |
| MQ-4C | programme | 27 total | 27 planned (cut from 68 + 2) | https://breakingdefense.com/2025/09/navy-green-lit-mq-4c-triton-for-initial-operations-despite-open-deficiencies-pentagon-watchdog-says/ ; aviationist | agree |
| MQ-4C | IOC | Aug 2023 | August 2023 | breakingdefense 2025/09 | agree |
| MQ-4C | propulsion | AE 3007H, ~8,500 lbf | AE3007H, 8,500 lb | naval-technology | agree |
| MQ-4C | crew (ground) | 5 operators | 5 ground station operators | naval-technology | agree |
| MQ-25 | length_m | 15.5 | 51 ft (15.5 m) | https://www.boeing.com/defense/autonomous-and-unmanned-systems/mq-25-stingray | agree |
| MQ-25 | wingspan_m | 22.9 (9.5 folded) | 75 ft / 31.3 ft folded | boeing (above) | agree |
| MQ-25 | combat_radius_km | 926 | 500 nmi | https://www.naval-technology.com/projects/mq-25-stingray-unmanned-aerial-refuelling-aircraft/ ; https://theaviationist.com/2025/12/10/boeings-mq-25-first-flight-delayed-to-2026/ | agree |
| MQ-25 | fuel_offload_kg | 6,800 (6,350-7,260) | 15,000 lb (NT); 14,000-16,000 lb (Aviationist) | same two | agree |
| MQ-25 | building_or_planned | 76 | 76 planned; 14 under contract after Lot 1 (3 a/c, $562M, deliveries from 2029) | https://theaviationist.com/2026/09/15/boeing-awarded-lrip-contract-for-mq-25-stingray/ | agree |
| MQ-25 | in_service | 0 | not in service; Milestone C May 2026; production-representative first flight 25 Apr 2026 | aviationist LRIP; naval-technology | agree |
| MQ-25 | strike concept | 2 x LRASM (concept) | display model with two LRASM; "primary mission ... today is aerial refueling" | https://breakingdefense.com/2024/04/boeing-pitches-new-surveillance-strike-missions-for-mq-25-tanker-drone/ | agree |
| MQ-25 | Reagan control | Oct 2026, pLEO link, MD-5 | Oct 19 2026 announcement, MD-5C GCS, pLEO; CVN 77 2024, CVN 76 Aug 2026 | https://theaviationist.com/2026/10/19/mq-25-stingray-controlled-from-uss-reagan/ | agree |
| MQ-8C | length / rotor / MTOW | 10.6 m / 11.2 m / 2,721 kg | 34 ft 8 in / 36 ft 7 in / 6,000 lb | https://en.wikipedia.org/wiki/Northrop_Grumman_MQ-8C_Fire_Scout | agree |
| MQ-8C | max_speed / ceiling | 260 km/h / 6,100 m | 140 kn / 20,000 ft | wikipedia (above) | agree |
| MQ-8C | combat_radius_km | 278 | "out to 150 nautical miles" | https://seapowermagazine.org/navy-is-sustaining-10-operational-mq-8c-fire-scout-uavs-rest-in-storage/ | agree |
| MQ-8C | ferry_range_km | 1,852 | "over 1,000 nautical miles" | https://www.twz.com/44025/the-mq-8c-fire-scout-is-the-long-range-eyes-for-beleaguered-littoral-combat-ships | agree |
| MQ-8C | endurance_h | 10 (8-15) | >8 h (Seapower); >10 h (TWZ); 12 h text / 15 h spec box (Wiki) | seapower; twz; wikipedia | agree |
| MQ-8C | procured / operational | 38 / 10 (2023) | 38 procured, 10 operational, rest Level 2 preservation | seapower | agree |
| MQ-8C | status | sundown end FY2026 | ops end FY2024, sundown end FY2026 (FlightGlobal 29 May 2024) | wikipedia MQ-8C | agree (inference correctly marked low/estimate) |
| MQ-8C | hardpoints | 0 | no armament; arming not funded | twz (above) | agree |
| CMV-22B | programme | 44 | 44 planned (down from 48); 39 ordered July 2018 | https://www.naval-technology.com/projects/cmv-22b-osprey/ | agree |
| CMV-22B | range (ferry_range_km) | 2,130 (2,130-2,158) | 1,150 nmi body / 1,165 nmi spec | naval-technology (above) | agree |
| CMV-22B | payload_kg | 2,720 | 6,000 lb, 23 pax | naval-technology | agree |
| CMV-22B | mtow_kg | 23,859 (to 27,442) | 52,600 lb VTOL; 57,000 STO; 60,500 STO ferry | https://www.boeing.com/defense/military-rotorcraft/v-22-osprey ; https://en.wikipedia.org/wiki/Bell_Boeing_V-22_Osprey | agree |
| CMV-22B | length / width | 17.48 / 25.78 | 57.3 ft fuselage / 84.6 ft rotors turning | boeing V-22 | agree |
| CMV-22B | max_speed_kmh | 509 (to 565) | 275 kn SL / 305 kn at 15,000 ft | wikipedia V-22 | agree |
| CMV-22B | ceiling_m | 7,620 | 25,000 ft | naval-technology; wikipedia V-22 | agree |
| CMV-22B | crew | 4 | four (NT); Boeing 2 CMV crew seats | naval-technology; boeing | agree (difference noted in file) |
| CMV-22B | restrictions | 30 min from landing area; <400 h gearboxes | "further than 30 minutes"; under/over 400 h split | https://breakingdefense.com/2025/01/considerable-effects-how-the-osprey-groundings-hit-one-navy-squadron/ | agree |
| B-1B | in_service | 44 (44-45) | 44 (FY27 budget docs, ASF 2026); almanac 45 | https://www.airandspaceforces.com/b-1-boneyard-flagship-7th-bomb-wing/ ; https://www.airandspaceforces.com/b-1-bombers-iran-british-base/ ; https://www.airandspaceforces.com/weapons-platforms/b-1/ | agree |
| B-1B | length / span / MTOW | 44.5 / 41.8 (24.1) / 216,364 | 146 ft / 137-79 ft / 477,000 lb | almanac B-1 | agree |
| B-1B | max_speed_kmh | 1,335 (1,126-1,450) | Mach 1.25 / 721 kn at 50,000 ft; 608 kn low; "900+ mph at S-L" | https://en.wikipedia.org/wiki/Rockwell_B-1_Lancer ; almanac | agree |
| B-1B | ceiling | 9,144 (to 18,000) | ">30,000 ft" / 60,000 ft | almanac; wikipedia | agree |
| B-1B | ferry_range_km | 11,998 (7,600-11,998) | "approx. 7,455 miles"; Wiki 5,100 nmi / 4,100 nmi loaded | almanac; wikipedia | agree |
| B-1B | **combat_radius_km** | **5,543** | Wiki "combat range" 2,993 nmi; same page gives range 5,100 nmi (9,400 km), 4,100 nmi (7,600 km) with 37,000 lb | wikipedia B-1 | **disagree** (see F1) |
| B-1B | LRASM loadout | 24 | "24 AGM-158A JASSM, JASSM-ER, or LRASM" | almanac B-1 | agree |
| B-1B | mines | 84 Mk 62 / 8 Mk 65 | 84 Mk 62 or 8 Mk 65 (almanac); 12 Mk 65 (Wiki) | almanac; wikipedia | agree |
| B-1B | external pylons | 6; 24 to 36 | six hardpoints; 24 to 36 possible; 12 external | https://www.airandspaceforces.com/air-force-new-external-pylons-b-1-loadout-hypersonic-testing/ ; https://www.twz.com/37828/this-is-our-first-look-at-a-b-1-bomber-carrying-a-stealthy-cruise-missile-externally | agree |
| B-1B | built | "104 built" | Wikipedia gives 100 B-1B production (104 includes 4 B-1A) | wikipedia B-1 | disagree (minor, F7) |
| B-52H | in_service | 75 (75-76) | "75 B-52s" after Edwards crash; almanac 76 | https://www.airandspaceforces.com/article/world-bombers/ ; https://www.airandspaceforces.com/weapons-platforms/b-52/ | agree |
| B-52H | dims / MTOW | 48.5 / 56.4 / 221,350 | 159.3 ft / 185 ft / 488,000 lb | almanac B-52 | agree |
| B-52H | speed / ceiling / range | 1,046 / 15,240 / 14,160 | 650 mph / 50,000 ft / 8,800 miles | almanac B-52 | agree |
| B-52H | crew | 5 | two pilots, nav, radar nav, EWO | almanac B-52 | agree |
| B-52H | JASSM | 20 | 12 external + 8 JASSM-ER internal | almanac B-52; https://www.airandspaceforces.com/b-52-lrasm-integration-anti-ship-missiles/ | agree |
| B-52H | LRASM | planned, 20 | NAVAIR notice 7 Oct 2026; "may soon be able to carry up to 20" | ASF LRASM integration | agree |
| B-52H | Quickstrike-ER | 4 | four observed, Valiant Shield 2018; >40-50 mi standoff; <300 ft water | https://www.twz.com/23705/b-52-tested-2000lb-quickstrike-er-winged-standoff-naval-mines-during-valiant-shield | agree |
| B-2A | in_service | 19 (19-20) | 19 (Wiki); almanac 20 | https://en.wikipedia.org/wiki/Northrop_B-2_Spirit ; https://www.airandspaceforces.com/weapons-platforms/b-2/ | agree |
| B-2A | dims / MTOW | 21 / 52.4 / 152,600 | 69 ft / 172 ft / "Max T-O 336,500 lb" | almanac B-2 | agree |
| B-2A | ceiling / range | 15,240 / 11,100 | 50,000 ft / 6,900 miles | almanac B-2 | agree |
| B-2A | loads | 16 JASSM / 16 GBU-31 / 80 GBU-38 / 80 Mk 62 | same | almanac B-2 | agree |
| B-2A | LRASM shot | 27 Jun 2026, ex-Juneau, VS26 | 27 June 2026, ex-USS Juneau, Valiant Shield 2026, north of Marianas | https://www.airandspaceforces.com/b-2-fires-ship-killing-cruise-missile-lrasm/ | agree |
| B-2A | Quicksink Norway | 3 Sep 2025, Andoya, 2 GBU-31 | 3 Sep 2025, off Andoya; 2 GBU-31; Norwegian P-8A cueing, 4 F-35A | https://theaviationist.com/2025/09/10/usaf-b-2-spirit-norway-quicksink/ | agree |
| B-2A | Quicksink 500 lb | announced 4 Jun 2025, photos 22 Apr 2025; seeker $200k to $50k | same | https://theaviationist.com/2025/06/08/b-2-500-lb-quicksink/ | agree |
| F-15E | dims / MTOW | 19.45 / 13.05 / 36,741 | 63.8 ft / 42.8 ft / 81,000 lb | https://www.airandspaceforces.com/weapons-platforms/f-15e/ | agree |
| F-15E | speed / ceiling / ferry | Mach 2.5 / 50,000 ft / 2,762 mi | same | almanac F-15E | agree |
| F-15E | in_service | 214 (214-218) | almanac 218 (236 produced); Wiki: 3 lost to friendly fire 1-2 Mar 2026, 1 shot down 3 Apr 2026 | almanac; https://en.wikipedia.org/wiki/McDonnell_Douglas_F-15E_Strike_Eagle | agree |
| F-15E | combat_radius_km | 1,272 | 687 nmi "combat range" | https://en.wikipedia.org/wiki/Boeing_F-15EX_Eagle_II | agree (correctly low/estimate) |
| F-15E | JASSM load | 5 | five AGM-158, 11 May 2021, Project Strike Rodeo; previous max two | https://www.twz.com/40559/five-jassm-stealth-missiles-have-been-loaded-on-an-f-15e-strike-eagle-for-the-first-time | agree |
| F-15E | LRASM integration | NAVAIR, Jan 2025, AGM-158C-1 | same; no schedule | https://theaviationist.com/2025/01/09/f-15e-f-15ex-to-be-armed-agm-158c-lrasm/ | agree |
| F-15E | Quicksink test | 28 Apr 2022, single GBU-31 | ~28 Apr 2022, single modified GBU-31; 3 F-15Es Aug 2021 | https://www.twz.com/the-air-forces-new-ship-killing-smart-bomb-has-sunk-its-first-vessel | agree |
| F-15EX | **building_or_planned** | **129** (98-267) | 267 "as of March 2026" (Wiki); 98 (FY25, ASF); FY27 request +24 | wikipedia F-15EX; https://www.airandspaceforces.com/air-force-delays-f-15ex-deliveries-kadena/ ; https://www.airandspaceforces.com/air-force-planner-vision-fighter-fleet-mix-2035/ | **disagree** on choice of value (F2) |
| F-15EX | in_service_f15ex | 22 | Wiki "22 delivered out of 268 planned" but also "17 built" elsewhere on the same page | wikipedia F-15EX | partial (F3) |
| F-15EX | Kadena | 36, none by late Oct 2026 | 36 from FY2027; none arrived as of 28 Oct 2026; first left factory 28 Aug | https://www.airandspaceforces.com/f-22s-f-15s-rotate-in-at-kadena-to-bolster-pacific-airpower/ | agree |

About 68 figures checked; 65 confirmed, 3 disagree.

## Citation audit

| Cited source | Datum / claim checked | Result |
|---|---|---|
| navaltech-mq-4c-triton | length, span, GTOW, speed, 60,000 ft, 9,950/7,400 nmi, payload, 5 operators, AE3007H | supports all |
| northrop-triton | 7,400 nmi, 24+ h, >50,000 ft, "survivable standoff targeting" | supports. **Does not** contain the "weapon-relevant accuracy ... Northern Edge 2023" claim attributed to Northrop Grumman in the notes (F5) |
| breakingdefense-mq4c-class-a-mishap-2026 | 20 delivered, 27 planned, Dec mishap, no FY27 buy | supports |
| breakingdefense-mq4c-ig-audit-2025 | 20 delivered, 27, IOC Aug 2023, $83.1M, IG quote | supports. Does not mention sites cut from five to three (the claim is sourced only to other references) |
| aviationist-mq4c-crash-2026 | 9 Apr 2026, 52,000 to 9,500 ft, Sigonella, 8,200 nmi | supports |
| boeing-mq-25-stingray | length, span, folded span | supports. Fuel offload not on this page (cited correctly elsewhere) |
| navaltech-mq-25-stingray | 15,000 lb, 500 nmi, >8,000 lb thrust, Milestone C May 2026 | supports |
| aviationist-mq25-lrip-2026 | 3 a/c, $562M, 76, 14 under contract, first flight 25 Apr 2026 | supports |
| aviationist-mq25-first-flight-delay-2025 | 14,000-16,000 lb at 500 nmi, IOC "as late as FY2027", a third of Super Hornet sorties | supports. Does not contain the "450 nmi to beyond 700 nmi" Super Hornet radius claim in notes (minor, F6) |
| breakingdefense-mq25-strike-pitch-2024 | two LRASM, NAVAIR quote, 76, "inherently still built in" | supports. Sensor ball not mentioned (minor) |
| seapower-mq8c-ten-operational-2023 | 10 operational, 38, 150 nmi, >8 h | supports |
| twz-mq8c-lcs-eyes-2022 | >1,000 nmi, >10 h, unarmed, ZPY-8 | supports |
| navaltech-cmv-22b | 44 / 48 / 39, 1,150 & 1,165 nmi, 6,000 lb, 23 pax, 269 kn, 25,000 ft, 4 crew | supports |
| breakingdefense-v22-restrictions-2025 | triple-melt gearbox Jan 2026, unrestricted fleet by end 2026 | supports. 30-minute and 400-hour details come from the groundings article (also cited), so that is fine. The "May 2025 no tanker plan" statement is **not** on this page (F8) |
| breakingdefense-cmv22-groundings-2025 | 30 min, 400 h, lost TR and Lincoln deployments, Vinson | supports |
| asf-almanac-b-1 / b-52 / b-2 / f-15e | all performance, dimensions, loads | supports (exact matches) |
| asf-b1-boneyard-flagship-2026 / asf-b1-fairford-buildup-2026 | 44 B-1s, Lancelot, Apocalypse II, 47% MC, 20-22 jets, about a dozen at Fairford | supports. Neither (nor the pylons article) states "flying until 2037 with US$342 million" or the January 2026 Venezuela strikes (F4) |
| twz-b1-external-jassm-2020 | 6 hardpoints, 36 total, 20 Nov 2020 | supports. Does not contain "six of 61 combat-ready in 2019" (that is probably from Wikipedia, which is also cited for the entry) |
| asf-world-bombers-2026 | 75 B-52s after Edwards crash | supports, but the article gives two crash dates (15 June body, 29 June caption) and the file states only 15 June (F9) |
| asf-b52-lrasm-integration-2026 | 7 Oct 2026 NAVAIR notice, "up to 20", 20 JASSM | supports |
| asf-b2-fires-lrasm-2026 | 27 Jun 2026, ex-Juneau, VS26, 85th TES F-15E | supports |
| asf-b2-quicksink-rimpac-2024 | ex-Tarawa 19 Jul 2024, Third Fleet quote, 115/550 LRASM | supports. Seeker description and cost are in the Aviationist 500 lb article, which is also cited |
| aviationist-b2-quicksink-500lb-2025 / aviationist-b2-norway-quicksink-2025 | dates, 80 GBU-38, seeker cost, 2 GBU-31, P-8A, 4 F-35A | supports |
| twz-quicksink-first-vessel-2022 | single GBU-31, 3 F-15Es Aug 2021, B-52 JDAM 2021, JDAM ~15 mi | supports |
| twz-f15e-five-jassm-2021 / aviationist-f15-lrasm-2025 | five JASSM, previous max two, AGM-158C-1, EX flown with three | supports |
| asf-f15ex-kadena-delay-2026 | strike Aug-Nov 2025, 36 for Kadena, previous Mar-Jun 2026 plan | supports. Gives 98 (FY25), **not** 129 |
| asf-fighter-fleet-mix-2035 | FY2027 request for 24 F-15EX | supports |
| asf-kadena-rotation-2026 | none at Kadena by 28 Oct 2026, factory departure 28 Aug | supports. Does not mention the 4th FW conversion (claim unverified) |

29 cited pages opened; none contradicts the figure it is cited for. Seven pages are cited for a narrative claim they do not contain (F4, F5, F6, F8, plus the minor items noted in the table).

## Findings

**F1 (critical). B-1B `performance.combat_radius_km` = 5,543 km.** The value is Wikipedia's "combat range" of 2,993 nmi, stored as a radius. That does not fit the range figures on the same Wikipedia page or elsewhere in the file. Wikipedia gives a range of 5,100 nmi (9,400 km), or 4,100 nmi (7,600 km) with a 37,000 lb weapon load. A 5,543 km radius needs an 11,000+ km round trip with weapons, well beyond the 7,600 km loaded range. Even against the almanac's 11,998 km clean figure it leaves no reserve. The file does flag the value as low-confidence and an estimate, and the note admits the radius-versus-range ambiguity. But the simulation will read a number, and this one overstates unrefuelled strike reach by roughly 45-90%. **Correction:** set the value to null, or derive it explicitly (about half the 7,600 km loaded range, i.e. roughly 3,500-3,800 km, marked estimate=true with the derivation in the note). Do not store Wikipedia's "combat range" as a radius. Evidence: https://en.wikipedia.org/wiki/Rockwell_B-1_Lancer

**F2 (major). F-15EX `status.building_or_planned` = 129.** The stored value is an intermediate FY2026 figure. The newest figure among the file's own sources is 267 "as of March 2026" (Wikipedia; its operators section says 268). The A&SF Kadena article cited for the datum gives 98, not 129. The FY2027 request (+24) also points to a larger programme than 129. **Correction:** use 267 (min 129, max 268) with a note that the planned total grew in 2026, and cite the 129 to a source that actually states it. Evidence: https://en.wikipedia.org/wiki/Boeing_F-15EX_Eagle_II ; https://www.airandspaceforces.com/air-force-delays-f-15ex-deliveries-kadena/

**F3 (minor). F-15EX `status.in_service_f15ex` = 22.** The value rests on a single Wikipedia line. The same page also says 17 F-15EX built, and the almanac sidebar is stale (2). The low confidence is right, but the note should record the 17-22 internal disagreement as min/max. Evidence: https://en.wikipedia.org/wiki/Boeing_F-15EX_Eagle_II

**F4 (minor). B-1B status and notes cite claims not found in the cited pages.** These are "at least some B-1Bs flying until 2037 with US$342 million of modernisation", "Congress has barred further retirements" and "strikes in Venezuela in January 2026". The boneyard, Fairford and pylons articles were opened and contain none of them. The Fairford article instead says B-21s arrive in quantity in 2030-2036. Add the real source or remove the claims. Evidence: https://www.airandspaceforces.com/b-1-bombers-iran-british-base/ ; https://www.airandspaceforces.com/air-force-new-external-pylons-b-1-loadout-hypersonic-testing/

**F5 (minor). MQ-4C notes attribute "weapon-relevant accuracy at survivable range ... Northern Edge 2023" to Northrop Grumman.** The cited Northrop page does not contain it; it says only "survivable standoff targeting". Cite the actual press release or soften the wording. Evidence: https://www.northropgrumman.com/what-we-do/aircraft/triton

**F6 (minor). MQ-25 notes: "Super Hornet unrefuelled combat radius of about 450 nmi to beyond 700 nmi".** None of the MQ-25 sources opened supports this (the Aviationist article explicitly lacks it). It is a widely repeated Navy talking point, but it needs a source. Evidence: https://theaviationist.com/2025/12/10/boeings-mq-25-first-flight-delayed-to-2026/

**F7 (minor). B-1B "104 built".** Wikipedia gives 100 B-1B production aircraft; 104 counts the four B-1A prototypes. Say "100 B-1B (plus 4 B-1A)". Evidence: https://en.wikipedia.org/wiki/Rockwell_B-1_Lancer

**F8 (minor). CMV-22B notes: "As of May 2025 there was no plan to use V-22s as aerial tankers".** This is not on any cited page that was opened (the restrictions article is dated April 2025 and does not mention tankers). Evidence: https://breakingdefense.com/2025/04/v-22-will-fly-with-restrictions-until-2026/

**F9 (minor). B-52H crash date.** The cited ASF article gives 15 June in the body and 29 June in a photo caption. The file states 15 June without noting the conflict. Evidence: https://www.airandspaceforces.com/article/world-bombers/

**F10 (minor, schema/semantics).** The `hardpoints` field is used inconsistently. The B-2 value is 2 (weapons *bays*, not stations), marked "high". The B-52H value is 20 (missile positions, not pylons; the B-52 has 2 underwing pylons plus the internal launcher). The F-15E is null even though public figures exist: Wikipedia describes six CFT hardpoints, and the F-15EX page gives "up to 25". The simulation may read `hardpoints` as station count. Either define the field's meaning in each note consistently, or record pylon/station counts. Evidence: https://en.wikipedia.org/wiki/McDonnell_Douglas_F-15E_Strike_Eagle ; https://en.wikipedia.org/wiki/Boeing_F-15EX_Eagle_II

**F11 (minor, schema).** CMV-22B `type` is "TRANSPORT", which is not in SCHEMA.md's type code list. The validator does not catch this. Either add TRANSPORT/COD to the schema list or use an existing code.

**F12 (minor, id usage).** The B-1B JDAM loadout uses `US_ASM_MAVERICK` as a stand-in for GBU-31 JDAM. This is documented, and the weapons file defines that id as covering JDAM/Paveway. Still, any simulation logic that keys on "Maverick" will give the B-1B a 24-missile Maverick load. A dedicated JDAM id would be cleaner.

**Confirmed, no change needed:**
- All MQ-4C, MQ-25, MQ-8C and CMV-22B dimensional and performance figures.
- All bomber dimensions, speeds, ceilings, unrefuelled ranges and crews.
- B-1B 24 LRASM / 84 Mk 62 / 8 Mk 65; external 24 to 36 as a development goal.
- B-52H 12 + 8 JASSM, LRASM at contract-intent stage only, 4 Quickstrike-ER observed.
- B-2 16 / 16 / 80 / 80 loads and the 2024-2026 Quicksink and LRASM events.
- F-15E five-JASSM demonstration and LRASM integration status.
- Inventories: MQ-4C about 19, B-1B 44, B-52H 75, B-2 19, F-15E about 214.

Calibration is generally good. Derived counts are marked estimate, and Wikipedia-only figures are kept at low. B-1B `in_service` at high is acceptable, because two 2026 A&SF articles agree on 44.

## Resolution

Fix pass on 2026-12-08. The file had not been touched by an earlier fix pass, so every finding below was still open. Web research used WebSearch and WebFetch. Some pages returned HTTP 403: USNI, Naval News, EDR, edwards.af.mil and northropgrumman press pages. Where that happened, an accessible page that repeats the same statement was used instead. The validator reports 0 errors and 0 warnings after the fixes.

- **F1 (B-1B combat_radius_km): accepted.** I re-opened the Wikipedia specifications. They give a range of 5,100 nmi / 9,400 km clean and 4,100 nmi / 7,600 km with a 37,000 lb load, and a separate "combat range" of 2,993 nmi / 5,543 km. The value is now 3,800 km, derived as half the loaded range. min is 2,770 km, which assumes the 5,543 km "combat range" is a round trip. max is 4,700 km, half the clean range. The datum is marked low and estimate=true, and the note gives the derivation and says the 5,543 km figure is no longer stored as a radius.
- **F2 (F-15EX building_or_planned): accepted.** The value is now 267 (min 129, max 268), confidence low. Wikipedia states both figures: "In the proposed budget for FY2026 ... bringing the total to 129" and "As of March 2026 ... 267 total". Its operators list says 268. The note gives the full history: 144 / 80 / 104 / 98 / 129 / 267. The 98 is attributed to A&SF and the 129 to Wikipedia.
- **F3 (F-15EX in_service): accepted.** min 17 and max 22 added. The note explains that the same Wikipedia page gives two counts and neither is dated.
- **F4 (B-1B unsupported claims): accepted.** I found real sources for each claim:
  - A&SF of 24 Apr 2026 (https://www.airandspaceforces.com/air-force-plans-to-fly-b-1s-b-2s-through-2037/) states "through 2037" and "$342 million on B-1 modernization from 2027 to 2031".
  - CRS IF12945 (31 Jul 2026) says the FY2026 NDAA Section 146 "extends to 2030 a prior prohibition on reductions to the B-1B fleet". The status note now says this instead of the earlier "barred further retirements" wording.
  - The Venezuela strikes in January 2026 are stated on the Wikipedia B-1 page, which the entry already cites. They are now attributed to it in the note.
  - The "six of 61 combat-ready in 2019" figure was not on any page. It has been replaced with Wikipedia's actual figures for August 2019: 6 fully mission capable, 15 in depot, 39 under repair.

  Two new source records were added for this finding.
- **F5 (MQ-4C "weapon-relevant accuracy"): accepted.** The claim is now attributed to Northrop Grumman's September 2024 release, as carried by SatNews (new source). That article contains "with weapon relevant accuracy and at a survivable range over a high-sea state environment". The note now marks it as a manufacturer claim from a flying-test-bed demonstration, with no independent assessment.
- **F6 (Super Hornet 450 to 700+ nmi): accepted.** Wikipedia's MQ-25 article supports it: Vice Adm. Mike Shoemaker said the MQ-25 could extend the Super Hornet's 450 nmi radius to beyond 700 nmi. The note now attributes the figure to him and to Wikipedia (source `wiki-mq-25-stingray`, already in the entry) and marks it as a projection.
- **F7 (104 built): accepted.** Now reads "100 B-1B built ... plus four B-1A prototypes", with Wikipedia added to that datum's sources.
- **F8 (CMV-22B tanker statement): accepted, reworded.** The supporting source is The Aviationist of 2 May 2025 (new source). There NAVAIR says the programme office has "no requirement at this time" for the V-22 aerial-refuelling system, and the article says the MV-22B won't get it. The note now quotes this and says it concerns the MV-22B kit.
- **F9 (B-52 crash date): accepted.** 15 June 2026 is kept. The Aviationist's same-day report of 15 June 2026 (new source) supports it. The note now records that the A&SF caption says 29 June, and that the 60-0061 tail number was unconfirmed in early reporting.
- **F10 (hardpoints semantics): partly accepted.**
  - Every `hardpoints` note in the file now starts with the same field-meaning statement: the value is a count of carriage positions as described in the note, and is not uniform across entries. Each note then says what is counted: B-1B external hardpoints, B-2 bays, B-52H missile positions on pylons plus the rotary launcher.
  - B-2 confidence has been lowered from high to medium, because the count is of bays, not stations.
  - F-15E stays null. No single station total was found: the Wikipedia specification lists "4 wing pylons, fuselage pylons, bomb racks on CFTs", and the design section gives six CFT hardpoints. The note records these figures and the F-15EX "up to 25".
  - Changing values to pylon counts was not done, because the opened sources give no B-52 pylon count.
- **F11 (CMV-22B type TRANSPORT): rejected for this file, flagged.** No existing type code fits a COD transport, and relabelling it as TANKER or UAV would be wrong. This pass is not allowed to edit SCHEMA.md. Recommendation: add `TRANSPORT` (or `COD`) to the SCHEMA.md type list.
- **F12 (US_ASM_MAVERICK used for JDAM): rejected for this file, flagged.** roster.json has no JDAM id; the roster defines US_ASM_MAVERICK as "AGM-65F Maverick and laser-guided bombs / JDAM (reference)". The loadout basis already says the B-1B does not carry Maverick. This pass cannot edit roster.json. Recommendation: add a dedicated `US_BOMB_JDAM` id to roster.json and repoint this loadout.

Five new source records were added: asf-b1-b2-through-2037-2026, crs-if12945-2026, satnews-triton-arctic-2024, aviationist-v22-restrictions-2025, aviationist-b52-edwards-crash-2026.
