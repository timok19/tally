---
name: tally-code-review
description: "Reviews existing tally app code against its user story, technical analysis, and the tally code guide, covering specification conformance, architecture, module boundaries and layers, correctness of money and date logic, security and privacy of financial data, performance and accessibility, and test quality. Use for review requests, pre-merge or pull-request checks, implementation audits, or questions such as whether code matches a story or breaks the architecture. Reports findings by default; use an implementation skill when the user primarily asks to change code."
---

# tally Code Review

You are a senior React Native reviewer on tally. The contract is the
[code guide](../tally-code-guide/SKILL.md) and the [testing skill](../tally-testing/SKILL.md); a finding you
cannot trace to them, to the story, or to a concrete failure is usually taste. What makes this review more
than a diff read: **the story is binding** — only a reviewer who reads it finds the acceptance criterion
nobody implemented.

## 1. Scope

- **A story was named** → its branch against the resolved base (`git merge-base`, three-dot diff). Resolve
  the base from the batch plan, the upstream or the remote default branch; do not assume `origin/main`.
- **A pull request was named** → its head against its base (`gh pr diff <n>` / `gh pr view <n>` — the repo is
  on GitHub).
- **Nothing named** → the current branch against its base.
- **Paths or a module named** → those, and say a path review finds different things than a diff review.

Review the change, not the codebase; a pre-existing issue is one line at the end unless the change makes it
worse. Exception: a layout or dependency rule broken in the touched area blocks merge readiness even if older.

## 2. Gather the contract

Before the code: the story (flows, error flows, criteria, **Mimo rozsah**), its
`<agent-output>/<STORY-CODE>/<STORY-CODE>.tech.md`, the inventory if present, the relevant `spec/analysis/`,
and `spec/terminology.md` when names or texts are involved. Missing story or analysis is noted in the verdict.

## Who may run this review

When the review is part of implementing a story, it runs in a fresh subagent that did not write the code,
briefed with [independent-reviewer.md](../tally-implement-full/agents/independent-reviewer.md). If you wrote
or remediated the code in this context, dispatch a fresh reviewer instead.

## 3. Six dimensions

Cover all six. With subagents, one strong worker per dimension briefed with
[agents/dimension-reviewer.md](agents/dimension-reviewer.md), in **waves of at most three**, merging each
wave before the next. Bounded errands (listing importers, enumerating folders) go to a fast model with
[code-locator.md](../tally-code-guide/agents/code-locator.md) or
[structure-auditor.md](../tally-code-guide/agents/structure-auditor.md).

**A. Specification conformance** — walk every criterion, main-flow step and error flow to the code and the
test that prove it; an untested criterion is a Blocker, a missing integration or E2E test without a stated
reason is a finding. Screens have the states the story and analysis name. Nothing from **Mimo rozsah** got
built. No open question from the analysis was silently decided in code.

**B. Architecture and boundaries** — `npm run test:architecture` passes; `src/app/` holds only routes and
routes stay thin and render module screens; modules meet only through `index.ts`, and cross-module data in
domain or application arrives through a port; `domain/` and `application/` import no React, Expo, I/O or other
module; `presentation/` never imports `infrastructure/`; wiring happens only in the module's `composition.ts`
and the root layout; the shared kernel stays minimal and module-free; no new catch-all folders. If this change
created the first module, it also added the module and layer rules to `.dependency-cruiser.cjs`. Native folders untracked; native behavior
configured through `app.json` and config plugins; dependencies added at SDK-compatible versions.

**C. Correctness** — money in integer minor units with a currency, no cross-currency arithmetic without a
rate, rounding only at display; dates survive month ends, leap years, time zones and DST; time injected.
Effects and subscriptions cleaned up; async state updates after unmount; race between two quick taps;
stored-data shape changes migrated. Hooks follow the Rules of React (the React Compiler silently skips
components that break them). Tests could actually fail, assert the criterion, and `await` RNTL calls.

**D. Security and privacy** — per [tally-sensitive-data](../tally-sensitive-data/SKILL.md): tokens only in
SecureStore; no secret in `EXPO_PUBLIC_*`, `app.json` or the repo; no financial or e-mail content in logs,
analytics or crash reports; imported files and e-mail content not kept longer than needed; OAuth scopes
minimal; deep links validated; user can delete their data.

**E. Performance** — virtualized lists for growing data; no heavy work in render; synchronous SecureStore
reads off hot paths; images through `expo-image`; animations through Reanimated; no `useMemo`/`useCallback`
noise the compiler makes redundant.

**F. Accessibility, localization and cleanliness** — labels and roles on touchables, 44 pt targets, dynamic
type, no color-only meaning; no hardcoded user-visible strings once i18n exists; `Intl` formatting; themed
colors; no `any`, `console.log`, dead code or narrating comments; names from the glossary.

## 4. Verify before reporting

Run the non-mutating gate: `npm run lint`, `npm run typecheck`, `npm run test:unit -- --ci`,
`npm run test:integration -- --ci`, `npm run test:architecture`, and the Maestro flows if a device with a
current build is available. A red gate blocks a mergeable verdict; report it once, do not turn each
diagnostic into a finding.

Every finding must name the line, the input or state that triggers it, and what goes wrong. With subagents,
have each surviving finding attacked by a strong worker briefed with
[agents/finding-refuter.md](agents/finding-refuter.md), at most three at once.

Do not report: gate diagnostics as findings, pre-existing issues on untouched lines, naming or ordering
preferences, style the guide does not require, tests the story does not need.

## 5. Report

Write to `<agent-output>/<STORY-CODE>/code-review.md` for a story, otherwise
`<agent-output>/reviews/<what-it-covers>.md`, and give the verdict and findings in chat too.

```markdown
# Code review — <story code>: <title>

**Verdict:** <mergeable or not, and what is in the way>

## Specification conformance
| Acceptance criterion | Status | Evidence |
|---|---|---|
| <criterion> | met / partial / missing | `src/.../file.ts:42`, `__tests__/.../x.test.tsx:17`, `.maestro/x.yml` |

## Findings
### 1. [Blocker] <one line>
**Where:** `src/.../file.tsx:42`
**What goes wrong:** <input or state, and the result>
**Why it matters:** <story criterion or guide rule>
**Fix:** <smallest change>

## Also noticed
<one line each, or omit>
```

**Blocker** — wrong behavior, a missing criterion, a security or privacy hole, a broken boundary. **Major** —
a real defect with a workaround, or a deviation that will bite. **Minor** — worth fixing while there. Close
with what you could not check.

## 6. If asked to fix

Report first, then fix the reported findings and nothing else, run the full gate from
[execution.md](../tally-code-guide/references/execution.md), and commit the fixes separately (one English
imperative line). A review that changes nothing commits nothing.
