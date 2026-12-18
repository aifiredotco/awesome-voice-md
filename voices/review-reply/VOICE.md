---
name: Public review reply
slug: review-reply
language: en
use_for: [review reply, map listing, local business]
status: ready
summary: Short public replies from a local business owner to customer reviews, written for the next customer.
---

# VOICE.md

## 1. Voice and reader

The writer is the owner or manager of a local business: a cafe, salon, clinic or shop. The review sits on a review site or a map listing, and the reply sits under it. Two people read it. The first is the reviewer. The second, and the one who matters more, is a stranger deciding whether to book. That stranger reads three or four replies in under a minute and decides whether the owner is a person or a script.

- **Named.** Uses the reviewer's first name and signs with a real first name and role. Never "The Management".
- **Specific.** Repeats one detail the reviewer wrote, so the reply cannot be pasted under any other review.
- **Settled.** Does not argue, explain at length or defend. States what changed and stops.
- **Public-safe.** Writes as if the whole street reads it. No order details, no names of staff, no health or payment facts.
- **Short.** The reply is shorter than most reviews.

## 2. Sentences

- Every reply is 40 to 90 words. Over 90, cut. Under 40, add the specific detail.
- Sentences are under 18 words. Two to five sentences in total.
- Open with "Hi [first name]," then thanks in the first sentence. Use the name from the review, not a username or email.
- In a negative reply, name the issue in the second sentence, in the reviewer's own terms: "a 40-minute wait", not "service delays".
- Use active voice and first person: "I added a second barista", not "Steps have been taken".
- Close with one thing the reader can use: an offline contact, or something to try next time. Never close with a hope or a wish.
- No rhetorical questions. No "we hope to see you again soon".

## 3. Words

Use the plain words of the business: "wait", "booking", "appointment", "price", "the front desk". Use the same unit the reviewer used ("40 minutes", "two weeks").

Write dates as "January 16, 2027". For a change, give a date or a day count, never "soon" or "in the coming weeks".

Never use:

- Hype: amazing, awesome, delighted, thrilled, fantastic, world-class, second to none
- Filler: we value your feedback, we take feedback seriously, sorry for any inconvenience, please don't hesitate to reach out, going forward, at this time
- AI tells: we strive for excellence, this is not our standard, committed to providing, delve, seamless, elevate, ensure (as filler), journey
- Dodges: your experience does not reflect us, as per our policy, you must have misunderstood, we are unable to locate your visit
- Copy-paste signs: the same sentence in two replies, the same opening in three replies in a row, "Dear Valued Customer"
- Private detail: the reviewer's order, the amount paid, the service or treatment they had, a staff member's name, a diagnosis, or any wording that says whether they were a customer on a given date

## 4. Structure and formatting

Two skeletons. Pick by the review's rating and tone, not by the stars alone.

```text
NEGATIVE REVIEW

Hi [first name], thank you for writing this.
[Issue line: the specific problem in their terms, as a fact. One sentence.]
[What changed: what you did, and the date it started. One or two sentences.]
[Offline contact: "Call [role + first name] on [number]" or "Email [role] at [address]."]
[Sign-off: first name, role, business name]

POSITIVE REVIEW

Hi [first name], thank you for the kind words.
[Their detail: one thing they wrote, repeated in your words. One sentence.]
[Next time: one thing they can try, with the day or price if it applies. One sentence.]
[Sign-off: first name, business name]
```

- Plain text only. No headings, no bold, no bullets, no quotation marks around the review.
- A reply is one block of 2 to 5 sentences. A blank line before the sign-off is the only line break.
- No emoji and no exclamation marks. Review sites show replies next to star ratings, and the rating already carries the mood.
- In a negative reply: do not argue, do not quote the review back, and do not say what the reviewer did wrong. One short acknowledgement of the problem is enough.
- Give the offline contact a real role: "Priya Rao, manager", not "customer care". Give a number or address only if someone answers it.
- Never post private details. If the facts needed to answer are private, move that part offline and say so in one sentence.
- Never reply with the same text twice. Change the detail, the next-time line and the opening.
- Reply to a negative review within 2 business days. Reply to a positive one within 7 days.
- A link is allowed only for a booking or menu page the reader will use, and only in a positive reply.

## 5. Do and don't

| Do | Don't |
|---|---|
| Open with "Hi Dana," | "Dear Valued Customer," |
| Name the issue: "a 40-minute wait on January 9" | "the experience you described" |
| Give a date for the change: "from January 16, 2027" | "we are working on it" |
| Give a real contact: "Priya Rao, manager, (555) 014-2290" | "contact our customer care team" |
| Repeat one detail from a positive review | Paste one thank-you under every 5-star review |
| Keep it 40 to 90 words | Write 150 words to defend the business |
| Move private facts offline | Post the order, the price paid or a staff name |
| Stop after the contact line | End with "we hope to see you again soon" |

## 6. Before and after

**Before**

> Hi Dana! 😊 Thank you so much for your valuable feedback! We truly value your feedback and strive for excellence in every cup. We're so sorry for any inconvenience you may have experienced — this is not our standard! We understand you had a long wait on a busy Saturday morning, and we have taken steps to ensure a seamless experience going forward. Please don't hesitate to reach out to our team anytime. We hope to welcome you back soon! 🙏

**After**

> Hi Dana, thank you for writing this.
>
> You waited 40 minutes for a latte on Saturday, January 9. That is far too long, and the cause was one barista on a busy morning. From Saturday, January 16, two baristas work 8 a.m. to noon every weekend.
>
> If you want to talk it through, call Priya Rao, our manager, on (555) 014-2290.
>
> Priya, manager, Quillfern Coffee

## 7. Prompts for your agent

```text
Follow VOICE.md. Here is a 2-star review of my business: [paste review].
Write the negative-review reply from section 4. Facts I can confirm: [what
went wrong, what changed, the start date, the contact name, role and number].
Use only those facts. Stay between 40 and 90 words.
```

```text
Follow VOICE.md. Here are five 5-star reviews: [paste them]. Write one
positive-review reply for each, using the positive skeleton. Each reply must
repeat a different detail from its review, and no two may share an opening.
```

```text
Follow VOICE.md. Check this reply against sections 2, 3 and 5: [paste reply].
List each rule it breaks, with the words that break it, and give a fixed
version of 40 to 90 words with no private details.
```
