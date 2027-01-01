# Daily pipeline records

The canonical Daily artifact is `YYYY-MM-DD-pipeline-manifest.md`. Earlier whitepaper/archive/hypotheses files are historical formats, not the current SOP.

The retained [Daily whitepaper template](DAILY_WHITEPAPER_TEMPLATE.md) is classified as `NON_EVIDENTIARY_TEMPLATE_TEXT`: its unquestionable-conclusion guidance and literal entropy=0 footer are historical template text, not observations or current production instructions. For prospective research records, use the [current research template](../../RESEARCH_TEMPLATE.md) together with the Daily contract below; the original whitepaper template remains unchanged.

## A1–A4 contract

| Stage | Required evidence | Failure/absence state |
| --- | --- | --- |
| A1 — source and input | source identity, version/date, retrieval time, input identity or digest | `NOT_VERIFIED`, `MISSING_DATA`, or a named provenance conflict |
| A2 — independent scans | KL evidence and structural evidence recorded separately, including command, exit code, and scanner contract identity | `NOT_COMPUTED` when not run; any non-zero result fails closed |
| A3 — bounded executions | actual execution, success, and failure counts plus environment | `NOT_EXECUTED` after A2 failure; never infer `100 / 100` |
| A4 — repository/index check | exact checked surface and result | `NOT_EXECUTED` after an earlier failure |

Evidence types are independent: KL evidence does not prove document topology; topology does not prove execution; execution does not prove source truth; path coverage does not prove evidence completeness. A non-zero A2 result stops A3 and A4. A template success sentence cannot override an explicit stop or missing result. Historical template text may remain only when a calibration marks it `NON_EVIDENTIARY_TEMPLATE_TEXT`.

KL values must include their input identity and unit. If KL was not computed, record a missing state instead of a number. Every consistency run must retain the `axiom_document_topology` JSON contract evidence emitted by `scan_consistency.py`.

Weekly A5 may inherit, aggregate, or downgrade Daily evidence; it cannot promote missing or failed evidence. Monthly A6 closes only after the natural month ends and its evidence is retained. See the [August 1–27 ledger](../../historical-audits/03-stage-and-period-audits/2026-08-27--august-through-27--stage-audit.md) and [maintenance contract](../../GOVERNANCE/MAINTENANCE.md).

## Record validator, logical date and historical evidence boundaries

The [record validator](../../validate_research_record.py) checks for the literal substring `**Date (UTC):** YYYY-MM-DD` associated with the filename identity and the presence of required section-heading strings; it does not parse a full Markdown structure or independently establish timestamp semantics. It also checks the A2 stage status, A3 bounded-count statements and declared missing-KL rules. The [reference-contract workflow](../../.github/workflows/verify-axiom-contracts.yml) applies this existing validator to newly added canonical Daily and Weekly manifest paths and reports modified canonical records separately as advisory checks; it does not sweep unchanged historical records or replace the explicit local invocation. This label is a structural identity check, not proof of the actual UTC observation. When a daily logical date uses Asia/Shanghai, state that timezone and separately retain actual UTC acquisition and execution times; a midnight local date must not be presented as a matching UTC event date. The [2026-12-31 prospective manifest](2026-12-31-pipeline-manifest.md) explicitly separates these values.

At fixed [2026-12-31 review revision](https://github.com/lostlight530/Axiom-0/tree/078c528cc603003a631a8bf4573b1ba9891ea9d6), running the existing validator over each of the 31 dated December Daily manifests returned 11 passes and 20 nonconforming records; 16 records lacked the required filename-matching legacy date text. Reapplying the pinned `validate_daily` function to the 31 exact manifest blobs gives the same totals; diagnostics overlap: 13–15 missing occurrences per required heading, 18 missing/invalid explicit A2 states, 19 missing bounded A3 statements, 17 missing A3 count fields and 2 missing explicit numeric or approved missing-state KL declarations. These counts are diagnostics per record, not distinct failure episodes. These are current format-check outcomes, not an inference that 20 historical executions failed. No original dated manifest is rewritten or rerun; their stated execution, custody gaps and prior corrected scope remain independent. A current record-format pass likewise does not establish that the reported execution occurred.

## Dated December receipt-custody reconciliation — 2026-12-27 Asia/Shanghai

Locator correction — 2026-12-27: eleven invalid `actions/runs/undefined` links were corrected after matching the original PR final HEADs to their exact Actions run identities. Each run contains only CodeQL analysis jobs; this correction supplies navigable CI references, not original topology scanner receipts. The original manifest Blobs and receipt-custody classifications remain unchanged.

This reconciliation was compiled 2026-12-27T02:57Z UTC, fixed main `23da38b12dddebf7a38524f8cebc772850e340b0` and Tree `1f05d51f12230ce2b1b8135701191fcf1da6cdf2`.

The public daily contract above requires retention of emitted topology JSON where the scanner actually ran.

Review of all 26 retained December 1–26 manifests found 12 with all eight literal topology JSON fields, one partial JSON (December 17), eleven reported scans with only documentary summaries, and two explicitly unexecuted structural scans (December 21 and 26).

Preserve these observations separately from the original execution verdict; the missing raw historical output is not recreated by a later scan.

The following twelve original PR final heads, exact manifest Blobs, PR bodies/comments/reviews and applicable exact-head Actions jobs/artifact listings were inspected.

Eleven returned only CodeQL jobs (no scanner receipt output or listed artifacts); one returned no head run.

No original complete topology JSON could be recovered from these queried public surfaces.

Other unretained or local material was not observed.

PR/CI success is not scanner evidence.

<details>
<summary>Original receipt-custody rows / 原始保管明细</summary>

| Original logical day | Native delivery | Original manifest Blob | Receipt custody | Exact-head CI lookup |
| --- | --- | --- | --- | --- |
| [2026-12-02 manifest](https://github.com/lostlight530/Axiom-0/blob/c38f4368800ec12a52e92c0f64a08b13dc2532ee/RESEARCH/daily/2026-12-02-pipeline-manifest.md) | [#591](https://github.com/lostlight530/Axiom-0/pull/591) | `168b896f9e59c608f2832a970295a67f0c548580` | SUMMARY_ONLY / RAW_JSON_NOT_RETAINED | [CodeQL 46812083938](https://github.com/lostlight530/Axiom-0/actions/runs/46812083938) |
| [2026-12-03 manifest](https://github.com/lostlight530/Axiom-0/blob/189a6a60c96d86a772ed39a8fa4655a23f0d319f/RESEARCH/daily/2026-12-03-pipeline-manifest.md) | [#594](https://github.com/lostlight530/Axiom-0/pull/594) | `3ff60de6dbb21a7eb993252234eba4d4bfe6fc51` | SUMMARY_ONLY / RAW_JSON_NOT_RETAINED | [CodeQL 47039416356](https://github.com/lostlight530/Axiom-0/actions/runs/47039416356) |
| [2026-12-04 manifest](https://github.com/lostlight530/Axiom-0/blob/56b1c17610dac4cebcc398973149476dd80d7eae/RESEARCH/daily/2026-12-04-pipeline-manifest.md) | [#599](https://github.com/lostlight530/Axiom-0/pull/599) | `0540425b64f826fb3fb43ae73a4da7f7118d4e1a` | SUMMARY_ONLY / RAW_JSON_NOT_RETAINED | [CodeQL 47268357375](https://github.com/lostlight530/Axiom-0/actions/runs/47268357375) |
| [2026-12-05 manifest](https://github.com/lostlight530/Axiom-0/blob/d1aec9a3664c2d6ab5db64531ce768ce39f95731/RESEARCH/daily/2026-12-05-pipeline-manifest.md) | [#603](https://github.com/lostlight530/Axiom-0/pull/603) | `a14de95eba28663f5b68a3a412b60ccdbe59b6b2` | SUMMARY_ONLY / RAW_JSON_NOT_RETAINED | [CodeQL 47470073928](https://github.com/lostlight530/Axiom-0/actions/runs/47470073928) |
| [2026-12-07 manifest](https://github.com/lostlight530/Axiom-0/blob/3ce299ef412c87a85026e8059114b27a10abcd2c/RESEARCH/daily/2026-12-07-pipeline-manifest.md) | [#612](https://github.com/lostlight530/Axiom-0/pull/612) | `6b4ea3f797e21e14cef2d43e0a63e32bd060b581` | SUMMARY_ONLY / RAW_JSON_NOT_RETAINED | [CodeQL 47735580149](https://github.com/lostlight530/Axiom-0/actions/runs/47735580149) |
| [2026-12-14 manifest](https://github.com/lostlight530/Axiom-0/blob/65be35721f0073e2ef7771777db865f466089c2f/RESEARCH/daily/2026-12-14-pipeline-manifest.md) | [#643](https://github.com/lostlight530/Axiom-0/pull/643) | `f54736e2b07027fadc97a1c115aa05e73a6ba2ca` | SUMMARY_ONLY / RAW_JSON_NOT_RETAINED | [CodeQL 49200718040](https://github.com/lostlight530/Axiom-0/actions/runs/49200718040) |
| [2026-12-15 manifest](https://github.com/lostlight530/Axiom-0/blob/f0f438e956f6e43e23f9c805f104ef4b24f1910e/RESEARCH/daily/2026-12-15-pipeline-manifest.md) | [#646](https://github.com/lostlight530/Axiom-0/pull/646) | `9af02d2e444ed6bab9787141b327e0cccedd978b` | SUMMARY_ONLY / RAW_JSON_NOT_RETAINED | [CodeQL 49444952025](https://github.com/lostlight530/Axiom-0/actions/runs/49444952025) |
| [2026-12-17 manifest](https://github.com/lostlight530/Axiom-0/blob/809f42555735683afc9de846b34e6af4e666dcce/RESEARCH/daily/2026-12-17-pipeline-manifest.md) | [#656](https://github.com/lostlight530/Axiom-0/pull/656) | `ed24a37fc6228e45a4d102d717f8eb1e205ff5c8` | PARTIAL_JSON (index path fields not retained) | [CodeQL 49857185516](https://github.com/lostlight530/Axiom-0/actions/runs/49857185516) |
| [2026-12-18 manifest](https://github.com/lostlight530/Axiom-0/blob/c6bdd7c475c294bb0016439323ee25eae361e8ab/RESEARCH/daily/2026-12-18-pipeline-manifest.md) | [#659](https://github.com/lostlight530/Axiom-0/pull/659) | `adb2f24d05792979ff53bf6979fe0cfc71d6cb05` | SUMMARY_ONLY / RAW_JSON_NOT_RETAINED | [CodeQL 50211813343](https://github.com/lostlight530/Axiom-0/actions/runs/50211813343) |
| [2026-12-22 manifest](https://github.com/lostlight530/Axiom-0/blob/9a8538bf0f6169bb35de9a1cc13816ae64e185b2/RESEARCH/daily/2026-12-22-pipeline-manifest.md) | [#674](https://github.com/lostlight530/Axiom-0/pull/674) | `fc435426ba3d907fb9b00f0c8322eb3b2b8b4eea` | SUMMARY_ONLY / RAW_JSON_NOT_RETAINED | No head run returned |
| [2026-12-24 manifest](https://github.com/lostlight530/Axiom-0/blob/0c2808c028093de9b2200e1be44356c159a3e65d/RESEARCH/daily/2026-12-24-pipeline-manifest.md) | [#680](https://github.com/lostlight530/Axiom-0/pull/680) | `3e23935a9d319d8041773acb095c522d17d63855` | SUMMARY_ONLY / RAW_JSON_NOT_RETAINED | [CodeQL 51509203776](https://github.com/lostlight530/Axiom-0/actions/runs/51509203776) |
| [2026-12-25 manifest](https://github.com/lostlight530/Axiom-0/blob/c624c9666f405206de4686a57f0e39a3f2bc2323/RESEARCH/daily/2026-12-25-pipeline-manifest.md) | [#686](https://github.com/lostlight530/Axiom-0/pull/686) | `171b2d8c57802ec7ada66b2560dc0cee35c9d838` | SUMMARY_ONLY / RAW_JSON_NOT_RETAINED | [CodeQL 51712460860](https://github.com/lostlight530/Axiom-0/actions/runs/51712460860) |

</details>

December 17 retained a literal JSON object with `adr_count`, `methodology_count`, `contract`, `contract_version`, `status`, `failures`, but omitted `adr_index` and `methodology_index`; their values are not manufactured.

The eleven summary-only originals retain their stated execution and result claims, with raw receipt custody unresolved.

December 21 and 26 retain `NOT_EXECUTED` for the topology scanner; no missing output is treated as failed execution or replaced with a current check.

Future original production should preserve the emitted JSON exactly when available; later evidence may only qualify the historical record with its actual origin and date.

No previous manifest, formal runtime, scheduler or original scientific acceptance is changed.

W52 and the natural month remain open.

## 2027 path continuity | 2027 年路径接续

The existing date-based Daily files remain in this directory, with no yearly subdirectory or changed producer identity. The 2026-W53 Weekly record spans 2027-01-01 through 2027-01-03; do not create a second week at the year boundary. December remains tied to its original evidence cutoff until its actual close is recorded. See [January independent archive routing](../../historical-audits/2027-01/README.md) for separate A1/A2 and D-series delivery paths. This navigation does not establish any new Daily execution or period closure.
