# Judge report: `cn/sensors.1.json` (China, shipborne radars, 12 entries)

Judge: independent audit, 2026-12-08. Validator: `node scripts/navaldb-validate.mjs data/navaldb/cn/sensors.1.json` returned **0 errors, 0 warnings** (12 entries, 68 datums: high 1 / medium 6 / low 61; 51 estimates; 30 null).

Research note: the shared WebSearch budget was already used up when this audit started, so every WebSearch call returned "budget used up". All checking below was done with WebFetch on pages I chose: CSIS ChinaPower, JHU/APL, Janes, The War Zone, Army Recognition, Naval Technology, AFCEA, Seaforces, the Russian Fregat specification table, the vendor listings, and the English and Chinese Wikipedia articles. Points I could not check without search are marked "not verified".

## Verdict

This is a careful, heavily hedged file. Nearly every figure I opened matches its cited page. Proxies from Russian parent systems are clearly labelled. Nulls are used honestly where no public figure exists. The 346B / 518 / 517 identification problems are flagged openly rather than hidden. The most serious problem is a platform-fit error: the Type 345 (HHQ-7 director) entry lists the Type 054 and Type 053H3 frigates as current carriers. Yet the Wikipedia pages the file itself cites say HQ-7 was replaced by HQ-10 on both classes (Type 054 in a 2020 refit, 24-cell launcher; PLAN 053H3s from about 2015, 8-cell). Two value choices would also bias a simulation:
- The MR-90 `system_simultaneous_engagements` best value is 12. That is the brochure maximum for a 12-illuminator ship, while PLAN ships carry 4 or 6.
- The Type 382 range against a fighter (a proxy figure) is set at 200 km. That is the most optimistic Fregat variant; most variants are 120-130 km.

The rest are calibration and citation-wording issues. Score for the file as found: **8/10**.

## Figures independently checked

| # | Entry | Field | File value | Judge value | Source URL | Result |
|---|---|---|---|---|---|---|
| 1 | CN_RADAR_346 | ioc_year | 2004 | Entered service 2004 with Type 052C | https://en.wikipedia.org/wiki/Type_346_radar | agree |
| 2 | CN_RADAR_346 | band | S main (C uplink per secondary) | CSIS: "Type 346 S-band AESA"; zh-wiki: S + C dual band | https://chinapower.csis.org/china-aircraft-carrier-type-001a/ ; https://zh.wikipedia.org/wiki/346%E5%9E%8B%E9%9B%B7%E8%BE%BE | agree |
| 3 | CN_RADAR_346 | instrumented_range_km | 400 (400-450) | zh-wiki infobox labels 400 km as **346A**; development history gives "over 400 km"; spec table ">450" | https://zh.wikipedia.org/wiki/346%E5%9E%8B%E9%9B%B7%E8%BE%BE | partly agree (see F7) |
| 4 | CN_RADAR_346 | tr_modules_per_face | 5000 (4768-5000) | 3,456, then 4,768, then over 5,000 per array | zh-wiki as above | agree |
| 5 | CN_RADAR_346 | fitted_to Liaoning | yes | CSIS: Liaoning "Type 346 S-band AESA", Shandong "Type 346A" | https://chinapower.csis.org/china-aircraft-carrier-type-001a/ | agree |
| 6 | CN_RADAR_346A | instrumented_range_km | 400 | "reported range of 400 km" | https://en.wikipedia.org/wiki/Type_346_radar | agree |
| 7 | CN_RADAR_346A | ioc_year | 2014 | Kunming 21 March 2014 | https://en.wikipedia.org/wiki/Type_052D_destroyer | agree |
| 8 | CN_RADAR_346A | notes: 35 Type 052D/DL | 35 | "As of March 2026 ... 35 ships" | https://en.wikipedia.org/wiki/Type_052D_destroyer | agree |
| 9 | CN_RADAR_346B | instrumented_range_km | 400 (floor) | "claimed detection ranges exceeding 400 km"; "up to 60 percent" vs low-observable targets | https://www.armyrecognition.com/archives/archives-naval-defense/naval-news-navy-2025/chinas-tenth-type-055-destroyer-starts-sea-trials-to-reinforce-carrier-protection-in-the-pacific | agree |
| 10 | CN_RADAR_346B | array_area_increase_vs_346a_pct | 40 | "assessed to be around 40% larger" | https://www.janes.com/osint-insights/defence-news/more-details-emerge-about-detection-capabilities-of-type-055-destroyers-radar | agree |
| 11 | CN_RADAR_346B | designation | "likely H/LJG-346B", disputed | Janes "likely designated H/LJG-346B"; zh-wiki says no 346B exists and the Type 055 set is a 346A with GaN amplifiers | Janes as above; zh-wiki as above | agree |
| 12 | CN_RADAR_346B | ioc_year | 2020 | Nanchang commissioned 12 Jan 2020 | https://en.wikipedia.org/wiki/Type_055_destroyer | agree |
| 13 | CN_RADAR_346B | notes: ten Type 055 in commission | 10 | Table: 10 commissioned (109, 110 in March 2026) | https://en.wikipedia.org/wiki/Type_055_destroyer | agree |
| 14 | CN_RADAR_346B | LEO satellite tracking claim | CCTV via Janes; no ASAT | Same | Janes as above | agree |
| 15 | CN_RADAR_XBAND_055 | role / band | X-band, small/stealthy/fast targets plus weapons guidance | TWZ 2022 quote matches; TWZ 2017: S long-range, X shorter-range, "cross-over ... redundancy" | https://www.twz.com/our-most-detailed-look-yet-at-chinas-type-055-super-destroyer ; https://www.twz.com/40563/chinas-type-055-super-destroyer-is-a-reality-check-for-the-us-and-its-allies | agree |
| 16 | CN_RADAR_XBAND_055 | Naval Technology lists L-band | yes | "L-band and X-band radars" | https://www.naval-technology.com/projects/type-055-class-destroyers/ | agree |
| 17 | CN_RADAR_382 | instrumented_range_km (proxy) | 300 (150-300) | Fregat-MAE 150, MAE-1/MAE-2 300; AFCEA "300-kilometer range E-band"; Talwar M2EM "instrumented range to 300 km" | http://www.rusarmy.com/pvo/pvo_vmf/rls_fregat-mae_mae-1_mae-2.html ; https://www.afcea.org/signal-media/international/china-adds-air-defense-destroyers-resume ; https://en.wikipedia.org/wiki/Talwar-class_frigate | agree |
| 18 | CN_RADAR_382 | range vs fighter (proxy) | **200** (120-230) | MAE 130 (125), MAE-1 125, MAE-2 200; MAE-5 120 (Naval Tech); MR-760 230 (Wikipedia) | rusarmy as above; https://www.naval-technology.com/projects/type051cluzhoclassgu/ ; https://en.wikipedia.org/wiki/Sovremenny-class_destroyer | **disagree on best value** (F3) |
| 19 | CN_RADAR_382 | range vs sea-skimmer (proxy) | 43 (27-50) | MAE 30 (37), MAE-1 27, MAE-2 43; MAE-5 50 | rusarmy; Naval Tech 051C | agree |
| 20 | CN_RADAR_382 | simultaneous_tracks (proxy) | 40 | MAE-5 "up to 40 targets" | Naval Tech 051C | agree |
| 21 | CN_RADAR_382 | antenna_rotation_rpm (proxy) | 15 | Fregat-MAE family 15 rpm; Fregat M2EM 12 or 6 rpm | rusarmy; Talwar wiki | partly agree (F8) |
| 22 | CN_RADAR_382 | notes: 46 Type 054A active | 46 | Infobox: 46 active | https://en.wikipedia.org/wiki/Type_054A_frigate | agree |
| 23 | CN_RADAR_382 | fitted_to Type 075 | yes | "fitted with H/LJQ-382 long-range 3D search radar" | https://en.wikipedia.org/wiki/Type_075_landing_helicopter_dock | agree |
| 24 | CN_RADAR_382 | fitted_to Sovremenny (Taizhou) | yes | "a 3D air search radar comparable to the Type 382" | https://armyrecognition.com/news/navy-news/2026/china-replaces-all-russian-systems-on-taizhou-destroyer-to-gain-wider-and-faster-missile-coverage | agree only as "comparable" (F9) |
| 25 | CN_RADAR_517 | frequency_mhz | 180-210 | "180MHz~210MHz (meter Wave)" | http://www.eo-irsystems.com/sale-7838642-high-accuracy-air-land-surveillance-radar-system-of-long-range-detection.html | agree |
| 26 | CN_RADAR_517 | range vs 4 m2 | 350 | 350 km | listing above; https://en.wikipedia.org/wiki/Type_517_radar | agree |
| 27 | CN_RADAR_517 | range vs 0.1 m2 | 100 | 100 km | same | agree |
| 28 | CN_RADAR_517 | simultaneous_tracks / rpm | 20 / 6 | ">= 20" / 6 RPM; beam 5 deg x 30 deg; errors 200 m / 1 deg | same | agree |
| 29 | CN_RADAR_517 | 052D fit as "517H" | yes | Naval Tech "a Type 517H air-search radar"; Seaforces "H/LJQ-517B" | https://www.naval-technology.com/projects/luyang-052d-destroyers/ ; https://www.seaforces.org/marint/China-Navy-PLAN/Destroyers/Type-052D-Luyang-III-class-DDG.htm | agree |
| 30 | CN_RADAR_518 | band / export name | L, REL-2 | "L band long-range shipboard air surveillance radar"; REL-2; Nanjing Changjiang Machinery | https://en.wikipedia.org/wiki/Type_518_radar | agree |
| 31 | CN_RADAR_518 | Type 052 refit replaced 518 with 517; Harbin decommissioned 28 Aug 2026 | yes | Same, per Type 052 article | https://en.wikipedia.org/wiki/Type_052_destroyer | agree |
| 32 | CN_RADAR_364 | range vs 2 m2 / 0.1 m2 | 75 / 12 | 75 km / 12 km | http://www.eo-irsystems.com/sale-7838637-cpc-low-airspace-target-detection-and-surveillance-radar-system-for-fire-control-system.html ; https://en.wikipedia.org/wiki/Type_364_radar | agree |
| 33 | CN_RADAR_364 | rpm / peak power / tracks | 30 / 60 kW / 20 | 30 RPM / 60 kW peak, 100 W avg / >=20 | same | agree |
| 34 | CN_RADAR_364 | band | C (G/H), sheet says S | Wiki infobox "G/H band"; specification section and listing "S band" | same | agree (disagreement correctly recorded) |
| 35 | CN_RADAR_364 | Type 071 fit | yes | "a Type 364 G-band air search radar, a Type 344 I-band fire control radar" | https://www.naval-technology.com/projects/type-071-landing-platform-dock-lpd/ | agree |
| 36 | CN_RADAR_366 | active range (ducting) | 250 | "advertised active detection range of 250 kilometers (135 nautical miles)" | https://www.jhuapl.edu/Content/documents/AirandSurfaceRadar_v3.pdf | agree |
| 37 | CN_RADAR_366 | passive range | 450 | 450 km (243 nm) | JHU/APL as above | agree |
| 38 | CN_RADAR_366 | datalink_range_km | 35 | "limited by the surface horizon (approximately 35 kilometers)" | JHU/APL | agree |
| 39 | CN_RADAR_366 | band | 8-10 GHz active, 1-12 GHz passive | Same | JHU/APL | agree |
| 40 | CN_RADAR_366 | ten Mineral-ME exported | 10 | "Russia exported 10 Mineral-ME systems to China" | AFCEA 2007 above | agree |
| 41 | CN_RADAR_344 | range / tracks / ioc / band | 25 km / 2 / 1990 / I/J | Same | https://en.wikipedia.org/wiki/Type_344_radar | agree |
| 42 | CN_RADAR_344 | 052D set "H/LJP-344A phased array" | yes | Same | Seaforces 052D | agree |
| 43 | CN_RADAR_345 | fitted_to CN_FFG_054, CN_FFG_053H3 | current HHQ-7 ships | Type 054: HQ-7 "replaced by 24-cell launcher HQ-10" in 2020 refit; 053H3: "replaced with 1 x 8-cell HQ-10 on PLA ships", upgrade observed from 2015 | https://en.wikipedia.org/wiki/Type_054_frigate ; https://en.wikipedia.org/wiki/Type_053H3_frigate | **disagree** (F1) |
| 44 | CN_RADAR_345 | Type 052 Qingdao active with Type 345 | yes | Qingdao active; infobox lists Type 345; octuple HQ-7 | https://en.wikipedia.org/wiki/Type_052_destroyer | agree |
| 45 | CN_RADAR_345 | HQ-7 slant range (context) | 8 / 15 km | 8 km fast, 15 km slow (ATP 7-100.3) | https://en.wikipedia.org/wiki/HQ-7 | agree |
| 46 | CN_RADAR_MR90 | instrumented_range_km | 30 (30-70) | "maximum range of 30 km"; "E version ... 50 to 70 km"; H/I band | https://en.wikipedia.org/wiki/Buk_missile_system | agree |
| 47 | CN_RADAR_MR90 | system_simultaneous_engagements | **12** (2-12) | Brochure "2 to 12 ... dependent on version"; PLAN ships carry 4 (054A) or 6 (956) illuminators | https://www.naval-technology.com/projects/sovremenny/ ; Buk wiki; https://en.wikipedia.org/wiki/Sovremenny-class_destroyer | range agrees, **best value disagrees** (F2) |
| 48 | CN_RADAR_MR90 | missiles_per_target | 3 | Buk wiki: "directs to 3 missiles simultaneously at each target"; Naval Tech and Sovremenny wiki say only "Up to three missiles can be aimed simultaneously" | Buk wiki; Naval Tech Sovremenny | agree with value; citation partly fails (F5) |
| 49 | CN_RADAR_MR90 | illuminators: 054A 4, 956 6 | 4 / 6 | "4 x MR-90 Front Dome"; "6 'Front Dome' (MR-90)" | Type 054A wiki; Sovremenny wiki | agree |
| 50 | CN_RADAR_MR90 | Taizhou MR-90 replaced | yes | "older MR-90 mechanically scanned systems" replaced by "Chinese phased-array fire control radars"; unveiled 24 Apr 2026 | Army Recognition Taizhou | agree |
| 51 | CN_RADAR_MR90 | illuminators: 052B 4 | 4 | Type 052B infobox says only "Front-Dome fire control radar", no count | https://en.wikipedia.org/wiki/Type_052B_destroyer | not verified |

Totals: 51 figures checked. 46 confirmed or agree. 3 disagree (rows 18, 43, 47). 2 partly agree (rows 3, 21). Row 51 was not verified.

## Citation audit (cited URLs opened)

| Source id | Datum(s) tested | Result |
|---|---|---|
| jhuapl-dahm-air-surface-radar-2020 | 366 active 250 / passive 450 / link 35 km / bands / "most ships" | supports |
| wiki-type346-radar | 346 ioc 2004; 346A 400 km; 40% / 60% | supports |
| wiki-zh-type346-radar | 400-450 km; T/R 3456/4768/5000; 346B dispute | supports (400 km is labelled 346A in the infobox) |
| chinapower-type001a | Liaoning 346 / Shandong 346A, S-band | supports |
| chinapower-naval-modernization | 052DL "new anti-stealth radar" | supports the phrase, but **not** the file's claim that it "replaced" the Yagi (F6) |
| janes-tate-type055-radar-2020 | 40%, "likely H/LJG-346B", LEO tracking | supports (does not say X-band; the X-band claim is carried by the TWZ sources, also cited) |
| armyrecognition-type055-tenth-2025 | >400 km, 40%, 60% vs LO, X-band on mast | supports |
| armyrecognition-taizhou-refit-2026 | "comparable to the Type 382", "similar to the Type 366", MR-90 replaced, 30-50 km horizon | supports |
| twz-type055-detailed-look-2022 / twz-type055-reality-check-2017 | X-band role; S/X split; redundancy | supports |
| navaltech-type055 | L-band and X-band listed | supports |
| navaltech-type052d | 517H, 364, 366 | supports |
| navaltech-type051c | MAE-5 120 km / 50 km / 40 tracks | supports |
| navaltech-type071 | 364 G-band, 344 I-band | supports |
| navaltech-sovremenny | 2-12 targets; "3 missiles per target" | 2-12 supports; per-target **not stated** (F5) |
| afcea-bussert-2007-air-defense-destroyers | Fregat 300 km E-band; 10 Mineral-ME; 344 replaced 343G; Front Dome F-band | supports |
| afcea-bussert-2015-carrier-group-leader | 517H P-band Yagi aft; L-band "possibly Type 518" SMART-L-like | supports |
| rusarmy-fregat-mae | 150/300 km, 125-200 km fighter, 27-43 km missile, 15 rpm | supports |
| joho-lrasr-vhf-listing | 517 figures | supports the figures; listing does not name Type 517 (the file discloses this) |
| joho-cpc-low-altitude-listing | 364 figures | supports; listing does not name Type 364 (disclosed) |
| wiki-type517-radar / wiki-type364-radar / wiki-type344-radar / wiki-type518-radar / wiki-type382-radar | figures above | support |
| wiki-buk | 30 km, 50-70 km, 2-12, 3 per target | supports |
| wiki-sovremenny | 230 km Top Plate, 6 Front Dome, "3 per target" | 230 km and 6 support; per-target wording **not stated** (F5) |
| wiki-type054 / wiki-type053h3 | cited for Type 345 being current on these classes | **contradicts** the claim: both record the HQ-7 to HQ-10 replacement (F1) |
| wiki-type052 | Harbin decommissioned 28 Aug 2026, Qingdao active, 518 to 517 | supports |
| wiki-type054a / wiki-type052d / wiki-type055 / wiki-type075 / wiki-talwar / seaforces-type054a / seaforces-type052d | fit lists and counts | support |

27 source records opened. 3 citation failures: navaltech-sovremenny and wiki-sovremenny on missiles per target (counted as one), chinapower-naval-modernization on "replaced", and wiki-type054 / wiki-type053h3 contradicting the Type 345 fit.

## Findings

**F1 (major): CN_RADAR_345 `fitted_to` and `status`.** The entry lists CN_FFG_054 and CN_FFG_053H3 as current HHQ-7 / Type 345 ships. The file's own cited Wikipedia pages say the Type 054's HQ-7 was "replaced by 24-cell launcher HQ-10" in a 2020 refit. They also say PLAN Type 053H3s had HQ-7 "replaced with 1 x 8-cell HQ-10", with mid-life upgrades observed from 2015. HHQ-10 does not use a CLOS director. If the simulation reads this fit, these frigates could get an HHQ-7 fire channel they no longer have. Correction: remove CN_FFG_054 and CN_FFG_053H3 from `fitted_to`, or mark them "HQ-7 replaced by HQ-10; director status unconfirmed". The only confirmed current carrier is Type 052 Qingdao. Evidence: https://en.wikipedia.org/wiki/Type_054_frigate , https://en.wikipedia.org/wiki/Type_053H3_frigate

**F2 (major): CN_RADAR_MR90 `system_simultaneous_engagements` value 12.** 12 is the brochure ceiling for a ship carrying 12 illuminators. No PLAN ship carries more than 6 (Project 956E/EM) and the Type 054A carries 4. A consumer reading `value` gets a figure three times the Type 054A's real ceiling. Correction: set value to null (keep min 2 / max 12 in the note), or give a per-platform value (054A 4, 956 6). Evidence: https://www.naval-technology.com/projects/sovremenny/ , https://en.wikipedia.org/wiki/Type_054A_frigate , https://en.wikipedia.org/wiki/Sovremenny-class_destroyer

**F3 (major): CN_RADAR_382 range vs fighter, proxy value 200 km.** 200 km is the most capable Fregat variant (MAE-2). The basic MAE and MAE-1 give 125-130 km, and the MAE-5 on the Type 051C gives 120 km. Wikipedia links the 382 to the MAE-3 (Type 054A article). Choosing the top variant as the "best" proxy value is optimistic by about 50%. Correction: value about 130 km, min 120 / max 230, with the note unchanged. Evidence: http://www.rusarmy.com/pvo/pvo_vmf/rls_fregat-mae_mae-1_mae-2.html , https://www.naval-technology.com/projects/type051cluzhoclassgu/

**F4 (minor): CN_RADAR_366 calibration and fit consistency.** The 250 / 450 km figures are the Russian Mineral-ME brochure figures relayed by one A-grade source. They are marked medium, while the equivalent Fregat proxies on the 382 are marked low. Either keep medium and state "proxy of parent, one source", or drop to low for consistency. `fitted_to` also includes 052B, 051C and Sovremenny, which carry imported Mineral-ME (the notes say so). The 382 entry deliberately excluded imported Fregat sets, so this is inconsistent. Evidence: https://www.jhuapl.edu/Content/documents/AirandSurfaceRadar_v3.pdf

**F5 (minor): CN_RADAR_MR90 `missiles_per_target` citations.** Naval Technology and the Sovremenny Wikipedia article say only "Up to three missiles can be aimed simultaneously", not three per target. Only the Buk article supports "3 missiles simultaneously at each target". Correction: cite wiki-buk alone for the per-target reading. Evidence: https://www.naval-technology.com/projects/sovremenny/ , https://en.wikipedia.org/wiki/Buk_missile_system

**F6 (minor): CN_RADAR_346A notes and CN_RADAR_517 status ("052DL replaced the Yagi").** CSIS says only that the 052DL has a "new anti-stealth radar". It does not say this replaced the VHF/L-band Yagi. Attribute the replacement as an inference, not to CSIS. Evidence: https://chinapower.csis.org/china-naval-modernization/

**F7 (minor): CN_RADAR_346 `instrumented_range_km` 400 km.** The zh-wiki infobox labels 400 km as the 346A figure. The original air-cooled 346 is supported only by a development-history line ("over 400 km") in a weakly sourced article. Keep low confidence. Add to the note that the first-generation set is likely below the 346A, and consider max 400 rather than 450. Evidence: https://zh.wikipedia.org/wiki/346%E5%9E%8B%E9%9B%B7%E8%BE%BE

**F8 (minor): CN_RADAR_382 `antenna_rotation_rpm` 15.** The Fregat-MAE family is 15 rpm, but the Fregat M2EM rotates at 12 or 6 rpm. Record min 6 / max 15. Evidence: https://en.wikipedia.org/wiki/Talwar-class_frigate

**F9 (minor): CN_RADAR_382 `fitted_to` CN_DDG_SOVREMENNY.** This rests on "comparable to the Type 382" for the refitted Taizhou only; unrefitted hulls carry Russian Fregat / MR-760 sets. Mark it as conditional on the refit. Evidence: https://armyrecognition.com/news/navy-news/2026/china-replaces-all-russian-systems-on-taizhou-destroyer-to-gain-wider-and-faster-missile-coverage

**F10 (minor): CN_RADAR_517 and CN_RADAR_364 source independence.** Each figure cites a vendor listing plus the Wikipedia article. Wikipedia's specification blocks are verbatim copies of those unnamed listings, so these are not two independent sources. The figures stay at low confidence (correctly), but the note should say the attribution to the Type 517 / 364 rests on Wikipedia alone. Evidence: listings above and https://en.wikipedia.org/wiki/Type_517_radar , https://en.wikipedia.org/wiki/Type_364_radar

**F11 (minor): CN_RADAR_364 `fitted_to` CN_FFG_054A.** The entry includes it even though its own notes call it disputed. The Wikipedia Type 054A infobox lists "MR-36A surface search radar, I-band", while Seaforces lists H/LJQ-364. Flag it as disputed in the fit itself, or drop it. Evidence: https://en.wikipedia.org/wiki/Type_054A_frigate , https://www.seaforces.org/marint/China-Navy-PLAN/Frigates/Type-054A-Jiangkai-II-class.htm

## Completeness

- No entry describes a non-existent system. The 518 entry correctly warns about the L-band vs VHF misidentification.
- The 346B designation dispute is properly recorded.
- The 517 fit could add the Type 053H3 (Type 517H-1 per Wikipedia), but that platform is outside the roster, and the notes already mention it.
- The nulls for track and engagement capacity on the Dragon Eye family and the Type 055 X-band are justified. I found no published figures in any page I opened.

## Resolution

Fix pass, 2026-12-08. No earlier fix pass had been applied to this file, so every finding was handled fresh. WebSearch was available, but every check was done with WebFetch on the judge's evidence pages and the file's own citations: Wikipedia Type 054, Type 053H3, Type 054A, Talwar, Sovremenny, Buk and zh-wiki 346; rusarmy Fregat table; Naval Technology Sovremenny and 051C; CSIS ChinaPower naval modernization; Army Recognition Taizhou. Validator: 0 errors, 0 warnings after the changes.

- **F1 (CN_RADAR_345 fit): accepted.** The Type 054 page says HQ-7 was "replaced by 24-cell launcher HQ-10" in the 2020 refit. The Type 053H3 page says it was "replaced with 1 x 8-cell HQ-10 on PLA ships", observed from 2015. CN_FFG_054 and CN_FFG_053H3 are removed from `fitted_to`, leaving CN_DDG_052 (Qingdao). Status, notes and a new `fitted_to_note` record the historical fit. The note also records that both infoboxes still list the Type 345, which looks like a leftover entry.
- **F2 (MR-90 system_simultaneous_engagements 12): accepted.** The best value is now 4. That is the Type 054A ship-level figure: 4 Front Dome per the 054A infobox, at one target per illuminator, which is an inference. It is marked as an estimate. The 2-12 range is kept, with sources: the Buk table's 2-12 and Naval Technology's "2 to 12 ... dependent on version". The note gives per-platform values: 054A 4, 052B 4 (count unverified), 956 6 per the Sovremenny page.
- **F3 (Type 382 vs fighter 200 km): accepted.** The best value is now 130 km, the basic Fregat-MAE figure; MAE-1 is 125 km and MAE-5 is 120 km. The 120-230 range is kept, and the note explains the choice. Re-verified on rusarmy (130/125/200) and Naval Technology 051C (120 km).
- **F4 (Type 366 calibration and fit): partly accepted.** Confidence stays at medium. Each medium datum's note now says it is a proxy of the parent system from one source, and explains why it differs from the low-rated Fregat proxies: the relaying source is A-grade JHU/APL, which explicitly links the 366 to Mineral-ME. A `fitted_to_note` now says that 052B, 051C and Sovremenny carried imported Mineral-ME. Their closest roster item is RU_RADAR_MONOLIT, but they are kept as a functional stand-in and the inconsistency is stated. Removing them was rejected because no source gives different figures for the imported sets, and Taizhou's refit radar is "similar to the Type 366".
- **F5 (missiles_per_target citations): accepted.** The datum now cites wiki-buk alone. Naval Technology says only "Up to three missiles can be aimed simultaneously", with no per-target figure, as re-verified.
- **F6 (052DL "replaced the Yagi"): accepted.** CSIS was re-verified: it says only "new anti-stealth radar" and does not say what it replaced. The CN_RADAR_346A notes, CN_RADAR_517 status and CN_RADAR_517 notes now present the replacement as an inference.
- **F7 (CN_RADAR_346 range 400-450): note accepted, cap rejected.** On zh-wiki, the infobox labels 400 km as 346A. However, the performance table giving ">450 km" is headed "346型雷达", the base 346, so a max of 400 is not supported by the source. The value stays at 400 with a 400-450 range and low confidence. The note now explains which figure belongs to which variant and says the first-generation set may sit below the 346A.
- **F8 (Type 382 rpm): accepted.** Range is now min 6 / max 15, citing wiki-talwar (M2EM "12 or 6 rpm"). The value stays at 15, the Fregat-MAE family figure.
- **F9 (Type 382 on Sovremenny): accepted.** A `fitted_to_note` marks the fit as conditional on the Taizhou refit, based on the "comparable to the Type 382" wording. The Army Recognition article describes radar changes for Taizhou only. Unrefitted hulls carry Russian Top Plate.
- **F10 (517/364 source independence): accepted.** The notes on both entries now say the vendor listing and Wikipedia are not independent, and that the type attribution rests on Wikipedia alone. Confidence was already low and is unchanged.
- **F11 (Type 364 on 054A): accepted.** CN_FFG_054A is dropped from `fitted_to`. A `fitted_to_note` records the dispute: Seaforces says H/LJQ-364, while the Wikipedia infobox says "MR-36A surface search radar, I-band", linked to Type 360. Re-verified.
