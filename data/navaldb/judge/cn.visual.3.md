# Judge report: cn/visual.3.json

Auditor: independent judge, 2026-12-08. File: `data/navaldb/cn/visual.3.json` (13 entries: CN_SSBN_094, CN_SSK_039, CN_SSP_039A, CN_SSP_039C, CN_SSK_KILO, CN_SSN_095, CN_SSBN_096, CN_FTR_J15, CN_FTR_J15T, CN_FTR_J35, CN_FTR_J20, CN_FTR_J16, CN_FTR_J11BH; 23 datums).

Validator: `node scripts/navaldb-validate.mjs` reports 0 errors and 0 warnings (high 0 / medium 6 / low 17; 8 estimates; 0 null).

Web access: WebFetch worked throughout. The shared WebSearch budget ran out on my first search, so every check below was done by opening the cited pages, plus pages I picked myself, with WebFetch. I could not run independent searches for 2026 news on a Type 096 hull or for PLAN Kilo Club-S fit. I note this where it applies.

## Verdict

This is a careful, well-hedged visual file. Every dimension I checked matches the cited source exactly: Type 094 135/137 m and 11.8/12.5/13 m, Song 74.9 x 8.4 m, Yuan 77.6 x 8.4 m, Kilo 72.6/73.8 x 9.9 m, J-15 22.28/14.70/7.4 m, J-35 17.3/11.5 m, J-20 20.3-20.5/12.88-13.5 m, J-16 21.9/14.7 m and J-11 21.9 m. The recognition cues also match: the 12-tube hump on the 094, the stepped sail on 320, the Yuan hump and sail sub-types, the chined 039C sail and the towed array in its rudder, the bow planes on the Kilo, the X-stern and pumpjet on the 095, the pitot, radome and launch bar on the J-15T, and the nose gear on the J-35 versus the J-35A. The 2026 Type 095 imagery details are correctly reported from Covert Shores, Army Recognition and TWZ. I found nothing critical. The main problem is a citation conflation on the Type 094 entry. The file says FAS analysed the CRS/US Navy 2010 photograph showing twelve open hatches. In fact the FAS 2007 article analysed a different, anonymous photograph from Chinese websites, and neither source says "two rows of six". The other findings are minor: stale 039C unit counts, J-15D side codes only partly supported, and a few estimate and confidence flags that do not match the sources (J-15 dimensions are marked "estimated" on Wikipedia; the J-11BH length is the J-11A figure carried over). Score: 8.5/10.

## Figures independently checked

| Entry | Field | File value | My value | Source URL | Result |
|---|---|---|---|---|---|
| CN_SSBN_094 | length_m | 135 (135-137) | 135 (FAS, Seaforces); 137 (Wikipedia, Naval Encyclopedia) | https://nuke.fas.org/guide/china/slbm/type_94.htm ; https://www.seaforces.org/marint/China-Navy-PLAN/Submarines/Type-094-Jin-class.htm ; https://en.wikipedia.org/wiki/Type_094_submarine | agree |
| CN_SSBN_094 | beam_m | 12.5 (11.8-13) | 12.5 Seaforces; 13 Wikipedia; 11.8 Naval Encyclopedia | as above + https://naval-encyclopedia.com/modern/china/type-094-jin-class-ssbn.php | agree |
| CN_SSBN_094 | missile_hatches | 12 | 12 missiles (Wikipedia, Seaforces); "wide-open hatches of 12 launch tubes" (FAS 2007) | https://fas.org/publication/a_closer_look_at_chinas_new_ss/ | agree (confidence could be high) |
| CN_SSBN_094 | boats in service | six | Wikipedia: 6 active, 2 building | https://en.wikipedia.org/wiki/Type_094_submarine | agree |
| CN_SSBN_094 | propeller | single shaft, 7 blades | 7-blade, single shaft (Seaforces) | Seaforces URL above | agree |
| CN_SSBN_094 | hull numbers | 411-414, 420, 421 | Seaforces 411, 412, 413, 414, 420, 421 | Seaforces URL above | agree |
| CN_SSBN_094 | tail / tubes / sail planes | asymmetric cruciform tail; 6 TT 4 over 2; sail planes ~11 m | same | Naval Encyclopedia URL above | agree |
| CN_SSBN_094 | 094A sail / limber holes | fillet at leading-edge root; fewer limber holes on boats 5-6 | same | Wikipedia; https://www.hisutton.com/New-20Chinese-20Type-094A-20SSBN.html | agree |
| CN_SSBN_094 | Xia comparison | ~10 m longer than Xia | "approximately 10 meters longer" | FAS nuke URL | agree |
| CN_SSK_039 | length / beam / draft | 74.9 / 8.4 / 5.3 m | 74.9/8.4/5.3 (Wikipedia); 75/8.4/5.3 (Naval Technology) | https://en.wikipedia.org/wiki/Type_039_submarine ; https://www.naval-technology.com/projects/song/ | agree |
| CN_SSK_039 | hull numbers | 314-316, 320-329 | 320; 321-325; 314-316, 326-329 | Wikipedia Type 039 | agree |
| CN_SSK_039 | sail cue | stepped sail only on 320; "primary visual cue" | same quote | Wikipedia Type 039 | agree |
| CN_SSK_039 | propeller | large skewed 7-blade | 7-bladed, skewed | Naval Technology | agree |
| CN_SSP_039A | length / beam / draft | 77.6 / 8.4 / 6.7 m | 77.6 / 8.4 / 6.7 m | https://en.wikipedia.org/wiki/Type_039A_submarine ; https://www.seaforces.org/marint/China-Navy-PLAN/Submarines/Type-039A-Yuan-class.htm | agree |
| CN_SSP_039A | hull numbers | 330-347 (039B 334-347) | Seaforces 330-347; Wikipedia 330-346 | as above | agree (sources differ by one hull) |
| CN_SSP_039A | sail sub-types | 039A sharp top; 039AG/B rounded with bulge; upgraded 039B fillets and three white lines | same | Wikipedia Type 039A | agree |
| CN_SSP_039C | length | ~77 m, est. | TWZ ~250 ft, ~3,600 t; Sutton: same hull size | https://www.twz.com/41230/chinas-latest-submarine-seems-to-have-lifted-its-sail-design-from-swedens-new-a26-class ; https://www.hisutton.com/Chinese-Type-039C-Yuan-Class-Submarine.html | agree |
| CN_SSP_039C | coating, towed array, aft casing, torpedo loading | rubberised untiled sail and casing; array through enlarged upper rudder; upper-tube loading | same | Sutton 039C URL | agree |
| CN_SSP_039C | units | "2 unknown units" (Seaforces) | Wikipedia: 3 commissioned, 5 more under development | Wikipedia Type 039A | disagree (stale) |
| CN_SSK_KILO | length / beam | 73.8 (72.6-73.8) / 9.9 m | 72.6 (877), 73.8 (636.3), beam 9.9 | https://en.wikipedia.org/wiki/Kilo-class_submarine | agree |
| CN_SSK_KILO | 364/365 status, hulls | decommissioned 2021; 366-375 active | decommissioned 2021; 366-367 636, 368-375 636M | Wikipedia Kilo | agree |
| CN_SSK_KILO | propeller blades | 6 (877) / 7 (636) | 6 / 7 | Wikipedia Kilo | agree |
| CN_SSN_095 | length | 110 (105-122), est. | Sutton 105-110 m; AR ~110 m; TWZ ~120 m for the Sept 2026 boat | https://www.hisutton.com/China-Type-095-Submarine-Launched.html ; https://www.armyrecognition.com/news/navy-news/2026/satellite-images-reveal-chinas-new-type-095-nuclear-attack-submarine ; https://www.twz.com/sea/chinese-next-generation-submarine-developments-spotted-in-new-satellite-imagery | agree |
| CN_SSN_095 | beam | ~12 m est. | "beam approaching 12 meters" | Army Recognition URL | agree |
| CN_SSN_095 | X-stern, pumpjet, no sail planes, bow openings, rectangular opening aft of sail, 12-16 VLS | as file | X-tail (Sutton, AR); pumpjet visible (TWZ); no fairwater planes (AR); two circular bow openings, rectangular opening 1 Sept later covered (TWZ); 12-16 (Sutton) | three URLs above | agree |
| CN_SSBN_096 | displacement | ~20,000 t est. | ~20,000 t submerged (Wikipedia); no hull identified in TWZ Sept 2026 article | https://en.wikipedia.org/wiki/Type_096_submarine | agree |
| CN_FTR_J15 | length / span / folded | 22.28 / 14.70 / 7.4 m | 22.28 / 14.70 / 7.4 m (marked "estimated" on Wikipedia) | https://en.wikipedia.org/wiki/Shenyang_J-15 | agree (estimate flag wrong) |
| CN_FTR_J15 | twin nose wheels, canards, hook, folding wings, probe | as file | same (RAeS) | https://www.aerosociety.com/news/red-dragon-flankers/ | agree |
| CN_FTR_J15T | no pitot, lighter canted-join radome, longer/wider oleo, launch bar, grab handles, WS-10 | as file | same | https://www.twz.com/air/chinas-j-15t-enhanced-carrier-based-flanker-officially-unveiled | agree |
| CN_FTR_J15T | J-15D codes | 93-94 (DH), 22-24 (DT) | TWZ shows only code '23' on a DT; no DH codes | https://www.twz.com/air/our-best-look-at-chinas-new-j-15dt-carrier-based-electronic-warfare-jet | partly unsupported |
| CN_FTR_J15T | grey fin caps = CATOBAR | as file | same | TWZ J-15DT URL | agree |
| CN_FTR_J35 | length / span / height | 17.3 / 11.5 / 4.8 m | 17.3 / 11.5 / 4.8 m (J-35 spec, attributed to AVIC) | https://en.wikipedia.org/wiki/Shenyang_J-35 | agree |
| CN_FTR_J35 | naval vs J-35A cues | twin nose wheel, launch bar, hook, folding and larger wing; J-35A single nose wheel, smaller wing, different fins | same | Wikipedia J-35 | agree |
| CN_FTR_J35 | Luneburg lens, 0011/0012, 3501 pitot, shark on fins | as file | same | https://www.twz.com/air/chinas-j-35-naval-stealth-fighter-looks-set-for-service | agree |
| CN_FTR_J20 | length / span / height | 20.4 (20.3-20.5) / 13.2 (12.88-13.5) / 4.45 | same, marked estimates | https://chinapower.csis.org/china-chengdu-j-20/ | agree |
| CN_FTR_J20 | serials, probe side, Luneburg lens, J-20A/J-20S, side bays | as file | same | https://en.wikipedia.org/wiki/Chengdu_J-20 | agree |
| CN_FTR_J16 | length / span / height | 21.9 / 14.7 / 6.36 | same | https://en.wikipedia.org/wiki/Shenyang_J-16 | agree |
| CN_FTR_J16 | probe, taller tails, light grey radome; J-16D no IRST or gun | as file | same | RAeS URL; Wikipedia J-16 | agree |
| CN_FTR_J11BH | length | 21.9 m (J-11A figure) | 21.9 m given for J-11A/J-11 only; no BH figures | https://en.wikipedia.org/wiki/Shenyang_J-11 | agree (estimate flag) |
| CN_FTR_J11BH | BG/BHG grey radome, AESA | as file | same | RAeS URL | agree |

## Citation audit (cited URL opened, figure checked against the page)

| Datum / claim | Cited source | Page supports it? |
|---|---|---|
| 094 length 135-137 | fas-nuke-type-094, seaforces-type-094, wiki-type-094 | Yes |
| 094 beam 11.8/12.5/13 | seaforces, wiki, navalencyclopedia | Yes |
| 094 12 hatches | fas-closer-look-jin, wiki-type-094 | Yes for 12. But FAS analysed an anonymous Chinese-website photo (2007), not the CRS/US Navy 2010 photo the text names. "Two rows of six" is in neither source. |
| 094 CRS photo provenance | commons-crs-094-photo | Yes: CRS RL33153 Fig. 1, provided by Navy OLA, December 2010 |
| 094A sail "blended like 093A", larger hump | hisutton-094a | Yes |
| Song 74.9 x 8.4 | wiki-type-039, navaltech-song | Yes (Naval Technology rounds to 75 m) |
| Yuan 77.6 x 8.4 | wiki-type-039a, seaforces-type-039a | Yes |
| 039C ~77 m | twz-039c-a26-sail, hisutton-039c | Yes |
| 039C coating, towed array, loading | hisutton-039c | Yes (main Sutton page). The second Sutton page (hisutton-039c-images) mentions only the sail and the rudder array. |
| Kilo 73.8 / 9.9 | wiki-kilo | Yes |
| 095 length and beam | hisutton-095, armyrecognition-095, twz-nextgen-subs-2026 | Yes. TWZ says it is unresolved whether the ~120 m boat is a later hull or the February boat. |
| 096 20,000 t | wiki-type-096 | Yes. The page gives a citation, so "unsourced in detail" is not quite accurate. |
| J-15 22.28/14.70/7.4 | wiki-j15 | Yes (Wikipedia marks them estimated) |
| J-15T features | twz-j15t-unveiled | Yes for pitot, radome, oleo, launch bar, handles, WS-10. EL strips and Zhuhai inert rounds are not in TWZ (they may come from CMA, which I did not open). |
| J-15D codes 93-94 / 22-24 | twz-j15dt | Only '23' is supported |
| J-35 17.3/11.5 | wiki-j35 | Yes |
| J-20 dimensions | csis-chinapower-j20 | Yes, verbatim |
| J-16 21.9/14.7 | wiki-j16 | Yes |
| J-11 21.9 | wiki-j11 | Yes, given for the J-11A |

19 datums or claims audited. 1 citation fails outright (the FAS/CRS conflation) and 1 is only partly supported (J-15D codes).

## Findings

1. **major** CN_SSBN_094.weapons_layout. The text says a photograph "released through CRS (US Navy-provided, 2010) and analysed by FAS shows twelve open hatches" in "two rows of six". The FAS article (October 2007) analysed an anonymous photo posted on Chinese websites. The CRS photo is a separate US Navy image from December 2010. Neither source states "two rows of six". The 12-hatch figure is correct, but the attribution conflates two photos. Fix: credit the 12 open hatches to the FAS 2007 photo, cite the CRS photo separately, and drop "two rows of six" or mark it as the researcher's own reading. Evidence: https://fas.org/publication/a_closer_look_at_chinas_new_ss/ ; https://commons.wikimedia.org/wiki/File:Jin_(Type_094)_Class_Ballistic_Missile_Submarine.JPG
2. **minor** CN_SSP_039C.paint.pennant_style. The unit count is stale. The file cites Seaforces "2 unknown units". Wikipedia lists three 039C boats commissioned and five more under development. Fix: record "2-3 boats (sources differ)". Evidence: https://en.wikipedia.org/wiki/Type_039A_submarine
3. **minor** CN_FTR_J15T.variants_visual. The codes "93-94 (J-15DH) and 22-24 (J-15DT)" are not supported by the cited TWZ article, which shows only code '23' on a J-15DT. Fix: cite the actual source (possibly CMA) or limit the claim to "e.g. 23". Evidence: https://www.twz.com/air/our-best-look-at-chinas-new-j-15dt-carrier-based-electronic-warfare-jet
4. **minor** CN_FTR_J15.reference_dimensions. Wikipedia marks the J-15 dimensions as estimated, but the file sets estimate=false. Fix: set estimate=true. Evidence: https://en.wikipedia.org/wiki/Shenyang_J-15
5. **minor** CN_FTR_J11BH.reference_dimensions.length_m. The 21.9 m figure is for the J-11A and the file assumes it carries over to the BH, yet estimate=false. Fix: set estimate=true. Evidence: https://en.wikipedia.org/wiki/Shenyang_J-11
6. **minor** CN_SSBN_094.reference_dimensions.missile_hatches. Calibration: FAS, Wikipedia and Seaforces agree on 12, and photographs confirm it, so the schema allows "high" where the file has "medium". Evidence: https://fas.org/publication/a_closer_look_at_chinas_new_ss/
7. **minor** CN_FTR_J35.reference_dimensions.wingspan_m. The note says it is "not stated whether naval or J-35A". Wikipedia gives the figures in the J-35 (naval) specification, attributed to AVIC. Fix: say the figures are the AVIC J-35 (naval) figures. Confidence could be medium. Evidence: https://en.wikipedia.org/wiki/Shenyang_J-35
8. **minor** CN_SSN_095.hull. "About 120 m for later hulls (TWZ)" overstates the source. TWZ says it is unresolved whether the ~120 m boat at Bohai is the February boat or a newer hull. TWZ also reports two newer "095A" hulls launched in late May/early June 2026 at Bohai and Jiangnan, which the entry could mention. Evidence: https://www.twz.com/sea/chinese-next-generation-submarine-developments-spotted-in-new-satellite-imagery
9. **minor** CN_SSBN_096.reference_dimensions note. "Wikipedia estimate, unsourced in detail" is wrong: Wikipedia attributes the ~20,000 t figure to a citation. The status, no hull identified as of the September 2026 TWZ article, is consistent with what I could check. With no search budget, I could not rule out later 2026 reports. Evidence: https://en.wikipedia.org/wiki/Type_096_submarine

Not verified (no search budget): PLAN 636M Club-S (3M-54E) fit, the J-15 low-visibility code change in September 2022, and the J-15T EL strips and SATCOM antenna (CMA blog not opened). Nothing I saw contradicts any of them.

## Resolution

Fix pass 2026-12-08. No finding had been dealt with before this pass. WebFetch and WebSearch both worked. I re-opened FAS 2007, Wikipedia (Type 039A, J-15, J-11, J-35, Type 096), TWZ (J-15DT, next-gen subs 2026), and searched for J-15D codes and 2026 Type 096 news. A new Janes source (17 Nov 2026) was found and added.

1. **Accepted.** CN_SSBN_094.weapons_layout. FAS 2007 confirmed: an anonymous photo from Chinese websites, "wide-open hatches of 12 launch tubes", and no arrangement stated. The 12-hatch count is now credited to the FAS 2007 photo. The CRS RL33153 Fig. 1 (US Navy, Dec 2010) photo is described separately, as the colour-sample image. "Two rows of six" is now marked as the researcher's own reading, both in the text and in distinguishing_features.
2. **Accepted.** CN_SSP_039C.paint.pennant_style. Wikipedia says "three units commissioned to date, with another five under development". The text now gives 2-3 boats, says the sources differ, and cites both Seaforces and Wikipedia (wiki-type-039a added to the entry's sources).
3. **Accepted.** CN_FTR_J15T.variants_visual. TWZ shows only '23' on a J-15DT. A search found no reliable source for the 93-94 / 22-24 ranges, only forum speculation. The text now says "e.g. '23' on a J-15DT", with no J-15DH codes confirmed.
4. **Accepted.** CN_FTR_J15 reference_dimensions. Wikipedia's section is headed "Specifications (estimated)". All three datums are now estimate=true, with a note added.
5. **Accepted.** CN_FTR_J11BH length_m. Wikipedia's specs are headed "Specifications (J-11A/J-11)" and give no length for the B or BH. Set estimate=true and reworded the note.
6. **Accepted.** CN_SSBN_094 missile_hatches. Confidence raised to high. FAS, Wikipedia and Seaforces agree, and imagery confirms it. Seaforces added as a source, plus a note.
7. **Accepted.** CN_FTR_J35 length and wingspan. Wikipedia's specs are headed "Specifications (J-35)" (naval variant), with data attributed to AVIC. The notes now say so, and confidence is raised to medium. estimate=true is kept, because it is a manufacturer figure that has not been measured independently.
8. **Accepted, and extended.** CN_SSN_095. The hull and variant text now say that TWZ leaves open whether the ~120 m boat is the February hull or a newer one. They also mention the two "095A" hulls launched in late May/early June 2026 at Bohai and Jiangnan. A new Janes source (17 Nov 2026) gives about 107 m for the first hull and about 122 m for the likely second and third hulls. That supports the existing range of 105-122 m. Value (110), min and max are unchanged. janes-095-third was added as a source.
9. **Accepted.** CN_SSBN_096 note. Wikipedia attributes ~20,000 t to Interesting Engineering (B. Tamim), and the note now says so. A web search found no 2026 Type 096 launch report. Janes (Nov 2026) and TWZ (Sept 2026) cover only Type 095 hulls at Huludao. The placeholder status is kept.

Validator after the fixes: 0 errors, 0 warnings (high 1 / medium 7 / low 15; 12 estimates; 0 null).
