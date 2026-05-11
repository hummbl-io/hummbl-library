# CLAUDE.md -- hummbl-library

## Project identity

- **Name**: `hummbl-library`
- **Type**: Shared polyglot library (Python primary; Rust + JS/TS bindings)
- **Scope**: Cross-project types, schemas, and utilities for HUMMBL
- **Host**: Anvil (Windows 11, git-bash)
- **Remote**: Gitea `https://anvil.tail0ff7b3.ts.net/HUMMBL/hummbl-library`

## Architecture

```
src/hummbl_library/
  __init__.py         # Public API re-exports
  _version.py         # Single source of truth for version
  governance/         # KillSwitch, CircuitBreaker, Audit, Cost, Delegation types
  bus/                # BusMessage, PolicyLevel types
  cognition/          # CLP, Context, Memory types
  schemas/            # Schema loader (reads contracts/schemas/)
  utils/              # Shared utility types

contracts/schemas/    # Canonical JSON Schema source of truth
  governance/         # kill_switch, circuit_breaker, audit_entry, cost_governor_decision
  bus/                # bus_message, policy_level
  cognition/          # clp.ledger_entry, clp.shared_state
  ... (copied from hummbl-contracts)

bindings/
  js/                 # TypeScript package (generated from schemas)
  rust/               # Rust crate (manual, schema-aligned)

tests/fixtures/       # JSON test vectors for cross-language conformance
```

## Conventions

- **Python 3.11+**, stdlib-only at runtime (ADR-001)
- **Conventional Commits** enforced via `scripts/git-hooks/commit-msg`
- **Source layout**: `src/hummbl_library/`
- **Tests**: `tests/` with pytest + conformance fixtures
- **Schemas**: JSON Schema Draft 2020-12 in `contracts/schemas/`

## Agent notes

- Do NOT add third-party runtime deps to core package without ADR
- Types are JSON-serializable by design (for cross-language codegen)
- Runtime logic stays in domain-specific packages (hummbl-governance, founder-mode)
- This package is the "shape" layer, not the "logic" layer
- Public API surface is explicit in `__init__.py` -- nothing else is guaranteed stable
- Schema changes require SemVer major bump for breaking changes
- Bindings live under `bindings/` -- do not mix with `src/`
