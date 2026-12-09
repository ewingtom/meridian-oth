# Judge report: cn/weapons.asw.1.json (China ASW weapons, mines, sonobuoys, UUVs)

Judge run: 2026-12-08. Validator: `node scripts/navaldb-validate.mjs` reports 12 entries and 144 datums (0 high / 40 medium / 104 low; 97 estimates; 54 null), with 0 errors and 0 warnings.

Web access: WebFetch worked for the whole run. The shared WebSearch budget for this turn was already used up when I made my first search, so I found every source myself by opening primary pages directly: the DoD CMPR 2024 PDF, CMSI CMS-3, CMR-30 and CMR-38, the CMSI 2023 conference summary, ONI's March 2026 testimony, CRS RL33153, NavWeaps, Naval Technology, The Paper, Covert Shores and Wikipedia. I could not run a fresh search for the Type 87 rocket's range, which the file leaves null.

## Verdict

This is a careful, conservative file. Every figure I could check against an independent page matches its source. The heavyweight torpedo figures that have no real basis (Yu-6 45 km / 65 kn, Yu-9/Yu-10) are honestly labelled low confidence and estimated, with clear warnings. Uncertainties are recorded as min/max instead of being hidden (Yu-7 9.5-14.1 km, mine inventory 50,000-100,000, Yu-8 30-50 km). Every quote I checked is real and verbatim: DoD's 30 km torpedo-carrying missile, CRS on wake-homing torpedoes, CMSI on the new ADCAP-class torpedo, ONI on HSU001/AJX002, CMR-38's sonobuoy assumptions, and CMS-3's EM-52 table. I found no critical errors. The weaknesses are:

- **Yu-8 flight speed.** The Yu-8 "cruise" Mach of 1.5 is really a maximum speed. The page it comes from is ambiguous about which missile generation it describes, and Wikipedia credits Mach 1.5 to CY-1 and Mach 0.9 (subsonic turbojet) to CY-2. That conflict is not recorded.
- **Type 87 rounds per ship.** The figure of 36 is borrowed from the Type 053H3 but marked estimate=false.
- **Type 87 service year.** 1987 is cited to a page that gives no date.
- **Two smaller items.** The Yu-3's role is described differently from Wikipedia without saying so, and some Yu-4 platform fits are only weakly supported.

Score: 8.5/10.

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| CN_TORP_YU6 | range_km | 45 (low, est) | 45 km (unsourced infobox) | https://en.wikipedia.org/wiki/Yu-6_torpedo | agree (calibration appropriate) |
| CN_TORP_YU6 | speed_kn | 65 (low, est) | "65 kt (maximum for attack)" | https://en.wikipedia.org/wiki/Yu-6_torpedo | agree |
| CN_TORP_YU6 | diameter / ioc | 533 mm / 2005 | 533 mm / in service 2005 | https://en.wikipedia.org/wiki/Yu-6_torpedo | agree |
| CN_TORP_YU6 | guidance | wire + active/passive + wake | "Passive / active acoustic homing + wake homing + wire guidance" | https://en.wikipedia.org/wiki/Yu-6_torpedo | agree |
| CN_TORP_YU6 | CRS quote | "wire-guided and wake-homing torpedoes"; "very difficult ... to decoy" | verbatim | https://www.everycrsreport.com/files/2025-04-24_RL33153_e7d0d9c799c5e97e4cb6e661498b2bed09b722c6.html | agree |
| CN_TORP_YU9 | ioc_year | 2012 (low, est) | "Yu-9 finally became fully operational in 2012" | https://en.wikipedia.org/wiki/Yu-6_torpedo | agree |
| CN_TORP_YU9 | new torpedo assessment | "roughly comparable to the MK48 ADCAP" | verbatim | CMSI 2023 summary, https://usnwc.edu/_images/portals/0/NWCDepartments/China-Maritime-Studies-Institute/Naval-War-College_China-Maritime-Studies-Institute_CHINESE-UNDERSEA-WARFARE_CONFERENCE-SUMMARY_20230505cb9e.pdf | agree |
| CN_TORP_YU9 | ONI "more sophisticated torpedoes" | quoted | present | https://www.uscc.gov/sites/default/files/2026-03/RADM_Brookes_Testimony.pdf | agree |
| CN_TORP_YU3 | range / speed | 15 km / 40 kn (6-15, 30-40) | 6 km @ 30 kn original; 15 km @ 40 kn upgraded | https://en.wikipedia.org/wiki/Yu-4_torpedo | agree |
| CN_TORP_YU3 | warhead / weight | 309 kg / 1,775 kg | 309 kg / 1,775 kg | https://en.wikipedia.org/wiki/Yu-4_torpedo | agree |
| CN_TORP_YU3 | length | 7.7 (7.7-7.75) | CMR-30: Yu-4 7.7 m, Yu-1 7.5 m; Wiki 7.75 m | CMR-30 PDF (cited URL) | agree |
| CN_TORP_YU3 | Yu-3 timeline | design 1984, firings May 1988, warshots 1989 | same | CMR-30 PDF | agree |
| CN_TORP_YU3 | Yu-4A/B dates | Dec 1982 / Mar 1987 | same | https://en.wikipedia.org/wiki/Yu-4_torpedo | agree |
| CN_TORP_YU7 | range_km | 14.1 (9.5-14.1) | Wiki 14.1 km; The Paper baseline 9,500 m, later >14,000 m | https://en.wikipedia.org/wiki/Yu-7_torpedo ; https://www.thepaper.cn/newsDetail_forward_1359942 | agree |
| CN_TORP_YU7 | speed_kn | 45 (40-45) | Wiki ">45 kn"; The Paper 40 kn baseline, >45 kn later | same | agree |
| CN_TORP_YU7 | max_depth | 400 | 400 m | https://en.wikipedia.org/wiki/Yu-7_torpedo | agree |
| CN_TORP_YU7 | warhead / weight / length | 45 kg / 235 (230-235) / 2.7 (2.6-2.86) | 45 kg; 235 kg (Wiki), 230 kg (Paper); 2.7 m (Wiki), 2.86 m (Paper) | same | agree |
| CN_TORP_YU7 | ioc | 1994, Harbin first ship | "1994年定型后装备部队"; Harbin first | The Paper | agree |
| CN_TORP_YU11 | depth / warhead / length / dia | 600 / 45 / 3 / 324 | ">600 m?" / 45 kg / 3 m / 324 mm | https://en.wikipedia.org/wiki/Yu-11_torpedo | agree |
| CN_TORP_YU11 | KQ-200 / helicopter statements | "no pump jet torpedoes ... on PLAN helicopters" | verbatim | CMR-38 PDF (cited URL) | agree |
| CN_TORP_5365KE | range / speed | 19 km / 45 kn | 19,000 m / 45 kn | http://www.navweaps.com/Weapons/WTRussian_post-WWII.php | agree |
| CN_TORP_5365KE | warhead / weight / length / ioc | 300 / 2,070 / 7.2 / 1969 | 300 kg / 2,070-2,100 kg / 7.200 m / 1969 | NavWeaps | agree |
| CN_TORP_5365KE | TEST-71 figures in notes | 35-40 kn, ~800 m seeker, ~400 m depth | 15 km/40 kn, 25 km/35 kn; homing 800 m; ~400 m | NavWeaps | agree |
| CN_ASW_YU8 | range_km | 30 (30-50) | DoD: "torpedo-carrying missile with a range of 30 km" (weapon unnamed); Paper: CY-2 target ~50 km | DoD CMPR 2024 PDF (cited URL); The Paper | agree |
| CN_ASW_YU8 | speed_cruise_mach | 1.5 (0.7-1.5) | Paper: max "M1.5以上", terminal M0.7; Wikipedia: Mach 1.5 is CY-1, CY-2 is Mach 0.9 turbojet | The Paper; https://en.wikipedia.org/wiki/Yu-8 | partly disagree (see F1) |
| CN_ASW_YU8 | ioc / redesignation | 2006 / 2002 | "鱼-8于2006年和054A型导弹护卫舰同期服役"; renamed 2002 | The Paper | agree |
| CN_ASW_YU8 | platforms | 054A, 052D/DL, 055 | 054A: "Yu-8 anti-submarine missile"; DoD: can be fired from Luyang III and Renhai | https://en.wikipedia.org/wiki/Type_054A_frigate ; DoD CMPR 2024 | agree |
| CN_ASW_CY5 | range / platform | 30 km / 052D | "reported 30 km"; 052D VLS lists "CY-5 anti-submarine missile" | https://en.wikipedia.org/wiki/Yu-8 ; https://en.wikipedia.org/wiki/Type_052D_destroyer | agree |
| CN_ASW_CY5 | ioc | 2012 (first shown) | revealed 2012 at Hong Kong, no service date | https://en.wikipedia.org/wiki/Yu-8 | agree |
| CN_ASW_TYPE87 | barrels / launchers | 6, two per ship | "two Type 87 six-round anti-submarine rocket launchers"; "2 × 6 Type 87 240mm" | https://www.naval-technology.com/projects/jiangwei-class/ ; Type 054A Wikipedia | agree |
| CN_ASW_TYPE87 | calibre_mm | 240 (240-252) | 054A Wiki "240mm"; RBU-1200 projectile 251.7 mm | Type 054A Wiki; https://en.wikipedia.org/wiki/RBU-1200 | agree |
| CN_ASW_TYPE87 | rounds_per_ship | 36 (estimate=false) | "2 × 6-tube Type 3200 ASW rocket launchers (36 rockets)" on 053H3 only | https://en.wikipedia.org/wiki/Type_053H3_frigate | value sourced, flag wrong (see F2) |
| CN_ASW_TYPE87 | RBU-1200 parent data (notes) | 400-1,200 m, 30 kg, 73 kg, 6.25 m/s, 350 m | same | RBU-1200 Wikipedia | agree |
| CN_ASW_TYPE87 | ioc_year | 1987 (from navaltech) | Naval Technology page gives no date | Naval Technology Jiangwei | citation does not support (see F3) |
| CN_MINE_NAVAL | inventory | 50,000 (50k-100k) | "estimates range from fifty thousand to a hundred thousand" | CMS-3 PDF (cited URL) | agree |
| CN_MINE_NAVAL | EM-52 dims / weight / warhead | 3.7 m, 0.45 m, 629 kg, 140 kg | same (Table 1) | CMS-3 | agree |
| CN_MINE_NAVAL | depth / Pk / dates | 200 (goal 500) / 0.8 / 1981-87-89 | 2-200 m, goal 500 m; 80%; same dates | CMS-3 | agree |
| CN_MINE_NAVAL | attack speed | 80 m/s (40-80) | "approximately 80 meters per second"; 5 s from 200 m | CMS-3 | agree |
| CN_SONOBUOY | detection / endurance / link | 2 km / 2 h / 60 km | "2 km sonar range, 2 hour operating limit, and 60 km range for communications" (assumed in a PLA paper) | CMR-38 PDF | agree (low/est correct) |
| CN_SONOBUOY | ioc | 2017 (2015-2017) | KQ-200 "entered service in 2017" | CMR-38 | agree |
| CN_UUV_HSU001 | length / dia / weight | 5 / 1 / 3,000 kg | "5-meter long HSU001"; Wiki 5 m, 1 m, 3 t | http://www.hisutton.com/Chinese-XLUUVs.html ; https://en.wikipedia.org/wiki/HSU-001 | agree |
| CN_UUV_HSU001 | ONI wording | "HSU001 (likely ISR-configurable) and AJX002" | verbatim | ONI testimony PDF | agree |

## Citation audit (16 checks)

| Citation | Datum | Supports? |
|---|---|---|
| dod-cmpr-2024 | Yu-8/CY-5 30 km; "lack a robust deep-water ASW capability"; Renhai 112-cell with ASW missiles | Yes, verbatim |
| crs-rl33153-2025 | wake-homing decoy quote | Yes |
| cmsi-undersea-quicklook-2023 | ADCAP comparison | Yes |
| oni-brookes-uscc-2026 | HSU001/AJX002; more sophisticated torpedoes | Yes |
| cmsi-cmr30-fulltext | Yu-4 7.7 m; Yu-3 dates; Yu-3BG / possibly Yu-6 on 091 | Yes |
| cmsi-cmr38-fulltext | sonobuoy 2 km / 2 h / 60 km; KQ-200 2017; Yu-11 helicopter statement | Yes |
| cmsi-cms3-mine-warfare-2009 | EM-52 table; inventory | Yes |
| navweaps-ru-torpedoes-postwar | 53-65K figures | Yes. The page lists 53-65K, not "KE", and TEST-71/71MKE, not 71ME; the file acknowledges the variant ambiguity |
| thepaper-yu7-2015 | Yu-7 figures; Yu-8 2002/2006; Mach 1.5 / 0.7 | Yes. The Mach figure is a maximum, not a cruise speed (F1) |
| wiki-yu7-torpedo | Yu-7 specs | Yes |
| wiki-yu4-torpedo | Yu-4 specs | Yes |
| wiki-yu11-torpedo | Yu-11 specs | Yes |
| wiki-yu8 | CY-5 30 km; 2012 reveal; data link | Yes. The page gives no Yu-8 range, as the file says |
| wiki-type053h3 | 36 rockets | Yes, but for the 053H3 "Type 3200", not the 054A |
| navaltech-jiangwei | Type 87 six-round x2 | Yes. It does not support ioc_year 1987 (F3) |
| hisutton-chinese-xluuvs-2025 / wiki-hsu001 | HSU001 5 m | Yes |

Failed or partly failed: 2 (navaltech-jiangwei for ioc_year; thepaper for a "cruise" Mach value that is really a maximum).

## Findings

**F1 (minor). CN_ASW_YU8 speed_cruise_mach = 1.5.** The Paper gives "最大飞行速度在M1.5以上" (maximum flight speed above Mach 1.5) and a terminal speed of Mach 0.7. That makes 1.5 a peak speed, not a cruise speed. Wikipedia, which the file cites elsewhere, credits Mach 1.5 to CY-1 and describes CY-2 (which the file equates with the Yu-8) as a Mach 0.9 subsonic turbojet with a 55-56 km range. That conflict is not recorded.
- Correction: put Mach 1.5 in max, add the CY-2 Mach 0.9 claim as a disputed alternative, and note that the generation each Mach figure belongs to is uncertain. Alternatively, null the value and keep only the min/max.
- Sources: https://www.thepaper.cn/newsDetail_forward_1359942 and https://en.wikipedia.org/wiki/Yu-8

**F2 (minor). CN_ASW_TYPE87 rounds_per_ship = 36, estimate=false.** The only source is the Type 053H3 article ("2 × 6-tube Type 3200 ... (36 rockets)"), and the file itself says the figure is "assumed similar on the Type 054A". Applying it to the modelled 054A fit is an estimate.
- Correction: set estimate=true.
- Source: https://en.wikipedia.org/wiki/Type_053H3_frigate

**F3 (minor). CN_ASW_TYPE87 ioc_year = 1987 cites navaltech-jiangwei.** That page gives no date; the year is inferred from the designation.
- Correction: cite no source (or the designation inference only) and keep low/estimate.
- Source: https://www.naval-technology.com/projects/jiangwei-class/

**F4 (minor). CN_TORP_YU3: Yu-3 role.** The file calls the Yu-3 a deep-water acoustic homing torpedo for the Type 091 and implies an ASW role. English Wikipedia says it was "designed to be fired from submarines against surface targets". The disagreement is not recorded.
- Correction: note the conflicting role descriptions.
- Source: https://en.wikipedia.org/wiki/Yu-3_torpedo

**F5 (minor). CN_TORP_YU3 carried_by includes CN_SSN_093 and CN_SSP_039A.** This rests only on a Jane's-derived Wikipedia tube-compatibility statement. A modern boat carrying 1980s Yu-4s is plausible only as a tube capability, not as a loadout.
- Correction: keep the entries but mark them "tube-compatible, not a normal load", or drop them.

**F6 (minor, completeness). CN_ASW_TYPE87 range_km is null.** The RBU-1200 parent's 1.2 km is in the notes, but no figure is given for the Chinese rocket. I could not find one because the search budget was exhausted, so this stays an open item; null is acceptable.

No critical or major errors found. The overall calibration is sound: no high-confidence labels, medium is used only where two or more independent sources agree, and the estimate flags are correct apart from F2.

## Resolution

Fix pass run on 2026-12-08. No finding had been dealt with before this pass. WebSearch and WebFetch both worked. I re-opened The Paper, the Wikipedia pages for Yu-8 and Yu-3, Naval Technology's Type 054A page and WeaponSystems.net's Type 87 page. After the fixes the validator reports 0 errors and 0 warnings (144 datums: 41 medium / 103 low).

- **F1 (Yu-8 speed_cruise_mach): accepted and recorded as a range.** The Paper says "鱼-8的最大飞行速度在M1.5以上，末端巡航飞行速度为M0.7", which is a maximum above Mach 1.5 and a terminal cruise speed of Mach 0.7. The value is now 0.7, the figure the source itself calls a cruise speed. Mach 1.5 is kept only as the max (min 0.7). wiki-yu8 is now cited. The note records the disputed attribution: Wikipedia credits Mach 1.5 to CY-1 and gives CY-2 as a Mach 0.9 / 55 km turbojet. Confidence stays low.
- **F2 (Type 87 rounds_per_ship): accepted.** estimate is now true. I added WeaponSystems.net as a second source; it says "12 rockets ready to fire of 36 carried in total" but only for "most ships", not specifically the 054A.
- **F3 (Type 87 ioc_year): accepted, with a better source.** navaltech-jiangwei is removed. WeaponSystems.net says "The first of these became operational in 1992", so the value is now 1992 with min 1987 and max 1992. The 1987 lower bound is only an inference from the designation. Confidence is low, from a single C source.
- **F4 (Yu-3 role): accepted.** The related_systems entry already recorded the conflict. I added the conflict (Wikipedia "against surface targets" vs CMSI CMR 30's ASW framing) to variant_modelled as well.
- **F5 (Yu-3/Yu-4 on Type 093 / 039A): accepted (kept, re-labelled).** carried_by_note now says these boats are listed for tube compatibility only, not as a normal load.
- **F6 (Type 87 range_km null): resolved and recorded as a range.** Naval Technology's 054A page says "can strike under-water targets within the range of 1,200m". WeaponSystems.net says the Type 81G rocket used by the Type 87 "can be launched out to 5 km". The value is 1.2 km (the better-rated source, and conservative), with min 1.2 and max 5. Confidence is low and the note explains the disagreement.
- **Also:** both new pages give a 34 kg warhead, so warhead_kg, previously null, is now 34 kg (medium). New source records added: navaltech-054a (same id and URL as in cn/visual.1.json) and weaponsystems-type87.
