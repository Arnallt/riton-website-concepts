# Selected direction: "Terra Cognita" (concept-03, cartography)

**Design authority:**
- the prototype at `concepts/concept-03/` (index.html, styles.css, main.js)
- its `CONCEPT.md`

Read both before building. The final site extends this identity. It must not reinterpret it into a generic SaaS template.

## The idea in one line
Most of your organisation is unmapped. RITON surveys it continuously and publishes the map at the scale that helps leaders act: team-level patterns, never one person's front door.

## Identity (kept from the prototype)
- **Paper and ink.**
  - Linen `#F5F4EF`, ink `#141C1F`.
  - Steel teal `#2C7A8C` / `#1E5E6D` for charted ground and links.
  - Deep sea `#07212C` for the night sheet.
  - Gold `#D4A84B` is used only for "you are here" and the offer flag, never for body text.
  - Hatch grey `#8C8A83` for areas that are withheld or not surveyed.
- **Type.**
  - Archivo: semi-condensed bold for headlines, expanded letter-spaced caps for map labels, regular for body text.
  - Source Serif 4 italic only for annotations.
  - Tabular figures.
- **Map conventions as interface.**
  - Numbered sheets and an index to sheets for navigation.
  - The legend works as the privacy explanation.
  - Hatching means deliberately not shown.
  - Trig triangles, taken from the R mark's inner cut, mark waypoints.
  - The R-mark north arrow, the scale bar and the neatline.
- **Signature moment.** "Change the scale": Organisation, then Team, then One person. At person scale the map shows "Not drawn at this scale".

## Changes required by the jury (mandatory)
**Trust and claims**
1. **Scope every absolute.** No "the people never come into focus" and no "Nobody in your organisation sees an individual's submission". Use wording tied to the claims register instead, for example: "Findings are drawn at team scale, not person scale" and "Managers and HR do not see individual submissions". Link the wellbeing escalation exception beside it.
2. **Name the metadata.** Wherever we say no names or emails go to analysis, also say that team and seniority go with the text (CONTENT_AND_CLAIMS E).
3. **Hosting.** Put "UK and EU data centres (Supabase)" and "Anthropic (USA)" together. Never write "Hosted in the EU".
4. **ICO and group size.** No ICO mention until RITON resolves it. Show a visible `[TBC: minimum group size for team-level findings]` placeholder next to the zoom control and in the trust page.
5. **Keep the labels.** Every example map and finding keeps "Illustrative example", including on mobile crops.
6. **Not a survey.** Never call RITON "a survey". It replaces the survey cycle.
7. **No video.** The old explainer video is not used: it shows the retired £500 pilot and an overstated chat line.

**Commercial**

8. **Credibility sheet.** Add a "Surveyed by" sheet: operator NexusKCG Ltd, company number, launch status, sub-processors, and "No logos or testimonials: we haven't earned them yet."
9. **Book a call.** Put it next to Get started in the hero area and after pricing, as well as at the close.
10. **Price anchor.** Add a "From £399 a month, excl. VAT" line near the hero CTA.
11. **Headcount locator.** Put a headcount input on the pricing scale bar ("locate yourself"). It returns the plan, the opening price and the price afterwards.
12. **Offer FAQ.** Add an FAQ entry: "What happens when the opening offer ends?"
13. **Pre-launch wording.** Explain the "Pre-launch edition" label, or replace it.

**Art direction**

14. **Graticule.** Keep the graticule only inside map frames, not behind text sections.
15. **How it works.** Redraw it as a real route across the same terrain as the hero: stations on a contour sheet, not an abstract ring.
16. **Pricing layout.** Pricing must not fall back into a generic four-column tier grid. The scale bar carries it.

**Engineering and accessibility**

17. **Drop Motion.** Remove the Motion CDN dependency; use vanilla JS, CSS and the Web Animations API, as enhancement only.
18. **Fonts.** Use one font provider (Google Fonts) with `display=swap`.
19. **Text and targets.** Meaningful text at least 12px; tap targets at least 24px, 44px for controls. Decorative SVGs get `aria-hidden`.
20. **Navigation.** Navigation must work at every width, Sign in stays reachable on mobile, and the H1 and one-line description must be visible in the first 360×800 viewport.

## Final site map
All pages are plain HTML, CSS and JS in `site/riton/` with relative links and no build step.

| Path | Page | Notes |
|---|---|---|
| `/` | Home | Prototype with the changes above |
| `/how-it-works/` | How it works | The full loop as a route across a sheet, with what each party sees at each station |
| `/pricing/` | Pricing and opening offer | Scale bar, headcount locator, offer terms, what happens after, who it suits |
| `/trust/` | Trust and privacy | The legend in full, data flow, who sees what, limits, sub-processors, links to /legal |
| `/faq/` | Questions | For leaders and for employees (preserves the live URL) |
| `/contact/` | Contact | Book a call (Calendly), email, sign up. No fake form |
| `/pilot/` | Redirect to `/pricing/` | Preserves the live URL; the pilot is retired |
| `/demo/` | Redirect to `/contact/` | The live demo is down; demo is by request |
| `/404.html` | Not found | An "Off the map" sheet |
| `robots.txt`, `sitemap.xml` | SEO | Kept noindex until launch, see DESIGN_SYSTEM.md |

The live /legal, /advisors and /knowledge blog stay on riton.co.uk and are linked out. They are out of scope.
