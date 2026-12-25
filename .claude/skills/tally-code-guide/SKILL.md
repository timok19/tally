---
name: tally-code-guide
description: "Explains the TypeScript, Expo and React Native conventions for the tally subscription-manager app: repository layout, Expo Router routes, module boundaries and Clean Architecture layers, domain rules for money and dates, UI and accessibility, testing levels, and the verification gate. Use directly for questions about how tally code should be structured, named, or tested, and as supporting guidance when another skill implements, reviews, or tests tally code. Do not select it as the sole workflow for implementation, review, testing, or codebase investigation; use the matching task skill for that work."
---

# tally Code Guide

tally is a subscription manager: an Expo SDK 58 app (React Native 0.88, React 19.3, TypeScript 6, React
Compiler on) with file-based routing through Expo Router in `src/app/`. Code, identifiers and commit messages
are in English; the backlog and specifications are in Czech, because the product owner writes them in Czech.

This file is the shared contract and router. Read it completely, then load every reference relevant to the
task. Do not load unrelated references merely because they exist.

## Core invariants

- **The installed Expo SDK decides the API, not memory.** Read the `expo` major in `package.json` and check
  the versioned docs (`https://docs.expo.dev/versions/v58.0.0/`) or `https://docs.expo.dev/llms.txt` before
  writing code against an Expo, EAS or React Native API. See the
  [tally-expo-development](../tally-expo-development/SKILL.md) skill.
- **Dependencies are added with `npx expo install <package>`**, never `npm install`, so the version matches
  the SDK. Dev-only tools go in `devDependencies`; app code never imports one (enforced by dependency-cruiser).
- **`ios/` and `android/` are generated (CNG) and gitignored.** Native behavior is configured in `app.json`
  and config plugins; never create or hand-edit the native folders.
- **`src/app/` holds routes and nothing else.** Every file there is a screen or a `_layout.tsx`. Nothing
  outside `src/app/` imports a route; tests never live inside it. Route files stay thin and render a screen
  that a module exports from its `index.ts`.
- **Modular monolith, Clean Architecture inside each module.** Business code lives in
  `src/modules/<module>/` with `domain/` ← `application/` ← `infrastructure/` + `presentation/`, wired in the
  module's `composition.ts`. A module is reached only through its `index.ts`; domain and application import no
  React, Expo, I/O or other module. The shared kernel stays minimal. Dependency-cruiser enforces the module and
  layer rules from the first module on — see [architecture.md](references/architecture.md).
- **Money is never a float.** Amounts are integers in minor units together with an ISO 4217 currency code;
  conversion and formatting happen at the edge. See [domain.md](references/domain.md).
- **Sensitive financial data stays protected.** Tokens and secrets go to `expo-secure-store`, never to
  `EXPO_PUBLIC_*` variables, logs, or unencrypted storage. See
  [tally-sensitive-data](../tally-sensitive-data/SKILL.md).
- **Every user-visible string is localizable** and every interactive element is accessible (label, role,
  sufficient hit area). See [ui-and-accessibility.md](references/ui-and-accessibility.md).
- **The gate is lint, typecheck, unit, integration and architecture tests**, plus the Maestro flows when the
  change is visible in the running app. See [execution.md](references/execution.md).
- **No comments in backend code.** Server-side code carries no JSDoc, line or block comments unless the owner
  explicitly asks for one. See [code-style.md](references/code-style.md).
- **Product decisions are not made in code.** Anything a story and its technical analysis leave open — backend,
  exchange-rate source, sign-in provider details — is asked, never invented. The list of known open decisions
  is in [domain.md](references/domain.md).
- No workflow ever has more than three subagents running at once, and the coordinator deliberately picks each
  worker's model. See [delegation.md](references/delegation.md).

## Load the relevant references

| Task concerns | Read |
|---|---|
| Where things are; where stories, analyses and agent output live | [repo-map.md](references/repo-map.md) |
| Domain vocabulary, epics, money/date rules, known open decisions | [domain.md](references/domain.md) |
| Modules, layers, composition, folder layout, dependency-cruiser rules | [architecture.md](references/architecture.md) |
| TypeScript, React, React Compiler, naming, imports, comments | [code-style.md](references/code-style.md) |
| Screens, components, theming, accessibility, performance | [ui-and-accessibility.md](references/ui-and-accessibility.md) |
| Branches, dirty work, commits, the verification gate, reporting | [execution.md](references/execution.md) |
| Spawning subagents: how many at once, which model | [delegation.md](references/delegation.md) |
| Unit, integration, E2E and architecture tests | [tally-testing](../tally-testing/SKILL.md) |
| Briefing a worker for a role several workflows share | [agents/structure-auditor.md](agents/structure-auditor.md), [agents/code-locator.md](agents/code-locator.md) |

When a task spans several rows, read all of them. An implementation or review always reads
`execution.md` and the testing skill in addition to its layer reference, and `delegation.md` before spawning
any subagent.

## Skill family

| Scope | Skill |
|---|---|
| Write a user story into the backlog | [tally-user-story](../tally-user-story/SKILL.md) |
| Technical analysis of one story | [tally-tech-analysis](../tally-tech-analysis/SKILL.md) |
| Implement one story or one layer | [tally-implement-full](../tally-implement-full/SKILL.md) |
| Implement a list of stories, one worker each | [tally-implement-user-stories](../tally-implement-user-stories/SKILL.md) |
| Review code against story and guide | [tally-code-review](../tally-code-review/SKILL.md) |
| Explain current code, with file:line | [tally-explore-codebase](../tally-explore-codebase/SKILL.md) |
| Test conventions and writing tests | [tally-testing](../tally-testing/SKILL.md) |
| Choose E2E scenarios / write Maestro flows / QA a story on a device | [tally-qa-scenarios](../tally-qa-scenarios/SKILL.md), [tally-qa-tests](../tally-qa-tests/SKILL.md), [tally-qa-ac-check](../tally-qa-ac-check/SKILL.md) |
| Expo, CNG, config plugins, dev builds, EAS | [tally-expo-development](../tally-expo-development/SKILL.md) |
| CI pipeline and release builds | [tally-ci-and-release](../tally-ci-and-release/SKILL.md) |
| Secrets, tokens, bank and email data | [tally-sensitive-data](../tally-sensitive-data/SKILL.md) |
| Sign-in (email, Google, Apple) | [tally-auth](../tally-auth/SKILL.md) |
| Renewal reminders and notifications | [tally-notifications](../tally-notifications/SKILL.md) |
| Languages, formatting, display currency, exchange rates | [tally-i18n-and-currency](../tally-i18n-and-currency/SKILL.md) |
| Bank statements, screenshots, e-mail receipts, recurring-payment detection | [tally-payment-import](../tally-payment-import/SKILL.md) |
