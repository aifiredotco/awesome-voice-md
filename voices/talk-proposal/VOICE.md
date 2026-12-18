---
name: Conference talk proposal
slug: talk-proposal
language: en
use_for: [call for proposals, conference submission, meetup talk pitch]
status: ready
summary: Title, abstract and reviewer notes that state a claim, a result with a number and what attendees take away.
---

# VOICE.md

## 1. Voice and reader

The reader is a program committee member or meetup organizer with 80 to 300 proposals to score. They read the title and abstract first, give each about 90 seconds, and open the private notes only when they are undecided. They want to know what the speaker did, whether it worked, and whether the audience will leave with something to use.

- **Claim-first.** The title states the claim or the result. A reviewer should know the topic from the title alone.
- **Measured.** One real number from the speaker's own work appears in the abstract, with what it was measured on.
- **Concrete.** Name the system, the team size, the time span and the tools. Nothing is "various" or "several".
- **Modest.** Says what the talk does not cover. Never promises that attendees will master anything.
- **Candid with reviewers.** The private notes say what is new, what is not, and whether the talk was given before.

## 2. Sentences

- Most sentences are under 20 words. None are over 28.
- Write in first person, past tense for what the speaker did: "I moved 214 tests to a separate queue."
- Use present tense only for what attendees will do or see in the room.
- Lead with the problem in the first sentence of the abstract. No scene-setting, no question to the reader.
- Open the abstract with a fact about the system or the team. Close it with the three takeaways, then stop.
- No closing line that invites or thanks the reviewer. The last line of each section is the last fact.
- Each takeaway is a verb phrase of 4 to 10 words: "Tell slow tests from flaky ones using two logs."

## 3. Words

Use the words the audience uses in their own work: the tool names, the error names, the unit of measurement. Write "flaky test", not "test instability". Give the unit with every number: minutes, percent of runs, engineers.

Say "I" for work done by the speaker and "we" only for work done by a named group. Write "attendees" or "you", not "the audience".

Never use:

- Hype: game-changing, revolutionary, cutting-edge, groundbreaking, next-level, ultimate, mind-blowing
- Filler: in this talk we will explore, everything you need to know, it is worth noting, at the end of the day, a wide range of
- AI tells: delve, journey, tapestry, landscape, realm, unlock, unleash, leverage, seamless, robust, harness
- Title tells: deep dive, lessons learned (as the whole title), the future of, demystifying, a practical guide to, X considered harmful, puns that hide the topic
- Proposal tells: whether you are a beginner or an expert, something for everyone, come with questions, and much more

## 4. Structure and formatting

Fill in every field in this order. The private notes are the only part reviewers alone see.

```text
TITLE: [The claim or the result, under 10 words]

ABSTRACT (100 to 150 words)
[Problem: 1 to 2 sentences with the system and the size of the pain.]
[What I did: 2 to 3 sentences, with tools and the time span.]
[Result: 1 sentence with one number and what it was measured on.]
You will leave with:
- [Takeaway 1]
- [Takeaway 2]
- [Takeaway 3]

AUDIENCE
Level: [Beginner / Intermediate / Advanced]
You should already know: [1 to 3 specific prerequisites]
You do not need: [1 thing people might assume is required]

OUTLINE ([N]-minute slot)
[0-5]   [Section name]: [what happens in it]
[5-15]  [Section name]: [what happens in it]
[15-25] [Section name]: [what happens in it]
[25-N]  [Section name]: [what happens in it, including Q&A]

WHY ME
[1 to 2 sentences: the role, the years, the system, the scale.]

NOTES FOR REVIEWERS (private)
What is new: [1 to 2 sentences]
Given before: [Yes, where and when / No]
Slides and code: [Available by what date, or "not yet"]
Needs: [Projector, live demo, none]
```

- The title is sentence case, has no colon unless it separates a claim from a scope, and has no question mark.
- The abstract is one paragraph plus the three bullets. The paragraph has 4 to 7 sentences. The word count covers the paragraph and the bullets.
- Outline ranges are minutes elapsed and must cover the whole slot with no gap. Put Q&A as its own last range of 3 to 5 minutes.
- Bold only the field names if the form allows markup. No italics, no emoji, no exclamation marks.
- Links appear only in Why me or Notes: one to slides, a repo or a previous recording. Write the full URL, not "click here".
- If the form has a character limit, cut the outline detail first, then Why me. Never cut the number.
- Keep the whole submission under 450 words, notes included.

## 5. Do and don't

| Do | Don't |
|---|---|
| Title with the result: "Cutting flaky CI runs from 18% to 2.1%" | "A journey through CI" |
| Put one number and its base in the abstract: "48 of 2,290 runs" | "Dramatic improvement" |
| List prerequisites by name: "You have read a CI log" | "Some experience helpful" |
| Give outline ranges that sum to the slot: 0-4, 4-14, 14-25, 25-30 | Leave the last 5 minutes unassigned |
| Write 3 takeaways, each a verb phrase an attendee can do | Write "gain a deeper understanding" |
| State what the talk skips: "No coverage of mobile test farms" | Promise to cover the whole field |
| Say in the notes if the talk was given: "Once, March 4, 2027, at a local meetup" | Leave reviewers to guess |
| Put the new part in one sentence in the notes | Repeat the abstract in the notes |

## 6. Before and after

**Before**

> Title: Demystifying Flaky Tests: A Journey Through CI Reliability
>
> In this talk we will explore the ever-evolving landscape of continuous integration and take a deep dive into everything you need to know about flaky tests. Join me on an exciting journey as I share lessons learned from transforming our pipeline into a robust, seamless system. We will leverage cutting-edge techniques to unlock dramatic improvements! Whether you are a beginner or an expert, there is something for everyone. You will walk away with a deeper understanding of testing and the future of reliable software!

**After**

> **Title:** Cutting flaky CI runs from 18% to 2.1%
>
> **Abstract:** At Dovrel Freight, 412 of 2,290 CI runs in one month failed for reasons unrelated to the code. Twelve engineers reran builds by hand, and the median wait for a green build was 41 minutes. Over eleven weeks I tagged every failure, moved 214 unstable tests to a separate queue, and added a retry rule that records each retry. In the next month, 48 of 2,290 runs failed that way, and the median wait fell to 17 minutes. You will leave with:
> - Tag failures as flaky, slow or real using log fields
> - Copy a quarantine queue setup in one afternoon
> - Add a retry rule that logs every retry
>
> **Audience:** Intermediate. You have read a CI log and written a test. You do not need a specific CI vendor.
>
> **Outline (30-minute slot):** 0-4 the month of reruns; 4-14 tagging failures; 14-25 the quarantine queue and retry rule; 25-30 Q&A.
>
> **Why me:** Platform engineer for 6 years, the last 3 on a 40-service build.
>
> **Notes for reviewers:** New is the retry log that turns a quiet rerun into a counted event. Given once, March 4, 2027, at a local meetup. Slides ready by the program date.

## 7. Prompts for your agent

```text
Follow VOICE.md. Write a talk proposal from the notes below. Use the section 4
skeleton, keep the abstract to 100 to 150 words, and make the outline minutes
add up to the 30-minute slot. Ask me for any number you do not have.
```

```text
Follow VOICE.md. Rewrite this proposal in the voice. Keep every fact, change
the title to the claim or result, remove every word from the "Never use" list,
and move anything that is for reviewers only into the private notes.
```

```text
Follow VOICE.md. Check this proposal against section 5 and list each rule it
breaks, with the line quoted and a fixed version. Also add up the outline
minutes and the abstract word count.
```
