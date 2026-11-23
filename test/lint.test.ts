// `noslopui check` lints on this machine: the vendored lint must load from
// the package layout and return findings for a page with a known tell.

import { ok as assertOk, strictEqual } from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { lintPage } from '../src/lib/lint.js';

const pkg = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8'));

test('the lint file ships in the package', () => {
  assertOk(pkg.files.includes('lint'), 'lint/ is not in the published files');
});

test('the vendored lint runs locally and finds a hard tell', async () => {
  const page = `<!doctype html><html><body><main><section><h1>Ship faster</h1>
    <p>Trusted by 10,000+ teams</p><p>4.9/5 from 2,000 reviews</p></section></main></body></html>`;
  const r = await lintPage(page);
  assertOk(Array.isArray(r.findings), 'no findings array');
  strictEqual(typeof r.summary.hard, 'number');
  assertOk(r.findings.length > 0, 'a page with invented proof should have findings');
});
