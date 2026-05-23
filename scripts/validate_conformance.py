#!/usr/bin/env python3
# ruff: noqa: E402,I001
"""Validate conformance fixtures against language implementations.

Usage:
    python scripts/validate_conformance.py [domain] [--language python|rust|typescript|all]

Runs JSON test vectors through Python dataclass round-trips and can invoke the
Rust and TypeScript binding gates.
"""

from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC_DIR = ROOT / "src"
if str(SRC_DIR) not in sys.path:
    sys.path.insert(0, str(SRC_DIR))

from hummbl_library.bus.types import BusMessage
from hummbl_library.cognition.types import CLPEntry, ContextState, MemoryEntry
from hummbl_library.governance.types import (
    AuditEntry,
    BudgetStatus,
    KillSwitchEvent,
    UsageRecord,
)


FIXTURES_DIR = ROOT / "tests" / "fixtures"


def _asdict(obj):
    """Recursively convert dataclass to dict, handling enums."""
    if hasattr(obj, "__dataclass_fields__"):
        result = {}
        for k in obj.__dataclass_fields__:
            v = getattr(obj, k)
            if hasattr(v, "name"):  # enum
                result[k] = v.name
            elif hasattr(v, "value") and hasattr(v.__class__, "__members__"):
                result[k] = v.value
            else:
                result[k] = _asdict(v)
        return result
    elif isinstance(obj, list):
        return [_asdict(i) for i in obj]
    elif isinstance(obj, dict):
        return {k: _asdict(v) for k, v in obj.items()}
    return obj


def _roundtrip(cls, data: dict):
    """Instantiate dataclass from dict, then re-serialize."""
    # Simple heuristic: map enum names to values where needed
    instance = cls(**data)
    return _asdict(instance)


def validate_governance() -> int:
    domain_dir = FIXTURES_DIR / "governance"
    if not domain_dir.exists():
        print("SKIP: no governance fixtures")
        return 0

    exit_code = 0
    for f in sorted(domain_dir.glob("*.json")):
        data = json.loads(f.read_text())
        kind = data.get("_fixture_type", f.stem)

        try:
            if kind == "kill_switch_event":
                result = _roundtrip(KillSwitchEvent, data["input"])
            elif kind == "budget_status":
                result = _roundtrip(BudgetStatus, data["input"])
            elif kind == "audit_entry":
                result = _roundtrip(AuditEntry, data["input"])
            elif kind == "usage_record":
                result = _roundtrip(UsageRecord, data["input"])
            else:
                print(f"SKIP: {f.name} (unknown fixture type)")
                continue

            if result == data["expected"]:
                print(f"PASS: {f.name}")
            else:
                print(f"FAIL: {f.name}")
                print(f"  expected: {data['expected']}")
                print(f"  got:      {result}")
                exit_code = 1
        except Exception as e:
            print(f"ERR:  {f.name} -> {e}")
            exit_code = 1

    return exit_code


def validate_bus() -> int:
    domain_dir = FIXTURES_DIR / "bus"
    if not domain_dir.exists():
        print("SKIP: no bus fixtures")
        return 0

    exit_code = 0
    for f in sorted(domain_dir.glob("*.json")):
        data = json.loads(f.read_text())
        try:
            result = _roundtrip(BusMessage, data["input"])
            if result == data["expected"]:
                print(f"PASS: {f.name}")
            else:
                print(f"FAIL: {f.name}")
                print(f"  expected: {data['expected']}")
                print(f"  got:      {result}")
                exit_code = 1
        except Exception as e:
            print(f"ERR:  {f.name} -> {e}")
            exit_code = 1

    return exit_code


def validate_cognition() -> int:
    domain_dir = FIXTURES_DIR / "cognition"
    if not domain_dir.exists():
        print("SKIP: no cognition fixtures")
        return 0

    exit_code = 0
    for f in sorted(domain_dir.glob("*.json")):
        data = json.loads(f.read_text())
        kind = data.get("_fixture_type", f.stem)

        try:
            if kind == "clp_entry":
                result = _roundtrip(CLPEntry, data["input"])
            elif kind == "context_state":
                result = _roundtrip(ContextState, data["input"])
            elif kind == "memory_entry":
                result = _roundtrip(MemoryEntry, data["input"])
            else:
                print(f"SKIP: {f.name} (unknown fixture type)")
                continue

            if result == data["expected"]:
                print(f"PASS: {f.name}")
            else:
                print(f"FAIL: {f.name}")
                print(f"  expected: {data['expected']}")
                print(f"  got:      {result}")
                exit_code = 1
        except Exception as e:
            print(f"ERR:  {f.name} -> {e}")
            exit_code = 1

    return exit_code


def validate_rust() -> int:
    """Run Rust binding conformance tests."""
    rust_dir = ROOT / "bindings" / "rust"
    if not rust_dir.exists():
        print("SKIP: no Rust bindings")
        return 0
    return _run(["cargo", "test"], cwd=rust_dir)


def validate_typescript() -> int:
    """Run TypeScript type-boundary build and fixture checks."""
    ts_dir = ROOT / "bindings" / "js"
    if not ts_dir.exists():
        print("SKIP: no TypeScript bindings")
        return 0
    build_code = _run(["npm", "run", "build"], cwd=ts_dir)
    conformance_code = _run(["npm", "run", "conformance", "--if-present"], cwd=ts_dir)
    return max(build_code, conformance_code)


def _run(command: list[str], cwd: Path) -> int:
    """Run a language gate and return its exit code."""
    resolved = command[:]
    executable = shutil.which(resolved[0])
    if executable is None and os.name == "nt":
        executable = shutil.which(f"{resolved[0]}.cmd")
    if executable is not None:
        resolved[0] = executable

    print(f"RUN: {' '.join(command)} (cwd={cwd.relative_to(ROOT)})")
    try:
        completed = subprocess.run(resolved, cwd=cwd, check=False)
    except FileNotFoundError as exc:
        print(f"ERR: {command[0]} not found: {exc}")
        return 127
    return completed.returncode


def validate_python(domain: str) -> int:
    """Run Python fixture round-trips for the selected domain."""
    if domain not in ("all", "governance", "bus", "cognition"):
        print(f"ERR: unsupported domain {domain!r}")
        return 2

    if domain in ("all", "governance"):
        print("\n=== Governance ===")
        gov_code = validate_governance()
    else:
        gov_code = 0

    if domain in ("all", "bus"):
        print("\n=== Bus ===")
        bus_code = validate_bus()
    else:
        bus_code = 0

    if domain in ("all", "cognition"):
        print("\n=== Cognition ===")
        cog_code = validate_cognition()
    else:
        cog_code = 0

    return max(gov_code, bus_code, cog_code)


def parse_args(argv: list[str]) -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "domain",
        nargs="?",
        default="all",
        choices=("all", "governance", "bus", "cognition"),
        help="Python fixture domain to validate",
    )
    parser.add_argument(
        "--language",
        choices=("python", "rust", "typescript", "all"),
        default="all",
        help="Language gate to run",
    )
    return parser.parse_args(argv[1:])


def main(argv: list[str]) -> int:
    args = parse_args(argv)
    codes: list[int] = []

    if args.language in ("all", "python"):
        print("\n=== Python ===")
        codes.append(validate_python(args.domain))

    if args.language in ("all", "rust"):
        print("\n=== Rust ===")
        codes.append(validate_rust())

    if args.language in ("all", "typescript"):
        print("\n=== TypeScript ===")
        codes.append(validate_typescript())

    return max(codes) if codes else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
