# Implementation Plan: Ask the Room

**Branch**: `001-ask-the-room` | **Date**: 2026-11-30 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/001-ask-the-room/spec.md`

## Summary

A small live Q&A web app. A Node.js server exposes a JSON API for questions, votes and moderation and stores them in a single SQLite file. Attendees and the presenter use plain HTML pages with vanilla JavaScript that refresh the list by polling every 3 seconds. There is no build step and the app starts with `npm start`.

## Technical Context

**Language/Version**: Node.js 20 or newer (JavaScript, ES modules not required)

**Primary Dependencies**: Express (HTTP server and routing), better-sqlite3 (storage)

**Storage**: SQLite file, path set by `DB_PATH` (default `data/ask-the-room.db`)

**Testing**: Node's built-in test runner (`node --test`), with an in-memory database

**Target Platform**: Any machine that runs Node.js; attendees use a current browser

**Project Type**: web application (JSON API plus static pages served by the same process)

**Performance Goals**: 100 simultaneous attendees; a new question visible to others within 5 seconds (polling every 3 seconds)

**Constraints**: One command to start; no build step; no external services; two runtime dependencies at most

**Scale/Scope**: One room, one event at a time, a few hundred questions

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Check | Result |
|-----------|-------|--------|
| I. Readable Code Over Clever Code | Small modules with one job each (`db`, `validation`, `routes/*`); no framework magic in the frontend | PASS |
| II. Test-First (NON-NEGOTIABLE) | Every story in `tasks.md` starts with test tasks that come before the implementation tasks | PASS |
| III. Runs Locally With One Command | `npm start` runs the server; SQLite is an embedded file; no services | PASS |
| IV. Accessible by Default | Semantic HTML, labelled controls, `aria-live` list; accessibility pass is a task | PASS |
| V. Minimal Dependencies | Two runtime dependencies (Express, better-sqlite3); frontend has none; tests use the built-in runner | PASS |
| VI. Privacy by Default | Stores question text, optional display name and an anonymous browser id only | PASS |

**Post-design re-check**: PASS. The design adds no tracking, no external requests and no dependency beyond the two listed.

## Project Structure

### Documentation (this feature)

```text
specs/001-ask-the-room/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output (/speckit-plan command)
├── data-model.md        # Phase 1 output (/speckit-plan command)
├── quickstart.md        # Phase 1 output (/speckit-plan command)
├── contracts/           # Phase 1 output (/speckit-plan command)
│   └── http-api.md
└── tasks.md             # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
```

### Source Code (repository root)

```text
package.json
src/
├── server.js            # Entry point: reads environment, opens the database, listens
├── app.js               # Builds the Express app (routes, static files, error handling)
├── db.js                # Opens SQLite and creates the schema
├── validation.js        # Question and display-name rules
└── routes/
    ├── questions.js     # List, create and upvote questions
    └── moderator.js     # PIN-protected moderation routes

public/
├── index.html           # Attendee page
├── lib.js               # Pure helpers shared by the pages (HTML escaping, voter id); also loaded by tests
├── app.js               # Attendee page behavior (polling, submit, vote)
├── moderator.html       # Moderator page
├── moderator.js         # Moderator page behavior
└── styles.css

tests/
├── helpers.js           # In-memory database and ephemeral test server
├── questions.test.js
├── voting.test.js
├── moderation.test.js
├── client.test.js       # Tests for the pure helpers in public/lib.js
├── persistence.test.js
└── load.test.js         # Smoke test with 100 simultaneous attendees (SC-003)
```

**Structure Decision**: One Node.js project that serves both the API and the static pages, so a single process and a single command run everything. `src/` holds server code, `public/` holds the pages that are sent to browsers as-is.

## Complexity Tracking

No constitution violations to justify.
