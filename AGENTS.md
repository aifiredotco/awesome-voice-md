# AGENTS.md: build awesome-voice-md

You are building a public collection of `VOICE.md` files for AI Fire. Work through the plan below without asking, one step at a time, and commit and push after each step.

## Why this exists

- `VoltAgent/awesome-design-md` (a collection of DESIGN.md files that make agents build UI in a given style) reached about 142,000 stars in 8 months. People want one file they can drop into a project to make AI output look right.
- The same need exists for writing, and it is bigger for AI Fire's readers (newsletter writers, marketers, creators). Tools that remove AI tells from finished text are very popular (`blader/humanizer` has about 82,000 stars), but no good collection tells an agent which voice to write in. The biggest VOICE.md repos have under 10 stars.
- The readers are mostly in the US, UK, Canada and Australia. So: be the best place to get a ready-made VOICE.md in English, plus a skill that makes one from your own writing. The repo leads readers to AI Fire's newsletter and product.aifire.co.

## Files

- `SPEC.md`: the format. Read it before writing any voice.
- `templates/VOICE.md`: blank file to copy.
- `voices/tech-newsletter-brief/VOICE.md`: the finished example. **This is the quality bar.** Match its depth, its concreteness and its length.
- `voices/<slug>/VOICE.md`: one folder per voice.
- `skills/voice-md/`: the skill that writes a VOICE.md from someone's own writing.
- `scripts/lib.mjs`, `scripts/build-readme.mjs`, `tests/`: the checker and the README builder. `npm test` and `npm run build` must pass before every commit.
- `docs/index.html`: the public search page at https://aifiredotco.github.io/awesome-voice-md/. It reads `docs/voices.json`, which `npm run build` writes. When you add a voice, also add its slug to the right group in `GROUPS` in `scripts/lib.mjs`, or it shows under "More".
- `README.md`: public. Only the block between `<!-- VOICES:START -->` and `<!-- VOICES:END -->` is generated; edit the rest only when a step below says so.

## The plan

### Step 1: the first 12 voices (done)

Write these, one commit per voice (`Add voice: <name>`). Set `status: ready` only when the voice is finished.

English:

| slug | name | for |
|---|---|---|
| `tech-newsletter-brief` | Tech newsletter brief | done, the example |
| `founder-linkedin` | Founder LinkedIn post | a founder sharing a lesson or a result, first person, no "humble brag" |
| `x-explainer-thread` | X explainer thread | a 5 to 8 post thread that teaches one thing |
| `youtube-short-script` | Short video script | a 30 to 60 second script: hook, 3 beats, one call to action, with on-screen text lines |
| `plain-help-docs` | Plain help docs | step-by-step help pages for non-technical users |
| `honest-sales-email` | Honest sales email | a cold or launch email that is clear about the offer and the price, no pressure tricks |
| `saas-landing-page` | SaaS landing page | hero, benefits, proof, FAQ, call to action |
| `product-launch-post` | Product launch post | a launch announcement for a newsletter, blog or social post |

Vietnamese (write the whole file in Vietnamese except the seven headings, which stay in English so the checker finds them):

| slug | name | for |
|---|---|---|
| `vi-tech-newsletter` | Bản tin công nghệ | bản tin email ngắn, nhiều số liệu, đọc trên điện thoại |
| `vi-fanpage-ai-news` | Bài fanpage tin AI | bài Facebook về một tin AI: tiêu đề có số liệu, 3 đến 5 đoạn ngắn, kết bằng câu hỏi hoặc hành động |
| `vi-short-video-script` | Kịch bản video ngắn | kịch bản TikTok/Reels 30 đến 60 giây, có chữ trên màn hình |
| `vi-sales-email` | Email bán hàng | email giới thiệu sản phẩm rõ giá, rõ lợi ích, không ép mua |

For Vietnamese voices, the "Never use" list must include the AI-sounding Vietnamese phrases (for example "trong bối cảnh", "không chỉ... mà còn" used everywhere, "hãy cùng khám phá", "đột phá", "cách mạng hoá") and the English loanwords this voice avoids.

### Step 2: the voice-md skill (done)

Build `skills/voice-md/SKILL.md` (Claude Code skill format, with `name` and `description` front matter):

- Input: 5 to 10 pieces the user wrote (pasted text, files or links to their own pages).
- It reads them, measures sentence length, paragraph length, common openings and endings, words they use often, words they never use, and formatting habits.
- It asks at most 2 questions (who the reader is, where the text will be published).
- Output: a `VOICE.md` that follows `SPEC.md` exactly, with section 6 built from a real passage of theirs ("Before" = how a generic AI would write the same facts, "After" = their own style).
- Include `skills/voice-md/README.md` with install steps for Claude Code (copy the folder to `.claude/skills/` or `~/.claude/skills/`) and one example run.
- Update the "Make a VOICE.md from your own writing" section of README.md to point at the skill once it works.

Test the skill on four English voices (`founder-linkedin`, `honest-sales-email`, `product-launch-post`, `x-explainer-thread`): give it the After passages as "your writing" and check that the file it makes passes `npm run build`.

### Step 3: grow to 50 voices (done)

Keep adding voices until there are 50 ready ones. Every new voice is in English. The 4 Vietnamese voices from Step 1 stay as they are; do not add more. Good areas: B2B cold email, podcast show notes, course lesson, internal update to a team, customer support reply, changelog, case study, job post, Reddit post, YouTube long-form script, webinar invite, Amazon or Shopify product description, App Store description, review reply, Substack essay. Check the list first so no two voices overlap; if two would sound almost the same, write one.

After every 10 new voices, re-read the README top to bottom and fix anything that is no longer true (for example the "Work in progress" note).

## Writing rules

- **Rules must be checkable.** "Most sentences under 20 words" is a rule. "Be engaging" is not.
- **Voices are styles, not people.** Never name a real person or company as the voice, and never write "write like X".
- **Examples are invented.** Before-and-after passages use made-up products, people and numbers. Never real claims about real companies.
- **The Before must look like real AI output**: hype words, filler, vague claims, the usual AI tells. The After keeps the same facts.
- **No two voices with the same skeleton.** Each section 4 skeleton must fit its format.
- Keep each file under about 250 lines.
- Plain English in all repo text. No hype in the README either.
- English voices use US English: US spelling (color, canceled, gray), dates like "January 14, 2027", prices in $, distances in feet and miles.

## Never

- Never put secrets, tokens or personal data in the repo.
- Never star, fork, open issues or pull requests on other repos, or post anywhere to promote this one.
- Never change `LICENSE`, the "From AI Fire" section of README.md, or this file's "Never" list.
- Never touch other AI Fire repos or product.aifire.co. The waitlist page for this product is built separately by the owner.
- Never force-push. If a push is rejected, `git pull --rebase`, run the checks again, then push.

## Each commit

```bash
npm test
npm run build
git add -A
git commit -m "Add voice: <name>"   # or a short line saying what changed
git push
```

If something blocks you (a check you cannot make pass, a rule that seems wrong), write it in `docs/blocked.md` with the date, skip that item, and carry on with the next one.
