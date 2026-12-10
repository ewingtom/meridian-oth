# Judge report — us/platforms.submarines.2.json

Audited: 2026-12-04. File contains one entry: `US_SSBN_COLUMBIA` (19 datums: 9 high / 3 medium / 7 low; 6 null).
Validator (`node scripts/navaldb-validate.mjs`): **0 errors, 0 warnings**.

## Verdict

This is a careful, well-calibrated entry and I found **no critical errors**. Every simulation-critical figure that can be checked against a primary document checks out: 16 SLBM tubes (87 in), 560 ft x 43 ft, 20,800-20,815 long tons submerged, 36.9 ft draft, 155 accommodation, 12 boats planned, 0 in service, 7 under contract after the 29 July 2026 Build II award, lead boat still targeted for 2028 delivery as of 12 November 2026. The sensor fit (LAB, LCCA, LVA, AN/WSQ-9, two towed arrays, AN/BLQ-10, two imaging masts) matches the Navy PB2025 P-40/P-35 exhibit almost word for word. The one finding I rate **major** is a modelling/calibration problem rather than a wrong number: the official "20+ knots" floor is stored as the best-value maximum speed (20 kn, `estimate:false`, medium) while the sibling `US_SSBN_OHIO` entry stores 25 kn for the same official wording, so a simulation would make Columbia 20 percent slower than the boat it replaces purely as an artefact. The rest are minor: two cited pages that neither the researcher nor I could open (Navy fact file, one USNI article), the P-40 being cited for a tube count it does not state, a conflated photonics-mast description, an over-hedged sonar note, a stale "nothing after October 2026" remark, an un-recorded public basing fact, and a few loose numbers in the prose notes.

**Method limitation (must be read with the results):** the WebSearch tool was unavailable for this task (the shared per-turn search budget was already exhausted on the first call). WebFetch worked. All independent re-derivation was therefore done by opening pages directly: the two primary PDFs in full text (CRS R41129 v282 and the Navy PB2025 P-40 exhibit, both extracted with pdftotext and read), the FAS/Bulletin Nuclear Notebook 2026, Breaking Defense's Columbia tag index and the articles it lists (through 12 November 2026), Defense News / Navy Times, Wikipedia class and hull pages, and every cited URL that would open. I could not run fresh searches for late-2026 news beyond what those indexes exposed, and could not open navy.mil, news.usni.org, congress.gov product page, navalnews.com, gdeb.com, nvr.navy.mil or leonardodrs.com (403 / certificate errors).

## Independent figure check

| # | Field | File value | My value | Source I used | Result |
|---|---|---|---|---|---|
| 1 | status.in_service | 0 | 0 — on 12 Nov 2026 the Navy was still working toward a 2028 delivery | https://breakingdefense.com/2026/11/delivering-first-columbia-class-sub-in-2028-is-absolutely-achievable-sub-czar-says/ | agree |
| 2 | status.building_or_planned | 12 | 12 (FY2021, FY2024, then FY2026-FY2035) | https://www.congress.gov/crs_external_products/R/PDF/R41129/R41129.282.pdf ; https://thebulletin.org/premium/2026-03/united-states-nuclear-weapons-2026/ | agree |
| 3 | note: 7 under contract, USD 29.5 bn Build II, SSBN 828-832, 29 Jul 2026 | as stated | USD 29.5 bn, "five Build II ... SSBNs 828-832", "seven Columbia-class submarines under contract" | https://www.janes.com/defence-intelligence-insights/defence-news/industry/us-navy-awards-contract-modifications-for-submarine-construction-worth-up-to-usd766-billion ; https://www.defensenews.com/naval/2026/07/30/navy-awards-766-billion-for-virginia-columbia-class-submarines/ | agree |
| 4 | dimensions.length_m | 170.7 | 560 ft = 170.7 m | P-40 (https://gemini-custom-report.s3.amazonaws.com/2025/PROC_NAVY_1045.pdf), CRS R41129 | agree |
| 5 | dimensions.beam_m | 13.1 | 43 ft = 13.1 m | P-40, CRS R41129 | agree |
| 6 | dimensions.draft_m | 11.25 | 36.9 ft = 11.25 m (single official source) | P-40 | agree |
| 7 | dimensions.displacement_full_t | 21,140 (21,134-21,149) | P-40 "20,800 TONS"; CRS "20,815 tons (as of August 2014)"; Wikipedia "20,810 long tons (21,140 t)" | P-40; CRS; https://en.wikipedia.org/wiki/Columbia-class_submarine | agree (see F12 on units) |
| 8 | performance.max_speed_kn | 20 (min 20), medium, estimate false | Only "more than 20 knots" / "20+ knots" is published; no maximum exists in public | https://www.naval-technology.com/projects/columbia-class-ballistic-missile-submarines/ ; https://www.armyrecognition.com/military-products/navy/submarines/cruise-missile-submarines/columbia-class-submarine-ssbn | number matches the floor; **treatment disagreed** (F1) |
| 9 | performance.submerged_speed_kn | 20 (min 20) | same as 8 | same | **treatment disagreed** (F1) |
| 10 | performance.test_depth_m | 244 (min 244), low, estimate | "operate at a depth of 800ft" | https://www.naval-technology.com/projects/columbia-class-ballistic-missile-submarines/ | agree (floor, correctly labelled low) |
| 11 | torpedo_tubes.count | 4, low | "4 x 21 inches (533 mm) torpedo tubes" on Seaforces only. P-40 lists "Torpedo Tubes" with no number; CRS says only "horizontal torpedo tubes in the bow"; Wikipedia gives no count. Ohio class has 4. | https://www.seaforces.org/usnships/ssbn/Columbia-class.htm ; https://en.wikipedia.org/wiki/Ohio-class_submarine | not independently confirmable; label low is right (F2) |
| 12 | crew | 155 | "accommodations for 155 personnel" (CRS fn., programme manager 2012); "155 personnel ... 15 officers and 140 enlisted" | CRS R41129; Army Recognition class page | agree |
| 13 | armament Trident rounds | 16 | "16 SLBM tubes, as opposed to 24 SLBM tubes (of which 20 are currently used)"; "16 missile tubes rather than its predecessor's 20" | CRS R41129; Bulletin Nuclear Notebook 2026 | agree |
| 14 | vls.cells / 87-inch tubes | 16, 87 in | "16, 87-inch diameter missile tubes" | CRS R41129 | agree |
| 15 | Trident note: 8 RVs (bus 12), W76 100 kt / W88 475 kt, 12,000 km; ~4,000 nm per CRS | as stated | identical | https://missilethreat.csis.org/missile/trident/ ; CRS Table A-1 | agree |
| 16 | sensors: two towed arrays, TB-29 / TB-34 | 2 | "two (2) tactical towed arrays"; contract remark "L-3: TB-34,TB-29" | P-40 sonar P-35 | agree (and better sourced than the file says, F6) |
| 17 | sensors: AN/BLQ-10, Type 20/24 antenna electronics | as stated | "AN/BLQ-10 signal processing, display and control system and TYPE 20/24 antenna below deck processing electronics" | P-40 EW P-35 | agree |
| 18 | sensors: 2 imaging masts, "L3Harris Type 20 ... one 20A, one 20B" | as stated | Two imaging masts confirmed. But P-40: SSBN-826 (FY21) = "quantity 2 Low Profile Photonics Mast"; SSBN-827 (FY24) = "quantity 1 Type 20A and quantity 1 Type 20B"; contractor "L3-KEO" | P-40 Photonics P-35 | count agrees; **description conflated** (F5) |
| 19 | sensors: LAB, LCCA, LVA, HF sail array, acoustic intercept, AN/WSQ-9, TSMS | as stated | identical wording in the exhibit | P-40 sonar P-35 | agree |
| 20 | lead boat 65-66 % complete Feb 2026 | as stated | "about 65, 66 percent complete" (RAdm Weeks, WEST 2026) | https://breakingdefense.com/2026/02/columbia-class-submarines-see-construction-ramp-up-navy-official-says/ | agree |
| 21 | delivery chain: Oct 2027 contract date; Nov 2024 breach; Oct 2028 plan; Mar 2029 risk; 17-month delay | as stated | identical | CRS R41129 (GAO June 2025 quotation); P-40 (Oct 2027) | agree |
| 22 | Wisconsin ~35 %, objective Apr 2030; Groton ~10 %, objective Aug 2031 | as stated | 35 % (BD); Apr 2030 and Aug 2031 (P-40 P-27); 10 % (Army Recognition) | BD Feb 2026; P-40; https://www.armyrecognition.com/news/navy-news/2026/u-s-navy-to-receive-first-columbia-class-nuclear-submarine-in-2028 | agree |
| 23 | keel dates 4 Jun 2022 / 27 Aug 2025; rename 3 Jun 2022 | as stated | identical | https://en.wikipedia.org/wiki/USS_District_of_Columbia ; https://en.wikipedia.org/wiki/USS_Wisconsin_(SSBN-827) ; CRS | agree |
| 24 | first deterrent patrol "FY2030 (late 2030 or 2031)" | as stated | CRS "late 2030 or 2031"; Bulletin 2026 "2031"; Army Recognition class page "FY2031"; Army Recognition news "Fiscal Year 2030" | CRS; Bulletin; Army Recognition | sources split; file wording internally inconsistent (F9) |
| 25 | 42-year life, 124 deterrent patrols | as stated | "124 deterrent patrols during its service life of 42 years" | Naval Technology; Wikipedia class page | agree |
| 26 | costs: USD 126-130 bn; lead boat 16.1 bn (Navy) / 18.1 bn (CBO) | as stated | USD 126.4 bn then-year (FY2025 budget); 16.1 bn; CBO 18.1 bn; Bulletin "nearly $130 billion" | CRS R41129; Bulletin | agree |
| 27 | EB about 80 % / NNS about 20 % | as stated | Navy estimate "77%-78%" / "22%-23%" (CRS); "20%" (Naval Technology) | CRS R41129 | approximately agree (F13) |
| 28 | Ohio force: 14 boats, first end-of-life 2027, 13 in FY2027-29, 12 thereafter; up to 5 extensions | as stated | identical | CRS R41129 | agree |
| 29 | UK Dreadnought 12 tubes | as stated | 12 tubes, 8 used | CRS R41129 | agree |
| 30 | propulsion: S1B, electric drive, Leonardo DRS motor, pump-jet, X-stern, sail planes | as stated | S1B, "Turbo-electric drive, pump-jet"; Leonardo DRS "main propulsion motor"; X-stern; "Sail-mounted dive planes"; permanent-magnet motor (Army Recognition) | Wikipedia class page; Army Recognition news | agree |
| 31 | status.fleets "basing ... not confirmed" | none | "The first Columbia-class SSBN will be homeported in Kings Bay." | https://thebulletin.org/premium/2026-03/united-states-nuclear-weapons-2026/ | **incomplete** (F7) |
| 32 | D5LE2 from ninth hull | as stated | "enter service on the ninth Columbia-class SSBN beginning in FY 2039" | Bulletin 2026 | agree |
| 33 | TWZ "almost 23,310 tons" = short tons | as stated | article says exactly that; 20,810 LT x 1.12 = 23,307 short tons | https://www.twz.com/37441/navys-next-attack-submarine-will-be-wider-and-based-on-the-new-columbia-class-missile-boats | agree |
| 34 | notes: lead boat slipped "12-18 months" | 12-18 | GAO Sept 2024: "12 to 16 months"; CRS/FY2026 budget: 17 months | https://www.gao.gov/products/GAO-24-107732 ; CRS | loosely agree (F13) |

34 figures checked; 26 confirmed outright; 8 partial / not confirmable / disagreed on treatment (rows 8, 9, 11, 18, 24, 27, 31, 34). None is a wrong simulation-critical number.

## Citation audit

| Source id | Datum(s) it is cited for | Opened? | Does the page state it? |
|---|---|---|---|
| crs-r41129-2025 | length, beam, displacement, crew, rounds, vls.cells, planned count | yes (full text) | **Yes.** 560 ft, 43 ft, 20,815 tons, 16 tubes/87 in, 12 boats, "accommodations for 155" (footnote quoting the 2012 programme manager). Title, version 282 and date 25 Sep 2025 correct. Does not give the 15/140 split (Army Recognition does). |
| usn-pb2025-scn-li1045 | length, beam, draft, displacement, planned count, rounds, vls.cells | yes (full text) | **Yes** for 560 ft / 43 ft / 20,800 tons / 36.9 ft and for hulls SSBN 826-837. **No for 16 tubes** — the exhibit lists only "Ballistic Missile Tubes" with no number (F3). |
| usn-factfile-ssbn | max speed, submerged speed, crew, rounds | **no — HTTP 403** (same for me) | **Not verifiable.** The researcher's own source note admits the page body was never read (F4). |
| navaltech-columbia | length, beam, speed, depth, rounds, vls.cells | yes | **Yes.** 170.7 m, 13.1 m diameter, "more than 20 knots", "800ft", 16 tubes; dated 23 June 2023. |
| armyrecognition-columbia-class-2026 | in service, displacement, speed, crew | yes | **Yes.** 20,810 LT (21,140 t), 20+ kn, 155 (15 + 140), no boat in service; dated 6 Oct 2026. |
| seaforces-columbia | torpedo tubes, displacement, speed | yes | **Yes.** "4 x 21 inches (533 mm) torpedo tubes". |
| wiki-columbia-class | displacement | yes | **Yes.** 20,810 long tons (21,140 t). |
| breakingdefense-columbia-rampup-2026 | in-service note (65-66 %) | yes | **Yes.** Does not contain the pressure-hull / float-off dates (those are in the Army Recognition news item, which is correctly listed in the entry sources). |
| armyrecognition-columbia-2028-delivery-2026 | status note | yes | **Yes.** Pressure hull by end 2026, water entry 2027, 10 % Groton, FY2030 patrol. |
| janes-766b-award-2026 | planned-count note | yes | **Yes.** USD 29.5 bn, SSBNs 828-832, 29 July. |
| militarytimes-766b-award-2026 | planned-count note | yes | **Yes** for USD 29.5 bn / five boats / seven under contract. URL is a `?p=` shortlink rather than the canonical article URL. |
| csis-mt-trident | rounds note | yes | **Yes.** |
| twz-ssnx-columbia-2020 | displacement note | yes | **Yes.** |
| gao-24-107732 | notes | yes | **Yes** for title/date and the 2030 availability risk; GAO's figure is 12-16 months, not 12-18. |
| usni-columbia-2028-delivery-2026 | status note | **no — HTTP 403** | **Not verifiable** (F4). |
| wiki-uss-district-of-columbia / wiki-uss-wisconsin-ssbn827 | keel dates | yes | **Yes.** |

16 citations audited; 13 fully support what they are cited for; 3 fail or partly fail (P-40 for the tube count; Navy fact file and USNI article unopenable and admittedly never read).

## Calibration audit

- `high` labels (in_service, planned, length, beam, displacement, crew, rounds, vls.cells): all deserved — official figure plus at least one independent source.
- `draft_m` medium on a single official exhibit: correct.
- `test_depth_m` low / estimate true / floor: correct.
- `torpedo_tubes.count` low on a single reliability-C source: label correct, but `estimate` should be `true` (F2).
- `max_speed_kn` / `submerged_speed_kn`: mis-calibrated as a best value (F1).
- `range_nm`: `value:null` with `confidence:"high"`, `estimate:false` — contradicts the schema's missing-datum convention (F11).
- Nulls (surfaced speed, cruise speed, endurance, weapons capacity, torpedo rounds): correctly nulled; I found no reliable public figure for any of them.

## Findings

### Critical
None.

### Major

**F1 — performance.max_speed_kn and submerged_speed_kn: an official floor is stored as the best-value maximum.**
The only published figure is "more than 20 knots" / "20+ knots" (Naval Technology, Army Recognition, Seaforces; the Navy fact file reportedly the same). The file stores `value: 20`, `estimate: false`, `confidence: medium`. The note is honest that this is a floor, but the simulation reads `value`. The sibling entry `US_SSBN_OHIO` in `platforms.submarines.1.json` treats the identical official wording as `value: 25, min: 20, max: 25, estimate: true`, so the database makes Columbia 5 kn (20 %) slower than Ohio with no evidential basis. Correction: either `value: null` with `min: 20` and a note, or mark `estimate: true`, `confidence: low` and align treatment with the Ohio entry; in any case do not leave `estimate: false`. Evidence: https://www.naval-technology.com/projects/columbia-class-ballistic-missile-submarines/ ("more than 20 knots"); https://en.wikipedia.org/wiki/Ohio-class_submarine ("20 knots submerged (official); 25 knots submerged (reported)").

### Minor

**F2 — torpedo_tubes.count = 4 is an inference, but `estimate` is false.** Only Seaforces (reliability C) states four; the P-40 lists "Torpedo Tubes" with no number, CRS says only that SSBNs have bow tubes, Wikipedia gives no number. Low confidence is right; set `estimate: true`. I could not find a better source without search. Evidence: https://www.seaforces.org/usnships/ssbn/Columbia-class.htm ; https://gemini-custom-report.s3.amazonaws.com/2025/PROC_NAVY_1045.pdf

**F3 — P-40 cited for a figure it does not contain.** `usn-pb2025-scn-li1045` is listed as a source for `armament[0].rounds` (16) and `vls.cells` (16). The exhibit's armament block reads only "Torpedo Tubes / Ballistic Missile Tubes"; the number 16 does not appear. The figure is right (CRS, Naval Technology) — remove the P-40 from those two source lists. Evidence: https://gemini-custom-report.s3.amazonaws.com/2025/PROC_NAVY_1045.pdf

**F4 — two cited pages were never opened.** `usn-factfile-ssbn` (cited on max speed, submerged speed, crew, rounds) and `usni-columbia-2028-delivery-2026` both return HTTP 403; the source notes admit the content came from search-engine extracts. SCHEMA requires sources "that actually state this figure". Every affected datum has another source that does state it, so the values stand, but these two should be dropped from datum-level source lists or the datums should not lean on them for `high`. The parenthetical "search-result reports of the FY2027 budget still list March 2029" in `status.note` has no source at all and should be removed or sourced. Evidence: https://www.navy.mil/Resources/Fact-Files/Display-FactFiles/Article/2169580/fleet-ballistic-missile-submarines-ssbn/ (403)

**F5 — photonics-mast description conflates two shipsets.** The file says "L3Harris Type 20 low-profile photonics masts (one Type 20A, one Type 20B)". The P-40 says the FY21 shipset (SSBN-826) is "quantity 2 Low Profile Photonics Mast" and the FY24 shipset (SSBN-827) is "quantity 1 Type 20A and quantity 1 Type 20B", on contracts with "LM" and "L3-KEO". Correction: lead boat = 2 x Low Profile Photonics Mast; SSBN-827 onward = Type 20A + Type 20B; maker L3 KEO (L3Harris). Count of 2 is correct. Evidence: https://gemini-custom-report.s3.amazonaws.com/2025/PROC_NAVY_1045.pdf

**F6 — sonar note is over-hedged against its own source.** The note says the AN/BQQ-10 designation "is not stated in the sources opened" and attributes TB-29/TB-34 only to Army Recognition. The cited P-40 sonar exhibit names the contracts explicitly: "Lockheed Martin: A-RCI, TSMS, AI&R, LWLCCA ... NSMA: WSQ-9 ... L-3: TB-34,TB-29". A-RCI is the AN/BQQ-10 processing programme, so the `US_SONAR_BQQ10` and `US_SONAR_TB29` mappings are supported by the primary source. Reword. Evidence: same P-40 PDF.

**F7 — basing: a public statement exists.** `status.fleets` says the basing split "was not confirmed". The FAS Nuclear Notebook (Bulletin of the Atomic Scientists, 12 March 2026) states: "The first Columbia-class SSBN will be homeported in Kings Bay." Add it. Evidence: https://thebulletin.org/premium/2026-03/united-states-nuclear-weapons-2026/

**F8 — stale-status remark.** `status.note` ends "No status reporting later than about October 2026 was found". Breaking Defense, 12 November 2026: VAdm Rob Gaucher at the Naval Submarine League symposium said a 2028 delivery "is absolutely achievable" but "does remain a heavy lift"; in April 2026 he said the Navy would not force 2028 at the expense of the class cadence. Nothing changes numerically (still 0 in service, 2028 target), but the note should cite this and drop the October remark. Also, the CRS citation is version 282 of 25 September 2025, 14 months old; I could not open the congress.gov product page (403) to check for a later version. Evidence: https://breakingdefense.com/2026/11/delivering-first-columbia-class-sub-in-2028-is-absolutely-achievable-sub-czar-says/ ; https://breakingdefense.com/2026/04/delivering-first-columbia-class-sub-in-2028-will-prove-wicked-heavy-lift-sub-czar/

**F9 — first-patrol date is internally inconsistent.** The file writes "FY2030 ('late 2030 or 2031' per CRS)" and, in notes, "FY2030 (late 2030 or 2031)". FY2030 ends 30 September 2030, so the two are not the same. Sources: CRS "late 2030 or 2031"; FAS 2026 "2031"; Army Recognition class page "FY2031"; Army Recognition news "Fiscal Year 2030". Correction: "late 2030-2031 (FY2031); one trade report says FY2030". Evidence: https://www.congress.gov/crs_external_products/R/PDF/R41129/R41129.282.pdf ; https://thebulletin.org/premium/2026-03/united-states-nuclear-weapons-2026/

**F10 — Trident loading note is stale and omits the standard public estimate.** The note cites "up to 8 RVs under New START counting"; FAS records that New START expired in February 2026 without a successor. It also says loading "is not public" — true officially, but FAS's published estimate is "an average of four or five warheads" per missile (about 90 per Ohio boat), which should be recorded as an estimate. Evidence: https://thebulletin.org/premium/2026-03/united-states-nuclear-weapons-2026/

**F11 — `range_nm` null datum labelled `confidence: high`, `estimate: false`.** SCHEMA's missing-datum form is `confidence: low, estimate: true`. "Unlimited (nuclear)" is true, but a null with `high` is a calibration oddity that inflates the file's high-confidence count (validator reports 9 high). Evidence: /Users/tje/newwarship/data/navaldb/SCHEMA.md section 1; https://en.wikipedia.org/wiki/Columbia-class_submarine (Range: Unlimited)

**F12 — displacement units: cross-file inconsistency and one unrecorded disagreement.** The value 21,140 t (long tons converted) is defensible. But (a) the sibling `US_SSBN_OHIO` entry stores 18,750 unconverted, so the database shows Columbia 2,390 t heavier, whereas CRS compares "20,815 tons" with "18,750 tons" in the same unit (about 2,065) and FAS says "2000 tons heavier"; (b) Naval Technology gives "20,810 tonnes (t)", i.e. metric, a unit disagreement the note does not mention. Record the ambiguity and harmonise with the Ohio entry. Evidence: https://www.congress.gov/crs_external_products/R/PDF/R41129/R41129.282.pdf ; https://www.naval-technology.com/projects/columbia-class-ballistic-missile-submarines/

**F13 — loose numbers in the prose notes.** "about 80 percent / about 20 percent" work share: the Navy estimate in CRS is 77-78 % EB / 22-23 % HII-NNS. "slipped 12-18 months": GAO-24-107732 says "12 to 16 months"; CRS / FY2026 budget say 17 months. "First steel cut May 2019" is not stated in any cited source I could open (CRS, P-40, Wikipedia) — unsupported as cited. Evidence: https://www.congress.gov/crs_external_products/R/PDF/R41129/R41129.282.pdf ; https://www.gao.gov/products/GAO-24-107732

**F14 — `vls` block used for SLBM tubes, inconsistent with the Ohio SSBN entry.** `US_SSBN_OHIO` has no `vls` block; Columbia has `vls.cells = 16`. The note says "not a tactical VLS" and `compatible` lists only Trident, but code that reads `vls.cells` generically would give Columbia 16 cells and Ohio none. Align the two entries one way or the other. Evidence: https://www.congress.gov/crs_external_products/R/PDF/R41129/R41129.282.pdf (16 SLBM tubes; no other payload)

**F15 — dangling / approximate cross-references.** `US_SLBM_TRIDENT_D5` is not in `roster.json` and has no weapon entry in any `us/weapons.*.json` file (also true of the Ohio entry). `US_EO_MK20` is used for the photonics masts; the roster groups AN/BVS-1 under that id, and the file correctly flags that Columbia's masts are not AN/BVS-1 — acceptable, but worth a dedicated id. Evidence: /Users/tje/newwarship/data/navaldb/roster.json ; https://gemini-custom-report.s3.amazonaws.com/2025/PROC_NAVY_1045.pdf

## Not verified this session

- Leonardo DRS permanent-magnet motor detail from the manufacturer (leonardodrs.com 403); supported indirectly by Wikipedia ("Leonardo DRS was selected as the main propulsion motor ... provider") and Army Recognition (permanent-magnet motor).
- Whether pressure-hull completion (targeted end 2026) has actually occurred — no report found either way.
- Navy fact-file wording (403).

## Resolution

Resolved 2026-12-08. WebFetch worked throughout. WebSearch was unavailable: the shared per-turn budget was already used up on the first call, so all checks were made by opening pages directly: Naval Technology, Seaforces, Army Recognition class page, Wikipedia (Columbia and Ohio class), the FAS/Bulletin Nuclear Notebook 2026, Breaking Defense 12 Nov 2026, GAO-24-107732, the Navy P-40 exhibit (pdftotext), and CRS R41129 versions 282 and **283**. Version 283, updated 4 December 2025, is the latest on congress.gov; 284 returns 404. The navy.mil fact file still returns HTTP 403. Validator after edits: 0 errors, 0 warnings.

- **F1 (speed): accepted, changed.** Naval Technology ("more than 20 knots"), Army Recognition and Seaforces ("20+ knots") give only a floor. No Columbia-specific maximum exists. To match the US_SSBN_OHIO treatment of the same official wording, `max_speed_kn` and `submerged_speed_kn` are now value 25, min 20, max 25, `estimate: true`, `confidence: low`. The basis is the Ohio-class analogy: Wikipedia gives 20 kn official and 25 kn reported. The note says plainly that no Columbia source states 25 kn.
- **F2 (torpedo tubes): accepted.** `estimate` is now true. The value stays 4 at low confidence. Seaforces does state "4 x 21 inches (533 mm) torpedo tubes". The P-40, CRS, Wikipedia and Naval Technology give no number. The Ohio class has 4 (Wikipedia), and that page was added as supporting context.
- **F3 (P-40 cited for 16 tubes): accepted.** pdftotext of the P-40 shows only "Torpedo Tubes / Ballistic Missile Tubes" with no count. The P-40 was removed from `rounds` and `vls.cells`. Those figures now rest on CRS v283 ("16, 87-inch diameter missile tubes"), Naval Technology and FAS.
- **F4 (unopened sources): accepted.** `usn-factfile-ssbn` (still 403) and `usni-columbia-2028-delivery-2026` were removed from all datums, from the entry source list and from the file source list. The unsourced "FY2027 budget still lists March 2029" parenthetical and the GD April 2026 remark that came only from the USNI extract were deleted. Each affected datum keeps at least one opened source that states the figure.
- **F5 (photonics masts): accepted.** The P-40 text was confirmed: FY21 "quantity 2 Low Profile Photonics Mast"; FY24 "quantity 1 Type 20A and quantity 1 Type 20B"; contracts with LM and L3-KEO. The sensor note now gives SSBN-826 = 2 x LPPM and SSBN-827 onward = Type 20A + 20B.
- **F6 (sonar note): accepted.** P-40 line confirmed: "Lockheed Martin: A-RCI, TSMS, AI&R, LWLCCA ... NSMA: WSQ-9 ... L-3: TB-34,TB-29". The AN/BQQ-10 (A-RCI) and TB-29/TB-34 mappings are now attributed to the primary exhibit.
- **F7 (basing): accepted.** FAS 2026: "The first Columbia-class SSBN will be homeported in Kings Bay." This was added to `status.fleets` and to the hull note, with new source `bulletin-nukenotebook-us-2026`.
- **F8 (stale status): accepted.** Breaking Defense of 12 Nov 2026 was added (VAdm Gaucher: 2028 "absolutely achievable", still a heavy lift; the April 2026 remark). The "nothing after October 2026" sentence was removed. The CRS citation was moved to v283 (4 Dec 2025), and the figures cited from it were re-checked in that version. No report confirming pressure-hull completion was found, and the note says so.
- **F9 (first patrol): accepted.** The wording now reads: CRS "late 2030 or 2031"; FAS 2031 ("may be overly ambitious"); Army Recognition class page FY2031; one Army Recognition news item FY2030.
- **F10 (Trident loading): accepted.** The note now says New START expired in February 2026 (FAS). It adds FAS's estimate of "an average of four or five warheads" per missile and keeps the CSIS figures as the former treaty counting. The D5LE2 from the ninth boat (FY2039) is now sourced to FAS.
- **F11 (range_nm null labelled high): accepted.** The datum now uses the schema's missing-datum form (`confidence: low`, `estimate: true`), with the note "Unlimited" sourced to the Wikipedia infobox.
- **F12 (displacement units): recorded as range.** The value stays 21,140 t (20,810 long tons; Wikipedia, Seaforces, Army Recognition). Naval Technology writes "20,810 tonnes (t)", so min is now 20,800 (the metric reading of the P-40 figure) and max is 21,149. Confidence drops from high to medium. The note explains the unit dispute and the unit mismatch with the Ohio entry (18,750 stored unconverted). That entry is outside this file's scope and should be harmonised separately.
- **F13 (loose prose numbers): accepted.** Work share now reads 77-78 % EB / 22-23 % NNS per CRS v283 (about 80/20 per Naval Technology). The delay now reads 12-16 months (GAO 2024) and about 17 months (FY2026 budget, CRS). "First steel cut May 2019" was removed: neither CRS nor Wikipedia (which gives construction start 1 October 2020) states it.
- **F14 (vls block for SLBM tubes): rejected for this file.** Columbia is consistent with the other SSBN entries in the database: CN_SSBN_094, CN_SSBN_096, RU_SSBN_BOREI and RU_SSBN_DELTA4 all use a `vls` block. US_SSBN_OHIO is the outlier and should gain a block in its own file. A note on `vls.cells` warns generic code to check `compatible`.
- **F15 (cross-references): rejected / deferred.** The validator reports no dangling-id error. Adding `US_SLBM_TRIDENT_D5` and a dedicated photonics-mast id needs `roster.json` and a weapons file, both outside this task's scope. The photonics note still flags that `US_EO_MK20` is an approximation.
