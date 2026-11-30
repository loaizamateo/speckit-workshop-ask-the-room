# 10. Converge (find the gaps)

**Branch:** `09-converge`  ·  **Command:** `/speckit-converge`

**Previous step:** [`08-implement`](08-implement.md)

## What to run

```text
/speckit-converge
```

> When nothing is left to find, converge leaves `tasks.md` unchanged and reports “Converged”.

## What it produced

An append-only `## Phase 7: Convergence` section in `tasks.md` with new tasks T031–T034, each tied to a source reference and a gap type.

## Files to open

- `tasks.md` → `## Phase 7: Convergence` – each task ends with `per FR-… (missing)`.

## Check before moving on

- [ ] Each gap points to a requirement or user story, not to a hunch.
- [ ] Gap types make sense: `missing`, `partial`, `contradicts`, `unrequested`.
- [ ] Existing tasks were not rewritten: the section is append-only.
- [ ] New tasks restate unfinished work on purpose. That is how converge makes the remaining gap explicit.


## Why the new tasks repeat work you already know about

After the partial run in `08-implement`, T018–T030 are still unticked. Converge compares the spec with what exists and states the gaps as new tasks (T031–T034). It does not tick, rewrite or delete anything. Seeing the same work listed once as “planned” and once as “gap found” is the point: it proves the gap is detected from the requirements, not from the task list.

## See exactly what changed

```bash
git diff 08-implement..09-converge --stat
```

Files in this step:

- `specs/001-ask-the-room/tasks.md` (changed)

**Next:** [10-final-demo](10-final-demo.md)
