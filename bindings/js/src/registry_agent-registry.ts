/* Generated from contracts/schemas/registry/agent-registry.schema.json */

/**
 * Registry category
 */
export type Category =
  | "Coding / Dev Agents"
  | "General-Purpose Autonomous Agents"
  | "Agent Frameworks"
  | "Chat / Terminal Interfaces"
  | "Research / Knowledge Agents"
  | "Security / Analysis Agents"
  | "Workflow Orchestration"
  | "Inference Runtimes"
  | "Agent Observability"
  | "Multi-Agent Orchestrators";
/**
 * Lifecycle status: active (maintained), archived (no longer maintained but usable), dead (abandoned/defunct), beta (pre-release)
 */
export type AgentStatus = "active" | "archived" | "dead" | "beta";

/**
 * Schema for the HUMMBL Agent Registry -- a curated, governance-scored catalog of AI CLI agents, runtimes, frameworks, and supporting infrastructure.
 */
export interface HUMMBLAgentRegistry {
  metadata: RegistryMetadata;
  /**
   * Array of registered agents
   *
   * @minItems 1
   */
  agents: [Agent, ...Agent[]];
}
/**
 * Top-level registry metadata
 */
export interface RegistryMetadata {
  /**
   * SemVer version of the registry dataset
   */
  version: string;
  /**
   * ISO 8601 date or datetime of generation
   */
  generated_at: string;
  /**
   * Provenance: who/what generated this dataset
   */
  generated_by?: string;
  /**
   * Reference to the upstream dataset this was derived from, if any
   */
  base_dataset?: string;
  /**
   * Human-readable description of what this registry covers
   */
  scope?: string;
  /**
   * Total number of agents in this registry
   */
  total_agents: number;
  /**
   * Number of distinct categories
   */
  categories: number;
  /**
   * HUMMBL governance level definitions (L0-L4)
   */
  hummbl_levels: {
    L0: string;
    L1: string;
    L2: string;
    L3: string;
    L4: string;
  };
  /**
   * CAES compliance level definitions (L1-L3)
   */
  caes_levels: {
    L1: string;
    L2: string;
    L3: string;
  };
  /**
   * List of changes from previous version
   */
  changelog?: string[];
}
/**
 * A single agent, runtime, framework, or tool in the registry
 */
export interface Agent {
  /**
   * Unique lowercase kebab-case identifier
   */
  id: string;
  /**
   * Human-readable display name
   */
  name: string;
  /**
   * Organization or individual that maintains this agent
   */
  vendor: string;
  category: Category;
  /**
   * Sub-type within category (e.g., 'Dev Agent', 'Agent Framework', 'Terminal AI Chat')
   */
  type: string;
  /**
   * Concise description of what the agent does
   */
  description: string;
  status: AgentStatus;
  /**
   * SPDX license identifier or 'commercial' / 'free-api'
   */
  license: string;
  /**
   * Primary implementation language
   */
  primary_language: string;
  execution: ExecutionProfile;
  governance: GovernanceProfile;
  hummbl: HummblAssessment;
  caes: CaesAssessment;
  interop: InteropProfile;
  community: CommunityProfile;
}
/**
 * How the agent runs and where
 */
export interface ExecutionProfile {
  /**
   * Can run fully offline (no network required)
   */
  offline_capable: boolean;
  /**
   * Supports local model inference (Ollama, llama.cpp, etc.)
   */
  local_model_support: boolean;
  /**
   * Runs in a sandboxed/isolated environment by default
   */
  sandboxed: boolean;
  /**
   * Supports Model Context Protocol (MCP) for tool/resource integration
   */
  mcp_support: boolean;
  /**
   * Supports Agent-to-Agent (A2A) protocol for inter-agent communication
   */
  a2a_support: boolean;
  /**
   * Primary execution model: cli (terminal command), cloud (remote-only), container (Docker/isolated), daemon (long-running local process), hybrid (local+cloud)
   */
  execution_model: "cli" | "cloud" | "container" | "daemon" | "hybrid";
}
/**
 * Governance and compliance capabilities
 */
export interface GovernanceProfile {
  /**
   * Source code is publicly available for audit
   */
  source_available: boolean;
  /**
   * Produces structured execution logs or audit trail
   */
  audit_trail: boolean;
  /**
   * Built-in cost/budget controls or limits
   */
  cost_controls: boolean;
  /**
   * Supports human-in-the-loop approval before executing actions
   */
  human_approval_gates: boolean;
  /**
   * Reproducibility of orchestration/tool-calling logic (independent of LLM output)
   */
  tool_determinism: "high" | "medium" | "low" | "n/a";
  /**
   * Reproducibility of model outputs (affected by temperature, sampling, etc.)
   */
  model_determinism: "high" | "medium" | "low" | "n/a";
}
/**
 * HUMMBL governance compatibility assessment
 */
export interface HummblAssessment {
  /**
   * HUMMBL governance level (L0=Listed through L4=Native)
   */
  level: "L0" | "L1" | "L2" | "L3" | "L4";
  /**
   * Human-readable level name
   */
  level_name: "Listed" | "Auditable" | "Governed" | "Orchestrable" | "HUMMBL Native";
  /**
   * Brief justification for the assigned level
   */
  rationale: string;
}
/**
 * CAES (Coordination and Execution Standard) compliance assessment
 */
export interface CaesAssessment {
  /**
   * CAES compliance level
   */
  level: "L1" | "L2" | "L3";
  /**
   * Human-readable level name
   */
  level_name: "Opaque" | "Traceable" | "Auditable";
  /**
   * Brief justification for the assigned level
   */
  rationale: string;
}
/**
 * Interoperability capabilities
 */
export interface InteropProfile {
  /**
   * Supported interop protocols (mcp, a2a, openai-compat, rest-api, prefect, etc.)
   */
  protocols: string[];
  /**
   * Supports switching between multiple LLM providers/models
   */
  multi_model: boolean;
}
/**
 * Community health and accessibility information
 */
export interface CommunityProfile {
  /**
   * GitHub repository URL, or null for closed-source
   */
  github_url: string | null;
  /**
   * Approximate GitHub star count, or null if no public repo
   */
  github_stars: number | null;
  /**
   * Approximate date of last release (YYYY-MM or YYYY-MM-DD)
   */
  last_release: string;
  /**
   * Pricing model
   */
  pricing: "free" | "open-source" | "freemium" | "subscription" | "usage-based" | "commercial";
}
