# Judge report: cn/weapons.airdefence.1.json

Audited 2026-12-08 by an independent judge. Validator result: `1 file(s), 12 entries, 131 datums (high 22 / medium 45 / low 64; 64 estimates; 28 null) - 0 error(s), 0 warning(s)`.

Web access: WebSearch and WebFetch both worked. The shared WebSearch budget ran out partway through, so the rest of the work used WebFetch on pages I chose. USNI Proceedings, Naval News and SCMP returned HTTP 403 to WebFetch. I could not open the Wertheim 052D/055/054A articles, the Naval News parade article or the SCMP 051C refit article directly. A search result summary did confirm the Wertheim "108 nm" HHQ-9B figure.

## Verdict

This is a careful, unusually well-calibrated file. Every simulation-critical figure I re-derived is supported by a public source. That covers range, guidance, warhead, cell and launcher counts, CIWS barrels and rate of fire, and platform fits including the 2014-2026 refits. Disputes are mostly recorded as min/max with notes, not hidden. Stale-status traps are handled correctly: Harbin's decommissioning on 28 August 2026, the Shtil and HHQ-7 withdrawals, and the Type 051C refit. I found no critical errors. The findings are three citation mismatches (Naval Technology's Type 052C page does not support "six ships" or "seven barrels"; Missilery's Shtil-1 page does not give the 3-12 s launch interval), one missed HQ-16-specific warhead figure (65 kg), one confidence label that is too high for a single-source datum, and an inconsistent choice of headline value between the HHQ-9 and HHQ-9B entries. Score: 8.5/10.

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| CN_SAM_HHQ9 | range_km | 100 (100-200) | DoD: HHQ-9 100 km | https://www.andrewerickson.com/wp-content/uploads/2024/12/DoD_China-Report_2024.pdf (text extracted: "longer-range HHQ-9 (100 km)") | agree |
| CN_SAM_HHQ9 | range_km max | 200 | Wikipedia HQ-9: 120 km (land HQ-9); Wikipedia 052C: 110 nm slant range | https://en.wikipedia.org/wiki/HQ-9 | agree (within min/max) |
| CN_SAM_HHQ9 | speed_mach | 4.2 | Mach 4.2 (Defence International 2001), infobox Mach 4+ | https://en.wikipedia.org/wiki/HQ-9 | agree |
| CN_SAM_HHQ9 | warhead_kg | 180 | 180 kg | https://en.wikipedia.org/wiki/HQ-9 | agree |
| CN_SAM_HHQ9 | launch_weight_kg / length_m | 2000 / 6.8 | ~2,000 kg / 6.8 m | https://en.wikipedia.org/wiki/HQ-9 | agree |
| CN_SAM_HHQ9 | launcher | 8 x 6 revolvers, 48 missiles | "eight 6-cell VLS ... a total of 48 missiles" | https://www.naval-technology.com/projects/luyangclassmissilede/ | agree |
| CN_SAM_HHQ9 | guidance | DISPUTED TVM/SARH vs ARH | Wikipedia infobox SARH, text TVM + terminal active | https://en.wikipedia.org/wiki/HQ-9 | agree (dispute correctly recorded) |
| CN_SAM_HHQ9B | range_km | 200 (150-260) | DoD: latest HHQ-9 "extended range of up to 150 km"; Wertheim 108 nm (via search summary); Wikipedia HQ-9B 260 km | DoD PDF above; https://en.wikipedia.org/wiki/HQ-9 | agree on envelope; see finding on headline value |
| CN_SAM_HHQ9B | max_altitude_m | 50000 | HQ-9B flight ceiling 50 km | https://en.wikipedia.org/wiki/HQ-9 | agree |
| CN_SAM_HHQ9B | launcher | 64 cells on 052D | 64 cells (32 fwd + 32 aft), GJB 5860-2006 | https://en.wikipedia.org/wiki/Type_052D_destroyer | agree |
| CN_SAM_HHQ9B | ioc_year | 2014 | Kunming commissioned 21 Mar 2014 | https://en.wikipedia.org/wiki/Type_052D_destroyer | agree |
| CN_SAM_HHQ16 | range_km | 40 (40-80) | DoD 40 km; Missilery 3.5-40 km vs fighters, HQ-16B 75 km; zh-wiki B ~70, C ~80 | DoD PDF; https://en.missilery.info/missile/hq16 ; https://zh.wikipedia.org/wiki/红旗-16中程防空导弹 | agree |
| CN_SAM_HHQ16 | min/max altitude | 15 / 18000 | 15-18,000 m | Missilery hq16; zh-wiki | agree |
| CN_SAM_HHQ16 | launch_weight / length / diameter | 615 / 5.01 / 0.34 | 615 kg / 5,010 mm / 340 mm (Missilery); 650 kg / 5.2 m (zh-wiki) | Missilery hq16 | agree |
| CN_SAM_HHQ16 | warhead_kg | 70 | Missilery HQ-16 page: 65 kg; zh-wiki 70/170 | https://en.missilery.info/missile/hq16 | partial: 65 kg omitted (finding) |
| CN_SAM_HHQ16 | speed_mach | 3 | Mach 3 (zh-wiki); 750 m/s average (Missilery) | zh-wiki; Missilery | agree |
| CN_SAM_HHQ16 | ioc_year | 2008 | 3 Jan 2008, hull 529 | zh-wiki HQ-16 | agree |
| CN_SAM_HHQ16 | launcher (054B) | 32 on first two, 48 from third | same | https://en.wikipedia.org/wiki/Type_054B_frigate | agree |
| CN_SAM_HHQ16 | launcher (956E/EM) | 32 / 48 (32+16) | Hangzhou/Fuzhou 32; Taizhou/Ningbo 48 | https://en.wikipedia.org/wiki/Sovremenny-class_destroyer ; https://armyrecognition.com/news/navy-news/2026/china-replaces-all-russian-systems-on-taizhou-destroyer-to-gain-wider-and-faster-missile-coverage | agree |
| CN_SAM_HHQ10 | range_km | 9 (6-10) | Missilery: 6 km subsonic / 9 km supersonic; Wikipedia: 9 subsonic / 6 supersonic | https://en.missilery.info/missile/fl-3000n ; https://en.wikipedia.org/wiki/HQ-10 | agree (disagreement recorded) |
| CN_SAM_HHQ10 | min_range / speed / warhead | 0.5 / 2.5 / 3 | 500 m / Mach 2.5 / 3 kg | Missilery fl-3000n | agree |
| CN_SAM_HHQ10 | length / diameter | 2 / 0.12 (0.127) | 2 m / 0.12 m; Wikipedia 127 mm | Missilery; Wikipedia | agree |
| CN_SAM_HHQ10 | ioc_year | 2011 (2011-2013) | text 2011, infobox 2013 | https://en.wikipedia.org/wiki/HQ-10 | agree |
| CN_SAM_HHQ10 | carried_by FFG_053H3 | yes | HQ-7 "replaced with 1 x 8-cell HQ-10 on PLA ships" | https://en.wikipedia.org/wiki/Type_053H3_frigate | agree |
| CN_SAM_HHQ7 | range / min range | 12 (7-15) / 0.7 | FM-90: 0.7-12 km aircraft, 15 km helo, 7 km AShM (APA); Missilery FM-90 15 km | https://www.ausairpower.net/APA-HQ-7-Crotale.html ; https://en.missilery.info/missile/hq7 | agree |
| CN_SAM_HHQ7 | speed / warhead / weight | 2.3 / 15 / 84.5 | M2.3 (FM-80), M2.6 (FM-90); 15 kg; 84.5 kg | Missilery hq7; APA | agree |
| CN_SAM_HHQ7 | magazine | 24 (24-32) | 24 total (Missilery); 32 per Jane's (Wikipedia Type 052) | Missilery hq7; https://en.wikipedia.org/wiki/Type_052_destroyer | agree |
| CN_SAM_HHQ7 | status note | Harbin decommissioned 28 Aug 2026 | same; Qingdao active | Wikipedia Type 052 | agree |
| CN_SAM_RIF | range / alt | 150 / 10-27,000 m | 150 km; 10 m-27 km; 6 x 8 revolvers, 48 rounds | https://en.wikipedia.org/wiki/Type_051C_destroyer ; https://missilethreat.csis.org/defsys/s-300/ | agree |
| CN_SAM_RIF | warhead / length / diameter | 143 / 7.5 / 0.519 | 143 kg / 7.50 m / 0.51 m | CSIS | agree |
| CN_SAM_RIF | ioc_year | 2006 | Shenyang commissioned 1 Jan 2006 | Wikipedia Type 051C | agree |
| CN_SAM_SHTIL | range / alt / speed | 32 / 15,000 / M3.6 | 32 km > 1,000 m; 15-15,000 m; 1,230 m/s | https://en.missilery.info/missile/schtil-1 | agree |
| CN_SAM_SHTIL | warhead / weight / length / dia | 70 / 715 / 5.55 / 0.40 | 70 / 715 / 5,550 mm / 400 mm | Missilery schtil-1 | agree |
| CN_SAM_SHTIL | launch_interval_s | 12 (3-12) | Army Recognition 10-15 s (4-6/min); Missilery Shtil-1 page says 1-2 s (VLS system) | armyrec-taizhou-2026; Missilery schtil-1 | partial (citation finding) |
| CN_SAM_HQ19 | target_class_range_km | 3000 | "tests to verify its capability against 3,000 km-class ballistic missiles" | DoD CMPR 2024 PDF | agree |
| CN_SAM_HQ19 | max_altitude / ioc | 200-500 km low / 2018 | Wikipedia infobox 200-500 km, limited operation 2018; DoD "is fielding" CH-AB-02 | https://en.wikipedia.org/wiki/HQ-19 ; DoD PDF | agree |
| CN_CIWS_730 | barrels / rpm / range | 7 / 5800 (4200-5800) / 3 | 7; 5,800 max, 4,600-5,800 (NavalTech); up to 3 km | https://en.wikipedia.org/wiki/Type_730_CIWS ; Naval Technology 052C | agree |
| CN_CIWS_730 | ammunition_rounds | 1280 (640-1280) | infobox 1,280 box, text 640 drum | Wikipedia Type 730 | agree |
| CN_CIWS_1130 | rpm / range | 10000 (9000-11000) / 3 (3-4) | 9,000-11,000; 3 km sea-skimmer, 4 km surface, 5 km max | https://zh.wikipedia.org/wiki/1130型近程防御武器系统 | agree |
| CN_CIWS_1130 | ammunition_rounds / ioc | 2560 / 2013 (2009-2013) | 2 x 1,280; production 2009 | zh-wiki 1130 | agree |
| CN_CIWS_1130 | fit (956EM, 054B, 052D from Nanjing) | as file | Taizhou/Ningbo 2 x 1130; 054B 1 x H/PJ-11; 052D from Nanjing | Wikipedia Sovremenny; Wikipedia 054B; zh-wiki 1130 | agree |
| CN_CIWS_AK630 | rpm / mv / range / ammo | 5000 / 900 / 4 / 2000 | 4,000-5,000; 900 m/s; 4,000 m air, 5,000 m surface; 2,000 rounds | http://www.navweaps.com/Weapons/WNRussian_30mm-54_ak-630.php | agree |
| CN_CIWS_AK630 | fit on 956E after refit | retained | Hangzhou/Fuzhou keep 4 x AK-630 | Wikipedia Sovremenny | agree |
| CN_GUN_PJ38 | designation / rpm | H/PJ-38 aka H/PJ-45 / null | Lu Yi: official H/PJ-45; no rpm given | https://en.wikipedia.org/wiki/H/PJ-38_130mm_naval_gun | agree |
| CN_GUN_PJ38 | range_km | 29.6 (Wertheim 16 nm) | could not open (USNI 403) | - | unverified |

About 45 figures checked; 41 confirmed, 2 partial, 1 unverified, and none contradicted on simulation-critical values.

## Citation audit

| Source id | Claim checked | Result |
|---|---|---|
| dod-cmpr-2024 | HHQ-9 100 km, extended version up to 150 km, HHQ-16 40 km, HQ-19 vs 3,000 km-class, CH-AB-02 fielding | supported |
| navaltech-type052c | 8 x 6 VLS, 48 HQ-9 | supported |
| navaltech-type052c | "Six ships" (HHQ-9 notes) | NOT supported: page says the PLAN "operates two Type 052C" (stale page) |
| navaltech-type052c | Type 730 barrels = 7 | NOT supported: page gives rate and range but no barrel count |
| navaltech-type052c | Type 730 4,600-5,800 rpm, 3 km | supported |
| missilery-fl3000n | 6/9 km, 0.5 km, Mach 2.5, 3 kg, 2 m, 0.12 m | supported |
| wiki-hq10 | 9/6 km, 1.5 m-6 km, 127 mm, 2011 vs 2013 | supported |
| missilery-hq16 | 3.5-40 km, 15-18,000 m, 615 kg, 5.01 m, 0.34 m | supported (but page's 65 kg warhead not used) |
| zhwiki-hq16 | 1.5 km min, Mach 3, 70/170 kg, 650 kg, 5.2 m, 3 Jan 2008 | supported |
| csis-mt-s300 | 150 km, 143 kg, 7.50 m, 0.51 m, 10,000 km/h | supported |
| wiki-type-051c | 48 rounds, 6 x 8, 10 m-27 km, 1 Jan 2006 | supported |
| ausairpower-hq7 | FM-90 envelopes, 15 kg, 84 kg, 2.89 m | supported |
| missilery-hq7 | Mach 2.3/2.6, 24 missiles, 84.5 kg, 3.0 m, 0.156 m | supported |
| missilery-shtil1 | 32 km, 1,230 m/s, 70 kg, 715 kg | supported |
| missilery-shtil1 | launch interval 3-12 s | NOT supported: page gives 1-2 s between launches |
| armyrec-taizhou-2026 | 48-cell H/AKJ-16, 2 x H/PJ-11 at 10,000-11,000 rpm, HQ-16 40-70 km, Shtil 4-6/min | supported |
| navweaps-ak630 | 4,000-5,000 rpm, 900 m/s, 4/5 km, 2,000 rounds, 8,100 m | supported |
| wiki-sovremenny | refit fits per ship | supported |
| wiki-type-054b | 32/48 cells, HHQ-10, H/PJ-11 | supported |
| wiki-type-053h3 | HQ-7 replaced by HQ-10 (citation needed) | supported (caveat recorded in file) |
| wiki-type-052 | Harbin decommissioned 28 Aug 2026; 32 HQ-7 (Jane's) | supported |
| wiki-hq19 | 200-500 km, 2018 limited operation | supported |
| zhwiki-hpj11 | 9,000-11,000 rpm, 3/4/5 km, 2 x 1,280, 2009 | supported |
| wiki-type730 | 5,800 rpm, 3-4 km, 1,280/640 rounds, 2003 | supported |
| wiki-hpj38 | H/PJ-45 designation, 2005 design | supported |
| popsci-type055-launch-2017 | HQ-19 named as possible future VLS weapon; H/PJ-38; Type 1130 | supported |
| usni-proceedings-*, navalnews-parade-2025, navalnews-large-calibre-gun-2026, scmp-051c-refit-2026 | various | could not open (HTTP 403); Wertheim 108 nm confirmed only through a search summary |

That makes 21 sources audited with 3 failing datum-level checks.

## Findings

1. **minor - CN_SAM_HHQ9.notes (citation).** The notes say "Six ships, 48 rounds each (Naval Technology; Wikipedia)". The Naval Technology page actually says the PLAN "operates two Type 052C". Six ships is correct (Wikipedia), but drop Naval Technology as the source for the ship count. https://www.naval-technology.com/projects/luyangclassmissilede/
2. **minor - CN_CIWS_730.barrels (citation).** `navaltech-type052c` is cited for 7 barrels, but that page gives no barrel count. Remove it from the sources; Wikipedia supports 7. https://en.wikipedia.org/wiki/Type_730_CIWS
3. **minor - CN_SAM_HHQ16.warhead_kg.** Missilery's HQ-16 page gives a 65 kg warhead for the HQ-16 itself. The file cites only zh-wiki (70/170) and implies Missilery has only Russian-round figures. Add min 65 and max 70 and cite missilery-hq16. https://en.missilery.info/missile/hq16
4. **minor - CN_SAM_SHTIL.launch_interval_s (citation).** The note says "One missile every 3-12 s per Naval Technology and Missilery.info". The Missilery Shtil-1 page says 1-2 s, which refers to the VLS system. Army Recognition 2026 says 10-15 s between launches on the arm launchers. Use value 12 with min 10 and max 15 (Army Recognition), and drop missilery-shtil1 from this datum. https://armyrecognition.com/news/navy-news/2026/china-replaces-all-russian-systems-on-taizhou-destroyer-to-gain-wider-and-faster-missile-coverage
5. **minor - CN_SAM_HHQ9B.range_km (calibration and consistency).** For the HHQ-9 the file takes the US official DoD figure (100 km) as the value. For the HHQ-9B it takes the trade-press Wertheim figure (200 km) over the DoD figure ("extended range of up to 150 km"). Both stay inside min/max. A simulation using the value will still give the 052D/055 33% more reach than the US government credits. Either use 150 as the value, or explain in the note why the trade-press figure is preferred. DoD CMPR 2024 text: https://www.andrewerickson.com/wp-content/uploads/2024/12/DoD_China-Report_2024.pdf
6. **minor - CN_SAM_HHQ16.cells_per_round (calibration).** This is labelled `high` but rests on one source (navalnews-parade-2025), and I could not open that page (403). Under SCHEMA.md one reliable source gives `medium`. Add a second source, such as Wikipedia Type 054A/054B or Army Recognition 2026, which describe one HQ-16 per H/AKJ-16 cell, or downgrade to medium.
7. **minor - CN_CIWS_730.rate_of_fire_rpm.** The min of 4,200 rpm is not a lower rate of fire. Wikipedia gives it as a sustained-fire limit, advising against firing above 4,200 rpm because of barrel wear. A better min would be 4,600 (Naval Technology), with 4,200 kept in the note as the sustained-fire limit. https://en.wikipedia.org/wiki/Type_730_CIWS

## Things confirmed that deserve mention

- The DoD figures (HHQ-9 100 km, extended version 150 km, HHQ-16 40 km) are quoted accurately, including page context.
- HQ-19 is correctly recorded with 3,000 km as a TARGET range class, not interceptor range. This is a common error the file avoids.
- Platform fits after the PLAN refits are right: Sovremenny 32/48 cells, AK-630 kept on the 956E, Type 1130 on the 956EM, HQ-10 on the 053H3, and 054B cells 32 then 48. Harbin's decommissioning on 28 Aug 2026 is current.
- HQ-10's 6/9 km subsonic/supersonic inversion between sources is disclosed instead of hidden.

## Resolution

Resolved 2026-12-08. WebSearch budget was used up partway through, so the remaining checks used WebFetch on chosen pages.

1. **CN_SAM_HHQ9B range_km: accepted.** The CMPR 2024 text (p. 88, extracted from the PDF) reads "HHQ-9 (100 km) VLS SAM, the latest version of which has an extended range of up to 150 km". Value is now 150 (min 150, max 260), with DoD listed first and the USNI 200 km and land HQ-9B 260 km figures kept in the note. This matches the HHQ-9 entry's use of the DoD figure.
2. **CN_SAM_HHQ16 warhead_kg: accepted.** Missilery's HQ-16 page lists a 65 kg warhead. Value is now 65 (min 65, max 70), citing missilery-hq16 and zhwiki-hq16. Confidence is raised from low to medium and the note is corrected.
3. **CN_SAM_HHQ9 notes: accepted.** Naval Technology says the PLAN "operates two Type 052C", so the six-ship count is now attributed to Wikipedia only. Naval Technology is still cited for the 48-missile load, which it does state.
4. **CN_CIWS_730 barrels: accepted.** The Naval Technology Type 052C page gives no barrel count, so navaltech-type052c is removed. Wikipedia's Type 730 article ("seven-barrelled") still supports 7.
5. **CN_SAM_SHTIL launch_interval_s: recorded as range (partly rejected).** The 3-12 s figure was cited to missilery-uragan, not missilery-shtil1. The Uragan page does say "intervals of 3 to 12 seconds", and Naval Technology (Sovremenny) says "1 missile per 3 to 12 seconds", so the original citation was valid. Army Recognition 2026 gives 10-15 s for the arm launchers, so it is now the first source. Value stays 12, now with min 3 and max 15, and all sources are kept. missilery-shtil1 was added because it explicitly contrasts 1-2 s from the VLS with 12 s for the inclined single-arm launcher, which supports the 12 s value.
6. **CN_SAM_HHQ16 cells_per_round: accepted (downgraded).** No second source stating one HQ-16 per cell could be found: the Wikipedia Type 054A and 054B articles, Missilery and Army Recognition 2026 give only H/AKJ-16 cell counts. The Naval News page returned 403. Confidence is lowered from high to medium.
7. **CN_CIWS_730 rate_of_fire_rpm: accepted.** Wikipedia's Type 730 article describes 4,200 rpm as a one-minute sustained-fire limit set by barrel wear. min is now 4,600 (Naval Technology), and 4,200 is explained in the note as the sustained-fire limit.

The validator reports 0 errors and 0 warnings.
