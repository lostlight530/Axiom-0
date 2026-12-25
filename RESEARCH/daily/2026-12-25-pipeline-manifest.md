# Plasma Daily — 2026-12-25 / Canonical wire equality does not preserve host representation or metadata dependence

## ZECP Metadata
**Date (UTC):** 2026-12-25
Logical date: Asia/Shanghai
Actual observation UTC: 2026-12-25T02:45:41.661314Z–02:45:41.676370Z
Producer: Relay / human-authorized substitute
Source main: `38ea09f74d9b0293c20b2037b49a44989874184e`
Git tree: `68c1fd63c0bcb19d4f43299f3f365f09284f9900`
Pipeline Status: PARTIAL
Environment: CPython 3.12.16, local reference clone

## A1 Digital Archaeology

Question: does equality of the canonical JSON payload establish original Python representation identity, and does equality of numerical coherence imply equal request digest? Dec24 scaling/signed-zero controls fixed numeric equivalence; today vary mapping order, list versus tuple, and unrelated payload label.

Pinned [contracts.py](https://github.com/lostlight530/Axiom-0/blob/38ea09f74d9b0293c20b2037b49a44989874184e/CODE/contracts.py) and [nexus_core.py](https://github.com/lostlight530/Axiom-0/blob/38ea09f74d9b0293c20b2037b49a44989874184e/CODE/nexus_core.py). canonical_json sorts mapping keys and serializes list and tuple alike, prior to normalization. The gate depends on distribution rather than the auxiliary label. Falsifier: a pair with equal canonical digest but different Python representation or equal coherence with different serialized payload.

## A2 Algebraic Audit

- Actual `python scan_kl_divergence.py`: PASS; identity 0, renormalized identity 0, support mismatch infinity, failures=[].
- Actual `python scan_consistency.py`: PASS; axiom_document_topology contract version 2026-08-28, ADR 16, Methodology 15, failures=[].
- Four fresh orchestrators, divergence_limit=1, exactly 10 completed events each.

| Input | Input SHA-256 digest | KL nats |
| --- | --- | ---: |
| distribution list; label A | 0b241ff878230c72c0546907a629ab9a1e32fa63a6298861572d3c941faac566 | 0 |
| key order reversed | 0b241ff878230c72c0546907a629ab9a1e32fa63a6298861572d3c941faac566 | 0 |
| distribution tuple; label A | 0b241ff878230c72c0546907a629ab9a1e32fa63a6298861572d3c941faac566 | 0 |
| distribution list; label B | a20044b5c31493b7c5da84d72af437fe8be2c35fdaebd529a25af6b3cbd2184a | 0 |

```python
import asyncio
from CODE.nexus_core import AxiomOrchestrator
async def main():
    xs=[{'distribution':[1,2,7],'label':'A'},
        {'label':'A','distribution':[1,2,7]},
        {'distribution':(1,2,7),'label':'A'},
        {'distribution':[1,2,7],'label':'B'}]
    rs=[await AxiomOrchestrator(divergence_limit=1).run_continuum(x) for x in xs]
    assert len({r['state']['input_digest'] for r in rs[:3]})==1
    assert rs[-1]['state']['input_digest']!=rs[0]['state']['input_digest']
    assert all(r['state']['coherence']==rs[0]['state']['coherence'] for r in rs)
asyncio.run(main())
```

The observations establish specified canonicalization behavior for this repository reference, not cryptographic collision absence or original host-object equivalence. Auxiliary metadata affects input identity while identical normalized distribution retains coherence.

## A3 Sandbox Stress Test

Executions: 100
Successes: 100
Failures: 0
100 / 100 specified executions passed
A3_EXECUTION_EVIDENCE_RETAINED

Fresh sequential default orchestrators for `{'distribution':[0.2,0.2,0.6]}`, ten completed events each; observed 100 distinct run_id, 1 input digest, KL {0.04613902821563412}. Four diagnostics excluded. This fixture does not supply production acceptance, concurrency or externally assigned execution identity.

## A4 Topology and Index Alignment

Actual 39 repository tests passed on the pinned source. Index update links this one dated record without rewriting older coverage. W52 and December remain OPEN, no external execution or independent replication. This is not equivalence of API clients or original data representations.

## Actual sequencing reconciliation — 2026-12-25

The first 100 stress controls at 02:45 UTC were executed before the formal scanner receipts and are diagnostic observations, not an ordered A3 gate. The same pinned reference was then actually rerun in required order: KL scanner and topology scanner both PASS, followed by a separate formal A3 run at 2026-12-25T02:51:19.452782Z–02:51:19.465017Z. It independently observed 100/100 completed executions, 100 distinct run_id, 1 input digest and KL {0.04613902821563412}; A4 then ran 39 tests PASS (0.083s). The diagnostic and formal runs are distinct attempts on the same fixture; only the latter constitutes the 100-run ordered A3 denominator, not 200 independent scientific replications.
