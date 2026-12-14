# tally
Subscription manager

## Checks

```bash
npm run lint               # ESLint (eslint-config-expo)
npm run typecheck          # tsc --noEmit
npm run test:unit          # Jest, __tests__/unit
npm run test:integration   # Jest + expo-router testing library, __tests__/integration
npm run test:architecture  # dependency-cruiser rules in .dependency-cruiser.cjs
```

## CI

`.github/workflows/ci.yml` runs on every pull request and on pushes to `main`:

1. **Lint**: ESLint and the TypeScript typecheck.
2. **Tests**: unit, integration and architecture tests in parallel.
3. **Build**: a release APK on Ubuntu and a release iOS simulator app on macOS, each with the latest stable toolchain on that runner. Pushes to `main` build automatically; a pull request builds only when the workflow is run by hand, because the builds take most of the CI minutes (macOS minutes count ten times on a private repository). To build a pull request, use *Actions → CI → Run workflow* on its branch, or `gh workflow run ci.yml --ref <branch>`.
4. **Package**: uploads one artifact, `tally-<version>-<commit>.zip`, which contains `tally.apk` and `tally.app`.

Both builds are unsigned for distribution. The APK uses Expo's debug keystore and the iOS app is built for the simulator, so neither can go to a store as-is. Store builds need signing credentials added as repository secrets.
