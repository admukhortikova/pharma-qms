import assert from 'node:assert/strict';

const base = process.argv[2] || 'http://127.0.0.1:3100';

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      const response = await fetch(base, { signal: AbortSignal.timeout(3000) });
      if (response.ok) return;
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  throw new Error('Next.js server did not become ready');
}

async function post(action, deviation) {
  const response = await fetch(base + '/api/ai', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ action, deviation }),
    signal: AbortSignal.timeout(10000),
  });
  assert.equal(response.status, 200, action + ' HTTP status');
  return response.json();
}

await waitForServer();
const deviation = {
  title: 'Тестовое отклонение', type: 'Демо',
  description: 'Синтетическая запись для проверки интерфейса.',
  immediate_actions: '', batch_number: '', root_causes: '[]', capa_plan: '[]',
};
const classification = await post('classify', deviation);
assert.equal(classification.mode, 'demo');
assert.equal(classification.classification.confidence, 0);
assert.equal(classification.classification.severity, 'Не оценено');

const capa = await post('generate_capa', deviation);
assert.equal(capa.mode, 'demo');
assert.ok(Array.isArray(capa.capa.capa_tasks));

const plan = await post('generate_investigation', deviation);
assert.equal(plan.mode, 'demo');
assert.ok(Array.isArray(plan.investigation_plan.investigation_steps));

const completeness = await post('check_completeness', deviation);
assert.ok(Number.isInteger(completeness.completeness.score));
assert.equal(completeness.completeness.ready_for_approval, false);

console.log('HTTP demo smoke test passed: classify, CAPA, investigation, local completeness.');
