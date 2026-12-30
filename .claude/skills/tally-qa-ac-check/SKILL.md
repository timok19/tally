---
name: tally-qa-ac-check
description: "Runs a QA acceptance check of one tally user story against the app running on a simulator or emulator: three independent subagents each verify every acceptance criterion through the real UI with Maestro, the orchestrator compares their results, a further subagent investigates every discrepancy, and only then a PASS/FAIL table is reported. Use when the user asks to test, QA, or acceptance-check a tally story, for example 'QA E1-002' or 'check the ACs of E9-001 on the device'. Uses dedicated QA devices and never wipes the user's own device data. Read-only toward the product: not for fixing code, writing automated tests, or code review."
compatibility: Requires subagent delegation, Xcode simulators or Android emulators, and the Maestro CLI.
---

# QA Acceptance-Criteria Check of a tally Story

You orchestrate. The goal: walk **every acceptance criterion** of one story, verify it against the
**running** app, and report a table. You do not verify on the first pass yourself: three independent
checkers do the whole check, you compare, an investigator resolves every disagreement, and you report only
when every row checks out. One pass reports whatever it happened to see; three passes that cannot see each
other turn accidents into visible disagreements instead of a confident wrong `PASS`.

Read the [delegation reference](../tally-code-guide/references/delegation.md) first — never more than three
subagents at once. Without subagents, say so and stop. Evidence is **text** — what the screen hierarchy,
the app or a log showed — not screenshots.

## Protect the user's data — this outranks completing the check

- Checks run only on **dedicated QA devices** you create for this run (for example
  `xcrun simctl create tally-qa-1 …` or an AVD named `tally-qa-1`), one per checker. Never on a physical
  device and never on the user's development simulator or emulator, unless the user explicitly says so.
- `clearState`, uninstalling the app, or erasing a device is allowed only on those QA devices.
- No real accounts, cards, bank statements or mailboxes. Sign-in criteria use test accounts the user
  provides; without them the criterion is `NOT TESTED`.
- Never commit, print or log credentials.

## 1. Prepare

1. **Story** — resolve exactly one story file; ask if the code is ambiguous.
2. **Criterion list** — one row per independently checkable outcome, IDs `E1-002-AC-01`, `-02`, …, quoting
   the story: every **Akceptační kritéria** bullet, every main-flow step, every error flow. Save as
   `<agent-output>/<STORY-CODE>/<STORY-CODE>.qa-criteria.md`. Do not write how to verify them — that is each
   checker's independent work.
3. **Build** — one build of the story's branch, installed on each QA device: a development build
   (`npx expo run:ios|android --device <name>`) or the release APK as CI builds it. If no build can be
   produced, the check is `BLOCKED`.
4. **Consent** — if a criterion obviously needs something from the protected list (a real account, the
   user's device), ask now, once, and pass the answer to all checkers.

## 2. Three independent checks

Dispatch three subagents on a strong model, each briefed with [agents/ac-checker.md](agents/ac-checker.md),
each verifying the **whole** list. Give each the same parameters and nothing else: story code and path,
criterion-list path, repository root, **its own QA device**, a scratch folder for ad-hoc Maestro flows
outside the repository, and the user's answers. Never show one checker another's results or your
expectation. Checkers on separate devices may run concurrently; if they must share one, run them one after
another.

## 3. Compare

Yourself, not delegated. Build `<STORY-CODE>.qa-comparison.md` with one row per ID and the three verdicts and
evidence side by side. A row **checks out** only when the verdicts are identical, the evidence is a real,
repeatable observation of the running app (not "works as expected", not source code), and the three
observations are compatible. Everything else is a discrepancy — including skipped IDs, unanimous `NOT TESTED`
with different reasons, and signs of interference. Never settle by majority.

## 4. Investigate every discrepancy

Dispatch a fresh strong subagent per discrepancy (related ones may share one) briefed with
[agents/discrepancy-investigator.md](agents/discrepancy-investigator.md), with the criterion, the conflicting
verdicts with steps and evidence, and its own QA device. Accept its answer only if it rests on a repeatable
observation and explains every report. Ambiguous story text → `NOT TESTED` with both readings quoted.
Behavior that passes only sometimes → `FAIL` with frequency.

**Report only when every row checks out or is resolved.**

## Result states

| State | When |
|---|---|
| `PASS` | Verified; behavior matches |
| `FAIL` | Verified; behavior does not match |
| `NOT IMPLEMENTED` | Missing from the build |
| `NOT TESTED` | Needs a real account, consent, hardware or a platform not available, or the criterion is ambiguous — after preparation was attempted |
| `BLOCKED` | No build or no device |

## 5. Report

```markdown
## QA report: E1-002
**Build:** <branch, commit, dev build / release APK> · **Devices:** <QA devices, OS versions>
**Method:** 3 independent checks, <n> discrepancies investigated

| ID | Acceptance criterion | Result | Platform | Evidence (text) | Agreement |
|----|----------------------|--------|----------|-----------------|-----------|
| E1-002-AC-01 | … | PASS | Android, iOS | … | 3/3 |

### Discrepancies and how they were resolved
### Summary
<counts per state, failures that matter most, decisions the user must make>
```

State which models ran the checkers and investigators, and delete the QA devices you created unless the user
wants them kept. Do not fix the product, and do not treat a mockup or the source as evidence of behavior.
