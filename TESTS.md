# Tests

## How to run
```bash
node tests/calculator.test.js
```
No dependencies; Node ≥ 18. Exit code 0 = all pass. The tests import `calculator.js` — the exact file the browser loads.

## Coverage (11 tests, all passing 27 Dec 2026)
1. Model catalogue: positive prices; every routing target is strictly cheaper on input and output.
2. `monthlyCost` arithmetic (10M in + 2M out on GPT-4o = $45).
3. No levers → zero savings, optimised = current.
4. Routing 100% GPT-4o → GPT-4o mini reprices the whole workload.
5. Batch 100% halves remaining cost.
6. Lever composition: routing + caching + batch savings sum exactly to total saving (no double-counting); savings within [0, current]; annual = monthly × 12; savings % in (0, 100).
7. Cheapest tier cannot route further (routing saving = 0, recommendation explains why).
8. Zero usage: no NaN, savings % = 0.
9. Percentages clamp to 0–100 (500% / −20% inputs safe).
10. Unknown model id throws.
11. `fmtUSD` formatting ($1,235 / $12.30).

## Manual verification
- Inline page JS syntax-checked with `node --check`.
- Live deployment curled for HTTP 200 + "Meterline" content after publish.
- Responsive layout: single-column under 820px; comparison table scrolls horizontally on small screens.
- Report copy/download/print and localStorage scenario exercised in code paths; lead form stores locally only (labelled demo).

## Not tested / known gaps
- No browser automation suite (deadline); visual QA is manual.
- Pricing values themselves are sourced data, not unit-testable truth — see PRICING_SOURCES.md.
