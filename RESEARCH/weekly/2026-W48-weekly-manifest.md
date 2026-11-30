# 2026-W48 Plasma Weekly A5 — typed identity, evidence projection and formal-stage custody

## ZECP Metadata
- Canonical Task: axiom/plasma/A5; Cadence: Weekly; closed ISO week 2026-W48 (2026-11-23 to 2026-11-29 inclusive, Asia/Shanghai); execution date 2026-11-30.
- Producer: GPT-6.2 / GPT_NATIVE / HUMAN_REQUESTED / NOT_JULES_REPLAY.
- Base Main SHA: 2a806cb92cba1ad280bbe92dc270f088efaa2e1a; Run Identity: Axiom-0/plasma/A5/2026-W48/2a806cb92cba/typed-evidence-custody.
- Task Status: BOUNDED_DOCUMENTARY_AUDIT_COMPLETED / SEVEN_FORMAL_DAILY_PIPELINES_BLOCKED / WEEKLY_SCANNERS_NOT_EXECUTED.
- Daily denominator: 7/7 exact merged-main manifests read. Write scope RESEARCH/weekly/2026-W48-weekly-manifest.md only; no CODE, SPEC, ADR, METHODOLOGY, INDEX, PATCH_INDEX or workflow changes.
- Current authority read: SPECIFICATION.md @ 5f64c52f98fc5c131bda988726b1f105df109639; REPRODUCIBILITY.md @ f543c9c213e9e875fc6c2866a7b2541b43628ca0; EVIDENCE_BASELINE.md @ b86ce6871119d55cb2b68ee67ff8f13318c9509e; GOV maintenance @ 4947ab5a263b7eab7a2abe26684a62d3f9326929; Daily SOP @ 28f56cf9e3a30dbc262a6c9e8a21f6985c562c13 and automation contract @ 29bc748f310da25962138da0b91466ffecd3ec9d. Previous W47 owner read; current tree nontruncated, no open PR at preflight.

## W48 source custody and run-level audit
| Date | Exact canonical Daily blob | A1 bounded topic | Retained falsifier | Formal pipeline |
|---|---|---|---|---|
| 2026-11-23 | `RESEARCH/daily/2026-11-23-pipeline-manifest.md` @ `3ca8f406851a8922e85d4c709705059ab61ca663` | seeded evaluation; per-case draw order | Shared seed under reordered cases changes per-case output; dependent PR ancestry | BLOCKED |
| 2026-11-24 | `RESEARCH/daily/2026-11-24-pipeline-manifest.md` @ `89c50fd7db9ff113f2491e0756669528cda543e1` | typed replay argument equality | Falsey nonmapping collapses under or-empty; substituted reply not effect-free replay | BLOCKED |
| 2026-11-25 | `RESEARCH/daily/2026-11-25-pipeline-manifest.md` @ `54e76d248f2418f263233fc8c178c913bc250229` | typed request identity | 42 vs string 42; absent vs literal None; different scopes | BLOCKED |
| 2026-11-26 | `RESEARCH/daily/2026-11-26-pipeline-manifest.md` @ `4c2f526aa5fa299a46cb64ce1e906e62e2b16469` | finite JSON evidence | Nested nonfinite rejected; string/null syntax does not prove numeric meaning | BLOCKED |
| 2026-11-27 | `RESEARCH/daily/2026-11-27-pipeline-manifest.md` @ `10e3fb9b4b06ad4b2d4dcec831beb36fdbf64d6a` | typed correlation identity | 42/string 42 and None/string None collapse under stringification | BLOCKED |
| 2026-11-28 | `RESEARCH/daily/2026-11-28-pipeline-manifest.md` @ `2d8ee39e808dfa781629a6824474b8fc57a35455` | termination projection | One success bin vs three reason-tagged bins | BLOCKED |
| 2026-11-29 | `RESEARCH/daily/2026-11-29-pipeline-manifest.md` @ `f18e5f199021d9f3c393c20578623893ed2c81e0` | prefix validity | Passing suffix with invalid prefix; immutable verified prefix alternative | BLOCKED |

## Verified provenance partitions
| Stage | Eligible documentary records | Actual formal result retained |
|---|---:|---|
| A1 source archaeology and standalone diagnostics | 7/7 | Seven reports describe actual source review and bounded diagnostics; not rerun here |
| A2 KL scanner | 7/7 | 0 observed formal runs; KL NOT_COMPUTED, input/unit not established |
| A2 structural scanner | 7/7 | 0 observed formal runs; axiom_document_topology NOT_OBSERVED |
| A3 bounded pipeline execution | 7/7 | BLOCKED_DEPENDENCY / NOT_EXECUTED; no attempt or success denominator |
| A4 topology/index alignment | 7/7 | BLOCKED_DEPENDENCY / NOT_EXECUTED; no index mutation |

Git checkout/DNS failures in the original reports are acquisition failures, not scanner exit codes. Standalone fixtures have their own execution identity and cannot fill a formal A2/A3 receipt. No numeric aggregate across different distributions or missing observations. Nov30 schema-position lead is W49 and excluded. A week with seven retained manifests is not seven passing pipelines.

## Specification, implementation and assumption boundary
- SPECIFICATION defines reference behavior and validation surfaces; current code authority is not the prose research corpus. REPRODUCIBILITY lists scanner, unittest and test_100 commands, not successful outcomes. EVIDENCE_BASELINE preserves historical failure/template separation. No new claim about the current reference implementation, ADR status, theorem validity or test coverage was established by this documentary audit.
- **Input equivalence must be typed:** Nov24/25/27 show several noninjective projections (falsey input, numeric/string IDs, absent sentinel, scope). A proposed normalized key requires a named domain, type and scope. The Nov25 and Nov27 collisions are related mechanisms, not independent replication of one SDK. A replay match does not prove that the original effect was absent.
- **Distribution evidence must name its sample space:** Nov23 draw-order dependence and Nov28 coarse success-bin projection demonstrate two different ways aggregation can hide variation. A fixed seed is not a case-identity contract; equal coarse histograms do not prove equal outcome provenance. Do not infer a KL value from these toy controls.
- **Encoding must preserve semantic absence:** Nov26 nonfinite values, valid JSON strings and null require distinct versioned semantics. Infinity due to support mismatch cannot be silently encoded as missing evidence or a finite numeric scalar.
- **Structural coverage must preserve antecedents:** Nov29 valid-tail/invalid-prefix fixture motivates whole-trace or authenticated-prefix checks. A local passing suffix does not prove history-wide structural validity, much less effect authorization.
- These are bounded research leads and implementation review questions, not newly established local defects. No source-code or protocol amendment is justified solely by inheritance.

## Hypothesis and counterevidence lifecycle
| Candidate | Status | Falsification / retest condition |
|---|---|---|
| Typed, scoped identity for replay/correlation | OPEN / DESIGN_CANDIDATE | Pin actual input grammar; enumerate falsey, numeric/string and missing cases and independent correlation/effect receipts |
| Per-case reproducibility and attributable sampling | OPEN | Fix seed derivation and sample IDs; vary order, concurrency and intra-case draws; compare per-case outcomes |
| Lossless numerical/absence encoding | OPEN | Pin schema; test support mismatch, finite numeric values, nonfinite rejection, null/string roundtrip |
| Coverage of whole history versus suffix | OPEN | Compare malformed prefix, valid full history and authenticated immutable-prefix control; execute formal scanner under exact revision |
| Formal W48 scanner coverage | BLOCKED / NOT_COMPUTED | Acquire complete pinned worktree, record actual command/environment/input/stdout/stderr/exit and topology JSON; continue A3/A4 only on contract-permitted result |

## EVIDENCE_DELTA
- NEW_EVIDENCE: exact closed-week blob custody and cross-date proof obligations; not new experimental replication.
- CORRECTED_INTERPRETATION: 7/7 path retention and 7 reported A1 controls do not establish formal A2–A4 execution.
- UNCHANGED_BOUNDARY: formal pipeline != standalone experiment != source review != template.
- NEW_COUNTEREVIDENCE: retained specific noninjective identity, projection and history-coverage fixtures.
- UNKNOWN_RETAINED: actual formal inputs, KL/unit, structural output, real protocol integration, test coverage and downstream execution.
- NEXT_RETEST_CONDITION: exact worktree and formal stage receipts, with pinned positive/negative inputs and fail-closed dependency handling.

## Delivery and validation
Actual API source/body and contract inspection completed. Full checker, formal scanner, test_100, native pipeline and new experiment NOT_EXECUTED. No rewrite of original Daily failure or history; W48 closed, November natural month OPEN. Draft requires Human Maintainer authorization.
