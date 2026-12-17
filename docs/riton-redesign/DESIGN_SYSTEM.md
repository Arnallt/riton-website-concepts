# RITON design system: "Terra Cognita"

The design authority is the prototype at `concepts/concept-03/`, as amended by the 20 mandatory changes in `SELECTED_DIRECTION.md`. The production build lives in `site/riton/`.

| File | What it is |
|---|---|
| `riton/assets/site.css` | Every token and component, for every page. There are no per-page stylesheets. |
| `riton/assets/site.js` | Enhancement only: nav state, index dialog, pricing locator, scale map, line draw-in. |
| `riton/_template.html` | The page shell, generated from the home page so the shared blocks are byte-identical. |
| `riton/index.html` | Home (sheet 00), the reference implementation of every component below. |
| `riton/assets/` | `logo-steel.png`, `logo-linen.png`, `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `og-image.png` (1200×630). |

**Skills invoked:**
- `frontend-design`: committed to the cartographic direction rather than a SaaS layout.
- `emil-design-eng`: the custom ease-out and ease-in-out curves, 140 ms press scale, hover rules gated on `(hover: hover)`, WAAPI for the draw-in, and transitions rather than keyframes for anything a user can interrupt.
- `design-engineer-router`: its emil-* sub-skills (ui-review, unslop, touch-and-accessibility) are **not installed** on this machine. I ran their checks by hand instead: a scripted probe for text under 12px and controls under 44px, plus screenshot rounds.
- `karpathy-guidelines`: one stylesheet, one script, no framework, no speculative options.
- `react-best-practices` and `composition-patterns`: only their transferable rule, which is one shared component pattern with no duplicated drift. That is why the template is generated from the home page rather than retyped.

---

## 1. Principles
1. **The page is a survey sheet.** Every device must carry information.
   - The legend explains privacy.
   - The scale bar carries pricing.
   - The route explains the loop.
   - The imprint answers "who made this".
2. **Absence is information.** Hatching means "deliberately not shown". Blank paper means "not surveyed".
3. **Precision over reassurance.** No shields, no "100%", no logo walls. Caveats are printed, not hidden.
4. **It must work with JS and motion off.** Every map is static inline SVG. JS only adds behaviour.

## 2. Colour: one cartographic role each
| Token | Hex | Role | Text use |
|---|---|---|---|
| `--paper` | #F5F4EF | The sheet | Background |
| `--paper-2` | #ECEAE2 | Alternate sheet (`.sheet-alt`), offer callout | Background |
| `--ink` | #141C1F | Linework, text, primary button | 16.5:1 |
| `--ink-2` | #4F4D48 | Secondary text | 7.6:1 on paper, 7.0:1 on paper-2 |
| `--rule` | #C9C5BA | Hairline rules | **Never text** |
| `--teal` | #2C7A8C | Charted ground: contours, "shown" swatch, active-tab bar | **Never small text** (4.47:1) |
| `--teal-ink` | #1E5E6D | Links, labels, sheet numbers | 6.4:1 |
| `--sea` / `--sea-2` | #07212C / #051820 | Night sheet (banner, final ask), colophon | Background |
| `--on-sea` / `--on-sea-2` | #DCE7EA / #B9CDD3 | Text on sea | 13:1 / 9.6:1 |
| `--gold` | #D4A84B | **Only** for "you are here" (nav trig, locator marker, current plan row, last station) and the offer flag | Never text on paper. Allowed as a button fill on sea (`.btn-gold`) and as the eyebrow on the night sheet |
| `--hatch` | #8C8A83 | Withheld or unsurveyed areas, disabled controls | Decorative only |

## 3. Typography
- **Fonts:** one Google Fonts request with `display=swap`. Do not add a second provider.
  - Archivo, variable, with the `wdth` axis.
  - Source Serif 4, italic only.
- **Archivo semi-condensed bold** (`font-stretch` 76–88%) is for headings.
- **Archivo expanded, letter-spaced caps** is for labels, set with `.label` / `.eyebrow` / `.sheet-ref`.
- **Archivo regular** is for body text.
- **Source Serif 4 italic** is for annotations only: margin notes, cartouche notes, map notes, the "no logos" line, `.note`. Never use it for emphasis in running text.
- `font-variant-numeric: tabular-nums` is set on the body.
- Scale (tokens):
  - `--t-label` 12px. **This is the floor for meaningful text.**
  - `--t-small` 14
  - `--t-body` 17
  - `--t-lede` clamp(17–20)
  - `--t-h3` 20
  - `--t-h2` clamp(32–56)
  - `--t-h1` clamp(40–86)
  - `--t-display` clamp(38–90), at most one per page
- One `<h1>` per page. Headings must not skip levels. Headline length and sentence case follow the home page.

## 4. Space, grid, breakpoints, lines
- **Spacing:** `--s-1`…`--s-9` = 4, 8, 12, 16, 24, 32, 48, 64, 96.
- **Section padding:** `--sheet-pad` clamp(64–128).
- **Column gap:** `--gap-split` clamp(32–56).
- **Content width:** `.wrap` caps it at `--wrap` 1320px, with gutters `--gut` clamp(20–56).
- **Layouts:**
  - `.split`: 5/7 at ≥1000px.
  - `.split.split-even`: 1/1, bottom-aligned, used for a heading with its intro.
  - Atlas spreads are asymmetric: a text column beside a map plate.
- **Breakpoints (only these three):**
  - `600px`: small; tables stack, small SVG labels hide.
  - `1000px`: the key-map nav appears and the mobile locator goes.
  - `1240px`: wide; the key map shows numbers and its title.
- **Lines:** `--line` 1px ink, `--line-soft` 1px rule, `--line-dot` dotted ink. Use 2px ink for table and legend heads.
- **Radius:** `--radius` 2px, buttons only. Everything else is square, like a map.
- **Graticule:** only inside a `.map-frame` SVG. It never appears behind text sections (mandatory change 14).

## 5. Components (all in site.css; use these, don't invent new ones)
| Component | Markup | Notes |
|---|---|---|
| Sheet | `<section class="sheet [sheet-alt]">` | Alternate plain and `sheet-alt`. The first section is `sheet sheet-first` |
| Sheet reference | `<p class="sheet-ref"><span>Sheet 02 · B</span><span>Name</span></p>` | See §9 for numbering |
| Buttons | `.btn` + `.btn-ink` (primary) / `.btn-line` (secondary) / `.btn-gold` + `.btn-line-light` (night sheet only), `.btn-lg` | 44px min, 52px for lg. Press `scale(.97)`. Hover only on `(hover:hover)` |
| Links | plain `<a>` (teal-ink, underlined); `.link-arrow` for "go to sheet" links (44px tall) | |
| CTA row | `.cta-row` | **Get started** + **Book a call** always appear together |
| Banner | shared, see §7 | |
| Map frame | `<figure class="map-frame"><svg class="map" role="img" aria-labelledby=…><desc>…</desc>…</svg><p class="illus">Illustrative example</p></figure>` | Double neatline. `.illus` is HTML so it stays ≥12px and visible in every crop. Use `.illus-top` / `.illus-right` to move it |
| Cartouche | `<figcaption class="cartouche">` with `.c-sheet` / `.c-title` / `.c-note` | Map title block; drops below the map under 1000px |
| SVG symbols | `#rmark` (north arrow), `#trig` (waypoint), `#hatch` (pattern) | Defined in the shared defs block |
| Legend | `.key` (swatch key) + `ol.legend-rows` + `aside.margin-notes`, inside `.legend` | Swatches: `.sw-shown`, `.sw-held`, `.sw-sent` |
| Facts | `<dl class="facts [facts-4]">` | Label/value ruled columns |
| Table | `<table class="rtable">` with `<caption class="vh">`, `th scope`, and `td data-th="Column"` | Stacks below 600px, using `data-th` as the label. `.withheld` adds the hatched marker |
| Callout | `.callout` (teal top rule), `.callout-offer` (gold flag) | `.tri-list` gives triangle bullets |
| TBC | `<span class="tbc">[TBC: …]</span>` | For unconfirmed facts. Never replace it with a number |
| Finding | `<article class="finding">` | Must start with `.finding-flag` "Illustrative example · …" |
| FAQ | `<details><summary>…</summary><p>…</p></details>` in `.faq` columns with `.faq-h` | Native and keyboard-accessible. No JS |
| Segmented control | `<fieldset class="seg [seg-stack]"><legend>…` with radio `label > input + span` | Native radios; state is exposed by `:checked` |
| Field | `.field > label + input.input` and `.hint` | 48px; 18px text, so no iOS zoom |
| Pricing | `section[data-pricing]` containing `.scalebar-wrap` (`.sb-here` marker), `.locate`, `table.schedule[data-billing]` with `tr[data-plan]`, billing radios `name="billing"` | site.js wires every `[data-pricing]` automatically |
| Route | `.route` > `.map-frame` + `ol.stations` | `.st-who` is for "who sees this" lines |
| Imprint | `.imprint` > text + `.imprint-block > dl.facts` | The credibility sheet |
| Night sheet | `section.final.on-sea` | One per page at most, before the footer |

**Cards:** not used. The finding sheet and the imprint block are the only boxed content, because each is a document. Do not add card grids. Do not add a four-column tier grid (mandatory change 16): pricing is the scale bar plus the schedule table.

## 6. Interaction, focus, motion
- **Focus:** every focusable element gets a 2px ink outline plus a 5px gold halo (`--focus-ring`, `--focus-halo`). The outline is paper-coloured on sea. Never remove it.
- **Targets:** controls are ≥44px. Inline links are ≥24px, which line-height 1.6 gives at 17px.
- **Motion tokens:**
  - `--ease-out` cubic-bezier(.23,1,.32,1)
  - `--ease-in-out` cubic-bezier(.77,0,.175,1)
  - `--dur-press` 140ms, `--dur-ui` 200ms, `--dur-sheet` 280ms
  - `--dur-zoom` 900ms, explanatory, scale map only
  - `--dur-draw` 1100ms
- **What moves (and nothing else):**
  - Contour line draw-in, once per map, through WAAPI. Add `data-draw` to a `<g>` of paths.
  - Route legs drawn in sequence. Add `data-route`.
  - The scale-map zoom.
  - The locator marker sliding along the scale bar.
  - The index sheet opening.
  - Button press.
- No scroll reveals, parallax, or hover lifts. No animation libraries; Motion has been removed.
- **Reduced motion:** site.js skips the draw-in entirely, and the CSS zeroes all transitions and animations. Every map is already drawn in its final state.

## 7. Shared header and footer contract
The blocks between these markers are **shared**, and specialists copy them verbatim from `_template.html`:
- `<!-- SHARED: map symbols -->`
- `<!-- SHARED: banner + header + mobile index … -->` … `<!-- /SHARED header -->`
- `<!-- SHARED: colophon … -->` … `<!-- /SHARED colophon -->`
- the `<head>` pattern, with only the placeholders changed

**Any change to them goes through the implementation lead.** The lead changes the template, then propagates the change to every page.

- **Placeholders:**
  - `{{ROOT}}`: `./` at the root, `../` one folder deep. Every page except home and 404 is one folder deep.
  - `{{TITLE}}`, `{{DESCRIPTION}}`
  - `{{PATH}}`: e.g. `pricing/`, used for the canonical and og:url
  - `{{SHEET}}`: the body `data-sheet` id
  - `{{SHEET_NO}}`, `{{SHEET_NAME}}`: the static locator text
  - `{{H1}}`, `{{LEDE}}`, `{{PANEL_*}}`, `{{CONTENT}}`
  - `{{PAGE_SCRIPTS}}`: delete the line if unused
  - Delete the top comment.
- **Sheet ids** (`data-sheet` on `<body>`; site.js sets `aria-current="page"` and the gold trig):

| Sheet | `data-sheet` | Path | Name |
|---|---|---|---|
| 00 | `home` | `/` | Home |
| 01 | `how-it-works` | `/how-it-works/` | How it works |
| 02 | `pricing` | `/pricing/` | Pricing |
| 03 | `trust` | `/trust/` | Trust |
| 04 | `faq` | `/faq/` | Questions |
| 05 | `contact` | `/contact/` | Contact (in the index dialog and footer, not in the desktop key map) |
| — | `offmap` | `/404.html` | Off the map. Use `{{ROOT}}` = `/` absolute here, because a 404 is served at any depth |

- **Header:** logo, a key map of five sheets (≥1000px), Sign in and Get started. Below 1000px, Sign in and Get started stay in the header. The fixed bottom locator opens a native `<dialog>` index to all six sheets plus Get started, Sign in and Book a call.
- **CTA URLs** (CONTENT_AND_CLAIMS A7):
  - Get started: `https://app.riton.co.uk/signup`
  - Sign in: `https://app.riton.co.uk/auth`
  - Book a call: `https://calendly.com/nexus-kcg/30min`. Label it without a duration.
  - Email: `mailto:hello@riton.co.uk`
  - Legal: `https://riton.co.uk/legal#privacy|terms|dpa|cookies|wellbeing`
  - Knowledge: `https://riton.co.uk/knowledge`. It is out of scope, so link out to it.
  - `/pilot/` and `/demo/` are redirects only. Never link to them.

## 8. Responsive behaviour
- **No horizontal overflow** from 360 to 1920px. Check it with the shoot script's `overflowX`.
- **First 360×800 viewport:** the H1 and the one-line description must be visible above the locator bar. Put decoration (maps) after the text on mobile; never above the H1.
- **Maps:** SVG labels smaller than 12px at phone width are hidden below 600px (`.lbl-note`, `.lbl-tiny`). So every fact in a map must also exist in HTML, either in its `<desc>` or in the surrounding copy.
- **Tables:** stack below 600px using `data-th`.
- **Control order:** on mobile, a map with controls goes directly above its controls, as in the scale map.

## 9. Page-building rules for specialists
1. Start from `_template.html`. Use only the components in §5. If you need something new, ask the lead rather than writing page-level CSS. Inline `style` is allowed only for the `--x` tick variable.
2. **Numbering:**
   - Pages are sheets 00–05 (§7).
   - Sections within a page are panels A, B, C… in order.
   - The sheet-ref reads `Sheet 02 · C` followed by the panel name.
   - The first panel's ref may sit in the cartouche instead, as on home.
3. **Ids the home page links to** (they must exist):
   - `trust/#wellbeing`: the wellbeing and risk-to-life exception.
   - `pricing/` must contain a `[data-pricing]` section with the locator.
4. **Illustrative content:**
   - Every example map, finding, finding title, signal count or snippet carries "Illustrative example".
   - On maps, use the HTML `.illus` label and a `<desc>`.
   - On findings, use `.finding-flag`.
   - The label must remain visible at 360px.
5. **Copy:**
   - Use only section A and E facts from CONTENT_AND_CLAIMS. Check every line against section D (NEVER SAY) and the PROJECT_BRIEF banned list.
   - Never call RITON "a survey". It replaces the survey cycle.
   - No ICO mention. No video. No numeric group size: use the TBC span.
   - Say "Managers and HR do not see individual submissions", and link the wellbeing exception beside it.
   - Wherever no names or emails go to analysis, also say that team and seniority go with the text.
   - Write Supabase (UK and EU data centres) and Anthropic (USA) in the same sentence.
   - Say "Opening offer … until the January 2027 launch". Do not write "Pre-launch edition".
6. **Pricing:** use `RITON.locate(n)`, which returns `{id, name, range, at, monthly:{offer,then}, annual:{offer,then}}` or null. Monthly and annual are null for Enterprise. Use `RITON.describe(loc, billing)` and `RITON.money(v)` too. Do not reimplement them. Plan bands follow ToS 5.1: 0–49, 50–199, 200–499, 500+.
7. **Maps:** reuse the home page's terrain (copy the hero `<path>`/`<g>` geometry) so every sheet shows the same organisation. The how-it-works route should extend the home route rather than draw a new ring.
8. **Each page needs:**
   - a unique `<title>` and meta description
   - a canonical URL
   - OG and Twitter tags, from the template
   - `noindex`
   - no JSON-LD except Organization on home and FAQPage on /faq/
9. **Before handing back:** shoot at 1440, 1920, 390, 360 and 768 with `REDUCED=1`. Read the shots. Confirm there is no overflow and no console errors.

## 10. Launch checklist
- [ ] Remove `<meta name="robots" content="noindex">` from every page marked `LAUNCH:` (the six sheets and 404.html). Keep it on `pilot/` and `demo/`. Remove the `X-Robots-Tag` line from `_headers`.
- [ ] Before DNS cut-over, /legal (anchors #privacy #terms #dpa #cookies #wellbeing) and /knowledge must resolve on the new host: port them into site/riton/ or proxy them (see the commented lines in `_redirects`). Every footer, the trust sheet and pricing link to them.
- [ ] Resolve or remove every `[TBC` placeholder (`grep -rn "\[TBC" riton/`), including the FAQPage JSON-LD.
- [ ] `robots.txt`: change `Disallow: /` to `Allow: /` and add `Sitemap: https://riton.co.uk/sitemap.xml`.
- [ ] `sitemap.xml`: list `/`, `/how-it-works/`, `/pricing/`, `/trust/`, `/faq/` and `/contact/`, with `lastmod` set to the launch date. Leave out the redirects and the 404.
- [ ] Deploy `site/riton/` as the web root, so that `assets/og-image.png` resolves at `https://riton.co.uk/assets/og-image.png`. The OG and logo URLs are absolute.
- [ ] After the January 2027 publicity launch: remove or rewrite the banner, the hero price-anchor offer line, the offer callout and the offer FAQ (ToS 5.2).
- [ ] When RITON confirms the minimum group size, replace every `.tbc` span (search for `[TBC`).
- [ ] Confirm the ICO registration before mentioning it anywhere (CONTENT_AND_CLAIMS B1).
- [ ] Optional: a CI grep of the copy against the section D NEVER SAY list.
