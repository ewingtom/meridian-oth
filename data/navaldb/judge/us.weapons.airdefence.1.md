# Judge report: us/weapons.airdefence.1.json

Audited 2026-12-08 by an independent judge. Validator: `node scripts/navaldb-validate.mjs` reports 12 entries, 148 datums, **0 errors, 0 warnings**.

Research note: the shared WebSearch budget was already used up when this audit began, so no WebSearch queries ran. All checks used WebFetch on primary and reference pages the judge chose (RTX, CSIS Missile Threat, CRS via EveryCRSReport, Lockheed Martin, designation-systems.net, NavWeaps, Naval Technology, The War Zone, Maritime Executive and Wikipedia). Because search was unavailable, two claims could not be checked: SeaRAM on Flight IIA Rota destroyers, and the ESSM Block 2 IOC year.

## Verdict
This is a careful, well-sourced file. Almost every number checked matches the page it cites. Where sources conflict, the file records min/max ranges and notes instead of hiding the disagreement, and most confidence labels are earned. No entry has a critical error: no wrong guidance type, no wrong cell count, no range off by more than 25% from its cited source, and no weapon that does not exist. The problems found are:
- **PAC-3 MSE min_range_km = 1 km:** taken from a manufacturer remark about how fast the missile can descend to low altitude. That remark is not a minimum-engagement range.
- **SM-2 warhead_kg = 64:** cited to SM-2 pages that give no warhead weight. The figure is the SM-6's Mk 125 weight carried across.
- **Mk 45 Mod 4 carried_by:** lists US_DDG_BURKE_I and the whole Ticonderoga class. By the file's own note and by NavWeaps, Mod 4 starts at DDG-81, and on cruisers it is only on the modernised Flight II ships.
- **Smaller items:** stale Constellation-class status (programme cut to two ships in November 2025), an SM-3 IOC year that belongs to Block IB while the primary range is for Block IIA, and a Mk 38 elevation figure with no source.

## Figures independently checked

| Entry | Field | File value | Judge value | Source | Result |
|---|---|---|---|---|---|
| SM2 | range_km | 167 (74-170) | "out to 90 nautical miles" (167 km) | https://www.rtx.com/raytheon/what-we-do/sea/sm-2-missile | agree |
| SM2 | max_altitude_m | 19800 | 65,000 ft (19.8 km) | https://www.rtx.com/raytheon/what-we-do/sea/sm-2-missile | agree |
| SM2 | launch_weight_kg | 707 | ~1,558 lb (707 kg) Block III | https://missilethreat.csis.org/defsys/sm-2/ | agree |
| SM2 | length / diameter | 4.72 / 0.343 | 15 ft 6 in / 13.5 in | https://missilethreat.csis.org/defsys/sm-2/ | agree |
| SM2 | speed_mach | 3.5 | Mach 3.5 | https://en.wikipedia.org/wiki/RIM-66_Standard | agree |
| SM2 | ioc_year | 1991 | IIIA 1991 (III 1981, IIIB 1998) | https://missilethreat.csis.org/defsys/sm-2/ | agree |
| SM2 | warhead_kg | 64 | not stated on ds-rim66 or wiki-rim66 (64 kg is the SM-6 Mk 125 figure) | https://www.designation-systems.net/dusrm/m-66.html | unsupported |
| SM2 | unit_cost_usd | 2.4M | ~$2.4M per round (Wikipedia); TWZ $2.349M is a IIIC kit cost | https://www.twz.com/38102/here-is-what-each-of-the-navys-ship-launched-missiles-actually-costs | agree (note is accurate) |
| SM6 | range_km | 370 (240-460) | CSIS 370 km; Naval Technology 200 nm; designation-systems >240 km | https://missilethreat.csis.org/defsys/sm-6/ | agree |
| SM6 | warhead_kg | 64 | 64 kg | https://missilethreat.csis.org/defsys/sm-6/ | agree |
| SM6 | launch_weight_kg | 1500 | 1,500 kg | https://www.designation-systems.net/dusrm/m-174.html | agree |
| SM6 | max_altitude_m | 33500 | 33,000 m | https://www.designation-systems.net/dusrm/m-174.html | agree |
| SM6 | length / ioc | 6.55 / 2013 | 6.55 m; IOC 2013 (Naval Technology) | https://www.naval-technology.com/projects/standard-missile-6/ | agree |
| SM6 | unit_cost_usd | 4.3M | $4,318,632 FY21; $4.27M (TWZ 2025) | https://www.twz.com/sea/patriot-pac-3-missile-puts-crosshairs-on-replacing-navys-long-serving-sm-2 | agree |
| SM3 | range_km (IIA) | 2500 (1200-2500) | CSIS 2,500 km; Wikipedia 1,200 km | https://missilethreat.csis.org/defsys/sm-3/ | agree |
| SM3 | range_km_block_ib | 700 | 700 km | https://missilethreat.csis.org/defsys/sm-3/ | agree |
| SM3 | burnout_velocity_kms | 4.5 (3-4.5) | IIA 4.5 km/s, IA/IB 3.0 km/s | https://missilethreat.csis.org/defsys/sm-3/ | agree |
| SM3 | diameter_m | 0.53 | 0.54 (table) / 21 in | https://missilethreat.csis.org/defsys/sm-3/ | agree |
| SM3 | launch_weight_kg | 1500 | 1.5 t (infobox) | https://en.wikipedia.org/wiki/RIM-161_Standard_Missile_3 | agree |
| SM3 | ioc_year | 2014 | IB 2014; IIA 2019 | https://missilethreat.csis.org/defsys/sm-3/ | variant mismatch (minor) |
| SM3 | unit_cost_usd | 28.7M | IIA $28.7M, IB $12.5M | https://www.twz.com/sea/patriot-pac-3-missile-puts-crosshairs-on-replacing-navys-long-serving-sm-2 | agree |
| ESSM | range_km | 50 | ~50 km | https://missilethreat.csis.org/defsys/evolved-seasparrow-missile-essm/ | agree |
| ESSM | speed_mach | 4 | Mach 4 | https://missilethreat.csis.org/defsys/evolved-seasparrow-missile-essm/ | agree |
| ESSM | cells_per_round | 0.25 | quad-packed in Mk 41 | https://missilethreat.csis.org/defsys/evolved-seasparrow-missile-essm/ | agree |
| ESSM | warhead_kg | 39 (39-40.5) | 39 kg (ds); 40.5 kg (Naval Technology) | https://www.naval-technology.com/projects/evolved-sea-sparrow-missile-essm/ | agree |
| ESSM | launch_weight / length | 280 / 3.66 | 280 kg / 3.66 m | https://www.designation-systems.net/dusrm/m-162.html | agree |
| ESSM | unit_cost_usd | 1.795M | $1,795,000 | https://www.twz.com/38102/here-is-what-each-of-the-navys-ship-launched-missiles-actually-costs | agree |
| RAM | range_km | 14 (9-18.5) | Block 2 14 km (ds); Block 2B 10 nm (Wikipedia citing Naval News) | https://www.designation-systems.net/dusrm/m-116.html | agree |
| RAM | launcher_rounds | 21 (11-21) | Mk 49 21; SeaRAM 11 | https://www.designation-systems.net/dusrm/m-116.html | agree |
| RAM | launch_weight / length / dia | 88.2 / 2.88 / 0.159 | 88.2 kg / 2.88 m / 15.9 cm | https://www.designation-systems.net/dusrm/m-116.html | agree |
| RAM | warhead_kg | 11.3 | 11.3 kg | https://en.wikipedia.org/wiki/RIM-116_Rolling_Airframe_Missile | agree |
| RAM | unit_cost_usd | 905,330 | $905,330 | https://www.twz.com/38102/here-is-what-each-of-the-navys-ship-launched-missiles-actually-costs | agree |
| PAC3 | range_km | 120 (60-120) | 120 km aircraft / 60 km BM (est.) | https://en.wikipedia.org/wiki/MIM-104_Patriot | agree |
| PAC3 | max_altitude / length / dia | 36000 / 5.3 / 0.29 | 36,000 m / 5.3 m / 290 mm (est.) | https://en.wikipedia.org/wiki/MIM-104_Patriot | agree |
| PAC3 | unit_cost_usd | 4.2M | ~$4.2M (FY25 request) | https://www.twz.com/sea/patriot-pac-3-missile-puts-crosshairs-on-replacing-navys-long-serving-sm-2 | agree |
| PAC3 | min_range_km | 1 | Source only says the missile can get "on the deck in under a kilometer" (a descent distance), not a minimum range | https://www.twz.com/sea/patriot-pac-3-missile-puts-crosshairs-on-replacing-navys-long-serving-sm-2 | disagree |
| PAC3 | status / carried_by | in development / [] | Apr 2026 contract to develop, integrate and test; no fielding date | https://news.lockheedmartin.com/2026-04-21-Lockheed-Martin-Awarded-Landmark-U-S-Navy-Contract-to-Integrate-Worlds-Most-Advanced-Air-Defense-Missile-PAC-3-MSE-into-Aegis-Combat-System-For-the-First-Time | agree |
| Phalanx | rate_of_fire_rpm | 4500 (3000-4500) | 3,000 or 4,500 | http://www.navweaps.com/Weapons/WNUS_Phalanx.php | agree |
| Phalanx | range_km / max | 1.49 / 5.5 | 1,490 m / 5,500 m | http://www.navweaps.com/Weapons/WNUS_Phalanx.php | agree |
| Phalanx | magazine_rounds | 1550 | 1,550 | http://www.navweaps.com/Weapons/WNUS_Phalanx.php | agree |
| Phalanx | mount_weight_kg | 6120 | 6,120 kg later models | http://www.navweaps.com/Weapons/WNUS_Phalanx.php | agree |
| Phalanx | ioc_year | 2000 | Block 1B first installed USS Taylor Sept 2000 | http://www.navweaps.com/Weapons/WNUS_Phalanx.php | agree |
| Mk45 | rate / MV | 20 (16-20) / 831 | 16-20 rpm; 831 m/s | http://www.navweaps.com/Weapons/WNUS_5-62_mk45.php | agree |
| Mk45 | range_km | 23.7 (23.7-38.4) | 23,660 m Mk 67; 36.6-38.4 km EX-175 | http://www.navweaps.com/Weapons/WNUS_5-62_mk45.php | agree |
| Mk45 | magazine / mount wt | 680 / 22886 | 680; 22,886 kg | http://www.navweaps.com/Weapons/WNUS_5-62_mk45.php | agree |
| Mk45 | carried_by | incl. BURKE_I, all CG | Mod 4 from DDG-81; on CGs only Flight II modernisations (Cowpens, Gettysburg named) | http://www.navweaps.com/Weapons/WNUS_5-62_mk45.php | disagree |
| Mk110 | rate / MV / shell | 220 / 1035 / 2.4 | 220 / 1,035 (3P) / 2.4 kg | http://www.navweaps.com/Weapons/WNSweden_57-70_mk123.php | agree |
| Mk110 | max_range / ceiling | 17 / 7600 | 17,000 m HCER / 7,600 m | http://www.navweaps.com/Weapons/WNSweden_57-70_mk123.php | agree |
| Mk110 | ready rounds / mount wt | 120 / 7500 (-14000) | 120; 7,500 kg dry, 14,000 kg loaded | http://www.navweaps.com/Weapons/WNSweden_57-70_mk123.php | agree |
| Mk38 | rate / MV / range | 180 / 1100-1345 / 2.5, 6.8 | 175-200; 1,100/1,345 m/s; 2,457 m; 6,800 m | http://www.navweaps.com/Weapons/WNUS_25mm_mk38.php | agree |
| Mk38 | ready_rounds | 168 | 168 (Mod 3) | http://www.navweaps.com/Weapons/WNUS_25mm_mk38.php | agree |
| Mk38 | elevation_deg | -15 / +55 | NavWeaps gives -20/+55 for Mk 88 only; none for Mod 2/3 | http://www.navweaps.com/Weapons/WNUS_25mm_mk38.php | unsupported (minor) |
| AGS | rate / MV / shell | 10 / 825 / 102 | 10 rpm; 825 m/s; ~102 kg | http://www.navweaps.com/Weapons/WNUS_61-62_ags.php | agree |
| AGS | range / magazine / mount | 150-180 / 335 / 106 t | ~180 km; ~335/gun; 106 t | http://www.navweaps.com/Weapons/WNUS_61-62_ags.php | agree |
| AGS | removal status | one per ship (CRS) vs both on Zumwalt (MarEx) | CRS: one AGS per ship; MarEx: photos "appear to show" both gone | https://www.everycrsreport.com/files/2025-12-05_RL32109_6621cc81ef26f13a96a96019be1dad8d063c37b6.html | agree (conflict correctly recorded) |
| AIM120 | range_km (D) | 160 (130-180) | 70-86 nmi; text ~160, possibly 180 km | https://en.wikipedia.org/wiki/AIM-120_AMRAAM | agree |
| AIM120 | range_km_c7 | 105 (90-105) | C series 49 nmi (90 km) | https://en.wikipedia.org/wiki/AIM-120_AMRAAM | agree |
| AIM120 | speed / weight / length / dia | 4 / 161.5 / 3.65 / 0.178 | Mach 4 / 161.5 kg / 3.65 m / 178 mm | https://en.wikipedia.org/wiki/AIM-120_AMRAAM | agree |
| AIM120 | warhead / ioc | 20 / 2015 | 20 kg / IOC 2015 | https://en.wikipedia.org/wiki/AIM-120_AMRAAM | agree |

## Citation audit (pages opened and compared)
- rtx-sm2: supports 90 nm, 65,000 ft, Mk 41/Mk 57, >12,000 delivered. **Pass.**
- csis-mt-sm2: supports range, length, diameter, weight and IOC years. **Pass.**
- csis-mt-sm6: 370 km, 64 kg, 6.55 m, 0.343 m, 35+ ships. **Pass.**
- csis-mt-sm3: 2,500 / 700 km, 4.5 / 3.0 km/s, 336 rounds. **Pass.**
- csis-mt-essm: 50 km, Mach 4, quad-pack. **Pass.**
- ds-rim174: 1,500 kg, 33,000 m, 64 kg, >240 km, 1.57 m fin span. **Pass.**
- ds-rim116: 14 km, 21/11 rounds, 88.2 kg, 2.88 m. **Pass.**
- ds-rim162: 280 kg, 3.66 m, >50 km. **Pass.**
- ds-rim66: cited for SM-2 warhead_kg 64, but the page gives no RIM-66M warhead weight. Its figures are for RIM-66B/C. **Fail (warhead_kg).**
- wiki-rim66: cited for SM-2 warhead weight, but the infobox gives none. It does support range, weight, length, ceiling, IIIC/RIM-66P and $2.4M. **Partial fail (warhead_kg).**
- wiki-mim104: 120/60 km, 36 km, 5.3 m, 290 mm, all flagged est. **Pass.**
- twz-pac3-sm2-2025: costs, single round per cell and 600/yr all supported. min_range_km = 1 km is **not** supported. **Fail (min_range_km).**
- twz-navy-missile-costs-2020: all costs exact. **Pass.**
- navweaps-mk45-mod4, navweaps-phalanx, navweaps-ags, navweaps-57mm-mk110, navweaps-mk38: all tabulated figures match, apart from the Mk 38 elevation string. **Pass.**
- navaltech-sm6 and navaltech-essm: 200 nm, 1,500 kg, 64 kg, 60 ships; 40.5 kg, 280 kg. **Pass.**
- rtx-phalanx: 3,000-4,500 rpm, 24 allied nations, Gravely. **Pass.**
- crs-rl32109-2025: one AGS removed per ship, LRLAP ≥$800k, 4×3 CPS. **Pass.**
- maritime-exec 2024: both guns appear removed from Zumwalt (inferred from photos). **Pass.**
- lm-pac3-aegis-contract-2026: develop/integrate/test, 16 partner nations, no fielding date. **Pass.**
- wiki-aim120 and wiki-rim116: figures match. **Pass.**

## Findings
1. **major — US_SAM_PAC3.min_range_km.** The value 1 km comes from a Lockheed quote that the missile reaches "the deck in under a kilometer". That describes descent to low altitude, not a minimum engagement range, and the TWZ article does not specify a minimum range. Correction: set it to null (`{"value":null,"confidence":"low","estimate":true,"sources":[]}`) and keep the quote in notes. Source: https://www.twz.com/sea/patriot-pac-3-missile-puts-crosshairs-on-replacing-navys-long-serving-sm-2
2. **major — US_SAM_SM2.warhead_kg.** The value 64 kg is cited to ds-rim66, ds-rim174 and wiki-rim66. Neither SM-2 page gives a warhead weight: designation-systems lists the RIM-66C Mk 115 with no weight, and Wikipedia's infobox has none. The 64 kg is the SM-6 Mk 125 figure (ds-rim174), and Mk 125 only applies from Block IIIA. Correction: cite ds-rim174 alone, set estimate=true, confidence low, and add a note saying the value is inferred from the shared Mk 125 warhead. Sources: https://www.designation-systems.net/dusrm/m-66.html and https://www.designation-systems.net/dusrm/m-174.html
3. **major — US_GUN_MK45.carried_by.** The entry is for Mk 45 Mod 4 (5"/62), but carried_by lists US_DDG_BURKE_I, which the file's own note says carries the 5"/54 Mod 2. NavWeaps says Mod 4 was first installed on DDG-81 and, among cruisers, on modernised Ticonderoga Flight II ships (Cowpens, Gettysburg). Correction: remove US_DDG_BURKE_I, or model a separate Mod 2 entry, and qualify the Ticonderoga fit. Source: http://www.navweaps.com/Weapons/WNUS_5-62_mk45.php
4. **minor — US_SAM_SM3.ioc_year.** The value 2014 is the Block IB date, but the entry's primary range, speed and diameter describe Block IIA, which CSIS dates to 2019. Correction: add a Block IIA IOC (2019) or reorder so the variants match. Source: https://missilethreat.csis.org/defsys/sm-3/
5. **minor — US_SAM_SM2 / US_GUN_MK110 notes (Constellation status).** The notes describe the Constellation class as simply "building" and Block IIIC as arming it. The programme was cancelled in November 2025, with only FFG-62 (and possibly FFG-63) to be completed. Correction: update the wording, and keep US_FFG_CONSTELLATION in carried_by only as a two-ship, not-yet-in-service fit. Source: https://en.wikipedia.org/wiki/Constellation-class_frigate
6. **minor — US_GUN_MK38.elevation_deg.** "-15 / +55" has no supporting source. NavWeaps gives -20/+55 for the Mk 88 mounting only and nothing for Mod 2/3. Correction: cite a source or mark the value unverified. Source: http://www.navweaps.com/Weapons/WNUS_25mm_mk38.php
7. **minor — US_SAM_SM3.max_altitude_m.** The value 900 km comes only from Wikipedia's range sentence ("flight ceiling 900-1,050 km"). It is already labelled low/estimate, which is acceptable, but it should be kept as a geometry-dependent figure. No change is needed beyond the existing label. Source: https://en.wikipedia.org/wiki/RIM-161_Standard_Missile_3
8. **minor (unverified) — US_SAM_RAM.carried_by includes US_DDG_BURKE_IIA.** Wikipedia confirms SeaRAM on four 6th Fleet Burke destroyers (the cited Rota ships were Flight I). The judge could not confirm a Flight IIA fit because search was unavailable. The researcher should cite a source for a Flight IIA hull or drop it. Source: https://en.wikipedia.org/wiki/RIM-116_Rolling_Airframe_Missile

## Completeness
The file covers 12 of the 15 roster air-defence/gun/AAM ids. AIM-9X, AIM-174 and AIM-260 are presumably in weapons.airdefence.2.json. No entry describes a non-existent system. Nulls such as min_range and min_altitude reflect genuinely unpublished figures.

## Resolution

Resolved 2026-12-08. Validator after the fixes: 12 entries, 149 datums, 0 errors, 0 warnings. Research note: the shared WebSearch budget was used up after the first query, so the checks below used WebFetch on pages chosen directly (TWZ, designation-systems, NavWeaps, CSIS, and Wikipedia class and ship articles).

1. **US_SAM_PAC3.min_range_km: accepted.** TWZ was re-opened. It gives no minimum range, only Mang's quote that the missile can be "on the deck in under a kilometer". The value is now null (low, estimate, no sources), and the quote has moved into the datum note and the entry notes.
2. **US_SAM_SM2.warhead_kg: accepted.** ds-rim66 says Block IIIA has "a new MK 125 warhead" but gives no weight. The value 64 kg stays, but it now cites ds-rim174 only, with estimate=true and confidence low. The note says the figure is inferred from the shared Mk 125 and applies only from Block IIIA; earlier blocks used the Mk 115, whose weight is not given.
3. **US_GUN_MK45.carried_by: accepted.** NavWeaps and Wikipedia ("DDG 81-112: Mod 4") both put the start of Mod 4 at DDG-81, so US_DDG_BURKE_I is removed. The notes now say Flight I/II ships and DDG-79/80 carry the 5"/54 Mod 2. US_CG_TICONDEROGA stays but is qualified: Mod 4 is fitted only to CG-52-73 ships that went through modernisation. NavWeaps confirms Cowpens and Gettysburg. Of the five cruisers Wikipedia lists as active in September 2026, only Gettysburg is confirmed. No separate Mod 2 entry was added.
4. **US_SAM_SM3.ioc_year: accepted.** ioc_year is now 2019 (Block IIA, from the CSIS status table "IB, 2014; IIA, 2019"), which matches the entry's primary variant. The Block IB date of 2014 moves to a new ioc_year_block_ib datum.
5. **Constellation status (SM-2 and Mk 110 notes): accepted.** Wikipedia says all but the first two ships were cancelled on 25 November 2025. FFG-62 is under construction with commissioning planned for 2029, and FFG-63 has been awarded. Both notes are updated, wiki-constellation-class is cited, and US_FFG_CONSTELLATION stays in carried_by as a planned two-ship fit only.
6. **US_GUN_MK38.elevation_deg: accepted.** NavWeaps gives -20/+55 for the Mk 88 mounting only and "N/A" for Mod 2/3. The string now gives the sourced Mk 88 figure and says Mod 2/3 limits are not published. The unsourced "-15" has been removed.
7. **US_SAM_SM3.max_altitude_m: no change.** The judge required none; the low/estimate label stays.
8. **US_SAM_RAM.carried_by US_DDG_BURKE_IIA: rejected (kept).** Wikipedia articles for three Flight IIA, Rota-based ships each say the aft Phalanx was replaced by SeaRAM: Roosevelt (DDG-80), Bulkeley (DDG-84) and Paul Ignatius (DDG-117). These are now cited as wiki-ddg80, wiki-ddg84 and wiki-ddg117. They are Wikipedia-only (C) sources, but they back a fleet-fit fact rather than a performance figure.
