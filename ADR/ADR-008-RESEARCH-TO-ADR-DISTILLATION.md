> [!NOTE]
> **Current architecture interpretation — 2026-09-18**
> - **Subject class:** `DECISION`
> - **Role:** Current architecture decision: **Research-to-decision distillation**
> - **Authority:** Current repository-native design rationale and constraint for the architecture surface expressed by this decision
> - **Current meaning:** The owning proposition is the subject named above. Read its implementation anchors against current `CODE/**` and `SPECIFICATION.md`; the ADR preserves why the constraint exists and how it should bound present interpretation
> - **Evidence / implementation boundary:** An accepted ADR does not prove execution, scientific validation, external-system behavior, or historical task completion. Legacy terminology in the filename does not broaden the narrower current proposition stated by the document body
> - **Cross-document relation:** `SPECIFICATION.md` owns current implementation semantics; `METHODOLOGY/**` owns repeatable procedure; dated evidence owns point-in-time observation; index/navigation files do not add evidence
> - **Update trigger:** Update when this decision changes, its implementation anchor contradicts it, or a confirmed authority/evidence conflict requires explicit reconciliation
> - **Preservation rule:** Existing decision history, rationale and examples remain in the same file. This pass clarifies current architecture meaning without deleting the original record

# Research-to-decision distillation

## 中文专业对照 / Chinese technical counterpart

**本 ADR 的可核对命题 / Auditable proposition:** 从研究到 ADR 的蒸馏须保留来源、决策与局限

**English owner:** Research-to-decision distillation

**具体判据 / Operational reading:** 判断本条记录时应同时定位当前 `SPECIFICATION.md`、适用源码、精确版本与该文件所列的证据边界，不能把历史设计决定当成已发生的运行结果 / The decision's implementation and validation must be established independently at the exact revision

| Original section / 英文原章节 | 中文阅读定位 / Chinese reading section |
| --- | --- |
| Context | 背景与触发条件 |
| Decision | 已接受的决策 |
| Consequences | 后果与代价 |
| Evidence boundary | 证据适用范围 |
| Temporal boundary | 专业原文对应边界 |
| Historical source-to-decision boundary — 2026-12-30 review | 7月5日来源与决策的历史边界 |

**保留原则 / Preservation:** 原有决策正文、状态、历史解释与例外保持不变，本双语章节仅提供当前可检验的阅读路径 / Existing decision text and historic states remain the owner; this is a language and navigation addition


- Decision date: 2026-08-05
- Review calibration: 2026-08-24
- Status: Accepted
- Implementation anchor: `RESEARCH/**` → `ADR/**` interpretation boundary

## Context

Historical research artifacts can mix local observations, external-source summaries, hypotheses, generated interpretation, and provisional proposals.

Copying research prose directly into an ADR would collapse those evidence classes into policy.

## Decision

An ADR is a repository-specific decision, not a research summary.

Before a research proposition becomes an ADR decision:

1. identify the concrete repository problem or capability boundary
2. identify whether the proposition is local observation, external support, or proposal
3. recheck material source identity/version when external evidence matters
4. map the decision to an existing implementation surface or explicitly state `NOT_IMPLEMENTED` / caller-owned scope
5. record alternatives and limitations that materially affect the decision
6. make one bounded repository decision

Historical research remains historical evidence and is not rewritten to make the ADR appear to have existed earlier.

## Consequences

ADRs become stable explanations of actual repository architecture rather than containers for transient research language.

## Evidence boundary

A source can justify an architectural rationale without proving that Axiom implements the sourced mechanism.

An ADR can document a non-implementation boundary, but it must not imply that a missing runtime feature exists.

## Temporal boundary

Later ADR distillation changes current architecture interpretation only. It does not backdate a decision into earlier Daily/Weekly evidence.

## Historical source-to-decision boundary — 2026-12-30 review

The [2026-07-05 supplementation commit](https://github.com/lostlight530/Axiom-0/commit/2aa945bef670b3d9c4b6771ab36715e74552301a) explicitly records Jules co-authorship and changes fourteen extant ADRs and fourteen extant methods. The original appended sections do not identify twenty-eight independent research inputs: each of the fourteen ADRs cites [jamesob/local-llm](https://github.com/jamesob/local-llm), and each of the fourteen methods cites [Kulaxyz/token-diet](https://github.com/Kulaxyz/token-diet). The former concerns local-model hardware and serving configuration; the latter describes a coding-agent token-efficiency skill and its own measured costs. The December 30 read of their README snapshots (Git blob identities `064c561fb25c73c265191e4e1eb6ab61ef699cce` and `5722b08331a59f51281f0942aa2a591038266220`) confirms these source topics, not the precise upstream revisions received in July. The original append sections do not pin those upstream revisions or contain arXiv identifiers.

The historical architectural projections are not independent empirical validation of the decisions. For example, local inference hardware does not implement Axiom's isolation or tool authorization; a skill that reduces output tokens does not establish compile-time algebraic validation, KL convergence or absence of runtime nondeterminism. The current decision boundary instead follows [ADR-011](./ADR-011-ZERO-TRUST-TOOL-EXECUTION.md), [ADR-012](./ADR-012-SANDBOX-SELF-DESTRUCTION-PROTOCOL.md), [ADR-002](./ADR-002-DAG-IRREVERSIBILITY-ENFORCEMENT.md), and [METH-002](../METHODOLOGY/METH-002-KL-DIVERGENCE-DEFENSE.md), whose claims can be checked against the local implementation. The historic commit is retained; source re-reading on December 30 is not evidence of the July retrieval contents.

中文核对：7月5日批量追加中的14份 ADR 共享同一 local-llm 来源，14份方法共享同一 token-diet 来源，而非28份独立研究或 arXiv 论文；本地模型硬件配置与 Agent 文本压缩分别作为研究背景，不构成 Axiom 工具隔离、代数校验或运行收敛的实测证据，历史来源版本未固定，不把本次复读回填为原采集
