---
name: session-audit
description: "End-of-session check that finds corrections, preferences, decisions and new facts, then proposes where to save each one. Use when I say 'audit this session', 'session audit', 'what did we miss' or 'end of session check'."
---

# Session audit

Run this at the end of a session. It catches the things I told you that the compendium does not hold yet, so that I do not have to say them again.

It does one job: find what is new, propose where to save it, and wait for my answer.

## Step 1: Read the compendium

Read these notes if they exist:

1. The root `CLAUDE.md` (rules).
2. The root `MEMORY.md` (facts).
3. The `CLAUDE.md` and `MEMORY.md` of each workstation that this session used.
4. Any reference note that this session used, for example `00_Resources/voice-principles.md`.

## Step 2: Read the session

Read the session from the start. Look for four kinds of thing.

1. **Corrections.** I changed or rejected your work. What rule explains the change? Example: I changed "Best regards" to "Thanks". The rule: sign off with "Thanks" to colleagues.
2. **Preferences.** I said "always", "never", "from now on" or "I prefer".
3. **Decisions.** I chose one option, set a date or settled a question.
4. **New context.** I told you a fact, we learned something worth a wiki note, or I attached a file worth keeping in `raw/`.

## Step 3: Remove what is already saved

Compare each finding with the notes that you read. Keep only the new ones.

## Step 4: Propose

Show each finding like this:

```
[Number]. [What happened]
- Text to save: [the exact words]
- Where: [file and heading]
- Why: [one sentence]
```

Put rules about behaviour in `CLAUDE.md`. Put facts in `MEMORY.md`. Put knowledge that I will use again in `wiki/`, and name the source of each claim.

Put clear findings under "Recommended". Put findings that need my judgment under "Your call".

Do not propose pay, HR, health or other people's private details. If there is nothing new, say "Nothing new to save." Do not invent findings.

## Step 5: Wait, then write

Write nothing until I say yes. I can approve all, some or none. After my answer, write only what I approved, and say what you wrote and where.
