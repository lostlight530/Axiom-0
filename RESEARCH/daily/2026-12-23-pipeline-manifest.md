# Plasma Daily — 2026-12-23 / A reported zero does not establish identical distributions

## ZECP Metadata
**Date (UTC):** 2026-12-23
Logical date: Asia/Shanghai
Actual observation UTC: 2026-12-23T04:20:15.427419Z–2026-12-23T04:20:33.081862Z
Producer: Relay / human-requested GPT Native prospective research
Source main: `ff0e88ecd0d4c2f5055bc40661654ad905754273`
Pipeline Status: PARTIAL
Environment: CPython 3.12.16, single-process reference clone

## A1 Digital Archaeology

Question: can an exact zero-limit gate distinguish sufficiently small but unequal distributions when its input numerical contract maps residuals below 1e-15 to zero?

Pinned [contracts.py](https://github.com/lostlight530/Axiom-0/blob/ff0e88ecd0d4c2f5055bc40661654ad905754273/CODE/contracts.py) blob `5ef0e0e6304482117c80d0d545e364c6beb95034` and [nexus_core.py](https://github.com/lostlight530/Axiom-0/blob/ff0e88ecd0d4c2f5055bc40661654ad905754273/CODE/nexus_core.py) blob `fd54776a5f2e607bf8c146b90901f851f49928fc`

Set reference q=(0.1,0.2,0.7), p=(0.1+2^-k,0.2-2^-k,0.7), change only k and keep divergence_limit=0 for the five boundary cases below. Hypothesis: nonzero differences may be mapped to returned zero and admitted despite strictly positive reference divergence. No empirical external data is used; these are authored binary64 weights. Decimal reference normalizes Decimal.from_float values separately at 80-digit precision and sums p_i*ln(p_i/q_i), not a second call into the native implementation

## A2 Algebraic Audit

- A2 Evidence State: CONSISTENCY_CHECK_PASS_WITHIN_SCOPE
- Actual `python scan_kl_divergence.py` exit 0; identity 0.0, renormalized identity 0.0, support mismatch infinity, failures=[]
- Actual `python scan_consistency.py` exit 0; `AXIOM_CONSISTENCY_EVIDENCE={"adr_count":16,"adr_index":"ADR/INDEX.md","contract":"axiom_document_topology","contract_version":"2026-08-28","failures":[],"methodology_count":15,"methodology_index":"METHODOLOGY/INDEX.md","status":"passed"}`; scanner blob `357d2ea4fb02facfa1f568ad31c9536bd1fb4656`
- D_KL = 0.0 nats for scanner identity, and diagnostic values below are also in nats, no general equivalence inferred

| k | Exact binary64 input p (decimal repr) | Native KL | Decimal reference rounded for display | Actual gate result |
| --- | --- | ---: | ---: | --- |
| 24 | 0.10000005960464478,0.19999994039535524,0.7 | 2.6645349944025797e-14 | 2.664534994402698e-14 | EXPECTED_REJECTION |
| 25 | 0.1000000298023224,0.19999997019767762,0.7 | 6.661337816878694e-15 | 6.661337816878768e-15 | EXPECTED_REJECTION |
| 26 | 0.1000000149011612,0.19999998509883882,0.7 | 1.6653344988874266e-15 | 1.665334495578709e-15 | EXPECTED_REJECTION |
| 27 | 0.1000000074505806,0.19999999254941941,0.7 | 0.0 | 4.163336290645552e-16 | COMPLETED, 10 events |
| 28 | 0.1000000037252903,0.1999999962747097,0.7 | 0.0 | 1.040834079123736e-16 | COMPLETED, 10 events |

The native reported zero is the defined numerical projection, not a proof of exact algebraic equality. Three rejected inputs returned the actual RuntimeError text `coherence divergence exceeded the configured limit`. The two admitted inputs returned coherence {kl_nats:0.0,limit:0.0}. No external correctness or portability claim is made

Separate two-category controls p=(0.5,0.5), q=(0.5+d,0.5-d), tested d=0,2^-24,2^-25,2^-26,2^-27. Actual results 0,7.105427350983557e-15,1.776356836091528e-15,0,0 respectively, with high-precision values 0,7.105427357601052e-15,1.776356839400254e-15,4.440892098500628e-16,1.110223024625157e-16. This corroborates a representation threshold in a second authored family, not an independent implementation of the native gate

Unlike Dec20 ratio overflow, Dec21 summation overflow and Dec22 normalization underflow, here all masses remain positive and finite and normalization succeeds. The numerical clamp becomes material specifically when a downstream consumer equates zero output with identity

## A3 Sandbox Stress Test

Executions: 100
Successes: 100
Failures: 0
100 / 100 specified executions passed
A3_EXECUTION_EVIDENCE_RETAINED

Separate standard reference control, sequential new AxiomOrchestrator instances, input distribution [0.2,0.2,0.6], configured default limit 0.05, actual unique KL value 0.04613902821563412 and event count 10 across all 100, failed indices [], elapsed 0.006754724000018086 s measured by perf_counter. Complete per-run output bytes were not retained; no digest claim or latency benchmark. Five diagnostic gate invocations above are excluded from this denominator. This bounded pass does not establish exact zero-limit distribution identity

## A4 Topology and Index Alignment

Actual topology contract passed within its documented scope and 39 repository unit tests passed in the temporary clone. Current daily path is the canonical YYYY-MM-DD-pipeline-manifest.md; no root index alteration is required by current daily navigation. Protected Paths: Unmodified for this candidate

The current document distinguishes explicit numerical tolerance from an assertion of distribution identity, without changing the runtime or widening its semantics. For the next review, retest with platform-specific binary64 encodings and externally declared identity predicates rather than promoting a threshold-zero observation into universal equality. W52 and December remain OPEN. Scientific replication, independent environment, and production verification are NOT_EXECUTED
