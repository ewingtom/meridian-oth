# Judge report: us/platforms.aircraft.3.json

- File: `/Users/tje/newwarship/data/navaldb/us/platforms.aircraft.3.json` (2 entries: `US_AEW_E3` with E-7A successor block, `US_TKR_KC46` with KC-135 second-variant block; 79 datums)
- Judge date: 2026-12-08
- Validator: `node scripts/navaldb-validate.mjs` reports 0 errors and 0 warnings (79 datums: 22 high, 38 medium, 19 low; 15 estimates; 9 null)
- Web access: yes. WebFetch worked throughout. The shared WebSearch budget ran out on my first search, so every check below used WebFetch on pages I picked myself: Air & Space Forces Magazine data pages and articles, NATO, Boeing, FAS, Airforce Technology and Wikipedia. I could not run an independent search for the first-flight or delivery date of a USAF E-7A prototype. The "0 in service" figure for the E-7A rests on AFM and Wikipedia, which report no delivery.

## Verdict

This is a careful, well-sourced file. Every simulation-critical figure I re-derived matches a page I opened: inventories, MTOW, fuel and transfer loads, boom and drogue offload rates, radar ranges, IFF range, surveillance area, ceilings and ranges. Unit conversions are correct. The file records disagreements between sources as min/max with explanatory notes instead of hiding them. The counts based on 2026 events are reasonable and openly marked as derived: 15 E-3G (16 in the TAI less one lost on 27 Mar 2026), 116 KC-46 delivered, 263 KC-46 planned, about 370 KC-135, and 7 E-7 on contract. I found no wrong weapon or sensor fit, no system that does not exist, and no fabricated citation. All 13 citations I opened state what the file claims, with one minor exception: Wikipedia labels the KC-135's 200,000 lb as total fuel capacity, not transfer fuel. The remaining findings are calibration issues. Two "high" labels sit on figures where the sources disagree (E-3 endurance of 8 vs more than 10 h). The E-7 MESA headline range takes the most optimistic number, which only Wikipedia gives (600 km), while trade press and Boeing (via AFM) give 370 to 400+ km. Score: 9/10.

## Independently checked figures

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| US_AEW_E3 | status.in_service | 15 (14-16, est) | TAI 16 E-3G on 30 Sep 2025; AFM data page: 16, one destroyed 27 Mar 2026 | https://www.airandspaceforces.com/article/2026-usaf-ussf-almanac-equipment-total-aircraft-inventory-tai/ ; https://www.airandspaceforces.com/weapons/e-3-awacs/ | agree |
| US_AEW_E3 | mission_capable_rate_pct | 55.7 | 55.7% in 2024 | https://www.airandspaceforces.com/article/awacs-enters-the-homestretch/ ; https://www.airandspaceforces.com/air-force-damaged-e-3-iran-options/ | agree |
| US_AEW_E3 | dimensions length / span / height | 46.61 / 44.42 / 12.6 (12.5-12.74) m | 152.9 ft (46.6 m) / 145.8 ft (44.4 m) / 41.8 ft (12.74 m) | https://www.airandspaceforces.com/weapons/e-3-awacs/ | agree |
| US_AEW_E3 | mtow_kg | 157,397 (151,955-157,397) | FAS 347,000 lb (157,397 kg); AFM 335,000 lb (151,955 kg) | https://man.fas.org/dod-101/sys/ac/e-3.htm ; https://www.airandspaceforces.com/weapons/e-3-awacs/ | agree (range recorded) |
| US_AEW_E3 | rotodome_diameter_m | 9.1 | 30 ft (9.1 m) | https://man.fas.org/dod-101/sys/ac/e-3.htm | agree |
| US_AEW_E3 | cruise_speed_kmh | 579 | 360 mph optimum cruise (579 km/h) | https://man.fas.org/dod-101/sys/ac/e-3.htm | agree |
| US_AEW_E3 | ceiling_m | 8,839 (8,788-10,668) | FAS above 29,000 ft; AFM above 35,000 ft; NATO above 30,000 ft | FAS, AFM, https://www.nato.int/cps/en/natohq/topics_48904.htm | agree |
| US_AEW_E3 | endurance_h | 8 (8-11), high | FAS more than 8 h unrefuelled; NATO over 10 h | FAS, NATO | value agrees; confidence too high (F1) |
| US_AEW_E3 | ferry_range_km | 7,400 (7,400-9,250) | AFM more than 5,000 mi (8,047 km); NATO 9,250 km | AFM, NATO | agree (within range) |
| US_AEW_E3 | crew | 21 (17-23) | 4 flight + 13-19 mission (17-23) | FAS; AFM | agree |
| US_AEW_E3 | radar low-level range_km | 400 (320-400) | NATO 400 km; FAS more than 200 mi (320 km); AFM 250-mile radius | NATO, FAS, AFM | agree |
| US_AEW_E3 | radar medium-altitude range_km | 520 (520-650) | NATO 520 km | NATO | agree |
| US_AEW_E3 | surveillance_area_km2 | 312,000 | more than 312,000 km2 | NATO | agree |
| E-7A (successor) | building_or_planned | 7 (7-26) | 2 prototypes + 5 EMD = 7 on contract; 26 originally planned | https://www.airandspaceforces.com/meink-air-force-five-more-e-7s-under-contract/ ; https://www.airandspaceforces.com/pentagon-finds-1-55b-for-e-7-wedgetail-mostly-in-classifed-budget/ | agree |
| E-7A | in_service | 0 | no US delivery reported; prototypes still being modified in the UK | AFM $1.55B article; https://en.wikipedia.org/wiki/Boeing_E-7_Wedgetail | agree |
| E-7A | ceiling / ferry range / crew / endurance | 12,497 m / 6,482 km / 21 / 10 h | 41,000 ft (12,496.8 m) / 3,500 nm (6,482 km) / 21 / more than 10 h | https://www.boeing.com/defense/patrol-early-warning-and-battle-management/e-7-aewc | agree |
| E-7A | iff_range_km | 555.6 | 300 nm | Boeing | agree |
| E-7A | surveillance_area_km2 | 4,000,000 | 4 million km2 per standard mission | Boeing | agree |
| E-7A | length / span / MTOW | 33.6 m / 35.8 m / 77,564 kg (77,110-77,600) | 33.6 / 35.8 / 77,110 kg (Airforce Technology); 77,600 kg (Wikipedia) | https://www.airforce-technology.com/projects/737aewc/ | agree |
| E-7A | max / cruise speed | 955 / 853 (759-853) km/h | 955 km/h dash; 410 KTAS (759 km/h); Wikipedia 853 km/h | Airforce Technology; Wikipedia | agree |
| E-7A | MESA look-up range_km | 600 (370-600), low | Wikipedia over 600 km; AFM over 400 km; Airforce Technology more than 200 nm | https://en.wikipedia.org/wiki/Multi-role_Electronically_Scanned_Array ; AFM $1.55B article; Airforce Technology | sourced, but the headline value is optimistic (F2) |
| E-7A | MESA fighter look-down / frigate range | 370 / 240 km | more than 370 km / beyond 240 km | Wikipedia MESA | agree |
| E-7A | simultaneous_tracks | 180 (180-3000) | 180 (Wikipedia); more than 3,000 (Airforce Technology) | Wikipedia MESA; Airforce Technology | agree |
| US_TKR_KC46 | in_service | 116 (105-116) | "delivered 116 KC-46s so far to USAF" (Nov 2026); TAI 96 (Sep 2025); budget docs about 105 | https://www.airandspaceforces.com/air-force-boeing-2-8b-contract-more-kc-46s/ ; https://www.airandspaceforces.com/air-force-tanker-fleet-2027-budget/ | agree |
| US_TKR_KC46 | planned_total | 263 (188-263) | "total planned fleet of 263 airframes" | https://www.airandspaceforces.com/100th-kc-46-joins-air-force-fleet/ | agree |
| US_TKR_KC46 | mission_capable_rate_pct | 62 | 62% in 2024 | https://www.airandspaceforces.com/kc-46-plan-readiness-boost-vision-system-2028/ | agree (FY2024, flagged in note) |
| US_TKR_KC46 | length / span / height / MTOW | 50.5 m / 47.5 m / 16.1 m / 188,241 kg | 50.5 / 47.5 / 16.1 / 188,241 kg | https://www.boeing.com/defense/tankers-and-transports/kc-46-pegasus | agree |
| US_TKR_KC46 | total_fuel_kg | 96,297 | 212,299 lb (96,297 kg) | Boeing | agree |
| US_TKR_KC46 | max_transfer_fuel_kg | 94,198 | 207,672 lb (94,198 kg) | https://www.airandspaceforces.com/weapons/kc-46/ ; Wikipedia | agree |
| US_TKR_KC46 | boom / drogue / receptacle rates | 1,200 / 400 / 1,200 gpm | 1,200 / 400 (WARP and CDS) / 1,200 gpm | Boeing; AFM | agree |
| US_TKR_KC46 | max_speed_kmh | 1,025 (917-1,046) | Mach 0.86 / 637 mph (1,025 km/h) per Boeing; AFM 650 mph; Wikipedia 570 mph | Boeing; AFM; https://en.wikipedia.org/wiki/Boeing_KC-46_Pegasus | agree |
| US_TKR_KC46 | ceiling_m | 12,222 (12,222-13,106) | Wikipedia 40,100 ft; AFM 43,000 ft | Wikipedia; AFM | agree |
| US_TKR_KC46 | ferry_range_km | 11,829 | 7,350 mi (11,830 km) | AFM; Wikipedia | agree |
| US_TKR_KC46 | cargo_kg | 29,484 | 65,000 lb | AFM | agree |
| KC-135 (second_variant) | in_service | 370 (365-375) | TAI 375 (Sep 2025); budget docs "roughly 370"; AFM data page 325 R + 51 T = 376 (older) | Almanac TAI; AFM 2027 budget; https://www.airandspaceforces.com/weapons/kc-135/ | agree |
| KC-135 | length / span / MTOW | 41.53 m / 39.88 m / 146,284 kg | 136.3 ft / 130.8 ft / 322,500 lb | AFM KC-135 page | agree |
| KC-135 | max / cruise speed | 933 / 853 km/h | 933 km/h; 530 mph (850 km/h) | https://en.wikipedia.org/wiki/Boeing_KC-135_Stratotanker ; AFM | agree |
| KC-135 | ceiling / ferry range / range with offload | 15,240 m / 17,727 km / 2,414 km | 50,000 ft / 11,015 mi / 1,500 mi with 150,000 lb | AFM; Wikipedia | agree |
| KC-135 | max_transfer_fuel_kg | 90,718 | AFM: maximum transfer load 200,000 lb. Wikipedia: 200,000 lb is total fuel capacity | AFM; Wikipedia | agree with AFM; Wikipedia citation does not support "transfer" (F4) |
| KC-135 | boom / MPRS rate, MPRS count | 1,100 / 450 gpm, 20 | 1,100 / 450 gpm, 20 KC-135R with MPRS | AFM KC-135 page | agree |
| KC-135 | cargo_kg | 37,648 | 83,000 lb | AFM | agree |
| KC-135 | crew | 3 (3-4) | Wikipedia 3 (navigator on some missions); AFM lists navigator (4) | Wikipedia; AFM | agree |

## Citation audit (13 cited sources opened)

| Source id | Datum(s) checked | Supports? |
|---|---|---|
| afm-wpn-e3 | E-3 inventory 16, dimensions, MTOW 335,000 lb, 360 mph, 250-mile radius | Yes |
| afm-almanac-2026-tai | E-3G 16, KC-46A 96, KC-135 375 | Yes |
| afm-awacs-homestretch-2025 | E-3 MC rate 55.7%, 16 kept | Yes |
| afm-e3-options-2026 | 55.7%, 18 at AMARG, crew 17+ | Yes |
| nato-awacs-topic | 400 / 520 km, 312,000 km2, more than 10 h, 9,250 km | Yes |
| fas-e3 | 360 mph, more than 8 h, 347,000 lb, 9.1 m dome, 320 km | Yes |
| boeing-e7-aewc | 41,000 ft, 3,500 nm, 21 crew, IFF 300 nm, 4M km2 | Yes. Boeing gives no track count, and the file does not cite Boeing for tracks. |
| afm-e7-five-more-2026 | 7 E-7 on contract, 26 originally planned | Yes |
| afm-e7-155b-2026 | "range in excess of 400 kilometers"; 7 jets | Yes |
| aftech-737aewc | more than 200 nm, more than 3,000 targets, 955 km/h, 7,040 km, more than 9 h | Yes |
| wiki-mesa | 600 / 370 / 240 km, 180 tracks | Yes |
| boeing-kc46 | dimensions, MTOW, fuel, offload rates, Mach 0.86 | Yes |
| afm-kc46-lot13-2026 | 116 delivered; 184 + 75 | Yes |
| afm-kc46-100th-2025 | 263 planned, 100th on 2 Dec 2025 | Yes |
| afm-tanker-fleet-2027-budget | about 105 KC-46, about 370 KC-135, 15 in FY27, 18 a year | Yes |
| afm-kc46-rvs-2028 | 62% MC rate (2024) | Yes |
| afm-wpn-kc46 / afm-wpn-kc135 | fuel, transfer, rates, cargo, ranges | Yes. The KC-46 data page's inventory of 89 is stale, but the file does not use it as the headline figure. |
| wiki-kc135 | max transfer 90,718 kg | Partly. Wikipedia describes 200,000 lb as total fuel capacity, not transfer fuel. |

Result: all checked citations support their figures, except the minor wiki-kc135 point (F4).

## Findings

- **F1 (minor, calibration): E-3 `performance.endurance_h` is labelled `high`.** The cited sources disagree: FAS (the USAF fact sheet) says "more than 8 hours" unrefuelled, while NATO says over 10 hours for the NATO E-3A. The file's own min/max is 8-11. Under SCHEMA, reliable sources that differ call for `medium`. Correction: set confidence to `medium` and note that 8 h is the USAF lower bound. Sources: https://man.fas.org/dod-101/sys/ac/e-3.htm and https://www.nato.int/cps/en/natohq/topics_48904.htm
- **F2 (minor, simulation calibration): the E-7A MESA headline range of 600 km is the most optimistic figure.** It rests on Wikipedia alone. AFM, citing Boeing, gives more than 400 km, and Airforce Technology gives more than 200 nm (370 km). The file is honest about this (low, estimate, min/max 370-600), but a simulation that reads `value` will get the upper extreme. Correction: use a central value of about 400-450 km and keep 600 as the max for a sector-focused look-up mode. Sources: https://www.airandspaceforces.com/pentagon-finds-1-55b-for-e-7-wedgetail-mostly-in-classifed-budget/ and https://www.airforce-technology.com/projects/737aewc/
- **F3 (minor, calibration): E-7A `endurance_h` is 10 (9-10), labelled high.** Boeing says missions exceed ten hours; Airforce Technology says more than 9 hours on station. These measure different things (mission length vs time on station), so the label is acceptable. The note should say that 10 h is a lower bound ("exceeds"). Source: https://www.boeing.com/defense/patrol-early-warning-and-battle-management/e-7-aewc
- **F4 (minor, citation): `second_variant.fuel.max_transfer_fuel_kg` (90,718 kg) cites wiki-kc135.** Wikipedia gives 200,000 lb as total fuel capacity, not as transfer fuel. AFM, reproducing the USAF fact sheet, does state "maximum transfer load 200,000 lb", so the figure stands. Correction: drop wiki-kc135 from this datum, or note that 200,000 lb is effectively the total fuel load and cannot all be offloaded in practice. Sources: https://www.airandspaceforces.com/weapons/kc-135/ and https://en.wikipedia.org/wiki/Boeing_KC-135_Stratotanker
- **F5 (minor, stale detail): KC-46 `mission_capable_rate_pct` (62) and E-3 (55.7) are FY2024 figures.** The USAF has published no rates since. Both notes already say this. No change needed beyond keeping `medium`. Sources: https://www.airandspaceforces.com/kc-46-plan-readiness-boost-vision-system-2028/ and https://www.airandspaceforces.com/article/awacs-enters-the-homestretch/
- **F6 (minor, completeness/verification gap): E-7A `in_service` = 0.** No opened page reports a USAF E-7A delivery; the prototypes were still being modified in the UK as of mid-2026. I could not search for a late-2026 first flight or delivery because the search budget was exhausted, so this should be re-checked at the next update. Source: https://www.airandspaceforces.com/pentagon-finds-1-55b-for-e-7-wedgetail-mostly-in-classifed-budget/

No critical or major findings.

## Resolution

Fix pass on 2026-12-08. None of the findings had been applied before this pass. Web access: WebSearch (1 standard query) and WebFetch both worked. The af.mil release returned 403 to direct fetch, so its FY2028 delivery date comes from search-result text only. The validator now reports 0 errors and 0 warnings (79 datums: 21 high / 39 medium / 19 low).

- **F1 (E-3 endurance confidence): accepted.** Changed confidence from high to medium. The note now says 8 h is the USAF lower bound for the TF33-engined E-3G and that reliable sources differ (FAS more than 8 h, NATO more than 10 h). The value stays 8 and min/max stays 8-11.
- **F2 (E-7A MESA headline range): accepted, kept as a range.** Value changed from 600 to 400 km, with min/max 370-600 kept. I re-opened both sources. AFM ($1.55B article, citing Boeing) says "a range in excess of 400 kilometers" and Airforce Technology says "more than 200nm". The note explains that 600 km comes from Wikipedia alone and probably reflects a sector-focused look-up mode. Confidence stays low and estimate stays true.
- **F3 (E-7A endurance note): accepted.** Value and high confidence are unchanged. Airforce Technology re-checked: "more than nine hours" time on station. The note now says both figures are "more than" figures, that 10 h is a lower bound on unrefuelled mission length, and that 9 h measures time on station, which is different.
- **F4 (KC-135 transfer fuel citation): accepted.** Removed wiki-kc135 from `second_variant.fuel.max_transfer_fuel_kg`; it is still used on other datums. The value of 90,718 kg rests on AFM, which I re-checked: "Max transfer load 200,000 lb at 1,100 gpm (boom)". The note now says 200,000 lb is effectively the total fuel load and that the practical planning figure is 150,000 lb offloaded at 1,500 mi.
- **F5 (FY2024 mission-capable rates): rejected (no change needed).** Both notes already say the figures are FY2024 and confidence is already medium, as the judge recommended.
- **F6 (E-7A in_service = 0): accepted (re-checked, value unchanged).** A December 2026 search found no report of a USAF E-7A first flight or delivery. The first prototype airframe (N471DS) reached Birmingham, UK in March 2026 for conversion by STS Aviation Services (AviationA2Z), and the USAF release on the prototype contract plans delivery of the two prototypes in FY2028. I updated the note and added two source records, `a2z-e7-uk-conversion-2026` and `usaf-e7-price-agreement`.
