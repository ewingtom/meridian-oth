# Judge report: us/platforms.surface.1.json

Audited 2026-12-08 by an independent judge. The validator reported 0 errors and 0 warnings (7 entries, 153 datums: 36 high, 63 medium, 54 low; 41 estimates; 34 null).

**Web access note:** the shared WebSearch budget was already used up when this audit started, so no searches were run. All checks below used WebFetch on pages chosen directly: Wikipedia class and ship articles, FAS MAN, Naval Technology, Seaforces, Destroyer History, CRS (EveryCRSReport mirror), Stars and Stripes, Breaking Defense, Defense News and The War Zone. navy.mil, navsea.navy.mil and news.usni.org returned HTTP 403, so citations to those sites could not be checked.

## Verdict

This file is accurate. Every simulation-critical number I could check matches open sources:
- VLS cells (122 / 90 / 96) and their splits
- SPG-62 illuminator counts (4 on the cruisers, 3 on the destroyers)
- carrier and amphibious self-defence fits (ESSM, RAM, Phalanx, Mk 38)
- catapult and elevator counts
- in-service counts at 2026-12-08: Ford 1, Nimitz 10, America 2, Wasp 7, Ticonderoga 5, Burke Flight I/II 28, Burke Flight IIA 46

The status notes for late 2026 also hold up: Lake Erie and Shiloh decommissioned, Nimitz extended to March 2027, Ford's 326-day deployment and the laundry fire, and Tripoli's CENTCOM deployment.

The one material problem is a gap. Neither the cruiser nor the destroyer entries list the ship-launched anti-ship missiles now in service in Mk 41 cells: Maritime Strike Tomahawk (US_ASM_MST) and SM-6 in anti-surface mode (US_ASM_SM6). Both ids are already in the roster. As written, the Flight IIA entry has no anti-ship missile at all. The other problems are small: a few range values (Wasp Phalanx and Mk 38 counts against the variant modelled), some calibration choices, a sensor-id mismatch, and carrier delivery dates that newer sources now put later.

Score: 8.5/10.

## Independent figure checks

| Entry | Field | File value | Judge value | Source | Result |
|---|---|---|---|---|---|
| US_CVN_FORD | in_service | 1 | 1 (CVN-78 only) | https://www.everycrsreport.com/reports/RS20643.html | agree |
| US_CVN_FORD | building_or_planned (79/80/81 delivery) | 3; Mar 2027 / Jul 2030 / Feb 2032 | CRS Dec 2025 gives Mar 2027 / Jul 2030 / Feb 2032; Wikipedia now gives 2027 / 2031 / 2034 | https://www.everycrsreport.com/reports/RS20643.html ; https://en.wikipedia.org/wiki/Gerald_R._Ford-class_aircraft_carrier | agree with CRS (minor: newer dates not recorded) |
| US_CVN_FORD | ESSM / RAM / Phalanx / Mk 38 | 2x8 / 2x21 / 3 / 4 | 2 Mk 29 x 8, 2 Mk 49 x 21, 3 Phalanx, 4 Mk 38 | https://en.wikipedia.org/wiki/USS_Gerald_R._Ford | agree |
| US_CVN_FORD | catapults / elevators / aircraft | 4 / 3 / 75 (to 90) | 4 EMALS / 3 / up to 90 | https://www.naval-technology.com/projects/gerald-r-ford-class/ | agree |
| US_CVN_FORD | sorties per day, sustained / surge | 160 / 270 (min 220) | 160 / 270 (Wikipedia); 160 / 220 (Naval Technology) | https://en.wikipedia.org/wiki/Gerald_R._Ford-class_aircraft_carrier | agree |
| US_CVN_FORD | length / draft / height basis | 337 / 12 / 64 (derived) | 1,106 ft (337 m); 39 ft (12 m); height 250 ft (76 m) | https://en.wikipedia.org/wiki/USS_Gerald_R._Ford | agree |
| US_CVN_FORD | deployment / fire / maintenance | returned 16 May 2026 after 326 days; fire damage | 24 Jun 2025 to 16 May 2026, 326 days; laundry fire 12 Mar 2026; extended maintenance | https://en.wikipedia.org/wiki/USS_Gerald_R._Ford | agree |
| US_CVN_NIMITZ | in_service | 10 | 10 active; Nimitz extended to Mar 2027 | https://breakingdefense.com/2026/03/aircraft-carrier-nimitz-gets-service-life-extension-wont-be-decommissioned-until-2027/ | agree |
| US_CVN_NIMITZ | length / flight-deck width / beam | 332.8 / 76.8 / 40.8 | 332.85 / 76.8 / 40.84 | https://man.fas.org/dod-101/sys/ship/cvn-68.htm | agree |
| US_CVN_NIMITZ | displacement | 100,000 (97,000 to 104,600) | 100,000 to 104,600 LT (Wikipedia); 97,000 (FAS); 102,000 for CVN-72 to 76 (Naval Technology) | https://en.wikipedia.org/wiki/Nimitz-class_aircraft_carrier | agree |
| US_CVN_NIMITZ | Phalanx mounts | 3 (2 to 4) | 3 to 4 (class article); 2 (USS Nimitz); 4 (Naval Technology) | https://en.wikipedia.org/wiki/Nimitz-class_aircraft_carrier | agree |
| US_CVN_NIMITZ | catapults / elevators / capacity | 4 / 4 / 85 | 4 / 4 / 85 | https://man.fas.org/dod-101/sys/ship/cvn-68.htm | agree |
| US_CVN_NIMITZ | Mk 91 directors | 4 (3 to 4) | FAS 3; Wikipedia 4 | https://man.fas.org/dod-101/sys/ship/cvn-68.htm | agree |
| US_CVN_NIMITZ | homeport / Norfolk arrival | arrived 9 Jul 2026 | 9 Jul 2026 | https://en.wikipedia.org/wiki/USS_Nimitz | agree |
| US_LHA_AMERICA | displacement / length / crew / troops | 45,693 t / 257.2 / 1,059 / 1,687 | 44,971 LT (45,693 t) / 257 m / 65+994 / 1,687 | https://en.wikipedia.org/wiki/America-class_amphibious_assault_ship | agree |
| US_LHA_AMERICA | ESSM / RAM / Phalanx / Mk 38 | 2 / 2 / 2 / 3 | 2 / 2 / 2 / 3 | https://en.wikipedia.org/wiki/America-class_amphibious_assault_ship | agree |
| US_LHA_AMERICA | range | 9,500 nm (low) | Naval Technology: "9,500 miles" | https://www.naval-technology.com/projects/americaclassamphibio/ | agree (correctly low) |
| US_LHA_AMERICA | LHA-8 delivery | about Jul 2027 | Jul 2027 | https://en.wikipedia.org/wiki/America-class_amphibious_assault_ship | agree |
| US_LHA_AMERICA | Tripoli CENTCOM, 28 Mar 2026, about 20 F-35B | as stated | as stated | https://en.wikipedia.org/wiki/USS_Tripoli_(LHA-7) | agree |
| US_LHD_WASP | in_service | 7 | 7 (LHD-6 lost 2020) | https://en.wikipedia.org/wiki/Wasp-class_amphibious_assault_ship | agree |
| US_LHD_WASP | displacement / draft / speed / range | 41,150 t / 8.1 / 22 / 9,500 nm at 18 kn | 40,500 LT (41,150 t) / 8.1 / 22 / 9,500 at 18 | https://en.wikipedia.org/wiki/Wasp-class_amphibious_assault_ship | agree |
| US_LHD_WASP | Phalanx | 2 (2 to 3) | 3 on LHD-1 to 4; 2 on LHD-5 to 8; FAS 3 | https://en.wikipedia.org/wiki/Wasp-class_amphibious_assault_ship | partial (see finding) |
| US_LHD_WASP | Mk 38 | 3 (3 to 4) | 4 on early ships; 3 on LHD-5 to 8 | https://en.wikipedia.org/wiki/Wasp-class_amphibious_assault_ship | partial |
| US_LHD_WASP | LCAC | 3 | 3 | https://man.fas.org/dod-101/sys/ship/lhd-1.htm | agree |
| US_LHD_WASP | point-defence missile | ESSM 2x8 | "RIM-7 Sea Sparrow" (Wikipedia); "NATO Sea Sparrow" (FAS) | https://en.wikipedia.org/wiki/Wasp-class_amphibious_assault_ship | weapon id not supported by cited sources |
| US_CG_TICONDEROGA | in_service | 5 | 5 (CG-59, 62, 64, 65, 71) | https://www.stripes.com/branches/navy/2026-10-01/ticonderoga-guided-missile-cruisers-23030609.html ; https://en.wikipedia.org/wiki/Ticonderoga-class_cruiser | agree |
| US_CG_TICONDEROGA | VLS cells | 122 (61+61) | 122 | https://www.twz.com/sea/full-retirement-of-ticonderoga-cruisers-on-hold-trio-to-remain-in-service-into-2029 | agree |
| US_CG_TICONDEROGA | illuminators | 4 | 4 SPG-62 | https://man.fas.org/dod-101/sys/ship/cg-47.htm ; https://www.naval-technology.com/projects/ticonderoga/ | agree |
| US_CG_TICONDEROGA | Harpoon / Mk 45 / Phalanx / tubes | 8 / 2 / 2 / 2x3 | 8 / 2 / 2 / 2x3 | https://en.wikipedia.org/wiki/Ticonderoga-class_cruiser | agree |
| US_CG_TICONDEROGA | speed / range / displacement | 32.5 / 6,000 nm at 20 kn / 9,800 t | 32.5 / 6,000 at 20 / 9,600 LT (9,800 t) | https://en.wikipedia.org/wiki/Ticonderoga-class_cruiser | agree |
| US_CG_TICONDEROGA | trio extended to 2029 | CG-64, 65, 71 | Gettysburg, Chosin, Cape St. George | https://www.twz.com/sea/full-retirement-of-ticonderoga-cruisers-on-hold-trio-to-remain-in-service-into-2029 | agree |
| US_DDG_BURKE_I | in_service | 28 | 21 Flight I + 7 Flight II, all active | https://en.wikipedia.org/wiki/List_of_Arleigh_Burke-class_destroyers | agree |
| US_DDG_BURKE_I | VLS | 90 (29+61) | 90 (29+61) | https://www.twz.com/sea/full-retirement-of-ticonderoga-cruisers-on-hold-trio-to-remain-in-service-into-2029 ; https://man.fas.org/dod-101/sys/ship/ddg-51.htm | agree |
| US_DDG_BURKE_I | illuminators | 3 | 3 SPG-62 | https://www.naval-technology.com/projects/burke/ | agree |
| US_DDG_BURKE_I | Phalanx / SeaRAM hulls / NSM on DDG-62 | 2 / 51, 64, 71, 75, 78 / 8 | 2 / same five / 8 NSM, Harpoon removed | https://en.wikipedia.org/wiki/Arleigh_Burke-class_destroyer | agree |
| US_DDG_BURKE_I | displacement / speed / range | 8,430 t / 31 / 4,400 nm (to 4,890) | 8,300 LT; 31 kn; 4,400 at 20 kn; DHF 4,890 at 20 kn | https://man.fas.org/dod-101/sys/ship/ddg-51.htm ; https://destroyerhistory.org/arleighburkeclass/flighti/ | agree |
| US_DDG_BURKE_I | Baseline 9 Flight I ships | DDG-51, 52, 53, 57, 61, 65, 69 | same | https://en.wikipedia.org/wiki/Arleigh_Burke-class_destroyer | agree |
| US_DDG_BURKE_IIA | in_service / planned | 46 / 1 (DDG-127) | DDG-79 to 124 active (DDG-124 commissioned 11 Apr 2026); DDG-127 delivered, commissioning 2027; CRS: 47 Flight IIA in total | https://en.wikipedia.org/wiki/List_of_Arleigh_Burke-class_destroyers ; https://www.everycrsreport.com/reports/RL32109.html | agree |
| US_DDG_BURKE_IIA | VLS | 96 (32+64) | 96 | https://www.twz.com/sea/full-retirement-of-ticonderoga-cruisers-on-hold-trio-to-remain-in-service-into-2029 | agree |
| US_DDG_BURKE_IIA | Phalanx | 1 | 2 on DDG-79 to 84; 1 from DDG-85 | https://en.wikipedia.org/wiki/Arleigh_Burke-class_destroyer | agree for the DDG-91+ variant modelled |
| US_DDG_BURKE_IIA | displacement | 9,650 t | 9,500 LT (9,700 t) Wikipedia; 9,496 LT (9,650 t) Seaforces; 9,192 to 9,217 FAS | https://www.seaforces.org/usnships/ddg/Arleigh-Burke-class.htm | agree |
| US_DDG_BURKE_IIA | SPY-1D(V) from DDG-91; SPQ-9B from DDG-119; MFTA from DDG-113 | as stated | as stated | https://en.wikipedia.org/wiki/Arleigh_Burke-class_destroyer | agree |
| US_DDG_BURKE_IIA | anti-ship missile fit | none (no Harpoon; VLS list has no anti-ship round) | Block Va MST to be "operational on destroyers by the end of September" 2025 | https://en.wikipedia.org/wiki/Tomahawk_(missile) | disagree (gap) |

## Citation audit

| Datum | Cited source | Result |
|---|---|---|
| Tico vls.cells 122 | twz-tico-extension-2024 | Supported: "Each Ticonderoga has 122 Mk 41 VLS cells." |
| Burke I/IIA vls.cells 90/96 | twz-tico-extension-2024, fas-ddg51 | Supported by both |
| Tico area_sam_channels 4 | fas-cg47, navaltech-ticonderoga | Supported: 4 SPG-62 in both. FAS's "127 VLS cells" is correctly called an error |
| Burke area_sam_channels 3 | navaltech-burke | Supported: "three Raytheon AN/SPG-62" |
| Tico in_service 5 | stripes-tico-decom-2026 | Supported (5 remain; names come from Wikipedia) |
| Robert Smalls note | stripes-robert-smalls-2026 | Supported: left Yokosuka for San Diego; decommission before the end of FY |
| Nimitz extension | breakingdefense-nimitz-2027 | Supported: March 2027 |
| Ford building_or_planned dates | crs-rs20643 | Supported (CRS Dec 2025) |
| Ford sorties 160 / Nimitz 140 | navaltech-ford-class | Supported; Naval Technology gives a 220 surge, which the file records as min |
| Nimitz SSDS Mk 2 ships, capacity 82, SPQ-9B for all ten | navaltech-nimitz | Supported |
| America range 9,500 | navaltech-america | Supported, though the page says "miles"; noted in the file |
| Burke I range 4,890 | destroyerhistory-burke-flighti | Supported (the page calls it endurance) |
| Burke IIA displacement 9,650 t / crew 323 | seaforces-burke | Supported |
| Wasp LCAC 3, SLQ-32(V)3, SPS-49(V)7 | fas-lhd1 | Supported |
| Wasp ESSM | fas-lhd1, wiki-wasp-class | NOT supported: both say Sea Sparrow (RIM-7 / NATO Sea Sparrow) |
| Wasp Phalanx = 2 | fas-lhd1 among the sources | FAS says 3 mounts; supported only as the max of the range |
| Tico Mk 38 x2 | wiki-ticonderoga-class, seaforces-ticonderoga | Weak: the Wikipedia infobox lists no Mk 38; Seaforces lists "two Mk-38 machine gun systems" without calibre. Low confidence is right |
| Baseline 9 simultaneous BMD/AAW ("CRS notes") | CRS | Supported by RL33745 (Jan 2026), not RL32109 |
| Burke I length (navy-ff-ddg51); crew about 314 (navsea-ddg51-factsheet); USNI fleet trackers | navy.mil, navsea, usni | Not checkable: HTTP 403 |

## Findings

1. **Major (completeness): anti-ship missiles missing from the cruiser and destroyer VLS lists.** US_CG_TICONDEROGA, US_DDG_BURKE_I and US_DDG_BURKE_IIA list TLAM, SM-2, SM-3, SM-6, ESSM and VLA as compatible, but not Maritime Strike Tomahawk (US_ASM_MST) or SM-6 in anti-surface mode (US_ASM_SM6), although both ids are in the roster. Wikipedia's Tomahawk article quotes the Navy saying MST "would be operational on destroyers by the end of September" 2025. The Flight IIA entry carries no Harpoon, so a simulation using this file would give 46 destroyers no ship-launched anti-ship missile.
   - Fix: add US_ASM_MST and US_ASM_SM6 to vls.compatible and to the armament lists, with notes.
   - Source: https://en.wikipedia.org/wiki/Tomahawk_(missile)
2. **Minor (weapon id): US_LHD_WASP lists US_SAM_ESSM with 16 rounds, confidence medium.** The cited sources say RIM-7 / NATO Sea Sparrow, and the entry's own fire_control note says ESSM is not confirmed. Either cite a source for ESSM integration on the LHDs, or model RIM-7P and lower the confidence to low.
   - Sources: https://en.wikipedia.org/wiki/Wasp-class_amphibious_assault_ship ; https://man.fas.org/dod-101/sys/ship/lhd-1.htm
3. **Minor (variant mismatch): US_LHD_WASP Phalanx value 2 and Mk 38 value 3** are the LHD-5 to 8 fits. LHD-1 to 4 carry 3 Phalanx and 4 Mk 38, and the variant modelled is "LHD-1 to 7". Either state which hulls the values apply to, or use 3 and 4 for the early ships.
   - Source: https://en.wikipedia.org/wiki/Wasp-class_amphibious_assault_ship
4. **Minor (stale / disagreement): Ford-class future delivery dates.** The file gives CVN-80 in July 2030 and CVN-81 in February 2032 (CRS, Dec 2025). Wikipedia now gives about 2031 and 2034, the latter "after a two-year delay". Record the later dates as a range in the note.
   - Source: https://en.wikipedia.org/wiki/Gerald_R._Ford-class_aircraft_carrier
5. **Minor (sensor id): US_CG_TICONDEROGA uses sensor_id US_RADAR_SPS67** for a radar its own note identifies as AN/SPS-73 (Wikipedia and Seaforces). The id does not match the system.
   - Source: https://en.wikipedia.org/wiki/Ticonderoga-class_cruiser
6. **Minor (calibration): US_CVN_FORD sorties_per_day_sustained 160** is a design goal, not an analyst estimate, and DOT&E calls it unrealistic. Medium confidence with estimate=true is generous; low, with a 120 to 160 range, would be more honest.
   - Source: https://en.wikipedia.org/wiki/Gerald_R._Ford-class_aircraft_carrier
7. **Minor (units): Ford and Nimitz displacement_full_t = 100,000 "t"** while the sources give long tons; 100,000 LT is about 101,600 t. The notes say so, but the value is not converted. The other entries do convert (for example Wasp 41,150 t).
8. **Minor (citation): the Baseline 9 statement attributed to "CRS"** is supported by RL33745 (Jan 2026), not RL32109. Make sure the entry cites crs-rl33745 for it.
   - Source: https://www.everycrsreport.com/reports/RL33745.html
9. **Minor (unverifiable citations): navy-ff-ddg51, navy-ff-cvn, navsea-ddg51-factsheet and the USNI fleet trackers** returned 403 and could not be checked. The figures they support (Burke length 153.9 m, crew about 314) agree with FAS and Wikipedia, so this is not an error.

## Confirmed without issue

All VLS counts and splits; illuminator counts; all seven in-service counts; Ticonderoga decommissionings and survivors; Nimitz extension; Ford deployment and fire narrative; Tripoli deployment; America-class weapons, displacement and crew; Burke SeaRAM hulls; NSM on DDG-62; HELIOS on DDG-88; ODIN hulls; SPY-1D(V), SPQ-9B and MFTA hull break-points; Flight IIA sub-group counts (CRS: 47).

## Resolution

Fix pass on 2026-12-08. Before this pass the file had none of these fixes. WebSearch was available and used. navy.mil, allhands.navy.mil, navalnews.com and globalsecurity.org returned HTTP 403, so evidence from those sites was taken only from search-result excerpts or replaced by other pages. The validator now reports 0 errors and 0 warnings (7 entries, 159 datums).

1. **Anti-ship missiles missing from the VLS lists: accepted (partly, for the cruiser).** US_ASM_MST and US_ASM_SM6 are now in `vls.compatible` and in the armament lists (rounds null, as for every other VLS round) of US_DDG_BURKE_I, US_DDG_BURKE_IIA and US_CG_TICONDEROGA. The loadout notes and the Flight IIA limitations note are updated to match.
   - MST evidence: Wikipedia, Tomahawk (missile) says MST would be operational on destroyers by the end of September 2025. Defence Industry Europe (13 Jun 2025) says it would be deployed on Arleigh Burke destroyers by the end of September. Army Recognition (2 Mar 2026) says early operational capability with the surface fleet came in Q4 FY2025 and IOC is planned for FY2027, and gives the Spruance launch of 28 Feb 2026 as an imagery-based assessment only.
   - SM-6 evidence: CSIS Missile Threat covers the 2016 anti-ship mode (DDG-53 sank a target ship) and the small 64 kg warhead.
   - Cruiser caveat: no source names the cruisers as MST platforms. On US_CG_TICONDEROGA the MST line is therefore marked "possible, not confirmed".
   - New source records: wiki-tomahawk-missile, defenceindustryeu-mst-2025, armyrec-mst-spruance-2026, csis-mt-sm6.
2. **Wasp ESSM: rejected the downgrade, fixed the citation.** A US Navy/DVIDS photo caption (22 Feb 2022, new source dvids-essex-essm-2022) shows a RIM-162D (ESSM Block 1) being unloaded from the NATO Sea Sparrow launcher on USS Essex (LHD 2), so ESSM is carried on at least some LHDs. RIM-7P was still being fired in 2018 (Kearsarge, per a Navy news excerpt seen in search results).
   - Kept US_SAM_ESSM at medium confidence and cited the DVIDS photo first.
   - The note now records that the missile mix differs by hull and that RIM-7P is the fallback.
   - The fire_control notes are corrected to match.
3. **Wasp Phalanx and Mk 38 values: accepted.** Wikipedia gives 3 Phalanx and 4 Mk 38 on LHD-1 to 4 and 2 / 3 on LHD-5 to 8. LHD-1 to 4 are four of the six ships in the variant modelled. Values changed to 3 Phalanx (range 2 to 3) and 4 Mk 38 (range 3 to 4). The launcher strings and notes now state the fit per hull.
4. **Ford-class delivery dates: recorded as a range.** Wikipedia (citing USNI News of 8 May 2026) now gives about 2031 for CVN-80 and 2034 for CVN-81; CRS (Dec 2025) gives Jul 2030 and Feb 2032. The note now gives 2030 to 2031 and 2032 to 2034 and says the later dates are the more recent. wiki-ford-class is added to the datum's sources. The count (3) is unchanged.
5. **SPS-67 id on the cruiser: rejected.** The roster defines US_RADAR_SPS67 as "AN/SPS-67(V) / AN/SPS-73", so the id does cover the SPS-73. The note now says so explicitly.
6. **Ford sustained sorties: accepted.** Confidence lowered to low and a 120 to 160 range added. Wikipedia confirms that 160/day is the design goal, that the DOT&E director called the assumptions unrealistic, and that 120/day (Nimitz-like) would be acceptable.
7. **Carrier displacement units: accepted.**
   - Ford: value is now 101,600 t (100,000 long tons converted), range 100,000 to 101,600.
   - Nimitz: value is now 101,600 t, range 98,550 to 106,280 (97,000 to 104,600 long tons converted).
8. **Baseline 9 citation: accepted.** CRS RL33745 (20 Jan 2026) says Baseline 9 "allows a ship to do both air defense and BMD simultaneously". Both Burke fire_control notes now attribute the statement to RL33745, and crs-rl33745 is in both entries' sources.
9. **Uncheckable navy.mil / NAVSEA / USNI citations: no change needed.** As the judge noted, the figures they support agree with FAS and Wikipedia. These sites returned 403 again during this pass.
