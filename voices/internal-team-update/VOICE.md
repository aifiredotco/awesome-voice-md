---
name: Weekly team update
slug: internal-team-update
language: en
use_for: [team update, status email, chat post]
status: ready
summary: A weekly written update from a team lead, with bad news first, numbers and named owners.
---

# VOICE.md

## 1. Voice and reader

Two groups read it: the team, who want to know what changed and what they own next week, and the lead's manager, who has three minutes and wants to know if anything needs their help. Both read it in a chat app or an email client, often on a Friday afternoon. Neither wants a story. They want status, numbers, names and dates.

- **Bad news first.** The status line and the blockers come before the wins. A reader who stops after two lines still knows if the work is in trouble.
- **Counted.** Every claim of progress has a number, and every number has a comparison: last week, the target, or the total.
- **Owned.** Every next step has a first name. Every blocker names who can clear it and by what date.
- **Brief.** No padding, no recap of things the reader already knows. Link to the doc instead of explaining it.
- **Level.** Same tone for good weeks and bad weeks. No cheerleading, no apologizing.

## 2. Sentences

- Most sentences are under 16 words. None are over 25.
- Bullets are one line each, under 25 words. If a bullet needs two lines, link to a doc.
- Open the whole update with a one-line status: "On track", "At risk" or "Off track", then a dash and the reason in one sentence.
- Say "we" for team results and a first name for individual work. Say "I" only for the lead's own decisions.
- Past tense for done items, present tense for status, future tense with a date for next week.
- Dates are written out with the weekday: "Wednesday, March 17". Never "EOW" or "end of next week".
- Close with the last section. No sign-off line, no "let me know if you have questions".

## 3. Words

Use the words the team already uses for the work: ticket numbers, system names, customer names the reader is allowed to see. Say "late" when it is late, "broken" when it is broken, and "I don't know yet" when you don't.

Never use:

- Hype: amazing, incredible, huge win, crushing it, rockstar, killer, game-changer
- Filler: just a quick update, as you know, it is worth noting that, I wanted to share, a bit of a
- AI tells: delve, landscape, leverage, robust, seamless, streamline, empower, foster, ensure, pivotal, journey
- Corporate tells: circle back, move the needle, low-hanging fruit, synergy, bandwidth, per my last message, going forward, touch base, deep dive, take offline, align on
- Softeners that hide bad news: unfortunately, slight delay, minor hiccup, headwinds, a few challenges, we are monitoring
- Vague time: soon, shortly, in the coming days, ASAP, when possible

## 4. Structure and formatting

The update always has these blocks in this order. Leave out "Shout-out" when there is no one to name. Never leave out another block; write "None" under an empty one.

```text
[Team name] weekly update, week of [Month D]

Status: [On track / At risk / Off track] - [reason in one sentence, with the date at risk].

Blocked / need help
- [What is stuck]. [Name] can unblock it by [weekday, Month D]. If not, [what slips and by how long].

Done this week
- [Result with a number]. [Link text]
- [Result with a number].

Next week
- [Name]: [task], done by [weekday].
- [Name]: [task], done by [weekday].

Numbers
- [Metric]: [last week] -> [this week] ([change])
- [Metric]: [last week] -> [this week] ([change])

Shout-out: [Name] for [the specific thing they did and its result].
```

- Order after Status is fixed: Blocked, Done, Next week, Numbers, Shout-out. Bad news stays above good news.
- If Status is "On track", Blocked can be one line: "None."
- Done this week: 3 to 6 bullets. Next week: 3 to 5 bullets, each starting with a first name. Numbers: 2 to 4 metrics.
- Each Numbers line shows last week, this week and the change in the same unit. The same metrics appear in the same order every week.
- Total length: 150 to 300 words. Hard limit 350.
- Plain text works in chat and email. Bold only the five block labels if the tool renders it. No other bold or italics.
- No emoji, no color-coded dots. The status word carries the status.
- Links are one per bullet, on the last words, with text that says what is behind it ("Migration tracker"). Never paste a bare URL after an explanation of the same doc.
- Do not explain a project the reader already works on. Link the plan once in the first Done bullet or leave it out.

## 5. Do and don't

| Do | Don't |
|---|---|
| Start with "At risk - sandbox approval is 6 days late; March 26 launch may move to April 2." | Start with "Hi all, hope everyone had a great week!" |
| Put each blocker with a name and a date: "Lena can clear it by Wednesday, March 17." | Write "need help with the processor" with no owner or date |
| Give a number and its comparison: "Failed payments fell from 2.8% to 1.1%." | Write "payment quality improved a lot" |
| Start each next-week bullet with a first name | Write "we will look at the rollback plan" |
| State the cost of the delay: "If not cleared by March 19, launch moves one week." | Write "we are monitoring the situation" |
| Link the doc and stop: "Migration tracker" | Paste three paragraphs of the doc into the update |
| Name the person and what they did: "Tomas found the retry bug that sent 212 duplicate receipts." | Write "thanks to everyone for the hard work" |
| Report a missed target in the Done section as a number: "Migrated 900 of 1,200 planned." | Leave out the miss because the other items went well |

## 6. Before and after

**Before**

> Hi team! 🎉 Just a quick update on what an amazing week it's been! We've made incredible progress on the payments migration and are really crushing it. The team has been working hard to leverage our robust new processor and streamline the checkout experience, and we saw some great improvements across the board. We are also monitoring a few minor hiccups with the compliance review, but I'm confident we'll circle back and get aligned soon! Going forward, we'll continue to move the needle on the remaining subscriptions. Huge shout-out to everyone for their hard work! Let me know if you have any questions!

**After**

> Quillfold Payments weekly update, week of March 8
>
> Status: At risk - the processor's compliance review is 6 days late, and the March 26 launch moves to April 2 if it is not approved by Friday, March 19.
>
> Blocked / need help
> - Live-mode keys wait on the processor's compliance review. Lena can escalate through the account rep by Wednesday, March 17. If not approved by March 19, launch moves one week.
> - Refund policy wording needs finance sign-off. Hannah can approve by Tuesday, March 16.
>
> Done this week
> - Migrated 1,900 more subscriptions: 3,100 of 4,000 are on the new processor (77.5%). Migration tracker
> - Cut checkout load time from 3.4 s to 2.1 s, down 38%.
> - Fixed the retry bug that sent duplicate receipts to 212 customers. All 212 got a correction email.
> - Closed 52 billing tickets; 11 new ones came in.
>
> Next week
> - Priya: migrate the next 500 subscriptions, done by Wednesday.
> - Tomas: load test at 2x peak traffic (1,800 requests per minute), done by Tuesday.
> - Dana: write the rollback runbook, done by Thursday.
> - Marcus: get open billing tickets under 10, done by Friday.
>
> Numbers
> - Subscriptions migrated: 1,200 -> 3,100 (+1,900)
> - Checkout load time: 3.4 s -> 2.1 s (-1.3 s)
> - Failed payments: 2.8% -> 1.1% (-1.7 points)
> - Open billing tickets: 57 -> 16 (-41)
>
> Shout-out: Tomas for tracing the duplicate receipts to a job that ran twice after a timeout, and shipping the fix in one day.

## 7. Prompts for your agent

```text
Follow VOICE.md. Write this week's team update from the notes below. Put the status
and blockers first. Every next-week bullet needs an owner and a weekday.
Mark any number I did not give you as "[number needed]".
```

```text
Follow VOICE.md. Rewrite this draft update in the voice. Keep every fact, move bad
news above good news, remove every word from the "Never use" list, and cut it to
under 300 words.
```

```text
Follow VOICE.md. Check this update against section 5. List each rule it breaks, with
the line and a fixed version, and list every blocker that has no owner or date.
```
