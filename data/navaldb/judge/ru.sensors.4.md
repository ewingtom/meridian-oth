# Judge report: ru/sensors.4.json

Auditor: independent judge. Date: 2026-12-08. File generated 2026-12-04, 9 entries, 63 datums.
Validator: `node scripts/navaldb-validate.mjs data/navaldb/ru/sensors.4.json` returned 0 errors, 0 warnings (high 2 / medium 19 / low 42; 24 estimates; 19 null).

Web access: WebFetch worked throughout. The shared WebSearch budget for this run was already used up on my first search call, so every check below came from WebFetch on pages I picked myself (the cited pages plus other primary or encyclopedia pages). I could not run an open search for events after the sources' dates, such as a ninth Lotos-S1 launch in 2026 or the current status of Kosmos-2550.

## Verdict

This is a careful, conservative file. Every headline number I re-derived matches what its source pages say: the Novella 320 km, 90 km and 32 tracks; the E-801 110-150 km, 200-285 km, 40/20 tracks, 6 rpm and 3,500 m; the A-50 650/450/215 km, 300/150 tracks and 12/30 guided fighters; Podsolnukh 200-400/200-500 km, 300+100 tracks and 120 degrees; Konteyner 3,000 km; the Lotos-S1 and Pion-NKS launch lists and orbits; the US-A count; the Initsiativa-2KM 25 km and 5 km; the Kopyo-A 10 tracks; the Ka-31R count and basing; the Sever 200 km shore link; and the Tu-22M fleet and loss data. Where good sources disagree, the file records min/max instead of hiding the gap. Where nothing reliable exists, it leaves the value null and does not invent one. I found no critical errors. What I did find: one figure is cited to a page that gives it for a different variant (Shmel II / A-50M, not A-50U); a few calibration flags are wrong (estimate=true on figures the source states directly); there are small attribution slips (Navy Recognition vs Army Recognition; how APA describes Bear-D cueing); a fleet-count disagreement for the Tu-142 is left unrecorded; and the Tu-22M3M radar is described incompletely. Accuracy score as found: 8.5/10.

## Figures independently checked

| Entry | Field | File value | My value | Source URL | Result |
|---|---|---|---|---|---|
| RU_RADAR_PNA | peak_power_kw | 130 kW | "up to 130 kW" pulse power | https://ru.wikipedia.org/wiki/Ту-22М | agree |
| RU_RADAR_PNA | Kh-22 launch range proxy | 300 (140-300) km | 140-300 (460-600) km; Tu-22M article: 300 km point / 600 km area | https://ru.wikipedia.org/wiki/Х-22 ; https://ru.wikipedia.org/wiki/Ту-22М | agree |
| RU_RADAR_PNA | 1982 lock-on distance | 200 km | "within 120 mi (200 km)", 8 aircraft, Enterprise/Midway | https://en.wikipedia.org/wiki/Tupolev_Tu-22M | agree |
| RU_RADAR_PNA | NV-45 history | 2007 / 2008 / 4 refits 2014-15 | same | https://en.wikipedia.org/wiki/Tupolev_Tu-22M | agree |
| RU_RADAR_PNA | max Kh-22/Kh-32 load | 3 | up to three | https://en.wikipedia.org/wiki/Tupolev_Tu-22M | agree |
| RU_RADAR_PNA | PNA-B Rubin / Leninets PNA-D, DBS + terrain avoidance, no TFR | as stated | same | https://www.ausairpower.net/APA-Backfire.html | agree |
| RU_RADAR_PNA | Tu-22M3 fleet 41 -> about 9-10 | as stated | 41 at start of war; about 9-10 operational (Defense Express via Euromaidan) | https://euromaidanpress.com/2026/06/16/russia-started-war-with-41-tu-22m3-irreplaceble-bombers-it-may-have-nine-left/ | agree |
| RU_RADAR_PNA | 4 Tu-22M3 destroyed at Belaya | 4 | Maxar imagery shows four Tu-22M3 destroyed at Belaya | https://www.twz.com/air/firm-evidence-of-russian-aircraft-losses-after-ukrainian-drone-strikes | agree |
| RU_RADAR_KORSHUN | sonobuoy_capacity | 176 (126-400) | APA: up to 176 (Bear F generally; RGB-15/25/55A/75) | https://www.ausairpower.net/APA-Bear.html | agree (APA figure is for Bear F in general, not specifically MK/MZ) |
| RU_RADAR_KORSHUN | MAD | MMS-106 Ladoga on fin | same (Mod 3) | https://www.ausairpower.net/APA-Bear.html | agree |
| RU_RADAR_KORSHUN | 43 Tu-142MK built; about 100 total; trials 1975/1978/1980; obsolescent at entry | as stated | same | https://en.wikipedia.org/wiki/Tupolev_Tu-142 | agree |
| RU_RADAR_KORSHUN | Taganrog strike 30 May 2026, two Tu-142 | as stated | same (Unmanned Systems Forces claim) | https://kyivindependent.com/ukrainian-drones-destroy-two-russian-tu-142-long-range-bombers-iskander-missile-system-releases-video/ | agree |
| RU_RADAR_KORSHUN | fleet in service | 12 MK/MZ + 10 MR (MB 2024 via ruwiki) | English Wikipedia: 29 Tu-142M3/MR/MK | https://en.wikipedia.org/wiki/Tupolev_Tu-142 | disagreement not recorded (minor) |
| RU_RADAR_NOVELLA | instrumented_range_km | 320 km | Lenta (MoD): underwater, surface and air targets "up to 320 km"; ArmyRec and Wikipedia: surface 320 km | https://lenta.ru/news/2012/03/05/il38n/ ; https://www.armyrecognition.com/archives/archives-naval-defense/naval-defense-2017/russian-navy-to-receive-about-30-upgraded-il-38-maritime-patrol-aircraft | agree |
| RU_RADAR_NOVELLA | air target range | 90 km | 90 km | https://en.wikipedia.org/wiki/Ilyushin_Il-38 | agree |
| RU_RADAR_NOVELLA | simultaneous_tracks | 32 | 32 | same two URLs | agree |
| RU_RADAR_NOVELLA | fleet | 7 Il-38N + 15 Il-38 (MB 2024) | same | https://ru.wikipedia.org/wiki/Ил-38 | agree |
| RU_RADAR_NOVELLA | Yeysk Il-38N strike | Dec 2025 report | Defense Express, 24 Dec 2025, as described | https://en.defence-ua.com/news/ukrainian_strike_on_russias_il_38n_aircraft_cleared_way_for_submarine_attack_in_novorossiysk_video-16908.html | agree |
| RU_RADAR_OSMINOG | Initsiativa-2KM vs 250 m2 | >= 25 km | "not less than 25 km" at 100-500 m altitude | https://ru.wikipedia.org/wiki/Ка-27 | agree |
| RU_RADAR_OSMINOG | Initsiativa-2KM vs 2 m2 | >= 5 km | "not less than 5 km" | https://ru.wikipedia.org/wiki/Ка-27 | agree |
| RU_RADAR_OSMINOG | Kopyo-A simultaneous_tracks | 10 | 10 targets at once | https://redsamovar.com/2017/03/03/dossier-modernisation-des-kamov-ka-27/ | agree |
| RU_RADAR_OSMINOG | Ka-27M search zone | 180 -> 250 km (not used as radar range) | same | same | agree |
| RU_RADAR_OSMINOG | fleet | about 45 Ka-27PL, about 22 Ka-27M | same | https://ru.wikipedia.org/wiki/Ка-27 | agree |
| RU_RADAR_E801 | fighter range | 110 (100-150) km | en-wiki 110; AFT up to 150; ruwiki 100-150 and "up to 150" | https://en.wikipedia.org/wiki/Kamov_Ka-31 ; https://www.airforce-technology.com/projects/ka31/ ; https://ru.wikipedia.org/wiki/Ка-31 | agree |
| RU_RADAR_E801 | ship range | 200 (100-285) km | en-wiki 200; AFT 100-200; ruwiki 250-285 | same three | agree |
| RU_RADAR_E801 | simultaneous_tracks | 40 (20-40) | 40 (en-wiki, AFT, Red Samovar); 20 (ruwiki) | same + https://redsamovar.com/2020/03/21/actu-le-kamov-ka-31r/ | agree |
| RU_RADAR_E801 | rotation | 6 rpm | 6 rpm; ruwiki 10 s per revolution | https://www.airforce-technology.com/projects/ka31/ | agree |
| RU_RADAR_E801 | altitude / endurance | 3,500 m / 2.5 h | same | https://en.wikipedia.org/wiki/Kamov_Ka-31 | agree |
| RU_RADAR_E801 | Russian inventory | 2 Ka-31R, Kacha, 318 OSAP, delivered Jun/Aug 2012 | same | https://redsamovar.com/2020/03/21/actu-le-kamov-ka-31r/ | agree |
| RU_RADAR_SHMEL | instrumented_range_km | 650 km | 650 km air (en-wiki); bombers up to 650 km (ruwiki) | https://en.wikipedia.org/wiki/Beriev_A-50 ; https://ru.wikipedia.org/wiki/А-50 | agree |
| RU_RADAR_SHMEL | fighter range | 450 (200-600) km | ruwiki 450; history 200-400 low / 300-600 high | https://ru.wikipedia.org/wiki/А-50 | agree |
| RU_RADAR_SHMEL | cruise missile 1 m2 | 215 km | 215 km | https://ru.wikipedia.org/wiki/А-50 | agree |
| RU_RADAR_SHMEL | ship | 400 km | en-wiki 400 km; ruwiki "to radio horizon" / 400 | both | agree |
| RU_RADAR_SHMEL | ground / IR plume | 300 (250-300) / 800 km | same | https://ru.wikipedia.org/wiki/А-50 | agree |
| RU_RADAR_SHMEL | simultaneous_tracks | 300 (50-300) | ruwiki 300 (spec) / 150 (history); AFT A-50 50-60; AFT "A-50U" page gives 300 for **Shmel II** | https://www.airforce-technology.com/projects/a-50/ ; https://www.airforce-technology.com/projects/a50/ | value agrees; citation attributes Shmel II figure to A-50U (minor) |
| RU_RADAR_SHMEL | simultaneous_engagements | 12 (10-12) | 10-12 (AFT, ruwiki history); 12 command / 30 onboard (ruwiki spec); en-wiki 10 | same | agree |
| RU_RADAR_SHMEL | on_station_endurance_h | 4 h | 4 h at 1,000 km; 7 h with one refuel; AFT 1 h 25 min at 2,000 km | https://ru.wikipedia.org/wiki/А-50 ; https://www.airforce-technology.com/projects/a50/ | agree |
| RU_RADAR_SHMEL | Ivanovo A-50s possibly non-operational | as stated | weathered radomes, one missing engines | https://www.twz.com/air/firm-evidence-of-russian-aircraft-losses-after-ukrainian-drone-strikes | agree |
| RU_SAT_LIANA | lotos_s1_launched | 8 (Kosmos 2502...2580, dates) | 8, same Kosmos numbers and dates; No. 810 planned 2026 | https://space.skyrocket.de/doc_sdat/lotos-s1.htm ; https://www.russianspaceweb.com/liana.html | agree |
| RU_SAT_LIANA | pion_nks_launched | 1 (Kosmos-2550, 25 Jun 2021) | same; No. 902 "202x"; probably only one antenna deployed | https://space.skyrocket.de/doc_sdat/pion-nks.htm | agree |
| RU_SAT_LIANA | Lotos orbit | 905 (890-925) km | 901 x 910 km, 67.15 deg; RSW 890-905 and 903 x 925 | same two | agree |
| RU_SAT_LIANA | Pion orbit | 455 (447-500) km | 447 x 462 km (Gunter); planned 500 km (RSW) | https://space.skyrocket.de/doc_sdat/pion-nks.htm ; https://www.russianspaceweb.com/pion.html | agree |
| RU_SAT_LIANA | Pion mass / life | 6.5 t / 4-5 yr | 6.5 t / 4-5 yr | https://www.russianspaceweb.com/pion.html | agree |
| RU_SAT_LIANA | us_a_launched | 32 (32-33) | 32, Kosmos 367 (1970) to Kosmos 1932 (1988), one launch failure 1973 | https://space.skyrocket.de/doc_sdat/us-a.htm | agree |
| RU_SAT_LIANA | "much more expensive than Tselina", 120 deg planes | as stated | same | https://www.russianspaceweb.com/liana.html | agree |
| RU_OTH_PODSOLNUKH | instrumented_range_km | 450 km | 450 km | https://en.wikipedia.org/wiki/Over-the-horizon_radar | agree |
| RU_OTH_PODSOLNUKH | ship range | 400 (200-400) km | 200-400 km by displacement | https://ru.wikipedia.org/wiki/Подсолнух_(загоризонтный_радиолокатор) | agree |
| RU_OTH_PODSOLNUKH | air range | 450 (200-500) km | 200-500 km from 3 m altitude | same | agree |
| RU_OTH_PODSOLNUKH | tracks / air tracks / sector | 300 / 100 / 120 deg | same | same + en-wiki OTH | agree |
| RU_OTH_PODSOLNUKH | stations on duty | 3 (Okhotsk, Japan, Caspian) | "Three stations are on duty", same seas | https://en.wikipedia.org/wiki/Over-the-horizon_radar | agree |
| RU_OTH_PODSOLNUKH | konteyner range | 3,000 km | "up to 3,000 km" | https://tass.com/defense/1132191 ; https://en.wikipedia.org/wiki/Container_radar | agree |
| RU_OTH_PODSOLNUKH | konteyner sites / dates / bearings | as stated | 144 x 34 m masts, 1,300 m; 36 masts 440 m; 1 Dec 2019; 095/275 deg; Zeya 2021/2022 | https://en.wikipedia.org/wiki/Container_radar | agree |
| RU_SOSUS_GARMONIYA | shore_link_km | 200 km | Sever arrays linked to ground stations "up to 200km (110nm)" | https://hisutton.com/Analysis-20-Russia-20seeks-20submarine-20advantage-20in-20Arctic.html | agree |
| RU_SOSUS_GARMONIYA | ATGU Shelf / Losharik / Paltus | 6.4 MW official, 44/28 kW; 2,500 m / 1,000 m | same | same | agree |

That is 53 figures checked, 51 confirmed. One value has a citation that describes a different variant, and one fleet-count disagreement is not recorded.

## Citation audit

I opened 33 cited source records and checked the datum each one supports.

| Source id | Datum checked | Result |
|---|---|---|
| ruwiki-tu22m | 130 kW; Kh-22 300/600 km | supports |
| ruwiki-kh22 | 140-300 (460-600) km; urban-terrain weakness | supports. It gives no total number of launches against Ukraine (the file's "roughly 300" is attributed to Wikipedia generally; not verified). |
| wiki-tu22m | Down Beat, NV-45 dates, 1982 lock-on, 3 missiles | supports |
| apa-backfire | PNA-B/PNA-D, DBS, no TFR, RORSAT receiver | mostly supports. APA discusses the Tu-95RTs as off-board targeting in the context of the Kh-15, not explicitly as cueing for the Backfire radar (minor). |
| euromaidan-tu22m3-2026 | 41 -> 9-10 | supports |
| twz-spiderweb-evidence-2025 | 4 Tu-22M3 at Belaya; A-50 condition | supports |
| apa-bear-tr | 176 buoys, buoy types, Ladoga MAD | supports (Bear F generic) |
| wiki-tu142 | 43 MK, about 100 built, trials, obsolescence | supports |
| kyivindependent-tu142-taganrog-2026 | 30 May 2026, 2 Tu-142 | supports |
| lenta-il38n-2012 | 320 km | supports (all target classes) |
| armyrec-il38n-2017 | 320 / 90 / 32 | supports. The file's notes call it "Navy Recognition", but the URL is Army Recognition. |
| wiki-il38 | 320 / 90 / 32 | supports |
| ruwiki-il38 | 7 Il-38N + 15 Il-38 | supports. Has no radar figures (the file does not claim any from it). |
| defexpress-il38n-yeysk-2025 | Dec 2025 strike | supports |
| ruwiki-ka27 | 25 km / 5 km; fleet numbers | supports |
| redsamovar-ka27m-2017 | 10 tracks; 180 -> 250 km; VGS-3 20 km | supports |
| wiki-ka31 | 110 / 200 / 40 / 6 rpm / 3,500 m / 2.5 h | supports |
| aft-ka31 | 150 / 100-200 / 40 / 6 rpm | supports |
| ruwiki-ka31 | 100-150 / 250-285 / 20 / 10 s | supports |
| redsamovar-ka31r-2020 | 110 / 200 / 40; basing and deliveries | supports |
| wiki-a50 | 650 / 400 / 300 / 150 / 10 / 4 h | supports |
| ruwiki-a50 | 650 / 450 / 215 / 300 / 12+30 / 800 / 4 h and 7 h | supports |
| aft-a50 | 50-60 tracks; 10-12 fighters; 1 h 25 min at 2,000 km | supports |
| aft-a50u | 300 tracks; 40 targets | **partial**: the page gives 300 and 40 for "Shmel II" (A-50M), not for the A-50U Shmel-M |
| gunter-lotos-s1 | launch list; orbit | supports |
| gunter-pion-nks | Kosmos-2550; orbit; antenna | supports |
| rsw-liana | orbits; 120 deg; cost remark; design life | supports. The "believed to be capable of guiding" quote is on rsw-pion, not rsw-liana; the file attributes it to RussianSpaceWeb generally, which is acceptable. |
| rsw-pion | 6.5 t; 500 km; 4-5 yr; guiding quote | supports |
| gunter-us-a | 32 launches, dates, failure | supports |
| ruwiki-podsolnukh | 200-400 / 200-500 / 300 / 100 / 120 deg | supports |
| wiki-oth-radar | 450 km; three stations | supports |
| tass-konteiner-2020 | 3,000 km; targets | supports |
| wiki-container-radar | sites, dates, frequencies | supports |
| hisutton-arctic-2016 | 200 km; ATGU; Losharik and Paltus depths | supports |

Failed or partial: 1 (aft-a50u). Minor attribution slips: 2 (Navy/Army Recognition; APA Bear-D wording).

## Findings

1. **RU_RADAR_SHMEL simultaneous_tracks (minor, citation).** The 300-track figure is cited to aft-a50u (https://www.airforce-technology.com/projects/a-50/) as an A-50U figure, but that page says "The Shmel II system can track 300 targets at a time and direct interceptors against 40 targets", which is the A-50M system. The value 300 is still supported by the Russian Wikipedia specification list (https://ru.wikipedia.org/wiki/А-50). Correction: reword the note to say AFT gives 300 for Shmel II (A-50M), and attribute the A-50U value to ruwiki. The same applies to the "fighters can be directed against 40 targets" remark under simultaneous_engagements.
2. **RU_RADAR_OSMINOG simultaneous_tracks (minor, calibration).** estimate=true is set, but Red Samovar states 10 tracks outright (https://redsamovar.com/2017/03/03/dossier-modernisation-des-kamov-ka-27/). Correction: estimate=false, confidence low (single secondary source).
3. **RU_SOSUS_GARMONIYA shore_link_km (minor, calibration).** estimate=true is set on a figure Sutton states directly ("up to 200km (110nm)"; https://hisutton.com/Analysis-20-Russia-20seeks-20submarine-20advantage-20in-20Arctic.html). Correction: estimate=false. Keep low confidence and the caveat that the figure describes Sever, not Harmony.
4. **RU_RADAR_KORSHUN fleet count (minor, completeness).** The notes give 12 Tu-142MK/MZ + 10 MR (Military Balance 2024 via ruwiki) and 22 (2018). English Wikipedia lists 29 Tu-142M3/MR/MK in service (https://en.wikipedia.org/wiki/Tupolev_Tu-142), and the file does not mention it. Correction: record the 22-29 range and note that the May 2026 Taganrog strike may have reduced it by two.
5. **RU_RADAR_NOVELLA source naming (minor).** The notes credit "Navy Recognition" for figures whose source record is Army Recognition (https://www.armyrecognition.com/archives/archives-naval-defense/naval-defense-2017/russian-navy-to-receive-about-30-upgraded-il-38-maritime-patrol-aircraft). Correction: name the publisher consistently.
6. **RU_RADAR_PNA Tu-22M3M radar (minor, completeness).** Russian Wikipedia says that, per Tupolev, the Tu-22M3M received a "fundamentally new radar station", and that Chinese military media identified it as Irbis-E (https://ru.wikipedia.org/wiki/Ту-22М). The file names only NV-45M and calls it a phased array on unnamed "secondary sources". Correction: add the Irbis-E attribution as an unconfirmed report and name the source for the phased-array description, or mark it unverified.
7. **RU_RADAR_PNA off-board cueing wording (minor).** APA mentions the Tu-95RTs Bear-D Uspekh as off-board targeting in the Kh-15 context, and the SMKRITs RORSAT datalink receiver as fitted (https://www.ausairpower.net/APA-Backfire.html). It does not explicitly describe Bear-D cueing of the Backfire's own radar. Correction: soften to "APA lists a SMKRITs receiver for RORSAT targeting data; Tu-95RTs Bear-D provided Soviet off-board targeting".
8. **RU_RADAR_PNA "roughly 300 Kh-22 launched against Ukraine" (minor, unverified).** Russian Wikipedia's Kh-22 article gives no total (https://ru.wikipedia.org/wiki/Х-22). I did not confirm the figure. Correction: cite the specific page or drop the number.
9. **RU_SAT_LIANA status (minor, information gap).** The figures are correct to Gunter and RSW. Because no searches were available, I could not confirm whether Lotos-S1 No. 810 launched in 2026, or whether Kosmos-2550 is still working or still in orbit. The file already flags both as unknown, which is the right handling.

No critical or major findings. All simulation-critical ranges, track counts and constellation counts match their sources.

## Resolution

Fix pass 2026-12-08. WebFetch and WebSearch both worked. Before this pass the file still had none of the corrections applied. After this pass the validator reports 0 errors and 0 warnings.

1. **RU_RADAR_SHMEL simultaneous_tracks / simultaneous_engagements: accepted.** I re-opened the AFT page (https://www.airforce-technology.com/projects/a-50/). It gives 300 tracks and 40 interceptor targets for "Shmel II" (A-50M). Both notes now say that. The A-50U value of 300 now rests on Russian Wikipedia. The value, range and confidence are unchanged.
2. **RU_RADAR_OSMINOG simultaneous_tracks: accepted.** Red Samovar states "10 cibles à la fois" outright. I set estimate=false and kept confidence low, because this is a single secondary source.
3. **RU_SOSUS_GARMONIYA shore_link_km: accepted.** Sutton states "up to 200km (110nm)" directly. I set estimate=false and kept confidence low. The caveat that the figure describes Sever, not Harmony, stays.
4. **RU_RADAR_KORSHUN fleet count: accepted as a 22-29 range, with a caveat.** English Wikipedia does list 29 Tu-142M3/MR/MK. However, its footnote for that figure is the same 2018 Army Recognition page (armyrec-tu142mk-2018), and when I opened that page it says 22 Tu-142M/MR (from The Military Balance). So the 29 is weakly supported. The notes now give 22-29 in total, about 12 of them ASW-capable MK/MZ, and the possible loss of two in the May 2026 Taganrog strike.
5. **RU_RADAR_NOVELLA publisher naming: accepted.** In the Novella entry, "Navy Recognition" is now "Army Recognition". The armyrec-il38n-2017 source record's publisher is now "Army Recognition". The "compilation citing Navy Recognition" wording in the Korshun entry is correct as written and was left alone.
6. **RU_RADAR_PNA Tu-22M3M radar: accepted.** I confirmed on Russian Wikipedia (Ту-22М3М section) that it says "принципиально новые радиолокационную станцию" and reports Irbis-E "по данным китайских специализированных военных СМИ". I added both to variants_note as an unconfirmed report. The phased-array description is now attributed to English Wikipedia ("a phased array NV-45 radar") and marked as not confirmed by a primary source.
7. **RU_RADAR_PNA off-board cueing wording: accepted.** The text now says APA lists a SMKRITs RORSAT receiver and mentions the Tu-95RTs Bear-D as a Soviet off-board targeting source in the Kh-15 context. It no longer says Bear-D cued the Backfire radar.
8. **RU_RADAR_PNA "roughly 300 Kh-22 launched": accepted. The number is replaced with sourced figures.** English Wikipedia's Kh-22 article (wiki-kh22, already cited) relays Syrskyi's 20 August 2024 report, which implies 362 Kh-22/32 fired. Online.ua (January 2026; new source online-ua-kh22-2026, reliability C) gives 412 used against Ukraine. Both figures are labelled as Ukrainian and not independently verified.
9. **RU_SAT_LIANA status: no change.** One search did not show a dated 2026 Lotos-S1 launch or the current status of Kosmos-2550: aggregator pages gave no reliable 2026 dates, and the 2026 Plesetsk launches on RussianSpaceWeb are not identified as Lotos-S1. The file already flags both as unknown, which is still the right handling.
