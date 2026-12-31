> [!NOTE]
> **Current architecture interpretation — 2026-09-18**
> - **Subject class:** `DECISION`
> - **Role:** Current architecture decision: **Serialized heuristic state adaptation**
> - **Authority:** Current repository-native design rationale and constraint for the architecture surface expressed by this decision
> - **Current meaning:** The owning proposition is the subject named above. Read its implementation anchors against current `CODE/**` and `SPECIFICATION.md`; the ADR preserves why the constraint exists and how it should bound present interpretation
> - **Evidence / implementation boundary:** An accepted ADR does not prove execution, scientific validation, external-system behavior, or historical task completion. Legacy terminology in the filename does not broaden the narrower current proposition stated by the document body
> - **Cross-document relation:** `SPECIFICATION.md` owns current implementation semantics; `METHODOLOGY/**` owns repeatable procedure; dated evidence owns point-in-time observation; index/navigation files do not add evidence
> - **Update trigger:** Update when this decision changes, its implementation anchor contradicts it, or a confirmed authority/evidence conflict requires explicit reconciliation
> - **Preservation rule:** Existing decision history, rationale and examples remain in the same file. This pass clarifies current architecture meaning without deleting the original record

# Serialized heuristic state adaptation

## 中文专业对照 / Chinese technical counterpart

**本 ADR 的可核对命题 / Auditable proposition:** Liquid Morphing 只是受限的内存态启发式适配

**English owner:** Serialized heuristic state adaptation

**具体判据 / Operational reading:** 判断本条记录时应同时定位当前 `SPECIFICATION.md`、适用源码、精确版本与该文件所列的证据边界，不能把历史设计决定当成已发生的运行结果 / The decision's implementation and validation must be established independently at the exact revision

| Original section / 英文原章节 | 中文阅读定位 / Chinese reading section |
| --- | --- |
| Context | 背景与触发条件 |
| Decision | 已接受的决策 |
| Consequences | 后果与代价 |
| Evidence boundary | 证据适用范围 |
| Caller boundary | 调用方责任边界 |
| State-transition precedence and negative cases (2026-11-15) | 状态转换顺序与负例（2026-11-15） |

**保留原则 / Preservation:** 原有决策正文、状态、历史解释与例外保持不变，本双语章节仅提供当前可检验的阅读路径 / Existing decision text and historic states remain the owner; this is a language and navigation addition


- Decision date: 2026-08-05
- Review calibration: 2026-08-24
- Status: Accepted
- Implementation anchor: `CODE/liquid_morphing.py`

## Context

The repository implements local state labels and heuristic transitions, not “knowledge solidification” in a semantic or cognitive sense.

`AxiomMorphingEngine` evaluates caller-provided `SystemMetrics` and may request a transition among local state labels such as `SOLID`, `LIQUID`, `GAS`, and `PLASMA`.

## Decision

Describe the mechanism as serialized heuristic state adaptation.

Implemented properties:

- `SystemMetrics` validates normalized CPU, memory, and entropy-level inputs plus non-negative task/queue counts
- `evaluate_morph()` applies explicit local thresholds and weights
- `shift()` serializes transition commit using `asyncio.Lock`
- optional `prepare` and `validate` hooks run before state commit
- a hook raising an ordinary `Exception` prevents the engine's own target state assignment and records the exception type; cancellation is a separate failure path and does not necessarily record `error_type`
- transition history records source/target state, timing, success, and error type

The state names are operational labels only.

## Consequences

The code remains useful as an auditable reference for bounded state adaptation without implying semantic transformation, self-optimization, or production control safety.

## Evidence boundary

A successful transition shows that the local hook/commit path completed for the supplied metrics and revision.

It does not prove:

- globally optimal state selection
- workload prediction accuracy
- semantic/cognitive phase change
- production readiness
- durable state persistence beyond the object lifetime

## Caller boundary

Embedding systems own real readiness checks, external state persistence, resource isolation, and consequential side effects.

## State-transition precedence and negative cases (2026-11-15)

`evaluate_morph` checks entropy alert **before** load: `entropy_level > 0.30` selects PLASMA if not already there; otherwise `load_score > 0.85` can advance SOLID→LIQUID or LIQUID→GAS; otherwise `load_score < 0.30` resets a non-SOLID state to SOLID. Equality is not enough to trigger those branches. `load_score` depends on normalized CPU/memory maxima and capped queue depth, not on a measured global entropy model.

`shift` holds an `asyncio.Lock` across optional `prepare` and `validate` callbacks and local state assignment. If a callback raises an `Exception`, the source state remains and an error type is recorded in history, but the exception propagates. A same-state request returns `False` before adding a history entry. The lock is process/object-local; none of these transitions provides durable state or compensates effects a callback might have performed before raising.

These are static code-path claims. A runtime behavior change or side-effectful hook should be evaluated independently; no new test is implied by this amendment.

## Callback and exception scope / 回调和异常边界
The [shift implementation](../CODE/liquid_morphing.py) assigns local state only after both hooks return and records ordinary exceptions; cancellation outside that handler is not guaranteed to populate `error_type`. The [existing morphing tests](../tests/test_morphing.py) verify a successful transition and preservation of SOLID after the tested failed validation. Their assertions cover local state and recorded success, not rollback of effects already produced by a hook.
中文：现有测试只验证引擎局部状态及成功字段，不能据此断言回调外部副作用已经补偿或取消过程具备完整历史

## Current selection predicate / 现行状态选择判据

`SystemMetrics.load_score` is `0.7 * max(cpu_percent, memory_percent) + 0.3 * min(queue_depth / 100, 1.0)`; `active_tasks` and `timestamp` are validated fields but are not terms in the score. CPU, memory and entropy are normalized values in [0, 1], not percentages in [0, 100].

| Ordered predicate in `evaluate_morph` | Returned target |
| --- | --- |
| Entropy exceeds configured alert (default 0.30) | PLASMA unless already PLASMA; then no target and no fall-through |
| Otherwise load exceeds configured load threshold (default 0.85) | SOLID → LIQUID; LIQUID → GAS; otherwise no target |
| Otherwise load is below 0.30 and state is not SOLID | SOLID |
| Otherwise | No target |

The retained `test_transition_commits_after_validation` checks a successful high-load SOLID → LIQUID transition and the history success flag; `test_thresholds_reject_non_numeric_and_nonfinite_values` checks both threshold keys and a valid custom threshold. These tests do not exercise every row of this table, and the table is a source reading rather than a complete measured policy evaluation.

中文：负载分数取 CPU 与内存归一化值的最大值乘 0.7，再加队列深度按 100 封顶后的比例乘 0.3；活动任务数与时间戳不进入该计算；熵警报优先命中，已处于 PLASMA 时直接返回无目标而非继续评估负载；现有测试仅覆盖明确断言，不代表完整状态空间验证
