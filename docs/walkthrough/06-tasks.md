# 07. Tasks

**Branch:** `06-tasks`  ·  **Command:** `/speckit-tasks`

**Previous step:** [`05b-checklist`](05b-checklist.md)

## What to run

```text
/speckit-tasks
```

## What it produced

`tasks.md`: T001–T024 in phases (Setup, Foundational, one phase per user story, Polish), with `[P]` for parallelisable and `[US#]` story labels.

## Files to open

- `specs/001-ask-the-room/tasks.md` – phases, dependencies, the “Parallel example” block.

## Check before moving on

- [ ] Each task names an exact file path.
- [ ] Tests come before the code they cover (Constitution II).
- [ ] Each user story phase can be stopped after and still be a working product.
- [ ] `[P]` tasks really touch different files.

## See exactly what changed

```bash
git diff 05b-checklist..06-tasks --stat
```

Files in this step:

- `specs/001-ask-the-room/tasks.md` (added)

**Next:** [07-analyze](07-analyze.md)
