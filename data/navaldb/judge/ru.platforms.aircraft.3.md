# Judge report: ru/platforms.aircraft.3.json

Auditor: independent judge (second pass). Date: 2026-12-08.
File: `/Users/tje/newwarship/data/navaldb/ru/platforms.aircraft.3.json` (1 entry, `RU_UAV_FORPOST`, with Kronshtadt Orion under `other_variants`).
Validator: `1 file(s), 1 entries, 27 datums (high 4 / medium 10 / low 13; 9 estimates; 6 null) — 0 error(s), 0 warning(s)`.

Web access: WebFetch worked throughout. WebSearch returned "budget used up" on the first call, so all checks were made by opening pages directly: the cited pages, plus the FPRI PDF text extracted locally, Oryx, and the Russian Wikipedia Orion article. I could not run independent searches for sources beyond those, so some "independent" checks are cross-checks between the cited sources and not fresh discoveries.

## Verdict

This file is careful and in good shape. All the simulation-critical Forpost-R figures I checked match what the cited pages say: 500 kg take-off mass, 6,000 m ceiling, up to 18 h endurance, the +100 km datalink radius, 180/120 km/h max/cruise speed, 250 km radius, 5.85 m length and 8.55 m span. The original-Forpost figures (>450 kg, >200 km/h, ~5,000 m, 17 h, 250 km) also check out, as do the FPRI production plan (4/6/8/12/18/30), FPRI's loss counts (6 Forpost, 6 Orion), the Orion-E figures (1,000 kg, 200-250 kg payload, 24 h, 7,500 m, 250 km, up to four Vikhr), the Oryx count of 15 Orions, and the UNITED24 shoot-down at 4,300 m. Confidence labels are mostly earned, and where sources disagree the file records min/max instead of hiding it.

The main problems:
- (1) All five weapon/sensor cross-reference ids (`RU_EO_GOES540`, `RU_BOMB_KAB20`, `RU_ASM_KHBPLA`, `RU_BOMB_UPAB50`, `RU_ASM_VIKHR`) are missing from `roster.json` and are defined in no file, so the simulation cannot resolve them.
- (2) The armed variant is named "Forpost-R", but FPRI and Oryx call the combat version shown at Army-2021 "Forpost-RU". That naming question is not recorded.
- (3) The headline combat-radius value of 250 km sits awkwardly with the MoD's 2019 statement that the Forpost-R datalink adds 100 km.
- (4) A few attribution slips: TASS Zapad-2021 says "Forpost", not "Forpost-R". The English Wikipedia spec table is for the Searcher II Mk3, not the Mk II. The GOES-540/GOES-4 detail comes from Mil.Today, not Calibre.

None of these is critical to performance. Score: 8/10.

## Figures independently checked

| Entry / field | File value | Value found | Source URL | Result |
|---|---|---|---|---|
| Forpost-R mtow_kg | 500 (436-500) | 500 kg take-off mass (MoD) | https://lenta.ru/news/2021/09/15/forpost/ ; http://www.newsru.co.il/world/26aug2019/forpost_r_109.html ; https://www.vesti.ru/article/1356563 ; https://www.calibredefence.co.uk/forpost-r-enters-service-with-russian-navy/ | agree |
| Forpost (orig) mass | >450 kg | "over 450 kg" | https://www.armyrecognition.com/archives/archives-naval-defense/naval-defense-2018/russian-navy-to-use-uav-for-cruise-and-anti-ship-missile-targeting | agree |
| Searcher II mtow (min) | 436 | 436 kg (ru-wiki table); 450 kg (en-wiki, Mk3 table) | https://ru.wikipedia.org/wiki/Форпост_(БПЛА) ; https://en.wikipedia.org/wiki/IAI_Searcher | agree |
| Forpost-R ceiling_m | 6000 (5000-7010) | 6 km (MoD); orig ~5,000 m; Searcher 6,100 / 7,010 m | Vesti, newsru, Army Recognition, en/ru Wikipedia (above) | agree |
| Forpost-R endurance_h | 18 (15-20) | ~18 h (MoD); orig 17 h; Searcher 15-18 h (ru-wiki), 20 h (en-wiki) | Vesti, newsru, Army Recognition, Wikipedia | agree |
| Forpost-R max_speed_kmh | 180 (180-201) | 180 km/h (Calibre); orig >200; Searcher 201 | Calibre; Army Recognition; en-wiki | agree |
| Forpost-R cruise_speed_kmh | 120 (110-150) | 120 (Calibre); loiter 110-150 (en-wiki); cruise 146 (ru-wiki) | Calibre; Wikipedia | agree |
| Forpost-R combat_radius_km | 250 (250-400) | Calibre 250 km; MoD +100 km for new datalink; ru-wiki "up to 400 in the Forpost version"; en-wiki range 350 | Calibre; Vesti; newsru; ru-wiki; en-wiki | agree with spread; see finding F3 on the choice of headline value |
| length / wingspan | 5.85 / 8.55 m | 5.85 / 8.55 m | Calibre; en-wiki; ru-wiki | agree |
| payload_kg | 100 (60-120) | Calibre 60-100 (image implies >=84); Lenta up to 120; newsru 100 (Searcher Mk II only) | Calibre; Lenta; newsru | agree |
| delivered_all_services | 90 | ~30 complexes x 3 UAVs by end-2017 (MoD source per ru-wiki); en-wiki "30 systems with 3 UAVs each" | ru-wiki; en-wiki | agree (low/estimate appropriate) |
| building_or_planned note | UZGA plan 4/6/8/12/18/30; <10/yr | Figure 2: 4, 6, 8, 12, 18, 30 (2021-2026); Figure 1: "<10 Forpost" | https://www.fpri.org/wp-content/uploads/2023/11/russian-military-drones-.pdf | agree |
| first_commissioned / licence start | 2012 | UZGA "launched production of the licensed Israeli UAVs in 2012" | FPRI | agree |
| Pacific Fleet Yelizovo | 6 UAVs + GCS by Jan 2014 | same | ru-wiki Forpost | agree |
| KAB-20 rounds | 4 (2-4) | Lenta: two bombs dropped (bmpd guessed KAB-20S); Calibre: one image shows four KAB-20; 21 kg, 7 kg warhead, 8 km | Lenta; Calibre | agree |
| GOES-540 / GOES-4 sensor | GOES-540 basic, GOES-4 optional, 32 kg, cooled 3-5 um | same; also the expert claim that the Israeli MOSP lacked rangefinder/illuminator | https://mil.today/2019/Science42/ | agree (but see F5 on attribution) |
| Northern Fleet first; unmanned regiments in 4 fleets + 2 flotillas | as stated | same | Calibre | agree |
| Losses Feb 2022-Sep 2023 | 6 Forpost, 6 Orion | same | FPRI | agree |
| Forpost-R shoot-down 27 Jul 2026 | 4,300 m, Kursk, sixth confirmed loss | same (Chaklun-KM interceptor) | https://united24media.com/war-in-ukraine/ukraine-downs-rare-high-value-russian-forpost-r-strike-drone-at-4300-meters-video-21111 | agree |
| Orion-E mtow_kg | 1000 (1000-1150) | 1,000 (AFT); 1,000-1,100 (NVO); 1,150 (en-wiki) | https://www.airforce-technology.com/features/russias-top-long-range-attack-drones/ ; https://nvo.ng.ru/armament/2021-12-02/1_1168_export.html ; https://en.wikipedia.org/wiki/Kronshtadt_Orion | agree |
| Orion payload_kg | 200 (200-250) | 200 (NG 2017, AFT); 250 (NVO, en-wiki) | https://www.ng.ru/armies/2017-07-25/7_7036_orion.html ; AFT; NVO | agree |
| Orion endurance / ceiling / radius | 24 h / 7,500 m / 250 km | 24 h; 7,500 m; 250 km (NG 2017); 7-8 km, 250 km LOS, SATCOM removes the limit (NVO) | NG 2017; NVO | agree |
| Orion max speed / cruise | 200 / 120 (120-200) | 200 / 120 (en-wiki, AFT); 120-200 (ru-wiki) | AFT; en-wiki; https://ru.wikipedia.org/wiki/Орион_(БПЛА) | agree |
| Orion wingspan / length | 16 (16-16.3) / 8 m | 16 m / 8 m (en-wiki); 16.3 m (ru-wiki) | en-wiki; ru-wiki | agree |
| Orion ferry_range_km | 1440 | 1,440 km (en-wiki) | en-wiki | agree (low confidence justified) |
| Orion Vikhr load | 4 | "up to four Vikhr-M", 45 kg / ~60 kg in container | NVO | agree |
| Orion bomb load | 4 x 50 kg | four guided bombs/missiles incl. KAB-50, UPAB-50S (30 km); Orion-E four 50 kg or two 100 kg | AFT | agree |
| Orion losses (Oryx) | 15 | "15 Orion", all destroyed | https://www.oryxspioenkop.com/2022/03/list-of-aircraft-losses-during-2022.html | agree |
| Banderol claims | 500 km, 500 km/h, ~250 lb | same (GUR claims) | https://www.twz.com/air/new-small-russian-cruise-missile-captured-by-ukraine-intelligence | agree |

## Citation audit

| Source id | Claim checked | Result |
|---|---|---|
| calibre-forpost-r-navy-2025 | 500 kg, 5.85/8.55 m, 60-100 kg, 180/120 km/h, 6,000 m, 250 km, 18 h, four KAB-20 image, radar payload, Northern Fleet, regiments | supports. It does **not** mention GOES-540/GOES-4, which come from Mil.Today. |
| vesti-forpost-r-first-flight-2019 | 500 kg, 6 km, 18 h, +100 km, APD-85 | supports (Vesti says "weight", not take-off mass) |
| newsru-forpost-r-2019 | 500 kg take-off mass, 6,000 m, 18 h, +100 km; 100 kg payload for Searcher Mk II | supports exactly as the file states |
| lenta-forpost-r-bombing-2021 | two bombs, KAB-20S suggestion, 500 kg, up to 120 kg payload | supports |
| armyrecognition-navy-uav-targeting-2018 | >450 kg, >200 km/h, ~5,000 m, 17 h, 250 km; Baltic drill with Kalibr/Yakhont; "large targets" | supports |
| miltoday-forpost-payload-2019 | GOES-540 / GOES-4 details, MOSP lacking LRF/illuminator | supports (cited only in the entry-level source list, not tied to the sensor entry) |
| fpri-luzin-russian-military-drones-2023 | 2012 start, plan 4-30, <10/yr, APD-85 issues, 6+6 losses, 45 Orion/yr target | supports. FPRI calls the Army-2021 combat version "Forpost-RU". |
| united24-forpost-r-shootdown-2026 | 27 Jul 2026, 4,300 m, sixth confirmed | supports |
| tass-zapad2021-strike-drones | "Forpost-R and Orion first used together" | **partial**: TASS says "Inokhodets and Forpost". Inokhodets = Orion is fine, but "-R" is not in the source. |
| tass-army2021-contracts | Forpost-R contract signed at Army-2021 | supports (no quantity, which matches the file) |
| wiki-iai-searcher | 201 km/h, 110-150 loiter, 20 h, 30 systems x 3, 10 Forpost-R ordered, Mar 2022 missile strike from 3,000 m | supports, but the spec table is headed Searcher II **Mk3**, not Mk II as the file says |
| wiki-ru-forpost | 436 kg, 146 km/h, 7,010 m, 15-18 h, 400 km (Forpost), ~30 complexes, Yelizovo, Kh-BPLA at Army-2021, 5 Donbas losses | supports |
| airforcetech-russia-attack-drones-2020 | Orion 200 km/h, 24 h, four bombs/missiles, UPAB-50S 30 km; Orion-E 1,000 kg, 200 kg | supports |
| nvo-karnozov-orion-export-2021 | 1,000-1,100 kg, 250 kg, 7-8 km, 250 km / SATCOM, four Vikhr, APD-115T, 3-4 h Syria sorties | supports |
| ng-orion-e-2017 | 200 kg, 250 km, 24 h, 7,500 m | supports |
| wiki-kronshtadt-orion | 8 m, 16 m, 1,150 kg, 120 cruise, 1,440 km, 48+ (better source needed), Algeria 2026 | supports |
| wiki-ru-orion | 16.3 m, 120-200 km/h, ~30 built, 250/300 km, 6 KAB-20 / 3 KAB-50, 55.5 kg MOES, MF-2 | supports |
| oryx-aircraft-losses-ukraine | 15 Orion | supports. Note that Oryx lists only 1 "Forpost-RU". |
| twz-banderol-2025 | 500 km, 500 km/h, ~250 lb, Orion platform | supports |
| ain-orion-e-dubai-2021 | SATCOM terminal | supports |

I audited 20 citations: 19 support the claim and 1 (TASS Zapad-2021) only partly does.

## Findings

**F1 (major): weapon and sensor ids are missing from the roster and not defined anywhere.**
- `RU_EO_GOES540`, `RU_BOMB_KAB20`, `RU_ASM_KHBPLA`, `RU_BOMB_UPAB50` and `RU_ASM_VIKHR` appear only in `ru/platforms.aircraft.2.json` and `.3.json`. None is in `roster.json`, and no weapons or sensors file defines them.
- SCHEMA.md says `roster.json` is the canonical cross-reference vocabulary.
- As a result the armament and sensor links cannot be resolved by the simulation. The validator does not catch this.
- Fix: add them to the roster and create the weapon/sensor entries, or mark them as suggested ids.
- Evidence: local `grep` of `data/navaldb`. External context: https://mil.today/2019/Science42/ and https://www.calibredefence.co.uk/forpost-r-enters-service-with-russian-navy/

**F2 (minor/major, naming): "Forpost-R" vs "Forpost-RU".**
- FPRI says the combat version shown at Army-2021 is "Forpost-RU".
- Oryx records the loss as "Forpost-RU".
- The MoD/TASS contract and the 2019 first flight use "Forpost-R", which is the import-substituted aircraft.
- The file treats "Forpost-R" as the armed version without noting the -RU designation.
- Fix: record both designations in `variant_modelled` / notes.
- Evidence: https://www.fpri.org/wp-content/uploads/2023/11/russian-military-drones-.pdf ; https://www.oryxspioenkop.com/2022/03/list-of-aircraft-losses-during-2022.html

**F3 (minor): headline combat_radius for the variant modelled.**
- The variant modelled is Forpost-R, and the MoD said its new datalink adds 100 km (about 350 km).
- Calibre (2025) still quotes 250 km, and the file records 250-400 as min/max.
- The headline 250 is defensible, but the note should say plainly that the variant-specific MoD statement points to about 350 km.
- Better still, use 350 as the max instead of 400. The 400 km figure is ru-wiki-only and is said for "the Forpost version" generally.
- Evidence: https://www.vesti.ru/article/1356563 ; https://www.calibredefence.co.uk/forpost-r-enters-service-with-russian-navy/

**F4 (minor, citation): TASS Zapad-2021 wording.**
- TASS says "Inokhodets and Forpost" drones were used together for the first time. It does not say "Forpost-R".
- Fix: reword in the notes.
- Evidence: https://tass.com/defense/1337289

**F5 (minor, attribution): the GOES-540 / GOES-4 sensor note has no linked source and reads as if it came from Calibre.**
- The details (32 kg, cooled 3-5 um, Ural OMZ, NPP AME, the MOSP downgrade) are correct as given by Mil.Today.
- Calibre does not mention them.
- Fix: name `miltoday-forpost-payload-2019` explicitly in the sensor note.
- Evidence: https://mil.today/2019/Science42/

**F6 (minor, citation): the English Wikipedia specs are for the Searcher II Mk3.**
- The file attributes 201 km/h, 110-150 km/h loiter, 20 h and 6,100 m to the "Searcher Mk II".
- The en-wiki table is headed Searcher II Mk3 and gives MTOW 450 kg.
- Evidence: https://en.wikipedia.org/wiki/IAI_Searcher

**F7 (minor, completeness): Forpost loss counts disagree and only one is shown.**
- FPRI counts 6 Forpost losses (to Sep 2023).
- UNITED24 calls the July 2026 kill the sixth visually confirmed loss of the type.
- Oryx lists only 1 "Forpost-RU" (Orion: 15).
- The file gives Oryx's count for Orion but not for Forpost. Adding it would expose the disagreement.
- Evidence: https://www.oryxspioenkop.com/2022/03/list-of-aircraft-losses-during-2022.html

**F8 (minor, calibration): Orion `mtow_kg` and `payload_kg` are `medium` confidence.**
- Several independent outlets (AFT, NVO, NG, en-wiki) agree within 10-25%.
- `medium` is fine for that spread. No change needed; I note it only as confirmed.

Confirmed and needing no change:
- Every top-level Forpost-R performance figure and its confidence label.
- The FPRI production and loss figures.
- The Orion-E figure set, the Banderol claims (correctly flagged as GUR claims) and the UNITED24 shoot-down details.
- The Kh-BPLA strike loadout count of 2 is clearly flagged as an analyst assumption. That is acceptable.
