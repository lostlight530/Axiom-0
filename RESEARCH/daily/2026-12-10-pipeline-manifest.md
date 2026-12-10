# Plasma Daily Pipeline — 2026-12-10 / Finite precision under extreme positive scaling

## Identity and scope
Task: axiom/plasma/A1–A4; producer Codex / GPT_NATIVE / HUMAN_REQUESTED
Base main: 6d98fe57d14f679f6d7ec7fa8247ab6f7349c0f8; actual observation 2026-12-10T02:19:49.426189+00:00
Formal pipeline: PARTIAL. Exact unchanged local sources and numerical controls executed; no external protocol or deployed evaluation.

## A1 — question and source
Does the equal hexadecimal result in Dec09's moderate-scale pair generalize to extreme positive rescaling in this binary64 implementation? Same distributions, different scales, with identity/disjoint-support controls.

## A2 — actual scanners

Command: `python -B -X utf8 scan_kl_divergence.py`; exit 0
```text
KL contract: passed
KL_EVIDENCE={"contract": "kl_divergence", "failures": [], "observations": [{"case": "identity", "d_kl": 0.0, "expected": 0.0, "within_tolerance": true}, {"case": "renormalized_identity", "d_kl": 0.0, "expected": 0.0, "within_tolerance": true}], "status": "passed", "support_mismatch": "infinity"}
```

Command: `python -B -X utf8 scan_consistency.py`; exit 0
```text
AXIOM_CONSISTENCY_EVIDENCE={"adr_count": 16, "adr_index": "ADR/INDEX.md", "contract": "axiom_document_topology", "contract_version": "2026-08-28", "failures": [], "methodology_count": 15, "methodology_index": "METHODOLOGY/INDEX.md", "status": "passed"}
repository structural consistency: passed within documented scope
```

## A3 — raw extreme-scale results

The retained table records three numerical outcomes: two positive-rescaling cases and one identity control. These records are separate from the two A2 scanner exits. The exact scaling operands, standalone command and aggregate execution denominator were not retained in this manifest; the three rows are not a full pipeline success count

| Case | Result | Binary64 / exception |
| --- | --- | --- |
| small | 0.046139028215633905 | 0x1.79f88e282bfb5p-5 |
| large | 0.046139028215633954 | 0x1.79f88e282bfbcp-5 |
| identity-large | 0.0 | 0x0.0p+0 |

The small and large cases are numerically close but have different hexadecimal representations. This refutes a bitwise-exact generalization of yesterday's pair, not mathematical scale invariance in exact arithmetic. Identity-large still returns zero.

## A4 — exact source custody
- `CODE/contracts.py` — `5ef0e0e6304482117c80d0d545e364c6beb95034`
- `CODE/liquid_morphing.py` — `f5e5410d9326eb6e55c18a9f16064811e8ff509e`
- `CODE/nexus_core.py` — `fd54776a5f2e607bf8c146b90901f851f49928fc`
- `CODE/__init__.py` — `0d86ea8cd1611877827680a9030b7d56c2867445`
- `scan_kl_divergence.py` — `4da500e9039f62ba1af5c149ebb8b17ea7d97ca1`
- `scan_consistency.py` — `357d2ea4fb02facfa1f568ad31c9536bd1fb4656`

## Counterevidence and next trigger
Retain finite-precision differences rather than rounding them into equality. Test separately specified tolerances and overflow/underflow domain limits before broadening acceptance. Two earlier same-source orchestrator controls remain local synthetic runs, not independent experiments. W50 and December OPEN; no universal zero-entropy, scientific-truth or deployment claim.
