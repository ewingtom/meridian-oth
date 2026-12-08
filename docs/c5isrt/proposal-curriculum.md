# MERIDIAN as a teaching simulator: a curriculum-first design proposal

Written 2026-12-08. Design proposal only; no code was changed.

## Read this first: what this proposal rests on

The brief listed six research notes. Only two were in `docs/c5isrt/notes/` when this was written: `pedagogy.md` (teaching and wargaming practice) and `refgames.md` (reference games). The notes on doctrine, adversary systems, targeting mechanics and the code audit were **not present**. So:

- Claims about how naval warfare works are cited to the earlier report `docs/SIMULATOR-RESEARCH.md` (findings F14 to F28) and the sources it read. They should be re-checked against the doctrine and targeting notes when those arrive.
- Where this proposal says a feature "attaches to" a piece of code, that comes from my own reading of `src/sim` and `src/ui` (function names given), not from the missing audit. I read enough to place each hook; I did not trace every path.
- Citations look like this: (pedagogy.md §3.3, citing the Wikipedia page on the expertise reversal effect). The note's own source is named so a reader can go back to it.
- Anything that is my own design judgement is marked **[design judgement]**.

---

## 1. The idea in one paragraph

MERIDIAN already simulates a kill chain honestly: tracks are estimates with error, missiles fly at the estimate rather than the truth, a missile in flight needs someone to keep watching the target, and saturation of a defence is arithmetic (SIMULATOR-RESEARCH.md, "What the game already does well"). What it does not do is *teach* that chain. No commercial naval game we found teaches it either; reviewers praise the fidelity of the best ones and ask for tutorials (refgames.md, summary point 1). The proposal is to keep the simulation and put a course in front of it: short drills that each isolate one link of the chain, a visible "chain ribbon" that shows which link is holding and which is broken, silent logging of what the player actually did, and an after-action review (a structured look back at what was intended, what happened and why) that shows what each side knew at the moment of each decision. Winning stays fun and possible. It is not what gets graded.

## 2. Terms, defined once

- **Kill chain.** The steps needed to destroy a target. The US form used here is **F2T2EA**: Find, Fix (pin the position down), Track (keep following it), Target (choose a weapon and decide whether to shoot), Engage (fire), Assess (judge the result). Break any link and the attack fails (refgames.md §0, citing Wikipedia "Kill chain").
- **C5ISRT.** Command, control, communications, computers, cyber, intelligence, surveillance, reconnaissance and targeting: the people, radio links and machines that make the chain work (pedagogy.md §0).
- **Long-range fires.** Weapons that hit targets beyond what the shooter itself can see, so someone else must find and hold the target for it (refgames.md §0).
- **Track; track quality (TQ).** The computer's running estimate of where a contact is and where it is going. In this game TQ runs 0 to 6 and comes from the size of the error ellipse; TQ4, an error of 1,200 metres or less (about 0.65 nautical miles), is "weapons quality" (`TQ_BANDS` and `WEAPONS_QUALITY_TQ` in `src/sim/constants.js`).
- **Custody.** Keeping a target's position known well enough, continuously enough, that a weapon can be sent at it. A **stale track** is one whose last update is too old to trust (pedagogy.md §0).
- **Seeker basket.** The patch of sea a missile's own radar searches when it arrives. If the target is outside it, the missile misses.
- **Mid-course update.** A correction radioed to a missile in flight from someone still watching the target.
- **ESM (electronic support measures).** Receivers that listen for enemy radars. They hear far but give only a bearing (a direction), not a range.
- **EMCON (emission control).** Switching off your own radars and radios so the enemy cannot hear you (pedagogy.md §0).
- **Datalink.** A radio network that shares tracks between ships and aircraft automatically (refgames.md §0).
- **Time on top.** Missiles from several shooters timed to arrive together, to overwhelm a defence (refgames.md §0).
- **BDA (battle damage assessment).** Looking again after a strike to see what it actually did.
- **AAR (after-action review).** The structured debrief (pedagogy.md §3.7).
- **Blue / Red.** The player's side and the enemy's side.

## 3. Who the learner is

Three audiences, from pedagogy.md §7: the curious civilian (no acronyms, needs worked examples), the cadet (knows some platforms, little tactics), and the staff officer (knows the doctrine, wants open problems and transparent numbers). The course is designed for the **civilian first**, because guidance that helps a novice can be switched off for an expert, while an expert-first design cannot be made easy afterwards (pedagogy.md §3.3, citing the expertise reversal effect). Placement is by a short diagnostic sortie, not a self-chosen label (pedagogy.md §7, inference built on Salden et al. via the same page).

---

## 4. Learning objectives

Written as Mager asks: performance (what the player does), condition (in what situation), criterion (how well) (pedagogy.md §3.1, citing Wikipedia "Robert F. Mager"). Each has a code (B for building your own chain, R for breaking theirs) and the evidence the game logs. "Mastered" means the criterion was met in two of the last three attempts, on at least two different random seeds (section 7).

### 4.1 Building your own chain

| Code | Link | Objective | Logged evidence |
|---|---|---|---|
| B1 | Find | Given only a stale intelligence box and passive sensors, the player sends a sensor that can produce a position (aircraft, helicopter, second ship) toward the first ESM bearing within 5 game-minutes of hearing it. | Time from first ESM contribution on a hostile track to an order sending a unit toward it. |
| B2 | Fix | Given a contact held only by bearings, the player obtains a second bearing crossing at 30 degrees or more, or an active fix, before treating it as a position (no weapon release, no strike tasking) in 4 of 5 cases. | Release or tasking on a track whose contributors are all ESM from one unit. |
| B3 | Track | With a missile in flight that has a datalink, the player keeps a sensor contributing to the target track for the whole time of flight, so at least one mid-course update arrives in the last third of the flight. | `midcourseUpdates` per round and time of the last one, against time of flight. |
| B4 | Target | Before release, the player checks predicted error at intercept against the seeker basket, and does not fire when the engagement panel shows a chance of acquisition below 40 percent, unless they record a reason (a "fire anyway" choice with a reason picked from a list). | Snapshot of the engagement panel at release. |
| B5 | Target | With neutral shipping within one seeker basket of the aim point, the player positively identifies the target (visual or electronic fingerprint) before release. | `identityLocked` on the track at release; neutrals inside the basket at release. |
| B6 | Engage | The player sizes a salvo so that the panel's expected leakers (missiles that get through the defence) are 1.5 or more, or first removes defenders. | `_estimateLeakers` output at release. |
| B7 | Engage | Given two or more shooters at different ranges, the player schedules a salvo whose rounds arrive within a 60-second window. | Spread of arrival or impact times inside one salvo. |
| B8 | Assess | After a strike, the player tasks a sensor to look at the target (or answers the BDA signal with a look) before firing at the same target again. | Order of BDA look and re-attack on the same truth target. |
| B9 | Command | Across a sortie, the player keeps an anti-ship reserve sized to the remaining known threat, and does not spend more than half the magazine on a single target with a poor solution. | Rounds spent per target against the solution quality at release; magazine left against threats left. |
| B10 | Communications | When a link or a scouting aircraft is lost mid-engagement, the player names the broken link on the chain ribbon (one click) and restores custody with another sensor or relay within 4 game-minutes. | Time from injected failure to a new contributor on the track; correct diagnosis click. |
| B11 | Intelligence | Given an overhead cue (a satellite report of a position at a known time), the player judges its age against the target's possible movement: they do not fire on a cue older than the time the target needs to leave the seeker basket. | Age of the cue at release against basket width divided by target speed. |

### 4.2 Breaking theirs

| Code | Link attacked | Objective | Logged evidence |
|---|---|---|---|
| R1 | Their Find | With an enemy receiver (patrol aircraft or ship ESM) within hearing range, the player keeps search radars and datalink transmitters silent except in a window they declared for a shot or a search. | Seconds emitting while inside an enemy receiver's hearing range, outside a declared window. The game already counts `emconViolations`. |
| R2 | Their Fix/Track | When an enemy scout (a "shadower") holds the force, the player kills it, drives it off or breaks its track within 10 game-minutes. | Time Red's best track on any Blue ship stays at TQ4 or better after the shadower signal. |
| R3 | Their Target | The player denies the enemy's identification: does not steam the group fast and tight near Red's sensors when hiding is the plan. | Minutes Red's picture of the group meets Red's own "warship group" test (sustained speed above about 17.5 knots, two or more hulls in company, TQ4) — from `RedCommander._classify`. |
| R4 | Their Engage | Against an inbound salvo, the player launches decoys before the incoming seekers switch on. | Decoy launch time against seeker turn-on of the first inbound round. |
| R5 | Their chain, read | At three moments in a sortie, the player correctly answers "Can Red fire at you right now, and if not, which link is he missing?" | Answer against Red's actual track table at that moment. |
| R6 | Their C2 | (Later phase, needs jamming.) The player jams or deceives the enemy's link to its missiles, timed so that the jamming covers the missile's mid-course window. | Jamming on-time against Red missile time of flight. |

That is 17 objectives: 11 for building, 6 for breaking. R5 is a retrieval question, not an action, and is included because being asked to recall strengthens memory more than restudying (pedagogy.md §3.8, citing Wikipedia "Testing effect").

### 4.3 What each letter of C5ISRT becomes in the game

| Letter | In the game | Status in code today |
|---|---|---|
| Command | Choosing what to fire at, with what, and what to keep | Present: `World.engage`, signals with deadlines (`src/sim/Signals.js`) |
| Control | Who is tasked to look, who to shoot, when | Present: unit orders, `alphaStrike` in `src/main.js` |
| Communications | Datalink between sensor, shooter and missile | Partly: `linkTx` per EMCON state, `Track.linked` and `linkAge` (`src/sim/Tracks.js`); links never fail |
| Computers | The track filter that turns reports into estimates | Present: Kalman filter in `Track` |
| Cyber | Shown only as an outcome ("link degraded, cause unknown"), never as a mechanic | Absent; see section 9 |
| Intelligence | Stale intelligence box; overhead cue | Partly: `INTEL_CUE`, `INTEL_STALE` signals; no satellites |
| Surveillance | Wide passive and active search | Present: `Sensors._esm`, `_radar`, sonar |
| Reconnaissance | Sending a platform to look at one thing | Present: aircraft missions in `BlueAutonomy._flyMission` |
| Targeting | Solution quality at release | Present: `Hud._engageSolution` |

---

## 5. The course: a ladder of drills

### 5.1 Principles that shape the ladder

1. **One link per drill, then join them.** A kill chain is the textbook overload case (pedagogy.md §3.2, citing Wikipedia "Cognitive load"). Drills are "fish tanks": simplified worlds showing only the variables that matter (refgames.md §2.10, citing Gee).
2. **Short and repeated.** A single session showed no reliable learning effect in the best meta-analysis; several sessions did (pedagogy.md §1, citing Clark et al. 2016). Microgames of 10 to 20 minutes worked with officer candidates (pedagogy.md §2.5, citing CIMSEC 2025). Each drill is 5 to 15 minutes of real time.
3. **Worked example, then completion, then the full problem, with support fading as the player shows mastery** (pedagogy.md §3.3). Every drill has three tiers: *Watch* (a narrated replay of a correct run), *Finish* (the run paused one decision before the end), *Solo* (the whole drill, assists off).
4. **For players with some knowledge, try first and explain after** (pedagogy.md §3.5, citing Kapur). The diagnostic sortie does this for everyone.
5. **One new complication per drill** (refgames.md §2.4, Papers, Please).
6. **Teach with the clock stopped first.** Drills open paused; real-time pressure is added in later tiers (pedagogy.md §7, accessibility).
7. **Bridge each lesson to a principle and a real case** (pedagogy.md §3.10, citing Perkins and Salomon via Wikipedia "Transfer of learning").
8. **The 3-D view is off by default in drills.** Schematic visuals were associated with more learning than realistic ones (pedagogy.md §1, citing Clark et al. 2016). The plot is the lesson; the ships are the reward.

### 5.2 How a drill is built in code

A drill is an ordinary entry in `SCENARIOS` (`src/sim/scenarios.db.js`) with extra fields. The existing shape (briefing, intent, objectives with `check`, `phase`, `outcome`, `spec` with blue/red/neutral composition and positions) already carries most of what a drill needs. New fields:

```js
drill: { module: 2, order: 4, teaches: ['B4'], minutes: 8,
         assists: { basketRing: true, suggestShooter: true },
         inject: [{ at: 6 * MIN, kind: 'LINK_DOWN', unit: 'E2D' }],
         principle: 'You cannot hit what you cannot hold.',
         bridge: 'CASE_KEY' }
```

`inject` is handled by a small addition to `Mission.step` (`src/sim/Scenario.js`). `teaches` points at the objective codes, so the drill, its grading and its debrief all derive from the same objective. That is constructive alignment (pedagogy.md §3.1, citing Wikipedia "Constructive alignment").

### 5.3 Module 0: placement

**D0. FIRST LIGHT (8 minutes).** A small version of the full problem: one destroyer, one helicopter, one hostile frigate somewhere in a box, three merchants. No hints. Most new players will fire too early on a weak track or radiate and be found. That is intended: the drill is a productive-failure opener (pedagogy.md §3.5). Its debrief shows the chain ribbon for the player's shot and names the weakest link, then recommends where to start. Teaching point: *finding the enemy is harder than shooting him.* Evidence collected: B1, B2, B4, R1.

### 5.4 Module 1: Find and Fix

**D1. LISTENING WATCH (6 min). Teaches B1.** The ship is silent. An enemy surface-search radar comes up somewhere to the north. The player sees an ESM bearing line on the plot, the emitter's name ("TOP PLATE" or the database's equivalent), and a number: *Bearing only. Range unknown. TQ0.* The task is to send the helicopter down the bearing. Attaches to `Sensors._esm`, `_drawBearingCuts` in `TacticalOverlay.js`. Principle: *listening is cheap and safe; it tells you where to look, not where he is.*

**D2. CROSS THE BEARINGS (8 min). Teaches B2.** Two silent ships, 40 km apart, both hear the same emitter. The plot shows each bearing, the cut angle in degrees, and the resulting ellipse shrinking from TQ0 to TQ2 or TQ3. A narrow cut (under 15 degrees) gives a long thin ellipse; the player learns to move one ship to widen it. The panel shows: *Cut angle 47°. Error ±2.4 nm. TQ3 TRACKING.* Attaches to `Track.updateBearing`, `TQ_BANDS`. New complication: the second ship must move, which costs time.

**D3. THE STALE BOX (7 min). Teaches B1, B11.** The only information is the existing "stale intelligence box" (`_drawIntelBox`) and a timestamp. The box grows on the plot at the enemy's maximum speed while the player watches. Teaching point: *old information covers more sea every minute.* Bridge: China is reported to run nearly sixty ocean-surveillance satellites that locate ships by their emissions (SIMULATOR-RESEARCH.md F20, citing Wikipedia "Yaogan"); a report from one is still a report about the past.

### 5.5 Module 2: Track and Target

**D4. THE BASKET (8 min). Teaches B4.** A destroyer with a long-range anti-ship missile and a TQ3 track at 150 nm. The engagement panel (`Hud._engageSolution`) is the star. It already shows range, time of flight, track quality, *error at intercept*, *seeker basket*, *P(acquire) per round*. The drill adds an on-plot drawing: the predicted error ellipse at arrival laid over the basket circle (refgames.md §2.1, Kerbal's "predicted path before you commit"). The player can fire now (P(acquire) perhaps 25 percent) or wait for the helicopter to reach the target (P(acquire) above 80 percent) while the enemy closes. Both choices are legitimate; the debrief shows the spread of outcomes for each (section 8).

**D5. CUSTODY (10 min). Teaches B3.** Same shot, good solution, missiles away. At minute 4 of a 9-minute flight the scouting aircraft reaches its fuel limit (the existing `BINGO` signal). If nobody replaces it, the track goes stale: the game already stops mid-course updates when the track is older than 90 seconds or below TQ3 (`Ordnance._asm`), and the panel's "Mid-course guidance: AVAILABLE / UNAVAILABLE" line changes colour. The player must send a relief. Principle: *the missile flies at your picture, not at the ship.*

**D6. SMALL CLEAN HANDS (8 min). Teaches B5.** A cut-down version of OPERATION CLEAN HANDS: one hostile corvette inside four merchants, all inside one basket width. The plot draws the basket around the aim point and marks every contact inside it that is not identified. Firing with an unidentified hull in the basket produces an immediate small "citation" in the comms log, not a lecture (refgames.md §2.4). Bridge: USS Vincennes, where a reused track number, a stale identification reply and expectation of attack led to the shoot-down of an airliner (SIMULATOR-RESEARCH.md F23, citing Wikipedia "Iran Air Flight 655").

### 5.6 Module 3: Engage and Assess

**D7. TIME ON TOP (8 min). Teaches B7.** Two shooters, one at 60 nm and one at 140 nm, one target with one defender. The player can fire each ship separately (rounds trickle in and are shot down one at a time) or use the coordinated salvo. The game already holds early missiles back to a common arrival time (`World.engage`, `timeOnTop`; `alphaStrike` in `src/main.js`). The drill adds a timeline strip: one tick per round at its predicted arrival time, with the 60-second window shaded. Principle: *mass the fires, not the ships* (SIMULATOR-RESEARCH.md F16, citing CIMSEC's Distributed Maritime Operations series).

**D8. COUNT THE CHANNELS (10 min). Teaches B6.** Target group of three ships with area air defence. The panel's existing line "Hostile air defence: N FC channels held, about M rounds capacity" and "Expected leakers" are the numbers. The player discovers that a salvo of 8 against a capacity of 10 achieves nothing, and either sends 16 or first removes an escort. A hidden fourth escort (not in the player's picture) is in the group; the debrief reveals that the estimate counted only defenders the player held, which the code already does on purpose (`_estimateLeakers`). Principle: *you only count the defences you have found.*

**D9. LOOK AGAIN (7 min). Teaches B8.** After the salvo, two of three ships stop moving. One is sinking; one has stopped and is undamaged (a stationary contact looks the same on the plot). The player has eight missiles left. The BDA signal (`Signals.js`, kind `BDA`) offers a look. Firing again without looking wastes rounds on the sinking ship. Principle: *the chain ends with assessment, or it starts again blind.*

### 5.7 Module 4: The network

**D10. LINK DOWN (10 min). Teaches B10.** New mechanic (section 6.2): links are drawn as lines between units on the plot. Mid-flight, the link from the airborne early-warning aircraft to the shooter drops (the `inject` field). The chain ribbon shows TRACK going grey with the label "no path to shooter". The player is asked to click the broken link, then route through another ship or move the aircraft. Principle: *C5ISRT is a network, and the enemy's best weapon against it is cutting it* (pedagogy.md §4, inference; refgames.md §1.10, the critique of DCS's "effortless" datalink).

**D11. THE SATELLITE PASS (10 min). Teaches B11.** New mechanic (section 6.3): an overhead report arrives at minute 2 with a position, a time and an error. The next pass is at minute 14. The target is moving at 18 knots. The panel shows: *Cue age 6 min. Target may have moved 1.8 nm. Basket ±6.5 nm.* At minute 9 the numbers no longer fit. The player chooses between firing on the cue early, sending an aircraft to refresh it, or waiting for the next pass. Red Storm Rising made this kind of off-board cueing a normal part of play (refgames.md §1.4).

**D12. SOMEONE ELSE'S TRACK (8 min). Teaches B3, B10.** The shooter has its radar off and never sees the target. A helicopter 80 nm ahead holds it. The player fires on the helicopter's track, then must keep the helicopter alive and watching. Bridge: Cooperative Engagement Capability lets a ship fire on a target only another unit sees (SIMULATOR-RESEARCH.md F22, citing Wikipedia).

### 5.8 Module 5: Breaking their chain

**D13. DARK TRANSIT (10 min). Teaches R1.** An enemy maritime patrol aircraft is searching. Each ship's existing readout of how far away it can be heard (`Hud._emissionLine`) and the sensor rings (`_drawSensorRings`) are switched on. The player must cross 60 nm without being located. Radiating gives a better picture and a shorter life. Red's own track table on the player's group is shown in a corner box (see 6.4), so the player watches Red's picture grow when they emit.

**D14. SHOOT THE ARCHER (8 min). Teaches R2.** A shadower holds the force at the edge of missile range and reports. The existing `SHADOWER` signal fires. Red's bombers will launch once Red holds TQ4 on the carrier. The player must decide how to remove the scout before the archers can aim. Principle: *kill the eyes, and the long-range missile has nothing to fly at.*

**D15. HIDE IN THE LANE (10 min). Teaches R3.** The player's group must pass a Red ship's sensors inside a shipping lane. Red's classifier labels a contact a warship group only when it sees sustained speed above about 17.5 knots, two or more hulls in company, and a TQ4 track (`RedCommander._classify`). The drill shows those three tests as three lights in the Red-picture box. Slowing and spreading out keeps the lights off. Bridge: commercial shipping may be used to hide warships (SIMULATOR-RESEARCH.md F19, citing CIMSEC part 8).

**D16. BEFORE THE SEEKERS (6 min). Teaches R4.** An inbound salvo, its seeker turn-on time shown as a countdown. Decoys launched before turn-on draw rounds; decoys launched after are much less useful (`Defense._softKill`). Bridge: CSIS argued that interceptors alone cannot cope and soft kill is required (SIMULATOR-RESEARCH.md F26).

R5 ("Can Red fire at you now?") is asked as a pause-and-answer card at random moments in Modules 4 and 5 and in every capstone. R6 needs jamming and arrives in the three-month phase.

### 5.9 Spacing and returning skills

After Module 2, every later drill and capstone contains one unannounced return of an earlier trap: a stale track, a neutral in the basket, a link that drops (pedagogy.md §3.8, citing the spacing and testing effect pages). The course screen suggests a "review drill" chosen from the player's weakest mastered objective, on a new seed, at the start of each session (refgames.md §2.8, Duolingo, without streaks).

---

## 6. New mechanics the course needs (and only these)

### 6.1 The chain ribbon

A six-cell strip, FIND, FIX, TRACK, TARGET, ENGAGE, ASSESS, drawn for the selected hostile track and in the engagement panel. Each cell shows a state (holding, weak, broken) by **shape and text as well as colour** (pedagogy.md §7, citing the Game Accessibility Guidelines) and names the unit or link supplying it ("TRACK: SEAHAWK 2 via LINK, 14 s old"). Clicking a cell highlights its supplier on the plot. Idea from refgames.md §2.5 and §5 item 2 (Baba Is You's rules as visible tiles; Nebulous and Command PE's breakable links).

Each cell's state is computed from fields the track already has:

| Cell | Holding when | Source in code |
|---|---|---|
| FIND | Track exists, not faded | `Track.faded` |
| FIX | `tq >= 3` and contributors are not all one ESM unit | `Track.tq`, `Track.contributors` |
| TRACK | `linked` and age under 90 s | `Track.linked`, `Track.age`; the same 90 s test as mid-course in `Ordnance._asm` |
| TARGET | `tq >= 4`, identity locked, P(acquire) at least 40 percent | `WEAPONS_QUALITY_TQ`, `identityLocked`, `_engageSolution` |
| ENGAGE | A shooter in range with rounds, expected leakers at least 1.5 | `World.engage` range test, `_estimateLeakers` |
| ASSESS | A look at the target after the last impact | New: BDA look logged |

New file: `src/ui/ChainRibbon.js`, mounted from `Hud._detail` and `Hud._engageBody`.

### 6.2 Links as objects that can fail

Today a unit's datalink is on or off by its EMCON state (`linkTx` in `EMCON` entries of `src/sim/constants.js`), and a contributor counts as "linked" if its unit transmits (`Sensors._contribute`). Nothing can cut a link. Add: a per-unit `linkUp` flag that `Sensors._contribute` respects, a range limit between relays, and failure injections (scripted in drills, random in capstones). Draw link lines in `TacticalOverlay._drawKillWeb`, which already draws sensor-to-track lines. Jamming as a *cause* is deferred; the drill only says "link lost".

### 6.3 Overhead cue

A scheduled source of position reports with an error and a timestamp, and nothing else: no orbits, no satellite models. Implemented as a generator in `Signals.js` alongside the existing `INTEL_CUE`, calling `Track.seedPosition` / `updatePosition` with a large sigma at pass times. The panel shows cue age and how far the target could have moved since.

### 6.4 Red's picture, shown

Red already keeps its own track table (`w.tables[SIDE.RED]`). Show a small box: "What Red holds on you: best track TQ3 on KEARSARGE, 4 min old; classified as warship group: NO (speed, company, quality lights)". On in Module 5 drills; off by default in capstones; always on in the replay. This is the "telegraph what you have found" idea (refgames.md §2.3, Into the Breach), turned on the enemy's own chain.

### 6.5 The evidence log

A new `w.evidence` array beside `w.stats` in `World`, appended at a handful of hook points: `World.engage` (snapshot of track TQ, sigma, age, linked, identity, P(acquire), expected leakers, neutrals in basket at release), `Ordnance._asm` (mid-course update times), `Signals.answer` (choice and time), EMCON state changes, Red track state on Blue units each minute, injected failures and the player's response. Saved through `Save.js` like `stats`. This is the "log silently, judge against what the player knew" design (pedagogy.md §6.3).

### 6.6 The replay recorder

Every 10 game-seconds, store each side's track list (position, ellipse, TQ, identity) and truth positions. A two-hour sortie at 10-second intervals with about 60 contacts is roughly 43,000 small records: affordable in memory **[design judgement; measure it]**.

---

## 7. Assessment: grade what the player did, not whether they won

### 7.1 Rules

- **Process, not outcome.** Good decisions can end badly; judging by result is outcome bias (pedagogy.md §6.1, citing Wikipedia "Outcome bias"). Each objective is graded from the evidence log, never from the mission's SUCCESS or FAILURE.
- **Against the player's picture at the time.** Each release is judged from the snapshot taken at release, not from truth revealed later (pedagogy.md §6.3, citing Wikipedia "Hindsight bias").
- **A profile, never a single number.** A single score invites gaming the measure (pedagogy.md §4 and §6.3, citing Goodhart's law). The existing points total (`Mission.score`) stays for the capstones as a game score, shown separately and labelled "mission score, not a grade".

### 7.2 Per-objective states

Each objective is in one of four states on the course screen: **Not seen**, **Shown** (criterion met once), **Secure** (met in two of the last three attempts on two different seeds), **Slipping** (was Secure, then failed in a later drill or capstone where it returned unannounced). Drills award one to three stars from the same criteria, like Fleet Command's graded missions (refgames.md §1.6), with the stars tied to process measures, not kills (pedagogy.md §8).

### 7.3 Example criteria, with the numbers

| Objective | One star | Two stars | Three stars |
|---|---|---|---|
| B2 Fix | No release on a single-unit bearing-only track | and cut angle at fix of 30° or more | and fix reached in under 8 game-minutes |
| B3 Track | At least one mid-course update per round | Last update in final third of flight | Custody unbroken for whole flight |
| B4 Target | No release below 40% P(acquire) without a reason | Release at 60% or more | and within 5 minutes of first reaching 60% (no dithering) |
| B7 Engage | Salvo arrival spread under 3 minutes | under 60 s | under 60 s from three or more shooters |
| R1 EMCON | Under 120 s of emission inside enemy hearing outside a declared window | under 30 s | zero, and the shot still delivered |

### 7.4 Adaptive assists

Each assist is a link the computer does for the player; switching it off reveals the work (refgames.md §2.7, Microsoft Flight Simulator). Assists: basket ring on the plot, suggested shooter, automatic salvo size, automatic time on top, chain ribbon hints. An assist fades automatically once its objective is Secure (pedagogy.md §3.3, citing Salden et al. via the expertise reversal page). Experts can switch all off. "Solo" tier and capstone grading always run with assists off.

---

## 8. The after-action review screen

Replaces the current debrief in `showDebrief` (`src/main.js`), which already lists ranked moments and weighted decisions, failures first. It keeps those, reorganised under the four AAR questions: what was supposed to happen, what happened, why, what next time (pedagogy.md §3.7). It is compulsory but short: under three minutes to read for a drill.

**Tab 1, Intended and happened.** The scenario's intent text next to the objectives, as now.

**Tab 2, The shots.** One card per salvo. Each card shows the chain ribbon *as it stood at release*, the numbers the player saw (TQ, error at intercept, basket, P(acquire), expected leakers), then the outcome and the reason each round hit or missed: "acquired target", "searched empty water: target 3.1 nm outside basket at arrival", "shot down by escort you did not hold". The code already records miss reasons such as `NO ACQUISITION` and `DECOYED` (`Ordnance._asm`). A loss the player did not see teaches nothing (refgames.md §1.3, Sea Power preview), so every Blue loss also gets a card: which Red sensor found the ship, how Red's track grew, when Red fired.

**Tab 3, Replay.** A time scrubber over the plot with three layers: *what you held*, *what Red held*, *truth*. Default is "what you held"; truth is revealed by a button, so the player first reconstructs what was knowable (pedagogy.md §6.3; refgames.md §1.8, Task Force Admiral's two views; refgames.md §1.17, Kriegsspiel's umpire maps).

**Tab 4, Judgement or luck.** For each key decision, the game reruns the sortie from the saved state at that moment with 20 new random seeds, once with the player's choice and once with the main alternative ("wait for the helicopter"), and shows two small histograms of outcomes. "You fired at 25%. In 20 reruns, firing then sank the target 6 times. Waiting sank it 14 times and lost the helicopter twice." This separates good decision and bad luck from bad decision and good luck (pedagogy.md §6.3, inference built on the outcome bias page). Feasibility: `Save.js` already serialises the world and `World` is plain JavaScript with a seeded `Rng`; reruns would go in a Web Worker without rendering. The rerun must reseed the random source after restore; I have not verified that every random draw goes through `w.rng` **[check before building]**.

**Tab 5, Next time.** One thing to sustain, one to improve, each linked to the drill that trains it. Feedback is about the task, never the person (pedagogy.md §3.6, Kluger and DeNisi, marked unverified there).

**Tab 6, What this model left out.** A fixed list for the scenario (section 9) and the confidence badges for the numbers that decided the outcome (section 10).

**Excursions.** On capstones, a button: "Play the same fight again with one thing changed": no satellite, link down for 20 minutes, one fewer escort. The comparison teaches the value of each C5ISRT element better than text (refgames.md §1.17 and §5 item 6, citing the CSIS excursion method).

---

## 9. Capstone scenarios

Capstones are "sandboxes": the real system with the danger turned down (refgames.md §2.10). They unlock after the relevant modules, use assists off for grading, and give Red a real chance to win (pedagogy.md §2.3, citing Rielage via PAXsims; SIMULATOR-RESEARCH.md F13 on Millennium Challenge 2002).

| Title | Exists? | One teaching point | Objectives tested |
|---|---|---|---|
| OPERATION CLEAN HANDS | Yes (`GAUNTLET`) | Identification is a link of the chain, and it costs sensor time. | B5, R3 |
| OPERATION HAMMERFALL | Yes (`ALPHA`) | Build the strike before the track is ready, and keep custody while it flies. | B3, B7, B9 |
| OPERATION IRON RAIN | Yes (`VAMPIRE`) | Breaking their engage link: layered defence and decoys. | R4, B6 (as defender) |
| OPERATION NORTH ANCHOR | Yes | The whole chain, with the mission (getting the landing ship through) above the kill. | All B, R1, R2 |
| OPERATION TWO CHAINS | New | A race: both sides searching, each with one scout. Whoever completes the chain first wins. The replay shows both chains side by side. Bridge: Hughes, via CIMSEC, on scouting deciding who attacks effectively first (SIMULATOR-RESEARCH.md F15). | B1–B4, R1, R2, R5 |
| OPERATION BLIND SPOT | New | The overhead cue and the link both fail in the middle of the fight; the player must rebuild the chain from what is left. | B10, B11, R5 |
| THIN LINE (three sorties) | New | Missiles fired today are gone tomorrow. Magazines and losses carry over; no reload at sea. | B9 |

OPERATION COLD IRON (`BARRIER`, anti-submarine) stays in the game as an elective. It is a different chain (sound, not radar) and mixing it into the core course would double what a novice must learn. THIN LINE requires removing the 20-minute replenishment refill of missile cells (`kind: 'RAS'` in `Signals.js`), which contradicts the open record that vertical launch cells are not reloaded at sea in practice (SIMULATOR-RESEARCH.md F18). Consequences must stick: never regenerate a sunk ship inside the campaign (pedagogy.md §9 rule 15, citing Rielage).

Red behaviour: the current Red commander follows one legible doctrine (SIMULATOR-RESEARCH.md, summary). For capstones, add two or three Red personalities (cautious scout-first, aggressive early shooter, deceiver using merchant traffic) chosen by seed and named in the debrief, so the player learns judgement rather than a script (pedagogy.md §4; refgames.md §1.16, Steel Beasts' conditional enemy behaviour).

---

## 10. What the game deliberately does NOT model

Leaving these out keeps each lesson clear (pedagogy.md §2.8 on bloat, citing Bae on TACWAR; §5 on fidelity). Each is listed on the AAR's "left out" tab.

1. **Cyber as a mechanic.** No hacking, no network intrusion play. Open sources cannot support a truthful model of naval cyber effects. Cyber appears only as an unexplained outcome: "link degraded, cause unknown". The game says so.
2. **Orbital mechanics.** Satellites are scheduled report windows, nothing more.
3. **Electronic warfare detail.** No waveforms, frequency bands or jammer power budgets. When jamming arrives it is a time window with a stated, sourced-as-possible effect.
4. **Command politics and escalation** beyond a weapons-free signal. Real and important (SIMULATOR-RESEARCH.md F28), but a different course.
5. **Logistics beyond magazines and fuel.**
6. **Damage control, crew fatigue, morale.**
7. **Submarine warfare in the core course** (elective only, see above).
8. **Mines, uncrewed surface craft, ballistic anti-ship missiles** in the course for now. All real (F20, F24, F25) and each a separate chain; adding them before the basic chain is learned is overload.
9. **Precise numbers.** Kill probabilities, seeker basket widths and datalink delays are illustrative where the database's confidence is low (section 11).
10. **Narrative.** Thin briefings only. Heavier story was associated with smaller learning gains (pedagogy.md §1, citing Clark et al. 2016).

---

## 11. What cannot be taught truthfully from open sources, and how the game says so

**What can be taught truthfully.** The *structure* of the chain: that a track is an estimate whose error grows with time; that a missile flies at the estimate; that a passive bearing is not a position; that someone must hold the target during flight; that a defence has finite capacity; that emitting reveals you; that every link can be cut. These follow from geometry and arithmetic, not secrets. The rule from pedagogy.md §5 is: be faithful in structure and honest about uncertainty in numbers.

**What cannot.** Real kill probabilities; real seeker basket sizes; real datalink latencies and jam resistance; real satellite revisit times and accuracy; real Russian and Chinese doctrine for long-range targeting (SIMULATOR-RESEARCH.md F20 notes nothing could be verified about the Russian equivalent of China's ocean-surveillance satellites); how real crews perform under stress (F23). Any game outcome that depends on these numbers is illustrative, and games are not predictive in any case (pedagogy.md §2.4, citing UK MOD Wargaming Handbook §1.18–1.19).

**How the game says so.**
- **A model card**, reachable from the course screen and every AAR: a single page, in plain English, saying what the model is good for (teaching the shape of the problem), what it is not (predicting a real battle), and listing the simplifications.
- **Confidence badges on numbers.** The database already carries a range, a confidence level and sources for every figure (`data/navaldb/SCHEMA.md`, per SIMULATOR-RESEARCH.md). In the engagement panel and the AAR shot cards, every figure that came from the database gets a small marker (high, medium, low confidence) that opens the existing manual entry with its sources (`src/ui/Encyclopedia.js`). Numbers that are the game's own assumptions (the 90-second mid-course freshness, the 40 percent threshold) are marked "game assumption".
- **Ranges, not points, in the AAR.** "Expected hits 1.2 (plausible range 0.6 to 2.0 given the database's uncertainty in seeker width)" **[design judgement; requires running the estimate at the low and high ends]**.
- **One sentence at the start of the course**: "This teaches how the problem is shaped. It does not tell you how a real battle would go." Repeated on the model card, not on every screen.

---

## 12. What to build, in order

### First two weeks: prove the loop on four drills

1. Evidence log (`w.evidence`, hook points in `World.engage`, `Ordnance._asm`, `Signals.answer`, EMCON changes) and saving it.
2. Chain ribbon (`src/ui/ChainRibbon.js`) in the engagement panel, computed from existing track fields.
3. Drill fields on scenario entries and a simple **Course** screen (a list from `SCENARIOS` filtered by `drill`, grouped by module, with objective states stored in `localStorage`).
4. Four drills that need no new simulation: **D2 CROSS THE BEARINGS**, **D4 THE BASKET**, **D5 CUSTODY**, **D7 TIME ON TOP**.
5. Short AAR: tabs 1, 2 and 5 only, with the shot cards showing the ribbon at release.
6. Play-test with three people who are not naval officers: can they say, after 30 minutes, why their missile missed? That is the test of the whole design.

### By six weeks: the full ladder

7. Remaining drills D0, D1, D3, D6, D8, D9, D13 to D16 (existing mechanics).
8. Links as breakable objects and the `inject` field: D10 LINK DOWN, D12 SOMEONE ELSE'S TRACK.
9. Overhead cue generator: D11 THE SATELLITE PASS.
10. Red-picture box.
11. Replay recorder and AAR tab 3 (three-layer scrubber).
12. Watch / Finish / Solo tiers; adaptive fading of assists.
13. Model card and confidence badges on the engagement panel.
14. Existing capstones relabelled with their teaching point and objective tags; R5 question cards.

### By three months: judgement, consequence, adversary

15. AAR tab 4: rerun-with-new-seeds in a Web Worker, after confirming that all randomness flows through `w.rng`.
16. Excursions on capstones.
17. OPERATION TWO CHAINS and OPERATION BLIND SPOT.
18. THIN LINE three-sortie campaign, with the replenishment refill of missile cells removed.
19. Two or three Red personalities.
20. Jamming as a time-window effect for both sides; objective R6.
21. Export of the evidence log as a file for an instructor running a seminar (pedagogy.md §7, staff officer audience).
22. A small study: the same players, before and after the course, on a fixed test sortie, measured by the evidence profile. Pedagogy.md §1 notes the evidence that educational wargaming works is mostly anecdotal; MERIDIAN could add data.

---

## 13. Risks and how to check them

| Risk | Sign | Response |
|---|---|---|
| Drills feel like homework | Players skip to capstones | Keep every drill under 10 minutes; let players skip any drill whose objective they demonstrate in D0 or a capstone (expertise reversal, pedagogy.md §3.3). |
| Players game the measures | High stars, poor capstone play | Report profiles; return skills unannounced; grade capstones only (pedagogy.md §4, Goodhart). |
| The model teaches a false lesson | Playtesters state a rule that is wrong ("always wait for TQ6") | Judgement-or-luck tab shows waiting also has costs; D4 must have runs where waiting loses. |
| Sensor model too generous | Finding is easy | The central lesson is lost (pedagogy.md §4). Tune drills so finding takes the most time. |
| Bloat | Each drill grows a new system | Only the six mechanics in section 6 are new. Anything else needs an objective first. |

---

## Summary of claims and their sources

- Teach in short, repeated, scaffolded sessions; schematic over realistic; thin story: pedagogy.md §1 (Clark et al. 2016).
- Objectives as performance, condition, criterion; align activity and assessment: pedagogy.md §3.1 (Mager; constructive alignment).
- Worked examples fading to solo; productive failure for the opener: pedagogy.md §3.3, §3.5.
- Debrief is where learning happens; judge with the picture at the time; separate luck from judgement: pedagogy.md §3.7, §6.
- Visible, breakable links; telegraph what is found; predicted path before firing; one new rule per drill; assists that switch off; excursions: refgames.md §2 and §5.
- Doctrine points (massed fires, custody, scouting first, magazines, overhead surveillance, cooperative engagement, Vincennes): SIMULATOR-RESEARCH.md F15–F23, pending the missing doctrine and targeting notes.
- Code attachment points: my own reading of `src/sim` and `src/ui`, pending the missing code audit.
