# Judge report: ru/weapons.asw.1.json (Russian torpedoes and ASW missiles)

Judge date: 2026-12-08. Validator: `1 file(s), 12 entries, 125 datums (high 21 / medium 59 / low 45; 23 estimates; 14 null) - 0 error(s), 0 warning(s)`.

Web access: yes. WebFetch worked throughout. The shared WebSearch budget ran out on the first search, so every check below used WebFetch on pages I picked myself: cited pages and independent pages such as RussianShips.info class pages and the Wikipedia articles.

## Verdict

This is a careful, well-hedged file. Every performance figure I re-derived, about 55 datums across all 12 entries, matches what the public sources actually print: range, speed, depth, warhead, mass, length and IOC year. Source disagreements are recorded as min/max with notes instead of being hidden. The status calls are defensible, and most are argued in the notes: 65-76 retired, Shkval/TEST-71/Vodopad/Veter/Vyuga limited service. No entry describes a non-existent or misidentified system.

The real weakness is the `carried_by` lists. Several platform fits were copied from sibling platform entries rather than shown by any page the researcher opened, and the notes admit this:
- USET-80 on Borei, Lada and Victor III.
- UGST on Kilo 636.3 and Lada.

RussianShips.info contradicts at least two of these. Its Borei list is SAET-60M, UGST and Vodopad, with no USET-80. Its Kilo/636 list has no UGST. A simulation reads `carried_by` directly, so these fits matter more than the caveats in the notes. There are also two smaller fit inconsistencies (Veter/Sierra I and Vyuga/Akula), one inflated range envelope (Vodopad max 120 km), and a few calibration nits.

Score: 8/10 as found.

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| RU_TORP_5365 | range_km | 19 (18-22) | 19,000 m / 45 kn (53-65K); ru-wiki family up to 22 km | http://www.navweaps.com/Weapons/WTRussian_post-WWII.php ; https://ru.wikipedia.org/wiki/53-65К | agree |
| RU_TORP_5365 | speed_kn | 45 | 45 kn | NavWeaps (above) | agree |
| RU_TORP_5365 | warhead_kg | 300 (300-307.6) | 300 kg (NavWeaps); 307.6 kg (ru-wiki, base 53-65) | NavWeaps; ru-wiki | agree |
| RU_TORP_5365 | launch_weight_kg / length_m | 2070 / 7.2 (max 7.945) | 2,070-2,100 kg / 7.2 m; ru-wiki 2,070 kg / 7.945 m | NavWeaps; ru-wiki | agree |
| RU_TORP_5365 | max_depth_m | 14 (4-14) | running depth 4-14 m | https://ru.wikipedia.org/wiki/53-65К | agree |
| RU_TORP_USET80 | range_km | 18 (18-20) | 18 km at 43 kn (ru-wiki); ~20,000 m (NavWeaps) | https://ru.wikipedia.org/wiki/УСЭТ-80 ; NavWeaps | agree |
| RU_TORP_USET80 | speed_kn | 45 (40-50) | 45 kn; NavWeaps 40-50 kn | ru-wiki; NavWeaps | agree |
| RU_TORP_USET80 | max_depth_m | 1000 (400-1000) | 1,000 m (ru-wiki); >400 m (NavWeaps) | same | agree |
| RU_TORP_USET80 | warhead / weight / length | 300 (200-300) / 2000 / 7.9 | 200-300 kg / 2,000 kg / 7.9 m | ru-wiki; NavWeaps | agree |
| RU_TORP_USET80 | carried_by (Borei) | includes RU_SSBN_BOREI | Borei: "12 SAET-60M, UGST, RPK-6 Vodopad-PL"; no USET-80 | http://russianships.info/eng/submarines/project_955.htm | disagree |
| RU_TORP_UGST | range_km | 50 (40-60) | 50 km infobox, 60 km text, 40 km export (ru-wiki); 40 km (NavWeaps); 50 km (TASS) | https://ru.wikipedia.org/wiki/Физик_(торпеда) ; https://tass.com/defense/883900 ; NavWeaps | agree |
| RU_TORP_UGST | speed_kn | 50 (50-65) | 50 kn infobox, 65 kn text; TASS "over 50 knots" | same | agree |
| RU_TORP_UGST | max_depth / launch_depth | 500 / 400 | 500 m / 400 m | ru-wiki; NavWeaps (500 m); TASS (400 m launch) | agree |
| RU_TORP_UGST | warhead_kg | 300 (200-300) | 300 kg (ru-wiki); 200 kg (NavWeaps) | same | agree (low confidence correct) |
| RU_TORP_UGST | launch_weight / length | 2200 (1800-2200) / 7.2 (6.1-7.2) | 2,200 kg (export 1,800) / 7.2 m (export 6.1) | ru-wiki; NavWeaps | agree |
| RU_TORP_UGST | carried_by (Kilo 636) | includes RU_SSK_KILO636 | 636/636.3 list: 53-65K, 53-56B/BA, SET-53M, TEST-71M, USET-80; no UGST | http://russianships.info/eng/submarines/project_877.htm | disagree (unsupported) |
| RU_TORP_6576 | range_km | 50 (50-100) | 50 km at 50 kn; 100 km at 30-35 kn; RIA max 100 km | https://en.wikipedia.org/wiki/Type_65_torpedo ; https://ru.wikipedia.org/wiki/65-76 ; https://ria.ru/arms/20180325/1517217656.html | agree |
| RU_TORP_6576 | speed_kn | 50 (30-50) | 50 kn max (RIA, NavWeaps) | same | agree |
| RU_TORP_6576 | warhead / weight / length | 450 (450-557) / 4500 (4000-4750) / 11 (11-11.3) | 450/557 kg; 4,450-4,750 kg; 11-11.3 m | en-wiki; ru-wiki; NavWeaps | agree |
| RU_TORP_6576 | launch_depth_m | 480 | up to 480 m | ru-wiki | agree |
| RU_TORP_6576 | status | retired | ru-wiki: withdrawn after the Kursk commission (whole Kit family) | https://ru.wikipedia.org/wiki/65-76 | agree |
| RU_TORP_TEST71 | range / speed | 15 (15-25) / 40 (24-40) | NavWeaps 15 km/40 kn and 25 km/35 kn; ru-wiki 15 km at 24 kn, speeds 35/24 kn | NavWeaps; https://ru.wikipedia.org/wiki/ТЭСТ-71 | agree (envelope) |
| RU_TORP_TEST71 | warhead / weight / length / depth | 205 / 1750 (1750-1820) / 7.9 / 400 | 205 kg / 1,750 kg (MKE 1,820) / 7.9 m / ~400 m | same | agree |
| RU_TORP_TEST71 | status | limited service | ru-wiki infobox: "Снята с вооружения" (withdrawn); RussianShips still lists TEST-71M on Akula/Sierra/Kilo | ru-wiki; russianships 877/945/971 pages | judgement call, disclosed |
| RU_TORP_SHKVAL | speed_kn | 200 (200-250) | "in excess of 200 knots"; some reports >250 | https://en.wikipedia.org/wiki/VA-111_Shkval ; Army Recognition (below) | agree |
| RU_TORP_SHKVAL | range_km | 13 (7-15) | 13 km (Army Recognition; ru-wiki infobox); 7 km original, 11-15 km Shkval 2 (en-wiki) | https://www.armyrecognition.com/archives/archives-naval-defense/naval-defense-2017/russia-developing-khishchnik-high-speed-torpedo-to-replace-va-111-shkval-supercavitating-torpedo | agree |
| RU_TORP_SHKVAL | warhead_kg | 210 (210-700) | 210 kg (both wikis); ~250 kg (Army Rec.); 700 kg (NavWeaps) | same | agree |
| RU_TORP_SHKVAL | weight / length / launch depth / run depth / yield | 2700 / 8.2 / 30 / 6 / 150 kt | 2,700 kg / 8.2 m / 30 m / ~6 m / 150 kt | Army Recognition; ru-wiki | agree |
| RU_TORP_PAKETNK | range_km (MTT) | 20 (10-20) | up to 20 km (ru-wiki); ~10 nmi (Army Rec.) | https://ru.wikipedia.org/wiki/Пакет-НК ; https://www.armyrecognition.com/archives/archives-naval-defense/naval-defense-2015/live-paket-nk-torpedo-launched-from-russian-navy-corvette-boiky-during-asw-exercise | agree |
| RU_TORP_PAKETNK | speed / depth / warhead | 50 (30-50) / 600 / 60 (60-70) | 30-50 kn; 600 m; 60 kg HE (ru-wiki), 70 kg TNT eq. (Army Rec.) | same | agree |
| RU_TORP_PAKETNK | launch_weight / length | 385 / 3.2 | ~385 kg / ~3.2 m | Army Recognition 2015 | agree |
| RU_TORP_PAKETNK | anti_torpedo range / depth / warhead | 1.4 km / 800 m / 80 kg | 1,400 m / 800 m / 80 kg | ru-wiki | agree |
| RU_TORP_PAKETNK | ioc_year | 2008 | adopted 2008 | ru-wiki | agree |
| RU_TORP_PAKETNK | carried_by (Kirov mod) | RU_CGN_KIROV_MOD "not independently confirmed" | Admiral Nakhimov 11442M: "324 mm Paket-NK torpedo defense system" | http://russianships.info/eng/warships/project_1144.htm | agree (now confirmed) |
| RU_TORP_APR3 | speed_kn | 65 (56-70) | up to 120 km/h (=65 kn) APR-3E, 130 km/h APR-3ME; en-wiki infobox 56 kn | https://en.missilery.info/missile/apr3 ; https://en.wikipedia.org/wiki/APR-3E_torpedo | agree |
| RU_TORP_APR3 | max_depth_m | 800 | up to 800 m (Missilery; NavWeaps; en-wiki text) | same | agree |
| RU_TORP_APR3 | warhead / weight / length / dia | 74 / 525 (450-525) / 3.685 (3.2-3.685) / 350 | 74 kg; 525 kg (ME 475; NavWeaps 450); 3.6-3.685 m (ME 3.2); 350 mm | same; NavWeaps | agree |
| RU_TORP_APR3 | range_km | 3 (2-3) | en-wiki 3 km; Missilery 2,000 m is the acoustic response radius, not a run range | same | agree (note handles this) |
| RU_TORP_UMGT1 | range / speed / depth / warhead / weight / length | 8 / 41 / 500 / 60 / 700 / 3.8 | 8,000 m / 41 kn / 500 m / 60 kg / 698 kg / 3.8 m | NavWeaps; ru-wiki Vodopad (8 km, 41 kn, 500 m) | agree |
| RU_ASW_RPK6 | range_km | 50 (max 120) | "до 50 км" (ru-wiki); Naval Technology 120 km for Vodopad-NK | https://ru.wikipedia.org/wiki/Водопад_(ракетный_комплекс) ; https://www.naval-technology.com/projects/neustrashimy/ | value agrees; max 120 inflated (see findings) |
| RU_ASW_RPK6 | nuclear_yield_kt / ioc | 200 / 1981 | 84R "до 200 кт"; adopted 1981 | ru-wiki; https://en.wikipedia.org/wiki/RPK-6_Vodopad/RPK-7_Veter | agree |
| RU_ASW_RPK6 | carried_by (Borei, Kirov) | included | Borei "RPK-6 Vododad-PL (83R, 84R)"; Yuri Andropov/Pyotr Velikiy "10x1 RPK-6 Vodopad-NK" | russianships pr955 and 1144 pages | agree |
| RU_ASW_RPK7 | range_km | 100 (100-120) | "до 100 км" (ru-wiki); 100 km (en-wiki; Naval Technology Akula) | https://ru.wikipedia.org/wiki/Ветер_(ракетный_комплекс) ; en-wiki; https://www.naval-technology.com/projects/akula/ | agree |
| RU_ASW_RPK7 | length / launch depth / ioc | 11 / 100 / 1984 | 11,000 mm / up to 100 m / 1984 | ru-wiki | agree |
| RU_ASW_RPK7 | carried_by (Sierra) | omits RU_SSN_SIERRA | Project 945: "URPK-7 Veter (86R, 88R)" on 650 mm tubes (not on 945A) | http://russianships.info/eng/submarines/project_945.htm | disagree (omission) |
| RU_ASW_RPK2 | range_km | 42 (35-45) | 10-42 km (ru-wiki); 45 km (Naval Technology) | https://ru.wikipedia.org/wiki/Вьюга_(ракетный_комплекс) ; Naval Tech Akula | agree |
| RU_ASW_RPK2 | weight / length / ioc | 2445 / 8.14 / 1969 | 2,445 kg / 8,140 mm / 4 Aug 1969 | ru-wiki | agree |
| RU_ASW_RPK2 | carried_by | Victor III, Oscar | ru-wiki carriers: 705, 671V, 671RT, 671RTM(K), 971, 661 (no 949) | ru-wiki | partial (Akula omitted; Oscar supported only by CNS/NTI) |

## Citation audit

| Datum | Cited source | Opened? | Supports the figure? |
|---|---|---|---|
| 5365 range/speed/warhead/weight/length | navweaps-ru-torp-postwwii | yes | yes |
| 5365 max_depth 4-14 m, warhead max 307.6, length max 7.945 | wiki-ru-53-65 | yes | yes (figures are for the base 53-65; the page says the K matches the M's parameters) |
| USET-80 range 18 km at 43 kn, 1,000 m, silver-magnesium battery | wiki-ru-uset80 | yes | yes |
| UGST range / speed / depths / warhead 300 kg | wiki-ru-ugst | yes | yes |
| UGST range 50 km, launch depth 400 m, "replace the obsolete USET-80" | tass-futlyar-2016 | yes | yes |
| 65-76 status retired (Kursk withdrawal) | wiki-ru-65-76 | yes | yes |
| 65-76 range 100 km / speed 50 kn | ria-kit-2018 | yes | yes |
| TEST-71 figures | wiki-ru-test71 | yes | yes (base TEST-71 only, as the note says) |
| Shkval range 13 km, 150 kt, launch/run depth, "removed from the inventory" | armyrec-khishchnik-2017 | yes | yes |
| Shkval speed / warhead 210 kg | wiki-va111-shkval | yes | yes |
| Paket MTT weight 385 kg, length 3.2 m, ~10 nmi | armyrec-paket-boiky-2015 | yes | yes |
| Paket MTT 20 km / 600 m / 60 kg; M-15 1.4 km / 800 m / 80 kg | wiki-ru-paketnk | yes | yes |
| APR-3 120 km/h, 800 m, 74 kg, 525 kg | missilery-apr3 | yes | yes |
| APR-3 range 3 km, 540 m infobox conflict, 100 m water depth | wiki-apr3e | yes | yes |
| Vodopad range 50 km, 200 kt, 1981 | wiki-ru-vodopad | yes | yes |
| Vodopad range 50 km | wiki-rpk6-rpk7 | yes | **no**: the page gives no Vodopad range, only Veter's 100 km. The note frames it as "consistent", which is inference, not support |
| Vodopad-NK 120 km | navaltech-neustrashimy | yes | yes (the page says it), but the figure is very likely wrong |
| Veter 100 km, 11 m, 100 m launch depth | wiki-ru-veter | yes | yes |
| Vyuga 10-42 km, 2,445 kg, 8.14 m, 1969 | wiki-ru-vyuga | yes | yes |
| SS-N-15 45 km / 200 kt; SS-N-16 100 km | navaltech-akula | yes | yes |
| Borei weapon list | russianships-pr955 | yes | supports UGST and Vodopad; **does not** support USET-80 (cited for USET-80 only implicitly through carried_by) |
| Akula weapon list (USET-80, TEST-71M, Shkval, Vodopad, Veter, 53-65K) | russianships-pr971 | yes | yes; it lists 65-73/65-75, not 65-76, as the note says |

Audited: 22 citations. Failed: 1 outright (wiki-rpk6-rpk7 for the Vodopad range). The Borei/USET-80 and Kilo/UGST fits are uncited rather than mis-cited.

## Findings

1. **major - RU_TORP_USET80.carried_by**: the list includes RU_SSBN_BOREI, RU_SSK_LADA and RU_SSN_VICTOR3 without page support. The notes admit they were copied from sibling entries. RussianShips.info lists Borei 533 mm weapons as "12 SAET-60M, UGST, RPK-6 Vodopad-PL" with no USET-80 (http://russianships.info/eng/submarines/project_955.htm). Correction: remove RU_SSBN_BOREI, or mark the fit as an assumption in the platform entry. Keep Lada and Victor III only if a source is found.
2. **major - RU_TORP_UGST.carried_by**: the list includes RU_SSK_KILO636 and RU_SSK_LADA, which the notes say were "not independently confirmed". RussianShips.info's Project 636/636.3 list has no UGST (53-65K, 53-56B/BA, SET-53M, TEST-71M, USET-80) (http://russianships.info/eng/submarines/project_877.htm). Correction: remove both from carried_by, or add a platform-level low-confidence flag and a source. As it stands, the simulation gives every 636.3 a 50 km wire-guided heavyweight.
3. **minor - RU_ASW_RPK6.range_km**: max is 120 km, taken from Naval Technology. The file's own note calls this the Veter figure misapplied, yet it still widens the envelope by 140%. Correction: set max 50 (or null) and keep the Naval Technology figure in the note only. Also, wiki-rpk6-rpk7 is cited but gives no Vodopad range (https://en.wikipedia.org/wiki/RPK-6_Vodopad/RPK-7_Veter), so drop it from this datum's sources.
4. **minor - RU_ASW_RPK7.carried_by**: RU_SSN_SIERRA is missing, although the entry's own notes say Sierra I has Veter. RussianShips.info confirms Veter on Project 945 (not 945A) (http://russianships.info/eng/submarines/project_945.htm). Correction: add RU_SSN_SIERRA with a note that only the 945 hull has it.
5. **minor - RU_ASW_RPK2.carried_by**: Russian Wikipedia names Project 971 among the Vyuga carriers, but not Project 949 (https://ru.wikipedia.org/wiki/Вьюга_(ракетный_комплекс)). RU_SSN_AKULA is omitted, while Oscar is included on the strength of a CNS sheet that uses the generic "SS-N-15" label, which the file's own note says usually means Vodopad. Correction: replace RU_SSGN_OSCAR with RU_SSN_AKULA, or carry both with a note.
6. **minor - RU_TORP_PAKETNK notes**: the note says RU_CGN_KIROV_MOD "not independently confirmed". RussianShips.info lists a "324 mm Paket-NK torpedo defense system" for Admiral Nakhimov (11442M) (http://russianships.info/eng/warships/project_1144.htm). Correction: cite russianships-project-1144 and remove the caveat.
7. **minor - RU_TORP_TEST71.status**: "limited service" goes against the Russian Wikipedia infobox, which says "Снята с вооружения" (https://ru.wikipedia.org/wiki/ТЭСТ-71). The judgement is disclosed, and RussianShips still lists TEST-71M on Akula, Sierra and Kilo, so this is acceptable. The datum-level range pairing, though, is a mix: ru-wiki ties 15 km to 24 kn, NavWeaps ties it to 40 kn. Correction: note that ru-wiki's 15 km is at 24 kn, so 15 km at 40 kn is NavWeaps-only.
8. **minor - RU_TORP_6576.speed_kn / range_km confidence "high"**: the figures agree across sources, but the weapon is retired, and its min/max mix two speed settings. "High" is technically allowed by SCHEMA ("2+ independent sources agree"). No change required. Consider "medium" for speed because of ru-wiki's unsourced claim of up to 70 kn.

No critical findings. All performance figures I checked fall within the stated value/min/max and are supported by the pages cited.

## Resolution

Fix pass 2026-12-08. No earlier fix pass had touched this file. WebSearch and WebFetch both worked. Validator after fixes: `1 file(s), 12 entries, 125 datums (high 20 / medium 60 / low 45; 23 estimates; 14 null) - 0 error(s), 0 warning(s)`.

1. **RU_TORP_USET80.carried_by - accepted, in part.** I reopened RussianShips.info. Project 955 lists "12 SAET-60M, UGST, RPK-6 Vododad-PL" with no USET-80. Project 671RTM lists 53-65K, SET-65, Shkval, Vodopad and Vyuga with no USET-80. I found no other source for either fit, so I removed RU_SSBN_BOREI and RU_SSN_VICTOR3. I kept RU_SSK_LADA: an Admiralty Shipyards trials report (www1.ru, 2024-07-01) names "UGST Fizik, UGST-M Fizik-2 and USET-80K torpedoes" among the weapons tested on Velikiye Luki. Militarnyi (2026) supports USET-80K on 636.3. I added both sources and rewrote the carriage note.
2. **RU_TORP_UGST.carried_by - rejected, with sources added.** The RussianShips.info Project 877/636 page has no separate torpedo list for 06363, so leaving UGST out there is not evidence of absence. Two sources found now support both fits. Militarnyi (2026) on the Improved Kilo boats built for the Russian Navy says they carry "heavy torpedoes of the UGST, 53-65, and USET-80K types". The Admiralty Shipyards / www1.ru 2024 report has UGST and UGST-M tested on Lada Velikiye Luki. I kept RU_SSK_KILO636 and RU_SSK_LADA and cited both sources. The note now says the 636.3 fit rests on one secondary source and should be read as a partial load.
3. **RU_ASW_RPK6.range_km - accepted.** I removed the min/max envelope (50-120), so the range is now a single 50 km value. I dropped navaltech-neustrashimy and wiki-rpk6-rpk7 from this datum's sources; neither supports 50 km. The Naval Technology 120 km figure is mentioned only in the note, as a probable Veter mix-up. The entry-level source list is unchanged because other datums still cite those sources.
4. **RU_ASW_RPK7.carried_by - accepted.** I added RU_SSN_SIERRA. RussianShips.info lists Project 945 with 4 x 650 mm tubes and "URPK-7 Veter (86R, 88R)", and says the 650 mm tubes are not on 945A. The note now states this applies only to the 945 hulls.
5. **RU_ASW_RPK2.carried_by - accepted (carry both).** Russian Wikipedia's list of equipped projects includes 971 "Shchuka-B" and does not include 949. I added RU_SSN_AKULA. I kept RU_SSGN_OSCAR at low confidence, with a note that its only support is the CNS/NTI generic "SS-N-15" label. I also added wiki-ru-vyuga to the entry's sources.
6. **RU_TORP_PAKETNK notes - accepted.** RussianShips.info Project 1144 lists a "324 mm Paket-NK torpedo defense system" for Admiral Nakhimov (11442M). I removed the caveat and added russianships-project-1144 to the entry's sources.
7. **RU_TORP_TEST71 - accepted (note only).** Russian Wikipedia gives "15 km at 24 kn"; the 800 m at 35 kn figure is the homing-head radius. The range note now says that 15 km at 40 kn pairs the speed and range from NavWeaps only. Status stays at "limited service" as a disclosed judgement; the judge agreed this was acceptable.
8. **RU_TORP_6576.speed_kn confidence - accepted.** Lowered from high to medium, with the reason added to the note: two speed settings are mixed in the envelope, the weapon is retired, and Russian Wikipedia carries an unsourced 70 kn claim.

New sources: www1-velikie-luki-trials-2024 (trade_press, B), militarnyi-improved-kilo-2026 (trade_press, B), russianships-pr677 (reference, C; cited at entry level for the UGST note).
