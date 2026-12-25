# The compendium system

A compendium is a folder of plain notes about your work. Claude reads it before it answers and keeps it up to date with your yes.

This system joins two ideas:

- Jeff Su's [Cowork Toolkit](https://coworkacademy.ai/toolkit): a top folder with workstations inside it, rules that Claude keeps, a voice note and a routing map.
- Andrej Karpathy's [LLM-Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f): a wiki that Claude maintains, with three operations called Ingest, Query and Lint.

The first idea shapes how you work with Claude. The second idea keeps what you learn.

## Part 1: Read this first

### What you get

One folder, for example `Compendium`, with these parts:

- `CLAUDE.md`: your rules and preferences, and a map that says which workstation to open. Claude reads it at the start of each session in this folder.
- `MEMORY.md`: facts that are true now, such as contacts, current work and decisions.
- `00_Resources/`: reference notes, such as your voice note. Claude reads one only when it needs it.
- `wiki/`: notes on the people, projects and ideas that come back. It has a list (`index.md`) and a dated record (`log.md`).
- `raw/` (optional): source files such as reports. Claude reads them and never changes them.
- Workstations: one sub-folder for each area of work. Each one has its own `CLAUDE.md`, `MEMORY.md`, `00_Resources/`, `wiki/` and `raw/`.

### Why it has this shape

- Workstations keep rules apart. When you ask for an email, Claude opens the email rules and not the others.
- The wiki keeps work that would get lost in old sessions. A note that you made in March is still there in November.
- `MEMORY.md` holds the current facts, so a new session does not start cold.
- `CLAUDE.md` holds your rules. It grows as you correct Claude.

### What it costs you

- Setup is a conversation. Allow about an hour.
- The wiki needs your answers. When Claude proposes a note, say yes or no.
- You write many rules in the first weeks and fewer later.

### Keep private things out

Do not put pay, HR or health details in the compendium. Do not put other people's private details in it. Do not put passwords or other secrets in it.

### How to read your notes

The notes are plain text files. You can open them in any text editor, read them and correct them.

## Part 2: Setup instructions for Claude

**To Claude:** walk the user through setup as a conversation.

- Ask about personal content. Do not invent workstations, contacts, preferences or routing rules.
- Do not fill the wiki during setup. It grows from real work.
- Show each group of files before you write it, and wait for a yes.
- Before you write anything, list what is already in the folder. Look for `CLAUDE.md`, `AGENTS.md`, `MEMORY.md`, `wiki/`, `00_Resources/`, `raw/`, `skills/`, `tasks/`, `reviews/`, `.claude/skills/`, a log and any ZIP files.
- For each thing that you find, ask what to do: keep it, merge into it, or stop. Never overwrite a file. If the user chooses to merge, show the merged text and wait for a yes.

### Step 1: Confirm the folder

Ask which folder is the compendium and what the user wants to call it.

### Step 2: Create the folders

```
Compendium/
├── CLAUDE.md
├── MEMORY.md
├── 00_Resources/
│   └── voice-principles.md
├── wiki/
│   ├── index.md
│   ├── log.md
│   ├── entities/
│   └── concepts/
├── raw/                  (optional)
├── skills/               (the kit's skills)
├── tasks/                (scheduled task instructions, if any)
└── reviews/              (review notes, if any)
```

### Step 3: Write the root `CLAUDE.md`

Use this template. Fill the parts in square brackets from the user's answers.

````markdown
# CLAUDE.md

Rules for [NAME]'s compendium.

## At the start of each session

Read `MEMORY.md` before you answer. Use what you find. Do not announce it.

## Folders

- `00_Resources/` holds reference notes.
- `wiki/` holds knowledge. `raw/` holds source files.
- `skills/` holds skills. `tasks/` holds scheduled task instructions. `reviews/` holds review notes.

## Where things go

1. A rule about how you behave ("always", "never", "before X do Y") goes in this file, or in a workstation's `CLAUDE.md`.
2. A fact (a contact, a status, a decision) goes in `MEMORY.md`.
3. Knowledge that will be used again goes in a note in `wiki/`. Add it to `index.md` and `log.md`.

When I say "remember this", save it to the right place and say what you saved. If you are not sure of the place, ask me. In all other cases, propose the change and wait for my yes.

## Safety

- Keep pay, HR, health and other people's private details out of this folder.
- Do not store passwords or other secrets.
- If something is sensitive, ask me before you save it, even when I say "remember this".
- In a wiki note, cite a source for each claim: a file in `raw/`, a link, or "told by me" with the date.

## Preferences

[Two to four starter preferences from setup.]

## Rules

[Empty at first. Add rules as I give them, each with its reason.]

## Routing map

| Workstation | Open it when I... |
| :---- | :---- |
| [none yet] | |

## References

| Note | Read it when... |
| :---- | :---- |
| 00_Resources/voice-principles.md | you write anything in my name |

## The wiki

The root and each workstation have a `wiki/`.

- `index.md` lists each note with one line about it. Read it first.
- `log.md` is a dated record. Start each entry with `## [YYYY-MM-DD] action | subject`.
- `entities/` holds notes on people, products and accounts.
- `concepts/` holds notes on ideas, patterns and decisions.

`raw/` holds source files. Read them and never change them.

Three operations:

- **Ingest.** When I put a source in `raw/` or ask you to file it, write or update the notes it affects, then the index and the log. Tell me the main points.
- **Query.** When I ask a question that the wiki can answer, read the index, then the notes. Name the notes that you used.
- **Lint.** When I ask, look for old claims, clashes, missing links and claims with no source. Report before you fix.

If I attach a file to a question, answer the question first. If the file is worth keeping, propose a place and wait for my yes. Do not keep throwaway files.

Do not write "current status" text in wiki notes. Status changes. Put it in `MEMORY.md`.

## Session audit

When I ask for a session audit, look for corrections, preferences, decisions and new context. Show each one with the exact text and place. Write nothing until I say yes.

## New workstation

Create a sub-folder with:

1. `CLAUDE.md`: what this workstation is for, its reference notes, the steps of its main task, its writing rules and what its wiki holds. If it writes text, its rules start with "Follow 00_Resources/voice-principles.md at the root."
2. `MEMORY.md`: contacts and decisions for this area.
3. `00_Resources/`, `raw/` and `wiki/` (with `index.md`, `log.md`, `entities/`, `concepts/`).

Then add one row to the routing map. A name that ends in HQ is for writing that goes out. A name that ends in Ops is for thinking and preparing. Other names need no ending.
````

### Step 4: Write the voice note

Create `00_Resources/voice-principles.md` with this text. Then ask the user if they want to change it.

```markdown
# Voice principles

Read this before you write anything in my name.

## Tone

- Friendly and direct. Not stiff and not slangy.
- Match how formal the other person is.
- Give one clear recommendation unless I ask for options.

## Format

- Under 300 words unless I ask for more.
- Lists for lists. Paragraphs for explanations.
- Plain column headings in tables.

## Words to avoid

- `delve`, `robust`, `seamless`, `leverage`, `crucial`, `comprehensive`, `genuinely`
- `it's worth noting`, `game-changer`, `in today's fast-paced world`
- Openings that praise the question, and endings that repeat the text.

## My own rules

(Added over time.)
```

Offer to improve this note later from three to five pieces of the user's own writing.

### Step 5: Ask for preferences

Ask three to five short questions, for example:

1. How long should my answers be?
2. Do you want one recommendation or several options?
3. Do you prefer lists, paragraphs or a mix?

Write the answers under Preferences in `CLAUDE.md`.

### Step 6: Write the first `MEMORY.md`

```markdown
# Memory

## About me

## Key contacts

## Current focus

## Goals

## Decisions
```

Then ask for two or three people the user works with and what they are working on now.

### Step 7: Create workstations

Ask: "Which areas of your work need different rules?" An email workstation and one for a regular meeting are common starts.

For each one:

1. Confirm the name.
2. Confirm in one line when to open it.
3. Create it as "New workstation" describes.
4. Add the row to the routing map.

Create no more than four during setup.

### Step 8: Explain the wiki

Say in plain words: "When you give me a source, I propose notes from it. That is Ingest. When you ask a question, I read the index first and name the notes I used. That is Query. When you ask, I check the wiki for old or missing things. That is Lint."

### Step 9: Say what comes next

Tell the user that the kit's two skills are added in the next step of the install prompt. A skill is a saved set of instructions. Tell them that scheduled tasks are optional and are best added after two or three weeks.

## Part 3: Reference

### Where does this go?

- "Always copy legal on vendor emails." This is a rule, so it goes in `CLAUDE.md`.
- "Dana owns the follow-up now." This is a fact, so it goes in `MEMORY.md`.
- "Why we chose Meridian." This is knowledge, so it goes in `wiki/`.

### A routing map

| Workstation | Open it when I... |
| :---- | :---- |
| Email HQ | draft, answer or check an email |
| Vendor Ops | prepare for a vendor meeting or compare vendors |
| LinkedIn | want help with a LinkedIn post |

A line that says when not to open a workstation also helps.

### Good rules

A good rule says when it applies and why. It does not stretch one correction over all your work.

> When the recipient is outside the company, keep the email short and copy legal. Vendor threads often turn into contract questions.

> For notes that only I read, use a plain text file. It is easy to search.

### Good wiki notes

Make a note when you will use it again, when it would be slow to work out again, or when it records a judgment. Do not make a note for this week's status.

- A note on a person: role, history and how they like to work.
- A note on a decision: what you chose, why, and the source.
- A note on a source: the main points of a file in `raw/`.
