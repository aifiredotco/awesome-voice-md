# VOICE.md format

Version: 0.1 (draft)

A VOICE.md is one markdown file with YAML front matter and seven sections, in this order, with these exact headings.

## Front matter

```yaml
---
name: Tech newsletter brief          # short human name
slug: tech-newsletter-brief          # same as the folder name, kebab-case
language: en                         # en or vi
use_for: [newsletter, email digest]  # where the voice fits
status: ready                        # draft or ready; only ready voices are listed
summary: Short, numbers-first news items for busy readers.  # one line
---
```

## Sections

| Heading | Must contain |
|---|---|
| `## 1. Voice and reader` | Who reads it, what they want, 3 to 5 traits with one line each on what the trait means in practice |
| `## 2. Sentences` | Length limits as numbers, rhythm, how to open and close |
| `## 3. Words` | Words to use; a "Never use" list that includes AI-sounding words |
| `## 4. Structure and formatting` | A fill-in skeleton in a code block; rules for paragraphs, lists, bold, emoji and links |
| `## 5. Do and don't` | 5 to 10 concrete, checkable pairs |
| `## 6. Before and after` | `**Before**` with a typical AI draft and `**After**` with the same facts in this voice |
| `## 7. Prompts for your agent` | 2 or 3 prompts in code blocks, each starting with "Follow VOICE.md." |

## Rules

- Rules must be checkable. "Sentences under 20 words" is a rule; "be engaging" is not.
- Before and after use the same facts, so only the voice changes. Products, people and numbers are invented.
- No voice imitates a real person or a named company. Describe the style instead.
- Keep a file under about 250 lines. An agent should be able to read it on every request.
- `language: en` means US English: US spelling, dates like "January 14, 2027", prices in $.
- A Vietnamese voice is written in Vietnamese, headings included in English so the checker can find them.

## Using it in a project

Put `VOICE.md` in the project root and add to `CLAUDE.md` or `AGENTS.md`:

```text
When you write any text for readers, follow VOICE.md.
```

To use more than one voice, name the files `VOICE.newsletter.md`, `VOICE.linkedin.md` and say which one to use in each request.
