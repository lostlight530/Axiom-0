> [!NOTE]
> **Current architecture interpretation — 2026-09-18**
> - **Subject class:** `DEFINITION / IMPLEMENTATION CONTRACT`
> - **Role:** Current implementation specification: **Axiom-0 Engineering Specification**
> - **Authority:** Highest repository-native prose authority for current Axiom implementation semantics, subordinate only to directly observed current code/machine behavior when a conflict exists
> - **Current meaning:** This file owns the present mapping from project vocabulary to implemented reference mechanics and explicit non-capabilities. Use it to recover what is implemented, bounded, conceptual or absent
> - **Evidence / implementation boundary:** Specification presence does not prove a run occurred, an external claim is true, or a historical artifact consumed the current implementation
> - **Cross-document relation:** Current `CODE/**` is implementation truth; ADRs explain decisions; Methodology defines procedures; Reproducibility defines revision/run identity; Research is contextual and lower-authority for implementation facts
> - **Update trigger:** Update whenever implementation or machine contracts materially change, or when prose no longer accurately describes current behavior
> - **Preservation rule:** Existing specification history remains in this file; corrections move current interpretation forward without manufacturing earlier execution

# Axiom-0 Engineering Specification

> **Current bilingual reading note / 当前双语阅读说明（2026-11-13）**  
> **中文**：本规范描述有界 Python 参考实现，新增文档不能提高原始测试覆盖或构成未执行的能力证明；本段是文档解释补充，不替代当前实现、具体测试或历史证据  
> **English**: This specification describes bounded Python reference behavior; documentation changes do not upgrade test coverage or prove unexecuted capabilities. This is an interpretive guide, not a replacement for current code, individual tests, or dated evidence


- Version: 2026.08-r2
- Calibration: 2026-08-27
- Status: implemented reference contract
- Authority: this file describes current repository behavior; ADRs explain durable decisions; retained evidence supports revision-specific claims

## Purpose and boundary

Axiom-0 is a dependency-free Python reference for explicit transformation contracts, bounded state adaptation, numerical coherence checks, structured event output, and claim-scoped repository evidence.

The implemented repository demonstrates:

- canonical JSON serialization and stable SHA-256 digests
- validated probability-distribution normalization
- `D_KL(P||Q)` calculation with explicit support-mismatch behavior
- a ten-stage single-process reference pipeline
- heuristic state adaptation driven by explicit metrics and thresholds
- serialized state transitions with optional prepare/validate hooks
- structured event records and declared limitations
- narrow repository-side validation utilities

It is not a foundation model, autonomous safety system, authorization layer, sandbox, distributed scheduler, durable state service, database product, agent protocol runtime, or proof of deterministic cognition.

“Axiom”, “continuum”, “entropy”, “coherence”, and phase names are project vocabulary unless a concrete mathematical or measurement contract is stated.

## Repository realization map

### Executable reference core

`CODE/contracts.py` provides canonical JSON, SHA-256 content identity, probability normalization, and KL divergence.

`CODE/liquid_morphing.py` provides validated `SystemMetrics`, heuristic state selection, serialized transition commit, optional prepare/validate hooks, and transition history.

`CODE/nexus_core.py` provides `AxiomOrchestrator`, a single-process ordered T-01 through T-10 reference pipeline with run-local events.

These surfaces do not establish distributed correctness, durable workflow semantics, external authorization, or universal convergence.

## Machine-readable contract ownership

| Contract | Subject and owner | Evidence boundary |
| --- | --- | --- |
| [Claim record](schemas/claim.schema.json) | Claim identity, text, status, scope, owner, review date and disconfirming condition | Documentary declaration, not proof of claim correctness |
| [Run event](schemas/run-event.schema.json) | The T-01–T-10 event shape emitted by [the orchestrator](CODE/nexus_core.py) | Schema describes event fields, not a complete run, successful transition or whole-pipeline rollback receipt |
| [Schedule](schemas/schedule.schema.json) | Repository-owned automation input; [Automation Contract](AUTOMATION/CONTRACT.md) owns its use | Disabled [example](AUTOMATION/sample-schedule.yml), not an active scheduler or an execution receipt |

Update the specific schema only when its owning representation changes or a reproducible contract discrepancy is confirmed. [Schema tests](tests/test_schema.py) inspect declarations, closed top-level shape and the selected schedule example predicates; they do not run a Draft 2020-12 instance validator or establish producer consumption. Runtime behavior remains owned by current code and revision-bound execution evidence.

## Repository validation surfaces

Every validator has a separate contract. A result from one utility proves only the property that utility actually checks.

### `scan_kl_divergence.py`

Evaluates the implemented named KL fixtures and support-mismatch behavior.

Supported claim:

`NAMED_KL_CASE_RESULT`.

Not supported:

`REPOSITORY_WIDE_ZERO_ENTROPY`.

### `scan_consistency.py`

The structural scanner was recalibrated on 2026-08-27 after historical Daily records exposed drift between its old hard-coded contract and the canonical documentation architecture.

Current behavior:

- reads ADR membership from `ADR/INDEX.md`
- reads Methodology membership from `METHODOLOGY/INDEX.md`
- requires index/document topology to agree
- checks minimum current ADR sections: context, decision, evidence/verification boundary
- checks minimum current Methodology sections: inputs, procedure, outputs, evidence/verification boundary

It no longer hard-codes a 15 ADR / 14 Methodology count.

Supported claim after a success:

`CURRENT_DOCUMENT_TOPOLOGY_AND_MINIMUM_SECTION_CONTRACT_SATISFIED`.

It does not establish architecture semantics, implementation correctness, scientific truth, safety, or convergence.

Historical failures from the pre-repair scanner remain historical evidence and are not retroactively changed.

### `code_compliance.py`

Scans declared Python targets for an explicit set of prohibited source patterns. Absence of those patterns is not a general security property.

### `scope_guard.py`

Checks declared protected repository paths and explicit allow-file rules. Passing a path rule does not establish semantic correctness of an allowed change.

### `validate_research_record.py`

Validates the Daily/Weekly filename, section, logical-date/window, bounded-result, hypothesis-state, and missing-KL rules encoded in that script.

It does not independently prove that a command ran, a source proposition is true, or a scientific inference is valid.

## Repository knowledge surfaces

- `ADR/**` — durable architectural decisions and capability boundaries
- `METHODOLOGY/**` — procedures for measuring/interpreting repository behavior and research evidence
- `EVIDENCE_BASELINE.md` — current source/evidence semantics
- `RESEARCH/**` — historical Daily/Weekly/Monthly evidence and reconciliations
- `GOVERNANCE/**` — repository design/planning records
- `AUTOMATION/**` — operational metadata, not semantic authority
- presentation/navigation files — discovery surfaces, not runtime authority

Research prose does not silently change executable behavior. Executable code does not automatically validate every research claim.

## Contract semantics

### Canonicalization

`canonical_json(value) -> str` sorts mapping keys, preserves Unicode and string case, removes insignificant JSON whitespace, and rejects non-finite values.

`stable_digest(value)` returns SHA-256 over canonical UTF-8 bytes.

A digest establishes content identity under this serialization contract, not semantic equivalence, source provenance, authorization, or truth.

### Probability measures

`normalize_distribution(values, name=...)` requires a non-empty numeric sequence and rejects booleans, negative/non-finite values, and zero total mass.

`kl_divergence(p, q)` computes `D_KL(P||Q)` in nats.

- length mismatch fails
- P-zero terms contribute zero
- P-positive/Q-zero support mismatch returns positive infinity
- threshold selection is caller/configuration policy, not a mathematical constant
- raw finite values alone do not establish a representable total or normalized support: conversion to `float`, `math.fsum`, division and the ratio inside `math.log(left / right)` are floating-point operations
- a computed `+∞` is not always a proof of absent Q support: even with positive normalized Q, the division may overflow; a normalized zero may be the result of underflow rather than an input coordinate that was exactly zero
- `OverflowError` can propagate from conversion or `math.fsum`; this is distinct from the documented malformed-input `TypeError` and `ValueError`
- the orchestration gate rejects only `divergence > divergence_limit`, not equality at the same computed value

See [ADR-003](ADR/ADR-003-ALGEBRAIC-POLLUTION-REJECTION.md) for the numerical design boundary and [METH-002](METHODOLOGY/METH-002-KL-DIVERGENCE-DEFENSE.md) for the source and existing verification entry points.

A recorded `D_KL = 0.0` is evidence only for the exact recorded vectors/fixture and function revision.

### Metrics and adaptation

`SystemMetrics.entropy_level` is a validated scalar input in `[0,1]` used by the local heuristic morphing policy. Its name does not make it Shannon entropy, KL divergence, thermodynamic entropy, or a system-health theorem.

`SOLID`, `LIQUID`, `GAS`, and `PLASMA` are local operational labels.

Supported bounded claim:

`EXPLICIT_HEURISTIC_STATE_TRANSITION_WITH_SERIALIZED_COMMIT`.

Not supported:

`AUTONOMOUS_OPTIMAL_ADAPTATION` or `PROVEN_SAFE_CONTROL_POLICY`.

### Continuum run

`AxiomOrchestrator.run_continuum(input) -> dict` emits the reference T-01 through T-10 path for a successful run.

The returned run ID is a local event-trace identifier: its SHA-256 input includes wall-clock `observed_at` event timestamps. It is not a stable digest of the raw caller input, not a distributed idempotency key, and not a durable transaction identifier. For canonical caller input identity use the separately emitted `input_digest`.

Mapping inputs may supply `distribution` as a list/tuple of three finite non-negative numeric weights with positive total mass; booleans are rejected. The vector is normalized before any stage and reaches T-09, which compares it with `[0.1, 0.2, 0.7]`. Omitting the field retains the default fixture. `divergence_limit` must be finite, numeric, non-boolean and non-negative. Exceeding it raises `RuntimeError` and does not return a successful run.

## Daily / Weekly / Monthly evidence SOP

This section defines current interpretation. It does not rewrite historical artifacts.

### Daily

A Daily manifest may assert only what direct retained evidence supports.

1. **A1 source observation**
   - distinguish check time, publication/version time, source authority, and exact supported proposition
   - reachability is not claim truth
2. **A2 numerical/structural audit**
   - retain each command result separately
   - KL success is fixture/input scoped
   - structural scanner success is document-structure scoped
   - one command success does not override another command failure
3. **A3 execution surface**
   - if execution did not occur, record `NOT_EXECUTED` or `NOT_COMPUTED`
   - a normal/template success phrase is non-evidentiary when actual execution fields say the stage was skipped, missing, or aborted
   - `100 / 100` supports only the specified executions actually evidenced
4. **A4 topology/index surface**
   - navigation/path correctness is not runtime or semantic correctness
   - if A4 is halted, do not infer index alignment from another date

### Weekly

Weekly synthesis may aggregate, preserve, or downgrade Daily evidence.

It must not:

- backfill an unexecuted Daily stage as success
- create a missing KL scalar
- erase Daily failure/error states
- upgrade repeated citations into independent corroboration
- treat current file coverage as historical execution coverage

A week that has not completed has no inferred final Weekly result.

### Monthly/A6

A partial-month stage audit may reconcile evidence to a cutoff. It must not create future-day evidence or declare formal monthly closure before the natural monthly lifecycle has actual retained evidence.

Formal August status at 2026-08-27: `OPEN`.

## Historical evidence and correction semantics

Historical Daily and Weekly records remain point-in-time evidence.

Later reconciliation may record:

- `TEMPORAL_PROVENANCE_CONFLICT`
- `HISTORICAL_COMMAND_RESULT_CONFLICT`
- `INVALID_INPUT_PROVENANCE_LABEL`
- `MISSING_DATA`
- `NOT_COMPUTED`
- a narrowed run-local interpretation

A repaired current validator does not turn a historical failed validator execution into a historical success.

The [August through-27 stage audit](historical-audits/03-stage-and-period-audits/2026-08-27--august-through-27--stage-audit.md) is the provisional authority for its 2026-08-27 cutoff; the [through-23 stage audit](historical-audits/03-stage-and-period-audits/2026-08-23--august-through-23--stage-audit.md) is the earlier cutoff record. Both were moved into the historical audit directory on 2026-09-15 without changing their blob identities. Neither is the formal August closing record.

## Error and ownership boundary

Invalid explicit distributions are rejected before stage execution. Validation failures use `TypeError` or `ValueError`; numeric conversion or summation can also propagate `OverflowError`, as described in Probability measures above. T-09 raises `RuntimeError` when the computed divergence exceeds the configured KL limit. This numeric guard does not validate source truth, semantic coherence, authorization or safety. No durable rollback of earlier stages is implied.

The library does not establish authentication, authorization, isolation, secret management, network policy, quotas, durable retries, or incident handling.

### 规范、执行与研究展示分离 / Specification, execution and stage display

中文：本规范描述当前 Python 参考行为，但定义存在、scanner PASS、固定输入 100 次参考运行、研究阶段产物和外部部署是不同证据身份；阶段展示必须保留确切源修订、输入、测试命令、执行环境和结果，不得把算法概念或后续发布 DOI 解释为已验证安全、可靠、通用自治 Agent

English: This specification describes Python reference behavior, while declared contracts, scanner PASS, 100 fixed-reference runs, stage research records and external deployment have different evidence identities. A display requires source revision, inputs, tested commands, environment and observed results; concepts or later DOIs do not certify safety, reliability or a general autonomous agent

## Evidence boundary

- KL scan → recorded KL fixtures only
- structural scan → current documentation topology/minimum sections only
- source-pattern scan → explicit patterns only
- scope guard → path rules only
- research-record validator → encoded record structure only
- Daily/Weekly artifacts → point-in-time retained evidence subject to provenance reconciliation

File presence alone is not execution evidence. Later success does not erase earlier failure, missing fields, blocked states, or chronology conflicts.

Python-version compatibility is revision/environment-specific and is asserted only when the relevant executable behavior was actually observed and retained.

## 2026-11-15 source-path calibration: T-09 and run identity

> Historical source inspection retained below. The current implementation now propagates an explicit three-weight input distribution as defined above; the old wiring limitation is superseded for current interpretation, not retroactively repaired in historical runs.

This section describes the checked source path, **not** a newly executed test. At the inspected main revision `555ed4ea5c2a7bec99e86e595147c1c53f1d9086`:

- `AxiomOrchestrator._dehydration_pipeline(input_payload)` creates a new state containing exactly `canonical_payload` and `input_digest`. It does **not** copy `input_payload["distribution"]` or another caller-supplied KL vector into `state`.
- The only other branch modifying that state before T-09 is T-04, which writes `morph`. Consequently T-09's `state.get("distribution", [0.1, 0.2, 0.7])` takes the default distribution on this code path, comparing it with the same expected distribution.
- Therefore T-09 on the present reference path is a **fixed-identity KL check**, not an input-sensitive coherence validator. A successful T-09 or low `kl_nats` does not establish coherence of the supplied payload. `calculate_kl_divergence(p,q)` and `scan_kl_divergence.py` are **separate**, input-sensitive numerical surfaces; they must not be confused with orchestration's T-09 wiring.
- The `run_id` digest is calculated from the input **and the emitted events**, whose `observed_at` values come from `utc_now()`. It identifies that serialized event trace; it is not a stable content-addressed ID for a logically identical input across repeated runs.
- `AxiomMorphingEngine` is an in-memory object. Its history is appended after a shift attempt; no durable storage, cross-process recovery, or external effect transaction is defined by this reference.
- `AxiomMorphingEngine.evaluate_morph` checks entropy alert first (`entropy_level > 0.30` by default), then high load (`load_score > 0.85`), then recovery (`load_score < 0.30`). These are strictly ordered and use **strict** inequalities; crossing a threshold is heuristic classification, not an optimality or safety proof.

**Minimal falsification design (not executed in this documentation revision):** run two `run_continuum` calls with identical serializable structure but different user-supplied `distribution` fields; capture T-09 `kl_nats`, then separately call `calculate_kl_divergence` on the two distinct vector pairs. Compare the external numeric function with the orchestration result. Record revision, fixture, stdout, exception/exit and environment before calling this an observed test. Changing orchestration to consume supplied vectors would be a separate behavior change requiring code, tests and an updated specification, not a documentation-only correction.

**Proof boundary:** the path and data-flow observations above are based on source inspection. No command was executed as part of this prose correction; runtime replay status remains `NOT_EXECUTED`.

## Directory reading boundaries

[CODE](CODE/) is the Python implementation package; see the directory-local guide for module responsibilities. [Schemas](schemas/) contains machine-readable JSON Schema contracts, with schema-specific roles above. [Tests](tests/) contains executable checks whose names identify their exercised surface. Directory-local guides describe responsibilities without becoming runtime, schema or validation inputs. Use this specification and [reproducibility](REPRODUCIBILITY.md) as their owning reading routes.

[Compatibility tests](tests/compat/) retain specific legacy entrypoints separately from the canonical current unittest suite; see [REPRODUCIBILITY](REPRODUCIBILITY.md) for invocation and compatibility boundaries.
