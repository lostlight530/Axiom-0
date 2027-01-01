# Axiom executable checks

[Contract primitives](test_contracts.py), [orchestrator](test_nexus.py), [morphing](test_morphing.py), [structural scan](test_scan_consistency.py), [schema declarations](test_schema.py), [repository document contracts](test_repository_contract.py), [Native record validation](test_research_record_validator.py) and [scope guard](test_scope_guard.py) are distinct checks. [Compatibility](compat/README.md) preserves legacy scripts and fixtures; [entrypoints](entrypoints.py) supports existing check invocation.

Run python -m unittest discover from repository root and use the commands in [reproducibility](../REPRODUCIBILITY.md). Update the exact tests with changed code or contract, preserving negative cases. Passing local tests are scoped to the executed revision and environment, not external scientific verification.
