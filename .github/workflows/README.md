# GitHub Actions workflow definitions

[Pages deployment](deploy.yml) publishes the site and [frontend verification](verify-axiom-frontend.yml) checks proposed frontend changes. [Reference contracts](verify-axiom-contracts.yml) runs existing standard-library checks for relevant code, schema, test and checker changes, and invokes the existing record validator for newly added canonical Daily or Weekly manifests and reports modified canonical records as advisory checks. Unchanged historical records and other research owners remain separate. This is software validation, not research production or scientific verification.

The YAML files own actual triggers, action pins, permissions, and steps. Update only when confirmed delivery requirements change. [Maintenance](../../GOVERNANCE/MAINTENANCE.md) distinguishes configured jobs, actual runs and acceptance; no run is created here.
