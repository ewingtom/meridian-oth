# Judge report: us/platforms.surface.2.json

Audited 2026-12-08. Entries: US_DDG_BURKE_III, US_DDG_ZUMWALT, US_FFG_CONSTELLATION, US_LCS_FREEDOM, US_LCS_INDEPENDENCE, US_LPD_SANANTONIO, US_LSD_WHIDBEY.
Validator: `node scripts/navaldb-validate.mjs` reported 7 entries, 152 datums, 0 errors, 0 warnings.
Web access: WebFetch worked throughout. The shared WebSearch budget was already used up when this audit started, so every check below came from pages I picked and opened directly. USNI News and Naval News returned HTTP 403 and could not be checked.

## Verdict

The file is accurate. Every simulation-critical figure I checked independently agrees with a primary or reliable source. That covers VLS cell counts (96 / 80 / 32 / 0), CPS tubes and rounds (4 x 3 = 12), NSM, RAM and SeaRAM counts, Hellfire module size, displacements, dimensions, speeds, troop and LCAC capacity, numbers in service, and 2026 status changes (Ted Stevens commissioned, Fort Worth and Germantown retired, Cleveland commissioned, Constellation truncated). Status for late 2026 is current and carefully hedged. Disagreements between sources are recorded as min/max rather than hidden, and confidence labels are mostly conservative. I found no critical errors. The findings are minor citation-support and calibration problems:
- a SPY-6 sensitivity claim attributed to a Raytheon page that does not state it
- a "maxed out" quote I could not find in the cited CRS or DVIDS pages
- a hull-number range that does not add up to the stated 23 ships
- one `high` label resting on a single B source plus Wikipedia
- stale mentions of the retired MQ-8B

Score: 9/10.

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| BURKE_III | displacement_full_t | 9,900 t (9,650-9,900) | "over 9,500 tons" (Navy); 9,700 LT / 9,900 t (Wikipedia) | https://www.dvidshub.net/news/573510/quantum-leap-lethality-flight-iii-destroyers-redefining-surface-warfare ; https://en.wikipedia.org/wiki/Arleigh_Burke-class_destroyer | agree |
| BURKE_III | vls.cells / split | 96, 32 fwd / 64 aft | one 32-cell + one 64-cell Mk 41 | https://en.wikipedia.org/wiki/Arleigh_Burke-class_destroyer | agree |
| BURKE_III | generators | 3 x AG9160, 4 MW, 4,160 V | 4 MW each, 4,160 V grid | DVIDS (above); Wikipedia | agree |
| BURKE_III | status.in_service | 2 | DDG-125 commissioned 7 Oct 2023; DDG-128 commissioned 3 Oct 2026, Whittier, homeport Norfolk | https://www.armyrecognition.com/news/navy-news/2026/u-s-navy-adds-new-spy-6-arleigh-burke-class-destroyer-uss-ted-stevens-to-strengthen-air-and-missile-defense ; https://en.wikipedia.org/wiki/List_of_Arleigh_Burke-class_destroyers | agree |
| BURKE_III | building_or_planned | 23 | "another 23 currently under contract or in construction" | DVIDS | agree (see finding on hull list) |
| BURKE_III | length / beam / draft | 155.3 / 20 / 9.4 m | 509.5 ft / 66 ft / 31 ft | Wikipedia; https://www.naval-technology.com/projects/burke/ (66 ft beam, 36 ft draft) | agree |
| BURKE_III | max_speed_kn | 31 | "over 31 knots" | Naval Technology; Wikipedia | agree |
| BURKE_III | sensors | SPY-6(V)1 x4, SPQ-9B, 3 x SPG-62, SQS-53C, TB-37, Mk 20 | same; 4 faces x 37 RMA | https://www.rtx.com/raytheon/what-we-do/sea/spy6-radars ; Wikipedia | agree |
| BURKE_III | CIWS | 1 x Phalanx aft; RAM replacement plan from 2025 | same | Wikipedia | agree |
| BURKE_III | torpedo tubes | 6 (2 x triple Mk 32) | six (two triple) | Naval Technology | agree |
| ZUMWALT | displacement | 15,907 t (15,656 LT) | "estimated full load displacement of 15,656 tons" | https://www.everycrsreport.com/files/2025-12-05_RL32109_6621cc81ef26f13a96a96019be1dad8d063c37b6.html | agree |
| ZUMWALT | crew | 175 | 175 (147 + 28 aviation) | CRS RL32109 | agree |
| ZUMWALT | CPS rounds | 12 (4 tubes x 3) | "four large-diameter tubes, each ... three CPS missiles" | CRS RL32109; https://maritime-executive.com/article/ingalls-removes-uss-zumwalt-s-iconic-guns-installs-hypersonic-missiles | agree |
| ZUMWALT | AGS removal | both removed from DDG-1000 (sources differ, noted) | CRS says one per ship was planned; ME photos and HII say both twin AGS replaced | CRS; ME; https://hii.com/news/hii-completes-builders-sea-trials-for-uss-zumwalt-ddg-1000 | agree (disagreement correctly recorded) |
| ZUMWALT | vls.cells | 80 Mk 57 | 80 cells, 20 modules | ME; https://en.wikipedia.org/wiki/Zumwalt-class_destroyer | agree |
| ZUMWALT | length / beam / draft / speed | 186 m / 24.6 / 8.4 / 30 kn | 610 ft / 80.7 ft / 27.6 ft / 30 kn | Wikipedia | agree |
| ZUMWALT | modernization status | 94% Jan 2026, 24 months late, CPS ship test 2027 | same | https://www.gao.gov/products/gao-26-107974 | agree |
| ZUMWALT | air group | 1 MH-60R + 3 MQ-8 | same | Wikipedia | agree |
| CONSTELLATION | vls.cells | 32 | "32 Mark 41 VLS tubes" | https://www.everycrsreport.com/reports/R44972.html | agree |
| CONSTELLATION | NSM rounds | 16 | "box launchers for launching 16 anti-ship cruise missiles" | CRS R44972 | agree |
| CONSTELLATION | RAM | 21 | "21-cell RAM" | CRS R44972 | agree |
| CONSTELLATION | displacement | 8,000 (7,291-8,000) | 7,300-7,400 rising to near 8,000; 759 t / 13% growth | CRS R44972 | agree |
| CONSTELLATION | status | 0 in service, at most 2 ships, delivery Apr 2029, 12% complete | same | CRS R44972; https://en.wikipedia.org/wiki/Constellation-class_frigate | agree |
| CONSTELLATION | radar | SPY-6(V)3, 3 fixed faces x 9 RMA | same | RTX SPY-6 page | agree |
| FREEDOM | in_service | 10 | 10 active; Fort Worth retired 29 Jul 2026; Cleveland commissioned 16 May 2026 | https://en.wikipedia.org/wiki/Freedom-class_littoral_combat_ship ; https://www.armyrecognition.com/news/navy-news/2026/uss-fort-worth-decommissioned-lcs-3-us-navy | agree |
| FREEDOM | length / beam / draft / displacement | 115.3 / 17.5 / 3.9 m / 3,500 t | 378 ft / 57.4 ft / 12.8 ft / 3,500 t | Wikipedia; Naval Technology (115.5 m, 13.1 m beam, 3.7 m) | agree |
| FREEDOM | max speed | 45 (40-47) | 47 kn (Wiki); 45 kn (Naval Technology) | Wikipedia; https://www.naval-technology.com/projects/littoral/ | agree |
| FREEDOM | RAM | 21 (11-21) | Mk 49 21-cell (Wiki); SeaRAM on LCS-17 to 31 (Seaforces) | Wikipedia; https://www.seaforces.org/usnships/lcs/Freedom-class.htm | agree (range correctly recorded) |
| FREEDOM | Hellfire | 24 | 24 AGM-114L | Wikipedia | agree |
| FREEDOM | range | 3,500 nm @ 18 kn | 3,500 nmi @ 18 kn | Wikipedia | agree |
| INDEPENDENCE | in_service | 17 | 17 active, 2 retired; Pierre commissioned 15 Nov 2025 | https://en.wikipedia.org/wiki/Independence-class_littoral_combat_ship | agree |
| INDEPENDENCE | NSM | 8 | 8 x RGM-184A | Wikipedia | agree |
| INDEPENDENCE | SeaRAM | 11 | 11-cell launcher | Naval Technology; Wikipedia | agree |
| INDEPENDENCE | displacement / beam / speed / range | 3,104 t / 31.6 m / 44 kn / 4,300 nm | same; Naval Technology 2,637 t, 28.4 m | Wikipedia; Naval Technology | agree |
| INDEPENDENCE | Canberra in Bahrain May 2025 | stated | arrived NSA Bahrain 22 May 2025 | https://en.wikipedia.org/wiki/USS_Canberra_(LCS-30) | agree |
| SANANTONIO | in_service / dims | 13; 208.5 x 31.9 x 7.0 m; 25,300 t | 13 Flight I (CRS); 684 ft / 105 ft / 23 ft; ~25,000 (FAS) / 25,300 (Wiki) | https://www.everycrsreport.com/reports/R43543.html ; https://man.fas.org/dod-101/sys/ship/lpd-17.htm ; https://en.wikipedia.org/wiki/San_Antonio-class_amphibious_transport_dock | agree |
| SANANTONIO | troops / LCAC | 699 / 2 | 699 + 101 surge / 2 LCAC | FAS | agree |
| SANANTONIO | RAM | 42 (2 x Mk 49) | two Mk 31 RAM launchers | FAS; Wikipedia | agree |
| SANANTONIO | vls.cells | 0 (16-cell reservation) | reserved, not fitted | FAS; Wikipedia | agree |
| SANANTONIO | SPY-6(V)2 on LPD-29 | stated | RTX caption shows McCool (LPD 29) with SPY-6(V)2 | RTX SPY-6 page | agree |
| SANANTONIO | Harrisburg delivery | ~Feb 2027 | "February 2027 rather than May 2026" | CRS R43543 | agree |
| WHIDBEY | in_service | 9 (9-10) | 5 Whidbey Island active + 4 Harpers Ferry; Germantown retired 24/29 Sep 2026 | https://en.wikipedia.org/wiki/Whidbey_Island-class_dock_landing_ship ; https://en.wikipedia.org/wiki/USS_Germantown_(LSD-42) ; https://en.wikipedia.org/wiki/Harpers_Ferry-class_dock_landing_ship | agree |
| WHIDBEY | displacement / dims / speed | 16,360 t; 185.9 x 25.6 x 6.4 m; 20 kn | 16,360 full load; 610 / 84 / 21 ft; 20+ kn | https://man.fas.org/dod-101/sys/ship/lsd-41.htm | agree |
| WHIDBEY | troops / LCAC / crew | 504 / 4 / 413 | 402 + 102 surge / 4 LCAC / 22 + 391 | FAS LSD-41 | agree |
| WHIDBEY | Phalanx / RAM | 2 / 1-2 Mk 49 | 2 Phalanx; 1 or 2 RAM (Whidbey); 2 RAM (Harpers Ferry) | Wikipedia | agree |

Totals: 42 figures checked, 42 confirmed.

## Citation audit

| Datum | Cited URL | Result |
|---|---|---|
| BURKE_III displacement / building_or_planned | DVIDS 573510 | Supports "over 9,500 tons" and "23" |
| BURKE_III in_service (DDG-128 commissioning) | Army Recognition (ddg128-added) | Supports 3 Oct 2026, Whittier, Norfolk |
| BURKE_III SPY-6 note "SPY+16 dB; ~30 x SPY-1D" | rtx-spy6 | NOT supported: the page gives no dB or multiple figure |
| BURKE_III notes "maxed out" quote | DVIDS / CRS RL32109 | NOT found in either page; source not identified |
| ZUMWALT displacement / crew / CPS 12 | CRS RL32109 | Supported |
| ZUMWALT AGS removal / 80 cells | Maritime Executive | Supported |
| ZUMWALT timeline | GAO-26-107974 product page | Supports 94%, 24 months late, 2027 test; DDG-1001/1002 dates not on summary page (PDF not opened) |
| CONSTELLATION 32 / 16 / 21 / displacement | CRS R44972 | Supported |
| FREEDOM in_service / NSM mention | Army Recognition Fort Worth | Supported |
| FREEDOM RAM range | Seaforces | Supported |
| INDEPENDENCE SeaRAM 11 | Naval Technology | Supported |
| SANANTONIO dims / troops / RAM | FAS LPD-17 | Supported (FAS gives 699 + 101 surge, so "about 800" is fair) |
| SANANTONIO SPY-6(V)2 on LPD-29 | rtx-spy6 | Supported (photo caption) |
| WHIDBEY dims / crew / troops | FAS LSD-41 | Supported |
| BURKE_III Tomahawk note "up to 56" | Naval Technology | Page says "armed with 56", not "up to"; the substance is the same |

15 citations audited, 2 failed. USNI and Naval News pages could not be opened (HTTP 403).

## Findings

1. **Minor - BURKE_III sensors[0].note (citation).** "SPY+16 dB" and "about 30 times the sensitivity of SPY-1D" are not stated on the cited Raytheon page, which only says "significantly enhanced range and sensitivity". Either cite the source that actually gives these numbers or drop them. https://www.rtx.com/raytheon/what-we-do/sea/spy6-radars
2. **Minor - BURKE_III notes (citation).** The quote that the Navy's surface-force commander called the ship "maxed out" does not appear in CRS RL32109 or in the DVIDS article. Add the real source or remove the quote. https://www.everycrsreport.com/files/2025-12-05_RL32109_6621cc81ef26f13a96a96019be1dad8d063c37b6.html
3. **Minor - BURKE_III status.building_or_planned.note (arithmetic).** "23 ... matching hulls DDG-126 and DDG-129 to DDG-149" adds up to 22 hulls, not 23. Either give the hull range without claiming it matches, or correct it. Also, DDG-130 William Charette is listed as "Christened" on Wikipedia, not just "building". https://en.wikipedia.org/wiki/List_of_Arleigh_Burke-class_destroyers
4. **Minor - INDEPENDENCE armament[1].rounds (calibration).** `high` rests on Naval Technology (B) plus Wikipedia (C). Under SCHEMA rules that is one reliable source, so the label should be `medium`. The figure itself (11) is correct. https://www.naval-technology.com/projects/littoral/
5. **Minor - FREEDOM / INDEPENDENCE aviation.note (stale).** "Two MQ-8B" is offered as an option, but the MQ-8B was retired in October 2022. The MQ-8C fleet is small (reportedly about 10 operational, the rest in storage), so the embarked MQ-8C on LCS and Zumwalt should be marked as nominal. https://en.wikipedia.org/wiki/Northrop_Grumman_MQ-8_Fire_Scout
6. **Minor - ZUMWALT crew (min/max).** min 147 is the ship's operating crew without the 28-person air detachment, so it is not a source disagreement. The 175 figure from CRS is the same total. The range is harmless but slightly misleading. https://www.everycrsreport.com/files/2025-12-05_RL32109_6621cc81ef26f13a96a96019be1dad8d063c37b6.html
7. **Minor - BURKE_III dimensions.length_m (under-confidence).** Labelled `low`, but 155.3 m is stated identically by Wikipedia and by the long-standing published figure. `medium` would be justified if a B source is added; this is not an error.

No critical or major findings. No system is misidentified. Coined ids (US_ESM_WBR2000, US_ESM_ES3601, US_SONAR_SQS60, US_TILT_MV22B) are disclosed as coined.

## Resolution

Fix pass 2026-12-08. WebSearch and WebFetch both worked. navy.mil fact-file pages returned HTTP 403 to WebFetch, so the Navy figures below were read from search-result extracts of those pages and are labelled that way in the notes. Validator after the fixes: 7 entries, 152 datums, 0 errors, 0 warnings.

1. **BURKE_III SPY-6 sensitivity note: accepted.** Rewrote the note so each figure is credited to the source that states it. "SPY+16 dB" for the four-face, 37-RMA Flight III fit is from the Navy AMDR fact file (search-result extract). "SPY-1 +15 dB" and "30 times more sensitive than radars currently fielded on Burke destroyers" are from CSIS Missile Threat (https://missilethreat.csis.org/?p=93, opened). The note now says the Raytheon page gives no number. Added the `navy-factfile-amdr` and `csis-mt-amdr` source records.
2. **BURKE_III "maxed out" quote: accepted, source found.** The quote is from Rear Adm. Paul Schlise, director for surface warfare on the Navy staff, not the surface-force commander. He said the DDG 51 hull form "is maxed out in nearly every mission area" at SNA 2022, as reported by Maritime Reporter in February 2022 (opened). Corrected the speaker and wording, and added `marinelink-mr-ddgx-2022`.
3. **BURKE_III building_or_planned hull arithmetic: accepted, recorded as range.** DVIDS (28 Aug 2026, re-opened) says "two Flight III destroyers delivered, and another 23 currently under contract or in construction". The Wikipedia hull list (re-opened) has only 22 Flight III hulls not yet commissioned: DDG-126 and DDG-129 to 149. Kept 23 as the Navy figure and set min 22 / max 23. Confidence dropped from high to medium. The note now explains the one-ship gap and no longer claims the hull list matches. It also adds DDG-130 William Charette as christened and the status of the later hulls.
4. **INDEPENDENCE SeaRAM rounds confidence: accepted.** Changed high to medium, because the figure rests on one B source plus Wikipedia. The value of 11 is unchanged.
5. **FREEDOM / INDEPENDENCE / ZUMWALT MQ-8 notes: accepted.** Removed the "two MQ-8B" option. Wikipedia's MQ-8 page (opened) says the MQ-8B was retired in October 2022 and cites Seapower (Jan 2023) for about 10 MQ-8C kept operational, the rest in storage. The embarked MQ-8C is now marked nominal on all three classes. Aircraft counts are unchanged.
6. **ZUMWALT crew minimum: accepted.** min changed from 147 to 175. 147 is the ship's crew without the 28-person air detachment, so it is not a competing total. max stays at 197 (Naval Technology). The note explains why.
7. **BURKE_III length confidence: accepted.** Changed low to medium. The Navy destroyer fact file gives 509 1/2 ft (155.29 m) for Flight IIA/III (search-result extract). HII's Flight III page (opened) gives a rounded 509 ft. Added `navy-factfile-ddg51` and `hii-burke-flight3`. The note also records that Naval Technology's 505 ft is the Flight I/II length.
