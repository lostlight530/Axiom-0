# Plasma Daily Pipeline — 2026-12-07 / exact threshold and domain controls

## Identity and stage boundary
- Canonical Task: axiom/plasma/A1-A4; producer Codex / GPT_NATIVE / HUMAN_REQUESTED
- Logical date: 2026-12-07 Asia/Shanghai; actual observation 2026-12-07T02:20:09.164709+00:00
- Authoring main: a21c6adb62491667107e44a018e3c450729f2d79; execution source ff47a4e0ee61c618e5d7fac3e183c7581ba812c7
- Status: BOUNDED_REFERENCE_EXECUTED; no production certification or external reproduction
- Python 3.12.16; SQLite 3.53.1; six source blobs matched remote raw/LF-normalized bytes
- No whole-worktree synchronization is claimed

## A1 — source and testable input
Inspect current CODE/nexus_core.py, contracts.py, liquid_morphing.py and scanner implementations
Hypothesis: the implemented comparison accepts divergence equal to the configured limit and rejects the immediately smaller finite limit
Input distribution [0.2,0.2,0.6]; comparator [0.1,0.2,0.7]; both fixed across the threshold pair
Unlike previous days' identity/high-divergence controls, only the decision boundary varies here
Current upstream batch-identity patch is a comparison lead, not imported code:
- [fix: skip empty AnyLLM reasoning blocks (#6482)](https://github.com/openai/openai-agents-python/commit/892d4ae5a57f785f18c8ada1bfd930bdc0387a29), commit 2026-12-06T22:48:46Z; one OpenAI publisher lineage.
- [Avoid quadratic searches when saving function tool batches to sessions (#6249)](https://github.com/openai/openai-agents-python/commit/a63c6112882b1c6d9bee9a74b057208d6dd10d92), commit 2026-12-06T08:14:35Z; one OpenAI publisher lineage.
- [docs(mcp): explain when to refresh tools after reconnecting (#6471)](https://github.com/openai/openai-agents-python/commit/b5814b418b6fbd806b68ee9dd1e1c966b949bebf), commit 2026-12-06T06:06:26Z; one OpenAI publisher lineage.

## A2 — actual scanners
- scan_kl_divergence.py: exit 0, identity 0.0 and renormalized identity 0.0; support mismatch infinity retained
- scan_consistency.py: exit 0; 16 ADR and 15 methodology entries; failures []
- These are named scanner contracts, not a general theorem or production run

## A3 — actual bounded execution
| Limit | Measured divergence nats | Observed outcome |
| --- | --- | --- |
| 0.04613902821563412 | 0.04613902821563412 | COMPLETED; 10 events |
| 0.04613902821563411 | 0.04613902821563412 | EXPECTED_REJECTION; coherence divergence exceeded configured limit |

Additional constructor domain controls: True -> TypeError, NaN -> ValueError, -1 -> ValueError
All expected negative paths were asserted; expected error text is not an unhandled failure
The equality result follows this implementation's strict-greater-than predicate, not a universal stability threshold
No stochastic population, accuracy, latency or safety rate is inferred from five bounded controls

## A4 — topology and index alignment
The actual structural scanner found no documented topology failure; no source/index repair is justified
No ADR or Methodology promotion is performed
Run ID depends on event timestamps; equal outputs across retries do not establish stable run identity

## Counterevidence and handoff
Changing hardware, math implementation or normalization can move a floating-point boundary
The immediate-neighbor pair has fixed platform and input only; no arbitrary numeric portability guarantee
W49 summary separately audits original Nov30–Dec06 records; today's run does not backfill them
December remains OPEN; D7 is a separate day-7 audit identity
No dependency, credential, permission, workflow, frontend, formal data or sealed archive change. Existing historical failures remain unchanged.

## Later numeric readback — 2026-12-07

The observation above remains the original reference run. A separate arithmetic-only check used the normalized input pair and natural-log `fsum` expression of [the source contract](https://github.com/lostlight530/Axiom-0/blob/ff47a4e0ee61c618e5d7fac3e183c7581ba812c7/CODE/contracts.py); it did not instantiate the orchestrator or rerun either scanner

| Readback | Value |
| --- | --- |
| Binary64 recomputation for the recorded vectors | `0.04613902821563412` nats, `0x1.79f88e282bfd4p-5` |
| `nextafter(d, -inf)` | `0.04613902821563411` nats, `0x1.79f88e282bfd3p-5` |
| Difference between the two stored limits | `6.938893903907228e-18` nats (1 ULP) |
| 50-digit Decimal-context recomputation from exact decimal input strings | `0.046139028215634079307721193254148839466643604432740` nats |

Both numerical paths are documented because the exact-decimal inputs and Decimal arithmetic are not the original binary64 contract. The Decimal result must not be substituted into the recorded equality or rejection decision. For a future replay, derive both limits from that execution's observed binary64 divergence, record the hex representations and one-ULP relation, and preserve the original platform-specific result separately. The [W49 settlement](../weekly/2026-W49-weekly-manifest.md) still excludes this W50 observation
