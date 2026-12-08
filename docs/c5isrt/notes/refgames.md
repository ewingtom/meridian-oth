# Reference games: how existing games and trainers teach (or fail to teach) the kill chain, and how good games teach hard systems

**Summary of the most important findings**
1. No commercial naval game we could read about *teaches* the kill chain; the best of them (Command: Modern Operations, Sea Power) *simulate* it faithfully and then leave the player to work it out from a 350-page manual. Reviewers praise the fidelity and ask for tutorials. That gap is the opening for MERIDIAN.
2. What hooks learners in professional settings is short games, real platforms, fast rule enforcement by the computer, a crawl-walk-run ladder, and a review afterwards (USC/CIMSEC, Kriegsspiel, Navy training critiques).
3. The most transferable devices come from outside the genre: Into the Breach's "show the enemy's intent, then let the player respond", Papers Please's "one new rule per day", Zachtronics' "compare your solution with everyone else's", Kerbal's "failure is the lesson, and the map shows why".
4. The kill chain is a *chain*: a break at any link stops the shot. A teaching game should make each link a visible object the player builds, protects and can lose (Command PE's explicit comms networks, DCS Combined Arms' "map shows only what someone has detected").
5. The professional literature warns against two traps: scripted opponents who are there to lose, and a debrief that tells you *what* happened without *what each side knew when*.

**How this was researched.** The shared web-search budget was already used up before my first query, so I ran **no searches**. I fetched about 70 pages whose addresses I knew or found in other pages' reference lists (Wikipedia, Steam store pages, CIMSEC, publisher sites, review blogs). Could not be reached: the Wayback Machine (tool refuses it), Rock Paper Shotgun, BoardGameGeek (403), the CSIS report PDF (encrypted; earlier project notes cite it), the Nebulous and HighFleet wikis (401/402), the Admiralty Trilogy and Dietz Foundation pages for Persian Incursion and Littoral Commander mechanics, GMT's Next War pages, Lichess, the Gunner HEAT PC store page, and one Command developer blog post that the fetch tool would not summarise. Points on those games are marked **[unverified]** (from memory, not confirmed on a page) or **[inference]** (my own reasoning).

---

## 0. Terms used in these notes

- **Kill chain.** The sequence of steps needed to destroy a target. One standard American version is **F2T2EA**: Find, Fix (pin down its position), Track (keep following it), Target (choose a weapon and weigh value against cost), Engage (fire), Assess (judge the result). It is called a chain because "an interruption at any stage can interrupt the entire process" ([Wikipedia, Kill chain](https://en.wikipedia.org/wiki/Kill_chain_(military))).
- **C5ISRT.** Command, Control, Communications, Computers, Cyber, Intelligence, Surveillance, Reconnaissance and Targeting: the people, links and machines that make the chain work.
- **Long-range fires.** Weapons that hit targets beyond what the shooter itself can see, so somebody else must find and track the target for it.
- **Track.** A computer's running estimate of where a contact is and where it is heading. **Track quality** is how good that estimate is.
- **Datalink.** A radio network that shares tracks between ships and aircraft automatically (Link 16 is the best-known Western one).
- **EMCON (emission control).** Switching off your own radars and radios so the enemy cannot hear you; you become harder to find but also see less.
- **ELINT (electronic intelligence).** Locating an enemy by listening to the signals his radars give off.
- **Salvo / time on top.** Many missiles fired so that they arrive together, to overwhelm defences.
- **After-action review (AAR).** A structured review that compares what was intended with what actually happened ([Wikipedia, AAR](https://en.wikipedia.org/wiki/After-action_review)).
- **Opposing force (OPFOR) / Red.** The side playing the enemy.

---

## 1. Naval and military games: what they do with finding, tracking, targeting and coordinating fires

Each entry: what it does, what players praise and complain about, one idea to take, one mistake to avoid.

### 1.1 Command: Modern Operations (CMO) and Command Professional Edition (PE)

- **What it is.** A 2-D, map-based simulator of air and naval war on a whole-Earth map; players give units missions or direct orders; scenarios run from hours to days, with time acceleration ([Wikipedia](https://en.wikipedia.org/wiki/Command:_Modern_Operations)).
- **Sensors.** The engine models "real-world radar propagation, sonar thermal layers, weather effects, and terrain line-of-sight", sensor degradation, radar jamming and anti-radiation strikes ([Steam](https://store.steampowered.com/app/1076160/Command_Modern_Operations/)).
- **Contact uncertainty.** Contacts are drawn with an area of uncertainty that shrinks as more sensors hold them, and identity climbs in steps from "unknown" to an exact class **[unverified, from memory of play]**. Neither the store page nor the publisher page describes this ([Matrix Games](https://www.matrixgames.com/game/command-modern-operations)).
- **Communications.** The developers' blog headlines "Explicit P2P comms networks (Stage 1) arrive in Command PE" ([Command blog index](https://command.matrixgames.com/?page_id=1196)). I could not read the post body. The idea, that a unit only shares what it can actually transmit, is the right one for C5ISRT teaching **[inference]**.
- **Editor and scripting.** A "complete scenario editor", Lua scripting, a Quick Battle Generator and 600+ scenarios; a 350-page PDF manual ([Matrix Games](https://www.matrixgames.com/game/command-modern-operations), [Steam](https://store.steampowered.com/app/1076160/Command_Modern_Operations/)).
- **Professional edition.** Database editing, an umpire-run multiplayer mode and statistical batch runs ([Wikipedia](https://en.wikipedia.org/wiki/Command:_Modern_Operations)); publisher lists the US services, UK MOD, Dstl, RAAF, Boeing, BAE and Lockheed Martin as users, for analysis, concept development and "train commanders and staff" ([Matrix Pro Sims](https://www.matrixprosims.com/game/command-professional-edition)). Publisher's own claim. A Navy staff-education paper names Command PE as one of the tools used at the Naval Postgraduate School ([CIMSEC, Every Commander a Wargamer](https://cimsec.org/every-commander-a-wargamer-reforming-wargaming-education-for-the-fleet/)).
- **Praise / complaints.** 85% positive of 1,459 Steam reviews; players tag it "Difficult"; no tutorial is advertised on the store page ([Steam](https://store.steampowered.com/app/1076160/Command_Modern_Operations/)). Rock Paper Shotgun found the 2013 original incomplete beside rivals (no sound presentation, no multiplayer, high price); SimHQ gave 9.5/10 ([Wikipedia](https://en.wikipedia.org/wiki/Command:_Modern_Operations)).
- **Take:** treat communications as a network of explicit links, each of which can fail, rather than an assumed shared picture.
- **Avoid:** making the manual the tutorial. Depth without a ramp is why the audience stays small **[inference]**.

### 1.2 Harpoon (tabletop 1980; computer 1989 onward)

- Larry Bond designed the miniatures game as a general naval warfare simulation; it is used "at the Naval Academy and several ROTC installations, and on several surface ships as a training aid" ([Wikipedia, Larry Bond](https://en.wikipedia.org/wiki/Larry_Bond)). Bond's co-written novel *Red Storm Rising* "has been used as a text at the Naval War College" (same page).
- The computer series used plain 2-D symbols like a warship's radar display, favoured technical accuracy over graphics, and used time acceleration ([Wikipedia](https://en.wikipedia.org/wiki/Harpoon_(series))). The article lists radar ducting, sonar bounce and COMINT/ELINT (listening to enemy communications and radars) as *not* modelled (same page).
- Harpoon V appeared in 2020; the publisher stresses "an easy to use miniatures game" with "accurate technical data" ([Admiralty Trilogy](https://www.admiraltytrilogy.com/)).
- **Take:** the symbol-on-a-plot view *is* the real operator's view, so the interface itself teaches.
- **Avoid:** leaving out passive listening (ELINT). It is half the finding problem.

### 1.3 Sea Power: Naval Combat in the Missile Age (early access, Nov 2024)

- Cold War tactical sim; "a central mechanic is overcoming fog of war by using various sensors to find and identify enemy units" without hitting neutrals or exposing your own units; 3-D world plus 2-D map; encyclopedia; scenario creator; a Soviet campaign that carries damage and ammunition between missions ([Wikipedia](https://en.wikipedia.org/wiki/Sea_Power:_Naval_Combat_in_the_Missile_Age)).
- Store page warns "you cannot really be sure just who that radar contact at 30.000 feet is"; 92% positive of 4,423 reviews; dynamic campaign in beta ([Steam](https://store.steampowered.com/app/1286220/Sea_Power__Naval_Combat_in_the_Missile_Age/)).
- **Praise:** "realistically simulated sensors"; radar emissions "can make you show up on your enemy's screen in a big way"; neutral traffic forces "a better ID on the enemy before engaging"; the encyclopedia is "perhaps the best I've seen in a sim game" ([Stormbirds](https://stormbirds.blog/2024/11/09/hands-on-with-sea-power-naval-combat-in-the-missile-age/)).
- **Complaints:** no tutorial ("a huge help" if added); shallow curve for basics but it "ramps up quickly" ([Stormbirds](https://stormbirds.blog/2024/11/09/hands-on-with-sea-power-naval-combat-in-the-missile-age/)). "Prepare to get your instruction manuals out"; constant pausing in chaotic fights; hard to see what weapons each unit still has ([Strategy and Wargaming](https://strategyandwargaming.com/2024/11/12/sea-power-naval-combat-in-the-missile-age-is-super-impressive/)). A preview player lost track of contacts in the fight and lost a tanker "without even seeing it happen" ([UK Defence Journal](https://ukdefencejournal.org.uk/a-preview-of-sea-power-naval-combat-in-the-missile-age/)).
- **Take:** neutral traffic as a built-in identification test, with a penalty for shooting the wrong ship.
- **Avoid:** events that happen off-screen with no explanation. A loss the player did not see teaches nothing.

### 1.4 Cold Waters (2017) and Red Storm Rising (1988)

- Cold Waters: one US submarine, 1968/1984/2000 eras, "Dynamic Campaign where your performance matters", "Realistic sonar model"; 87% of 3,522 reviews positive; no tutorial on the store page ([Steam](https://store.steampowered.com/app/541210/Cold_Waters/), [Wikipedia](https://en.wikipedia.org/wiki/Cold_Waters_(video_game))).
- Red Storm Rising: the player finds Soviet forces using own sensors *plus* allied aircraft, satellites and seabed sonar arrays (SOSUS); results move a simple front line; Computer Gaming World praised "balance of realism and gameplay" and found it "fairly easy to learn" ([Wikipedia](https://en.wikipedia.org/wiki/Red_Storm_Rising_(video_game))).
- **Take:** off-board cueing (a satellite or patrol aircraft hands you a rough position, you refine it) is exactly the long-range targeting handoff, and Red Storm Rising made it a normal part of play.
- **Avoid:** one platform only. Single-ship games cannot teach coordination between shooters **[inference]**.

### 1.5 Dangerous Waters (2005)

- Player can man individual stations (sonar, radar, etc.) on submarines, a frigate, a P-3 patrol aircraft and an MH-60 helicopter; simulated crew can take any station; a 570-page manual; Metacritic 82 ([Wikipedia](https://en.wikipedia.org/wiki/Dangerous_Waters_(video_game))).
- **Take:** "hand a station to the crew" lets a learner focus on one link of the chain at a time.
- **Avoid:** the 570-page manual as the entry fee.

### 1.6 Jane's Fleet Command (1999)

- 2-D map with real NTDS (Naval Tactical Data System) symbols; shows your own sensor ranges; an EMCON option where all units start passive, hidden but "groping in the dark"; lost units are not replaced; missions graded one to four stars; mission editor ([Wikipedia](https://en.wikipedia.org/wiki/Jane%27s_Fleet_Command)).
- PC Gamer US: "the perfect modern naval game" for players who had not mastered Harpoon; said to have been installed in Naval Academy computer labs (claim marked "citation needed") (same page).
- **Take:** star-graded missions, a ladder of difficulty that tells the player where they stand.
- **Avoid:** nothing major; its weakness was a single campaign (same page).

### 1.7 Naval War: Arctic Circle (2012)

- Real-time, **no pause**, compression to 120x; a four-part tutorial into NATO and Russian campaigns; civilian traffic; graphics criticised ([Wikipedia](https://en.wikipedia.org/wiki/Naval_War:_Arctic_Circle)). Support ended within a year (earlier project notes, [SIMULATOR-RESEARCH.md](../../SIMULATOR-RESEARCH.md)).
- **Take:** it did ship a tutorial.
- **Avoid:** no pause. A learner must be able to stop the clock and think.

### 1.8 Task Force Admiral (early access)

- 1942 carrier battles; a first-person flag plot where you are "blinded by our advanced fog of war system" or a God's-eye view; customisable realism; post-battle 3-D replay you can share; interactive tutorials only promised; 87% of 700 reviews positive ([Steam](https://store.steampowered.com/app/1281220/)).
- **Take:** the two-camera choice: the admiral's restricted view for play, the full view for review.
- **Avoid:** promising tutorials "later". The audience forms in early access **[inference]**.

### 1.9 War on the Sea (2020)

- WWII Pacific real-time naval game by Killerfish (Cold Waters' studio) with a strategic campaign **[unverified; the store URL I tried served another game]**. No claims relied on.

### 1.10 DCS World (and its datalink / AWACS play)

- Free base platform with paid aircraft; used by the USAF 355th Training Squadron and the French Air Force for instrument and tactical training; IGN: "precious little of this is designed for the neophyte"; 2.9 update raised datalink and radar fidelity ([Wikipedia](https://en.wikipedia.org/wiki/Digital_Combat_Simulator)).
- A critic calls the AWACS (airborne radar controller) "awful", says RWR (radar warning receiver) plus Link 16 give "effortless Situational Awareness", jamming is a dice roll, and air defences "exist to eat anti-radiation missiles"; community scripts (Skynet IADS) fill gaps ([FlyAndWire](https://flyandwire.com/2022/12/06/thoughts-dcs-a-poor-combat-sim/)).
- Combined Arms add-on: a JTAC (forward controller who designates targets for aircraft) role, a commander map that plans artillery fire, and fog of war so the map "only shows enemy units that friendly forces have first detected" ([DCS](https://www.digitalcombatsimulator.com/en/products/combined_arms/)).
- **Take:** separate *roles* for the finder (JTAC) and the shooter (pilot/artillery), joined by an explicit handoff.
- **Avoid:** a datalink that is free, perfect and always on. If the network never fails, the player never learns what it is worth.

### 1.11 Carrier Command 2 (2021)

- One carrier, many drones and vehicles, first-person bridge with a monitor per system; up to nine players can crew one carrier; reviewers often found it "too difficult to manage for one player" and the interface hard ([Wikipedia](https://en.wikipedia.org/wiki/Carrier_Command_2)); players "gather intel from your vehicles' radars" to choose where to strike; 81% of 2,657 reviews positive ([Steam](https://store.steampowered.com/app/1489630/Carrier_Command_2/)).
- **Take:** co-operative crewing, each player owning one link of the chain.
- **Avoid:** a single-player game that needs nine pairs of hands.

### 1.12 HighFleet (2021)

- Top-down strategic map; the player detects enemies with sensors and uses radio interception and code-breaking; missiles and jets can intercept; fuel and morale matter ([Wikipedia](https://en.wikipedia.org/wiki/HighFleet)). Reviewers praised the immersive interface and "the depth of ship building and intelligence gathering"; many criticised the steep learning curve and the lack of difficulty settings at launch; Metacritic 74 (same page). 87% of 4,276 Steam reviews positive ([Steam](https://store.steampowered.com/app/1434950/HighFleet/)).
- From memory **[unverified]**: switching on your radar reveals you; intercepted radio traffic gives bearings you cross to locate enemy groups; long-range missiles fly to a *predicted* position and the enemy may shoot them down; you must decide when to emit. This is the closest any commercial game comes to a playable find-fix-fire loop on one screen.
- **Take:** a one-screen strategic plot where listening, emitting, predicting and striking all happen, with consequences in fuel and exposure.
- **Avoid:** teaching nothing about the interface. HighFleet's admirers and critics agree the learning curve is the price.

### 1.13 Nebulous: Fleet Command

- Space fleet combat with "a complex radar simulation with electronic warfare baked in"; terrain creates radar shadows; ships can run cool and switch off systems to hide; clustering ships enlarges the signature; missiles need illuminators or fire-control radars, which shadows block; electronic countermeasures jam or degrade sensors and missiles; 81% of 3,580 reviews positive ([Steam](https://store.steampowered.com/app/887570/NEBULOUS_Fleet_Command/)).
- From memory **[unverified]**: passive sensors give bearings only; jamming degrades track accuracy until the radar "burns through" at short range; players lose track of targets mid-flight if the illuminator is lost.
- **Take:** make the link from sensor to missile visible and breakable (lose the illuminator, lose the shot).
- **Avoid:** no tutorial is listed (same page); EW depth is wasted if the player cannot see why a missile missed **[inference]**.

### 1.14 Rule the Waves 3

- Monthly strategic turns, budget, politics and ship design wrapped around tactical battles; espionage informs you of rival navies; 87% of 885 reviews positive ([Steam](https://store.steampowered.com/app/2008100/Rule_the_Waves_3/)).
- **Take:** choices made before the battle (what to buy, what to load) determine what the player can do in it.
- **Avoid:** nothing relevant to the kill chain; it is about procurement, not targeting.

### 1.15 Gunner, HEAT, PC!

- Cold War tank simulator in which the player works the gunner's sight and fire-control procedure **[unverified; store page I tried was for another game]**. If true, the lesson is that a *procedure* (spot, range, lay, fire, observe) can be the fun.

### 1.16 Steel Beasts Professional (added: the clearest commercial-to-military trainer)

- Customised versions adopted by the armies of Australia, Austria, Canada, Chile, Denmark, Greece, Finland, the Netherlands, Norway, Spain, Sweden and the USA; faithful fire-control systems; artillery modelled; scenario editor with random or condition-based enemy behaviour for replayability ([Wikipedia](https://en.wikipedia.org/wiki/Steel_Beasts)).
- **Take:** conditional, randomised enemy behaviour so that the same scenario teaches twice.

### 1.17 Tabletop and professional games

- **Littoral Commander: Indo-Pacific** (Sebastian Bae). Used at a USC ROTC club with a Taiwan/Luzon scenario: "Participation and attentiveness soared"; students liked recognising real and future platforms; but "the initial learning curve can be time-intensive", setup took 30-60 minutes, and students dithered over Joint Capability Cards, so the instructor pre-assigned them ([CIMSEC](https://cimsec.org/wargaming-the-future-a-year-in-review-of-wargaming-at-usc/)). Its signature-and-detection rules (a unit must be detected before it can be targeted; cards add space, cyber and long-range fires) are **[unverified]**. **Take:** capability cards that represent non-ship enablers (satellites, cyber). **Avoid:** too many card choices at once.
- **Bae's microgames *Callsign* and *Find, Fix & Finish*:** 10-20 minutes each, so several rounds per session ([CIMSEC](https://cimsec.org/wargaming-the-future-a-year-in-review-of-wargaming-at-usc/)). **Take:** a ten-minute game on a single link of the chain.
- **Harpoon V:** see 1.2.
- **Next War series (GMT, e.g. *Next War: Taiwan*, *South China Sea*):** operational-level hex games with air, naval and missile strike rules **[unverified; GMT and Wikipedia pages not found]**.
- **Persian Incursion (Bond, Carlson, Dougherty, 2010):** an Israeli strike on Iran mixing political points and Harpoon-derived air-defence data **[unverified]**.
- **CSIS "The First Battle of the Next War" (2023):** ran 24 iterations with fixed, published rules, a base case and "excursion" cases that each change one assumption ([CSIS report pp. 1-2, as cited in earlier notes](https://csis-website-prod.s3.amazonaws.com/s3fs-public/publication/230109_Cancian_FirstBattle_NextWar.pdf); I could not re-read it). **Take:** the excursion: replay the same scenario changing one variable (lose the satellite, lose the datalink) and compare outcomes. **Avoid:** presenting one run as a prediction.
- **Kriegsspiel (Prussia, 1820s):** an umpire shows each side only what its troops could see, and can delay, withhold or even hand messages to the enemy, which "encourages players to write clear, concise orders"; it was the first wargame adopted by a military for training ([Wikipedia](https://en.wikipedia.org/wiki/Kriegsspiel)). **Take:** messages as objects that take time and can be lost. That is C5 in its oldest form.

### 1.18 What the professional training literature adds

- Scripted Navy exercises had "outcomes ... generally known beforehand"; opposing forces were trained "to know their place"; without real failure the after-action review has nothing to examine; good training pushes to failure ([CIMSEC, How the Fleet Forgot to Fight](https://cimsec.org/how-the-fleet-forgot-to-fight-pt-1-combat-training/)).
- At USC, midshipmen "clearly preferred the video game version" for "built-in rule enforcement", and it ran in about half the time; but spectators of a screen drifted to their phones, while tabletop kept non-active players engaged. A crawl-walk-run sequence, explaining the "why", and putting students in the "hot seat" worked ([CIMSEC](https://cimsec.org/wargaming-the-future-a-year-in-review-of-wargaming-at-usc/)).
- Naval Academy Saturday games put a first-year midshipman in charge, choosing between a risky strike "with dwindling VLS weapons" and withdrawal; authors warn poorly designed scenarios "reinforce false assumptions" ([CIMSEC, Do You Have To Do Analysis](https://cimsec.org/do-you-have-to-do-analysis-to-call-it-a-wargame-actually-no/)).
- Robert Rubel: "Games should initiate courses, not simply be an end of course exercise" ([CIMSEC, Every Commander a Wargamer](https://cimsec.org/every-commander-a-wargamer-reforming-wargaming-education-for-the-fleet/)).
- In the Naval War College's Global 21 game, a model adjudicated the "find, fix, and track" process for surface tracks; models are justified "where physics governs outcomes, such as sensor detection"; AI tools were "good at describing a wargame while remaining unreliable at analyzing one"; record time-stamped decisions with common unit identifiers ([CIMSEC, Global 21](https://cimsec.org/rethinking-wargame-design-and-analysis-in-the-modern-age-lessons-learned-from-global-21/)).

---

## 2. Games outside the genre that teach hard systems and stay fun

### 2.1 Kerbal Space Program — learning by doing and failing

- Players build and fly craft under pseudo-real physics, so real techniques (Hohmann transfers, rendezvous) work; craft fail from fuel, structure or heat; IGN: "I had failed so many times that in almost any other game I would have given up completely" ([Wikipedia](https://en.wikipedia.org/wiki/Kerbal_Space_Program)).
- A map view shows trajectories and orbital numbers; players plan burns as manoeuvre nodes and see the predicted path before committing (same page).
- Science mode was added to ease new players in by limiting parts; KerbalEdu adds lesson plans and data tools; Edge called it "a high-level educational tool" (same page).
- **Transfer:** a *predicted path* the player can edit before committing. For MERIDIAN: show the predicted missile flight, the target's predicted drift and the seeker's footprint on arrival before the player fires **[inference]**.

### 2.2 Factorio and Zachtronics — open-ended problems and comparison

- Factorio climbs from hand-crafting to automation, oil, robots and a rocket; blueprints let players reuse solved parts ([Wikipedia](https://en.wikipedia.org/wiki/Factorio)).
- Zachtronics puzzles accept any working solution; afterwards players see their speed and part count against **histograms** of everyone else's results, which drives optimisation ([Wikipedia, Zachtronics](https://en.wikipedia.org/wiki/Zachtronics)). Shenzhen I/O skipped a tutorial for a "dense manual" woven into the fiction ([Wikipedia](https://en.wikipedia.org/wiki/Shenzhen_I/O)). Zachademics gives schools free licences ([Wikipedia, Zachtronics](https://en.wikipedia.org/wiki/Zachtronics)).
- **Transfer:** after a strike puzzle, show the player's missiles spent, time to kill and exposure against a histogram of other players. "You sank it with 14 missiles; most players used 9" teaches economy without a lecture **[inference]**.

### 2.3 Into the Breach — perfect information, readable consequences

- Each turn the enemy shows the direction of its attack, its health and its reach; the player responds by killing, pushing or blocking; 8x8 boards and a turn limit keep battles short; mechs draw power from civilian buildings, so collateral damage weakens you over the campaign ([Wikipedia](https://en.wikipedia.org/wiki/Into_the_Breach)). Metacritic 90 (same page).
- **Transfer:** telegraph the enemy's intent once it is *detected*: "this contact will be inside its missile range of your carrier in 6 minutes". The fog of war applies to what you have not found; what you *have* found should be fully readable. That is a reward for good scouting **[inference]**.

### 2.4 Papers, Please — one new rule per day

- Each day adds or changes the rules for which documents are required; mistakes bring an immediate citation that cuts pay; dilemmas arise from the rules themselves ([Wikipedia](https://en.wikipedia.org/wiki/Papers,_Please)). One reviewer found it "tedious" (same page).
- **Transfer:** add one C5ISRT complication per scenario (day 1: perfect datalink; day 2: rules of engagement require visual identification; day 3: the satellite pass is late; day 4: the link is jammed) and give immediate, small feedback ("citation") when the player breaks a rule.

### 2.5 Baba Is You — the rules are on the board

- Rules are physical word tiles on screen; objects have no hidden default behaviour; puzzles are built around one twist; difficulty is the main complaint later on ([Wikipedia](https://en.wikipedia.org/wiki/Baba_Is_You)).
- **Transfer:** show the chain as visible tiles (FIND -> FIX -> TRACK -> TARGET -> ENGAGE -> ASSESS) attached to the actual sensors and links supplying each one, so a cut link visibly breaks the sentence.

### 2.6 Chess puzzles — short problems by motif

- Tactical puzzles are "a very common chess teaching technique", "helpful in pattern recognition", grouped by recurring motifs (back-rank, battery, sacrifice) ([Wikipedia](https://en.wikipedia.org/wiki/Chess_puzzle)). (Lichess's theme pages refused the fetch.)
- **Transfer:** "find the shot" puzzles from a frozen tactical picture: one move to win, named motif ("cross the bearings", "time-on-top salvo", "shoot the archer, not the arrow").

### 2.7 Microsoft Flight Simulator (2020) — lessons, assists, graded challenges

- Tutorial sequences end in a takeoff-and-landing test; assists (route markers, landing path, autorudder, AI co-pilot, active pause) are optional but disabled in challenges; landing challenges grade centreline, stopping distance and smoothness; The Guardian: it "steadily guides players from square one" ([Wikipedia](https://en.wikipedia.org/wiki/Microsoft_Flight_Simulator_(2020_video_game))).
- **Transfer:** assists the player can turn off one by one (auto-classification, auto-salvo sizing, suggested shooter) and graded challenges where assists are off.

### 2.8 Duolingo — short loops and spacing

- Short daily lessons, spaced repetition, streaks and leagues; research mixed: comparable to classroom for reading and listening in some studies, weak on grammar in one; critics say gamification can reward gaming the system over learning ([Wikipedia](https://en.wikipedia.org/wiki/Duolingo)).
- **Transfer:** three-minute drills that recur on a spacing schedule. **Avoid:** streak pressure that rewards logging in over understanding.

### 2.9 Spelunky, Trackmania — failure as normal, ghosts and seeds

- Derek Yu kept early hazards punishing to teach that "death and failure is an expected part of gameplay"; levels are generated so each run differs ([Wikipedia](https://en.wikipedia.org/wiki/Spelunky)). A seeded once-per-day challenge with a leaderboard is a known Spelunky feature **[unverified; not on the page]**.
- Trackmania shows other players' cars as non-colliding ghosts, saves replays, and awards medals for set times ([Wikipedia](https://en.wikipedia.org/wiki/Trackmania)).
- **Transfer:** a daily seeded scenario everyone plays, then a replay that overlays the player's track picture with an expert's "ghost" plot.

### 2.10 Learning theory in one paragraph

- James Paul Gee drew 36 learning principles from good games, grouped as empowered learners (co-design, identity), problem solving ("well-ordered problems", "pleasantly frustrating", "information on demand and just in time", "fish tanks", "sandboxes"), and understanding ("system thinking") ([Wikipedia, Gee](https://en.wikipedia.org/wiki/James_Paul_Gee)). A **fish tank** is a simplified ecosystem showing only the key variables; a **sandbox** is the real system with the danger turned down. MERIDIAN's drills should be fish tanks; its full scenarios should be sandboxes **[inference]**.
- The after-action review compares intended with actual, names what to sustain and improve, and avoids blame ([Wikipedia, AAR](https://en.wikipedia.org/wiki/After-action_review)).

---

## 3. Classic teaching structures and how each fits the kill chain

| Structure | Example | What it teaches best | Fit for MERIDIAN |
|---|---|---|---|
| Puzzle / drill ladder | Baba Is You, chess puzzles, Fleet Command star ratings | One concept at a time, mastery before combination | One drill per link: find, fix, track, target, engage, assess |
| Rule-of-the-day escalation | Papers, Please | Adding friction to a known loop | Each scenario adds one C5ISRT failure mode |
| Campaign with carried consequences | Into the Breach grid, Sea Power campaign, Red Storm Rising front line | Resource economy over time | Missiles, satellites passes and link health carry forward |
| Sandbox + editor | CMO, Sea Power, Steel Beasts | Exploration, teacher-made lessons | Teachers build scenarios; excursions vary one assumption |
| Replay / ghost | Task Force Admiral replay, Trackmania ghosts | Seeing what you missed | Replay with "what Blue knew / what Red knew / truth" layers |
| Solution histogram | Zachtronics | Efficiency, multiple valid answers | Missiles spent, time, exposure vs other players |
| Daily seeded challenge | Spelunky **[unverified]** | Habit, shared conversation | One scenario per day, same seed for all |
| Short loop | Duolingo, Bae's 10-20 minute microgames | Spaced practice | 3-5 minute drills |
| Umpire + hidden info | Kriegsspiel, Command PE umpire mode | Uncertainty, message delay | Messages and tracks that age and can be lost |

---

## 4. Patterns across all of the above

- **Fidelity is common; teaching is rare.** CMO, Sea Power, Cold Waters, Nebulous and DCS all advertise realistic sensors; none advertises a lesson ladder on its store page (pages cited above). Reviewers of Sea Power and HighFleet name the missing tutorial or learning curve as the main gap.
- **Datalinks are usually free and perfect.** Only Command PE (explicit comms networks, per its blog headline) and Kriegsspiel (umpire-delayed messages) make communication a thing that can fail. DCS's critic names "effortless" situational awareness as a flaw ([FlyAndWire](https://flyandwire.com/2022/12/06/thoughts-dcs-a-poor-combat-sim/)).
- **Off-board targeting is rare.** Red Storm Rising's allied aircraft, satellites and SOSUS, DCS's JTAC and HighFleet's radio intercepts are the only cases found where someone else finds the target for you.
- **The best-loved "interface as fiction" games (HighFleet, Carrier Command 2, Task Force Admiral) pay for immersion in learning curve.**
- **Professional users value short, repeatable, reviewed games** more than long faithful ones (USC, Naval Academy, Global 21, CSIS excursions).

---

## 5. The ten most transferable ideas, ranked

1. **Telegraph what you have found (Into the Breach).** Once a contact is detected and tracked, show its intent and timing plainly: weapons range rings, time until it can shoot, predicted path. Fog belongs to what you have not found. This turns scouting into a visible reward and makes consequences readable.
2. **Make each link of the chain a visible, breakable object (Baba Is You + Nebulous + Command PE comms networks).** Draw the chain FIND-FIX-TRACK-TARGET-ENGAGE-ASSESS against each target, with the sensor, the link and the shooter supplying each step. When the satellite pass ends or the link is jammed, the player sees exactly which link went dark and why the shot is no longer possible.
3. **A drill ladder of short fish-tank lessons, then sandboxes (Gee, chess puzzles, Bae's 10-20 minute microgames, Fleet Command star ratings).** One concept per three-to-five-minute drill, graded with stars, before combined scenarios.
4. **One new complication per scenario (Papers, Please).** Start with a perfect picture; add identification rules, then late satellites, then jamming, then a lost relay aircraft. Immediate small feedback when a rule is broken.
5. **A replay that shows what each side knew, when (Task Force Admiral replay, Kriegsspiel umpire maps, the AAR).** Three layers: Blue's picture, Red's picture, the truth. Built on "intended versus actual". This is where the kill chain is actually learned.
6. **Excursions: replay the same scenario changing one assumption (CSIS).** "Same fight, no satellite." "Same fight, Link down for 20 minutes." Comparing outcomes teaches the value of each C5ISRT element better than any text.
7. **Predicted path before you commit (Kerbal Space Program manoeuvre nodes).** Before firing, show the missile's flight, the target's possible movement during flight, and whether the seeker will still find it on arrival. The player edits the plan, then commits.
8. **Solution histograms (Zachtronics).** After a win, compare missiles spent, time and exposure with other players or with a par value. Teaches economy of fires without moralising.
9. **Assists you can switch off one by one, disabled in graded challenges (Microsoft Flight Simulator).** Auto-identification, suggested shooter, auto salvo size: each assist is a link the computer is doing for you, and switching it off reveals the work.
10. **An opponent who can win, plus consequences that carry forward (CIMSEC Fleet critique, Into the Breach power grid, Red Storm Rising front line, Sea Power campaign).** Missiles fired today are gone tomorrow; a Red commander who is not scripted to lose. Without real failure the debrief has nothing to teach.

Honourable mentions: off-board cueing from allied sensors (Red Storm Rising); roles for finder and shooter in co-op (DCS Combined Arms, Carrier Command 2); a daily seeded scenario (Spelunky **[unverified]**); the encyclopedia as a reward reviewers love (Sea Power).

---

## 6. Mistakes to avoid, collected

- The manual as the tutorial (CMO 350 pages, Dangerous Waters 570 pages).
- No pause (Naval War: Arctic Circle).
- Losses the player never sees and cannot explain (Sea Power preview).
- Perfect, effortless datalinks (DCS critique).
- A single-player game that needs a crew (Carrier Command 2).
- Too many card or option choices at once (Littoral Commander at USC).
- Spectators with nothing to do (USC digital sessions).
- Scripted opponents and certification-style events (CIMSEC).
- Streaks and leagues that reward showing up over understanding (Duolingo criticism).
- Treating one run as a prediction (CSIS method; Global 21 on AI analysis).
