# Architecture

tally is a **modular monolith** at system level and uses **Clean Architecture** inside each module. One app,
one bundle, one process — split into modules by business capability, each with the same inner layers.

## System level: modules

```
src/
  app/                        Expo Router routes only — thin, compose module presentation
  modules/
    <module>/                 one business capability
      index.ts                the module's public API — the only file anything outside the module imports
      composition.ts          the module's wiring: builds adapters and use cases, exports its provider
      domain/                 entities, value objects, business rules
      application/            use cases and ports
      infrastructure/         adapters that implement ports: storage, network, native APIs, other modules
      presentation/           screens, components, view hooks, the module's strings
  shared/
    kernel/                   the shared kernel: pure value types several modules need (Money, CurrencyCode,
                              CalendarDate, Result). Nothing else.
  components/ hooks/ constants/   the shared UI kit (theme, themed primitives) that exists today
```

**Modules (provisional).** Derived from the epics; the list grows or merges as stories land. A new module needs
a reason that is a business capability, not a technical layer.

| Module | Capability | Epics |
|---|---|---|
| `subscriptions` | subscriptions, prices, billing cycles, categories, totals | E1 |
| `catalog` | catalogue of known services with icons and typical prices | E1 |
| `reminders` | renewal reminders and other notifications | E1, E9 |
| `auth` | sign-in, session, account deletion | E2 |
| `currency` | display currency, exchange rates, conversion | E3 |
| `imports` | bank statements, screenshots, e-mail receipts, recurring-payment detection | E5, E6, E7 |
| `widgets` | home-screen widgets | E10 |

Localization (E4) is cross-cutting: its setup lives in the app shell (`src/app/_layout.tsx`) and the shared
kernel holds at most locale-neutral types; each module owns its own strings. Open banking (E8) has no module
while it is out of scope.

Rules at this level:

- **A module exposes `index.ts` and nothing else.** It exports what other code may use: screens for routes,
  the module's provider, use-case hooks, and the DTO types they carry. It never exports infrastructure.
- **Other modules and the routes import only `@/modules/<name>`**, never a path inside it.
- **A module that needs another module's data** declares a port in its own `application/` and implements it in
  its own `infrastructure/` by calling the other module's public API. Domain and application never import
  another module. Presentation may embed a component another module exports from its `index.ts` (a catalogue
  picker inside the subscription form). Two modules may depend on each other this way; they never share
  storage or tables.
- **The shared kernel stays minimal.** `src/shared/kernel/` holds only pure, stable value types several modules
  genuinely share. It imports nothing from modules, React, React Native or Expo. A rule that belongs to one
  capability lives in that module. The shared UI kit (`components/`, `hooks/`, `constants/`) never imports a
  module either.

## Code level: Clean Architecture inside a module

```
presentation ───┐
                ├──► application ──► domain ──► shared kernel
infrastructure ─┘    (ports)  ▲
        └── implements ports ─┘
composition.ts — imports infrastructure + application, builds the use cases, provides them to presentation
```

| Layer | Contains | May import |
|---|---|---|
| `domain/` | entities, value objects, domain rules and errors — pure TypeScript | its own `domain/`, `@/shared/kernel` |
| `application/` | use cases (one per user intention: `addSubscription`, `scheduleRenewalReminders`) and ports (interfaces: `SubscriptionRepository`, `RateProvider`, `NotificationScheduler`, `Clock`) | its own `domain/` and `application/`, `@/shared/kernel` |
| `infrastructure/` | adapters implementing ports: `expo-sqlite`, `expo-secure-store`, `fetch` clients, `expo-notifications`, pickers, adapters over another module's `index.ts` | its own `application/` and `domain/`, the shared kernel, npm packages, other modules' `index.ts` |
| `presentation/` | screens, components, view hooks that call use cases and map results to view state, the module's strings | its own `application/`, `domain/` and the hooks in `composition.ts`, other modules' `index.ts` (embedded components), the shared kernel, the shared UI kit, React/React Native/Expo UI packages |

Dependencies point inward. `domain/` and `application/` contain no React, React Native, Expo or I/O, which is
what makes them unit-testable without a renderer. Presentation never touches an adapter — it calls a use case.

## Composition: where the wiring happens

- **Per module, `composition.ts`** is the module's composition root. It constructs the infrastructure adapters,
  passes them into the use cases, and exposes the use cases to presentation through a React context provider
  (`SubscriptionsProvider`) and typed hooks (`useAddSubscription()`). It is the only file outside
  `infrastructure/` that imports an adapter, and it never imports `presentation/`; presentation imports the
  hooks from it. Tests wrap presentation in the provider built from fakes instead of adapters.
- **App level, `src/app/_layout.tsx`** (the root layout) mounts the module providers once, in dependency order,
  and hands cross-module adapters the other module's public API.
- **Routes** in `src/app/` read params (`useLocalSearchParams`) and render a screen exported from a module's
  `index.ts`. No business logic, storage calls or wiring in a route.

## Folder and file rules

- No folder beyond this tree — no `utils/`, `helpers/`, `services/`, `common/` inside a module. Inside a layer,
  topic sub-folders are fine (`presentation/subscription-form/`).
- File names are kebab-case (`billing-cycle.ts`, `add-subscription-screen.tsx`); components are PascalCase
  exports; hooks start with `use`. Platform variants sit side by side: `name.tsx`, `name.web.tsx`.
- Imports use the `@/` alias outside the current folder.

## Enforcement

`.dependency-cruiser.cjs` (on branch `ci/github-actions-pipeline` until it merges) already forbids cycles,
imports of routes, hooks/constants depending on UI, app code importing tests or devDependencies, and
unresolvable imports. **The module and layer rules are added in the same change that creates the first module
under `src/modules/`** — they are written out, ready to paste, in the testing skill's
[architecture-rules.md](../../tally-testing/references/architecture-rules.md). Until that change the
[structure auditor](../agents/structure-auditor.md) checks the same rules by reading imports.
