"""Governance types -- dataclasses for kill switch, circuit breaker, audit, cost, delegation.

Stdlib-only. Designed for JSON serialization and cross-language codegen.
Aligned with hummbl-governance v0.8.0.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime, timezone
from enum import Enum, auto
from typing import Any, Literal
import uuid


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
    mode: KillSwitchMode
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

    @classmethod
    def create(
        cls,
        provider: str,
        model: str,
        tokens_in: int,
        tokens_out: int,
        cost: float,
        timestamp: datetime | None = None,
        meta: dict[str, Any] | None = None,
    ) -> UsageRecord:
        """Factory method with auto-generated IDs."""
        ts = timestamp or datetime.now(timezone.utc)
        return cls(
            record_id=f"usage-{uuid.uuid4().hex[:12]}",
            timestamp=ts.isoformat().replace("+00:00", "Z"),
            provider=provider,
            model=model,
            tokens_in=tokens_in,
            tokens_out=tokens_out,
            cost=cost,
            meta=meta or {},
        )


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

    def to_dict(self) -> dict[str, Any]:
        return {
            "current_spend": self.current_spend,
            "soft_cap": self.soft_cap,
            "hard_cap": self.hard_cap,
            "currency": self.currency,
            "threshold_percent": self.threshold_percent,
            "decision": self.decision,
            "rationale": self.rationale,
        }


# ---------------------------------------------------------------------------
# Audit Log
# ---------------------------------------------------------------------------

@dataclass(frozen=True)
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

    def to_jsonl(self) -> str:
        import json
        data: dict[str, Any] = {
            "timestamp": self.timestamp,
            "entry_id": self.entry_id,
            "intent_id": self.intent_id,
            "task_id": self.task_id,
            "tuple_type": self.tuple_type,
            "tuple_data": self.tuple_data,
            "signature": self.signature,
        }
        if self.contract_id is not None:
            data["contract_id"] = self.contract_id
        if self.capability_token_id is not None:
            data["capability_token_id"] = self.capability_token_id
        if self.verification_id is not None:
            data["verification_id"] = self.verification_id
        if self.amendment_of is not None:
            data["amendment_of"] = self.amendment_of
        return json.dumps(data, separators=(",", ":"))

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> "AuditEntry":
        """Deserialize from dictionary."""
        return cls(
            timestamp=data["timestamp"],
            entry_id=data["entry_id"],
            intent_id=data["intent_id"],
            task_id=data["task_id"],
            tuple_type=data["tuple_type"],
            tuple_data=data["tuple_data"],
            signature=data.get("signature"),
            contract_id=data.get("contract_id"),
            capability_token_id=data.get("capability_token_id"),
            verification_id=data.get("verification_id"),
            amendment_of=data.get("amendment_of"),
        )


# ---------------------------------------------------------------------------
# Delegation (IDP DCT tuple types)
# ---------------------------------------------------------------------------

class CaveatType(Enum):
    """Caveat types constraining capability use."""

    TIME_BOUND = "TIME_BOUND"
    RATE_LIMIT = "RATE_LIMIT"
    APPROVAL_REQUIRED = "APPROVAL_REQUIRED"
    AUDIT_REQUIRED = "AUDIT_REQUIRED"


@dataclass(frozen=True)
class ResourceSelector:
    """Resource selector specifying accessible resources."""

    resource_type: str
    resource_id: str = "*"
    constraints: dict[str, Any] = field(default_factory=dict)


@dataclass(frozen=True)
class Caveat:
    """Caveat constraining capability use."""

    caveat_id: str
    type: Literal["TIME_BOUND", "RATE_LIMIT", "APPROVAL_REQUIRED", "AUDIT_REQUIRED"]
    parameters: dict[str, Any] = field(default_factory=dict)


@dataclass(frozen=True)
class TokenBinding:
    """Binding linking a token to a specific task and contract."""

    task_id: str
    contract_id: str


@dataclass(frozen=True)
class DelegationToken:
    """HMAC-SHA256 signed delegation capability token."""

    token_id: str
    issuer: str
    subject: str
    resource_selectors: tuple[ResourceSelector, ...] = field(default_factory=tuple)
    ops_allowed: tuple[str, ...] = field(default_factory=tuple)
    caveats: tuple[Caveat, ...] = field(default_factory=tuple)
    expiry: str | None = None
    binding: TokenBinding | None = None
    signature: str = ""

    def to_dict(self) -> dict[str, Any]:
        """Serialize token to dictionary (excluding signature for signing)."""
        return {
            "token_id": self.token_id,
            "issuer": self.issuer,
            "subject": self.subject,
            "resource_selectors": [
                {
                    "resource_type": r.resource_type,
                    "resource_id": r.resource_id,
                    "constraints": r.constraints,
                }
                for r in self.resource_selectors
            ],
            "ops_allowed": list(self.ops_allowed),
            "caveats": [
                {
                    "caveat_id": c.caveat_id,
                    "type": c.type,
                    "parameters": c.parameters,
                }
                for c in self.caveats
            ],
            "expiry": self.expiry,
            "binding": (
                {"task_id": self.binding.task_id, "contract_id": self.binding.contract_id}
                if self.binding is not None
                else None
            ),
        }
