# Judge report: ru/visual.3.json (Russia, visual reference, part 3)

Judge date: 2026-12-08. File audited as found; not edited.
Validator: `node scripts/navaldb-validate.mjs data/navaldb/ru/visual.3.json`: 1 file, 13 entries, 0 errors, 0 warnings. This is a visual file with no datums, so the confidence and estimate rules apply only loosely. Each entry's hex colours are correctly flagged as eyeball estimates.

Web access: WebFetch worked for the whole audit. WebSearch was not available because the shared per-turn search budget was already used up when this judge started. Every check below therefore comes from pages I opened directly with WebFetch, mostly the file's own cited pages plus Wikipedia, FAS, Covert Shores, TWZ, Army Recognition, Naval Technology, Air Power Australia and Barents Observer. I could not search independently for post-2023 Victor III status or for a current Su-35S inventory, and those items are marked unverified. Two cited pages returned HTTP 403 and could not be checked: Naval News (Z marking) and The National Interest (Victor III pod size).

## Verdict

This is a careful, mostly accurate file. The hull and airframe dimensions I re-checked all match their sources: Victor III, Borei, Delta IV, Kilo 877 and 636, Lada, Belgorod, Su-33, MiG-29K, Su-30SM, MiG-31 and Su-34. Boat lists and status are current to 2025-2026, for example Knyaz Pozharskiy commissioned on 24 Jul 2025, Velikiye Luki commissioned on 16 Dec 2025, Kolpino damaged in Dec 2025, and two Su-33s seen at Severomorsk-3 in the Sept 2026 Barents Observer report. Where the file did not have text sources, it says so honestly. The main problems are:

- **MiG-31K description.** The external description of the Kinzhal carrier is taken from a TWZ article about a different aircraft ("81 Blue", believed to carry an anti-satellite or space-launch rocket, not Kinzhal).
- **Victor III pod.** The pod is called "unique to Victor III", which contradicts the entry's own confusable-with notes and Wikipedia: the same pod was later adopted on Sierra and Akula.
- **Victor III incident.** The pod-photographing incident is wrongly attributed to "USS Drum". It was USS McCloy in October 1983.
- **Belgorod hatches.** The claim that the Granit hatch rows were removed is cited to Covert Shores, which does not say so.
- **MiG-31 naval units.** The units are misassigned.

None of these would break a simulation, but the MiG-31K description would mislead an artist. Score: 7.5/10.

## Figures independently checked

| Entry | Field / figure | File value | My value | Source | Result |
|---|---|---|---|---|---|
| RU_SSN_VICTOR3 | length | 106-107 m | 107.1 m (infobox) / 106 m (text) | https://en.wikipedia.org/wiki/Victor-class_submarine | agree |
| RU_SSN_VICTOR3 | beam / draught | 10 m / 7 m | 10 m / 7 m | same | agree |
| RU_SSN_VICTOR3 | submerged displacement | 7,250 t | 7,250 t | same | agree |
| RU_SSN_VICTOR3 | torpedo tubes | 533 + 650 mm | 4 x 533 + 2 x 650 mm | same | agree |
| RU_SSN_VICTOR3 | propellers | 1 x 7-blade or 2 x 4-blade (unresolved) | same wording | same | agree (honestly flagged) |
| RU_SSN_VICTOR3 | survivors | Obninsk, Tambov; Daniil Moskovsky to decommissioning 2022 | Tambov back at Ura Guba 20 Dec 2022, still testing; Obninsk in a 2017 exercise; K-414 sent for decommissioning Nov 2022 | https://www.thebarentsobserver.com/security/nuclear-sub-returns-to-russian-arctic-base-after-7-years-upgrade/162767 | agree (status as of 2023; not re-verified for 2026) |
| RU_SSN_VICTOR3 | fin-top pod uniqueness | "unique to Victor III" | the design was "later adopted for the Sierra and Akula classes" | https://en.wikipedia.org/wiki/Victor-class_submarine | **disagree** |
| RU_SSN_VICTOR3 | pod-photographing incident | "USS Drum collision with K-324" | K-324's array tangled with frigate USS McCloy, Oct 1983 | same | **disagree** |
| RU_SSBN_BOREI | L / B / T | 170 / 13.5 / 10 m | 170 / 13.5 / 10 m | https://en.wikipedia.org/wiki/Borei-class_submarine | agree |
| RU_SSBN_BOREI | submerged displacement | 24,000 t | 24,000 t | same | agree |
| RU_SSBN_BOREI | SLBM tubes | 16 Bulava | 16 (both 955 and 955A) | same; https://hisutton.com/Borei-A.html | agree |
| RU_SSBN_BOREI | torpedo tubes | 8 (955) / 6 (955A) | 8 / 6 | Wikipedia; Covert Shores | agree |
| RU_SSBN_BOREI | decoy tubes | six REPS-324 | six 533 mm SPETS tubes housing REPS-324 | https://hisutton.com/Borei-A.html | agree |
| RU_SSBN_BOREI | 955A stern changes | endplates, all-moving rudders, towed array moved from upper rudder to starboard hydroplane | same | https://hisutton.com/Borei-A.html | agree |
| RU_SSBN_BOREI | 955A turtle back | smoother, more angled | "faired in to a smoother, more angled cross-section" | same | agree |
| RU_SSBN_BOREI | 955A sail differs | yes | Wikipedia: "different sail geometry"; Covert Shores does not list it | Wikipedia | agree (Wikipedia only) |
| RU_SSBN_BOREI | boat list / dates | K-555 24 Jul 2025; Donskoy 2026; Potemkin 2028 | same | Wikipedia | agree |
| RU_SSBN_DELTA4 | L / B / T | 167 / 12 / 8.8 m | 167 / 12 / 8.8 m | https://nuke.fas.org/guide/russia/slbm/667BDRM.htm | agree |
| RU_SSBN_DELTA4 | displacement | 11,740 / 18,200 t | 11,740 / 18,200 t | same | agree |
| RU_SSBN_DELTA4 | tubes / torpedo tubes | 16 / 4 x 533 | 16 / 4 x 533 | same | agree |
| RU_SSBN_DELTA4 | propeller blades | 5 vs 7 conflict noted | FAS text says 5, FAS table says 7 | same | agree (conflict correctly recorded) |
| RU_SSBN_DELTA4 | sonar / buoys | Skat-VDRM / 2 buoys | same | same | agree |
| RU_SSBN_DELTA4 | boat status | 4 active 2025, Karelia modernised 2026, BS-64 converted, K-84 inactive | same | https://en.wikipedia.org/wiki/Delta-class_submarine | agree |
| RU_SSK_KILO | L / B / T | 72.6 / 9.9 / 6.2 m | same | https://en.wikipedia.org/wiki/Kilo-class_submarine | agree |
| RU_SSK_KILO | displacement | 2,325 / 3,075 t | same | same | agree |
| RU_SSK_KILO | propeller | 6-blade (877) | Wikipedia 6-blade; Naval Technology page (877EKM/636) says 7-blade | Wikipedia; https://www.naval-technology.com/projects/kilo877/ | agree (conflict not noted) |
| RU_SSK_KILO | SAM | 8 Strela-3/Igla | 8 Strela-3 or Igla | Naval Technology | agree |
| RU_SSK_KILO | bow planes near midships | yes | "close to the midship" | Naval Technology | agree |
| RU_SSK_KILO | Dmitrov fleet | Baltic | Wikipedia table (as fetched) lists B-806 Dmitrov under the Black Sea Fleet | Wikipedia | **disagree with cited source** (unresolved) |
| RU_SSK_KILO636 | L / B | 73.8 / 9.9 m | same | Wikipedia; Army Recognition | agree |
| RU_SSK_KILO636 | displacement | 2,350 / 3,950 t (AR 3,100) | Wikipedia 3,950; AR 3,100; NavalTech 3,950 | Wikipedia; https://www.armyrecognition.com/military-products/navy/submarines/attack-submarines/improved-kilo-class-type-636 | agree (conflict recorded) |
| RU_SSK_KILO636 | Kalibr | ~4, through 2 tubes | 4; two of six tubes (Sept 2022 report) | Wikipedia | agree |
| RU_SSK_KILO636 | SAM | 8 Igla-1 | 8 x 1 Igla-1 | Army Recognition | agree |
| RU_SSK_KILO636 | boat list / pennants | B-261, 237, 262, 265, 268, 271; B-274, 603, 602, 588, 608, Yakutsk | same | Wikipedia | agree |
| RU_SSK_KILO636 | Rostov / Kolpino status | claimed sunk Aug 2024 / UK MoD: significantly damaged | same | Wikipedia | agree |
| RU_SSK_LADA | L (oa/wl) / B / T | 72 (66.8-67) / 7.1 / 6.5 m | 72 / 67 (Wiki) or 66.8 (AR) / 7.1 / 6.5-6.6 m | https://en.wikipedia.org/wiki/Lada-class_submarine; https://www.armyrecognition.com/military-products/navy/submarines/attack-submarines/project-677-lada-class-submarine | agree |
| RU_SSK_LADA | displacement | 1,765 / 2,700 t | 1,765 / 2,700 (AR 2,650-2,740) | same | agree |
| RU_SSK_LADA | sail planes, cruciform stern, Molniya coating, single hull | yes | all stated by Army Recognition | AR | agree |
| RU_SSK_LADA | boats | B-585 decommissioned 5 Feb 2024; B-586 31 Jan 2024 NF 161st Div; B-587 16 Dec 2025 Baltic | same | Wikipedia; https://www.twz.com/sea/first-of-russias-new-diesel-electric-submarines-enters-service | agree |
| RU_SSAN_BELGOROD | length | 184 m | 184 m | https://en.wikipedia.org/wiki/Russian_submarine_Belgorod | agree |
| RU_SSAN_BELGOROD | beam | 15 m (uncertain) | 15 m infobox | same | agree (flag kept) |
| RU_SSAN_BELGOROD | submerged displacement | ~30,000 t | infobox gives 24,000 **and** 30,000 t | same | partial (lower figure omitted) |
| RU_SSAN_BELGOROD | bow bay / mid bay | 38 m / ~18 m | 38 m / ~18 m | same | agree |
| RU_SSAN_BELGOROD | Poseidon | up to 6, ~2 m dia, >20 m | 6; ~2 m; >20 m | https://www.hisutton.com/Belgorod-Class-Submarine.html | agree |
| RU_SSAN_BELGOROD | DSRV, wet hangar, Klavesin, midget sub under keel | yes | all stated | same | agree |
| RU_SSAN_BELGOROD | Granit hatch rows replaced (attributed to Covert Shores) | stated | neither Covert Shores page states it; Wikipedia says the missile-tube bay was removed | https://www.hisutton.com/Russian-Navy-Belgorod-Submarines-Evolution.html | **citation does not support** |
| RU_FTR_SU33 | L / span / folded / H | 21.19 / 14.7 / 7.40 / 5.93 m | same | https://en.wikipedia.org/wiki/Sukhoi_Su-33 | agree |
| RU_FTR_SU33 | hardpoints / SVP-24 | 12 / 2016 | 12 / Sept 2016, at least 6 aircraft | same | agree |
| RU_FTR_SU33 | production / inventory | ~two dozen; IISS 40+ conflict noted | Wiki 24 built; IISS 2022 40+; www1.ru "about two dozen" | Wikipedia; https://www1.ru/en/articles/2026/09/11/su-33-skolko-istrebitelei-u-vmf-rossii-i-kakie-rakety-nesut.amp.html | agree |
| RU_FTR_SU33 | Severomorsk-3 count | 2 Su-33 (vs ~dozen pre-2023) | same, article dated 8 Sep 2026 | https://www.thebarentsobserver.com/security/construction-of-fortified-shelters-underway-at-key-northern-fleet-air-base/457492 | agree |
| RU_FTR_SU33 | Hataka colours | Dark Grey-Blue, UN Blue, Faded Blue-Grey; red bays; green rims; white radio-transparent | same | https://www.bnamodelworld.com/hataka-hobby-htk-as83-acrylic-paint-set-ultimate-su-33-flanker-d-in-russian-naval-aviation-service-17mlx-6 | agree |
| RU_FTR_SU33 | bort 70 named Timur Apakidze | stated | Wikipedia mentions "70 red" displayed and Apakidze's 2001 death but does not link them | Wikipedia | unsupported by cited page |
| RU_FTR_MIG29K | L / span / H | 17.3 / 11.99 / 4.4 m | same | https://en.wikipedia.org/wiki/Mikoyan_MiG-29K | agree |
| RU_FTR_MIG29K | deliveries / in service | 20 KR + 4 KUBR by 2016 / ~22 | same | same | agree |
| RU_FTR_MIG29K | intake grilles, no louvres | yes | yes | same | agree |
| RU_FTR_MIG29K | cannon | port LERX | port LERX (TWZ) / port wing root (Wiki) | https://www.twz.com/air/first-russian-mig-29-claimed-destroyed-in-ukraine-but-that-may-not-be-the-whole-story | agree |
| RU_FTR_MIG29K | hardpoints | "count not text-sourced" | 9 | Wikipedia | completeness gap |
| RU_FTR_MIG29K | 100th OKIAP base | Severomorsk-3 | Severomorsk-3 (re-formed at Yeysk Dec 2015) | https://en.wikipedia.org/wiki/100th_Independent_Shipborne_Fighter_Aviation_Regiment | agree |
| RU_FTR_SU30SM | L / span / H | 21.935 / 14.7 / 6.36 m | same | https://en.wikipedia.org/wiki/Sukhoi_Su-30SM | agree |
| RU_FTR_SU30SM | naval numbers | ~17 SM + 8+ SM2 (2024), +2 in 2025 | same | same | agree |
| RU_FTR_SU30SM | SM2 engine / radar | AL-41F1S / Irbis-E | same | same | agree |
| RU_FTR_SU30SM | losses | Mar 2022, Saki Aug 2022 (>=3), Sep 2024, May 2025 | same; Sep 10-11 2024, 43rd regiment | Wikipedia; https://www.twz.com/air/russian-su-30sm-flanker-crashes-in-black-sea-ukraine-says-they-shot-it-down-with-manpads | agree |
| RU_FTR_SU30SM | 2015 scheme | two-tone dark grey, St Andrew flag by cockpit, 40/41 | same | https://www.armyrecognition.com/archives/archives-naval-defense/naval-defense-2015/two-new-sukhoi-su-30sm-for-russian-navy-black-sea-fleet-naval-aviation-regiment | agree |
| RU_FTR_SU35S | external differences | no canards, no dorsal airbrake, smaller tails/boom, TVC, OLS-35 | same | https://en.wikipedia.org/wiki/Sukhoi_Su-35 | agree |
| RU_FTR_SU35S | dimensions 21.9 / 15.3 / 5.9 m | stated | specs section not retrievable in fetch | - | unverified |
| RU_FTR_SU35S | ~110 in inventory Dec 2022 | stated | not found on the page; infobox gives 155+ built overall | Wikipedia | unverified |
| RU_FTR_SU35S | Cybermodeler schemes / borts | eggplant grey then Su-27-style pattern; borts 01-07; 06/25 23rd IAP | same (also 04, 08) | https://cybermodeler.com/hobby/decals/beg/decal_beg_48039.shtml | agree |
| RU_FTR_MIG31 | L / span / H / MTOW | 22.62 / 13.456 / 6.456 m / 46,200 kg | same | https://en.wikipedia.org/wiki/Mikoyan_MiG-31 | agree |
| RU_FTR_MIG31 | MiG-31I tests completed | Apr 2024 | Apr 2024 | same | agree |
| RU_FTR_MIG31 | naval inventory 2020 | 10 B/BS + 22 BM, in 174th Monchegorsk and 865th Yelizovo | 10 B/BS + 22 BM, all at the 7060th Air Base, Yelizovo; Wikipedia Naval Aviation page says the 865th is "not affiliated" with Naval Aviation | Wikipedia MiG-31; https://en.wikipedia.org/wiki/Russian_Naval_Aviation | **disagree (unit attribution)** |
| RU_FTR_MIG31 | MiG-31K externals (no wing pylons, aerials deleted, per TWZ) | stated | the TWZ article describes "81 Blue", which carried a rocket "significantly larger than Kinzhal", likely ASAT/space launch; TWZ names the Kinzhal carrier MiG-31BP | https://www.twz.com/23936/exclusive-russian-mig-31-foxhound-carrying-huge-mystery-missile-emerges-near-moscow | **disagree** |
| RU_FTR_MIG31 | periscope fairing | on BM | TWZ: on BM and BP canopies; Wikipedia: on BSM | same | agree |
| RU_STK_SU34 | L / span / H | 23.34 / 14.7 / 6.09 m | same | https://en.wikipedia.org/wiki/Sukhoi_Su-34 | agree |
| RU_STK_SU34 | built / in action / losses | 212 / ~140 late Oct 2026 / 36-43 | 212 / ~140 / 36 visually confirmed (Feb 2025) to 43 destroyed (Ukrainian intelligence, Oct 2026) | same | agree |
| RU_STK_SU34 | paint | upper dark grey ~FS 36076, lower sky blue ~FS 35250, white radomes, black anti-glare | same | https://ausairpower.net/APA-Su-34-Fullback.html | agree |
| RU_STK_SU34 | Algeria desert scheme 2025 | stated | desert brown/yellow scheme seen mid-May 2025; Su-34ME | Wikipedia | agree |
| (all aircraft) | national star 2010/2013 | blue-bordered star 2010; smaller red-bordered and outline stars from 2013 | same | https://www.crwflags.com/fotw/flags/ru^af.html | agree |

Totals: 72 figures checked, 62 confirmed. Of the other 10, 6 disagree or are unsupported, 3 are unverified, and 1 is a partial match.

## Citation audit (pages opened)

| Source id | Claim checked | Result |
|---|---|---|
| wiki-victor-class | dimensions, pod, tubes | supports. It does **not** support "unique to Victor III" and gives McCloy, not Drum |
| barents-tambov-return-2023 | Tambov return Dec 2022, refit from 2015, K-414 decommissioning | supports |
| nationalinterest-victor3 | pod 30 ft x 8 ft | HTTP 403, could not verify (file already says it saw this only in a search result) |
| wiki-borei-class | dimensions, tubes, boat list, sail geometry | supports |
| hisutton-borei-a | turtle back, endplates, towed array move, 6 tubes, REPS-324 | supports. It does not itself state that the sail changed |
| armyrec-955a-analysis | endplates, flank arrays | supports (thin) |
| navalnews-z-ssbn-2022 | Z on Knyaz Vladimir | HTTP 403, could not verify |
| fas-667bdrm | Delta IV dimensions, tubes, propellers, buoys, Skat | supports |
| wiki-delta-class | boat status, shrouded propellers | supports |
| wiki-kilo-class | dimensions, propellers, boats, 2026 anti-drone fittings | supports, except Dmitrov's fleet (page lists Black Sea, file says Baltic) |
| navaltech-kilo877 | bow planes, tiles, SAM | supports. Gives a 7-blade propeller, which conflicts with the 877 entry's 6-blade figure |
| armyrec-kilo636 | 3,100 t submerged, Igla-1, coating | supports |
| wiki-lada-class | dimensions, boats, Sevastopol navbox | supports |
| twz-kronshtadt-2024 | commissioning, 161st Div, largest bow array | supports |
| armyrec-lada | sail planes, cruciform stern, Molniya, single hull | supports |
| wiki-belgorod | 184 m, 15 m, 38 m and 18 m bays, delivery 8 Jul 2022, 29th Div | supports. Also gives 24,000 t, which the file omits |
| hisutton-belgorod-class | Poseidon size, DSRV, wet hangar, midget sub | supports |
| hisutton-belgorod-evolution | "Granit hatch rows replaced" | **does not support** (says Poseidon carried "in place of" Granit in an illustration; says nothing about hatches) |
| wiki-su33 | dimensions, hardpoints, SVP-24, IISS 40+ | supports. Does not link bort 70 to Apakidze |
| www1ru-su33-2026 | "about two dozen" production | supports |
| hataka-as83-su33 | colour call-outs | supports |
| barents-severomorsk3-2026 | 2 Su-33s seen | supports |
| wiki-mig29k | dimensions, 20+4, 22, grilles | supports |
| twz-mig29kr-kacha | dark grey, KR/KUBR, pad, port LERX cannon | supports, but it was satellite imagery; the file says "filmed" |
| wiki-100-okiap | Severomorsk-3 | supports |
| wiki-su30sm | dimensions, SM2, numbers, losses | supports |
| armyrec-su30sm-bsf-2015 | two-tone dark grey, St Andrew flag, 40/41 | supports |
| twz-su30sm-loss-2024 | Sep 2024 loss, 43rd regiment | supports |
| wiki-su35 | no canards or airbrake, smaller tails | supports. Specifications and inventory not retrievable |
| cybermodeler-beg48039 | eggplant grey, borts | supports |
| wiki-mig31 | dimensions, MiG-31I, 10+22 | supports figures, **contradicts** the unit attribution |
| wiki-ru-naval-aviation | 174th Monchegorsk MiG-31BM; 865th | 174th supported; page says the 865th is **not** Naval Aviation |
| twz-mig31-kinzhal-carrier | MiG-31K lacks wing pylons and aerials | **does not support**: the aircraft is 81 Blue with a non-Kinzhal (likely ASAT) rocket |
| wiki-su34 | dimensions, 212, 140, losses, desert scheme | supports |
| apa-su34 | FS colour equivalents | supports |
| fotw-ru-af | 2010/2013 star changes | supports |

36 citations audited. 2 clearly fail (twz-mig31-kinzhal-carrier, hisutton-belgorod-evolution). There are also partial failures: wiki-victor-class for the "unique" and "Drum" wording, wiki-ru-naval-aviation for the 865th, wiki-kilo-class for Dmitrov's fleet, and wiki-su33 for bort 70. Two citations were unverifiable (HTTP 403).

## Findings

1. **MAJOR. RU_FTR_MIG31 / silhouette, weapons_layout, sourcing_note.** The file describes the Kinzhal carrier, citing TWZ, as having "no wing missile pylons and some aerials deleted". The TWZ article (29 Sep 2018) describes "81 Blue", which carried a rocket "significantly larger than Kinzhal" that TWZ judged most likely an anti-satellite or space-launch weapon. TWZ also calls the Kinzhal carrier the MiG-31BP, not the MiG-31K. Correction: remove the pylon and aerial claims from the K/I description, or attribute them to the 81 Blue ASAT test aircraft, and note the BP/K naming. Source: https://www.twz.com/23936/exclusive-russian-mig-31-foxhound-carrying-huge-mystery-missile-emerges-near-moscow
2. **MAJOR. RU_SSN_VICTOR3 / distinguishing_features.** The file calls the fin-top towed-array pod "unique to Victor III". Wikipedia says the design was later adopted for the Sierra and Akula classes, and the entry's own confusable_with notes say so too. Correction: "Fin-top towed-array pod (shared with Sierra and Akula; on Victor III the pod sits on a smaller, thinner fin)". Source: https://en.wikipedia.org/wiki/Victor-class_submarine
3. **MINOR. RU_SSN_VICTOR3 / masts_and_sensors.** The file says "USS Drum collision with K-324". Per Wikipedia, in October 1983 K-324's towed array became tangled with that of the frigate USS McCloy, the boat surfaced, and NATO photographed the pod. Correction: replace Drum with McCloy. Source: https://en.wikipedia.org/wiki/Victor-class_submarine
4. **MINOR. RU_SSAN_BELGOROD / superstructure, distinguishing_features.** The statement that the Granit hatch rows are replaced is attributed to Covert Shores, but neither cited Covert Shores page says so. Wikipedia says the cruise-missile tube bay was removed during the refit, so a hatch-free casing is plausible but needs photographic confirmation. Correction: re-cite to Wikipedia and mark the casing appearance as an inference to verify. Sources: https://www.hisutton.com/Russian-Navy-Belgorod-Submarines-Evolution.html, https://en.wikipedia.org/wiki/Russian_submarine_Belgorod
5. **MINOR. RU_SSAN_BELGOROD / silhouette.** The file gives "about 30,000 t submerged", but the Wikipedia infobox gives both 24,000 and 30,000 t. Correction: give 24,000-30,000 t. Source: https://en.wikipedia.org/wiki/Russian_submarine_Belgorod
6. **MINOR. RU_FTR_MIG31 / silhouette.** The file says "Naval Aviation flew 10 B/BS and 22 BM in 2020 (174th Guards regiment Monchegorsk; 865th at Yelizovo)". The MiG-31 article puts the 10+22 at the 7060th Air Base, Yelizovo, and the Russian Naval Aviation article says the 865th is not affiliated with Naval Aviation. The 174th GvIAP at Monchegorsk (MiG-31BM, Northern Fleet) is supported separately. Correction: re-attribute the units. Sources: https://en.wikipedia.org/wiki/Mikoyan_MiG-31, https://en.wikipedia.org/wiki/Russian_Naval_Aviation
7. **MINOR. RU_SSK_KILO / silhouette.** The file places Dmitrov (B-806) in the Baltic, but the cited Wikipedia table lists it under the Black Sea Fleet. Correction: resolve, or note the conflict. Source: https://en.wikipedia.org/wiki/Kilo-class_submarine
8. **MINOR. RU_SSK_KILO / hull.** The file gives a 6-blade propeller for Project 877 and cites Naval Technology alongside Wikipedia. The Naval Technology page (877EKM/636) gives 7 blades. Correction: note the conflict, or drop Naval Technology as a source for this point. Source: https://www.naval-technology.com/projects/kilo877/
9. **MINOR. RU_SSK_KILO636 / confusable_with (Lada).** The tell "cruciform stern" does not discriminate, because the Kilo also has a cruciform stern (the RU_SSK_KILO hull text says so). Correction: use beam (7.1 vs 9.9 m), sail planes versus hull bow planes, and bow shape. Source: https://www.armyrecognition.com/military-products/navy/submarines/attack-submarines/project-677-lada-class-submarine
10. **MINOR. RU_FTR_MIG29K / silhouette.** The file says the aircraft was "filmed at Kacha". TWZ reports satellite imagery of a dark-grey Fulcrum (KR, KUBR or a mockup) on a helicopter pad. Correction: say it was seen in satellite imagery. Source: https://www.twz.com/air/first-russian-mig-29-claimed-destroyed-in-ukraine-but-that-may-not-be-the-whole-story
11. **MINOR. RU_FTR_MIG29K / weapons_layout.** The hardpoint count is left as "not text-sourced", but Wikipedia gives 9. Correction: 9 hardpoints (8 underwing + centreline). Source: https://en.wikipedia.org/wiki/Mikoyan_MiG-29K
12. **MINOR. RU_FTR_SU33 / markings.** The cited Wikipedia page does not link bort 70 to "Major-General Timur Apakidze". It mentions a "70 red" on display and Apakidze's 2001 death separately. Correction: source the naming elsewhere or remove it. Source: https://en.wikipedia.org/wiki/Sukhoi_Su-33
13. **MINOR. RU_SSN_VICTOR3 / confusable_with (Akula).** The file calls the Akula "much larger (about 110+ m)", which overstates the difference from Victor III's 106-107 m hull. The hump and longer, blended sail are the real tells. This comes from recognition knowledge with no source opened; the file admits as much.
14. **MINOR, unverified. RU_FTR_SU35S.** Neither the "about 110 in inventory December 2022" figure nor the 21.9 / 15.3 / 5.9 m dimensions could be found on the cited Wikipedia page as fetched. The infobox gives 155+ built overall. The VKS inventory is stale relative to ongoing 2025-2026 deliveries. Source: https://en.wikipedia.org/wiki/Sukhoi_Su-35
15. **MINOR, stale risk. RU_SSN_VICTOR3.** Obninsk's status rests on a 2017 exercise mentioned in a January 2023 article. Its 2024-2026 status was not confirmed, and I could not search for it in this audit. Source: https://www.thebarentsobserver.com/security/nuclear-sub-returns-to-russian-arctic-base-after-7-years-upgrade/162767

Confirmed and useful as-is: all the submarine dimensions, the Borei 955/955A recognition differences, the Delta IV boat status and propeller conflict, the Kilo and Lada boat lists to Dec 2025, the Belgorod payload layout, all aircraft dimensions (except Su-35S, unverified), the Su-30SM naval scheme and St Andrew flag, the Su-34 FS colour call-outs, and the 2010/2013 star marking history.

## Resolution

Fix pass on 2026-12-08. No earlier fix pass had touched the file. WebFetch and WebSearch both worked. Validator result after the fixes: 0 errors, 0 warnings. Five sources added: wiki-akula-class, navalencyclopedia-victor3, defence24-baltic-sub-2026, airforcetech-su35 and slashgear-su35-fleet-2025.

1. **MiG-31K description: rejected in part, wording corrected.** I re-read the TWZ article of 29 Sep 2018. It does describe 81 Blue as an ASAT-type carrier. It then says the Kinzhal carrier, called MiG-31K by the media and MiG-31BP by the MoD, had "all the same external features as the previously seen 81 Blue except the two chin mounted pitot tubes". Those features are no missile pylons and no large blade aerial. The claim is therefore supported for the Kinzhal carrier. I rewrote it to state exactly that, to name the 81 Blue/ASAT distinction and the BP/K naming, and updated the sourcing note.
2. **Victor III pod uniqueness: accepted.** The text now says the pod was introduced on Victor III and later adopted on Sierra and Akula (Wikipedia), and that on Victor III it sits on a smaller, thinner fin.
3. **"USS Drum": partly rejected, expanded.** Wikipedia does record USS Drum colliding with K-324 in 1981 while trying to photograph the pod, so the original wording was not wrong. The McCloy towed-array entanglement in October 1983, which led to the pod being photographed, is now added alongside it.
4. **Belgorod Granit hatches: accepted.** The text is re-cited to Wikipedia ("removing the cruise missile launch tube bay") and to Covert Shores' "in place of the Granit missiles" wording. The hatch-free casing is now marked as an inference to verify on photographs, in superstructure, weapons_layout and distinguishing_features.
5. **Belgorod displacement: accepted.** Changed to 24,000-30,000 t submerged, with both infobox figures noted.
6. **MiG-31 naval units: accepted.** The 10 B/BS + 22 BM (2020) are now attributed per Wikipedia to the 7060th Naval Aviation Air Base, Yelizovo. The 174th Guards regiment at Monchegorsk (MiG-31BM, re-formed 2019) is kept. The 865th is noted as an Air Force unit, not Naval Aviation.
7. **Dmitrov fleet: rejected.** The Wikipedia table lists Dmitrov as "BF", which is the Baltic Fleet; the Black Sea Fleet is not abbreviated BF. Defence24 (5 Feb 2026) confirms Dmitrov is based at Kronstadt with the 3rd Independent Submarine Division, Leningrad Naval Base, Baltic Fleet. The text now gives that detail and cites Defence24.
8. **Kilo 877 propeller: recorded as a conflict.** Wikipedia gives 6 blades for Project 877 (infobox and text). Naval Technology gives 7 blades in its 877EKM description. The hull text now notes that the 877EKM blade count is disputed.
9. **Kilo 636 vs Lada tell: accepted.** The tell now uses beam (7.1 vs 9.9 m) and sail-mounted versus hull-mounted forward planes, and says the cruciform stern is not a discriminator.
10. **MiG-29K "filmed": accepted.** The text now says the aircraft (or a mockup) was seen in satellite imagery at Kacha.
11. **MiG-29K hardpoints: accepted.** Now 9 hardpoints, per the Wikipedia specifications. The Indian-requirement "13 weapon stations" was not applied.
12. **Su-33 bort 70 / Apakidze: accepted, the claim was softened.** The naming is supported only by a Hobby Master model listing (HA6406, which mislabels the aircraft "Soviet Air Force"). Search results tie Apakidze's fatal crash on 17 Jul 2001 to "70 red". A forum source puts a 2018 honorary naming on bort 88. The text now presents the bort 70 name as a model-maker marking and says the real airframe naming is unconfirmed.
13. **Akula length: accepted, wording corrected.** Wikipedia gives Akula I at 110.3 m and Akula II at 113.3 m, so "about 110+ m" was right but "much larger" was not. The tell now says length is only slightly greater and is not reliable; use the sail shape and hump instead.
14. **Su-35S dimensions and inventory: dimensions confirmed, inventory updated.** Airforce Technology states 21.9 / 15.3 / 5.9 m, and the text now cites it and notes that other sources give 21.95 / 14.75 / 5.90 m. The December 2022 "about 110" figure could not be found on any page, so I replaced it with about 114 (the WDMMA estimate as reported by SlashGear, July 2025). The text also records a May 2026 www1.ru report citing a Western (IISS) estimate of about 130, but that page returned 404 and was seen only in a search result.
15. **Obninsk status: accepted as a stale risk.** No 2024-2026 source confirms Obninsk. Naval Encyclopedia says "2 active 2025" without naming the boats, its last Obninsk entries are from 2016-2017, and it suggests the last two may have left service in 2024-2025. The silhouette text now says Obninsk's current status is unconfirmed.
