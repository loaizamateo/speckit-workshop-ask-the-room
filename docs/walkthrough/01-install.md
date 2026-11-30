# 01. Install and initialise

**Branch:** `01-install`  ·  **Command:** `specify init` (terminal, not a slash command)

## What to run

```text
uvx --from git+https://github.com/github/spec-kit.git specify init ask-the-room --integration claude --script sh
```

> This branch is real, unedited output of `specify init`. Everything after it is a reference run.

## What it produced

A project folder with `.specify/` (templates, scripts, workflows, `memory/constitution.md` placeholder) and the agent commands as skills in `.claude/skills/speckit-*/`.

## Files to open

- `.claude/skills/` – one folder per command; open `speckit-specify/SKILL.md` to see what the agent is told to do.
- `.specify/templates/spec-template.md` – the shape every spec will follow.
- `.specify/memory/constitution.md` – still a template with placeholders.

## Check before moving on

- [ ] The nine `speckit-*` skills exist.
- [ ] The constitution is still unfilled (`[PRINCIPLE_1_NAME]`).
- [ ] There is no `specs/` folder yet: nothing is specified.

## See exactly what changed

```bash
git log --oneline 01-install
```

**Next:** [02-constitution](02-constitution.md)
