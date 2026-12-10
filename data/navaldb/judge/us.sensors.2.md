# Judge report: us/sensors.2.json

Audited 2026-12-08 by an independent judge. File generated 2026-12-04; 12 entries, 71 datums.
Validator (`node scripts/navaldb-validate.mjs data/navaldb/us/sensors.2.json`): **0 errors, 0 warnings** (high 4 / medium 18 / low 49; 33 estimates; 31 null).

Web access: WebFetch worked throughout. The shared WebSearch budget was already used up when I started (the first search call was refused), so every check below was done by opening pages directly with WebFetch: the file's own cited pages plus independent pages chosen by me (Wikipedia class and system articles, Naval Technology, Air Force Technology, Military & Aerospace Electronics, The War Zone, Northrop Grumman, CRS R44972 via everycrsreport, Radartutorial). I could not find independent primary sources for some items (e.g. a Navy fact file for AN/AQS-22, an official AN/SQS-62 designation statement) without search.

## Verdict

This is a careful, conservative file. Every figure I could check against a page I opened matched what the page says. The researcher consistently left performance figures null where no public figure exists, rather than inventing them. Low confidence and `estimate: true` are used well on the few range figures it does give (CAPTAS-4 150 km, APG-79 150 km, APG-81 >150 km). I found no critical errors: no wrong technology, no non-existent system, no wrong sensor on a platform class. The findings are calibration and completeness problems. Two `high` labels rest on one reliable publisher plus Wikipedia, or on two pages from the same publisher. One fit note claims a hull list (DDG-91/93/95/97) that its cited TWZ article does not support. One Seawolf fit note repeats a source's inverted tactical/surveillance labels without flagging them. Some counts are stale: APG-81 deliveries (">1,000 as of Dec 2022") and SURTASS ships (May 2023). The SLQ-32 fit list leaves out the amphibious assault ships. Score: 8.5/10.

## Figures independently checked

| Entry | Field | File value | My value | Source opened | Result |
|---|---|---|---|---|---|
| US_SONAR_TB37 | array_diameter_mm | 76 (3 in) | "long 3-inch-diameter array" | http://www.militaryaerospace.com/articles/2016/05/towed-array-sonar-surface-warships.html | agree |
| US_SONAR_TB37 | Japan FMS share | 27 % | 27 % of contract | same | agree |
| US_SONAR_TB37 | fit Burke from DDG-113 | DDG-113 onward, backfit | "TB-37U multi-function towed array sonar (DDG-113 onward)"; backfit; several IIA have no towed array | https://en.wikipedia.org/wiki/Arleigh_Burke-class_destroyer | agree |
| US_SONAR_TB37 | fit Zumwalt | yes (SQR-20 family) | AN/SQR-20 MFTA in SQQ-90; milaero lists Zumwalt for TB-37/U | https://www.naval-technology.com/projects/dd21/ ; milaero 2016 above | agree |
| US_SONAR_TB37 | fit Ticonderoga, 5 active Sept 2026 | yes / 5 | "As of September 2026, five ships remain active"; SQQ-89A(V)15 with MFTA | https://en.wikipedia.org/wiki/Ticonderoga-class_cruiser | agree |
| US_SONAR_TB37 / CAPTAS4 | Constellation fit | TB-37 + CAPTAS-4, SQQ-89(V)16, no hull sonar | same | https://en.wikipedia.org/wiki/Constellation-class_frigate | agree |
| US_SONAR_CAPTAS4 | detection_range_km | 150 (low, est) | "jusqu'a 150 km", depends on temperature/salinity | https://www.opex360.com/2024/03/01/thales-a-livre-un-premier-sonar-captas-4-destine-a-la-marine-americaine-avant-la-date-contractuelle/ ; https://en.wikipedia.org/wiki/CAPTAS-4 | agree |
| US_SONAR_CAPTAS4 | max_operating_depth_m | 300 | "diving up to 300 meters" | https://en.wikipedia.org/wiki/CAPTAS-4 | agree |
| US_SONAR_CAPTAS4 | active_transducer_rings | 4 | four ceramic rings | same | agree |
| US_SONAR_CAPTAS4 | systems_ordered_us | 2 (+ up to 8 more) | two ordered; up to eight more | opex360 above | agree |
| US_SONAR_CAPTAS4 | first delivery | 29 Feb 2024 to FMM | 29 Feb 2024, to FMM, ahead of contract date | opex360 above | agree |
| US_SONAR_CAPTAS4 | class cut / lead delivery | 2 ships Nov 2025; April 2029 | Navy limited FFG-62 to two ships (25 Nov - 19 Dec 2025); lead ship April 2029 (GAO/FY26 budget) | https://www.everycrsreport.com/reports/R44972.html | agree |
| US_SONAR_CAPTAS4 | designation AN/SQS-62 | flagged unconfirmed | not stated on Wikipedia, CRS or Constellation pages opened | pages above | agree (honest caveat) |
| US_SONAR_BQQ10 | flank_array_panels_per_side | 3 (high) | "three large array panels mounted on either side" | https://www.naval-technology.com/projects/nssn/ ; https://en.wikipedia.org/wiki/Virginia-class_submarine | agree (label: see F1) |
| US_SONAR_BQQ10 | first_lab_hull | 784 | "LAB sonar array from SSN-784 onward" | https://en.wikipedia.org/wiki/Virginia-class_submarine | agree |
| US_SONAR_BQQ10 | programme_start_year | 1997 (high) | Phase I November 1997; Phases II-IV FY1999/2000; Lockheed Martin Manassas | https://man.fas.org/dod-101/sys/ship/weaps/an-bqq-10.htm | agree (label: see F2) |
| US_SONAR_BQQ5 | spherical_array_transducers | 1241 | "BQS 11, 12, and 13 spherical arrays have 1,241 transducers" | https://en.wikipedia.org/wiki/Los_Angeles-class_submarine | agree |
| US_SONAR_BQQ5 | conformal_hull_array_hydrophones | 156 (104-156) | "104 to 156 hydrophones" | same | agree |
| US_SONAR_BQQ5 | variants_count / replaced by BQQ-10 | 5 / yes | "five versions ... A-E"; "replaced by the AN/BQQ-10" | same | agree |
| US_SONAR_TB29 | tb29_length_m | 825 | "thin-line array about 825 meters long" | https://www.militaryaerospace.com/sensors/article/55353423/... (TB-34A, Jan 2026) | agree |
| US_SONAR_TB29 | tb29_diameter_mm | 38 | 3.8 cm | same | agree |
| US_SONAR_TB29 | tb34a_length_m / diameter | 75 m / 75 mm | "75 meters long with 7.5-centimeter diameter"; complete July 2028 | same | agree |
| US_SONAR_TB29 | tb29c_channels | 416 | "416 channel thin line towed array"; finish by Sept 2028 | https://www.militaryaerospace.com/sensors/article/55344179/... | agree |
| US_SONAR_TB29 | tb16_length_m / tow cable | 73 m / 732 m | 240 ft, 3.5 in, 1,400 lb; 2,400 ft cable, 0.37 in, 450 lb | https://man.fas.org/dod-101/sys/ship/weaps/tb-16.htm | agree |
| US_SONAR_TB29 | tow_cable_length_km | null, "1-2 km" note | "one to two kilometers" (generic, coaxial tow cables) | https://man.fas.org/dod-101/sys/ship/weaps/tb-29.htm | agree |
| US_SONAR_AQS22 | manufacturer | Raytheon | "Raytheon AN/AQS-22 ... ALFS" | https://www.airforce-technology.com/projects/mh60rseahawk/ | agree (no range/depth on page; null is justified by what was opened) |
| US_SOSUS_IUSS | surtass_array_length_m | 1500 | 1,500 m | https://en.wikipedia.org/wiki/Surveillance_Towed_Array_Sensor_System | agree |
| US_SOSUS_IUSS | surtass_array_depth_m | 150-460 | 150-460 m | same | agree |
| US_SOSUS_IUSS | min tow speed | 3.2 kn | ~6 km/h (3.2 kn) | same | agree |
| US_SOSUS_IUSS | LFA freq / source level / projectors | 100-500 Hz / 215 dB / 18 | 100-500 Hz / ~215 dB / up to 18, centre ~120 m | same | agree |
| US_SOSUS_IUSS | LFA weight | 155 t (CLFA 64 t) | 155 t / 64 t; CLFA on Able 2008, Effective 2011, Victorious 2012 | same | agree |
| US_SOSUS_IUSS | surtass_ships_in_service | 5 | five (4 Victorious + Impeccable), May 2023 article | https://www.naval-technology.com/projects/tagos-25-class-ocean-surveillance-ships-usa/ | agree (stale, see F6) |
| US_SOSUS_IUSS | tagos25_planned / value / lead cost / speed | 7 / ~$3.2bn / $789.6m / 20 kn | same | same; https://en.wikipedia.org/wiki/Explorer-class_ocean_surveillance_ship | agree |
| US_SOSUS_IUSS | Victorious max speed | 9.6 kn | 9.6 kn | https://en.wikipedia.org/wiki/Victorious-class_ocean_surveillance_ship | agree |
| US_SOSUS_IUSS | first_operational_array_year | 1952 | Eleuthera, 2-19 Jan 1952, 1,000 ft, 40 hydrophones; later 1,800 ft; "less than a single watt at ranges of several hundred kilometres" | https://en.wikipedia.org/wiki/SOSUS | agree |
| US_ESM_SLQ32 | (V)6 composition | 1B2 + 1B3 + Block 2 | same | https://en.wikipedia.org/wiki/AN/SLQ-32_Electronic_Warfare_Suite | agree |
| US_ESM_SLQ32 | Block 2 first fielded | Burke 2014; Freedom Dec 2014 | installed on Burkes 2014; tested on USS Freedom Dec 2014 | same | agree |
| US_ESM_SLQ32 | LCS Independence fit | SLQ-32C(V)6 "SEWIP Lite" | "designated the AN/SLQ-32C(V)6 for Independence class LCSs"; Freedom uses a different ESM suite | https://www.twz.com/news-features/rush-is-on-to-give-smaller-and-older-navy-ships-advanced-electronic-attack-capability | agree |
| US_ESM_SLQ32 | (V)7 first ship / planned | Pinckney 2023; ~20 Flight IIA | Pinckney first, left drydock Aug 2023; "some 20 Flight IIA" | https://www.twz.com/the-war-zone/navy-destroyer-looks-significantly-different-after-major-upgrade | agree (hull list not supported, F3) |
| US_ESM_BLQ10 | fit (no Ohio SSBN; Columbia yes) | as stated | "not for existing Ohio-class ballistic-missile submarines"; Columbia future | https://www.militaryaerospace.com/sensors/article/14303475/... | agree |
| US_ESM_BLQ10 | TI interval / $970.1m / LPI 2008 / ICADF 2010 | 2 yr / yes / yes | "every two years"; "potential $970.1 million 10-year contract announced in February 2019"; LPI 2008; ICADF 2010 | above and https://www.militaryaerospace.com/sensors/article/55238722/... | agree |
| US_EO_MK20 | mk20_gun_consoles_served | 3 | "two deck gun computers and three deck gun consoles" | https://www.militaryaerospace.com/sensors/article/14211646/... | agree |
| US_EO_MK20 | Mod 1 replacing Mk 46 Mod 1 on some Burkes | yes | "Some Arleigh Burke-class destroyers ... fitted with the Mk 20 Mod 1 EOSS instead of the Mk 46 Mod 1" | https://en.wikipedia.org/wiki/Mark_34_Gun_Weapon_System | agree |
| US_EO_MK20 | Flight III Mk 20 | yes | infobox "Mk 20 EOSS: Flight III" | Arleigh Burke wiki above | agree |
| US_EO_MK20 | range qualitative | beyond deck gun; ~15 mi gun | same; L3Harris declined figures | https://www.twz.com/the-war-zone/30057/... | agree |
| US_EO_MK20 | SPEIR contract | up to $593.1m to March 2031; LM + BAE | same (options; 2022 award) | https://www.militaryaerospace.com/sensors/article/55138224/... | agree |
| US_EO_MK20 | photonics_masts_per_submarine | 2 | two AN/BVS-1 | Naval Technology NSSN and Virginia wiki above | agree |
| US_RADAR_APG79 | instrumented_range_km / 1 m2 | 150 / 150 | "80 NM (= 150 km)"; "against a target of 1 m2 ... about 150 km"; band X | https://www.radartutorial.eu/19.kartei/08.airborne/karte014.en.html | agree |
| US_RADAR_APG79 | radars_ordered | 400 (400-537) | ">400", 4-6/month; 100 delivered Jul 2008 + 437 contracted; 250th Apr 2011 | https://compoundsemiconductor.net/article/84637/GaAs_radar_adds_grunt_to_Growler ; https://en.wikipedia.org/wiki/AN/APG-79 | agree |
| US_RADAR_APG79 | GaAs / (V)4 GaN | yes | GaAs MMIC T/R modules; (V)4 GaN | same | agree |
| US_RADAR_APG79 | 135 Block I retrofit; LRIP 2003, OPEVAL 2006, deploy 2008 | yes | same | https://www.airforce-technology.com/projects/fa18/ | agree |
| US_RADAR_APG81 | tr_modules | 1676 | "1,676 transceivers" | https://en.wikipedia.org/wiki/AN/APG-81 | agree |
| US_RADAR_APG81 | instrumented_range_km | >=150 | "in excess of 80 nmi (150 km)" | https://en.wikipedia.org/wiki/Lockheed_Martin_F-35_Lightning_II | agree |
| US_RADAR_APG81 | radars_delivered | >=1000 (Dec 2022) | "As of December 2022, over 1000" | https://www.northropgrumman.com/what-we-do/air/an-apg-81-active-electronically-scanned-array-aesa-fire-control-radar | agree (stale, F5) |
| US_RADAR_APG81 | das_sensors / DAS BM track range | 6 / >=1,300 km | six IR sensors, 4 pi sr; BM tracked at ">800 miles (1,300 km)", 2011 exercises; Raytheon from Lot 15 (2023) | https://en.wikipedia.org/wiki/AN/AAQ-37_Distributed_Aperture_System | agree |

Total figures checked: 52. Confirmed: 52 (each matches what the page says). Corrections relate to labels, citations, staleness and fit lists, not to the values.

## Citation audit

I opened 22 of the file's cited sources and compared them with the claims attributed to them:

| Source id | Claim | Result |
|---|---|---|
| milaero-mfta-2016 | 3-in diameter, 27 % Japan, platforms | supports |
| milaero-tb34a-2026 | TB-29 825 m / 3.8 cm; TB-34A 75 m / 7.5 cm; July 2028 | supports (body text says "TB-34", highlights say TB-34A) |
| milaero-tb29c-2026 | 416 channels, Sept 2028 | supports |
| fas-tb16 | 240 ft, 3.5 in, 1,400 lb, 2,400 ft cable | supports |
| fas-tb29 | 1-2 km coax tow cables | supports (generic, as the file says) |
| fas-bqq10 | Nov 1997 Phase I, phases, LM Manassas | supports |
| wiki-captas-4 | 150 km, 300 m, 4 rings, Compact -20 % | supports |
| opex360-captas4-2024 | 150 km, 2 ordered, +8, 29 Feb 2024 | supports |
| crs-r44972-2026 | two ships, April 2029, CAPTAS-4/SQQ-89(V)16 | supports |
| wiki-surtass | all SURTASS/LFA figures | supports |
| navaltech-tagos25 | 5 ships in service, 7 planned, $3.2bn, $789.6m, 20 kn | supports |
| wiki-sosus | 1952 Eleuthera, watt/hundreds km | supports |
| wiki-slq32 | (V)6 composition, Freedom test Dec 2014 | supports |
| twz-soea-2024 | SLQ-32C(V)6 on Independence LCS | supports |
| twz-pinckney-sewip-2023 | Pinckney first; ~20 Flight IIA | supports; **does not mention DDG-93/95/97** (F3) |
| milaero-blq10-2024a / -2024b | $970.1m, TI-20/22/24, not on Ohio SSBN | supports (the $970.1m is only in 2024a; 2024b reports a $130.3m order) |
| milaero-mk20-2021 | 2 gun computers / 3 consoles, 2005 cruiser contract | supports; mentions Mod 0 only, so the Mod 1 claim rests on wiki-mk34-gws |
| twz-mk20-oss-2019 | beyond gun range; ~15 mi; no figures | supports |
| milaero-speir-2024 | $593.1m ceiling, March 2031, LM + BAE | supports |
| radartutorial-apg79 | 80 NM instrumented; 150 km vs 1 m2; X band | supports |
| compoundsemi-apg79-2007 | >400 ordered, 4-6/month, GaAs | supports |
| ng-apg81 | >1,000 by Dec 2022 | supports |
| wiki-f35 / wiki-apg81 / wiki-aaq37-das | 80 nmi; 1,676; six sensors; 1,300 km | supports |
| aft-fa18ef | 135 Block I retrofit, LRIP/OPEVAL/2008 | supports |
| navaltech-nssn-virginia | 3 panels per side, 2 BVS-1, TB-16 + TB-29A, BQQ-10(V4) | supports |

Citations audited: 25; failed: 1 (twz-pinckney-sewip-2023 for the DDG-91/93/95/97 hull list).

## Findings

**F1 (minor, calibration): US_SONAR_BQQ10.flank_array_panels_per_side is labelled `high`.** Its sources are Naval Technology (B) and Wikipedia (C). Under SCHEMA, Wikipedia can only corroborate, and one B source is `medium`. The figure is right (three panels per side): https://www.naval-technology.com/projects/nssn/. Correction: set confidence to `medium`, or add a Navy or Lockheed Martin LWWAA source.

**F2 (minor, calibration): US_SONAR_BQQ10.programme_start_year is labelled `high`.** It rests on two FAS DOD-101 pages from the same publisher, which are not independent. The value (Phase I, November 1997) is confirmed at https://man.fas.org/dod-101/sys/ship/weaps/an-bqq-10.htm. Correction: set confidence to `medium`.

**F3 (minor, citation): US_ESM_SLQ32 fit note for Flight IIA.** The note says DDG-91/93/95/97 are "the lead DDG MOD 2.0 ships". The cited TWZ Pinckney article names only DDG-91 (https://www.twz.com/the-war-zone/navy-destroyer-looks-significantly-different-after-major-upgrade). The 2024 TWZ piece says only that Block III is "slated to go on four" Burkes, without hull numbers (https://www.twz.com/news-features/rush-is-on-to-give-smaller-and-older-navy-ships-advanced-electronic-attack-capability). Correction: drop the hull numbers or cite a source that lists them.

**F4 (minor, completeness): the US_ESM_SLQ32 fit list leaves out the amphibious assault ships and dock landing ships** (US_LHD_WASP, US_LHA_AMERICA, US_LSD_WHIDBEY). All of these are in the roster, and all carry SLQ-32-family suites. Wikipedia says the (V)3 went on "large amphibious ships" (https://en.wikipedia.org/wiki/AN/SLQ-32_Electronic_Warfare_Suite). TWZ says SEWIP Block III is slated for Wasp- and America-class ships (twz-soea-2024 URL above). The file also lists US_CVN_NIMITZ for (V)6, while Wikipedia says the carrier (V)4 "will be replaced with (V)6", which implies the replacement is still under way. Correction: add the amphibs with a fit note giving the variant (legacy (V)3/(V)4 to (V)6), and note that the (V)4 to (V)6 transition on Nimitz carriers is incomplete.

**F5 (minor, stale): US_RADAR_APG81.radars_delivered gives ">1,000 as of December 2022"** (https://www.northropgrumman.com/what-we-do/air/an-apg-81-active-electronically-scanned-array-aesa-fire-control-radar). By December 2026 that figure is four years old. It is correctly stored as a minimum, so the value is not wrong, but the note should say plainly that it is a 2022 floor and that the current total is much higher. In the same entry, the status line says "first TR-3 aircraft accepted July 2024". The F-35 article I opened says only that deliveries were halted from July 2023 to July 2024 (https://en.wikipedia.org/wiki/Lockheed_Martin_F-35_Lightning_II). The wording should follow the source.

**F6 (minor, stale): US_SOSUS_IUSS.surtass_ships_in_service = 5.** The source is a May 2023 Naval Technology page (https://www.naval-technology.com/projects/tagos-25-class-ocean-surveillance-ships-usa/), which also expected the first T-AGOS 25 to be delivered in 2025. That did not happen: Wikipedia still lists none building (https://en.wikipedia.org/wiki/Explorer-class_ocean_surveillance_ship). The file already admits it was not re-verified for 2026. Medium confidence is acceptable, but the note should say the figure is as of 2023. I could not check the 2026 MSC inventory either.

**F7 (minor, internal consistency): US_SONAR_TB29 Seawolf fit note** quotes Naval Technology: TB-16 "surveillance" and TB-29 "tactical". That reverses the roles given in the entry's own technology text and in https://en.wikipedia.org/wiki/Virginia-class_submarine (TB-16/TB-34 = "fat-line tactical"; TB-29/TB-33 = "thin-line long-range search"). Correction: flag the Naval Technology labels as reversed.

**F8 (minor, completeness): US_EO_MK20 fit list.** Wikipedia's Mk 34 GWS article says Mk 20 is "installed on the U.S. Navy's littoral combat ships" (https://en.wikipedia.org/wiki/Mark_34_Gun_Weapon_System), but neither LCS class appears in `fitted_to`. Check this and add it if confirmed. Separately, TWZ says the Burke class "was first to field the EOSS in 1993" (https://www.twz.com/the-war-zone/30057/u-s-warships-have-this-seldom-discussed-but-very-powerful-optical-targeting-system). That probably refers to the Mk 46, but the status line's "since 2005" history should acknowledge the naming overlap.

**F9 (minor, citation scope): US_EO_MK20, Mod 1 replacement of the Mk 46 Mod 1.** The milaero-mk20-2021/2022 articles discuss only the Mod 0. The Mod 1 claim is supported only by Wikipedia (wiki-mk34-gws). That is acceptable for a descriptive status, but it should not be read as trade-press confirmed.

**F10 (note, not an error): US_SONAR_CAPTAS4 designation.** The roster calls the sonar "AN/SQS-62", and the file correctly flags that this designation was not confirmed. I could not confirm it either: it is not on the Wikipedia, CRS R44972 or Constellation pages I opened. Leave the caveat in place.

Confirmed with no change needed: all TB-37, CAPTAS-4, BQQ-5, TB-29/TB-34A/TB-16, SURTASS/LFA, SOSUS, BLQ-10, Mk 20/SPEIR/BVS-1, APG-79 and APG-81/DAS figures listed in the table.

## Resolution

Fix pass 2026-12-08. The file had not been touched since the audit (no earlier partial fix). Web access: WebSearch and WebFetch both worked. DOT&E PDFs, navy.mil and msc.usff.navy.mil returned 403 to WebFetch, so their content was taken from search-result summaries, as noted below. Validator after the fixes: 0 errors, 0 warnings (high 2 / medium 20 / low 49).

- **F1 (BQQ10 flank_array_panels_per_side), accepted.** Confidence lowered from high to medium. The value of 3 is unchanged. The note gives the reason: one B source plus Wikipedia.
- **F2 (BQQ10 programme_start_year), accepted.** Confidence lowered from high to medium because the two citations are from the same publisher (FAS). The value of 1997 is unchanged.
- **F3 (SLQ-32 Flight IIA hull list), accepted.** I re-opened twz-soea-2024. It says Block III is "slated to go on four Burkes" but names no hulls, and the Pinckney article names only DDG-91. The DDG-91/93/95/97 list is removed. The note now says four Burkes initially, about 20 Flight IIA planned, hulls unnamed.
- **F4 (SLQ-32 amphibs and Nimitz), accepted with scoping.** US_LHA_AMERICA, US_LHD_WASP and US_LSD_WHIDBEY are added to `fitted_to`. Each fit note says plainly that the ship carries a legacy SLQ-32-family suite, not (V)6. The evidence for each:
  - America: the Wikipedia infobox gives SLQ-32B(V)2, and a DOT&E LHA 6 SSD report (search-result text) says it has SEWIP Block 1.
  - Wasp: Wikipedia lists SLQ-32, and the Wikipedia SLQ-32 article says (V)3 went on large amphibious ships.
  - LSD: Naval Technology (2000) says "AN/SLQ-32(V)".

  Per TWZ 2024, Block III is slated for Wasp and America. A Nimitz fit note records that Wikipedia says (V)4 "will be replaced with (V)6", so the transition is incomplete. The entry notes are updated to match. Three new sources were added: wiki-america-class-lha, wiki-wasp-class-lhd and navaltech-harpers-ferry-lsd. I also added dote-fy2016-lha6-ssd, but only from its search-result summary, because a direct fetch returned 403.
- **F5 (APG-81 radars_delivered staleness; TR-3 wording), accepted.** I re-opened the Northrop Grumman page, which in 2026 still gives "As of December 2022, over 1000". A search found no newer official count. The note now calls this a December 2022 floor, with the current total certainly higher. Value, min and confidence are unchanged, since the manufacturer figure is a floor. In the status line, "first TR-3 aircraft accepted July 2024" is replaced with the halt of deliveries from July 2023 to July 2024, as the source states.
- **F6 (SURTASS ships = 5, stale), accepted (note only).** The note now says the figure is as of 2023 and that the expected 2025 T-AGOS 25 delivery slipped. I added msc-tagos-inventory. Its search-result summary lists the same five ships (four Victorious class plus Impeccable), but the page itself returned 403. The value of 5 and medium confidence are unchanged.
- **F7 (Seawolf TB-16/TB-29 labels), accepted.** The fit note now flags Naval Technology's "surveillance"/"tactical" labels as reversed: TB-16 is the fat-line tactical array and TB-29 the thin-line long-range search array.
- **F8 (Mk 20 on LCS; 1993), split decision.**
  - LCS: rejected. Wikipedia's "installed on the U.S. Navy's littoral combat ships" has no specific citation; its grouped footnotes are TWZ 2019 and Military Aerospace. TWZ 2019, which I re-opened, calls LCS only the "most logical" future platform. No source confirms an installation, so LCS stays out of `fitted_to`, and the notes explain why.
  - 1993: accepted. The status line now says TWZ's "first to field the EOSS in 1993" refers to the Mk 46 progenitor, which TWZ's own text dates to 1993.
- **F9 (Mk 20 Mod 1 rests on Wikipedia), accepted.** The status line and the Burke IIA fit note now say the Mod 1-replaces-Mk 46 Mod 1 claim comes from Wikipedia only, and that the trade-press articles cover Mod 0.
- **F10 (AN/SQS-62 designation caveat), no change needed.** The caveat stays.
