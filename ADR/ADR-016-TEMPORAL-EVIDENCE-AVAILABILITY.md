> [!NOTE]
> **Current architecture interpretation — 2026-10-04**
> - **Subject class:** `DECISION`
> - **Role:** Current architecture decision: **Temporal evidence availability is multi-dimensional**
> - **Authority:** Current repository-native design rationale and constraint for the architecture surface expressed by this decision
> - **Current meaning:** The owning proposition is the subject named above. Read its implementation anchors against current `CODE/**` and `SPECIFICATION.md`; the ADR preserves why the constraint exists and how it should bound present interpretation
> - **Evidence / implementation boundary:** An accepted ADR does not prove execution, scientific validation, external-system behavior, or historical task completion. Legacy terminology in the filename does not broaden the narrower current proposition stated by the document body
> - **Cross-document relation:** `SPECIFICATION.md` owns current implementation semantics; `METHODOLOGY/**` owns repeatable procedure; dated evidence owns point-in-time observation; index/navigation files do not add evidence
> - **Update trigger:** Update when this decision changes, its implementation anchor contradicts it, or a confirmed authority/evidence conflict requires explicit reconciliation
> - **Preservation rule:** Existing decision history, rationale and examples remain in the same file. This pass clarifies current architecture meaning without deleting the original record

# Temporal evidence availability is multi-dimensional

## 中文对应专业说明 / Chinese technical counterpart

**专业主题 / Subject:** 时间位置、执行状态、分支快照可见性与当前证据完整性分别判断；同基线不等于同一观察时点

**Owning English title:** Temporal evidence availability is multi-dimensional

**有效性 / Scope of authority:** 需要按具体章节识别其所引用的源码版本、历史观察截止点、原始证据与任何尚未解决的冲突，不能因为已有技术概念、文档或 DOI 就推断真实系统已经执行 / Retain exact revision, historical cutoff, actual evidence and unresolved conflicts rather than upgrading a documentary description into runtime completion

| Original section / 原章节 | 中文阅读定位 / Chinese section meaning |
| --- | --- |
| Context | 背景 |
| Decision | 决策 |
| Reconciliation semantics | 与本文件主题相关的证据或方法部分 |
| Temporal causality | 与本文件主题相关的证据或方法部分 |
| Monthly boundary | 与本文件主题相关的证据或方法部分 |
| Relationship to repository layers | 与本文件主题相关的证据或方法部分 |
| Consequences | 后果 |
| Evidence boundary | 证据边界 |
| 2026-10-04 special calibration — branch-relative visibility | 与本文件主题相关的证据或方法部分 |

**交叉复核 / Cross-check:** 对当前实现使用 `SPECIFICATION.md` 与 `CODE/**`，对可复现性使用 `REPRODUCIBILITY.md`，对现存判断保留该文的证据级别 / Verify implementation and reproducibility in their owning layers without rewriting historic research


- Decision date: 2026-08-24
- Status: Accepted
- Scope: `RESEARCH/**`, periodic aggregation, reconciliation, and current evidence interpretation

## Context

August 2026 demonstrated that one word such as `missing`, `present`, or `complete` can collapse several different facts:

- logical date or target period
- whether an original task/run executed
- whether an artifact was generated
- whether it was delivered or committed
- whether it was visible to the aggregation snapshot that actually ran
- whether it exists in the repository now
- whether its substantive evidence fields were complete

These dimensions must remain separable because a path can exist today while the historical execution was late, blocked, incomplete, or only later reconciled.

## Decision

When the dimensions materially differ, Axiom evidence records keep these states separate:

1. `LOGICAL_DATE_OR_PERIOD`
2. `EXECUTION_STATE`
3. `GENERATION_EVIDENCE`
4. `DELIVERY_OR_COMMIT_STATE`
5. `BASE_REVISION`
6. `BRANCH_OR_REF_IDENTITY`
7. `AGGREGATION_SNAPSHOT_VISIBILITY`
8. `BRANCH_SNAPSHOT_VISIBILITY`
9. `EVENTUAL_MAIN_VISIBILITY`
10. `CURRENT_REPOSITORY_PRESENCE`
11. `SUBSTANTIVE_EVIDENCE_COMPLETENESS`

A later repository state does not retroactively rewrite an earlier execution-state fact.

Therefore:

- `CURRENT_REPOSITORY_PRESENCE = PRESENT` does not imply `AVAILABLE_AT_ORIGINAL_SNAPSHOT`
- visibility on a sibling branch does not imply visibility from the branch/ref actually used by an aggregation run
- `EVENTUAL_MAIN_VISIBILITY = PRESENT` does not retroactively change `BRANCH_SNAPSHOT_VISIBILITY` at the earlier cut
- two branches sharing the same base revision remain separate evidence snapshots after they diverge
- current path presence does not imply original execution success
- path completeness does not imply evidence completeness
- `MISSING_AT_SNAPSHOT` does not imply `NEVER_GENERATED` unless generation history independently supports that conclusion
- when non-generation and non-delivery cannot be distinguished, use `UNRESOLVED_DELIVERY_HISTORY`

## Reconciliation semantics

Historical Daily/Weekly/Monthly artifacts remain point-in-time records.

A later reconciliation may change the **current interpretation** of a historical artifact while preserving the original execution state.

A useful reconciliation identifies:

- original observation/run state
- later repository evidence
- corrected current interpretation
- unresolved dimensions
- precedence/scope
- explicit non-retroactivity

## Temporal causality

Availability history and source chronology are related but distinct.

If a persisted observation/check time precedes the material source event/publication time recorded for the same claim, classify the evidence as `TEMPORAL_PROVENANCE_CONFLICT` until independent history resolves the chronology.

A chronological conflict does not by itself prove fabrication; it means the stored chronology cannot support the observation as written.

## Monthly boundary

A partial-month stage audit is not a formal monthly closure.

Before the natural month ends, the current August synthesis remains provisional. A later final-month artifact must arise from actual later evidence rather than synthetic future dates.

## Relationship to repository layers

- ADR-013 limits verification/completion claims to the evidence surface actually used
- ADR-014 separates repository authority layers
- METH-015 defines the detailed historical reconciliation procedure

## Consequences

Repository history becomes more explicit, but delivery order, path presence, execution success, and evidence completeness can no longer be mistaken for one binary state.

## Evidence boundary

This ADR governs evidence interpretation only. It does not alter `CODE/**` behavior or create an implementation capability.

## 2026-10-04 special calibration — branch-relative visibility

The 2026-10-04 W40 Plasma sequence supplied a concrete repository-native calibration for this decision.

- Weekly Draft PR `#335` and Daily PR `#336` were created from the same then-current base revision.
- The Weekly branch could not consume Daily content that existed only on the sibling Daily branch.
- The Weekly record therefore retained a schedule-order / availability boundary at its own snapshot.
- Daily PR `#336` later merged to `main`.
- Weekly PR `#335` remained closed-unmerged delivery history.
- Weekly PR `#337` was rebuilt from the post-Daily current `main` and then merged.
- The later successful current Weekly does not make the earlier Weekly branch snapshot retroactively complete.

The durable interpretation is:

```text
SAME_BASE_REVISION
!= SAME_BRANCH_SNAPSHOT

SIBLING_BRANCH_PATH_PRESENT
!= INPUT_VISIBLE_TO_THIS_RUN

LATER_MAIN_VISIBILITY
!= EARLIER_BRANCH_VISIBILITY

CURRENT_SUCCESSOR_SUCCESS
!= EARLIER_DRAFT_INPUT_AVAILABLE
```

This calibration strengthens the existing temporal-evidence decision; it does not create a new runtime capability or rewrite PR `#335`.


## Fixed Git object recheck of W40 / W40 固定 Git 对象复核 — 2026-12-30

The [original Weekly PR #335](https://github.com/lostlight530/Axiom-0/pull/335), [Daily PR #336](https://github.com/lostlight530/Axiom-0/pull/336), and [successor Weekly PR #337](https://github.com/lostlight530/Axiom-0/pull/337) were re-read on 2026-12-29 UTC / 2026-12-30 Shanghai. Server-side PR status, actual commit parents, complete recursive trees (`truncated=false`), and the two Weekly texts agree on the following bounded delivery history. Path names are abbreviated in the table: D is `RESEARCH/daily/2026-10-04-pipeline-manifest.md`, W is `RESEARCH/weekly/2026-W40-weekly-manifest.md`.

| Fixed revision / 固定版本 | D blob or absence | W blob or absence |
| --- | --- | --- |
| [Original common base](https://github.com/lostlight530/Axiom-0/tree/29f44bb0363a466142af7f9e9cef6870c7585904) | ABSENT | ABSENT |
| [PR #335 head](https://github.com/lostlight530/Axiom-0/tree/e3eb11158168db3e0c7a93a13f57e963d9538356) | ABSENT | `57b718af660602bc42587ba9750d124b82a7f935` |
| [PR #336 head](https://github.com/lostlight530/Axiom-0/tree/557666e846f215d211d5c09dbd57761ccf5a2765) | `0890670136f7b90edc2d04501b7005f4c50b54e7` | ABSENT |
| [PR #336 merge and #337 base](https://github.com/lostlight530/Axiom-0/tree/cbf3afd3e85f3d38a3202fa4b6d63bb9ece3f69f) | `0890670136f7b90edc2d04501b7005f4c50b54e7` | ABSENT |
| [PR #337 head](https://github.com/lostlight530/Axiom-0/tree/9e53b0c422fd90fd7502765dd8f10fce3a060963) and [merge](https://github.com/lostlight530/Axiom-0/tree/394d2cfd800e5c05a6af0fc1d8826e77d9c5994a) | `0890670136f7b90edc2d04501b7005f4c50b54e7` | `9ec5f90f6c0e75fbd0856f4768758684fe4c857f` |

PR #335 was created 06:15:59 UTC and closed unmerged 08:49:02 UTC. Its REST response nevertheless contains a non-null `merge_commit_sha`; without `merged=true` and an actual merge timestamp, that field must not be treated as a production acceptance receipt. PR #336 merged 08:43:43 UTC; #337 was created 08:49:00 UTC from that verified merge and merged at 08:49:21 UTC. Its commit parent and tree confirm that it can contain the Daily artifact without changing the earlier #335 snapshot.

The #335 Weekly blob explicitly declares the 2026-10-04 Daily not yet available due to schedule order and has six numeric KL values plus `NOT_COMPUTED`. The #337 blob lists seven dates and seven retained fixture values, but explicitly preserves Daily-level `MISSING_DATA` fields. These distinguish path availability from claim/metric validity. The retrospective read did not observe the original producer's live file reads, command execution or external source retrieval; the Git snapshot evidence is direct, while actual original execution beyond the retained record is not independently replayed.

中文：本次从服务端回读原始并列分支、实际合并对象、后继分支及两份周报文本，确认旧快照不包含该日记录、后继快照拥有同一 Daily blob；未合并 PR 即使存在非空 merge_commit_sha 也不能认定已经交付，后继七日文件齐备也不能倒灌旧观察或自动填补原记录内部缺失字段
