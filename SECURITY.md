# Security Policy

## Reporting

Report suspected security issues privately to Reuben Bowlby at `reuben@hummbl.io`.

Do not open public issues for secrets, exploit details, or sensitive operational findings.

## Scope

This repository is an active shared-library surface used across HUMMBL projects. The current baseline security posture is:

- root schemas and bindings are reviewed through pull requests;
- Python CI and scheduled security workflow already run from `.github/workflows/`;
- local validation should be replayed before merge for schema and fixture changes.

## Response

Security reports should include:

- affected file, schema, or workflow;
- observed impact;
- reproduction steps, if safe to share;
- whether any secret, credential, or private operator data was exposed.
