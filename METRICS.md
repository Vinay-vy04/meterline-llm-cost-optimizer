# Metrics

Fictional product; this is the measurement plan + the only real numbers available (build verification).

## North-star (hypothetical)
**Realised customer savings per month** (verified against baseline), because it is the value Meterline sells. Supporting: audits completed, reports shared, reviews booked, paid conversion, savings-ledger retention.

## Funnel metrics to instrument
| Stage | Metric | Target hypothesis |
|---|---|---|
| Visit → audit start | start rate | 35% |
| Audit start → complete | completion rate | 70% |
| Complete → report copy/download/share | share rate | 25% |
| Complete → lead form | lead rate | 8% |
| Lead → cost review held | show rate | 60% |
| Review → paid | close rate | 25% |
| Paid → retained (monthly) | logo retention | 96% |

## Product metrics
Median saving % found; lever mix (routing/caching/batch share of savings); preset usage; spend-mode vs token-mode split; model mix audited; repeat audits per team.

## Guardrail metrics
Report accuracy spot-checks vs provider invoices; complaint rate on estimates; page performance (static site, target <1s LCP); accessibility checks.

## Real numbers from this build (27 Dec 2026)
- Calculator tests: **11/11 passing** (`node tests/calculator.test.js`).
- Models catalogued: 9 across 3 providers. Docs at repo root: 14/14.
- Deployment + repo verified live after publish (README.md URLs).
- Customers / revenue / users: **0 — fictional startup, no traction claimed.**
