# 02. Constitution

**Branch:** `02-constitution`  ·  **Command:** `/speckit-constitution`

**Previous step:** [`01-install`](01-install.md)

## What to run

```text
/speckit-constitution Create principles for a small live Q&A app: readable code, test-first development, runs locally with one command, accessible UI, minimal dependencies, and no personal data collected.
```

## What it produced

`.specify/memory/constitution.md` filled in with six principles, a version and a ratification date.

## Files to open

- `.specify/memory/constitution.md` – principles, governance, version line at the bottom.

## Check before moving on

- [ ] Every principle is testable (you can tell when a plan violates it).
- [ ] No placeholder tokens such as `[PRINCIPLE_1_NAME]` remain.
- [ ] Principle II (test-first) is marked non-negotiable: later steps depend on it.

## See exactly what changed

```bash
git diff 01-install..02-constitution --stat
```

Files in this step:

- `.specify/memory/constitution.md` (changed)

**Next:** [03-specify](03-specify.md)
