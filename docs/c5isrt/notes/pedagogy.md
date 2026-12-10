# How to teach complex military judgement with a game: what the evidence and the practitioners say

Research notes for turning MERIDIAN into a primarily educational kill-chain simulator. Written 2026-12-08.

## Five-line summary

1. Games do teach, but only modestly and only under conditions: the best meta-analysis found a small-to-moderate gain over non-game teaching, which **disappeared when the game was played in a single session** and grew with **scaffolding**; schematic visuals beat realistic ones, and heavier story *reduced* learning ([Clark et al. 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC4748544/)).
2. Practitioners agree that **most learning happens in the debrief**, which must be designed in from the start, must separate the player's reasoning from the model's luck, and must not be skipped for lack of time ([UK MOD Wargaming Handbook](https://assets.publishing.service.gov.uk/media/5a82e90d40f0b6230269d575/doctrine_uk_wargaming_handbook.pdf) §2.17; [PAXsims 2024](https://paxsims.wordpress.com/2024/10/04/how-to-integrate-wargaming-into-professional-military-education/)).
3. The main danger is **negative learning**: absorbing false lessons from a model's simplifications, from consequence-free death, from a scripted opponent, or from judging a decision by its outcome ([Wong et al., War on the Rocks](https://warontherocks.com/2021/02/is-the-department-of-defense-making-enough-progress-in-wargaming/); [Rielage via PAXsims](https://paxsims.wordpress.com/2017/06/13/rielage-an-open-letter-to-the-us-navy-from-red/); [Outcome bias](https://en.wikipedia.org/wiki/Outcome_bias)).
4. Teach **one idea at a time**, with worked examples and support that **fades** as the player improves, then let them try hard problems first and explain afterwards; guidance that helps a novice actively hurts an expert ([Expertise reversal](https://en.wikipedia.org/wiki/Expertise_reversal_effect); [Kapur, productive failure](https://www.manukapur.com/productive-failure/)).
5. Assess the **process, not the score**: write objectives as observable behaviour, log the evidence silently during play (did they fire on a stale track? did they break silence?), and grade decisions against what the player knew at the time ([Mager](https://en.wikipedia.org/wiki/Robert_F._Mager); [Hindsight bias](https://en.wikipedia.org/wiki/Hindsight_bias); [Kuehn via PAXsims](https://paxsims.wordpress.com/2022/03/25/kwn-kuehn-on-wargame-assessment-april-13/)).

> **How this was done.** WebSearch returned nothing: the session's shared search budget was already used up before my first query. All research was done by fetching pages whose addresses I knew or found through on-site search (PAXsims, CIMSEC). About 45 fetches; 30 returned usable text. The UK MOD handbook PDF was read as extracted text (section numbers given). **Not reached:** Perla's *The Art of Wargaming* and Sabin's *Simulating War* (no readable text; only abstracts and secondary citations), the Naval War College *War Gamers' Handbook* (digital-commons.usnwc.edu returned 403; the Perla–McGrady article PDF also 403), the CNA *Wargame Pathologies* report (domain blocked), Army TC 25-20 and FM 7-0 (dead links, archive not fetchable), Wouters 2013 and Sinha & Kapur 2021 (publisher pages would not load), Shute's stealth-assessment papers, Habgood's intrinsic-integration paper, any flight-simulation fidelity study, and anything on *Flashpoint Campaigns* in military education. Claims from those works are marked **[unverified]**. My own reasoning is marked **[inference]**.

---

## 0. Terms used in these notes

- **C5ISRT**: command, control, communications, computers, cyber, intelligence, surveillance, reconnaissance and targeting. The networked business of finding an enemy, deciding what to do, and passing the data to whoever shoots.
- **Kill chain**: the sequence of steps needed to destroy a target. A common US formula is find, fix, track, target, engage, assess (often abbreviated F2T2EA) **[unverified, general knowledge]**. A break in any link means no kill.
- **Custody**: keeping a target's position known well enough, continuously enough, that a weapon can be sent at it. A **stale track** is one whose last update is too old to trust.
- **EMCON (emission control)**: deliberately keeping radars and radios quiet so the enemy cannot detect you by listening.
- **Educational (or training) wargame**: a game whose purpose is to change the players (their skill, judgement, understanding). Contrast an **analytical wargame**, whose purpose is to produce information for decision makers ([UK MOD Handbook](https://assets.publishing.service.gov.uk/media/5a82e90d40f0b6230269d575/doctrine_uk_wargaming_handbook.pdf) §1.6, §1.11).
- **After-action review (AAR)**: a structured discussion after an event that compares what was intended with what happened, and why ([Wikipedia: After-action review](https://en.wikipedia.org/wiki/After-action_review)).
- **PME**: professional military education (staff colleges, war colleges, officer schools).
- **Negative learning**: learning something false from a game, such as a wrong cause-and-effect relationship ([Wong et al.](https://warontherocks.com/2021/02/is-the-department-of-defense-making-enough-progress-in-wargaming/)).

---

## 1. Do games teach at all? What the evidence says

**The best broad evidence is positive but conditional.** Clark, Tanner-Smith and Killingsworth (2016), a meta-analysis of 69 study samples in *Review of Educational Research*, found ([PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC4748544/)):
- Games beat non-game teaching by a small-to-moderate amount (standardised effect g = 0.33).
- **Multiple sessions mattered**: g = 0.44 across several sessions; a single session showed no reliable effect (g = 0.08). Total minutes of play did not predict learning. Spacing did.
- **Better design mattered as much as the medium**: enhanced versions of a game beat standard versions by g = 0.34; **enhanced scaffolding** (support built into the game) gave g = 0.41.
- **Schematic visuals beat realistic ones** (g = 0.48 against roughly zero), though the gap shrank after controls.
- **More story and context was associated with smaller gains.** Thin or no narrative did better than medium narrative.
- Caveats from the authors: many moderator tests were underpowered; quasi-experiments showed bigger effects than randomised trials.

**Implications for MERIDIAN [inference]:** The 3-D ship view is not where learning happens; the plot (the 2-D tactical map) is. Design the teaching around repeated short sorties, not one long one. Do not invest in narrative cut-scenes for teaching value.

**Wouters et al. (2013)** is the other standard meta-analysis; it reportedly found serious games better for learning and retention but not for motivation, and better with multiple sessions and supplementary instruction **[unverified: publisher page did not load]**.

**Medicine is the best-studied neighbour.** A 2014 meta-analysis (Cheng et al.) found simulation plus debriefing beat no intervention on nearly all outcomes, with small gains over other instruction ([Wikipedia: Medical simulation](https://en.wikipedia.org/wiki/Medical_simulation)). Quantitative evidence specifically on debriefing quality is still described as limited (same page).

**Evidence on military educational wargaming is mostly anecdotal.** A Marine Corps author concedes it cannot be said with certainty that educational wargaming works; the support is anecdotes and argument ([O'Connell, The Maneuverist](https://www.themaneuverist.org/post/progress-and-perils-educational-wargaming-in-the-us-marine-corps-by-damien-o-connell)). Wong and co-authors note the Department of Defense lacks empirical research on whether wargaming improves learning ([War on the Rocks 2021](https://warontherocks.com/2021/02/is-the-department-of-defense-making-enough-progress-in-wargaming/)). **[inference]** MERIDIAN can contribute here: if it logs process measures (section 8), it can show learning across sorties.

---

## 2. What the practitioners say a teaching wargame needs

### 2.1 Point the game at one purpose
- Francis McHugh (Naval War College, *Fundamentals of War Gaming*, 3rd ed. 1966, p. 9) advised choosing either decision-making *experience* (training) or decision-making *information* (analysis) as the primary aim; quoted in the [UK MOD Handbook](https://assets.publishing.service.gov.uk/media/5a82e90d40f0b6230269d575/doctrine_uk_wargaming_handbook.pdf) §1.12 and §4.3.
- The UK handbook's design steps for a training game start with: specify the aim and training objectives; identify who is being trained and **what decisions they will be expected to make**; determine the desired effects on the players; then choose setting, scenario and the information players need to make those decisions (Figure 4.2, §4.3).
- Choose the learning objectives first, then find or build a game to serve them; do not wedge a game in for fashion ([PAXsims 2024](https://paxsims.wordpress.com/2024/10/04/how-to-integrate-wargaming-into-professional-military-education/)).
- Keep educational gaming distinct from analytical gaming ([CIMSEC 2024](https://cimsec.org/wargaming-the-future-educating-the-fleet-in-multi-dimensional-warfare/)).

### 2.2 Decisions must drive the story, and consequences must land
- Perla and McGrady call games "story-living" experiences that affect players more deeply than reading or watching; the UK handbook quotes this and adds that the benefit is maximised when **the narrative is driven by player decisions and players face the consequences**. It warns against excessively predetermined events in training games (§2.2, §2.8). The original article ([NWC Review 2011](https://digital-commons.usnwc.edu/nwc-review/vol64/iss3/8/)) could not be read in full (PDF 403).
- In a UK divisional exercise, facing consequences at tactical, operational and strategic levels was reported as "a particularly powerful learning mechanism" (UK Handbook, case study near §4).
- Perla (1990) defines a real wargame as needing human players whose decisions affect, and are affected by, the flow of events ([Wikipedia: Military wargaming](https://en.wikipedia.org/wiki/Military_wargaming)).

### 2.3 The opponent must be able to win
- Rielage ("An open letter to the US Navy from Red", *Proceedings* 2017): exercises are over-scripted; the opposing force is "white-carded" away to save the schedule; killed Blue units are regenerated, which teaches little; debriefs are rushed and reports arrive months later. Recommendations: fewer, essential events; make Red a real test; treat Red wins as learning; require an **immediate critique of every loss**; units should fight hurt ([PAXsims summary](https://paxsims.wordpress.com/2017/06/13/rielage-an-open-letter-to-the-us-navy-from-red/)). His phrase, as excerpted by PAXsims: consequence-free fatal damage creates negative learning ([PAXsims search excerpt](https://paxsims.wordpress.com/?s=negative+learning)).
- Without adjudication against a thinking adversary, players are planning, not wargaming ([Wong et al.](https://warontherocks.com/2021/02/is-the-department-of-defense-making-enough-progress-in-wargaming/)).
- The UK handbook lists exposure to adaptive, thinking adversaries among wargaming's core benefits (§1.15).

### 2.4 Transparency of the model
- Adjudication should be clear and open to scrutiny so participants understand the dynamics; "equally important in training and analytical games" (UK Handbook §2.16).
- Wargames are qualitative and **not predictive**; a single run risks false lessons; they show what is plausible, not what is probable (§1.18–1.19).
- Military models keep errors because data are classified, feedback is limited and player bases are small ([Wikipedia: Wargame](https://en.wikipedia.org/wiki/Wargame)). **[inference]** MERIDIAN's sourced open database with confidence ranges is an advantage here: show the player the number and its uncertainty when they ask "why did that happen?".

### 2.5 Cheap, frequent, small
- The UK handbook, citing US experience: most wargames should be cheap, frequent and small; one-off box-ticking games fail to build learning (§2.14). Lessons identified only become lessons learned when applied in the next iteration (§4.16).
- Bae cites Perla's "cycle of learning": coursework, repeated games and fleet experience reinforce one another ([War on the Rocks 2023](https://warontherocks.com/2023/07/put-educational-wargaming-in-the-hands-of-the-warfighter/)).
- Short "microgames" (10–20 minutes) allowed several rounds per session with officer candidates ([CIMSEC 2025](https://cimsec.org/wargaming-the-future-a-year-in-review-of-wargaming-at-usc/)).
- A Marine battalion's one-hour tactical decision game tournament (whiteboard, 32 teams) was popular; a platoon leader with 30 minutes should use a short decision game, not a long wargame ([O'Connell](https://www.themaneuverist.org/post/progress-and-perils-educational-wargaming-in-the-us-marine-corps-by-damien-o-connell)).

### 2.6 Fun is allowed, and it is functional
- The UK MOD handbook says explicitly that wargames should, where appropriate, be fun; fun is a primary factor in engagement, and engagement leads to better internalisation of lessons (§2.11).
- Officer candidates needed to know *why* they were playing, to see personal progress, and to have fun; attendance rose when they recognised platforms they would later operate ([CIMSEC 2025](https://cimsec.org/wargaming-the-future-a-year-in-review-of-wargaming-at-usc/)).

### 2.7 What practitioners say about specific games
- **Littoral Commander: Indo-Pacific** (Sebastian Bae): used at Marine Corps Expeditionary Warfare School, enlisted courses and tactical units; three years to design and playtest ([War on the Rocks 2023](https://warontherocks.com/2023/07/put-educational-wargaming-in-the-hands-of-the-warfighter/)). Drawbacks seen by one instructor: steep learning curve, 30–60 minutes of setup; fixed by pre-setting the board and pre-assigning cards ([CIMSEC 2025](https://cimsec.org/wargaming-the-future-a-year-in-review-of-wargaming-at-usc/)). Takes one to four hours even with experienced players ([O'Connell](https://www.themaneuverist.org/post/progress-and-perils-educational-wargaming-in-the-us-marine-corps-by-damien-o-connell)).
- **Command: Modern Operations / Professional Edition**: publisher claims use by all four US services, UK MOD and Dstl, the Royal Australian Air Force and defence firms for training and analysis ([Matrix Pro Sims](https://www.matrixprosims.com/game/command-professional-edition)); the Naval Postgraduate School tested it among other tools and found that buying one do-everything wargaming platform is usually ill-advised; tools should be "fit for purpose" ([CIMSEC 2025](https://cimsec.org/every-commander-a-wargamer-reforming-wargaming-education-for-the-fleet/)). A fleet-education author judged it too complex to learn quickly; a commenter disagreed ([CIMSEC 2024](https://cimsec.org/wargaming-the-future-educating-the-fleet-in-multi-dimensional-warfare/)).
- **Harpoon**: drew a grassroots following in the Cold War Navy, alongside the Navy's SEATAG ([Bae, War on the Rocks 2023](https://warontherocks.com/2023/07/put-educational-wargaming-in-the-hands-of-the-warfighter/)). Its use in Naval War College courses is **[unverified]**.
- **Flashpoint Campaigns** in Marine or Army education: **[unverified]**; not found on any page read.
- **Close Combat**: the Marine Corps Association supplied 108 licences of *Close Combat: Modern Warfare*; an officer credited *Close Combat: Marine* with preparing him for combat ([O'Connell](https://www.themaneuverist.org/post/progress-and-perils-educational-wargaming-in-the-us-marine-corps-by-damien-o-connell)).
- **Chinese games** *Mozi* and *Glorious Mission* are used for PLA education and national competitions ([CIMSEC 2024](https://cimsec.org/wargaming-the-future-educating-the-fleet-in-multi-dimensional-warfare/)).
- Digital versus tabletop: digital play finished in about half the time because the computer enforces rules; tabletop gave more buy-in and attentive observers ([CIMSEC 2025](https://cimsec.org/wargaming-the-future-a-year-in-review-of-wargaming-at-usc/)).
- Design wishes from a fleet educator: minimal initial learning curve that deepens; enough variety to replay; adjustable variables to tune complexity; competition; modifying an existing simulator rather than building from scratch ([CIMSEC 2024](https://cimsec.org/wargaming-the-future-educating-the-fleet-in-multi-dimensional-warfare/)).

### 2.8 Warnings from practitioners about what goes wrong in programmes
- Over-expansion killed the Marine TACWAR games: rule expansions made them too burdensome to play ([Bae](https://warontherocks.com/2023/07/put-educational-wargaming-in-the-hands-of-the-warfighter/)).
- Most decisions in a game get no reflection; debriefs focus on a few "key" decisions; fatigue and lack of facilitators make it worse. Quality practice needs recorded performance, expert feedback and deliberate work on weaknesses ([O'Connell](https://www.themaneuverist.org/post/progress-and-perils-educational-wargaming-in-the-us-marine-corps-by-damien-o-connell)).
- A strong instructor can rescue a weak game; a strong game cannot rescue a weak instructor; instructors should be ready to override simulation results to protect learning ([PAXsims 2024](https://paxsims.wordpress.com/2024/10/04/how-to-integrate-wargaming-into-professional-military-education/)). **[inference]** A solo computer game has no instructor, so the debrief system must carry the facilitator's job.
- Without mentoring, players may learn wrong lessons ([CIMSEC 2024](https://cimsec.org/wargaming-the-future-educating-the-fleet-in-multi-dimensional-warfare/)).

---

## 3. Learning science that applies directly

### 3.1 Write objectives a game can test
- Mager's instructional objective has three parts: **performance** (what the learner does), **condition** (under what circumstances and with what help), **criterion** (how well) ([Wikipedia: Robert F. Mager](https://en.wikipedia.org/wiki/Robert_F._Mager)). Verbs like "understand" fail the performance test because nothing observable happens **[inference; the page does not discuss this verb]**.
- **Constructive alignment** (Biggs): learning activities and assessment are both derived from the intended outcomes ([Wikipedia](https://en.wikipedia.org/wiki/Constructive_alignment)). For a game: the mission, the scoring and the debrief must all point at the same objective.
- Examples for MERIDIAN **[inference]**:
  - Bad: "Understand the importance of track quality."
  - Good: "Given a surface contact held only by a single passive bearing, the player obtains a second bearing or an active fix before releasing an anti-ship missile, in at least 4 of 5 engagements."
  - Good: "With the enemy's maritime patrol aircraft within ESM detection range of the group, the player keeps the group's search radars silent until the planned strike launch time."
  - Good: "Given three shooters with different reaction times, the player schedules launches so that the salvo arrives within a 60-second window."
  - Good: "After a strike, the player tasks a sensor to assess battle damage before re-engaging the same target."

### 3.2 One idea at a time: cognitive load
- Working memory is severely limited. **Intrinsic load** is the difficulty of the topic itself; **extraneous load** comes from presentation and is under the designer's control. Complex skills can be broken into sub-skills taught separately ([Wikipedia: Cognitive load](https://en.wikipedia.org/wiki/Cognitive_load)).
- Related effects: **split attention** (forcing learners to combine separated sources adds load; integrate labels into the diagram); **modality** (spread information across sight and sound) (same page).
- Novices and children carry more load for the same task (same page).
- **[inference]** A kill chain has at least six steps, each with its own sensor and timing logic. Teaching all of them at once in a full scenario is the overload case. Teach each link in isolation, then join them.

### 3.3 Worked examples, fading, and the expertise reversal effect
- Novices learn more from studying worked examples than from solving problems; experienced learners learn more from solving problems ([Expertise reversal effect](https://en.wikipedia.org/wiki/Expertise_reversal_effect); [Worked-example effect](https://en.wikipedia.org/wiki/Worked-example_effect)).
- **Fading**: remove worked steps one at a time as the learner improves; **adaptive fading**, tied to each learner's demonstrated performance, beats a fixed schedule (Salden et al. 2008, cited on the expertise reversal page).
- **Completion problems**: a half-worked problem the learner finishes can work as well as a fully worked one (Paas 1992, [Worked-example effect](https://en.wikipedia.org/wiki/Worked-example_effect)).
- Guidance that helps novices becomes redundant for experts and adds load ([Expertise reversal](https://en.wikipedia.org/wiki/Expertise_reversal_effect)).
- **[inference]** Game form: (1) watch a replay of an AI commander executing a correct targeting cycle with narration; (2) the same scenario with the last step left to the player; (3) the scenario with only the first step done; (4) the full problem. Hide hints automatically for players who have passed a skill check, and let experts switch them off.

### 3.4 Scaffolding
- Scaffolding is support tailored to the learner and withdrawn as they improve; it keeps the learner working just beyond what they can do alone (the zone of proximal development) ([Wikipedia: Instructional scaffolding](https://en.wikipedia.org/wiki/Instructional_scaffolding)).
- Hard (planned in advance for known difficulties) versus soft (responsive in the moment) scaffolds; technical scaffolds include tutorials and prompts (same page).
- Poorly targeted guidance can overload; without scaffolding, learners in computer environments showed weaker self-regulation and understanding (same page).

### 3.5 Productive failure: struggle first, explain after
- Kapur's design: learners first attempt complex, novel problems and generate their own methods, often failing; then instruction **consolidates** their attempts into the canonical method, explicitly comparing failed approaches with the correct one ([manukapur.com](https://www.manukapur.com/productive-failure/)).
- Design principles: problems that challenge without frustrating and allow multiple approaches; chances to explain; comparison of failed methods with the canonical one (same page).
- The failure is only productive if the consolidation phase follows (same page). A 2021 meta-analysis (Sinha & Kapur) reportedly found problem-solving-before-instruction outperformed instruction-first, especially when faithfully designed **[unverified: page 403]**.
- **Tension with worked examples [inference]**: the two are reconciled by audience and by stage. Productive failure suits a learner with enough prior knowledge to generate attempts; worked examples suit a true novice. A game can offer both: a short "try it" sortie before the explanation, then a worked replay.
- Bae, quoting Dörner, says failure in a wargame is not final but a chance to learn ([War on the Rocks 2023](https://warontherocks.com/2023/07/put-educational-wargaming-in-the-hands-of-the-warfighter/)). The UK handbook calls training wargames "safe-to-fail" environments (§1.11a).

### 3.6 Feedback: immediate and delayed
- Immediate feedback supports faster problem-solving; delayed feedback is linked to better long-term retention and transfer ([Instructional scaffolding](https://en.wikipedia.org/wiki/Instructional_scaffolding)). Delayed feedback can help provided it is guaranteed to arrive ([Desirable difficulty](https://en.wikipedia.org/wiki/Desirable_difficulty)).
- Flow requires clear goals, immediate feedback and a balance of challenge and skill ([Wikipedia: Flow](https://en.wikipedia.org/wiki/Flow_(psychology))).
- Feedback can harm performance in a sizeable minority of cases when it is aimed at the person rather than the task (Kluger & DeNisi 1996) **[unverified]**.
- **[inference]** Two channels: in-play feedback that is *diegetic* (the track ellipse grows, the seeker basket shows the target outside it) and does not lecture; and delayed, explanatory feedback in the debrief.

### 3.7 The after-action review is where most learning happens
- The AAR starts by comparing intended and actual outcomes, identifies what to sustain and improve, and applies changes in the next iteration; blame is antithetical to its purpose; it was developed by the US Army ([Wikipedia: After-action review](https://en.wikipedia.org/wiki/After-action_review)). The Army's leader's guide is TC 25-20 (same page; the document itself could not be reached). The four standard questions (what was supposed to happen, what happened, why the difference, what to do next time) are **[unverified from the source document]**; the debriefing page lists a closely similar set ([Wikipedia: Debriefing](https://en.wikipedia.org/wiki/Debriefing)).
- A 2013 meta-analysis (Tannenbaum & Cerasoli; 46 samples, 2,136 people) found debriefs improved performance by about 25% on average; debriefs are most effective when interactive and when based on predefined performance measures ([Wikipedia: Debriefing](https://en.wikipedia.org/wiki/Debriefing)).
- Medical simulation debriefs typically run description, analysis, application ([Medical simulation](https://en.wikipedia.org/wiki/Medical_simulation)).
- The UK handbook requires an analysis plan for training games as well as analytical ones, and says post-game analysis is only possible if enough data were captured in play (§2.17, §4 design steps).
- The debrief should separate the game's design from the results of the player's choices, and manage the disappointment of losing ([PAXsims 2024](https://paxsims.wordpress.com/2024/10/04/how-to-integrate-wargaming-into-professional-military-education/)).

### 3.8 Spacing, variation, retrieval
- Spaced practice beats massed practice; Cepeda et al. found spacing better in 259 of 271 comparisons; mixed problem sets beat blocked sets because the learner must work out which method applies ([Wikipedia: Spacing effect](https://en.wikipedia.org/wiki/Spacing_effect)).
- Retrieval (being tested) strengthens memory more than restudying; effortful but successful retrieval is best; feedback afterwards is needed ([Wikipedia: Testing effect](https://en.wikipedia.org/wiki/Testing_effect)).
- Desirable difficulties produce worse short-term performance but better long-term learning; easy practice is often mistaken for learning ([Desirable difficulty](https://en.wikipedia.org/wiki/Desirable_difficulty)).
- **[inference]** Bring back an earlier skill inside a later scenario without announcing it (for example, a stale-track trap in the campaign's fourth sortie). Randomise which link of the chain breaks so the player must diagnose it.

### 3.9 Deliberate practice
- Ericsson's criteria: a well-defined goal, immediate feedback, repeatable tasks, increasing difficulty, ideally designed by a teacher ([Wikipedia: Practice](https://en.wikipedia.org/wiki/Practice_(learning_method))).
- Caveat: Macnamara et al. (2014) found deliberate practice explained 26% of performance variance in games, 4% in education and under 1% in professions; important but less than claimed (same page).

### 3.10 Transfer
- Near transfer (similar situation) is easier than far transfer (very different situation). Abstraction, varied practice and reflection on one's own thinking help ([Wikipedia: Transfer of learning](https://en.wikipedia.org/wiki/Transfer_of_learning)).
- Perkins and Salomon: **hugging** (make practice resemble the target situation, as simulations do) and **bridging** (explicitly connect the lesson to other situations, as through analogy) (same page).
- Practice across several contexts and examples showing both correct and incorrect behaviour aid transfer ([Wikipedia: Transfer of training](https://en.wikipedia.org/wiki/Transfer_of_training)).
- **[inference]** Bridging matters most for a civilian audience: after each lesson, state the general principle ("you cannot shoot what you cannot hold") and point to a real historical case.

---

## 4. How a game teaches the wrong thing

| Failure | What it looks like | Source |
|---|---|---|
| Negative learning from the model | Players absorb false cause and effect; games reinforce consensus assumptions and repeatedly discount logistics and allies | [Wong et al.](https://warontherocks.com/2021/02/is-the-department-of-defense-making-enough-progress-in-wargaming/) |
| Consequence-free death | Regenerated units; players learn losses do not matter | [Rielage](https://paxsims.wordpress.com/2017/06/13/rielage-an-open-letter-to-the-us-navy-from-red/) |
| Scripted or constrained opponent | Red removed to keep the schedule; Millennium Challenge 2002 | same; [Military wargaming](https://en.wikipedia.org/wiki/Military_wargaming) |
| Gaming the model | A measure that becomes a target stops measuring ([Goodhart's law](https://en.wikipedia.org/wiki/Goodhart%27s_law)); e.g. a score for "tracks held" rewards spamming sensors | [inference] |
| False precision | Treating a single run's numbers as truth; wargames are qualitative and not predictive | UK Handbook §1.18–1.19 |
| Outcome bias in the debrief | Judging a decision by its result; identical decisions rated worse when the outcome was bad | [Outcome bias](https://en.wikipedia.org/wiki/Outcome_bias) |
| Hindsight in the debrief | Errors look more preventable after the fact; reduce by reconstructing what was known at the time and considering alternatives | [Hindsight bias](https://en.wikipedia.org/wiki/Hindsight_bias) |
| Cognitive overload | Too many new elements at once; split attention across panels | [Cognitive load](https://en.wikipedia.org/wiki/Cognitive_load) |
| Realism and story as distraction | Realistic visuals and heavier narrative associated with smaller learning gains | [Clark et al. 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC4748544/) |
| Poor facilitation | Students draw wrong conclusions and come to dislike wargaming | [PAXsims 2024](https://paxsims.wordpress.com/2024/10/04/how-to-integrate-wargaming-into-professional-military-education/) |
| Bloat | Rule expansions make the game unplayable (TACWAR) | [Bae](https://warontherocks.com/2023/07/put-educational-wargaming-in-the-hands-of-the-warfighter/) |
| Single play | No reliable learning from one session | [Clark et al. 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC4748544/) |

**Specific negative-learning risks for a kill-chain game [inference]:**
- If the sensor model is generous, players learn that targeting is easy. The central lesson (finding and holding the target is the hard part) is lost.
- If long-range missiles almost always hit, players learn that range wins. Show seeker footprint, track age and defender saturation in every engagement result.
- If the communications links never fail, players never learn that C5ISRT is a network that can be cut. Model link loss and jamming as the enemy's main weapon against the chain.
- If the enemy always behaves the same way, players learn a script, not judgement. Vary Red's doctrine.
- Mark simplifications on screen ("this model ignores X") so players know where the model stops. The UK handbook's call for transparent adjudication supports this (§2.16).

---

## 5. Fidelity versus training value

- Clark et al. found **schematic** game visuals associated with more learning than realistic ones ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4748544/)).
- In flight simulation, six-axis motion was long assumed to improve training, but recent studies report vibration or dynamic seats can be about as effective as large motion platforms; skill transfer from simulator to aircraft is hard to measure and often rests on pilots' opinions ([Wikipedia: Flight simulator](https://en.wikipedia.org/wiki/Flight_simulator)).
- Regulators tie the highest-fidelity full flight simulators (Level D) to "zero flight time" type conversion, implying high physical fidelity is valued for procedural skill in a specific aircraft ([Wikipedia: Full flight simulator](https://en.wikipedia.org/wiki/Full_flight_simulator)). That page gives no evidence on cost-effectiveness.
- The training-design literature distinguishes **physical fidelity** (looks and feels real) from **functional or cognitive fidelity** (the decisions and information flows are real) and holds that learning value rises with fidelity only up to a point for novices, beyond which added detail hurts (the Alessi "fidelity curve"; Hays & Singer 1989) **[unverified: could not reach a source]**.
- Wargame designers balance realism, playability and fun; manual professional games keep models simple because officers have little wargaming experience ([Wikipedia: Wargame](https://en.wikipedia.org/wiki/Wargame)).
- The Halsey Alfa author argues unclassified games lack fidelity to assess real outcomes ([CIMSEC](https://cimsec.org/building-warfighting-competence-the-halsey-alfa-wargaming-experience/)). **[inference]** That is a claim about *analysis*. For *education*, functional fidelity of the decision (what you knew, what you could do, how long it took) matters far more than exact performance numbers.
- **[inference] Rule for MERIDIAN:** be faithful in *structure* (the steps of the chain, who can see what, latency, the fact that tracks age) and honest about *uncertainty* in numbers (show ranges). Do not chase precision in numbers that the open record cannot support.

---

## 6. Assessing judgement rather than outcome

### 6.1 Why process, not score
- Outcomes depend on chance; good decisions can end badly ([Outcome bias](https://en.wikipedia.org/wiki/Outcome_bias)). Basketball coaches changed strategy more after losses even when the loss was outside their control (same page).
- Rielage warns against judging proficiency by exchange ratios from regenerated forces ([PAXsims](https://paxsims.wordpress.com/2017/06/13/rielage-an-open-letter-to-the-us-navy-from-red/)).
- Kuehn (Marine Corps University): traditional measures fit wargames badly; assessment must be "baked in" to design and facilitation from the start; games can assess decision quality as well as skills ([PAXsims](https://paxsims.wordpress.com/2022/03/25/kwn-kuehn-on-wargame-assessment-april-13/)).

### 6.2 Stealth assessment and evidence-centred design
- Evidence-centred design (Mislevy) is a framework for building assessments by layers from domain analysis to administration ([Wikipedia](https://en.wikipedia.org/wiki/Evidence-centered_design)). Its three core models (competency: what we want to know about the learner; evidence: which observable behaviours tell us; task: which situations elicit them) are **[unverified, general knowledge]**.
- Valerie Shute's "stealth assessment" embeds such evidence-gathering invisibly in gameplay so the player is assessed without being interrupted (her site mentions immersive games with stealth assessment: [myweb.fsu.edu/vshute](https://myweb.fsu.edu/vshute/)); details of her method **[unverified]**.

### 6.3 Process measures a kill-chain game can log silently [inference]
Each measure is tied to the player's knowledge *at the time*, not ground truth.

| Kill-chain link | Observable behaviour (logged) | What it shows |
|---|---|---|
| Find | Time from first ESM intercept to a localising sensor being tasked | Uses cheap passive cues to cue active search |
| Fix | Weapon released on a bearing-only or single-sensor track | Shoots before the target is fixed |
| Track | Fraction of engagement window the target was held above the fire-control quality threshold | Custody |
| Target | Shots at a track older than the weapon's seeker can tolerate at arrival ("stale-track shot") | Understands track age versus flight time |
| Target | Shots at unidentified contacts with neutrals nearby | Identification discipline |
| Engage | Spread of arrival times across a salvo; salvo size versus estimated defences | Coordinated, saturating fires |
| Assess | Was damage assessed before re-attack or before declaring success | Closes the loop |
| C2/comms | Emitted (radar, datalink) while a known enemy receiver was in range and no shot was imminent | EMCON discipline |
| C2/comms | Reaction when a link or sensor was cut: re-tasked another, or waited | Resilience of the chain |
| Command | Decisions taken within the signal's deadline; magazine expended versus remaining threat | Tempo and economy of fires |

- Report these as a **profile**, not a single number, to avoid Goodhart effects ([Goodhart's law](https://en.wikipedia.org/wiki/Goodhart%27s_law)).
- In the debrief, show each decision **with the plot as the player saw it at that moment** (the track picture, not the truth), then reveal truth. This is the hindsight-bias counter: reconstruct what was knowable, then consider alternatives ([Hindsight bias](https://en.wikipedia.org/wiki/Hindsight_bias)).
- Separate "good decision, bad luck" from "bad decision, good luck" explicitly. Re-running the same decision with several random seeds would show the player the spread of outcomes **[inference]**; MERIDIAN already has seeded sorties (per `docs/SIMULATOR-RESEARCH.md`).

---

## 7. Audience and difficulty

| Audience | Prior knowledge | What they need | Source basis |
|---|---|---|---|
| Curious civilian | None; no acronyms | Worked examples, one concept per sortie, plain-language glossary on hover, short sessions, bridging to real events | Expertise reversal; cognitive load; Clark 2016 |
| Cadet / officer candidate | Some platform knowledge, little tactics | Recognisable real platforms (raises engagement), crawl-walk-run ladder, competition | [CIMSEC 2025](https://cimsec.org/wargaming-the-future-a-year-in-review-of-wargaming-at-usc/) |
| Staff officer | Doctrine and terms known | Hints off, open problems, adaptive adversary, transparent model data, exportable after-action data for a seminar | Expertise reversal; UK Handbook §2.16–2.17 |

- New students often lack knowledge of domain integration and of competitor systems (from entry-exam data at a Naval War College programme) ([CIMSEC](https://cimsec.org/building-warfighting-competence-the-halsey-alfa-wargaming-experience/)).
- Competition and standard games across programmes sustain engagement ([CIMSEC 2024](https://cimsec.org/wargaming-the-future-educating-the-fleet-in-multi-dimensional-warfare/)).
- Do not condescend to players of simple games; the "nerd" image deters combat-arms officers ([O'Connell](https://www.themaneuverist.org/post/progress-and-perils-educational-wargaming-in-the-us-marine-corps-by-damien-o-connell)).
- **[inference]** Place players by a short diagnostic sortie rather than by a self-chosen label, then fade support adaptively (Salden et al. via [Expertise reversal](https://en.wikipedia.org/wiki/Expertise_reversal_effect)).

### Accessibility
From the [Game Accessibility Guidelines](https://gameaccessibilityguidelines.com/full-list/) (basic level):
- Never carry essential information by colour alone (critical for hostile/neutral/friendly symbols and track quality).
- High contrast and readable default font size; simple text formatting.
- Adjustable game speed (MERIDIAN already pauses for decisions, per `docs/SIMULATOR-RESEARCH.md`).
- Remappable and simple controls; large, well-spaced interactive elements.
- Subtitles for all important speech; a wide choice of difficulty levels; settings remembered.
- **[inference]** Real-time pressure is a teaching variable (decision tempo), so offer it as a setting, and teach first with time stopped.

---

## 8. Keeping it fun without lying

- Sid Meier emphasised the fun parts of a simulation and threw out the rest; he tuned games by playing them repeatedly until fun ([Wikipedia: Sid Meier](https://en.wikipedia.org/wiki/Sid_Meier)). **[inference]** For an educational game the rule becomes: throw out the parts that are neither fun nor the lesson.
- Gee's principles from good commercial games: problems ordered to keep learners at the edge of their ability; information given just when needed; skills practised as strategies; "fish tanks" (simplified versions of the full system) and "sandboxes" (safe versions) ([Wikipedia: James Paul Gee](https://en.wikipedia.org/wiki/James_Paul_Gee)).
- Flow: clear goals, immediate feedback, challenge matched to skill ([Flow](https://en.wikipedia.org/wiki/Flow_(psychology))).
- Self-determination theory's needs, autonomy, competence and relatedness, support motivation ([Wikipedia](https://en.wikipedia.org/wiki/Self-determination_theory)); their application to games (Ryan, Rigby & Przybylski 2006) **[unverified]**.
- "Chocolate-covered broccoli" (learning bolted onto an unrelated game) is the standard failure; Habgood's "intrinsic integration" argues the learning content should be the core mechanic **[unverified: paper not reachable]**. MERIDIAN's advantage **[inference]**: the kill chain *is* the core mechanic, so no bolt-on is needed.
- Fun elements that are also honest **[inference]**:
  - **Agency**: real choices with trade-offs (shoot now on a weak track, or wait and risk losing it).
  - **Readable consequences**: show causally why a missile missed (seeker basket, track age), immediately and on the plot.
  - **Short loops**: 5–15 minute drills, like the 10–20 minute microgames that worked with cadets ([CIMSEC 2025](https://cimsec.org/wargaming-the-future-a-year-in-review-of-wargaming-at-usc/)).
  - **Mastery**: visible progress across a ladder of drills; badges tied to process measures, not kills.
  - **Surprise**: a Red commander that can win and varies its plan; injected link failures.
  - **Stakes**: losses that persist across a short campaign (Rielage: fight hurt).

---

## 9. Checklist: design rules for an educational kill-chain game

1. **Choose the purpose: this is a training game, not an analysis tool.** Every feature must serve a stated learning objective. ([McHugh via UK Handbook §1.12, §4.3](https://assets.publishing.service.gov.uk/media/5a82e90d40f0b6230269d575/doctrine_uk_wargaming_handbook.pdf))
2. **Write each objective as performance, condition and criterion.** No "understands". ([Mager](https://en.wikipedia.org/wiki/Robert_F._Mager))
3. **Align mission, scoring and debrief to the same objective.** ([Constructive alignment](https://en.wikipedia.org/wiki/Constructive_alignment))
4. **Teach one link of the chain per drill, then join them.** ([Cognitive load](https://en.wikipedia.org/wiki/Cognitive_load))
5. **Start novices with worked examples and completion problems; fade support adaptively; let experts switch it off.** ([Expertise reversal](https://en.wikipedia.org/wiki/Expertise_reversal_effect); [Worked-example effect](https://en.wikipedia.org/wiki/Worked-example_effect))
6. **For players with some knowledge, let them attempt the problem first, then consolidate with a comparison of their attempt and the right method.** ([Kapur](https://www.manukapur.com/productive-failure/))
7. **Give immediate feedback on the plot during play, and explanatory feedback after it.** ([Scaffolding](https://en.wikipedia.org/wiki/Instructional_scaffolding); [Flow](https://en.wikipedia.org/wiki/Flow_(psychology)))
8. **Make the debrief compulsory, short and structured: intended, happened, why, next time.** No blame. ([After-action review](https://en.wikipedia.org/wiki/After-action_review); [Debriefing](https://en.wikipedia.org/wiki/Debriefing); [PAXsims 2024](https://paxsims.wordpress.com/2024/10/04/how-to-integrate-wargaming-into-professional-military-education/))
9. **Replay each key decision with the picture the player had at the time before revealing truth.** ([Hindsight bias](https://en.wikipedia.org/wiki/Hindsight_bias))
10. **Grade decisions, not outcomes; show the spread of outcomes the same decision could have produced.** ([Outcome bias](https://en.wikipedia.org/wiki/Outcome_bias))
11. **Log process measures silently and report a profile, never a single score.** ([Kuehn via PAXsims](https://paxsims.wordpress.com/2022/03/25/kwn-kuehn-on-wargame-assessment-april-13/); [Goodhart's law](https://en.wikipedia.org/wiki/Goodhart%27s_law))
12. **Design for many short sessions, spaced, with earlier skills returning unannounced.** ([Clark et al. 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC4748544/); [Spacing effect](https://en.wikipedia.org/wiki/Spacing_effect); [Testing effect](https://en.wikipedia.org/wiki/Testing_effect))
13. **Vary scenarios and randomise which link fails, so players diagnose rather than memorise.** ([Transfer of learning](https://en.wikipedia.org/wiki/Transfer_of_learning); [Spacing effect](https://en.wikipedia.org/wiki/Spacing_effect))
14. **Give Red a real chance to win and let it adapt.** ([Rielage via PAXsims](https://paxsims.wordpress.com/2017/06/13/rielage-an-open-letter-to-the-us-navy-from-red/); [Wong et al.](https://warontherocks.com/2021/02/is-the-department-of-defense-making-enough-progress-in-wargaming/))
15. **Make losses stick; never regenerate a sunk ship inside a campaign.** ([Rielage](https://paxsims.wordpress.com/2017/06/13/rielage-an-open-letter-to-the-us-navy-from-red/))
16. **Make the model transparent: show why each result happened, with the source and uncertainty of each number; label simplifications.** ([UK Handbook §2.16, §1.18–1.19](https://assets.publishing.service.gov.uk/media/5a82e90d40f0b6230269d575/doctrine_uk_wargaming_handbook.pdf))
17. **Prefer schematic clarity to visual realism and thin story to heavy narrative in teaching modes.** ([Clark et al. 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC4748544/))
18. **Bridge every lesson to the general principle and a real case.** ([Transfer of learning](https://en.wikipedia.org/wiki/Transfer_of_learning))
19. **Keep it fun on purpose: agency, readable consequences, short loops, visible mastery, surprise.** ([UK Handbook §2.11](https://assets.publishing.service.gov.uk/media/5a82e90d40f0b6230269d575/doctrine_uk_wargaming_handbook.pdf); [CIMSEC 2025](https://cimsec.org/wargaming-the-future-a-year-in-review-of-wargaming-at-usc/); [Gee](https://en.wikipedia.org/wiki/James_Paul_Gee))
20. **Resist bloat; meet basic accessibility guidelines (no colour-only meaning, adjustable speed, readable text).** ([Bae](https://warontherocks.com/2023/07/put-educational-wargaming-in-the-hands-of-the-warfighter/); [Game Accessibility Guidelines](https://gameaccessibilityguidelines.com/full-list/))

---

## Sources actually read

- UK MOD, *Wargaming Handbook* (2017), PDF text: https://assets.publishing.service.gov.uk/media/5a82e90d40f0b6230269d575/doctrine_uk_wargaming_handbook.pdf
- Clark, Tanner-Smith & Killingsworth (2016): https://pmc.ncbi.nlm.nih.gov/articles/PMC4748544/
- Wong et al., War on the Rocks (2021): https://warontherocks.com/2021/02/is-the-department-of-defense-making-enough-progress-in-wargaming/
- Bae, War on the Rocks (2023): https://warontherocks.com/2023/07/put-educational-wargaming-in-the-hands-of-the-warfighter/
- O'Connell, The Maneuverist: https://www.themaneuverist.org/post/progress-and-perils-educational-wargaming-in-the-us-marine-corps-by-damien-o-connell
- PAXsims: Rielage summary; PME integration (2024); Kuehn assessment talk; negative-learning search (URLs above)
- CIMSEC: USC year in review (2025); Every Commander a Wargamer (2025); Halsey Alfa (2025); Educating the fleet (2024)
- Perla & McGrady abstract page: https://digital-commons.usnwc.edu/nwc-review/vol64/iss3/8/
- Matrix Pro Sims, Command PE: https://www.matrixprosims.com/game/command-professional-edition
- Kapur: https://www.manukapur.com/productive-failure/
- Sabin abstract: https://kclpure.kcl.ac.uk/portal/en/publications/wargaming-in-higher-education-contributions-and-challenges
- Wikipedia orientation pages: Expertise reversal effect, Cognitive load, Worked-example effect, Instructional scaffolding, Desirable difficulty, Spacing effect, Testing effect, Practice (learning method), Transfer of learning, Transfer of training, After-action review, Debriefing, Medical simulation, Outcome bias, Hindsight bias, Goodhart's law, Robert F. Mager, Constructive alignment, Evidence-centered design, Flow, Self-determination theory, James Paul Gee, Sid Meier, Flight simulator, Full flight simulator, Wargame, Military wargaming, Harpoon (series), Simulation
- Game Accessibility Guidelines: https://gameaccessibilityguidelines.com/full-list/
