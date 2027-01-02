# Plasma Daily — 2027-01-03 / Adjacent floating-point boundaries and priority

## ZECP Metadata

- **Date (UTC):** 2027-01-03 — filename logical identity Asia/Shanghai; execution 2027-01-02T16:03Z, report prepared 2027-01-02T16:04:49.126Z
- Source main `1484a1673cd99c5ac3eaa5c08a8291ec18f1d9ba`; CPython 3.12.16; exact public source loaded into Python modules in an isolated process, no persisted checkout, no scheduled producer impersonation
- Pipeline Status: PARTIAL — native local controls; external scientific validation not established; W53 WEEK_IN_PROGRESS and January MONTH_OPEN

## A1 Digital Archaeology

Question: does the implemented coherence gate accept equality and reject the adjacent lower limit, and how does morph priority behave when load and entropy disagree? Jan2 established normalized equivalence with differing input digests; this probe concerns a different comparison boundary.
- [CODE/contracts.py](https://github.com/lostlight530/Axiom-0/blob/1484a1673cd99c5ac3eaa5c08a8291ec18f1d9ba/CODE/contracts.py) — blob `5ef0e0e6304482117c80d0d545e364c6beb95034`
- [CODE/liquid_morphing.py](https://github.com/lostlight530/Axiom-0/blob/1484a1673cd99c5ac3eaa5c08a8291ec18f1d9ba/CODE/liquid_morphing.py) — blob `e66ec0067f2ce3d9a1b2671cd99b9f74a2b49f57`
- [CODE/nexus_core.py](https://github.com/lostlight530/Axiom-0/blob/1484a1673cd99c5ac3eaa5c08a8291ec18f1d9ba/CODE/nexus_core.py) — blob `fd54776a5f2e607bf8c146b90901f851f49928fc`
- [tests/entrypoints.py](https://github.com/lostlight530/Axiom-0/blob/1484a1673cd99c5ac3eaa5c08a8291ec18f1d9ba/tests/entrypoints.py) — blob `3379d775bb4ef9e9fa03015e1691be712737f2e7`

## A2 Algebraic Audit

- A2 Evidence State: CONSISTENCY_CHECK_PASS_WITHIN_SCOPE

For P=(0.2,0.3,0.5), Q=(0.1,0.2,0.7), repository kl_divergence returns 0.09203285023383187 nats. At the same P and Q, each fresh orchestrator uses a configured limit equal to the immediate predecessor, exact value, or immediate successor (Python math.nextafter). Actual outcomes:

| Limit | Return | Completed stage count |
|---|---|---:|
| 0.09203285023383186 | RuntimeError | Not exposed by exception |
| 0.09203285023383187 | accepted | 10 |
| 0.09203285023383188 | accepted | 10 |

The strict greater-than comparison rejects only the lower limit in this fixture. The equality is machine equality for these calculated floating values, not a proof of exact-real arithmetic or stability across numerical implementations.

## A3 Sandbox Stress Test

Actual tests.entrypoints.run_case('repeat',100) executed without exception: Executions: 100; Successes: 100; Failures: 0; 100 / 100 specified executions passed for the fixed canonical-payload predicate. Four fresh SystemMetrics / evaluate_morph calls returned as follows:

| CPU fraction | Queue depth | Entropy | Load score | Target |
|---:|---:|---:|---:|---|
| 0 | 0 | 0.30 | 0.0 | none |
| 0 | 0 | 0.30000000000000004 | 0.0 | PLASMA |
| 1 | 100 | 0.30 | 1.0 | LIQUID |
| 1 | 100 | 0.31 | 1.0 | PLASMA |

All mapped assertions passed, process exit 0. The greater-than entropy check takes precedence over load for the last case. These are operational labels, not physical phases; the metric values are explicitly synthetic. No universal safety, rollback, concurrency, or physiological claim follows.

## A4 Topology and Index Alignment

Fixed source path identities retained above. Native repeat and two finite probes executed. Complete repo suite/index scanner NOT_EXECUTED in this in-memory process; separate applicable PR validation must be independently observed. No existing records, implementation, schedules or period outputs changed; A5/A6 NOT_DUE.
