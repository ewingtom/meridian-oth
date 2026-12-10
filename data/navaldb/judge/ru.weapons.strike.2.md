# Judge report: ru/weapons.strike.2.json

Audited 2026-12-08. Independent judge. The data file was not edited.

**Web access:** yes. WebSearch was used until the shared per-turn search budget ran out (after 4 searches in this task). After that, all checks used WebFetch on pages chosen directly, mostly the cited primary and secondary pages plus a few independent pages found in the earlier searches. The CRS R45811 PDF at sgp.fas.org returned empty to the fetch tool, so that citation was not audited. The Bulletin Nuclear Notebook (premium URL) was readable.

**Validator:** `node scripts/navaldb-validate.mjs` reports 11 entries, 189 datums, 0 errors, 0 warnings.

## Verdict

This is a careful, well-sourced file. Almost every headline figure I re-derived matches top-tier or reference sources: Kh-22, Kh-32, Kh-31A/AD, Kh-59MK, Kh-101, Kh-55, Kh-58U, Bal and Poseidon. The notes are candid about disagreements and variants, and they record export-versus-domestic splits. The problems are calibration choices on contested Russian claims rather than fabricated numbers:
- The Kinzhal gets a 1,000 km "after release" range. That is a Russian propaganda claim; the independent estimate is 460-480 km.
- The Kinzhal's cruise speed is given as Mach 10. CSIS puts it at about Mach 4 after launch, with Mach 10 only as a reported peak.
- The Kh-59MK is listed in "limited service" on three Russian airframes, but no source shows it in Russian service.
- The Bastion range leaves out the Russian Defence Minister's official 350 km anti-ship / 450 km land figures.

There are also a few citations that do not themselves state the figure they are attached to. Nothing in the file describes a non-existent system, and I found no wrong guidance type or launcher count.

**Score: 8/10.**

## Figures independently checked

| Entry | Field | File value | My value | Source | Result |
|---|---|---|---|---|---|
| RU_ASM_KH22 | range_km | 500 (350-600) | FAS 460-500; Missilery 400/500/550 by launch condition; Wikipedia 600 (Kh-22M/MA); TWZ up to 217 mi (350 km) | https://nuke.fas.org/guide/russia/bomber/as-4.htm ; https://en.missilery.info/missile/x22 ; https://www.twz.com/russias-secretive-long-range-bomber-operations-against-ukraine | agree |
| RU_ASM_KH22 | speed_cruise / terminal | 3.5 / 4.6 | Missilery 3.5-4.6M; TWZ cruise Mach 3, terminal 4.15; Wikipedia max 4.6 | same + https://en.wikipedia.org/wiki/Kh-22 | agree |
| RU_ASM_KH22 | warhead_kg | 950 (900-1000) | FAS 1,000; Missilery 930-950; Wikipedia 1,000 / 960 (M/MA) | as above | agree |
| RU_ASM_KH22 | launch_weight_kg | 5780 | FAS 5,780-6,000; Wikipedia 5,820 infobox / 5,780 M/MA | as above | agree |
| RU_ASM_KH22 | rounds_per_aircraft | 1 (1-3) | TWZ "normally a single Kh-22; two or even three ... at the expense of fuel" | TWZ bomber ops | agree |
| RU_ASM_KH32 | range_km | 1000 (600-1000) | Wikipedia 600-1,000; RBTH up to 1,000; Euromaidan 600-1,000 | https://en.wikipedia.org/wiki/Kh-32 ; https://www.rbth.com/defence/2016/08/30/new-russian-cruise-missiles-to-hit-targets-from-the-stratosphere_625441 | agree |
| RU_ASM_KH32 | warhead_kg | 500 | Wikipedia 500; RBTH 500 | as above | agree |
| RU_ASM_KH32 | rounds_per_aircraft | 2 | RBTH "can carry only two" | RBTH | agree |
| RU_ASM_KH32 | ioc_year | 2016 | Wikipedia accepted 2016; Euromaidan late 2016 | as above | agree |
| RU_ASM_KH32 | length_m / diameter_m | 11.65 / 0.92 | Wikipedia Kh-32 gives no dimensions, only "externally identical" to Kh-22 | https://en.wikipedia.org/wiki/Kh-32 | figure plausible; citation weak |
| RU_ASM_KH31 | range_km (AD) | 160 (120-160) | Missilery 120-160 km for Kh-31AD | https://en.missilery.info/missile/x31a | agree (but see citation audit) |
| RU_ASM_KH31 | warhead / weight / length (AD) | 110 / 715 / 5.34 | Missilery 110 / 715 / 5,340 mm | same | agree |
| RU_ASM_KH31 | Kh-31A range / min | 70 / 7.5 | Wikipedia 70 / 7.5; Missilery 70 / 5-7 | https://en.wikipedia.org/wiki/Kh-31 | agree |
| RU_ASM_KH31 | ioc_year | 1989 | Wikipedia: A 1989, P 1988 | same | agree |
| RU_ASM_KH59MK | range_km | 285 | Missilery 285; Army Recognition 285; Wikipedia 285 | https://en.missilery.info/missile/x59mk ; https://www.armyrecognition.com/archives/archives-naval-defense/naval-defense-2016/chinas-plan-received-about-200-kh-59mk-anti-ship-missiles-for-su-30mk2-by-end-2015 | agree |
| RU_ASM_KH59MK | warhead / weight | 320 / 930 | Missilery 320 / not more than 930; Wikipedia 320 / 930 | same | agree |
| RU_ASM_KH59MK | speed | 0.85 (0.72-0.9) | Missilery 900-1,050 km/h; Army Recognition max 0.9; Wikipedia 0.72-0.88 | same | agree |
| RU_ASM_KH59MK | status / carried_by | limited service; Su-30SM, Su-34, Su-24M | No source shows the anti-ship MK in Russian service; Army Recognition says only that it was developed for Su-30 and exported to China | Army Recognition page above | disagree (major) |
| RU_ALBM_KINZHAL | range_km | 2000 (460-2000) | CSIS 1,500-2,000; Nuclear Notebook up to 2,000 (MiG-31K, includes aircraft radius); Wikipedia est. 460-480 after release | https://missilethreat.csis.org/missile/kinzhal/ ; https://thebulletin.org/premium/2026-05/russian-nuclear-weapons-2026/ ; https://en.wikipedia.org/wiki/Kh-47M2_Kinzhal | agree as a "system reach" figure |
| RU_ALBM_KINZHAL | range_after_release_km | 1000 (460-1000) | Wikipedia est. 460-480; TWZ: Russian *claim* of >1,000 km launch distance, Butowski's own estimate for a second strike 186-249 mi (300-400 km) | Wikipedia; TWZ bomber ops | disagree (major: value set at the Russian claim) |
| RU_ALBM_KINZHAL | speed_cruise_mach | 10 (4-10) | CSIS: "Mach 4 after launch, with reported speeds of up to Mach 10" | CSIS | disagree (major: peak claim used as cruise value) |
| RU_ALBM_KINZHAL | speed_terminal_mach | 3.6 | Wikipedia: Patriot operator, ~1,240 m/s (Mach 3.6) | Wikipedia | agree |
| RU_ALBM_KINZHAL | warhead / weight / L / D | 480 / 4300 / 8.0 / 1.0 | CSIS 480 / ~4,300 / 8.0 / 1.0; Wikipedia 7.2 m, 1.2 m (est.) | CSIS; Wikipedia | agree |
| RU_ALBM_KINZHAL | ioc_year | 2017 | Wikipedia Dec 2017; CSIS in service 2017- | as above | agree |
| RU_ALBM_KINZHAL | rounds_per_aircraft | 1 | Nuclear Notebook: MiG-31K cannot also carry its AAMs; Tu-22M3M "up to four ... remains to be seen" | Bulletin | agree |
| RU_LACM_KH101 | range_km | 3500 (2500-4500) | CSIS 2,500-2,800 reported, 4,500 MoD claim; Wikipedia ~3,500; TWZ ~2,175 mi (3,500 km); TWZ 2024 article 1,870-2,480 mi | https://missilethreat.csis.org/missile/kh-101-kh-102/ ; https://en.wikipedia.org/wiki/Kh-101 ; https://www.twz.com/air/russia-now-firing-kh-101-cruise-missiles-modified-with-two-warheads-at-ukraine | agree |
| RU_LACM_KH101 | speed cruise / max | 0.58 / 0.78 | CSIS cruise 0.58, max 0.78; Wikipedia 0.57-0.59 cruise | same | agree |
| RU_LACM_KH101 | warhead_kg | 450 (400-450) | CSIS 450; Wikipedia 400 (rising to ~800 kg on twin-warhead variant from 2024); TWZ ~1,000 lb | same | agree |
| RU_LACM_KH101 | launch_weight / length / dia | 2400 / 7.45 / 0.51 | CSIS 2,300-2,400 / 7.45 / 0.51; Wikipedia 2,200-2,400 / 7.45 | same | agree |
| RU_LACM_KH101 | rounds_per_aircraft | 8 (8-12) | Wikipedia: Tu-95MS 8 on pylons, Tu-160 12; Bulletin Tu-95MSM 8 AS-23B externally | Wikipedia; Bulletin | agree |
| RU_LACM_KH101 | ioc_year | 2012 | CSIS: IOC Aug 2003, entered service 2012; Wikipedia accepted 2012 | same | agree |
| RU_LACM_KH55 | range_km | 2500 | CSIS 2,500; Missilery 2,500 (Kh-55), 3,500 (SM), 2,000 (Kh-555) | https://missilethreat.csis.org/missile/kh-55/ ; https://en.missilery.info/missile/x55 | agree |
| RU_LACM_KH55 | warhead_kg | 410 | CSIS 410 kg payload; Missilery 410 | same | agree |
| RU_LACM_KH55 | launch_weight / length / dia | 1210 / 6.04 / 0.514 | CSIS 1,210 / 6.04 / 0.514; Missilery 1,185 / 5.88 | same | agree |
| RU_LACM_KH55 | cep_m | 25 | CSIS 25; Missilery <=100 (Kh-55), ~20 (Kh-555) | same | agree |
| RU_LACM_KH55 | Kh-555 range / weight | 3500 (2000-3500) / 1280 | Missilery 2,000 / 1,280 | Missilery | agree (disagreement recorded) |
| RU_ARM_KH58 | range_km | 250 (120-250) | Wikipedia Kh-58U 250, Kh-58 120; Missilery 245-250 from 10 km | https://en.wikipedia.org/wiki/Kh-58 ; https://en.missilery.info/missile/x58u | agree |
| RU_ARM_KH58 | warhead / weight / speed | 149 / 650 / 3.6 | Wikipedia 149 / 650 / Mach 3.6; Missilery 149 / 640-650 / 4,200 km/h | same | agree |
| RU_ARM_KH58 | carried_by Su-35S / Su-30SM | listed | Wikipedia does not list them; secondary reporting of a Nov 2022 think-tank (RUSI) report says Su-30SM and Su-35 fire Kh-31P and Kh-58 | Wikipedia Kh-58; EurAsian Times result https://eurasiantimes.com/russias-new-anti-radiation-missile-possibly-supersonic-death-kh-31-harm-highly-effectiveness-in-ukraine | agree (via RUSI) |
| RU_CDS_BASTION | range_km | 300 (300-600) | CSIS 300 default / 120 low; Wikipedia Bastion 120-300; P-800 article 600 domestic; Shoigu (Dec 2016) 350 km vs ships, ~450 km vs land; TASS 2023 "about 500 km" | https://missilethreat.csis.org/missile/ss-n-26/ ; https://armyrecognition.com/focus-analysis-conflicts/army/conflicts-in-the-world/syria-conflict-news/bastion-coastal-defense-missile-system-proves-land-attack-capability-in-syria-52511161 ; https://tass.com/defense/1637051 | partially agree (official 350 km omitted) |
| RU_CDS_BASTION | range_lo_lo_km | 120 | CSIS 120; Wikipedia 120 | same | agree |
| RU_CDS_BASTION | speed cruise / terminal | 2.5 / 2.0 | CSIS 750 m/s (M2.2) / 680 m/s (M2); Wikipedia Bastion M2.5; P-800 M2.6 | same | agree |
| RU_CDS_BASTION | warhead_kg | 250 (200-300) | CSIS 200 HE / 250 SAP; P-800 300 national; United24 up to ~300 | same + https://united24media.com/war-in-ukraine/ukraine-hits-russias-bastion-launch-sites-in-crimea-used-to-fire-oniks-and-zircon-missiles-21731 | agree |
| RU_CDS_BASTION | launchers / missiles | 4 launchers x 2 | Wikipedia 4 launchers, 2 missiles each; United24 two Oniks per launcher | Wikipedia; United24 | agree |
| RU_CDS_BAL | range_km | 260 (120-300) | TASS: Kh-35 120, Kh-35U 260, upgraded Kh-35E 300; Missilery Bal-E 7-260; Wikipedia 260 | https://tass.com/defense/1351175 ; https://en.missilery.info/missile/bal-e ; https://en.wikipedia.org/wiki/Kh-35 | agree |
| RU_CDS_BAL | min_range / salvo / reload | 7 / 32 / 30-40 min | Missilery 7 km, 32 missiles, 3 s interval, 30-40 min reload | Missilery | agree |
| RU_CDS_BAL | warhead / weight | 145 / 670 | Wikipedia 145; 670 kg Kh-35U surface with booster | Wikipedia | agree |
| RU_CDS_BAL | ioc_year | 2008 | Wikipedia 2008; Missilery 2008 | same | agree |
| RU_UUV_POSEIDON | range_km | 10000 | Army Recognition ~10,000 km | https://www.armyrecognition.com/news/navy-news/2026/khabarovsk-nuclear-submarine-poseidon-sea-trials | agree |
| RU_UUV_POSEIDON | speed_kn / depth | 70 / 1000 | H I Sutton 70 kn, >1,000 m; Army Recognition 60-70 kn, ~1,000 m | http://www.hisutton.com/Poseidon_Torpedo.html ; Army Recognition | agree |
| RU_UUV_POSEIDON | length / diameter | 20 (16-24) / 2000 mm | Sutton 24 m est. (imagery 18-19 m), 2 m; Army Recognition ~20 m (16-24), 1.8-2.0 m | same | agree |
| RU_UUV_POSEIDON | yield | 2 Mt (2-25) | Sutton 2 Mt; Army Recognition up to 2 Mt to 20-25 Mt | same | agree |
| RU_UUV_POSEIDON | rounds_per_submarine | 6 (4-8) | Bulletin: Belgorod up to six, Khabarovsk up to six; Army Recognition: Belgorod four in current configuration | Bulletin; Army Recognition | agree |
| RU_UUV_POSEIDON | status | in development | Bulletin: not believed operational as of March 2026, delivery scheduled 2027; Khabarovsk on sea trials from 17 Aug 2026 | Bulletin; Army Recognition | agree |

## Citation audit

| Datum | Cited source | Does the page state it? |
|---|---|---|
| KH22 range 460-500 / launch weight | fas-as4 | Yes (460-500 km; 5,780-6,000 kg) |
| KH22 launch-condition range table | missilery-x22 | Yes (400/500/550 km) |
| KH22 range 350 km and rounds per aircraft | twz-bomber-ops-2022 | Yes ("up to 217 miles"; one normally, two or three at the expense of fuel) |
| KH32 rounds_per_aircraft 2, weight ~6 t | rbth-kh32-2016 | Yes |
| KH32 length/diameter | wiki-kh32 | **No.** The page gives no dimensions, only "externally identical" to the Kh-22 |
| KH31 range 160 (Kh-31AD) | missilery-x31a, wiki-kh31 | Missilery yes. **Wikipedia gives 120-160 km only for the Kh-31PK**, not the AD |
| KH59MK range/warhead | armyrec-kh59mk-china-2016 | Yes (285 km, 320 kg, Mach 0.9) |
| KINZHAL warhead 480 / weight 4,300 / length 8.0 / diameter 1.0 | csis-mt-kinzhal | Yes |
| KINZHAL range_after_release 1,000 | twz-bomber-ops-2022 | States only that Russia *claimed* a launch from >1,000 km. That is a claim, not an estimate of missile range |
| KH101 speed / weight / length / dia | csis-mt-kh101 | Yes |
| KH101 range | twz-kh101-two-warheads-2024 | Yes (1,870-2,480 mi) |
| KH55 range/warhead/weight/CEP | csis-mt-kh55 | Yes |
| KH58 range/warhead/weight | wiki-kh58, missilery-x58u | Yes |
| BASTION range 300 / 120 lo-lo / speed | csis-mt-ss-n-26 | Yes |
| BAL range 120/260/300 | tass-bal-500km-2021 | Yes |
| BAL min range, salvo, reload | missilery-bal-e | Yes |
| POSEIDON launch_weight 100 t | hisutton-poseidon (among others) | **Partly.** Sutton gives ~100 t only for the seabed Skif variant, not for the torpedo; Wikipedia/Army Recognition carry the figure |
| POSEIDON range 10,000 / status / Belgorod 6 | armyrecognition-khabarovsk-trials-2026, bulletin-nn-russia-2026 | Yes |
| KINZHAL CRS citations | crs-r45811 | Not auditable (PDF returned empty to the fetch tool) |

19 citations audited: 16 fully supported, 3 do not support the figure they are attached to (Kh-32 dimensions via wiki-kh32, Kh-31AD range via wiki-kh31, Poseidon launch weight via hisutton-poseidon). The Kinzhal 1,000 km citation states a claim, not a measurement; I count it as a calibration finding.

## Calibration audit

- Most labels are deserved. Russian performance figures are almost all marked `estimate: true`, and disagreements are recorded as min/max with notes.
- **Kinzhal `range_after_release_km` = 1,000.** The value is the Russian claimed launch distance, at the top of the bracket. The only independent technical estimate is 460-480 km, and Butowski's own estimates of actual launch distances were 300-400 km. The note itself calls this "the figure a simulation should apply", so the chosen value overstates the threat by roughly 2x.
- **Kinzhal `speed_cruise_mach` = 10.** CSIS states about Mach 4 after launch, with Mach 10 only "reported". A peak claim stored as a cruise speed is misleading for a sim.
- **Kh-59MK `status` "limited service"** and three Russian carriers. The entry's own note admits no source documents Russian service. "Export only" or unknown status, with an empty or caveated carried_by, would be more honest. Its `ioc_year` (2008) is the start of exports to China, not a Russian IOC, and is marked `estimate: false`.
- **Bastion range.** The note says figures above 300 km rest only on reliability-C Russian-press claims. In fact Russian Defence Minister Shoigu officially stated 350 km against ships and almost 450 km against land targets (Dec 2016), and TASS (2023) gives about 500 km. The domestic 3M55, not the export Yakhont, is the Russian round, so 300 km is an export figure.
- Kh-31 `speed_cruise_mach` max 3.5 is the MA-31 target drone at altitude, applied to the AD. This is acceptable as a bracket, but the AD has no published speed.

## Findings

1. **major** RU_ALBM_KINZHAL.range_after_release_km: the value of 1,000 km is the Russian combat-launch claim, not an estimate. The independent estimate is 460-480 km (https://en.wikipedia.org/wiki/Kh-47M2_Kinzhal), and TWZ's Butowski estimated actual launches at 300-400 km (https://www.twz.com/russias-secretive-long-range-bomber-operations-against-ukraine). Correction: value ~480, min 300, max 1000 (claim), confidence low.
2. **major** RU_ALBM_KINZHAL.speed_cruise_mach: Mach 10 is a reported peak. CSIS gives Mach 4 after launch (https://missilethreat.csis.org/missile/kinzhal/). Correction: value ~4-5.5, max 10 as claim.
3. **major** RU_ASM_KH59MK.status / carried_by: no source shows the anti-ship Kh-59MK in Russian service. Army Recognition documents only export to China (https://www.armyrecognition.com/archives/archives-naval-defense/naval-defense-2016/chinas-plan-received-about-200-kh-59mk-anti-ship-missiles-for-su-30mk2-by-end-2015). Correction: mark status as export/unconfirmed in Russian service and drop or explicitly caveat the Su-30SM/Su-34/Su-24M carriers. ioc_year 2008 is an export date, so set estimate=true or null.
4. **minor** RU_CDS_BASTION.range_km: the official Russian MoD figure of 350 km vs ships / ~450 km land (https://armyrecognition.com/focus-analysis-conflicts/army/conflicts-in-the-world/syria-conflict-news/bastion-coastal-defense-missile-system-proves-land-attack-capability-in-syria-52511161) and TASS's ~500 km (https://tass.com/defense/1637051) are omitted. The note's claim that only reliability-C sources give more than 300 km is wrong. Suggest value 350 for Russian service rounds (300 = export Yakhont).
5. **minor** RU_ASM_KH32.length_m / diameter_m: wiki-kh32 gives no dimensions (https://en.wikipedia.org/wiki/Kh-32). Cite wiki-kh22 ("externally identical") only, and keep confidence low.
6. **minor** RU_ASM_KH31.range_km: wiki-kh31 gives 120-160 km for the Kh-31PK, not the Kh-31AD (https://en.wikipedia.org/wiki/Kh-31). Remove that source from this datum.
7. **minor** RU_UUV_POSEIDON.launch_weight_kg: H I Sutton gives ~100 t only for the Skif seabed variant (http://www.hisutton.com/Poseidon_Torpedo.html). Remove or qualify the hisutton-poseidon citation.
8. **minor** RU_ASM_KH31.speed_cruise_mach max 3.5 / terminal 2.7 derive from the MA-31 target and Kopp, not from Kh-31AD data. The note discloses this; a lower confidence would be appropriate.

Confirmed: all other checked figures, listed in the table above, agree with independent sources.

## Resolution

Resolved 2026-12-08. Every judge evidence URL and the relevant original citations were reopened with WebFetch. The shared WebSearch budget was used up partway through, so the rest of the checking used WebFetch on pages chosen directly (Wikipedia, CSIS, TWZ, Army Recognition, TASS, Missilery.info, Covert Shores, Militarnyi). Validator: 0 errors, 0 warnings.

1. **RU_ALBM_KINZHAL.range_after_release_km: accepted.** Wikipedia gives an estimated 460-480 km. TWZ reports the Russian MoD claim of a launch from "more than 1,000 km" against Delatyn, plus launches from over Crimea at 186-249 miles (about 300-400 km). New datum: value 480, min 300, max 1,000 (labelled as a claim), confidence low, estimate true. The note now says the 1,000 km figure should not be used as the planning value.
2. **RU_ALBM_KINZHAL.speed_cruise_mach: accepted.** CSIS gives Mach 4 after launch and says it "may reach" Mach 10. Militarnyi gives Mach 5.5 in the manoeuvring phase, roughly halving near the target. New datum: value 5.5 (mid-course), min 4, max 10 (claimed peak), confidence low. Militarnyi is now the lead source.
3. **RU_ASM_KH59MK.status / carried_by / ioc_year: accepted, with carried_by caveated rather than emptied.** Army Recognition, Wikipedia and Missilery.info document only exports to China for the Su-30MK2 (from 2008, about 200 missiles by end-2015). Missilery.info says only that the missile is "part of the armament of Su-30 type aircraft systems", and none of the three shows Russian service. Changes:
   - status is now "export only (China, Su-30MK2, from 2008); Russian service unconfirmed".
   - carried_by is kept, because ru/platforms.aircraft.1.json loadouts reference this weapon. An explicit CARRIED_BY CAVEAT in notes says the list models a hypothetical fit, not a documented one.
   - ioc_year 2008 is now estimate=true, with a note that it is the export-delivery start, not a Russian IOC.
4. **RU_CDS_BASTION.range_km: accepted.** Army Recognition confirms Shoigu's official figures: 350 km against ships and almost 450 km against land targets (15 Nov 2016 strikes; article dated 6 Dec 2016). TASS (23 June 2023) gives about 500 km. New datum: value 350, min 300 (export Yakhont / declared figure), max 600 (unchanged; Wikipedia P-800 domestic Oniks). Two source records were added: armyrec-bastion-syria-2016 and tass-bastion-500km-2023. The note's incorrect claim that only reliability-C sources exceed 300 km has been removed.
5. **RU_ASM_KH32.length_m / diameter_m: accepted in part.** wiki-kh32 does give no dimensions. However, it is the page that says the Kh-32 "uses the same body as the Kh-22 with externally identical dimensions" (tagged citation needed); the Kh-22 article does not say this. The judge's suggestion to cite wiki-kh22 for the shared-body statement is therefore wrong. Changes:
   - wiki-kh22 (11.65 m, 92 cm, both confirmed) is now the lead source for the figures.
   - wiki-kh32 is kept only for the shared-body statement, and the notes say which source gives what.
   - Confidence stays low.
6. **RU_ASM_KH31.range_km: accepted.** Wikipedia gives 120-160 km only for the Kh-31PK and no Kh-31AD range. wiki-kh31 has been removed from this datum, which now cites missilery-x31a alone (that page confirms 120-160 km for the AD). The stray "Wikipedia 70 km" aside has also been removed from the note.
7. **RU_UUV_POSEIDON.launch_weight_kg: accepted.** Covert Shores gives "possibly 100 tons" only for the Skif seabed system. hisutton-poseidon has been removed from this datum, and the note explains why.
8. **RU_ASM_KH31.speed_cruise_mach / speed_terminal_mach: accepted.** Missilery.info gives no AD speed: its 600-700 m/s average and 1,000 m/s maximum are not assigned to a variant. Mach 2.7 and 3.5 are MA-31 target-drone figures. Both data are now confidence low, and their notes state that the figures are Kh-31A/MA-31 derived. The values are unchanged.
