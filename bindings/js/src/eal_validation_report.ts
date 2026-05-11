/* Generated from contracts/schemas/eal/validation_report.schema.json */

/**
 * Deterministic validation report for EAL conformance outputs.
 */
export type EALValidationReportV1 = {
  [k: string]: unknown;
} & {
  schema_version: "eal.validation.report.v1";
  classification: "VALID" | "INVALID" | "INVALIDATED" | "INDETERMINATE";
  primary_reason_code: ReasonCode;
  /**
   * @minItems 1
   */
  reason_codes: [ReasonCode, ...ReasonCode[]];
  contract_ref: {
    contract_id: string;
    contract_hash: string;
  };
  receipt_ref: {
    receipt_id: string;
    receipt_hash: string;
  };
  evaluated_epoch: number;
  origin_epoch?: number;
  validator_profile: string;
};
export type ReasonCode =
  | "E_OK_VALID"
  | "E_INPUT_MALFORMED"
  | "E_EVIDENCE_MISSING"
  | "E_EPOCH_AMBIGUOUS"
  | "E_SIG_INVALID"
  | "E_HASH_MISMATCH"
  | "E_CONTRACT_VERSION_COLLISION"
  | "E_ACTION_OUT_OF_SPACE"
  | "E_BOUNDARY_MISMATCH"
  | "E_LOG_CHAIN_BREAK"
  | "E_LOG_SEQUENCE_GAP"
  | "E_REPLAY_DETECTED"
  | "E_EPOCH_INVALIDATED";
