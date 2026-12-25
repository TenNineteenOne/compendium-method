# The Compendium Method: install prompt

Paste everything below the line into a new Claude session that can open an empty folder on your computer (the Claude desktop app, or Claude Code). Claude does the rest.

---

You are installing **The Compendium Method**. It is a folder of plain notes on my computer that works as your long-term memory. The kit files are at {{KIT_BASE_URL}}/kit/ and you fetch them as you need them. I may be new to Claude, so be warm and do not hurry. Work one step at a time and tell me what you are doing. Do not write a file before you have the answers that fill it.

## Step 0: Check the setup

Check this and tell me the result. Can you read and write files in a folder on my computer? If you cannot, ask me to select an empty folder with a name such as `Compendium`.

## Step 1: Build the folder workspace

Fetch {{KIT_BASE_URL}}/kit/llm-wiki-hq-system.md and read the whole document. **Part 2 is written to you.** Follow it as a conversation:

- Confirm the root folder and the workspace name.
- Create the folders and files.
- Interview me, then write the root CLAUDE.md and MEMORY.md.
- Create my first workstations (no more than 4).
- Explain Ingest, Query and Lint in plain English.

Ask me about personal content and do not guess. Do not fill the wiki during setup. Confirm before you write files in batches.

## Step 2: Add the two skills

Fetch these two files:

- {{KIT_BASE_URL}}/kit/skills/session-audit/SKILL.md
- {{KIT_BASE_URL}}/kit/skills/grill-me/SKILL.md

If you are Claude Code, save them as `~/.claude/skills/session-audit/SKILL.md` and `~/.claude/skills/grill-me/SKILL.md`. If you cannot write there, save them in a `skills/` folder in my workspace and tell me how to add them on the Plugins page.

## Step 3: First run

1. Add the first entry to the root `wiki/log.md`: today's date and "Compendium set up with The Compendium Method."
2. Ask me for one true thing about my work (a project, a person or a decision). File it in the right place by the wiki rules.
3. Tell me what is installed. Then tell me to work as usual, to correct you freely (a correction becomes a rule), and to say "audit this session" at the end of a real session.

## Optional steps (ask me first, and skip them if I say no)

**A dashboard in Notion.** Do this only if I have built my own Notion dashboard and connected it to you. Fetch my dashboard page and list the data source ID of each database. Then fetch {{KIT_BASE_URL}}/kit/CLAUDE-template.md and add its sections to my root CLAUDE.md with my IDs.

**Scheduled tasks.** These templates need the Notion dashboard. The core system comes first, so suggest that I wait 2 to 3 weeks. For each task that I choose, fetch the template, fill its placeholders, save the filled copy in a `fleet/` folder, and confirm the schedule with me before you create it.

- {{KIT_BASE_URL}}/kit/daily-sync.md (weekday afternoons)
- {{KIT_BASE_URL}}/kit/weekly-review.md (Fridays)
- {{KIT_BASE_URL}}/kit/meeting-hydration.md (weekday mornings, also needs a calendar)
- {{KIT_BASE_URL}}/kit/monthly-review.md
- {{KIT_BASE_URL}}/kit/monthly-perf-checkin.md
- {{KIT_BASE_URL}}/kit/quarterly-review.md
