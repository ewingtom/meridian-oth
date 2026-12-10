# MERIDIAN — what would make this a world-class naval simulator that is also fun

Written 2026-12-04. Research report only; no code was changed.

> **How this was researched — read first.**
> I had **no working web search tool**: the session's search budget was already spent before my first query, so every search returned nothing. I did have a page-fetch tool, so instead of searching I fetched 53 pages whose addresses I already knew (Wikipedia, CIMSEC, CSIS, Steam store pages, publisher pages, GDC Vault listings and so on) and worked from those.
> Consequences you should know about:
> - Every finding below cites a page I actually fetched. Where a point is my own inference or general knowledge and not something a fetched page says, it is marked **[inference]** or **[general knowledge, not verified]**.
> - The fetch tool hands back a machine-made reading of each page, not the raw page. The one exception is the CSIS report, whose text I extracted and read directly (page numbers given).
> - Several sources I wanted could not be reached and are **not** relied on: the Rock Paper Shotgun and PC Gamer reviews (blocked or body not returned), the Congressional Research Service primer on Distributed Maritime Operations (403), the Naval Institute's page for Hughes's *Fleet Tactics* (403), anything on the Marine Corps' *Assassin's Mace*, anything from CNA, *Carrier Battles 4 Guadalcanal*, and the Russian Liana satellite system (404). Where those topics appear they are flagged.
> - Review coverage of the reference games is therefore thinner than a proper search would give. Store-page review percentages are as shown on the day fetched.

---

## The answer, in one paragraph

The simulation core is already better at the things that matter than most commercial titles: it is built around scouting, emission control, track quality, custody and saturation, which the professional literature treats as the centre of missile-age naval combat. What it lacks is not more systems of the same kind. It lacks **consequence over time** (magazines that stay empty, a force that has to fight again tomorrow), **an opponent who can surprise you** (the Red commander runs one legible doctrine), **a way in** (one of five scenarios has hints and there is no graded ladder of short lessons), and **a way to see why** (the debrief tells you what happened, not what each side knew when). The research says the same thing from both directions: the professional side says the decisive variables are finding first, firing enough, and running out of missiles; the game-design side says players stay when failure is explained, the opponent has a plan, and each sortie matters to the next one. So: make ammunition final, explain every outcome, teach in five short drills, give Red several personalities, and link sorties into a short campaign. Do those before adding any new weapon category.

---

## What the game already does well

From reading the code. This list exists so nobody recommends rebuilding it.

- **The horizon, listening versus looking, and bearings versus positions** are the three stated ideas of the detection model and are implemented, not just described (`src/sim/Sensors.js`). Radar is limited by mast and target height, ESM hears further than radar sees, and a passive bearing has to be crossed with another to become a fix.
- **Tracks are estimates with error.** Each track carries a covariance; seeds from position or bearing-only; has a quality number; fades (`src/sim/Tracks.js`). Weapons fly at the track, not at the truth, and a strike aircraft's release range is derived from whether the target will still be inside the seeker's footprint on arrival (`BlueAutonomy._flyMission` in `src/sim/AI.js`). This is the custody problem modelled honestly.
- **Saturation is arithmetically possible.** Fire-control channels stay busy through fly-out and kill assessment, area missiles respect a reaction time, each gun mount tracks one target, soft kill is a separate roll, and a late gun kill still throws debris into the ship (`src/sim/Defense.js`).
- **Emission control is a real trade** with a per-ship readout of how far away the ship is being heard (`Hud._emissionLine`, `TacticalOverlay._drawSensorRings`).
- **The sensor network is drawn.** Lines from each contributing sensor to each track, bearing cuts, uncertainty ellipses, the stale intelligence box (`src/ui/TacticalOverlay.js`: `_drawKillWeb`, `_drawBearingCuts`, `_drawIntelBox`).
- **The engagement dialog predicts leakers** from the same quantities the sim uses, counting only defenders the player has actually found (`Hud._estimateLeakers`). There is a one-button time-on-top salvo across every shooter in range (`alphaStrike` in `src/main.js`).
- **The flight deck is a queue**, with spots, arming times, and recovery blocking the catapults (`src/sim/FlightDeck.js`).
- **Undersea**: a layer, towed arrays that only hear at slow speed, sonobuoys with battery life, dipping sonar, MAD, sprint-and-drift for the enemy boat (`Sensors._sonar`, `src/sim/Sonobuoy.js`, `RedCommander._runSub`).
- **Weather is a sensor effect**, including squall cells that hide ships (`src/sim/Weather.js`).
- **Decisions arrive as signals with deadlines and mechanical consequences** — air plan, EMCON window, weapons free, shadower, mayday, replenishment, battle damage assessment (`src/sim/Signals.js`). Time compression drops to 1× while a decision is pending (`_holdTimeForDecision` in `src/main.js`).
- **Neutral shipping matters.** Seekers take the biggest return; killing a neutral is scored against you; one scenario is entirely about identification (`OPERATION CLEAN HANDS` in `src/sim/scenarios.db.js`).
- **Red is read off real hulls.** The opposing commander asks each ship what it carries and reasons from range and weight, classifies by behaviour, stands off at a fraction of his own reach, fires in waves with a common arrival time (`src/sim/AI.js`, `src/sim/opfor.js`).
- **The debrief is already more than a score**: ranked moments of the watch, the decisions that carried weight with failures listed first, and plain-language lessons built from the statistics (`showDebrief` in `src/main.js`).
- **Sorties are seeded**, the seed is printed, and saves exist (`src/sim/Scenario.js`, `src/sim/Save.js`). There is a force editor (`src/ui/SetupScreen.js`) and a manual that shows the open-source record behind each figure (`src/ui/Encyclopedia.js`).
- **The database is honest about what is not known**: every figure carries a range, a confidence level and its sources (`data/navaldb/SCHEMA.md`).

Things I checked for and did **not** find in `src/`: jamming or any electronic attack beyond decoys; mines; satellites or any over-the-horizon targeting source other than aircraft; anti-ship ballistic missiles; uncrewed craft; a campaign or any state carried between sorties; a replay of the plot; a tutorial scenario (only `NORTH_ANCHOR` sets `hints: true`); difficulty or assistance settings; the ability to play the opposing navy; shared launch cells or any choice of what goes in them; player control of how many interceptors are fired per target. One thing I found that contradicts the open record: the replenishment signal refills a destroyer's missile cells in twenty minutes alongside the oiler (`kind: 'RAS'` in `src/sim/Signals.js`).

---

## Findings

Numbered so the recommendations can point at them.

### A. What the reference titles do well and badly

**F1. Command: Modern Operations sets the bar for breadth and is trusted professionally; its weaknesses are presentation and approachability.** The publisher lists the US services, the UK Ministry of Defence, the Royal Australian Air Force, Boeing, BAE and Lockheed Martin as users of the professional edition, for analysis, concept development and training ([Matrix Pro Sims](https://www.matrixprosims.com/game/command-professional-edition)); that is the publisher's own claim. The commercial game is $79.99 with 85% positive from 1,459 reviews and 27 paid add-ons, and its store page describes scenarios and a quick-battle generator but no tutorial ([Steam](https://store.steampowered.com/app/1076160/Command_Modern_Operations/)). Wikipedia summarises the 2013 Rock Paper Shotgun review as finding it incomplete next to competitors and criticising its sound, lack of multiplayer and price, while SimHQ scored it 9.5/10 ([Wikipedia](https://en.wikipedia.org/wiki/Command:_Modern_Operations)). The publisher now sells it bundled with a 3-D replay tool ([Matrix Games](https://www.matrixgames.com/game/command-modern-operations)). I could not read the reviews themselves.

**F2. Harpoon's lasting idea is that the player should face the real commander's problem with the real commander's data.** The computer series favoured technical accuracy over graphics, used plain 2-D symbols, and relied on time acceleration to get through quiet periods ([Wikipedia](https://en.wikipedia.org/wiki/Harpoon_(series))). The tabletop family's stated aims: an easy-to-use game, a common structure, well-researched data, the same kinds of problems real commanders faced, and tactics that worked historically should work in the game ([Admiralty Trilogy](https://www.admiraltytrilogy.com/)). I could not reach Larry Bond's own design notes.

**F3. Fleet Command succeeded by being the approachable one.** Real-time, NTDS symbols, an EMCON option, campaign losses that are not replaced, nuclear weapons deliberately left out; 71% aggregate; PC Gamer US recommended it for players who had not mastered Harpoon ([Wikipedia](https://en.wikipedia.org/wiki/Jane%27s_Fleet_Command)).

**F4. Sea Power shows the demand and the trap.** 91% positive from 4,412 reviews; among Steam's best sellers in its launch month ([Steam](https://store.steampowered.com/app/1286220/Sea_Power__Naval_Combat_in_the_Missile_Age/), [Wikipedia](https://en.wikipedia.org/wiki/Sea_Power:_Naval_Combat_in_the_Missile_Age)). Development began in 2018 and it went to early access because of feature creep and an optimistic plan; two years on, the dynamic campaign and complete AI are still listed as to come. Its campaigns carry damage and ammunition forward. A defence-press preview praised the small truthful details (helicopters unfolding rotors) and the tension, and also reported waiting through launch sequences, losing track of which enemy was which in a fight, and losing a tanker without seeing it happen ([UK Defence Journal](https://ukdefencejournal.org.uk/a-preview-of-sea-power-naval-combat-in-the-missile-age/)).

**F5. Cold Waters and Red Storm Rising: one platform, a campaign where results move the war.** Red Storm Rising put the player in one submarine, generated missions in a theatre, moved a front line on a simple map according to results, and was reviewed as balancing realism with playability and being relatively easy to learn ([Wikipedia](https://en.wikipedia.org/wiki/Red_Storm_Rising_(video_game))). Cold Waters is its declared successor, with a dynamic campaign in which performance matters ([Killerfish Games](https://killerfishgames.com/games/cold-waters), [Wikipedia](https://en.wikipedia.org/wiki/Cold_Waters_(video_game))).

**F6. Dangerous Waters and Sub Command: depth by station, at the price of a 570-page manual.** Stations can be handed to an automated crew ([Wikipedia](https://en.wikipedia.org/wiki/Dangerous_Waters_(video_game))). Sub Command shipped three training missions and many missions that reward getting in and out unseen over shooting ([Wikipedia](https://en.wikipedia.org/wiki/Sub_Command)).

**F7. Naval War: Arctic Circle chose gameplay over realism every time and was abandoned inside a year.** Built with navy consultation, a four-part tutorial, no pause, time compression to 120×, graphics criticised; support ended by January 2013 after an April 2012 release ([Wikipedia](https://en.wikipedia.org/wiki/Naval_War:_Arctic_Circle)). That the design choice caused the outcome is **[inference]**.

**F8. Task Force Admiral sells the admiral's chair.** First-person flag plot, pausable real time, a store page that advertises the absence of dice rolls, skill trees and arbitrary statistics, customisable realism, semi-random battle generators, a post-battle replay; 87% positive from 700 reviews in early access ([Steam](https://store.steampowered.com/app/1281220/)).

**F9. Rule the Waves makes battles matter by wrapping them in a budget.** Monthly strategic turns, ship design, politics, battles generated by the situation; 87% positive ([Steam](https://store.steampowered.com/app/2008100/Rule_the_Waves_3/)).

**F10. HighFleet: the interface is the fiction.** Reviewers praised the immersive interface and the intelligence-gathering systems; many criticised the steep learning curve and, at launch, the absence of difficulty settings ([Wikipedia](https://en.wikipedia.org/wiki/HighFleet)).

**F11. DCS: study-level depth survives commercially when the entry is free and the depth is optional.** Free base with paid modules; lighter "survey" aircraft alongside full ones; used by real air forces as a trainer; IGN's complaint was that little of it is designed for a newcomer ([Wikipedia](https://en.wikipedia.org/wiki/Digital_Combat_Simulator)).

**F12. Falcon 4.0: a dynamic campaign is the feature people remember, and it is hard to build.** No set path; the world changes with the player's results; over thirty training scenarios; still being developed by its community a quarter-century later ([Wikipedia](https://en.wikipedia.org/wiki/Falcon_4.0)).

**F13. Professional wargames are valued for transparency and for the conversation afterwards, not for prediction.**
- CSIS ran its Taiwan game 24 times with fixed, published rules, a base case run three times, and "excursion" cases that vary one assumption each ([CSIS report](https://csis-website-prod.s3.amazonaws.com/s3fs-public/publication/230109_Cancian_FirstBattle_NextWar.pdf), pp. 1–2).
- The Naval War College runs more than fifty events a year, from computer-assisted games to simple seminar games, for education as well as analysis ([US Naval War College](https://usnwc.edu/Research-and-Wargaming/Wargaming)).
- Wargames cannot predict a war; their value has been in exposing problems, as the interwar games did with over-extended supply lines ([Wikipedia](https://en.wikipedia.org/wiki/Military_wargaming)).
- A Navy instructor running games for officer candidates found digital versions finished in about half the time because the computer enforces the rules; simple games kept novices engaged; attendance was highest when students recognised the real platforms; the tabletop *Littoral Commander* had a steep learning curve ([CIMSEC](https://cimsec.org/wargaming-the-future-a-year-in-review-of-wargaming-at-usc/)).
- An opponent who is scripted to lose teaches nothing. For years Navy exercises had known outcomes and opposing forces were treated as targets; learning comes from open-ended play against a force that can win, followed by review ([CIMSEC](https://cimsec.org/how-the-fleet-forgot-to-fight-pt-1-combat-training/)). Millennium Challenge 2002 is the standard cautionary tale: Red sank sixteen ships with a pre-emptive salvo, the ships were refloated and Red was constrained ([Wikipedia](https://en.wikipedia.org/wiki/Millennium_Challenge_2002)).

### B. What modern naval combat is actually about

**F14. The salvo model.** Hughes's 1995 model replaces continuous gunfire with discrete exchanges: each side's loss is the other's offensive missiles minus its own interceptions, divided by how many hits a ship can take. Later work covers the value of information about the enemy and how many missiles a given target needs ([Wikipedia](https://en.wikipedia.org/wiki/Salvo_combat_model)). The usual reading — that the exchange is unstable, small differences in who fires first or in defensive capacity produce lopsided results, and numbers beat staying power — is **[general knowledge, not verified from a fetched page]**.

**F15. Fire effectively first, and scouting decides who can.** A CIMSEC series cites Hughes's *Fleet Tactics* for the claim that scouting has determined who could attack decisively first, and adds that finding first is not enough: the attacker must also launch enough volume to get through ([CIMSEC, part 3](https://cimsec.org/fighting-dmo-pt-3-assembling-massed-fires-and-modern-fleet-tactics/)). Hughes's wording "attack effectively first" is **[general knowledge; I could not reach the book's own page]**.

**F16. Massing fires without massing ships.** Distributed Maritime Operations is the US Navy's stated operating concept: combine fire from separated platforms on one target at one time ([CIMSEC, part 1](https://cimsec.org/fighting-dmo-pt-1-defining-distributed-maritime-operations-and-the-future-of-naval-warfare/)). Each contribution has a launch window of tens of seconds; the slowest, longest-ranged weapon sets the clock; waypoints let a nearer ship fire early and still arrive together; a salvo can be shaped to mislead the defender about its source and size ([part 3](https://cimsec.org/fighting-dmo-pt-3-assembling-massed-fires-and-modern-fleet-tactics/)). Against sea-skimmers, ships can defend each other only out to the radar horizon, about twenty miles ([part 1](https://cimsec.org/fighting-dmo-pt-1-defining-distributed-maritime-operations-and-the-future-of-naval-warfare/)).

**F17. Magazine depth is the constraint that outlasts the engagement.**
- A force fights with what was in its cells when the war started; an empty ship may miss most of the fight travelling to rearm; defensive fire comes from the target's own magazine and must match the raid, so it runs out first; pooling defensive fire across ships produces overkill that drains magazines faster than missiles are shot down ([CIMSEC, part 4](https://cimsec.org/fighting-dmo-pt-4-weapons-depletion-and-the-last-ditch-salvo-dynamic/), [part 1](https://cimsec.org/fighting-dmo-pt-1-defining-distributed-maritime-operations-and-the-future-of-naval-warfare/)).
- When a lethal salvo is inbound a commander may fire his offensive missiles before he loses them; an opponent can provoke that with feints and small salvos ([part 4](https://cimsec.org/fighting-dmo-pt-4-weapons-depletion-and-the-last-ditch-salvo-dynamic/)).
- CSIS assumed two interceptors per incoming missile at 70% each (91% combined), called that optimistic, and still found large salvos exhausted the ships' interceptors: two carriers and 7 to 20 other major warships lost in every base-case run ([CSIS](https://csis-website-prod.s3.amazonaws.com/s3fs-public/publication/230109_Cancian_FirstBattle_NextWar.pdf), pp. 30–31, 87).
- The US spent its entire stock of its best anti-ship missile, about 450, in the first week of every run (p. 88; "first few days", p. 135).
- Every strike missile loaded in a launch cell is an interceptor not carried; a ship loaded to sink several warships is a "glass cannon" (p. 133).
- The real record agrees on rates of fire: by January 2025 the US Navy had used 120 SM-2, 80 SM-6, 20 ESSM and SM-3 combined, and 160 five-inch rounds against 380 Houthi weapons ([Wikipedia, citing Vice Admiral McLane](https://en.wikipedia.org/wiki/Operation_Prosperity_Guardian)).

**F18. Vertical launch cells are not reloaded at sea in practice.** Early Mk 41 installations carried a folding crane for underway reloading; it could not handle the heavier missiles, was of marginal use, and was dropped from new construction ([Wikipedia](https://en.wikipedia.org/wiki/Mark_41_Vertical_Launching_System)). The Navy announced a first successful test of a transferable rearming mechanism aboard USS Chosin in October 2024 ([Wikipedia](https://en.wikipedia.org/wiki/USS_Chosin)). A test is not a fielded capability; that it remains unfielded today is **[general knowledge, not verified]**.

**F19. The two navies in this game are not symmetrical, and the asymmetry is the lesson.** Filipoff's assessment: the common Harpoon reaches about 80 miles and does not fit a launch cell; the stealthy long-range missile is air-launched only and few; the cell-launched anti-ship Tomahawk is new and scarce; SM-6 is available in numbers but has a small warhead ([CIMSEC, part 2](https://cimsec.org/fighting-dmo-pt-2-anti-ship-firepower-and-the-major-limits-of-the-american-naval-arsenal/)). China's YJ-18 fits launch cells and reaches past 300 miles with a supersonic terminal sprint; YJ-12 arms bombers; land-based ballistic missiles add outer layers; Chinese salvos reach maximum range in about half an hour, a faster cycle than a Tomahawk strike; commercial shipping may be used to hide warships ([part 8](https://cimsec.org/fighting-dmo-pt-8-chinas-anti-ship-firepower-and-mass-firing-schemes/)). These are one analyst's figures; the game's own database should govern numbers.

**F20. A long-range weapon is only as good as the chain that points it, and the chain can be attacked.** The kill chain is find, fix, track, target, engage, assess; break one link and the attack fails ([Wikipedia](https://en.wikipedia.org/wiki/Kill_chain_(military))). An anti-ship ballistic missile needs a dedicated sensor chain to find a moving ship, and RAND's Roger Cliff is cited for the point that detection, processing and communications can each be jammed or spoofed ([Wikipedia](https://en.wikipedia.org/wiki/Anti-ship_ballistic_missile)). China is reported to operate nearly sixty ocean-surveillance satellites that locate ships by their emissions, alongside radar and optical imaging satellites ([Wikipedia](https://en.wikipedia.org/wiki/Yaogan)). The first combat shoot-down of an anti-ship ballistic missile was in December 2023 ([same ASBM page](https://en.wikipedia.org/wiki/Anti-ship_ballistic_missile)). I could not verify anything about the Russian equivalent.

**F21. Deception and concealment are a warfare area, not a trick.** The Naval War College Review has carried the argument that deception and concealment mitigate the risk of a crippling opening strike and of losses while manoeuvring in a contested zone ([Solomon, abstract only](https://digital-commons.usnwc.edu/nwc-review/vol66/iss4/7/)). Feints that provoke wasted fire and warships hidden among merchant traffic are in F17 and F19.

**F22. Shared fire control exists and extends the shooter's reach.** Cooperative Engagement Capability fuses several units' sensors into one picture and lets a ship fire on a target only another unit sees; with an E-2D it extends defensive fire beyond the shooter's own horizon ([Wikipedia](https://en.wikipedia.org/wiki/Cooperative_Engagement_Capability)).

**F23. People and readiness decide real engagements.** USS Vincennes's system showed the airliner climbing while the crew reported it descending; a reused track number, a stale identification reply and an expectation of attack did the rest ([Wikipedia](https://en.wikipedia.org/wiki/Iran_Air_Flight_655)). Moskva was hit by two missiles; there is no record that she used her missiles, guns, decoys or jammers, and analysts point to old radars, alertness and damage control ([Wikipedia](https://en.wikipedia.org/wiki/Sinking_of_the_Moskva)).

**F24. Mines do more damage than their glamour suggests.** Since the Second World War mines have damaged 14 US Navy ships against four by air and missile attack; laying a mine costs a small fraction of clearing it ([Wikipedia](https://en.wikipedia.org/wiki/Naval_mine)).

**F25. Cheap uncrewed craft now sink warships.** Ukrainian surface drones costing about $273,000 each sank a missile corvette, a large landing ship and a patrol ship in early 2024, attacking several at a time ([Wikipedia](https://en.wikipedia.org/wiki/MAGURA_V5)).

**F26. Hard kill has to be paired with soft kill.** CSIS: there will be too many missiles for interceptors alone, so reduced signature and electronic warfare that spoil the enemy's targeting are required (p. 133).

**F27. The undersea force is the one that gets in.** CSIS: submarines entered the defended zone and did great damage, but there were too few (p. 5). Filipoff: a torpedo sinks a ship for a fraction of the cost of a salvo ([part 4](https://cimsec.org/fighting-dmo-pt-4-weapons-depletion-and-the-last-ditch-salvo-dynamic/)).

**F28. Escalation limits shape what a commander may do.** CSIS advises against planning to strike the mainland because national leadership may withhold permission (p. 4). The loosening of engagement rules after the Stark incident is part of the Vincennes story (F23).

**Which of these a game most needs to teach, against what this game models.** The ranking is **[my judgement]**, built from F14–F28.

| Idea | Why it matters | In the game today |
|---|---|---|
| Scouting and anti-scouting; finding first | F15: decides who fires first | Yes — the core of the sim |
| Detection is not targeting; custody | F16, F20 | Yes |
| Saturation and layered defence | F14, F17 | Yes |
| Emission control | F15, F20 | Yes |
| Identification under pressure | F23 | Yes (one scenario, scoring) |
| Magazine depth; no reload at sea | F17, F18 | **Contradicted** — cells refill at the oiler in 20 minutes |
| What you load in the cells | F17 (glass cannon) | No |
| How many interceptors per target | F17 (defensive overkill) | Automatic; not a player choice |
| Massed fire from separated groups | F16 | Partly — one-button common arrival time; no axes or waypoints; one formation |
| Electronic attack and soft kill as a layer | F26 | Decoys only |
| Deception | F21 | No |
| Overhead surveillance and long-range kill chains | F20 | No |
| Fighting over days; logistics | F17, F13 | No — every sortie is self-contained |
| The enemy's problem (asymmetry) | F19 | Described in text; cannot be played |
| Mines | F24 | No |
| Uncrewed craft | F25 | No |
| Escalation and rules before the first shot | F28 | Partly — a weapons-free signal; no pre-hostilities phase |

### C. What makes a simulation fun and learnable

**F29. A game is a series of interesting decisions, and information and feedback make them so.** Sid Meier's 2012 talk covers which decisions are interesting, how pacing affects them and what feedback the player needs ([GDC Vault listing](https://www.gdcvault.com/play/1015756/Interesting); I read the description, not the talk).

**F30. Players will optimise the fun out if the best strategy is dull.** They find the most rewarding low-risk approach even when it is tedious; dominant strategies remove choice; the answer is to watch for them and change costs, not to forbid everything ([Soren Johnson](https://www.designer-notes.com/?p=369)).

**F31. Showing the opponent's intent speeds the game up without making it easy.** *Into the Breach* shows what each enemy is about to do; the designers credited that with a faster pace, and it was the best-reviewed PC game of its year ([Wikipedia](https://en.wikipedia.org/wiki/Into_the_Breach); the [design post-mortem](https://www.gdcvault.com/play/1025772/-Into-the-Breach-Design) exists but I read only its listing).

**F32. Teach by doing, in small steps.** A well-known talk on tutorial design presents ten techniques for teaching mechanics through play without alienating experienced players ([GDC Vault listing](https://www.gdcvault.com/play/1015541/How-I-Got-My-Mom); description only — I cannot list the ten). Falcon 4.0 shipped over thirty training scenarios (F12); Sub Command three (F6); Arctic Circle a four-part tutorial (F7). The complex titles criticised for their learning curve — HighFleet (F10), DCS (F11) — are the ones that did least of this. This game's own design note says the player should learn by running into the physics and not from a tutorial box (`src/sim/Scenario.js`), which fits, but it currently applies to one long scenario.

**F33. Review is where learning happens, and the tool for it is a replay.** An after-action review compares what was intended with what happened, looks forward, and does not assign blame ([Wikipedia](https://en.wikipedia.org/wiki/After-action_review)). Flight-sim players use a 3-D replay tool to rewind, isolate moments and study detections and missile behaviour ([Tacview](https://www.tacview.net/product/about/en/)); Command is sold bundled with it (F1); Task Force Admiral lists a post-battle replay as a feature (F8). The Navy criticism in F13 makes the same point about real training.

**F34. Consequences that carry forward are what bring players back.** Falcon's campaign (F12), Red Storm Rising's moving front (F5), Fleet Command's unreplaced losses (F3), Sea Power's persistent damage and ammunition (F4), Rule the Waves's budget (F9). Sea Power's eight-year road (F4) is the warning about building the full version first.

**F35. An opponent has to be able to win and to surprise.** F13. The current Red commander is deliberately legible (`src/sim/AI.js`), which is right for a first play and wrong for the twentieth. **[inference]**

**F36. Give difficulty and realism settings from the start.** HighFleet was criticised for launching without them (F10); Task Force Admiral advertises them (F8); DCS survives on optional depth (F11).

**F37. Scope kills.** Sea Power (F4), Arctic Circle (F7), and Command's price and add-on count (F1) are three versions of the same lesson. **[inference]**

---

## Recommendations

Thirty, numbered in one sequence. Priority: **P1** do soon, **P2** next, **P3** later. Size: **S** under a day, **M** a few days, **L** a week or more.

### Realism and simulation depth

**1. Make magazines final. (P1, S)**
- *Build:* Replenishment restores fuel, decoys, gun ammunition and helicopter stores only. Launch cells stay empty for the rest of the sortie. A ship with no interceptors reports it and asks to withdraw.
- *Why:* F17, F18. The current twenty-minute reload contradicts the open record and removes the cost of every interceptor fired.
- *Touches:* the `RAS` generator in `src/sim/Signals.js`; wherever `_rasUntil` is resolved in `src/sim/World.js`; `src/sim/Unit.js` magazines; the oiler's role text in `src/sim/platforms.db.js`.
- *Player sees:* a destroyer that has fired out stays fired out; a new signal, "Winchester — request to detach"; the debrief counts interceptors spent per missile stopped.

**2. Let the player load the cells. (P1, M)**
- *Build:* In the force editor each cell-equipped ship gets a loading bar: area interceptors, quad-packed point defence, strike, anti-submarine rockets, sharing one cell count. Sensible default; warnings, not locks.
- *Why:* F17 (the glass cannon), F19. This is the purest pre-battle decision in modern surface warfare and the database already records cell counts and compatible weapons (`vls` block in `data/navaldb/SCHEMA.md`).
- *Touches:* `src/ui/SetupScreen.js`, `src/sim/forces.db.js`, `src/sim/platforms.db.js`, `src/sim/Unit.js`, `src/sim/Save.js`.
- *Player sees:* a trade made before sailing that decides the last ten minutes of the fight.

**3. Give the player the shot doctrine. (P1, S)**
- *Build:* Per ship or force-wide: two per target, one per target, or shoot-look-shoot where time allows; a reserve floor below which area missiles are held for threats to the protected ships only. Today the rule is fixed (`wanted = threats.length > 8 ? 1 : 2` in `src/sim/Defense.js`).
- *Why:* F17 (defensive overkill; two-per-target at 70% is the published planning assumption).
- *Touches:* `DefenseSystem._airDefense`, `u.ordered` in `src/sim/Unit.js`, the order bar in `src/ui/Hud.js`.
- *Player sees:* a doctrine control beside EMCON and ROE, and a line saying how many raids of the current size the force can still absorb.

**4. Electronic attack as its own defensive layer. (P2, M)**
- *Build:* Shipboard jammers that reduce a seeker's acquisition range or delay lock, and that degrade a shadowing aircraft's radar track quality. Jamming is an emission: it is heard and it gives a bearing.
- *Why:* F26, F20. Soft kill today is one decoy roll in `_softKill`.
- *Touches:* `src/sim/Defense.js`, seeker logic in `src/sim/Ordnance.js`, `Sensors._radar` and `_esm`, EMCON states in `src/sim/constants.js`.
- *Player sees:* a jam strobe on the plot; enemy tracks on you degrading; the cost in being heard.

**5. Deception groups. (P2, M)**
- *Build:* Detach a ship, helicopter or uncrewed craft as a decoy that radiates the fingerprint of something bigger, with reflectors to look larger on radar. Red classifies by emitter and behaviour and can be fooled; Red can hide a ship in the merchant lane at merchant speed.
- *Why:* F21, F17 (feints provoke wasted salvos), F19.
- *Touches:* `emitterFingerprint` in `src/sim/Sensors.js`; `RedCommander._classify` and `_runStrike` in `src/sim/AI.js`; orders in `src/ui/Hud.js`.
- *Player sees:* a bomber regiment committed against an empty patch of sea, and the reverse — a "merchant" that turns out not to be.

**6. Overhead passes and the long-range kill chain. (P2, L)**
- *Build:* For the Chinese opposition first: scheduled passes of an emitter-locating satellite group (finds anything radiating) and of a radar-imaging satellite (finds hulls regardless, with a delay and a coarse position). A land-based ballistic anti-ship missile that needs a fresh fix within a time limit. Pass times are known to the player from the briefing.
- *Why:* F20, F19. It makes EMCON, weather and course changes matter against something other than an aircraft, and it is the central feature of the Pacific problem. The schema already has `SATELLITE_TARGETING` and `ASBM` categories.
- *Touches:* a new `src/sim/Overhead.js` stepped from `src/sim/World.js`; `src/sim/Tracks.js` for delayed, coarse fixes; `src/sim/AI.js`; `src/sim/Ordnance.js` for a ballistic profile; `src/ui/TacticalOverlay.js` for the swath.
- *Player sees:* a countdown to the next pass, a swath crossing the chart, and a decision about what the force looks like when it arrives.

**7. Make the data link something that can be off. (P2, M)**
- *Build:* Every unit currently shares one picture and can fire on any track in it. Tie that to the link: a silent ship receives but does not contribute; semi-active interceptors need the shooter's own illuminator inside its own horizon; only active-seeker interceptors can be fired on another unit's track.
- *Why:* F22, F16 (mutual defence stops at the horizon).
- *Touches:* `DefenseSystem._airDefense` (which checks range but not the shooter's horizon), the `fireAndForget` flag in `src/sim/weapons.db.js`, `Sensors._contribute`.
- *Player sees:* why the airborne early-warning aircraft and the active-seeker missile matter together, and what silence costs the screen.

**8. Red fires under attack and leaves when empty. (P2, S)**
- *Build:* If Red detects an inbound salvo and holds any track at all, he fires what he can reach with. When a Red ship's interceptors are gone, the group opens the range.
- *Why:* F17.
- *Touches:* `_runStrike`, `_runSAG` in `src/sim/AI.js`.
- *Player sees:* a counter-salvo triggered by the player's own strike; an enemy that breaks off, giving the pursuit decision.

**9. A strike planner. (P2, M)**
- *Build:* Extend the engagement dialog: choose shooters across ships, the air wing and the submarine; choose one or two axes with a waypoint each; one arrival time; show predicted leakers per axis using the existing estimate.
- *Why:* F16. `alphaStrike` already computes a common arrival time; it has no geometry and does not include aircraft.
- *Touches:* `_engageBody`, `_engageSolution`, `_estimateLeakers` in `src/ui/Hud.js`; `alphaStrike` in `src/main.js`; waypoint support in `src/sim/Ordnance.js`.
- *Player sees:* missiles from three places arriving from two directions in the same half minute.

**10. The submarine is out of touch. (P3, M)**
- *Build:* The player's attack boat receives orders only when shallow or on a schedule; between times it follows its last instruction. A patrol box in which friendly ships do not drop torpedoes.
- *Why:* F27; that this is how submarines are actually commanded is **[general knowledge, not verified]**.
- *Touches:* `src/sim/Unit.js`, `DefenseSystem._asw`, `src/sim/Signals.js`, `src/ui/Hud.js`.
- *Player sees:* orders marked "will receive at 0640"; a risk of shooting your own boat if the box is ignored.

**11. Mines. (P3, M)**
- *Build:* Minefields as area objects in a strait; detection by helicopter or high-frequency sonar at low speed; a swept channel that constrains manoeuvre.
- *Why:* F24.
- *Touches:* a small class modelled on `src/sim/Sonobuoy.js`; `src/sim/Sensors.js`; a scenario in `src/sim/scenarios.db.js`.
- *Player sees:* a chart with water the force cannot use, and an enemy who knows that.

**12. Uncrewed surface craft. (P3, M)**
- *Build:* Small, cheap attack craft that come several at a time, low and at night, engaged by guns and helicopters and not worth an area missile; on the US side, an uncrewed scout or decoy.
- *Why:* F25, F17 (cost of the defender's shot).
- *Touches:* `src/sim/platforms.db.js`, `src/sim/AI.js`, gun engagement of surface targets in `src/sim/Defense.js`.
- *Player sees:* a threat the expensive layers are wrong for.

### Teaching and readability

**13. Five drills. (P1, M)**
- *Build:* Five scenarios of five to ten minutes, one idea each, using the existing scenario format and hint system: (1) the horizon — find a ship you cannot see by putting a sensor up; (2) listening — locate a radiating ship from two bearings without radiating; (3) custody — fire at a stale track, then at a held one; (4) saturation — defend against eight, then twenty; (5) the deck — get four armed aircraft airborne against a clock. Each ends with one screen stating what happened and why.
- *Why:* F32, F3, F13 (short games allow several rounds; simple first), F10 and F11 (what happens without it).
- *Touches:* `src/sim/scenarios.db.js`, `Mission._hints` in `src/sim/Scenario.js`, the scenario list in `src/ui/SetupScreen.js`.
- *Player sees:* a "Drills" row above the operations, each completable in a coffee break.

**14. A fate ledger and a detection ledger. (P1, S)**
- *Build:* Record what happened to every anti-ship missile on both sides (no acquisition, decoyed, area missile, point defence, gun, hit which ship) and when each side first detected each of the other's units, with which sensor and on which emission. Show both in the debrief.
- *Why:* F33, F29, F4 (the reviewer who lost a ship without seeing it). `world.stats` keeps only totals; the kill reason is already passed to `o.kill(...)`.
- *Touches:* `src/sim/Ordnance.js`, `src/sim/Sensors.js` (`_raise`, `_contribute`), `stats` in `src/sim/World.js`, `showDebrief` in `src/main.js`.
- *Player sees:* "Of 16 fired: 5 found nothing, 2 decoyed, 6 shot down, 3 hit." and "He first held you at 05:52 — the patrol aircraft's ESM heard KEARSARGE BAY's air search radar."

**15. Replay: what you knew against what was true. (P1, L)**
- *Build:* Record a compact snapshot every few seconds of game time: true positions, each side's track table, emission states, weapons in flight. In the debrief, a time slider drives the chart with three views: truth, your picture, his picture.
- *Why:* F33, F13. This is the single most valuable teaching feature in the genre and the game's subject — the gap between the picture and the truth — is exactly what it would show.
- *Touches:* a recorder in `src/sim/World.js`; `src/sim/Save.js` for the compact form; `src/ui/TacticalOverlay.js` to draw from a snapshot; the debrief screen in `src/main.js`.
- *Player sees:* the moment their track drifted off the real ship, and the moment the enemy's did not.

**16. A kill-chain strip, in both directions. (P2, S–M)**
- *Build:* For the selected hostile track: six lamps — find, fix, track, target, engage, assess — each lit by a named sensor or shooter and each saying what would break it. A second strip for Red's chain against the flagship, as far as the player's own sensors can infer it (shadower present, radiating, range).
- *Why:* F20, F31 (showing intent speeds decisions). The web overlay shows who contributes; this names the stage and adds "assess".
- *Touches:* `Hud._detail`, `TacticalOverlay._drawKillWeb`, `src/sim/Tracks.js`.
- *Player sees:* "TRACK held by one aircraft. Lose it and the chain breaks." and "His chain on you: FIX, from the shadower. Kill it."

**17. The salvo equation as an instrument. (P2, S)**
- *Build:* A manual page with the model worked for the two forces actually in the scenario, with sliders. After the fight, the debrief sets the model's forecast beside the result.
- *Why:* F14, F13 (published, checkable rules).
- *Touches:* `src/ui/Encyclopedia.js`, `showDebrief`, reusing `_estimateLeakers`.
- *Player sees:* why eight missiles do nothing and twenty do everything.

**18. Show the uncertainty in the data, and play it. (P2, M)**
- *Build:* The manual shows each figure's range and confidence. An optional setting draws the opposing force's real performance from within the published range per seed, so the briefing figure is an estimate.
- *Why:* F13 (excursions; wargames do not predict), the database design (`data/navaldb/SCHEMA.md`). No commercial title does this. **[inference]**
- *Touches:* the generator behind `src/sim/navaldb.gen.js`, `buildScenario` in `src/sim/Scenario.js`, `src/ui/Encyclopedia.js`, `lexicon` in `src/sim/opfor.js`.
- *Player sees:* "Reach: 290 nm (sources say 120–290; confidence medium)", and occasionally an enemy who outranges the briefing.

### Fun, pacing and replayability

**19. Red commanders with different plans. (P1, M)**
- *Build:* Three or four doctrines chosen by seed and hinted at in the intelligence summary: the hunter (scouts hard, radiates early, strikes at first quality track); the ambusher (silent, uses third-party targeting, one large salvo); the defender (holds a barrier under air cover, counter-punches); the gambler (splits the group, feints). Each should be able to win.
- *Why:* F35, F13, F30 (one doctrine means one best answer).
- *Touches:* `RedCommander` in `src/sim/AI.js` — `_runSearch`, `_runEmcon`, `_runSAG`, `_runStrike` already separate the behaviours; `src/sim/Scenario.js` for the briefing line.
- *Player sees:* an opponent to be read from the ESM picture, and a debrief that names who they were fighting.

**20. Run to the next event. (P1, S)**
- *Build:* One key: advance at maximum compression until a new contact, a signal, a weapon launch, an aircraft ready, or an arrival. The auto-slow for decisions already exists.
- *Why:* F2, F4 (waiting was the reviewer's complaint), F29 (pacing).
- *Touches:* the time-scale code and event switch in `src/main.js`; a button in `src/ui/Hud.js`.
- *Player sees:* the quiet hours pass in seconds without missing anything.

**21. Realism and assistance settings. (P2, S–M)**
- *Build:* Independent switches: staff recommendations on signals; automatic identification by behaviour; leaker forecast shown; Red competence; data uncertainty (item 18). A named preset for newcomers and one for purists.
- *Why:* F36, F11.
- *Touches:* `src/ui/SetupScreen.js`, `src/sim/Scenario.js`, `src/sim/AI.js`, `src/sim/Save.js`.
- *Player sees:* one screen, chosen once.

**22. A staff that proposes and can be delegated to. (P2, M)**
- *Build:* The watch officers propose a plan in each warfare area (screen stations, sonobuoy line, combat air patrol cycle) which the player accepts, edits or ignores; any area can be left to the staff.
- *Why:* F6 (automated crew), F30 (micromanagement wears enjoyment down), F8 (the admiral's chair).
- *Touches:* `BlueAutonomy` in `src/sim/AI.js`, `src/sim/Signals.js`, `src/ui/Hud.js`.
- *Player sees:* fewer clicks per decision; the same decisions.

**23. Seed of the day and a result card. (P3, S)**
- *Build:* A daily seed; an exportable card with the seed, the forces, the grade and the three decisive moments; a prompt to fight the same seed against the other navy.
- *Why:* F34; the seed is already printed.
- *Touches:* `src/main.js`, `src/sim/Scenario.js`.
- *Player sees:* something to compare with a friend.

### Content — scenarios and campaign

**24. A short persistent campaign. (P1, L)**
- *Build:* Five to seven linked sorties over about ten days on a simple theatre map. Missile cells, airframes, damage and fuel carry over; one port visit to reload; results move the line and choose the next mission from the existing scenario generators. Lose the carrier and the campaign continues without her.
- *Why:* F34, F17 (depletion only bites across engagements), F5, F3. Keep it small: F4 and F12 are the warnings.
- *Touches:* a new `src/sim/Campaign.js`; `spec` functions in `src/sim/scenarios.db.js` to accept a carried-over force; `src/sim/Save.js`; `src/ui/SetupScreen.js`.
- *Player sees:* the interceptor fired on Tuesday missing on Thursday.

**25. Play the other side. (P2, M)**
- *Build:* One scenario commanding the Northern Fleet group or a Chinese group against a US carrier group run by the computer.
- *Why:* F19 — the asymmetry is best learned from inside; Dangerous Waters and Arctic Circle both offered each navy (F6, F7).
- *Touches:* side assumptions in `src/main.js`, `src/ui/Hud.js`, `src/sim/Scenario.js`; a US doctrine for the commander in `src/sim/AI.js`. Check how deeply "the player is BLUE" is assumed before sizing; this may be L.
- *Player sees:* what it is to have the range and not the picture.

**26. The first shot. (P2, M)**
- *Build:* A crisis scenario that starts at peace: a shadower in company, engagement rules that forbid firing first, a deadline from higher authority, and a penalty for both firing early and absorbing the first salvo.
- *Why:* F28, F23, F15.
- *Touches:* `src/sim/scenarios.db.js`, ROE states in `src/sim/constants.js`, `src/sim/Signals.js`.
- *Player sees:* the hardest version of the EMCON decision.

**27. Three groups, one salvo. (P3, M)**
- *Build:* A scenario with separated surface groups and no carrier, won only by combining fire. Needs item 9.
- *Why:* F16.
- *Touches:* `src/sim/scenarios.db.js`, `src/sim/forces.db.js`.
- *Player sees:* the current US operating concept, playable.

**28. Historical check scenarios. (P3, M)**
- *Build:* One or two real engagements with documented outcomes, starting with Moskva, used both as content and as a test that the model gives a plausible result from historical inputs.
- *Why:* F2 (tactics that worked should work), F23, F13.
- *Touches:* `src/sim/scenarios.db.js`; additions to `data/navaldb/`.
- *Player sees:* a case study that can be replayed with one thing changed.

### Production values

**29. Sound that carries information. (P2, S–M)**
- *Build:* Audit the mix so each class of event has a distinct, learnable sound that reads without looking: new ESM bearing, track upgraded to weapons quality, signal deadline close, inbound classified. Short spoken brevity for flash traffic. The engine is fully procedural already.
- *Why:* F1 (sound was a criticism of the genre leader), F10. That audio lets a player watch one thing and monitor another is **[inference]**.
- *Touches:* `src/audio/GameAudio.js`, `src/audio/sfx/`, the event switch in `src/main.js`.
- *Player sees (hears):* the picture changing while their eyes are on the deck.

**30. One visible truth per hidden state. (P3, M)**
- *Build:* For each important invisible state, one visible sign in the 3-D view: cell hatches open and empty, aircraft spotted and armed on deck, a radiating mast marked in the tactical view, list and smoke from damage (some exist).
- *Why:* F4 (the small truthful details were what the preview praised), F10.
- *Touches:* `src/view/UnitView.js`, `src/view/models.js`.
- *Player sees:* a ship that looks like its status line.

---

## What NOT to do

- **Do not chase Command's breadth.** A global database of every platform is a decade of work, already exists, and is not why people would choose this game. The advantage here is that the model is legible. (F1, F37)
- **Do not add station-level simulation** — operating the sonar, the fire-control console. It leads to a 570-page manual and a different game. The player is the force commander. (F6, F8)
- **Do not build a full dynamic campaign first.** It is the feature people remember and the one that sinks schedules. Build the short persistent one. (F4, F12)
- **Do not let convenience override the record.** Reloadable cells, unlimited decoys, instant identification each remove a decision the real commander has. (F17, F18)
- **Do not script Red to lose, and do not rubber-band him.** Legible is good; helpless is not. (F13)
- **Do not add progression unlocks, skill trees or stat bonuses.** They work against a simulator's credibility; a current competitor advertises their absence. (F8)
- **Do not present disputed figures as exact.** The database carries ranges; hiding them would discard its best feature and claim a precision professional wargamers disclaim. (F13)
- **Do not model the land war, air-base attacks or nuclear escalation.** Each is real and important and each is a separate game. Fleet Command left nuclear weapons out on purpose; CSIS needed 2,500 counters for the theatre view. (F3, F13)
- **Do not put the teaching in pop-ups or a manual.** Use short playable drills and the debrief. (F32, F33)
- **Do not remove pause, and do not make multiplayer a priority.** The successful single-player titles here are pausable with time compression; the one that shipped without pause is gone. That these are causally linked is my inference. (F4, F7, F8)
- **Do not forbid dominant strategies; price them.** If staying silent with an aircraft up is always right, add a reason it is sometimes wrong (items 6 and 19) instead of a rule. (F30)
- **Do not add new weapon categories before items 1, 13, 14 and 19.** More hardware on a force that can reload, with no way in and one enemy plan, makes the game larger, not better. **[inference]**

---

## Suggested next five

In this order.

1. **Item 1 — make magazines final (S).** Under a day, corrects the one place the sim contradicts the open record, and every later item (cell loading, shot doctrine, the campaign) depends on ammunition meaning something. Do item 3 with it if there is time; they touch the same code.
2. **Item 14 — fate and detection ledgers (S).** Cheap, uses data the sim already produces, and turns every loss into an explanation. It is also the event stream the replay will need.
3. **Item 13 — five drills (M).** The game's ideas are its selling point and a new player currently meets all of them at once in a seven-hour operation. The scenario format already supports this.
4. **Item 19 — Red commanders with different plans (M).** The biggest gain in replayability per day of work; the behaviours are already separated in `AI.js`. It also makes the ledgers and drills worth more, because there is something new to read each time.
5. **Item 24 — the short persistent campaign (L).** The reason to come back tomorrow, and the only place magazine depth, damage and the oiler fully pay off. Do it fifth because it needs items 1 and 19 to be worth playing.

Item 15 (replay) is the sixth, and would be higher if it were not a week or more; item 14 gets much of its teaching value for a tenth of the cost.

---

## Sources

Every page fetched and relied on. "Listing only" means I read the talk or article's description, not its content.

**Professional and analytical**
1. https://csis-website-prod.s3.amazonaws.com/s3fs-public/publication/230109_Cancian_FirstBattle_NextWar.pdf — CSIS, *The First Battle of the Next War* (2023). Method, 24 iterations, interceptor assumptions, ship losses, missile stock exhausted in the first week, strike-versus-interceptor trade, soft kill, submarines. Read directly.
2. https://en.wikipedia.org/wiki/Salvo_combat_model — the equations and their parameters; applications.
3. https://cimsec.org/fighting-dmo-pt-1-defining-distributed-maritime-operations-and-the-future-of-naval-warfare/ — Filipoff: DMO defined; massing fire from separated forces; radar-horizon limit on mutual defence; defensive overkill.
4. https://cimsec.org/fighting-dmo-pt-2-anti-ship-firepower-and-the-major-limits-of-the-american-naval-arsenal/ — limits of each US anti-ship weapon; inventory as the constraint.
5. https://cimsec.org/fighting-dmo-pt-3-assembling-massed-fires-and-modern-fleet-tactics/ — launch windows, time on target, waypoints; cites Hughes on scouting and firing first.
6. https://cimsec.org/fighting-dmo-pt-4-weapons-depletion-and-the-last-ditch-salvo-dynamic/ — depletion, rearming time, last-ditch salvos, feints, torpedoes as cheap kills.
7. https://cimsec.org/fighting-dmo-pt-8-chinas-anti-ship-firepower-and-mass-firing-schemes/ — Chinese missiles, layers, firing cycle, hiding among commercial shipping.
8. https://cimsec.org/how-the-fleet-forgot-to-fight-pt-1-combat-training/ — scripted exercises, opposing forces made to lose, free play and review.
9. https://cimsec.org/wargaming-the-future-a-year-in-review-of-wargaming-at-usc/ — what worked teaching officer candidates with games.
10. https://digital-commons.usnwc.edu/nwc-review/vol66/iss4/7/ — Solomon, maritime deception and concealment. Abstract only.
11. https://usnwc.edu/Research-and-Wargaming/Wargaming — how the Naval War College uses wargames.
12. https://en.wikipedia.org/wiki/Military_wargaming — education versus analysis; not predictive; interwar games.
13. https://en.wikipedia.org/wiki/Millennium_Challenge_2002 — Red's salvo, the reset, the scripting.
14. https://en.wikipedia.org/wiki/Kill_chain_(military) — the six steps.
15. https://en.wikipedia.org/wiki/Anti-ship_ballistic_missile — the sensor chain requirement; first combat intercepts.
16. https://en.wikipedia.org/wiki/Yaogan — ocean-surveillance satellite numbers and types.
17. https://en.wikipedia.org/wiki/Cooperative_Engagement_Capability — composite tracking and firing on another unit's track.
18. https://en.wikipedia.org/wiki/Mark_41_Vertical_Launching_System — the reloading crane and why it went.
19. https://en.wikipedia.org/wiki/USS_Chosin — the October 2024 at-sea rearming test.
20. https://en.wikipedia.org/wiki/Operation_Prosperity_Guardian — interceptors and gun rounds expended in the Red Sea.
21. https://en.wikipedia.org/wiki/Naval_mine — ships damaged by mines versus other weapons; cost to lay versus clear.
22. https://en.wikipedia.org/wiki/MAGURA_V5 — warships sunk by surface drones; unit cost.
23. https://en.wikipedia.org/wiki/Sinking_of_the_Moskva — two missiles; defences apparently unused; readiness.
24. https://en.wikipedia.org/wiki/Iran_Air_Flight_655 — misidentification under pressure; interface faults.
25. https://en.wikipedia.org/wiki/After-action_review — what a review is for.

**Reference games**
26. https://en.wikipedia.org/wiki/Command:_Modern_Operations — features, reception summary, professional edition.
27. https://store.steampowered.com/app/1076160/Command_Modern_Operations/ — price, review percentage, feature list.
28. https://www.matrixgames.com/game/command-modern-operations — publisher feature list; replay integration.
29. https://www.matrixprosims.com/game/command-professional-edition — named professional users and uses.
30. https://en.wikipedia.org/wiki/Harpoon_(series) — design emphasis, features, omissions.
31. https://www.admiraltytrilogy.com/ — stated design aims of the tabletop family.
32. https://en.wikipedia.org/wiki/Jane%27s_Fleet_Command — features, scores, the accessibility remark.
33. https://en.wikipedia.org/wiki/Sea_Power:_Naval_Combat_in_the_Missile_Age — development history, campaigns, sales.
34. https://store.steampowered.com/app/1286220/Sea_Power__Naval_Combat_in_the_Missile_Age/ — review figures; what is still planned.
35. https://ukdefencejournal.org.uk/a-preview-of-sea-power-naval-combat-in-the-missile-age/ — hands-on praise and frustrations.
36. https://en.wikipedia.org/wiki/Cold_Waters_(video_game) — basics; successor to Red Storm Rising.
37. https://killerfishgames.com/games/cold-waters — developer's feature list, dynamic campaign.
38. https://en.wikipedia.org/wiki/Red_Storm_Rising_(video_game) — campaign structure and reception.
39. https://en.wikipedia.org/wiki/Dangerous_Waters_(video_game) — automated crew, manual length, scores.
40. https://en.wikipedia.org/wiki/Sub_Command — training missions; missions that reward stealth.
41. https://en.wikipedia.org/wiki/Naval_War:_Arctic_Circle — gameplay-first stance, no pause, short life.
42. https://store.steampowered.com/app/1281220/ — Task Force Admiral: features, replay, review figures.
43. https://store.steampowered.com/app/2008100/Rule_the_Waves_3/ — strategic layer, review figures.
44. https://en.wikipedia.org/wiki/HighFleet — praise for interface; criticism of learning curve and missing settings.
45. https://store.steampowered.com/app/1434950/HighFleet/ — review figures.
46. https://en.wikipedia.org/wiki/Digital_Combat_Simulator — free base, optional depth, military use, newcomer criticism.
47. https://en.wikipedia.org/wiki/Falcon_4.0 — dynamic campaign, training scenarios, longevity.

**Game design**
48. https://www.gdcvault.com/play/1015756/Interesting — Sid Meier, "Interesting Decisions" (2012). Listing only.
49. https://www.designer-notes.com/?p=369 — Soren Johnson, "Water Finds a Crack" (2011).
50. https://en.wikipedia.org/wiki/Into_the_Breach — telegraphed enemy intent and pace; reception.
51. https://www.gdcvault.com/play/1025772/-Into-the-Breach-Design — design post-mortem (2019). Listing only.
52. https://www.gdcvault.com/play/1015541/How-I-Got-My-Mom — George Fan on teaching through play (2012). Listing only.
53. https://www.tacview.net/product/about/en/ — what a replay and debrief tool offers.

**Tried and not reached (not relied on):** Rock Paper Shotgun's Command review; PC Gamer's Cold Waters and HighFleet pieces; the CSIS web page for the report (the PDF was used instead); the Congressional Research Service DMO primer; the Naval Institute page for *Fleet Tactics*; Wikipedia pages guessed for Liana, Lotos-S, Wayne Hughes, the Harpoon tabletop game and *Littoral Commander*; a War on the Rocks wargaming article; the MIT-hosted paper on planning AI in *F.E.A.R.*
