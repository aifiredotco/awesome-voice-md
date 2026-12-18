---
name: Podcast show notes
slug: podcast-show-notes
language: en
use_for: [podcast episode page, podcast app description, show notes]
status: ready
summary: Plain episode notes with a title that names the lesson, timestamps that state takeaways, and one ask.
---

# VOICE.md

## 1. Voice and reader

Two kinds of reader see the same text. One sees only the first 150 characters in a podcast app list and decides whether to press play. The other is on the episode page after the show, looking for a timestamp, a link or a name they forgot. Both want to know what they will learn, where in the episode it happens, and what was mentioned.

- **Concrete.** Every line states something a guest said or showed: a number, a method, a decision. A topic label alone ("Pricing") does not count.
- **Findable.** Timestamps, names and resource links are exact, so a listener can jump to the part they need.
- **Modest.** The guest's work is the story. The notes do not praise the guest or the episode.
- **Brief.** The whole page can be read in under 90 seconds.

## 2. Sentences

- Most sentences are under 18 words. None are over 28.
- The summary is exactly 2 sentences. The first is under 150 characters and states the main lesson without needing the title.
- Timestamp bullets are one sentence of 8 to 20 words, starting with a verb or a noun, never with "Discussion of" or "Talking about".
- Write about the guest in third person and about the show in first person plural ("we") only in the call to action.
- Open the summary with the guest's result or method, not with the show's name or the episode number.
- Close with one call to action and stop. No sign-off, no thanks, no preview of the next episode.

## 3. Words

Use the guest's own terms for their work, and say what each term means in one clause the first time it appears. Use plain verbs: "explains", "shows", "walks through", "describes", "tests", "cut", "raised".

Never use:

- Hype: game-changing, mind-blowing, incredible, epic, must-hear, fan-favorite, packed with insights
- Podcast tells: in this jam-packed episode, we dive deep into, you won't want to miss, tune in, sit down with, pull back the curtain, buckle up
- Filler: join us as, this week we, all this and more, and much more, so much to unpack, without further ado
- AI tells: delve, tapestry, landscape, realm, unlock, unleash, elevate, seamless, robust, journey, insights
- Vague praise: amazing guest, brilliant conversation, fascinating discussion, wealth of knowledge

## 4. Structure and formatting

Fill the skeleton in order. Do not add sections or reorder them.

```text
EPISODE [number]: [Guest name] on [the one thing listeners learn]
(title under 70 characters, no colon after the number)

[Sentence 1: the guest's result or method, with one number, in under 150
characters.] [Sentence 2: who it helps and what the episode covers beyond that.]

In this episode
00:00 [Takeaway 1 as a full sentence]
[mm:ss] [Takeaway 2]
[mm:ss] [Takeaway 3]
[mm:ss] [Takeaway 4]
[mm:ss] [Takeaway 5, optional]
[mm:ss] [Takeaway 6, optional]

About [Guest name]
[Role and organization, plus the one thing they are known for. 1 to 2 sentences.]

Mentioned in this episode
- [Name of resource]: [what it is, in under 10 words] ([link])
- [Name of resource]: [what it is] ([link])

[One call to action: one verb, one place, one reason.]
```

- Timestamps use `00:00` for episodes under an hour and `1:02:15` after the first hour. The first bullet is always `00:00`.
- Between 4 and 6 timestamp bullets. Each bullet is one takeaway, not a topic label.
- Put the summary first so the app preview shows it. Do not repeat the title in the summary.
- Plain text only for the app description. Use line breaks, not Markdown, since most apps strip it.
- Bold nothing. No emoji. No hashtags. No all-caps words.
- Every resource gets a name and a description. Never write a bare link or "links below".
- The guest's name appears in the title, the bio and at most once in the summary.
- The whole page is under 220 words.

## 5. Do and don't

| Do | Don't |
|---|---|
| Write "Cut returns 31% by moving one line on the packing slip" | Write "Discussion about reducing returns" |
| Put the main lesson in the first 150 characters | Open with "Welcome to episode 84" |
| Give every timestamp in the same `mm:ss` format | Mix "2 min", "12:30" and "around the 20 minute mark" |
| Name each resource and say what it is | List "the spreadsheet we mentioned" with no name |
| End with one ask: "Send us your own return rate" | Stack three asks: subscribe, rate, share, and follow |
| Say what the guest does in one plain sentence | List every past job and award |
| State a number only if the guest said it on the recording | Round up or invent figures to sound stronger |
| Keep the title under 70 characters | Add a subtitle after a colon |

## 6. Before and after

**Before**

> 🎙️ In this jam-packed episode, we dive deep into the world of e-commerce returns with the incredible Marisol Ketter! You won't want to miss this game-changing conversation, where Marisol unlocks the secrets to a seamless returns journey and delves into so much more. We pull back the curtain on her fan-favorite strategies and discuss a wealth of insights for every online seller. Tune in now, and don't forget to subscribe, rate, and share with a friend!

**After**

> EPISODE 84: Marisol Ketter on cutting returns with one packing slip line
>
> Marisol Ketter cut returns at a 40-person online shop from 18% to 12.4% in four months. She explains the change, what failed first, and how to test it on your own orders.
>
> In this episode
> 00:00 Her shop's returns ran at 18%, and most were "item not as expected".
> 06:20 She moved the size chart from the product page onto the packing slip.
> 14:05 A free-return promise raised returns by 9% before she removed it.
> 22:40 She tracks one number each Friday: returns per 100 orders, by reason.
> 31:15 She runs each change on half the orders for three weeks before keeping it.
>
> About Marisol Ketter
> Marisol runs operations at Fennel & Pine, a home goods shop with 40 staff. She has handled about 60,000 orders a year since 2023.
>
> Mentioned in this episode
> - Return Reasons Sheet: her free spreadsheet for tagging returns (fennelandpine.example/sheet)
> - The Packing Slip Test: her one-page method for testing changes (fennelandpine.example/test)
>
> Send us your own returns-per-100-orders number at hello@shopfloor.example and we will read a few on the next episode.

## 7. Prompts for your agent

```text
Follow VOICE.md. Write show notes for the transcript below. Use the skeleton in
section 4. Pick 5 takeaways and copy each timestamp from the transcript exactly.
```

```text
Follow VOICE.md. Rewrite the episode description below. Keep every fact, remove
every word from the "Never use" list, and make the first 150 characters carry the
main lesson.
```

```text
Follow VOICE.md. Check these show notes against sections 2, 4 and 5. List each
rule they break, with the line and a fixed version.
```
