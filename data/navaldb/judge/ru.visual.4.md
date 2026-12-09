# Judge report: ru/visual.4.json (Russian naval and maritime-strike aircraft, visual reference)

Judge run: 2026-12-08. Validator: `node scripts/navaldb-validate.mjs data/navaldb/ru/visual.4.json` returned 0 errors and 0 warnings (11 entries, 0 datums; visual entries carry no datums).

Web access: WebFetch worked throughout. The shared WebSearch budget for this turn was already used up when I made my first search call, so no WebSearch results were available. Every check below comes from pages I opened directly with WebFetch: Wikipedia, FAS, Airforce Technology, Naval Technology, Army Recognition, The War Zone, The Aviationist, Air International (via aviadejavu.ru), www1.ru, IPMS/USA, TheWorldWars.net, CRW Flags, Modeling Madness and Aircraft Resource Center. Because no search was possible, I could not independently check one claim, the Tu-142 / HMS Prince of Wales incident of 2 July 2026. See finding F1.

## Verdict

This is a careful, well-hedged file. Every dimension and proportion I re-derived checks out: Su-24MK, Tu-22M3, Tu-95MS, Tu-160, Tu-142M3, Il-38, A-50E, Ka-27, Ka-31 and Forpost/Searcher. The weapon-carriage descriptions also check out: Tu-160 with 2 x 6 rotary launchers, Tu-95MS with 6 internal plus 8 Kh-101 on four twin pylons and the MS16 with 10 external, Tu-22M3 with up to 3 Kh-22 and 24,000 kg, and Ka-52K with 4 pylons instead of 6. So do the variant tells: MAD on the fin tip from the Tu-142MK on, the Bear-J thimble radome, the Il-38N "three-decker" nose, the Ka-31's retractable gear and 6 x 1 m antenna at 6 rpm, and the Ka-27 with fixed four-leg gear. Status figures are correctly attributed to their sources, and the file is candid about what it could not find. It also correctly says the roster lumps the Orion in with the Forpost.

The faults are in citation hygiene and a few stale or unsupported status and markings details:
- one status claim, the 2 July 2026 Tu-142 sonobuoy drop near HMS Prince of Wales, that none of the entry's sources contains
- paint and markings details attributed to pages that do not contain them: Tu-95 "Red 16 Velikiy Novgorod" overall grey, "lacquered aluminium", and the Tu-22M3 bort and registration pairs
- a Forpost "Kalibr targeting radar" item attributed to a www1.ru headline that the cited www1.ru article does not mention
- Su-24 and Tu-142 fleet counts that ignore war losses reported on the same Wikipedia pages
- several `confusable_with` ids that are not in roster.json

None of these would make the simulation wrong. Score 8/10.

## Independently checked figures

| Entry | Field | File value | My value | Source URL | Result |
|---|---|---|---|---|---|
| RU_STK_SU24M | length / span / height | 22.53 m; 17.64 / 10.37 m; 6.19 m (Su-24MK) | 22.53 m; 17.64 / 10.37 m; 6.19 m (MK table) | https://en.wikipedia.org/wiki/Sukhoi_Su-24 | agree |
| RU_STK_SU24M | sweep settings | 16 / 35 / 45 / 69 deg | 16 / 35 / 45 / 69 deg | same | agree |
| RU_STK_SU24M | hardpoints | 9, 8,000 kg | 9, up to 8,000 kg | same | agree |
| RU_STK_SU24M | Su-24M nose lengthening, single probe, Kaira-24 port bulge; MR deletes Orion-A, Kaira and cannon, adds RDS-BO, Zima, Aist-M | as stated | as stated | same | agree |
| RU_STK_SU24M | naval numbers | up to ~30 Su-24M + 10 Su-24MR (2024) | same on the Su-24 page; RNA page reports Saki regiment "decimated" Aug 2022 and 10-20 Su-24MR war losses | https://en.wikipedia.org/wiki/Russian_Naval_Aviation | agree with source, but stale/unqualified (F5) |
| RU_BMR_TU22M3 | length / span / height | 42.46 m; 34.28 (20 deg) / 23.3 m (65 deg); 11.05 m | same (length tagged "citation needed") | https://en.wikipedia.org/wiki/Tupolev_Tu-22M | agree |
| RU_BMR_TU22M3 | Kh-22 count / max load | up to 3; 24,000 kg | max 3 Kh-22; 24,000 kg | https://nuke.fas.org/guide/russia/bomber/tu-22m.htm | agree |
| RU_BMR_TU22M3 | tail gun | single GSh-23 | one GSh-23 in remote tail turret | Wikipedia Tu-22M | agree |
| RU_BMR_TU22M3 | M3M radar; naval transfer | NV-45; 2011 | NV-45 phased array; NF and PF Tu-22M3 to AF in 2011 | Wikipedia Tu-22M | agree |
| RU_BMR_TU22M3 | intake ramps | MiG-25-style wedge | "wedge-shaped intake ramps similar to the MiG-25" | Wikipedia Tu-22M | agree |
| RU_BMR_TU95MS | length / span / height | 46.2 m (AFT 49.6), 50.1 m, 12.1-13.3 m | Wiki 46.2 / 50.1 / 12.12; AFT 49.6 / 50.05 / 13.3 | https://en.wikipedia.org/wiki/Tupolev_Tu-95 ; https://www.airforce-technology.com/projects/tu-95ms-strategic-bomber/ | agree (disagreement correctly shown) |
| RU_BMR_TU95MS | missiles | 6 Kh-55 internal; MS16 +10 external; 8 Kh-101/102 on 4 twin pylons | same | Wikipedia Tu-95; https://www.twz.com/37543/russias-strategic-bomber-trio-poses-with-nearly-all-its-weapons | agree |
| RU_BMR_TU95MS | tail turret | 2 x GSh-23 on MS, removed on MSM | same | Wikipedia Tu-95 | agree |
| RU_BMR_TU95MS | fleet | ~55 (2020); ~36 airworthy Sept 2026 | same | Wikipedia Tu-95 | agree |
| RU_BMR_TU160 | length / span / height | 54.1; 55.7 / 35.6 (20/65 deg); 13.1 m | same | https://en.wikipedia.org/wiki/Tupolev_Tu-160 | agree |
| RU_BMR_TU160 | missile load | 2 bays x 6 = 12 Kh-55SM or Kh-101/102 | same | Wikipedia Tu-160; TWZ bomber trio | agree |
| RU_BMR_TU160 | fleet | ~18 operational; 2 Tu-160M + 2 Tu-160M2 (Jul 2025) | same | Wikipedia Tu-160 | agree |
| RU_BMR_TU160 | radar | Obzor-K | Obzor-K ("Clam Pipe") | Wikipedia Tu-160 | agree |
| RU_MPA_TU142 | length / span / height (M3) | 53.08 / 50 / 12.12 m | same | https://en.wikipedia.org/wiki/Tupolev_Tu-142 | agree |
| RU_MPA_TU142 | fuselage stretch | ~2 m | 1.7 m + 0.3 m = 2.0 m | Wikipedia Tu-142 | agree |
| RU_MPA_TU142 | elevator +14%; turrets | +14%; dorsal/ventral deleted, tail 2 x 23 mm retained | same | Wikipedia Tu-142 | agree |
| RU_MPA_TU142 | bay load / typical load | 9,000 kg; 3 torpedoes + RGB-75/15/25/55 | 9,000 kg; 3 torpedoes + 66/44/10/15 sonobuoys | https://theaviationist.com/2020/03/07/enjoy-these-close-up-shots-of-russian-navy-tu-142-bear-f-aircraft-intercepted-today-by-the-royal-air-force/ | agree (Wikipedia gives 9,000 kg for the Tu-95PLO only) |
| RU_MPA_TU142 | NATO names | MK = Bear-F Mod 3; MZ/M3 = Mod 4; MR = Bear-J | MK = Mod 3; M3 = Mod 4; MR = Bear J | Wikipedia Tu-142; The Aviationist 2020 | agree |
| RU_MPA_TU142 | Korshun "Wet Eye" teardrop; MAD fin tip (not Mod 1); Mod 4 nose ECM and waveguides; MR thimble nose, ventral TWA housing, fin-top antenna, satcom | as stated | all stated in captions | https://aviadejavu.ru/Site/Arts/Art62384.htm | agree |
| RU_MPA_TU142 | in service | 29 | 29 Tu-142M3/MR/MK, but the same page reports 2 Tu-142 claimed destroyed at Taganrog 30 May 2026 | Wikipedia Tu-142 | agree, stale (F6) |
| RU_MPA_TU142 | 2 Jul 2026 HMS Prince of Wales sonobuoy drop | stated as fact | not in any cited source; Wikipedia Tu-142 has no such incident | none of the entry sources | unsupported (F1) |
| RU_MPA_IL38N | length / span / height; engines | 40.185 / 37.4 / 10.17 m; 4 x AI-20M | same | https://en.wikipedia.org/wiki/Ilyushin_Il-38 | agree |
| RU_MPA_IL38N | wing moved forward | 3 m | ~3 m | Wikipedia Il-38 | agree |
| RU_MPA_IL38N | Il-38N "three-decker" nose; RF-75355 rolled out July 2014 in dark grey; 5 ordered | as stated | as stated | https://aviadejavu.ru/Site/Arts/Art10200.htm | agree (rolled out, not "delivered": F9) |
| RU_MPA_IL38N | numbers | 2017 report of 30; ~8 per others | 30 (Feb 2017 report); 8 delivered "needs verification" | Wikipedia Il-38 | agree |
| RU_MPA_IL38N | Dec 2025 drone damage at Yeysk | Yeysk | Wikipedia says Yeysk, but the cited source title says Novorossiysk | Wikipedia Il-38 | partly (F8) |
| RU_AEW_A50U | length / span / height; rotodome; engines | 46.6 / 50.6 / 14.8 m; 9 m; D-30KP | same (A-50E) | https://en.wikipedia.org/wiki/Beriev_A-50 | agree |
| RU_AEW_A50U | A-50U delivered | 8 by Sept 2023 | 8 by Sept 2023 | Wikipedia A-50 | agree |
| RU_AEW_A50U | losses | 14 Jan 2024 "37 red", 23 Feb 2024 "42 red", Spiderweb Jun 2025 | same | Wikipedia A-50; https://theaviationist.com/2026/06/01/russia-fielded-a-new-a-50u/ | agree |
| RU_AEW_A50U | remaining / new aircraft | 3-4 to 5-7; new A-50U pictured May 2026, bort blurred | Aviationist: 5-7, image 31 May 2026, bort blurred; BBC (via Wiki) 4 left | same | agree |
| RU_AEW_A50U | SATCOM dome; dark-grey A-50U "only example"; LCD/DSP upgrades | as stated | as stated | https://www.twz.com/air/russia-building-more-dated-a-50-radar-planes-is-desperate-but-may-be-necessary | agree |
| RU_HELO_KA27 | rotor / length / height | 15.8 / 11.3 / 5.5 m | same | https://en.wikipedia.org/wiki/Kamov_Ka-27 | agree |
| RU_HELO_KA27 | gear; flotation; PL sonar-or-MAD; Ka-27M FH-A AESA under fuselage | as stated | same | Wikipedia Ka-27 | agree |
| RU_HELO_KA27 | shore units 830th / 396th / 175th / 25th | as stated | same | Wikipedia Russian Naval Aviation | agree |
| RU_HELO_KA27 | APR-3 torpedo | APR-3 | Wikipedia lists AT-1M, VTT-1, UMGT-1, APR-2 (no APR-3) | Wikipedia Ka-27 | unsupported example (F10) |
| RU_HELO_KA31 | rotor / length / height | 15.9 / 12.5 folded (11.25 fuselage) / 5.6 m | same | https://en.wikipedia.org/wiki/Kamov_Ka-31 | agree |
| RU_HELO_KA31 | E-801 antenna; rpm; stowage; retractable gear | ~6 x 1 m; 6 rpm; folds flat; retractable | same | Wikipedia Ka-31 | agree |
| RU_HELO_KA31 | Russian numbers | 2 prototypes on Kuznetsov; 2 Ka-31R for Mistral; 8 cancelled | same (Ka-31R delivered 2012) | Wikipedia Ka-31 | agree |
| RU_HELO_KA52K | pylons; folding; first flight; 4 pre-series | 4 vs 6; folding rotor/wings; 7 Mar 2015; 4 | same; also option for 28 more; ready for series production Sept 2020 | https://en.wikipedia.org/wiki/Kamov_Ka-50 | agree |
| RU_HELO_KA52K | Kuznetsov from Aug 2016; Kh-35 at IMDS 2015; Kulakov caption; Arbalet | as stated | same | https://www.armyrecognition.com/focus-analysis-conflicts/navy/naval-technology/analysis-ka-52k-katran-naval-helicopter-passes-first-set-of-maritime-trials | agree |
| RU_HELO_KA52K | cannon | 2A42 30 mm side-mounted | 2A42 semi-rigid side mount (2A42-1 per Naval Tech) | Wikipedia Ka-50; https://www.naval-technology.com/projects/ka-52k-katran-helicopter/ | agree |
| RU_UAV_FORPOST | length / span / height / MTOW | 5.85 / 8.55 / 1.25 m / 450 kg | same (Searcher II Mk3; www1.ru for Forpost) | https://en.wikipedia.org/wiki/IAI_Searcher ; https://www1.ru/en/news/2026/04/09/bespilotniki-forpost-sledili-za-uceniiami-korablei-baltiiskogo-flota.html | agree |
| RU_UAV_FORPOST | Forpost-R first flight; engine | 2019; APD-85 | late Aug 2019; APD-85 (www1.ru) | same | agree |
| RU_UAV_FORPOST | modernised Forpost-R wing | longer wing, no figure | larger span, composite caisson, no figures | https://www1.ru/en/news/2025/11/19/uzga-modernizirovala-bespilotnik-forpostr-povysiv-gruzopodieemnost-i-dalnost-poleta.amp.html | agree |
| RU_UAV_FORPOST | Orion-E dims | 8 m / 16 m / 1,150 kg | same | https://en.wikipedia.org/wiki/Kronshtadt_Orion | agree |
| all | key_proportions ratios | e.g. Su-24 1.28 / 2.17 / 0.27; Tu-160 0.97 / 1.52 / 0.24; Ka-27 1.40 / 0.49 | recomputed from the figures above: all match to 2 dp | - | agree |

## Citation audit

| Source id | Claim checked | Result |
|---|---|---|
| wiki-su-24 | dims, sweep, 9 hardpoints, MR sensors, naval numbers | supports |
| ipms-su24m-syrian-warriors | "gray and white scheme is the standard one for the Su-24"; white numbers with fine red surround / stencil lines; lighter-grey overpaint patches; mission tallies | supports |
| theworldwars-vvs-modern-camo | Su-24 Blue-Gray possibility, sand 1970s scheme; Tu-22M white undersides; Tu-160 all-white; Il-38 Blue-Gray; Il-38N Dark Eggplant; A-50 Aeroflot style and eggplant; helicopters Blue-Gray / lighter Eggplant; Tu-95 tan rear wheels; Tu-95/142 NMF, some painted grey | supports |
| theworldwars-vvs-modern-camo | Tu-95 "Red 16 Velikiy Novgorod is quoted as overall grey"; "lacquered aluminium" | **does not support**: I read the whole page (both parts) and neither phrase appears (F2) |
| modelingmadness-tu95ms | Red 15 / Red 21, unpainted metal with light-grey exhaust panels, black prop anti-icing boots, cowling patches | supports (no Red 16) |
| arc-tu22m3-shapiro | Tu-22M3 bort/registration pairs "RF-95955 / 44 red", "RF-94137 / 36 red" at Shaykovka | **does not support**: this is a 1/144 model build with no real-aircraft identifiers (F3). It does support "light sky grey" upper surfaces and aluminium leading edges |
| fas-tu-22m | 24,000 kg; 1-3 Kh-22 | supports. It does not mention the Kh-15 rotary launcher, the PN-A radar or the Flight International fin-root fairing |
| aft-tu95ms | 49.6 m length, 13.3 m height | supports |
| twz-bomber-trio-2020 | Tu-160 12+12 display; Tu-95MS 6 Kh-55SM + 8 Kh-101/102, four twin pylons; MS16 10 external | supports |
| wiki-tu-142 / airintl-2002-08-tupolevs-bear / aviationist-tu142-2020 | dims, stretch, turrets, MAD, Mod 4 features, Bear-J features, 9,000 kg, sonobuoy mix | support |
| (entry sources) | Tu-142MK sonobuoys near HMS Prince of Wales, 2 July 2026 | **no cited source contains it** (F1) |
| airintl-2014-09-novella | three-decker nose, RF-75355 rolled out July 2014 in dark grey, 5 ordered, FAB-250 and RGB-1A photos | supports |
| wiki-a-50 / twz-a50-2024 / aviationist-a50u-2026 | dims, rotodome, 8 A-50U, 2024 losses, SATCOM dome, "only example ... dark gray", May 2026 image with blurred bort, 5-7 remaining | supports |
| wiki-ka-27 / wiki-ka-31 / wiki-russian-naval-aviation | dims, gear, sensors, units, Ka-31 numbers | supports (except APR-3, F10) |
| wiki-ka-50 / navaltech-ka52k / armyrec-ka52k-trials-2017 | 4 vs 6 pylons, first flight, Kuznetsov 2016, Kh-35 IMDS, Kulakov caption | supports |
| www1-forpost-baltic-2026 | 5.85 m / 8.55 m / 450 kg; APD-85; Baltic Fleet use | supports (no height figure; height comes from wiki-iai-searcher) |
| www1-forpost-r-upgrade-2025 | longer new wing | supports |
| (masts_and_sensors) "www1.ru 2025 headline" | radar for Kalibr targeting on a "Forpost-RU" | **not in the cited www1 upgrade article**, and no source id is given for it (F4) |
| crwflags-ru-af | 2010 blue-bordered star; 2013 red-outline stars | supports. It does not describe a naval-aviation roundel, but the file attributes that to Wikipedia, which does say "since 2010" |

Audited: 30 claim/source pairs. Failed: 4 (F1-F4).

## Findings

**F1 (major), RU_MPA_TU142, silhouette.** "On 2 July 2026 a Tu-142MK dropped sonobuoys near HMS Prince of Wales in the Norwegian Sea" is stated as fact. None of the entry's sources contains it (wiki-tu-142, airintl-2002-08, aviationist-tu142-2020, theworldwars), and the Wikipedia Tu-142 page records no such incident. My WebSearch budget was used up, so I could not test it independently. Correction: cite the actual report, or remove the claim. Evidence that the cited source lacks it: https://en.wikipedia.org/wiki/Tupolev_Tu-142

**F2 (minor), RU_BMR_TU95MS, paint.hull.** The file attributes "Red 16 Velikiy Novgorod ... overall grey" and the phrase "lacquered aluminium" to TheWorldWars.net. Neither appears on that page. What the page says is that the aircraft are natural metal, that "A number of Tu-95/142s have been seen recently with their NMF fuselage painted a gray", and that the rear wheels were tan. Correction: drop the Red 16 example, or cite where it actually comes from, and change "lacquered aluminium" to "natural metal finish". http://www.theworldwars.net/resources/file.php?r=camo_vvsmod

**F3 (minor), RU_BMR_TU22M3, paint.pennant_style.** The bort/registration pairs (RF-95955 "44 red", RF-94137 "36 red", Shaykovka) do not appear in any cited source. arc-tu22m3-shapiro is a model build with no real identifiers, and FAS has none either. Correction: cite a photo source or remove the specific numbers. https://www.aircraftresourcecenter.com/Gal3/2801-2900/Gal2833-Tu-22M3-part1-Shapiro/00.shtm

**F4 (minor), RU_UAV_FORPOST, masts_and_sensors.** The "Forpost-RU" Kalibr-targeting radar is attributed to a "www1.ru 2025 headline", but no source id is given. The cited www1 2025 article (www1-forpost-r-upgrade-2025) covers only the new wing and composite structure and does not mention any radar. Correction: add the real source or delete the sentence. https://www1.ru/en/news/2025/11/19/uzga-modernizirovala-bespilotnik-forpostr-povysiv-gruzopodieemnost-i-dalnost-poleta.amp.html

**F5 (minor), RU_STK_SU24M, silhouette.** "Up to about 30 Su-24M and 10 Su-24MR (2024)" is given with no caveat. The Russian Naval Aviation page says the Saki 43rd regiment was "decimated" in August 2022 and reports 10-20 Su-24MR war losses. Correction: note the losses and mark the count as uncertain and probably lower. https://en.wikipedia.org/wiki/Russian_Naval_Aviation

**F6 (minor), RU_MPA_TU142, silhouette.** The "29 in service" figure omits the claim, on the same Wikipedia page, that two Tu-142s were destroyed at Taganrog on 30 May 2026 (possibly already unflyable). Correction: add the caveat. https://en.wikipedia.org/wiki/Tupolev_Tu-142

**F7 (minor), several entries, confusable_with.** These platform_ids are not in roster.json: RU_HELO_KA29, RU_ISR_IL20, RU_AEW_A100, RU_UAV_ORLAN10, RU_UAV_ORION and RU_HELO_KA52. SCHEMA §7 allows pattern-following ids, but the cross-references will not resolve. Correction: add them to the roster, or mark them as non-roster. (Roster file: /Users/tje/newwarship/data/navaldb/roster.json)

**F8 (minor), RU_MPA_IL38N, silhouette.** The December 2025 drone damage is placed at Yeysk as fact. Wikipedia notes that the cited source's title says Novorossiysk. Correction: say the location is uncertain (Yeysk or Novorossiysk). https://en.wikipedia.org/wiki/Ilyushin_Il-38

**F9 (minor), RU_MPA_IL38N, silhouette.** "The first was delivered in 2014" goes beyond the source, which says RF-75355 was rolled out in July 2014. Also, the "about 8 delivered" figure is flagged as needing verification on Wikipedia. Correction: change "delivered" to "rolled out". https://aviadejavu.ru/Site/Arts/Art10200.htm

**F10 (minor), RU_HELO_KA27, weapons_layout.** The file gives "APR-3 rocket-torpedo" as an example Ka-27 store, but the cited Wikipedia page lists AT-1M, VTT-1, UMGT-1 and APR-2 (not APR-3). Correction: use APR-2, or cite a source for APR-3. https://en.wikipedia.org/wiki/Kamov_Ka-27

**F11 (minor), RU_HELO_KA52K, silhouette/status.** Two points are missing from the status. First, the Navy option for 28 more aircraft. Second, the September 2020 note is phrased as "reported ready for series production", which is the same as the source and fine, but the Egypt export Ka-52K order (46, Dec 2015, per Naval Technology) is not mentioned. This matters because the Egyptian aircraft are the main Ka-52K-family airframes actually built. https://en.wikipedia.org/wiki/Kamov_Ka-50 ; https://www.naval-technology.com/projects/ka-52k-katran-helicopter/

**F12 (minor), RU_AEW_A50U, aviation_facilities.** The file names only the "144th Independent AEW Regiment / 2457th Air Base". Wikipedia attributes the 2024 losses to the 610th CBP i PLS at Ivanovo Severny and says the sources disagree about which unit operates the type. Correction: note the ambiguity. https://en.wikipedia.org/wiki/Beriev_A-50

### Confirmed and noteworthy

- The Orion/Forpost lumping is correctly flagged.
- The Tu-95MS length disagreement (46.2 m vs 49.6 m) is correctly recorded.
- The paint hex values are correctly labelled as colour-name-derived and low-confidence, and they are left empty where nothing was found (Ka-52K, Forpost).
- No misidentified or non-existent system was found.

## Resolution

Fix pass 2026-12-08. WebSearch and WebFetch both worked. Some photo-database pages (AirHistory.net, Airfighters.com) and USNI News returned HTTP 403, so those facts rest on search-result summaries and are labelled as such. Validator after the fixes: 0 errors, 0 warnings.

- **F1 (Tu-142 / HMS Prince of Wales): rejected as a factual error, accepted as a citation failure.** The incident is real. The Aviationist (6 Jul 2026, https://theaviationist.com/2026/07/06/russian-tu142-hms-pwls/) gives the date as 2 July 2026, the aircraft as a Tu-142MK and the location as the Norwegian Sea. USNI, TWZ, UKDJ and ITV reported it too, and the BBC carried the UK MoD figure of 10 sonobuoys. I kept the sentence, added the F-35B intercept and the sonobuoy count, and added source `aviationist-tu142-pwls-2026`.
- **F2 (Tu-95MS paint): accepted.** A search turned up nothing linking "Red 16" to Velikiy Novgorod or to an overall grey scheme, so I removed that example. "Lacquered aluminium" now reads "natural metal finish (NMF)" in the Tu-95MS hull text and in the shared paint-note wording. The grey-overpaint sentence now paraphrases what TheWorldWars.net actually says.
- **F3 (Tu-22M3 bort numbers): accepted in part.** I found nothing tying RF-95955 to "44 red". AirHistory.net lists RF-95955 only at Kubinka, with no code, so I removed that pair. RF-94137 / "36 red" is confirmed by AirHistory.net (MAKS 2017) and by an Airfighters.com listing (Shaykovka, 27 Jun 2012), both seen in search results because the pages returned 403. I kept that pair and added source `airhistory-rf94137`, with reliability C.
- **F4 (Forpost-RU Kalibr radar): accepted, re-cited.** The claim comes from www1.ru, 24 Feb 2025 (https://www1.ru/news/2025/02/24/dron-forpost-ru-polucit-malogabaritnye-rls-dlia-navedeniia-kalibrov-i-barraziruiushhie-boepripasy.html), which quotes the expert E. Damantsev: a small X-band AESA side-looking radar to give target designation for Kalibr-NK/PL. I rewrote the sentence to attribute the claim, mention the IDEX-2025 radar version, and mark it as planned, not in service. Added source `www1-forpost-ru-radar-2025`.
- **F5 (Su-24 numbers): accepted.** I added the RNA-page caveat (Saki "decimated" in August 2022, 10-20 Su-24MR losses, at least 100 Su-24s in reserve) and marked the count as uncertain and probably lower. The page was re-read on WebFetch.
- **F6 (Tu-142 count): accepted.** The count now says the figure of 29 comes from a 2018 source. I added the Ukrainian Unmanned Systems Forces claim of 30 May 2026 that two Tu-142s were destroyed at Taganrog, "possibly unflyable" beforehand, as confirmed on Wikipedia.
- **F7 (non-roster confusable ids): accepted, by marking.** The task allowed me to edit only this file, so I did not add the ids to roster.json. Each `tell` for RU_HELO_KA29, RU_ISR_IL20, RU_AEW_A100, RU_UAV_ORLAN10, RU_UAV_ORION and RU_HELO_KA52 now starts with "(Not in the roster, id coined here.)", following the convention used in other visual files. Adding these ids to the roster is left as a follow-up.
- **F8 (Il-38N damage location): accepted.** The text now says Wikipedia gives Yeysk but its cited source title says Novorossiysk, so the location is uncertain.
- **F9 (Il-38N "delivered"): accepted.** I changed "delivered" to "rolled out (RF-75355, July 2014)". The figure of 8 is now attributed to Wikipedia, with its "verification needed" tag noted.
- **F10 (APR-3): accepted.** The text now uses Wikipedia's list: AT-1M, VTT-1, UMGT-1 Orlan or APR-2 Yastreb, plus 6-8 depth charges on the Ka-27PL.
- **F11 (Ka-52K status): accepted in part.** I added the Navy's option for 28 more aircraft and the September 2020 readiness date, and noted that no series order is confirmed. On Egypt, the sources conflict: Naval Technology says 46 Ka-52K were agreed in December 2015, but Wikipedia says the Egyptian Ka-52s are land-based variants, not Ka-52Ks. I therefore recorded the Egyptian aircraft as disputed and did not adopt the judge's claim that they are the main Ka-52K-family airframes built.
- **F12 (A-50 unit): accepted.** `aviation_facilities` now sets out the disagreement between the 2457th Aviation Base and the 144th Regiment over which is the only operator. It also notes that the aircraft lost in 2024 were tied to the 610th CBP i PLS at Ivanovo Severny.
