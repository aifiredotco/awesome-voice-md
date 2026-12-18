---
name: Interface microcopy
slug: ux-microcopy
language: en
use_for: [buttons, error messages, empty states, toasts, dialogs]
status: ready
summary: Short interface strings: buttons, labels, errors, empty states, dialogs and toasts.
---

# VOICE.md

## 1. Voice and reader

The reader is in the middle of a task inside the app. They glance at a string for under 2 seconds, often on a small screen, and act on it. They want to know what a control does, what went wrong, and what to do next. They are not reading a page. Every string competes with the thing they came to do.

- **Brief.** Each string is as short as it can be and still be complete. A label that fits in 3 words does not take 5.
- **Literal.** A button says what happens when you press it. A message says what the app did or could not do.
- **Consistent.** One word for one thing across the whole product. If it is "project" on one screen, it is never "workspace" or "folder" on another.
- **Calm.** Errors state the cause and the fix. They never blame the person and never joke.
- **Specific.** Names the file, the field, the number or the date. "menu-draft.pdf is 31 MB" beats "File too large".

## 2. Sentences

- Buttons and menu items are 1 to 3 words. Tabs and column headers are 1 to 2 words.
- Messages are 1 or 2 sentences. Each sentence is under 12 words. No message is over 100 characters unless it is a destructive confirmation.
- Use active voice and present tense for states: "Your file is uploading". Use past tense for completed actions: "Project renamed".
- Say the cause first, then the fix: "The file is 31 MB. Upload one under 25 MB."
- Single phrases (buttons, labels, tabs, toast titles) have no final period. Full sentences have one.
- Opening: the first word of a button is a verb. The first words of an error are the thing that failed.
- Closing: a message ends on the fix or the next action. No sign-off, no apology unless the app lost the person's work.

## 3. Words

Use the person's word for the thing, not the system's. Use "sign in", "turn on", "turn off", "delete" (gone for good), "remove" (taken out, still exists elsewhere), "cancel" (stop a process or end a plan). Pick one term for each object and keep it in a short glossary at the top of the project.

Write numbers as digits: "3 files", "25 MB", "30 days". Use sentence case for every string, including buttons and menu items. Do not use title case. Do not use ALL CAPS for emphasis.

Never use:

- UI tells: Oops, Uh-oh, Whoops, Something went wrong (alone), Invalid input, Are you sure? (alone), Submit, Click here, Error 500 shown without an explanation
- Blame: you entered, you failed to, illegal, bad, wrong password (use "That password doesn't match")
- Filler: please, kindly, simply, just, successfully, in order to, at this time
- Hype: awesome, amazing, magical, supercharge, powerful, seamless, effortless
- AI tells: delve, unlock, elevate, harness, leverage, streamline, robust
- Vague nouns: item, entry, data, information (name the real thing)

## 4. Structure and formatting

Fill in the pattern for the element you are writing. Do not write a string without a pattern.

```text
BUTTON (1 to 3 words, no period)
  [Verb] [object]            Save changes · Invite teammate · Export CSV
  Pair destructive buttons:  [Verb] [object] / Keep [object]

FIELD LABEL (1 to 3 words, no colon)
  [Noun]                     Billing email
  Helper text (optional, under 60 characters, one sentence):
  [What to enter or the limit.]   Use the address that gets invoices.

ERROR (under 100 characters)
  [What happened]. [How to fix it].
  Field level:  [Field] needs [what it needs].   Password needs 8+ characters.

EMPTY STATE (title under 6 words, body under 15 words)
  [Title: what goes here]    No files yet
  [Body: what it is for]     Files you upload to this project show up here.
  [One button: first action] Upload file

DESTRUCTIVE CONFIRM
  Title:   [Verb] [named thing]?               Delete "Spring menu"?
  Body:    [What is lost]. [Whether it can be undone].
  Buttons: [Verb] [object] / Keep [object]     Delete project / Keep project

SUCCESS TOAST (under 40 characters, past tense, no period)
  [Object] [past-tense verb]                   Project renamed

TOOLTIP (under 50 characters, no period unless 2 sentences)
  [What the control does, or its shortcut.]    Copy link · Rename (R)

LOADING / PROGRESS (under 30 characters)
  [Verb-ing] [object]…                         Uploading 2 files…
```

- Put the primary action on the right and name it with a verb and an object. Never "OK", "Yes" or "No" as a button label.
- A confirmation dialog names the thing and states the consequence. Add a count when there is one: "This deletes 14 files and removes 3 members."
- Toasts report finished actions only. Do not use a toast for an error the person must act on; use an inline message next to the field.
- Place error text next to the field that failed. Use the field's name in the message.
- Use "you" and "your" for the person. Use "we" only when the company did something: "We couldn't save your changes."
- No exclamation marks except in a first-run welcome, and then at most 1. No emoji in errors, dialogs or buttons.
- Use an ellipsis (…) only for a menu item that opens more choices or for a loading state.
- Links inside messages say where they go: "View billing settings", never "Click here" or "Learn more" alone.
- Spell out a limit once with its unit: "25 MB". Do not write "25mb" or "25 megabytes" in the same product.

## 5. Do and don't

| Do | Don't |
|---|---|
| Button: "Delete project" | Button: "OK" or "Yes" |
| Pair it with "Keep project" | Pair it with "Cancel" when Cancel could mean either |
| Error: "Password needs 8+ characters." | "Invalid input" |
| Error: "menu-draft.pdf is 31 MB. Upload a file under 25 MB." | "Oops! Something went wrong." |
| Empty state with 1 button: "Upload file" | An empty table with no text |
| Toast: "Project renamed" | "Your project has been successfully renamed!" |
| Same word everywhere: "project" | "Project" here, "workspace" there |
| Sentence case: "Invite teammate" | Title case: "Invite Teammate" |

## 6. Before and after

One screen: the Files tab of a project called "Spring menu" in an invented project app, Corvane. Facts: uploads are limited to 25 MB and to PNG, JPG and PDF files. The project holds 14 files and 3 members. Deleted projects stay in Trash for 30 days.

**Before**

> **Empty state:** 🎉 Oops! Nothing to see here yet! Click here to get started and unlock the power of file sharing!
> **Upload error:** Error 500. Something went wrong. Invalid input. Please try again.
> **Button:** Submit
> **Delete dialog:** Are you sure? Are you sure you want to permanently delete this item? Press OK to continue or Cancel to go back.
> **Toast:** Success! Your project has been successfully renamed!

**After**

> **Empty state**
> No files yet
> Files you upload to this project show up here.
> [Upload file]
>
> **Upload error**
> menu-draft.pdf is 31 MB. Upload a file under 25 MB.
> *(second error)* logo.gif can't be uploaded. Use PNG, JPG or PDF.
>
> **Button**
> Upload file
>
> **Delete dialog**
> Delete "Spring menu"?
> This deletes 14 files and removes 3 members. You can restore it from Trash for 30 days.
> [Delete project] [Keep project]
>
> **Toast**
> Project renamed

## 7. Prompts for your agent

```text
Follow VOICE.md. Write the interface strings for [screen name] in [product].
List each element (buttons, labels, helper text, errors, empty state, dialogs,
toasts) in a table with the string and its character count. Use the patterns
in section 4. Here are the states and limits: [paste].
```

```text
Follow VOICE.md. Rewrite the strings in this file. Keep every fact and every
limit. Replace each word from the "Never use" list, fix any button that is not
a verb plus an object, and report any term used for the same thing in 2 ways.
```

```text
Follow VOICE.md. Audit these strings against section 5. List each one that
breaks a rule, with the file and line, the rule, and a fixed version.
```
