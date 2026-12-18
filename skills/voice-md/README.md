# voice-md skill

Give Claude Code 5 to 10 pieces you wrote, and it writes a `VOICE.md` for your own voice, in the format in [SPEC.md](../../SPEC.md). Every number in the file comes from your writing: sentence length, paragraph length, how often you use "I", "you", numbers, emoji or bold, and which AI-sounding words you never use.

## Install

You need Claude Code. Node 18 or newer lets the skill measure your writing with `measure.mjs`; without Node it counts by hand on 3 pieces.

Copy this folder into your skills folder:

```bash
# for one project
mkdir -p .claude/skills && cp -r skills/voice-md .claude/skills/

# for every project
mkdir -p ~/.claude/skills && cp -r skills/voice-md ~/.claude/skills/
```

Start a new Claude Code session so it picks up the skill.

## Use it

```text
Make a VOICE.md from my writing. Here are 6 of my newsletter issues: [paste them, attach files, or give links to your own pages].
```

The skill asks at most 2 questions (who reads it, where it is published), measures your pieces, writes `VOICE.md` into your project, writes one short test piece with it, and tells you what it found.

## Example run

Input: 5 short pieces by one writer (a LinkedIn post, a sales email, a launch post, a thread and a newsletter item, 742 words in total). Answers: "freelancers and small-business owners in the US", "my weekly email and LinkedIn".

What `measure.mjs` reported:

```text
SENTENCES (words per sentence)
  median 10   75th percentile 14   90th 18   longest 25
PARAGRAPHS (sentences per paragraph)
  median 2   90th 4   one-sentence paragraphs: 35%
HABITS (per 1,000 words)
  "I" 10.8   "we/our" 1.3   "you/your" 35.0   contractions 4.0   numbers 72.8
  ! 0.0   ? 1.3   dashes 1.3   ellipses 0.0   emoji 0.0   hashtags 0.0
```

What the skill told the writer:

```text
Saved VOICE.md (118 lines). 742 words in 5 mixed formats, so the numbers are rough.
Your voice: most sentences under 15 words, none over 25. Paragraphs of 1 to 4 sentences.
Your habit: a number in the first line, and a line on what the product does not do.
Section 6 quotes your launch post. Check it before you share the file.
Add to CLAUDE.md: "When you write any text for readers, follow VOICE.md."
```

The test piece it wrote with the new file:

```text
Late invoices cost me $1,400 last year. I now send a reminder on day 1, not day 30.
It takes 2 minutes. It does not fix clients who never pay. Which of your clients pays late?
```

## Files

- `SKILL.md`: the steps the agent follows.
- `measure.mjs`: counts sentence and paragraph length, habits, common openings, most used words and AI-sounding words. It reads text only. Run it yourself with `node measure.mjs your-pieces/*`.
