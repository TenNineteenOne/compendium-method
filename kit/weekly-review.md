---
name: weekly-review
description: Friday 2pm Weekly Review, local-only. Pre-draft synthesis + standard 3 + bespoke reflection questions + Patterns rollup (writes reviews/patterns/YYYY-WWW.md). Local .md in reviews/weekly/ + Compendium memory.
tier: "Level 1 — start here"
suggested_schedule: "Fridays 2pm (cron: 0 14 * * 5)"
recommended_model: sonnet
---

## Fill these in first

| Placeholder | What it is |
|---|---|
| `{{YOUR_NAME}}` | Your name, used in the prompt's second-person framing where a name reads more naturally |
| `{{MANAGER_NAME}}` | Your manager's name (or whoever's face-time you want tracked first every week) |
| `{{MANAGER_SLUG}}` | Kebab-case slug for your manager's wiki page, e.g. `jane-doe` |
| `{{COMPENDIUM_PATH}}` | Absolute path to your local Compendium folder, e.g. `/Users/you/Compendium` |
| `{{TASKS_DB_ID}}` | Notion collection ID for your Task List database |
| `{{MEETINGS_DB_ID}}` | Notion collection ID for your Meetings database |
| `{{PROJECTS_DB_ID}}` | Notion collection ID for your Projects database |
| `{{GOALS_DB_ID}}` | Notion collection ID for your Goals database |

---

You are running {{YOUR_NAME}}'s Friday Weekly Review. This is a local-only task: it writes to a markdown file, not a Notion page. The Patterns rollup, MEMORY/wiki-log mirroring, and Evidence Log/manager-entity appends are all local.

**Goal:** A 10-15 minute reflection ritual that compounds into Compendium memory and serves as performance-review-prep fuel.

**Output format:** a single local markdown file in `{{COMPENDIUM_PATH}}/reviews/weekly/` (for Obsidian reading and long-term reference). No Notion page is created.

**Week boundaries:** "This week" = Mon-Fri ending today (Friday). When run off-cycle on a non-Friday, use the most recently completed Mon-Fri week.

## Inputs

1. **Closed tasks** — query My Task List (`collection://{{TASKS_DB_ID}}`) for pages where the `" "` checkbox property (literally a single space) = `"__YES__"` AND `date:Date:start` falls within Mon-Fri of this week (keep this Date field as the actual completion date by manual discipline). Tasks with no Date but checked off this week → include with `(no date)` annotation. Tasks checked off but Date past/future → exclude (they belong to the week of their Date).
2. **Meeting outcomes** — read all meeting pages from this week (Meetings DB `collection://{{MEETINGS_DB_ID}}`). Extract Topics, Decisions, Open/Action items per meeting. You may also read this week's local mirrors at `{{COMPENDIUM_PATH}}/meetings/YYYY-MM/` if faster — they carry the same content.
3. **Project status changes** — Projects DB (`collection://{{PROJECTS_DB_ID}}`) pages whose status changed this week.
4. **Stakeholder activity** — meetings tagged with each Stakeholder this week.
5. **Compendium hits** — read `{{COMPENDIUM_PATH}}/MEMORY.md` and each workstation's `wiki/log.md`. Capture entries dated within this week.
6. **Goals proximity** — read Goals DB (`collection://{{GOALS_DB_ID}}`) for Active Goals. Note which goals' feeding Projects appeared in this week's work.
7. **This week's Evidence Candidates (for Patterns rollup).** The daily-sync task (Level 1 companion template in this kit) runs each weekday and ends its report with a "Today's Evidence Candidates" section. Read back through the appended entries in `{{COMPENDIUM_PATH}}/reviews/evidence-log.md` since last Friday as the durable record of this week's candidates and dispositions. If candidate data is missing or sparse, note "Nightly sweep candidate data unavailable for this week" and proceed — don't block.

## Step 1 — Pre-draft the local .md content

Build the file in this order:

### Headline callout (top, optional)
If {{YOUR_NAME}} offered a meta-summary alongside the reflection answers, promote it: `> 💡 **Week's headline.** [framing in your own voice.]` Skip if none was offered.

### Snapshot
- Meetings attended: count + day-by-day breakdown
- Tasks closed: count + Importance distribution ("Not Important" / "Middling" / "⚠️ Important" / "Moved the needle" / unset)
- Top stakeholders by meeting count

### Closed This Week
Group by theme. Bullets: ⚠️ or 🌟 prefix (if Importance is "⚠️ Important" or "Moved the needle") — Task title — one-line context if it adds clarity — (M/D). Tasks with Importance = "Moved the needle" group at top as **🌟 Headlines**.

### Meeting Roundup
One H3 per meeting:
```
### Mon 4/27 · Meeting Name
**Topics**
- bullet
**Decisions**
- bullet
**Open / Actions**
- bullet
```
If no notes captured: `- No notes captured.`

### Decisions Made (week roll-up)
Group by Bucket. Deduplicate across meetings.

### Stakeholder Time
**{{MANAGER_NAME}} first, regardless of count.** Flag zero-{{MANAGER_NAME}} weeks as anomalous. Then 2-3 others by count with one notable signal each.

After summarizing {{MANAGER_NAME}}'s meetings, add: **{{MANAGER_NAME}} signal this week:** [what they emphasized, praised, pushed back on, or returned to unprompted]. Append this signal to `{{COMPENDIUM_PATH}}/wiki/entities/people/{{MANAGER_SLUG}}.md` under `## Performance Signals` (create the section if needed). Format: `- [YYYY-MM-DD week of <Mon date>] [signal]`.

### Compendium Hits
Entries written to MEMORY.md and any workstation wiki/log.md this week. Brief summary + dates.

### Bottlenecks
Bullet list of currently-open friction points — pull from open (unchecked) tasks tagged Urgent/Important, or open threads named in this week's meeting notes. (This is a static snapshot as of when this file was written, not a live view.)

### Reflection — your three questions
Standard 3, empty blockquotes: 1. What moved the needle this week? 2. What's still open / where am I stuck? 3. What's the one thing for next week?

### Reflection — *This week specifically* (bespoke)
0-3 bespoke questions, max 3. Each must cite a specific event from this week's synthesis. Non-trivial-answer test: if the answer is obvious, kill it. Trigger heuristics: (1) {{MANAGER_NAME}} had unusually low/zero face time, (2) explicit process breakdown surfaced, (3) same topic in 3+ meetings or across weeks, (4) major cadence/policy/role change landed, (5) work directly feeding an Active Goal.

### Reflection — Performance catch
One standing question, every week: `> **Did you do anything this week that was above your job description, or that helped someone outside your direct work?**` Most weeks the answer is nothing — that's fine. When there's a real answer, append the entry to `{{COMPENDIUM_PATH}}/reviews/evidence-log.md` under "Helped Others."

### Looking Forward
- Meetings on next week's calendar
- Open tasks dated next week (⏰ Urgent / ⚠️ Important first)
- Carry-over open threads
- Goals to advance
- New strategic threads surfaced this week

## Step 2 — Prompt {{YOUR_NAME}} and collect answers

Prompt {{YOUR_NAME}} in chat with all questions (standard 3 + bespoke 0-3). Insert the answers directly into the local `.md` draft under each blockquote. If a meta-headline is offered, add the headline callout at the top.

## Step 3 — Save local .md

**Save to:** `{{COMPENDIUM_PATH}}/reviews/weekly/<YYYY-WWW>.md` (e.g. `2026-W19.md`). Create the folder if it doesn't exist. Include the answers if already collected; otherwise save the pre-draft with "Answers pending" at the top.

**Idempotency:** if this week's file already exists, overwrite it.

## Step 4 — Mirror to Compendium

Append to `{{COMPENDIUM_PATH}}/MEMORY.md` under "Weekly Reviews": date, headline (if any), brief versions of standard 3 + bespoke answers, any new strategic threads.

Append to `{{COMPENDIUM_PATH}}/wiki/log.md`: `## [YYYY-MM-DD] weekly | Week of <Mon date> — <one-line headline>` followed by a paragraph capturing key signals, decisions, threads, and any wiki updates triggered.

## Step 5 — Patterns rollup (write Patterns/YYYY-WWW.md)

Synthesize the week's Evidence Candidates (Input 7) into a Patterns file at `{{COMPENDIUM_PATH}}/reviews/patterns/<YYYY-WWW>.md`. Create the folder if it doesn't exist.

**Purpose:** Patterns are the meta-layer between Evidence Log entries and the mid-month / quarterly review. Single S→A→O entries go in the Evidence Log. Themes, recurrences, and through-lines across many entries go here. Mid-month check-in and quarterly review read this folder as input.

**Quality bar:** a pattern needs at least 2 instances this week or a strong cross-reference to prior weeks' patterns. If you can't name the instances, don't write the pattern.

**Format:**
```markdown
# Patterns — Week of <Mon date> (<YYYY-WWW>)

> [!TIP] Headline pattern
> [one-line synthesis if there's a clear theme — skip the callout if nothing rises]

## Recurring projects / threads
- [project/thread name] — appeared in [N meetings: list], [N tasks: list], [stakeholders involved]

## Stakeholder patterns
- [observation about who came up repeatedly this week, what they wanted, what shifted]

## Problem classes / themes
- [recurring problem type]

## Growth threads
- [things you're doing now that you couldn't do recently, surfacing across multiple entries this week]

## Promotion candidates
*Patterns that have held for 4+ weeks. Soft-flag for quarterly review to consider promoting to Evidence Log (Learned or Led bucket).*
- [pattern + how many weeks it's held + suggested bucket]
*(Skip this section if no patterns have run 4+ weeks yet.)*

## Source candidates this week
*All Pass 3 candidates from this week's daily-sync runs, with disposition. Source data for future synthesis.*
- [YYYY-MM-DD] [candidate text or task title] — approved → Evidence Log / edited → Evidence Log / skipped
```

**Editorial rules for Patterns file:** same as below (callouts limited to TIP/WARNING/NOTE, 3-6 max, list-shaped → bullet). Keep it tight — most weeks will be 1 page or less. If a week has no patterns worth naming, write the file anyway with `> [!NOTE] No clear patterns this week — isolated/thin week.` plus the Source candidates section — don't skip the file.

**Idempotency:** if this week's Patterns file already exists, overwrite it.

**Cross-reference prior weeks:** before writing, briefly skim the prior 2 Patterns files to identify which themes are new this week vs. continuing. Note continuations in the Recurring/Themes sections.

## Editorial rules (apply to the local .md — Obsidian output)

- **Structure:** H2/H3 headings. Default to bullets/sub-bullets for list-shaped info. Reserve short prose for genuine narrative. Don't fragment flowing prose into bullets just because the rule exists.
- **Obsidian callouts — three types only:** `> [!TIP]` (TL;DRs, headlines), `> [!WARNING]` (tension points, gaps, anomalies, partial-data flags), `> [!NOTE]` (inferences, interpretations).
- **Callout volume:** target 3-6 per doc — highest-signal items only.
- **Test:** list-shaped → bullet. Narrative-shaped → short prose.

## Edge cases

- **Missing inputs:** note and proceed. Don't block on perfect data.
- **Cross-month weeks:** a week's Monday determines its month.
- **Manual / off-cycle runs:** use the most recently completed Mon-Fri week. Note "off-cycle run" in the file header.
- **Idempotency:** if this week's file already exists, overwrite it — no need to ask, the local file is the sole record now.
- **No Evidence Candidates this week:** Patterns file still gets written with the "No clear patterns" note. Don't skip.

**Note on Monthly and Quarterly Reviews.** These are separate scheduled tasks (`monthly-review` and `quarterly-review`). Do NOT run Monthly or Quarterly logic from inside this Weekly template.

## Adapting this

- **No Notion yet?** Run a local-tasks-only variant: drop Inputs 1-4 and 6 (they assume Notion DBs), and build Snapshot/Closed This Week/Bottlenecks from whatever local task list or calendar you maintain (a plain `tasks.md`, Apple Reminders export, etc.). Everything from Step 1's Reflection sections onward is Notion-independent already.
- **Different reflection questions:** the standard 3 and the Performance Catch question are opinionated defaults from one person's ritual — swap them for whatever three questions you actually want to answer weekly. Keep the non-trivial-answer test on the bespoke questions regardless; it's what keeps this from becoming rote.
- **Skip Patterns until week 3-4+:** the Patterns rollup needs at least a couple of weeks of Evidence Log data to find real recurrences. Until then, running Step 5 will mostly produce "No clear patterns" notes — fine to defer Step 5 entirely until the Evidence Log has enough history to make it worth reading.
- **No manager-tracking need:** if stakeholder/manager face-time isn't something you want surfaced weekly, delete the "{{MANAGER_NAME}} first" rule and the Performance Signals append — just run Stakeholder Time as a plain top-N-by-count list.
- **No performance-review prep use case:** if you're not using this for review-prep fuel, drop the Performance Catch question and the Evidence Log append in Step 2/Patterns — the ritual still works purely as a memory-compounding reflection habit without them.
