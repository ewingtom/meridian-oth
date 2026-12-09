# Judge report: us/weapons.airdefence.2.json

Audited 2026-12-08. Validator: `navaldb-validate.mjs` reports 7 entries, 60 datums, **0 errors, 0 warnings**.
Web access: WebFetch worked throughout. The shared WebSearch budget ran out at my first search, so I checked every figure by opening primary or trade pages directly with WebFetch: the cited pages plus the CRS mirror, the manufacturer page and Wikipedia used for corroboration. Because I could not search, I could not look for news from after mid-2026 (for example a JATM IOC declaration or a HELIOS status change). The sources already cited run to October 2026, so this is a small gap.

## Verdict

This is a careful, honestly calibrated file. Every simulation-critical figure I could check matches what its sources say: AIM-9X mass, length, diameter and warhead; AIM-174B weight stencil, length, diameter, the 130 nmi Navy-confirmed floor and the 400-480 km analyst ceiling; AIM-260 range thresholds and FY2026 procurement split; the Nulka ships-fitted and production counts; SRBOC calibre, tubes and lockers; the 16 AESA arrays of SEWIP Block 3; and the HELIOS power, cost and range figures from CRS. Unpublished figures are left null rather than guessed. Low-confidence kinematics are flagged as estimates, and source disagreements are written as min/max values. I found no critical errors. The findings are all minor or near-major:
- a few labels that are slightly overconfident or mis-scoped (AIM-174B IOC, HELIOS power min/max used for growth potential, SLQ-32 IOC year for a combined (V)6/(V)7 entry);
- one citation that does not support its datum (The Defense Post for the AIM-174B warhead weight);
- a minimum-range figure that is a Sidewinder family value, not an AIM-9X value;
- a few small date and number slips (Nulka production date, AIM-260 RDT&E total, the unsupported "over 1,000 SRBOC systems" claim);
- an SRBOC locker value set to the 20-round variant although the cruisers and destroyers the entry lists use 35-round lockers.

Score: 8.5/10.

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| AIM9X | launch_weight_kg | 85 | 85 kg (188 lb) | https://www.designation-systems.net/dusrm/m-9.html ; https://www.airforce-technology.com/projects/aim-9x-sidewinder/ | agree |
| AIM9X | length_m | 3.02 | 3.02 m (Parsch), 3 m (AFT) | same | agree |
| AIM9X | diameter_m | 0.127 | 12.7 cm | same | agree |
| AIM9X | warhead_kg | 9.4 | 9.4 kg WDU-17/B (Parsch); 9.36 kg (AFT) | same | agree |
| AIM9X | ioc_year | 2003 | Nov 2003 | https://www.airforce-technology.com/projects/aim-9x-sidewinder/ | agree |
| AIM9X | range_km | 35 (16-40) low | AFT ">10 miles"; Wiki family 1.0-35.4 km (unverified); Parsch "40+ km ?" | above + https://en.wikipedia.org/wiki/AIM-9_Sidewinder | agree (well calibrated) |
| AIM9X | min_range_km | 1 | Wiki: 1.0 km is the lower bound of the **family** operational range in the infobox, not an AIM-9X minimum range | https://en.wikipedia.org/wiki/AIM-9_Sidewinder | partial (scope) |
| AIM9X | speed_mach | 2.5 low | Family "Mach 2.5+"; AFT "supersonic" | same | agree |
| AIM9X | Su-22 2017 note | failed, AMRAAM at ~0.5 mi | confirmed (VFA-87, GHWB, 18 Jun 2017) | https://www.navytimes.com/news/your-navy/2018/09/10/the-inside-story-of-how-a-us-navy-pilot-shot-down-a-syrian-jet/ | agree |
| AIM174 | range_km | 240 (240-480) | Navy-confirmed 130 nmi/241 km; estimates 400-480 km | https://thedefensepost.com/2025/06/26/us-gunslinger-hypersonic-defense/ ; https://en.wikipedia.org/wiki/AIM-174B | agree |
| AIM174 | launch_weight_kg | 857 (830-860) | stencil 1,890 lb +/-14 (857 kg); Wiki 830 and 860 | https://theaviationist.com/2024/07/08/aim-174b-aim-120-size-comparison/ | agree |
| AIM174 | length_m | 5.0 | 5.0 m (16.5 ft Wiki; 16 ft Defense Post) | same | agree |
| AIM174 | diameter_m | 0.34 | 340 mm (Wiki); 14 in/0.36 m (Defense Post) | same | agree (note covers it) |
| AIM174 | speed_mach | 3.5 | Mach 3.5 | Defense Post; Wiki | agree |
| AIM174 | warhead_kg | 64 | 64 kg (140 lb) per Wiki; Defense Post prints 140 lb as **missile weight**, gives no warhead figure | https://en.wikipedia.org/wiki/AIM-174B | value agrees; citation issue |
| AIM174 | ioc_year | 2024 medium, estimate=false | Navy said "operationally deployed" July 2024; IOC is the Aviationist's inference; Wiki infobox says "2021 (?)" | Aviationist size article; Wiki | partial (calibration) |
| AIM174 | carriers deployed | 4 (Vinson, GW, Lincoln, GHWB) | 4 | https://en.wikipedia.org/wiki/AIM-174B | agree |
| AIM260 | range_km | 190 (160-200) | TWZ/AFM >=120 mi (193 km); Aviationist >=100 mi (Aviationist mis-converts to 190 km; 100 mi = 161 km); Wiki >=200 km | https://www.twz.com/air/secretive-aim-260-air-to-air-missile-finally-breaks-cover ; https://theaviationist.com/2026/05/15/aim-260-jatm-on-super-hornet/ ; https://en.wikipedia.org/wiki/AIM-260_JATM | agree |
| AIM260 | speed_mach | 5 low | Wiki infobox only, uncited elsewhere | https://en.wikipedia.org/wiki/AIM-260_JATM | agree that it is speculative |
| AIM260 | FY26 procurement (note) | Navy $301.9M, USAF $368.6M | $301.858M / $368.593M | https://www.twz.com/air/aim-260-air-to-air-missile-funding-to-start-production-sought-in-new-budget | agree |
| AIM260 | FY26 RDT&E (note) | ~$687M combined | TWZ: $222.782M + $425.029M = ~$648M; Wiki: $687M | same; Wiki | minor discrepancy |
| AIM260 | first photo (note) | 13 May 2026, Eglin, VX-31 F/A-18F | confirmed | TWZ 2026 | agree |
| AIM260 | IOC | null | not declared; missed 2022 goal | TWZ 2026; Wiki | agree |
| NULKA | ships_fitted | 150 | ">150 Australian and US warships" (BAE); ">150 ... by July 2017" (Wiki) | https://www.baesystems.com/en/product/nulka ; https://en.wikipedia.org/wiki/Nulka | agree |
| NULKA | rounds_produced | 1400 | ">1,400" but Wiki dates it to a **2014** BAE source, not ~2017 | https://en.wikipedia.org/wiki/Nulka | value agrees; date in note wrong |
| NULKA | rounds_per_ship | 8 | 2 tubes x 4 Mk 137 Mod 2 launchers (Mk 53 Mod 4) | https://man.fas.org/dod-101/sys/ship/weaps/mk-53.htm | agree |
| NULKA | 1,000th round / 130 ships 2010 | as stated | 19 Oct 2010; ">130 ships"; Nimitz to be fitted | https://www.baesystems.com/en/article/one-thousand-rounds-of-applause-for-nulka | agree |
| NULKA | physical data | null | not on BAE, FAS or Wiki pages | above | agree (nulls justified) |
| SRBOC | calibre_mm | 130 | 130 mm | https://man.fas.org/dod-101/sys/ship/weaps/mk-36.htm ; https://en.wikipedia.org/wiki/Mark_36_SRBOC | agree |
| SRBOC | barrels | 6 | 6 fixed tubes (4 at 45 deg, 2 at 60 deg) | same | agree |
| SRBOC | launchers_per_ship | 4 (2-8) | 2 on small combatant to 8 on carrier; Mod 12 = 6 launchers | Wiki | agree (note covers Mod 12) |
| SRBOC | ready_rounds_per_launcher_locker | 20 (20-35) | 20 (Mk 5) or 35 (Mk 6); Wiki table implies 35 for Mod 11/12, the cruiser/destroyer mods | FAS; Wiki | value questionable for listed platforms |
| SRBOC | muzzle_velocity_ms | 75 | 75 m/s | Wiki | agree |
| SRBOC | "19 navies" / "over 1,000 systems as of 2010" (note) | both | FAS gives "at least 19 navies"; the 1,000-systems claim was not on either cited page | FAS; Wiki | partially unsupported |
| SLQ32 | aesa_arrays | 16 | 16 AESAs, 4 per quadrant, 2 Rx + 2 Tx | https://www.twz.com/41829/this-is-what-the-navys-new-shipboard-electronic-warfare-system-can-actually-do ; https://www.twz.com/43824/navys-new-shipboard-electronic-warfare-system-is-being-shrunk-down-for-smaller-ships | agree |
| SLQ32 | ioc_year | 2023 | Pinckney first Block 3, out of drydock Aug 2023 (Wiki: fielded Sep 2023) | https://www.twz.com/navy-destroyer-looks-significantly-different-after-major-upgrade ; Wiki | agree for (V)7 only |
| SLQ32 | ~20 Flight IIA planned; Jack H. Lucas with Block 2 (note) | as stated | confirmed | TWZ Pinckney | agree |
| SLQ32 | 450 systems; IOC FY1979; TWT noise/reflection limits (note) | as stated | confirmed | https://man.fas.org/dod-101/sys/ship/weaps/an-slq-32.htm | agree |
| SLQ32 | nine full-size systems under contract by 2022 (note) | as stated | "four more ... in 2022 ... total under contract to nine" | TWZ 2022 | agree |
| HELIOS | power_kw | 60 (60-150) high | "60 kW-class", growth potential 150 kW | https://www.everycrsreport.com/reports/R44175.html | value agrees; min/max misused |
| HELIOS | range_km | 1.6 (1.6-9.7) low | CRS "about one mile, perhaps eventually a few miles"; Wiki 6 mi | CRS | agree |
| HELIOS | cost_per_shot_usd | 1.15 | $1.15 at 60 kW (Oct 2021 Navy estimate) | CRS | agree |
| HELIOS | unit_cost_usd_million | 100 | ~$100M per 60 kW-class unit | CRS | agree |
| HELIOS | units_in_service | 1 | Preble only; ODIN 8 (CRS) or 7 + 1 ashore (Army Recognition) | CRS; https://www.armyrecognition.com/news/navy-news/2026/us-navy-completes-odin-laser-weapon-training-california | agree |
| HELIOS | NEC Feb 2026 (note) | as stated | 4 Feb 2026 | Army Recognition | agree |

## Citation audit (cited URL opened, figure checked)

| Datum | Cited source | Supports? |
|---|---|---|
| AIM9X launch_weight/length/diameter/warhead | parsch-aim9, aft-aim9x | Yes |
| AIM9X range_km | aft-aim9x, parsch-aim9, wiki-aim9 | Yes, all three figures appear as described |
| AIM9X min_range_km | wiki-aim9 | Partly. The 1.0 km is the family "operational range" lower bound, not a stated AIM-9X minimum range |
| AIM174 range_km | defensepost, wiki-aim174b | Yes (241 km; 400-480 km) |
| AIM174 launch_weight_kg | aviationist-aim174-size-2024 | Yes (1,890 lb stencil) |
| AIM174 warhead_kg | wiki-aim174b, defensepost | Wiki yes. **Defense Post no**: it gives no warhead figure, only "140 pounds" as missile weight |
| AIM260 range_km | twz-aim260-breaks-cover-2026, aviationist, wiki | Yes |
| AIM260 FY26 budget (note) | twz-aim260-budget-2025 | Procurement yes. The RDT&E combined ~$687M does not match TWZ (~$648M); it matches Wikipedia |
| NULKA rounds_per_ship | fas-mk53 | Yes |
| NULKA ships_fitted | baes-nulka, wiki-nulka | Yes |
| NULKA rounds_produced | wiki-nulka, baes-nulka-1000 | Yes for the value; Wiki dates 1,400 to 2014 |
| SRBOC calibre/barrels/locker | fas-mk36, wiki-mk36-srboc | Yes |
| SRBOC muzzle velocity | wiki-mk36-srboc | Yes |
| SLQ32 aesa_arrays | twz-sewip-b3-capabilities-2021, twz-sewip-b3-lite-2022 | Yes |
| SLQ32 ioc_year | wiki-slq32, twz-pinckney-2023 | Yes |
| HELIOS power/cost/unit cost/range | crs-r44175 | Yes (CRS version dated 12 Jan 2026) |
| HELIOS units (ODIN) | armyrec-odin-training-2026 | Yes |
| Navy Times Su-22 | navytimes-su22-2018 | Yes (article says "Sidewinder", not "AIM-9X") |

18 citation groups audited; 1 citation does not support its datum (Defense Post for the AIM-174B warhead), and 1 note figure has the wrong source attached (AIM-260 RDT&E total).

## Findings

1. **minor - US_AAM_AIM174 warhead_kg sources.** `defensepost-gunslinger-2025` does not give a warhead weight; it labels 140 lb as the missile's weight. The entry's own note admits this, yet the page is still listed as a supporting source. Fix: drop defensepost from `warhead_kg.sources` and keep only wiki-aim174b. https://thedefensepost.com/2025/06/26/us-gunslinger-hypersonic-defense/
2. **minor - US_AAM_AIM174 ioc_year calibration.** 2024 at medium confidence with estimate=false, but no IOC has been declared. The Navy said "operationally deployed" (July 2024); the Aviationist infers IOC; Wikipedia lists in-service as "2021 (?)". Fix: set confidence low and estimate=true, or relabel the datum as the first operational deployment. https://theaviationist.com/2024/07/08/aim-174b-aim-120-size-comparison/ ; https://en.wikipedia.org/wiki/AIM-174B
3. **minor - US_AAM_AIM9X min_range_km.** The 1.0 km is the lower end of the Sidewinder-family operational range in the Wikipedia infobox (marked "not verified in body"). The page gives no AIM-9X minimum range; it only says the ESAD reduces minimum range. Fix: null the value or note that it is a family figure. https://en.wikipedia.org/wiki/AIM-9_Sidewinder
4. **minor - US_LASER_HELIOS power_kw min/max.** max=150 is CRS's stated growth potential, not a source disagreement about the installed system; 120 kW is Lockheed's growth claim. Under SCHEMA, min/max records source disagreement. Fix: remove min/max and keep 60 at high confidence, with growth stated in the note. https://www.everycrsreport.com/reports/R44175.html
5. **minor - US_ECM_SLQ32 ioc_year scope.** The entry covers both (V)6 (SEWIP Block 2, first installed 2014) and (V)7 (Block 3, 2023), but ioc_year=2023 applies only to (V)7, the variant on the fewest ships. The note explains this, but a simulator reading only the datum would date the whole entry to 2023. Fix: state that the datum applies to (V)7, or split the entry. https://en.wikipedia.org/wiki/AN/SLQ-32_electronic_warfare_suite
6. **minor - US_ECM_SLQ32 carried_by.** Ford, FFG-62 and LHA-6 are listed for the jamming function. The sources opened show no Block 3 / Block 3 Lite contract for FFG-62 (TWZ 2022 calls it only a possible host) and do not confirm a jammer on those classes. This could not be verified further because of the search budget. https://www.twz.com/43824/navys-new-shipboard-electronic-warfare-system-is-being-shrunk-down-for-smaller-ships
7. **minor - US_DECOY_NULKA rounds_produced note.** The note dates "over 1,400" to about 2017, but Wikipedia cites it to a 2014 BAE source. The July 2017 date belongs to the 150-ships figure. https://en.wikipedia.org/wiki/Nulka
8. **minor - US_DECOY_SRBOC ready_rounds_per_launcher_locker.** The value of 20 is the Mk 5 locker. The Wikipedia variant table gives 210 ready rounds in 6 lockers (35 each) for Mod 12, and the cruisers and destroyers that dominate carried_by use the Mod 11/12 fits. Fix: a value of 35 better matches the listed platforms. https://en.wikipedia.org/wiki/Mark_36_SRBOC
9. **minor - US_DECOY_SRBOC notes.** "over 1,000 systems in use as of 2010" is not on fas-mk36 or wiki-mk36-srboc as opened. Fix: source it or remove it. https://man.fas.org/dod-101/sys/ship/weaps/mk-36.htm
10. **minor - US_AAM_AIM260 notes.** "about $687 million combined RDT&E" comes from Wikipedia, while the cited TWZ budget article gives $222.782M (Navy) + $425.029M (USAF) = about $648M. Fix: cite the correct source or record both figures. https://www.twz.com/air/aim-260-air-to-air-missile-funding-to-start-production-sought-in-new-budget

No critical findings. No non-existent or misidentified systems. All carried_by ids exist in roster.json.

## Resolution

Resolved 2026-12-08. Validator: 0 errors, 0 warnings. WebSearch's budget ran out partway through, so the remaining checks used WebFetch on pages chosen directly (Wikipedia class pages for the SLQ-32 fits).

1. **US_AAM_AIM174 warhead_kg.sources: accepted.** The Defense Post page labels 140 lb (54 kg) as the missile weight and gives no warhead weight. Removed it from sources and kept wiki-aim174b (64 kg). Confidence stays low.
2. **US_AAM_AIM174 ioc_year: accepted.** The Aviationist says the missile is operationally deployed and "likely" at IOC, but no IOC has been declared. Kept 2024, labelled it as the first operational deployment, and set confidence to low and estimate to true.
3. **US_AAM_AIM9X min_range_km: accepted.** 1.0 km is the lower bound of the Sidewinder-family infobox range. Set the value to null and explained this in the note.
4. **US_LASER_HELIOS power_kw: accepted.** CRS says "60 kW-class ... with growth potential to 150 kW". Removed min/max, kept 60 kW at high confidence, and put the 120 and 150 kW growth figures in the note.
5. **US_ECM_SLQ32 ioc_year: accepted.** The note now says the 2023 datum applies to (V)7 / SEWIP Block 3 only. It also records that most jammer-equipped ships carry (V)6 / Block 2 (first installed in 2014) with the legacy transmitters.
6. **US_ECM_SLQ32 carried_by: accepted.** Removed US_LHA_AMERICA, US_CVN_FORD and US_FFG_CONSTELLATION. Wikipedia lists LHA-6 with AN/SLQ-32B(V)2, which is receive-only. It lists Ford and Constellation only with (V)6 and no confirmed jammer, and TWZ (2022) named the frigate only as a possible Block 3 Lite host. The notes now say to treat these classes as ESM-only. Platform files and the sensor entry are outside this task's scope and may need a matching review.
7. **US_DECOY_SRBOC ready_rounds_per_launcher_locker: accepted.** FAS gives 20 rounds per Mk 5 locker and 35 per Mk 6 locker. The Wikipedia Mod table gives 140 rounds in 4 lockers for Mod 11 and 210 in 6 lockers for Mod 12, both 35 per locker. Set the value to 35 and kept min 20 / max 35. Neither source maps Mods to ship classes, so confidence stays medium.
8. **US_DECOY_SRBOC notes ("over 1,000 systems in use as of 2010"): rejected.** The Wikipedia Mark 36 SRBOC page (wiki-mk36-srboc, already cited) says: "As of 2010, over 1,000 Mark 36 SRBOC systems are in use by the fleets of at least 19 countries." FAS gives the "at least 19 navies" part. No change.
9. **US_DECOY_NULKA rounds_produced.note: accepted.** Wikipedia cites the 1,400 figure to a BAE release of 20 October 2014. The note now dates it to 2014.
10. **US_AAM_AIM260 notes: recorded as a disagreement within one source (partly rejected).** The TWZ article itself says "almost $687 million" for development, so the figure is not only from Wikipedia. However, TWZ's own line items ($222.782M Navy + $425.029M USAF) add up to about $648M. The note now gives both figures, attributes them to their sources, and cites both twz-aim260-budget-2025 and wiki-aim260.
