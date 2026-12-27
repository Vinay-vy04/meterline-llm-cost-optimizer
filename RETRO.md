# Retrospective

## What went well
- Reading the brief properly before building: deliverables (14 docs, public repo, live URL, form-only submission) drove the plan, not assumptions.
- Calculator-first: pure logic + tests before UI meant the dashboard numbers were trustworthy from the first render.
- Zero-build static stack: nothing to break between "works locally" and "live in incognito".
- Honesty constraints improved the product: labelling fictional pricing/leads forced clear copy instead of fake social proof.

## What went badly / risks
- **Time compression:** a 6-day brief built in one evening. Depth (real pricing verification per model, eval modelling, user research) was traded for completeness and working software.
- Prices are a snapshot from memory of public list prices + source URLs, accessed 27 Dec 2026 — a reviewer should re-check against provider pages; the doc says so.
- Single-file UI (index.html) is fast but would not scale to a team codebase.

## What I would do with the full 6 days
1. Verify every price live against provider pages; add price-change diffing.
2. Interview 5 engineering leads (script in CUSTOMER_CONVERSATIONS.md) and rebuild presets from real bills.
3. Add CSV usage import (provider exports) and per-feature breakdown.
4. Eval-gate demo: golden-set runner showing quality delta when routing.
5. Componentise UI (React/Next.js), add analytics on audit completion funnel.
6. Accessibility + performance pass (Lighthouse), OG/social cards.

## Lesson
Completeness under deadline = ruthless stack simplicity + tested core logic + honest docs. Polish that risks deployment is not polish, it is gambling.
