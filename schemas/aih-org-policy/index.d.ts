/* eslint-disable */

export interface AIHarnessOrgPolicy {
  schemaVersion: 1;
  minimumPosture: 'vibe' | 'team' | 'enterprise';
  references: {
    repoContract: string;
    [k: string]: unknown | undefined;
  };
  command?: {
    deny?: {
      /**
       * @default []
       */
      add?: {
        pattern: string;
        reason?: string;
        [k: string]: unknown | undefined;
      }[];
      /**
       * @default []
       */
      remove?: string[];
    };
    ask?: {
      /**
       * @default []
       */
      add?: {
        pattern: string;
        reason?: string;
        [k: string]: unknown | undefined;
      }[];
      /**
       * @default []
       */
      remove?: string[];
    };
  };
  riskGates?: {
    /**
     * @default []
     */
    add?: {
      name: string;
      description: string;
      /**
       * @default []
       */
      pathPatterns?: string[];
      /**
       * @default []
       */
      commandPatterns?: string[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * @default {}
     */
    override?: {
      [k: string]:
        | {
            description?: string;
            pathPatterns?: string[];
            commandPatterns?: string[];
          }
        | undefined;
    };
  };
  licenses?: {
    /**
     * @default {}
     */
    disposition?: {
      [k: string]: 'auto-approve' | 'alert' | 'fail' | 'block' | undefined;
    };
  };
  mcp?: {
    /**
     * @default []
     */
    allowedServers?: string[];
    /**
     * @default false
     */
    allowManagedOnly?: boolean;
  };
  trust?: {
    approvedSources?: {
      owner: string;
      repo: string;
      pinnedSha?: string;
      reason?: string;
    }[];
    /**
     * @default false
     */
    requireSignedSource?: boolean;
    requiredDetectors?: ('skillspector' | 'cisco' | 'mcp-scanner')[];
    requiredChecks?: string[];
    /**
     * @default []
     */
    internalScopes?: string[];
  };
}
