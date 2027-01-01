/* eslint-disable */

/**
 * Extend an external makefile by importing its tasks and properties to this file. Paths are relative to this makefile
 */
export type ExtendExternalMakefile = FilePath | ExternalMakefile | ExternalMakefileList;
/**
 * The path to the env file
 *
 * File path to external makefile relative to this file
 */
export type FilePath = string;
/**
 * List of external makefiles to extend
 */
export type ExternalMakefileList = ExternalMakefile[];
export type SemanticVersion = string;
export type Script =
  | ScriptLine
  | ScriptLines
  | (ScriptFile & {
      main?: never;
      post?: never;
      pre?: never;
    })
  | (SplitScript & {
      absolute_path?: never;
      file?: never;
    });
export type ScriptLine = string;
export type ScriptLines = string[];
/**
 * Unstable feature flag
 */
export type UnstableFeatureFlag = 'CTRL_C_HANDLING';
/**
 * Specify unstable features to enable
 */
export type ListOfUnstableFeatureFlags = UnstableFeatureFlag[];
/**
 * File containing environment variables and their values
 */
export type EnvFile =
  | FilePath
  /**
   * The env file path and attributes
   */
  | {
      /**
       * File Path
       *
       * The path to the env file
       *
       * @default "path/to/env.env"
       */
      path: string;
      /**
       * Directory Path
       *
       * The path base directory (relative paths are from this base path)
       *
       * @default "path/to/dir"
       */
      base_path?: string;
      /**
       * The profile name this file is relevant to
       *
       * @default "development"
       */
      profile?: string;
      /**
       * If true, only set the environment variables that are not already defined
       *
       * @default true
       */
      defaults_only?: boolean;
    };
/**
 * Load environment files
 */
export type ListOfEnvFiles = EnvFile[];
/**
 * An environment variable value
 */
export type EnvValue =
  | Boolean
  | Integer
  | String
  | SeparatorList
  | (Unset & {
      condition?: never;
      default_value?: never;
      depends_on?: never;
      glob?: never;
      ignore_type?: never;
      include_dirs?: never;
      include_files?: never;
      mapping?: never;
      multi_line?: never;
      script?: never;
      source?: never;
      value?: never;
    })
  | (EnvValueScript & {
      default_value?: never;
      glob?: never;
      ignore_type?: never;
      include_dirs?: never;
      include_files?: never;
      mapping?: never;
      source?: never;
      unset?: never;
      value?: never;
    })
  | (EnvValueMapping & {
      depends_on?: never;
      glob?: never;
      ignore_type?: never;
      include_dirs?: never;
      include_files?: never;
      multi_line?: never;
      script?: never;
      unset?: never;
      value?: never;
    })
  | (ConditionalEnvValue & {
      default_value?: never;
      depends_on?: never;
      glob?: never;
      ignore_type?: never;
      include_dirs?: never;
      include_files?: never;
      mapping?: never;
      multi_line?: never;
      script?: never;
      source?: never;
      unset?: never;
    })
  | (EnvValueGlob & {
      condition?: never;
      default_value?: never;
      depends_on?: never;
      mapping?: never;
      multi_line?: never;
      script?: never;
      source?: never;
      unset?: never;
      value?: never;
    })
  | EnvVars;
export type Boolean = boolean;
export type Integer = number;
export type String = string;
/**
 * An array which will be joined with the `;` separator
 */
export type SeparatorList = string[];
/**
 * Platform name
 */
export type Platform = 'linux' | 'windows' | 'mac' | 'freebsd' | 'openbsd' | 'netbsd' | 'dragonfly';
/**
 * Platform names to match for the condition
 */
export type ListOfPlatforms = Platform[];
/**
 * Rust channel
 */
export type Channel = 'stable' | 'beta' | 'nightly';
/**
 * Rust channels to match for the condition
 */
export type ListOfChannels = Channel[];
export type DeprecationMessage = string;
/**
 * Name of the crate to install
 */
export type CrateName = string;
/**
 * Name of the sub-task to execute
 */
export type RunTaskTaskName = string;
/**
 * Name(s) of the sub-task to execute
 */
export type RunTaskNameTaskName = string | ListOfTaskNames;
export type ListOfTaskNamesTaskName = string;
export type ListOfTaskNames = ListOfTaskNamesTaskName[];
/**
 * Name(s) of the sub-task to execute
 */
export type ConditionalTasksNameTaskName = string | ListOfTaskNames;
/**
 * Conditional sub-task selector
 *
 * Items: Sub-task routing information
 */
export type ConditionalTasks = {
  name: ConditionalTasksNameTaskName;
  /**
   * Fork the sub-task into a a new subprocess
   *
   * @default true
   */
  fork?: boolean;
  /**
   * Run tasks in parallel
   *
   * @default true
   */
  parallel?: boolean;
  /**
   * Task Name
   *
   * A task to run after all specified sub-tasks have completed
   */
  cleanup_task?: string;
  /**
   * If provided all condition values must be met in order for the task to be invoked
   */
  condition?: Condition;
  /**
   * Script
   *
   * If script exit code is not 0, the sub tasks will not be invoked
   */
  condition_script?: string | string[];
  /**
   * Args
   *
   * The script runner arguments before the condition script file path
   */
  condition_script_runner_args?: string[];
}[];
/**
 * The name of a task in this file
 */
export type ListOfTasksTaskName = string;
/**
 * A list of tasks to execute before this task
 */
export type ListOfTasks = (ListOfTasksTaskName | ExternalTask)[];
/**
 * The rust toolchain used to invoke the command or install the needed crates/components
 */
export type Toolchain = ToolchainName | ToolchainWithMinimumVersion;
export type ToolchainName = string;
/**
 * Task override for a specific platform. The `workspace`, alias and nested platform override properties are not supported here
 */
export type PlatformOverrideTask = Task;

/**
 * A schema for cargo-make makefiles
 */
export interface MakefileToml {
  /**
   * @default "path/to/Makefile.toml"
   */
  extend?: ExtendExternalMakefile;
  config?: Config;
  /**
   * The environment files to setup before running any tasks
   *
   * @default []
   */
  env_files?: ListOfEnvFiles;
  /**
   * List of Env Scripts
   *
   * The environment scripts to execute after environment files and the env block. These scripts can be used to run anything needed before starting up the flow.
   *
   * Items: Env script
   *
   * @default []
   */
  env_scripts?: string[];
  /**
   * The environment variables to setup before running any tasks
   */
  env?: EnvVars;
  /**
   * Task definitions
   */
  tasks?: {
    [k: string]: Task | undefined;
  };
  plugins?: Plugins;
}
/**
 * A potentially optional external makefile to extend
 */
export interface ExternalMakefile {
  /**
   * File Path
   *
   * The path of the external makefile, relative to this file
   *
   * @default "path/to/Makefile.toml"
   */
  path: string;
  /**
   * If true, the external makefile is optional and does not need to exist
   *
   * @default true
   */
  optional?: boolean;
  /**
   * Where the path is relative to
   *
   * @default null
   */
  relative?:
    /**
     * Relative to the current makefile
     */
    | 'makefile'
    /**
     * The nearest (up) .git folder location
     */
    | 'git'
    /**
     * Crate root (based on Cargo.toml file)
     */
    | 'crate'
    /**
     * Workspace root (based on second top Cargo.toml file)
     */
    | 'workspace'
    | null;
}
/**
 * Configuration options for this makefile
 */
export interface Config {
  /**
   * If true, the default core tasks will not be loaded
   *
   * @default false
   */
  skip_core_tasks?: boolean;
  /**
   * If true, the Git related environment variables will not be loaded
   *
   * @default false
   */
  skip_git_env_info?: boolean;
  /**
   * If true, the rust related environment variables will not be loaded
   *
   * @default false
   */
  skip_rust_env_info?: boolean;
  /**
   * If true, the current crate related environment variables will not be loaded
   *
   * @default false
   */
  skip_crate_env_info?: boolean;
  /**
   * Options to modify all the core tasks
   */
  modify_core_tasks?: {
    /**
     * If true, all core tasks will be set to private (default false)
     *
     * @default true
     */
    private?: boolean;
    /**
     * If set to some value, all core tasks are modified to: `namespace::name`
     *
     * @default "default"
     */
    namespace?: string;
  };
  /**
   * Task Name
   *
   * Init task name which will be invoked at the start of every run
   *
   * @default "init"
   */
  init_task?: string;
  /**
   * Task Name
   *
   * End task name which will be invoked at the end of every run
   *
   * @default "end"
   */
  end_task?: string;
  /**
   * Task Name
   *
   * The name of the task to run in case of any error during the invocation of the flow
   *
   * @default "catch"
   */
  on_error_task?: string;
  /**
   * Task Name
   *
   * The name of the task which runs legacy migration flows
   *
   * @default "legacy-migration"
   */
  legacy_migration_task?: string;
  /**
   * List of Profiles
   *
   * Additional profile names to load
   *
   * Items: Profile
   *
   * Additional profile name to load
   *
   * @default []
   */
  additional_profiles?: string[];
  /**
   * Minimum cargo-make/makers version
   *
   * @default "0.38.3"
   */
  min_version?: SemanticVersion;
  /**
   * The default value for the `workspace` value of tasks in this makefile
   *
   * @default true
   */
  default_to_workspace?: boolean;
  /**
   * Set to true to reduce console output for non CI execution
   *
   * @default true
   */
  reduce_output?: boolean;
  /**
   * Set to true to print time summary at the end of the flow
   *
   * @default true
   */
  time_summary?: boolean;
  /**
   * Automatically load cargo aliases as cargo-make tasks
   *
   * @default true
   */
  load_cargo_aliases?: boolean;
  /**
   * Disable all automatic and defined installations
   *
   * @default true
   */
  disable_install?: boolean;
  /**
   * Crate
   *
   * The project information member (used by workspaces)
   *
   * @default "main-crate"
   */
  main_project_member?: string;
  /**
   * Invoked while loading the descriptor file but before loading any extended descriptor
   */
  load_script?: Script;
  /**
   * Invoked while loading the descriptor file but before loading any extended descriptor. Takes precedence over `load_script` if runtime OS is Linux.
   */
  linux_load_script?: Script;
  /**
   * Invoked while loading the descriptor file but before loading any extended descriptor. Takes precedence over `load_script` if runtime OS is Windows.
   */
  windows_load_script?: Script;
  /**
   * Invoked while loading the descriptor file but before loading any extended descriptor. Takes precedence over `load_script` if runtime OS is Mac.
   */
  mac_load_script?: Script;
  /**
   * Invoked while loading the descriptor file but before loading any extended descriptor. Takes precedence over `load_script` if runtime OS is FreeBSD.
   */
  freebsd_load_script?: Script;
  /**
   * Invoked while loading the descriptor file but before loading any extended descriptor. Takes precedence over `load_script` if runtime OS is OpenBSD.
   */
  openbsd_load_script?: Script;
  /**
   * Invoked while loading the descriptor file but before loading any extended descriptor. Takes precedence over `load_script` if runtime OS is NetBSD.
   */
  netbsd_load_script?: Script;
  /**
   * Invoked while loading the descriptor file but before loading any extended descriptor. Takes precedence over `load_script` if runtime OS is DragonFly.
   */
  dragonfly_load_script?: Script;
  /**
   * Enables unstable cargo-make features
   *
   * @default []
   */
  unstable_features?: ListOfUnstableFeatureFlags;
}
export interface ScriptFile {
  /**
   * File Path
   *
   * Script file name
   *
   * @default "path/to/script"
   */
  file: string;
  /**
   * If true, the `file` value is an absolute path
   *
   * @default true
   */
  absolute_path?: boolean;
}
/**
 * Script content split to parts to enable a more fine tuned extension capability
 */
export interface SplitScript {
  /**
   * Pre-Main Script
   *
   * Pre-main script section
   */
  pre?: string;
  /**
   * Main Script
   *
   * Main script section
   */
  main?: string;
  /**
   * Post-Main Script
   *
   * Post-main script section
   */
  post?: string;
}
/**
 * Setup environment variables
 */
export interface EnvVars {
  [k: string]: EnvValue | undefined;
}
/**
 * Unsets environment variable
 */
export interface Unset {
  /**
   * If true, the env variable will be unset, else ignored
   *
   * @default true
   */
  unset: boolean;
}
/**
 * Provide environment variable via script
 */
export interface EnvValueScript {
  /**
   * Script Lines
   *
   * @default []
   */
  script: string[];
  /**
   * Enable multi-line values
   *
   * @default true
   */
  multi_line?: boolean;
  condition?: Condition;
  /**
   * List of Env Vars
   *
   * The environment variables this script depends on, used to order the variables
   *
   * Items: Env Var
   */
  depends_on?: string[];
}
/**
 * Conditions allow you to evaluate at runtime if to run a specific task or not
 */
export interface Condition {
  /**
   * Message
   *
   * Message to display when the condition fails
   */
  fail_message?: string;
  /**
   * List of Profiles
   *
   * Profile names to match for the condition
   *
   * Items: Profile
   *
   * Profile name
   *
   * @default []
   */
  profiles?: string[];
  /**
   * List of Operating Systems
   *
   * Operating system names to match for the condition, as in the Rust `target_os` value
   *
   * Items: Operating System
   */
  os?: string[];
  platforms?: ListOfPlatforms;
  channels?: ListOfChannels;
  /**
   * List of Env Vars
   *
   * List of environment variables which must be defined
   *
   * Items: Env Var
   *
   * Environment variable
   */
  env_set?: string[];
  /**
   * List of Env Vars
   *
   * List of environment variables which must not be defined
   *
   * Items: Env Var
   *
   * Environment variable
   */
  env_not_set?: string[];
  /**
   * List of Env Vars
   *
   * List of environment variables which must be defined and must not be set to any of the following (case insensitive): `false`, `no`, `0`, or empty
   *
   * Items: Env Var
   *
   * Environment variable
   */
  env_true?: string[];
  /**
   * List of Env Vars
   *
   * List of environment variables which must be defined and must be set to any of the following (case insensitive): `false`, `no`, `0`, or empty
   *
   * Items: Env Var
   *
   * Environment variable
   */
  env_false?: string[];
  env?: ConditionEnvVars;
  env_not?: EnvNotEnvVars;
  env_contains?: EnvContainsEnvVars;
  rust_version?: RustVersionCriteria;
  /**
   * List of Files
   *
   * List of absolute path files to check they exist. Environment substitution is supported so you can define relative paths
   *
   * Items: File Path
   *
   * File path
   */
  files_exist?: string[];
  /**
   * List of Files
   *
   * List of absolute path files to check they do not exist. Environment substitution is supported so you can define relative paths
   *
   * Items: File Path
   *
   * File path
   */
  files_not_exist?: string[];
  files_modified?: ListsInputAndOutputGlobs;
  /**
   * How multiple conditions are evaluated
   *
   * @default "And"
   */
  condition_type?: 'And' | 'Or' | 'GroupOr';
}
/**
 * Map of environment variables that must be defined and equal to the provided values
 */
export interface ConditionEnvVars {
  /**
   * Env Value
   *
   * Environment value
   */
  [k: string]: string | undefined;
}
/**
 * Map of environment variables that must not be equal to the provided values
 */
export interface EnvNotEnvVars {
  /**
   * Env Value
   *
   * Environment value
   */
  [k: string]: string | undefined;
}
/**
 * Map of environment variables that must be defined and contain (case insensitive) the provided values
 */
export interface EnvContainsEnvVars {
  /**
   * Env Value
   *
   * Environment value
   */
  [k: string]: string | undefined;
}
/**
 * A definition of min, max and/or specific rust version
 */
export interface RustVersionCriteria {
  /**
   * Minimum Rust version
   */
  min?: SemanticVersion;
  /**
   * Maximum Rust version
   */
  max?: SemanticVersion;
  /**
   * Exact Rust version
   */
  equal?: SemanticVersion;
}
/**
 * If any input file is newer than all output files, the condition is met. Environment substitution is supported so you can define relative paths
 */
export interface ListsInputAndOutputGlobs {
  /**
   * List of input globs
   *
   * Items: glob
   */
  input?: string[];
  /**
   * List of output globs
   *
   * Items: glob
   */
  output?: string[];
}
/**
 * Environment variable value provided by decoding other values
 */
export interface EnvValueMapping {
  /**
   * Env Var
   *
   * The source environment variable (can be an env expression)
   */
  source: string;
  /**
   * Env Value
   *
   * The default value in case no decode mapping was found, if not provided it will default to the source value
   */
  default_value?: string;
  /**
   * @default {}
   */
  mapping: ValueMapping;
  condition?: Condition;
}
/**
 * The decoding mapping from one value to another value
 */
export interface ValueMapping {
  /**
   * Env Value
   */
  [k: string]: string | undefined;
}
/**
 * Environment variable value set if condition is met
 */
export interface ConditionalEnvValue {
  /**
   * Env Value
   *
   * The value to set (can be an env expression)
   */
  value: string;
  /**
   * Condition to evaluate to see whether to set the environment value or not
   */
  condition?: Condition;
}
/**
 * Environment value holding a list of paths based on given glob definitions
 */
export interface EnvValueGlob {
  /**
   * Glob Pattern
   *
   * The glob used to fetch all paths
   */
  glob: string;
  /**
   * If true, include files in glob
   *
   * @default true
   */
  include_files?: boolean;
  /**
   * If true, include directories in glob
   *
   * @default true
   */
  include_dirs?: boolean;
  /**
   * Ignore Source
   *
   * An ignore source that enables respecting ignore files from that source
   *
   * @default "git"
   */
  ignore_type?: 'git';
}
/**
 * A task is a command, script, rust code or other sub tasks to execute. Tasks can have dependencies which are also tasks that will be executed before the task itself.
 */
export interface Task {
  /**
   * If true, it should ignore all data in the base task
   *
   * @default true
   */
  clear?: boolean;
  /**
   * A description used to document the task
   */
  description?: string;
  /**
   * Category name used to document the task
   */
  category?: string;
  /**
   * If true, the command/script of this task will not be invoked, but dependencies will be
   *
   * @default true
   */
  disabled?: boolean;
  /**
   * If true, the task is hidden from the list of available tasks and also cannot be invoked directly from CLI
   *
   * @default true
   */
  private?: boolean;
  /**
   * If set, this task is documented as deprecated. This can be a boolean or a string deprecation message.
   *
   * @default true
   */
  deprecated?: boolean | DeprecationMessage;
  /**
   * Task Name
   *
   * Extends the specified task as a base task
   */
  extend?: string;
  /**
   * Set to false to specify that this is not a workspace and should not call the task for every member (same as --no-workspace CLI flag)
   *
   * @default false
   */
  workspace?: boolean;
  /**
   * Plugin Name
   *
   * The name of the plugin that runs this task
   */
  plugin?: string;
  /**
   * Watch for file changes and invoke the task operation
   *
   * @default true
   */
  watch?: boolean | WatchOptions;
  /**
   * If provided all condition values must be met in order for the task to be invoked (will not stop dependencies)
   */
  condition?: Condition;
  /**
   * Script
   *
   * If script exit code is not 0, the command/script of this task will not be invoked, dependencies however will be
   */
  condition_script?: string | string[];
  /**
   * Args
   *
   * The script runner arguments before the condition script file path
   */
  condition_script_runner_args?: string[];
  /**
   * If true, any error while executing the task will be printed but will not break the build
   *
   * @default true
   */
  ignore_errors?: boolean;
  /**
   * DEPRECATED, replaced with `ignore_errors`
   * @deprecated
   * @default true
   */
  force?: boolean;
  /**
   * The env files to setup before running the task commands
   *
   * @default []
   */
  env_files?: ListOfEnvFiles;
  /**
   * The env vars to setup before running the task commands
   */
  env?: EnvVars;
  /**
   * Directory Path
   *
   * The working directory for the task to execute its command/script
   *
   * @default "path/to/dir"
   */
  cwd?: string;
  /**
   * Task Name
   *
   * If defined, task points to another task and all other properties are ignored
   */
  alias?: string;
  /**
   * Task Name
   *
   * If defined and this platform is Linux, task points to another task and all other properties are ignored (takes precedence over `alias` on Linux)
   */
  linux_alias?: string;
  /**
   * Task Name
   *
   * If defined and this platform is Windows, task points to another task and all other properties are ignored (takes precedence over `alias` on Windows)
   */
  windows_alias?: string;
  /**
   * Task Name
   *
   * If defined and this platform is Mac, task points to another task and all other properties are ignored (takes precedence over `alias` on Mac)
   */
  mac_alias?: string;
  /**
   * Task Name
   *
   * If defined and this platform is FreeBSD, task points to another task and all other properties are ignored (takes precedence over `alias` on FreeBSD)
   */
  freebsd_alias?: string;
  /**
   * Task Name
   *
   * If defined and this platform is OpenBSD, task points to another task and all other properties are ignored (takes precedence over `alias` on OpenBSD)
   */
  openbsd_alias?: string;
  /**
   * Task Name
   *
   * If defined and this platform is NetBSD, task points to another task and all other properties are ignored (takes precedence over `alias` on NetBSD)
   */
  netbsd_alias?: string;
  /**
   * Task Name
   *
   * If defined and this platform is DragonFly, task points to another task and all other properties are ignored (takes precedence over `alias` on DragonFly)
   */
  dragonfly_alias?: string;
  /**
   * Indicates the provided crate needs to be installed (if needed) before running the task
   */
  install_crate?:
    | boolean
    | CrateName
    | CrateInstallOptions
    | (ComponentInstallOptions & {
        crate_name?: never;
        force?: never;
        install_command?: never;
        min_version?: never;
        version?: never;
      })
    | (PluginInstallOptions & {
        binary?: never;
        rustup_component_name?: never;
        test_arg?: never;
      });
  /**
   * Args
   *
   * Additional cargo install args
   */
  install_crate_args?: string[];
  /**
   * Provided script will be executed before running the task
   */
  install_script?: Script;
  /**
   * File Name
   *
   * The command to execute for this task
   */
  command?: string;
  /**
   * The args for the executed command
   */
  args?: string[];
  /**
   * If `command` is not defined, but `script` is defined, the provided script will be executed
   */
  script?: Script;
  /**
   * The script attribute may hold non OS scripts, for example rust code to be compiled and executed. In order to use non OS script runners, you must define the special script_runner with the @ prefix.
   */
  script_runner?: string;
  /**
   * Args
   *
   * The script runner arguments before the script file path
   */
  script_runner_args?: string[];
  /**
   * File Extension
   *
   * The file extension to use for the script
   */
  script_extension?: string;
  'x-taplo'?: unknown;
  /**
   * Run a task as a sub-task at the end of executing this task
   */
  run_task?:
    | RunTaskTaskName
    | {
        name: RunTaskNameTaskName;
        /**
         * Fork the sub-task into a a new subprocess
         *
         * @default true
         */
        fork?: boolean;
        /**
         * Run tasks in parallel
         *
         * @default true
         */
        parallel?: boolean;
        /**
         * Task Name
         *
         * A task to run after all specified sub-tasks have completed
         */
        cleanup_task?: string;
      }
    | ConditionalTasks;
  dependencies?: ListOfTasks;
  toolchain?: Toolchain;
  /**
   * Override task if runtime OS is Linux (takes precedence over alias)
   */
  linux?: PlatformOverrideTask;
  /**
   * Override task if runtime OS is Windows (takes precedence over alias)
   */
  windows?: PlatformOverrideTask;
  /**
   * Override task if runtime OS is Mac (takes precedence over alias)
   */
  mac?: PlatformOverrideTask;
  /**
   * Override task if runtime OS is FreeBSD (takes precedence over alias)
   */
  freebsd?: PlatformOverrideTask;
  /**
   * Override task if runtime OS is OpenBSD (takes precedence over alias)
   */
  openbsd?: PlatformOverrideTask;
  /**
   * Override task if runtime OS is NetBSD (takes precedence over alias)
   */
  netbsd?: PlatformOverrideTask;
  /**
   * Override task if runtime OS is DragonFly (takes precedence over alias)
   */
  dragonfly?: PlatformOverrideTask;
}
export interface WatchOptions {
  /**
   * Version of cargo-watch to install if it's not already installed
   */
  version?: SemanticVersion;
  /**
   * Postpone first run until a file changes
   *
   * @default true
   */
  postpone?: boolean;
  /**
   * Glob Pattern
   *
   * Ignore a glob/gitignore-style pattern while watching
   */
  ignore_pattern?: string | string[];
  /**
   * Do not use .gitignore files while watching
   *
   * @default true
   */
  no_git_ignore?: boolean;
  /**
   * Show the paths that changed
   *
   * @default true
   */
  why?: boolean;
  /**
   * List of Paths
   *
   * List of files and folders to watch
   *
   * Items: Path
   *
   * File or folder to watch
   */
  watch?: string[];
}
/**
 * Instructions on how to install a crate
 */
export interface CrateInstallOptions {
  /**
   * Name of the crate to install
   */
  crate_name?: string;
  /**
   * Component Name
   *
   * The component to install via rustup
   */
  rustup_component_name?: string;
  /**
   * File Name
   *
   * The binary file name to be used to test if the crate is already installed
   */
  binary?: string;
  /**
   * Args
   *
   * Arguments used to check whether a crate or rustup component is installed.
   */
  test_arg?: string | string[];
  /**
   * Minimum version of installed crate before it needs to be reinstalled
   */
  min_version?: SemanticVersion;
  /**
   * Exact version of installed crate
   */
  version?: SemanticVersion;
  /**
   * The alternative cargo install command to install the crate
   */
  install_command?: string;
  /**
   * Enable Force flag
   *
   * Set to false to disable --force being passed to the install command
   *
   * @default true
   */
  force?: boolean;
}
/**
 * Instructions on how to install a rustup component
 */
export interface ComponentInstallOptions {
  /**
   * Component Name
   *
   * The component to install via rustup
   */
  rustup_component_name: string;
  /**
   * File Name
   *
   * The binary file name to be used to test if the crate is already installed
   */
  binary?: string;
  /**
   * Args
   *
   * Arguments used to check whether a crate or rustup component is installed.
   */
  test_arg?: string | string[];
}
/**
 * Instructions on how to install a cargo plugin
 */
export interface PluginInstallOptions {
  /**
   * Name of the crate to install
   */
  crate_name?: string;
  /**
   * Minimum version of installed crate before it needs to be reinstalled
   */
  min_version?: SemanticVersion;
  /**
   * Exact version of installed crate. Not supported for cargo plugins; use `min_version` instead
   */
  version?: SemanticVersion;
  /**
   * The alternative cargo install command to install the crate
   */
  install_command?: string;
  /**
   * Enable Force flag
   *
   * Set to false to disable --force being passed to the install command
   *
   * @default true
   */
  force?: boolean;
}
/**
 * A task dependency potentially in another file
 */
export interface ExternalTask {
  /**
   * Task Name
   *
   * The task name to execute
   */
  name: string;
  /**
   * File Path
   *
   * The path to the makefile the task resides in
   *
   * @default "path/to/makefile"
   */
  path?: string;
}
export interface ToolchainWithMinimumVersion {
  /**
   * The toolchain channel
   */
  channel: string;
  /**
   * Minimum Version
   *
   * The minimum version of the toolchain
   */
  min_version: string;
}
/**
 * Plugins that take control of the task execution
 */
export interface Plugins {
  aliases?: PluginAliases;
  impl?: PluginImplementations;
}
/**
 * Map of plugin names to the name of the plugin that is used instead
 */
export interface PluginAliases {
  /**
   * Plugin Name
   */
  [k: string]: string | undefined;
}
/**
 * Map of plugin names to their implementation
 */
export interface PluginImplementations {
  [k: string]: Plugin | undefined;
}
export interface Plugin {
  /**
   * The duckscript code of the plugin
   */
  script: string;
}
