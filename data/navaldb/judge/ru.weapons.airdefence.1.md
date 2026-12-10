# Judge report: ru/weapons.airdefence.1.json

Audited 2026-12-08. Validator: `1 file(s), 12 entries, 192 datums (high 47 / medium 92 / low 53; 33 estimates; 23 null) - 0 error(s), 0 warning(s)`.

Web access: WebFetch worked throughout. WebSearch hit its shared per-turn budget on the first query, so the rest of the work was done with WebFetch on pages I chose: the ONI 2015 PDF (text pulled out locally), CSIS Missile Threat, Missilery.info, Wikipedia, Naval Technology, NavWeaps, Army Recognition, TASS, The War Zone and VPK.name. Because of that, no independent top-tier source beyond ONI and CSIS could be found for the CIWS and short-range entries.

## Verdict

This is a careful, well-sourced file. Almost every figure I checked is on the page it cites, and disagreements between sources are usually kept as min/max ranges rather than hidden. No critical errors were found: guidance types, launcher types, cell, drum and ready-round counts, channel counts and platform fits are all correct. The main problem is the Shtil-1 range. The stored value of 50 km is the missile's maximum *flight* range from Missilery.info, not an engagement range. ONI, the only reliability-A source, gives 45 km. The file also claims, without support, that the 32 km figure belongs only to the single-arm launcher. Smaller issues: an inconsistent NATO name for Shtil-1, a minimum-range note that swaps the Wikipedia figures for Shtil-1 and Uragan, a reaction time that drops the Missilery figure, some "high" labels resting on one Missilery (B) source plus Wikipedia (C), and two small platform-fit gaps.

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| S300F | range_km | 75 (75-93) | 75 km kill zone; 93 km Fort limit on 48N6 | https://en.missilery.info/missile/fort ; https://missilethreat.csis.org/defsys/s-300/ | agree |
| S300F | min_range_km | 5 (5-7) | 5 km (Missilery); 7 km (Wikipedia) | https://en.missilery.info/missile/fort ; https://en.wikipedia.org/wiki/S-300_missile_system | agree |
| S300F | max/min altitude | 25,000 / 25 m | 25 km / 25 m | https://en.missilery.info/missile/fort | agree |
| S300F | speed | 2,000 m/s (M5.9) | 2,000 m/s | https://en.missilery.info/missile/fort | agree |
| S300F | max target speed | 1,300 m/s | 1,300 m/s | https://en.missilery.info/missile/fort | agree |
| S300F | targets/missiles per director | 6 / 12 | 6 / 12 | https://en.missilery.info/missile/fort | agree |
| S300F | launch interval | 3 s | 3 s | https://en.missilery.info/missile/fort | agree |
| S300F | warhead / length / diameter | 133 kg / 7.25 m / 0.51 m | 133 kg (5V55) / 7.25 m / 0.51 m | https://missilethreat.csis.org/defsys/s-300/ | agree |
| S300F | drums | B-203A 12 drums, 96 missiles; B-204 8 drums | same | https://en.missilery.info/missile/fort | agree |
| S300FM | range_km | 200 (150-200) | ONI 200 km; Missilery 150 km table, 200 km "maximum flight range" | ONI PDF (govinfo) ; https://en.missilery.info/missile/fort-m | agree |
| S300FM | max/min altitude | 27,000 / 10 (7-10) | ONI 10-27,000 m; Missilery 7 m (48N6E2) | ONI PDF ; https://en.missilery.info/missile/fort-m | agree |
| S300FM | max target speed | 2,700 (1,150-2,800) | ONI 2,700 m/s; Missilery 1,150 m/s | ONI PDF ; https://en.missilery.info/missile/fort-m | agree |
| S300FM | targets/missiles | 6 / 12 | 6 / 12 | ONI PDF ; https://en.missilery.info/missile/fort-m | agree |
| S300FM | launch interval / reaction | 4 s / 8-10 s | 4 s / 8-10 s | https://en.missilery.info/missile/fort-m | agree |
| S300FM | warhead / weight | 180 kg / 1,800 kg | 180 kg / 1,800 kg (2,600 kg in its container) | https://en.missilery.info/missile/fort-m | agree |
| S300FM | sector | +/-45 deg az, 0-70 deg el | same | https://en.missilery.info/missile/fort-m | agree |
| S300FM | Pyotr Velikiy load | 46 (Missilery) / 48 (Wikipedia) | 46 Missilery; Wikipedia infobox 48 S-300FM | https://en.missilery.info/missile/fort-m ; https://en.wikipedia.org/wiki/Kirov-class_battlecruiser | agree |
| S300FM | Nakhimov fit | 96 Fort-M cells + 6 Pantsir-M, on sea trials from 31 May 2026 | same; TWZ says planned, not confirmed | https://www.armyrecognition.com/news/navy-news/2026/admiral-nakhimov-sea-trials-russian-nuclear-battlecruiser ; https://www.twz.com/sea/russias-upgraded-nuclear-battlecruiser-back-at-sea-after-nearly-three-decades | agree |
| S300F/FM | Pyotr Velikiy status | laid up, modernisation cancelled | Wikipedia infobox "Laid up", citing Naval News of 1 Nov 2026 | https://en.wikipedia.org/wiki/Kirov-class_battlecruiser | agree |
| REDUT_9M96 | range_km | 120 (40-150) | 9M96E2 120 km, 9M96E 40 km; TASS 150 km "per open sources" | https://www.armyrecognition.com/archives/archives-naval-defense/naval-defense-2017/russia-s-poliment-redut-naval-air-defense-system-to-receive-s-350-compatible-missiles ; https://tass.com/defense/1044066 | agree |
| REDUT_9M96 | altitude | 5 m to 30 km | 5 m to over 30 km | Army Recognition (above) | agree |
| REDUT_9M96 | weight | 420 (330-420) | 420 / 330 kg (Army Rec.); 333 kg (Wikipedia, VPK) | Army Recognition ; https://en.wikipedia.org/wiki/S-350_missile_system | agree |
| REDUT_9M96 | speed | M2.9 (2.6-5.3) | 1,800 m/s (Wiki S-350); 900-1,000 m/s (VPK) | https://en.wikipedia.org/wiki/S-350_missile_system ; https://vpk.name/library/f/vityaz.html | agree |
| REDUT_9M96 | warhead | 24 (24-26) | 24 kg (Wikipedia); 24-26 kg (VPK) | same | agree |
| REDUT_9M96 | guidance | inertial + uplink, active radar terminal | same (VPK, Army Rec.) | https://vpk.name/library/f/vityaz.html | agree |
| REDUT_9M96 | cells 22350 / 20381 | 32 / 12 | 32 (4x8) / 12 | https://en.wikipedia.org/wiki/Admiral_Gorshkov-class_frigate ; https://en.wikipedia.org/wiki/Steregushchiy-class_corvette | agree |
| REDUT_9M96 | NATO name | SA-NX-28 (ONI 2015) | "REDUT/POLIMENT (SA-NX-28)" | ONI PDF p.~ Steregushchiy section | agree |
| REDUT_9M96 | IOC | 2019 | state trials finished Feb 2019; service expected H1 2019 | https://tass.com/defense/1044066 | agree |
| REDUT_9M100 | range / alt / speed / warhead | 10-15 km / 8 km / 1,000 m/s / 14.5 kg | same | https://en.wikipedia.org/wiki/S-350_missile_system | agree |
| REDUT_9M100 | weight | 70 (70-140) | VPK 70 kg; Wikipedia 140 kg | VPK ; Wikipedia S-350 | agree (conflict recorded) |
| REDUT_9M100 | quad pack | 0.25 cell | "9M100 can be quad packed in the naval version" | Wikipedia S-350 | agree |
| SHTIL1 | range_km | **50** (32-50) | ONI: "maximum range of 45 km"; Missilery: 32 km vs aircraft above 1 km, and 50 km "maximum flight range"; Naval Technology 3.5-32 km; Wikipedia 32 km rail launcher, up to 50 km VLS | ONI PDF ; https://en.missilery.info/missile/schtil-1 ; https://www.naval-technology.com/projects/project-11356-admiral-grigorovich-class-frigates/ ; https://en.wikipedia.org/wiki/Buk_missile_system | **disagree on value**: should be 45 |
| SHTIL1 | min_range_km | 3.5 (2.5-3.5) | Wikipedia 2.5 km for Shtil-1 (3.5 km is its Uragan figure); Missilery 3 km; Naval Tech 3.5 km | same | partial |
| SHTIL1 | min altitude | 5 (5-15) | ONI 5 m; Missilery 5 m vs missiles, 15 m vs aircraft | ONI ; Missilery | agree |
| SHTIL1 | speed / target speed | 1,550 m/s (M4.5) / 830 | same | Missilery ; Wikipedia Buk | agree |
| SHTIL1 | targets | 12 (2-12) | 2-12; Naval Tech "up to 12" | Missilery ; Naval Tech | agree |
| SHTIL1 | warhead / weight / length / diameter | 62 kg / 581 kg / 5.18 (5.083) m / 0.36 m | same | Missilery ; Wikipedia Buk | agree |
| SHTIL1 | launch interval | 2 (1-2) | 1-2 s; Wikipedia "under 2 s" | same | agree |
| SHTIL1 | reaction time | 5 (5-10) | Wikipedia VLS 5-10 s; Missilery 10-19 s on duty | same | partial (Missilery figure left out) |
| SHTIL1 | IOC | 2016 | Essen June 2016, Makarov Dec 2017 | Naval Tech Grigorovich | agree |
| URAGAN | range_km | 25 (25-35) | 25 km above 1 km; 12 km vs target at 25 m; Naval Tech 3.5-12 km vs ASMs | https://en.missilery.info/missile/uragan ; https://www.naval-technology.com/projects/sovremenny/ | agree |
| URAGAN | altitude | 10-15,000 m | 10-15,000 m | Missilery | agree |
| URAGAN | speed | M3 (3-3.5) | 1,200 m/s max, 1,000 m/s average; Wiki Mach 3 | Missilery ; Wikipedia | agree |
| URAGAN | targets | 6 (2-12) | in practice 12 tracked / 6 engaged | Missilery | agree |
| URAGAN | interval / reaction | 12 (3-12) / 16-19 s | 3-12 s / 16-19 s | Missilery ; Naval Tech | agree |
| URAGAN | weight / warhead / length / dia | 685 / 70 / 5.5 / 0.4 | same | Missilery | agree |
| URAGAN | magazine | 48 per ship | 48 | Naval Tech Sovremenny | agree |
| KINZHAL | range / alt | 1.5-12 km / 10-6,000 m | same | https://en.missilery.info/missile/kinzgal ; https://en.wikipedia.org/wiki/Tor_missile_system | agree |
| KINZHAL | target speed | 700 m/s | 700 m/s | Missilery | agree |
| KINZHAL | targets / missiles | 4 / 8 | 4 / 8 | Missilery ; Wikipedia Tor | agree |
| KINZHAL | interval / reaction | 3 s / 8-24 s | same | Missilery | agree |
| KINZHAL | search range | 45 km | 45 km | Missilery ; Wikipedia Tor | agree |
| KINZHAL | magazine | 32 / 64 / 192 | same (Wikipedia also gives 192 for Kirov) | Wikipedia Tor | agree |
| OSAMA | range | 10 (9-15) | Naval Tech 1.2-10 km; Missilery 2-9 km | https://www.naval-technology.com/projects/kirov/ ; https://en.missilery.info/missile/osa-m | agree |
| OSAMA | alt | 25-5,000 m | same; 60 m Osa-M, 5 m Osa-MA2 | same | agree |
| OSAMA | speed / tgt speed / rate | 500 m/s / 420 / 2 per min | same | Missilery | agree |
| OSAMA | magazine | 4 drums x 5 = 20 | same | Missilery | agree |
| PANTSIRM | range / alt / targets | 20 km / 15 km / 4 | same | https://www.naval-technology.com/news/newsrostec-launches-new-pantsir-me-weapon-system-to-protect-ships-from-air-threats-5857494/ ; https://en.wikipedia.org/wiki/Pantsir-M | agree |
| PANTSIRM | gun range / rof / reaction / min alt | 5 km / 10,000 / 3-5 s / 2 m | same | Wikipedia Pantsir-M | agree |
| KASHTAN | range / min | 8 / 1.5 km | 1.5-8 km (Kashtan-M 10) | https://en.missilery.info/missile/kortik ; https://en.wikipedia.org/wiki/Kashtan_CIWS | agree |
| KASHTAN | speed | 910 / 600 m/s | same | same | agree |
| KASHTAN | warhead / missile weight | 9 kg / 43.6 kg | 9 kg / 43.6 kg (60 kg in its container) | same | agree |
| KASHTAN | rof / mv / ammo | 10,000 (9-10k) / 860 / 1,000 | same | Wikipedia ; https://www.navweaps.com/Weapons/WNRussian_30mm-54_ak-630.php | agree |
| KASHTAN | ready / reload | 8 / 32 (24-32) | 8 + 32 (Kashtan-M 8 + 24) | Wikipedia | agree |
| PALMA | range / min / rof / mv | 4 (3-4) km / 0.2 / 10,000 / 940-1,100 | same | https://en.missilery.info/missile/palma | agree |
| PALMA | Sosna-R | 10 km, M2.6 | 10 km, 875 m/s max | Missilery Palma | agree |
| PALMA | IOC | 2007 | trial operation from Dec 2007 | Missilery Palma | agree |
| PALMA | fit on 22350 | 2 modules | 2 Palash | Wikipedia Gorshkov class | agree |
| AK630 | rof / mv / shell / ammo | 5,000 (4-5k) / 900 / 0.39 / 2,000 | same | NavWeaps | agree |
| AK630 | mount weight | 9,114 kg | 9,114 kg "with control systems"; 1,918 kg with ammunition | NavWeaps | agree |
| AK630 | range | 4 km vs air, 5 km vs surface | same | NavWeaps ; Naval Tech Sovremenny | agree |

## Citation audit (cited URL opened, figure looked for)

| Source id | Datum checked | Result |
|---|---|---|
| missilery-fort | S-300F range, altitude, speed, channels, interval, drums | supports |
| csis-mt-s300 | 5V55 warhead 133 kg, 7.25 m, 0.51 m; 48N6 7.5 m, 143 kg | supports |
| missilery-fort-m | 48N6E2 150/200 km, 7 m, 1,150 m/s, 180 kg, 4 s, 8-10 s, 46 missiles | supports |
| oni-russian-navy-2015 | Rif-M 200 km, 10-27,000 m, 2,700 m/s, 6/12; Shtil-1 45 km, 5 m; SA-NX-28 | supports |
| armyrec-poliment-redut-2017 | 120/40 km, 420/330 kg, 5 m to 30 km | supports |
| tass-redut-trials-2019 | trials concluded; 150 km "open sources" | supports |
| wiki-s350 | 9M96/9M100 table | supports |
| vpkname-vityaz | 70 kg 9M100, 24-26 kg warhead, 900-1,000 m/s | supports |
| missilery-shtil1 | 50 km range | **does not support it as an engagement range**: the page calls 50 km "maximum flight range"; its kill-zone figure is 32 km and is not tied to the single-arm launcher |
| wiki-buk | Shtil-1 min range 3.5 km; NATO SA-N-7C | **partly does not support**: it gives 2.5 km for Shtil-1 (3.5 km is the Uragan figure) and gives SA-N-12 Grizzly for Shtil-1/3S90M, with SA-N-7C Gollum for the 9M317E Shtil |
| navaltech-grigorovich | 3.5-32 km, 12 targets, commissioning dates | supports |
| missilery-uragan / navtech-sovremenny | Uragan figures | supports |
| missilery-kinzhal / wiki-tor | Kinzhal figures | supports |
| missilery-osam / navtech-kirov | Osa-MA figures | supports |
| missilery-kortik / wiki-kashtan | Kortik figures | supports |
| missilery-palma / navweaps-ak630 | Palash, AK-630 figures | supports |
| navaltech-pantsir-me-2017 / wiki-pantsir-m | Pantsir-M figures | supports |
| wiki-kirov-class / armyrec-nakhimov-2026 / twz-nakhimov-2025 | status, fits | supports |
| wiki-gorshkov-class / wiki-steregushchiy-class | cell counts, Palash | supports |

## Findings

1. **MAJOR - RU_SAM_SHTIL1 range_km.** The value 50 km is Missilery.info's "maximum flight range", not an engagement range. ONI (reliability A) says "maximum range of 45 km". Missilery's kill-zone table gives 32 km against aircraft above 1 km and is not assigned to the single-arm launcher, so the note's claim that the 32 km figures are older and launcher-specific is unsupported. Correction: value 45 (ONI), min 32, max 50, with a note that 50 km is flight range. Evidence: ONI PDF https://www.govinfo.gov/content/pkg/GOVPUB-D201-PURL-gpo64244/pdf/GOVPUB-D201-PURL-gpo64244.pdf ; https://en.missilery.info/missile/schtil-1
2. **MINOR - RU_SAM_SHTIL1 nato_name.** The cited Wikipedia article gives SA-N-12 Grizzly for Shtil-1/3S90M (9M317ME) and SA-N-7C Gollum for the export 9M317E Shtil. Record "SA-N-12 Grizzly (also reported as SA-N-7C Gollum)". https://en.wikipedia.org/wiki/Buk_missile_system
3. **MINOR - RU_SAM_SHTIL1 min_range_km note.** The note credits the 3.5 km figure to the Wikipedia table, but Wikipedia gives 2.5 km for Shtil-1; its 3.5 km figure is for the Uragan. Missilery gives 3 km. Correct the note's attribution; a value of 3 km (Missilery) with a 2.5-3.5 range is better supported. https://en.wikipedia.org/wiki/Buk_missile_system ; https://en.missilery.info/missile/schtil-1
4. **MINOR - RU_SAM_SHTIL1 reaction_time_s.** Missilery gives 10-19 s on-duty response time and is not recorded. Add it as the max (5-19 s) and cite missilery-shtil1. https://en.missilery.info/missile/schtil-1
5. **MINOR - calibration of "high" labels.** For Kinzhal (range, min range, altitudes, target speed, interval, channels, warhead, IOC) and Uragan (range, target speed, warhead, IOC), "high" rests on Missilery.info (B) plus Wikipedia (C), which repeats the same Russian brochure numbers. Under SCHEMA.md that is closer to "medium" (one reliable source), unless an official or manufacturer page is added. The figures themselves check out. https://en.missilery.info/missile/kinzgal
6. **MINOR - RU_SAM_REDUT_9M96 launcher/status.** "12 on Project 20380 series ships" is too broad. The lead ship Steregushchiy has Kashtan and no Redut, and ONI says the Redut VLS began with Boykiy. Wikipedia lists the 12 cells under Project 20381. Correct the wording. ONI PDF ; https://en.wikipedia.org/wiki/Steregushchiy-class_corvette
7. **MINOR - RU_CIWS_AK630 carried_by.** RU_CGN_KIROV is missing, but Naval Technology lists AK-630 on the Kirov class (the as-built Kirov carried AK-630s). Add it, or note which hulls have it. https://www.naval-technology.com/projects/kirov/
8. **MINOR - RU_SAM_URAGAN status.** "Retired" could not be independently confirmed because the search budget was exhausted. The cited Naval Technology page, which is stale, still says five Russian Sovremenny ships remain in service. The file's caveat is appropriate, but the status should stay low-confidence and be checked against a current source. https://www.naval-technology.com/projects/sovremenny/

Confirmed and worth keeping: all S-300F/FM figures (ONI and CSIS agree), the Redut figures, the Kinzhal channel counts, Kortik and Palash, the AK-630 figures, and the Pantsir-M figures.

## Resolution

Resolved 2026-12-08. The validator reports 0 errors and 0 warnings. WebSearch's budget ran out during this pass, so the last checks were done with WebFetch on chosen pages: the ONI PDF (text extracted), Missilery.info, and the Wikipedia pages for Buk, Steregushchiy-class, Kirov-class and Sovremenny-class.

1. **RU_SAM_SHTIL1 range_km — accepted.** ONI (2015) p.37 says "out to a maximum range of 45 km". Missilery.info calls 50 km the 9M317ME "maximum flight range", and its 32 km kill zone is not tied to a launcher type. The value is now 45, with min 32 and max 50 and ONI cited first. The note now separates flight range from engagement range. Wikipedia does give 32 km for the rail launcher and 50 km for the vertical launcher, so the note keeps that attribution, credited to Wikipedia rather than Missilery.
2. **RU_SAM_SHTIL1 nato_name — accepted.** The name is now "SA-N-12 Grizzly (also reported as SA-N-7C Gollum)". Wikipedia's naval design tree gives SA-N-12 for Shtil-1, while its lead links 3S90M to SA-N-7C.
3. **RU_SAM_SHTIL1 min_range_km — accepted.** The value is 3 (Missilery.info: the 9M317E application area starts at 3 km), with a range of 2.5-3.5. The 2.5 km is from the Wikipedia text for Shtil-1 and the 3.5 km from Naval Technology. The attribution is fixed.
4. **RU_SAM_SHTIL1 reaction_time_s — recorded as range.** The max is now 19 and missilery-shtil1 is cited. The value stays at 5 s for the vertical launcher. Wikipedia credits 10-19 s to the single-rail launcher, and Missilery gives 10-19 s without naming a launcher. Confidence stays low.
5. **Kinzhal / Uragan "high" labels — accepted.** The following move from high to medium, each with a note:
   - Kinzhal: range, min range, both altitudes, targets and missiles per director, warhead and IOC. The same reasoning also covered three more Kinzhal fields that rest on the same brochure-derived pair: target speed, launch interval and cells per round.
   - Uragan: range, target speed, warhead and IOC.
6. **RU_SAM_REDUT_9M96 launcher — accepted.** The launcher now reads "12 cells on Project 20381 ships from Boykiy onward; none on the lead ship Steregushchiy (Kashtan)". It cites Wikipedia and an ONI quote. wiki-steregushchiy-class and oni-russian-navy-2015 are added to the entry's sources.
7. **RU_CIWS_AK630 carried_by — rejected.** RU_CGN_KIROV is Pyotr Velikiy as built. Wikipedia's Kirov-class page lists 8 AK-630 only on Admiral Ushakov and Admiral Lazarev, both decommissioned, and Kortik on Nakhimov and Pyotr Velikiy. The Naval Technology page says only "the ship" without naming a hull. A clarifying sentence and wiki-kirov-class are added to the entry.
8. **RU_SAM_URAGAN status — rejected in part.** "Retired" stays because a source now supports it. Wikipedia's Sovremenny-class page says all Russian ships have been retired, listing Bystry decommissioned in 2022 and Admiral Ushakov in 2025, so the Naval Technology page is stale. The status_note now cites this new source (wiki-sovremenny-class, reliability C) and warns that it rests on a single encyclopedia source.
