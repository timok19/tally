# Safe execution and verification

Use this workflow for every change to the tally repository. Resolve the base and preserve the user's existing
work before touching anything.

## Resolve context before changing checkouts

Read-only checks first:

```bash
git status --short --branch
git branch --show-current
git remote -v
git rev-parse --abbrev-ref --symbolic-full-name '@{upstream}'
git symbolic-ref --quiet refs/remotes/origin/HEAD
```

The upstream query fails when the branch has none; handle that rather than inventing a remote or branch.

1. Inspect tracked and untracked changes. Preserve every change unrelated to the task; never stash, reset,
   clean, overwrite or move it without explicit permission. Another session may be working in the same
   checkout.
2. Resolve the start point in this order: a base the user or story names; the base in the technical analysis;
   the current branch's upstream when that branch is the intended base; the remote default branch. Do not
   hardcode `main`.
3. If relevant uncommitted work already exists, continue on it when safe. If switching branches would need a
   stash or any mutation beyond the request, stop and ask.

## Branches

The repository uses `<type>/<kebab-summary>` branches (`chore/expo-app-setup`, `ci/github-actions-pipeline`)
merged through GitHub pull requests. A story gets `feature/<lowercase-story-code>-<kebab-summary>`, for
example `feature/e1-002-add-subscription-manually`; a bug fix `fix/<kebab-summary>`. If the story's branch
already exists, verify its history and switch to it — never recreate or reset it.

```bash
git switch -c <branch> <resolved-start-point>
```

## Commit every completed piece of work

Commit as soon as a coherent piece is done and its focused checks are green — a layer, a story, a review's
fixes, a backlog artifact. The message is one line, English, imperative, saying what the change does — the
style the history already uses:

```
Add manual subscription entry screen
Store subscription prices in minor units
Address review findings in the renewal reminders
```

No type prefix, no trailing period, no body unless a decision genuinely needs explaining. Stage the paths you
changed — never `git add -A` — so the user's unrelated edits stay theirs. `agent-output/` is gitignored; do
not force it in.

Do not push, open a pull request, amend, rebase or reset a published branch unless the user asks. Report the
commits you made and the branch.

## Focused checks while working

Run the narrowest relevant check after each coherent change: the affected Jest project with a path pattern
(`npx jest --selectProjects unit __tests__/unit/<area>`), `npm run typecheck` after type-level changes,
`npm run test:architecture` after moving files or adding imports across folders.

## Final verification gate

Run once from the repository root after all changes are integrated:

```bash
npm ci                       # only if package.json or package-lock.json changed, or node_modules is missing
npx expo install --check     # SDK-compatible versions; fix with --fix only if the task added dependencies
npm run lint
npm run typecheck
npm run test:unit -- --ci
npm run test:integration -- --ci
npm run test:architecture
```

All must pass with no new warnings. Do not narrow the final run with a pattern, `.skip`, `.only` or
`--testPathIgnorePatterns`; a skipped test hides the regression it was written for. Treat a flaky test as a
finding, not as something to rerun until green.

**E2E.** When the change is visible in the running app, also run the Maestro flows against a build that
contains it — see the [testing skill](../../tally-testing/references/e2e-maestro.md). They need a simulator or
emulator with the app installed; if none is available, say so in the report rather than claiming E2E passed.
The CI `e2e-android` and `e2e-ios` jobs run them on an Android emulator and an iOS simulator for every pull
request.

**Native config.** When `app.json`, a config plugin or a native dependency changed, also run
`npx expo-doctor` and confirm a development build still compiles (`npx expo run:ios` or `run:android`, or the
CI build jobs). Prebuild writes the gitignored `ios/` and `android/`; never commit or hand-edit them.

Report the actual results: lint/typecheck outcome, test counts per Jest project, architecture result, E2E run
or the reason it did not run, and anything that failed. A bare "done" cannot be verified.
