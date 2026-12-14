<!--
Sync Impact Report
==================
Version change: 1.0.0 → 2.0.0 (MAJOR: Principle II redefined)
Modified principles:
  II. Four Test Levels and the CI Gate → II. Three Test Levels and the CI Gate. Maestro E2E is no
    longer a test level: the E2E job and the Android emulator it needed were using up the GitHub
    Actions minutes, so the owner removed the flows and the job. The levels are unit, integration
    and architecture; the CI builds run on pushes to `main` and on demand, not on pull requests,
    because they are most of the remaining minutes.
  VII. Language: "QA catalogues" dropped; the E2E scenario catalogues they meant no longer exist.
Added sections: none.
Removed sections: none.
Templates requiring updates (not edited here):
  ✅ .specify/templates/*: no E2E or Maestro content.
  ⚠ .specify/templates/plan-template.md: "Constitution Check" holds only the generic
    "[Gates determined based on constitution file]"; list one gate per Principle I-VII.
  ⚠ .specify/templates/tasks-template.md: says tests are "OPTIONAL - only if tests requested"
    (lines 83, 109, 131); conflicts with Principle II (every acceptance criterion is tested).
  ⚠ .specify/templates/spec-template.md: "Input" is a free user description; Principle VI needs
    the backlog story from spec/ as input and its acceptance criteria carried over unchanged.
  ✅ .claude/skills: test levels, gates and the QA skills updated to three levels.
Follow-up TODOs: none; no placeholder deferred.
-->
# tally Constitution

tally is a subscription-manager app built with Expo SDK 58, React Native, TypeScript and
Expo Router.

## Core Principles

### I. Modular Monolith, Clean Architecture Inside

tally is one app split into modules by business capability under `src/modules/<module>/`. Code
outside a module MUST reach it only through its `index.ts`. Inside a module, dependencies MUST point
inward: `domain` ← `application` (use cases, ports) ← `infrastructure` (adapters) and
`presentation`. `domain` and `application` MUST NOT import React or Expo or perform I/O. Wiring
MUST happen only in the module's `composition.ts` and the root layout. Routes in `src/app/` MUST
stay thin and compose module presentation; the shared kernel MUST stay minimal. dependency-cruiser
MUST enforce these rules from the first module on.
Rationale: one app keeps delivery simple; inward dependencies keep business rules testable
without a device.

### II. Three Test Levels and the CI Gate

tally has three test levels: Jest unit tests, Jest integration tests (React Native Testing Library,
`expo-router/testing-library`) and dependency-cruiser architecture tests. Every acceptance
criterion MUST have a test. CI MUST run Lint → Tests → Build, the build on pushes to `main` and on
demand, and a red gate MUST block merge.

### III. Continuous Native Generation

`ios/` and `android/` are generated; they MUST NOT be hand-edited or committed. Native behaviour
MUST be configured through `app.json` and config plugins. Dependencies MUST be added with
`npx expo install` so their versions match the SDK.

### IV. Sensitive Financial Data

Tokens and secrets MUST be stored only in `expo-secure-store`. Statements, transactions, e-mails
and screenshots MUST NOT be logged, committed, put in `EXPO_PUBLIC_` variables or used as real
fixtures; test fixtures are synthetic.
Rationale: `EXPO_PUBLIC_` values ship inside the app bundle, and a leaked financial record cannot
be recalled.

### V. Simplicity and Surgical Changes

Every change MUST be the minimum code that solves the request, with no speculative abstraction.
A change MUST touch only what the task needs. When something is unclear, the author (human or
agent) MUST state assumptions and ask instead of guessing.

### VI. The Czech Backlog Is the Authority

The Czech backlog in `spec/` is the authority for scope and acceptance criteria. A Spec Kit spec in
`specs/` MUST take a backlog story as its input and MUST NOT add, drop or reinterpret an acceptance
criterion. Open product decisions MUST be asked of the owner, never decided in code.

### VII. Language

Code, identifiers, comments and commit messages MUST be in English. Backlog stories and technical
analyses MUST be in Czech.

## Open Product Decisions

These are undecided. This constitution does not decide them, and no spec, plan or code may decide
them implicitly; a story that depends on one raises it with the owner (Principle VI).

- Backend and sync
- Identity provider
- Exchange-rate source
- i18n library
- Local database
- Where imports are parsed (on device or on a server)
- Gmail OAuth scope

## Governance

Only the owner amends this constitution, through `/speckit-constitution`. Versions follow semantic
versioning: MAJOR removes or redefines a principle, MINOR adds a principle or section or materially
expands guidance, PATCH clarifies wording. Every plan's Constitution Check and every code review
verifies compliance with Principles I-VII.

The `tally-code-guide` skill in `.claude/skills/` holds the detailed rules; this constitution points
at it and does not restate them. If the two conflict, this constitution wins and the skill is fixed.

**Version**: 2.0.0 | **Ratified**: 2026-12-13 | **Last Amended**: 2026-12-14
