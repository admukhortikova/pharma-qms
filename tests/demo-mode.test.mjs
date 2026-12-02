import assert from 'node:assert/strict';
import test from 'node:test';
import { canUsePaidAI } from '../lib/paid-ai-access.ts';
import { demoResponse } from '../lib/demo-ai.ts';

test('public requests never invoke paid AI by default', () => {
  process.env.OPENROUTER_API_KEY = 'provider-key-for-test';
  process.env.AI_ADMIN_TOKEN = 'a'.repeat(40);
  delete process.env.ENABLE_PAID_AI;
  assert.equal(canUsePaidAI(new Request('http://localhost/api/ai')), false);
  process.env.ENABLE_PAID_AI = 'true';
  assert.equal(canUsePaidAI(new Request('http://localhost/api/ai')), false);
  assert.equal(canUsePaidAI(new Request('http://localhost/api/ai', {
    headers: { authorization: 'Bearer wrong' }
  })), false);
  assert.equal(canUsePaidAI(new Request('http://localhost/api/ai', {
    headers: { authorization: 'Bearer ' + process.env.AI_ADMIN_TOKEN }
  })), true);
  delete process.env.ENABLE_PAID_AI;
  delete process.env.OPENROUTER_API_KEY;
  delete process.env.AI_ADMIN_TOKEN;
});

test('demo API results preserve each expected interface contract', () => {
  const cls = demoResponse('classify');
  assert.equal(cls.mode, 'demo');
  assert.equal(cls.classification.severity, 'Не оценено');
  assert.equal(cls.classification.confidence, 0);
  assert.ok(Array.isArray(cls.classification.risk_factors));
  const capa = demoResponse('generate_capa');
  assert.equal(capa.mode, 'demo');
  assert.ok(capa.capa.capa_tasks[0].due_days > 0);
  const inv = demoResponse('generate_investigation');
  assert.equal(inv.mode, 'demo');
  assert.equal(inv.investigation_plan.investigation_steps[0].step, 1);
});
