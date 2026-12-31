> [!NOTE]
> **Current architecture interpretation — 2026-09-18**
> - **Subject class:** `METHOD`
> - **Role:** Current methodology: **Repository evidence to ADR distillation**
> - **Authority:** Repository-native method authority for the procedure, assumptions, thresholds, evidence treatment and limitations expressed by this file
> - **Current meaning:** The method owns the procedural semantics named above. Read steps and thresholds as a contract for how the repository should reason or check, not as evidence that the method executed at the current revision
> - **Evidence / implementation boundary:** Method definition != method execution. Conceptual procedures do not become runtime capability without an implementation anchor, and historical examples retain their own cutoff rather than defining present status
> - **Cross-document relation:** `SPECIFICATION.md` and current `CODE/**` bound implementation; ADRs explain durable design choices; dated evidence and periodic records provide observations without redefining the method
> - **Update trigger:** Update when the procedure, assumptions, thresholds, implementation mapping, evidence semantics or historical/current boundary materially changes
> - **Preservation rule:** Existing procedure, examples and rationale remain in the same file. Current clarification is additive and does not erase earlier method history

# Repository evidence to ADR distillation

## 中文方法正文导读 / Chinese method counterpart

**准确研究对象 / Actual method:** 把源代码、实际证据和既有研究蒸馏为有界 ADR，需要确认每条决策的来源与非声明

**English procedure owner:** Repository evidence to ADR distillation

**输入—方法—产出 / Input, procedure and output:** 本方法应以其原始 `Inputs`、`Procedure` 与 `Outputs` 逐项限定适用对象，失败条件必须保留原先的 `Failure conditions`，没有匹配版本的实测命令时不登记为 `EXECUTED` / Match actual inputs, procedure and outputs, retain failure cases, and never infer execution from the method's presence

| Source heading / 英文原章 | 中文对应 / Chinese section |
| --- | --- |
| Objective | 目标 |
| Inputs | 输入及前置条件 |
| Procedure | 方法步骤 |
| Outputs | 结果和适用范围 |
| Failure conditions | 失败条件 |
| Evidence boundary | 证据边界 |
| Worked source-to-decision example: T-09 data flow | 来源到决策示例：T-09 数据流 |
| Original architectural research and local decisions — 2026-12-30 review | 原始架构研究与当前决策核对 |

**代码与证据 / Code and evidence:** 按 `SPECIFICATION.md`、相应 `CODE/**` 函数和运行收据确认功能范围；本补充不提高原有验证等级 / Use the exact implementation and receipts to verify actual capability, this reading layer does not raise evidence grade


- Method version: 2026-08-24
- Scope: documentary architecture decisions in `ADR/**`

## Objective

Turn a repository problem or durable boundary into an ADR without importing speculative research, historical wording, or external architecture as if it were implemented Axiom behavior.

## Inputs

- concrete repository problem or ambiguity
- current implementation surface, if one exists
- current `SPECIFICATION.md`
- relevant research/evidence records
- external primary evidence only when the decision depends on an external fact
- counterevidence or known non-implementation boundaries

## Procedure

1. State the exact repository question being decided.
2. Identify the concrete implementation anchor, or explicitly mark `NOT_IMPLEMENTED` when none exists.
3. Separate local observation from external evidence and interpretation.
4. Preserve conflicting or missing evidence instead of normalizing it away.
5. Choose one bounded repository decision.
6. State consequences and what the decision does **not** establish.
7. Link any corresponding methodology/specification surface when the relationship is real.
8. Do not convert a historical file name or conceptual label into implementation evidence.

## Outputs

A reviewable ADR containing:

- status/date
- context
- decision
- implementation anchor or non-implementation status
- evidence boundary
- consequences
- promotion/exception boundary where necessary
- a stable ADR identifier and path
- explicit context, decision, consequences, implementation mapping, and verification boundary
- unresolved evidence gaps and superseded historical interpretation where applicable

## Failure conditions

The distillation is incomplete when:

- a claimed implementation has no executable anchor
- an external source is treated as repository implementation
- counterevidence materially changes the decision but is omitted
- research wording is copied into normative text without scope reduction
- the ADR claims a stronger capability than `CODE/**` or retained evidence supports

## Evidence boundary

This methodology produces a documentary decision record. It does not execute or enforce that decision by itself.

## Worked source-to-decision example: T-09 data flow

> **2026-12-27 revision clarification / 版本澄清** — The original observation below (2026-11-15, before the 2026-11-30 repair) is retained as history and does not describe current wiring; see [repair commit](https://github.com/lostlight530/Axiom-0/commit/11ce7a82745a04628b971b4cc602ea160c93d8fc) and [PR #585](https://github.com/lostlight530/Axiom-0/pull/585)
> **中文：** 下述原始观察属于2026-11-15的修复前源码，不回填为当前执行；2026-11-30的修复及其原始范围见固定提交与PR
> **Current distillation / 现行决策归纳：** The source gap was closed for explicit three-weight mapping inputs: `_dehydration_pipeline` validates and normalizes `distribution`, and T-09 compares it with `[0.1, 0.2, 0.7]`. Omitted inputs retain the fixed identity fixture. A code change and regression tests establish the implementation boundary, not arbitrary input truth, semantic coherence, authorization, or a durable rollback guarantee
> 当前实现已在显式三权重输入的范围内修复原数据流缺口；省略字段时仍走固定样例，不应把修复后的数值门禁写成任意输入的语义真值、授权或持久化回滚保证

Problem: the phrase "coherence gate" could be interpreted as validation of caller-supplied distributions. Inspect `CODE/nexus_core.py`: `_dehydration_pipeline` produces only `canonical_payload` and `input_digest`; no branch populates `state["distribution"]`; T-09 therefore takes its fixed fallback. The bounded decision is **do not attribute arbitrary input-coherence checking to this reference pipeline**. The related independent `kl_divergence` utility remains a valid separately callable numerical function.

A future ADR would require a genuine design choice about what caller field or validated schema reaches T-09, who owns the expected vector, what happens on malformed input, and how failure evidence is retained. A proposed fix is not an accepted implemented contract. This worked example separates code observation, implementation gap, and future design rather than converting a plausible capability into an ADR by wording alone.

## Original architectural research and local decisions — 2026-12-30 review

The historical original files at the following commits were read alongside their current retained copies. Source identification below is a present review of named concepts or paper titles in the original records, not a claim that the original author captured the same arXiv revision. The linked author abstracts were checked; their benchmark executions were not reproduced.

| Original repository research | Identified primary evidence and bounded proposition | Owning local decision and verification boundary |
| --- | --- | --- |
| [Framework evolution, original](https://github.com/lostlight530/Axiom-0/blob/d161bdda5dbc0b006ca8b9840fb768ed54378b8e/RESEARCH/agent-frameworks-evolution.md) | ReAct ([2210.03629v3](https://arxiv.org/abs/2210.03629v3)) interleaves model reasoning and actions with external observations and reports effectiveness on particular QA and interactive tasks; Plan-and-Solve ([2305.04091v3](https://arxiv.org/abs/2305.04091v3)) is explicitly a zero-shot prompting strategy, not a separately implemented Planner/Executor service | [ADR-002](../ADR/ADR-002-DAG-IRREVERSIBILITY-ENFORCEMENT.md): the reference orchestrator has a fixed local stage sequence. `test_nexus.py` establishes ordered reference events, not superiority over these reasoning systems or irreversible distributed action |
| [LLM limitations, original](https://github.com/lostlight530/Axiom-0/blob/d161bdda5dbc0b006ca8b9840fb768ed54378b8e/RESEARCH/llm-inherent-limitations-survey.md) | Lost in the Middle ([2307.03172v3](https://arxiv.org/abs/2307.03172v3)) studies position-dependent degradation in document QA and key-value retrieval, not a universal exponential recall-decay law | [ADR-005](../ADR/ADR-005-CONTEXT-INGESTION-AND-CANONICALIZATION.md): `canonical_json` and digest tests establish serializable-payload identity; they do not implement retrieval, external memory or guarantee recall |
| [Reflection / System 2, original](https://github.com/lostlight530/Axiom-0/blob/7335b0d5a9cd857672470a769bc48fe22e913cc8/RESEARCH/reflection-and-system2-survey.md), [delivery PR #11](https://github.com/lostlight530/Axiom-0/pull/11) | The explicitly named Huang et al. paper ([2310.01798v2](https://arxiv.org/abs/2310.01798v2)) reports limitations, including occasional degradation, of intrinsic reasoning self-correction without external feedback. It does not prove impossibility for all models, tasks and feedback arrangements | [ADR-013](../ADR/ADR-013-VERIFICATION-AND-CLAIM-SCOPE.md): local KL, input and stage tests validate the properties they exercise; neither a language-model evaluator nor a general theorem prover is thereby implemented |
| [Orchestration, original](https://github.com/lostlight530/Axiom-0/blob/52d9a15596f3aea73cdce1ed97508b9cfd63df29/RESEARCH/agent-orchestration.md) and [compound systems, original](https://github.com/lostlight530/Axiom-0/blob/52d9a15596f3aea73cdce1ed97508b9cfd63df29/RESEARCH/compound-ai-systems.md) | No specific paper IDs are pinned in these originals. The retained [compound survey](https://github.com/lostlight530/Axiom-0/blob/569c87a4f8e24e60ac0afa4c90a23e08817a11ac/RESEARCH/compound-ai-systems.md) later names CoMCTS; the source match [2412.18319v2](https://arxiv.org/abs/2412.18319v2) proposes collective model-assisted search to construct reasoning data and train multimodal models, not ordinary runtime voting or Axiom orchestration | [METH-011](./METH-011-DETERMINISTIC-COLLABORATION-PROTOCOL.md): current reference core has no multi-agent delegate/gather/reduce, ensemble acceptance, or lock-free distributed workflow implementation |
| [Q1 architecture report, original](https://github.com/lostlight530/Axiom-0/blob/bf42f05f660e1b8cba10f86231f5c1856b2dfb88/RESEARCH/RPT-2026-Q1-AGENT-ARCHITECTURE.md) | `SPECULATIVE` historical report with repository observations, no independently fixed arXiv paper identity in its text | [ADR-015](../ADR/ADR-015-REFERENCE-IMPLEMENTATION-BOUNDARY.md) and [ADR-014](../ADR/ADR-014-REPO-KNOWLEDGE-STRATIFICATION.md): observations about another repository's approach do not establish implemented Axiom retrieval or competing-system performance |

One concrete historical numerical discrepancy is preserved rather than adopted. The original compound-systems report at `52d9a155...` asserted over 1,000 benchmark tasks and gave comparative accuracy/latency/cost values (72%/1.2s, 89%/3.2s, and 93%/1.8s respectively). The cited original contains no identified task corpus, measurement procedure or corresponding result artifact for those values. Do not use them as established comparative results: the current three-module reference implementation and `tests/test_contracts.py`, `tests/test_morphing.py`, `tests/test_nexus.py` exercise payload/metric contracts, state transitions and ordered reference events, not such a multi-model comparative benchmark. No independently verified receipt for the historical numerical claims was identified.

中文归纳：ReAct 的行动观察循环、Plan-and-Solve 的提示策略、长上下文的位置效应、内生反思局限，以及 CoMCTS 的多模型协同搜索是不同研究对象，不能直接映射为 Axiom 已执行的规划器、记忆数据库、多代理编排或形式证明；历史复合系统报告中的千项任务及准确率、延迟、成本数字缺少可追溯数据与测试收据，保持未验证，不补造基准

### Short-title research and standards references in the original May–June record

The [May 2 original architecture report](https://github.com/lostlight530/Axiom-0/blob/52d9a15596f3aea73cdce1ed97508b9cfd63df29/RESEARCH/daily/2026-05-02-complex-agent-architectures-update.md), blob `9d46cb7ebe6651821f4cd80b24ae2683c3f76b77`, names two works without stable locators. Its abbreviated *The Orchestration of Multi-Agent Systems* matches the title prefix and MCP/A2A discussion of [2601.13671](https://arxiv.org/abs/2601.13671), which the current metadata dates to January 20, 2026, not the report's 2025 characterization. This is a current title/topic match, not known historical version custody. The exact named *Multi-Agent Collaboration via Evolving Orchestration* matches [2505.19591](https://arxiv.org/abs/2505.19591) and its [NeurIPS 2025 proceedings](https://proceedings.neurips.cc/paper_files/paper/2025/hash/f1320d2e2842169c6fc89dcbd80e94d0-Abstract-Conference.html): the authors train a centralized orchestrator using reinforcement learning to direct agents according to changing tasks and study evolved collaboration structures. That result is not a mathematical proof of Axiom's zero-entropy principle. The actual local `T-04` applies a bounded metrics-based state transition and the local sequence does not implement this learned controller or its agent topology; [ADR-004](../ADR/ADR-004-LIQUID-KNOWLEDGE-SOLIDIFICATION.md) and [METH-011](./METH-011-DETERMINISTIC-COLLABORATION-PROTOCOL.md) own those boundaries.

The [June 18 original ADR-011](https://github.com/lostlight530/Axiom-0/blob/c5748aca899eb2a780c3d3a02638cd3e81028ab0/ADR/ADR-011-ZERO-TRUST-TOOL-EXECUTION.md) and [original METH-012](https://github.com/lostlight530/Axiom-0/blob/c5748aca899eb2a780c3d3a02638cd3e81028ab0/METHODOLOGY/METH-012-ZERO-TRUST-RESOURCE-ALLOCATION.md) refer by name to NIST *Implementing a Zero Trust Architecture*. The identifiable [final SP 1800-35](https://csrc.nist.gov/pubs/sp/1800/35/final), released June 2025, is an enterprise IT practice guide based on SP 800-207 concepts and documented example implementations. It does not establish Agent-specific static-configuration failure as a generally measured result, a local Axiom sandbox, per-node cryptographic resource quota, or caller-effect mediation. The original document's cited version is not fixed; current [ADR-011](../ADR/ADR-011-ZERO-TRUST-TOOL-EXECUTION.md) and [METH-012](./METH-012-ZERO-TRUST-RESOURCE-ALLOCATION.md) explicitly retain these as external implementation responsibilities.

中文核对：5月2日历史报告中的两项编排研究首次可查公开版本分别为2026年1月与2025年5月，前者仅为缩略标题及内容匹配，后者的强化学习编排与本仓现行单轮数值状态机属于不同机制；6月18日提及的 NIST 零信任实践指南为企业 IT 体系参考，不直接验证 Agent 沙盒和节点级配额，版本未固定的引用不可回填为当时已验证的具体技术实现
