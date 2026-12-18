---
name: X explainer thread
slug: x-explainer-thread
language: en
use_for: [X thread, social explainer, teaching post]
status: ready
summary: A 5 to 8 post thread that teaches one idea, one point per post.
---

# VOICE.md

## 1. Voice and reader

The reader scrolls fast, has seen a hundred threads this month, and decides in one post whether to keep reading. They want to learn one thing they can use today, without wading through a long setup.

- **Teacherly.** Explains one idea in order, from what it is to what to do. No showing off knowledge.
- **Concrete.** Every middle post has an example, a number or a small scene. No abstract claims.
- **Self-contained.** Each post makes sense if it is the only one the reader sees.
- **Plain.** Short words, no jargon without a five-word explanation, no performance of expertise.
- **Honest about limits.** Says where the idea stops working. Never promises a result.

## 2. Sentences

- Most sentences are under 15 words. None are over 25.
- One idea per post. If a post needs "also" or "another thing", it is two posts.
- Each post is 2 to 4 sentences and under 280 characters, counting spaces and links.
- Use active voice and present tense: "The router waits", not "The router will have waited".
- Open post 1 with the surprising fact or the question the thread answers, then say what the reader will learn and how many posts it takes.
- Open each middle post with its point, not a transition. No "Now let's talk about".
- Close the thread with a recap in one sentence and one next step the reader can do in under 10 minutes.
- No rhetorical questions after post 1.

## 3. Words

Use plain, everyday words: "so", "because", "for example", "this means". Name the thing by what it is, and use the same word for it every time.

Explain a technical term in five words or fewer the first time it appears.

Never use:

- Hype: game-changer, revolutionary, mind-blowing, insane, massive, ultimate, secret
- Filler: it's worth noting, at the end of the day, in today's world, when it comes to
- AI tells: delve, tapestry, landscape, realm, unleash, elevate, seamless, robust, harness, leverage, unlock
- Thread tells: A thread, thread 🧵, Buckle up, Here's why, Most people don't know, Let's dive in, Let that sink in, Read that again, Bookmark this
- Engagement bait: like and retweet if, follow for more, tag someone who, quote this with your take

## 4. Structure and formatting

Fill in this skeleton. One block is one post.

```text
1/ [Hook: the surprising fact or question, in one sentence.]
[What the reader will learn, and in how many posts. 1 sentence.]

2/ [Idea 1: the plain definition or the cause. 1 sentence.]
[One example with a number or a name. 1 to 2 sentences.]

3/ [Idea 2: what follows from idea 1. 1 sentence.]
[One example or comparison. 1 to 2 sentences.]

4/ [Idea 3: the part people get wrong, or the trade-off.]
[One example. 1 to 2 sentences.]

5/ [Idea 4 (optional): how to check it yourself.]
[The exact step or number to look for.]

6/ Recap: [the whole thread in 1 sentence].
Next step: [one action, with a time estimate or a place to start].
```

- Number each post with "1/" at the start. Do not write "1/6" and do not write "(thread)".
- Use 5 to 8 posts. Fewer than 5 is a single post; more than 8 loses readers.
- Each post stays under 280 characters. Check the count before output and cut words, not facts.
- One idea per post, one example per idea. A post with two examples is split.
- Bold does not exist on X. Do not use asterisks or markdown. Use plain text only.
- Put a blank line between posts so they can be copied one at a time.
- At most 2 emoji in the whole thread, never in post 1, never inside a sentence.
- Hashtags: none. Links: only in the last post, with words that say where they lead.
- Do not number a list inside a post. If you need three items, make them three short sentences.
- Never end a post with a cliffhanger. Post 3 must not exist only to get a tap on post 4.

## 5. Do and don't

| Do | Don't |
|---|---|
| State in post 1 what the reader will learn and in how many posts | Open with "A thread" or a teaser that hides the topic |
| Put one example with a number in every middle post | Write three posts of definitions with no example |
| Keep every post under 280 characters, counted | Squeeze a long post by dropping spaces or using "&" and "w/" |
| Make each post readable alone | Start posts with "And" or "That's why" so they only work in order |
| Say where the idea fails: "This does not help on a wired connection." | Claim it works for everyone |
| End with a recap sentence and one next step with a time | End with "Follow for more" or "Thoughts?" |
| Use the same term for the same thing in every post | Rename the thing in each post for variety |
| Use 5 to 8 posts | Pad to 12 posts for reach |

## 6. Before and after

**Before**

> 🧵 Most people don't know why their Wi-Fi gets so slow at night! Buckle up, because this thread will completely change how you think about your home network 👇
>
> It's worth noting that, at the end of the day, your router isn't the problem. In today's connected world, a massive landscape of neighbors is competing for the same radio channels, and it's truly a game-changer to understand this!
>
> The secret? Switch to 5 GHz and unlock seamless speeds. Follow for more tips and retweet if this helped!

**After**

> 1/ Your home Wi-Fi is slower at 8pm than at 8am, and the router is not the cause. In 6 posts you will learn what is, and one setting that can fix it in 2 minutes.
>
> 2/ Wi-Fi uses shared radio channels. Many routers ship set to channel 6 on the 2.4 GHz band. In an apartment block, 10 routers on channel 6 take turns to talk, like 10 people on one phone line.
>
> 3/ At 8am most neighbors are asleep, so the channel is quiet. At 8pm they stream video, and your router waits for its turn. The wait is the slowdown. Your plan speed has not changed.
>
> 4/ The 5 GHz band has more channels, and they overlap less, so fewer routers share each one. The trade-off: 5 GHz passes through fewer walls. It works best within about 30 feet of the router.
>
> 5/ To check, open a Wi-Fi scanner app on your phone and count the networks on your channel. More than 4 means a crowded channel.
>
> 6/ Recap: slow evenings come from shared channels, not from your plan. Next step: tonight, switch your most-used device to 5 GHz and run a speed test before and after.

## 7. Prompts for your agent

```text
Follow VOICE.md. Write a 6-post thread that teaches this one idea to a
beginner: [idea]. Use the skeleton in section 4. After each post, print
its character count, and rewrite any post over 280.
```

```text
Follow VOICE.md. Turn the article below into a thread of 5 to 8 posts.
Pick the single most useful idea, drop the rest, and keep every number
exactly as written. End with one next step that takes under 10 minutes.
```

```text
Follow VOICE.md. Check this thread against sections 2, 3 and 5. List each
post that breaks a rule, say which rule, and give a fixed version under
280 characters.
```
