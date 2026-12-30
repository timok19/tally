#!/usr/bin/env bash
# Boots the newest available iPhone simulator, installs the simulator build of
# the app and runs the Maestro flows on it. On failure it also saves a
# screenshot and the simulator log next to the Maestro debug output, so CI can
# upload them.
set -uo pipefail

app=ios/build/Build/Products/Release-iphonesimulator/tally.app
artifacts=e2e-artifacts
mkdir -p "$artifacts"

device=$(xcrun simctl list devices available --json | jq -r '
  [.devices | to_entries[]
    | select(.key | test("SimRuntime\\.iOS-"))
    | (.key | capture("iOS-(?<major>[0-9]+)-(?<minor>[0-9]+)")) as $v
    | .value[]
    | select(.name | startswith("iPhone"))
    | {version: [($v.major | tonumber), ($v.minor | tonumber)], udid, name}]
  | sort_by(.version) | last
  | if . == null then empty else "\(.udid) \(.name) (iOS \(.version | map(tostring) | join(".")))" end')
if [ -z "$device" ]; then
  echo "No available iPhone simulator"
  exit 1
fi
udid=${device%% *}
echo "Simulator: ${device#* }, $udid"

xcrun simctl bootstatus "$udid" -b || exit 1
xcrun simctl install "$udid" "$app" || exit 1

if npm run test:e2e -- --device "$udid" --debug-output "$artifacts/maestro" --flatten-debug-output; then
  exit 0
fi

xcrun simctl io "$udid" screenshot "$artifacts/screen.png"
xcrun simctl spawn "$udid" log show --last 15m --style compact > "$artifacts/simulator.log"
exit 1
