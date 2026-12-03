# Plasma Daily Pipeline — 2026-12-03

- Canonical identity: axiom/plasma/A1→A2→A3→A4; producer Codex; Asia/Shanghai.
- Source base main: 9e9bf9fef440fe5062e93943f60f43be2bf01b1c.
- Execution: 2026-12-03T04:53:07.228510+00:00; Python 3.12.16.
- State: BOUNDED_REFERENCE_EXECUTED / NOT_PRODUCTION_CERTIFICATION.
- Delivery: candidate at authoring; final merge/retention recorded separately.

## A1 — source and inputs
[Daily contract](README.md) governs the four stages.
Six local CODE/scanner files match current remote blobs after LF normalization.
The retained whole worktree is not asserted to be clean current main.
Inputs: [0.1,0.2,0.7], [0,0,1], and malformed [0.1,0.2].
These are constructed inputs, not external research samples.
[SDK PR6365](https://github.com/openai/openai-agents-python/pull/6365) is a source analogy for enforcing bounds before materialization; no SDK integration is claimed.

## A2 — actual independent checks
Command: python -B -X utf8 scan_kl_divergence.py; exit 0.
Identity and renormalized-identity KL = 0 nats; support mismatch = infinity, expected.
Command: python -B -X utf8 scan_consistency.py; exit 0.
axiom_document_topology contract 2026-08-28: ADR 16, methodology 15, failures [].
KL and topology are separate predicates, not two independent scientific replications.

## A3 — actual bounded executions
Command harness imports AxiomOrchestrator and invokes run_continuum three times.
- Attempt 1: {"distribution":[0.1,0.2,0.7]} → COMPLETED / T-01..T-10 completed, KL 0 nats.
- Attempt 2: {"distribution":[0,0,1]} → EXPECTED_REJECTION / RuntimeError: coherence divergence exceeded the configured limit.
- Attempt 3: {"distribution":[0.1,0.2]} → EXPECTED_REJECTION / ValueError: distribution must contain three numeric weights.
Completed run ID: d34a7f247c1ef770cc501ad4798d5a65c7f214c19d438959b99e0d7eec8ebd06.
One completed attempt and two expected rejections; containing command exit 0.
The malformed shape is rejected before full pipeline completion.
No 100/100 claim, real model evaluation or production benchmark.

## A4 — topology and period alignment
Reuse the exact A2 topology output, not an additional execution.
No index/source repair justified by current checks.
Default SystemMetrics are fixture values, not measured host telemetry.
December 2 and 3 are distinct bounded local invocations, not a controlled repeatability result, causal improvement or independent external reproduction.
W49 (Nov30–Dec6) and December remain OPEN.
Historical failed acquisitions remain unchanged.
No runtime/schema/dependency/Actions/formal-data/history edits.

## Documentary clarification — 2026-12-03

The original execution above is unchanged; the following compares retained inputs, not a new run or benchmark.

| Execution date | Recorded Python | A3 constructed input population | Recorded outcomes |
| --- | --- | --- | --- |
| [Dec01](2026-12-01-pipeline-manifest.md) | 3.12.14 | [0.1,0.2,0.7]; [1,0,0] | One completion; one expected RuntimeError |
| [Dec02](2026-12-02-pipeline-manifest.md) | 3.12.16 | [0.1,0.2,0.7]; [1,0,0] | One completion; one expected RuntimeError |
| Dec03 | 3.12.16 | [0.1,0.2,0.7]; [0,0,1]; malformed [0.1,0.2] | One completion; expected RuntimeError and ValueError |

Dec03 changes both the divergent input and the number/type of negative controls. Equal KL or topology summaries cannot isolate an application-revision effect or supply a three-day success rate. The unchanged positive input is one control, not a shared population of real-world tasks.

The recorded Dec03 harness calls `asyncio.run(AxiomOrchestrator().run_continuum(payload))` separately for each input and catches only ValueError/RuntimeError for these controls. Scanner stdout/stderr were captured separately; both scanner stderr strings were empty. A4 reuses the A2 topology observation and adds no fourth execution. No new benchmark, model/provider invocation or rerun occurred during this documentary clarification.
