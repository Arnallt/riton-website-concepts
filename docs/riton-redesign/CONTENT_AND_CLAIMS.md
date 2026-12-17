# RITON — Content & Claims Register

Verified against the **live site on 17 Dec 2026**, using a Playwright-rendered DOM, expanded FAQ accordions, and full /legal text. Local copy in `riton-source/` is identical in substance to live for home and /pilot.
Companion: `RESEARCH.md`. Screenshots: `research-shots/`.

**How to use this file.**
- Section A is the **only** source of factual copy.
- Anything in B or C must not appear as a factual claim until the RITON team resolves it.
- Section D lists things that must never be said.
- Section E is the canonical data-flow description. Design trust and privacy content against E, not against the marketing pages.

Abbreviations: H = https://riton.co.uk/ · P = /pilot · F = /faq (accordion answers) · L = /legal (ToS, DPA, Privacy, Cookies, Wellbeing) · LLM = /llms.txt and /llms-full.txt · V = the home-page video `/1-how-it-works.mp4` (2:04).

---

## A. VERIFIED — usable in copy (with source)

"Verified" means **the live site states this**. RITON's own statements about its system are not independently audited; where wording matters, quote it or keep it close.

### A1. Company & identity
| Fact | Source (quote) |
|---|---|
| Operator is NexusKCG Ltd, registered in England and Wales | L/ToS: "NexusKCG Ltd, registered in England and Wales, operating RITON at riton.co.uk" |
| Companies House record exists: NEXUSKCG LTD, company no. **17215737**, incorporated **12 May 2026**, registered office in Reading, England | Companies House search (find-and-update.company-information.service.gov.uk), 17 Dec 2026. Use the company number in the footer only; do not print the street address without RITON's approval (see C) |
| Contact email | Every footer and L: "hello@riton.co.uk" |
| Response promise | H, F: "we'll be in touch within one business day" |
| Footer copyright | "© 2026 NexusKCG Ltd. All rights reserved." |
| Founder | /advisors: "Adishree Bansal — Founder, CEO — 5+ YEARS — Innovation + AI Consultant since 2021". This is the only person listed. |
| Brand line(s) | H footer: "Anonymous intelligence. Real change." Other footers: "Weekly intelligence from your team, without the politics." Hero eyebrow: "See every room. All at once." |

### A2. Pricing (Terms clause 5 is authoritative; H and F match it)
| Plan | Size | Standard monthly | Opening offer monthly (first 3 months) | Standard annual | Opening-offer first year (annual) |
|---|---|---|---|---|---|
| Starter | 0–49 employees | £399 | £239.40 | £3,990 | £2,394 |
| Growth | 50–199 | £799 | £479.40 | £7,990 | £4,794 |
| Scale | 200–499 | £1,599 | £959.40 | £15,990 | £9,594 |
| Enterprise | 500+ | "Custom pricing" / "by agreement" | — | — | — |

Source: L/ToS 5.1–5.2: "Starter (0-49 employees), £399 a month; Growth (50-199 employees), £799 a month; Scale (200-499 employees), £1,599 a month; Enterprise (500 or more employees), by agreement. Annual plans provide 12 months of access for the price of 10 months: £3,990, £7,990 and £15,990 respectively, including renewals."

Further pricing terms:
- **Plan is set by employee count.** ToS 5.1: "Your plan is determined by your active employee count".
- **VAT.** ToS 5.1: "Prices exclude any VAT legally due, which is shown before you commit."
- **Opening offer.** ToS 5.2: "40% off the first commitment only: the first three months on the monthly plan or the first 12 months on the annual plan … The discount is applied once and is not transferable. **The opening offer ends at the January 2027 publicity launch.**"
- **How the annual offer is calculated.** ToS 5.2: "calculated as 10 months at the normal monthly price, then 40% off that amount".
- **Minimum commitment.** ToS 5.3: "three months on the monthly plan or 12 months on the annual plan". H: "Choose monthly with a 3-month minimum, then rolling monthly".
- **Payment timing.** ToS 5.4: "When paid subscriptions open, customers pay at checkout … January 2027 is the publicity launch, not a deferred first-payment date. Subscriptions are billed in advance".
- **Renewal.** ToS 5.5 renews at normal price. 5.8 locks the first-commitment price and gives at least 30 days' notice (monthly) or 60 days' notice (annual) of price increases.
- **Cancellation.** ToS 10.1: "After the minimum commitment, you may cancel at any time before the next renewal date … No additional 30-day cancellation notice period applies."
- **Failed payment.** ToS 5.7: 10 days after a nonpayment notice before suspension.

**Plan features** (H pricing cards, verbatim):
- **Starter:** Unlimited employee submissions · Weekly AI analysis · Prioritised action plans · Manager routing · Organisational health score · Employee outcomes feed
- **Growth:** Everything in Starter · Multi-team intelligence · Cross-team pattern analysis · Advanced manager routing
- **Scale:** Everything in Growth · Organisation-wide synthesis · Senior leadership dashboard · Priority support
- **Enterprise:** Everything in Scale · Bespoke implementation · Dedicated success manager · SLA and compliance options

### A3. The old £500 pilot is retired
- F: "**The £500 pilot has been scrapped.**"
- F, "Is there a free trial?": "The old paid pilot and its associated trial promotions are no longer the current offer. You can try the demo and contact us about the opening-offer plans."
- There is **no free trial** currently offered, and no "N free trial slots remaining" counter appears anywhere on the live site. All 7 main pages were rendered and the live JS bundles were searched; the only hit for "£500" is the FAQ sentence above.

### A4. Launch timing
- H banner: "Pre-launch offer: 40% off your first commitment. Real launch: January 2027."
- ToS 5.4: "January 2027 is the publicity launch".
- H: "RITON is onboarding its first cohort of UK companies."

### A5. What the product does (as described by RITON)
| Capability | Source quote |
|---|---|
| Anonymous employee channel plus weekly prioritised findings | F: "gives your people a safe, anonymous channel … and gives your managers a short list of prioritised findings each week with a concrete plan attached to each one" |
| Submission time | H step 01: "Takes 60 seconds. Available on any device." |
| Submission format: conversational AI chat (seen in V) | V 0:20–0:35: an "Your space to share" chat. The opening AI message reads: "Hey — this is a safe space to share what's on your mind at work this week…" and the AI asks follow-up questions. Show the format; do not reuse the chat's "can't be traced" sentence (see D). |
| Weekly clustering on 4 dimensions | F: "clusters submissions across team, seniority, category and manager" |
| What each finding contains | F: "a title, root cause, 3-step action plan with owner and timeline, and an urgency rating. You also get a health score and executive summary for the week." H: "a concrete implementation plan, a suggested owner, a timeline, and a measurable success metric" |
| Routing | F: "Action plans are routed to the right person by role with a concrete owner, deadline, and success metric." |
| Employees see outcomes | H: "When something you surfaced gets acted on, your outcomes feed updates. Not who raised it, just that it happened". F: "Employees see an outcomes feed where implemented changes are visible" |
| Health score | H: "A single 1–100 score, updated weekly". V shows the score as "3 /10" (conflict, see B) |
| Manager-facing UI (seen in V) | Dashboard tiles: "Signals this week / Needs attention / Awaiting your decision / Changes made". Admin "This week's context" box: "This context is factored into Monday's analysis automatically." Findings have status (Under review…), urgency tags ("Immediate") and "N employee signals contributed to this finding". The "Employee-facing summary" has a "Save employee summary" button. App nav: New submission, My team, Outcomes, Approver dashboard, Clusters, Members, Organisation, Billing. |
| Onboarding | F: "personal onboarding call … configure your team structure, set up manager accounts, and send employee invites. **Most companies are live within 48 hours.**" |
| Adoption support | F: "ready-made internal comms template … employee intro video available in their dashboard on first login" |
| Minimum volume | F: "**Minimum 3 submissions to run**, but meaningful patterns emerge from 10+ per week." |
| Data export | F: "You can export analysis history from the admin dashboard." ToS 10.3: export available "for 10 business days post-termination" |
| Roadmap (label as coming soon) | F: "We're also building a manager chatbot (coming soon)" |
| Opening-offer inclusions | P: "At least 3 high-impact issues identified with resolution plans" · "Direct onboarding and setup with the RITON team" · "Product direction shaped by your input" |
| Who it is for | P: "a 30–500 person company" · "a founder, CPO or COO who can no longer have a meaningful 1:1 with every employee" |

### A6. Privacy, security and legal (quote closely, keep the distinctions)
| Fact | Source quote |
|---|---|
| Separate tables | DPA Sch.1 §1.2: "Submission content and user identity are stored in separate database tables with no direct foreign key relationship" |
| AI never receives user IDs | DPA Sch.1 §1.2: "The get_submissions_for_analysis function returns only anonymised content — user IDs are never included in data passed to the AI" |
| AI is told not to quote submissions | DPA Sch.1 §1.2: "AI prompts explicitly instruct against reproducing submission phrasing or including details that could narrow attribution" |
| Managers see patterns, not individual submissions | F: "Managers see synthesised findings at the pattern level, never individual submissions." Privacy §3: "Analysis outputs (never individual submissions) are provided to your company's authorised managers and HR leads." |
| A single submission alone does not become a finding | F: "A single unique submission does not become a finding on its own." |
| Storage location | F: "All data is stored in UK and EU data centres on Supabase infrastructure, encrypted at rest and in transit." DPA B2: "No personal data is transferred outside the UK or EU in the course of storage." |
| AI sub-processor | DPA B1 / Sch.3: "Anthropic PBC (USA) — AI analysis of anonymous submission content. EU SCCs + UK Addendum (IDTA). No content retained after API call. No identity data transferred." DPA B1 says a Transfer Risk Assessment was done, "available to the Controller on written request". |
| Encryption | DPA Sch.1 §1.3: "AES-256 (Supabase/PostgreSQL default)" at rest; "TLS 1.2 or higher" in transit |
| Access control | DPA Sch.1 §1.1: Supabase Row-Level Security, role-based access (company_admin, manager, employee), "Multi-factor authentication **available** for admin accounts", audit logging of admin database access |
| Breach notification | DPA A9: "within 48 hours" to the controller. Sch.1: incidents "triaged within 4 hours of detection" |
| Roles under GDPR | F: "NexusKCG Ltd acts as a data processor on your behalf." The customer company is the controller. For admin data, NexusKCG is controller (Privacy §1). |
| DPA | F: "Data Processing Agreement (DPA) compliant with UK GDPR Article 28, accepted at company signup" |
| Lawful basis | F/DPA: the employer's "legitimate interests" |
| Employees need not sign anything | F: "No. Employees don't have a direct contractual relationship with RITON." |
| Retention | DPA Sch.2: submission content and its metadata 12 months, then auto-deleted. Analysis outputs and outcomes feed: subscription plus 30 days. Employee account data: subscription plus 30 days, or 30 days after account deletion, whichever is sooner. Billing records: 7 years. Backups: max 30 days rolling. |
| On cancellation | F: "all company data is permanently deleted within 30 days" |
| Cookies | Cookie Policy: "essential cookies only … We do not use advertising cookies, tracking cookies, or third-party analytics." Listed: Supabase auth tokens. Observed live: no third-party network requests on H (only riton.co.uk). See B for unlisted cookies and the first-party events script. |
| Customer contract terms | ToS 3 forbids customers to "Attempt to identify individual employees from platform outputs" or use outputs "as the basis for disciplinary action against specific employees". Usable as a trust point ("contractually prohibited"). |
| Not a crisis service | Wellbeing policy: "RITON is a workplace intelligence tool, not a mental health service, crisis line, or counselling service." It lists Samaritans 116 123, SHOUT 85258, NHS 111 option 2, 999 and CALM. |
| No automated decisions | Privacy §5: "does not make automated decisions that have legal or similarly significant effects on individuals. All findings are reviewed and actioned by human managers." |
| AI output caveat | ToS 8: "AI-generated findings and action plans are recommendations only and should be reviewed by qualified managers and HR professionals" |
| Governing law | England and Wales |

### A7. CTA destinations (live, 17 Dec 2026)
| CTA label (where) | Destination |
|---|---|
| Get started (nav, hero, final CTA) · Create company account (footer) | https://app.riton.co.uk/signup (company admin signup: name, work email (Gmail/Outlook rejected), password, company name, company size, and acceptance of ToS + DPA) |
| Sign in (nav, footer) | https://app.riton.co.uk/auth (email + password; employees join "Use the invite link your manager emailed you") |
| See the opening offer (banner) · Opening offer (nav) · Interested? See the opening offer | /pilot |
| See how it works (hero) | Smooth-scrolls to the video section on H (no navigation) |
| Send us a message / Ask about the opening offer / Get in touch (Enterprise) / Contact us (P) | Opens the "Talk to the RITON team" modal. Required fields: full name, company, work email, **phone number**, job title, company size, topic, privacy checkbox. Optional: message, marketing opt-in. Footnote: "UK/EU servers only." |
| Book a 20-minute call (P) | https://calendly.com/nexus-kcg/30min (Calendly shows "**RITON 30 Min Meeting**, 30 min", a conflict) |
| Try the live demo (P) · Demo (nav) | /demo, which shows "**Live demo temporarily unavailable**. Demo access is by request." Its button "Request demo access" links back to /pilot |
| Sign up to newsletter / guide download (Knowledge) | Modal: work email plus privacy checkbox; name, company, title and size optional |
| Privacy / Terms / DPA (footer) | /legal#privacy, /legal#terms, /legal#dpa (anchors #cookies and #wellbeing also exist) |

---

## B. UNCERTAIN / CONFLICTING — do not use as fact until resolved

| # | Claim or topic | What conflicts | Severity |
|---|---|---|---|
| B1 | **ICO registration** | The live Privacy Policy (L, "Last updated May 2026") still reads: **"ICO registration — [To be completed — register at ico.org.uk before going live]"**. The ICO public register search for "NexusKCG" on 17 Dec 2026 returned "There are no entries that match your search criteria" (could be lag, or registration under a different name). | **Critical.** Do not claim or imply ICO registration. Flag that the placeholder is publicly visible. |
| B2 | **Hosting location** | H: "Hosted in the **EU**". F / DPA B2 / Privacy: "**UK and EU** data centres". Sch.3: "Supabase Inc. (**USA**, EU/UK data centres)". The contact modal says "UK/EU servers only". Separately, the marketing site is served via Cloudflare (`server: cloudflare`) and the AI processing happens in the USA. | High. Use "Data stored in UK/EU data centres (Supabase); AI analysis by Anthropic in the US" until RITON confirms the exact regions. |
| B3 | **"No raw submissions" / "Not even your company admin can see the exact words"** | H step 01: "no names, no raw submissions, and no teams visible to anyone". But submission content **is stored** for 12 months (Sch.2) and is sent as text to Anthropic (B1). "No raw submissions *visible* to the customer" may be true; "no raw submissions" exists nowhere as a fact. | High. Say "your manager never sees your individual submission" (F), not "no raw submissions". |
| B4 | **"No teams visible to anyone"** | Findings explicitly combine team, seniority and manager dimensions (F). The demo (V 1:02) shows a finding summary that names "the Product, Engineering, and Design team dimensions", and Growth tier sells "Multi-team intelligence". Team names are visible in outputs. | High. Do not reuse this claim. |
| B5 | **"There is no join, no log, no audit trail … Not even the RITON team can make that connection"** (F) and "Even we cannot make this connection" (Privacy) | DPA's own technical wording is narrower: "separate database tables with **no direct foreign key** relationship". Each submission is stored with team name, seniority level, timestamp, mood rating and category (DPA A2). Combined, these are quasi-identifiers in small teams. RITON's own blog ("Is Anonymous Feedback Actually Anonymous?", 8 Sep 2026) says genuine anonymity must be "not inferable through small-sample elimination" and that on "a team of six to ten people, this is often trivially easy". No documented minimum team or group size protects the team/seniority/timestamp combination. | High. Use the DPA phrasing (separate tables, user IDs never passed to AI). Avoid "impossible", "untraceable" and "no one can ever". |
| B6 | **Minimum group / k-anonymity threshold** | The only number on the main site is "Minimum 3 submissions to run" (analysis run, not group size). llms-full.txt states a **"fewer than five responses … automatically suppressed"** rule, but only for a "Demographic insights" feature (see B7). Wellbeing flagging mentions unspecified "thresholds". The FAQ says a finding needs a theme "echoed across other submissions" but gives no number. | High. Do not state any group-size threshold publicly until RITON confirms it. |
| B7 | **Features in llms-full.txt that conflict with DPA/ToS** | llms-full lists, as current features: "Notes" (managers' private notes on people), "Performance reviews", "Coaching module", "Demographic insights … (age, gender, disability status)". DPA A2 lists performance reviews as "future — Phase 3+". DPA does **not list age, gender or disability** as collected data and says RITON "does not intentionally collect special category data" (disability is special category under Art. 9). Privacy §2.3 future "Employee improvability report" includes "individual-level analysis" where headcount permits, which conflicts with H "Patterns surfaced, never individuals". | **Critical** for trust copy. Do not mention these features on the public site. Ask RITON (C3, C4). |
| B8 | **Opening-offer percentage** | Site, FAQ and ToS: **40%**. /llms.txt and /llms-full.txt: "**10%** off the first commitment" with £359.10 / £719.10 / £1,439.10 and annual £3,591 / £7,191 / £14,391. llms-full also mentions the "90 days" pilot. | Medium (AI answer engines will quote 10%). The site is authoritative at 40%. Fix llms files. |
| B9 | **Health score scale** | H: "A single **1–100** score". V 1:02 shows "**3 /10**" ("Last run 12 May 2026"). | Medium. Ask; show no score scale until confirmed. |
| B10 | **Call length** | P buttons: "Book a **20-minute** call". Calendly event: "RITON **30 Min** Meeting". | Low. |
| B11 | **/pilot page content** | URL and title still frame a pilot ("What You Get in **90 Days**", "Your first 90 days sets a true baseline") although F says the pilot was scrapped. V shows a banner "RITON Pilot - 90 days for £500, fully credited if you continue. Limited spots." The app nav at app.riton.co.uk still says "Pilot". | Medium. Do not use "90 days", "pilot", "£500" or "fully credited". "What you get in your first 90 days" is only safe if RITON confirms it as an outcome framing. |
| B12 | **Scarcity: "Limited availability"** (P) | P: "We are onboarding a small number of UK companies in this cohort". No number, no counter. Not demonstrably false, but unquantified. | Low/Medium. Fine only as honest cohort framing; never as a countdown. |
| B13 | **Stat: "6-9 months' salary — Average cost to replace an employee" [Workable]** | Workable's article "The cost of replacing an employee" carries the figure and attributes it to SHRM (resources.workable.com). V says "in the UK", but the source is not UK-specific. No link on the site. | Medium. Usable only as "Workable, citing SHRM", with a link and without "UK". |
| B14 | **Stat: "~18% of salary — Lost to disengagement-driven productivity gaps" [Gallup]** | Widely attributed to Gallup (Gallup also publishes a 34% figure for "actively disengaged"). The original Gallup page was not confirmed in this session, and the site does not link it. | Medium. Needs an exact Gallup URL before use. |
| B15 | **Stat: "60% of employees — Have never spoken up about workplace issues" [Harvard Business Review]** | **No HBR source found.** Nearby real figures from other sources differ: MIT Sloan / Detert (17.5% say they don't speak up at all), Hult survey (38% did not speak up via official channels). | **High — likely unsupported.** Do not use until RITON supplies the citation. |
| B16 | **"Submission rates of 20-40% per week are realistic"** (F) and llms-full "Companies with 50+ employees typically see 20–40%" | No customer data shown, and the product is pre-launch. | High. Do not use as proof. |
| B17 | **"Most companies are live within 48 hours"** (F) | Pre-launch, so the basis is unclear. | Medium. Use "aim to have you live within 48 hours" if RITON agrees. |
| B18 | **"Built on 5+ years of combined experience"** (/advisors H1) vs meta description "**decades** of combined experience in HR, leadership, and organisational design" | Only one person is listed. The meta overstates. "Team & Advisors" lists no advisors. | Medium. |
| B19 | **"Anthropic … not retained after processing"** | Stated by RITON. Whether zero-data-retention terms apply to RITON's Anthropic account was not verifiable here. Also, V shows the employee **chatting with an AI in real time**, which implies text is sent to an LLM at submission time, not only "during AI analysis runs" (DPA B1). Who receives the chat text, and whether it is linked to a session or user at that moment, is undocumented. | High. Ask RITON (C6). |
| B20 | **Payment processor** | ToS 5.4 says "customers pay at checkout", but Stripe is listed as "future — Phase 3". | Low/Medium. |
| B21 | **Cookies vs observed** | Cookie Policy lists only Supabase auth cookies. The live marketing site sets `__cf_bm` (Cloudflare bot management) and `__dpl`, and loads a first-party script `/__l5e/events…js` with `data-autocapture="1"` (a hosting-platform event script). The policy says no "third-party analytics". | Medium. Ask; the policy may need updating. |
| B22 | **"GDPR-native from day one"** (H) | Marketing phrase. The DPA exists, but the ICO placeholder (B1) undercuts it. | Medium. Use "UK GDPR Article 28 DPA accepted at signup" instead. |
| B23 | **MFA** | MFA is only "available for admin accounts". Sign-in is email + password. | Low. Don't say "MFA-protected". |
| B24 | **SOC 2 mention** | DPA A11 offers "a current SOC 2 report or equivalent certification" as an audit alternative, but RITON has **no stated certification**. | High if misread. Never imply SOC 2. |
| B25 | **"Patterns surfaced, never individuals"** (H) | Conflicts with the future "individual-level analysis" in improvability reports (Privacy §2.3) and performance reviews (DPA Phase 3). True for the submission pipeline as described today. | Medium. Scope it to the anonymous feedback pipeline. |
| B26 | **Sensitive submissions** | Wellbeing: "If an employee submission contains content indicating a serious and immediate risk to life, the Processor will use reasonable endeavours to notify the Controller's designated HR contact." This implies RITON's processing can surface a specific submission's content to HR. That is in tension with "Not even your company admin can see the exact words". | Medium. Be honest about it in employee FAQ copy (C9). |
| B27 | **Wellbeing flagging** | Described as "introduced in Phase 2" (future). | Low. Don't present as live. |

---

## C. OUTSTANDING QUESTIONS for the RITON team

**Legal / compliance (blocking)**
1. Is NexusKCG Ltd registered with the ICO? Please give the registration number and date. The live Privacy Policy still shows the placeholder "[To be completed …]".
2. Exact storage regions: UK, EU, or both? Which Supabase region(s)? Can the home banner say "UK & EU" instead of "EU"?
3. Which of these are **live today**: Notes, Performance reviews, Coaching module, Demographic insights (age/gender/disability), Reports & report periods, Approver dashboard? If demographic data is collected, the DPA and Privacy Policy categories must change (Art. 9), so is that planned?
4. "Individual-level analysis" in the future improvability report: how does that coexist with "patterns, never individuals"? Should the public site avoid both?
5. Is there a documented **minimum group size** below which team, seniority or manager cuts are suppressed (k-threshold)? What is it? Is "fewer than five" (llms-full) the general rule or demographics-only?
6. The employee chat: does the AI conversation send text to Anthropic at submission time? Is the chat session tied to the authenticated user while it is in progress? Is the conversation stored, or only a summary? Are zero-data-retention terms in place with Anthropic?
7. How are timestamps handled (exact or bucketed)? Are team name and seniority stored on the submission row?
8. Can we say "contractually prohibited from trying to identify employees" (ToS 3) on the public site?
9. Sensitive-submission escalation: what exactly is passed to HR, and who at RITON (if anyone) can read submission text?
10. Cookie policy update for `__cf_bm`, `__dpl` and the `/__l5e/events` autocapture script?
11. Can the company number (17215737) appear in the footer? (Recommended.) Do you want the registered office shown?

**Offer / commercial**
12. Confirm the opening offer ends exactly at the "January 2027 publicity launch". Which date? What replaces the banner after launch?
13. Are paid subscriptions open now (checkout live)? Is there a payment processor today?
14. Should /pilot be renamed (e.g. /opening-offer) with a redirect? Should "What you get in 90 days" remain?
15. Call length: 20 or 30 minutes?
16. Is the live demo coming back? When? Should the redesign rely on the video, screenshots, or an interactive sandbox?
17. Is there **any** customer, design partner, pilot result, testimonial or logo we may use? (None exist on the site.)
18. Health score: is it 1–100 or /10?
19. Is phone number mandatory on the contact form by choice? (It is friction.)

**Evidence**
20. Provide exact URLs for the three stats (Workable/SHRM, Gallup 18%, and the HBR "60%", which could not be found).
21. Basis for "20–40% weekly submission rates" and "live within 48 hours".
22. Advisors: are there any advisors to list? Fix "decades of combined experience" in the /advisors meta?
23. Brand: are system fonts deliberate, or is there a brand typeface? Is the gold accent (#D4A84B) an official brand colour?

---

## D. NEVER SAY

- **"100% anonymous", "completely untraceable", "impossible to identify", "no one can ever know who you are", "nothing you say can be traced back to you".** The last appears in the product chat (V), but small-team inference is acknowledged by RITON's own blog, and metadata (team, seniority, timestamp) is stored.
- **"We never know who you are" / "we don't store anything about you".** Work email, team and seniority are stored (F, DPA A2).
- **"No raw submissions" / "your words are never stored".** Content is stored for 12 months and sent to Anthropic.
- **"Your data never leaves the UK/EU".** The AI analysis transfer goes to Anthropic in the USA.
- **"No teams visible".** Findings reference teams.
- **"ICO registered", "ICO approved", "ICO certified", "ISO 27001", "SOC 2", "Cyber Essentials", "penetration tested", "bank-grade security".** None are documented.
- **"GDPR certified".** There is no such certification. "UK GDPR Article 28 DPA" is fine.
- **"Free trial", "£500 pilot", "90-day pilot", "fully credited", "N slots left", countdown timers, "only X spots remaining".** All are retired or unverified.
- **"Trusted by X companies", logos, testimonials, case studies, ratings.** None exist yet.
- **Any of the three stats without a working source link; "60% … (HBR)" at all until a source is supplied.**
- **"Hosted in the EU"** alone (B2).
- **"Replaces HR", "diagnoses", "detects distress in individuals", "mental-health support".** The Wellbeing policy forbids this framing.
- **Presenting performance reviews, notes, coaching or demographic insights as product features** (B7).
- **"AI decides" / "automated actions".** Findings are recommendations reviewed by humans (ToS 8, Privacy §5).
- **"Real employee quotes".** The hero's floating snippets ("Salary review overdue" etc.) are illustrative and must be labelled or styled so they cannot be read as customer data.
- **Invented roadmap dates.**

---

## E. Canonical data flow (plain English, per /legal and /faq as of 17 Dec 2026)

> Keep these distinctions. "Anonymous" in RITON's legal text means **the employee's identity is kept in a separate place from what they write, and is never sent to the AI or shown to the employer next to their words.** It does **not** mean RITON holds no data about employees.

**1. Who is who**
- The **customer company is the data controller** for employee data.
- **NexusKCG Ltd (RITON) is the processor** for employee data, and controller only for company-admin account data.
- Employees have no contract with RITON. Their employer must tell them RITON is in use, and RITON provides a template for that.
- Lawful basis: the employer's legitimate interests.

**2. Signing in (authentication)**
- An employee joins via an invite link and signs in with their **work email** (plus password, per the live auth page).
- Stored about each employee account: **work email, team assignment / team name, role seniority level** (F: "your work email (to authenticate your account) and your team and role level (to help the AI find patterns)").
- **Not** stored linked to submissions: their name. Account data is kept for the subscription plus 30 days, or 30 days after the account is deleted.

**3. Submitting**
- The employee writes a submission. In the current product this is a conversational chat with AI follow-up questions (seen in the video).
- Stored per submission:
  - **submission content (text)**
  - **team name**
  - **seniority level**
  - **timestamp**
  - **mood rating**
  - **category tag**
- How identity is kept apart: submission content and identity sit in **separate database tables with no direct foreign key relationship** (DPA Sch.1 §1.2).
- RITON states there is no join, log or audit trail linking the two, and that RITON's team cannot link them (F, Privacy).
- Consequence RITON states: individual submissions **cannot be retrieved or deleted** on request, "an architectural feature" (Privacy §5).

**4. Processing (weekly analysis)**
- A database function (`get_submissions_for_analysis`) returns content **without user IDs**.
- Anonymous submission text, category tags, mood ratings and **aggregate team/tier metadata** go to **Anthropic PBC (USA)** via API over HTTPS/TLS 1.2+.
- No names or emails are included in that transfer.
- Transfer safeguards: EU SCCs + UK Addendum (IDTA), plus a Transfer Risk Assessment available on request.
- RITON states Anthropic retains nothing after the API call.
- The AI is instructed not to reproduce phrasing and to raise the abstraction of anything that could narrow attribution.
- Analysis needs a **minimum of 3 submissions** to run, and a single unique submission does not become a finding on its own.
- **No numeric minimum group size for team or seniority cuts is documented on the main site** (see B6).

**5. What the organisation sees**
- Authorised managers and HR leads see **analysis outputs only**:
  - weekly prioritised findings (title, root cause, 3-step plan with owner role, timeline and success metric, urgency)
  - a health score
  - an executive summary
  - a count of how many signals contributed to each finding (seen in the video)
- They do **not** see individual submissions.
- Findings may reference **teams, seniority layers and categories** (by design: "cross-dimension analysis").
- Admins can add weekly context that feeds the analysis.
- **Exception (Wellbeing policy):** if a submission indicates a serious and immediate risk to life, RITON "will use reasonable endeavours" to notify the company's designated HR contact. RITON states it cannot identify the individual.

**6. What employees see**
- An **outcomes feed**: changes the company made in response, without who raised them.
- Managers can save an "employee-facing summary" (seen in the video).

**7. Storage and security**
- **Supabase, UK and EU data centres** (Supabase Inc. is a US company).
- AES-256 at rest, TLS 1.2+ in transit.
- Row-level security and role-based access (company_admin / manager / employee).
- MFA *available* for admins.
- Audit logging of admin database access.
- Breach notice to the customer within 48 hours. The customer notifies the ICO within 72 hours.

**8. Sub-processors (DPA Sch.3)**

| Sub-processor | Role | Status |
|---|---|---|
| Supabase Inc. | Database, storage, authentication; EU/UK data centres | Live |
| Anthropic PBC (USA) | AI analysis | Live |
| Stripe Inc. | Payments | Future, Phase 3 |
| Audio transcription provider | To be confirmed | Future, Phase 2 |

Changes to sub-processors come with 30 days' notice to the customer and a right to object.

**9. Retention (DPA Sch.2)**

| Data | Kept for |
|---|---|
| Submission content and metadata | 12 months, then auto-deleted |
| Analysis outputs and outcomes feed | Subscription + 30 days |
| Employee and admin account data | Subscription + 30 days (employee: or 30 days after account deletion, whichever is sooner) |
| Billing records | 7 years |
| Backups | ≤30 days rolling |
| On termination | Export available for 10 business days; deletion within 30 days |

**10. Future phases (not live per DPA; label "planned" if ever mentioned)**
- Voice notes (audio deleted after transcription)
- Personal-context flags
- Employee improvability reports (may include individual-level analysis)
- Performance reviews
- Wellbeing aggregate flagging to HR

**11. Regulatory status**
- UK GDPR Art. 28 DPA, accepted at signup.
- **ICO registration: placeholder on live page; not found on the ICO register on 17 Dec 2026.**
- No security certifications claimed.

**Suggested honest one-liner** (for designers to size around, not final copy): *"Your identity and your words are stored apart. Your employer only ever sees patterns, never your submission."* This is true per F and DPA, and avoids claiming the impossible.
