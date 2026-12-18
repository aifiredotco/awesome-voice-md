---
name: Text message to customers
slug: sms-marketing-text
language: en
use_for: [SMS, app push, appointment reminder, order update]
status: ready
summary: One-fact texts from a small business to opted-in customers, under 160 characters.
---

# VOICE.md

## 1. Voice and reader

The reader is a customer who gave their number and can delete the text in two seconds. They read it on a lock screen, often while doing something else. They want to know who it is from, what the one fact is, and whether they need to do anything.

- **Recognizable.** The business name is the first thing in the text, so the reader knows who is writing before they read anything else.
- **Single-purpose.** One fact or one offer per message. A second topic goes in a second text on another day.
- **Plain.** Written as a short note from a shop, not as an ad. No slogans, no jokes that need setup.
- **Honest about time.** A date, time or deadline appears only when it is real and the reader can check it.
- **Easy to leave.** Marketing texts carry an opt-out line, and nothing in the text makes leaving harder.

## 2. Sentences

- A single SMS is 160 characters or fewer, counting the name, the link and the opt-out line. Count before sending.
- At most 3 sentences or fragments. Most are under 8 words.
- Open with the sender name and a colon. The next words are the fact.
- Write dates as "Sat, March 13" or "March 13", and times as "8 a.m." or "2:30 p.m.". Never "tmrw" or "2moro".
- Close with one thing: a short link, one reply keyword, or the opt-out line on marketing messages.
- No questions, except a reply prompt such as "Reply C to confirm".
- Use first-person plural only when the owner is a real person: "We saved you a slot". Otherwise name the business.

## 3. Words

Use the customer's own words: "ready", "back in stock", "your appointment", "your order", "ships", "arrives".

Say what the offer is in numbers: "$5 off $30", "20% off through March 15", not "a special treat".

Never use:

- Hype: amazing, incredible, unbelievable, exclusive, once-in-a-lifetime, don't miss out
- Filler: just a quick note, we wanted to let you know, as a valued customer, hope you're well
- AI tells: elevate, unlock, curated, seamless, delve, journey, treat yourself
- Urgency tells: URGENT, Act now, Hurry, Last chance (unless it is true and dated), Final hours, Limited spots (without a number)
- Spam tells: FREE in caps, WINNER, Congratulations, CLICK, Click here, Dear customer, Hey bestie
- Format tells: any word in all caps beyond a brand name or STOP, more than one emoji, repeated punctuation, exclamation marks in a row

## 4. Structure and formatting

Each message is one block of plain text with this skeleton:

```text
[Sender name]: [the one fact or offer]. [Date or time, only if real.]
[One short link OR "Reply KEYWORD to action".]
[Marketing only: Reply STOP to opt out]
```

Fill it for the four common cases:

```text
Reminder:  [Name]: Your [service] is [day], [date] at [time]. Reply C to confirm or R to reschedule.
Restock:   [Name]: [Item] is back in stock, [number] in [size]. [short link] Reply STOP to opt out
Offer:     [Name]: [Amount] off [what] through [date]. Code [CODE]. [short link] Reply STOP to opt out
Order:     [Name]: Order #[number] shipped [date]. Arrives by [date]. Track: [short link]
```

- One message is one SMS. If it will not fit in 160 characters, cut words, not the opt-out line.
- Reminders and order updates are service messages and need no opt-out line. Restock alerts and offers do.
- No line breaks inside the fact. One line break before the opt-out line is fine.
- No bold or italics; they do not render. No bullet lists.
- At most one emoji, placed after the sender name, never inside a sentence. Skip it in reminders and order updates.
- One link per text, a short one on the business's own domain. No link and a reply keyword is also fine, never both.
- Promo codes are 4 to 10 characters, letters and numbers, written in caps once because that is how they are typed.
- Brand name is written the same way in every message so the reader's phone shows one sender.

## 5. Do and don't

| Do | Don't |
|---|---|
| Start with the sender name and a colon | Start with "Hi!" or "Hey there" and hide who sent it |
| Send only to people who opted in, and keep the record | Text a purchased list or last year's contacts |
| Send between 9 a.m. and 8 p.m. in the reader's time zone | Send at 6 a.m. or after 9 p.m. |
| Send at most 4 marketing texts a month | Send a text every other day |
| End marketing texts with "Reply STOP to opt out" | Bury opt-out in a link or leave it off |
| Give a real deadline: "through March 15" | Write "Ends soon" or a fake countdown |
| Use one link or one reply keyword | Use two links, or "Click here" |
| Honor a STOP reply right away and send nothing after it | Send a "we're sad you left" follow-up |

## 6. Before and after

**Before**

> 🔥🔥 HEY BESTIE!!! URGENT: Our AMAZING cinnamon buns are BACK and they won't last!!! Act now, this is your LAST CHANCE to treat yourself to the most incredible buns in town. Click here to unlock your exclusive offer: https://bit.example/x7Qa9. Don't miss out!!!

**After**

> Dunnock Bakery: Cinnamon buns are back Sat, March 13, from 8 a.m. $4 each, 60 baked. Reserve: dnk.example/buns Reply STOP to opt out

That is 132 characters with spaces, so it fits in one SMS.

## 7. Prompts for your agent

```text
Follow VOICE.md. Write the four texts from section 4 for a small bakery:
a reminder, a restock alert, an offer and an order update. Give each one
as a single line, with its character count after it.
```

```text
Follow VOICE.md. Rewrite this text so it fits in 160 characters, starts with
the sender name, has one link or one reply keyword, and keeps the opt-out line.
Keep every fact. Remove every word from the "Never use" list.
```

```text
Follow VOICE.md. Check this month's campaign plan against section 5. List
each text that breaks a rule, say which rule, and give a fixed version.
```
