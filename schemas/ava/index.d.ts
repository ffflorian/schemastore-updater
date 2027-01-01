/* eslint-disable */

export type Path = string;
export type ArrayOfPaths = Path[];
export type ArrayOfStrings = string[];

/**
 * Configuration Schema for the JavaScript test runner AVA
 */
export interface AVAConfigSchema {
  $schema?: string;
  /**
   * An array of glob patterns to select test files. Files with an underscore prefix are ignored. By default only selects files with `cjs`, `mjs` & `js` extensions, even if the pattern matches other files. Specify `extensions` to allow other file extensions
   */
  files?: ArrayOfPaths;
  /**
   * DEPRECATED. AVA now exits with an error when this is set. Migrate to `watchMode.ignoreChanges`.
   * https://github.com/avajs/ava/blob/main/docs/recipes/watch-mode.md#ignoring-changes
   * @deprecated
   */
  ignoredByWatcher?: ArrayOfPaths;
  /**
   * Configures watch mode (`ava --watch`).
   * https://github.com/avajs/ava/blob/main/docs/recipes/watch-mode.md
   */
  watchMode?: {
    /**
     * An array of glob patterns to match files that, even if changed, are ignored by the watcher. Added to the default ignore patterns.
     * https://github.com/avajs/ava/blob/main/docs/recipes/watch-mode.md#ignoring-changes
     */
    ignoreChanges?: ArrayOfPaths;
    [k: string]: unknown | undefined;
  };
  /**
   * Run tests whose titles match a pattern or an array of patterns, as with `--match` on the CLI. An empty string disables filtering.
   */
  match?: string | ArrayOfPaths;
  /**
   * Defaults to `true` to cache compiled files under `node_modules/.cache/ava.` If `false`, files are cached in a temporary directory instead
   *
   * @default true
   */
  cache?: boolean;
  /**
   * Max number of test files running at the same time (default: CPU cores)
   */
  concurrency?: number;
  /**
   * Use worker threads to run tests (enabled by default). If `false`, tests will run in child processes
   *
   * @default true
   */
  workerThreads?: boolean;
  /**
   * Stop running further tests once a test fails
   *
   * @default false
   */
  failFast?: boolean;
  /**
   * If `false`, does not fail a test if it doesn't run assertions
   *
   * @default true
   */
  failWithoutAssertions?: boolean;
  environmentVariables?: EnvironmentVariables;
  /**
   * if `true`, prevents parallel execution of tests within a file
   *
   * @default false
   */
  serial?: boolean;
  /**
   * If `true`, enables the TAP reporter
   *
   * @default false
   */
  tap?: boolean;
  /**
   * If `true`, enables verbose output (though currently non-verbose output is not supported)
   *
   * @default false
   */
  verbose?: boolean;
  /**
   * Specifies a fixed location for storing snapshot files. Use this if your snapshots are ending up in the wrong location
   */
  snapshotDir?: Path;
  /**
   * Extensions of test files. Setting this overrides the default `["cjs", "mjs", "js"]` value, so make sure to include those extensions in the list. Experimentally you can configure how files are loaded
   *
   * @default ["cjs","mjs","js"]
   */
  extensions?: ArrayOfStrings | Extensions;
  /**
   * Extra modules to load before test files are loaded. A single module or an array; an item can also be an array of a module followed by arguments passed to the function it exports
   * https://github.com/avajs/ava/blob/main/docs/06-configuration.md#requiring-extra-modules
   */
  require?: Path | (Path | [unknown, ...unknown[]])[];
  /**
   * Timeouts in AVA behave differently than in other test frameworks. AVA resets a timer after each test, forcing tests to quit if no new test results were received within the specified timeout. This can be used to handle stalled tests. See our timeout documentation for more options
   *
   * @default "10s"
   */
  timeout?: number | string;
  /**
   * Configure Node.js arguments used to launch worker processes
   */
  nodeArguments?: ArrayOfStrings;
  /**
   * If `false`, arguments passed to `node` when starting AVA are not forwarded to workers. This option will be removed in the next major release
   * https://github.com/avajs/ava/blob/main/docs/06-configuration.md#forwarding-arguments-passed-to-node
   *
   * @default true
   */
  explicitlyForwardNodeArguments?: boolean;
  /**
   * If `false`, disable parallel builds (default: `true`)
   *
   * @default true
   */
  utilizeParallelBuilds?: boolean;
  /**
   * Opts in to experimental features, which may change or be removed at any time, not just in a new major version
   * https://github.com/avajs/ava/blob/main/docs/06-configuration.md#experiments
   */
  nonSemVerExperiments?: {
    [k: string]: boolean | undefined;
  };
  typescript?: Configuration;
}
/**
 * Specifies environment variables to be made available to the tests. The environment variables defined here override the ones from `process.env`
 */
export interface EnvironmentVariables {
  [k: string]: string | undefined;
}
export interface Extensions {
  cjs?: true;
  mjs?: true;
  js?: true;
  [k: string]: 'commonjs' | 'module' | true | undefined;
}
/**
 * Configures @ava/typescript for projects that precompile TypeScript. Alternatively, you can use `ts-node` to do live testing without transpiling, in which case you shouldn't use the `typescript` property
 */
export interface Configuration {
  /**
   * You can configure AVA to recognize additional file extensions as TypeScript (e.g., `["ts", "tsx"]` to add partial JSX support). Note that the preserve mode for JSX is not (yet) supported. See also AVA's `extensions` object
   *
   * @default ["ts"]
   */
  extensions?: ArrayOfPaths;
  rewritePaths?: Paths;
  /**
   * If `false`, AVA will assume you have already compiled your project. If set to `'tsc'`, AVA will run the TypeScript compiler before running your tests. This can be inefficient when using AVA in watch mode
   *
   * @default false
   */
  compile?: false | 'tsc';
  [k: string]: unknown | undefined;
}
/**
 * AVA searches your entire project for `*.js`, `*.cjs`, `*.mjs` and `*.ts` files (or other extensions you've configured). It will ignore such files found in the `rewritePaths` targets (e.g. `build/`). If you use more specific paths, for instance `build/main/`, you may need to change AVA's `files` configuration to ignore other directories. Paths are relative to your project directory
 */
export interface Paths {
  [k: `${string}/`]: string | undefined;
  [k: string]: unknown | undefined;
}
