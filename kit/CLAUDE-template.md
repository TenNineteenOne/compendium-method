# CLAUDE.md addendum (optional): Notion dashboard and scheduled tasks

> **What this file is:** two optional sections your Claude appends to the **root CLAUDE.md** created during the LLM-Wiki + HQ setup (see `llm-wiki-hq-system.md`, which owns the memory system, wiki operations, routing, and session-audit rules — none of that is repeated here). Fill every `{{PLACEHOLDER}}`: the Notion DB IDs come from the dashboard that you built. After you connect Notion, ask Claude to "fetch my dashboard page and list the database IDs".

---

## Notion dashboard (state layer)

The Work Dashboard in Notion is the thin dashboard layer for live state. The wiki is canonical for facts, decisions, and rationale; Notion is canonical for current status.

| Field | Source of truth |
|---|---|
| Project rationale, decisions, history, citations | Wiki |
| Task status, urgency/importance, dates | Notion (My Task List) |
| Meeting live pages, agendas, action items | Notion (Meetings) |
| Project status (kanban), deadlines | Notion (My Projects) |
| Goals + progress notes | Notion (Goals) |
| Durable facts about people | Wiki entity pages (Notion Stakeholders = quick reference) |

**Never write "current status" prose into wiki body content** — it drifts. Wiki holds durable knowledge; Notion holds the live verb-noun next action.

### Notion IDs

- Dashboard page: `{{DASHBOARD_PAGE_ID}}`
- My Task List: `{{TASKS_DB_ID}}` — completion checkbox property is literally named `" "` (a single space); Urgency: ⏰ Urgent / Middling / Not Urgent / Habit; Importance: Not Important / Middling / ⚠️ Important / Moved the needle
- Meetings: `{{MEETINGS_DB_ID}}`
- Meeting Series: `{{MEETING_SERIES_DB_ID}}`
- My Projects: `{{PROJECTS_DB_ID}}`
- Goals: `{{GOALS_DB_ID}}`
- Stakeholders: `{{STAKEHOLDERS_DB_ID}}`
- Buckets: `{{BUCKETS_DB_ID}}`

## The fleet (scheduled tasks)

Filled-in copies of the scheduled-task prompts live in `fleet/` at the root. The tasks read and write these locations (they create them as needed):

```
meetings/          ← meeting mirrors, YYYY-MM/YYYY-MM-DD-<slug>.md (daily sync writes these)
tasks/             ← task-completion ledger, YYYY-MM.md
reviews/           ← weekly/ monthly/ quarterly/ patterns/ monthly-checkin/ + evidence-log.md
docs/              ← shared reference docs tasks read at runtime (e.g. meeting-page-body.md), optional
fleet/             ← the filled-in task prompts themselves
```

**Review cadence + evidence log.** The fleet writes weekly, monthly, and quarterly reviews into `reviews/`. The evidence log at `reviews/evidence-log.md` accumulates performance-review material under four buckets — Shipped / Led / Learned / Helped Others. Quality bar for an entry: "I did X" fails; "X was broken, I did Y, now Z is true" passes.

**Manager signals.** Facts about {{MANAGER_NAME}} — what they emphasize, praise, question, or return to — accumulate on `wiki/entities/people/{{MANAGER_SLUG}}.md` under `## Performance Signals`.

**Out of scope.** The fleet never sends emails or messages on my behalf, never takes actions on external services beyond the wired-up Notion/calendar workflows, and never makes decisions for me. If asked to expand any of that, ask first.
