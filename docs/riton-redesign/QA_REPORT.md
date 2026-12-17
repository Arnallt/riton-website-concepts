# RITON site: QA report

## QA 1: functional, responsive, accessibility, motion

Run on 2026-12-17 against http://127.0.0.1:8790/riton/ with Playwright and Chromium 1248. The test scripts are in the session scratchpad at `C:\Users\donny\AppData\Local\Temp\claude\s\720908856371\scratchpad\qa1\` (kbd, skip, dlg, scale, loc, misc, cls, fps, nojs2, wh, route, la*). Screenshots are in `build-shots/qa1/`. Every test below was re-run after the fixes, and the results shown are from that final run.

**Totals: 22 PASS, 8 FAIL→FIXED, 2 FAIL→OPEN.** Copy items for the claims reviewer are listed separately at the end.

### Results

| # | Test | Result | Evidence |
|---|---|---|---|
| 1a | Keyboard tab order, all 6 pages at 1440 and 390 | PASS | 33–61 tab stops per page. Order follows the DOM and reading order. The only backward jump is on Home at 1440: the scale radios come before the +/− zoom buttons, because the map sits in the right column and the copy reads first. Radio groups take one tab stop each. |
| 1b | Skip link | PASS | On all 6 pages at both widths, the first Tab focuses `.skip` (top 12px, 51px tall). Pressing Enter sets `#main`, and the next Tab lands on the first control inside `<main>` (12/12). `focus-skip-1440.png`, `focus-skip-390.png` |
| 1c | Focus always visible | PASS | Every stop shows an outline or box-shadow ring and is inside the viewport (0 failures). `focus-keymap-1440.png`, `focus-locator-390.png`, `focus-cta-*.png`, `focus-seg-radio-*.png`, `focus-zoom-btn-*.png`, `focus-input-*.png`, `focus-billing-*.png`, `focus-summary-*.png`, `focus-footer-link-*.png` |
| 1d | Focus not hidden by the fixed mobile locator bar (WCAG 2.4.11) | FAIL→FIXED | Before the fix, at 390, 33 focused items across the 6 pages sat under the fixed bottom `.locator` (FAQ summaries, pricing links, footer links). Fix: `html { scroll-padding-bottom: calc(var(--loc-h) + 16px) }` below 1000px. After the fix: 0 covered. |
| 1e | Pricing comparison scroller (`.table-scroll`, tabindex=0) | PASS (note) | It is taller than the viewport, so the top edge of its ring sits under the sticky bar while the side edges stay visible. `focus-table-scroll-1440.png` |
| 1f | No focus traps outside the dialog | PASS | All pages tab through to the end and out to the browser UI. No cycles were detected. |
| 2a | Mobile index dialog opens and focus moves in (390, 360) | PASS | `open=true`, focus on `.index-close`, the current sheet is marked "You are here". `dialog-open-390.png`, `dialog-open-360.png` |
| 2b | Focus is contained while the dialog is open | PASS | In 25 Tab presses, focus visited 11 distinct stops, all inside the dialog. The 2 exits went to the browser UI (`activeElement=BODY`), which is native modal behaviour. |
| 2c | Esc / Close / backdrop close the dialog, and focus returns to the opener | PASS | After each of the three, `open=false` and focus is on `.locator-btn`. scrollY is unchanged (1200). |
| 2d | Dialog links navigate | PASS | All 6 sheets were reached from the dialog at 390 and 360, and `body[data-sheet]` matched each one. |
| 2e | Background does not scroll while the dialog is open | FAIL→FIXED | Before: a wheel on the backdrop scrolled the page from 1200 to 1800. Fix: `html:has(.index-sheet[open]) { overflow: hidden }`. After: 1200 stays 1200. |
| 2f | Index grid cells at 360 | FAIL→FIXED | When the Pricing label wrapped, the Trust cell's border stopped short, leaving a hole in the grid. Fix: `.index-grid li { display: grid }`. `dialog-open-360.png` |
| 3 | "Change the scale": mouse, arrow keys, +/− buttons, live region, person state | PASS | Clicking the labels, ArrowDown/Right/Up, and Enter/Space on +/− all update the scale, the checked radio and the caption (`aria-live=polite`). Person scale: "+" disabled, focus moves to "−", layers at org 0 / team .5 / person 1, caption "Not drawn at this scale…". Results are identical at 1440 and 390. `scale-person-1440.png`, `scale-person-390.png` |
| 4a | Headcount locator: 1, 30, 49, 50, 120, 199, 200, 300, 499, 500 and 600, on Home and /pricing/ at 1440 and 390, monthly and annual | PASS | 88 of 88 assertions passed. Plan, highlighted row, scale-bar marker and prices all match CONTENT_AND_CLAIMS A2: Starter £239.40 then £399, or £2,394 then £3,990; Growth £479.40 then £799, or £4,794 then £7,990; Scale £959.40 then £1,599, or £9,594 then £15,990; 500 and up is Enterprise "by agreement". `locator-*-120-annual-*.png` |
| 4b | Empty and invalid input | PASS | Empty, "abc", "0" and "-5" fall back to the prompt with no plan highlighted. "1.5" gives Starter. "1e3" and "99999999" give Enterprise. No errors. |
| 4c | Monthly/annual toggle state | PASS | The toggle is native radios in a `<fieldset><legend>Billing</legend>`, so the checked state is exposed without `aria-pressed`. The visible table prices switch to match the toggle. |
| 4d | Billing toggle without JS | FAIL→FIXED | The table's monthly/annual spans were switched by a `data-billing` attribute that only JS set, so without JS the annual prices could not be shown. Fix: the CSS now keys on the checked radio (`[data-pricing]:has(input[value=annual]:checked)`), and the now-redundant JS line was removed. With JS off, Annual now shows £2,394 / £4,794 / £9,594. `nojs-annual-*-1440.png` |
| 5 | FAQ disclosures | PASS | All 42 `<details>` (FAQ 16, Home 8, Pricing 8, Trust 10) toggle by click, Enter and Space. Each has a "+" indicator, and the content is visible when open. `faq-open-1440.png` |
| 6a | Internal links | PASS | All 6 internal targets linked from every page return 200. (The automated sweep already covered anchors.) |
| 6b | /pilot/ and /demo/ redirects | PASS | /pilot/ goes to /pricing/ and /demo/ goes to /contact/ (meta refresh, plus `_redirects` 301 rules). |
| 7 | Reduced motion | PASS | On all 6 pages at 1440 and 390 after scrolling the full page: 0 running animations, 0 elements with text left at opacity 0, 0 paths left with dash offset 1. The zoom transition is 0s, and the scale switch is instant (0 animations 50ms after the click). |
| 8a | JS disabled: content readable | PASS | On all 6 pages at both widths, 0 text elements are hidden by opacity or visibility. The maps are static SVG. |
| 8b | JS disabled: controls that do nothing | FAIL→FIXED | Without JS, the scale radios, the +/− buttons, the headcount field and the mobile "Index to sheets" button were shown but did nothing. Fix: `@media (scripting: none)` hides `.scale-ctl, .try, .zoom-btns, .locate, .locator`. The footer still lists every sheet. |
| 9 | Layout shift during load (fresh context per page) | PASS (note) | Every page scores under 0.1. Worst cases: Home 0.064 at 1440, How it works 0.063 at 390, Contact 0.041 at 390, all others 0.004 or less. With fonts.gstatic delayed by 800ms, each shift moves to the moment the font arrives, so the cause is the Google Fonts `display=swap` font swap (Archivo). Metric-matched fallback faces would reduce it further. |
| 10a | Tablet 768×1024 | PASS (after 11c) | `pages/*-768-full.jpg`. No collisions after the fixes below. The locator bar and index dialog are used at this width. |
| 10b | 1920×1080 | PASS | `pages/*-1920-full.jpg`. The content stays at the container width, the margins are even, and nothing stretches. |
| 11a | Full-page review at 1440 and 390 (all 6 pages) | PASS (after fixes) | `pages/*-1440-full.jpg`, `pages/*-390-full.jpg`. No unstyled sections and no clipped text. Shots were taken as 4000px clips, because Chromium's single full-page capture repeated tiles beyond about 6000px. |
| 11b | Pricing comparison table on phones | FAIL→FIXED | The hatched "No" marker was missing and "No" sat 6px above "Yes". Root cause: `.compare td[data-th]::before { content: none }` also removed the `.withheld::before` marker, and the stacked-table padding from site.css won. Fixed in `pages/pricing.css`. `compare-withheld-390.png` |
| 11c | Route map on phones (Home and How it works) | FAIL→FIXED | The "Illustrative example" badge covered the "7 See the change" label, and on How it works the "Identity kept apart" box showed empty because its `.lbl-tiny` label is hidden below 600px. Fix: below 600px the badge moves under the map (site.css) and the unlabelled box and spur are hidden (how-it-works.css). `route-map-hiw-390.png`, `route-map-hiw-360.png`, `route-map-home-390.png` |
| 11d | Arrow links that wrap | FAIL→FIXED | `.link-arrow` was `inline-flex`, so a wrapped label pushed the arrow to the far edge on its own (Pricing at 360 and 768, Contact at 768 to 1440). Fix: `display: inline-block; padding: 10px 0`. All `.link-arrow` elements on 6 pages at 360/390/768/1024/1440 are 44px tall or more. `link-arrow-*.png` |
| 12 | Motion performance of the scale zoom | FAIL→OPEN | Motion audit: every CSS transition animates transform, opacity or colour, with no `transition: all` and no `will-change`. However, the 900ms zoom transitions `transform` on an SVG `<g>`, which Chrome does not composite, so the whole map repaints on every frame. Headless, unthrottled: p95 frame time 18–24ms at 1440. With 4× CPU throttle: p95 79–97ms, with 12–13 frames over 33ms at 1440 and 14–21 at 390. This is software raster, so it needs a recording on a mid-range phone. It was not changed, because the map relies on non-scaling strokes, which a composited HTML-layer zoom would break. |
| 13 | Live `[TBC]` placeholders | FAIL→OPEN (copy) | See below. |

### Copy items for the claims reviewer (not changed)
- `[TBC: minimum group size for team-level findings]` is visible on Home (2), How it works (1), Trust (2) and FAQ (1). It also appears in the FAQ page's **JSON-LD FAQPage text** (`faq/index.html` line 116), where search engines would read it as an answer.
- Every page still carries `noindex` with a "LAUNCH: remove" comment. The 404 page should probably keep `noindex` after launch.

### Files changed
- `riton/assets/site.css`: scroll-padding-bottom under the locator, scroll lock while the dialog is open, index grid cells, billing toggle keyed on the radios, `.link-arrow` inline-block, route badge below the map on phones, `@media (scripting: none)` block (at the end of the file so it wins).
- `riton/assets/site.js`: removed the `data-billing` write, which CSS now handles.
- `riton/assets/pages/pricing.css`: comparison-table "No" padding and hatched marker.
- `riton/assets/pages/how-it-works.css`: hide the unlabelled identity box below 600px.

## QA 2: claims, security, SEO, performance, code

Independent review-only pass. Full findings, with file, line, current text and replacement, are in `QA_REPORT_2.md`.

**Totals: 2 blockers, 11 should-fix, 14 nits.**
- The orchestrator applied both blockers and all 11 should-fixes after QA 1 had finished, so the two passes never edited the same files.
- Ten of the 14 nits were applied. Not applied: K2 (QA 1 already hides the locator without JS), K4 (dead CSS, left in place), E7 (description lengths), E9 (llms.txt, which is a launch item).

| ID | Finding | Status |
|---|---|---|
| C1 | **Blocker.** The trust H2 said "only the words travel" to analysis. | FIXED: "…and no names sent for analysis." |
| E1 | **Blocker.** /legal and /knowledge are not part of this site, so they would 404 after a root cut-over. | DOCUMENTED. Added to the launch checklist (DESIGN_SYSTEM §10) with proxy lines in `_redirects`. On the preview and today's site they resolve to riton.co.uk. |
| C2 | FAQ hosting answer and its JSON-LD were missing the team/seniority metadata. | FIXED in both places |
| C3 | "At checkout" was missing "once paid subscriptions open" (ToS 5.4). | FIXED |
| C4 | The cancel line on the home page didn't mention the minimum commitment. | FIXED |
| C5 | "Several people" implied a threshold. | FIXED: "raised across submissions" |
| C6 | Live-chat processing was not covered. | FIXED: added `[TBC: how the live chat's follow-up questions are processed]` |
| C7–C10, E4–E6, E8, S1 | Nits: causal wording, the station 6 store line, "Surveyed" changed to "Drawn" in footers, home meta description, title and og:title, 404 canonical, DESIGN_SYSTEM JSON-LD rule, SHOUT sms body. | FIXED |
| S2 | No security headers. | FIXED: `riton/_headers`, with a CSP limited to self plus Google Fonts |
| E2 | `_redirects` was shadowed by the meta-refresh pages, and /advisors was missing. | FIXED: `301!`, plus /advisors → /contact/ |
| E3 | The launch checklist contradicted noindex on the redirect pages. | FIXED |
| P1 | The Source Serif opsz axis cost about 78 KB per page. | FIXED: request reduced to `ital,wght` |
| P2 | Logos were 1722px wide but displayed at 104–128px. | FIXED: resized to 384px, each now about 10 KB instead of 40 KB; dimensions updated on every page |
| K1 | After Back, Annual stayed selected but the readout went blank. | FIXED: render on init and on `pageshow`. Re-tested: after Back the readout shows "Growth … £4,794 for your first year, then £7,990 a year" |
| K3 | Lines that draw in on scroll would be invisible when printed. | FIXED: `@media print` reset |

## Orchestrator re-verification (after all fixes)
- **Automated sweep** (`qa.js`): every page (/, how-it-works, pricing, trust, faq, contact, plus the /pilot and /demo redirects) at 1920×1080, 1440×900, 768×1024, 390×844 and 360×800.
  - Result: 0 issues. That means HTTP 200, overflowX 0, exactly one h1, no heading skips, no img without alt, no empty or `#` links, no broken in-page anchors, no text under 12px, no console errors and no failed requests.
  - Banned-phrase scan: the only hit is "free trial" in "…there is no free trial", which is an honest negation.
- **External link destinations** all match the CONTENT_AND_CLAIMS A7 or A1 entries:
  - app.riton.co.uk/signup and /auth
  - calendly.com/nexus-kcg/30min
  - riton.co.uk/legal#privacy, #terms, #dpa, #cookies and #wellbeing
  - riton.co.uk/knowledge
  - the Companies House record 17215737
  - hello@riton.co.uk
  - the Samaritans, SHOUT, NHS 111 and 999 helplines

## Open items
1. **Scale-map zoom smoothness.** On throttled software rendering, the 95th-percentile frame time is 79–97ms (QA 1 #12). It needs a recording on a real mid-range phone. If it janks, crossfade the layers instead of scaling the SVG group.
2. **`[TBC]` placeholders** are visible on 4 pages and in the FAQ JSON-LD:
   - minimum group size for team-level findings
   - live-chat processing

   They are deliberate until RITON confirms the facts. Removing or resolving them is on the launch checklist.
3. **Not tested:** Safari, Firefox, real devices, screen readers, and compressed transfer sizes. `_redirects` and `_headers` only take effect on Netlify or Cloudflare Pages, so they are untested on GitHub Pages.
