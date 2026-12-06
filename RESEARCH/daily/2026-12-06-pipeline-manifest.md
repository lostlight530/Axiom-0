# Plasma Daily Pipeline — 2026-12-06

- Canonical identity: axiom/plasma/A1→A2→A3→A4; Codex; Asia/Shanghai.
- Execution source baseline: 7d0f5c67904e2bafa98c540338ba4e27a2c7564c.
- Authoring/delivery base: 36fd893a087593a15691f7c6ed61bc288204ba49.
- Actual wrapper start: 2026-12-06T03:35:35.010871+00:00; Python 3.12.16; SQLite 3.53.1.
- Status: BOUNDED_REFERENCE_EXECUTED; not formal production pipeline or external reproduction.

## A1 — Source identity and input population
Six CODE/scanner blobs match the exact current remote source baseline; the retained whole worktree is not declared clean.
Constructed inputs: [0.1,0.2,0.7], [0,0,1], malformed [0.1,0.2].
[Previous manifest](2026-12-05-pipeline-manifest.md) remains historical, with the source-versus-authoring-base label now explicitly corrected.
[New external null-tail source](https://github.com/openai/openai-agents-python/commit/f5b9a6e8a1efd5d8fe8f3407ac1bce84775ae158) motivates typed sentinel controls, not a change to Plasma's probability contract.
A null history sentinel and zero probability mass are different typed domains; no cross-domain equivalence is claimed.

## A2 — Actual independently named scanner predicates
Command: python -B -X utf8 scan_kl_divergence.py
Exit: 0; stderr empty.
KL contract: passed
KL_EVIDENCE={"contract": "kl_divergence", "failures": [], "observations": [{"case": "identity", "d_kl": 0.0, "expected": 0.0, "within_tolerance": true}, {"case": "renormalized_identity", "d_kl": 0.0, "expected": 0.0, "within_tolerance": true}], "status": "passed", "support_mismatch": "infinity"}
Command: python -B -X utf8 scan_consistency.py
Exit: 0; stderr empty.
AXIOM_CONSISTENCY_EVIDENCE={"adr_count": 16, "adr_index": "ADR/INDEX.md", "contract": "axiom_document_topology", "contract_version": "2026-08-28", "failures": [], "methodology_count": 15, "methodology_index": "METHODOLOGY/INDEX.md", "status": "passed"}
repository structural consistency: passed within documented scope
A zero KL concerns normalized vectors, not task, invocation, approval or effect identity.

## A3 — Actual bounded reference calls
Command body: asyncio.run(AxiomOrchestrator().run_continuum(payload)), one invocation per listed payload.
[0.1,0.2,0.7]: COMPLETED; T-01..T-10; KL0 nats.
Run ID: cdfca3511bd30ffa3c201c5f97604caf088683e31da5f5959244810899f80ccc.
[0,0,1]: expected RuntimeError, configured divergence exceeded.
[0.1,0.2]: expected ValueError, three numeric weights required.
Containing wrapper exit0; exceptions were expected and explicitly classified, not swallowed pipeline errors.

## A4 — Alignment and interpretation
The topology result above is reused, not counted as a second scan.
No index repair was demonstrated.
Dec05 and Dec06 share the same control input population; this is a new execution identity, not a novel scientific population or independent reproduction.
Source equality is per blob; source baseline, observation time and later authoring revision are separate facts.

## Counterevidence, periods and handoff
Equal outcome classes do not prove equal content state, external effect absence or exactly-once behavior.
Historical missing inputs and unavailable formal worktree remain outside this bounded reference result.
W49 is an as-of week, December OPEN; November A6 receipt gap remains explicitly unresolved, not hidden behind December status.
External provider, SDK, MCP, deployment and performance claims NOT_EXECUTED / NOT_MEASURED.
No CODE, accepted data, archive, dependency, Action, schedule or frontend changes.
