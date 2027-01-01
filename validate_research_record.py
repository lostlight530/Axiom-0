#!/usr/bin/env python3
"""Validate Axiom-0 daily and weekly research records on demand.

The validator accepts explicit manifest paths. The reference-contract workflow uses
it for new canonical Daily and Weekly records and reports revisions separately as
advisory checks; it does not run research.
"""

from __future__ import annotations

import re
import sys
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent

DAILY_RE = re.compile(r"^(\d{4}-\d{2}-\d{2})-pipeline-manifest\.md$")
WEEKLY_RE = re.compile(r"^(\d{4}-W\d{2})-weekly-manifest\.md$")

DAILY_SECTIONS = (
    "## ZECP Metadata",
    "## A1 Digital Archaeology",
    "## A2 Algebraic Audit",
    "## A3 Sandbox Stress Test",
    "## A4 Topology and Index Alignment",
)

WEEKLY_SECTIONS = (
    "## 审计窗口",
    "## 缺失 Daily Manifest",
    "## Top 5 Hard Signals",
    "## 假设生命周期表",
    "## 代码与规范对齐",
    "## 方法论覆盖",
    "## ADR 引用状态",
    "## Weekly D_KL",
    "## 污染节点",
    "## 未决问题",
    "## 禁止区域未修改声明",
    "## PR 合同",
)

A5_STATES = {
    "OBSERVED",
    "SUPPORTED_ONCE",
    "REPEATED",
    "COUNTEREXAMPLE_TESTED",
    "CANDIDATE",
    "UNRESOLVED",
    "DOWNGRADED",
    "REJECTED",
    "SOLIDIFIED",
}

APPROVED_A2_STATES = (
    "CONSISTENCY_CHECK_PASS_WITHIN_SCOPE",
    "DRIFT_DETECTED",
    "CONSISTENCY_CHECK_FAILED",
)
APPROVED_MISSING_STATES = ("NOT_COMPUTED", "NOT_EXECUTED", "MISSING_DATA")
CALIBRATION_FIELDS = (
    "Original record:",
    "Original execution state:",
    "Current disposition:",
    "Reason:",
    "Evidence boundary:",
    "Canonical authority:",
    "Execution replayed for this annotation:",
)


def complete_post_hoc_calibration(text: str) -> bool:
    return "Post-hoc calibration" in text and all(field in text for field in CALIBRATION_FIELDS)


def iso_week_window(week: str) -> tuple[date, date]:
    year_text, week_text = week.split("-W")
    start = date.fromisocalendar(int(year_text), int(week_text), 1)
    return start, start + timedelta(days=6)


def check_sections(path: Path, text: str, sections: tuple[str, ...]) -> list[str]:
    return [f"{path.name}: missing section {section}" for section in sections if section not in text]


def validate_daily(path: Path, identity: str, text: str) -> list[str]:
    errors = check_sections(path, text, DAILY_SECTIONS)
    if f"**Date (UTC):** {identity}" not in text:
        errors.append(f"{path.name}: ZECP Date (UTC) does not match filename")

    # From 2026-10-22, Daily A2 must give an explicit field inside its own
    # stage, not merely mention PASS/DRIFT/FAIL in explanatory prose elsewhere.
    # The research SOP permits NOT_COMPUTED for unrun scans; only an explicitly
    # BLOCKED pipeline with halted downstream stages can use that state.
    if identity >= "2026-10-22":
        a2_parts = text.split("## A2 Algebraic Audit", 1)
        a2_block = a2_parts[1].split("\n## ", 1)[0] if len(a2_parts) == 2 else ""
        a2_record = re.search(
            r"^\s*-\s*\*{0,2}(?:A2 Evidence State|Audit Status):\*{0,2}\s*`?([A-Z_]+)\b",
            a2_block,
            re.MULTILINE,
        )
        a2_state = a2_record.group(1) if a2_record else None
        if a2_state == "NOT_COMPUTED":
            a3_block = text.split("## A3 Sandbox Stress Test", 1)[-1].split("\n## ", 1)[0]
            a4_block = text.split("## A4 Topology and Index Alignment", 1)[-1].split("\n## ", 1)[0]
            pipeline_blocked = bool(re.search(r"Pipeline Status:\*{0,2}\s*BLOCKED\b", text))
            downstream_stopped = "NOT_EXECUTED" in a3_block and any(
                token in a4_block.upper() for token in ("NOT_EXECUTED", "NOT_COMPUTED", "STOPPED", "HALTED")
            )
            if not (pipeline_blocked and downstream_stopped):
                errors.append(f"{path.name}: A2 NOT_COMPUTED requires BLOCKED pipeline and stopped A3/A4")
        elif a2_state not in APPROVED_A2_STATES:
            errors.append(f"{path.name}: A2 requires explicit A2 stage evidence status, not keyword mentions")
    elif not any(state in text for state in APPROVED_A2_STATES):
        errors.append(f"{path.name}: A2 result is neither scope-bounded success nor explicit failure")

    a3_parts = text.split("## A3 Sandbox Stress Test", 1)
    a3 = a3_parts[1].split("\n## ", 1)[0] if len(a3_parts) == 2 else ""
    unexecuted = any(state in a3 for state in APPROVED_MISSING_STATES)
    success_phrase = "100 / 100 specified executions passed" in a3
    historical_downgrade = "NON_EVIDENTIARY_TEMPLATE_TEXT" in text
    retained_a3_evidence = "A3_EXECUTION_EVIDENCE_RETAINED" in text

    if unexecuted:
        if success_phrase and not (historical_downgrade or retained_a3_evidence):
            errors.append(f"{path.name}: A3 contains unqualified 100 / 100 success while not executed")
        if retained_a3_evidence:
            counts = {
                "executions": re.search(r"(?:Executions|Test Count):\*{0,2}\s*`?(\d+)", a3),
                "successes": re.search(r"(?:Successes|Success Count):\*{0,2}\s*`?(\d+)", a3),
                "failures": re.search(r"(?:Failures|Failure Count):\*{0,2}\s*`?(\d+)", a3),
            }
            if not all(counts.values()) or tuple(
                int(counts[key].group(1)) for key in ("executions", "successes", "failures")
            ) != (100, 100, 0):
                errors.append(f"{path.name}: retained A3 evidence lacks supporting 100/100/0 counts")
    else:
        counts = {
            "executions": re.search(r"(?:Executions|Test Count):\*{0,2}\s*`?(\d+)", a3),
            "successes": re.search(r"(?:Successes|Success Count):\*{0,2}\s*`?(\d+)", a3),
            "failures": re.search(r"(?:Failures|Failure Count):\*{0,2}\s*`?(\d+)", a3),
        }
        if not success_phrase:
            errors.append(f"{path.name}: executed A3 lacks the bounded 100-run statement")
        if not all(counts.values()):
            errors.append(f"{path.name}: executed A3 lacks explicit execution/success/failure counts")
        elif tuple(int(counts[key].group(1)) for key in ("executions", "successes", "failures")) != (100, 100, 0):
            errors.append(f"{path.name}: A3 counts do not support the 100 / 100 statement")

    pipeline_failed = bool(re.search(r"Pipeline Status:\*?\*?\s*`?FAILED", text, re.IGNORECASE))
    if pipeline_failed:
        a4_parts = text.split("## A4 Topology and Index Alignment", 1)
        a4 = a4_parts[1].split("\n## ", 1)[0] if len(a4_parts) == 2 else ""
        if not any(state.lower() in a4.lower() for state in ("halted", "not_computed", "not executed", "stopped")):
            errors.append(f"{path.name}: failed pipeline does not preserve an A4 stop state")

    if "Protected Paths" in text and "Unmodified" not in text:
        errors.append(f"{path.name}: protected-path status is not explicitly unmodified")

    dkl_lines = [line.strip() for line in text.splitlines() if "D_KL" in line]
    if dkl_lines and not any(
        re.search(r"D_KL[^\n]*[-+]?\d+(?:\.\d+)?", line)
        or any(state in line for state in APPROVED_MISSING_STATES)
        for line in dkl_lines
    ):
        errors.append(f"{path.name}: D_KL is mentioned without an explicit numeric value")

    return errors


def validate_weekly(path: Path, identity: str, text: str) -> list[str]:
    if "HISTORICAL_ONLY" in text and complete_post_hoc_calibration(text):
        return []

    errors = check_sections(path, text, WEEKLY_SECTIONS)
    start, end = iso_week_window(identity)
    window = f"{start} to {end}"
    if window not in text:
        errors.append(f"{path.name}: audit window must match {window}")

    if "PROTECTED_PATHS_UNMODIFIED" not in text:
        errors.append(f"{path.name}: protected-path declaration is missing")

    hypothesis_section = text.split("## 假设生命周期表", 1)
    if len(hypothesis_section) == 2:
        block = hypothesis_section[1].split("\n## ", 1)[0]
        for line in block.splitlines():
            if not line.startswith("- ") or ":" not in line:
                continue
            state = line.rsplit(":", 1)[-1].strip()
            if state and state not in A5_STATES:
                errors.append(f"{path.name}: invalid A5 hypothesis state {state!r}")

    if "Weekly D_KL" in text and "Explicit numeric D_KL" not in text and "NOT_COMPUTED" not in text and "MISSING_DATA" not in text:
        errors.append(f"{path.name}: Weekly D_KL lacks numeric evidence or an approved missing state")

    return errors


def validate(path: Path) -> list[str]:
    try:
        path.resolve().relative_to(ROOT)
    except ValueError:
        return [f"{path}: outside repository"]

    text = path.read_text(encoding="utf-8")
    daily = DAILY_RE.match(path.name)
    if daily:
        return validate_daily(path, daily.group(1), text)
    weekly = WEEKLY_RE.match(path.name)
    if weekly:
        return validate_weekly(path, weekly.group(1), text)
    return [f"{path.name}: unsupported research-record filename"]


def main(argv: list[str]) -> int:
    if len(argv) < 2:
        print("usage: python validate_research_record.py <manifest.md> [manifest.md ...]", file=sys.stderr)
        return 2

    errors: list[str] = []
    checked = 0
    for raw in argv[1:]:
        path = (ROOT / raw).resolve() if not Path(raw).is_absolute() else Path(raw).resolve()
        if not path.exists():
            errors.append(f"missing file: {raw}")
            continue
        checked += 1
        errors.extend(validate(path))

    if errors:
        print("Axiom research record validation failed:")
        for error in errors:
            print(f"- {error}")
        return 1

    print(f"Axiom research record validation passed for {checked} path(s).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
