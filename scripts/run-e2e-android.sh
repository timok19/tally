#!/usr/bin/env bash
# Installs the release APK on the running emulator and runs the Maestro flows.
# On failure it saves a screenshot, the window stack and logcat next to the
# Maestro debug output, so CI can upload them while the emulator is still up.
set -uo pipefail

artifacts=e2e-artifacts
mkdir -p "$artifacts"

adb install android/app/build/outputs/apk/release/app-release.apk || exit 1

if npm run test:e2e -- --debug-output "$artifacts/maestro" --flatten-debug-output; then
  exit 0
fi

timeout 30 adb exec-out screencap -p > "$artifacts/screen.png"
timeout 30 adb shell dumpsys window > "$artifacts/window.txt"
timeout 60 adb logcat -d > "$artifacts/logcat.txt"
exit 1
