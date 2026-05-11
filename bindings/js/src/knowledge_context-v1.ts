/* Generated from contracts/schemas/knowledge/context-v1.schema.json */

/**
 * Current context window state and token budget tracking for agents
 */
export interface AgentContextState {
  /**
   * Agent name
   */
  agent: string;
  /**
   * Current session identifier
   */
  session_id?: string;
  /**
   * Last update timestamp
   */
  updated_at: string;
  /**
   * Token budget tracking
   */
  tokens: {
    /**
     * Tokens used in current context
     */
    used: number;
    /**
     * Maximum context window size
     */
    limit: number;
    /**
     * Model being used (affects limits)
     */
    model: string;
    /**
     * Percentage of context used (0.0-1.0)
     */
    utilization?: number;
    [k: string]: unknown;
  };
  /**
   * Summary of loaded memories
   */
  memory_summary?: {
    /**
     * Number of memories in context
     */
    count?: number;
    /**
     * Timestamp of oldest memory
     */
    oldest?: string;
    /**
     * Timestamp of newest memory
     */
    newest?: string;
    /**
     * Whether memories have been compressed
     */
    compressed?: boolean;
    [k: string]: unknown;
  };
  /**
   * Currently active task IDs
   *
   * @maxItems 10
   */
  active_tasks?:
    | []
    | [string]
    | [string, string]
    | [string, string, string]
    | [string, string, string, string]
    | [string, string, string, string, string]
    | [string, string, string, string, string, string]
    | [string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string];
  /**
   * Short-term working memory (ephemeral)
   *
   * @maxItems 20
   */
  working_memory?:
    | []
    | [
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        }
      ]
    | [
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        }
      ]
    | [
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        }
      ]
    | [
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        }
      ]
    | [
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        }
      ]
    | [
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        }
      ]
    | [
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        }
      ]
    | [
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        }
      ]
    | [
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        }
      ]
    | [
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        }
      ]
    | [
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        }
      ]
    | [
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        }
      ]
    | [
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        }
      ]
    | [
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        }
      ]
    | [
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        }
      ]
    | [
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        }
      ]
    | [
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        }
      ]
    | [
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        }
      ]
    | [
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        }
      ]
    | [
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        },
        {
          key: string;
          value: string;
          timestamp?: string;
          [k: string]: unknown;
        }
      ];
  /**
   * History of context compression events
   *
   * @maxItems 10
   */
  compression_history?:
    | []
    | [
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        }
      ]
    | [
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        }
      ]
    | [
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        }
      ]
    | [
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        }
      ]
    | [
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        }
      ]
    | [
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        }
      ]
    | [
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        }
      ]
    | [
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        }
      ]
    | [
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        }
      ]
    | [
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        },
        {
          timestamp?: string;
          tokens_before?: number;
          tokens_after?: number;
          memories_compressed?: number;
          [k: string]: unknown;
        }
      ];
  version?: "v1";
  [k: string]: unknown;
}
