/* eslint-disable */

export type SchemaForJasmineJSONConfigFile = RootItems & {
  env?: EnvItems;
  [k: string]: unknown | undefined;
} & EnvItems;

export interface RootItems {
  /**
   * Directory for spec and helper patterns, relative to the project root. When omitted, patterns are resolved from the project root.
   *
   * @default ""
   */
  spec_dir?: string;
  /**
   * Array of filepaths (and globs) relative to spec_dir to include and exclude.
   *
   * @default []
   */
  spec_files?: string[];
  /**
   * Modules to load before helper and spec files.
   */
  requires?: string[];
  /**
   * Array of filepaths (and globs) relative to spec_dir to include before jasmine specs
   *
   * @default []
   */
  helpers?: string[];
  /**
   * Module that exports a function used to load config, source and spec files.
   */
  loader?: string;
  /**
   * Options for the default console reporter.
   */
  defaultReporter?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Whether the default reporter should list specs that are marked not applicable instead of only summarizing them.
   *
   * @default false
   */
  listNotApplicableSpecs?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Configuration of the Jasmine environment
 */
export interface EnvItems {
  /**
   * Clean closures when a suite is done running (done by clearing the stored function reference). This prevents memory leaks, but you won't be able to run jasmine multiple times.
   *
   * @default true
   */
  autoCleanClosures?: boolean;
  /**
   * Whether to allow a promise rejection that is handled late, as long as it is handled before the spec finishes. Off by default because it slows down execution.
   *
   * @default false
   */
  detectLateRejectionHandling?: boolean;
  /**
   * The number of extra stack frames inserted by a wrapper around describe(). Jasmine uses this to determine the filename of a suite.
   *
   * @default 0
   */
  extraDescribeStackFrames?: number;
  /**
   * The number of extra stack frames inserted by a wrapper around it(). Jasmine uses this to determine the filename of a spec.
   *
   * @default 0
   */
  extraItStackFrames?: number;
  /**
   * Whether to fail the spec if it ran no expectations. By default a spec that ran no expectations is reported as passed. Setting this to true will report such spec as a failure.
   *
   * @default false
   */
  failSpecWithNoExpectations?: boolean;
  /**
   * Whether to forbid duplicate spec or suite names in the same parent suite.
   *
   * @default true
   */
  forbidDuplicateNames?: boolean;
  /**
   * DEPRECATED. Removed in Jasmine 7. Whether or not reporters should hide disabled specs from their output. Only supported by Jasmine's HTMLReporter.
   *
   * @default false
   */
  hideDisabled?: boolean;
  /**
   * Whether to randomize spec execution order.
   *
   * @default true
   */
  random?: boolean;
  /**
   * Seed to use as the basis of randomization. Null causes the seed to be determined randomly at the start of execution.
   *
   * @default null
   */
  seed?: string | number | null;
  /**
   * Whether to stop execution of the suite after the first spec failure.
   *
   * @default false
   */
  stopOnSpecFailure?: boolean;
  /**
   * Whether to cause specs to only have one expectation failure.
   *
   * @default false
   */
  stopSpecOnExpectationFailure?: boolean;
  /**
   * Whether or not to issue warnings for certain deprecated functionality every time it's used. If not set or set to false, deprecation warnings for methods that tend to be called frequently will be issued only once or otherwise throttled to prevent the suite output from being flooded with warnings.
   *
   * @default false
   */
  verboseDeprecations?: boolean;
  [k: string]: unknown | undefined;
}
