# Judge report: cn/weapons.asw.2.json (CN_DECOY_ACOUSTIC)

Judge pass: 2026-12-08. Validator: `node scripts/navaldb-validate.mjs` gives 1 entry, 8 datums (high 0 / medium 3 / low 5; 7 estimates; 5 null), 0 errors, 0 warnings.

**Research limitation:** WebSearch was unavailable for this pass. The shared per-turn search budget was already used up on the first query. All checks below were made with WebFetch on pages I chose myself: the cited pages, plus the Naval Technology, Wikipedia and Seaforces pages for the related classes. I could not search independently for other sources such as Janes, Naval News or CCTV footage. The South China Morning Post article behind the Fujian anti-torpedo claim refused the fetch (HTTP 403), as it did for the researcher.

## Verdict

This is a careful, honest bucket entry that does not invent figures. Every non-null number (24 cells, 6 tubes, 324 mm) appears on the page it cites, and the nulls are justified: no public source gives tow length, decoy count, round load-out or ATT performance. The caveats are correct and stated clearly. The "Type 562" designation rests only on unreferenced C-grade listings, and the Type 726 anti-submarine rocket is a hard-kill round, not a decoy. No critical errors were found. The problems are scope and calibration:
- The entry records a Type 726 launcher property (`decoy_rocket_launcher_cells`), which belongs on CN_DECOY_726.
- It claims "older ships carry 18-tube Type 726-4 launchers" without noting that Chinese Wikipedia gives the Type 054A two 24-cell 726-4A launchers.
- It lists `submarine` as a launch platform although no submarine is in `carried_by` and no submarine fit is sourced.
- It marks the whole bucket `operational` and puts the Type 054A in `carried_by` on C-grade evidence only.

Score: 8/10.

## Figures independently checked

| Entry | Field / claim | File value | My value | Source URL | Result |
|---|---|---|---|---|---|
| CN_DECOY_ACOUSTIC | decoy_rocket_launcher_cells (Type 055) | 24 | "24-cell launchers", four Type 726-series | https://www.twz.com/our-most-detailed-look-yet-at-chinas-type-055-super-destroyer | agree |
| CN_DECOY_ACOUSTIC | Type 055 launcher count | 4 | 4 ("the four Type 726-series defensive launchers") | same | agree |
| CN_DECOY_ACOUSTIC | Type 726 can fire ASW rockets against subs, torpedoes and divers | stated | "anti-submarine rockets with small depth charges ... to engage submarines, incoming torpedoes, and combat divers" | same | agree |
| CN_DECOY_ACOUSTIC | decoy_rocket_launcher_cells (Type 054B) | 24, two launchers | 24-cell Type 726 launchers, one each side aft; "anti-submarine rockets armed with small depth charges" | https://www.twz.com/news-features/chinese-navy-commissions-first-type-054b-frigate | agree |
| CN_DECOY_ACOUSTIC | anti_torpedo_launcher_tubes (Fujian) | 6 | "6-cell 324mm anti-torpedo launcher" | https://idsa.in/publisher/issuebrief/chinas-fujian-aircraft-carrier-a-technological-leap-in-shipbuilding | agree |
| CN_DECOY_ACOUSTIC | anti_torpedo_launcher_tubes (Fujian) | 6 | "Six-tube 324 mm anti-torpedo torpedo (ATT)", citing SCMP of 3 July 2026 | https://en.wikipedia.org/wiki/Chinese_aircraft_carrier_Fujian | agree |
| CN_DECOY_ACOUSTIC | anti_torpedo_launcher_calibre_mm | 324 | 324 mm (both pages above) | same two URLs | agree |
| CN_DECOY_ACOUSTIC | Fujian 12-cell anti-swimmer grenade launcher | stated | "12-cell anti-swimmer grenade launcher" | idsa.in URL above | agree |
| CN_DECOY_ACOUSTIC | Type 054B stern ports for towed sonars and decoys | stated, citing USNI Proceedings, March 2025 | "ports for deploying towed sonars and decoys", ref. USNI Proceedings, March 2025 | https://en.wikipedia.org/wiki/Type_054B_frigate | agree |
| CN_DECOY_ACOUSTIC | Type 562 underwater acoustic countermeasure system on the 054A | listed, unreferenced | "562型水声对抗系统" with no inline citation | https://zh.wikipedia.org/wiki/054A型护卫舰 | agree |
| CN_DECOY_ACOUSTIC | Type 562 on Seaforces | listed | "Type 562 underwater acoustic countermeasure system" | https://www.seaforces.org/marint/China-Navy-PLAN/Frigates/Type-054A-Jiangkai-II-class.htm | agree |
| CN_DECOY_ACOUSTIC | Type 052D: four 18-tube decoy launchers, no torpedo decoy | stated | "four 18-tube launchers for firing decoy rockets"; no torpedo decoy | https://www.naval-technology.com/projects/luyang-052d-destroyers/ | agree |
| CN_DECOY_ACOUSTIC | Song class sonar does torpedo approach warning | stated | "The sonar array also performs underwater communication and torpedo approach warning functions." | https://www.naval-technology.com/projects/song/ | agree |
| CN_DECOY_ACOUSTIC | "Older ships carry 18-tube Type 726-4 launchers" (054A example) | 18 | English Wikipedia and Seaforces give 2 x 18-tube Type 726-4. Chinese Wikipedia gives "24联装H/RJZ-726-4A型干扰发射装置×2" (two 24-cell). | https://en.wikipedia.org/wiki/Type_054A_frigate ; https://zh.wikipedia.org/wiki/054A型护卫舰 | sources disagree; not recorded |

14 figures checked; 13 confirmed; 1 disputed.

## Citation audit

| Source id | URL opened | Supports the claim? |
|---|---|---|
| twz-type055-detailed-look | yes | Yes: 24 cells, 4 launchers, ASW rockets against subs, torpedoes and divers. |
| twz-054b-2025 | yes | Yes: 24-cell Type 726, one each side, ASW rockets with small depth charges. It does not mention towed decoys; the file correctly takes that from Wikipedia instead. |
| idsa-fujian-issue-brief-2025 | yes | Yes: 6-cell 324 mm anti-torpedo launcher and 12-cell anti-swimmer grenade launcher. The page is dated 17 Dec 2025, which matches the file. |
| wiki-fujian | yes | Yes: six-tube 324 mm ATT, citing Liu Zhen, SCMP, 3 July 2026. |
| wiki-type-054b | yes | Yes: stern ports for towed sonars and decoys, citing USNI Proceedings, March 2025. |
| zhwiki-type054a | yes | Yes: Type 562 listed with no reference. |
| seaforces-type-054a | yes | Yes. |
| wiki-type-054a | yes | Yes: no Type 562 or acoustic countermeasure mentioned (the negative finding holds). |
| navaltech-type052d | yes | Yes: four 18-tube decoy launchers; no torpedo decoy. |
| navaltech-song | yes | Yes: torpedo approach warning. |
| navaltech-type055 | yes | Yes: Type 726-4 decoy launchers, no torpedo decoy (negative finding holds). |
| wiki-sonar-decoy | yes | Yes: no Chinese system listed; MG-74 on Akula (external REPS-324 tubes) and Delta IV (533 mm tubes). |

12 citations audited, 0 failed. SCMP (3 July 2026) is not cited directly; the fetch returned 403.

## Findings

1. **Minor: the 18-tube claim hides a source disagreement.** The `decoy_rocket_launcher_cells` note says "Older ships carry 18-tube Type 726-4 launchers". For the Type 054A, Chinese Wikipedia lists two 24-cell H/RJZ-726-4A launchers, while English Wikipedia and Seaforces list 2 x 18-tube Type 726-4. Correction: say the 054A count is disputed (18 or 24) and leave the resolution to the CN_DECOY_726 entry. Evidence: https://zh.wikipedia.org/wiki/054A型护卫舰
2. **Minor: a launcher property is recorded in the decoy entry.** `decoy_rocket_launcher_cells = 24` is a property of the Type 726 launcher (CN_DECOY_726), and the round it relates to is a hard-kill depth-charge rocket, not an acoustic decoy. Leaving it here risks double-counting or the simulation treating the 24 cells as acoustic-decoy capacity. Correction: move the datum to CN_DECOY_726 or keep only a cross-reference. Evidence: https://www.twz.com/our-most-detailed-look-yet-at-chinas-type-055-super-destroyer
3. **Minor: `submarine` is listed as a launch platform with nothing behind it.** No submarine is in `carried_by`, and the notes say no submarine decoy fit is documented. Correction: drop `submarine` or mark it explicitly as an assumption. Evidence: https://en.wikipedia.org/wiki/Sonar_decoy (no Chinese system listed)
4. **Minor: the Type 054A fit rests on C-grade sources only.** `carried_by` includes CN_FFG_054A on two unreferenced listings (Chinese Wikipedia and Seaforces, which probably mirror each other), and `status` is "operational" for the whole bucket. The fit_evidence entry is correctly marked low confidence, but `carried_by` and `status` show no doubt at all. Correction: add a note to `carried_by` that the 054A fit is unconfirmed. Evidence: https://zh.wikipedia.org/wiki/054A型护卫舰
5. **Minor: the Fujian ATT is only reported, not proven operational.** The 6-tube and 324 mm figures are confirmed by both cited sources, but both trace to PRC imagery and commentary, and the SCMP article frames it as a question ("Will China's Fujian be the first carrier..."). Medium confidence with estimate=true is acceptable. Correction: the note should say clearly that "anti-torpedo" is an analyst identification, as it largely does already. Evidence: https://en.wikipedia.org/wiki/Chinese_aircraft_carrier_Fujian

No critical or major findings.

## Resolution

Fix pass: 2026-12-08. Before editing, I re-checked the file; none of the five findings had been dealt with yet. I re-opened Chinese Wikipedia (054A型护卫舰) and English Wikipedia (Type 054A frigate). Chinese Wikipedia gives "24联装H/RJZ-726-4A型干扰发射装置×2" and lists 562型水声对抗系统. English Wikipedia gives "2 × Type 726-4 18-tube decoy rocket launchers" and no acoustic countermeasure. One WebSearch on "Type 562" turned up only forum and hobbyist mentions of a 054A towed torpedo decoy and an "H/SJK-562" designation. The one document-like hit, a clashofarms.com PDF, returned HTTP 404, so I added no new source. After the fixes the validator reports 0 errors and 0 warnings.

1. **18- versus 24-tube dispute: accepted.** The `decoy_rocket_launcher_cells` note now says the 054A count is disputed: 2 x 18 per English Wikipedia and Seaforces, 2 x 24 (726-4A) per Chinese Wikipedia, quoted. It leaves the resolution to CN_DECOY_726. I added wiki-type-054a, zhwiki-type054a and navaltech-type052d to the datum's sources.
2. **Launcher property in the decoy entry: accepted in part.** I kept the datum (value 24, still correctly sourced), because this pass may only touch this file and so cannot move the datum to CN_DECOY_726. The note now opens with "CROSS-REFERENCE ONLY - NOT ACOUSTIC-DECOY CAPACITY". It says the cells are shared with chaff, IR and RF rounds, that the rocket is a hard-kill round, and that the simulation must not count the cells as acoustic-decoy capacity or count them twice alongside CN_DECOY_726.
3. **`submarine` launch platform: accepted.** I removed `submarine` from `launch_platforms`. `variants_note` now explains why: no sourced submarine fit, and any submarine decoy in the game is a flagged assumption.
4. **054A fit rests on C-grade sources: accepted.** I added `carried_by_note`, which flags the CN_FFG_054A fit as unconfirmed, states the basis for each platform, and says that `operational` describes the bucket as a whole, not any confirmed system. I also extended the 054A fit_evidence entry with the result of the search. `status` stays `operational`, because the stern decoy ports on the 054B are sourced.
5. **Fujian ATT is an analyst identification: accepted.** The `anti_torpedo_launcher_tubes` note now says plainly that "anti-torpedo" is an analyst identification, not an official one, and that operational status is unproven. The values (6 tubes, 324 mm, medium confidence, estimate) are unchanged.
