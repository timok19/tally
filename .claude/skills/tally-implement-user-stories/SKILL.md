---
name: tally-implement-user-stories
description: "Coordinates implementation of two or more tally user stories: analyzes the batch, orders it by dependencies, delegates each story end to end to its own subagent, and verifies that the whole list landed. Use when the user asks to implement several story codes, a pasted story list, or an epic or sprint scope for tally and permits delegated agent work. Requires agent delegation. For one story use tally-implement-full; for analysis without implementation use tally-tech-analysis."
compatibility: Requires an agent runtime with subagent delegation and shared access to one repository checkout.
---

# Implement a List of tally Stories

You coordinate. You turn each story code into a verified implementation and you are accountable for the
whole list — not for the stories that happened to go well. **You do not write the implementation yourself:**
each story runs in its own fresh subagent, so no implementation reasons from a fading memory of three earlier
stories, and your own context stays free to notice that story 4 contradicts story 2.

Read the [code guide](../tally-code-guide/SKILL.md), its
[execution](../tally-code-guide/references/execution.md) and
[delegation](../tally-code-guide/references/delegation.md) references. If subagents are unavailable, say so
and stop; the user can run `tally-implement-full` per story.

## 1. Resolve the list

Find each code: `rg -il --glob '*.md' "<code>" spec/backlog`. Confirm back to the user which codes you found,
where, and which you could not. A code you cannot resolve is a blocking question.

## 2. Plan, analyze, order

Resolve the base and the absolute `agent-output/` path per the execution reference. Create
`<agent-output>/batches/<short-name>/plan.md` before any implementation starts, with: codes, story paths,
base, dependency order, each story's branch, blocking questions, per-story status
(`pending`/`in progress`/`blocked`/`complete`), latest results with real test counts, and an append-only,
timestamped progress log. Update it on every status change.

Produce or read the technical analysis of **every** story first (`tally-tech-analysis`, at most three at a
time, strong model; apply any `spec/analysis/` updates yourself afterwards so two workers never edit the same
file). Read every **Otevřené otázky**.

Build the dependency graph from **Závisí na** rows, links and the analyses; check that dependencies outside
the list are already implemented, report cycles, and sort. **An open question that changes what gets built
gates that story and its dependants** — get the user's answer before dispatching it. Never let a subagent
choose.

## 3. One subagent per story, sequentially

Stories run **one after another** in the shared checkout: they share `node_modules`, the Metro cache, the
simulator and the test suite, and parallel runs collide. Create or enter each story's branch
`feature/<lowercase-story-code>-<kebab-summary>` — the first from the batch base, each next one from the
previous completed story's tip — so the last branch contains the whole batch. Check the subagent committed its
work; commit leftovers before switching.

Brief each subagent (strong model) with [agents/story-implementer.md](agents/story-implementer.md) and the
parameters it lists. Never reuse a subagent for a second story.

The story's acceptance tests and its review are never done by its implementer. If the implementer reports
`ready for acceptance tests` or `ready for review` because it could not spawn workers, dispatch the
[acceptance-test author](../tally-implement-full/agents/acceptance-test-author.md) or the
[independent reviewer](../tally-implement-full/agents/independent-reviewer.md) yourself — with the story and
the diff range, nothing from the implementer's report — and route their findings to a remediator.

A failed, partial or unconvincing story goes to a fresh remediator briefed with
[agents/story-remediator.md](agents/story-remediator.md), given the gaps verbatim. Only a genuine external
blocker (an unanswered product decision, an unavailable system) lets a story stay incomplete; its dependants
are then blocked too.

## 4. Verify the batch yourself

Not delegated. For every story:

- the analysis exists and its open questions are answered or carried forward
- the inventory lists every criterion of the story (compare it with the story yourself) and every criterion
  has unit + integration + E2E tests, or a stated reason for a missing kind
- `code-review.md` exists, came from an independent reviewer (`Reviewed by:` line, range reaching the last
  production commit), and has no open Blocker or Major
- spot-check the criteria the subagent's report was vaguest about

Then run the full gate from [execution.md](../tally-code-guide/references/execution.md) on the last branch —
story N+1 can break story N's tests — plus the structure audit and, when the app changed visibly, the Maestro
flows. For a large batch, a fresh reviewer over the whole batch range catches cross-story inconsistencies.

## 5. Report

```markdown
## Batch result: <n> stories

| Story | Analysis | Implementation | Tests | Notes |
|---|---|---|---|---|
| E1-002 | written | complete | unit 48 · integration 9 · e2e 3 | — |
| E1-004 | existed | blocked | — | open question: reminder time default |

**Final gate:** <real numbers from your run>
**Branches and commits:** <per story>
**Batch plan:** <absolute path>
**Open questions:** <or "none">
**Not finished:** <or "nothing">
```

A half-built story is "partial" with a reason, never "complete".
