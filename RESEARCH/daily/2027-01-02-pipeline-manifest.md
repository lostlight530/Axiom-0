# Plasma Daily — 2027-01-02 / Distribution equivalence does not imply input identity

## ZECP Metadata

- **Date (UTC):** 2027-01-02 — filename identity field; logical date Asia/Shanghai; actual executions 2027-01-02T09:21:55Z–09:21:58Z, writable suite rerun 09:22:31Z
- Source main `508876b0d0bb3f20d933a0e758cc964371475c96`; Git tree `39aca8693b649d5bf00f807b7e5c3234a1d3a6ac`; CPython 3.12.16; isolated public-source checkout; human-authorized prospective local substitute, not scheduled producer or operational telemetry
- Pipeline Status: PARTIAL — native local stages executed within stated bounds; external scientific validation not established; ISO 2026-W53 WEEK_IN_PROGRESS and January MONTH_OPEN

## A1 Digital Archaeology

Question: does matching T-09 coherence imply matching input identity? The source hashes the raw input and separately normalizes weights. Missing distribution is handled by an explicit fallback at T-09. These are independent mechanisms. The following constructed inputs were actually fed into fresh orchestrators, not sampled from production.

- [CODE/contracts.py](https://github.com/lostlight530/Axiom-0/blob/508876b0d0bb3f20d933a0e758cc964371475c96/CODE/contracts.py) — blob `5ef0e0e6304482117c80d0d545e364c6beb95034`
- [CODE/nexus_core.py](https://github.com/lostlight530/Axiom-0/blob/508876b0d0bb3f20d933a0e758cc964371475c96/CODE/nexus_core.py) — blob `fd54776a5f2e607bf8c146b90901f851f49928fc`
- [scan_kl_divergence.py](https://github.com/lostlight530/Axiom-0/blob/508876b0d0bb3f20d933a0e758cc964371475c96/scan_kl_divergence.py) — blob `4da500e9039f62ba1af5c149ebb8b17ea7d97ca1`
- [scan_consistency.py](https://github.com/lostlight530/Axiom-0/blob/508876b0d0bb3f20d933a0e758cc964371475c96/scan_consistency.py) — blob `357d2ea4fb02facfa1f568ad31c9536bd1fb4656`
- [tests/entrypoints.py](https://github.com/lostlight530/Axiom-0/blob/508876b0d0bb3f20d933a0e758cc964371475c96/tests/entrypoints.py) — blob `3379d775bb4ef9e9fa03015e1691be712737f2e7`
- [code_compliance.py](https://github.com/lostlight530/Axiom-0/blob/508876b0d0bb3f20d933a0e758cc964371475c96/code_compliance.py) — blob `b653c0b459778e81d7274a69a20971606fbac241`

## A2 Algebraic Audit

- A2 Evidence State: CONSISTENCY_CHECK_PASS_WITHIN_SCOPE
- Actual `python -B scan_kl_divergence.py` and `python -B scan_consistency.py`, both exit 0. KL identity and renormalized identity 0.0 nats; positive support mismatch infinity.
- `KL_EVIDENCE={"contract": "kl_divergence", "failures": [], "observations": [{"case": "identity", "d_kl": 0.0, "expected": 0.0, "within_tolerance": true}, {"case": "renormalized_identity", "d_kl": 0.0, "expected": 0.0, "within_tolerance": true}], "status": "passed", "support_mismatch": "infinity"}`
- `AXIOM_CONSISTENCY_EVIDENCE={"adr_count": 16, "adr_index": "ADR/INDEX.md", "contract": "axiom_document_topology", "contract_version": "2026-08-28", "failures": [], "methodology_count": 15, "methodology_index": "METHODOLOGY/INDEX.md", "status": "passed"}`

## A3 Sandbox Stress Test

- `python -B -m tests.entrypoints repeat --count 100`, exit 0, output `{"case":"repeat","status":"passed"}`. Executions: 100; Successes: 100; Failures: 0; 100 / 100 specified executions passed for the fixed canonical-payload predicate.
- Additional finite probe: three fresh orchestrator calls using the inputs below. Output fields are retained as observed (normalized absent is JSON null). Assertion exit 0: three distinct raw input digests; all D_KL = 0.0 nats; ten events per call; first two normalized tuples equal; third absent.

```json
[{"completed": 10, "input": {"distribution": [1, 2, 7], "request": "bounded-input"}, "kl_nats": 0.0, "normalized": [0.1, 0.2, 0.7], "run_id": "8058413f66c956678cbb1b5c220010f1f83688a6b1769b8a6bcd9d8b9ef0d73a", "sha": "9a65c66e5a577da9d03e9555ef917083f14e98918ddcd53f1e7bc975086ef1a0"}, {"completed": 10, "input": {"distribution": [10, 20, 70], "request": "bounded-input"}, "kl_nats": 0.0, "normalized": [0.1, 0.2, 0.7], "run_id": "c53680eec7c12628eaf7cf57da2d4a45c5b63761478a5c9be5fb0a99fdeebf87", "sha": "472da76f4dc2e5b1a7798fcbc149350aa04a0e6760e284e9177fbf4918398d54"}, {"completed": 10, "input": {"request": "bounded-input"}, "kl_nats": 0.0, "normalized": null, "run_id": "a2420c48b856b7daee99ad63412fc264f9ad677a75abca64b1f67c31b9785f77", "sha": "9e10b5905bec8d3e1d0410dd82ee3ee9e3d95817717d6998e5d3cfa51314ddcb"}]
```

Matching KL is insufficient to identify raw input or distinguish caller-supplied weights from default comparison weights. A later stage's numeric result is therefore not an acquisition receipt. This is a scoped executable observation, not external validation or general determinism.

## A4 Topology and Index Alignment

`python -B code_compliance.py`, exit 0; structural scanner also passed over the stated ADR and methodology indexes. Full suite first executed from a read-only sandbox: 42 passed / 1 error, exit 1. The error was `test_added_manifest_selection_uses_actual_git_changes` (no writable temporary directory), not a demonstrated code defect. Same pinned source rerun 09:22:31Z in isolated writable context: `python -B -m unittest discover -s tests -v`, 43 passed / 0 errors, exit 0. The initial error is retained separately.

Only the canonical Daily document is proposed; all older records, source, weekly/monthly outputs and schedules remain unchanged. A5/A6 are not invoked; no natural-period closure.
