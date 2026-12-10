# Judge report: ru/weapons.strike.1.json

Judge run: 2026-12-08. File generated 2026-12-04. 11 entries (P-700, P-1000, P-500, P-800, P-270, 3M54, 3M14, 3M22, Kh-35, P-120, P-15M), 135 datums.
Validator: `node scripts/navaldb-validate.mjs` reports 0 errors and 0 warnings (high 34 / medium 56 / low 45; 48 estimates; 25 null).
Web access: WebSearch and WebFetch both worked. The CRS PDF on sgp.fas.org came back empty, so the same report (R45811, 27 August 2025 version) was read from the everycrsreport.com mirror.

## Verdict

This is a careful, well-sourced file. Nearly every performance figure I re-derived (range, speed, warhead, weight and dimensions for all 11 missiles) matches what Kopp/APA, CSIS Missile Threat, FAS, Missilery.info, CRS and Wikipedia actually say. Source disagreements are mostly recorded honestly as min/max with explanatory notes. The 2026 items (the GUR Zircon wreckage report, the Pyotr Velikiy cancellation, Irkutsk's decommissioning) are real and correctly dated. The material problems are in **platform fits** and in **two headline values**:
- `carried_by` gives Kalibr (3M54 and 3M14) to the whole baseline Project 877 Kilo class and to the whole Project 971 Akula class. In fact only the retrofitted Alrosa (877) and the 971M Leopard, which was only on sea trials in June 2026, are reported Kalibr-capable.
- The P-800 headline range is the export Yakhont's 300 km, used for a domestic-service entry where 600 km is the widely reported figure.
- The Tsirkon "cruise" speed of Mach 6.8 is the GUR's highest recorded speed. The GUR says the missile does not hold that speed for the whole flight, so it is not a sustained cruise figure.

The other issues are minor calibration and citation points. **Score: 8/10.**

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| P-700 | range_km | 550 (400-625) | 550 km conv / 625 km nuc (Kopp); 625 km (FAS); 600 km (Missilery) | https://www.ausairpower.net/APA-Rus-Cruise-Missiles.html ; https://nuke.fas.org/guide/russia/theater/ss-n-19.htm ; https://en.missilery.info/missile/granit | agree |
| P-700 | speed cruise / terminal | M2.5 / M1.5 | M2.5 high, M1.5 low (Kopp, Missilery); M1.6 low (Wiki) | same + https://en.wikipedia.org/wiki/P-700_Granit | agree |
| P-700 | warhead_kg | 750 | 750 kg or 500 kt | Kopp, FAS, Missilery | agree |
| P-700 | launch_weight / length / dia | 7000 / 10 / 0.85 (0.85-0.88) | 7000 kg / 10 m / 0.85 (FAS, Kopp, Wiki), 0.88 (Missilery) | same | agree |
| P-700 | ioc_year | 1983 | 1983 (Missilery, Wiki) | same | agree |
| P-700 | guidance (FAS lists IR, command update) | stated | FAS: "inertial with command update, active radar/IR and anti-radar homing" | FAS ss-n-19 | agree |
| P-700 | Kuznetsov 12 launchers, removal reported 2000; Legenda defunct; Zircon replacement from 2018 | stated | Same in Wikipedia | https://en.wikipedia.org/wiki/P-700_Granit | agree |
| P-700 | Oscar II active boats (notes) | 4 active; Irkutsk decommissioned Dec 2025; Chelyabinsk in 949AM since 2016 | Table: Smolensk, Orel, Omsk, Tomsk active (the infobox says 6) | https://en.wikipedia.org/wiki/Oscar-class_submarine | agree |
| P-700 | Pyotr Velikiy modernisation cancelled (notes) | Naval News, Nov 2026 | Naval News "canceled"; Army Recognition and others describe a preliminary commission rejection on 30 Oct 2026 | https://www.navalnews.com/naval-news/2026/11/pyotr-velikiy-modernization-canceled/ ; https://www.armyrecognition.com/news/navy-news/2026/russian-navy-rejects-modernization-of-nuclear-cruiser-pyotr-velikiy-due-to-poor-condition | agree (some reports say not yet final) |
| P-1000 | range_km | 700 (550-1000) low est | Kopp table 700 km; Wiki P-700 article 700-1,000 km claimed (<500 km low) | Kopp; https://en.wikipedia.org/wiki/P-700_Granit | agree |
| P-1000 | speed | M2.5 (2-2.5) | Kopp M2-2.5; Wiki M1.5-2.5 | same | agree |
| P-1000 | warhead_kg | 500 low est | Wiki 500 kg | Wiki P-700 | agree |
| P-1000 | Echo II conversions | 3 (Wiki) / 4 (Kopp) | Kopp: four (K-1, K-22, K-34, K-35) | Kopp | agree |
| P-1000 | Slava fit | 16 in 8 twin | Infobox 16 (8x2) P-1000; "All are now armed with P-1000" (uncited) | https://en.wikipedia.org/wiki/Slava-class_cruiser | agree |
| P-500 | range_km | 550 high | 550 km (FAS, Kopp) | https://nuke.fas.org/guide/russia/theater/ss-n-12.htm ; Kopp | agree |
| P-500 | warhead_kg | 1000 (500-1000) | FAS 1,000 kg; Kopp 500-1,000 kg | same | agree |
| P-500 | launch_weight | 4800 (4800-6000) | FAS 5,000; Kopp ~6,000 or 4,800 | same | agree |
| P-500 | length / dia | 11.7 / 0.88-0.9 | FAS 11.70 m / 0.90 m | FAS | agree |
| P-500 | ioc_year | 1975 high, cites FAS | FAS "Entered Service 1973" | FAS ss-n-12 | **disagree with the cited source** (see finding 6) |
| P-800 | range_km | 300 (300-600) | CSIS 300 km default, 120 km low; domestic Oniks 600 km (Wiki, Deagel, Army Recognition); Oniks-M 800 km claimed | https://missilethreat.csis.org/missile/ss-n-26/ ; https://en.wikipedia.org/wiki/P-800_Oniks ; https://deagel.com/Weapons/Onyx/a001021 | figures agree; **value choice questioned** (finding 3) |
| P-800 | range_lo_lo_km | 120 | 120 km (CSIS, Kopp) | same | agree |
| P-800 | speed cruise / terminal | M2.5 (2.2-2.6) / M2 | CSIS 750 m/s (M2.2), 680 m/s (M2); Kopp 750 m/s (M2.6) at 15 km | CSIS; Kopp | agree |
| P-800 | warhead_kg | 250 (200-300) | CSIS 200 HE / 250 SAP; Kopp 200-250 | same | agree |
| P-800 | weight / length / dia | 3000 / 8.6 / 0.67 | CSIS 3,000 kg / 8.6 m / 0.67 m; Kopp 8.0 m | same | agree |
| P-800 | ioc_year | 2002 | CSIS 2002 (ships), 2015 Bastion | CSIS | agree |
| P-270 | range_km | 120 (90-240) | Missilery 3M80 90 km, 3M80E 120 km, MVE 140/240 km; Kopp 120 km | https://en.missilery.info/missile/moskit ; Kopp; https://en.wikipedia.org/wiki/P-270_Moskit | agree |
| P-270 | min_range | 10 (10-12) | Wiki 10-12 km | Wiki | agree |
| P-270 | speed | M2.3 (2.2-3) | Missilery cruise M2.35, max M2.8; Kopp M2.2 low, M3 high | same | agree |
| P-270 | warhead / weight / length / dia | 300 / 3950 / 9.385 / 0.8 | 300-320 kg; 3,950 kg (3M80); 9.385 m; 0.76 m (Missilery), 0.8 (Kopp, Wiki) | same | agree |
| P-270 | Tarantul III first 11 boats on earlier round | stated | Wiki Tarantul: first 11 with Moskit, following 23 with Moskit-M | https://en.wikipedia.org/wiki/Tarantul-class_corvette | agree |
| 3M54 | range_km | 220 (220-660) | CSIS 220 km (3M-54E/TE); Wiki domestic estimate 550-660 km | https://missilethreat.csis.org/missile/ss-n-27-sizzler/ ; https://en.wikipedia.org/wiki/3M-54_Kalibr | agree |
| 3M54 | min_range | 12.5 (12.5-20) | Missilery 12.5 km; CSIS 20 km | https://en.missilery.info/missile/3m54e1 ; CSIS | agree |
| 3M54 | terminal speed | M2.9 (2.9-3) | Kopp M2.9; Missilery up to M3 / 1,000 m/s | same | agree |
| 3M54 | warhead / weight / length / dia | 200 / 1951 / 8.22 / 0.533 | 200 kg; 1,951 kg (Missilery), 1,920-1,930 (CSIS); 8.22 m; 533 mm | same | agree |
| 3M54 | seeker range | 65 km | ARGS-54 65 km | Missilery | agree |
| 3M54 | carried_by includes RU_SSK_KILO (Project 877), RU_SSN_AKULA | listed | Wiki Kilo: Kalibr on 636/636.3 plus the single retrofitted 877 Alrosa; Akula: only 971M Leopard (sea trials June 2026) | https://en.wikipedia.org/wiki/Kilo-class_submarine ; https://www1.ru/en/news/2026/06/09/apl-leopard-proekta-971m-vysla-na-xodovye-ispytaniia-posle-modernizacii-v-severodvinske.html | **disagree** (finding 1/2) |
| 3M14 | range_km | 2000 (1400-2500) | CSIS 1,500-2,500 (Caspian ~1,800 km); Wiki DoD 1,400, MoD 2,000, ONI 1,500-2,500; Missilery 2,600; TWZ 930-1,550 mi | https://missilethreat.csis.org/missile/ss-n-30a/ ; Wiki Kalibr; Missilery 3m14e; TWZ | agree |
| 3M14 | speed | M0.8 (0.55-0.8) | Wiki M0.8; Missilery 180-240 m/s | same | agree |
| 3M14 | warhead / weight / length | 450 / 1770 / 6.2 | 450 kg (CSIS, Missilery); 990 lb (TWZ); 1,770 kg; 6.2 m | same | agree |
| 3M14 | ioc_year | 2015 | CSIS 2015 | CSIS | agree |
| 3M14 | production contracts (notes) | 240 / 450 / 56 | Same per Wiki | Wiki Kalibr | agree |
| 3M22 | range_km | 1000 (400-1000) | CRS ~625 mi "according to Russian news sources"; TWZ May 2022 test ~1,000 km; Wiki analyst 400-450 avg, 250-500 low, 740 semi-ballistic | https://www.everycrsreport.com/files/2025-08-27_R45811_41dc1d17aff8254c390cc2827f5b7a9c24e3b780.html ; https://www.twz.com/russias-zircon-hypersonic-missiles-now-deployed-on-frigate-officials-claim ; https://en.wikipedia.org/wiki/3M22_Zircon | agree |
| 3M22 | speed_cruise_mach | 6.8 (5.5-9), described as GUR sustained | CRS M6-8; GUR "maximum fixed" M6.8 (TWZ presumes sustained); HUR via Euromaidan: highest recorded speed does not exceed M6.8 and is not held for the whole flight | CRS; https://www.twz.com/sea/russias-zircon-may-not-be-a-hypersonic-cruise-missile-after-all ; https://euromaidanpress.com/2026/09/01/russia-zircon-missile-solid-fuel-mach-6-8/ | **partly disagree** (finding 4) |
| 3M22 | terminal speed | M5 (4.5-6) | Wiki: M5-6 or lower; Ukrainian spokesman ~M4.5 | Wiki | agree |
| 3M22 | warhead_kg | 120 low est | GUR ~265 lb (~120 kg); earlier (June 2026) Ukrainian estimate 220 kg total / ~80 kg explosive (search result) | TWZ 2026; https://www.pravda.com.ua/eng/news/2026/06/29/8041605/ (search-result summary only; page returned 403) | agree on value; spread omitted (finding 5) |
| 3M22 | length / dia | 7.9 (7.9-9) / 0.67 (0.6-0.67) | GUR 26 ft / 2.2 ft; Wiki 9 m / 0.60 m | TWZ 2026; Wiki | agree |
| 3M22 | ioc_year | 2023 high | Gorshkov deployed ~4 Jan 2023 (TWZ, CRS, Wiki) | same | agree |
| 3M22 | Nakhimov cells / orders | 80 cells; ~80/yr 2024-26 | Wiki 80 missiles; 80/yr orders | Wiki | agree |
| 3M22 | NATO name SS-N-33 | "does not appear in sources consulted" | Wikipedia gives SS-N-33 | Wiki | the figure is right, but the note is wrong (minor) |
| Kh-35 | range_km | 260 (130-300) high | 130 km base; Kh-35U 7-260 km; 300 km upgrade (Wiki); 280 km (Missilery) | https://en.wikipedia.org/wiki/Kh-35 ; https://en.missilery.info/missile/uran ; Kopp | agree |
| Kh-35 | warhead / speed / dia / length | 145 / M0.8-0.85 / 0.42 / 4.4 (3.85) | 145 kg; M0.8-0.85 / 270-280 m/s; 0.42 m; 4.4 / 3.85 m | same | agree |
| Kh-35 | seeker range | 50 (20-50) | ARGS-35 20 km; UE 50 km | Missilery | agree |
| Kh-35 | ioc | 2003 (1992-2003) | Wiki 2003; Missilery 1992 public display | same | agree |
| Kh-35 | Smerch 16 Kh-35 (2019) | stated | Wiki Nanuchka: 2019, sixteen Uran | https://en.wikipedia.org/wiki/Nanuchka-class_corvette | agree |
| P-120 | range_km | 120 (110-150) | Missilery 15-110 (120-150); FAS 110 | https://en.missilery.info/missile/malahit ; Kopp | agree |
| P-120 | warhead / weight / length / dia | 840 / 3180 / 8.84 / 0.8 | 840 kg; 3,180 kg; 9.15 (8.84-9.0) m; 0.8 m | Missilery; Kopp | agree |
| P-120 | speed / cruise alt / ioc | M0.9 / 60 m / 1972 | M0.9-1; 60 m; 17 Mar 1972 | Missilery | agree |
| P-120 | Nanuchka III in service | ~5 | 5-7 as of 2025 | Wiki Nanuchka | agree |
| P-15M | range / min | 80 / 8 | 80 km max, 8 km min | Kopp | agree |
| P-15M | warhead / weight / length / dia / speed | 513 / 2523 / 6.5 / 0.78 / M0.9 | 513 kg; 2,523 kg; 6.50 m; 0.78 m; 320 m/s | Kopp | agree |
| P-15M | Tarantul II = Project 1241.1, all out of service 2024 | stated | Wiki agrees | Wiki Tarantul | agree |

Totals: 58 figure rows checked. 53 confirmed; 5 disagree or are questioned (Kalibr fit on Kilo/Akula, P-800 headline range, Tsirkon cruise speed, P-500 IOC citation, Tsirkon warhead spread).

## Citation audit

| Datum | Cited source opened | Supports? |
|---|---|---|
| P-700 range / speed / warhead / weight / dims | apa-kopp-rus-cruise-missiles | Yes, exactly (550/625 km, M2.5/M1.5, 750 kg, 7,000 kg, 10 m, 0.85 m) |
| P-700 range 625, IR guidance | fas-ss-n-19 | Yes |
| P-700 range 600, dia 0.88, IOC 1983 | missilery-granit | Yes |
| P-500 range/warhead/weight/dims | fas-ss-n-12 | Yes for range, warhead, length and diameter. **No for IOC 1975**: FAS says 1973 |
| P-800 range/speed/warhead/weight/dims/IOC | csis-mt-ss-n-26 | Yes |
| 3M54 range 220, min 20, weight 1,920-1,930, length 8.22 | csis-mt-ss-n-27 | Yes (CSIS gives 200 kg only in its Klub 3M-54E/TE rows) |
| 3M54 min range 12.5, M3 terminal, 1,951 kg, 65 km seeker | missilery-3m54e1 | Yes |
| 3M14 range 1,500-2,500, 450 kg, 6.2 m, 2015 | csis-mt-ss-n-30a | Yes |
| 3M14 1,770 kg, 2,600 km, 180-240 m/s, ARGS-14E 20 km | missilery-3m14e | Yes |
| 3M14 990 lb, 930-1,550 mi, 16 cells on Shaposhnikov | twz-kalibr-shaposhnikov-failure-2021 | Yes |
| 3M22 range ~625 mi, M6-8, Jan 2023 deployment, platform list | crs-r45811 (via everycrsreport mirror) | Yes |
| 3M22 warhead 265 lb, 26 ft, 2.2 ft, M8-9 / M6.8, 70 enterprises | twz-zircon-wreckage-2026 | Yes (published 31 Aug 2026) |
| 3M22 Gorshkov ~4 Jan 2023, 1,000 km May 2022 test, 16 cells | twz-zircon-deployed-2023 | Yes |
| Moskit 90/120/240 km, 300-320 kg, 3,950 kg, 0.76 m | missilery-moskit | Yes |
| Kh-35 260 km, 145 kg, 20/50 km seeker, 1992, thermal seeker variant | missilery-uran | Yes |
| P-120 range, 840 kg, 3,180 kg, 60 m, 1972 | missilery-malakhit | Yes |
| Oscar II status | wiki-oscar-class | Yes |
| Slava P-1000 fit | wiki-slava-class | Yes |

18 citations audited; 1 failed (P-500 IOC attributed to FAS).

## Findings

1. **Major: 3M54 / 3M14 `carried_by` includes RU_SSK_KILO (Project 877 Paltus).** In Russian service, Kalibr capability belongs to the 636/636.3 boats. Of the Project 877 boats, only B-871 Alrosa is reported retrofitted, and Wikipedia's Russian 877 table does not mention Kalibr. Listing the class id gives every 877 a land-attack and anti-ship cruise-missile capability it does not have. Fix: remove RU_SSK_KILO, or add a `carried_by_note` limiting it to Alrosa. Evidence: https://en.wikipedia.org/wiki/Kilo-class_submarine
2. **Major: 3M54 / 3M14 `carried_by` includes RU_SSN_AKULA (baseline Project 971).** Kalibr-PL comes only with the 971M modernisation. Leopard, the first 971M boat, began post-modernisation sea trials in June 2026. Unmodernised Akulas are not reported to carry Kalibr. Fix: remove the id, or qualify it as 971M Leopard only, still in trials. Evidence: https://www1.ru/en/news/2026/06/09/apl-leopard-proekta-971m-vysla-na-xodovye-ispytaniia-posle-modernizacii-v-severodvinske.html ; https://www.navalnews.com/naval-news/2020/03/russias-akula-class-submarines-to-fire-kalibr-cruise-missiles-following-upgrade/
3. **Major: P-800 `range_km` value is 300, the export Yakhont figure, for an entry describing the domestic 3M55.** 600 km for the Russian-service Oniks is the most consistently reported figure (Wikipedia; Deagel: "may have a maximum range of 600 kilometers"; Army Recognition). If the true domestic range is 600 km, the 300 km value understates Bastion and UKSK engagement envelopes by 50%. Fix: set value 600 (min 300, max 800) with estimate=true and confidence low, or at minimum add a separate `range_domestic_km` datum. Evidence: https://en.wikipedia.org/wiki/P-800_Oniks ; https://deagel.com/Weapons/Onyx/a001021 ; https://armyrecognition.com/military-products/navy/weapons-systems/missiles/p-800-oniks-3m55-yakhont-ss-n-26-strobile
4. **Major: 3M22 `speed_cruise_mach` = 6.8, with the note calling it "the GUR sustained figure".** The GUR figure is the highest recorded speed (a "maximum fixed" speed). Euromaidan Press, reporting the same release, says the missile does not hold that speed for the whole flight. The "sustained cruise" reading is TWZ's presumption, not the GUR's. Ukrainian tracking described about Mach 5.5 mid-flight. Fix: value ~5.5-6, keep max 9, and move 6.8 into the note as the peak recorded. Evidence: https://euromaidanpress.com/2026/09/01/russia-zircon-missile-solid-fuel-mach-6-8/ ; https://www.twz.com/sea/russias-zircon-may-not-be-a-hypersonic-cruise-missile-after-all
5. **Minor: 3M22 `warhead_kg` 120 has no min/max.** An earlier Ukrainian estimate (June 2026) put the warhead at 220 kg total, about 80 kg of it explosive (search-result summary of https://www.pravda.com.ua/eng/news/2026/06/29/8041605/; the page itself returned 403). Record this as a max/alternative.
6. **Minor: P-500 `ioc_year` 1975 is marked "high" and cites fas-ss-n-12, but FAS says it entered service in 1973.** Fix: add min 1973, drop confidence to medium, or remove the FAS citation. Evidence: https://nuke.fas.org/guide/russia/theater/ss-n-12.htm
7. **Minor: 3M22 `carried_by` lists RU_DDG_UDALOY_MOD, RU_CGN_KIROV_MOD and RU_FSG_GREMYASHCHIY as carriers.** The entry's own note calls them "planned or launcher-compatible only". As of late August 2026, Admiral Nakhimov had not been formally accepted, and no source confirms she has embarked Tsirkon. The note is honest, but the array overstates what is confirmed. Evidence: https://www.twz.com/sea/russias-upgraded-nuclear-battlecruiser-back-at-sea-after-nearly-three-decades ; https://armyrecognition.com/news/navy-news/2026/admiral-nakhimov-sea-trials-russian-nuclear-battlecruiser
8. **Minor: 3M22 `variants_note` says SS-N-33 "does not appear in the sources consulted".** The cited Wikipedia article gives SS-N-33 (and SS-NX-33). Evidence: https://en.wikipedia.org/wiki/3M22_Zircon
9. **Minor: P-700 notes report Pyotr Velikiy's modernisation as cancelled (Naval News).** Other outlets describe it as a preliminary government-commission rejection on 30 October 2026, with no final order yet. Add that caveat. Evidence: https://www.armyrecognition.com/news/navy-news/2026/russian-navy-rejects-modernization-of-nuclear-cruiser-pyotr-velikiy-due-to-poor-condition
10. **Minor (calibration): 3M54 `range_km` value is the 220 km export MTCR figure for the domestic 3M54T/K.** This is the same pattern as finding 3. The entry says so clearly, so this is acceptable as a conservative choice, but a simulation will under-range the domestic missile. Wikipedia's 550-660 km domestic estimate is flagged as citation-needed, so low confidence is right. Evidence: https://en.wikipedia.org/wiki/3M-54_Kalibr

Confirmed with no issue: all P-700, P-1000, P-120, P-15M and Kh-35 performance figures; Moskit, 3M14 and the Zircon range, terminal speed and dimensions; the Oscar II, Slava, Nanuchka and Tarantul status statements; and the Kalibr production and combat-use notes.

## Resolution

Applied 2026-12-08. Validator: 0 errors, 0 warnings (137 datums). WebSearch hit its shared per-turn budget on the first query, so all checks were done with WebFetch on pages I chose: the judge's evidence URLs, Wikipedia (Kilo, Akula, Kalibr, Oniks, Zircon), CSIS SS-N-26, TWZ and FAS. The www1.ru Leopard URL returned 404, Deagel did not render, and Ukrainska Pravda returned 403.

1. **3M54 / 3M14 carried_by RU_SSK_KILO: accepted.** Wikipedia (Kilo-class) credits Kalibr to 636/636.3 and, among 877 hulls, only to the retrofitted Alrosa (and two Algerian 877EKM boats). Removed the id from both entries and added a `carried_by_note` naming Alrosa as the single-boat exception. Added the source wiki-kilo-class.
2. **3M54 / 3M14 carried_by RU_SSN_AKULA: accepted (removed and qualified).** The judge's www1.ru URL returned 404. Wikipedia's Akula article supports the substance: Kalibr is tied only to modernised boats, Leopard is "on sea trials as of 2026" after its refit, and Volk is due back in 2028. The Kalibr article lists the "Akula class" generically. Removed the id and explained in `carried_by_note` that a modernised Leopard can be treated as Kalibr-capable once accepted. Added the source wiki-akula-class.
3. **P-800 range_km: recorded as a range (headline not changed).** Wikipedia gives 600 km for the domestic Oniks. CSIS gives only the 300 km export figure, plus an 800 km Oniks-M claim. Deagel did not render and no Army Recognition page was opened, so the 600 km figure rests on a reliability-C source. range_km is kept at 300 (min 300, max 600, medium) with a rewritten note. A new datum, `range_domestic_claimed_km`, has value 600 (min 300, low, estimate) and cites Wikipedia.
4. **3M22 speed_cruise_mach: accepted.** Euromaidan Press relays the HUR wording: the maximum recorded speed does not exceed Mach 6.8 and is not held for the whole flight. TWZ gives about Mach 5.5 mid-flight. Value changed from 6.8 to 6 (min 5.5, max 9, low), with 6.8 noted as the peak recorded speed. Added the source euromaidan-zircon-mach68-2026.
5. **P-500 ioc_year: accepted.** FAS states "Entered Service 1973". Added min 1973 and max 1977 (formal adoption for the Kiev class) and lowered confidence from high to medium. The note now attributes each year to its source.
6. **3M22 warhead_kg: rejected (max not added).** The 220 kg figure could not be verified: the Pravda page returned 403 and no other source was found, with search unavailable. Euromaidan Press independently relays the 120 kg figure and was added as a second source. The note records the unverified 220 kg report and explains why it was not used.
7. **3M22 carried_by: accepted.** Removed RU_CGN_KIROV_MOD, RU_DDG_UDALOY_MOD and RU_FSG_GREMYASHCHIY from carried_by. They stay in `carried_by_note` as planned or launcher-compatible. The note now cites TWZ (August 2025) for Nakhimov's factory trials, with no acceptance reported.
8. **3M22 variants_note: accepted.** Wikipedia gives "NATO reporting name: SS-N-33" in its lead and SS-NX-33 in the navigation template. The note now says so.
9. **P-700 notes: accepted.** Army Recognition confirms that a preliminary commission rejected the modernisation on 30 October 2026 and that "a final decommissioning order remains pending". Added the "may not be final" caveat to the P-700 notes and to the 3M22 carried_by_note. Added the source armyrecognition-pyotr-velikiy-rejected-2026.
10. **3M54 range_km: accepted as a separate datum.** Wikipedia gives 660 km ("domestic anti-ship version, estimate") in the infobox and 550-660 km (citation needed) in the variants table. Added `range_domestic_estimate_km`: value 660, min 550, low, estimate. range_km stays at the documented 220 km export figure.
