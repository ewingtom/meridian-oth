# Overnight progress log — real fleets database

Branch: `real-fleets-database` (nothing pushed, no PR). Newest entries at the bottom.

## What was asked

1. Model Russian and Chinese naval weapons and capabilities from open sources, with real class and system names, into a database; verify with an independent judge.
2. Do the same for the United States.
3. Integrate into the game.
4. Go back to aesthetics, scored by an independent judge.
5. If work runs out, research what makes a world-class naval simulator that is also fun.

## Where things are

| Stage | State |
|---|---|
| Schema, roster, validator | done |
| Russia research | written for every category except visual notes and one sensor file (being written now). **Not yet judged**: see the 8 December entry |
| China research | written for every category; visual notes four-fifths missing (being written now). **Not yet judged** |
| US research | written except one visual file. Three files judged, fixes for those three in progress; the rest **not yet judged** |
| Independent judge | second pass running now over all 67 files, most simulation-critical first (anti-ship and air-defence weapons, then ships and submarines) |
| Game integration | done for all three navies: every unit, weapon and sensor in play is generated from the database. `game-data-check` reports 0 errors; every scenario plays against either opposing navy |
| Integration judge | not started (waits for the data judges) |
| Aesthetics | **paused at the user's request after round 18** (independent judge: 3/10 overall on a class-recognition rubric; findings and what is left are in the round 18 entry). Per-class hulls: 12 Russian and 11 Chinese classes built, judges still running |
| Kill-chain teaching research | **five research notes and one design proposal written** (`docs/c5isrt/`). The doctrine note, the second proposal, the combined document and both critiques were stopped by a safety filter twice, the second time after rephrasing and on two models. See the last entry |
| Simulator research write-up | done: `docs/SIMULATOR-RESEARCH.md` |

## Log

### 2026-12-04 — setup

- The game is `/Users/tje/newwarship` (MERIDIAN: Over the Horizon). The other candidate, `/Users/tje/games/warship`, is an older first-person station sim and was left alone.
- The game's opposing force is the fictional "Volsk Federation" with invented class names (Volna, Gromkiy, Smetlivy, Bars) on roughly Soviet-pattern stats. That is what this work replaces.
- Database lives in `data/navaldb/`. Format is in `data/navaldb/SCHEMA.md`. Every number is a "datum" carrying its value, range where sources disagree, a confidence level, an estimate flag and source ids. `data/navaldb/roster.json` is the list of classes and systems to cover: 141 platforms, 189 weapons and 110 sensors across the three countries.
- `scripts/navaldb-validate.mjs` checks every file: datum shape, that every non-null figure has a source, that every cited source exists.
- Research runs as a multi-agent workflow: one researcher per country/category chunk writes a file, then a separate judge agent — which did not do the research — re-derives the key figures from sources it finds itself, audits citations, and writes a report to `data/navaldb/judge/`; then a fix pass applies the findings and records genuine disagreements as ranges.

### 2026-12-04, evening — how the game uses the database

Written while the research agents run. None of this is committed until the game runs against real data.

- **The opposing force is a real navy, chosen before the mission**: the Russian Northern Fleet or the PLA Navy (`src/sim/opfor.js`). A scenario no longer names hulls; it asks for roles (flagship, area-defence escort, light escort, submarine, scout, bomber) and each navy fills them with its own classes. Briefings, objectives and signals are written with tokens and filled in with the fleet that is actually in the water. The invented "Volsk Federation" and its invented classes are gone from the code.
- **Units and weapons are generated, not typed in.** `scripts/navaldb-build.mjs` reads the database and `data/navaldb/game/mapping.mjs` and writes `src/sim/navaldb.gen.js`. Dimensions, speeds, ranges, warheads, magazine counts and which sensors and weapons a class carries come from the database entry. The mapping holds only game-design choices, each with its reason: which classes are in play, how a shared vertical launcher is loaded (never public), how a missile homes (checked against the database's own description), which sonar generation a set belongs to, and which 3D model stands in.
- **Game abstractions are computed by stated rules** (hit points from displacement, radar size from length x beam x a signature class, kill probability from the year a weapon entered service) and never stored in the database. `data/navaldb/game/DERIVATION.md` is generated alongside and lists every number in the game with where it came from: sourced, game abstraction, design choice, or GAP.
- **The recognition manual shows the database.** Every class, weapon and sensor in the database gets a page, whether or not it is in play, with each figure's confidence, the spread where sources disagree, and numbered links to the sources. There is a per-navy filter.
- **The opposing AI and ship self-defence no longer assume particular weapons.** They ask each unit what it carries: longest-ranged anti-ship missile, any decoy launcher, any rocket-thrown or tube-launched anti-submarine weapon.
- Close-in gun range is capped at 2 km for every navy (5 km for combined gun/missile mounts). Published "effective range" figures for rotary cannon are against aircraft; using them as written would have made an AK-630 more than twice as good against missiles as a Phalanx, which nothing supports.

Known gaps so far (will be revisited when all files are in):

- Mast heights are not published for almost any class; the generator uses 0.22 x length and says so.
- Research agents coined ids for systems the roster did not list (for example `RU_RADAR_MR350`, `RU_TORP_SET65`, `CN_RADAR_364`). Each needs its own entry; the generator lists them as GAPs.
- Opposing ships' helicopters, opposing carrier air wings, land-attack missiles, mines, depth-charge rocket launchers and anti-ship ballistic missiles fired from shore are in the database but not yet in play.
- 3D models: every real class currently borrows the nearest existing model. Recognisable models are aesthetics work, using the database's visual notes.

### 2026-12-04, 23:00 — first playable against real navies; hull models; simulator write-up

- **It runs.** With the weapon files that have landed so far, `node scripts/sim-smoke.mjs 30 RU CN` plays every scenario against both navies without error, and the game starts in the browser with MARSHAL USTINOV (Slava class), two Udaloys, two Steregushchiy corvettes, the Akula VEPR, a Tu-142 and four Tu-22M3. `node scripts/game-data-check.mjs` still reports four errors, all of them waiting on research: no torpedo entries yet (so submarines are unarmed) and no radar entries yet (so the scouts are blind).
- **Simulator write-up** (`docs/SIMULATOR-RESEARCH.md`, 454 lines). The research agent had no web search (the shared search allowance was used up by the database researchers) and says so at the top; it fetched 53 pages directly instead and marks anything it could not verify. Its top five recommendations: make magazines final (launch cells do not reload at sea — the game's replenishment signal currently refills a destroyer in 20 minutes, which the open record contradicts); a debrief ledger of what happened to every missile and who detected whom first; five short one-idea training drills; opposing commanders with several plans chosen by seed; a short linked campaign with carried-over magazines and damage. None of this is implemented yet.
- **Per-class 3D hulls.** Until now every real class borrowed one of three stand-in models. `tools/models/shipgen.py` builds a hull from a short JSON description (real length, beam and draught; deck line; superstructure blocks; masts, radars, funnels and weapons placed along the deck) in headless Blender; `tools/models/README.md` documents the format. The models carry no textures; the renderer paints and weathers them by material name. Slava-class cruiser and Akula-class submarine are done and load in the game. A second multi-agent run is building 23 more Russian and Chinese classes; each is checked by a separate judge agent that looks at the renders and compares them with the real class, then corrected.
- Navies now wear their own greys (US haze grey, darker Russian grey with red-brown decks, paler Chinese grey).
- `scripts/shot-server.mjs` is the small local receiver the game's screenshot hooks post to (it used to live outside the repo).

### 2026-12-08 — the usage limit stopped the judges; restarted

**What went wrong.** During the night of 4-5 December the account hit its usage limit for the model the agents run on (it reset on 7 December). Every agent still queued at that moment failed. The researchers had mostly finished, so the data files exist, but the judges ran last and almost all of them were lost:

- Russia: 19 of 23 files written, **0 judged**. Missing: `sensors.2` and all four visual-notes files.
- China: 20 of 24 files written, **0 judged**. Missing: visual notes 1-4.
- United States: 19 of 20 files written, **3 judged** (`platforms.submarines.1`, `.2`, `platforms.surface.3`; reports in `data/navaldb/judge/`), their fixes not applied. Missing: `visual.3`.
- Hull models: 6 built and never judged, 4 half-written, 13 never started.

So as of this entry **the database is researched and sourced, but not independently verified**, apart from three US files. Nothing in it should be read as checked until the judge column below is filled in.

**What is running now** (both on a different model, so the judge is not the model that did the research, and so a second limit does not stop this session):

1. A second pass over all 67 database files: research for the 10 missing ones, an independent judge for each, then a fix pass. Order: anti-ship/strike weapons, air-defence weapons, surface ships, submarines, anti-submarine weapons, sensors, aircraft, visual notes — so if it is cut short again, what the simulation depends on most is done first.
2. Hull models: judges for the 8 finished Russian classes (including the two I built by hand), builders for the 4 half-written and 13 new ones, each followed by a judge and a fix pass.

**A limitation the judges will report.** The researchers ran out of the shared web-search allowance within minutes and worked by opening pages directly. Several of the best sources (US Navy fact files, USNI News, Naval News, GlobalSecurity, the ONI PDFs) refuse automated readers. The result is that 3,206 of 6,095 figures are graded *low* confidence, mostly because the only page that could be opened was Wikipedia or an enthusiast site. The figures are generally the widely published ones; the grade reflects what could be opened, as the schema requires. A person with a browser could raise many of these quickly.

**Done since the last entry**

- **The US fleet is generated from the database** like the other two. 26 US classes (the ten the game already had, under their old ids so scenarios still work, plus 16 more: Ticonderoga, Burke Flight I and III, Zumwalt, both littoral combat ship classes, America, Wasp, Whidbey Island, Nimitz, three replenishment classes, Los Angeles, Seawolf, Virginia Block V). Launch-cell loads are design choices recorded with reasons in `data/navaldb/game/mapping.mjs`; none is public.
- Chinese submarines now carry torpedoes (their research file had landed late); both scouts have radar.
- Hull generator extended with what the model builders said they lacked: bulwarks that follow the deck edge, hangar doors, rectangular launcher hatches, Cross Sword / Front Dome style directors, Palash, Duet and RAM-type mounts, framed box launchers, canted funnels, array faces let into a mast. A hull shared between navies (Sovremenny, Kilo) is painted in each navy's own deck colour.
- Database now: 57 files, 455 entries, 6,095 figures, validator clean (0 errors).

**Known open questions for the integration judge**

- In the 90-minute headless runs the opposing force loses at most one unit in any scenario, and the submarine scenario ends with nobody firing. Either the test is too short or the balance is off.
- 13 US sensors named by ship entries have no database entry yet (towed arrays, electronic-support sets, electro-optics); four US radars have no published range and use a class default.

### 2026-12-08 — aesthetics round 18, then paused

The user asked to stop aesthetics after this round and research how to teach kill-chain integration instead.

**Judge.** A separate agent on a different model, given only screenshots and told to compare each ship with photographs of the real class. Its report is `.review/judge-r18.md` (that folder is not in git). Scores out of 10:

| Subject | Score | Main reason |
|---|---|---|
| Slava-class cruiser | 5 | Launch tubes flat instead of angled; Top Pair radar not readable |
| Udaloy-class destroyer | 6 | Needed paired funnels and the Rastrub launcher boxes |
| Steregushchiy-class corvette | 4 | Forecastle too short; superstructure broken up |
| Arleigh Burke | 2 | "Does not look like a Burke": the old stand-in model reads as a British Type 45 |
| Gerald R. Ford | 4 | Deck markings, island position, no parked aircraft, no "78" |
| Surface treatment | 3 | The same evenly spaced grey streaks on every surface; rust in the wrong places |
| Water | 3 | Too saturated a blue, no whitecaps or swell, weak wakes |
| Sky and lighting | 4 | Soft clouds, no real sun shadows |
| **Overall** | **3** | |

Earlier rounds (4 to 17) had reached 8.5 with a different judge whose rubric was about rendering quality. This judge marked mainly on whether a class is recognisable, which is the right test now that the ships are real ones, and the score is the honest starting point for that test.

**Fixed in this round**

- Pennant numbers painted on both sides of every generated hull, in each navy's style and position (Russian 055, 626, 619, 550, 531 confirmed in the game).
- Stains on hull sides no longer draw as evenly spaced vertical stripes (they were sampled from above, so they could not vary with height). Salt bloom and touch-up patches are softer.
- Rust weeps start at the deck edge, at scattered points, instead of everywhere.
- Russian decks darkened to the red-brown the judge asked for.
- Udaloy rebuilt with paired funnels and Rastrub boxes (by the model builders).

**Not done: the list for when aesthetics resumes**

1. US hull models. Every US class still borrows an old stand-in. Burke first (SPY-1 faces, raked mast, twin funnels), then Ford and Nimitz (angled deck, island, parked aircraft), Ticonderoga, Constellation, San Antonio, Wasp and America.
2. Slava: tubes angled 8 to 10 degrees, visible Top Pair, rising bow. Steregushchiy: longer forecastle, one continuous superstructure.
3. Sea: regrade to slate blue, whitecaps, swell; rebuilt wakes, bow wave and waterline foam.
4. Real sun shadows; one consistent grey per navy; navigation lights off by day.
5. Ensigns and jacks; sharper clouds.
6. Pennant numbers are smaller than on real Russian ships; size them from photographs.

None of the fixes above has been re-scored by the judge.

### 2026-12-08, evening — kill-chain teaching research: what exists and what was stopped

The user's new priority: research how to make the game primarily educational, still playable and fun, teaching C5ISRT kill-chain integration and long-range fire coordination.

The plan was six researchers, two independent design proposals, one combined document, two independent critics, and a revision. The agents ran on Opus 5.5. Its safety filter stopped eight of the eleven, each with the same message:

> Opus 5.5's safeguards flagged this message (https://www.anthropic.com/legal/aup). This sometimes happens with safe, normal conversations. Claude Code can't respond to this message with Opus 5.5. Try rephrasing the request in a new session or change your model. Details: `[general_harms]`

Stopped: the researchers on doctrine, on adversary systems and historical cases, on targeting mechanics, and on the code audit; the reference-games researcher at its final report (its notes file was already complete); the play-first design proposal; both critics. I began re-running the four research topics on the session's own model, then stopped that run before it wrote anything, because the notice that came with the failures says not to do the flagged work by another route. **Whether and how to continue those parts is the user's decision.**

**What exists** (`docs/c5isrt/`):

- `notes/pedagogy.md` (320 lines): what the evidence says about teaching with games. Main points: one session teaches almost nothing and several do; the debrief is where most learning happens; grade the player's process against what they could see at the time, never the result; one new idea per lesson with help that fades; a 20-rule checklist with sources. Web search was unavailable, so it rests on about 30 pages opened directly and lists what it could not verify.
- `notes/refgames.md` (273 lines): how about 30 existing games and trainers handle this subject. Main point: the best naval games simulate the kill chain and none teaches it; reviewers ask for tutorials. Its agent was stopped at its final report, so nobody has reviewed this file.
- `proposal-curriculum.md` (368 lines): a complete, buildable design that starts from the learner. Not critiqued by anyone independent. I checked its 22 references to functions and constants in the game's code and all exist. Its doctrine claims rest on the earlier `docs/SIMULATOR-RESEARCH.md`, because the doctrine notes were never written.

**What the proposal recommends**

- Keep the simulation and put a course in front of it. The simulation already models the chain honestly (tracks are estimates, missiles fly at the estimate, someone must keep watching the target); nothing on screen teaches it.
- 17 learning objectives written as things the player can be seen to do: 11 about building your own chain, 6 about breaking the enemy's.
- 17 drills of 6 to 10 minutes, one link of the chain each, each in three tiers: watch, finish, solo. Seven capstone scenarios, four of which already exist.
- Six new mechanics and no more: a six-cell "chain ribbon" showing which link holds; data links that can be cut; a timed satellite report that goes stale; a box showing what the enemy knows about you; a silent log of what the player did; a replay recorder.
- An after-action review that shows each shot with the chain as it stood at launch, replays the plot as "what you knew / what he knew / the truth", and re-runs key decisions on 20 new seeds to separate judgement from luck.
- Deliberately not modelled: cyber as a mechanic, orbits, electronic-warfare detail, escalation politics. Every displayed number carries the database's confidence mark.
- First two weeks: the log, the chain ribbon, a course screen, four drills that need no new simulation (CROSS THE BEARINGS, THE BASKET, CUSTODY, TIME ON TOP), a short review, and a test with three people who are not naval officers.

**Balance note from earlier, resolved.** The headless test showed the opposing force losing at most one unit. The test has no player and Blue has no commander of its own, so Blue never attacks. It is not evidence about balance.

### 2026-12-08, night — kill-chain research re-run with rephrased briefs

The user asked for the stopped pieces to be re-run and said rephrasing was fine. I rewrote the briefs to say plainly what the product is (an educational wargame built from published sources) and to keep to textbook, congressional-report and think-tank level. Each agent tried Opus 5.5 first and this session's model (Fable 5.2) second.

**Written this time** (`docs/c5isrt/notes/`):

- `adversary.md` (255 lines, web search worked, about 45 pages read): how open literature describes Chinese and Russian long-range maritime surveillance and targeting, where analysts say it is slow or unreliable, ten historical cases each with its lesson and a scenario idea, and a link-by-link table. Its central point: the missile is the easy part; keeping a fresh, identified position on a moving ship is the hard part.
- `mechanics.md` (267 lines, web search worked): the working quantities a teaching simulation should show. The area a ship could be in grows as (age of the data + flight time) x ship speed; a seeker takes whatever it finds in its search area; outside sources differ in coverage, error, delay and ability to identify; damage assessment is slow. Ends with a 12-step drill ladder. Seeker search areas and targeting thresholds are not public and it says so.
- `codeaudit.md` (235 lines): what the game models, link by link, with file and function names. I checked four of its claims against the source and all four hold.

**What the code audit found that matters most.** The find, fix and track links are modelled honestly. But the game currently teaches several false lessons:

1. Sharing is perfect and instant. Each side has one track table that every sensor writes into at once, including ships in full radio silence and submerged submarines. No delay, relay, capacity limit or interference exists.
2. Identification is too clean. Tracks cannot be merged, split or wrong; a listening receiver always knows a military radar is hostile; hitting your own side is impossible.
3. The decision link is cosmetic. The player can fire at contacts still marked pending or neutral; the "weapons free" signal changes nothing.
4. Assessment does not exist. Every enemy loss is announced as a confirmed kill whether or not anyone saw it.
5. The engagement panel's estimate of how many missiles get through reads the enemy's true ammunition and fire-control state, and uses different numbers from the simulation.
6. The opposing commander picks its prize from the true high-value unit, and its smarter seekers are told the target's true radar size.
7. `stats.emconViolations` is never counted, although the curriculum proposal assumes it is.

These are corrections the curriculum proposal needs before anything is built on it.

**Stopped again**, with the same message as before (now from both models: "Opus 5.5's safeguards flagged this message" and "Fable 5.2's safeguards flagged this message", details `[general_harms]`, "Try rephrasing the request in a new session or change your model"):

- `doctrine.md`: the researcher finished reading (about 40 usable pages) but was stopped while writing the notes.
- The play-first design proposal, the combined design document (`docs/C5ISRT-TEACHING-DESIGN.md`) and both independent critiques: stopped at their first message on both models.

I have not tried a third time. The notice attached to the failures says to pass the message to the user and not to do the stopped work by another route.

### 2026-12-08, late — database fixes; review against the reference-games research

**Database.** All 64 second-pass files are judged (plus the three US files judged on 4 December), none failed. Fixes were applied to 19 files before the session restarted; a fix-only run over the remaining 48 is in progress. The validator is clean. The game data has not yet been rebuilt from the corrected database.

**Review of the code against the research into comparable games** (`docs/REVIEW-AGAINST-REFERENCE-GAMES.md`). Six reviewers, one design lens each, each checked by a second agent. Four lenses completed: onboarding, map and panel readability, debrief and replay, reasons to play again. Two lenses (assists and accessibility; status of the earlier write-up's recommendations) and the written summary were stopped by the model safety filter on both models. The file is the four reviewers' checked findings laid out by a script, not a merged or ranked report. Counts after checking: 10 places where the game does the opposite of what the research recommends, 14 absent, 37 partly done, 1 done.

Findings that recur across lenses:

- The 3D view and several alerts show things the player's sensors have not found, which undercuts the map's honest fog.
- The engagement panel's forecast does not use the same rules as the simulation.
- The debrief says what happened but not what each side knew; the data for a missile-by-missile and detection ledger is mostly already recorded and never shown.
- "Run It Again" throws away the seed, and the simulation is not deterministic (wall-clock step, fixed combat dice), so the same fight cannot be replayed or varied by one assumption.
- The default path puts a newcomer into the full problem at 4x speed; each scenario's `difficulty` text is never shown.
- Missile cells are refilled at sea in 20 minutes, against the open record.

### 2026-12-08, late — database fixes applied; game data rebuilt; action plan

**Database.** Every file has now been judged by an independent agent, and the judge's findings have been applied to 65 of 67 files (each judge report ends with a "Resolution" section saying what was accepted, recorded as a range, or rejected). Two are outstanding. `ru/platforms.aircraft.3.json`: its fix pass was stopped by the model safety filter, so its findings are in `data/navaldb/judge/ru.platforms.aircraft.3.md` and have **not** been applied. `ru/visual.3.json` (paint and appearance notes, not used by the simulation): its fix pass finished afterwards and is committed, so 66 of 67 are now applied. Totals after fixes: 583 entries, 6,371 figures (908 high confidence, 2,038 medium, 3,425 low), validator 0 errors.

**Game data rebuilt from the corrected database.** 0 errors in `game-data-check`; every scenario plays headless against both navies; the game builds. One correction reached the game directly: the judge found that the range entered for the Chinese YJ-21 belonged to the ship-launched YJ-20 (the YJ-21 is the air-launched weapon and has no published range). The Type 055 now carries the YJ-20, and the YJ-21 is out of play.

**Not done on the database:** the country-level consistency check, the integration judge (game values against the database), research for systems that ships reference but no file defines (207 cross-reference warnings), and merging the chunk files into one file per category.

**Action plan** (`docs/ACTION-PLAN.md`): 32 suggested changes drawn from the review against comparable games, ordered from most to least rework (3 large, 9 medium, 20 small), with a separate suggested build order and four decisions for the owner.

### 2026-12-08, night — build plan; phase 1 started

**Build plan** (`docs/BUILD-PLAN.md`). The action plan's 32 changes arranged in build order as six phases, each item with a status mark, where it attaches and what "done" means. Two items are expanded at the owner's request: the opponent becomes a doctrine-driven planning opponent with a five-level difficulty dial (6.1), and shared information over links now includes jamming of communications and data links by either side (6.2). This is the file to return to; update its status marks as items land.

**Phase 1, the first ten minutes: five of eight items done.**

- Missions are listed shortest and simplest first (IRON RAIN, HAMMERFALL, COLD IRON, NORTH ANCHOR, CLEAN HANDS). Each card shows its place in the list, its length and its difficulty line. A new player starts on the first; the last mission chosen is remembered.
- The clock stops while the manual, the firing panel, the flight deck or the saved watches are open, and the earlier speed comes back on close. Missions start at 1x, not 4x. The speed taken by a raid alert is given back when the raid is over.
- Clicking the objective in the top bar (or pressing O) lists every objective with its explanation, whether it is met or still holding, and the time remaining. The same list is in the briefing. The top bar shows the time left.
- The help text no longer says number keys set the time. Changing a ship's emission state is announced on screen.
- The setup screen names the mission and its key objectives, and draws that mission's own objective point (it drew POINT OSCAR for all five).

Three faults found while checking these in the running game, also fixed: the top bar named every mission NORTH ANCHOR; a survival mission read "Mission objectives complete" from the first minute; the inset camera threw an error on every frame while it followed a weapon, which stopped the instruments updating.

**Blocked: items 1.6 to 1.8** (the contact-symbol fault, listing bearing-only contacts, the caution when firing on a poor contact). The reply that began them was stopped by the model safety filter and they were not retried. They are marked `[!]` in the build plan.

Checked: `game-data-check` 0 errors; all 20 headless runs ok; the game builds; each change exercised in the browser with no frame errors.

### 2026-12-08, night — phase 2: the debrief explains

Four items from `docs/BUILD-PLAN.md`, three done and one partly.

- **Debrief ledgers.** The simulation now keeps a record of every anti-ship missile and torpedo each side fires (who fired it, at what, how good the track was, how it ended and what stopped it), each salvo with the forecast the firing panel showed, what each side's defence spent, and the first time each side located each opposing unit. The debrief shows it in five new sections: who located whom first (with a one-line verdict on who had the lead and by how long), what became of every round, how each loss came about, what the defence spent, and what the opposing commander did.
- **One result line per salvo.** When the last round of a salvo is gone the weapons officer reports impacts, rounds that found nothing and rounds lost in flight, with the forecast beside it. The "weapons in flight" marker on a contact now clears; it never did.
- **View Chart.** A button on the debrief opens the final plot with three layers that can be shown together: your picture, the truth, and the opposing commander's picture with a line from each of his contacts to the thing it really was.
- **No missile reloads at sea.** A replenishment restores decoys, gun rounds and sonobuoys only, and only if the supply ship is afloat and the ship got alongside. This is a game rule drawn from the open record, not a database figure.

Not done: the change to how a sinking is announced (part of 2.2), left alone because an earlier attempt at that group of changes was stopped by the model safety filter. Not measured: whether the missions are still winnable without missile reloads; the headless test has no player.

Checked: `game-data-check` 0 errors; all 20 headless runs ok; the game builds; a full IRON RAIN sortie run to its end in the browser, the debrief sections read, the chart opened with each layer and closed again, no frame errors.


### 2026-12-08, late night — phase 3: repeatable sorties and what they unlock

All five items of phase 3 in `docs/BUILD-PLAN.md`.

- **A sortie is exactly repeatable from its seed.** The simulation advances in fixed steps of 1/30 s whatever the frame rate or time compression, every system draws from its own random stream derived from the sortie seed, and nothing in `src/sim` uses an unseeded random call during play. `node scripts/sim-determinism.mjs 10 RU CN` runs each mission against each navy twice evenly, once with uneven frames and changing compression, and once with a different seed: all ten repeat exactly and differ on the other seed.
- **Run It Again fights the same sortie.** It used to draw a new sea. Change One Thing reopens the setup screen on the same sea. The setup screen has three new levers: patrol aircraft, early-warning aircraft and weather. The seed is printed under the rank and written into the address.
- **Results are kept** in the browser: best result on each mission card, a record section on the debrief with the last five sorties, par, and a Next Operation button after a success.
- **Replay from a decision.** Each staff decision on the debrief has a Replay From Here button that goes back to the moment the signal arrived.
- **Today's Sortie and Copy Link.** One mission, navy and seed a day, the same for everyone; a link on the debrief reproduces a sortie.

Limits, also written in the plan: a watch restored from a save is not an identical continuation (the random stream positions are not saved); par is one figure for all missions until there is a scripted player to measure each; a shared link does not carry a setup the player edited.

Checked: `game-data-check` 0 errors; the headless runs; the repeatability test; the game builds; in the browser a full IRON RAIN sortie to its debrief, Run It Again (same seed), Replay From Here (clock back at the signal, the signal open again), Change One Thing (setup open on the same seed, early-warning aircraft removed and a gale held, both present in the sortie that followed), Today's Sortie (straight to the briefing), 1× and 64× keeping time at 59 frames a second, no frame errors.

### 2026-12-08, later still — phase 4: only show what is known

Three of the four items in phase 4 of `docs/BUILD-PLAN.md`; the fourth is blocked.

- **Alerts come from what you hold.** The raid banner, the DEFEND phase in the top bar, the staff's raid advice and the shadower signal now come from the player's own picture. Before, the banner appeared with the exact count the moment the opposing side fired, at any range, while the plot was still empty.
- **Alpha strike is two presses with its own forecast.** The first press shows rounds by type, arrival time, expected leakers and hits, and which units it empties; the second fires.
- **The 3D view shows only what is held.** Opposing and neutral units, their weapons, and their smoke, flashes and sounds appear in the scene and the inset camera only while the player's picture holds them. Everything is shown after the sortie.
- **Blocked: 4.3** (the forecast uses the simulation's own rule and only what the player holds). It is the same change as one in the code audit's list whose fix attempt was stopped by the model safety filter, so it was not attempted. The alpha forecast reuses the existing estimate and shares its fault.

Checked: `game-data-check` 0 errors; all 20 headless runs ok; the repeatability test passes for all ten; the game builds. In the browser: IRON RAIN raised the banner with 8 held of 12 in the air and then "raid count now 12"; in NORTH ANCHOR (cold) the camera placed on an undetected cruiser showed empty sea, and the same view with the debrief rule on showed the ship; the alpha button armed without firing, showed its forecast, fired 56 on the second press, and the forecast reached the ledger. Headless: the shadower check returns a signal naming the held track with the pin on the track. Not confirmed by a clean screenshot: the armed alpha panel (the preview pane was in the background and its screenshots were stale; its layout was read from the page instead). Not seen in play: the shadower signal card itself.

### 2026-12-09 — phase 5: the course

All six items in phase 5 of `docs/BUILD-PLAN.md`, one commit each.

- **Help level.** Newcomer, regular or purist, chosen on the menu or the setup screen. A newcomer gets important staff advice as a card; the first time a piece of advice is ever shown the clock stops until it is read. A purist gets no advice and no forecast figures. Staff advice now runs in every mission, not only NORTH ANCHOR.
- **Five drills.** LISTENING WATCH, CROSS THE BEARINGS, THE STALE BOX, DARK TRANSIT and LIGHT UP, about ten minutes each, one idea each, first in the list. Each fails when its idea is ignored and succeeds when it is applied, checked headlessly on three seeds against both navies.
- **How it works.** A new tab in the manual: eight short pages on the rules the game runs, with the code's numbers. Advice cards and drill debriefs link to them.
- **The six steps on the contact panel**, from finding to assessing, each naming who supplies it.
- **What a contact can do, and when.** Reach rings for the selected contact; time to arrival on inbound rounds the picture holds.
- **Map details** drawn true to scale at any camera angle, plus an own reach ring, an order preview, what an identification rests on, and intelligence boxes that age.
- **Fixed:** the menu could not scroll, so on most windows the lower cards and the start button were cut off.

Checked after each item: `game-data-check` 0 errors; all 40 headless runs ok (now including the drills); the repeatability test passes for all 20; the game builds. In the browser: the help picker and the advice card that stops and releases the clock; the six-step strip on a held contact; drills in the menu, their briefing and debrief lines, no Engage button in a drill; every "How it works" page renders, and the Why? button and the debrief link open the right page. Not seen in play: a full drill played by hand at 1× speed, start to finish.

### 2026-12-09 — 6.3, then paused

- **Chart review with a time slider (6.3).** The sortie is recorded every 20 game seconds; the debrief's chart can be wound back or played through, with your picture, the truth and his picture at any moment. Checked in IRON RAIN: 267 frames, slider and Play work, no errors; all checks pass.
- **Not started:** 6.1a and 6.2a are code-audit items 1 and 6 (stopped by the safety filter); the rest of 6.1 and 6.2 depend on them; 6.1g was left alone for the same reason. 6.4 (campaign) is next.
- Paused here at the owner's request.

### 2026-12-09 — 6.4: the campaign

- **THE NORTHERN PASSAGE.** Five missions (CLEAN HANDS, COLD IRON, HAMMERFALL, IRON RAIN, NORTH ANCHOR) fought by one task force, started from a card under the missions. Each hull carries its damage, magazines and aircraft into the next mission it sails in; a hull that is lost stays lost.
- **One port call** between any two missions: repair, rearm, aircraft replaced. Its price is one more frigate in the next opposing surface group.
- **The landing ship is the charge.** If USS GRANITE BAY is lost the campaign ends there. Any other loss is carried and the campaign goes on.
- **No do-overs** from a campaign debrief. Known gap: quitting a mission before it ends and sailing again restarts it from the same seed.
- **New check:** `node scripts/campaign-check.mjs` plays the campaign headless against both navies, with and without the port call.
- Also: the manual link button in briefings and debriefs was unstyled; it now matches the rest.

Checked: the campaign check passes (20 and 45 minutes a mission); `game-data-check` 0 errors; all 40 headless runs ok; the repeatability test passes for all 20; the game builds. In the browser, with missions ended by hand: the menu card before, during and after a campaign; the briefing table; damage, a lost frigate, halved magazines and a lost helicopter carried into the next mission; the port call and its extra frigate arriving in HAMMERFALL (not in COLD IRON, which has no surface group); five lost aircraft and a drawn-down magazine on the carrier carried from HAMMERFALL to NORTH ANCHOR; the campaign completing; the campaign ending when GRANITE BAY is lost. Not seen: a campaign played by hand at normal speed from start to finish.

### 2026-12-09 — saves keep the random streams

- A save now records where each random stream has got to, and a restore puts them back. Older saves still load.
- **Still a limit:** a restored watch is not an identical continuation. Tested on four missions against both navies: the world is identical at the moment of restore, but ten minutes later the opposing ships are a few hundred metres from where the original run has them, because the opposing commander's plan state and the systems' timers are not in the save. Closing that means saving those too; not done.

### 2026-12-09 — a debrief line for each mission

- Each of the five missions now opens its debrief with one sentence of counts and times from that sortie, as the drills do: rounds fired at the force and how many arrived (IRON RAIN); when the first anti-ship round left and on what track quality (HAMMERFALL); who first held the submarine and how far away (COLD IRON); when the first weapons-quality track came, the first shot, and whether GRANITE BAY arrived (NORTH ANCHOR); rounds fired and neutral hulls sunk (CLEAN HANDS).
- **Seen while testing, not changed:** in NORTH ANCHOR the Hawkeye starts airborne and radiating, and on two of three seeds tried it holds the opposing surface group at weapons quality within seconds of the start, from over 160 nm. On those seeds the mission has no search phase unless the player takes the Hawkeye away on the setup screen. This is a balance question for the owner.

### 2026-12-09 — where the plan stands, and why work stopped

- **Done in phase 6:** 6.3 (chart replay) and 6.4 (campaign).
- **Not built:** 6.1a and 6.2a were stopped by the model safety filter earlier; the rest of 6.1 and 6.2 is built on them. 6.1g was left alone for the same reason. 6.5 (playing the other side) is marked "last, if at all" and needs a computer-played Blue side, which is the same kind of work as 6.1g.
- **The shadower follow-up was stopped too.** In WARM posture the shadowing aircraft is lost about 70 seconds in, before the staff's question about it is asked (reproduced on three missions, both navies, two seeds). A fix was started, the safety filter stopped it, and the edits were undone. The tree is at the last commit.
- Nothing left in the plan can be built without touching work the filter has stopped, so the run ends here. Nothing is pushed.

### 2026-12-10 — THE NORTHERN PASSAGE played through, and what it turned up

Played the campaign against Russia in the browser, one mission after another, with the port call taken before NORTH ANCHOR. Result: 4 of 5 missions accomplished, +10,963 points.

| Mission | Result | Lost |
|---|---|---|
| CLEAN HANDS | Accomplished, DISTINGUISHED, +2258 | — |
| COLD IRON | Accomplished, DISTINGUISHED, +1830 (Akula sunk by helicopter torpedoes) | one helicopter (before the bingo fix) |
| HAMMERFALL | Failed, MARGINAL, +2303 (Udaloy sunk, Slava not; 3 of 40 rounds hit) | — |
| IRON RAIN | Accomplished, DISTINGUISHED, +1937 (both HVUs afloat) | MERIDIAN, VANGUARD |
| NORTH ANCHOR | Accomplished, DISTINGUISHED, +2635 (Slava sunk by 16 NSM, 7 hits; GRANITE BAY at POINT OSCAR) | KEARSARGE BAY |

Each code fix reloads the page and restarts the mission in progress, so IRON RAIN was played twice and NORTH ANCHOR four times; only the last run of each is in the record.

**Fixed (one commit each, after 2c2958a):**
- Aircraft cameras back; emitter names a player can read. The first sonobuoy no longer stops the game. Aircraft weapons go back to the magazine on landing and count in the carry.
- A convergence-zone contact is plotted in the zone (it was drawn 7 km out instead of 55 km); boats nobody has heard are not drawn.
- From CLEAN HANDS and COLD IRON: COLD IRON's submarine has its own transit; helicopters ditched at bingo (bingo now allows for the distance home, and returning aircraft steer to the moving deck); signal helicopters came from nowhere (they now launch through a deck and need a ready airframe); launch reports named by weapon; engage panel's range and time of flight from the real shooters; several text fixes.
- Orbits: the correction had its sign reversed, so a CAP or the rescue helicopter flew away from its station (one ended 317 km out).
- High divers (Kh-32, YJ-12) hit from 31 km altitude, above every interceptor's ceiling; in IRON RAIN three escorts were sunk with 128 ESSM unfired. They now dive on the target.
- Strike packages: ten Hornets fired two rounds every half minute. They now hold until their rounds would arrive with the slowest member's, and share one time on top; mixed LRASM and Harpoon waves land within about 160 s.
- Shouldering a neutral detached the formation guide; her course was overwritten and the whole force drifted south-west, away from POINT OSCAR. Detaching answers no longer take the guide, and the shouldering escort and the convoy picket now rejoin when their time is up (they never did).
- Smaller: the AIRPLAN signal turned up hours late; two salvos in the same second were reported as one; the SAM-envelope, saturation and go-quiet hints said things the picture did not support; an enemy ship sunk earlier sailed again under the same name (the campaign check now catches this).

**Seen, not changed: questions for the owner.**
1. **LRASM does not get through a Slava.** In HAMMERFALL, 24 LRASM and 16 Harpoon scored 3 hits, which sank a Udaloy and left the Slava afloat. In the recorded NORTH ANCHOR, 20 LRASM and 22 Tomahawk scored nothing; in an earlier attempt the Tomahawks' seekers took a Udaloy instead. Sixteen sea-skimming NSM killed the Slava with 7 hits. LRASM cruises at 12 km and starts down only about 80 km from its aim point, so the S-300F engages it for most of the run-in. That is a deliberate high-then-low profile inside a calibrated model, so I have left it; as it stands, HAMMERFALL can hardly be won with its loadout.
2. **NORTH ANCHOR's Backfire raid sinks the carrier every time.** Sixteen Kh-32 at about 69 minutes put five rounds into KEARSARGE BAY with a two-escort screen. Reproduced headless with radars lit: the Kh-32 is tracked from 300 km, but CUTLASS's 12 fire-control channels are taken by SM-6 shots at the P-1000s, each booked for about 160 s (range over interceptor speed, plus assessment). Fire-and-forget rounds also keep their channel, because the recount ignores the flag. I tried booking by closing speed instead: no change here, and against China all four IRON RAIN escorts were sunk instead of one YJ-12 hit, because the defence then spends its magazine faster. Reverted. The channel model is what holds the saturation balance, so changing it is your call.
3. IRON RAIN still costs two escorts to the Kh-32 even with the dive fix. Letting a second interceptor go when the first cannot be assessed in time made no difference, so it was reverted.

Checked after the last commit: `game-data-check` 0 errors, 0 warnings; 60 headless runs ok; repeatable; campaign check all ok against both navies with and without the port call (it now also sinks an enemy hull and checks the name is not reused); the game builds. The tree is at cfdccc2; the branch is not pushed since.
