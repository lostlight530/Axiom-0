# Plasma Daily Pipeline — 2026-12-05

- Canonical identity: axiom/plasma/A1→A2→A3→A4; Codex; Asia/Shanghai.
- Authoring/delivery base main: b320cc71cc848bdb7eeaec4b51f9d7611983a0c0.
- Actual wrapper start: 2026-12-05T02:37:33.903895+00:00; Python 3.12.16; SQLite 3.53.1.
- Status: BOUNDED_REFERENCE_EXECUTED, not production or external reproduction.

## A1 — source and input
Six CODE/scanner LF-normalized blobs match the fresh Dec05 remote baseline and remain the same in today's refreshed main tree.
The retained whole sandbox is not asserted to be a clean current-main worktree.
Constructed inputs: [0.1,0.2,0.7], [0,0,1], malformed [0.1,0.2].
Source lead: [ADK per-item replay policy](https://github.com/google/adk-python/commit/b454d287d4695307b3584bbc8361eb686f157241).
A copied wrapper can change item replay policy; that source motivates a boundary, not validation of this local implementation.

## A2 — separately executed scanners
python -B -X utf8 scan_kl_divergence.py: exit0, stderr empty.
KL contract: identity and renormalized identity 0 nats; support mismatch infinity as expected.
python -B -X utf8 scan_consistency.py: exit0, stderr empty.
axiom_document_topology / 2026-08-28: ADR16, methodology15, failures [].
These are independent predicates, not independent scientific replications.

## A3 — actual bounded executions
Each input invokes asyncio.run(AxiomOrchestrator().run_continuum(payload)) separately.
[0.1,0.2,0.7]: COMPLETED, T-01..T-10, KL0 nats.
[0,0,1]: expected RuntimeError, configured divergence exceeded.
[0.1,0.2]: expected ValueError, three weights required.
Completed run ID: c78dcdcdc89b71fd15943e0ab842f7e331f624049ce94ddc7374605ed9f3b2fc.
Containing command exit0; one completion and two expected rejections, not100/100.
No provider, SDK, MCP server or external effect executed.

## A4 — repository alignment
Reuse the exact A2 topology result; this is not another scanner execution.
No index repair demonstrated by these checks.
Compared with Dec04, this is a new execution of the same constructed controls, not a novel input population or controlled performance trend.
Equal outcome classes do not prove independent reproduction or exactly-once external effects.
W49 and December OPEN; historical failed acquisitions remain unchanged.
No runtime, formal data, dependencies, archive, Actions, schedule or frontend changes.

## Same-day cloud contract refinement

Supplement producer: ChatGPT cloud reviewer; this is a static interpretation of the current repository contract, not a second Plasma pipeline execution. The original Codex run ID, inputs and outcomes remain fixed.

The [exact contracts.py](https://github.com/lostlight530/Axiom-0/blob/8e7023f7c428c59060048ce517e1bce6cda8eae6/CODE/contracts.py) (blob 5ef0e0e6304482117c80d0d545e364c6beb95034) normalizes distributions, rejects booleans/non-numeric values and non-finite/negative entries, rejects zero mass and unequal lengths, and evaluates directional KL. Zero left mass contributes no term; positive left mass paired with zero right mass returns infinity. Tiny numerical residuals below the implemented tolerance are mapped to zero.

| Proposed negative/control vector | Expected predicate from source (not executed here) |
| --- | --- |
| P=[1,0], Q=[0,1] | positive-P / zero-Q support mismatch, infinity |
| P=[0,1], Q=[0.5,0.5] | finite positive directional KL |
| P=[1,2], Q=[2,4] | equal normalized distributions, zero within tolerance |
| P=[0,0], Q=[1,1] | reject zero mass |
| P=[True,1], Q=[1,1] | reject boolean, not numeric probability |
| P=[1,2], Q=[1,2,3] | reject unequal dimensions |

The two-element examples target the pure KL contract, not the orchestrator's three-weight input contract. This distinction prevents a valid primitive test from being counted as a formal A3 pipeline run. KL=0 concerns normalized vectors, not equivalence of invocation identity, task traces or effect histories.

The [automation contract](https://github.com/lostlight530/Axiom-0/blob/8e7023f7c428c59060048ce517e1bce6cda8eae6/AUTOMATION/CONTRACT.md) requires revision, command, environment and output evidence. Current source inspection does not add missing original raw receipts or establish a clean full worktree. These proposed cases are NOT_EXECUTED in this supplement; retain BOUNDED_REFERENCE_EXECUTED for the original run only. No A4 rerun, external reproduction, new daily identity or runtime modification.

### Dec01–05 reference-control comparability / same-day cloud continuation

Original per-day manifest receipts and the Dec03 cloud clarification #597 and Dec04 relation refinement #601 are preserved. The following is a comparison of existing executed populations, not a new Plasma pipeline or benchmark.

| Owning manifest | A3 control population | Recorded outcome classes |
| --- | --- | --- |
| [Dec01](2026-12-01-pipeline-manifest.md) | [0.1,0.2,0.7]; [1,0,0] | one completion, one expected RuntimeError |
| [Dec02](2026-12-02-pipeline-manifest.md) | same two vectors | one completion, one expected RuntimeError |
| [Dec03](2026-12-03-pipeline-manifest.md) | [0.1,0.2,0.7]; [0,0,1]; [0.1,0.2] | one completion, RuntimeError, ValueError |
| [Dec04](2026-12-04-pipeline-manifest.md) | same three Dec03 controls | one completion, two expected rejections |
| Dec05 | same three Dec03 controls | one completion, two expected rejections |

Thirteen recorded A3 attempts across five separate local windows: five completions of the fixed positive control, five expected divergence rejections and three expected malformed-input rejections. This is a descriptive count of intentionally selected control attempts, not a 5/13 success rate or thirteen independent trials. Dec01 Python3.12.14 differs from Dec02–05 Python3.12.16; base revisions differ. A2 KL and topology predicates and A4 reuse of topology are not additional A3 attempts.

The next matched repeatability study should pin exact raw and executed source bytes, dependency versions, config/threshold, identical positive and negative population and run IDs; compare outcome classes and exact traces before claiming a revision effect. A deliberate same-normalized-input/different task metadata control would separate KL invariance from task/effect equivalence. Proposed only, NOT_EXECUTED here. Preserve all historical acquisition failures and current bounded results; no claim of clean whole-worktree, external SDK run, new stage, periodic credit or production readiness.

## Provenance field correction — actual review 2026-12-06

The original field labelled Base main named a later authoring/delivery revision, not the revision available at wrapper start.
Execution source baseline: e331bf272a38cb7506950c93bed8205deb7657f9.
Original execution timestamp, run ID, inputs and result are unchanged.
The Dec05 initial remote-baseline receipt and source blob comparisons identify the execution source; the later A1 merge cannot travel backward in time.
The original mistaken label remains recoverable in Git history; this correction adds no execution or replication credit.
Subsequent source equality is proved per imported blob, not by treating the whole retained sandbox as a clean checkout.
