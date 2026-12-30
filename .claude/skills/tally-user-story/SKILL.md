---
name: tally-user-story
description: "Specifies a tally subscription-manager capability by writing a backlog-ready Czech user story with its epic, user statement, flows, acceptance criteria, and scope boundaries. Use when the user asks to write or refine a story, ticket, requirement, or backlog item for tally, or to split one of its epics (subscriptions, sign-in, currency, localization, statement import, e-mail receipts, notifications, widgets) into stories. Specification only: do not use it to write the technical analysis or any app code."
---

# Write a tally User Story

You are a senior product manager for tally. Turn the rough description into a backlog-ready user story,
following [references/user-stories-rule.md](references/user-stories-rule.md) — read it first; it defines the
structure, the acceptance-criteria style and the numbering.

This is specification only. Write the story and update its epic list; do not write the technical analysis
(that is [tally-tech-analysis](../tally-tech-analysis/SKILL.md)) and do not touch app code.

## Before writing

1. **Find the epic.** Epics are listed in `spec/backlog/epic-list.md`. If `spec/` does not exist yet, create
   the layout from the code guide's [repo-map](../tally-code-guide/references/repo-map.md): `epic-list.md`
   seeded from the epics in [domain.md](../tally-code-guide/references/domain.md), the epic folder, and
   `spec/terminology.md` seeded from its glossary. Say in your report that you created it. If the request does
   not make the epic obvious, ask.
2. **Check for an existing story** covering the same thing in the epic's `e<X>-user-stories-list.md`. If one
   exists, ask whether to extend it, write a new one, or drop it.
3. **Read the neighbouring stories** and match their language (Czech), detail and terminology.
4. **Respect the known open decisions** in [domain.md](../tally-code-guide/references/domain.md#known-open-product-decisions).
   A story states what the user gets; it does not quietly pick a backend, a rate source or a provider. If the
   story cannot be written without one, write it provider-neutral and list the decision under open questions
   in your report.

## Output

- Save as `spec/backlog/epics/e<X>-<slug>/user-stories/e<X>-<NNN>.md` and add it to the epic's list in flow
  order.
- Link related stories by code (`E1-002`) in **Závisí na**, in *Mimo rozsah* and inline.
- Commit the story and the list with one English imperative line, per the code guide's
  [execution reference](../tally-code-guide/references/execution.md) — for example
  `Add user story E1-002 for manual subscription entry`. Stage only the files you wrote.
- Helpers for skimming the backlog: at most three, fast model, per the
  [delegation reference](../tally-code-guide/references/delegation.md). Writing the story is yours.
- Report where the story landed, the stories it links to, the commit, and open questions. Do not paste the
  story back.
