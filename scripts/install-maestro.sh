#!/usr/bin/env bash
# Installs the pinned Maestro release on a CI runner: downloads the versioned
# zip from GitHub releases, checks it against MAESTRO_SHA256 and puts it on PATH.
# shasum rather than sha256sum: macOS ships a BSD sha256sum without --strict.
set -euo pipefail

zip="$RUNNER_TEMP/maestro.zip"
curl -fsSL -o "$zip" "https://github.com/mobile-dev-inc/maestro/releases/download/cli-${MAESTRO_VERSION}/maestro.zip"
echo "${MAESTRO_SHA256}  $zip" | shasum -a 256 --check --strict
unzip -q "$zip" -d "$RUNNER_TEMP"
"$RUNNER_TEMP/maestro/bin/maestro" --version
echo "$RUNNER_TEMP/maestro/bin" >> "$GITHUB_PATH"
