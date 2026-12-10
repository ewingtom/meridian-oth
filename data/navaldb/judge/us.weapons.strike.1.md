# Judge report: us/weapons.strike.1.json

Audited 2026-12-08 by an independent judge. The data file was not edited.
Validator (`node scripts/navaldb-validate.mjs`): 0 errors, 0 warnings (11 entries, 138 datums).
Web access: yes. WebSearch ran out of budget near the end of the audit (shared limit), so the last checks used WebFetch on pages I picked myself. Four pages returned HTTP 403 and could not be opened: DOT&E FY2024 OASuW PDF, NAVAIR AARGM product page, Naval News AARGM-ER "strategic pause" article, defence-blog LRASM C-3 article.

## Verdict

This is a careful, well-sourced file. All 11 entries describe real, correctly identified systems. Every headline performance figure I re-derived (range, speed, warhead, weight, dimensions, IOC) matches at least one top-tier or established reference, and source disagreements are mostly recorded as min/max with honest notes. Every citation I opened supports the figure it is attached to, apart from two small mismatches. I found no critical errors. The one material weakness is the LRASM entry: it says a C-3 range increase is "unverified", but NAVAIR's 2024 contract is explicitly for an *extended-range* AGM-158C-3, and Aviation Week reports C-3 fielding planned for fall 2026. A late-2026 scenario that uses only the 370 km C-1 floor may therefore understate the fleet weapon. The other findings are stale status notes (MST early operational capability, the AARGM-ER procurement pause), platform lists that include ships not yet fitted, and a few confidence labels set too low or too high. Score: 8.5/10.

## Figures independently checked

| # | Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|---|
| 1 | LRASM | range_km | 370 (320-926) | ">200 nmi" (Lockheed via BD); "200-plus nmi" (ASF) | https://breakingdefense.com/2024/06/p-8-lrasm-testing-expected-to-wrap-this-summer-boeing-official-says/ ; https://www.airandspaceforces.com/b-2-fires-ship-killing-cruise-missile-lrasm/ | agree (C-1 floor) |
| 2 | LRASM | range, CSIS min | 320 | "more than 320 km" | https://missilethreat.csis.org/missile/jassm/ | agree |
| 3 | LRASM | C-3 range uplift | "unverified" | NAVAIR $288M contract for *extended-range* AGM-158C-3, range "beyond the existing AGM-158C-1"; experts suggest 500 nmi or more | https://militaryaerospace.com/sensors/article/55039388/lockheed-martin-missiles-and-fire-control-extended-range-anti-ship-missile-sensor-fusion | **disagree** |
| 4 | LRASM | warhead_kg | 454 | 450 kg (CSIS); 1,000 lb / 453.6 kg (Wiki) | CSIS JASSM page; https://en.wikipedia.org/wiki/AGM-158C_LRASM | agree |
| 5 | LRASM | ioc_year | 2018 | EOC B-1B 2018, F/A-18E/F 2019 | https://www.airandspaceforces.com/b-52-lrasm-integration-anti-ship-missiles/ | agree |
| 6 | LRASM | launch_weight / length / speed | 1250 / 4.26 / 0.9 (est) | 1,250 kg est / 4.26 m est / Mach 0.9 | Wikipedia LRASM | agree |
| 7 | LRASM | P-8A load | up to four | "up to four LRASMs" | BD 2024 (above) | agree |
| 8 | LRASM | B-2 launch | 27 Jun 2026, Valiant Shield 26, ex-Juneau, >200 nmi off Marianas | same | ASF B-2 article (above) | agree |
| 9 | Harpoon | range_km | 124 (124-220) | Blk IC 124 km (CSIS); RGM-84D 140 km, AGM-84D 220 km (Desig) | https://missilethreat.csis.org/missile/harpoon/ ; https://www.designation-systems.net/dusrm/m-84.html | agree |
| 10 | Harpoon | speed | 0.85 | Mach 0.85 | CSIS, Desig | agree |
| 11 | Harpoon | warhead_kg | 221 (221-224) | 221 kg WDU-18/B (Desig); 224 kg (CSIS) | Desig, CSIS | agree |
| 12 | Harpoon | launch_weight / length / dia | 690 / 4.63 / 0.343 | 690 kg / 4.63 m / 34.3 cm | Desig m-84 | agree |
| 13 | Harpoon | ioc_year | 1977 | "deployed ... in 1977" | CSIS Harpoon | agree |
| 14 | Harpoon | Mk 141 rate | 1 per 2 s | about one every 2 s | CSIS Harpoon | agree |
| 15 | NSM | range_km | 185 (185-300) | RTX ">100 nautical miles"; Kongsberg ">300 km (162 nm)" | https://www.rtx.com/raytheon/what-we-do/sea/naval-strike-missile ; https://www.kongsberg.com/kda/what-we-do/defence-and-security/missile-systems/nsm-naval-strike-missile-nsm/ | agree (spread recorded) |
| 16 | NSM | launch_weight / length | 407 / 3.96 | 407 kg / 3.96 m | Kongsberg NSM | agree |
| 17 | NSM | warhead_kg | 125 (120-227) | Wiki 120 (infobox) / 125 (text); RTX "500-pound class" | https://en.wikipedia.org/wiki/Naval_Strike_Missile ; RTX | agree (conflict recorded) |
| 18 | NSM | ioc_year | 2019 | LCS-10 fired NSM 2019 | RTX NSM | agree |
| 19 | NSM | Fitzgerald fit | 2 launchers, up to 8 | two 4-round launchers | https://www.twz.com/sea/navy-destroyer-modified-with-naval-strike-missiles-sailing-in-rimpac-wargames | agree |
| 20 | JSM | range_km | 350 (185-555) | Kongsberg ">350 km (189 nm)"; ASF ">300 nmi depending on profile"; Wiki 555 hi-hi-lo / 185 lo-lo-lo | https://www.kongsberg.com/kda/what-we-do/defence-and-security/missile-systems/joint-strike-missile-jsm/ ; https://www.airandspaceforces.com/air-force-buys-first-lot-norwegian-joint-strike-missiles/ ; https://en.wikipedia.org/wiki/Joint_Strike_Missile | agree |
| 21 | JSM | launch_weight / length / warhead | 416 / 4.0 / 120 | 416 kg / 4.00 m / 120 kg | Kongsberg; Wikipedia | agree |
| 22 | JSM | USAF buy | 268 through FY2028, first lot 48, $141M | same | ASF 2024 | agree |
| 23 | JSM | status | in development (no US IOC) | no US IOC found; OT&E dates vary (2026-2027) | https://www.armyrecognition.com/news/aerospace-news/2026/u-s-air-force-orders-more-kongsberg-jsm-missiles-to-expand-f-35a-long-range-anti-ship-strike-capability | agree |
| 24 | MST | range_km | 1600 est (500-1850) | "retains a strike range of about 1,000 miles (1,600 km)" | https://armyrecognition.com/news/navy-news/2026/us-navys-uss-spruance-destroyer-fires-new-maritime-strike-tomahawk-missile-in-epic-fury-operation | agree |
| 25 | MST | ioc_year / note | 2025 est; "no public declaration EOC achieved" | EOC "achieved in the fourth quarter of Fiscal Year 2025"; IOC planned FY2027 | Army Recognition (above) | value agrees; **note stale** |
| 26 | MST | 1,302 rounds / EOC plan | as file | as file | https://www.newsweek.com/us-news-navy-anti-ship-tomahawk-missile-china-military-2080100 | agree |
| 27 | TLAM | range_km | 1600 (1600-1670) | 1,600 km (CSIS); 1,670 km (Desig) | https://missilethreat.csis.org/missile/tomahawk/ ; https://www.designation-systems.net/dusrm/m-109.html | agree |
| 28 | TLAM | speed | 0.72 | 880 km/h | Desig m-109 | agree |
| 29 | TLAM | launch_weight | 1490 (1220-1600) | 1,490 kg with booster, 1,220 without (Desig); 1,315 without (CSIS) | Desig, CSIS | agree |
| 30 | TLAM | length / diameter | 6.25 / 0.52 | 6.25 m; 0.52 m (CSIS), 0.531 m (Desig) | CSIS, Desig | agree (see citation note) |
| 31 | TLAM | warhead_kg | 310 (310-454) | 340 kg WDU-36/B (Desig); 454 kg payload (CSIS) | Desig, CSIS | agree |
| 32 | TLAM | ioc / ships | 1983 / >140 ships | 1983 / over 140 ships and subs | CSIS | agree |
| 33 | TLAM | MST 2016 plan | $434M, 245 missiles | same | CSIS | agree |
| 34 | SM-6 | range_km | 370 est (240-500) | CSIS 370; Wiki 240 official, 460 est, ~500 land | https://missilethreat.csis.org/defsys/sm-6/ ; https://en.wikipedia.org/wiki/RIM-174_Standard_ERAM | agree |
| 35 | SM-6 | warhead / length / dia | 64 / 6.55 / 0.343 | 64 kg / 6.55 m / 0.343 m | CSIS SM-6 | agree |
| 36 | SM-6 | speed / weight | 3.5 / 1500 | Mach 3.5 / 1,500 kg | Wikipedia | agree |
| 37 | SM-6 | Atlantic Thunder SINKEX | Paul Ignatius vs ex-Klakring, range undisclosed | same; CSIS range "nearly 230 miles" | https://breakingdefense.com/2026/09/us-uk-test-sm-6-other-missiles-on-sinkex-target-frigate/ | agree |
| 38 | SLAM-ER | range_km | 280 (270-280) | 280 km (CSIS, Desig) | CSIS Harpoon; Desig m-84 | agree |
| 39 | SLAM-ER | warhead / length / dia | 360 / 4.37 / 0.343 | 360 kg WDU-40/B / 4.37 m / 34.3 cm | Desig m-84 | agree |
| 40 | SLAM-ER | launch_weight | 675 (675-725) | 725 kg (Desig) | Desig | agree |
| 41 | SLAM-ER | ioc_year | 2000 (high) | IOC March 2000 (Desig); "entered service in 1999" (CSIS) | Desig, CSIS | agree, conflict not recorded |
| 42 | JASSM-ER | range_km | 926 (805-1000) | >925 km (Desig); ~1,000 km (CSIS) | https://www.designation-systems.net/dusrm/m-158.html ; CSIS JASSM | agree |
| 43 | JASSM-ER | warhead / weight / length | 450 / 1200 / 4.29 | 450 kg / 1,200 kg / 4.29 m (Desig); 4.27 (CSIS) | Desig, CSIS | agree |
| 44 | JASSM-ER | ioc_year | 2014 | "December 2014 (ER variant)" | https://www.airandspaceforces.com/weapons-platforms/agm-158-jassm/ | agree |
| 45 | AARGM | range_km | 148 (129-150) | 150 km (Desig); "around 80 miles" (TWZ) | https://www.designation-systems.net/dusrm/m-88.html ; https://www.twz.com/33830/navys-highly-promising-long-range-air-defense-busting-missile-has-taken-its-first-flight | agree |
| 46 | AARGM | speed | 2 (2-2.9) | Mach 2+ (Desig); Mach 2 terminal (TWZ) | Desig, TWZ | agree |
| 47 | AARGM | weight / length / dia | 361 / 4.17 / 0.254 | 360 kg / 4.17 m / 25.4 cm | Desig | agree |
| 48 | AARGM | ioc_year | 2012 (low) | NAVAIR product page lists IOC 2012 (search-result snippet; page itself 403); Desig says 2009 | NAVAIR via search; Desig | agree, under-confident |
| 49 | AGM-88G | range / weight / dia / length | 300 / 467 / 0.292 / 4.06 | 300 km / 467 kg / 29.2 cm / 4.06 m | Desig m-88 | agree |
| 50 | AGM-88G | IOC | not confirmed at 2026-12 | Sept 2026 target; DOT&E 1QFY27; no declaration found | https://www.thedefensenews.com/US-Navy-Maintains-September-2026-IOC-Target-for-AARGM-ER-Despite-FY2027-Procurement-Pause/ | agree |
| 51 | Hellfire | range_km | 8 (8-11) | L/R 8 km; K/M/N 11 km | https://en.wikipedia.org/wiki/AGM-114_Hellfire | agree |
| 52 | Hellfire | speed / warhead / min range | 1.3 / 9 / 0.5 | Mach 1.3 / 9 kg / 0.5 km | Wikipedia; Desig m-114 | agree |
| 53 | Hellfire | SSMM IOC / load | 2019 / 24 AGM-114L | IOC 2019, up to 24 AGM-114L | https://www.twz.com/sea/littoral-combat-ship-can-now-rapidly-shoot-down-aerial-drones-with-hellfire-missiles ; Desig m-114 | agree |
| 54 | Harpoon | Ticonderoga count | five in commission (Sep 2026) | five remain after Lake Erie/Shiloh retirements | https://www.stripes.com/branches/navy/2026-10-01/ticonderoga-guided-missile-cruisers-23030609.html | agree |

Summary: 62 individual figures checked (several rows above hold more than one), 60 confirmed, 2 disagreements (LRASM C-3 range statement, MST EOC note).

## Citation audit

| Source id | Datum checked | Page states it? |
|---|---|---|
| bd-p8-lrasm-2024 | LRASM ">200 nmi", P-8 up to four | Yes |
| asf-b2-lrasm-2026 | 200-plus nmi; 27 Jun, Valiant Shield 26, ex-Juneau | Yes |
| asf-b52-lrasm-2026 | "just beyond 200 miles"; EOC 2018/2019 | Yes |
| csis-mt-jassm | LRASM >320 km; JASSM-ER ~1,000 km; 450 kg | Yes |
| csis-mt-harpoon | 124 km, Mach 0.85, 224 kg, 690.8 kg, 1977, Mk 141 rate, SLAM-ER 280 km | Yes |
| csis-mt-tomahawk | 1,600 km, 6.25 m, 0.52 m, 454 kg payload, >140 ships, $434M/245 | Yes |
| csis-mt-sm6 | 370 km, 64 kg, 6.55 m, 0.343 m | Yes |
| rtx-nsm | >100 nm; 500-lb class warhead; Giffords 2019 | Yes |
| kongsberg-nsm | 407 kg, 3.96 m, >300 km | Yes |
| kongsberg-jsm | 416 kg, 4.00 m, >350 km | Yes |
| asf-jsm-first-lot-2024 | 268 / 48 / $141M / >300 nmi / Aug 2026 | Yes |
| newsweek-mst-2025 | "1,000 miles" (generic Tomahawk), EOC plan end-FY25, 1,302 | Yes (the file correctly says the range is not MST-specific) |
| asf-almanac-jassm | JASSM-ER IOC Dec 2014; 1,000-lb class warhead | Yes (the "500+ miles" range was not shown in my fetch, so I could not confirm it) |
| bd-sm6-sinkex-2026 | "nearly 230 miles" (CSIS), Paul Ignatius / Klakring | Yes |
| twz-aargm-er-first-flight-2020 | ~80 miles, Mach 2 | Yes |
| twz-lcs-hellfire-cuas-2025 | IOC 2019, 24 x AGM-114L, Indianapolis fall 2024 | Yes |
| twz-fitzgerald-nsm-2024 | 2 x 4-round NSM launchers on Fitzgerald | Yes |
| desig-m84 | Harpoon and SLAM-ER specifications | Yes |
| desig-m109 | Tomahawk 1,670 km, 880 km/h, 1,490 kg, 340 kg | Yes, **but** gives diameter 0.531 m, not the 0.52 m it is cited for |
| desig-m158 | JASSM-ER >925 km, 1,200 kg, 4.29 m | Yes, **but** it has no AGM-158C data, so it does not support the LRASM length_m it is cited for |
| desig-m88 | AARGM / AGM-88G specifications | Yes |
| desig-m114 | Hellfire specifications, RGM-114L, 24 in SSMM | Yes |
| wiki-lrasm, wiki-nsm, wiki-jsm, wiki-sm6, wiki-hellfire | infobox figures as cited | Yes |

27 citations audited. 2 do not fully support their datum (both minor).

## Findings

1. **MAJOR - US_ASM_LRASM / variants_note and range_km note.** The file says "no public range figure specific to C-3 was found - treat any C-3 range uplift as unverified." The range increase itself is official: NAVAIR's $288M contract (May 2024) is for an *extended-range* AGM-158C-3 with range "beyond the existing AGM-158C-1 variant". Experts quoted in the same piece suggest 500 nmi or more. Aviation Week reports the Navy planned to field the C-3 by fall 2026. Recommended fix: state that the C-3 range increase is confirmed but its size is unpublished, and add a C-3 datum (for example 926 km, low, estimate=true) or widen the note so a late-2026 scenario does not rely on the 370 km C-1 floor alone. Sources: https://militaryaerospace.com/sensors/article/55039388/lockheed-martin-missiles-and-fire-control-extended-range-anti-ship-missile-sensor-fusion ; https://aviationweek.com/defense/missile-defense-weapons/us-navy-plans-agm-158c-3-aargm-er-fielding-fall-2026
2. **MINOR - US_ASM_MST / ioc_year note and notes.** The file says "No public declaration that EOC/IOC was actually achieved was found." Army Recognition reports EOC with the surface fleet "achieved in the fourth quarter of Fiscal Year 2025", with IOC planned for FY2027. Janes and Army Recognition assess a possible first combat use from USS Spruance (DDG-111) on 28 Feb 2026. Update the note and record IOC FY2027 as planned. Source: https://armyrecognition.com/news/navy-news/2026/us-navys-uss-spruance-destroyer-fires-new-maritime-strike-tomahawk-missile-in-epic-fury-operation
3. **MINOR - US_ARM_AARGMER / variant_agm88g.status.** The entry omits the April 2026 FY2027 procurement "strategic pause", the reaffirmed September 2026 IOC target, and DOT&E's warning of a slip to 1QFY27. All of these bear on 2027 scenario availability. Source: https://www.thedefensenews.com/US-Navy-Maintains-September-2026-IOC-Target-for-AARGM-ER-Despite-FY2027-Procurement-Pause/
4. **MINOR - US_ASM_NSM / carried_by.** US_FFG_CONSTELLATION has no ship in service, and the entry's own platform note says the Freedom-class fit is unconfirmed. Both belong in integrating_on, not carried_by. TWZ (2024) says only that the Navy "continues to push ahead with plans" for both LCS classes. Source: https://www.twz.com/sea/navy-destroyer-modified-with-naval-strike-missiles-sailing-in-rimpac-wargames
5. **MINOR - US_ASM_JSM / carried_by.** US_FTR_F35A is listed as a carrier while status is "in development" and no USAF IOC exists. Move it to integrating_on, or say explicitly that the listing is provisional. Source: https://www.armyrecognition.com/news/aerospace-news/2026/u-s-air-force-orders-more-kongsberg-jsm-missiles-to-expand-f-35a-long-range-anti-ship-strike-capability
6. **MINOR - US_LACM_TLAM and US_ASM_MST / diameter_m.** desig-m109 is cited for 0.52 m but states 53.1 cm. CSIS supports 0.52, so keep the value and either drop desig-m109 from this datum or add max 0.531. Source: https://www.designation-systems.net/dusrm/m-109.html
7. **MINOR - US_ASM_LRASM / length_m (and speed_cruise_mach).** desig-m158 is cited, but it gives no AGM-158C data (its 4.29 m is for the A/B, and its speed is "subsonic"). Source: https://www.designation-systems.net/dusrm/m-158.html
8. **MINOR - US_ASM_LRASM / diameter_m.** 0.635 m is Wikipedia's estimated *width* of a non-circular body (it also gives a height of 450 mm). It is not a diameter, and the note should say so. Source: https://en.wikipedia.org/wiki/AGM-158C_LRASM
9. **MINOR - US_ARM_AARGMER / ioc_year.** The value of 2012 is right: NAVAIR's product page lists IOC 2012 (seen in a search snippet; the page itself returned 403). Confidence could be raised from low, and the Designation-Systems "IOC declared in 2009" conflict should be recorded. Source: https://www.designation-systems.net/dusrm/m-88.html
10. **MINOR - US_ASM_SLAMER / ioc_year (high).** CSIS says SLAM-ER "entered service in 1999", while Designation-Systems gives IOC March 2000. Record min 1999. Source: https://missilethreat.csis.org/missile/harpoon/
11. **MINOR - US_ASM_SM6 / category and variants_note.** "ASBM" is a misleading label for a surface-to-air missile used in a lofted anti-surface mode, even though the entry explains the choice; consider a SAM-dual-role tag if the schema allows one. The variants_note gives Block I IOC as 2013, but CSIS says first deployed November 2013 and operational December 2014. Source: https://missilethreat.csis.org/defsys/sm-6/
12. **MINOR - US_ASM_HARPOON / platform_notes.US_DDG_BURKE_I.** "4 or 8 missiles" understates the standard fit: Flight I/II ships carry two four-round Mk 141 launchers (8 rounds), and TWZ confirms Fitzgerald's previous Harpoon fit was two four-round launchers. Source: https://www.twz.com/sea/navy-destroyer-modified-with-naval-strike-missiles-sailing-in-rimpac-wargames

No critical findings: no range off by more than 25% against the stated variant, no wrong guidance type, no wrong launcher counts, and no misidentified or non-existent system.

## Resolution

Revised 2026-12-08. The shared WebSearch budget was already used up when this revision started, so all checks were done with WebFetch on the judge's evidence URLs and on pages chosen directly (Designation-Systems, CSIS, Wikipedia). The NAVAIR AARGM page, GlobalSecurity and the DOT&E PDF returned HTTP 403. The validator reports 0 errors and 0 warnings.

1. **US_ASM_LRASM C-3 range (major): accepted.** Military & Aerospace Electronics (14 May 2024) confirms that the potential $288M NAVAIR order is for an extended-range AGM-158C-3 with range "beyond the existing AGM-158C-1", with work to finish by August 2026. It mentions 500 nmi only as something experts think it "could" reach. Changes: `variants_note` now says the increase is confirmed but its size is unpublished. A new `variant_agm158c3.range_km` datum is 926 km (min 370, low confidence, estimate). `range_km.note` now says the 370 km floor applies to C-1 only. The Aviation Week report of autumn-2026 fielding could not be opened, so it is not recorded as fact.
2. **US_ASM_MST EOC (minor): accepted, with a qualification.** Army Recognition (2 March 2026) says surface-fleet EOC "was achieved in the fourth quarter of Fiscal Year 2025" and that IOC is planned for FY2027. `ioc_year` (2025) is relabelled as EOC achieved, raised to medium confidence and no longer an estimate, with the source added. The Spruance launch on 28 February 2026 is recorded only as an inferred MST use. The article bases it on the missiles' coating and also calls them TLAMs, so "first combat use" is not asserted.
3. **US_ARM_AARGMER AGM-88G status (minor): accepted.** The status now records that IOC was still targeted for September 2026 (April 2026), DOT&E's warning of a slip to Q1 FY2027, and that no US procurement is funded in FY2027. The `ioc_year` datum gains max 2027 and the new source. The source is graded reliability C because it is a less-established outlet.
4. **US_ASM_NSM carried_by (minor): accepted.** US_LCS_FREEDOM and US_FFG_CONSTELLATION moved to `integrating_on`. TWZ (July 2024) gives the Freedom fit and the Constellation armament only as plans.
5. **US_ASM_JSM F-35A (minor): accepted.** US_FTR_F35A moved to `integrating_on`. Army Recognition (July 2026) says Norwegian-funded F-35A DT&E is due to finish December 2026 and US OT&E is scheduled to begin October 2027. The notes were updated to match.
6. **US_LACM_TLAM / US_ASM_MST diameter (minor): recorded as range.** Designation-Systems gives 53.1 cm for the RGM/UGM-109 series. The value stays 0.52 m (CSIS), max is set to 0.531, and the note explains the difference.
7. **US_ASM_LRASM length/diameter/speed (minor): accepted.** Designation-Systems does mention LRASM, but it gives no AGM-158C dimensions or speed, so desig-m158 is dropped from `length_m` (along with its 4.29 m max) and from `speed_cruise_mach`. Length is now low confidence. The diameter note now says 0.635 m is an estimated width.
8. **US_ARM_AARGMER ioc_year (minor): recorded as range; confidence not raised.** Designation-Systems says "IOC was declared in 2009", so min is now 2009 with desig-m88 cited. Wikipedia supports 2012 as the year of IOT&E and full-rate production. NAVAIR's page (the judge's basis for raising confidence) returned 403 and could not be verified, so confidence stays low.
9. **US_ASM_SLAMER ioc_year (minor): recorded as range.** CSIS says SLAM-ER "first entered service in 1999". Min is set to 1999 and confidence drops from high to medium; the note explains the disagreement.
10. **US_ASM_SM6 category / Block I IOC (minor): Block I wording accepted; category change rejected.** The variants_note and ioc_year note now say: first deployed November 2013 (USS Kidd), operational December 2014 (CSIS). The SCHEMA category list has no dual-role tag. SAM_LONG belongs to the air-defence file, which already holds US_SAM_SM6. ASBM is therefore kept, and the note now says plainly that it is a SAM with a secondary anti-surface mode, labelled ASBM only for lack of a dual-role tag.
11. **US_ASM_HARPOON Burke Flight I/II (minor): accepted.** The note now gives 2 x Mk 141 four-round launchers, 8 missiles, as the standard fit, citing TWZ on Fitzgerald's two four-round launchers.
