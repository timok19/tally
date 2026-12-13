# tally
Subscription manager

## Checks

```bash
npm run lint               # ESLint (eslint-config-expo)
npm run typecheck          # tsc --noEmit
npm run test:unit          # Jest, __tests__/unit
npm run test:integration   # Jest + expo-router testing library, __tests__/integration
npm run test:architecture  # dependency-cruiser rules in .dependency-cruiser.cjs
npm run test:e2e           # Maestro flows in .maestro (needs a running emulator/simulator with the app installed)
```

## CI

`.github/workflows/ci.yml` runs on every pull request and on pushes to `main`:

1. **Lint**: ESLint and the TypeScript typecheck.
2. **Tests**: unit, integration, architecture and E2E in parallel. E2E builds a release APK, starts an Android emulator and runs the Maestro flows.
3. **Build**: a release APK on Ubuntu and a release iOS simulator app on macOS, each with the latest stable toolchain on that runner.
4. **Package**: uploads one artifact, `tally-<version>-<commit>.zip`, which contains `tally.apk` and `tally.app`.

Both builds are unsigned for distribution. The APK uses Expo's debug keystore and the iOS app is built for the simulator, so neither can go to a store as-is. Store builds need signing credentials added as repository secrets.
