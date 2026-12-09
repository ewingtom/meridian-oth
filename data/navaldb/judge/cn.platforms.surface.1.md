# Judge report: cn/platforms.surface.1.json

Audited 2026-12-08. Scope: 7 entries: CN_CV_LIAONING, CN_CV_SHANDONG, CN_CV_FUJIAN, CN_CG_055, CN_DDG_052D, CN_DDG_052DL, CN_DDG_052C.
Validator: `node scripts/navaldb-validate.mjs` reports 7 entries, 152 datums, 0 errors and 0 warnings.

**Web access note.** WebSearch had no budget left when this audit started. The shared per-turn limit was already used up, so not one search ran. All checks below use WebFetch on pages I chose myself (CSIS ChinaPower, CSIS Missile Threat, Naval Technology, Army Recognition, The War Zone, MP-IDSA, Janes, Seaforces, English and Chinese Wikipedia). I also downloaded the CRS RL33153 (24 Apr 2025) and DoD CMPR 2025 PDFs and grepped them. Naval News returned HTTP 403, so the `navalnews-plan-review-2025-surface` citation could not be audited.

## Verdict

This is a careful, well-calibrated file. Every figure I could re-derive for the weapon fits, VLS cell counts, dimensions and displacements matched the sources. That covers 112 cells (64 fore / 48 aft) on Type 055, 64 cells on the Type 052D, 48 HHQ-9 in 8 x 6 revolvers plus 8 YJ-62 on the Type 052C, and the HHQ-10 and Type 1130 counts on all three carriers. Carrier displacements of 60,000 / 66,000 / 80,000 t match CRS and CSIS, and Fujian's commissioning on 5 Nov 2025 matches Janes and CSIS. The source disagreements are recorded honestly as min/max ranges. I found no critical errors. The main problem is that the status counts are stale for this week. Chinese Wikipedia now lists Type 055 hulls 181 Harbin (December 2026) and 183 Zhuhai (6 December 2026) as in service, and English Wikipedia's infobox shows 11 active including Zhuhai. The file's best value is still 10, with hulls named "180-183". Chinese Wikipedia also lists 111 Xinyang as an in-service Type 052DL. The remaining findings are small citation and wording slips. Score: 8.5/10.

## Figures independently checked

| Entry | Field | File value | My value | Source | Agree? |
|---|---|---|---|---|---|
| LIAONING | displacement_full_t | 60,000 (58,900-66,000) | about 60,000 t (CRS); 60,000 metric / 66,000 short tons (CSIS); 60,900 t (en-wiki); about 59,000 t (zh-wiki) | https://sgp.fas.org/crs/row/RL33153.pdf ; https://chinapower.csis.org/aircraft-carrier/ | Agree |
| LIAONING | length / beam | 304.5 / 75 m | 304.5 / 75 m (CSIS table); 306.4 / 74.4 m (en-wiki) | https://chinapower.csis.org/china-aircraft-carrier-type-001a/ | Agree |
| LIAONING | max_speed_kn | 29 (29-32) | 29 kn CSIS; 32 kn en-wiki; 29-30 kn zh-wiki | CSIS 001A page; https://en.wikipedia.org/wiki/Chinese_aircraft_carrier_Liaoning | Agree |
| LIAONING | cruise_speed_kn | 20 | "typical speed of around 20 knots" | https://chinapower.csis.org/aircraft-carrier/ | Agree |
| LIAONING | crew | 1,960 + 626 air | 1,960 crew; 626 air group | CSIS 001A page | Agree |
| LIAONING | HHQ-10 rounds | 54 (3 x 18) | 3 x HQ-10 (18-cell) | CSIS 001A page | Agree |
| LIAONING | CIWS mounts | 3 x Type 1130 | 3 x Type 1130 | CSIS 001A page | Agree |
| LIAONING | ASW rocket launchers | 2, RBU-6000 vs RBU-12000 disputed | CSIS: 2 x RBU-6000; zh-wiki: RBU-12000 | CSIS; https://zh.wikipedia.org/wiki/辽宁号航空母舰 | Agree (dispute correctly recorded) |
| LIAONING | ski_jump_deg | 14 | 14 deg (CSIS and zh-wiki) | CSIS; zh-wiki | Agree |
| LIAONING | J-15 launch-weight note | 62,000 vs 100,000 lb | 62,000 lb vs 100,000 lb | https://chinapower.csis.org/aircraft-carrier/ | Agree |
| LIAONING | helicopters | 12 (10 Z-18 + 2 Z-9) | CSIS: 17 helicopters (Ka-28/Ka-31/Z-8 family) | CSIS 001A page | Partial: CSIS figure not recorded |
| SHANDONG | displacement_full_t | 66,000 (60,000-70,000) | about 66,000 t (CRS); 66,000-70,000 (CSIS table) | CRS; CSIS 001A page | Agree |
| SHANDONG | max_speed / ski-jump | 31 kn / 12 deg | 31 kn (expected) / 12 deg (TBC) | CSIS 001A page | Agree |
| SHANDONG | air wing | 40 incl. 36 fighters | "air wing of 40 aircraft that includes 36 fighters" | CRS | Agree |
| FUJIAN | displacement_full_t | 80,000 (80,000-85,000) | about 80,000 t (CRS, CSIS, MP-IDSA); 80,000-85,000 t (en-wiki) | CRS; https://chinapower.csis.org/china-type-003-fujian-aircraft-carrier/ ; https://idsa.in/publisher/issuebrief/chinas-fujian-aircraft-carrier-a-technological-leap-in-shipbuilding | Agree |
| FUJIAN | commissioned | 5 Nov 2025, Sanya | 5 Nov, Sanya; announced 7 Nov | https://www.janes.com/osint-insights/defence-news/air/china-commissions-fujian-aircraft-carrier | Agree |
| FUJIAN | catapults | 3 EM | "three electromagnetic rails" (MP-IDSA); 3 (en- and zh-wiki) | MP-IDSA; https://en.wikipedia.org/wiki/Chinese_aircraft_carrier_Fujian | Agree |
| FUJIAN | HHQ-10 | 4 x 24 = 96 | "four HQ-10 24-cell" systems | MP-IDSA | Agree |
| FUJIAN | CIWS | 4 x Type 1130 | four Type 1130 (MP-IDSA, zh-wiki) | MP-IDSA; https://zh.wikipedia.org/wiki/福建号航空母舰 | Agree |
| FUJIAN | length / beam / draft | 316 / 76 / 11 m | 316 / 76 m (both wikis), draft about 11 m (zh-wiki) | wiki pages | Agree |
| FUJIAN | max speed / range / crew | 30 (30-31) kn / 8,000-10,000 nm / 3,000 | 30 kn en-wiki, 31 kn zh-wiki; 8,000-10,000 nm; about 2,000 + 1,000 | wiki pages | Agree |
| FUJIAN | air wing / KJ-600 | 52 (40-60) / 4 | 40 fixed-wing plus helicopters (Janes); 50-60 (MP-IDSA); about 60, 4 KJ-600, 36-40 J-15T/J-35, 4 J-15DT (zh-wiki) | Janes; MP-IDSA; zh-wiki | Agree |
| FUJIAN | construction start | March 2017 CSIS / 2016 Janes | CSIS: March 2017; Janes: "laid down in 2016" | CSIS; Janes | Agree |
| FUJIAN | fleet | Southern Theater | "part of the South Sea Fleet of the Southern Theatre Command Navy" | MP-IDSA | Agree |
| CG_055 | in_service | 10 (10-12) | zh-wiki: 109 and 110 commissioned 8 Mar 2026; 181 Harbin listed in service (Dec 2026); 183 Zhuhai listed in service (6 Dec 2026). en-wiki infobox: 11 active incl. 183 Zhuhai | https://zh.wikipedia.org/wiki/055型驱逐舰 ; https://en.wikipedia.org/wiki/Type_055_destroyer | **Disagree (stale)** |
| CG_055 | building_or_planned | 4 | zh-wiki: 182 on trials and 184 fitting out, both expected end-2027 (that is 2, if 181 and 183 are in service) | zh-wiki | **Disagree (stale)** |
| CG_055 | vls.cells / split | 112, 64 + 48 | 112, 64 forward / 48 aft | https://www.twz.com/our-most-detailed-look-yet-at-chinas-type-055-super-destroyer ; https://chinapower.csis.org/china-naval-modernization/ ; Army Recognition | Agree |
| CG_055 | length / beam / draft | 180 / 20 / 6.6 m | 180 / 20 / 6.6 m | https://www.armyrecognition.com/archives/archives-naval-defense/naval-news-navy-2025/chinas-tenth-type-055-destroyer-starts-sea-trials-to-reinforce-carrier-protection-in-the-pacific | Agree |
| CG_055 | displacement | 13,000 (12,000-13,400) | 12,000-13,000 t (CRS, Army Recognition); 13,400 t (zh-wiki) | CRS; Army Recognition; zh-wiki | Agree |
| CG_055 | range | 5,000 nm | 5,000 nm at 12 kn | Army Recognition | Agree |
| CG_055 | HHQ-10 | 1 x 24 | 24-cell HQ-10 atop the hangar | TWZ; Army Recognition | Agree |
| CG_055 | decoys | 4 x 24 = 96 | four Type 726-series, 24 cells each | TWZ | Agree |
| CG_055 | torpedo tubes | 6 | two 324 mm triple tubes | Army Recognition | Agree |
| CG_055 | YJ-21 / 1,500 km | DoD via CRS; ~1,500 km from press via CRS | CRS quotes DoD on the April 2022 Renhai test and an Aug 2024 press report giving "approximately 1,500 kilometers" | CRS RL33153 | Agree |
| DDG_052D | in_service | 13 | 13 Type 052D (CRS, 2022); zh-wiki hull list shows 13 original hulls, 2014-2020 | CRS; https://zh.wikipedia.org/wiki/052D型驱逐舰 | Agree |
| DDG_052D | displacement | 7,500 (7,000-7,500) | "displaces about 7,500 tons" (CRS); 7,500 t (Naval Technology) | CRS; https://www.naval-technology.com/projects/luyang-052d-destroyers/ | Agree |
| DDG_052D | vls.cells | 64 (32 + 32) | 64, 32 fore / 32 aft (en-wiki, zh-wiki); CSIS says "similar" to Type 055 with no count; Naval Technology gives no count | en-wiki; zh-wiki | Agree |
| DDG_052D | decoys / torpedo tubes / diesels | 4 x 18 / 2 x Type 7424B triple / 6 MW | four 18-tube launchers; two Type 7424B triple; 2 x MTU 20V 956TB92 at 6 MW | Naval Technology | Agree |
| DDG_052D | CIWS rate note | Naval Technology 10,000 rpm | "H/PJ-12 ... 10,000 rounds per minute" | Naval Technology | Agree (the file rightly flags Naval Technology's internal inconsistency) |
| DDG_052DL | in_service | 22 (22-23) | zh-wiki: 23 lengthened hulls in service including 111 Xinyang (2026); family total 36 in service; 130 Shantou and 178 on trials | zh-wiki 052D | **Disagree (stale, within range)** |
| DDG_052DL | displacement / length | 7,700 (7,500-7,700) / 161 (159-162) | en-wiki 7,700 t / 162 m; zh-wiki 7,500 t / 159 m | en-wiki; zh-wiki | Agree |
| DDG_052C | HHQ-9 | 48 in 8 x 6 cold-launch | 48 in eight 6-cell VLS, cold launch | https://www.naval-technology.com/projects/luyangclassmissilede/ | Agree |
| DDG_052C | YJ-62 | 8 (2 x 4); 280 km note | 8 in two 4-cell launchers; 280 km | Naval Technology | Agree |
| DDG_052C | CIWS | 2 x Type 730 | two Type 730 | Naval Technology; en-wiki; Seaforces | Agree |
| DDG_052C | displacement / dims | 7,000 (6,600-7,000); 155 / 17 / 6 m | 7,000 t (en-wiki, Seaforces), 6,600 t (Naval Technology); 155 / 17 / 6 m | https://www.seaforces.org/marint/China-Navy-PLAN/Destroyers/Type-052C-Luyang-II-class-DDG.htm | Agree |
| DDG_052C | crew / range | 250 (220-280) / 4,500 (4,000-4,500) | 250 NT, 280 en-wiki, 220 Seaforces; 4,500 at 15 kn / 4,000 at 18 kn | NT; en-wiki; Seaforces | Agree |
| DDG_052C | commissioning of lead ship | 2004 vs 2005 disputed | en-wiki 18 July 2004; Seaforces 18 Oct 2005 | en-wiki; Seaforces | Agree (dispute recorded) |

## Citation audit

| Datum | Cited source | Result |
|---|---|---|
| Liaoning displacement, air wing, 24 fighters | crs-rl33153 | Supported: "about 60,000 tons ... 30 or more ... including 24 fighters" |
| Liaoning cruise speed 20 kn | csis-chinapower-liaoning | Supported |
| Liaoning range note: "CSIS states an endurance of about six days at sea" | csis-chinapower-liaoning | **Not found** on the page as fetched. The CSIS page gives the 20 kn typical speed but no six-day endurance figure. The same claim is repeated in the Shandong range note. |
| Liaoning HHQ-10 / CIWS / ski-jump / crew | csis-chinapower-shandong | Supported (comparison table) |
| Liaoning FL-3000N 9 / 6 km, Type 1030 at 9,000 rpm, 24-tube decoys | navaltech-liaoning | Supported |
| Liaoning "2014 press listing" of 24 J-15 / 6 Z-18F / 4 Z-18J / 2 Z-9C | wiki-liaoning | Not confirmed in the 100k characters read. The infobox now shows 36 J-15, 4 Z-18 and 2 Z-9 ("40+"). The listing may sit further down the article (unread). Unverified, not counted as a failure. |
| Shandong 66,000 t; 40 aircraft / 36 fighters | crs-rl33153 | Supported |
| Fujian 80,000 t | crs-rl33153, csis-chinapower-fujian, idsa | Supported by all three |
| Fujian HHQ-10 4 x 24, 4 x Type 1130, 6-tube ATT, 24/32-cell 122 mm launcher, 12-cell anti-swimmer launcher | idsa-fujian-issue-brief-2025 | Supported |
| Fujian commissioning and nine sea trials; 2016 construction start | janes-fujian-commissioned-2025 | Supported |
| Fujian air wing composition (J-35, J-15T, J-15D, Z-20, KJ-600, UAVs) | dod-cmpr-2025 | Supported (p. 21). "Six aircraft carriers by 2035 for a total of nine" is also supported. |
| Shandong in Southern Theater | dod-cmpr-2025 | Supported (p. 89 lists an "aircraft carrier" among Southern Theater Command units) |
| Type 055 YJ-21 April 2022 test and 1,500 km | crs-rl33153 | Supported (DoD quote plus the Aug 2024 press quote) |
| Type 055 displacement 12,000-13,000 | crs-rl33153 | Supported |
| Type 055 112 cells, 24-cell HQ-10, 4 x 24 decoys, H/PJ-38, "Type 364B" typo | twz-type055-detailed-look | Supported. The "590.5 ft" quote is paraphrased; the page says "just over 590 and a half feet". |
| Type 055 dimensions, 5,000 nm at 12 kn, cost, 40% larger panels | armyrec-type055-tenth-2025 | Supported |
| Type 052D Naval Technology fit (decoys, tubes, diesels, MGK-335MS-E, 517H) | navaltech-type052d | Supported |
| Type 052DL "informally called" / "new anti-stealth radar" | csis-chinapower-naval-modernization | Supported (the wording is "some reports informally refer to as the Type 052DL") |
| YJ-18A 220-540 km, Mach 0.8 / 2.5-3.0, Renhai and Luyang III | csis-mt-yj18 | Supported |
| Type 052C fit, 14,000 nm misprint | navaltech-type052c | Supported. The file correctly disregards the 14,000 nm figure. |
| Type 052C dimensions, crew 220, 4,000 nm at 18 kn | seaforces-type052c | Supported |
| Naval News 2025 review (Type 055 batch size; 052DM deliveries) | navalnews-plan-review-2025-surface | **Could not audit**: HTTP 403 |

## Calibration

- The confidence labels follow SCHEMA.md. Data resting only on reliability-C sources are capped at `low`: 052D/052DL VLS 64 and HHQ-10 24, and Shandong HHQ-10. That is strictly correct under the rules, even though the figures are universally reported. Upgrading them would need a B or A source that states the count, and none of the B sources I opened (Naval Technology, CSIS) gives the 052D cell count.
- `estimate=true` is applied sensibly to displacements and speeds, and min/max ranges record real source spreads.
- Liaoning `displacement_full_t` is `high` with `estimate=true`. That is fine, since CRS and CSIS independently agree on about 60,000 t.

## Findings

1. **CN_CG_055 status.in_service (major).** The value is 10, but as of 2026-12-08 Chinese Wikipedia lists 181 Harbin (commissioned December 2026) and 183 Zhuhai (6 Dec 2026, citing a MND naming announcement) as in service. English Wikipedia's infobox shows 11 active, including 183 Zhuhai. Best value 11-12, with low-medium confidence because the page flags its own list as under-sourced. Hull names 181 Harbin and 183 Zhuhai should be added.
   Sources: https://zh.wikipedia.org/wiki/055型驱逐舰 ; https://en.wikipedia.org/wiki/Type_055_destroyer
2. **CN_CG_055 status.building_or_planned and status.note (minor).** The value is 4, and the note says Chinese Wikipedia lists the hulls as "unnamed hulls 180-183". Chinese Wikipedia actually lists 181 Harbin, 182 Qingdao, 183 Zhuhai and 184 (unnamed), and there is no hull 180. If 181 and 183 have commissioned, 2 remain (182 and 184, both expected end-2027). Source: https://zh.wikipedia.org/wiki/055型驱逐舰
3. **CN_DDG_052DL status.in_service (minor).** The value is 22, but Chinese Wikipedia now lists 111 Xinyang as in service (2026), giving 23 lengthened ships (36 in the whole family). building_or_planned should fall from 3 to 2 (130 Shantou and 178 on trials, expected mid-2027). The max of 23 already covers this, but the best value and hull list are stale. Source: https://zh.wikipedia.org/wiki/052D型驱逐舰
4. **CN_CV_LIAONING performance.range_nm note and CN_CV_SHANDONG range note (minor, citation).** The claim that "CSIS states an endurance of about six days at sea before refuelling" is not on the cited CSIS page, https://chinapower.csis.org/aircraft-carrier/, which gives only the 20 kn typical speed and the steam-plant critique. Remove the claim or cite a page that states it.
5. **CN_CV_FUJIAN signature.acoustic_basis (minor).** The text is copied from Liaoning ("built to 1980s Soviet-derived standards"), which is wrong for an indigenously designed carrier. CSIS calls Fujian "China's first indigenously designed carrier" and DoD calls it "the PLAN's first indigenously designed aircraft carrier". Rewrite as a generic conventional steam-plant judgement. Sources: https://chinapower.csis.org/china-type-003-fujian-aircraft-carrier/ ; DoD CMPR 2025 p. 21.
6. **CN_CV_LIAONING aviation helicopters (minor).** CSIS (citing IISS) lists 17 helicopters (Ka-28/Ka-31/Z-8 family) against the file's 12. That figure should go into the note or a min/max. The en-wiki infobox now gives 36 J-15 / 4 Z-18 / 2 Z-9, not the "2014 listing" the file quotes. Source: https://chinapower.csis.org/china-aircraft-carrier-type-001a/

No critical errors were found. The weapon classes, launcher and cell counts, guidance notes, and missile and radar designations all check out against the sources.

## Resolution

Applied 2026-12-08. The web-search budget ran out after one query, so the checks below used WebFetch on the judge's evidence pages and the file's own citations: zh-wiki 055 and 052D, en-wiki Type 055 and Liaoning, and the CSIS ChinaPower Liaoning and Type 001A pages. Validator: 0 errors, 0 warnings.

1. **CN_CG_055 status.in_service: accepted (best value 11, range 10-12).** zh-wiki lists 183 Zhuhai as commissioned on 6 Dec 2026, citing the PRC Ministry of National Defense. It lists 181 Harbin as active, but gives the commissioning date only as "Dec 2026". The en-wiki infobox shows 11 active and lists Zhuhai but not Harbin. The value is now 11, with min 10 and max 12, and confidence has dropped to low because the zh-wiki table is tagged as under-sourced. Hulls 181 Harbin and 183 Zhuhai have been added, and the fleets field has been updated.
2. **CN_CG_055 building_or_planned / note: accepted.** zh-wiki lists 181, 182 Qingdao, 183 Zhuhai and 184 (unnamed), and has no hull 180. 182 is on trials and 184 is fitting out, both expected at the end of 2027. The value is now 2, with low confidence. The note says it would be 3 if Harbin has not yet commissioned, and records the en-wiki infobox's stale "4 building". The status note's pennants and names have been corrected, and Seaforces' 111-114 scheme is kept as the disputed alternative.
3. **CN_DDG_052DL status.in_service: accepted.** zh-wiki lists 111 Xinyang as in service (commissioned 2026, no day given), with 36 of the 38-hull family in service. The value is now 23, with min 22 kept and medium confidence. Xinyang has been added to hull_names. building_or_planned is now 2: 130 Shantou and 178, both on trials and expected mid-2027.
4. **CN_CV_LIAONING range_nm note: accepted, with a correction to the judge.** The CSIS Liaoning page (chinapower.csis.org/aircraft-carrier/) does not state a six-day endurance, so the claim has been removed from the Liaoning range datum. The judge's suggestion that the claim has no source at all is not quite right: the CSIS Type 001A page says Shandong "is limited to six days at sea before refueling, which is similar to the Liaoning", although CSIS gives no source for it. The Liaoning note now mentions this only as a parenthetical attributed to the right page. The Shandong range note, whose value is still null, now quotes and cites that page (csis-chinapower-shandong).
5. **CN_CV_FUJIAN acoustic_basis: accepted.** The "1980s Soviet-derived" wording has been removed, and the text is now a generic judgement for a large conventional steam-turbine carrier. The same wording is kept for Shandong, which is a domestic derivative of the Soviet design.
6. **CN_CV_LIAONING helicopters: recorded as range.** A new datum, aviation.helicopters_total, has value 12, min 12, max 17 and low confidence. 12 comes from the 2014 listing carried by en-wiki, which is still the modelled loadout. 17 comes from the CSIS table that cites IISS ("17 Ka-28/Ka-31/Z-8S/Z-8JH/Z-8AEW"). The note flags that the CSIS table layout leaves it unclear whether that line refers to Liaoning or Shandong. It also records the current en-wiki infobox figures: 40+ aircraft, including 36 J-15, 4 Z-18 and 2 Z-9. The per-type counts in aircraft[] are unchanged, and the Z-18 note now points to the range.
