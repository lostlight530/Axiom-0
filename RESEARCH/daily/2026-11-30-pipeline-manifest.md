# Plasma Daily Pipeline — 2026-11-30 / schema-position integrity

## ZECP Metadata and accountable run identity
- Repository: lostlight530/Axiom-0; Daily, logical date 2026-11-30 Asia/Shanghai.
- Canonical chain: axiom/plasma/A1 → A2 → A3 → A4.
- Producer: GPT-6.2 / GPT_NATIVE / HUMAN_REQUESTED / NOT_JULES_REPLAY.
- Base main: 5cf1e9ab21d17e1e349fbba928e20fd3a7f908ef; run identity Axiom-0/plasma/A1-A4/2026-11-30/5cf1e9ab/schema-position.
- Pipeline Status: BLOCKED; A1 SOURCE_REVIEW_EXECUTED; A2 FORMAL_SCANNERS_NOT_EXECUTED; A3/A4 BLOCKED_DEPENDENCY.
- Daily contract blob 28f56cf9e3a30dbc262a6c9e8a21f6985c562c13; automation contract 29bc748f310da25962138da0b91466ffecd3ec9d; prior manifest f18e5f199021d9f3c393c20578623893ed2c81e0. Exact tree and open-PR/branch discovery inspected; no Nov30 owner at base.

## A1 — source archaeology
- https://github.com/google/adk-python/pull/8448 created 2026-11-29T19:19:45Z; OPEN / UNMERGED, head ab45fac81d055e594624120bfaee08200ec5f687; base bee78e7ce1bc1bfd16cccb0d0f8190ca6d401871. Exact two-file patch inspected on Nov30 Shanghai.
- Proposed parser separates schema positions, maps, lists and instance-value positions. Old propagation of in_schema through arbitrary child values could treat an instance field named type as a schema declaration. Proposed test preserves object default/enum/examples and still normalizes nested property type.
- The same JSON key has different meaning in schema versus instance context. A string normalization rule is not valid across both domains by spelling alone. Hypothesis for future topology/index validation: bind predicates to typed structural position rather than recursively matching names.
- The patch's reported tests are author claims, not executed here. No local Axiom defect, KL distribution or protocol conformance inferred. Unknown keyword/dialect compatibility remains open.

## A2 — formal scanner ledger
- Actual command: git ls-remote https://github.com/lostlight530/Axiom-0.git HEAD
- Observation 2026-11-30T00:29:54Z (command batch end); Python environment 3.13.5; exit 128; stdout empty; stderr: fatal: unable to access 'https://github.com/lostlight530/Axiom-0.git/': Could not resolve host: github.com
- Pinned GitHub API source reads available; full worktree acquisition blocked. scan_kl_divergence.py NOT_EXECUTED; KL NOT_COMPUTED; input identity/unit NOT_OBSERVED. scan_consistency.py NOT_EXECUTED; axiom_document_topology NOT_OBSERVED. No scanner exit or fabricated metric.

## A3 — bounded execution
BLOCKED_DEPENDENCY / NOT_EXECUTED. No standalone control is counted as formal A3.

## A4 — topology/index alignment
BLOCKED_DEPENDENCY / NOT_EXECUTED. No index, specification, ADR, code or topology mutation.

## EVIDENCE_DELTA and Counterevidence Gate
- NEW_EVIDENCE: exact proposed typed-position traversal and instance-preservation fixture.
- CORRECTED_INTERPRETATION: identical lexical key is not identical structural role.
- UNCHANGED_BOUNDARY: SOURCE_REVIEW != FORMAL_SCANNER_RUN != PIPELINE_PASS.
- NEW_COUNTEREVIDENCE: object instance default carrying type=invoice must not be normalized as a schema declaration; nested schema type is legitimate normalization target.
- UNKNOWN_RETAINED: dialect coverage, accepted upstream revision, local executable behavior and native inputs.
- NEXT_RETEST_CONDITION: exact worktree and formal scanner inputs, separate stdout/stderr/exit, measured KL and topology contract, then A3/A4 only if permitted; standalone schema controls separately identified.

## Delivery
One Daily manifest; W48 is closed but separate; November Monthly not due at this observation. No historic alteration. Full checker NOT_EXECUTED. Draft for Human Maintainer.
