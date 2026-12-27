> [!NOTE]
> **Current architecture interpretation — 2026-09-18**
> - **Subject class:** `DECISION`
> - **Role:** Current architecture decision: **Reference implementation boundary**
> - **Authority:** Current repository-native design rationale and constraint for the architecture surface expressed by this decision
> - **Current meaning:** The owning proposition is the subject named above. Read its implementation anchors against current `CODE/**` and `SPECIFICATION.md`; the ADR preserves why the constraint exists and how it should bound present interpretation
> - **Evidence / implementation boundary:** An accepted ADR does not prove execution, scientific validation, external-system behavior, or historical task completion. Legacy terminology in the filename does not broaden the narrower current proposition stated by the document body
> - **Cross-document relation:** `SPECIFICATION.md` owns current implementation semantics; `METHODOLOGY/**` owns repeatable procedure; dated evidence owns point-in-time observation; index/navigation files do not add evidence
> - **Update trigger:** Update when this decision changes, its implementation anchor contradicts it, or a confirmed authority/evidence conflict requires explicit reconciliation
> - **Preservation rule:** Existing decision history, rationale and examples remain in the same file. This pass clarifies current architecture meaning without deleting the original record

# Reference implementation boundary

- Decision date: 2026-08-05
- Review calibration: 2026-08-24
- Scope: Axiom-0 executable reference core and repository research interpretation

## 状态 / Status

[CN] 已接受；替代同名文件中的绝对化表述

[EN] Accepted. This decision supersedes absolute or unverifiable language previously present in this file.

## 背景 / Context

[CN] Axiom 的 Python 模块实现了一组明确的参考合约，但并不提供完整智能体运行时、身份系统、持久化服务、分布式协调、隔离或生产遥测

[EN] Axiom's Python modules implement explicit reference contracts but do not provide a complete agent runtime, identity system, durable state service, distributed coordination, isolation, or production telemetry.

The current executable center is concrete and small:

- `CODE/contracts.py` — canonical serialization, stable digest, distribution validation, KL divergence
- `CODE/liquid_morphing.py` — heuristic metric-to-state adaptation with serialized transition commit
- `CODE/nexus_core.py` — single-process ten-stage reference orchestration
- repository-side scanners/validators — narrow evidence surfaces for numerical, structural, source-pattern, path-scope, and research-record properties

## 决策 / Decision

[CN] 把仓库声明限制在这些真实实现边界内；受控输入上的确定性序列化或数值函数，不等同于“确定性认知”；状态标签和阈值是本地启发式；单进程事件流水线不等同于分布式运行时

[EN] Keep repository claims inside those implemented boundaries. Deterministic serialization or numerical functions over controlled inputs are not deterministic cognition; state labels and thresholds are local heuristics; a single-process event pipeline is not a distributed runtime.

Caller-owned concerns remain outside the reference implementation, including authentication, authorization, durable persistence, idempotency across external effects, isolation, quotas, secret management, monitoring, and incident response.

## 后果 / Consequences

[CN] 参考实现更容易审计，也更明确地承认哪些能力不存在

[EN] The reference implementation is easier to audit and more explicit about capabilities it does not provide.

Research documents may describe external protocols, agent architectures, evaluation methods, and state models as references. They must not silently upgrade those references into implemented repository features.

## 验证 / Verification

A verification statement must point to the exact implemented surface being examined.

Examples:

- canonicalization claims map to `CODE/contracts.py`
- morph-transition claims map to `CODE/liquid_morphing.py`
- ten-stage event-pipeline claims map to `CODE/nexus_core.py`
- KL numerical evidence maps to the exact vectors/function revision recorded by the relevant scan/artifact

If the implementation surface does not exist, use `REFERENCE_ONLY`, `DESIGN_CANDIDATE`, or another explicit non-implemented status rather than implementation language.

## 例外 / Exceptions

Any exception must name the exact capability being promoted beyond reference status and provide the concrete implementation/evidence that justifies that promotion. Silent capability promotion is invalid.

## API-level versus integration-level implementation

> **2026-12-27 revision clarification / 版本澄清** — The original observation below (2026-11-15, before the 2026-11-30 repair) is retained as history and does not describe current wiring; see [repair commit](https://github.com/lostlight530/Axiom-0/commit/11ce7a82745a04628b971b4cc602ea160c93d8fc) and [PR #585](https://github.com/lostlight530/Axiom-0/pull/585)
> **中文：** 下述原始观察属于2026-11-15的修复前源码，不回填为当前执行；2026-11-30的修复及其原始范围见固定提交与PR
> **Current implementation decision boundary / 现行实现决策边界：** The pure numerical API remains independently callable. The repaired integration accepts explicit validated three-weight mapping distributions, normalizes them before stage execution, compares them to the fixed baseline at T-09, and rejects divergence above the configured limit; absent distributions retain the default fixture. This bounded numeric implementation does not imply arbitrary input semantic correctness, authorization, persistent workflow state or deterministic whole-run identity
> 修复后的集成支持显式合法的三权重映射输入，在阶段执行前归一化并于 T-09 和固定基线比较，超限拒绝；没有该字段仍使用默认样例；此有界数值实现不意味着任意输入的语义正确性、授权、持久状态或整次运行的确定性身份

The pure `kl_divergence(p,q)` API computes a real input-sensitive scalar within its numeric domain. The `run_continuum(input_payload)` integration currently reconstructs `state` without carrying the user payload's `distribution` field, then invokes T-09 on the default identity vectors. Therefore the reference implementation supports a **numeric KL primitive**, not a general caller-distribution coherence guarantee through the orchestration facade.

Likewise its run ID binds UTC event timestamps, not just caller input, and local morphing state lives in process memory. Avoid statements of deterministic run identity, persistent workflow state or autonomous self-verification based on these APIs. A future promotion requires separate implemented data flow, negative tests and relevant evidence.
