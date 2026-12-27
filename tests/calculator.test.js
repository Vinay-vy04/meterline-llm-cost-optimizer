'use strict';
const assert = require('node:assert');
const { MODELS, getModel, monthlyCost, audit, fmtUSD } = require('../calculator.js');

let passed = 0;
function check(name, fn) { fn(); passed++; console.log('ok -', name); }
function approx(a, b, eps = 1e-6) { assert.ok(Math.abs(a - b) < eps, `${a} != ${b}`); }

check('models have positive prices and valid route targets', () => {
  for (const m of MODELS) {
    assert.ok(m.input > 0 && m.output > 0, m.id);
    if (m.routeTo) {
      const t = getModel(m.routeTo);
      assert.ok(t.input < m.input && t.output < m.output, m.id + ' routes cheaper');
    }
  }
});

check('monthlyCost: 10M in + 2M out on GPT-4o = $45', () => {
  approx(monthlyCost(getModel('gpt-4o'), 10, 2), 10 * 2.5 + 2 * 10);
});

check('no optimisation levers = no savings', () => {
  const r = audit({ modelId: 'claude-sonnet', inputTokensM: 50, outputTokensM: 10, simpleSharePct: 0, cacheablePct: 0, batchablePct: 0 });
  approx(r.current, 50 * 3 + 10 * 15);
  approx(r.optimized, r.current);
  approx(r.savings, 0);
});

check('routing 100% GPT-4o -> mini reprices fully', () => {
  const r = audit({ modelId: 'gpt-4o', inputTokensM: 10, outputTokensM: 2, simpleSharePct: 100, cacheablePct: 0, batchablePct: 0 });
  approx(r.afterRouting, 10 * 0.15 + 2 * 0.6);
  assert.ok(r.routingSaving > 0);
});

check('batch 100% halves remaining cost', () => {
  const r = audit({ modelId: 'gemini-flash', inputTokensM: 100, outputTokensM: 20, simpleSharePct: 0, cacheablePct: 0, batchablePct: 100 });
  approx(r.optimized, r.current * 0.5);
});

check('levers compose without double counting, savings within [0, current]', () => {
  const r = audit({ modelId: 'claude-opus', inputTokensM: 200, outputTokensM: 40, simpleSharePct: 60, cacheablePct: 50, batchablePct: 30 });
  assert.ok(r.optimized < r.current);
  assert.ok(r.savings > 0 && r.savings <= r.current);
  approx(r.routingSaving + r.cachingSaving + r.batchSaving, r.savings, 1e-6);
  approx(r.annualSavings, r.savings * 12);
  assert.ok(r.savingsPct > 0 && r.savingsPct < 100);
});

check('cheapest tier cannot route further', () => {
  const r = audit({ modelId: 'gpt-4o-mini', inputTokensM: 10, outputTokensM: 2, simpleSharePct: 80, cacheablePct: 0, batchablePct: 0 });
  approx(r.routingSaving, 0);
  assert.ok(r.recommendations.some((x) => x.lever === 'Model routing'));
});

check('zero usage is safe, no NaN', () => {
  const r = audit({ modelId: 'gpt-4o', inputTokensM: 0, outputTokensM: 0, simpleSharePct: 50, cacheablePct: 50, batchablePct: 50 });
  approx(r.current, 0); approx(r.savingsPct, 0);
  assert.ok(Number.isFinite(r.optimized));
});

check('percentages clamp to 0..100', () => {
  const r = audit({ modelId: 'gpt-4o', inputTokensM: 10, outputTokensM: 2, simpleSharePct: 500, cacheablePct: -20, batchablePct: 100 });
  assert.ok(r.optimized >= 0 && r.optimized <= r.current);
});

check('unknown model throws', () => {
  assert.throws(() => audit({ modelId: 'nope', inputTokensM: 1, outputTokensM: 1 }));
});

check('fmtUSD formats', () => {
  assert.strictEqual(fmtUSD(1234.5), '$1,235');
  assert.strictEqual(fmtUSD(12.3), '$12.30');
});

console.log(`\n${passed} tests passed`);
