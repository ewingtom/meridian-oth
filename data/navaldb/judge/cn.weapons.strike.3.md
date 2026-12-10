# Judge report: cn/weapons.strike.3.json

Audited 2026-12-08. File generated 2026-12-04. Two entries: CN_ASM_CM302 (CM-302 export YJ-12, with HD-1 as a related system) and CN_ASM_YJ9 (YJ-9 / TL-10 family). The validator reports 0 errors and 0 warnings (33 datums: 0 high, 6 medium, 27 low; 13 estimates; 9 null). I had working web access (WebSearch and WebFetch).

## Verdict

This is a careful, well-hedged file. Its CM-302 figures (280-290 km declared range, Mach 3 class, 250 kg SAP warhead, INS/BeiDou + datalink + active radar, 2 x 2 launchers = 4 rounds per Type 054A/P, Algerian coastal delivery in 2022, Reuters report of 24 Feb 2026 on Iran) and its baseline YJ-9 figures (15 km from helicopters, about 105 kg, 30 kg warhead, Mach 0.8-0.85, 4 rounds on the Z-9D) match what I found independently. Most citations check out. The file's main weakness is that it is out of date on the YJ-9 extended-range version. In October 2026, Army Recognition and Defence Security Asia reported the YJ-9ER, shown at the Egypt International Airshow 2026, at about **30 km from a helicopter and 60 km from fixed-wing aircraft**. They also put the baseline YJ-9 at **30 km from fixed-wing aircraft**. The file instead models 50 km from a helicopter for the extended-range version. That 50 km is a Tencent self-media writer's own estimate, yet the file labels it `estimate: false`. The file also suggests the YJ-9 seen on the Z-20F at the Fujian commissioning was the extended-range version, but its cited source does not say that. Smaller problems: the CM-302 launch weight, length and diameter are left null although Quwa publishes figures; the CM-302 cruise speed cites zh-Wikipedia, which gives about Mach 2, not 3; and the HD-1 range note dates Fatah-3 to a March 2024 parade, which conflicts with the "revealed May 2026" wording elsewhere in the entry. Score: 7/10.

## Independently checked figures

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| CM302 | range_km | 290 (280-290) | 280 km (CASIC via Janes/Wiki; Quwa "approximately 280 km"); about 290 km (Reuters relay) | https://quwa.org/pakistan/munitions/cm-302-supersonic-anti-ship-cruise-missile/ ; https://en.wikipedia.org/wiki/YJ-12 | Agree (the min/max covers both; 280 is the manufacturer figure, so it would be the better headline value) |
| CM302 | speed_cruise_mach | 3 (1.5-4) | Mach 2.5-3 cruise, up to Mach 4 reported at altitude (Quwa); "three times the speed of sound" (AA) | Quwa as above; https://www.aa.com.tr/en/asia-pacific/game-changing-chinese-missile-to-pakistan-a-deterrent-/1362546 | Agree |
| CM302 | speed_terminal_mach | 3 (2.5-4) | zh-Wiki: terminal limit Mach 4; Sina: about Mach 4 terminal | https://zh.wikipedia.org/wiki/鹰击-12 | Agree (within range) |
| CM302 | warhead_kg | 250 (250-300) | 250 kg (Quwa; en-Wiki CM-302); 250-300 kg (zh-Wiki YJ-12) | Quwa; en-Wiki | Agree |
| CM302 | guidance | INS+BeiDou, datalink, ARH | INS/BeiDou midcourse, datalink update, active radar terminal | Quwa; en-Wiki | Agree |
| CM302 | seeker_range_km | 50 (40-50) | 40-50 km activation (zh-Wiki); about 50 km (Sina) | zh-Wiki; http://mil.news.sina.com.cn/china/2016-10-31/doc-ifxxfysn8253481.shtml | Agree |
| CM302 | launch_weight_kg | null | 2,000-2,500 kg (Quwa, CM-302) | Quwa | Disagree (wrongly nulled) |
| CM302 | length_m / diameter_m | null / null | about 7 m / 0.7 m (Quwa); 6.3 m air round (Sina) | Quwa | Disagree (wrongly nulled) |
| CM302 | ioc_year | 2022 (2021-2022) | Tughril first commissioned in Shanghai on 8 Nov 2021, formally on 24 Jan 2022; Quwa says c. 2021 | https://en.wikipedia.org/wiki/Tughril-class_frigate | Agree |
| CM302 | Type 054A/P fit | 2 twin launchers = 4 | "2 x 2-cell CM-302" | Tughril-class Wiki; Quwa | Agree |
| CM302 | Algeria | coastal, delivered 2022 | "Coastal defense; delivered in 2022" (IISS MB 2024 p.344) | https://en.wikipedia.org/wiki/Algerian_National_Navy | Agree |
| CM302 | Iran | Reuters 24 Feb 2026, close to deal; MFA unaware | Same | Infocast/Yahoo HK (cited URL) | Agree |
| HD-1 | range / speed / weight / length / dia / warhead | 290 / M2.2-3.5 / 2,200 / 8.3 / 0.375 / 240-400 | Identical | https://en.wikipedia.org/wiki/HD-1 | Agree |
| HD-1 | Fatah-3 test | ARFC test announced 18 Nov 2026, HD-1C-based | Same | https://quwa.org/pakistan-missile-news/pakistan-army-test-fires-fatah-3-supersonic-cruise-missile/ | Agree |
| YJ9 | range_km | 15 (15-25) | 15 km (Army Recognition 2021); 15 km from a helicopter and **30 km from fixed-wing aircraft** (Army Recognition, 18 Oct 2026; DSA, 19 Oct 2026); 4-25 km (Wiki infobox) | https://armyrecognition.com/focus-analysis-conflicts/navy/naval-technology/chinese-navy-conducts-firring-test-of-new-yj-9-anti-ship-missile-from-z-9d-naval-helicopter ; https://www.armyrecognition.com/news/navy-news/2026/china-unveils-yj-9er-anti-ship-missile-with-double-range-against-fast-moving-warships | Value agrees; max is stale (should be 30) |
| YJ9 | range_extended_km | 50 (50-60), estimate=false | YJ-9ER: **30 km from a helicopter**, 60 km from fixed-wing aircraft (EIAS 2026 reporting); Tencent: 60 km max, and "about 50 km" from a helicopter as the writer's own estimate | AR 2026 as above; https://defencesecurityasia.com/en/china-yj-9er-anti-ship-missile-doubled-range/ ; https://news.qq.com/rain/a/20251109A01D0U00 | Disagree (helicopter value 67% high; mislabelled as not an estimate) |
| YJ9 | speed_cruise_mach | 0.85 (0.7-0.85) | 0.8 (AR); 0.7-0.85 (DSA); 0.85 (Wiki) | AR; DSA; Wiki TL-10 | Agree |
| YJ9 | warhead_kg | 30 | about 30 kg (AR 2026, DSA, Wiki) | AR 2026; https://en.wikipedia.org/wiki/TL-10 | Agree |
| YJ9 | launch_weight_kg | 105 (100-120) | 105 kg baseline; ER at most 120 kg | AR 2021; DSA | Agree (the 120 belongs to the ER round, not the modelled variant) |
| YJ9 | length_m | 2.5 (2.5-2.7) | 2.58 m baseline (AR 2026, DSA); 2.7 m ER | AR 2026 | Minor disagree (2.58 is better) |
| YJ9 | min_range_km | 4 | Wiki infobox: 4-25 km | Wiki TL-10 | Agree (weak, Wiki only) |
| YJ9 | Z-9D loadout | 4 | "a total of four missiles fitted on stub wings" | AR 2021 | Agree |
| YJ9 | ioc_year | 2016 (2013-2016), est. | First seen armed on an operational Z-9D in Nov 2016 | AR 2021 | Agree |
| YJ9 | KLC-3B radar | 180 km / >60 km | Same | AR 2021 | Agree |

## Citation audit (cited URLs opened)

| Source id | Datum checked | Result |
|---|---|---|
| wiki-yj-12 | CM-302 range, 250 kg warhead, BeiDou+ARH+datalink | Supports 280 km and 250 kg. Gives no CM-302 speed, but it is cited for speed_cruise (it gives Mach 2.5-4 only for the YJ-12). Partial |
| wiki-zh-yj-12 | CM-302 speed_cruise 3 | Gives cruise of about Mach 2 and terminal Mach 4, so it does not support a Mach 3 cruise value (it does support the range ends). Supports the 250-300 kg warhead and the 40-50 km seeker turn-on. Partial |
| sina-yj12-cm302-export-2016 | Mach 1.5 low-level cruise, 50 km seeker, 12-15 m | Supported |
| aa-cm302-pakistan-2019 | Mach 3; induction 2021 | Supported (no range given; it is not cited for range) |
| wiki-tughril-class | 2 x 2 CM-302; commissioning dates | Supported |
| wiki-algerian-national-navy | coastal delivery 2022 | Supported |
| infocast-reuters-iran-cm302-2026 | 290 km; 24 Feb 2026; MFA unaware | Supported |
| wiki-hd-1 | all HD-1 figures | Supported. However, the page does not state the Oct 2018 first test, and it does not mention HD-1C |
| quwa-fatah3-reveal-2026 / -test-2026 | May 2026 reveal; 18 Nov 2026 ARFC test; HD-1C resemblance; 450 km at March 2024 parade | Supported. The HD-1 range note attributes the March 2024 parade and 450 km to Quwa; that is correct, but it comes from the test article, not the reveal article |
| armyrecognition-yj9-z9d-2021 | 15 km, 105 kg, 4 on Z-9D, KLC-3B | Supported. It gives no warhead and no Cloud Shadow mention (the file does not cite it for either) |
| wiki-tl-10 | min range 4; 30 kg; 105 kg; 2.5 m; 0.18 m | Supported, though the page is internally inconsistent (it lists 50-60 km for the YJ-9 in its table) |
| tencent-yj9-er-z20f-2025 | ER 50 km, 120 kg, 2.7 m; Z-20F carrying an ER YJ-9 | Supports 60 km max, 120 kg, 2.7 m and the Zhuhai 2024 material. The 50 km figure is the writer's own estimate. The article does **not** say the Z-20F was carrying the ER version |

12 sources audited. 3 are only partially supportive (wiki-yj-12 for speed, wiki-zh-yj-12 for a Mach 3 cruise, and tencent for the claim that the Z-20F missile was the ER version).

## Findings

1. **Major (borderline critical): CN_ASM_YJ9 range_extended_km.** The file models 50 km (50-60) for helicopter launch with `estimate: false`. Reporting from October 2026 on the YJ-9ER shown at the Egypt International Airshow 2026 gives about 30 km from a helicopter and 60 km from fixed-wing aircraft. The 50 km helicopter figure is a self-media estimate. Correction: value 30 km for helicopter launch and 60 km for fixed-wing (record as min 30 / max 60, with a note on launch platform), `estimate: true`, confidence low. Also add the EIAS 2026 unveiling to variants_note. https://www.armyrecognition.com/news/navy-news/2026/china-unveils-yj-9er-anti-ship-missile-with-double-range-against-fast-moving-warships ; https://defencesecurityasia.com/en/china-yj-9er-anti-ship-missile-doubled-range/
2. **Major: CN_ASM_YJ9 variant_modelled, variants_note and range_extended note.** These state or imply that the YJ-9 on the Z-20F at the Fujian commissioning (5 Nov 2025) was the extended-range version. The cited Tencent piece says only that a Z-20F carried a YJ-9, and DSA reports no confirmed platform integration for the YJ-9ER. Correction: describe the Z-20F as carrying a YJ-9 of unconfirmed variant. https://news.qq.com/rain/a/20251109A01D0U00 ; https://defencesecurityasia.com/en/china-yj-9er-anti-ship-missile-doubled-range/
3. **Minor: CN_ASM_YJ9 range_km max.** The file gives 25 km as the fixed-wing maximum, but current reporting gives 30 km for the baseline YJ-9 from fixed-wing aircraft. Raise max to 30. https://www.armyrecognition.com/news/navy-news/2026/china-unveils-yj-9er-anti-ship-missile-with-double-range-against-fast-moving-warships
4. **Minor: CN_ASM_CM302 launch_weight_kg / length_m / diameter_m are null.** Quwa's CM-302 profile gives 2,000-2,500 kg, about 7 m and 0.7 m. Record these at low confidence with `estimate: true`. https://quwa.org/pakistan/munitions/cm-302-supersonic-anti-ship-cruise-missile/
5. **Minor: CN_ASM_CM302 speed_cruise_mach citation.** The value of 3 is supported by AA and Quwa, but the cited wiki-zh-yj-12 gives about Mach 2 cruise and wiki-yj-12 gives no CM-302 speed. Add Quwa as a source, and describe the zh-Wiki figure as supporting only the lower bound.
6. **Minor: CN_ASM_CM302 range_km headline.** The manufacturer (CASIC via Janes) figure is 280 km, and Quwa also gives about 280 km. 290 comes from a news relay. Consider 280 as the value with max 290. https://quwa.org/pakistan/munitions/cm-302-supersonic-anti-ship-cruise-missile/
7. **Minor: CN_ASM_YJ9 length_m.** The baseline is quoted as 2.58 m. https://www.armyrecognition.com/news/navy-news/2026/china-unveils-yj-9er-anti-ship-missile-with-double-range-against-fast-moving-warships
8. **Minor: HD-1 related-system wording.** The range note says Fatah-3 was "announced at the March 2024 parade with a 450 km range", while variants_note says Fatah-3 was "revealed May 2026". Reconcile them: the name and the 450 km claim date from the March 2024 parade, and the supersonic HD-1C-like configuration was shown in May 2026. In addition, wiki-hd-1 does not state the October 2018 first test or HD-1C; the October 2018 test rests only on jalopnik-hd1-2018. https://quwa.org/pakistan-missile-news/pakistan-army-test-fires-fatah-3-supersonic-cruise-missile/
9. **Minor (calibration): CN_ASM_CM302 warhead_kg.** This is a declared manufacturer figure corroborated by Quwa and Wikipedia, so it could be medium rather than low.

## Resolution

Resolved 2026-12-08. The judge's evidence pages were opened: Army Recognition (18 Oct 2026), Defence Security Asia (19 Oct 2026), Quwa's CM-302 profile (20 May 2026), Quwa's Fatah-3 test article (18 Nov 2026) and Jalopnik (26 Oct 2018). Three new source records were added: `armyrecognition-yj9er-eias-2026`, `dsa-yj9er-2026` and `quwa-cm302-profile-2026`. The validator reports 0 errors and 0 warnings.

1. **YJ9 range_extended_km: accepted.** Army Recognition and DSA both give about 30 km for helicopter launch and 60 km for fixed-wing launch of the YJ-9ER shown at EIAS 2026. Set value 30, min 30, max 60, estimate=true, confidence low. The note says that 50 km was a self-media estimate and is dropped. The EIAS 2026 display is added to variants_note.
2. **YJ9 Z-20F variant: accepted.** DSA says YJ-9-class weapons were seen on the Z-20F but that integration of the extended-range version is unconfirmed. variant_modelled, variants_note, range_extended_km.note, loadout_note and notes now describe the Z-20F as carrying a YJ-9 of unconfirmed variant.
3. **YJ9 range_km.max: accepted.** Raised max from 25 to 30, citing Army Recognition 2026 and DSA. The note keeps 25 km as the 2016-era brochure figure.
4. **CM302 launch weight, length and diameter: accepted.** Quwa states 2,000-2,500 kg, about 7 m and 0.7 m. These are recorded as low-confidence estimates (2250 kg with min 2000 and max 2500; 7.0 m; 0.7 m), each citing Quwa.
5. **CM302 speed_cruise sources: accepted.** Added Quwa (Mach 2.5-3 cruise, up to Mach 4 at altitude). The note now says that zh-Wiki supports only about Mach 2 and en-Wiki gives YJ-12 figures only. The value stays at 3, supported by AA and Quwa.
6. **CM302 range_km.value: accepted.** The value is now 280 (CASIC via Janes/Wikipedia, and Quwa), with min 280 and max 290; 290 is from the Reuters relay. The note is updated.
7. **YJ9 length_m: accepted.** Set the value to 2.58, which both Army Recognition and DSA give for the baseline. The span is 2.5-2.7.
8. **HD-1 / Fatah-3 wording: accepted.** The Quwa test article confirms that the March 2024 parade gave the name and the 450 km claim, and that the May 2026 video showed the HD-1C-like supersonic configuration. Both variants_note and related_systems now give this sequence. Jalopnik gives no explicit test date, only an October 2018 report of a test. The wording is now "test firing reported October 2018 (Jalopnik)", and wiki-hd-1 is no longer used for that claim. The HD-1C / Poly Technologies attribution now cites Quwa.
9. **CM302 warhead_kg confidence: accepted.** Raised to medium. Quwa (about 250 kg) corroborates the CASIC/Janes figure; Quwa was added as a source.
