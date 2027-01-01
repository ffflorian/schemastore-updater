/* eslint-disable */

/**
 * Configuration for Dart tests
 */
export type DartTestYaml = TestConfiguration & {
  /**
   * The (usually relative) file: URL of another configuration file to load.
   */
  include?: string;
  /**
   * @default ["test"]
   */
  paths?: string[];
  /**
   * Filename pattern that the test runner uses to find test files in directories.
   */
  filename?: string;
  /**
   * Only run tests whose names match the given regular expressions A test's name must match all regular expressions in names in order to be run.
   */
  names?: string[];
  /**
   * This field causes the runner to only run tests whose names contain the given strings. A test's name must contain all strings in order to be run.
   */
  plain_names?: string[];
  /**
   * This field causes the runner to only run tests whose tags match the given boolean selector.
   */
  include_tags?: string;
  /**
   * This field causes the runner to only run tests whose tags match the given boolean selector. This takes precedence over include_tags
   */
  exclude_tags?: string;
  /**
   * The platforms on which tests should be run.
   *
   * @default ["vm"]
   */
  platforms?: string[];
  /**
   * The compilers that tests should be compiled with by default.
   */
  compilers?: string[];
  /**
   * The default number of test suites to run in parallel. This defaults to approximately half the number of processors on the current machine. Setting it to 1 will disable concurrency
   */
  concurrency?: number;
  /**
   * Indicates that the test runner should pause for debugging after each test suite is loaded but before its tests are executed. This disables concurrency and timeouts.
   */
  pause_after_load?: boolean;
  /**
   * Run tests even if they're marked as skipped.
   */
  run_skipped?: boolean;
  /**
   * This field indicates the default reporter to use.
   */
  reporter?: string;
  /**
   * Specifies additional reporters that will write their output to a file rather than stdout
   */
  file_reporters?: {
    [k: string]: string | undefined;
  };
  fold_stack_frames?: FoldStackFrameOptions;
  /**
   * This field specifies the path of the HTML template to be used for tests run in an HTML environment.
   */
  custom_html_template_path?: string;
  presets?: {
    [k: string]: RunnerConfiguration | null | undefined;
  };
  /**
   * Commonly used in a preset, it can be used to enable present inheritance by adding the configuration from another preset.
   */
  add_presets?: string[];
  /**
   * Applies test or runner options when a specific operating system is used
   */
  on_os?: {
    [k: string]: RunnerConfiguration | null | undefined;
  };
  override_platforms?: {
    [k: string]:
      | {
          settings?: SettingsForBrowsersAndNodeJs;
          [k: string]: unknown | undefined;
        }
      | undefined;
  };
  define_platforms?: {
    [k: string]:
      | {
          name?: string;
          extends?: string;
          settings?: SettingsForBrowsersAndNodeJs;
          [k: string]: unknown | undefined;
        }
      | undefined;
  };
  [k: string]: unknown | undefined;
};
export type Timeout = NoTimeout | (ExactTimeout & {}) | (MultiplicativeTimeout & {});
/**
 * Indicates that tests should never time out.
 *
 * Indicates that loading suites should never time out.
 */
export type NoTimeout = 'none';
/**
 * Exact timeout duration for a test.
 *
 * Exact timeout duration for loading a suite.
 */
export type ExactTimeout = string;
/**
 * Timeout is applied as a multiple of the default value (30 seconds)
 */
export type MultiplicativeTimeout = string;
export type Skip = SkipTheTestIfTrue | ReasonForSkippingTheTest;
export type SkipTheTestIfTrue = boolean;
export type ReasonForSkippingTheTest = string;
export type _TestConfigurationInner = TestConfiguration & {
  /**
   * A preset used in a test configuration can contain test configuration.
   */
  presets?: {
    [k: string]: TestConfiguration | null | undefined;
  };
  /**
   * Applies test options when a specific operating system is used
   */
  on_os?: {
    [k: string]: TestConfiguration | null | undefined;
  };
  [k: string]: unknown | undefined;
};
export type FoldStackFrameOptions =
  | {
      except?: string[];
      only?: never;
    }
  | {
      only?: string[];
      except?: never;
    };
export type RunnerConfiguration = TestConfiguration & {
  /**
   * The (usually relative) file: URL of another configuration file to load.
   */
  include?: string;
  /**
   * @default ["test"]
   */
  paths?: string[];
  /**
   * Filename pattern that the test runner uses to find test files in directories.
   */
  filename?: string;
  /**
   * Only run tests whose names match the given regular expressions A test's name must match all regular expressions in names in order to be run.
   */
  names?: string[];
  /**
   * This field causes the runner to only run tests whose names contain the given strings. A test's name must contain all strings in order to be run.
   */
  plain_names?: string[];
  /**
   * This field causes the runner to only run tests whose tags match the given boolean selector.
   */
  include_tags?: string;
  /**
   * This field causes the runner to only run tests whose tags match the given boolean selector. This takes precedence over include_tags
   */
  exclude_tags?: string;
  /**
   * The platforms on which tests should be run.
   *
   * @default ["vm"]
   */
  platforms?: string[];
  /**
   * The compilers that tests should be compiled with by default.
   */
  compilers?: string[];
  /**
   * The default number of test suites to run in parallel. This defaults to approximately half the number of processors on the current machine. Setting it to 1 will disable concurrency
   */
  concurrency?: number;
  /**
   * Indicates that the test runner should pause for debugging after each test suite is loaded but before its tests are executed. This disables concurrency and timeouts.
   */
  pause_after_load?: boolean;
  /**
   * Run tests even if they're marked as skipped.
   */
  run_skipped?: boolean;
  /**
   * This field indicates the default reporter to use.
   */
  reporter?: string;
  /**
   * Specifies additional reporters that will write their output to a file rather than stdout
   */
  file_reporters?: {
    [k: string]: string | undefined;
  };
  fold_stack_frames?: FoldStackFrameOptions;
  /**
   * This field specifies the path of the HTML template to be used for tests run in an HTML environment.
   */
  custom_html_template_path?: string;
  presets?: {
    [k: string]: RunnerConfiguration | null | undefined;
  };
  /**
   * Commonly used in a preset, it can be used to enable present inheritance by adding the configuration from another preset.
   */
  add_presets?: string[];
  /**
   * Applies test or runner options when a specific operating system is used
   */
  on_os?: {
    [k: string]: RunnerConfiguration | null | undefined;
  };
  override_platforms?: {
    [k: string]:
      | {
          settings?: SettingsForBrowsersAndNodeJs;
          [k: string]: unknown | undefined;
        }
      | undefined;
  };
  define_platforms?: {
    [k: string]:
      | {
          name?: string;
          extends?: string;
          settings?: SettingsForBrowsersAndNodeJs;
          [k: string]: unknown | undefined;
        }
      | undefined;
  };
  [k: string]: unknown | undefined;
};
/**
 * The executable to run. Can be a plain basename, an absolute path or a relative path on Windows.
 */
export type Executable = string;

export interface TestConfiguration {
  timeout?: Timeout;
  /**
   * How long compiling and loading a test suite may take.
   */
  suite_load_timeout?: NoTimeout | (ExactTimeout & {});
  /**
   * This field disables all timeouts for all tests. This can be useful when debugging.
   *
   * @default false
   */
  'ignore-timeouts'?: boolean;
  /**
   * Remove internal stack frames
   *
   * This field controls whether or not traces caused by errors are trimmed to remove internal stack frames. This includes frames from the Dart core libraries, the stack_trace package, and the test package itself.
   *
   * @default false
   */
  verbose_trace?: boolean;
  /**
   * Whether stack traces are chained
   *
   * Disabling stack trace chaining will improve performance for heavily async code at the cost of debuggability.
   */
  chain_stack_traces?: boolean;
  /**
   * Convert JS traces to Dart traces
   *
   * Whether or not stack traces caused by errors while running Dart compiled to JS are converted back to Dart style.
   *
   * @default false
   */
  js_trace?: boolean;
  skip?: Skip;
  /**
   * This field controls how many times a test is retried upon failure.
   */
  retry?: number;
  test_on?: string;
  /**
   * This can be used to disable test randomization for certain tests, regardless of the --test-randomize-ordering-seed configuration.
   *
   * @default true
   */
  allow_test_randomization?: boolean;
  /**
   * This can be used to allow multiple tests in the same suite to have the same name.
   *
   * @default false
   */
  allow_duplicate_test_names?: boolean;
  /**
   * The tags that tests may use, and optionally the test configuration to apply to the tests with that tag.
   */
  tags?: {
    [k: string]: _TestConfigurationInner | null | undefined;
  };
  /**
   * Adds additional tags. This is usually used in a tag definition to enable tag inheritance.
   */
  add_tags?: string[];
  on_platform?: {
    [k: string]: _TestConfigurationInner | null | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface SettingsForBrowsersAndNodeJs {
  /**
   * Extra arguments to the executable
   *
   * The arguments are parsed in the same way as the POSIX shell
   */
  arguments?: string;
  executable?:
    | Executable
    | {
        linux?: Executable;
        mac_os?: Executable;
        windows?: Executable;
      };
  /**
   * Run the browser in headless mode
   */
  headless?: boolean;
}
