"""Governance types -- dataclasses for kill switch, circuit breaker, audit, cost, delegation.

Stdlib-only. Designed for JSON serialization and cross-language codegen.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from enum import Enum, auto
from typing import Any


# ---------------------------------------------------------------------------
# Kill Switch
# ---------------------------------------------------------------------------

class KillSwitchMode(Enum):
    """Kill switch engagement modes."""

    DISENGAGED = auto()
    HALT_NONCRITICAL = auto()
    HALT_ALL = auto()
    EMERGENCY = auto()


@dataclass(frozen=True, slots=True)
class KillSwitchEvent:
    """Record of a kill switch state change."""

    timestamp: str
    mode: str  # KillSwitchMode name
    reason: str
    triggered_by: str
    affected_tasks: int = 0


# ---------------------------------------------------------------------------
# Circuit Breaker
# ---------------------------------------------------------------------------

class CircuitBreakerState(Enum):
    """Circuit breaker states."""

    CLOSED = auto()
    OPEN = auto()
    HALF_OPEN = auto()


# ---------------------------------------------------------------------------
# Cost Governor
# ---------------------------------------------------------------------------

class BudgetDecision(Enum):
    """Cost governor budget decisions."""

    ALLOW = auto()
    WARN = auto()
    DENY = auto()


@dataclass(frozen=True, slots=True)
class UsageRecord:
    """A single API usage record."""

    record_id: str
    timestamp: str
    provider: str
    model: str
    tokens_in: int
    tokens_out: int
    cost: float
    meta: dict[str, Any] = field(default_factory=dict)


@dataclass(frozen=True, slots=True)
class BudgetStatus:
    """Budget status report with governance decision."""

    current_spend: float
    soft_cap: float
    hard_cap: float | None
    currency: str
    threshold_percent: float
    decision: str  # BudgetDecision name
    rationale: str


# ---------------------------------------------------------------------------
# Audit Log
# ---------------------------------------------------------------------------

@dataclass(frozen=True, slots=True)
class AuditEntry:
    """Single entry in the governance audit log."""

    timestamp: str
    entry_id: str
    intent_id: str
    task_id: str
    tuple_type: str
    tuple_data: dict[str, Any]
    signature: str | None = None
    contract_id: str | None = None
    capability_token_id: str | None = None
    verification_id: str | None = None
    amendment_of: str | None = None


# ---------------------------------------------------------------------------
# Delegation (IDP DCT tuple types)
# ---------------------------------------------------------------------------

class CaveatType(Enum):
    """Caveat types constraining capability use."""

    TIME_BOUND = "TIME_BOUND"
    RATE_LIMIT = "RATE_LIMIT"
    APPROVAL_REQUIRED = "APPROVAL_REQUIRED"
    AUDIT_REQUIRED = "AUDIT_REQUIRED"


@dataclass(frozen=True, slots=True)
class ResourceSelector:
    """Resource selector specifying accessible resources."""

    resource_type: str
    resource_id: str = "*"
    constraints: dict[str, Any] = field(default_factory=dict)


@dataclass(frozen=True, slots=True)
class Caveat:
    """Caveat constraining capability use."""

    caveat_id: str
    type: str  # CaveatType value
    parameters: dict[str, Any] = field(default_factory=dict)


@dataclass(frozen=True, slots=True)
class TokenBinding:
    """Binding linking a token to a specific task and contract."""

    task_id: str
    contract_id: str


@dataclass(frozen=True, slots=True)
class DelegationToken:
    """HMAC-SHA256 signed delegation capability token."""

    token_id: str
    issuer: str
    subject: str
    resource_selectors: list[dict[str, Any]] = field(default_factory=list)
    ops_allowed: list[str] = field(default_factory=list)
    caveats: list[dict[str, Any]] = field(default_factory=list)
    expiry: str | None = None
    binding: dict[str, str] | None = None
