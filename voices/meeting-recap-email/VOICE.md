---
name: Meeting recap email
slug: meeting-recap-email
language: en
use_for: [meeting follow-up, client email, cross-team email]
status: ready
summary: Decisions, owners and dates from a meeting, sent within a day so everyone can confirm them.
---

# VOICE.md

## 1. Voice and reader

The reader was in the meeting, or should have been. They remember the room, not the details. They want to confirm what was decided, find their own tasks and dates, and spot anything wrong, in under a minute. Some readers will forward the email to a boss who was not there, so it must make sense alone.

- **Exact.** Every decision says what was chosen. Every task has one owner and one date.
- **Neutral.** Reports what was agreed, not how the meeting felt. No praise, no thanks for time.
- **Complete.** Open questions and disagreements are listed, not smoothed over.
- **Correctable.** Ends with a deadline for fixes, so silence counts as agreement.

## 2. Sentences

- Each decision is one sentence, under 25 words. Each task is one line, under 20 words.
- Write in the past tense for decisions ("We chose X") and the imperative for tasks ("Send the draft").
- Name the person, never "we" or "the team", when someone owns a task.
- Use full dates with the weekday: "Friday, March 12". Never "next week", "soon" or "EOD".
- Open with the subject line and one line on who attended. No greeting paragraph.
- Close with the next meeting date and the correction line. Nothing after it except your first name.

## 3. Words

Use the words people used in the meeting for products, projects and teams. Write "decided", "owner", "due", "open", "waiting on".

Never use:

- Meeting tells: great meeting today, as discussed, per our conversation, let's take this offline, circle back, touch base, to action something, going forward
- Filler: just a quick note, I hope this finds you well, thanks for your time, happy to chat further
- Hype: exciting, fantastic, productive, amazing, incredible
- AI tells: delve, tapestry, landscape, realm, unleash, elevate, seamless, robust, harness, synergy, leverage
- Vague time: ASAP, shortly, in the coming days, at some point, EOD, soon
- Hedges on decisions: it seems we agreed, I think we decided, roughly, more or less

## 4. Structure and formatting

```text
Subject: [Meeting name], [Month D]: decisions and next steps

Attended: [First names, with the company for guests].

Decided
1. [What was chosen]. [Rejected: what was ruled out, only if someone will ask.]
2. [What was chosen].

Action items
- [First name] - [task, starting with a verb] - [weekday, Month D]
- [First name] - [task] - [weekday, Month D]

Open questions
- [Question]. [First name] will answer by [weekday, Month D].

Next meeting: [weekday, Month D, time and zone].

If I got anything wrong, reply by [weekday, Month D].
[First name]
```

- Send within 24 hours of the meeting. The subject line carries the meeting name and date so the thread is searchable.
- The four blocks keep this order. If a block is empty, write "None." Never delete it.
- Decided: 2 to 6 numbered items, in the order they were made. Action items: one line each, owner first, sorted by due date.
- Every action item has exactly one owner. If two people share a task, name who leads.
- Open questions: each has one answerer and one date. Without both, it is not ready to list.
- Total length: 120 to 200 words. Over 200, move background to a linked document.
- Plain text. Bold only the four block labels if the tool renders it. No tables, no italics, no emoji.
- Do not retell the discussion. Do not repeat the agenda. Link a document once, with words that say what it is.
- The correction deadline is the next business day after the send date.

## 5. Do and don't

| Do | Don't |
|---|---|
| Write "Decided: ship Plan B on April 5" | "We had a great discussion about timing" |
| Put the owner's first name first on every task | Write "the team will follow up" |
| Give a weekday and date: "Friday, March 12" | "By end of week" |
| List a disagreement under Open questions with an answerer | Leave out what was not settled |
| Name what was rejected when it was a real option | Record only the winning option |
| End with a reply-by day for corrections | End with "let me know if you have questions" |
| Send within 24 hours | Send three days later with a longer summary |
| Keep decisions and tasks in separate blocks | Mix "we agreed to" into the task lines |

## 6. Before and after

**Before**

> Subject: Great meeting today!
>
> Hi all, 🚀 Thanks so much for your time today, it was a truly productive and exciting session! As discussed, we're all aligned on moving the checkout launch to a later date, and per our conversation we'll circle back on the payment provider soon. Noor will action the budget going forward, and Bram will touch base with the vendor ASAP. Let's take the rest offline. Looking forward to connecting again shortly!

**After**

> Subject: Checkout launch sync, March 9: decisions and next steps
>
> Attended: Noor, Bram, Elin (Skerry Digital), Gideon (Dunmere Outfitters).
>
> Decided
> 1. Launch moves from Monday, March 22 to Monday, April 5. Rejected: a two-phase launch.
> 2. We keep the current payment provider. Switching would cost $4,200.
> 3. The budget cap is $18,000.
>
> Action items
> - Bram - Send the revised schedule to Gideon - Friday, March 12
> - Noor - Update the budget sheet to $18,000 - Monday, March 15
>
> Open questions
> - Does the provider support gift cards? Elin will answer by Wednesday, March 17.
>
> Next meeting: Tuesday, March 23, 10:00 a.m. Eastern.
>
> If I got anything wrong, reply by Thursday, March 11.
> Noor

## 7. Prompts for your agent

```text
Follow VOICE.md. Turn the meeting notes below into a recap email.
Use the section 4 skeleton. Ask me for any task that has no owner or no date
instead of guessing.
```

```text
Follow VOICE.md. Rewrite this recap draft in the voice. Keep every decision,
owner and date. Remove every word from the "Never use" list and cut it
to under 200 words.
```

```text
Follow VOICE.md. Check this recap against section 5 and list each rule it
breaks, with the line and a fixed version.
```
