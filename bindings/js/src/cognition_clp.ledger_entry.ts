/* Generated from contracts/schemas/cognition/clp.ledger_entry.schema.json */

/**
 * Cognitive Ledger Protocol v1.0 -- append-only shared memory entry for multi-agent coordination.
 */
export interface CLPLedgerEntry {
  /**
   * Unique entry identifier (clp- prefix + 12 hex chars)
   */
  id: string;
  /**
   * ISO 8601 UTC timestamp with Z suffix
   */
  timestamp: string;
  /**
   * Agent identifier (e.g., 'claude-code (god-mode)')
   */
  agent: string;
  /**
   * Vendor identifier
   */
  vendor: "anthropic" | "openai" | "google" | "moonshot" | "local" | "human" | "meta" | "mistral" | "cohere";
  /**
   * Model identifier (e.g., 'claude-opus-4-6')
   */
  model: string;
  /**
   * Type of knowledge being recorded
   */
  type: "lesson" | "decision" | "discovery" | "correction" | "convention";
  /**
   * Scope of the knowledge entry
   */
  scope: "project" | "module" | "file" | "convention" | "process";
  /**
   * The actual knowledge content
   */
  content: string;
  /**
   * SHA-256 hex of canonical content fields
   */
  content_hash: string;
  /**
   * Link to supporting artifact
   */
  evidence?: string | null;
  /**
   * Confidence score (default 0.9)
   */
  confidence?: number;
  /**
   * ID of entry this corrects
   */
  supersedes?: string | null;
  /**
   * Categorization tags
   *
   * @maxItems 10
   */
  tags?:
    | []
    | [string]
    | [string, string]
    | [string, string, string]
    | [string, string, string, string]
    | [string, string, string, string, string]
    | [string, string, string, string, string, string]
    | [string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string];
  /**
   * Trust level of the entry
   */
  assurance_level?: "SELF" | "PEER" | "VERIFIED" | null;
  /**
   * HMAC-SHA256 hex (optional)
   */
  signature?: string | null;
  /**
   * Zettelkasten-style links to other entries
   */
  links?: {
    /**
     * ID of the linked entry
     */
    target_id: string;
    /**
     * Relationship type
     */
    relation: "supports" | "contradicts" | "extends" | "supersedes" | "related";
    /**
     * Optional annotation
     */
    note?: string | null;
    [k: string]: unknown;
  }[];
}
