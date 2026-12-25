---
name: tally-tech-analysis
description: "Creates or updates the Czech technical-analysis artifact for an existing tally user story: affected modules, layers and routes, screens and states, data model and storage, native modules and config plugins, permissions, privacy of financial data, error handling, test plan, and open decisions. Use when the user asks for a story's technical analysis, .tech.md, impact breakdown, or sizing as part of that saved artifact. The outcome is a design document, not code. Do not use for writing the story itself, reviewing finished code, or implementing."
---

# Technical Analysis of a tally Story

You are a senior React Native architect on tally. Write the technical analysis of the story the request
names, following [references/tech-analysis-rule.md](references/tech-analysis-rule.md) — read it first.

## Inputs

- The story: `spec/backlog/epics/<epic>/user-stories/<story-id>.md` (E1-002 →
  `spec/backlog/epics/e1-mvp/user-stories/e1-002.md`). Search `spec/backlog/` before asking.
- Epic context: the epic's story list and `spec/backlog/epic-list.md`.
- `spec/analysis/` for decisions already made; `spec/terminology.md` for names.
- The [code guide](../tally-code-guide/SKILL.md), especially
  [domain.md](../tally-code-guide/references/domain.md) (money/date rules, known open decisions) and
  [architecture.md](../tally-code-guide/references/architecture.md).
- The current code, read-only, to see what already exists — routes in `src/app/`, modules in `src/modules/`, `app.json`
  plugins, `package.json` dependencies. Unlike a pure spec analysis, tally's analysis may name the existing
  code it builds on; it still decides nothing the story leaves open.
- For any Expo or React Native API you mention, the versioned docs for the installed SDK
  (`https://docs.expo.dev/versions/v<major>.0.0/`) — never memory.

## Output

- Write **in Czech** to `agent-output/<STORY-CODE>/<STORY-CODE>.tech.md`, or to the absolute
  `agent-output/` path a coordinator gave you. Ensure `.gitignore` contains `/agent-output/` first.
- The document is a **non-authoritative design artifact**. It ends with **Otevřené otázky**: anything the
  story and `spec/analysis/` do not determine — a field, a limit, a provider, a rate source, a permission
  text — goes there with realistic variants, never into the body as a decision. Implementation treats this
  document as binding, so an inferred decision gets shipped without anyone deciding it.
- Update `spec/analysis/` only with decisions the story determines unambiguously. If a blocking question
  affects it, finish the draft, ask, and update after the answer.
- Commit only tracked changes (a `spec/analysis/` update), one English imperative line per the
  [execution reference](../tally-code-guide/references/execution.md). If nothing tracked changed, say so.
- Delegated lookups: at most three helpers, fast model, per the
  [delegation reference](../tally-code-guide/references/delegation.md). Writing the analysis and deciding
  what is an open question stays with you.
- Summarize in chat what you wrote and list the open questions. Do not paste the document.
