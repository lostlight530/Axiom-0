## Summary

What problem does this change address, and what changed?

## Change type

- [ ] implementation / bug fix
- [ ] tests / validation
- [ ] specification / ADR / methodology
- [ ] research / evidence correction
- [ ] automation contract / schema
- [ ] repository infrastructure / metadata
- [ ] maintenance / governance

## Affected surfaces

List the implementation, tests, contracts, documentation, or metadata affected. Note related surfaces intentionally left unchanged.

## Contract and evidence impact

Describe changes to inputs, outputs, errors, compatibility, numerical semantics, evidence interpretation, or machine-readable contracts.

For research/evidence changes, distinguish source authority, local implementation, observed execution, and inference.

## Verification performed

List exact commands/checks actually run and their observed results.

For material evidence or implementation review, identify the exact PR head SHA and the revision observed by each check if different. Note whether each result is documentary inspection, a bounded rerun, or separate review, and provide a run or source link when available. For a numerical result, identify the fixture or input, metric convention, and tested denominator. Distinguish a readback from a rerun; a checker pass does not establish convergence.

## Known limits / verification not performed

List relevant commands, environments, external schedulers, or evidence checks not exercised. Do not present a defined checker or schedule as executed evidence.

## ADR / methodology / historical impact

State whether an architectural decision, methodology, reproducibility rule, or historical interpretation changes. Preserve point-in-time records when a forward correction is sufficient.

## Security and privacy

Describe security, authorization, dependency, public-exposure, or sensitive-data impact. Follow `SECURITY.md` for sensitive reports.

## Publication / metadata impact

State whether README, citation metadata, release metadata, or other public discovery surfaces must remain synchronized.

## Rollback

Describe the smallest safe rollback.

## Review checklist

- [ ] The diff is limited to the stated purpose.
- [ ] Tests/checks described as passing were actually executed.
- [ ] Reference-fixture results are not generalized beyond their tested scope.
- [ ] Historical evidence was not silently rewritten to match later state.
- [ ] No credentials, private data, caches, or unrelated generated/local state is included.
