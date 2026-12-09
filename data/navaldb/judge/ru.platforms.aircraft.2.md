# Judge report: ru/platforms.aircraft.2.json

Audited 2026-12-08. The validator reports 8 entries and 165 datums, with 0 errors and 0 warnings. **Web access:** yes, but limited. The shared WebSearch budget ran out after the first queries, so almost all of the checking used WebFetch on primary and secondary pages I chose myself. As a result, two claims about events in 2026 could not be checked independently: a Ka-27 lost with a corvette in November 2026, and the Tu-95 losses at Engels on 17 July 2026.

## Verdict

This file is unusually well researched and honest. Every simulation-critical figure I re-derived matched what its sources say: fleet counts, cruise-missile loads, sonobuoy and torpedo loads, radar ranges and track counts, and airframe performance. Where sources disagree (Tu-142 count, Il-38 crew and speed, Ka-27 weights, A-50 MTOW, Ka-31 detection range), the disagreement is recorded as a min/max range rather than hidden. Doubtful capabilities are flagged and kept out of the default loadouts rather than invented: Kh-35 on the Tu-142, Kh-35/Kh-31 on the Ka-52K, and Ka-52K operational status. I found no critical errors. The findings are minor: one datum is mislabelled (the A-50 "combat radius"), two citations do not support the figure they are attached to, and one note misreads a source (Ka-31 altitude band). Score: 9/10.

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| TU95MS | in_service | 36 (36-46) | 36 (Defense Express, 29 Sep 2026); 46 (WAF 2025 via Wiki list) | https://defence-ua.com/news/skilki_u_rashistiv_zalishilos_tu_95ms_pislja_pershogo_za_11_rokiv_padinnja_takogo_strategichnogo_bombarduvalnika-24373.html ; https://en.wikipedia.org/wiki/List_of_active_Russian_military_aircraft | agree |
| TU95MS | Spider's Web losses (note) | at least 6, likely 7 | "at least six (and more likely seven)" | https://www.twz.com/air/firm-evidence-of-russian-aircraft-losses-after-ukrainian-drone-strikes | agree |
| TU95MS | Kh-101 load | 8 external | 8 Kh-101 (AFT); 8 AS-23B externally, max 14 (Bulletin) | https://www.airforce-technology.com/projects/tu95bear/ ; https://thebulletin.org/premium/2025-05/russian-nuclear-weapons-2025/ | agree |
| TU95MS | Kh-55 load | 6 internal (6-16) | 6 internal + 10 pylons = 16 (APA, CSIS, Bulletin) | https://www.ausairpower.net/APA-Bear.html ; https://missilethreat.csis.org/missile/kh-55/ | agree |
| TU95MS | max loadout MSM | 8 Kh-101 + 6 Kh-55 = 14 | "maximum of 14 missiles per aircraft" | Bulletin (above) | agree |
| TU95MS | empty / MTOW | 94,400 / 188,000 (187,750-188,000) | 94,400 / 188,000 (AFT); 94.4 t / 187.75 t (APA) | AFT, APA (above) | agree |
| TU95MS | max / cruise speed, ceiling, radius, ferry range | 920 / 710 / 12,000 / 6,400 / 15,000 | 920 / 710 / 12,000 / 6,400 / 15,000 | AFT (above) | agree |
| TU160 | in_service | 17 (11-18) | 17 (WAF 2025 via Wiki list); 18 incl. 5 in repair (Wiki); 13 (CSIS) | https://en.wikipedia.org/wiki/Tupolev_Tu-160 ; https://missilethreat.csis.org/missile/kh-55/ | agree |
| TU160 | building_or_planned | 10 (10-50) | 10 by 2027, as many as 50 (Bulletin); 10 Tu-160M2 contract 2018 (Wiki) | Bulletin; Wiki Tu-160 | agree |
| TU160 | Kh-101 / Kh-55 load | 12 / 12 | 12 on two rotary launchers (Wiki); 12 Kh-55SM/Kh-555 (CSIS) | Wiki Tu-160; CSIS Kh-55 | agree |
| TU160 | max speed / ceiling / MTOW / empty | 2,220 / 16,000 / 275,000 / 110,000 | 2,220 / 16,000 / 275,000 / 110,000 (Wiki); 2,200 / 16,000 / 275,000 / 110,000 (FAS) | Wiki; https://nuke.fas.org/guide/russia/bomber/tu-160.htm | agree |
| TU160 | payload | 40,000 (40,000-45,000) | 40 t (Bulletin, FAS); 45 t (Wiki) | Bulletin; FAS; Wiki | agree |
| TU160 | ferry range | 12,300 (10,500-14,000) | 12,300 (Wiki); 10,500 / 14,000 (FAS) | Wiki; FAS | agree |
| TU142 | in_service | 22 (20-29) | 22 Tu-142M/MR (IISS via Army Recognition); 29 (Wiki); 2 claimed destroyed 30 May 2026 | https://www.armyrecognition.com/archives/archives-naval-defense/naval-defense-2018/beriev-plant-hands-over-another-upgraded-tu-142mk-to-russian-navy ; https://en.wikipedia.org/wiki/Tupolev_Tu-142 ; https://kyivindependent.com/ukrainian-drones-destroy-two-russian-tu-142-long-range-bombers-iskander-missile-system-releases-video/ | agree |
| TU142 | sonobuoys | 176 | "up to 176 buoys" | https://www.ausairpower.net/APA-Bear.html | agree |
| TU142 | torpedoes | 12 | "up to 12 torpedoes"; AT-1M, AT-2M, UMGT-1, APR-1/2/3, PLAB-250-120 | APA | agree |
| TU142 | max / cruise speed, ferry range | 855 / 720 / 12,550 | 855 / 720 / 12,550 | Army Recognition (above) | agree |
| TU142 | payload | 11,340 (8,845-11,340) | 11,340 max, 8,845 standard | https://www.redstar.gr/en/russian-aerial-means/aircraft/tupolev/tu-142mz-patrol-anti-submarine-aircraft.html | agree |
| TU142 | MTOW / length / crew | 185,000 / 53.08 / 11 (10-13) | 185,000 / 53.08 / 11-13 (Wiki); 185,000 / 53.07 / 11 (RedStar) | Wiki; RedStar | agree |
| TU142 | Korshun radar, MMS-106 Ladoga MAD | as stated | as stated | Wiki Tu-142 | agree |
| IL38N | Novella air / surface detection, tracks | 90 / 320 km, 32 | 90 / 320 km, 32 | https://www.armyrecognition.com/archives/archives-naval-defense/naval-defense-2017/russian-navy-to-receive-about-30-upgraded-il-38-maritime-patrol-aircraft ; https://en.wikipedia.org/wiki/Ilyushin_Il-38 | agree |
| IL38N | in_service / upgrade goal / delivered | 30 (30-46) / 30 / 8 (7-8) | about 30 remain (Wiki); plans to upgrade about 30, 7 delivered (Army Recognition); 8 (Wiki) | as above | agree |
| IL38N | max speed / cruise / ferry / payload / crew | 645 (645-724) / 500 / 7,250 (7,250-7,500) / 9,000 / 7 (7-12) | Wiki 645 / - / 7,500 / 9,000 / 7-8; FAS 724 / 500 / 7,250 / 9,000 / 10-12 | Wiki; https://man.fas.org/dod-101/sys/ac/row/il-38.htm | agree |
| A50U | air / surface detection | 650 / 400 (300-400) km | 650 km air, 300 km ground, "large targets, like surface ships... 400 km" | https://en.wikipedia.org/wiki/Beriev_A-50 | agree |
| A50U | tracks / fighters | 150 (50-150) / 10 (10-12) | 150 within 230 km (Wiki); 50-60, 10-12 (AFT) | Wiki; https://www.airforce-technology.com/projects/a50/ | agree |
| A50U | in_service | 6 (4-7) | 8 delivered; 2 shot down in 2024; 6 operational (HUR) / 4 (BBC); 12 incl. 7 A-50U (WAF) | Wiki A-50; Wiki list | agree |
| A50U | endurance / time on station / crew | 7.7 / 1.4 / 15 | 7 h 40 min; 1 h 25 min at 2,000 km; 5+10 | AFT A-50 | agree |
| A50U | combat_radius_km | 2,000 | AFT gives no combat radius, only station time at 2,000 km | AFT A-50 | disagree (labelling) |
| KA27 | sonobuoys / depth bombs / torpedo | 36 / 8 (6-10) / 1 | 36 RGB-NM-1; 6-8 PLAB (Wiki, Red Samovar); 10 PLAB + 2 OMAB (AFT); 1 torpedo | https://en.wikipedia.org/wiki/Kamov_Ka-27 ; https://redsamovar.com/2017/03/03/dossier-modernisation-des-kamov-ka-27/ ; https://www.airforce-technology.com/projects/ka27/ | agree |
| KA27 | in_service / Ka-27M contracted | 63 (51-63) / 22 (22-46) | 51 PL + 16 PS (Red Samovar 2017); over 60 Ka-27/28 (Naval Technology); 8 + 14 contracted, 46 planned | Red Samovar; https://www.naval-technology.com/projects/ka27/ | agree |
| KA27 | MTOW | 11,000 (11,000-12,000) | 11 t max PL (Red Samovar); 12,000 (Wiki, AFT Ka-28) | as above | agree |
| KA27 | dipping depth / detection range | 150 m / 20 km | 150 m / 20 km | Red Samovar | agree |
| KA27 | target depth / speed, radius, time on station | 500 m / 75 km/h / 200 km / 2 h | same | AFT; Naval Technology | agree |
| KA31 | air / surface detection, tracks | 110 (110-150) / 200 (100-200) / 40 | 110 / 200 / 40 (Wiki, Red Samovar); up to 150 / 100-200 / 40 (AFT) | https://en.wikipedia.org/wiki/Kamov_Ka-31 ; https://www.airforce-technology.com/projects/ka31/ ; https://redsamovar.com/2020/03/21/actu-le-kamov-ka-31r/ | agree |
| KA31 | in_service | 2 | 2 Ka-31R, Black Sea Fleet | Wiki; Red Samovar | agree |
| KA31 | max speed / range / endurance / MTOW / empty | 250 / 600 (600-680) / 2.5 / 12,200 (12,200-12,500) / 5,520 | 250 / 600 (Wiki, AFT), 680 (RS) / 2.5 / 12,200 (AFT), 12,500 (Wiki, RS) / 5,520 (RS) | as above | agree |
| KA31 | datalink range | 400 km | 250 mi (400 km) communications gear (Wiki) | Wiki | agree |
| KA52K | status | 4 trials aircraft, not operational | 4 pre-series in testing; ready for serial production Sept 2020; no service entry stated | https://en.wikipedia.org/wiki/Kamov_Ka-52 | agree |
| KA52K | hardpoints | 4 | "only has four weapons pylons" | Wiki Ka-52 | agree |
| KA52K | speed / cruise / ceiling / ferry / MTOW | 300 / 260 / 5,500 / 1,110 (460-1,110) / 10,800 | same | https://www.airforce-technology.com/projects/ka52-alligator/ | agree |
| KA52K | 2A42 rounds | 460 | 460 (Wiki, general Ka-52); AFT gives no count | Wiki; AFT | agree (citation partial) |

## Citation audit

27 cited pages opened. 25 fully supported the figures they are cited for. Two only partly did:

- `redsamovar-ka31r-2020` is cited for the Ka-31 ceiling of 3,500 m, but the page gives no ceiling for the helicopter. Its "de 5 m à 3.500 m" is the altitude band of the targets the radar detects. AFT ("operating altitude is up to 3,500m") does support the value.
- `aft-ka52` is cited for 460 rounds of 2A42 ammunition, but the page names the gun without giving an ammunition count. Only Wikipedia supports the 460.

Supported: aft-tu95, apa-bear-tr, csis-mt-kh55, bulletin-nn-russia-2025, defexpress-tu95-count-2026, twz-spiderweb-evidence-2025, wiki-ru-active-aircraft, wiki-tu160, fas-tu160, wiki-tu142, armyrec-tu142mk-2018, redstar-tu142mz, kyivindependent-tu142-taganrog-2026, armyrec-il38n-2017, wiki-il38, fas-il38, wiki-a50, aft-a50, tass-a50u-2023, wiki-ka27, redsamovar-ka27m-2017, aft-ka27, navaltech-ka27, wiki-ka31, aft-ka31, wiki-ka52.

## Calibration

The confidence labels are generally appropriate. Exceptions:

- The A-50 `combat_radius_km` is labelled medium and not an estimate, but it is not a combat radius (see F1).
- The Tu-160 `wingspan_m` min/max of 35.6-55.7 records the swept and extended wing positions, not a disagreement between sources, which misuses min/max (nit).
- The Il-38N and Ka-31 radar figures are labelled medium. Because they are manufacturer claims, this is acceptable.

## Completeness

Nothing material is missing. The Tu-142 Kh-35 claim (Army Recognition/TASS boilerplate) is disclosed in the notes and deliberately left out of the loadouts. Seven ids are coined that are not in roster.json: RU_RADAR_OBZOR, RU_MAD_MMS106, RU_MAD_APM73, RU_ASW_PLAB250, RU_GUN_2A42, RU_ASM_VIKHR and RU_RADAR_ARBALET. All are disclosed in the notes, but the roster needs entries for them.

## Findings

1. **F1 (minor), RU_AEW_A50U performance.combat_radius_km = 2000.** The AFT page gives a station time of 1 h 25 min at 2,000 km, not a combat radius. Fix: set the value to null, or rename the field to a reference orbit distance, set estimate=true and confidence low, and keep 2,000 km in the time_on_station note. Source: https://www.airforce-technology.com/projects/a50/
2. **F2 (minor), RU_HELO_KA31 performance.ceiling_m.** The note says "the radar is usable from 5 m to 3,500 m", and redsamovar-ka31r-2020 is cited. That band is the altitude of the targets, not of the helicopter. Fix: drop the redsamovar source from this datum and correct the note. Source: https://redsamovar.com/2020/03/21/actu-le-kamov-ka-31r/
3. **F3 (minor), RU_HELO_KA52K armament[0].rounds = 460.** aft-ka52 is cited but gives no ammunition count. Fix: remove aft-ka52 from the sources. Source: https://www.airforce-technology.com/projects/ka52-alligator/
4. **F4 (minor), RU_BMR_TU160 dimensions.wingspan_m.** The min/max of 35.6-55.7 records the swept and extended wing positions, not a range of uncertainty. Fix: give value 55.7 with no min/max and record the 35.6 m swept span in the note. Source: https://nuke.fas.org/guide/russia/bomber/tu-160.htm
5. **F5 (minor, roster), seven coined ids not in roster.json** (listed under Completeness). Fix: add them to the roster.

## Resolution

Fix pass 2026-12-08. No earlier fix had been applied to this file. Each finding was re-checked with WebFetch against the cited pages. The validator reports 0 errors and 0 warnings (8 entries, 165 datums).

1. **F1: accepted.** The AFT A-50 page says "At a range of 2,000km, the A-50 can remain on patrol for up to one hour 25 minutes" and does not mention a combat radius. `RU_AEW_A50U performance.combat_radius_km` is now null (confidence low, estimate true, no sources), with a note explaining why. The 2,000 km reference orbit stays in the `time_on_station_h` note.
2. **F2: accepted.** The Red Samovar page's "d'une altitude de 5 m à 3.500 m" refers to the targets the E-801 radar can detect, and the page gives no ceiling for the helicopter. `redsamovar-ka31r-2020` is removed from `RU_HELO_KA31 performance.ceiling_m`, and the note is corrected. The 3,500 m value is kept, supported by aft-ka31 and wiki-ka31.
3. **F3: accepted.** The AFT Ka-52 page names the NPPU-80 mount and the 2A42 gun but gives no ammunition count. `aft-ka52` is removed from the sources for `RU_HELO_KA52K armament[0].rounds`. The 460 rounds remain cited to Wikipedia and the other existing sources, and confidence stays medium.
4. **F4: accepted.** The FAS page gives "35.6m (minimum), 55.7m (maximum)", which are the swept and spread positions of the wing, not a disagreement between sources. min/max are removed from `RU_BMR_TU160 dimensions.wingspan_m`. The value stays 55.7, and the note records the 35.6 m swept span.
5. **F5: rejected for this pass (out of scope, not disputed).** This pass may only edit this data file and this report, so roster.json was not changed. The seven coined ids (RU_RADAR_OBZOR, RU_MAD_MMS106, RU_MAD_APM73, RU_ASW_PLAB250, RU_GUN_2A42, RU_ASM_VIKHR, RU_RADAR_ARBALET) are still missing from roster.json. They need to be added in a separate roster pass.
