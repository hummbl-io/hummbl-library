#!/usr/bin/env python3
"""Generate TypeScript types from JSON Schema files.

Usage:
    python scripts/generate_ts_types.py

Requires Node.js and json-schema-to-typescript (dev dependency).
If npm is unavailable, this script exits 0 with a warning.
"""

from __future__ import annotations

import json
import os
import subprocess
import sys
from pathlib import Path


SCHEMA_DIR = Path(__file__).parent.parent / "contracts" / "schemas"
OUTPUT_DIR = Path(__file__).parent.parent / "bindings" / "js" / "src"

# Schemas to generate types for (all by default)
DEFAULT_SCHEMAS = [
    "governance/kill_switch",
    "governance/circuit_breaker",
    "governance/cost_governor_decision",
    "governance/audit_entry",
    "bus/bus_message",
    "bus/policy_level",
    "cognition/clp.ledger_entry",
    "cognition/clp.shared_state",
    "governance/governor_decision_record",
    "governance/inter_agent_request",
    "idp/idp",
    "eal/validation_report",
    "registry/agent-registry",
]


def _has_npm() -> bool:
    try:
        subprocess.run(["npm", "--version"], capture_output=True, check=True)
        return True
    except (subprocess.CalledProcessError, FileNotFoundError):
        return False


def _install_generator() -> bool:
    try:
        subprocess.run(
            ["npm", "install", "--save-dev", "json-schema-to-typescript"],
            cwd=OUTPUT_DIR.parent,
            capture_output=True,
            check=True,
        )
        return True
    except (subprocess.CalledProcessError, FileNotFoundError):
        return False


def generate_types(schema_names: list[str] | None = None) -> int:
    schema_names = schema_names or DEFAULT_SCHEMAS
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    if not _has_npm():
        print("WARNING: npm not found. Skipping TypeScript generation.")
        print("Install Node.js and run: npm install --save-dev json-schema-to-typescript")
        return 0

    if not _install_generator():
        print("WARNING: Failed to install json-schema-to-typescript. Skipping.")
        return 0

    jsts = OUTPUT_DIR.parent / "node_modules" / ".bin" / "json2ts"
    if sys.platform == "win32":
        jsts = jsts.with_suffix(".cmd")

    exit_code = 0
    for name in schema_names:
        schema_path = SCHEMA_DIR / f"{name}.schema.json"
        if not schema_path.exists():
            print(f"SKIP: schema not found: {schema_path}")
            continue

        ts_name = name.replace("/", "_") + ".ts"
        out_path = OUTPUT_DIR / ts_name

        cmd = [
            str(jsts),
            "--input", str(schema_path),
            "--output", str(out_path),
            "--bannerComment", f"""/* Generated from {name}.schema.json */
/* Do not edit manually. Run: python scripts/generate_ts_types.py */""",
        ]
        try:
            subprocess.run(cmd, capture_output=True, check=True)
            print(f"OK: {out_path}")
        except subprocess.CalledProcessError as e:
            print(f"ERR: {name} -> {e}")
            exit_code = 1

    # Generate index.ts
    index_lines = [
        "// Auto-generated index. Do not edit manually.",
        "",
    ]
    for name in schema_names:
        ts_name = name.replace("/", "_") + ".ts"
        if (OUTPUT_DIR / ts_name).exists():
            index_lines.append(f'export * from "./{ts_name.replace(".ts", "")}";')

    (OUTPUT_DIR / "index.ts").write_text("\n".join(index_lines) + "\n", encoding="utf-8")
    print(f"OK: {OUTPUT_DIR / 'index.ts'}")
    return exit_code


if __name__ == "__main__":
    sys.exit(generate_types())
