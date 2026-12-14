#!/usr/bin/env python3
"""Validate the tally-* skills under .claude/skills, their routing evals and the third-party pins.

Generated third-party skills (speckit-*) are not checked: their front matter is Spec Kit's, not ours.
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SKILLS = ROOT / ".claude" / "skills"
SKILL_GLOB = "tally-*"
ROUTING_EVALS = ROOT / ".claude" / "skills-routing-evals.json"
THIRD_PARTY = ROOT / ".claude" / "third-party-skills.json"
ALLOWED_KEYS = {"name", "description", "compatibility"}
NAME_PATTERN = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
LINK_PATTERN = re.compile(r"\[[^]]*]\(([^)]+)\)")


def parse_scalar(value: str) -> str:
    value = value.strip()
    if value.startswith('"'):
        try:
            return json.loads(value)
        except json.JSONDecodeError as error:
            raise ValueError(f"invalid double-quoted YAML scalar: {error}") from error
    if value.startswith("'") and value.endswith("'"):
        return value[1:-1].replace("''", "'")
    return value


def parse_frontmatter(path: Path, lines: list[str]) -> dict[str, str]:
    if not lines or lines[0] != "---":
        raise ValueError("missing opening ---")

    try:
        end = lines.index("---", 1)
    except ValueError as error:
        raise ValueError("missing closing ---") from error

    result: dict[str, str] = {}
    for line in lines[1:end]:
        if not line.strip():
            continue
        if ":" not in line:
            raise ValueError(f"invalid frontmatter line: {line}")
        key, value = line.split(":", 1)
        result[key.strip()] = parse_scalar(value)
    return result


def validate_skill(path: Path) -> tuple[list[str], list[str]]:
    errors: list[str] = []
    warnings: list[str] = []
    lines = path.read_text(encoding="utf-8").splitlines()

    try:
        metadata = parse_frontmatter(path, lines)
    except ValueError as error:
        return [f"{path.relative_to(ROOT)}: {error}"], warnings

    missing = {"name", "description"} - metadata.keys()
    if missing:
        errors.append(f"{path.relative_to(ROOT)}: missing keys {sorted(missing)}")

    unknown = metadata.keys() - ALLOWED_KEYS
    if unknown:
        errors.append(f"{path.relative_to(ROOT)}: unsupported keys {sorted(unknown)}")

    name = metadata.get("name", "")
    if name != path.parent.name:
        errors.append(
            f"{path.relative_to(ROOT)}: name {name!r} does not match directory {path.parent.name!r}"
        )
    if name and NAME_PATTERN.fullmatch(name) is None:
        errors.append(f"{path.relative_to(ROOT)}: name is not kebab-case")

    description = metadata.get("description", "")
    if not description.strip():
        errors.append(f"{path.relative_to(ROOT)}: description is empty")
    if len(description) > 1024:
        errors.append(
            f"{path.relative_to(ROOT)}: description has {len(description)} characters; maximum is 1024"
        )
    elif len(description) > 900:
        warnings.append(
            f"{path.relative_to(ROOT)}: description has {len(description)} characters; target is at most 900"
        )
    if "<" in description or ">" in description:
        errors.append(f"{path.relative_to(ROOT)}: description contains < or >")

    if len(lines) > 500:
        errors.append(f"{path.relative_to(ROOT)}: {len(lines)} lines; SKILL.md should stay below 500")
    elif len(lines) > 350:
        warnings.append(
            f"{path.relative_to(ROOT)}: {len(lines)} lines; consider moving detail into references/"
        )

    for line_number, line in enumerate(lines, 1):
        for link in LINK_PATTERN.findall(line):
            if link.startswith(("http://", "https://", "#")):
                continue
            target_text = link.split("#", 1)[0]
            if not target_text:
                continue
            target = (path.parent / target_text).resolve()
            if not target.exists():
                errors.append(
                    f"{path.relative_to(ROOT)}:{line_number}: broken relative link {link!r}"
                )

    return errors, warnings


def validate_routing_evals(skill_names: set[str]) -> tuple[list[str], list[str], int]:
    path = ROUTING_EVALS
    errors: list[str] = []
    warnings: list[str] = []
    if not path.exists():
        return [".claude/skills-routing-evals.json: file is missing"], warnings, 0

    try:
        document = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as error:
        return [f".claude/skills-routing-evals.json: invalid JSON: {error}"], warnings, 0

    cases = document.get("cases")
    if not isinstance(cases, list):
        return [".claude/skills-routing-evals.json: cases must be an array"], warnings, 0

    seen_ids: set[str] = set()
    primary_coverage: set[str] = set()
    required = {
        "id",
        "category",
        "prompt",
        "expected_primary_skill",
        "expected_supporting_skills",
        "must_not_be_primary",
        "reason",
    }

    for index, case in enumerate(cases):
        location = f".claude/skills-routing-evals.json:cases[{index}]"
        if not isinstance(case, dict):
            errors.append(f"{location}: case must be an object")
            continue
        missing = required - case.keys()
        if missing:
            errors.append(f"{location}: missing keys {sorted(missing)}")
            continue

        case_id = case["id"]
        if not isinstance(case_id, str) or not case_id:
            errors.append(f"{location}: id must be a non-empty string")
        elif case_id in seen_ids:
            errors.append(f"{location}: duplicate id {case_id!r}")
        else:
            seen_ids.add(case_id)

        if case["category"] not in {"positive", "near_miss"}:
            errors.append(f"{location}: category must be positive or near_miss")
        if not isinstance(case["prompt"], str) or not case["prompt"].strip():
            errors.append(f"{location}: prompt must be a non-empty string")

        primary = case["expected_primary_skill"]
        if primary is not None:
            if primary not in skill_names:
                errors.append(f"{location}: unknown expected primary skill {primary!r}")
            else:
                primary_coverage.add(primary)

        for field in ("expected_supporting_skills", "must_not_be_primary"):
            values = case[field]
            if not isinstance(values, list) or any(not isinstance(value, str) for value in values):
                errors.append(f"{location}: {field} must be an array of skill names")
                continue
            unknown = set(values) - skill_names
            if unknown:
                errors.append(f"{location}: {field} contains unknown skills {sorted(unknown)}")

        if primary in case["must_not_be_primary"]:
            errors.append(f"{location}: expected primary is also forbidden as primary")

    missing_coverage = skill_names - primary_coverage
    if missing_coverage:
        warnings.append(
            ".claude/skills-routing-evals.json: no primary-routing case for "
            + ", ".join(sorted(missing_coverage))
        )

    return errors, warnings, len(cases)


def validate_markdown_links(path: Path) -> list[str]:
    errors: list[str] = []
    lines = path.read_text(encoding="utf-8").splitlines()
    for line_number, line in enumerate(lines, 1):
        for link in LINK_PATTERN.findall(line):
            if link.startswith(("http://", "https://", "#")):
                continue
            target_text = link.split("#", 1)[0]
            if not target_text:
                continue
            target = (path.parent / target_text).resolve()
            if not target.exists():
                errors.append(
                    f"{path.relative_to(ROOT)}:{line_number}: broken relative link {link!r}"
                )
    return errors


def validate_third_party() -> list[str]:
    path = THIRD_PARTY
    if not path.exists():
        return [".claude/third-party-skills.json: file is missing"]
    try:
        document = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as error:
        return [f".claude/third-party-skills.json: invalid JSON: {error}"]
    errors: list[str] = []
    for index, source in enumerate(document.get("sources", [])):
        location = f".claude/third-party-skills.json:sources[{index}]"
        for key in ("id", "repository", "version", "commit", "license", "kind"):
            if not source.get(key):
                errors.append(f"{location}: missing {key}")
        if re.fullmatch(r"[0-9a-f]{40}", source.get("commit", "")) is None:
            errors.append(f"{location}: commit must be a full 40-character lowercase SHA")
    return errors


def main() -> int:
    skill_files = sorted(SKILLS.glob(f"{SKILL_GLOB}/SKILL.md"))
    errors: list[str] = []
    warnings: list[str] = []

    for skill_file in skill_files:
        skill_errors, skill_warnings = validate_skill(skill_file)
        errors.extend(skill_errors)
        warnings.extend(skill_warnings)

    for reference in sorted(SKILLS.glob(f"{SKILL_GLOB}/references/**/*.md")) + sorted(
        SKILLS.glob(f"{SKILL_GLOB}/agents/*.md")
    ):
        errors.extend(validate_markdown_links(reference))

    errors.extend(validate_third_party())

    skill_names = {path.parent.name for path in skill_files}
    eval_errors, eval_warnings, eval_count = validate_routing_evals(skill_names)
    errors.extend(eval_errors)
    warnings.extend(eval_warnings)

    for warning in warnings:
        print(f"warning: {warning}")
    for error in errors:
        print(f"error: {error}", file=sys.stderr)

    print(
        f"Validated {len(skill_files)} skills and {eval_count} routing cases: "
        f"{len(errors)} error(s), {len(warnings)} warning(s)."
    )
    return 1 if errors else 0


if __name__ == "__main__":
    raise SystemExit(main())
