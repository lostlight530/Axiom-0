# Plasma Daily — 2026-12-27 / A later accepted observation does not establish prior transition rollback

## ZECP Metadata

- **Date (UTC):** 2026-12-27
- Logical date: 2026-12-27 Asia/Shanghai; day still open at observation cutoff
- Actual UTC execution: 2026-12-27T11:54:56.689727Z–11:54:57.141685Z
- Producer: Relay / human-authorized same-day substitute, not scheduled GPT Native
- Source main: `3c6e67ece52b95a25688d8d1c0edfdd3071e5653`
- Git tree: `53389d1319400bbabbf69cd1a9cfbf92de0e639f`
- Pipeline Status: PARTIAL — local ordered A1–A4 reference checks completed, external scientific validation not established
- Environment: CPython 3.12.16, isolated read-only Git archive of exact source revision; no model service, network execution or production scheduler invoked

## A1 Digital Archaeology

The December 26 record separated stable input identity from retained execution state; today's new question is whether a rejected reference call leaves its retained morphing state unchanged when followed by an accepted call using the same metrics as a fresh control. The hypothesis is that an earlier rejection need not imply that every earlier stage was rolled back. Falsifier: the retained and fresh controls produce equal phase/history under identical accepted input and fixed metrics, and the rejected call leaves no transition evidence.

Primary sources retrieved and checked at this revision:
- [nexus_core.py](https://github.com/lostlight530/Axiom-0/blob/3c6e67ece52b95a25688d8d1c0edfdd3071e5653/CODE/nexus_core.py), Git blob `fd54776a5f2e607bf8c146b90901f851f49928fc`
- [liquid_morphing.py](https://github.com/lostlight530/Axiom-0/blob/3c6e67ece52b95a25688d8d1c0edfdd3071e5653/CODE/liquid_morphing.py), Git blob `e66ec0067f2ce3d9a1b2671cd99b9f74a2b49f57`
- [contracts.py](https://github.com/lostlight530/Axiom-0/blob/3c6e67ece52b95a25688d8d1c0edfdd3071e5653/CODE/contracts.py), Git blob `5ef0e0e6304482117c80d0d545e364c6beb95034`
- [prior Daily](https://github.com/lostlight530/Axiom-0/blob/3c6e67ece52b95a25688d8d1c0edfdd3071e5653/RESEARCH/daily/2026-12-26-pipeline-manifest.md), Git blob `703e177df099f67f61785279389d81fea418f02b`

The source defines phase transitions as reference operational labels, not physical claims. Inputs are explicit three-weight fixtures; fixed metrics are synthetic and not measured production telemetry. Positive fixture for the ordered repeat: `{"distribution":[0.2,0.2,0.6]}`; separate contrast fixtures: `{"distribution":[1,0,0]}`, `{"distribution":[1,2,7]}`. No historical gap is repaired by this run.

## A2 Algebraic Audit

- **Audit Status:** CONSISTENCY_CHECK_PASS_WITHIN_SCOPE
- `python -B scan_kl_divergence.py` (blob `4da500e9039f62ba1af5c149ebb8b17ea7d97ca1`), exit 0, UTC 11:54:56.705151–11:54:56.799761Z
- D_KL identity = 0.0 nats, renormalized identity = 0.0 nats; positive support over zero reference mass = infinity. The literal scanner operands are [0.1,0.2,0.7] against itself; [1,2,7] against [0.1,0.2,0.7]; [1,0] against [0,1].
- `python -B scan_consistency.py` (blob `357d2ea4fb02facfa1f568ad31c9536bd1fb4656`), exit 0, UTC 11:54:56.801593–11:54:56.831628Z. Structural check is separate from KL and runtime behavior.

Literal stdout receipts retained:

```text
KL_EVIDENCE={"contract": "kl_divergence", "failures": [], "observations": [{"case": "identity", "d_kl": 0.0, "expected": 0.0, "within_tolerance": true}, {"case": "renormalized_identity", "d_kl": 0.0, "expected": 0.0, "within_tolerance": true}], "status": "passed", "support_mismatch": "infinity"}
AXIOM_CONSISTENCY_EVIDENCE={"adr_count": 16, "adr_index": "ADR/INDEX.md", "contract": "axiom_document_topology", "contract_version": "2026-08-28", "failures": [], "methodology_count": 15, "methodology_index": "METHODOLOGY/INDEX.md", "status": "passed"}
```

## A3 Sandbox Stress Test

After both A2 scanners exited 0, ran `python -B -` with the following bounded reference program, observed UTC 11:54:56.835240–11:54:56.927558Z, exit 0.

- Executions: 100
- Successes: 100
- Failures: 0
- Result: 100 / 100 specified executions passed
- A3_EXECUTION_EVIDENCE_RETAINED
- 100 distinct observed run IDs, ten completed events per run, one input digest `f72d89ebdda13e0994f38a56ab89b7ab0f159a4071dee28586ef49e6a23bb0db`, D_KL 0.04613902821563412 nats at limit 0.05

Three additional calls form a separate controlled contrast, excluded from the 100-run denominator: one expected rejection and two successful accepted-input observations.

| Control | D_KL (nats) | Observed result / phase |
| --- | ---: | --- |
| Retained reference, rejected fixture | 2.302585092994046 | RuntimeError; retained LIQUID, one recorded transition marked success |
| Same retained reference, accepted fixture | 0.0 | GAS, changed=true |
| Fresh reference, same accepted fixture and metrics | 0.0 | LIQUID, changed=true |

Both accepted calls share digest `960d3190d3e7255d45d432c044b4b348f6ce4e3e19ff1672b5d97f1b7912bf15` and identical coherence limit 0.05. Retained transition history: SOLID→LIQUID, LIQUID→GAS; each transition success=true. No returned completed result was inferred for the rejected call.

Minimal reproduction, equivalent to the measured program assertions:

```python
import asyncio
from CODE.nexus_core import AxiomOrchestrator
from CODE.liquid_morphing import SystemMetrics
from CODE.contracts import stable_digest

async def main():
    x = {"distribution": [0.2, 0.2, 0.6]}
    runs = [await AxiomOrchestrator().run_continuum(x) for _ in range(100)]
    assert all(len(r["events"]) == 10 and
               all(e["status"] == "completed" for e in r["events"]) and
               r["state"]["input_digest"] == stable_digest(x) for r in runs)
    m = lambda: SystemMetrics(cpu_percent=1, queue_depth=100)
    retained = AxiomOrchestrator(metrics_provider=m)
    try:
        await retained.run_continuum({"distribution": [1, 0, 0]})
    except RuntimeError:
        assert retained.morphing_engine.current_state.name == "LIQUID"
        assert retained.morphing_engine.history[-1]["success"]
    else:
        raise AssertionError("expected rejection")
    y = {"distribution": [1, 2, 7]}
    a = await retained.run_continuum(y)
    b = await AxiomOrchestrator(metrics_provider=m).run_continuum(y)
    assert a["state"]["input_digest"] == b["state"]["input_digest"]
    assert a["state"]["coherence"] == b["state"]["coherence"]
    assert [a["state"]["morph"]["state"], b["state"]["morph"]["state"]] == ["GAS", "LIQUID"]

asyncio.run(main())
```

Interpretation: in this single-process, sequential fixed-fixture reference, rejection of a later check and prior transition history are distinct observations. A later accepted input alone does not determine retained phase history. Transition success is not whole-run acceptance. This does not assert a general rollback contract, concurrency, external-model behavior, durability or production integration; distinct observed run IDs do not establish global uniqueness.

## A4 Topology and Index Alignment

- `python -B -m unittest discover -s tests -v`: 40 tests, all passed, exit 0, actual reported runtime 0.019s
- UTC A4 start 11:54:56.930597Z, end 11:54:57.141685Z
- Actual pre-delivery index inspection: 26 dated December Daily files, 26 exact matching direct index links, no missing or dangling December Daily links
- Candidate adds this single Daily artifact and one current index link. Historical manifests, month-to-date receipt-custody classification and prior source records remain unchanged
- W52 and December OPEN at this cutoff; weekly/monthly delivery, production execution and independent scientific replication are not part of this Daily; final merged index readback remains separate
