# Plasma Daily — 2026-12-14 / Tolerance is not bitwise equivalence

## ZECP Metadata
**Date (UTC):** 2026-12-14
Logical Date Basis: Asia/Shanghai
Actual execution UTC: 2026-12-14T02:41:09.495227+00:00
Source main: 477b06a0425d54267cc5ddd17af9db9c6e297835
Producer: Codex / HUMAN_AUTHORIZED_SUBSTITUTE
Pipeline Status: PARTIAL
Environment: Python 3.12.16 / Windows 11, sequential reference execution

## A1 Digital Archaeology
Input: {"distribution":[0.2,0.2,0.6]}, comparator [0.1,0.2,0.7].
This is a prospective repeat on fixed reference operands, not a new external observation.
Pinned implementation: [KL contract](https://github.com/lostlight530/Axiom-0/blob/477b06a0425d54267cc5ddd17af9db9c6e297835/CODE/contracts.py).
Previous [December 13 record](2026-12-13-pipeline-manifest.md) separated complete outputs from a timestamp-free projection.
Today's experiment instead tests finite normalization scale behavior; unchanged code does not make two dates independent replications.

## A2 Algebraic Audit
- A2 Evidence State: CONSISTENCY_CHECK_PASS_WITHIN_SCOPE
- scan_kl_divergence.py exit 0; scan_consistency.py exit 0
- Topology scanner: 16 ADR / 15 methodology entries, scoped structural consistency only
- D_KL = 0.04613902821563412 nats on the base operands
- Fixed pre-execution comparison reference: 0.0461390282156339, relative tolerance 1e-12 and absolute tolerance 1e-15
| scale | observed nats | float hexadecimal |
|---|---|---|
| 1e-299 | 0.04613902821563415 | 0x1.79f88e282bfd8p-5 |
| 1 | 0.04613902821563412 | 0x1.79f88e282bfd4p-5 |
| 1e308 | 0.04613902821563412 | 0x1.79f88e282bfd4p-5 |
All three are within the declared tolerance. The first differs bitwise; do not promote tolerance agreement into exact algebraic equivalence or universal numeric stability.

## A3 Sandbox Stress Test
Executions: 100
Successes: 100
Failures: 0
100 / 100 specified executions passed
A3_EXECUTION_EVIDENCE_RETAINED

Each sequential fresh orchestrator result had 10 completed events.
All full result objects, SHA-256 values and perf_counter durations are retained in the local dated execution receipt.
Complete output hashing uses sorted, compact UTF-8 JSON, not a timestamp-free projection.
No production benchmark, distinct external experiment, concurrency proof or scientific dataset was executed.

## A4 Topology and Index Alignment
Only this dated manifest and current INDEX navigation are intended changes.
Protected Paths: Unmodified
The source scanner passed; full repository unit suite was not run for this Plasma execution.
Formal external scientific pipeline remains PARTIAL.
W50 closed on the calendar; this Daily does not settle the weekly audit.
December remains OPEN; no natural-month final claim.

## Evidence delta and failure custody
NEW_EVIDENCE: three actual finite scaled KL outputs with explicit unequal float encodings.
UNCHANGED_BOUNDARY: finite authored controls, same implementation lineage and one interpreter.
UNKNOWN_RETAINED: other operands, architectures, concurrency and external validity.
NEXT_RETEST_CONDITION: independently specified operand family and stable environment comparison.
An obsolete bundled interpreter path failed before running Python; the actual invocation used the currently installed bundled runtime.
