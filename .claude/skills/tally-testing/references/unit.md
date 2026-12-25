# Unit tests

**Where:** `__tests__/unit/`, mirroring the source path (`src/modules/subscriptions/domain/billing-cycle.ts` →
`__tests__/unit/modules/subscriptions/domain/billing-cycle.test.ts`). Domain rules and use cases (with
in-memory fakes of their ports) are the bulk of unit tests; they need no renderer. A unit test imports the file
under test directly (`@/modules/subscriptions/domain/billing-cycle`), not through the module's `index.ts` —
the architecture rules exempt `__tests__/` for exactly this. File names end in `.test.ts` or `.test.tsx`; that
is what the `unit` project's `testMatch` picks up.

**What belongs here:**

- `domain/` functions — the bulk of unit tests. Pure input → output; no rendering. One `it` per rule and per
  validation failure; `it.each` for tables of cases (currencies, month ends).
- Hooks, through `renderHook` (async):

  ```tsx
  const { result } = await renderHook(() => useTheme());
  expect(result.current).toBe(Colors.light);
  ```

- A single component's rendering and interaction, through `render` + `screen`:

  ```tsx
  await render(<HintRow title="Fresh start" hint="npm run reset-project" />);
  expect(screen.getByText('Fresh start')).toBeOnTheScreen();
  ```

**Mocking.** `jest.mock('@/hooks/use-color-scheme', () => ({ useColorScheme: jest.fn() }))` plus
`jest.mocked(...)` for typed control, as `__tests__/unit/use-theme.test.ts` does. Mock a native module
(`expo-secure-store`, `expo-notifications`) at its import with an in-memory fake when the unit under test
calls it; prefer passing a dependency in over mocking a module.

**Time.** `jest.useFakeTimers({ now: new Date('2027-01-31T09:00:00Z') })` and restore with
`jest.useRealTimers()` in `afterEach`, or pass `now` into the function.

**Focused run:** `npx jest --selectProjects unit __tests__/unit/modules/subscriptions`.
