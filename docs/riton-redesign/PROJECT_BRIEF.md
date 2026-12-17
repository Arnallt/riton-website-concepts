# RITON redesign: project brief (shared by every concept agent)

## The business in one paragraph
RITON is an anonymous employee-intelligence platform for growing UK organisations. Employees submit feedback continuously. Their identity is separated from what they submit, as the system's architecture describes. RITON analyses the submissions for organisation-wide patterns, prioritises the findings, turns them into recommended action plans, and routes each action to someone who can carry it out. Employees can then see that something changed. **The distinction to land:** RITON doesn't just collect feedback. It closes the gap between what employees know and what the organisation actually does about it.

## Audiences
- **Primary (buyer):** founders, CEOs, COOs, Chief People Officers, HR and People leaders at growing UK organisations that are too big to understand through informal conversations.
  - Their questions: What can't I see right now? What does RITON reveal? How does it lead to action? Why is it better than surveys? What does it cost? Can I trust it with employee data? How fast can we start?
- **Secondary (employee):** people whose organisation may use RITON, and sceptics of "another management feedback tool".
  - Their questions: Can my manager tell what I said? What is collected? What happens to my submission? Will it change anything? Is it actually anonymous?
- Serve both groups without confusing the main commercial journey.

## Sources of truth (read before designing)
- `docs/riton-redesign/RESEARCH.md`: the reconnaissance.
- `docs/riton-redesign/CONTENT_AND_CLAIMS.md`: the claims register. **Use only VERIFIED facts in copy.** Leave out anything listed as uncertain. If it is essential, show it as a clearly marked placeholder such as `[TBC: …]`.
- Brand assets in `docs/riton-redesign/brand/`:
  - Logos: `logo-steel.png`, `logo-linen.png`.
  - The pattern tile.
  - The product explainer video `how-it-works.mp4`.
  - An original illustrated cast, `geo-1..5.png` and `orbit-1..5.png`. These are optional; use them only if they serve your concept.
- `C:\Users\donny\Desktop\ritonsite\design-language.md`: the brand's design notes. They are context, not a template.

## Fixed constraints
- **The RITON logo (the R mark) must appear.**
  - The existing palette is a starting point. You may reinterpret or extend it, but justify the change.
  - Typography is free. Use web fonts from Google Fonts or Fontshare.
- **Stack:** plain HTML, CSS and JS with no build step, matching the existing repo.
  - Libraries are allowed from jsDelivr or unpkg with pinned versions (for example GSAP, three.js, Motion), but only if your concept needs them.
  - Keep total JS sensible: under roughly 300 KB compressed unless a library is central to the idea.
- **Scope:** one high-fidelity, working homepage prototype. All six concepts must cover comparable content:
  1. A first viewport that states what RITON is and who it is for.
  2. The problem: what leaders can't currently see, and why surveys, reviews and town halls miss it.
  3. RITON's proposition: closing the gap from knowing to acting.
  4. How it works, the full loop: submit → identity separated → pattern analysis → prioritised findings → action plans → routed to owners → employees see the change.
  5. Trust for employees: an accurate explanation of what is collected, what is separated and who sees what. No absolute claims beyond the claims register.
  6. Pricing and the opening offer: the real tiers and the 40% opening offer, with what happens after it (CONTENT_AND_CLAIMS A2–A4). The £500 pilot is retired, so do not sell it.
  7. A short FAQ or objections section.
  8. One clear final call to action, and a footer.
  - Navigation must work. In-page anchors are fine.
  - CTAs must point to real destinations from RESEARCH.md: the live sign-up, demo or booking URLs. Never a dead `#`.
- **Must have:**
  - Desktop and mobile layouts (390px wide must be excellent, not just "fits").
  - Keyboard-accessible and visible focus states.
  - `prefers-reduced-motion` support, and the page must still be good with motion off.
  - Semantic HTML and decent contrast.
  - `<meta name="robots" content="noindex">`.
  - No horizontal overflow.
- **Never:**
  - Invented testimonials, client logos, case studies, results, certifications or scarcity ("3 slots left").
  - Fake dashboards presented as real.
  - Stock photography.
  - Absolute anonymity promises that the legal text doesn't support.
  - Any example finding must be labelled **Illustrative example**.
- **Copy:** specific and direct. Banned:
  - "unlock", "empower", "revolutionise", "transform your organisation", "harness the power of AI", "seamless", "next-generation", "the future of…", "cutting-edge".
  - Not every headline has to be a slogan; some sections can be plainly informative.
  - Treat employees as people, not data points.

## Anti-slop standard (each needs an exceptional reason)
- Purple-to-pink or indigo SaaS gradients, random radial glows, blur orbs, glassmorphism everywhere.
- Three identical cards in a row, generic feature grids, floating dashboard mockups.
- Randomly italicised words, everything in big rounded rectangles, default component-library looks, emoji, decorative badges.
- Excess shadows, gratuitous cursor effects, scroll animations on every element, unnecessary 3D.
- Oversized headings with no type system, whitespace with no compositional purpose, a hero that could belong to 500 other SaaS companies.

## Tools available
- A static server is running at `http://127.0.0.1:8790/`, serving `C:\Users\donny\Desktop\ritonsite\site\`. Your page is at `http://127.0.0.1:8790/docs/riton-redesign/concepts/concept-NN/`.
- Screenshot and check script. Run it from the scratchpad folder so it finds Playwright:
  `cd C:\Users\donny\AppData\Local\Temp\claude\s\720908856371\scratchpad && node shoot.js <url> <absolute out dir> <prefix>`
  - It captures 1440×900 and 390×844: the first viewport, 6 scroll frames and a full page. It also prints overflowX and console errors.
  - Environment variables: `SIZES=1920x1080,360x800` to change sizes, `REDUCED=1` for reduced motion, `WAIT=ms`, `NOFULL=1` to skip the full page.
  - Use the Read tool on the .jpg files to look at them.
- WebGL in this headless browser is software-rendered (SwiftShader), so it is slow but works.
