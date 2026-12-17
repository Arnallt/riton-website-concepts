# RITON: nine website directions

Nine complete home-page concepts for [riton.co.uk](https://riton.co.uk), each built from the same facts, cast and palette but from a different point of view. Plain HTML, CSS and JavaScript: no build step.

**Live preview:** open `index.html` (the hub), or the GitHub Pages link for this repo. On any version, use the switcher at the bottom of the page, or press `[` and `]`, to move between them.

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

## Shared files
- `shared/switcher.js`: the floating version switcher on every page.
- `shared/img/geo-1…5.png`, `orbit-1…5.png`: the cast, cut from the two character sheets (`source-geo.jpg`, `source-orbit.jpg`). Replace them with higher-resolution PNGs under the same names to upgrade every version at once.
- `shared/img/logo-*.png`, `pattern.png`, `shared/how-it-works.mp4`: brand assets from the live site.

## Content
Prices, the 40% opening offer, the January 2027 launch, the stats and their sources are copied from riton.co.uk. Example findings, names and quotes are illustrative and labelled as such. Sign-up, sign-in, demo, FAQ and legal links point at the live site and app.

Every page respects `prefers-reduced-motion` and is marked `noindex`.
