# CLAUDE.md — hummbl-library

## Project identity

- **Name**: `hummbl-library`
- **Type**: Shared polyglot library (Python primary; Rust + JS/TS bindings planned)
- **Scope**: Cross-project utilities, governance primitives, ML runtime helpers, bus extensions
- **Host**: Anvil (Windows 11, git-bash)

## Conventions

- **Python 3.11+**, stdlib-only at runtime (ADR-001)
- **Conventional Commits** enforced via `scripts/git-hooks/commit-msg`
- **Source layout**: `src/hummbl_library/`
- **Tests**: `tests/` with pytest

## Architecture

```
src/hummbl_library/
  __init__.py         # Public API re-exports
  _version.py         # Single source of truth for version
  utils/              # Generic helpers (caching, hashing, validation)
  governance/         # NIST AI RMF / ISO 42001 primitives
  ml/                 # Model serving utilities, feature transforms
  bus/                # Coordination-bus types and helpers
```

## Agent notes

- Do NOT add third-party runtime deps to core package without ADR
- Bindings live under `bindings/` — do not mix with `src/`
- Public API surface is explicit in `__init__.py` — nothing else is guaranteed stable
