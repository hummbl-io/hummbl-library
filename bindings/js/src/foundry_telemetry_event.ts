/* Generated from contracts/schemas/foundry/telemetry_event.schema.json */

/**
 * Schema for observability events
 */
export interface TelemetryEvent {
  event_id: string;
  timestamp: string;
  event_type: "span_start" | "span_end" | "metric" | "log" | "decision";
  source: string;
  trace_id?: string;
  span_id?: string;
  parent_span_id?: string;
  attributes?: {
    [k: string]: unknown;
  };
  metrics?: {
    [k: string]: number;
  };
  [k: string]: unknown;
}
