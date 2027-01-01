/* eslint-disable */

export type FilePatternList = string[];
export type ComponentList = {
  name?: string;
  include?: FilePatternList;
  exclude?: FilePatternList;
}[];
export type LanguageList = [Language, ...Language[]];
export type Language =
  | {
      name?: LanguageName;
      production?: Component;
      test?: Component;
      generated?: Component;
      supplementary?: Component;
    }
  | LanguageName;
export type LanguageName = string;
export type Component = null | {
  include?: FilePatternList;
  exclude?: FilePatternList;
  override?: boolean;
};
export type Model = string | number;
export type DependencyCheckerSource = 'all' | 'sbom';
export type SystemElementList = SystemElement[];
export type DependencyList = Dependency[];
export type ArchitectureGroupList = ArchitectureGroup[];
export type ArchitectureComponentRole = (
  | {
      include: unknown;
    }
  | {
      exclude: unknown;
    }
) & {
  role: string;
  include?: FilePatternList;
  exclude?: FilePatternList;
};
export type ArchitectureComponentRoleList = ArchitectureComponentRole[];
export type Yyyymmdd = string | number;
export type Interval = 'week' | 'month';
export type Branches = string;
export type ArchitecturePatterns = ArchitecturePattern[];
export type AnalyzerList = string[];

/**
 * Analysis scope configuration file used by Sigrid (sigrid-says.com)
 */
export interface SigridScopeConfigurationFile {
  /**
   * When true, excludes files and directories from the analysis scope based on common conventions.
   */
  default_excludes?: boolean;
  /**
   * List of file and directory patterns to manually exclude from the analysis.
   */
  exclude?: FilePatternList;
  /**
   * Directory depth that will be used to define components.
   */
  component_depth?: number;
  component_base_dirs?: FilePatternList;
  components?: ComponentList;
  /**
   * Enable experimental analysis features.
   */
  experimental?: boolean;
  /**
   * A list of technologies that should be included as part of the analysis.
   */
  languages?: LanguageList;
  /**
   * SIG Maintainability Model that should be used for the analysis, defaults to latest.
   */
  model?: Model;
  dependencychecker?: {
    /**
     * When this *or* the 'blocklist' option is provided, OSH analysis is performed for every upload.
     */
    enabled?: boolean;
    /**
     * List of patterns for library names that should not be sent to external services.
     */
    blocklist?: string[];
    /**
     * Deprecated, use 'blocklist' instead.
     */
    blacklist?: string[];
    /**
     * When true, transitive dependencies are also checked and included in the results.
     */
    transitive?: boolean;
    /**
     * List of paths and/or dependencies that should be ignored for Open Source Health.
     */
    exclude?: (
      | string
      | {
          /**
           * Excludes all dependencies in paths matching the specified regular expression.
           */
          path: string;
          [k: string]: unknown | undefined;
        }
      | {
          /**
           * Excludes all vulnerabilities matching the specified identifier (e.g. 'CVE-123').
           */
          vulnerability: string;
          [k: string]: unknown | undefined;
        }
      | {
          /**
           * Excludes license risks in dependencies matching the specified regular expression.
           */
          license: string;
          [k: string]: unknown | undefined;
        }
      | {
          /**
           * Excludes freshness risks in dependencies matching the specified regular expression.
           */
          freshness: string;
          [k: string]: unknown | undefined;
        }
      | {
          /**
           * Excludes management risks in dependencies matching the specified regular expression.
           */
          management: string;
          [k: string]: unknown | undefined;
        }
      | {
          /**
           * Excludes activity risks in dependencies matching the specified regular expression.
           */
          activity: string;
          [k: string]: unknown | undefined;
        }
    )[];
    /**
     * SIG Open Source Health model version that should be used for the analysis, defaults to latest.
     */
    model?: Model;
    /**
     * List of additional technologies to analyze, which are not enabled by default.
     */
    override_enabled_technologies?: string[];
    /**
     * List of technologies for which the analysis should be disabled.
     */
    override_disabled_technologies?: string[];
    source?: DependencyCheckerSource;
  };
  architecture?: {
    /**
     * When true, architecture analysis will be triggered for each incoming upload.
     */
    enabled?: boolean;
    /**
     * SIG Architecture Quality Model that should be used for the analysis, defaults to latest.
     */
    model?: Model;
    /**
     * List of exclude patterns that applies only to Architecture Quality, not globally.
     */
    exclude?: FilePatternList;
    /**
     * Deprecated. This option is obsolete.
     */
    custom_components?: boolean;
    /**
     * Automatic componentization based on @sigrid:component annotations in source files.
     */
    file_annotation_components?: boolean;
    /**
     * List of directory names that should be flattened and not considered as components during the analysis.
     */
    flatten_directories?: FilePatternList;
    /**
     * List of system elements that are manually defined and added to the architecture graph.
     */
    add_system_elements?: SystemElementList;
    /**
     * List of system elements to manually remove from the architecture graph.
     */
    remove_system_elements?: SystemElementList;
    /**
     * List of manually added dependencies on top of the ones detected automatically by the analysis.
     */
    add_dependencies?: DependencyList;
    /**
     * List of dependencies that manually overrides the analysis and removes them from the results.
     */
    remove_dependencies?: DependencyList;
    /**
     * List of dependencies considered undesirable, and should therefore be highlighted in the visualization.
     */
    undesirable_dependencies?: DependencyList;
    /**
     * Map of system elements for which to manually override the name.
     */
    rename?: {
      [k: string]: string | undefined;
    };
    /**
     * Default is false. When true, skips automated data store detection and assumes one monolithic data store.
     */
    merge_data_stores?: boolean;
    /**
     * Annotate all top-level components matching the pattern, in order to divide them into logical groups.
     */
    grouping?: ArchitectureGroupList;
    /**
     * Attaches role labels to all matching components, describing their role in the architecture.
     */
    component_roles?: ArchitectureComponentRoleList;
    /**
     * Deprecated. This option is obsolete.
     */
    history_enabled?: boolean;
    /**
     * Deprecated. This option is obsolete.
     */
    history?: boolean | string;
    /**
     * Period to use for repository history analysis, default is last 12 months.
     */
    history_period_months?: number;
    /**
     * Repository history start date in the format 'yyyy-mm-dd', default is last year.
     */
    history_start?: Yyyymmdd;
    /**
     * Repository history end date in the format 'yyyy-mm-dd', default is current date.
     */
    history_end?: Yyyymmdd;
    /**
     * Either 'week' (default) or ‘month’.
     */
    history_interval?: Interval;
    /**
     * Filters commits with an abnormally large amount of churn from the history analysis.
     */
    history_filter_outliers?: boolean;
    /**
     * Deprecated. This option is obsolete.
     */
    branch?: Branches;
    /**
     * Set to false to disable duplication detection, improves performance for huge systems.
     */
    duplication?: boolean;
    /**
     * Set to false to disable co-evolution detection, improves performance for huge systems.
     */
    co_evolution?: boolean;
    /**
     * List of metrics that should be removed from the analysis and set to N/A.
     */
    disabled_metrics?: string[];
    /**
     * Adds additional custom patterns to the architecture knowledge base used for the analysis.
     */
    custom_patterns?: ArchitecturePatterns;
  };
  thirdpartyfindings?: {
    /**
     * When true, third party findings analysis will be triggered for each incoming upload.
     */
    enabled?: boolean;
    /**
     * List of third-party analyzers that should not be ran.
     */
    disabled_analyzers?: AnalyzerList;
    /**
     * List of rule IDs that should not be reported by Sigrid.
     */
    disabled_rules?: string[];
    /**
     * List of third-party analyzer names that should be ran even though they are disabled by default.
     */
    enabled_analyzers?: AnalyzerList;
    /**
     * List of rule IDs that should be reported by Sigrid, even though they are disabled by default.
     */
    enabled_rules?: string[];
    /**
     * List of file/directory patterns to explicitly include beyond the files normally in scope.
     */
    include?: FilePatternList;
    /**
     * List of file/directory patterns that should be excluded from the third party findings analysis.
     */
    exclude?: FilePatternList;
  };
  checkmarx?: never;
  [k: string]: unknown | undefined;
}
export interface SystemElement {
  name: string;
  type?: string;
  [k: string]: unknown | undefined;
}
export interface Dependency {
  source: string;
  target: string;
  type?: string;
  count?: number;
  bidirectional?: boolean;
}
export interface ArchitectureGroup {
  name: string;
  annotation?: string;
  include: FilePatternList;
  exclude?: FilePatternList;
}
export interface ArchitecturePattern {
  description: string;
  [k: string]: unknown | undefined;
}
