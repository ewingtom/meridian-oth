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
| Russia research + judge + fix | running (platforms, strike and air-defence weapons landed; guns, torpedoes, sensors, visual notes in progress; judge reports not in yet) |
| China research + judge + fix | running (platforms and strike weapons landed) |
| US research + judge + fix | running in parallel (platforms, strike and air-defence weapons landed) |
| Game integration | runs: every scenario plays against either navy in the headless test and in the browser. Submarine torpedoes and most radars are still missing because their research files have not landed |
| Integration judge | not started |
| Aesthetics rounds | started early while waiting on research: a generator for per-class 3D hulls, two classes done, 23 more being built and judged |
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
