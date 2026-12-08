# Plasma Daily Pipeline — 2026-12-08 / Binary64 comparator controls

## Identity and scope
Task: axiom/plasma/A1–A4
Producer: Codex / GPT_NATIVE / HUMAN_REQUESTED
Base main: 1f98b53680d9c099000d53d527d5ea5e17fe3e12
Observation: 2026-12-08T01:33:45.290342+00:00
Execution provenance: exact-source local bounded run, Python 3.12.16
Formal pipeline status: PARTIAL; standalone synthetic control is not deployment maturity

## A1 — source, hypothesis and previous correction
The Dec07 forward note warned that printed rounding can hide a one-ULP comparator change.
Today derives every threshold from this invocation's measured binary64 divergence, instead of transcribing a rounded decimal.
Fixed distribution [0.2,0.2,0.6] versus [0.1,0.2,0.7]; change only the configured divergence limit.
Hypothesis: equality is admitted, one representable step below is rejected, one above is admitted.

## A2 — actual scanners
- scan_kl_divergence.py: exit 0; KL contract: passed
- scan_consistency.py: exit 0; AXIOM_CONSISTENCY_EVIDENCE={"adr_count": 16, "adr_index": "ADR/INDEX.md", "contract": "axiom_document_topology", "contract_version": "2026-08-28", "failures": [], "methodology_count": 15, "methodology_index": "METHODOLOGY/INDEX.md", "status": "passed"}
Source identity checked against current remote blobs for 6 execution files before imports.
- Scanner entry points and exit codes are retained above; the original full command lines, arguments and labeled KL unit were not retained in this record.
- A3 retains the exact binary64 comparator values for the ordered input pair shown in A1. These values establish the local comparison boundary, not a unit verified from a scanner receipt.

## A3 — actual bounded execution
| Limit relationship | Binary64 hex | Observed decision |
| --- | --- | --- |
| One ULP above | 0x1.79f88e282bfd5p-5 | COMPLETED |
| Equal | 0x1.79f88e282bfd4p-5 | COMPLETED |
| One ULP below | 0x1.79f88e282bfd3p-5 | EXPECTED_REJECTION |

Each admitted invocation produced ten events. Expected rejection is asserted, not an unhandled error.
True, NaN and negative limit controls were rejected with TypeError/ValueError; three invalid values are not three scientific experiments.
No probabilistic error rate or general distribution claim is established.

## A4 — topology and handoff
Structural scanner found 16 ADR and 15 methodology entries with no reported failures in its configured scope.
The [Dec07 manifest](2026-12-07-pipeline-manifest.md) remains unchanged; this is a later repeat plus the above-threshold control and hexadecimal identity.
W50 and December OPEN; W49 is not credited with this Dec08 invocation.

## Counterevidence and limits
Comparators operate on this implementation's numeric domain; exact outcomes may differ in another arithmetic implementation.
No original external protocol dataset, distributed topology deployment or independently reproduced experiment is claimed.
Source tests and local controls are not independent Human Review.
