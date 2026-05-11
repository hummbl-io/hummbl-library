use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub enum PolicyLevel {
    Permissive,
    Warn,
    Strict,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct BusMessage {
    pub timestamp: String,
    pub from_agent: String,
    pub to_agent: String,
    pub msg_type: String,
    pub message: String,
    pub payload: Option<serde_json::Value>,
    pub correlation_id: Option<String>,
}
