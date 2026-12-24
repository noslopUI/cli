// Runs inside `npm version`: copies the new package.json version into
// src/lib/version.ts, so the release commit carries both.
import { readFileSync, writeFileSync } from 'node:fs';

const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const file = 'src/lib/version.ts';
const before = readFileSync(file, 'utf8');
const after = before.replace(/CLI_VERSION = '[^']*'/, `CLI_VERSION = '${version}'`);
if (!after.includes(`'${version}'`)) throw new Error(`CLI_VERSION not found in ${file}`);
writeFileSync(file, after);
