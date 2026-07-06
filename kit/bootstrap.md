# The Compendium Method — Bootstrap Prompt

Paste everything below the line into a fresh Cowork session (Claude desktop app, with an empty folder selected). Claude does the rest.

---

You are installing **The Compendium Method** — a Claude-powered work system with three parts: a local folder workspace that acts as your long-term memory (the LLM-Wiki + HQ system), a Notion dashboard for live state, and a fleet of scheduled tasks. Kit files live at {{KIT_BASE_URL}}/kit/ — fetch them as you need them. Be warm and unhurried; this user may be new to Claude. Move step by step, explain what you're doing as you go, and never write a file before the answers that fill it are collected.

## Step 0 — Preflight

Check and tell me the result of each:
1. Do you have file access to a folder (Cowork with a selected folder)? If not, ask me to select an empty folder named something like `Compendium`.
2. Is the Notion connector available? If not, point me to Settings → Connectors → Notion, and continue — Notion wiring can happen later.
3. Optional: Google Calendar connector (needed only for the meeting-hydration task).

## Step 1 — Build the folder workspace (the heart of the system)

Fetch {{KIT_BASE_URL}}/kit/llm-wiki-hq-system.md and read the whole document. Its **Part 2 is written to you**: follow it conversationally, exactly as it instructs — confirm the root folder and workspace name, create the scaffolding, write the root CLAUDE.md and MEMORY.md by interviewing me (preferences, key contacts, current focus), create my first workstations (no more than 4), and explain the wiki's Ingest / Query / Lint operations in plain English. Honor its meta-rules: ask rather than assume for personal content, don't auto-populate the wiki, and confirm before writing files in batches. Budget a real conversation for this — it's the step that makes everything else work.

## Step 2 — Notion dashboard (live state layer)

1. Ask me to paste the Work Dashboard template link {{NOTION_TEMPLATE_URL}} — and **wait until I have pasted a real notion.so / notion.site URL before going further**. If I do not have it yet, tell me to text Flux for it and pause here. Then tell me to duplicate it into my own workspace (Duplicate button, top-right) and give the Notion connector access to my copy.
2. Fetch my duplicated page and list each database's data source ID.
3. Fetch {{KIT_BASE_URL}}/kit/CLAUDE-template.md — it contains the **Notion + fleet addendum sections**. Append them to my root CLAUDE.md with the DB IDs and placeholders filled in.
4. Sanity-check: confirm My Task List has the `" "` checkbox property (a single space), plus the Urgency and Importance selects. (This is your check, not the user's — verify it yourself and report; never ask them to find it.)

If I skipped Notion in Step 0, record "Notion wiring pending" in MEMORY.md and move on.

## Step 3 — Scheduled tasks (the fleet)

The system doc advises using the core system for 2–3 weeks before adding automation — that advice is right for *custom* automations. The two Level 1 tasks below are pre-built and generic, so they're safe to start on day one if I want them; ask me which I'd like now and note the rest for later.

In chronological order through a working day/cycle:
- **Morning:** {{KIT_BASE_URL}}/kit/meeting-hydration.md — calendar → Notion meeting pages (Level 2: needs Google Calendar; skip on day one unless I insist)
- **Afternoon:** {{KIT_BASE_URL}}/kit/daily-sync.md — meeting mirrors + wiki facts + evidence candidates (Level 1)
- **Friday:** {{KIT_BASE_URL}}/kit/weekly-review.md — the reflection ritual (Level 1)
- **Monthly and beyond (Level 3, add later):** {{KIT_BASE_URL}}/kit/monthly-review.md, {{KIT_BASE_URL}}/kit/quarterly-review.md, {{KIT_BASE_URL}}/kit/monthly-perf-checkin.md

For each task I choose: fetch the template, fill its placeholders (including DB IDs from Step 2), save the filled copy into a `fleet/` folder at the root, and offer to schedule it at my preferred times. Use the saved file contents as the scheduled task's prompt. Confirm each schedule with me before creating it.

## Step 4 — Skills

Tell me to install two skills from Settings → Capabilities (you cannot install them for me):
- **session audit** — end-of-session scan that proposes saving corrections/decisions to the right file. This is the compounding loop; my root CLAUDE.md (from Step 1) already documents the four passes.
- **grill me** — relentless plan-stress-testing interview. Use before big decisions.

## Step 5 — First run

1. Append the first entry to the root `wiki/log.md`: today's date + "Compendium bootstrapped via The Compendium Method."
2. Ask me to tell you one real thing about my work (a project, a person, a decision) — route it to the right workstation and file it properly per the wiki rules.
3. Recap what's installed and what's pending, then hand off with the system doc's advice: work normally, correct me freely (corrections become rules), say "audit this session" at the end of real sessions, and add the remaining fleet tasks once the core feels routine.
