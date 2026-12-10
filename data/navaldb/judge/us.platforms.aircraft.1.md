# Judge report: `us/platforms.aircraft.1.json`

Judge run 2026-12-08. File audited: `data/navaldb/us/platforms.aircraft.1.json` (8 entries, 109 datums). Validator: `node scripts/navaldb-validate.mjs` reports **0 errors, 0 warnings** (high 40 / medium 19 / low 50; 27 estimates; 22 null).

**Web access note:** the shared WebSearch budget for this run was already used up when this audit started (the first query was refused). Everything below was checked with WebFetch, or with `curl` for Naval News, GlobalSecurity and the CRS/Lockheed/Sikorsky PDFs where WebFetch returned 403 or binary data. Every page was chosen directly: the file's own cited URLs plus official or near-primary pages. No search engine was used. As a result, fresh 2026 inventory numbers could not be searched for.

## Verdict

This is a careful, mostly accurate file. Nearly every dimension and performance figure for the F/A-18E/F, EA-18G, F-35B/C, P-8A and MH-60R/S matches the cited official, manufacturer and Wikipedia pages exactly. The Lockheed Martin F-35 product cards and the CRS F-35 report, for example, match to the digit. Analyst-assumed loadouts are honestly labelled. There are three substantive problems:

- **E-2D figures belong to the E-2C.** Every E-2D performance and weight figure (MTOW 57,500 lb, 350 kn, 256 kn cruise, 34,700 ft ceiling, 1,462 nmi ferry range, 6 h / 8 h endurance) comes from a Wikipedia block headed "Specifications (E-2C)". The file says the figures are "for the E-2D" and rates them medium/high. The USNA fact file it pairs them with is also an E-2C page.
- **F-35 LRASM count contradicts a cited source.** The F-35C LRASM loadout is set to two missiles as an "analyst assumption". The file's own cited Naval News AVPLAN article says LRASM C-1 is to reach early operational capability (EOC) in FY2026 "with four missiles stored externally".
- **Some status figures are stale and some citations misattributed.** The F-35C and MH-60S inventory counts are about two years old or undated. A few loadout notes attribute wording to sources that do not contain it (NAVPLAN, "outer wing rail").

No system is misidentified, and no wrong class of weapon is fitted to a platform except the roster-sanctioned Maverick-for-JDAM proxy, noted below.

## Figures independently checked

| Entry | Field | File value | Judge value | Source | Result |
|---|---|---|---|---|---|
| FA18E | length_m | 18.31 | 18.31 m (60 ft 1.25 in); Boeing 18.3; USNA 60.3 ft | https://man.fas.org/dod-101/sys/ac/f-18.htm ; https://en.wikipedia.org/wiki/Boeing_F/A-18E/F_Super_Hornet | agree |
| FA18E | wingspan_m | 13.62 (13.62–13.68) | 13.62 over missiles (FAS); 44.9 ft / 13.68 m (USNA) | https://man.fas.org/dod-101/sys/ac/f-18.htm ; https://usna.edu/NavalAviation/FixedWingAircraft/FA18_Hornet.php | agree |
| FA18E | mtow_kg | 29937 | 66,000 lb / 29,937 kg | https://www.boeing.com/defense/fighters-and-bombers/fa-18-super-hornet-and-ea-18-growler | agree |
| FA18E | max_speed_kmh | 1908 (1700–1908) | Mach 1.8+ (USNA); Mach 1.6 (Boeing); 1,030 kn / 1,908 km/h (Wiki) | USNA, Boeing, Wiki as above | agree (range correctly recorded) |
| FA18E | ceiling_m | 15240 (max 15941) | 50,000+ ft (USNA, Boeing); 52,300 ft (Wiki); 13,865 m combat ceiling (FAS) | as above | agree |
| FA18E | combat_radius_km | 722 (372–1033) | 390 nm interdiction, 410 nm escort (FAS); 400 nm (AFT); 558 nmi hi-lo-hi (Wiki) | https://man.fas.org/dod-101/sys/ac/f-18.htm ; https://www.airforce-technology.com/projects/fa18/ | agree |
| FA18E | ferry_range_km | 3054 (max 3330) | 1,660 nmi / 3,054 km (USNA); 1,800 nmi (Wiki) | USNA; Wiki | agree |
| FA18E | endurance_h | 2.25 | 135 min combat endurance | https://www.airforce-technology.com/projects/fa18/ | agree |
| FA18E | hardpoints | 11 | 11 (Wiki, AFT); FAS text says 11 but its own breakdown sums to 9 | Wiki; AFT; FAS | agree |
| FA18E | gun rounds | 412 | 412 rounds M61A2 | Wiki | agree |
| FA18E | in_service | 416 | "416 … in service plus 93 on order as of 2025" (World Air Forces 2025) | Wiki | agree (dated) |
| FA18E | building_or_planned | 17 | 17 additional orders, line extended to 2027 | Wiki | agree |
| FA18E | FAD_AIM174 loadout | 4 AIM-174 + 3 AIM-120 + 2 AIM-9X, VX-9 | 4 CATM-174B, 3 AIM-120, 2 AIM-9X, IRST tank, ATFLIR, VX-9, 11 Sep 2024 | https://www.twz.com/air/f-a-18-super-hornet-appears-with-unprecedented-heavy-air-to-air-missile-load | agree |
| FA18E | AIM-174 status | operationally deployed, CVW-2 | Navy: "operationally deployed"; CVW-2 / Carl Vinson | https://www.navalnews.com/naval-news/2024/07/u-s-navy-confirms-sm-6-air-launched-configuration-is-operationally-deployed/ | agree |
| FA18E | CAP_STD basis | "4 AIM-9X + 5 AIM-120, NAVPLAN 2024" | Wiki lists "5x AIM-120 and 4× AIM-9" as a fighter-escort option; no NAVPLAN, no AIM-9X | Wiki | disagree (attribution) |
| EA18G | in_service | 153 | 153 in service; 172 built; losses Oct 2024, Feb 2025, two in May 2026 | https://en.wikipedia.org/wiki/Boeing_EA-18G_Growler | agree |
| EA18G | mtow_kg | 29964 | 66,000 lb (29,964 kg) as printed by USNA and Wiki | https://usna.edu/NavalAviation/FixedWingAircraft/EA18G_Growler.php | agree (source's conversion; 66,000 lb = 29,937 kg) |
| EA18G | max_speed_kmh | 1908 (max 1960) | Mach 1.8 (Boeing); 1,030 kn (Wiki); 1,960 km/h (AFT) | Boeing; Wiki; https://www.airforce-technology.com/projects/ea-18g-growler/ | agree |
| EA18G | hardpoints | 9 | 9 (6 underwing, 3 fuselage); USNA "nine available weapon stations" | Wiki; USNA | agree |
| EA18G | crew | 2 | 2 | USNA; AFT | agree |
| EA18G | combat_radius_km | 722 (est) | 390 nmi interdiction (Wiki); AFT range 1,570 km with tanks | Wiki; AFT | agree |
| EA18G | AEA_NGJ loadout | 2 NGJ-MB pods, VAQ-133, Lincoln 2024 | "two NGJ-MB pods", Abraham Lincoln | https://theaviationist.com/2024/12/17/vaq-133-ngj/ ; https://www.navalnews.com/naval-news/2025/01/us-navy-declares-ioc-for-the-ngj-mb-next-generation-jammer-mid-band-system/ | agree |
| F35C | length / span | 15.7 / 13.1 m | 51.5 ft / 15.7 m; 43 ft / 13.1 m | LM F-35C product card (PDF); USNA F-35C page | agree |
| F35C | combat_radius_km | 1100 (1100–1241) | >600 nmi / 1,100 km (LM); 670 nmi / 1,241 km (Wiki); CRS 450–600 nmi family | LM card; Wiki; CRS R48304 | agree |
| F35C | ferry_range_km | 2200 | >1,200 nmi / 2,200 km internal fuel | LM card | agree |
| F35C | internal fuel / payload | 19,200 lb / 18,000 lb | 19,200 lb / 8,708 kg; 18,000 lb / 8,160 kg | LM card | agree |
| F35C | mtow_kg | 31800 | "70,000 lb (31,800 kg) class" | https://en.wikipedia.org/wiki/Lockheed_Martin_F-35_Lightning_II | agree |
| F35C | max_speed_kmh | 1960 | Mach 1.6 (LM, CRS); Wiki prints 1,976 km/h (not 1,960) | LM card; Wiki | value OK; note misattributes the conversion |
| F35C | gun rounds | 220 | 220 rounds in pod for B/C | Wiki | agree |
| F35C | hardpoints | 10 | 4 internal + 6 external | Wiki | agree |
| F35C | in_service | 111 (min 90) | CRS: 90 F-35C as of July 2024; LM: "more than 100" delivered Dec 2024; USMC alone had 52 F-35C in Feb 2025 | https://www.congress.gov/crs_external_products/R/PDF/R48304/R48304.4.pdf ; https://theaviationist.com/2024/12/20/lockheed-martin-delivered-100th-f-35c/ ; https://www.navalnews.com/naval-news/2025/02/u-s-marine-corps-reshuffles-f-35-plans-in-latest-avplan/ | agree with dated sources; stale by ~2 years |
| F35C | building_or_planned | 413 | 273 Navy (CRS) + 140 USMC (AVPLAN 2025) | CRS; Naval News AVPLAN | agree |
| F35C | ASUW_LRASM_PROJECTED count | 2 (analyst assumption) | AVPLAN: "LRASM C-1 is set to reach EOC in FY2026 with four missiles stored externally" | https://www.navalnews.com/naval-news/2025/02/u-s-marine-corps-reshuffles-f-35-plans-in-latest-avplan/ | **disagree** |
| F35C | CAP_EXT basis | AIM-9X "on an outer wing rail" | TWZ: one live AIM-9X "on its right wing"; station not given | https://www.twz.com/air/f-35c-naval-joint-strike-fighters-have-been-shooting-down-houthi-drones | partial |
| F35B | length / span | 15.6 / 10.7 m | 51.2 ft / 15.6 m; 35 ft / 10.7 m | LM F-35B product card (PDF) | agree |
| F35B | combat_radius_km | 833 (833–935) | >450 nmi / 833 km (LM); 505 nmi / 935 km (Wiki) | LM card; Wiki | agree |
| F35B | ferry_range_km | 1667 | >900 nmi / 1,667 km | LM card | agree |
| F35B | in_service | 183 (min 150) | 183 F-35B (AVPLAN Feb 2025); 150 as of July 2024 (CRS) | Naval News AVPLAN; CRS | agree (dated) |
| F35B | building_or_planned | 280 | 353 → 280 | Naval News AVPLAN | agree |
| F35B | mtow_kg | 27200 | "60,000 lb (27,200 kg) class" | Wiki | agree |
| E2D | length_m | 17.6 (17.5–17.6) | 57 ft 8.75 in, **in the E-2C spec block**; USNA (E-2C page) 57 ft 6 in | https://en.wikipedia.org/wiki/Grumman_E-2_Hawkeye ; https://usna.edu/NavalAviation/FixedWingAircraft/E2C_Hawkeye.php | figure matches but variant is E-2C |
| E2D | mtow_kg | 26083 | 57,500 lb, headed "Specifications (E-2C)"; file says "Wikipedia, for the E-2D" | Wiki E-2 page; https://en.wikipedia.org/wiki/Northrop_Grumman_E-2D_Advanced_Hawkeye | **disagree (variant)** |
| E2D | max_speed_kmh | 648 | 350 kn, E-2C block | Wiki | figure matches; variant E-2C |
| E2D | cruise / ceiling / ferry / endurance | 474 km/h / 10,577 m / 2,708 km / 6 h | 256 kn / 34,700 ft / 1,462 nmi / 6 h (8 h land), all E-2C block | Wiki | figures match; variant E-2C |
| E2D | endurance with IFR | >8 h | "extends the flight endurance … to more than eight hours" | https://www.northropgrumman.com/what-we-do/air/e-2d-advanced-hawkeye/elevating-the-mission | agree |
| E2D | in_service indicators | null; 70 E-2Ds per NG; 8 of 9 squadrons | "70 E-2Ds currently supporting global operations"; "operational in eight of the nine deployable U.S. Navy squadrons" (28 May 2025) | https://www.northropgrumman.com/what-we-do/air/e-2d-advanced-hawkeye ; https://news.northropgrumman.com/e-2d/Top-10-Things-to-Know-About-Northrop-Grummans-E-2D-Advanced-Hawkeye-Modernization | agree |
| E2D | building_or_planned | null | Programme of 75 E-2D (GlobalSecurity, Wiki); production through 2026 | https://www.globalsecurity.org/military/systems/aircraft/e-2d.htm | disagree (a figure exists) |
| E2D | crew | 5 | 5 | Wiki; USNA | agree |
| P8A | length / span | 39.47 / 37.64 m | 129.5 ft (39.47 m) USNA; 123.6 ft / 37.6 m Boeing; 39.47 / 37.64 Wiki | https://usna.edu/NavalAviation/FixedWingAircraft/P8A_Poseidon.php ; http://www.boeing.com/defense/patrol-early-warning-and-battle-management/p-8-poseidon ; https://en.wikipedia.org/wiki/Boeing_P-8_Poseidon | agree |
| P8A | mtow_kg | 85820 | 189,200 lb / 85,820 kg (Boeing); USNA 188,200 lb | Boeing; USNA | agree |
| P8A | max_speed_kmh | 907 | 490 kn (USNA, Boeing; Boeing also prints "459+ ktas … 850 kph") | Boeing; USNA | agree |
| P8A | ceiling_m | 12496 | 41,000 ft / 12,496 m | Boeing | agree |
| P8A | combat_radius_km | 2225 | 1,200 nmi radius, 4 h on station | USNA; Boeing; Wiki | agree |
| P8A | crew | 9 | 9 | USNA; Wiki | agree |
| P8A | hardpoints | 11 | 5 internal + 6 external | Wiki | agree |
| P8A | sonobuoys | 129 | "129 A-size sonobuoys" | Boeing | agree |
| P8A | in_service / on order | 136 / 3 | 136 delivered, 3 on order, Oct 2025; requirement 138 (2018) | Wiki; https://www.globalsecurity.org/military/systems/aircraft/p-8.htm | agree |
| P8A | ASUW_LRASM count | 4 | "The P-8A will be able to carry 4 missile under its wings" | https://www.navalnews.com/event-news/sea-air-space-2023/2023/04/first-view-of-lrasm-missile-aboard-a-us-navy-p-8a-poseidon/ | agree |
| P8A | LRASM fired summer 2026 | yes | "F/A-18E/F … P-8A … and a B-2 … fired LRASM in drills across the Indo-Pacific" | https://www.navalnews.com/naval-news/2026/12/u-s-stealthy-anti-ship-missile-program-delivers-500th-lrasm/ | agree |
| MH60R | mtow_kg | 10659 (9927–10659) | 10,659 kg MTOW, 10,170 kg ASW (AFT); 21,884 lb SH-60B (Wiki) | https://www.airforce-technology.com/projects/mh60rseahawk/ ; https://en.wikipedia.org/wiki/Sikorsky_SH-60_Seahawk | agree |
| MH60R | max / cruise speed | 267 / 168 km/h | 267 / 168 km/h (AFT); Vne 180 kn | AFT; Wiki | agree |
| MH60R | ceiling / range | 3438 m / 834 km | 3,438 m / 834 km (AFT); 450 nmi (Wiki, SH-60B) | AFT; Wiki | agree |
| MH60R | hardpoints | 4 | "the four weapons stations" (AFT); "addition of two stores stations" (GS) | AFT; https://www.globalsecurity.org/military/systems/aircraft/sh-60r.htm | agree |
| MH60R | ASW torpedoes | 2 | Up to two (Wiki); up to three (AFT) | Wiki; AFT | agree (both recorded) |
| MH60R | Hellfire count | 4 "ANALYST ASSUMPTION" | Wiki lists four AGM-114 for MH-60R | Wiki | agree; source exists |
| MH60R | weapons / >350 delivered | Hellfire, APKWS, MGs, torpedoes | sell sheet lists exactly these; "Over 350 MH-60R … worldwide" | https://www.lockheedmartin.com/content/dam/lockheed-martin/rms/documents/mh-60/9250_MH-60R_SellSheet_2025.pdf | agree |
| MH60R/S | length_m | 19.76 | 64 ft 10 in (USNA prints 19.6 m; correct conversion is 19.76) | https://usna.edu/NavalAviation/Helicopters/MH60_Seahawk.php | agree |
| MH60S | in_service | 275 (medium) | "The US Navy operates 275 MH-60S" (undated) | https://www.naval-technology.com/projects/mh_60s/ | figure matches; confidence too high |
| MH60S | crew | 4 (3–4) | 3 (Naval Technology); 3–4 (USNA family) | Naval Technology; USNA | agree |
| MH60S | ferry_range_km / speed | 600 / 333 | ~380 nmi (600 km); 180 kn max (family) | USNA | agree |

Totals: 66 figures or claims checked; 59 confirmed. The other 7 are disagreements, variant mismatches or partial matches: FA18E CAP_STD attribution, F35C LRASM count, F35C CAP_EXT station, E2D MTOW variant labelling (which stands for the whole E-2C-derived set), E2D building_or_planned, F35C km/h attribution, and MH60S confidence.

## Citation audit

| Source id | URL opened | Claim checked | Result |
|---|---|---|---|
| usna-fa18-factfile | https://usna.edu/NavalAviation/FixedWingAircraft/FA18_Hornet.php | Mach 1.8+, 50,000+ ft, 1,660 nmi ferry, 66,000 lb, IOC Sep 2001 | PASS |
| boeing-fa18-ea18g | https://www.boeing.com/defense/fighters-and-bombers/fa-18-super-hornet-and-ea-18-growler | 60.2 ft, 66,000 lb, Mach 1.6 / Mach 1.8, bring-back 9,900 / 9,000 lb, recovery 48,000 lb | PASS |
| fas-f18 | https://man.fas.org/dod-101/sys/ac/f-18.htm | 18.31 m, 13.62 m, 9.32 m folded, 390 / 410 nm, 13,865 m | PASS |
| aft-fa18ef | https://www.airforce-technology.com/projects/fa18/ | 400 nm, 135 min, 11 stations, 4,000 / 6,000 rpm | PASS |
| wiki-fa18ef | https://en.wikipedia.org/wiki/Boeing_F/A-18E/F_Super_Hornet | 416 + 93, 17 orders, 412 rds, specs | PASS for figures; **FAIL** for the CAP_STD "NAVPLAN 2024 / four AIM-9X" attribution (page gives "5x AIM-120 and 4× AIM-9" with no NAVPLAN) |
| usna-ea18g | https://usna.edu/NavalAviation/FixedWingAircraft/EA18G_Growler.php | 18.31 m, 13.62 m, 66,000 lb, nine stations, crew 2 | PASS |
| wiki-ea18g | https://en.wikipedia.org/wiki/Boeing_EA-18G_Growler | 153 in service, 172 built, losses, 390 nmi, 1,800 nmi, 9 hardpoints | PASS |
| aft-ea18g | https://www.airforce-technology.com/projects/ea-18g-growler/ | 1,960 km/h, 1,570 km, 2 AGM-88 + 2 AIM-120 | PASS |
| lm-f35c-card-2023 | LM F-35C Product Card PDF | 15.7 m, 13.1 m, >600 / >1,200 nmi, 19,200 lb, 18,000 lb, Mach 1.6 | PASS |
| lm-f35b-card-2023 | LM F-35B Product Card PDF | 15.6 m, 10.7 m, >450 / >900 nmi, 13,100 lb, 15,000 lb | PASS |
| usna-f35c | https://usna.edu/NavalAviation/FixedWingAircraft/F35C_Lightning_II.php | same as LM card | PASS |
| crs-r48304 | https://www.congress.gov/crs_external_products/R/PDF/R48304/R48304.4.pdf | 90 F-35C and 150 F-35B (July 2024), 273 / 67 / 353, 450–600 nmi, Mach 1.6 | PASS |
| navalnews-usmc-avplan-2025 | https://www.navalnews.com/naval-news/2025/02/u-s-marine-corps-reshuffles-f-35-plans-in-latest-avplan/ | 183 F-35B, 52 F-35C, 67→140, 353→280, 420 | PASS; but it also states **four** external LRASM, which the file's LRASM loadout ignores |
| aviationist-100th-f35c-2024 | https://theaviationist.com/2024/12/20/lockheed-martin-delivered-100th-f-35c/ | ">100 delivered"; F-16.net 111 | PASS (the 111 sentence is ambiguously worded on the page) |
| wiki-f35 | https://en.wikipedia.org/wiki/Lockheed_Martin_F-35_Lightning_II | class MTOWs, 670 / 505 nmi, 220 rds, 4 + 6 stations | PASS; the km/h conversion is 1,976, not the 1,960 the note attributes to Wikipedia (minor) |
| twz-f35c-drones-2025 | https://www.twz.com/air/f-35c-naval-joint-strike-fighters-have-been-shooting-down-houthi-drones | live AIM-9X on F-35C, Carl Vinson, April 2025 | PARTIAL: page says "right wing", not "outer wing rail" |
| wiki-e2 | https://en.wikipedia.org/wiki/Grumman_E-2_Hawkeye | 57,500 lb, 350 kn, 256 kn, 34,700 ft, 1,462 nmi, 6 / 8 h "for the E-2D" | **FAIL**: the figures are under "Specifications (E-2C)" |
| usna-e2-factfile | https://usna.edu/NavalAviation/FixedWingAircraft/E2C_Hawkeye.php | 57 ft 6 in, 80 ft 7 in, 53,000 lb, 300+ kn, 30,000 ft | PASS (file correctly says this is E-2C text) |
| ng-e2d-product | https://www.northropgrumman.com/what-we-do/air/e-2d-advanced-hawkeye | "70 E-2Ds currently supporting global operations" | PASS |
| ng-e2d-top10-2025 | https://news.northropgrumman.com/e-2d/Top-10-Things-to-Know-About-Northrop-Grummans-E-2D-Advanced-Hawkeye-Modernization | 8 of 9 squadrons; last E-2C squadron transitions in 2027 | PASS |
| ng-e2d-elevating | https://www.northropgrumman.com/what-we-do/air/e-2d-advanced-hawkeye/elevating-the-mission | ">8 hours" with refuelling | PASS (crew-fatigue remark not in source; minor) |
| gs-e2d | https://www.globalsecurity.org/military/systems/aircraft/e-2d.htm | (cited) | Page gives a 75-aircraft programme that the file says it "did not find" |
| usna-p8a-factfile | https://usna.edu/NavalAviation/FixedWingAircraft/P8A_Poseidon.php | 129.5 ft, 490 kn, 41,000 ft, 1,200 nmi / 4 h, crew 9 | PASS |
| boeing-p8 | https://www.boeing.com/defense/p-8-poseidon (redirects) | 123.6 ft, 189,200 lb, 41,000 ft, 129 sonobuoys | PASS |
| wiki-p8 | https://en.wikipedia.org/wiki/Boeing_P-8_Poseidon | 136 + 3 (Oct 2025), 440 kn, 4,500 nmi, 11 hardpoints | PASS |
| gs-p8 | https://www.globalsecurity.org/military/systems/aircraft/p-8.htm | 138 warfighting requirement (Apr 2018) | PASS |
| navalnews-p8-lrasm-2023 | https://www.navalnews.com/event-news/sea-air-space-2023/2023/04/first-view-of-lrasm-missile-aboard-a-us-navy-p-8a-poseidon/ | "carry 4 missile under its wings" | PASS |
| navalnews-lrasm-500-2026 | https://www.navalnews.com/naval-news/2026/12/u-s-stealthy-anti-ship-missile-program-delivers-500th-lrasm/ | F/A-18, P-8A and B-2 fired LRASM in summer 2026; F-35 work ongoing | PASS |
| aft-mh60r | https://www.airforce-technology.com/projects/mh60rseahawk/ | 10,659 / 10,170 kg, 267 / 168 km/h, 3,438 m, 834 km, 1.5 / 1.8 h, 4 stations, 12.5 m | PASS |
| usna-mh60-factfile | https://usna.edu/NavalAviation/Helicopters/MH60_Seahawk.php | 64 ft 10 in, 53 ft 8 in, 21–23,000 lb, 180 kn, 380 nmi | PASS |
| wiki-sh60 | https://en.wikipedia.org/wiki/Sikorsky_SH-60_Seahawk | SH-60B 19.71 m, 9,926 kg, 146 kn, 12,000 ft, 450 nmi; 2 torpedoes | PASS |
| lm-mh60r-sellsheet-2025 | LM 9250_MH-60R_SellSheet_2025.pdf | weapons list, >350 delivered | PASS |
| gs-sh60r | https://www.globalsecurity.org/military/systems/aircraft/sh-60r.htm | 243 requirement, added two stores stations | PASS |
| navtech-mh60s | https://www.naval-technology.com/projects/mh_60s/ | 275 MH-60S, crew 3, 20 troops, 9,000 lb hook, MCM kits | PASS (undated) |
| twz-fa18-aim174b-load-2024 | https://www.twz.com/... | 4 / 3 / 2 load, VX-9 | PASS |
| navalnews-aim174b-2024 | https://www.navalnews.com/naval-news/2024/07/... | "operationally deployed", CVW-2 | PASS |
| navalnews-ngjmb-ioc-2025 | https://www.navalnews.com/naval-news/2025/01/... | IOC Dec 2024, VAQ-133 combat use | PASS |
| aviationist-vaq133-ngj-2024 | https://theaviationist.com/2024/12/17/vaq-133-ngj/ | two NGJ-MB pods, Lincoln | PASS |

38 citations audited. 2 FAIL (wiki-e2 variant attribution; wiki-fa18ef NAVPLAN / AIM-9X attribution). 3 PARTIAL (wiki-f35 km/h, twz F-35C outer rail, gs-e2d not used for the 75-aircraft figure).

## Findings

1. **MAJOR: US_AEW_E2D, dimensions/performance (mtow_kg, max_speed_kmh, cruise_speed_kmh, ceiling_m, ferry_range_km, endurance_h, length_m).** The notes say these come from "Wikipedia, for the E-2D". Both the Grumman E-2 Hawkeye and the E-2D Advanced Hawkeye Wikipedia pages head the block "Specifications (E-2C)". The USNA page is also E-2C. No E-2D-specific figures are cited anywhere. The E-2D is a heavier aircraft (new engines, glass cockpit, AN/APY-9, refuelling probe), so the E-2C values are proxies. **Correction:** relabel all of them as E-2C figures used as proxies, set the E-2C variant in each note, and drop length/wingspan from high and mtow/speed/ceiling from medium to low with estimate=true, unless a Navy/NAVAIR or Northrop E-2D spec sheet is found. Evidence: https://en.wikipedia.org/wiki/Grumman_E-2_Hawkeye ; https://en.wikipedia.org/wiki/Northrop_Grumman_E-2D_Advanced_Hawkeye
2. **MAJOR: US_FTR_F35C, loadout ASUW_LRASM_PROJECTED.** The file assumes two LRASM and says no source gives a count. The file's own cited Naval News AVPLAN article states "AGM-158C LRASM C-1 is set to reach EOC in FY2026 with four missiles stored externally". **Correction:** set the LRASM count to 4, cite navalnews-usmc-avplan-2025, and keep the "projected / not confirmed fielded as of Dec 2026" caveat, since Naval News Dec 2026 still says work is ongoing. Evidence: https://www.navalnews.com/naval-news/2025/02/u-s-marine-corps-reshuffles-f-35-plans-in-latest-avplan/
3. **MINOR: US_FTR_F35C, status.in_service = 111.** Inventory dated December 2024 is used for a December 2026 database, about two years of deliveries (13+ F-35C per year were requested) behind. The USMC alone held 52 F-35C in Feb 2025. The note flags the dating and confidence is low, so this is calibration and staleness rather than error. **Correction:** keep 111 as `min`, say explicitly that the true Dec 2026 figure is higher (likely 140+), or refresh from a 2026 SAR/GAO source. Evidence: https://www.navalnews.com/naval-news/2025/02/u-s-marine-corps-reshuffles-f-35-plans-in-latest-avplan/ ; https://www.congress.gov/crs_external_products/R/PDF/R48304/R48304.4.pdf
4. **MINOR: US_AEW_E2D, status.building_or_planned = null.** The note says the programme-of-record total was not found. GlobalSecurity (already in the file's sources) and Wikipedia both give a 75-aircraft E-2D programme, and GlobalSecurity says production continues through 2026. **Correction:** record the 75-aircraft programme-of-record total (low/medium, dated) with a note that later increases may apply. Evidence: https://www.globalsecurity.org/military/systems/aircraft/e-2d.htm ; https://en.wikipedia.org/wiki/Northrop_Grumman_E-2D_Advanced_Hawkeye
5. **MINOR: US_FTR_FA18E, loadout CAP_STD basis.** The basis says Wikipedia "citing the Navy's NAVPLAN 2024 material" describes "four AIM-9X and five AIM-120" flown in combat. The Wikipedia page lists "5x AIM-120 and 4× AIM-9" as a fighter-escort option and mentions neither NAVPLAN nor AIM-9X. **Correction:** reword it as Wikipedia's listed escort option, or cite the actual NAVPLAN/Navy source for the combat-flown configuration. Evidence: https://en.wikipedia.org/wiki/Boeing_F/A-18E/F_Super_Hornet
6. **MINOR: US_HELO_MH60S, status.in_service = 275 (medium).** This rests on one undated Naval Technology statement that appears to be a programme-era figure. The file's own note says HSC squadrons have shrunk since. **Correction:** lower to low, estimate=true, and state that the figure is undated. Evidence: https://www.naval-technology.com/projects/mh_60s/
7. **MINOR: US_HELO_MH60R, loadout ASUW basis.** It says the sources opened do not state the maximum Hellfire load. The cited Wikipedia SH-60 page lists four AGM-114 Hellfire for the MH-60R. **Correction:** cite wiki-sh60 for the count of 4 instead of calling it a pure analyst assumption. Evidence: https://en.wikipedia.org/wiki/Sikorsky_SH-60_Seahawk
8. **MINOR: US_FTR_F35C / US_FTR_F35B, max_speed_kmh note.** It says 1,960 km/h is "Wikipedia's conversion at altitude". Wikipedia prints 1,976 km/h (Mach 1.6 at high altitude). The value is fine as a Mach 1.6 conversion, but the attribution is wrong. Evidence: https://en.wikipedia.org/wiki/Lockheed_Martin_F-35_Lightning_II
9. **MINOR: US_FTR_F35C, loadout CAP_EXT basis.** It says the AIM-9X was seen "on an outer wing rail". TWZ says only "on its right wing". Evidence: https://www.twz.com/air/f-35c-naval-joint-strike-fighters-have-been-shooting-down-houthi-drones
10. **MINOR: US_EW_EA18G, loadouts AEA_ALQ99 / AEA_NGJ use US_ARM_AARGMER (AGM-88G).** The cited sources (Airforce Technology, Wikipedia) give AGM-88 HARM, and the Houthi Mi-24 kill was with AGM-88E. This is roster-driven because no HARM/AARGM id exists. Add a note that AGM-88B/E is the fielded Growler weapon, or add a roster id. Evidence: https://www.airforce-technology.com/projects/ea-18g-growler/ ; https://en.wikipedia.org/wiki/Boeing_EA-18G_Growler
11. **MINOR (simulation-risk note): US_FTR_F35C / F35B, LO_STRIKE (and FA18E STRIKE_PGM).** US_ASM_MAVERICK stands in for GBU-31 JDAM and GBU-12 LGB. The roster allows this ("AGM-65F Maverick and laser-guided bombs / JDAM (reference)"), but the F-35 does not carry Maverick. If the simulator reads Maverick's range, seeker and warhead, F-35 strike behaviour will be wrong. Recommend a separate US_BOMB_JDAM id. Evidence (roster) and https://www.navalnews.com/naval-news/2025/02/u-s-marine-corps-reshuffles-f-35-plans-in-latest-avplan/ (the F-35 internal weapons listed are GBU-53, AGM-158 and AIM-120).
12. **MINOR: sensors on FA18E / F35B / F35C / MH60R / MH60S use US_DATALINK_CEC.** None of these aircraft carry Cooperative Engagement Capability; only the E-2D does. The roster id bundles CEC with Link 16 and TTNT, and each note says it means Link 16 / MADL. If the sim treats this id as CEC (composite fire-control-quality tracking), fighters and helicopters will gain a capability they lack. Recommend a separate Link 16 id. Evidence: https://www.northropgrumman.com/what-we-do/air/e-2d-advanced-hawkeye (CEC is an E-2D feature).

Confirmed with no issue: all F/A-18E/F, EA-18G, F-35B/C and P-8A dimensions, MTOWs, speeds, ceilings, radii, ranges, crews, hardpoint counts and gun rounds; the AIM-174B load and status; NGJ-MB fielding; P-8A sonobuoy count (129) and LRASM carriage (4); MH-60R performance figures, weapon stations and weapon types; F-35 programme-of-record totals (273 + 140 F-35C, 280 F-35B).

## Resolution

Fix pass 2026-12-08. No earlier partial fix was found in the file; every finding was still open. Web access: WebSearch and WebFetch both worked. navy.mil, navair.navy.mil, globalsecurity.org, esd.whs.mil (SAR PDFs), Naval News and USNI News returned 403 to WebFetch, so some figures rest on search-result excerpts. Each note says where that is the case. Validator: 0 errors, 0 warnings.

1. **E-2D E-2C-derived specs: ACCEPTED.** Every figure is now labelled "E-2C FIGURE USED AS E-2D PROXY". The wrong "for the E-2D" attribution is removed.
   - MTOW, max speed, cruise speed, ceiling, ferry range and endurance were lowered to low confidence with estimate=true.
   - Length and wingspan were lowered from high to medium. The E-2D keeps the same airframe planform, so these remain close proxies.
   - Added `armyrecognition-e2d` (C). It prints the same figures under an E-2D heading, but appears to copy them. Also added `wiki-e2d`, which was opened and confirms the "Specifications (E-2C)" heading.
   - MTOW note: a navy.mil search snippet shows 53,000 lb. The page could not be opened. No official E-2D spec sheet could be reached.
2. **F-35C LRASM count: ACCEPTED, with caveat.** The count is set to 4 and cites `navalnews-usmc-avplan-2025`. The re-fetch got a 403, so the "four missiles stored externally" wording rests on the judge's reading. The basis also records that flight tests so far carried only two inert missiles on the inboard stations (new source `armyrecognition-f35c-lrasm-2026`). The loadout stays PROJECTED.
3. **F-35C in_service: ACCEPTED, refreshed.** The value is now 143, the number of deliveries by 27 Sep 2026. The source is AeroCorner citing Lockheed Martin's Q3 2026 10-Q; the 10-Q itself was not opened. min=111, max=143, low confidence, estimate=true. The note says the figure counts deliveries, with losses and test aircraft not subtracted.
4. **E-2D building_or_planned: ACCEPTED, recorded as range.** Value 75, min 75, max 86, low confidence. The note says this is a programme total, not aircraft still to build.
   - 75 comes from Wikipedia's E-2D article ("75 planned"; 2014 Navy plan).
   - 86 is the 2019 validated requirement. It comes from a search excerpt of the DoD SAR (`dod-sar-e2d-2022`); the PDF returned 403.
   - The note also mentions USNI's 2026 fleet-expansion report.
5. **FA18E CAP_STD basis: ACCEPTED.** It is reworded as Wikipedia's listed "5x AIM-120 and 4x AIM-9" fighter-escort option. The NAVPLAN attribution is removed. The basis states that AIM-9X is substituted as the current Sidewinder.
6. **MH60S in_service: ACCEPTED, recorded as range.** Value 256 (TWZ Apr 2025, citing NAVAIR), min 256, max 275, low confidence, estimate=true.
   - Wikipedia shows 275 is the planned fleet total, not a count of aircraft in service.
   - The note mentions the unverified "Inventory: 253" navy.mil snippet.
7. **MH60R Hellfire count: ACCEPTED.** It now cites `wiki-sh60` ("4 Hellfire missiles for ... MH-60R"). The "analyst assumption" wording is removed.
8. **F-35B/C km/h attribution: ACCEPTED.** The notes now say 1,960 km/h is a rounded Mach 1.6 conversion and that Wikipedia prints 1,976 km/h. The value is unchanged.
9. **F-35C CAP_EXT basis: ACCEPTED.** It now quotes TWZ, "loaded on its right wing", and says the station is not stated.
10. **EA-18G AGM-88 proxy: ACCEPTED as a note only.** The roster id US_ARM_AARGMER itself covers AGM-88E. Both AEA loadouts now say the fielded weapon is AGM-88B/E and that AGM-88G should not be assumed. The roster was not changed (out of scope for this file).
11. **Maverick as a JDAM proxy: ACCEPTED as a note only.** A SIM CAVEAT was added to every FA18E/F35B/F35C loadout that uses US_ASM_MAVERICK. Recommending a US_BOMB_JDAM roster id is left to a roster change, which is out of scope here.
12. **CEC datalink on fighters and helicopters: ACCEPTED as a note only.** Each US_DATALINK_CEC sensor entry on FA18E/F35B/F35C/MH60R/MH60S now says "NOT CEC": the entry stands for Link 16 only, and the sim must not give these platforms CEC composite tracking. A separate Link 16 roster id is recommended (roster change out of scope).

Totals: 12 accepted (2 of them recorded as ranges: #4, #6; 3 as notes only because of roster constraints: #10 to #12), 0 rejected.
