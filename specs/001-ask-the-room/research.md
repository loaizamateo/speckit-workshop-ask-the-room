# Research: Ask the Room

All items from the Technical Context were decided by the plan input, so there were no open unknowns. This file records the decisions and the reasons behind them.

## Decision: Express with better-sqlite3

- **Decision**: Express for HTTP and routing, better-sqlite3 for storage.
- **Rationale**: Two small, widely used packages that cover the whole backend. better-sqlite3 is synchronous, which keeps handlers short and easy to read (Principle I) and needs no separate database service (Principle III).
- **Alternatives considered**: Node's built-in `http` module (more code to route and parse bodies); the built-in `node:sqlite` module (still young, and the plan input names better-sqlite3).

## Decision: Poll the list every 3 seconds

- **Decision**: The page asks for the list every 3 seconds.
- **Rationale**: Meets SC-002 (visible within 5 seconds) with no extra moving parts. Polling works through any network setup and keeps the server stateless.
- **Alternatives considered**: WebSockets or server-sent events (lower latency but more code and connection handling than the success criteria need).

## Decision: Anonymous browser id for votes

- **Decision**: The browser creates a random id, keeps it in `localStorage` and sends it in an `X-Voter-Id` header. The server stores one vote per (question, voter id) and enforces it with a unique constraint.
- **Rationale**: Implements the clarified rule of one vote per browser without accounts (FR-006). The id is random and tied to no person (Principle VI).
- **Alternatives considered**: IP address (shared by everyone on one venue network, and personal data); a cookie (works, but `localStorage` avoids sending the id on every request and the id is sent only where needed).

## Decision: Moderator PIN from the environment

- **Decision**: The PIN comes from `MODERATOR_PIN`. If it is not set, the server generates a random 4-digit PIN at start-up and prints it to the console. The page sends it in an `X-Moderator-Pin` header.
- **Rationale**: Satisfies the clarified rule (FR-009) and still starts with a single `npm start` (Principle III) without shipping a guessable default.
- **Alternatives considered**: A fixed default PIN (insecure by default); a login page with sessions (more code than a presenter-only tool needs).

## Decision: Test through the HTTP API with the built-in runner

- **Decision**: Tests start the app on an ephemeral port with an in-memory database and call it with `fetch`. Browser behavior is kept thin: the rules live in the server, and the pure parts of the pages (escaping text, creating the voter id) live in `public/lib.js`, which Node tests load directly, so no browser framework is needed.
- **Rationale**: Test-first (Principle II) with no extra dependencies (Principle V).
- **Alternatives considered**: A browser test framework (heavy for a two-page app).
