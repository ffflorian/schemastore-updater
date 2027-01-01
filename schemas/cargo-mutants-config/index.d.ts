/* eslint-disable */

/**
 * Method for sharding.
 */
export type Sharding =
  /**
   * Run mutant `i` on shard `i % k`.
   *
   * This was the default up to cargo-mutants 25.3.1.
   *
   * This distributes mutants more evenly and will likely generate more equal completion times, but it has less locality of reference within each shard's cache and so may cause more build time.
   */
  | 'round-robin'
  /**
   * Run consecutive ranges of mutants on each shard: the first `n/k` on shard 0, etc. (default)
   *
   * This makes the incremental change between each build likely to be smaller and so may reduce build time, but it may also lead to more unbalanced shards.
   */
  | 'slice';
/**
 * Choice of tool to use to run tests.
 */
export type TestTool =
  /**
   * Use `cargo test`, the default.
   */
  | 'cargo'
  /**
   * Use `cargo nextest`.
   */
  | 'nextest';

/**
 * cargo-mutants configuration, read by default from `.cargo/mutants.toml`.
 *
 * See <https://mutants.rs/>.
 */
export interface CargoMutantsConfig {
  /**
   * Pass extra args to every cargo invocation.
   *
   * @default []
   */
  additional_cargo_args?: string[];
  /**
   * Pass extra args to cargo test.
   *
   * @default []
   */
  additional_cargo_test_args?: string[];
  /**
   * Activate all features.
   *
   * @default null
   */
  all_features?: boolean | null;
  /**
   * Build timeout multiplier, relative to the baseline 'cargo build'.
   *
   * @default null
   */
  build_timeout_multiplier?: number | null;
  /**
   * Pass `--cap-lints` to rustc.
   *
   * @default false
   */
  cap_lints?: boolean;
  /**
   * Copy the /target directory to build directories.
   *
   * @default null
   */
  copy_target?: boolean | null;
  /**
   * Copy `.git` and other VCS directories to the build directory.
   *
   * @default null
   */
  copy_vcs?: boolean | null;
  /**
   * Generate these error values from functions returning Result.
   *
   * @default []
   */
  error_values?: string[];
  /**
   * Generate mutants from source files matching these globs.
   *
   * @default []
   */
  examine_globs?: string[];
  /**
   * Examine only mutants matching these regexps.
   *
   * @default []
   */
  examine_re?: string[];
  /**
   * Exclude mutants from source files matching these globs.
   *
   * @default []
   */
  exclude_globs?: string[];
  /**
   * Exclude mutants from source files matches these regexps.
   *
   * @default []
   */
  exclude_re?: string[];
  /**
   * Space or comma separated list of features to activate.
   *
   * @default []
   */
  features?: string[];
  /**
   * When copying the tree, exclude patterns in `.gitignore`.
   *
   * @default null
   */
  gitignore?: boolean | null;
  /**
   * Minimum test timeout, in seconds, as a floor on the autoset value.
   *
   * @default null
   */
  minimum_test_timeout?: number | null;
  /**
   * Do not activate the `default` feature.
   *
   * @default null
   */
  no_default_features?: boolean | null;
  /**
   * Output directory.
   *
   * @default null
   */
  output?: string | null;
  /**
   * Cargo profile.
   *
   * @default null
   */
  profile?: string | null;
  /**
   * Sharding method to use when running with --shards.
   */
  sharding?: Sharding | null;
  /**
   * Skip calls to functions or methods with these names.
   *
   * This is combined with values from the --skip-calls argument.
   *
   * @default []
   */
  skip_calls?: string[];
  /**
   * Use built-in defaults for `skip_calls` in addition to any explicit values.
   *
   * @default null
   */
  skip_calls_defaults?: boolean | null;
  /**
   * Run tests from these packages for all mutants.
   *
   * @default []
   */
  test_package?: string[];
  /**
   * Choice of test tool: cargo or nextest.
   */
  test_tool?: TestTool | null;
  /**
   * Run tests from all packages in the workspace, not just the mutated package.
   *
   * Overrides `test_package`.
   *
   * @default null
   */
  test_workspace?: boolean | null;
  /**
   * Timeout multiplier, relative to the baseline 'cargo test'.
   *
   * @default null
   */
  timeout_multiplier?: number | null;
  [k: string]: unknown | undefined;
}
