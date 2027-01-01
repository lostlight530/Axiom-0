# Axiom machine-readable contracts

- [Claim](claim.schema.json) defines documentary identity, status, scope, owner, review date, sources and disconfirming condition
- [Run event](run-event.schema.json) defines the node, observation time and status event envelope
- [Schedule](schedule.schema.json) defines the trigger, command configuration, permissions, artifacts and failure declaration; the [disabled example](../AUTOMATION/sample-schedule.yml) belongs to [Automation Contract](../AUTOMATION/CONTRACT.md)

Each uses Draft 2020-12 with a closed top-level object. A schema definition is not an instance validation or execution receipt. Update only with a verified change to the owned format, synchronize [specification](../SPECIFICATION.md), and execute [schema checks](../tests/test_schema.py); these tests load only JSON schema files and do not by themselves constitute exhaustive instance conformance.
