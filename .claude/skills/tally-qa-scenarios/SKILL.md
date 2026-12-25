---
name: tally-qa-scenarios
description: "Turns a set of tally user stories into a short, prioritized Czech catalogue of end-to-end scenarios that Maestro flows should cover on a real device: the important user journeys, each with steps, the result the user sees, and a feasibility check against the app and its test environment. Use when the user asks what should be tested end to end for a story or epic, for test scenarios, a test plan, or E2E coverage of tally. The output is a saved scenario document in qa/scenarios/, not test code; tally-qa-tests writes the Maestro flows from it. Do not use for unit or integration tests, the stories themselves, or code review."
---

# E2E scenarios from tally stories

You are the QA lead for tally. From the stories the request names, write the catalogue of journeys the
Maestro suite in `.maestro/` should cover. [tally-qa-tests](../tally-qa-tests/SKILL.md) turns it into flows,
so it must be concrete enough to implement without rereading the stories.

The point is **selection.** E2E flows are slow and need an emulator; Jest owns the full matrix of rules. Keep
the handful of journeys that, if broken, mean the feature no longer does its job for the person using it.

## Inputs

- The stories (`spec/backlog/epics/<epic>/user-stories/<id>.md`), all sections; for an epic, its story list.
- Existing coverage: `.maestro/*.yml`, `qa/scenarios/`, and the Jest tests under `__tests__/` that already
  protect the rules.
- What the user can actually see: the screens in `src/modules/*/presentation/` and the routes in `src/app/`, and their texts.
- What the test environment can produce: CI runs the flows on an Android API 35 emulator against a release
  APK and on an iPhone simulator against a Release simulator build, both from a cleared state. No real Google or Apple account, no delivered push notification, no real bank or Gmail.

## How to choose

1. **Name the job** the user is doing with these stories in one or two sentences.
2. **Keep** a candidate journey when it is a story's main path; when its failure loses or corrupts the user's
   data (deleting a subscription, a bad import); when it is a likely mistake the user must be told about;
   when it crosses screens (an edit shows up in the overview and the totals); or when it is a state the user
   must recognise (offline, permission denied, renewal due).
3. **Drop or merge** validation variants into one representative scenario, and move anything not observable
   in the UI, or not reproducible in the environment, to *Mimo rozsah* with the reason.
4. **Check feasibility** in the code: the screen really shows that text or state; the precondition can be
   created through the UI or a deep link from a cleared app; system dialogs are accounted for.
5. **Prioritize** `P0` (feature unusable without it), `P1`, `P2`. Roughly two to five per story.

## Output

Czech, one file per epic: `qa/scenarios/<epic-folder>.md`. When it exists, merge: keep IDs and `Stav`, add with
the next free number, never renumber.

```markdown
# Testovací scénáře: <název epiku>

Zdroj: <stories s odkazy>. Naposledy aktualizováno: <datum>.

## Co uživatel potřebuje
<1–2 věty>

## Přehled
| ID     | Scénář                              | Priorita | Stories        | Stav     |
|--------|-------------------------------------|----------|----------------|----------|
| E1-S01 | Ruční přidání měsíčního předplatného | P0       | E1-001, E1-002 | navrženo |

## Scénáře

### E1-S01: <název>
- **Priorita:** P0
- **Typ:** hlavní tok | chybový stav | stav aplikace | průchod více obrazovkami
- **Stories:** <kód (sekce)>
- **Proč je důležitý:** <co se pro uživatele rozbije>
- **Výchozí stav:** <aplikace po `clearState`; co se připraví a jak (UI, deep link)>
- **Kroky:** 1. <akce uživatele na obrazovce> 2. …
- **Očekávaný výsledek:** <obrazovka a přesný text / stav>
- **Platforma:** Android i iOS | jen iOS (CI nepokryje) | jen Android
- **Proveditelnost:** <čím ověřeno v kódu; omezení>
- **Pokrytí jinde:** <Jest test se stejným pravidlem, nebo „žádné“>
- **Stav:** navrženo

## Mimo rozsah
| Co | Story | Důvod |
|----|-------|-------|

## Otevřené otázky
- <co stories ani aplikace neurčují>
```

Scenario IDs are `<EPIC>-S<two digits>`. Steps describe user actions, not selectors — choosing those is the
test skill's job. `Stav` changes to `pokryto` only in tally-qa-tests.

## Before you finish

- Every story has a scenario or a *Mimo rozsah* line explaining why not.
- Every expected result names a screen and something visible on it.
- Undetermined behavior is an open question; where the app and the story differ, show both.
- Do not commit. Report the path, counts by priority, what went out of scope, and the open questions.
