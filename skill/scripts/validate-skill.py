#!/usr/bin/env python3
"""Validate the motion-design-pro skill structure.

What it does:
    Checks SKILL.md frontmatter and line count, that every relative
    link in SKILL.md exists, reference file line limits, technique
    source labels, placeholder text, and template/example structure.
    Prints PASS or FAIL for each check, then a summary.
    Exit code is 0 only when every check passes.

How to run:
    python3 skill/scripts/validate-skill.py [skill-dir]
    With no argument, the skill dir is the parent of this scripts/
    folder. Pass a path to validate a copy elsewhere.

Example input:
    python3 skill/scripts/validate-skill.py
    python3 skill/scripts/validate-skill.py /tmp/skill-copy

Example output:
    PASS  SKILL.md exists
    PASS  SKILL.md starts with frontmatter
    ...
    Summary: 12 passed, 0 failed, 12 checks total
"""

import re
import sys
from pathlib import Path

EXPECTED_NAME = "motion-design-pro"
MAX_DESCRIPTION_CHARS = 1000
MAX_SKILL_LINES = 400
MAX_REFERENCE_LINES = 500
SPECIAL_REFERENCES = {"principles.md", "vocabulary.md", "conflicts.md"}
LINK_PREFIXES = ("references/", "templates/", "examples/", "scripts/")
TEXT_SUFFIXES = {".md", ".tsx", ".py"}

# Placeholder patterns. Built from pieces so this file does not
# flag its own source during the placeholder search.
PLACEHOLDER_PATTERNS = [
    ("unfinished marker", re.compile(r"\b" + "TO" + r"DO\b")),
    ("filler text", re.compile("lor" + "em", re.IGNORECASE)),
    ("angle placeholder", re.compile("<" + "<")),
    ("standalone fill marker", re.compile(r"\b" + "FI" + r"LL\b")),
    ("x placeholder", re.compile("XX" + "X")),
]

results = []


def record(ok, label, detail=""):
    results.append((bool(ok), label, detail))
    status = "PASS" if ok else "FAIL"
    line = f"{status}  {label}"
    if detail:
        line += f" — {detail}"
    print(line)


def read_text(path):
    return path.read_text(encoding="utf-8", errors="replace")


def line_count(text):
    return len(text.splitlines())


def check_skill_md(skill_dir):
    """Check 1: SKILL.md frontmatter, name, description, line count."""
    skill_md = skill_dir / "SKILL.md"
    record(skill_md.is_file(), "SKILL.md exists", str(skill_md))
    if not skill_md.is_file():
        return None

    text = read_text(skill_md)
    lines = text.splitlines()

    starts = bool(lines) and lines[0].strip() == "---"
    record(starts, "SKILL.md starts with frontmatter")

    frontmatter = {}
    if starts:
        for line in lines[1:]:
            if line.strip() == "---":
                break
            match = re.match(r"^([A-Za-z_-]+):\s*(.*)$", line)
            if match:
                frontmatter[match.group(1)] = match.group(2).strip()

    name = frontmatter.get("name", "")
    record(
        name == EXPECTED_NAME,
        "frontmatter name is motion-design-pro",
        f"found: {name or 'none'}",
    )

    description = frontmatter.get("description", "")
    record(
        bool(description) and len(description) <= MAX_DESCRIPTION_CHARS,
        "description present and at most 1000 characters",
        f"{len(description)} characters",
    )

    count = line_count(text)
    record(
        count <= MAX_SKILL_LINES,
        "SKILL.md at most 400 lines",
        f"{count} lines",
    )
    return text


def check_links(skill_dir, skill_text):
    """Check 2: every relative link in SKILL.md exists on disk."""
    if skill_text is None:
        record(False, "SKILL.md links exist", "SKILL.md missing, cannot check")
        return
    targets = re.findall(r"\]\(([^)]+)\)", skill_text)
    relative = []
    for target in targets:
        target = target.strip().split("#")[0]
        if target.startswith(LINK_PREFIXES) and target not in relative:
            relative.append(target)
    missing = [t for t in relative if not (skill_dir / t).exists()]
    record(
        not missing,
        "every relative link in SKILL.md exists",
        f"{len(relative)} links checked"
        + (f"; missing: {', '.join(missing)}" if missing else ""),
    )


def check_reference_lines(skill_dir):
    """Check 3: every references/*.md is at most 500 lines."""
    references = sorted((skill_dir / "references").glob("*.md"))
    if not references:
        record(False, "reference files exist", "none found in references/")
        return references
    over = []
    for path in references:
        count = line_count(read_text(path))
        if count > MAX_REFERENCE_LINES:
            over.append(f"{path.name} ({count} lines)")
    record(
        not over,
        "every reference file at most 500 lines",
        f"{len(references)} files checked"
        + (f"; over limit: {', '.join(over)}" if over else ""),
    )
    return references


def check_technique_sources(references):
    """Check 4: technique entries carry a labelled Source line."""
    total = 0
    missing = []
    for path in references:
        if path.name in SPECIAL_REFERENCES:
            continue
        text = read_text(path)
        blocks = re.split(r"(?m)^### ", text)[1:]
        for block in blocks:
            total += 1
            heading = block.splitlines()[0].strip() if block.splitlines() else "?"
            if not re.search(r"(?m)^- Source:.*(\[T:|\[G\])", block):
                missing.append(f"{path.name}: {heading}")
    record(
        total > 0 and not missing,
        "every technique entry has a labelled Source line",
        f"{total} entries checked"
        + (f"; missing source: {'; '.join(missing)}" if missing else ""),
    )

    for name in sorted(SPECIAL_REFERENCES):
        path = next((p for p in references if p.name == name), None)
        if path is None:
            record(False, f"{name} exists and contains [T: labels", "file missing")
        else:
            count = read_text(path).count("[T:")
            record(
                count > 0,
                f"{name} contains [T: labels",
                f"{count} labels",
            )


def check_placeholders(skill_dir):
    """Check 5: no placeholder text in skill text files."""
    files = [
        p
        for p in sorted(skill_dir.rglob("*"))
        if p.is_file() and p.suffix in TEXT_SUFFIXES
    ]
    hits = []
    for path in files:
        for number, line in enumerate(read_text(path).splitlines(), start=1):
            for label, pattern in PLACEHOLDER_PATTERNS:
                if pattern.search(line):
                    rel = path.relative_to(skill_dir)
                    hits.append(f"{rel}:{number} ({label})")
    record(
        not hits,
        "no placeholder text in skill files",
        f"{len(files)} files scanned"
        + (f"; hits: {'; '.join(hits)}" if hits else ""),
    )


def check_templates_and_examples(skill_dir):
    """Check 6: template and example structure."""
    templates = sorted((skill_dir / "templates").glob("*.tsx"))
    if not templates:
        record(False, "templates exist with required exports", "none found")
    else:
        problems = []
        for path in templates:
            text = read_text(path)
            for token in ("CONFIG", "export default", "export const composition"):
                if token not in text:
                    problems.append(f"{path.name} missing {token}")
        record(
            not problems,
            "every template has CONFIG, default export, composition export",
            f"{len(templates)} templates checked"
            + (f"; problems: {'; '.join(problems)}" if problems else ""),
        )

    examples_dir = skill_dir / "examples"
    examples = (
        sorted(p for p in examples_dir.iterdir() if p.is_dir())
        if examples_dir.is_dir()
        else []
    )
    if not examples:
        record(False, "examples exist with required files", "none found")
    else:
        problems = []
        for folder in examples:
            for required in ("request.md", "approach.md", "output.tsx"):
                if not (folder / required).is_file():
                    problems.append(f"{folder.name} missing {required}")
        record(
            not problems,
            "every example has request.md, approach.md, output.tsx",
            f"{len(examples)} examples checked"
            + (f"; problems: {'; '.join(problems)}" if problems else ""),
        )


def main(argv):
    if len(argv) > 1:
        skill_dir = Path(argv[1]).expanduser().resolve()
    else:
        skill_dir = Path(__file__).resolve().parent.parent

    print(f"Validating skill in: {skill_dir}")
    skill_text = check_skill_md(skill_dir)
    check_links(skill_dir, skill_text)
    references = check_reference_lines(skill_dir)
    check_technique_sources(references)
    check_placeholders(skill_dir)
    check_templates_and_examples(skill_dir)

    passed = sum(1 for ok, _, _ in results if ok)
    failed = len(results) - passed
    print(
        f"Summary: {passed} passed, {failed} failed, "
        f"{len(results)} checks total"
    )
    return 0 if failed == 0 else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv))
