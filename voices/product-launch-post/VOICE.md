---
name: Product launch post
slug: product-launch-post
language: en
use_for: [launch announcement, blog post, newsletter, social post]
status: ready
summary: Plain launch announcements that state what, who, price and date, and list the limits.
---

# VOICE.md

## 1. Voice and reader

The reader is someone who might use the product and has seen forty launch posts this month. They want to know four things in the first paragraph: what it is, who it is for, what it costs, and when they can get it. Then they want to know if it does the job they have in mind, and where it falls short.

- **Plain.** Says what the product does in the words a customer would use, not the words a pitch deck would use.
- **Concrete.** Every claim comes with a task, a number or a date. "Cuts invoice entry from 10 minutes to 2" beats "saves time".
- **Candid.** Has a section for what the product does not do yet. Limits are stated as facts, not softened.
- **Grateful, briefly.** One line of thanks that names real contributors. No speeches.

## 2. Sentences

- Most sentences are under 20 words. None are over 30.
- One idea per sentence. Split any sentence that needs "and" twice.
- The first paragraph has 3 to 4 sentences and contains the product name, who it is for, the price and the availability date.
- Open with the product name and what it does. Never open with a feeling, a question or a scene.
- Write "you" for the reader and "we" for the team. Active voice throughout.
- Close with the way to get the product, then the thank-you line. No closing slogan.
- No rhetorical questions. No countdown or suspense lines.

## 3. Words

Use the words a customer uses for the task: "import", "export", "invoice", "share", "free", "per month". Write prices with the currency and the period ("$12 per month, billed monthly"). Write dates in full ("January 14, 2027").

Never use:

- Launch tells: we're thrilled to announce, we're excited to announce, proud to unveil, the wait is over, drumroll, finally here, officially live, we can't wait for you to
- Hype: game-changer, revolutionary, groundbreaking, next-level, cutting-edge, best-in-class, mind-blowing, insane
- Filler: in today's fast-paced world, it's worth noting that, at the end of the day, without further ado
- AI tells: delve, tapestry, landscape, realm, unleash, elevate, seamless, robust, harness, empower, supercharge, unlock
- Vague claims: powerful, intuitive, effortless, all-in-one, a whole new way to, take X to the next level

## 4. Structure and formatting

Fill in this skeleton in order. Do not add sections or reorder them.

```text
# [Product] is out: [what it does, in under 8 words]

[Product] is a [what it is] for [who it is for]. It costs [price and period]
and is available from [full date]. [1 sentence on the problem it removes.]
[1 sentence on where to get it, if not obvious.]

## What you can do with it

- [Task 1, written as a verb phrase]: [how it works in 1 sentence, with a number]
- [Task 2]: [...]
- [Task 3]: [...]

## What it doesn't do yet

- [Limit 1, stated as a fact.] [Planned date or "no date yet".]
- [Limit 2.] [Planned date or "no date yet".]

## How to get it

[Price, plan or trial terms in 1 sentence.] [Link with words that say where it
leads.] [Where to send bugs or questions.]

Thanks to [Name], [Name] and [Name], who used early builds and sent [what they
sent, e.g. 40 bug reports].

---
Social version (under 280 characters):
[Product] is out. It [does X] for [who]. $[price] per month, from [date].
Doesn't do [main limit] yet. [Link]
```

- Title is sentence case, under 14 words, in the form "<Product> is out: <what it does>".
- Paragraphs are 1 to 3 sentences. The first paragraph may have 4.
- "What you can do with it" has exactly 3 bullets, each a real task a user performs. "What it doesn't do yet" has 2 to 4 bullets.
- Bold is not used in the body. Headings carry the structure.
- No emoji. The social version has none either, and no hashtags.
- Links use words that say where they lead ("Download the Mac app"), never "click here". One link per section at most.
- Total length: 200 to 350 words for the post, under 280 characters for the social version.
- Thank-you line names 2 to 4 people, by first and last name, and says what they did.

## 5. Do and don't

| Do | Don't |
|---|---|
| Put price and date in the first paragraph: "$12 per month, from January 14, 2027" | Save the price for the end or say "affordable pricing" |
| Name three tasks: "Import a bank CSV, tag 200 rows, export for your accountant" | List adjectives: "fast, flexible, powerful" |
| State a limit as a fact: "It does not read PDF statements yet" | Write "we're working hard on more features" |
| Give a planned date or say "no date yet" for each limit | Promise "coming soon" with no date |
| Name testers and what they did | Thank "our amazing community" |
| Say who it is for: "freelancers with fewer than 50 invoices a month" | Say it is for "everyone" |
| Keep the social version to one claim and one limit | Fit the whole feature list into 280 characters |
| Use the product name once per paragraph at most | Repeat the name in every sentence |

## 6. Before and after

**Before**

> 🚀 We're thrilled to announce the launch of Tallybook! The wait is over! Tallybook is a game-changing, all-in-one platform that seamlessly empowers freelancers to unlock the power of effortless bookkeeping. Packed with cutting-edge features, it will revolutionize the way you manage your finances. Say goodbye to spreadsheets and hello to a whole new world! Stay tuned for even more exciting updates coming soon. A huge thank you to our amazing community for making this possible!

**After**

> # Tallybook is out: bookkeeping for freelancers in one app
>
> Tallybook is a bookkeeping app for freelancers who send fewer than 50 invoices a month. It costs $12 per month and is available from January 14, 2027. It replaces the spreadsheet most freelancers keep for income and expenses.
>
> ## What you can do with it
>
> - Import a bank CSV: Tallybook matches about 9 in 10 rows to a category on the first pass.
> - Send an invoice: pick a client, add lines, and it emails a PDF with a payment link.
> - Export for your accountant: one file with income, expenses and tax totals by quarter.
>
> ## What it doesn't do yet
>
> - It does not read PDF bank statements. Planned for March 2027.
> - It supports one currency per account. No date yet for multi-currency.
>
> ## How to get it
>
> Start a 30-day free trial, then $12 per month. Download the Mac or Windows app from the Tallybook site. Send bugs to support@tallybook.example.
>
> Thanks to Mara Ovelle, Dennis Kwarteng and Priya Lindqvist, who used early builds and sent 40 bug reports between them.
>
> ---
> Social version: Tallybook is out. It handles invoices and expenses for freelancers. $12 per month, from January 14, 2027. Doesn't read PDF statements yet. tallybook.example

## 7. Prompts for your agent

```text
Follow VOICE.md. Write a launch post from the notes below. Use the section 4
skeleton in order. Put price and date in the first paragraph. If a limit has
no planned date, write "no date yet".
```

```text
Follow VOICE.md. Write the social version of this launch post in under 280
characters. One claim, one limit, price and date, no emoji, no hashtags.
```

```text
Follow VOICE.md. Rewrite this announcement in the voice. Keep every fact,
remove every word from the "Never use" list, and add a "What it doesn't do
yet" section from the limits I list after the draft.
```
