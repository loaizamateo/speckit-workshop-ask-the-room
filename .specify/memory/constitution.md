# Ask the Room Constitution

## Core Principles

### I. Readable Code Over Clever Code
Code is written to be read by the next person. Prefer plain, explicit constructs over compact or clever ones. Names describe intent, functions do one thing, and a comment explains *why*, never *what*. If a reviewer cannot follow a change in one pass, it is rewritten.

### II. Test-First (NON-NEGOTIABLE)
Every user-facing behavior has an automated test, and the test is written before the implementation. The cycle is strict: write the test, see it fail for the right reason, make it pass, then tidy. A behavior without a test is not done.

### III. Runs Locally With One Command
The whole app starts with a single command and needs no external services, accounts or network access. Setup beyond installing dependencies is not allowed to be a prerequisite for running the app or its tests.

### IV. Accessible by Default
The interface uses semantic HTML and is fully usable with a keyboard alone. Every control has an accessible name, focus order follows reading order, and changes to live content are announced to assistive technology.

### V. Minimal Dependencies
Every dependency must justify its existence. Prefer the platform and the standard library; add a package only when it replaces substantial, error-prone code. Runtime dependencies are kept to the smallest set that works.

### VI. Privacy by Default
The app stores no personal data beyond an optional display name typed by the attendee. No tracking, no analytics, no third-party requests, and no identifiers that can be linked to a real person.

## Additional Constraints

- The app runs on a current Node.js LTS release and a modern evergreen browser.
- Data stays on the machine that runs the app.
- Secrets such as the moderator PIN are supplied at start-up and are never committed to the repository.

## Development Workflow

- Work in small steps and commit after each Spec Kit phase so the history shows how the specification evolved.
- A change is reviewed against this constitution; any violation is either fixed or explicitly justified in the plan's complexity tracking.
- Tests run with a single command and must pass before a story is considered complete.

## Governance

This constitution supersedes other practices for this project. Amendments are made by running the constitution command, state the reason for the change, and bump the version below: MAJOR for removing or redefining a principle, MINOR for adding a principle or materially expanding guidance, PATCH for wording fixes. Plans and reviews verify compliance, and complexity that conflicts with a principle must be justified in writing.

**Version**: 1.0.0 | **Ratified**: 2026-11-30 | **Last Amended**: 2026-11-30
