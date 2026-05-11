/* Generated from contracts/schemas/bus/policy_level.schema.json */

/**
 * Security policy levels for bus message validation.
 */
export interface PolicyLevel {
  /**
   * Validation strictness level
   */
  level: "PERMISSIVE" | "WARN" | "STRICT";
}
