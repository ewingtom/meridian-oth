# Judge report: cn/visual.4.json (China, aircraft and helicopter visual references)

Judge run: 2026-12-08. Web access: yes. WebFetch worked throughout. The shared WebSearch budget for this run was already used up when I started, so every check below was done by opening pages I chose myself (Wikipedia, the Huitong Chinese Military Aviation pages, The War Zone, Naval News, Army Recognition, The Star/SCMP, Global Times). Validator: `node scripts/navaldb-validate.mjs data/navaldb/cn/visual.4.json` returned 13 entries, 28 datums, 0 errors, 0 warnings.

## Verdict

This is a careful, honestly sourced visual file. All 28 numeric datums are Wikipedia dimensions, labelled `low` as SCHEMA requires for C-only sources, and every one matched the cited Wikipedia page exactly. Nearly all the descriptive claims attributed to Huitong, TWZ, Naval News, SCMP/The Star and Army Recognition appear on those pages, including some unusually specific ones: the 11-hardpoint JH-7A layout, the 4-versus-6 YJ-12 loads on the H-6J, the H-6J's eight wing stations against six on the H-6K, the KJ-600 CEC bulge on aircraft 10/11/81, the November 2026 KJ-500 datalink antenna, the 25-round Z-20F sonobuoy box and the 30 sonobuoy holes on the Z-18F ramp. I found no critical errors. These are the problems:
- One recognition "tell" is wrong. Pakistan's J-10CE does not as a rule wear maritime camouflage; Huitong says the first batch is JF-17-style grey.
- Seven `confusable_with` platform ids do not exist in roster.json.
- A few claims go beyond what their sources say: Z-20F aboard Fujian and Type 075, the Y-9Z "canoe fairing", KD-21 on the H-6K, and the Z-9D YJ-9 stated as fact.
- The KJ-600 dimensions were left out even though Wikipedia gives them.
- One source disagreement is hidden: JH-7A hardpoints are 11 per Huitong but 9 per the Wikipedia infobox.

Score: 8/10.

## Figures independently checked

| Entry | Field | File value | Judge value | Source | Result |
|---|---|---|---|---|---|
| CN_FTR_J10 | length / span / height | 16.9 / 9.8 / 5.7 m | 16.9 / 9.8 / 5.7 m (J-10C) | https://en.wikipedia.org/wiki/Chengdu_J-10 | agree |
| CN_FTR_J10 | hardpoints | 11 (6 wing, 2 intake, 3 fuselage) | 11 (6/2/3) | https://en.wikipedia.org/wiki/Chengdu_J-10 | agree |
| CN_FTR_J10 | gun | GSh-23 under port intake | same | https://en.wikipedia.org/wiki/Chengdu_J-10 | agree |
| CN_FTR_J10 | naval J-10AH/SH | ~16 + 8, Feb 2023 transfer rumour | ~16 J-10AH + 8 J-10SH, 83x4x; transfer only a rumour | https://chinese-military-aviation.blogspot.com/p/fighters-ii.html | agree |
| CN_FTR_J10 | J-10C IRST | not mentioned by Huitong | IRST described only for J-10B | Huitong fighters page; Wikipedia | agree |
| CN_FTR_J10 | J-10CE paint tell | green-grey/sky-blue maritime camo | first batch JF-17-style light/medium grey; only some (Aug 2022) dark green/light blue | https://chinese-military-aviation.blogspot.com/p/fighters-ii.html | **disagree** |
| CN_STK_JH7A | length / span / height | 22.32 / 12.8 / 6.22 m | 22.32 / 12.8 / 6.22 m | https://en.wikipedia.org/wiki/Xi%27an_JH-7 | agree |
| CN_STK_JH7A | hardpoints | 11 (6/2/2/1) | Huitong 11 (6/2/2/1); Wikipedia infobox 9 (6/2/1) | https://chinese-military-aviation.blogspot.com/p/attack-aircraft.html ; https://en.wikipedia.org/wiki/Xi%27an_JH-7 | agree with cited source; disagreement not recorded |
| CN_STK_JH7A | PLAAF paint | medium blue | "medium-blue color scheme" | Huitong attack page | agree |
| CN_STK_JH7A | ex-PLAN yellow serials Aug 2024 | 72x7x, 70x7x, 64x6x, 74x0x | same | Huitong attack page | agree |
| CN_BMR_H6K/J/N | length / span / height | 34.8 / 33 / 10.36 m | 34.8 / 33 / 10.36 m (baseline H-6) | https://en.wikipedia.org/wiki/Xi%27an_H-6 | agree |
| CN_BMR_H6K | underwing pylons | 6 | 6 | Huitong attack page; Wikipedia H-6 | agree |
| CN_BMR_H6K | KD-20 / YJ-12 loads | 6 KD-20 or 4 YJ-12 | Huitong: 6 KD-20; 4 YJ-12 (Apr 2020). Wikipedia: up to 6 YJ-12 | Huitong attack page; Wikipedia H-6 | agree with Huitong; Wikipedia differs |
| CN_BMR_H6K | KD-21 ALBM, 2 under wings | stated | not found in any page opened | — | unsupported |
| CN_BMR_H6K | serial blocks | 11x9x, 20x1x, 10x9x, 41x7x | same | Huitong attack page | agree |
| CN_BMR_H6J | wing stations | 8 vs 6 on H-6K | 8 vs 6 | https://www.thestar.com.my/aseanplus/aseanplus-news/2026/01/25/new-details-of-chinas-h-6j-maritime-strike-bomber-more-vision-more-range-more-roles | agree |
| CN_BMR_H6J | YJ-12 load | usually 4, up to 6 claimed | same | Huitong attack page | agree |
| CN_BMR_H6J | transfer / serials | PLAAF ~Feb 2023; 11x9x, 21x1x (June 2025) | same | Huitong attack page | agree |
| CN_BMR_H6J | SATCOM bigger than H-6K | yes | yes | Huitong attack page | agree |
| CN_BMR_H6N | nose probe, bomb bay deleted, plug | yes | yes | https://www.twz.com/29975/new-photos-point-to-chinese-bomber-being-able-to-carry-huge-anti-ship-ballistic-missiles | agree |
| CN_BMR_H6N | serial block; ALBM ~13 m; external fuel pipe | 55x3x; 13 m est.; starboard | same | Huitong attack page | agree |
| CN_AEW_KJ600 | tail | quad fins | "quadruple tail fins" | Huitong surveillance II; https://en.wikipedia.org/wiki/Xi%27an_KJ-600 | agree |
| CN_AEW_KJ600 | radar | Wikipedia: 2 AESA; TWZ: single rotating antenna | same split | Wikipedia KJ-600; https://www.twz.com/chinas-massive-fleet-of-radar-planes-and-the-strategy-behind-it | agree |
| CN_AEW_KJ600 | codes 10, 11, 12, 81, 82; prototypes 7101-7106 | as file | as file | Huitong surveillance II | agree |
| CN_AEW_KJ600 | dimensions | omitted ("none opened") | 18.14 m L, 25 m span, 5.72 m H | https://en.wikipedia.org/wiki/Xi%27an_KJ-600 | missing |
| CN_AEW_KJ500 | Y-9 length / span | 36.065 / 38 m | 36.065 / 38 m (height 11.3) | https://en.wikipedia.org/wiki/Shaanxi_Y-9 | agree |
| CN_AEW_KJ500 | radar | fixed dome, 3 AESA, triangular | same | Huitong surveillance II; TWZ fleet | agree |
| CN_AEW_KJ500 | KJ-500A probe; KJ-500H MAWS, no ELINT bars | as file | same | Huitong; TWZ fleet | agree |
| CN_AEW_KJ500 | datalink antenna behind SATCOM, Nov 2026 | as file | same | Huitong surveillance II | agree |
| CN_AEW_KJ200 | Y-8 length / span | 34.02 / 38 m | 34.02 / 38 m | https://en.wikipedia.org/wiki/Shaanxi_Y-8 | agree |
| CN_AEW_KJ200 | ~6 KJ-200H, Pinocchio nose, finlets, JL-4 six-blade props | as file | same | TWZ fleet; Huitong surveillance I | agree |
| CN_AEW_KJ200 | JY-06; codes 38-42; low-vis Jan 2023; SATCOM Feb 2025 | as file | same | https://chinese-military-aviation.blogspot.com/p/surveillance-aircraft-i.html | agree |
| CN_MPA_KQ200 | WJ-6C, 6-blade props; 4 sonobuoy openings; YJ-83K unconfirmed | as file | same | https://www.navalnews.com/naval-news/2019/04/new-details-on-chinas-kq-200-maritime-patrol-aircraft | agree |
| CN_MPA_KQ200 | up to 6 torpedoes; rear radar in MAD base; codes; Oct 2022 low-vis; two-tone grey | as file | same | Huitong surveillance I | agree |
| CN_EW_Y9 | 4 rectangular fairings fore/aft, nose radome, EO turret | as file | same | https://en.wikipedia.org/wiki/Shaanxi_Y-9JZ | agree |
| CN_EW_Y9 | grey-green low-observable coating; Y-9JB alias | as file | "a blend of gray-green"; "also known as the Y-9JB" | https://www.armyrecognition.com/archives/archives-aerospace-defense/2024/china-s-naval-force-showcases-rare-gaoxin-8-ew-aircraft-with-advanced-low-observable-coating | agree |
| CN_EW_Y9 | codes 20-24; low-vis July 2023 | as file | same | Huitong surveillance I | agree |
| CN_EW_Y9 (tell) | Y-9Z ventral canoe fairing (TWZ 2024) | stated | TWZ describes an array under the forward fuselage (possible SAR), not a canoe | https://www.twz.com/air/chinese-electronic-intelligence-plane-makes-unprecedented-incursion-into-japanese-airspace | partly unsupported |
| CN_HELO_Z9C | length / rotor / height | 12.11 / 11.94 / 4.01 m | same, but these are Z-9B figures | https://en.wikipedia.org/wiki/Harbin_Z-9 | agree (variant note missing) |
| CN_HELO_Z9C | KLC-1, Type 605, 2 Yu-7, gun/rocket pods; Z-9D KLC-3B, 4 missiles | as file | same; Huitong says the missile "could be" YJ-9 | https://chinese-military-aviation.blogspot.com/p/helicopters-i.html | agree (YJ-9 overstated) |
| CN_HELO_Z18F | length / rotor / height | 23.05 / 19 / 7 m | same | https://en.wikipedia.org/wiki/Changhe_Z-18 | agree |
| CN_HELO_Z18F | six-blade rotor (artist guidance) | 6 | Super Frelon parent "six-bladed main rotor"; Z-18 count not stated | https://en.wikipedia.org/wiki/A%C3%A9rospatiale_SA_321_Super_Frelon | plausible |
| CN_HELO_Z18F | 4 pylons, 2 torpedoes or YJ-9; 30 ramp openings; codes | as file | same; Wikipedia: 4 torpedoes, 32 sonobuoys (file notes both) | https://chinese-military-aviation.blogspot.com/p/helicopters-iii.html | agree |
| CN_HELO_Z20F | length / rotor / height | 20 / 16 / 5.3 m | same | https://en.wikipedia.org/wiki/Harbin_Z-20 ; Army Recognition 2025 | agree |
| CN_HELO_Z20F | 5-blade rotor; port sonobuoy launcher | as file | same | https://www.armyrecognition.com/archives/archives-aerospace-defense/defense-news-aerospace-2025/china-modernizes-its-anti-submarine-warfare-capabilities-as-the-new-z-20f-becomes-its-primary-shipborne-helicopter | agree |
| CN_HELO_Z20F | 25-round box; 2 Yu-12, 4 YJ-9, 8 H-1; codes; low-vis Jan 2024; prototypes 622x | as file | same | Huitong helicopters III | agree |
| CN_HELO_Z20F | radar chin vs conformal; RAST square fitting | as file | same | https://twz.com/30404/here-is-our-first-clear-look-at-chinas-z-20f-its-seahawk-helicopter-clone | agree |
| CN_HELO_Z20F | aboard Fujian from Nov 2025; Type 075 from 2026 | stated | Army Rec 2026 lists Fujian/Type 075 as *intended* integration; Fujian Wikipedia says only "Z-20 family" | https://www.armyrecognition.com/news/navy-news/2026/china-to-present-z-20f-anti-submarine-warfare-helicopter-for-first-time-at-zhuhai-airshow-2026 ; https://en.wikipedia.org/wiki/Chinese_aircraft_carrier_Fujian | unsupported |
| (markings) | 2020 PLAAF paint regulation | low-observable coatings, standardised insignia | "all new warplanes should have low observable coatings and markings"; phased in during 2020 | https://globaltimes.cn/content/1182705.shtml | agree |

## Citation audit (pages opened against the claims they are cited for)

1. wiki-chengdu-j10: the J-10C dimensions, 11 hardpoints and GSh-23 are stated. PASS.
2. wiki-xian-jh7: the dimensions are stated. PASS. (The infobox gives 9 hardpoints, which conflicts with the 11 the file takes from Huitong.)
3. wiki-xian-h6: 34.8 / 33 / 10.36 m, the six H-6K pylons and the H-6N probe/ALBM are stated. PASS.
4. cma-attack-aircraft-i: the JH-7A, H-6K, H-6J and H-6N claims are all present. PASS, except that the H-6K "KD-21 (2 under the wings)" and the "KD-63 datalink pod" were not found in what I read.
5. thestar-scmp-h6j-2026: 8 vs 6 hardpoints and two reconnaissance pods are stated. PASS. It does not mention SATCOM; the file correctly attributes the SATCOM claim to Huitong.
6. twz-h6n-photos-2019: the probe, the bomb-bay deletion and the plug are stated. PASS.
7. wiki-kj600: 2 AESA arrays and the quad fins are stated. PASS. The page also gives dimensions, which the file omitted.
8. cma-surveillance-ii: the KJ-600 and KJ-500 claims are present. PASS.
9. twz-aew-fleet-2023: the KJ-600 taller fins and single rotating antenna, KJ-500H vs KJ-500 differences, KJ-200 details and six KJ-200H are stated. PASS.
10. wiki-y9 / wiki-y8: the dimensions are stated. PASS.
11. navalnews-kq200-2019: WJ-6C, six-blade props, four sonobuoy openings and unconfirmed YJ-83K are stated. PASS. Naval News does not mention the bubble windows; the file attributes the silhouette jointly to Huitong, Wikipedia and Naval News.
12. cma-surveillance-i: the KJ-200, KQ-200 (as Y-8FQ) and Y-8JZ claims are present. PASS.
13. armyrec-gaoxin8-coating-2024: the grey-green coating and Y-9JB alias are stated. PASS.
14. wiki-y9jz: the four fairings, nose radome and EO turret are stated. PASS. GX-8 is not on this page.
15. twz-y9z-japan-2024: two rectangular antennas per side and the oval fin ESM are stated. The "ventral canoe fairing" is not on the page. PARTIAL FAIL.
16. cma-helicopters-i / -iii: the Z-9, Z-18 and Z-20F details are present. PASS. The Z-9D YJ-9 is hedged ("could be") in the source.
17. armyrec-z20f-primary-2025: five blades, 16 m rotor, 5.3 m height and the port sonobuoy launcher are stated. PASS.
18. armyrec-z20f-zhuhai-2026: it does not support "aboard Fujian from Nov 2025, Type 075 from 2026"; it describes intended integration. FAIL for that claim.
19. globaltimes-paint-regs-2020: the coating and insignia regulation is stated. PASS. Serials are not mentioned, and the file does not claim they are.

Pages audited: 19. Failed or partial: 2 (twz-y9z-japan-2024 for the canoe fairing; armyrec-z20f-zhuhai-2026 for the service dates).

## Calibration

- All 28 datums are `low` and rest only on C sources (Wikipedia). That is correct under SCHEMA section 4.
- `estimate=false` is right for published dimensions. Several datums are proxies taken from a parent airframe: Y-9 for KJ-500 and Y-9JZ, Y-8 for KJ-200 and KQ-200, baseline H-6 for H-6K/J/N, utility Z-20 for Z-20F. All of those carry a variant note.
- The Z-9C datums are in fact the Wikipedia Z-9B figures and have no variant note (minor).
- Hex colours are clearly flagged as artist estimates.

## Findings

1. **major**: CN_FTR_J10, confusable_with PK_FTR_J10CE tell. The file says the Pakistani J-10CE wears a green-grey/sky-blue maritime camouflage. Huitong says the first batch wears a "JF-17 style light/medium gray camouflage"; only some aircraft in an August 2022 image wear dark green/light blue. Grey PAF jets would therefore be misidentified by this tell. Fix: say the J-10CE is usually light/medium grey and is told apart by its PAF markings and refuelling probe, with some aircraft in a green/light-blue maritime scheme. https://chinese-military-aviation.blogspot.com/p/fighters-ii.html
2. **minor**: confusable_with ids not in roster.json: PK_FTR_J10CE, CN_FTR_J10A, CN_EW_Y9Z, CN_EW_Y9G, CN_HELO_Z8, CN_HELO_Z20J, CN_AEW_KJ2000. Either add them to the roster or turn them into plain-text names. (Local check against /Users/tje/newwarship/data/navaldb/roster.json.)
3. **minor**: CN_AEW_KJ600, reference_dimensions is empty and the key_proportions note says no length or span was found. Wikipedia gives length 18.14 m, span 25 m and height 5.72 m (low confidence, C source). https://en.wikipedia.org/wiki/Xi%27an_KJ-600
4. **minor**: CN_HELO_Z20F, variant_modelled says "aboard Fujian from Nov 2025, Type 075 from 2026". The cited Army Recognition Zhuhai article lists Fujian and Type 075 as intended integration only, and Fujian's Wikipedia article mentions only "Z-20 family" helicopters. Mark this as unconfirmed. https://www.armyrecognition.com/news/navy-news/2026/china-to-present-z-20f-anti-submarine-warfare-helicopter-for-first-time-at-zhuhai-airshow-2026 ; https://en.wikipedia.org/wiki/Chinese_aircraft_carrier_Fujian
5. **minor**: CN_STK_JH7A, weapons_layout. The 11 hardpoints come from Huitong, but the Wikipedia infobox gives 9 (6 wing, 2 tip, 1 fuselage) and its body text is inconsistent. Note the disagreement instead of presenting 11 as settled. https://en.wikipedia.org/wiki/Xi%27an_JH-7
6. **minor**: CN_BMR_H6K, weapons_layout. "KD-21 ALBM (2 under the wings)" and "a datalink pod ... when carrying KD-63" are not supported by any source cited for the entry. Also, Wikipedia credits the H-6K with up to 6 YJ-12, against the file's 4 (Huitong: 4 seen from April 2020). Record that range and cite or drop the KD-21 claim. https://en.wikipedia.org/wiki/Xi%27an_H-6 ; https://chinese-military-aviation.blogspot.com/p/attack-aircraft.html
7. **minor**: CN_EW_Y9, Y-9Z tell. The "ventral canoe fairing" is attributed to TWZ 2024, but that article describes an antenna array under the forward fuselage that may give SAR capability. https://www.twz.com/air/chinese-electronic-intelligence-plane-makes-unprecedented-incursion-into-japanese-airspace
8. **minor**: CN_HELO_Z9C, weapons_layout says "up to four YJ-9" for the Z-9D. Huitong only says the missile "could be" the YJ-9, so this should be hedged. https://chinese-military-aviation.blogspot.com/p/helicopters-i.html
9. **minor**: CN_HELO_Z9C, reference_dimensions. 12.11 / 11.94 / 4.01 m are the Wikipedia Z-9B figures; add a variant note. https://en.wikipedia.org/wiki/Harbin_Z-9
10. **minor (positive)**: CN_HELO_Z18F, six-blade rotor. The parent Super Frelon has a "six-bladed main rotor" of 19 m, matching the Z-18's 19 m. The file's artist-guidance claim is well grounded and can cite this page. https://en.wikipedia.org/wiki/A%C3%A9rospatiale_SA_321_Super_Frelon

## Resolution

Fix pass 2026-12-08. Web access: yes (WebFetch). No earlier fixes had been applied to the file. Validator after the fix: 13 entries, 31 datums, 0 errors, 0 warnings.

1. **J-10CE paint tell: accepted.** Huitong (fighters-ii) says the first PAF batch wears "JF-17 style light/medium gray camouflage", and that only a few J-10CEs in images from August 2022 wear dark green/light blue. The tell now says this. I did not use the judge's suggested refuelling-probe tell, because Huitong does not mention a probe on the PAF aircraft. The tell now relies on what Huitong does say: the J-10CE lacks the dorsal datalink antenna that the J-10C has, and it carries PAF markings.
2. **Non-roster confusable ids: accepted (annotated).** SCHEMA section 7 says ids not named in roster.json should be coined on the same pattern, and us/visual.4 sets the precedent for doing so. The seven ids are kept, and each tell is marked "Not in roster.json; id coined per SCHEMA section 7". Adding them to the roster is a roster-level task and outside this file.
3. **KJ-600 dimensions: accepted.** I added length 18.14 m, span 25 m and height 5.72 m from Wikipedia, which I checked. They are `low` confidence because the source is C-grade. key_proportions is updated.
4. **Z-20F aboard Fujian / Type 075: partly rejected, recorded as reported but unconfirmed.** The judge is right that Army Recognition (Nov 2026) calls Fujian and Type 075 "intended" integration, and that Fujian's Wikipedia article says only "Z-20 family". However, the cited Huitong helicopters-iii page does say the Z-20F "is in service with PLAN onboard the aircraft carrier Fujian" (November 2025 image) and was "deployed for the first time onboard Type 075 LHD" (March 2026 video). variant_modelled now attributes the claim to Huitong, states the disagreement, and marks it as not officially confirmed. wiki-fujian was added as a source.
5. **JH-7A hardpoints: accepted (disagreement recorded).** Wikipedia's specifications give 9 (6 under-wing, 2 wing-tip, 1 under-fuselage), and its body text says 6. Huitong gives 11, which includes 2 under the intakes; Wikipedia's variants section also mentions under-intake hardpoints. The 11 Huitong stations are still modelled, but the count is flagged as disputed.
6. **H-6K KD-21 / KD-63 pod / YJ-12 count: partly rejected, YJ-12 recorded as range.** The KD-21 and the datalink pod are on the cited Huitong page, so the judge's "not supported" is wrong. Huitong says the H-6K was "first publicly seen carrying a hypersonic ALBM (KD-21) at the 2022 Zhuhai Airshow", and that with KD-63/KD-63B (up to 4) "the aircraft would carry a datalink pod under a small pylon underneath the rear fuselage". But Huitong does not say "2 under the wings" for KD-21: that phrase belongs to a 2018 rumour about an unnamed missile. That part is removed. The YJ-12 load is now given as 4 observed (Huitong, April 2020) against 6 maximum (Wikipedia), with both cited.
7. **Y-9Z canoe fairing: rejected as to substance, attribution fixed.** TWZ 2024 does describe only an antenna array below the forward fuselage that may give SAR. But the entry's other source, Huitong surveillance-ii, explicitly describes a "canoe shaped fairing underneath the fuselage" whose forward section may hold a SAR antenna. The tell now attributes each detail to the right source. It also notes that TWZ places the side antennas "along each side of the fuselage", while Huitong places them on the rear fuselage.
8. **Z-9D YJ-9: accepted.** The text is hedged to "probably YJ-9", quoting Huitong ("could be the new YJ-9") and noting the photo caption showing a YJ-9 firing.
9. **Z-9C dimensions variant note: accepted.** I confirmed the Wikipedia section heading is "Specifications (Z-9B)", and each datum now carries a note saying so.
10. **Z-18F six-blade rotor (positive): accepted.** Wikipedia's Super Frelon page states a six-bladed main rotor of 19 m. It was added as source wiki-super-frelon, and the silhouette text now presents the blade count as an inference from the parent type, not an unsourced artist guess.
