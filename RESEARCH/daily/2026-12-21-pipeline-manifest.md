# Plasma Daily — 2026-12-21 / Scale invariance is not normalization availability

## ZECP Metadata

- Logical date: 2026-12-21 Asia/Shanghai
- UTC observations: 2026-12-21T03:21:37.243990Z–03:21:37.248460Z and 2026-12-21T04:02:03.304124Z
- Source main: `97a0954bb44b2e7ae2f5f29e081011450be605a4`
- Producer: Relay, maintainer-requested prospective local candidate; Python 3.12.16, source loaded in memory

## A1 — Source and input

[Daily contract](README.md) and [native implementation](https://github.com/lostlight530/Axiom-0/blob/97a0954bb44b2e7ae2f5f29e081011450be605a4/CODE/contracts.py) define positive-mass normalization and KL in nats. Native source blob `5ef0e0e6304482117c80d0d545e364c6beb95034`; [negative control from Dec20](2026-12-20-pipeline-manifest.md) varied a positive reference mass. This fixture instead varies the scale of both finite masses or of one histogram. Take M as Python `sys.float_info.max`; theoretical normalized vectors for (M,M) and (1,1) are both (1/2,1/2). Inputs are synthetic, not operational samples.

- Source retrieval time: `NOT_RETAINED` as a separately pinned acquisition receipt. The UTC observations above are local execution times, not retrieval times.

## A2 — Measured KL and topology gates

Pinned `scan_kl_divergence.py` (blob `4da500e9039f62ba1af5c149ebb8b17ea7d97ca1`) executed from verified source with its pinned dependencies using the CPython 3.12.16 in-memory harness with the scanner entry point set to `__main__`; the harness exited 0. No standalone shell invocation was recorded. Parsed output: `contract=kl_divergence, status=passed, identity=0.0, renormalized_identity=0.0, support_mismatch=infinity, failures=[]`. It does not exercise the additional scaled cases:

| P | Q | Native outcome | Applicable reference |
|---|---|---|---|
| (1,1) | (1,1) | 0.0 | 0 nats |
| (M,M) | (M,M) | `OverflowError` | 0 nats |
| (M,M) | (1,1) | `OverflowError` | 0 nats |
| (M,0) | (1,0) | 0.0 | 0 nats |
| (1,0) | (0,1) | +∞ | exact support mismatch |

Failure is raised by finite-input summation before normalization, distinct from Dec20's overflowing ratio after normalization. Supplementary classification: `FINITE_INPUT_NORMALIZATION_OVERFLOW`, not support mismatch. `scan_consistency.py` and its `axiom_document_topology` JSON: `NOT_EXECUTED`; no structural gate success is inferred from numerical execution.

## A3 — Bounded execution gate

`NOT_EXECUTED`: formal A2 gate incomplete, with supplementary numerical failures retained. No 100-run count, suite total or hosted receipt was created.

## A4 — Topology and index

`NOT_EXECUTED`; no topology claim beyond the configured contract. Dated navigation is a declaration of file scope, not a passed structural scan. No implementation, production or archived result changed.
