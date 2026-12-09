# Judge report: `us/visual.1.json` (US visual reference, 13 entries)

Judge run: 2026-12-08. Validator: `node scripts/navaldb-validate.mjs data/navaldb/us/visual.1.json` gives 0 errors and 0 warnings (13 entries, no datums, as expected for a visual file).

**Web access note:** this run's WebSearch budget was already used up when the audit started (the very first search was refused). All checking below was done with WebFetch on pages I chose: the file's own cited pages, and independent pages such as USS Nimitz, USS Ted Stevens, USS Indianapolis (LCS-17), the Independence-class article, the Battle E article and the raw Burke-class article. Every value in the tables below was read on the page whose URL is given.

## Verdict

This is a careful, well-hedged visual file. It keeps text-sourced claims apart from photo-derived artist guidance in a `sourcing_note` on every entry, and it records conflicts between sources openly (Zumwalt length 600 vs 610 ft, Wasp length 257 vs 253.2 m, America Mk 38 count 2 vs 3, Constellation draft). Almost every load-bearing visual count checked out against independent pages:
- carrier elevator, catapult, radar-face and weapon counts
- the Ticonderoga two-deckhouse array split, VLS 61+61 and four SPG-62s
- the Burke VLS splits, SeaRAM hulls, 5-in/62 from DDG-81, single aft Phalanx from DDG-85, and 37-RMA SPY-6(V)1 faces
- Zumwalt's four 87-in CPS tubes x 3 missiles and 80 PVLS cells
- LCS active-hull counts after Fort Worth's 29 July 2026 decommissioning
- the San Antonio AEM/S mast size and the LPD-28 changes
- the five remaining Ticonderogas
- status dates: Ford's 326-day deployment ending 16 May 2026, CVN-79 delivery March 2027, LHA-8 delivery July 2027

I found no critical errors. The defects are:
- **Two citation failures.** The Burke IIA entry cites The War Zone for the ODIN/Coyote hull lists, the forward-pedestal location and DDG MOD 2.0 hulls DDG-93/95/97. The War Zone articles do not support these: the ODIN/Coyote lists come from Wikipedia, and nothing I opened supports the 93/95/97 list.
- **Stale status.** Ted Stevens (DDG-128) was commissioned on 3 October 2026; the file says she was "at or near commissioning". Kidd's (DDG-100) ODIN unit has been removed according to the 2026 TWZ article the file itself cites.
- **Minor gaps:** the Coyote launcher on DDG-120, the April 2026 Zumwalt fire, MQ-8C on Constellation, and the mast type of the remaining Ticonderogas.

Score: 8.5/10.

## Independently checked figures

| Entry | Field / claim | File value | Value found | Source URL | Result |
|---|---|---|---|---|---|
| US_CVN_FORD | Length / beam WL / deck / height | 337 m / 41 m / 78 m / 76 m | 1,106 ft (337 m); 134 ft (41 m) WL; 256 ft (78 m) deck; 250 ft (76 m) | https://en.wikipedia.org/wiki/USS_Gerald_R._Ford | agree |
| US_CVN_FORD | Island vs Nimitz | 140 ft further aft, 20 ft taller, 3 ft closer to edge, shorter | same | https://en.wikipedia.org/wiki/USS_Gerald_R._Ford | agree |
| US_CVN_FORD | Weapons | 2 Mk 29, 2 Mk 49 RAM, 3 Phalanx, 4 Mk 38, 4 .50 | 2 Mk 29 (8 ESSM), 2 Mk 49 (21 RAM), 3 Phalanx, 4 Mk 38, 4 M2 | https://en.wikipedia.org/wiki/Gerald_R._Ford-class_aircraft_carrier | agree |
| US_CVN_FORD | Dual Band Radar faces | 6 (3 SPY-3 X + 3 SPY-4 S) | 3 X-band + 3 S-band faces | https://en.wikipedia.org/wiki/Gerald_R._Ford-class_aircraft_carrier | agree |
| US_CVN_FORD | Elevators / hangar bays / rearm points / flag bridge / GPS landing aid | 3 / 2 / 18 / lowered / GPS | 3 deck-edge elevators, 2 hangar bays, 18 refuel/rearm stops, flag bridge moved lower, DGPS landing system | https://www.naval-technology.com/projects/gerald-r-ford-class/ | agree |
| US_CVN_FORD | Nimitz hull form; fourth AAG engine not installed | stated | "uses the basic Nimitz-class hull form"; fourth engine designed in, not installed | https://www.everycrsreport.com/reports/RS20643.html | agree |
| US_CVN_FORD | Ford deployment (weathering) | returned May 2026 after 326 days | departed 24 Jun 2025, returned 16 May 2026, 326 days | https://en.wikipedia.org/wiki/USS_Gerald_R._Ford | agree |
| US_CVN_FORD | CVN-79 delivery and radar | March 2027; SPY-6(V)3 + SPQ-9B, SPY-3 still in infobox | March 2027; builder's trials 28 Jan to 5 Feb 2026; SPY-6(V)3, SPY-3, SPQ-9B | https://en.wikipedia.org/wiki/USS_John_F._Kennedy_(CVN-79) ; https://www.everycrsreport.com/reports/RS20643.html | agree |
| US_CVN_FORD | SPY-6(V)3 faces / RMAs | 3 fixed x 9 RMA | (V)3: 3 fixed faces, 9 RMA each | https://en.wikipedia.org/wiki/AN/SPY-6 | agree |
| US_CVN_NIMITZ | LOA / WL / deck / WL beam / draft / angle | 332.8 / 317 / 76.8 / 40.8 / 11.3 m / 9 deg | same | https://en.wikipedia.org/wiki/Nimitz-class_aircraft_carrier | agree |
| US_CVN_NIMITZ | Wires / elevators / catapults | 4 (3 on CVN-76/77) / 4 / 4 steam | same | https://en.wikipedia.org/wiki/Nimitz-class_aircraft_carrier | agree |
| US_CVN_NIMITZ | Mk 29 / Phalanx ranges | 2-3 / 3-4 | 2-3 Mk 29, 3-4 Phalanx, 2 Mk 49 | https://en.wikipedia.org/wiki/Nimitz-class_aircraft_carrier | agree |
| US_CVN_NIMITZ | Island refit, air boss 7 storeys, elevator one starboard near bow cats, 4.5 acres | stated | all stated | https://man.fas.org/dod-101/sys/ship/cvn-68.htm | agree |
| US_CVN_NIMITZ | Hull numbers 68-77 still valid (CVN-68 in service?) | 68-77 | Nimitz still active; service extended to March 2027; arrived at Norfolk 9 Jul 2026 for inactivation | https://en.wikipedia.org/wiki/USS_Nimitz | agree (status note missing, minor) |
| US_LHA_AMERICA | Length / beam / draft / displacement | 257 m / 32 m / 7.9 m / ~45,000 LT | 844 ft / 106 ft / 7.9 m / 44,971 LT | https://en.wikipedia.org/wiki/America-class_amphibious_assault_ship ; https://www.seaforces.org/usnships/lha/America-class.htm | agree |
| US_LHA_AMERICA | Weapons | 2 ESSM, 2 RAM, 2 Phalanx, 2-3 Mk 38, 7 twin .50, 2 Nulka | class article: 3 Mk 38; ship article: 2 x 25 mm; Seaforces: 3 Mk 38; rest agree | https://en.wikipedia.org/wiki/America-class_amphibious_assault_ship ; https://en.wikipedia.org/wiki/USS_America_(LHA-6) | agree (conflict correctly recorded) |
| US_LHA_AMERICA | No well deck on LHA-6/7; LHA-8 well deck, smaller island, SPY-6(V)2, delivery July 2027 | stated | all stated | https://en.wikipedia.org/wiki/USS_Bougainville_(LHA-8) | agree |
| US_LHA_AMERICA | Air wing 12 MV-22/6 F-35B/4 CH-53K/7 AH-1Z-UH-1Y/2 MH-60S; ~20 jets | stated | same | https://en.wikipedia.org/wiki/America-class_amphibious_assault_ship | agree |
| US_LHD_WASP | Length / beam / draft / displacement | ~257 m (253.2 alt) / 31.8 m / 8.1 m / 40,500 LT | 843 ft infobox vs 831 ft text; 104 ft; 27 ft; 40,500 LT | https://en.wikipedia.org/wiki/Wasp-class_amphibious_assault_ship | agree |
| US_LHD_WASP | Phalanx 3 (LHD 1-4) / 2 (5-8); Mk 38 4 / 3 | stated | same | https://en.wikipedia.org/wiki/Wasp-class_amphibious_assault_ship | agree |
| US_LHD_WASP | 9 spots, 2 folding elevators, well deck ~267 x 50 ft, 3 LCAC | stated | 9 spots, 2 elevators folded for Panama, well deck 266 x 50 ft, 3 LCAC | https://en.wikipedia.org/wiki/Wasp-class_amphibious_assault_ship | agree |
| US_LHD_WASP | LHD-6 fire Jul 2020, decommissioned Apr 2021 | stated | fire 12 Jul 2020, decommissioned 15 Apr 2021 | https://en.wikipedia.org/wiki/Wasp-class_amphibious_assault_ship | agree |
| US_CG_TICONDEROGA | Length / beam / draft / displacement | 173 / 16.8 / 10.2 m / 9,600-9,800 t | 567 ft / 55 ft / 34 ft / ~9,600 LT (9,800 t) | https://en.wikipedia.org/wiki/Ticonderoga-class_cruiser | agree |
| US_CG_TICONDEROGA | SPY-1 face split | fwd+stbd forward deckhouse; aft+port aft deckhouse | same | https://en.wikipedia.org/wiki/Ticonderoga-class_cruiser | agree |
| US_CG_TICONDEROGA | VLS / SPG-62 / Phalanx | 61+61 / 4 / 2 | 2 x 61-cell; 4 SPG-62; 2 Phalanx | https://en.wikipedia.org/wiki/Ticonderoga-class_cruiser ; https://www.navysite.de/cg/cg47class.htm | agree |
| US_CG_TICONDEROGA | Ships remaining | 5: CG-59, 62, 64, 65, 71; Shiloh and Lake Erie out Sept 2026; all out by 2029 | same five; Shiloh 30 Sep, Lake Erie 25 Sep 2026; S&S: all retired by 2029 (Wikipedia: by 2030) | https://www.stripes.com/branches/navy/2026-10-01/ticonderoga-guided-missile-cruisers-23030609.html ; https://en.wikipedia.org/wiki/Ticonderoga-class_cruiser | agree |
| US_CG_TICONDEROGA | Masts "early quadripods, later tripods" | stated | Navysite: CG-49 to 51 have "both masts tripods vice quadripods"; type on surviving CG-59+ not stated | https://www.navysite.de/cg/cg47class.htm | partly supported (minor) |
| US_DDG_BURKE_I | LOA / WL / beam / WL beam / displacement | 505 / 466 / 66 / 59 ft / 8,300 LT | same | https://destroyerhistory.org/arleighburkeclass/flighti/ | agree |
| US_DDG_BURKE_I | Aluminium funnels | stated | "aluminium funnels" | https://destroyerhistory.org/arleighburkeclass/flighti/ | agree |
| US_DDG_BURKE_I | SeaRAM hulls (aft slot) | 51, 64, 71, 75, 78 (I/II); 80, 84, 117 (IIA) | the same 8 hulls, "occupying rear CIWS slot" | https://en.wikipedia.org/wiki/Arleigh_Burke-class_destroyer | agree |
| US_DDG_BURKE_I | NSM on Fitzgerald at RIMPAC 2024 | stated | stated | https://en.wikipedia.org/wiki/Naval_Strike_Missile | agree |
| US_DDG_BURKE_IIA | Length / displacement | 155.3 m / ~9,500 LT | 509.5 ft / 9,500 LT (FAS 9,192-9,217 t) | https://en.wikipedia.org/wiki/Arleigh_Burke-class_destroyer ; https://man.fas.org/dod-101/sys/ship/ddg-51.htm | agree |
| US_DDG_BURKE_IIA | Aft arrays raised 8 ft; 96 cells; no Harpoon | stated | same | https://man.fas.org/dod-101/sys/ship/ddg-51.htm | agree |
| US_DDG_BURKE_IIA | 5-in/62 Mod 4 from DDG-81; aft Phalanx only from DDG-85 | stated | same | https://en.wikipedia.org/wiki/Arleigh_Burke-class_destroyer | agree |
| US_DDG_BURKE_IIA | RMS superstructure DDG-91 to 96 | stated | same | https://en.wikipedia.org/wiki/Arleigh_Burke-class_destroyer | agree |
| US_DDG_BURKE_IIA | ODIN hulls | 97, 100, 101, 104, 105, 106, 111, 113 | Wikipedia (as of 2026): the same 8. TWZ 2026: Kidd (DDG-100) unit moved ashore to NSWC Port Hueneme; names only 101, 111, 113 as fitted | https://en.wikipedia.org/wiki/Arleigh_Burke-class_destroyer ; https://www.twz.com/sea/these-are-the-american-destroyers-actually-equipped-with-laser-weapons | partly disagree (DDG-100 stale) |
| US_DDG_BURKE_IIA | HELIOS on Preble (DDG-88) only | stated | "integrated solely" on Preble | https://www.twz.com/sea/these-are-the-american-destroyers-actually-equipped-with-laser-weapons | agree |
| US_DDG_BURKE_IIA | Coyote | four-cell launchers on DDG-81 and 96 | 2 x 4-cell on DDG-81 and DDG-96, plus a 1 x 8-cell launcher on DDG-120 (Naval News, Apr 2026) | https://en.wikipedia.org/wiki/Arleigh_Burke-class_destroyer | partly agree (DDG-120 missing) |
| US_DDG_BURKE_IIA | DDG MOD 2.0 / SEWIP Block III hulls | Pinckney first, then DDG-93, 95, 97 | TWZ: only Pinckney named, ~20 IIAs planned; Wikipedia: Pinckney only; USS Halsey page: nothing | https://www.twz.com/navy-destroyer-looks-significantly-different-after-major-upgrade ; https://en.wikipedia.org/wiki/USS_Halsey | unsupported |
| US_DDG_BURKE_IIA | SEWIP III modules ~22 ft tall | stated | "about 22 feet tall on their own" | https://www.twz.com/navy-destroyer-looks-significantly-different-after-major-upgrade | agree |
| US_DDG_BURKE_IIA | SPY-6(V)4 24 RMA per face | stated | (V)4: 24 RMAs, 4 faces, IIA retrofit | https://en.wikipedia.org/wiki/AN/SPY-6 | agree |
| US_DDG_BURKE_III | Displacement | ~9,700 LT (Wiki) vs >9,500 (Navy) | Wiki infobox 9,700 LT; DVIDS ">9,500 tons" vs IIA ~9,300; Lucas ship page 9,496 LT | https://www.dvidshub.net/news/573510/quantum-leap-lethality-flight-iii-destroyers-redefining-surface-warfare ; https://en.wikipedia.org/wiki/USS_Jack_H._Lucas | agree (conflict recorded) |
| US_DDG_BURKE_III | 37 RMA per face; 14 ft vs 12 ft | stated | (V)1 37 RMAs, 4 faces; 14 ft vs 12 ft mid-diameter | https://en.wikipedia.org/wiki/AN/SPY-6 ; https://en.wikipedia.org/wiki/Arleigh_Burke-class_destroyer | agree |
| US_DDG_BURKE_III | 4,160 V grid, 4 MW gensets, modified steel hull | stated | same | https://www.dvidshub.net/news/573510/quantum-leap-lethality-flight-iii-destroyers-redefining-surface-warfare | agree |
| US_DDG_BURKE_III | Lucas commissioned Oct 2023; weapons fit | stated | 7 Oct 2023; 5-in/62, 1 Phalanx, 2 Mk 38, 32+64 VLS, 2 triple Mk 32 | https://en.wikipedia.org/wiki/USS_Jack_H._Lucas | agree |
| US_DDG_BURKE_III | Ted Stevens (DDG-128) status | "delivered and at or near commissioning in H2 2026" | commissioned 3 October 2026, Whittier, Alaska; in active service | https://en.wikipedia.org/wiki/USS_Ted_Stevens | disagree (stale) |
| US_DDG_ZUMWALT | Length / beam / draft / displacement | 183-190 m / 24.6 m / 8.4 m / 14,500-16,000 t | 600 ft (ship) vs 610 ft (class); 80.7 ft; 27.6 ft; 14,564 LT (ship) vs 15,656 LT (class) | https://en.wikipedia.org/wiki/USS_Zumwalt ; https://en.wikipedia.org/wiki/Zumwalt-class_destroyer | agree |
| US_DDG_ZUMWALT | CPS tubes | 4 x 87-in, 3 missiles each (12) | "four 87in missile tubes", up to 3 glide bodies per tube | https://www.naval-technology.com/projects/dd21/ | agree |
| US_DDG_ZUMWALT | PVLS | 20 x 4 = 80 | 20 Mk 57 modules, 80 cells | https://en.wikipedia.org/wiki/Zumwalt-class_destroyer | agree |
| US_DDG_ZUMWALT | Builder's trials Jan 2026; undocked Dec 2024; DDG-1002 getting CPS; DDG-1001 later | stated | HII release 21 Jan 2026; undocked Dec 2024; LBJ under CPS integration; Monsoor in a future availability | https://hii.com/news/hii-completes-builders-sea-trials-for-uss-zumwalt-ddg-1000 | agree |
| US_DDG_ZUMWALT | SPY-4 deleted 2010; SQS-60/61; steel deckhouse on DDG-1002; Mk 46 x 2 | stated | SPY-4 dropped 2 Jun 2010; SQS-60/61; steel deckhouse contract for DDG-1002; 2 Mk 46 Mod 2 still listed | https://en.wikipedia.org/wiki/Zumwalt-class_destroyer | agree |
| US_FFG_CONSTELLATION | Status | ~12% complete Nov 2025; delivery est. Apr 2029; cut to 2 hulls 25 Nov 2025 | 12% at 25 Nov 2025; delivery April 2029 (FY2026 budget); ships 3-6 cancelled | https://www.everycrsreport.com/reports/R44972.html ; https://en.wikipedia.org/wiki/Constellation-class_frigate | agree |
| US_FFG_CONSTELLATION | Dimensions / displacement | 151.2 x 19.8 m; 7,300-8,000 t | 496 x 65 ft; 7,291 t (Wiki) vs ~8,000 t (CRS) | same | agree |
| US_FFG_CONSTELLATION | Weapons | 57 mm, 32 Mk 41, 16 NSM, 21-cell RAM | same (Wikipedia: 16 OTH missiles "likely NSM"; CRS: 16 anti-ship cruise missiles) | same | agree |
| US_FFG_CONSTELLATION | FREMM commonality 85% to <15% | stated | CRS: "under 15 percent", down from ~85% | https://www.everycrsreport.com/reports/R44972.html | agree |
| US_FFG_CONSTELLATION | Aviation | MH-60R + MQ-8C | Wikipedia: one MH-60R, extra-large hangar; no MQ-8C mentioned | https://en.wikipedia.org/wiki/Constellation-class_frigate | unsupported (minor) |
| US_LCS_FREEDOM | Dimensions | 115 x 17.5 x 3.9 m, ~3,500 t | same | https://en.wikipedia.org/wiki/Freedom-class_littoral_combat_ship | agree |
| US_LCS_FREEDOM | RAM LCS 1-15, SeaRAM LCS 17-31; TRS-4D from LCS-17 | stated | Seaforces: Mk 49 on LCS 1-15, SeaRAM on LCS 17-31; TRS-4D "starting with LCS-17" | https://www.seaforces.org/usnships/lcs/Freedom-class.htm | agree |
| US_LCS_FREEDOM | 4 waterjets (2 steerable); stern lengthened from LCS-3; starboard side door | stated | same | https://www.seaforces.org/usnships/lcs/Freedom-class.htm | agree |
| US_LCS_FREEDOM | Active hulls | 10 (LCS-13 to 31); Fort Worth decommissioned 29 Jul 2026 | 13 to 31 active (Cleveland commissioned 16 May 2026); Fort Worth 29 Jul 2026 | https://en.wikipedia.org/wiki/Freedom-class_littoral_combat_ship ; https://en.wikipedia.org/wiki/USS_Fort_Worth | agree |
| US_LCS_FREEDOM | Measure 32 camouflage, 2013 | stated | photo caption: Measure 32 scheme on sea trials Feb 2013, before first deployment; repaint Jul 2012 | https://en.wikipedia.org/wiki/USS_Freedom_(LCS-1) | agree |
| US_LCS_INDEPENDENCE | Dimensions | 127.4 x 31.6 m, ~3,100 t, draft 4-4.3 m | 418 ft; 104 ft (body text 31.6 m); 3,104 t full; 14 ft draft | https://en.wikipedia.org/wiki/Independence-class_littoral_combat_ship | agree |
| US_LCS_INDEPENDENCE | Flight deck / mission bay | 1,030 m2 / 1,410 m2 | same | same | agree |
| US_LCS_INDEPENDENCE | SPS-77, SeaRAM on hangar roof, 8 NSM | stated | same | same | agree |
| US_LCS_INDEPENDENCE | Active hulls | 17 (LCS-6 to 38); LCS-2, 4 decommissioned | same; Pierre (LCS-38) commissioned 15 Nov 2025 | same | agree |
| US_LCS_INDEPENDENCE | Bow azimuth thruster | "a retractable azimuth thruster" | 2 retractable bow azimuth thrusters | same | disagree (minor) |
| US_LPD_SANANTONIO | Dimensions | 208.5 x 31.9 x 7 m, ~25,000 t | 684 ft / 105 ft / 7.0 m / 25,300 t | https://en.wikipedia.org/wiki/San_Antonio-class_amphibious_transport_dock | agree |
| US_LPD_SANANTONIO | AEM/S mast size | 93 ft high, 35 ft across | 93 ft high, 35 ft diameter, octagonal | same | agree |
| US_LPD_SANANTONIO | Weapons | 2 RAM, 2 Mk 46 30 mm, 16-cell VLS space unfitted | 2 RAM, 2 Bushmaster II, 2 x 8-cell Mk 41 not fitted | same | agree |
| US_LPD_SANANTONIO | LPD-28 changes | steel masts, stern gate open at top, simplified bow, boat-valley structures removed | all four stated | https://en.wikipedia.org/wiki/USS_Fort_Lauderdale | agree |
| US_LPD_SANANTONIO | Ships in service; LPD-30 | 13 (17-29); Harrisburg launched; SPY-6(V)2 | 13 listed; LPD-30 launched 5 Oct 2024, not commissioned; EASR replaces SPS-48 | https://en.wikipedia.org/wiki/San_Antonio-class_amphibious_transport_dock | agree |
| All | Battle E painting rules | white E with black shadow, hashmarks, gold E after 5; departmental E colours | same; painted "on bridge wings or stacks"; departmental E's on the bulwark aft of the Battle E | https://en.wikipedia.org/wiki/Battle_Effectiveness_Award | agree |
| All | Haze gray standard | FED-STD-595 26270, Formula 151 | same | https://en.wikipedia.org/wiki/Haze_gray_and_underway | agree |

Figures checked: 66. Confirmed: 59. Disagree or unsupported: 7. The 7 are ODIN DDG-100, the missing DDG-120 Coyote, the DDG MOD 2.0 hull list, Ted Stevens' status, MQ-8C, the bow thruster count, and Ticonderoga mast types.

## Citation audit

| Source id | Claim it is cited for | Does the page support it? |
|---|---|---|
| stripes-tico-decom-2026 | Shiloh/Lake Erie decommissioned Sept 2026, 5 left, all out by 2029 | Yes. It does not name the five, but the Ticonderoga-class Wikipedia article does. |
| wiki-uss-ford | island offsets, 326-day deployment | Yes |
| navaltech-ford-class | flag bridge lowered, 3 elevators, 18 rearm points, GPS landing aid | Yes |
| crs-rs20643 | Nimitz hull form, fourth AAG engine, CVN-79 March 2027 | Yes |
| wiki-cvn79 | March 2027, SPY-6(V)3 + SPQ-9B + SPY-3 listed | Yes |
| fas-cvn68 | air boss 7 storeys, Nimitz island refit, elevator one | Yes |
| wiki-lha8 | July 2027, SPY-6(V)2, modified island, well deck | Yes |
| navysite-cg47-class | 4 SPG-62, mast types | Partly. It supports 4 SPG-62. On masts it says only that CG-49 to 51 have tripods "vice quadripods", not a general early/late split. |
| destroyerhistory-burke-flighti | dimensions, aluminium funnels | Yes |
| fas-ddg51 | IIA aft arrays +8 ft, hangar aft of VLS, Harpoon deleted | Yes |
| twz-burke-ram-2024 | SeaRAM hull list, aft slot | Partly. It says at least eight Rota-configured ships and that the forward Phalanx was kept, but gives no hull numbers. The list is in wiki-burke-class, which is co-cited, so this is acceptable. |
| **twz-burke-lasers-2026** | ODIN/HELIOS/Coyote hull lists and the forward-pedestal location (sourcing_note) | **No.** It names only DDG-101, 111 and 113 as ODIN ships, and says Kidd's (DDG-100) unit was moved ashore. It does not mention Coyote and does not say where the dazzler is mounted. |
| **twz-pinckney-sewip-2023** | DDG MOD 2.0 ships "Pinckney; then DDG-93, 95, 97" | **No** for 93/95/97. It names only Pinckney and the plan for about 20 IIAs. It does support the sponson description and the 22 ft module height. |
| dvids-flight3-2026 | >9,500 vs ~9,300 t; 4,160 V; 4 MW; ships status | Yes. It does not give the 37-RMA or 14 ft figures, which come from the co-cited wiki-spy6 and wiki-burke-class. |
| hii-zumwalt-trials-2026 | builder's trials, CPS, DDG-1002/1001 plans | Yes |
| navaltech-ddg1000 | 87-in tubes x 4, 3 per tube | Yes |
| crs-r44972-2026 | 12%, April 2029, ~8,000 t, 16 missiles, <15% commonality | Yes |
| seaforces-freedom | RAM/SeaRAM split, stern lengthening, side door | Yes |
| wiki-uss-fort-worth | decommissioned 29 Jul 2026 | Yes |
| wiki-uss-freedom | Measure 32 camouflage 2013 | Yes. The claim that it was the first such scheme since WWII was not found on this page and may come from wiki-ship-camouflage, which I did not open. |
| wiki-battle-e | award paint rules | Yes |
| wiki-haze-gray | FS 26270 / Formula 151 | Yes |
| wiki-aems | AEM/S size | No size on this page. The 93 ft x 35 ft figure is in wiki-san-antonio-class, which is co-cited, so this is acceptable. |

Citations audited: 23. Failed: 2 (twz-burke-lasers-2026 and twz-pinckney-sewip-2023 for the specific claims named above).

## Findings

1. **US_DDG_BURKE_IIA, superstructure / distinguishing_features: unsupported DDG MOD 2.0 hull list (major).** The file says SEWIP Block III sponsons are on "Pinckney DDG-91; then DDG-93, 95, 97". The cited TWZ article (https://www.twz.com/navy-destroyer-looks-significantly-different-after-major-upgrade) names only Pinckney and a plan covering about 20 Flight IIAs. Wikipedia (https://en.wikipedia.org/wiki/Arleigh_Burke-class_destroyer) also shows only Pinckney. If an artist models DDG-93/95/97 with the large sponsons, the model may be wrong. Fix: name Pinckney as the only confirmed ship, or cite a source that names the others.
2. **US_DDG_BURKE_IIA, sources: citation failure (major).** The sourcing_note attributes the ODIN/HELIOS/Coyote hull lists and the forward-pedestal location to sources that include twz-burke-lasers-2026. That article (https://www.twz.com/sea/these-are-the-american-destroyers-actually-equipped-with-laser-weapons) does not mention Coyote, does not give the mount location, and names only 3 ODIN ships. The lists actually come from wiki-burke-class. The pedestal location is not text-sourced in anything I opened, so it should move to the "not text-sourced" list.
3. **US_DDG_BURKE_IIA, masts_and_sensors: stale ODIN list (minor).** DDG-100 Kidd's ODIN was removed and sent to NSWC Port Hueneme for training, per TWZ 2026 (URL above). Fix: drop DDG-100 or flag it as removed.
4. **US_DDG_BURKE_IIA, weapons_layout: incomplete Coyote fit (minor).** The entry omits DDG-120 Carl Levin's single 8-cell Coyote launcher (Naval News, April 2026, via https://en.wikipedia.org/wiki/Arleigh_Burke-class_destroyer). DDG-81 and DDG-96 each carry 2 x 4-cell launchers on the after superstructure. The entry could also note the programme, begun in 2025, to replace Phalanx on Burkes with Mk 49 RAM or SeaRAM (same page).
5. **US_DDG_BURKE_III, silhouette: stale status (minor).** Ted Stevens (DDG-128) was commissioned on 3 October 2026 at Whittier, Alaska, and is in active service (https://en.wikipedia.org/wiki/USS_Ted_Stevens). The file says she was "at or near commissioning", so Flight III ships in commission are now DDG-125 and DDG-128.
6. **US_FFG_CONSTELLATION, aviation_facilities: unsupported MQ-8C (minor).** Neither the Constellation-class Wikipedia article (https://en.wikipedia.org/wiki/Constellation-class_frigate) nor CRS R44972 as read lists the MQ-8C. The page gives one MH-60R with an extra-large hangar. Fix: mark the MQ-8C as a design-era plan or remove it.
7. **US_CG_TICONDEROGA, masts_and_sensors: vague mast description (minor).** "Early ships had quadripods, later ones tripods" is only partly supported. Navysite says just that CG-49 to 51 had tripods "vice quadripods" (https://www.navysite.de/cg/cg47class.htm). All five surviving ships are CG-59 or later, so the entry should say what mast type those ships carry, from photographs if necessary. The gun is also unspecified: Wikipedia lists the 5-in/62 Mk 45 Mod 4 for CG-52 to 73 (https://en.wikipedia.org/wiki/Ticonderoga-class_cruiser), which matters visually because of the barrel length.
8. **US_LCS_INDEPENDENCE, hull: thruster count (minor).** The file says one retractable bow azimuth thruster; the class article gives two (https://en.wikipedia.org/wiki/Independence-class_littoral_combat_ship).
9. **US_CVN_NIMITZ: status context missing (minor).** CVN-68 is still in commission, but her service was extended only through March 2027. She shifted homeport to Norfolk on 9 July 2026 to prepare for inactivation (https://en.wikipedia.org/wiki/USS_Nimitz). Worth noting so that hull 68 is modelled as a soon-to-retire ship. Separately, the claim that Reagan was built "without Phalanx" is from the class article, which actually says Reagan has neither Mk 29 nor Phalanx (https://en.wikipedia.org/wiki/Nimitz-class_aircraft_carrier). The two statements are consistent, but the Mk 29 part is unconfirmed and worth checking against photographs.
10. **US_DDG_ZUMWALT, weathering / status: missing incident (minor).** On 22 April 2026 a fire injured three sailors while Zumwalt was still in modernisation at Ingalls (https://en.wikipedia.org/wiki/USS_Zumwalt). This does not change the layout, but it adds to the "rough condition" weathering note.

No critical findings. I found no misidentified systems, wrong launcher or VLS counts, or non-existent platforms.

## Resolution

Fix pass on 2026-12-08. The file had no earlier partial fixes; every finding was still open. One WebSearch was used for the Constellation aviation fit and one for the Ticonderoga masts. Everything else was checked with WebFetch on the pages named below. After the edits the validator reports 0 errors and 0 warnings.

1. **Burke IIA DDG MOD 2.0 hull list. Partly accepted, partly rejected.** The judge is right that the TWZ article names only Pinckney. But the Burke-class Wikipedia article does list DDGs 91, 93, 95 and 97, as the four ships of the May 2021 "Smart Start Plan" to move to DDG MOD 2.0. So the 93/95/97 list is supported as a *plan*, not as a record of what has been fitted. The entry now says:
   - Pinckney is the first SLQ-32(V)7 ship (2023) and the only one confirmed with the sponsons;
   - 93, 95 and 97 are the other Smart Start ships;
   - about 20 IIAs are planned;
   - artists should fit the sponsons to other hulls only from dated photographs.

   The sourcing note credits the hull list to wiki-burke-class.
2. **Burke IIA sourcing note citation failure. Accepted.**
   - The sourcing note now credits the ODIN, Coyote and SeaRAM lists and the Phalanx-replacement plan to wiki-burke-class.
   - It credits only HELIOS-on-Preble and Kidd's ODIN removal to twz-burke-lasers-2026.
   - The forward-pedestal laser position has moved to "not text-sourced". Neither TWZ nor Wikipedia states it; both were re-checked.
3. **Stale ODIN list (DDG-100). Accepted.** TWZ (May 2026) confirms that one ODIN unit was moved from Kidd (DDG-100) to NSWC Port Hueneme for training while she was in a two-year availability. The entry keeps the eight-ship Wikipedia fit list, flags DDG-100 as removed, and says to model her without ODIN.
4. **Coyote on DDG-120. Accepted.** The Wikipedia armament list gives "DDG-120: 1 x 8-cell Block 3/Coyote LE SR". The article also says Bainbridge and Winston S. Churchill had a pair of Block 3/Coyote launchers in 2025, and a photo caption places Bainbridge's "on the aft of the superstructure". I added these, plus the plan, from 2025, to replace Phalanx with Mk 49 RAM or SeaRAM. I did not add the name Carl Levin: the Wikipedia text gives only the hull number.
5. **Ted Stevens status. Accepted.** USS Ted Stevens' Wikipedia page gives commissioning on 3 October 2026 at Whittier, Alaska, and "In active service". The text is updated and source wiki-uss-ted-stevens is added.
6. **Constellation MQ-8C. Rejected (wording clarified).** Army Recognition (https://armyrecognition.com/military-products/navy/frigates/constellation-class-frigate-ffgx-ffg-62) states the hangar is "capable of supporting an MH-60R Seahawk helicopter and an MQ-8C Firescout UAV simultaneously", with RAST. Search results also showed Northrop Grumman and Naval News reporting MQ-8C integration for FFG-62. The figure is therefore sourced. It is now marked as a design-era fit, it is noted that Wikipedia names only the MH-60R, and source armyrecognition-ffg62 is added. The navy.mil fact file returned HTTP 403.
7. **Ticonderoga masts and gun. Accepted.**
   - **Masts.** Navysite states that CG-49 to 51 have "both masts tripods vice quadripods", with the CG-49 main mast "like CG 52". That implies only CG-47/48 had quadripods. The five survivors (CG-59 and later) are now described as having tripod masts, flagged as an inference to confirm from photographs.
   - **Gun.** The sources conflict. The Wikipedia infobox gives the 5-in/62 Mk 45 Mod 4 for CG-52 to 73. Navysite lists 5-in/54 mounts, with the /62 as part of the cruiser modernisation. Both are now recorded, with an instruction to check the barrel on each hull from photographs.
8. **Independence bow thrusters. Accepted.** The class article infobox gives "2 x retractable bow-mounted azimuth thrusters". The hull text is corrected.
9. **Nimitz status. Accepted.** From the USS Nimitz Wikipedia page:
   - service extended through March 2027;
   - arrived at Norfolk on 9 July 2026;
   - inactivation from 2027.

   This is added to the silhouette, and source wiki-uss-nimitz is added. The Reagan wording now reads "neither Mk 29 nor Phalanx", per the class article, with the Mk 29 part flagged as unconfirmed elsewhere.
10. **Zumwalt fire. Accepted.** The USS Zumwalt Wikipedia page gives a fire on 22 April 2026 that injured three sailors during modernisation at Ingalls. This is added to the weathering note, which says no external damage is described.
