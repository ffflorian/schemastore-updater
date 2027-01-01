/* eslint-disable */

/**
 * Skip all or specific commands and scripts
 */
export type Skip =
  | boolean
  | string
  | (
      | string
      | {
          ref?: string;
          run?: string;
          [k: string]: unknown | undefined;
        }
    )[];
/**
 * Force the command, script, or hook to execute only in certain conditions. This acts like the opposite of skip.
 */
export type Only =
  | (
      | string
      | {
          ref?: string;
          run?: string;
          [k: string]: unknown | undefined;
        }
    )[]
  | string;
/**
 * Specify tags for commands and scripts, useful for excluding
 */
export type Tags = string;
/**
 * A glob or a list of globs.
 */
export type Glob = string | string[];
/**
 * A list of globs to be excluded or a single regular expression (regex variant is deprecated)
 */
export type Exclude = string[] | string;
/**
 * Text to show when the command or script fails.
 */
export type FailText = string;
/**
 * Only for the 'pre-commit' hooks, this automatically calls 'git add' after running the command or script.
 */
export type StageFixed = boolean;
/**
 * Whether to use interactive mode and provide a STDIN for a command or script.
 */
export type Interactive = boolean;
/**
 * Whether to pass the stdin from the OS to the command/script.
 */
export type UseStdin = boolean;
/**
 * Set command priority from 1 to +Infinity. This option can be used to configure the order of the sequential commands.
 */
export type Priority = number;
/**
 * Maximum time the command, script or job may run, for example `15s`.
 */
export type Timeout = string;
/**
 * Filter files in the `run` templates by their type, for example `text`, `binary`, `executable`, `symlink` or a MIME type.
 * https://lefthook.dev/configuration/file_types
 */
export type FileTypes = string[] | string;
/**
 * Arguments to append to the command or script. Replaces the arguments passed by Git unless `{0}` is included.
 * https://lefthook.dev/configuration/args
 */
export type Args = string;

export interface Lefthook {
  /**
   * If `true`, fail (with exit status 1) if `lefthook` executable can't be found in `$PATH`, under `node_modules/`, or any other supported method.
   *
   * @default false
   */
  assert_lefthook_installed?: boolean;
  /**
   * Whether enable or disable colorful output of Lefthook.
   *
   * @default true
   */
  colors?:
    | boolean
    | {
        [k: string]: number | string | undefined;
      };
  /**
   * Whether hide spinner and other interactive things.
   *
   * @default false
   */
  no_tty?: boolean;
  /**
   * Specify files to extend config with.
   */
  extends?: string[];
  /**
   * Specify a minimum version for the lefthook binary.
   */
  min_version?: string;
  /**
   * Manage verbosity by skipping the printing of output of some steps.
   */
  skip_output?: (
    | 'meta'
    | 'success'
    | 'failure'
    | 'summary'
    | 'empty_summary'
    | 'execution'
    | 'execution_out'
    | 'execution_info'
    | 'skips'
  )[];
  /**
   * Change a directory for script files. Directory for script files contains folders with git hook names which contain script files.
   *
   * @default ".lefthook/"
   */
  source_dir?: string;
  /**
   * Change a directory for local script files (not stored in VCS).
   *
   * @default ".lefthook-local/"
   */
  source_dir_local?: string;
  /**
   * Provide an rc file, which is actually a simple sh script
   */
  rc?: string;
  /**
   * DEPRECATED. Remote configs enable sharing of lefthook configuration across many projects.
   * @deprecated
   */
  remote?: {
    /**
     * DEPRECATED. A URL to Git repository. It will be accessed with privileges of the machine lefthook runs on.
     * @deprecated
     */
    git_url?: string;
    /**
     * DEPRECATED. An optional branch or tag name.
     * @deprecated
     */
    ref?: string;
    /**
     * DEPRECATED. An optional config path from remote's root.
     * @deprecated
     */
    config?: string;
  };
  /**
   * Provide multiple remote configs to use lefthook configurations shared across projects. Lefthook will automatically download and merge configurations into your local lefthook.yml.
   */
  remotes?: {
    /**
     * A URL to Git repository. It will be accessed with privileges of the machine lefthook runs on.
     */
    git_url?: string;
    /**
     * An optional *branch* or *tag* name.
     */
    ref?: string;
    /**
     * An optional array of config paths from remote's root.
     *
     * @default ["lefthook.yml"]
     */
    configs?: string[];
    /**
     * Force the remote config to be fetched again on every run.
     *
     * @default false
     */
    refetch?: boolean;
    /**
     * How often to fetch the remote config again: `always`, `never` or a duration like `24h`.
     */
    refetch_frequency?: string;
    [k: string]: unknown | undefined;
  }[];
  'pre-applypatch'?: GitHook;
  'applypatch-msg'?: GitHook;
  'post-applypatch'?: GitHook;
  'commit-msg'?: GitHook;
  'fsmonitor-watchman'?: GitHook;
  'p4-changelist'?: GitHook;
  'p4-post-changelist'?: GitHook;
  'p4-pre-submit'?: GitHook;
  'p4-prepare-changelist'?: GitHook;
  'pre-commit'?: GitHook;
  'post-commit'?: GitHook;
  'pre-receive'?: GitHook;
  'proc-receive'?: GitHook;
  'post-receive'?: GitHook;
  'post-merge'?: GitHook;
  'pre-rebase'?: GitHook;
  rebase?: GitHook;
  update?: GitHook;
  'post-update'?: GitHook;
  'post-rewrite'?: GitHook;
  'post-checkout'?: GitHook;
  'post-index-change'?: GitHook;
  'pre-auto-gc'?: GitHook;
  'pre-merge-commit'?: GitHook;
  'pre-push'?: GitHook;
  'prepare-commit-msg'?: GitHook;
  'push-to-checkout'?: GitHook;
  'reference-transaction'?: GitHook;
  'sendemail-validate'?: GitHook;
  /**
   * Manage verbosity by choosing what to print. Use `false` to print only errors.
   * https://lefthook.dev/configuration/output
   */
  output?:
    | boolean
    | (
        | 'meta'
        | 'summary'
        | 'empty_summary'
        | 'success'
        | 'failure'
        | 'execution'
        | 'execution_out'
        | 'execution_info'
        | 'skips'
      )[];
  /**
   * The glob matching engine.
   * https://lefthook.dev/configuration/glob_matcher
   *
   * @default "gobwas"
   */
  glob_matcher?: 'gobwas' | 'doublestar';
  /**
   * Custom replacements for templates in `run` values.
   * https://lefthook.dev/configuration/templates
   */
  templates?: {
    [k: string]: string | undefined;
  };
  /**
   * Skip running Git LFS hooks.
   * https://lefthook.dev/configuration/skip_lfs
   *
   * @default false
   */
  skip_lfs?: boolean;
  /**
   * Do not automatically install and synchronize Git hooks when running lefthook.
   * https://lefthook.dev/configuration/no_auto_install
   *
   * @default false
   */
  no_auto_install?: boolean;
  /**
   * Install non-Git hooks into `.git/hooks`.
   * https://lefthook.dev/configuration/install_non_git_hooks
   *
   * @default false
   */
  install_non_git_hooks?: boolean;
  /**
   * A full path to the lefthook executable or a command to run lefthook.
   * https://lefthook.dev/configuration/lefthook
   */
  lefthook?: string;
  /**
   * Generate the hook settings of LLM agents during `lefthook install`. Each provider maps its event names to hooks defined in this config.
   * https://lefthook.dev/configuration/ai
   */
  ai?: {
    /**
     * Claude Code events mapped to lefthook hook names. Generates `.claude/settings.json`.
     */
    claude?: {
      [k: string]: string | undefined;
    };
    /**
     * Codex CLI events mapped to lefthook hook names. Generates `.codex/hooks.json`.
     */
    codex?: {
      [k: string]: string | undefined;
    };
    /**
     * Cursor events mapped to lefthook hook names. Generates `.cursor/hooks.json`.
     */
    cursor?: {
      [k: string]: string | undefined;
    };
    /**
     * Copilot events mapped to lefthook hook names. Generates `.github/hooks/lefthook.json`.
     */
    copilot?: {
      [k: string]: string | undefined;
    };
  };
  /**
   * Opt-in OpenTelemetry export of hook and job run metrics.
   * https://lefthook.dev/configuration/telemetry
   */
  telemetry?: {
    /**
     * Export metrics over OTLP/HTTP. Configure the exporter with the standard `OTEL_*` environment variables.
     *
     * @default false
     */
    metrics?: boolean;
  };
  [k: string]: unknown | undefined;
}
export interface GitHook {
  skip?: Skip;
  only?: Only;
  /**
   * A custom git command for files to be referenced in {files} template.
   */
  files?: string;
  /**
   * Whether run commands and scripts concurrently.
   *
   * @default false
   */
  parallel?: boolean;
  /**
   * Whether run commands and scripts sequentially. Will stop execution if one of the commands/scripts fail.
   *
   * @default false
   */
  piped?: boolean;
  /**
   * Follow the STDOUT of the running commands and scripts.
   *
   * @default false
   */
  follow?: boolean;
  /**
   * Tags or command names that you want to exclude.
   */
  exclude_tags?: string | string[];
  /**
   * Commands to be executed for the hook.
   */
  commands?: {
    [k: string]: Command | undefined;
  };
  /**
   * Scripts to be executed for the hook.
   */
  scripts?: {
    [k: string]: Script | undefined;
  };
  exclude?: Exclude;
  /**
   * Whether to exit with a non-zero status if files were modified by the hook.
   * https://lefthook.dev/configuration/fail_on_changes
   *
   * @default "never"
   */
  fail_on_changes?: 'never' | 'always' | 'ci' | 'non-ci' | 'true' | 'false' | '1' | '0';
  /**
   * Whether to print a diff when `fail_on_changes` triggers. Outputs the diff only in CI by default.
   * https://lefthook.dev/configuration/fail_on_changes_diff
   */
  fail_on_changes_diff?: boolean;
  /**
   * Instructions to run before any job.
   * https://lefthook.dev/configuration/setup
   */
  setup?: {
    run: string;
  }[];
  /**
   * Jobs to be executed for the hook. A job is a command, a script or a group of jobs.
   * https://lefthook.dev/configuration/jobs
   */
  jobs?: Job[];
}
export interface Command {
  /**
   * The command that is executed for the hook
   */
  run: string;
  skip?: Skip;
  only?: Only;
  tags?: Tags;
  /**
   * Set a glob, or a list of globs, to filter files for your command.
   */
  glob?: Glob;
  /**
   * Custom Git commit for files to be referenced in {files} template for the 'run' setting.
   */
  files?: string;
  env?: Env;
  /**
   * Change the CWD for the command you execute.
   */
  root?: string;
  exclude?: Exclude;
  fail_text?: FailText;
  stage_fixed?: StageFixed;
  interactive?: Interactive;
  use_stdin?: UseStdin;
  /**
   * @default 0
   */
  priority?: Priority;
  timeout?: Timeout;
  file_types?: FileTypes;
}
/**
 * Specify environment variables for the command or script.
 */
export interface Env {
  [k: string]: string | undefined;
}
export interface Script {
  runner?: string;
  skip?: Skip;
  only?: Only;
  tags?: Tags;
  env?: Env;
  fail_text?: FailText;
  stage_fixed?: StageFixed;
  interactive?: Interactive;
  use_stdin?: UseStdin;
  args?: Args;
  /**
   * @default 0
   */
  priority?: Priority;
  timeout?: Timeout;
}
/**
 * A command, a script or a group of jobs.
 * https://lefthook.dev/configuration/jobs
 */
export interface Job {
  /**
   * Name of the job. Jobs with the same name are merged across `extends` and the local config.
   */
  name?: string;
  /**
   * The command to execute.
   */
  run?: string;
  /**
   * Name of a script to execute.
   */
  script?: string;
  runner?: string;
  args?: Args;
  group?: Group;
  skip?: Skip;
  only?: Only;
  tags?: Tags;
  /**
   * Set a glob, or a list of globs, to filter files for your job.
   */
  glob?: Glob;
  /**
   * Custom Git command for files to be referenced in the `run` templates.
   */
  files?: string;
  file_types?: FileTypes;
  env?: Env;
  /**
   * Change the CWD for the job you execute.
   */
  root?: string;
  exclude?: Exclude;
  fail_text?: FailText;
  stage_fixed?: StageFixed;
  interactive?: Interactive;
  use_stdin?: UseStdin;
  timeout?: Timeout;
  [k: string]: unknown | undefined;
}
/**
 * A group of jobs with its own execution flow. `env`, `root`, `glob`, `exclude` and `files` are inherited by the jobs.
 * https://lefthook.dev/configuration/group
 */
export interface Group {
  /**
   * @default false
   */
  parallel?: boolean;
  /**
   * @default false
   */
  piped?: boolean;
  jobs?: Job[];
  root?: string;
  glob?: Glob;
  files?: string;
  env?: Env;
  exclude?: Exclude;
  [k: string]: unknown | undefined;
}
