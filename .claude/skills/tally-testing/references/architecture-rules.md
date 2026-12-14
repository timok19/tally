# Architecture tests with dependency-cruiser

`npm run test:architecture` runs `depcruise src __tests__ --config .dependency-cruiser.cjs`. Every rule in
`forbidden` has `severity: 'error'`, so any violation fails the `architecture-tests` CI job.

## Reading a failure

Each violation names the rule, the importing file and the imported file. Fix the import, not the rule: move the
code to the layer it belongs in, or go through the right public surface. Change a rule only when the
architecture itself changes, in the same commit as the code, with the rule's `comment` saying why.

## Module and layer rules — add with the first module

The architecture in the code guide's [architecture reference](../../tally-code-guide/references/architecture.md)
is decided; these rules enforce it. Paste them into `forbidden` in the change that creates the first
`src/modules/<name>/`, and prove each one both ways (it passes on the tree, and it fails when you temporarily
add a violating import — then remove it). A rule that cannot fail proves nothing.

`$1` in a `to` pattern refers to the group captured by `from.path` — that is how "the same module" is written.

```js
// --- system level: modular monolith ---------------------------------------------------------------
{
  name: 'modules-only-through-index',
  comment: 'App code outside a module (routes, shared code) reaches it only through its index.ts. Tests may import module internals.',
  severity: 'error',
  from: { pathNot: ['^src/modules/', '^__tests__/'] },
  to: { path: '^src/modules/', pathNot: '^src/modules/[^/]+/index\\.tsx?$' },
},
{
  name: 'other-modules-only-through-index',
  comment: "A module reaches another module only through that module's index.ts.",
  severity: 'error',
  from: { path: '^src/modules/([^/]+)/' },
  to: { path: '^src/modules/', pathNot: ['^src/modules/$1/', '^src/modules/[^/]+/index\\.tsx?$'] },
},
{
  name: 'core-layers-stay-inside-the-module',
  comment: 'Domain and application never see another module; cross-module data comes through a port and an adapter.',
  severity: 'error',
  from: { path: '^src/modules/([^/]+)/(domain|application)/' },
  to: { path: '^src/modules/', pathNot: '^src/modules/$1/' },
},
{
  name: 'shared-code-never-imports-modules',
  comment: 'The shared kernel and the shared UI kit are below every module.',
  severity: 'error',
  from: { path: '^src/(shared|components|hooks|constants)/' },
  to: { path: '^src/(modules|app)/' },
},
{
  name: 'shared-kernel-is-pure',
  comment: 'The shared kernel holds pure value types only: no React, React Native, Expo or other app code.',
  severity: 'error',
  from: { path: '^src/shared/kernel/' },
  to: { pathNot: '^src/shared/kernel/', dependencyTypesNot: ['core'] },
},

// --- code level: clean architecture inside a module ------------------------------------------------
{
  name: 'domain-depends-on-nothing-outward',
  comment: 'Domain imports only its own domain and the shared kernel; no packages, no I/O.',
  severity: 'error',
  from: { path: '^src/modules/([^/]+)/domain/' },
  to: { pathNot: ['^src/modules/$1/domain/', '^src/shared/kernel/'] },
},
{
  name: 'application-depends-only-inward',
  comment: 'Use cases and ports import only their own domain and application layers and the shared kernel.',
  severity: 'error',
  from: { path: '^src/modules/([^/]+)/application/' },
  to: { pathNot: ['^src/modules/$1/(domain|application)/', '^src/shared/kernel/'] },
},
{
  name: 'presentation-does-not-use-adapters',
  comment: 'Presentation calls use cases through the hooks in composition.ts; it never imports an adapter.',
  severity: 'error',
  from: { path: '^src/modules/([^/]+)/presentation/' },
  to: { path: '^src/modules/$1/infrastructure/' },
},
{
  name: 'infrastructure-does-not-use-presentation',
  comment: 'Adapters implement ports; they never render or import UI.',
  severity: 'error',
  from: { path: '^src/modules/([^/]+)/infrastructure/' },
  to: { path: '^src/modules/$1/(presentation/|composition\\.tsx?$)' },
},
{
  name: 'composition-does-not-import-presentation',
  comment: 'composition.ts wires adapters into use cases; presentation depends on it, not the other way round.',
  severity: 'error',
  from: { path: '^src/modules/([^/]+)/composition\\.tsx?$' },
  to: { path: '^src/modules/$1/presentation/' },
},
{
  name: 'index-does-not-export-adapters',
  comment: 'The public API never hands out infrastructure.',
  severity: 'error',
  from: { path: '^src/modules/([^/]+)/index\\.tsx?$' },
  to: { path: '^src/modules/$1/infrastructure/' },
},
```

Tests sit outside `src/modules/` but are cruised too (`depcruise src __tests__`), so
`modules-only-through-index` exempts `^__tests__/`: a unit test imports the domain file or use case it tests
directly. Every other module and layer rule starts from a `^src/` path and never applies to tests. Checked on a
throwaway copy with a fake `subscriptions` module: the test importing its `domain/` passes; a `reminders`
adapter importing `subscriptions/domain/` fails `other-modules-only-through-index`; a shared component doing
the same fails `shared-code-never-imports-modules` and `modules-only-through-index`.

`domain-depends-on-nothing-outward` also forbids type-only imports of npm packages in domain; that is
intended. `no-circular` (already in the config) catches a presentation ↔ composition loop.

`options.tsConfig` makes the `@/` aliases resolve, and `tsPreCompilationDeps: true` keeps type-only imports
visible to the rules.
