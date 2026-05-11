"""Shared utilities -- validation, crypto, serialization helpers.

Stdlib-only. Cross-domain primitives used by governance, bus, and cognition.
"""

from hummbl_library.utils.types import HummblError, ValidationResult

__all__ = [
    "HummblError",
    "ValidationResult",
]
