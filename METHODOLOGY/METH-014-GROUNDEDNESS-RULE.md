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
| Source-to-claim counterexample: coherence gate | 来源到主张的反例：一致性门禁 |
| Jules-era source identity and support discrimination — 2026-12-30 review | 早期来源身份与主张支持范围核对 |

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

## Jules-era source identity and support discrimination — 2026-12-30 review

The source references below are from fixed historical repository records, not reconstructed historical browsing receipts. The original delivery PRs identify Jules-created tasks; where later changes are documented they are kept separate. The present reading is of arXiv author abstracts and version metadata, not paper reproduction or access to historical captured response bytes.

| Fixed historical record and delivery | Official source and observed support | Claim decision |
| --- | --- | --- |
| [May 9 original report](https://github.com/lostlight530/Axiom-0/blob/821fbeace27cd22e64a9a4153fb475e4e71f797b/RESEARCH/daily/2026-05-09-ai-agent-architectures-survey.md), [PR #28](https://github.com/lostlight530/Axiom-0/pull/28); current retained `2026-05-09-archive.md` | [2601.01743v1](https://arxiv.org/abs/2601.01743v1), Bin Xu, a survey of agent components, control, tool use, latency/accuracy and reliability trade-offs (submitted 2026-01-05) | Retain survey as contextual evidence; no proof that industry-wide autonomy inevitably fails, no Axiom lock-free tool control or KL-based compute allocation demonstrated by that paper |
| [June 30 original manifest](https://github.com/lostlight530/Axiom-0/blob/fb798317d26ec6247f2e25dff82418d70bfa64e3/RESEARCH/daily/2026-06-30-pipeline-manifest.md), [PR #118](https://github.com/lostlight530/Axiom-0/pull/118) | [2606.30645v1](https://arxiv.org/abs/2606.30645v1) proposes synthetic vision-language-motion supervision and reports humanoid locomotion/transport experiments; [2606.30642v1](https://arxiv.org/abs/2606.30642v1) proposes a hierarchical language-model/diffusion system for long-form song generation; [2606.30639v1](https://arxiv.org/abs/2606.30639v1) describes WorldEvolver deployment-time context revision and selective prediction filtering under frozen model parameters | These are three separate mechanisms, not three studies validating an Axiom planning/compute gate. Only the third directly addresses LLM-agent planning; v1, not its later v2 revision, is the recorded June source |
| [July 10 original manifest, PR #135 head](https://github.com/lostlight530/Axiom-0/blob/7458a9efd95a5b757651189f8466b561fad18508/RESEARCH/daily/2026-07-10-pipeline-manifest.md) vs [later July repair, PR #159 merge](https://github.com/lostlight530/Axiom-0/blob/3468a01fe2e71b3887539029661e4d3ec15f4b45/RESEARCH/daily/2026-07-10-pipeline-manifest.md) | The original blob `90423ab206e63a93ba7790732edc6319c52966d0` cites OpenAI's learning-to-reason-with-LLMs page. The later blob `b675dabf2f7818f6414dd53f86512a357d6cc8b3` replaces this locator with [2501.12948](https://arxiv.org/abs/2501.12948); the author abstract now resolves to v2 and reports RL-induced reasoning patterns and results on verifiable domains | Source substitution in a later Jules monthly repair is observed; the DeepSeek paper cannot be assigned to the original July 10 capture. Later source may support scoped model reasoning, not the original execution claim or Axiom runtime verification |
| [August 8 original manifest](https://github.com/lostlight530/Axiom-0/blob/21dc76430a4155fec18f857bc4b5f0da60e38a67/RESEARCH/daily/2026-08-08-pipeline-manifest.md), [PR #192](https://github.com/lostlight530/Axiom-0/pull/192) | [2103.00020v1](https://arxiv.org/abs/2103.00020v1) describes learning transferable visual representations from image/text pairs; [1706.03762](https://arxiv.org/abs/1706.03762) presents the Transformer and reports translation-task performance; the latter link resolves to v7 today | Original manifest supports title observations only, not methods/benchmarks having been read then. Neither paper validates Axiom's tool boundary, execution topology or numeric gate |
| [August 11](https://github.com/lostlight530/Axiom-0/blob/df9a2e56f678cb264ac5ad02bc2051ec5c52b50f/RESEARCH/daily/2026-08-11-pipeline-manifest.md), [PR #198](https://github.com/lostlight530/Axiom-0/pull/198), and [October 11](https://github.com/lostlight530/Axiom-0/blob/693259f7f4c6650a177638a64f53f384cae99eed/RESEARCH/daily/2026-10-11-pipeline-manifest.md), [PR #362](https://github.com/lostlight530/Axiom-0/pull/362) | Repeat [Transformer](https://arxiv.org/abs/1706.03762) record; the actual version suffix is absent and October 11's publication field remains `MISSING_DATA` | Repeat observations of the same paper identity, not independent experimental replication. Current arXiv version chronology cannot rewrite the original missing metadata |

The fixed June/August/October record content was read both at original PR head and at the current main baseline; corresponding Git blobs match. The May original report had another file name before its archived counterpart; the July original and repair blobs are explicitly different. A source title and its existence must be distinct from paper proposition support, comparative evaluation and local implementation. See [METH-003](./METH-003-ADR-DISTILLATION-PROTOCOL.md) for the original narrative sources and [ADR-008](../ADR/ADR-008-RESEARCH-TO-ADR-DISTILLATION.md) for the July 5 batch-source provenance.

中文核对：6月30日三篇论文分别属于机器人、歌曲生成和世界模型规划，不能按一句研究摘要归为同类；7月10日当时的 OpenAI 来源与后续月审引入的 DeepSeek arXiv 来源属于不同记录版本；8月8日、8月11日及10月11日对 Transformer 的标题观察不重复计为科学实验，不回填历史缺失时间，也不把本次原站摘要阅读升级为原历史采集或本仓执行验收

The [July 10 delivery #134](https://github.com/lostlight530/Axiom-0/pull/134) supplies a particularly direct `SOURCE_CLAIM_MISMATCH` example: the 28 historical appended ADR/METH resolutions used three unrelated arXiv papers as grounds for the same absolute runtime claim. The paper identity is real, but semantic domain and evidence support differ. See [ADR-008's retrospective source-domain comparison](../ADR/ADR-008-RESEARCH-TO-ADR-DISTILLATION.md#source-domain-mismatch-in-the-subsequent-july-supplement) for exact original and successor Git objects. The source existence and title can be verified while the asserted software property remains unsupported. Current ordered-stage, input-contract and transition tests do not reproduce any of the three external papers or prove the historical absolute claim.

中文校准：来源真实与主张有证据支持是两项不同核验；7月批量追加的跨域映射是实际反例，保留原始声明与修正边界，不以真实论文标识、历史 PR 合并或当前本地测试通过替代相应科研验证
