"""Governance primitives -- types, schemas, and shared constants.

Extracted from hummbl-governance. Runtime logic (KillSwitch, CircuitBreaker, etc.)
remains in hummbl-governance; this module provides the shared type definitions.
"""

from hummbl_library.governance.types import (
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

__all__ = [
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
]
