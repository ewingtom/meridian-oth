# Judge report: us/sensors.3.json

Judge run: 2026-12-08. File generated 2026-12-04. 7 entries (AN/APY-9, AN/APY-10 + APS-154, AN/APS-153(V), AN/ZPY-3 MFAS, EA-18G ALQ-218/ALQ-99/NGJ suite, CEC/NIFC-CA/Link 16/TTNT, US space-based maritime ISR).

Validator (`node scripts/navaldb-validate.mjs data/navaldb/us/sensors.3.json`): 1 file, 7 entries, 80 datums (high 6 / medium 12 / low 62; 48 estimates; 35 null), 0 errors, 0 warnings. Every `fitted_to` id and related-weapon id exists in roster.json.

Web access: WebFetch worked throughout. The shared WebSearch budget ran out on the first search of this task, so every check below comes from pages I opened directly with WebFetch: the file's own cited pages plus independent pages (Wikipedia E-2 Hawkeye, Wikipedia Next Generation Jammer, Wikipedia San Antonio and Constellation class articles, and full-text extraction of the APL CEC PDF and the TTM APS-153 brochure). Independent sourcing outside the citation set is thinner than I would like, and the report says so where it matters.

## Verdict

This is a careful, conservative file. Almost every number I could check matches the page it cites, nulls are used honestly where no public figure exists, and the notes flag their own weak spots: the APY-10 resolution belongs to the predecessor, Naval Technology's MAD applies to the P-8I, and the Wikipedia NGJ IOC date conflicts with the article's own body. I found no critical errors. No figure is off by more than 25% in a way that would mislead the simulation unnoticed, no system is misidentified, and no platform has the wrong fit. The real problems are smaller. (1) The Triton area-coverage datum hides a manufacturer figure that disagrees with Wikipedia's by about 50%, and the note wrongly says the manufacturer page does not give one. (2) The NGJ-LB frequency datum misreads The Aviationist: its max of 509 MHz comes from the NGJ family range, while the same article actually confirms 100 MHz to 2 GHz for the low band. (3) A few minor citation and calibration slips. Score: 8/10.

## Figures independently checked

| # | Entry | Field | File value | My value | Source opened | Result |
|---|---|---|---|---|---|---|
| 1 | US_RADAR_APY9 | instrumented_range_km | 650 (350 NM) | 350 NM / 650 km | https://www.radartutorial.eu/19.kartei/08.airborne/karte083.en.html ; https://en.wikipedia.org/wiki/AN/APY-9 | agree |
| 2 | US_RADAR_APY9 | scan_rate_rpm | 6 | 6 rpm | radartutorial card; Wikipedia AN/APY-9 | agree |
| 3 | US_RADAR_APY9 | antenna_diameter_m | 7.3 (24 ft) | 24 ft / 7.3 m | radartutorial; https://en.wikipedia.org/wiki/Northrop_Grumman_E-2_Hawkeye | agree |
| 4 | US_RADAR_APY9 | simultaneous_tracks | 3000 (lower bound) | "more than 3,000 targets in all radar modes" | https://www.northropgrumman.com/what-we-do/air/e-2d-advanced-hawkeye | agree |
| 5 | US_RADAR_APY9 | ioc_year | 2014 | Oct 2014 (VAW-125, five aircraft); 75 planned, five per carrier, ~5 h on internal fuel | https://breakingdefense.com/2014/10/e-2d-hits-ioc-navy-hawkeyes-larger-more-lethal-role/ ; Wikipedia E-2 | agree |
| 6 | US_RADAR_APY9 | notes: fleet | 88 E-2D built; ~70 supporting ops | 88 built (Wikipedia); 70 supporting operations (NG) | Wikipedia E-2; NG E-2D page | agree |
| 7 | US_RADAR_APY9 | modes: 90-degree sectors, AESA | as stated | "augmented tracking in 90° sectors", AESA | Wikipedia AN/APY-9 | agree |
| 8 | US_RADAR_APY9 | notes: aerial refuelling | "first delivered 2019", from 46th aircraft, on-station time doubled to 5 h, mission 4 to 7 h | first flight with AR Dec 2016; 46th of 75; doubles to 5 h; 4 to 7 h | Wikipedia E-2 | mostly agree; "first delivered 2019" not seen |
| 9 | US_RADAR_APY10 | imaging_resolution_m | 0.9 (APS-137) | 0.9 m stated for the APS-137, not the APY-10 | https://en.wikipedia.org/wiki/AN/APY-10 | agree (the note says so correctly) |
| 10 | US_RADAR_APY10 | band | X for predecessor, APY-10 not stated | page gives X-band for family members only | Wikipedia AN/APY-10 | agree |
| 11 | US_RADAR_APY10 | notes: fleet | 136 delivered + 3 on order (Oct 2025) | 136 delivered, 3 on order, as of Oct 2025 | https://en.wikipedia.org/wiki/Boeing_P-8_Poseidon | agree |
| 12 | US_RADAR_APY10 | notes: no MAD on USN P-8A; hydrocarbon sensor | as stated | MAD requirement deleted; only P-8I has MAD; hydrocarbon sensor fitted | Wikipedia P-8 | agree |
| 13 | US_RADAR_APY10 | APS-154 description and weapons | double-sided AESA, MTI + SAR/ISAR, successor to APS-149; Tomahawk/SLAM-ER/JASSM/LRASM/SDB II | same | https://en.wikipedia.org/wiki/AN/APS-154 | agree |
| 14 | US_RADAR_APS153 | modes | search, ISAR, small target/periscope (ARPDD), short-range SAR, nav, return to ship, IFF | brochure: long/short search, ISAR, small target/periscope, short-range SAR, navigation; TTM page adds ARPDD, return to ship, IFF | TTM brochure (PDF text extracted); https://www.ttm.com/en/solutions/mission-systems/radar-systems/an-aps-147-and-an-aps-153v | agree |
| 15 | US_RADAR_APS153 | IFF; potential enhancements; C-band link quote | Mk XII modes 1, 2, 3A, 4; LPI/ISAR aids/SAR/Mode 5/weather only "potential" | identical | TTM brochure | agree |
| 16 | US_RADAR_APS153 | band | null | not stated by TTM page or brochure | as above | agree (null justified) |
| 17 | US_RADAR_ZPY3 | band / field_of_regard_deg | X / 360 | "X-band AESA radar with a 360-degree field-of-regard"; Naval Technology 360-degree, band not stated | https://en.wikipedia.org/wiki/Northrop_Grumman_MQ-4C_Triton ; https://www.naval-technology.com/projects/mq-4c-triton-bams-uas-us/ | agree |
| 18 | US_RADAR_ZPY3 | area_coverage_km2_per_24h | 7,000,000 (low; "not confirmed by the manufacturer page opened") | Wikipedia 2.7M sq mi (7.0M km2) per 24 h; **Northrop Grumman: "4 million square miles monitored in a single flight" (~10.4M km2)** | Wikipedia Triton; https://www.northropgrumman.com/what-we-do/aircraft/triton | **disagree**: manufacturer figure exists and is ~48% higher; should be min/max |
| 19 | US_RADAR_ZPY3 | area_coverage_km2_per_sweep | 5,200 | 2,000 sq mi (5,200 km2) "in a single sweep" | Wikipedia Triton | agree with source |
| 20 | US_RADAR_ZPY3 | platform_context.operating_altitude_ft | 50,000 (50k-60k) | NG above 50,000 ft; NavalTech max 60,000; Wikipedia ceiling 56,000 | NG; NavalTech; Wikipedia | agree |
| 21 | US_RADAR_ZPY3 | platform_context.endurance_h | 24 (24-30) | NG >24 h; Wikipedia >30 h at 55,000 ft | NG; Wikipedia | agree |
| 22 | US_RADAR_ZPY3 | platform_context.range_nm | 7,400 (high) | NG and NavalTech 7,400 nm; NavalTech max 9,950; **Wikipedia infobox 8,200 nmi** | NG; NavalTech; Wikipedia | agree on value; spread not recorded |
| 23 | US_RADAR_ZPY3 | orbits / aircraft per orbit / programme | 3 / 4 / 27 (from 70) | 3 sites, 4 per orbit, 70 to 27 (12 + 15) | https://seapowermagazine.org/navy-scaling-back-planned-triton-deployable-sites-from-five-to-three/ | agree |
| 24 | US_RADAR_ZPY3 | notes: IOC 2023; Guam Jan 2020; ESM AN/ZLQ-1 | as stated | IOC 2023; VUP-19 to Andersen 26 Jan 2020; AN/ZLQ-1 with specific emitter ID | Wikipedia Triton; NavalTech | agree |
| 25 | US_ESM_ALQ218 | ALQ-99 frequency_min/max_mhz | 64 / 20,000 | 64 MHz to 20 GHz, 10 bands | https://en.wikipedia.org/wiki/AN/ALQ-99 | agree |
| 26 | US_ESM_ALQ218 | ALQ-99 transmitter_power_kw | 6.8 (6.8-10.8) | ~10.8 kW older, 6.8 kW newer | Wikipedia ALQ-99 | agree |
| 27 | US_ESM_ALQ218 | ALQ-99 pods_max | 5 | "up to five ALQ-99 jamming pods" | https://en.wikipedia.org/wiki/Boeing_EA-18G_Growler | agree |
| 28 | US_ESM_ALQ218 | NGJ-MB ioc_year | 2024 | IOC December 2024, disclosed Jan 2025 | https://theaviationist.com/2025/01/07/ngj-mb-initial-operational-capability/ ; https://defensescoop.com/2025/01/09/navy-next-generation-jammer-mid-band-pod-reaches-critical-milestone-ioc/ | agree |
| 29 | US_ESM_ALQ218 | NGJ-MB status: first production pods July 2023; VAQ-133 / CVW-9 / Lincoln first deployment | as stated | July 2023 (DefenseScoop); VAQ-133 aboard Abraham Lincoln (Aviationist) | as above | agree |
| 30 | US_ESM_ALQ218 | NGJ-MB pods_per_aircraft | 2 (+ ALQ-99 centreline) | "consisting of two pods"; two under the wings + ALQ-99 centreline | https://www.rtx.com/news/news-center/2025/05/16/rtxs-raytheon-awarded-580-million-production-contract-for-next-generation-jamme ; Aviationist | agree |
| 31 | US_ESM_ALQ218 | NGJ-MB frequency 2,000-6,000 MHz | 2-6 GHz "reportedly" | Wikipedia "reportedly operates from 2–6 GHz"; Aviationist defines the mid-band threat section as 2-6 GHz | https://en.wikipedia.org/wiki/Next_Generation_Jammer ; Aviationist | agree (quote is Wikipedia's, not Aviationist's) |
| 32 | US_ESM_ALQ218 | NGJ-LB frequency_min_mhz | 100 with min 100 / max 509 | Wikipedia 0.1-2 GHz; **Aviationist low band "100 MHz to 2 GHz"**; 509 MHz-18 GHz is the whole-family figure | Wikipedia NGJ; Aviationist | **disagree**: the 509 max is a misreading; the two sources agree on 100 MHz |
| 33 | US_ESM_ALQ218 | NGJ-HB unfunded since FY2020; NGJ-LB re-awarded Aug 2024 | as stated | same | DefenseScoop; Aviationist; Wikipedia NGJ | agree |
| 34 | US_ESM_ALQ218 | notes: 153 in service, IOC Sept 2009, Libya 5 aircraft, Mi-24 kill, drone kill | as stated | same | Wikipedia EA-18G | agree |
| 35 | US_ESM_ALQ218 | ALQ-218(V)2 maker / ICAP III origin | Northrop Grumman / EA-6B ICAP III | same | https://en.wikipedia.org/wiki/AN/ALQ-218 | agree |
| 36 | US_DATALINK_CEC | dds_array_elements / dds_array_diameter_m | 1,000 / 1.12 m | "44-in.-dia. by 14-in.-high cylinder with about 1,000 array elements" (Cape St. George) | https://secwww.jhuapl.edu/techdigest/Content/techdigest/pdf/V16-N04/16-04-APLteam.pdf | agree |
| 37 | US_DATALINK_CEC | ioc_year | 1996 (1996-2000), estimate=false | APL 1995: IOC "scheduled for 1996"; OPEVAL scheduled 1998; FAS: OPEVAL expected 2000 | APL PDF; https://man.fas.org/dod-101/sys/ship/weaps/cec.htm | agree with sources; 1996 is a planned date (see findings) |
| 38 | US_DATALINK_CEC | band (DDS C-band); early installs CVN-69, LHD-1, CG-68, CG-71 | as stated | "primary operating band is C Band"; same installs | FAS CEC | agree |
| 39 | US_DATALINK_CEC | Link 16 960-1,215 MHz; 51 hops; 1,536 slots / 12 s (128/s, 7.8125 ms) | as stated | same | https://en.wikipedia.org/wiki/Joint_Tactical_Information_Distribution_System | agree |
| 40 | US_DATALINK_CEC | Link 16 data_rate_kbps | 115.2 (31.6-115.2; >1 Mbit/s capable) | 31.6 / 57.6 / 115.2 kbit/s; well above 1 Mbit/s possible | https://en.wikipedia.org/wiki/Link_16 | agree |
| 41 | US_DATALINK_CEC | TTNT between E-2Ds | as stated | "Two Advanced Hawkeyes would move data using the ... TTNT waveform" | https://en.wikipedia.org/wiki/Cooperative_Engagement_Capability | agree |
| 42 | US_DATALINK_CEC | NIFC-CA milestone Oct 2014 | Chancellorsville shooter, Sampson spotter, two kills, GQM-163A and BQM-74E targets | shooter/spotter/two kills confirmed; targets described only as "simulated cruise missiles" | https://breakingdefense.com/2014/10/you-spot-i-shoot-2-navy-aegis-ships-with-sm-6-kill-target-together/ | agree; target types not in cited page |
| 43 | US_SAT_ISR | NOSS orbit 1,100 km / 63.4 deg; launches NROL-85, -69, -77, -95 | as stated | 1,100 x 1,100 km, 63.4 deg (NOSS-2/4); launches 17 Apr 2022, 24 Mar 2025, 10 Dec 2025, 30 Jul 2026 | https://en.wikipedia.org/wiki/Naval_Ocean_Surveillance_System | agree |
| 44 | US_SAT_ISR | Topaz: 5 launched, ~1,100 km, 123 deg (fifth 106 deg) | as stated | same | https://en.wikipedia.org/wiki/Future_Imagery_Architecture | agree |
| 45 | US_SAT_ISR | KH-11 mirror 2.4 m; 6 cm theoretical GSD; launches NROL-71/82/91 | as stated | same | https://en.wikipedia.org/wiki/KH-11_KENNEN | agree |
| 46 | US_SAT_ISR | Starshield: $1.8B 2021; NROL-146 May 2024; ~15 launches; ~250 satellites | as stated | 15 NRO launches totalling 254 satellites through Nov 2026 | https://en.wikipedia.org/wiki/SpaceX_Starshield | agree |
| 47 | US_SAT_ISR | HawkEye 360 satellites_on_orbit / altitude | 45 / 400-600 km | 45 in orbit, 16 clusters (Nov 2026); 400-600 km | https://en.wikipedia.org/wiki/HawkEye_360 | agree (note: the page's own table implies 48) |
| 48 | US_SAT_ISR | Capella best_resolution_m | 0.25 | "High-Resolution (0.25m) SAR" | https://en.wikipedia.org/wiki/Capella_Space | agree |

Totals: 48 figure groups checked; 45 confirmed outright; 2 disagree (rows 18, 32); 1 agrees on value but omits a credible spread (row 22).

## Citation audit

32 cited sources opened and compared with the specific claims they back.

| Source id | Claim checked | Result |
|---|---|---|
| radartutorial-an-apy-9 | 350 NM, 6 rpm, 24 ft, UHF, Yagi | supports |
| wiki-an-apy-9 | 650 km, 6 rpm, 90-degree sectors, AESA | supports |
| ng-e2d-advanced-hawkeye | >3,000 tracks, ~70 aircraft | supports |
| wiki-e2-hawkeye | 24 ft, IOC Oct 2014, 88 built, AR details, "suspected" counter-stealth, May 2009 test | supports (except "first delivered 2019", not seen) |
| breakingdefense-e2d-ioc-2014 | IOC, 75 aircraft, 5 per carrier, ~5 h, TR deployment 2015 | supports |
| wiki-an-apy-10 | 0.9 m for APS-137, X-band family, modes | supports. The June 2006 redesignation from APS-137D(V)5 is not on the page |
| wiki-p8-poseidon | 136 + 3, no MAD, hydrocarbon sensor | supports |
| wiki-an-aps-154 | double-sided AESA, MTI, SAR/ISAR, weapons list | supports |
| ttm-an-aps-153-page / -brochure | modes, ARPDD, IFF, potential enhancements, C-band link quote | supports |
| wiki-mq4c-triton | 7M km2/24 h, 5,200 km2/sweep, X-band 360, IOC 2023, Guam 2020 | supports |
| ng-mq4c-triton | altitude, endurance, 7,400 nm | supports. **But the file says the manufacturer page does not confirm the area figure; the page gives 4 million sq mi per flight** |
| navaltech-mq4c-triton | 360, 60,000 ft max, 7,400 / 9,950 nm, ZLQ-1, AIS, Link 16 | supports |
| seapower-triton-sites-2023 | 5 to 3 orbits, 4 per orbit, 70 to 27 | supports |
| wiki-an-alq-99 | 64 MHz-20 GHz, 10.8 / 6.8 kW, 1972 | supports |
| wiki-next-generation-jammer | "reportedly 2-6 GHz", LB 0.1-2 GHz, HB 6-18 GHz, lead IOC 2021 vs body Dec 2024 | supports |
| aviationist-ngj-mb-ioc-2025 | cited for "reportedly operates from 2-6 GHz" and for the 509 MHz bound | **partial**: the phrase is Wikipedia's, and the Aviationist gives 2-6 GHz only as the mid-band threat section. The 509 MHz-18 GHz figure is the family range; for the low band the Aviationist says 100 MHz-2 GHz, which contradicts the file's use of it |
| defensescoop-ngj-ioc-2025 | Dec IOC, July 2023 deliveries, HB unfunded, LB Aug 2024 | supports |
| rtx-ngj-mb-contract-2025 | two pods, mid-band | supports. The "significantly enhanced ranges" / "drastic increases in power" wording in the jamming-range note, attributed to "Navy and RTX", is not on this RTX page (that note cites no source id) |
| wiki-an-alq-218 | (V)2, Northrop Grumman, ICAP III | supports |
| wiki-ea18g-growler | 153, IOC 2009, up to five pods, combat record | supports |
| jhuapl-cec-1995 | 1,000 elements, 44 in, microsecond sync, "several orders of magnitude", 1996 IOC scheduled | supports |
| fas-cec | C-band, early installs, 1998 production installs, OPEVAL 2000 | supports |
| wiki-cec | TTNT between E-2Ds, Japanese Maya/Haguro test | supports |
| wiki-link-16 / wiki-jtids | band, hops, slots, data rates | supports |
| breakingdefense-sm6-remote-2014 | Chancellorsville/Sampson two kills, brief shooter radar contact, active terminal | supports. **GQM-163A and BQM-74E target types are not in the article** |
| wiki-noss, wiki-fia, wiki-kh11, wiki-starshield, wiki-hawkeye-360, wiki-capella-space | as in table | support. HawkEye 360 FMS: the page says India; the file says "Indo-Pacific maritime domain awareness" (loosely equivalent) |

Citations that do not fully support the claim attributed to them: 4 (NG Triton area misreported as absent; Aviationist for "reportedly" and the 509 MHz bound; Breaking Defense for the drone target types; RTX/Navy for the "enhanced ranges" quote).

## Findings

1. **MAJOR. US_RADAR_ZPY3 `area_coverage_km2_per_24h`.** The file gives 7,000,000 km2 (Wikipedia, 2.7M sq mi) and states the figure was "not confirmed by the manufacturer page opened". The Northrop Grumman Triton page (https://www.northropgrumman.com/what-we-do/aircraft/triton) says "4 million square miles monitored in a single flight", which is about 10.4M km2, roughly 48% higher. Correction: record value 7,000,000 with min 7,000,000 / max 10,400,000. Add ng-mq4c-triton as a source, note that the NG figure is per flight (24+ h) and the Wikipedia figure per 24 h, and keep confidence low.

2. **MINOR (could be major for EW modelling). US_ESM_ALQ218, NGJ-LB `frequency_min_mhz`.** The file uses min 100 / max 509 and says the Aviationist "instead gives 509 MHz to 18 GHz". That 509 MHz-18 GHz range is the whole NGJ family. For the low-band section the same Aviationist article gives "100 MHz to 2 GHz", agreeing with Wikipedia's 0.1-2 GHz. Correction: frequency_min_mhz 100 with no min/max. Add aviationist-ngj-mb-ioc-2025 as a second source for both LB bounds (100 and 2,000 MHz). Confidence can stay low because neither figure is official. Source: https://theaviationist.com/2025/01/07/ngj-mb-initial-operational-capability/

3. **MINOR. US_ESM_ALQ218, NGJ-MB `frequency_min_mhz` / `frequency_max_mhz` note.** "reportedly operates from 2-6 GHz" is Wikipedia's wording (https://en.wikipedia.org/wiki/Next_Generation_Jammer). The Aviationist gives 2-6 GHz only as the definition of the mid-band threat section, not as a statement about the pod. Reword the attribution.

4. **MINOR. US_RADAR_ZPY3 `platform_context.range_nm`.** Value 7,400 nm at high confidence is well supported (NG, NavalTech), but Wikipedia's infobox gives 8,200 nmi (https://en.wikipedia.org/wiki/Northrop_Grumman_MQ-4C_Triton) and NavalTech gives a 9,950 nm maximum unrefuelled range. Add max 9,950 (or 8,200) so the spread is recorded, not left in the note only.

5. **MINOR (calibration). US_RADAR_APY9.** The same 350 NM / 650 km figure from the same two sources is labelled `medium` in `instrumented_range_km` and `low` in `range_vs_targets[0]`. Make them consistent. Medium is defensible under SCHEMA.md (one reliable, B-grade source). Source: https://www.radartutorial.eu/19.kartei/08.airborne/karte083.en.html

6. **MINOR (calibration). US_RADAR_APY10 `imaging_resolution_m`.** 0.9 m is a figure for the AN/APS-137 (https://en.wikipedia.org/wiki/AN/APY-10), but it is stored in the APY-10 entry with `estimate:false`. The note is honest, but a simulation reading the field will take it as an APY-10 spec. Set estimate=true or move the figure into the note and leave the datum null.

7. **MINOR (calibration). US_DATALINK_CEC `cec_parameters.ioc_year`.** 1996 is the IOC date the 1995 APL article gives as "scheduled", not one confirmed as achieved. FAS (https://man.fas.org/dod-101/sys/ship/weaps/cec.htm) has production OPEVAL still expected in 2000. With estimate=false, the label overstates certainty. Set estimate=true or describe the value as the planned IOC.

8. **MINOR (citation). US_DATALINK_CEC `nifc_ca.milestones`, October 2014.** The GQM-163A and BQM-74E target types are not in the cited Breaking Defense article (https://breakingdefense.com/2014/10/you-spot-i-shoot-2-navy-aegis-ships-with-sm-6-kill-target-together/), which says only "simulated cruise missiles". Cite a source that names them or drop the designations.

9. **MINOR (citation). US_ESM_ALQ218 `range_vs_targets[1]` note.** It attributes "significantly enhanced ranges" and "drastic increases in power" to the Navy and RTX, but the note lists no source id, and the RTX contract page in the file (https://www.rtx.com/news/news-center/2025/05/16/rtxs-raytheon-awarded-580-million-production-contract-for-next-generation-jamme) does not contain those phrases. Add the actual source or remove the quotes.

10. **MINOR. US_RADAR_APY9 notes.** "Aerial refuelling (first delivered 2019...)" was not found. Wikipedia E-2 says the first flight with AR capability was in December 2016 and gives no 2019 delivery date (https://en.wikipedia.org/wiki/Northrop_Grumman_E-2_Hawkeye). Verify or drop the year.

11. **MINOR. US_RADAR_APY10 technology.** The June 2006 redesignation from APS-137D(V)5 is not stated on the cited Wikipedia AN/APY-10 page (https://en.wikipedia.org/wiki/AN/APY-10). The claim is plausible but unsupported by the entry's sources.

12. **MINOR. US_SAT_ISR, HawkEye 360 component.** The May 2025 FMS approval on the cited page is specifically a sale to India (https://en.wikipedia.org/wiki/HawkEye_360). Say "FMS to India". Also, the page's own launch table implies 48 satellites against the stated 45, so the count is soft.

13. **MINOR (completeness). US_DATALINK_CEC `fitted_to`.** Wikipedia's Constellation-class article lists CEC in the sensor fit (https://en.wikipedia.org/wiki/Constellation-class_frigate), but the programme was cancelled in November 2025 and no ship is in service, so leaving it out is acceptable for now. I could not verify CEC on US_LPD_SANANTONIO or US_DDG_ZUMWALT (the San Antonio article does not mention CEC). The file's `fitted_to_note` already says per-hull fit is unverified, which is the right caveat.

14. **NOTE (no change required). US_RADAR_ZPY3 `area_coverage_km2_per_sweep`.** 5,200 km2 faithfully reproduces Wikipedia, but it equals a circle of only ~41 km radius, which is implausibly small for a 360-degree AESA at 50,000+ ft. It probably describes a single high-resolution sector or image swath, not a surveillance sweep. A designer should not use it as a detection footprint. Low confidence is appropriate.

No critical findings. No non-existent or misidentified systems. Platform fits (APY-9 on E-2D only, APY-10/APS-154 on P-8A, APS-153 on MH-60R, ZPY-3 on MQ-4C, ALQ-218/ALQ-99/ALQ-249 on EA-18G) are correct.

## Resolution

Fix pass 2026-12-08. No earlier partial fix was present in the file; every change below is new. Web access: WebSearch and WebFetch both worked. Pages opened: Northrop Grumman Triton page, Wikipedia MQ-4C Triton, The Aviationist NGJ-MB IOC article, Raytheon/PR Newswire 24 Oct 2014 SM-6 engage-on-remote release, The War Zone article on the first aerial-refuelling E-2D delivery, Defence Talk 9 June 2006 AN/APY-10 nomenclature article, Wikipedia AN/APY-10 and HawkEye 360. Validator after the fix: 0 errors, 0 warnings.

1. **ZPY-3 `area_coverage_km2_per_24h`: recorded as a range.** The NG page shows "4M Sq. Miles Monitored" and says Triton "sees an area larger than the United States in a single flight". Value stays 7,000,000 km2 (Wikipedia, explicitly per 24 h). Set min 7,000,000 / max 10,360,000 (4M sq mi). Added ng-mq4c-triton. Rewrote the note: NG does not state the time basis outright, so the per-flight reading is inferred from context. Confidence stays low.
2. **NGJ-LB `frequency_min_mhz`: accepted.** The Aviationist gives the low band as "100 MHz to 2 GHz". Its 509 MHz to 18 GHz figure is for the whole family. Removed min/max (100/509). Added aviationist-ngj-mb-ioc-2025 to both LB bounds. Corrected the note. Confidence stays low.
3. **NGJ-MB frequency attribution: accepted.** The note now gives "reportedly operates from 2-6 GHz" as Wikipedia's wording, and says the Aviationist's 2-6 GHz defines the mid-band threat section, not the pod's measured coverage. The entry's band string now says "(Wikipedia)". Values unchanged.
4. **ZPY-3 `range_nm`: recorded as a range.** Wikipedia's specifications section (not the infobox) gives 8,200 nmi, and Naval Technology gives 9,950 nm maximum unrefuelled. Added min 7,400 / max 9,950 and wiki-mq4c-triton. Value 7,400 and high confidence kept: the manufacturer and Naval Technology agree, and the higher figures measure a different thing.
5. **APY-9 confidence: accepted.** `range_vs_targets[0]` raised from low to medium to match `instrumented_range_km`. Both rest on the same figure and sources.
6. **APY-10 `imaging_resolution_m`: accepted.** Set estimate=true. The note explains that the figure is carried over from the APS-137.
7. **CEC `ioc_year`: accepted.** Set estimate=true. The note now opens by saying 1996 was the planned date. Added fas-cec, which the note already relied on. Min/max 1996-2000 kept.
8. **NIFC-CA October 2014 target types: accepted, with a new source.** The Raytheon release of 24 Oct 2014 (PR Newswire) names the GQM-163A (supersonic) and BQM-74E (subsonic) targets, Chancellorsville as shooter and Sampson as spotter. Added it as raytheon-sm6-eor-2014. Designations kept.
9. **"Enhanced ranges" quotes: accepted.** The phrases are in the Aviationist article: RTX's "operating at significantly enhanced ranges" and the Navy's "drastic increases in power". The note now attributes them to the Aviationist, which is already in the entry's sources. The datum stays null.
10. **APY-9 aerial-refuelling year: accepted, with a source.** The War Zone confirms that VAW-120 took delivery of the first refuelling-capable E-2D on 9 September 2019, and gives about 4 h missions (2.5 h on station) extended to about 7 h (5 h on station). The note now adds the December 2016 first flight with the probe and the 2019 delivery. Added twz-e2d-ar-delivery-2019.
11. **APY-10 redesignation: accepted, reworded.** Defence Talk (9 June 2006) reports that the Navy gave the P-8A radar the new AN/APY-10 nomenclature. Raytheon said it had all the APS-137's capabilities but had been extensively modified. No source says it was "redesignated from APS-137D(V)5", which is a separate P-3 radar variant, so that wording was replaced. Added defencetalk-apy10-nomenclature-2006.
12. **HawkEye 360: accepted.** The description now says the FMS was to India. The satellite-count note now records the page's internal inconsistency (45 stated, 16 three-satellite clusters implying 48). Value 45 and low confidence kept.
13. **CEC `fitted_to` completeness: no change (judge agrees).** Constellation class cancelled and not in service. The existing fitted_to_note caveat stands.
14. **ZPY-3 per-sweep area: no change (note only).** Low confidence was already set.

Totals: accepted 10 (findings 2, 3, 5, 6, 7, 8, 9, 10, 11, 12); recorded as range 2 (findings 1, 4); rejected 0; no change required 2 (findings 13, 14).
