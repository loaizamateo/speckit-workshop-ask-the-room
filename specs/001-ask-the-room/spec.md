# Feature Specification: Ask the Room

**Feature Branch**: `001-ask-the-room`

**Created**: 2026-11-30

**Status**: Draft

**Input**: User description: "Build “Ask the Room”, a live Q&A web app for talks. Attendees open a link, submit a question with an optional display name, and see all questions in a live list. Each attendee can upvote a question once; the list is sorted by votes. The presenter has a moderator view to mark questions as answered or hide them. No accounts or login. Out of scope: multiple rooms and comments."

## Clarifications

### Session 2026-11-30

- Q: How should the app prevent double votes without a login? → A: One vote per browser, using an anonymous id stored in the browser
- Q: How is the moderator view protected? → A: A PIN set through an environment variable
- Q: What is the maximum question length? → A: 280 characters

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ask a question and see the live list (Priority: P1)

An attendee opens the shared link, types a question, optionally adds a display name, and submits it. The question appears in a list that every attendee sees, and the list keeps itself up to date as other people add questions.

**Why this priority**: Collecting questions is the reason the app exists. With only this story, a presenter already has a working question board.

**Independent Test**: Open the app in two browsers, submit a question in the first, and confirm it appears in the second without reloading the page.

**Acceptance Scenarios**:

1. **Given** the room page is open, **When** an attendee submits a question with a display name, **Then** the question appears in the list showing that name.
2. **Given** the room page is open, **When** an attendee submits a question without a display name, **Then** the question appears attributed to “Anonymous”.
3. **Given** the room page is open, **When** an attendee submits an empty or whitespace-only question, **Then** nothing is added and a clear message explains why.
4. **Given** two attendees have the page open, **When** one of them submits a question, **Then** the other sees it appear without taking any action.
5. **Given** the room page is open, **When** an attendee submits a question longer than 280 characters, **Then** nothing is added and a clear message states the limit.

---

### User Story 2 - Upvote the questions that matter (Priority: P2)

An attendee can upvote any question once. The list is ordered so the most-voted questions are at the top, which tells the presenter what the room wants answered first.

**Why this priority**: Voting turns a pile of questions into a ranked agenda. It builds on the list from Story 1 but the list is useful without it.

**Independent Test**: With several questions present, upvote one as one attendee and confirm its count rises and it moves up; try to upvote it again and confirm the count does not change.

**Acceptance Scenarios**:

1. **Given** a question in the list, **When** an attendee upvotes it, **Then** its vote count increases by one.
2. **Given** an attendee has already upvoted a question, **When** they try to upvote it again, **Then** the count does not change and they are told they already voted.
3. **Given** questions with different vote counts, **When** the list is displayed, **Then** questions with more votes appear above questions with fewer votes.

---

### User Story 3 - Moderate the list as the presenter (Priority: P3)

The presenter opens a separate moderator view where they can mark a question as answered or hide a question. Answered questions stay visible but are clearly marked; hidden questions disappear for attendees.

**Why this priority**: Moderation keeps the board useful during a live talk, but the app already delivers value without it.

**Independent Test**: Open the moderator view, mark one question as answered and hide another, then confirm the attendee list shows the first as answered and no longer shows the second.

**Acceptance Scenarios**:

1. **Given** a question in the list, **When** the presenter marks it as answered, **Then** attendees see it marked as answered.
2. **Given** a question in the list, **When** the presenter hides it, **Then** attendees no longer see it.
3. **Given** someone who does not know the moderator PIN, **When** they try to open the moderator view, **Then** they are not allowed in.

---

### Edge Cases

- What happens when an attendee submits the same question twice in a row?
- What happens to the votes of a question that is hidden and later shown again?
- How does the list behave with a very large number of questions?
- What happens when two questions have the same number of votes?
- What happens when an attendee clears their browser data or uses a second device? (See Assumptions.)

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST let any attendee submit a question without creating an account or logging in.
- **FR-002**: System MUST accept an optional display name with each question and show “Anonymous” when none is given.
- **FR-003**: System MUST reject empty or whitespace-only questions and tell the attendee why.
- **FR-004**: System MUST show all visible questions in a list that updates without a manual page reload.
- **FR-005**: System MUST let an attendee upvote a question.
- **FR-006**: System MUST allow each browser to upvote a given question only once, recognizing a browser by an anonymous id that is stored in it and never tied to a person.
- **FR-007**: System MUST order the list by number of votes, highest first.
- **FR-008**: System MUST provide a moderator view that is separate from the attendee view.
- **FR-009**: System MUST restrict the moderator view to people who know a PIN that the host sets before the app starts.
- **FR-010**: Moderators MUST be able to mark a question as answered, and attendees MUST see that state.
- **FR-011**: Moderators MUST be able to hide a question, and hidden questions MUST NOT be shown to attendees.
- **FR-012**: System MUST limit a question to 280 characters and tell the attendee when the limit is exceeded.
- **FR-013**: System MUST keep submitted questions for the duration of the event, including if the app is restarted.
- **FR-014**: System MUST NOT collect or store personal data beyond the optional display name.

### Key Entities *(include if feature involves data)*

- **Question**: What an attendee asks. Has the question text, an optional display name, a vote count, a status (open, answered or hidden) and the time it was submitted.
- **Vote**: One browser's upvote on one question, identified by an anonymous browser id. Used to make sure the same browser cannot vote twice on the same question.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: An attendee can open the link and submit a question in under 30 seconds.
- **SC-002**: A newly submitted question is visible to all other attendees within 5 seconds.
- **SC-003**: The app handles 100 attendees using it at the same time without errors or visible slowdown.
- **SC-004**: In testing, repeated attempts to vote twice on the same question never increase the count more than once.
- **SC-005**: A presenter can mark a question as answered or hide it in two actions or fewer.

## Assumptions

- There is one room for one event at a time; multiple rooms are out of scope.
- Comments or replies on questions are out of scope.
- Attendees use a current mainstream web browser on a phone or laptop.
- Questions are kept until the presenter decides to start a fresh event.
- When two questions have the same number of votes, the older question is listed first.
- Clearing browser data or using a second device counts as a new voter. This is accepted for an app with no login.
- A hidden question keeps its votes. If the presenter shows it again, the votes are still there.
- The presenter can undo marking a question as answered or hiding it, which returns it to its open state.
