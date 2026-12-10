# Judge report: `us/visual.4.json` (B-2A, F-15E/EX, E-3G/E-7A, KC-46A/KC-135)

Judge run: 2026-12-08. Validator: `node scripts/navaldb-validate.mjs data/navaldb/us/visual.4.json` gives 4 entries and 32 datums (16 high, 11 medium, 5 low; 1 estimate; 0 null), with **0 errors and 0 warnings**.

Research method: WebSearch was used once and its shared budget was already used up, so I could not search. All checks below were done with WebFetch on pages I chose myself: Northrop Grumman, Boeing, Air & Space Forces Magazine (almanac, weapons pages and news), Airforce Technology, FAS and Wikipedia. I did not inspect any photographs, so I did not judge colour, sheen or weathering. The file itself flags those as unverified.

## Verdict

This is a careful, honest file. Every dimension I re-derived matches a primary or tier-B page: B-2 172/69/17 ft from Northrop Grumman; F-15E 63.8/42.8/18.5 ft; E-3 152 ft 11 in / 145 ft 9 in / 41 ft 4 in, and its rotodome at 30 ft, 6 ft, 11 ft and 6 rpm; KC-46 from Boeing and Wikipedia; KC-135 from Air & Space Forces. The inventory figures match the Air & Space Forces 2026 Almanac (TAI as of 30 Sept 2025) exactly. Several 2026 claims are correct and properly sourced: the B-2 LRASM shot at Valiant Shield 26 against ex-USS Juneau on 27 June 2026, the F-15E from the 85th TES, the E-3 lost at Prince Sultan AB on 27 March 2026, the KC-135 crash in Iraq on 12 March 2026, the E-7A contracts of $2.43B (March 2026) and the FY27 request of $1.55B, the first F-15EX at Kadena on 15 Nov 2026, and RVS 2.0 slipping to early 2028.

The confidence labels are generally well calibrated. Disagreements between sources are recorded as min/max (E-3 height, KC-46 span and height, F-15EX count). Unverified shape and colour details are listed openly. I found no critical or major errors. The only findings are minor citation-precision issues and one unsupported date.

**Score: 9/10.**

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| US_BMR_B2 | wingspan | 52.4 m (172 ft) | 172 ft | https://www.northropgrumman.com/what-we-do/air/b-2-stealth-bomber/b-2-technical-details | agree |
| US_BMR_B2 | length | 21.0 m (69 ft) | 69 ft | same NG page; https://www.airforce-technology.com/projects/b2/ | agree |
| US_BMR_B2 | height | 5.18 m (17 ft) | 17 ft | NG page; Wikipedia spec 5.18 m | agree |
| US_BMR_B2 | engines | 4 x F118-GE-100 | 4 x F118-GE-100, 17,300 lb | NG page | agree |
| US_BMR_B2 | leading-edge sweep | 33 deg | "angled at 33°", trailing edge "double-W" | https://www.airforce-technology.com/projects/b2/ | agree |
| US_BMR_B2 | in_service | 19 (19-20) | TAI 20; Wikipedia 19 active; AV-12 lost 2008, AV-16 Spirit of Hawaii (10 Dec 2022) judged uneconomical to repair in May 2024 | https://www.airandspaceforces.com/article/2026-usaf-ussf-almanac-equipment-total-aircraft-inventory-tai/ ; https://en.wikipedia.org/wiki/Northrop_B-2_Spirit | agree |
| US_BMR_B2 | weapon loads | 16 x 2,000 lb / 80 x 500 lb / 16 JASSM / 2 GBU-57 | 16 GBU-31/JASSM; 80 Mk 82/Mk 62/GBU-38; up to two MOP | https://www.airandspaceforces.com/weapons-platforms/b-2/ ; Wikipedia | agree |
| US_BMR_B2 | Quicksink vs ex-Tarawa | 19 July 2024, RIMPAC | 19 July 2024 RIMPAC SINKEX, 2,000 lb class | https://www.airandspaceforces.com/b-2-low-cost-anti-ship-weapon-quicksink/ | agree |
| US_BMR_B2 | LRASM shot | 27 June 2026, Valiant Shield, ex-Juneau | 27 June 2026, Valiant Shield 26, ex-USS Juneau | https://www.airandspaceforces.com/b-2-fires-ship-killing-cruise-missile-lrasm/ | agree |
| US_BMR_B2 | kept into 2030s per FY27 request | yes | FY27 request: $1.35B modernisation through 2031, "into the next decade" | https://www.airandspaceforces.com/weapons/b-2/ | agree |
| US_BMR_B2 (B-21 tell) | two-wheel main gear, flush blended inlets, seamless windows | stated | stated | https://en.wikipedia.org/wiki/Northrop_Grumman_B-21_Raider | agree |
| US_FTR_F15E | length / span / height | 19.44 / 13.05 / 5.63 m | 63.8 / 42.8 / 18.5 ft | https://www.airandspaceforces.com/weapons-platforms/f-15e/ | agree |
| US_FTR_F15E | gun | M61A1, 500 rds, right wing root | M61A1, 500 rds | ASF page; https://en.wikipedia.org/wiki/McDonnell_Douglas_F-15E_Strike_Eagle | agree |
| US_FTR_F15E | CFT | 750 US gal, 6 stations, 2 rows of 3 | same | Wikipedia F-15E | agree |
| US_FTR_F15E | pods | nav pod right intake, targeting pod left | same | Wikipedia F-15E | agree |
| US_FTR_F15E | sweep / no LE flaps / dogtooth / no turkey feathers | 45 deg etc. | 45 deg, no LE flaps, dogtooth notch, no turkey feathers | https://en.wikipedia.org/wiki/McDonnell_Douglas_F-15_Eagle | agree |
| US_FTR_F15E | f15e_inventory | 217 | TAI 217 (ASF platform page 218); 236 built | TAI; ASF F-15E page | agree |
| US_FTR_F15E | f15ex_inventory | 22 (13-22) | TAI 13 (6 active, 7 ANG); Wikipedia "22 delivered" (undated) | TAI; https://en.wikipedia.org/wiki/Boeing_F-15EX_Eagle_II | agree |
| US_FTR_F15E | F-15EX: 2 extra stations, 12 AAMs, 29,500 lb, F110-GE-129, Legion IRST, blisters retained, first jets without CFTs | stated | all stated | ASF F-15EX page; Wikipedia F-15EX | agree (ASF wrongly prints F100-PW-229 for the EX; the file is right) |
| US_FTR_F15E | Kadena first F-15EX 15 Nov 2026, 36 planned | stated | stated | https://en.wikipedia.org/wiki/18th_Wing ; https://www.airandspaceforces.com/air-force-delays-f-15ex-deliveries-kadena/ | agree |
| US_FTR_F15E | Quicksink tests 2021/2022; 85th TES F-15E at Valiant Shield 2026 | stated | stated | ASF Quicksink and LRASM articles | agree |
| US_AEW_E3 | length / span | 46.61 / 44.42 m | 152 ft 11 in / 145 ft 9 in | https://en.wikipedia.org/wiki/Boeing_E-3_Sentry ; https://www.airforce-technology.com/projects/e3awacs/ | agree |
| US_AEW_E3 | height | 12.6 (12.5-12.74) | 41 ft 4 in (Wiki, FAS); 41.8 ft (ASF) | Wiki; https://www.airandspaceforces.com/weapons/e-3-awacs/ | agree |
| US_AEW_E3 | rotodome dia / thickness / clearance | 9.1 / 1.8 / 3.4 m | 30 ft / 6 ft / 11 ft (3.33-3.4 m) | https://man.fas.org/dod-101/sys/ac/e-3.htm ; aftech | agree |
| US_AEW_E3 | rotation | 6 rpm; 1 rev / 4 min idle | "six revolutions a minute"; once every four minutes at idle | aftech E-3 | agree |
| US_AEW_E3 | engines | 4 x TF33-PW-100A | same | ASF; Wiki | agree |
| US_AEW_E3 | in_service | 15 (14-16) | TAI 16; one destroyed 27 Mar 2026 (ASF weapons page; Wiki serial 81-0005); Wiki 14 operational | TAI; ASF E-3 weapons page; Wiki | agree |
| US_AEW_E3 | MC rate ~56% FY24; phase-out FY29 | stated | ~56% (news), 55% (weapons page); FY29 | ASF pages | agree |
| US_AEW_E3 | tail codes AK, ZZ | stated | 3rd OG AK; 18th OG ZZ; 962nd and 961st AACS fly E-3G | https://en.wikipedia.org/wiki/3rd_Wing ; https://en.wikipedia.org/wiki/18th_Wing | agree |
| US_AEW_E3 (E-7A) | dims 33.6 / 35.8 / 12.5 m; 2 x CFM56-7B | same | same | https://en.wikipedia.org/wiki/Boeing_E-7_Wedgetail | agree |
| US_AEW_E3 (E-7A) | $2.43B, 2 prototypes (Mar 2026); FY27 $1.55B, 5 EMD | stated | stated | Wikipedia E-7 | agree |
| US_AEW_E3 (E-7A) | first delivery slipped to 2028 | stated | not found on any page opened | Wikipedia E-7 (silent) | unsupported |
| US_TKR_KC46 | length | 50.5 m | Boeing 165 ft 10 in / 50.5 m; Wiki 165 ft 6 in | https://www.boeing.com/defense/tankers-and-transports/kc-46-pegasus ; https://en.wikipedia.org/wiki/Boeing_KC-46_Pegasus | agree |
| US_TKR_KC46 | span | 48.1 (47.5-48.1) | Wiki 48.1; Boeing "width" 47.5; ASF 156 ft | same + https://www.airandspaceforces.com/weapons/kc-46/ | agree |
| US_TKR_KC46 | height | 15.9 (15.9-16.1) | Wiki 15.9; Boeing 16.1 | same | agree |
| US_TKR_KC46 | offload rates | boom 1,200, WARP 400, CDS 400 gpm | same | Boeing | agree |
| US_TKR_KC46 | engines | 2 x PW4062, 62,000 lb | same | Boeing | agree |
| US_TKR_KC46 | 18 pallets; airframe mix | stated | 18 x 463L; 767-200ER fuselage + 767-300F wing/gear/door/floor + 767-400ER flaps | Boeing; Wiki | agree |
| US_TKR_KC46 | in_service | 107 (96-113) | TAI 96; Wiki 107 by July 2026, 113 built | TAI; Wiki | agree |
| US_TKR_KC46 | programme 188 + 75 | stated | 188 + 75 bridge | ASF KC-46 weapons page | agree |
| US_TKR_KC46 | RVS 2.0 six cameras, early 2028 | stated | six colour/IR cameras (weapons page); "begin fielding in early 2028" | ASF weapons page; https://www.airandspaceforces.com/kc-46-plan-readiness-boost-vision-system-2028/ | agree |
| US_TKR_KC46 | MC 50-62%; F-22 boom mishap 2025 | stated | 50% / 62% (2024); F-22 July 2025 | ASF pages | agree |
| US_TKR_KC46 (KC-135) | length / span / height | 41.53 / 39.88 / 12.7 m | 136.3 / 130.8 / 41.7 ft | https://www.airandspaceforces.com/weapons-platforms/kc-135/ | agree |
| US_TKR_KC46 (KC-135) | boom 1,100 gpm; 20 MPRS aircraft; CFM56-2/F108 | stated | same | ASF KC-135 page | agree |
| US_TKR_KC46 (KC-135) | in_service 375 (157/156/62) | stated | same | TAI; https://en.wikipedia.org/wiki/Boeing_KC-135_Stratotanker | agree |
| US_TKR_KC46 (KC-135) | 12 Mar 2026 loss over Iraq | stated | crashed in western Iraq; thought to involve another tanker | Wiki KC-135 | agree |

## Citation audit (cited URL opened, figure checked)

| Datum | Cited source | Page states it? |
|---|---|---|
| B-2 span/length/height | ng-b2-technical-details | Yes (172/69/17 ft) |
| B-2 sweep 33 deg | aftech-b2 | Yes |
| B-2 in_service | asf-tai-2026, wiki-b2-spirit | Yes (TAI 20; Wiki 19 and AV-16 retired) |
| B-2 LRASM date and target | asf-b2-lrasm-2026 | Yes |
| B-2 Quicksink | asf-b2-quicksink-2024 | Yes |
| F-15E dims | asf-wp-f15e | Yes |
| F-15E sweep 45 deg | wiki-f15-eagle | Yes |
| F-15E CFT 6 stations, 750 gal | wiki-f15e | Yes |
| F-15EX inventory | asf-tai-2026, wiki-f15ex | Yes (13; "22 delivered", undated) |
| F-15EX Kadena 15 Nov 2026 | wiki-18wg (listed in sources) | Yes. The wiki-f15ex page does not say it. |
| E-3 dims | wiki-e3-sentry, asf-weapons-e3, aftech-e3 | Yes |
| E-3 rotodome dims | fas-e3, aftech-e3 | Yes. Note that the FAS page gives a wrong span (130 ft 10 in) and length; the file correctly does not use them. |
| E-3 rpm | aftech-e3 | Yes. Wikipedia gives only 6 rpm, in a caption. |
| E-3 in_service (loss) | asf-e3-damaged-2026 | **Partly.** That article says "damaged", likely unrepairable, not "destroyed". "Destroyed" is on asf-weapons-e3 and Wikipedia, which are also cited. |
| E-7A contracts / FY27 | wiki-e7-wedgetail | Yes. The 2028 first delivery is not on that page. |
| KC-46 dims, rates | boeing-kc46, wiki-kc46 | Yes |
| KC-46 RVS 2028 | asf-kc46-rvs-2028 | Yes ("early 2028") |
| KC-135 dims | asf-wp-kc135 | Yes |
| KC-135 in_service 375 | asf-tai-2026, wiki-kc135 | Yes |

That is 19 citations audited. 0 fail outright and 1 is imprecise (the E-3 "damaged" article).

## Findings

1. **Minor, US_AEW_E3 `reference_dimensions.in_service` sources.** The file cites `asf-e3-damaged-2026` for an E-3 being "destroyed". That article only reports "significant damage" that "likely renders it unrepairable". The figure itself is right, because the ASF E-3 weapons page and Wikipedia both say destroyed (Wikipedia gives serial 81-0005 and a second aircraft damaged). Fix: attribute "destroyed" to `asf-weapons-e3` and `wiki-e3-sentry`, and keep the news article only for the attack itself. Evidence: https://www.airandspaceforces.com/key-e-3-awacs-aircraft-damaged-iranian-attack-saudi-air-base/
2. **Minor, US_AEW_E3 `e7a_wedgetail`.** The claim that "first delivery has slipped to 2028" is not stated on the Wikipedia E-7 page. That page gives no delivery date for the prototypes, and the cited Boeing and Northrop Grumman pages would not carry it. Fix: either cite a page that gives 2028 or remove the date. Evidence: https://en.wikipedia.org/wiki/Boeing_E-7_Wedgetail
3. **Minor, US_AEW_E3 `e7a_wedgetail` wording.** The file says "two large ventral strakes". The cited Wikipedia page calls them ventral fins, added to counterbalance the radar. This is a wording issue only. Evidence: https://en.wikipedia.org/wiki/Boeing_E-7_Wedgetail
4. **Minor, US_FTR_F15E `aviation_facilities`.** The text says "Wikipedia records" the first Kadena F-15EX on 15 Nov 2026. The source is the 18th Wing article (`wiki-18wg`); the F-15EX article does not say it. The fact is correct. Fix: make the attribution explicit. Evidence: https://en.wikipedia.org/wiki/18th_Wing
5. **Minor, US_FTR_F15E `f15ex_inventory`.** The value of 22 comes from an undated Wikipedia operator line (C reliability), while the dated tier-B TAI gives 13. The file records both as min/max with confidence low, which is correctly calibrated. Consider giving the dated figure as the value, or noting that 22 is at an unknown 2026 date. Evidence: https://www.airandspaceforces.com/article/2026-usaf-ussf-almanac-equipment-total-aircraft-inventory-tai/

## Confirmed and noteworthy

- Every dimensional datum agrees with its sources to within rounding.
- The 2026 operational events (B-2 LRASM, E-3 loss, KC-135 crash, E-7 funding, Kadena F-15EX arrival, RVS slip) are all real and correctly dated.
- The file rightly does not use the FAS E-3 length and span, which belong to other airframes.
- On the F-15EX engine, the file is right and the ASF F-15EX almanac page is wrong (ASF prints F100-PW-229; Wikipedia gives F110-GE-129).
- The roster lumps GJ-11 under `CN_UAV_BZK005`, and the file follows the roster correctly. `US_BMR_B21` is not in the roster; the file says so openly.

## Resolution

Fix pass run on 2026-12-08. WebSearch and WebFetch were both available. The file had not been changed by any earlier fix pass, so all five findings were still open. Validator after the fixes: 0 errors, 0 warnings (4 entries, 32 datums).

1. **E-3 `in_service` attribution: accepted.** I reopened the ASF E-3 weapons page. It says one aircraft "was destroyed by an Iranian attack on Prince Sultan Air Base, Saudi Arabia, on March 27, 2026." The note now attributes "destroyed" to that page and to Wikipedia (serial 81-0005). The 28 March news article is cited only for the attack itself, and its own "significant damage" wording is recorded. Value 15, range 14 to 16 and confidence low are unchanged.
2. **E-7A "first delivery has slipped to 2028": accepted, re-sourced and reworded.** The Wikipedia page does not give this date, as the judge said. Air & Space Forces (12 Aug 2024, https://www.airandspaceforces.com/air-force-boeing-2-5-billion-deal-e-7/) says the two prototypes, on a US$2.56B contract, are due "in fiscal 2028". I found no newer delivery date in the 2026 ASF reporting I opened (30 Apr, 20 May and 23 Jun 2026). The text now reads "delivery scheduled for fiscal 2028 … no newer date found". I removed the word "slipped" because I did not open a page that shows the slip. I also checked the FY2027 US$1.55B claim. The original FY27 request had zeroed E-7 funding (ASF, 30 Apr 2026). The US$1.55B came later as an amended request (ASF, 23 Jun 2026), and the text now says "amended FY2027 request (June 2026)". Two source records were added: `asf-e7-deal-2024` and `asf-e7-155b-2026`.
3. **"Ventral strakes" wording: accepted.** I changed it to "ventral fins … counterbalance the radar", matching Wikipedia, in three places: the `e7a_wedgetail` text, the P-8A confusable tell and the `unverified_details` item.
4. **F-15E `aviation_facilities` attribution: accepted.** The text now reads "the Wikipedia 18th Wing article records…". `wiki-18wg` was already in the entry's sources.
5. **F-15EX inventory: accepted, kept as a range.** The value is now 13, the dated tier-B figure (ASF Almanac TAI at 30 Sept 2025). The range 13 to 22 and confidence low are kept. I reopened Wikipedia: its operator line says "22 delivered out of 268 planned" with no date, and the same article elsewhere says "F-15EX= 17" built. That inconsistency is why 22 is kept only as the upper bound. The note explains that the true end-2026 figure is likely above 13.
