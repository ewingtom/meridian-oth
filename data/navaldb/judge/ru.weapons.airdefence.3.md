# Judge report: ru/weapons.airdefence.3.json

Audited 2026-12-08. The file has one entry, `RU_ECM_TK25`: the TK-25 / TK-28 (5P-28) / MP-405 shipboard jamming suites. The validator reports 0 errors and 0 warnings (1 entry, 8 datums, all low confidence, 3 estimates, 2 nulls).

**Web access note:** this turn's shared WebSearch budget was already used up when the audit started, so no searches were run. Every check was done with WebFetch on pages I opened myself: FOI, Naval Technology, RussianShips.info, Russian and English Wikipedia, and Forecast International. The KRET primary product page (kret.com/ru/product/13) timed out, and its web.archive.org copy is blocked for this tool, so the manufacturer figures could only be checked second-hand.

## Verdict

This is a careful, honestly calibrated entry. Every numeric datum is at low confidence. The thin and second-hand nature of the evidence is stated openly, and the one dubious figure (64-2000 MHz) is explicitly marked as not to be used. All five KRET-derived performance figures appear, word for word, on the cited Russian Wikipedia page, and that page attributes them to the KRET TK-25E product page. The FOI description (TNIIS, built on MP-405, TK-28 plus Prosvet-M on 22350, TK-28 for Nakhimov, MP-411) matches the FOI PDF exactly. The platform-fit table matches RussianShips.info, Wikipedia and Forecast International almost line for line.

The problems are at the edges:
- Project 21631 Buyan-M is listed as a jammer carrier on the strength of one uncited Wikipedia infobox line, which RussianShips.info contradicts by listing no ESM or jammer.
- `ioc_year` = 2003 is an export (Indian Talwar) date, not a Russian Navy one.
- Karakurt's `jammer: true` hides a source conflict.
- A few status details are stale: Admiral Nakhimov is still on trials, and Neustrashimy has been refitted.

There are no critical errors. Score: 8/10.

## Figures independently checked

| # | Field | File value | My value / finding | Source URL | Result |
|---|---|---|---|---|---|
| 1 | quoted_band_mhz | 64-2000 MHz (low) | "диапазон 64-2000 МГц" in the TK-25 section, ref [38] = KRET TK-25E product page (archived 2015) | https://ru.wikipedia.org/wiki/Корветы_проекта_20380 | agree (relay only; primary not reachable) |
| 2 | simultaneous_threats_analysed | 256 | "обнаружение до 256 целей" | same | agree |
| 3 | threat_library_emitters | 1000 | "каталог станций РЛС −1000" | same | agree |
| 4 | simultaneous_radars_jammed | 4 | "одновременная помеха до 4 РЛС" | same | agree |
| 5 | claimed_hit_probability_reduction_factor | 3x | "снижение вероятности поражения корабля до 3 раз" | same | agree |
| 6 | ioc_year value | 2003 (Talwar commissioning) | Naval Technology: Talwar and Trishul commissioned June 2003 with TK-25E-5. The first Russian Navy TK-25 ship, Steregushchiy, was commissioned 14 Nov 2007 (table says 28 Feb 2008). | https://www.naval-technology.com/projects/talwarclassfrigate/ ; https://en.wikipedia.org/wiki/Steregushchiy-class_corvette | agree with source, disagree as Russian IOC |
| 7 | ioc_year max | 2016 (5P-28 trials on Gorshkov) | Article text says 3 Aug 2016; the cited TASS piece is dated 7 Aug 2016 | https://ru.wikipedia.org/wiki/Адмирал_флота_Советского_Союза_Горшков_(фрегат) | agree |
| 8 | TK-25 developer / lineage / self-protection role | TNIIS, builds on MP-405, versions on 11356 and 20380 | FOI section 3.2.3, p.59, verbatim | https://www.foi.se/rest-api/report/FOI-R--4625--SE | agree |
| 9 | TK-28 on 22350 with Prosvet-M; TK-28 for Nakhimov; MP-411 | as file | FOI p.59-60, verbatim | same | agree |
| 10 | Doctrine quotes ("varies greatly", no dedicated EW ships) | as file | FOI p.31: "There are no designated EW ships" | same | agree |
| 11 | Steregushchiy suite | TK-25-2 (RS, ru-wiki) / TK-25E-5 (NT, en-wiki) | RS: "TK-25-2 ESM radar system"; ru-wiki infobox TK-25-2; NT: "TK-25E-5 ECM system and PK-10E"; en-wiki: TK-25E-5 | https://russianships.info/eng/warships/project_20380.htm ; https://www.naval-technology.com/projects/steregushchy-class/ | agree |
| 12 | Gremyashchiy suite | TK-25-5 (en-wiki) / TK-25-2 (RS) | en-wiki infobox "TK-25-5", 4 x PK-10; RS lists Prosvet-M (KT-308) for 20385 | https://en.wikipedia.org/wiki/Gremyashchiy-class_corvette | agree (the decoy fit also conflicts between these two sources) |
| 13 | Grigorovich | TK-25 in ASOR-11356 | RS: "ASOR-11356 complex (01357-01362 - TK-25)" | https://russianships.info/eng/warships/project_11356.htm | agree |
| 14 | Gorshkov | TK-28 / 5P-28, Prosvet-M (KT-308 + KT-216) | RS: TK-28, Prosvet-M with 4 KT-308 and 8 KT-216, 5P42 Filin, MDM-2; ru-wiki: "адаптированная под проект система 5П-28" | https://russianships.info/eng/warships/project_22350.htm ; https://ru.wikipedia.org/wiki/Фрегаты_проекта_22350 | agree |
| 15 | Kirov MOD | 5P-28-11442M | RS: "5P-28-11442M complex" | https://russianships.info/eng/warships/project_1144.htm | agree (but the ship is still on trials, see F5) |
| 16 | Udaloy MOD (Shaposhnikov) | TK-25-2 + Sirius | RS: "added TK-25-2 complex, added Sirius RTR complex" | https://russianships.info/eng/warships/project_1155.htm | agree |
| 17 | Neustrashimy / Yaroslav Mudry | MP-405 (-1) / TK-25 | ru-wiki: Neustrashimy "система типа МП-405"; Yaroslav Mudry TK-25 "вместо" MP-405. RS: "MP-405-1 (Nepristupny - TK-25)"; Nepristupny is Yaroslav Mudry's pre-1995 name | https://ru.wikipedia.org/wiki/Сторожевые_корабли_проекта_11540 ; https://russianships.info/eng/warships/project_11540.htm | agree |
| 18 | Karakurt | MP-405-1, jammer=true | ru-wiki: "комплекс радиотехнического подавления МП-405-1"; RS: "MP-405-1 ESM radar system" only; en-wiki names MP-405-1 with no function | https://ru.wikipedia.org/wiki/Малые_ракетные_корабли_проекта_22800 ; https://russianships.info/eng/warships/project_22800.htm | agree on the name; the jammer role is contested |
| 19 | Buyan-M | TK-25-2, jammer=true | ru-wiki infobox "РЭБ ТК-25-2", with no citation and no mention in the article text; RS lists only PK-10 Smely, no ESM or jammer | https://ru.wikipedia.org/wiki/Малые_ракетные_корабли_проекта_21631 ; https://russianships.info/eng/warships/project_21631.htm | weakly supported (F1) |
| 20 | Sovremenny legacy | MP-401S + MP-407; Western 2 Start, 2 Krab-13, 2 Krab-14, Wine Glass | RS: MP-401S Start, MP-407 Start-2. FI table: MP-405M Start x2 surveillance ESM, MR-407 x4 OTH-T ESM, Krab-13 x2 barrage, Krab-14 x2 deception | https://russianships.info/eng/warships/project_956.htm ; https://www.forecastinternational.com/archive/disp_pdf.cfm?DACH_RECNO=1255 | agree (the naming conflict is correctly disclosed) |
| 21 | Udaloy legacy | 2 MP-401S + 2 MP-407 | RS: "2 MP-401S Start ... 2 MP-407 Start-2" | https://russianships.info/eng/warships/project_1155.htm | agree |
| 22 | Slava legacy | Gurzuf-A/B, Ograda, MP-401, MP-407, Kantata (11641) | RS lists exactly these | https://russianships.info/eng/warships/project_1164.htm | agree |
| 23 | Kirov 11442 legacy | Kantata-M + MP-407 | RS: MP-503 Kantata-M, MP-407 Start-2 | https://russianships.info/eng/warships/project_1144.htm | agree |
| 24 | Kuznetsov legacy | Kantata-11435 + MP-407; TK-146 on 11436 | RS: "Kantata-11435 ... (Project 11436 - TK-146 Sozvezdie-BR)", "MP-407 Start-2" | https://russianships.info/eng/warships/project_11435.htm | agree |
| 25 | Krivak | MP-401S Start-S, jammer=false | RS: MP-401S Start-S, no jammer listed | https://russianships.info/eng/warships/project_1135.htm | agree |
| 26 | Gren | no ESM/jammer; Prosvet-M KT-308-04 | RS: as file | https://russianships.info/eng/warships/project_11711.htm | agree |
| 27 | Talwar export fit | TK-25E-5, antenna arrays + multimode jammer | NT verbatim | https://www.naval-technology.com/projects/talwarclassfrigate/ | agree |
| 28 | Gepard export_name | TK-25E on 11661E | RS: "TK-25E ESM radar system" on 11661E, and "TK-25" on Dagestan. NT: "ASOR-11661 ECM" (no TK-25E) | https://russianships.info/eng/warships/project_11661.htm ; https://www.naval-technology.com/projects/gepard-class/ | agree via RS; NT does not support it |

## Citation audit

| Source id | Opened | Supports the claim attributed to it? |
|---|---|---|
| foi-r-4625-russian-ew-2018 | yes (PDF text extracted) | Yes. TK-25, MP-405, TK-28, Prosvet-M, KT-308, MP-411, MDM-2, Grach and the doctrine statements all match. |
| wiki-ru-project-20380 | yes | Yes. All 5 KRET figures appear, ref [38] points to KRET, and the infobox says TK-25-2. |
| wiki-ru-admiral-gorshkov-frigate | yes | Yes (5P-28 trials, Aug 2016). Small date mismatch: 3 Aug in the text, 7 Aug on the TASS citation. |
| wiki-ru-project-22350 | yes | Partially. It gives 5P-28 only; TK-28 and Prosvet-M come from other sources. Acceptable because the fit cites several sources. |
| wiki-ru-project-11540 | yes | Yes. |
| wiki-ru-project-22800 | yes | Yes ("комплекс радиотехнического подавления МП-405-1"). |
| wiki-ru-project-21631 | yes | Says TK-25-2, but the infobox line is itself uncited. |
| navaltech-talwar | yes | Yes. |
| navaltech-steregushchy | yes | Yes. |
| navaltech-gepard | yes | **No.** The page says "ASOR-11661 ECM" and never mentions TK-25E. |
| forecastintl-project-956 | yes (PDF text extracted) | Yes. |
| russianships-project-20380 / 22350 / 11356 / 22800 / 11540 / 1155 / 1144 / 1164 / 11435 / 956 / 1135 / 11711 / 21631 / 11661 | yes (all 14) | Yes. Each matches the per-platform claim attributed to it. |
| wiki-en-steregushchiy / gremyashchiy / karakurt | yes | Yes. |

29 citations audited, 1 failed (navaltech-gepard). Not opened: wiki-en-udaloy, wiki-en-slava, wiki-en-grigorovich, wiki-en-gorshkov-class, wiki-en-talwar, wiki-ru-project-1155, wiki-ru-project-956.

## Calibration

- All numeric datums are low confidence. That is correct: each is a single manufacturer claim relayed through Wikipedia (reliability C), and the primary page was not opened.
- `estimate=false` on the KRET figures is defensible because they are declared manufacturer claims, not analyst estimates.
- `estimate=true` on `ioc_year` is correct.
- Leaving `range_km` and `frequency_coverage_ghz` null is the right call: I could not find a reliable public figure either.
- `quoted_band_mhz` stores `value: 2000` alongside `min 64 / max 2000`. A single "value" means little for a band, so a consumer could misread it as a 2 GHz operating point. The note does warn against using it.

## Findings

1. **F1 (major) - RU_FSG_BUYANM carried_by / per_platform_fit.** `jammer: true` and inclusion in `carried_by` rest only on an uncited Russian Wikipedia infobox line ("РЭБ ТК-25-2"), which the article text never mentions. RussianShips.info lists no ESM or jamming set for 21631, only PK-10 Smely. A simulation would give a 950-tonne Buyan-M an active jammer with up to 4 channels on no real evidence.
   Correction: drop RU_FSG_BUYANM from `carried_by`, or set `jammer` to null/"unverified". Evidence: https://russianships.info/eng/warships/project_21631.htm ; https://ru.wikipedia.org/wiki/Малые_ракетные_корабли_проекта_21631

2. **F2 (minor) - ioc_year.** The value 2003 is the commissioning date of the export TK-25E-5 on India's Talwar class. The earliest Russian Navy TK-25 ship is Steregushchiy, commissioned 14 Nov 2007 (the article table says 28 Feb 2008).
   Correction: for a Russian Navy database, value ~2007/2008 for domestic TK-25, keeping 2003 as the export date in the note. Evidence: https://en.wikipedia.org/wiki/Steregushchiy-class_corvette

3. **F3 (minor) - RU_FSG_KARAKURT jammer=true.** The variants_note records the sources' disagreement (RussianShips calls MP-405-1 an ESM radar system; Russian Wikipedia calls it a suppression complex). The per-platform row, however, states `jammer: true` with no confidence flag, unlike the Buyan-M row.
   Correction: add `confidence: "low"` and a note to the Karakurt row. Evidence: https://russianships.info/eng/warships/project_22800.htm

4. **F4 (minor) - RU_FFG_NEUSTRASHIMY fit possibly stale.** Russian Wikipedia says Neustrashimy was in dock refit from 2014 and returned to the Baltic Fleet on 18 Apr 2023 after repair and modernisation. Whether it still carries MP-405 or received TK-25 is not stated; the "keeps MP-405" claim in the notes predates that refit.
   Correction: flag it as unverified after the 2023 refit. Evidence: https://ru.wikipedia.org/wiki/Сторожевые_корабли_проекта_11540

5. **F5 (minor) - RU_CGN_KIROV_MOD in carried_by while status is "operational".** As of June 2026 Admiral Nakhimov was still on final sea trials, with no confirmed return to service.
   Correction: note that the fit is installed but the platform is not yet in service. Evidence: https://en.wikipedia.org/wiki/Russian_battlecruiser_Admiral_Nakhimov

6. **F6 (minor) - Citation: navaltech-gepard.** Cited in support of the Gepard/TK-25E export naming, but the page names "ASOR-11661 ECM" and never mentions TK-25E. RussianShips.info does support TK-25E on 11661E, and also lists TK-25 on the Russian ship Dagestan.
   Correction: cite russianships-project-11661 for the TK-25E claim and record ASOR-11661 as Naval Technology's designation. Evidence: https://www.naval-technology.com/projects/gepard-class/ ; https://russianships.info/eng/warships/project_11661.htm

7. **F7 (minor) - quoted_band_mhz structure.** `value: 2000` plus min/max for a frequency band invites misuse.
   Correction: set value to null and keep 64/2000 only as min/max plus the existing note, or move it into the note entirely. Evidence: https://ru.wikipedia.org/wiki/Корветы_проекта_20380

8. **F8 (minor) - Gremyashchiy decoy fit conflict not recorded.** associated_systems puts Prosvet-M (KT-308) on Project 20385, matching RussianShips. English Wikipedia instead gives 4 x PK-10 for the class, and that conflict is not mentioned.
   Evidence: https://en.wikipedia.org/wiki/Gremyashchiy-class_corvette ; https://russianships.info/eng/warships/project_20380.htm

9. **F9 (minor) - Date wording.** The 2016 Gorshkov EW-trials date is given as 3 August, but the cited TASS article is dated 7 August 2016.
   Evidence: https://ru.wikipedia.org/wiki/Адмирал_флота_Советского_Союза_Горшков_(фрегат)

## Confirmed
- All five KRET-derived TK-25E figures as relayed (256 / 1000 / 4 / 3x / 64-2000 MHz).
- The FOI narrative.
- TK-28 + Prosvet-M on Gorshkov.
- 5P-28-11442M on Nakhimov.
- TK-25-2 + Sirius on Shaposhnikov.
- The ASOR-11356 / TK-25 on Grigorovich.
- MP-405 / TK-25 split in Project 11540.
- Every legacy-suite row (956, 1155, 1164, 11442, 11435, 1135, 11711).
- Forecast International's Krab-13 / Krab-14 split.
- Naval Technology's Talwar and Steregushchy statements.

## Resolution

Applied 2026-12-08. The validator reports 0 errors and 0 warnings. The WebSearch budget ran out during this task, so all checks used WebFetch on the evidence pages.

1. **carried_by / per_platform_fit[RU_FSG_BUYANM] (major): accepted.** Checked both sources. The only mention of TK-25-2 on Russian Wikipedia is in the infobox ("РЭБ ТК-25-2"), with no citation, and the article text never mentions it. RussianShips.info lists only PK-10 Smely for Project 21631. RU_FSG_BUYANM is removed from carried_by. Its per_platform_fit entry is kept with jammer=null, confidence low and an explanatory note.
2. **ioc_year (minor): accepted.** The value is now 2007, based on English Wikipedia: its text says Steregushchiy was commissioned 14 Nov 2007, while its ships table says 28 Feb 2008, and the note records both dates. 2003 stays as the min and is described as the export TK-25E-5 date (Talwar). 2016 stays as the max for TK-28. Added the wiki-en-steregushchiy citation.
3. **per_platform_fit[RU_FSG_KARAKURT].jammer (minor): accepted.** RussianShips.info confirms "MP-405-1 ESM radar system". Added confidence low and a note on the source conflict.
4. **per_platform_fit[RU_FFG_NEUSTRASHIMY] (minor): accepted.** Russian Wikipedia confirms the dock repair from early 2014 and that repair and modernisation finished on 18 Apr 2023. Added confidence low and a note that the post-refit fit is unverified. The "keeps MP-405" wording in the entry notes is softened to match.
5. **carried_by[RU_CGN_KIROV_MOD] (minor): accepted.** English Wikipedia says final sea trials began 1 Jun 2026 and gives no confirmed delivery date. Added a note that the fit is installed but the ship is not yet in service, and added a wiki-en-nakhimov source record. The ship stays in carried_by because the fit is installed.
6. **sources / export_name (navaltech-gepard) (minor): accepted.** Naval Technology's Gepard page names "ASOR-11661 ECM" and never mentions TK-25. RussianShips 11661 lists "TK-25E ESM radar system" for 11661E. export_name now credits TK-25E to RussianShips.info and records ASOR-11661 as Naval Technology's designation. navaltech-gepard stays in the entry sources only for that designation.
7. **quoted_band_mhz (minor): accepted.** value is set to null. min/max stay at 64/2000 and the caveat note is extended.
8. **associated_systems (Prosvet-M on 20385) (minor): accepted.** Both sources confirm the conflict: RussianShips lists Prosvet-M (KT-308) for 20385, while English Wikipedia lists 4 x PK-10 for Gremyashchiy. Both the associated_systems note and the Gremyashchiy fit note now record the disagreement.
9. **ioc_year.note (2016 trials date) (minor): accepted, partly reworded.** Russian Wikipedia's own text says 3 August, while its TASS reference is dated 7 August 2016. I could not open the TASS article itself because the search budget was used up. The note now says "early August 2016" and gives both dates.
