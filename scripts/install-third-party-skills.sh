#!/usr/bin/env bash
#
# Install the third-party skill sets pinned in .claude/third-party-skills.json into this repository, at
# Claude Code project scope. Nothing is vendored; see .claude/skills/README.md.
#
# Plugins (superpowers, ponytail, karpathy, claude-mem) are registered as marketplaces pinned to a commit SHA and enabled
# in .claude/settings.json. Karpathy goes through the in-repo marketplace .claude/marketplaces/karpathy-skills-pinned,
# because its upstream marketplace name (karpathy-skills) is usually registered at user scope already,
# unpinned; the project settings then disable the user-scope copy so the skill is not listed twice.
# Spec Kit's CLI is installed with uv at the pinned tag, then `specify init` writes .specify/ and
# .claude/skills/speckit-*/ into this repository.
#
# Usage (from anywhere inside the repository):
#   scripts/install-third-party-skills.sh --dry-run          # print the commands only
#   scripts/install-third-party-skills.sh                    # install all five
#   scripts/install-third-party-skills.sh --only ponytail    # install one set
#
# Requires: claude (Claude Code 2.1.324 or later, for SHA-pinned marketplaces), jq; uv and Python 3.11+ for
# Spec Kit.
#
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SOURCES="$ROOT/.claude/third-party-skills.json"
ONLY=""
DRY_RUN=0

while [ $# -gt 0 ]; do
  case "$1" in
    --only) ONLY="$2"; shift 2 ;;
    --dry-run) DRY_RUN=1; shift ;;
    -h|--help) sed -n '2,17p' "$0"; exit 0 ;;
    *) echo "Unknown argument: $1" >&2; exit 2 ;;
  esac
done

run() {
  echo "+ $*"
  if [ "$DRY_RUN" -eq 0 ]; then (cd "$ROOT" && "$@"); fi
}

selected() {
  [ -z "$ONLY" ] || [[ ",$ONLY," == *",$1,"* ]]
}

field() {
  jq -r --arg id "$1" --arg key "$2" '.sources[] | select(.id == $id) | .[$key] // empty' "$SOURCES"
}

for id in $(jq -r '.sources[] | select(.kind == "claude-code-plugin") | .id' "$SOURCES"); do
  selected "$id" || continue
  repo="$(field "$id" repository)"
  repo="${repo#https://github.com/}"
  commit="$(field "$id" commit)"
  marketplace="$(field "$id" marketplace)"
  plugin="$(field "$id" plugin)"
  source="$(field "$id" marketplace_source)"
  if ! run claude plugin marketplace add "${source:-$repo@$commit}" --scope project; then
    # A marketplace of the same name declared at user scope with another source blocks the add (seen with
    # thedotmack). Install from that registration instead; the project's pinned declaration still applies on
    # machines without it.
    claude plugin marketplace list 2>/dev/null | grep -q "❯ $marketplace\$" || exit 1
    echo "  $marketplace is already registered with another source; installing from that registration"
  fi
  run claude plugin install "$plugin@$marketplace" --scope project
done

if selected karpathy && [ "$DRY_RUN" -eq 0 ]; then
  # The directory source is recorded as an absolute path; keep it relative so the committed settings work in
  # every checkout, and keep the unpinned user-scope copy off in this project.
  settings="$ROOT/.claude/settings.json"
  jq '.extraKnownMarketplaces["karpathy-skills-pinned"].source.path = "./.claude/marketplaces/karpathy-skills-pinned"
      | .enabledPlugins["andrej-karpathy-skills@karpathy-skills"] = false' "$settings" > "$settings.tmp"
  mv "$settings.tmp" "$settings"
fi

if selected spec-kit; then
  tag="$(field spec-kit version)"
  run uv tool install specify-cli --from "git+https://github.com/github/spec-kit.git@$tag"
  if [ "$(jq -r '.version // empty' "$ROOT/.specify/integration.json" 2>/dev/null)" = "${tag#v}" ]; then
    # The repository already carries this version's .specify/ and speckit-* skills; re-running init would
    # only rewrite the install timestamp in .specify/integrations/claude.manifest.json.
    echo "  .specify/ is already initialised with Spec Kit ${tag#v}; skipping specify init"
  else
    # --force is needed because the directory is not empty; it does not touch AGENTS.md, README.md,
    # .gitignore or .specify/memory/constitution.md (checked with 1.5.0), but review `git status` afterwards.
    run specify init --here --force --non-interactive --script sh --integration claude \
      --integration-options="--no-model-invocation"
  fi
fi

echo "Done. Review git status, then restart Claude Code so the new skills are picked up."
