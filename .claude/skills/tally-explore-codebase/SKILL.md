---
name: tally-explore-codebase
description: "Investigates how existing tally app code under src/, __tests__/, .maestro/ or the CI workflow actually works or where it lives, then answers in two or three sentences with file:line pointers. Use for questions such as where a screen or route is defined, which module owns behavior, whether the app already does something, or how a test or CI step works today. Read-only and descriptive: do not use to change code or to answer how code ought to be structured; conventions belong to tally-code-guide."
---

# Explore the tally Codebase

Answer the user's question about how tally actually works, or where something lives, by reading the code —
then say what you found in **two or three short sentences** with `path/file.tsx:42` pointers.

Use the [code guide](../tally-code-guide/SKILL.md) and its
[repo-map](../tally-code-guide/references/repo-map.md) as your map: routes are in `src/app/`, business
modules in `src/modules/<module>/` once they exist, shared UI in `src/components/`, tests in `__tests__/`, E2E flows
in `.maestro/`, the pipeline in `.github/workflows/ci.yml`. The map is a snapshot — confirm a path before
citing it. Skip `node_modules/`, `ios/`, `android/` and `.expo/`.

## The answer format is the point

Someone asking "where is the tab bar defined?" is orienting; they will read the code themselves. Answer the
question asked — no tour of the architecture, no assessment, no offer to go deeper.

**Example**
Question: *where do the tabs come from?*
> `src/app/_layout.tsx` renders `AppTabs` from `src/components/app-tabs.tsx`, which declares the Home and
> Explore tabs; the web build uses `src/components/app-tabs.web.tsx` instead.

**Example**
Question: *do the integration tests mock Reanimated?*
> Yes — `jest.config.js` maps `react-native-reanimated/mock` to `__tests__/support/reanimated-mock.js`,
> because `expo-router/testing-library` installs its own Reanimated mock that resolves to `{}` in this SDK.

Expand only when the user explicitly asks ("walk me through it", "explain in detail"). A follow-up question
is another short question, answered short.

## Getting it right

- **Read before answering.** An answer from inference looks the same as a real one. If the code does not say,
  say that.
- **Cite what you opened**, with line numbers.
- **Distinguish "how it works" from "the rule".** When code and guide disagree, that is one extra sentence —
  usually a finding.
- **Say when something does not exist.** "Nothing schedules notifications yet" is a complete answer.
- **Change nothing.** No edits, installs, builds or commits. If you fan out a search, at most three helpers
  at once on a fast model, briefed with
  [code-locator.md](../tally-code-guide/agents/code-locator.md).
