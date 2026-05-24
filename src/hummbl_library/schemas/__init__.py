"""Schema loading and validation.

Uses hummbl-contracts JSON schemas and a stdlib-only validator.
All schemas are versioned and frozen at baseline tags.
"""

import json
import os
import sysconfig
from pathlib import Path
from typing import Any


_SOURCE_SCHEMA_DIR = Path(__file__).parent.parent.parent.parent / "contracts" / "schemas"
_INSTALLED_SCHEMA_DIR = Path(sysconfig.get_path("data")) / "contracts" / "schemas"


def _schema_dir() -> Path:
    for candidate in (_SOURCE_SCHEMA_DIR, _INSTALLED_SCHEMA_DIR):
        if candidate.exists():
            return candidate
    return _SOURCE_SCHEMA_DIR


def load_schema(name: str) -> dict[str, Any]:
    """Load a schema by dotted name, e.g. 'cognition/clp.ledger_entry'."""
    path = _schema_dir() / f"{name}.schema.json"
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


def list_schemas() -> list[str]:
    """List all available schema names (relative to schemas/ root)."""
    schemas: list[str] = []
    schema_dir = _schema_dir()
    for root, _, files in os.walk(schema_dir):
        root_path = Path(root)
        for f in files:
            if f.endswith(".schema.json"):
                rel = root_path / f
                rel_str = rel.relative_to(schema_dir).as_posix()
                # Strip .schema.json suffix
                name = rel_str[: -len(".schema.json")]
                schemas.append(name)
    return sorted(schemas)
