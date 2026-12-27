# Go-To-Market (fictional startup plan)

Meterline is fictional; this is a reasoned launch plan, not a claim of traction.

## ICP
Engineering-led teams (10–200 engineers) spending $1k–$50k/month on LLM APIs, feeling bill shock, without a dedicated FinOps/platform owner for AI spend. Wedge personas: eng lead / platform engineer (user), VP Eng / CTO (buyer), finance (approver).

## Wedge: free audit
The calculator is the top of funnel: no signup, no API key, shareable report. Every audit ends with a priced plan and a "request cost review" CTA. Distribution ideas:
1. **Build in public:** publish anonymised audit teardowns ("support bot: $4.2k → $1.1k") with permission; cost content travels well in eng communities.
2. **Communities:** Hacker News / Reddit r/LocalLLaMA & r/ExperiencedDevs, Indie Hackers, provider Discord/Slack groups — lead with the free tool, not a pitch.
3. **SEO:** "LLM cost calculator", "GPT-4o vs mini cost", "prompt caching savings", model-vs-model price pages generated from the catalogue.
4. **Partnerships:** AI consultancies/agencies reselling audits; cloud marketplaces later.
5. **Outbound:** teams publicly hiring "AI platform" roles or posting about inference costs; offer a free audit on their real numbers.

## Funnel & pricing logic
Free audit → email report → 30-min cost review → Pro ($49/mo: sync, budgets, alerts) → Team ($199/mo: multi-provider, SSO, quarterly review). Pricing anchored to savings: at $5k/mo spend and 40% saving ($2k/mo), $49–199 is <10% of realised value. Future: % -of-savings pricing for enterprise once savings ledger is trusted.

## First 90 days (hypothetical)
- Weeks 1–2: ship audit + comparison pages; 10 customer interviews (script in CUSTOMER_CONVERSATIONS.md).
- Weeks 3–6: usage CSV import, report sharing links, waitlist → 5 design partners.
- Weeks 7–12: read-only provider sync, budgets/alerts, routing rules; charge first Pro seats.

## Risks
Providers shipping native cost dashboards (mitigate: cross-provider neutrality); race-to-zero model prices shrinking savings pool (mitigate: budgets/governance value); trust barrier on usage data (mitigate: in-browser audit, read-only sync, no key custody).
