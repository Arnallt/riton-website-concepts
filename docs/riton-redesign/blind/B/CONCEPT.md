# Concept 02: "Field Record"

## A. Creative thesis
A field researcher's rule is to **observe without disturbing the subject, label the sample without naming it, and report only what repeats.** Surveys, reviews and town halls are interventions: people perform for the observer. RITON is closer to good fieldwork: a quiet, continuous channel; identity kept in a separate place from what is said; a single observation treated as an anecdote, and a recurring one treated as a pattern. Then, unlike most research, it **acts**: the finding becomes a plan with an owner, and the change goes back into the record for the people who raised it.

The homepage is laid out as a **field record**: numbered plates, a margin column of annotations, specimen labels and one sampling plot. It reads as a careful method rather than a sales pitch.

## B. Design philosophy, and how it differs from a conventional RITON redesign
- **Show the method, not the promise.** A conventional redesign leads with a dashboard mock-up and "anonymous" badges. This one leads with a sampling plot that shows how one comment becomes, or does not become, a finding.
- **Methodological honesty is the credibility device.** RITON has no logos, testimonials or certifications. Instead of faking proof, the page publishes its methods: exactly what is recorded, what is kept apart, who sees what, and a "limits of this method" note that says what RITON does **not** claim.
- **Words over gauges.** The one product artefact shown is a full finding, written out like a specimen sheet and labelled *Illustrative example*. There are no floating widgets and no score dials (the health score's scale is unconfirmed, B9).
- **Print, not glow.** The identity has no gradients, glows, blurs or shadows. Depth comes from hairlines, solid fills, hatching and one real perspective transform.

## C. Brand identity
- **Visual language:** a scientific field notebook crossed with a museum specimen sheet. Linen paper, hairline rules, plate numbers ("Pl. 03"), figure captions, mono marginalia, specimen tags (a label with a punched hole). Nothing is decorative without carrying information.
- **Typography:**
  - *Newsreader* (Google Fonts, optical sizes) for headlines and the long reads: a bookish, observational serif that is unusual in HR SaaS.
  - *IBM Plex Sans* for UI and body copy: technical and neutral.
  - *IBM Plex Mono* for annotations, labels, figures and prices: the instrument voice.
- **Colour system (solid fills only):**
  - Paper `#F3F1EA` (the RITON linen, slightly warmer), ink `#141C1F`, rule `#CFCABD`.
  - Field station `#07212C` (RITON's deep navy-teal) for the final ask and footer.
  - Steel teal `#2C7A8C` (fills) and `#1F5F6E` (text), which marks **identity and separation**.
  - Marker gold `#D4A84B`, used only for **a confirmed pattern**: the colour of a field marker flag. It is never used for text on paper, for contrast reasons.
  - Justification: the existing palette already has the right sobriety. Each colour now has one meaning, the way a field key does.
- **Grid and composition:** a 12-column grid with a fixed left **margin column** (2 columns on desktop) for plate numbers and annotations, like a notebook margin. The margin collapses into an inline label row on mobile.
- **Image treatment:** no photography. The single moving image is the product video, framed as a "field film" with an honest caption. The illustrated cast is not used because it does not fit the method register.
- **Graphic elements:** the quadrat (a square sampling frame with a hairline grid); category glyphs (○ □ △ ◇) as a key; dashed hulls around a pattern; specimen tags; hatching through SVG patterns (lines, not gradients); the brand R pattern at low contrast in the final ask.
- **Iconography:** none in the usual sense. Glyphs from a scientific key, plus numerals.
- **Motion philosophy:** "Don't disturb the subject." Motion exists only where it explains the method: dots being sampled, a tag detaching (identity separated), the plot tilting from field view to plan view. Everything is `transform` or `opacity`, and nothing animates on scroll for decoration. With reduced motion, every state is shown flat and complete, and the stepper still works.
- **Interface details:** square corners with one clipped corner on tags; 1px rules; focus rings are a 2px ink outline with a gold offset; buttons are solid ink or outlined, with no shadows.

## D. Website narrative
1. **First impression:** "One comment is an anecdote. A pattern is something you can fix." The hero's plate shows it happening.
2. **Understanding:** why the usual instruments disturb what they measure (the observer effect), and what leaders miss as a result.
3. **Credibility:** the method in full, written as a protocol, and a published data table with its own limits.
4. **Product:** one finding written out in full, from root cause to owner, deadline and success measure, plus what employees see afterwards.
5. **Ask:** the pricing ledger with the real opening offer and what happens after it, a short FAQ, then a single closing call to action.

## E. Signature moment: "Plate 1: from observation to pattern"
In the hero, a quadrat lies in perspective like a sampling frame on the ground (**field view**). You step through four stages, or watch it run once:
1. **One observation.** A dot arrives with an identity tag. The tag detaches and moves to a separate "identity" column: *kept apart*. Caption: "One submission is an anecdote. On its own, it never becomes a finding."
2. **Sampling.** Weeks of submissions fill the frame, keyed by category glyph. Most of it is noise.
3. **Pattern.** Independent submissions on the same theme light up in marker gold, and a dashed hull is drawn around them. The frame tilts flat into **plan view**: moving from the field to the desk.
4. **Finding.** A specimen tag attaches to the cluster: title, urgency and owner by role, linking to the full finding further down.

It shows the brand's three hardest-to-explain truths in eight seconds: identity is separated, single comments don't surface, and output is an owned action. It is labelled *Illustrative example*.

## F. Page architecture
| Plate | Section | Purpose |
|---|---|---|
| — | Offer strip, header | The real deadline (40% until the January 2027 launch) and the nav |
| Pl. 01 | Hero + sampling plot | What RITON is, who it is for, and the signature moment |
| Pl. 02 | The observer effect | What leaders can't see, and why surveys, reviews, town halls and exit interviews miss it |
| Pl. 03 | Knowing → acting | The proposition: the gap between the observation and the intervention |
| Pl. 04 | Method (protocol 01–07) | The full loop, plus the field film |
| Pl. 05 | Specimen: one finding | Full illustrative finding and the employee-facing outcome |
| Pl. 06 | Recorded / kept apart / seen | Trust for employees: data table, the limits of the method, the contractual prohibition, crisis note |
| Pl. 07 | Pricing ledger | Tiers, a monthly/annual switch, 40% opening offer and what happens after it |
| Pl. 08 | Field questions | FAQ and objections |
| — | Final ask + footer | One CTA, contact and company details |

## G. Engineering notes
- Plain HTML, one CSS file and one JS file, with no libraries. Fonts come from Google Fonts. The only image asset I made is `assets/film-poster.jpg`, a frame extracted from the brand film.
- The 3D is a single CSS `perspective` + `rotateX/rotateZ` on the plot, which the browser composites.
- The grep for "gradient" across the code finds only the comment that forbids it.

## H. Self-critique
**Three weakest decisions, and what changed**
1. **Embedding the product video.** The brand film shows the retired £500 pilot banner and a chat line that overstates anonymity (a section D phrase). Showing it uncritically would undo Pl. 06.
   - *Changed:* it stays as a "field film", but the caption states plainly what is out of date. It has a poster frame from the film's own title card, and a solid play button replaces the native controls, whose gradient scrim broke the no-gradient rule.
   - *Still weak:* the honest move would be a re-cut film. Ask RITON.
2. **The hero plate's first frame.** In round 1 the identity tag's text overflowed its row, the H1 pushed the CTAs below the fold at 1440×900, and at 390px the tilted frame clipped at the left edge.
   - *Changed:* the H1 scale is reduced, the tag copy is shorter and its row height flexible, and the tilt is scaled down on mobile. A glyph key now explains the category shapes and the gold markers.
3. **Pricing on mobile is long.** Four tiers with full feature lists stack to several screens. The ledger rules keep it orderly, but a buyer must scroll.
   - *Kept:* the feature lists are verbatim from the live site and shortening them risks misquoting. A future pass could collapse the lists behind a disclosure on small screens.

**Other limits I know about**
- The illustrative finding (F-03) is mine. It is labelled in two places, but its dates (Dec–Jan) are invented for the example.
- "Book a call" goes to the Calendly link, whose event length conflicts with the site (B10), so no duration is stated.
- The account table's "work email / team, role" and the submission's "team / seniority" both carry team. That is accurate to the DPA, but a careful reader may ask why team appears twice. Pl. 06 answers it.

**How distinct is it from conventional B2B SaaS?** It has no dashboard mock-up, gauge, logo wall, icon grid, gradient, glow or card stack. The page is a numbered record with a margin column; the hero is a sampling diagram rather than a product screenshot; the trust section is a published data table with a "limits of this method" note. The closest conventional element is the pricing row, which is a ledger with hairlines rather than four floating cards.

## Skills invoked, and what each changed
- **threejs-webgl:** loaded and weighed for the sampling frame. Rejected, because a scene would add ~150 KB, render through SwiftShader in headless testing and on low-end machines, and say nothing that a flat SVG plus one CSS perspective transform can't. The sampling frame uses the skill's camera reasoning (a modest perspective of 1100px, and a tilted ground plane read from above), implemented in CSS.
- **lightweight-3d-effects:** it pointed to decorative 3D (Zdog, Vanta, tilt cards). I used its core lesson, depth as a micro-interaction rather than a background, and none of its libraries. The one 3D effect is the quadrat moving from "field view" (rotateX 56°, rotateZ −34°) to "plan view" when a pattern is found. It carries meaning, has no hover tilt and no animated background.
- **animation-performance:**
  - Every animation is `transform` or `opacity`, including the tilt, the dots, the identity row sliding in, the hull and the finding tag.
  - No `transition: all`. Button transitions list `background-color, color` explicitly.
  - No `will-change`, no rAF loop and no scroll listeners.
  - Autoplay starts from an IntersectionObserver, runs once and stops for good when someone clicks.
  - Reduced motion sets every duration to 0 and shows the finished, flat plate.
- **karpathy-guidelines:** no libraries and three files (~230 lines of JS in total). The billing switch is pure CSS (`:has()` on radio inputs). Assumptions that could not be verified (call length, ICO registration, the k-threshold, the health-score scale) are left out of the copy rather than guessed.

## Verification
- `shoot.js` was run 3 times at 1440×900 and 390×844, plus `REDUCED=1` at 1440×900 and 360×800. Every run reported overflowX 0 and no console errors.
- Separately checked: each plate stage at desktop and mobile, the mobile menu, keyboard focus rings, and the monthly/annual switch.
