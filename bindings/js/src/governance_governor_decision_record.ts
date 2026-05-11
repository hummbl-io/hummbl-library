/* Generated from contracts/schemas/governance/governor_decision_record.schema.json */

export interface HUMMBLGovernorDecisionRecord {
  schema_version: "1.0.0";
  /**
   * Stable unique identifier for this decision (UUID v4 recommended)
   */
  decision_id: string;
  /**
   * Must match the request_id from the inter-agent request
   */
  request_id: string;
  /**
   * Decision creation time (ISO 8601)
   */
  timestamp: string;
  governor: "HUMMBL_GOVERNOR";
  decision: "AUTHORIZE" | "DENY" | "REQUEST_CLARIFICATION" | "ESCALATE" | "TERMINATE_RUN";
  action:
    | "EXECUTE_COMMAND.GIT"
    | "EXECUTE_COMMAND.NODE"
    | "EXECUTE_COMMAND.OPENCLAW"
    | "EXECUTE_COMMAND.SECURITY"
    | "EXECUTE_COMMAND.FSWATCH"
    | "EXECUTE_COMMAND.LSOF"
    | "EXECUTE_COMMAND.NETSTAT"
    | "EXECUTE_COMMAND.PFCTL"
    | "EXECUTE_COMMAND.OPENSSL";
  reason: "AUTHORIZED" | "ALLOWLIST_MISSING" | "COMMAND_NOT_ALLOWLISTED" | "FREEZE_ACK_REQUIRED";
  violated_rule: "NONE" | "FREEZE_STATUS_MISSING" | "PROCESS_POLICY_ALLOWLIST";
  constraints: ("ALLOWLIST_ONLY" | "REPO_CWD_ONLY" | "SAFE_PATH_ONLY")[];
  /**
   * If true, all subordinate agents MUST halt immediately
   */
  halt_required: boolean;
}
