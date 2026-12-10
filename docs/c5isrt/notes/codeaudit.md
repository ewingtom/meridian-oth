# Code audit: what MERIDIAN already models of the kill chain, link by link, and where the gaps are

**Summary of the most important findings**

1. The detection-to-track half of the chain is real and honest: radar horizon, passive bearings, a Kalman-filter track with a growing error ellipse, a numeric track-quality line (TQ4 = "weapons quality"), and missiles that fly at the *track*, not the truth (`Sensors.js`, `Tracks.js`, `Ordnance._asm`).
2. The network half is almost absent. Each side has **one shared track table** that every sensor writes into **instantly and perfectly**, even a ship in total radio silence. "On link / off link" is only a label that gates missile mid-course updates. There is no latency, no relay, no bandwidth, no jamming, no cyber, no misassociation.
3. Identification is too clean. Tracks are keyed to the hidden true unit, so two contacts can never be confused, a false contact cannot exist, and no friendly can ever be hit (seekers and air defence skip their own side by rule).
4. The decide and assess links are mostly cosmetic. "Weapons free" is acknowledged but gates nothing; the player can fire at a contact still marked PENDING or NEUTRAL. Kills are confirmed by name over the radio whether or not anyone saw them.
5. The interface already shows a lot (ellipses, bearing cuts, sensor lines, a firing-solution panel), but several numbers the sim tracks (time each track was weapons-quality, mid-course updates per missile, track quality at launch, why each missile missed) never reach the debrief, and the engagement panel's leaker estimate quietly reads the enemy's *true* magazines.

*How this was done:* I read the source only (no web research, no running of the game), on 2026-12-08: `src/sim/{Tracks,Sensors,Ordnance,Defense,AI,Signals,Scenario,scenarios.db,World,FlightDeck,opfor,constants,Unit,weapons.db}.js`, `src/ui/{TacticalOverlay,Hud,Encyclopedia}.js`, `src/main.js` (input, `taskStrike`, `fireSalvo`, `alphaStrike`, `showDebrief`), and the first 80 lines of `docs/SIMULATOR-RESEARCH.md`. I listed the anti-ship weapon flags with a one-off Node script. I did not read `SetupScreen.js`, `Save.js`, `Weather.js` or `Sonobuoy.js` in full, and I did not test behaviour in the running game, so timing claims come from the code, not from observation.

---

## 0. Terms used in this note

- **Kill chain**: the sequence find, fix, track, target, engage, assess (often shortened F2T2EA), with identify and decide inserted where they bite.
- **Truth vs. belief**: the game keeps where ships really are (`World.units`) apart from what each side thinks (`TrackTable`). "Truth leak" below means code that lets a side act on the real answer instead of its belief.
- **Track**: a side's estimate of one contact: position, velocity and an error covariance (a 4x4 matrix saying how wrong the estimate might be). Drawn as an ellipse.
- **TQ (track quality)**: 0 to 6, computed from the ellipse size; TQ4 and above is "weapons quality".
- **Custody**: keeping a track fresh enough for a weapon to find the target on arrival.
- **EMCON (emission control)**: how much a ship transmits; four levels from SILENT to FULL.
- **ESM (electronic support measures)**: passive receivers that hear enemy radars and give a bearing.
- **Seeker basket**: the fan of sea a missile's own radar can search when it switches on.
- **TOT (time on target)**: making several missiles arrive together.
- **BDA (battle damage assessment)**: finding out what the strike achieved.

---

## 1. The architecture in one paragraph

`World` owns truth and two `TrackTable`s, one per side (`World.constructor`, `World.picture(side)`). Every two simulated seconds `SensorSystem.run` loops every live unit and every sonobuoy against every unit and weapon of the other sides and writes results straight into that side's single table (`Sensors.run`, `Sensors._evaluate`). Tracks are stored in a `Map` keyed by the **true unit id** (`TrackTable.ensure(truth)`, `tracks: truthId -> Track`). So the picture is a "common operational picture" by construction: there is no per-ship picture, no transmission step and no fusion step that can fail. Everything below follows from that design.

---

## 2. Link by link

### 2.1 FIND (search and detection)

**What exists**

- *Radar* (`Sensors._radar`): needs `u.radiating` and `radarDuty > 0`. Maximum range is the lesser of power range (`refRange × (RCS / refRCS)^0.25`, with `REF_RCS_SURFACE = 10000`, `REF_RCS_AIR = 5` m²) and the 4/3-earth horizon (`constants.radarHorizon`: `4120 × (√hs + √ht)` metres). Probability of detection `pd = 1 / (1 + (range/rmax / 0.86)^9) × duty × weather`, with sea-clutter and stealth penalties against missiles. Surface horizons are multiplied by a slowly varying duct factor 1.0 to 1.34 (`stepEnvironment`). Islands mask line of sight (`_masked`).
- *ESM* (`Sensors._esm`): hears the target's loudest radar out to `refRange × 1.65 × emitPower × sensitivity`, capped by the horizon; gives a bearing only (σ 1.9°, or 0.9° for receivers with `sensitivity ≥ 1.15`). Active missile seekers are heard to 140 km (`× sensitivity`), raising a "MISSILE SEEKER" warning.
- *Sonar* (`Sensors._sonar`): passive range scales with target noise^0.55, own self-noise (speed), sea state and the thermocline (`constants.layerFactor`, cut up to 62 % across the layer); convergence-zone annuli at `czRange` (55 km) and 110 km with ±5.5 km width; active sonar gives position.
- *Visual / electro-optical* (`Sensors._visual`) and *MAD* (`Sensors._mad`, magnetic anomaly detector, fixed `pd 0.9` inside `refRange`).
- *Detection build-up* (`Sensors._contact`): `strength += (pd × 1.5 − 0.25) × looks × 0.7`; a contact is only reported once `strength ≥ 0.3`, and strength decays `0.02/s` (`TrackTable.step`).
- *Cueing*: scenario intelligence box (`scenario.intelBox`, drawn by `TacticalOverlay._drawIntelBox`), and a "national asset" cue as a reward for obeying the EMCON window (`Signals._judgeEmconWindow` makes a 34 km circle within ±13 km of the true SAG centre, valid 45 min). Neither creates a track; both are drawings.
- *Search patterns*: aircraft ladder/orbit/barrier patterns (`Unit.setSearchPattern`, used by Red in `RedCommander._runSearch` with 62 km leg spacing).

**On screen**: own radar horizon, own ESM horizon and "hostile ESM holds us here" rings for the selected unit (`TacticalOverlay._drawSensorRings`); per-ship emission readout (`Hud._emissionLine`); new-contact radio lines (`World._onSensorEvent`).

**Missing or cosmetic**: no area-search geometry the player can see (no "swept area" or probability-of-detection map); no satellites, shore radar, over-the-horizon radar, or uncrewed scouts; the intel cue cannot be converted into a track; the rings in `_drawSensorRings` use a fixed 260 km ESM figure, not the `esmRange` the sim uses.

### 2.2 FIX (turning bearings into a position)

**What exists**: one bearing seeds a long thin ellipse along the line of sight (`Track.seedBearing`: along-axis σ = `0.75 × assumed range`, assumed range = 62 % of maximum hearing range for ESM, 55 % for sonar). Each further bearing is a proper extended-Kalman update that squeezes the ellipse only across the line (`Track.updateBearing`). Two bearings from well-separated receivers therefore collapse it: genuine triangulation. Radar, active sonar, visual and MAD give position updates (`Track.updatePosition`).

**On screen**: lines of bearing for 45 s, last 8 per track (`TacticalOverlay._drawBearingCuts`, `TrackTable.step`), the true-scale error ellipse (`_drawTracks`), a teaching hint "That is a bearing, not a position" (`Mission._hints`, id `CUT`, only in NORTH ANCHOR).

**Missing**: no display of the *crossing angle* (the main thing that makes a fix good or bad); no "baseline" advice for where to send a second receiver; range-only updates exist (`Track.updateRange`) but nothing calls them.

### 2.3 TRACK (custody over time)

**What exists** (`Tracks.js`):
- Constant-velocity prediction with process noise per domain (`TrackTable.step`): AIR `q = 26`, MISSILE `60`, SUBSURFACE `0.35`, everything else `0.7` m²/s³. The ellipse grows when nobody looks.
- Track quality from the 1σ size (`constants.TQ_BANDS`): TQ6 ≤ 90 m "FIRE CONTROL", TQ5 ≤ 300 m, **TQ4 ≤ 1,200 m "WEAPONS QUALITY"** (`WEAPONS_QUALITY_TQ = 4`), TQ3 ≤ 4.5 km, TQ2 ≤ 14 km, TQ1 ≤ 45 km, TQ0 "BEARING ONLY".
- Contributors drop out of the "kill web" after 180 s without a report; a track fades when σ > 90 km or 2,400 s pass without an update.
- A destroyed target's track is removed only if it was "held" (not faded, updated in the last 180 s) (`World._dropTracksOn`).
- Own forces (`World._friendlyPicture`): reporting units are pinned to the truth at σ 25 m; units in EMCON SILENT are dead-reckoned — but their drawn position is still **the true position**; only σ grows (`90 + 1.2 m/s`, capped at 3,500 m).

**On screen**: ellipse, TQ band and colour, "last update" age turning amber at 30 s and red at 90 s (`Hud._detail`), the list of sensors holding the track ("Kill web — sensors holding this track"), a "NO SENSOR IN CONTACT — running on prediction alone" line.

**Missing**: no history of a track's quality over time; the `everWeaponsQuality` and `silentSince` fields are recorded but never shown; no manoeuvre detection (a turn is just noise); no track numbers that change when a track is dropped and re-acquired (the same id reappears via `REGAIN`, which is kinder than reality).

### 2.4 IDENTIFY / CLASSIFY

**What exists**
- Radar gives a size class only (`_classifyRadar`: RCS > 9,000 "LARGE", > 1,500 "SURFACE", else "SMALL"). Radars flagged `isar` (imaging) inside 60 % of range give "WARSHIP — type PROFILE" or "MERCHANT HULL" and set identity to UNKNOWN, never HOSTILE.
- ESM: any non-navigation radar sets **identity HOSTILE** and class "WARSHIP (EMITTER MATCH)"; a navigation-only radar gives "MERCHANT (PROBABLE)" (`_esm`). Fire-control radars raise an ILLUM alarm.
- Visual: inside `0.55 × rmax`, or with a sensor flagged `identifies`, sets `identityLocked`, true side, class and **true ship name** (`_visual`). MAD locks identity HOSTILE (`_mad`).
- Player: "Designate HOSTILE / NEUTRAL" and "Designate GROUP hostile" for contacts in company within 45 km at similar speed (`Hud._detail`, `Hud._companyOf`).
- Scenario GAUNTLET ("CLEAN HANDS") scores visual identification of six contacts (`scenarios.db.js`, objective `ID`).

**On screen**: NATO-style symbol shapes and colours (`Hud.app6`), identity and class in the detail panel, a FORMATION hint.

**Missing / too clean**: tracks cannot be misassociated, split or merged, and no false or ghost contact can exist, because a track is keyed to a real unit; no neutral or friendly *warship* ever radiates a military emitter, so "military emitter = hostile" is always right; ESM never mis-matches a fingerprint; no identification-friend-or-foe interrogation, no AIS (the civilian ship-reporting transponder, which merchants carry and which is a major real identification and deception source); no confidence level on a classification.

### 2.5 TARGET (weapons-quality criteria, who targets for whom, network)

**What exists**
- Aim point is the track's predicted position at time of flight (`OrdnanceSystem.fire` → `Track.predictAt`). Any friendly shooter can fire on any track in its side's table, whoever made it: third-party targeting is automatic and free.
- *Mid-course updates* (`Ordnance._asm`): for weapons with `datalink: true`, every 12 s the aim point is refreshed **if** the track is `linked` (at least one contributor whose unit had `linkTx` on), updated within 90 s, and TQ ≥ 3. There is no requirement that the shooter, or any relay, can reach the missile. Of Blue anti-ship weapons, LRASM, Maritime Strike Tomahawk, JSM and AARGM-ER have it; Harpoon and NSM do not.
- *Wire-guided torpedoes*: updated while the shooter is alive and the track is under 60 s old (`Ordnance._torpedo`); no wire length or cut.
- Strike aircraft choose their release range from the track's covariance so two σ of position error still fits in half the seeker width (`BlueAutonomy._flyMission`; floor 45 km, ceiling `0.85 × range`), and switch on their own radar inside 150 km.
- The firing-solution panel (`Hud._engageSolution`) grows the ellipse over time of flight, compares it with the seeker basket, estimates P(acquire) `= 1 − exp(−(basket / max(300, 1.6 × error))^1.6)`, and says whether mid-course guidance is available.

**On screen**: the engagement dialog (above), the predicted intercept point and grown-error circle against the basket (`TacticalOverlay._drawEngagePreview`), dashed lines from each missile to its current aim point (`_drawKillWeb`), MIDCOURSE UPDATES counter in the weapon camera tag (`Hud._camTag`).

**Missing**: no data-link model at all — no named networks, no message latency, no update rate other than the fixed 12 s, no relay aircraft, no range limit on the weapon link, no bandwidth, no "who is the designated track reporter"; no distinction between "track good enough to cue a sensor" and "track good enough to launch"; the TQ4 line is a single global constant rather than per weapon (a 60 km seeker and a 25 km seeker need different quality).

### 2.6 DECIDE (authority, rules of engagement, signals, deadlines)

**What exists**
- Per-unit rules of engagement `ROE.HOLD / TIGHT / FREE` (`constants.ROE`). In code, HOLD switches off **all** of a ship's defence including the close-in gun and decoys (`DefenseSystem.step`); anti-submarine reflex fire needs FREE (`Defense._asw`). TIGHT and FREE behave identically for air defence.
- Signals (`Signals.js`): decision cards with deadlines (default 240 s) and a default choice that fires on expiry; scheduled theatre beats drawn from windows (`SCHEDULED`: air plan 4–10 min, EMCON window 22–38, weapons release 46–72, convoy 84–120); a lottery of reactive signals with a 26-minute quiet floor (`MIN_GAP`) cut to 60 % for urgent ones; never more than two open. Credits and demerits feed the score (`Mission.score`, 60 per credit, −40 per demerit). Time compression drops to 1× while a card is open (`main._holdTimeForDecision`).
- Relevant cards: `WEAPONS_FREE` ("Release authority"), `ALPHA` (strike release on a TQ ≥ 4 track, launches the package), `SHADOWER` (shoot the enemy patrol aircraft, deceive, or ignore), `NEUTRAL_CLOSE`, `EMCON_WINDOW`, `PROSECUTE`.

**Missing or cosmetic**: the `WEAPONS_FREE` card has a single ACKNOWLEDGE choice with **no `apply`**; nothing checks it. `World.engage`, `fireSalvo` and `alphaStrike` check range and magazine only — not ROE, not identity, not track quality. The Engage button is disabled only for FRIEND tracks (`Hud._detail`), so a PENDING or NEUTRAL contact can be fired on. No escalation ladder, no warning shots, no "hostile act / hostile intent" test, no higher authority that can say no.

### 2.7 ENGAGE (pairing, salvos, TOT, seeker, wrong target)

**What exists**
- *Pairing*: the dialog picks a weapon type and salvo size, spreading rounds round-robin over every shooter in range (`main.fireSalvo`). `alphaStrike` commits every anti-ship round in range from every ship on one arrival time.
- *TOT*: arrival = slowest flight time + 45 s (Blue) or + 90 s (Red wave); each missile flies between 62 % and 100 % of its speed to meet it (`Ordnance._asm`).
- *Seeker*: switches on at `seekerActivateRange` (default the weapon's `seekerRange`; the player slider sets 40–200 %). It scans a fan `seekerRange` deep and `seekerWidth` wide; it ignores aircraft, submarines and **its own side**; it scores `0.7 × distance − 4000 × log10(RCS) + 0.5 × lateral offset`, i.e. biggest return near the nose (`_seekerScan`). Weapons with `discriminates` reject ships whose RCS differs by more than half a decade from `expectRcs`.
- *Wrong target*: a neutral merchant in the basket is the commonest outcome and is scored at −400 (`Mission.score`) with a named lesson (`showDebrief`).
- *Defence* (`Defense.js`): area/point missiles fire only on tracks TQ ≥ 3, updated within 12 s, at least 15 s old (reaction time); two rounds per threat, one if more than 8 threats; channel busy for fly-out + 13 s kill assessment (`ASSESS = 13`). Interceptor kill chance `pkSingle × 0.88` (below 20 m) `× 0.80` (terminal > 700 m/s) × stealth factor. Close-in gun: per-second hazard `pkSingle × 0.20 × (0.45 if fast)`, one target per mount, debris damage inside 700 m. Decoys: one launch per 22 s between 0.9 and 8.5 km, seduction `seduceChance (0.4) × 0.45` for passive seekers.
- *Impact*: once a missile has acquired and reaches 35 m of the target it **always hits**; damage ∝ √warhead × (6000/displacement)^0.35 (`_impact`).

**Missing**: the weapon's `pkTerminal` is used by the HUD estimate but **not by the sim**, so predicted and actual hits diverge; anti-radiation missiles (Kh-58, AARGM-ER, YJ-91) home on the biggest radar return like any other missile rather than on emitters; no re-targeting in flight by the player; no salvo split across several aim points; no doctrine for how many missiles to fire per target beyond the leaker estimate; no torpedo decoys (torpedoes acquire any other-side hull inside `seekerRange`, including neutrals).

### 2.8 ASSESS (battle damage assessment and re-attack)

**What exists**: radio line on every impact naming the true target ("Missile impact on [name] — target destroyed", `World._onOrdnanceEvent`); "Splash [name]. Confirmed kill." for **every** Red loss (`World._reap`); held tracks of sunk ships drop off the plot. Blue misses report the reason ("no acquisition", "spent", "decoyed"). Red waits 1,500 s between waves (`RedCommander._runStrike`), and the comment says it waits for the scout's assessment, but nothing models one.

**Missing**: real assessment is absent. The player learns the target's true name and fate at once, whether or not a sensor saw it. Damaged-but-afloat enemies show no damage on the plot. There is no re-attack planning, no "how many hits did we score?" uncertainty, and the card called `BDA` is actually an *own-ship sensor casualty* signal, which will confuse anyone reading the code against doctrine.

---

## 3. The opposing side's chain against the player

All in `RedCommander` (`AI.js`), re-evaluated every 5 s.

| Link | Rule in code |
|---|---|
| Find | Patrol aircraft flies a search ladder in `redSearchBox` at EMCON FULL; SAG stays PASSIVE until it holds a TQ ≥ 2 track or Blue has fired (`_runSearch`, `_runEmcon`). |
| Fix/track | Same sensor and track code as Blue. Once a TQ ≥ 3 track exists the scout closes to keep custody and orbits about 140 km off. |
| Identify | ESM emitter = HOSTILE instantly; otherwise "kinematic" classification (`_classify`): smoothed speed > 9 m/s (~17.5 kt), two others within 45 km, TQ ≥ 4, track older than 300 s; or "provoked" once Blue has fired. |
| Target | Prize is the high-value unit **read from the truth** (`truthRef.hvu`) or the best TQ. |
| Decide | ROE always FREE. |
| Engage | Surface: TQ ≥ 4, all shooters in `0.9 × range`, wave cap `WAVE_MAX = 14`, 8 heavy or 4 light per shooter, common arrival + 90 s. Bombers commit at TQ ≥ 3, fire everything inside `0.86 × range` at TQ ≥ 4, else light their own radar inside `1.4 × range`. Submarines: cruise missiles at TQ ≥ 4 (8 for SSGN, 4 otherwise, every 300 s), torpedoes inside 18 km. |
| Assess | None; next wave on a 25-minute timer. |

**Player sees**: Red's actions through ESM ("SAG has gone active" hint `THEY_ARE_LOUD`), the shadower card, VAMPIRE alarms, Red log lines are written (`RedCommander.say`) but no file in `src/ui` or `main.js` reads `world.red.log`, so they are never shown. **Player does not see**: Red's track quality on the player's own ships, which is the single most useful thing for teaching counter-targeting. Red has one doctrine, no deception, and uses truth to pick the prize.

---

## 4. Communications, EMCON, jamming, cyber

- **EMCON** (`constants.EMCON_INFO`, applied in `Unit.step`): SILENT duty 0, no link; PASSIVE duty 0, no link transmit; RESTRICTED radar duty 0.25, link on; FULL duty 1, active sonar, link on. Submerged boats below 35 m never transmit (`Unit.deep`).
- **What "link" actually does**: sets `contributor.link`, which sets `track.linked`, which (a) permits weapon mid-course updates and (b) draws solid vs. dashed lines and "OFF LINK" in the detail panel. It does **not** stop the data reaching the shared table (`Sensors._contribute` writes the update first, then marks the link flag).
- **Contradiction**: `EMCON_INFO.PASSIVE` says "datalink receives but does not transmit", yet `World._friendlyPicture` treats PASSIVE ships as reporting exactly.
- **Counter-detection**: only radars are heard (`_esm` loops `es.type === 'RADAR'`). Active sonar is not detectable by anyone, although the briefing and the `PROSECUTE` card say going active gives you away. The bridge-to-bridge radio warning raises an `EMIT` event (`NEUTRAL_CLOSE` → `sensors._raise('EMIT')`) that `World._onSensorEvent` ignores, so transmitting by voice costs nothing.
- **EMCON window**: a real mechanic. Any radiating Blue unit during the window sets `violated` (`World._detachedTasks`); compliance yields the cued datum. `stats.emconViolations` is declared and never incremented.
- **Jamming, electronic attack, cyber, satellite communications, high-frequency radio, communications outages**: none. Decoys (`_softKill`) are the only electronic-warfare action.

---

## 5. (a) Ten teachable things already in the simulation that the interface does not make visible

1. **The enemy's picture of you.** Red's `TrackTable` holds a TQ and ellipse on every Blue ship. Drawing it (even only in the debrief) would teach counter-targeting better than any text.
2. **Why each missile missed.** `Ordnance.result` (`NO ACQUISITION`, `SPENT`, `DECOYED`, `CIWS`, `INTERCEPT`) plus `tqAtLaunch` and `midcourseUpdates` exist per round; the debrief shows only a hit percentage.
3. **Track-quality history.** Each track's σ over time (and `everWeaponsQuality`) would show custody gained and lost as a strip chart.
4. **Crossing angle of bearing cuts.** The cuts are stored with origin and time; the angle between them, which decides fix quality, is never shown.
5. **Who holds the track that the missiles depend on.** `track.contributors` with `link` flags exist; the in-flight panel could warn "only one linked sensor holds T012 — if POSEIDON 71 turns for home, mid-course stops".
6. **Fire-control channel saturation on own ships.** `u.fcBusy` and `u.fcChannelsTotal` are computed every step in `Defense._airDefense` and not displayed.
7. **The enemy's emission state as a clue to his intent.** `trk.silentSince` is set when a held emitter goes quiet and is never shown; "he went silent four minutes ago" is a classic indicator.
8. **Detection build-up.** `trk.strength` (0 to 1, report at 0.3) could show "contact developing" before a track is called, teaching that detection is a process.
9. **Sea-state and duct effects.** `sensors.duct` (1.0–1.34) and weather factors change ranges live; nothing tells the player today's radar horizon is 30 % longer than yesterday's.
10. **The Red commander's reasoning.** `RedCommander.log` already records "classified the formation", "gone active", "bomber regiment vectored"; a post-game "what Red knew and did, minute by minute" would turn the opponent into a lesson.

## 6. (b) Ten important things about kill chains the simulation does not model at all

1. **Data latency and network topology**: reports that arrive late, by relay, or not at all; who can talk to whom at what range.
2. **Jamming and electronic attack**: noise or deception jamming of radars, links and seekers, and the burn-through range trade.
3. **Track association errors**: two contacts merged, one contact split, dual designation, ghost tracks — the everyday failure of real pictures.
4. **Deception and decoys at the scouting level**: false emitters, emission mimicry (a warship radiating like a merchant), AIS spoofing.
5. **Space-based and long-range national surveillance** as a modelled sensor with revisit times, rather than a one-off reward.
6. **Battle damage assessment as a sensor task** with uncertainty, and re-attack decisions taken on that uncertain picture.
7. **Cyber and communications denial**: loss of a link, a satellite circuit or a command node, and the degraded "fight in the dark" fallback to commander's intent.
8. **Anti-radiation homing and emitter targeting**: weapons and scouts that turn the enemy's emissions into a fix.
9. **Fratricide risk and identification-friend-or-foe failure**: today it is impossible by rule.
10. **Command relationships and authority**: who may release which weapon, delegation by geography or phase, a higher commander who can withhold release. Also absent: uncrewed scouts, anti-ship ballistic-missile targeting (the weapons exist, the targeting chain specific to them does not), and mines.

## 7. (c) Things that would teach a FALSE lesson

1. **Perfect, instant, universal sharing.** Every sensor on a side writes into one table at once (`Sensors.run` → `world.picture(u.side)`), even ships at EMCON SILENT and submarines deep. Real pictures are per-ship, delayed and partial; a silent ship's detections reach nobody until it transmits.
2. **Silence costs nothing in information.** Because of (1), going silent only costs mid-course guidance and own radar. The documented price ("A ship in EMCON ALPHA sees things nobody else in the task force will ever know about", comment in `_contribute`) is not what the code does.
3. **Friendly positions are always exact.** `_friendlyPicture` writes the true position even for silent units; only the ellipse grows.
4. **Tracks cannot be confused.** Keying tracks to the true unit id rules out misassociation and false contacts, so "the picture is always right about *how many* ships there are".
5. **Military emitter means hostile.** ESM never meets a neutral or friendly warship, so this rule is always right in the game and dangerously wrong in reality.
6. **No fratricide.** Seekers skip `u.side === o.side`; air defence skips FRIEND tracks. Blue missiles cannot hit Blue ships.
7. **Kills are announced.** "Confirmed kill" with the ship's true name arrives for every Red loss, and every impact names its true victim. That teaches that assessment is free.
8. **Active sonar and voice radio are silent.** Neither can be detected, contradicting the game's own briefing text.
9. **The engagement panel's leaker estimate reads the truth.** `Hud._estimateLeakers` uses `t.truthRef` to count the defender's real missiles, remaining ammunition and channels; it also reveals which held contacts are warships (via the escort count). It uses stale modifiers (`0.74`, `0.68`, 33-second cycle) while the sim uses `0.88`, `0.80` and fly-out + 13 s, and it multiplies by `pkTerminal`, which the sim ignores; so the comment's promise "the number the player is shown is the number they will get" is not true.
10. **Release authority is decorative.** Acknowledging "weapons free" changes nothing, and contacts still marked PENDING or NEUTRAL can be engaged, which teaches that rules of engagement are flavour.
11. **Red picks its prize from the truth** (`truthRef.hvu` in `_runStrike`, `_runSub`), and discriminating seekers are told the target's *true* radar size (`expectRcs = track.truthRef.rcs`), so an incorrectly classified track can never fool an advanced seeker.
12. **Smaller points**: SAMs, once fired, home on the truth with `acquired = true`; replenishment refills missile cells in 20 minutes at sea (already flagged in `SIMULATOR-RESEARCH.md`); ROE HOLD also switches off the close-in gun and decoys, which real ships keep for self-defence.

## 7b. Which kill-chain links each scenario exercises today

From `scenarios.db.js` objectives and spawned forces.

| Scenario | Links scored by objectives | Links present but unscored | Links absent |
|---|---|---|---|
| NORTH ANCHOR (escort, search, strike; only one with `hints: true`) | Find (`FIND`), Track to TQ4 (`TQ`), Engage (`CG`, `ESCORTS`) | Fix (bearing cuts), Identify (neutrals), Decide (signals), Red's chain | Assess, network |
| COLD IRON (submarine barrier) | Find (`DETECT`), Track to TQ3 (`HOLD`), Engage (`KILL`) | Layer, buoys, dipping sonar | Identify (sub tracks are never neutral), Assess |
| HAMMERFALL (carrier strike) | Deck build (`ARMED`, `AIRBORNE`), Engage (`CG`) | Custody during flight, release range | Find (Red starts located), Assess |
| CLEAN HANDS (identification) | Identify (`ID`: six visual identifications), Find, Engage, wrong-target (`CLEAN`) | ESM fingerprints, formation logic | Deception by Red, AIS |
| IRON RAIN (air defence) | Red's Engage vs. Blue defence (`SURVIVE`, `LEAKERS`) | Fire-control channels, decoys, gun | Red's Find (starts with Blue located) |

No scenario scores Fix, Target (network), Decide (authority) or Assess directly. A graded ladder that isolates one link per short scenario would need only new objective `check` functions plus the attach points in section 9.

## 8. Incidental defects found while reading (relevant to teaching)

- `TacticalOverlay._drawSignalPins` returns early when no signal is open (`if (!sys || !sys.active.length) return`), so the cued national datum circle **disappears whenever no decision card is up**, which is most of its 45-minute life.
- `_drawIntelBox` hides itself when `objectives[1].done` — index 1 is "TQ" in NORTH ANCHOR but "AIRBORNE" in HAMMERFALL — and its label hard-codes "5.5 HRS OLD" although `Scenario.applyPosture` sets the age from `intelAgeH`.
- `stats.emconViolations` is never incremented; `Track.threat` and `Track.assigned` are never used.
- Sonobuoy life: `World.dropSonobuoy` uses 3,600 s; `weapons.db` `SONOBUOY.life` says 2,400 s.

## 9. Where new teaching features would attach

| Feature | Attach point | Notes |
|---|---|---|
| Per-ship pictures and link latency | `Sensors._contribute` and `TrackTable` | Give each unit a local table; add a `LinkSystem.step` in `World._substep` (after `sensors.run`) that copies local tracks into the side table after a delay if `linkTx`, else holds them. Mid-course already reads `track.linked`. |
| Jamming / comms denial | `Sensors._radar` (multiply `pd`), the new `LinkSystem`, `Ordnance._asm` mid-course block | Same pattern as the weather factor `_localWx`. |
| Misassociation and false tracks | `TrackTable.ensure` | Currently keyed by `truth.id`; would need a gating/association step keyed by position. Largest change in the list. |
| Real release authority | `World.engage` | One check against `signals.standing` (add `weaponsFree`) and `track.identity`; the `WEAPONS_FREE` card's ACK gets an `apply`. |
| Uncertain BDA | `World._onOrdnanceEvent` (`HIT`), `World._reap` | Report impacts and kills only if a Blue sensor contributed to the target's track in the last N seconds; otherwise "impact unobserved". |
| Scenario teaching objectives | `scenarios.db.js` objective `check(w, m, c)`; shared context `missionContext` | Add fields to `missionContext` (e.g. `linkedTracks`, `fixAngle`); objectives are already data. `Mission._hints` runs only if `def.hints`. |
| New decision cards | `GENERATORS` in `Signals.js`, `SCHEDULED` beats | Each card has `check` (pure) and `apply`; credits and demerits flow into `Mission.score` and the debrief automatically. |
| Overlay layers | `TacticalOverlay.draw` call list; models: `_drawKillWeb`, `_drawBearingCuts`, `_drawEngagePreview` | A "Red's picture of us" layer would read `world.picture(SIDE.RED)` and draw ellipses on Blue units. |
| Engagement dialog honesty | `Hud._estimateLeakers`, `Hud._engageSolution` | Replace `truthRef` reads with held-track classification; share constants with `Defense.js`/`Ordnance._sam`; use or drop `pkTerminal`. |
| Debrief | `main.showDebrief`; data in `world.stats`, `stats.moments`, `signals.log`, `RedCommander.log` | Add per-salvo rows (`tqAtLaunch`, `midcourseUpdates`, `result`) by keeping fired `Ordnance` records in `stats`; add TQ history samples in `World._substep`. |
| Moments ledger | `World.moment(rank, text)` | Any new event (link lost, track faded during a missile's flight, Red reached TQ4 on the HVU) can be ranked into the debrief timeline with one call. |
