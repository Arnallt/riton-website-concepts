# Jury: Product, Trust and Engineering Critic

Lens: does the experience build confidence without overstating what RITON does? Every privacy statement was checked against CONTENT_AND_CLAIMS.md section E (data flow) and section D (NEVER SAY).

Method:
- Scripts: `scratchpad/te-audit.js` and `scratchpad/te-probe.js`, run in Playwright Chromium against `http://127.0.0.1:8790/docs/riton-redesign/blind/<X>/`.
- What they tested:
  - Desktop (1440×900): network requests, JS weight, console errors, the first 45 Tab stops with their computed focus style, and heading and image structure.
  - Mobile (360×800): overflow, the mobile menu operated by keyboard (Enter/Escape), tap targets, and text under 12px.
  - `reducedMotion: 'reduce'`: running animations and invisible text after a full scroll.
  - Each signature interaction, driven by keyboard only.
- External CTAs were HEAD- and GET-checked.
- Extra shots are in `jury/shots/te-extra/`.

## Scores

| Criterion (weight) | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| Creative distinctiveness (20%) | 8 | 7 | 7 | 7 | 9 | 8 |
| Visual quality / art direction (15%) | 7 | 8 | 7 | 8 | 8 | 7 |
| Product comprehension (15%) | 8 | 9 | 8 | 8 | 9 | 9 |
| Trust and credibility (15%) | 9 | 9 | 8 | 8 | 8 | 9 |
| Commercial effectiveness (15%) | 7 | 7 | 8 | 8 | 7 | 7 |
| UX and accessibility (10%) | 6 | 7 | 7 | 8 | 8 | 5 |
| Technical quality and performance (10%) | 8 | 9 | 8 | 9 | 7 | 9 |
| **Weighted total /10** | **7.65** | **7.95** | **7.55** | **7.90** | **8.10** | **7.80** |

No entry auto-fails:
- None uses fabricated testimonials, logos, results, certifications or scarcity.
- None claims ICO registration.
- None uses the unsourced stats.
- None sells the £500 pilot, and none promises absolute anonymity.
- Every example finding is labelled Illustrative example.

All six are, in the main, accurate to section E. The differences are in degree, plus one recurring problem: the product video.

## Shared test results

| | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| JS (uncompressed) | 11.5 KB | 4.6 KB | 24.8 KB | 0.6 KB | 75.9 KB (Motion 11.18.2 from jsDelivr: 65 KB) | 2.5 KB |
| External hosts | Google Fonts, Fontshare (api + cdn) | Google Fonts | Google Fonts | Google Fonts | jsDelivr, Google Fonts | Google Fonts |
| Console errors / failed requests | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| `noindex`, `lang=en-GB`, skip link, one H1, no heading skips | yes | yes | yes | yes | yes | yes |
| `img` alt | logos `alt="RITON"` | same | same | same | same | same |
| Horizontal overflow at 360 | none | none | none | none | none | none |
| Mobile menu (keyboard) | opens, Esc closes, link closes | yes | yes | yes, Esc returns focus | `<dialog>` index, focus to Close, Esc returns focus to opener | **no mobile nav at all below 1180px** |
| Reduced motion | 0 running animations | 0 | 0 (decorative remarks hidden) | 0 | 0 | 0 |
| Tab stops without a visible focus style | 0 | 0 | 0 (native video controls only) | 0 (native video controls only) | 0 | 0 |
| Video captions / transcript | n/a | **none** | **none** | **none** | n/a | n/a |

Notes on the table:
- The automated contrast sweep flagged nothing substantive. The hits in C and E were translucent-header artefacts of the measurement, plus a decorative "−"/"–" glyph at about 1.6–2.4:1.
- CTA destinations all return 200:
  - riton.co.uk/pilot
  - app.riton.co.uk/signup
  - app.riton.co.uk/auth
  - riton.co.uk/legal
  - calendly.com/nexus-kcg/30min
- The `/legal#privacy|#dpa|#terms|#cookies|#wellbeing` anchors are rendered client-side, so a static check cannot confirm them; the register says they exist.
- No in-page anchor is broken, and there are no `href="#"` links.
- The mp4 range-request limitation of the local server did not cause any failures.

---

## A: Navigation and bearings ("Take the first bearing")

**Privacy statements: pass**
- "The words and the account are stored in separate database tables, with no direct link between them." (DPA wording)
- "User IDs are never passed to the AI, and it is told not to reproduce anyone's phrasing."
- Data table rows:
  - "Work email, team and role level … Not next to your words … Subscription + 30 days"
  - "Team, seniority, time, mood and category stored with each submission … In aggregate findings … 12 months, then deleted"
  - This matches E2/E3 exactly.
- "The weekly analysis is carried out by Anthropic in the US, under EU standard contractual clauses and the UK Addendum, with no names or emails included."
- "What we won't claim: In a small team, a pattern can narrow down who might have said something…" This is the most candid limitation statement of the six.
- Wellbeing exception, with Samaritans and NHS 111.
- "RITON doesn't publish a fixed number" (for the group threshold). This correctly avoids B6.

**Privacy statements: borderline**
- "Visible to: No one alongside your words" is true per E. It is terse, but it holds.

**Tests**
- The range slider (`#n`, labelled "Submissions echoing this theme") works with arrow keys. The description updates in an `aria-live="polite"` region.
- The headcount calculator works: 75 gives "Growth. £479.40 a month for your first 3 months…, then £799. Excl. VAT".
- Mobile: at 360×800 the compass renders above the H1, so **the first viewport does not say what RITON is**.
- 14 tap targets under 24px and 11 text nodes under 12px at 360.
- A third font host (Fontshare) is loaded.

**Strongest**
1. The headcount calculator answers "what does it cost?" in one action and states the post-offer price and VAT.
2. "What we won't claim" plus the per-datum table: the best-calibrated trust copy.
3. The slider is meaningful: it explains a real rule ("a single submission never becomes a finding"; minimum of 3 to run).

**Weakest**
1. On mobile the hero leads with decoration; the H1 is below the fold at 360.
2. The bearings metaphor needs decoding ("contact", "fix", "clutter") before it pays off for a buyer.
3. Small mono labels and tap targets are dense on mobile; there is an extra font provider.

**Auto-fail:** none.

---

## B: Field-science plates ("One comment is an anecdote")

**Privacy statements: pass**
- "The submission keeps only its context: team, seniority level, time, mood rating and category."
- "Findings can name teams, seniority layers and categories. That's how patterns are found." This correctly rejects B4.
- "The weekly analysis is run by Anthropic PBC in the US. It receives submission text without user IDs, names or emails, under EU SCCs and the UK Addendum."
- "Anonymous here means separated… It doesn't mean RITON holds nothing about you." This is section E's framing almost verbatim.
- "Submissions can't be pulled back… can't be retrieved or deleted on request."
- Video caption: "the chat's opening line overstates anonymity: Pl. 06 describes what is actually kept apart." It is the **only entry that discloses the video's NEVER-SAY line**.

**Privacy statements: minor**
- The comparison row "A continuous, anonymous channel. No date, no audience…" means no scheduled date. A timestamp *is* stored, though, so "no date" is ambiguous next to privacy copy. Reword it to "No fixed date".

**Tests**
- The plate stepper (four `aria-pressed` buttons) works by Enter. The caption updates in an `aria-live` region.
- The video uses a custom play button and has no native `controls` until it is played. It has no captions or transcript.
- 19 text nodes under 12px at 360 (mono plate labels).
- JS is only 4.6 KB.

**Strongest**
1. The most precise employee section: A/B/C columns, then "Methods note: the limits of this method".
2. The hero plate shows identity separation ("Account table · work email, team, role … no direct link to submissions") instead of asserting it.
3. Very light, robust engineering.

**Weakest**
1. It still embeds a video that shows the retired £500 pilot and a "can't be traced" line, even if captioned.
2. The scientific-plate idiom is handsome but conventional editorial-SaaS. It is less ownable than E or F.
3. Tiny mono labels on mobile, and the video has no captions.

**Auto-fail:** none.

---

## C: Score and notation ("RITON writes it down as a plan")

**Privacy statements: pass**
- Per-row table:
  - "Your work email: Account table… Never next to anything you write. Your employer invited you, so they know you have an account." This is a nice honest touch.
  - "What you write: Submission table, separate from your account. Deleted after 12 months. Yes, without your user ID."
- "The AI runs in the US. Analysis is done by Anthropic PBC…"
- Crisis numbers are given as working `tel:` and `sms:` links.
- "Breach notification to you within 48 hours" (DPA A9, verified).

**Privacy statements: weak**
- The video caption only says "the pilot offer shown in the video has been retired". It **does not correct the chat's "can't be traced" line** (a section D item), so an unqualified NEVER-SAY claim plays on the page.

**Tests**
- The "Show as heard / Show as scored" toggle works by keyboard. It changes its label but has **no `aria-pressed`/state**, and the change is not announced.
- Decorative remarks render at about 0.24 opacity (they are decorative, but not `aria-hidden`).
- The `motif-table` overflows its container at 360. It scrolls rather than clipping, but it is wide.
- 22 text nodes under 12px at 360.

**Strongest**
1. The hero states price, audience and offer under the CTAs; the strongest buyer clarity in the first viewport.
2. The finding card plus "A single note, or a motif?" table makes the threshold idea concrete.
3. The trust table is organised by who reads what.

**Weakest**
1. The unqualified video, as above.
2. The highlighted-snippet hero reads close to "real employee quotes". It is labelled, but the employee-voice cloud is the pattern D warns about.
3. The toggle state is not exposed to assistive tech, and the notation metaphor is thin beyond the hero.

**Auto-fail:** none.

---

## D: Theatre ("Everyone backstage already knows")

**Privacy statements: pass**
- "Is it completely anonymous? We avoid that word, because it promises too much." The best FAQ answer in the set.
- "Admins invite people by work email, so they know who has an account. They never see what an account wrote."
- Sightlines, analysis seat: "anonymous submission text, category, mood and team and seniority metadata. This goes to Anthropic PBC in the US…"
- "In a very small team, any finding about that team narrows the field, and no system can fully change that."

**Privacy statements: minor**
- The summary row "AI analysis: Anthropic PBC, USA. No identity data is sent." is a DPA quote. Team and seniority metadata *is* sent, though; the sightline copy says so, but the summary row alone could mislead. Add "team/seniority metadata only".
- The video caption ("recorded before the current offer… this page and our terms are current") does not specifically correct the "can't be traced" line.

**Tests**
- The sightline seat picker is pure CSS radios (`:has`). Arrow keys switch seats, and a gold 2px focus ring is visible.
- The whole page ships 620 bytes of JS.
- The menu closes on Escape and returns focus to the toggle.
- 0 text nodes under 12px at 360; the cleanest mobile type.

**Strongest**
1. The sightlines device is the most meaningful interaction in the set. It answers "who sees what" per seat, without JS.
2. The best accessibility and engineering baseline: no JS dependency, keyboard-native, robust focus.
3. The hero finding card is fully specified (root cause, plan with owners and weeks, signals), so a buyer sees the output immediately.

**Weakest**
1. The video's overstated chat line is not called out.
2. The theatre metaphor ("wings", "house", "crew") wears thin and occasionally obscures plain meaning.
3. The all-caps condensed nav and buttons hurt scanning slightly.

**Auto-fail:** none.

---

## E: Survey map ("Most of your organisation is unmapped")

**Privacy statements: pass**
- Legend: "Your work email, so you can sign in. Your team and role level, to help find patterns. Your name is not stored with your submissions."
- "What you wrote, with your team name, seniority level, a timestamp, a mood rating and a category… deleted automatically after 12 months." This is complete per E3.
- "Your words, category, mood rating and team-level details go to Anthropic in the US… RITON states nothing is retained after the analysis call." This attributes the claim correctly (B19).
- "In a small team, details like timing and role can narrow things down."
- FAQ: "RITON does hold your work email, team and role level, and in a small team context can narrow things down."

**Privacy statements: borderline**
- The H2 "Change the scale. The people never come into focus." and the scale caption "A finding can name a team. It never names a person." are headline-level absolutes. The second describes the output design, which is fine. The first, read alone, implies non-identifiability, which section D and B5 caution against for small teams.
- "Nobody in your organisation sees an individual's submission." This sits in tension with the wellbeing escalation (B26). E does disclose the escalation in the legend, but the sentence should be scoped.

**Tests**
- The scale radios (Organisation / Team / One person) work with arrow keys, and the description updates in a live region. "One person" shows "Not drawn at this scale" plus the real rule; the interaction carries the actual policy.
- The zoom buttons are labelled and correctly disabled at the limits.
- The mobile index is a proper `<dialog>`: focus moves to Close, Escape closes it and returns focus to the opener, and a link closes it and navigates.
- Motion is loaded from a CDN (65 KB) for enhancements that are switched off under reduced motion. The page works without it, but it is a third-party runtime dependency.
- 2 SVGs are not hidden and have no name.
- Fewest small tap targets at 360 (3).

**Strongest**
1. The most ownable concept: "unsurveyed territory" lands the problem, and the generalisation metaphor explains aggregation honestly.
2. The legend is the best piece of employee-trust information design: four states (shown / stored-not-shown / sent-without-identity / your view) mapped onto every datum.
3. The best mobile navigation pattern in the set, and solid keyboard semantics.

**Weakest**
1. The two headline absolutes above need softening.
2. 65 KB of CDN JS for optional motion, the heaviest and the only third-party script.
3. Commercial path: pricing sits deep and the hero has no price anchor (only the offer line); "Pre-launch edition" wording is cute but not explained.

**Auto-fail:** none.

---

## F: Intake office ("Handed in without a name. Acted on with one.")

**Privacy statements: pass**
- Hero record: "WHO: Not on this record. Identity is held in a separate table."
- Register: "Not your manager. Not HR. The text is analysed by Anthropic (US) without your user ID, name or email."
- "Small teams… details in what you write could still point to you. Describe the situation rather than details only you would know." This is practical, employee-first advice.
- "You can't delete one submission later… That is a consequence of the design."

**Privacy statements: minor**
- "No identity data is transferred." This is the DPA quote; the same caveat applies as for D.

**Tests**
- The Previous/Next stepper works by Enter. Focus stays on Next; "Stage 4 of 7: Finding" sits in a polite live region; buttons disable at the ends.
- On desktop, scroll also drives it (IntersectionObserver), and it respects reduced motion.
- **The header index nav is `display:none` below 1180px with no replacement.** At 360 the header holds only the logo and "Get started"; even "Sign in" is gone. Tablets and small laptops get no in-page navigation, which fails the brief's "navigation must work".

**Strongest**
1. The signature is the clearest expression of the product loop: one record fills in across seven stages, and the WHO field never fills.
2. Excellent employee-first trust copy with practical guidance.
3. Tiny, clean JS; no video liability.

**Weakest**
1. No mobile or tablet navigation, and no Sign in on mobile.
2. The "office/counter" voice is occasionally twee ("Questions people ask at the counter").
3. A plain, typographic look; visually less rich than B, D or E.

**Auto-fail:** none.

---

## Ranking (weighted)

1. **E**: 8.10
2. **B**: 7.95
3. **D**: 7.90
4. **F**: 7.80
5. **A**: 7.65
6. **C**: 7.55

## Recommended winner: E

E is the strongest overall:
- It has the most distinctive idea that still explains the product.
- Its legend gives employees the most legible account of the data flow.
- Its mobile navigation and keyboard model are the best of the set.

The map metaphor does real work: zooming to "One person" shows "Not drawn at this scale" plus the real rule, so the interaction *is* the policy.

E wins on condition that the two headline absolutes are scoped (see the fixes). On pure trust, B and D are the safest benchmarks. The final build should take B's "Methods note" and its explicit video correction, D's "We avoid that word" FAQ and its zero-JS sightlines approach, and F's small-team advice.

## Fixes the final build must make

**Trust**
1. Scope every "never" to what is documented:
   - "The people never come into focus" becomes something like "Findings are drawn at team scale, not person scale."
   - "Nobody in your organisation sees an individual's submission" becomes "Managers and HR never see individual submissions", with the wellbeing exception linked beside it.
2. Wherever "No identity data is sent/transferred" appears, add "team and seniority metadata are included" (E4).
3. If the product video is used, the caption must correct **both** the retired £500 pilot **and** the chat's "can't be traced" line (B's wording), or the video must be re-cut. Better still, do not autoplay it and do not place it in the trust section.
4. Keep "Anthropic (USA)" and "UK and EU data centres (Supabase)" together in one sentence. Never write "Hosted in the EU" or "data never leaves the UK/EU".
5. Do not mention ICO anywhere until C1 is resolved. Do not print any k-threshold (B6).
6. Keep "Illustrative example" on every finding, snippet cloud and map, including mobile crops where the label can scroll out of view.
7. Avoid "No date" or any wording that implies timestamps are not stored.

**Accessibility and UX**
8. Provide working navigation at every width; never hide the nav without a toggle (F's bug). Keep "Sign in" reachable in the mobile header for employees.
9. The first viewport at 360×800 must contain the H1 and the one-line description (A's bug); decoration goes below.
10. Toggles must expose state: `aria-pressed` on C's "Show as heard"-style controls, and live regions for any changing description (A, B, E and F already do this).
11. Video: native `controls`, a captions `<track>`, and a text transcript or summary.
12. Minimum 12px for any meaningful text, and 24×24px tap targets for inline links at 360 (A, B and C have many sub-12px mono labels).
13. Hide decorative SVGs and faded text with `aria-hidden="true"`, or give them names.

**Engineering**
14. Prefer zero or tiny JS. If Motion stays, self-host it or pin it with SRI, load it only when `prefers-reduced-motion: no-preference`, and make it an enhancement only. Use at most one font provider (Google Fonts), with `display=swap` and a subset.
15. Keep `noindex` until launch; keep the CTAs as verified (signup, auth, /pilot, Calendly, mailto).
16. Add a CI check that greps the final copy against section D's NEVER SAY list.

---

## Deliberation

**Final vote: D (switched from E).**

**The strongest argument against E,** taken from the commercial juror and confirmed under my own lens:
- E's central metaphor pays off in an absolute claim. "Change the scale. The people never come into focus." and "It never names a person" are the moments the concept exists to deliver. They are also the kind of claim section D and B5 caution against for small teams, where team, seniority and timestamp can narrow the field.
- I can soften the line, but then the poster loses its punchline. A trust-first homepage should not need to blunt its signature to stay accurate.
- E also calls RITON "one survey, run every week", which undercuts the "not a survey" positioning. It also has no founder or "who is behind this" credibility story, so for a company with no proof the credibility case rests on nothing.
- I still rate E's legend as the best single privacy diagram, but the page as a whole asks for more trust than it argues for.

**Against A, the creative juror's pick:**
- The bearings device is the most tightly bound to the mechanism, and A's "What we won't claim" is excellent.
- But at 360×800 the first viewport shows a compass and no statement of what RITON is.
- The metaphor ("contact", "clutter", "fix") also needs decoding before a buyer gets value.
- Both are fixable, but they hit the two moments that matter most commercially.

**Why D:**
- Its signature interaction (Sightlines: pick a seat, see exactly what that seat can see) *is* the honest data-flow explanation, rather than a metaphor that must be qualified afterwards.
- It ships 620 bytes of JS, is keyboard-native and is CSS-only.
- It says "We avoid that word, because it promises too much", which is the most credible trust line in the set.
- It shows a fully specified, labelled finding and a price anchor above the fold.
- Under the question "does it build confidence without exaggerating?", D is the only finalist that needs no headline rewrite.

**Build D, as D (no merged identities). What must change:**
1. Video: re-caption it to name both problems (the retired £500 pilot and the chat's "can't be traced" opening line), or drop it. Never let it carry trust copy.
2. Summary row: "No identity data is sent" becomes "No names, emails or user IDs are sent; team and seniority metadata are."
3. Small-team caveat: add a visible `[TBC: minimum group size]` placeholder; state no number.
4. Pricing: add a headcount-to-plan input written in D's own price-list idiom, so it is not A's calculator transplanted. It shows the opening price, the normal price afterwards and "Excl. VAT". Also fix the mobile Enterprise "ANNUAL" label.
5. Plain-language pass: keep the theatre frame for section titles, but buyer-facing labels and CTAs ("The crew", "Questions from the house", all-caps condensed buttons) should say plainly what they are. Use sentence case for nav and buttons for scanning.
6. Add a captions track and a transcript to any video; keep D's current zero-dependency, reduced-motion-safe baseline. Add no runtime libraries.
