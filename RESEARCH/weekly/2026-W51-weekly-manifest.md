# A5 Plasma evidence synthesis — 2026-W51

- Logical window: 2026-12-14 00:00 to 2026-12-21 00:00 Asia/Shanghai, end exclusive
- Source main: `97a0954bb44b2e7ae2f5f29e081011450be605a4`; review cut: 2026-12-21 Asia/Shanghai
- Producer: Relay, author of the current evidence reconciliation, not the historical source producer; logical dates kept independent of actual run/capture dates

## Fixed Daily inputs

Seven calendar slots were checked against the canonical path and exact blob at the pinned main. This is 7/7 manifest coverage, not a week of uniform run evidence.

| December day | Native manifest | Current blob |
|---|---|---|
| 14 | [Plasma Daily — 2026-12-14 / Tolerance is not bitwise equivalence](https://github.com/lostlight530/Axiom-0/blob/97a0954bb44b2e7ae2f5f29e081011450be605a4/RESEARCH/daily/2026-12-14-pipeline-manifest.md) | `f54736e2b07027fadc97a1c115aa05e73a6ba2ca` |
| 15 | [Plasma Daily — 2026-12-15 / Repeated measurement retains its execution identity](https://github.com/lostlight530/Axiom-0/blob/97a0954bb44b2e7ae2f5f29e081011450be605a4/RESEARCH/daily/2026-12-15-pipeline-manifest.md) | `9af02d2e444ed6bab9787141b327e0cccedd978b` |
| 16 | [Plasma Daily — 2026-12-16 / Divergence direction and support](https://github.com/lostlight530/Axiom-0/blob/97a0954bb44b2e7ae2f5f29e081011450be605a4/RESEARCH/daily/2026-12-16-pipeline-manifest.md) | `567f1a5cf492eeec8360bdd1db8a02353c0413f5` |
| 17 | [Plasma Daily — 2026-12-17 / Approaching a zero-support boundary](https://github.com/lostlight530/Axiom-0/blob/97a0954bb44b2e7ae2f5f29e081011450be605a4/RESEARCH/daily/2026-12-17-pipeline-manifest.md) | `ed24a37fc6228e45a4d102d717f8eb1e205ff5c8` |
| 18 | [Plasma Daily — 2026-12-18 / Category projection can hide divergence](https://github.com/lostlight530/Axiom-0/blob/97a0954bb44b2e7ae2f5f29e081011450be605a4/RESEARCH/daily/2026-12-18-pipeline-manifest.md) | `adb2f24d05792979ff53bf6979fe0cfc71d6cb05` |
| 19 | [Plasma Daily — 2026-12-19 / Directional support is part of the measurement](https://github.com/lostlight530/Axiom-0/blob/97a0954bb44b2e7ae2f5f29e081011450be605a4/RESEARCH/daily/2026-12-19-pipeline-manifest.md) | `9da186d8eb84b4da23bebe6396d67258433b32eb` |
| 20 | [Plasma Daily — 2026-12-20 / Finite reference support can overflow before the logarithm](https://github.com/lostlight530/Axiom-0/blob/97a0954bb44b2e7ae2f5f29e081011450be605a4/RESEARCH/daily/2026-12-20-pipeline-manifest.md) | `69163d4245bdba5d1c298ca366c086c381a99391` |

## Independent evidence dimensions and decision

- A1: distinguish synthetic probes and repository sources; the Dec15 authored run states no independent external source acquisition. Do not count repeated use of CODE/contracts.py as independent external sources. Keep producer from each dated manifest.
- A2 numerical conditions differ: Dec14 tolerances do not establish binary equivalence; Dec16–17 and Dec19 vary direction and support; Dec18 shows coarsening can remove discriminating information. Dec20 found positive normalized reference mass can still yield spurious infinity via intermediate ratio overflow. That held counterexample narrows interpretation of the passing in-scope controls. Keep the dimensions separate rather than pooling those numbers.
- A2 structural evidence is only the named topology outputs at their own revisions. A3 100-run receipts apply only where the manifest explicitly records the executed harness, not all inputs or deployments. Dec15 explicitly excludes a full unit suite. A4 index/navigation does not substitute for execution.
- Do not sum repeated benchmark fixtures, extrapolate supported distributions, or declare entire runtime healthy. This is a reviewed documentation synthesis with bounded observations, no runtime or config change.
- Disposition: `WEEK_COVERAGE_REVIEWED_WITH_LIMITS`. The calendar window is closed; earlier partial states are not erased. The Dec21 native source is outside W51. December `MONTH_OPEN`; A6 natural-month closure not due.
