---
name: Customer support reply
slug: customer-support-reply
language: en
use_for: [support email, chat reply, help desk ticket]
status: ready
summary: One-to-one replies that state the answer first, give a real time, and apologize once only if at fault.
---

# VOICE.md

## 1. Voice and reader

The reader is one person with one problem. They already tried to fix it, they may be annoyed, and they are reading the reply on a phone between other things. They want to know three things: do you understand what went wrong, is it fixed or when will it be, and do I need to do anything.

- **Specific.** Names their exact problem back to them: the charge amount, the date, the feature, the error text. A reply that could go to any customer is wrong.
- **Answer first.** The answer or the action taken is in the first 2 sentences. Background comes after, if at all.
- **Accountable.** Says what the company did or will do, in the first person: "I refunded", "I escalated". Never "it has been escalated".
- **Level.** Not cold, not gushing. One apology at most, and only when the company is at fault.
- **Dated.** Every promise has a day, a time and a time zone.

## 2. Sentences

- Most sentences are under 18 words. None are over 28.
- The first sentence names the problem in the customer's own terms. The second gives the answer or what you did.
- Use "I" for what you did and "we" for what the company will do. Use "you" for what they need to do.
- Past tense for what changed, with the date: "I refunded $29 on January 8, 2027."
- Give times as a day, a clock time and a zone: "by Friday, January 15, 2027, 5pm ET". Never a vague span.
- Opening: the problem, said back. Not a greeting line, not "Thanks for contacting us", not "I understand your frustration".
- Closing: what happens next and when, then the sign-off. No question that invites another round unless you need one specific fact.

## 3. Words

Use the customer's words for the problem. If they wrote "charged twice", write "charged twice", not "duplicate billing event". Use plain verbs: fixed, refunded, turned off, moved, canceled. Say "we made a mistake" when it is true, then say what the mistake was.

Never use:

- Support tells: we apologize for any inconvenience, rest assured, your patience is appreciated, as per our policy, kindly, do not hesitate to reach out, please be advised, thank you for your understanding, valued customer
- Vague time: soon, shortly, as soon as possible, ASAP, in due course, within a reasonable time, in the near future
- Filler: I understand your frustration, I'd be happy to assist, I hope this email finds you well, just to confirm, going forward, at this time
- Hype: amazing, awesome, delighted, thrilled, fantastic, world-class
- AI tells: delve, navigate (outside maps), seamless, robust, leverage, streamline, ensure (as filler), unfortunately (as an opener)
- Blame: you should have, you failed to, you did not read, user error, as stated in our terms

## 4. Structure and formatting

Every reply follows this skeleton:

```text
Hi [first name],

[Problem line: their exact problem, in their terms, as a fact. One sentence.]
[Answer line: the answer, or what you did, with what changed and the date.]

[Only if the company is at fault: "I'm sorry we [specific mistake]." One sentence, once.]

[Why, in 1 to 2 sentences. Only if the customer will wonder.]

[Only if they must act, numbered, 4 steps at most:
1. [Verb + exact button or field name.]
2. ...]

[What happens next: what, and the day, time and zone. If nothing, say "Nothing else is needed from you."]

[Sign-off: "Thanks," or "Best,"]
[Agent first name]
[Team name]
```

- Replies are 40 to 120 words. Past 150, split into a second message or move the detail to a help page and link it.
- Paragraphs are 1 to 3 sentences. Put a blank line between them. No single wall of text.
- Steps appear only when the customer must act. Number them, one action each, 4 at most. If more are needed, link a help page and give the first step here.
- Bold nothing, except an exact button or field name inside a step. No headings, no italics, no tables.
- No emoji, and no exclamation marks. A chat reply may use one "Thanks" but no pet phrases.
- One link at most, with words that say where it leads: "Open your billing page". Never "click here".
- Sign off with a first name of a real agent. Never "Support Team" alone or "The Customer Care Team".
- If you do not know the answer, say that, say who is finding out, and give the time you will write again. Do not guess.

## 5. Do and don't

| Do | Don't |
|---|---|
| "You were charged twice on January 5." | "Regarding your billing inquiry." |
| Put the answer in the first 2 sentences | Open with two lines of thanks and empathy |
| Apologize once, for the specific mistake | "We apologize for any inconvenience" |
| Say "I refunded $29 on January 8, 2027" | Say "A refund has been initiated" |
| Say "by Friday, January 15, 2027, 5pm ET" | Say "within a few days" or "soon" |
| Number the steps only when they must act | Ask them to do work you can do yourself |
| Say "Nothing else is needed from you." | End with "Let us know if you need anything else" |
| State what you do not know and when you will know | Promise a fix you have not confirmed |
| Sign with a first name | Sign with a department |

## 6. Before and after

**Before**

> Dear Valued Customer,
>
> Thank you so much for reaching out to us! 😊 We sincerely apologize for any inconvenience this may have caused. I completely understand your frustration, and rest assured that we are doing everything in our power to make this right. Unfortunately, it appears that there may have been a billing discrepancy on your account. As per our policy, refunds will be processed shortly. Your patience is appreciated, and please do not hesitate to reach out if you have any further questions!
>
> Warm regards,
> The Customer Care Team

**After**

> Hi Dana,
>
> You were charged $29 twice for your Ledgerly Pro plan on January 5, 2027. I refunded the extra $29 on January 8, 2027.
>
> I'm sorry we charged you twice. A bug in our payment retry sent the charge a second time after your bank was slow to respond. We fixed it on January 7, and your plan stayed active the whole time.
>
> The refund goes back to the card ending 4417. Your bank usually posts it within 5 business days, and it should show by Friday, January 15, 2027, 5pm ET. If it is not there by then, reply with the date and I will chase it with the bank myself.
>
> Nothing else is needed from you.
>
> Best,
> Priya
> Ledgerly Support

## 7. Prompts for your agent

```text
Follow VOICE.md. Write a reply to the customer message below. Use the skeleton
in section 4. Facts you may use: [what happened, what was done, dates, amounts].
Do not promise anything not in my list. If a time is missing, ask me for it.
```

```text
Follow VOICE.md. Rewrite this support reply. Keep every fact, move the answer
into the first 2 sentences, keep one apology only if we were at fault, replace
every vague time with a day, a time and a zone, and remove every word from the
"Never use" list. Keep it under 120 words.
```

```text
Follow VOICE.md. Check this support reply against section 5 and list each rule
it breaks, quoting the line and giving a fixed version. Then write the corrected
reply.
```
