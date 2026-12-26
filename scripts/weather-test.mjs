import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import worker from '../src/worker.ts';

for (const page of ['dist/index.html', 'dist/en/index.html']) {
  const html = readFileSync(page, 'utf8');
  assert.ok(html.includes('SENAMHI'));
  assert.ok(!html.includes('src="/weather.js"'));
}
for (const method of ['GET', 'HEAD']) {
  const request = new Request('https://mercadosanpedro.com/api/weather', { method });
  const response = await worker.fetch(request, { ASSETS: { fetch() { throw Error('unexpected asset request'); } } });
  assert.equal(response.status, 410);
}
