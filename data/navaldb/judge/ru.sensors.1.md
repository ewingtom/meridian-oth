# Judge report: ru/sensors.1.json

Audited: 2026-12-08. Validator: `node scripts/navaldb-validate.mjs data/navaldb/ru/sensors.1.json` gives **0 errors, 0 warnings** (12 entries, 101 datums: high 3 / medium 16 / low 82; 35 estimates; 21 null).

Web access: WebFetch worked throughout. WebSearch hit the shared per-turn budget on its first call, so all checks below come from pages I chose and opened myself with WebFetch: the cited rusarmy.com catalogue pages, Wikipedia (EN/RU), missilery.info, radartutorial.eu, Izvestia, TASS, RussianShips.info and the JHU APL PDF. I could not open the Air Power Australia page (tool refusal) or Rosoboronexport (TLS error).

## Verdict

This is a careful, conservative file. Almost every number I checked matches the catalogue or reference page it cites. Variant spreads are recorded as min/max, and confidence labels are mostly low, which suits catalogue data reproduced on C-grade sites. Nulls are used honestly where no figure exists. The serious problem is **variant mixing in two family entries**. `RU_RADAR_MONOLIT` carries Mineral-M/ME export performance (250 km active, 30 tracks), but its `fitted_to` includes Tarantul III and Nanuchka. Those boats carry the older Band Stand (34K1 Monolit/Titanit), which Wikipedia credits with about 120 km active range and 15 tracks. A simulation using the entry would roughly double their active targeting range. `RU_RADAR_POZITIV` has the same problem in a milder form: every figure comes from the old 2D MR-352/Pozitiv-E, but both platforms listed carry the newer 5P-26M Pozitiv-M (ME1.2) phased-array set. Smaller issues: two citations that do not quite say what is claimed, a band the file says no source gives when its own cited source gives it, and status notes that are now stale (Merkury, lost in November 2026, and the Sovremenny class, all retired). Score: 8/10.

## Figures independently checked

| Entry | Field | File value | My value | Source URL | Result |
|---|---|---|---|---|---|
| MR800 | instrumented_range_km | 500 | 500 km zone | http://www.rusarmy.com/pvo/pvo_vmf/rls_mr-800.html | agree |
| MR800 | elevation_coverage_deg | 55 | 55 | same | agree |
| MR800 | rotation_rpm | 12 (3-12) | 3-12 rpm | same | agree |
| MR800 | system_mass_t | 43.5 | 43.5 t | same | agree |
| MR800 | band | decimetric | decimetric | same | agree |
| MR800 | fit (Varyag keeps Flag; Ustinov Voskhod replaced by Podberezovik-ET2 in 2014) | as stated | as stated | http://russianships.info/eng/warships/project_1164.htm | agree |
| MR710 | instrumented_range_km | 300 (150-300) | M2EM 300; MAE 150; MAE-1/-2 300 | http://www.rusarmy.com/pvo/pvo_vmf/rls_fregat-m2em_mae-5.html ; http://www.rusarmy.com/pvo/pvo_vmf/rls_fregat-mae_mae-1_mae-2.html | agree |
| MR710 | fighter range | 230 (125-230) | 230 (M2EM); 130/125/200 (MAE/-1/-2) | same two pages | agree |
| MR710 | ASCM range | 50 (27-50) | 50; 30(37)/27/43 | same | agree |
| MR710 | rotation | 12 (6-15) | 12/6 (M2EM); 15 (MAE) | same | agree |
| MR710 | tracks | 40 (20-40) | Wikipedia 40; catalogue ">20 automatic" | https://en.wikipedia.org/wiki/Sovremenny-class_destroyer ; rusarmy M2EM page | agree |
| MR710 | Ustinov Fregat-M2 in 2015 | stated | stated | russianships 1164 page | agree |
| MR710 | Kirov: Fregat-MA on Pyotr Velikiy | stated | MR-750 Fregat-MA on Kalinin/Pyotr Velikiy | http://russianships.info/eng/warships/project_1144.htm | agree |
| MR710 | Udaloy MR-760 Fregat-MA | stated | MR-760MA Fregat-MA / Top Plate | https://en.wikipedia.org/wiki/Udaloy-class_destroyer | agree |
| PODBEREZOVIK | instrumented range | 500 | 500 (all columns) | http://www.rusarmy.com/pvo/pvo_vmf/rls_podberezovik.html | agree |
| PODBEREZOVIK | fighter range | 240 (240-400) | 400/300/240 | same | agree (column-header mislabel on the source page confirmed) |
| PODBEREZOVIK | ASCM range | 45 (45-70) | 70/55/45 | same | agree |
| PODBEREZOVIK | altitude / elevation / min range / rpm | 40 / 30 / 5 / 12-6 | 40 / 30 / 5 / 12;6 | same | agree |
| PODBEREZOVIK | Nakhimov fit | listed (RussianShips) | MR-650 Podberezovik listed for 11442M | russianships 1144 page | agree |
| POLIMENT | simultaneous_engagements | 16 | 16 (4 per face) | https://ru.wikipedia.org/wiki/Редут_(зенитный_ракетный_комплекс) | agree |
| POLIMENT | engagements_per_face | 4 | 4 | same | agree |
| POLIMENT | Redut 16 targets (Izvestia) | cited | Izvestia: Redut strikes 16 targets | https://iz.ru/1056546/... | agree |
| POLIMENT | 150 km (TASS, missile) | note | "range capability of 150 km" (9M96MD) | http://tass.com/defense/1044066 | agree |
| POLIMENT | Gorshkov ships in commission | 3 (2018/2020/2023) | 28 Jul 2018, 21 Jul 2020, 25 Dec 2023 | https://en.wikipedia.org/wiki/Admiral_Gorshkov-class_frigate | agree |
| FURKE | instrumented range | 150 (60-200) | 60/150/60/200 | https://www.radartutorial.eu/19.kartei/07.naval/karte057.en.html | agree |
| FURKE | 1 m2 standby / combat | 120 / 72 | 120 / 72 (variant 2) | https://en.wikipedia.org/wiki/Furke_(radar) | agree |
| FURKE | ASCM 0.02 m2 | 12 (10-14) | 10 / 12-14 / 12 | same | agree |
| FURKE | tracks | 200 (50-200) | 100/200/50 | same | agree |
| FURKE | rpm / resolution / MTBF | 30 / 150-200 m / 850 h | 30 / 150-200 / 850 h (labelled MTBCF on radartutorial) | radartutorial | agree (wording nit) |
| FURKE | Gorshkov Furke-4 | stated | 5P-27 Furke-4 | Gorshkov class Wikipedia | agree |
| ZASLON | active zone / altitude / elevation | 200 / 30 / 60 | 200 / 30 / 60 | https://ru.wikipedia.org/wiki/Заслон_(корабельный_радиолокационный_комплекс) | agree |
| ZASLON | 1 m2 detection | 75 | up to 75 km | same; Izvestia "about 75 km" stealth | agree |
| ZASLON | tracks | 200 | up to 200 active; >100 / 50 passive | ru wiki | agree |
| ZASLON | passive surface | 300 | up to 300 km, 180 deg | ru wiki | agree (Izvestia citation does not support "passive") |
| ZASLON | 20380 fit from Aldar Tsydenzhapov | stated | stated; Merkury (ex-Retiviy) also Zaslon | https://en.wikipedia.org/wiki/Steregushchiy-class_corvette | agree, but Merkury status stale |
| POZITIV | instrumented range | 128 | 128 (MR-352 and Pozitiv-E) | http://www.rusarmy.com/pvo/pvo_vmf/rls_pozitiv-e.html ; http://www.rusarmy.com/pvo/pvo_vmf/rls_mr-352.html | agree for the 2D set, **wrong variant for the platforms fitted** |
| POZITIV | tracks | 8 | 8 (Pozitiv-E) | rusarmy pozitiv-e | agree (2D set only) |
| POZITIV | mass | 3.5 | 3.5 t (MR-352); 0.8 + 3.1 t (Pozitiv-E) | both rusarmy pages | agree |
| POZITIV | Buyan-M / Karakurt fit | Pozitiv | 5P-26M Pozitiv-M phased array (ME1.2 export) / "Pozitiv-M 1.2 3D radar" | https://en.wikipedia.org/wiki/Buyan-class_corvette ; https://en.wikipedia.org/wiki/Karakurt-class_corvette | fit agrees; performance is for a different set |
| 3R41 | instrumented range | 100 | 100 | https://ru.wikipedia.org/wiki/3Р41 ; https://en.wikipedia.org/wiki/S-300_missile_system | agree |
| 3R41 | fighter range | 75 | 75 | ru wiki 3R41 | agree |
| 3R41 | engagements | 6 (3-6) | Fort 6 targets / 12 missiles; ru wiki 3 time-shared | https://missilery.info/missile/fort ; http://www.rusarmy.com/pvo/pvo_vmf/zrk_rif.html | agree |
| 3R41 | sector | 60 | 60 deg | missilery fort | agree |
| 3R41 | Rif low-alt 25 km / 90 km at 2 km+ | stated | stated | rusarmy zrk_rif | agree |
| 30N6 | range | 200 | 200 (30N6E(1)/E2, land) | en wiki S-300 | agree (land figure, flagged as such) |
| 30N6 | tracked/engaged | 6/6 | 6/6 | same | agree |
| MR90 | radar range | 30 (30-70) | 30 km; "E" 50-70 | https://en.wikipedia.org/wiki/Buk_missile_system | agree |
| MR90 | band | "not stated in any source opened" | H/I band | same page | **disagree** |
| MR90 | engagement 25 km / 12 km | 25 / 12 | 25 km at 1 km alt; 12 km at 25 m | https://missilery.info/missile/uragan | agree |
| MR90 | 956 targets engaged | 6 | 12 tracked / 6 engaged practical; 24/19 theoretical | missilery uragan | agree |
| MR90 | Sovremenny illuminators | 6 | six Front Dome | en wiki Sovremenny | agree |
| MR90 | Talwar/Grigorovich illuminators | 4 | 4 MR-90 Orekh (Talwar) | https://en.wikipedia.org/wiki/Talwar-class_frigate | agree (by analogy, flagged) |
| MR90 | Shtil-1 reaction 5-10 s VLS | stated | 5-10 s VLS, 10-19 s rail | en wiki Buk | agree |
| MR360 | own radar range | 45 | 45 km at 3.5 km alt | http://www.rusarmy.com/pvo/pvo_vmf/zrk_klinok.html ; https://ru.wikipedia.org/wiki/Кинжал_(зенитный_ракетный_комплекс) | agree |
| MR360 | engagement 1.5-12 km | 12 | 1.5-12 km, 10-6000 m, 700 m/s | same | agree |
| MR360 | engagements / missiles / sector | 4 / 8 / 60x60 | 4 / 8 / 60x60 | same | agree |
| MR360 | acquisition tracks | 8 | 8 | rusarmy klinok | agree |
| MR360 | reaction / crew / mass | 8-24 s / 13 / 41 t | 8-24 s / 13 / 41 t | same | agree |
| MR360 | Udaloy two posts | 2 | two Cross Sword | en wiki Udaloy | agree |
| MONOLIT | active range | 250 | 250 km (destroyer-class target) | https://ru.wikipedia.org/wiki/Минерал-М ; https://www.jhuapl.edu/Content/documents/AirandSurfaceRadar_v3.pdf | agree for Mineral-M/ME |
| MONOLIT | passive range | 450 (80-450) | 80-450 km; APL 450 km | same | agree |
| MONOLIT | active band | lower X, 8-10 GHz | APL 8-10 GHz; ru wiki I-band 3-3.75 cm | same | agree |
| MONOLIT | tracks / cooperating ships | 30 / 9 | 30 active, 50/10 passive, 200 exchange, 9 ships | ru wiki Mineral-M | agree |
| MONOLIT | datalink range | 35 (30-35) | APL ~35 km; ru wiki 30-35 | same | agree |
| MONOLIT | Tarantul III Band Stand performance | 250 km / 30 tracks (entry) | 120 km active, 500 km passive, 15 targets | https://en.wikipedia.org/wiki/Tarantul-class_corvette | **disagree (variant)** |
| MONOLIT | Gorshkov 34K1 Monolit | stated | 34K1 "Monolit" | Gorshkov class Wikipedia | agree |

## Citation audit

I opened 34 cited sources. Rows that hold or fail:

- rusarmy-mr800, rusarmy-podberezovik, rusarmy-fregat-m2em, rusarmy-fregat-mae, rusarmy-pozitiv-e, rusarmy-mr352, rusarmy-zrk-rif, rusarmy-zrk-klinok: **support** every figure attributed to them.
- wiki-ru-zaslon, wiki-ru-redut, wiki-ru-3r41, wiki-ru-kinzhal, wiki-ru-mineral-m, wiki-en-furke, radartutorial-furke, wiki-en-s300, wiki-en-buk, missilery-fort, missilery-uragan, wiki-en-sovremenny, wiki-en-talwar, wiki-en-udaloy, wiki-en-gorshkov-class, wiki-en-buyan, wiki-en-karakurt, wiki-en-steregushchiy, wiki-en-pyotr-velikiy, russianships-1164, russianships-1144, tass-poliment-redut-2019: **support**.
- wiki-ru-mr800-flag: opened. It supports only the composition and NATO names, not any number. It is not cited on any number, so this is fine.
- wiki-en-neustrashimy: supports Top Plate and Cross Sword, but gives no Fregat variant and no Pozitiv. The file does not rest a number on it.
- **izvestia-zaslon-2020 (partial fail):** it is cited for the 300 km *passive surface* detection range, but the article mentions no passive mode. It says Zaslon sees less-stealthy targets at "at least 300 km". The passive 300 km figure comes from ru-wiki only.
- **jhuapl-dahm-radar-2020 (partial fail):** it supports 250 km active, 450 km passive, the 8-10 GHz active band, 1-12 GHz passive and the ~35 km link. It does not specify a "destroyer-class" target, which comes from ru-wiki.
- apa-engagement-radars: could not be opened (tool refusal). Not audited.

## Findings

1. **CRITICAL - RU_RADAR_MONOLIT: Mineral-M/ME performance is applied to Tarantul III and Nanuchka, which carry the older Band Stand (34K1 Monolit / Titanit).** The entry gives 250 km active range and 30 active tracks (Mineral-M per ru-wiki and APL). English Wikipedia's Tarantul page gives the Tarantul III Band Stand system "a 120 km active and 500 km passive range" and 15 tracked targets. The repo's own RU platform file quotes the same 120 km / 15 targets for RU_PCG_TARANTUL. For these platforms the entry overstates active range by more than 100%. Correction: split into a 34K1 Monolit/Titanit entry (about 120 km active, about 500 km passive, 15 tracks, low confidence) and a Mineral-M entry (Sovremenny, Karakurt). Alternatively, add per-platform range datums. Confirm separately which set Gorshkov's "34K1 Monolit" actually is. Evidence: https://en.wikipedia.org/wiki/Tarantul-class_corvette ; https://ru.wikipedia.org/wiki/Минерал-М

2. **MAJOR - RU_RADAR_POZITIV: all performance figures belong to the old 2D MR-352 / Pozitiv-E, but both platforms in `fitted_to` carry the 5P-26M Pozitiv-M (ME1.2) phased-array 3D radar.** The note admits that no ME1-series figures were found. Even so, a simulation reading `instrumented_range_km` = 128 and `simultaneous_tracks` = 8 for Buyan-M and Karakurt gets figures for a different radar. Correction: move the MR-352 figures to a variant note or a separate MR-352 entry, and set the Pozitiv-M datums to null (or keep them as clearly labelled analogues with estimate=true) until a 5P-26M source is found. Evidence: https://en.wikipedia.org/wiki/Buyan-class_corvette ("5P-26M Pozitiv-M phased array radar system (Pozitiv-ME1.2 for export)"); https://en.wikipedia.org/wiki/Karakurt-class_corvette

3. **MINOR - RU_RADAR_POZITIV `fitted_to` is incomplete or inconsistent with the platform files.** RU platform files assign RU_RADAR_POZITIV (MR-352) to RU_FFG_NEUSTRASHIMY, RU_LST_ROPUCHA (775/III) and RU_LST_GREN, but the sensor entry lists only Buyan-M and Karakurt. Correction: add those platforms with variant notes, or reconcile the two files.

4. **MINOR - RU_RADAR_MR90 band says "not stated in any source opened", but the cited source states it.** English Wikipedia's Buk page, cited by the entry, describes the 3R90 Front Dome as an H/I-band tracking and engagement radar. Correction: band = "H/I (per Wikipedia)", low confidence. https://en.wikipedia.org/wiki/Buk_missile_system

5. **MINOR - RU_RADAR_ZASLON passive 300 km datum cites izvestia-zaslon-2020, which does not support it.** Izvestia says "at least 300 km" against less-stealthy targets and does not mention a passive mode. Correction: cite wiki-ru-zaslon only for the passive figure, or note Izvestia's different framing. https://iz.ru/1056546/roman-kretcul-aleksei-ramm/zaslonit-more-v-rossii-postroiat-seriiu-korablei-s-unikalnym-radarom

6. **MINOR - RU_RADAR_MONOLIT "destroyer-class" target attributed to jhuapl-dahm-radar-2020.** The APL paper gives 250 km / 450 km as advertised ranges without naming a target class; that detail comes from ru-wiki. Correction: tighten the attribution. https://www.jhuapl.edu/Content/documents/AirandSurfaceRadar_v3.pdf

7. **MINOR (stale) - RU_RADAR_ZASLON fit note lists Merkuriy (commissioned 2023) with no loss noted.** English Wikipedia now records Merkury as struck by drones at Benghazi on 22 Nov 2026 and sunk. https://en.wikipedia.org/wiki/Steregushchiy-class_corvette

8. **MINOR (stale) - RU_DDG_SOVREMENNY appears in `fitted_to` of MR710, MR90 and MONOLIT with no note that no Russian unit remains active.** English Wikipedia says all Russian ships have been retired (Admiral Ushakov decommissioned in 2025), and the repo's own platform file gives in_service 0. https://en.wikipedia.org/wiki/Sovremenny-class_destroyer

9. **MINOR - RU_RADAR_FURKE `mtbf_h` = 850.** Radartutorial labels the figure MTBCF (mean time between critical failures). English Wikipedia says MTBF. Add a wording note. https://www.radartutorial.eu/19.kartei/07.naval/karte057.en.html

10. **MINOR - RU_RADAR_30N6 naming.** English Wikipedia calls the naval S-300FM set "TOMB STONE MOD", and its radar table lists the land 30N6E(1)/E2 under Flap Lid B. The nato_name "Tomb Stone" is acceptable, but should note "Tomb Stone Mod". https://en.wikipedia.org/wiki/S-300_missile_system

## Confirmed without correction

- MR-800 Flag catalogue figures.
- The Fregat family variant spreads.
- The Podberezovik table, including the column-mapping caveat, which is genuine.
- Poliment 16/4.
- The Furke-E variant table.
- Zaslon active figures.
- 3R41 100/75 km and the 6-target/12-missile split.
- Every Klinok/3R95 figure.
- Uragan/Shtil engagement and reaction figures.
- The 6 Front Domes on Project 956.
- Mineral-M figures, for Mineral-M itself.
- Platform fit notes for Slava, Kirov/Nakhimov and Gorshkov.

Confidence labels are generally deserved. The high confidence on the Mineral 250/450 km figures is defensible as a manufacturer data sheet relayed by an A-grade source, but those figures depend on ducting, which the note correctly says.

## Resolution

Fix pass on 2026-12-08. No earlier fix pass had touched these findings; all were open. Web access: WebFetch and WebSearch both worked. The Rosoboronexport pages (TLS error), the Kvant-Radiolokatsiya page (403) and web.archive.org (blocked) would not open. Validator after the fixes: 0 errors, 0 warnings (12 entries, 107 datums).

1. **MONOLIT variant mixing: accepted, recorded as per-variant datums.** I opened the English Wikipedia Tarantul-class article, which confirms 120 km active, 500 km passive and 15 targets for the Tarantul III Band Stand. The roster has only one id, RU_RADAR_MONOLIT, and this pass may not edit it, so I did not create a new entry. Instead:
   - added Band Stand range_vs_targets datums: 120 km active and 500 km passive, both low confidence, cited to wiki-en-tarantul;
   - set simultaneous_tracks to min 15 / max 30, with a note;
   - added explicit warnings to the instrumented-range note and to the Tarantul and Nanuchka fit notes. Nanuchka uses the Tarantul figures as an estimate.

   The Mineral-M 250 km / 30-track figures remain the headline values for Mineral-M. The Gorshkov 34K1 identity is still unconfirmed and is flagged as such.
2. **POZITIV variant: accepted.** Wikipedia's Buyan-M article confirms the "5P-26M Pozitiv-M ... (Pozitiv-ME1.2 for export)" fit. I moved the MR-352/Pozitiv-E 2D figures (128 km, 8 tracks, 40 deg, 3.5 t) into a new `variant_mr352_2d` block. The top-level datums now describe the 3D Pozitiv-ME1:
   - 80 km instrumented range and 40 tracks, from Radartutorial karte073 (https://www.radartutorial.eu/19.kartei/07.naval2/karte073.en.html);
   - both marked low confidence, estimate=true, as an analogue for Pozitiv-M;
   - a search summary of the ROE ME1.2 page also showed 80 km / 40 targets, but the page itself would not open, and the note says so;
   - elevation and mass for the M-series set to null.
3. **POZITIV fitted_to: partly accepted.**
   - Added RU_LST_GREN: RussianShips.info project_11711 lists MR-352 Pozitiv.
   - Added RU_LST_ROPUCHA, for 775/III only: RussianShips.info project_775 lists MR-352 Pozitiv-E there and MR-302 Rubka on 775 and 775/II.
   - Did not add RU_FFG_NEUSTRASHIMY. English Wikipedia lists Top Plate, Palm Frond, Cross Sword and Kite Screech, and RussianShips.info project_11540 lists Fregat-M2. Neither mentions Pozitiv, so that fit is still unconfirmed and the platform file should be rechecked.
4. **MR90 band: accepted.** The Buk article says the 3R90 Front Dome is an "H/I band" tracking and engagement radar. Band is set to H/I, low confidence, and the note is corrected.
5. **ZASLON passive 300 km citation: accepted.** I re-read Izvestia: it gives "не менее чем за 300 км" for simpler targets and says nothing about a passive mode. I removed izvestia-zaslon-2020 from the passive datum, which now cites wiki-ru-zaslon only, and explained why in the note.
6. **MONOLIT "destroyer-class" attribution: accepted.** The notes now attribute the target class to Russian Wikipedia and say that JHU APL gives 250 km without naming a target class.
7. **Merkury loss: accepted.** English Wikipedia records Merkury as struck by Ukrainian drones in port at Benghazi on 22 Nov 2026 and sunk. I added this to the Zaslon / Steregushchiy fit note.
8. **Sovremenny status: accepted.** English Wikipedia lists the Russian Navy as "(retired)", with Admiral Ushakov decommissioned in 2025. I added a status note to the MR710 and MONOLIT fit notes and to the MR90 and MONOLIT entry notes. I kept the platform in fitted_to for historical and scenario use.
9. **FURKE MTBCF wording: accepted.** Radartutorial says "MTBCF: 850 hrs"; I added a note to mtbf_h explaining the label.
10. **30N6 naming: accepted.** English Wikipedia says the S-300FM uses "TOMB STONE MOD". I changed nato_name and display_name to "Tomb Stone Mod".
