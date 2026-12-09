# Judge report: ru/platforms.submarines.2.json

Judge run 2026-12-08. File generated 2026-12-04. 6 entries: RU_SSBN_BOREI, RU_SSBN_DELTA4, RU_SSK_KILO, RU_SSK_KILO636, RU_SSK_LADA, RU_SSAN_BELGOROD. 140 datums.

**Web access:** WebSearch was used up on its first call (the session's shared budget had run out), so every check below used WebFetch on pages I picked myself: the file's own sources, plus a fresh download of the ONI 2015 PDF and the Nuclear Notebook 2026 Table 1 PDF, which I converted to text with pdftotext.

## Verdict

This is a careful, well-calibrated file. Every simulation-critical figure I re-derived matches at least one reliable source:

- SLBM tube counts (16/16)
- Torpedo tube counts, including 6 on the 955A and 8 on the 955
- Weapon loads (18 torpedoes or 24 mines)
- Displacements, speeds and depths
- Boat counts (8 Borei, 5 Delta IV, 2 Lada)
- Belgorod's Poseidon count of 4–6

The file honestly flags where sources disagree: Belgorod's Poseidon count of 4 vs 6, Lada mines of 24 vs 44, and Kilo 636.3 surfaced speed of 11 vs 17 kn.

The one significant problem is structural. The primary weapon ids of both SSBN entries (`RU_SLBM_BULAVA`, `RU_SLBM_SINEVA`) and the Delta IV sonar id (`RU_SONAR_SKAT_BDRM`) are not in roster.json, so those references resolve to nothing. The rest are minor:

- A few min/max ranges leave out a source value (Delta IV maximum depth, Belgorod beam).
- One or two citations do not carry the figure exactly (ONI gives the Lada "~20 kn", not 21).
- The hull lists are incomplete (two Pacific Fleet Project 877s are missing).
- There is a commissioning-date nuance for K-535.

Score: 8.5/10.

## Validator

`node scripts/navaldb-validate.mjs` reports: 1 file, 6 entries, 140 datums (high 27 / medium 60 / low 53; 49 estimates; 32 null), with 0 errors and 0 warnings. The validator does not check weapon or sensor ids against roster.json (see finding F1).

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| BOREI | status.in_service | 8 | 8 (3×955 + 5×955A) | https://www.armyrecognition.com/news/navy-news/2026/russia-borei-class-nuclear-submarines-2060 ; NN 2026 Table 1 "8/128" https://thebulletin.org/wp-content/uploads/2026/05/rbul_a_2659527_t0001-full.pdf | agree |
| BOREI | building_or_planned | 2 (2–4) | 2 building (Dmitry Donskoy, Knyaz Potemkin), 12 planned in total | https://en.wikipedia.org/wiki/Borei-class_submarine ; armyrecognition (above) | agree |
| BOREI | length_m | 170 (170–170.5) | 170 (ONI, Wiki, AR); 170.5 (Naval Technology) | ONI 2015 PDF https://www.govinfo.gov/content/pkg/GOVPUB-D201-PURL-gpo64244/pdf/GOVPUB-D201-PURL-gpo64244.pdf ; https://www.naval-technology.com/projects/borei-class/ | agree |
| BOREI | displacement_full_t | 24,000 | 24,000 | ONI 2015; Wikipedia; AR | agree |
| BOREI | displacement_surfaced_t | 14,720 | 14,720 | Wikipedia; AR | agree |
| BOREI | submerged_speed_kn | 29 | 29 | ONI 2015; AR; Wikipedia | agree |
| BOREI | test_depth_m | 400 (400–480) | 400 normal operating / 480 maximum | AR | agree |
| BOREI | endurance_days | 90 | 90 | AR | agree |
| BOREI | torpedo_tubes.count | 6 (6–8) | 6 on 955A, 8 on 955, plus 6 external Shlagbaum tubes | Wikipedia; AR | agree |
| BOREI | weapons_capacity | 40 (low, est) | "about 40" | AR | agree |
| BOREI | crew | 107 (107–130) | 107 (ONI, Wiki, AR); 130 (Naval Technology) | as above | agree |
| BOREI | vls.cells / Bulava rounds | 16 | 16 (ONI; NN 128 launchers / 8 boats; CSIS "12 to 16") | ONI; NN Table 1; https://missilethreat.csis.org/missile/ss-n-32-bulava/ | agree |
| BOREI | Bulava warheads (note) | 6 declared, 4 assumed loaded | NN: "6 × 100 (MIRV)", footnote k says 4 per missile assumed loaded | NN Table 1 | agree |
| BOREI | ASW missile (note) | RPK-6 vs RPK-2 disagreement | Naval Technology: "six SS-N-15s" | https://www.naval-technology.com/projects/borei-class/ | agree (disagreement correctly recorded) |
| DELTA4 | status.in_service | 5 | 5 (NN "5/80"; russianforces: "all five Project 667BDRM submarines are in service") | NN Table 1; https://russianforces.org/blog/2026/03/karelia_project_667bdrmdelta_i.shtml | agree |
| DELTA4 | vls.cells / SLBM rounds | 16 | 16 | https://missilethreat.csis.org/missile/ss-n-23/ ; FAS | agree |
| DELTA4 | warheads (note) | 4 × 100 kt; 256 warheads on 4 boats | NN: "4 × 100 (MIRV)", 256, one boat assumed in overhaul | NN Table 1 | agree |
| DELTA4 | displacement full / surfaced | 18,200 / 11,740 (11,740–13,500) | 18,200 / 11,740 (FAS, ru-wiki); 13,500 surfaced (naval-encyclopedia) | https://nuke.fas.org/guide/russia/slbm/667BDRM.htm ; https://naval-encyclopedia.com/cold-war/ussr/delta-iv-class-submarine.php | agree |
| DELTA4 | submerged_speed_kn | 24 (22–24) | 22–24 (FAS); 24 (ru-wiki, naval-encyclopedia) | FAS; ru-wiki | agree |
| DELTA4 | test_depth_m | 400 (320–400) | FAS: 320 operating / 400 maximum; ru-wiki: working 320–400, **maximum 550–650** | FAS; https://ru.wikipedia.org/wiki/Подводные_лодки_проекта_667БДРМ_«Дельфин» | partly agree (finding F4) |
| DELTA4 | torpedo_tubes / capacity | 4 / 12 (12–16) | 4; 12 (ru-wiki), 16 (naval-encyclopedia) | ru-wiki; naval-encyclopedia | agree |
| DELTA4 | crew | 130 (130–140) | 130 (FAS); 40+90 (naval-encyclopedia); 135–140 (ru-wiki) | as above | agree |
| DELTA4 | launch conditions (note) | 55 m depth at 6–7 kn | 55 m at 6–7 kn | FAS | agree |
| KILO (877) | in_service | 6 (4–7, low est) | Naval Review: 877 family 7 on roll (4 deployable, 2 limited, 1 not deployable) | https://www.naval-review.com/resources/briefing-room/russian-navy-submarine-force-in-2026/ | agree within range |
| KILO | length / displacement surfaced | 72.6 / 2,300 | 72.6 / 2,300 | https://www.naval-technology.com/projects/kilo877/ | agree |
| KILO | displacement_full_t | 3,075 (3,040–3,950) | 3,075 (en-wiki), 3,040 (ru-wiki), 3,950 (Naval Technology) | https://en.wikipedia.org/wiki/Kilo-class_submarine ; Naval Technology | agree (navaltech not cited for the max; minor) |
| KILO | speeds | 17 sub / 10 surf | 17 / 10 (Naval Technology); 17–19 sub (ru-wiki); 20 (en-wiki) | as above | agree |
| KILO | range / battery range | 6,000 (6,000–6,500) / 400 | 6,000 at 7 kn, 400 at 3 kn (Naval Technology); 6,500 (ru-wiki) | as above | agree |
| KILO | depth / endurance / crew | 300 / 45 / 52 (52–57) | 300 / 45 / 52 (Naval Technology); crew 57 (ru-wiki) | as above | agree |
| KILO | tubes / torpedoes / mines / MANPADS | 6 / 18 / 24 / 8 | 6 / 18 / 24 / 8 Strela-3 or Igla | Naval Technology | agree |
| KILO | Kalibr on B-187 and B-871 only | stated | ru-wiki infobox "РК «Калибр» на Б-187"; en-wiki says Alrosa's refit enabled Kalibr-PL | https://ru.wikipedia.org/wiki/Подводные_лодки_проекта_877_«Палтус» ; https://en.wikipedia.org/wiki/Russian_submarine_Alrosa | agree |
| KILO636 | in_service | 10 (9–12, est) | 12 on roll: 8 deployable, 3 limited, 1 not deployable (Naval Review); 12 delivered (en-wiki) | Naval Review; en-wiki | agree within range |
| KILO636 | building_or_planned | 4 (low) | 4 named (Petrozavodsk, Mariupol, Kemerovo, Lipetsk) per Militarnyi; en-wiki "up to six more on order" | https://militarnyi.com/en/articles/improved-kilo-class-submarines-an-export-project-that-has-become-a-mainstay-of-the-russian-navy/ ; en-wiki | agree (max of 6 not recorded; minor) |
| KILO636 | length / beam / draft | 73.8 / 9.9 / 6.2 | 73.8 / 9.9 / 6.2 | ONI 2015; Militarnyi | agree |
| KILO636 | displacement_full_t | 3,950 (3,100–3,950) | 3,950 (ONI); "more than 3,900" (TASS); 3,100 (Militarnyi) | ONI; https://tass.com/defense/1712905 ; Militarnyi | agree |
| KILO636 | submerged speed | 20 | 20 | ONI; TASS; Naval Technology https://www.naval-technology.com/projects/kilo/ | agree |
| KILO636 | surfaced speed | 17 (11–17, low) | 17 (Militarnyi, en-wiki); 11 (Naval Technology) | as above | agree (11 is uncited; minor) |
| KILO636 | range / depth / endurance / crew | 7,500 / 300 (240–300) / 45 / 52 | 7,500 / 240 operational, 300 maximum / 45 / 52 | TASS; ONI | agree |
| KILO636 | tubes / torpedoes / mines / MANPADS | 6 / 18 / 24 / 8 | same | Militarnyi; Naval Technology | agree |
| KILO636 | Kalibr rounds | 4 (4–8, low est) | Militarnyi: salvo of up to four 3M14, up to 8 missiles in total; en-wiki: four through two tubes | Militarnyi; en-wiki | agree |
| LADA | in_service | 2 | Kronshtadt (31 Jan 2024), Velikiye Luki (16 Dec 2025); Sankt Peterburg decommissioned 5 Feb 2024 | https://en.wikipedia.org/wiki/Lada-class_submarine ; https://www.janes.com/osint-insights/defence-news/sea/russia-commissions-second-lada-class-submarine ; Naval Review (2 deployable) | agree |
| LADA | building_or_planned | 3 (3–4) | Vologda, Yaroslavl, Maloyaroslavets (27 Aug 2026); United24 says 4 in the pipeline | en-wiki; https://united24media.com/latest-news/after-forcing-lada-into-service-russia-commits-to-two-more-silent-submarines-14345 | agree |
| LADA | length / beam / draft | 72 / 7.1 / 6.5 | 72 / 7.1 / 6.5–6.6 | https://www.armyrecognition.com/military-products/navy/submarines/attack-submarines/project-677-lada-class-submarine ; en-wiki | agree |
| LADA | displacement full / surfaced | 2,700 / 1,765 | 2,650–2,740 / 1,765 (AR); 2,700 / 1,765 (Naval Technology) | AR; https://www.naval-technology.com/projects/project-677-lada-class-project-1650-amur-class-submarines/ | agree |
| LADA | speeds | 21 sub / 10 surf | 21 / 10 (Naval Technology, AR, wiki); ONI "~20" | as above; ONI | agree |
| LADA | range / battery range | 6,500 (6,000–7,500) / 650 | AR: 6,500 at 7 kn snorkel (table 6,000–7,500), 650 at 3 kn on battery. Naval Technology and wiki give "7,500 nm submerged at 3 kn" | AR; Naval Technology; wiki | agree (the file sensibly does not use the implausible 7,500 nm battery figure) |
| LADA | depth / endurance / crew | 300 (250–300) / 45 / 35 (34–36) | 300 maximum, 250 operational / 45 / 35–36 | AR; Naval Technology | agree |
| LADA | tubes / weapons | 6 / 18 (16–18) | 6 / 18 (Naval Technology, AR); 16 (wiki) | as above | agree |
| LADA | mines | 24 (24–44) | 44 in class description, 24 in one Lada-specific source | AR; wiki | agree |
| LADA | No AIP | stated | Naval Technology mentions an AIP system extending submerged endurance; serial boats have none (AR, wiki) | Naval Technology | file correct; Naval Technology's AIP text is stale |
| BELGOROD | Poseidon rounds | 6 (4–6, est) | 6 (Naval Technology, TWZ, Covert Shores, wiki "up to six"); AR Aug 2026: current configuration has four 2P39 launchers | https://www.naval-technology.com/projects/k-329-belgorod-nuclear-powered-submarine-russia/ ; https://www.twz.com/russias-giant-nuclear-torpedo-carrying-submarine-declared-operational ; http://www.hisutton.com/Belgorod-Class-Submarine.html ; https://www.armyrecognition.com/news/navy-news/2026/khabarovsk-nuclear-submarine-poseidon-sea-trials | agree |
| BELGOROD | length_m | 184 | 184 | Naval Technology; AR; wiki | agree |
| BELGOROD | beam_m | 18.2 (15–18.2) | 18.2 (Naval Technology); 15 (AR, en-wiki) | as above; https://en.wikipedia.org/wiki/Russian_submarine_Belgorod_(K-329) | agree (15 is uncited; finding F5) |
| BELGOROD | displacement full / surfaced | 30,000 (24,000–30,000) / 14,700 (14,700–17,000) | 24,000 / >14,700 (Naval Technology); 30,000 (AR); 24,000/30,000 and 14,700/17,000 (wiki) | as above | agree |
| BELGOROD | speed / depth / endurance / crew | 32 / 520 (500–520) / 120 / 110 | ">32 kn" / up to 520 / about 4 months (Naval Technology); 500–520 / 120 / 110 (wiki) | as above | agree |
| BELGOROD | torpedo tubes | 6 (low est) | six 533 mm (Naval Technology only) | Naval Technology | agree |
| BELGOROD | building_or_planned | 0 | Khabarovsk is a separate class (09851; sea trials 17 Aug 2026) | AR Khabarovsk page | agree |

In total I checked 52 figures and 50 agree. The two that disagree are the Delta IV maximum depth (F4) and the Belgorod beam value, which uses one side of a source split without citing the other (F5).

## Citation audit (cited URL opened and checked against the claimed figure)

| Datum | Cited source | Does the page state it? |
|---|---|---|
| BOREI length 170 / displacement 24,000 / speed 29 / crew 107 / 16 Bulava / "reported range of 8,500 km" | oni-russian-navy-2015 | Yes. All are in the DOLGORUKIY Class table and its text. |
| BOREI endurance 90, weapons ~40, depth 400/480, tubes 8/6 | armyrecognition-borei-2060-2026 | Yes |
| BOREI 16 missiles | csis-mt-bulava | Partly. CSIS says "12 to 16", so it supports 16 as the maximum. |
| BOREI / DELTA4 counts and warheads | bulletin-nn-russia-2026-table1 | Yes: "5/80", "8/128", 4 × 100, 256, footnotes i, j, k |
| DELTA4 dimensions, speed, depth, endurance, crew, launch at 55 m / 6–7 kn | fas-667bdrm | Yes |
| DELTA4 in service 5 | russianforces-karelia-2026 | Yes: "all five ... in service" |
| DELTA4 displacement_surfaced max 13,500, crew, test depth | navalencyclopedia-delta4 | Yes |
| KILO 877 length, displacements, speeds, range, depth, crew, 18 / 24 / 8 | navaltech-kilo877 | Yes |
| KILO636 range 7,500, depth 240/300, 45 days, crew 52, ">3,900 t" | tass-6363-series-2023 | Yes |
| KILO636 surfaced 17, 4 / 8 Kalibr, 4 planned | militarnyi-improved-kilo-2026 | Yes |
| KILO636 crew 52 | navaltech-kilo636 | No. This source is not cited for crew (cited for others), and the page gives no crew figure. The page also lists length as "6.3 m", a typo. OK. |
| LADA speed 21 | oni-russian-navy-2015 | Imprecise. ONI says "~20 knots", not 21. It does support the min of 20. Minor. |
| LADA crew 35 | oni / navaltech / AR | Yes |
| LADA range 6,500 / battery 650 | armyrecognition-lada-677 | Yes |
| LADA in service (Kronshtadt commissioning) | janes-lada-kronshtadt-2024 | Yes: 31 Jan 2024 |
| LADA building | united24-lada-two-more-2025 | Yes: Vologda, Yaroslavl and two more |
| BELGOROD 6 Poseidon, 184 m, 18.2 m, >32 kn, 520 m, 6 tubes, about 4 months | navaltech-belgorod | Yes |
| BELGOROD 4 launchers (note), 30,000 t | armyrecognition-khabarovsk-trials-2026 | Yes |
| BELGOROD "nearly 100 feet" lengthening, 6 Poseidon | twz-belgorod-operational-2022 | Yes. TWZ also mentions up to 72 Kalibr/Onix cells, which the file reasonably does not use for Belgorod. |
| BELGOROD payloads (Klavesin, Bester, Harmony, Shelf 335 t, Losharik ~70 m) | hisutton-belgorod | Yes |
| KILO Kalibr on Alrosa | wiki-alrosa | Yes: "enabling it to carry Kalibr-PL cruise missiles" |
| BOREI / KILO / LADA / BELGOROD Wikipedia specs | wiki-* | Yes |

I audited 22 citations. One failed outright or was imprecise (ONI "~20 kn" cited for Lada 21 kn), and two were partial (CSIS "12 to 16"; Naval Technology Kilo 636 has no crew figure but is not cited for crew). No citation was fabricated.

## Findings

**F1 (major): weapon and sensor ids that are not in the canonical roster.**
- `RU_SLBM_BULAVA` (Borei armament[0] and vls.compatible) and `RU_SLBM_SINEVA` (Delta IV armament[0] and vls.compatible) do not appear in /Users/tje/newwarship/data/navaldb/roster.json.
- No RU weapons file defines them either.
- `RU_SONAR_SKAT_BDRM` (Delta IV sensors) is also missing from the roster. The file does admit this one is "coined".

As things stand, the main armament of both SSBN classes resolves to nothing in the simulation. The validator does not catch this.

Fix: add roster ids and weapon entries for RSM-56 Bulava and R-29RMU2 Sineva / Layner. Use these figures:
- Bulava: range 8,300 km (CSIS, https://missilethreat.csis.org/missile/ss-n-32-bulava/), or 8,500 km (ONI 2015)
- Sineva: 8,300 km (CSIS, https://missilethreat.csis.org/missile/ss-n-23/)
- Warheads, both missiles: 4 × 100 kt assumed loaded (NN 2026 Table 1)

Alternatively, map these slots to whatever ids the roster intends to use.

**F2 (minor): Kilo 877 hull list incomplete.** en-wiki lists two more Pacific Fleet Project 877s that the hull_names omit, both of unclear status but not reported decommissioned:
- Nurlat (B-394)
- Ust'-Kamchatsk (B-464)

The in_service range of 4–7 is still compatible with Naval Review's 7 on roll. Source: https://en.wikipedia.org/wiki/Kilo-class_submarine

**F3 (minor): Borei K-535 commissioning date.** The file gives 2013-01-10, which is the flag-raising date. en-wiki gives commissioning as 29 Dec 2012. Record both in a note. Source: https://en.wikipedia.org/wiki/Borei-class_submarine

**F4 (minor): Delta IV test_depth range.** The file's min/max of 320–400 m hides a source disagreement:
- ru-wiki gives working depth 320–400 m and maximum depth 550–650 m.
- FAS gives 400 m as the maximum.

Either set max to 650 with a note, or state in the note that ru-wiki's figure is discounted. Source: https://ru.wikipedia.org/wiki/Подводные_лодки_проекта_667БДРМ_«Дельфин»

**F5 (minor): Belgorod beam.** The value is 18.2 m (the Oscar II beam) with min 15, but only navaltech-belgorod is cited. The 15 m figure comes from AR (Aug 2026) and en-wiki and should be cited. Both of those sources favour 15 m. Sources: https://www.armyrecognition.com/news/navy-news/2026/khabarovsk-nuclear-submarine-poseidon-sea-trials ; https://en.wikipedia.org/wiki/Russian_submarine_Belgorod_(K-329)

**F6 (minor): Lada submerged speed citation.** ONI 2015 says "~20 knots", not 21. Keep ONI as support for the min of 20 only, or drop it from this datum. Source: ONI 2015 PDF (govinfo link above).

**F7 (minor): Kilo 636.3 building_or_planned.** The file gives 4 (Militarnyi). en-wiki reports "up to six more on order". Add max 6. Source: https://en.wikipedia.org/wiki/Kilo-class_submarine

**F8 (minor): uncited range endpoints.**
- Kilo 636.3 surfaced_speed min of 11 kn: comes from Naval Technology (https://www.naval-technology.com/projects/kilo/), which is not cited on that datum.
- Kilo 877 displacement_full max of 3,950: comes from https://www.naval-technology.com/projects/kilo877/, which is not cited on that datum.

Add both sources.

**Confirmed and worth keeping:**
- 955A has 6 tubes and the 955 has 8.
- Both SSBN classes have 16 SLBM tubes.
- Delta IV count is 5, with Karelia back in March 2026.
- Lada boat statuses and the "no AIP" statement are correct; Naval Technology's AIP text is stale.
- The Belgorod 4-vs-6 Poseidon disagreement is correctly recorded.
- Kalibr on the 877 is limited to B-187 and B-871.
- The Kilo 636.3 Kalibr load of about 4 (max 8) is supported.

## Resolution

Fix pass on 2026-12-08. No earlier partial fix was present in the file. Web research used WebFetch on en-wiki Kilo, Borei, Belgorod and Oscar pages, ru-wiki 667BDRM, Army Recognition (Khabarovsk), Naval Technology (Kilo 636, Kilo 877) and Covert Shores. After the pass, the validator reports 0 errors and 0 warnings.

- **F1: rejected for this file (out of scope).** The fix pass may change only this platform file, so it cannot add roster.json ids or a weapons entry. SCHEMA.md §7 lets a file coin ids for things the roster does not name, as long as they follow the roster pattern. `RU_SLBM_BULAVA` and `RU_SLBM_SINEVA` now say in their armament notes that they are coined and that a roster id and weapon entry still need adding. The `RU_SONAR_SKAT_BDRM` note already said this. **Follow-up needed:** add Bulava and Sineva/Layner to the roster and to an RU weapons file, using the judge's CSIS, ONI and NN figures.
- **F2: accepted.** Added Nurlat (B-394) and Ust'-Kamchatsk (B-464), Pacific Fleet, to the hull list with status "unclear; last listed active 2018", per en-wiki. Their commissioning dates are left null because no source opened gives them. The in_service note explains why the two boats are not counted, so the value stays 6 (range 4–7).
- **F3: accepted.** Added a note to the K-535 hull: en-wiki's table gives commissioning as 29 Dec 2012, and the boat joined the Navy (flag-raising) on 10 Jan 2013. The 10 Jan 2013 date is kept.
- **F4: recorded as range.** I confirmed ru-wiki gives a working depth of 320–400 m and a maximum of 550–650 m. Max raised to 650 and wiki-ru-667bdrm cited. Value stays at 400 m (FAS), and confidence drops to low.
- **F5: recorded as range; the judge's preferred value is rejected.** AR (Aug 2026) and en-wiki both say 15 m, and both are now cited. The 18.2 m value is kept for two reasons:
  - en-wiki says Belgorod was completed from the incomplete Project 949A (Oscar II) hull, and gives the Oscar II beam as 18.2 m. A source record (wiki-oscar) was added for this.
  - A lengthened Oscar II hull would not be narrower.
  The range is still 15–18.2 m and confidence stays low.
- **F6: accepted.** The note now says ONI's "~20 knots" supports only the 20 kn minimum. The value stays 21 kn (Naval Technology, AR).
- **F7: accepted.** I confirmed en-wiki says "Up to six additional Project 636.3 ... first three ordered in 2023". Added max 6, cited wiki-kilo, and extended the note.
- **F8: accepted.** I confirmed Naval Technology gives 11 kn surfaced for the 636 and 3,950 t submerged for the 877EKM. I added navaltech-kilo636 to the 636.3 surfaced-speed datum and navaltech-kilo877 to the 877 displacement_full datum.
