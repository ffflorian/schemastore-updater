/* eslint-disable */

export type Prepare = {
  url?: string;
  path?: string;
  [k: string]: unknown | undefined;
}[];
export type ArgumentCount = Enabled & {
  config?: {
    /**
     * @default 4
     */
    threshold?: Threshold;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
};
export type Threshold = number | null;
export type ComplexLogic = Enabled & {
  config?: {
    /**
     * @default 4
     */
    threshold?: Threshold;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
};
export type FileLines = Enabled & {
  config?: {
    /**
     * @default 250
     */
    threshold?: Threshold;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
};
export type MethodComplexity = Enabled & {
  config?: {
    /**
     * @default 5
     */
    threshold?: Threshold;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
};
export type MethodCount = Enabled & {
  config?: {
    /**
     * @default 20
     */
    threshold?: Threshold;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
};
export type MethodLines = Enabled & {
  config?: {
    /**
     * @default 25
     */
    threshold?: Threshold;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
};
export type NestedControlFlow = Enabled & {
  config?: {
    /**
     * @default 4
     */
    threshold?: Threshold;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
};
export type ReturnStatements = Enabled & {
  config?: {
    /**
     * @default 4
     */
    threshold?: Threshold;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
};
export type SimilarCode = Enabled & {
  config?: {
    threshold?: Threshold;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
};
export type IdenticalCode = Enabled & {
  config?: {
    threshold?: Threshold;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
};

/**
 * Configuration file as an alternative for configuring your repository in the settings page.
 */
export interface CodeClimateConfiguration {
  /**
   * Required to adjust maintainability checks.
   *
   * @default "2"
   */
  version?: string;
  prepare?: Prepare;
  checks?: Checks;
  plugins?: Plugins;
  /**
   * Items: Exclude Pattern
   */
  exclude_patterns?: string[];
  [k: string]: unknown | undefined;
}
export interface Checks {
  'argument-count'?: ArgumentCount;
  'complex-logic'?: ComplexLogic;
  'file-lines'?: FileLines;
  'method-complexity'?: MethodComplexity;
  'method-count'?: MethodCount;
  'method-lines'?: MethodLines;
  'nested-control-flow'?: NestedControlFlow;
  'return-statements'?: ReturnStatements;
  'similar-code'?: SimilarCode;
  'identical-code'?: IdenticalCode;
  [k: string]: unknown | undefined;
}
export interface Enabled {
  /**
   * @default true
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * To add a plugin to your analysis. You can find the complete list of available plugins here: https://docs.codeclimate.com/docs/list-of-engines
 */
export interface Plugins {
  [k: string]: Enabled | undefined;
}
