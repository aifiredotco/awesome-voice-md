import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseVoice, checkVoice, renderList, splice, HEADINGS } from '../scripts/lib.mjs';

const body = HEADINGS.map(h => `## ${h}\n\ntext\n`).join('\n').replace(
  '## 6. Before and after\n\ntext',
  '## 6. Before and after\n\n**Before**\n\nold\n\n**After**\n\nnew',
);
const file = (meta = {}) => {
  const m = {
    name: 'Tech newsletter brief',
    slug: 'tech-newsletter-brief',
    language: 'en',
    use_for: '[newsletter, email]',
    status: 'ready',
    summary: 'Short, numbers-first news for busy readers.',
    ...meta,
  };
  const fm = Object.entries(m).filter(([, v]) => v !== undefined).map(([k, v]) => `${k}: ${v}`).join('\n');
  return `---\n${fm}\n---\n\n# VOICE.md\n\n${body}`;
};

test('parseVoice reads front matter, lists and headings', () => {
  const v = parseVoice(file());
  assert.equal(v.meta.name, 'Tech newsletter brief');
  assert.deepEqual(v.meta.use_for, ['newsletter', 'email']);
  assert.deepEqual(v.headings, HEADINGS);
});

test('a complete voice has no problems', () => {
  assert.deepEqual(checkVoice(parseVoice(file()), 'tech-newsletter-brief'), []);
});

test('checkVoice catches missing fields, wrong slug, bad language and status', () => {
  const errs = checkVoice(parseVoice(file({ summary: undefined, language: 'fr', status: 'done' })), 'other-folder');
  assert.ok(errs.some(e => e.includes('summary')));
  assert.ok(errs.some(e => e.includes('other-folder')));
  assert.ok(errs.some(e => e.includes('language')));
  assert.ok(errs.some(e => e.includes('status')));
});

test('checkVoice wants every section in order and a real before/after', () => {
  const noAfter = file().replace('**After**', 'After');
  assert.ok(checkVoice(parseVoice(noAfter), 'tech-newsletter-brief').some(e => e.includes('After')));
  const swapped = file().replace('## 2. Sentences', '## X').replace('## 3. Words', '## 2. Sentences');
  assert.ok(checkVoice(parseVoice(swapped), 'tech-newsletter-brief').some(e => e.includes('section')));
});

test('renderList shows ready voices by language, leaves drafts out, and counts them', () => {
  const ready = parseVoice(file());
  const vi = parseVoice(file({ slug: 'vi-fanpage', name: 'Fanpage tin AI', language: 'vi' }));
  const draft = parseVoice(file({ slug: 'draft-one', name: 'Draft one', status: 'draft' }));
  const md = renderList([vi, ready, draft]);
  assert.ok(md.includes('**2 voices**'));
  assert.ok(md.indexOf('### English') < md.indexOf('### Tiếng Việt'));
  assert.ok(md.includes('[Tech newsletter brief](voices/tech-newsletter-brief/VOICE.md)'));
  assert.ok(!md.includes('Draft one'));
  assert.ok(renderList([ready]).includes('**1 voice**'));
});

test('splice replaces only the generated block', () => {
  const readme = 'a\n<!-- VOICES:START -->\nold\n<!-- VOICES:END -->\nb';
  assert.equal(splice(readme, 'new'), 'a\n<!-- VOICES:START -->\nnew\n<!-- VOICES:END -->\nb');
  assert.throws(() => splice('none', 'x'));
});
