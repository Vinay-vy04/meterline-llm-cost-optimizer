/* Meterline — LLM cost calculator core. Pure functions, no DOM.
   Works in browser (window.MeterlineCalc) and Node (module.exports).
   Prices: public list prices $ per 1M tokens, see PRICING_SOURCES.md.
   Accessed 27 Dec 2026; illustrative, providers change prices. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.MeterlineCalc = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // input/output = USD per 1M tokens. routeTo = cheaper tier for simple tasks.
  const MODELS = [
    { id: 'gpt-4o',        provider: 'OpenAI',    name: 'GPT-4o',              input: 2.50, output: 10.00, routeTo: 'gpt-4o-mini' },
    { id: 'gpt-4o-mini',   provider: 'OpenAI',    name: 'GPT-4o mini',         input: 0.15, output: 0.60,  routeTo: null },
    { id: 'gpt-4.1',       provider: 'OpenAI',    name: 'GPT-4.1',             input: 2.00, output: 8.00,  routeTo: 'gpt-4o-mini' },
    { id: 'claude-opus',   provider: 'Anthropic', name: 'Claude Opus',         input: 5.00, output: 25.00, routeTo: 'claude-haiku' },
    { id: 'claude-sonnet', provider: 'Anthropic', name: 'Claude Sonnet',       input: 3.00, output: 15.00, routeTo: 'claude-haiku' },
    { id: 'claude-haiku',  provider: 'Anthropic', name: 'Claude Haiku',        input: 1.00, output: 5.00,  routeTo: null },
    { id: 'gemini-pro',    provider: 'Google',    name: 'Gemini 2.5 Pro',      input: 1.25, output: 10.00, routeTo: 'gemini-flash' },
    { id: 'gemini-flash',  provider: 'Google',    name: 'Gemini 2.5 Flash',    input: 0.30, output: 2.50,  routeTo: 'gemini-flash-lite' },
    { id: 'gemini-flash-lite', provider: 'Google', name: 'Gemini 2.5 Flash-Lite', input: 0.10, output: 0.40, routeTo: null },
  ];

  const ASSUMPTIONS = {
    cacheSavingRate: 0.75, // cached input billed ~75% less (provider range ~50–90%)
    batchDiscountRate: 0.50, // batch APIs commonly 50% off, async only
  };

  function getModel(id) {
    const m = MODELS.find((x) => x.id === id);
    if (!m) throw new Error('Unknown model: ' + id);
    return m;
  }

  function clampPct(v) {
    const n = Number(v);
    if (!Number.isFinite(n)) return 0;
    return Math.min(100, Math.max(0, n));
  }

  function monthlyCost(model, inputTokensM, outputTokensM) {
    return inputTokensM * model.input + outputTokensM * model.output;
  }

  /**
   * input: { modelId, inputTokensM, outputTokensM,
   *          simpleSharePct, cacheablePct, batchablePct }
   * Optimisation applied sequentially so levers never double-count:
   * 1) route simpleShare of tokens to cheaper tier
   * 2) prompt caching on cacheable share of remaining input cost
   * 3) batch discount on batchable share of remaining total
   */
  function audit(input) {
    const model = getModel(input.modelId);
    const inM = Math.max(0, Number(input.inputTokensM) || 0);
    const outM = Math.max(0, Number(input.outputTokensM) || 0);
    const simple = clampPct(input.simpleSharePct) / 100;
    const cacheable = clampPct(input.cacheablePct) / 100;
    const batchable = clampPct(input.batchablePct) / 100;

    const current = monthlyCost(model, inM, outM);
    const currentInput = inM * model.input;
    const currentOutput = outM * model.output;

    // 1) Routing
    const target = model.routeTo ? getModel(model.routeTo) : null;
    let afterRouting = current;
    let routingSaving = 0;
    if (target && simple > 0) {
      const routedCost = monthlyCost(target, inM * simple, outM * simple);
      const keptCost = monthlyCost(model, inM * (1 - simple), outM * (1 - simple));
      afterRouting = keptCost + routedCost;
      routingSaving = current - afterRouting;
    }

    // 2) Caching: applies to input portion of afterRouting, pro-rata.
    const inputShare = current > 0 ? currentInput / current : 0;
    const cachingSaving = afterRouting * inputShare * cacheable * ASSUMPTIONS.cacheSavingRate;
    const afterCaching = afterRouting - cachingSaving;

    // 3) Batch
    const batchSaving = afterCaching * batchable * ASSUMPTIONS.batchDiscountRate;
    const optimized = afterCaching - batchSaving;

    const savings = current - optimized;
    const savingsPct = current > 0 ? (savings / current) * 100 : 0;

    const recommendations = [];
    if (target && simple > 0 && routingSaving > 0) {
      recommendations.push({
        lever: 'Model routing',
        saving: routingSaving,
        text: `Route the simplest ${Math.round(simple * 100)}% of requests from ${model.name} to ${target.name}. Keep ${model.name} for complex reasoning, evals-gated.`,
      });
    } else if (!target) {
      recommendations.push({
        lever: 'Model routing',
        saving: 0,
        text: `${model.name} is already the cheapest tier in its family — routing gains are exhausted; focus on caching, batching and prompt trimming.`,
      });
    }
    if (cacheable > 0 && cachingSaving > 0) {
      recommendations.push({
        lever: 'Prompt caching',
        saving: cachingSaving,
        text: `Cache repeated system prompts / context (${Math.round(cacheable * 100)}% of input assumed cacheable, ~75% cheaper when cached). Restructure prompts so static content comes first.`,
      });
    }
    if (batchable > 0 && batchSaving > 0) {
      recommendations.push({
        lever: 'Batch API',
        saving: batchSaving,
        text: `Move ${Math.round(batchable * 100)}% of non-real-time work (evals, enrichment, summaries) to the batch API at ~50% off.`,
      });
    }
    recommendations.push({
      lever: 'Guardrails',
      saving: 0,
      text: 'Add per-team budgets, token caps per request, and alerts at 50/80/100% of monthly budget so savings do not silently regress.',
    });

    return {
      model, target,
      inputTokensM: inM, outputTokensM: outM,
      current, currentInput, currentOutput,
      afterRouting, afterCaching, optimized,
      routingSaving, cachingSaving, batchSaving,
      savings, savingsPct,
      annualSavings: savings * 12,
      recommendations,
      assumptions: { ...ASSUMPTIONS, simple, cacheable, batchable },
    };
  }

  function fmtUSD(n) {
    if (!Number.isFinite(n)) return '$0';
    const abs = Math.abs(n);
    const opts = abs >= 1000
      ? { maximumFractionDigits: 0 }
      : { minimumFractionDigits: 2, maximumFractionDigits: 2 };
    return '$' + n.toLocaleString('en-US', opts);
  }

  return { MODELS, ASSUMPTIONS, getModel, monthlyCost, audit, fmtUSD };
});
