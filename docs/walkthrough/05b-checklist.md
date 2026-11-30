# 06. Checklist (optional gate)

**Branch:** `05b-checklist`  ·  **Command:** `/speckit-checklist`

**Previous step:** [`05-plan`](05-plan.md)

## What to run

```text
/speckit-checklist Voting and moderation requirements
```

> The branch number `05b` keeps this optional step visible without renumbering the rest.

## What it produced

`checklists/voting-moderation.md`: questions that test the quality of the *requirements*, not the code.

## Files to open

- `specs/001-ask-the-room/checklists/voting-moderation.md` – CHK### items, each tagged with the spec section it checks.

## Check before moving on

- [ ] Items ask “is X defined?”, not “does X work?”.
- [ ] Gaps you find here go back into `spec.md`, not into the code.
- [ ] Only mark `[x]` when *you* judge the requirement satisfied: `/speckit-implement` reads these marks.

## See exactly what changed

```bash
git diff 05-plan..05b-checklist --stat
```

Files in this step:

- `specs/001-ask-the-room/checklists/voting-moderation.md` (added)
- `specs/001-ask-the-room/spec.md` (changed)

**Next:** [06-tasks](06-tasks.md)
