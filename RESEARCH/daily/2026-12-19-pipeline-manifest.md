# Plasma Daily — 2026-12-19 / Directional support is part of the measurement

## ZECP metadata

- Logical date: 2026-12-19 Asia/Shanghai
- Actual local execution: 2026-12-19T03:27:56.142Z–03:27:56.664Z
- Source main: `4a578c74ceaa30c31350e8b5326896339775914f`
- Producer: Relay / HUMAN_AUTHORIZED_SUBSTITUTE
- Environment: CPython 3.12.16, Linux, offline fixed fixtures
- Pipeline status: PARTIAL / LOCAL_REFERENCE_EXECUTION_ONLY

## A1 — Source and input

Read the [daily contract](README.md) and [pinned distribution contract](https://github.com/lostlight530/Axiom-0/blob/4a578c74ceaa30c31350e8b5326896339775914f/CODE/contracts.py), blob `5ef0e0e6304482117c80d0d545e364c6beb95034`, before the recorded execution. The [December 18 projection control](2026-12-18-pipeline-manifest.md) changed the category representation; this run instead holds the category map fixed and reverses the input roles. Categories are synthetic and ordered; no external empirical input was used.

## A2 — Numerical scan, structural scan, and directional controls

`python3 scan_kl_divergence.py` (blob `4da500e9039f62ba1af5c149ebb8b17ea7d97ca1`) exited 0. Its JSON receipt recorded both identity cases at 0 nats, support mismatch as infinity, and no failures. `python3 scan_consistency.py` (blob `357d2ea4fb02facfa1f568ad31c9536bd1fb4656`) independently exited 0, with the following machine receipt:

```json
{"adr_count":16,"adr_index":"ADR/INDEX.md","contract":"axiom_document_topology","contract_version":"2026-08-28","failures":[],"methodology_count":15,"methodology_index":"METHODOLOGY/INDEX.md","status":"passed"}
```

| Control | P | Q | Observed D_KL(P∥Q), nats |
| --- | --- | --- | ---: |
| Base → expanded | [0.5,0.5,0] | [0.25,0.25,0.5] | 0.6931471805599453 |
| Expanded → base | [0.25,0.25,0.5] | [0.5,0.5,0] | +∞ |
| Shared coordinate permutation | [0,0.5,0.5] | [0.5,0.25,0.25] | 0.6931471805599453 |
| Identical support and weights | [0,0.5,0.5] | [0,0.5,0.5] | 0 |

The two finite nonzero results matched ln(2) with relative tolerance 1e-12. The reversed control asserted positive infinity; the identity asserted exact returned zero. This rules out treating the scalar as a symmetric distance on these inputs, while showing that the shared renaming did not change this fixture. Preserve the ordered P/Q identities and matched coordinate map in downstream evidence. No claim is made about untested vectors, upstream systems, or external replication.

## A3 — Bounded execution

`bash test_100.sh` exited 0 and its repeat entrypoint returned passed for the requested 100 fixed-fixture iterations. `python3 -m unittest discover -s tests` exited 0: 39 tests passed. These are not 100 independent observations or a formal production replay.

## A4 — Topology and index

The independent structural scan checked the ADR and methodology indexes. The current Native Daily index gains one link. The clone displayed a pre-existing line-ending normalization in an October manifest; that path is outside the staged diff and was not used for today's directional control. No implementation or historic file was changed. W51 remains OPEN; A5 and A6 were not run here.
