/* eslint-disable */

/**
 * Configuration for Gitleaks secret detection rules and allowlists.
 * https://github.com/gitleaks/gitleaks#configuration
 */
export type GitleaksConfiguration = (
  | {
      allowlist?: never;
    }
  | {
      allowlists?: never;
    }
) & {
  /**
   * Optional schema URL for editor integrations.
   */
  $schema?: string;
  /**
   * Configuration title.
   */
  title?: string;
  /**
   * Configuration description.
   */
  description?: string;
  /**
   * Minimum Gitleaks version required to use this configuration.
   */
  minVersion?: string;
  extend?: Extend;
  /**
   * Detection rules.
   */
  rules?: Rule[];
  /**
   * Deprecated global allowlist form. Prefer [[allowlists]].
   */
  allowlist?: GlobalAllowlist;
  /**
   * Global or targeted allowlists.
   */
  allowlists?: GlobalAllowlist[];
};
export type StringArray = string[];
/**
 * A detection rule.
 */
export type Rule = (
  | {
      allowlist?: never;
    }
  | {
      allowlists?: never;
    }
) & {
  /**
   * Unique rule identifier.
   */
  id: string;
  /**
   * Human-readable rule description.
   */
  description?: string;
  /**
   * Go regular expression used to detect secrets.
   */
  regex?: string;
  /**
   * Regex capture group used as the secret and for entropy checks.
   */
  secretGroup?: number;
  /**
   * Minimum Shannon entropy required for the configured secret group.
   */
  entropy?: number;
  /**
   * Go regular expression used to match paths.
   */
  path?: string;
  /**
   * Keywords used for pre-regex filtering.
   */
  keywords?: StringArray;
  /**
   * Metadata tags.
   */
  tags?: StringArray;
  /**
   * Do not include this rule in reports.
   */
  skipReport?: boolean;
  /**
   * Deprecated rule allowlist form. Prefer [[rules.allowlists]].
   */
  allowlist?: RuleAllowlist;
  /**
   * Rule-specific allowlists.
   */
  allowlists?: RuleAllowlist[];
  /**
   * Auxiliary rules required for a composite rule match.
   */
  required?: RequiredRule[];
};
/**
 * An allowlist for commits, paths, regexes, or stopwords.
 */
export type RuleAllowlist = (
  | {
      commits: StringArray;
    }
  | {
      paths: StringArray;
    }
  | {
      regexes: StringArray;
    }
  | {
      stopwords: StringArray;
    }
) & {
  /**
   * Human-readable allowlist description.
   */
  description?: string;
  /**
   * Whether any criterion or all criteria must match.
   */
  condition?: 'AND' | 'OR' | 'and' | 'or' | '&&' | '||';
  /**
   * Commit SHAs to allow.
   */
  commits?: StringArray;
  /**
   * Path regular expressions to allow.
   */
  paths?: StringArray;
  /**
   * Finding field tested by regexes.
   */
  regexTarget?: 'secret' | 'match' | 'line';
  /**
   * Content regular expressions to allow.
   */
  regexes?: StringArray;
  /**
   * Stopwords matched against the extracted secret.
   */
  stopwords?: StringArray;
};
/**
 * A global or targeted allowlist for commits, paths, regexes, or stopwords.
 */
export type GlobalAllowlist = (
  | {
      commits: StringArray;
    }
  | {
      paths: StringArray;
    }
  | {
      regexes: StringArray;
    }
  | {
      stopwords: StringArray;
    }
) & {
  /**
   * Rule IDs this common allowlist applies to.
   */
  targetRules?: StringArray;
  /**
   * Human-readable allowlist description.
   */
  description?: string;
  /**
   * Whether any criterion or all criteria must match.
   */
  condition?: 'AND' | 'OR' | 'and' | 'or' | '&&' | '||';
  /**
   * Commit SHAs to allow.
   */
  commits?: StringArray;
  /**
   * Path regular expressions to allow.
   */
  paths?: StringArray;
  /**
   * Finding field tested by regexes.
   */
  regexTarget?: 'secret' | 'match' | 'line';
  /**
   * Content regular expressions to allow.
   */
  regexes?: StringArray;
  /**
   * Stopwords matched against the extracted secret.
   */
  stopwords?: StringArray;
};

/**
 * Configuration inheritance options.
 */
export interface Extend {
  /**
   * Path to a configuration file to extend.
   */
  path?: string;
  /**
   * URL to a configuration file to extend.
   */
  url?: string;
  /**
   * Extend the default Gitleaks configuration.
   */
  useDefault?: boolean;
  /**
   * Inherited rule IDs to disable.
   */
  disabledRules?: StringArray;
}
export interface RequiredRule {
  /**
   * Required rule ID.
   */
  id: string;
  /**
   * Maximum line distance between the primary finding and required finding.
   */
  withinLines?: number;
  /**
   * Maximum column distance between the primary finding and required finding.
   */
  withinColumns?: number;
}
