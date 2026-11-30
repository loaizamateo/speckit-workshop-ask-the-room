# Spec Kit workshop: reference repository

A step-by-step reference for the talk *Spec-Driven Development with Spec Kit*. Each step of the workflow lives on its own branch, so you can see exactly what every command adds and what to check before moving on.

The demo project is **Ask the Room**, a small live Q&A web app (attendees ask and upvote questions, the presenter moderates).

## How to use it

```bash
git clone <this-repo-url>
cd speckit-workshop
git checkout 03-specify          # any branch from the table below
git diff 02-constitution..03-specify --stat   # what the command added
```

Then open the walkthrough for that step: it tells you what was run, which files to open and what to check before moving on. Every branch carries this README and the `docs/walkthrough/` pages, so you can read them wherever you are.

## Branches

| Branch | Command | Walkthrough |
|---|---|---|
| `01-install` | `specify init` (terminal, not a slash command) | [Install and initialise](docs/walkthrough/01-install.md) |
| `02-constitution` | `/speckit-constitution` | [Constitution](docs/walkthrough/02-constitution.md) |
| `03-specify` | `/speckit-specify` | [Specify](docs/walkthrough/03-specify.md) |
| `04-clarify` | `/speckit-clarify` | [Clarify](docs/walkthrough/04-clarify.md) |
| `05-plan` | `/speckit-plan` | [Plan](docs/walkthrough/05-plan.md) |
| `05b-checklist` | `/speckit-checklist` | [Checklist (optional gate)](docs/walkthrough/05b-checklist.md) |
| `06-tasks` | `/speckit-tasks` | [Tasks](docs/walkthrough/06-tasks.md) |
| `07-analyze` | `/speckit-analyze` | [Analyze (read-only audit)](docs/walkthrough/07-analyze.md) |
| `08-implement` | `/speckit-implement` | [Implement (first slice)](docs/walkthrough/08-implement.md) |
| `09-converge` | `/speckit-converge` | [Converge (find the gaps)](docs/walkthrough/09-converge.md) |
| `10-final-demo` | `/speckit-implement` again, then `/speckit-converge` | [Finished feature](docs/walkthrough/10-final-demo.md) |

`main` points at the finished feature (same as `10-final-demo`).

## What is real and what is not

- `01-install` is the unedited output of `specify init` (Spec Kit CLI 1.4.6.dev0, Claude integration).
- Branches `02` to `10` are a **reference run**: the artifacts follow Spec Kit's real templates, but they were written for this workshop, not captured live from an agent session. When you run the commands yourself, your output will differ. That is expected.
- Findings in the `07-analyze` page are an example of the report shape.

## Prerequisites

- Node.js 20 or newer (to run the finished app)
- [uv](https://docs.astral.sh/uv/) and Git (to run `specify init`)
- An AI coding agent supported by Spec Kit (this run used Claude Code)

## Run the finished app

```bash
git checkout 10-final-demo
npm install
npm test
MODERATOR_PIN=1234 npm start     # http://localhost:3000 and /moderator.html
```

Without `MODERATOR_PIN`, a random 4-digit PIN is generated and printed at start-up.

## Command names

Spec Kit renders commands per agent. With the Claude integration they are hyphenated skills (`/speckit-specify`). Some agents use the dotted form (`/speckit.specify`). The steps are identical.

## Links

- Spec Kit: https://github.com/github/spec-kit · https://speckit.org
