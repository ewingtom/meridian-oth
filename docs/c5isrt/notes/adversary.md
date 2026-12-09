# Adversary over-the-horizon surveillance and targeting: what the open literature says

**Five-line summary**
1. Every serious open source describes the long-range anti-ship shot, Chinese or Russian, as a chain of links (find, fix, track, target, engage, assess), and every one says the missile is the easy part. The hard part is keeping a fresh, identified position on a ship that moves 15 to 30 km every ten minutes.
2. China has built the widest sensor web: satellites, over-the-horizon radar, drones, patrol aircraft, submarines and a civilian fishing militia. Published analysts agree that each source is coarse, intermittent or slow on its own, and that the weak point is fusing them, quickly, across separate commands.
3. The Soviet system (satellites plus Bear-D aircraft and helicopters relaying targets to Granit and Bazalt missiles) was the original "reconnaissance-strike complex". Today's Russian version is thin: a handful of Liana satellites, one radar satellite launched in 2021, and long-range missiles that outrun their own scouting.
4. The historical cases teach one lesson over and over: ships were lost when the victim's picture was worse than the attacker's (Sheffield, Stark, Hanit, Moskva), and saved when decoys, emission control or identification broke the attacker's chain (Latakia, Praying Mantis, Atlantic Conveyor's escorts, in the reverse sense).
5. Wayne Hughes's "anti-scouting" (denying the enemy tracking and targeting information) is never free: silence blinds your own fleet, dispersal weakens your defence, deception costs ships and aircraft, and killing scouts reveals where you are.

**How this was done.** WebSearch worked for the whole session. I read about 45 pages through WebFetch. The fetch tool cannot read PDF files, so Congressional Research Service reports, the Erickson (USCC) and Dahm (USCC 2024) testimonies, the Air University China Aerospace Studies Institute kill-chain paper, Vego's DTIC study and the full text of Angevine's *Naval War College Review* article were not read. usni.org, globalsecurity.org, history.navy.mil and nasaspaceflight.com refused the reader; the Wayback Machine is blocked for this tool. Claims resting only on a search-result summary are marked **[search snippet]**. My own reasoning is marked **[inference]**; things from memory I could not confirm on a page are marked **[unverified]**.

---

## 0. Words used in these notes

- **Kill chain**: the steps needed to hit a target. One common split is *find* (know something is there), *fix* (know where, accurately enough to aim), *track* (keep knowing where as it moves), *target* (decide and give the weapon the aim point), *engage* (fire) and *assess* (did it work?). Caverley uses a three-step version: find, fix, finish. ([TNSR, Caverley 2025](https://tnsr.org/2025/06/so-what-reassessing-the-military-implications-of-chinese-control-of-taiwan/))
- **Over the horizon (OTH)**: beyond the curve of the earth, roughly 20 to 40 km for a ship's own radar against another ship. Anything further must be seen by someone else: an aircraft, a satellite, a special radar.
- **ISR**: intelligence, surveillance and reconnaissance, the collection side.
- **ELINT / SIGINT**: electronic intelligence (listening to radars) / signals intelligence (listening to any transmission, including radio).
- **SAR**: synthetic aperture radar, a radar on a satellite or aircraft that makes picture-like images through cloud and at night.
- **EMCON**: emission control, deliberately switching off or limiting radars and radios so the enemy cannot hear you.
- **AIS**: the Automatic Identification System, a radio beacon merchant ships broadcast giving name, position, course and speed.
- **ASBM**: anti-ship ballistic missile, a rocket that flies a high arc and must find a moving ship as it comes down.
- **Seeker**: the small radar or camera in a missile's nose that finds the ship in the last few kilometres. It only searches a limited "basket". If the ship has moved out of the basket, the missile misses.

---

## 1. China

### 1.1 The theory: systems confrontation and system destruction warfare

- RAND's Jeffrey Engstrom (2018) reports that the People's Liberation Army (PLA) sees modern war as *systems confrontation*: a contest between whole operational systems, not individual platforms. Its *theory of victory* is *system destruction warfare*: paralyse or destroy the critical functions of the enemy's system (its sensors, links, command), rather than grinding down its forces one by one. ([RAND RR1708 summary](https://www.rand.org/pubs/research_reports/RR1708.html); [search snippet of RAND commentary](https://www.rand.org/pubs/commentary/2018/02/china-has-big-plans-to-win-the-next-war-it-fights.html))
- The same report stresses that many of the components it describes are **aspirational**, and that their effectiveness depends on whether they are actually fielded. ([RAND RR1708](https://www.rand.org/pubs/research_reports/RR1708.html))
- RAND's 2023 follow-up reports that the PLA's own self-assessment is that it is the weaker side in systems warfare, citing limited progress in "informatization" and system-of-systems operations. **[search snippet]** ([RAND RRA1535-1](https://rand.org/pubs/research_reports/RRA1535-1.html))
- Teaching point **[inference]**: the doctrine cuts both ways. The PLA expects to attack the US network, and it knows its own network is the thing an opponent will attack. A scenario can let the student play either side of that.

### 1.2 The reconnaissance-strike chain against ships, link by link

**The framing.** Erickson (2009) reports that Chinese writers list five steps for an ASBM attack: detection, tracking, penetrating defences, hitting a moving target, and causing enough damage, and that "a single broken link would render an attack incomplete". ([Jamestown China Brief, 2009](https://jamestown.org/?p=29746)) Danby (2023) describes the current concept: surface ships, uncrewed boats, the maritime militia and over-the-horizon radar "tip and cue" drones and special-mission aircraft, while imaging and signals satellites build and maintain the track; the missile's seeker closes the last of the uncertainty. ([War on the Rocks, Danby 2023](https://warontherocks.com/2023/08/carrier-strike-groups-should-be-ready-to-go-dark-in-conflict/))

**(a) Satellites (Yaogan series).**
- Officially civilian "remote sensing" satellites; open analysts sort them into radar (SAR), optical and ELINT groups. Erickson (2011) lists the early SAR and optical Yaogans and notes the first ELINT triplet (Yaogan 9, launched March 2010, flying in a triangle formation). ([Jamestown 2011](https://jamestown.org/satellites-support-growing-pla-maritime-monitoring-and-targeting-capabilities/))
- The most detailed open model I found is an amateur satellite analysis (gosnold, 2016, updated 2021). Its findings, under stated conservative assumptions: ([SatelliteObservation 2016/2021](https://satelliteobservation.net/2016/09/20/the-chinese-maritime-surveillance-system/))
  - About 12 satellite passes a day over a given spot.
  - ELINT satellites hear radars and radios; **ships that keep silent, or switch radars off during known passes, are invisible to them**.
  - Wide-area SAR finds ships in any weather but at low resolution, so it **cannot reliably say which ship is which**.
  - Only one optical family (wide-swath, flying in pairs ten minutes apart, so speed can be measured) is judged able to identify and track; cloud defeats it.
  - Gaps between passes are uneven and can reach about 4 hours 40 minutes, in which a 30-knot ship can move about 250 km.
  - Roles of most satellites are inferred from orbits and photos, not confirmed.
- A later group, Yaogan-30, flies in low-inclination orbits (about 35 degrees) concentrating on the latitudes near China; the same amateur source estimated gaps of about 22 minutes with nine satellites, and notes its stated mission ("electromagnetic environment" experiments) and true purpose are uncertain. ([SatelliteObservation 2017/2019](https://satelliteobservation.net/2017/12/03/the-yaogan-30-high-revisit-constellation/))
- Caverley (2025) treats satellites as the single most important factor in the whole chain: he concludes that "Chinese wartime space capabilities play a greater role in kill-chain effectiveness than any piece of territory," and reports a claim of "almost constant" Yaogan-30 coverage as a cited claim, not a verified figure. ([TNSR 2025](https://tnsr.org/2025/06/so-what-reassessing-the-military-implications-of-chinese-control-of-taiwan/))
- Weakness repeatedly cited: ground processing and fusion. Erickson (2011) quotes a US admiral that China "likely has" the ground processing needed, but that fusion "probably remains a challenge", and notes that most satellites were run by non-military organisations with unclear wartime handover. ([Jamestown 2011](https://jamestown.org/satellites-support-growing-pla-maritime-monitoring-and-targeting-capabilities/))

**(b) Over-the-horizon radar.**
- Skywave radar bounces high-frequency signals off the ionosphere to see thousands of kilometres. Wikipedia's summary of open literature gives range resolution of 20 to 40 km and bearing accuracy of 2 to 4 km, and says "even a 2 km accuracy is useful only for early warning, not for weapons fire". It notes "a number of" such radars are reported in China. ([Wikipedia: Over-the-horizon radar](https://en.wikipedia.org/wiki/Over-the-horizon_radar))
- Performance changes with the ionosphere, time of day and the sunspot cycle; the operator must keep shifting frequency. ([same](https://en.wikipedia.org/wiki/Over-the-horizon_radar))
- Caverley: OTH radar is "more effective for the find rather than the fix link". ([TNSR 2025](https://tnsr.org/2025/06/so-what-reassessing-the-military-implications-of-chinese-control-of-taiwan/))
- Erickson (2009) names OTH radar and signals detection as part of China's "ground-and-space-based" sensor network. ([Jamestown 2009](https://jamestown.org/?p=29746))

**(c) Long-endurance drones and patrol aircraft.**
- Japanese defence reporting, relayed by the press, records repeated flights of Chinese long-endurance drones (BZK-005, TB-001, and the high-altitude WZ-7) through the East China Sea toward the Pacific, with Japanese fighters scrambled each time. Claims that they were tracking US carriers are analyst speculation. **[search snippet]** ([TWZ](https://www.twz.com/japanese-fighters-intercept-chinas-high-flying-wz-7-drone-for-first-time); [The Diplomat 2024](https://thediplomat.com/2024/06/japan-confirms-chinese-military-drone-flew-off-the-japanese-coast))
- Aircraft can *fix* well (their radar is close and accurate) but they are visible, slow and can be shot down. Honrada (Asia Times, January 2026) argues the H-6J bomber's YJ-12 shot depends on the datalinks passing targeting data to it; delayed or wrong data could leave a salvo "hitting empty water", and bombers may have to close in to get their own data if the satellite chain is compromised. ([Asia Times 2026](https://asiatimes.com/2026/01/chinas-ship-hunting-h-6j-has-a-vulnerable-kill-chain/))
- Caverley: without satellites, bombers with radar can still fix targets for standoff missiles, but the sensing "bubble" shrinks to roughly 400 to 600 km from Taiwan. ([TNSR 2025](https://tnsr.org/2025/06/so-what-reassessing-the-military-implications-of-chinese-control-of-taiwan/))

**(d) Submarines and seabed hydrophones.** Caverley treats undersea sensors as find-only: hydrophones are "not sufficiently accurate to fix targets"; submarines are mainly shooters that need a fix from elsewhere. ([TNSR 2025](https://tnsr.org/2025/06/so-what-reassessing-the-military-implications-of-chinese-control-of-taiwan/))

**(e) The maritime militia and fishing fleet.**
- Luo and Panter (2021): the militia's "primary role would likely be reconnaissance support"; boats must fit satellite terminals and shortwave radio to report beyond line of sight; without better sensors they are limited to visual identification. Small wooden or fibreglass boats give tiny radar returns, many do not broadcast AIS, and their civilian status makes them hard to tell apart from ordinary fishermen. ([CIMSEC 2021](https://cimsec.org/chinas-maritime-militia-and-fishing-fleets-a-primer-for-operational-staffs-and-tactical-leaders-pt-2/))
- Teaching point **[inference]**: these are cheap, numerous, slow-reporting and politically awkward to shoot. They are the purest example of a scout the defender cannot simply "drive off".

**(f) AIS and commercial data.** No source I read gave a PLA-specific account of using AIS. AIS matters mostly the other way round: warships usually do not broadcast it, so a radar contact with no AIS in a crowded lane is itself a clue. **[inference]** The Red Sea case (section 3) shows AIS used for target selection by a weaker actor.

**(g) The seeker and the terminal problem.**
- A 30-knot ship covers about 10 km in 10 minutes and may turn or stop, so the picture goes stale. ([FPRI 2021](https://www.fpri.org/article/2021/05/chinas-anti-ship-ballistic-missile-capability-in-the-south-china-sea/))
- Radar seekers can be fooled by manipulating radar cross-section; infrared seekers by heat decoys; optical seekers by cloud and darkness; and the plasma that forms around a re-entering warhead can blind the seeker. Blanketing an area raises the risk of hitting neutral ships. ([FPRI 2021](https://www.fpri.org/article/2021/05/chinas-anti-ship-ballistic-missile-capability-in-the-south-china-sea/))
- Erickson (2009): targeting "the biggest reflection" tends to pick the largest ship, not necessarily the right one. ([Jamestown 2009](https://jamestown.org/?p=29746))

### 1.3 Where published analysts think the chain is slow or unreliable

| Problem | What the source says |
|---|---|
| Fusion | Fusing many feeds into one picture is "a major technical problem"; the 2017 theatre-command reorganisation and dual command with political commissars add organisational friction. ([FPRI](https://www.fpri.org/article/2021/05/chinas-anti-ship-ballistic-missile-capability-in-the-south-china-sea/)) |
| Seams between services | Risk of "stovepipes" between the rocket force and the navy; who sits in the decision loop and how long launch takes are open questions. ([Jamestown 2009](https://jamestown.org/?p=29746)) |
| Range | Longer missile range demands more precise and fresher ISR; the South China Sea is likely the first area where fidelity is good enough. ([FPRI](https://www.fpri.org/article/2021/05/chinas-anti-ship-ballistic-missile-capability-in-the-south-china-sea/)) |
| Space dependence | Without satellites the chain collapses back toward the coast. ([TNSR](https://tnsr.org/2025/06/so-what-reassessing-the-military-implications-of-chinese-control-of-taiwan/)) |
| Testing | No public record of an integrated over-water test was known to Erickson in his USCC testimony. **[search snippet; PDF not read]** ([USCC](https://www.uscc.gov/sites/default/files/Erickson_Testimony.pdf)) |
| Datalinks | The relay of targeting data to shooters is the most attackable node. ([Asia Times 2026](https://asiatimes.com/2026/01/chinas-ship-hunting-h-6j-has-a-vulnerable-kill-chain/)) |
| Counter-trend | FPRI notes US EMCON is being retrained but its effect "may be dwindling" in the South China Sea as Chinese sensors multiply; China can compensate with bigger salvos and mixed seekers, at the price of magazine depth and collateral risk. ([FPRI](https://www.fpri.org/article/2021/05/chinas-anti-ship-ballistic-missile-capability-in-the-south-china-sea/)) |

A US Space Force general has described China's network as moving from a "kill chain" to a "kill web" (many alternative paths), which would be more resilient to losing one node. **[search snippet]** ([Yahoo/press report](https://www.yahoo.com/news/more-complicated-kind-kill-chain-182041967.html))

---

## 2. Russia and the Soviet Union

### 2.1 The concept: reconnaissance-strike complex

- In Soviet usage, a reconnaissance-strike complex links sensors, decision-makers and long-range weapons so a target is struck almost as soon as it is detected. Milan Vego's study is summarised as saying the complex is assembled for a task, not a permanent organisation, that the Soviet Navy was the first service to build one, and that its sensor base was the ocean surveillance system: satellites, long-range aircraft and submarines. Doctrine called for striking "without any delay" after detection and stressed reliable communications. **[search snippet; DTIC PDF not read]** ([DTIC ADA231900](https://apps.dtic.mil/sti/pdfs/ADA231900.pdf)) Marshal Ogarkov is associated with the wider concept in the 1980s. **[search snippet]**
- The *reconnaissance-fire* complex is the shorter-range, artillery-scale version. **[unverified]**

### 2.2 Legenda: the satellites

- Two satellite types: US-A, a radar satellite powered by a small nuclear reactor (1965-1988), and US-P, a passive ELINT satellite (1974-2006). Their main job was locating enemy ships to give targeting data to anti-ship missiles. ([Hendrickx, The Space Review 2021](https://thespacereview.com/article/4154/1))
- Why a nuclear reactor: radar echo strength falls with the fourth power of distance, so the radar had to fly low; large solar panels would have dragged the satellite down quickly and are useless in the earth's shadow. ([Wikipedia: US-A](https://en.wikipedia.org/wiki/US-A))
- Cost shown in public: Kosmos 954 failed to boost its reactor into a disposal orbit and scattered radioactive debris over northern Canada in January 1978. ([Wikipedia: US-A](https://en.wikipedia.org/wiki/US-A))
- The system became operational as "Legenda" in 1978 and is now non-functional. ([Wikipedia: Legenda](https://en.wikipedia.org/wiki/Legenda_(satellite_system)))
- The Oscar-class submarine received data from the ocean-surveillance satellites through a dedicated antenna (NATO name "Punch Bowl"). ([Wikipedia: Oscar class](https://en.wikipedia.org/wiki/Oscar-class_submarine))
- Teaching point **[inference]**: satellites in low orbit pass on a predictable timetable. The defender knows when to be silent. That is the core of the Cold War EMCON game.

### 2.3 Aircraft and helicopters as mid-course targeting relays

- **Tu-95RTs "Bear-D"**: a long-range bomber converted to maritime reconnaissance and targeting with a large under-fuselage radar, part of the "Uspekh" (Success) targeting system. It found ships and passed targets to missiles launched by ships and submarines; over time its role shifted from guiding missiles directly to finding and cueing targets. Retired in the early 1990s and replaced by satellites. ([Kopp, Air Power Australia 2007/2012](https://ausairpower.net/APA-Sov-ASuW.html); [Wikipedia: Tu-95](https://en.wikipedia.org/wiki/Tupolev_Tu-95))
- **Ka-25Ts "Hormone-B" helicopter**: an over-the-horizon targeting version with a larger radar and a datalink to pass targets to missile ships beyond their own radar horizon. FAS lists it as "OTH targeting" with "Big Bulge radar, ESM data link". ([FAS](https://man.fas.org/dod-101/sys/ac/row/ka-25.htm)) A secondary source says Kiev- and Kirov-class ships carried three, others one; another says the P-500 Bazalt (Slava's original missile) received mid-course correction from Bear-D, Hormone-B and later the Ka-31. **[search snippet]** Production numbers conflict between sources.
- **P-700 Granit** (Oscar submarines, Kirov battlecruisers, the carrier Kuznetsov): Wikipedia lists Legenda as its external targeting aid, "believed to be nonfunctional" after the Soviet collapse; when fired in a group of 4 to 8, one missile reportedly flies higher to find targets and shares them by datalink, with another taking over if it is shot down. Wikipedia notes these salvo claims "received some doubts". ([Wikipedia: P-700](https://en.wikipedia.org/wiki/P-700_Granit))
- Teaching point **[inference]**: a missile with 500 km reach fired from a ship whose radar sees 30 km is useless without a scout. The scout (a slow Bear, a helicopter) is the most exposed and most valuable piece. Killing it is the cheapest defence.

### 2.4 Current state

- Liana is the successor. Lotos-S satellites are passive SIGINT. Pion-NKS combines ELINT with a radar and is "the naval component". ([Hendrickx 2021](https://thespacereview.com/article/4154/1); [Gunter's Space Page](https://space.skyrocket.de/doc_sdat/pion-nks.htm))
- Hendrickx (April 2021): only two Lotos satellites were operational; one test satellite had an antenna failure; another had an irreparable data-transmission failure; Russia "currently does not have any radar reconnaissance satellites in orbit"; only radar can find ships keeping radio silence; there is a single military data-relay satellite, which limits real-time delivery; aircraft and ships cannot fill the gap; current numbers cannot give full-time coverage or accurate targeting of moving ships, especially for long-range missiles like Tsirkon. ([The Space Review](https://thespacereview.com/article/4154/1))
- Two months later, the first Pion-NKS (Kosmos 2550) launched on 25 June 2021; images suggest only one of its radar antennas deployed; a second is listed as "planned for 202x". ([Gunter's Space Page](https://space.skyrocket.de/doc_sdat/pion-nks.htm))
- On Tsirkon (Zircon): Kaushal (RUSI, 2023) argues the plasma layer at hypersonic speed makes external guidance and the missile's own active seeker "extremely difficult", so it probably has to slow down to find a moving ship, and that warning from airborne sensors could make it more vulnerable than often assumed. ([RUSI 2023](https://rusi.org/explore-our-research/publications/commentary/zircon-how-much-threat-does-russias-hypersonic-missile-pose))
- Russian coastal Bastion batteries (Oniks missiles) are described as paired with coastal and OTH radars; how well dispersed Russian sensors share data is described as unclear. **[search snippet]**
- Teaching point **[inference]**: a Slava or Oscar today has longer-ranged missiles than in 1985 and a thinner scouting system than in 1985. Its effective reach is set by its scouts, not its missiles.

---

## 3. Historical and recent cases

Each: what happened, the lesson, and a scenario idea.

### 3.1 Latakia, 7 October 1973
- Israeli Sa'ar missile boats met Syrian Osa and Komar boats whose Styx missiles had about twice the range of Israel's Gabriel. Israeli helicopters carrying ESM, chaff and echo-enhancers climbed to be seen by Syrian shore radar and acted as decoys; ships fired chaff rockets and used electronic countermeasures. Eight to twelve Styx were fired at long range and all missed; Israel then closed and sank the Syrian boats with no losses. Missiles fired from inside Latakia harbour hit two foreign merchant ships. ([Wikipedia](https://en.wikipedia.org/wiki/Battle_of_Latakia))
- **Lesson**: range is worth nothing if the seeker can be fooled; deception lets the shorter-ranged side survive the first salvo and fire its own. Also: neutral shipping takes the misses.
- **Scenario**: Blue is out-ranged; it has helicopters with decoy and echo-enhancer pods. Score survival of the first enemy salvo, then the counter-attack. Neutral merchants anchored nearby.

### 3.2 Falklands, 4 May 1982: HMS Sheffield
- An Argentine Neptune patrol aircraft found the British ships, rechecked their positions over three hours, then climbed and passed positions to two Super Etendards. The jets flew low, popped up twice to find the targets with their own radar, and fired Exocets from about 20 to 30 miles. Sheffield's radar warning receiver did detect the aircraft but was blocked by an unauthorised satellite-communications transmission; Glasgow sent a warning that Sheffield did not act on. ([Wikipedia](https://en.wikipedia.org/wiki/HMS_Sheffield_(D80)))
- **Lesson**: the whole Argentine chain was one old patrol plane and two jets, but it ran slowly and patiently and the victim's picture was worse. Your own transmissions can blind your own listening. A warning not acted on is no warning.
- **Scenario**: Red has one slow scout aircraft that must be found and driven off within a time window; Blue's satellite link and its ESM cannot both be used at once.

### 3.3 Falklands, 25 May 1982: Atlantic Conveyor
- Two Super Etendards approached from the north and fired two Exocets from about 30 miles at the carrier group. Escorts including Ambuscade fired chaff. The missiles struck the container ship Atlantic Conveyor (naval-history.net says one hit; Wikipedia says both), which had no defences; ten helicopters including three Chinooks were lost. ([naval-history.net](https://naval-history.net/F47-HMS_Coventry-MV_Atlantic_Conveyor_sunk.htm); [Wikipedia](https://en.wikipedia.org/wiki/SS_Atlantic_Conveyor))
- Whether the Argentines aimed at a carrier and the seekers were drawn off by chaff onto the next large return is argued in secondary accounts but not settled. **[search snippet]** ([National Interest](https://nationalinterest.org/node/209295))
- **Lesson**: soft kill does not destroy the missile, it moves it. Something else in the basket gets hit. Identification by the missile is crude.
- **Scenario**: when the player fires chaff, the game shows where the missile goes next. Escorting an undefended merchant becomes a real dilemma.

### 3.4 USS Stark, 17 May 1987
- An Iraqi aircraft (reported later as a modified Falcon 50 business jet, initially identified as a Mirage F1) fired two Exocets at the frigate. Stark tracked the aircraft and radioed warnings, but did not go to general quarters, the close-in gun stayed on standby and decoys were not fired; ESM detected the missile only seconds before impact. 37 sailors died. Iraq said the pilot mistook the ship for an Iranian tanker. An AWACS saw it, but the Saudi controllers it called could not order a sortie. ([Wikipedia](https://en.wikipedia.org/wiki/USS_Stark_incident))
- **Lesson**: detection is not the same as recognising hostile intent. The attacker's identification was also bad. Rules of engagement and the authority to act are links in the chain.
- **Scenario**: grey-zone patrol in a tanker war. Aircraft of uncertain nationality fly near; the player must set readiness and decide when to warn, illuminate or fire, knowing that a mistake in either direction is scored.

### 3.5 Operation Praying Mantis, 18 April 1988
- After USS Samuel B. Roberts struck a mine, the US struck Iranian oil platforms and fought Iranian ships. The fast attack craft Joshan fired a Harpoon at USS Wainwright's group; it was lured away by chaff, and Joshan was sunk. A-6 aircraft on patrol found the frigate Sahand, which was sunk; Sabalan was crippled and the attack deliberately stopped. Iranian speedboats hit merchant ships and a rig during the day. ([Wikipedia](https://en.wikipedia.org/wiki/Operation_Praying_Mantis))
- **Lesson**: aircraft are the scouts that find small ships in crowded water; warnings and a chosen stopping point are part of controlling escalation.
- **Scenario**: limited-objective retaliation with a list of permitted targets, merchant traffic everywhere, and a penalty for going beyond the objective.

### 3.6 Cold War carrier deception: Ocean Venture 81, NORPAC 82, FleetEx 83
- Angevine's *Naval War College Review* article traces US Navy dispersed operations under EMCON from 1956 to 1972 and argues the principles may still work against today's anti-ship missile threat and attacks on networks. Full text not read. ([NWC Review 2011 abstract](https://digital-commons.usnwc.edu/nwc-review/vol64/iss2/6))
- Ocean Venture 81 included carriers Eisenhower and Forrestal trying to reach the Norwegian Sea while submarines hunted them; whether they got through unscathed is disputed in contemporary accounts. **[search snippet]** ([CIA reading room item](https://www.cia.gov/readingroom/node/1869761))
- FleetEx 83-1 (29 March to 17 April 1983): three carriers (Enterprise, Midway, Coral Sea), about 40 ships and 300 aircraft near the Aleutians, intended to provoke a Soviet response so US forces could study it. ([Wikipedia](https://en.wikipedia.org/wiki/FleetEx_%2783-1))
- A hobbyist page claims that in NORPAC 82 the carrier force spread out to avoid identification and "provided expected results consistent with something else". **[unverified; hobbyist account]** ([navweaps](https://navweaps.com/index_tech/tech-031.php)) The widely repeated story that the carriers went undetected for days under radio silence is **[unverified]**: I could not reach a primary account.
- **Lesson**: a fleet hides by being silent at the right times, spreading out so no single formation looks like a carrier group, and sometimes by looking like something else. The cost is a fleet that cannot easily talk to itself.
- **Scenario**: Blue must move a carrier group across 1,000 km while Red's satellites pass on a published timetable. Silence windows, decoy groups and merchant lanes are the tools.

### 3.7 INS Hanit, 14 July 2006
- Off Lebanon, a Hezbollah anti-ship missile (likely C-802; one account says a C-701 hit while a C-802 missed and struck another ship about 30 miles away) hit the Israeli corvette, killing four. The anti-missile systems were in standby because no missile threat was expected; a naval intelligence officer had warned that morning, but no warning was issued. ([Wikipedia](https://en.wikipedia.org/wiki/INS_Hanit))
- **Lesson**: the intelligence link failed before the sensor link. A non-state group fired from the shore with a simple targeting picture. The other ship hit shows a missile hitting whatever is in the basket.
- **Scenario**: blockade patrol with an intelligence report of uncertain reliability; the player chooses readiness levels that cost fuel, fatigue or detectability.

### 3.8 Moskva, 13-14 April 2022
- Two Ukrainian Neptune missiles, reportedly fired from shore near Odesa at about 60 to 65 nautical miles, hit the cruiser. Reports claim a Bayraktar TB2 drone distracted the crew or helped spot the ship; these claims are disputed. US officials said the US gave "a range of intelligence" but the decision was Ukrainian; the Pentagon said P-8 flights did not give targeting data. No record shows the ship used its air defences, chaff or jamming. ([Wikipedia](https://en.wikipedia.org/wiki/Sinking_of_the_Moskva))
- **Lesson**: a slow, predictable patrol near a hostile coast lets a modest chain (shore radar, a drone, partner intelligence) close. Big defences are no use if they are not ready.
- **Scenario**: Red patrols a fixed box off a coast; Blue has a small shore battery and one drone and must build a fix without losing the drone.

### 3.9 Ukraine's uncrewed surface vessels in the Black Sea, 2022-24
- Small boats with a camera, satellite link and warhead, operated by Ukrainian intelligence and security services; satellite communications allowed "human-in-the-loop navigation and targeting throughout the entire mission". They sank or destroyed landing ships, a missile corvette, a patrol ship and a minesweeper, with roughly ten boats lost for every kill. Russia moved its main ships to Novorossiysk and cut patrols; Russian aircraft are the main threat to the boats. The threat alone changed Russian behaviour. ([RUSI, Sutton 2024](https://rusi.org/explore-our-research/publications/commentary/uncrewed-platforms-have-been-critical-ukraines-success-black-sea))
- **Lesson**: the scout and the weapon can be the same cheap object; the link that matters is the satellite channel back to a human. Sea denial does not need a navy.
- **Scenario**: Red fleet in harbour, Blue with a dozen expendable boats and limited satellite bandwidth; Red's helicopters hunt them.

### 3.10 Houthi attacks in the Red Sea, 2023-25
- Campbell-James (Lowy, 2024): the Houthis can locate ships in the lanes; Iranian-linked ships (Saviz, Behshad) had radars mounted high enough to watch the lanes from about 100 km; small boats near targets were often reported before attacks; the Houthis "may not identify vessels correctly" and attacked ships with no link to their stated targets, including Chinese ships and tankers carrying Russian oil. Disrupting the intelligence function proved harder than destroying launchers. ([Maritime Executive / Lowy](https://maritime-executive.com/editorials/iran-s-shadow-hand-in-houthi-red-sea-attacks))
- The US reportedly conducted a cyber operation against the Behshad in February 2024. **[search snippet]** ([Lieber Institute](https://lieber.westpoint.edu/targeting-iranian-spy-ships/))
- The defence: by January 2025 US ships had fired 220 missiles (120 SM-2, 80 SM-6, 20 others) and 160 5-inch shells in 380 engagements; aircraft, helicopters and guns increasingly took cheaper shots; a US official called missiles against cheap drones "a terrible equation". ([Military.com 2025](https://www.military.com/daily-news/2025/01/15/navys-fight-red-sea-used-220-missiles-officials-say-thats-changing.html))
- **Lesson**: a crude find-and-shoot chain with poor identification can still close a sea lane; defence works but drains magazines; the cheapest place to break the chain is the scout.
- **Scenario**: convoy escort with a finite magazine and a hidden spotter ship somewhere in the traffic; the player wins by finding the spotter, not by shooting every missile.

---

## 4. Anti-scouting: how a fleet avoids being found

Hughes defines anti-scouting as "denying the enemy tracking and targeting information", and his central rule is "attack effectively before the enemy does so". ([Hughes, CIMSEC reprint 2019](https://cimsec.org/naval-tactics-and-their-influence-on-strategy-pt-1/)) Humayun (2018) describes the "scouting battle" and says electronic warfare, deception and conventional weapons all contribute; effective anti-scouting needs dispositions that are hard to detect or classify, early warning, rapid identification, and firepower to kill enemy scouts. ([CIMSEC 2018](https://cimsec.org/sea-control-at-the-tactical-level-of-war/)) A CIMSEC summary of *Fleet Tactics* says doubling weapon range roughly squares the scouting requirement. **[search snippet; book not read]**

| Method | How it works (published concept) | What it costs the user |
|---|---|---|
| Radio and radar silence (EMCON) | ELINT satellites and aircraft only hear emitters; silent ships are invisible to them ([SatelliteObservation](https://satelliteobservation.net/2016/09/20/the-chinese-maritime-surveillance-system/)) | Own picture shrinks; a strike group "will become a force liability" with little awareness over the horizon; coordination over satellite networks may vanish ([War on the Rocks](https://warontherocks.com/2023/08/carrier-strike-groups-should-be-ready-to-go-dark-in-conflict/)) |
| Timing silence to satellite passes | Low-orbit passes are predictable ([SatelliteObservation](https://satelliteobservation.net/2016/09/20/the-chinese-maritime-surveillance-system/)) | Works only against known passes; useless against radar satellites, OTH radar or militia eyes **[inference]** |
| Dispersal | Spread so no group looks like a high-value formation (Angevine, abstract) | Weaker mutual air defence; harder to concentrate fire **[inference]** |
| Deception and decoys | Helicopters faking shore-radar returns at Latakia; chaff ([Latakia](https://en.wikipedia.org/wiki/Battle_of_Latakia)) | Platforms tied up; decoys move the missile onto something else (Atlantic Conveyor) |
| Hiding among merchant traffic | Low-resolution sensors cannot tell which return is which; seekers pick the largest return ([Jamestown 2009](https://jamestown.org/?p=29746)) | Neutral ships put at risk; legal and political cost; works both ways (militia hides too) |
| Driving off or killing scouts | Attrit reconnaissance platforms ([CIMSEC 2018](https://cimsec.org/sea-control-at-the-tactical-level-of-war/)) | Fighters must emit and fly; shooting reveals you; shooting a "fisherman" escalates **[inference]** |
| Interfering with communications | Network battle: jam, deceive, slow the enemy's decision cycle (concept only) ([CIMSEC 2018](https://cimsec.org/sea-control-at-the-tactical-level-of-war/); [Asia Times 2026](https://asiatimes.com/2026/01/chinas-ship-hunting-h-6j-has-a-vulnerable-kill-chain/)) | Jamming is itself an emission that can be located **[inference]** |

---

## 5. Summary table: link by link

| Link | China (as described) | Russia / Soviet (as described) | Where published analysis says it is weak | Game mechanic that shows it |
|---|---|---|---|---|
| **Find** (something is there) | Skywave OTH radar; ELINT satellites; militia boats; submarines and hydrophones | US-P ELINT satellites; Bear-D; today a few Lotos satellites | OTH accurate to only km to tens of km; ELINT blind to silent ships; militia limited to eyes | Coarse "area of probability" contacts from OTH and ELINT that never sharpen into a firing solution on their own |
| **Fix** (where, accurately) | SAR and optical satellites; drones; bombers with radar | US-A radar satellites (until 1988); Bear-D radar; Hormone-B; one Pion-NKS since 2021 | SAR cannot identify; optical blocked by cloud; aircraft are visible and shootable; Russia had no radar satellite 2006-2021 | A satellite pass timetable on the map; weather layer that disables optical passes; scouts that must close and can be shot |
| **Identify** (which ship) | Optical satellites; drones; militia eyes | Bear-D, helicopters | SAR and seekers favour the biggest return; Red Sea attackers hit the wrong ships | Track label shows "large surface contact" until identified; seekers take the largest return in the basket |
| **Track** (keep it fresh) | Revisit of combined constellations | Satellite passes; Bear-D on station | Gaps up to ~4.7 hours in one open model; a 30-knot ship moves ~250 km | Track uncertainty grows visibly with time since last update; the missile's basket drawn against it |
| **Fuse and decide** | Theatre-command fusion centres | Navy command post; "strike without delay" doctrine | Fusion "a major technical problem"; service stovepipes; unclear authority | A command delay timer before Red can fire; delay grows if a relay or command node is jammed or destroyed |
| **Relay to shooter** | Datalinks to bombers, ships, rocket force | Bear-D or helicopter relay; satellite downlink to Oscar | Datalinks are the most attackable node; Russia has one relay satellite | Shooters fire only on a track that has been relayed; kill the relay aircraft and the salvo is fired on stale data or not at all |
| **Engage and terminal** | ASBM and cruise-missile salvos, mixed seekers | Granit/Vulkan/Oniks salvos with cooperative behaviour (disputed) | Seekers fooled by decoys and cross-section changes; plasma blinds hypersonic seekers | Chaff moves the missile to the next return; a merchant nearby can be hit |
| **Assess** | Satellites, aircraft | Aircraft | Slow; scouts must return to the scene **[inference]** | Battle damage reports with a delay and a confidence level; firing a second salvo early wastes missiles |
| **Defender's anti-scouting** | (US side) EMCON, dispersal, decoys, killing scouts | (US side, Cold War) EMCON timed to passes, deception | Each method has a cost in own picture, defence or escalation | Every anti-scouting choice in the UI shows both what it hides and what it costs |

### Notes for the designers (all **[inference]**)
- The game currently has no satellites, OTH radar or uncrewed craft (per [docs/SIMULATOR-RESEARCH.md](/Users/tje/newwarship/docs/SIMULATOR-RESEARCH.md), line 41). A satellite pass timetable and a coarse OTH contact type would add the two most-cited Chinese links cheaply.
- Represent Red's chain as discrete links each with a delay and an accuracy. Show the student, in the debrief, which link was the slowest and which was broken.
- Keep all figures at the level above: kilometres-scale OTH error, hours-scale satellite gaps, minutes-scale missile flight. That is enough to teach the shape of the problem.

---

## 6. Sources actually read (WebFetch), for checking

- RAND, Engstrom, *Systems Confrontation and System Destruction Warfare* (2018), summary page: https://www.rand.org/pubs/research_reports/RR1708.html
- Erickson, "Chinese ASBM Development: Knowns and Unknowns", Jamestown *China Brief* 9:13 (24 June 2009): https://jamestown.org/?p=29746
- Erickson, "Satellites Support Growing PLA Maritime Monitoring and Targeting Capabilities", Jamestown *China Brief* 11:3 (10 Feb 2011): https://jamestown.org/satellites-support-growing-pla-maritime-monitoring-and-targeting-capabilities/
- FPRI, "China's Anti-Ship Ballistic Missile Capability in the South China Sea" (May 2021): https://www.fpri.org/article/2021/05/chinas-anti-ship-ballistic-missile-capability-in-the-south-china-sea/
- Danby, "Carrier Strike Groups Should Be Ready to Go Dark in Conflict", War on the Rocks (29 Aug 2023): https://warontherocks.com/2023/08/carrier-strike-groups-should-be-ready-to-go-dark-in-conflict/
- Caverley, "So What? Reassessing the Military Implications of Chinese Control of Taiwan", TNSR 8:3 (20 June 2025): https://tnsr.org/2025/06/so-what-reassessing-the-military-implications-of-chinese-control-of-taiwan/
- Honrada, "China's ship-hunting H-6J has a vulnerable kill chain", Asia Times (22 Jan 2026): https://asiatimes.com/2026/01/chinas-ship-hunting-h-6j-has-a-vulnerable-kill-chain/
- Luo and Panter, "China's Maritime Militia and Fishing Fleets: A Primer ... Pt. 2", CIMSEC (6 Apr 2021): https://cimsec.org/chinas-maritime-militia-and-fishing-fleets-a-primer-for-operational-staffs-and-tactical-leaders-pt-2/
- gosnold, "The Chinese maritime surveillance system", SatelliteObservation (2016, updated 2021): https://satelliteobservation.net/2016/09/20/the-chinese-maritime-surveillance-system/
- "The Yaogan-30 high revisit constellation", SatelliteObservation (2017, updated 2019): https://satelliteobservation.net/2017/12/03/the-yaogan-30-high-revisit-constellation/
- Wikipedia, Over-the-horizon radar: https://en.wikipedia.org/wiki/Over-the-horizon_radar
- Hendrickx, "The status of Russia's signals intelligence satellites", The Space Review (5 Apr 2021): https://thespacereview.com/article/4154/1
- Krebs, Gunter's Space Page, Pion-NKS: https://space.skyrocket.de/doc_sdat/pion-nks.htm
- Kopp, "Soviet Maritime Reconnaissance, Targeting, Strike and Electronic Combat Aircraft", Air Power Australia (2007-2012): https://ausairpower.net/APA-Sov-ASuW.html
- FAS, Ka-25 Hormone: https://man.fas.org/dod-101/sys/ac/row/ka-25.htm
- Kaushal, "The Zircon: How Much of a Threat ...", RUSI (24 Jan 2023): https://rusi.org/explore-our-research/publications/commentary/zircon-how-much-threat-does-russias-hypersonic-missile-pose
- Wikipedia: Legenda, US-A, Oscar class, P-700 Granit, Tu-95, Slava class (URLs inline above)
- Hughes, "Naval Tactics and Their Influence on Strategy, Pt. 1", CIMSEC reprint (17 Dec 2019): https://cimsec.org/naval-tactics-and-their-influence-on-strategy-pt-1/
- Humayun, "Sea Control at the Tactical Level of War", CIMSEC (10 Sep 2018): https://cimsec.org/sea-control-at-the-tactical-level-of-war/
- Angevine, NWC Review 64:2 (2011), abstract page only: https://digital-commons.usnwc.edu/nwc-review/vol64/iss2/6
- Wikipedia: HMS Sheffield, SS Atlantic Conveyor, Battle of Latakia, Operation Praying Mantis, USS Stark incident, FleetEx '83-1, INS Hanit, Sinking of the Moskva (URLs inline above)
- naval-history.net, Coventry and Atlantic Conveyor: https://naval-history.net/F47-HMS_Coventry-MV_Atlantic_Conveyor_sunk.htm
- Sutton, "Uncrewed Platforms Have Been Critical to Ukraine's Success in the Black Sea", RUSI (20 Aug 2024): https://rusi.org/explore-our-research/publications/commentary/uncrewed-platforms-have-been-critical-ukraines-success-black-sea
- Campbell-James, "Iran's shadow hand in Houthi Red Sea attacks", Lowy Interpreter via Maritime Executive (Sep 2024): https://maritime-executive.com/editorials/iran-s-shadow-hand-in-houthi-red-sea-attacks
- Toropin, "Navy's Fight in Red Sea Used 220 Missiles ...", Military.com (15 Jan 2025): https://www.military.com/daily-news/2025/01/15/navys-fight-red-sea-used-220-missiles-officials-say-thats-changing.html

**Could not reach or read:** globalsecurity.org (403, including the Soviet ocean surveillance and Liana pages), usni.org and its blog (403), history.navy.mil (DNS failure), nasaspaceflight.com (403), the Wayback Machine (blocked for this tool), and every PDF (Erickson and Dahm USCC testimonies, CRS reports, CASI kill-chain paper, Vego's DTIC study, Angevine full text). Wikipedia has no working page for Liana or Lotos-S (404).
