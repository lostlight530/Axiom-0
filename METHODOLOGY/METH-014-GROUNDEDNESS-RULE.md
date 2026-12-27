> [!NOTE]
> **Current architecture interpretation — 2026-09-18**
> - **Subject class:** `METHOD`
> - **Role:** Current methodology: **Claim groundedness review**
> - **Authority:** Repository-native method authority for the procedure, assumptions, thresholds, evidence treatment and limitations expressed by this file
> - **Current meaning:** The method owns the procedural semantics named above. Read steps and thresholds as a contract for how the repository should reason or check, not as evidence that the method executed at the current revision
> - **Evidence / implementation boundary:** Method definition != method execution. Conceptual procedures do not become runtime capability without an implementation anchor, and historical examples retain their own cutoff rather than defining present status
> - **Cross-document relation:** `SPECIFICATION.md` and current `CODE/**` bound implementation; ADRs explain durable design choices; dated evidence and periodic records provide observations without redefining the method
> - **Update trigger:** Update when the procedure, assumptions, thresholds, implementation mapping, evidence semantics or historical/current boundary materially changes
> - **Preservation rule:** Existing procedure, examples and rationale remain in the same file. Current clarification is additive and does not erase earlier method history

# Claim groundedness review

## 中文完整方法阅读定位 / Chinese method reading

**本方法的实质 / Concrete method:** `METH-014` 将声明、当前代码、版本化来源和可复核证据绑定，审查声称的能力是否有相应真实实现，不把引用数量、论文地位或文件存在晋升为可执行能力

**English owning title:** Claim groundedness review

| English method section | 中文对应标题 |
| --- | --- |
| Objective | 目标 |
| Inputs | 输入 |
| Procedure | 步骤 |
| Outputs | 结果 |
| Failure conditions | 失败条件 |
| Evidence boundary | 证据约束 |
| Source-to-claim counterexample: coherence gate | 具体证据与方法约束 |

**审查边界 / Review boundary:** 文本定义 groundedness 的检查口径，而不是在没有独立执行收据时宣称已验证，原有反例和历史状态不被覆盖 / A documented groundedness procedure is not an executed source or runtime validation


- Method version: 2026-08-24
- Scope: repository research, ADR, specification, and evidence interpretation

## Objective

Determine whether a material claim is supported at the exact strength and scope in which it is written.

## Inputs

- claim text
- repository implementation status relevant to the claim
- cited source or local reproducer/evidence
- source/version identity where material
- historical/current interpretation context

## Procedure

1. Decompose compound claims into separately checkable propositions when needed.
2. Identify whether each proposition is about local implementation, local observation, external research, or inference.
3. For local implementation claims, require a concrete executable artifact.
4. For external claims, prefer the strongest appropriate source for the exact proposition and preserve the source's assumptions/domain.
5. Keep source identity verification separate from claim-support verification.
6. Narrow or relabel a claim when the source supports only a weaker proposition.
7. Record `SOURCE_CLAIM_MISMATCH`, `UNVERIFIED`, `HYPOTHESIS`, or other bounded states instead of forcing binary true/false.
8. Preserve historical wording through an erratum/reconciliation when silent rewriting would falsify chronology.

## Outputs

- bounded proposition
- evidence/source identity
- claim-support state
- implementation state
- limitations/unresolved dimensions

## Failure conditions

The review is incomplete when the citation does not support the proposition, an inference is presented as observation, a local implementation claim lacks an implementation anchor, or source/version identity is unresolved and material to the claim.

## Evidence boundary

Groundedness review can bound what the evidence supports. It does not make the cited source infallible or prove untested local behavior.

## Source-to-claim counterexample: coherence gate

> **2026-12-27 revision clarification / 版本澄清** — The original observation below (2026-11-15, before the 2026-11-30 repair) is retained as history and does not describe current wiring; see [repair commit](https://github.com/lostlight530/Axiom-0/commit/11ce7a82745a04628b971b4cc602ea160c93d8fc) and [PR #585](https://github.com/lostlight530/Axiom-0/pull/585)
> **中文：** 下述原始观察属于2026-11-15的修复前源码，不回填为当前执行；2026-11-30的修复及其原始范围见固定提交与PR
> **Current proposition and its scope / 现行命题及范围：** The narrower statement that an explicit valid three-weight mapping input reaches the configured numeric T-09 gate is now supported by current source; the broader proposition about arbitrary inputs or semantic coherence remains unsupported. Omitted vectors retain the default fixture, and a runtime acceptance claim still requires a revision-matched fixture and actual receipt
> 当前源码支持显式且合法的三权重输入经过配置化数值门禁的窄命题，仍不支持任意输入或语义一致性的强命题；省略向量保留固定样例，实际运行验收须依赖固定版本样例与执行回执

Candidate proposition: "The T-09 step verifies the caller's distribution." The code evidence does not support it. `_dehydration_pipeline` writes canonical payload/digest only, and `run_continuum` reads `state.get("distribution", default)` at T-09 without first setting the key; that T-09 check is a fixed identity comparison. The separately exposed `calculate_kl_divergence(p, q)` is genuinely input-sensitive but is a different calling surface.

Disposition: **SOURCE_CLAIM_MISMATCH** for the broad orchestration proposition, while the narrower source-based statement "T-09 invokes the KL function on its internal fallback vectors" is supportable. Promoting either claim to a newly observed runtime result requires a fixture and retained execution record.
