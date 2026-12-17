# RITON redesign — Research

*Research date: 17 Dec 2026. Live site rendered with Playwright (Chromium) at desktop 1440×900 and mobile 390×844.*
*Facts and claims are in **CONTENT_AND_CLAIMS.md**: that file wins on any factual question. This file covers what exists, what's broken, the landscape, and the opportunities.*

**Labels:** [Data] = observed or sourced · [Estimate] · [Assumption] · [Opinion] · [KB] = from model knowledge, not re-verified this session.

---

## 0. Method, sources, skills

| Item | Status |
|---|---|
| Live pages rendered (desktop + mobile, full page + fold) | `/`, `/pilot`, `/faq`, `/legal`, `/demo`, `/advisors`, `/knowledge`, `/knowledge/blog`, one blog post, app `/auth` and `/signup`. Screens in `research-shots/` |
| FAQ accordions expanded | All 20 Q&As captured |
| robots.txt, sitemap.xml, llms.txt, llms-full.txt, raw HTML, headers, cookies, network hosts | Captured |
| Modals opened, **not submitted** | Contact modal, newsletter modal |
| Demo video `/1-how-it-works.mp4` (2:04) | Frames in `research-shots/video-*.png`. Identical to `brand/how-it-works.mp4` |
| Local copy `riton-source/` | Matches live for home and pilot in substance (only case and whitespace differ). Treat live as canonical |
| `design-language.md`, `claude-ai-coding.md` | Generic notes on avoiding AI-looking sites. **Not RITON brand guidelines.** The anti-slop checklist is relevant (§21) |
| Companies House, ICO register | Checked (see CLAIMS A1 / B1) |
| LinkedIn | `linkedin.com/company/riton` is an **unrelated Belgian company** behind a login wall. No RITON/NexusKCG LinkedIn found without login. **Skipped** |
| Competitors | 8 homepages + 4 pricing pages rendered (`research-shots/competitors/`) and web searches |

**Skills loaded and applied:**

| Skill | How it was applied |
|---|---|
| `startup:startup-positioning` | Dunford 5+1, Onliness and Moore tests, inline in §17 |
| `startup:startup-competitors` | Profiles, pricing and honesty labels in §15–16. Its separate battle-card files, subagent waves and user checkpoints were **skipped** because the brief limits output to two files |
| `landing-page-copywriter` | Gap analysis only, §19. Its default advice ("power words like guaranteed", "urgency/scarcity element") **conflicts** with RITON's trust needs and is deliberately not followed |
| `seo-audit` | §13 |
| `karpathy-guidelines` | Principles followed. Assumptions are labelled |

---

## 1. Executive summary (the 12 things that matter)

1. **The site is invisible to search engines.** `robots.txt` = `Disallow: /`, and every page has `<meta name="robots" content="noindex, nofollow">`. The 34 blog posts earn zero organic value. This is either deliberate pre-launch or an accident: **ask**.
2. **Pricing is clear and consistent** (ToS = home = FAQ):
   - Starter £399, Growth £799, Scale £1,599 /month; Enterprise custom.
   - Annual is 12 months for the price of 10.
   - **40% off the first commitment** until the "January 2027 publicity launch".
   - **The £500/90-day pilot is officially scrapped** (FAQ). It still lingers in the demo video, the /pilot URL and copy ("What You Get in 90 Days"), the app nav ("Pilot") and llms.txt (which also says **10%**, not 40%).
3. **ICO registration placeholder is live:** "[To be completed — register at ico.org.uk before going live]". "NexusKCG" is not found on the ICO register.
4. **The live demo is down** ("Live demo temporarily unavailable"), yet "Try the live demo" is a primary CTA on /pilot and "Demo" is in the main nav. The demo page's only button loops back to /pilot.
5. **No social proof exists:** no customers, logos, testimonials or case studies. There is one person on "Team & Advisors". The company was incorporated 12 May 2026.
6. **Marketing anonymity claims outrun the legal text.** Phrases like "no raw submissions", "no teams visible to anyone", "not even the RITON team can make that connection" and "Nothing you say here can be traced back to you" sit next to a DPA that stores work email, team, seniority, timestamp and mood, and sends submission text to Anthropic (US). RITON's own blog says small-team inference is the real risk. The redesign's trust story must be **precise, not absolute**. Precision is RITON's differentiator anyway.
7. **The product is genuinely different from survey tools in two visible ways:**
   - **open-text conversational capture** (an AI chat, not a questionnaire)
   - **output = owner-assigned fix plans plus an employee-visible outcomes feed**

   Neither is shown well. The product video has no poster frame and sits mid-page as a black box.
8. **Category language collision.** Qualtrics' hero reads "Close the gap between feedback and action … Your people know what's working and wh[at]…", and Culture Amp's banner reads "Don't miss the signals". RITON's hero ("Your employees know what's broken") and "signal" vocabulary are category-default.
9. **Visual identity is decent and ownable:**
   - deep teal-navy, linen and steel teal, with a gold accent
   - an angular "R" monogram and a triangle pattern
   - illustrated characters in the brand kit (unused on the site)

   Typography is the system font stack: no brand typeface.
10. **Hero legibility bug:** animated floating "employee quote" snippets overlap the H1 and subhead on desktop. They could also be read as real data.
11. **Contact friction:** every "message us" CTA opens one modal requiring **phone number** plus 6 other mandatory fields. The 20-minute-call CTA opens a Calendly "30 Min Meeting".
12. **Pricing per head is high at the small end** versus per-seat incumbents (§16). The value must be sold as "the analyst and the action plan", not "a survey tool".

---

## 2. Site map (live)

| Route | Title (chars) | H1 | Purpose / state |
|---|---|---|---|
| `/` | "RITON — Anonymous intelligence. Real change." (46) | "Your employees know what's broken. RITON tells you how to fix it." | Long single page: hero → trust strip → employee promise → problem + stats → video + 3 steps → 6 features → cohort CTA → pricing → final CTA → footer. ~6,900 px desktop, ~10,900 px mobile |
| `/pilot` | "RITON Opening Offer - First-commitment offer" (44) | "Turn organisational intelligence into an operating system." | Opening-offer sales page. Still structured as the old pilot page (90 days) |
| `/faq` | "RITON FAQ — Anonymity, pricing, and how it works" (50) | "Straight answers about how RITON works." | 20 accordion Qs in 5 groups. Has FAQPage JSON-LD |
| `/legal` | "RITON Legal — Terms, DPA, Privacy & Policies" (46) | "Terms, policies, and your rights." | One very long page (~16,300 px desktop, ~30,600 px mobile). Anchors `#terms #dpa #privacy #cookies #wellbeing` |
| `/demo` | "RITON Demo — Explore the app" (30) | "Live demo temporarily unavailable" | Dead end. No nav or footer rendered, only the banner |
| `/advisors` (nav label "Team") | "Our Team & Advisors — RITON" (29) | "Built on 5+ years of combined experience." | One founder card |
| `/knowledge` | "RITON Knowledge Hub — Free guides on retention & performance" (62) | "Field notes for managers and operators" | Newsletter modal, 1 gated framework ("The Invisible Company Problems Framework", "4 downloads"), 3 latest posts |
| `/knowledge/blog` | "RITON Blog — Thinking on teams, retention, and what works" | "Thinking on teams, retention, and what actually works" | 34 posts, 8 Sep → 11 Dec 2026. Series: "Here lies…" (Culture Graveyard), "The Culture Clinic", UK employment-law explainers, anonymity explainers |
| `/knowledge/blog/:slug` | "{Title} — RITON Blog" | Post title | Author byline, date, read time. End CTA "40% off your first commitment → See the opening offer" |
| app.riton.co.uk `/auth`, `/signup` | "Sign in · RITON", "Create your company · RITON" | — | Separate app. Its nav still says **"Pilot"**. Signup rejects Gmail/Outlook |
| 404 | — | "404 Oops! Page not found" | **Returns HTTP 200** (soft 404) |

Navigation is identical on all pages: Opening offer · Demo · FAQ · Team · Knowledge · Legal · Sign in · **Get started** (filled teal). A full-width teal announcement bar sits above: "Pre-launch offer: 40% off your first commitment. Real launch: January 2027. [See the opening offer →]".

Footers are **inconsistent**:
- Home: "Anonymous intelligence. Real change." with Product (Home, Sign in, Create company account), Trust (statement), and legal links.
- Other pages: "Weekly intelligence from your team, without the politics." with Product (Home, Opening offer, Sign in, Create company account), Resources (FAQ, Privacy Policy, Terms of Service, DPA, email).
- /pilot: minimal (Contact us, Home, FAQ, Privacy, Terms, DPA).

---

## 3. Existing copy — inventory and assessment

### 3.1 Home, section by section (verbatim headings; full text in `riton-source/copy.txt`, still current)

| # | Section | Copy (abridged) | Assessment [Opinion] |
|---|---|---|---|
| 1 | Hero | Eyebrow "SEE EVERY ROOM. ALL AT ONCE." H1 "Your employees know what's broken. RITON tells you how to fix it." Sub: "Performance and retention issues build quietly inside teams long before they surface... and by the time they do, the damage is already done. Fix the cause, not the consequence." CTAs: Get started → / See how it works. Trust ticks: "Names never stored with submissions · Patterns surfaced, never individuals · Action plans, not just reports" | Strong promise, but category-generic (Qualtrics parallel). "Get started" sends a cold visitor to account creation for a pre-launch product with no checkout. The trust ticks are good and near-accurate |
| 2 | Strip | "Built in the UK. Hosted in the EU. GDPR-native from day one." | "Hosted in the EU" conflicts with the FAQ's "UK and EU" (CLAIMS B2) |
| 3 | Employee promise | H2 "Your Voice. Protected. Heard." with 3 cards: Completely anonymous / Your input goes to the people who can act / You see the outcomes | The **only** employee-facing section, and the right idea. "Completely anonymous … Not even your company admin can see the exact words you said" overstates (B3/B26) |
| 4 | Problem | H2 "Even the best leaders can't act on what they can't see." Surveys, exit interviews and town halls critique. "That's not a product gap. That's a category gap. RITON fills it." 3 stat cards with unlinked sources | Good argument. The stats are weakly sourced (B13–B15) |
| 5 | How it works | Video (no poster, 2:04, controls, not muted, not autoplay) + "Three steps from signal to solution": 01 Employees share freely / 02 Managers get the full picture / 03 Leaders get action plans | The steps are clear. The video shows the real UI but renders as a black rectangle until played |
| 6 | Features | H2 "The view across the whole organisation." 6 cards: Anonymous by architecture · Cross-dimension analysis · Routed to the right person · Continuous pulse · Built-in implementation plans · Organisational health score | The classic "6 identical icon cards" pattern (anti-slop list). Content is fine |
| 7 | Cohort CTA | "We're just getting started." First cohort, 40% offer, "Interested? See the opening offer", "Or send us a message … within one business day" | Honest pre-launch framing. Good |
| 8 | Pricing | "Simple pricing. Get 40% off your first commitment." Offer explainer box + 4 cards with strikethrough prices + small print | Accurate. Visually dense: 3 price figures per card (standard struck, offer, annual) |
| 9 | Final CTA | "Your team has something to say this week. Give them the channel. We'll give you the read." Get started / Questions? Send us a message | Best line on the site [Opinion] |

### 3.2 /pilot
- **Hero:** "RITON OPENING OFFER". "Turn organisational intelligence into an operating system." "Built with early companies, not for them, as it evolves with them." Three equal-weight CTAs: Book a 20-minute call / Try the live demo (dead) / Send us a message.
- **Offer block:** "40% off" with 8 ticks, and a "LIMITED AVAILABILITY" side card.
- **Problem stats** repeat the home stats, plus a pull-quote: "The problem isn't that companies don't care about their people…"
- **"Is This You?"** qualifier: 30–500 people, "2+ resignations in 6 months", founder/CPO/COO. This is the sharpest ICP copy on the site.
- **How It Works:** 3 cards.
- **"What You Get in 90 Days"** table (leftover from the pilot).
- **Closing:** "Start with the opening offer." and the quote "We're not asking you to trust us. We're asking you to find out what your people already know."
- **Copy bug:** a duplicated sentence, "Contact us about the opening offer. Contact us to agree your start and plan." (twice on the page).

### 3.3 Voice and tone observed
- Confident, short declaratives, UK spelling ("organisation", "prioritised").
- Uses ellipses ("surface... and by the time") and em dashes.
- Recurring vocabulary: **signal**, **read**, **intelligence**, **pattern**, **action plan**, **owner**, **outcomes**, **architecture**.
- Blog voice is sharper and more editorial ("Here lies 'the numbers speak for themselves'"). That is an asset the main site doesn't use.

---

## 4. Visual identity (as built)

### 4.1 Logo and brand assets (`docs/riton-redesign/brand/`)
- **Wordmark:**
  - an angular "R" built from parallelogram and triangle cuts, plus geometric "ITON" in steel teal (#4A7A8C-ish on transparent)
  - `logo-steel.png` and `logo-linen.png`, ~1722×378
  - Served on site as `/assets/riton-logo-steel-*.png`. There is **no SVG** on site.
- **Pattern:** `pattern.png`, a tessellation of "R" monogram triangles in pale ice blue. Used at low contrast behind the "Your Voice" teal section and the /pilot offer block.
- **Illustrations:**
  - `geo-1..5` and `orbit-1..5`: flat-vector characters looking upward, including a woman with long dark hair in a cream blazer and an older man with grey hair and glasses in a mustard cardigan, each with an "R" badge
  - "geo" variants have triangle backdrops; "orbit" variants have an elliptical ring and sparkle
  - **Not used anywhere on the live site.** [Opinion] They are warm and could carry the employee-side story. The sparkles and generic "people looking up" are a slight stock-illustration risk.
- **Video brand moments:** "THE SIGNALS ARE ALREADY THERE. YOU'RE JUST NOT SEEING THEM…" in heavy condensed caps on steel teal. In the video the "O" of RITON is replaced by a dot (RIT●N), a motif not used on the site.
- **OG image:** home uses a Lovable-hosted image (`storage.googleapis.com/gpt-engineer-file-uploads/...`). Subpages use a different r2.dev image and generic og text "RITON anonymous employee intelligence platform."

### 4.2 Colour tokens (computed from the live DOM; no CSS custom properties are exposed)

| Role | Value | Where |
|---|---|---|
| Linen (page bg) | `#F5F4EF` rgb(245,244,239) | Header, most light sections |
| Ink (body text) | `#141C1F` rgb(20,28,31) | Body copy |
| Deep navy-teal (dark sections) | `#07212C` / `#071E26` (hero) / `#07212A` / card `#0C2732` | Hero, features, final CTA, footer |
| Steel teal (primary/brand) | `#2C7A8C` (also `#2C788C`), hover/darker `#256B7B` | Buttons, "broken." accent word, banner, links |
| Gold accent | `#D4A84B` / text `#C99A3E` | "fix it." accent word, "Opening offer" badges |
| Pale ice (text on dark) | `#C2DFE5`, `rgba(196,221,227,.55/.42)` | Subheads and secondary text on dark |
| Warm grey (muted text) | `#716F6A` | Secondary text on linen |
| White | `#FFFFFF` | Cards, "Three steps" section |
| Border | `#D0CCC2` | Default border colour |
| Quote panel | warm stone ≈ `#DDD8CE` [Estimate] | /pilot pull-quote |

**Radii** (no single radius):
- 6px: buttons
- 7px: hero CTA
- 8px and 12px: cards
- pill: banner chip

### 4.3 Typography
- **No webfonts load** (`document.fonts` is empty). Everything uses the **system stack**: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, …`. Renders as Segoe UI on Windows and SF on Mac, so the **brand looks different per OS**.
- **Scale observed (px / weight):**
  - H1 62/700 (letter-spacing −1.5px, line-height 1.07)
  - H2 48/700 (line-height 1.0)
  - section H2s 36–60/700
  - card titles 18–20/600–700
  - body 14–18/400
  - eyebrow 11/400, letter-spacing 2.8px uppercase
  - mono var defined but barely used
- **Body copy is mostly 14px.** That is small for a long-read B2B page.

### 4.4 Layout patterns
- Centred 1104px content column (hero CTA x=168…1272 at 1440).
- Alternating section backgrounds: dark → linen → teal → linen → white → dark → linen → linen → dark.
- 96px vertical section padding.
- Patterns used: centred hero; 3-card rows (×3 on home); 2×3 icon grid; 4 pricing cards; full-bleed dark CTA band.
- Motion: hero "floating quotes" drift animation; smooth-scroll to the video.

---

## 5. CTAs and destinations

Full table in CLAIMS A7. Problems:

| Issue | Detail |
|---|---|
| Too many competing CTAs | Home has Get started (×3), See how it works, See the opening offer (×3), Send us a message (×3), Ask about the opening offer, Get in touch. /pilot puts 3 equal-weight buttons side by side, twice |
| "Get started" goes straight to company signup | A pre-launch visitor lands on an account-creation form with ToS+DPA acceptance. It is unclear what happens after (payment? call?). FAQ says "After signup you'll have a personal onboarding call" |
| Dead demo | "Try the live demo" → unavailable page → "Request demo access" → back to /pilot (loop) |
| Call length mismatch | 20-minute button → 30-minute Calendly |
| Form friction | Contact modal: 7 required fields including phone. Same modal for every intent; intent is chosen in a dropdown ("Opening-offer RITON enquiry / Pricing & a quote / Book a demo / Press or partnerships / Something else") |
| Employee path | Employees can't self-sign-up (invite only), which is correct. But the site never tells an employee who lands there what to do, other than "Sign in" |

---

## 6. Pricing presentation

- **Content** (verified; see CLAIMS A2): 4 tiers by headcount, flat monthly fee per tier (**not per seat**), annual = 10× monthly, 40% off the first commitment only.
- **Presentation:**
  - Each card shows struck standard price, offer price, a "40% off your first 3-month commitment" line, and an annual sentence with two more numbers. That is **5 prices per card**.
  - The offer explainer box above the cards repeats the small print, and the small print under the cards repeats it again (3 times in total).
  - "Opening offer: first commitment" gold badge on 3 cards.
- **What is missing:**
  - no per-employee framing
  - no "what happens at launch / after offer"
  - no VAT note on the card (VAT is only in the ToS)
  - no comparison of what's different per tier beyond the bullet lists
  - no Enterprise threshold explanation
  - tier differences ("Multi-team intelligence", "Organisation-wide synthesis", "Senior leadership dashboard") are undefined anywhere
- **The offer ends "at the January 2027 publicity launch"**: weeks after this research date. The redesign needs an **offer-on and offer-off state** (banner, pricing cards, /pilot).

---

## 7. Product demo assets

| Asset | State |
|---|---|
| `/1-how-it-works.mp4` | 2:04, 1440×810, 3.5 MB, no poster, no captions, sound on, controls. Content: stat card (6–9 months' salary "in the UK") → "The signals are already there. You're just not seeing them…" → **employee AI chat** → admin "Intelligence dashboard" with weekly-context box → "Run pulse now" → priority findings (urgency tags, root cause, proposed plan, "Do not do", employee-facing summary) → health "3/10" → device mockups. **Problems:** the in-app banner shows the scrapped "£500 / 90 days / Limited spots" offer; the health score is /10 while the site says 1–100; the founder's name shows as the logged-in user; the cursor-driven screen recording is slow |
| `/demo` | Unavailable |
| Static product screenshots on site | **None** |
| App UI style | Dark charcoal sidebar (#1F1D1B-ish), linen content area, teal buttons, orange "Immediate" and gold "Under review" tags. It is a **different visual system from the marketing site** (warmer, darker charcoal, not navy) [Data from video frames] |

**Opportunity:** the strongest proof RITON has is its **actual output**: a finding with root cause, a 3-step plan with owner and timeline, a "Do not do" line, and an employee-facing summary. Rebuild it as a static or interactive specimen in HTML (crisp and accessible), using clearly fictional demo data.

---

## 8. Mobile experience (390×844)

- No horizontal overflow on any page [Data: scrollWidth = clientWidth = 390].
- The announcement bar wraps to 2 lines plus a chip, so it takes ~80px before the header.
- **Hamburger tap target is 24×24px** (below the 44px guideline). 12 tappables are under 44px on home.
- Home is ~10,900px tall. The pricing cards stack to 4 long cards with 5 prices each.
- /legal is ~30,600px with no sticky table of contents.
- Hero floating quotes are hidden or less intrusive on mobile (fold screenshot is clean). The H1 wraps to 6 lines.
- The video is inline with no poster, so it shows a black box on mobile too.
- The FAQ accordion works with touch.

---

## 9. Trust and privacy messaging — current state

**Where trust lives now:**
- hero ticks
- "Built in the UK. Hosted in the EU. GDPR-native from day one."
- the "Your Voice. Protected. Heard." cards
- the "Anonymous by architecture" feature card
- footer TRUST statement: "RITON never stores names alongside submissions. Identity separation is architectural, not just policy."
- FAQ "Anonymity & Trust" (5 Qs) and "Data, Security & Legal" (5 Qs)
- /legal

**What's strong:**
- RITON has **specific, checkable architecture statements** that competitors don't publish on their homepages: separate tables, no FK, analysis function strips user IDs, AI told not to quote, 12-month retention, named sub-processors.
- The Wellbeing & Safeguarding page with crisis numbers is unusual and humane.

**What's weak:**
- Absolute language that the DPA doesn't support (CLAIMS B3–B5).
- No visual explanation of the data flow.
- No mention on the marketing pages that AI processing happens in the US.
- The ICO placeholder.
- No minimum group size stated.
- The employee-facing story is one section on a buyer page.

**The tension to design around:** buyers need "it's safe enough that people tell the truth". Employees need "what exactly can my boss see?". **The honest, specific answer is more persuasive than "100% anonymous".** Everyone says "anonymous". Almost nobody shows the table of what is stored, where, for how long, and who sees it. RITON's blog ("Is anonymous feedback actually anonymous?", "Why 'anonymous' feedback tools aren't actually anonymous") already argues this. The site should practise it.

---

## 10. Technical problems

| # | Problem | Evidence | Impact |
|---|---|---|---|
| T1 | Whole site de-indexed | robots.txt `Disallow: /`; meta robots `noindex, nofollow` on every page incl. blog | Critical (if not intentional) |
| T2 | Content is client-rendered | Raw HTML (4 KB) contains no body text ("Your employees know" not found). Built with TanStack Router; hosted on a Lovable-style platform (`lovp_` project id, `/__l5e/events` script, `gpt-engineer-file-uploads` OG image) behind Cloudflare | Crawlers and link previews depend on JS. The SSR shell only carries the meta tags |
| T3 | Soft 404 | `/this-page-does-not-exist` and `/blog` return **200** with "Oops! Page not found" | SEO and quality |
| T4 | No canonical tags | none on any page | Medium |
| T5 | Sitemap stale or incomplete | lastmod 2026-07-27 for all URLs; includes `/signup` and `/auth` (which client-redirect to app.riton.co.uk); **no blog post URLs**; there's an inline comment telling the developer to add them | Medium |
| T6 | Stale AI-facing files | `/llms.txt` and `/llms-full.txt` say **10%** offer, "90 days" pilot, "EU-hosted", and list unconfirmed features (performance reviews, demographic insights) | High (AI answer engines will repeat it) |
| T7 | Load | `networkidle` after ~6–11 s per page in the test environment [Data, one run, not CWV-grade]. Video is 3.5 MB, preload unknown | Measure with PSI |
| T8 | System fonts only | Inconsistent brand rendering per OS | Brand |
| T9 | Logo as PNG only | No SVG, so blurs at large sizes | Brand |
| T10 | Video accessibility | No captions, no poster, no transcript | Accessibility |
| T11 | Hero text overlap | Floating quotes collide with H1 and subhead at 1440 | Legibility (screenshot `home-desktop-fold.png`) |
| T12 | Cookie policy vs reality | `__cf_bm`, `__dpl` cookies and an autocapture events script are not in the cookie policy | Compliance (CLAIMS B21) |
| T13 | Security headers | HSTS present, nosniff, referrer-policy. CSP not observed in headers [Data] | Low |
| T14 | /demo page | No nav or footer, so it's a dead end | UX |
| T15 | Two visual systems | Marketing (navy/linen) vs app (charcoal/linen) | Brand coherence |
| T16 | Copy duplication | /pilot repeats "Contact us about the opening offer. Contact us to agree your start and plan." | Polish |

---

## 11. Missing content (what a buyer or employee would look for and not find)

- **Product visuals:** screenshots, an annotated finding, the employee submission view, the outcomes feed.
- **"What employees see" page:** an employee-facing explainer to link from the internal comms template.
- **Data-flow diagram / "what we store" table** on a Trust/Security page, separate from the 30,000-px legal page.
- **Minimum group-size rule:** how small teams are protected.
- **Sub-processor list** surfaced outside the DPA.
- **Customer evidence:** none exists. Design partner, quote or logo slots must be **empty-state-safe** (omitted, not faked).
- **About / company page:** why RITON exists, who is behind it, company number, location.
- **Rollout explainer:** what happens after "Get started" (call, setup, comms, first weekly read).
- **Comparison content:** RITON vs annual engagement survey vs pulse tool vs speak-up hotline.
- **Security page:** encryption, RLS, MFA availability, breach notice, retention.
- **Accessibility statement.**
- **Status of the demo:** when it's back.
- **After-launch pricing** (what the page says from January 2027).
- **Employee FAQ** split from the buyer FAQ.

---

## 12. Navigation recommendations [Opinion]
- **Nav problems:** "Legal" in the primary nav wastes a slot. "Team" points to a one-person page. "Demo" points to a dead page.
- **Candidate IA:** Product (How it works) · For employees / Trust · Pricing · Knowledge · Company. Plus Sign in + one primary CTA.
- Keep the announcement bar **only while the offer is live**. It needs a post-launch state.

---

## 13. SEO audit (skill: seo-audit)

**Executive summary:** the site cannot rank today. Indexation is blocked twice (robots + noindex), body content is JS-only, and blog posts aren't in the sitemap. The blog is the biggest latent SEO asset: 34 topical posts on UK employment law, anonymity, surveys and retention. On-page basics (titles, descriptions, single H1s) are mostly fine.

| Area | Issue | Impact | Fix | Priority |
|---|---|---|---|---|
| Crawl | robots.txt `Disallow: /` | Critical | Allow all; add `Sitemap:` line | 1 (confirm intent first) |
| Index | `noindex, nofollow` on all pages | Critical | Remove on public pages; keep noindex on `/demo` if dead, and on 404 | 1 |
| Render | Body only client-side | High | SSR/SSG/prerender all marketing and blog pages | 1 |
| Status | Soft 404 (200) | Medium | Real 404 status | 2 |
| Canonical | None | Medium | Self-canonical everywhere; host `https://riton.co.uk` (http and www already 301 → apex [Data]) | 2 |
| Sitemap | No posts; app routes listed; stale lastmod | Medium | Generate from the `knowledge_posts` table; drop `/signup` `/auth`; real lastmod | 2 |
| Schema | Only FAQPage on /faq. No Organization, WebSite, Article/BlogPosting, SoftwareApplication/Offer, BreadcrumbList | Medium | Add (verified via rendered DOM, not curl) | 3 |
| OG / social | Subpages share generic og:title "RITON". Home OG image hosted on a third-party builder bucket | Medium | Per-page OG titles and images, self-hosted | 3 |
| Titles | Lengths 29–62 chars; Knowledge (62) slightly long; /pilot title uses a hyphen and "First-commitment offer" (weak); /advisors meta says "decades" | Low | Keyword-led titles: "Anonymous employee feedback for UK teams — RITON" etc. | 3 |
| Headings | Home is fine. FAQ H2s are all-caps labels | Low | — | 4 |
| URLs | `/pilot` no longer describes the content; `/advisors` vs nav "Team" | Low | `/pricing`, `/opening-offer`, `/company` with 301s | 3 |
| Images | Logo PNG `alt="RITON"` fine; no other images | Low | Product imagery with real alt text | 3 |
| Internal links | Blog posts link to /pilot only; no topic clustering; the FAQ doesn't link to posts | Medium | Hub ↔ spoke linking (anonymity cluster, surveys cluster, UK law cluster) | 3 |
| E-E-A-T | Single author; no company page; ICO placeholder; no customer proof | High (trust) | Company page, author bio, company number, ICO number once real | 2 |
| AI/LLM files | llms.txt contradicts the site (10%) | High | Regenerate from the same source as pricing | 1 |
| Perf | Not CWV-measured this session | ? | Run PageSpeed Insights after the build | — |

**Keyword themes** (UK) [Assumption, no volume data this session]: "anonymous employee feedback", "anonymous feedback tool UK", "employee engagement survey alternative", "pulse survey", "is anonymous feedback really anonymous", "employee voice", "exit interview alternative", "speak up tool", plus legal-explainer long tail (trade union statement, harassment duty, probation dismissal) where RITON has already written content.

---

## 14. Conversion-journey opportunities

| Stage | Today | Opportunity [Opinion] |
|---|---|---|
| Arrive (cold) | Generic category hero; floating fake quotes | Lead with the specific mechanism: **"one weekly read, with a named owner for each fix"**. Show a real-looking finding above the fold |
| Understand | 2:04 video (black box), 3 steps, 6 cards | Replace with a scroll-driven "week in RITON": submission → cluster → finding → owner → outcome posted to employees |
| Trust (buyer) | Scattered claims | One "What we store / who sees what" matrix plus a data-flow diagram. Honest about US AI processing; a group-size rule once confirmed |
| Trust (employee) | One section | A dedicated employee page linked from invites: "What your manager can and can't see" |
| Evaluate price | Dense cards | Per-tier flat price with per-head context; offer state toggle; "what happens next" timeline |
| Act | 4 different CTAs, dead demo, 7-field modal | **Two CTAs only**: primary "Book a 20-min call" (or "Start setup") and secondary "See a sample weekly read". Slim form (name, work email, company size); phone optional |
| Post-launch | Banner copy hard-coded | Offer-off variant ready |

---

## 15. Competitor landscape (rendered 17 Dec 2026)

| Competitor | Hero H1 / line [Data] | Primary CTA | Visual identity [Data/Opinion] | Trust messaging [Data] | Pricing signal |
|---|---|---|---|---|---|
| **Culture Amp** (cultureamp.com) | "Make culture your competitive advantage". Banner: "Culture was never meant to live in one tab. Don't miss the signals →" | Book a demo | Serif headline (Tiempos), off-white, purple product-card mock, G2 4.5 / Capterra 4.6 badges | "Trusted by 6,000+ companies"; pricing FAQ: "GDPR, CCPA, ISO 27001 … SOC II Type I" | Quote only ("Contact us today to get a quote"). Third-party: ~$9/user/month [Estimate, aggregator] |
| **Workday Peakon Employee Voice** (workday.com/en-gb/.../employee-voice) | "Employee Voice Software". "Restore Trust Before Top People Leave" | Request a Demo / Agent-Led Demo / Contact Sales | Corporate Workday; large photo; cookie wall dominates the fold | AI "Trust & Governance"; UK GDPR FAQ | Enterprise, quote only |
| **Qualtrics EmployeeXM** (qualtrics.com/employee-experience) | "EMPLOYEE EXPERIENCE SOFTWARE — Close the gap between feedback and action". Sub: "Your people know what's working and what…" | Request demo / Get a product tour | Saturated purple, photo + floating dashboard widgets (74% gauge), AI chat widget "Quincy" | "Trusted by leading brands", Trust Center, "73%" stat | Enterprise, quote only |
| **Lattice** (lattice.com) | "People + AI: Succeeding Together" | Request a demo / Take a tour (interactive) | Green on white, neon gradient frame, logo bar (Robinhood, Duolingo, Discord…) | "5,000+ forward-thinking teams", Security Trust Center | Per seat: modules listed at $4–$13 /seat/month (+$4–$6 add-ons) [Data, pricing page] |
| **Leapsome** (leapsome.com) | "The best HRIS for lean HR teams". "2,000+ companies trust Leapsome" | Email field + "Book your demo" / Take a tour | Blue on white, pink-orange gradient product frame | "ISO 27001 · SOC 2 Type II · GDPR & EU AI Act ready … strict data separation" | €3–€7 per employee/month per talent module [Data] |
| **Workleap Officevibe** (workleap.com/officevibe) | "All of Officevibe value, now part of Workleap". "Get the real information / Get a clear picture / Act with an AI coach" | Book a demo / Let's chat | Blue-violet, floating signal cards ("Team Performance signal") | "We ensure feedback is anonymous, shown only when privacy rules are met" | ~$5/user/month; platform plans $4,999–$11,999/yr [Estimate, aggregators conflict] |
| **AllVoices** (allvoices.co) — speak-up/ER | "Save hours on manual HR case management & investigations". Eyebrow: "THE ONLY AI-NATIVE EMPLOYEE RELATIONS PLATFORM" | Get a demo | Serif (Reckless), purple, customer logos (Wikipedia, Plaid, Toast) | "What's shared in AllVoices stays in AllVoices"; anonymous reporting | Pricing page exists (not captured) |
| **Vault Platform** (vaultplatform.com) — speak-up | Meta: "the Active Integrity platform … Report via the mobile app, resolve in one hub" | — | Page failed to render for the headless browser (bare HTML) | — | — |

**Anonymity thresholds in the category** [Data, help-centre searches]:
- Culture Amp: a configurable "reporting group minimum" (example 5).
- Qualtrics EX: default 5 for data and comments.
- Workleap: "shown only when privacy rules are met".
- **The norm is a stated numeric minimum.** RITON publishes none (CLAIMS B6).

**Adjacent / status-quo alternatives:**
- 1:1s and skip-levels
- Slack temperature checks
- Google/Microsoft Forms "anonymous" surveys
- suggestion boxes
- annual engagement surveys (often via the HRIS)
- exit interviews
- external HR consultants
- Glassdoor reviews: the place employees speak when there is no internal channel [Assumption]

---

## 16. Pricing landscape [Data + Estimate]

| | Model | Small co (40 staff) | Mid (150) | Larger (450) |
|---|---|---|---|---|
| RITON (standard) | Flat per headcount band | £399/mo ≈ £10/head | £799 ≈ £5.3/head | £1,599 ≈ £3.6/head |
| RITON (opening offer, first commitment) | −40% | £239.40 ≈ £6/head | £479.40 ≈ £3.2/head | £959.40 ≈ £2.1/head |
| Officevibe | Per user (~$5) [Estimate] | ~$200/mo | ~$750 | ~$2,250 |
| Leapsome | Per employee per module (€3–7) | €120–280 | €450–1,050 | €1,350–3,150 |
| Lattice | Per seat per module ($4–13) | $160–520 | $600–1,950 | $1,800–5,850 |
| Culture Amp, Peakon, Qualtrics | Quote | — | — | — |

**Implications:**
- At very small sizes (10–20 people) Starter is ~£20–40/head, so it's **expensive versus self-serve pulse tools**. RITON must sell **the analyst and the action plan** (the work a People Ops hire would do), not the survey.
- In the mid and large bands RITON is price-competitive or cheaper, and **flat banding avoids per-seat anxiety**: a real messaging asset.
- No competitor surfaced prices next to an explicit "first-commitment" structure. **Annual "12 for 10" is standard SaaS.**

---

## 17. Positioning (skill: startup-positioning, Dunford 5+1)

1. **Competitive alternatives:** annual or pulse engagement surveys (Culture Amp, Peakon, Qualtrics, Officevibe); HR suites with engagement modules (Lattice, Leapsome); speak-up/case tools (AllVoices, Vault); status quo (1:1s, founder gut, exit interviews, Google Forms).
2. **Unique attributes** (as RITON describes them; to be confirmed by the team):
   - (a) **open-text, conversational capture weekly**, not a question set
   - (b) **published architectural separation** of identity and content, with retention and sub-processors specified
   - (c) output is **owner-assigned fix plans** (root cause, 3 steps, owner role, timeline, metric, "do not do") rather than scores and heatmaps
   - (d) an **employee-visible outcomes feed** closing the loop
   - (e) **flat headcount-band pricing**, UK-built, founder-led onboarding

   **Honest caveat:** Officevibe ("Act with an AI coach") and Qualtrics ("close the gap between feedback and action") claim action too. (c) and (d) are differentiators in *depth and specificity*, not in kind. [Opinion]
3. **Value themes:**
   - **Hear what isn't said in the room** (anonymous open text)
   - **Know what to do Monday** (owner and plan, not a dashboard)
   - **Prove to staff it mattered** (outcomes feed, so trust compounds)
4. **Best-fit customers:**
   - UK companies of ~30–500 people that have outgrown founder 1:1s
   - no people-analytics function; recent unexplained resignations; growth-stage culture strain
   - buyer is a founder, COO or CPO, often without a large HR team (per /pilot "Is This You?")
5. **Market category options:**
   - "employee engagement software": head-to-head, crowded, invites survey comparison. Weak.
   - "anonymous employee feedback": an existing search category; clear; risks "suggestion box" connotations. **Good entry frame.**
   - "employee intelligence platform" (current): vague and enterprise-sounding. "Intelligence" plus "anonymous" can read as surveillance [Opinion].
   - "**weekly team health read with action plans**" / "anonymous feedback that turns into fixes": a subcategory (big fish, small pond). **Recommended direction** [Opinion]. Avoid pure category creation.
6. **Trend overlay:**
   - UK employment-law changes (the blog already covers harassment "all reasonable steps" from 30 Oct 2026, the trade-union statement from 1 Jan 2027, probation dismissal rules). These raise the stakes of not hearing issues early.
   - LLM synthesis makes open-text analysis cheap: real, but "AI-powered" is itself a cliché, so lead with the output, not the AI.

**Onliness test** (draft, for the team to validate): "RITON is the only *anonymous feedback tool* that turns a week of open-text employee input into owner-assigned fix plans, and shows employees what changed, for UK teams of 30–500 without an analytics team." **Strength: Moderate.** "Only" is unproven against Officevibe's and Qualtrics' AI action features. Use comparatively ("not a survey, not a dashboard"), never as a literal "only" claim.

**Moore draft:** For founders and COOs of growing UK companies who sense something is off but can't see where, RITON is an anonymous feedback service that delivers a weekly read with a named owner and plan for each issue. Unlike annual engagement surveys, it runs every week on open text and closes the loop with employees.

**Mental-ladder check:**
- Rung to claim: **"the weekly read with the fix attached."**
- Available? "Signals" is taken (Culture Amp); "close the gap between feedback and action" is taken (Qualtrics).
- "Owner-assigned weekly fix plans" appears unclaimed [Opinion, limited search].

---

## 18. Category conventions — overused, worth breaking

| Convention (seen ≥3 times) | Who | Break it by [Opinion] |
|---|---|---|
| "Book a demo" as the only CTA | All 7 | Offer a **sample weekly read** artefact; let the output sell |
| Purple / blue-violet palettes, gradient-framed UI mockups | Qualtrics, Culture Amp (purple), Officevibe, Leapsome, Lattice (neon) | Stay with navy, linen and steel teal plus gold. Use editorial or document-like presentation instead of gradient frames |
| Floating dashboard widgets / gauges (74%) | Qualtrics, Officevibe, Lattice | Show **one finding in full**: words, not gauges |
| Logo walls and "Trusted by N,000+" | Culture Amp, Lattice, Leapsome, AllVoices | Can't (no customers). Turn it into honesty: "first UK cohort", the founder's face, company number, a published data table |
| "Signals", "voice", "people + AI" vocabulary | Culture Amp, Peakon, Lattice, Officevibe | Plain nouns: "the week's read", "the fix", "the owner", "what changed" |
| Generic "anonymous" badge with no specifics | Officevibe, AllVoices | **Publish exactly what is stored and who sees it** |
| Smiling stock photos of employees | Peakon, Qualtrics | Use the brand illustrations sparingly, or no people at all |
| Certification badge rows (ISO/SOC) | Leapsome, Culture Amp | RITON has none, so don't mimic. Lean on specificity instead |
| AI chatbot widget on the marketing site | Qualtrics ("Quincy"), Officevibe | Avoid |
| Six identical feature cards | RITON itself, most others | Replace with a narrative or the specimen |

---

## 19. Messaging opportunities (skill: landing-page-copywriter; analysis only, no final copy)

**Framework gap check:**
- **PAS:** the Problem is present (surveys age, exit interviews are postmortems). The Agitate step leans on weak stats. Better agitation is the **specific scenario** /pilot already has ("2+ resignations in 6 months and you don't know why").
- **StoryBrand:** the hero is the founder/COO, RITON the guide. The **plan** (call → setup → comms → first read) is missing. The **success picture** (the Monday you know what to fix) isn't shown.
- **Section checklist:**
  - Hero: has value, but CTA is wrong
  - Problem: ok
  - Solution: generic cards
  - How it works: ok, but no visuals
  - Social proof: **absent** (must remain absent, not faked)
  - Pricing: ok but dense
  - FAQ: good content, poorly surfaced
  - Final CTA: good line

**Opportunities:**
1. **Two audiences, one page** → give employees their own clearly labelled path ("Were you invited to RITON? Here's what your manager can and can't see.") Buyers trust a tool more when it speaks honestly to their staff.
2. **Precision as the hook:** "We'll show you exactly what we store." Turn the DPA's Schedules into a readable table. This is the anti-category move.
3. **Sell the artefact:** the weekly read (title, root cause, 3 steps, owner, deadline, metric, "do not do", employee summary) is concrete and screenshot-able. A downloadable or explorable *sample read* could replace the dead demo.
4. **The loop:** "You see the outcomes" is the emotional core for employees and the retention mechanism for buyers. Make it visible: a mock outcomes feed.
5. **Flat pricing story:** "One price for your whole team size: no per-seat maths."
6. **Founder-led, first cohort:** honest early-stage framing ("you'll work directly with the founder"). Replaces missing social proof. It needs the founder's consent to feature her.
7. **Keep and elevate:** "Your team has something to say this week." "We're not asking you to trust us. We're asking you to find out what your people already know." "Not a survey."
8. **Retire:** "category gap", "operating system", "See every room. All at once." (ambiguous; can read as surveillance), "Completely anonymous", unsourced stats.
9. **Urgency:** use only the real deadline (offer ends at the January 2027 launch). No fake scarcity. The skill's "guarantee/urgency" defaults are not applicable.

---

## 20. Buyer and employee questions (what the site must answer)

**Buyer (founder, COO, CPO, HR lead):**
- What will I actually get each week? Show me one.
- How is this different from Culture Amp, Officevibe, or a Google Form?
- Will my people use it? What participation should I expect? (No proof yet; FAQ estimate only.)
- What if my teams are small: can people be identified, and can I be accused of trying?
- Where's the data, who processes it, is AI involved, is it US-based?
- Legal: DPA, lawful basis, do I need to tell staff, DPIA help? (DPA A8 offers assistance.)
- What does it cost for my headcount, what's the commitment, what happens after the offer, VAT?
- How long to set up, and what do I have to do?
- Who are you? Are you a real company, and will you be around? (Incorporated May 2026, one founder; answer with transparency.)
- Can managers misuse it? (ToS prohibits identification attempts and disciplinary use.)

**Employee (invited user):**
- Can my manager or HR see what I wrote? (No: patterns only.)
- What do you store about me? (Work email, team, seniority. Content is stored separately for 12 months.)
- Could they guess it's me from what I write? (Honest answer: write structurally; single submissions don't become findings; group-size rule TBC.)
- Does AI read it? Where? (Anthropic, US, without your identity.)
- What happens after I submit? Will anything change? (Outcomes feed.)
- Can I delete my account? (Yes, via email.) Can I delete a specific submission? (No: architecturally impossible.)
- What if I'm in crisis? (Not a crisis service; Samaritans etc.)
- How long does it take? (60 seconds.)

---

## 21. Key user journeys

| # | Journey | Entry | Needs | Current break |
|---|---|---|---|---|
| J1 | Founder, cold (LinkedIn/referral) | Home | Get it in 10 s, see the output, judge credibility, price, book a call | Generic hero, no product visual, no proof, 4 CTA types |
| J2 | HR/People lead evaluating | Home → FAQ → Legal | Data flow, DPA, retention, sub-processors, group size | Info buried in a 16,000-px page; ICO placeholder; no group-size rule |
| J3 | Price-checker | Pricing anchor | Their tier, commitment, offer expiry, what's next | 5 prices per card, repeated small print |
| J4 | Employee invited by email | Link from comms template or Google search "RITON anonymous" | "Is this safe?" | No employee page; overstated claims |
| J5 | Reader from blog | Blog post | Related reading, soft conversion (guide, newsletter) | Site is noindexed; posts only CTA to /pilot |
| J6 | Wants a demo | Nav "Demo" / /pilot | See the product | Dead page and redirect loop |
| J7 | Existing admin or employee | Sign in | app.riton.co.uk/auth | Works |
| J8 | Post-launch visitor (Jan 2027+) | Any | Correct pricing without the offer | No offer-off state |

---

## 22. Opportunities (prioritised) [Opinion]

1. **Fix the factual debt first.** It's content, not design: the ICO placeholder; llms files (10%); /demo; pilot remnants (/pilot copy, app nav, video banner); "Hosted in the EU"; stats; the /advisors meta; the call length.
2. **Make the output the hero:** a crisp, fictional, clearly labelled sample finding rendered in HTML.
3. **A Trust page plus an employee page**, built on CLAIMS §E: a stored/not-stored table, a who-sees-what matrix, a data-flow diagram, sub-processors, retention, a crisis note.
4. **Two-CTA discipline:** book a call (primary) and see the sample read (secondary).
5. **Brand system upgrade:**
   - a real typeface (a distinctive grotesk or a serif-plus-grotesk pairing). The geometric "R" begs for a squarish grotesk [Opinion].
   - SVG logo
   - one radius scale
   - adopt the gold as the "fix" colour (already semantic: "broken" is teal, "fix it" is gold)
   - unify marketing and app palettes
6. **Pricing module with offer-on and offer-off states** and per-head context.
7. **SEO unlock** (after confirming intent): SSR, indexation, sitemap with posts, schema, OG.
8. **Editorial voice from the blog** ("Here lies…", "Culture Clinic") promoted onto the main site as proof of thinking.

---

## 23. Exceptional non-category websites (technique references; do not copy) [KB — not re-verified 17 Dec 2026]

| Site | Technique worth learning |
|---|---|
| **Linear** (linear.app) | The product UI *is* the hero: real interface fragments, precise dark palette, restrained motion that demonstrates state changes. Equivalent: show one RITON finding changing status → outcome posted |
| **Stripe Press** (press.stripe.com) | Editorial, book-like typography and generous measure. Makes long-form feel premium. Fits RITON's blog voice and long trust content |
| **Signal** (signal.org) | Privacy explained in short, plain, falsifiable sentences, with technical detail one click deeper. The tone model for RITON's trust page |
| **Apple Privacy** (apple.com/privacy) | Principles turned into illustrated, scannable modules. A large "what we collect / don't" contrast. Model for the employee page |
| **Teenage Engineering** (teenage.engineering) | Product-as-object, strict grid, mono labels, confident whitespace. Shows how a small brand can feel exacting |
| **Pentagram** (pentagram.com) | Type-led layout and big confident headlines with almost no decoration. Proves a strong typeface carries a brand |

Also from `design-language.md` (local note, generic): avoid purple gradients, blur orbs, emoji badges, three identical cards, random italic words. Use one accent, tabular numbers, at most 2 primary CTAs, and show the actual product.

---

## 24. Assumptions and gaps

- The noindex/robots block may be intentional pre-launch. **Not assumed accidental.**
- Competitor pricing for Culture Amp, Peakon and Qualtrics is unavailable (quote-only). Officevibe figures come from conflicting aggregators.
- No keyword volume data. No Core Web Vitals measured. LinkedIn not accessible.
- Anthropic data-retention terms for RITON's account are not verifiable.
- Non-category site notes are from model knowledge.
- The demo video was recorded in May 2026 ("Last run 12 May 2026") and may not reflect the current app.
