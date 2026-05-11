/* Generated from contracts/schemas/bus/bus_message.schema.json */

/**
 * Coordination bus TSV message (5-column format).
 */
export interface BusMessage {
  /**
   * ISO 8601 UTC timestamp with Z suffix
   */
  timestamp: string;
  /**
   * Canonical sender identity (no parentheticals)
   */
  from_agent: string;
  /**
   * Target agent or 'all' for broadcast
   */
  to_agent: string;
  /**
   * Message type
   */
  msg_type:
    | "STATUS"
    | "SITREP"
    | "PROPOSAL"
    | "ACK"
    | "DECISION"
    | "DIRECTIVE"
    | "BLOCKED"
    | "WIP_START"
    | "WIP_END"
    | "MILESTONE"
    | "TASK_REQUEST"
    | "TASK_COMPLETE"
    | "RECEIPT"
    | "HANDOFF"
    | "VETO"
    | "QUESTION";
  /**
   * Free text message body (tabs/newlines escaped)
   */
  message: string;
  /**
   * Optional structured JSON payload parsed from message
   */
  payload?: {
    [k: string]: unknown;
  } | null;
  /**
   * Optional correlation ID for tracing
   */
  correlation_id?: string | null;
}
