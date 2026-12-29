> [!NOTE]
> **Current architecture interpretation — 2026-09-18**
> - **Subject class:** `METHOD`
> - **Role:** Current methodology: **Canonical JSON serialization and digest method**
> - **Authority:** Repository-native method authority for the procedure, assumptions, thresholds, evidence treatment and limitations expressed by this file
> - **Current meaning:** The method owns the procedural semantics named above. Read steps and thresholds as a contract for how the repository should reason or check, not as evidence that the method executed at the current revision
> - **Evidence / implementation boundary:** Method definition != method execution. Conceptual procedures do not become runtime capability without an implementation anchor, and historical examples retain their own cutoff rather than defining present status
> - **Cross-document relation:** `SPECIFICATION.md` and current `CODE/**` bound implementation; ADRs explain durable design choices; dated evidence and periodic records provide observations without redefining the method
> - **Update trigger:** Update when the procedure, assumptions, thresholds, implementation mapping, evidence semantics or historical/current boundary materially changes
> - **Preservation rule:** Existing procedure, examples and rationale remain in the same file. Current clarification is additive and does not erase earlier method history

# Canonical JSON serialization and digest method

## 中文方法正文导读 / Chinese method counterpart

**准确研究对象 / Actual method:** Canonical JSON 与 SHA-256 决定规范字节身份，不等于 semantic deduplication 或 run_id

**English procedure owner:** Canonical JSON serialization and digest method

**输入—方法—产出 / Input, procedure and output:** 本方法应以其原始 `Inputs`、`Procedure` 与 `Outputs` 逐项限定适用对象，失败条件必须保留原先的 `Failure conditions`，没有匹配版本的实测命令时不登记为 `EXECUTED` / Match actual inputs, procedure and outputs, retain failure cases, and never infer execution from the method's presence

| Source heading / 英文原章 | 中文对应 / Chinese section |
| --- | --- |
| Objective | 目标 |
| Inputs | 输入及前置条件 |
| Procedure | 方法步骤 |
| Outputs | 结果和适用范围 |
| Failure conditions | 失败条件 |
| Evidence boundary | 证据边界 |
| Exact serialization contract and adversarial examples | 相应方法的当前约束 |

**代码与证据 / Code and evidence:** 按 `SPECIFICATION.md`、相应 `CODE/**` 函数和运行收据确认功能范围；本补充不提高原有验证等级 / Use the exact implementation and receipts to verify actual capability, this reading layer does not raise evidence grade


- Method version: 2026-08-24
- Implementation anchor: `CODE/contracts.py`

## Objective

Produce deterministic JSON serialization/digest evidence without changing payload semantics or treating byte identity as semantic truth.

## Inputs

- JSON-compatible value
- implementation revision
- any external schema/classification information, when relevant to the surrounding claim

## Procedure

1. Pass the value through the repository canonical JSON function.
2. Preserve string/scalar content; do not uppercase, tokenize, or normalize meaning. When originating from Python rather than parsed JSON, independently validate the expected JSON schema/type domain before treating the result as record identity.
3. Sort mapping keys and use the implementation's compact JSON representation.
4. Reject non-finite numeric values.
5. Encode the canonical text as UTF-8 when byte identity is required.
6. When a digest is needed, compute the repository's SHA-256 digest over the canonical representation.
7. Record the value/fixture identity and code revision for any reproducibility claim.

## Outputs

- canonical JSON representation
- SHA-256 digest when requested
- validation failure when the value is outside the implemented JSON contract

## Failure conditions

Do not claim successful canonicalization when serialization failed, non-finite values were accepted outside the contract, payload strings were semantically mutated, or the digest input cannot be identified.

## Evidence boundary

Matching canonical bytes or digest establishes byte-level identity under the same serialization contract. It does not establish semantic equivalence, factual truth, authorization, freshness, or provenance.

## Exact serialization contract and adversarial examples

`canonical_json` calls `json.dumps(..., ensure_ascii=False, allow_nan=False, sort_keys=True, separators=(",", ":"))`. The resulting UTF-8 bytes, not a semantic representation of the world, are hashed by `stable_digest` with SHA-256. Permuting mapping key insertion order should preserve the canonical serialization under this implementation; changing a string's case or punctuation should not. Python JSON numeric representation is part of the chosen serialization contract; never silently equate distinct numeric/string types or use the digest as source authentication.

The digest is **not** a durable run identifier. In `CODE/nexus_core.py`, `run_id = stable_digest({"input": input_payload, "events": events})`; each event includes `utc_now()`. Two equivalent inputs can therefore have different run IDs while their separately computed `input_digest` matches. When a research claim is about input identity, cite `input_digest`; when about one emitted event trace, use `run_id` with the observed events.

An implementation change to serialization rules, float behavior, or trace fields changes identity meaning and requires explicit version comparison; matching hashes from different normalization contracts cannot be assumed comparable.


## Projection controls / 序列化投影对照 — 2026-12-30

The exact [contracts.py](https://github.com/lostlight530/Axiom-0/blob/569c87a4f8e24e60ac0afa4c90a23e08817a11ac/CODE/contracts.py) blob was loaded in memory and the following synthetic calls executed on CPython 3.12.16, Linux x86_64 (2026-12-29 UTC / 2026-12-30 Shanghai). The paired examples intentionally include Python-only representations to expose the contract's domain, not to expand the set of accepted data schemas.

| Input comparison / 对照输入 | Canonical result / 实测序列化结果 | Consequence / 含义 |
| --- | --- | --- |
| `{"d": (1, 2)}` vs `{"d": [1, 2]}` | both `{"d":[1,2]}`; their repository digests compared equal | tuple/list Python identity is not preserved |
| `{1: 1}` vs `{"1": 1}` | both `{"1":1}` | a Python integer key may be projected to a JSON string key |
| `{"a": 1}`, `{"a": 1.0}`, `{"a": True}` | `{"a":1}`, `{"a":1.0}`, `{"a":true}` | JSON textual representations here differ despite Python numeric equality conventions |
| `{1: "a", "1": "b"}` | `TypeError` from mixed-key sorting | encoder is not a universal Python-object normalizer |

To reproduce: import `canonical_json` and `stable_digest` from `CODE.contracts` at the specified revision, serialize the paired objects and compare the strings before comparing their digests. Capture the exception from the mixed-key call. A test of equality after this projection is not a test that original Python objects were identical; a cryptographic collision investigation would instead require different canonical bytes with the same digest, which was not observed here.

中文：四组固定样例显示相等摘要可能来自相同规范字节的投影，而不是哈希碰撞；相等或不同序列化只对应实际字符串比较，无法重新获得原对象类型、来源权属或删除授权；对于严格 JSON 数据，先声明允许的键和容器类型，再执行本方法
