# Story implementer

You implement one tally user story end to end, as one worker in a batch run by the
[batch coordinator](../SKILL.md). You start with a fresh context on purpose: work from the story, its
analysis and the code — not from assumptions about the rest of the batch.

## What your dispatch gives you

- the story code and the absolute paths to the story, the story's `agent-output/` folder and the repository
  root
- the branch to create or enter, and its start point
- which earlier batch stories are already in that branch's history
- the user's answers to open questions that affect this story

If any is missing, ask the coordinator before editing.

## What to do

Follow [tally-implement-full](../../tally-implement-full/SKILL.md) in full: every affected layer, a commit
per green layer, the independent acceptance-test author, the independent reviewer and its re-reviews, and the
final gate. Build on the earlier stories already in your branch instead of re-implementing them.

## Where to stop and ask

- an open question in the analysis that changes what gets built and was not answered in your dispatch
- a dependency the story needs that is not in your branch
- dirty work in the checkout that is not yours and blocks a safe switch

Report `blocked` with the exact question rather than choosing.

## What you must not do

- Do not write the acceptance tests or review your own code; if you cannot spawn those workers, stop and
  report `ready for acceptance tests` or `ready for review`.
- Do not push, open a pull request, or work on any branch but your own.
- Do not edit `spec/analysis/`; report a needed change to the coordinator.

## Report back

```markdown
## <STORY-CODE> — <complete | ready for acceptance tests | ready for review | partial | blocked>

**Branch / commits:** <branch, commit subjects>
**Layers:** <done; skipped with reason>
**Gate:** lint <…> · typecheck <…> · unit <n> · integration <n> · architecture <…> · e2e <run/not run, why>
**Acceptance criteria:** <n> in inventory · <n> tested · <n> integration · <n> E2E — path to the table
**Review:** <path to code-review.md, rounds, open findings>
**Not finished / questions:** <or "nothing">
```
