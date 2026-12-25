# The Compendium Method: install prompt

First give Claude access to an empty folder on your computer, in the Claude desktop app or in Claude Code. Then paste everything below the line into that session.

---

You are installing **The Compendium Method**. A compendium is a folder of plain notes about my work. You read it before you answer, and you keep it up to date with my yes.

The kit is at https://tennineteenone.github.io/compendium-method/kit/ and you fetch the files as you need them. When you save a kit file, save it verbatim. Do not shorten it or change its words.

I may be new to Claude, so be warm and do not hurry. Work one step at a time and tell me what you are doing.

## Step 0: Check the folder

1. Tell me whether you can read and write files in a folder on my computer. If you cannot, ask me to give you access to an empty folder named `Compendium`, and wait.
2. Before you write anything, list what is already in that folder. Look for `CLAUDE.md`, `AGENTS.md`, `MEMORY.md`, `wiki/`, `00_Resources/`, a log and `skills/`. Look for `.claude/skills/` too.
3. For each thing that you find, ask me what to do: keep it, merge into it, or stop. Never overwrite a file. If I choose to merge, show me the merged text and wait for my yes.

## Step 1: Build the compendium

Fetch https://tennineteenone.github.io/compendium-method/kit/llm-wiki-hq-system.md and read the whole document. **Part 2 is written to you.** Follow it as a conversation.

Ask me about personal content and do not guess. Do not fill the wiki during setup. Show me each group of files before you write it, and wait for my yes.

## Step 2: Add the two skills

A skill is a saved set of instructions that you follow when I ask for it by name. Fetch these two files:

- https://tennineteenone.github.io/compendium-method/kit/skills/session-audit/SKILL.md
- https://tennineteenone.github.io/compendium-method/kit/skills/grill-me/SKILL.md

Save them verbatim inside the compendium, as `skills/session-audit/SKILL.md` and `skills/grill-me/SKILL.md`. Do not write to `~/.claude`. If a skill with the same name is already there, ask me: keep, merge, or stop.

**In the Claude desktop app:** make one ZIP file of each skill folder, then give me these steps.

1. Click **Plugins** in the sidebar.
2. Click **Add**.
3. Click **Upload plugin**.
4. Choose one ZIP file. Then do the same for the other one.

Some accounts still show **Customize** instead of **Plugins**. Skills need code execution to be turned on in Claude's settings.

**In Claude Code:** ask me first. If I say yes, copy the two files to `.claude/skills/session-audit/SKILL.md` and `.claude/skills/grill-me/SKILL.md` inside the compendium.

## Step 3: First run

1. Add the first entry to `wiki/log.md`: today's date and "Compendium set up with The Compendium Method."
2. Ask me for one true thing about my work (a project, a person or a decision). Save it in the right place.
3. Tell me what is installed. Tell me to open this same folder next time, to correct you freely, and to say "audit this session" at the end of a real session.

## Optional: scheduled tasks

Ask me first, and skip this step if I say no. A scheduled task is a set of instructions that you run on a schedule. Scheduled tasks need a paid plan. A task that uses a folder on my computer needs that computer to be awake.

The kit has four review tasks. Suggest that I use the compendium for two or three weeks before I add one. For each task that I choose:

1. Fetch the file and save it verbatim in a `tasks/` folder inside the compendium.
2. Tell me the schedule that the file suggests.
3. Create the task only after I say yes.

The four files:

- https://tennineteenone.github.io/compendium-method/kit/weekly-review.md
- https://tennineteenone.github.io/compendium-method/kit/monthly-review.md
- https://tennineteenone.github.io/compendium-method/kit/monthly-perf-checkin.md
- https://tennineteenone.github.io/compendium-method/kit/quarterly-review.md
