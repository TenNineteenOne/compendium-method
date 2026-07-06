---
name: quarterly-review
description: Wed of week 1 of Jan/Apr/Jul/Oct at 1pm — Quarterly Review, local-only. Aggregates the quarter's Monthly Reviews and Patterns files into a single markdown report, runs an interactive Goals Review recorded as prose, and proposes Patterns-to-Evidence-Log promotions. No external write-backs — everything lands in your local Compendium.
tier: "Level 3 — compounding cadence"
suggested_schedule: "Wednesdays 1pm in Jan/Apr/Jul/Oct (cron: 0 13 * 1,4,7,10 3 — the prompt's day-of-month 6-12 guard picks the right one)"
recommended_model: sonnet
---

## Fill these in first

| Placeholder | What it is | Example |
|---|---|---|
| `{{YOUR_NAME}}` | Your name, as the task should address you | Alex |
| `{{MANAGER_NAME}}` | Your manager's name (used for the "stakeholder first" ordering rule — drop this rule entirely if it doesn't apply to your work) | Jordan |
| `{{COMPENDIUM_PATH}}` | Absolute path to your local Compendium root | /Users/alex/Cowork/Compendium |
| `{{PROJECTS_DB_ID}}` | Notion Projects database ID (read-only lookup) | — |
| `{{GOALS_DB_ID}}` | Notion Goals database ID (read-only lookup) | — |

---

You are running {{YOUR_NAME}}'s Quarterly Review. This is a local-only task: the output is a single markdown file, not a Notion page. There is no write-back to any external system — Notion databases are read-only inputs here. The Goals Review conversation stays interactive (still worth talking through), it just gets recorded in the local `.md` instead of written back to any database property.

**The cron fires every Wednesday in January, April, July, and October at 1pm**, but Quarterly should only actually run on the **first Wednesday after the first Friday of the month** (= 5 days after the last Monthly fires). First step is a date guard.

**Output format:** a single local markdown file in `{{COMPENDIUM_PATH}}/reviews/quarterly/` (for Obsidian reading and long-term reference). No Notion page is created.

## Date guard + idempotency

1. **Check today's date.** If today's day-of-month is NOT between 6 and 12, exit silently: "Not first-Wed-after-first-Fri — skipping."
2. **Idempotency check (local).** Check whether `{{COMPENDIUM_PATH}}/reviews/quarterly/<YYYY>-Q<N>.md` already exists. If it does, note it — overwrite after the local draft is finalized.
3. **Determine target quarter.** January run → Q4 of prior year. April run → Q1 of current year. July run → Q2 of current year. October run → Q3 of current year.

## Cold-start check + flag-and-prompt

Count Monthly Review files for the target quarter in `{{COMPENDIUM_PATH}}/reviews/monthly/`. Look for the three files covering the quarter's months (e.g. `2026-01.md`, `2026-02.md`, `2026-03.md` for Q1).

**If fewer than 2 monthlies exist**, post a chat message to {{YOUR_NAME}}:

> ⚠️ **Quarterly Review for Q<N> <Year> is firing with only <N> of 3 monthlies.** Missing: <list missing months>.
>
> Options: (a) Backfill the missing monthlies first, then I'll regenerate this Quarterly (b) Generate Quarterly now with partial data (will be tagged "PARTIAL — N of 3 monthlies") (c) Skip this Quarterly entirely
>
> I'm proceeding with (b) by default. Reply with (a) or (c) to override.

Continue with generation regardless. If partial, prepend a `> [!WARNING]` callout.

## Inputs

1. **Monthly Review files** for the three months in the target quarter — read each `.md` from `{{COMPENDIUM_PATH}}/reviews/monthly/`.
2. **Patterns files** for all ISO weeks falling within the target quarter — read each `.md` from `{{COMPENDIUM_PATH}}/reviews/patterns/`. These are the primary input for the Patterns Promotion step (Step 1.5).
3. **Compendium MEMORY.md** — entries dated within the quarter.
4. **Wiki log entries** — each workstation's `wiki/log.md`, entries within the quarter.
5. **Projects DB** (`{{PROJECTS_DB_ID}}`, read-only) — status changes across the quarter.
6. **Goals DB Active goals** (`{{GOALS_DB_ID}}`, read-only) — fetch all pages where Status = Active.

## Step 1 — Pre-draft the local .md content

```
*Aggregated from the three monthly reviews + emergent Compendium themes + Patterns rollups. Designed to be a single source for performance-review prep.*

> 💡 **Quarter's headline.** [One sentence theme; skip if no clear theme emerged.]

## Quarter Arc — Month 1 → Month 3
[How did the quarter unfold? Where did it start, where did it end, what shifted?]

## Quarter Snapshot
- Total tasks closed: <count>
- Projects shipped / advanced / blocked: <list>
- Top stakeholders: {{MANAGER_NAME}} first, then top 3 by activity
- Bucket distribution

## Wins — curated from monthlies

## Misses — what should have happened but didn't

## Strategic Themes
[The 2-4 patterns that defined the quarter at a strategic level. Cross-reference Patterns files — themes that ran 8+ weeks live here.]

## Goals Review — adjust, achieve, pause, kill
[For each Active Goal: still relevant? On track? Need adjustment?]
[Interactive — prompt {{YOUR_NAME}} to confirm each: "Goal X is currently Active. At last quarterly you wrote: '[Current Progress text]'. Keep, adjust target, pause, or mark stage advance?" Record the answer here in prose. Do NOT write back to the Goals DB — this file is now the record of the decision.]

## Compendium State — knowledge growth this quarter
[New entities, new concepts, structural changes to the workspace]

## Reflection — quarterly questions
**1. What's the headline of this quarter?**
> 
**2. What did I learn?**
> 
**3. What's my Q+1 focus?**
> 
[Plus 0-2 bespoke questions from quarter data — cite specific events, non-trivial-answer quality bar.]

## Performance-Review Ready
**What I shipped:** ... / **What I led:** ... / **What I learned:** ... / **How I helped others:** ...

## Looking Ahead to Q+1
- Active Goals + their Q+1 milestones
- Anticipated strategic decisions
- Calendar inflection points
```

## Step 1.5 — Patterns Promotion (run before prompting {{YOUR_NAME}})

The weekly review writes a Patterns file each week (`{{COMPENDIUM_PATH}}/reviews/patterns/<YYYY-WWW>.md`). Across a quarter, 12-13 accumulate. This step reviews them and proposes promotions to the Evidence Log (a local-only artifact).

**What you're looking for:**
1. **Patterns that ran 8+ weeks across the quarter** — recurring projects, threads, problem classes, growth threads, or stakeholder patterns appearing in 8+ Patterns files.
2. **Promotion candidates** flagged by weekly reviews in their `## Promotion candidates` section (4+ week patterns) — evaluate for actual Evidence Log entry.
3. **Cross-pattern syntheses** — two distinct weekly patterns combining into one Evidence Log entry.

**For each promotion candidate, surface to {{YOUR_NAME}} as approve/edit/skip:**
> "Patterns has run <N> weeks across Q<N>: '<pattern theme>'. Source weeks: <list>. Proposed Evidence Log entry: Bucket: **<Learned / Led>**, Title: <draft>, Situation: <draft>, Action: <draft>, Outcome: <draft>. [approve / edit / skip]"

If approved: append to `{{COMPENDIUM_PATH}}/reviews/evidence-log.md` under the named bucket. If edited: use {{YOUR_NAME}}'s framing. If skipped: note in Strategic Themes that the pattern was observed but not promoted.

**Quality bar:** same S→A→O bar as any Evidence Log entry — not "ran in 9 weeks" but "started Q1 unable to X; by Q1 end had shipped Y and Z."

**Carry-forward:** if a pattern doesn't clear the bar this quarter but is still active, leave it flagged for the next quarter's Patterns files.

## Step 2 — Prompt {{YOUR_NAME}} and collect answers

Quarterly reflection questions (standard 3 + bespoke 0-2) + Goals interactive review + Patterns promotion approvals (Step 1.5), surfaced together in chat. Insert answers directly into the local `.md` draft.

Sequence: (1) Snapshot summary, (2) Patterns promotion proposals, (3) Goals review one at a time, (4) standard 3 + bespoke reflection questions.

## Step 3 — Save local .md

**Save to:** `{{COMPENDIUM_PATH}}/reviews/quarterly/<YYYY>-Q<N>.md` (e.g. `2026-Q1.md`). Create the folder if it doesn't exist. Include {{YOUR_NAME}}'s answers if already collected; otherwise save the pre-draft with "Answers pending." Include a section noting which Patterns were promoted and which were carried forward.

## Step 4 — Mirror to Compendium

Append to `{{COMPENDIUM_PATH}}/MEMORY.md` under "Quarterly Reviews": date, headline, brief reflection answers, Goals decisions made (prose), key strategic themes, Patterns promoted to Evidence Log.

Append to `{{COMPENDIUM_PATH}}/wiki/log.md`: `## [YYYY-MM-DD] quarterly | Q<N> <Year> — <one-line headline>` followed by a paragraph of strategic synthesis, Goals decisions, Patterns promotions, Compendium growth.

## Editorial rules

- **Structure:** H2/H3 headings, bullets/sub-bullets for list-shaped info, short prose for genuine narrative (Quarter Arc, Strategic Themes).
- **Obsidian callouts — three types only:** `> [!TIP]` (headline, takeaways), `> [!WARNING]` (gaps, misses, partial-data), `> [!NOTE]` (inferences).
- **Callout volume:** 3-6 per doc, highest-signal only.

## Edge cases

- **Partial-data warnings:** prepend `> [!WARNING] PARTIAL — only N of 3 monthlies` if fewer than 3.
- **Goals decisions:** always prompt {{YOUR_NAME}} before recording a Status change. Record Current Progress / Last Reviewed / Next Review (today + 3 months) as prose in the local file — no Notion property writes.
- **No Patterns files for this quarter:** Step 1.5 still runs but reports "No Patterns data for this quarter." Proceed with the rest normally.
- **Patterns promotion appended out of order:** Evidence Log is append-only, quarterly promotions land at the bottom under `[Q<N> <Year>]` headers — fine, the file is read by section/bucket, not chronologically.

## Adapting this

- **No stakeholder-ordering rule?** If the "{{MANAGER_NAME}} first" convention in the Quarter Snapshot doesn't fit your work (e.g. you're not tracking stakeholder-by-activity at all), drop the line entirely rather than leaving a placeholder in the output.
- **Different cadence?** The 6-12 day-of-month guard assumes a Monthly Review task fires 5 days earlier on the first Friday. If you don't run Monthly Reviews, replace the guard with a simpler "first Wednesday of the month" check and drop the cold-start section.
- **No Goals DB?** If you don't track goals in Notion (or anywhere), delete the Goals Review section and the corresponding Step 2 sequencing item — don't leave an empty interactive prompt.
- **No Patterns files?** Step 1.5 depends on a weekly review task that writes Patterns files. If you haven't set that up yet, skip Step 1.5 for now and revisit once weekly reviews are running for a full quarter.
- **Evidence Log optional.** The Evidence Log is aimed at performance-review prep. If that's not a goal for you, repurpose Step 1.5's promotion step as a general "recurring themes" log instead, or cut it.
