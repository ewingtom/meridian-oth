# Judge report: ru/platforms.surface.1.json

Audited 2026-12-08. File generated 2026-12-04. 7 entries, 184 datums. Validator: 0 errors, 0 warnings.

Web access: WebSearch was unavailable for this audit because the shared search budget was already used up. All checks below used WebFetch on pages chosen directly: the cited pages plus independent corroborating pages such as Wikipedia, Missilery.info, Meduza, Baird and Barents Observer.

## Verdict

This is a careful, well-sourced file. Every simulation-critical weapon and launcher count I could check held up against the pages I opened:

- Kuznetsov: 12 Granit, 192 Kinzhal in 24 modules, 8 Kashtan, 6 AK-630.
- Pyotr Velikiy: 20 Granit, 48 + 46 S-300 missiles.
- Nakhimov: 80 UKSK + 96 SAM cells, 6 Pantsir-M.
- Slava: 16 Vulkan, 64 S-300F.
- Sovremenny: 8 Moskit, 48 Uragan, 6 Front Dome illuminators.
- Udaloy: 8 Rastrub, 64 Kinzhal.
- Shaposhnikov: 16 UKSK, 8 Uran.

Status claims also hold up, including the October 2026 Pyotr Velikiy finding, Admiral Ushakov's decommissioning on 6 Dec 2025, the Nakhimov trials in June 2026, and the 2026 activity of Varyag, Ustinov and Levchenko. Where sources disagree, the file records min/max ranges honestly.

The faults are minor or major, not critical:

- Some datums are labelled `high` while partly citing Naval Technology figures that the page does not actually give. Examples: Udaloy AK-100 (Naval Technology says "1 x dual 100mm"), and Slava P-1000 (Naval Technology says Bazalt).
- One source is given the wrong date (Defense Express, March 2025, not September 2025).
- A few fit details rest on unconfirmed inference.
- Some Nakhimov ASW weapons are omitted.

Score: 8.5/10.

## Figures independently checked

| Entry | Field | File value | Checked value | Source | Result |
|---|---|---|---|---|---|
| RU_CV_KUZNETSOV | displacement_full_t | 58,600 (55,000-59,100) | 58,600 (Wiki); 59,100 (RSI); Naval Technology 55,000 / 58,500 / 58,600 | https://en.wikipedia.org/wiki/Russian_aircraft_carrier_Admiral_Kuznetsov ; https://russianships.info/eng/warships/project_11435.htm | agree |
| RU_CV_KUZNETSOV | max_speed_kn | 29 | 29 | https://www.naval-technology.com/projects/kuznetsov/ | agree |
| RU_CV_KUZNETSOV | P-700 rounds | 12 | 12 SM-233A / 12 P-50 (3M45) | RSI 11435; Naval Technology | agree |
| RU_CV_KUZNETSOV | Kinzhal rounds / VLS | 192 / 24 modules | "24 vertical launchers and 192 missiles"; 4 K-12-1 | Naval Technology; RSI 11435 | agree |
| RU_CV_KUZNETSOV | Kashtan mounts / missiles | 8 / 256 | 8 modules, 256 missiles | RSI 11435; Wiki | agree |
| RU_CV_KUZNETSOV | AK-630 mounts | 6 | 6 | Naval Technology; RSI | agree |
| RU_CV_KUZNETSOV | RBU-12000 (Udav-1) rounds | 60 | 60; 3,000 m range / 600 m depth | Naval Technology; RSI | agree |
| RU_CV_KUZNETSOV | flight deck / ski jump | 14,700 m2 / 12 deg | 14,700 m2 / 12 deg | Naval Technology | agree |
| RU_CV_KUZNETSOV | crew | 1,690 (1,500-1,960) | 1,690 (Wiki); 1,960 (RSI); 1,500 roster target (MarEx) | Wiki; RSI; https://maritime-executive.com/article/russia-may-scrap-its-first-and-only-aircraft-carrier | agree |
| RU_CV_KUZNETSOV | status.in_service | 0 (0-1) | Repairs suspended Jul 2025; formally in commission | https://www.themoscowtimes.com/2025/07/11/russia-weighs-scrapping-its-only-aircraft-carrier-after-years-restoration-delays-a89776 ; MarEx | agree |
| RU_CGN_KIROV | P-700 rounds | 20 | 20 | https://www.naval-technology.com/projects/kirov/ ; RSI 1144 | agree |
| RU_CGN_KIROV | S-300F / S-300FM rounds | 48 / 46 | 48 x 48N6 aft + 46 x 48N6E2 forward = 94 | https://en.missilery.info/missile/fort ; https://russianships.info/eng/warships/project_1144.htm | agree |
| RU_CGN_KIROV | vls.cells | 96 | 12 drums / 96 positions | Naval Technology Kirov; Missilery | agree |
| RU_CGN_KIROV | Kinzhal rounds | 128 (64-128) | 16 launchers / 128 (RSI, Army Recognition) | https://www.armyrecognition.com/news/navy-news/2026/russian-navy-rejects-modernization-of-nuclear-cruiser-pyotr-velikiy-due-to-poor-condition | agree |
| RU_CGN_KIROV | Osa-MA rounds | 0 (0-40) | RSI: Osa-MA on hull 802 only; Naval Technology: class 40 | RSI 1144; Naval Technology | agree (conflict recorded) |
| RU_CGN_KIROV | Kashtan mounts | 6 | 6 Kortik modules | Army Recognition; RSI | agree |
| RU_CGN_KIROV | AK-130 rounds | 840 | 840 | Army Recognition 2026 | agree |
| RU_CGN_KIROV | crew / displacement | 744 / 26,396 | 744 + 18; 25,860 t (Army Recognition); 760 / 26,396 (RSI) | Army Recognition; RSI | agree |
| RU_CGN_KIROV | status | 0 (0-1); rejected Oct 2026 | Commission found repair impractical, 30 Oct 2026 (preliminary) | https://meduza.io/en/news/2026/10/30/russia-s-most-powerful-warship-the-nuclear-powered-battlecruiser-pyotr-veliky-deemed-too-worn-out-to-repair | agree |
| RU_CGN_KIROV_MOD | vls.cells | 176 (174-176) | 80 UKSK + 96 SAM = 176 (Army Recognition, Wiki); TWZ "no fewer than 174" (78 + 96) | https://www.armyrecognition.com/news/navy-news/2026/admiral-nakhimov-sea-trials-russian-nuclear-battlecruiser ; https://www.twz.com/sea/russias-upgraded-nuclear-battlecruiser-back-at-sea-after-nearly-three-decades | agree |
| RU_CGN_KIROV_MOD | Pantsir-M mounts | 6 | 8 planned, 6 fitted (TWZ); 6 (RSI, Army Recognition) | TWZ; RSI 1144 | agree |
| RU_CGN_KIROV_MOD | S-300FM rounds | 96 | 96 SAM cells | TWZ; Army Recognition | agree |
| RU_CGN_KIROV_MOD | displacement | 28,000 | ~28,000 t | TWZ; Army Recognition | agree |
| RU_CGN_KIROV_MOD | status | 0 in service, 1 building | Final trials from 31 May 2026; no acceptance reported | https://www.thebarentsobserver.com/security/refurbished-sovietera-giant-undergoes-speed-trials-in-the-white-sea/452123 ; https://en.wikipedia.org/wiki/Russian_battlecruiser_Admiral_Nakhimov | agree |
| RU_CG_SLAVA | P-1000 rounds | 16 | 16 P-1000 on all three ships (RSI); Naval Technology says 16 P-500 | https://russianships.info/eng/warships/project_1164.htm ; https://www.naval-technology.com/projects/slavaclassguidedmiss/ | agree (count) |
| RU_CG_SLAVA | S-300F rounds / VLS | 64 / 8 drums | 8 x 8 / 64 | RSI; Naval Technology | agree |
| RU_CG_SLAVA | AK-630 mounts / rounds | 6 / 48,000 | 6 / 48,000 | RSI; Naval Technology | agree |
| RU_CG_SLAVA | max speed / range | 32 / 6,500 (6,500-8,070) | 32 kn, 6,500 nm (Naval Technology); 32.5 kn, 8,070 nm (RSI) | as above | agree |
| RU_CG_SLAVA | in_service | 2 | Varyag active Jul 2026 (Joint Sea 2026); Ustinov sailed 12 Apr 2026 | https://www.bairdmaritime.com/security/naval/russian-navy-ships-arrive-in-china-for-joint-exercises-in-yellow-sea ; https://www.thebarentsobserver.com/security/warships-begin-missile-drills-in-barents-sea/449080 | agree |
| RU_DDG_SOVREMENNY | P-270 rounds | 8 | 2 x 4 | https://www.naval-technology.com/projects/sovremenny/ ; RSI 956 | agree |
| RU_DDG_SOVREMENNY | Uragan rounds | 48 | 48 (2 x 24) | Naval Technology; https://en.missilery.info/missile/uragan | agree |
| RU_DDG_SOVREMENNY | area_sam_channels | 6 (3-6) | 12 tracked / 6 fired in practice; 6 Front Dome | Missilery; https://en.wikipedia.org/wiki/Sovremenny-class_destroyer | agree |
| RU_DDG_SOVREMENNY | AK-630 mounts | 4 | 4 (RSI, Naval Technology text; Naval Technology table 2) | RSI 956 | agree |
| RU_DDG_SOVREMENNY | displacement / speed / range | 7,940 / 32.7 / 3,920 | 7,940 / 32.7 / 3,920 | Naval Technology; RSI | agree |
| RU_DDG_SOVREMENNY | in_service | 0 | Admiral Ushakov decommissioned 6 Dec 2025 | https://en.wikipedia.org/wiki/Russian_destroyer_Admiral_Ushakov ; RSI 956 | agree |
| RU_DDG_UDALOY | Rastrub rounds | 8 | 8 | https://www.naval-technology.com/projects/udaloy-class/ ; RSI 1155 | agree |
| RU_DDG_UDALOY | Kinzhal rounds | 64 | 8 x 8 / 64 (some hulls 32) | Naval Technology; RSI | agree |
| RU_DDG_UDALOY | AK-100 mounts | 2 | 2 x 1 (RSI); Naval Technology says "1 x dual 100mm" | RSI 1155 | agree with RSI; Naval Technology citation does not support the figure |
| RU_DDG_UDALOY | displacement / speed | 7,570 / 29 | 7,570 (RSI); 29 kn (Naval Technology) | RSI; Naval Technology | agree |
| RU_DDG_UDALOY | in_service | 5 (4-6) | Kulakov, Severomorsk, Levchenko, Tributs, Panteleyev active; Vinogradov in refit; Chabanenko inactive | https://en.wikipedia.org/wiki/List_of_active_Russian_Navy_ships ; Barents Apr 2026 | agree |
| RU_DDG_UDALOY_MOD | vls.cells | 16 | 2 launchers / 16 Kalibr-NK & Oniks | https://tass.com/defense/1283581 ; RSI | agree |
| RU_DDG_UDALOY_MOD | Kh-35 rounds | 8 | 2 x 4 KT-184 | RSI; https://en.wikipedia.org/wiki/Russian_destroyer_Marshal_Shaposhnikov | agree |
| RU_DDG_UDALOY_MOD | A-190 mounts | 1 | AK-100 replaced by A-190 | RSI; Wiki | agree |
| RU_DDG_UDALOY_MOD | Kalibr firings | >1,000 km coastal, 100 km sea | Same | https://tass.com/defense/1274881 | agree |

Total: 44 figures checked, 44 numerically confirmed. Two of them, Udaloy AK-100 and Slava P-1000, are confirmed by a source other than the one cited.

## Citation audit

| Datum | Cited | Result |
|---|---|---|
| Kuznetsov Kinzhal 192, "one every three seconds, 12-15 km" | navtech-kuznetsov | PASS: the Klinok paragraph states it |
| Kuznetsov displacement "Naval Technology body text 55,000 t" | navtech-kuznetsov | PASS: 55,000 t appears, and the text also gives 58,500 t, which the note omits |
| Kuznetsov status, refit suspended Jul 2025 | moscowtimes-kuznetsov-2025 | PASS |
| Kuznetsov crew 1,500 roster | marex-kuznetsov-2025 | PASS: this is a roster target, not a headcount |
| Pyotr Velikiy status (30 Oct 2026 commission) | meduza-pyotr-velikiy-2026 | PASS |
| Pyotr Velikiy AK-130 840 rounds, crew 744 | armyrec-pyotr-velikiy-2026 | PASS |
| Pyotr Velikiy status | navalnews-pyotr-velikiy-2026 | UNVERIFIABLE: HTTP 403 |
| S-300FM 46 / S-300F 48 | missilery-fort | PASS |
| Nakhimov 176 cells, 6 Pantsir-M | armyrec-nakhimov-2026, twz-nakhimov-2025 | PASS |
| Nakhimov reactor 2 restart "February 2025" | barents-nakhimov-2026 | MIXED: Barents (Jun 2026) appears to say early February 2026; Wikipedia says February 2025 |
| Nakhimov ESM "5P-28-11442M (RussianShips.info)" | rsi-project-1144 | NOT FOUND in my read of the 11442M section |
| Slava P-1000 16 rounds | navtech-slava | FAIL as support for "P-1000": Naval Technology says 16 P-500 Bazalt and does not mention Vulkan. The count is supported; the missile type comes from RSI only |
| Varyag active 2026 | baird-varyag-2026 | PASS |
| Ustinov / Levchenko 2026 drills | barents-nf-drills-2026 | PASS |
| Sovremenny "September 2025 Defense Express" | defexpress-nastoychivy-2025 | FAIL (date): the article is dated 4 March 2025. Content supported |
| Admiral Ushakov 200 PK-2 rounds | wiki-admiral-ushakov-ddg | PASS |
| Uragan 12 tracked / 6 fired | missilery-uragan | PASS |
| Udaloy AK-100 mounts 2 (high) | navtech-udaloy | FAIL: Naval Technology lists "1 x dual 100mm gun" |
| Shaposhnikov 16 cells, Kinzhal hit in trials | tass-shaposhnikov-service-2021 | PASS |
| Shaposhnikov 1,000 km / 100 km Kalibr | tass-shaposhnikov-kalibr-2021 | PASS |

Total: 20 citations audited. 3 failed (Slava P-1000 type, Defense Express date, Udaloy AK-100) and 1 is unverifiable (HTTP 403).

## Findings

1. **Major. RU_DDG_UDALOY `armament[RU_GUN_AK100].mounts` is labelled `high`, but one cited source contradicts it.** Naval Technology says "1 x dual 100mm gun", which describes Udaloy II, not 2 x single AK-100. The value of 2 is correct per RSI, but that source is C-rated. Fix: drop navtech-udaloy from this datum and set confidence to medium, or add a B-rated source. The same applies to `RU_CIWS_AK630.mounts`: Naval Technology lists "4 x 30mm Gatling" but does not name the AK-630. Evidence: https://www.naval-technology.com/projects/udaloy-class/
2. **Minor. RU_CG_SLAVA `armament[RU_ASM_P1000]` cites Naval Technology, which lists P-500 Bazalt only.** The P-1000 refit is supported only by RSI (C). Either note that Naval Technology is stale on the missile type, or lower the confidence for the P-1000 identification. Evidence: https://www.naval-technology.com/projects/slavaclassguidedmiss/
3. **Minor. RU_DDG_SOVREMENNY `status.in_service` note dates the Defense Express piece "September 2025".** The article is dated 4 March 2025. Evidence: https://en.defence-ua.com/analysis/russia_may_have_decommissioned_one_of_its_last_two_baltic_sea_destroyers-13720.html
4. **Minor (calibration). Many `high` labels rest on one B source plus C sources (RSI, Wikipedia).** Examples: Kuznetsov `ski_jump`-adjacent datums, Slava `crew` high with a 476-529 range, and Kirov `length` high with a 250.1-252 spread. Under SCHEMA.md, C sources are not "reliable" sources for a two-source `high`. Review the `high` labels where the only B source is Naval Technology and that source is internally inconsistent (Udaloy, Sovremenny tables).
5. **Minor. RU_CGN_KIROV_MOD omits ASW rockets.** The Wikipedia infobox lists 1 RBU-6000 and 2 RBU-1000, which may be stale. Nakhimov carries Udav/RBU on the class, and the file has no RBU entry and no note explaining why. It also lists RU_SAM_S300F as VLS-compatible without an armament line. Add a null-valued entry or a note. Evidence: https://en.wikipedia.org/wiki/Russian_battlecruiser_Admiral_Nakhimov
6. **Minor. RU_CGN_KIROV_MOD sensor RU_ESM_TK25 attributes the "5P-28-11442M EW complex" to RussianShips.info.** My read of the 11442M section found only Prosvet-M decoys and Paket-NK, and no ESM entry. Verify, or mark it as unconfirmed. Evidence: https://russianships.info/eng/warships/project_1144.htm
7. **Minor. RU_CGN_KIROV_MOD gives the reactor 2 restart as "February 2025".** Barents Observer (7 Jun 2026) appears to say early February 2026, while Wikipedia says February 2025. Record the conflict. Evidence: https://www.thebarentsobserver.com/security/refurbished-sovietera-giant-undergoes-speed-trials-in-the-white-sea/452123
8. **Minor. RU_DDG_UDALOY_MOD launcher text says the UKSK sits "in place of the second 100 mm gun".** RSI and Wikipedia confirm the A-190 replaced the AK-100 but do not state where the UKSK is located. The claim is plausible but not sourced. Evidence: https://russianships.info/eng/warships/project_1155.htm
9. **Minor. RU_DDG_UDALOY sensor MR710 note says "the first two ships had MR-320 Topaz instead".** RSI says Fregat-MA was not fitted to Udaloy (111) or Vice-Admiral Kulakov (731). Kulakov is still active, so the note should name Kulakov as an active hull without Fregat-MA, unless it was refitted. Evidence: https://russianships.info/eng/warships/project_1155.htm
10. **Minor. RU_CV_KUZNETSOV displacement note says Naval Technology gives 55,000 t, but omits that its text also gives 58,500 t.** Evidence: https://www.naval-technology.com/projects/kuznetsov/

## Resolution

Resolved 2026-12-08. An earlier fix pass had already dealt with most findings; each was rechecked against the file as it stands now. WebSearch and WebFetch were both available. Validator: 0 errors, 0 warnings.

1. **Udaloy AK-100 / AK-630: accepted, already applied.** `RU_GUN_AK100.mounts` no longer cites navtech-udaloy and is `medium`, with a note that Naval Technology's "twin-barrel 100mm" is an error. Army Recognition's Udaloy datasheet (rechecked) gives 2 x AK-100 and 4 x AK-630M, and RussianShips.info gives 2x1 AK-100. `RU_CIWS_AK630.mounts` stays `high`: two B sources agree (Army Recognition "4 guns of 30 mm" AK-630M, and Naval Technology "four 30mm Gatling guns"), and the note explains that Naval Technology does not name the mount.
2. **Slava P-1000: accepted, already applied.** The rounds datum is `medium`. The note says Naval Technology supports the count only and names P-500 Bazalt. The weapon note gives Bazalt as the fallback because the Vulkan identification rests on C sources only.
3. **Defense Express date: accepted, already applied.** The source record is `published: 2025-03-04`, and the status note now says "March 2025 (4 March)".
4. **Calibration: accepted, already applied.** Slava crew, Kirov length, beam and displacement, and similar datums are now `medium`. There are 15 `high` datums left, and I rechecked each one. Each has at least two B-rated sources that agree. For the Udaloy datums, Army Recognition's datasheet (opened today) confirms 8 Rastrub, 64 Kinzhal, 4 AK-630M, 8 torpedo tubes and 29.5 kn, alongside Naval Technology. No further changes.
5. **Nakhimov ASW rockets: accepted, already applied.** The file now has `RU_ASW_RBU12000` and `RU_ASW_RBU1000` entries, both marked "retention unconfirmed" and explaining why. The VLS note explains why S-300F is not listed as compatible.
6. **Nakhimov 5P-28-11442M: accepted, already applied.** I rechecked RussianShips.info today. "5P-28-11442M complex" does appear in the 11442M list, but the page does not give its function. The sensor note already says that reading it as the EW complex is an unconfirmed assumption.
7. **Nakhimov reactor 2 date: accepted, recorded as conflict, already applied.** The Barents Observer (7 Jun 2026), rechecked today, says "Reactor No. 2 became operational in early February this year", which is February 2026. The status note records both dates: February 2025 (Wikipedia) and February 2026 (Barents).
8. **Shaposhnikov UKSK location: accepted and fixed in this pass.** The armament launcher text was already hedged, but `vls.split` still stated "former No. 2 gun position" as fact. I found a B source: Army Recognition, 22 Aug 2017, "Two 3S-14 underdeck universal VLS will be installed instead of an AK-100 naval gun and its nose-mounted ammunition space". Naval News (Nov 2019) reportedly says the same, but the page returned HTTP 403, so it is not cited. I added source `armyrec-shaposhnikov-kalibr-2017` and rewrote both the launcher text and `vls.split`. They now say the cells sit in the bow in place of one AK-100 and its magazine, citing a pre-refit plan report, and that no as-built source restates the position.
9. **Udaloy MR-760 / Kulakov: accepted, already applied.** The sensor note now names Vice-Admiral Kulakov as an active hull without Fregat-MA, per RussianShips.info (rechecked: "not on" ships 111 and 731).
10. **Kuznetsov displacement note: accepted, already applied.** The note now gives Naval Technology's 58,500 t hull-section figure alongside its 55,000 t aircraft-section figure, and calls the page internally inconsistent.
