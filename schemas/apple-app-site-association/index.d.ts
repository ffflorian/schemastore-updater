/* eslint-disable */

/**
 * 10 character TeamID followed by AppID
 */
export type TeamIDAndAppID = string;
/**
 * Array of multiple AppIDs
 */
export type AppIDs = TeamIDAndAppID[];
/**
 * Array of AppIDs
 */
export type AppIDSMatchingDetailsAppIDs = [TeamIDAndAppID, ...TeamIDAndAppID[]];
/**
 * Array of path components to be matched, available in later versions
 */
export type URIComponents = [AppIDComponent, ...AppIDComponent[]];
/**
 * Define Query matching
 */
export type QueryComponent =
  /**
   * Query item names mapped to the pattern each value must match
   */
  | {
      [k: string]: string | undefined;
    }
  | string;

/**
 * Apple Universal Links Config Schema
 */
export interface AppleUniversalLinksConfig {
  webcredentials?: WebcredentialsConfig;
  appclips?: AppClipConfig;
  applinks?: UniversalinkConfigurations;
}
/**
 * Apple Webcredentials Config Schema
 */
export interface WebcredentialsConfig {
  apps?: AppIDs;
  [k: string]: unknown | undefined;
}
/**
 * Apple AppClip Config Schema
 */
export interface AppClipConfig {
  apps?: AppIDs;
  [k: string]: unknown | undefined;
}
/**
 * Universalink Configurations Schema
 */
export interface UniversalinkConfigurations {
  /**
   * Always empty [] for UniversaLink, can be omitted in later versions
   */
  apps?: unknown[];
  defaults?: PatternMatchingDefaults;
  /**
   * AppIDs's Universalink URI Matching Configuration
   */
  details: [AppIDSMatchingDetails, ...AppIDSMatchingDetails[]];
  substitutionVariables?: SubstitutionVariables;
}
/**
 * Default pattern matching settings. Defaults on a details entry override the ones on applinks, and settings on a component override both
 */
export interface PatternMatchingDefaults {
  /**
   * Whether pattern matching is case-sensitive
   *
   * @default true
   */
  caseSensitive?: boolean;
  /**
   * Whether URLs are percent-encoded
   *
   * @default true
   */
  percentEncoded?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Details of specific AppIDs uri matching configuration
 */
export interface AppIDSMatchingDetails {
  appIDs?: AppIDSMatchingDetailsAppIDs;
  appID?: TeamIDAndAppID;
  /**
   * Array of paths to be matched against
   *
   * Items: Path
   *
   * Single unique path to be matched against
   */
  paths?: [string, ...string[]];
  components?: URIComponents;
  defaults?: PatternMatchingDefaults;
}
/**
 * A component for uri matching
 */
export interface AppIDComponent {
  /**
   * Path component
   *
   * Define path matching
   */
  '/'?: string;
  /**
   * Fragment component
   *
   * Define fragment matching
   */
  '#'?: string;
  '?'?: QueryComponent;
  /**
   * Exclusion flag
   *
   * Whether to exclude a specific match
   *
   * @default false
   */
  exclude?: boolean;
  /**
   * Text that the system ignores. Use it to note which URLs the pattern matches
   */
  comment?: string;
  /**
   * Whether pattern matching is case-sensitive
   *
   * @default true
   */
  caseSensitive?: boolean;
  /**
   * Whether URLs are percent-encoded
   *
   * @default true
   */
  percentEncoded?: boolean;
}
/**
 * Custom substitution variables for pattern matching. Each key is a variable name you can use as $(name) in a pattern, and its value lists the strings it stands for
 */
export interface SubstitutionVariables {
  [k: string]: string[] | undefined;
}
