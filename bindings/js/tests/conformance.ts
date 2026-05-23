import type { AuditEntry, BusMessage, CostGovernorDecision } from "../src/index";

const busMessage = {
  timestamp: "2026-05-11T07:00:00Z",
  from_agent: "claude-code",
  to_agent: "all",
  msg_type: "STATUS",
  message: "Starting task X",
  payload: null,
  correlation_id: null,
} satisfies BusMessage;

const budgetStatus = {
  current_spend: 45.67,
  soft_cap: 100.0,
  hard_cap: 150.0,
  currency: "USD",
  threshold_percent: 45.67,
  decision: "ALLOW",
  rationale: "Within soft cap",
} satisfies CostGovernorDecision;

const auditEntry = {
  timestamp: "2026-05-11T07:00:00Z",
  entry_id: "audit-abc123",
  intent_id: "intent-abc123",
  task_id: "task-abc123",
  tuple_type: "EVIDENCE",
  tuple_data: {
    result: "PASS",
  },
  signature: null,
  contract_id: null,
  capability_token_id: null,
  verification_id: null,
  amendment_of: null,
} satisfies AuditEntry;

export const conformanceFixtures = {
  busMessage,
  budgetStatus,
  auditEntry,
};
