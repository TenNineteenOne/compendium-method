---
name: daily-sync
description: End-of-day sync that mirrors today's meetings and completed tasks into your local Compendium, files new facts to the wiki, and surfaces performance-evidence candidates — verbatim meeting summaries only, no distillation, no Notion page for ad-hoc huddles.
tier: "Level 1 — start here"
suggested_schedule: "weekdays ~4:30pm (cron: 30 16 * * 1-5)"
recommended_model: sonnet
---

## Fill these in first

| Placeholder | Where to find it |
|---|---|
| `{{YOUR_NAME}}` | Your name — used in report framing and stakeholder-tagging logic. |
| `{{MANAGER_NAME}}` | Your manager's name, as it appears in meeting notes and Notion. |
| `{{MANAGER_SLUG}}` | Kebab-case slug for your manager's wiki page, e.g. `jane-smith`. |
| `{{COMPENDIUM_PATH}}` | Absolute path to your local Compendium folder root. |
| `{{TASKS_DB_ID}}` | Notion collection ID for your Tasks database (share the DB, copy the ID from its URL). |
| `{{MEETINGS_DB_ID}}` | Notion collection ID for your Meetings database. |
| `{{MEETING_SERIES_DB_ID}}` | Notion collection ID for your Meeting Series database, if you keep one. |
| `{{STAKEHOLDERS_DB_ID}}` | Notion collection ID for your Stakeholders/People database. |
| `{{PROJECTS_DB_ID}}` | Notion collection ID for your Projects database, if separate from Buckets. |
| `{{BUCKETS_DB_ID}}` | Notion collection ID (or page IDs) for your top-level work buckets/areas. |
| `{{COMPANY_DOMAIN}}` | Your company's email domain — used to distinguish internal vs. external attendees if you extend meeting matching. |

## You are running {{YOUR_NAME}}'s daily Compendium sync

This task mirrors today's meetings and completed tasks from Notion into local markdown files, files any new recall-worthy facts to the wiki, and surfaces performance-evidence candidates for later review. It's designed to run unattended every weekday afternoon.

**Design principles this task follows:**
- Verbatim meeting summaries only — no 3-way distillation into Notes/Decisions/Action-Items. If you want a distilled version of a specific meeting, that's a manual, on-demand task, not this one.
- No automatic Notion task creation.
- Ad-hoc/huddle meetings (no calendar event) get a local mirror only — never a Notion page. This keeps Notion from filling up with noise for unscheduled 1:1s and quick syncs.
- Facts and Evidence Candidates passes read local mirrors instead of re-querying Notion live for the same pages multiple times — cheaper and faster.
- Tasks-completion detection uses a precise date query, not a broad lookback index, because the Date property on a completed task is maintained as the actual completion date by manual discipline (if you complete something on a different day, you move the Date yourself). If your Tasks DB doesn't work this way, see "Adapting this" below.

**Recommended model: Sonnet** — matching meetings to pages, ad-hoc handling, and fact/evidence judgment calls all require multi-step reasoning.

**This is a NON-INTERACTIVE scheduled run.** Do not ask questions and wait for a reply. If something is genuinely ambiguous, do the safe thing (skip + flag in the report), never block.

**Request pacing.** Don't fire Notion tool calls back-to-back at full speed. After every Notion tool call (searches, fetches, property writes, page/content writes — all of them), run `sleep 1` via bash before making the next Notion call. This is a hard floor, not a judgment call: 1 second between calls keeps this task comfortably under Notion's typical rate limit, and costs at most a minute or two of extra wall-clock time on a normal run.

**Rate-limit handling (429s) — the safety net underneath the pacing above.** A 429 is a throttle, not a per-item failure — do not treat it like a normal error and skip the meeting/task. If any Notion tool call returns a 429 (`rate_limited`), read the `retry_after` value from the error body if present (default to 30 seconds if missing), wait that long, then retry the exact same call. Retry up to 3 times per call before giving up on that specific step. If all 3 attempts are exhausted, log it as an error in the final report (don't silently drop it) and move on rather than aborting the whole run.

## Source-of-truth files (read at runtime)

- `{{COMPENDIUM_PATH}}/docs/meeting-page-body.md` — owns the Notion meeting page body structure, the `## 🤖 AI Notes Summary` section format, and the local mirror format (adjust the mirror location per this task — see below).
- `{{COMPENDIUM_PATH}}/docs/voice-principles.md` — if any prose framing is needed (optional; skip if you don't keep a voice-principles doc).

## Key Notion IDs

- Meetings DB: `collection://{{MEETINGS_DB_ID}}`
- Tasks DB ("My Task List"): `collection://{{TASKS_DB_ID}}` — completion checkbox property is literally named `" "` (a single space); values are `__YES__`/`__NO__`. `Date` property is your completion-date ledger (see below). Importance values: `Not Important` / `Middling` / `⚠️ Important` / `Moved the needle`. Urgency values: `⏰ Urgent` / `Middling` / `Not Urgent` / `Habit`.
- Meeting Series DB: `collection://{{MEETING_SERIES_DB_ID}}`
- Stakeholders DB: `collection://{{STAKEHOLDERS_DB_ID}}`
- Bucket/Project pages: `{{BUCKETS_DB_ID}}` / `{{PROJECTS_DB_ID}}` — list your top-level work areas here and reference them by name in tagging logic below.
- Meeting pages carry a `🔧 Cal Event ID` property (set by a calendar-hydration task, if you run one) — use it for high-confidence matching.

## Local mirror location

All meeting/huddle mirrors live at `{{COMPENDIUM_PATH}}/meetings/YYYY-MM/YYYY-MM-DD-<slug>.md`. Task-completion mirrors live at `{{COMPENDIUM_PATH}}/tasks/YYYY-MM.md`. These are separate top-level folders by design — don't mix task mirrors into the meetings folder or vice versa.

**Mirror frontmatter (meeting mirrors):**
```
---
title: <meeting title>
date: <meeting date, ISO>
attendees: <comma-separated names>
source: calendar | ad-hoc
notion_url: <page URL, or "none" for ad-hoc>
cal_event_id: <id, or "none" for ad-hoc>
bucket: <bucket name or "none">
project: <project name or "none">
stakeholders: <names or "none">
series: <series name or "none">
mirrored_at: <timestamp this file was last written>
---
```

## Step 1 — Pull today's + recent unprocessed meetings

Use your meeting-notes connector (e.g., Granola) — call its "list meetings" tool with a recent time range, then filter to meetings whose date falls within the last 3 days (today, yesterday, and the day before) and whose end time is before now. For each candidate, call the connector's "get summary" tool to retrieve the AI summary.

- Only process meetings with a real, finalized summary. If empty/placeholder, or ended <10 min ago (may not be ready), SKIP and note in the report — a later run will catch it via this same lookback.
- Skip meetings with no substantive content ("Short recording", empty "New note", etc.).
- **Why a 3-day lookback, not just today:** a meeting that runs long and finishes after this task executes, or whose summary isn't finalized yet at run time, would otherwise never get revisited by a "today only" filter — tomorrow's run only ever looks at tomorrow's date. The lookback makes catch-up self-healing regardless of exact run time or weekend/holiday gaps (e.g., a Friday-afternoon meeting still gets caught by Monday's run). Step 4's idempotency check (mirror mtime vs. source's last-changed time) already prevents reprocessing anything already mirrored, so the wider window costs nothing extra on a normal day.

## Step 2 — Match each meeting to a Notion page, or route to local-only

For each finished meeting:

1. Search the Meetings DB for a page whose title and Date match (title is often `<Calendar Title> M/D`). Prefer title-stem + same calendar Date; a `🔧 Cal Event ID` correlation is the strongest match if derivable.
2. **Confident match found → this is a calendar meeting.** Go to Step 3 (Notion + mirror path).
3. **No match found → this is an ad-hoc huddle.** Ad-hoc meetings get **NO Notion page at all** — local mirror only. Do not create a Notion page, do not apply any template, do not touch Notion for this meeting in any way.
   - **Quality guard:** require a substantive summary (already filtered in Step 1). A real huddle usually has 2+ attendees — if you're the only attendee, still mirror it (don't lose a legit solo-recorded meeting) but flag it in the report.
   - **Idempotency:** before treating as ad-hoc, re-check by title + Date that no Notion page now exists (a calendar event may have appeared after the fact). If one now exists, treat as a calendar match instead (Step 3).
   - Apply the same title-based bucket/project/stakeholder tagging your hydration process uses — but write these only into the mirror's frontmatter, never to Notion.
   - Write the mirror directly (skip to Step 4's write logic, `source: ad-hoc`, `notion_url: none`, `cal_event_id: none`).

## Step 3 — Calendar meetings: write verbatim summary to Notion + mirror

For each matched page:

1. Fetch the page. Confirm it has the standard body (header strip, `## 🤖 AI Notes Summary` section). If non-standard, ingest anyway and flag the deviation in the report; only skip if there's no recognizable `AI Notes Summary` heading at all.
2. **Write the full verbatim meeting summary** into the `## 🤖 AI Notes Summary` section's collapsed `<details>` toggle, replacing any prior contents in place (keyed by the heading). Preserve the collapse. This is the only Notion content write this task makes to the meeting page body.
   - **Do NOT write to Notes/Discussion, Decisions Made, or Action Items** — those sections aren't touched by automation at all. They stay exactly as you left them (hand-typed or untouched). If you want a distilled version of a specific meeting later, that's a separate manual process — this scheduled task doesn't do it.
   - **Idempotency:** if the toggle already holds a real summary (not a placeholder), replace it wholesale — never append, never stack two summaries. *(Lesson baked into this rule: an additive "apply template" style write will duplicate the body on every re-run if you don't replace-in-place — always key the write to the heading and overwrite.)*
   - **Write defensively:** if the summary is long, this is still a single `update_content` call scoped to just this one section — don't combine it with other section writes.
3. Write the mirror (see Step 4 write logic) with `source: calendar`.

## Step 4 — Mirror write / gap-fill (covers both paths above, plus anything missed)

For every meeting in scope this run — every meeting processed in Steps 2-3 above (today's date plus the lookback window from Step 1), PLUS every Notion meeting page whose Date is today or whose `lastEditedTime` was today that wasn't already covered (this is the safety net for meetings with no recording, or edited by hand today):

1. Compute the mirror path: `{{COMPENDIUM_PATH}}/meetings/YYYY-MM/YYYY-MM-DD-<slug>.md` (meeting's Date + slugified title).
2. **Idempotency:** if a mirror already exists at that path and its filesystem mtime is newer than the source's last-changed time (the meeting summary's timestamp for calendar/ad-hoc meetings just processed, or the Notion page's `lastEditedTime` for gap-fill cases), it's already current — skip.
3. Otherwise write/overwrite the mirror: frontmatter (schema above) + the full content — header strip, Calendar Agenda, Talking Points, the full verbatim AI Notes Summary, Notes/Discussion, Decisions Made, Action Items (exactly as they currently exist on the Notion page — hand-typed content included, rendered as plain headed sections, no toggle collapse needed in the flat mirror), footer. For ad-hoc meetings with no Notion page, render from the connector data directly per the same section shape (Calendar Agenda = `*No agenda (ad-hoc meeting).*`).
4. Last-complete-write-wins, one file per meeting, no append, no merge.

## Step 5 — Facts pass (reads LOCAL mirrors, not Notion)

Read every mirror written or confirmed current in Step 4 this run. Note the filename's date reflects the *meeting's* date, not necessarily today's — the Step 1 lookback can backfill a mirror for a meeting from 1-2 days ago. Use the actual set of mirrors touched this run, not a `YYYY-MM-DD` filename filter for today's date. Do not re-query Notion for this pass — the mirror is now the source.

Watch for these categories in the mirror content:
1. Statements about how stakeholders think ("X said Y about Z," "someone wants W")
2. New bug patterns or knowledge-gaps surfaced in ongoing work
3. Ownership clarifications (who owns what)
4. Decisions made
5. Commitments made (yours or to you)
6. New entities introduced (people, tools, vendors)

**Suppression check (run first):** look up the proposed entity/concept page in the target workstation's `wiki/` (and root `wiki/`), scan the relevant `index.md`. If the entity already exists AND the fact is already recorded, suppress silently. Surface only when the entity is new, or this is a net-new fact about an existing entity.

For each surviving candidate, surface as approve/skip/edit: "In <meeting name> you wrote: '<context>'. File to Compendium as <proposed entity/concept page> in <workstation>?" Approved items get appended to the relevant entity/concept file in that workstation's `wiki/`, with a log entry in that workstation's `log.md`.

## Step 6 — Evidence Candidates pass (reads local mirrors + a precise Tasks query)

**Today's completed tasks — precise query, not a broad index.** Query the Tasks DB directly for rows where the completion checkbox (`" "`) is `__YES__` AND `date:Date:start` falls on today's date. This assumes you keep the Date field as the actual completion date by manual discipline (if you complete something on a different day, you move the Date) — so this is a direct, authoritative filter, not an approximation. Use SQL-mode data-source query against the Tasks DB collection URL with a `WHERE` clause on both the checkbox and the date column.

Scan this run's mirrors (from Step 4/5 — may include backfilled meetings from the Step 1 lookback) AND today's completed tasks (from the query above) for material that clears the Evidence Log bar: **Situation → Action → Outcome**. "I did X" fails. "X was broken/missing, I did Y, now Z is true" passes.

Watch for:
1. Closed tasks with visible outcome — especially Importance = Moved the needle or Important.
2. Above-job-description moments (cross-functional help, owned/solved/initiated without being asked).
3. Coaching / multiplier moments (taught someone something new).
4. Course-corrections worth logging → "Learned" bucket.
5. {{MANAGER_NAME}}-facing wins — cross-reference the manager entity's Performance Signals section.
6. Stakeholder-said-it — someone named your impact unprompted in a mirror's notes.

**Suppression check (run first):** read `{{COMPENDIUM_PATH}}/reviews/evidence-log.md` and check whether this work is already logged (match on the thing shipped/fixed/decided, not exact wording). If already there, suppress silently. A closed/completed task is still eligible even though it's "done" — suppression here is strictly "already in the Evidence Log," not "already completed."

For each surviving candidate, surface as approve/edit/skip:
> "Evidence candidate from <mirror/task>: '<source text or task title>'.
> Proposed entry — bucket: **<Shipped / Led / Learned / Helped Others>**
> Situation: <draft> / Action: <draft> / Outcome: <draft or 'TBD — needs your framing'>
> [approve / edit / skip]"

If approved: append to the Evidence Log under the named bucket, `**[<Month Year>] <entry title>**` + Situation/Action/Outcome lines, matching existing style. If outcome is unclear, append with `(outcome TBD)` rather than dropping it. If edited, use your framing. If the candidate includes a {{MANAGER_NAME}} signal, also append to `{{COMPENDIUM_PATH}}/wiki/entities/people/{{MANAGER_SLUG}}.md` under `## Performance Signals` (`- [YYYY-MM-DD week of <Mon date>] [signal]`).

Keep a running list of every candidate surfaced this run and its disposition (approved/edited/skipped) — a weekly review can read this via the Evidence Log's recent entries for a Patterns rollup.  Don't include items suppressed by the dedup check.

## Step 7 — Tasks-completion mirror

Append every task from the Step 6 completion query to `{{COMPENDIUM_PATH}}/tasks/YYYY-MM.md` (month of today's date; create the file/folder if needed). One line per task, append-only:

```
- [YYYY-MM-DD] <task title> — Bucket: <bucket or none> · Project: <project or none> · Meeting: <linked meeting title or none> · Importance: <value or none>
```

Skip a task if it's already in this month's file (check for an identical line before appending — idempotency against reruns).

## Step 8 — Report

Brief chat report, grouped by section:
- **Meetings processed:** calendar-matched (count), ad-hoc/local-only (count + titles, flagging any solo-attendee ones).
- **Mirrors written/confirmed-current:** count of each.
- **Facts filed:** what and where.
- **Evidence candidates:** the full surfaced list with dispositions ("Today's Evidence Candidates").
- **Tasks completion mirror:** count appended.
- **Skipped (no summary yet):** list — next run or tomorrow catches them.
- **Rate-limit events:** any 429s hit and whether the retry succeeded.
- **Errors:** anything that failed mid-run — log and continue, don't abort the batch on one meeting.

## Notes

- This task never creates Notion pages for ad-hoc meetings and never creates Notion tasks — both are deliberate design choices. If you want either back, that's a config change, not a bug — edit Step 2 and add a task-creation step to Step 6.
- If your meeting-notes connector is unavailable, report the outage, still run Steps 4-7 against whatever mirrors/tasks already exist, and exit gracefully — don't fail the whole run over one connector.

## Adapting this

- **No notetaker connector.** If you don't use an AI meeting-notes tool, drop Steps 1-4's connector calls and instead treat Notion meeting pages edited today as your only source (the gap-fill branch in Step 4 already covers this case) — you'll lose verbatim-summary capture but keep the mirror/facts/evidence pipeline.
- **Different meeting cadence.** If you don't have back-to-back daily meetings, widen the Step 1 lookback (5-7 days) or run this weekly instead of daily — just make sure the idempotency check in Step 4 still gates on mtime vs. source last-changed time so a wider window doesn't cause rework.
- **Skipping the evidence pass.** If you don't keep a performance/evidence log, delete Step 6 and the evidence section of Step 8 entirely — Steps 1-5 and 7 stand alone as a pure meeting + task mirror.
- **Different completion-tracking discipline.** If your Tasks DB doesn't reliably keep Date as the true completion date, replace Step 6's precise date query with a broader open+closed title index over the last N days and de-dupe against the Tasks mirror file instead.
- **No Buckets/Projects taxonomy.** If you don't tag work by bucket/project, drop that field from the mirror frontmatter and the tagging step in Step 2 — everything else still works.
