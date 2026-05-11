"""Bus types -- dataclasses for coordination-bus messages and policy.

Stdlib-only. Designed for JSON serialization and cross-language codegen.
"""

from __future__ import annotations

from dataclasses import dataclass
from enum import Enum
from typing import Any


class PolicyLevel(Enum):
    """Security policy levels for bus message validation.

    Levels are ordered by strictness: PERMISSIVE < WARN < STRICT.
    """

    PERMISSIVE = 1
    WARN = 2
    STRICT = 3

    def __lt__(self, other: object) -> bool:
        if not isinstance(other, PolicyLevel):
            return NotImplemented
        return self.value < other.value

    def __le__(self, other: object) -> bool:
        if not isinstance(other, PolicyLevel):
            return NotImplemented
        return self.value <= other.value

    def __gt__(self, other: object) -> bool:
        if not isinstance(other, PolicyLevel):
            return NotImplemented
        return self.value > other.value

    def __ge__(self, other: object) -> bool:
        if not isinstance(other, PolicyLevel):
            return NotImplemented
        return self.value >= other.value


@dataclass(frozen=True, slots=True)
class BusMessage:
    """Parsed coordination-bus TSV message.

    5-column TSV format:
        timestamp_utc\tfrom\tto\ttype\tmessage
    """

    timestamp: str
    from_agent: str
    to_agent: str
    msg_type: str
    message: str

    # Optional structured fields parsed from JSON payload in message
    payload: dict[str, Any] | None = None
    correlation_id: str | None = None
