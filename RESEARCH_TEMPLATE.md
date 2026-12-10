# Research Template / 科研记录模板

> **Current bilingual reading note / 当前双语阅读说明（2026-11-13）**  
> **中文**：只用于未来科研记录，不对已冻结时间点的失败、缺失或未验证结论追溯补证；本段是文档解释补充，不替代当前实现、具体测试或历史证据  
> **English**: For prospective research records only; do not backfill frozen historical failures, absences, or unknown outcomes. This is an interpretive guide, not a replacement for current code, individual tests, or dated evidence


Status: prospective research-record template
Scope: new research records only; durable open-research method is owned by `OPEN_RESEARCH.md`

## Language policy / 语言政策

English is the canonical/default language of this template. Chinese labels and guidance are provided for accessibility. If bilingual wording diverges, the English instruction governs; repository-native contracts remain authoritative over this template.

英文为本模板的默认与规范语言；中文标签与说明用于辅助理解；若双语表述出现差异，以英文说明为准；仓库原生 contract 对本模板始终具有更高权威；

Historical records are not rewritten by this template

## Repository positioning boundary / 仓库定位边界

Canonical repository positioning:
> Dependency-free Python reference research software for explicit data contracts, canonicalization, measurable state transitions, validation, and reproducible repository checks

Primary research domains:
research software; data contracts; canonicalization; state transitions; software validation; reproducibility

Explicit non-goals / disallowed interpretations:
mathematical axiom system; foundation model; autonomous agent; universal truth engine; general safety proof

This repository defines its own research identity through current repository contracts, implementation, methodology, and maintained metadata

```text
External Classification != Repository Identity
Inferred Topic != Canonical Research Domain
Keyword Match != Project Purpose
Indexing Ontology != Repository Architecture
Scholarly Graph Representation != Repository Self-Definition
```

External systems such as Zenodo, DataCite, OpenAlex, OpenAIRE, search engines, citation indexes, or automated classifiers are downstream representations
They may be recorded as observations but never silently redefine this repository

Public research scope and workflow roles are described in [OPEN_RESEARCH.md](OPEN_RESEARCH.md). Existing canonical positioning and repository-native research workflows remain intact.

### External classification check

Optional: complete this check only when the study concerns repository positioning or publication metadata. For other studies, omit this section or record NOT_APPLICABLE; do not run a downstream classifier merely to fill the template.

- Channel / platform:
- Observed classification:
- Observation time:
- Compared against canonical positioning:
- Check status: RUN / NOT_RUN
- Alignment (only when RUN): ALIGNED / PARTIALLY_ALIGNED / MISCLASSIFIED / CLASSIFIER_NOISE
- Required repository change: NONE unless a verified defect exists in repository-owned positioning or metadata
- External classification alone does not justify changing repository identity
- Downstream correction candidate:

A downstream misclassification is evidence about the classifier or metadata projection, not evidence that the repository should change research identity

## Research identity / 研究身份

- Research record ID:
- Record type: Daily / Weekly-derived / Monthly-derived / Special / Experiment / Other
- Logical date or period:
- Actual execution date:
- Execution window:
- Record provenance:
- Base revision:
- Observed branch/ref snapshot:
- Research object identity:
- Evidence/source identity:
- Runtime/environment identity:
- Current-state cutoff:
- Prior related record:

Use `UNKNOWN`, `NOT_APPLICABLE`, `NOT_EXECUTED`, or `NOT_OBSERVED` instead of inference from neighboring fields

## Research question / 研究问题

State one question that can be contradicted by evidence

## Falsifiable hypothesis or judgment under test / 可证伪假设

- Proposed explanation:
- Support condition:
- Falsifier:

### 研究记录的时间与发布身份 / Temporal and publication identity

- 中文：声明实验输入与固定样例、源 Git commit、计算／执行命令、观察截止点、原始输出、Weekly/Monthly 继承关系、失败和未知项，并按具体引用对象区分 software concept DOI 与 release-specific DOI；不以已发布 DOI 证明当前测量已通过
- English: Record input and fixed fixtures, source commit, actual computation/command, cutoff, raw output, Weekly/Monthly inheritance, failures and unknowns; distinguish family concept DOI from version-specific DOI for the object actually cited. DOI publication is not evidence that a current measurement passed

## Evidence or source basis / 证据基础

For each material source or input record identity, authority, time, supported proposition, limitation, and independence where relevant

Repository publication, DOI presence, index inclusion, or classifier labels do not create scientific validity by themselves

## Identity boundary / 身份边界

List identities that must not collapse in this study, such as object, source, dataset, configuration, run, Git ref, store, target, evaluator, timestamp, or version

## Controls / 控制条件

- Held constant:
- Changed:
- Baseline:
- Known confounders:

## Trial or bounded evidence procedure / 实验或有界证据过程

Describe exactly what was executed or inspected

If no execution occurred, say so explicitly

## Raw observations / 原始观测

Record direct observations only

```text
raw observation != interpretation
source existence != source truth
checker present != checker executed
checker pass != scientific truth
```

## Counterexample / 反例检查

Attempt at least one condition that would break the preferred interpretation
If not executable, record why

## Interpretation / 解释

Separate verified facts, evidence-based inference, and unknowns

## Provisional conclusion / 暂时结论

Allowed states include
- OBSERVATION
- CANDIDATE
- FINDING where repository-specific thresholds are satisfied
- NO_CONCLUSION
- UNKNOWN
- PARTIAL
- DEGRADED
- REFUTED
- INVALIDATED

Do not manufacture a positive conclusion for cadence completeness

## Research increment / 研究增量

Record only what this study actually added
- new evidence
- new counterexample
- narrower boundary
- reusable case
- corrected interpretation
- invalidated claim
- new uncertainty
- NONE

Research activity itself does not imply implementation, validation, reproduction, adoption, or impact

## Retest condition / 复验条件

State what must change, what must remain fixed, and what stronger evidence would alter the conclusion

## Repository-specific research surfaces
Record when relevant
- contract or implementation surface
- canonical input and fixture identity
- Git revision and branch/ref snapshot
- Python/environment identity
- transition or divergence metric identity
- executed command and raw result
- validation boundary and explicit non-claim

A method or checker can support only the property it actually observes

## Permanent separation rules

```text
research record != capability claim
repository self-definition != external ontology assignment
current truth != historical truth
publication != validation
usage != adoption
citation != reproduction
metadata consistency != scientific correctness
```

This template complements repository-native METHOD, METHODOLOGY, SOP, evidence contracts, and executable checks
When a repository-specific contract is stricter, the stricter repository-specific rule wins

## Reproduction and artifact handoff / 复验与产物交接

Complete when this record produces a reusable artifact or reports a rerun; otherwise use `NOT_APPLICABLE`. Keep the comparison criterion explicit before interpreting a rerun.

- Object and resolved revision:
- Archival anchor, when available: software-family concept DOI and exact version DOI recorded separately
- Input and environment references:
- Review basis: name any documentary inspection or bounded rerun; mark planned but unperformed checks `NOT_EXECUTED`. Independently of that evidence class, give the exact reviewed revision, reviewer relationship and result source when applicable. A different reviewer is not necessarily an independent replicator.
- Numerical result scope: When reporting numerical evidence, give the input identity, metric direction and units, denominator or stopping rule, and indicate whether the reader inspected a retained result, reran a fixed fixture, or independently reproduced the stated test. These are distinct evidence classes.
- 报告数值证据时注明输入身份、度量方向和单位、分母或停止条件，并区分查阅留存结果、复跑固定夹具与独立复现指定实验。三者的证据等级不同。
- Procedure or command actually executed:
- Comparison criterion and expected observable:
- Produced artifact references and byte hashes, where applicable:
- Observed comparison result and unresolved differences:

Contract and state-transition artifacts: identify the input contract, canonical representation and validation result.

Link the supporting record or artifact for any reported rerun. A prepared command or matching metadata alone is not an executed reproduction. Preserve earlier observations when recording a later comparison.
