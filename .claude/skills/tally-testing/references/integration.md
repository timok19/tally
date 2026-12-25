# Integration tests

**Where:** `__tests__/integration/`, files `*.test.ts(x)`. Same Jest config as unit, separate project, so it
can be run and reported on its own.

**What belongs here:** behavior that only exists when parts are wired together:

- A screen inside the real router: routing, params, deep links, redirects after sign-in, back navigation.
- A module wired through its real `composition.ts` — presentation → use case → adapter — with only the
  outermost boundary faked (an in-memory database, a fake `fetch`, an in-memory SecureStore).
- An adapter in `infrastructure/` against the library's mock, proving it honours its port.
- Cross-module flows through public `index.ts` surfaces.

## Router tests

`expo-router/testing-library` (requires RNTL 14+). Await `renderRouter` and every `testRouter` call:

```tsx
import { Slot } from 'expo-router';
import { renderRouter, screen, testRouter } from 'expo-router/testing-library';

await renderRouter({ appDir: 'src/app', overrides: { _layout: () => <Slot /> } }, { initialUrl: '/' });
expect(await screen.findByText('Welcome to Expo')).toBeOnTheScreen();
await testRouter.push('/explore');
expect(screen).toHavePathname('/explore');
```

- `appDir: 'src/app'` renders the real route files; `overrides` replaces individual routes — the existing
  test swaps the native-tabs `_layout` for `<Slot />`, because native tabs do not render under Jest.
- An inline mock (`renderRouter({ index: () => <Home />, 'details/[id]': () => <Details /> })`) is better
  when the test is about navigation logic rather than the real screens.
- `initialUrl` simulates a deep link.
- Matchers: `toHavePathname`, `toHavePathnameWithParams`, `toHaveSegments`, `toHaveSearchParams`,
  `toHaveRouterState`. `testRouter`: `navigate`, `push`, `replace`, `back`, `setParams`, `dismissAll`
  (async), `canGoBack` (sync).

## Fakes

Put reusable fakes in `__tests__/support/` (for example `in-memory-secure-store.ts`), named for what they
fake. A fake implements the same exported functions as the real adapter, so the test exercises the real
callers.

**Focused run:** `npx jest --selectProjects integration __tests__/integration/navigation.test.tsx`.
