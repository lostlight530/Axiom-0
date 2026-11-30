# Axiom-0 Methodology Index

Status: procedure and implementation-boundary map  
Current calibration: 2026-10-04

`METHODOLOGY/**` describes how a concrete repository property is measured, interpreted, or reconciled. A method does not create a runtime capability merely by existing.

## Method map

## 现行方法与执行证据的分界 / Method-versus-execution reading guide

| 研究对象 / Question | 当前文档可以确立 / Document-level support | 不得自动推出 / Not established |
| --- | --- | --- |
| `METH-001`, `METH-010` | `T-01` 至 `T-10` 参考顺序、显式三权重分布与省略字段时的默认样例 / Reference sequence, explicit three-weight distribution and omitted-field default fixture | 语义一致性、全局 DAG 不可逆性或独立运行成功 / Semantic coherence, globally irreversible DAG or independent execution |
| `METH-002`, `METH-006` | 显式向量输入的 KL 数值函数与 canonical JSON 摘要语义 / Explicit-vector KL primitive and canonical JSON digest semantics | 全流水线按该向量比较、摘要代表语义等价或一次运行身份 / Pipeline-wide vector comparison, semantic equivalence or run identity |
| `METH-007`, `METH-011`, `METH-012` | 尚未实现的调用方隔离、Agent 协作与资源控制边界 / Caller-owned isolation, collaboration and resource controls outside the reference core | 沙箱、通用工具执行、持久协作或配额执行已实现 / A deployed sandbox, tool executor, durable collaboration or quota enforcement |

**核验等级 / Verification level:** This table restates the existing source-grounded November 15 method interpretation at the recorded revision, without claiming a November 17 checker run or new runtime evidence / 本表仅将既有源码解释双语化，不代表本轮执行了扫描器或新增实验


| Method | Current meaning | Implementation relation |
|---|---|---|
| [METH-001](./METH-001-DAG-TOPOLOGY-CONSTRAINT.md) | Inspect ordered `T-01`…`T-10` run events | `CODE/nexus_core.py` |
| [METH-002](./METH-002-KL-DIVERGENCE-DEFENSE.md) | Compute/interpret `D_KL(P||Q)` | `CODE/contracts.py` |
| [METH-003](./METH-003-ADR-DISTILLATION-PROTOCOL.md) | Distill repository evidence into bounded ADR decisions | documentary |
| [METH-004](./METH-004-MYTHIC-ARCHITECTURE-GENERATION.md) | Keep creative architecture material hypothesis-labelled | documentary only |
| [METH-005](./METH-005-REALITY-ANCHOR-AND-MYTHIC-AMPLIFICATION.md) | Separate repository facts, external evidence, inference, hypothesis | documentary |
| [METH-006](./METH-006-POST-PROCESSING-AND-DEHYDRATION.md) | Canonical JSON + SHA-256 content identity | `CODE/contracts.py` |
| [METH-007](./METH-007-COGNITIVE-FIREWALL-AND-ORGANIC-ISOLATION.md) | Bound claims about tool/content isolation | `NOT_IMPLEMENTED` |
| [METH-008](./METH-008-SYNTHETIC-CONTENT-EXCLUSION-BOUNDARY.md) | Preserve synthetic-content provenance and claim status | documentary |
| [METH-009](./METH-009-TEMPORAL-ENTROPY-ANCHORING.md) | Anchor evidence to time/version semantics | research/evidence |
| [METH-010](./METH-010-KL-THRESHOLD-ABSOLUTISM.md) | Keep thresholds specific to KL vs morphing surfaces | `contracts.py` / `liquid_morphing.py` interpretation |
| [METH-011](./METH-011-DETERMINISTIC-COLLABORATION-PROTOCOL.md) | Bound multi-agent collaboration claims | `NOT_IMPLEMENTED` |
| [METH-012](./METH-012-ZERO-TRUST-RESOURCE-ALLOCATION.md) | Distinguish observed metrics from resource enforcement | enforcement `NOT_IMPLEMENTED` |
| [METH-013](./METH-013-STRICT-DATA-DEDUPLICATION.md) | Exact canonical-content identity; no semantic auto-dedup | digest implemented, dedup engine `NOT_IMPLEMENTED` |
| [METH-014](./METH-014-GROUNDEDNESS-RULE.md) | Claim/source/implementation groundedness review | documentary/evidence |
| [METH-015](./METH-015-HISTORICAL-EVIDENCE-RECONCILIATION.md) | Reconcile historical/periodic evidence and branch-snapshot visibility without retroactivity | retained evidence lifecycle |

## Method contract

Every methodology should answer five questions:

1. **What exact repository surface or evidence does it apply to?**
2. **What are the real inputs?**
3. **What procedure is actually performed?**
4. **What output can be supported?**
5. **What does the procedure explicitly not prove or implement?**

For current structural validation, `scan_consistency.py` derives membership from this index and checks minimum procedure/evidence sections. That scanner does not validate the semantic quality of a methodology.

If no executable surface exists, the method must say so rather than inventing an implementation.

## Periodic and historical evidence relation

The methodology index is a durable procedure map, not a current-period status dashboard.

- Daily/periodic records preserve point-in-time source, numerical, structural, execution, and topology evidence.
- Weekly synthesis may aggregate or downgrade inherited evidence but cannot promote missing or failed evidence.
- Monthly/stage reconciliation records the strongest interpretation to a declared cutoff without backdating later evidence.
- Open/closed status for a particular week or month belongs to the corresponding time-scoped evidence record, not to this current methodology index.
- Historical 2026-08-27 statements about W35/August remain valid only at that recorded cutoff and are not rewritten here.

## Authority relationship

- ADR records accepted repository decisions/boundaries.
- Methodology records procedures.
- `SPECIFICATION.md` records the current engineering/behavioral contract.
- `CODE/**` records implementation.
- scanners and retained revision-matched run artifacts provide narrow evidence for their exact properties.
- `RESEARCH/**` and dated historical/audit records preserve point-in-time evidence.
- `REPRODUCIBILITY.md` defines what must be retained before a run/result can be described as reproducible.
- publication metadata identifies an archived software object and is not an execution or scientific-evidence upgrade.

A methodology cannot silently change a runtime constant, promote research to implementation, strengthen an evidence state beyond its support, or backdate later evidence.

## Current navigation

- [ADR index](../ADR/INDEX.md)
- [Engineering specification](../SPECIFICATION.md)
- [Evidence baseline](../EVIDENCE_BASELINE.md)
- [Reproducibility](../REPRODUCIBILITY.md)
- [Release policy](../RELEASE_POLICY.md)

## Historical calibration references

- [August stage audit through 2026-08-27](../historical-audits/03-stage-and-period-audits/2026-08-27--august-through-27--stage-audit.md)
- [Prior cutoff audit through 2026-08-23](../historical-audits/03-stage-and-period-audits/2026-08-23--august-through-23--stage-audit.md)


## 2026-10-04 special calibration

METH-015 now treats exact base revision and exact branch/ref identity as first-class reconciliation inputs. A sibling branch may contain a path that was not available to the run being reconstructed.

```text
BRANCH_SNAPSHOT_VISIBILITY
!= EVENTUAL_MAIN_VISIBILITY
```

## 2026-11-15 source-code interpretation note

The method membership above is unchanged. A source-level comparison of `CODE/nexus_core.py`, `CODE/contracts.py` and `CODE/liquid_morphing.py` sharpens three independent research questions:

1. **Numerical primitive:** METH-002 correctly defines input-sensitive `D_KL(P||Q)` when given explicit vectors.
2. **Orchestration integration:** Explicit three-weight input distributions now reach T-09 after validation; omitted fields retain the fixed default fixture. The current numeric contract does not retroactively validate historical runs or prove semantic coherence.
3. **Identity and transitions:** METH-006 distinguishes stable `input_digest` from timestamp-bearing `run_id`; method-level transition and evidence claims stay local to the in-memory reference behavior.

These are code-inspection findings, not new execution evidence. The indexed method definitions remain the owners of their procedures.
