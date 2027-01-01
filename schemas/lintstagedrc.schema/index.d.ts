/* eslint-disable */

export type LintstagedrcSchema = AdvancedConfig | BasicConfig;
export type $SchemaProperty = string;
/**
 * A single command or a sequence of commands. Commands grouped in a nested array run in parallel.
 * https://github.com/lint-staged/lint-staged#running-multiple-commands-in-a-sequence
 */
export type Linter = string | (string | string[])[];

export interface AdvancedConfig {
  $schema?: $SchemaProperty;
  /**
   * Controls if linters are run simultaneously for each glob pattern, or limits the maximum number of concurrent tasks.
   *
   * @default true
   */
  concurrent?: boolean | number;
  /**
   * Max allowed chunk size based on number of files for glob pattern. This option is only applicable on Windows based systems to avoid command length limitations
   */
  chunkSize?: number;
  /**
   * micromatch options to customize how glob patterns match files.
   */
  globOptions?: GlobOptions;
  /**
   * keys (String) are glob patterns, values (Array<String> | String) are commands to execute.
   */
  linters?: LintersMap;
  /**
   * array of glob patterns to entirely ignore from any task.
   *
   * @default ["**\/docs/**\/*.js"]
   */
  ignore?: string[];
  /**
   * Controls concurrency for processing chunks generated for each linter. This option is only applicable on Windows. Execution is not concurrent by default.
   *
   * @default 1
   */
  subTaskConcurrency?: number;
  /**
   * @default "update"
   */
  renderer?: 'update' | 'verbose' | 'default' | 'simple' | 'silent' | 'test' | (string & {});
  /**
   * If true it will give the relative path from your package.json directory to your linter arguments.
   *
   * @default false
   */
  relative?: boolean;
}
/**
 * micromatch options to customize how glob patterns match files.
 */
export interface GlobOptions {
  /**
   * @default true
   */
  matchBase?: boolean;
  /**
   * @default true
   */
  dot?: boolean;
}
/**
 * keys (String) are glob patterns, values (Array<String> | String) are commands to execute.
 */
export interface LintersMap {
  [k: string]: Linter | undefined;
}
export interface BasicConfig {
  $schema?: $SchemaProperty;
  [k: string]: Linter | $SchemaProperty | undefined;
}
