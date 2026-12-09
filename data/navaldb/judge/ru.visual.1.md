# Judge report: ru/visual.1.json (Russian surface combatants, visual reference)

Auditor: independent judge. Date: 2026-12-08.
File: `/Users/tje/newwarship/data/navaldb/ru/visual.1.json` (13 entries, schema section 6 visual entries; no confidence-labelled datums).

Validator: `node scripts/navaldb-validate.mjs data/navaldb/ru/visual.1.json` gives 1 file, 13 entries, 0 datums, **0 errors, 0 warnings**.

Web access: WebFetch worked throughout. **WebSearch hit its shared per-turn budget on the first call**, so every check below was made by fetching pages I chose (Wikipedia class and ship pages, Naval Encyclopedia, Naval Technology, RussianShips.info, Army Recognition, The War Zone, H I Sutton, kchf.ru, the FineScale thread). One cited page (Naval News `?p=46172`) returned HTTP 403 and could not be checked.

## Verdict

This is a careful, well-hedged file. Almost all the simulation- and art-critical counts I re-derived are right: launcher and cell counts, gun fits, CIWS counts, dimensions, pennant numbers and 2025-2026 status notes. They include the Kuznetsov, Kirov/Nakhimov, Slava, Sovremenny, Udaloy, Shaposhnikov, Gorshkov, Grigorovich, Neustrashimy, Krivak and both 20380/20385 corvette entries. The researcher flags open questions honestly, for example the Kuznetsov ski-jump disagreement and the Granit location conflict.

The one substantive visual error is in the Kirov entry, which models Pyotr Velikiy. It gives her **two Top Dome directors**. The cited Wikipedia class page says that on Pyotr Velikiy the forward Top Dome is replaced by a **Tomb Stone** passive phased array. The modelled ship would therefore have the wrong forward director.

Smaller problems:
- One layout claim (Gorshkov UKSK in "forward and aft groups") is attributed to RussianShips, which does not say it.
- The Gorshkov illuminator claim comes from a page that is not in the source list.
- The Slava "8 degree" tube elevation is not supported by any source opened.
- The Pyotr Velikiy Kinzhal count (16) conflicts with the class page (8x8), and the file does not record the conflict.
- The file does not mention the long-reported possible removal of the Kuznetsov Granit tubes.
- Small omissions: the Kirov RBU-1000s, and the Udaloy 2x4 torpedo tubes.

Score: 8/10.

## Independently checked figures

| Entry | Field / figure | File value | My value | Source | Result |
|---|---|---|---|---|---|
| RU_CV_KUZNETSOV | Length / beam | ~305 m / ~72 m | 305 m oa, 72 m beam | https://en.wikipedia.org/wiki/Russian_aircraft_carrier_Admiral_Kuznetsov | agree (Naval Technology gives 284 m / 72.3 m, a different length basis) |
| RU_CV_KUZNETSOV | Ski-jump | 12 deg (NavTech), Wiki 14 deg flagged contradictory | NavTech "angled at 12°"; Wiki class page 14° tagged contradictory | https://www.naval-technology.com/projects/kuznetsov/ ; https://en.wikipedia.org/wiki/Kuznetsov-class_aircraft_carrier | agree |
| RU_CV_KUZNETSOV | Flight deck area | 14,700 m2 | 14,700 m2 | https://www.naval-technology.com/projects/kuznetsov/ | agree |
| RU_CV_KUZNETSOV | Granit launchers | 12, forward deck | 12; Wiki says both "just aft of" and "just before" the ski-jump | Wiki class page | agree (conflict correctly noted) |
| RU_CV_KUZNETSOV | Kinzhal | 24 launchers | 24 x 8 | Wiki ship page | agree |
| RU_CV_KUZNETSOV | Kashtan / AK-630 | 8 / 6 | 8 / 6 | NavTech; Wiki ship page | agree |
| RU_CV_KUZNETSOV | Radars | D/E, F, G/H, I band, K-band Kashtan | Same list; NavTech says four K-band FC radars | NavTech | agree |
| RU_CV_KUZNETSOV | Elevators | 2 starboard, fore and aft of island | Same | Wiki class page; NavTech | agree |
| RU_CV_KUZNETSOV | Pennant | 063 | 063 | Wiki ship page | agree |
| RU_CV_KUZNETSOV | Status | non-operational at 35th SRZ Murmansk | At outfitting quay of 35th SRZ, "stalled motionless", June 2026 | https://www1.ru/en/news/2026/06/01/avianosec-admiral-kuznecov-zavis-bez-dvizeniia-v-murmanske.html | agree |
| RU_CV_KUZNETSOV | Liaoning tell | No Granit (bay removed for hangar), Type 1130 + HQ-10 | Launcher base removed to enlarge hangar; FL-3000N + Type 1130 | Wiki class page | agree |
| RU_CV_KUZNETSOV | Shandong tell | smaller island with 3-D phased array | Island reduced; carries 3-D phased array | Wiki class page | agree |
| RU_CV_KUZNETSOV | Paint (FS refs) | FS 36173 hull, 30045 deck, 37038, 30075, 36118 fixed-wing deck | Exactly these in the thread's Russian Navy row | https://forum.finescale.com/t/paint-guide-for-modern-naval-vessel-models/238289 | agree |
| RU_CGN_KIROV | Length / beam | ~252 m / 28.5 m | 252 m / 28.5 m (ship page 251.1 m) | https://en.wikipedia.org/wiki/Kirov-class_battlecruiser | agree |
| RU_CGN_KIROV | Mast radars | Top Pair foremast, Top Plate mainmast | MR-800 Top Pair on foremast, MR-710 Top Plate on main mast | Wiki class page | agree |
| RU_CGN_KIROV | SAM directors | 2 x Top Dome | Pyotr Velikiy: forward Top Dome **replaced by Tomb Stone** PESA | Wiki class page | **disagree** |
| RU_CGN_KIROV | Granit | 20 under-deck at ~60 deg | 20; "slanted at an elevation angle of 60°" | https://naval-encyclopedia.com/cold-war/ussr/kirov-class-battlecruisers.php | agree |
| RU_CGN_KIROV | S-300F | 12 rotary x 8 | 12 x 8 (96) | https://en.wikipedia.org/wiki/Russian_battlecruiser_Pyotr_Velikiy | agree |
| RU_CGN_KIROV | Kinzhal | 16 launchers | Ship page 16 x 8 (128); class page infobox 8 x 8 on Pyotr Velikiy | Wiki ship + class pages | partial (conflict not recorded) |
| RU_CGN_KIROV | Kortik | 6, four on aft superstructure | "Four other systems ... in the aft superstructure for six total" | Naval Encyclopedia Kirov | agree |
| RU_CGN_KIROV | Torpedo tubes | 10 x 533 | 10 x 533 | Wiki ship page | agree |
| RU_CGN_KIROV | ASW rockets | bow RBU-12000 only | 1 x Udav-1 (RBU-12000) + 2 x RBU-1000 | Wiki class page | partial (RBU-1000s omitted) |
| RU_CGN_KIROV | Hull form | clipper forecastle with bulwarks, rounded semi-transom | Same wording | Naval Encyclopedia Kirov | agree |
| RU_CGN_KIROV | Hangar | 2-3 Ka-27, lift forward of pad | Two Ka-27 (NavEnc), three helicopters (Wiki); lift forward of pad | NavEnc; Wiki class page | agree |
| RU_CGN_KIROV | Status | laid up since autumn 2022; modernisation cancelled Oct 2026 | Laid up since autumn 2022; cancellation per Naval News 1 Nov 2026 cited on Wiki | Wiki ship page | agree (single-source via Wiki) |
| RU_CGN_KIROV_MOD | UKSK | 10 modules / 80 cells | "ten UKSK launch modules containing eighty universal vertical launch cells" | https://armyrecognition.com/news/navy-news/2026/admiral-nakhimov-sea-trials-russian-nuclear-battlecruiser | agree |
| RU_CGN_KIROV_MOD | Fort-M | 96 cells | 96-cell Fort-M battery (TWZ: 96 cells planned) | Army Recognition; https://www.twz.com/sea/russias-upgraded-nuclear-battlecruiser-back-at-sea-after-nearly-three-decades | agree |
| RU_CGN_KIROV_MOD | Pantsir-M | 6 fitted (3 per side), 8 planned | "only six are fitted, three on each side"; eight planned | TWZ | agree |
| RU_CGN_KIROV_MOD | Gun | AK-192M 130 mm single | AK-192M replaced AK-130 | TWZ | agree |
| RU_CGN_KIROV_MOD | Status | trials since Aug 2025, acceptance unconfirmed | Factory trials Aug 2025; left Sevmash 31 May 2026 for final trials | TWZ; Army Recognition | agree |
| RU_CG_SLAVA | Length / beam | 186.4 / 20.8 m | 186.4 / 20.8 m | https://en.wikipedia.org/wiki/Slava-class_cruiser | agree |
| RU_CG_SLAVA | Vulkan tubes | 16, four pairs per side | 16, "four paired ramps either side" | https://naval-encyclopedia.com/cold-war/ussr/slava-class-cruisers.php | agree |
| RU_CG_SLAVA | Tube elevation | ~8 deg | Not stated in NavEnc, Wiki class or Varyag pages | (none found) | unsupported |
| RU_CG_SLAVA | S-300F | 8 x 8 | 8 x 8 (64), "amidships" | Wiki; NavEnc | agree |
| RU_CG_SLAVA | Osa-M / AK-630 / TT | 2 / 6 / 10 (2x5) behind shutters near stern | 2x20 / 6 / 2x5 "behind shutters near the stern" | Wiki class; https://en.wikipedia.org/wiki/Russian_cruiser_Varyag_(1983) | agree |
| RU_CG_SLAVA | Top Dome position | on aft hangar island | separate aft island, crowned by 3P41 Volna | NavEnc Slava | agree |
| RU_CG_SLAVA | Search radars | Top Pair + Top Steer (first two) / Top Plate (later) | Same | Wiki class | agree |
| RU_CG_SLAVA | Pennant Varyag | 011 | 011 | Wiki Varyag | agree |
| RU_DDG_SOVREMENNY | Length | 156.5 m (beam 17.2 in proportions) | 156.5 / 17.2 m | https://en.wikipedia.org/wiki/Sovremenny-class_destroyer | agree |
| RU_DDG_SOVREMENNY | Moskit | 2 quad, either side of fwd island, ~15 deg | "port and starboard of the forward island, angled at 15°" | https://naval-encyclopedia.com/cold-war/ussr/sovremenny-class-destroyers.php | agree |
| RU_DDG_SOVREMENNY | Guns / CIWS | 2 twin AK-130, 4 AK-630 at superstructure corners | Same | Wiki; NavEnc | agree |
| RU_DDG_SOVREMENNY | Shtil / Front Dome | 2 single-arm fore and aft; 6 Front Dome | Same | Wiki; NavEnc | agree |
| RU_DDG_SOVREMENNY | TT / RBU / hangar | 2 twin 533 amidships; RBU-1000 aft; telescopic hangar | Same | NavEnc; Wiki | agree |
| RU_DDG_SOVREMENNY | Status | Ushakov decommissioned Dec 2025; Nastoychivy inactive | Ushakov removed from combat strength (report 9 Dec 2025); Nastoychivy listed decommissioned | Wiki | agree (Nastoychivy wording soft) |
| RU_DDG_UDALOY | Length / beam | 163 / 19.3 m | 163 / 19.3 m | https://en.wikipedia.org/wiki/Udaloy-class_destroyer | agree |
| RU_DDG_UDALOY | Guns / CIWS / RBU | 2 AK-100, 4 AK-630, 2 RBU-6000 | Same | Wiki Udaloy | agree |
| RU_DDG_UDALOY | Kinzhal | 8 launchers / 64 | 8 x 8 | Wiki Udaloy | agree |
| RU_DDG_UDALOY | Torpedo tubes | "quad 533 mm torpedo tubes" (count not stated) | 2 x 4 533 mm | Wiki Udaloy | partial |
| RU_DDG_UDALOY | Radars | Fregat-MA Top Plate, Strut Pair, 2 Cross Sword, Hot Flash | Same | Wiki Udaloy | agree |
| RU_DDG_UDALOY | Pennant Levchenko | 605 | 605 | Wiki Udaloy (caption) | agree (others not verified) |
| RU_DDG_UDALOY_MOD | Gun / UKSK / Uran | A-190, 16 UKSK, 2 x 3S24 quad aft of gun | Same; caption puts Kh-35 "aft of the new A-190" | https://en.wikipedia.org/wiki/Russian_frigate_Marshal_Shaposhnikov | agree |
| RU_DDG_UDALOY_MOD | Retained fit | 64 Kinzhal, 4 AK-630, 2x4 TT, 2 RBU-6000 | Same | Wiki Shaposhnikov | agree |
| RU_DDG_UDALOY_MOD | Radars / pennant | Fregat-M, 5P-30N2, Bagira; 543 | Same | Wiki Shaposhnikov | agree |
| RU_FFG_GORSHKOV | Length / beam | 135 x 16 m | 135 x 16 m (ArmyRec 16.4 m) | https://en.wikipedia.org/wiki/Admiral_Gorshkov-class_frigate ; https://armyrecognition.com/military-products/navy/frigates/admiral-gorshkov-class-frigate-project-22350 | agree |
| RU_FFG_GORSHKOV | UKSK / Redut | 2x8 / 4x8 | 16 / 32 (Golovko still in 16-cell group per Wiki; 3x8 from yard 925 per RussianShips) | Wiki class; https://russianships.info/eng/warships/project_22350.htm | agree |
| RU_FFG_GORSHKOV | UKSK in "forward and aft groups" | per RussianShips | RussianShips does not state placement | RussianShips 22350 | **unsupported** |
| RU_FFG_GORSHKOV | CIWS / gun / TT | 2 Palash, A-192M, 2x4 Paket, 2 MTPU | Same | Wiki class | agree |
| RU_FFG_GORSHKOV | Radars | Poliment 4 faces, Furke-4, Monolit, Puma, Pal-N | Same | Wiki class; ArmyRec | agree |
| RU_FFG_GORSHKOV | Illuminators | 2 on aft superstructure | Only on ship page ("2 x target illuminators aft superstructure for Palash CIWS"); not on cited class page or ArmyRec | https://en.wikipedia.org/wiki/Russian_frigate_Admiral_Gorshkov | agree, citation mismatch |
| RU_FFG_GORSHKOV | Hull form | flush deck, three-island, tower mast | "flush-decked and has a three-island superstructure, a tower mast" | ArmyRec | agree |
| RU_FFG_GORSHKOV | Pennants | 454, 461, 456 | 454, 461, 456 | RussianShips 22350 | agree |
| RU_FFG_GRIGOROVICH | Length / beam | 124.8 x 15.2 | 124.8 x 15.2 | https://en.wikipedia.org/wiki/Admiral_Grigorovich-class_frigate ; https://www.kchf.ru/eng/ship/frigates/admiral_grigorovich.htm | agree |
| RU_FFG_GRIGOROVICH | VLS | 8 UKSK, 2x12 Shtil-1 | 1x8 3S-14, 2x12 Shtil-1 | kchf.ru; Wiki | agree |
| RU_FFG_GRIGOROVICH | Gun / CIWS / RBU / TT | A-190, 2 AK-630M, RBU-6000, 2 twin 533 | Same (RussianShips lists Kashtan, an outlier) | Wiki; kchf.ru | agree |
| RU_FFG_GRIGOROVICH | Radars | Fregat-M2M, 3Ts-25, Puma | Same | Wiki | agree |
| RU_FFG_GRIGOROVICH | Pennants | 494, 490, 499 | RussianShips: 494 (2016), 490 (10.2017), 499 (10.2018); H I Sutton (2023) calls Essen "751" and Makarov "799" | https://russianships.info/eng/warships/project_11356.htm ; https://hisutton.com/Russian-Navy-Deceptive-Camouflage.html | agree (conflict not recorded) |
| RU_FFG_GRIGOROVICH | Camouflage | optional dark bow/stern | Dark paint bow and stern on Essen (June 2023, removed by July 2023) and Makarov | H I Sutton | agree |
| RU_FFG_NEUSTRASHIMY | Length / beam | 129 x 15.6 | 129 x 15.6 | https://en.wikipedia.org/wiki/Neustrashimy-class_frigate | agree |
| RU_FFG_NEUSTRASHIMY | Masts | Pozitiv foremast, Fregat mainmast | Same | https://naval-encyclopedia.com/cold-war/ussr/neustrashimy-class-frigate.php | agree |
| RU_FFG_NEUSTRASHIMY | Weapons | AK-100, 4x8 Kinzhal in bow, RBU-6000, 6x533, Uran on YM only, 2 Kortik/Kashtan near hangar | Same | NavEnc; Wiki | agree |
| RU_FFG_NEUSTRASHIMY | Pennants | 772, 777 | 772, 777 | Wiki | agree |
| RU_FFG_KRIVAK | Length / beam | 123.5 x 14.1 | 123.5 x 14.1 | https://en.wikipedia.org/wiki/Krivak-class_frigate ; https://naval-encyclopedia.com/cold-war/ussr/krivak-class-frigates.php | agree |
| RU_FFG_KRIVAK | Radars | Half Plate on lattice mast, 2 Eye Bowl, 2 Pop Group | Same | NavEnc Krivak | agree |
| RU_FFG_KRIVAK | Guns aft | twin 76 (I) / AK-100 (II), two mounts | 2 x twin AK-726 (I); two single AK-100 (II) | Wiki; NavEnc | agree |
| RU_FFG_KRIVAK | TT / hangar | quad 533 each beam aft of bridge; no hangar | Same | NavEnc Krivak | agree |
| RU_FFG_KRIVAK | Pennants 861 / 868 | 861, 868 | Not found on pages opened | - | not verified |
| RU_FSG_STEREGUSHCHIY | Length / beam | 104.5 x 13 | 104.5 x 13 | https://en.wikipedia.org/wiki/Steregushchiy-class_corvette ; https://russianships.info/eng/warships/project_20380.htm | agree |
| RU_FSG_STEREGUSHCHIY | Redut / Uran / CIWS / Paket | 12-cell Redut (Kashtan on lead), 2x4 Uran, 2 AK-630M, 2 quad Paket-NK | 3x4 Redut, 2x4 Uran, 2 AK-630M, 2x4 Paket-NK; Kashtan on lead ship | RussianShips 20380; Wiki | agree |
| RU_FSG_STEREGUSHCHIY | Zaslon from Aldar Tsydenzhapov | yes | yes | Wiki | agree |
| RU_FSG_STEREGUSHCHIY | Pennants | 550, 531, 532, 545, 333, 335, 339, 343 | Same | RussianShips 20380 | agree |
| RU_FSG_GREMYASHCHIY | Length / beam | 106 x 13 | 106 x 13 | https://en.wikipedia.org/wiki/Gremyashchiy-class_corvette | agree |
| RU_FSG_GREMYASHCHIY | VLS | 1x8 UKSK forward, 16 Redut aft | 8 UKSK; "Redut VLS ... 16 launchers ... placed on the stern" | Wiki Gremyashchiy; RussianShips | agree |
| RU_FSG_GREMYASHCHIY | Pennant | 337 | 337 | Wiki; RussianShips | agree |

Totals: 80 figures checked. 72 agree outright. 5 are partial or have an unrecorded conflict. 1 disagrees (the Pyotr Velikiy Top Dome pair). 2 are unsupported (the Slava 8 deg elevation and the Gorshkov forward/aft UKSK claim). The Krivak pennants could not be verified.

## Citation audit

| # | Citation (source id) | Claim checked | Result |
|---|---|---|---|
| 1 | navtech-kuznetsov | 12 deg ski-jump, 14,700 m2, 8 Kashtan, 6 AK-630, radar bands | supported |
| 2 | wiki-kuznetsov-class | 14 deg tagged contradictory; Granit "just aft of" vs "just before" the ski-jump | supported |
| 3 | www1-kuznetsov-2026 | at 35th SRZ quay, stalled | supported |
| 4 | finescale-paint-guide | FS 36173 / 30045 / 37038 / 30075 / 36118 | supported |
| 5 | wiki-kirov-class | Top Pair foremast, Top Plate main mast | supported; but the same page **contradicts** "2 x Top Dome" for Pyotr Velikiy |
| 6 | navenc-kirov | clipper bow with bulwarks, semi-transom, 4 Kortik aft, 60 deg Granit | supported |
| 7 | wiki-pyotr-velikiy | 16 Kinzhal, 099, laid up 2022, Oct 2026 cancellation | supported (the class page infobox gives 8x8, so the sources conflict) |
| 8 | armyrec-nakhimov-2026 | 10 modules / 80 cells, 96 Fort-M, 6 Pantsir-M, Otvet | supported |
| 9 | twz-nakhimov-2025 | 6 of 8 Pantsir-M, AK-192M, "at least some new radar systems" | supported |
| 10 | wiki-varyag-1983 | 2x5 TT behind shutters near stern, pennant 011 | supported |
| 11 | navenc-slava | four pairs of tubes per side, three-island, pyramidal masts, Top Dome on aft island | supported; no 8 deg elevation stated anywhere |
| 12 | navenc-sovremenny | Moskit at 15 deg, Shtil fore/aft, telescopic hangar, RBU-1000 aft | supported |
| 13 | wiki-shaposhnikov | Kh-35 quads aft of A-190; 16 UKSK; radar fit | supported |
| 14 | russianships-22350 | "lists forward and aft groups" of UKSK | **not supported**: the page gives counts only, no placement |
| 15 | wiki-gorshkov-class / armyrec-22350 | "two target illuminators on the aft superstructure" | **not supported by cited pages**; only on the uncited ship page https://en.wikipedia.org/wiki/Russian_frigate_Admiral_Gorshkov |
| 16 | russianships-11356 | pennants 494 / 490 / 499 | supported |
| 17 | hisutton-ru-camo | dark bow/stern camouflage | supported (also gives the older 751/799 numbers) |
| 18 | navenc-neustrashimy | forecastle break, Pozitiv/Fregat masts, Kinzhal in bow, Kortik near hangar | supported |
| 19 | navenc-krivak | lattice mast with Half Plate, TT each beam, no hangar | supported |
| 20 | navalnews-ru-blacksea-paint | hull numbers painted over | **could not check** (HTTP 403) |

20 citations attempted: 17 support the claim, 2 do not, 1 could not be checked.

## Findings

1. **MAJOR: RU_CGN_KIROV masts_and_sensors.** The entry says "Two Top Dome (S-300F) directors ... one forward and one aft" for the modelled ship, Pyotr Velikiy. The cited Wikipedia class page states that on Pyotr Velikiy the forward Top Dome is replaced by a Tomb Stone passive electronically scanned array (S-300FM). The forward director should be modelled as a Tomb Stone flat array, not a radome dish. Source: https://en.wikipedia.org/wiki/Kirov-class_battlecruiser

2. **MINOR: RU_FFG_GORSHKOV weapons_layout.** The entry says "RussianShips lists forward and aft groups" of 3S14 UKSK. The RussianShips page gives counts only (2x8, or 3x8 from yard No. 925) and says nothing about placement. Remove the attribution and mark the layout as unverified, to be checked on photographs. Source: https://russianships.info/eng/warships/project_22350.htm

3. **MINOR: RU_FFG_GORSHKOV masts_and_sensors.** "Two target illuminators on the aft superstructure" is attributed to Wikipedia and Army Recognition. Neither the cited class page nor Army Recognition says this. The statement appears only on the individual ship page, which describes them as "for Palash CIWS". Add that page to the sources and describe the illuminators as Palash directors. Source: https://en.wikipedia.org/wiki/Russian_frigate_Admiral_Gorshkov

4. **MINOR: RU_CG_SLAVA silhouette.** The Vulkan tubes are described as "fixed facing forward at about 8 degrees elevation". No source opened (Wiki class, Wiki Varyag, Naval Encyclopedia) gives an angle. Naval Encyclopedia says only "fixed and independent ramps". Mark the angle as an estimate from photographs or remove it. Source: https://naval-encyclopedia.com/cold-war/ussr/slava-class-cruisers.php

5. **MINOR: RU_CGN_KIROV weapons_layout.** The entry gives 16 Kinzhal launchers per the Pyotr Velikiy page. The class page infobox gives 8x8 3K95 on Pyotr Velikiy, with space reserved for 128 missiles. Record the disagreement (8 to 16 launchers) rather than one figure, since hatch count is visible. Sources: https://en.wikipedia.org/wiki/Kirov-class_battlecruiser ; https://en.wikipedia.org/wiki/Russian_battlecruiser_Pyotr_Velikiy

6. **MINOR: RU_CGN_KIROV weapons_layout.** Only the bow RBU-12000 is listed. The class page also gives 2 x RBU-1000 launchers. Add them; they are visible deck fittings aft. Source: https://en.wikipedia.org/wiki/Kirov-class_battlecruiser

7. **MINOR: RU_CV_KUZNETSOV weapons_layout and distinguishing_features.** The flush Granit hatches are presented as a definite distinguishing feature. The Wikipedia class page notes the Granit tubes were "reportedly removed" in the late 2000s, and that it was never clear whether they actually were. Add this caveat. Source: https://en.wikipedia.org/wiki/Kuznetsov-class_aircraft_carrier

8. **MINOR: RU_DDG_UDALOY weapons_layout.** "Quad 533 mm torpedo tubes" does not give the count. Wikipedia gives 2 x 4 533 mm. State two quadruple mounts. Source: https://en.wikipedia.org/wiki/Udaloy-class_destroyer

9. **MINOR: RU_FFG_GRIGOROVICH paint.pennant_style.** Pennants 490 (Essen) and 499 (Makarov) match RussianShips. H I Sutton's 2023 camouflage article, which is itself in this entry's sources, calls them 751 and 799, the pre-2017/2018 numbers per RussianShips. Note this so artists using 2023 imagery are not confused. Sources: https://russianships.info/eng/warships/project_11356.htm ; https://hisutton.com/Russian-Navy-Deceptive-Camouflage.html

10. **MINOR: RU_DDG_SOVREMENNY silhouette.** "Nastoychivy (610) inactive". Wikipedia lists her as decommissioned. Align the status wording. Source: https://en.wikipedia.org/wiki/Sovremenny-class_destroyer

11. **MINOR (unverifiable): RU_FFG_KRIVAK pennants 861 / 868, and the "aft mast over hangar" on non-Zaslon RU_FSG_STEREGUSHCHIY ships.** No page I opened stated either. They are not contradicted, but they are uncited.

12. **NOTE: Calibration.** The file holds no confidence-labelled datums, so the validator reports 0 datums. Hex colours are clearly labelled eyeball estimates, and key_proportions are labelled estimates. No calibration problems.

Confirmed highlights, useful as-is:
- Kuznetsov: 24 Kinzhal, 8 Kashtan, 6 AK-630, 12 Granit, 063, laid-up status.
- Nakhimov: 80 UKSK, 96 Fort-M, 6 of 8 Pantsir-M, AK-192M.
- Slava: 16 Vulkan, 64 S-300F, 10 torpedo tubes behind shutters.
- Sovremenny: Moskit at 15 deg, 6 Front Dome; Ushakov decommissioned December 2025.
- Shaposhnikov: full refit fit.
- Gorshkov: 16 UKSK / 32 Redut, pennants 454 / 461 / 456.
- Grigorovich: 8 UKSK / 24 Shtil-1.
- Neustrashimy: mast and radar placement.
- Krivak: radar and gun fits.
- 20380 / 20385: dimensions, VLS fits, Zaslon ships, pennants.

## Resolution

Fix pass 2026-12-08. The file was unchanged from the judged version, so every finding was still open. WebFetch and WebSearch both worked. Validator after the fixes: 13 entries, **0 errors, 0 warnings**.

1. **RU_CGN_KIROV Top Dome (MAJOR): accepted.** The Wikipedia class page says that on Pyotr Velikiy "the forward Top Dome is replaced with Tomb Stone". I rewrote masts_and_sensors: the forward director is now a Tomb Stone flat phased array and the aft director a Top Dome radome. Earlier ships carried two Top Domes, which the entry notes.
2. **RU_FFG_GORSHKOV UKSK placement: accepted.** I removed the "RussianShips lists forward and aft groups" attribution. The ship page does not give placement either. The hatch arrangement is now marked unverified.
3. **RU_FFG_GORSHKOV illuminators: accepted.** The Wikipedia ship page says "2 × target illuminators aft superstructure for Palash CIWS". I added the source `wiki-gorshkov-ship` and now describe the illuminators as Palash directors.
4. **RU_CG_SLAVA 8 deg elevation: recorded as range.** Wikipedia's "List of Russian Navy cruisers" says the launchers "are fixed at an angle of some 15°". A GlobalMilitary.net page appeared in a search snippet giving 8 degrees, but the page returned HTTP 403 and could not be opened. The entry now gives a shallow elevation of roughly 8 to 15 degrees, cites both sources, and says to estimate the angle from photographs. Added sources: `wiki-ru-cruisers-list` and `globalmilitary-slava` (reliability C, marked as snippet only).
5. **RU_CGN_KIROV Kinzhal count: recorded as range.** The ship page says 16 launchers (128 missiles). The class-page infobox says 8 x 8 installed, with space reserved for 128 missiles. The entry now gives 8 to 16 launchers, states the conflict, and says to count hatches on overhead photographs.
6. **RU_CGN_KIROV RBU-1000: accepted.** The class infobox gives 2 x 6 RBU-1000; the Pyotr Velikiy page gives 1 x RBU-1000. I added RBU-1000 launchers aft, noted the count discrepancy, and marked their positions as unconfirmed.
7. **RU_CV_KUZNETSOV Granit caveat: accepted.** I added the class page's "reportedly removed in the late 2000s" caveat, together with its note that removal was never confirmed, to weapons_layout and to the distinguishing feature. The hatch covers remain the visual cue.
8. **RU_DDG_UDALOY torpedo tubes: accepted.** The entry now gives two quadruple 533 mm mounts (2 x 4), per Wikipedia.
9. **RU_FFG_GRIGOROVICH pennants: accepted.** I added a note that H I Sutton's 2023 article uses the earlier numbers, 751 (Essen) and 799 (Makarov). The current 490 and 499 come from RussianShips, which dates the change to 10.2017 and 10.2018.
10. **RU_DDG_SOVREMENNY Nastoychivy: accepted.** The entry now says "listed as decommissioned", matching the Wikipedia class table, which gives no year.
11. **Krivak pennants 861/868 and Steregushchiy aft mast: accepted.** I could not verify either. The Wikipedia Ladny and Pytlivyy pages and the kchf.ru Ladny and Pitlivy pages give only yard numbers, with no pennant numbers. Both claims are kept but marked unverified, to be checked on photographs. I did not find a source for the aft-mast observation.
12. **Calibration note: no change needed.**
