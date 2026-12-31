> [!NOTE]
> **Current architecture interpretation — 2026-09-18**
> - **Subject class:** `DECISION`
> - **Role:** Current architecture decision: **Canonical JSON preserves payload semantics**
> - **Authority:** Current repository-native design rationale and constraint for the architecture surface expressed by this decision
> - **Current meaning:** The owning proposition is the subject named above. Read its implementation anchors against current `CODE/**` and `SPECIFICATION.md`; the ADR preserves why the constraint exists and how it should bound present interpretation
> - **Evidence / implementation boundary:** An accepted ADR does not prove execution, scientific validation, external-system behavior, or historical task completion. Legacy terminology in the filename does not broaden the narrower current proposition stated by the document body
> - **Cross-document relation:** `SPECIFICATION.md` owns current implementation semantics; `METHODOLOGY/**` owns repeatable procedure; dated evidence owns point-in-time observation; index/navigation files do not add evidence
> - **Update trigger:** Update when this decision changes, its implementation anchor contradicts it, or a confirmed authority/evidence conflict requires explicit reconciliation
> - **Preservation rule:** Existing decision history, rationale and examples remain in the same file. This pass clarifies current architecture meaning without deleting the original record

# Canonical JSON preserves payload semantics

## 中文专业对照 / Chinese technical counterpart

**本 ADR 的可核对命题 / Auditable proposition:** Canonical JSON 与摘要描述精确字节身份而非语义真理

**English owner:** Canonical JSON preserves payload semantics

**具体判据 / Operational reading:** 判断本条记录时应同时定位当前 `SPECIFICATION.md`、适用源码、精确版本与该文件所列的证据边界，不能把历史设计决定当成已发生的运行结果 / The decision's implementation and validation must be established independently at the exact revision

| Original section / 英文原章节 | 中文阅读定位 / Chinese reading section |
| --- | --- |
| Context | 背景与触发条件 |
| Decision | 已接受的决策 |
| Consequences | 后果与代价 |
| Evidence boundary | 证据适用范围 |
| Scope boundary | 规范化适用范围 |
| Input identity is not trace identity | 输入身份与执行轨迹身份的区别 |

**保留原则 / Preservation:** 原有决策正文、状态、历史解释与例外保持不变，本双语章节仅提供当前可检验的阅读路径 / Existing decision text and historic states remain the owner; this is a language and navigation addition


- Decision date: 2026-08-05
- Review calibration: 2026-08-24
- Status: Accepted
- Implementation anchor: `CODE/contracts.py`

## Context

Deterministic serialization is narrower than semantic normalization. Earlier transformations that changed case or punctuation could alter caller data.

## Decision

`canonical_json(value)` defines the repository byte-level canonicalization contract:

- JSON-compatible values only
- mapping keys sorted
- Unicode preserved
- compact separators
- non-finite numeric values rejected
- original scalar/string content preserved

`stable_digest(value)` is SHA-256 over those canonical UTF-8 bytes.

## Consequences

Permuting key insertion order within the supported string-key JSON object domain, without changing values, produces stable serialized bytes. The human-interpreted meaning of scalars is not a property established by serialization; the current Python encoder also projects some distinct Python container/key representations onto the same JSON text.

## Evidence boundary

A stable digest supports canonical-content identity under this exact canonicalization contract and the SHA-256 collision-resistance assumption; compare canonical bytes directly when they are available and exact equality is material. It is not an injective encoding of all Python objects.

It does not establish:

- semantic equivalence
- source provenance
- authorship
- authorization
- truth
- integrity against a trusted external authority

Changing the canonicalization contract changes digest identity and must be treated as a versioned interpretation change.

## Scope boundary

This ADR does not describe general context ingestion, retrieval, memory, or document normalization. Axiom's executable implementation here is byte-level canonicalization and hashing only.

## Input identity is not trace identity

The repository has two distinct hashes with different objects: `input_digest = stable_digest(raw_input)` and orchestration `run_id = stable_digest({"input": input_payload, "events": events})`. The latter includes wall-clock `observed_at` fields in event records, so repeating the same raw input can preserve `input_digest` while changing `run_id`. Neither digest authenticates the producer or validates the truth of an input.

This distinction matters when comparing duplicate payloads, traces and claimed deterministic behavior. Equal canonical input identity is not equal execution history, and matching serialized content does not license record deletion or evidence promotion.

## Raw input versus normalized numerical representation — 2026-12-30 evidence

The current reference pipeline computes the identity of the canonical raw JSON before deriving normalized weights. Normalization is a many-to-one projection: positive scale can change the raw payload while preserving the probability vector. The [December 30 native control](../RESEARCH/daily/2026-12-30-pipeline-manifest.md) actually compared [1,2,7] with [10,20,70] at the fixed implementation revision: both normalized to (0.1, 0.2, 0.7), both produced KL=0 nats and ten completed reference events, but their input digests differed. A separate 100-run family preserved the same tested KL value across distinct raw input digests. This is an executed bounded witness for the distinction, not a theorem of floating-point invariance at arbitrary scales or evidence of production behavior.

For comparison records, retain the input digest, normalized weights, normalization/code revision and KL units independently. Equality of derived weights or KL supports only that numerical surface; it does not establish equality of the original input, authority, event trace or execution identity. This addition supplies a current source-linked counterexample without altering the original accepted serialization decision.

中文技术边界：规范化概率向量是原始权重的派生投影，两个原始请求可以具有相同概率分布与 KL，却保留不同输入摘要；实际采集时分别记录原始摘要、规范化值、算法版本和 KL 单位，不能把派生数值相等升级为请求身份、运行身份或授权相同

## JSON projection versus Python object identity / JSON 投影与 Python 对象身份
`canonical_json` in [contracts.py](../CODE/contracts.py) uses Python JSON serialization with sorted keys and finite numeric constraints. It does not implement a reversible Python type encoding or validate a caller-owned schema. [The existing canonicalization test](../tests/test_contracts.py) verifies stable ordering and digest equality for identical canonical content, not bijective type identity.
中文：规范字节一致不代表原始对象类型或来源一致，应用层数据模式仍需独立验证
