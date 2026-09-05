# hummbl-library (archived)

This repo is archived. Shared library code is being consolidated into [hummbl-io/oss](https://github.com/hummbl-io/oss) packages.

---

# hummbl-library

HUMMBL shared library -- cross-project types, schemas, and utilities.

Polyglot by design:
- **Python** (primary): dataclasses in `src/hummbl_library/`
- **TypeScript**: generated types in `bindings/js/` (from JSON Schema)
- **Rust**: manual types in `bindings/rust/` (schema-aligned)

## Structure

```
hummbl-library/
├── src/hummbl_library/          # Python package (primary)
│   ├── governance/              # KillSwitch, CircuitBreaker, Audit, Cost, Delegation types
│   ├── bus/                     # BusMessage, PolicyLevel types
│   ├── cognition/               # CLP, Context, Memory types
│   ├── schemas/                 # Schema loader (stdlib-only)
│   └── utils/                   # Shared utility types
├── contracts/schemas/           # Canonical JSON Schema source of truth
│   ├── governance/              # kill_switch, circuit_breaker, audit_entry, cost_governor_decision
│   ├── bus/                       # bus_message, policy_level
│   ├── cognition/                 # clp.ledger_entry, clp.shared_state
│   └── ... (copied from hummbl-contracts)
├── bindings/
│   ├── js/                      # TypeScript package (generated)
│   └── rust/                    # Rust crate (manual, schema-aligned)
├── tests/
│   ├── fixtures/                # JSON conformance test vectors (cross-language)
│   └── test_types.py
├── scripts/
│   ├── generate_ts_types.py     # JSON Schema -> TypeScript
│   └── validate_conformance.py  # Run fixtures through all languages
└── docs/
```

## Install

```bash
pip install -e ".[dev]"
```

## Test

```bash
pytest tests/ -v --cov=hummbl_library
PYTHONPATH=src python scripts/validate_conformance.py
```

On Windows PowerShell, set `PYTHONPATH` before running the conformance script:

```powershell
$env:PYTHONPATH = "src"
C:\Users\Owner\bin\python.cmd scripts\validate_conformance.py
```

## Generate TypeScript types

```bash
python scripts/generate_ts_types.py
```

Requires Node.js and `json-schema-to-typescript`.

## Policy

- **Runtime**: stdlib-only for core package (ADR-001 tiered policy)
- **Python**: 3.11+
- **Commits**: Conventional Commits
- **License**: Apache 2.0

See [CONTRIBUTING.md](CONTRIBUTING.md) for local setup and validation expectations, and [SECURITY.md](SECURITY.md) for reporting guidance.
