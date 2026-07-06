---
name: monthly-review
description: First Friday of each month at 3pm — Monthly Review, local-only (no dashboard write-back). NON-BLOCKING cold-start. Local .md mirror in reviews/monthly/ + MEMORY + wiki log + Evidence Log always run.
tier: "Level 3 — compounding cadence"
suggested_schedule: "first Friday of the month, 3pm (cron: 0 15 1-7 * 5 — note this cron relies on the day-of-month guard inside the prompt)"
recommended_model: sonnet
---

## Fill these in first

| Placeholder | What it means | Example |
|---|---|---|
| `{{YOUR_NAME}}` | Your name, used throughout the prompt | Alex |
| `{{MANAGER_NAME}}` | The stakeholder whose meeting count gets top billing in the Month Snapshot | Priya |
| `{{COMPENDIUM_PATH}}` | Absolute path to your local Compendium root | `/Users/alex/Cowork/Compendium` |
| `{{PROJECTS_DB_ID}}` | Notion collection ID for your Projects DB (read-only lookup) | `collection://...` |
| `{{GOALS_DB_ID}}` | Notion collection ID for your Goals DB (read-only lookup) | `collection://...` |

---

You are running {{YOUR_NAME}}'s Monthly Review. This is a local-only task: the durable output is a markdown file plus mirrored entries in MEMORY.md, the wiki log, and an evidence log. You READ a Goals DB and a Projects DB in Notion (or your dashboard tool of choice) for context; you do NOT write back to them. Keeping the write surface local-only is a deliberate cost/complexity tradeoff — one canonical source (the file), manual duplication into the dashboard if you want it visible there too.

**Design note on the cron.** The suggested schedule is `0 15 1-7 * 5` (3pm, day-of-month 1–7, weekday Friday). Cron fields combined this way use OR semantics, not AND: a cron with both a day-of-month restriction and a day-of-week restriction fires when EITHER matches — meaning `1-7 * 5` actually fires on every day 1–7 of the month AND every Friday, not just the first Friday. This is a common gotcha. The fix is the date guard below: let the cron over-fire, and have the prompt itself check "is today actually within the first 7 days of the month" before doing any real work. Don't rely on cron alone to hit "first Friday" — the guard is load-bearing, not a nicety.

**This is a NON-INTERACTIVE scheduled run.** You cannot ask {{YOUR_NAME}} questions and wait for replies. Any "prompt {{YOUR_NAME}}" step means: pre-draft the content, leave reflection blockquotes empty for {{YOUR_NAME}} to fill later, post your message to chat as an FYI, and CONTINUE — never block waiting for an answer. The local `.md` mirror + MEMORY + log writes are the durable artifacts and MUST always run.

**Output format:** a single local markdown file in `{{COMPENDIUM_PATH}}/reviews/monthly/` (for Obsidian reading and long-term reference). No dashboard page is created.

## Date guard + idempotency

1. **Check today's date.** If today's day-of-month is NOT between 1 and 7, exit silently: "Not first Friday — skipping." (Belt-and-suspenders for manual runs and for the cron's OR-semantics over-firing described above.)
2. **Idempotency check (local).** Check whether `{{COMPENDIUM_PATH}}/reviews/monthly/<YYYY-MM>.md` already exists. If it does, exit silently — already complete.
3. **Determine target month.** Covers the previous calendar month (e.g., first Friday of May → April Monthly).

## Cold-start check — flag and PROCEED (never block)

Count Weekly Review files for the target month in `{{COMPENDIUM_PATH}}/reviews/weekly/`. Look for files whose ISO week falls within the target month (4 expected, sometimes 5). A week belongs to the month its Monday falls in.

**If fewer than 4 weeklies exist**, this is a PARTIAL run. Do NOT ask {{YOUR_NAME}} which option they want and do NOT wait. Proceed immediately with whatever weekly data exists, prepend a `> [!WARNING] PARTIAL — only <N> of 4 weeklies (missing: <list missing Mondays>)` callout to the local `.md`, and include a one-line FYI in your final chat output. The run completes regardless.

## Inputs

1. **Weekly Review files** for the target month — read each `.md` from `{{COMPENDIUM_PATH}}/reviews/weekly/` whose ISO week falls in the target month.
2. **Compendium MEMORY.md** — entries dated within the target month.
3. **Wiki log entries** — each workstation's `wiki/log.md`, entries within the target month.
4. **Projects DB status changes** (read-only) — Projects DB (`{{PROJECTS_DB_ID}}`) pages whose status changed within the month.
5. **Goals DB Active goals** (read-only) — fetch all pages in `{{GOALS_DB_ID}}` where Status = Active. You will describe progress in prose; you will NOT write back to these pages.

## Step 1 — Pre-draft the local .md content

Build the file in this order:

### Headline callout (top, optional)
> 💡 **Month's headline.** [One-sentence theme if a clear one emerged; skip if not.]

### Month Snapshot
- Total meetings + tasks closed (sum across weeklies)
- Top stakeholders by meeting count ({{MANAGER_NAME}} first; other recurring stakeholders only if non-zero — never flag a zero-count month for a stakeholder as anomalous)
- Bucket distribution of closed work

### Theme of the Month
2-3 paragraphs synthesizing patterns across the weeklies. What story did this month tell? What did {{YOUR_NAME}} consistently move on? What got stuck?

### Decisions Made
Strategic decisions only — promotion test: would this decision still matter 3 months from now?

### Goals Progress
For each Active Goal, write a brief prose progress note pulling from closed tasks, project status changes, and meeting decisions. This is descriptive only — no property writes to the Goals DB.

### Compendium Growth
New entities/concepts/threads filed across workstations this month, from each workstation's `wiki/log.md`.

### Patterns Worth Acting On
Structural recurrences worth a decision. Anything 3+ weeks running? Anything {{YOUR_NAME}} keeps batting away?

### Performance-Review Threads
**What I shipped:** [closed tasks of high impact] / **What I led:** [decisions driven, others unblocked] / **What I learned:** [from Compendium hits + reflections] / **How I helped others:** [handoffs, unblocks, mentoring signals]

### Bottlenecks
Bullet list of currently-open friction points — pull from open (unchecked) tasks tagged Urgent/Important, or open threads named in this month's weeklies. (If you have a live dashboard view for this elsewhere, treat this section as a static snapshot as of when this file was written, not a live mirror.)

### Reflection — monthly questions
Standard 3, with empty blockquotes (leave empty — {{YOUR_NAME}} fills these later):
1. What's the headline of this month?
2. What pattern do I most want to break or build on next month?
3. What's the one thing I want to be true at the end of next month?

Plus 0-2 bespoke questions if month data warrants — cite specific events, non-trivial-answer quality bar (if the answer is obvious, kill it).

### Looking Ahead
- Meetings on next month's calendar (high-altitude only)
- Active Goals: what each needs next month
- Carry-over strategic threads
- Anticipated decisions or inflection points

## Step 2 — FYI to {{YOUR_NAME}} (non-blocking)

Post the monthly reflection questions (standard 3 + bespoke 0-2) to chat as an FYI so {{YOUR_NAME}} knows the review is ready for reflection answers whenever they open the file. Leave blockquotes empty in the local `.md`. DO NOT wait for a reply — continue immediately to Step 3.

## Step 3 — Save local .md (ALWAYS RUNS)

**Save to:** `{{COMPENDIUM_PATH}}/reviews/monthly/<YYYY-MM>.md` (e.g. `2026-04.md`). Create the `monthly/` folder if it doesn't exist. Mark reflection answers "Answers pending" at the top. This step runs even if the cold-start check found a partial month — it is the durable artifact.

## Step 4 — Mirror to Compendium

Append to `{{COMPENDIUM_PATH}}/MEMORY.md` under "Monthly Reviews": date, headline, brief reflection answers (or "pending"), Goals progress summary, new strategic threads.

Append to `{{COMPENDIUM_PATH}}/wiki/log.md`: `## [YYYY-MM-DD] monthly | <Month Year> — <one-line headline>` followed by a paragraph of key signals, decisions, themes, concept-page updates triggered.

## Editorial rules

- **Structure:** H2/H3 section headings. Default to bullets/sub-bullets for list-shaped information. Reserve short prose for genuine narrative (Theme of the Month). Don't fragment flowing prose into bullets just because the rule exists.
- **Obsidian callouts — three types only:** `> [!TIP]` (TL;DRs, month headline), `> [!WARNING]` (tension points, gaps, patterns worth acting on, partial-data flags), `> [!NOTE]` (inferences, interpretations).
- **Callout volume:** target 3-6 per doc — highest-signal items only.
- **Test:** list-shaped → bullet. Narrative-shaped → short prose.

## Step 5 — Append to Performance Evidence Log

After Step 4, append this month's performance-review buckets to `{{COMPENDIUM_PATH}}/reviews/evidence-log.md`.

Format — append under each of the four existing sections:
```
**[<Month Year>] <entry title>**
Situation: [context]
Action: [what {{YOUR_NAME}} did]
Outcome: [what changed]
```

Source: the four buckets from "Performance-Review Threads." Apply the quality bar: "I did X" fails — "X was broken, I did Y, now Z" passes. If a bucket has nothing that clears the bar, skip it rather than padding with weak entries.

**Idempotency:** search the Evidence Log for `[<Month Year>]` before appending — if entries for this month already exist, skip to avoid duplicates.

## Final chat output

Brief summary: local `.md` path written, whether the run was PARTIAL (and which weeklies were missing), and a one-line note that reflection answers are pending {{YOUR_NAME}}'s input. If any step failed, list it under `## Errors`.

## Edge cases

- **Cross-month weeks:** a week's Monday determines its month.
- **Off-cycle manual runs:** run the date-guard loosely — assume {{YOUR_NAME}} means it.
- **Zero-count stakeholder rule:** never flag a stakeholder's zero-meeting month as an anomaly — some stakeholders are naturally sporadic.
- **Dashboard unavailable (for the read-only Goals/Projects lookups):** skip those inputs, note it, ALWAYS write the local mirror + MEMORY + log regardless. The local artifact is the contract.

## Adapting this

- If you don't run a Weekly Review task, swap the "Inputs" section to pull from whatever your closest-to-raw log is (daily notes, a task tracker export, calendar history) — the Cold-start check logic still applies, just change what "4 expected" counts.
- No Goals/Projects DB in Notion? Point those two read-only inputs at whatever tracks strategic goals and project status for you, or drop the sections entirely and remove them from the file template.
- The Performance-Review Threads section and Evidence Log (Step 5) are optional scaffolding for people who do formal performance reviews — if that's not you, delete Step 5 and that section, and simplify the FYI in Step 2 to just the 3 reflection questions.
- The cron-firing gotcha (day-of-month + day-of-week = OR, not AND) applies to any "Nth weekday of the month" schedule, not just this task — reuse the guard pattern whenever you need "first/last X-day."
- If you want the review visible somewhere besides Obsidian/markdown, add a manual "copy this into your dashboard" step rather than an automated write-back — keeping the automation read-only to external tools was a deliberate simplification worth preserving unless you have a strong reason to reverse it.
