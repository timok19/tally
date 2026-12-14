# E2E tests with Maestro

**Where:** `.maestro/*.yml`, run by `npm run test:e2e` (`maestro test .maestro`). Every flow starts with
`appId: com.timok19.tally`. CI pins `MAESTRO_VERSION` in `.github/workflows/ci.yml`; use the same major
locally.

## Running locally

1. A build of the app containing your change must be installed on a booted simulator or emulator:
   `npx expo run:ios` / `npx expo run:android` for a development build, or the release APK that CI builds.
   Maestro drives the installed app; it does not build it.
2. `maestro test .maestro` for all flows, `maestro test .maestro/<flow>.yml` for one.
3. `maestro hierarchy` prints the current view tree — use it to find the text or `id` to target instead of
   guessing.

CI runs the flows on an Android emulator (API 35, x86_64) against a release APK and on the newest available
iPhone simulator against a Release simulator build. Real Apple sign-in still cannot be covered: the CI
simulator has no Apple account.

## Writing flows

```yaml
appId: com.timok19.tally
---
- launchApp:
    clearState: true
- extendedWaitUntil:
    visible: 'Welcome to.Expo'
    timeout: 60000
# A freshly booted simulator can still be busy right after the first screen
# appears and drop the tap, so the tap and its check are retried together.
- retry:
    maxRetries: 2
    commands:
      - tapOn: 'Explore'
      # iOS reads each collapsible row as one element labelled "Forward, File-based routing".
      - assertVisible: '.*File-based routing'
```

- Start from a known state: `launchApp` with `clearState: true`, then create the data the flow needs through
  the UI or a deep link.
- Target elements by `id` (the React Native `testID`) when text is localized or ambiguous: `tapOn: { id:
  'add-subscription' }`. Text selectors are regular expressions matched against the whole text — `.` matches any
  character, which the existing flow uses for the non-breaking space in `Welcome to Expo`.
- iOS merges a pressable row and its children into one element with a combined label (`Forward, File-based
  routing`), while Android keeps each text separate. A text selector that must work on both matches the end of
  the label (`'.*File-based routing'`) or the row gets a `testID`.
- Wait for outcomes (`extendedWaitUntil`, `assertVisible`), never with fixed sleeps. On a cold CI simulator a
  tap right after launch can be lost; wrap the tap and the check that proves it worked in one `retry` block
  rather than adding a sleep.
- One flow per user journey; share setup through `runFlow` with a sub-flow file.
- Never put real credentials in a flow. Use environment variables (`${VAR}`) supplied at run time and test
  accounts only.
- System dialogs (notification permission) differ per platform; handle them explicitly or pre-grant them.

## When E2E is impossible

A criterion that depends on something Maestro cannot drive in CI — a real Google/Apple account, a delivered
push notification, a store purchase — gets an integration test plus a stated reason, not a fake E2E test.
