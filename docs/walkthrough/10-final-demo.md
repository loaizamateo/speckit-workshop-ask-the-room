# 11. Finished feature

**Branch:** `10-final-demo`  ·  **Command:** `/speckit-implement` again, then `/speckit-converge`

**Previous step:** [`09-converge`](09-converge.md)

## What to run

```text
/speckit-implement
```

## What it produced

Voting, the moderator page, the 100-attendee smoke test and the privacy test. Every task is ticked; a last converge reports nothing new.

## Files to open

- `src/routes/questions.js` – votes in SQL, ordering, `409` on repeats.
- `src/routes/moderator.js` and `public/moderator.js` – PIN-protected moderation.
- `tests/` – voting, moderation, load and privacy tests.
- `specs/001-ask-the-room/tasks.md` – all boxes ticked.

## Check before moving on

- [ ] `npm test` passes (26 tests).
- [ ] Open two browsers: a vote in one reorders the list in the other within about 3 seconds.
- [ ] Open `/moderator.html`, enter the PIN printed in the terminal, mark one answered and hide one.
- [ ] Walk through `quickstart.md`.

## See exactly what changed

```bash
git diff 09-converge..10-final-demo --stat
```

Files in this step:

- `public/app.js` (changed)
- `public/lib.js` (changed)
- `public/moderator.html` (added)
- `public/moderator.js` (added)
- `public/styles.css` (changed)
- `specs/001-ask-the-room/tasks.md` (changed)
- `src/app.js` (changed)
- `src/routes/moderator.js` (added)
- `src/routes/questions.js` (changed)
- `src/server.js` (changed)
- `tests/client.test.js` (changed)
- `tests/load.test.js` (added)
- `tests/moderation.test.js` (added)
- `tests/questions.test.js` (changed)
- `tests/voting.test.js` (added)
