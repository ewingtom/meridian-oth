# Action plan: changes suggested by the comparison with other games

Written 2026-12-08. A plan only; no code was changed.

## What this is built from

`docs/REVIEW-AGAINST-REFERENCE-GAMES.md`: four reviewers compared the code with the research into about thirty comparable games (`docs/c5isrt/notes/refgames.md`) and the earlier write-up (`docs/SIMULATOR-RESEARCH.md`), and a second agent re-checked every code claim. That review has the file, function and line for everything below; this plan does not repeat them.

Limits:

- Two review lenses never ran (assists, difficulty, accessibility and pace; the status of each recommendation in the earlier write-up). Nothing here covers them.
- Sizes are my estimates for one developer who knows the code, not measurements. "Days" means working days.
- The order below is by amount of rework, largest first, as asked. It is not the order to build in. The suggested build order is at the end.

## Summary

| Tier | Packages | Rough size each |
|---|---|---|
| A. Large rework | 3 | 2 to 4 weeks |
| B. Medium rework | 9 | 3 to 8 days |
| C. Small changes | 20 | 1 hour to 2 days |

---

## A. Large rework

### A1. A review replay with three layers: your picture, his picture, the truth

- **Lesson.** The research ranks this as the single most valuable teaching device: a replay that shows what each side knew and when (Task Force Admiral's two views, Kriegsspiel umpire maps). Today the debrief says what happened, not what was knowable.
- **Change.** Record a compact frame every 10 to 20 game seconds (true positions, both sides' contact tables, emission states, weapons in flight). Add a "Review the plot" screen with a time slider and a three-way toggle, reusing the existing map drawing.
- **Touches.** `World` step loop (recorder), `Save.js` (store or drop the recording), `TacticalOverlay.js` (draw from a frame, not the live world), `main.js` debrief, new screen in `index.html`.
- **Size.** 3 to 4 weeks. The recorder is small; the map code assumes a live world in many places and has to be taught to draw from a frame.
- **Depends on.** Nothing. C18 (fog lifted at the end) is a cheap first step and should be built first to prove the idea.

### A2. A short campaign where missiles, aircraft and damage carry over

- **Lesson.** "Missiles fired today are gone tomorrow" (Red Storm Rising's front line, Sea Power's campaign, Into the Breach's power grid). A single sortie cannot teach economy of weapons, because nothing is lost by spending them.
- **Change.** A small campaign module holding the force between sorties (hulls with magazines, damage, aircraft). Each scenario accepts a carried force in place of its fixed list. Chain three to five existing scenarios with one port call. Write results back at mission end.
- **Touches.** New `Campaign.js`, `Scenario.js` (`defaultSpec`, `buildScenario`), `scenarios.db.js` (each `spec()`), `Save.js`, menu and debrief in `main.js`.
- **Size.** 2 to 3 weeks.
- **Depends on.** C13 (no refilling missile cells at sea), otherwise carry-over means nothing. Better after B1.

### A3. Playing the other side

- **Lesson.** Several surveyed games let the player command either side, which teaches the opponent's problem directly.
- **Change.** A player-facing interface for the opposing navy and a computer commander for the US side.
- **Size.** 4 weeks or more. The reviewers recommend leaving it until the rest is done. Listed for completeness.

---

## B. Medium rework

### B1. Make a sortie exactly repeatable from its seed

- **Lesson.** Seeded challenges, "same fight with one thing changed", par scores and "how much was luck" (CSIS excursion method, Trackmania ghosts, Zachtronics histograms) all need the same seed to give the same fight. The checker found it does not: the simulation steps on wall-clock time, the combat dice restart identically on every page load whatever the seed, and one module uses unseeded random numbers.
- **Change.** Run the simulation on a fixed step, independent of frame rate. Seed every random stream from the sortie seed. Remove the unseeded calls. Add a test that runs the same seed twice headless and compares the result.
- **Touches.** `main.js` frame loop, `World.step`, the random sources in `Ordnance.js`, `Defense.js`, `Sensors.js`, `Unit.js`.
- **Size.** 4 to 6 days, most of it finding every source of variation.
- **Unlocks.** C2, C3, C19, C20 become meaningful; A1's "replay from here" becomes exact.

### B2. A ladder of short single-idea drills

- **Lesson.** One concept per short graded lesson before the sandbox (chess puzzles, Fleet Command stars, ten-to-twenty-minute microgames in officer training). Today the shortest mission is 90 minutes and every mission runs every complication at once.
- **Change.** Three to five drills of 10 to 15 minutes in the existing scenario format, shown as a separate row on the menu. Per-scenario lists of which staff signals may fire and which controls are shown, so a drill contains only its own idea. One mission-specific line at the top of each debrief stating what that mission taught.
- **Touches.** `scenarios.db.js` (new entries, `signals`, `ui`, `debrief` fields), `Signals.js` (filter by the list), `Hud.js` (hide control groups), `main.js` (menu row, debrief).
- **Size.** 6 to 8 days. Mostly writing and tuning the drills.
- **Depends on.** C4, C6. `docs/c5isrt/proposal-curriculum.md` has a fuller 17-drill version of this.

### B3. The 3D view shows only what has been detected

- **Lesson.** "The map shows only what someone has detected" (DCS Combined Arms), with the full view kept for the review. The map already does this; the 3D scene and the inset camera do not, so panning the camera reveals what the map hides.
- **Change.** Draw opposing ships, aircraft and weapons in the 3D scene only while the player's side holds a contact on them. Open the inset camera only on the player's own launches or on units held. Keep the unrestricted view for the debrief.
- **Touches.** `SceneView.js` (unit and weapon streaming, pinned units), `main.js` launch handler, `PipDirector.js`.
- **Size.** 3 to 4 days.

### B4. Shared information travels over links that can be silent

- **Lesson.** Explicit, breakable links between units (Command Professional Edition's communications networks, Nebulous) and the criticism of "effortless" shared data in DCS. Today every unit's report reaches the common picture at once, including from units that are not transmitting.
- **Change.** A unit that is not transmitting keeps its reports to itself and releases them when it transmits again. Show those local-only holds, marked "not on net", when that unit is selected. Draw the links on the map.
- **Touches.** `Sensors.js` (how reports reach the shared table), `Tracks.js`, `TacticalOverlay.js`, `Hud.js`.
- **Size.** 5 to 8 days. It changes a core assumption, so every scenario needs re-testing.

### B5. The forecast before firing matches what the simulation then does

- **Lesson.** "Predicted path before you commit" (Kerbal manoeuvre nodes): the preview is only worth having if it is the real rule. The review found the panel uses different figures, a different flight time and a simpler error estimate than the simulation, and can show two contradictory lines.
- **Change.** One shared function for the defence arithmetic, called by both the simulation and the panel. Flight time and shooter list computed the way the salvo is actually built. Error at arrival from the full estimate, drawn as the grown ellipse. Use only what the player's picture holds; label assumed values as assumed.
- **Touches.** `Hud.js` (`_engageSolution`, `_estimateLeakers`), `Defense.js`, `Ordnance.js`, `TacticalOverlay.js` preview.
- **Size.** 4 to 5 days.

### B6. An opponent who varies and can win

- **Lesson.** A scripted opponent teaches a script (CIMSEC fleet-exercise critique, Steel Beasts' conditional enemy behaviour). Today there is one commander with one plan, capped salvo sizes, and one mission with no way to lose ships and fail.
- **Change.** Three or four commander styles chosen from the seed, each with different thresholds for searching, standing off and salvo size; named in the briefing as an intelligence line and in the debrief. Two reactive behaviours (respond when attacked, withdraw when empty). A loss condition in the mission that lacks one.
- **Touches.** `AI.js` (`RedCommander`), `Scenario.js` (`defaultSpec`), `scenarios.db.js` outcomes, `main.js` briefing and debrief.
- **Size.** 5 to 6 days plus balance testing.

### B7. Staff coaching in every mission, and a newcomer or purist setting

- **Lesson.** "Information on demand and just in time" (Gee), and assists that switch off one by one (Microsoft Flight Simulator). Today coaching runs in one mission only, with that mission's names written into it, and arrives as one more line in a scrolling log.
- **Change.** Split coaching into general advice (on in every mission) and mission-specific advice. Show important advice as a card with an acknowledge button and slow the clock the first time each appears. A settings choice at setup (newcomer or purist) controlling coaching, forecasts and opponent skill.
- **Touches.** `Scenario.js` (`Mission._hints`), `scenarios.db.js`, `Hud.js` (signal cards), `SetupScreen.js`, `main.js`.
- **Size.** 4 to 5 days.

### B8. Each step from finding to assessing shown as a strip on the contact panel

- **Lesson.** "Make each link a visible, breakable object" (Baba Is You's rules on the board). The map draws lines between sensors and contacts; nothing shows the steps, who supplies each, or which would fail first.
- **Change.** A six-cell strip on the contact panel built from data the contact already carries, with the supplying unit named and one line saying what the contact rests on. Uses shape and text as well as colour.
- **Touches.** `Hud.js` (`_detail`, engagement panel), a small new UI module.
- **Size.** 3 to 4 days. C11 is needed for the last two cells to be right.

### B9. Show what a found contact can do, and when

- **Lesson.** "Telegraph what you have found" (Into the Breach). A detected contact shows a short course line and nothing about its reach or timing.
- **Change.** Range rings for an identified contact's weapons, a generic dashed ring when the class is not known, and time-to-arrival on inbound weapons the player holds.
- **Touches.** `TacticalOverlay.js`, `Hud.js` contact list.
- **Size.** 3 days.

---

## C. Small changes

Each is between an hour and two days. Ordered largest first.

| # | Change | Lesson it comes from | Where | Size |
|---|---|---|---|---|
| C1 | Debrief ledgers: what became of every missile on each side; who first detected whom and with what; the cause of each loss; forecast against result for each salvo; interceptors used. Most of the data is already recorded and never shown. | A debrief must say what each side knew (refgames §5 idea 5; write-up item 14) | `World.js` events and stats, `main.js` debrief | 2 days |
| C2 | "Run It Again" keeps the seed and setup; print the seed; "same sea, change one thing"; setup levers for patrol aircraft, early-warning aircraft and weather. | Excursions (CSIS) | `main.js`, `SetupScreen.js`, `Scenario.js` | 1 to 2 days |
| C3 | Store results; best rank on each mission card; par values; "next operation" button. | Star grades and par (Fleet Command, Zachtronics) | `main.js`, `scenarios.db.js` | 1 day |
| C4 | Order missions easiest to hardest, default to the first, show each mission's difficulty text and length, remember the last choice. The difficulty text already exists and is never displayed. | Do not start on the full problem | `scenarios.db.js`, `main.js` menu | 2 hours |
| C5 | Pause while the manual, firing panel, deck panel or saves are open; start a mission paused or at 1×; restore speed after an alert slows it. | Never take the pause away | `main.js`, `Hud.js` | half a day |
| C6 | Objectives panel listing every goal with its explanation and the time remaining; the same list in the briefing. | Readable goals | `Hud.js`, `main.js`, `index.html` | 1 day |
| C7 | Correct the help line that says number keys set the time; announce when a key changes a ship's emission state. | Teach controls accurately | `main.js` | 1 hour |
| C8 | Stop drawing a contact symbol before any sensor has actually measured it. The reviewer reproduced this as a bug. | The map shows only what is detected | `TacticalOverlay.js` or `Sensors.js` | 2 hours |
| C9 | Base the raid banner, the phase indicator and the "shadower" pin on contacts held, not on the true state. | Warnings come from your sensors | `main.js`, `scenarios.db.js`, `Signals.js` | 1 day |
| C10 | List and announce bearing-only contacts like any other. | Passive contacts shown plainly | `Hud.js`, `Sensors.js` | 2 hours |
| C11 | One result line per salvo when its last weapon is gone; announce a sinking only when the target is held; clear the "weapons in flight" marker. | Explain every failed shot (Nebulous) | `World.js`, `Ordnance.js`, `Hud.js` | 1 day |
| C12 | Forecast for the all-ships strike button, with arm-then-fire. | Preview the largest commitment | `Hud.js`, `main.js` | half a day |
| C13 | Replenishment at sea refills fuel, decoys and gun rounds, not missile cells; the supply ship must be alive and alongside. | Magazine depth is final (write-up, top recommendation) | `World.js`, `Signals.js` | half a day |
| C14 | A "Doctrine" tab in the manual with one page per core idea, linked from coaching and the debrief. | The manual is not the tutorial | `Encyclopedia.js`, `main.js` | 1 day |
| C15 | One-line warning at the moment of firing on a poor or unidentified contact. | Immediate small feedback (Papers, Please) | `Hud.js` | 2 hours |
| C16 | Setup screen draws the selected mission's own objective, not a fixed one. | Visuals match the mission | `SetupScreen.js` | 2 hours |
| C17 | Map details: rings and arrows true to scale; a ring for your own reach; preview of a movement order; what an identification rests on; intelligence boxes that visibly age. | Trustworthy, readable plot | `TacticalOverlay.js`, `Hud.js` | 2 days in all |
| C18 | "View chart" button on the debrief that lifts the fog and shows true positions. | Restricted view for play, full view for review | `main.js`, `TacticalOverlay.js` | 1 day |
| C19 | Save automatically at each staff decision; "replay from here" on the debrief. | Branch points | `main.js`, `Save.js` | 1 day |
| C20 | A daily seeded sortie and a "copy link" button. | Shared seeded challenge (Spelunky, Trackmania) | `main.js`, `Scenario.js` | half a day |

Also: the comment at the top of the opposing commander's code describes behaviour it no longer has (a few minutes).

---

## Suggested build order

Effort order is not the order to build in. Three things decide the order: what a newcomer meets first, what other items depend on, and what is cheap.

1. **First week: the cheap fixes a newcomer meets in the first ten minutes.** C4, C5, C6, C7, C16, then C8, C10, C15. About four days, and none depends on anything else.
2. **Second week: make the debrief explain.** C1, C11, C18, C13. This gets most of the teaching value of the replay (A1) for about a tenth of the work, which is the earlier write-up's own judgement.
3. **Then the foundation.** B1 (repeatable sorties), followed by C2, C3, C19, C20, which depend on it.
4. **Then honesty of what is shown.** C9, C12, B5, B3.
5. **Then the course.** B7, B2, C14, B8, B9.
6. **Then depth.** B6, B4, A1, A2. A3 last, if at all.

## Decisions for the owner

- **B4 changes how the whole game plays.** Units out of contact would no longer share what they see. It is the most faithful change on the list and the one most likely to frustrate. It could be a purist-only setting (B7).
- **C13 makes the game harder.** Ships that fire out stay empty. The research is unambiguous that this is true to life; the missions were tuned with the refill.
- **B2 or the full curriculum.** B2 is five drills. `docs/c5isrt/proposal-curriculum.md` proposes seventeen with graded objectives. B2 is the first step of that proposal either way.
- **The two lenses that did not run** (assists and accessibility; the earlier recommendations) may add items.
