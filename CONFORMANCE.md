# HUMMBL Library Conformance

`hummbl-library` is the contract home for HUMMBL primitive types across
Python, TypeScript, Rust, and future Go bindings.

## Contract Order

1. `contracts/schemas/` is the canonical schema source.
2. `tests/fixtures/` is the executable behavior contract.
3. Python is the reference implementation.
4. Rust and TypeScript must round-trip or type-check against the same fixtures
   before a binding is treated as conformant.
5. Go bindings are not conformant until they use this same fixture set.

## Fixture Rules

Every fixture is a JSON object with:

- `_fixture_type`: stable primitive identifier.
- `input`: data accepted by the implementation.
- `expected`: canonical serialized output.

An implementation passes a fixture only when it accepts `input` and emits
`expected` without semantic drift. Serialization must preserve field names,
enum spelling, nullable fields, and numeric values.

## Local Gate

Run all available language gates:

```bash
python scripts/validate_conformance.py --language all
```

Run one lane:

```bash
python scripts/validate_conformance.py --language python
python scripts/validate_conformance.py --language rust
python scripts/validate_conformance.py --language typescript
```

The machine-readable manifest is `contracts/conformance.json`.
