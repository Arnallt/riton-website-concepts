# Jury: Commercial Strategist (B2B SaaS positioning and conversion)

The question I judged each entry on: would a serious founder or People leader understand the product, trust a company with no customers, and take the next step?

## What I checked
- I read every `index.html` as plain text, including copy injected by JS.
- I checked every price, offer term and CTA href against CONTENT_AND_CLAIMS A2–A7 and D.
- I reviewed the pre-captured 1440 and 390 screenshots.
- I captured each pricing section at 390px with Playwright, in `jury/shots/cs-extra/<X>-390-pricing.jpg`.
- I checked horizontal overflow, console errors, the robots meta and load time.

Findings that apply to every entry:
- **Prices:** all six entries have every price right: £399 / £799 / £1,599, £239.40 / £479.40 / £959.40, £3,990 / £7,990 / £15,990 and £2,394 / £4,794 / £9,594. Each also gets the 40% first-commitment terms, the January 2027 end date, the VAT note and the minimum-commitment rules right.
- **CTAs:** every CTA goes to a real destination: `app.riton.co.uk/signup`, `/auth`, `riton.co.uk/pilot`, `calendly.com/nexus-kcg/30min` or `mailto:hello@riton.co.uk`. None uses `href="#"`.
- **Banned claims:** no entry sells the £500 pilot or a free trial. None uses ICO, SOC 2, "untraceable", "100% anonymous", testimonials or logos. None uses the B-section stats.
- **Technical checks:** every entry has 0 px overflow at 390, no console errors and a `noindex` robots meta.
- **No entry auto-fails.** The differences are in clarity, conversion craft and how honestly each one earns trust.

## Scores

| Entry | Creative 20% | Visual 15% | Product 15% | Trust 15% | Commercial 15% | UX/a11y 10% | Tech 10% | **Weighted /10** |
|---|---|---|---|---|---|---|---|---|
| A | 8 | 7 | 8 | 9 | 8 | 7 | 8 | **7.90** |
| B | 7 | 8 | 9 | 9 | 8 | 8 | 8 | **8.10** |
| C | 8 | 8 | 9 | 9 | 9 | 7 | 6 | **8.15** |
| D | 8 | 8 | 9 | 10 | 9 | 8 | 8 | **8.60** |
| E | 9 | 8 | 8 | 7 | 7 | 7 | 7 | **7.70** |
| F | 8 | 7 | 9 | 7 | 7 | 6 | 8 | **7.50** |

---

## A: navigation and plotting ("bearings", "fix")

**Strongest**
1. **Interactive headcount input in pricing.** Typing "120" returns "Growth. £479.40 a month for your first 3 months with the opening offer, then £799. Excl. VAT." No other entry has this, and it answers the price-checker's question in one move.
2. **A "Position report" stating where RITON is today.** It lists operator, company number, founder, cohort status and launch date, plus "Customer logos: None shown. We won't show logos or quotes we don't have." This is the most direct honest substitute for social proof.
3. **The loop has a "Visible to" column on every step,** and there is a slider that shows one submission failing to become a finding until it is echoed. This explains how a theme gets promoted to a finding better than any other entry.

**Weakest**
1. **The hero line is hard to parse.** "RITON takes the fix, then hands it to someone who can make it" uses a navigation pun ("take a fix") that a founder will read as odd English.
2. **On mobile the CTA falls below the first viewport,** after the compass graphic.
3. **The visual is cerebral.** The compass and "bearing" vocabulary asks the buyer to learn a metaphor before getting the value. "Clutter" and "contact" are jargon.

**Factual or pricing errors:** none found.
**Auto-fail:** no.

---

## B: field science ("plates", "specimen", "methods note")

**Strongest**
1. **The finding specimen is complete and believable.** It shows signals count, where, root cause, three dated steps with owners, success measure, and "What employees see · outcomes feed". It is clearly labelled "Illustrative example · not customer data", and it is the best single answer to "show me what I get on Monday".
2. **The video caption is honest:** "The £500 pilot it shows is retired … And the chat's opening line overstates anonymity: Pl. 06 describes what is actually kept apart." This turns a liability (the old video) into credibility.
3. **The "Methods note: the limits of this method" box** says submissions can't be pulled back, small teams need care, and gives the risk-to-life exception and crisis numbers. Separately, the FAQ "Who is behind RITON?" says "there are no customer logos on this page, and we won't invent any." It also lists the opening-offer inclusions verified on /pilot.

**Weakest**
1. **The hero is a little academic.** "One comment is an anecdote. A pattern is something you can fix." is good, but it does not say "feedback platform" or show a price above the fold.
2. **The hero graphic is abstract.** An isometric scatter of shapes reads as data art, not product.
3. **"Plate" numbering is decorative,** and the comparison table is long. The specimen and the trust content sit deep in a page of about 15,800 px on mobile.

**Factual or pricing errors:** none. The specimen's "act within 2 weeks" and dated deadlines are invented detail, but they are inside an example that is clearly labelled illustrative.
**Auto-fail:** no.

---

## C: musical score ("as heard / as scored", motifs)

**Strongest**
1. **The hero is the most commercially complete.** It has a plain promise ("Your people already know what needs fixing. RITON writes it down as a plan."), the loop in one sentence including "Then employees see what changed", and audience, price and offer in one line: "For organisations of roughly 30 to 500 people. From £399 a month, with 40% off your first commitment until the January 2027 launch."
2. **It shows the product better than any other entry.** The weekly read includes an **employee-facing summary** quote, which is the only entry that shows what the outcomes feed would say. It also has an 8-week "single note vs motif" table that shows why one-off remarks don't become findings.
3. **It is precise and honest where the claims are uncertain.** It uses a visible `[TBC: minimum group size for team-level findings, to be confirmed by RITON]` placeholder exactly as the brief requires. The FAQ "What happens when the opening offer ends?" answers the price-checker's next question. Per-tier CTAs name the plan ("Get started with Growth").

**Weakest**
1. **On mobile the hero CTA is pushed below the illustration,** so there is no Get started in the first viewport at 390.
2. **Weakest technical execution.** The video has `preload="metadata"`, no poster and renders as a black box. The page took about 15.8 s to reach network idle in my run. The JS is the heaviest of the six, at roughly 83 KB of HTML, CSS and JS.
3. **Musical notation adds a decoding cost,** for example the "f This month" urgency mark and "H Fine" as a section label.

**Factual or pricing errors:**
- Minor: "The live demo is available by request: book a call". The live demo is "temporarily unavailable"; the verified wording is "Demo access is by request".

**Auto-fail:** no.

---

## D: theatre ("backstage", "sightlines", "cues")

**Strongest**
1. **The best trust writing of the six.** The FAQ "Is it completely anonymous? We avoid that word, because it promises too much … We'd rather you knew that than assumed otherwise." is the line a sceptical People leader or employee needs. It is backed up by:
   - an interactive **Sightlines** panel ("choose a seat": manager/HR, AI analysis, RITON's database, you), showing exactly what each party sees
   - "Admins invite people by work email, so they know who has an account. They never see what an account wrote."
2. **"The company behind the curtain" is a clean credibility block.** It covers operator and company number, founder, data storage, AI sub-processor, DPA, the 48-hour breach notice, "Decisions: made by your managers" and launch status. It sits next to "There are no logos or testimonials on this page. We haven't earned them yet, and we won't invent them." For a pre-revenue company this earns credibility honestly.
3. **The conversion journey is strong.** The first viewport has a complete illustrative finding with three owned steps and timelines, plus "Plans from £399 a month for up to 49 employees. 40% off…". At 390, Get started and See how it works are both above the fold. Get started and Book a call are paired after pricing and again at the close. The pricing note lists the verified opening-offer inclusions. The loop names who acts at each cue (Employee → RITON → Analysis → Leadership → Owners → Everyone).

**Weakest**
1. **"Everyone backstage already knows." is oblique as an H1.** The subhead rescues it, but a founder scanning for 3 seconds gets a metaphor, not a category.
2. **Theatre vocabulary can feel twee to a CFO or COO:** "The crew sees the change", "Questions from the house", "Their name stays in the wings".
3. **Mobile pricing has a label bug.** The Enterprise features row is labelled "ANNUAL" instead of "Includes". The loop and finding cues also show "Q7 standby: outcomes feed" type labels that need explaining.

**Factual or pricing errors:** none.
- "Anthropic PBC, USA. No identity data is sent." matches the DPA ("No identity data transferred").
- "RITON states that nothing is retained after each call" is correctly attributed to RITON as its own statement.

**Auto-fail:** no.

---

## E: survey map ("most of your organisation is unmapped")

**Strongest**
1. **The most distinctive and ownable idea.** "Most of your organisation is unmapped." plus the zoom control ("Try to zoom in on a person … Not drawn at this scale") makes the patterns-not-people promise tangible.
2. **The pricing has a headcount scale bar.** The opening-offer box covers "what happens after it" in four plain points, including "Annual prices are 10 months at the standard monthly price; the opening offer takes 40% off that".
3. **The legend (who sees what) is precise.** It is colour-keyed into shown / stored-not-shown / sent-without-identity, and the FAQ is split "For leaders" and "For employees".

**Weakest**
1. **Positioning slip.** "One survey, run every week, that ends in a change." calls RITON a survey, which undercuts the core "not a survey" differentiation.
2. **There is no "who is behind RITON" content.** The founder is absent, there is no no-logos statement and no Book a call until the final section. That makes it the weakest credibility story for a company with no proof.
3. **Small execution faults.** At 390 the "500" and "EMPLOYEES" labels overlap on the pricing scale bar. The page depends on the Motion library from a CDN.

**Factual or pricing errors:**
- Soft overreach in JS copy: "A finding can name a team. It never names a person." This is not in the claims register, though it is consistent with "patterns, never individuals".
- "Change the scale. The people never come into focus." leans absolute. It is caveated later in the Notes.

**Auto-fail:** no.

---

## F: intake register ("handed in", item 0417)

**Strongest**
1. **The best headline of the six:** "Handed in without a name. Acted on with one." It states the anonymity promise and the accountability promise in eight words.
2. **The clearest single walkthrough of the full loop.** An interactive record follows item 0417 through all seven stages, and the "Who" field stays empty throughout ("Held in a separate table. Not on this record."). The closing outcomes-feed post makes "employees see the change" concrete.
3. **The pricing table is the most scannable on desktop.** It shows standard monthly, offer monthly, annual and offer first year in one table, plus the "Not a survey / Not a dashboard / Not a suggestion box" contrast. It is the lightest build.

**Weakest**
1. **No in-page navigation below 1180 px.** `.index { display: none; }` leaves no menu on tablet or mobile, so a phone visitor cannot jump to Pricing or Who sees what.
2. **Thin credibility.** There is no founder and no "who is behind RITON" or no-logos statement. The company number appears only in the footer. The final CTA offers Get started plus email but drops Book a call.
3. **The 390 pricing layout separates each tier's features from its price,** which makes plans harder to compare. The FAQ also sends demo seekers into the /pilot loop that RESEARCH flags.

**Factual or pricing errors:**
- Minor: "The live demo is available by request: ask about the opening offer" links to /pilot. The live demo is temporarily unavailable, and /pilot is the page the demo loop already bounces back to.

**Auto-fail:** no.

---

## Ranking (weighted)
1. **D: 8.60**
2. C: 8.15
3. B: 8.10
4. A: 7.90
5. E: 7.70
6. F: 7.50

## Recommended winner: D

D is the entry most likely to turn a sceptical founder or People leader into a booked call or a signup:
- **It understands the buyer's real objection.** For a new company, the objection is "can I trust you, and can my people trust this?", not "what features are there". D answers it better than anyone: "We avoid that word", the Sightlines panel, and "We haven't earned them yet, and we won't invent them".
- **It shows the product immediately and correctly.** A full illustrative finding with owners and timelines sits in the hero, the price anchor is above the fold, and both CTAs are visible at 390.
- **It covers every stage of the loop** with who acts at each one, and has no factual errors.

C is a close second on commercial copy but loses on mobile CTA placement and technical execution.

## What the winner should adopt from the others

**Pricing and offer**
1. **A's headcount calculator** ("120 people: Growth. £479.40 a month … then £799. Excl. VAT."). This is the single most useful pricing device across the six: it removes tier guesswork for the price-checker (journey J3). Put it at the top of D's price list.
2. **C's FAQ "What happens when the opening offer ends?"** and its plan-named CTAs ("Get started with Growth"). They answer the next objection and make the click feel committed to a plan.
3. **E's "Pre-launch edition" framing and an offer-off state.** The offer ends in January 2027 and the page needs a ready variant. E's four-point "opening offer, and what happens after it" box is the cleanest wording to reuse.

**Product proof**
4. **C's employee-facing summary inside the finding,** plus C's single-note-vs-motif table. Together they prove the last step of the loop and the "one submission never becomes a finding" rule visually, rather than only asserting them.
5. **B's honest video caption,** if D keeps the video. D's caption only says "recorded before the current offer". B also flags that the chat's opening line overstates anonymity. Naming that explicitly turns a known liability into credibility.

**Trust and claims**
6. **C's visible `[TBC: minimum group size…]` placeholder** in the small-team caveat. It is required by the brief, and it signals precision to HR and legal readers.
7. **F's line "Handed in without a name. Acted on with one."** Use it as a section headline or as the hero's supporting line. It does more category work in eight words than "Everyone backstage already knows." If the client wants a plainer H1, this is the swap.

**Fixes to make in D itself**
8. Correct the mobile Enterprise "ANNUAL" label.
9. Keep demo wording to "Demo access is by request: book a call". Never say "live demo".
10. Consider toning down two or three of the theatre labels ("The crew", "Questions from the house") in a buyer-facing build.

---

## Deliberation

### The strongest argument against D, and my answer
The creative director's case is that D's theatre lives in the words ("Q1–Q7", "the crew", "behind the curtain"), not in an image the brand owns. Strip the copy and D is a handsome, generic editorial page. I accept that. The trust critic adds that the theatre vocabulary sometimes hides plain meaning, which I had already marked as D's main weakness.

The point that changes my vote is about portability. What I rewarded in D is copy and information architecture:
- the "We avoid that word" FAQ
- the no-logos note
- the "company behind the curtain" facts
- a price anchor in the hero
- CTAs paired after pricing

All of it can be carried into another direction as words without changing that direction's identity. A visual identity cannot be carried that way. Picking D would mean either keeping a look that doesn't belong to RITON, or inventing one later, which is the merged result this round rules out. So D's lead in my scores comes from things the winner can borrow. A's and E's leads come from things it can't.

### A or E
I'm choosing between them on commercial grounds.

**E** has the better poster and the best legend. But it has the weakest buyer path of the three:
- no founder, no "who is behind RITON" content and no no-logos statement, which is the main trust gap for a company with no customers
- no price anchor in the hero
- Book a call appears only at the end
- a positioning slip: "One survey, run every week" sells RITON as a survey when its whole pitch is that it isn't one

**A** already has the three things that convert a founder:
- the headcount-to-plan calculator, the best pricing device in the set
- a "Position report" that states plainly where the company is today, including "None shown. We won't show logos or quotes we don't have."
- a "Visible to" column on every step of the loop

Its art also shows how a finding forms: three echoes meet before a fix is drawn. So A's weaknesses are surface fixes, while E's are gaps in content and positioning.

### My vote: A
**What must change in A:**
1. **Hero.** Replace "RITON takes the fix, then hands it to someone who can make it" with a plain statement of what RITON is and the action loop. Keep the plotting log and the gold triangle.
2. **Mobile first viewport.** At 360–390, the first viewport must contain the H1, the one-line "What", and Get started. The compass graphic goes below.
3. **Hero price line.** Add a line under the CTAs: "Plans from £399 a month, set by headcount. 40% off your first commitment until the January 2027 launch. Excl. VAT."
4. **Conversion path.**
   - Put "Book a call with the team" next to Get started after pricing as well as at the close.
   - Keep CTAs to two kinds only: Get started and Book a call.
   - Demo wording stays "Demo access is by request".
5. **Copy to carry over as words, in A's register.** This is copy, not identity.
   - D's "Is it completely anonymous? We avoid that word…" FAQ.
   - C's "What happens when the opening offer ends?" FAQ.
   - C's `[TBC: minimum group size]` placeholder in "What we won't claim".
   - Give the illustrative finding an employee-facing outcome line, so the last step of the loop is shown, not just described.
   - F's empty WHO field on each plotting-log entry, as the creative director proposes. It uses A's existing ruled-record language.
6. **Claims hygiene.**
   - Wherever "no names or emails" appears, say that team and seniority metadata are included.
   - Scope every "never" to managers and HR, with the wellbeing exception linked.
   - Make the offer-off state ready for January 2027.
7. **Plain labels.** Drop the jargon a buyer has to decode ("Clutter", "Contact", "bearing") from headings and controls, or explain it on first use.
