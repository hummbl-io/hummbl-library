# hummbl-library

HUMMBL shared library — cross-project utilities, governance primitives, ML runtime helpers, and coordination-bus extensions.

## Structure

```
hummbl-library/
├── src/hummbl_library/      # Python package (primary)
│   ├── __init__.py
│   ├── _version.py
│   ├── utils/
│   ├── governance/
│   ├── ml/
│   └── bus/
├── tests/                     # Python test suite
├── bindings/
│   ├── rust/                  # Rust crate (future)
│   └── js/                    # JS/TS package (future)
└── docs/
```

## Install

```bash
pip install -e ".[dev]"
```

## Test

```bash
pytest tests/ -v --cov=hummbl_library
```

## Policy

- **Runtime**: stdlib-only for core package (ADR-001 tiered policy)
- **Python**: 3.11+
- **Commits**: Conventional Commits
- **License**: Apache 2.0
