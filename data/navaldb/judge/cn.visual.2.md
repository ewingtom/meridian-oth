# Judge report: cn/visual.2.json

Judge: independent audit, 2026-12-08. File: `data/navaldb/cn/visual.2.json` (13 entries, 58 datums).
Validator: `node scripts/navaldb-validate.mjs data/navaldb/cn/visual.2.json` gave 0 errors and 0 warnings (high 0 / medium 32 / low 26; 20 estimates; 1 null).

**Web access note:** WebSearch had no budget left on the first query of this task (the shared per-turn limit of 200 was already used). All checks below were done with WebFetch on pages I picked myself: the cited pages, plus readable text pulled from the USCC and Admiralty Trilogy PDFs. I could not do an open search for sources the researcher did not cite. Where that limits a finding, I say so.

## Verdict

This is a careful, honestly hedged visual-reference file. Of the 47 figures I re-derived, 41 match their sources exactly. The text sourcing is good. It separates text-sourced claims from photo-derived ones, it records source conflicts openly (Type 076 elevators, Type 093B VLS count, Type 901 CIWS count, Type 091 dimensions), and the hard dimensions for every hull match the pages cited. I found no critical error: no wrong hull, no non-existent system, and no weapon or launcher count that contradicts the sources. The main problem is the Type 022 fleet count. The file gives 60 (Wikipedia only) and leaves out the 80-83 figure from two pages it opened itself (Asia Times, which it cites, and weaponsystems.net). The rest are calibration and citation problems:
- six datums are labelled `medium` but rest only on reliability-C sources, which SCHEMA allows at `low` at most;
- four statements credit a page that does not contain them (People's Daily for displacement, TWZ twin-island for the well deck, weaponsystems.net for the aluminium hull, FAS for YJ-82 and mines);
- a few ranges leave out a figure from a source the file cites (Type 093 length of 110 m in Defense News).

Score: 8/10.

## Figures independently checked

| Entry | Field | File value | My value | Source URL | Result |
|---|---|---|---|---|---|
| CN_PCG_022 | length_m | 42.6 | 42.6 | https://en.wikipedia.org/wiki/Type_022_missile_boat ; https://weaponsystems.net/system/101-Type-022%20class | agree |
| CN_PCG_022 | beam_m | 12.2 | 12.2 | same two | agree |
| CN_PCG_022 | draught_m | 1.5 | 1.5 | Wikipedia; https://www.armyrecognition.com/archives/archives-naval-defense/naval-news-navy-2025/china-deploys-stealthy-type-22-missile-boats-against-us-destroyers-in-south-china-sea | agree |
| CN_PCG_022 | displacement_full_t | 224 (220-224) | 224 (Wiki, weaponsystems); "approximately 220" (Army Recognition) | as above | agree |
| CN_PCG_022 | in_service | 60, low, no range | Wiki: 60 completed / ~60 active. weaponsystems: "at least 80 delivered", active maybe ~60. Asia Times: at least 80 built, ~83 in service | https://asiatimes.com/2021/04/china-deploys-fast-attack-catamarans/ ; weaponsystems | **disagree (range hidden)** |
| CN_PCG_022 | missile fit | 8 YJ-83 in two quadruple launchers in the aft deckhouse | two quadruple launchers, 8 YJ-83 | Army Recognition; weaponsystems | agree |
| CN_PCG_022 | gun | 1 x 30 mm H/PJ-13 six-barrel | H/PJ-13 six-barrel 30 mm (AK-630 in Wiki) | Army Recognition; Asia Times; Wiki | agree |
| CN_PCG_022 | radar / EO | H/LJQ-362; H/ZGJ-1B; H/ZFJ-1A | same; Wiki gives Type 348 (LR66) | Army Recognition; weaponsystems; Wiki | agree |
| CN_PCG_022 | propulsion | 4 waterjets | 4 waterjets, 2 diesels | Wiki; weaponsystems | agree |
| CN_PCG_022 | 2025 modification | 2 boats with box-like structure, Dec 2025 | same (Covert Shores, 18 Dec 2025, cited by Wiki) | Wiki | agree |
| CN_LHD_075 | length_m | 232 (232-239) | 232 (Wiki); ~784 ft / 239 m (TWZ) | https://en.wikipedia.org/wiki/Type_075_landing_helicopter_dock ; https://www.twz.com/sea/chinas-monster-amphibious-assault-ship-has-twin-island-superstructures-optimized-for-aviation-ops | agree |
| CN_LHD_075 | beam_m | 36.8 (32-40) | 36.8 (Wiki); 105 ft / 32 m (TWZ); deck nearly 40 m (Henan) | Wiki; TWZ; https://english.henan.gov.cn/2025/08-04/3187295.html | agree |
| CN_LHD_075 | flight_deck_length_m | 226 (226-230) | 226 (Wiki); ~230 (Henan) | Wiki; Henan | agree |
| CN_LHD_075 | displacement_full_t | 40,000 (35-40k), low, est. | 35-40k est., or over 40k full load (Wiki); nearly 40,000 (Henan) | Wiki; Henan | agree |
| CN_LHD_075 | in_service | 4; Hubei 34 commissioned 1 Aug 2025 | 4 active; Hubei 1 Aug 2025 | Wiki; Henan | agree |
| CN_LHD_075 | spots / elevators | 7 spots (6 port + 1 aft), forward and stern elevators | same | Wiki; Henan | agree |
| CN_LHD_075 | CIWS / SAM | 2 x 30 mm 11-barrel CIWS, 2 x HHQ-10 | 2 x H/PJ-14 30 mm 11-barrel, 2 x HQ-10 | Wiki | agree |
| CN_LHD_076 | length_m | 260 (252.3-263) | 252.3 hull / ~260 OA (Army Recognition); ~263 (TWZ) | https://www.armyrecognition.com/military-products/navy/amphibious-warfare-ship/amphibious-assault-ship/type-076-amphibious-assault-ship ; TWZ | agree |
| CN_LHD_076 | flight_deck_width_m | 52 (43-52) | 52 deck / 45 hull (Army Recognition); 141 ft / ~43 m (TWZ) | same | agree |
| CN_LHD_076 | displacement_full_t | 40,000 (40-50k) | officials "more than 40,000 metric tons" (TWZ); est. 50,000 (Army Recognition) | https://www.twz.com/sea/chinas-type-076-supersized-amphibious-assault-ship-heads-to-sea-on-its-maiden-voyage ; Army Recognition | agree (wrong citation, see findings) |
| CN_LHD_076 | in_service / status | 0; commissioning imminent; hull 51; GJ-21 first take-off and landing Oct 2026 | "will soon be commissioned", hull number 51, GJ-21 "this October" | https://en.people.cn/n3/2026/1206/c90000-20526438.html | agree |
| CN_LHD_076 | weapons | 3 x H/PJ-11, 3 x 24-cell HHQ-10, 4 decoy launchers | same; decoys "Type 726 twenty-four-barrel" | Army Recognition | agree |
| CN_LHD_076 | catapult / LCAC / elevators | 1 EM catapult; 2 Type 726 LCAC; elevator accounts conflict | 1 EMALS + stern arresting gear; 2 Yuyi LCAC; AR: 2 side + 1 forward; TWZ: port-stern + centre-stern | Army Recognition; TWZ | agree |
| CN_LPD_071 | length / beam / draught | 210 / 28 / 7 | 210 / 28 / 7 | https://en.wikipedia.org/wiki/Type_071_amphibious_transport_dock ; https://www.naval-technology.com/projects/type-071-landing-platform-dock-lpd/ | agree |
| CN_LPD_071 | displacement_full_t | 25,000 | 25,000 | Wiki; Naval Tech; https://www.twz.com/sea/laser-weapon-appears-on-chinese-amphibious-assault-ship | agree |
| CN_LPD_071 | in_service | 8 PLAN | 8 PLAN active (998, 999, 989, 988, 980, 987, 986, 985); Wiki infobox: 4 building | Wiki | agree |
| CN_LPD_071 | guns / CIWS / decoys | 1 x 76 mm AK-176; 4 x AK-630; 4 x 18-tube Type 726-4 | same | Naval Tech; Wiki | agree |
| CN_LPD_071 | radars | Type 360, 364, 344, nav | same | Naval Tech | agree |
| CN_LPD_071 | aviation | 2 spots; hangar for up to 4 Z-8 | same | Naval Tech; Wiki; TWZ | agree |
| CN_LPD_071 | laser | 986 claimed (or 988), immediately aft of the 76 mm gun, Aug 2024 | same | TWZ | agree |
| CN_AOE_901 | length_m | 240 (240-241) | 240 (Wiki, Naval Tech, Janes); 241 (USCC) | https://en.wikipedia.org/wiki/Type_901_fast_combat_support_ship ; https://www.naval-technology.com/projects/type-901-class-fleet-replenishment-ship/ ; https://www.janes.com/osint-insights/defence-news/second-type-901-carrier-supply-ship-in-service-with-plan ; https://www.uscc.gov/sites/default/files/Peltier_Written%20Testimony.pdf | agree |
| CN_AOE_901 | beam_m | 31 (31-32) | 31 / 31.5 / 32 | same | agree |
| CN_AOE_901 | draught_m | 10.8 | 10.8 | Wiki; Naval Tech | agree |
| CN_AOE_901 | displacement_full_t | 45,000 (45-48k) | 45,000 est. (Wiki, Janes); "over 45,000" (Naval Tech); 48,000 est. (USCC) | same | agree |
| CN_AOE_901 | CIWS count | 2 (Naval Tech) vs 4 (Wiki), disputed | Naval Tech 2 x H/PJ-13; Wiki 4 x 30 mm H/PJ-13 | Naval Tech; Wiki | agree (conflict correctly recorded) |
| CN_AOE_901 | pennants | 965 then 901; 967 then 905 | same (Wiki); Janes 967 | Wiki; Janes | agree |
| CN_AOE_901 | in_service | 2; third building | 2 active; third at Longxue, table target "Before March 2026" | Wiki | agree, but may be stale |
| CN_AOR_903A | length / beam / draught | 178.5 / 24.8 / 8.7 | 178.5 / 24.8 / 8.7 | https://en.wikipedia.org/wiki/Type_903_replenishment_ship ; USCC | agree |
| CN_AOR_903A | displacement_full_t | 23,369 | 23,369 | Wiki; USCC | agree |
| CN_AOR_903A | in_service | 9 (7-9) | 9 903A listed; 11 903/903A active as of Apr 2026; USCC 2020: 7 | Wiki; USCC | agree |
| CN_AOR_903A | armament | 4 x 30 mm RWS or 4 x twin 37 mm | same | Wiki | agree |
| CN_AGI_815A | length / beam / displacement | 130 / 16.4 / 6,000 | 130 / 16.4 / 6,000 (Wiki); 5,998 t (Army Recognition, on 815G Tianlangxing) | https://en.wikipedia.org/wiki/Type_815_spy_ship ; https://www.armyrecognition.com/archives/archives-naval-defense/naval-defense-2022/chinese-intelligence-ship-tianlangxing-spotted-near-japanese-islands | agree |
| CN_AGI_815A | in_service / pennants | 4 (796-799, ex 856-859) | same | Wiki | agree |
| CN_AGI_815A | flat-topped forward radome | 815A flat, 815G hemispherical | same; Newsweek: "flat top of its front radome" | Wiki; https://www.newsweek.com/china-navy-electronic-surveillance-spy-ship-taiwan-waters-1871817 | agree |
| CN_CCG_ZHAOTOU | length / displacement | 165 / 12,000 | 165; 10,000 t empty, 12,000 t full | https://en.wikipedia.org/wiki/Zhaotou-class_patrol_cutter ; https://www.gmanetwork.com/news/topstories/nation/912115/explainer-china-monster-ship/story/ ; https://www.janes.com/osint-insights/defence-news/air/china-coast-guards-monster-ship-embarks-z-20-helicopter ; https://www.popsci.com/chinas-coast-guard-arms-up-with-new-warship | agree |
| CN_CCG_ZHAOTOU | beam_m | 20 ("over 20 m") | "over 20 m" | Wiki | agree |
| CN_CCG_ZHAOTOU | armament / aviation / hulls | H/PJ-26 76 mm, 2 x 30 mm, 2 x AA MG; hangar for 2 Z-8; 2901 and 5901 (ex-3901); Z-20 June 2025 | same (GMA says "anti-aircraft guns") | Wiki; GMA; Janes | agree |
| CN_MM_TRAWLER | numbers_deployed | 300 | "roughly 300 militia vessels ... on any given day" | https://amti.csis.org/pulling-back-the-curtain-on-chinas-maritime-militia/ | agree |
| CN_MM_TRAWLER | length_m | 55 (35-60) | SBFV at least 35 m, many 55 m or more; Whitsun vessels mostly 50 m or more | AMTI; https://amti.csis.org/caught-on-camera-two-dozen-militia-boats-at-whitsun-reef-identified/ | agree |
| CN_MM_TRAWLER | AIS / registrations / water cannon | Class-B AIS except Yuetaiyu; 粤茂滨渔42881; 琼三沙渔00119; mast water cannon; weapons and ammo rooms | all confirmed | AMTI Whitsun; https://cimsec.org/?p=27689 | agree |
| CN_SSN_093 | length_m | 108.5 (102.7-108.5) | 108.5 (Wiki); waterline 102-103 (Carlson); 110 m (Defense News) | https://en.wikipedia.org/wiki/Type_093_submarine ; https://www.admiraltytrilogy.com/pdf/Type_093B.pdf ; https://www.defensenews.com/naval/2022/05/16/satellite-photos-show-possible-new-chinese-nuclear-submarine-able-to-launch-cruise-missiles/ | partial (110 m omitted) |
| CN_SSN_093 | beam / displacement / count | 11 / 6,675 sub / 2 (407, 408) | 11 (Wiki, Carlson ~11.0) / 6,675 / 2 | Wiki; Carlson | agree |
| CN_SSN_093A | hump length / height | 11.2 (11.2-11.5) / 0.8; flat deck 5-5.5; total ~18 | same | Carlson | agree |
| CN_SSN_093A | waterline length / count | ~101 m average; 4 | Carlson ~101 m average on humped boats; Wiki 4 built / 4 active | Carlson; Wiki | agree |
| CN_SSN_093A | sail lengthened | 2.5 m | 2.5 m | Wiki | agree |
| CN_SSGN_093B | vls_cells | null (12-24) | 12 open (Newsweek, Feb 2025); 18 on model (Defense News); 12-24 (AR 2025); 24 (Wiki) | https://www.newsweek.com/china-news-nuclear-submarine-weapons-missiles-huludao-2028660 ; Defense News; https://www.armyrecognition.com/archives/archives-naval-defense/naval-news-navy-2025/china-to-expand-its-nuclear-submarine-fleet-as-the-production-of-type-093b-increases ; Wiki | agree |
| CN_SSGN_093B | length / displacement | 110 / 7,000 (6,700-7,000) | 110 (Wiki, Defense News); 6,700-7,000 (Wiki) | same | agree |
| CN_SSGN_093B | in_service | 6 (6-8) | Wiki infobox 6-8 active, but ship table: not commissioned, two "possibly active"; AR: 7-8 completed | Wiki; AR 2025 | partial (built vs commissioned not separated) |
| CN_SSGN_093B | 2026 derivative | ~120 m SSN, very small sail, July 2026 | ~120 m, 10 m beam, "exceptionally small sail", 24 Jul 2026 | https://www.armyrecognition.com/news/navy-news/2026/new-images-reveal-chinas-nuclear-attack-submarine-as-pla-navy-boosts-undersea-warfare-capabilities | agree |
| CN_SSN_091 | length_m | 106 (98-106) | 98 (401/402), 106 (403-405) | https://en.wikipedia.org/wiki/Type_091_submarine ; https://seaforces.org/marint/China-Navy-PLAN/Submarines/Type-091-Han-class.htm | agree |
| CN_SSN_091 | beam / draught | 10.6 (10-10.6) / 7.4 | 10.6 (Wiki); 10 and 7.4 (Changzheng 1 page, Seaforces) | Wiki; https://en.wikipedia.org/wiki/Chinese_submarine_Changzheng_1 ; Seaforces | agree |
| CN_SSN_091 | displacement_submerged_t | 5,600 (5,000-5,600) | 5,100 / 5,600 (Wiki); 5,000 sub (Seaforces); 5,000-5,500 (FAS); 5,500 (Changzheng 1 page) | Wiki; Seaforces; https://nuke.fas.org/guide/china/slbm/type_91.htm | agree |
| CN_SSN_091 | in_service / status | 3 (0-3), uncertain; 401 museum, 402 retired | Wiki: 3 active, 2 retired; Seaforces: 403-405 active, 402 decommissioned 2005 | Wiki; Seaforces | agree; the "uncertain" hedge is appropriate (no dated confirmation found; open search was not available) |

## Citation audit

I opened 30 cited URLs and checked them against the datums or statements that cite them.

| Source id | Claim checked | Result |
|---|---|---|
| wiki-type022 | dimensions, 60 completed, aluminium hull, 2025 modification | supports |
| armyrec-type22-scs-2025 | 220 t, 1.5 m, two quadruple launchers, H/LJQ-362, ZGJ-1B, ZFJ-1A | supports |
| weaponsystems-type022 | dimensions, launchers in rear superstructure | supports. **Does not support "aluminium" hull** (no hull material given). Also gives "at least 80 delivered", which the file does not use |
| asiatimes-catamarans-2021 | Australian-designed wave-piercing hull, H/PJ-13 | supports. Also gives ~83 in service, which the file does not use |
| wiki-type075 | all dimensions, H/PJ-14, spots, elevators, hulls | supports |
| henan-hubei-2025 | deck ~230 x ~40 m, ~40,000 t, 7 spots, elevators, pennant 34 | supports. It gives no commissioning date; the 1 Aug 2025 date comes from Wiki |
| twz-type076-twin-island | 864 x 141 ft; Type 075 784 x 105 ft; elevators | supports. **Does not mention a well deck**, although the file's hull text cites "TWZ" for it. The well deck is in twz-type076-maiden |
| twz-type076-maiden | hull 51, markings, red test truck, >40,000 t | supports |
| peoplesdaily-sichuan-2026 | hull 51, dual island, EM catapult and arrestor, IEPS, GJ-21 in October, "soon commissioned" | supports. **Does not state displacement**, yet it is the first source on displacement_full_t for the "exceeding 40,000 tons" official figure |
| armyrec-type076 | dimensions, weapons, LCAC, elevators, air wing | supports |
| wiki-type071 / navaltech-type071 | dimensions, guns, decoys, radars, hangar | supports |
| twz-type071-laser | 986/988, position, 25,000 t, 4 Z-8 | supports |
| wiki-type901 / navaltech-type901 / janes-type901-chaganhu / wiki-hulunhu | dimensions, CIWS conflict, pennants, 2-helicopter hangar | supports |
| uscc-peltier-2020 | 241 m, 48,000 t, 178.5 m and 23,369 t for 903A, Supply-class similarity (Erickson and Carlson), Z-8/Z-18, seven 903A | supports |
| wiki-type903 | dimensions, armament, hull list, 11 active as of Apr 2026 | supports |
| wiki-type815 / armyrec-tianlangxing-2022 / newsweek-815a-2024 | dimensions, pennants, radome tell | supports |
| wiki-zhaotou / gma-monster-ship / janes-ccg5901-z20 / popsci-ccg-818 | 165 m, 12,000 t, armament, Z-20 | supports (GMA says "anti-aircraft guns", not machine guns; trivial) |
| amti-militia-curtain | ~300/day; 35 m minimum, many 55 m+ | supports. It does not cover AIS or Yuetaiyu; those are in amti-whitsun-caught, and the file says only "AMTI", which is acceptable |
| amti-whitsun-caught | 50 m+, Class-B AIS, Yuetaiyu, 粤茂滨渔42881 | supports |
| cimsec-sansha-militia | mast water cannon, weapons and ammunition rooms, rub strakes, 琼三沙渔00119 | supports |
| wiki-type093 / carlson-093b-2018 / defensenews-093b-2022 / newsweek-huludao-vls-2025 / armyrec-093b-2025 / armyrec-ssn-images-2026 | lengths, hump, VLS counts, build counts | supports |
| wiki-type091 / wiki-changzheng1 / seaforces-type091 | lengths, beam, draught, displacement, status | supports |
| fas-type091 | torpedo tubes, displacement | supports tubes and 5,000-5,500 t. **Does not support "YJ-82 anti-ship missiles and mines"** (it mentions only YJ-1 launchers "erroneously reported"); YJ-82 and mines are in Seaforces only |

Four citations fail to support the statements they are attached to. No figure is wrong because of these failures; each fact appears on another page the file already cites.

## Calibration audit

- SCHEMA allows at most `low` confidence for a datum that rests only on reliability-C sources. These six are labelled `medium` against that rule:
  - CN_PCG_022 length_m, beam_m and displacement_full_t (wiki + weaponsystems, both C);
  - CN_LPD_071 in_service (wiki + seaforces);
  - CN_AOE_901 in_service (wiki only);
  - CN_AGI_815A in_service (wiki only);
  - CN_CCG_ZHAOTOU in_service (wiki only);
  - CN_SSN_093A in_service (wiki only).

  CN_SSN_091 length_m (wiki, wiki, seaforces) is in the same position. Simple fixes are available: Army Recognition (B) gives 220 t for the 022, Janes (B) confirms the second Type 901 in service, and TWZ (B) and Naval Tech (B) cover the 071 as a class. Otherwise these should drop to `low`.
- `estimate` flags are used sensibly: displacements of Chinese ships are estimates, and Carlson's measurements are estimates. CN_LPD_071 displacement is `estimate:true` with `medium`, which is reasonable.
- Disagreements are mostly recorded as min/max, which is good. The exceptions are Type 022 in_service (60 vs ~80-83 not recorded) and Type 093 length (110 m in Defense News not recorded).

## Findings

1. **MAJOR: CN_PCG_022 reference_dimensions.in_service.** The file gives 60 with no range and Wikipedia as the only source. Two pages the researcher opened give a materially higher figure. Asia Times (cited in the entry) says at least 80 built and about 83 in service. weaponsystems.net says at least 80 delivered, with perhaps about 60 active. Correction: value 60 to 80, min 60, max 83, confidence low, estimate true, sources wiki-type022 + asiatimes-catamarans-2021 + weaponsystems-type022, and a note that about 83 were built (2004-2009) and active strength is uncertain. Evidence: https://asiatimes.com/2021/04/china-deploys-fast-attack-catamarans/ ; https://weaponsystems.net/system/101-Type-022%20class
2. **MINOR: confidence calibration.** Six datums (plus 091 length) are `medium` while resting only on C sources (list above). Downgrade them to `low`, or add the B sources named above. Evidence: https://www.janes.com/osint-insights/defence-news/second-type-901-carrier-supply-ship-in-service-with-plan
3. **MINOR: CN_LHD_076 displacement_full_t citation.** The "Official statements: exceeding 40,000 tons" figure is attributed to peoplesdaily-sichuan-2026, but that page gives no displacement. TWZ's maiden-voyage piece ("more than 40,000 metric tons") and Army Recognition do. Replace the source with twz-type076-maiden. Evidence: https://www.twz.com/sea/chinas-type-076-supersized-amphibious-assault-ship-heads-to-sea-on-its-maiden-voyage
4. **MINOR: CN_LHD_076 hull text.** The well deck is credited to "TWZ", but the twin-island article does not mention it; the maiden-voyage article does. Cite twz-type076-maiden for it. Evidence: same URL.
5. **MINOR: CN_PCG_022 hull text.** "Aluminium" is credited to both Wikipedia and weaponsystems.net, but only Wikipedia says it. Evidence: https://en.wikipedia.org/wiki/Type_022_missile_boat
6. **MINOR: CN_SSN_091 weapons_layout.** "YJ-82 ... and mines (Seaforces, FAS)": FAS mentions neither and says the YJ-1 fit was erroneously reported. Credit Seaforces only. Evidence: https://nuke.fas.org/guide/china/slbm/type_91.htm ; https://seaforces.org/marint/China-Navy-PLAN/Submarines/Type-091-Han-class.htm
7. **MINOR: CN_SSN_093 length_m.** The range (102.7-108.5) leaves out 110 m, which Defense News (cited in the entry's sources) gives for the Type 093. Set max to 110 and note it. Evidence: https://www.defensenews.com/naval/2022/05/16/satellite-photos-show-possible-new-chinese-nuclear-submarine-able-to-launch-cruise-missiles/
8. **MINOR: CN_SSGN_093B in_service.** Value 6 (6-8). The Wikipedia infobox says 6-8 active, but its own ship table lists the boats as laid down 2022-2024 with only two "possibly active", and Army Recognition talks about boats built, not commissioned. The note should say that these are hulls built or launched, not confirmed commissioned. A min below 6 would be defensible. Evidence: https://en.wikipedia.org/wiki/Type_093_submarine ; https://www.armyrecognition.com/archives/archives-naval-defense/naval-news-navy-2025/china-to-expand-its-nuclear-submarine-fleet-as-the-production-of-type-093b-increases
9. **MINOR: CN_AOE_901 status may be stale.** Wikipedia's table gives the third ship a completion target of "Before March 2026". As of 2026-12-08 the file still says "under construction", with no dated check. Re-verify whether the third Type 901 has been delivered; I could not run an open search. Evidence: https://en.wikipedia.org/wiki/Type_901_fast_combat_support_ship
10. **MINOR: CN_LPD_071 in_service note.** "Counts unclear" could be firmer: the Wikipedia infobox gives 4 building and at least 5 more on order for the PLAN. Evidence: https://en.wikipedia.org/wiki/Type_071_amphibious_transport_dock

Confirmed with no issue:
- all the Type 075, 071, 903A, 815A, Zhaotou and militia hard figures;
- the Type 076 weapons, LCAC, catapult and status;
- the Type 093A hump measurements from Carlson;
- the disputed Type 093B VLS cell count, correctly left null with a 12-24 range;
- the Type 091 dimensions and status.

## Resolution

Fix pass 2026-12-08. No earlier fix had been applied to this file. Pages re-opened: Asia Times, weaponsystems.net, Army Recognition (Type 22), Defense News 2022, TWZ maiden voyage, Janes (second Type 901), Wikipedia (Type 093, Type 071). One WebSearch was run (third Type 901). The validator reports 0 errors and 0 warnings.

1. **Type 022 in_service: recorded as a range.** Asia Times says "at least 80" built, and a photo caption says about 83 in service (2021). weaponsystems.net says at least 80 delivered and active strength "may have been reduced to about 60". The value stays at 60, because two sources give that figure for active boats, and the judge's 80 is a built count. I set min 60 and max 83, cited all three sources, kept confidence low and estimate true, and explained the built-vs-active split in the note.
2. **Calibration: accepted.**
   - Army Recognition (B) gives only displacement (about 220 t) and draught for the Type 022, not length or beam. Type 022 length and beam drop to low. Displacement keeps medium, with armyrec-type22-scs-2025 added.
   - Dropped to low: Type 071, 815A, Zhaotou and 093A in_service, and Type 091 length.
   - Type 901 in_service keeps medium: I added the Janes source (B), which confirms the second ship is in service.
3. **Type 076 displacement citation: accepted.** I replaced peoplesdaily-sichuan-2026 with twz-type076-maiden, which I checked: "more than 40,000 metric tons".
4. **Type 076 well deck: accepted.** It is now credited to the TWZ maiden-voyage article, which I checked: "a well deck at the stern".
5. **Type 022 aluminium: accepted.** I checked that weaponsystems.net gives no hull material. The text now credits Wikipedia only.
6. **Type 091 weapons: accepted.** YJ-82 and mines are now credited to Seaforces only. The text says FAS confirms the tubes and calls the YJ-1 fit erroneously reported.
7. **Type 093 length: accepted.** Defense News refers to "the Type 093's 110-meter length". I set max to 110, added the source, and updated the note.
8. **Type 093B in_service: partly accepted (note only).** When I re-read the Wikipedia table, it lists six hulls as active (dated 2022-2024) and two as "possibly active" (2025). It gives one date per hull, not commissioning dates. The judge's reading that only two are "possibly active" is therefore inexact. I kept 6 (6-8). The note now says these are hulls built or launched, not confirmed commissioned.
9. **Type 901 staleness: accepted.** I re-checked on 2026-12-08 and found no commissioning report for a third ship. A March 2026 Naval News piece, seen in search results (the page itself returned 403), still describes two in service. Wikipedia's "before March 2026" target is unconfirmed. Count stays at 2, with Naval News added as a source and a dated note.
10. **Type 071 note: accepted.** The note now gives the infobox figures: 8 PLAN hulls active, 4 building, and at least 5 more on order.
