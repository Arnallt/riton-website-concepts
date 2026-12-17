# Concept 06 — "Handed In"

Territory: a lost-property office. Constraint: composition over decoration.
Status: written before coding; sections C, H and Skills updated after three screenshot rounds.

## A. Creative thesis
A lost-property office is the one institution built on a promise RITON also makes: **it records what was handed in, and where, and when, but not who.** It then sorts, shelves, and acts, and the item is eventually claimed.

RITON's version has one twist, and it is the headline: **handed in without a name, acted on with one.** The employee's tag carries no name. The fix carries a named owner. The "claim" is the inversion of lost property: nobody comes to collect their item. The organisation claims the problem, and the result is returned to everyone through the outcomes feed.

The page is not themed as an office. It is *organised* like one, as a register: numbered entries, ruled fields, a counter line between the public side and the back office, and one field that is always left blank on purpose.

## B. Design philosophy, and how it differs
- **The form is the graphic.** There are no illustrations, no tag shapes, no string, no paper texture and no stamps-as-ornament. The visual language comes from the structure of a printed register: ruled hairlines, field labels, reference numbers, columns that line up across the whole page.
- **The blank field is the brand.** Every record on the page has a `WHO` field. It is never filled. Its label says where identity actually lives ("held in a separate table"), which is the precise legal wording, not a slogan. Negative space carries the main promise.
- **Colour means a side of the counter.** Linen is the public side (what employees see and do). Deep navy is the back office (what RITON and your managers see). Gold appears only when an item is returned. Colour is information, not mood.
- **The trust section is a real instrument.** It borrows a data-protection officer's tool, the record of processing: item, where it is kept, who can see it, how long. It is the DPA's schedules made readable.
- **Conventional RITON redesign:** dark hero, floating quote chips, "signals" vocabulary, six feature cards, a dashboard mockup, a trust badge row. This concept uses none of those. It shows one item, in full, moving through the office.

## C. Brand identity
- **Visual language:** register pages. Hairline rules (1px ink at 18–100% opacity), a left margin column for entry numbers, field label + value pairs, tabular numbers.
- **Typography:**
  - Archivo (variable, width axis). Display at wdth 100–112, weight 600–700, tight tracking. Body at wdth 100, 400.
  - IBM Plex Mono for the clerk's voice only: field labels, reference numbers, entry numbers, prices in tables. Small caps-like, uppercase, wide tracking.
  - One scale: 13 / 15 / 17 / 21 / 28 / 40 / 64–88 px (fluid at the top end).
- **Colour:**
  - Linen `#F5F4EF` (public side), Paper `#FBFAF7` (record fields).
  - Ink `#141C1F`, muted `#5E5C57` (darkened from #716F6A for AA contrast).
  - Back office navy `#07212C`, its rules `#1E3C47`, ice text `#C2DFE5`.
  - Steel teal `#2C7A8C` for actions and links; `#1F6676` for text links on linen (contrast).
  - Gold `#D4A84B`: reserved for "Returned". Nowhere else.
- **Grid and composition:** 12 columns, with column 1–2 as the ledger margin (entry number, entry title in mono). Content never crosses into the margin. On mobile the margin becomes a single ruled line above each entry.
- **Image treatment:** none. No photography, no illustrated cast, no video (the explainer video still shows the retired £500 pilot banner, see CONTENT B11).
- **Graphic elements:** rules, fields, the counter line (a 3px ink rule that marks the boundary between public side and back office), and the blank WHO field (a field with a dashed underline and no value).
- **Iconography:** none. Arrows are typographic (→).
- **Motion:** state changes only. Newly filled fields in the signature record ink in with a 320ms fade and a 3px rise. No scroll reveals elsewhere. Reduced motion: instant state changes, same content.
- **Interface details:** buttons are rectangular with a 2px ink border (primary filled teal/ink). Focus is a 3px teal outline with offset (ice on navy). Links are underlined. Accordions are native `<details>`.

## D. Website narrative
1. **First impression:** "Handed in without a name. Acted on with one." Beside it, an intake record with the WHO field blank.
2. **Understanding:** what goes missing today (surveys, 1:1s, town halls, exit interviews), set as a register of where things get lost.
3. **Credibility:** precision, not proof we don't have. The register of what is kept and who sees it, the controller/processor split, the contract terms, the company number. No logos, no testimonials, no stats.
4. **Product:** follow one item through seven stages, from handed in to returned.
5. **Ask:** the tariff table with the real opening offer and what happens after it, then one final call to action.

## E. Signature moment
**"Follow item 0417."** A single record card sits beside the seven stages of the loop. As the reader moves through the stages (scroll on desktop, or the Previous/Next controls anywhere, by keyboard too), the card fills in like a clerk's ledger: the WHO field is cleared to "held in a separate table", the item is shelved with related ones, becomes a finding with an owner, a deadline and a measure, and finally gets a gold **Returned** line: the change, posted to everyone, with no name attached. The point lands without words: the only field that never gets filled is the one that would identify the person.

## F. Page architecture
0. Opening-offer notice line (real deadline, links to /pilot).
1. Header: logo, index (Problem, How it works, Who sees what, Pricing, Questions), Sign in, Get started.
2. Entry 01 Intake (hero): what RITON is, who it is for, CTAs, the blank-WHO record.
3. Entry 02 Unclaimed (problem): where knowledge gets lost in the current rituals.
4. Entry 03 The gap (proposition): knowing vs doing, with RITON in the gap.
5. Entry 04 Follow one item (how it works, signature).
6. Entry 05 Who sees what (trust): employee-facing register and honest limits; buyer-facing legal facts.
7. Entry 06 Tariff (pricing + opening offer + after the offer).
8. Entry 07 Questions (FAQ).
9. Entry 08 Open the office (final CTA) and footer.

## H. Self-critique
Three weakest decisions, and what changed:
1. **The first hero squeezed the H1 into a 7/12 column** beside the record, so "Handed / in without / a name." broke into five ragged lines and pushed the CTAs below the fold. Fixed: the H1 now spans the full register width on two lines (the two halves of the promise, one per line), with the lede and the record sharing the row beneath. CTAs and the blank WHO field are now both in the first viewport.
2. **The mobile signature was a card stranded above a list.** On a phone the record sat above seven stage descriptions, so pressing Next changed fields the reader couldn't see. Fixed: on narrow screens (with JS) the card becomes self-contained: header, the current stage's text, the controls, then the fields. The stage list remains as the no-JS fallback. Desktop also clipped the top of the card at stage 7 (sticky ran out of track); the final stage now has enough height.
3. **Still weak: the dead space in the ledger margin.** The left margin column only carries entry numbers, so on desktop the hero has a wide empty strip. It is deliberate (a register has a margin, and it keeps every section on one alignment), but a buyer may read it as unused space. A next round could put the running index there instead of in the header.

Other known compromises: the explainer video is not used (it still shows the retired £500 pilot banner); the opening-offer link goes to /pilot because that is the live destination, though its URL and copy still say "pilot" (CONTENT B11); "Sign in" in the header hides below 370px (it stays in the footer).

**Distinctness from conventional B2B SaaS:** there is no hero image, no dashboard mockup, no gradient, no card grid, no icon row, no logo wall, no stat counters and no scroll-reveal choreography. Every section is a ruled table, a record or a list aligned to one margin. The single interactive idea (a record filling in, with the identity field left blank on purpose) is specific to RITON's data architecture and could not be lifted onto another product's page. The trust section is a processing register rather than a badge row. Its main risk is the opposite of slop: it may feel austere to someone who expects product screenshots.

## Skills invoked
- **claude-creativity** (negative space, forced analogy). Negative space produced the core device: the WHO field that is never filled, so the promise is carried by an absence rather than a badge. The forced analogy (lost property → RITON) produced the inversion "handed in without a name, acted on with one" and the "returned to everyone" ending, instead of a literal luggage theme.
- **be-ambitious.** First idea: a ledger-styled page with tag graphics. Altitude: the page's job is to make a buyer trust the precision, so the loop and the trust story became the same composition (whose side of the counter each stage is on). Depth: borrow the data-protection officer's actual instrument, the record of processing (item / kept / who sees it / how long), filled only from CONTENT section E. Range: clerk + DPO + typographer of printed forms. The outside judge was the screenshot loop plus a Playwright check that the stepper reaches stage 7 by keyboard.
- **modern-web-design.** Applied for the fluid type scale with clamp(), reduced-motion handling, visible focus, 44px touch targets, and the "animation with purpose" rule: the only motion is the record's field state change.
- **karpathy-guidelines.** Plain HTML/CSS and ~70 lines of JS, no libraries; one IntersectionObserver and two buttons drive one data-step attribute, and CSS does the rest. No speculative features (no modal, no form, no carousel). Content is visible without JS: the record shows its final state and the stage list stays.
