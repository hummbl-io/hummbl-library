/* Generated from contracts/schemas/lexicon/acronym.schema.json */

export type AcronymEntry = {
  [k: string]: unknown;
} & {
  /**
   * Acronym identifier (start uppercase, allow mixed case)
   */
  id: string;
  /**
   * Full expansion or 'unverified' placeholder
   */
  expanded: string;
  /**
   * Lifecycle state of the acronym
   */
  status: "proposed" | "experimental" | "active" | "frozen" | "deprecated";
  /**
   * Architectural layer (e.g., L0-L1, governance, ops)
   */
  layer?: string;
  /**
   * Domain classification (e.g., protocol, discipline)
   */
  domain?: string;
  /**
   * Human-readable definition
   */
  definition?: string;
  /**
   * Required properties that must hold
   */
  invariants?: string[];
  /**
   * Source repository or 'unverified'
   */
  authority_repo?: string;
  /**
   * Version when term was introduced
   */
  version_introduced?: string;
  introduced_by?: {
    repo: string;
    /**
     * Git commit SHA (40 hex) or signed tag
     */
    ref: string;
    date?: string;
    migrated_at?: string;
    migrated_from?: string;
    [k: string]: unknown;
  };
  /**
   * ID of term this replaces
   */
  supersedes?: string | null;
  /**
   * ID of replacement term
   */
  deprecated_by?: string | null;
  /**
   * Deprecation metadata (required if status=deprecated)
   */
  deprecation?: {
    sunset_date?: string;
    migration_guide?: string;
    last_compatible_version?: string;
    [k: string]: unknown;
  };
  related?: string[];
  [k: string]: unknown;
};

/**
 * Schema for acronym registry validation (LEX-001 enforcement)
 */
export interface CAESLexiconAcronymRegistry {
  /**
   * SemVer version of the registry format
   */
  registry_version: string;
  /**
   * ISO 8601 date of generation
   */
  generated_at?: string;
  notes?: string[];
  reserved_prefixes?: string[];
  reserved_common?: string[];
  acronyms: AcronymEntry[];
  [k: string]: unknown;
}
