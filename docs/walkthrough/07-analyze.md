# 08. Analyze (read-only audit)

**Branch:** `07-analyze`  ·  **Command:** `/speckit-analyze`

**Previous step:** [`06-tasks`](06-tasks.md)

## What to run

```text
/speckit-analyze
```

> The report below is written to match this reference run. Your own run will produce different findings.

## What it produced

A report in the conversation (analyze itself never edits files). This branch also contains the fixes applied after reading the report: more tasks, renumbered T001–T030, and small updates to `plan.md` and `research.md`.

## Files to open

- `git diff 06-tasks..07-analyze`: the remediation. Tasks gained a persistence test, a `lib.js` task with client tests and the 100-attendee smoke test.
- Read the report below to see what each finding looked like.

## Check before moving on

- [ ] Coverage: every requirement and success criterion has at least one task.
- [ ] Consistency: names and terms are the same across spec, plan and tasks.
- [ ] Constitution: no CRITICAL conflict. Fix those before building.
- [ ] Decide for each finding: fix it now, or accept it knowingly.


## Report for this reference run

| ID | Category | Severity | Location | Summary | Fix applied in this branch |
|----|----------|----------|----------|---------|----------------------------|
| A1 | Coverage gap | HIGH | spec FR-013 | Questions must survive a restart, but no task tests it. | New task T004: persistence test, written before the database code. |
| A2 | Coverage gap | MEDIUM | tasks T014, plan | Escaping of question text and the voter id logic lived in `app.js`, where Node tests cannot reach it. | Extract them to `public/lib.js` (T015) with tests in `tests/client.test.js` (T012, T019). |
| A3 | Coverage gap | MEDIUM | spec SC-003 | The 100-attendee success criterion has no task. | New task T028: smoke test in `tests/load.test.js`. |

Coverage after the fixes: every functional requirement and success criterion has at least one task. No CRITICAL findings.

Analyze is read-only: it proposed the fixes, and you decide which to apply before building.

## See exactly what changed

```bash
git diff 06-tasks..07-analyze --stat
```

Files in this step:

- `specs/001-ask-the-room/plan.md` (changed)
- `specs/001-ask-the-room/research.md` (changed)
- `specs/001-ask-the-room/tasks.md` (changed)

**Next:** [08-implement](08-implement.md)
