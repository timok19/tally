#!/usr/bin/env bash
# Installs the release APK on the running emulator and runs the Maestro flows.
# Afterwards it lists the ANRs Android recorded during the run. On failure it
# also saves a screenshot, the window stack and logcat next to the Maestro debug
# output, so CI can upload them while the emulator is still up.
set -uo pipefail

artifacts=e2e-artifacts
mkdir -p "$artifacts"

# A freshly booted emulator on a 2-vCPU runner is busy enough that system apps
# (launcher, Google services) hit ANRs, and their "isn't responding" dialog
# covers the app under test. With error dialogs hidden Android kills the ANR'd
# process instead, so an ANR of this app still fails the flow.
adb shell settings put global hide_error_dialogs 1 || exit 1
echo "Error dialogs hidden at device time $(adb shell "date '+%m-%d %H:%M:%S'")"

adb install android/app/build/outputs/apk/release/app-release.apk || exit 1

npm run test:e2e -- --debug-output "$artifacts/maestro" --flatten-debug-output
status=$?

echo "ANRs recorded during the run:"
timeout 30 adb logcat -d -b events | grep "am_anr" || echo "none"

if [ "$status" -eq 0 ]; then
  exit 0
fi

timeout 30 adb exec-out screencap -p > "$artifacts/screen.png"
timeout 30 adb shell dumpsys window > "$artifacts/window.txt"
timeout 60 adb logcat -d > "$artifacts/logcat.txt"
exit 1
