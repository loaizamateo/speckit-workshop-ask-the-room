# 04. Clarify

**Branch:** `04-clarify`  ·  **Command:** `/speckit-clarify`

**Previous step:** [`03-specify`](03-specify.md)

## What to run

```text
/speckit-clarify
```

## What it produced

Up to five questions, answered one at a time; each answer is written straight into `spec.md` under `## Clarifications`.

## Files to open

- `spec.md` → `## Clarifications` → `### Session …` with the Q/A lines.
- The functional requirements that changed after the answers (double votes, moderator protection, question length).

## Check before moving on

- [ ] Every answer ended up in the right requirement, not only in the log.
- [ ] No `[NEEDS CLARIFICATION]` markers are left.
- [ ] The answers are decisions you actually agree with: this is the last cheap moment to change them.

## See exactly what changed

```bash
git diff 03-specify..04-clarify --stat
```

Files in this step:

- `specs/001-ask-the-room/checklists/requirements.md` (changed)
- `specs/001-ask-the-room/spec.md` (changed)

**Next:** [05-plan](05-plan.md)
