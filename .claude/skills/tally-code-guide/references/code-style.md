# TypeScript and React style

- **Strict TypeScript.** `strict: true` is on; do not weaken it, do not add `any`, and do not silence an error
  with `@ts-ignore`/`@ts-expect-error` without a one-line reason. Prefer discriminated unions for states
  (`{ status: 'loading' } | { status: 'error'; error } | { status: 'ready'; data }`) over flags.
- **TypeScript 6 defaults `types` to `[]`.** `tsconfig.json` therefore lists `"types": ["jest", "expo/types"]`
  explicitly. A new global type package (for example a test library's matchers) has to be added there too,
  or its globals are missing for `tsc --noEmit`.
- **Typed routes.** `experiments.typedRoutes` is on; use `Href`-typed paths with `Link` and `router`, imported
  from `expo-router`, instead of building route strings by hand.
- **React Compiler is on** (`experiments.reactCompiler`). Do not add `useMemo`, `useCallback` or `React.memo`
  for performance by reflex — the compiler memoizes. Keep components and hooks pure and follow the Rules of
  React; the compiler skips code that breaks them, and the lint config reports many violations.
- **Function components and hooks only.** No class components.
- **Side effects at the edges.** `domain/` functions take inputs and return values; use cases in
  `application/` reach time, storage, network and randomness only through ports (`Clock`, repositories), which
  `infrastructure/` implements.
- **Errors.** Use cases return or throw typed errors; adapters translate library and network failures into
  them; `presentation/` maps them to localized messages. Never show
  raw error text or stack traces to the user.
- **Logging.** No `console.log` left in committed code. Never log tokens, e-mail content, statement rows,
  amounts tied to a person, or anything [tally-sensitive-data](../../tally-sensitive-data/SKILL.md) lists.
- **Comments.** Write code that reads without them. A comment states a constraint or a non-obvious reason,
  never narrates the code.
- **No comments in backend code.** Server-side code — any backend service or API that runs outside the app,
  such as a Node.js service for statement import and recurring-payment detection — carries no comments at all:
  no JSDoc/TSDoc (`/** … */`), no `//` line comments, no block comments. Names, types and small functions carry
  the meaning. Add a comment there only when the owner explicitly asks for it, and never strip comments that
  are already in the tree.
- **Formatting.** ESLint (`eslint-config-expo`) is the only configured checker; match the surrounding code
  (2 spaces, single quotes, semicolons, trailing commas, as the existing files do). If the owner adds a
  formatter, it becomes the authority.
