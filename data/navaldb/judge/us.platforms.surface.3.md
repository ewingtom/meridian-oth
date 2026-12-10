# Judge report — us/platforms.surface.3.json

Audited 2026-12-04. Entries: `US_TAKE_LEWISCLARK`, `US_TAO_LEWIS` (John Lewis + legacy Kaiser), `US_TAOE_SUPPLY`, `US_USV_LUSV`.
Validator: `1 file(s), 4 entries, 86 datums (high 36 / medium 20 / low 30; 20 estimates; 14 null) — 0 error(s), 0 warning(s)`.

## Verdict

This is a careful, mostly well-calibrated file: every headline dimension, speed, hull count and delivery date I could re-derive checked out, the status picture is current to late 2026 (six John Lewis delivered, eleven Kaisers, two T-AOEs, MASC cancelled March 2026), and the LUSV entry is honest that it describes test hulls rather than a class. No critical error was found. The real problems are narrower: (1) the T-AKE dry-cargo capacity is given as a single undisputed "high" figure when the file's own cited Wikipedia ship page (mirroring the later Navy characteristics) gives a 44 % smaller volume and a 10 % smaller weight; (2) the LUSV `range_nm` value (3,500 nm) is a figure for a never-built concept transplanted onto the Overlord prototypes, which the schema's "never guess" rule forbids; (3) the LUSV `vls.cells` max of 32 belongs to a ship that was never ordered; plus a set of minor calibration, unit and citation issues listed below.

**Research limitation (important):** the WebSearch tool returned "search budget used up" on every call, so no search-engine discovery was possible. All verification was done with WebFetch by opening pages directly: the file's cited URLs plus pages I chose myself (individual Wikipedia ship articles, Wikipedia Military Sealift Command, the Curtin Maritime fleet page, the latest CRS R45757/R43546 versions, GAO product pages). `navy.mil`, `msc.usff.navy.mil`, `news.usni.org`, `navalnews.com` and `heritage.org` all returned HTTP 403 to the fetcher, so 11 of the file's sources could not be opened at all (listed in the citation audit). Independence is therefore weaker than intended: where the table says "agree", it means at least one page other than the datum's lead citation states the same figure.

## Figures independently checked

| # | Entry | Field | File value | My value | Source URL | Result |
|---|---|---|---|---|---|---|
| 1 | T-AKE | in_service | 14 | 14 "In service" in class table; MSC: 12 in CLF + 2 in Strategic Sealift "in a Reduced Operational Status" | https://en.wikipedia.org/wiki/Lewis_and_Clark-class_dry_cargo_ship ; https://en.wikipedia.org/wiki/Military_Sealift_Command | agree (ROS caveat missing) |
| 2 | T-AKE | length_m | 210 | 689 ft (210 m) | https://webharvest.gov/peth04/20041018022103/http:/www.chinfo.navy.mil/navpalib/factfile/ships/ship-take.html | agree |
| 3 | T-AKE | beam_m | 32.2 (32.2-32.3) | 32.2 m (NavTech); 106 ft / 32.31 m (2004 fact file) | https://www.naval-technology.com/projects/lewisandclarke/ | agree |
| 4 | T-AKE | draft_m | 9.12 (8.99-9.5) | 9.12 design / 9.50 scantling; 29.5 ft in 2004 fact file | https://www.naval-technology.com/projects/lewisandclarke/ | agree |
| 5 | T-AKE | displacement_full_t | 41,000 (40,298-45,149) | 40,539 LT (41,188 t) 2004 fact file; 41,000 t NavTech; 40,298 t ship pages | https://en.wikipedia.org/wiki/USNS_Sacagawea | agree |
| 6 | T-AKE | max_speed_kn | 20 (20-21) | 20 kn | https://en.wikipedia.org/wiki/USNS_Lewis_and_Clark | agree |
| 7 | T-AKE | range_nm | 14,000 @ 20 kn | 14,000 nm @ 20 kn | https://en.wikipedia.org/wiki/USNS_Sacagawea | agree |
| 8 | T-AKE | crew | 135 (53-172) | 124 + 11 (NavTech); 123 civ + 49 mil (CLF ship pages); 123 + 13 (T-AKE 1) | https://en.wikipedia.org/wiki/USNS_Cesar_Chavez | agree (inside range) |
| 9 | T-AKE | logistics.dry_cargo_t | 6,675, high, no range | 6,675 t (NavTech) vs "Max dry cargo weight 5,910 LT (6,000 t)" on every ship page | https://en.wikipedia.org/wiki/USNS_Lewis_and_Clark | **disagree — range hidden** |
| 10 | T-AKE | logistics.dry_cargo_volume_m3 | 39,300, high, no range | 1,388,000 cu ft (2004 fact file) vs 783,000 cu ft (22,200 m3) on ship pages, including the file's own source wiki-usns-washington-chambers | https://en.wikipedia.org/wiki/USNS_Washington_Chambers | **disagree — range hidden** |
| 11 | T-AKE | logistics.cargo_fuel_bbl | 23,450 (18,000-26,000) | 18,000 bbl (10,500 DFM + 7,500 JP5) ship pages; 23,500 NavTech; 26,000 fact file 2004 | https://en.wikipedia.org/wiki/USNS_Sacagawea | agree |
| 12 | T-AKE | aviation | 2 helicopters | "two embarked military or commercial helicopters" | https://www.naval-technology.com/projects/lewisandclarke/ | agree |
| 13 | T-AKE | potable_water_t | 200 | 200 t (52,800 gal) | https://www.naval-technology.com/projects/lewisandclarke/ | agree |
| 14 | T-AO | in_service | 6 | 6 completed / 6 active; T-AO 210 in service 9 June 2026 | https://en.wikipedia.org/wiki/John_Lewis-class_replenishment_oiler | agree |
| 15 | T-AO | building_or_planned | 14 (20 planned) | 20 planned; 13 T-AOL; 10 procured through FY2025, 2 requested FY2026 | https://www.everycrsreport.com/reports/R43546.html | agree |
| 16 | T-AO | length_m | 227.3 (226.2-227.4) | 746 ft (DVIDS, Wikipedia); 742 ft (NASSCO) | https://www.dvidshub.net/news/554620/military-sealift-command-takes-delivery-newest-fleet-replenishment-oiler-usns-lucy-stone-t-ao-209 | agree |
| 17 | T-AO | beam_m | 32.2 (32.2-32.4) | 106 ft (32 m) ship page; 106 ft 5 in class page | https://en.wikipedia.org/wiki/USNS_John_Lewis | agree |
| 18 | T-AO | displacement_full_t | 49,850 | "full load displacement of 49,850 tons" | https://nassco.com/products/government-new-construction/t-ao/ | agree |
| 19 | T-AO | max_speed_kn | 20 | 20 kn | https://nassco.com/products/government-new-construction/t-ao/ | agree |
| 20 | T-AO | cargo_fuel_bbl | 162,000 (156,000-162,000) | 162,000 bbl (NASSCO); 156,000 (Wikipedia) | https://nassco.com/products/government-new-construction/t-ao/ | agree |
| 21 | T-AO | range_nm | 6,147, low | 6,147 nmi "endurance", Wikipedia infobox only | https://en.wikipedia.org/wiki/John_Lewis-class_replenishment_oiler | agree (single C source, correctly low) |
| 22 | T-AO | crew | 125, low, no range | class page "125 total"; lead-ship page "99 civilian mariners (CIVMARS)" | https://en.wikipedia.org/wiki/USNS_John_Lewis | **partial — 99 not recorded** |
| 23 | T-AO | draft_m | 10.2 | 33.5 ft (10.2 m) | https://en.wikipedia.org/wiki/USNS_John_Lewis | agree |
| 24 | T-AO | hull dates / names 205-216 | as listed | identical table (launch 211 on 18 Apr 2026; keel 212 13 Feb 2026; 213 18 Jun 2026) | https://en.wikipedia.org/wiki/John_Lewis-class_replenishment_oiler | agree |
| 25 | T-AO | T-AO 206 rename | Oscar V. Peterson, June 2025 | same | https://en.wikipedia.org/wiki/John_Lewis-class_replenishment_oiler | agree |
| 26 | Kaiser | in_service | 11 | 11 active in table; John Ericsson "Inactive", out of service 31 July 2026; Big Horn out of service 31 March 2026 | https://en.wikipedia.org/wiki/USNS_John_Ericsson ; https://en.wikipedia.org/wiki/USNS_Big_Horn | agree |
| 27 | Kaiser | length_m / beam_m | 206.5 / 29.7 | 206.5 m / 29.7 m (NavTech); 677 ft (206.3 m) Wikipedia | https://www.naval-technology.com/projects/fleet-replenishment/ | agree |
| 28 | Kaiser | displacement_full_t | 41,353 (41,353-42,674) | 41,353 t; lead-ship page 40,900 tons full | https://en.wikipedia.org/wiki/USNS_Henry_J._Kaiser | agree |
| 29 | Kaiser | cargo_fuel_bbl | 180,000 (159,000-180,000) | 180,000 bbl; 159,000 double-hulled three | https://en.wikipedia.org/wiki/Henry_J._Kaiser-class_replenishment_oiler | agree |
| 30 | Kaiser | max_speed_kn | 20 | 20 kn | https://www.naval-technology.com/projects/fleet-replenishment/ | agree |
| 31 | T-AOE | in_service | 2 (Supply, Arctic) | Active 2; Supply and Arctic pages "in active service"; MSC CLF "two Fast Combat Support ships" | https://en.wikipedia.org/wiki/Military_Sealift_Command | agree |
| 32 | T-AOE | length_m / beam_m | 229.9 / 32.6 | 754 ft (229.9 m) / 107 ft (32.6 m) | https://man.fas.org/dod-101/sys/ship/aoe-6.htm | agree |
| 33 | T-AOE | draft_m | 11.9 (11.9-12) | 39 ft (12 m) | https://en.wikipedia.org/wiki/USNS_Arctic | agree |
| 34 | T-AOE | displacement_full_t | 49,600 (48,800-49,600) | 48,800 long tons (49,600 t) | https://en.wikipedia.org/wiki/USNS_Arctic | agree |
| 35 | T-AOE | max_speed_kn | 25 (25-26) | 25 kn (FAS, NavTech); 26 kn ship pages | https://en.wikipedia.org/wiki/USNS_Arctic | agree |
| 36 | T-AOE | crew | 219 (206-235) | 160 + 59 (NavTech); 176 civ + 59 mil (ship pages) | https://en.wikipedia.org/wiki/USNS_Arctic | agree |
| 37 | T-AOE | cargo_fuel_bbl | 177,000 (156,000-177,000), high | "more than 177,000 barrels" headline; but the listed tanks (1,965,600 + 2,620,800 + 1,965,600 convertible gal = 6,552,000 gal) equal exactly 156,000 bbl | https://man.fas.org/dod-101/sys/ship/aoe-6.htm | agree on range; note wrong, "high" overstated |
| 38 | T-AOE | ammunition_t | 2,150 "t" | "2,150 short tons (1,950 t)"; 1,800 LT in spec lists | https://en.wikipedia.org/wiki/Supply-class_fast_combat_support_ship | agree on number; unit wrong |
| 39 | T-AOE | range_nm | 6,000 | 6,000 nm (Wikipedia); "6,000 miles" (NavTech) | https://www.naval-technology.com/?p=3726 | agree |
| 40 | T-AOE | cruise_speed_kn | 22 | "The cruise speed is 22kt" | https://www.naval-technology.com/?p=3726 | agree (single source) |
| 41 | T-AOE | T-AOE(X) cancelled | 2005 | cancelled 2005 | https://en.wikipedia.org/wiki/Fast_combat_support_ship | agree |
| 42 | T-AOE | Supply/Truxtun collision | 11 Feb 2026, 2 minor injuries | same | https://www.twz.com/sea/navy-destroyer-support-ship-collide-during-at-sea-resupply | agree |
| 43 | T-AOE | Bridge dates | out 30 Sep 2014, stricken 15 Sep 2022 | same | https://en.wikipedia.org/wiki/USNS_Bridge | agree |
| 44 | LUSV | in_service | 3 (2-3), low, est. | four produced (CRS); Nomad sold for $2.11M; Vanguard "launched January 15, 2024 but not yet delivered" (stale 2024 reference) | https://en.wikipedia.org/wiki/Ghost_Fleet_Overlord | plausible, not independently confirmable |
| 45 | LUSV | length_m | 62.5 (52.4-62.5) | Mariner "205 feet long"; Blair C 175 ft / 52.42 m | https://www.naval-technology.com/news/leidos-secures-95m-contract-to-manage-overlord-and-medium-usv/ ; https://curtinmaritime.com/fleet/blair-c/ | agree |
| 46 | LUSV | beam_m / draft_m | 9.14 / 3.96 | 30 ft 9.14 m; draft 13 ft (light 6 ft) | https://curtinmaritime.com/wp-content/uploads/Curtin_Maritime_Fleet-Blair-C-Crew-Boat-FSV-DP-2-Spec-Sheet-2-Page-2025.pdf | agree (ex-Nomad hull only) |
| 47 | LUSV | max / cruise speed | 30 / 22 kn | max 30, cruising 22, economical 18 kn | https://curtinmaritime.com/fleet/blair-c/ | agree (ex-Nomad hull only) |
| 48 | LUSV | range_nm | 3,500 (2,500-3,500) | No published range for any Overlord hull. 3,500 nmi is Wikipedia's figure for the 300 ft / 2,000 t LUSV concept; 2,500 nmi is a MASC requirement | https://en.wikipedia.org/wiki/Large_Unmanned_Surface_Vehicle | **disagree — should be null** |
| 49 | LUSV | crew | 6 | "crews of six, with most features though being automated" | https://taskandpurpose.com/news/navy-unmanned-ghost-fleet/ | agree |
| 50 | LUSV | vls.cells (Mk 70) | 4 (0-32) | Mk 70: containerised four-cell Mk 41 derivative; SM-6 fired from Ranger 2021 | https://www.twz.com/sea/navy-unmasks-its-vision-for-fleet-of-uncrewed-modular-surface-attack-craft | value agrees; max 32 not applicable |
| 51 | LUSV | PoR length / displacement / tubes | 61-91 m, 1,000-2,000 t, 16-32 | 200-300 ft, 1,000-2,000 tons, 16 to 32 missile tubes | https://www.everycrsreport.com/files/2025-03-25_R45757_1887273494ed22327286d364f244e12fc3434b7e.html | agree |
| 52 | LUSV | MASC baseline / high-capacity | 2 FEU 36.3 t 75 kW, 25 kn SS4, 2,500 nm w/ 25 t; 4 FEU 50 kW | identical | https://www.everycrsreport.com/reports/R45757.html | agree |
| 53 | LUSV | MASC cancelled | March 2026; $2.1B; first production vessel FY2027 | same (26 March 2026) | https://breakingdefense.com/2026/03/navy-nixes-masc-program-unveils-new-musv-marketplace-amid-golden-fleet-push/ | agree |
| 54 | LUSV | Sea Hunter length / disp. / speed / range | 40 m, 145 t, 27 kn, 10,000 nm @ 12 kn | 132 ft, 135/145 tons, 27 kn, 10,000 nmi | https://en.wikipedia.org/wiki/Sea_Hunter | agree |
| 55 | LUSV | payload_deck.deck_cargo_t | 203 | 106 ft x 25 ft, 200 LT, ISO container locking deck grid | https://curtinmaritime.com/fleet/blair-c/ | agree |

Checked 55, confirmed 50; 2 disagreements (rows 9-10 treated as one issue plus row 48), 1 partial (22), 1 not confirmable (44), 1 right value with wrong bound (50).

## Citation audit

Opened and read (36 sources). "PASS" = the page states the figure it is cited for.

| Source id | Datum(s) checked | Result |
|---|---|---|
| navy-factfile-take-2004 | T-AKE length, beam, draft, displacement, speed, range, 1,388,000 cu ft, 26,000 bbl | PASS |
| navtech-take | T-AKE dimensions, 41,000 t, 124+11 crew, 6,675 t, 3,242 t fuel / 23,500 bbl, 200 t water, stations, "not armed" | PASS |
| nassco-take-program | T-AKE in_service 14, building 0 | PARTIAL — says "totaled 14 ships, all now delivered"; gives no delivery years and says nothing about ships remaining in service |
| wiki-lewis-clark-class | T-AKE infobox figures, 14 in service | PASS |
| wiki-usns-washington-chambers | 23,852 light / 40,298 full, 49+123 crew | PASS — but the same infobox gives 5,910 LT / 783,000 cu ft / 18,000 bbl, which the file ignored for dry cargo |
| breakingdefense-msc-sideline-2024 | 17 ships, 800-1,000 short, 5,500 mariners | PASS for those; **does not** name ship types (MSC commander "declined to name the vessels or give a breakdown by type"), so "T-AKEs/oilers were among the ship types named" rests only on the unreachable USNI page |
| nassco-tao | 742 ft, 49,850 tons, 20 kn, 162,000 bbl | PASS |
| wiki-john-lewis-class | 746 ft, 106 ft 5 in, 33.5 ft, 6,147 nmi, 125, 156,000 bbl, 6 active, hull table | PASS |
| crs-r43546 | 20 planned, 13 T-AOL, 10 procured, 14 Kaisers end-FY2024, 7 retirements, 16-month delay, >$900M | PASS |
| crs-r43546 | T-AO in_service = 6 | **FAIL** — report (12 Jan 2026) says "a total of four were in service as of December 2024" |
| crs-r43546 | "class reached IOC only in March 2025" | PARTIAL — CRS/GAO wording is that the programme "expects" IOC to slip to March 2025; achievement is not stated |
| dvids-lucy-stone | T-AO 209 delivered 16 Dec 2025, 746 ft, fifth ship | PASS |
| wiki-kaiser-class | Kaiser infobox, active hull list | PASS |
| navtech-kaiser | 206.5 m, 29.7 m, 11 m, 41,353 t, 180,000 bbl, 89+6 crew, 25.6 MW, pumping rates, CIWS provision | PASS |
| wiki-usns-big-horn | grounded 24 Sep 2024 off Oman, out of service 31 Mar 2026 | PASS |
| fas-aoe6 | 754 ft, 107 ft, 48,800 tons, 19,700 tons, 25 kn, 100,000 shp, tankage, 2,150 / 1,800 tons, armament, sensors, 4 ships at once | PASS |
| navtech-supply | 229.9 m, 12 m, 25 kt, cruise 22 kt, "6,000 miles", 219 crew, 177,000 / 156,000 bbl | PASS |
| wiki-supply-class | 48,800 LT, 39 ft, 6,000 nm, 176 + 30-45, active 2 | PASS |
| wiki-usns-supply | 26 kn, 176 + 59, NUC, collision | PASS |
| wiki-usns-bridge | dates, "no longer carries the weapons systems" | PASS |
| wiki-fast-combat-support-ship | T-AOE(X) cancelled 2005, >177,000 bbl, two remain | PASS (the "two remain" statement is dated early 2023) |
| twz-truxtun-supply-collision | 11 Feb 2026, injuries, own power | PASS |
| armyrecognition-truxtun-repair-2026 | "$183 million depot repair" | PARTIAL — $183.2M contract is for "maintenance, modernization, and repair", explicitly not limited to collision damage |
| crs-r45757-2026 | four Overlord vessels, MASC figures, NOMARS to PMS 406 in FY26, "several dozen" | PASS; it does not mention the Nomad sale, Vanguard, or Defiant by name |
| crs-r45757-2025-03 | 200-300 ft, 1,000-2,000 t, 16-32 tubes, $497.6M, nine LUSVs, 2032, "skeptical", 195 ft L3Harris | PASS |
| twz-masc-2025 | MASC variants, Mk 70 four cells, Ranger 2021 | PASS (LUSV described only as "up to 300 feet / 2,000 tons"; no 200 ft or VLS count) |
| breakingdefense-masc-cancel-2026 | cancellation, marketplace, $2.1B, FY27 | PASS |
| curtin-blair-c-specsheet | 52.42 m, 9.14 m, 13 ft, 30/22/18 kn, 4 x QSK50, 4 x MJP 650, 200 LT, 2 Furuno radars, 98 GT | PASS — but the sheet never names "Nomad" (only "previously owned by the US Navy and was outfitted for autonomous operations"), and its delivery line reads "Riley Claire, June 2014; Mason G, September 2014" |
| navtech-leidos-overlord | Mariner 205 ft, Sea Hunter 132 ft, Seahawk 135 ft | PASS |
| taskpurpose-ghost-fleet-2022 | crew of six, RIMPAC 2022, Mariner christening | PASS |
| wiki-ghost-fleet-overlord | crew six, Nomad sold $2.11M, Vanguard launched 15 Jan 2024 not delivered | PASS |
| wiki-lusv | 3,500 nmi, 300 ft, 2,000 t, ~$250M | PASS for the concept; **FAIL** as support for the Overlord prototype range it is attached to |
| wiki-sea-hunter | 135/145 tons, 132 ft, 27 kn, 10,000 nmi at 12 kn | PASS |
| twz-usv-355-2020 | Sea Hunter displacement; LUSV 1,000-2,000 t | PARTIAL — says "around 145 tons" (no standard/full split) and only "2,000-ton" for LUSV |
| wiki-mk41-vls | Mk 70 Mod 1 "containerized four-cell launcher" | PASS |
| gao-22-104567 | evaluation criteria, progress measurement, cost estimate | PASS |
| twz-ghost-fleet-ends-2022 / twz-ghost-fleet-two-more-2021 | SM-6 video Sept 2021, SURFDEVRON One, "over 4,000 miles", 98 % | PASS; neither states the "about $370 million over three years" cost quoted in the LUSV notes, and none of the other cited pages I opened does either |

Could not be opened (HTTP 403 to the fetcher; not counted as failures, but unverified): `navy-factfile-take`, `navy-factfile-tao`, `navy-factfile-taoe`, `navy-pr-sojourner-truth`, `usni-msc-sideline-2024`, `usni-lucy-stone-2025`, `usni-tao206-rename-2025`, `usni-inactivations-2026`, `usni-truxtun-supply-collision`, `usni-arctic-red-sea-2025`, `usni-masc-cancel-2026`, `heritage-tidalwave-unrep`. Datums that rest solely on these: T-AKE `refrigerated_stores_t` 1,716 t and the "Crew: 53 Civilian" and "63 percent more cargo" statements (navy-factfile-take); the three Kaisers named for FY2026 inactivation (corroborated indirectly by Wikipedia hull statuses); Arctic's Red Sea deployment dates; the Heritage "one of four fully operational" claim.

## Findings

### Major

1. **US_TAKE_LEWISCLARK `logistics.dry_cargo_volume_m3` and `dry_cargo_t` — disagreement hidden, confidence overstated.** The file gives 39,300 m3 (1,388,000 cu ft) and 6,675 t, both "high", no min/max. The Navy-derived characteristics repeated on the individual ship pages — including `wiki-usns-washington-chambers`, which the file already cites for displacement — give "Max dry cargo weight 5,910 long tons (6,000 t)" and "Max dry cargo volume 783,000 cu ft (22,200 m3)". The 1,388,000 cu ft figure comes from a 2004 pre-delivery fact file. Correction: `dry_cargo_volume_m3` min 22,200 / max 39,300, confidence medium, note both; `dry_cargo_t` min 6,005 / max 6,675, confidence medium. Evidence: https://en.wikipedia.org/wiki/USNS_Washington_Chambers , https://en.wikipedia.org/wiki/USNS_Lewis_and_Clark

2. **US_USV_LUSV `performance.range_nm` = 3,500 — no basis for the modelled vessel.** The file's own note says no range is published for the Overlord prototypes; 3,500 nmi is Wikipedia's figure for the never-built 300 ft / 2,000 t LUSV concept and 2,500 nmi is a MASC requirement. Under SCHEMA "never guess" this must be `value: null`, with the concept and requirement figures kept in the note or under `programme_reference`. If a derived figure is wanted it should be labelled as derived: the ex-Nomad owner's sheet gives 6,700 gal ship's fuel plus 54,700 gal rig (cargo) fuel and 200 gph at 18 kn economical, i.e. roughly 600 nm on ship's tanks alone and about 5,500 nm if all cargo fuel is burned. Evidence: https://en.wikipedia.org/wiki/Large_Unmanned_Surface_Vehicle , https://curtinmaritime.com/fleet/blair-c/

3. **US_USV_LUSV `vls.cells` max = 32 — bound belongs to a ship that does not exist.** Value 4 (one Mk 70) is right for the single demonstrated configuration, but min/max in the schema express disagreement about the same thing; 32 is the upper requirement of the cancelled LUSV programme of record and no Overlord hull has carried anything like it. A consumer that samples the range would arm a 52-62 m supply boat with a destroyer-size battery. Correction: max 4 (or at most 8-16 with an explicit "deck-space inference" note), and leave 16-32 only under `programme_reference.lusv_programme_of_record.vls_cells`, where it already is. Evidence: https://www.everycrsreport.com/files/2025-03-25_R45757_1887273494ed22327286d364f244e12fc3434b7e.html

### Minor

4. **US_TAO_LEWIS `status.in_service` cites `crs-r43546`, which says four.** The CRS report (12 Jan 2026) states four ships in service as of December 2024; the count of six is supported by Wikipedia and (unverified, 403) the Navy press release. Remove CRS from this datum's sources or restrict it to the note. Evidence: https://www.everycrsreport.com/reports/R43546.html

5. **US_TAO_LEWIS status note: "reached initial operational capability only in March 2025 (CRS citing GAO)".** CRS quotes GAO that the programme "expects this delay to push planned initial operational capability from February 2024 to March 2025"; neither confirms IOC was declared. Reword as planned/expected. Evidence: https://www.everycrsreport.com/reports/R43546.html

6. **US_TAO_LEWIS `crew` = 125, no range.** The lead-ship article gives "99 civilian mariners (CIVMARS)"; 125 is the class-page "total" (accommodation). Add min 99 / max 125 and a note. Evidence: https://en.wikipedia.org/wiki/USNS_John_Lewis

7. **US_TAOE_SUPPLY `logistics.cargo_fuel_bbl` — note arithmetic wrong, "high" overstated.** The note says ">177,000 barrels (1,965,600 gal DFM + 2,620,800 gal JP-5 per FAS, with further convertible tankage)". Those two tanks total 109,200 bbl; adding the 1,965,600 gal convertible tank gives exactly 156,000 bbl — i.e. the detailed tankage supports the 156,000 figure, and the 177,000 headline is not reconciled by any source. Keep the range, drop to medium, fix the note. Evidence: https://man.fas.org/dod-101/sys/ship/aoe-6.htm

8. **US_TAOE_SUPPLY `logistics.ammunition_t` unit.** Stored as 2,150 "t"; Wikipedia states "2,150 short tons (1,950 t)" and the specification lists give 1,800 long tons (1,829 t). In metric tonnes the range is about 1,830-1,950. Evidence: https://en.wikipedia.org/wiki/Supply-class_fast_combat_support_ship

9. **US_TAOE_SUPPLY `logistics.dry_stores_t` = 500 with no range.** Naval Technology's body text gives "250t of general cargo" and a "400t refrigerated cargo hold" against the sidebar's 500 t / 250 t; the refrigerated datum records its range, the dry-stores datum does not. Evidence: https://www.naval-technology.com/?p=3726

10. **US_TAOE_SUPPLY notes: "the destroyer needed a $183 million depot repair".** The $183.2M NASSCO-Norfolk contract is a maintenance, modernisation and repair availability that the cited article says is not limited to collision damage. Reword. Evidence: https://armyrecognition.com/news/navy-news/2026/us-navy-awards-183-million-contract-to-repair-uss-truxtun-destroyer-after-collision-in-the-caribbean

11. **US_TAKE_LEWISCLARK status/fleets: reduced operating status of the two prepositioning hulls not mentioned.** Wikipedia's Military Sealift Command article says "Two Dry Cargo/Ammunition Ships (T-AKE) are included in the [Strategic Sealift] program in a Reduced Operational Status (ROS)". The file says only that T-AKE 1 and 2 are assigned to prepositioning squadrons. Add the ROS caveat (single C-grade source; could not check MSC's own inventory, 403). Evidence: https://en.wikipedia.org/wiki/Military_Sealift_Command

12. **US_TAKE_LEWISCLARK / US_TAO_LEWIS: "T-AKEs/oilers were among the ship types named" in the 17-ship lay-up plan.** The Breaking Defense source says the MSC commander declined to name vessels or types; the claim rests only on the USNI article, which I could not open. Keep, but cite USNI alone for it. Also, the file was generated in December 2026 yet says nothing about what was actually laid up by the end-2026 deadline; that outcome should be researched. Evidence: https://breakingdefense.com/2024/11/navy-to-sideline-support-ships-re-assign-mariner-crews-amid-worsening-workforce-shortages/

13. **Inconsistent `fire_control.area_sam_channels`.** T-AKE stores 0 (high); T-AO and T-AOE store null for the identical situation (no missile system). All three should be 0 — it is a known zero, not a missing figure. Likewise `cruise_speed_kn` is 20 for T-AKE (restating design speed) but null for T-AO with the same rationale; pick one treatment. Evidence: https://www.naval-technology.com/projects/lewisandclarke/

14. **Dangling ids.** `US_GUN_M2_50CAL` and `US_RADAR_NAV_COMMERCIAL` are not in roster.json and are not defined in any other `us/*.json` file. Either add entries or drop the references. `US_RADAR_SPS67` is listed on the T-AOE with count 1 although the file itself says retention after MSC transfer is unknown. Evidence: https://man.fas.org/dod-101/sys/ship/aoe-6.htm

15. **US_USV_LUSV: Nomad = Blair C is an inference the spec sheet does not make.** The Curtin sheet says only that the vessel was "previously owned by the US Navy and was outfitted for autonomous operations", and its documentation line lists two names ("Riley Claire, June 2014; Mason G, September 2014"). The Nomad link comes from Wikipedia alone; the sale is described there as "$2.11 million" with a GSA listing dated January 2024. Already low confidence — say so explicitly in the note and cite `wiki-ghost-fleet-overlord` for the identification. Evidence: https://curtinmaritime.com/wp-content/uploads/Curtin_Maritime_Fleet-Blair-C-Crew-Boat-FSV-DP-2-Spec-Sheet-2-Page-2025.pdf

16. **US_USV_LUSV notes: "about $370 million over three years" for Ghost Fleet Overlord is unsupported** by any cited source I could open (CRS R45757 both versions, three TWZ pieces, Task & Purpose, Wikipedia). Cite it or remove it. Evidence: https://www.twz.com/43874/pentagons-ghost-fleet-program-ends-its-four-unmanned-ships-will-be-transferred-to-the-navy

17. **US_USV_LUSV `status.in_service` — Vanguard status stale.** The only statement found is Wikipedia's "launched on January 15, 2024 but not yet delivered", sourced to a September 2024 page; nearly three years after launch this needs a current source. The file's min 2 / max 3, low, estimate=true is honest, so this is a research gap rather than an error. Evidence: https://en.wikipedia.org/wiki/Ghost_Fleet_Overlord

18. **US_USV_LUSV `related_medium_usv.displacement_full_t` note "135 tons standard, 145 tons full load"** is attributed to TWZ and Wikipedia; TWZ says only "around 145 tons". The split is Wikipedia-only, so medium is generous (C-only would be low). Evidence: https://www.twz.com/31574/white-house-asks-navy-to-include-new-unmanned-vessels-in-its-ambitious-355-ship-fleet-plan

19. **US_TAOE_SUPPLY: primary Navy fact file listed but used for no datum.** `navy-factfile-taoe` appears in the entry sources yet every datum rests on FAS (as-built, 1990s), Naval Technology and Wikipedia. I could not open it either (403); if the researcher did, its figures should be the lead citation; if not, it should not be listed. Evidence: https://www.navy.mil/Resources/Fact-Files/Display-FactFiles/Article/2174658/fast-combat-support-ships-t-aoe/

### Observations, no change required

- USNS Cesar Chavez (T-AKE 14) is still so named, but on 19 March 2026 a Pentagon spokesperson answered a congressional renaming request with "We are on it" — watch item. https://en.wikipedia.org/wiki/USNS_Cesar_Chavez
- NASSCO's T-AO page still lists T-AO 206 as Harvey Milk; the file's renamed entry is correct. https://nassco.com/products/government-new-construction/t-ao/
- John Lewis: file says delivered 26 July 2022; Wikipedia gives in service 27 July 2022. Immaterial.

## Resolution

Resolved 2026-12-08. Research note: WebSearch reported its budget was used up on every call, so all checking was done with WebFetch on pages I chose: Wikipedia USNS Washington Chambers, USNS John Lewis, Supply-class, Military Sealift Command, Ghost Fleet Overlord and Large Unmanned Surface Vehicle; FAS AOE-6; Naval Technology Supply class; CRS R43546; Breaking Defense (Nov 2024); Army Recognition (Truxtun); TWZ (Ghost Fleet ends, 2022). Validator after the fixes: `1 file(s), 4 entries, 83 datums — 0 error(s), 0 warning(s)`.

1. **T-AKE dry cargo weight and volume.** Recorded as a range. I confirmed that the Washington Chambers infobox gives 5,910 LT (6,000 t) and 783,000 cu ft (22,200 m3). `dry_cargo_t` is now 6,675 (min 6,005, max 6,675) and `dry_cargo_volume_m3` is 39,300 (min 22,200, max 39,300). Both are now medium confidence, cite the ship page, and have a note explaining the disagreement. The 18,000 bbl figure from the same infobox is now mentioned in the cargo-fuel note.
2. **LUSV `range_nm`.** Accepted. The value is now null (low confidence, estimate, no sources). The note keeps the 3,500 nmi concept figure and the 2,500 nm MASC requirement and says they do not apply to the Overlord hulls. I recorded no derived figure.
3. **LUSV `vls.cells` max of 32.** Accepted. The max is now 4 and the CRS source is no longer cited for this datum. The 16-32 figure stays only under `programme_reference`, and the 8/16-cell MASC figures are kept in the note as inference.
4. **T-AO `in_service` citing CRS.** Accepted. CRS really does say "four were in service as of December 2024". I removed it from this datum's sources and the note now explains why.
5. **T-AO IOC wording.** Accepted. CRS says only that the programme "expects" IOC to move to March 2025. The note now says IOC was planned for March 2025 and that it is not known whether IOC was declared.
6. **T-AO crew.** Accepted. I confirmed that the USNS John Lewis page gives "99 civilian mariners (CIVMARS)". The datum now has min 99 / max 125, cites the new source `wiki-usns-john-lewis`, and keeps low confidence.
7. **T-AOE cargo fuel.** Accepted, and I went further than the judge asked. The FAS itemised tankage (DFM + JP-5 + convertible tanks = 6,552,000 gal) comes to exactly 156,000 bbl, which matches Naval Technology's text. The value is now 156,000 with max 177,000 (the headline figure), medium confidence, and the arithmetic is in the note.
8. **T-AOE ammunition unit.** Accepted. The value is now 1,950 metric tonnes (Wikipedia: 2,150 short tons). The range is 1,829 t (FAS spec, 1,800 LT) to 2,150 (the unspecified "tons" figure in the FAS introduction and the Naval Technology spec list). The note gives the units.
9. **T-AOE dry stores.** Recorded as a range, 250-500 t. Naval Technology's text gives "250t of general cargo"; the FAS introduction and the Naval Technology spec list give 500 t.
10. **Truxtun $183M.** Accepted. Army Recognition confirms the scope is "not limited to collision damage". The note was reworded to describe a maintenance, modernisation and repair availability.
11. **T-AKE Reduced Operational Status.** Accepted. I added the ROS caveat to the `in_service` note and to `fleets`, and added the source `wiki-msc` (Wikipedia Military Sealift Command, C-grade).
12. **Lay-up ship types.** Accepted. Breaking Defense confirms the MSC commander "declined to name specific vessels". The T-AKE and T-AO notes now credit the ship types to USNI only (seen as a search extract, not re-verified) and say the end-2026 outcome was not established. Not done: researching the actual end-2026 lay-ups was not possible without search, and USNI and navy.mil return 403. This remains a gap.
13. **Inconsistent `area_sam_channels` / `cruise_speed_kn`.**
    - `area_sam_channels`: accepted. T-AO and T-AOE are now a known 0 (high confidence). T-AO cites the Wikipedia class page and NASSCO; T-AOE cites USNS Bridge (weapons removed) and FAS.
    - `cruise_speed_kn`: rejected, with reason. The two cases differ. The T-AKE range is published at 20 kn, so 20 kn is a sourced speed for that range. The T-AO range is published without a speed, so null is correct there. The T-AKE note now says this explicitly.
14. **Dangling ids.**
    - `US_GUN_M2_50CAL`: accepted. I removed the armament entries and moved the machine-gun description into each `fire_control.note`. This matches the other US surface files, which carry .50-cal guns in notes.
    - `US_RADAR_NAV_COMMERCIAL`: kept, flagged "Id coined here". SCHEMA section 7 allows coining ids that follow the pattern, and `us/platforms.submarines.1.json` already does this. A sensors.json entry is still needed, but that is outside this file's scope.
    - `US_RADAR_SPS67` on the T-AOE: accepted. I removed it from sensors because retention after the MSC transfer is unknown, and moved the fact to the as-built note.
15. **Nomad = Blair C.** Accepted. The hull-name note, the source-record note and the `in_service` note now say that the identification rests on Wikipedia and that the spec sheet does not name Nomad. `wiki-ghost-fleet-overlord` is now cited on the length, beam and draft datums. I also removed the unsupported "ex-Riley Claire (Swiftships, 2014)" wording.
16. **"$370 million" Ghost Fleet cost.** Accepted. I could not find this figure in the Ghost Fleet Overlord article, the LUSV article or TWZ (2022), so I removed it. I replaced it with TWZ's statement that the Navy received the ships "free of charge" because SCO funded the programme.
17. **Vanguard status stale.** No change to the figure; I recorded this as a research gap. Without search I could not find a newer source. The value of 3 (min 2), low confidence, estimate, stays. The note now says the only statement found is the 2024 "not yet delivered". I removed `curtin-blair-c-specsheet` from this datum's sources because it does not support the count.
18. **Sea Hunter standard/full split.** Accepted. Confidence is now low, and the note credits the split to Wikipedia only (TWZ: "around 145 tons").
19. **`navy-factfile-taoe` unused.** Accepted. I removed it from the T-AOE entry sources and from the file's source list, because no datum used it and it could not be opened.
