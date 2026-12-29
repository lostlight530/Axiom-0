> [!NOTE]
> **Current architecture interpretation — 2026-09-18**
> - **Subject class:** `METHOD`
> - **Role:** Current methodology: **KL divergence evaluation**
> - **Authority:** Repository-native method authority for the procedure, assumptions, thresholds, evidence treatment and limitations expressed by this file
> - **Current meaning:** The method owns the procedural semantics named above. Read steps and thresholds as a contract for how the repository should reason or check, not as evidence that the method executed at the current revision
> - **Evidence / implementation boundary:** Method definition != method execution. Conceptual procedures do not become runtime capability without an implementation anchor, and historical examples retain their own cutoff rather than defining present status
> - **Cross-document relation:** `SPECIFICATION.md` and current `CODE/**` bound implementation; ADRs explain durable design choices; dated evidence and periodic records provide observations without redefining the method
> - **Update trigger:** Update when the procedure, assumptions, thresholds, implementation mapping, evidence semantics or historical/current boundary materially changes
> - **Preservation rule:** Existing procedure, examples and rationale remain in the same file. Current clarification is additive and does not erase earlier method history

# KL divergence evaluation

## 中文方法正文导读 / Chinese method counterpart

**准确研究对象 / Actual method:** 给定显式概率向量 P 和 Q 时才可解释 KL 函数结果，流水线 T-09 的 fallback 路径必须另行区分

**English procedure owner:** KL divergence evaluation

**输入—方法—产出 / Input, procedure and output:** 本方法应以其原始 `Inputs`、`Procedure` 与 `Outputs` 逐项限定适用对象，失败条件必须保留原先的 `Failure conditions`，没有匹配版本的实测命令时不登记为 `EXECUTED` / Match actual inputs, procedure and outputs, retain failure cases, and never infer execution from the method's presence

| Source heading / 英文原章 | 中文对应 / Chinese section |
| --- | --- |
| Objective | 目标 |
| Inputs | 输入及前置条件 |
| Implemented validation | 已实现的局部核验 |
| Procedure | 方法步骤 |
| Outputs | 结果和适用范围 |
| Failure conditions | 失败条件 |
| Interpretation boundary | 相应方法的当前约束 |
| Verification boundary | 相应方法的当前约束 |
| Numerical edge cases and integration boundary | 相应方法的当前约束 |

**代码与证据 / Code and evidence:** 按 `SPECIFICATION.md`、相应 `CODE/**` 函数和运行收据确认功能范围；本补充不提高原有验证等级 / Use the exact implementation and receipts to verify actual capability, this reading layer does not raise evidence grade


- Method version: 2026-08-24
- Implementation anchor: `CODE/contracts.py`
- Evidence surface: exact vectors/cases emitted by the relevant calculation or research record

## Objective

Compute and interpret `D_KL(P || Q)` only for explicitly identified probability vectors under the repository's implemented numeric contract.

The method produces a bounded numeric observation. It does not establish repository-wide zero entropy, semantic truth, safety, or convergence.

## Inputs

- equal-length, non-empty numeric vectors `P` and `Q`
- provenance/meaning of both vectors
- explicit direction `D_KL(P || Q)`
- the implementation revision
- any comparison threshold, if a threshold is actually part of the claim being evaluated

## Implemented validation

`normalize_distribution()` requires:

- non-empty numeric input
- no booleans
- finite, non-negative values
- positive total mass

`kl_divergence()` additionally requires equal vector length.

Normalization uses `math.fsum` and the implemented logarithm is natural log, so finite results are in nats.

## Procedure

1. Validate both vectors under `normalize_distribution()`.
2. Normalize both vectors.
3. Compute `D_KL(P || Q)` in the implemented direction.
4. Terms with `p_i = 0` contribute zero.
5. If `p_i > 0` while `q_i = 0`, report `+∞`; do not silently smooth the support mismatch.
6. Record exact vector/case identity, direction, unit, result, and implementation revision.
7. If a threshold is used, keep the threshold interpretation separate from the raw scalar.

## Outputs

- finite KL value in nats or `+∞`
- direction `P || Q`
- exact input/case identity or reproducible fixture identity
- validation state
- threshold interpretation only when applicable
- unresolved or missing evidence fields

## Failure conditions

Do not report a valid scalar when:

- input is empty
- lengths differ
- values are negative, NaN, infinite, or boolean
- either vector has zero total mass
- direction is unknown
- support mismatch is silently converted to a finite result
- a historical artifact contains only a success label but no recoverable numeric result

## Interpretation boundary

A result of zero can arise from proportional distributions or the implementation's small-result clamp; a finite nonzero value is directional, not a metric distance; and infinity requires checking the represented normalized support separately from floating-point overflow. In mathematical real arithmetic the support rule and finite positive coordinates are distinct from numerical representations of those coordinates. Record the original weights and exact resulting floating-point values before assigning a support-based interpretation.

中文：KL 不满足对称距离定义，零值还受实现的小量截断规则影响，必须先区分数学支持集和浮点归一化后的支持集，再解释零、有限值或无穷，而不是从结果字段反推未知输入

## Verification boundary

Verification is limited to the retained vectors or named fixture, normalization rule, direction, unit, implementation revision, and numeric result. It does not establish semantic truth, safety, or repository-wide entropy.

`D_KL = 0.0` means zero divergence only for the recorded normalized `P` and `Q`.

Historical `identity` and `renormalized_identity` cases therefore remain case-specific evidence. A field such as `Actual Input Range: 0.0 to 0.0` is output/result-like wording and must not substitute for the actual input vectors or named case identity.

A weekly summary may preserve a Daily scalar only when the scalar is actually present in the contributing evidence. Missing numerical evidence remains `MISSING_DATA` or `NOT_COMPUTED` rather than being reconstructed from a pass/fail label.

## Numerical edge cases and integration boundary

The implemented `normalize_distribution` accepts a non-empty sequence of finite non-negative integer/float values, excludes Boolean scalars and zero total mass, then divides by a `math.fsum` total. `kl_divergence` compares **the normalized distributions** and uses the natural logarithm. A strictly positive P coordinate with zero Q support returns `math.inf`; a zero P coordinate contributes no term. The implementation also maps a computed result whose absolute magnitude is below `1e-15` to exactly zero; a reported `0.0` is therefore subject to that numerical rounding rule rather than a theorem of symbolic distribution identity.

For a future revision-matched fixture, distinguish: (a) proportional vectors with equal normalized distributions, (b) unequal finite distributions, (c) one-sided support mismatch, and (d) rejected NaN, negative, Boolean, empty or zero-mass inputs. Retain the actual vector pair, order, unit, tolerance policy and exception type.

> **2026-12-27 revision clarification / 版本澄清** — The original observation below (2026-11-15, before the 2026-11-30 repair) is retained as history and does not describe current wiring; see [repair commit](https://github.com/lostlight530/Axiom-0/commit/11ce7a82745a04628b971b4cc602ea160c93d8fc) and [PR #585](https://github.com/lostlight530/Axiom-0/pull/585)
> **中文：** 下述原始观察属于2026-11-15的修复前源码，不回填为当前执行；2026-11-30的修复及其原始范围见固定提交与PR
> **Current numerical contract / 现行数值契约：** An explicit mapping `distribution` now supplies three numeric weights (non-boolean, finite, non-negative, positive mass); normalization occurs before T-09, which compares the resulting vector with the fixed `[0.1, 0.2, 0.7]` baseline. Omission retains the identity fixture. A malformed explicit vector is rejected before the pipeline runs, while a divergence exceeding the configured limit raises `RuntimeError`; the pure function and integrated gate remain separate evidence surfaces. This is not semantic coherence or safety validation
> 映射输入显式提供三项非布尔、有限、非负且总质量为正的权重时，先归一化再送入 T-09 与固定基线比较；省略字段才使用恒等样例；无效参数在流水线执行前拒绝，超阈值触发异常；纯数值函数与集成门禁的证据需分列

**Integration limitation:** `AxiomOrchestrator.run_continuum` does not currently thread a caller-supplied probability vector into T-09; `state.get("distribution", ...)` falls back to its hard-coded identity fixture. Thus even a correct `kl_divergence` calculation inside the core is not evidence that the pipeline checked the caller's intended distribution. This conclusion is from static source inspection, not a claimed new execution.


## Revision-matched numerical and gate controls / 固定版本数值与门禁对照 — 2026-12-30

Source: [`CODE/contracts.py`](https://github.com/lostlight530/Axiom-0/blob/569c87a4f8e24e60ac0afa4c90a23e08817a11ac/CODE/contracts.py) and [`CODE/nexus_core.py`](https://github.com/lostlight530/Axiom-0/blob/569c87a4f8e24e60ac0afa4c90a23e08817a11ac/CODE/nexus_core.py). The following synthetic controls were executed on CPython 3.12.16, Linux x86_64, using fetched source blobs loaded in memory on 2026-12-29 UTC (2026-12-30 Asia/Shanghai). These are not Native pipeline receipts or independent third-party verification.

| Call or condition | Observed outcome / 实测 | Interpretation scope / 解释约束 |
| --- | --- | --- |
| `normalize_distribution([1e308, 1e308], name="x")` | `OverflowError: intermediate overflow in fsum` | finite individual inputs do not ensure representable aggregate |
| `normalize_distribution([5e-324, 1e308], name="x")` | `(0.0, 1.0)` | original positive mass can round to normalized zero |
| `kl_divergence([1,0], [5e-324,1])` | `inf` | ratio overflow despite positive Q at index zero |
| `kl_divergence([1,0], [1,1])` vs reversed operands | `0.6931471805599453` vs `inf` | directional, normalized probability inputs |
| `kl_divergence([0.5+1e-10,0.5-1e-10], [0.5,0.5])` | `0.0` | reported zero is not exact vector equality |
| `AxiomOrchestrator(divergence_limit=math.log(10)).run_continuum({"distribution":[1,0,0]})` (awaited) | `kl_nats = limit = 2.302585092994046`, 10 returned events | equality passes the implemented strict `>` guard |
| Same explicit distribution with default limit `0.05` | `RuntimeError` | above-limit gate rejects; no successful result returned |

Reproduce the scalar calls from the pinned checkout with `from CODE.contracts import normalize_distribution, kl_divergence`; run the awaited cases with `asyncio.run` and import `math` and `AxiomOrchestrator` from `CODE.nexus_core`. Inspect both normalized vectors when investigating infinity, because the implementation forms the ratio rather than subtracting logarithms. Compare scalar outcomes and exception class independently from wall-clock trace fields. No claim is made for other interpreter versions, exact-real arithmetic, or untested extremely scaled inputs.

中文：表中样例是固定源码与指定解释器上的实测，其中输入总和溢出、坐标下溢和比值溢出属于不同数值问题；相同 KL 阈值只在同一计算结果与严格大于比较下通过，默认配置仍拒绝该偏离向量；此次不把这些局部控制冒充正式周期回执、研究认可或生产验收
