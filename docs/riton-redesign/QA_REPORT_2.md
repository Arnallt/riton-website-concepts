# QA report 2: claims, security, SEO, performance, code

Reviewer: QA 2 (review only, no files under `riton/` edited). Date: 17 Dec 2026.
Scope: `site/riton/`, served at http://127.0.0.1:8790/riton/. All six pages, the `/pilot/` and `/demo/` redirects, 404.html, robots.txt, sitemap.xml, _redirects, _template.html, assets.

**How it was checked**
- Every page was rendered in Playwright (Chromium 1248) with all `<details>` opened. I dumped the visible text, SVG `<title>`/`<desc>`/`<text>`, meta tags, JSON-LD, headings, links, ids, network requests and console errors, then read the text line by line against CONTENT_AND_CLAIMS A/D/E and the PROJECT_BRIEF banned list.
- I grepped every page for section D phrases, the banned marketing phrases, "survey", "ICO", "pilot", "£500", "certified" and "anonym*".
- I checked each FAQPage JSON-LD answer against the visible text programmatically. All 16 match.
- I ran a tag-balance and nesting check (Python html.parser) on all 9 HTML files, checked for duplicate ids and every `#fragment` target, and diffed the shared header and footer of each page against `_template.html`.
- Playwright also measured bytes, and FCP/LCP/CLS under throttling (150 ms RTT, ~1.6 Mbps, 4x CPU).
- I tested the edge cases in `site.js` (headcount input, back/forward, zoom, dialog).

**Skills**
- Invoked and applied: `seo-audit`, `karpathy-guidelines:karpathy-guidelines`.
- `security-review` was invoked but failed to load, because it needs `git diff origin/HEAD` and this folder is not a git repo. I applied its checklist by hand: secrets, injection sinks, external origins, link safety, headers.
- `code-review` was only read, from the plugin file `code-review/commands/code-review.md`. It is a PR and multi-agent workflow. I applied its "high signal only" bar by hand.

**Totals: 2 blockers, 11 should-fix, 14 nits.**

---

## 1. Claims

Passed:
- Every price, both annual figures and VAT wording match A2: £399/£799/£1,599; £239.40/£479.40/£959.40; £3,990/£7,990/£15,990; £2,394/£4,794/£9,594.
- These also match A2–A4/A6/E: offer terms and end date, the retired pilot, retention, roles, DPA, encryption, breach timings, sub-processors, wellbeing numbers, company details and CTA URLs.
- None of these appear: ICO, certifications, "100%/untraceable/impossible", "free trial" offered, "£500", "90 days", scarcity, testimonials or stats.
- RITON is never called a survey.
- Every example map and finding carries "Illustrative example".
- No banned marketing phrase appears.

### BLOCKER C1 · trust/index.html:223 · the H2 understates what goes to AI analysis
The page's own copy (lines 230-250) and E4 say that category, mood rating, team and seniority go with the text. DESIGN_SYSTEM §9.5 says: "Wherever no names or emails go to analysis, also say that team and seniority go with the text."
- Current: `<h2 id="separation-title">Two tables, no direct link, and only the words travel.</h2>`
- Replace: `<h2 id="separation-title">Two tables, no direct link, and no names sent for analysis.</h2>`

### SHOULD-FIX C2 · faq/index.html:269 (visible) and :92 (JSON-LD) · team and seniority are missing from the "where is data processed" answer
Same §9.5 rule. Apply it in both places, or the FAQPage stops matching the visible text.
- Current: `which receives submission text without names, emails or user IDs. That transfer`
- Replace: `which receives submission text without names, emails or user IDs. Team and seniority details go with the text. That transfer`

### SHOULD-FIX C3 · pricing/index.html:300 · drops the ToS 5.4 condition
ToS 5.4 says "When paid subscriptions open, customers pay at checkout". B20 and C13 say it is unconfirmed whether checkout is live.
- Current: `<p>At checkout, in advance. January 2027 is the publicity launch, not a delayed first payment date.</p>`
- Replace: `<p>At checkout, in advance, once paid subscriptions open. January 2027 is the publicity launch, not a delayed first payment date.</p>`
- The FAQPage on /faq/ does not contain this answer, so no JSON-LD change is needed.

### SHOULD-FIX C4 · index.html:453 · cancellation reads as "any time" with no minimum
ToS 10.1 starts "After the minimum commitment". Pricing already words this correctly.
- Current: `Monthly plans have a 3-month minimum, then roll monthly. You can cancel any time before the next renewal date.`
- Replace: `Monthly plans have a 3-month minimum, then roll monthly. After your minimum commitment, you can cancel any time before the next renewal date.`

### SHOULD-FIX C5 · how-it-works/index.html:279 · "several people" implies a threshold of distinct people
A says only "A single unique submission does not become a finding on its own". B6 says no group-size number is confirmed.
- Current: `A finding is a pattern several people have raised, not one person’s account.`
- Replace: `A finding is a pattern raised across submissions, not one person’s account.`

### SHOULD-FIX C6 · trust/index.html, "Who else processes my words, and where?" answer · B19/C6 (the live chat) is unaddressed
The copy describes only the weekly analysis transfer. B19 (rated High) says the employee chats with an AI in real time. That implies text reaches an LLM at submission time, and whether it is tied to the session or user is undocumented. Mark it as TBC in the house style; don't stay silent.
- Current: `RITON states nothing is retained by Anthropic after the analysis call.</p>`
- Replace: `RITON states nothing is retained by Anthropic after the analysis call. <span class="tbc">[TBC: how the live chat’s follow-up questions are processed]</span></p>`
- Also add `[TBC` to the RITON questions list: it is already covered by C6 in CONTENT_AND_CLAIMS.

### NIT C7 · index.html:372 and trust/index.html:209 · the causal "That’s why" is RITON's inference, not a sourced statement
- Current: `That’s why a single submission doesn’t become a finding on its own, and the AI is told to generalise anything identifying.`
- Replace: `A single submission doesn’t become a finding on its own, and the AI is told to generalise anything identifying.`

### NIT C8 · how-it-works/index.html, station 6 "RITON STORES" · not in A/E
Storage of "each action and its owner" is inferred.
- Current: `Each action and its owner, with the analysis outputs.`
- Replace: `The routed plans, with the analysis outputs.`
- This is lower risk, but still inferred. Alternatively use `Nothing new.`

### NIT C9 · every footer (`_template.html:157`) and index.html "SURVEYED BY" · "Surveyed" next to the brand
This is the map metaphor, not a description of RITON as a survey. But the site positions RITON against surveys, so a skim-reader can conflate them.
- Current: `Surveyed and published by NexusKCG Ltd,`
- Replace: `Drawn and published by NexusKCG Ltd,` (in the template and all 7 pages).

### NIT C10 · index.html:9 · the meta description omits the VAT qualifier and is 181 characters
- Current: `content="RITON gives your people an anonymous channel, finds the patterns in what they say, and turns them into prioritised weekly findings, each with a plan and an owner. From £399 a month."`
- Replace: `content="RITON gives your people an anonymous channel and turns what they say into prioritised weekly findings, each with a plan and an owner. From £399 a month, excl. VAT."` (163 characters)

---

## 2. Security

Passed:
- **Secrets:** none. I grepped for key, secret, token, password and AKIA patterns across all HTML, JS and txt.
- **External origins loaded at runtime (every page):** `https://fonts.googleapis.com` (CSS) and `https://fonts.gstatic.com` (woff2). Nothing else; there are no analytics.
- **Link-only origins:** `app.riton.co.uk`, `calendly.com`, `riton.co.uk/legal`, `riton.co.uk/knowledge`, `find-and-update.company-information.service.gov.uk`.
- **target=_blank:** none on the site, so no `rel=noopener` is needed.
- **Inline event handlers:** none.
- **Inline scripts:** only `application/ld+json` (home and FAQ). It is not executed and not affected by CSP.
- **innerHTML:** one sink, `site.js:59` (`out.innerHTML = describe(...)`). Its inputs are the `PLANS` constants and numbers from `Math.floor(Number(input))`, and no user string reaches it, so it is safe.
- **mailto/tel:** `mailto:hello@riton.co.uk`, `mailto:hello@riton.co.uk?subject=RITON%20Enterprise`, `tel:116123`, `tel:111` and `tel:999` are correct.
- **Inline styles that CSP must allow:**
  - `<style>` blocks in 404.html, pilot/ and demo/
  - `style="--x:N"` attributes in index.html and pricing/
  - So `style-src` needs `'unsafe-inline'`. That is low risk for styles; the alternative is hashes plus `'unsafe-hashes'`.

### NIT S1 · trust/index.html:375 · the SHOUT link opens an empty SMS
The instruction is to text the word SHOUT.
- Current: `<a href="sms:85258">85258</a>`
- Replace: `<a href="sms:85258?&amp;body=SHOUT">85258</a>`
- The `?&body=` form works on both iOS and Android.

### SHOULD-FIX S2 · there is no `_headers` file, so security headers are missing
Proposed `site/riton/_headers` (Netlify / Cloudflare Pages syntax). The CSP matches the origins actually used above.

```
/*
  Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self'; connect-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'; frame-ancestors 'none'; upgrade-insecure-requests
  Referrer-Policy: strict-origin-when-cross-origin
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Permissions-Policy: accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=(), browsing-topics=()
  Cross-Origin-Opener-Policy: same-origin
  Strict-Transport-Security: max-age=31536000
  # PRE-LAUNCH ONLY: remove at launch together with the noindex meta (DESIGN_SYSTEM launch checklist)
  X-Robots-Tag: noindex

/assets/*
  Cache-Control: public, max-age=86400, stale-while-revalidate=604800

/*.html
  Cache-Control: public, max-age=0, must-revalidate
```

Notes:
- `connect-src 'self'` leaves room for Cloudflare's same-origin `/cdn-cgi/` scripts. If the host injects third-party beacons, for example Cloudflare Web Analytics on `static.cloudflareinsights.com`, add that origin explicitly, and update the Cookie Policy (B21).
- Add `includeSubDomains` to HSTS only once `app.riton.co.uk` and every other subdomain are confirmed HTTPS-only.
- The asset cache is kept short because `site.css` and `site.js` are not fingerprinted.

---

## 3. SEO

Per page (title length, description length; all have one H1, a self-canonical at `https://riton.co.uk/<path>`, OG and Twitter tags, a 1200×630 og:image, `en-GB` and `noindex`):

| Page | Title (chars) | Description (chars) | Canonical | JSON-LD |
|---|---|---|---|---|
| / | 67 | 181 | https://riton.co.uk/ ✓ | Organization: parses, fields match A1 |
| /how-it-works/ | 20 | 179 | ✓ | none |
| /pricing/ | 33 | 179 | ✓ | none |
| /trust/ | 25 | 160 | ✓ | none |
| /faq/ | 44 | 179 | ✓ | FAQPage: parses, 16/16 Q&A match the visible text |
| /contact/ | 43 | 153 | ✓ | none |
| /404.html | 35 | 113 | https://riton.co.uk/404.html ✗ (see N5) | none |
| /pilot/, /demo/ | meta refresh, plus canonical to the target | | ✓ | none |

Also passed:
- Heading order has no skipped levels.
- Every internal link and fragment target resolves (`trust/#wellbeing`, `#privacy`, and the rest).
- Every content page is reachable from the header, the index dialog and the footer, so there are no orphans.
- The sitemap lists exactly the 6 canonical pages and excludes the redirects and the 404.
- robots.txt is `Disallow: /`, with the Sitemap line commented out, consistent with the pre-launch plan.

### BLOCKER E1 · every page footer, trust/index.html, pricing/index.html · /legal and /knowledge disappear at launch
- The launch checklist says "Deploy `site/riton/` as the web root".
- Every page links to `https://riton.co.uk/legal#privacy|terms|dpa|cookies|wellbeing` and `https://riton.co.uk/knowledge`.
- The trust page sends readers to the Privacy policy, DPA and Wellbeing policy. Pricing says "Full terms: Terms, clause 5".
- `site/riton/` contains no `legal/` or `knowledge/`, and `_redirects` has no rule for them.
- At cut-over, every legal link returns 404. Customers are told they accept those Terms and that DPA at signup.

Fix: before the DNS switch, port `/legal` (with its anchors `#privacy #terms #dpa #cookies #wellbeing`) and `/knowledge` into `site/riton/`, or proxy them from the old host. Add this to the DESIGN_SYSTEM.md §10 launch checklist, after the "Deploy `site/riton/`" item:
- Add: `- [ ] Before DNS cut-over, /legal (anchors #privacy #terms #dpa #cookies #wellbeing) and /knowledge must resolve on the new host: port them into site/riton/ or proxy them (e.g. \`/legal  https://<old-host>/legal  200\` in _redirects). Every footer, the trust sheet and pricing link to them.`

### SHOULD-FIX E2 · _redirects · shadowing and missing live URLs
- The file's own comment says Netlify serves an existing file before a plain 301. `pilot/index.html` and `demo/index.html` exist, so `/pilot/` and `/demo/` return a 200 meta-refresh, not the 301. Force them.
- The live `/advisors` page is also not covered.
- Current:
  ```
  /pilot/   /pricing/   301
  /demo/    /contact/   301
  ```
- Replace:
  ```
  /pilot/   /pricing/   301!
  /demo/    /contact/   301!
  /advisors   /contact/   301
  /advisors/  /contact/   301
  ```
- `!` is Netlify-only syntax. On Cloudflare Pages, check after deploy that `/pilot/` returns a 301.

### SHOULD-FIX E3 · DESIGN_SYSTEM.md:212 · the launch checklist contradicts the redirect pages
pilot/ and demo/ say "Keep noindex after launch", but the checklist says remove it from every page.
- Current: ``- [ ] Remove `<meta name="robots" content="noindex">` from **every** page (search for `LAUNCH:` and `noindex`).``
- Replace: ``- [ ] Remove `<meta name="robots" content="noindex">` from every page marked `LAUNCH:` (the six sheets and 404.html). Keep it on `pilot/` and `demo/`. Remove the `X-Robots-Tag` line from `_headers`.``

### NIT E4 · index.html:8 · title is 67 characters and will be truncated
- Current: `<title>RITON: anonymous employee intelligence for growing UK organisations</title>`
- Replace: `<title>RITON: anonymous employee intelligence for UK organisations</title>` (59)

### NIT E5 · 404.html:10 and :15 · a 404 should not declare a canonical
- Delete `<link rel="canonical" href="https://riton.co.uk/404.html">`.
- Delete `<meta property="og:url" content="https://riton.co.uk/404.html">`.

### NIT E6 · index.html:16 and :23 · og:title and twitter:title lack the "·" separator used everywhere else
- Current: `content="Most of your organisation is unmapped. RITON"`
- Replace: `content="Most of your organisation is unmapped · RITON"`

### NIT E7 · descriptions over 160 characters on /how-it-works/ (179), /pricing/ (179) and /faq/ (179)
They will be truncated in results. Trim when convenient.

### NIT E8 · DESIGN_SYSTEM.md:208 · rule conflict
The rule says "no JSON-LD except on home", but /faq/ carries FAQPage (correct and matching).
- Current: `   - no JSON-LD except on home`
- Replace: `   - no JSON-LD except Organization on home and FAQPage on /faq/`

Also note:
- The FAQPage text includes `[TBC: minimum group size …]`. The `[TBC` launch grep will catch it.
- Google now shows FAQ rich results only for authoritative gov and health sites, so expect no rich snippet.

### NIT E9 · llms.txt
The live `/llms.txt` and `/llms-full.txt` state the wrong 10% offer (B8). After cut-over they vanish, which is better than stale. Consider shipping a corrected `llms.txt` at launch.

---

## 4. Performance

Bytes per page, uncompressed, from Playwright:

| Page | HTML | CSS | JS | Fonts | Images | Total |
|---|---|---|---|---|---|---|
| / | 81.9 KB | 43.5 KB | 7.6 KB | 221 KB | 40.8 KB | **395 KB** |
| /how-it-works/ | 46.9 | 46.0 | 7.6 | 221 | 40.8 | 362 KB |
| /pricing/ | 39.3 | 44.2 | 7.6 | 221 | 40.8 | 353 KB |
| /trust/ | 45.0 | 47.8 | 7.6 | 221 | 40.8 | 362 KB |
| /faq/ | 35.3 | 43.5 | 7.6 | 90.7 | 40.8 | 218 KB |
| /contact/ | 13.8 | 43.5 | 7.6 | 221 | 40.8 | 327 KB |

Throttled metrics (150 ms RTT, ~1.6 Mbps, 4x CPU):

| Page | LCP 1440 | LCP 390 | CLS (max) |
|---|---|---|---|
| / | 2.80 s | 2.36 s | 0.064 |
| /how-it-works/ | 1.82 s | 1.84 s | 0.063 |
| /pricing/ | 1.91 s | 1.86 s | 0.004 |
| /trust/ | 1.98 s | 1.90 s | 0.004 |
| /faq/ | 1.46 s | 1.43 s | 0.004 |
| /contact/ | 1.71 s | 1.47 s | 0.041 |

- The LCP element is the H1 or `.lede` text.
- Unthrottled locally, FCP is 0.43–0.69 s.
- No console errors on any page. The 404 page's `/assets/` 404s are only local, because the site is served under `/riton/`. They resolve at the web root.
- Fonts use one provider (Google), `display=swap`, and preconnect to both origins (gstatic with `crossorigin`).
- Render-blocking resources:
  - the Google Fonts CSS (1.2 KB)
  - `site.css` (42 KB)
  - one page CSS on how-it-works, pricing and trust (0.7–4.3 KB)
- JS is a single deferred 7.6 KB file.
- og-image is 1200×630 at 152 KB: fine.

### SHOULD-FIX P1 · fonts · the Source Serif 4 request ships the full optical-size axis (130 KB) for italic notes only
I measured it: dropping `opsz` gives a 51.6 KB file, saving about 78 KB per page. Apply this in `_template.html` and all 7 pages.
- Current: `family=Source+Serif+4:ital,opsz,wght@1,8..60,400;1,8..60,500&display=swap`
- Replace: `family=Source+Serif+4:ital,wght@1,400;1,500&display=swap`
- Optical sizing is subtle at 15–26 px. Confirm it visually.
- Narrowing Archivo `wdth` to the 75–125 actually used saves nothing (both are 90 KB), so leave it.

### SHOULD-FIX P2 · assets/logo-steel.png (1722×378, 40.8 KB) and logo-linen.png (1722×376, 40.4 KB) · displayed at 104–128 px wide
- Re-export both at 384 px wide (3x). That should be about 4–6 KB each, saving about 35 KB above the fold on every page.
- Update `width`/`height` to `384`/`84` in `_template.html` and every page. Current: `width="1722" height="378"`.
- logo-linen's real height is 376, not 378.

---

## 5. Code

Passed:
- **Shared-block drift:** none. The defs, banner, header, locator, dialog and colophon of all 7 pages match `_template.html` exactly after `{{ROOT}}` substitution. The only differences are the expected sheet number and name, plus page CSS links. Home has a slightly different `{{ROOT}}` explanatory comment: harmless.
- **HTML validity:** no unclosed or stray tags, no block-in-phrasing, no nested interactive elements, no orphan `<li>`, no duplicate ids. Every `href="#…"` target exists.
- **JS:** no console or page errors on any page.
  - Pricing edge cases are all correct: 1, 49 and 49.9 give Starter; 50 gives Growth; 499 gives Scale; 500, `1e3` and 100000 give Enterprise; 0 and empty show the prompt.
  - Zoom buttons disable at both ends.
  - The dialog opens and closes on Escape.

### SHOULD-FIX K1 · assets/site.js:64 · the pricing locator ignores restored form state
Reproduced: choose Annual, enter 120, go to /faq/, press Back. The headcount is restored to 120 and Annual is still checked, but the table shows monthly prices (`data-billing="monthly"`) and the output shows the empty prompt. Fix: sync once on init.
- Current: `    if (input) input.addEventListener('input', render);`
- Replace:
  ```js
      if (input) input.addEventListener('input', render);
      // Browsers restore form values on Back/Forward; sync the table and readout to them.
      const r0 = $('input[name="billing"]:checked', root);
      if (table && r0) table.dataset.billing = r0.value;
      render();
  ```

### NIT K2 · index.html:415 and pricing/index.html:134 · the locator input does nothing without JS
This contradicts the "works without it" header comment. The tables still carry all prices, so this is low impact.
- Option: add `hidden` to `<div class="locate">` and un-hide it in the `[data-pricing]` block (`$('.locate', root)?.removeAttribute('hidden')`).

### NIT K3 · site.js:96-98 · contours are pre-hidden before they intersect
`prep()` sets `strokeDashoffset = 1` on every `[data-draw]`/`[data-route]` path at load. Paths never scrolled into view stay invisible, for example when printing or in full-page screenshots. Acceptable, but consider a `@media print` reset (`path { stroke-dashoffset: 0 !important; }`).

### NIT K4 · dead CSS selectors · no class usage in any page or in site.js
- `.prose` and `.prose p, .prose li` (site.css:108-109)
- `.hint` (site.css:399)
- `.st-who` (site.css:574)

Delete them, or keep them if they are reserved in DESIGN_SYSTEM §5.

---

## Not checked
- Contrast and keyboard order: covered by QA 1.
- Real HTTP status codes from the production host: the local server ignores `_redirects`.
- Compressed (gzip/brotli) transfer sizes.
- The content of the live /legal and /knowledge pages.
