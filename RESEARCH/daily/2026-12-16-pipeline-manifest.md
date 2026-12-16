# Plasma Daily — 2026-12-16 / Divergence direction and support

## ZECP Metadata
**Date (UTC):** 2026-12-16
Logical Date Basis: Asia/Shanghai
Actual execution UTC: 2026-12-16T02:16:53Z
Source main: eb487cc5394da4f3198468d743182ec1e1663eb7
Producer: Relay / HUMAN_AUTHORIZED_SUBSTITUTE
Pipeline Status: PARTIAL
Environment: Python 3.12.16, Linux, no external provider

## A1 Digital Archaeology
Source and input: [fixed CODE/contracts.py](https://github.com/lostlight530/Axiom-0/blob/eb487cc5394da4f3198468d743182ec1e1663eb7/CODE/contracts.py), blob `5ef0e0e6304482117c80d0d545e364c6beb95034`. Today's authored input is P=[1,0], Q=[0.5,0.5], and the reverse ordered pair. [December 15](2026-12-15-pipeline-manifest.md) used a different tolerance test. Independent external science/source replay: NOT_EXECUTED.

## A2 Algebraic Audit
- `python3 scan_kl_divergence.py` exit 0, blob `4da500e9039f62ba1af5c149ebb8b17ea7d97ca1`; contract `kl_divergence`, identity and renormalized identity both 0.0 nats within tolerance, support mismatch infinity, no failures.
- `python3 scan_consistency.py` exit 0, blob `357d2ea4fb02facfa1f568ad31c9536bd1fb4656`; `AXIOM_CONSISTENCY_EVIDENCE={"adr_count":16,"adr_index":"ADR/INDEX.md","contract":"axiom_document_topology","contract_version":"2026-08-28","failures":[],"methodology_count":15,"methodology_index":"METHODOLOGY/INDEX.md","status":"passed"}`.
- Actual additional calls: D_KL(P || Q) = 0.6931471805599453 nats, D_KL(Q || P) = +∞. Controlled reversal shows that a finite forward result does not establish a finite reverse result. No tolerance equivalence crosses the support boundary.

## A3 Sandbox Stress Test
After both scanners passed, `bash test_100.sh` ran the pinned `tests.entrypoints repeat --count 100` and emitted `{"case":"repeat","status":"passed"}`. One invocation, 100 internal fixed-fixture evaluations, one distinct canonical-payload digest by the implemented assertion. This is not 100 independent experiments or a benchmark. Separately, `python3 -m unittest discover -s tests` passed 39 tests. For execution surfaces, the local reference `dadc64c3194c1515e03932fa87a0e79d3ffcc6f5` and source main have identical relevant bytes, verified by GitHub compare; only audit documents changed.

## A4 Topology and Index Alignment
16 ADRs and 15 methodology entries under structural contract only. One canonical navigation link in INDEX. No ADR, methodology or implementation changes. No monthly closure or historical rewrite. Test coverage is bounded to the recorded surface.
