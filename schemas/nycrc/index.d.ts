/* eslint-disable */

export type StringOrStringArray = string | string[];
export type WatermarkRange = [number, number];

export interface Nycrc {
  $schema?: string;
  /**
   * Name of configuration preset(s) to extend from.
   */
  extends?: string | string[];
  /**
   * Whether or not to instrument all files (not just the ones touched by your test suite).
   *
   * @default false
   */
  all?: boolean;
  /**
   * Minimum percentage of branches that must be covered.
   *
   * @default 0
   */
  branches?: number;
  /**
   * Cache instrumentation results for improved performance.
   *
   * @default true
   */
  cache?: boolean;
  /**
   * Explicitly set location for instrumentation cache.
   */
  'cache-dir'?: string;
  /**
   * Check whether coverage is within thresholds, fail if not
   *
   * @default false
   */
  'check-coverage'?: boolean;
  /**
   * Clean the .nyc_output folder before executing tests.
   *
   * @default true
   */
  clean?: boolean;
  /**
   * Whether the instrumented code should be compacted.
   *
   * @default true
   */
  compact?: boolean;
  /**
   * Whether `nyc instrument` should copy all files from input to output, and not only the instrumented files.
   *
   * @default false
   */
  'complete-copy'?: boolean;
  /**
   * Working directory used when resolving paths.
   */
  cwd?: string;
  /**
   * Whether `nyc instrument` should delete the output folder before instrumenting files.
   *
   * @default false
   */
  delete?: boolean;
  /**
   * Whether to create the instrumenter at startup instead of when the first file is instrumented.
   *
   * @default false
   */
  eager?: boolean;
  /**
   * Whether files should be treated as ES modules.
   *
   * @default true
   */
  'es-modules'?: boolean;
  /**
   * Glob pattern or list of patterns to exclude from coverage.
   *
   * @default ["coverage/**"]
   */
  exclude?: StringOrStringArray;
  /**
   * Perform exclude logic after source-map remapping.
   *
   * @default true
   */
  'exclude-after-remap'?: boolean;
  /**
   * Whether or not to exclude all node_modules folders by default.
   *
   * @default true
   */
  'exclude-node-modules'?: boolean;
  /**
   * Whether `nyc instrument` should exit when a file can't be instrumented.
   *
   * @default false
   */
  'exit-on-error'?: boolean;
  /**
   * Extension or list of extensions that nyc should handle in addition to .js.
   *
   * @default [".js",".cjs",".mjs",".ts",".tsx",".jsx"]
   */
  extension?: StringOrStringArray;
  /**
   * Minimum percentage of functions that must be covered.
   *
   * @default 0
   */
  functions?: number;
  /**
   * Whether nyc should wrap `require`.
   *
   * @default true
   */
  'hook-require'?: boolean;
  /**
   * Whether nyc should wrap `vm.runInContext`.
   *
   * @default false
   */
  'hook-run-in-context'?: boolean;
  /**
   * Whether nyc should wrap `vm.runInThisContext`.
   *
   * @default false
   */
  'hook-run-in-this-context'?: boolean;
  /**
   * Name or list of names of class methods to ignore for coverage.
   * https://github.com/istanbuljs/nyc#ignoring-methods
   *
   * @default []
   */
  'ignore-class-method'?: StringOrStringArray;
  /**
   * Whether `nyc instrument` should instrument the files in place.
   *
   * @default false
   */
  'in-place'?: boolean;
  /**
   * Glob pattern or list of patterns to include for coverage.
   *
   * @default ["**"]
   */
  include?: StringOrStringArray;
  /**
   * Whether nyc should handle code instrumentation.
   *
   * @default true
   */
  instrument?: boolean;
  /**
   * Minimum percentage of lines that must be covered.
   *
   * @default 90
   */
  lines?: number;
  /**
   * List of Babel parser plugins to use when parsing the source. Setting this replaces the default list.
   */
  'parser-plugins'?: string[];
  /**
   * Check coverage thresholds per file.
   *
   * @default false
   */
  'per-file'?: boolean;
  /**
   * Whether comments should be preserved in the instrumented code.
   *
   * @default true
   */
  'preserve-comments'?: boolean;
  /**
   * Whether source maps should be produced during instrumentation.
   *
   * @default true
   */
  'produce-source-map'?: boolean;
  /**
   * Where to put the coverage report files.
   *
   * @default "./coverage"
   */
  'report-dir'?: string;
  /**
   * The names of custom reporter to show coverage results.
   *
   * @default ["text"]
   */
  reporter?: string | string[];
  /**
   * Module or list of modules that nyc should require in its subprocess.
   *
   * @default []
   */
  require?: StringOrStringArray;
  /**
   * Display the tree of spawned processes.
   *
   * @default false
   */
  'show-process-tree'?: boolean;
  /**
   * Do not output a report after tests finish running.
   *
   * @default false
   */
  silent?: boolean;
  /**
   * Do not show empty files (no lines of code) in report.
   *
   * @default false
   */
  'skip-empty'?: boolean;
  /**
   * Don't show files with 100% statement, branch, and function coverage
   *
   * @default false
   */
  'skip-full'?: boolean;
  /**
   * Whether nyc should detect and handle source maps.
   *
   * @default true
   */
  'source-map'?: boolean;
  /**
   * Minimum percentage of statements that must be covered.
   *
   * @default 0
   */
  statements?: number;
  /**
   * Directory to output raw coverage information to.
   *
   * @default "./.nyc_output"
   */
  'temp-dir'?: string;
  /**
   * Whether to use spawn-wrap instead of setting `NODE_OPTIONS` to instrument subprocesses.
   *
   * @default false
   */
  'use-spawn-wrap'?: boolean;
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
