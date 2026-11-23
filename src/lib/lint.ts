// The page lint, run on this machine. `lint/noslop-check.mjs` is a copy of
// https://noslopui.com/lint/noslop-check.mjs, kept current by
// `npm run sync-lint` (CI fails when it drifts), the same way SKILL.md is.
// It used to run on the server through the MCP `audit_page` tool; a full-page
// lint doesn't fit the server's CPU budget, and a page has no reason to leave
// the user's machine to be checked.

import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export type Finding = { id: string; level: string; tell: string; evidence: string; fix: string };
export type LintResult = {
  findings: Finding[];
  summary: { hard: number; warning: number; polish: number; [k: string]: unknown };
  [k: string]: unknown;
};
type Lint = { checkHtml(html: string, options: { css?: string; surface?: string }): LintResult };

/** Finds lint/noslop-check.mjs above this file (dist/lib in the package, .test-build/src/lib in tests). */
function lintPath(): string {
  let dir = dirname(fileURLToPath(import.meta.url));
  for (let i = 0; i < 5; i++) {
    const candidate = join(dir, 'lint', 'noslop-check.mjs');
    if (existsSync(candidate)) return candidate;
    dir = dirname(dir);
  }
  throw new Error('The lint file (lint/noslop-check.mjs) is missing from this install. Try `npx noslopui@latest check`.');
}

export async function lintPage(html: string, options: { css?: string; surface?: string } = {}): Promise<LintResult> {
  const lint = (await import(pathToFileURL(lintPath()).href)) as Lint;
  return lint.checkHtml(html, options);
}
