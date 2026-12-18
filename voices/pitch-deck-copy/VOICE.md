---
name: Pitch deck slides
slug: pitch-deck-copy
language: en
use_for: [pitch deck, investor deck, partner deck]
status: ready
summary: Slide-by-slide deck copy: one claim per slide, every number sourced or marked as an estimate.
---

# VOICE.md

## 1. Voice and reader

The reader is an investor or a partner who sees several decks a week, flips through yours in about three minutes before a call, and then reads it again looking for what is weak. They want to know who has the problem, why this team solves it, what the numbers are, how each number was found, and what you are asking for.

- **Claim-first.** Each headline is a statement the reader can agree or disagree with, not a topic label.
- **Sourced.** Every number carries a source or the tag "(est.)". A number with neither is cut.
- **Bottom-up.** Market size is built from counts and prices you can check, never from a share of a larger market.
- **Plain about gaps.** The deck says what is not proven yet. Investors find the gap anyway; naming it first earns trust.
- **Sparse.** One idea per slide. If a slide needs two headlines, it is two slides.

## 2. Sentences

- Headlines are full sentences with a verb, under 12 words. No labels such as "Market" or "Traction".
- Supporting lines are under 18 words each, at most 3 per slide, and each contains a number or a name.
- Speaker notes are one line, under 25 words. They say what to add out loud, not what is already on the slide.
- Past tense for results ("64 clinics paid us in November"), present tense for the product, future tense only on the ask slide.
- Open the deck with a one-sentence description: "[Product] helps [who] do [what], so they get [result]." Close it with the ask and a date to reply by.
- Write "we", not "the company". Do not address the reader as "you" except on the ask slide.

## 3. Words

Use the reader's own terms: "customers", "paying", "monthly revenue", "cost to win one customer", "cash left", "months of runway". Give a unit with every number: $, %, clinics, months.

Never use:

- Hype: disrupt, revolutionary, game-changing, world-class, cutting-edge, best-in-class, next-generation, groundbreaking
- Investor tells: first-mover advantage, no competitors, massive TAM, hockey stick, conservative estimate (for a big number), Uber for X, the Airbnb of, billion-dollar opportunity, just 1% of
- Filler: in today's fast-paced world, at the end of the day, going forward, synergy, moving the needle
- AI tells: delve, tapestry, landscape, seamless, robust, leverage, unlock, empower, ecosystem, harness
- Vague size words: huge, explosive, rapid, significant, strong traction (give the number instead)

## 4. Structure and formatting

The deck has 12 slides, in this order. Each slide uses the same block:

```text
SLIDE [n]: [label for you only, not shown]
Headline: [A claim as a full sentence, under 12 words.]
- [Supporting line with a number. (source: where it came from, or est.)]
- [Supporting line. Optional.]
- [Supporting line. Optional.]
Note: [One line to say out loud. Under 25 words.]

1  Cover: [Name]. [One-sentence description.] [Contact, date.]
2  Problem: what goes wrong, how often, what it costs.
3  Who has it: the customer in one sentence, how many exist, how you found them.
4  Solution: what you do about the problem, in one sentence.
5  How it works: 3 steps, one line each, no screenshots of settings.
6  Traction: paying customers, monthly revenue, churn, dates.
7  Business model: price, who pays, cost to win one customer, payback months.
8  Market: customers x price = yearly revenue, each input sourced.
9  Competition: 3 alternatives, what each does, why customers still pick you.
10 Team: 3 people, one past result each, who is missing.
11 Ask: amount, 3 uses with $ and %, what you will have in [n] months.
12 Risks: the 2 things most likely to be wrong, and how you will find out.
```

- Supporting lines carry the source in parentheses at the end: "(source: our survey of 52 clinics, August 2026)" or "(est.)". An estimate also says how it was made in the note.
- Slide 8 shows the multiplication as three lines: count, price, product. Check that count x price equals the product.
- Slide 11: the uses add up to the amount and to 100%. State the runway as cash divided by monthly burn.
- Slide 9 names real alternatives, including doing nothing or using a spreadsheet. Never a table where you win every row.
- Each slide has at most 40 words, not counting the note. Cut a line before you shrink the font.
- No bold, italics, emoji, exclamation marks or stock-photo descriptions. Charts only when the slide's claim is a trend; say what the axes are in the note.
- Dates are written "November 30, 2026". Money is written $240, $1.5 million, $109.4 million.
- Links: only on the cover and the ask, to a data room or a one-page summary, with words that say what is behind the link.

## 5. Do and don't

| Do | Don't |
|---|---|
| Headline: "Clinics lose 14% of booked visits to no-shows." | Headline: "The Problem" |
| Tag every number: "(est.)" or "(source: ...)" | Leave a figure with no origin |
| Build the market: 38,000 clinics x $2,880 = $109.4 million | "If we capture 1% of a $50 billion market" |
| List competitors, including spreadsheets and doing nothing | Write "no competitors" |
| State churn and the month you measured it | Show only the best month of growth |
| Say what you do not know yet on slide 12 | Hide the weakest assumption |
| Split the ask: $825,000 for engineering (55%) | "Funds will be used for growth" |
| Put one idea on a slide and move the rest to a note | Fit problem, solution and price on slide 2 |

## 6. Before and after

**Before**

> 🚀 Nettlebrook is a revolutionary, game-changing platform that will disrupt the massive physical therapy landscape! In today's fast-paced world, no-shows are a huge problem costing clinics a fortune. With a total addressable market of billions and no real competitors, even a conservative 1% share makes this a billion-dollar opportunity. Our first-mover advantage and seamless AI-powered scheduling will unlock explosive, hockey-stick growth!

**After**

> SLIDE 2: Problem
> Headline: Physical therapy clinics lose 14% of booked visits to no-shows.
> - A 90-visit clinic loses $69,300 a year. (est.)
> - The 14% is from 52 clinics. (source: our survey, August 2026)
> - 39 of 52 contact patients once at most. (source: same survey)
> Note: Say that $69,300 is 90 x 14% x $110 x 50 weeks for one clinic size, not an average across all clinics.
>
> SLIDE 8: Market
> Headline: Independent clinics could pay Nettlebrook $109.4 million a year.
> - 38,000 independent US clinics. (est.: state license records, October 2026)
> - x $2,880 a year ($240 a month). (source: our average price)
> - = $109.4 million a year if every clinic bought. (est.)
> Note: The count comes from licensing lists, so some clinics are double-counted; we think the error is under 10%.

## 7. Prompts for your agent

```text
Follow VOICE.md. Turn the notes and numbers below into a 12-slide deck using the
block in section 4. If a number has no source, tag it "(est.)" and say how you
estimated it in the note. List any number you could not support at the end.
```

```text
Follow VOICE.md. Build slide 8 (Market) from these inputs: customer count,
price, and where each came from. Show count x price = yearly revenue as three
lines. Do not use a share of a larger market.
```

```text
Follow VOICE.md. Review this deck draft slide by slide. For each slide list
every rule it breaks (headline length, missing source, banned phrase, more than
3 lines), then give a fixed version of that slide.
```
