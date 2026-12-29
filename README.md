# RITON website

The front page switches between three things: the website (`website/`), and the two homepage designs it grew from, Signal (`riton-ideas/particles/`) and The Lens (`riton-ideas/glass/`).

## The website (`website/`)
36 pages following the first-release site map: Signal is the homepage, The lens is the Product page, and both looks carry through the rest. The menu has no bar; it sits on each page's background. Edit the words in `tools/website/pages.py` and the menu or footer in `tools/website/parts.py`, then run `python tools/website/build.py`, which also checks every internal link. Don't edit the HTML in `website/` by hand.

Everything below is earlier work. It is no longer on the front page, but the folders are still here.

## Earlier: thirteen website directions

Thirteen complete home-page concepts for [riton.co.uk](https://riton.co.uk), each built from the same facts, cast and palette but from a different point of view. Plain HTML, CSS and JavaScript: no build step.

On any of these versions, use the switcher at the bottom of the page, or press `[` and `]`, to move between them.

| # | Folder | Direction | Motion |
|---|---|---|---|
| 1 | `v1-buyers-case` | The Buyer's Case: B2B, cost-of-silence calculator, dashboard, comparison | Static + interactive |
| 2 | `v2-heard` | Heard, never named: the promise as a scroll manifesto | Scroll story |
| 3 | `v3-gallery` | Portraits of the Unsaid: exhibition catalogue | Static |
| 4 | `v4-look-up` | Look Up: dusk to night, comments become constellations | Heavy scroll, canvas |
| 5 | `v5-every-room` | Every Room: building cross-section that lights up floor by floor | Sticky scroll |
| 6 | `v6-times` | The RITON Times: broadsheet front page | Static |
| 7 | `v7-letter` | The Redacted Letter: identifying details blacked out as you scroll | Scroll-triggered |
| 8 | `v8-terminal` | Signal Terminal: ASCII portraits, live feed, CLI pricing | Live ticker |
| 9 | `v9-conversation` | The Conversation: the whole page is one chat thread | Scroll-revealed chat |
| 10 | `v10-paper-riot` | Paper Riot: ransom-note collage, physics desk of notes around the 3D R | Physics (three.js + cannon-es) |
| 11 | `v11-dot-matrix` | Dot Matrix: dithered particle film, people → noise → R → plan → people | Scroll-driven particles |
| 12 | `v12-foil` | Foil: live chrome R, holo trading cards, liquid-glass lens | Pointer + live 3D |
| 13 | `v13-everything` | Everything at Once: Noise → Signal → Plan → Change, every aesthetic in one four-act film | Four-act scroll film |

## Shared files
- `shared/switcher.js`: the floating version switcher on every page.
- `shared/img/geo-1…5.png`, `orbit-1…5.png`: the cast, cut from the two character sheets (`source-geo.jpg`, `source-orbit.jpg`). Replace them with higher-resolution PNGs under the same names to upgrade every version at once.
- `shared/3d/`: made in Blender 5.3 by `tools/riton_blender.py` (the R extruded from the logo as `r.glb`, Cycles renders of a chrome and a holo R, and the paper diorama). Re-run with `blender -b -P tools/riton_blender.py -- shared/img shared/3d`, then compress the PNG renders to the `.jpg`/`.webp` files the pages use.
- `shared/morph.js`: the particle sampler and morph used by versions 11 and 13.
- `shared/img/logo-*.png`, `pattern.png`, `shared/how-it-works.mp4`: brand assets from the live site.

## Content
Prices, the 40% opening offer, the January 2027 launch, the stats and their sources are copied from riton.co.uk. Example findings, names and quotes are illustrative and labelled as such. Sign-up, sign-in, demo, FAQ and legal links point at the live site and app.

Every page respects `prefers-reduced-motion` and is marked `noindex`.

## The full website (`riton/`)
`riton/` is a complete multi-page site in the winning "Terra Cognita" (survey map) direction: home, how it works, pricing, trust, FAQ and contact. A blind three-person jury chose it from six concepts that separate agents built independently. To run it and see the launch checklist, read `riton/README.md`. The research, claims register, random seed, concepts, jury, design system and QA reports are in `docs/riton-redesign/`.

## Seven homepage ideas (`riton-ideas/`)
Seven homepages, each built around one interaction and all following the same section order: Nine make one (`nine/`), One sentence (`sentence/`), Two views (`two-views/`), Everything's fine (`all-fine/`), Signal (`particles/`), The lens (`glass/`) and Clay (`../riton-home/`). Each opens on its own.

No build step or libraries. Fonts are in `riton-ideas/shared/` with their licences. The Blender scenes are `tools/riton_clay.py` (Clay) and `tools/riton_two_views.py` (Two views). Comments, findings and characters are invented examples and labelled as such.
