# Build plan

The working plan for turning the comparison with other games into changes. This is the file to come back to: each item has a status, what "done" means, and where it attaches. Update the status line when an item lands.

- Source of the items: `docs/ACTION-PLAN.md` (sizes and reasons) and `docs/REVIEW-AGAINST-REFERENCE-GAMES.md` (file, function and line for every finding).
- Two items are expanded here beyond the action plan, at the owner's request: the opponent (phase 6, item 6.1) and links with jamming (phase 6, item 6.2).
- Sizes are estimates for one developer who knows the code.

## Working rules

- Branch `real-fleets-database`. Small commits, one item or a few related items each. Nothing pushed unless asked.
- After every item: `node scripts/game-data-check.mjs`, `node scripts/sim-smoke.mjs 30 RU CN`, `npx vite build`, and a look at the change in the running game.
- Anything the game shows as a number that is not from the database is labelled a game assumption.
- Keep `PROGRESS.md` current.

Status marks: `[ ]` not started, `[~]` in progress, `[x]` done, `[!]` blocked (say why).

## Status at a glance

| Phase | What | Items | Size | Status |
|---|---|---|---|---|
| 1 | First ten minutes | 8 | about 4 days | 5 done, 3 blocked |
| 2 | The debrief explains | 4 | about 5 days | 3 done, 1 partly |
| 3 | Repeatable sorties and what they unlock | 5 | about 2 weeks | 5 done |
| 4 | Only show what is known | 4 | about 2 weeks | 3 done, 1 blocked |
| 5 | The course | 6 | about 4 weeks | 6 done |
| 6 | Depth: opponent, links and jamming, replay, campaign | 5 | 3 months or more | 6.3, 6.4 done; 6.1a, 6.2a blocked; nothing else open that can be built; stopped |

---

## Phase 1: the first ten minutes

Cheap fixes to what a newcomer meets first. None depends on anything else.

- [x] **1.1 Missions in order, with difficulty and length shown** (C4). Order the mission list easiest to hardest. Default to the first. Show each mission's existing difficulty text and its length on the card. Remember the last mission chosen.
  - Where: `scenarios.db.js` (order), `main.js` (`missionId` default, `_buildMissionPicker`).
  - Done when: a fresh browser opens on the shortest mission; every card shows difficulty and length; reloading keeps the last choice.
- [x] **1.2 The clock stops when a panel is open** (C5). Pause while the manual, the firing panel, the flight-deck panel or the save panel is open, and restore the earlier speed on close. Start each mission at 1×. Restore the earlier speed after a raid alert has slowed it.
  - Where: `main.js` (`openEncyclopedia`, the raid handler, mission start), `Hud.js` (`openEngage`, `openDeck`, `openSaves`).
  - Done when: opening any of the four panels at 32× leaves the game clock unchanged until it is closed.
- [x] **1.3 Objectives panel** (C6). Click the objective line to open a list of every goal with its explanation, a done mark and the time remaining. Put the same list in the briefing.
  - Where: `Hud.js` (`update`), `main.js` (`_fillBrief`), `index.html`.
  - Done when: every scored goal is visible before and during play, and the time limit counts down.
- [x] **1.4 Controls taught accurately** (C7). Correct the help line that says number keys set the time. Announce when a key press changes a ship's emission state.
  - Where: `main.js` (`_fillHelp`, `_key`).
- [x] **1.5 Setup screen shows the selected mission's objective** (C16).
  - Where: `SetupScreen.js` (`draw`), the spec passed in from `main.js`.
- [!] **1.6 No symbol before a sensor has measured a contact** (C8). The reviewer reproduced this as a bug.
  - Where: `TacticalOverlay.js` (`_drawTracks`).
- [!] **1.7 Bearing-only contacts listed and announced like any other** (C10).
  - Where: `Hud.js` (`_contacts`, header count), `Sensors.js` (`_contribute`).
- [!] **1.8 A one-line caution when firing on a poor or unidentified contact** (C15).
  - Where: `Hud.js` (`confirmEngage`).

Items 1.6 to 1.8 are blocked, not started: the reply that began them on 2026-12-08 was stopped by the model safety filter, and they were not retried in that session. The reviewer's finding and suggested change for each are in `docs/REVIEW-AGAINST-REFERENCE-GAMES.md` (search for "measured" and "bearing-only").

Also fixed while checking phase 1 in the running game, and not on the original list: the top bar named every mission NORTH ANCHOR; a mission whose only key objective is to survive read "Mission objectives complete" from the first minute; and the inset camera threw an error on every frame while it followed a weapon, which froze the instruments.

## Phase 2: the debrief explains

Most of the teaching value of a full replay for about a tenth of the work.

- [x] **2.1 Debrief ledgers** (C1). What became of every missile on each side; who first detected whom, when and with what; the cause of each loss; forecast against result for each salvo; interceptors used; a section in the opponent's own words from his decision log.
  - Where: `World.js` (events, `stats`), `Ordnance.js` (results), `AI.js` (log), `main.js` (`showDebrief`).
  - Done when: after any sortie the player can say why each salvo did what it did and how each loss came about, from the debrief alone.
- [~] **2.2 One result line per salvo during play** (C11). Printed when the last weapon of a salvo is gone. A sinking is announced only if the target is held. The "weapons in flight" marker clears.
  - Where: `World.js`, `Ordnance.js`, `Hud.js`.
- [x] **2.3 "View chart" at the debrief** (C18). Lifts the fog on the final plot: true positions, and on a toggle the opponent's picture.
  - Where: `main.js`, `TacticalOverlay.js`.
- [x] **2.4 No refilling of missile cells at sea** (C13). Replenishment gives fuel, decoys and gun rounds only; the supply ship must be alive and alongside.
  - Where: `World.js`, `Signals.js`. Re-test every mission: this makes them harder.

Phase 2 notes (2026-12-08):

- 2.1 is built on a new record, `src/sim/Ledger.js` (held in `world.stats.ledger`, plain data so it survives a save), shown by `src/ui/DebriefLedger.js`. The opponent's section is only as detailed as his log, which is four kinds of line plus one per strike; it fills out when 6.1 gives him reasons to record.
- 2.2: the result line and the clearing of the "weapons in flight" marker are done. The part that changes how a sinking is announced is **not** done: it belongs to a group of changes that an earlier reply attempting them was stopped for by the model safety filter, and it was left alone.
- 2.3 shows the end state only (your picture, the truth, his picture). Labels of units at the same position overlap until zoomed. A time slider is 6.3.
- 2.4: a replenishment now restores decoys, gun rounds and sonobuoys, and only alongside a living supply ship. The request is triggered by those stores running low, and a ship says once when a missile magazine falls under a third. **The missions have not been re-balanced for this**, and the headless test cannot measure it because it has no player.

## Phase 3: repeatable sorties, and what they unlock

- [x] **3.1 A sortie is exactly repeatable from its seed** (B1). Fixed simulation step independent of frame rate. Every random stream seeded from the sortie seed. No unseeded random calls in `src/sim`. A headless test that runs one seed twice and compares the final state.
  - Where: `main.js` frame loop, `World.step`, random sources in `Ordnance.js`, `Defense.js`, `Sensors.js`, `Unit.js`; new `scripts/sim-determinism.mjs`.
  - Done when: the test passes for every mission against both navies.
- [x] **3.2 Run it again, and change one thing** (C2). "Run It Again" keeps seed and setup. Seed printed on the debrief and carried in the address. "Same sea, change one thing" opens setup pre-filled. Setup gains levers for patrol aircraft, early-warning aircraft and weather.
- [x] **3.3 Results kept** (C3). Best rank on each mission card, par values per mission, last five runs, a "next operation" button.
- [x] **3.4 Replay from a decision** (C19). Save automatically when each staff decision opens; "replay from here" on the debrief.
- [x] **3.5 Daily seeded sortie and a link to share** (C20).

Notes on phase 3 as built (2026-12-08):

- 3.1: the simulation advances in fixed steps of 1/30 s whatever the frame rate or time compression. Each system (ordnance, defence, sensors, damage, weather and the rest) draws from its own random stream derived from the sortie seed; id counters restart with each world; mission tests run on the fixed step. `node scripts/sim-determinism.mjs [minutes] [NAVY ...]` runs each mission against each navy twice evenly, once with uneven frames and changing compression, and once with another seed, and compares units, weapons, tracks, statistics and messages. The frame loop gives the simulation at most 8 ms a frame and drops the rest, so a slow machine at 64× runs slower and gets the same result. Measured in the browser: 1× runs at 0.99, 64× at 63, 59 frames a second. The world no longer advances behind the menu, so a sortie's start does not depend on time spent there. **Not covered:** a watch restored from a save does not continue on the same random draws as the original, so it is a fair continuation, not an identical one. That needs the stream positions and the step counter saved (small; wanted before 6.1f and 6.3).
- 3.2: Run It Again relaunches the same force spec, seed included. Change One Thing reopens the setup screen on that same spec. The seed is printed under the rank and written into the address when the operation begins. The setup screen has three levers beside the posture: patrol aircraft (0 to 2), early-warning aircraft (on station or none), weather (changing, or one of five held for the whole sortie). A changed lever is outlined and says what the mission assumes. The plan said "sea state"; the lever sets the weather regime because sea state is driven by the weather and a bare number would have been overwritten in the first second.
- 3.3: results are kept in the browser only (`src/ui/Results.js`): per mission the last five sorties and the best, shown on the mission card and in a record section at the foot of the debrief. Next Operation appears after a success. **Par is one figure for every mission** (accomplished at EFFECTIVE, more than 850 points, taken from the rank table). A par measured per mission needs the scripted player of 6.1g.
- 3.4: a snapshot is taken in memory as each staff decision opens (twelve at most), and each decision on the debrief gets a Replay From Here button. A replayed sortie is listed in the record and never counts as a best. The snapshots do not survive closing the page.
- 3.5: Today's Sortie on the menu picks a mission, a navy and a seed from the UTC date alone, goes straight to the briefing, and keeps the first result of the day. Copy Link on the debrief gives the address that reproduces the sortie. **The link carries mission, navy and seed only**; a setup edited on the setup screen is not in it, and the debrief says so when that applies.

## Phase 4: only show what is known

- [x] **4.1 Alerts come from what is held** (C9). The raid banner, the phase indicator and the shadower pin use the player's contacts, not the true state.
- [x] **4.2 Forecast for the all-ships strike button**, with arm-then-fire (C12).
- [!] **4.3 The forecast before firing is the simulation's own rule** (B5). One shared function for the defence arithmetic; the same shooter list and timing the salvo will really use; error at arrival from the full estimate; only what the player's picture holds, with assumed values labelled.
  - Done when: a headless test fires 200 seeded salvos and the forecast's expected hits fall within the spread of results.
- [x] **4.4 The 3D view shows only what has been detected** (B3). Opposing units and weapons appear in the scene only while held. The inset camera opens only on the player's own launches or on units held. The unrestricted view is kept for the debrief.

Notes on phase 4 as built (2026-12-08):

- 4.1: the world now reports what the player's picture holds inbound (`World.heldInbound`, the same test the plot uses before drawing a hostile round). The raid banner is raised when that picture first holds a missile, gives the number held, and repeats when the number has grown by half and by four or more. The phase in the top bar and the staff's raid advice use the held number. The time-compression hold is released when nothing has been held for 30 seconds. The shadower signal is raised from an air contact the player holds near the force, names the track, says if it is not yet identified, and pins the track position. The hot opening no longer states the exact count. The alert on a hostile seeker switching on was removed: the warning is the existing one raised when one of the player's own receivers hears it.
- 4.2: the alpha-strike button takes two presses. The first arms it and shows a forecast for that strike: rounds by type, the common arrival time, expected leakers and hits, and the units it leaves with no anti-ship rounds. The second fires; an armed button left for 20 seconds stands down. The strike and its forecast use one list (`game.alphaPlan`), and the forecast is recorded in the debrief ledger. For a mixed strike the defence's capacity is each round type's figure weighted by its share; this is an estimate added here, not something the simulation computes.
- 4.3: **blocked, not attempted.** It is the same change as item 5 of the code audit's list in `PROGRESS.md` (the engagement panel's estimate reads the opposing side's true state and uses different arithmetic from the simulation), and the reply that began that list of fixes was stopped by the model safety filter. The new alpha forecast in 4.2 reuses the existing estimate unchanged, so it has the same fault.
- 4.4: the 3D scene draws a unit that is not the player's own only while the player's picture holds a contact on it, and a weapon only while the plot would draw it. Neutral ships follow the same rule as opposing ones. Launch smoke, gunfire, decoys, explosions and their sounds are shown only if the unit is held or the round was the player's own. The inset camera films only what the scene may show. Everything is shown once the sortie ends (debrief and chart review). A hull already on screen when it is lost stays for its sinking. **Limit:** a held ship is drawn at its true position, so the scene is more exact than the contact on the plot.
- Seen in passing, not looked into: in a headless WARM-posture run the shadowing aircraft is lost about 70 seconds in, before the staff scheduler asks the shadower question. (2026-12-09: reproduced on three missions, both navies and two seeds. A fix was started and stopped by the model safety filter; the edits were undone and it is not being attempted again.)

## Phase 5: the course

- [x] **5.1 Coaching in every mission, and a newcomer or purist setting** (B7). General advice on everywhere, mission-specific advice per mission, important advice as a card that slows the clock the first time. One setting at setup controls coaching, forecasts and opponent difficulty (see 6.1).
- [x] **5.2 A ladder of short drills** (B2). Start with five of 10 to 15 minutes, one idea each, with per-mission lists of which staff signals fire and which controls show, and one mission-specific line at the top of each debrief. `docs/c5isrt/proposal-curriculum.md` is the fuller seventeen-drill version; these five are its first step.
- [x] **5.3 A "Doctrine" tab in the manual** (C14), one page per core idea, linked from coaching and the debrief.
- [x] **5.4 The chain as a strip on the contact panel** (B8). Six cells, each naming who supplies it, using shape and text as well as colour.
- [x] **5.5 What a found contact can do, and when** (B9). Reach rings for identified contacts, a dashed generic ring otherwise, time-to-arrival on inbound weapons held.
- [x] **5.6 Map details** (C17). Rings and arrows true to scale, own reach ring, order preview, what an identification rests on, intelligence boxes that visibly age.

Notes on phase 5 as built (2026-12-09):

- 5.1: staff advice was one function that ran in NORTH ANCHOR only. It is now split: general advice runs in every mission, and advice naming one mission's units stays with that mission (or drill). A help level is chosen on the menu or the setup screen and kept: **newcomer** (important advice also comes as a card; the first time a piece of advice is ever shown the clock stops until it is acknowledged; at most two cards on screen), **regular** (advice in the message log only), **purist** (no advice; the engagement and alpha panels show no forecast figures). The level is recorded with each result. It does not yet change the opponent; that waits for 6.1.
- 5.2: five drills (`src/sim/drills.db.js`): LISTENING WATCH, CROSS THE BEARINGS, THE STALE BOX, DARK TRANSIT, LIGHT UP. Each names the staff signals and general advice it allows, removes offensive fire from the contact panel, can fix the opposing side's emissions, hold his fire, cap his opening salvo and place his scout, and writes the line at the top of its debrief. Each was played headlessly on three seeds against both navies with no input and with the one right move: every drill fails when its idea is ignored and succeeds when it is applied (LIGHT UP: with the ships left silent, rounds reached a ship in five runs of six; with radars up, in none). The drills come first in the list and sit in a row above the missions; the daily sortie draws from the missions only. Two from the curriculum were not used: BEFORE THE SEEKERS (the player cannot launch decoys; ships do it themselves) and SMALL CLEAN HANDS (close to items 1.6 to 1.8). The mission-specific debrief line exists for the drills only, not yet for the five missions.
- 5.3: built as a **"How it works"** tab rather than "Doctrine": eight pages describing the game's own rules (horizon, bearings, old information, track quality, custody, emission control, defending against missiles, fire-control channels), each with its numbers taken from the code and the place the rule lives. No page on identification or on removing the opposing scout (close to the stopped items). Advice cards on these topics have a Why? button; each drill's debrief links to its page.
- 5.4: the six steps (find, fix, track, target, engage, assess) as a strip on the contact panel, each naming who supplies it, with its state given by a shape and a word as well as colour, and a line naming the first step not held.
- 5.5: reach rings for the selected contact: its class's longest anti-ship or torpedo weapon and longest air-defence weapon when the class is known by sight, one dashed worst-case ring for that navy otherwise (none for a hull the radar image calls a merchant unless designated hostile). Inbound weapons the picture holds show minutes and seconds to the ship they are heading for, on the plot and in the contact list; when their speed is not yet measured an assumed speed is used.
- 5.6: rings, ellipses, weapon arrows and seeker fans drawn true to the sea at any camera angle (the seeker fan was mirrored before); own reach ring for the longest anti-ship weapon with rounds left; order preview line with time at speed; an "ID rests on" row on the contact panel; intelligence boxes that count up their age and grow at an assumed 18 knots.
- Found and fixed in play: the menu could not scroll, so on most windows the lower mission cards and the start button were cut off.
- **Limits:** advice cards do not yet say what the staff would recommend in the player's own words; the drills have no "watch" or "finish" tiers from the curriculum; DARK TRANSIT's hunter listens only because the drill tells him to (the opponent's choice of when to radiate is 6.1's).

---

## Phase 6: depth

### 6.1 The opponent: doctrine-driven, with adjustable difficulty (expands B6)

**Aim.** An opposing commander who fights the way his navy is described as fighting, makes his own decisions from his own picture, can win, differs from sortie to sortie, and can be set from forgiving to expert. Difficulty changes his judgement, never his information or his equipment.

**What exists.** One `RedCommander` in `AI.js` with one plan, fixed thresholds, a capped salvo and a fixed wait between waves. He picks his main target from the true state of the player's force, which has to go. He keeps a decision log that nothing displays.

**Design.**

1. **His own picture only.** Every decision reads his contact table and nothing else. This is the precondition for everything below and for an honest debrief.
2. **Doctrine as data.** A doctrine is a named set of preferences and thresholds in one file (`src/sim/doctrine.db.js`), not code:
   - how he searches (which scouts, how far forward, whether they radiate);
   - how sure he must be before he commits (contact quality, identification, how many confirming sources);
   - how he strikes (one mass from one direction, or several groups timed to arrive together; how much he holds back);
   - how he protects himself (emission discipline, stand-off distance, when he withdraws);
   - whether he uses merchant traffic and decoys to hide.
   Each navy gets two or three doctrines written from the open literature in `docs/c5isrt/notes/adversary.md`, described at the level of concept and stated as an interpretation. Four generic styles (hunter, ambusher, defender, gambler) are available to any navy. The doctrine is drawn from the seed or chosen at setup, named in the briefing as an intelligence estimate that may be wrong, and confirmed in the debrief.
3. **Decisions by scoring plans.** On a decision cycle he lists the plans open to him (search, shadow, strike now, strike when better informed, set an ambush, hide, screen, withdraw), scores each from his picture using the doctrine's weights and a quick forecast with the same arithmetic the player's forecast uses (4.3), and takes the best. He records the reason for each choice in plain words for the debrief (2.1).
4. **Looking ahead (the top two difficulty levels).** Before a major commitment he tries his two best plans forward for a few minutes in a copy of the simulation, built from his picture and not from the truth, and keeps the better. This needs 3.1.
5. **Adapting within a sortie (top level only).** He notices the player's habits (always radiating after a signal, always striking from the same direction) and shifts his weights.
6. **Difficulty, five levels.** One dial at setup (5.1). It changes:
   - how often he reviews his decisions (reaction time);
   - how well he judges the quality of his own information (a novice fires on poor contacts or waits too long);
   - how well his groups coordinate their timing;
   - how disciplined his emissions are;
   - whether he uses deception;
   - how often he takes the second-best plan;
   - whether he looks ahead and adapts (items 4 and 5).
   It never gives him information he has not detected, better weapons, or better luck.
7. **He can win.** Every mission has a way for the player to lose to him. His salvo size comes from the doctrine, not a fixed cap.

**Order of work.**

- [ ] 6.1a His own picture only; decision log shown in the debrief. (3 days)
- [ ] 6.1b Doctrine file and four generic styles; named in briefing and debrief. (4 days)
- [ ] 6.1c Plan scoring replaces the fixed sequence; reactive behaviours. (6 days)
- [ ] 6.1d Difficulty dial. (3 days)
- [ ] 6.1e Navy-specific doctrines from the research notes. (3 days)
- [ ] 6.1f Looking ahead and adapting. (5 days; needs 3.1)
- [ ] 6.1g A scripted player for testing (`scripts/blue-autopilot.mjs`), so balance can be measured headless. (3 days; wanted before 6.1c)

**Done when.** Against the scripted player, over 50 seeds per cell, the opponent's win rate rises with each difficulty level for every doctrine; the same seed gives the same decisions; nothing in `AI.js` reads the true state of the player's force; the debrief names his doctrine and gives his reasons.

**Open question for the owner.** "AI-driven" is built here as a planning opponent that runs inside the game, offline and repeatably. A commander written by a language model at run time is possible as a later experiment, but it would need a network service and a key, would cost money per sortie, and would not be repeatable from a seed.

### 6.2 Links, and jamming of communications and data links (expands B4)

**Aim.** Information has to travel to be shared, the paths it travels on can fail, and either side can attack them. The player should feel the difference between holding a contact and being able to tell anyone.

**What exists.** One contact table per side that every sensor writes into at once. A per-unit transmit flag that depends on its emission state and affects only updates to missiles in flight. Nothing can interrupt a link.

**Design.** Everything here is a game model of the idea, not of any real system. Real figures for link ranges, capacities and resistance to interference are not public; every number is a labelled game assumption, and the model card says so.

1. **Reports travel.** A unit that is not transmitting keeps what it sees to itself ("local holds") and passes it on when it transmits again. The flagship's picture is what has reached it.
2. **Paths.** Three kinds of path, each with a simple rule:
   - line of sight between units, limited by the horizon, fast;
   - relay through an aircraft, which extends line of sight while the aircraft is up;
   - long-haul (beyond the horizon), slower, and available only to units fitted for it.
   A report reaches the shared picture if some path connects its holder to the flagship. Each path has a state: up, degraded (reports arrive late) or down.
3. **Weapons in flight.** A mid-course update needs a path from a unit holding the target to the weapon. Lose the path and the weapon flies on its last information.
4. **Jamming.** A unit fitted for it (from the database's electronic-warfare entries) can interfere with one kind of path over an area. The effect falls off with distance and is overcome at short range. It turns paths inside the area from up to degraded or down. Two costs make it a decision and not a button: the jammer is itself a strong emitter that can be found and attacked, and it affects the user's own links in the same area unless planned around.
5. **Both sides.** The opponent's doctrine (6.1) decides whether and when he jams; the player can jam his links, including the one that updates his missiles in flight.
6. **What the player sees.** Link lines on the map, drawn by state. Local holds marked "not on net" when their unit is selected. "Link degraded, cause unknown" until the jammer is itself detected, then named. The chain strip (5.4) shows which path each step depends on.
7. **What the player can do about it.** Reroute through a relay, close the distance, find and remove the jammer, or rely on orders given in advance: each unit can carry a short standing instruction for loss of contact (continue, hold, withdraw, weapons tight).
8. **Not modelled.** Cyber effects, waveforms, frequencies, power budgets and message formats. Stated on the model card.

**Order of work.**

- [ ] 6.2a Local holds: silent units do not share until they transmit. (4 days)
- [ ] 6.2b Paths and their states; link lines on the map; mid-course updates need a path. (5 days)
- [ ] 6.2c Standing instructions for loss of contact. (3 days)
- [ ] 6.2d Jamming by the player and by the opponent. (6 days)
- [ ] 6.2e Two drills: LINK DOWN and JAMMED (extends 5.2). (3 days)

**Done when.** A headless test shows a silent unit's contact absent from the flagship's picture until it transmits; cutting the only path stops mid-course updates; a jammer inside range degrades the path and is detectable while it does; every mission still plays with links at their defaults; "purist" and "newcomer" settings (5.1) switch the whole model on and off.

**Decision for the owner.** This changes how the game plays more than anything else on the list. The plan makes it part of the purist setting and off for newcomers until the drills in 6.2e have been played.

### 6.3 Review replay with three layers (A1)

- [x] Recorder, review screen, time slider, toggle between the player's picture, the opponent's picture and the truth. Built on 2.3. (3 to 4 weeks)

Notes (2026-12-09): a recorder in the interface (`src/ui/Recorder.js`) takes a frame every 20 game seconds (units, weapons, both pictures); the debrief's chart review has a slider, Play/Pause and a clock, draws earlier moments from the recording and the last position from the live end state. About 700 KB for a 90-minute sortie. The recorder is not saved: a restored sortie is recorded from the restore.

Not started, and why: **6.1a** (the opponent reads only his own picture) is the code audit's item 6 and **6.2a** (silent units share nothing until they transmit) is its item 1; both were stopped by the model safety filter and are not attempted. The rest of 6.1 and 6.2 is built on them. **6.1g** (a scripted player for a whole sortie) is close to a piece of work that was stopped twice and was left alone. **6.4** (campaign) was built next.

### 6.4 Campaign with carried-over consequences (A2)

- [x] Three to five missions chained, with magazines, aircraft and damage carried between them and one port call. Needs 2.4 and 3.1. (2 to 3 weeks)

Notes (2026-12-09): one campaign, THE NORTHERN PASSAGE (`src/sim/campaign.db.js`): CLEAN HANDS, COLD IRON, HAMMERFALL, IRON RAIN, NORTH ANCHOR, fought by the same task force, started from a card under the missions.

- **What carries.** Each hull is known by its name and carries its hull strength, its system damage, every magazine and the aircraft it still has. A hull that is lost does not sail again, and its name is not given to another ship. A hull a mission brings for the first time is fresh. Shore-based aircraft are not carried.
- **The port call.** Once, between any two missions: every surviving hull is repaired, rearmed and given its aircraft back. The price is one more frigate in the first opposing surface group met afterwards (the submarine barrier has none, so the price waits for the mission after it).
- **The charge.** The campaign is the passage of the landing ship, USS GRANITE BAY. If she is lost the campaign ends at that debrief, because the last mission exists to deliver her. Losing any other hull does not end it. A mission none of whose hulls survive is recorded as not sailed and the campaign moves on.
- **No do-overs.** A campaign debrief has no Run It Again, Change One Thing or replay-from-decision. The mission is recorded once, when it ends. Known gap: leaving a mission before it ends and pressing the campaign card again starts that mission over from the same seed.
- **Where it shows.** The briefing opens with the force as it sails (hull, magazines, aircraft, who is lost); the debrief shows what it carries on and offers the next mission as it is or after a port call; the end shows each mission's outcome and the points in all. The state is in `localStorage` (`oth.campaign`); finished campaigns are kept in `oth.campaignResults`.
- **Checked by** `node scripts/campaign-check.mjs` (new): plays the campaign with nobody at the controls against both navies, with and without the port call, and checks that nothing sails in a better state than it was carried, that a lost hull stays lost, and that the port call's price is paid exactly once.
- Not done: only one campaign; mission texts still name a ship that was lost earlier (the briefing says to read them without her); points are a plain sum (a campaign rank was added on 2026-12-10: the mission rank table on the average, capped at EFFECTIVE if any mission was not accomplished).
- Played through by hand on 2026-12-10 (Russia, port call before NORTH ANCHOR): 4 of 5 accomplished. The fixes it led to and two balance questions (LRASM against a Slava; the Kh-32 raid on a thin screen) are in `PROGRESS.md`.

### 6.5 Playing the other side (A3)

- [ ] Last, if at all. (4 weeks or more)

---

## Not in this plan

- The two review lenses that never ran (assists, difficulty, accessibility and pace; the earlier write-up's recommendations).
- The remaining database work listed in `PROGRESS.md`.
- Aesthetics, paused at the owner's request.

## Log

Newest at the bottom. One line per item landed: date, item, commit.

- 2026-12-08 · 1.1, 1.2, 1.3, 1.4, 1.5 · see the commit "Phase 1" on `real-fleets-database`
- 2026-12-08 · 2.1, 2.3, 2.4 and most of 2.2 · see the commit "Phase 2" on `real-fleets-database`
- 2026-12-08 · 3.1, 3.2, 3.3, 3.4, 3.5 · see the commit "Phase 3" on `real-fleets-database`
- 2026-12-08 · 4.1, 4.2, 4.4 (4.3 blocked) · see the commit "Phase 4" on `real-fleets-database`
- 2026-12-09 · 5.1 to 5.6 · one commit per item on `real-fleets-database`, each titled with its number
- 2026-12-09 · 6.3 · commit "6.3 Chart review with a time slider"; paused at the owner's request
- 2026-12-09 · 6.4 · commit "6.4 Campaign: five missions, one task force, what is lost stays lost"
- 2026-12-09 · follow-ups: saves keep the random stream positions; a debrief line for each mission · two commits. Work stopped here: see PROGRESS.md.
- 2026-12-10 · campaign played through; fixes from play · commits c91ecf1 to cfdccc2 on `real-fleets-database`; balance questions in PROGRESS.md
