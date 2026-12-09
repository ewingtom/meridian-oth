# Judge report: cn/visual.5.json

Judge run: 2026-12-08. File generated 2026-12-04. 4 entries (CN_HELO_KA28, CN_UAV_WZ7, CN_UAV_BZK005 [BZK-005 / TB-001 / GJ-11 / GJ-21], CN_UAV_WZ8), 25 datums.
Validator: `node scripts/navaldb-validate.mjs data/navaldb/cn/visual.5.json` gives 0 errors, 0 warnings (high 0 / medium 10 / low 15; 11 estimates; 0 null). Every `confusable_with` platform_id exists in roster.json.

Web access: WebFetch worked throughout. WebSearch returned "budget used up" on the first call (the shared per-turn limit), so the independent checks below were made by opening primary and reference pages directly with WebFetch. One visual question (whether the WZ-8 has wingtip fins) could not be settled without search. It is listed as unresolved.

## Verdict

This is a careful, well-hedged file. Every reference dimension I re-derived matches a page that states it: the Ka-27/28/31 dimensions, rotor geometry, fleet counts, the WZ-7, BZK-005, TB-001, GJ-11 and WZ-8 dimensions, the WZ-8 engine count and carrier aircraft, and the GJ-21 / Type 076 events of 2026. Where sources disagree (Ka-27 length 10.4-12.25 m, WZ-7 prototype against production dimensions, GJ-11 span 14 m against 14.4 m, WZ-8 carrier H-6N against H-6M) the file records the spread instead of hiding it. The confidence labels are appropriately modest, and photo-derived or artist-estimate claims are clearly flagged. The one material error is the TB-001 paint and service. The file's own Huitong source says the TB-001 serves with the PLA Rocket Force in a dark grey scheme with JD-105x serials. The file instead calls it "similar pale grey in PLA service" and says sources attribute it only to "the PLA generally". The other problems are small: some attributions are wrong, there is one internal inconsistency, and one claim is worded too strongly. Score: 8.5/10.

## Figures independently checked

| # | Entry | Field | File value | My value | Source URL | Result |
|---|---|---|---|---|---|---|
| 1 | CN_HELO_KA28 | fuselage_length_m | 11.3 m | 11.3 m (Ka-27) | https://en.wikipedia.org/wiki/Kamov_Ka-27 | agree |
| 2 | CN_HELO_KA28 | fuselage_length_m min/max | 10.4-12.25 | FAS 10.4 m; ru-wiki 12.25 m; AFT 11.25 m (Ka-31 body) | https://man.fas.org/dod-101/sys/ac/row/ka-29.htm ; https://ru.wikipedia.org/wiki/%D0%9A%D0%B0-27 ; https://www.airforce-technology.com/projects/ka31/ | agree |
| 3 | CN_HELO_KA28 | length_rotors_folded_m | 12.5 m | 12.5 m (AFT "Overall Length"; en-wiki "rotors folded") | https://www.airforce-technology.com/projects/ka31/ ; https://en.wikipedia.org/wiki/Kamov_Ka-31 | agree |
| 4 | CN_HELO_KA28 | height_m | 5.5 (5.4-5.6) | 5.5 (en-wiki, FAS), 5.4 to rotor column (ru-wiki), 5.6 Ka-31 (AFT) | same pages | agree |
| 5 | CN_HELO_KA28 | rotor_diameter_m | 15.8 (15.75-15.9) | 15.8 en-wiki; 15.75 FAS; 15.9 ru-wiki and AFT | same pages | agree |
| 6 | CN_HELO_KA28 | rotor_blades_per_rotor | 3 | 3 per rotor, coaxial | https://en.wikipedia.org/wiki/Kamov_Ka-27 | agree |
| 7 | CN_HELO_KA28 | rotor_separation_m | 1.4 | 1.4 m "Vertical Distance Between Rotors" (Ka-31) | https://www.airforce-technology.com/projects/ka31/ | agree |
| 8 | CN_HELO_KA28 | fuselage_width_m | 3.8 (2.2-3.8) | 3.8 m width, 2.2 m body width at cockpit (AFT); 3.8 m max width (ru-wiki) | AFT; ru-wiki | agree |
| 9 | CN_HELO_KA28 | ka31_antenna_width_m | 6 m (6x1 m, 6 rpm) | "six meters wide and one meter high", 6 rpm; AFT 6 m2, 6 rpm | https://en.wikipedia.org/wiki/Kamov_Ka-31 | agree |
| 10 | CN_HELO_KA28 | ka28_airframes_plan | 14 | 14 (PLANAF inventory table; ru-wiki "about 14"; Huitong 6+8) | https://en.wikipedia.org/wiki/People%27s_Liberation_Army_Naval_Air_Force ; http://chinese-military-aviation.blogspot.com/p/helicopters-ii.html | agree |
| 11 | CN_HELO_KA28 | Ka-27PS count / serials | 3, 9114-9134 | 3, S/N 9114-9134 | Huitong helicopters-2; PLANAF wiki table | agree |
| 12 | CN_HELO_KA28 | ka31_airframes_plan | 9, ordered 2008, delivered 2010-2011 | 9; ordered 2008; delivered 2010-2011 | https://en.wikipedia.org/wiki/Kamov_Ka-31 ; Huitong | agree |
| 13 | CN_HELO_KA28 | mast tilt / fin toe-in / rotation / fixed 4-leg gear / emerald cockpit | 4.5 deg; 12.5 deg; upper CW, lower CCW from above; 4 fixed legs with castoring nose wheels | 4 deg 30 min; 12 deg 30 min; upper clockwise, lower counter-clockwise; four non-retractable legs with self-orienting front wheels; matt emerald-green panels | https://ru.wikipedia.org/wiki/%D0%9A%D0%B0-27 | agree |
| 14 | CN_HELO_KA28 | weapons_layout | 1 x 350 mm APR-3E or 6-8 PLAB-250-120 in internal bay, RGB-16 buoys | Same, Huitong | http://chinese-military-aviation.blogspot.com/p/helicopters-ii.html | agree |
| 15 | CN_HELO_KA28 | aviation_facilities ship list | Huitong "lists the Ka-28 as serving aboard" Sovremenny, 052B/C/D, 055 | Huitong: "expected" aboard 052B/C/D and 055 DDGs and the four Sovremennys | Huitong helicopters-2 | partial: overstated |
| 16 | CN_UAV_WZ7 | length_m | 14 (12-14.33) | Huitong 14 m; en-wiki 14.33 m (prototype only); Defense News "roughly 12 meters" | http://chinese-military-aviation.blogspot.com/p/uavucav-ii.html ; https://en.wikipedia.org/wiki/Guizhou_Soar_Dragon ; https://www.defensenews.com/unmanned/2021/09/30/chinese-airshow-offers-glimpse-at-militarys-new-drones/ | agree |
| 17 | CN_UAV_WZ7 | wingspan_m | 22.8 (22-24.86) | Huitong 22.8; Defense News about 22; wiki 24.86 (prototype) | same | agree |
| 18 | CN_UAV_WZ7 | height_m | 3.9 (3.9-5.41) | Huitong 3.9; wiki 5.41 (prototype) | same | agree |
| 19 | CN_UAV_WZ7 | tail | twin outward-canted fins + twin ventral fins; no single fin on production aircraft | Huitong "twin vertical slanted tailfins extending outwards" plus ventral stabilising fins; wiki: single tail changed to pair of canted tails | Huitong uav-2; en-wiki | agree |
| 20 | CN_UAV_WZ7 | gondola / rear dome | ventral gondola forward; rear ventral dome read as LOS datalink (TWZ) | "gondola-like fairing under the forward fuselage"; rear dome "looks to be a line-of-sight datalink antenna" | https://www.twz.com/air/first-known-chinese-wz-7-high-altitude-drone-flight-over-sea-of-japan | agree |
| 21 | CN_UAV_WZ7 | paint | PLAN light grey; PLAAF Tibet blue-grey | Huitong: WZ-7H with PLAN in light grey; Tibet aircraft blue-gray | Huitong uav-2 | agree |
| 22 | CN_UAV_BZK005 | bzk005_length_m | 9 | 9 m | https://en.wikipedia.org/wiki/Harbin_BZK-005 | agree |
| 23 | CN_UAV_BZK005 | bzk005_wingspan_m | 19 | 19 m | same | agree |
| 24 | CN_UAV_BZK005 | cruise speed (silhouette) | 150-180 km/h | 150-180 km/h | en-wiki; http://chinese-military-aviation.blogspot.com/p/uav.html | agree |
| 25 | CN_UAV_BZK005 | 005B sensor layout | chin SAR radome + mid-fuselage EO turret; twin booms, V fins, pusher | Huitong: same; TWZ: "radome under its nose and an under-fuselage optics turret", "swept main wings, and a twin-boom tail" | Huitong uav-1; https://www.twz.com/42154/japanese-fighters-intercept-three-chinese-drones-in-as-many-days | agree |
| 26 | CN_UAV_BZK005 | BZK-005C weapon load | "up to 300 kg" (masts_and_sensors) and "more than 300 kg" (weapons_layout) | Huitong "up to 300 kg"; en-wiki "over 300 kg" | Huitong uav-1; en-wiki | inconsistent within file |
| 27 | CN_UAV_BZK005 | tb001 length/span/height, MTOW | 10 / 20 / 3.3 m; 2,800 kg | 10 / 20 / 3.3 m; 2,800 kg (wiki and Huitong) | https://en.wikipedia.org/wiki/Tengden_TB-001 ; Huitong uav-2 | agree |
| 28 | CN_UAV_BZK005 | TB-001 layout | twin piston engines, 3-blade props, high straight wing, twin booms, 4 hardpoints, TB-001A third engine | same | en-wiki TB-001; TWZ 2021 | agree |
| 29 | CN_UAV_BZK005 | TB-001 paint / service | "similar pale grey in PLA service"; "Sources attribute it to the PLA generally" | Huitong: serving with the PLARF, serial JD-105x, dark grey scheme | http://chinese-military-aviation.blogspot.com/p/uavucav-ii.html | DISAGREE |
| 30 | CN_UAV_BZK005 | gj11 length / span / height | 12.2 / 14.4 (14-14.4) / 2.7 | 12.2 / 14.4 / 2.7 (wiki table); design text "14 meters"; Huitong ">12 m", ">14 m" | https://en.wikipedia.org/wiki/Hongdu_GJ-11 ; Huitong uav-2 | agree |
| 31 | CN_UAV_BZK005 | GJ-21 / Type 076 | EM catapult, 3 arresting wires, mock-ups on deck and port elevator early 2026, first launches/recoveries claimed Oct 2026 | TWZ: EM catapult, fittings for three arresting cables, mock-ups on deck and port-side elevator (Feb 2026), PLA claim reported 30 Oct 2026; wiki: first CATOBAR ops Oct 2026 | https://www.twz.com/air/stealthy-gj-21-drone-has-launched-and-recovered-from-type-076-amphibious-assault-ship-china-claims ; wiki GJ-11 | agree |
| 32 | CN_UAV_BZK005 | GJ-21 markings / launch bar / twin nose wheels / hook / folding wings | code "21", China Navy, H65180xx; launch bar on twin-wheel nose leg; hook; folding wings | Aviationist: Navy markings and "21", launch bar, hook; Huitong: H65180xx, launch bar, twin-wheel nose; wiki: folded wings, hook, double nose gear with launch bar | https://theaviationist.com/2026/05/01/new-images-china-gj-21-naval-ucav/ ; Huitong; wiki | agree (air brake and reshaped wingtips not found in any page opened) |
| 33 | CN_UAV_WZ8 | length / span / height | 11.5 / 6.7 / 2.2 m | 11.5 / 6.7 / 2.2 m | https://en.wikipedia.org/wiki/AVIC_WZ-8 | agree |
| 34 | CN_UAV_WZ8 | rocket_engines | 2 | "a pair of small ... liquid-fueled rocket engines in a side-by-side arrangement" (TWZ); "pair of rocket engines" (Defense News); 2 x YF50 (wiki) | https://www.twz.com/30121/chinas-high-speed-recon-drone-is-rocket-powered-and-all-about-doing-what-satellites-cant ; Defense News 2021; wiki | agree |
| 35 | CN_UAV_WZ8 | carrier aircraft | H-6N (TWZ, Defense News) or H-6M / H-6MW (wiki, Huitong) | Same split confirmed | TWZ 2019/2021; Defense News; wiki; Huitong | agree |
| 36 | CN_UAV_WZ8 | dorsal suspension lugs | two large lugs on top | "a pair of large suspension lugs on top of the fuselage" | https://www.twz.com/40672/mysterious-secluded-facility-with-large-hangar-emerges-at-chinese-bomber-base | agree |
| 37 | CN_UAV_WZ8 | paint | black | "black painted WZ-8" | Defense News 2021 | agree |
| 38 | CN_UAV_WZ8 | serials / unit | serials tie to 30th Air Regiment / 10th Bomber Division; Zhuhai aircraft unserialled | TWZ 2021: 30th Air Regiment, 10th Bomber Division; Defense News: Zhuhai examples carried no serials | TWZ 2021; Defense News | agree |

38 figures or facts checked: 35 agree, 1 disagree (#29), 1 internal inconsistency (#26), 1 overstated (#15).

## Citation audit

| Source id | URL opened | Claim tested | Result |
|---|---|---|---|
| aft-ka31 | https://www.airforce-technology.com/projects/ka31/ | 11.25 m body, 12.5 m overall, 5.6 m height, 15.9 m rotor, 1.4 m rotor gap, 3.8/2.2 m width, 6 m2 antenna, 6 rpm | supports |
| wiki-kamov-ka27 | https://en.wikipedia.org/wiki/Kamov_Ka-27 | 11.3 m, 15.8 m, 5.5 m, 3 blades | supports |
| fas-ka27-helix | https://man.fas.org/dod-101/sys/ac/row/ka-29.htm | 10.4 m, 15.75 m, 5.5 m | supports (the page groups Ka-27/29/32 together) |
| wiki-ru-ka27 | https://ru.wikipedia.org/wiki/%D0%9A%D0%B0-27 | 12.25 m, 3.8 m width, 5.4 m, 15.9 m, 6.98 m blade, 4.5 deg tilt, 12.5 deg fin toe-in, rotation directions, Initsiativa-2KM, APM-73V, VGS-3, right-side store holder, emerald cockpit, 14 Ka-28 | supports |
| wiki-kamov-ka31 | https://en.wikipedia.org/wiki/Kamov_Ka-31 | 12.5 m folded, 6 x 1 m antenna, 9 ordered 2008, delivered 2010-2011 | supports |
| wiki-planaf | https://en.wikipedia.org/wiki/People%27s_Liberation_Army_Naval_Air_Force | 14 Ka-28, 9 Ka-31 (also 3 Ka-27PS) | supports |
| huitong-helicopters-2 | http://chinese-military-aviation.blogspot.com/p/helicopters-ii.html | deliveries, serials, weapons, ESM/RWR, markings, Type 075 trials | supports, but the ship list is "expected", not "serving" (finding 3) |
| wiki-wz7 | https://en.wikipedia.org/wiki/Guizhou_Soar_Dragon | 14.33 / 24.86 / 5.41 m prototype; canted twin tails | supports |
| huitong-uav-2 | http://chinese-military-aviation.blogspot.com/p/uavucav-ii.html | WZ-7 14 / 22.8 / 3.9 m, fins, paint; TB-001 dims; WZ-8 boosters, 21x1x; GJ-21 H65180xx, launch bar | supports; it also contradicts the file's TB-001 paint and service (finding 1) |
| defensenews-zhuhai-drones-2021 | https://www.defensenews.com/unmanned/2021/09/30/chinese-airshow-offers-glimpse-at-militarys-new-drones/ | WZ-7 about 12 m / 22 m; WZ-8 black, pair of rockets, H-6N, no serials at Zhuhai | supports |
| twz-wz7-japan-2023 | https://www.twz.com/japanese-fighters-intercept-chinas-high-flying-wz-7-drone-for-first-time | forward-swept surfaces "terminate at the base of the vertical tail"; canted tails | supports |
| twz-wz7-seaofjapan-2024 | https://www.twz.com/air/first-known-chinese-wz-7-high-altitude-drone-flight-over-sea-of-japan | gondola, rear dome as LOS datalink, modular sensors | supports |
| wiki-bzk005 | https://en.wikipedia.org/wiki/Harbin_BZK-005 | 9 m, 19 m | supports |
| huitong-uav-1 | http://chinese-military-aviation.blogspot.com/p/uav.html | twin booms, V fins, pusher, 005B/C/D fits, HY-xx, Spratly/Tibet, take-off under 600 m | supports |
| twz-drones-japan-2021 | https://www.twz.com/42154/japanese-fighters-intercept-three-chinese-drones-in-as-many-days | BZK-005 swept wings, chin radome and belly turret; TB-001 4 hardpoints, empty, extra pod, antennas | supports |
| wiki-tb001 | https://en.wikipedia.org/wiki/Tengden_TB-001 | 10 / 20 / 3.3 m, 2,800 kg, two 3-blade props, high straight wing, TB-001A | supports |
| wiki-gj11 | https://en.wikipedia.org/wiki/Hongdu_GJ-11 | 12.2 / 14.4 / 2.7 m; design text 14 m | supports |
| twz-gj11-veil-2026 | https://www.twz.com/air/china-lifts-the-veil-on-the-gj-11-mysterious-dragon-stealth-ucav | LRIP numbers, flattened shielded exhaust, serrated doors, twin-wheel nose, trapezoidal EO fairing | supports, but the file credits these details to "(Huitong)" (finding 2) |
| twz-gj21-type076-2026 | https://www.twz.com/air/stealthy-gj-21-drone-has-launched-and-recovered-from-type-076-amphibious-assault-ship-china-claims | EM catapult, three arresting cables, deck/elevator mock-ups, Oct 2026 claim | supports |
| aviationist-gj21-2026 | https://theaviationist.com/2026/05/01/new-images-china-gj-21-naval-ucav/ | launch bar, hook, "21" and Navy markings | supports (does not mention air brake, folding wings or wingtips) |
| wiki-wz8 | https://en.wikipedia.org/wiki/AVIC_WZ-8 | 11.5 / 6.7 / 2.2 m, 2 x YF50, H-6M, tailless-delta category | supports |
| twz-wz8-rocket-2019 | https://www.twz.com/30121/chinas-high-speed-recon-drone-is-rocket-powered-and-all-about-doing-what-satellites-cant | 2 side-by-side rockets, H-6N, nose aperture, flat belly, no RCS thrusters, runway recovery | supports (the lugs come from the 2021 TWZ article, which the file also cites) |
| twz-wz8-luhe-base-2021 | https://www.twz.com/40672/mysterious-secluded-facility-with-large-hangar-emerges-at-chinese-bomber-base | dorsal suspension lugs, 30th Air Regiment, H-6MW | supports |

23 citations audited. 2 do not fully support the text: twz-gj11-veil-2026 / Huitong (wrong attribution) and huitong-helicopters-2 ("serving" against "expected").

## Calibration audit

- Ka-27 family dimensions are at `medium`. The sources are mostly reliability C plus one B (Airforce Technology), and they differ modestly. `medium` with min/max is correct. `estimate: false` is right for manufacturer-derived figures.
- The fleet counts (14 Ka-28, 9 Ka-31) are at `medium`. Three C sources agree. No A/B order-of-battle source was opened, so `medium` rather than `high` is appropriate.
- The WZ-7, BZK-005, GJ-11 and WZ-8 dimensions are at `low` with `estimate: true`. Correct: no official figures exist, and the WZ-7 wiki figures are prototype figures, which the file states.
- The TB-001 dimensions are at `low` with `estimate: false`. Acceptable: they are company-origin figures, so arguably `medium` would also be defensible, but `low` is not a fault.
- `fuselage_width_m` at `low`: 3.8 m is stated by two sources. The note's assumption that this spans the side fairings or undercarriage is reasonable. `low` is conservative but acceptable.
- Disagreements are recorded as min/max throughout. Nothing is hidden.

## Findings

1. **major: CN_UAV_BZK005 / paint.hull and variants_visual["TB-001"].** The file says the TB-001 is "similar pale grey in PLA service" and that "Sources attribute it to the PLA generally rather than to the Navy". The file's own cited source, Huitong UAV/UCAV II, states that the TB-001 serves with the PLA Rocket Force under serial JD-105x in a dark grey scheme. Correction: describe the operational TB-001 as dark grey (estimate a darker hex than #b9bdbe), name the PLARF as the known operator with the JD-105x serial style, and keep "pale grey" only as an unverified alternative for any aircraft photographed otherwise. Evidence: http://chinese-military-aviation.blogspot.com/p/uavucav-ii.html
2. **minor: CN_UAV_BZK005 / variants_visual["GJ-11"].** The GJ-11 detail list (flattened shielded exhaust, serrated two-bay doors, heavy twin-wheel nose unit, trapezoidal glazed EO fairing) is credited to "(Huitong)". These details come from The War Zone's November 2026 article. Huitong gives only rough dimensions and deployments. Correction: credit twz-gj11-veil-2026. Evidence: https://www.twz.com/air/china-lifts-the-veil-on-the-gj-11-mysterious-dragon-stealth-ucav
3. **minor: CN_HELO_KA28 / aviation_facilities.** The file says Huitong "lists the Ka-28 as serving aboard" the Type 052B/C/D and 055. Huitong says the Ka-28s are "expected" aboard those ships and the Sovremennys. Correction: change "serving aboard" to "expected to embark on". Evidence: http://chinese-military-aviation.blogspot.com/p/helicopters-ii.html
4. **minor: CN_UAV_BZK005 / masts_and_sensors and weapons_layout.** The two fields contradict each other on the BZK-005C load: "up to 300 kg" in one, "more than 300 kg" in the other. The sources also differ: Huitong says up to 300 kg, Wikipedia over 300 kg. Correction: write "about 300 kg (Huitong: up to 300 kg; Wikipedia: over 300 kg)" in both places. Evidence: http://chinese-military-aviation.blogspot.com/p/uav.html ; https://en.wikipedia.org/wiki/Harbin_BZK-005
5. **minor: CN_UAV_BZK005 / variants_visual["GJ-21"].** "Reshaped wingtips" and "a ventral air brake" were not found in any page opened: not in Wikipedia GJ-11, TWZ GJ-21, The Aviationist or TWZ GJ-11 veil. Folding wings, hook, launch bar and twin-wheel nose leg are confirmed. Correction: mark wingtips and air brake as photo-derived or unverified, or cite the page that states them. Evidence: https://theaviationist.com/2026/05/01/new-images-china-gj-21-naval-ucav/
6. **minor: CN_UAV_WZ7 / paint.pennant_style.** The file presents "EA01xx/02xx" as prototype or early-aircraft numbers. Huitong lists EA01xx/02xx as the PLAAF serial pattern alongside the examples 21x7x and 67x8x. Correction: present EA01xx/02xx as a reported PLAAF pattern, not specifically a prototype one. Evidence: http://chinese-military-aviation.blogspot.com/p/uavucav-ii.html
7. **minor: CN_UAV_WZ8 / superstructure (unresolved).** The file correctly flags the wingtip fins as unconfirmed. I could not settle it either: WebSearch was exhausted, and neither TWZ article nor Wikipedia describes the vertical surfaces. This should be resolved from the Commons photographs before modelling. No correction asserted. Evidence: https://commons.wikimedia.org/wiki/Category:WZ-8

## Resolution

Fix pass 2026-12-08. No earlier partial fix was found in the file; all changes below were made in this pass. WebFetch and WebSearch both worked. Validator: 0 errors, 0 warnings after the edits.

1. **TB-001 paint / service: accepted.** Re-opened Huitong UAV/UCAV II (http://chinese-military-aviation.blogspot.com/p/uavucav-ii.html). It says the TB-001 "has been in service with PLARF (S/N JD-105x), wearing a dark gray color scheme". paint.hull now describes the TB-001 as dark grey, with an artist estimate of about #5e6469. The text says pale grey is unverified and that hull_hex_estimate (#b9bdbe) is the BZK-005 colour. variants_visual["TB-001"] now names the PLA Rocket Force as the known operator. paint.pennant_style adds the JD-105x serial style.
2. **GJ-11 attribution: accepted.** TWZ's November 2026 article (https://www.twz.com/air/china-lifts-the-veil-on-the-gj-11-mysterious-dragon-stealth-ucav) confirms the flattened shielded exhaust, the serrated bay doors, the "heavy-duty twin-wheel nose unit" and the "trapezoidal glazed fairing". The variant text now credits these details to twz-gj11-veil-2026, which was already in the entry's sources. Huitong stays credited for the air-data boom and the SATCOM antenna.
3. **Ka-28 ship list: accepted.** Huitong helicopters II says the Ka-28s "were expected to be stationed onboard the 052B/C/D DDGs, 055 DDG as well as 4 Sovremenny DDGs". aviation_facilities now quotes this and says it is an expectation. The Ka-31 wording ("is being stationed onboard" Luyang I/II and Sovremenny) is still supported.
4. **BZK-005C load: accepted.** Wikipedia (https://en.wikipedia.org/wiki/Harbin_BZK-005) says "more than 300 kg payload", and Huitong says up to 300 kg. Both masts_and_sensors and weapons_layout now read "about 300 kg", and each gives both sources.
5. **GJ-21 wingtips / air brake: rejected (the claims are sourced).** Huitong UAV/UCAV II, already cited by the entry, states "foldable wings and reshaped wingtips". It also says a November 2025 image showed "both ventral air brake and the tail hook" released. The judge did not search that page for these details. Both details stay, and the text now credits Huitong for each.
6. **WZ-7 EA01xx/02xx: accepted.** Huitong gives EA01xx/02xx for the WZ-7 in PLAAF strategic HALE reconnaissance service, next to the examples 21x7x and 67x8x. It does not call it a prototype pattern. pennant_style is reworded to match.
7. **WZ-8 wingtip fins: left unresolved (no change).** Huitong's WZ-8 section does not describe tail or fin surfaces. A WebSearch ("WZ-8 drone wingtip vertical fins tail description") found no text source either. The file already marks the fins as unconfirmed, so the datum stays flagged for checking against photographs.
