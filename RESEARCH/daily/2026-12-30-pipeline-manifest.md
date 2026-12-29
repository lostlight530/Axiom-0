# Plasma Daily — 2026-12-30 / Equal normalized distribution does not establish input identity

## ZECP Metadata
- Logical Asia/Shanghai 2026-12-30; actual UTC 2026-12-29T16:06:29.316699+00:00; current-day bounded local prospective substitute, not scheduled producer or production telemetry
- Source main `1f749be40448d28d7c1cf175b062f257b44a215e`; Tree `3a6219cafef80af6c72fd64006729b4a57b1ff38`; CPython 3.12.16, isolated local subset; every used code, scanner and ADR/methodology document obtained and Git object bytes verified
- Pipeline Status: PARTIAL — bounded actual checks and reference executions complete; external scientific validation not established; December MONTH_OPEN, W53 in progress

## A1 Digital Archaeology

Question: can equal normalized probability and KL score identify the exact raw request? The fixed implementation calculates a SHA-256 over canonical JSON before normalizing distribution weights; the KL divergence is then based on normalized probabilities. Compare raw distributions [1,2,7] and [10,20,70], two fresh instances; separate from the stress denominator. Sources: [CODE/contracts.py](https://github.com/lostlight530/Axiom-0/blob/1f749be40448d28d7c1cf175b062f257b44a215e/CODE/contracts.py) blob `5ef0e0e6304482117c80d0d545e364c6beb95034`; [CODE/nexus_core.py](https://github.com/lostlight530/Axiom-0/blob/1f749be40448d28d7c1cf175b062f257b44a215e/CODE/nexus_core.py) blob `fd54776a5f2e607bf8c146b90901f851f49928fc`; [scan_consistency.py](https://github.com/lostlight530/Axiom-0/blob/1f749be40448d28d7c1cf175b062f257b44a215e/scan_consistency.py) blob `357d2ea4fb02facfa1f568ad31c9536bd1fb4656`; [scan_kl_divergence.py](https://github.com/lostlight530/Axiom-0/blob/1f749be40448d28d7c1cf175b062f257b44a215e/scan_kl_divergence.py) blob `4da500e9039f62ba1af5c149ebb8b17ea7d97ca1`

## A2 Algebraic Audit

- A2 Evidence State: CONSISTENCY_CHECK_PASS_WITHIN_SCOPE
- Actual ordered `python -B scan_kl_divergence.py` and `python -B scan_consistency.py` exited 0 before the reference runs
- `KL_EVIDENCE={"contract": "kl_divergence", "failures": [], "observations": [{"case": "identity", "d_kl": 0.0, "expected": 0.0, "within_tolerance": true}, {"case": "renormalized_identity", "d_kl": 0.0, "expected": 0.0, "within_tolerance": true}], "status": "passed", "support_mismatch": "infinity"}`
- `AXIOM_CONSISTENCY_EVIDENCE={"adr_count": 16, "adr_index": "ADR/INDEX.md", "contract": "axiom_document_topology", "contract_version": "2026-08-28", "failures": [], "methodology_count": 15, "methodology_index": "METHODOLOGY/INDEX.md", "status": "passed"}`

| Control | Normalized weights | KL nats | Events | Raw input digest |
| --- | --- | ---: | ---: | --- |
| [1,2,7] | 0.1,0.2,0.7 | 0 | 10 | `960d3190d3e7255d45d432c044b4b348f6ce4e3e19ff1672b5d97f1b7912bf15` |
| [10,20,70] | 0.1,0.2,0.7 | 0 | 10 | `c812cd0ab2ac34de5449d5d38c510f446c0f23dab3817ca7a81123d1b379657a` |

All four control assertions passed. Equal score and equal normalized vector do not imply equal raw input identity. The normalization removes scale, whereas the request digest retains raw canonical values. This control does not establish arbitrary numerical stability at extreme weights or input semantics beyond the stipulated fixture. Keep source input identity and derived representation separate in downstream evidence.

## A3 Sandbox Stress Test

- Executions: 100 sequential fresh reference instances; Successes: 100; Failures: 0
- Input family [2k,2k,6k] with k=1..100; 100 distinct run IDs and raw input digests; each completed ten ordered events; single observed KL value 0.04613902821563412 nats
- These are constructed bounded reference tests, not independent scientific samples, concurrency, remote production or durability tests. Original per-run raw receipts not retained. Two control calls above excluded

## A4 Topology and Index Alignment

Actual structural scan retained emitted JSON above; current index navigation adds only the dated manifest. No protected source or scheduling contract changed. Full unit suite and external scientific validation NOT_EXECUTED. December MONTH_OPEN; W53 and natural month not finalized.
