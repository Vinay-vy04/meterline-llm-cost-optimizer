# Pricing Sources

List prices used in `calculator.js`, USD per 1M tokens. **Accessed / recorded 27 Dec 2026.** Providers change prices frequently; treat as an illustrative snapshot and re-verify before quoting a customer. No negotiated/enterprise discounts modelled.

| Model | Input $/1M | Output $/1M | Routes to |
|---|---:|---:|---|
| OpenAI GPT-4o | 2.50 | 10.00 | GPT-4o mini |
| OpenAI GPT-4o mini | 0.15 | 0.60 | — |
| OpenAI GPT-4.1 | 2.00 | 8.00 | GPT-4o mini |
| Anthropic Claude Opus | 5.00 | 25.00 | Claude Haiku |
| Anthropic Claude Sonnet | 3.00 | 15.00 | Claude Haiku |
| Anthropic Claude Haiku | 1.00 | 5.00 | — |
| Google Gemini 2.5 Pro | 1.25 | 10.00 | Gemini 2.5 Flash |
| Google Gemini 2.5 Flash | 0.30 | 2.50 | Gemini 2.5 Flash-Lite |
| Google Gemini 2.5 Flash-Lite | 0.10 | 0.40 | — |

## Source pages
- OpenAI pricing: https://openai.com/api/pricing/
- Anthropic pricing: https://www.anthropic.com/pricing
- Google Gemini API pricing: https://ai.google.dev/gemini-api/docs/pricing

## Lever assumptions
- **Prompt caching:** cached input assumed ~75% cheaper than uncached. Providers advertise roughly 50–90% cached-input discounts depending on model; 75% is a mid, conservative planning figure, stated in-product.
- **Batch API:** ~50% discount vs real-time, consistent with OpenAI/Anthropic/Google batch pricing; async turnaround (up to 24h) assumed acceptable for batchable share.
- **Routing:** cheaper-tier list prices above; quality held via eval gates (advised, not priced).

## Caveats
Long-context tiers, regional pricing, priority/fast modes, tool-use and image/audio tokens are out of scope. If a price above is stale, the audit structure still holds — update the table in `calculator.js` and this file together.
