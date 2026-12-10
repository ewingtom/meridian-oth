# Judge report: cn/visual.1.json

Judge run: 2026-12-08. File: `data/navaldb/cn/visual.1.json` (13 entries, 23 datums; validator: 0 errors, 0 warnings).

Web access: yes. WebFetch worked throughout. The shared WebSearch budget was already used up on my first query, so every check below was done by opening pages I picked myself (Wikipedia, CSIS ChinaPower, TWZ, Naval Technology, Army Recognition, UKDJ, Janes, IndraStra, Seaforces, Defense Mirror, FineScale). There was no independent search discovery beyond those pages.

## Verdict

This visual file is generally sound and unusually honest about its sourcing. Almost every hull dimension, VLS count, gun calibre, radar fit and launcher layout I could check matches the pages I opened: 055, 052D/DL/DM, 052C, 051C, 054A, 056A, Sovremenny 956E/EM and all three carriers. Artist-guidance claims are labelled as such throughout. The real problems are few:

- The Type 052B is modelled with its as-built Shtil single-arm launchers, but the file's own cited Wikipedia page says HQ-16 VLS were fitted during modernisation.
- The Type 054B entry states "dual quad YJ-83 launchers amidships" as fact. TWZ says no anti-ship launchers have been seen amidships.
- The Liaoning entry cites the CSIS ChinaPower Liaoning page for length, beam, ski-jump angle and weapons. That page has none of them. They are on the CSIS Type 001A page.
- Minor calibration slips: Shandong's best length is the outlier figure, the Fujian beam minimum has no source, and the 054B length has no range.

Score: 7.5/10.

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| CN_CV_LIAONING | length_m | 304.5 (304.5-306.4) | 304.5 (CSIS 001A page, IndraStra); 306.4 overall (Wikipedia) | https://chinapower.csis.org/china-aircraft-carrier-type-001a/ ; https://en.wikipedia.org/wiki/Chinese_aircraft_carrier_Liaoning | agree |
| CN_CV_LIAONING | beam_m | 75 (74.4-75) | 75 (CSIS, IndraStra); 74.4 overall / 35 m waterline (Wikipedia) | same | agree |
| CN_CV_LIAONING | ski-jump | 14 deg | 14 deg | https://chinapower.csis.org/china-aircraft-carrier-type-001a/ ; IndraStra | agree |
| CN_CV_LIAONING | CIWS / HQ-10 / RBU | 3 Type 1130, 3 x 18-cell HQ-10, 2 RBU-6000; conflict with older counts noted | CSIS: 3 Type 1130, 3 HQ-10 (18-cell), 2 RBU-6000. IndraStra contradicts itself (text says 4 HQ-10 and 2 Type 1030; its table says 3 and 3) | https://chinapower.csis.org/china-aircraft-carrier-type-001a/ ; https://www.indrastra.com/2015/09/FEATURED-Liaoning-Varyag-Aircraft-Carrier-by-David-Xia-264.html | agree (the file records the conflict properly) |
| CN_CV_LIAONING | radars | 4 x Type 346 + Type 382 | Type 346 + Type 382 (Wikipedia); four AESA panels on bridge (IndraStra) | Wikipedia Liaoning; IndraStra | agree |
| CN_CV_LIAONING | elevators | 2, starboard | 2 starboard lifts | IndraStra | agree |
| CN_CV_LIAONING | 2023-24 refit weapons elevators | two ~6x2 m forward replacing four, one aft | same: Feb 2023 to Feb 2024 refit, three new ~6x2 m elevators (2 between blast deflectors replacing 4 smaller, 1 near stern); J-35 mock-ups March 2024 | https://www.janes.com/osint-insights/defence-news/sea/china-refits-first-aircraft-carrier-for-streamlined-ordnance-deliveries | agree |
| CN_CV_SHANDONG | length_m | 315 (304.5-315), low | ~305 (Wikipedia, cn), 304.5 "same as Liaoning" (CSIS), 315 (UKDJ) | https://en.wikipedia.org/wiki/Chinese_aircraft_carrier_Shandong ; CSIS 001A ; https://ukdefencejournal.org.uk/a-look-at-chinas-new-type-002-shandong-aircraft-carrier/ | range agrees; best value is the outlier (see finding 4) |
| CN_CV_SHANDONG | beam_m | 75 (75-76) | 75 (Wiki, CSIS), 76 (UKDJ) | same | agree |
| CN_CV_SHANDONG | ski-jump | 12 deg | 12 deg (Wiki, UKDJ; CSIS "TBC") | same | agree |
| CN_CV_SHANDONG | island | ~10% smaller, second glazed level | 10% smaller, second deck added | Wikipedia Shandong; UKDJ | agree |
| CN_CV_SHANDONG | radar / weapons | 4 x 346A, Type 382; 3 Type 1130 + 3 x 18-cell HQ-10 | same (Wikipedia infobox; UKDJ: four 346A AESAs on faceted upper island) | same | agree |
| CN_CV_SHANDONG | deck staging / area | 2 J-15 forward of island; ~15,000 m2 | same | UKDJ | agree |
| CN_CV_FUJIAN | length / beam | 316 / 76 (73-76) | 316 / 76 | https://en.wikipedia.org/wiki/Chinese_aircraft_carrier_Fujian | agree; the 73 m minimum has no source |
| CN_CV_FUJIAN | catapults | 3 (2 bow, 1 waist) | 3: two bow, one waist | https://www.twz.com/our-best-look-at-chinas-nearly-completed-new-aircraft-carrier ; Wikipedia | agree |
| CN_CV_FUJIAN | elevators | 2 starboard | "two starboard hangar elevators" | Wikipedia Fujian | agree |
| CN_CV_FUJIAN | commissioning | 5 Nov 2025, Sanya | same | Wikipedia Fujian | agree |
| CN_CV_FUJIAN | defensive fit | Type 1130, HHQ-10, six-tube 324 mm ATT | same | Wikipedia Fujian | agree |
| CN_CV_FUJIAN | island radar | flush flat AESA faces | "prominent flush apertures for electronically scanned array radar antennas" | https://www.twz.com/china-launches-the-fujian-its-most-capable-aircraft-carrier-yet | agree |
| CN_CG_055 | length / beam | 180 / 20 | 180 / 20; TWZ "just over 590 and a half feet" | https://en.wikipedia.org/wiki/Type_055_destroyer ; https://www.twz.com/our-most-detailed-look-yet-at-chinas-type-055-super-destroyer | agree |
| CN_CG_055 | VLS | 64 fwd + 48 aft | 112 (64 + 48) | Wikipedia; TWZ | agree |
| CN_CG_055 | HHQ-10 / CIWS / decoys | 24-cell HHQ-10 on hangar roof; H/PJ-11 forward of superstructure; four Type 726, two each side aft | same | TWZ | agree |
| CN_CG_055 | hulls | 101-110 commissioned, Zhuhai 183 named | 101-108 plus Dongguan 109 and Anqing 110 (Mar 2026); 183 Zhuhai reported name only | Wikipedia Type 055 | agree |
| CN_CG_055 | exhaust | no funnel, flush exhaust block aft of mast | "flush-mounted exhaust stacks in the center of the superstructure aft of the mast" | TWZ | agree |
| CN_DDG_052D | length / beam | 156 (155-157) / 18 (17-18) | Wiki 156-157 / 17-18; Naval Technology 156 / 18; Army Recognition 155 / 18 | https://en.wikipedia.org/wiki/Type_052D_destroyer ; https://www.naval-technology.com/projects/luyang-052d-destroyers/ ; https://armyrecognition.com/military-products/navy/destroyers-cruisers/type-052d-kungming-class | agree |
| CN_DDG_052D | VLS | 32 behind gun + 32 ahead of hangar | same | Army Recognition; Wikipedia | agree |
| CN_DDG_052D | radars | 4 x 346A, Type 364, Type 366, Type 344, Type 517/518 | 346A, Type 518 (or 517B), 364, 366, 344, 760 | Wikipedia; Naval Technology | agree |
| CN_DDG_052D | gun | H/PJ-38 130 mm | Naval Technology and Army Recognition: H/PJ-38; Wikipedia: H/PJ-45 | as above | agree (designation dispute not noted, minor) |
| CN_DDG_052DL | length / flight deck | 162 m; deck +4 m | 162 m; deck extended by 4 m; first ship Zibo 156 | Wikipedia 052D; https://defensemirror.com/news/27401/China_s_Upgraded_052DL_Warship_has_Anti_stealth_Radar__Longer_Helicopter_Deck | agree |
| CN_DDG_052DL | 052DM radars | Type 368 dual-face X-band replaces H/LJQ-364, paired with 346B; Heze 126, Zhumadian 127 | same, quoted verbatim | https://www.armyrecognition.com/archives/archives-naval-defense/naval-news-navy-2025/china-strengthens-north-fleet-air-defense-with-new-type-052dm-destroyers-heze-and-zhumadian | agree |
| CN_DDG_052C | length / beam | 155 / 17 | 155 / 17 | https://en.wikipedia.org/wiki/Type_052C_destroyer | agree |
| CN_DDG_052C | VLS | 8 x 6-round revolver (6 fwd, 2 aft) | 8 x 6 = 48 HHQ-9; the fwd/aft split is not stated by English Wiki or Naval Technology (the file says so) | Wikipedia; https://www.naval-technology.com/projects/luyangclassmissilede/ | agree |
| CN_DDG_052C | YJ-62 / CIWS | 2 quad YJ-62 forward of hangar; Type 730 forward of bridge + atop hangar | same | Wikipedia 052C | agree |
| CN_DDG_052C | radars | 4 x 346, 517H-1, Band Stand, 2 CIWS FCR | same (Naval Technology names Type 327G for the CIWS FCR; Wikipedia 347G) | Naval Technology; Wikipedia | agree |
| CN_DDG_051C | length / beam | 155 / 17.1 | 155 / 17.1 | https://en.wikipedia.org/wiki/Type_051C_destroyer | agree |
| CN_DDG_051C | weapons | 48 S-300FM in 6 x 8 VLS, 8 YJ-83, 2 Type 730, 2 x 3 TT, Type 946 / 726-4 | same | Wikipedia 051C | agree |
| CN_DDG_051C | aviation / radars | landing spot, no hangar; Fregat-MAE-5, Type 364, Tomb Stone, 2 x 347G | same | Wikipedia 051C | agree |
| CN_DDG_052B | length / beam | 155 / 17 | 155 / 17 | https://en.wikipedia.org/wiki/Type_052B_destroyer | agree |
| CN_DDG_052B | SAM fit | 2 single-arm Shtil-1 (48) "as built" | Infobox says the same, but the article text says "The H/AKJ-16 VLS-based HQ-16 surface-to-air missiles were installed on the ships during modernization" | Wikipedia 052B | disagree (see finding 1) |
| CN_DDG_052B | other fit | 16 YJ-83, 2 Type 730, 4 MRL, 2 x 3 TT | same | Wikipedia 052B | agree |
| CN_DDG_SOVREMENNY | length / beam | 156 / 17.3 | 156 / 17.3 | https://seaforces.org/marint/China-Navy-PLAN/Destroyers/Hangzhou-class-DDG.htm ; https://en.wikipedia.org/wiki/Chinese_destroyer_Hangzhou_(136) | agree |
| CN_DDG_SOVREMENNY | 956EM VLS | 48 (32 fwd + 16 aft) on 138/139 | 48 H/AKJ-16, 32 fwd + 16 aft, both 956EM units | https://armyrecognition.com/news/navy-news/2026/china-replaces-all-russian-systems-on-taizhou-destroyer-to-gain-wider-and-faster-missile-coverage | agree |
| CN_DDG_SOVREMENNY | 956E VLS / YJ-12 | 32 cells; 2 x 4 YJ-12 | 32 cells; 8 (2 x 4) YJ-12 | Wikipedia Hangzhou; Army Recognition | agree |
| CN_DDG_SOVREMENNY | 956EM guns | no aft gun; Kashtan replaced by 2 H/PJ-11; HHQ-10 aft | 956EM aft AK-130 removed (Wikipedia Sovremenny, Seaforces); 2 H/PJ-11 + aft HQ-10 (Army Rec) | https://en.wikipedia.org/wiki/Sovremenny-class_destroyer ; Seaforces ; Army Rec | agree |
| CN_DDG_SOVREMENNY | 956E guns | aft 130 mm and 4 AK-630 retained (per Wiki infobox) | Wiki infobox: 2 twin AK-130, 4 AK-630, 1 HHQ-10 | Wikipedia Hangzhou | agree |
| CN_FFG_054A | length / beam | 134 / 16 (high) | 134 / 16 (Wikipedia and Naval Technology) | https://en.wikipedia.org/wiki/Type_054A_frigate ; https://www.naval-technology.com/projects/type-054a-jiangkai-ii-class-frigate/ | agree |
| CN_FFG_054A | fit | 76 mm H/PJ-26, 32 VLS, 2 x 4 YJ-83, 2 CIWS (730/1130), 2 x 6 Type 87, 2 x 3 TT, 2 Type 726-4 | same | Wikipedia; Naval Technology | agree |
| CN_FFG_054A | radars | Type 382, 344, 4 x Type 345, MR-36A, 347G | same (Naval Technology: four Type 345 MR-90 Front Dome) | Naval Technology | agree |
| CN_FFG_054A | 054A+ from Huanggang | VDS/towed array and Type 1130 | "Starting with the 17th ship, Huanggang" | Wikipedia 054A | agree |
| CN_FFG_054B | length_m | 150 (low, estimate), no range | Wiki ~150 (est.); TWZ ~480 ft (~146 m); Army Recognition 135-140 m (est.) | https://en.wikipedia.org/wiki/Type_054B_frigate ; https://www.twz.com/this-is-chinas-new-type-054b-frigate-could-become-backbone-of-navy ; https://armyrecognition.com/military-products/navy/frigates/type-054b-jiangkai-iii-guided-missile-frigate | value acceptable; range missing (finding 6) |
| CN_FFG_054B | VLS | 32 (48 from third ship) | 32 on first two; 48 from third ship | Wikipedia 054B | agree |
| CN_FFG_054B | gun / CIWS / decoys / hangar | 100 mm, H/PJ-11 forward of superstructure, 2 x 24-cell Type 726 aft, single hangar Z-20F | same | TWZ; Wikipedia | agree |
| CN_FFG_054B | AShM launchers | "dual quad YJ-83 launchers amidships" | TWZ: no AShM launchers seen amidships, slanted launchers assumed; Wiki: 8 AShM, type unspecified; Army Rec: YJ-18 in VLS | as above | disagree (finding 2) |
| CN_FFG_054B | ships | Luohe 545, Qinzhou 555 | 545 Luohe (Jan 2025), 555 Qinzhou (Apr 2025) | Wikipedia 054B | agree |
| CN_FSG_056A | length | 90 (88.9-90) | 90 | https://en.wikipedia.org/wiki/Type_056_corvette | agree |
| CN_FSG_056A | fit | 76 mm, 2 x 2 YJ-83, 8-cell HHQ-10, 2 x 30 mm, 2 x 3 TT, helipad no hangar | same | Wikipedia 056 | agree |
| CN_FSG_056A | number | 50 built, all in PLAN service | 50 built, 50 in PLAN service; 22 original 056 transferred to CCG | Wikipedia 056 | agree |
| all | paint: hull / below waterline / carrier deck | FS 36495 light gray; hull red; FS 37030 engine gray | same | https://forum.finescale.com/t/paint-guide-for-modern-naval-vessel-models/238289 | agree |
| all | paint: helo deck | "darker stain" | "Flight Deck (Non Carrier Landing)": Flight Deck Stain FS 35164 | FineScale | partial (FS number omitted, finding 9) |

## Citation audit

| # | Datum / claim | Cited source | Page states it? |
|---|---|---|---|
| 1 | Liaoning length 304.5, beam 75, 14 deg ramp, 3 Type 1130 / 3 HQ-10 / 2 RBU "CSIS ChinaPower table" | csis-chinapower-liaoning (https://chinapower.csis.org/aircraft-carrier/) | **No.** The page gives only displacement, approximate comparisons and the air wing. The figures are on csis-chinapower-type001a. |
| 2 | Liaoning length/beam/ski-jump/elevators | indrastra-liaoning-xia | Yes (304.5 m, 75 m, 14 deg, two starboard lifts) |
| 3 | Liaoning weapons elevators | janes-liaoning-refit-2024 | Yes |
| 4 | Shandong 315 m, 76 m, 4 x 346A, 15,000 m2 | ukdj-shandong-look | Yes |
| 5 | Fujian 3 catapults (2 bow, 1 waist) | twz-fujian-nearly-complete | Yes |
| 6 | Fujian flush AESA faces | twz-fujian-launch | Yes |
| 7 | 055 length, 64+48 VLS, HQ-10 on hangar, 4 Type 726, exhaust | twz-type055-detailed-look | Yes |
| 8 | 052D 32+32 VLS position | armyrec-052d | Yes |
| 9 | 052D length 156 m, Ka-28/Z-9 | navaltech-052d | Yes |
| 10 | 052DL metre-wave aft-mast radar, longer deck | defensemirror-052dl | Yes (no length in metres; the +4 m comes from Wikipedia) |
| 11 | 052DM Type 368 / 346B | armyrec-052dm-heze-zhumadian | Yes |
| 12 | 052C 517H-1, Band Stand, 2 CIWS FCR | navaltech-luyang-052c | Yes |
| 13 | 956EM 48 cells 32+16, HQ-10 aft, radars | armyrec-taizhou-2026 | Yes |
| 14 | 956E 32 cells, aft gun + 4 AK-630 | wiki-ddg-hangzhou-136 | Yes (infobox) |
| 15 | 054A four Type 345 illuminators | navaltech-054a | Yes |
| 16 | 054B "dual quad YJ-83" | twz-054b-backbone / wiki-type054b / armyrec-type054b | **No.** None of the three says YJ-83 quad launchers. TWZ says no launchers are visible amidships. |
| 17 | 052B "modelled as built" | wiki-type052b | **Contradicted.** The page says HQ-16 VLS were installed during modernisation. |
| 18 | Fujian beam min 73 m | wiki-cv-fujian | **No.** The page gives 76 m only, and no other source is cited. |
| 19 | PLAN paint FS numbers | finescale-modern-naval-paint | Yes |

19 datums or claims audited. 4 failed: 1, 16, 17 and 18.

Also: the source record `weaponsystems-jiangkai2` has a URL with literal unencoded spaces (`https://old.weaponsystems.net/weaponsystem/GG04 - Jiangkai II class.html`), which is not a valid URL. I did not open it.

## Findings

1. **major - CN_DDG_052B, variant_modelled / weapons_layout / distinguishing_features.** The entry models both ships with two single-arm Shtil-1 launchers and lists "Single-arm Shtil launchers fore and aft" as a key tell. The cited Wikipedia page says "The H/AKJ-16 VLS-based HQ-16 surface-to-air missiles were installed on the ships during modernization", and its Guangzhou photo caption reads "appearance before the modernization". For a late-2026 visual, the Shtil-arm look is probably stale for at least one hull. **Correction:** add the modernised configuration (H/AKJ-16 VLS hatches in place of the Shtil arms) as the current fit, or as a per-hull variant, and remove "Shtil arms" as an identification tell for the current ships. Until a primary source gives the per-hull refit status, mark it unconfirmed. Evidence: https://en.wikipedia.org/wiki/Type_052B_destroyer

2. **major - CN_FFG_054B, weapons_layout.** "dual quad YJ-83 launchers amidships" is not supported by any cited source. TWZ says anti-ship launchers are absent amidships and the "majority view assumes slanted AShM launchers". Wikipedia gives 8 AShM with no type. Army Recognition names the YJ-18 in the VLS. **Correction:** "8 anti-ship missiles in slanted launchers (type and position unconfirmed; YJ-83 or YJ-12 assumed)". Do not model visible quad box launchers as confirmed. Evidence: https://www.twz.com/this-is-chinas-new-type-054b-frigate-could-become-backbone-of-navy

3. **major (citation) - CN_CV_LIAONING, reference_dimensions.length_m / beam_m and the weapons_layout "CSIS ChinaPower table".** The source `csis-chinapower-liaoning` (https://chinapower.csis.org/aircraft-carrier/) states no length, width, ski-jump angle, CIWS, HQ-10 or RBU figures. All of these are in the comparison table on `csis-chinapower-type001a`. **Correction:** replace `csis-chinapower-liaoning` with `csis-chinapower-type001a` in those datums and in the text. Evidence: https://chinapower.csis.org/china-aircraft-carrier-type-001a/

4. **minor - CN_CV_SHANDONG, length_m.** The best value is 315 m, from UKDJ only. CSIS gives 304.5 m ("same as Liaoning") and Wikipedia about 305 m. UKDJ's figure looks like an outlier. **Correction:** value 305, min 304.5, max 315, confidence low. Evidence: https://chinapower.csis.org/china-aircraft-carrier-type-001a/ ; https://en.wikipedia.org/wiki/Chinese_aircraft_carrier_Shandong

5. **minor - CN_CV_FUJIAN, beam_m min 73.** The note says "other sources ~73 m flight-deck width", but the only cited source (Wikipedia) gives 76 m. **Correction:** drop the 73 m minimum, or add a source that actually states it. Evidence: https://en.wikipedia.org/wiki/Chinese_aircraft_carrier_Fujian

6. **minor - CN_FFG_054B, length_m.** Credible estimates disagree, but no min/max is recorded: TWZ about 480 ft (about 146 m), Wikipedia about 150 m, Army Recognition 135-140 m. **Correction:** value 147-150, min 146 (TWZ), max 150, low, estimate, with sources wiki-type054b and twz-054b-backbone. Evidence: https://www.twz.com/this-is-chinas-new-type-054b-frigate-could-become-backbone-of-navy

7. **minor - CN_DDG_052D / CN_CG_055, gun designation.** The file uses H/PJ-38 throughout. Wikipedia now gives the 130 mm gun as H/PJ-45, while Naval Technology and Army Recognition use H/PJ-38. **Correction:** "130 mm H/PJ-38 (also reported as H/PJ-45)". Evidence: https://en.wikipedia.org/wiki/Type_052D_destroyer

8. **minor - CN_DDG_SOVREMENNY, masts_and_sensors.** The text says "Originally MR-760 Top Plate" and then "On Taizhou the MR-750 was replaced". The radar designation is inconsistent within one sentence. **Correction:** use one designation and note the per-batch difference (956E vs 956EM Fregat variant). Evidence: https://armyrecognition.com/news/navy-news/2026/china-replaces-all-russian-systems-on-taizhou-destroyer-to-gain-wider-and-faster-missile-coverage

9. **minor - all surface entries, paint.deck.** The FineScale guide specifies a non-carrier flight deck colour, "Flight Deck Stain, FS 35164". The file paraphrases this as "a darker stain" and gives a neutral grey hex. **Correction:** record the FS 35164 reference and check the deck hex against it. Evidence: https://forum.finescale.com/t/paint-guide-for-modern-naval-vessel-models/238289

10. **minor - source list, weaponsystems-jiangkai2.** The URL contains unencoded spaces and is not a valid URL. **Correction:** percent-encode it, or replace it. Evidence: https://old.weaponsystems.net/weaponsystem/GG04%20-%20Jiangkai%20II%20class.html (encoded form; not opened)

## Confirmed without issue

Most of the file. 055 dimensions, VLS, HQ-10 and decoys. 052D dimensions, VLS positions and radars. 052DL +4 m deck and metre-wave radar. 052DM Type 368/346B. 052C fit and positions. 051C fit and no hangar. Sovremenny 956E/956EM fits, including the 2026 Taizhou refit. 054A fit and the 054A+ change from Huanggang. 054B VLS 32/48, 100 mm gun, CIWS and decoys. 056A fit and the 50-in-service count. Carrier ski-jump angles, catapults, elevators, the Liaoning refit elevators and Fujian commissioning. The base PLAN paint FS numbers.

## Resolution

Fix pass 2026-12-08. Web access: WebSearch and WebFetch both worked. Before the pass the file contained none of these fixes. Validator after the pass: 0 errors, 0 warnings.

1. **CN_DDG_052B Shtil vs HQ-16: accepted.** Wikipedia's 052B page says the H/AKJ-16 HQ-16 VLS was "installed on the ships during modernization". Military Watch (22 Apr 2026, https://militarywatchmagazine.com/article/china-modernises-type052b-firepower) reports that Wuhan's refit is complete, with a 32-cell HHQ-16 VLS replacing the arm launcher and YJ-12 replacing YJ-83. I found no source confirming a Guangzhou refit. The entry now describes two configurations, as built and modernised. The Wuhan refit is marked as resting on a C-grade source, and Guangzhou's status is marked unconfirmed. The Shtil arms are no longer an unqualified identification tell. Tells in the 051C and Sovremenny entries that mention the 052B were also qualified. Added source `militarywatch-052b-wuhan-2026` (C).
2. **CN_FFG_054B YJ-83 quad launchers: accepted.** I opened TWZ myself. It says the angled AShM launchers are "absent" and that "the majority view assumes slanted AShM launchers". It names no missile type. The text now reads: 8 AShM, reportedly in slanted launchers amidships, type and position unconfirmed, do not model visible quad boxes as confirmed.
3. **Liaoning CSIS citation: accepted.** The CSIS Type 001A page's comparison table gives Liaoning as 304.5 m, 75 m, 14 deg, 3 Type 1130, 3 x 18-cell HQ-10 and 2 RBU-6000. `csis-chinapower-liaoning` was replaced by `csis-chinapower-type001a` in length_m, beam_m, the weapons text and the sourcing note. The now-unused `csis-chinapower-liaoning` source record was removed.
4. **Shandong length: accepted.** Value changed to 305, range 304.5 to 315, confidence low. CSIS gives "304.5m" and Wikipedia gives 305 m (marked citation needed). UKDJ's 315 m is kept as the range maximum.
5. **Fujian beam min 73: rejected (citation fixed instead).** The 73 m figure does have a source. Naval News (H I Sutton, July 2021) puts the Type 003 flight deck at about 73 meters (240 feet). I saw this in search results; the page returned 403 to direct fetch. Added source `navalnews-type003-vs-ford-2021` (B) and kept the 73 to 76 range. The note now names both estimates. Breaking Defense/CSIS 2021 (74 m) falls inside that range.
6. **054B length range: accepted.** Added min 146 (TWZ "around 480 feet") and max 150 (Wikipedia). The value stays at 150, low, estimate. Sources are now wiki-type054b and twz-054b-backbone. I did not re-open Army Recognition's 135-140 m figure, so it is mentioned only in the note.
7. **H/PJ-38 vs H/PJ-45: accepted.** The Wikipedia 052D infobox and text say H/PJ-45. The 055 and 052D weapons text now reads "130 mm H/PJ-38 gun (also reported as H/PJ-45)". Added wiki-type052d to the 052D entry's sources.
8. **Sovremenny radar designation: accepted.** Army Recognition names only the MR-750 as the replaced air-search radar on Taizhou. The text now reads "Fregat-family (Top Plate)" with the MR-750 attributed to Army Recognition, and says the per-batch variant is unconfirmed. The inconsistent MR-760 is gone.
9. **Deck paint FS 35164: accepted (text only).** FineScale lists "Flight Deck (Non Carrier Landing): Flight Deck Stain ... 35164". The deck text and paint notes now cite FS 35164 on all surface entries. Deck hex values are unchanged and remain marked as photo-based estimates, because no source opened gives a hex conversion.
10. **weaponsystems-jiangkai2 URL: accepted.** Percent-encoded to https://old.weaponsystems.net/weaponsystem/GG04%20-%20Jiangkai%20II%20class.html. The page loads and gives 134.1 m x 16 m, which is consistent with the 054A datum.
