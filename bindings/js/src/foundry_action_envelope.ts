/* Generated from contracts/schemas/foundry/action_envelope.schema.json */

/**
 * Schema for agent action requests in the Factorio system
 */
export interface ActionEnvelope {
  /**
   * Unique identifier for this action
   */
  action_id: string;
  /**
   * ID of the agent submitting the action
   */
  agent_id: string;
  /**
   * RFC3339 timestamp
   */
  timestamp: string;
  /**
   * Type of action being requested
   */
  action_type: "BUILD" | "CONNECT" | "DISCONNECT" | "CONFIGURE" | "QUERY" | "DESTROY";
  /**
   * Action-specific parameters
   */
  payload: {
    [k: string]: unknown;
  };
  /**
   * OpenTelemetry trace ID for observability
   */
  trace_id?: string;
  /**
   * Budget allocated for this action
   */
  budget_allocation?: number;
  /**
   * Whether a receipt must be logged before execution
   */
  receipt_required?: boolean;
}
