# Judge report: ru/sensors.2.json (Russian radars and sonars, part 2)

Audit date: 2026-12-08. Validator: `node scripts/navaldb-validate.mjs data/navaldb/ru/sensors.2.json` reports 12 entries, 74 datums (high 0 / medium 12 / low 62; 41 estimates; 33 null), **0 errors and 0 warnings**.

Web access: WebFetch worked throughout. The shared WebSearch budget ran out on my first query, so every check below used pages I chose and opened directly with WebFetch: the Rosoboronexport brochure PDF, Wikipedia (en/ru), RussianShips.info, FAS, NavWeaps, Seaforces, vz.ru, www1.ru and vooruzhenie.rf. I could not open roe.ru (self-signed certificate error) or oceanpribor.ru (the researcher reported the same problem). Military Periscope is paywalled, so I did not check it.

## Verdict

This is a careful, honestly calibrated file. Almost every numeric performance figure I could trace is on the cited page exactly as stated. That includes the Rosoboronexport 3Ts-25E table, the Russian Wikipedia figures for Polinom, Platina and Vinyetka-EM, the Zarya-ME manufacturer-style table, Seaforces for the MR-123, and NavWeaps and Wikipedia for the MR-184. The confidence labels are conservative: no `high` values, and most figures are `low`. Estimates and nulls are clearly marked.

The real problems are in the `fitted_to` platform lists, not the performance figures:
- **Most serious:** the MR-123 entry fits four MR-123 directors to RU_CGN_KIROV, which the roster defines as Pyotr Velikiy. The entry's own note and RussianShips.info say MR-123 is not fitted on hulls 802 and 803. Pyotr Velikiy is hull 803 and has no AK-630.
- The Garpun entry fits Garpun to RU_PCG_TARANTUL, even though its own note says the surviving Russian boats carry Monolit.
- The MR-123 fit on Admiral Grigorovich is not supported by the sources the file cites.

Smaller issues:
- The Vaygach entry is left almost entirely null, although the Rosoboronexport PDF the file already cites gives its frequency and specifications.
- The Zarya entry gives a 45 km family maximum that I could not find on the cited page.
- One note misreads the Skat-3 source.

Score for the file as found: 7.5/10.

## Figures independently checked

| # | Entry | Field / target | File value | My value | Source URL | Result |
|---|---|---|---|---|---|---|
| 1 | RU_RADAR_GARPUNB | range vs 1,000 m2 ship, normal visibility | 40 (35-45) km | 35-45 km | https://www.key.aero/sites/keyaero/files/comment_forum/2010/07/20/3Ts-25E%20Garpun%20radar.pdf | agree |
| 2 | RU_RADAR_GARPUNB | high radar visibility | 90 km | up to 90 km | same PDF | agree |
| 3 | RU_RADAR_GARPUNB | super-refraction / instrumented | 250 km (min 180) | up to 250 km; ">180 km" in waveguide for Garpun-Bal | same PDF; https://en.wikipedia.org/wiki/Kora-class_corvette | agree |
| 4 | RU_RADAR_GARPUNB | passive channel range | null, 50-500 km | 50-500 km (brochure); >100 km (Bharat Rakshak) | same PDF; https://www.bharat-rakshak.com/navy/equipment/specs/ins-mysore-in-ny/ | agree |
| 5 | RU_RADAR_GARPUNB | passive library | 1,000 | up to 1,000 entries | same PDF; Bharat Rakshak | agree |
| 6 | RU_RADAR_GARPUNB | range resolution | 40 (40-960) m | 40-960 m depending on scale | same PDF | agree |
| 7 | RU_RADAR_GARPUNB | band | I (NATO) | I (NATO); passive centimetric + decimetric | same PDF | agree |
| 8 | RU_RADAR_GARPUNB | simultaneous tracks | 150 (low) | up to 150 (Garpun-Bal, Indian Kora) | Kora wiki; Bharat Rakshak | agree (export-variant figure, correctly `low`) |
| 9 | RU_RADAR_PUMA | 5P-10E max detection | 60 km | 60 km | https://en.wikipedia.org/wiki/Talwar-class_frigate | agree (roe.ru page unreachable) |
| 10 | RU_RADAR_PUMA | simultaneous tracks | 4 | locks on and tracks 4 targets | Talwar wiki | agree |
| 11 | RU_RADAR_PUMA | MR-184 range / tracking | 75 (40-75) km | 75 km range, 40 km tracking; dual-band; tracks 2 targets | https://navweaps.com/Weapons/WNRussian_51-70_ak130.php ; https://en.wikipedia.org/wiki/AK-130 | agree |
| 12 | RU_RADAR_VYMPEL | air target engagement | 4 km | 4 km | https://www.seaforces.org/wpnsys/SURFACE/AK-630-CIWS.htm | agree |
| 13 | RU_RADAR_VYMPEL | surface target engagement | 5 km | 5 km | Seaforces | agree |
| 14 | RU_RADAR_VYMPEL | EO channel, MiG-21-size target | 7 km | 7 km | Seaforces | agree |
| 15 | RU_RADAR_VYMPEL | guns controlled | 2 | one MR-123 controls two guns | Seaforces | agree |
| 16 | RU_RADAR_VYMPEL | fit, RU_CGN_KIROV (Pyotr Velikiy) | 4 | 0 (MR-123 not fitted on 802/803) | http://russianships.info/eng/warships/project_1144.htm | **disagree** |
| 17 | RU_RADAR_VYMPEL | fit, Kuznetsov | 3 | 3 x MR-123 Vympel-A, 6 x AK-630M | http://russianships.info/eng/warships/project_11435.htm | agree |
| 18 | RU_RADAR_VYMPEL | fit, Udaloy / Sovremenny | 2 / 2 | 2 / 2 | http://russianships.info/eng/warships/project_1155.htm ; http://russianships.info/eng/warships/project_956.htm | agree |
| 19 | RU_RADAR_VYMPEL | fit, Karakurt | Bagira for AK-176MA | MR-123-02/3 Bagira gun FCS | http://russianships.info/eng/warships/project_22800.htm | agree |
| 20 | RU_RADAR_VYMPEL | fit, Steregushchiy | MR-123-02 Sfera | MR-123-02 Sfera for the 30 mm guns (also listed for 20385) | http://russianships.info/eng/warships/project_20380.htm | agree (20385 omitted, see findings) |
| 21 | RU_RADAR_VYMPEL | fit, Grigorovich | 2 x MR-123-02 | not in Wikipedia infobox; RussianShips ties MR-123-02 to yard no. 01354 (Indian hull) | https://en.wikipedia.org/wiki/Admiral_Grigorovich-class_frigate ; russianships 11356 | **unsupported** |
| 22 | RU_RADAR_PUMA | fit, Nakhimov / Buyan-M / Steregushchiy | Puma / Laska / Puma-02 | 5P-10 Puma; 5P-10-03 Laska; 5P-10-02 Puma-02 (20385 "without FCS") | russianships 1144, 21631, 20380 | agree |
| 23 | RU_RADAR_VAYGACH | band / specifications | null, "not stated in sources opened" | 9,400-9,460 MHz (I/X band), 12 or 20 kW peak, 30 m range resolution, 1.3 deg bearing resolution (MR-212/201-1) | Rosoboronexport PDF above, p. 88 | **disagree (wrongly null)** |
| 24 | RU_RADAR_VAYGACH | fit, Kuznetsov / Sovremenny | 2 / 1 | 2 / 1 | russianships 11435, 956 | agree |
| 25 | RU_SONAR_POLINOM | max detection, normal hydrology | 45 (40-50) km | 40-50 km | https://ru.wikipedia.org/wiki/Полином_(гидроакустическая_станция) | agree |
| 26 | RU_SONAR_POLINOM | system mass | 800 t | "about 800 tonnes" | same | agree with source (correctly `low`) |
| 27 | RU_SONAR_POLINOM | 2025 Severomorsk exercise | as stated | 4 Sep 2025 Polinom detection in exercise | https://www1.ru/news/2025/09/04/gidroakusticeskaia-stanciia-polinom-pomogla-ekipazu-bpk-severomorsk-naiti-podlodku-uslovnogo-proti.amp.html | agree |
| 28 | RU_SONAR_ZVEZDA | Zvezda-2 2nd CZ range | 100 km | "in excess of 100 km in the 2nd convergence zone" (called Zvezda M-2) | https://en.wikipedia.org/wiki/Udaloy-class_destroyer | agree |
| 29 | RU_SONAR_ZVEZDA | fit, Neustrashimy / Kuznetsov | Zvezda-M1 | MGK-365 Zvezda-M1; Zarya-SK swap planned 2015, unconfirmed | http://russianships.info/eng/warships/project_11540.htm ; russianships 11435 | agree |
| 30 | RU_SONAR_PLATINA | guaranteed range | 1.5 (1-2) km | 1-2 km | https://ru.wikipedia.org/wiki/Платина_(гидроакустическая_станция) | agree |
| 31 | RU_SONAR_PLATINA | max, normal hydrology | 12.5 (10-15) km | 10-15 km; echo-ranging 25-30 km | same | agree |
| 32 | RU_SONAR_PLATINA | passive / torpedo-mine / dead zone | 5 / 3 / 1.75 km | 4-6 / 3.0 / 1.5-2.0 km | same | agree |
| 33 | RU_SONAR_ZARYA | hull array, Ke = 10 m | 35 km | up to 35 km | https://xn--b1agacl3aeas4a.xn--p1ai/armament/zarya-me/ | agree |
| 34 | RU_SONAR_ZARYA | towed / lowered array | 14.5 / 16 km | 14-15 / 16 km; tow speed 18 kn | same | agree |
| 35 | RU_SONAR_ZARYA | family range max | 45 km | not on page (page gives only "up to 35" hull) | same | **unsupported** |
| 36 | RU_SONAR_VINYETKA | active deep / shallow | 50 (15-60) / 17.5 (10-20) km | 40-60 / 15-20 km (Wikipedia) | https://ru.wikipedia.org/wiki/Виньетка-ЭМ | agree (manufacturer 15 km and 10 km lower bounds not verified) |
| 37 | RU_SONAR_VINYETKA | passive submarine 500 Hz / torpedo / surface ship | 45 / 30 / 100 km | 30-60 / up to 30 / up to 100 km | same | agree |
| 38 | RU_SONAR_VINYETKA | towing speed | 18 (8-18) kn | 8-18 kn | same | agree |
| 39 | RU_SONAR_PLATINA | fit, Sovremenny / Grisha | Platina-S/-MS; "some 1124M" | Platina-S, Platina-MS from 866; Platina standard on 1124M | russianships 956; http://russianships.info/eng/warships/project_1124.htm | agree (Grisha wording slightly off) |
| 40 | RU_SONAR_SKAT3 | MGK-500 passive vs surface ship | 230 km | 230 km for MGK-500; article says Skat-3 is "no lower" | https://vz.ru/opinions/2019/11/18/1004334.html | agree on figure; note misreads source |
| 41 | RU_RADAR_SNOOP / RU_SONAR_SKAT3 | Oscar II sensor fit | Snoop Pair/Half; Shark Gill, Shark Rib, Pelamida | Snoop Pair or Snoop Half; Shark Gill (MGK-503), Shark Rib, Mouse Roar, Pelamida | https://nuke.fas.org/guide/russia/theater/949.htm | agree |
| 42 | RU_RADAR_GARPUNB | fit, Grigorovich | 3Ts-25 Garpun-B | 3Ts-25 Garpun-B listed | https://en.wikipedia.org/wiki/Russian_frigate_Admiral_Grigorovich | agree |
| 43 | RU_RADAR_GARPUNB | fit, Tarantul | count 1 | Garpun only on the first 1241 boats and export boats; Russian 12411/12411T boats use Monolit | https://ru.wikipedia.org/wiki/Ракетные_катера_проекта_1241 | **disagree** (fit) |
| 44 | RU_SONAR_POLINOM / MINOTAVR | Nakhimov after refit | Polinom not on MOD; Minotavr ISPN-M1 | Minotavr ISPN-M1, no Polinom listed | russianships 1144 | agree |
| 45 | RU_SONAR_VINYETKA | fit, Grigorovich | Vinyetka-EM | MGK-335EM-03 with Vinyetka-EM towed array | Grigorovich-class wiki | agree |

In total I checked 45 figures or fits. 40 agree and 5 disagree or are unsupported (rows 16, 21, 23, 35, 43).

## Citation audit

| Source id | Datum checked | Result |
|---|---|---|
| keyaero-roe-3ts25e | Garpun 35-45 / 90 / 250 km, passive 50-500 km, 1,000 entries, 40-960 m | Supports all of them. The same PDF also contains the Vaygach-U data that the file did not use. |
| wiki-kora-class | 150 targets, >180 km waveguide, I/J band | Supports |
| bharatrakshak-mysore | 150 targets, 1,000 signatures, passive >100 km | Supports |
| wiki-talwar-class | Puma 60 km, 4 targets | Supports |
| roe-puma-5p10e | Puma 60 km | Could not open (certificate error). Unverified; the figure is corroborated by Wikipedia only. |
| navweaps-ak130, wiki-ak130 | MR-184 75 km / 40 km | Supports |
| seaforces-ak630 | MR-123 4 / 5 / 7 km, 2 guns | Supports |
| ruwiki-polinom | 40-50 km, 800 t | Supports |
| www1-polinom-2025 | Severomorsk exercise | Supports |
| wiki-udaloy-class | Zvezda 100 km | Supports (the page calls it "Zvezda M-2") |
| ruwiki-platina | 1-2, 10-15, 4-6, 3.0, 1.5-2.0 km | Supports |
| vooruzhenie-zarya-me | 35 / 14-15 / 16 km | Supports these. Does **not** support the 45 km family maximum. |
| ruwiki-vinyetka | 40-60, 15-20, 30-60, 30, 100 km, 8-18 kn | Supports |
| vz-shishkin-2019 | 230 km | Supports the figure. The entry's note ("Not a Skat-3 figure") understates what the article says. |
| fas-pr949 | Oscar sensor fit | Supports |
| ruwiki-pr1241 | Garpun vs Monolit | Supports the note, which contradicts the `fitted_to` entry |
| russianships-pr1144 | MR-123 "not on 802/803" | Supports the note, which contradicts the RU_CGN_KIROV fit |
| russianships-pr11435, pr1155, pr956, pr20380, pr22800, pr21631, pr11540, pr1124 | fit lists | Support the fits as written, except as noted in the findings |

I audited 24 citations. 1 fails outright (vooruzhenie-zarya-me for the 45 km maximum). 1 could not be checked (roe-puma-5p10e).

## Findings

1. **MAJOR: RU_RADAR_VYMPEL `fitted_to` RU_CGN_KIROV, count 4.** The roster defines RU_CGN_KIROV as "Pyotr Velikiy as built" (hull 803). RussianShips.info says MR-123 is not fitted on hulls 802 and 803, and the entry's own fit note says the same. Pyotr Velikiy carries Kashtan modules, not AK-630, so this fit gives the ship four gun directors it does not have. Correction: remove RU_CGN_KIROV from the MR-123 `fitted_to` list. Evidence: http://russianships.info/eng/warships/project_1144.htm

2. **MAJOR: RU_RADAR_GARPUNB `fitted_to` RU_PCG_TARANTUL, count 1.** The entry's note says the surviving Russian boats (Projects 12411 and 12411T) carry Monolit, not Garpun, and Russian Wikipedia confirms that Garpun was on the early boats and export boats only. The fit still assigns Garpun to the class. Correction: remove the fit, or move it to the Monolit (Band Stand) entry. Evidence: https://ru.wikipedia.org/wiki/Ракетные_катера_проекта_1241

3. **MINOR: RU_RADAR_VAYGACH has its band and specifications wrongly nulled.** The Rosoboronexport brochure that the file already cites (keyaero-roe-3ts25e, p. 88) gives the following for MR-212/201-1 Vaygach-U-Nayada-M:
   - frequency 9,400-9,460 MHz (I/X band)
   - peak power 12 or 20 kW
   - range resolution 30 m and bearing resolution 1.3 deg
   - maximum equipment weight 1,100 kg

   Correction: fill `band` from this source and drop the "unsourced inference" wording. Evidence: https://www.key.aero/sites/keyaero/files/comment_forum/2010/07/20/3Ts-25E%20Garpun%20radar.pdf

4. **MINOR: RU_RADAR_VYMPEL fit on RU_FFG_GRIGOROVICH (count 2) is weakly supported.** The Admiral Grigorovich ship and class pages on Wikipedia list no MR-123. RussianShips.info's 11356 page attaches "MR-123-02 Vympel" to yard number 01354, which is an Indian hull, and its hull columns are garbled. The AK-630 mounts may well have a director, but the cited source does not establish that it is MR-123-02 or that there are two. Correction: keep it at low confidence with a note, or drop it. Evidence: https://en.wikipedia.org/wiki/Admiral_Grigorovich-class_frigate ; http://russianships.info/eng/warships/project_11356.htm

5. **MINOR: RU_SONAR_ZARYA range `max` 45 km is unsupported.** The cited page gives "up to 35 km" for the hull array, 14-15 km for the towed array and 16 km for the lowered array. I found no 45 km figure. The figures also belong to the export Zarya-ME and are applied to the domestic Zarya-2 and Zarya-3; that is acceptable at `low` confidence, but the entry should say so explicitly. Correction: set `max` to 35 or cite a source for 45. Evidence: https://xn--b1agacl3aeas4a.xn--p1ai/armament/zarya-me/

6. **MINOR: RU_SONAR_SKAT3 note misreads its source.** The vz.ru article gives 230 km for the MGK-500 against surface ships in passive mode. It then says Skat-3 performs "no lower" than that and has about twice the energy potential. The 230 km figure is therefore the article's stated floor for Skat-3, not merely a predecessor figure. `detection_range_km` could hold it as a low-confidence estimate rather than null. Evidence: https://vz.ru/opinions/2019/11/18/1004334.html

7. **MINOR: RU_RADAR_VYMPEL is missing a fit for RU_FSG_GREMYASHCHIY.** RussianShips.info lists the MR-123-02 Sfera FCS with 2 x AK-630M-6 for the class, and nothing marks it as removed on Project 20385. Correction: add RU_FSG_GREMYASHCHIY (count 1, low confidence). Evidence: http://russianships.info/eng/warships/project_20380.htm

8. **MINOR: RU_SONAR_ZVEZDA stores a figure for a variant that no fitted platform carries.** The 100 km second-convergence-zone figure belongs to Zvezda-2 / "Zvezda M-2" on Admiral Chabanenko, which is not a roster platform. Both fitted platforms carry Zvezda-M1, and the headline `detection_range_km` is correctly null. Any consumer that reads `range_vs_targets[0]` would apply it to the wrong ship. Correction: move the figure into `notes`, or tag it more clearly as not applicable to the fitted platforms. Evidence: https://en.wikipedia.org/wiki/Udaloy-class_destroyer

9. **MINOR: RU_SONAR_PLATINA Grisha fit note is worded too weakly.** The note says Platina is on "some 1124M hulls", but RussianShips.info lists MGK-335 Platina as the standard 1124M sonar, with Platina-MS on some ships later. Evidence: http://russianships.info/eng/warships/project_1124.htm

10. **MINOR: the Puma and Vinyetka lower bounds rest on sources I could not open.** The 5P-10E 60 km figure (roe.ru) and the Vinyetka manufacturer lower bounds and passive 15-20 km figure (oceanpribor.ru) come from pages that would not open. Labelling the Puma figure `medium` with Wikipedia as the only verifiable support is borderline under SCHEMA.md; `low` would be more defensible until the Rosoboronexport page is confirmed.

Confirmed without change: every 3Ts-25E brochure figure; the Polinom, Platina and Vinyetka-EM Russian Wikipedia figures; the Zarya-ME 35 / 14-15 / 16 km figures; MR-123 at 4 / 5 / 7 km with 2 guns per director; MR-184 at 75 / 40 km; and the Kuznetsov, Udaloy, Sovremenny, Karakurt, Buyan-M, Steregushchiy and Nakhimov fits.

## Resolution

Fix pass on 2026-12-08. No finding had been dealt with before this pass. Web access: WebFetch worked. WebSearch worked for two queries and then failed on the third. roe.ru still returns a self-signed-certificate error.

After the fixes, `node scripts/navaldb-validate.mjs data/navaldb/ru/sensors.2.json` reports 12 entries, 75 datums, **0 errors and 0 warnings**.

1. **MR-123 on RU_CGN_KIROV: accepted.** I re-opened russianships.info project_1144. It says "4 MR-123 Vympel Fire control systems (not on 802, 803)", and lists 6 Kortik modules for 803. I removed RU_CGN_KIROV from `fitted_to` and `fit_notes`, and added the reason to the entry notes.

2. **Garpun on RU_PCG_TARANTUL: accepted.** Russian Wikipedia (Project 1241) confirms that Garpun / Garpun-E was fitted only to the first boats from R-5 and to export boats, and that the 12411-T boats carry Monolit-T. I removed the fit. The Tarantul's Monolit/Band Stand set is already modelled in ru/sensors.1.json (the Mineral entry), and the notes now point there.

3. **Vaygach specifications nulled: accepted.** I extracted the text of the Key.Aero PDF mirror with pdftotext. Page 88, "Vaygach-U-Nayada-M, Navigation Radar in MR-212/201-1 Configuration", gives:
   - 9,400-9,460 MHz
   - 12 or 20 kW peak power
   - 30 m range resolution and 1.3 deg bearing resolution
   - maximum weight 1,100 kg

   I filled `band` (I/X) and added `range_resolution_m` = 30 at medium confidence, cited to keyaero-roe-3ts25e. The other figures went into the note. The brochure gives no range, so the range fields stay null, and I updated their notes to say so.

4. **MR-123 on RU_FFG_GRIGOROVICH: recorded at low confidence; count changed from 2 to 1.** The judge read the RussianShips.info line as tying MR-123-02 to the Indian hull 01354. The line actually reads "**from** No.01354 - 2x6 30 mm AK-630M - MR-123-02 Vympel", which covers the following hulls too, including the Russian 11356R hulls from 01357. English Wikipedia confirms 2 x AK-630 but names no director. I kept the fit and labelled it low confidence. No source supported a count of 2, so I set it to 1, which matches the A-213 Vympel-A standard of one director laying two mounts. The note explains this.

5. **Zarya 45 km maximum: accepted.** I re-opened vooruzhenie.rf. It gives only "up to 35" (hull array), 14-15 (towed) and 16 km (lowered). A WebSearch did not confirm 45 km either, and roe.ru is unreachable. I removed min/max (14/45) from the hull-array datum and rewrote the headline note to say that the 14-45 km span is unconfirmed. Both notes now state that these are export Zarya-ME figures used as a proxy for the domestic sets.

6. **Skat-3 note misreads its source: accepted in part.** I re-read vz.ru. The 230 km figure is given in parentheses for the MGK-500 in a paragraph about passive detection of surface ships. The article says Skat-3 has about twice the MGK-500's energy potential. The "no lower than" wording actually refers to modern sonars being no lower than Skat-3, not to Skat-3 itself. Even so, together these imply that 230 km is a floor for Skat-3.
   - I corrected the MGK-500 datum's note.
   - I added a Skat-3 datum: "surface ship, passive (inferred floor)" = 230 km, low confidence, marked as an estimate.
   - I kept headline `detection_range_km` null, because 230 km is a surface-ship figure from a commentator and should not stand as the general detection range.

7. **Missing RU_FSG_GREMYASHCHIY fit: accepted.** RussianShips.info project_20380 lists "2x6 30 mm AK-630M-6 - MR-123-02 Sfera" with no exception for 20385, while it does mark the Puma-02 line "Project 20385 - without fire control system". I added the fit with count 1 and labelled it low confidence.

8. **Zvezda-2 100 km figure in `range_vs_targets`: accepted.** I removed the Zvezda-2 datum from `range_vs_targets` and moved the figure and its attribution (wiki-udaloy-class, navaltech-udaloy) into the entry `notes`. The notes say explicitly that it does not apply to Zvezda-M1 platforms. Headline `detection_range_km` stays null.

9. **Platina wording on Grisha: accepted.** RussianShips.info project_1124 lists "MGK-335 Platina sonar" for 1124M, with Platina-MS on later hulls. I rewrote the fit note to call Platina the standard 1124M sonar, fitted alongside MG-339T Shelon.

10. **Puma / Vinyetka figures rest on pages that cannot be opened: accepted for Puma; Vinyetka needed no change.**
    - Puma: roe.ru still fails with a certificate error, so the Puma 60 km figure rests on Wikipedia (C grade) alone. I lowered `instrumented_range_km` and the 60 km `range_vs_targets` datum from medium to low, and updated the notes.
    - Vinyetka: the data are already low confidence, and the headline values (50 / 17.5 / 45 / 30 / 100 km) all fall inside the verified Russian Wikipedia spreads. Only some lower bounds of the min/max ranges, which come from Okeanpribor via search results, remain unverified; the notes already say this.
