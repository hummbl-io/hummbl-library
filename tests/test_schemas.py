"""Schema loader regression tests."""

from __future__ import annotations

from hummbl_library.schemas import list_schemas, load_schema


def test_schema_listing_includes_contract_families() -> None:
    schemas = list_schemas()

    assert "governance/kill_switch" in schemas
    assert "bus/bus_message" in schemas
    assert "cognition/clp.ledger_entry" in schemas


def test_schema_loading_reads_contract_schema() -> None:
    schema = load_schema("governance/kill_switch")

    assert schema["title"] == "Kill Switch"
    assert "mode" in schema["properties"]
