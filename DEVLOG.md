# Devlog

## 27 Dec 2026 (assignment sprint, evening IST)
- ~22:25 — Read the Credex brief from Internshala chat + PDF: fictional startup "Meterline", LLM cost optimizer, 14 required docs, public repo + live URL, deadline 23:59 IST tonight.
- ~22:30 — Vinay directed the full version (not a minimum stub), scoped as: landing (hero/how/features/comparison/pricing/FAQ/lead form) + calculator (9 models, token & spend modes, presets, sliders) + dashboard (breakdown, bars, ranked recommendations, per-model comparison, copy/download/print report) + localStorage scenario.
- Chose static HTML/CSS/JS, zero build: fastest reliable path to a public, incognito-reachable deployment; calculator core separated as pure UMD module so Node tests run the shipped logic.
- Wrote `calculator.js` first (models, routing targets, sequential levers), then tests — 11/11 passing before UI wiring.
- Built `index.html`, then upgraded in a second pass: spend mode, presets, CSS bar chart, comparison table, report download/print, saved scenario.
- Wrote all 14 docs honestly: AI assistance disclosed (PROMPTS.md, BUILD_LOG.md), no fabricated customer conversations, fictional pricing labelled.
- Published public GitHub repo, deployed static site, verified live URL + repo + docs at root (see BUILD_LOG.md for timestamps/evidence).

## Decisions worth noting
- Sequential levers over independent percentages: prevents the classic "savings > 100%" audit lie.
- Spend mode added because most teams know their invoice, not their token split.
- Dark, dense, dashboard-like UI: the buyer is an engineering lead, not a consumer.

- 27 Dec 2026 (night): Vinay reviewed the live build, tested functionality, and called the anti-slop UI pass ("Change ui make it antislop") — ledger/receipt aesthetic, same functionality and calculator.js API. He then verified the result before approving submission with honest prompt disclosure; real GitHub Actions CI added the same night.
