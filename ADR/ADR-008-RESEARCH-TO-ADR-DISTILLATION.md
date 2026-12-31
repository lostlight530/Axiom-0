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
| Temporal boundary | 来源与决策的时间边界 |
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

### Source-domain mismatch in the subsequent July supplement

Full reachable Git history exposes a second, distinct historical expansion after July 5. The section is labelled `2026-07-06` internally, but its introducing commit [d2ef04df185e22fd34957cc51fc414167900cba3](https://github.com/lostlight530/Axiom-0/commit/d2ef04df185e22fd34957cc51fc414167900cba3) is dated July 9 22:44:29 UTC (July 10 in Asia/Shanghai), and its actual delivery [PR #134](https://github.com/lostlight530/Axiom-0/pull/134) merged July 10 under `2a6011f18be0b6a08777a6fc256698a16ecdef1c`. The pull request describes an automatically created Jules task. The commit records co-authorship, not a retrieval or experiment receipt.

Three distinct author sources are explicitly identified in the 28 appended sections:

| Original source | Historical placement and direct scope on December 30 reread |
| --- | --- |
| [2512.23262v1](https://arxiv.org/abs/2512.23262v1), PFed-Signal: An ADR Prediction Model based on Federated Learning | 13 ADR documents, exemplified by [ADR-001 original blob](https://github.com/lostlight530/Axiom-0/blob/d2ef04df185e22fd34957cc51fc414167900cba3/ADR/ADR-001-ZERO-ENTROPY-COGNITIVE-PROTOCOL.md). The authors study the prediction of adverse drug reactions (ADR) from biased pharmacovigilance records, not architecture decision records or deterministic agent execution |
| [1408.5283v1](https://arxiv.org/abs/1408.5283v1), E12-14-009: Ratio of the electric form factor in the mirror nuclei 3He and 3H | [ADR-009 original blob](https://github.com/lostlight530/Axiom-0/blob/d2ef04df185e22fd34957cc51fc414167900cba3/ADR/ADR-009-EVIDENCE-STATUS-LABELING.md), exactly one document. The paper describes a nuclear experiment proposal and establishes neither agent evidence labels nor runtime policy |
| [1511.04277v1](https://arxiv.org/abs/1511.04277v1), Indirect (source-free) integration method. II. Self-force consistent radial fall | All 14 methodology files, exemplified by [METH-001 original blob](https://github.com/lostlight530/Axiom-0/blob/d2ef04df185e22fd34957cc51fc414167900cba3/METHODOLOGY/METH-001-DAG-TOPOLOGY-CONSTRAINT.md). The authors investigate a numerical method in general relativity, not software dependency topology or KL-based contract verification |

This is an evidence-domain incompatibility: two meanings of ADR are not the same research object, and the physics papers' domain-specific techniques do not support the appended claim that an Axiom protocol eliminates runtime nondeterminism across edge nodes and high-concurrency systems. The historical translation/projective statements are not retained as current premises. The actual source-removal boundary is [513f434901678eaee2e5bbed23b722dc3445a77a](https://github.com/lostlight530/Axiom-0/commit/513f434901678eaee2e5bbed23b722dc3445a77a), merged by [PR #175](https://github.com/lostlight530/Axiom-0/pull/175) under `4f878de230e4f790d93ce530fa7662517816fe5f` on August 5. This retrospective clarification does not delete, reproduce or backdate the original appendix, attribute motives to its authoring service, or imply that any cited study has been locally replicated.

中文核对：历史7月6日标签、7月9日 UTC 提交、7月10日合并及8月5日修正分别属于不同事件；医学 ADR 为药物不良反应，软件 ADR 为架构决策记录，不能因缩写相同建立研究关系，另两项核物理和广义相对论论文也不直接支持本仓运行确定性；28份追加文本对应3篇论文而非28项独立实验，保留原始版本及现行决策的边界
