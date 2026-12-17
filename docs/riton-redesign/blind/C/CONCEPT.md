# Concept 04 — "The Score"

Territory: music notation, sound, and signal versus noise. Constraint: the primary visual is built from typography.

## A. Creative thesis
An organisation is always making sound. Leaders hear it as noise: a remark in a corridor, a resignation, a quiet team. Notation is the technology that turns sound into something a group can read and act on. RITON does that for what employees know. It sets many separate voices on one page, finds the phrase that keeps recurring, and writes it down as an instruction with a player assigned to it: a finding, an owner, a timeline.

**Many voices. One score. Someone assigned to play it.**

The page never says "music". It borrows notation's *working parts*: the staff as a reading surface, the chord as "several people independently saying the same thing", dynamics as urgency, rests as the silence leaders mistake for calm, rehearsal marks as navigation, the part (each player sees only their own line) as the privacy model, and the final double barline as the ask.

## B. Design philosophy, and how it differs from a conventional RITON redesign
- **Read, don't gauge.** A conventional redesign would show a floating dashboard with a health dial. This one shows words set on lines. The product's output is text (a finding, a plan), so the hero is text too.
- **Typography is the image.** No illustration, no mockup and no photo in the hero. The visual is employee remarks set in mono type on a five-line staff. Recurring remarks gather into a vertical stack (a chord); the rest fade to the weight of background noise.
- **Engraving, not marketing.** The page looks like an engraved score or a well-set legal document: hairlines, small caps, tabular figures, margins with labels. That suits a buyer who is about to hand over employee data.
- **Precision as the trust story.** The privacy section is a published "parts" table (who reads which line), not a badge.
- Conventional version: dark hero, gradient, three feature cards, logo wall, testimonial carousel. This version has none of them, because RITON has no logos or testimonials and its differentiator is specificity.

## C. Brand identity
- **Visual language:** a score page. Hairline staff rules (5 lines), barlines that separate sections, boxed rehearsal letters (A–H) as the section markers, a left "instrument margin" where each section's label sits like a part name, hairpins (< >) for "from knowing to acting".
- **Typography:**
  - *Newsreader* (display and serif text, optical sizes): headlines and the finding titles. Engraved, literate, British-newspaper calm.
  - *IBM Plex Sans*: body and UI. Engineered and neutral; reads as B2B infrastructure.
  - *IBM Plex Mono*: the "voices" (illustrative remarks), data labels, figures. Mono = raw input; serif = the transcription. That contrast *is* the product story.
  - Dynamics marks (*ff*, *mf*, *p*) are set in Newsreader italic. This is the only italic on the page and it carries meaning (urgency), so it is not decorative italics.
- **Colour system** (existing RITON palette, reassigned by job):
  - Linen `#F5F4EF` = manuscript paper (page ground).
  - Ink `#141C1F` = notation and text.
  - Deep navy-teal `#07212C` = the "rests" sections (silence, the final ask).
  - Steel teal `#2C7A8C` / `#1F5F6E` (text-safe) = links, interface, structure.
  - Gold `#D4A84B` = **signal only**: the recurring motif. It is used as a highlight band behind ink text, never as text on linen (2.9:1 fails), so contrast holds. Justification: one accent, one meaning.
  - Muted `#5E6A6E` for secondary text (passes 4.5:1 on linen).
- **Grid and composition:** 12 columns inside a 1240px measure. Columns 1–2 are the instrument margin (rehearsal mark + part label); content runs 3–12. On mobile the margin collapses into a header row above the content.
- **Image treatment:** no stock imagery. The only image is the product video (with an honest caption that the pricing it shows is out of date). The illustrated cast is deliberately not used: the concept is about words, and the people stay unseen.
- **Graphic elements:** staff lines, barlines, double barline (thin + thick), rehearsal boxes, braces, hairpins, the fermata-like dot for "rest". All are drawn with CSS borders or type, no icon library.
- **Iconography:** none beyond typographic marks (●, ○, —, →).
- **Motion philosophy:** one performance. The hero transcribes once on load (noise → chord → finding decoded in with the skeleton-dither reveal) and can be replayed with a button. Everything else is still. Reduced motion: the hero starts already transcribed; the toggle swaps state instantly.
- **Interface details:** tabular figures for prices; a monthly/annual switch built as a real radio group; native `<details>` FAQ; visible 2px teal focus rings offset from the element; underline offsets that clear descenders.

## D. Website narrative
1. **First impression:** a page of scattered remarks on a staff, and one plain sentence: RITON turns what your people know into a weekly, owned plan. The remarks gather into a chord and a finding is written beneath them.
2. **Understanding:** "Rests." What leaders can't hear: surveys play once a year, town halls only catch the loud voices, exit interviews arrive after the player has left.
3. **Credibility:** the full loop as seven measures (A–G), one fully set illustrative finding, and the rule that a single remark never becomes a finding on its own (single note vs recurring motif).
4. **Product + trust:** "The parts": who reads which line, as a table built from the DPA. Plus honest limits (small teams, US AI processing, not a crisis service).
5. **The ask:** flat pricing by headcount with the real 40% opening offer and what happens after it. FAQ. Final double barline: "Find out what your people already know."

## E. Signature moment — "The Transcription"
In the hero, about twenty illustrative remarks sit on a five-line staff in faint mono type (noise). After a beat, four remarks that say the same thing in different words ("no one owns onboarding", "new starters shadow whoever's free"...) move into a vertical stack: a chord, bracketed, highlighted in gold, labelled "4 voices, 1 theme". The others drop to background weight. Beneath, a dither skeleton ("weekly analysis") decodes into an Illustrative-example finding: title, urgency as a dynamic (*f* · This month), owner role and timeline. A button lets the visitor replay it, or flip back to "as heard". It shows the whole product in four seconds without a single dashboard.

## F. Page architecture
| # | Section (anchor) | Purpose |
|---|---|---|
| — | Offer bar | Real offer, real end ("January 2027 launch"), link to /pilot |
| — | Header | Logo, anchors, Sign in, Get started |
| A | Hero `#top` | What RITON is, who it's for, the Transcription |
| B | Rests `#problem` | What leaders can't hear, and why surveys, reviews and town halls miss it (cadence strips) |
| C | Proposition `#gap` | From knowing to acting: the hairpin statement |
| D | How it works `#how` | The 7-step loop as measures; the full illustrative finding; motif vs single-note chart; product video |
| E | The parts `#privacy` | Employee-facing trust: what's stored, separated, who sees what (matrix + honest limits) |
| F | Pricing `#pricing` | Tiers, monthly/annual, 40% opening offer and after |
| G | FAQ `#faq` | Objections from both audiences |
| H | Fine `#start` | One final CTA, then footer with company details |

## H. Self-critique
**Three weakest decisions, and what changed**
1. **The hero scatter was too timid.** Round 1: a random-retry placer dropped 8 of 13 noise remarks at desktop, and the dropped ones still showed through at 24% opacity, piled up in one corner. Noise that doesn't look like noise undermines the whole thesis. *Changed:* eight text rows (two above, four spaces, two below; words never sit on a line), an exhaustive free-slot search with a seeded pick, a second layout pass after web fonts land (fallback widths were pushing words off the right edge at 360px), and remarks that would sit under the chord now step aside when it forms.
2. **On mobile the primary visual was below the fold.** The score came after the lede and CTAs, so at 390px the first viewport was just a headline. *Changed:* under 980px the hero copy uses `display: contents` and the score is ordered straight after the H1, so the stave and chord land in the first viewport.
3. **The "single note or motif" chart painted a gold band across whole rows**, rests included. That reads as a row highlight, not as recurrence. *Changed:* only weeks with submissions get a gold "note" chip; rests are a muted dash. Also the "who reads which part" table needed horizontal scrolling at 390px; it now stacks into labelled rows on mobile.

**Still weak:** the dynamics device (*f*, *mf*) is only used twice, so some readers won't get it. That's acceptable because the text label always carries the meaning. The motif table stays horizontally scrollable at 360px (it has a focusable, labelled scroll region).

**How distinct from conventional B2B SaaS:** there's no gradient, no dashboard mockup, no card grid, no logo wall and no icon set. The hero image is set type on a staff. The trust section is a published data table. Pricing is a ruled ledger, not four boxes. The closest conventional element is the FAQ accordion.

## Skills invoked
- **dataviz:** set the form for each pattern visual. The cadence comparison is a strip plot on one shared 52-week axis, labelled "schematic". The motif chart is a direct-labelled table (the numbers *are* the marks, so it doubles as its own table view, and tooltips would add nothing). The privacy matrix uses ●/◐/○ *plus* text, never colour alone. I ran `validate_palette.js` on teal + gold against linen. Gold fails 3:1 as a mark colour, so it's used only as a highlight band behind ink text, never as text on linen. Teal fails the categorical chroma floor, so it's kept as an interface colour rather than a data series.
- **skeleton-dither:** the hero finding shows a ░▒▓ dither skeleton while the "weekly analysis" runs, then decodes in with the `decode` preset. The real text stays in the DOM the whole time, and under reduced motion it's a 220ms fade. `skeleton-dither.js` (MIT, credited in its header) is copied in unchanged.
- **web-design-guidelines:** a review pass gave: curly apostrophes throughout, `loading="lazy"` on the below-fold footer logo, `touch-action: manipulation`, a stacked mobile table, and a check that transitions list their properties (no `transition: all`). I kept sentence-case button labels to match RITON's UK voice instead of the guideline's Title Case.
- **karpathy-guidelines:** no framework or build. Three files plus the copied library: about 90 lines of JS for the menu and the Transcription. The billing toggle is pure CSS (`:has()` on native radios), and the FAQ is native `<details>`. Every visual fix was confirmed with a fresh screenshot.

## Known issues
- The product video shows the retired pilot banner. The caption says so, but RITON should re-cut it.
- The local Python server doesn't serve byte ranges, so the shoot log shows the MP4 as an aborted request. The file itself returns 200.
- `[TBC]` placeholder: minimum group size for team-level findings (claims register B6).
- The company number is in the footer per A1, pending RITON's approval (C11).
