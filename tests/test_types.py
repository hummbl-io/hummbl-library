"""Smoke tests for all hummbl_library types."""

import json

import hummbl_library
from hummbl_library.governance.types import (
    AuditEntry,
    BudgetStatus,
    KillSwitchEvent,
    KillSwitchMode,
    UsageRecord,
)
from hummbl_library.bus.types import BusMessage, PolicyLevel
from hummbl_library.cognition.types import CLPEntry, ContextState, MemoryEntry
from hummbl_library.utils.types import ValidationResult


def test_version():
    assert isinstance(hummbl_library.__version__, str)
    assert hummbl_library.__version__ != ""


def test_kill_switch_mode_enum():
    assert KillSwitchMode.DISENGAGED.name == "DISENGAGED"
    assert KillSwitchMode.HALT_ALL.name == "HALT_ALL"


def test_policy_level_ordering():
    assert PolicyLevel.PERMISSIVE < PolicyLevel.WARN
    assert PolicyLevel.WARN < PolicyLevel.STRICT


def test_bus_message_dataclass():
    msg = BusMessage(
        timestamp="2026-05-11T07:00:00Z",
        from_agent="claude-code",
        to_agent="all",
        msg_type="STATUS",
        message="hello",
    )
    assert msg.from_agent == "claude-code"


def test_clp_entry_dataclass():
    entry = CLPEntry(
        id="clp-abc123def456",
        timestamp="2026-05-11T07:00:00Z",
        agent="claude-code",
        vendor="anthropic",
        model="claude-4",
        type="lesson",
        scope="project",
        content="test",
        content_hash="a" * 64,
    )
    assert entry.confidence == 0.9  # default


def test_validation_result_defaults():
    vr = ValidationResult(valid=True)
    assert vr.errors == []
    assert vr.warnings == []


def test_budget_status_roundtrip():
    data = {
        "current_spend": 45.67,
        "soft_cap": 100.0,
        "hard_cap": 150.0,
        "currency": "USD",
        "threshold_percent": 45.67,
        "decision": "ALLOW",
        "rationale": "Within soft cap",
    }
    bs = BudgetStatus(**data)
    assert bs.decision == "ALLOW"


def test_schema_listing():
    from hummbl_library.schemas import list_schemas
    schemas = list_schemas()
    assert "governance/kill_switch" in schemas
    assert "bus/bus_message" in schemas
    assert "cognition/clp.ledger_entry" in schemas


def test_schema_loading():
    from hummbl_library.schemas import load_schema
    schema = load_schema("governance/kill_switch")
    assert schema["title"] == "Kill Switch"
    assert "mode" in schema["properties"]
