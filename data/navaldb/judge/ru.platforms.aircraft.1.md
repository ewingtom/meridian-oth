# Judge report: ru/platforms.aircraft.1.json

Judge: independent audit, 2026-12-08. File generated 2026-12-04; 8 entries (Su-33, MiG-29K, Su-30SM, Su-35S, MiG-31, Su-34, Su-24M, Tu-22M3), 213 datums.

Validator: `node scripts/navaldb-validate.mjs` reports **0 errors, 0 warnings** (high 7 / medium 78 / low 128; 59 estimates; 47 null). It does not check that referenced weapon or sensor ids exist (see Finding 1).

Web access: WebFetch worked throughout. The shared WebSearch budget for this run was already used up when I first called it, so I made **no WebSearch queries**. All checks below come from pages I opened directly with WebFetch: the cited pages plus other pages I chose. Rosoboronexport (roe.ru) would not open (self-signed TLS certificate), so I could not verify it.

## Verdict

This is a careful file. Nearly every airframe figure I re-derived matches the published reference sources: dimensions, weights, speeds, ceilings, ranges, gun rounds, hardpoints and payloads for all eight types. The researcher records source disagreements as min/max with notes instead of hiding them. Confidence labels are mostly conservative, and unfielded brochure weapons (Kh-41 on the Su-33, P-800 on the Su-35S and Su-34) are marked as such.

The problems are structural, not numeric:
- **Twelve referenced weapon and sensor ids exist nowhere in the database**, and three of them are used in loadouts.
- **The Su-24M in-service count of 40 includes the 10 Su-24MR reconnaissance aircraft**. Those aircraft cannot carry the strike armament the entry models.
- **The Su-34 armament list includes Kinzhal** on Wikipedia's word alone.
- A handful of calibration and attribution slips, the largest being two Su-35S citations to pages the researcher never opened.

Score: 8/10.

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| SU33 | length_m | 21.19 [21.19-21.94] | 21.19 (Wikipedia); 21.94 (Aerospaceweb, DefenceTalk) | https://en.wikipedia.org/wiki/Sukhoi_Su-33 ; https://aerospaceweb.org/aircraft/fighter/su33/ ; https://defencetalk.com/sukhoi-33-naval-flanker-27242 | agree (split correctly recorded) |
| SU33 | wingspan / folded | 14.7 / 7.4 | 14.7 / 7.40 | Wikipedia, DefenceTalk | agree |
| SU33 | height_m | 5.93 | 5.93 (5.92 Aerospaceweb) | Wikipedia, DefenceTalk | agree |
| SU33 | empty_weight_kg | 18400 [16000-18400] | 18,400 (Wiki/DefenceTalk); 16,000 (Aerospaceweb) | as above | agree |
| SU33 | mtow_kg | 33000 [32000-33000] | 33,000 / 32,000 | as above | agree |
| SU33 | max_speed_kmh / sea level | 2300 / 1400 | 2,300 at 10 km; 1,400 SL (Aerospaceweb) | Aerospaceweb | agree |
| SU33 | ceiling / range | 17000 / 3000 | 17,000 / 3,000 | all three | agree |
| SU33 | g_limit | 8 [8-9] | +8 Wiki/DefenceTalk; +9 Aerospaceweb | as above | agree |
| SU33 | gun rounds | 150 | 150 (149 Aerospaceweb) | Wikipedia | agree |
| SU33 | hardpoints / payload | 12 / 6500 | 12 / 6,500 kg | all three | agree |
| SU33 | R-27 / R-73 | 8 / 4 | 8 x R-27, 4 x R-73E (spec box; Wikipedia's lead says 6 R-27E) | Wikipedia | agree (lead text conflict not noted) |
| SU33 | in_service | 18 [18-19] | ~19 (2015); "remaining 18" (2017); loss Dec 2016 | Wikipedia | agree |
| MIG29K | length / span / height | 17.3 / 11.99 / 4.4 | 17.3 / 11.99 (11.9 NT) / 4.4 | https://en.wikipedia.org/wiki/Mikoyan_MiG-29K ; https://www.naval-technology.com/projects/mig-29k/ | agree |
| MIG29K | mtow_kg | 24500 | 24,500 (Wikipedia body text says 22.4 t) | both | agree |
| MIG29K | max_speed / low alt | 2200 / 1400 | 2,200 / 1,400 | Wikipedia | agree |
| MIG29K | ceiling / combat radius | 17500 / 850 | 17,500 / 850 combat range | Wikipedia | agree |
| MIG29K | ferry_range | 3000 [2000-3000] | 2,000 internal; 3,000 with 3 tanks | both | agree |
| MIG29K | gun rounds | 150 [100-150] | 150 Wiki; 100 NT | both | agree |
| MIG29K | hardpoints / payload | 9 / 4500 | 9 / 4,500 (body text: 5,500 for Indian requirement) | Wikipedia | agree |
| MIG29K | R-77 / R-73 / Kh-35 / Kh-31 / KAB-500 | 6/8/4/4/4 | 6 RVV-AE / 8 R-73E / 4 Kh-35U / 4 Kh-31A or P / 4 KAB-500 | Wikipedia | agree |
| MIG29K | Zhuk-ME tracks/engages | 10 / 4 | 10 / 4 | Naval Technology | agree |
| MIG29K | in_service | 22 | 19 KR + 3 KUBR; 20+4 delivered; KUBR lost 13 Nov 2016 | https://en.wikipedia.org/wiki/List_of_active_Russian_military_aircraft ; Wikipedia MiG-29K | agree |
| SU30SM | length/span/height/empty | 21.935/14.7/6.36/17700 | same (generic Su-30 spec table) | https://en.wikipedia.org/wiki/Sukhoi_Su-30SM | agree |
| SU30SM | mtow / payload | 34500 / 8000 | 34,500 / 8,000; Army Recognition ~34.5 t, ~8 t | Wikipedia ; Army Recognition | agree |
| SU30SM | max speed / ceiling | 2120 / 17300 | 2,120 (Mach 2) / 17,300 | Wikipedia ; AFT | agree |
| SU30SM | range / endurance | 3000 / 3.5 h | 3,000 km max unrefuelled / ~3.5 h | https://www.airforce-technology.com/projects/su-30sm-multirole-fighter-aircraft/ | agree |
| SU30SM | gun / hardpoints | 150 / 12 | 150 / 12 | Wikipedia | agree |
| SU30SM | Bars range | 400 / 200 km | 400 max / 200 search | Wikipedia | agree |
| SU30SM | in_service (Navy) | 27 [22-34] | ~17 SM + 8+ SM2 (2024) + 2 (2025); 22 SM + 12 SM2 by July 2023 | Wikipedia Su-30; list page | agree |
| SU30SM | R-37M (SM2 only) | listed | "reported to be compatible" | Army Recognition 2025-11-25 | agree |
| SU35S | length / span / height | 21.9 / 15.3 / 5.9 | 21.9 / 15.3 / 5.9 | https://en.wikipedia.org/wiki/Sukhoi_Su-35 ; https://www.airforce-technology.com/projects/Su-35/ | agree |
| SU35S | empty / mtow | 19000 / 34500 | 19,000 / 34,500 | both | agree |
| SU35S | max speed / SL | 2400 [2390-2500] / 1400 | 2,400 (Wiki), 2,390 (AFT) / 1,400 | both | agree |
| SU35S | ceiling / g | 18000 / 9 | 18,000 / +9 | both | agree |
| SU35S | range internal / ferry | 3600 / 4500 [4200-4500] | 3,600; 1,580 SL; ferry 4,500 (Wiki), 4,200 (AFT) | both | agree |
| SU35S | combat_radius | 1600 | Wikipedia "combat range about 1,600 km" | Wikipedia | agree on number; see Finding 7 |
| SU35S | hardpoints / payload / gun | 12 / 8000 / 150 | 12 / 8,000 / 150 | both | agree |
| SU35S | missile maxima R-77/R-37/R-27/R-73/Kh-31/Kh-59MK/Kh-58/P-800/Kh-29 | 12/2/8/6/6/5/5/1/6 | 12/2/8/6/6/5/5/1/6 | Wikipedia spec | agree |
| SU35S | Irbis-E | 30 tracked / 8 engaged; 400 km @3 m2; 90 km @0.01 m2; 60/120 deg | same (AFT does not give the engaged figure; Wikipedia does) | AFT ; Wikipedia | agree |
| SU35S | OLS-35 | 50/90 km; LRF 20/30 km | same | AFT | agree |
| SU35S | in_service | 118 [110-155] | 118+ (list page), 110 Dec 2022, 155+ built | list page ; Wikipedia | agree |
| MIG31 | length / span / height | 22.62 / 13.46 / 6.46 | 22.62 / 13.456 / 6.456 (AFT 21.5 / 14 / 6.6) | https://en.wikipedia.org/wiki/Mikoyan_MiG-31 ; https://www.airforce-technology.com/projects/mig-31/ | agree |
| MIG31 | empty / mtow | 21820 / 46200 | 21,820 / 46,200 | both | agree |
| MIG31 | max / low-alt / cruise speed | 3000 / 1500 / 2500 | 3,000 / 1,500 / 2,500 | both | agree |
| MIG31 | ceiling | 20600 [20600-25000] | 20,600 (AFT); 25,000+ (Wiki) | both | agree |
| MIG31 | combat radius | 720 [720-1450] | 720 @ M2.35; 1,450 @ M0.8 | both | agree |
| MIG31 | ferry | 3300 [3000-3300] | 3,300 (AFT); 3,000 with tanks (Wiki) | both | agree |
| MIG31 | g / gun rounds / hardpoints / payload | 5 / 260 / 8 / 9000 | 5 / 260 (AFT says 800) / 4+4 / 9,000 | Wikipedia | agree |
| MIG31 | Kinzhal count / K conversions | 1 / 6-10 | 1; 10 by May 2018 (Wiki); 6 (CSIS) | Wikipedia ; https://missilethreat.csis.org/missile/kinzhal/ | agree |
| MIG31 | simultaneous engagements | 8 [4-8] | "track up to 24 and engage up to eight" (BM); six elsewhere on the same page; 4 (AFT, baseline) | Wikipedia ; AFT | agree |
| MIG31 | Navy holdings | 10 B/BS + 22 BM | same (2020) | Wikipedia | agree |
| SU34 | length / mtow / empty | 23.34 / 45100 / 22500 | same | https://en.wikipedia.org/wiki/Sukhoi_Su-34 ; https://www.airforce-technology.com/projects/su34/ | agree |
| SU34 | max speed | 1900 | 1,900 | both | agree |
| SU34 | sea-level speed | 1300 | 1,300 (AFT); **1,435 (Wikipedia)** | both | partial (Finding 5) |
| SU34 | cruise speed | 900 (medium) | AFT gives no cruise speed; 900 km/h is its radius-profile speed; Wikipedia cruise 1,300 | both | disagree on calibration (Finding 6) |
| SU34 | combat radius | 1100 [600-1130] | 600 internal / 1,130 tanks (AFT); 1,100 (Wiki) | both | agree |
| SU34 | ferry / ceiling / g | 4500 / 14000 [14-17k] / 7 [7-9] | same splits | both | agree |
| SU34 | gun / hardpoints / payload | 180 / 12 [10-12] / 8000 [8000-14000] | 180 / 12 (Wiki), 10 (AFT) / 8,000 AFT; 12-14 t Wiki | both | agree |
| SU34 | V004 ranges | 200-250 / 120 km | same | Wikipedia | agree |
| SU34 | in_service | 140 [140-163] | ~140 (DIU, 22 Oct 2026); 43 destroyed, 7 damaged; 142-163+ list page | https://www.pravda.com.ua/eng/news/2026/10/29/8060288/ | agree |
| SU24M | length / span / swept / height | 22.67 / 17.64 / 10.37 / 6.19 [5.92-6.19] | 22.67 AFT (22.53 Wiki MK) / 17.63-17.64 / 10.36-10.37 / 5.92-6.19 | https://www.airforce-technology.com/projects/su24/ ; https://en.wikipedia.org/wiki/Sukhoi_Su-24 | agree |
| SU24M | mtow | 39700 [39700-43755] | 39,700 (AFT); 43,755 (Wiki, MK) | both | agree |
| SU24M | max / SL speed | 1550 / 1340 | 1,550 @11 km; 1,340 near ground (AFT); M1.6, 1,315 (Wiki) | both | agree |
| SU24M | ceiling / combat radius / ferry | 11000 / 615 / 2775 [2775-3055] | 11,000 / 615 lo-lo-lo 3 t / 3,055 (AFT) | both | agree |
| SU24M | gun / hardpoints / payload | 500 / 9 / 8000 | 500 / 9 / 8,000 (FAS 8,000 too) | Wiki ; AFT ; https://man.fas.org/dod-101/sys/ac/row/su-24.htm | agree |
| SU24M | Kh-31P / Kh-58 / Kh-59 / Kh-29 | 2 / 2 / 2 / 3 | 2 / 2 / 2 / 3 | AFT | agree |
| SU24M | in_service | 40 | up to 30 Su-24M **plus 10 Su-24MR** (Navy, 2024) | Wikipedia Su-24 | **disagree** (Finding 2) |
| TU22M3 | length / span / swept / height | 42.46 / 34.28 / 23.3 / 11.05 | same | https://en.wikipedia.org/wiki/Tupolev_Tu-22M ; https://nuke.fas.org/guide/russia/bomber/tu-22m.htm | agree |
| TU22M3 | empty / mtow | 58000 [53500-58000] / 126000 [126000-126400] | 58,000 (Wiki), 53,500 (FAS) / 126,000; 126,400 RATO | both | agree |
| TU22M3 | max speed / cruise / ceiling | 2000 [1997-2300] / 900 / 13300 [13.3-14k] | 1,997 / 900 (FAS) / 13,300 (FAS 13-14k) | both | agree |
| TU22M3 | combat radius / ferry | 2500 [2500-5000] / 7000 | 2,500 with 10 t; DIA 4-5k, CIA 3.36-3.96k / 7,000 | both | agree |
| TU22M3 | crew / payload / Kh-22 / FAB-250 | 4 / 24000 / 3 / 69 | 4 / 24,000 / 3 / 69 | both | agree |
| TU22M3 | Kinzhal | up to 4 (M3M), no op. evidence | up to 4 (Wiki); >3,000 km TASS claim (CSIS) | Wiki ; CSIS | agree |
| TU22M3 | in_service | 55 [41-60] | 55 (IISS 2025), 57 (2024); ~60 start of war (TWZ); 41 nominal, 9-10 operable (Defense Express) | Wiki ; https://www.twz.com/air/what-ukraines-unprecedented-drone-attack-means-for-russian-bomber-force ; https://euromaidanpress.com/2026/06/16/russia-started-war-with-41-tu-22m3-irreplaceble-bombers-it-may-have-nine-left/ | agree |

About 125 individual figures were checked. About 120 agree, 1 is materially wrong (Su-24M count), and 4 have attribution or calibration problems.

## Citation audit

| # | Datum | Cited source | Supports? |
|---|---|---|---|
| 1 | SU33 dimensions, weights, speed, armament | wiki-su33, aerospaceweb-su33, defencetalk-su33 | Yes. All three pages give the stated values, and the length and empty-weight splits are correctly attributed. |
| 2 | MIG29K gun 100 rounds, Zhuk-ME 10/4, ferry 2,000/3,000 | navaltech-mig29k | Yes. NT does **not** give a hardpoint count, KAB-500 or max speed. Those datums cite only wiki-mig29k, which is correct. |
| 3 | SU30SM endurance 3.5 h, range 3,000 km, crew 2, payload 8 t | aft-su30sm | Yes. AFT gives Mach 2, not 2,120 km/h, so it supports only the order of the speed figure. |
| 4 | SU30SM MTOW 34.5 t, ceiling, R-37M "reportedly compatible" | armyrec-su30sm2-navy-2025 | Yes |
| 5 | SU30SM 43rd regiment losses | militarnyi-43rd-su30sm-2025 | Yes. 12 at war start, 7 lost. |
| 6 | SU35S Irbis-E, OLS-35, 12 hardpoints, 34.5 t | aft-su35 | Yes. AFT does not give "engages 8"; Wikipedia does. |
| 7 | SU35S MTOW, payload, range, hardpoints (high) | roe-su35, fsvts-su35 | **Not verifiable.** The file itself admits both pages were never opened; figures were read from search snippets. roe.ru failed again for me (TLS). |
| 8 | MIG31 Zaslon note | wiki-mig31 | **Partly.** The 400 km / 24 / 6 figures are for Zaslon-M, not "Zaslon-AM", on the page. The baseline "10 tracked, 4 engaged" comes from AFT, while Wikipedia gives 24/6. |
| 9 | MIG31K six converted | csis-mt-kinzhal | Yes. Six at Akhtubinsk (2018). |
| 10 | SU34 fleet ~140, 43 destroyed / 7 damaged | pravda-su34-fleet-2026 | Yes |
| 11 | SU34 radius, ferry, g, payload | aft-su34 | Yes. "cruise_speed 900 km/h" is not a cruise speed on the page (Finding 6). |
| 12 | SU34 Kinzhal | wiki-su34 | Wikipedia does list Kh-47M2. CSIS's Kinzhal page does not mention the Su-34. |
| 13 | SU24M crew, payload | fas-su24 | Yes. FAS also gives a 16,500 m ceiling, and the note discloses it. |
| 14 | SU24M in-service 40 | wiki-su24 | The page says "up to 30 Su-24M and 10 Su-24MR". The figure is cited correctly but applied to the wrong variant (Finding 2). |
| 15 | TU22M3 dimensions, payload, Kh-22 x3 | fas-tu22m, wiki-tu22m | Yes |
| 16 | TU22M3 ~60 at war start | twz-spiderweb-bombers-2025 | Yes |
| 17 | TU22M3 41 nominal / 9-10 operable | euromaidan-tu22m3-2026 | Yes |
| 18 | RUSI: Kh-31P/Kh-58 by Su-30SM/Su-35S; Kh-29/Kh-59 by Su-34; R-77-1 on Su-35S | rusi-air-war-2022 | Yes. RUSI says R-37 for the MiG-31BM, not R-37M. That is trivial. |
| 19 | In-service counts | wiki-ru-active-aircraft | Yes for 19+3 MiG-29K, 22 Su-30SM + 12 SM2, 118+ Su-35S, 128-247 MiG-31, 142-163+ Su-34, 55 Tu-22M3 |

Result: 19 citation groups audited. 1 is unverifiable (roe/fsvts) and 1 is misattributed (MiG-31 Zaslon note). The rest support the figures.

## Findings

1. **MAJOR: dangling ids** (all entries, armament / sensors / loadouts). Twelve referenced ids are not in `roster.json`, and no file under `data/navaldb/ru/` defines them:
   - Weapons: `RU_GUN_GSH301`, `RU_GUN_GSH623`, `RU_GUN_GSH23`, `RU_BOMB_FAB`, `RU_BOMB_KAB500`, `RU_BOMB_UMPK`, `RU_ASM_KH29`
   - Sensors and EW: `RU_EO_OEPS27`, `RU_EO_OLS35`, `RU_ECM_KHIBINY`, `RU_RADAR_V004`, `RU_RADAR_ORION_A`

   `RU_BOMB_FAB`, `RU_BOMB_KAB500` and `RU_BOMB_UMPK` are used in loadouts (Su-33 STRIKE_BOMB, MiG-29K STRIKE_PGM, Su-34 GLIDE_BOMB, Su-24M STRIKE_BOMB/STRIKE_PGM, Tu-22M3 BOMB), so those loadouts cannot resolve in the simulation. The validator does not catch this. Fix: add the ids to the roster with weapon and sensor entries, or drop them. Evidence: `data/navaldb/roster.json` (local).

2. **MAJOR: Su-24M in_service 40 includes 10 Su-24MR reconnaissance aircraft.** The entry models the Su-24M strike variant with Kh-31/Kh-58/Kh-59 fits, but Wikipedia gives "up to 30 Su-24M and 10 Su-24MR". The Su-24MR carries no strike weapons, as the file's own RECON_MR loadout says. Correction:
   - Set value ≤ 30 (max 30), with the MR counted separately.
   - Given the Saki losses and the list page's "Navy losses estimated at 10-20 as of late 2024", a central value nearer 20-25 with min/max is more defensible.

   Sources: https://en.wikipedia.org/wiki/Sukhoi_Su-24 ; https://en.wikipedia.org/wiki/List_of_active_Russian_military_aircraft

3. **MAJOR: Su-34 armament lists Kinzhal (RU_ALBM_KINZHAL) on Wikipedia's word alone.** There is no corroboration. CSIS's Kinzhal page names the MiG-31K and Tu-22M3 as carriers, not the Su-34, and no use from a Su-34 has been reported. It is unfielded, the same as the P-800 entry. Correction: remove it from the armament list, or mark it `not_fielded` in the weapon-level note as well as the rounds note, so the simulation cannot offer it. Source: https://missilethreat.csis.org/missile/kinzhal/

4. **MINOR: Su-35S `high` labels rest partly on roe-su35 and fsvts-su35.** Their own notes say neither page was opened; figures came from search snippets. The schema requires that sources "actually state" the figure. The values (34,500 kg, 8,000 kg, 3,600 km, 12 hardpoints) are independently confirmed by Airforce Technology and Wikipedia, so `high` is still defensible on two agreeing sources. Correction: cite aft-su35 and wiki-su35 as the basis, and keep roe/fsvts only once they have actually been read. Sources: https://www.airforce-technology.com/projects/Su-35/ ; https://en.wikipedia.org/wiki/Sukhoi_Su-35

5. **MINOR: Su-34 max_speed_sea_level 1300 cites wiki-su34, but Wikipedia gives 1,435 km/h.** Only AFT gives 1,300. Correction: min 1300, max 1435, with the split noted. Source: https://en.wikipedia.org/wiki/Sukhoi_Su-34

6. **MINOR: Su-34 cruise_speed 900 km/h is labelled `medium` with source aft-su34.** AFT does not give a cruise speed; 900 km/h is the speed at which its combat radius is quoted, and Wikipedia gives 1,300 km/h cruise. Correction: `low`, estimate=true. Source: https://www.airforce-technology.com/projects/su34/

7. **MINOR: Su-35S combat_radius 1600 is taken from a Wikipedia "combat range" field.** The profile and load are unstated, so it may be a mission range rather than a radius. It is already `low`/estimate, which is acceptable. The note should say the figure might be range, not radius. Source: https://en.wikipedia.org/wiki/Sukhoi_Su-35

8. **MINOR: MiG-31 sensor note misattributes Zaslon figures.**
   - Wikipedia gives the 400 km @ 19-20 m² / 24 tracked / 6 engaged figures for **Zaslon-M**, not "Zaslon-AM".
   - The BM "320 km / 24 / 8" is correctly attributed.
   - The "baseline Zaslon 10 tracked, 4 engaged" comes from Airforce Technology, while Wikipedia gives 24/6 for the early Zaslon.

   Correction: fix the attributions. Sources: https://en.wikipedia.org/wiki/Mikoyan_MiG-31 ; https://www.airforce-technology.com/projects/mig-31/

9. **MINOR: Su-33 R-27 count of 8 follows the Wikipedia spec box.** The same article's lead says "six R-27E", so the internal conflict should be noted. Source: https://en.wikipedia.org/wiki/Sukhoi_Su-33

10. **MINOR: MiG-29K in_service note attributes "19 KR + 3 KUBR" to IISS 2022 via Wikipedia.** The MiG-29K article attributes its in-service figure of 22 to GlobalMilitary.net, and the list page gives the 19+3 split without the IISS attribution I could confirm. The value is fine; the attribution should be checked. Source: https://en.wikipedia.org/wiki/Mikoyan_MiG-29K

11. **MINOR (completeness): Su-30SM.** Airforce Technology lists Oniks (Yakhont) among Su-30SM weapons. The file omits it, while it includes the equivalent brochure P-800 on the Su-35S and Su-34. Either add it as unfielded for consistency or leave it out everywhere. Source: https://www.airforce-technology.com/projects/su-30sm-multirole-fighter-aircraft/

No entry describes a non-existent or misidentified aircraft. Kh-41 is mapped to `RU_ASM_P270` (Moskit), which is reasonable since no Kh-41 id exists, and it is flagged as a design option.

## Resolution

Fix pass, 2026-12-08. Web access worked: WebFetch on Wikipedia (Su-24, Su-34, Su-35, MiG-31, Su-33, MiG-29K, list of active Russian military aircraft), Airforce Technology (Su-35, Su-30SM) and The Aviationist, plus two WebSearch queries. The FSVTS catalogue page timed out again. The file had not been partly fixed before this pass. The validator reports 0 errors and 0 warnings.

1. **Dangling ids: not fixed in this file (out of scope).** The twelve ids (GSh guns, FAB/KAB-500/UMPK bombs, Kh-29, OEPS-27, OLS-35, Khibiny, V004, Orion-A) have no equivalents in `roster.json`. This pass may only touch this file, so it cannot add roster or weapon/sensor entries. Dropping the bombs would empty five loadouts. The references stay, and the gap remains open: it needs a roster and weapons/sensors pass.
2. **Su-24M count: accepted.** in_service changed from 40 to 25 (min 20, max 30), low confidence, estimate. The 10 Su-24MR are excluded. The ceiling of 30 is the IISS 2024 figure, which I confirmed on Wikipedia's Su-24 page ("Up to 30 Su-24M and 10 Su-24MR as of 2024"). The floor reflects the 10-20 combined VKS and Navy losses by end-2024 given on the list page. Added wiki-ru-active-aircraft as a source.
3. **Su-34 Kinzhal: accepted in part.** The judge is wrong that no Su-34 use has been reported. TASS claimed one on 4 Sep 2023, but Russian sources disputed it and it is unconfirmed (The Aviationist, new source `aviationist-su34-kinzhal-2023`). The weapon stays in the list with a weapon-level "NOT FIELDED / UNCONFIRMED, do not offer in loadouts" note and a null count. No Su-34 loadout uses it.
4. **Su-35S citations to roe-su35 / fsvts-su35: accepted.** Both unread sources were removed from every datum, from the entry and from the file's source list. The stale "Rosoboronexport / FSVTS" attribution in the ferry-range note was fixed, and so was the "up to 14 AAMs" clause in the hardpoints note. MTOW 34,500, payload 8,000, 12 hardpoints and the 3,600 km range are re-cited to Airforce Technology and Wikipedia, which I re-checked. I lowered confidence from high to medium: one B source plus Wikipedia (C) does not meet the schema's "2+ reliable sources", and Airforce Technology contradicts itself on internal range (3,600 km in its table, 1,580 km in its body text).
5. **Su-34 sea-level speed: accepted (recorded as range).** Range 1,300-1,435. Wikipedia gives 1,435 km/h; Airforce Technology gives 1,300. Value kept at 1,300, confidence lowered to low.
6. **Su-34 cruise speed: accepted.** Set to low, estimate=true, range 900-1,300. The note explains that 900 is Airforce Technology's combat-radius speed and 1,300 is Wikipedia's cruise figure.
7. **Su-35S combat radius: accepted.** The note now says the Wikipedia "combat range 1,600 km approx" may be a mission range, not a radius. It was already low/estimate.
8. **MiG-31 Zaslon attribution: accepted.** Rewrote the sensor note and the fire_control note:
   - 400 km / 24 tracked / 6 engaged is given for Zaslon-M.
   - 320 km / 8 engaged is given for the BM.
   - The baseline 10/4 is attributed to Airforce Technology and to Wikipedia's "originally 10 / originally 4".
   - Wikipedia gives no figures under the Zaslon-AM name.
9. **Su-33 R-27 count: accepted (recorded as range).** min 6, max 8, value 8. The note cites the spec box (8) against the Design section (six R-27E). The judge located the "six" in the lead; it is in the Design section.
10. **MiG-29K attribution: rejected in substance.** The list page does attribute "19 MiG-29KR and 3 MiG-29KUBR" to IISS 2022 (ref "IISS22"), so the original attribution was correct. I clarified the note to say the MiG-29K article separately gives 22 citing GlobalMilitary.net. The value is unchanged.
11. **Su-30SM Oniks: accepted.** Added RU_ASM_P800 to the Su-30SM armament, marked NOT FIELDED with a null count, citing Airforce Technology. This matches the Su-35S and Su-34 entries.
