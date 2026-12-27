# Meterline — LLM Cost Optimizer & Audit

**Live site:** https://meterline-llm-cost-optimizer-vinay-vy04s-projects.vercel.app
**Repo:** https://github.com/Vinay-vy04/meterline-llm-cost-optimizer
**Built by Vinay S** — Credex Web Development Intern assignment, Round 1 (Dec 2026)

## My calls on this build
- **Full version, not a stub:** when scoping, I said "full version" — calculator, dashboard, report export, landing and all 14 docs, not a minimum demo.
- **Anti-slop UI:** after testing the first live version I rejected the generic SaaS look and called for an audit-ledger design (paper, ink, ruled rows, receipt-style verdict) that matches what the product actually is.
- **Verify before submit:** I checked the live site and functionality myself before approving submission, and kept the prompt/build disclosure honest (see PROMPTS.md and BUILD_LOG.md — AI assistance is disclosed there, as the brief requires).
**Honest framing:** Meterline is a *fictional* startup created for this take-home assignment. The calculator, pricing sources, tests and build log are real and inspectable. No real customers, revenue or traction are claimed anywhere in this repo.

## What it does
Engineering teams overspend on LLM APIs in three predictable ways: every request goes to a frontier model, the same context is re-sent at full price, and offline work pays real-time rates. Meterline audits a team's usage and prices the fix:

1. **Model routing** — send the simplest share of requests to a cheaper tier in the same provider family (e.g. GPT-4o → GPT-4o mini), eval-gated.
2. **Prompt caching** — repeated system prompts / shared context billed at cached-input rates (~75% cheaper assumed).
3. **Batch API** — non-real-time work at ~50% off.

Levers are applied **sequentially** (routing → caching → batch) so savings never double-count.

## Features
- Landing page: hero, how-it-works, features, model comparison, pricing tiers (fictional, labelled), FAQ, lead-capture demo form.
- Calculator: 9 models across OpenAI / Anthropic / Google; token mode **or** spend mode (tokens back-solved from monthly spend); team size, use case; sliders for simple / cacheable / batchable share; sample presets (seed startup, scale-up, enterprise).
- Results dashboard: current vs optimised spend, savings $/% and annual projection, breakdown table, bar chart by lever, ranked recommendations, per-model comparison for the same workload.
- Audit report: copy, download (.txt), print/PDF. Scenario auto-saved in localStorage. No data leaves the browser; no API key needed.

## Run locally
No build step, no dependencies:
```bash
python3 -m http.server 8000   # or: npx serve .
# open http://localhost:8000
```
Tests (Node ≥ 18, no packages):
```bash
node tests/calculator.test.js
```

## Structure
- `index.html` — landing + calculator UI (inline CSS/JS)
- `calculator.js` — pure pricing/audit logic (browser + Node, UMD)
- `tests/calculator.test.js` — 11 assertion tests
- 14 root docs as required by the brief (see ARCHITECTURE.md, BUILD_LOG.md, PRICING_SOURCES.md …)

## Assumptions (also shown in-product)
Public list prices accessed 27 Dec 2026 (PRICING_SOURCES.md); cached input ~75% cheaper; batch ~50% off; routing keeps quality via evals (not modelled). Estimates, not quotes.
