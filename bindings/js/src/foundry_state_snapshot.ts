/* Generated from contracts/schemas/foundry/state_snapshot.schema.json */

/**
 * Schema for factory state snapshots (for replay/rollback)
 */
export interface StateSnapshot {
  /**
   * Unique snapshot identifier
   */
  snapshot_id: string;
  timestamp: string;
  /**
   * Simulation tick number
   */
  tick: number;
  entities: Entity[];
  edges: Edge[];
  budget_remaining?: number;
  /**
   * SHA-256 checksum for integrity verification
   */
  checksum?: string;
  [k: string]: unknown;
}
export interface Entity {
  id: string;
  type: "source" | "transform" | "sink" | "buffer" | "controller";
  position: {
    x?: number;
    y?: number;
    [k: string]: unknown;
  };
  state?: {
    [k: string]: unknown;
  };
  inventory?: {
    [k: string]: unknown;
  };
  [k: string]: unknown;
}
export interface Edge {
  id: string;
  source: string;
  target: string;
  capacity: number;
  current_load?: number;
  saturated?: boolean;
  [k: string]: unknown;
}
