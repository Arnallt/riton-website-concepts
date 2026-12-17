# Task ledger

Status values: todo · running · done · blocked. Updated by the orchestrator only.

| Phase | Task | Owner | Status | Output |
|---|---|---|---|---|
| 1 | Reconnaissance, claims register, competitors | research agent | done | RESEARCH.md, CONTENT_AND_CLAIMS.md |
| 2 | Random seed and assignments | orchestrator | done | RANDOM_SEED.md, assignments.json |
| 2 | Workspaces and shared brief | orchestrator | done | concepts/concept-01..06/, PROJECT_BRIEF.md, brand/ |
| 3 | Concept 01 | concept agent 01 | done | concepts/concept-01/ |
| 3 | Concept 02 | concept agent 02 | done | concepts/concept-02/ |
| 3 | Concept 03 | concept agent 03 | done | concepts/concept-03/ |
| 3 | Concept 04 | concept agent 04 | done | concepts/concept-04/ |
| 3 | Concept 05 | concept agent 05 | done | concepts/concept-05/ |
| 3 | Concept 06 | concept agent 06 | done | concepts/concept-06/ |
| 4 | Jury: creative director | jury agent 1 | done | jury/creative.md |
| 4 | Jury: commercial strategist | jury agent 2 | done | jury/commercial.md |
| 4 | Jury: product, trust, engineering | jury agent 3 | done | jury/trust-eng.md |
| 4 | Selection | orchestrator | done | JURY.md, SELECTED_DIRECTION.md |
| 5 | Implementation | implementation lead + specialists | done | /riton/ site, DESIGN_SYSTEM.md |
| 6 | QA: functional, responsive, a11y | QA agent 1 | done | QA_REPORT.md |
| 6 | QA: code, security, SEO, performance | QA agent 2 | done | QA_REPORT.md |
| 7 | Handover | orchestrator | done | README in site, final report |

## Notes
- Isolation: concept agents may read only the shared docs, `brand/` and their own folder. They are told not to open `concepts/*` other than their own, or `v1..v13`.
- Branch `redesign` was created from `main`. Nothing gets committed or pushed without the owner's authorisation.
- Jury is blind. Concepts were copied to blind/A–F under a shuffled mapping stored in jury_key.json, which the jurors are told not to read. Standard screenshots are in jury/shots/.
- Orchestrator QA sweep (scratchpad qa.js): 8 pages × 5 sizes, all clean. Pricing hero lede spacing fixed in site.css (.sheet-intro h1 + .lede).
