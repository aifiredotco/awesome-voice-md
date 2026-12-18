# Awesome VOICE.md

**Give your AI agent a writing voice, not just a task.** Copy a `VOICE.md` into your project, tell Claude Code, Codex, Cursor or any agent to follow it, and every draft comes out in the same voice: the same sentence length, the same words, the same structure, and none of the words that make text sound AI-written.

**[Browse all voices, see each before and after, and copy one in a click →](https://aifiredotco.github.io/awesome-voice-md/)**

<p align="center"><img src="assets/before-after.png" width="860" alt="The same LinkedIn post twice. Left, a typical AI draft full of hype words and no numbers. Right, the same facts written with the Founder LinkedIn VOICE.md: it opens with a price change from $19 to $29 and 112 of 340 customers lost, then says what happened, one lesson and one question."></p>

> **Status.** The format, the voice-md skill and 50 voices are here: 46 in English and 4 in Vietnamese. Watch or star the repo to get updates.

## What is VOICE.md?

A plain markdown file that tells an AI agent *how to write*. Your `AGENTS.md` or `CLAUDE.md` says what to build. `DESIGN.md` says how it should look. `VOICE.md` says how it should sound.

| File | Tells the agent |
|---|---|
| `AGENTS.md` / `CLAUDE.md` | How to work on the project |
| `DESIGN.md` | How the UI should look |
| **`VOICE.md`** | **How the writing should sound** |

Tools that strip "AI tells" from a finished draft fix the output after the fact. A VOICE.md works before the first word: it gives the agent rules to write by.

## How to use it

1. Pick a voice below and copy its `VOICE.md` into your project folder.
2. Add one line to your `CLAUDE.md` or `AGENTS.md`:

   ```text
   When you write any text for readers, follow VOICE.md.
   ```

3. Ask for the draft as usual. Each voice ends with prompts you can paste.

No install, no API key. It works in any chat too: paste the file, then your request.

## Voices

<!-- VOICES:START -->
**50 voices** ready to use.

### English

| Voice | Use it for | What it sounds like |
|---|---|---|
| [About page and bio](voices/about-page/VOICE.md) | about page, short bio, speaker page, profile | An About page for a small business or freelancer, plus 3 third-person bios of set lengths. |
| [App store listing](voices/app-store-description/VOICE.md) | app store, google play, mobile app listing | A store page that says what the app does in three lines and states the price and cancel steps plainly. |
| [B2B outreach email](voices/b2b-outreach-email/VOICE.md) | cold outreach, first-touch email, sales development | A first cold email to one named person, asking for a short call, with no price and one follow-up. |
| [Changelog and release notes](voices/changelog/VOICE.md) | release notes, changelog, in-app what's new | Dated lists of small product changes, one line each, grouped by type, past tense. |
| [Community guidelines](voices/community-guidelines/VOICE.md) | community rules page, pinned welcome post, forum rules, paid membership rules | Specific, checkable rules with a stated consequence, for members who read them once. |
| [Community post (Reddit, forums)](voices/reddit-post/VOICE.md) | Reddit, forum post, online community, Hacker News, Discord | Plain text posts for communities that dislike marketing: a result, a question, specifics. |
| [Comparison article (X vs Y)](voices/comparison-post/VOICE.md) | blog post, buyer's guide, tool review | Compares two or three tools so a reader can pick one in a minute, with dated prices and tested claims. |
| [Conference talk proposal](voices/talk-proposal/VOICE.md) | call for proposals, conference submission, meetup talk pitch | Title, abstract and reviewer notes that state a claim, a result with a number and what attendees take away. |
| [Cover letter](voices/cover-letter/VOICE.md) | cover letter, job application email, application follow-up | Short US application letters that match two job requirements to two checkable results. |
| [Customer case study](voices/case-study/VOICE.md) | case study, customer story, website | Customer stories where every number has a baseline, a time period and a source. |
| [Customer support reply](voices/customer-support-reply/VOICE.md) | support email, chat reply, help desk ticket | One-to-one replies that state the answer first, give a real time, and apologize once only if at fault. |
| [Ecommerce product description](voices/ecommerce-product-description/VOICE.md) | product listing, online store, marketplace listing | Spec-backed listings for physical products: title, five bullets, short description, specs line. |
| [Event recap post](voices/event-recap-post/VOICE.md) | blog post, newsletter, conference recap, trade show recap | Takeaways from a conference or meetup, written for people who could not attend. |
| [FAQ page](voices/faq-page/VOICE.md) | faq page, support page, event page | A standalone FAQ where each answer opens with yes, no or the fact, and hard questions are included. |
| [Founder LinkedIn post](voices/founder-linkedin/VOICE.md) | LinkedIn post, founder update, lessons-learned post | First-person founder posts that open with a number, tell what happened and end on one lesson. |
| [Hands-on product review](voices/product-review-article/VOICE.md) | product review, blog, newsletter, affiliate site | First-person reviews of one product, with test results, flaws, a stated price date and a disclosure. |
| [Honest sales email](voices/honest-sales-email/VOICE.md) | cold email, launch email, product announcement | A sales email that states the offer and the price plainly, with no pressure tricks. |
| [How-to blog post](voices/how-to-blog-post/VOICE.md) | blog, tutorial article, search content | Search-friendly tutorial that answers one "how to" question, with the answer first. |
| [Instagram caption](voices/instagram-caption/VOICE.md) | Instagram caption, carousel post, small brand social post | Photo and carousel captions where line 1 works before "more" and every post asks for one action. |
| [Interface microcopy](voices/ux-microcopy/VOICE.md) | buttons, error messages, empty states, toasts, dialogs | Short interface strings: buttons, labels, errors, empty states, dialogs and toasts. |
| [Job post](voices/job-post/VOICE.md) | job listing, careers page, hiring post | Job listings for small companies: pay range up front, real tasks, true requirements, clear hiring steps. |
| [Meeting recap email](voices/meeting-recap-email/VOICE.md) | meeting follow-up, client email, cross-team email | Decisions, owners and dates from a meeting, sent within a day so everyone can confirm them. |
| [Monthly investor update](voices/investor-update/VOICE.md) | investor email, adviser update, monthly founder report | A founder's monthly email to investors: same metrics in the same order, bad numbers first-hand, clear asks. |
| [Newsletter essay](voices/newsletter-essay/VOICE.md) | newsletter essay, subscriber letter, long-form post | A personal 800 to 1,500 word essay for subscribers, built around one argument and its best objection. |
| [Nonfiction book blurb](voices/book-blurb/VOICE.md) | back cover, book store description, ebook listing | Back-cover and store copy for practical nonfiction that names the problem and lists concrete outcomes. |
| [Nonprofit donation email](voices/fundraising-email/VOICE.md) | donation appeal, year-end appeal, donor email | A small nonprofit's donation ask: one need, one person, plain amounts, no guilt, no false deadline. |
| [Online course lesson](voices/course-lesson/VOICE.md) | online course, self-paced lesson, training module | One written lesson with one idea, a worked example, an exercise and a self-check. |
| [Outage and incident notice](voices/incident-notice/VOICE.md) | status page, customer email, outage notice, billing error notice | Dated, plain updates when a service is down or wrong, with who was hit and what to do. |
| [Pitch deck slides](voices/pitch-deck-copy/VOICE.md) | pitch deck, investor deck, partner deck | Slide-by-slide deck copy: one claim per slide, every number sourced or marked as an estimate. |
| [Plain help docs](voices/plain-help-docs/VOICE.md) | help center, how-to article, support guide | Numbered, one-action-per-step help pages for people who are not technical. |
| [Plain press release](voices/press-release/VOICE.md) | press release, news release, company news page | A news release a reporter can judge in 10 seconds: who did what, with a number, then proof. |
| [Podcast show notes](voices/podcast-show-notes/VOICE.md) | podcast episode page, podcast app description, show notes | Plain episode notes with a title that names the lesson, timestamps that state takeaways, and one ask. |
| [Product launch post](voices/product-launch-post/VOICE.md) | launch announcement, blog post, newsletter, social post | Plain launch announcements that state what, who, price and date, and list the limits. |
| [Property listing](voices/real-estate-listing/VOICE.md) | home for sale, rental listing, listing site | Fact-first home and rental listings that describe the property, not the buyer, in fair-housing terms. |
| [Public review reply](voices/review-reply/VOICE.md) | review reply, map listing, local business | Short public replies from a local business owner to customer reviews, written for the next customer. |
| [Review and testimonial request](voices/testimonial-request-email/VOICE.md) | testimonial request, review request, customer quote, follow-up email, text message | Asks a happy customer for an honest review or quote, with 3 prompts, 3 minutes, and an easy no. |
| [SaaS landing page](voices/saas-landing-page/VOICE.md) | landing page, product page, hero section, FAQ, call to action | Plain landing page copy: one promise, three outcomes, real proof, honest answers to doubts. |
| [Short video script](voices/youtube-short-script/VOICE.md) | youtube shorts, reels, tiktok, short video | Timed 30 to 60 second scripts with a hook, three beats and one call to action. |
| [Sponsor message (newsletter or podcast)](voices/sponsor-message/VOICE.md) | newsletter sponsor slot, podcast ad read, creator sponsorship | A paid sponsor slot in the creator's own voice, labeled up front, with one offer and its real terms. |
| [Tech newsletter brief](voices/tech-newsletter-brief/VOICE.md) | newsletter, email digest, news roundup | Short, numbers-first news items for busy readers who skim on a phone. |
| [Text message to customers](voices/sms-marketing-text/VOICE.md) | SMS, app push, appointment reminder, order update | One-fact texts from a small business to opted-in customers, under 160 characters. |
| [Webinar invite](voices/webinar-invite/VOICE.md) | webinar invite, event page, email invitation, workshop announcement | Invites to a live online session that state the skill, the time zones, the audience and the replay terms. |
| [Weekly team update](voices/internal-team-update/VOICE.md) | team update, status email, chat post | A weekly written update from a team lead, with bad news first, numbers and named owners. |
| [Welcome email](voices/welcome-email/VOICE.md) | welcome email, onboarding email, newsletter signup, new account | First email after signup: delivers what was promised, sets the schedule, asks one question. |
| [X explainer thread](voices/x-explainer-thread/VOICE.md) | X thread, social explainer, teaching post | A 5 to 8 post thread that teaches one idea, one point per post. |
| [YouTube video script (long)](voices/youtube-long-script/VOICE.md) | YouTube tutorial, explainer video, screen recording, talking head | Chaptered 8 to 15 minute scripts with timestamps, a pattern break every 60 to 90 seconds. |

### Tiếng Việt

| Voice | Use it for | What it sounds like |
|---|---|---|
| [Bài fanpage tin AI](voices/vi-fanpage-ai-news/VOICE.md) | bài Facebook, fanpage, tin AI | Bài Facebook ngắn về một tin AI, tiêu đề có số liệu, kết bằng câu hỏi hoặc việc làm được ngay. |
| [Bản tin công nghệ](voices/vi-tech-newsletter/VOICE.md) | bản tin email, điểm tin công nghệ, email digest | Bản tin email ngắn, nhiều số liệu, đọc nhanh trên điện thoại, mỗi tin có việc nên làm tiếp. |
| [Email bán hàng](voices/vi-sales-email/VOICE.md) | email bán hàng, email giới thiệu sản phẩm, email chăm sóc khách hàng | Email giới thiệu sản phẩm nói rõ giá, rõ lợi ích, nói cả ai không nên mua, không ép mua. |
| [Kịch bản video ngắn](voices/vi-short-video-script/VOICE.md) | kịch bản TikTok, kịch bản Reels, video dọc 30-60 giây | Kịch bản chia theo giây, lời đọc nói chuyện kèm chữ trên màn hình, một vấn đề một cách làm một kết quả. |
<!-- VOICES:END -->

## What's inside each VOICE.md

| # | Section | What it fixes |
|---|---|---|
| 1 | Voice and reader | Who reads it and 3 to 5 traits of the voice |
| 2 | Sentences | Length, rhythm, how to open and close |
| 3 | Words | Words to use, and words this voice never uses |
| 4 | Structure and formatting | A skeleton the agent fills in, plus rules for lists, bold, emoji and links |
| 5 | Do and don't | Concrete rules you can check a draft against |
| 6 | Before and after | The same facts as a typical AI draft and in this voice |
| 7 | Prompts for your agent | Ready-to-paste prompts |

The full format is in [SPEC.md](SPEC.md). A blank file to start from is in [templates/VOICE.md](templates/VOICE.md).

## Make a VOICE.md from your own writing

The [voice-md skill](skills/voice-md) reads 5 to 10 things you wrote and turns them into your own VOICE.md. It measures your sentence length, paragraph length, openings, endings and formatting habits, and lists the AI-sounding words you never use, so the rules come from your writing, not from a template.

1. Copy `skills/voice-md` to `.claude/skills/` in your project or to `~/.claude/skills/`.
2. In Claude Code, ask: `Make a VOICE.md from my writing.` and paste or attach your pieces.

Install steps and an example run are in [skills/voice-md/README.md](skills/voice-md/README.md).

## Rules for this collection

- **Voices are styles, not people.** No voice copies a real person or a named company's voice, and no file says "write like [name]".
- **Examples are made up.** Before-and-after passages use invented products and numbers.
- **Every voice is checked.** `npm test` and `npm run check` must pass, and each file has all seven sections and a real before-and-after.

## Add a voice

Copy `templates/VOICE.md` to `voices/<your-slug>/VOICE.md`, fill in every section, set `status: ready`, run `npm run build`, and open a pull request. See [CONTRIBUTING.md](CONTRIBUTING.md).

## From AI Fire

This collection is made by [AI Fire](https://www.aifire.co/?utm_source=github&utm_medium=readme&utm_campaign=awesome-voice-md), a daily AI newsletter and a home for Claude skills and templates for non-coders.

- More free tools: [product.aifire.co](https://product.aifire.co/?utm_source=github&utm_medium=readme&utm_campaign=awesome-voice-md)
- One new AI product a day: [1 Product a Day](https://github.com/aifiredotco/1-product-a-day)

## License

[CC0 1.0](LICENSE). Use, copy and change the voices for anything, no credit needed.
