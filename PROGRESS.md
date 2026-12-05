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
| Russia research + judge + fix | running |
| China research + judge + fix | running |
| US research + judge + fix | not started |
| Game integration | not started |
| Integration judge | not started |
| Aesthetics rounds | not started |
| Simulator research write-up | not started |

## Log

### 2026-12-04 — setup

- The game is `/Users/tje/newwarship` (MERIDIAN: Over the Horizon). The other candidate, `/Users/tje/games/warship`, is an older first-person station sim and was left alone.
- The game's opposing force is the fictional "Volsk Federation" with invented class names (Volna, Gromkiy, Smetlivy, Bars) on roughly Soviet-pattern stats. That is what this work replaces.
- Database lives in `data/navaldb/`. Format is in `data/navaldb/SCHEMA.md`. Every number is a "datum" carrying its value, range where sources disagree, a confidence level, an estimate flag and source ids. `data/navaldb/roster.json` is the list of classes and systems to cover: 141 platforms, 189 weapons and 110 sensors across the three countries.
- `scripts/navaldb-validate.mjs` checks every file: datum shape, that every non-null figure has a source, that every cited source exists.
- Research runs as a multi-agent workflow: one researcher per country/category chunk writes a file, then a separate judge agent — which did not do the research — re-derives the key figures from sources it finds itself, audits citations, and writes a report to `data/navaldb/judge/`; then a fix pass applies the findings and records genuine disagreements as ranges.
