# Plasma Daily Pipeline — 2026-12-01 / executable evidence recovered locally

## Identity and scope
- Canonical chain: axiom/plasma/A1 → A2 → A3 → A4; Daily 2026-12-01 Asia/Shanghai.
- Producer: Codex / GPT_NATIVE / HUMAN_REQUESTED / NOT_JULES_REPLAY.
- Exact base main: ddcc35d18e82a1412cc0c1c9c69b13861efc4bea.
- Run identity: axiom/plasma/20261201/local-reference-execution.
- Repository contracts: RESEARCH/daily/README.md and AUTOMATION/CONTRACT.md, read at exact base.
- Status: LOCAL_REFERENCE_STAGES_EXECUTED / NO_PRODUCTION_CERTIFICATION.
- Previous DNS-blocked November 30 execution remains unchanged. This is a new run, not historical backfill.

## A1 — source and input recovery
- Re-read [ADK PR 8448](https://github.com/google/adk-python/pull/8448), exact proposed head ab45fac81d055e594624120bfaee08200ec5f687. It remains unmerged at this observation.
- Its proposed position-aware traversal keeps schema instance data distinct from schema keywords. Author regression/tox statements remain author evidence, not executed ADK tests.
- Counterexample: instance data with type=invoice must not be treated as schema type normalization. Typed position, not matching spelling alone, defines the intended operation.
- New local execution uses the repository's own explicit synthetic inputs, not external research data or an ADK reproduction.
- KL scanner inputs are its existing CASES plus support mismatch. A3 inputs are exactly {"distribution":[0.1,0.2,0.7]} and {"distribution":[1,0,0]}.
- No source registry, SPEC, ADR, methodology, dependency or formal data mutation.

## A2 — actual independent scanners
Environment: Windows sandbox, Python 3.12.14; existing source at base above. Both commands used python -B -X utf8, preventing bytecode artifacts.
1. python -B -X utf8 scan_kl_divergence.py: exit 0.
2. python -B -X utf8 scan_consistency.py: exit 0.
Actual stdout:
```text
KL contract: passed
KL_EVIDENCE={"contract":"kl_divergence","failures":[],"observations":[{"case":"identity","d_kl":0.0,"expected":0.0,"within_tolerance":true},{"case":"renormalized_identity","d_kl":0.0,"expected":0.0,"within_tolerance":true}],"status":"passed","support_mismatch":"infinity"}
AXIOM_CONSISTENCY_EVIDENCE={"adr_count":16,"adr_index":"ADR/INDEX.md","contract":"axiom_document_topology","contract_version":"2026-08-28","failures":[],"methodology_count":15,"methodology_index":"METHODOLOGY/INDEX.md","status":"passed"}
repository structural consistency: passed within documented scope
```
JSON is whitespace-normalized from actual stdout; values unchanged. No stderr emitted by either command.
KL unit: natural-log nats. The two identity cases are not measured research distributions. Support mismatch infinity is an expected negative boundary, not a swallowed failure.
Topology proves indexed minimum sections over 16 ADR and 15 methodology files, not semantic truth.

## A3 — actual bounded reference execution
Executed at 2026-12-01T03:07:16.346002Z using existing CODE.nexus_core.AxiomOrchestrator, after both A2 exit codes were zero.
Reproduction body, executed through python -B -X utf8 -c:
```python
import asyncio, json
from CODE.nexus_core import AxiomOrchestrator
async def main():
    outcomes = []
    for payload in ({"distribution": [0.1, 0.2, 0.7]}, {"distribution": [1, 0, 0]}):
        try:
            result = await AxiomOrchestrator().run_continuum(payload)
            outcomes.append(("COMPLETED", result))
        except Exception as exc:
            outcomes.append(("REJECTED", type(exc).__name__, str(exc)))
    print(outcomes)
asyncio.run(main())
```
Actual containing command exited 0; stdout contained one successful result and one captured rejection; stderr empty.
- Identity completed T-01 through T-10, KL 0.0 nats versus configured limit 0.05.
- Input digest: 59ecd7e9065f85e3e526f0ac80728aaf438b2ea1720bac57278638f03b33e0db.
- Returned run ID: d49fdf423d1205abe066c02f60e88c484c8db41452c5aee4ba6ce53ceb002110.
- Divergent input was rejected with RuntimeError: coherence divergence exceeded the configured limit.
- Count: two constructed reference attempts, one completion, one expected rejection. This is not 100/100, deployment health or a formal production acceptance.
- Default SystemMetrics are fixture defaults, not measured CPU, memory or production load.

## A4 — repository/index alignment
The actual consistency command above checked current ADR/INDEX.md and METHODOLOGY/INDEX.md; no alignment change required.
A4 reuses that exact structural observation, not a second independent scan. No new topology implementation or index write.
The selected two-case reference exercise is not the entire project's scientific validation or an upstream ADK execution.

## EVIDENCE_DELTA and Counterevidence Gate
- NEW_EVIDENCE: actual KL/topology commands and bounded native reference execution at pinned local revision.
- CORRECTED_INTERPRETATION: prior worktree acquisition failure is historical; current local availability enables a new run only.
- UNCHANGED_BOUNDARY: fixture KL != empirical distribution quality; document topology != architecture semantics.
- NEW_COUNTEREVIDENCE: divergent distribution is rejected; zero process exit does not mean both attempted inputs completed.
- UNKNOWN_RETAINED: deployment, external data, real load, ADK compatibility, scientific/general determinism.
- NEXT_RETEST_CONDITION: explicit authorized production-like input and environment, independent outcome oracle and retained receipts.

## Delivery
One Daily manifest; no tests, runtime, Actions, scheduler, data or history modified.
Weekly W48 is a separate existing artifact; W49 OPEN. November natural-month audit is not created or certified by this Daily.
Local execution is not GitHub CI. Draft PR awaits maintainer review.
