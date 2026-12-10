# Judge report: cn/platforms.aircraft.3.json

Judge run: 2026-12-08. Independent audit with live web research (WebSearch/WebFetch available; all figures below were read on pages opened during this audit).
Validator: `node scripts/navaldb-validate.mjs` reports 1 file, 7 entries, 154 datums (high 4 / medium 35 / low 115; 96 estimates; 25 null), 0 errors, 0 warnings.

## Verdict

This is a careful, well-hedged file. Almost every figure I re-derived (IISS Military Balance 2026 inventory counts via Wikipedia, Ka-31 radar and performance, Z-18F MTOW/speed/sonobuoys, WZ-7 speed/altitude/range, BZK-005 endurance, TB-001 specs, WZ-8 speed/altitude/range, GJ-11 two internal bays, Z-20F eight KD-10s) matches the sources, and the confidence labels are mostly conservative (low/estimate dominate). The main defect is a misreported citation that hides a real disagreement: Huitong credits the Z-18F with up to **two** torpedoes, not four, yet the file cites Huitong in support of a four-torpedo, medium-confidence figure with no min. Smaller problems: the Z-9C range/endurance are export Z-9EC figures labelled medium (disclosed in the note, but medium overstates it for a variant-transferred number); Naval Technology is cited for a depth-charge count it does not give; Huitong's explicit Z-20F torpedo count (up to 2, Yu-12) and its eight H-1 depth-charge option are misdescribed or omitted; Wikipedia's Z-20 "combat range" is stored as ferry range. No entry describes a non-existent system, and no weapon class is wrong. Score 8/10.

## Figures independently checked

| Entry | Field | File value | Judge value | Source | Result |
|---|---|---|---|---|---|
| CN_HELO_Z9C | status.in_service | 25 (14 Z-9C + 11 Z-9D), +2 Z-9S | Z-9C 14, Z-9D 11, Z-9S 2 (IISS MB 2026) | https://en.wikipedia.org/wiki/People%27s_Liberation_Army_Naval_Air_Force | agree |
| CN_HELO_Z9C | Z-9S by serial | at least 8 | 370-377, "at least 8" | http://chinese-military-aviation.blogspot.com/p/helicopters-i.html | agree |
| CN_HELO_Z9C | armament torpedo rounds | 2 Yu-7 | up to two Yu-7A | http://chinese-military-aviation.blogspot.com/p/helicopters-i.html | agree |
| CN_HELO_Z9C | Z-9D YJ-9 rounds | 4 | up to four YJ-9 on stub wings; TL-10B 15 km, M0.85, 30 kg | http://chinese-military-aviation.blogspot.com/p/helicopters-i.html | agree |
| CN_HELO_Z9C | sensors | KLC-1 / KLC-3B / Type 605 | same | http://chinese-military-aviation.blogspot.com/p/helicopters-i.html | agree |
| CN_HELO_Z9C | range_km / endurance_h | 427 km / 2.27 h (medium) | 427 km, 2.27 h — but for the export **Z-9EC** | https://www.naval-technology.com/features/feature-the-worlds-best-anti-submarine-warfare-asw-helicopters-4153353/ | agree on number; variant transfer (see F2) |
| CN_HELO_Z9C | length/rotor/height/empty/MTOW/max/cruise/ceiling/ferry | 12.11/11.94/4.01/2050/4100/305/260/4500/1000 | identical (Z-9B) | https://en.wikipedia.org/wiki/Harbin_Z-9 | agree |
| CN_HELO_Z18F | status.in_service | 10 (max 12) | Z-18F 10 (IISS) | https://en.wikipedia.org/wiki/People%27s_Liberation_Army_Naval_Air_Force | agree |
| CN_HELO_Z18F | aew_in_service | 4 (max 9) | Z-18J 4+ (IISS); Huitong "at least three" on Liaoning | wiki-planaf; http://chinese-military-aviation.blogspot.com/p/helicopters-iii.html | agree (Huitong "six Z-18A codes" not found by me; plausible) |
| CN_HELO_Z18F | mtow_kg | 13,800 | 13.8 t | Naval Technology; https://en.wikipedia.org/wiki/Changhe_Z-18 | agree |
| CN_HELO_Z18F | max_speed_kmh | 336 (min 330) | >330 (NT); 336 (Wiki) | both above | agree |
| CN_HELO_Z18F | ferry_range_km | 900 (max 1000) | 900 km (NT) | Naval Technology | agree |
| CN_HELO_Z18F | dims (23.05 / 19 / 7 / 7000), ceiling 9000, crew 2 | same | same | https://en.wikipedia.org/wiki/Changhe_Z-18 | agree |
| CN_HELO_Z18F | sonobuoys | 32 (min 30) | 32 (NT, Wiki); 30 ramp openings (Huitong) | NT; Wiki; Huitong III | agree |
| CN_HELO_Z18F | torpedo rounds | 4, medium, no min | NT/Wiki: 4 Yu-7; **Huitong: "up to two Yu-7A or Yu-12"** | http://chinese-military-aviation.blogspot.com/p/helicopters-iii.html | disagree (F1) |
| CN_HELO_Z18F | Z-18J radar range | 200 (max 320) | Huitong >200 km; Wiki 320 km | Huitong III; Wiki Z-18 | agree |
| CN_HELO_Z20F | in_service | 6 (min 2) | IISS 2+; Huitong six two-digit codes | wiki-planaf; Huitong III | agree |
| CN_HELO_Z20F | sonobuoy launcher | 25 | "25-round sonobuoy box launcher" | Huitong III | agree |
| CN_HELO_Z20F | KD-10 rounds | 8 | eight live KD-10, four per side, Jan 2021 | https://www.twz.com/38680/this-is-our-best-look-yet-at-chinas-z-20f-seahawk-clone-toting-air-to-ground-missiles | agree |
| CN_HELO_Z20F | YJ-9 rounds | 4 | up to 4 on forward pylons | Huitong III | agree |
| CN_HELO_Z20F | torpedo rounds | 2 "analyst assumption" | Huitong states up to 2 (Yu-12) | Huitong III | agree on value; note misreads source (F4) |
| CN_HELO_Z20F | dims/perf (20 m, 5.3 m, 5000/10000 kg, 360/290 km/h, 6000 m, 4000 kg ext) | same | same | https://en.wikipedia.org/wiki/Harbin_Z-20 | agree |
| CN_HELO_Z20F | ferry_range_km | 560 | Wikipedia gives 560 km as **combat range** | https://en.wikipedia.org/wiki/Harbin_Z-20 | field mislabel (F5) |
| CN_HELO_Z20F | Z-20J KD-9 | up to 8 KD-9 or 4 YJ-9 | same | Huitong III | agree |
| CN_HELO_KA28 | in_service / Ka-31 | 14 / 9 | Ka-28 14, Ka-31 9 (IISS); 6+8 Ka-28, 9 Ka-31 delivered 2010-11 | wiki-planaf; http://chinese-military-aviation.blogspot.com/p/helicopters-ii.html | agree |
| CN_HELO_KA28 | torpedo | 1 APR-3E | 350 mm APR-3E in bay | Huitong II | agree |
| CN_HELO_KA28 | sonobuoys | 12 (max 36) | FAS 12; Wiki up to 36 | https://man.fas.org/dod-101/sys/ac/row/ka-29.htm; https://en.wikipedia.org/wiki/Kamov_Ka-27 | agree |
| CN_HELO_KA28 | dims/MTOW/speed/ceiling/range | 11.3/15.8/5.5/12000/270/205/5000/900 (800-980) | Wiki 11.3/15.8/5.5/12000/270/205/5000/980; FAS 10.4/15.75/11000/260/432 nm; NT 900 | Wiki, FAS, NT | agree |
| CN_HELO_KA28 | Ka-31 radar 150 km fighter / 100-200 km ship / 40 tracks / 3500 m / 100 & 250 km/h / 2.5 h / 600 km / 12,200 kg | same | same | https://www.airforce-technology.com/projects/ka31/ | agree |
| CN_UAV_WZ7 | in_service | 20 (14-20), naval 8 | PLAAF 12 (IISS 2023) + PLAN 8 (Rupprecht 2018) | https://en.wikipedia.org/wiki/Guizhou_Soar_Dragon | agree |
| CN_UAV_WZ7 | cruise / altitude / range | 750 km/h / 18,000 m / 7000 (min 4500) | 405 kt, 18,000 m, 3,780 nmi (Bellingcat/Jane's); Huitong range 4,500 km | https://www.bellingcat.com/news/rest-of-world/2018/03/23/soar-dragon-uavs-deploy-yishuntun-airbase/ ; Huitong UAV II | agree |
| CN_UAV_WZ7 | endurance | 10 h (min) | "at least 10 hours" | https://www.twz.com/air/first-known-chinese-wz-7-high-altitude-drone-flight-over-sea-of-japan | agree |
| CN_UAV_WZ7 | dims / MTOW | 14 / 22.8 / 3.9 / 7500 (Wiki 14.33/24.86/5.41 as max) | same | Huitong UAV II; Wiki | agree |
| CN_UAV_WZ7 | armament | none | ISR only, no weapons | https://www.twz.com/japanese-fighters-intercept-chinas-high-flying-wz-7-drone-for-first-time | agree |
| CN_UAV_BZK005 | in_service | 21 (PLAN) | PLANAF 21 (PLAAF 84) | https://en.wikipedia.org/wiki/Harbin_BZK-005 | agree |
| CN_UAV_BZK005 | 9 m / 19 m / 1250 kg / 150 kg / 150-180 km/h / 8000 m / 40 h | same | same | Wiki BZK-005; https://www.twz.com/42154/japanese-fighters-intercept-three-chinese-drones-in-as-many-days | agree |
| CN_UAV_BZK005 | TB-001 10/20/3.3 m, 2800/1200 kg, 300 km/h, 8000 m, 35 h; operator PLARF (Huitong) | same | same | Huitong UAV II | agree |
| CN_UAV_BZK005 | TB-001 hardpoints | 4 | four underwing hardpoints | TWZ 42154 | agree |
| CN_UAV_BZK005 | GJ-11 weapon_bays | 2 (high) | two internal bays (Janes, CCTV; TWZ) | https://www.janes.com/defence-intelligence-insights/defence-news/defence/new-details-emerge-on-chinas-gj-11-stealth-uav ; https://www.twz.com/air/china-lifts-the-veil-on-the-gj-11-mysterious-dragon-stealth-ucav | agree |
| CN_UAV_BZK005 | GJ-11 MTOW / payload / radius | 14,000 / 2,000 / 1,500 km | >14 t / >2,000 kg / >1,500 km (Huitong); TWZ: 1,000-2,000 lb class per bay | Huitong UAV II; TWZ veil | agree |
| CN_UAV_WZ8 | speed | Mach 3 (3-4.5), 3500-3704 km/h | Wiki Mach 3 / 3,704 km/h; Huitong 3,500; TWZ guess M3.5-4.5 | https://en.wikipedia.org/wiki/AVIC_WZ-8 ; https://www.twz.com/30121/chinas-high-speed-recon-drone-is-rocket-powered-and-all-about-doing-what-satellites-cant | agree |
| CN_UAV_WZ8 | ceiling | 30,000 (max 50,000) | Huitong >30 km; Wiki 50 km; TWZ ~140,000 ft cap | same | agree |
| CN_UAV_WZ8 | range after release | 2,400 (1,500-2,400) | TWZ ~1,500 miles; Huitong 1,500 km; Wiki 8,000 km (rejected with reason) | same | agree |
| CN_UAV_WZ8 | dims | 11.5 / 6.7 / 2.2 | same | Wiki WZ-8 | agree |

## Citation audit

| Datum | Cited source | Supports? |
|---|---|---|
| Z-9C range 427 km, endurance 2.27 h | navaltech-asw-helos-2019 | Yes for the number, but the page describes the export Z-9EC (note discloses this) |
| Z-9C counts 14+11+2 | wiki-planaf | Yes (IISS MB 2026, p.254) |
| Z-9C 2 torpedoes, Z-9D 4 YJ-9 | huitong-helicopters-1 | Yes |
| Z-18F 4 torpedoes | navaltech / wiki-changhe-z18 / huitong-helicopters-3 | NT and Wiki yes; **Huitong no — says up to two Yu-7A or Yu-12** |
| Z-18F 32 sonobuoys, 13.8 t, >330 km/h, 900 km | navaltech / wiki-changhe-z18 | Yes |
| Z-20F 25-round sonobuoy launcher | huitong-helicopters-3 | Yes |
| Z-20F 8 KD-10 | twz-z20f-kd10-2021 | Yes |
| Z-20F sensor/datalink description | twz-z20f-first-look-2019 | Yes |
| Ka-28 counts, APR-3E, Osminog, VGS-3, MAD | huitong-helicopters-2 | Yes |
| Ka-28 depth charges "six to eight (Huitong, Naval Technology)" | navaltech-asw-helos-2019 | **Partial — NT names PLAB-250-120 but gives no count and does not call them depth charges** |
| Ka-31 radar/performance | aft-ka31 | Yes, all values |
| Ka-27 sonobuoys 12 | fas-ka27-helix | Yes |
| WZ-7 750 km/h, 18 km, 7,000 km | bellingcat-wz7-2018 | Yes (405 kt; 3,780 nmi) |
| WZ-7 endurance >=10 h | twz-wz7-seaofjapan-2024 | Yes |
| WZ-7 20 in service | wiki-wz7 | Yes (12 + 8) |
| BZK-005 21 / 40 h | wiki-bzk005 / twz-drones-japan-2021 | Yes |
| TB-001 4 hardpoints | twz-drones-japan-2021 | Yes |
| GJ-11 two bays | janes-gj11-details-2026, twz-gj11-veil-2026 | Yes |
| WZ-8 Mach 3, 50 km, dims | wiki-wz8 | Yes |
| WZ-8 1,500 miles | twz-wz8-rocket-2019 | Yes |
| Z-20 dims/perf | wiki-harbin-z20 | Yes (but 560 km is "combat range") |

24 datums audited; 2 citations fail to support the claim as written (Huitong for Z-18F four torpedoes; Naval Technology for the depth-charge count).

## Findings

**F1 (major) — CN_HELO_Z18F armament[0].rounds (Yu-7 torpedoes) = 4, medium, no min.** Huitong (cited) says the pylons carry "up to two Yu-7A or Yu-12 torpedoes and AShMs (e.g. YJ-9)", and gives Yu-12 rather than "possibly Yu-7K" as the note says. The disagreement between Naval Technology/Wikipedia (4) and Huitong (2) is hidden. Correction: value 4, min 2, max 4, note the Huitong figure and the Yu-12 option; confidence low-to-medium. Evidence: http://chinese-military-aviation.blogspot.com/p/helicopters-iii.html

**F2 (minor) — CN_HELO_Z9C performance.range_km 427 and endurance_h 2.27 labelled medium.** Naval Technology gives these for the export Z-9EC (Pakistan), not the PLAN Z-9C. The note discloses this, but a variant-transferred figure from one source should be low with estimate=true. Evidence: https://www.naval-technology.com/features/feature-the-worlds-best-anti-submarine-warfare-asw-helicopters-4153353/

**F3 (minor) — CN_HELO_KA28 armament note / ASW_DEPTH_CHARGE loadout.** "Six to eight PLAB-250-120 depth charges (Huitong, Naval Technology)": the 6-8 count comes only from Huitong, which also says the Ka-28 "previously" carried them. Naval Technology names PLAB-250-120 anti-submarine bombs and OMAB bombs with no count. Correction: cite the count to Huitong only and say it is historical. Evidence: http://chinese-military-aviation.blogspot.com/p/helicopters-ii.html

**F4 (minor) — CN_HELO_Z20F armament[1] torpedoes.** The note says "Sources say only light ASW torpedoes … the count of two is an analyst assumption" and attributes "Yu-12K" to Huitong. Huitong actually states up to 2 torpedoes (Yu-12) under the rear fuselage pylons, with YJ-9 on the forward pylons. It also lists up to 8 H-1 depth charges, which the file omits. Correction: cite the count to Huitong (estimate=false, low), consider CN_TORP_YU11/Yu-12 as the weapon, and add the depth-charge option. Evidence: http://chinese-military-aviation.blogspot.com/p/helicopters-iii.html

**F5 (minor) — CN_HELO_Z20F performance.ferry_range_km = 560.** English Wikipedia lists 560 km as "combat range", not ferry range. Correction: move it to range_km or relabel it in the note. Evidence: https://en.wikipedia.org/wiki/Harbin_Z-20

**F6 (minor) — CN_HELO_Z18F hardpoints = 4, medium, cited to Naval Technology.** Naval Technology states the load (four torpedoes or YJ-9), not a station count. With Huitong's two-torpedo reading, low is more defensible. Evidence: Naval Technology URL above.

**F7 (minor, unverified) — CN_HELO_Z18F aew_in_service note "six Z-18A codes" (Huitong).** In the Huitong page text I read, only "at least three" Z-18J on Liaoning were stated and no Z-18A count. The max of 9 may rest on a figure I could not locate. Evidence: http://chinese-military-aviation.blogspot.com/p/helicopters-iii.html

**F8 (minor, structural) — CN_UAV_BZK005 bundles an unarmed MALE (top-level hardpoints 0, armament []) with the GJ-11/GJ-21 stealth UCAV (two weapon bays, >2 t payload).** The roster defines this bundling, but a simulation that reads only the top-level fields will treat GJ-21 carrier/LHD UCAVs as unarmed. Recommend a separate roster id for GJ-11/GJ-21. Evidence: https://www.twz.com/air/china-lifts-the-veil-on-the-gj-11-mysterious-dragon-stealth-ucav

Confirmed without issue: all IISS-derived inventory counts; Ka-31 radar and performance set; Ka-28 airframe data; Z-18F MTOW, speed, range and sonobuoys; Z-20F KD-10 load and sonobuoy launcher; WZ-7 performance and counts; BZK-005 and TB-001 specifications; GJ-11 bays; WZ-8 speed, ceiling and range spreads, including the reasoned rejection of Wikipedia's 8,000 km.

## Resolution

Fix pass 2026-12-08. Re-opened Huitong Helicopters III and II, Naval Technology's ASW helicopter feature, and English Wikipedia's Harbin Z-20 page with WebFetch. None of the findings had been applied before this pass. Validator after the fix: 0 errors, 0 warnings.

- **F1: recorded as a range.** Huitong says the Z-18F's four fuselage pylons carry "up to two" Yu-7A or Yu-12 torpedoes. Naval Technology says four Yu-7 or YJ-9. The value stays at 4 with min 2 and max 4, confidence drops from medium to low, and the note now cites both sources and names the Yu-12 (it no longer says "possibly Yu-7K").
- **F2: accepted.** Z-9C range_km (427) and endurance_h (2.27) are now low confidence with estimate=true. The notes say both figures come from the export Z-9EC.
- **F3: accepted.** The Ka-28 note now cites the 6-8 PLAB-250-120 count to Huitong only and marks it as historical (Huitong says "used to carry"). It also says Naval Technology names PLAB-250-120 and OMAB bombs but gives no count.
- **F4: accepted.** The Z-20F torpedo count of 2 is now cited to Huitong as stated: up to 2 Yu-12 on the rear pylons. estimate=false, confidence stays low. The weapon is still recorded under CN_TORP_YU7 because the roster has no Yu-12 id, and no source I opened links the Yu-12 to the Yu-11. The armament note now records Huitong's alternative load of up to 8 H-1 depth charges. There is no armament line for them because the roster has no id for a Chinese air-dropped depth charge.
- **F5: accepted.** Wikipedia's 560 km "combat range" moved from ferry_range_km to range_km (min 460 from Chinese Wikipedia is kept). ferry_range_km is now null.
- **F6: rejected.** Huitong explicitly states "4 pylons installed on both sides of fuselage", so the four-station count is supported by a cited source. Confidence stays medium. The note now says the station count comes from Huitong and that Naval Technology gives only the load.
- **F7: rejected (the note is supported).** Huitong lists six Z-18A code numbers (05, 07, 08, 09, 10, 12) and says at least three Z-18J are on Liaoning. The note now gives the code numbers and says Huitong states no total.
- **F8: rejected for this file.** The MALE / GJ-11 bundling under CN_UAV_BZK005 is set by roster.json, which this pass may not edit. Splitting GJ-11/GJ-21 into its own id is a roster-level change to raise separately.
