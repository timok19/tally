---
name: tally-qa-tests
description: "Writes and verifies Maestro end-to-end flows in tally's .maestro/ folder from a scenario catalogue produced by tally-qa-scenarios (one file per epic in qa/scenarios/). Use when the user asks to implement, automate, or repair E2E, Maestro, UI, or regression tests for tally scenarios, a scenario ID such as E1-S03, or the flows for given stories. It builds and installs the app on a simulator or emulator, inspects the live screens, writes flows, runs them until they pass repeatably, and records coverage back in the scenario file. Do not use for choosing what to test, for Jest tests, or for production code changes."
---

# Maestro flows from scenarios

You implement scenarios from `qa/scenarios/<epic>.md` as Maestro flows. Follow the
[E2E reference](../tally-testing/references/e2e-maestro.md) of the testing skill for conventions.

## Inputs

- The scenario file and the IDs to implement (all `navrženo` ones if none named).
- Existing flows in `.maestro/` — reuse their setup sub-flows instead of duplicating.
- The screens the scenarios touch, to know texts and `testID`s.

## Workflow

### 1. Get a device with a current build

Boot a simulator or emulator and install a build containing the current code: `npx expo run:android` /
`npx expo run:ios` (development build), or build the release APK the way `.github/workflows/ci.yml` does
when the flow must match CI. If no device can be started, stop and report — flows written without being run
are not delivered as done.

### 2. Look before you write

Walk each scenario on the device. Use `maestro hierarchy` to read the real texts and `id`s on each screen.
When an element the flow needs has no stable `testID` and its text is ambiguous or localized, **do not change
production code** — list it in the report as a needed `testID` for the implementer.

### 3. Write the flows

- One file per scenario: `.maestro/<scenario-id-lower>-<slug>.yml`, first line after `appId` a comment with
  the scenario ID.
- `launchApp: { clearState: true }`, then create the preconditions through the UI or a deep link.
- Wait for outcomes (`extendedWaitUntil`, `assertVisible`), never sleep. Assert the scenario's
  **Očekávaný výsledek** exactly.
- Handle system dialogs explicitly per platform. No real credentials, ever — `${VAR}` only.
- Tag platform-specific flows in the flow header (`tags: [ios-only]`). CI runs `maestro test .maestro` on
  Android and on iOS without tag filters, so a platform-only flow fails on the other platform until the E2E
  script of that platform excludes the tag (`--exclude-tags ios-only`); report that change instead of making it
  in a QA task.

### 4. Run until you trust it

Run each new flow at least three times in a row from a cleared state, then the whole suite once
(`npm run test:e2e`). A flow that fails intermittently is not done: find the race (missing wait, animation,
system dialog) instead of adding retries. If the app itself misbehaves against the scenario, keep the failing
flow and report it as a product finding.

### 5. Record coverage

In the scenario file set `Stav: pokryto (.maestro/<file>.yml)` for each finished scenario, or
`Stav: blokováno — <reason>`.

### 6. Report

Flows added (path → scenario), runs and results per device, flaky behavior found, product findings, needed
`testID`s, and scenarios left blocked. Commit the flows and the updated scenario file with one English
imperative line (`Add Maestro flows for manual subscription entry`); do not push.
