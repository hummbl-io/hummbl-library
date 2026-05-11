use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "SCREAMING_SNAKE_CASE")]
pub enum KillSwitchMode {
    Disengaged,
    HaltNoncritical,
    HaltAll,
    Emergency,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct KillSwitchEvent {
    pub timestamp: String,
    pub mode: KillSwitchMode,
    pub reason: String,
    pub triggered_by: String,
    #[serde(default)]
    pub affected_tasks: u32,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "SCREAMING_SNAKE_CASE")]
pub enum CircuitBreakerState {
    Closed,
    Open,
    HalfOpen,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct BudgetStatus {
    pub current_spend: f64,
    pub soft_cap: f64,
    pub hard_cap: Option<f64>,
    pub currency: String,
    pub threshold_percent: f64,
    pub decision: String,
    pub rationale: String,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct AuditEntry {
    pub timestamp: String,
    pub entry_id: String,
    pub intent_id: String,
    pub task_id: String,
    pub tuple_type: String,
    pub tuple_data: serde_json::Value,
    pub signature: Option<String>,
    pub contract_id: Option<String>,
    pub capability_token_id: Option<String>,
    pub verification_id: Option<String>,
    pub amendment_of: Option<String>,
}
