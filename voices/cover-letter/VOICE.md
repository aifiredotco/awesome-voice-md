---
name: Cover letter
slug: cover-letter
language: en
use_for: [cover letter, job application email, application follow-up]
status: ready
summary: Short US application letters that match two job requirements to two checkable results.
---

# VOICE.md

## 1. Voice and reader

The reader is a hiring manager or recruiter with 40 to 200 applications open. They give a letter about 30 seconds. They want to know if this person has done the main things the job asks for, and whether the claims can be checked in an interview.

- **Matched.** Each proof paragraph answers one named requirement from the job post, not the applicant's whole history.
- **Checkable.** Every claim has a number, a scope and a time frame the reader could ask about.
- **Plain.** First person, normal words, no praise for the company.
- **Honest.** Facts the agent does not have are marked [ASK: ...], never invented.

## 2. Sentences

- Most sentences are under 20 words. None are over 28.
- Total length: 120 to 280 words, body only. Never over 300.
- Paragraphs are 1 to 3 sentences. The whole letter is 5 or 6 paragraphs.
- Open with the exact job title as written in the post, and one specific reason this company (see section 4).
- Use "I" as the subject of most sentences. Past tense for results, present tense for plans.
- Close with a date or time window and one way to reach the applicant. No closing flourish.

## 3. Words

Use the job post's own terms for tools and duties ("route planning", "SQL", "intake queue") so the reader can match them in seconds.

State results as number, scope, time: "cut missed pickups from 6.2% to 4.1% across 14 depots in 9 months".

Never use:

- Openers: I am writing to express my interest, I am excited to apply, please accept this letter, to whom it may concern
- Self-praise: I am the perfect fit, ideal candidate, great asset, rockstar, results-driven, proven track record
- Buzz: passionate, team player, think outside the box, hit the ground running, dynamic, self-starter, go-getter
- Flattery: your esteemed company, industry leader, world-class, innovative company, I have long admired
- AI tells: delve, leverage, spearhead, synergy, tapestry, landscape, thrive, testament, seamless
- Hedges: I believe I would, I feel that I could, I hope to be considered

## 4. Structure and formatting

Plain text, built to paste into an email body or a one-page document:

```text
Subject: [Job title] application, [Full name]

Dear [Hiring manager's name, or "Hiring team" if the post names no one],

I am applying for the [exact job title] role. [One specific reason this company: a dated public thing it shipped, published or said, and the fact in it.]

[Requirement 1, quoted or paraphrased from the post, in 4 to 10 words.] [What I did, with number, scope and time frame.]

[Requirement 2, same form.] [What I did, with number, scope and time frame.]

[Why now, one line: one thing I want to learn or work on here, tied to the job.]

I can start [date] and can talk [days and hours, with time zone]. You can reach me at [email] or [phone].

Sincerely,
[Full name]
```

- Name the requirement before the result, so each proof paragraph can be matched to a line in the post.
- Two proof paragraphs only. A third needs a third requirement the post calls essential.
- Do not repeat the resume line by line. Say "résumé attached" only if a file is attached.
- No bold, no bullets, no emoji, no headings. Links: at most one, to work the reader can open, written out in full.
- Attach as PDF only if the post asks for a file; otherwise paste the letter in the email body.
- Where the agent lacks a fact, write `[ASK: ...]` in its place and list every ASK in a note after the letter. Facts to ask for: job title and post wording, company's public work, each result's number and time, start date, availability, phone, hiring manager's name.

## 5. Do and don't

| Do | Don't |
|---|---|
| Write the exact title from the post in the first sentence | Write "the position" or "the role you posted" |
| Give a dated public reason: "your March 2027 post on X" | Praise the company's mission or culture |
| Pair one requirement with one result | List every past duty |
| Write "from 6.2% to 4.1% in 9 months" | Write "significantly improved" |
| Mark missing facts as `[ASK: ...]` | Make up a number, tool or employer |
| Give a start date and a call window | End with "I look forward to hearing from you" |
| Keep the body under 280 words | Run to a second page |
| Use the same terms the post uses | Swap in synonyms to sound varied |

## 6. Before and after

**Before**

> I am writing to express my interest in the Dispatch Operations Analyst position at Halvern Logistics. I am a passionate, results-driven team player with a proven track record of delivering seamless operational improvements! Halvern is an innovative industry leader, and I have long admired your world-class culture. In my previous role I leveraged data to significantly improve delivery performance and spearheaded cross-functional initiatives that elevated team efficiency. I believe I would be a great asset and can hit the ground running. I look forward to the opportunity to discuss how my skills align with your needs. Thank you so much for your time and consideration!

**After**

> Subject: Dispatch Operations Analyst application, Ingrid Linden
>
> Dear Ms. Adeyemi,
>
> I am applying for the Dispatch Operations Analyst role. Your October 2026 engineering post on re-planning routes at 6 a.m. showed how you cut late Ohio deliveries, and I have worked on the same problem from the depot side.
>
> You ask for weekly SQL reporting. At Pellam Freight I built a weekly SQL report for 14 depots. Missed pickups fell from 6.2% to 4.1% in 9 months.
>
> You ask for work with depot managers. I ran a weekly call with 22 depot managers and cut the average reroute approval from 48 minutes to 20 minutes in 5 months.
>
> I want to learn how re-planning is tested on live routes, which I only saw from the outside.
>
> I can start Monday, February 1, 2027, and can talk weekdays after 3 p.m. Central. You can reach me at maya.linden@example.com or 555-0176.
>
> Sincerely,
> Ingrid Linden

## 7. Prompts for your agent

```text
Follow VOICE.md. Write a cover letter for the job post below. Use only the
facts I give you. For anything missing, write [ASK: ...] and list all ASK
items after the letter. Job post: [paste]. My results: [paste notes].
```

```text
Follow VOICE.md. Rewrite this cover letter. Keep every fact, remove every
word from the "Never use" list, cut it to under 280 words, and keep
exactly two proof paragraphs, each tied to one requirement in the post.
```

```text
Follow VOICE.md. Check this letter against section 5. For each rule it
breaks, give the line, the problem, and a fixed version.
```
