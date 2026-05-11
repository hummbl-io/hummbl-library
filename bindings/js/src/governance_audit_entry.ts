/* Generated from contracts/schemas/governance/audit_entry.schema.json */

/**
 * Single entry in the governance audit log (JSONL).
 */
export interface AuditEntry {
  /**
   * ISO 8601 UTC timestamp with Z suffix
   */
  timestamp: string;
  /**
   * Unique entry identifier
   */
  entry_id: string;
  /**
   * Intent that produced this entry
   */
  intent_id: string;
  /**
   * Task that produced this entry
   */
  task_id: string;
  /**
   * IDP tuple type
   */
  tuple_type: "DCTX" | "CONTRACT" | "EVIDENCE" | "ATTEST" | "DCT" | "SYSTEM";
  /**
   * Tuple-specific payload
   */
  tuple_data: {
    [k: string]: unknown;
  };
  /**
   * HMAC-SHA256 hex signature
   */
  signature?: string | null;
  /**
   * Associated contract ID
   */
  contract_id?: string | null;
  /**
   * Associated capability token ID
   */
  capability_token_id?: string | null;
  /**
   * Associated verification ID
   */
  verification_id?: string | null;
  /**
   * ID of the entry this amends
   */
  amendment_of?: string | null;
}
