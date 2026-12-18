#!/usr/bin/env node
// Checks every voices/<slug>/VOICE.md, rebuilds the list in README.md and the data for the
// search page (docs/voices.json).
// Usage: node scripts/build-readme.mjs [--check]
//   --check  fail if README.md or docs/voices.json is out of date (no write)
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { mkdirSync } from 'node:fs';
import { parseVoice, checkVoice, renderList, renderData, splice } from './lib.mjs';

const root = new URL('..', import.meta.url);
const dir = new URL('voices/', root);
const voices = [];
const problems = [];
for (const slug of existsSync(dir) ? readdirSync(dir, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name) : []) {
  const f = new URL(`voices/${slug}/VOICE.md`, root);
  if (!existsSync(f)) { problems.push(`voices/${slug}: no VOICE.md`); continue; }
  const text = readFileSync(f, 'utf8');
  const v = { ...parseVoice(text), text };
  for (const e of checkVoice(v, slug)) problems.push(`voices/${slug}: ${e}`);
  voices.push(v);
}
if (problems.length) {
  console.error(`${problems.length} problem(s):\n- ` + problems.join('\n- '));
  process.exit(1);
}
const read = p => (existsSync(new URL(p, root)) ? readFileSync(new URL(p, root), 'utf8') : null);
const files = new Map([
  ['README.md', splice(read('README.md'), renderList(voices))],
  ['docs/voices.json', renderData(voices)],
]);
if (process.argv.includes('--check')) {
  const stale = [...files].filter(([p, body]) => read(p) !== body).map(([p]) => p);
  if (stale.length) { console.error(`Out of date: ${stale.join(', ')}. Run: npm run build`); process.exit(1); }
  console.log(`README.md and docs/voices.json are up to date: ${voices.length} voice file(s) checked.`);
} else {
  mkdirSync(new URL('docs/', root), { recursive: true });
  for (const [p, body] of files) writeFileSync(new URL(p, root), body);
  console.log(`Checked ${voices.length} voice file(s) and rebuilt README.md and docs/voices.json.`);
}
