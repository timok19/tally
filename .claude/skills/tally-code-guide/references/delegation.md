# Delegating work to subagents

Read this before spawning any subagent in a tally workflow. It fixes two decisions a coordinator otherwise
makes differently every run: **how many workers run at once**, and **which model each worker gets**.

## At most three subagents at a time

**Never have more than three subagents in flight. Three is a ceiling, not a target.** A run may use more in
total — queue the rest and start one as a slot frees up.

- Workers share one checkout, one `node_modules`, one Metro cache and one simulator. Beyond a handful they
  collide instead of finishing sooner, and a whole-suite gate means nothing while another agent is editing.
- Every report has to be verified, and verification is yours. Reports that arrive all at once get skimmed.
- Concurrent agents are expensive and invisible while they run; three keeps the run interruptible.

Fixed fan-outs (one worker per review dimension) run in waves of at most three. Where a skill says to run
work sequentially, it stays sequential.

## Choose the cheapest model that can do the job well

| Fast, cheaper model (Sonnet, or Haiku for trivial lookups) | Strong model (Opus, Fable) |
|---|---|
| Locating code, tracing an import path, gathering file:line evidence | Technical analysis, planning, dependency ordering |
| Mechanical, fully specified edits to named files | Implementing a story or a layer, where the story has to be interpreted |
| Running commands and reporting raw results — lint, tests, depcruise, Maestro | Code review and deciding whether findings are real |
| Summarizing a document or diff you will verify anyway | Resolving contradictions between story, analysis and specification |

What matters is how much judgment the task contains, not its size.

When a skill ships a persona file for a role, hand that file to the worker instead of retyping the job. Two
shared roles live beside this guide:

| Role | Brief | Typical model |
|---|---|---|
| Check the folder layout and dependency rules, report violating paths | [structure-auditor.md](../agents/structure-auditor.md) | fast |
| Find where something is and report `file:line` | [code-locator.md](../agents/code-locator.md) | fast |

Task-specific roles live in the skill that dispatches them: `tally-code-review/agents/`,
`tally-implement-full/agents/`, `tally-implement-user-stories/agents/`, `tally-qa-ac-check/agents/`.

- **A cheap worker needs an expensive brief.** Name the files, constraints, output shape and what it must not
  touch.
- **When a task mixes exploration with a decision, split it or keep it strong.**

If a cheap worker comes back thin or wrong, rerun the task on a strong model instead of patching its output.
Say which model you chose for each delegated task in your report.
