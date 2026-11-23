#!/usr/bin/env node
// Pulls the page lint from noslopui.com into lint/noslop-check.mjs.
//
// The lint's one source is website/src/lib/noslop-check in the website repo,
// bundled on every site build and served at /lint/noslop-check.mjs. This repo
// keeps a copy so `npx noslopui check` runs it locally, with no sign-in and no
// upload. CI runs this with --check and fails if the copy has drifted; after a
// site deploy that changes the lint, run `npm run sync-lint` and commit.
//
//   node scripts/sync-lint.mjs           update lint/noslop-check.mjs
//   node scripts/sync-lint.mjs --check   fail if it is out of date

import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ORIGIN = (process.env.NOSLOPUI_ORIGIN || 'https://noslopui.com').replace(/\/$/, '');
const TARGET = fileURLToPath(new URL('../lint/noslop-check.mjs', import.meta.url));
const check = process.argv.includes('--check');

const res = await fetch(`${ORIGIN}/lint/noslop-check.mjs`, {
  headers: { 'user-agent': 'noslopui-cli-sync (+https://github.com/noslopUI/cli)' },
});
const body = await res.text();
if (!res.ok || !body.startsWith('// noslopUI page lint')) {
  console.error(`Could not download the lint: HTTP ${res.status} ${res.statusText}`);
  console.error(`  content-type: ${res.headers.get('content-type') ?? '(none)'}`);
  console.error(`  body starts:  ${body.slice(0, 200).replace(/\s+/g, ' ')}`);
  process.exitCode = 1;
} else {
  const current = existsSync(TARGET) ? readFileSync(TARGET, 'utf8') : '';
  if (current === body) {
    console.log('lint/noslop-check.mjs is up to date.');
  } else if (check) {
    console.error(`lint/noslop-check.mjs is out of date with ${ORIGIN}/lint/noslop-check.mjs. Run "npm run sync-lint" and commit the result.`);
    process.exitCode = 1;
  } else {
    mkdirSync(fileURLToPath(new URL('../lint', import.meta.url)), { recursive: true });
    writeFileSync(TARGET, body, 'utf8');
    console.log(`lint/noslop-check.mjs updated from ${ORIGIN} (${body.length} bytes).`);
  }
}
