# Concept 03: Terra Cognita

*Territory: cartography and unexplored territories. Written before the build; sections G (build notes) and H (self-critique) were updated after the screenshot rounds.*

## A. Creative thesis

Every leader already runs their organisation from maps: the org chart, the engagement survey, the review cycle, the town hall. Each one is a survey taken from one position, at one scale, on one day, and each leaves most of the ground blank. **RITON is a continuous survey of the territory your people walk every day.** It also borrows the most important rule in mapmaking: **generalisation protects detail.** On a good map, zooming out turns houses into a town, and no one's front door is printed on the sheet. RITON shows leadership the town, never the front door.

One line: *Most of your organisation is unmapped. RITON surveys it every week, and the people never come into focus.*

## B. Design philosophy, and how it differs from a conventional RITON redesign

- **The page is a survey sheet, not a landing page.** It has a neatline (map border), a graticule, sheet numbers, a title cartouche, a legend, a scale bar and a colophon. Each convention does a job: the legend explains privacy, the scale bar sets out pricing, the cartouche titles the hero.
- **Absence is information.** Cartographers mark what they haven't surveyed. Here, hatching means "deliberately not published", and blank paper means "unsurveyed". The visual language for privacy and for the problem comes from the same convention.
- **Precision over reassurance.** A conventional redesign would put a shield icon next to "100% anonymous". This one prints a legend: what is stored, where, for how long, and who sees it, including the caveats (small teams, the US AI transfer, the wellbeing exception).
- **No dashboard mockups, gauges or logo walls.** The only "product" visual is one finding, shown in full and labelled Illustrative example, sitting on a map.
- **The conventional version** has a dark hero with floating quote bubbles, three feature cards, a 2×3 icon grid and four pricing cards. This version replaces every one of those with a cartographic device that carries information.

## C. Brand identity

- **Visual language:** Ordnance Survey-style restraint. Linen paper, ink linework, contour lines in steel teal, diagonal hatch for "withheld", and triangulation-pillar triangles (△, the OS trig-point symbol) as waypoints. The triangle comes straight from the R mark's inner cut, so the brand mark and the map symbol are the same shape.
- **Logo:** `logo-steel.png` in the header, `logo-linen.png` in the dark colophon. The R mark is redrawn as SVG from the logo's geometry and used as the **north arrow** on every map sheet.
- **Typography:**
  - *Archivo* (variable, with a width axis). Semi-condensed bold for headlines. Expanded, letter-spaced caps for map labels, which is how cartographers set place names. Regular for body text at 17–18px.
  - *Source Serif 4 italic* **only** for annotations. This follows a real cartographic rule (water and natural features are set in italic), so the italic is a fixed role, not a random accent.
  - Tabular figures for every price and grid reference.
- **Colour system:** keeps the existing palette and gives each colour a cartographic role.
  - Paper `#F5F4EF`: the sheet.
  - Ink `#141C1F`: linework and text.
  - Steel teal `#2C7A8C`, with a darker `#1E5E6D` for text and links: charted ground (contours, surveyed features).
  - Deep sea `#07212C`: the colophon and final CTA, the "night sheet".
  - Gold `#D4A84B`: used **only** for the "you are here" marker and the opening-offer flag. It never carries body text, because its contrast on linen is too low.
  - Hatch grey `#8C8A83`: withheld or unsurveyed areas.
- **Grid and composition:** a 12-column grid with a visible graticule. Grid letters (A–L) run along the top neatline on desktop. Each section is a numbered sheet with a grid reference in its margin. Layouts are asymmetric (text column plus map plate), like an atlas spread.
- **Image treatment:** no photography, and the illustrated cast is not used. The page only contains generated vector maps, all marked as illustrative.
- **Graphic elements:** neatline with tick marks, contour lines, hatching, trig triangles, a dashed traverse route, a scale bar, the R-mark north arrow and a title cartouche.
- **Iconography:** none beyond map symbols. Each symbol is defined in a legend before it is used.
- **Motion philosophy:** *surveying reveals; it doesn't perform.*
  - Linework draws itself in once (line drawing).
  - The traverse route is scroll-driven and follows the reader through How it works.
  - The scale change is a continuity transition: the same sheet zooms in, so the reader never loses their place.
  - The nav's "you are here" marker moves like a layout animation.
  - Nothing else moves. With reduced motion everything is drawn in its final state, and the scale change crossfades instantly.
- **Interface details:** visible 3px gold-on-ink focus rings, 44px minimum targets, tabular numbers, curly quotes, and `text-underline-offset` on links.

## D. Website narrative

1. **First impression:** a survey sheet of "your organisation". Most of it is blank and labelled *Unsurveyed*; one small contoured patch is labelled *What reaches the leadership team*. Headline: "Most of your organisation is unmapped." The sub-line says what RITON is and who it is for.
2. **Understanding:** "Every instrument you use leaves something off the map." This is a legend-style table of surveys, reviews, town halls, 1:1s and exit interviews, and what each one omits.
3. **Proposition:** "The map is not the territory." Employees know the territory. RITON closes the distance between knowing and acting.
4. **Credibility through precision:** the scale map (the signature moment), then the full loop as a survey traverse, then the privacy legend with its caveats printed.
5. **Product:** one finding in full (Illustrative example): root cause, three-step plan, owner, timeline, metric and urgency.
6. **Ask:** the pricing scale bar, the opening offer and what happens after it, the questions, then "Survey the rest of your organisation" with Get started.

## E. Signature moment: "Change the scale"

A map plate of an illustrative organisation with a real zoom control (− / + and three labelled scale stops: Organisation, Team, One person).

- **Organisation:** prioritised findings appear as survey markers, and one is expanded in full.
- **Team:** contour density across team regions. Findings can name a team, but never a person.
- **One person:** the map zooms in, and the sheet fills with hatching and the cartographer's note *"Not drawn at this scale."* Managers and HR see synthesised findings, never individual submissions, and a single submission does not become a finding on its own.

The interaction teaches the privacy model by letting the buyer try to zoom in on a person and fail. It works by keyboard (radio group plus buttons) and with reduced motion (instant crossfade).

## F. Page architecture

| # | Section (sheet) | Purpose |
|---|---|---|
| — | Edition note (banner) | The opening offer, with the January 2027 end, linking to /pilot |
| — | Key-map navigation | The unusual nav: a locator strip of numbered sheets. Each tile fills as you read that section, and a gold "you are here" marker slides between them. On mobile it is a bottom locator bar that opens a full index sheet |
| 0 | Hero: "Your organisation, as currently mapped" | What RITON is, who it is for, and two CTAs |
| 1 | The gap | What leaders can't see, and why existing instruments miss it |
| 2 | Map ≠ territory | The proposition: from knowing to acting |
| 3 | Change the scale | Signature moment: aggregation as protection, with one finding in full |
| 4 | How it works: the traverse | The seven-station loop, from submission to visible change |
| 5 | Who sees what: the legend | Trust for employees, taken from CONTENT_AND_CLAIMS §E, caveats included |
| 6 | Pricing: the scale bar | Tiers set by employee count, monthly/annual, 40% opening offer, renewal terms |
| 7 | Marginal notes | FAQ and objections for buyers and employees |
| 8 | Final CTA and colophon | One ask, plus company details, legal links and the noindex build |

## G. Build notes

- **Files:** `index.html` (all copy), `styles.css`, and `main.js` (about 10 KB: map generation, nav, scale control, traverse, billing toggle). The only library is Motion 11.18.2 UMD from jsDelivr (about 22 KB gzipped). Fonts: Archivo and Source Serif 4 from Google Fonts.
- **Maps are generated:** contours come from a seeded PRNG plus Catmull-Rom curves, so every load is identical. They are `aria-hidden` or carry `<desc>` text, and every fact also appears in HTML.
- **CTAs:**
  - Get started → `app.riton.co.uk/signup`
  - Sign in → `/auth`
  - See the opening offer → `riton.co.uk/pilot`
  - Book a call → the Calendly link, labelled without a duration (B10)
  - Email and Enterprise → `hello@riton.co.uk`
  - Legal → `/legal#…`
- **Navigation:**
  - Desktop: a key map of six adjoining sheet tiles. Each fills as its section is read, and a gold "you are here" triangle slides under the active one (`aria-current="location"`).
  - Mobile: a bottom locator bar (mini tiles plus "Sheet 03 of 07 · How it works") opens a native `<dialog>` index sheet, which closes on Esc, the backdrop or a link.
- **Signature:** a radio group plus −/+ buttons. The zoom is a CSS transform transition. If a button disables itself, focus moves to the other one. The caption is `aria-live`. Strokes use `vector-effect: non-scaling-stroke`.
- **Reduced motion:** no line drawing (Motion isn't called), instant zoom and crossfade, and the traverse legs switch on per station instead of drawing.
- **Deliberately left out:**
  - The `how-it-works.mp4` video, because it shows the retired "£500 pilot, 90 days" banner (B11) and the chat's "can't be traced" line (D).
  - The illustrated cast, which fights the cartographic language.
  - Any stats (B13–B15), group-size thresholds (B6), health-score scale (B9), "live within 48 hours" (B17), ICO or certification claims, and any phone-gated contact form.

### Skills invoked, and what each changed
- **ui-ux-pro-max:** its search scripts are a dangling link on this machine, so I applied its rule tables by hand. Concretely:
  - 44px minimum targets (zoom buttons, summaries, locator)
  - a skip link and visible focus (ink ring plus gold halo, because gold alone fails 3:1 on linen)
  - `--teal-ink #1E5E6D` for text, because brand teal is 4.47:1 on linen
  - tabular numbers
  - a bottom nav for mobile instead of a hamburger
  - `aria-current` for the nav state
  - transform-only animation
- **motion-framer:** applied through Motion's vanilla API: `inView` + `animate` + `stagger` for the one-off contour line drawing. Debugging found that Motion writes `stroke-dashoffset` as an SVG attribute, which CSS overrides. The fix keeps the offset as an attribute and clears the dash when the draw finishes, which also fixed a zoom artefact.
- **animation-vocabulary:** set the motion budget in named terms: *line drawing* (contours), *scroll-driven animation* (traverse), *continuity transition* (scale zoom, ease-in-out because the element is already on screen), *layout animation* feel for the "you are here" marker, and *reduced motion*. It also ruled out *scroll reveal* on every block, *parallax* and *float*.
- **karpathy-guidelines:** one script with no framework or abstractions. A single rAF scroll handler drives both the nav and the traverse (I chose this over Motion's `scroll()` because it needed less code). There are no speculative options. Copy lives in HTML so it can be reviewed in one place.

## H. Self-critique

**Three weakest decisions, and what changed**
1. **The scale map was first placed under its controls on mobile**, so changing scale happened off-screen. I moved the map directly above the radio group (`display: contents` plus `order`). The "Not drawn at this scale" plate was also unreadable at 390px, so on mobile it is enlarged and keeps only the headline; the caption below carries the full sentence.
2. **The region labels and the plate typography collided with the map** (PRODUCT under a callout, ENGINEERING under the zoom buttons, the plate headline overflowing its box, and labels showing through the hatch). I moved the labels, re-centred the team view, added a paper underlay below the hatch, and reduced the tracking. One label still grazes a contour at team scale. It reads as cartographic, but a purist would nudge it.
3. **Map labels are small on phones.** SVG text scales with the map, so the hero's italic notes drop to about 7px at 390px. They are decorative, and every fact is repeated in HTML, but the hero map is weaker on mobile than on desktop. A mobile-specific SVG with fewer, larger labels would fix it. I did not build it.

Also open: the traverse uses `min-height: 30vh` per station on desktop to give the scroll-driven route room, which makes that section long.

**How distinct is it from conventional B2B SaaS?** Very. The page has no cards-in-a-row, no gradient, no dashboard mockup, no logo wall, no icon grid and no hero illustration of people. Each section's form is a cartographic convention that carries the content:
- the legend is the privacy model
- the scale bar is the pricing
- the traverse is the loop
- the key map is the navigation
- hatching is the anonymity rule

The risk runs the other way: an ops-minded CEO may find it more editorial than expected. The plain-language headlines and the fully worked example finding are there to counter that.
