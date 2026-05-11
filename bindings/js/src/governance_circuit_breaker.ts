/* Generated from contracts/schemas/governance/circuit_breaker.schema.json */

/**
 * Circuit breaker state and configuration.
 */
export interface CircuitBreaker {
  /**
   * Current circuit breaker state
   */
  state: "CLOSED" | "OPEN" | "HALF_OPEN";
  /**
   * Consecutive failures before tripping OPEN
   */
  failure_threshold?: number;
  /**
   * Seconds to wait in OPEN before allowing a probe
   */
  recovery_timeout?: number;
  /**
   * Current consecutive failure count
   */
  failure_count?: number;
  /**
   * Monotonic timestamp of the last failure (seconds since boot)
   */
  last_failure_time?: number | null;
}
