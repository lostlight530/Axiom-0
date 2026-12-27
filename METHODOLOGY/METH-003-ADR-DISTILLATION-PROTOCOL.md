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
| Worked source-to-decision example: T-09 data flow | 相应方法的当前约束 |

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
