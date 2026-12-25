---
name: tally-ci-and-release
description: "Explains and changes tally's GitHub Actions pipeline (.github/workflows/ci.yml): the lint, unit, integration, architecture and Maestro E2E jobs, the unsigned Android APK and iOS simulator builds, the packaged zip artifact, action pinning, and the path towards signed store builds. Use when a CI job fails, when the pipeline needs a new step or job, when asked how to get a build of tally, or when preparing release signing or EAS. Do not use for writing the tests themselves (tally-testing) or for app code."
---

# tally CI and release builds

`.github/workflows/ci.yml` runs on pull requests, pushes to `main` and manual dispatch. Read the file — it is
the authority; this is the map:

| Stage | Jobs | What runs |
|---|---|---|
| 1 | `lint` | `npm ci`, `npm run lint`, `npm run typecheck` |
| 2 (needs lint) | `unit-tests`, `integration-tests`, `architecture-tests`, `e2e-android`, `e2e-ios` | the Jest projects with `--ci`, depcruise, and the Maestro flows twice at once: on an Android emulator (API 35, x86_64) against a release APK built for x86_64, and on the newest available iPhone simulator against a Release simulator build for x86_64 on an Intel macOS runner |
| 3 (needs all tests; not on pull requests) | `build-android`, `build-ios` | `expo prebuild`, then `./gradlew assembleRelease` on Ubuntu and `xcodebuild … -sdk iphonesimulator CODE_SIGNING_ALLOWED=NO` for arm64 and x86_64 on an Intel macOS runner |
| 4 (needs both builds) | `package` | one artifact `tally-<version>-<sha7>.zip` with `tally.apk` and `tally.app` |

The build jobs carry `if: github.event_name != 'pull_request'`: they run on pushes to `main` and on manual runs
(`workflow_dispatch`), and `package` is skipped with them. A pull request gets builds only when someone runs the
workflow by hand on its branch (*Actions → CI → Run workflow*, or `gh workflow run ci.yml --ref <branch>`).

Versions live in the workflow `env` (`NODE_VERSION`, `JAVA_VERSION`, `MAESTRO_VERSION` with its
`MAESTRO_SHA256`). `concurrency` cancels superseded runs only for pull requests; every push to `main` gets its
own group per commit and runs to completion, so each merged commit has a finished check and its zip.
`permissions: contents: read`.

## Rules for changing the pipeline

- **Pin every third-party action to a full commit SHA with the version in a comment**, as every existing step
  does (`actions/checkout@<sha> # v7.0.1`). Never a moving tag.
- **No `curl … | bash` installers.** Download a versioned release artifact and check it against a pinned
  SHA-256, as `scripts/install-maestro.sh` does for both E2E jobs. Bump `MAESTRO_VERSION` and `MAESTRO_SHA256`
  together; take the checksum from the release's `checksums_sha256.txt` and confirm it matches GitHub's digest
  for the asset. Verify with `shasum -a 256`, not `sha256sum`: macOS ships a BSD `sha256sum` without `--strict`.
- **Least privilege.** Keep `permissions: contents: read` at the top; grant more per job only when needed.
- **Each check stays its own job** so a failure names what broke; local npm scripts and CI commands stay the
  same commands.
- **Secrets** come from GitHub repository or environment secrets, referenced as `${{ secrets.NAME }}`, never
  echoed, never written into the artifact. Pull-request runs from forks do not get them; design for that.
- **Never commit `ios/`, `android/`, keystores, `.p8`, `.p12` or provisioning profiles** — the
  `.gitignore` already excludes them.
- Debug a failing job from its log first; reproduce locally with the same command. For E2E failures,
  `scripts/run-e2e-android.sh` saves a screenshot, the window stack, logcat and the Maestro debug output in
  `e2e-artifacts/`, and `scripts/run-e2e-ios.sh` a screenshot, the simulator log and the Maestro debug output;
  each job uploads that folder as `e2e-debug-android` or `e2e-debug-ios`. The flow steps have their own
  timeout (15 minutes on Android, 30 on iOS), because a frozen emulator can survive `adb emu kill` and would
  otherwise hold the job until its own limit.

## What the builds are — and are not

Both builds are **unsigned for distribution**: the APK uses Expo's debug keystore and the iOS app is a
simulator build. Neither can be installed from a store or on an iPhone. Getting store builds needs owner
decisions: an Apple Developer account and a Google Play account, signing credentials stored as secrets, and
the choice between signing in this workflow or moving builds and submission to EAS (the official Expo
plugin's `eas-app-stores` and `eas-workflows` skills cover the EAS route). Do not set any of that up without
the owner.

## Report

What changed in the workflow and why, the run you verified it with (link or run ID), and any secret or
account the change needs from the owner.
