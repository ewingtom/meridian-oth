# Judge report: us/visual.2.json

Judge: independent audit, 2026-12-08. File: `data/navaldb/us/visual.2.json` (13 entries, 49 datums). Validator: 0 errors, 0 warnings.

Research notes: the WebSearch budget for this run was already used up when the audit started, so every check below was made by opening pages directly with WebFetch. Four kinds of cited page could not be opened. All navy.mil fact files returned HTTP 403, and so did news.usni.org and navalnews.com. Figures that rest only on those pages are marked "not verifiable" below. They are not marked wrong.

## Verdict

This is a careful, well-sourced visual file. Every dimension I could check against an independent source agrees with the file. That covers lengths, beams, displacements, flight and well decks, Super Hornet geometry, and the counts of hatches, tubes and launchers. The status claims also match the cited pages as read today:

- Germantown decommissioned 24 Sep 2026.
- Georgia inactivated 31 Jul 2026.
- Idaho (SSN-799) commissioned April 2026.
- Sojourner Truth (T-AO 210) entered service June 2026.
- Nomad was sold.
- The LUSV and MUSV programmes were merged into MASC.

The researcher was frank about what was inferred and what was observed. I found no critical errors. Five minor problems remain:

1. The modex rule (which side-number series belongs to which squadron) is stale, and the file's own reference photograph contradicts it.
2. Tons are mixed between long and metric in some of the displacement datums.
3. The Henry J. Kaiser active count comes from a stale Wikipedia table.
4. One min bound in the Columbia displacement datum is a conversion that no source states.
5. One Columbia figure is attributed to the wrong source.

Score: 9/10.

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| US_LSD_WHIDBEY | length_m | 185.6 (185.6-186) | Seaforces 185.6 m; FAS 610 ft LOA; Wiki 609 ft | https://www.seaforces.org/usnships/lsd/Whidbey-Island-class.htm ; https://man.fas.org/dod-101/sys/ship/lsd-41.htm | agree |
| US_LSD_WHIDBEY | beam_m | 26 | 84 ft (26 m) | https://man.fas.org/dod-101/sys/ship/lsd-41.htm | agree |
| US_LSD_WHIDBEY | displacement_full_t | 16,200 (15,939-16,400) | Seaforces 16,200; FAS 16,360 / 16,400 (LSD-49); Wiki 16,100 / 15,939 | Seaforces; FAS lsd-41, lsd-49; Wikipedia | agree |
| US_LSD_WHIDBEY | flight deck | 64.6 m x 25.3 m, two spots | 212 ft x 83 ft, two spots | https://man.fas.org/dod-101/sys/ship/lsd-41.htm | agree |
| US_LSD_WHIDBEY | well deck | 440 x 50 ft | 440 x 50 ft | FAS lsd-41 | agree |
| US_LSD_WHIDBEY | cranes | 60 t + 20 t kingposts, 15 t gantry | same | FAS lsd-41 | agree |
| US_LSD_WHIDBEY | LCAC | 4 (WI) / 2 (HF) | 4 (+1) / 2 | https://en.wikipedia.org/wiki/Harpers_Ferry-class_dock_landing_ship | agree |
| US_LSD_WHIDBEY | RAM/CIWS position swap between sub-classes | WI: RAM fwd, CIWS on bridge; HF: the reverse | Wiki: HF has Phalanx forward and RAM on the bridge, WI the reverse | Wikipedia Harpers Ferry class | agree |
| US_LSD_WHIDBEY | status | LSD-41, 42, 43 retired | 41 (2022), 42 (24 Sep 2026), 43 (2021); 5 WI ships active | https://en.wikipedia.org/wiki/Whidbey_Island-class_dock_landing_ship | agree |
| US_LSD_WHIDBEY | HF ballasted draught / height | 34-36 ft aft; 177 ft 2 in | same | https://man.fas.org/dod-101/sys/ship/lsd-49.htm | agree |
| US_TAKE_LEWISCLARK | length / beam / displacement | 210 m / 32.2 m / 41,000 t (max 45,149) | 210 m LOA, 32.2 m, 41,000 t at design draught; Wiki 45,149 | https://www.naval-technology.com/projects/lewisandclark/ ; https://en.wikipedia.org/wiki/Lewis_and_Clark-class_dry_cargo_ship | agree |
| US_TAKE_LEWISCLARK | cranes, RAS stations, aviation | four 5 t cranes; 3 dry + 1 liquid per side; hangar for two helicopters | same | Naval Technology | agree |
| US_TAKE_LEWISCLARK | ships active | 14 | 14, none retired | Wikipedia | agree |
| US_TAO_LEWIS | length | 227.4 (226.2-227.4) | Wiki 746 ft; NASSCO 742 ft | https://en.wikipedia.org/wiki/John_Lewis-class_replenishment_oiler ; https://nassco.com/products/government-new-construction/t-ao/ | agree |
| US_TAO_LEWIS | displacement | 49,850 | 49,850 full load | NASSCO; Wikipedia | agree |
| US_TAO_LEWIS | beam | 32.4 (low) | 106 ft 5 in, Wikipedia only (NASSCO silent) | Wikipedia | agree; "low" is justified |
| US_TAO_LEWIS | T-AO 205-210 in service; T-AO 206 renamed | yes | 205-210 in service, 210 on 9 Jun 2026; 206 renamed Oscar V. Peterson in Jun 2025 | Wikipedia | agree |
| US_TAO_LEWIS | Kaiser length / beam | 206.5 / 29.7 | 677 ft (206.3 m) / 97 ft 5 in (29.7 m) | https://en.wikipedia.org/wiki/Henry_J._Kaiser-class_replenishment_oiler | agree |
| US_TAO_LEWIS | Kaiser active count | 11 | Wiki table lists 11, but its infobox is dated "as of 1 March 2011" and the table is internally inconsistent (John Lenthall proposed for decommissioning in 2023) | Wikipedia Kaiser class | caution (see F3) |
| US_TAOE_SUPPLY | length / beam / displacement | 229.9 / 32.6 / 48,800 t | 754 ft (229.9 m) / 107 ft / 48,800 tons; Wiki gives 48,800 long tons (49,600 t) | https://man.fas.org/dod-101/sys/ship/aoe-6.htm ; https://en.wikipedia.org/wiki/Supply-class_fast_combat_support_ship | agree on the number; unit question (F2) |
| US_TAOE_SUPPLY | stations, booms, as-built armament | 6 stream stations, 5 of them fuelling; four 10 t booms; NSSM, 2 CIWS | same | FAS aoe-6 | agree |
| US_TAOE_SUPPLY | ships active | Supply and Arctic | Supply and Arctic active; Rainier and Bridge stricken | Wikipedia | agree |
| US_USV_LUSV | Sea Hunter length / displacement | 40 m / 142.3 t (to 145) | Wiki 132 ft (40 m), 145 t full; NavalTech 40 m, "weighs 140t" | https://en.wikipedia.org/wiki/Sea_Hunter ; https://www.naval-technology.com/projects/sea-hunter-asw-continuous-trail-unmanned-vessel-actuv/ | agree |
| US_USV_LUSV | Nomad sale / crew of six | sold for $2.11 M, 2024; six sailors | same | https://en.wikipedia.org/wiki/Ghost_Fleet_Overlord | agree |
| US_USV_LUSV | Mk 70 four-cell Mk 41 derivative; MASC merger | yes | CRS states both | https://www.everycrsreport.com/files/2026-01-16_R45757_244b87a4c78b29c91f357fd6281c36ddde542a98.html | agree |
| US_USV_LUSV | Mariner 194 ft, Vanguard 205 ft | 59.1 / 62.5 m | USNI page returned 403 | - | not verifiable |
| US_SSN_VIRGINIA | length / beam | 114.8 / 10.36 | 377 ft / 34 ft | https://www.naval-technology.com/projects/nssn/ ; https://en.wikipedia.org/wiki/Virginia-class_submarine | agree |
| US_SSN_VIRGINIA | displacement | 7,925 (7,300-7,925) | Wiki 7,900 t; NavalTech 7,300 t | same | agree |
| US_SSN_VIRGINIA | VPT on Block III+ | 2 tubes x 6 TLAM | 2 x 6 | Wikipedia | agree |
| US_SSN_VIRGINIA | masts | 2 photonics masts + snorkel, comms, satcom, radar, ESM | same list | Wikipedia; NavalTech (BVS-1, BLQ-10) | agree |
| US_SSN_VIRGINIA | boats in service | 26, to SSN-799 Idaho | Idaho commissioned 25 Apr 2026; Arkansas and Utah launched | Wikipedia | agree |
| US_SSN_VIRGINIA_V | length / displacement | 140.5 / 10,364 (10,200-10,364) | Wiki 460 ft / 10,200 t | Wikipedia | agree |
| US_SSN_VIRGINIA_V | VPM | 4 tubes x 7 = 28; 40 total; from SSN-803 | same; VPM boats redesignated SSGN (Aug 2026) | Wikipedia | agree |
| US_SSN_LA | length / beam / displacement | 109.73 / 10.06 / 6,927 | 360 ft (109.73 m) / 33 ft / 6,927 tons | https://man.fas.org/dod-101/sys/ship/ssn-688.htm ; https://en.wikipedia.org/wiki/Los_Angeles-class_submarine | agree (unit note, F2) |
| US_SSN_LA | 12-tube VLS from SSN 719; bow planes from SSN 751 | yes | same | FAS ssn-688; Wikipedia | agree |
| US_SSN_LA | boats in commission | Wiki 23 | 23 in commission, 18 active | Wikipedia | agree |
| US_SSN_SEAWOLF | length / beam / displacement | 107.6 / 12.2 / 9,138 | 353 ft / 40 ft / 9,137-9,138 | https://man.fas.org/dod-101/sys/ship/ssn-21.htm ; https://en.wikipedia.org/wiki/Seawolf-class_submarine | agree |
| US_SSN_SEAWOLF | SSN-23 length | 138.07 | 452.8 ft (138.0 m) | Wikipedia | agree |
| US_SSN_SEAWOLF | torpedo tubes, no VLS | 8 tubes, 26.5 in / 660 mm, 50 weapons | same | FAS; Wikipedia | agree |
| US_SSGN_OHIO | length / beam / displacement | 170.69 / 12.8 / 18,750 | 560 ft / 42 ft / 18,750 t submerged; FAS's 10.06 m beam conversion is indeed an error | https://man.fas.org/dod-101/sys/ship/ssgn-726.htm ; https://en.wikipedia.org/wiki/Ohio-class_submarine | agree |
| US_SSGN_OHIO | 22 x 7 = 154 TLAM; two lock-out tubes; Georgia inactivated 31 Jul 2026 | yes | same | Wikipedia | agree |
| US_SSBN_OHIO | seven-bladed propeller; 14 boats | yes | one shaft, seven-bladed screw; 14 SSBNs | Wikipedia | agree |
| US_SSBN_COLUMBIA | length / beam / displacement | 170.7 / 13.1 / 21,140 | 560 ft / 43 ft / 20,810 LT (21,140 t) | https://en.wikipedia.org/wiki/Columbia-class_submarine | agree |
| US_SSBN_COLUMBIA | 16 tubes, X-stern, pump-jet, sail planes, 2031 IOC | yes | same | Wikipedia | agree |
| US_FTR_FA18E | length / span / height | 18.31 / 13.62 / 4.88 | 18.31 / 13.62 (over missiles) / 4.88 | https://man.fas.org/dod-101/sys/ac/f-18.htm ; Wikipedia specifications; https://www.airforce-technology.com/projects/fa18/ (60 ft 1 in, 44 ft 8 in, 16 ft) | agree |
| US_FTR_FA18E | folded width | 9.32 | FAS 9.32 m; AFT 30 ft 7 in | FAS; AFT | agree |
| US_FTR_FA18E | hardpoints | 11 (2 tip, 6 wing, 3 fuselage) | same | Wikipedia; FAS; AFT | agree |
| US_FTR_FA18E | IRST21 in the nose of an FPU-13 centreline tank; CFTs dropped in 2021; canted pylons | yes | same | https://en.wikipedia.org/wiki/Boeing_F/A-18E/F_Super_Hornet | agree |
| US_FTR_FA18E | modex series | 1xx/2xx = Super Hornet, 3xx/4xx = "other" VFA | Wiki Modex says exactly this, but the rule is stale (see F1) | https://en.wikipedia.org/wiki/Modex ; https://en.wikipedia.org/wiki/Carrier_Air_Wing_Five | disagree (stale) |

## Citation audit

I opened 30 cited pages and checked each claim attributed to them:

| Source id | Claim checked | Result |
|---|---|---|
| fas-lsd41 | 610 ft LOA, 84 ft beam, 16,360 t, flight deck, well deck, cranes, radars, two CH-53E | supports |
| fas-lsd49 | 16,400 t, 177 ft 2 in height, ballasted draught, 2 LCAC | supports |
| seaforces-lsd41 | 185.6 m, 16,200 t, 64.6 m x 25.3 m deck, 2 RAM, 6 x .50 cal | supports |
| wiki-whidbey-island-class | 609 ft, 16,100 t, "1 or 2" RAM, decommissioning dates | supports |
| wiki-harpers-ferry-class | 185.8 m, 15,939 t, Phalanx/RAM position swap | supports |
| navaltech-take | 210 m, 199.55 m, 32.2 m, 41,000 t, cranes, CONREP stations, hangar, unarmed | supports |
| wiki-lewis-clark-class | 45,149 t, 32.3 m, radars, 14 active, MPF pair | supports |
| nassco-tao | 742 ft, 49,850 t | supports |
| wiki-john-lewis-class | 746 ft, 106 ft 5 in, armament reservation, 5 + 2 rigs, hull list, rename | supports |
| wiki-kaiser-class | 677 ft, SPS-59, double hulls, two Phalanx reserved, 11 active | supports, but the page's own status data is stale (F3) |
| wiki-supply-class | 48,800, two CH-46E or MH-60S, Supply and Arctic active | supports |
| fas-aoe6 | 754 ft, 107 ft, 48,800, stations, booms, as-built armament, three CH-46E | supports |
| wiki-ghost-fleet-overlord | Nomad sale, six sailors, "180 foot" citation | supports |
| wiki-sea-hunter | 132 ft, 135 / 145 t, removable pilot station | supports |
| navaltech-sea-hunter | 40 m | supports (also says 140 t, which the file does not mention) |
| twz-ghost-fleet-transfer | caption "The SM-6 launcher aboard Ranger"; September 2021 video | supports |
| twz-ghost-fleet-two-more | the caption is not on this page | the caption is on twz-ghost-fleet-transfer, which is also cited, so no harm |
| crs-r45757-2026 | MASC merger; Mk 70, four-cell, Mk 41-derived | supports (CRS hedges: "seems all but certain", per a press report) |
| wiki-virginia-class-submarine | VPT, VPM, SSN-803, 70 / 80 ft inconsistency, masts, tile loss, Idaho | supports |
| navaltech-nssn-virginia | 377 ft, 34 ft, 7,300 t, BVS-1 masts, BLQ-10, lock-out / mini-sub | supports |
| fas-dod101-ssn688 | 360 ft, 6,927 tons, VLS 719+, bow planes 751+, sphere at the bow, TB-16D / TB-23 | supports |
| wiki-los-angeles-class-submarine | 362 ft, 23 in commission, ASDS retired | supports |
| fas-dod101-ssn21 | 353 ft, 12.2 m, 9,137 t, 660 mm tubes, HY-100, pump-jet, ice-strengthened sail | supports |
| wiki-seawolf-class-submarine | 26.5 in tubes, 50 weapons, SSN-23 452.8 ft, 12,139 t | supports |
| fas-dod101-ssgn726 | 560 ft, beam printed as "42 feet (10.06 meters)", 18,750 | supports (and confirms the file's note on the conversion error) |
| wiki-ohio-class-submarine | seven-bladed screw, 154 TLAM, lock-out tubes, Georgia inactivated 31 Jul 2026 | supports |
| wiki-columbia-class | 560 x 43 ft, 20,810 LT (21,140 t), X-stern, sail planes, 2031 | supports |
| fas-f18 | 18.31 / 13.62 over missiles / 4.88 / 9.32 / 11 stations | supports |
| aft-fa18ef | 60 ft 1 in, 44 ft 8 in, 16 ft, 30 ft 7 in, 11 stations | supports |
| wiki-modex | 1xx/2xx Super Hornet; 3xx/4xx "remaining VFA" (the page says F/A-18C) | supports the wording, but the claim is stale (F1) |

Not verifiable (HTTP 403 to this judge): usn-factfile-attack-submarines-ssn, usn-factfile-ssgn, usn-factfile-ssbn, navy-factfile-take, navy-factfile-tao, navy-factfile-taoe, navy-factfile-musv, usni-mariner-2022, usni-nomad-2021, navalnews-vanguard-2024. The figures that rest on these pages also appear in other sources I could open, with three exceptions:

- the Mariner and Vanguard lengths (USNI only);
- the Sea Hunter 142.3 t figure (fact file only);
- the Los Angeles "22 boats" count from the fact file.

No citation failed: none of the pages I opened contradicted the figure attributed to it.

## Findings

- **F1 (minor): US_FTR_FA18E paint.pennant_style uses a stale modex rule.** The file says the 1xx and 2xx series are Super Hornet squadrons and 3xx and 4xx are "the other strike-fighter squadrons". Wikipedia Modex does say this, but it assumes 3xx and 4xx are F/A-18C Hornet squadrons, and the Navy no longer deploys F/A-18C squadrons on carriers. Today CVW-5 flies three Super Hornet squadrons (VFA-27, -102, -195) plus VFA-147 on the F-35C (https://en.wikipedia.org/wiki/Carrier_Air_Wing_Five). The file's own reference photograph shows a Super Hornet numbered "402" from Ronald Reagan, which contradicts the rule. Fix: say that 1xx-4xx are the air wing's four strike-fighter squadrons (Super Hornet or F-35C, depending on the wing), and treat the Wikipedia wording as legacy.
- **F2 (minor): long tons and metric tonnes are mixed in some datums with unit "t".**
  - US_TAOE_SUPPLY displacement is 48,800 with unit t, but Wikipedia gives 48,800 long tons = 49,600 t (https://en.wikipedia.org/wiki/Supply-class_fast_combat_support_ship). Add max 49,600 or a note.
  - US_SSN_LA displacement 6,927: Wikipedia treats this as tonnes (6,818 LT), while FAS prints "6,927 tons (6,210 metric tons)" (https://man.fas.org/dod-101/sys/ship/ssn-688.htm). The unit is ambiguous by about 1.5%. Add a note.
- **F3 (minor): US_TAO_LEWIS notes say "11 Kaiser-class ships still active".** This comes from a Wikipedia table whose infobox count is dated 1 March 2011. The same table marks John Lenthall as proposed for decommissioning in 2023 (https://en.wikipedia.org/wiki/Henry_J._Kaiser-class_replenishment_oiler). The 2026 Kaiser count should be treated as unverified. Say so, or check it against a current MSC source.
- **F4 (minor): the US_SSBN_COLUMBIA displacement datum has min 21,130.** No source states that figure; it is the researcher's own conversion of the fact file's 20,800 long tons. Also, the hull text attributes "20,810 long tons" to the fact file, but the datum note says the fact file gives 20,800 and Wikipedia gives 20,810 (https://en.wikipedia.org/wiki/Columbia-class_submarine). Make the attribution consistent and note that min is a conversion.
- **F5 (minor): US_FTR_FA18E folded_width_m is labelled "medium".** Two independent sources (FAS 9.32 m; Airforce Technology 30 ft 7 in = 9.32 m) agree, so under SCHEMA rules it qualifies for "high". The label is conservative, not wrong.
- **F6 (minor, wording): US_SSN_VIRGINIA notes say "eight Block III and Block IV boats up to Idaho".** This reads as if Block III and Block IV together number eight. The arithmetic for 26 boats is 4 (Block I) + 6 (Block II) + 8 (Block III, SSN-784 to 791) + 8 (Block IV, SSN-792 to 799) (https://en.wikipedia.org/wiki/Virginia-class_submarine). Reword.

## Resolution

Fix pass, 2026-12-08. None of the findings had been dealt with when this pass began. Research used WebSearch and WebFetch. The navy.mil pages still return HTTP 403.

- **F1: accepted.** Opened Wikipedia Modex. It says 1xx/2xx go to Super Hornet squadrons and 3xx/4xx to the "remaining two VFA squadrons" flying the F/A-18C. Opened Wikipedia Carrier Air Wing Five. It lists VFA-27, VFA-102 and VFA-195 on the Super Hornet and VFA-147 on the F-35C, with no F/A-18C. Rewrote `paint.pennant_style`:
  - 1xx-4xx are the wing's four VFA squadrons, which fly the Super Hornet or the F-35C depending on the wing;
  - 5xx is the VAQ squadron; 6xx is the VAW squadron and the helicopters; x00 is the air wing commander's aircraft;
  - the Wikipedia F/A-18C wording is flagged as legacy, and the photograph of Super Hornet 402 is cited.
  Added source `wiki-cvw5`.
- **F2: accepted.**
  - US_TAOE_SUPPLY `displacement_full_t`: Wikipedia's infobox confirms "48,800 long tons (49,600 t)". Recorded as a range: value 48,800, min 48,800, max 49,600. Confidence lowered from high to medium. The note explains the long-ton versus metric ambiguity.
  - US_SSN_LA `displacement_submerged_t`: FAS confirms "6,927 tons (6210 metric tons)". Value kept. Added a note that the unit is ambiguous by about 1.5% and that FAS's own conversion is inconsistent.
- **F3: accepted.** The Wikipedia Kaiser page's infobox is still dated "as of 1 March 2011", and its table still shows John Lenthall as "proposed decommission 2023". Military Times (29 Apr 2026) and Marine Insight both list three Kaiser-class oilers leaving service in FY2026: Big Horn inactive 31 Mar 2026, and Pecos and John Ericsson on 31 Jul 2026. Rewrote the US_TAO_LEWIS notes to say:
  - the count of 11 is stale;
  - the three 2026 departures are listed;
  - the current count is unverified, probably about 10 or fewer.
  One search snippet claimed "ten" remain, but no page I opened stated a count, so no number is recorded. Added sources `militarytimes-fy26-inactivations` and `marineinsight-fy26-inactivations`.
- **F4: accepted.** Wikipedia gives "20,810 long tons (21,140 t)" and cites USNI 2012. Removed min 21,130 (and the matching max), because 21,130 was the researcher's own conversion and no source states it. The datum note now gives the 20,800 LT fact-file figure and its roughly 21,130 t conversion, labelled as a conversion. The hull text now attributes 20,810 LT to Wikipedia and 20,800 LT to the fact file. Confidence stays at medium, because the fact file could not be re-opened.
- **F5: accepted.** Two independent sources agree on `folded_width_m` (FAS 9.32 m; Airforce Technology 30 ft 7 in), so confidence is raised from medium to high.
- **F6: accepted.** Opened Wikipedia Virginia class. It gives Block III as SSN-784 to 791 (8 boats) and Block IV commissioned as SSN-792 to 799 (8 boats, Idaho on 25 Apr 2026). The US_SSN_VIRGINIA notes now read "eight Block III (SSN-784 to 791) and eight Block IV (SSN-792 to 799, up to Idaho)".

Validator after the fixes: 0 errors, 0 warnings.
