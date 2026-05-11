use hummbl_library::governance::*;
use hummbl_library::bus::*;
use std::path::PathBuf;

fn fixture_path(name: &str) -> PathBuf {
    // From bindings/rust/tests/ -> tests/fixtures/<name>
    let mut path = PathBuf::from(env!("CARGO_MANIFEST_DIR"));
    path.push("../../tests/fixtures");
    path.push(name);
    path
}

fn load_fixture(name: &str) -> serde_json::Value {
    let path = fixture_path(name);
    let contents = std::fs::read_to_string(&path)
        .unwrap_or_else(|e| panic!("fixture not found: {} ({e})", path.display()));
    serde_json::from_str(&contents)
        .unwrap_or_else(|e| panic!("invalid JSON in fixture: {} ({e})", path.display()))
}

#[test]
fn kill_switch_event_roundtrip() {
    let fixture = load_fixture("governance/kill_switch_event.json");
    let input = fixture["input"].clone();
    let event: KillSwitchEvent = serde_json::from_value(input).expect("deserialize failed");
    let output = serde_json::to_value(&event).expect("serialize failed");
    let expected = fixture["expected"].clone();
    assert_eq!(output, expected, "roundtrip mismatch for kill_switch_event");
}

#[test]
fn budget_status_roundtrip() {
    let fixture = load_fixture("governance/budget_status.json");
    let input = fixture["input"].clone();
    let status: BudgetStatus = serde_json::from_value(input).expect("deserialize failed");
    let output = serde_json::to_value(&status).expect("serialize failed");
    let expected = fixture["expected"].clone();
    assert_eq!(output, expected, "roundtrip mismatch for budget_status");
}

#[test]
fn audit_entry_roundtrip() {
    let fixture = load_fixture("governance/audit_entry.json");
    let input = fixture["input"].clone();
    let entry: AuditEntry = serde_json::from_value(input).expect("deserialize failed");
    let output = serde_json::to_value(&entry).expect("serialize failed");
    let expected = fixture["expected"].clone();
    assert_eq!(output, expected, "roundtrip mismatch for audit_entry");
}

#[test]
fn bus_message_roundtrip() {
    let fixture = load_fixture("bus/bus_message.json");
    let input = fixture["input"].clone();
    let msg: BusMessage = serde_json::from_value(input).expect("deserialize failed");
    let output = serde_json::to_value(&msg).expect("serialize failed");
    let expected = fixture["expected"].clone();
    assert_eq!(output, expected, "roundtrip mismatch for bus_message");
}
