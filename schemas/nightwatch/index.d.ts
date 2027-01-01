/* eslint-disable */

export interface Nightwatch {
  /**
   * Location(s) where custom commands will be loaded from.
   *
   * @default null
   */
  custom_commands_path?: string[] | string | null;
  /**
   * Location(s) where custom assertions will be loaded from.
   *
   * @default null
   */
  custom_assertions_path?: string[] | string | null;
  /**
   * Location(s) where page object files will be loaded from.
   *
   * @default null
   */
  page_objects_path?: string[] | string | null;
  /**
   * List of Nightwatch plugin names that should be used; e.g.: ["@nightwatch/react"]
   *
   * @default []
   */
  plugins?: string[];
  /**
   * Location of an external globals module which will be loaded and made available to the test as a property globals on the main client instance.
   *
   * @default null
   */
  globals_path?: string | null;
  /**
   * Location of the TypeScript config file. If not provided, Nightwatch searches for "nightwatch/tsconfig.json" or "tsconfig.nightwatch.json".
   *
   * @default ""
   */
  tsconfig_path?: string;
  /**
   * An object which will be made available on the main test api, throughout the test execution
   */
  globals?: {
    /**
     * This controls whether to abort the test execution when an assertion failed and skip the rest. It's being used in waitFor commands and expect assertions
     *
     * @default true
     */
    abortOnAssertionFailure?: boolean;
    /**
     * This controls whether to abort the test execution when an element cannot be located; an error is logged in all cases, but this also enables skipping the rest of the testcase; It's being used in element commands such as .click() or .getText()
     *
     * @default false
     */
    abortOnElementLocateError?: boolean;
    /**
     * This will overwrite the default polling interval (currently 500ms) for waitFor commands and expect assertions that use retry
     *
     * @default 500
     */
    waitForConditionPollInterval?: number;
    /**
     * Default timeout value in milliseconds for waitFor commands and implicit waitFor value for expect assertions
     *
     * @default 5000
     */
    waitForConditionTimeout?: number;
    /**
     * This will cause waitFor commands on elements to throw an error if multiple elements are found using the given locate strategy and selector
     *
     * @default false
     */
    throwOnMultipleElementsReturned?: boolean;
    /**
     * The warning if multiple elements are found using the given locate strategy and selector is not shown by default; set this to false to show it
     *
     * @default true
     */
    suppressWarningsOnMultipleElementsReturned?: boolean;
    /**
     * Controls the timeout value for async hooks. Expects the done() callback to be invoked within this time or an error is thrown
     *
     * @default 20000
     */
    asyncHookTimeout?: number;
    /**
     * Controls the timeout value for when running async unit tests. Expects the done() callback to be invoked within this time or an error is thrown
     *
     * @default 2000
     */
    unitTestsTimeout?: number;
    /**
     * Controls the timeout value for when executing the global async reporter. Expects the done() callback to be invoked within this time or an error is thrown
     *
     * @default 20000
     */
    customReporterCallbackTimeout?: number;
    /**
     * Automatically retrying failed assertions - You can tell Nightwatch to automatically retry failed assertions until a given timeout is reached, before the test runner gives up and fails the test.
     *
     * @default 5000
     */
    retryAssertionTimeout?: number;
    /**
     * Use the same browser session to run the individual test suites
     *
     * @default false
     */
    reuseBrowserSession?: boolean;
    reporter?: unknown;
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration settings for the dotenv module - a zero-dependency module that loads environment variables from a .env file into process.env. More details on https://www.npmjs.com/package/dotenv
   */
  dotenv?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Persist the same globals object between runs or have a (deep) copy of it per each test; this can be useful when persisting data between test suites is needed, such as a cookie or session information
   *
   * @default false
   */
  persist_globals?: boolean;
  /**
   * The location where the JUnit XML and HTML report files will be saved. Set this to false if you want to disable reporting
   *
   * @default "tests_output"
   */
  output_folder?: string | false;
  /**
   * Settings for the generated reports
   */
  reporter_options?: {
    /**
     * The location where the JUnit XML and HTML report files will be saved. Set this to false if you want to disable reporting
     *
     * @default "tests_output"
     */
    output_folder?: string | false;
    /**
     * Name of the parent folder to save the HTML report in
     *
     * @default null
     */
    folder_format?: string | null;
    /**
     * File name to use while saving the HTML report
     *
     * @default null
     */
    filename_format?: string | null;
    /**
     * The location where the minimal JSON report is saved. Nightwatch uses it to run failed tests again
     *
     * @default "tests_output/minimal_report.json"
     */
    minimal_report_file_path?: string;
    /**
     * Save the result values of commands in the JSON report
     *
     * @default false
     */
    save_command_result_value?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * A string or array of folders (excluding subfolders) where the tests are located.
   *
   * @default null
   */
  src_folders?: string[] | string | null;
  /**
   * Used when running in parallel to determine if the output should be collected and displayed at the end.
   *
   * @default false
   */
  live_output?: boolean;
  /**
   * Disable the loading of TypeScript test files
   *
   * @default false
   */
  disable_typescript?: boolean;
  /**
   * Used to disable colored output in the terminal.
   *
   * @default false
   */
  disable_colors?: boolean;
  /**
   * Used when running in parallel to specify the delay (in milliseconds) between starting the child processes
   *
   * @default 10
   */
  parallel_process_delay?: number;
  /**
   * An object containing Selenium Server related configuration options
   */
  selenium?: {
    /**
     * @default false
     */
    start_process?: boolean;
    cli_args?:
      | unknown[]
      | {
          [k: string]: unknown | undefined;
        };
    /**
     * @default null
     */
    server_path?: string | null;
    /**
     * @default ""
     */
    log_path?: string | boolean;
    port?: unknown;
    /**
     * @default 500
     */
    check_process_delay?: number;
    /**
     * @default 15
     */
    max_status_poll_tries?: number;
    /**
     * @default 200
     */
    status_poll_interval?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * Whether or not to automatically start the Selenium/WebDriver session. If running unit tests, this should be set tot false.
   *
   * @default true
   */
  start_session?: boolean;
  /**
   * End the session automatically when the test is being terminated, usually after a failed assertion.
   *
   * @default true
   */
  end_session_on_fail?: boolean;
  /**
   * Skip the remaining test cases from the current test suite, when one test case fails.
   */
  skip_testcases_on_fail?: unknown;
  /**
   * Whether or not to run individual test files in parallel.
   *
   * @default false
   */
  test_workers?:
    | boolean
    | {
        enabled?: boolean;
        /**
         * Automatically compute the number of workers based on CPU cores with "auto" or manually specify the number of workers
         */
        workers?: string | number;
        /**
         * Pass node arguments to individual workers (all of the process.execArgv using "auto" or selectively pass node arguments via ["--inspect"])
         */
        node_options?: string[] | string;
        [k: string]: unknown | undefined;
      };
  /**
   * Specifies which test runner to use
   *
   * @default "default"
   */
  test_runner?:
    | string
    | {
        type?: string;
        /**
         * Options for the test runner
         */
        options?: {
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
  /**
   * Run tests in parallel with child processes instead of worker threads
   *
   * @default false
   */
  use_child_process?: boolean;
  /**
   * Defines options used to connect to the WebDriver/Selenium server
   */
  webdriver?: {
    /**
     * @default false
     */
    start_process?: boolean;
    cli_args?:
      | unknown[]
      | {
          [k: string]: unknown | undefined;
        };
    /**
     * @default null
     */
    server_path?: string | null;
    /**
     * The location where the Webdriver server log files will be placed. Set this to false to disable logging
     */
    log_path?: string | boolean;
    /**
     * File name to use for the Webdriver server logs. Defaults to the test suite name
     *
     * @default ""
     */
    log_file_name?: string;
    /**
     * Keep the Webdriver server logs of worker processes when running tests in parallel
     *
     * @default false
     */
    retain_logs_in_parallel_run?: boolean;
    use_legacy_jsonwire?: unknown;
    /**
     * Time to wait (in ms) before starting to check the Webdriver server is up and running
     *
     * @default 100
     */
    check_process_delay?: number;
    /**
     * Maximum number of ping status check attempts before returning a timeout error
     *
     * @default 10
     */
    max_status_poll_tries?: number;
    /**
     * Interval (in ms) to use between status ping checks when checking if the Webdriver server is up and running
     *
     * @default 200
     */
    status_poll_interval?: number;
    /**
     * The entire time (in ms) to wait for the Node.js process to be created and running (default is 2 min), including spawning the child process and checking the status
     *
     * @default 120000
     */
    process_create_timeout?: number;
    host?: unknown;
    port?: unknown;
    ssl?: unknown;
    proxy?: unknown;
    timeout_options?: {
      timeout?: unknown;
      retry_attempts?: unknown;
      [k: string]: unknown | undefined;
    };
    default_path_prefix?: unknown;
    username?: unknown;
    access_key?: unknown;
    /**
     * Enable HTTP Keep-Alive
     */
    keep_alive?:
      | boolean
      | {
          enabled?: boolean;
          /**
           * @default 3000
           */
          keepAliveMsecs?: number;
          [k: string]: unknown | undefined;
        };
    /**
     * Time to wait (in ms) before sending another request after an Internal Server Error (5xx)
     */
    internal_server_error_retry_interval?: number;
    [k: string]: unknown | undefined;
  };
  test_settings?: {
    [k: string]: unknown | undefined;
  };
  /**
   * A url which can be used later in the tests as the main url to load.
   *
   * @default ""
   */
  launch_url?: string;
  /**
   * set to false if you want to show the extended http traffic command logs from the WebDriver server.
   *
   * @default true
   */
  silent?: boolean;
  /**
   * Used to disable terminal output completely.
   *
   * @default true
   */
  output?: boolean;
  /**
   * Set this to false if you'd like to only see the test case name displayed and pass/fail status.
   *
   * @default true
   */
  detailed_output?: boolean;
  /**
   * Set this to true if you'd like to see timestamps next to the logging output
   *
   * @default false
   */
  output_timestamp?: boolean;
  /**
   * Set this to true to disable bounding boxes on terminal output. Useful in some CI environments
   *
   * @default false
   */
  disable_output_boxes?: boolean;
  /**
   * Set this to "iso" to show timestamps as ISO strings
   *
   * @default ""
   */
  timestamp_format?: string;
  /**
   * Set this to true if you'd like to not display errors during the execution of the test (they are shown at the end always).
   *
   * @default false
   */
  disable_error_log?: boolean;
  /**
   * Report API command errors that don't deal with DOM elements (e.g. cookie)
   *
   * @default false
   */
  report_command_errors?: boolean;
  /**
   * Report network errors (e.g. ECONNRESET)
   *
   * @default true
   */
  report_network_errors?: boolean;
  /**
   * How often to retry interactive element commands such as "click" or "setValue" if an error occurred
   *
   * @default 3
   */
  element_command_retries?: number;
  /**
   * Take error and failure screenshots during test execution
   *
   * @default false
   */
  screenshots?:
    | boolean
    | {
        /**
         * @default false
         */
        enabled?: boolean;
        /**
         * The location where the screenshots will be saved
         *
         * @default ""
         */
        path?: string;
        /**
         * Take a screenshot when a command error occurs
         *
         * @default true
         */
        on_error?: boolean;
        /**
         * Take a screenshot when a test fails
         *
         * @default true
         */
        on_failure?: boolean;
        [k: string]: unknown | undefined;
      };
  /**
   * Settings for the DOM history (trace) of the tests
   */
  trace?: {
    /**
     * @default false
     */
    enabled?: boolean;
    /**
     * @default ""
     */
    path?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Used to enable showing the Base64 image data in the (verbose) log when taking screenshots.
   *
   * @default false
   */
  log_screenshot_data?: boolean;
  desiredCapabilities?: {
    browserName?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * An array of folders or file patterns to be skipped (relative to the main source folder).
   *
   * @default null
   */
  exclude?: string[] | null;
  /**
   * Folder or file pattern to be used when loading the tests. Files that don't match this pattern will be ignored.
   *
   * @default null
   */
  filter?: string | null;
  /**
   * Skip a group of tests (a subfolder); can be a list of comma-separated values (no space)
   *
   * @default ""
   */
  skipgroup?: string;
  /**
   * @default true
   */
  sync_test_names?: boolean;
  /**
   * Skip tests by tag name; can be a list of comma-separated values (no space)
   *
   * @default ""
   */
  skiptags?: string;
  /**
   * Tag or list of tags; only tests with one of these tags are run
   */
  tag_filter?: string | string[];
  /**
   * Use xpath as the default locator strategy
   *
   * @default false
   */
  use_xpath?: boolean;
  /**
   * @default false
   */
  parallel_mode?: boolean;
  /**
   * @default ""
   */
  report_prefix?: string;
  /**
   * Run tests in unit testing mode, which means that no session is created automatically
   *
   * @default false
   */
  unit_testing_mode?: boolean;
  /**
   * DEPRECATED. Use unit_testing_mode instead
   *
   * @default false
   */
  unit_tests_mode?: boolean;
  /**
   * The reporter or list of reporters to use
   *
   * @default ["junit","json","minimalJson","html"]
   */
  default_reporter?: string | string[];
  /**
   * Use the response format of Nightwatch v1 for commands in async tests
   *
   * @default false
   */
  backwards_compatibility_mode?: boolean;
  /**
   * Disable the global objects such as browser, element() and expect()
   *
   * @default false
   */
  disable_global_apis?: boolean;
  /**
   * Disable only the global expect()
   *
   * @default false
   */
  disable_global_expect?: boolean;
  /**
   * Abort the test run when the first test failure occurs; the remaining test suites are skipped
   *
   * @default false
   */
  enable_fail_fast?: boolean;
  /**
   * Make all commands return a promise, even in tests that are not async
   *
   * @default false
   */
  always_async_commands?: boolean;
  /**
   * Settings for the anonymous usage metrics
   */
  usage_analytics?: {
    /**
     * @default false
     */
    enabled?: boolean;
    /**
     * @default "./logs/analytics"
     */
    log_path?: string;
    client_id?: string;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
