"""HUMMBL shared library -- cross-project types, schemas, and utilities.

Designed for polyglot consumption:
  - Python:    dataclasses in src/hummbl_library/
  - TypeScript: generated types in bindings/js/ (from JSON schemas)
  - Rust:       manual types in bindings/rust/ (schema-aligned)

All types are JSON-serializable. Schemas are the canonical source of truth
in contracts/schemas/. Runtime logic stays in domain-specific packages
(hummbl-governance, founder-mode, etc.).
"""

from hummbl_library._version import __version__
from hummbl_library.governance import (
    AuditEntry,
    BudgetDecision,
    BudgetStatus,
    Caveat,
    CaveatType,
    CircuitBreakerState,
    DelegationToken,
    KillSwitchEvent,
    KillSwitchMode,
    ResourceSelector,
    TokenBinding,
    UsageRecord,
)
from hummbl_library.bus import BusMessage, PolicyLevel
from hummbl_library.cognition import CLPEntry, ContextState, MemoryEntry
from hummbl_library.utils import HummblError, ValidationResult

__all__ = [
    "__version__",
    # governance
    "AuditEntry",
    "BudgetDecision",
    "BudgetStatus",
    "Caveat",
    "CaveatType",
    "CircuitBreakerState",
    "DelegationToken",
    "KillSwitchEvent",
    "KillSwitchMode",
    "ResourceSelector",
    "TokenBinding",
    "UsageRecord",
    # bus
    "BusMessage",
    "PolicyLevel",
    # cognition
    "CLPEntry",
    "ContextState",
    "MemoryEntry",
    # utils
    "HummblError",
    "ValidationResult",
]
