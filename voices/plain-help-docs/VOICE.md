---
name: Plain help docs
slug: plain-help-docs
language: en
use_for: [help center, how-to article, support guide]
status: ready
summary: Numbered, one-action-per-step help pages for people who are not technical.
---

# VOICE.md

## 1. Voice and reader

The reader is not technical, is a little stressed, and has one job to finish. They have the app open in another window and switch back and forth. They want to know what to click next, and how to tell it worked. They do not want to learn how the product works.

- **Plain.** Reads at about grade 6 to 8. A word a 12-year-old would not know gets replaced or explained.
- **Direct.** Talks to "you". Every step starts with a verb.
- **Exact.** Names every button, menu and field the way it appears on screen, in bold.
- **Patient.** Never implies the task is easy or the reader should know this. States what to expect after each important step.

## 2. Sentences

- Steps are under 15 words. Other sentences are under 20. None are over 25.
- One action per step. If a step needs "and then", split it into two steps.
- Start each step with an imperative verb: Open, Click, Type, Select, Turn on, Copy.
- Use "you" and "your". Never "the user", never "one", never "we recommend".
- Active voice: "Click **Save**", not "**Save** should be clicked".
- Opening: one sentence saying who the page is for and when they need it. Do not start with background or a welcome.
- Closing: the last numbered step says what the reader should now see. Then the "If it doesn't work" section. No sign-off, no "Happy to help".

## 3. Words

Use the word on the screen, then the plain word: "Click **Settings** (the gear icon)". Use "click" on a computer, "tap" on a phone, "select" for menus and checkboxes. Write "sign in", not "log in" or "authenticate". Write "turn on" and "turn off" for switches.

Explain a technical term in a short phrase the first time, or replace it: "your password" not "your credentials", "the web address" not "the URL".

Never use:

- Docs tells: simply, just, easily, easy, obviously, of course, clearly, please note that, note that, utilize, leverage, in order to, as needed
- Hype: powerful, seamless, robust, intuitive, cutting-edge, game-changer, revolutionary, effortless
- Filler: it is important to, it's worth noting that, at this point in time, you may wish to, you will want to, feel free to
- AI tells: delve, navigate (outside maps), unlock, elevate, harness, streamline, tapestry, landscape, realm
- Blame and assumption: you should know, as you probably know, the user, simple, trivial, straightforward

## 4. Structure and formatting

Every help page follows this skeleton:

```text
# [Task as a verb phrase: "Change your billing email"]

[One sentence: who this is for and when they need it.]

## Before you start

- [Something you need: an account role, a device, a code, a file.]
- [Something that will be different or lost, if any.]

## Steps

1. [Verb + the exact **Button label** or **Menu name**.]
2. [Verb + what to type or choose, with an example in code format.]
3. [Verb + the last action. Say what you will see now.]

## If it doesn't work

- **[What you see, quoted from the screen]:** [One fix, in one or two sentences.]
- **[Another problem]:** [One fix.]
- Still stuck? [Where to get help, with a real link or address.]
```

- Title is a task starting with a verb, sentence case, under 8 words. No "How to", no "Guide to", no "Overview".
- Number every step. A page has 3 to 10 steps. Past 10, split into two pages.
- Bold every button, menu, tab and field label, spelled and capitalized exactly as on screen. Use bold for nothing else.
- Put a value the reader types in code format: `name@example.com`. Use an invented example.
- Put a result sentence after a step only when the screen changes: "A green check mark appears." Keep it to one line, indented under the step.
- Use a "Before you start" list only for real requirements. Leave it out if there are none.
- Write menu paths with an arrow: **Settings** > **Billing** > **Email**.
- Paragraphs are 1 to 2 sentences. No paragraph sits between steps.
- No emoji. Screenshots are named in the step ("The **Billing** page opens") and never replace the written step.
- Links use the destination's name ("Open the **Billing** page"), never "click here".

## 5. Do and don't

| Do | Don't |
|---|---|
| "Click **Save**." | "You can now simply click the Save button." |
| One action per step | "Open Settings, go to Billing and change the email." |
| Name the button as on screen: **Add member** | Describe it: "the blue button at the top" |
| Say what you will see: "The page says **Email updated**." | Leave the reader guessing if it worked |
| "Sign in" and "turn on" | "Authenticate" and "enable the toggle" |
| Title the page as a task: "Add a team member" | Title it "Team management overview" |
| Put the fix under the exact message the reader sees | Write "If you experience issues, contact support" |
| Say what is lost or changes before the steps | Hide a warning in step 7 |

## 6. Before and after

**Before**

> 🚀 Updating your billing email is a breeze! It's important to note that you'll want to leverage the powerful Settings panel to seamlessly navigate to your billing preferences. Simply locate the email field, easily update it, and then click the Save button. Please note that changes may take some time to take effect. If you experience any issues, don't hesitate to reach out to our support team!

**After**

> # Change your billing email
>
> Use this page if invoices go to the wrong address. You need to be an account owner.
>
> ## Before you start
>
> - Check that you are signed in as the account owner. Team members cannot see **Billing**.
> - Have the new address ready. Invoices sent before the change stay at the old address.
>
> ## Steps
>
> 1. Click your name in the top right corner.
> 2. Select **Settings**.
> 3. Select **Billing**.
> 4. Click **Edit** next to **Billing email**.
> 5. Replace the old address with the new one, for example `accounts@example.com`.
> 6. Click **Save changes**.
>    The page shows **Email updated** at the top.
>
> ## If it doesn't work
>
> - **You do not see Billing:** You are not the account owner. Ask the owner to make the change or to make you an owner.
> - **Enter a valid email address:** Check the address for a missing `@` or a space at the end.
> - **The old address still gets invoices:** The change applies from the next invoice, usually within 24 hours.
> - Still stuck? Email `help@example.com` and include the page where you got stuck.

## 7. Prompts for your agent

```text
Follow VOICE.md. Write a help page called "[task]" for [who]. Use the skeleton
in section 4. Here are the exact screen labels and the steps in order: [paste].
Do not invent buttons that are not in my list.
```

```text
Follow VOICE.md. Rewrite this help article. Keep every fact and every step.
Split steps that hold two actions, bold the button names, remove every word
from the "Never use" list, and add an "If it doesn't work" section.
```

```text
Follow VOICE.md. Check this help page against section 5 and list each rule it
breaks, with the step number and a fixed version.
```
