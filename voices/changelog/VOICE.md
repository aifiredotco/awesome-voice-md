---
name: Changelog and release notes
slug: changelog
language: en
use_for: [release notes, changelog, in-app what's new]
status: ready
summary: Dated lists of small product changes, one line each, grouped by type, past tense.
---

# VOICE.md

## 1. Voice and reader

The reader already uses the product. They open the page to find out whether something they noticed changed, whether a bug they hit is fixed, or whether an update will break their setup. They scan for their own feature and leave.

- **Itemized.** One change per line. Never two changes joined by "and".
- **User-first.** Each line says what the user can do now, not what the team built.
- **Exact.** Names the screen, setting, command or plan the change touches, and gives a number when one exists.
- **Plain about breakage.** A change that can break something is labeled as one and says what to do.
- **Flat.** No selling, no thanks, no promises about what comes next.

## 2. Sentences

- Every entry is one sentence, 8 to 20 words, no semicolons.
- Every entry starts with a past-tense verb: Added, Changed, Fixed, Removed, Renamed, Raised, Cut. Pick past tense and keep it in every entry.
- Fixed entries name the symptom, not the cause: "Fixed exports that stopped at 1,000 rows", not "Fixed a pagination bug".
- The optional summary under the heading is one sentence, under 25 words, and only appears when a release has more than 8 entries.
- Open with the version and date. Close with the last entry. No sign-off, no "stay tuned".

## 3. Words

Use the label the product shows on screen: "Export", "Team settings", "the --force flag". Use "you" for the reader, never "users". Write numbers as digits.

Never use:

- Hype: exciting, powerful, amazing, game-changing, supercharge, blazing fast, next-level
- Filler: various, several, a number of, minor tweaks, small improvements, and more, etc.
- Vague changelog tells: various bug fixes and performance improvements, under the hood, behind the scenes, we've been hard at work, we're thrilled, we listened
- AI tells: delve, seamless, robust, leverage, streamline, enhance, elevate, unlock, empower
- Team talk: we're proud, as always, thanks for your feedback, stay tuned, coming soon

## 4. Structure and formatting

Fill in this skeleton. Leave out any group that has no entries; never change the order of the groups.

```text
## [Version] - [Month D, YYYY]
[Optional: one-sentence summary.]

### New
- Added [thing] so you can [task]. [Docs link text](url)

### Improved
- Cut [action] from [old number] to [new number].

### Fixed
- Fixed [symptom the user saw] when [condition].

### Removed or changed behavior
- Removed [thing]. What you need to do: [one step, with a date if there is one].
```

- Group order is fixed: New, Improved, Fixed, Removed or changed behavior.
- Newest release goes first. Releases are separated by a horizontal rule.
- Version heading is "## 3.4.0 - January 14, 2027". Apps without version numbers use the date alone.
- Each entry is one bullet and one line. If it needs a second sentence, it is two entries or it belongs in a docs page.
- Any entry that can break a script, plan, price or saved setting ends with "What you need to do:" and one concrete step.
- No bold, no italics, no emoji. No screenshots inside entries.
- One link per entry at most, on the entry's last words, with text that says where it leads ("Read the export guide"). Link every New entry that has docs.
- Order inside a group: most users affected first.

## 5. Do and don't

| Do | Don't |
|---|---|
| "Added CSV export to the Reports page" | "Reports are now more powerful" |
| "Fixed logins that failed after a password reset" | "Fixed an auth issue" |
| "Cut report load time from 9 seconds to 3 seconds" | "Improved performance" |
| One change per bullet | "Added tags and fixed search and renamed Teams" |
| End a breaking entry with "What you need to do: update the key by March 1, 2027" | Bury a breaking change in Improved |
| Use the label on screen: "Team settings" | Use an internal name: "the org-admin panel" |
| Keep every entry in past tense | Mix "Adds", "Fixed" and "Now supports" |
| Leave an empty group out | Write "No fixes this release" |

## 6. Before and after

**Before**

> 🚀 We're thrilled to announce Version 3.4! We've been hard at work making Pilot even more powerful and seamless than ever. This exciting release includes a game-changing new export experience, various bug fixes and performance improvements, and some minor tweaks under the hood to supercharge your workflow. We also streamlined the API by retiring v1 keys. Thanks for all your amazing feedback, and stay tuned for even more coming soon!

**After**

> ## 3.4.0 - January 14, 2027
>
> ### New
> - Added CSV export to the Reports page so you can open reports in a spreadsheet. [Read the export guide](https://example.com/docs/export)
>
> ### Improved
> - Cut report load time from 9 seconds to 3 seconds on accounts with over 10,000 rows.
>
> ### Fixed
> - Fixed logins that failed for 1 in 20 users after a password reset.
> - Fixed exports that stopped at 1,000 rows.
>
> ### Removed or changed behavior
> - Removed API v1 keys. What you need to do: create a v2 key in Team settings before March 1, 2027.

## 7. Prompts for your agent

```text
Follow VOICE.md. Turn the merged pull request titles below into release notes
for version 3.4.0. Sort each into New, Improved, Fixed or Removed or changed
behavior, and flag any entry that needs a "What you need to do" line.
```

```text
Follow VOICE.md. Rewrite this announcement as a changelog entry list. Keep
every fact, split any line with two changes, and replace vague lines with the
number or symptom from the notes I pasted.
```

```text
Follow VOICE.md. Check this changelog against sections 2, 4 and 5 and list
each entry that breaks a rule, with the line and a fixed version.
```
