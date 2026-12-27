# Plasma Daily — 2026-12-28 / Failure history does not identify compensation of hook effects

## ZECP Metadata
- **Date (UTC):** 2026-12-28 (legacy canonical record identity; logical Asia/Shanghai 2026-12-28, actual UTC execution 2026-12-27T17:04:19Z)
- Producer: Relay, human-authorized prospective Native substitute; not scheduled native runner
- Pinned main `d4d43e272126de5ee28bd6e402e42dd0f025cc02`; tree `46257b87f76f97f66379e15e6ff7c88bb8fdbcd4`; CPython 3.12.16 on isolated temporary exact Git-byte fixture
- Pipeline Status: PARTIAL — bounded local checks and 100 reference executions completed; external scientific validation not established
- Source retrieval and byte verification preceded actual execution; no separately retained acquisition timestamp, no external data or production access

## A1 Digital Archaeology

Question: does failure of a direct morph transition imply all hook effects are compensated or that the recorded error always identifies the failure category? Dec27 varied later accepted calls after an earlier rejection. Today directly compare success, validation RuntimeError, validation-raised CancelledError and same-state no-op. The cancellation is deliberately raised inside the authored hook, not an observed external task cancellation.

Source: [liquid_morphing.py](https://github.com/lostlight530/Axiom-0/blob/d4d43e272126de5ee28bd6e402e42dd0f025cc02/CODE/liquid_morphing.py) blob `e66ec0067f2ce3d9a1b2671cd99b9f74a2b49f57`; [nexus_core.py](https://github.com/lostlight530/Axiom-0/blob/d4d43e272126de5ee28bd6e402e42dd0f025cc02/CODE/nexus_core.py) blob `fd54776a5f2e607bf8c146b90901f851f49928fc`. Every source file used and all 33 ADR/methodology index/member files were individually obtained and Git SHA-1/byte-size recomputed before execution.

## A2 Algebraic Audit

- **A2 Evidence State:** CONSISTENCY_CHECK_PASS_WITHIN_SCOPE
- Actual `python -B scan_kl_divergence.py` and `python -B scan_consistency.py`, separately ordered, both exit 0, actual UTC within 2026-12-27T17:04:19Z
- KL_EVIDENCE={"contract":"kl_divergence","failures":[],"observations":[{"case":"identity","d_kl":0.0,"expected":0.0,"within_tolerance":true},{"case":"renormalized_identity","d_kl":0.0,"expected":0.0,"within_tolerance":true}],"status":"passed","support_mismatch":"infinity"}
- AXIOM_CONSISTENCY_EVIDENCE={"adr_count":16,"adr_index":"ADR/INDEX.md","contract":"axiom_document_topology","contract_version":"2026-08-28","failures":[],"methodology_count":15,"methodology_index":"METHODOLOGY/INDEX.md","status":"passed"}

Diagnostic hypothesis: every unsuccessful transition compensates earlier hook effects and records an error category. Use fresh engine for each control, asynchronous prepare records one list marker, validation either succeeds, raises RuntimeError, or raises asyncio.CancelledError. Same-state no-op requests SOLID instead of LIQUID. Catch errors outside shift and inspect history/state.

| Condition | Return / exception | State | Prepare markers | History success / error_type |
|---|---|---|---:|---|
| success | true | LIQUID | 1 | true / absent |
| ordinary failure | RuntimeError | SOLID | 1 | false / RuntimeError |
| cancellation-shaped exception | CancelledError | SOLID | 1 | false / absent |
| no-op | false | SOLID | 0 | no history row |

Three assertions passed. The negative cases falsify total compensation and universal error classification for this hook fixture. The scoped numerical and topology scanner passes do not independently establish the hook behavior. No production callback or effect was invoked.

## A3 Sandbox Stress Test

- Executions: 100
- Successes: 100
- Failures: 0
- 100 / 100 specified executions passed

Actual sequential fresh AxiomOrchestrator instances, input distribution [0.2,0.2,0.6], observed 100 distinct run IDs, one input digest, ten events each, unique KL value 0.04613902821563412 nats. Three diagnostic assertions and four hook controls excluded from the stress-run denominator. Complete per-run stdout bytes not retained; no latency, concurrency, or independent scientific replication claim.

## A4 Topology and Index Alignment

Both scanners passed their fixed scope; original source documents, W52 synthesis and historical evidence unchanged. Current index navigation points at this single new dated record, not an inferred original scheduled production. Full repository unit suite NOT_EXECUTED; external scientific verification NOT_EXECUTED. December MONTH_OPEN. Protected Paths: Unmodified outside the explicitly authorized current Daily manifest and navigation entry.
