/* eslint-disable */

/**
 * An enumeration.
 */
export type RuleType = 'refactoring' | 'suggestion' | 'comment' | 'hover';
/**
 * A string specifying the lowest Python version your project supports. Sourcery will not suggest refactorings requiring a higher Python version.
 */
export type RuleSettingsConfigPythonVersion = string | PythonVersion;
/**
 * An enumeration.
 */
export type RuleLanguage = 'python' | 'java' | 'javascript' | 'typescript';
export type Tests = (
  | (MatchRuleTestConfig & {
      'no-match'?: never;
    })
  | (NoMatchRuleTestConfig & {
      expect?: never;
      match?: never;
    })
)[];
/**
 * A list of custom rules Sourcery will include in its analysis.
 */
export type Rules = RuleConfig[];
export type GitHubConfigRequestReview = string | RequestReview;

export interface SourceryYAMLSchema {
  /**
   * The schema version of this config file
   *
   * @default "1"
   */
  version?: string;
  /**
   * A list of paths or files which Sourcery will ignore.
   *
   * @default []
   */
  ignore?: string[];
  rule_settings?: RuleSettingsConfig;
  /**
   * @default []
   */
  rules?: Rules;
  /**
   * @default {}
   */
  rule_tags?: RuleTags;
  /**
   * @default {"quality_threshold":25}
   */
  metrics?: MetricsConfig;
  github?: GitHubConfig;
  /**
   * @default {"min_lines":3,"min_duplicates":2,"identical_clones_only":false}
   */
  clone_detection?: CloneDetectionConfig;
  /**
   * @default {"url":null,"ssl_certs_file":null,"no_ssl_verify":false}
   */
  proxy?: ProxyConfig;
}
export interface RuleSettingsConfig {
  /**
   * @default ["default"]
   */
  enable?: string[];
  /**
   * A list of rule IDs Sourcery will never suggest.
   *
   * @default []
   */
  disable?: string[];
  /**
   * @default ["refactoring","suggestion","comment"]
   */
  rule_types?: RuleType[];
  python_version?: RuleSettingsConfigPythonVersion;
}
export interface PythonVersion {
  major: number;
  minor: number;
  [k: string]: unknown | undefined;
}
export interface RuleConfig {
  id: string;
  description: string;
  pattern: string;
  /**
   * @default "python"
   */
  language?: RuleLanguage;
  replacement?: string;
  condition?: string;
  explanation?: string;
  paths?: PathsConfig;
  /**
   * @default []
   */
  tests?: Tests;
  /**
   * @default []
   */
  tags?: string[];
}
export interface PathsConfig {
  include?: string[];
  exclude?: string[];
}
export interface MatchRuleTestConfig {
  match: string;
  expect?: string;
}
export interface NoMatchRuleTestConfig {
  'no-match': string;
}
/**
 * Additional rule tags.
 */
export interface RuleTags {
  [k: string]: string[] | undefined;
}
export interface MetricsConfig {
  /**
   * @default 25
   */
  quality_threshold?: number;
}
export interface GitHubConfig {
  /**
   * @default []
   */
  labels?: string[];
  /**
   * @default ["sourcery-ignore"]
   */
  ignore_labels?: string[];
  /**
   * @default "author"
   */
  request_review?: GitHubConfigRequestReview;
  /**
   * @default "sourcery-dev/{base_branch}"
   */
  sourcery_branch?: string;
}
export interface RequestReview {
  /**
   * @default ""
   */
  origin?: string;
  /**
   * @default ""
   */
  forked?: string;
}
export interface CloneDetectionConfig {
  /**
   * @default 3
   */
  min_lines?: number;
  /**
   * @default 2
   */
  min_duplicates?: number;
  /**
   * @default false
   */
  identical_clones_only?: boolean;
}
export interface ProxyConfig {
  url?: string;
  ssl_certs_file?: string;
  /**
   * @default false
   */
  no_ssl_verify?: boolean;
}
