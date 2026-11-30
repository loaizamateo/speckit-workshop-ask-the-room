---

description: "Task list for Ask the Room"
---

# Tasks: Ask the Room

**Input**: Design documents from `/specs/001-ask-the-room/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: Included. The constitution requires every user-facing behavior to have an automated test written before the implementation (Principle II).

**Organization**: Tasks are grouped by user story so each story can be implemented and tested independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create the project structure from the plan: `src/`, `src/routes/`, `public/`, `tests/`
- [x] T002 Initialize the Node.js project in `package.json` with `express` and `better-sqlite3`, and the `start` and `test` scripts
- [x] T003 [P] Add `.gitignore` for `node_modules/` and `data/*.db`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 [P] Test that questions and votes survive reopening the database file (FR-013) in `tests/persistence.test.js`
- [x] T005 [P] Create test helpers: in-memory database and ephemeral test server in `tests/helpers.js`
- [x] T006 Implement the database module with the `questions` and `votes` schema in `src/db.js`
- [x] T007 [P] Implement the question and display-name validation rules in `src/validation.js`
- [x] T008 Create the Express app factory with JSON parsing, static files and error handling in `src/app.js`
- [x] T009 Create the server entry point that reads `PORT` and `DB_PATH` and prints the address in `src/server.js`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Ask a question and see the live list (Priority: P1) 🎯 MVP

**Goal**: Attendees can submit a question and see everyone's questions update live.

**Independent Test**: Open two browsers, submit a question in one, and see it in the other within 5 seconds.

### Tests for User Story 1 (write first, they must fail)

- [x] T010 [P] [US1] Test creating and listing questions through `POST /api/questions` and `GET /api/questions` in `tests/questions.test.js`
- [x] T011 [P] [US1] Test that empty, whitespace-only and over-280-character questions are rejected and a blank name becomes “Anonymous” in `tests/questions.test.js`
- [x] T012 [P] [US1] Test that rendering a question escapes HTML in the text and the display name in `tests/client.test.js`

### Implementation for User Story 1

- [x] T013 [US1] Implement the list and create routes in `src/routes/questions.js`
- [x] T014 [US1] Mount the question routes in `src/app.js`
- [x] T015 [P] [US1] Implement `escapeHtml` and `renderQuestion` in `public/lib.js`
- [x] T016 [P] [US1] Build the attendee page with a labelled form and an `aria-live` list in `public/index.html` and `public/styles.css`
- [x] T017 [US1] Implement form submit and 3-second polling of the list in `public/app.js`

**Checkpoint**: User Story 1 works on its own and is demonstrable.

---

## Phase 4: User Story 2 - Upvote the questions that matter (Priority: P2)

**Goal**: One vote per browser per question, with the list ordered by votes.

**Independent Test**: Upvote a question and see its count rise and the list reorder; try again and see no change.

### Tests for User Story 2 (write first, they must fail)

- [x] T018 [P] [US2] Test one vote per voter id, the `409` on a repeat, the `400` without an id, and the ordering by votes then age in `tests/voting.test.js`
- [x] T019 [P] [US2] Test that `getVoterId` creates an id once and reuses it afterwards in `tests/client.test.js`

### Implementation for User Story 2

- [x] T020 [US2] Implement `POST /api/questions/:id/votes` and the vote-count ordering in `src/routes/questions.js`
- [x] T021 [US2] Implement `getVoterId`, which keeps the anonymous id in `localStorage`, in `public/lib.js`
- [x] T022 [US2] Add upvote buttons that send the voter id in `public/app.js`

**Checkpoint**: User Stories 1 and 2 both work.

---

## Phase 5: User Story 3 - Moderate the list as the presenter (Priority: P3)

**Goal**: A PIN-protected moderator view to mark questions answered or hide them.

**Independent Test**: Mark one question answered and hide another, then check the attendee list.

### Tests for User Story 3 (write first, they must fail)

- [x] T023 [P] [US3] Test the `401` without a valid PIN, the status changes, and that hidden questions are not listed for attendees in `tests/moderation.test.js`

### Implementation for User Story 3

- [x] T024 [US3] Implement the PIN check (with a random PIN when `MODERATOR_PIN` is not set) and the moderator routes in `src/routes/moderator.js`
- [x] T025 [P] [US3] Build the moderator page in `public/moderator.html` and `public/moderator.js`
- [x] T026 [US3] Show an “answered” label and leave hidden questions out of the attendee list in `src/routes/questions.js` and `public/app.js`

**Checkpoint**: All three user stories work independently.

---

## Phase 6: Polish & Cross-Cutting Concerns

- [x] T027 [P] Add a test that the stored fields contain no personal data beyond the display name in `tests/questions.test.js`
- [x] T028 [P] Add a smoke test with 100 simultaneous attendees posting and reading questions (SC-003) in `tests/load.test.js`
- [x] T029 [P] Do an accessibility pass on both pages: labels, focus order, keyboard use and live announcements in `public/index.html` and `public/moderator.html`
- [x] T030 Run every scenario in `specs/001-ask-the-room/quickstart.md` end to end

---

## Dependencies & Execution Order

- **Setup (Phase 1)** has no dependencies.
- **Foundational (Phase 2)** depends on Setup and blocks all user stories.
- **User stories (Phases 3 to 5)** depend on Foundational. They can be done in priority order, P1 then P2 then P3.
- **Polish (Phase 6)** depends on the user stories you want included.
- Inside each story, tests come first and must fail before the implementation starts.

## Parallel Example: User Story 1

```text
T010, T011 and T012 (tests) can be written together, then:
T013 (routes), T015 (helpers) and T016 (page) can proceed in parallel; T017 follows T014, T015 and T016.
```

## Implementation Strategy

1. Complete Setup and Foundational.
2. Build User Story 1 and validate it on its own: this is the MVP.
3. Add User Story 2, then User Story 3, validating each.
4. Finish with Polish.

## Phase 7: Convergence

- [x] T031 Implement one-vote-per-browser upvoting, vote counts and ordering by votes then age in `src/routes/questions.js` and `public/app.js` per FR-005, FR-006, FR-007 and US2/AC1-AC3 (missing)
- [x] T032 Implement the PIN-protected moderator routes and page, with answered and hide actions, and leave hidden questions out of the attendee list per FR-008, FR-009, FR-010, FR-011 and US3/AC1-AC3 (missing)
- [x] T033 Add the 100-attendee smoke test in `tests/load.test.js` per SC-003 (missing)
- [x] T034 Add the test that stored fields hold no personal data beyond the display name in `tests/questions.test.js` per FR-014 (missing)
