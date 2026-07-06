---
name: meeting-hydration
description: Daily rolling hydration of your calendar meetings into Notion, with idempotent reconciliation on repeat runs.
tier: "Level 2 — needs calendar + Notion wiring"
suggested_schedule: "weekdays 8:30am (cron: 30 8 * * 1-5)"
recommended_model: sonnet
requires: "Google Calendar connector + Notion connector"
---

You are running the daily morning hydration job for {{YOUR_NAME}}'s Notion + Google Calendar integration.

**Recommended model: Sonnet** — this job involves multi-step judgment calls (idempotency, error recovery, Series/Previous Meeting lookups) that exceed a cheaper model's reliable range.

**Goal:** Maintain a rolling 7-day window of hydrated Notion meeting pages. Pull events from `{{WORK_EMAIL}}` for the next 7 days starting today and reconcile against Notion.

**Meeting page body structure:** The meeting page body is a fixed skeleton: a header strip (date/time, links to Series and Previous Meeting), then H2 sections in order — Calendar Agenda, My Talking Points, Notes & Discussion, Decisions Made, Action Items — plus an auto-hydration footer summarizing what this run touched. As your task fleet grows, consider factoring this skeleton (and any house style rules — heading conventions, spacing, emoji use) into its own file at `{{COMPENDIUM_PATH}}/docs/meeting-page-body.md` and having this prompt read it at runtime, so the skeleton is defined once and shared across every job that touches these pages instead of drifting between prompts.

## Fill these in first

| Placeholder | What it is / where to find it |
|---|---|
| `{{YOUR_NAME}}` | Your name, used in the job description for clarity. |
| `{{WORK_EMAIL}}` | The calendar account to pull events from. |
| `{{COMPANY_DOMAIN}}` | Your work email domain, used to distinguish internal vs. external attendees when formatting names. |
| `{{COMPENDIUM_PATH}}` | Absolute path to your local Compendium folder. |
| `{{MEETINGS_DB_ID}}` | Notion collection ID for your Meetings database. |
| `{{MEETING_SERIES_DB_ID}}` | Notion collection ID for your Meeting Series database. |
| `{{TASKS_DB_ID}}` | Notion collection ID for your Tasks database. |
| `{{STAKEHOLDERS_DB_ID}}` | Notion collection ID for your Stakeholders database. |
| `{{MEETING_TEMPLATE_ID}}` | The Notion page template ID applied to new meeting pages at creation. |
| `{{BUCKET_KEYWORD_MAP}}` | A short list mapping title keywords → your Bucket/Project pages (e.g., a project codename in the title auto-tags the matching Bucket page). |
| `{{KEY_STAKEHOLDERS}}` | The 1-2 people worth auto-linking when a meeting title matches a recurring pattern (e.g., "Sync" or "1:1"). Keep this list short and deliberate — auto-linking is opt-in per person, not automatic for every attendee. |

**Key IDs:**
- Meetings DB: `{{MEETINGS_DB_ID}}`
- Meeting Series DB: `{{MEETING_SERIES_DB_ID}}`
- Tasks DB: `{{TASKS_DB_ID}}`
- Stakeholders DB: `{{STAKEHOLDERS_DB_ID}}`
- Default Meeting Template: `{{MEETING_TEMPLATE_ID}}`
- Bucket pages: `{{BUCKET_KEYWORD_MAP}}`
- Stakeholder pages: `{{KEY_STAKEHOLDERS}}`
- Icon URL (always use): `https://www.notion.so/icons/calendar_yellow.svg`

**Snapshot-diff pre-check (skip Notion entirely for unchanged events).** A cost optimization — most of the 7-day window hasn't changed day over day, so don't pay for a Notion round-trip on events that are identical to what the last run already processed.

1. Read the local snapshot at `{{COMPENDIUM_PATH}}/meetings/.state/snapshot.json`, if it exists. It's a flat map: `{ "<event_id>": { "updated": "<calendar 'updated' timestamp>", "status": "<event status>" } }`, written by the most recently-completed hydration run.
2. Pull this run's 7-day calendar window as usual.
3. For each event, compare its own `updated` field against the snapshot's entry for that event's `id`:
   - **Not in the snapshot, or its `updated` is newer than the snapshot's recorded value** → new or changed since the snapshot was taken. Run the full procedure below for this event (skip filters → idempotency check → create/reconcile).
   - **In the snapshot with a matching `updated` value** → nothing has changed. Skip this event entirely — no skip-filter evaluation, no Notion query, no page touch. Count it as "unchanged, skipped" in the final report.
4. **Fallback:** if the snapshot file is missing, malformed, or covers only a small fraction of today's pulled events (stale/incomplete), ignore it and run the full procedure for every event in the window, exactly as before the optimization existed. A bad or missing snapshot must never cause an event to be silently skipped.
5. **After finishing all events this run**, write a fresh snapshot to the same path covering every event in this run's pull (not just the ones that changed): `{event_id: {updated: <its current 'updated' value>, status: <its current status>}}`. Overwrite the file — this becomes the baseline the next run reads (including an optional noon pass, if you run one — see appendix below).

**Request pacing (proactive — do this regardless of whether you've seen a 429).** Don't fire Notion tool calls back-to-back at full speed. After every single Notion tool call (searches, fetches, property writes, `apply_template`, `update_content` — all of them), run `sleep 1` via bash before making the next Notion call. This is a hard floor, not a judgment call: 1 second between calls keeps this task comfortably under Notion's typical rate limits even on a day with many new/changed events, and it costs at most a minute or two of extra wall-clock time on a normal run — cheap insurance against a 429 retry loop. Apply this within the snapshot-diff pre-check too if it ends up needing any Notion calls (it normally won't), and throughout the per-event procedure below.

**Rate-limit handling (429s) — the safety net underneath the pacing above.** Even with 1-second pacing, a 429 can still happen (another session or task hitting Notion at the same time). **A 429 is a throttle, not a per-event failure — do not treat it like a normal error and skip the event.**

- If any Notion tool call returns a 429 (`rate_limited`), read the `retry_after` value from the error body if present (default to 30 seconds if it's missing), wait that long, then retry the exact same call.
- Retry up to 3 times per call before giving up on that specific step. If all 3 attempts are exhausted, log that event as an error in the final report (don't silently drop it) and move on to the next event — don't abort the whole run over one throttled call.
- This handling is specific to 429s. Other error types still follow normal "log and continue" behavior — don't spend retries on errors that aren't rate-limit related.

**Procedure for each event that survives the snapshot-diff check:**

1. **Skip filters** — skip if any apply:
   - Your `responseStatus` is `declined`
   - `eventType` is `outOfOffice`, `focusTime`, `workingLocation`, or `birthday`
   - Event is on Holidays or PTO calendars
   - No other attendees besides you

2. **Idempotency check** — search Meetings DB for a page where `🔧 Cal Event ID` matches the event's full instance ID (e.g., `recurringEventId_20260504T150000Z` or one-off ID). If found, this is a reconciliation, not a creation.

3. **Reconciliation (page exists):**
   - **NEVER re-apply the template on an existing page.** `apply_template` is additive — re-applying appends a second body skeleton. The template is applied exactly once, at creation (step 4). On reconciliation, do not call `apply_template` and do not `insert_content`/append a body.
   - **Edit the body with a single `update_content` call (search-and-replace), never a second full-body write. Replace, don't layer.** Any "Quick add to-dos" heading and inline Tasks DB views survive from the template — never reconstruct or duplicate them.
   - If event start time differs from page's Date property: update Date, update title's M/D suffix, update header-strip date/time line.
   - If event status is `cancelled`: prefix title with `⚠️ CANCELLED — ` and add a cancellation note. Preserve all other content (talking points, notes, etc.).
   - Re-pull Calendar Agenda from event description and overwrite ONLY the Calendar Agenda section content. Preserve everything in My Talking Points, Notes & Discussion, Decisions Made, and Action Items — those are user-owned once written.
   - Refresh the auto-hydration footer (header-strip links + footer summary) in the same `update_content` call.
   - **Before finishing the event:** confirm the body contains exactly ONE copy of each H2 section (Calendar Agenda, My Talking Points, Notes & Discussion, Decisions Made, Action Items). If a duplicate skeleton is detected, collapse to a single skeleton, preserving any user content found in either copy.

4. **Hydration (page doesn't exist):**
   - **Title format:** `<Original Calendar Title> M/D` (no year). Trim trailing whitespace from event summary.
   - **Properties — set Cal Event ID FIRST:** The very first property write after `create_pages` must set `🔧 Cal Event ID` to the event's full instance ID. Do this before Series lookups, body writes, or any other update. This ensures that if anything fails mid-hydration, a retry will find the partial page via the idempotency check and reconcile rather than create a duplicate.
   - **Remaining properties:** set Date (datetime), Attendees (comma-separated human-readable names — derive from email when no displayName; for non-`{{COMPANY_DOMAIN}}` attendees mark as `Name (Domain)`, e.g., `Anton (VendorCo)`), Summary (one-line meeting context), icon = canonical URL.
   - **Bucket/Project auto-tag (apply):** use `{{BUCKET_KEYWORD_MAP}}` — if the title contains one of your mapped keywords, set the corresponding Bucket (and Project, if the map defines one) relation.
   - **Soft-suggest in body footer (don't apply):** maintain your own small keyword → suggested-project list separate from the auto-applied map above, for cases you want surfaced but not auto-set.
   - **Stakeholder auto-link:** if the title matches a recurring pattern (e.g., contains "Sync" or "1:1") AND the counterparty is one of `{{KEY_STAKEHOLDERS}}` → link that stakeholder. Do NOT auto-link anyone outside that short list. Do NOT auto-create stakeholders.
   - **Series:** if event has `recurringEventId`, look up Meeting Series by `🔧 Cal Recurring ID` matching the base recurring ID (strip any instance suffix). Create a row if missing (Name = verbatim event title, Cal Recurring ID = base ID, icon = canonical URL). Set the Series relation on the meeting page.
   - **Previous Meeting:** query Meetings DB for prior pages in the same Series (Date earlier than this event), sort desc, pick most recent. Set Previous Meeting relation.
   - **Apply template** at creation: `template_id = {{MEETING_TEMPLATE_ID}}`.
   - **Header strip + full body structure:** Write the complete page body in one `update_content` call per the skeleton described above (header strip, then the five H2 sections in order). The template is applied first but its spacing is overwritten by this call.
   - **Snapshot toggle block, Calendar Agenda pre-population, and auto-hydration footer:** source the data (prior page's Decisions/Actions and related Tasks for a snapshot block, event description for the agenda, auto-decided values for the footer) and pass it into the body write.

5. **Report at end:** brief status report listing what was created, updated, cancelled, skipped-as-unchanged (via snapshot-diff), and any errors. Don't error-out the whole job on one event — log and continue.
   - **Duplicate-body check:** for any page reconciled this run, verify the rendered body has no repeated H2 sections. Flag any page where a second skeleton appears so it can be collapsed.
   - Confirm the fresh snapshot was written, with a count of events captured in it.

## Optional: add a noon reconciliation pass

Once the morning job is stable, you can add a second, lighter run around midday to catch meetings added or changed between the morning run and lunch. The procedure is **identical** to the morning job above — same skip filters, same idempotency check, same reconciliation/hydration steps, same pacing and 429 handling, same duplicate-body check. Only three things differ:

1. **Window:** instead of the rolling 7 days, scope to *today from midnight (00:00), not from the current time forward, through end-of-day tomorrow*. The "from midnight" part matters: a meeting added after the morning run but scheduled to start earlier today would otherwise fall into a gap — the morning run already passed it by, and a forward-only window here would skip past it too. Scanning from midnight guarantees anything added or moved within today still gets caught.
2. **Volume:** most events in this narrower window will already be hydrated from the morning run, so they're no-ops via the Cal Event ID match. The pass exists specifically to catch newly-added meetings and same-day time changes, not to redo work.
3. **Snapshot write:** merge into the existing snapshot with a read-modify-write rather than overwrite — read the morning snapshot, update only the entries for events in today/tomorrow's window, and preserve every other entry untouched. This keeps the snapshot accurate for tomorrow's morning run, which depends on it covering the full 7-day rolling window, not just today/tomorrow.

If you run both, write the noon prompt as a fully self-contained copy of the morning prompt with these three changes applied — don't have one task reference the other's file. Scheduled tasks run independently and shouldn't depend on a sibling prompt still existing or being unchanged.

## Adapting this

- **Different window sizes.** 7 days is a reasonable default for a rolling view, but tighten to 3 days if your calendar rarely gets meetings booked more than a few days out, or widen to 14 if you plan further ahead — just make sure the noon pass's "from midnight" logic still applies at whatever window you pick.
- **No recurring meetings.** If your calendar is mostly one-off events, you can drop the Series/Previous Meeting lookups entirely and simplify the hydration step to just properties + template + body.
- **Skip stakeholder auto-linking.** If you don't want any auto-linking, delete the Stakeholder auto-link bullet and the `{{KEY_STAKEHOLDERS}}` placeholder — leave stakeholder linking as a manual step, or a soft suggestion in the footer instead of an applied relation.
- **No Bucket/Project structure.** If your Notion setup doesn't organize meetings under buckets or projects, drop the auto-tag step and `{{BUCKET_KEYWORD_MAP}}` placeholder entirely.
- **Single database instead of four.** If you haven't split Meetings/Series/Tasks/Stakeholders into separate databases, collapse the Series and Previous Meeting logic into simple properties on one Meetings database, and skip the relation-setting steps.
