/* Generated from contracts/schemas/governance/cost_governor_decision.schema.json */

/**
 * Budget status report with governance decision.
 */
export interface CostGovernorDecision {
  /**
   * Current spend in currency units
   */
  current_spend?: number;
  /**
   * Soft budget cap (triggers WARN)
   */
  soft_cap?: number;
  /**
   * Hard budget cap (triggers DENY); null means no hard cap
   */
  hard_cap?: number | null;
  /**
   * Currency code
   */
  currency?: string;
  /**
   * Percentage of soft cap currently consumed
   */
  threshold_percent?: number;
  /**
   * Governance decision
   */
  decision: "ALLOW" | "WARN" | "DENY";
  /**
   * Human-readable rationale for the decision
   */
  rationale: string;
}
