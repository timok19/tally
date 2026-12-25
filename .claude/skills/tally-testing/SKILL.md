---
name: tally-testing
description: "Defines and applies tally's four test levels: Jest unit tests, Jest integration tests with React Native Testing Library and expo-router/testing-library, Maestro end-to-end flows, and dependency-cruiser architecture rules, including the known setup gotchas of this Expo SDK. Use when writing, fixing, or choosing tests for tally code, when a Jest, Maestro or depcruise run fails, or when deciding which level should prove a behavior. Do not use for picking E2E scenarios from stories (tally-qa-scenarios) or for QA-checking a running app (tally-qa-ac-check)."
---

# Testing tally

Four levels, each in its own place and each run by its own npm script and CI job:

| Level | Lives in | Run | Proves |
|---|---|---|---|
| Unit | `__tests__/unit/**/*.test.ts(x)` | `npm run test:unit` | A rule in isolation: a calculation, a validation, a hook, one component |
| Integration | `__tests__/integration/**/*.test.ts(x)` | `npm run test:integration` | Pieces wired together: a screen inside the real router, storage adapters with their callers, navigation |
| E2E | `.maestro/*.yml` | `npm run test:e2e` | The installed app on a simulator/emulator, through the real UI |
| Architecture | `.dependency-cruiser.cjs` | `npm run test:architecture` | Module boundaries, Clean Architecture layer direction, import rules between folders and packages |

Read the reference for the level you are working on:

- [references/unit.md](references/unit.md)
- [references/integration.md](references/integration.md)
- [references/e2e-maestro.md](references/e2e-maestro.md)
- [references/architecture-rules.md](references/architecture-rules.md)

## Rules for every level

- **Shared conventions.** Jest 30 with the `jest-expo` preset, React Native Testing Library 14, plain
  `expect` with the RNTL matchers (`toBeOnTheScreen`, …). `describe` names the unit; `it` states the behavior
  in a sentence ("returns the light palette when the scheme is null").
- **RNTL 14 is async.** `render`, `renderHook`, `renderRouter`, `fireEvent` and `testRouter.*` return
  promises — `await` them. A missing `await` makes assertions run against an unrendered tree.
- **Query like a user.** Prefer `getByRole`, `getByText`, `getByLabelText`; `getByTestId` only where nothing
  user-visible identifies the element. `findBy…` for anything that appears asynchronously.
- **Deterministic.** Inject time (`jest.useFakeTimers({ now })` or a clock parameter); no real network; no
  dependence on test order. Money and date tests include the edge cases from the
  [domain rules](../tally-code-guide/references/domain.md): month ends, leap years, zero-decimal currencies.
- **Tests never live in `src/app/`** — Expo Router would treat them as routes. They live under `__tests__/`
  (and dependency-cruiser forbids `src/` importing them).
- **Mocks at the boundary.** Mock native modules and network, not the code under test. Keep shared mocks in
  `__tests__/support/`.
- **Never green by subtraction.** No `.skip`, `.only`, deleted assertions or loosened expectations to pass.

## Known gotchas in this setup

- **TypeScript 6 defaults `types` to `[]`.** `tsconfig.json` lists `"types": ["jest", "expo/types"]`; without
  `jest` there, `tsc --noEmit` fails on `describe`/`expect` in tests.
- **Do not spread the jest-expo preset's `moduleNameMapper`.** Jest reorders the keys and the wrong pattern
  wins. `jest.config.js` declares its own mapper: `\.css$` → `__tests__/support/style-stub.js`, then the
  Reanimated mock, then the `@/assets/*` and `@/*` aliases.
- **Reanimated mock.** `expo-router/testing-library` installs its own Reanimated mock, which falls back to `{}`
  with this SDK combination, so `react-native-reanimated/mock` is mapped to the small hand mock
  `__tests__/support/reanimated-mock.js`. When a component uses a Reanimated export the mock lacks, add that
  export to the hand mock — do not remove the mapping.
- **jest-expo 58 requires Jest 30.** Upgrade `jest`, `@types/jest` and `jest-expo` together
  (`npx expo install`).
- **`expo-router/testing-library` requires RNTL 14+.**
