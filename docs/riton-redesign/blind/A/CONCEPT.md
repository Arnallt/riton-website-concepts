# Concept 05: "Taking a Fix"

Status: written before coding; sections C, H and the skills note updated after three screenshot review rounds plus a reduced-motion run.

## A. Creative thesis
In navigation, one bearing tells you a direction, not a position. Two lines can cross by coincidence. Three lines crossing give you a **fix**, and the small triangle they leave (the navigator's "cocked hat") tells you how confident to be. Only then does the operator classify a contact and decide what to do.

That is exactly the claim RITON makes about workplace feedback: *a single submission does not become a finding on its own* (FAQ). A theme has to be echoed before it is plotted, classified, given an owner and acted on. "Fix" also carries the double meaning that RITON sells: first you **take a fix** (know where you are), then you **make the fix** (act).

The page is a plotting sheet. Bearings arrive, a cocked hat forms in gold, a finding is classified, and a course is plotted to an owner. The R monogram is built from triangles, so the cocked hat and the brand mark share one shape.

## B. Design philosophy, and how it differs
- **Operator's discipline over excitement.** Radar operators are trained not to call a threat from one blip. The page behaves the same way: calm, precise, nothing claimed that the register does not support. Restraint is the brand.
- **Instrument, not dashboard.** No floating metric tiles, gauges or glowing HUD. The instruments are a paper plotting sheet, a log, a title block and a ledger: the tools of someone who has to sign off a decision.
- **Honesty as structure.** The trust section is a "who sees what" matrix built from section E of the claims register, not a padlock badge. Where RITON has no customers, the page says so in a "position report".
- A conventional RITON redesign would be navy hero, big headline, two buttons, six feature cards, three pricing cards. This one has no hero headline-and-button pairing, no feature grid and no card trio.

## C. Brand identity
- **Visual language:** a linen plotting sheet framed by degree-tick rulers; thin straight bearing lines; small labelled marks. Night-watch navy for sections about what leaders cannot see.
- **Typography:** Zodiak (Fontshare) for display, a sharp editorial serif with authority; Switzer (Fontshare) for body, a neutral grotesk; IBM Plex Mono (Google) for bearings, log entries, labels and figures (tabular numbers). Tracking tightens as size grows.
- **Colour:** linen #F3F1EA (sheet), paper #EAE6DB, ink #141C1F, steel teal #2C7A8C (bearings, links), navy #07212C (night sections), gold #D4A84B reserved for one meaning only: **a fix / a decision** (the cocked hat, classified findings, the user's plan in pricing, the single final "Get started"). Keeping gold to one meaning is the extension of the existing palette, and it makes gold carry information.
- **Grid and composition:** 12 columns inside a framed sheet with 1px rules; asymmetric left log / right plot; title-block cells borrowed from engineering drawings.
- **Image treatment:** no photography, no illustrations (the cast is warm but would turn the page into a generic people-looking-up SaaS). All imagery is drawn SVG geometry.
- **Graphic elements:** degree-tick rulers, bearing lines with labelled ends, the gold cocked-hat triangle, bearing ring (protractor bezel), course legs.
- **Iconography (a three-symbol key):** hollow circle = contact (unclassified); small cross = clutter (one-off noise); gold triangle = fix (classified finding).
- **Motion:** lines draw in like a pencil on a ruler (ease-out, under a second each); nothing loops; nothing moves without meaning. Reduced motion shows the finished plot.
- **Interface details:** section headers carry bearings (000°, 045° … 315°); the header shows the current heading ("HDG 135°") as you scroll; buttons press to 0.97; focus rings are steel teal 2px with offset.

## D. Website narrative
1. **First impression:** a plotting sheet. Three anonymous bearings cross, a gold fix appears, and a title block says what RITON is and who it is for.
2. **Understanding:** "Clutter": surveys, reviews and town halls return weak or late signals.
3. **Proposition and signature:** "A contact is not a finding until it is classified." The visitor adds bearings themselves and watches a finding form.
4. **Product:** the passage plan, seven legs from submission to the outcomes feed, each with a "visible to" column.
5. **Credibility:** who sees what (trust matrix) and a position report (operator, company number, founder, status: no customers to show yet).
6. **The ask:** a headcount-driven price ledger with the 40% opening offer and what happens after it; objections; then a final call to "take the first bearing".

## E. Signature moment
**"Classify the contact."** An instrument with a slider: *submissions echoing this theme*. One bearing = a hollow contact and the honest statement that a single submission never becomes a finding on its own. More bearings cross, the gold cocked hat forms and shrinks, and at a fix an illustrative finding is classified: title, root cause, three-step plan, owner role, timeline, success metric, urgency. A caption states that the three-line rule is navigation's, used as an illustration, not a RITON threshold.

## F. Page architecture
- Header: logo, bearing-numbered nav, heading readout, Sign in, Get started. Offer strip.
- 000° Plot (hero): log + plot + title block. What RITON is, for whom.
- 045° Clutter: what leaders cannot see; why surveys, reviews, town halls, exit interviews miss it.
- 090° Classify: the proposition and the signature instrument.
- 135° Passage: how it works, the full loop.
- 180° Who sees what: trust for employees.
- 225° Position report: honest company status.
- 270° Price: ledger, headcount finder, opening offer and afterwards.
- 315° Questions: objections FAQ.
- Final call and footer.

## G. Notes on scope decisions
- **The product video is deliberately not embedded.** `how-it-works.mp4` shows the retired "£500 / 90 days" pilot banner and the "can't be traced" chat line (claims register B11 and D). Embedding it would put NEVER SAY content on the homepage. The passage table and the signature instrument do its explaining job. Recommend a re-cut without those frames.
- No illustrated cast: the page has no people imagery at all, by design.
- "Book a call" carries no duration (20 vs 30 minutes is unresolved, B10). "Live within 48 hours", ICO registration, group-size thresholds and all third-party stats are left out.

## H. Self-critique
Three weakest decisions, and what changed:
1. **The first hero put the title block below the fold.** It sat under the plot on the right, so at 1440×900 the page didn't say what RITON was until you scrolled. I moved it into the left column under the log, with the plot spanning both rows. What RITON is, who it's for and both actions now sit in the first viewport, and the plot still leads visually.
2. **The fix was too small to be the hero's payoff.** With realistic bearing offsets the gold cocked hat was a few pixels wide and its label crossed a line. I widened the offsets, added a dashed inner range ring for scale, and cut the label to "FIX" so it fits between lines at 390px. The SVG labels also scale up on mobile, and the bezel numbers are hidden there because they collided.
3. **The "who sees what" matrix scrolled sideways on mobile.** Only the "You" column was visible, which hid the one column employees care about most (manager/HR). On narrow screens it now stacks into labelled rows. The finding card's "unclassified" state was also illegible (blurred text under the overlay label). It's now a dashed empty frame with a clear label.

Other fixes: the clutter scatter was moved into the empty bottom-left of the night section so it no longer crosses table text. A header "Get started" was added on mobile. The final-mark cocked hat was made visible. The final CTA copy no longer implies a reply time for signups.

**Distinctness from conventional B2B SaaS:** there is no headline-and-button hero, feature grid, card trio, logo wall, gauge or dashboard mockup, gradient or glow. The page's components are a log, a title block, a protractor plot, a returns table, an instrument with one slider, a seven-leg passage table with a "visible to" column, a data matrix, a position report and a price ledger. The navigation metaphor shapes the information, not just the decoration. Bearings number the sections, a heading readout tracks your place on the page, and the three-symbol key is used consistently. Navigation's three-bearing fix is used to explain a real product rule (a single submission never becomes a finding). Remaining risk: the instrument language is restrained, so a viewer who skims may read the plot as decoration until the log entries finish arriving (about 3 seconds).

## Skills invoked and what each changed
- **frontend-design:** pushed a committed single direction (plotting sheet) and distinctive type (Zodiak + Switzer + IBM Plex Mono rather than Inter or Space Grotesk). Also one orchestrated hero load (pencil-drawn bearings in sequence) instead of scattered scroll reveals.
- **apple-design:** size-specific tracking (negative on display serif, positive on mono labels). Translucent sticky header with a `prefers-reduced-transparency` fallback. A reduced-motion version that shows the finished state rather than nothing. Wayfinding: the heading readout and `aria-current` on nav answer "where am I".
- **emil-design-eng:** a strong ease-out curve (`cubic-bezier(0.23,1,0.32,1)`) and nothing over 300ms except the explanatory hero sequence. `scale(0.97)` press states. Hover effects gated behind `(hover:hover) and (pointer:fine)`. Transitions, not keyframes, on the interactive instrument so slider changes can be interrupted. Blur used to mask the unclassified card state. The menu enters with opacity and translate, never from scale(0).
- **karpathy-guidelines:** no framework or library. One 230-line JS file, with a geometric line-intersection used for both plots and an assert-based self-check. Static HTML carries all copy, so the page reads fully without JS. No speculative options or config.
