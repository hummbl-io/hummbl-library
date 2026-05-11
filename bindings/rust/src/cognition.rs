use serde::{Deserialize, Serialize};
use std::collections::HashMap;

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct ClpEntry {
    pub id: String,
    pub timestamp: String,
    pub agent: String,
    pub vendor: String,
    pub model: String,
    pub r#type: String,
    pub scope: String,
    pub content: String,
    pub content_hash: String,
    pub evidence: Option<String>,
    #[serde(default = "default_confidence")]
    pub confidence: f64,
    pub supersedes: Option<String>,
    #[serde(default)]
    pub tags: Vec<String>,
    pub assurance_level: Option<String>,
    pub signature: Option<String>,
    #[serde(default)]
    pub links: Vec<HashMap<String, serde_json::Value>>,
}

fn default_confidence() -> f64 {
    0.9
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct ContextState {
    pub agent_id: String,
    pub session_id: String,
    pub total_tokens: u32,
    pub tokens_used: u32,
    pub tokens_remaining: u32,
    #[serde(default)]
    pub compression_history: Vec<HashMap<String, serde_json::Value>>,
    #[serde(default = "default_threshold")]
    pub budget_alert_threshold: f64,
}

fn default_threshold() -> f64 {
    0.9
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct MemoryEntry {
    pub entry_id: String,
    pub timestamp: String,
    pub agent_id: String,
    pub memory_type: String,
    pub content: String,
    #[serde(default = "one")]
    pub compression_ratio: f64,
    #[serde(default)]
    pub original_length: u32,
    #[serde(default)]
    pub compressed_length: u32,
    #[serde(default)]
    pub tags: Vec<String>,
}

fn one() -> f64 {
    1.0
}
