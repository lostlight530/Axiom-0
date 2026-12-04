# Plasma Daily Pipeline — 2026-12-04

- Canonical identity: axiom/plasma/A1→A2→A3→A4; Codex; Asia/Shanghai.
- Base main: 7f78a5031bf794c61cf7856c106b935badde5efb.
- Actual wrapper start: 2026-12-04T04:36:49.608381+00:00; Python 3.12.16; SQLite 3.53.1.
- Status: BOUNDED_REFERENCE_EXECUTED, not production or external reproduction.

## A1 — source and input
Six CODE/scanner LF-normalized blobs match the recorded Dec03 remote baseline and remain the same in today's refreshed main tree.
The retained whole sandbox is not asserted to be a clean current-main worktree.
Constructed inputs: [0.1,0.2,0.7], [0,0,1], malformed [0.1,0.2].
Source lead: [MCP retry clarification #6404](https://github.com/openai/openai-agents-python/pull/6404), commit 64a782fc1a22f5426959a085c0ed48d650208e42.
This documentation motivates separating invocation outcome from effect identity; it does not validate this local pipeline.

## A2 — separately executed scanners
python -B -X utf8 scan_kl_divergence.py: exit0, stderr empty.
KL contract: identity and renormalized identity 0 nats; support mismatch infinity as expected.
python -B -X utf8 scan_consistency.py: exit0, stderr empty.
axiom_document_topology / 2026-08-28: ADR16, methodology15, failures [].
These are independent predicates, not independent scientific replications.

## A3 — actual bounded executions
Each input invokes asyncio.run(AxiomOrchestrator().run_continuum(payload)) separately.
[0.1,0.2,0.7]: COMPLETED, T-01..T-10, KL0 nats.
[0,0,1]: expected RuntimeError, configured divergence exceeded.
[0.1,0.2]: expected ValueError, three weights required.
Completed run ID: 5b8226321dd5c2909591d9a691b89e9acf284875c6df979b05edf1ee81690568.
Containing command exit0; one completion and two expected rejections, not100/100.
No provider, SDK, MCP server or external effect executed.

## A4 — repository alignment
Reuse the exact A2 topology result; this is not another scanner execution.
No index repair demonstrated by these checks.
Compared with Dec03, this is a new execution of the same constructed controls, not a novel input population or controlled performance trend.
Equal outcome classes do not prove independent reproduction or exactly-once external effects.
W49 and December OPEN; historical failed acquisitions remain unchanged.
No runtime, formal data, dependencies, archive, Actions, schedule or frontend changes.
