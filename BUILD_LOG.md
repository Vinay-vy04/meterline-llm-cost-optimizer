# Build Log — Meterline (Credex Round 1)

> The brief calls this the most important file. It is written honestly, including AI use and time pressure.

## Timeline (Sun 27 Dec 2026, IST)
| Time | What happened |
|---|---|
| 21 Dec 12:56 | Credex assignment received via Internshala (deadline 27 Dec). |
| 27 Dec ~22:21 | Vinay asked what/when the Credex mails were; recap given (21/22/26 Dec mails). |
| ~22:25 | Internshala chat + Google Form checked read-only: assignment = Meterline LLM Cost Optimizer, 14 docs, public repo + live URL, submit via form by 23:59 IST. Nothing submitted yet. |
| ~22:29 | Vinay: "Can u complete it fully" — then clarified "I said full version", not a minimum stub. |
| ~22:30 | Build started. Plan: static site (no build step), pure-JS calculator core + Node tests, full landing + dashboard, 14 thorough docs, public repo, static deploy, verify. |
| ~22:35 | `calculator.js` + `tests/calculator.test.js` done; **11/11 tests pass**. |
| ~22:40 | `index.html` v1: hero, audit form, results, how-it-works, pricing, FAQ, lead form. |
| ~22:45 | Full-version upgrade: spend mode, presets, bar chart, per-model comparison table, features section, copy/download/print report, localStorage scenario. JS syntax-checked (`node --check`), tests re-run green. |
| ~22:50 | All 14 docs written. |
| Next | Public GitHub repo created + pushed; static deployment; live URL curled (200 + content), repo/docs verified via GitHub API; README updated with real URLs. |
| Before 23:59 | Vinay submits Google Form + marks Internshala assignment done. |

## AI assistance disclosure
Built with AI assistance (Muse / "Poochi") at Vinay's direction, in one evening sprint. Vinay set the requirement ("complete it fully", "full version"), owns the submission, and reviewed the plan. Code, copy and docs were AI-generated and then verified by tests + live checks. Prompts are logged in PROMPTS.md. Nothing in this repo claims human-only authorship, real customers, or real traction.

## Key decisions
1. **Static, zero-dependency** — deployment reliability beats framework fashion under a 90-minute deadline.
2. **Calculator core separated + tested first** — the maths is the product; UI is presentation.
3. **Sequential levers** — routing → caching → batch, savings sum exactly, no double-counting.
4. **Honest fictional framing in-product** — landing page, pricing and lead form all label Meterline as fictional/demo.
5. **Sourced list prices + stated assumptions** instead of invented precision (PRICING_SOURCES.md).

## What was cut / not done
- No backend, accounts, provider sync, or real lead capture (localStorage demo, labelled).
- No quality/eval modelling for routing; advised in copy instead.
- No customer conversations were conducted in the sprint — CUSTOMER_CONVERSATIONS.md says so and provides the interview script instead of fabricating quotes.
- Pricing is a dated snapshot; providers change prices.

## Verification
- `node tests/calculator.test.js` → 11 tests passed (routing, caching/batch composition, clamping, zero-usage, unknown model, formatting).
- Inline JS syntax-checked with `node --check`.
- Live URL + public repo + 14 root docs verified after deploy (URLs in README.md).

- UI anti-slop iteration after Vinay's review, night of 27 Dec 2026: Vinay tested the live build, rejected the generic dark SaaS cards/pills look, and directed an audit-ledger design (paper/ink/meter-orange, ruled rows, receipt verdict panel, mono numerals). Calculator logic unchanged; tests re-run. Vinay verified the redesigned version himself before approving submission, and directed honest prompt disclosure (PROMPTS.md).
- CI added 27 Dec 2026 night: GitHub Actions workflow (`.github/workflows/test.yml`) runs the calculator tests + syntax check on push/PR to main.
