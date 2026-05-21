# Contributing

## Local Setup

Install the test extras before running validation:

```bash
python -m pip install -e ".[test]"
```

## Local Validation

Run the same Python checks that the existing CI workflow expects:

```bash
pytest tests/ -v --cov=hummbl_library
PYTHONPATH=src python scripts/validate_conformance.py
```

On Windows PowerShell, set `PYTHONPATH` for the conformance run like this:

```powershell
$env:PYTHONPATH = "src"
C:\Users\Owner\bin\python.cmd scripts\validate_conformance.py
```

## Pull Request Expectations

- Keep schemas, bindings, and fixtures aligned across Python, TypeScript, and Rust surfaces.
- Do not add runtime dependencies to the core package without documenting the reason in the pull request.
- Include the local validation output in PR evidence.
