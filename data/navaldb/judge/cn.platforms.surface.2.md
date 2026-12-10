# Judge report: cn/platforms.surface.2.json

Auditor: independent judge, 2026-12-08. File: `/Users/tje/newwarship/data/navaldb/cn/platforms.surface.2.json` (7 entries: CN_DDG_051C, CN_DDG_052B, CN_DDG_SOVREMENNY, CN_FFG_054A, CN_FFG_054B, CN_FSG_056A, CN_PCG_022).

Validator: `node scripts/navaldb-validate.mjs` reported 1 file, 7 entries, 120 datums (high 21 / medium 36 / low 63; 37 estimates; 20 null), **0 errors, 0 warnings**.

Web access: WebFetch worked. WebSearch could not be used because the shared per-turn search budget (200 calls) had already been spent by other agents. I therefore checked figures with WebFetch only, on pages I chose myself: the cited primary and trade-press pages plus the corroborating Wikipedia pages. SCMP and USNI News returned HTTP 403, so I could not verify those two citations.

## Verdict

This is a careful, well-hedged file. Almost every figure I re-derived matches what I found: dimensions, speeds, VLS cell counts, missile counts, CIWS fits, service counts, and the Sovremenny 956E/956EM split. Conflicts between sources are recorded openly as min/max values with notes rather than hidden. Speculative 2026 refit reports are kept apart from the as-built fit and labelled. There is one substantive error: the Sovremenny entry says the ships have no hangar (`aviation.hangar: 0`, and "no hangar" in the notes), but the class has a telescopic hangar for one Ka-27/28. The rest are minor:
- one citation states a group total but is used as a per-ship figure (VPK/NVO, Type 052B);
- the post-refit picture for the Type 051C leans on an SCMP account (HQ-10 only) that I could not verify, while both reachable sources (Asia Times, Indomiliter) describe a different fit (new universal VLS cells / HHQ-9B);
- a few `high` labels rest on one B source plus Wikipedia/Seaforces (C);
- the derived Type 054A "4 building" figure ignores that Wikipedia says two hulls of the final batch were completed as Type 054B instead.

Score: 8.5 / 10.

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| 051C | length_m | 155 | 155 m | https://www.naval-technology.com/projects/type051cluzhoclassgu/ | agree |
| 051C | displacement_full_t | 7100 [7000-7300] | 7,100 t (NavTech); 7,300 t full (Seaforces) | NavTech; https://www.seaforces.org/marint/China-Navy-PLAN/Destroyers/Type-051C-Luzhou-class-DDG.htm | agree |
| 051C | max_speed_kn | 30 [30-32] | 32 kn NavTech, 30 kn Seaforces | same | agree (range recorded) |
| 051C | range_nm | 6500 @15 kn | 6,500 nm @15 kn | Seaforces | agree |
| 051C | crew | 280 | 280 | NavTech, Seaforces | agree |
| 051C | SAM rounds / VLS | 48 (6 x 8, 2 fwd + 4 aft) | 48 x 48N6 in 6 launchers, 2 under the bow, 4 aft | NavTech | agree |
| 051C | area_sam_channels | 6 | Tomb Stone guides 12 missiles at 6 targets | NavTech | agree |
| 051C | YJ-83 | 8 | 8 (2x4) | NavTech, Seaforces | agree |
| 051C | CIWS | 2 x Type 730 | 2 x Type 730 | NavTech, Seaforces | agree |
| 051C | torpedo tubes | 6 | 2 x 3 324 mm | NavTech, Seaforces | agree |
| 051C | hangar | 0 | none; S-300F occupies the space | NavTech | agree |
| 051C | Fregat performance | 120 km aircraft / 50 km missiles / 40 tracks | same | NavTech | agree |
| 051C | sonar | SJD-9 | SJD-9 | Seaforces | agree |
| 052B | length/beam/draft | 155 / 17 / 6 | 155 / 17 / 6 | https://en.wikipedia.org/wiki/Type_052B_destroyer | agree |
| 052B | displacement | 6500 [6200-7000] | 7,000 (en-wiki), 6,600 (zh-wiki) | en-wiki; https://zh.wikipedia.org/wiki/052B型驱逐舰 | agree (range covers it) |
| 052B | range | 4500 nm @14-15 kn | 4,500 nm @14 kn (en) / @15 kn (zh) | same | agree |
| 052B | VLS cells (post-refit) | 32 (low, est) | zh-wiki: 4 x 8 AKJ-16; VPK: "32 cells" across all modernised destroyers as a group | zh-wiki; https://vpk.name/en/753863_china-upgrades-obsolete-destroyers.html | agree with zh-wiki; VPK does not support a per-ship 32 |
| 052B | YJ-83 | 16 | 16 | en-wiki, zh-wiki | agree |
| 052B | Shtil as built | 48 | 48 | en-wiki | agree |
| 052B | status | 2 active, upgrade complete | zh-wiki: both "in service, upgrade completed" | zh-wiki | agree |
| 052B | hangar | 1 | flight deck and hangar | en-wiki | agree |
| 956E/EM | in_service | 4 | 4 (ONI via NavTech; Army Recognition) | https://www.naval-technology.com/?p=96369 ; https://armyrecognition.com/news/navy-news/2026/china-replaces-all-russian-systems-on-taizhou-destroyer-to-gain-wider-and-faster-missile-coverage | agree |
| 956E/EM | VLS | 32 [32-48]; 956E 16+16, 956EM 32+16 | 956E 32 (2x16); 956EM 48 (32 fwd + 16 aft) | Army Recognition; https://en.wikipedia.org/wiki/Sovremenny-class_destroyer ; https://www.globaltimes.cn/page/202203/1255081.shtml | agree |
| 956E/EM | YJ-12 | 8 | 8 | Global Times, Army Recognition, wiki | agree |
| 956E/EM | HHQ-10 | 24 | 24 | Army Recognition, wiki | agree |
| 956E/EM | CIWS | 956E 4 x AK-630; 956EM 2 x H/PJ-11 | same | wiki class page, Army Recognition | agree |
| 956E/EM | AK-130 | 2 twin (956E), 1 (956EM), 2,000 rds | same; 2,000 rds, >22 km | wiki; https://www.naval-technology.com/projects/sovremenny/ | agree |
| 956E/EM | decoys | 4 x 24-tube (Taizhou) | 4 x H/RJZ-726-4A x 24 = 96 | Army Recognition | agree |
| 956E/EM | displacement | 7940 [7900-8480] | 7,940 full / 8,480 max (NavTech); 7,900-8,480 (Army Recognition) | same | agree |
| 956E/EM | max speed | 32 [32-32.7] | 32.7 kn (NavTech), 32 (wiki, Army Recognition) | same | agree |
| 956E/EM | range | 3920 [3920-4500] | 3,920 nm @ economic speed; 4,500 nm max fuel | NavTech | agree |
| 956E/EM | crew | 344 [344-350] | 344 NavTech; 350 wiki | same | agree |
| 956E/EM | aviation.hangar | 0 | **telescopic hangar for one Ka-27** | https://en.wikipedia.org/wiki/Sovremenny-class_destroyer | **disagree** |
| 054A | in_service | 46 [40-46] | 46 (Global Times, Aug 2026); 40 (ONI 2024) | https://www.globaltimes.cn/page/202608/1368847.shtml ; NavTech ONI guide | agree |
| 054A | dims | 134 / 16 / 5 | 134 / 16 / 5 | https://en.wikipedia.org/wiki/Type_054A_frigate | agree |
| 054A | displacement | 4000 [3900-4100] | "about 4,000 tons" (CRS); 3,963 t (wiki) | https://www.everycrsreport.com/files/2025-04-24_RL33153_e7d0d9c799c5e97e4cb6e661498b2bed09b722c6.html | agree |
| 054A | range | 3800 [3800-4000] | 3,800 @18 kn (wiki); 4,000 (Global Times) | same | agree |
| 054A | VLS / YJ-83 / Front Dome | 32 / 8 / 4 | 32 / 8 / 4 x MR-90 | wiki | agree |
| 054A | CIWS change | Type 1130 from 17th ship (Huanggang) | same | wiki | agree |
| 054A | 054AG gun | 100 mm | 100 mm H/PJ-87 | Global Times, wiki | agree |
| 054A | building_or_planned | 4 (derived) | wiki: 50 planned ("citation needed"), but 2 of the final batch were built as 054B | wiki | weak (see finding) |
| 054B | in_service | 2 | 2 (Luohe, Qinzhou) | https://interestingengineering.com/military/china-type-054b-naval-frigate-missiles-upgrade | agree |
| 054B | length / beam | 147 [147-150] / 17 [16.8-18] | about 147 x 18 m (Janes); 147-150 (Army Recognition) | https://www.janes.com/osint-insights/defence-news/sea/china-commissions-first-type-054b-frigate ; https://www.armyrecognition.com/archives/archives-naval-defense/naval-news-navy-2025/china-deploys-new-type-054b-frigate-luohe-in-yellow-sea-for-full-scale-combat-exercises | agree |
| 054B | displacement | 5500 [5000-6000] | about 5,000 t official; 5,500-6,000 estimates | Janes, TWZ, Army Recognition | agree |
| 054B | VLS | 32 [32-48] | 32 on first pair; later hull shows 6 modules (unconfirmed) | Janes, https://www.twz.com/news-features/chinese-navy-commissions-first-type-054b-frigate , IE | agree |
| 054B | CIWS | 1 x H/PJ-11 | 1 x H/PJ-11 | Army Recognition | agree |
| 054B | HHQ-10 | 1 launcher (24 cells, low) | TWZ confirms HQ-10 is carried; no cell count | TWZ | agree |
| 054B | propulsion | 4 x CS16V27, 29.12 MW | same | Army Recognition | agree |
| 054B | max speed | 28 | "over 28 knots" | Army Recognition | agree |
| 054B | commissioned | 22 Jan 2025 | 22 Jan 2025 | Janes | agree |
| 056A | in_service | 50 | 50 (ONI); 72 built - 22 to CCG | NavTech ONI; CRS; https://en.wikipedia.org/wiki/Type_056_corvette | agree |
| 056A | displacement | 1500 [1300-1500] | 1,300-1,500 (CRS) | CRS | agree |
| 056A | YJ-83 / HHQ-10 / guns | 4 / 8 / 76 mm + 2 x 30 mm | same | wiki, Seaforces | agree |
| 056A | speed/range/crew | 25 / 3500@16 / 78 [60-78] | same | wiki, https://www.seaforces.org/marint/China-Navy-PLAN/Corvettes/Type-056-Jiangdao-class.htm | agree |
| 022 | in_service | 60 [58-80] | about 60 (DoD via CRS; IISS via wiki); at least 80 delivered (WeaponSystems) | CRS; https://en.wikipedia.org/wiki/Type_022_missile_boat ; https://weaponsystems.net/system/101-Type-022+class | agree |
| 022 | dims / displacement | 42.6 / 12.2 / 1.5 / 224 | same | wiki, WeaponSystems | agree |
| 022 | speed | 38 [36-40] | 36-38 (WeaponSystems), 40 (wiki) | same | agree |
| 022 | YJ-83 | 8 | 8 | https://www.hisutton.com/Chinese-Type-022-Mod.html , wiki | agree |
| 022 | gun | 1 x H/PJ-13 (AK-630 type) | same; not a true CIWS | WeaponSystems | agree |
| 022 | 2025 conversion | 2 boats, Liaonan, Lushun | same (H I Sutton, 18 Dec 2025) | H I Sutton | agree |

## Citation audit

| Source id | Datum(s) checked | Result |
|---|---|---|
| navtech-type-051c | 051C dims, 48 SAMs, 6 channels, hangar, crew | supports |
| seaforces-type-051c | range 6,500 nm, 7,300 t full, SJD-9, decoys | supports |
| navtech-oni-guide-2024 | 2 Luzhou, 4 Sovremenny, 40 Jiangkai II, 50 Jiangdao, 90 m | supports |
| armyrec-taizhou-2026 | 48 cells 32+16, 8 YJ-12, HQ-10A 24, 2 x H/PJ-11, 96 decoy tubes, 7,900-8,480 t | supports; it does **not** give the number of 324 mm tubes (the 6-tube datum is carried by wiki-hangzhou-136) |
| globaltimes-fuzhou-2022 | 32 VLS, 8 YJ-12, Hangzhou late 2019 | supports |
| wiki-sovremenny | VLS split, CIWS, AK-130 | supports, but the same page contradicts the file's "no hangar" |
| wiki-hangzhou-136 | 2x16 VLS, 24-cell HHQ-10, 2x3 324 mm, 156 m / 17.3 m / 6.5 m | supports |
| navtech-sovremenny | 3,920/4,500 nm, 344 crew, 2,000 x 130 mm rounds | supports |
| wiki-type-052b, zhwiki-052b | dims, range, 16 YJ-83, 4x8 AKJ-16, upgrade completed | supports |
| vpk-nvo-052b-2023 | 052B VLS 32 / HHQ-16 rounds 32 | **does not support per ship**: "32 cells" is a total across all modernised 051B/956/052B ships (the file's note admits this, but it is still listed as a supporting source) |
| crs-rl33153-2025 | about 4,000 t (054A); 72nd Jiangdao, 22 to CCG, 1,300-1,500 t; about 60 Houbei | supports |
| globaltimes-054a-ningde-2026 | 46 x 054A, 4,000 nm, Ningde 510 from a Type 056 | supports |
| wiki-type-054a | dims, 32/8/4 MR-90, Type 1130 from Huanggang | supports |
| janes-054b-commission-2025 | 147 x 18 m, about 5,000 t, 32 cells, 22 Jan 2025 | supports |
| twz-054b-2025 | 32 cells, HQ-10, H/PJ-11, no illuminators, CODAD, Z-20F | supports (gives no YJ-83 count; count supported by Army Recognition and IE) |
| armyrec-054b-luohe-2025 | 147-150 m, 5,500-6,000 t, >28 kn, 240-250 crew, 1 CIWS, 2 x 24 decoys | supports |
| ie-054b-48vls-2026 | 6 modules / 48 cells unconfirmed, 2 in service, 8 ASMs | supports |
| wiki-type-056, seaforces-type-056 | dims, armament, crew 78/60, H/PJ-17 vs H/PJ-15 | supports |
| wiki-type-022, weaponsystems-type022, hisutton-type022-mod-2025 | dims, speed, crew, radar, conversion | supports |
| asiatimes-051c-refit-2026 | 051C refit description | supports the file's paraphrase (indigenous VLS cells, Chinese phased-array radars); names no ship |
| indomiliter-051c-2026 | HHQ-9B claim | supports, but the article (28 Jan 2026) says **both** 115 and 116 are under major upgrade, which the file does not record |
| scmp-051c-refit-2026, usni-054b-ioc-2026 | HQ-10 x4 on Shenyang; Luohe IOC | **unverifiable** (HTTP 403) |

About 26 citations audited; 1 failed (vpk-nvo per-ship); 1 partial (armyrec-taizhou for the torpedo-tube count); 2 unverifiable.

## Findings

1. **MAJOR - CN_DDG_SOVREMENNY aviation.hangar / notes.** The file gives `hangar: 0` and says "no hangar" in the notes and limitations. Wikipedia's class page says "The ship's helicopter pad and telescopic hangar accommodate one Kamov Ka-27". NavTech and the Hangzhou page simply mention only a helipad; they do not say there is no hangar. Correction: set hangar to 1 (telescopic, one Ka-27/28) and remove "no hangar" from the limitations. This affects sustained embarked-helicopter ASW and OTH targeting in the simulation. Evidence: https://en.wikipedia.org/wiki/Sovremenny-class_destroyer
2. **MINOR - CN_DDG_051C post-refit armament (HHQ-10 as reported_refit_unconfirmed).** The only post-refit weapon modelled is four HQ-10 launchers, which rests solely on SCMP (unreachable, 403). Both reachable sources describe something else: Asia Times says indigenous universal VLS cells and phased-array radars; Indomiliter says HHQ-9B plus a domestic AESA. Indomiliter (January 2026) also says both ships are under upgrade, yet the file treats Shijiazhuang as as-built with "refit status not confirmed". Correction: add an alternative post-refit entry (universal VLS, HHQ-9B, low/estimate), note that Shijiazhuang is reported in refit, and lower the advice that Shijiazhuang should stay as-built. Evidence: https://asiatimes.com/2026/10/china-bets-refitted-destroyers-can-hold-line-in-us-numbers-race/ ; https://www.indomiliter.com/modernisasi-destroyer-type-051c-luzhou-class-cina-tinggalkan-teknologi-rusia-demi-rudal-domestik/
3. **MINOR - CN_DDG_052B armament.0.rounds and vls.cells cite vpk-nvo-052b-2023.** That source gives 32 cells as a total for all modernised 051B/956E/956EM/052B destroyers, not per ship. Drop it from the per-ship datum's sources. Zh-wiki also says only that HQ-16 "will be" fitted; it lists the cells, not the missile. The low/estimate label is right. Evidence: https://vpk.name/en/753863_china-upgrades-obsolete-destroyers.html ; https://zh.wikipedia.org/wiki/052B型驱逐舰
4. **MINOR - CN_FFG_054A status.building_or_planned = 4.** This is derived from Wikipedia's "50 planned" (citation needed) minus 46. But Wikipedia also says two hulls of the final batch were built to the Type 054B design, so the 50 may already include those two or may double-count them. The low/estimate label is right; the note should say this. A null value would be defensible. Evidence: https://en.wikipedia.org/wiki/Type_054A_frigate
5. **MINOR - calibration.** Several `high` labels rest on one B source (Naval Technology) plus C sources (Wikipedia, Seaforces): 051C length_m, armament SAM rounds 48, YJ-83 8, and vls.cells 48. SCHEMA says `high` needs "2+ independent reliable sources", and C-rated aggregators arguably do not qualify. The figures are correct, but `medium` is the strictly compliant label. Evidence: https://www.naval-technology.com/projects/type051cluzhoclassgu/
6. **MINOR - CN_DDG_SOVREMENNY armament.7 (324 mm tubes) cites armyrec-taizhou-2026 for the six-tube count.** Army Recognition confirms the change to triple 324 mm launchers but gives no number. The count is carried by wiki-hangzhou-136. Evidence: https://armyrecognition.com/news/navy-news/2026/china-replaces-all-russian-systems-on-taizhou-destroyer-to-gain-wider-and-faster-missile-coverage
7. **MINOR - CN_FFG_054B armament.2.** twz-054b-2025 is cited for the eight-missile count but describes only "dual quad box-like launchers". That implies eight but does not state it; the count is stated by Army Recognition and IE. Evidence: https://www.twz.com/news-features/chinese-navy-commissions-first-type-054b-frigate

Everything else I checked was confirmed: all VLS cell counts, missile counts, CIWS fits, service counts, dimensions and speeds in the table above.

## Resolution

Applied 2026-12-08. WebSearch was not usable (the shared per-turn search budget was already spent), so all checks used WebFetch on pages chosen directly. Validator after the fixes: 0 errors, 0 warnings.

1. **CN_DDG_SOVREMENNY aviation.hangar (major): accepted.** English Wikipedia (class page) describes a "helicopter pad and telescopic hangar" for one Ka-27. Russian Wikipedia (new source `ruwiki-project-956`) describes a sliding hangar in the aft superstructure. Naval Technology mentions only the helipad. Set `hangar` to 1, rewrote the aviation note, and replaced "no hangar" in the LIMITATIONS notes with "only a light telescopic hangar for one helicopter".
2. **CN_DDG_051C post-refit fit (minor): accepted.** Asia Times says the refit added indigenous universal VLS cells and phased-array radars, with no count. Indomiliter (28 Jan 2026) says both 115 and 116 are being upgraded, with HHQ-9B and a domestic AESA radar. Added an alternative `CN_SAM_HHQ9B` armament line (`reported_refit_unconfirmed`, rounds null/low/estimate, citing both sources) beside the SCMP HQ-10 line. Updated status.in_service.note, status.note and vls.typical_loadout_note to say Shijiazhuang is reported in refit too.
3. **CN_DDG_052B VLS sources (minor): accepted.** VPK says "In total ... 32 UVP cells are installed" across the 051B/956E/EM/052B ships, which is a group total. Removed `vpk-nvo-052b-2023` from armament.0.rounds and vls.cells. The value stays 32, low confidence, estimate, and the notes explain why VPK is not cited.
4. **CN_FFG_054A building_or_planned (minor): accepted, recorded as a range.** Wikipedia confirms that the final 054AG batch "was interrupted by two units being built to the follow-on ... Type 054B". Kept the value at 4 (low, estimate) with min 2 and max 4, and noted the possible double count.
5. **CN_DDG_051C confidence labels (minor): accepted.** Lowered length_m, S-300FM rounds, YJ-83 rounds and vls.cells from high to medium. The figures themselves are unchanged.
6. **CN_DDG_SOVREMENNY torpedo tube count (minor): accepted.** Army Recognition gives only "324 mm triple launchers". The Hangzhou (136) Wikipedia page gives "6 (2 x 3)". The note now says where each fact comes from, and confidence drops to low because the count rests on one C source.
7. **CN_FFG_054B anti-ship missile count (minor): partly rejected.** The War Zone ("dual quad") and Army Recognition ("two four-cell launchers") both give the 2 x 4 layout, and only Interesting Engineering says "eight" in words. So the judge's preferred Army Recognition source supports the count no better than The War Zone does. Kept all three sources, value 8 and medium confidence, and the note now says the count is stated only by Interesting Engineering and follows from the 2 x 4 layout in the other two.
