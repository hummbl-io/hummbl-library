"""Schema loading and validation.

Uses hummbl-contracts JSON schemas and a stdlib-only validator.
All schemas are versioned and frozen at baseline tags.
"""

import json
import os
from pathlib import Path
from typing import Any


_SCHEMA_DIR = Path(__file__).parent.parent.parent.parent / "contracts" / "schemas"


def load_schema(name: str) -> dict[str, Any]:
    """Load a schema by dotted name, e.g. 'cognition/clp.ledger_entry'."""
    path = _SCHEMA_DIR / f"{name}.schema.json"
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


def list_schemas() -> list[str]:
    """List all available schema names (relative to schemas/ root)."""
    schemas: list[str] = []
    for root, _, files in os.walk(_SCHEMA_DIR):
        root_path = Path(root)
        for f in files:
            if f.endswith(".schema.json"):
                rel = root_path / f
                rel_str = rel.relative_to(_SCHEMA_DIR).as_posix()
                # Strip .schema.json suffix
                name = rel_str[: -len(".schema.json")]
                schemas.append(name)
    return sorted(schemas)
