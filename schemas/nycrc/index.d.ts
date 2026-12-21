/* eslint-disable */

export type StringOrStringArray = string | string[];
/**
 * @minItems 2
 * @maxItems 2
 */
export type WatermarkRange = [number, number];

export interface HttpsJsonSchemastoreOrgNycrcJson {
  $schema?: string;
  /**
   * Name of configuration preset(s) to extend from.
   */
  extends?: string | string[];
  /**
   * Whether or not to instrument all files (not just the ones touched by your test suite).
   */
  all?: boolean;
  /**
   * Minimum percentage of branches that must be covered.
   */
  branches?: number;
  /**
   * Cache instrumentation results for improved performance.
   */
  cache?: boolean;
  /**
   * Explicitly set location for instrumentation cache.
   */
  'cache-dir'?: string;
  /**
   * Check whether coverage is within thresholds, fail if not
   */
  'check-coverage'?: boolean;
  /**
   * Clean the .nyc_output folder before executing tests.
   */
  clean?: boolean;
  /**
   * Working directory used when resolving paths.
   */
  cwd?: string;
  /**
   * Glob pattern or list of patterns to exclude from coverage.
   */
  exclude?: StringOrStringArray;
  /**
   * Perform exclude logic after source-map remapping.
   */
  'exclude-after-remap'?: boolean;
  /**
   * Whether or not to exclude all node_modules folders by default.
   */
  'exclude-node-modules'?: boolean;
  /**
   * Extension or list of extensions that nyc should handle in addition to .js.
   */
  extension?: StringOrStringArray;
  /**
   * Minimum percentage of functions that must be covered.
   */
  functions?: number;
  /**
   * Glob pattern or list of patterns to include for coverage.
   */
  include?: StringOrStringArray;
  /**
   * Whether nyc should handle code instrumentation.
   */
  instrument?: boolean;
  /**
   * Minimum percentage of lines that must be covered.
   */
  lines?: number;
  /**
   * Check coverage thresholds per file.
   */
  'per-file'?: boolean;
  /**
   * Whether source maps should be produced during instrumentation.
   */
  'produce-source-map'?: boolean;
  /**
   * Where to put the coverage report files.
   */
  'report-dir'?: string;
  /**
   * The names of custom reporter to show coverage results.
   */
  reporter?: string | string[];
  /**
   * Module or list of modules that nyc should require in its subprocess.
   */
  require?: StringOrStringArray;
  /**
   * Display the tree of spawned processes.
   */
  'show-process-tree'?: boolean;
  /**
   * Do not output a report after tests finish running.
   */
  silent?: boolean;
  /**
   * Do not show empty files (no lines of code) in report.
   */
  'skip-empty'?: boolean;
  /**
   * Don't show files with 100% statement, branch, and function coverage
   */
  'skip-full'?: boolean;
  /**
   * Whether nyc should detect and handle source maps.
   */
  'source-map'?: boolean;
  /**
   * Minimum percentage of statements that must be covered.
   */
  statements?: number;
  /**
   * Directory to output raw coverage information to.
   */
  'temp-dir'?: string;
  /**
   * Low and high coverage watermark thresholds.
   */
  watermarks?: {
    branches?: WatermarkRange;
    functions?: WatermarkRange;
    lines?: WatermarkRange;
    statements?: WatermarkRange;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
