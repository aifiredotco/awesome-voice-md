#!/usr/bin/env node
// Checks every voices/<slug>/VOICE.md and rebuilds the list in README.md.
// Usage: node scripts/build-readme.mjs [--check]
//   --check  fail if README.md is out of date (no write)
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { parseVoice, checkVoice, renderList, splice } from './lib.mjs';

const root = new URL('..', import.meta.url);
const dir = new URL('voices/', root);
const voices = [];
const problems = [];
for (const slug of existsSync(dir) ? readdirSync(dir, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name) : []) {
  const f = new URL(`voices/${slug}/VOICE.md`, root);
  if (!existsSync(f)) { problems.push(`voices/${slug}: no VOICE.md`); continue; }
  const v = parseVoice(readFileSync(f, 'utf8'));
  for (const e of checkVoice(v, slug)) problems.push(`voices/${slug}: ${e}`);
  voices.push(v);
}
if (problems.length) {
  console.error(`${problems.length} problem(s):\n- ` + problems.join('\n- '));
  process.exit(1);
}
const readmePath = new URL('README.md', root);
const old = readFileSync(readmePath, 'utf8');
const next = splice(old, renderList(voices));
if (process.argv.includes('--check')) {
  if (old !== next) { console.error('README.md is out of date. Run: npm run build'); process.exit(1); }
  console.log(`README.md is up to date: ${voices.length} voice file(s) checked.`);
} else {
  writeFileSync(readmePath, next);
  console.log(`Checked ${voices.length} voice file(s) and rebuilt README.md.`);
}
