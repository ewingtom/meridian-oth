# Judge report: cn/platforms.surface.3.json

Auditor: independent judge. Date: 2026-12-08.
File: `data/navaldb/cn/platforms.surface.3.json` (7 entries: Type 075 LHD, Type 076 LHD, Type 071 LPD, Type 901 AOE, Type 903A AOR, Type 815A AGI, Zhaotou-class CCG cutter).
Validator: `node scripts/navaldb-validate.mjs` reports 7 entries, 109 datums, **0 errors, 0 warnings**.

**Web access:** WebFetch worked throughout. The shared WebSearch budget was already used up on the first call, so every check below comes from pages I chose and opened directly with WebFetch or curl. I could not confirm by search whether Type 076 *Sichuan* was commissioned between 17 Nov and 8 Dec 2026. The CRS RL33153 PDF at the cited URL now returns an empty body. I checked the CRS figures against a text copy of RL33153 (updated 24 Apr 2025) that an earlier session of this workflow had already downloaded to the scratchpad. The Hickey/Erickson/Holst chapter is a scanned PDF, so I rendered it to images and read the pages.

## Verdict

This is a careful, well-documented file. Every figure I re-derived matches at least one page I opened, and the file states its disagreements openly with min/max and long notes: Type 075 troops, landing craft and power; Type 071 standard vs full-load displacement; Type 901 CIWS count; the disputed "third Type 901" hull. I found **no critical errors**. The main weakness is the **Type 903A in-service count**. The value of 9 rests only on Wikipedia, and it ignores NMF's July 2026 statement that the first run was eight 903As with four to six more added since 2021. The real number could be 12-14, so the max of 12 is too low and the "medium" label is not earned. The rest are minor: calibration (a cruise speed inferred from a range-at-speed figure), weapon or sensor ids assigned to systems that no source names that way (Zhaotou "H/PJ-17", Type 075 "Type 364" for an X-band AESA), a "no hangar" claim for the Type 815A that no source supports, the Type 347 fire-control radar missing from the Type 901, and several coined ids that are not in the roster. Score: **8.5/10**.

## Figures independently checked

| Entry | Field | File value | My value | Source URL | Agree? |
|---|---|---|---|---|---|
| CN_LHD_075 | in_service | 4 | 4 (31-34, Hubei 1 Aug 2025); NMF 17 Nov 2026: "stabilised for now at four units" | https://en.wikipedia.org/wiki/Type_075_landing_helicopter_dock ; https://maritimeindia.org/the-pla-navy-prepares-for-a-taiwan-contingency/ | Agree |
| CN_LHD_075 | length_m | 232 (232-237) | 232 (Wiki, ArmyRec); 235 (Janes); 237 (seaforces) | https://www.armyrecognition.com/archives/archives-naval-defense/naval-news-navy-2025/china-commissions-fourth-type-075-amphibious-assault-ship-hubei-to-launch-more-helicopter-led-raids ; https://www.janes.com/osint-insights/defence-and-national-security-analysis/china-evolves-amphibious-capabilities-with-regional-implications | Agree |
| CN_LHD_075 | beam_m | 36.8 | 36.8 | ArmyRec (above) | Agree |
| CN_LHD_075 | displacement_full_t | 36,000 (35-40k) | CRS ~36,000; Janes ~35,000; China Daily "nearly 40,000" | https://sgp.fas.org/crs/row/RL33153.pdf ; https://www.chinadaily.com.cn/a/202508/04/WS689004d3a310c0209d01ac58.html | Agree |
| CN_LHD_075 | max_speed_kn | 23 (22-25) | 23 (ArmyRec), 25 (seaforces) | ArmyRec; https://seaforces.org/marint/China-Navy-PLAN/Amphibious/Type-075-Yushen-class.htm | Agree |
| CN_LHD_075 | crew | 1100 (low) | 1,100 (seaforces; Wiki Hainan "Capacity: 1,100 crew") | https://en.wikipedia.org/wiki/Chinese_landing_helicopter_dock_Hainan | Agree (C sources only; low is right) |
| CN_LHD_075 | HHQ-10 launchers | 2 | 2 (Wiki, ArmyRec, seaforces "two 14-cell") | Wiki / ArmyRec / seaforces | Agree |
| CN_LHD_075 | CIWS | 2 x H/PJ-11 | 2 x H/PJ-11 (ArmyRec, seaforces, Wiki Hainan); Wiki class page "H/PJ-14" | ArmyRec | Agree |
| CN_LHD_075 | flight_deck_spots | 7 (6-7) | 7 (China Daily, ArmyRec, Wiki); 6 (Janes) | China Daily; Janes | Agree |
| CN_LHD_075 | aircraft_capacity | 30 (20-35) | ~30 (Janes, ArmyRec); 28 infobox / 20-35 body (Wiki) | Janes; Wiki | Agree |
| CN_LHD_075 | LCAC | 2 (2-3) | 2-3 (ArmyRec); 3 (Wiki, seaforces) | ArmyRec; Wiki | Agree (range recorded) |
| CN_LHD_075 | troops | 900 (800-1200) | 800 (Wiki), 800-1,200 (ArmyRec), 1,200 (Wiki Hainan), up to 1,600 (seaforces) | seaforces; Wiki | Minor: max omits seaforces 1,600 (the note mentions it) |
| CN_LHD_075 | propulsion power | 48,000 kW (ArmyRec) / 64,000 kW (seaforces) | Same | ArmyRec; seaforces | Agree |
| CN_LHD_076 | in_service | 0 | Not commissioned as of NMF 17 Nov 2026 ("well into her sea trials", commissioning "next three to six months") | https://maritimeindia.org/the-pla-navy-prepares-for-a-taiwan-contingency/ | Agree (17 Nov to 8 Dec 2026 not verifiable) |
| CN_LHD_076 | length_m | 252 (252-263) | 252 (NMF); 252.3-260 (Wiki); 252-260 (ArmyRec); ~260 (Navtech, ONI estimate) | https://maritimeindia.org/chinas-type-076-lha-nears-commissioning/ ; https://en.wikipedia.org/wiki/Type_076_landing_helicopter_dock | Agree |
| CN_LHD_076 | beam_m | 45 (43-52) | 45 (NMF); 45-52 (Wiki) | NMF; Wiki | Agree |
| CN_LHD_076 | displacement_full_t | 45,000 (40-50k) | NMF ~45,000; PRC "over 40,000"; CRS "roughly 50,000"; Wiki 50,000 (CSIS) | NMF; https://www.globaltimes.cn/page/202511/1348173.shtml ; CRS | Agree |
| CN_LHD_076 | HHQ-10 rounds | 72 (3 x 24) | "3 x 24-Cell HHQ 10" (NMF); "3 × 24 round" (Wiki); 3 launchers (ArmyRec, Navtech) | NMF; Wiki; https://www.armyrecognition.com/news/navy-news/2026/china-prepares-type-076-sichuan-amphibious-ship-for-catapult-launched-drone-operations | Agree |
| CN_LHD_076 | CIWS | 3 x Type 1130 | 3 x Type 1130 (NMF, Wiki, ArmyRec, Navtech) | NMF | Agree |
| CN_LHD_076 | decoy launchers | 4 x 24-tube | "4 x 24-tube Type 736-4" (NMF); "up to four" (Navtech) | NMF; https://www.naval-technology.com/newsletters/analysis-what-we-know-about-the-sichuan-chinas-drone-carrier-hybrid | Agree |
| CN_LHD_076 | catapults / arresting wires | 1 / 3 | "a single Electro Magnetic Catapult", "three arrestor wires" (NMF) | NMF | Agree |
| CN_LHD_076 | troops | 1000 (1000-1500) | >1,000 (ArmyRec, Wiki); ~1,500 (Navtech) | ArmyRec; Navtech | Agree |
| CN_LHD_076 | aircraft_capacity | 30 (low) | "around 30 aircraft" (Navtech) | Navtech | Agree |
| CN_LHD_076 | LCAC | 2 | 2 x Type 726 (ArmyRec, Wiki) | ArmyRec | Agree |
| CN_LHD_076 | propulsion | 2 x ~21 MW GT + 6 x 6 MW DG, ~78 MW | Same | ArmyRec; Wiki | Agree |
| CN_LPD_071 | in_service | 8 | 8 commissioned 2007-2020 (NMF, Janes, Wiki) | https://maritimeindia.org/chinas-ninth-type-071-lpd-from-keel-laying-to-launch-in-four-months/ | Agree |
| CN_LPD_071 | new batch | hull 9 launched 24 Aug 2026, hull 10 end Oct, 11/12/13, 2 at GSI, 1 Wuhu | Same (NMF 17 Nov 2026) | NMF Taiwan-contingency | Agree |
| CN_LPD_071 | length/beam/draft | 210 / 28 / 7 | 210 / 28 / 7 | https://www.naval-technology.com/projects/type-071-landing-platform-dock-lpd/ | Agree |
| CN_LPD_071 | displacement_full_t | 25,000 | 25,000 full (Navtech, Wiki, NMF); 18,500 (Janes); CRS >19,855 (standard) | Navtech; CRS | Agree |
| CN_LPD_071 | max speed / range | 25 kn / 10,000 nm (6,000-10,000) | 25 kn; 10,000 nm at 18 kn (Navtech, Janes, Wiki); 6,000 nm (seaforces) | Navtech; https://www.seaforces.org/marint/China-Navy-PLAN/Amphibious/Type-071-Yuzhao-class.htm | Agree |
| CN_LPD_071 | troops | 800 (500-900) | 800 (Navtech, Janes, NMF, Wiki); 900 (seaforces) | Navtech | Agree |
| CN_LPD_071 | crew | 175 (low) | 175 (seaforces) | seaforces | Agree |
| CN_LPD_071 | LCAC / spots / hangar | 4 / 2 / 4 helos | 4 LCAC, 2 spots, hangar for 4 Z-8 | Navtech | Agree |
| CN_LPD_071 | armament | 1 x 76 mm, 4 x 30 mm CIWS, 4 x 18-tube Type 726-4 | Same (Navtech, Wiki; seaforces H/PJ-26 + 4 x H/PJ-13) | Navtech | Agree |
| CN_LPD_071 | radars | Type 360, 364, 344 | Same (Navtech) | Navtech | Agree |
| CN_AOE_901 | in_service | 2 | 2 (NMF, Navtech, Wiki; ONI poster FUYU AOE lists two hulls) | https://maritimeindia.org/the-pla-navy-launches-its-largest-replenishment-vessel/ ; ONI poster | Agree |
| CN_AOE_901 | length/beam/draft | 240 / 31.5 / 10.8 | 240 / 31.5 (NMF), 32 (Navtech), 31 (Wiki) / 10.8 | NMF; https://www.naval-technology.com/projects/type-901-class-fleet-replenishment-ship/ | Agree |
| CN_AOE_901 | displacement_full_t | 45,000 (45-48k) | 45,000 (NMF, Wiki); >45,000 (Navtech) | NMF | Agree |
| CN_AOE_901 | max_speed_kn | 25 | ~25 (Navtech, Wiki, NMF est.) | Navtech | Agree |
| CN_AOE_901 | propulsion | 4 x QC280, 28 MW each, 112 MW | Same (Navtech; Wiki 112 MW) | Navtech; https://en.wikipedia.org/wiki/Type_901_fast_combat_support_ship | Agree |
| CN_AOE_901 | CIWS | 4 (2-4) low | 2 (Navtech); 4 (Wiki) | Navtech; Wiki | Agree |
| CN_AOR_903A | in_service | 9 (7-12) medium | NMF: "eight of the modified Type 903As", then "four to six" added since 2021 production restart (implies 12-14); Wiki: 9 x 903A active (11 Fuchi total); ONI 2024: ~9 FUCHI names | NMF replenishment; https://en.wikipedia.org/wiki/Type_903_replenishment_ship | **Disagree (calibration/max)** |
| CN_AOR_903A | length/beam/draft | 178.5 / 24.8 / 8.7 | Same | Wiki; NMF | Agree |
| CN_AOR_903A | displacement_full_t | 23,369 (23-25k) | 23,369 (Wiki); 23,000-23,400 (NMF) | Wiki; NMF | Agree |
| CN_AOR_903A | speed / range / crew | 19 kn / 10,000 nm / 130 | 19 kn; 10,000 nm at 14 kn; complement 130 | Wiki | Agree |
| CN_AOR_903A | cargo_capacity_t | 11,430 | 10,500 + 250 + 680 = 11,430 (derived sum; note says so) | Wiki | Agree |
| CN_AOR_903A | armament | 4 x 30 mm RCWS | "4 × single-barrel 30 mm RCWS or 4 × twin 37 mm" | Wiki | Agree |
| CN_AGI_815A | in_service | 4 (796-799) | 4 x 815A (Wiki); ONI DONGDIAO (late) lists 8 hulls + (early) 1 | https://en.wikipedia.org/wiki/Type_815_spy_ship ; ONI poster | Agree |
| CN_AGI_815A | dims/disp/speed/crew | 130 / 16.4 / 6.5 / 6,000 t / 20 kn / 250 | Same, but Wiki gives them only for the original Type 815 | Wiki | Agree (note that this is the Type 815 baseline) |
| CN_AGI_815A | aviation | no hangar | Wiki (Type 815): "There is a hangar for a helicopter"; no source opened for 815A | Wiki | Unsupported (minor) |
| CN_CCG_ZHAOTOU | in_service | 2 | 2 (2901, 5901 ex-3901) | https://en.wikipedia.org/wiki/Zhaotou-class_patrol_cutter | Agree |
| CN_CCG_ZHAOTOU | length_m / displacement | 165 / 12,000 (10-12k) | 165 m, 12,000 t (AMR); 12,000 t (MarEx); "10,000 or more tons full load" (Hickey et al. p.122) | https://asianmilitaryreview.com/2019/09/coast-guard-with-muscles/ ; https://www.maritime-executive.com/article/china-completes-second-mega-cutter | Agree |
| CN_CCG_ZHAOTOU | max_speed_kn / range | 25 / 15,000 nm | 25 kn; "range 15,000 nm" (Hickey et al. p.122); 15,000 est. (Wiki) | http://www.andrewerickson.com/wp-content/uploads/2019/02/Chinas-Maritime-Gray-Zone-Operations_Hickey-Erickson-Holst_China-Maritime-Law-Enforcement-Surface-Platforms.pdf | Agree |
| CN_CCG_ZHAOTOU | 76 mm gun | 1 | "76-mm main gun" (Hickey), "76-mm cannon" (MarEx), "76mm rapid fire guns" (AMR) | MarEx; AMR | Agree |
| CN_CCG_ZHAOTOU | secondary guns | 2 x 30 mm (id CN_GUN_PJ17) | 2 x 30 mm secondary (Wiki); no source names H/PJ-17 | Wiki | Count agrees; id unsupported |
| CN_CCG_ZHAOTOU | building | 0 | Hickey et al.: unlikely that more will be built | Hickey p.122 | Agree |

Figures checked: 52. Confirmed: 49. Disagreements or unsupported: 3 (903A in-service calibration/max, 815A "no hangar", Zhaotou secondary-gun id).

## Citation audit

| Datum | Cited source | Page states it? |
|---|---|---|
| Type 075 displacement 36,000 t | crs-rl33153-2025 | Yes: "estimated displacement of about 36,000 tons" (checked against a previously downloaded text of the same report; the cited URL now returns an empty file) |
| Type 071 >19,855 t standard | crs-rl33153-2025 | Yes |
| Type 076 ~50,000 t | crs-rl33153-2025 | Yes: "roughly 50,000 tons" |
| Type 076 3 x 24 HHQ-10, 3 x Type 1130, 3 arresting wires, 1 EM catapult, ~45,000 t, 252 x 45 m | nmf-type076-2026 | Yes, all stated |
| Type 076 "well into her sea trials", commission in 3-6 months; Type 075 "stabilised at four"; Type 071 hulls 9-13 | nmf-taiwan-contingency-2026 | Yes, all stated |
| Type 075 23 kn, 48,000 kW, 7 spots, H/LJQ-382, H/LJQ-368, Type 347G, Type 754, H/RJZ-726 | armyrec-hubei-2025 | Yes |
| Type 075 crew 1,100, draft 8.1 m, 64,000 kW, 25 kn | seaforces-type075 | Yes |
| Type 075 crew 1,100 | wiki-hainan-lhd | Yes ("Capacity: 1,100 crew") |
| Type 075 7 spots, "nearly 40,000" t | chinadaily-hubei-2025 | Yes |
| Type 075 6 spots / ~35,000 t / ~30 helos; Type 071 18,500 t, 800 troops, 60 vehicles | janes-china-amphib-2025 | Yes |
| Type 071 210 x 28 x 7 m, 25 kn, 10,000 nm at 18 kn, 4 LCAC, 4 x 18-tube Type 726-4, radars | navtech-type071 | Yes |
| Type 071 crew 175, range 6,000 nm, troops 900 | seaforces-type071 | Yes |
| Type 071 ~25,000 t, ~800 troops, 4 helos, 4 LCAC | nmf-type071-ninth-2026 | Yes |
| Type 901 2 x H/PJ-13, 32 m beam, 10.8 m draft, 4 x QC280 28 MW | navtech-type901 | Yes |
| Type 901 45,000 t, 31.5 m, 25 kn; Type 903A 23,000-23,400 t, 19-20 kn | nmf-replenishment-2026 | Yes |
| 2 FUYU, ~9 FUCHI, 8 DONGDIAO (late) + 1 (early) | oni-plan-ccg-guide-2024 | Yes as far as the poster's small print is legible (name lists counted) |
| Type 903 cargo, crew 130, 10,000 nm at 14 kn | wiki-type903 | Yes (11,430 is a sum, and the note says so) |
| Zhaotou 12,000 t, 25 kn, 76 mm | maritimeexec-megacutter-2016 | Yes |
| Zhaotou 10,000+ t full, 25 kn, 15,000 nm, 76 mm, helicopter, more unlikely | hickey-erickson-holst-2019 | Yes (scanned p.122) |
| Zhaotou 165 m, 12,000 t, 25 kn, helo deck + hangar | amr-coastguard-2019 | Yes |
| Type 076 3 HHQ-10, 3 CIWS, 2 LCAC, >1,000 troops, 78 MW | armyrec-type076-2026 | Yes |
| Type 076 ~30 aircraft, ~1,500 troops, up to 4 decoy launchers | navtech-type076-analysis | Yes |
| Type 076 "over 40,000 tons", EM catapult and arresting | globaltimes-type076-seatrial-2025 | Yes. It does not give a catapult count, but NMF does. |

23 citations audited, 0 failed. The CRS URL no longer serves content (empty response), which is a link-rot issue, not a content failure.

## Findings

1. **CN_AOR_903A status.in_service (major).** The value of 9 rests on Wikipedia (C). The "medium" label is therefore not earned, and the min/max hides the top-tier disagreement. NMF (July 2026) says the first run was "eight of the modified Type 903As" and that "four to six" more have been added since production resumed in 2021, which implies roughly 12-14 Type 903As. ONI's April 2024 poster predates the new ships. Correction: confidence low, max 14, and record NMF's 8 + 4-6 reading in the min/max rather than only in the note. Evidence: https://maritimeindia.org/the-pla-navy-launches-its-largest-replenishment-vessel/
2. **CN_AGI_815A aviation "no hangar" (minor).** No opened source supports this. Wikipedia says of the Type 815 "There is a hangar for a helicopter". Correction: state that the 815A hangar is unconfirmed, or cite a source. Evidence: https://en.wikipedia.org/wiki/Type_815_spy_ship
3. **CN_CCG_ZHAOTOU armament[1] weapon_id CN_GUN_PJ17 (minor).** The sources say only "2 x 30 mm secondary guns" (Wikipedia) or "close-in auxiliary and anti-aircraft machine guns" (AMR). None names H/PJ-17. Correction: note that the id is an assumption. Evidence: https://en.wikipedia.org/wiki/Zhaotou-class_patrol_cutter
4. **CN_LHD_075 sensors CN_RADAR_364 (minor).** ArmyRec names an "H/LJQ-368 X-band active phased array" plus a Type 347G director and a Type 754 ATC radar. Mapping this to the Type 364 id is the editor's assumption, though the file does flag it as low confidence. The Type 347G fire-control radar is missing as a separate sensor. Evidence: https://www.armyrecognition.com/archives/archives-naval-defense/naval-news-navy-2025/china-commissions-fourth-type-075-amphibious-assault-ship-hubei-to-launch-more-helicopter-led-raids
5. **CN_AOE_901 sensors null (minor, completeness).** Wikipedia lists a "Type 347 radar, ZGJ-1B electro-optical system, and ZFJ-1A fire control system" (the CIWS directors). Correction: add the Type 347 fire-control radar at low confidence. Evidence: https://en.wikipedia.org/wiki/Type_901_fast_combat_support_ship
6. **CN_LPD_071 performance.cruise_speed_kn = 18, medium (minor, calibration).** No source calls 18 kn the cruise speed. Janes, Navtech and Wikipedia give 18 kn only as the speed at which the 10,000 nm range applies. The note admits this. Correction: confidence low. Evidence: https://www.naval-technology.com/projects/type-071-landing-platform-dock-lpd/
7. **CN_LHD_075 troops max = 1,200 (minor).** seaforces gives "up to 1600 embarked soldiers". The note mentions this, but the max omits it. Correction: max 1,600, or say why it is excluded. Evidence: https://seaforces.org/marint/China-Navy-PLAN/Amphibious/Type-075-Yushen-class.htm
8. **CN_LPD_071 vehicle_capacity = 60, low (minor, under-confident).** Janes ("about 60 if no hovercraft") and Wikipedia agree, so medium would be justified. Evidence: https://www.janes.com/osint-insights/defence-and-national-security-analysis/china-evolves-amphibious-capabilities-with-regional-implications
9. **Coined ids not in roster.json (minor).** CN_RADAR_360, CN_HELO_Z8C, CN_LCAC_726, CN_UAV_BZK005 and others are referenced but absent from the roster. They need to be added there or remapped.
10. **CN_LHD_076 status.in_service = 0 (minor, unverified currency).** This is correct as of NMF on 17 Nov 2026, which forecast commissioning in 3-6 months. I could not check 17 Nov to 8 Dec 2026 because the search budget was exhausted, and it should be re-checked before release. Evidence: https://maritimeindia.org/the-pla-navy-prepares-for-a-taiwan-contingency/
11. **crs-rl33153-2025 source URL (minor, link rot).** https://sgp.fas.org/crs/row/RL33153.pdf now returns an empty body. Consider adding the congress.gov product URL as well.

## Resolution

Fix pass 2026-12-08. The file had not been touched by an earlier pass, so every finding below was handled in this pass. Web tools: WebSearch and WebFetch both worked. Naval News and congress.gov returned 403 to WebFetch. Validator after the edits: 0 errors, 0 warnings.

1. **CN_AOR_903A in_service: accepted, recorded as a range.** I re-opened NMF (25 Jul 2026). It says "eight of the modified Type 903As" for 2013-2019, then "between four to six" added since 2021. Wikipedia's ship table lists nine active 903As (seven from the first run plus 892 and 893). China Defense Blog (20 Feb 2026) reports 892 and 893 commissioned and "now 11" Type 903/903A in service. A Naval News (Mar 2026) search-result excerpt says at least 14 in the family once the observed hulls all enter service. I kept the value at 9 because no source names a commissioned 903A after 893. The range is now min 9 / max 14 and confidence is low. I added two sources (`chinadefenseblog-903a-2026`, `navalnews-903-induction-2026`), and the note explains the disagreement.
2. **CN_AGI_815A "no hangar": accepted.** Wikipedia says of the Type 815 that "there is a hangar for a helicopter" and says nothing about aviation on the 815G/815A. I set `hangar` to null and rewrote the note to say the 815A hangar is unconfirmed.
3. **Zhaotou CN_GUN_PJ17: accepted.** The count of 2 x 30 mm stays. The note now says the H/PJ-17 id is an editorial assumption that no source states.
4. **CN_LHD_075 CN_RADAR_364 / Type 347G: accepted.** I re-opened Army Recognition. It names the "H/LJQ-368 X-band active phased array radar", a "Type 347G fire control radar" and a Type 754 ATC radar. The CN_RADAR_364 note now says it is an assumed stand-in. I added a descriptive sensor entry (sensor_id null, because the roster has no Type 347 id) for the Type 347G director and the Type 754 radar.
5. **CN_AOE_901 Type 347: accepted.** Naval Technology says the ship has an "upgraded Type 347 radar, ZGJ-1B electro-optical system and ZFJ-1A fire control system", and Wikipedia's infobox agrees. The Type 347 / ZGJ-1B / ZFJ-1A suite is now its own low-confidence sensor entry (sensor_id null, no roster id), separate from the navigation radars.
6. **CN_LPD_071 cruise_speed_kn: accepted.** Janes says "a cruising range of 10,000 n miles at 18 kt", which describes a range condition, not a cruise speed. Confidence is now low and the note explains this.
7. **CN_LHD_075 troops max: accepted.** seaforces says "up to 1600 embarked soldiers", so the max is now 1,600. The value stays 900 because 800-1,200 is the consensus.
8. **CN_LPD_071 vehicle_capacity: accepted.** Janes ("about 60 armoured vehicles", without hovercraft) and the Wikipedia infobox ("60 armoured fighting vehicles") agree. Confidence is now medium.
9. **Coined ids not in roster: rejected for this file.** CN_RADAR_360, CN_HELO_Z8C and CN_LCAC_726 are still missing from roster.json. CN_RADAR_360 is also used in cn/platforms.surface.2.json and game/DERIVATION.md. Remapping them here would break that consistency, and this pass may only edit this file, so the roster must be fixed separately. CN_UAV_BZK005 is already in the roster (line 240).
10. **CN_LHD_076 in_service = 0: checked, value kept.** A People's Daily / Xinhua report of 6 Dec 2026 says the ship "will soon be commissioned" as planned. A search found no report of a commissioning ceremony as of 2026-12-08. I kept the value at 0, added `peoplesdaily-sichuan-2026` and updated the note.
11. **CRS URL link rot: not fixed.** The FAS URL still returns an empty body. crsreports.congress.gov returned 403, the congress.gov external-products PDF path returned 404, and the congress.gov product page returned 403. Search turned up no working copy of the April 2025 edition, so the source record is unchanged. The figures were already checked against a copy of the same report text.
