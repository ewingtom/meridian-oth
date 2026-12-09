# Judge report: us/weapons.strike.2.json

Audited 2026-12-08 by an independent judge. Validator: `node scripts/navaldb-validate.mjs` reported 7 entries and 109 datums, with 0 errors and 0 warnings.

Web access: WebFetch worked throughout. WebSearch worked for the first searches, then hit the session's shared search budget. After that I could not search again, so two status questions (is 12th MLR NMESIS fielded? how many Typhon batteries exist at end-2026?) stay unverified beyond the April 2026 CRS and April 2025 Marine Corps Times sources.

## Verdict

This file is careful and mostly accurate. Almost every headline figure I re-derived matched what I found:
- JSOW C-1: 130 km range, BROACH warhead about 245 kg, IOC 2016.
- CPS/LRHW: range at least 2,775 km, Mach 5+, 12 rounds on Zumwalt, 8 rounds per battery, GAO cost $63-71M.
- HACM: 13 prototypes, FY2027 fielding.
- NMESIS: 2 NSM per launcher, 6 fielded, 261 planned. Typhon: 4 cells x 4 launchers.
- Maverick F: 136 kg warhead, 304 kg.
- PrSM: 500 km, 2 per pod, Inc 2 IOC FY2028.

Notes are unusually honest about spreads between sources and about status. No system is invented or misidentified. The main problems:
- (a) CPS `production_rate_per_year = 12` records the production goal as if it were the rate. GAO says the line can build only 6-7 rounds a year.
- (b) The NMESIS range value of 185 km cites Kongsberg, whose page says ">300 km". The 185 km floor is conservative and could under-model reach.
- (c) Several small citation and calibration slips: the Maverick IOC year belongs to a different variant, QUICKSINK's 907 kg "high" is not stated by the cited pages, a Typhon battery is misidentified, and a JSOW IOC citation is wrong.

Nothing rises to critical.

Score: 8.5 / 10.

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| US_ASM_JSOW | range_km | 130 (110-130) | "up to 70 nautical miles" = 130 km | https://raytheon.mediaroom.com/2015-04-15-Raytheons-newest-JSOW-variant-enters-operational-testing | agree |
| US_ASM_JSOW | range_km (spread) | 110 / 117 / 113 noted | Wiki infobox 130, body 110; ASF 73 mi; TWZ 70 mi | https://en.wikipedia.org/wiki/AGM-154_Joint_Standoff_Weapon , https://www.airandspaceforces.com/weapons-platforms/agm-154-jsow/ , TWZ | agree. designation-systems gives 74 km (40 nm, AGM-154A), and the note does not mention it |
| US_ASM_JSOW | range_low_altitude_release_km | 22 (22-28) | ASF 13.8 mi (22 km); Wiki 22 km infobox / 28 km body | ASF, Wikipedia | agree |
| US_ASM_JSOW | warhead_kg | 245 (225-245) | TWZ: 220 lb + 320 lb charges = 540 lb (245 kg); Wiki 225 kg | https://www.twz.com/20446/jassm-is-grabbing-headlines-but-the-navys-own-stealthy-weapon-is-set-to-get-way-more-capable | agree |
| US_ASM_JSOW | launch_weight_kg | 483 (483-497) | 483-497 kg | Wikipedia, https://www.designation-systems.net/dusrm/m-154.html | agree |
| US_ASM_JSOW | length / diameter / wingspan | 4.1 / 0.33 / 2.7 m | 4.1 / 0.33 / 2.7 m (Wiki); dsys 4.26 m, width 33.8 cm, span 2.69 m | Wikipedia, dsys | agree |
| US_ASM_JSOW | ioc_year (C-1) | 2016 | C-1 IOC 22 June 2016 (Wiki); Raytheon: fleet delivery 2016 | Wikipedia, Raytheon | agree (see citation finding) |
| US_ASM_JSOW | JSOW-ER range (variants_note) | about 560 km | Wiki 560 km (300 nmi); TWZ "nearly 265 miles" (426 km) | Wikipedia, TWZ | agree with Wiki; TWZ's lower figure is not noted |
| US_ASM_QUICKSINK | range_km | 24 (24-28), estimate | ASF JDAM "up to 15 miles"; Wiki 15 nmi | https://www.airandspaceforces.com/weapons-platforms/gbu-31-32-38-jdam/ , https://en.wikipedia.org/wiki/Joint_Direct_Attack_Munition | agree |
| US_ASM_QUICKSINK | launch_weight_kg | 925 (925-961) | GBU-31 925.4 / 961.4 kg | Wikipedia JDAM | agree |
| US_ASM_QUICKSINK | length_m | 3.7 | GBU-31 about 12 ft | ASF JDAM | agree |
| US_ASM_QUICKSINK | seeker_unit_cost_usd | 200,000 (50k-200k) | "around $200,000", driven down to $50,000 | https://theaviationist.com/2025/06/08/b-2-500-lb-quicksink/ | agree |
| US_ASM_QUICKSINK | warhead_kg | 907 (high) | AFRL: "2,000-pound class" only; Mk 84 is a 2,000 lb bomb body | https://afresearchlab.com/technology/quicksink/ | value plausible, but no cited page gives 907 kg (see finding) |
| US_ASM_QUICKSINK | variants / platforms | GBU-31 + GBU-38; B-2, F-15E | GBU-31 (F-15E 2021-22, B-2 RIMPAC 2024); GBU-38 from B-2, announced 4 June 2025 | Aviationist, AFRL | agree |
| US_HGV_CPS | range_km | 2775 (2775-3500) | "greater than 2,775 km" (BD); "1,725 miles" (CRS); Wiki 3,500 km | https://breakingdefense.com/2021/05/army-discloses-hypersonic-lrhw-range-of-1725-miles-watch-out-china/ , https://www.everycrsreport.com/reports/IF11991.html , https://en.wikipedia.org/wiki/Long-Range_Hypersonic_Weapon | agree |
| US_HGV_CPS | speed_cruise_mach | 5 (floor) | "Mach 5 or higher" | CRS IF11991 | agree |
| US_HGV_CPS | unit_cost_usd_million | 67 (63-71) | "$63 million to $71 million ... approximately $67 million" (April 2026) | https://files.gao.gov/assets/gao-26-107974.pdf | agree |
| US_HGV_CPS | production_rate_per_year | 12 (medium, estimate=false) | Goal 12; facility "maximum of six to seven rounds a year" | GAO-26-107974 | **disagree** |
| US_HGV_CPS | Zumwalt rounds | 12 (4 tubes x 3) | "four large diameter tubes can fit three missiles ... up to 12 in all" | https://www.twz.com/sea/uss-zumwalt-returns-to-the-water-with-a-hypersonic-missile-launcher-upgrade | agree |
| US_HGV_CPS | LRHW battery rounds | 8 | "four transporter erector launchers ... up to eight All-Up Rounds"; first battery "fully fielded" in Nov 2026 | CRS IF11991 | agree |
| US_HGV_CPS | launch_weight_kg / diameter_m | 7400 / 0.88 (low, estimate) | 7,400 kg; 0.88 m "reportedly" | Wikipedia LRHW | agree (calibrated correctly as low) |
| US_ASM_HACM | range_km | 1900 (low, estimate) | 1,000 nmi (1,900 km) | https://en.wikipedia.org/wiki/Hypersonic_Attack_Cruise_Missile | agree (TWZ says the range is not public, so low is right) |
| US_ASM_HACM | speed_cruise_mach | 5 (5-8) | Wiki Mach 8; TWZ: peak speed "unknown" | Wikipedia, https://www.twz.com/air/first-release-of-usafs-new-hacm-hypersonic-cruise-missile-has-happened-over-a-test-range-in-australia | agree |
| US_ASM_HACM | prototype_missiles_planned | 13 | 13 missiles in rapid prototyping | https://defensescoop.com/2025/06/11/gao-report-air-force-hacm-hypersonic-cruise-missile-behind-schedule/ , TWZ | agree |
| US_ASM_HACM | ioc_year | 2027 | rapid fielding from FY2027 | DefenseScoop, Wikipedia | agree |
| US_ASM_HACM | designation | AHM-4 (reported) | "designated the AHM-4 in April 2025"; TWZ "reportedly AHM-4A" | Wikipedia, TWZ | agree |
| US_CDS_NMESIS | range_km | 185 (185-300) | Kongsberg: "More than 300 km (162 nm)"; Wiki >200 km, NSM 1A 250 km, >300 km (2025) | https://www.kongsberg.com/kda/what-we-do/defence-and-security/missile-systems/nsm-naval-strike-missile-nsm/ , https://en.wikipedia.org/wiki/Naval_Strike_Missile | **partly disagree** (see finding) |
| US_CDS_NMESIS | launch_weight_kg / length_m | 407 / 3.96 | 407 kg, 3.96 m (Kongsberg); Wiki 400 kg | Kongsberg, Wikipedia | agree |
| US_CDS_NMESIS | warhead_kg | 120 (120-125) | Wiki 120 kg infobox / 125 kg text | Wikipedia | agree |
| US_CDS_NMESIS | speed_cruise_mach | 0.93 | Wiki Mach 0.93; Kongsberg "high subsonic" | Wikipedia, Kongsberg | agree |
| US_CDS_NMESIS | rounds_per_launcher | 2 | "two ready-to-fire Naval Strike Missiles" | https://www.twz.com/40390/the-marines-new-unmanned-ship-killing-missile-launcher-truck-breaks-cover | agree |
| US_CDS_NMESIS | launchers_fielded | 6 (6-12) | six to 3d MLR; six to 12th MLR from March 2026 | https://www.marinecorpstimes.com/land/2025/04/29/this-unit-will-be-the-next-to-field-the-corps-ship-killing-missile | agree (2026 status unverified: search budget used up) |
| US_CDS_NMESIS | systems_planned | 261 | 261 by 2033 | Marine Corps Times | agree |
| US_CDS_NMESIS | ioc_year | 2024 | 3d MLR received NMESIS 26 Nov 2024, "first ... unit to field" | https://www.dvidshub.net/news/486229/3d-marine-littoral-regiment-receives-nmesis | agree |
| US_CDS_NMESIS (Typhon) | cells / launchers per battery | 4 / 4 | four launchers per battery, four cells each | https://www.everycrsreport.com/reports/IF12135.html | agree |
| US_CDS_NMESIS (Typhon) | batteries_fielded | 2 (2-3) | first battery D/5-3 FA, Jan 2024 (1st MDTF); second for 3rd MDTF 2025; three more FY26-28 | CRS IF12135 | count agrees; battery identity in note is wrong (see finding) |
| US_CDS_NMESIS (Typhon) | SM-6 sinking | 15 July 2025, first MRC live fire outside CONUS | same | https://www.army.mil/article/287282/army_deploys_fires_midrange_capability_during_talisman_sabre_25 | agree |
| US_CDS_NMESIS (Typhon) | system_range_km | 1800 (low, estimate) | MRC "around 1,800 km" | Breaking Defense 2021 | agree |
| US_ASM_MAVERICK | range_km | 25 (22-27) | dsys "> 27 km"; Wiki 22 / 25 km | https://www.designation-systems.net/dusrm/m-65.html , Wikipedia | agree |
| US_ASM_MAVERICK | warhead / weight / length / diameter / span | 136 kg / 304 kg / 2.49 / 0.305 / 0.72 m | 136 kg (WDU-24/B), 304 kg (F/G), 2.49 m, 30.5 cm, 71.9 cm | dsys | agree |
| US_ASM_MAVERICK | ioc_year | 1985 | 1985 is AGM-65E (USMC); dsys gives no AGM-65F date | dsys | **disagree** (wrong variant) |
| US_ASM_MAVERICK | Navy fit | F/A-18 armament list | usna.edu lists Maverick, JSOW, JDAM, Paveway (updated 2025-07-01) | https://usna.edu/NavalAviation/FixedWingAircraft/FA18_Hornet.php | agree |
| US_ASM_MAVERICK (ref) | JDAM range / CEP | 24-28 km / 5 m (30 m INS) | ASF 15 mi, CEP 16.4 ft / 98 ft; Wiki 15 nmi | ASF JDAM, Wikipedia JDAM | agree |
| US_ASM_MAVERICK (ref) | GBU-12 range / CEP | 14.8 km / 1.1 m | 14.8 km; 3.6 ft (1.1 m) | https://en.wikipedia.org/wiki/GBU-12_Paveway_II | agree |
| US_ASM_PRSM | range_km | 500 (floor) | "at least 500 kilometers"; Wiki >=500 km Inc 1 | https://breakingdefense.com/2026/03/centcom-confirms-first-combat-use-of-prsm-in-iran/ , https://en.wikipedia.org/wiki/Precision_Strike_Missile | agree |
| US_ASM_PRSM | Inc 2 first flight | 350 km, HIMARS, March 2026 | "a 350-km flight launching from a HIMARS" | https://news.lockheedmartin.com/2026-03-12-PrSM-Increment-2-Takes-Flight-and-Advances-Army-s-Moving-Target-and-maritime-capability | agree |
| US_ASM_PRSM | warhead / length / diameter | 91 kg / 4.0 m / 0.43 m | 200 lb (91 kg), 13 ft, 17 in | Wikipedia | agree (low confidence is appropriate) |
| US_ASM_PRSM | rounds_per_launcher | 2 | two per pod; fits HIMARS and M270A2 | Wikipedia, Lockheed Martin | agree |
| US_ASM_PRSM | ioc_year | 2028 (low, estimate) | Inc 2 IOC FY28 (Wiki); LM: still in technology maturation | Wikipedia, LM | agree |

I checked 58 figures. 54 were confirmed, 2 were partly confirmed (QUICKSINK warhead, NMESIS range), and 2 disagree (CPS production rate, Maverick IOC).

## Citation audit

| Source id | Datum | Result |
|---|---|---|
| raytheon-jsowc1-ot-2015 | JSOW range 130 km | PASS ("up to 70 nautical miles") |
| wiki-agm154 | JSOW range, weight, dimensions, C-1 IOC | PASS |
| asf-wpn-jsow | JSOW range, length, diameter | PASS |
| asf-wpn-jsow | JSOW ioc_year 2016 (C-1) | FAIL: ASF says the AGM-154C (not C-1) "reached IOC with the Navy in 2016" and gives no C-1 date |
| twz-jsow-2018 | JSOW 70 mi range, warhead 220+320 lb | PASS |
| dsys-agm154 | JSOW diameter 0.33 m (high) | WEAK: dsys gives "width 33.8 cm" for the AGM-154A, not a diameter. Its range is 74 km (40 nm), which the range note does not mention |
| afrl-quicksink-tech | QUICKSINK warhead 907 kg | WEAK/FAIL: the page says "2,000-pound class" and gives no mass. It mentions only the GBU-31, not the GBU-38 |
| aviationist-b2-quicksink-500lb-2025 | seeker cost $200k / $50k | PASS |
| asf-wpn-jdam | JDAM range 15 mi, CEP, length | PASS |
| wiki-jdam | GBU-31 weight 925/961 kg, 15 nmi | PASS |
| crs-if11991-2026 | LRHW 1,725 mi, Mach 5+, 8 rounds, Nov 2026 fielding | PASS |
| gao-26-107974 | CPS $63-71M, avg $67M | PASS |
| gao-26-107974 | production 12/yr | PASS for the goal. The value is used as a rate (see finding) |
| breakingdefense-lrhw-range-2021 | 2,775 km, MRC 1,800 km, PrSM 500 km | PASS |
| twz-zumwalt-refloat-2024 | 4 tubes x 3 = 12 | PASS |
| wiki-lrhw | 7,400 kg, 0.88 m, 3,500 km | PASS |
| wiki-hacm | 1,900 km, Mach 8, AHM-4, FY2027 | PASS |
| defensescoop-hacm-gao-2025 | 13 prototypes, FY2027 | PASS |
| twz-hacm-first-release-2026 | 13 prototypes, first release in Australia | PASS (TWZ says speed and range are unknown, which is consistent with the low labels) |
| kongsberg-nsm | NMESIS range_km 185 | FAIL: Kongsberg states ">300 km (162 nm)", not 185 km |
| kongsberg-nsm | 407 kg, 3.96 m | PASS |
| wiki-nsm | 120 kg warhead, Mach 0.93, 261 NMESIS | PASS |
| mctimes-nmesis-2025 | 6 fielded, 12th MLR March 2026, 261 by 2033 | PASS |
| dvids-3mlr-nmesis-2024 | 26 Nov 2024 first fielding | PASS |
| twz-nmesis-2021 | 2 NSM per launcher | PASS |
| crs-if12135-2026 | Typhon 4x4, batteries | PASS for the counts. It contradicts the file's note on which battery D/5-3 FA is |
| army-typhon-ts25-2025 | SM-6 sinking 15 July 2025 | PASS |
| dsys-agm65 | Maverick dimensions, warhead, weight, 1985 IOC (AGM-65E) | PASS |
| usna-fa18-factfile | Maverick / JSOW on the F/A-18 | PASS |
| wiki-gbu12 | 14.8 km, 1.1 m CEP | PASS |
| wiki-prsm | 91 kg, 4.0 m, 0.43 m, FY28 IOC, 2 per pod | PASS |
| lm-prsm-inc2-2026 | 350 km first flight, HIMARS / M270A2 | PASS |
| breakingdefense-prsm-combat-2026 | at least 500 km, combat use March 2026 | PASS |

I audited 33 citations. 3 failed outright (asf-wpn-jsow for the C-1 IOC, kongsberg-nsm for 185 km, afrl-quicksink-tech for 907 kg). 1 is weak (dsys-agm154 for diameter).

## Findings

1. **MAJOR. US_HGV_CPS `production_rate_per_year` = 12 (medium, estimate=false).** GAO-26-107974 says 12 rounds a year is the production goal needed to stabilise the line. The facility "is currently capable of producing a maximum of six to seven rounds a year". The note admits the actual rate is "well below" 12, but a simulation reading the value will use 12, roughly double the real output. Correction: value 6.5, min 6, max 7, with "goal 12/yr" in the note, or rename the field to `production_goal_per_year`. Source: https://files.gao.gov/assets/gao-26-107974.pdf

2. **MAJOR. US_CDS_NMESIS `range_km` = 185 km (min 185, max 300, medium), sources wiki-nsm and kongsberg-nsm.** The manufacturer page cited for this datum states "More than 300 km (162 nm)", and Wikipedia's infobox now gives >300 km (2025) and 250 km for NSM 1A. The value is therefore not supported by one of its two sources. It is also more than 25% below the current manufacturer floor. The researcher's conservatism (the USMC round standard is unknown) is defensible, but the datum should be value null or 185 with confidence low and estimate=true, kongsberg-nsm dropped from the sources of the 185 figure, and the >300 km floor recorded explicitly as the max. Sources: https://www.kongsberg.com/kda/what-we-do/defence-and-security/missile-systems/nsm-naval-strike-missile-nsm/ and https://en.wikipedia.org/wiki/Naval_Strike_Missile

3. **MINOR. US_ASM_MAVERICK `ioc_year` = 1985 (medium).** The entry's top-level fields model the AGM-65F, but 1985 is the AGM-65E's USMC service entry. designation-systems gives no AGM-65F date, and the note itself says the F was first launched from a P-3C in 1989. Correction: set confidence low and estimate=true with a variant caveat, or set the value to null. Source: https://www.designation-systems.net/dusrm/m-65.html

4. **MINOR. US_ASM_QUICKSINK `warhead_kg` = 907 (high).** None of the cited pages (AFRL, ASF JDAM, Wikipedia Paveway) states 907 kg. AFRL says only "2,000-pound class". The figure is a conversion of a nominal weight class, and it is the whole bomb mass, not the explosive fill. It also describes only the GBU-31 version, although the entry covers the 500 lb GBU-38 variant as well. Correction: confidence medium, a note explaining that it is the nominal 2,000 lb bomb-body mass, and the GBU-38 (about 227 kg) recorded as min. Source: https://afresearchlab.com/technology/quicksink/

5. **MINOR. US_CDS_NMESIS Typhon `batteries_fielded` note.** The note says "First battery accepted December 2022; a second activated at Joint Base Lewis-McChord (D Battery, 5-3 FA, January 2024)". CRS IF12135 identifies D Battery, 5-3 FA (activated January 2024, 1st MDTF) as the first battery. The second is a separate JBLM battery assigned to 3rd MDTF in 2025. The count (2) is unaffected. Source: https://www.everycrsreport.com/reports/IF12135.html

6. **MINOR (citation). US_ASM_JSOW `ioc_year` = 2016 cites asf-wpn-jsow.** That page says the AGM-154C (not C-1) reached Navy IOC in 2016 (itself doubtful, since the C entered service in 2005) and gives no C-1 date. Only Wikipedia (22 June 2016) supports the figure. Drop asf-wpn-jsow from this datum. Sources: https://www.airandspaceforces.com/weapons-platforms/agm-154-jsow/ and https://en.wikipedia.org/wiki/AGM-154_Joint_Standoff_Weapon

7. **MINOR (citation and calibration). US_ASM_JSOW `diameter_m` 0.33 (high) cites dsys-agm154.** dsys gives "width 33.8 cm" for the AGM-154A, not a diameter. Its high-altitude range of 74 km (40 nm) is also absent from the range note's list of disagreeing sources. The JSOW-ER figure in variants_note (560 km, from Wikipedia) differs from the cited TWZ's "nearly 265 miles" (about 426 km) without comment. Source: https://www.designation-systems.net/dusrm/m-154.html

8. **INFO, not a defect. Status items I could not re-verify.** I could not confirm whether 12th MLR received NMESIS in 2026, or whether a third Typhon battery exists, because the web-search budget ran out mid-audit. The file correctly records both as unconfirmed (max 12 launchers, max 3 batteries).

## Confirmed and well-calibrated

- The CPS range floor and spread, the Mach 5 floor, the GAO cost, the 12 rounds on Zumwalt and the 8-round LRHW battery are all correct.
- HACM is correctly kept at low or estimate for everything except the prototype count.
- The PrSM Increment 1/2 distinction is handled carefully, including that a 2026 scenario has no anti-ship PrSM.
- The Maverick physical data matches designation-systems exactly.
- The JDAM and Paveway reference figures match ASF and Wikipedia.

## Resolution

Resolved 2026-12-08. I re-checked every finding against the pages themselves. WebFetch worked throughout. WebSearch was already at the session's shared budget, so I did no new searches; all evidence comes from pages I fetched directly. The validator reports 0 errors and 0 warnings.

1. **US_HGV_CPS production_rate_per_year: accepted.** I extracted the text of GAO-26-107974, which says: "capable of producing a maximum of six to seven rounds a year out of the 12 rounds per year necessary to stabilize production". The datum is now 6.5 (min 6, max 7), confidence high, estimate false. The note keeps the 12/yr goal.
2. **US_CDS_NMESIS range_km: accepted, recorded as a range.** The Kongsberg page states ">300 km (162 nm)" and does not support 185 km. None of the US sources state a range for the Marine Corps rounds: TWZ 2021, Marine Corps Times 2025 and DVIDS 2024 all give no figure. I kept 185 km as a conservative floor, resting on Wikipedia's text only. Changes:
   - Confidence is now low and estimate=true.
   - kongsberg-nsm is now cited only for the max of 300. The note says so explicitly.
3. **US_ASM_MAVERICK ioc_year: accepted, using the judge's second option.** I kept 1985 with confidence low and estimate=true, and added an explicit caveat that the year belongs to the AGM-65E. Designation-systems confirms that the AGM-65E entered USMC service in 1985 and gives no AGM-65F date.
4. **US_ASM_QUICKSINK warhead_kg: accepted, recorded as a range.**
   - What the sources say: AFRL says only "2,000-pound class". Air & Space Forces gives 2,000-lb Mk 84/BLU-109 for the GBU-31 and 500-lb Mk 82/BLU-111 for the GBU-38.
   - Changes: the value stays 907 with min 227. Confidence is now medium and estimate=true. The note says this is the nominal bomb-body class mass, not the explosive fill.
   - wiki-paveway is no longer cited.
5. **US_CDS_NMESIS Typhon batteries_fielded.note: accepted.** CRS IF12135 identifies D Battery, 5-3 FA (1st MDTF, JBLM, January 2024) as the first battery. The second battery was activated at JBLM (reported March 2025), CRS gives no unit designation for it, and it was to go to 3rd MDTF in 2025. I corrected the note. The count of 2 is unchanged.
6. **US_ASM_JSOW ioc_year: accepted.** The ASF page says the AGM-154C (not the C-1) reached IOC in 2016 and gives no C-1 date. I removed asf-wpn-jsow, leaving Wikipedia (22 June 2016) as the only source, so confidence is now low. The note records the ASF conflict.
7. **US_ASM_JSOW diameter, range note and variants_note: accepted, with the diameter recorded as a range.**
   - Diameter: the value stays 0.33, from ASF's "13 in" and Wikipedia's 330 mm. The dsys "width 33.8 cm" figure now sets the max of 0.338.
   - Range note: now includes the dsys 74 km (40 nm) AGM-154A high-altitude figure, labelled as an A-model value.
   - variants_note: now records the JSOW-ER spread. Wikipedia says "from 130 to 560 km". TWZ says the powered version "reportedly had a maximum range nearly 265 miles" (about 426 km). Dsys reports a powered test version of about 220 km in 1995.
