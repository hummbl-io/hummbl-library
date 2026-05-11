"""Cognition types -- CLP ledger, context window, memory.

Stdlib-only. Designed for JSON serialization and cross-language codegen.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any


@dataclass(frozen=True, slots=True)
class CLPEntry:
    """Cognitive Ledger Protocol entry.

    Aligns with hummbl-contracts cognition/clp.ledger_entry.schema.json.
    """

    id: str
    timestamp: str
    agent: str
    vendor: str
    model: str
    type: str
    scope: str
    content: str
    content_hash: str
    evidence: str | None = None
    confidence: float = 0.9
    supersedes: str | None = None
    tags: list[str] = field(default_factory=list)
    assurance_level: str | None = None
    signature: str | None = None
    links: list[dict[str, Any]] = field(default_factory=list)


@dataclass(frozen=True, slots=True)
class ContextState:
    """Agent context window state.

    Aligns with hummbl-contracts knowledge/context-v1.schema.json.
    """

    agent_id: str
    session_id: str
    total_tokens: int
    tokens_used: int
    tokens_remaining: int
    compression_history: list[dict[str, Any]] = field(default_factory=list)
    budget_alert_threshold: float = 0.9


@dataclass(frozen=True, slots=True)
class MemoryEntry:
    """Agent memory entry.

    Aligns with hummbl-contracts knowledge/memory-v1.schema.json.
    """

    entry_id: str
    timestamp: str
    agent_id: str
    memory_type: str
    content: str
    compression_ratio: float = 1.0
    original_length: int = 0
    compressed_length: int = 0
    tags: list[str] = field(default_factory=list)
