/* Generated from contracts/schemas/knowledge/memory-v1.schema.json */

/**
 * Standardized schema for agent memory entries across the ecosystem
 */
export interface AgentMemoryEntry {
  /**
   * Unique identifier for this memory entry
   */
  id: string;
  /**
   * ISO 8601 timestamp when memory was created
   */
  timestamp: string;
  /**
   * Name of the agent that created this memory
   */
  agent: string;
  /**
   * Type of memory entry
   */
  type: "observation" | "decision" | "fact" | "pattern" | "error" | "success" | "hypothesis" | "feedback";
  /**
   * The actual memory content
   */
  content: string;
  /**
   * Tags for categorization and retrieval
   *
   * @maxItems 20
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
    | [string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string, string, string, string]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string
      ];
  /**
   * Importance score (0.0 = low, 1.0 = critical)
   */
  importance?: number;
  /**
   * IDs of related memory entries
   *
   * @maxItems 50
   */
  references?: string[];
  /**
   * Additional context metadata
   */
  context?: {
    task_id?: string;
    session_id?: string;
    user?: string;
    location?: string;
    [k: string]: unknown;
  };
  /**
   * ISO 8601 timestamp when this memory should be garbage collected
   */
  expires_at?: string;
  /**
   * Whether this memory has been verified/validated
   */
  verified?: boolean;
  /**
   * Schema version
   */
  version?: "v1";
  [k: string]: unknown;
}
