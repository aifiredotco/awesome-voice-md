// Shared helpers: read a VOICE.md, check it, and render the list in README.md.

export const HEADINGS = [
  '1. Voice and reader',
  '2. Sentences',
  '3. Words',
  '4. Structure and formatting',
  '5. Do and don\'t',
  '6. Before and after',
  '7. Prompts for your agent',
];
export const REQUIRED = ['name', 'slug', 'language', 'use_for', 'status', 'summary'];
export const LANGUAGES = { en: 'English', vi: 'Tiếng Việt' };
export const STATUSES = ['draft', 'ready'];

export function parseVoice(text) {
  const src = text.replace(/\r\n/g, '\n');
  const fm = src.match(/^---\n([\s\S]*?)\n---\n/);
  const meta = {};
  if (fm) {
    for (const line of fm[1].split('\n')) {
      const m = line.match(/^([a-z_]+):\s*(.*)$/);
      if (!m) continue;
      let v = m[2].trim();
      if (v.startsWith('[') && v.endsWith(']')) v = v.slice(1, -1).split(',').map(s => s.trim()).filter(Boolean);
      else v = v.replace(/^["']|["']$/g, '');
      meta[m[1]] = v;
    }
  }
  const content = fm ? src.slice(fm[0].length) : src;
  const headings = [...content.matchAll(/^## (.+)$/gm)].map(m => m[1].trim());
  const after = content.split(/^## 6\. Before and after$/m)[1]?.split(/^## /m)[0] ?? '';
  return { meta, headings, beforeAfter: after };
}

export function checkVoice(voice, folder) {
  const errs = [];
  const { meta } = voice;
  for (const k of REQUIRED) {
    if (meta[k] === undefined || meta[k] === '' || (Array.isArray(meta[k]) && !meta[k].length)) errs.push(`missing front matter field: ${k}`);
  }
  if (meta.slug && meta.slug !== folder) errs.push(`slug "${meta.slug}" does not match folder "${folder}"`);
  if (meta.language && !LANGUAGES[meta.language]) errs.push(`language must be one of ${Object.keys(LANGUAGES).join(', ')}`);
  if (meta.status && !STATUSES.includes(meta.status)) errs.push(`status must be one of ${STATUSES.join(', ')}`);
  if (meta.use_for && !Array.isArray(meta.use_for)) errs.push('use_for must be a list like [newsletter, email]');
  const missing = HEADINGS.filter(h => !voice.headings.includes(h));
  if (missing.length) errs.push(`missing section(s): ${missing.join('; ')}`);
  else {
    const order = HEADINGS.map(h => voice.headings.indexOf(h));
    if (order.some((p, i) => i && p < order[i - 1])) errs.push('sections are out of order');
  }
  if (!/\*\*Before\*\*/.test(voice.beforeAfter)) errs.push('section 6 needs a **Before** example');
  if (!/\*\*After\*\*/.test(voice.beforeAfter)) errs.push('section 6 needs an **After** example');
  return errs;
}

const cell = s => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');

export function renderList(voices) {
  const ready = voices.filter(v => v.meta.status === 'ready');
  const out = [`**${ready.length} voice${ready.length === 1 ? "" : "s"}** ready to use.`, ''];
  for (const [code, label] of Object.entries(LANGUAGES)) {
    const group = ready.filter(v => v.meta.language === code).sort((a, b) => a.meta.name.localeCompare(b.meta.name));
    if (!group.length) continue;
    out.push(`### ${label}`, '', '| Voice | Use it for | What it sounds like |', '|---|---|---|');
    for (const v of group) {
      out.push(`| [${cell(v.meta.name)}](voices/${v.meta.slug}/VOICE.md) | ${cell(v.meta.use_for.join(', '))} | ${cell(v.meta.summary)} |`);
    }
    out.push('');
  }
  return out.join('\n').trimEnd();
}

export function splice(readme, block, name = 'VOICES') {
  const start = `<!-- ${name}:START -->`;
  const end = `<!-- ${name}:END -->`;
  const a = readme.indexOf(start);
  const b = readme.indexOf(end);
  if (a < 0 || b < a) throw new Error(`README.md is missing the ${start} / ${end} markers`);
  return readme.slice(0, a + start.length) + '\n' + block + '\n' + readme.slice(b);
}
