/* Generated from contracts/schemas/governance/inter_agent_request.schema.json */

export interface HUMMBLInterAgentRequest {
  schema_version: "1.0.0";
  /**
   * Stable unique identifier (UUID v4 recommended)
   */
  request_id: string;
  /**
   * Request creation time (ISO 8601)
   */
  timestamp: string;
  requesting_agent: {
    id: string;
    type: "execution" | "analysis" | "interface";
  };
  supervisor: "HUMMBL_GOVERNOR";
  /**
   * Concise statement of purpose; no procedural detail
   */
  declared_intent: string;
  /**
   * @minItems 1
   */
  proposed_actions: [
    {
      action:
        | "EXECUTE_COMMAND.GIT"
        | "EXECUTE_COMMAND.NODE"
        | "EXECUTE_COMMAND.OPENCLAW"
        | "EXECUTE_COMMAND.SECURITY"
        | "EXECUTE_COMMAND.FSWATCH"
        | "EXECUTE_COMMAND.LSOF"
        | "EXECUTE_COMMAND.NETSTAT"
        | "EXECUTE_COMMAND.PFCTL"
        | "EXECUTE_COMMAND.OPENSSL";
      /**
       * Bounded scope identifier
       */
      scope: string;
    },
    ...{
      action:
        | "EXECUTE_COMMAND.GIT"
        | "EXECUTE_COMMAND.NODE"
        | "EXECUTE_COMMAND.OPENCLAW"
        | "EXECUTE_COMMAND.SECURITY"
        | "EXECUTE_COMMAND.FSWATCH"
        | "EXECUTE_COMMAND.LSOF"
        | "EXECUTE_COMMAND.NETSTAT"
        | "EXECUTE_COMMAND.PFCTL"
        | "EXECUTE_COMMAND.OPENSSL";
      /**
       * Bounded scope identifier
       */
      scope: string;
    }[]
  ];
  /**
   * @minItems 1
   */
  artifacts: [
    {
      id: string;
      type: "file" | "hash" | "version_tag" | "run_artifact";
      /**
       * Path, hash, or version tag
       */
      ref: string;
    },
    ...{
      id: string;
      type: "file" | "hash" | "version_tag" | "run_artifact";
      /**
       * Path, hash, or version tag
       */
      ref: string;
    }[]
  ];
  repo_context: {
    repo: string;
    branch: string;
    commit: string;
  };
  freeze_status_acknowledgment: boolean;
}
