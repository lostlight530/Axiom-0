# Plasma Daily Pipeline — 2026-12-11 / Explicit operands and tolerance

## Identity
Task: axiom/plasma/A1–A4. Producer: Codex / GPT_NATIVE / HUMAN_REQUESTED.
Base main: 991e597efeaf4aa036821f35b24ec1a9a33e8571. Actual execution: 2026-12-11T00:43:18.356617+00:00.
Scope: current unchanged reference code, local sequential executions; not an external scientific protocol.

## A1 — recover and specify the question
Yesterday's manifest lacked explicit scaling operands and aggregate denominator. Today's new run supplies both, without rewriting yesterday or claiming its execution retroactively.
Primary implementation: [CODE/contracts.py](https://github.com/lostlight530/Axiom-0/blob/991e597efeaf4aa036821f35b24ec1a9a33e8571/CODE/contracts.py), current Git blob 5ef0e0e6304482117c80d0d545e364c6beb95034, freshly matched locally against remote tree.
Hypothesis: these three specified rescalings satisfy relative tolerance 1e-12, absolute tolerance 1e-15 against reference 0.0461390282156339. This is not bitwise equality, and was fixed in the local runner before execution.

## A2 — scans
Command: python -B -X utf8 scan_kl_divergence.py; exit 0
```text
KL contract: passed
KL_EVIDENCE={"contract": "kl_divergence", "failures": [], "observations": [{"case": "identity", "d_kl": 0.0, "expected": 0.0, "within_tolerance": true}, {"case": "renormalized_identity", "d_kl": 0.0, "expected": 0.0, "within_tolerance": true}], "status": "passed", "support_mismatch": "infinity"}
```
Stderr: empty

Command: python -B -X utf8 scan_consistency.py; exit 0
```text
AXIOM_CONSISTENCY_EVIDENCE={"adr_count": 16, "adr_index": "ADR/INDEX.md", "contract": "axiom_document_topology", "contract_version": "2026-08-28", "failures": [], "methodology_count": 15, "methodology_index": "METHODOLOGY/INDEX.md", "status": "passed"}
repository structural consistency: passed within documented scope
```
Stderr: empty
Both exits 0; no downstream bypass.

## A3 — actual bounded execution
Command: python -B -X utf8 execute_native.py axiom, using blob-matched input module root.
100 sequential invocations of AxiomOrchestrator.run_continuum with distribution [0.2,0.2,0.6]. Each returned ten completed events. Success 100, failures 0, failed indices []. These are repetitions of one authored reference input, not 100 independent experiments.
Observed KL in all 100: 0.04613902821563412; configured orchestration limit 0.05.

| Factor | Exact p operands | Exact q operands | KL | Binary64 | Tolerance |
|---|---|---|---|---|---|
| 1e-299 | [2e-300,2e-300,5.999999999999999e-300] | [1e-300,2e-300,6.999999999999999e-300] | 0.04613902821563415 | 0x1.79f88e282bfd8p-5 | true |
| 1 | [0.2,0.2,0.6] | [0.1,0.2,0.7] | 0.04613902821563412 | 0x1.79f88e282bfd4p-5 | true |
| 1e+308 | [2.0000000000000002e+307,2.0000000000000002e+307,6e+307] | [1.0000000000000001e+307,2.0000000000000002e+307,6.999999999999999e+307] | 0.04613902821563412 | 0x1.79f88e282bfd4p-5 | true |
The finite-precision difference remains visible. No general scaling theorem, overflow coverage or deployed stability follows.

## A4 — navigation and custody
The live INDEX.md receives today's link. Root PATCH_INDEX.md does not exist; INDEX identifies its archived legacy proposal, which is not recreated or rewritten.
Validation: scanners executed at the unchanged source baseline; target path and index link checked against current tree/candidate set. Documentation-only append does not change tested runtime.

## Evidence delta and boundaries
NEW_EVIDENCE: explicit operands, predetermined tolerance and a retained 100-run denominator.
CORRECTED_INTERPRETATION: tolerance agreement is weaker than identical bits; repeated reference success is not a convergence proof.
UNKNOWN_RETAINED: external protocol, environment diversity, fault injection and independent reproduction.
NEXT_RETEST_CONDITION: separately specify malformed/disjoint support, stress and external protocol inputs before broadening claims.
W50 and December OPEN. No dependencies, archived research, host workflow or permissions changed.

## Explicit missing-data ledger — same-day clarification
Execution environment: bundled CPython on local Windows; unchanged blob-matched repository modules. The actual executable, argv, stdout/stderr and source identities are retained in the local execution receipt. No remote Linux or vendor runtime is claimed.
Mean elapsed time: NOT_MEASURED in the original 100-execution procedure.
Full per-run output SHA256: NOT_RETAINED; the original receipt keeps event counts and KL observations, not complete timestamp-bearing result objects.
These missing measurements are not filled from a later rerun, wall-clock estimate or a newly hashed summary. A summary hash would identify that summary only, not prove custody of discarded original outputs.
Formal external pipeline and scientific validation remain PARTIAL / NOT_EXECUTED. The observed two scanner passes and 100 specified reference successes remain valid within their original scope.
This clarification adds no execution, independent experiment, retrospective receipt, original PR additions or archived-history rewrite. Future timed/digested executions require a separate actual run identity.
