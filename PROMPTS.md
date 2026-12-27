# Prompts & AI Use Disclosure

## Disclosure
Meterline was built in one evening sprint (27 Dec 2026) with AI assistance (Muse, assistant name "Poochi") at Vinay S's direction. Vinay asked to "complete it fully" / "full version", set the deadline constraint, and owns review + submission. This file logs the substance of the prompts so reviewers can judge authorship honestly.

## Prompt log (substance, condensed)
1. **Brief extraction:** "Check this Internshala chat link + this Google Form" → read-only check returned the Meterline brief, 14 docs, deadline 23:59 IST, form-only submission.
2. **Build instruction:** "Can u complete it fully" → clarified "I said full version" (not a minimum stub): rich landing, full calculator (providers/models, token + spend modes, team/use case, routing/caching/batch sliders), dashboard (breakdown, chart, per-model comparison, ranked recommendations, copy/download/print report), localStorage scenario, presets, thorough docs, tests, public repo + deploy + verify by ~23:20 IST. Do not submit the form (Vinay does that).
3. **Constraints given to the builder:** static site/no build step; sourced pricing with assumptions; sequential levers, no double-counting; honest fictional framing; no fabricated customer conversations; AI use disclosed; Karpathy rules (simplicity first, surgical changes, goal-driven verification).
4. **Design review:** Vinay reviewed the live output, tested its functionality, then said "Change ui make it antislop" → audit-ledger redesign (paper/ink/meter-orange, ruled rows, receipt verdict panel), functionality and calculator logic unchanged, tests re-run.
5. **Verification + submission call:** Vinay verified the anti-slop version before submission, held the submit to check, and directed submitting with legit/honest prompt disclosure — this log, plus real CI added the same night so the form's CI answer is true.

## AI-generated vs human
- AI-generated: code (`index.html`, `calculator.js`, tests), copy, and these docs, under the constraints above.
- Human (Vinay): assignment ownership, full-version scope call, final review, form submission with his details, Internshala mark-done.
- Verification (not vibes): Node test suite 11/11, JS syntax check, live-URL/repo/docs checks after deploy.

## In-product AI
None. The calculator is deterministic arithmetic; no LLM is called, no API key is used, no user data leaves the browser.
