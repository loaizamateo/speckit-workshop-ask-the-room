# 05. Plan

**Branch:** `05-plan`  ·  **Command:** `/speckit-plan`

**Previous step:** [`04-clarify`](04-clarify.md)

## What to run

```text
/speckit-plan Use Node.js with Express and SQLite (better-sqlite3). Plain HTML, CSS and JavaScript on the front end, no build step. Live updates by polling every 3 seconds. Tests with the built-in node:test runner.
```

## What it produced

`plan.md`, `research.md`, `data-model.md`, `contracts/http-api.md` and `quickstart.md` next to the spec.

## Files to open

- `plan.md` – technical context, Constitution Check table, project structure.
- `research.md` – each decision with the alternatives that were rejected.
- `data-model.md` and `contracts/http-api.md` – tables and endpoints.
- `quickstart.md` – how to run and verify the feature.

## Check before moving on

- [ ] The Constitution Check passes, and any exception is justified in writing.
- [ ] Every endpoint traces back to a functional requirement.
- [ ] Dependencies are the ones you asked for, no extras.
- [ ] The data model stores nothing the spec says it must not (privacy).

## See exactly what changed

```bash
git diff 04-clarify..05-plan --stat
```

Files in this step:

- `specs/001-ask-the-room/contracts/http-api.md` (added)
- `specs/001-ask-the-room/data-model.md` (added)
- `specs/001-ask-the-room/plan.md` (added)
- `specs/001-ask-the-room/quickstart.md` (added)
- `specs/001-ask-the-room/research.md` (added)

**Next:** [05b-checklist](05b-checklist.md)
