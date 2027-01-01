/* eslint-disable */

/**
 * A severity, or an array of a severity followed by the options of the rule
 */
export type LintRuleSetting = LintSeverity | [unknown, ...unknown[]];
/**
 * `"off"`, `"warn"`, `"error"`, or the matching number
 */
export type LintSeverity = 'off' | 'warn' | 'error' | 0 | 1 | 2;
/**
 * A global is `"readonly"`, `"writable"`, or `"off"`. As in ESLint, `true` means writable and `false` readonly
 */
export type LintGlobal = 'readonly' | 'writable' | 'off' | boolean;
export type LintFixType = 'directive' | 'problem' | 'suggestion' | 'layout';

/**
 * Bun configuration schema for `bunfig.toml`.
 * https://bun.com/docs/runtime/bunfig
 */
export interface BunConfiguration {
  /**
   * An array or string of scripts/plugins to run before running the file or script
   * https://bun.sh/docs/runtime/bunfig#preload
   */
  preload?: string[] | string;
  /**
   * Configure how Bun handles JSX. You can also set these fields in the `compilerOptions` of your `tsconfig.json`, but they are supported here as well for non-TypeScript projects
   * https://bun.sh/docs/runtime/bunfig#jsx
   * https://www.typescriptlang.org/tsconfig/#jsx
   */
  jsx?: string;
  /**
   * Specify the function that is used to create JSX elements
   * https://www.typescriptlang.org/tsconfig#jsxFactory
   */
  jsxFactory?: string;
  /**
   * Specify the function that is used for JSX fragments
   * https://www.typescriptlang.org/tsconfig#jsxFragment
   */
  jsxFragment?: string;
  /**
   * Specify the module specifier to be used for importing the JSX factory functions
   * https://www.typescriptlang.org/tsconfig#jsxImportSource
   */
  jsxImportSource?: string;
  /**
   * Enable `smol` mode. This reduces memory usage at the cost of performance
   * https://bun.sh/docs/runtime/bunfig#smol
   *
   * @default false
   */
  smol?: boolean;
  /**
   * Set the log level. This can be one of `"debug"`, `"warn"`, or `"error"`
   * https://bun.sh/docs/runtime/bunfig#loglevel
   */
  logLevel?: 'debug' | 'warn' | 'error';
  /**
   * The `define` field allows you to replace certain global identifiers with constant expressions. Bun will replace any usage of the identifier with the expression. The expression should be a JSON string
   * https://bun.sh/docs/runtime/bunfig#define
   */
  define?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Map file extensions to Bun's built-in loaders.
   * https://bun.com/docs/bundler/loaders
   */
  loader?: {
    [k: string]:
      | 'jsx'
      | 'js'
      | 'ts'
      | 'tsx'
      | 'css'
      | 'file'
      | 'json'
      | 'jsonc'
      | 'json5'
      | 'toml'
      | 'yaml'
      | 'xml'
      | 'wasm'
      | 'napi'
      | 'base64'
      | 'dataurl'
      | 'text'
      | 'sqlite'
      | 'sqlite_embedded'
      | 'html'
      | 'md'
      | 'sh'
      | 'mjs'
      | 'cjs'
      | 'cts'
      | 'mts'
      | 'node'
      | 'txt'
      | 'markdown'
      | 'local-css'
      | 'global-css'
      | 'binary'
      | 'empty'
      | 'copy'
      | undefined;
  };
  /**
   * Configure Bun's debugging tools.
   * https://bun.com/docs/runtime/utils#bunopenineditor
   */
  debug?: {
    /**
     * Set the editor that Bun.openInEditor() opens.
     * https://bun.com/docs/runtime/utils#bunopenineditor
     */
    editor?: string;
  };
  /**
   * The `telemetry` field permit to enable/disable the analytics records. Bun records bundle timings (so we can answer with data, "is Bun getting faster?") and feature usage (e.g., "are people actually using macros?"). The request body size is about 60 bytes, so it's not a lot of data. By default the telemetry is enabled.
   * https://bun.sh/docs/runtime/bunfig#telemetry
   *
   * @default true
   */
  telemetry?: boolean;
  /**
   * Configure automatic `.env` file loading. By default, Bun automatically loads `.env` files.
   * https://bun.sh/docs/runtime/bunfig#env
   */
  env?:
    | boolean
    | {
        /**
         * Enable or disable automatic default `.env` file loading.
         * https://bun.sh/docs/runtime/bunfig#env
         */
        file?: boolean;
      };
  /**
   * Configure console output behavior.
   * https://bun.sh/docs/runtime/bunfig#console
   */
  console?: {
    /**
     * Set the default depth for `console.log()` object inspection. Default `2`
     * https://bun.sh/docs/runtime/bunfig#console-depth
     *
     * @default 2
     */
    depth?: number;
  };
  /**
   * Options for `Bun.serve` and `bun run` when serving HTTP.
   * https://bun.com/docs/runtime/bunfig#serve
   */
  serve?: {
    /**
     * The default port for `Bun.serve` to listen on. Default `3000`. Can also be set via the `BUN_PORT` or `PORT` environment variables, or the `--port` flag.
     * https://bun.com/docs/runtime/bunfig#serve-port
     *
     * @default 3000
     */
    port?: number;
    /**
     * Configure how Bun serves and bundles static routes.
     * https://bun.com/docs/bundler/fullstack#plugins
     */
    static?: {
      /**
       * Load plugins to bundle static routes.
       * https://bun.com/docs/bundler/fullstack#plugins
       */
      plugins?: string | string[];
      /**
       * Select how Bun emits sourcemaps for static routes.
       * https://bun.com/docs/bundler/fullstack#sourcemaps
       */
      sourcemap?: boolean | 'none' | 'linked' | 'inline' | 'external';
      /**
       * Select which environment variables Bun inlines into static routes. Use `inline` for all variables, `disable` for none, or a prefix with `*` for matching variables.
       * https://bun.com/docs/bundler/fullstack#inline-environment-variables
       */
      env?: boolean | ('inline' | 'disable' | (string & {}));
      [k: string]: unknown | undefined;
    };
  };
  /**
   * Test runner
   * https://bun.sh/docs/runtime/bunfig#test-runner
   */
  test?: {
    /**
     * The root directory to run tests from. Default `.`
     * https://bun.sh/docs/runtime/bunfig#test-root
     */
    root?: string;
    /**
     * The DOM environment for test files. A file's @vitest-environment comment overrides this setting.
     *
     * @default "node"
     */
    environment?: 'happy-dom' | 'jsdom' | 'node';
    /**
     * Which module provides the test globals. With bun, files importing vitest use vitest globals and other files use bun:test. With vitest, every file uses vitest globals.
     *
     * @default "bun"
     */
    globals?: 'bun' | 'vitest';
    /**
     * Compile components and hooks with Bun's built-in React Compiler. Experimental. `true` compiles every JavaScript and TypeScript file except test files, preload scripts and `node_modules`. A folder, a glob pattern or an array of them compiles only the files in them. A table with `include` and `exclude` compiles the files that `include` matches and `exclude` doesn't. Default `false`. Equivalent to the `--react-compiler` flag
     * https://bun.com/docs/runtime/bunfig#test-reactcompiler
     *
     * @default false
     */
    reactCompiler?:
      | boolean
      | string
      | string[]
      | {
          /**
           * Folders or glob patterns of the files to compile
           */
          include?: string | string[];
          /**
           * Folders or glob patterns of the files not to compile
           */
          exclude?: string | string[];
        };
    /**
     * Same as the top-level `preload` field, but only applies to `bun test`
     * https://bun.sh/docs/runtime/bunfig#test-preload
     */
    preload?: string[] | string;
    /**
     * Exclude files and directories from test discovery using glob patterns. Can be a single string pattern or an array of patterns.
     * https://bun.sh/docs/runtime/bunfig#test-pathignorepatterns
     */
    pathIgnorePatterns?: string | string[];
    /**
     * Same as the top-level `smol` field, but only applies to `bun test`
     * https://bun.sh/docs/runtime/bunfig#test-smol
     *
     * @default false
     */
    smol?: boolean;
    /**
     * Enables coverage reporting. Default `false`. Use `--coverage` to override
     * https://bun.sh/docs/runtime/bunfig#test-coverage
     *
     * @default false
     */
    coverage?: boolean;
    /**
     * Exclude specific files or file patterns from coverage reports using glob patterns. Can be a single string pattern or an array of patterns.
     * https://bun.sh/docs/runtime/bunfig#test-coveragepathignorepatterns
     */
    coveragePathIgnorePatterns?: string | string[];
    /**
     * Set a coverage threshold for all metrics or for individual metrics. A test run fails if coverage does not meet the threshold.
     * https://bun.com/docs/test/configuration#coverage-thresholds
     */
    coverageThreshold?:
      | number
      | {
          /**
           * Set the minimum line coverage.
           * https://bun.com/docs/test/configuration#coverage-thresholds
           */
          lines?: number;
          /**
           * Set the minimum function coverage.
           * https://bun.com/docs/test/configuration#coverage-thresholds
           */
          functions?: number;
          /**
           * Set the minimum statement coverage. Bun accepts this value but does not enforce it.
           * https://bun.com/docs/test/configuration#coverage-thresholds
           */
          statements?: number;
        };
    /**
     * Whether to skip test files when computing coverage statistics. Default false
     * https://bun.sh/docs/runtime/bunfig#test-coverageskiptestfiles
     *
     * @default false
     */
    coverageSkipTestFiles?: boolean;
    /**
     * Whether to report coverage against transpiled output instead of remapping line numbers through sourcemaps back to the original source. Default `false`. Primarily useful for debugging.
     * https://bun.com/docs/runtime/bunfig#test-coverageignoresourcemaps
     *
     * @default false
     */
    coverageIgnoreSourcemaps?: boolean;
    /**
     * Select console or LCOV coverage reports. Use one reporter name or an array of names.
     * https://bun.com/docs/test/code-coverage#coverage-reporters
     *
     * @default ["text"]
     */
    coverageReporter?: 'text' | 'lcov' | ('text' | 'lcov')[];
    /**
     * Set path where coverage reports will be saved. Please notice, that it works only for persistent `coverageReporter` like `lcov`
     * https://bun.sh/docs/runtime/bunfig#test-coveragedir
     *
     * @default "coverage"
     */
    coverageDir?: string;
    /**
     * Run tests in random order. Default `false`
     * https://bun.sh/docs/runtime/bunfig#test-randomize
     *
     * @default false
     */
    randomize?: boolean;
    /**
     * Set the random seed for test randomization. This requires `randomize` to be `true`.
     * https://bun.sh/docs/runtime/bunfig#test-seed
     */
    seed?: number;
    /**
     * Re-run each test file a specified number of times. Default `0` (run once).
     * https://bun.sh/docs/runtime/bunfig#test-reruneach
     *
     * @default 0
     */
    rerunEach?: number;
    /**
     * Default retry count for all tests. Failed tests will be retried up to this many times. Default `0` (no retries).
     * https://bun.sh/docs/runtime/bunfig#test-retry
     *
     * @default 0
     */
    retry?: number;
    /**
     * Clear every mock function's calls and results before each test, like `vi.clearAllMocks()`. Default `false`, or `true` for tests that use `test` from `"vitest"`
     * https://bun.com/docs/runtime/bunfig#test-clearmocks
     */
    clearMocks?: boolean;
    /**
     * Call `vi.resetAllMocks()` before each test. Default `false`
     * https://bun.com/docs/runtime/bunfig#test-clearmocks
     *
     * @default false
     */
    mockReset?: boolean;
    /**
     * Call `vi.restoreAllMocks()` before each test. Default `false`
     * https://bun.com/docs/runtime/bunfig#test-clearmocks
     *
     * @default false
     */
    restoreMocks?: boolean;
    /**
     * Call `vi.unstubAllEnvs()` before each test. Default `false`
     * https://bun.com/docs/runtime/bunfig#test-clearmocks
     *
     * @default false
     */
    unstubEnvs?: boolean;
    /**
     * Call `vi.unstubAllGlobals()` before each test. Default `false`
     * https://bun.com/docs/runtime/bunfig#test-clearmocks
     *
     * @default false
     */
    unstubGlobals?: boolean;
    /**
     * Select test files that run tests concurrently. Use one glob or an array of globs.
     * https://bun.com/docs/test/configuration#concurrenttestglob
     */
    concurrentTestGlob?: string | [string, ...string[]];
    /**
     * When enabled, only failed tests are displayed in the output. Default `false`
     * https://bun.sh/docs/runtime/bunfig#test-onlyfailures
     *
     * @default false
     */
    onlyFailures?: boolean;
    /**
     * Configure the test reporter settings.
     * https://bun.sh/docs/runtime/bunfig#test-reporter
     */
    reporter?: {
      /**
       * Enable the dots reporter. Default `false`
       * https://bun.sh/docs/runtime/bunfig#test-reporter-dots
       *
       * @default false
       */
      dots?: boolean;
      /**
       * Enable JUnit XML reporting and set the output file path.
       * https://bun.sh/docs/runtime/bunfig#test-reporter-junit
       */
      junit?: string;
      /**
       * How the JUnit report represents `describe` blocks. `"nested"` gives each block its own `<testsuite>` inside its file's `<testsuite>`. `"flat"` gives each file one `<testsuite>` and prefixes each test's name with the names of its blocks. Equivalent to the `--reporter-junit-suites` flag
       * https://bun.com/docs/runtime/bunfig#test-reporter-junitsuites
       *
       * @default "nested"
       */
      junitSuites?: 'nested' | 'flat';
    };
    /**
     * Set the default timeout in milliseconds for all tests. This can be overridden by individual tests. Default `5000`
     * https://bun.com/docs/test/configuration#default-timeout
     *
     * @default 5000
     */
    timeout?: number;
  };
  /**
   * Configure `bun lint`. Every flag that makes sense as a default is also a key, in camelCase. The command line wins over `bunfig.toml`
   * https://bun.com/docs/runtime/bunfig#linter
   */
  lint?: {
    rules?: Rules;
    /**
     * Load ESLint plugins: paths, relative to `bunfig.toml`, or package names. An entry can also be a table with a `specifier` and the `name` to use as the prefix of its rules, as in oxlint's `jsPlugins`
     * https://bun.com/docs/runtime/bunfig#lint-plugins
     */
    plugins?: (
      | string
      | {
          /**
           * A path, or the name of a package
           */
          specifier: string;
          /**
           * The prefix for the plugin's rules, if it differs from the plugin's own name
           */
          name?: string;
        }
    )[];
    /**
     * Set a whole category of rules at once. `[lint.rules]` wins over a category
     * https://bun.com/docs/runtime/bunfig#lint-categories
     */
    categories?: {
      /**
       * Code that is wrong or useless
       */
      correctness?: LintSeverity;
      /**
       * Code that is probably wrong or useless
       */
      suspicious?: LintSeverity;
      /**
       * Strict checks, with some false positives
       */
      pedantic?: LintSeverity;
      /**
       * Code that could run faster
       */
      perf?: LintSeverity;
      /**
       * Code that could be more idiomatic
       */
      style?: LintSeverity;
      /**
       * Language features and patterns you want to ban
       */
      restriction?: LintSeverity;
      /**
       * New rules that are still changing
       */
      nursery?: LintSeverity;
      /**
       * Every category at once
       */
      all?: LintSeverity;
    };
    /**
     * Use different rules for some files. Later overrides win over earlier ones, and all of them win over `[lint.rules]`
     * https://bun.com/docs/runtime/bunfig#lint-overrides
     */
    overrides?: {
      /**
       * Globs of the files that the override applies to, relative to `bunfig.toml`. A glob without a slash matches the file name in any directory
       */
      files: string | string[];
      /**
       * Globs of the files that the override skips
       */
      excludeFiles?: string | string[];
      rules?: Rules;
      globals?: Globals;
      settings?: Settings;
    }[];
    globals?: Globals;
    settings?: Settings;
    /**
     * Skip the files that match. Each pattern is a line of a `.gitignore` next to `bunfig.toml`. `bun lint` already skips `node_modules` and everything in `.gitignore`. Equivalent to the `--ignore-pattern` flag
     * https://bun.com/docs/runtime/bunfig#lint-ignorepatterns
     */
    ignorePatterns?: string | string[];
    /**
     * Turn on typescript-eslint's recommended type-aware rules, such as `@typescript-eslint/no-floating-promises`. `false` skips every type-aware rule. Equivalent to the `--type-aware` and `--no-type-aware` flags
     * https://bun.com/docs/runtime/bunfig#lint-typeaware
     *
     * @default false
     */
    typeAware?: boolean;
    /**
     * Also report type errors, like `bun check`. Equivalent to the `--type-check` flag
     * https://bun.com/docs/runtime/bunfig#lint-typecheck
     *
     * @default false
     */
    typeCheck?: boolean;
    /**
     * Use this tsconfig.json instead of the nearest one. Equivalent to the `--tsconfig` flag
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    tsconfig?: string;
    /**
     * The same as `tsconfig`. Equivalent to the `--project` flag
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    project?: string;
    /**
     * Also treat what the project's types declare as globals. Equivalent to the `--infer-globals` and `--no-infer-globals` flags
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    inferGlobals?: boolean;
    /**
     * Exit with code `1` if there are more warnings than this. By default, warnings never fail a run. Equivalent to the `--max-warnings` flag
     * https://bun.com/docs/runtime/bunfig#lint-maxwarnings
     */
    maxWarnings?: number;
    /**
     * Exit with code `1` if there are warnings. Equivalent to the `--deny-warnings` flag
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    denyWarnings?: boolean;
    /**
     * Report errors only. Equivalent to the `--quiet` flag
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    quiet?: boolean;
    /**
     * Print every note. Equivalent to the `--verbose` flag
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    verbose?: boolean;
    /**
     * Print no problems. Equivalent to the `--silent` flag
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    silent?: boolean;
    /**
     * The format of the report. Equivalent to the `-f` and `--format` flags
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    format?: string;
    /**
     * Show every problem. Equivalent to the `--all` flag
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    all?: boolean;
    /**
     * Number of threads. Default: one per CPU core. Equivalent to the `--threads` flag
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    threads?: number;
    /**
     * Set to `false` to ignore config comments in files. Equivalent to the `--no-inline-config` flag
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    inlineConfig?: boolean;
    /**
     * Report `eslint-disable` comments that disable nothing: `true`, or the severity to report them with. Equivalent to the `--report-unused-disable-directives` and `--report-unused-disable-directives-severity` flags
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    reportUnusedDisableDirectives?: boolean | LintSeverity;
    /**
     * Report config comments that change nothing, with this severity. Equivalent to the `--report-unused-inline-configs` flag
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    reportUnusedInlineConfigs?: LintSeverity;
    /**
     * Only apply fixes from rules of these types. Equivalent to the `--fix-type` flag
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    fixType?: LintFixType | LintFixType[];
    /**
     * Use this config file instead of looking for one. Equivalent to the `-c` and `--config` flags
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    config?: string;
    /**
     * Set to `false` to not look for a config file. Equivalent to the `--no-config-lookup` flag
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    configLookup?: boolean;
    /**
     * Use the `eslint` or the `oxlint` config in a project that has both. Equivalent to the `--flavor` flag
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    flavor?: 'eslint' | 'oxlint';
    /**
     * Use the config file in the working directory for every file. Equivalent to the `--disable-nested-config` flag
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    disableNestedConfig?: boolean;
    /**
     * Warn instead of failing when the config has a rule or file that is not supported. Equivalent to the `--allow-unsupported` flag
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    allowUnsupported?: boolean;
    /**
     * Of the ESLint plugins a config loads, run only these natively. `true` (the default) runs all of them natively, `false` none. Equivalent to the `--native-plugin-rules` and `--no-native-plugin-rules` flags
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    nativePluginRules?: boolean | string[];
    /**
     * Set parser options. Equivalent to the `--parser-options` flag
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    parserOptions?: {
      [k: string]: unknown | undefined;
    };
    /**
     * Also lint files with these extensions. Equivalent to the `--ext` flag
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    ext?: string | string[];
    /**
     * Set to `false` to not skip ignored files. Equivalent to the `--no-ignore` flag
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    ignore?: boolean;
    /**
     * Read ignore patterns from this file instead of `.eslintignore`. Equivalent to the `--ignore-path` flag
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    ignorePath?: string;
    /**
     * Set to `false` to not warn about ignored files passed on the command line. Equivalent to the `--no-warn-ignored` flag
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    warnIgnored?: boolean;
    /**
     * Set to `false` to not fail when an argument matches no file. Equivalent to the `--no-error-on-unmatched-pattern` flag
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    errorOnUnmatchedPattern?: boolean;
    /**
     * Exit with 0 when there are no arguments, instead of linting `.`. Equivalent to the `--pass-on-no-patterns` flag
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    passOnNoPatterns?: boolean;
    /**
     * Exit with 2 if a file cannot be parsed. Equivalent to the `--exit-on-fatal-error` flag
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    exitOnFatalError?: boolean;
    /**
     * Use this file instead of `eslint-suppressions.json`. Equivalent to the `--suppressions-location` flag
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    suppressionsLocation?: string;
    /**
     * Do not fail when the suppressions file has errors that no longer occur. Equivalent to the `--pass-on-unpruned-suppressions` flag
     * https://bun.com/docs/runtime/bunfig#all-keys
     */
    passOnUnprunedSuppressions?: boolean;
  };
  /**
   * Configure `bun fmt`. Any flag that makes sense as a default has a key: its name in camelCase. The command line wins over `bunfig.toml`
   * https://bun.com/docs/runtime/bunfig#formatter
   */
  fmt?: {
    /**
     * Wrap lines at this column. Default `80`
     * https://bun.com/docs/runtime/bunfig#style-options
     *
     * @default 80
     */
    printWidth?: number;
    /**
     * Spaces per indentation level. Default `2`
     * https://bun.com/docs/runtime/bunfig#style-options
     *
     * @default 2
     */
    tabWidth?: number;
    /**
     * Indent with tabs
     * https://bun.com/docs/runtime/bunfig#style-options
     *
     * @default false
     */
    useTabs?: boolean;
    /**
     * Print semicolons
     * https://bun.com/docs/runtime/bunfig#style-options
     *
     * @default true
     */
    semi?: boolean;
    /**
     * Use single quotes
     * https://bun.com/docs/runtime/bunfig#style-options
     *
     * @default false
     */
    singleQuote?: boolean;
    /**
     * Use single quotes in JSX
     * https://bun.com/docs/runtime/bunfig#style-options
     *
     * @default false
     */
    jsxSingleQuote?: boolean;
    /**
     * Quote object keys
     * https://bun.com/docs/runtime/bunfig#style-options
     *
     * @default "as-needed"
     */
    quoteProps?: 'as-needed' | 'consistent' | 'preserve';
    /**
     * Print trailing commas
     * https://bun.com/docs/runtime/bunfig#style-options
     *
     * @default "all"
     */
    trailingComma?: 'all' | 'es5' | 'none';
    /**
     * Print spaces between brackets in object literals: `{ a }` or `{a}`
     * https://bun.com/docs/runtime/bunfig#style-options
     *
     * @default true
     */
    bracketSpacing?: boolean;
    /**
     * Put the `>` of a multi-line element at the end of the last line
     * https://bun.com/docs/runtime/bunfig#style-options
     *
     * @default false
     */
    bracketSameLine?: boolean;
    /**
     * `(x) => x` or, with `"avoid"`, `x => x`
     * https://bun.com/docs/runtime/bunfig#style-options
     *
     * @default "always"
     */
    arrowParens?: 'always' | 'avoid';
    /**
     * `"collapse"` puts an object on one line whenever it fits
     * https://bun.com/docs/runtime/bunfig#style-options
     *
     * @default "preserve"
     */
    objectWrap?: 'preserve' | 'collapse';
    /**
     * One attribute per line in HTML, Vue, and JSX
     * https://bun.com/docs/runtime/bunfig#style-options
     *
     * @default false
     */
    singleAttributePerLine?: boolean;
    /**
     * Wrap Markdown text
     * https://bun.com/docs/runtime/bunfig#style-options
     *
     * @default "preserve"
     */
    proseWrap?: 'always' | 'never' | 'preserve';
    /**
     * Line endings
     * https://bun.com/docs/runtime/bunfig#style-options
     *
     * @default "lf"
     */
    endOfLine?: 'lf' | 'crlf' | 'cr' | 'auto';
    /**
     * How whitespace in HTML is treated
     * https://bun.com/docs/runtime/bunfig#style-options
     *
     * @default "css"
     */
    htmlWhitespaceSensitivity?: 'css' | 'strict' | 'ignore';
    /**
     * Indent the code in `<script>` and `<style>` of Vue files
     * https://bun.com/docs/runtime/bunfig#style-options
     *
     * @default false
     */
    vueIndentScriptAndStyle?: boolean;
    /**
     * `"off"` leaves embedded code alone, like CSS in a template literal
     * https://bun.com/docs/runtime/bunfig#style-options
     *
     * @default "auto"
     */
    embeddedLanguageFormatting?: 'auto' | 'off';
    /**
     * Prettier's new style for nested ternaries
     * https://bun.com/docs/runtime/bunfig#style-options
     *
     * @default false
     */
    experimentalTernaries?: boolean;
    /**
     * `"start"` puts a binary operator at the start of the next line
     * https://bun.com/docs/runtime/bunfig#style-options
     *
     * @default "end"
     */
    experimentalOperatorPosition?: 'end' | 'start';
    /**
     * Only format files that start with a `@format` or `@prettier` comment. Equivalent to the `--require-pragma` flag
     * https://bun.com/docs/runtime/bunfig#every-other-flag
     */
    requirePragma?: boolean;
    /**
     * Skip files that start with a `@noformat` or `@noprettier` comment. Equivalent to the `--check-ignore-pragma` flag
     * https://bun.com/docs/runtime/bunfig#every-other-flag
     */
    checkIgnorePragma?: boolean;
    /**
     * Put a `@format` comment at the top of formatted files. Equivalent to the `--insert-pragma` flag
     * https://bun.com/docs/runtime/bunfig#every-other-flag
     */
    insertPragma?: boolean;
    /**
     * End files with a newline. Default `true`. Equivalent to the `--no-insert-final-newline` flag
     * https://bun.com/docs/runtime/bunfig#every-other-flag
     *
     * @default true
     */
    insertFinalNewline?: boolean;
    /**
     * Sort, group, and merge imports. Use a table to change the groups. Default `false`
     * https://bun.com/docs/runtime/bunfig#format-sortimports
     *
     * @default false
     */
    sortImports?:
      | boolean
      | {
          /**
           * The order of the groups. A nested array merges several groups into one
           */
          groups?: (string | string[])[];
          /**
           * Your own groups
           *
           * @default []
           */
          customGroups?: unknown[];
          /**
           * The prefixes that count as `internal`
           *
           * @default ["~/","@/","#"]
           */
          internalPattern?: string[];
          /**
           * A blank line between groups
           *
           * @default true
           */
          newlinesBetween?: boolean;
          /**
           * The sort order
           *
           * @default "asc"
           */
          order?: 'asc' | 'desc';
          /**
           * `a` and `A` sort together
           *
           * @default true
           */
          ignoreCase?: boolean;
          /**
           * Also move side-effect imports, like `import "./setup"`
           *
           * @default false
           */
          sortSideEffects?: boolean;
          /**
           * Sort the imports before and after a comment line separately
           *
           * @default false
           */
          partitionByComment?: boolean;
          /**
           * Sort the imports before and after a blank line separately. Needs `newlinesBetween = false`
           *
           * @default false
           */
          partitionByNewline?: boolean;
        };
    /**
     * Sort Tailwind CSS classes with the project's `tailwindcss`, version 3 or 4. Default `false`
     * https://bun.com/docs/runtime/bunfig#format-sorttailwindcss
     *
     * @default false
     */
    sortTailwindcss?:
      | boolean
      | {
          /**
           * Tailwind 4: the CSS file that imports Tailwind
           */
          stylesheet?: string;
          /**
           * Tailwind 3: the path of `tailwind.config.js`
           */
          config?: string;
          /**
           * Sort the strings passed to these functions. Replaces the default list
           *
           * @default ["clsx","cn","cva","cx","classNames","classnames","twMerge","twJoin","tv"]
           */
          functions?: string[];
          /**
           * Sort these attributes too, besides `class` and `className`
           */
          attributes?: string[];
          /**
           * Keep the whitespace between classes
           */
          preserveWhitespace?: boolean;
          /**
           * Keep duplicate classes
           */
          preserveDuplicates?: boolean;
        };
    /**
     * Sort the keys of `package.json`. Default `false`
     * https://bun.com/docs/runtime/bunfig#format-sortpackagejson
     *
     * @default false
     */
    sortPackageJson?:
      | boolean
      | {
          /**
           * Sort `scripts` by name too
           */
          sortScripts?: boolean;
        };
    /**
     * Format JSDoc comments. Default `false`
     * https://bun.com/docs/runtime/bunfig#format-jsdoc
     *
     * @default false
     */
    jsdoc?:
      | boolean
      | {
          /**
           * Start descriptions with a capital letter
           *
           * @default true
           */
          capitalizeDescriptions?: boolean;
          /**
           * End descriptions with a period
           *
           * @default false
           */
          descriptionWithDot?: boolean;
          /**
           * Put `@description` before the description
           *
           * @default false
           */
          descriptionTag?: boolean;
          /**
           * Add the default value of an optional `@param` to its description
           *
           * @default true
           */
          addDefaultToDescription?: boolean;
          /**
           * Put a short comment on one line
           *
           * @default "singleLine"
           */
          commentLineStrategy?: 'singleLine' | 'multiline' | 'keep';
          /**
           * A blank line between different tags
           *
           * @default false
           */
          separateTagGroups?: boolean;
          /**
           * A blank line between `@param` and `@returns`
           *
           * @default false
           */
          separateReturnsFromParam?: boolean;
          /**
           * `{ number }` instead of `{number}`
           *
           * @default false
           */
          bracketSpacing?: boolean;
          /**
           * Turn indented code into a fenced code block
           *
           * @default false
           */
          preferCodeFences?: boolean;
          /**
           * `"balance"` makes wrapped lines about the same length
           *
           * @default "greedy"
           */
          lineWrappingStyle?: 'greedy' | 'balance';
          /**
           * Keep the indentation of an `@example` that doesn't parse
           *
           * @default false
           */
          keepUnparsableExampleIndent?: boolean;
        };
    /**
     * Format Svelte components. `false` leaves `.svelte` files alone, and the Svelte code blocks in Markdown. Default `true`, unless a Prettier or oxfmt config says otherwise
     * https://bun.com/docs/runtime/bunfig#format-svelte
     */
    svelte?:
      | boolean
      | {
          /**
           * The order of `<svelte:options>`, the scripts, the markup, and the styles. `"none"` keeps it
           *
           * @default "options-scripts-markup-styles"
           */
          sortOrder?: string;
          /**
           * Print `a={a}` as `{a}`
           *
           * @default true
           */
          allowShorthand?: boolean;
          /**
           * Indent the code in `<script>` and `<style>`
           *
           * @default true
           */
          indentScriptAndStyle?: boolean;
        };
    /**
     * `bun fmt` already skips `node_modules` and everything in `.gitignore`. Skip the files that match too. Equivalent to the `--ignore-pattern` flag
     * https://bun.com/docs/runtime/bunfig#format-ignorepatterns
     */
    ignorePatterns?: string | string[];
    /**
     * Different options for some files. Later entries win over earlier ones, and a flag wins over all of them
     * https://bun.com/docs/runtime/bunfig#format-overrides
     */
    overrides?: {
      /**
       * Globs of the files that the override applies to, relative to `bunfig.toml`. A glob without a slash matches the file name in any directory
       */
      files: string | string[];
      /**
       * Globs of the files that the override skips
       */
      excludeFiles?: string | string[];
      /**
       * The style options, `sortImports`, `sortTailwindcss`, `sortPackageJson`, `jsdoc`, `svelte`, and `parser`
       */
      options?: {
        /**
         * Wrap lines at this column. Default `80`
         * https://bun.com/docs/runtime/bunfig#style-options
         *
         * @default 80
         */
        printWidth?: number;
        /**
         * Spaces per indentation level. Default `2`
         * https://bun.com/docs/runtime/bunfig#style-options
         *
         * @default 2
         */
        tabWidth?: number;
        /**
         * Indent with tabs
         * https://bun.com/docs/runtime/bunfig#style-options
         *
         * @default false
         */
        useTabs?: boolean;
        /**
         * Print semicolons
         * https://bun.com/docs/runtime/bunfig#style-options
         *
         * @default true
         */
        semi?: boolean;
        /**
         * Use single quotes
         * https://bun.com/docs/runtime/bunfig#style-options
         *
         * @default false
         */
        singleQuote?: boolean;
        /**
         * Use single quotes in JSX
         * https://bun.com/docs/runtime/bunfig#style-options
         *
         * @default false
         */
        jsxSingleQuote?: boolean;
        /**
         * Quote object keys
         * https://bun.com/docs/runtime/bunfig#style-options
         *
         * @default "as-needed"
         */
        quoteProps?: 'as-needed' | 'consistent' | 'preserve';
        /**
         * Print trailing commas
         * https://bun.com/docs/runtime/bunfig#style-options
         *
         * @default "all"
         */
        trailingComma?: 'all' | 'es5' | 'none';
        /**
         * Print spaces between brackets in object literals: `{ a }` or `{a}`
         * https://bun.com/docs/runtime/bunfig#style-options
         *
         * @default true
         */
        bracketSpacing?: boolean;
        /**
         * Put the `>` of a multi-line element at the end of the last line
         * https://bun.com/docs/runtime/bunfig#style-options
         *
         * @default false
         */
        bracketSameLine?: boolean;
        /**
         * `(x) => x` or, with `"avoid"`, `x => x`
         * https://bun.com/docs/runtime/bunfig#style-options
         *
         * @default "always"
         */
        arrowParens?: 'always' | 'avoid';
        /**
         * `"collapse"` puts an object on one line whenever it fits
         * https://bun.com/docs/runtime/bunfig#style-options
         *
         * @default "preserve"
         */
        objectWrap?: 'preserve' | 'collapse';
        /**
         * One attribute per line in HTML, Vue, and JSX
         * https://bun.com/docs/runtime/bunfig#style-options
         *
         * @default false
         */
        singleAttributePerLine?: boolean;
        /**
         * Wrap Markdown text
         * https://bun.com/docs/runtime/bunfig#style-options
         *
         * @default "preserve"
         */
        proseWrap?: 'always' | 'never' | 'preserve';
        /**
         * Line endings
         * https://bun.com/docs/runtime/bunfig#style-options
         *
         * @default "lf"
         */
        endOfLine?: 'lf' | 'crlf' | 'cr' | 'auto';
        /**
         * How whitespace in HTML is treated
         * https://bun.com/docs/runtime/bunfig#style-options
         *
         * @default "css"
         */
        htmlWhitespaceSensitivity?: 'css' | 'strict' | 'ignore';
        /**
         * Indent the code in `<script>` and `<style>` of Vue files
         * https://bun.com/docs/runtime/bunfig#style-options
         *
         * @default false
         */
        vueIndentScriptAndStyle?: boolean;
        /**
         * `"off"` leaves embedded code alone, like CSS in a template literal
         * https://bun.com/docs/runtime/bunfig#style-options
         *
         * @default "auto"
         */
        embeddedLanguageFormatting?: 'auto' | 'off';
        /**
         * Prettier's new style for nested ternaries
         * https://bun.com/docs/runtime/bunfig#style-options
         *
         * @default false
         */
        experimentalTernaries?: boolean;
        /**
         * `"start"` puts a binary operator at the start of the next line
         * https://bun.com/docs/runtime/bunfig#style-options
         *
         * @default "end"
         */
        experimentalOperatorPosition?: 'end' | 'start';
        /**
         * Only format files that start with a `@format` or `@prettier` comment. Equivalent to the `--require-pragma` flag
         * https://bun.com/docs/runtime/bunfig#every-other-flag
         */
        requirePragma?: boolean;
        /**
         * Skip files that start with a `@noformat` or `@noprettier` comment. Equivalent to the `--check-ignore-pragma` flag
         * https://bun.com/docs/runtime/bunfig#every-other-flag
         */
        checkIgnorePragma?: boolean;
        /**
         * Put a `@format` comment at the top of formatted files. Equivalent to the `--insert-pragma` flag
         * https://bun.com/docs/runtime/bunfig#every-other-flag
         */
        insertPragma?: boolean;
        /**
         * End files with a newline. Default `true`. Equivalent to the `--no-insert-final-newline` flag
         * https://bun.com/docs/runtime/bunfig#every-other-flag
         *
         * @default true
         */
        insertFinalNewline?: boolean;
        /**
         * Sort, group, and merge imports. Use a table to change the groups. Default `false`
         * https://bun.com/docs/runtime/bunfig#format-sortimports
         *
         * @default false
         */
        sortImports?:
          | boolean
          | {
              /**
               * The order of the groups. A nested array merges several groups into one
               */
              groups?: (string | string[])[];
              /**
               * Your own groups
               *
               * @default []
               */
              customGroups?: unknown[];
              /**
               * The prefixes that count as `internal`
               *
               * @default ["~/","@/","#"]
               */
              internalPattern?: string[];
              /**
               * A blank line between groups
               *
               * @default true
               */
              newlinesBetween?: boolean;
              /**
               * The sort order
               *
               * @default "asc"
               */
              order?: 'asc' | 'desc';
              /**
               * `a` and `A` sort together
               *
               * @default true
               */
              ignoreCase?: boolean;
              /**
               * Also move side-effect imports, like `import "./setup"`
               *
               * @default false
               */
              sortSideEffects?: boolean;
              /**
               * Sort the imports before and after a comment line separately
               *
               * @default false
               */
              partitionByComment?: boolean;
              /**
               * Sort the imports before and after a blank line separately. Needs `newlinesBetween = false`
               *
               * @default false
               */
              partitionByNewline?: boolean;
            };
        /**
         * Sort Tailwind CSS classes with the project's `tailwindcss`, version 3 or 4. Default `false`
         * https://bun.com/docs/runtime/bunfig#format-sorttailwindcss
         *
         * @default false
         */
        sortTailwindcss?:
          | boolean
          | {
              /**
               * Tailwind 4: the CSS file that imports Tailwind
               */
              stylesheet?: string;
              /**
               * Tailwind 3: the path of `tailwind.config.js`
               */
              config?: string;
              /**
               * Sort the strings passed to these functions. Replaces the default list
               *
               * @default ["clsx","cn","cva","cx","classNames","classnames","twMerge","twJoin","tv"]
               */
              functions?: string[];
              /**
               * Sort these attributes too, besides `class` and `className`
               */
              attributes?: string[];
              /**
               * Keep the whitespace between classes
               */
              preserveWhitespace?: boolean;
              /**
               * Keep duplicate classes
               */
              preserveDuplicates?: boolean;
            };
        /**
         * Sort the keys of `package.json`. Default `false`
         * https://bun.com/docs/runtime/bunfig#format-sortpackagejson
         *
         * @default false
         */
        sortPackageJson?:
          | boolean
          | {
              /**
               * Sort `scripts` by name too
               */
              sortScripts?: boolean;
            };
        /**
         * Format JSDoc comments. Default `false`
         * https://bun.com/docs/runtime/bunfig#format-jsdoc
         *
         * @default false
         */
        jsdoc?:
          | boolean
          | {
              /**
               * Start descriptions with a capital letter
               *
               * @default true
               */
              capitalizeDescriptions?: boolean;
              /**
               * End descriptions with a period
               *
               * @default false
               */
              descriptionWithDot?: boolean;
              /**
               * Put `@description` before the description
               *
               * @default false
               */
              descriptionTag?: boolean;
              /**
               * Add the default value of an optional `@param` to its description
               *
               * @default true
               */
              addDefaultToDescription?: boolean;
              /**
               * Put a short comment on one line
               *
               * @default "singleLine"
               */
              commentLineStrategy?: 'singleLine' | 'multiline' | 'keep';
              /**
               * A blank line between different tags
               *
               * @default false
               */
              separateTagGroups?: boolean;
              /**
               * A blank line between `@param` and `@returns`
               *
               * @default false
               */
              separateReturnsFromParam?: boolean;
              /**
               * `{ number }` instead of `{number}`
               *
               * @default false
               */
              bracketSpacing?: boolean;
              /**
               * Turn indented code into a fenced code block
               *
               * @default false
               */
              preferCodeFences?: boolean;
              /**
               * `"balance"` makes wrapped lines about the same length
               *
               * @default "greedy"
               */
              lineWrappingStyle?: 'greedy' | 'balance';
              /**
               * Keep the indentation of an `@example` that doesn't parse
               *
               * @default false
               */
              keepUnparsableExampleIndent?: boolean;
            };
        /**
         * Format Svelte components. `false` leaves `.svelte` files alone, and the Svelte code blocks in Markdown. Default `true`, unless a Prettier or oxfmt config says otherwise
         * https://bun.com/docs/runtime/bunfig#format-svelte
         */
        svelte?:
          | boolean
          | {
              /**
               * The order of `<svelte:options>`, the scripts, the markup, and the styles. `"none"` keeps it
               *
               * @default "options-scripts-markup-styles"
               */
              sortOrder?: string;
              /**
               * Print `a={a}` as `{a}`
               *
               * @default true
               */
              allowShorthand?: boolean;
              /**
               * Indent the code in `<script>` and `<style>`
               *
               * @default true
               */
              indentScriptAndStyle?: boolean;
            };
        /**
         * Read the files with this Prettier parser
         */
        parser?: string;
      };
    }[];
    /**
     * Use this config file instead of looking for one, or `false` to not look for a config file. Equivalent to the `--config` and `--no-config` flags
     * https://bun.com/docs/runtime/bunfig#every-other-flag
     */
    config?: string | false;
    /**
     * Read `.editorconfig`. Default `true`. Equivalent to the `--no-editorconfig` flag
     * https://bun.com/docs/runtime/bunfig#every-other-flag
     *
     * @default true
     */
    editorconfig?: boolean;
    /**
     * Whether the command line or the config file wins. Equivalent to the `--config-precedence` flag
     * https://bun.com/docs/runtime/bunfig#every-other-flag
     *
     * @default "cli-override"
     */
    configPrecedence?: 'cli-override' | 'file-override' | 'prefer-file';
    /**
     * Use the config file in the working directory for every file. Equivalent to the `--disable-nested-config` flag
     * https://bun.com/docs/runtime/bunfig#every-other-flag
     */
    disableNestedConfig?: boolean;
    /**
     * Without a config file, format like `prettier` or like `oxfmt`. Equivalent to the `--flavor` flag
     * https://bun.com/docs/runtime/bunfig#every-other-flag
     */
    flavor?: 'prettier' | 'oxfmt';
    /**
     * Read ignore patterns from these files. Default: `.gitignore`, `.prettierignore`, `.git/info/exclude`. Equivalent to the `--ignore-path` flag
     * https://bun.com/docs/runtime/bunfig#every-other-flag
     */
    ignorePath?: string | string[];
    /**
     * Format files in `node_modules` too. Equivalent to the `--with-node-modules` flag
     * https://bun.com/docs/runtime/bunfig#every-other-flag
     */
    withNodeModules?: boolean;
    /**
     * Set to `false` to not fail when an argument matches no file. Equivalent to the `--no-error-on-unmatched-pattern` flag
     * https://bun.com/docs/runtime/bunfig#every-other-flag
     *
     * @default true
     */
    errorOnUnmatchedPattern?: boolean;
    /**
     * Ignore files in an unknown language. Equivalent to the `-u` and `--ignore-unknown` flags
     * https://bun.com/docs/runtime/bunfig#every-other-flag
     */
    ignoreUnknown?: boolean;
    /**
     * Warn instead of failing when the language of a file is not supported. Equivalent to the `--allow-unsupported` flag
     * https://bun.com/docs/runtime/bunfig#every-other-flag
     */
    allowUnsupported?: boolean;
    /**
     * Equivalent to the `--log-level` flag
     * https://bun.com/docs/runtime/bunfig#every-other-flag
     *
     * @default "log"
     */
    logLevel?: 'silent' | 'error' | 'warn' | 'log' | 'debug';
    /**
     * Number of threads. Default: one per CPU core. Equivalent to the `--threads` flag
     * https://bun.com/docs/runtime/bunfig#every-other-flag
     */
    threads?: number;
  };
  /**
   * Package management is a complex issue; to support a range of use cases, the behavior of `bun install` can be configured under the `[install]` section
   * https://bun.sh/docs/runtime/bunfig#package-manager
   */
  install?: {
    /**
     * Whether to install optional dependencies. Default `true`
     * https://bun.sh/docs/runtime/bunfig#install-optional
     *
     * @default true
     */
    optional?: boolean;
    /**
     * Whether to install development dependencies. Default `true`
     * https://bun.sh/docs/runtime/bunfig#install-dev
     *
     * @default true
     */
    dev?: boolean;
    /**
     * Whether to install peer dependencies. Default `true`
     * https://bun.sh/docs/runtime/bunfig#install-peer
     *
     * @default true
     */
    peer?: boolean;
    /**
     * Whether bun install will run in "production mode". Default `false`
     *
     * In production mode, `"devDependencies"` are not installed. You can use `--production` in the CLI to override this setting
     * https://bun.sh/docs/runtime/bunfig#install-production
     *
     * @default false
     */
    production?: boolean;
    /**
     * Whether to set an exact version in package.json. Default `false`
     *
     * By default Bun uses caret ranges; if the `latest` version of a package is `2.4.1`, the version range in your `package.json` will be `^2.4.1`. This indicates that any version from `2.4.1` up to (but not including) `3.0.0` is acceptable
     * https://bun.sh/docs/runtime/bunfig#install-exact
     *
     * @default false
     */
    exact?: boolean;
    /**
     * Whether to skip lifecycle scripts during install. Default `false`. Equivalent to the `--ignore-scripts` flag.
     *
     * When `true`, Bun will not run any `preinstall` / `install` / `postinstall` / `prepare` scripts — both for your project and for packages in `trustedDependencies`.
     * https://bun.com/docs/runtime/bunfig#install-ignorescripts
     *
     * @default false
     */
    ignoreScripts?: boolean;
    /**
     * The maximum number of concurrent lifecycle scripts to run at once. Defaults to two times the number of CPU cores. Equivalent to the `--concurrent-scripts` flag.
     * https://bun.com/docs/runtime/bunfig#install-concurrentscripts
     */
    concurrentScripts?: number;
    /**
     * If false, generate a binary `bun.lockb` instead of a text-based `bun.lock` file when running `bun install` and no lockfile is present
     * Default `true` (since Bun v1.2)
     * https://bun.sh/docs/runtime/bunfig#install-savetextlockfile
     *
     * @default true
     */
    saveTextLockfile?: boolean;
    /**
     * Set auto-install behavior. The default `"auto"` installs dependencies when `node_modules` is absent. Bun also accepts a boolean.
     * https://bun.com/docs/runtime/bunfig#install-auto
     *
     * @default "auto"
     */
    auto?: boolean | 'auto' | 'force' | 'disable' | 'fallback';
    /**
     * Configure how Bun resolves package versions against the npm registry when running scripts. Default `"online"`.
     *
     * - `"online"` — Check the registry for stale packages as needed.
     * - `"offline"` — Skip staleness checks and resolve packages from the local cache. Equivalent to `--prefer-offline`.
     * - `"latest"` — Always check npm for the latest matching versions. Equivalent to `--prefer-latest`.
     * https://bun.com/docs/runtime/bunfig#install-prefer
     *
     * @default "online"
     */
    prefer?: 'online' | 'offline' | 'latest';
    /**
     * Use only packages and metadata in the local cache. Fail if an item is missing. Default `false`.
     * https://bun.com/docs/runtime/bunfig#install-offline
     *
     * @default false
     */
    offline?: boolean;
    /**
     * When true, `bun install` will not update `bun.lock`. Default `false`. If `package.json` and the existing `bun.lock` are not in agreement, this will error
     * https://bun.sh/docs/runtime/bunfig#install-frozenlockfile
     *
     * @default false
     */
    frozenLockfile?: boolean;
    /**
     * Whether `bun install` will actually install dependencies. Default `false`. When true, it's equivalent to setting `--dry-run` on all `bun install` commands
     * https://bun.sh/docs/runtime/bunfig#install-dryrun
     *
     * @default false
     */
    dryRun?: boolean;
    /**
     * To configure the directory where Bun puts globally installed packages
     * https://bun.sh/docs/runtime/bunfig#install-globaldir
     *
     * @default "~/.bun/install/global"
     */
    globalDir?: string;
    /**
     * To configure the directory where Bun installs globally installed binaries and CLIs
     * https://bun.sh/docs/runtime/bunfig#install-globalbindir
     *
     * @default "~/.bun/bin"
     */
    globalBinDir?: string;
    /**
     * The default registry is `https://registry.npmjs.org/`. This can be globally configured in `bunfig.toml`
     * https://bun.sh/docs/runtime/bunfig#install-registry
     *
     * @default "https://registry.npmjs.org/"
     */
    registry?:
      | string
      | {
          /**
           * The URL of the registry
           * https://bun.sh/docs/runtime/bunfig#install-registry
           */
          url?: string;
          /**
           * The token to use for authentication
           * https://bun.sh/docs/runtime/bunfig#install-registry
           */
          token?: string;
          /**
           * Set the registry user name.
           * https://bun.com/docs/pm/npmrc#configure-options-for-a-specific-registry
           */
          username?: string;
          /**
           * Set the registry password.
           * https://bun.com/docs/pm/npmrc#configure-options-for-a-specific-registry
           */
          password?: string;
        };
    /**
     * Whether to link workspace packages from the monorepo root to their respective `node_modules` directories. Default `true`
     * https://bun.sh/docs/runtime/bunfig#install-linkworkspacepackages
     *
     * @default true
     */
    linkWorkspacePackages?: boolean;
    /**
     * To configure a registry for a particular scope (e.g. `@myorg/<package>`) use `install.scopes`. You can reference environment variables with `$variable` notation
     * https://bun.sh/docs/runtime/bunfig#install-scopes
     */
    scopes?: {
      /**
       * The default registry is `https://registry.npmjs.org/`. This can be globally configured in `bunfig.toml`
       * https://bun.sh/docs/runtime/bunfig#install-registry
       */
      [k: string]:
        | string
        | {
            /**
             * The URL of the registry
             * https://bun.sh/docs/runtime/bunfig#install-registry
             */
            url?: string;
            /**
             * The token to use for authentication
             * https://bun.sh/docs/runtime/bunfig#install-registry
             */
            token?: string;
            /**
             * Set the registry user name.
             * https://bun.com/docs/pm/npmrc#configure-options-for-a-specific-registry
             */
            username?: string;
            /**
             * Set the registry password.
             * https://bun.com/docs/pm/npmrc#configure-options-for-a-specific-registry
             */
            password?: string;
          }
        | undefined;
    };
    /**
     * Set one CA certificate or an array of certificates.
     * https://bun.com/docs/runtime/bunfig#install-ca-and-install-cafile
     */
    ca?: string | string[];
    /**
     * A path to a CA certificate file. The file can contain multiple certificates.
     * https://bun.sh/docs/runtime/bunfig#install-ca-and-install-cafile
     */
    cafile?: string;
    /**
     * Configure the cache with an object. Bun also accepts a directory string or `false` to disable both caches.
     * https://bun.com/docs/runtime/bunfig#install-cache
     */
    cache?:
      | boolean
      | string
      | {
          /**
           * The directory to use for the cache
           * https://bun.sh/docs/runtime/bunfig#install-cache
           *
           * @default "~/.bun/install/cache"
           */
          dir?: string;
          /**
           * When true, don't load from the global cache.
           *
           * Bun may still write to `node_modules/.cache`
           * https://bun.sh/docs/runtime/bunfig#install-cache
           *
           * @default false
           */
          disable?: boolean;
          /**
           * When true, always resolve the latest versions from the registry
           * https://bun.sh/docs/runtime/bunfig#install-cache
           *
           * @default false
           */
          disableManifest?: boolean;
        };
    /**
     * To configure lockfile behavior, use the `install.lockfile` section
     * https://bun.sh/docs/runtime/bunfig#install-lockfile
     */
    lockfile?: {
      /**
       * Whether to generate a lockfile on `bun install`. Default `true`
       * https://bun.sh/docs/runtime/bunfig#install-lockfile
       *
       * @default true
       */
      save?: boolean;
      /**
       * Whether to generate a non-Bun lockfile alongside `bun.lock`. (A `bun.lock` will always be created.) Currently `"yarn"` is the only supported value
       * https://bun.sh/docs/runtime/bunfig#install-lockfile
       */
      print?: 'yarn';
    };
    /**
     * Set how Bun links dependencies into `node_modules`. New workspaces use `"isolated"`; new single-package projects and existing projects use `"hoisted"`.
     * https://bun.com/docs/runtime/bunfig#install-linker
     */
    linker?: 'hoisted' | 'isolated';
    /**
     * When using the `"isolated"` linker, share package installations across projects in a global virtual store at `<cache>/links/` and link `node_modules/.bun/<pkg>@<ver>` into it instead of materializing each package into the project. Default `false`. Can also be set with the `BUN_INSTALL_GLOBAL_STORE` environment variable.
     * https://bun.com/docs/runtime/bunfig#install-globalstore
     *
     * @default false
     */
    globalStore?: boolean;
    /**
     * When using the `"isolated"` linker, packages matching these glob patterns are hoisted to the root `node_modules` directory so they can be resolved by any package in the project. Default `[]`. Similar to pnpm's `public-hoist-pattern`.
     * https://bun.com/docs/runtime/bunfig#install-publichoistpattern
     *
     * @default []
     */
    publicHoistPattern?: string[];
    /**
     * When using the `"isolated"` linker, Bun links matching packages into the fallback directory (`node_modules/.bun/node_modules`). By default, Bun links all packages, equivalent to `["*"]`.
     * https://bun.com/docs/runtime/bunfig#install-hoistpattern
     *
     * @default ["*"]
     */
    hoistPattern?: string[];
    /**
     * Create a fallback directory for packages in isolated installs. Default `true`. Set to `false` to prevent undeclared packages from resolving through this directory.
     * https://bun.com/docs/runtime/bunfig#install-hoist
     *
     * @default true
     */
    hoist?: boolean;
    /**
     * Set the log level for `bun install`. This can be one of `"debug"`, `"warn"`, or `"error"`.
     * https://bun.com/docs/runtime/bunfig#install-loglevel
     */
    logLevel?: 'debug' | 'warn' | 'error';
    /**
     * Security configuration for package installation
     * https://bun.sh/docs/runtime/bunfig#install-security-scanner
     */
    security?: {
      /**
       * The security scanner to use during certain package manager commands.
       * https://bun.sh/docs/runtime/bunfig#install-security-scanner
       */
      scanner?: string;
    };
    /**
     * Configure a minimum age for npm package versions. A number is in seconds. A string with a unit is also accepted (Bun v1.4.4 or later). Package versions published more recently than this threshold will be filtered out during installation. `0` disables the filter. Default is null (disabled)
     * https://bun.com/docs/runtime/bunfig#install-minimumreleaseage
     */
    minimumReleaseAge?: number | string;
    /**
     * Packages that bypass the minimumReleaseAge requirement and can install immediately. Use `name` to exclude every version of a package. `name@version` to exclude a single release is also accepted (Bun v1.4.4 or later).
     * https://bun.com/docs/runtime/bunfig#install-minimumreleaseage
     */
    minimumReleaseAgeExcludes?: string[];
  };
  /**
   * Configure `bun run` and the `bun` command when they run a file, script, or executable. Bun loads the local project's `bunfig.toml` for these commands.
   * https://bun.com/docs/runtime/bunfig#bun-run
   */
  run?: {
    /**
     * The shell to use when running package.json scripts via `bun run` or `bun`. On Windows, this defaults to `"bun"` and on other platforms it defaults to `"system"`
     * https://bun.sh/docs/runtime/bunfig#run-shell-use-the-system-shell-or-bun-s-shell
     */
    shell?: 'system' | 'bun';
    /**
     * Auto alias `node` to `bun`
     *
     * When `true`, this prepends `$PATH` with a `node` symlink that points to the `bun` binary for all scripts or executables invoked by `bun run` or `bun`
     * This means that if you have a script that runs `node`, it will actually run `bun` instead, without needing to change your script. This works recursively, so if your script runs another script that runs `node`, it will also run `bun` instead. This applies to shebangs as well, so if you have a script with a shebang that points to `node`, it will actually run `bun` instead.
     * By default, this is enabled if `node` is not already in your `$PATH`
     * https://bun.sh/docs/runtime/bunfig#run-bun-auto-alias-node-to-bun
     *
     * @default false
     */
    bun?: boolean;
    /**
     * When `true`, suppresses the output of the command being run by `bun run` or `bun`
     * https://bun.sh/docs/runtime/bunfig#run-silent-suppress-reporting-the-command-being-run
     *
     * @default false
     */
    silent?: boolean;
    /**
     * The number of lines of script output shown per script when using `--filter`. Default `10`. Set to `0` to show all lines. Equivalent to the `--elide-lines` flag.
     * https://bun.com/docs/runtime/bunfig#run-elide-lines-truncate-filtered-output
     *
     * @default 10
     */
    'elide-lines'?: number;
    /**
     * When `true`, Bun watches the process that spawned it and exits as soon as that parent goes away — even if the parent was `SIGKILL`ed and never got a chance to forward a signal. On its own exit, Bun also recursively `SIGKILL`s every descendant process so nothing it spawned outlives it. Useful when Bun is launched by a supervisor (Electron, a CI runner, a thin shim) that may be force-killed.
     *
     * Linux and macOS only (no-op on Windows and other platforms). Equivalent to the `--no-orphans` CLI flag or the `BUN_FEATURE_FLAG_NO_ORPHANS=1` environment variable.
     * https://bun.com/docs/runtime/bunfig#run-noorphans-don-t-leave-orphan-processes-behind
     *
     * @default false
     */
    noOrphans?: boolean;
  };
  [k: string]: unknown | undefined;
}
/**
 * Set a rule to `"off"`, `"warn"`, or `"error"`. To pass options, use an array. Use `*` as the rule name, like `"unicorn/*"`, to turn off every rule of a plugin. A wildcard can only be `"off"`
 * https://bun.com/docs/runtime/bunfig#lint-rules
 */
export interface Rules {
  [k: string]: LintRuleSetting | undefined;
}
/**
 * Declare global variables, so that `no-undef` accepts them
 * https://bun.com/docs/runtime/bunfig#lint-globals
 */
export interface Globals {
  [k: string]: LintGlobal | undefined;
}
/**
 * Settings that rules share, such as the React version. The same as `settings` in an ESLint or oxlint config
 * https://bun.com/docs/runtime/bunfig#lint-settings
 */
export interface Settings {
  [k: string]: unknown | undefined;
}
