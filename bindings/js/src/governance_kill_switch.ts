/* Generated from contracts/schemas/governance/kill_switch.schema.json */

/**
 * Kill switch engagement modes and state change events.
 */
export interface KillSwitch {
  /**
   * Current kill switch engagement level
   */
  mode: "DISENGAGED" | "HALT_NONCRITICAL" | "HALT_ALL" | "EMERGENCY";
  /**
   * Human-readable reason for engagement
   */
  reason?: string;
  /**
   * Canonical agent or system that triggered the engagement
   */
  triggered_by?: string;
  /**
   * Number of tasks affected by this engagement
   */
  affected_tasks?: number;
}
