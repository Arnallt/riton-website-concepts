# Jury

## How it worked
- **Three separate jury agents, judging blind.**
  - The six concepts were copied to `blind/A–F` using a shuffled mapping, recorded in `jury_key.json`. The jurors were told not to read that file, the concept folders, the seed or the ledger.
  - Every juror received the same standard screenshots in `jury/shots/` (1440×900 and 390×844), plus the live URLs and the source code.
- **Scoring:** each juror scored every entry from 1 to 10 on seven weighted criteria:
  - creative distinctiveness 20%
  - visual quality 15%
  - product comprehension 15%
  - trust 15%
  - commercial 15%
  - UX and accessibility 10%
  - technical 10%
- **Deliberation:** each juror then read the other two reports and cast one final vote among the three leading entries.
- **Full reports:**
  - `jury/creative.md` (creative director)
  - `jury/commercial.md` (commercial strategist)
  - `jury/trust-eng.md` (product, trust and engineering critic, who tested every entry in a browser)

## Key, revealed after judging
| Blind | Concept | Territory |
|---|---|---|
| A | concept-05 "Taking a Fix" | Navigation, radar |
| B | concept-02 "Field Record" | Scientific field research |
| C | concept-04 "The Score" | Music notation |
| D | concept-01 "The Prompt Book" | Theatre |
| E | concept-03 "Terra Cognita" | Cartography |
| F | concept-06 "Handed In" | Lost-property office |

## Weighted totals (/10)
| Entry | Creative director | Commercial | Trust & eng | Mean |
|---|---|---|---|---|
| D Prompt Book | 7.75 | **8.60** | 7.90 | **8.08** |
| A Taking a Fix | **8.30** | 7.90 | 7.65 | 7.95 |
| E Terra Cognita | 8.05 | 7.70 | **8.10** | 7.95 |
| B Field Record | 7.20 | 8.10 | 7.95 | 7.75 |
| F Handed In | 7.85 | 7.50 | 7.80 | 7.72 |
| C The Score | 7.25 | 8.15 | 7.55 | 7.65 |

Mean score per criterion for the three leading entries:

| Criterion | A | D | E |
|---|---|---|---|
| Creative distinctiveness (20%) | 8.0 | 7.0 | **8.7** |
| Visual quality (15%) | 7.3 | **8.0** | **8.0** |
| Product comprehension | 8.3 | 8.3 | 8.3 |
| Trust | **9.0** | **9.0** | 8.0 |
| Commercial | 7.7 | **8.3** | 7.3 |

**Auto-fails:** none.
- Every entry got the prices, the 40% offer terms and the CTAs right.
- None claimed customers, logos, certifications, ICO registration or "100% anonymous".
- Smaller copy problems were flagged:
  - C and F say "live demo".
  - E has two headline-level absolutes.
  - B, C and D embed the old explainer video, which shows the retired £500 pilot and a "can't be traced" chat line.

## Discussion: strongest and weakest of each
- **A (radar).**
  - Strongest: the signature image *is* the product rule. Three crossing bearings make a fix, so one submission never becomes a finding. It also has the best pricing device, a headcount calculator, and a "visible to" column on every step.
  - Weakest: the vocabulary costs effort to decode ("takes the fix", "contact", "clutter"), and at 360px the compass sits above the H1.
- **B (field research).**
  - Strongest: the most honest video caption, a calm and rigorous method note, and the lightest engineering.
  - Weakest: the least distinctive. It looks like a well-made editorial template.
- **C (notation).**
  - Strongest: a typographic hero that really is built from type, the "one note vs a motif" table, and a visible `[TBC]` group-size placeholder.
  - Weakest: the toggle doesn't expose its state, the page is heaviest on technical issues, and it says "live demo".
- **D (theatre).**
  - Strongest: the best trust copy ("Is it completely anonymous? We avoid that word."; "No logos — we haven't earned them yet"), a zero-JS "Sightlines: who can see what" panel, the best typography, and the price and CTAs above the fold on mobile.
  - Weakest: the theatre is only in the words. Take the copy away and nothing visual is left that RITON could own.
- **E (cartography).**
  - Strongest: the most ownable idea. "Most of your organisation is unmapped" lands in seconds. The zoom control ("Organisation / Team / One person → *Not drawn at this scale*") shows the privacy model rather than claiming it. It has the best employee-trust legend and the best mobile navigation (a `<dialog>` sheet index).
  - Weakest:
    - two absolute lines
    - no "who is behind RITON" block
    - "one survey, run every week" calls RITON a survey
    - 65 KB of Motion loaded from a CDN
    - a graticule texture over the whole page
- **F (lost property).**
  - Strongest: "Handed in without a name. Acted on with one.", and the WHO field that stays blank.
  - Weakest: no navigation below 1180px and no Sign in on mobile.

## Deliberation
First-round winners were A (creative), D (commercial) and E (trust). Every juror changed their vote in deliberation, and the result was still a three-way split:
- **Creative director: A → E.**
  - A's jargon *is* its identity, so removing it removes A.
  - D's theatre exists only in the copy.
  - E is "the one entry where distinctiveness and comprehension pull the same way".
- **Trust & engineering: E → D.**
  - E's punchline ("the people never come into focus") is an absolute claim, and softening it weakens the poster.
  - D's Sightlines panel *is* the honest data flow.
- **Commercial: D → A.**
  - Everything D won on is copy that can be moved to another design.
  - A already has the calculator, the "where RITON is today" block and the "who can see this" column.

## Decision (orchestrator)
**Winner: E, "Terra Cognita" (concept-03).**

**Tie-break rule:** the vote finished 1–1–1 and the mean scores are within 0.13 of each other. The tie therefore goes to the criterion the brief ranks first and weights most heavily, creative distinctiveness. E leads it on the jury mean (8.7, against A 8.0 and D 7.0), and two of the three jurors scored E highest there. The brief's founding instruction is that the earlier sites "didn't have enough of a distinct identity, visual conviction … or personality".

**Why this is defensible:**
- **E's weaknesses can all be fixed with copy and structure without losing its identity.** Scope the absolutes, add a credibility sheet, add Book a call, and change "survey" wording.
- **D's and A's strengths are mostly portable.** That includes D's trust copy, the honest "no logos" line, and A's headcount input. Moving them in does not change E's look.
- **The reverse does not hold.** Giving D an ownable visual identity, or making A's vocabulary plain, would mean redesigning them.

**What the winner borrows (isolated devices only; E stays a survey map):**
1. From A: the headcount → plan → price reading. It is restyled as "locate yourself on the scale bar", which E's pricing scale bar already gestures at.
2. From D: the trust copy register: "We avoid that word", "No logos or testimonials: we haven't earned them yet", and the company facts.
3. From C: the visible `[TBC: minimum group size]` placeholder, and the FAQ "What happens when the opening offer ends?".
4. From B: the rule for any use of the old video. Name both the retired pilot and the "can't be traced" line, or leave the video out. **Decision: the video is left out** until RITON re-cuts it.

**Not borrowed:** A's bearings, D's theatre labels, F's register fields, C's staff.
