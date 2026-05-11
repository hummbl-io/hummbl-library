"""Shared utility types.

Stdlib-only. Designed for JSON serialization and cross-language codegen.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any


class HummblError(Exception):
    """Base error for all hummbl-library modules."""

    def __init__(self, message: str, code: str | None = None, details: dict[str, Any] | None = None):
        self.code = code
        self.details = details or {}
        super().__init__(message)


@dataclass(frozen=True, slots=True)
class ValidationResult:
    """Result of a validation operation."""

    valid: bool
    errors: list[str] = field(default_factory=list)
    warnings: list[str] = field(default_factory=list)
