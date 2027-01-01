# Axiom reference implementation

[contracts.py](contracts.py) contains canonical serialization, digest, distribution normalization and KL primitives. [nexus_core.py](nexus_core.py) owns the ten-stage reference orchestrator, with explicit hooks and failure boundaries. [liquid_morphing.py](liquid_morphing.py) owns observable metrics, states, transitions and history; state names are not physical claims. [Package entry](__init__.py) identifies the Python module collection.

Change behavior only with a verified implementation requirement and revision-matched checks in [tests](../tests/README.md). [Specification](../SPECIFICATION.md) and [ADR index](../ADR/INDEX.md) govern implemented boundaries; research prose is not executable policy.
