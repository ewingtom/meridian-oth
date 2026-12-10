# How over-the-horizon targeting and coordinated long-range fires work: notes for a teaching game

**Summary of the most important findings**
1. A detection becomes a target only once it has a fresh position, a course and speed, and a confident identity. In every open account the weak links are the age of the data and identification, not missile range ([CIMSEC, Mosier 2023](https://cimsec.org/?p=55926); [Erickson, Jamestown 2009](https://jamestown.org/?p=29746); [Hudson, Cropsey 2019](https://www.hudson.org/national-security-defense/if-you-can-t-see-em-you-can-t-shoot-em-improving-us-intelligence-surveillance-reconnaissance-and-targeting)).
2. The area of uncertainty grows roughly as (data age + flight time) × target speed. For a fast weapon the age of the data at launch matters most. For a 1,000-mile subsonic shot the flight itself matters most, so the missile needs a target update in flight or a seeker that can search a very large area.
3. A seeker locks onto whatever it finds in its search area. A stale position means the missile hits the wrong ship (a neutral, a decoy, a supply ship) or nothing at all. Atlantic Conveyor (1982) is the classic case ([naval-history.net](https://naval-history.net/F47-HMS_Coventry-MV_Atlantic_Conveyor_sunk.htm)).
4. Defences subtract from every salvo. Each salvo must therefore arrive together and be large enough. Hughes's salvo model shows that firing effectively first wins, that firing first depends on scouting, and that coordination is the single point of failure for a dispersed force ([Wikipedia](https://en.wikipedia.org/wiki/Salvo_combat_model); [CIMSEC, Cowden 2023](https://cimsec.org/distributed-maritime-operations-a-salvo-equation-analysis/)).
5. Missiles are finite and launch cells are reloaded in port, so every salvo is also a decision about the next fight. Damage assessment after a strike is slow and contested (the Moskva took days to confirm) ([CIMSEC, Filipoff Pt 4](https://cimsec.org/?p=56650); [Wikipedia, Moskva](https://en.wikipedia.org/wiki/Sinking_of_the_Moskva)).

**How this was done.** I ran about 20 web searches and fetched about 45 pages: CIMSEC, Jamestown, Wikipedia, the CNA case-study page, Global Fishing Watch, satelliteobservation.net, Hudson, the Naval Postgraduate School Network Optional Warfare page and naval-history.net. I could not reach these: usni.org and news.usni.org (403), the Wayback Machine (refused by this session's permission settings), navy.mil and the DOT&E report on the Over-the-Horizon Weapon System (403), nationalacademies.org (bot wall), the NPS Calhoun theses (empty pages), and the Erickson testimony to the US-China Economic and Security Review Commission (returned as unreadable PDF binary). I did not open PDF downloads. Claims taken only from a search-engine summary, without opening the page, are marked **[search summary]**.

Conventions: **[inference]** marks my own reasoning or arithmetic. **[unverified]** marks something from memory that I could not confirm on a page I read. "nm" means nautical miles and "kn" means knots (nautical miles per hour). 1 nm = 1.852 km.

---

## 1. Detection, track and targeting-quality track

**Definitions.**
- A *detection* (also called a *contact*) means a sensor noticed something at a moment in time.
- A *track* is a running estimate of where that something is and where it is going: position, course and speed, plus how uncertain each of those is.
- A *targeting-quality track* is a track that is fresh enough, accurate enough and confidently enough identified that a weapon fired at it will find the right ship.

**What the open literature says.**
- Mosier lists thirteen steps in the maritime kill chain: search, detect, locate, classify/identify, target (assign the mission), track, plan the mission, satisfy the rules of engagement, launch, provide target location updates, acquire the intended target, strike, and assess damage. He gives a notional target location error of "three square nautical miles at time of launch" against a 30-knot ship, and calls "the time from last sensing to receipt of the target location update" the key determinant ([CIMSEC 2023](https://cimsec.org/?p=55926)).
- Erickson describes the same chain from the Chinese side as detection, tracking, penetrating the defences, hitting a moving target and causing enough damage, and warns: "A single broken link would render an attack incomplete" ([Jamestown 2009](https://jamestown.org/?p=29746)).
- Cropsey argues the US fleet "lacks the ISR/T complex to identify and hit targets at those ranges in most over-the-horizon combat situations" ([Hudson 2019](https://www.hudson.org/national-security-defense/if-you-can-t-see-em-you-can-t-shoot-em-improving-us-intelligence-surveillance-reconnaissance-and-targeting)). ISR/T stands for intelligence, surveillance, reconnaissance and targeting.
- Filipoff notes that commanders "typically lack the organic sensors to target these weapons against warships at long range," so authority to fire long-range anti-ship missiles tends to sit at a higher echelon ([CIMSEC Pt 2](https://cimsec.org/?p=56133)). *Organic* means carried by the force itself.
- Accuracy thresholds (how many miles of error or minutes of age still count as "targeting quality") are **not public** for any weapon.

**For the game.** Show every contact with three badges: *located* (position error in nm), *tracked* (course and speed known, or "?"), and *identified* (unknown / warship / class / named hull). Grey out the Fire button until all three meet the weapon's own threshold. Let the player fire anyway, but stamp the order "LOW-QUALITY TRACK". *Under a minute:* the player tries to fire at a fresh radar blip, sees "course unknown, identity unknown" and the predicted outcome "likely miss or wrong ship," then tasks a helicopter to close and identify it.

## 2. Position error, course/speed error and the growing area of uncertainty

**Definitions.** The *area of uncertainty* (AOU) is the region the target could be in now. *Time-late* is the delay between a measurement and the action taken on it ([Wikipedia, Time-late](https://en.wikipedia.org/wiki/Time-late), drawing on a National Academies report I could not open).

**What the open literature says.**
- A 1985 Proceedings article on over-the-horizon targeting is summarised as modelling the search area as a circle whose radius is the initial error plus the target's estimated speed multiplied by the time-late **[search summary of usni.org/magazines/proceedings/1985-10/oth-targeting-out-sight-out-mind; page 403]**.
- The National Academies network-centric report describes a targeting system by three parameters: position accuracy, report interval and data time-late (measurement to receipt by the weapon). It assumes as a worst case that the weapon arrives just before the next update **[search summary of nationalacademies.org/read/9864/chapter/12; page blocked]**.
- The area "expands rapidly as time accrues" from launch to terminal acquisition ([Mosier, CIMSEC 2023](https://cimsec.org/?p=55926)).
- A CIMSEC paper argues that against very fast weapons such as ballistic or hypersonic missiles ships look almost stationary, so elapsed time before launch is what grows the AOU **[search summary of cimsec.org/wp-content/uploads/2024/12/merged-backed.pdf; PDF not opened]**.
- Satellite revisit gaps show the scale. Two successive Chinese satellite passes can be "up to 4h40 apart", in which time a 30-knot ship moves about 250 km ([satelliteobservation.net 2016](https://satelliteobservation.net/2016/09/20/the-chinese-maritime-surveillance-system/)).

**Worked orders of magnitude [inference, my own arithmetic].** Assume a target at 20 kn, an initial fix error of 2 nm, and data that is already 15 minutes old at launch. Radius = 2 + 20 × (data age + flight time).

| Weapon (speed used) | Shot range | Flight time | Total time-late | Radius if course unknown | Area |
|---|---|---|---|---|---|
| Subsonic, e.g. NSM or LRASM (~450–500 kn) | 150 nm | ~18–20 min | ~35 min | ~14 nm | ~600 nm² |
| SM-6 in anti-surface mode (Mach 3+ ≈ 2,000 kn) | 130 nm | ~4 min | ~19 min | ~8 nm | ~200 nm² |
| Ballistic anti-ship missile (flight assumed ~10 min **[unverified]**) | 900 nm | ~10 min | ~25 min | ~10 nm | ~300 nm² |
| Maritime Strike Tomahawk (~450 kn, per Mosier) | 1,000 nm | ~2 h 15 min | ~2.5 h | ~52 nm | ~8,500 nm² |

Speeds and ranges are from [Filipoff Pt 2](https://cimsec.org/?p=56133), [Mosier 2025](https://cimsec.org/?p=62235) and [Filipoff Pt 8](https://cimsec.org/?p=57263). The arithmetic is mine.

**Course and speed turn a circle into a thin ellipse [inference].** Take the same target and 30 minutes of time-late. If its course is unknown, it could be anywhere in a circle of radius 10 nm (about 314 nm²). If its course is known to ±10° and its speed to ±2 kn, it sits in a small ellipse about 1 nm long and 3.5 nm wide around the predicted point, roughly 3 nm². That is about a hundred times smaller. This is the single most useful idea to teach: a track with a known course is worth far more than a fresh detection without one. The caveat is that a ship which turns hard after the last fix falls back into the circle.

**For the game.** Draw the AOU growing live as a ring (course unknown) or a stretching ellipse (course known) from the moment of the last fix. When the player opens the fire dialog, draw a second, larger ghost ring: "AOU at predicted arrival." Show the number in nm² next to the seeker footprint (section 3). *Under a minute:* run time compression for 30 seconds on a stale track and watch the ring swallow two neutral merchant ships.

## 3. The seeker search basket and why stale data hits the wrong ship

**Definitions.** The *seeker* is the missile's own radar, infrared camera or radio receiver, switched on near the end of the flight. The *search basket* (or *acquisition footprint*) is the patch of sea the seeker can examine before the missile runs out of fuel or passes the point.

**What the open literature says.**
- A Naval Postgraduate School thesis (Becker, 1986) models the target as one ship inside the seeker's range gate, located by a probability distribution when the search begins and moving during the flight. A patent describes covering the AOU by steering the seeker beam to successive looks **[search summary of calhoun.nps.edu/handle/10945/21667 and a USPTO patent; neither opened]**.
- A CIMSEC paper introduces the *area of convergence*: the area within which a searching salvo can still regroup onto one target without missiles running out of range. It argues for firing sooner "so the area of uncertainty does not exceed the area of convergence". Its example has a single seeker sweeping a 15-mile band about every 90 seconds over a 30-minute flight **[search summary of cimsec.org/wp-content/uploads/2024/12/merged-backed.pdf; not opened]**.
- A radar seeker that picks the strongest reflection tends to pick the largest ship. That is usually the carrier, but only if the pre-launch aim put the carrier in the basket ([Erickson, Jamestown 2009](https://jamestown.org/?p=29746)).
- Harpoon Block 1D added a re-search "in a clover-leaf pattern" if the first acquisition failed ([Wikipedia, Harpoon](https://en.wikipedia.org/wiki/Harpoon_(missile))).
- The anti-ship Tomahawk of the 1980s (TASM) raised concern about its ability "to clearly discriminate between targets from a long distance." Navy sensors had less reach than the missile, and it was withdrawn in 1994 ([Wikipedia, Tomahawk](https://en.wikipedia.org/wiki/Tomahawk_(missile))).
- *Atlantic Conveyor*, 25 May 1982: two Exocets were launched from about 30 miles at a group in which two carriers and the container ship were "in their path and close together." Escorts fired chaff, and one missile hit the Conveyor. With her went most of the force's heavy-lift helicopters ([naval-history.net](https://naval-history.net/F47-HMS_Coventry-MV_Atlantic_Conveyor_sunk.htm); [Wikipedia](https://en.wikipedia.org/wiki/SS_Atlantic_Conveyor)). Accounts disagree on which ship the pilots aimed at **[search summary]**.
- Neutral shipping "can substantially congest the area of uncertainty," and the launching commander must account for it ([Mosier 2023](https://cimsec.org/?p=55926)).
- LRASM's on-board software is reported to help locate enemy ships and avoid neutral shipping ([Wikipedia, LRASM](https://en.wikipedia.org/wiki/AGM-158C_LRASM)). The NSM uses an imaging infrared seeker and an on-board target database to recognise its target ([Wikipedia, NSM](https://en.wikipedia.org/wiki/Naval_Strike_Missile)).
- Seeker footprint sizes, search patterns and recognition reliability are **not public**.

**For the game.** Draw the seeker footprint as a moving cone or swath at the end of each missile's path, overlaid on the predicted AOU. When the footprint is smaller than the AOU, show "P(acquire) ≈ footprint ÷ AOU" and list every ship inside the basket, neutrals included. Give seekers simple, legible rules: radar takes the biggest return, imaging infrared matches against a class library (fewer wrong-ship hits, more misses in bad weather), and a passive seeker homes on emitters. *Under a minute:* a replay shows the missile's view, with two returns in the basket. It takes the bigger one, which is a tanker, and the debrief says "data was 40 minutes old; basket held 3 ships."

## 4. In-flight target updates and weapon data links

**Definition.** A *weapon data link* is a radio channel to a missile in flight. Over it the launcher or a third party can send a new aim point, or the missile can send back status or imagery.

**United States (what is public).**
- **Tomahawk Block IV** can be redirected in flight over two-way satellite link to "one of 15 preprogrammed alternate targets" or to new coordinates. It can loiter, and it can send back battle-damage imagery. It flies at about Mach 0.74 ([Wikipedia, Tomahawk](https://en.wikipedia.org/wiki/Tomahawk_(missile))).
- **Maritime Strike Tomahawk (Block Va)** adds a seeker to hit moving ships ([Wikipedia](https://en.wikipedia.org/wiki/Tomahawk_(missile))). Mosier lists it at 1,000 nm and 450 kn ([CIMSEC 2025](https://cimsec.org/?p=62235)). Secondary commentary describes a higher-throughput link for moving-target updates **[search summary of 19fortyfive.com; the official navy.mil fact file returned 403]**. Filipoff reports roughly 100 kits procured and an initial capability in 2024 ([CIMSEC Pt 2](https://cimsec.org/?p=56133)).
- **LRASM.** In a 2015 test the missile flew planned waypoints "receiving in-flight targeting updates from the weapon data link." It can also find targets "without the presence of prior, precision intelligence." It flies at Mach 0.9, and it is claimed that several missiles can share data to coordinate ([Wikipedia](https://en.wikipedia.org/wiki/AGM-158C_LRASM)). Apart from short, low-power link bursts it emits nothing **[search summary of defensemedianetwork.com]**.
- **SM-6 in anti-surface mode** reaches Mach 3.5. Under Naval Integrated Fire Control–Counter Air (NIFC-CA) it can be retargeted below the launching ship's radar horizon, which Filipoff calls an unusual capability. Its warhead is about 15% of an LRASM's ([Wikipedia, SM-6](https://en.wikipedia.org/wiki/RIM-174_Standard_ERAM); [Filipoff Pt 2](https://cimsec.org/?p=56133)).
- **Naval Strike Missile.** Its Wikipedia article mentions no two-way link. It navigates by satellite, inertial and terrain matching and recognises its target with imaging infrared ([Wikipedia](https://en.wikipedia.org/wiki/Naval_Strike_Missile)). As the Over-the-Horizon Weapon System it takes targeting from "combatant platforms or airborne sensors" and needs no support from the firing unit after launch **[search summary of the DOT&E FY2022/2024 reports; PDF 403]**.
- **Harpoon Block II+** has "a net-enabled data-link that allows the missile to receive in-flight targeting updates" ([Wikipedia](https://en.wikipedia.org/wiki/Harpoon_(missile))).

**China and Russia (what is public, all with low confidence).**
- **YJ-18:** satellite-navigation-aided inertial guidance with an "optional mid-course update through datalink," a Mach 0.8 cruise and a Mach 2.5–3 sprint over the last ~40 km, fired from launch cells on the Type 052D and Type 055 ([Wikipedia](https://en.wikipedia.org/wiki/YJ-18); [Filipoff Pt 8](https://cimsec.org/?p=57263)).
- **DF-21D anti-ship ballistic missile:** the open question is whether China can update the target position during the brief flight so that the carrier stays within the seeker's field of view ([Erickson 2009](https://jamestown.org/?p=29746)). As of 2011 no test against a manoeuvring sea target had been reported, and data fusion was probably still a challenge ([Erickson 2011](https://jamestown.org/satellites-support-growing-pla-maritime-monitoring-and-targeting-capabilities/)).
- **P-700 Granit:** it is "widely claimed" that a salvo of 4–8 missiles uses one higher-flying missile to designate targets for the rest, sharing data between them. Wikipedia flags this description as doubted ([Wikipedia](https://en.wikipedia.org/wiki/P-700_Granit)).
- **Kalibr (3M54):** inertial guidance plus an active radar seeker. Russia said in 2019 that it had improved targeting "for time-sensitive attacks" but gave no detail ([Wikipedia](https://en.wikipedia.org/wiki/Kalibr)). **Zircon:** speed and range claims are disputed. Plasma at high speed may blind the seeker unless the missile slows to Mach 5–6 or below ([Wikipedia](https://en.wikipedia.org/wiki/3M22_Zircon)).

**For the game.** Give link-capable weapons a dotted line back to whoever is feeding them, and let the player push "UPDATE" while a sensor still holds the track. Updates need three things: a sensor holding the target, a communications path (section 8), and a launcher or relay in contact with the missile. Each update shrinks the predicted AOU ring on the screen. *Under a minute:* a Tomahawk is 40 minutes from its target. The patrol aircraft re-acquires the target, the ring snaps from 30 nm to 3 nm, and the player sees P(acquire) jump.

## 5. Third-party targeting: who can supply the track

**Definition.** *Third-party targeting* means a sensor on one platform supplies the track a weapon on another platform fires at. *Engage on remote* means the shooter never sees the target with its own sensors.

| Source | What open sources say | Strengths / limits for the game |
|---|---|---|
| Maritime patrol aircraft | In 1982 an Argentine P-2 Neptune found Sheffield's group at 07:50, re-verified it at 08:14 and 08:43, and passed fresh positions at 10:35. Super Étendards popped up to scan, then launched at 11:04 from 20–30 miles ([Wikipedia, HMS Sheffield](https://en.wikipedia.org/wiki/HMS_Sheffield_(D80))). P-8A carries Link 16 **[search summary of news.usni.org 2016]**. | Long range and endurance; must close to classify; vulnerable to fighters and SAMs. |
| E-2D Hawkeye | Four or five per carrier. In 2009 one guided an SM-6 fired by another platform through the Cooperative Engagement Capability. About 4 h on station, 7 h total with refuelling ([Wikipedia, E-2](https://en.wikipedia.org/wiki/Northrop_Grumman_E-2_Hawkeye)). Its radar range is **not public** on the page I read. | Basis of NIFC-CA; air-search first, sea-search second. |
| Helicopters | A Cold War link (Hawklink) carried SH-60B data "with a relatively low risk" of detection ([Solomon, CIMSEC](https://cimsec.org/?p=27450)). The Soviet Ka-25Ts was a targeting helicopter **[unverified]**. | Short range; good at closing to identify. |
| MQ-4C Triton drone | More than 30 h aloft at about 55,000 ft. Radar surveys about 7,000,000 km² in 24 h. Electronic-support receivers geolocate emitters. It can descend through cloud to classify ships. Aim is 24/7 coverage with 80% time on station ([Wikipedia](https://en.wikipedia.org/wiki/Northrop_Grumman_MQ-4C_Triton)). | Wide search; must come down to identify, which trades coverage for identity. |
| Submarines | Passive sonar and periscope **[unverified; no page read]**. | Stealthy; slow to report because transmitting gives them away. |
| Satellites | Soviet Legenda: radar satellites plus electronic-intelligence satellites, paired with the SS-N-19 (P-700). Now defunct; Liana had 4 satellites in 2021 ([Wikipedia](https://en.wikipedia.org/wiki/Legenda_(satellite_system))). Chinese electronic-intelligence "triplets" plus radar and optical satellites; up to 4 h 40 min between passes; a ship can dodge by going silent for ~20 min per 1.5 h orbit ([satelliteobservation.net](https://satelliteobservation.net/2016/09/20/the-chinese-maritime-surveillance-system/)). US Space Force Long-Range Kill Chains moving-target constellation, operational about 2030; the US has "few direct tactical network exchange capabilities" today ([Mosier 2025a](https://cimsec.org/?p=62894); [Mosier 2025b](https://cimsec.org/?p=62235)). | Global, predictable revisit, latency through ground stations; the predictable schedule invites avoidance. |
| Shore over-the-horizon radar | Skywave radar: range resolution 20–40 km and 2–4 km in bearing, "useful only for early warning, not for weapons fire." US ROTHR: a 64° wedge at 500–1,600 nm. Surface-wave radars reach ~100–200 nm. Russian Podsolnukh: 450 km. Ionospheric storms degrade them ([Wikipedia](https://en.wikipedia.org/wiki/Over-the-horizon_radar)). | A cue to send a sharper sensor; never a firing track by itself. |
| Signals intelligence geolocation | Emitters can be located from space and air ([satelliteobservation.net](https://satelliteobservation.net/2016/09/20/the-chinese-maritime-surveillance-system/); [MQ-4C](https://en.wikipedia.org/wiki/Northrop_Grumman_MQ-4C_Triton)). An adversary "might even use a unit or flagship's insufficiently concealed radio frequency emissions to vector attacks" ([Solomon](https://cimsec.org/?p=27450)). Geolocation accuracy is **not public**. | Identity hint from the emitter type; silent ships vanish. |
| AIS (the civilian collision-avoidance transponder) | False AIS tracks were confirmed for 15 naval vessels from 7 countries, with nearly 100 suspected (2020–21). They were caught by comparing with Sentinel-1 radar imagery. Warships often broadcast only generic names ([Global Fishing Watch](https://globalfishingwatch.org/data/analysis-reveals-false-vessel-tracks/)). | Free, global, and spoofable; useful for filtering neutrals, never trusted for warships. |

**Cueing.** Over-the-horizon radar works "in conjunction with imagery satellites" to locate distant targets ([Erickson 2011](https://jamestown.org/satellites-support-growing-pla-maritime-monitoring-and-targeting-capabilities/)). Electronic-intelligence detections cue narrower optical or radar satellites. An optical satellite with a 70 km swath "can only be used to image ships if they have been located very recently" ([satelliteobservation.net](https://satelliteobservation.net/2016/09/20/the-chinese-maritime-surveillance-system/)).

**For the game.** Make each source a card with four numbers: coverage, position error, delay (latency), and what it can identify. The player chains them: the over-the-horizon radar gives "something big, ±20 km"; the drone is sent there and finds "warship"; it descends and reports "Type 052D, course 090, 18 kn." Each step moves the track up a quality level. *Under a minute:* a mission card reads "Sheffield, 4 May 1982," and the player re-enacts the patrol aircraft's three re-fixes, then the strike aircraft's pop-up.

## 6. Sensor revisit and latency

**Definitions.** *Revisit* is how often a sensor looks at the same patch of sea. *Latency* is the delay from sensing to the data reaching the shooter. Both feed time-late.

- The Chinese satellite revisit gap is up to 4 h 40 min, and only about four radar-satellite passes a day can be used to track one ship ([satelliteobservation.net](https://satelliteobservation.net/2016/09/20/the-chinese-maritime-surveillance-system/)).
- The usable latency from a satellite sensing a ship to the data entering the missile is the quantity that needs analysis, and it is classified ([Mosier 2025](https://cimsec.org/?p=62235)).
- Link 11 is polled in turn by a net control station ("roll call"), so each unit waits its turn ([Wikipedia, Link 11](https://en.wikipedia.org/wiki/Link_11)).
- MQ-4C: a single radar sweep covers 5,200 km² ([Wikipedia](https://en.wikipedia.org/wiki/Northrop_Grumman_MQ-4C_Triton)).
- Typical end-to-end latencies through ground processing are **not public**. Plausible game values are minutes for an airborne sensor on a direct link and tens of minutes to hours for a satellite through ground processing **[inference]**.

**For the game.** Put a "data age" clock on every track, coloured green to amber to red. Show a revisit timeline strip along the bottom: the next satellite pass at 14:20, the drone orbit returns in 35 minutes. *Under a minute:* the player realises the best moment to fire is just after a pass, not when the target first appears.

## 7. Classification, identification and track correlation

**Definitions.**
- *Detection*: something is there.
- *Classification*: what kind of thing it is (warship, merchant, frigate-sized).
- *Identification*: which ship, and whose (friend, hostile, neutral).
- *Correlation*: deciding that reports from different sensors describe the same ship.
- A *dual track* is one ship shown as two tracks. A *mis-correlation* is two ships merged into one track.

**What the open literature says.**
- An electronic-warfare-savvy defender can "make an attacker's job of contact classification extraordinarily difficult" without visual confirmation. Decoys can make an enemy waste weapons on "phantoms" ([Solomon, CIMSEC](https://cimsec.org/?p=27450)).
- Course, speed and formation are themselves observables that can reveal a military force and its most valuable unit ([Mosier 2018](https://cimsec.org/?p=35551)).
- Radar satellites find ships in any weather, but identification needs higher-resolution passes ([satelliteobservation.net](https://satelliteobservation.net/2016/09/20/the-chinese-maritime-surveillance-system/)).
- CNA's case study: one jet can appear as two aircraft on a scope. "Bad things can happen with extra tracks." Each combat system processes data-link messages its own way. A 1990s correlation algorithm is now "nearly universal," but interactions between several links caused new problems a decade later ([CNA](https://cna.org/about-us/research/case-studies/making-weapons-work-as-one)).
- **Iran Air 655 (1988)** is the open textbook case of identification failure. The Aegis system "recycled" the airliner's old track number for a fighter about 110 miles away. When the captain asked about that number he was told "fighter, descending," while the system itself showed the airliner climbing. A wrongly reset interrogation picked up a military transponder reply. The US government later called this "scenario fulfilment." Missile launch came about 7.5 minutes after takeoff ([Wikipedia](https://en.wikipedia.org/wiki/Iran_Air_Flight_655)).
- **Sheffield (1982):** operators had trouble telling Mirage from Super Étendard, and an earlier warning was dismissed as a false alarm ([Wikipedia](https://en.wikipedia.org/wiki/HMS_Sheffield_(D80))).
- The Cooperative Engagement Capability merges many sensors into "a single, real-time, composite track picture" ([Wikipedia, CEC](https://en.wikipedia.org/wiki/Cooperative_Engagement_Capability)).

**For the game.** Keep separate "classified" and "identified" fields, and make each one cost something to raise: closing in with a helicopter, risking an emission, waiting for a pass. Generate occasional dual tracks when two sources report the same ship with offset errors. Let the player merge or split them by hand, and show the cost of a wrong call (two missiles spent on one ship, or one ship never engaged). Allow track numbers to be reused. *Under a minute:* a pop-up shows two red diamonds 6 nm apart. The player checks the sources (radar and electronic intelligence), merges them, and the salvo plan drops from 16 missiles to 8.

## 8. Communications paths, capacity, latency and detectability

**What the open literature says.**
- **Line of sight:** Link 16 runs at 960–1,215 MHz and is limited "to users within line-of-sight." It typically passes 31.6, 57.6 or 115.2 kbit/s, is jam-resistant by frequency hopping, and can be carried over satellite by protocols such as JREAP ([Wikipedia, Link 16](https://en.wikipedia.org/wiki/Link_16)).
- **HF (high-frequency radio):** Link 11 on HF (2–30 MHz) reaches over the horizon at 1,364 or 2,250 bit/s, about fifty times slower than Link 16. It is polled in turn and "relies on a single platform to report positional information" ([Wikipedia, Link 11](https://en.wikipedia.org/wiki/Link_11)).
- **Detectability:** HF, VHF and UHF radios are "very vulnerable because their transmission beams tend to be very wide." Higher frequencies allow narrow beams that are harder to intercept. Low-probability-of-intercept tricks may work "only a handful of times—or maybe just once." Strict emission control does not have to mean no radio at all ([Solomon, CIMSEC](https://cimsec.org/?p=27450)).
- **Satellite links interfere with your own sensors:** Sheffield's warning receiver was blocked by "unauthorised transmission by the ship's satellite communications" ([Wikipedia](https://en.wikipedia.org/wiki/HMS_Sheffield_(D80))).
- **Silence is a doctrine:** Network-Optional Warfare has units act on shared rules of operation and rules of engagement, with compressed messages, a signal book and optical signalling (flashing light) when needed. Forces shift from passive to active "at a time and place of their choosing" ([NPS](https://nps.edu/web/now)). Future surface forces may operate in a "self-imposed degraded or denied communications environment" and use prearranged communication windows **[search summary of usni.org Proceedings June 2023; page 403]**. Mission command (orders that state intent and leave the method to the subordinate) is "a worthy vision, but not a tested practice" **[search summary of usni.org Proceedings Aug 2018]**.
- **What a silent force can still do [inference]:** fire on pre-planned responses (for example, "if a hostile surface group is detected inside box X, fire Y missiles"), fire weapons that search for themselves (LRASM, NSM), use timed windows for burst updates, and take passive cues. It cannot easily retarget missiles in flight, deconflict with friendly aircraft in real time, or correlate tracks across ships.

**For the game.** Draw each communications path as a line with its type (line of sight, HF, satellite, relay through an aircraft) and a small "bits per minute" bar. Each transmission briefly paints an "intercept risk" cone visible to the enemy. A jamming event cuts or slows a path, and queued messages back up. Add an "Emission Control: silent" toggle, and require pre-planned response cards to be written before going silent. *Under a minute:* the player goes silent, the enemy's area of uncertainty around the player's own ships visibly grows, and the player's own in-flight update button greys out.

## 9. Coordinating separated shooters: time on target, bearings and salvo size

**What the open literature says.**
- A subsonic missile fired from 250 miles gives about 20 minutes of warning in principle. A ship that detects it only at the horizon has about 2 minutes ([Filipoff Pt 4](https://cimsec.org/?p=56650)). Filipoff's own estimate for SM-6 is about 4 minutes of warning, because its boost climb is visible, against just over 2 minutes for a sea-skimmer ([Pt 2](https://cimsec.org/?p=56133)).
- A modern warship bigger than a corvette should be able to defeat "a salvo of only eight subsonic anti-ship missiles." Overwhelming a few destroyers may take "more than a hundred missiles," and the relevant scale for a great-power war is "thousands" ([Filipoff Pt 2](https://cimsec.org/?p=56133)).
- Chinese mainstay anti-ship weapons reach their maximum range in about 30 minutes. A terminal sprint can give "less than half the reaction time" of a subsonic weapon ([Filipoff Pt 8](https://cimsec.org/?p=57263)).
- Missile salvos can be arranged in patterns, within a salvo and across salvos, that multiply their threat. "There is more to the lethality of a volume of fire than sheer numbers" ([Filipoff Pt 5 summary, nosi.org](https://nosi.org/2023/03/21/fighting-dmo-part-5-missile-salvo-patterns-and-maximizing-volume-of-fire)).
- Cowden: for a distributed force, "the single point of failure" is the ability to coordinate a strike. Without it the distributed force loses in every scenario he ran ([CIMSEC 2023](https://cimsec.org/distributed-maritime-operations-a-salvo-equation-analysis/)).
- Solomon: salvos "can cover hundreds—and in a few cases thousands—of miles in the tens of minutes," and "only minutes may separate the moments in which each side first detects the other" ([CIMSEC](https://cimsec.org/?p=27450)).
- **Why simultaneity matters [inference, consistent with the salvo model below]:** each defender's fire channels and point defences handle a limited number of missiles at once. Missiles that arrive spread over five minutes are engaged one wave at a time. Missiles arriving within seconds from several bearings split radar and gun coverage. Shooters at different ranges must therefore launch at different times, the farthest first, and subsonic and supersonic weapons must be staggered.

**For the game.** (The game already has a one-button time-on-top salvo in `alphaStrike`.) Add a timeline view: each shooter's launch time, each missile's arrival, and the arrival spread in seconds. Show the target's defence capacity per 30 seconds as a horizontal line on an arrivals histogram, so the leakers are the bars above the line. *Under a minute:* the player fires from two ships without coordinating, sees two short bars under the line and zero leakers, then re-plans to one tall bar and gets three leakers.

## 10. Hughes's salvo model: numbers against defences

**The model** ([Wikipedia](https://en.wikipedia.org/wiki/Salvo_combat_model)):

  ΔB = −(αA − zB) / x  (the loss to B is never negative and never more than B)

- A, B: ships on each side.
- α: well-aimed missiles fired per A ship.
- z: missiles each B ship defeats.
- x: hits needed to put a B ship out of action (*staying power*).

The equation for A's losses is symmetric. Hughes built it as "a simple mathematical model with which to make exploratory computations" ([Wills, Center for Maritime Strategy 2022](https://centerformaritimestrategy.org/?p=837)).

**Lessons in the open literature.**
- Hughes's cornerstone of tactics is "attack effectively first" **[search summary of a Royal Navy paper citing *Fleet Tactics and Coastal Combat*, p. 40]**.
- Cowden's worked case: 6 ships a side, each with 8 missiles and able to defeat 6, needing 2.64 hits to disable. In a simultaneous exchange each side loses 4.55 ships. The side that fires first cripples the other, and the survivors' reply is then fully defeated. Firing first depends on scouting, not on dispersal. Holding back half the missiles saved nothing. Adding one decoy per ship halved expected damage. Hits-to-disable is the most contested input and should be varied ([CIMSEC](https://cimsec.org/distributed-maritime-operations-a-salvo-equation-analysis/)).
- The model is a threshold: below the defence's capacity a salvo does nothing, and above it every extra missile is a hit [inference from the equation]. In the classic model, losing half the ships also loses half the defensive firepower **[search summary of usni.org 1991 "Punching Combat's Equations"]**.
- Cowden warns that the equations are analytical, not predictive. At Midway six bombs sank four carriers, while at Okinawa five kamikazes failed to sink *Laffey* ([CIMSEC](https://cimsec.org/distributed-maritime-operations-a-salvo-equation-analysis/)).

**For the game.** Before any strike, show the salvo arithmetic in one line: "16 missiles − 11 defeated (estimated, only from defenders you have found) = 5 hits; target needs about 3." The game already has a leaker estimate (`Hud._estimateLeakers`). Add a "scouting" multiplier: missiles aimed at a poor-quality track count as a fraction of "well-aimed." *Under a minute:* a slider lab, playable as a 60-second drill, where moving the "track quality" slider down turns a winning salvo into a wasted one.

## 11. Magazine depth and reloading

- US destroyers and cruisers have "around 100 launch cells per platform." The Navy has more than 9,000 cells. Some inventories are small: about 100 Maritime Strike Tomahawk kits, slightly over 110 NSM, about 250 Navy LRASM ([Filipoff Pt 2](https://cimsec.org/?p=56133)).
- Only a fraction of inventories is ready for immediate use. A depleted ship must go to a safe port to rearm, nearly two weeks at 20 kn from San Diego to the Philippine Sea. A destroyer firing 30–40 Tomahawks in one salvo may signal that it has little left. With four ships, firing a quarter of each magazine per strike keeps the force dispersed longer ([Filipoff Pt 4](https://cimsec.org/?p=56650)).
- A ship that expects to be destroyed may empty its launchers first: the "last-ditch salvo." Anti-ship missiles cannot stop incoming anti-ship missiles ([Pt 4](https://cimsec.org/?p=56650)).
- Reloading at sea: the first at-sea test of loading a Mk 41 vertical-launch cell from a supply ship (USS Chosin, 11 October 2024) used an empty canister. Fielding was aimed at about 2027, and reload time was not released **[search summary of navalnews.com and navsea.navy.mil; pages 403 or not opened]**. Today, treat cells as not reloadable at sea [inference]. (The earlier research report found that the game's replenishment signal refills cells in 20 minutes; that contradicts this.)
- China: a bomber's load is small (an H-6J carries up to six YJ-12s), and diesel submarines have no launch cells ([Filipoff Pt 8](https://cimsec.org/?p=57263)).

**For the game.** Show a magazine bar per ship with "days to reload: 14." Show a force-wide "anti-ship missiles remaining" count on the strike dialog: "This salvo uses 38% of everything you have." *Under a minute:* a three-engagement drill in which a player who spends everything on the first contact cannot answer the second.

## 12. Battle damage assessment and the re-attack decision

**Definitions.** *Battle damage assessment* (BDA) is "the process of evaluating the physical and functional damage inflicted on a target." It feeds the *re-attack recommendation* ([Wikipedia, BDA](https://en.wikipedia.org/wiki/Battle_damage_assessment)).

- BDA relies on human interpretation. In 1991 camera data was misread, and assessment often failed to tell "damaged but still viable" from "no longer a threat." Enemies may conceal or exaggerate damage ([Wikipedia, BDA](https://en.wikipedia.org/wiki/Battle_damage_assessment)).
- Moskva (April 2022) is the modern case. Struck the evening of 13 April by two Neptune missiles about 65–80 nm south of Odesa. The US said on 14 April it "could not confirm" a strike, then confirmed the sinking but not the cause. A senior US official confirmed two missile hits on 15 April. Russia blamed a fire and a storm, and a Moscow court acknowledged the missile cause only in January 2026 ([Wikipedia](https://en.wikipedia.org/wiki/Sinking_of_the_Moskva)).
- Joshan (1988): hit by five Standard missiles and still afloat until gunfire finished it. One Harpoon fired at it missed ([Wikipedia, Praying Mantis](https://en.wikipedia.org/wiki/Operation_Praying_Mantis)). So "hit" does not mean "sunk."
- Tomahawk Block IV can send back damage imagery and loiter for a better target ([Wikipedia](https://en.wikipedia.org/wiki/Tomahawk_(missile))). Mosier lists BDA as a final step of the chain and a mission need for space sensors ([CIMSEC 2023](https://cimsec.org/?p=55926); [2025](https://cimsec.org/?p=62235)).

**For the game.** After impact, never reveal ground truth. Give "BDA: 2 detonations observed (electronic signature) — status UNKNOWN; confidence 30%." Raise the confidence only through a sensor revisit, a change in the target's emissions or speed, or a missile's last image. Offer the re-attack decision with its cost in missiles. *Under a minute:* the player fires a second salvo at a target that was already sinking (as the debrief later reveals), or declines and the "dead" ship turns out to be still firing.

## 13. Deconfliction with friendly aircraft and neutral shipping

- Seekers and identification failures are the risk to neutrals (sections 3 and 7). The decision-maker must account for "non-belligerent shipping" in the AOU ([Mosier 2023](https://cimsec.org/?p=55926)). LRASM is reported to have software to avoid neutrals ([Wikipedia](https://en.wikipedia.org/wiki/AGM-158C_LRASM)).
- Friendly aircraft have often been misidentified as hostile, and the reverse, over three decades ([CNA](https://cna.org/about-us/research/case-studies/making-weapons-work-as-one)). In Praying Mantis, aircraft on surface patrol were directed onto targets by a frigate, and they "as ordered, did not continue the attack" on Sabalan ([Wikipedia](https://en.wikipedia.org/wiki/Operation_Praying_Mantis)).
- Open-source detail on how navies separate their own missiles from their own aircraft (corridors, altitude blocks, timing) is thin on the pages I read. The generic method is to separate by time, space and altitude **[inference]**.

**For the game.** When planning a strike, draw each missile's route as a corridor and flag conflicts with friendly air patrols ("Hornet CAP crosses missile lane at T+6 min"). The fix is to move the patrol, delay the launch or reroute the missiles. Before launch, show a "neutral count inside AOU at arrival," and score a neutral hit as a heavy penalty with a debrief explaining why. *Under a minute:* a single strike in crowded shipping where the player must choose between waiting for an identification and firing now.

---

## Summary of quantities the simulation should expose

| Quantity | Public order of magnitude | Where |
|---|---|---|
| Fix error at launch | ~3 nm² notional | Mosier 2023 |
| Data age | Minutes (aircraft) to hours (satellite gaps up to 4 h 40 min) | satelliteobservation.net |
| AOU growth | ~(age + flight) × speed; 30 kn ≈ 0.5 nm/min | arithmetic [inference] |
| Subsonic warning | ~2 min after horizon; ~20 min from 250 mi if seen at launch | Filipoff Pt 4 |
| Salvo to beat one modern warship | More than 8 subsonic missiles | Filipoff Pt 2 |
| Destroyer magazine | ~100 cells; reload in port, ~2 weeks' transit | Filipoff Pt 2, Pt 4 |
| Link 16 / Link 11 rate | 31.6–115.2 kbit/s line of sight / 1.4–2.3 kbit/s HF | Wikipedia |
| OTH radar accuracy | 20–40 km range, 2–4 km bearing | Wikipedia |
| Drone wide-area search | ~7 million km² per day | Wikipedia MQ-4C |
| Seeker footprint, targeting thresholds, latency end to end | **Not public** | none |

## A ladder of one-minute drills built from these notes [inference]

Each drill isolates one quantity. Each ends with a single sentence of explanation drawn from the sources above.

1. **Blip or target?** A fresh radar contact with no course. Firing misses. Lesson: a detection is not a track (section 1).
2. **The growing ring.** Watch a contact's area of uncertainty grow under time compression, then fire at the right moment after a re-fix (section 2).
3. **Who is in the basket?** A replay of a seeker choosing the biggest return among a warship, a tanker and a decoy (section 3; Atlantic Conveyor).
4. **Update or lose it.** A long subsonic shot kept on target by a patrol aircraft's updates; the aircraft is shot down mid-flight (section 4).
5. **Chain the sensors.** Over-the-horizon radar cue, then drone search, then descent to identify. Each step is timed against the target's escape (sections 5–6).
6. **Two diamonds, one ship.** Merge or split a dual track before allocating missiles (section 7).
7. **Go dark.** Switch to emission control and keep pre-planned responses working without a link (section 8).
8. **One wall of missiles.** Re-plan an uncoordinated two-ship strike into one simultaneous arrival (section 9).
9. **The salvo lab.** Sliders for missiles, defences, staying power and track quality (section 10).
10. **Three fights, one magazine.** Spend missiles knowing no reload is coming (section 11).
11. **Is it dead?** Decide on a re-attack with only partial damage evidence (section 12).
12. **Crowded sea.** Strike through neutral traffic and a friendly air patrol (section 13).

## Open questions the literature does not answer (state these honestly in the game's manual)

- Real seeker footprints, search patterns and target-recognition error rates for any named missile.
- Numerical thresholds for a "targeting-quality" track (position error, data age) for any weapon.
- End-to-end latency from a satellite or drone detection to a missile update, for any navy.
- Whether China has demonstrated an anti-ship ballistic missile hit on a manoeuvring ship at sea. Open sources to 2011 said not ([Erickson 2011](https://jamestown.org/satellites-support-growing-pla-maritime-monitoring-and-targeting-capabilities/)). I found nothing newer that I could verify.
- How well the claimed salvo-sharing behaviour of Russian missiles (P-700) works in practice; Wikipedia flags the description as doubted.
- Zircon's real speed and range (disputed; [Wikipedia](https://en.wikipedia.org/wiki/3M22_Zircon)).
- How Maritime Strike Tomahawk's moving-target updates work. The official fact file was unreachable, and secondary sources only gesture at it.
- Hits needed to disable a modern warship. Cowden calls this the most controversial input to the salvo model; the game should present it as a range, not a number.

Suggested database fields (to sit beside the existing range/confidence/source pattern in `data/navaldb/SCHEMA.md`) [inference]: `datalink` (none / one-way / two-way), `seekerType` (radar / imaging infrared / passive / multi-mode), `seekerFootprintClass` (small / medium / large, all marked low confidence), `terminalSpeed`, `reloadAtSea` (false for vertical launch cells), and for sensors `revisitMin`, `latencyMin`, `positionErrorKm`, `canClassify`, `canIdentify`.
