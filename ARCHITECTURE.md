# Architecture

## Decision: static site, zero build step
One-evening sprint + public deployment + incognito access requirement → the simplest stack that cannot fail to build: plain HTML/CSS/JS, no framework, no bundler, no backend, no database. Deploys anywhere static files are served (Vercel / GitHub Pages) and works offline from `file://` except clipboard niceties.

## Components
| Piece | File | Responsibility |
|---|---|---|
| Landing + UI | `index.html` | Hero, features, pricing, FAQ, lead form, calculator form, results dashboard, comparison table, report export |
| Pricing/audit core | `calculator.js` | Model catalogue (list prices, routing targets), `monthlyCost`, `audit()` sequential-lever maths, USD formatting. Pure functions, no DOM |
| Tests | `tests/calculator.test.js` | Node assert tests against the same core the browser runs |

`calculator.js` is UMD: `window.MeterlineCalc` in browser, `module.exports` in Node — so tests exercise the exact shipped logic, not a copy.

## Data flow
Form inputs → `audit({modelId, inputTokensM, outputTokensM, simpleSharePct, cacheablePct, batchablePct})` → result object → DOM render (totals, breakdown, bars, recommendations, comparison table, report text). Spend mode back-solves tokens: `inputTokensM = spend × inputShare / inputPrice` (same for output). Scenario persisted to `localStorage` (`meterline_scenario`); demo leads to `meterline_leads`. Nothing is sent over the network.

## Audit maths (no double-counting)
1. `current = inM×inputPrice + outM×outputPrice`
2. Routing: simple share repriced at cheaper tier → `afterRouting`
3. Caching: `afterRouting × inputShare × cacheable × 0.75` saved → `afterCaching`
4. Batch: `afterCaching × batchable × 0.50` saved → `optimized`
Savings = current − optimized; lever savings sum exactly to total (asserted in tests).

## Trade-offs / what production would add
- No provider usage sync (needs OAuth/read-only keys + backend) — manual entry + spend mode cover the audit use case.
- Prices hardcoded with sources + access date; production would fetch/version pricing and flag changes.
- No accounts/analytics; lead form is an honest localStorage demo.
- Quality impact of routing is advised (eval gates) but not modelled — inventing a quality score would be fake precision.
