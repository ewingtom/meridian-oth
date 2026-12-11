# Per-class hull models

Each real class can have its own 3-D model, generated from a short JSON description by
`shipgen.py` in headless Blender. The models carry no textures: the game's renderer reads the
**material names** and paints, weathers and wets each surface itself (`UnitView._polish`).

```bash
node scripts/models-build.mjs                 # build every spec -> public/assets/models/<spec>.glb
node scripts/models-build.mjs ru_cg_slava --preview   # one spec, plus check renders in tools/models/preview/
node scripts/navaldb-build.mjs                # classes pick up their new hulls
```

A hull shared with another navy through `"also"` keeps one spec: the renderer paints `DeckRed`
red-brown only on Russian ships and as grey non-skid on anyone else's.

A spec file is named after the class id in lower case (`ru_cg_slava.json` models `RU_CG_SLAVA`).
`"also": ["ID", ...]` lets sister classes share the hull. A class with no spec keeps the stand-in
model its mapping entry names.

## Where things go

Everything is placed by `t`, `y`, `z`:

- `t` — fraction of the hull length **from the stern (0) to the bow (1)**
- `y` — metres to starboard of the centreline (`"mirror": true` adds the port twin)
- `z` — metres above the waterline; normally left out, in which case the fitting sits on the
  weather deck at that station, or on top of the block named by `"on"`; `"lift"` raises it further
- `yaw` — degrees, turning the fitting to starboard (180 faces it aft); `pitch` — degrees, nose up;
  `roll` — degrees about its own fore-and-aft axis (to lay a panel on a sloping side)

Fittings point **forward** by default.

## Surface ships

```jsonc
{
  "name": "RU_CG_SLAVA",                 // class id in the database
  "basis": "what the layout was taken from, and the features that make the class recognisable",
  "hull": {
    "L": 186.4, "B": 20.8, "T": 8.4,     // length overall, beam, draught: from the database
    "deck": [[0, 4.9], [0.165, 4.9], [0.167, 7.7], [0.6, 7.9], [1.0, 12.4]],
                                         // weather-deck height above the waterline along t;
                                         // two points close together make a step (a break of forecastle)
    "beam": { "transom": 0.74, "max_from": 0.3, "max_to": 0.62, "stern_pow": 2.0, "bow_pow": 2.2 },
                                         // transom width as a fraction of beam; where full beam starts and
                                         // ends; how full the ends are (higher bow_pow = fuller bow)
    "flare": 0.34,                       // how much narrower the bow is at the waterline than at the deck
    "tumblehome": 0.0,                   // deck edge drawn in by this fraction (stealth hulls: 0.05-0.12)
    "knuckle": [4.6, 0.55],              // optional chine: height, and how much of the flare lies below it
    "rake_bow": 13.0, "rake_stern": 1.0, // metres the stem and transom lean
    "boot": 0.9,                         // height of the black boot-topping band
    "deck_mat": "DeckRed",               // Deck_NonSkid (default), DeckRed (Russian), DeckGreen
    "sonar_dome": { "t": 0.9, "r": 2.3, "len": 9.0 }
  },
  "flight_deck": {                       // carriers and assault ships only
    "z": 19.5, "thick": 3.5,
    "outline": [[0.0, 14, 16], [0.3, 34, 36], [0.7, 34, 30], [1.0, 14, 14]],   // [t, metres to port, metres to starboard]
    "ski_jump": [0.84, 6.0]              // optional: from this t, rising this many metres
  },
  "blocks": [                            // superstructure, built bottom-up
    { "id": "main", "t": [0.40, 0.765], "w": 8.6, "w_top": 8.2, "h": 2.7, "walk": true },
    { "id": "bridge", "t": [0.655, 0.76], "on": "main", "w": 10.5, "w_top": 9.6, "h": 5.4,
      "rake_f": 1.2, "rake_a": 0.4, "windows": { "at": 0.74, "h": 1.0, "len": 6.0 } }
  ],
  "fittings": [ { "type": "gun", "t": 0.868, "twin": true, "barrel": 7.6 } ]
}
```

Block keys: `t` [aft, fwd]; `w`, `w_top` (sloped sides); `w_f`, `w_top_f` (narrower at the forward
end); `h`; `y` (offset, e.g. a carrier island); `on` (id of the block it stands on; `"flight_deck"`
for an island) or `z0`; `rake_f` / `rake_a` (metres the fore and aft faces lean in); `chamfer`
(cut corners in plan); `windows` (the band follows a house that narrows forward); `walk` (non-skid
top) or `top_mat`; `mat`; `doors` — panels lying on the fore or aft face, for hangar doors and
shutters: `[{ "face": "aft", "w": 6, "h": 5, "y": -3.3, "z": 0 }]`.

`sonar_dome` also takes `proud` (how far the dome stands below the keel, as a fraction of its radius).

### Fittings

| type | what it is | main keys |
|---|---|---|
| `bulwark` | solid bulwark standing on the deck edge and following its curve, both sides; run to `t` 1 and it closes at the stem | `t [from, to]`, `h` (forward end), `h_aft`, `flare`, `sides` |
| `tower` | plated tapering mast (Soviet pyramid, enclosed stealth mast) | `h w l taper lean platforms[[frac, overhang]] yards[[frac, span]] pole`; `faces {at, w, h, sides}` lets fixed array faces into its four sloping sides; `lattice_top {h, taper, bays, yards, pole}` stands a lattice on top |
| `lattice` | open lattice mast | `h w l taper bays platforms yards pole` |
| `pole`, `whips` | pole mast; whip aerials | `h r` / `n h gap` |
| `radar_planar` | flat array(s) on a turning pedestal (Fregat "Top Plate", Type 382) | `w h ped tilt double` |
| `radar_mesh` | big open-mesh antenna ("Top Pair", "Top Sail", SPS-49) | `w h ped double` |
| `radar_bar` | small navigation / surface-search bar | `w ped` |
| `radar_yagi` | long-wave dipole array (Type 517) | `w h n` |
| `array_face` | fixed phased-array face on a bulkhead | `w h tilt cut` (use `yaw` 45 + `mirror`); positive `tilt` leans the face **back** |
| `dome`, `ball` | radome on a drum; ball radome on a stalk | `r ped` |
| `director` | fire-control director | `r ped twin`; `style`: `dish` (default), `dome` (hemispherical illuminator: Front Dome, Type 345), `slab` (turret with a flat array face: Cross Sword, Tomb Stone, Flap Lid; `w h l`, `top` = span of a search antenna on its roof) |
| `funnel` | funnel with black cap | `l w h rake taper uptakes[]`; `cant` = degrees leaning outboard (paired funnels) |
| `gun` | gun house and barrel(s) | `w l h barrel cal twin round elev` |
| `ciws` | close-in weapon | `style`: `ak630`, `duet` (AK-630M-2), `kashtan`, `pantsir`, `palash`, `730`, `1130`, `phalanx`, `ram` (RAM / HHQ-10 box launcher; `cells` 8, 21 or 24) |
| `tubes` | inclined launch canisters | `n rows r len elev`; `boxed` (square canisters) or `framed` (one box launcher with the muzzles showing: Rastrub, Moskit) |
| `vls` | field of launcher hatches | `rows cols cell gap round group group_gap`; `cell_l` / `cell_w` for hatches that are not square |
| `arm_launcher` | single / twin-arm missile launcher | `twin elev` |
| `rbu`, `torpedo_tubes` | ASW rocket launcher; deck torpedo tubes | `n` |
| `box`, `cyl` | plain shapes for anything else | `l w h` / `p0 p1 r`; `mat` |
| `boat`, `rafts`, `crane` | boats under davits, life-raft canisters, crane | |
| `helipad`, `stripe`, `net` | deck markings, deck-edge rail | `r` / `l w` |
| `aircraft` | one parked aircraft | `style`: `jet`, `jet_folded`, `helo`, `e2`; `yaw` |
| `airwing` | a deck load of parked aircraft | `on`, `spots`: `[[t, y, yaw, style], ...]` |

## Submarines

```jsonc
{
  "name": "RU_SSN_AKULA", "kind": "submarine",
  "sub": {
    "L": 110.3, "D": 11.6, "W": 13.6,    // length, hull depth, hull width (a double hull is wider than deep)
    "freeboard": 2.3,                    // how much of the hull shows when surfaced
    "profile": [[0, 0.03], [0.4, 1.0], [0.84, 1.0], [1.0, 0.03]],   // hull radius along t (stern to bow)
    "casing": [0.3, 0.9, 2.6, 0.5],      // flat free-flood deck: from t, to t, half-width, height
    "sail": { "t": [0.49, 0.70], "h": 5.6, "w": 4.6, "rake_f": 7, "rake_a": 9, "nose": 0.5, "tail": 0.5,
              "taper": 0.7, "masts": [[0.5, 3.0]], "planes": [0.55, 7.0, 2.2, 0.5] },
    "bow_planes": [0.86, 9.0, 2.4],      // t, span, chord
    "tail": { "t": 0.055, "span": 13, "chord": 5.5, "upper": 6.4, "lower": 5.6,
              "pod": { "r": 1.25, "len": 8.5 }, "x_form": false },
    "prop": { "r": 2.4, "blades": 7, "pumpjet": false },
    "hatches": [[0.3, 0.45, 6, 3.2, 1.8]]   // missile hatches: from t, to t, count, y offset (0 = centreline), size
  }
}
```

## Material names

`Hull`, `Super`, `Deck_NonSkid`, `DeckRed`, `DeckGreen`, `BootTop`, `Keel_Antifoul`, `Glass`,
`Radome`, `ArrayFace`, `VLS_Hatch`, `DarkMetal`, `FunnelBlack`, `Mark_White`, `Mark_Red`,
`Mark_Yellow`, `SubHull`, `SubRubber`. Use these and no others; the renderer does not know any
other name and will paint it hull grey.

## Checking a model

`--preview` writes four renders per spec (`_profile`, `_top`, `_quarter`, `_stern`). The profile
is the one to hold against a published side drawing: mast heights, funnel position, where the
weapons sit along the deck. Aim for the silhouette and the handful of features a recognition
manual would name, not for rivets — these are seen from several hundred metres.
