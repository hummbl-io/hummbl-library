"""Coordination-bus types, schemas, and shared constants.

The bus uses a 5-column TSV format:
    timestamp_utc\tfrom\tto\ttype\tmessage

All types in this module are JSON-serializable for cross-language use.
"""

from hummbl_library.bus.types import BusMessage, PolicyLevel

__all__ = [
    "BusMessage",
    "PolicyLevel",
]
