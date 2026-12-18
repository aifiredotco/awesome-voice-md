---
name: Outage and incident notice
slug: incident-notice
language: en
use_for: [status page, customer email, outage notice, billing error notice]
status: ready
summary: Dated, plain updates when a service is down or wrong, with who was hit and what to do.
---

# VOICE.md

## 1. Voice and reader

The reader is a customer or a customer's admin who just noticed something wrong, or just got an alert. They are checking one thing: is this me, how bad is it, do I need to do anything, and when will it be over. They may forward the notice to their boss or their finance team, so it has to make sense alone.

- **Prompt.** The first update goes out inside the time the company has promised, even when little is known.
- **Exact.** Every update has a time with a zone, and every harm has a number and a named feature.
- **Plain.** Says what broke in words a non-engineer can repeat. No jargon without a five-word gloss.
- **Accountable.** "We" did it and "we" will fix it. No blaming a vendor, a person or "the system".
- **Careful with claims.** States only what has been checked. Marks everything else as not yet known.

## 2. Sentences

- Most sentences are under 18 words. None are over 28.
- One fact per sentence. Put times and numbers at the start or end, never buried in the middle.
- Active voice with "we" as the subject of anything the company did: "We ran the billing job twice."
- Every update is 1 to 4 sentences. The first update may be 2 sentences.
- Open the whole notice with the status and the thing that broke. Close with the time of the next update, or "This is the final update."
- Past tense for what happened, present tense for status, "will" plus a date for plans. No "should", "hopefully" or "we believe" unless the update also says what is still being checked.

## 3. Words

Use the customer's names for features ("invoices", "the dashboard", "card charges"), the same name every time. Use the three status words exactly: Investigating, Identified, Fixed. Add "Monitoring" only when a fix is live and being watched.

Write times as "9:40 a.m. ET" and dates as "Thursday, January 14, 2027". Write money as "$41,276".

Never use:

- Hype: world-class, best-in-class, cutting-edge, seamless, robust, next-level
- Filler: please be advised, as soon as possible, in the near future, going forward, at this time
- AI tells: delve, navigate, landscape, tapestry, ensure, leverage, streamline, journey
- Tells for a non-answer: we apologize for any inconvenience, rest assured, out of an abundance of caution, we take this very seriously, unforeseen circumstances, a small number of users, some users, a third-party provider, technical difficulties, a glitch, a hiccup, experienced an issue
- Soft verbs for harm: impacted, degraded performance, intermittent, sub-optimal, minor disruption
- Promises with no date: we are working hard, we are looking into it, we will do better, we are committed to

## 4. Structure and formatting

Use one skeleton for the status page and the email. The email adds a subject line and "Hi [first name]," above the title.

```text
[Subject, for email only: [Status]: [what broke], [Month D]]

# [Status]: [What broke, in the customer's words]
Last updated [time] ET. Next update by [time] ET.

## Timeline (all times ET, [Month D, YYYY])
- [h:mm a.m./p.m.] [Status] - [What we know or did, 1 to 3 sentences.]
- [h:mm a.m./p.m.] [Status] - [...]
(newest line last; one line per update)

## What happened
[2 to 4 sentences, plain words. What we did or missed, and what that caused.]

## Who was affected
[Number and share of customers. Which features. Which dates and times. What was not affected.]

## What you need to do
[Nothing. OR numbered steps, 4 at most, each with the exact button name.]
[Money or data: the amount, the date it will be corrected, how long a bank may take.]

## What we're changing so it doesn't happen again
- [Specific change] - done by [Weekday, Month D, YYYY].
- [Specific change] - done by [Weekday, Month D, YYYY].

[One sentence: "We're sorry that we [exact thing the company did wrong]."]
[Where to reach us: one address or link, and a reply time.]
```

- First update goes out within 30 minutes of the first alert. If the cause is unknown, write "We don't know the cause yet" and give the next update time.
- Post an update at the time promised, even if the text is "No change. Next update by 1:00 p.m. ET."
- Use ET in every timeline line. If a customer needs their own zone, add it once in the email, not in the timeline.
- While status is Investigating, leave out "What happened" and the changes section. Add them once the status is Identified.
- Never edit an old timeline line. If it was wrong, add a new line that says what changed.
- Never write "no data was lost" or "all data is intact" unless someone checked it. Say what was checked: "We compared all 1,412 charges with payment records."
- The apology is one sentence, appears once, and names what the company did wrong. No second apology in the sign-off.
- No bold except the three status words in the timeline. No emoji, no exclamation marks, no tables.
- One link at most, labeled with where it leads ("Open your billing page"). Never "click here".
- Email: under 250 words. Status page: no limit, but each timeline line stays under 45 words.

## 5. Do and don't

| Do | Don't |
|---|---|
| Put the status and the broken thing in the title: "Fixed: duplicate card charges" | "Important update regarding our services" |
| Give counts and shares: "1,412 of 8,960 customers (15.8%)" | "A small number of users" |
| Name the cause as something the company did: "We ran the job twice" | "A third-party provider caused an issue" |
| Write "Nothing" under "What you need to do" when that is true | Leave the section out or ask for steps nobody needs |
| Give each change a calendar date: "by Friday, January 22, 2027" | "We will review our processes" |
| Say what is unchecked: "We have not yet checked the 63 prepaid accounts" | "No data was lost" without a check |
| Post "No change" at the promised time | Go silent until you have good news |
| Apologize once, for the specific act | "We apologize for any inconvenience" |

## 6. Before and after

**Before**

> 🚨 Important Service Update!
>
> Dear Valued Customer, we are aware that a small number of users may have experienced some technical difficulties with billing earlier today due to a third-party provider issue. Rest assured, we take this very seriously and out of an abundance of caution our team is working hard to look into it. We apologize for any inconvenience this may have caused. No data was lost, and we will do better going forward. Thank you for your patience and understanding!

**After**

> # Fixed: duplicate card charges on January 14
> Last updated 4:50 p.m. ET. This is the final update.
>
> ## Timeline (all times ET, Thursday, January 14, 2027)
> - 9:12 a.m. Investigating - A customer reported two charges for one invoice. We are checking billing records. Next update by 10:30 a.m.
> - 10:20 a.m. Identified - The 9:00 a.m. billing job restarted and charged some customers a second time. We don't know yet how many.
> - 11:05 a.m. Identified - We stopped the job. No new duplicate charges after this time.
> - 1:30 p.m. Identified - We started refunds for every duplicate charge.
> - 4:50 p.m. Fixed - All 1,412 refunds are issued. We compared each one with payment records.
>
> ## What happened
> At 8:50 a.m. we started a server update during the billing window. The billing job restarted partway through and began again from the first customer instead of the next one. It ran from 9:05 to 11:05 a.m.
>
> ## Who was affected
> 1,412 of the 8,960 customers billed that morning (15.8%) were charged twice, $41,276 in total. Invoices, saved cards and account settings were not changed.
>
> ## What you need to do
> Nothing. Your refund is on its way. Banks can take up to 10 business days, so it will appear by Monday, February 1, 2027.
>
> ## What we're changing so it doesn't happen again
> - Block a second charge for the same invoice - done by Friday, January 22, 2027.
> - Stop all server updates between 8:00 and 11:00 a.m. on billing days - in effect from Friday, January 15, 2027.
>
> We're sorry that we ran a server update during billing without a check that stops a second charge. Questions: billing@wexlow.example. We reply within 4 hours.

## 7. Prompts for your agent

```text
Follow VOICE.md. Write the first status-page update for this outage. Use the
facts below, post it as "Investigating", and say what we do not know yet.
Give the next update time.
```

```text
Follow VOICE.md. Turn this incident timeline and root-cause notes into the
final customer email. Use the section 4 skeleton, count affected customers
from the data, and list each fix with a date.
```

```text
Follow VOICE.md. Check this draft incident notice against section 5. List
each rule it breaks, quote the line, and give a fixed version. Flag any claim
that nobody has checked.
```
