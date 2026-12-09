# Plasma Daily Pipeline — 2026-12-09 / Scale invariance and explicit scanner receipts

## Identity and scope
Task: axiom/plasma/A1–A4
Producer: Codex / GPT_NATIVE / HUMAN_REQUESTED
Base main: 4305d11ac9c9d486e0c643521b0c074d9c10c4d6
Observed at: 2026-12-09T01:01:05.625494+00:00; Python 3.12.16
Formal pipeline status: PARTIAL; standalone synthetic controls are not a deployed external protocol evaluation

## A1 — hypothesis and exact input
Question: does independent positive rescaling of both raw distribution vectors preserve this implementation’s normalized divergence?
Base: p=[0.2,0.2,0.6], q=[0.1,0.2,0.7]. Scaled control: p=[2,2,6], q=[1,2,7].
Identity and disjoint-support controls distinguish the finite result from an always-zero implementation.
Dec08 comparator receipt limitations remain unchanged; today records its own full commands and raw scanner output.

## A2 — actual scanner execution

Command: `python -B -X utf8 scan_kl_divergence.py`; exit 0
```text
KL contract: passed
KL_EVIDENCE={"contract": "kl_divergence", "failures": [], "observations": [{"case": "identity", "d_kl": 0.0, "expected": 0.0, "within_tolerance": true}, {"case": "renormalized_identity", "d_kl": 0.0, "expected": 0.0, "within_tolerance": true}], "status": "passed", "support_mismatch": "infinity"}
```

Command: `python -B -X utf8 scan_consistency.py`; exit 0
```text
AXIOM_CONSISTENCY_EVIDENCE={"adr_count": 16, "adr_index": "ADR/INDEX.md", "contract": "axiom_document_topology", "contract_version": "2026-08-28", "failures": [], "methodology_count": 15, "methodology_index": "METHODOLOGY/INDEX.md", "status": "passed"}
repository structural consistency: passed within documented scope
```

## A3 — actual bounded numerical observations
Values in this table are directional `D_KL(P || Q)` in natural-log nats from the pinned `kl_divergence` implementation in `CODE/contracts.py`. A2's identity cases are scanner controls, not measurements of the base/scaled pair.

| Case | Divergence (nats) | Exact binary64 |
| --- | --- | --- |
| base | 0.04613902821563412 | 0x1.79f88e282bfd4p-5 |
| scaled | 0.04613902821563412 | 0x1.79f88e282bfd4p-5 |
| identity | 0.0 | 0x0.0p+0 |
| support | infinity | inf |

Both admitted orchestrator invocations produced ten events; same implementation and synthetic input family, not two independent experiments.

## A4 — topology and custody
Actual structural scanner reports 16 ADR and 15 methodology members, with no configured failures. Exact execution source blobs:
- `CODE/contracts.py` — `5ef0e0e6304482117c80d0d545e364c6beb95034`
- `CODE/liquid_morphing.py` — `f5e5410d9326eb6e55c18a9f16064811e8ff509e`
- `CODE/nexus_core.py` — `fd54776a5f2e607bf8c146b90901f851f49928fc`
- `CODE/__init__.py` — `0d86ea8cd1611877827680a9030b7d56c2867445`
- `scan_kl_divergence.py` — `4da500e9039f62ba1af5c149ebb8b17ea7d97ca1`
- `scan_consistency.py` — `357d2ea4fb02facfa1f568ad31c9536bd1fb4656`

## Counterevidence and limits
Identity returns 0; disjoint support returns infinity. This finite control does not prove scale invariance for every numeric magnitude or arithmetic implementation. No universal zero entropy, scientific truth, independent replication or distributed deployment claim.

## Next handoff
W50 and December OPEN. Retest extreme underflow/overflow and separately specified external protocol inputs before broadening the conclusion. Historical manifests and archives unchanged.
