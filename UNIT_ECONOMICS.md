# Unit Economics (illustrative model)

Fictional startup; every number below is a labelled assumption for planning, not observed data.

## Assumptions
| Input | Value | Basis |
|---|---|---|
| Target customer LLM spend | $5,000/mo | Mid ICP range $1k–$50k |
| Typical saving found | 40% ($2,000/mo) | Routing+caching+batch on mixed traffic |
| Pro price | $49/mo | <3% of saving at target spend |
| Team price | $199/mo | Multi-provider/SSO tier |
| Blended ARPA (paid) | $90/mo | Mix of Pro/Team |
| Gross margin | 85% | SaaS infra + support, no inference COGS (customer pays providers directly) |
| CAC (blended) | $180 | Content/community-led + light outbound |
| Monthly churn | 4% | SMB SaaS planning figure |
| Free audit → paid conversion | 2% | Tool-led funnel planning figure |

## Derived
- LTV = ARPA × margin / churn = 90 × 0.85 / 0.04 ≈ **$1,913**
- LTV:CAC ≈ **10.6×** (healthy if CAC assumption holds; sensitive to outbound dependence)
- CAC payback = 180 / (90 × 0.85) ≈ **2.4 months**
- Break-even paid accounts at $15k/mo burn ≈ 15,000 / (90 × 0.85) ≈ **196 accounts**
- Audits needed per month for 20 new paid accounts at 2% conversion ≈ **1,000 audits**

## Sensitivity
If saving found is only 20% or spend is $1k/mo, Pro pricing still works ($49 vs $200 saving) but sales cycle lengthens. If providers cut prices 50%, savings pool halves — value shifts to governance/budgets. If CAC rises to $600 (paid ads), LTV:CAC falls to ~3.2× — still viable, slower.

## What would validate this
Real audit completion rates, report-share rate, review-booking rate, design-partner willingness-to-pay interviews. Until then: a model, not a result.
