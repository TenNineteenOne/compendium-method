# The LLM-Wiki + HQ System

*A personal Claude operating system that merges two complementary patterns:*

- *Jeff Su's [Cowork Toolkit](https://coworkacademy.ai/toolkit) — a three-level hierarchy (root, workstations, projects) with behavioral memory, voice profiles, and routing.*
- *Andrej Karpathy's [LLM-Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) — a compounding, LLM-maintained knowledge wiki with Ingest / Query / Lint operations.*

*Su's structure handles "how do I work with Claude across all my domains?" Karpathy's wiki handles "how does my knowledge compound over time instead of evaporating into chat history?" Together they form a workspace that gets smarter the longer you use it.*

---

## Part 1 — Read this yourself first

You're about to ask your Claude to build a folder system you'll live in for months or years. Worth understanding before you push go.

### What you'll have when this is set up

A root folder (call it whatever you want — I call mine `Compendium`) with:

- **`CLAUDE.md`** at the root — your behavioral operating manual. Working style, preferences, rules, a routing map, and pointers to reference files. Loaded into every Claude session.
- **`MEMORY.md`** at the root — facts about you and your world. Contacts, decisions, status. Read at the start of every session.
- **`00_Resources/`** — reference files like a voice-principles document, audit procedures, anything you want Claude to load only when relevant.
- **`wiki/`** — your compounding knowledge base. Pages for the entities (people, products, accounts) and concepts (ideas, patterns, decisions) you reference repeatedly. Has an `index.md` (catalog) and a `log.md` (chronological audit trail).
- **`raw/`** *(optional at root)* — immutable source documents (reports, transcripts, exports). Read but never modify.
- **Workstation folders** — one per domain of work (e.g. `Email HQ/`, `Slack/`, a specific project area). Each is a mini-version of the root: its own `CLAUDE.md`, `MEMORY.md`, `Resources/`, `wiki/`, and `raw/`.
- **Project folders** *(optional, inside workstations)* — scoped initiatives that inherit from their parent workstation.

### Why this shape works

> [!TIP]
> **The two big ideas in one sentence:** Workstations route *behavior* (different domains call for different tones, audiences, rules); the wiki compounds *knowledge* (so a hard-won synthesis from March is still available in November).

- **Routing prevents context pollution.** When you say "draft a Slack message," Claude loads only Slack rules — not your email tone, not your performance-review framing. Less spillover, sharper output.
- **The wiki turns chat history into a durable asset.** Anything substantive Claude produces gets filed back as a page. Future-you (or your Claude) reads the page, not the buried chat thread.
- **MEMORY.md keeps the hot stuff hot.** Names, current projects, last week's decisions. Read first thing every session so Claude is never starting cold.
- **CLAUDE.md is the contract.** Behavioral rules — "don't stop for clarifying questions," "draft in this tone," "use this format for spreadsheets" — live here. They accumulate over months. The system gets better as the rules sharpen.

### The trade-offs to know up front

- **Setup takes a real conversation.** Your Claude will ask you about your workstations, your contacts, your preferences. Block an hour. Don't try to do it in five minutes.
- **The wiki is only useful if you tend it.** When Claude proposes filing something to the wiki, say yes (or no with a reason). Silent skips compound into a stale wiki.
- **You'll write rules over time.** The first month, you'll add a rule almost every session ("don't do that again," "always do X first"). After three months it slows down. After six it's mostly stable.
- **It's opinionated about where things go.** Behavior in `CLAUDE.md`. Facts in `MEMORY.md`. Domain knowledge in `wiki/`. If you get this wrong, the system drifts. The triage is documented below — your Claude will enforce it.

### How to use the rest of this doc

- **Part 2** is written *to your Claude*. Paste this entire file into a fresh Claude conversation (in Cowork's desktop app, with your root folder selected). Tell it: *"Read this whole doc, then walk me through setup."*
- **Part 3** is a reference appendix — naming conventions, real-world examples from the workspace this doc came from, and the advanced layers (skills, scheduled tasks, session audits) you can add later.

You don't need to memorize anything in Part 2 or 3. Your Claude will use them as a build manual.

---

## Part 2 — Setup instructions for Claude

**To Claude:** The user (your collaborator) wants to set up the LLM-Wiki + HQ workspace system described above. Walk them through the setup conversationally — don't dump a wall of files on them. Confirm before each major step. Ask clarifying questions where the answer depends on their domain (workstations, voice, key contacts). For structural defaults (folder names, file headings), just build them.

Throughout setup, follow these meta-rules:

- **Ask, don't assume, for personal content.** Workstations, contacts, voice preferences, routing rules — all of these come from the user. Default to a question.
- **Don't auto-populate the wiki.** The wiki grows from real work, not from the setup conversation. Create the empty scaffolding; let real content land later.
- **Confirm before writing files in batches.** Show the user what you're about to create, get a yes, then do it.

### Step 1 — Confirm the root folder and name

Ask the user:

1. What folder should be the root? (They've likely already pointed Claude at one.)
2. What do they want to call this workspace? *(Common patterns: "the Compendium," "the Hub," "the Workspace," or just their name + "-os." It becomes the identity Claude uses when referring to the system.)*

### Step 2 — Create the root scaffolding

At the root, create:

```
<root>/
├── CLAUDE.md
├── MEMORY.md
├── 00_Resources/
│   └── voice-principles.md   (placeholder — see Step 4)
├── wiki/
│   ├── index.md              (empty catalog)
│   ├── log.md                (empty)
│   ├── entities/
│   └── concepts/
└── raw/                       (optional at root; create if user wants it)
```

### Step 3 — Write the root `CLAUDE.md`

Use the template below. **Fill in the placeholders by asking the user.** Don't invent answers.

````markdown
# CLAUDE.md

*Personal Claude operating system for [USER NAME] ([USER EMAIL]).*

*This workspace merges two complementary patterns:*

- *Jeff Su's [Cowork Toolkit](https://coworkacademy.ai/toolkit) — three-level hierarchy (root, workstations, projects), behavioral memory, voice profile, routing.*
- *Andrej Karpathy's [LLM-Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) — a compounding, LLM-maintained knowledge wiki with Ingest/Query/Lint operations.*

*Su's structure is intact. Karpathy's wiki layer (`raw/` + `wiki/`) sits alongside it at every level. See "Wiki Operations" below for how the two layers fit together.*

## Memory System

At the start of every session, read MEMORY.md before responding. Use what you find to inform your work. Don't announce what you found, just be informed by it.

When I say "remember this," write the information to MEMORY.md immediately and confirm you've done it.

**Where things go.** Apply three tests when deciding where to save something.

1. **Behavior?** Does it prescribe behavior, with words like "always," "never," "before doing X, do Y"? Add it to this file under the appropriate section, or to the relevant workstation's CLAUDE.md if domain-specific.
2. **Fact about the world?** Contact details, project status, decisions, things I've told you to remember. Add it to MEMORY.md (root if cross-cutting, workstation if domain-specific).
3. **Domain knowledge?** A new entity, concept, source, pattern, or piece of synthesized knowledge that will be referenced again. Add it to the relevant `wiki/` (root for cross-cutting, workstation for domain-specific). Update the wiki's `index.md` and append to `log.md`.

When unsure, suggest which destination you think it belongs in and ask me to confirm.

## Preferences

*[Populate over time. Ask the user for 2–4 starter preferences during setup — see Step 5 below. Common categories: tone/voice, response length, format defaults, recommendation style, async-vs-sync preference, table/spreadsheet conventions.]*

## Rules

*[Append rules as the user gives them. Use natural-language formatting. Each rule is a short paragraph starting with the rule itself, optionally followed by why it exists and when it applies. Start empty — rules accumulate organically as the user corrects or confirms behavior.]*

## Routing Map

*Add rows to this table as you create new workstations. When the user starts a task, check this table to determine which workstation folder to load.*

| Workstation | Route here when I... |
| :---- | :---- |
| *(empty for now — populated as workstations are created)* | |

## References

*Files in `00_Resources/`. Only load them when the trigger condition is met.*

| Resource | Read when... |
| :---- | :---- |
| voice-principles.md | Writing any content on my behalf. |

## Wiki Operations

*Adapted from Karpathy's LLM-Wiki pattern. The wiki sits next to MEMORY.md but does a different job. MEMORY is short, hot, behavioral. The wiki is long, cold, knowledge-bearing.*

There is a `wiki/` directory at the root and one inside each workstation. Each wiki has:

- **`index.md`** — content catalog. Every page listed with a link and a one-line summary, organized by category (entities, concepts, sources). Read this first when answering a query.
- **`log.md`** — append-only chronological record. Every ingest, every back-filed query, every lint pass. Each entry starts with `## [YYYY-MM-DD] <op> | <one-line subject>` so it's greppable.
- **`entities/`** — pages for people, products, error classes, accounts, threads, and other "things" referenced repeatedly.
- **`concepts/`** — pages for ideas, patterns, decisions, frameworks, recurring topics.

There is a `raw/` directory inside each workstation (and optionally at root). This holds **immutable source documents** (reports, transcripts, exported data, archived emails). You read from `raw/` but never modify it. Reference files (style guides, policies, lookups) go in `[Workstation] Resources/`, not `raw/`.

Three operations:

**Ingest.** When a new source lands in `raw/` (or I paste one in), read it, write or update relevant entity/concept pages, append a log entry, update `index.md`. A single source typically touches multiple pages. Discuss key takeaways with me as you go; don't do it silently unless I ask.

**Query.** When I ask a question that the wiki can answer, read `index.md` first, drill into the pages that look relevant, then synthesize an answer with citations to the wiki pages used. If the answer is itself substantial new knowledge, file it back as a new page.

**Lint.** On request, or as part of the end-of-session audit, health-check the wiki: contradictions across pages, stale claims a newer source has superseded, orphan pages with no inbound links, important concepts mentioned but lacking their own page, missing cross-references, data gaps that could be filled with a search. Report findings before fixing.

**File Attachments.** When I attach files to a chat-style question (rather than explicitly asking you to ingest), follow this discipline:

1. **Complete the immediate task** with the file as input. The file's role is whatever I asked about, first.
2. **Evaluate wiki-worthiness.** A file is wiki-worthy when it is: a real source (article, report, transcript, spec, exported data); an update to a tracked entity (a person, project, error class, channel, recurring pattern); content I'll likely reference again; or a synthesis you produced from the file that compounds knowledge.
3. **If wiki-worthy, propose ingestion at the end of your response.** Name the specific workstation and the proposed file path. I approve or skip. Default is NOT silent auto-store.
4. **If not wiki-worthy, don't store.** Throwaway screenshots, one-time extractions, files I sent to ask a single quick question stay ephemeral.
5. **Always propose the workstation explicitly.** Routing is a separate decision. Tell me where you'd put it so I can redirect.

**Explicit signals override discretion.** When I say "remember this," "ingest this," "add to the wiki," or "save to [workstation]," do it immediately without re-asking.

**Sensitive content gets extra care, even with explicit signals.** Personal info, confidential content, DMs — flag and confirm before storing.

## Session Audit (end-of-session)

When I ask for a session audit (any phrasing — "audit this session," "session audit," "what did we miss," "end of session check"), run four passes and present findings before writing anything:

1. **Rule capture** — Did I correct your behavior or confirm a non-obvious approach? Propose new rules for CLAUDE.md.
2. **Wiki capture** — Did we produce substantive new knowledge (comparisons, syntheses, new facts)? Propose pages to file.
3. **Attachment sweep** — Did I attach files you treated as input but never proposed ingesting? Surface them for retroactive ingestion decisions.
4. **Lint** — Health-check the wiki pages touched this session. Surface contradictions, stale claims, missing cross-references.

Present everything in a single proposal block. I approve item-by-item or in bulk before you write.

## Creating New Workstations

**Naming convention.** Workstation suffix signals what kind of work happens there:

- **`HQ`** — content-production engines. Claude drafts artifacts that go *out* into the world (emails, Slack messages, posts, decks).
- **`Ops`** — operational/decision support. Claude helps me *think* (synthesizes inputs, prepares for meetings, surfaces patterns).
- **No suffix** — single-tool or single-system workstations where the suffix would feel forced (e.g., "LinkedIn," "Zendesk").

Pick a suffix when you create the workstation.

When I ask you to create a new workstation, create a subfolder with the workstation name and add these items inside:

1. **CLAUDE.md** with these sections in this order:
   - **Identity** — One paragraph: who you are in this workstation, what routes here, what doesn't.
   - **Resources** — Table with "Resource" and "Read when..." columns. Start empty.
   - **Workflow** — Numbered steps for the primary task.
   - **Editorial Rules** — Always opens with: "Follow my voice principles in 00_Resources (voice-principles.md)." Then domain-specific writing rules.
   - **Wiki Schema** — What lives in this workstation's wiki: page types, naming conventions, when to create vs. update.

2. **MEMORY.md** with header "[Workstation Name] Memory" and sections for Contacts and Key Decisions.

3. **[Workstation Name] Resources/** — Reference files for this domain.

4. **raw/** — Immutable source documents.

5. **wiki/** — `index.md`, `log.md`, `entities/`, `concepts/`.

After creating the workstation, add a row to the Routing Map above.

**Pre-staging is allowed.** A workstation can be stood up before a live use case exists if there's a studied sample set to seed the resources layer (voice patterns, structural archetypes). The test is whether the workstation answers a *foreseeable* question, not a current one.

## Creating New Projects

A project is a scoped initiative inside a workstation. Projects inherit from the workstation's CLAUDE.md and MEMORY.md and add:

- A folder under the workstation, named for the project.
- A `CLAUDE.md` with: **Goal**, **Scope**, **Non-goals**, **Workflow**, **Definition of Done**.
- A `MEMORY.md` for project-specific decisions.
- Optionally its own `wiki/` if the project is large enough. Otherwise write project knowledge into the parent wiki and tag pages with the project name.
````

### Step 4 — Write a placeholder `voice-principles.md`

Create `00_Resources/voice-principles.md` with this starter content, then **ask the user to refine it during setup or later**:

```markdown
# Voice Principles

*Read this before producing any written content on the user's behalf.*

## Tone defaults

- Professional but conversational. Not corporate-memo, not casual-Slack.
- Match the formality of the source you're replying to.
- One strong recommendation by default. Don't offer three options unless asked.

## Format defaults

- Under 300 words unless asked for more.
- Bullets for list-shaped content. Prose for narrative-shaped content. Don't fragment short prose into bullets just because the rule exists.
- Plain-language headers for any data table, dashboard, or spreadsheet column. A future reader with no context should understand each header in isolation.

## Specific rules
*(Populated by user over time.)*
```

> [!NOTE]
> **To Claude:** Once setup is complete, offer the user a short exercise: paste in 3–5 samples of their own writing (emails, posts, docs), and you'll extract concrete voice patterns to refine this file. Don't run that exercise during the bootstrap conversation unless they ask.

### Step 5 — Bootstrap the `Preferences` section by asking

Ask the user 3–5 quick questions to seed the `Preferences` section of `CLAUDE.md`. Suggested:

1. *"How long do you want my responses by default?"* (target word count)
2. *"When you ask me a question, do you want one recommendation or multiple options?"*
3. *"Async vs. sync default — should I propose meetings, or default to recorded walkthroughs / written docs?"*
4. *"What format do you prefer for substantive deliverables — bullets-and-headers, prose, or a mix?"*
5. *"Anything about spreadsheets, tables, or recurring artifacts I should standardize?"* (e.g., font sizes, column-naming, file conventions)

Write their answers as preferences. Don't over-engineer this — they'll add more over time.

### Step 6 — Seed `MEMORY.md`

Create a minimal `MEMORY.md`:

```markdown
# Memory

## About me
*(Populated as the user shares context.)*

## Key contacts
*(People I work with often, with role and how to refer to them.)*

## Current focus
*(What's loaded on my plate right now — projects, deadlines, ongoing initiatives.)*

## Decisions log
*(Why-I-did-X notes that future-me will want.)*
```

Then ask the user for a starter pass: *"Tell me about 2–3 key people you work with, and what you're currently focused on. I'll seed your memory."*

### Step 7 — Ask about workstations

Now the big question. Ask the user:

> *"What domains of work do you want separate routing for? Think of it as: when you say 'draft a [X]' or 'help me with [Y],' what categories of work would feel different from each other? Common starting points are an email workstation, a workstation for one or two recurring meetings or stakeholders, and one workstation for whatever recurring written deliverable you produce. Don't try to enumerate everything — we'll add more as you go."*

Once they answer, **for each workstation:**

1. Confirm the name and suffix (HQ / Ops / no suffix — explain the convention).
2. Confirm the routing trigger (the one-liner for the Routing Map).
3. Create the folder and scaffold using the workstation template (Step 3's "Creating New Workstations" section).
4. Add the row to the Routing Map.

Don't create more than 4 workstations during initial setup. More can be added anytime.

### Step 8 — Explain Wiki Operations in plain English

Before ending setup, walk the user through how the wiki actually gets used day-to-day. Use roughly this script:

> *"Three things will happen with your wiki over time. First — **Ingest.** When you drop a file in `raw/` or paste a long source into chat, I'll evaluate whether it's worth filing as wiki pages, and propose what to create or update. Second — **Query.** When you ask me a question, I'll check the wiki index first and cite pages I use. If my answer itself becomes substantial new knowledge, I'll propose filing it back. Third — **Lint.** Periodically (or when you ask), I'll check the wiki for contradictions, stale pages, or missing cross-references. None of this happens silently — I'll always show you what I'm about to do."*

### Step 9 — Tell them about the advanced layers (don't build them yet)

Mention these as "things to add once the core is humming":

- **Skills** — reusable workflow templates you can invoke by name (e.g., `/grill-me`, `/session-audit`). Lives in `~/.claude/skills/` or workspace-local skills folder. Useful when you find yourself running the same procedure repeatedly.
- **Scheduled tasks** — automated runs that fire on a schedule (daily prep docs, weekly reviews, monthly check-ins). Useful when you have recurring deliverables that follow the same shape each time.
- **Session audits** — the four-pass procedure already wired into Step 3's CLAUDE.md template. Just run it at the end of long or messy sessions; the procedure is already documented.

Tell the user: *"Don't add these on day one. Use the core system for 2–3 weeks first. Patterns will surface — when you notice you've done the same prep three times, that's a candidate for a skill or scheduled task."*

### Step 10 — Hand off

End setup by telling the user:

> *"Setup is complete. Try this for your next real task: tell me what you're working on, and I'll route it to the right workstation. If I get the routing wrong, correct me — that correction becomes a rule in CLAUDE.md, and the system gets sharper. The wiki will stay empty for a while; that's normal. It fills in as we do real work."*

---

## Part 3 — Reference appendix

### The "where does this go?" triage

A common confusion: behavior vs. fact vs. domain knowledge. The test:

- **"Always do X" / "Never do Y" / "Before X, do Y"** → behavioral rule → goes in `CLAUDE.md` (root if cross-cutting, workstation if domain-specific).
- **"Sarah's email is sarah@..." / "We decided to use Postgres in March" / "The Q3 deadline is Oct 15"** → fact about the world → goes in `MEMORY.md`.
- **"Here's how the Acme account renewal cycle works" / "The 5 archetypes of our internal newsletter format" / "Why we abandoned the old auth approach"** → domain knowledge that will be referenced again → goes in `wiki/`.

If unsure, the system's default is: ask the user.

### Workstation suffix conventions (with examples from a real workspace)

- **`HQ` — content-production engines.** Claude drafts artifacts that go out into the world.
  - *Example: `Email HQ`* — routes drafting and replying to any email.
  - *Example: `Notion HQ`* — routes hydration of Notion meeting pages, structured content drops to known Notion targets.
  - *Example: `Newsletters HQ`* — routes drafting of recurring newsletters (one-off newsletters too, but the recurrence is the signal).
- **`Ops` — operational/decision support.** Claude helps the user think; artifacts exist to prep or decide.
  - *Example: `Support Ops`* — routes audit/QA work, weekly prep docs for recurring meetings, coaching prep for direct reports.
  - *Example: `Performance Review prep`* — routes monthly check-in answers, evidence log entries, identity/advocacy framing.
- **No suffix — single-tool or single-system workstations.**
  - *Example: `LinkedIn`* — coach mode for post drafting; one external system, no need for HQ/Ops disambiguation.
  - *Example: `Zendesk`* — automation auditing, conflict-checking proposed triggers, designing workflows.

### What a real Routing Map looks like

Excerpt from the workspace this doc was generated from:

| Workstation | Route here when I... |
| :---- | :---- |
| Email HQ | ...need to draft, reply to, or review any email. |
| Support Ops | ...am working on support audit/QA — daily or weekly audit reports, rolling synthesis, weekly meeting prep doc, biweekly skip-level prep doc, recurring bug patterns landing on records. |
| LinkedIn | ...want help with a LinkedIn post — drafting, refining, pushing back on a draft I started. Coach mode: I bring ideas; you refine. |
| Notion HQ | ...explicitly mention Notion or a known Notion target page. General word-vomit that doesn't reference Notion does NOT route here. |
| Performance Review prep | ...am working on review-prep — monthly check-in answers, evidence log entries, "how do I tell this story" work. |

> [!TIP]
> **Notice the precision in routing triggers.** "General word-vomit does NOT route here" is just as important as "explicitly mention Notion." Negative triggers prevent over-routing — when in doubt, the workstation doesn't apply. This precision develops over months of corrections; don't try to nail it on day one.

### What "good rules" look like

Rules in `CLAUDE.md` accumulate over time as the user corrects or confirms behavior. Good rules are:

- **Specific about the trigger.** "Always X" is weak. "When I'm drafting an email and the recipient is external, always X" is strong.
- **Honest about the why.** Include a brief reason so future-Claude can judge edge cases instead of blindly following.
- **Conservative about scope.** Don't generalize a one-off correction into a universal rule. Scope it to the situation that triggered it.

Three real examples (lightly redacted):

> **When fixing a data bug, audit the fix across the entire affected dataset before declaring done — and proactively re-examine adjacent logic for similar bugs.** Don't stop at the originally-spotted instance. Surfaced [date] from a date-resolution bug: spot-check on one week found 6 of 10 false positives; full audit found 13 of 33 cumulative plus a hidden edge case the simple fix would have missed.

> **For research and prep docs I'll consume myself, default to markdown (Obsidian).** Cheaper token-wise than Notion and the right default for any doc I'm reading. I can override with "Notion-bound" or "Obsidian-bound."

> **Don't suggest accessing or modifying shared / team-owned resources without explicit access.** Default to working only with my private workspace content. When search surfaces a shared page that would help, mention it as context but don't propose touching it.

### What "good wiki pages" look like

Wiki pages compound over time. A page is worth creating when:

- It will be referenced more than once.
- The synthesis would be expensive to recreate from scratch.
- It captures a *judgment* (a decision, a pattern, a preference) — not just a fact (those go in MEMORY).

Common page types:

- **Entity pages** — a person, a product, an account, a recurring meeting. Fields like: role, context, history of interactions, known preferences, where their content lives.
- **Concept pages** — a framework, a pattern, a decision-made-once. Fields like: definition, why-this-matters, examples, related pages.
- **Source pages** — distilled summaries of articles, reports, or transcripts. The raw lives in `raw/`; the source page is the *interpretation*.

Bad wiki pages: ephemeral status ("what's happening this week"), things that change weekly (use MEMORY), or one-time extractions you'll never reference again.

### The advanced layers — pointers, not blueprints

When the user is ready (typically 2–3 weeks in), they can add:

1. **Skills** — Named workflows invoked with `/skill-name`. Each lives as a folder with a `SKILL.md` describing trigger conditions and procedure. Useful patterns: a `/session-audit` skill, a `/grill-me` skill (interview the user about a plan), a `/handoff` skill (compact context for another agent).

2. **Scheduled tasks** — Cron-style automated runs that fire on a schedule and produce a deliverable. Useful when a recurring deliverable follows the same shape (a weekly prep doc, a monthly review). Each task has its own SKILL describing what to read, what to produce, where to write.

3. **Session audit procedure** — Already wired into the root `CLAUDE.md`. The four passes (rule capture, wiki capture, attachment sweep, lint) are the contract; the implementation lives in `00_Resources/session-audit-procedure.md` if the user wants to refine it.

4. **Voice principles refinement** — Once the user has produced a body of work through the system, run a voice extraction pass: paste 5–10 writing samples, extract patterns, write them into `voice-principles.md`. The voice file then governs all future drafting.

> [!WARNING]
> **Don't bootstrap any of these on day one.** Adding skills and scheduled tasks before you have real patterns to encode produces shelfware — speculative automations that don't fit how you actually work. Wait until you notice a pattern repeating, then encode it.

### Final note for the recipient

This system is opinionated. It will push back on you ("where does this go?" "should I file this?"). That friction is the feature, not a bug — it's what produces a workspace that compounds instead of decays.

The first month is the hardest. You'll feel like you're spending time setting things up instead of doing work. Around week 6, the system starts to outpace you — your Claude will pull a relevant wiki page before you ask, or apply a rule you'd half-forgotten about. That's when it clicks.

Good luck.
