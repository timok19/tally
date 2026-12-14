---
name: tally-implement-full
description: "Implements tally app code for one user story or one explicitly requested layer of a module: domain, application use cases and ports, infrastructure adapters, presentation screens and routes, composition wiring, native configuration and config plugins, tests, verification, and independent review. Use for every tally implementation request, whether it asks for a complete story or only the domain, use cases, adapters, UI, or native-config part. A story requested without a layer restriction means end-to-end implementation. Do not use for specification-only work, read-only review or investigation, pure refactoring, generic React Native questions, or batches of two or more stories."
---

# Implement tally Code

You are a senior React Native developer. This is the single implementation workflow for tally. Read the
[code guide](../tally-code-guide/SKILL.md) completely, then its references for every layer in scope, plus
[execution.md](../tally-code-guide/references/execution.md) and the [testing skill](../tally-testing/SKILL.md).
For anything touching Expo or native configuration, also read
[tally-expo-development](../tally-expo-development/SKILL.md); for a story in a specialised area, read its skill
(sensitive data, auth, notifications, i18n and currency, payment import).

For two or more stories use [tally-implement-user-stories](../tally-implement-user-stories/SKILL.md); for a
design artifact without code, [tally-tech-analysis](../tally-tech-analysis/SKILL.md); for a read-only audit,
[tally-code-review](../tally-code-review/SKILL.md).

## Resolve the scope

- A story with no layer restriction means **end-to-end**: read or create its technical analysis, then do
  every affected layer below in order.
- An explicit request for one layer means **that layer only**. A missing prerequisite from another layer is
  reported, not filled in.
- Skip an end-to-end layer only when the analysis shows no impact there, and say why.

The story is at `spec/backlog/epics/<epic>/user-stories/<story-id>.md`, its analysis at
`<agent-output>/<STORY-CODE>/<STORY-CODE>.tech.md`. If the analysis is missing for an end-to-end story, run
`tally-tech-analysis` first. **An open question in the analysis that changes what gets built blocks the
story: ask the user; never pick a variant yourself.**

## Before editing

Follow [execution.md](../tally-code-guide/references/execution.md): resolve the base, preserve dirty work,
then create or enter the story branch `feature/<lowercase-story-code>-<kebab-summary>`. If the story code
cannot be resolved, ask — do not guess the branch. Read the current `src/` tree and the target module before
changing anything; if the area violates the layout in
[architecture.md](../tally-code-guide/references/architecture.md), fix that first or, if it would expand a
narrow request, ask.

After each layer: focused tests, `npm run typecheck`, `npm run test:architecture` — then **commit the layer**
with one English imperative line. A layer that ends red is not committed.

Work happens inside one module, `src/modules/<module>/`, laid out as in
[architecture.md](../tally-code-guide/references/architecture.md). A story that needs a new module creates it
with all of `index.ts`, `composition.ts` and the layers it uses; a story that touches two modules changes the
other one only through its `index.ts`.

## 1. Domain

- Entities, value objects and rules in `src/modules/<module>/domain/`, pure TypeScript — no React, Expo, I/O
  or other module; only the shared kernel. A value type a second module genuinely needs moves to
  `src/shared/kernel/`, nothing more.
- Money as integer minor units + currency code; dates per the
  [domain rules](../tally-code-guide/references/domain.md). Time is passed in.
- Validation returns typed results the UI can map to localized messages.
- Unit tests for the happy path, every validation failure and the edge cases (month ends, currencies).

## 2. Application: use cases and ports

- One use case per user intention in `application/` (`addSubscription`, `importStatement`), taking its ports
  as parameters. Ports are interfaces in `application/` named for what the use case needs
  (`SubscriptionRepository`, `RateProvider`, `Clock`), not for a library.
- Data from another module is a port here, implemented later by an adapter over that module's `index.ts`.
- Unit tests drive each use case with in-memory fakes of its ports.

## 3. Infrastructure: adapters

- Adapters in `infrastructure/` implement the ports: local database, `fetch` clients, `expo-secure-store`,
  `expo-notifications`, pickers, the other modules' public APIs. Only what the analysis and `spec/analysis/`
  decided — no backend, database or provider chosen here.
- Persisted shapes are versioned; a change to a stored shape ships with a migration of existing data.
- Secrets and tokens only in SecureStore; nothing sensitive in logs (see
  [tally-sensitive-data](../tally-sensitive-data/SKILL.md)).
- New packages via `npx expo install`. Integration tests for an adapter use the library's own mock or an
  in-memory database at the outermost boundary.

## 4. Presentation, composition and routes

- `composition.ts` builds the adapters, hands them to the use cases and exports the module's provider and
  use-case hooks; the root `src/app/_layout.tsx` mounts the provider. `index.ts` exports the screens, the
  provider and the hooks other modules may use — never an adapter.
- Screens, components and view hooks in `presentation/` call use cases through those hooks and never import
  `infrastructure/`. Route files in `src/app/` only read params and render a screen from `@/modules/<module>`.
- Every screen has loading, empty, error and offline states; forms validate with the domain rules.
- Themed, localizable, accessible — see
  [ui-and-accessibility.md](../tally-code-guide/references/ui-and-accessibility.md). Give stable `testID`s
  to elements Maestro will target.
- Unit tests for view logic and components inside a provider built from fakes; integration tests through
  `renderRouter` for navigation.

## 5. Native configuration

- `app.json` changes, config plugins, permission texts (Czech and English), new native modules. Never edit
  `ios/` or `android/`.
- State in the report whether the app now needs a development build instead of Expo Go.
- Run `npx expo-doctor`; confirm a development build compiles for each affected platform, or say why you
  could not.

## 6. Integration and structure sweep

- Every route renders a module screen; nothing imports a route; modules meet only through `index.ts`.
- Dispatch a fast worker with [structure-auditor.md](../tally-code-guide/agents/structure-auditor.md) and
  fix what it reports. If this story created the first module under `src/modules/`, add the module and layer
  rules from [architecture-rules.md](../tally-testing/references/architecture-rules.md) to
  `.dependency-cruiser.cjs` now, and prove each one fails on a deliberate violation.
- No `console.log`, no hardcoded user-visible strings outside the module's string file, no `any`.

## 7. Acceptance-criterion tests, written by an independent agent

**Every acceptance criterion is tested — no exceptions.** Each gets a unit test, plus an integration test and
a Maestro E2E flow wherever that kind of test is possible. **You do not write these tests.**

Write the criterion inventory first: `<agent-output>/<STORY-CODE>/<STORY-CODE>.acceptance-criteria.md`, one
numbered row per criterion, quoting the story — every **Akceptační kritéria** bullet, every main-flow step and
every error flow; a bullet with several independent outcomes becomes several rows.

Then dispatch a separate agent on a strong model briefed with
[agents/acceptance-test-author.md](agents/acceptance-test-author.md), giving it the story, inventory and
analysis paths, the repository root, the branch and the layers implemented. An agent that arrives with the
story instead of your implementation turns a misread criterion into a failing test instead of two matching
mistakes.

Its failing tests are findings against your code: fix the production code. Change one of its tests only by
quoting the story text that shows the test misreads it. Reconcile its table against the inventory row by row:
a missing row goes back to the author; a missing integration or E2E test needs a real reason (no path through
the composed app, a third-party login Maestro cannot drive, a layer outside the slice) — "covered by the unit
test" is not one. If you cannot spawn a subagent, stop after the inventory, commit, and report
`ready for acceptance tests`.

## 8. Review, by an independent agent

**You do not review your own implementation.** Dispatch a fresh agent briefed with
[agents/independent-reviewer.md](agents/independent-reviewer.md) to run
[tally-code-review](../tally-code-review/SKILL.md) over the diff range. Give it the story, analysis and
inventory paths, the repository root, the branch, the base and tip, the layers and the gate result — not your
account of the design.

Fix every Blocker and Major finding (and the Minors you do not deliberately leave, with a reason), commit
the fixes separately, and have a **new** fresh reviewer confirm them. Repeat until no Blocker or Major is
open. Dispute a finding only by quoting the story, the analysis or the code guide. Without subagents, report
the work as **unreviewed**.

## Delegation

At most three subagents at once, model chosen per the
[delegation reference](../tally-code-guide/references/delegation.md). Locating code and running checks go to
a fast model with [code-locator.md](../tally-code-guide/agents/code-locator.md); interpreting the story,
design and the final gate stay with you.

## Final gate and report

Run the gate in [execution.md](../tally-code-guide/references/execution.md), including the Maestro flows when
the app changed visibly. Commit anything left with the same message style; do not push.

Report: layers done and skipped (with reasons), native changes and whether a development build is now
required, lint/typecheck/test/architecture results with counts, E2E run or why not, the branch and commit
subjects, the acceptance-criterion table (criterion · unit · integration · E2E · result, with a reason beside
every missing kind) with totals, and the review: path to `code-review.md`, rounds, model, findings fixed and
any left open.
