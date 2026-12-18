#!/usr/bin/env node
// Measures writing habits in a set of samples, so a VOICE.md can use real numbers.
// Usage: node measure.mjs sample1.md sample2.txt ...   (or pipe text on stdin)
// Prints a plain report. Reads text only; never runs anything in the samples.
import { readFileSync } from 'node:fs';

const files = process.argv.slice(2);
const texts = files.length
  ? files.map(f => ({ name: f, text: readFileSync(f, 'utf8') }))
  : [{ name: 'stdin', text: readFileSync(0, 'utf8') }];

// Words that make text sound AI-written. The report says which ones the writer never uses.
const AI_WORDS = [
  'delve', 'tapestry', 'landscape', 'realm', 'unleash', 'elevate', 'seamless', 'seamlessly', 'robust',
  'harness', 'leverage', 'navigate', 'unlock', 'empower', 'supercharge', 'streamline', 'game-changer',
  'game-changing', 'revolutionary', 'revolutionize', 'groundbreaking', 'cutting-edge', 'next-level',
  'transformative', 'journey', 'embark', 'foster', 'pivotal', 'crucial', 'vibrant', 'testament',
  'in today\'s fast-paced world', 'it\'s worth noting', 'at the end of the day', 'in conclusion',
  'moreover', 'furthermore', 'additionally', 'excited to announce', 'thrilled to', 'dive into',
];
const STOP = new Set(('the a an and or but if of to in on at for with from by as is are was were be been being it its this that these those ' +
  'i you he she we they me him her us them my your our their not no so do does did have has had will would can could ' +
  'just than then there here what which who when where why how all any some more most other into out up about over also ' +
  "i'm it's don't that's you're we're i've isn't can't won't").split(' '));

const pct = (arr, p) => {
  if (!arr.length) return 0;
  const s = [...arr].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.floor((p / 100) * s.length))];
};
const words = s => s.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) ?? [];
const strip = t => t
  .replace(/^---\n[\s\S]*?\n---\n/, '')          // front matter
  .replace(/```[\s\S]*?```/g, '')                  // code blocks
  .replace(/!\[[^\]]*\]\([^)]*\)/g, '')            // images
  .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')         // links -> text
  .replace(/https?:\/\/\S+/g, '')
  .replace(/^\s*([-*_])(\s*\1){2,}\s*$/gm, '')   // horizontal rules
  .replace(/\*\*|__/g, '');                       // bold markers

const all = { sentences: [], paras: [], openers: {}, closers: [], counts: {}, chars: 0 };
const habit = { exclam: 0, question: 0, emdash: 0, ellipsis: 0, emoji: 0, bold: 0, italic: 0, bullets: 0, numbered: 0, headings: 0, hashtags: 0, firstI: 0, firstWe: 0, you: 0, contractions: 0, digits: 0 };
let totalWords = 0;

for (const { text } of texts) {
  const raw = text.replace(/\r\n/g, '\n');
  habit.bold += (raw.match(/\*\*[^*\n]+\*\*/g) ?? []).length;
  habit.italic += (raw.match(/(?<![*\w])[*_][^*_\n]+[*_](?![*\w])/g) ?? []).length;
  habit.bullets += (raw.match(/^\s*[-*•]\s+/gm) ?? []).length;
  habit.numbered += (raw.match(/^\s*\d+[.)/]\s+/gm) ?? []).length;
  habit.headings += (raw.match(/^#{1,6}\s/gm) ?? []).length;
  const body = strip(raw);
  habit.hashtags += (body.match(/(^|\s)#[\p{L}\d_]+/gu) ?? []).length;
  habit.emoji += (body.match(/\p{Extended_Pictographic}/gu) ?? []).length;
  habit.exclam += (body.match(/!/g) ?? []).length;
  habit.question += (body.match(/\?/g) ?? []).length;
  habit.emdash += (body.match(/—|--| – /g) ?? []).length;
  habit.ellipsis += (body.match(/…|\.\.\./g) ?? []).length;

  const paras = body.split(/\n\s*\n/).map(p => p.replace(/^\s*(?:#+\s+|[-*•]\s+|\d+[.)/]\s+|>\s?)/gm, '').trim()).filter(p => words(p).length > 2);
  for (const p of paras) {
    const sents = p.replace(/\n/g, ' ').match(/[^.!?…]+(?:[.!?…]+["'”’)]*|$)/g)?.map(s => s.trim()).filter(s => words(s).length) ?? [];
    all.paras.push(sents.length);
    for (const s of sents) {
      const w = words(s);
      all.sentences.push(w.length);
      const op = w.slice(0, 2).join(' ').toLowerCase();
      all.openers[op] = (all.openers[op] ?? 0) + 1;
    }
  }
  const lastPara = paras.at(-1);
  if (lastPara) all.closers.push(lastPara.replace(/\s+/g, ' ').slice(0, 120));

  for (const w of words(body)) {
    const lw = w.toLowerCase().replace(/’/g, "'");
    totalWords++;
    if (lw === 'i' || lw.startsWith("i'")) habit.firstI++;
    if (lw === 'we' || lw.startsWith("we'") || lw === 'our') habit.firstWe++;
    if (lw === 'you' || lw.startsWith("you'") || lw === 'your') habit.you++;
    if (/'(s|t|re|ve|ll|d|m)$/.test(lw)) habit.contractions++;
    if (/\d/.test(lw)) habit.digits++;
    if (!STOP.has(lw) && lw.length > 2 && !/\d/.test(lw)) all.counts[lw] = (all.counts[lw] ?? 0) + 1;
  }
}

const per1k = n => (totalWords ? ((n / totalWords) * 1000).toFixed(1) : '0');
const lowerAll = texts.map(t => strip(t.text).toLowerCase()).join('\n');
const used = AI_WORDS.filter(w => lowerAll.includes(w));
const never = AI_WORDS.filter(w => !lowerAll.includes(w));
const top = Object.entries(all.counts).sort((a, b) => b[1] - a[1]).slice(0, 25).map(([w, n]) => `${w} (${n})`);
const openers = Object.entries(all.openers).filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([w, n]) => `"${w}" (${n})`);

const out = [
  `Samples: ${texts.length}   Words: ${totalWords}   Sentences: ${all.sentences.length}   Paragraphs: ${all.paras.length}`,
  totalWords < 800 ? 'Note: under 800 words in total. Treat the numbers below as rough.' : '',
  '',
  'SENTENCES (words per sentence)',
  `  median ${pct(all.sentences, 50)}   75th percentile ${pct(all.sentences, 75)}   90th ${pct(all.sentences, 90)}   longest ${Math.max(0, ...all.sentences)}`,
  `  under 10 words: ${Math.round(100 * all.sentences.filter(n => n < 10).length / (all.sentences.length || 1))}%   over 25 words: ${Math.round(100 * all.sentences.filter(n => n > 25).length / (all.sentences.length || 1))}%`,
  'PARAGRAPHS (sentences per paragraph)',
  `  median ${pct(all.paras, 50)}   90th ${pct(all.paras, 90)}   one-sentence paragraphs: ${Math.round(100 * all.paras.filter(n => n === 1).length / (all.paras.length || 1))}%`,
  '',
  'HABITS (per 1,000 words)',
  `  "I" ${per1k(habit.firstI)}   "we/our" ${per1k(habit.firstWe)}   "you/your" ${per1k(habit.you)}   contractions ${per1k(habit.contractions)}   numbers ${per1k(habit.digits)}`,
  `  ! ${per1k(habit.exclam)}   ? ${per1k(habit.question)}   dashes ${per1k(habit.emdash)}   ellipses ${per1k(habit.ellipsis)}   emoji ${per1k(habit.emoji)}   hashtags ${per1k(habit.hashtags)}`,
  `  totals: bold ${habit.bold}   italic ${habit.italic}   bullets ${habit.bullets}   numbered items ${habit.numbered}   headings ${habit.headings}`,
  '',
  `COMMON SENTENCE OPENINGS: ${openers.join(', ') || 'none repeated'}`,
  `MOST USED WORDS: ${top.join(', ')}`,
  '',
  `AI-SOUNDING WORDS THE WRITER USES: ${used.join(', ') || 'none'}`,
  `AI-SOUNDING WORDS THE WRITER NEVER USES: ${never.join(', ')}`,
  '',
  'HOW EACH SAMPLE ENDS:',
  ...all.closers.map((c, i) => `  ${i + 1}. ${c}`),
];
console.log(out.filter((l, i) => l !== '' || out[i - 1] !== '').join('\n'));
