# Model Tiers

How Meterline groups models and decides routing targets.

## Tiers
| Tier | Role | Models in catalogue |
|---|---|---|
| Frontier | Hard reasoning, agents, complex code | Claude Opus, GPT-4o, GPT-4.1, Claude Sonnet, Gemini 2.5 Pro |
| Efficient | Everyday production traffic | Gemini 2.5 Flash, Claude Haiku |
| Micro | Classification, extraction, short replies, high volume | GPT-4o mini, Gemini 2.5 Flash-Lite |

## Routing rules in the calculator
- Route **within provider family** only (GPT-4o → GPT-4o mini; Claude Opus/Sonnet → Haiku; Gemini Pro → Flash → Flash-Lite). Cross-provider migration is a bigger decision (prompts, evals, contracts) and is shown via the comparison table instead of assumed.
- Cheapest tier in a family has no routing target; the report says routing gains are exhausted and pushes caching/batch/prompt-trimming.
- Simple-share % is user-estimated; presets use 55–70% based on typical support/extraction mixes (hypothesis, to validate in customer interviews).

## Quality guardrails (advised in-product)
1. Build a golden set (100–500 representative requests with expected outputs).
2. Run it against the cheaper tier; route only task types that pass your quality bar.
3. Shadow-route in production, compare, then ramp 5% → 25% → target share.
4. Keep frontier fallback on low-confidence / error / long-context requests.
5. Re-run evals on every model version change — silent upgrades move both cost and quality.

## What the tiers do not claim
No benchmark scores are quoted: public benchmarks rarely match a team's workload, and inventing quality numbers would be fake precision. The audit prices cost; the team's evals decide quality.
