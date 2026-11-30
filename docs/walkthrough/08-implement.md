# 09. Implement (first slice)

**Branch:** `08-implement`  ·  **Command:** `/speckit-implement`

**Previous step:** [`07-analyze`](07-analyze.md)

## What to run

```text
/speckit-implement Run Phase 1 (Setup), Phase 2 (Foundational) and Phase 3 (User Story 1) only.
```

> Scoping each run keeps the diff reviewable. This is the “implement in slices” habit.

## What it produced

Working code for the MVP: ask a question and see the live list. T001–T017 are ticked in `tasks.md`.

## Files to open

- `src/` and `public/` – the app.
- `tests/` – written before the code; run `npm test`.
- `specs/001-ask-the-room/tasks.md` – ticked boxes show the progress.

## Check before moving on

- [ ] `npm install && npm test` is green.
- [ ] `npm start`, then open `http://localhost:3000`: asking a question works from two browsers.
- [ ] Only the scoped phases were built: no voting or moderator code yet.
- [ ] Unticked tasks (T018 onwards) are still unticked.

## See exactly what changed

```bash
git diff 07-analyze..08-implement --stat
```

Files in this step:

- `.gitignore` (added)
- `package-lock.json` (added)
- `package.json` (added)
- `public/app.js` (added)
- `public/index.html` (added)
- `public/lib.js` (added)
- `public/styles.css` (added)
- `specs/001-ask-the-room/tasks.md` (changed)
- `src/app.js` (added)
- `src/db.js` (added)
- `src/routes/questions.js` (added)
- `src/server.js` (added)
- `src/validation.js` (added)
- `tests/client.test.js` (added)
- `tests/helpers.js` (added)
- `tests/persistence.test.js` (added)
- `tests/questions.test.js` (added)

**Next:** [09-converge](09-converge.md)
