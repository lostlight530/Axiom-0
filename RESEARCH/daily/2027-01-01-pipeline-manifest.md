# Plasma Daily — 2027-01-01 / Late coherence rejection is not a transaction rollback

## ZECP Metadata

- **Date (UTC):** 2027-01-01 — legacy filename identity field; logical date Asia/Shanghai. Actual UTC acquisition/execution: 2026-12-31T16:17:05Z–16:17:16Z; separate A4 command 16:18:25Z
- Source main `bc4617200ca68560782e30538b1ebeecdc2bc0b9`; tree `d1972685a6fc058b7ff26988818201c80894a8d9`; CPython 3.12.16; isolated public-source checkout, human-authorized prospective Native substitute, not scheduled producer or production telemetry
- Pipeline Status: PARTIAL — bounded actual local checks and finite counterexample executed; external validation not established; ISO 2026-W53 WEEK_IN_PROGRESS / NO_WEEKLY_CLOSURE, January MONTH_OPEN; retained December as-of records unchanged

## A1 Digital Archaeology

Question: does a T-09 coherence gate that rejects a pipeline also roll back a committed T-04 morph? The source executes the state transition at T-04, evaluates explicit divergence at T-09 and raises on threshold excess. The orchestrator holds its morphing engine across invocations. A whole-run rollback is not visible in the ordered loop.

- [CODE/nexus_core.py](https://github.com/lostlight530/Axiom-0/blob/bc4617200ca68560782e30538b1ebeecdc2bc0b9/CODE/nexus_core.py) — blob `fd54776a5f2e607bf8c146b90901f851f49928fc`
- [CODE/contracts.py](https://github.com/lostlight530/Axiom-0/blob/bc4617200ca68560782e30538b1ebeecdc2bc0b9/CODE/contracts.py) — blob `5ef0e0e6304482117c80d0d545e364c6beb95034`
- [CODE/liquid_morphing.py](https://github.com/lostlight530/Axiom-0/blob/bc4617200ca68560782e30538b1ebeecdc2bc0b9/CODE/liquid_morphing.py) — blob `e66ec0067f2ce3d9a1b2671cd99b9f74a2b49f57`
- [tests/entrypoints.py](https://github.com/lostlight530/Axiom-0/blob/bc4617200ca68560782e30538b1ebeecdc2bc0b9/tests/entrypoints.py) — blob `3379d775bb4ef9e9fa03015e1691be712737f2e7`
- [validate_research_record.py](https://github.com/lostlight530/Axiom-0/blob/bc4617200ca68560782e30538b1ebeecdc2bc0b9/validate_research_record.py) — blob `533fbc63bd8733e152c6b8932ef44d5286207b49`
- [KL scanner](https://github.com/lostlight530/Axiom-0/blob/bc4617200ca68560782e30538b1ebeecdc2bc0b9/scan_kl_divergence.py) blob `4da500e9039f62ba1af5c149ebb8b17ea7d97ca1` · [Topology scanner](https://github.com/lostlight530/Axiom-0/blob/bc4617200ca68560782e30538b1ebeecdc2bc0b9/scan_consistency.py) blob `357d2ea4fb02facfa1f568ad31c9536bd1fb4656`

## A2 Algebraic Audit

- A2 Evidence State: CONSISTENCY_CHECK_PASS_WITHIN_SCOPE
- Executed `python -B scan_kl_divergence.py` then `python -B scan_consistency.py` against pinned source, both exit 0 at 16:17:05–06Z
- D_KL identity=0.0 nats; renormalized identity=0.0 nats; positive support mismatch=infinity
- `KL_EVIDENCE={"contract":"kl_divergence","failures":[],"observations":[{"case":"identity","d_kl":0.0,"expected":0.0,"within_tolerance":true},{"case":"renormalized_identity","d_kl":0.0,"expected":0.0,"within_tolerance":true}],"status":"passed","support_mismatch":"infinity"}`
- `AXIOM_CONSISTENCY_EVIDENCE={"adr_count":16,"adr_index":"ADR/INDEX.md","contract":"axiom_document_topology","contract_version":"2026-08-28","failures":[],"methodology_count":15,"methodology_index":"METHODOLOGY/INDEX.md","status":"passed"}`

## A3 Sandbox Stress Test

- Actual existing command `python -B -m tests.entrypoints repeat --count 100`, exit 0, output `{"case":"repeat","status":"passed"}`; the entry point completes 100 fresh fixed-fixture invocations and asserts one canonical payload-string digest
- Executions: 100; Successes: 100; Failures: 0; 100 / 100 specified executions passed for that fixed repeat predicate only
- Independent finite probe executed at 16:17:16Z: initialize fresh orchestrator with fixed constructed metrics cpu=1, memory=1, queue_depth=100, default threshold 0.05, and timestamp label `2027-01-01-fixed-constructed`. First call input `{"distribution":[1,0,0],"request":"fixed"}`; catch RuntimeError; then invoke reuse and fresh paths with identical good input `{"distribution":[1,2,7],"request":"fixed"}`.

| Observation | Actual result |
| --- | --- |
| Rejected divergent input D_KL | 2.302585092994046 nats; RuntimeError: coherence divergence exceeded the configured limit |
| Engine after rejected input | LIQUID; one successful morph-history row retained |
| Good input reused engine | GAS, changed=true, 10 completed events, KL=0.0 |
| Good input fresh engine | LIQUID, changed=true, 10 completed events, KL=0.0 |
| Identical good input digest | `cafd287d7079654b449844109e155a15def2cb3cd459ace7eec86ae2b4dcd7c1` |
| Finite probe check | six explicit gate/outcome assertions, exit 0 |

These are constructed current-source controls, not operational events: same future input identity and successful KL outcome do not identify preceding state history. The late rejection did not return a normal successful trace, yet the local earlier morph remained committed. This distinguishes pipeline-level rejection from a transaction spanning all stages, without asserting an external effect happened.

Existing full suite `python -B -m unittest discover -s tests -v`: 40 tests, exit 0. Do not infer a production rollback guarantee, independent replication or universal zero divergence.

## A4 Topology and Index Alignment

The A2 topology result and `python -B code_compliance.py` at 16:18:25Z both passed scoped checks. Source blobs listed above match the pinned Git object identities. A read-only local checkout status identified one preexisting CRLF/LF normalization difference in the October 27 historical manifest; it is not included in this delivery and does not affect the fixed source code tested. The candidate adds only the canonical existing Daily path `RESEARCH/daily/2027-01-01-pipeline-manifest.md`, without rewriting any archive or running A5/A6. The actual observation is a partial January 1 logical day, not a complete natural period.
