/* Generated from contracts/schemas/cognition/clp.shared_state.schema.json */

/**
 * Cognitive Ledger Protocol v1.0 -- mutable snapshot of multi-agent coordination state. Overwritten atomically with optimistic concurrency via version field.
 */
export interface CLPSharedState {
  /**
   * Monotonically increasing version for optimistic concurrency
   */
  version: number;
  /**
   * ISO 8601 UTC timestamp of last update
   */
  updated_at: string;
  /**
   * Agent that last updated this state
   */
  updated_by: string;
  /**
   * Map of agent_id -> agent state
   */
  active_agents?: {
    [k: string]: {
      [k: string]: unknown;
    };
  };
  /**
   * Map of file_path -> claim metadata
   */
  claimed_files?: {
    [k: string]: {
      [k: string]: unknown;
    };
  };
  /**
   * Pending decisions requiring resolution
   */
  active_decisions?: {
    [k: string]: unknown;
  }[];
  /**
   * Current sprint state
   */
  sprint?: {
    [k: string]: unknown;
  };
  /**
   * Feature flags and runtime configuration
   */
  flags?: {
    [k: string]: unknown;
  };
}
