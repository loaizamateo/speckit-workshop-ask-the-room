# 03. Specify

**Branch:** `03-specify`  ·  **Command:** `/speckit-specify`

**Previous step:** [`02-constitution`](02-constitution.md)

## What to run

```text
/speckit-specify Build "Ask the Room", a live Q&A web app for talks. Attendees open a link, submit a question with an optional display name, and see all questions in a live list. Each attendee can upvote a question once; the list is sorted by votes. The presenter has a moderator view to mark questions as answered or hide them. No accounts or login. Out of scope: multiple rooms and comments.
```

## What it produced

A feature folder `specs/001-ask-the-room/` with `spec.md` and `checklists/requirements.md`.

## Files to open

- `specs/001-ask-the-room/spec.md` – user stories P1–P3, FR-###, SC-###, Assumptions, Out of scope.
- `specs/001-ask-the-room/checklists/requirements.md` – the built-in spec quality check.

## Check before moving on

- [ ] The spec says what and why, never which framework or database.
- [ ] Every user story can be tested on its own and has acceptance scenarios.
- [ ] Success criteria are measurable and technology-agnostic.
- [ ] At most three `[NEEDS CLARIFICATION]` markers remain: they feed the next step.
- [ ] The out-of-scope list matches what you asked for.

## See exactly what changed

```bash
git diff 02-constitution..03-specify --stat
```

Files in this step:

- `specs/001-ask-the-room/checklists/requirements.md` (added)
- `specs/001-ask-the-room/spec.md` (added)

**Next:** [04-clarify](04-clarify.md)
