# Judge report: cn/sensors.2.json

Audited 2026-12-08 by an independent judge. I did not write the file and did not edit it.
Validator: `node scripts/navaldb-validate.mjs data/navaldb/cn/sensors.2.json` gives 12 entries, 46 datums (0 high / 5 medium / 41 low; 37 estimates; 29 null), with 0 errors and 0 warnings.

Web access: WebFetch worked throughout. The shared WebSearch budget for this turn ran out on my first search, so I opened every page directly by its URL: the file's cited URLs, plus other Wikipedia pages I chose and the DoD 2025 China Military Power Report PDF (downloaded and searched for text). Only one page could not be read: Air Power Australia's engagement-radar report, where the fetch tool refused.

## Verdict

This is a careful, conservative file. Wherever no public performance figure exists, the author leaves the value null (every sonar range, plus the 054B, Fujian, JY-27 and J-35 radars) and does not invent one. Of the figures that are populated, nearly all match the cited pages word for word:

- the Tomb Stone's 6 targets / 12 missiles / 5-150 km envelope
- the 200 km figure from the S-300 radar table
- the YLC-6 figures of 150/180 km and the 300 km surface-wave OTH figure
- the Song's 30 km flank array and its 4-12 bow-sonar tracks
- the Shang's six H/SQG-207 flank arrays
- the J-11B/J-15 radar's ">150 km, track 6-8, engage 4"
- the Z-18F's 32 sonobuoys and the Z-20F's 25
- Fujian's "32 phased-array radars"
- the DoD statement on the Triton Island counter-stealth radar

I found no critical error: no wrong guidance type, no wrong channel count, no system that does not exist.

The main defect is in the 30N6 status. The file says the radar was removed from Shenyang (115) specifically, but neither cited source names a hull. Asia Times names no ship, and Indomiliter says both 115 and 116 are being rebuilt. A simulation therefore cannot rely on the 115/116 split.

Smaller problems:
- min/max is misused on the YLC-6 datum: the minimum detection range is stored as a lower bound of disagreement.
- The J-15 search range is a lower bound (">150 km") recorded as a point value.
- Fittings that are only assumptions are listed as plain `fitted_to` entries: SJG-206 on the 052D/052DL/055, SJD-9 on the 055, and SJG-311 on all Type 054As when only hull 17 onwards carry it. The notes do disclose this.
- The submarine-sonar notes say there is no towed array on the original Type 093, which contradicts the file's own cited Naval Technology Shang page.

**Score: 8.5 / 10.**

## Figures independently checked

| # | Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|---|
| 1 | CN_RADAR_30N6 | instrumented_range_km | 200 (low, est.) | 200 km for 30N6E(1) and 30N6E2 (land S-300PMU) | https://en.wikipedia.org/wiki/S-300_missile_system | agree |
| 2 | CN_RADAR_30N6 | simultaneous_tracks | 6 | tracks 6 / engages 6 | https://en.wikipedia.org/wiki/S-300_missile_system | agree |
| 3 | CN_RADAR_30N6 | simultaneous_engagements | 6 | "guide 12 missiles to hit six targets simultaneously" | https://www.naval-technology.com/projects/type051cluzhoclassgu/ | agree |
| 4 | CN_RADAR_30N6 | missiles_in_flight | 12 | 12 | https://en.wikipedia.org/wiki/Type_051C_destroyer | agree |
| 5 | CN_RADAR_30N6 | range vs aerodynamic target | 150 (5-150) | 5-150 km; altitude 10 m-27 km | https://www.naval-technology.com/projects/type051cluzhoclassgu/ , https://en.wikipedia.org/wiki/Type_051C_destroyer | agree |
| 6 | CN_RADAR_30N6 | band | X; H-J (30N6E1) / I/J (30N6E2) | H-J / I/J | https://en.wikipedia.org/wiki/S-300_missile_system | agree |
| 7 | CN_RADAR_30N6 | notes (48N6E2, 195 km on S-300PMU-2) | as stated | 195 km for PMU-2 / 48N6E2 | https://en.wikipedia.org/wiki/S-300_missile_system | agree |
| 8 | CN_RADAR_30N6 | status: removed from Shenyang (115) | Shenyang removed, 116 unconfirmed | Asia Times names no hull; Indomiliter says both 115 and 116 are being rebuilt around HHQ-9B and a domestic AESA | https://asiatimes.com/2026/10/china-bets-refitted-destroyers-can-hold-line-in-us-numbers-race/ , https://www.indomiliter.com/modernisasi-destroyer-type-051c-luzhou-class-cina-tinggalkan-teknologi-rusia-demi-rudal-domestik/ | disagree (hull attribution unsupported) |
| 9 | CN_RADAR_054B | technology | dual-face rotating AESA on the forward mast | "two-sided, rotating ... AESA primary radar atop the main mast" | https://www.twz.com/news-features/chinese-navy-commissions-first-type-054b-frigate | agree |
| 10 | CN_RADAR_054B | band | S (per Army Recognition) | "S-band dual-face rotating AESA radar and an H/LJQ-368 X-band AESA" | https://www.armyrecognition.com/archives/archives-naval-defense/naval-news-navy-2025/china-deploys-new-type-054b-frigate-luohe-in-yellow-sea-for-full-scale-combat-exercises | agree |
| 11 | CN_RADAR_054B | status: Luohe 545, Qinzhou 555 commissioned 2025 | as stated | 545 on 22 Jan 2025; 555 on 23 Apr 2025 | https://en.wikipedia.org/wiki/Type_054B_frigate | agree |
| 12 | CN_RADAR_054B | stern VDS/TAS fittings | as stated | "fittings for towed-array sonar (TAS) and variable-depth sonar (VDS) at the stern" | https://www.twz.com/news-features/chinese-navy-commissions-first-type-054b-frigate | agree |
| 13 | CN_RADAR_FUJIAN | array_count | 32 (low) | "32 phased-array radars, including S-band and X-band fire-control radars" | https://idsa.in/publisher/issuebrief/chinas-fujian-aircraft-carrier-a-technological-leap-in-shipbuilding | agree |
| 14 | CN_RADAR_FUJIAN | status: commissioned 5 Nov 2025 | as stated | 5 Nov 2025 | https://chinapower.csis.org/china-type-003-fujian-aircraft-carrier/ | agree |
| 15 | CN_RADAR_FUJIAN | no area SAM; HHQ-10 + Type 1130 | as stated | infobox: Type 1130 CIWS, HHQ-10, ATT | https://en.wikipedia.org/wiki/Chinese_aircraft_carrier_Fujian | agree |
| 16 | CN_RADAR_JY27 | YLC-6 range | 150 (min 3, max 180) | 3-150 km at 2 m2 / Pd 80%; 180 km max instrumented; E/F band | https://www.ausairpower.net/APA-PLA-IADS-Radars.html | agree (values); min/max semantics misused |
| 17 | CN_RADAR_JY27 | HF surface-wave OTH | 300 (low, est.) | "out to about 300km" | https://www.ausairpower.net/APA-PLA-IADS-Radars.html | agree |
| 18 | CN_RADAR_JY27 | band JY-27 / YLC-8 | VHF | "Wide Mat VHF"; "YLC-8/8A VHF Band" | https://www.ausairpower.net/APA-PLA-IADS-Radars.html | agree |
| 19 | CN_RADAR_JY27 | Triton counter-stealth radar 2024; Subi; Hainan | as stated | "In 2024, the PLA upgraded its outpost on Triton Island with a new counter-stealth radar system ... similar systems ... Subi Reef ... Hainan" | https://www.andrewerickson.com/wp-content/uploads/2025/12/China-Military-Power-Report_20251223.pdf | agree |
| 20 | CN_RADAR_JY27 | PRC metre-wave guidance claim; no range | as stated | designer claim, no range; analysts say warning-only | https://www.globaltimes.cn/content/1151216.shtml | agree |
| 21 | CN_SONAR_SJD9 / SJG311 | Type 052D fit | SJD-9 hull, SJG-311 VDS, plus towed array | infobox: SJD-9, SJG-311 VDS, towed array (no model) | https://en.wikipedia.org/wiki/Type_052D_destroyer | agree |
| 22 | CN_SONAR_MGK335 / SJG206 | Type 054A fit; 46 active | MGK-335, SJG-206; 46 active | infobox: MGK-335, H/SJG-206; "Active 46"; VDS from 17th unit | https://en.wikipedia.org/wiki/Type_054A_frigate | agree |
| 23 | CN_SONAR_MGK335 | Seaforces lists both MGK-335 and SJD-9; SJG-206 Flight 1+2, SJG-311 Flight 3+4 | as stated | as stated | https://www.seaforces.org/marint/China-Navy-PLAN/Frigates/Type-054A-Jiangkai-II-class.htm | agree |
| 24 | CN_SONAR_MGK335 | fitted to Sovremenny | MGK-335 family | Wikipedia: original 956 carried the "MG-335 hull-mounted array" (part of MGK-355 Platina); now under Chinese modernisation | https://en.wikipedia.org/wiki/Sovremenny-class_destroyer | partly agree (designation muddle; post-refit fit unknown) |
| 25 | CN_SONAR_SUB | detection_range_km | 30 (low, est.) | flank array "tracks four targets ... maximum range of 30km" | https://www.naval-technology.com/projects/song/ , https://en.wikipedia.org/wiki/Type_039_submarine | agree |
| 26 | CN_SONAR_SUB | simultaneous_tracks | 12 (4-12) | bow sonar "4-12 targets" | https://www.naval-technology.com/projects/song/ | agree |
| 27 | CN_SONAR_SUB | Shang flank arrays | six H/SQG-207, three per side | "six improved H/SQG-207 flank-mounted sonar arrays, three on either side" | https://www.naval-technology.com/projects/shang-class-nuclear-powered-attack-submarines-china/ | agree |
| 28 | CN_SONAR_SUB | no towed array on original Type 093 | stated | Naval Technology Shang page lists "a towed array sonar"; Wikipedia lists a towed array only for 093A | https://www.naval-technology.com/projects/shang-class-nuclear-powered-attack-submarines-china/ , https://en.wikipedia.org/wiki/Type_093_submarine | sources conflict; file hides the conflict |
| 29 | CN_SONAR_SUB | 093A towed-array tube / hump | stated | "stern towed array sonar deployment tube"; hump likely handling gear | https://en.wikipedia.org/wiki/Type_093_submarine | agree |
| 30 | CN_SONAR_SUB | 039C towed array through upper rudder; earlier boats lacked it | stated | TAS reel in extended aft casing, feeds through upper rudder; "appeared to be missing on earlier versions" | https://www.hisutton.com/Chinese-Type-039C-Yuan-Class-Submarine.html | agree |
| 31 | CN_SONAR_DIP | Z-18F sonobuoys | 32 (30-32) | Naval Technology: 32; Huitong: 30 openings | https://www.naval-technology.com/features/feature-the-worlds-best-anti-submarine-warfare-asw-helicopters-4153353/ , http://chinese-military-aviation.blogspot.com/p/helicopters-iii.html | agree |
| 32 | CN_SONAR_DIP | Z-20F sonobuoys | 25 (low) | "25-round sonobuoy box launcher" | http://chinese-military-aviation.blogspot.com/p/helicopters-iii.html | agree |
| 33 | CN_SONAR_DIP | Z-9C: Type 605, no sonobuoys; Z-8 HS-12 | 0 sonobuoys | as stated | http://chinese-military-aviation.blogspot.com/p/helicopters-i.html | agree |
| 34 | CN_RADAR_J15 | range / tracks / engagements | 150 / 6-8 / 4 | J-11B: "search >150km, track 6-8, engage 4"; J-15 radar based on Type 1493 | https://chinese-military-aviation.blogspot.com/p/fighters-ii.html | agree (but ">150" is a lower bound) |
| 35 | CN_RADAR_J15 | status: IISS 60 J-15 / 50+ J-15T / 6 J-15D; >=89 J-15T | as stated | as stated | https://en.wikipedia.org/wiki/Shenyang_J-15 , https://chinese-military-aviation.blogspot.com/p/fighters-ii.html | agree |
| 36 | CN_RADAR_J35 | CATOBAR certification 22 Sep 2025; KLJ-7A ~ APG-81 claim; EOTS / DAS | as stated | as stated | https://en.wikipedia.org/wiki/Shenyang_J-35 | agree |
| 37 | CN_SONAR_* | DoD: "continues to lack a robust deep-water ASW capability"; 056A towed array | as stated | as stated | https://www.everycrsreport.com/reports/RL33153.html | agree |

Totals: 37 checked; 34 confirmed (4 of them with only a semantics or calibration caveat); 3 that disagree or partly disagree (#8, #24, #28).

## Citation audit

| Cited source id | Claim it is cited for | Does the page support it? |
|---|---|---|
| navtech-type-051c | 5-150 km envelope; 12 missiles / 6 targets | Yes |
| wiki-type-051c | 150 km max range; 12/6; forward blind gap | Yes |
| wiki-s300 | 200 km range; tracks 6 / engages 6; band H-J / I-J | Yes |
| asiatimes-051c-refit-2026 | a Type 051C refitted, S-300FM and tracking radars stripped out, citing the SCMP and sea-trial imagery | Yes for the refit. **No** for the file's "removed from Shenyang (115)": no hull is named. |
| indomiliter-051c-2026 | both ships being rebuilt around HHQ-9B and an AESA | Yes |
| apa-pla-iads-radars | YLC-6 3-150/180 km; OTH 300 km; VHF JY-27 / YLC-8 | Yes |
| apa-engagement-radars | 0.02 m2 claim | Could not verify (fetch refused) |
| idsa-fujian-issue-brief-2025 | 32 arrays, S + X band, all active | Yes |
| csis-chinapower-fujian | commissioning 5 Nov 2025 | Yes (the page says nothing on radars, and the file does not cite it for radars) |
| wiki-cv-fujian | defensive weapons | Yes |
| twz-054b-2025 | dual-face rotating AESA, stern VDS/TAS | Yes |
| armyrec-054b-luohe-2025 | S-band, plus H/LJQ-368 X-band | Yes |
| janes-054b-sensors-2026 | flattened architecture, Qinzhou ASW escort | Yes |
| wiki-type-054b | dual-face rotating AESA; 545/555 | Yes |
| navaltech-song / wiki-type039 | 30 km, 4 tracks, 4-12 bow | Yes. Note that the Naval Technology page itself does not name TSM-2233 or TSM-2255; those designations come from Wikipedia only. |
| navaltech-shang | six H/SQG-207, H/SQ2-262 | Yes. The same page also lists a towed array, which the file's notes omit. |
| wiki-type093 | 093A towed-array tube | Yes |
| hisutton-039c-2021 | 039C towed array | Yes |
| navaltech-asw-helos-2019 | Z-18F 32 sonobuoys, 4 Yu-7, 13.8 t, 900 km | Yes |
| huitong-helicopters-3 | Z-18F 30 openings; Z-20F 25 launcher; Fujian / Type 075 | Yes. MAD on the Z-20F is not on this page; the file attributes it to Chinese Wikipedia instead, which is correct attribution. |
| huitong-helicopters-1 | Z-9C Type 605, no sonobuoys, ALFS-like LF sonar 2015; Z-8 HS-12 | Yes |
| cma-fighters-ii | >150 km / 6-8 / 4; J-15 based on Type 1493; >=89 J-15T | Yes |
| wiki-shenyang-j15 | IISS counts | Yes |
| wiki-shenyang-j35 | CATOBAR 22 Sep 2025, KLJ-7A | Yes |
| twz-j35-set-for-service-2025 | (listed for J-35 context) | The page predates certification and says nothing on the sensors. Harmless, but it supports none of the J-35 sensor claims. |
| globaltimes-meterwave-2019 | SIAR, guidance claim, analyst scepticism | Yes |
| dod-cmpr-2025 | Triton / Subi / Hainan counter-stealth radar | Yes (PDF text checked) |
| wiki-triton-island | radar for tracking stealth aircraft (citing The Guardian) | Yes |
| crs-rl33153 | lacks robust deep-water ASW; 056A towed array | Yes |
| wiki-type-054a / seaforces-type-054a | MGK-335, SJG-206, 46 active, VDS from the 17th unit | Yes |
| wiki-type052d | SJD-9, SJG-311, Janes VDS description | Yes |

31 citations audited; 1 failed on substance (the Asia Times hull attribution); 1 could not be opened (Air Power Australia's engagement-radar report).

## Findings

1. **MAJOR — CN_RADAR_30N6.status / notes: the hull attribution is unsupported.**
   - The file says the radar was "Reported removed from Shenyang (115) in a 2026 refit; status on Shijiazhuang (116) not confirmed", and its modelling advice is "gone from Shenyang and of doubtful availability on Shijiazhuang".
   - Asia Times names no hull. Indomiliter says both 115 and 116 are undergoing the rebuild.
   - Correction: "One Type 051C (hull not identified in open sources) has been observed refitted without the S-300FM and Tomb Stone (Asia Times citing the SCMP, October 2026); Indomiliter reports both 115 and 116 are being rebuilt around HHQ-9B and a domestic AESA. Treat the 30N6E1 as absent or unavailable on both hulls from late 2026 unless imagery shows otherwise."
   - Evidence: https://asiatimes.com/2026/10/china-bets-refitted-destroyers-can-hold-line-in-us-numbers-race/ and https://www.indomiliter.com/modernisasi-destroyer-type-051c-luzhou-class-cina-tinggalkan-teknologi-rusia-demi-rudal-domestik/

2. **MINOR — CN_RADAR_JY27.range_vs_targets[1].range_km (YLC-6): min/max misused.**
   - min=3 is the radar's minimum coverage range, not a lower bound of source disagreement.
   - The 150 km figure is stated against a 2 m2 target at Pd 80%, not a generic "high-flying aircraft". The 180 km figure is the maximum instrumented range.
   - Correction: value 150 with no min, max 180 noted as the instrumented limit, and put "RCS 2 m2, Pd 0.8; minimum range 3 km" in the target and note fields.
   - Evidence: https://www.ausairpower.net/APA-PLA-IADS-Radars.html

3. **MINOR — CN_SONAR_SUB, towed-array component note: conflicting source not recorded.**
   - The note says no towed array is reported for the original Type 093.
   - The file's own cited Naval Technology Shang page lists "a towed array sonar for active search and attack". Wikipedia lists a towed array only for the 093A.
   - Correction: record the conflict (Naval Technology class page vs Wikipedia/CMSI) rather than asserting absence.
   - Evidence: https://www.naval-technology.com/projects/shang-class-nuclear-powered-attack-submarines-china/

4. **MINOR — CN_RADAR_J15 instrumented_range_km and range_vs_targets[0]: a lower bound stored as a point value.**
   - The source says "search >150km", a lower bound for the J-11B radar, applied to the J-15 by analogy.
   - Correction: keep 150, but state explicitly in the note that it is a floor (">150 km") rather than the instrumented maximum.
   - Evidence: https://chinese-military-aviation.blogspot.com/p/fighters-ii.html

5. **MINOR — CN_SONAR_SJG206.fitted_to (CN_DDG_052D, CN_DDG_052DL, CN_CG_055): assumption stored as a hard fit.**
   - Wikipedia gives the 052D an unnamed "towed array sonar", and Seaforces names only the SJG-311.
   - The note admits the SJG-206 destroyer fit is an assumption, but a simulation reading `fitted_to` will treat it as fact.
   - Correction: drop these from `fitted_to`, or flag them as assumed.
   - Evidence: https://en.wikipedia.org/wiki/Type_052D_destroyer

6. **MINOR — CN_SONAR_SJG311.fitted_to includes CN_FFG_054A without hull-range qualification.**
   - Only the 17th hull onwards carry the SJG-311 (Huanggang onward); the first 16 carry the SJG-206.
   - Correction: note the per-hull split in a machine-readable way, for example as separate 054A batch variants.
   - Evidence: https://en.wikipedia.org/wiki/Type_054A_frigate

7. **MINOR — CN_SONAR_MGK335, Sovremenny fit and designation.**
   - English Wikipedia describes the original Project 956 sonar as the "MG-335 hull-mounted array" of the MGK-355 Platina system, so "MGK-335" and "MGK-355" are being conflated.
   - The PLAN Sovremennys have since been modernised with Chinese systems, so the current sonar is unknown.
   - Correction: state "MG-335 (MGK-355 Platina family) as built; post-modernisation fit unknown".
   - Evidence: https://en.wikipedia.org/wiki/Sovremenny-class_destroyer

8. **MINOR — CN_SONAR_SJD9.fitted_to includes CN_CG_055.**
   - The file's own note says the SJD-9 label on the 055 is a roster assumption, and that a larger, newer bow array is plausible.
   - Correction: flag it as assumed, as in finding 5.
   - Evidence: https://en.wikipedia.org/wiki/Type_055_destroyer (cited in the file)

9. **MINOR — CN_RADAR_054B: X-band array has no datum or entry.**
   - Army Recognition names a second, H/LJQ-368 X-band AESA. The notes mention it, but there is no datum or separate entry, so the 054B's fire-control and missile-support channel is not modelled anywhere.
   - Correction: consider a roster entry, or at least a component record, for the H/LJQ-368.
   - Evidence: https://www.armyrecognition.com/archives/archives-naval-defense/naval-news-navy-2025/china-deploys-new-type-054b-frigate-luohe-in-yellow-sea-for-full-scale-combat-exercises

## Calibration

- The confidence labels are appropriate. Nothing is marked high.
- The medium labels on the 30N6 6/12 channel counts and the Z-18F sonobuoy count rest on two agreeing secondary sources, which is acceptable.
- The null-with-low/estimate convention is applied correctly to every unpublished figure.
- `estimate=false` on the 30N6 channel counts is defensible, because these are declared export-brochure figures.

## Resolution

Fix pass 2026-12-08. WebFetch worked; I re-opened the judge's evidence pages (Asia Times, Indomiliter, Air Power Australia PLA IADS radars, Naval Technology Shang, Wikipedia Sovremenny / Type 052D / Type 054A, Huitong fighters-ii, Army Recognition 054B). No earlier partial fix was found in the file. Validator: 0 errors, 0 warnings (13 entries, 49 datums).

1. **30N6 hull attribution: accepted.** Asia Times names no hull ("its legacy Type 051C"); Indomiliter names both Shenyang (115) and Shijiazhuang (116) as being rebuilt with HHQ-9B and a domestic AESA. I rewrote `status` and the modelling advice in `notes`: one unidentified hull has been seen refitted, both are reported to be under rebuild, and the radar should be treated as absent or unavailable on both hulls from late 2026 unless imagery shows otherwise.
2. **YLC-6 min/max: accepted.** Air Power Australia gives "3 ~ 150 km" at RCS 2 m2 and Pd 80%, and separately a 180 km maximum instrumented range against a high-flying aircraft. I removed `min`, kept value 150 and max 180, changed the target to "2 m2 RCS at Pd 0.8", and the note now says 3 km is the minimum coverage range and 180 km is the instrumented limit.
3. **Original Type 093 towed array: accepted.** I confirmed that Naval Technology lists "a towed array sonar for active search and attack". The towed-array component note now records the conflict with Wikipedia, which gives the towed array only for the 093A, and says a towed array on the original 093 is possible but unconfirmed.
4. **J-15 ">150 km": accepted.** Huitong says "search >150km". I kept the value at 150 and added to both notes that it is a floor (lower bound), not an instrumented maximum.
5. **SJG-206 on destroyers: accepted.** The Wikipedia 052D infobox gives only an unnamed "Towed array sonar", and SJG-206 does not appear on that page. I moved CN_DDG_052D, CN_DDG_052DL and CN_CG_055 from `fitted_to` to a new `fitted_to_assumed` list. I also added `fitted_to_qualifiers` for CN_FFG_054A (first 16 hulls only).
6. **SJG-311 054A hull split: accepted.** Wikipedia says ships "starting with the 17th unit (Huanggang)" have VDS and towed array. I added a machine-readable `fitted_to_qualifiers` record (CN_FFG_054A: 17th hull onward). For consistency with finding 5, I also moved CN_CG_055 to `fitted_to_assumed`, because the file's own note says the SJG-311 designation on the 055 is an assumption.
7. **MGK-335 / Sovremenny: accepted.** Wikipedia describes the Project 956 as-built fit as the MGK-355 Platina integrated sonar system with the MG-335 hull array (MGK-355TA on the 956EM). It also says the PLAN ships' midlife refit replaced their sensors with Chinese-made systems. The fitted_to_note now reads "MG-335 (MGK-355 Platina family) as built; post-modernisation fit unknown". I added the source record `wiki-sovremenny`. CN_DDG_SOVREMENNY stays in `fitted_to` as the as-built fit, and the note qualifies it.
8. **SJD-9 on the Type 055: accepted.** I moved CN_CG_055 to `fitted_to_assumed`.
9. **054B X-band array: accepted.** Army Recognition does say "an S-band dual-face rotating AESA radar and an H/LJQ-368 X-band AESA radar". I added a new entry, CN_RADAR_368. Its designation, band and technology are sourced; every performance datum is null with low confidence; the fire-control role is labelled as inference. The id was already used by the CN platform files (054B, and late-batch 052D) but no file defined it, so the cross-reference warnings for it are now resolved. **Follow-up:** CN_RADAR_368 still needs to be added to `roster.json`, which this pass was not allowed to touch.

Not changed: the unverified APA engagement-radar citation (0.02 m2 claim). That datum's value is already null with low confidence, so no figure depends on it.
