# Concept 01: The Prompt Book

## A. Creative thesis

Every organisation puts on a performance for the people at the top. From the stalls, the show runs fine. Backstage, the crew knows which cue is late, which set piece is wobbling and who is covering for whom. A theatre doesn't run on what the audience sees. It runs on the **prompt book**: the stage manager's annotated copy of the show, where every problem is written down and every fix has a cue, a person and a time.

RITON is the prompt book for a growing company. Employees speak from the wings. Their identity stays there. What comes to the front of house is the pattern, a plan and an owner. When the fix goes in, the crew sees the change.

**One line:** *The finding takes the stage. The person stays in the wings.*

## B. Design philosophy, and how it differs from a conventional RITON redesign

A conventional RITON redesign would be a dark teal SaaS hero, a floating dashboard, three feature cards, a privacy badge row and four pricing cards. This concept takes three stagecraft principles and turns them into rules for the layout:

1. **Front of house vs backstage.** The page alternates between *paper* (front of house: the public, readable argument) and *stage* (deep navy: the working machinery: who sees what, and what happens to a submission). The dark sections are dark for a reason, not for rhythm.
2. **The prompt book.** The page reads as a publication, specifically an annotated working document. A broad text column carries the argument and a narrow margin carries the stage manager's notes. These are short, candid notes in a condensed face, not marketing labels. The product is shown as one annotated page: a single finding, in full, with the cue marks that tell you what happens next.
3. **Sightlines.** In a theatre, sightlines decide what each seat can see. The trust section is a sightline plan: you choose a seat (manager, the AI analysis, RITON's database, you) and the plan lights only what that seat can see. Trust is shown as an architecture you can inspect, not a promise.

It is a publication, not a platform:
- There are rules instead of boxes, and tables instead of card grids.
- Running text is set in a serif at reading size, with a drop cap and a pull quote.
- A masthead with a dateline replaces the usual nav-bar-plus-hero.
- Pricing is a printed price list.
- The credits read like a programme's company page.

There are no gradients, glows, glass, rounded card grids or dashboard mockups.

## C. Brand identity

**Visual language.** It looks like printed matter on linen paper, with hairline rules, plus one dark "stage" material. It reads as a serious document with a theatrical spine. There are no masks, curtains, spotlights or gold filigree; the theatre lives in structure and vocabulary, not costume.

**Typography.**
- *Newsreader* (Google, variable optical size) for display and text. Its optical sizes mean the same family works as a 96px headline and as 19px body copy. It reads as a quality newspaper, not a startup.
- *Archivo* at condensed width (wdth 68–75) for cues, margin notes, table headers and UI labels. It has the feel of a stage manager's cue marks and echoes the heavy condensed caps already used in RITON's own video. Labels use tabular numerals.
- No monospace costume. The data field names in the sightline plan are set in the label face because they are labels, not code.

**Colour.** The live palette is kept and given meaning:
- Linen `#F5F4EF`: paper, front of house.
- Ink `#141C1F`: text.
- Stage `#07212C`: the backstage material.
- Steel teal `#2C7A8C`, darkened to `#236473` for text: the brand colour, used for links and the primary button.
- Gold `#D4A84B`: reassigned as the **cue light**. It appears only where something is "live": lit fields in the sightline plan, the standby lamps in the running order and the opening-offer notice. That restraint is the justification for keeping it.
- Hairline rules use `#D0CCC2`.

**Grid and composition.** A 12-column broadsheet grid, with a fixed margin rail (about 180px) on the left of each spread on desktop. The rail holds the notes; the main column holds the argument. The masthead is set between double rules. On mobile the rail folds away and the main column takes the full width at a 19px reading size.

**Image treatment.** There is no photography. The illustrated cast is deliberately unused: the concept is about the people who are *not* on stage, so showing faces would contradict it. The product video appears once, framed like an archive reel with an honest note. The brand pattern appears in one place only, as the texture of the "safety curtain" between identity and words in the sightline plan.

**Graphic elements.** These are hairline and double rules, cue numbers (Q1–Q7; they carry real sequence information), standby/go lamps (small circles: hollow means standby, filled gold means live), dotted programme leaders in the credits and the drop cap.

**Iconography.** There are none beyond the R mark and the lamps. Words do the work.

**Motion philosophy.** Lighting cues, not animation. There is one authored moment: when you change seat in the sightline plan, fields fade up or down over 450ms, like a lighting fade. The hero enters once on load. Nothing reveals on scroll. With reduced motion on, every change is instant and nothing is hidden.

**Interface details.**
- Selection colour is the gold cue light.
- Focus rings are a 2px gold outline with an offset.
- Links have offset underlines.
- Numerals are tabular.
- The custom scrollbar is themed.
- The seat selector is a real radio group, so arrow keys work.

## D. Website narrative

1. **First impression (front page).** The masthead and dateline say who it is for. The headline "Everyone backstage already knows." sits next to the lead story: one illustrative finding laid out as a prompt-book page. The price and the opening offer are visible at once.
2. **Understanding (problem, then the gap).** "From the stalls, everything looks fine" sets out a comparison table of the four instruments leaders use (survey, review, town hall, exit interview), with what each hears and what it misses. Then a short essay: the hard part isn't knowing, it's acting.
3. **Product (running order).** The full loop as a stage manager's cue sheet, Q1–Q7, from submission to the employee seeing the change, followed by the two-minute run-through video.
4. **Credibility (sightlines and credits).** The sightline plan shows exactly what is stored, what is separated and who sees what, with the honest limits included. The credits name the company number, the founder, the sub-processors, encryption, breach notice and launch status, and state plainly that there are no customer logos yet.
5. **The ask (price list, questions, curtain).** The price list with the 40% opening offer and what happens after it, the questions, and one final call to action.

## E. Signature moment: the sightline plan

A dark "stage" section shows RITON's data architecture as a stage plan:
- **The wings:** the account (work email, team, seniority level).
- **The safety curtain:** a band textured with the R pattern, marked "Separate tables. No direct foreign key."
- **Backstage:** the submission (your words, team name, seniority, timestamp, mood, category).
- **On stage:** what the organisation receives (findings, health score, executive summary, signal counts, outcomes feed).

Four seats sit above the plan as a radio group. Choosing a seat lights what is visible from it and darkens the rest, and a note states plainly what that seat can and cannot see. It is built with CSS `:has()` and native radios, with no JavaScript and full keyboard support.

This is the moment the employee sceptic and the buyer both need. It also does something no competitor does: it shows that the manager *can* see the member list, and that the AI *does* receive the words. The honesty is the persuasion.

## F. Page architecture

| # | Section (id) | Material | Purpose |
|---|---|---|---|
| — | Notice bar | stage | The real deadline: 40% off until the January 2027 launch → /pilot |
| — | Masthead and nav | paper | Logo, dateline (what and who for), anchors, Sign in, Get started |
| 1 | Front page (`#top`) | paper | What RITON is, for whom, the price, and one illustrative finding as the lead story |
| 2 | From the stalls (`#problem`) | paper | What leaders can't see; why surveys, reviews, town halls and exit interviews miss it |
| 3 | The gap (`#gap`) | paper | The proposition: from knowing to acting (essay and pull quote) |
| 4 | Running order (`#how`) | paper | The full loop Q1–Q7 as a cue sheet, then the video |
| 5 | Sightlines (`#sightlines`) | stage | Employee trust: what is collected, what is separated, who sees what, the honest limits |
| 6 | Credits (`#credits`) | paper | Who is behind it, the facts that stand in for social proof we don't have |
| 7 | Price list (`#pricing`) | paper | The real tiers, the 40% opening offer and what happens after it |
| 8 | Questions (`#questions`) | paper | FAQ and objections, as native disclosure elements |
| 9 | Curtain (`#start`) | stage | One final ask: Get started, or book a call |
| — | Footer | stage | Legal links, company number, contact |

## G. Decisions log (brainstorming, made non-interactively)

There was no user to ask, so I took three approaches into account and made the decision myself.

1. **"House lights":** a dark, spotlit page where scrolling raises the lights. *Rejected.* It is mood over meaning, it puts the whole page in a dark costume and it relies on scroll effects.
2. **"The programme":** the homepage as a theatre programme (cast list, synopsis, running time). *Partly used.* The credits section and the price list come from it, but taken as a whole it becomes the costume-party version.
3. **"The prompt book"** (chosen): an annotated working document. Stagecraft supplies the logic (front of house/backstage, cues, sightlines, the safety curtain), the publication supplies the form, and the product artefact (a finding with owner and cue) is the hero.

Other decisions:
- Do not use the illustrated cast; employees stay unseen by design.
- Keep the gold, but reserve it for "live".
- The video is included, with a note because it shows the retired pilot.
- There is no live demo CTA, because the demo is down.
- I avoided "20-minute" and "30-minute" because those lengths conflict (B10); the CTA says "Book a call".
- No group-size threshold, no "48 hours", no stats.

## H. Self-critique

**Three weakest decisions, and what I changed.**

1. **The pull quote and the essay competed.** In round 1 the pull quote was capped at 30ch of the *body* size, so it collapsed into a narrow ribbon under the two-column essay and read as a layout bug. I set its measure on the quote itself (26ch at display size) and put a full double rule above it, so it reads as the spread's closing statement.
2. **The video was a black box, and its frames carry a retired offer.** The live site's main failure was a video with no poster. My first build repeated that: the frame at 1:02 shows the "£500 pilot" banner and a "3/10" score (B9, B11). I extracted the title card (0:04) as a poster, set `preload="none"` and kept a one-line note that the recording predates the current offer. **It is still the weakest element:** I would cut the video entirely if RITON can't re-record it.
3. **Lighting colour leaked into the buttons.** The rule `.stage a { color: gold }` made the final "Get started" button gold on gold, invisible. I scoped it to non-button links. More broadly, the gold cue light is the one colour doing many jobs: the tag, lamps, the offer and the final button. I kept it, but it would be the first thing to tune.

**Also fixed during review:**
- The mobile Enterprise row showed a stray "Monthly" label.
- The mobile cue rows had too much gap between the role and the title.
- Smooth scrolling broke the full-page captures, so it now applies only on in-page focus.
- The copy lint (taste-skill) flagged contrast-frame tics. I rewrote "Patterns, not people", "isn't linked", "this section is written for you", "actually" and "goes quiet".

**Lint warnings kept, and why:**
- "bespoke" is RITON's verbatim Enterprise feature line.
- The three response-time facts (48h breach notice, 30-day deletion, one business day) are verified, and each answers a buyer question.

**Known limits:**
- The sightline plan relies on CSS `:has()`. In old browsers every field shows dim and all four notes show, which is still accurate.
- The rail notes fold under the content on mobile.
- No founder photo, by design and pending consent.
- In the shoot script's full-page captures the page appears to repeat partway down. The scroll frames and element shots show the real page, so I treat this as a capture artefact, though I didn't trace the cause.

**How distinct is it from conventional B2B SaaS?**
- There is no hero dashboard, card grid, gradient, badge row, logo wall or pricing cards.
- The product appears as a document (one finding, annotated).
- The problem is a comparison table.
- The loop is a cue sheet.
- Trust is an inspectable stage plan that admits what managers *can* see and what the AI *does* receive.
- Credibility is a programme's credits page that states it has no customers to show.

The serif publication typography, the rail notes and the double rules give the page the feel of a printed document rather than a platform. The risk is the reverse: it may read as *too* editorial for a buyer scanning for a demo button, which is why the CTAs and price stay plain and repeated.

## Skills invoked and what each changed

- **brainstorming:** run non-interactively. I compared three directions (House lights, The programme, The prompt book; see G) and chose the prompt book, keeping the programme's credits and price list. Decisions are logged in G instead of being asked.
- **taste-skill:** applied its house rules selectively, not its asset kit or deal machinery. That kit imposes its own layouts and photography, which would conflict with the assigned territory and the publication constraint. What it changed:
  - Kept one hard fact (price plus offer) on the first screen.
  - Two hero actions only.
  - Hover, press and underline-draw states on every control.
  - One entrance on load, and no scroll reveals.
  - Equal content edges.
  - I ran its `copy-lint.mjs`, which led to the copy rewrites listed in H.
- **impeccable:** I followed the craft floor. Effects:
  - Removed the eyebrow labels above headings (the margin notes are side annotations with content).
  - Section numbers only where they carry sequence (Q1–Q7).
  - Themed the selection colour, focus ring, scrollbar and tabular numerals.
  - One authored motion moment (the lighting fade).
  - A 65–75ch measure.
  - "Light or dark from the use scene": paper for the front of house, stage navy only for the machinery.
  - The context launcher was not run; I read the brief files directly instead.
- **karpathy-guidelines:** I kept the engineering minimal. The signature interaction is CSS `:has()` plus native radios, with zero JavaScript. The only script is a 7-line menu toggle. There are no libraries and no build step, one stylesheet, and the edits were surgical across the review rounds.
