# Judge report: us/visual.3.json

Auditor: independent judge (second pass). Date: 2026-12-08.
File: `data/navaldb/us/visual.3.json`, 13 entries (EA-18G, F-35C, F-35B, E-2D, P-8A, MH-60R, MH-60S, MQ-4C, MQ-25, MQ-8C, CMV-22B, B-1B, B-52H), 44 datums.
Validator: `node scripts/navaldb-validate.mjs` reports 0 errors and 0 warnings (16 high, 14 medium, 14 low; 2 estimates; 2 null). All 28 platform ids and confusable ids resolve in `roster.json`.

Research limits: the shared WebSearch budget for this run was already used up when this audit started, so no search queries ran. All checks below come from WebFetch on pages I chose. These returned HTTP 403 and could not be checked: the Lockheed Martin F-35B/F-35C product-card PDFs; the navy.mil fact files for E-2, P-8A, MH-60R and MQ-25A; the af.mil B-1B fact sheet; and the FlightGlobal MQ-8C retirement article. Figures resting on those sources were cross-checked against other pages instead.

## Verdict

This is a careful, well-hedged visual file. Every dimension I could reach agrees with its source to the stated precision: EA-18G, F-35C (USNA), P-8A (Boeing card), MH-60R (Wikipedia and Naval Technology), MQ-4C, MQ-25, MQ-8C, V-22, B-1B and B-52H. The recognition prose checks out on the points that matter: the Growler's wingtip ALQ-218 pods and missing gun; NGJ-MB pods on the wings with ALQ-99 on the centreline; the P-8's raked tips, missing MAD boom and boom receptacle; the MH-60R's single starboard door, forward tail wheel and 25-tube port launcher; the MH-60S's UH-60L fuselage; the CMV-22B's sponson tanks; the B-1B's six external hardpoints, 24 internal JASSM/LRASM and LRASM-only status. Status claims are current: MQ-8C retired by the end of FY2026, MQ-25A not operational with its first production-representative flight on 25 Apr 2026, NGJ-MB first deployed by VAQ-133 in 2024. Confidence labels follow the SCHEMA rules: Wikipedia-only figures are kept at `low`, and disagreements are written as min/max. I found no critical errors. The main defect is that both F-35 heights are left null, although the `wiki-f35` page already cited in those entries gives them (4.48 m for the C, 4.36 m for the B). The other findings are small. One claim cites TWZ for something TWZ does not say (B-52 radar "in flight test since December 2025"). A B-52 length maximum has no source. The MQ-8C APKWS wording implies an armed capability that Wikipedia says was dropped. The B-1B hardpoint count should note that Wikipedia's own text says eight. The B-1B fleet size of 45 is available but was left unstated.

Score: 8.5 / 10.

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| EA-18G | length_m | 18.31 | 60 ft 1.25 in (18.31 m) | https://en.wikipedia.org/wiki/Boeing_EA-18G_Growler | agree |
| EA-18G | wingspan_m | 13.62 incl. pods | 44 ft 8.5 in (13.62 m) incl. wingtip pods | same | agree |
| EA-18G | height_m | 4.88 | 16 ft 0 in (4.88 m) | same | agree |
| EA-18G | hardpoints | 9 (6 wing, 3 fuselage) | 9 total: 6 under-wing, 3 under-fuselage | same | agree |
| EA-18G | M61 removed / USN fleet 153 | removed / 153 | gun "has been removed"; 153 USN in service | same | agree |
| EA-18G | NGJ-MB carriage, first deployment | wings, ALQ-99 centreline; VAQ-133 2024 | "midband pods are carried on the wings, and then the ALQ-99 are on centerline"; VAQ-133 2024 on Lincoln | https://www.twz.com/air/navy-growlers-next-generation-jamming-pod-went-to-war-on-its-first-cruise | agree |
| F-35C | length_m | 15.7 | 51.5 ft / 15.7 m | https://www.usna.edu/NavalAviation/FixedWingAircraft/F35C_Lightning_II.php | agree |
| F-35C | wingspan_m | 13.1 | 43 ft / 13.1 m | same | agree |
| F-35C | wing_area_m2 | 62.1 | 668 ft2 / 62.1 m2 | same | agree |
| F-35C | height_m | null | 14.7 ft (4.48 m) | https://en.wikipedia.org/wiki/Lockheed_Martin_F-35_Lightning_II (variant table) | **disagree (wrongly null)** |
| F-35B | length_m | 15.6 | 51.2 ft (15.6 m) | Wikipedia F-35 variant table | agree |
| F-35B | wingspan_m | 10.7 | 35 ft (10.7 m) | same | agree |
| F-35B | wing_area_m2 | 42.7 | 460 sq ft (42.74 m2) | same | agree |
| F-35B | height_m | null | 14.3 ft (4.36 m) | same | **disagree (wrongly null)** |
| F-35B/C | gun pod rounds; Luneburg reflectors | 220; four | 220 rounds; "can mount four Luneburg lens reflectors" | same | agree |
| F-35C | twin-wheel nose gear | yes | "a twin-wheel nose gear" | same | agree |
| E-2D | length_m | 17.6 (17.5-17.6) | 57 ft 8.75 in (17.596 m) Wiki; 17.54 m aerospaceweb | https://en.wikipedia.org/wiki/Grumman_E-2_Hawkeye ; https://aerospaceweb.org/aircraft/recon/e2 | agree |
| E-2D | wingspan_m | 24.56 | 80 ft 7 in (24.56 m) | same two | agree |
| E-2D | height_m | 5.58 | 18 ft 3.75 in (5.582 m); 5.58 m | same two | agree |
| E-2D | rotodome diameter | 7.3 | 24 ft (7.3 m) | Wikipedia E-2 | agree |
| E-2D | propeller | 8-blade NP2000 | "eight-bladed propeller (prop) system named NP2000" | Wikipedia E-2 | agree |
| E-2D | tail | four fins on dihedral tailplane | "four fins on a horizontal tail with significant dihedral" | aerospaceweb | agree |
| E-2D | refuelling probe on cockpit top; first delivery Sept 2019 | yes | "probe added on top of the cockpit"; first to VAW-120 9 Sept 2019 | https://www.twz.com/keeping-the-e-2d-advanced-hawkeye-on-top-into-the-2040s | agree |
| E-2D | fleet note | 70 E-2Ds (NG) | "With 70 E-2Ds currently supporting global operations" | https://www.northropgrumman.com/what-we-do/air/e-2d-advanced-hawkeye | agree |
| P-8A | length_m | 39.47 (39.47-39.50) | 129 ft 5 in (39.47 m) Wiki; 129.6 ft / 39.50 m Boeing | https://en.wikipedia.org/wiki/Boeing_P-8_Poseidon ; https://www.boeing.com/content/dam/boeing/v2/products/p-8-poseidon/pdf/P-8-Product-Card-one-sheet.pdf | agree |
| P-8A | wingspan_m | 37.64 | 123.6 ft / 37.64 m | Boeing card; Wikipedia | agree |
| P-8A | height_m | 12.83 | 42.1 ft / 12.83 m | Boeing card; Wikipedia | agree |
| P-8A | hardpoints | 11 (5 int + 6 ext) | 11 total, 6 external, 5 internal | Wikipedia P-8 | agree |
| P-8A | stores | 129 A-size sonobuoys, Harpoon, Mk 54 | "129 A-size sonobuoys / Harpoon / MK-54" | Boeing card | agree |
| P-8A | raked tips, 2 windows, no MAD on USN, boom receptacle, 187 built Jan 2026 | as file | all confirmed | Wikipedia P-8 | agree |
| MH-60R | length_m | 19.76 (19.5-19.76) | Wiki 64 ft 8 in (19.71 m); Naval Tech 19.5 m (Navy fact file 403) | https://en.wikipedia.org/wiki/Sikorsky_SH-60_Seahawk ; https://www.naval-technology.com/projects/mh-60r-seahawk-multi-mission-naval-helicopter/ | agree (range covers both) |
| MH-60R | rotor_diameter_m | 16.36 | 53 ft 8 in (16.36 m) | Wikipedia SH-60 | agree |
| MH-60R | height_m | 5.23 (5.18-5.23) | 5.23 m Wiki; 5.18 m Naval Tech | same two | agree |
| MH-60R | sonobuoy launcher; tail gear | 25 tubes, port side; 13 ft forward | 25-tube on left side; tail gear moved 13 ft forward | Wikipedia SH-60 | agree |
| MH-60R | Hellfire / gun | up to eight; .50 cal | "eight Hellfire anti-surface missiles"; ".50 calibre guns" | Naval Technology | agree |
| MH-60S | rotor_diameter_m; airframe; door guns | 16.36; UH-60L fuselage + SH-60 dynamics; M60D/M240D/GAU-17A | confirmed | Wikipedia SH-60 | agree |
| MQ-4C | length_m | 14.5 | 47 ft 7 in (14.5 m); ~14.5 m | https://en.wikipedia.org/wiki/Northrop_Grumman_MQ-4C_Triton ; https://www.naval-technology.com/projects/mq-4c-triton-bams-/ | agree |
| MQ-4C | wingspan_m | 39.9 | 130 ft 11 in (39.9 m); 39.9 m | same two | agree |
| MQ-4C | height_m | 4.7 (4.6-4.7) | 4.6 m Wiki; 4.7 m Naval Tech | same two | agree |
| MQ-4C | radar; first squadron | AN/ZPY-3 MFAS X-band AESA; VUP-19 | confirmed | Wikipedia MQ-4C | agree |
| MQ-25 | length_m | 15.5 | 51.0 ft (15.5 m) | https://en.wikipedia.org/wiki/Boeing_MQ-25_Stingray | agree |
| MQ-25 | wingspan_m | 22.9 (9.54 folded) | 75.0 ft (22.9 m); 31.3 ft (9.54 m) folded | same | agree |
| MQ-25 | height_m | 3.0 (4.79 folded) | 9.8 ft (3.0 m); 15.7 ft (4.79 m) folded | same | agree |
| MQ-25 | first MQ-25A flight | 25 Apr 2026 | "two-hour first flight on April 25" | https://www.boeing.com/features/2026/04/first-us-navy-mq-25a-stingray-completes-test-flight | agree |
| MQ-25 | LRIP contract; VUQ-11 | Sept 2026, Lot 1 deliveries 2029; 1 Apr 2026 | confirmed | Wikipedia MQ-25 | agree |
| MQ-8C | length_m | 10.6 | 34 ft 8 in (10.6 m) | https://en.wikipedia.org/wiki/Northrop_Grumman_MQ-8C_Fire_Scout | agree |
| MQ-8C | height_m | 3.3 | 10 ft 11 in (3.3 m) | same | agree |
| MQ-8C | rotor_diameter_m | 11.2 | 36 ft 7 in (11.2 m); note: baseline Bell 407 rotor is 35 ft (10.67 m) | same; https://en.wikipedia.org/wiki/Bell_407 | agree with cite (unexplained gap vs Bell 407) |
| MQ-8C | main rotor blades | 4 | Bell 407: four | Wikipedia Bell 407 | agree |
| MQ-8C | APKWS | "could carry 7-tube APKWS" | APKWS "put on hold ... and eventually discarded" | Wikipedia MQ-8C | **disagree (wording)** |
| MQ-8C | retirement | ops ended FY2024; sundown by end FY2026 | same | Wikipedia MQ-8C (FlightGlobal 403) | agree |
| CMV-22B | length_m | 17.48 | 57 ft 4 in (17.48 m) | https://en.wikipedia.org/wiki/Bell%E2%80%93Boeing_V-22_Osprey | agree |
| CMV-22B | wingspan_m / width | 13.97 / 25.78 | 45 ft 10 in (13.97 m); 84 ft 6.8 in (25.776 m) | same | agree |
| CMV-22B | height_m | 6.73 | 22 ft 1 in (6.73 m), nacelles vertical | same | agree |
| CMV-22B | rotor_diameter_m | 11.61, 3 blades | 2 x 38 ft 1 in (11.61 m), 3 blades | same | agree |
| CMV-22B | sponsons the only external difference; 1,150 nmi; 44 aircraft; first deployment 2021 Vinson | as file | confirmed | same; https://www.twz.com/31430/behold-the-first-image-of-a-navy-cmv-22-osprey-that-will-replace-the-c-2-greyhound | agree |
| B-1B | length_m | 44.5 | 146 ft | https://en.wikipedia.org/wiki/Rockwell_B-1_Lancer | agree |
| B-1B | wingspan_m | 41.8 (24.1 swept) | 137 ft; 79 ft swept | same | agree |
| B-1B | height_m | 10.4 | 34 ft | same | agree |
| B-1B | external_hardpoints | 6 | TWZ: six; Wiki spec table: 6; Wiki body text: "eight external hardpoints" | https://www.twz.com/air/b-1b-to-finally-get-new-external-pylons-drastically-expanding-missile-carriage-potential ; Wikipedia B-1 | agree, but undisclosed conflict |
| B-1B | sweep; bays; nose vanes; Sniper at chin hardpoint | 15-67.5 deg; 3 bays; vanes; chin | all confirmed (3 internal bays in Wiki spec) | Wikipedia B-1 | agree |
| B-1B | 24 JASSM/LRASM internal; only USAF LRASM carrier | yes | confirmed | TWZ pylons | agree |
| B-1B | LRASM Event Zero | June 2026, Dyess | 2 June 2026, Dyess | https://www.dvidshub.net/news/569378/dyess-airmen-validate-pre-flight-procedures-during-lrasm-event-zero | agree |
| B-1B | fleet size | "not fixed in sources opened (mid-40s)" | 45 as of July 2024 | Wikipedia B-1 | **completeness gap** |
| B-52H | length_m | 48.5 (48.5-49.05) | 159 ft 4 in (48.5 m) Wiki; 159.3 ft AFA. No source opened gives 49.05 m | https://en.wikipedia.org/wiki/Boeing_B-52_Stratofortress ; https://www.airandspaceforces.com/weapons/b-52/ | value agrees; max unsourced |
| B-52H | wingspan_m | 56.4 | 185 ft 0 in (56.4 m); 185 ft | same two | agree |
| B-52H | height_m | 12.4 | 40 ft 8 in (12.4 m); 40.7 ft | same two | agree |
| B-52H | fleet | 76 (2024) | 76 (Wiki 2024; AFA inventory 76) | same two | agree |
| B-52H | APQ-188 radar "in flight test since December 2025" | as file | TWZ: flight tests planned "in the next year"; Wikipedia: first APQ-188 B-52H arrived at San Antonio 30 Nov 2026, radar IOC 2027 | https://www.twz.com/air/this-is-what-the-b-52s-new-radar-looks-like ; Wikipedia B-52 | **unsupported** |

## Citation audit

| Source id | Claim checked | Result |
|---|---|---|
| wiki-ea18g | length, span, height, 9 hardpoints, station fit, gun removed, 153 in service, wing fences/tripper strips, VAQ-133 2024 | supported |
| twz-growler-ngj-first-cruise | ram-air power generator + AESAs at each end; wings vs centreline; VAQ-133 | supported |
| usna-f35c | 51.5 ft / 43 ft / 668 sq ft | supported (no height on page, as the file says) |
| wiki-f35 | 220 rounds, four Luneburg lenses, 35 ft B span, 460 sq ft | supported. The same table also gives heights, which the file says were not found |
| twz-f35c-mirror-coating | VFA-125, both vertical tails, upper-wing strips | supported |
| twz-f35b-bat-insignia | VMFA-242, 169623, black and yellow, monochromatic quotes | supported |
| wiki-e2 / aerospaceweb-e2 | dimensions, rotodome, NP2000, four fins with dihedral, probe delivery Sept 2019 | supported |
| twz-e2d-2040s | probe on top of the cockpit, all new E-2Ds have it, satcom/GPS | supported |
| ng-e2d | 70 E-2Ds | supported |
| boeing-p8-product-card | 39.50 m / 37.64 m / 12.83 m / 129 sonobuoys / Harpoon / Mk 54 | supported |
| wiki-p8 | 39.47 m, 11 hardpoints, raked tips, windows, MAD, boom, 187 built, APS-154 | supported |
| wiki-sh60 | 19.71 m, 5.23 m, 16.36 m, 25-tube launcher, 13 ft, doors, MH-60S lineage, MAD-XR 2020 | supported |
| navaltech-mh60r | 19.5 m, 5.18 m, eight Hellfire, .50 cal, MAD-XR in tail cone | supported (page names APS-147 only) |
| navaltech-mq4c / wiki-mq4c / ng-triton | dimensions, structure, MFAS, VUP-19, >50,000 ft, >24 h | supported |
| wiki-mq25 / boeing-mq25a-first-flight | dimensions, AE 3007N, 2 stations, LRIP, VUQ-11, 25 Apr 2026 | supported |
| wiki-mq8c | dimensions, 250-C47 engine, Osprey 30, HSC-21/23, retirement | mostly supported. **APKWS carriage not supported**: the page says it was discarded |
| wiki-v22 / twz-cmv22-first-image | dimensions, sponsons, 1,150 nmi, 44 aircraft, hi-viz scheme | supported |
| wiki-b1 / twz-b1b-pylons / dvids-b1b-lrasm-event-zero | dimensions, 6 hardpoints, 24 internal, LRASM-only, Event Zero June 2026 | supported (Wiki body also says eight hardpoints) |
| wiki-b52 / afa-b52 | dimensions, 76 aircraft | supported. **49.05 m max is not in either** |
| twz-b52-new-radar | radome "largely unchanged", off-colour seam, APQ-188 | supported. **"Flight test since December 2025" is not in the article** |
| tpub-am-tactical-paint | "two or three shades of gray or blue", lusterless polyurethane, insignia colours | supported |
| lm-f35c/b product cards, usn-factfile-e2/p8/mh60r/mq25, usaf-factsheet-b1b, flightglobal-mq8c-retirement | HTTP 403. Could not open | unverified, but every figure tied to them agrees with a second source I did open |

Sources audited: 26. Clear citation failures: 3 (twz-b52-new-radar on test status, wiki-mq8c on APKWS, wiki-b52/afa-b52 on the 49.05 m max).

## Calibration

- The Wikipedia-only datums (EA-18G, MQ-8C, CMV-22B dimensions, P-8 hardpoints) are correctly held at `low`.
- For F-35B `length_m`, the file gives `medium` with only the LM card cited. Wikipedia's variant table gives the same 51.2 ft, so adding `wiki-f35` would justify `high`, as the file already does for the F-35B span and wing area. Minor.
- The min/max ranges for E-2D length, MH-60R length and height, and MQ-4C height correctly show small source disagreements.
- The B-52 length range is padded with an unsourced figure (see findings).
- The B-1B `external_hardpoints` value is `medium`, which is fine, but the eight-versus-six conflict inside Wikipedia is not recorded.

## Findings

1. **major: F-35C and F-35B `height_m` wrongly null.** Both entries already cite `wiki-f35`, whose "Differences among variants" table gives F-35C 14.7 ft (4.48 m) and F-35B 14.3 ft (4.36 m). Fill them in as `low` (Wikipedia) or `medium`/`high` if the LM product cards, which also list height, can be opened. The `key_proportions` text "Height not found in a source opened" should change to match. https://en.wikipedia.org/wiki/Lockheed_Martin_F-35_Lightning_II
2. **minor: B-52H notes say the RMP/APQ-188 radar has been "in flight test since December 2025 (TWZ, search extracts)".** The cited TWZ article only says ground and flight tests are planned "in the next year". Wikipedia says the first APQ-188 B-52H arrived at Boeing San Antonio on 30 Nov 2026, with radar IOC planned for 2027. Remove the date or cite a page that states it. https://www.twz.com/air/this-is-what-the-b-52s-new-radar-looks-like ; https://en.wikipedia.org/wiki/Boeing_B-52_Stratofortress
3. **minor: B-52H `length_m` max 49.05 m ("160 ft 11 in") is not in either cited source.** Wikipedia gives 159 ft 4 in and AFA gives 159.3 ft. Drop the max or cite the page that gives 160 ft 11 in. https://www.airandspaceforces.com/weapons/b-52/
4. **minor: MQ-8C `weapons_layout` says it "could carry 7-tube APKWS rocket pods (Wikipedia, FlightGlobal)".** Wikipedia says APKWS integration was put on hold over ship-integration and magazine issues and was eventually discarded. Reword to "APKWS was planned but dropped; never armed in service." https://en.wikipedia.org/wiki/Northrop_Grumman_MQ-8C_Fire_Scout
5. **minor: B-1B `external_hardpoints` = 6 hides a conflict.** Wikipedia's spec table and TWZ say six, but Wikipedia's body text says the B-1B has "eight external hardpoints", six of which were reactivated in 2019. Add a note or min 6 / max 8. Six usable stations is the better simulation value. https://en.wikipedia.org/wiki/Rockwell_B-1_Lancer
6. **minor: B-1B fleet size left unstated** ("not fixed in sources opened"), although the cited `wiki-b1` gives 45 B-1Bs as of July 2024. https://en.wikipedia.org/wiki/Rockwell_B-1_Lancer
7. **minor: F-35B `length_m` is under-calibrated at `medium`.** Wikipedia agrees with the LM card (51.2 ft). Cite both and raise to `high`, matching the span and wing-area datums. https://en.wikipedia.org/wiki/Lockheed_Martin_F-35_Lightning_II
8. **minor (observation): MQ-8C `rotor_diameter_m` 11.2 m (Wikipedia) is larger than the 35 ft (10.67 m) rotor of the Bell 407** on which the file says it is built. This is not necessarily wrong, but the gap should be noted and the figure kept `low` until it is checked against the Northrop Grumman data sheet. https://en.wikipedia.org/wiki/Bell_407

No critical findings. No misidentified systems or nonexistent platforms. The confusable-with pairings are sensible and all ids resolve.

## Resolution

Fix pass 2026-12-08. No earlier fix had been applied to the file. All checks below used WebFetch and WebSearch on the pages named. After the changes, the validator reports 0 errors and 0 warnings.

1. **F-35C/F-35B `height_m` null: accepted.** The Wikipedia "Differences among variants" table gives F-35C 14.7 ft (4.48 m) and F-35B 14.3 ft (4.36 m). Both are now filled in at `low` and cite `wiki-f35` only, because the LM cards still return 403. The `key_proportions` text was updated to match.
2. **B-52H "flight test since December 2025": accepted.** TWZ, dated 11 Dec 2025, only says tests are planned "in the next year". The claim was removed. The note now gives Wikipedia's account: the first APQ-188 B-52H arrived at San Antonio on 30 Nov 2026, with radar IOC planned for 2027. The radar is treated as not yet fielded.
3. **B-52H length max 49.05 m unsourced: recorded as range.** The judge was right that the max had no cited source. However, MILAVIA's B-52 specs page (https://milavia.net/aircraft/b-52/b-52_specs.htm) states "length 49.05m (160 ft 11 in)", and aerospaceweb and Britannica search extracts give about 160.9 ft. The range 48.5-49.05 is kept with value 48.5 (Wikipedia, AFA) at `medium`. MILAVIA was added as source `milavia-b52-specs`, and the note explains the disagreement.
4. **MQ-8C APKWS wording: accepted.** `weapons_layout` now says the aircraft was unarmed in service. APKWS was planned for after 2016, but was put on hold over ship-integration and magazine-space problems and later discarded (Wikipedia).
5. **B-1B hardpoints 6 vs 8: recorded as range.** The value stays 6 (usable stations, per TWZ and the Wikipedia spec table), now with min 6 and max 8. The note quotes Wikipedia: the 2019 modification used "six of the eight external hardpoints".
6. **B-1B fleet size: accepted.** The notes now give 45 B-1Bs in service as of July 2024, and 45 as of 2025 (Wikipedia).
7. **F-35B `length_m` calibration: accepted.** The datum now cites `wiki-f35` (51.2 ft) alongside the LM card and is raised to `high`.
8. **MQ-8C rotor diameter vs Bell 407: recorded as range.** Naval Technology's MQ-8C page (https://www.naval-technology.com/?p=6949) gives a 10.7 m rotor, which matches the Bell 407's 35 ft 0 in (10.67 m) per Wikipedia's Bell 407 page. Wikipedia's MQ-8C page, citing NG, gives 36 ft 7 in (11.2 m). The value stays 11.2 at `low`, now with min 10.7 and max 11.2, and both are cited (new source `navaltech-mq8c`). The NG data sheet was not found. Naval Technology's 12.6 m length is noted on `length_m` as probably measured with rotors turning; it was not adopted.
