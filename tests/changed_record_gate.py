"""Run only the existing checks applicable to the checked-out Git change."""

from __future__ import annotations

import os
import subprocess
import sys
from pathlib import Path, PurePosixPath

from validate_research_record import DAILY_RE, WEEKLY_RE

ROOT = Path(__file__).resolve().parents[1]
CORE_PREFIXES = ("CODE/", "schemas/", "tests/")
CORE_FILES = {
    "pyproject.toml", "code_compliance.py", "scan_consistency.py",
    "scan_kl_divergence.py", "scope_guard.py", "test_100.sh",
    "validate_research_record.py", ".github/workflows/verify-axiom-contracts.yml",
}


def changed_paths(base: str, *, root: Path = ROOT, added_only: bool = False) -> list[str]:
    commit = subprocess.run(
        ["git", "rev-parse", "--verify", "--end-of-options", f"{base}^{{commit}}"],
        cwd=root, check=True, capture_output=True, text=True,
    ).stdout.strip()
    args = ["git", "diff", "--name-only", "--no-renames", "-z"]
    if added_only:
        args.append("--diff-filter=A")
    raw = subprocess.run(
        [*args, commit, "HEAD", "--"], cwd=root, check=True, capture_output=True,
    ).stdout
    return [os.fsdecode(path) for path in raw.split(b"\0") if path]


def canonical_manifest_paths(paths: list[str]) -> list[str]:
    selected = []
    for path in paths:
        candidate = PurePosixPath(path)
        if (
            candidate.parent == PurePosixPath("RESEARCH/daily")
            and DAILY_RE.fullmatch(candidate.name)
        ) or (
            candidate.parent == PurePosixPath("RESEARCH/weekly")
            and WEEKLY_RE.fullmatch(candidate.name)
        ):
            selected.append(path)
    return selected


def core_changed(paths: list[str]) -> bool:
    return any(path in CORE_FILES or path.startswith(CORE_PREFIXES) for path in paths)


def main(base: str) -> None:
    changed = changed_paths(base)
    new_manifests = canonical_manifest_paths(changed_paths(base, added_only=True))
    if core_changed(changed):
        subprocess.run([sys.executable, "-m", "unittest", "discover", "-v"], cwd=ROOT, check=True)
    else:
        print("Reference-code checks not applicable to this change.")
    if new_manifests:
        subprocess.run(
            [sys.executable, "validate_research_record.py", *new_manifests],
            cwd=ROOT, check=True,
        )
    else:
        print("No new canonical Daily or Weekly manifest; record-validator step not applicable.")


if __name__ == "__main__":
    if len(sys.argv) != 2 or not sys.argv[1]:
        raise SystemExit("usage: python -m tests.changed_record_gate <comparison-commit>")
    main(sys.argv[1])
