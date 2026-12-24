# Plasma Daily — 2026-12-24 / Numerical equivalence and request identity are distinct

## ZECP Metadata
**Date (UTC):** 2026-12-24
Logical date: Asia/Shanghai
Actual observation UTC: 2026-12-24T04:27:00.806191+00:00–2026-12-24T04:27:00.840804+00:00
Producer: Relay / human-authorized substitute
Source main: `251492ba7bc56b20e23b2cd1ba68ace08df058c0`
Git tree: `5b366b3086dae62ca1d873406e2b0a4af94e5c4c`
Pipeline Status: PARTIAL
Environment: CPython 3.12.16, Clang 23.1.3, local reference clone

## A1 Digital Archaeology

Question: can equal normalized distribution and gate outcome establish equal canonical request identity? Prior daily tested zero-clamp versus exact equality. The new axis is scaling and signed-zero encoding, not another threshold sweep.

Pinned [contracts.py](https://github.com/lostlight530/Axiom-0/blob/251492ba7bc56b20e23b2cd1ba68ace08df058c0/CODE/contracts.py) and [nexus_core.py](https://github.com/lostlight530/Axiom-0/blob/251492ba7bc56b20e23b2cd1ba68ace08df058c0/CODE/nexus_core.py). canonical_json records input before normalization; the coherence gate uses normalized actual/expected. Hypothesis: equal normalized numeric tuples and equal gate evidence can coexist with distinct input digests. Refuted if each tested numerically equivalent pair maps to the same request digest.

## A2 Algebraic Audit

- A2 Evidence State: CONSISTENCY_CHECK_PASS_WITHIN_SCOPE
- Actual python scan_kl_divergence.py passed: identity 0.0, renormalized identity 0.0, support mismatch infinity; failures=[]
- Actual python scan_consistency.py passed: 16 ADR, 15 methodology, failures=[]
- Six authored controls with divergence_limit=1.0; actual pipeline returned 10 events each. No external data, all fresh orchestrators.

| Input | Normalized tuple | KL nats | Input digest |
| --- | --- | ---: | --- |
| [1,2,7] | (0.1,0.2,0.7) | 0.0 | 960d3190d3e7255d45d432c044b4b348f6ce4e3e19ff1672b5d97f1b7912bf15 |
| [2,4,14] | (0.1,0.2,0.7) | 0.0 | 7a0c5d62c64ba140dce04de0878248433e55f75ca336154142822a69a57deeb1 |
| [0.1,0.2,0.7] | (0.1,0.2,0.7) | 0.0 | 59ecd7e9065f85e3e526f0ac80728aaf438b2ea1720bac57278638f03b33e0db |
| [0.1,0.2,0.7000000000000001] | (0.1,0.2,0.7000000000000001) | 0.0 | e84cc4fc0b721520b7017f2d02da683be2ff48706778414dbe494e80ce81ace3 |
| [-0.0,2,7] | (-0.0,0.2222222222222222,0.7777777777777778) | 0.10536051565782631 | 6e403e2bb70f4e7808a2c10b234e661f390854f0f2258d968e32813bc475ec0d |
| [0.0,2,7] | (0.0,0.2222222222222222,0.7777777777777778) | 0.10536051565782631 | 338854f3da5b9fbd86b9e6407b0bef7cc5d4a67c531a294648576b2836eab437 |

Actual assertions compared the first/scaled pair and signed-zero pair for numerical tuple equality, unequal digest, and identical coherence dictionaries. Tuple equality here is Python numeric equality, not equality of floating representation. The fourth input supplies a threshold counterexample inherited in mechanism from Dec23, not independent confirmation. Reproduce:

```python
import asyncio
from CODE.nexus_core import AxiomOrchestrator
from CODE.contracts import normalize_distribution
async def inspect_pair(p,q):
    rows=[await AxiomOrchestrator(divergence_limit=1).run_continuum({'distribution':x}) for x in (p,q)]
    assert normalize_distribution(p,name='p')==normalize_distribution(q,name='q')
    assert rows[0]['state']['input_digest']!=rows[1]['state']['input_digest']
    assert rows[0]['state']['coherence']==rows[1]['state']['coherence']
asyncio.run(inspect_pair([1,2,7],[2,4,14]))
asyncio.run(inspect_pair([-0.,2,7],[0.,2,7]))
```

The evidence supports distinct serialization-level identity and numerical equivalence predicates, not collision resistance, request deduplication correctness across systems, or external execution identity.

## A3 Sandbox Stress Test

Executions: 100
Successes: 100
Failures: 0
100 / 100 specified executions passed
A3_EXECUTION_EVIDENCE_RETAINED

Sequential fresh instances, [0.2,0.2,0.6] default gate, 10 events for every execution, unique input_digest count 1, run_id count 100, KL values {0.04613902821563412}. Distinct run_id includes timestamp-bearing events, not an externally assigned request identity or a production completion guarantee. Six diagnostics excluded; complete output bytes not retained.

## A4 Topology and Index Alignment

Actual 39 repository unit tests passed in 0.345s, both scanners passed within scope. Canonical daily path; no root index alteration required. Protected paths unchanged. W52 and December remain OPEN. Independent environment, scientific replication and production verification NOT_EXECUTED.
