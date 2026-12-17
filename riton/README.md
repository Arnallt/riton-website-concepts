# RITON website, the "Terra Cognita" direction

This is the production candidate for riton.co.uk. It was chosen by a blind jury from six independent concepts. The full process is in `docs/riton-redesign/`.

## Run it
There is no build step: it is plain HTML, CSS and JS with relative links.
```
cd site
python -m http.server 8790
# open http://127.0.0.1:8790/riton/
```
It works at any sub-path, including GitHub Pages under `/riton/`, except `404.html`. That page uses root-absolute links because hosts serve it at any depth.

## Pages
| Path | Sheet | Purpose |
|---|---|---|
| `/` | 00 Home | The problem ("Most of your organisation is unmapped"), the loop, who sees what, the "Change the scale" map, pricing with a headcount locator, company facts, FAQ |
| `/how-it-works/` | 01 | The route station by station, what each party sees, a full illustrative finding, and why one submission is never a finding |
| `/pricing/` | 02 | Scale-bar pricing, headcount locator, monthly/annual prices, the 40% opening offer and what happens after it, comparison table |
| `/trust/` | 03 | The legend: what is stored, separated, sent to analysis and shown; hosting; roles and DPA; honest limits; the wellbeing exception (`#wellbeing`) |
| `/faq/` | 04 | Questions from leaders and from employees, with FAQPage JSON-LD |
| `/contact/` | 05 | Book a call (Calendly), email, sign up. There is deliberately no form, because there is no backend |
| `/pilot/`, `/demo/` | — | Redirects to /pricing/ and /contact/. They keep the live URLs and stay noindex |

## Files
- `assets/site.css`: the whole design system as tokens and components. `assets/pages/*.css` holds small page-specific additions.
- `assets/site.js`: about 8 KB of vanilla JS that only enhances the page. Every page is complete without it. It handles:
  - the "you are here" marker and the mobile index dialog
  - the pricing locator (`RITON.locate/describe/money`)
  - the scale map
  - line draw-in, which is skipped under reduced motion
- `_template.html`: the shared head, header and footer. Any new page copies it verbatim.
- `_redirects` and `_headers`: Netlify / Cloudflare Pages config for 301s, the CSP and security headers. GitHub Pages ignores them.
- `robots.txt` and `sitemap.xml`: before launch, robots disallows everything and every page is `noindex`.

## Before launch (full list in `docs/riton-redesign/DESIGN_SYSTEM.md` §10)
1. Remove noindex from the six sheets and 404, remove `X-Robots-Tag` from `_headers`, open `robots.txt` and add the sitemap line.
2. Make `/legal` and `/knowledge` resolve on the new host by porting them in or proxying them. Every footer links to them.
3. Resolve the `[TBC]` placeholders: the minimum group size, and how the live chat is processed. Find them with `grep -rn "\[TBC" riton/`.
4. After the January 2027 launch, remove the opening-offer banner, the hero line, the callout and the FAQ entry.
5. Decide on ICO registration. The site makes no ICO claim; the live privacy policy still shows a placeholder.

## Content rules
Every fact comes from `docs/riton-redesign/CONTENT_AND_CLAIMS.md`. Read section D, "NEVER SAY", before you edit any copy. Example findings and maps are labelled "Illustrative example".
