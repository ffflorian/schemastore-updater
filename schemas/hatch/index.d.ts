/* eslint-disable */

export type Hatch = {
  metadata?: Metadata;
  env?: CollectorEnv;
  envs?: Envs;
  build?: Build;
  version?: Version;
  publish?: Publish;
  /**
   * Version specifiers that the running version of Hatch must satisfy
   */
  'requires-hatch'?: string;
  /**
   * Lock environments
   *
   * Default value of the `locked` option of every environment
   *
   * @default false
   */
  'lock-envs'?: boolean;
  /**
   * Default dependency locker plugin for all environments. Defaults to `uv` when an environment uses UV, otherwise `pip`
   */
  locker?: string;
  /**
   * Alias for the `sources` option of the `default` environment
   */
  sources?: Sources;
} & (
  | {
      version?: never;
    }
  | {
      version: {
        source?: never;
        path: string;
        pattern?: string;
        [k: string]: unknown | undefined;
      };
    }
  | {
      version: {
        path?: never;
        source: 'env' | 'vcs';
        [k: string]: unknown | undefined;
      };
    }
  | {
      version: {
        path?: string;
        source: string;
        [k: string]: unknown | undefined;
      };
    }
  | {
      version: {
        source: 'regex';
        path: string;
        pattern?: string;
        [k: string]: unknown | undefined;
      };
    }
  | {
      version: {
        source: 'code';
        path: string;
        expression?: string;
        'search-paths'?: string[];
        [k: string]: unknown | undefined;
      };
    }
);
export type Platform = 'linux' | 'windows' | 'macos';
/**
 * List of platforms to build for
 */
export type Platforms = Platform[];
/**
 * Matrix of environments
 */
export type Matrix = {
  [k: string]: string[] | undefined;
}[];
/**
 * TODO
 */
export type Override = unknown;
/**
 * Alternative origin for a dependency, used at install time without changing the published metadata. A string is a shorthand for a path
 */
export type Source =
  | string
  /**
   * Path to a wheel, source distribution or project directory
   */
  | {
      path: string;
      /**
       * Whether to install the path in editable mode
       *
       * @default true
       */
      editable?: boolean;
      /**
       * Subdirectory of the path that contains the package
       */
      subdirectory?: string;
      [k: string]: unknown | undefined;
    }
  /**
   * Git repository
   */
  | {
      /**
       * URL of the Git repository
       */
      git: string;
      /**
       * Commit to install
       */
      rev?: string;
      /**
       * Tag to install
       */
      tag?: string;
      /**
       * Branch to install
       */
      branch?: string;
      /**
       * Subdirectory of the repository that contains the package
       */
      subdirectory?: string;
      [k: string]: unknown | undefined;
    }
  /**
   * URL of a wheel or source archive
   */
  | {
      url: string;
      /**
       * Subdirectory of the archive that contains the package
       */
      subdirectory?: string;
      [k: string]: unknown | undefined;
    }
  /**
   * Package index to resolve the dependency from, passed to the installer as an extra index URL
   */
  | {
      index: string;
      [k: string]: unknown | undefined;
    }
  /**
   * Workspace member of the environment
   */
  | {
      workspace: true;
      [k: string]: unknown | undefined;
    };
/**
 * For the `virtual` environment type: the tool used to create the environment and install dependencies. When set to `uv`, UV is used in place of virtualenv and pip
 */
export type Installer = 'pip' | 'uv';
/**
 * For the `virtual` environment type: where to look for Python. `external` considers executables already on `PATH`, `internal` considers Python distributions managed by Hatch
 */
export type PythonSources = ('external' | 'internal')[];
/**
 * Build configuration
 */
export type Build = (
  | {
      'dev-mode-dirs'?: never;
      [k: string]: unknown | undefined;
    }
  | {
      'dev-mode-exact'?: never;
      [k: string]: unknown | undefined;
    }
) & {
  /**
   * @default false
   */
  'ignore-vcs'?: IgnoreVCSInFileSelection;
  include?: IncludeFiles;
  exclude?: ExcludeFiles;
  artifacts?: ArtifactFiles;
  /**
   * Excluding files outside packages
   *
   * Whether to only include non-artifact files in packages
   *
   * @default false
   */
  'only-packages'?: boolean;
  sources?: BuildSources;
  /**
   * Whether to skip excluded directories (for performance reasons)
   *
   * @default false
   */
  'skip-excluded-dirs'?: boolean;
  /**
   * Whether to make the build reproducible
   *
   * @default true
   */
  reproducible?: boolean;
  /**
   * Output directory
   *
   * Directory to write build artifacts to
   *
   * @default "dist"
   */
  directory?: string;
  /**
   * Dev mode directories
   *
   * List of directories to add to PYTHONPATH in development mode
   */
  'dev-mode-dirs'?: string[];
  /**
   * Exact dev mode
   *
   * Whether to use an exact dev mode that doesn’t add whole directories to PYTHONPATH
   */
  'dev-mode-exact'?: boolean;
  targets?: BuildTargets;
  hooks?: BuildHookPlugins;
  [k: string]: unknown | undefined;
};
/**
 * Whether to ignore VCS .*ignore files and include those files by default
 */
export type IgnoreVCSInFileSelection = boolean;
/**
 * List of glob patterns to include files
 */
export type IncludeFiles = string[];
/**
 * List of glob patterns to exclude files
 */
export type ExcludeFiles = string[];
/**
 * List of glob patterns to include VCS-ignored files
 */
export type ArtifactFiles = string[];
/**
 * Rewrite relative paths
 */
export type BuildSources =
  | {
      [k: string]: string | undefined;
    }
  | string[];
/**
 * Wheel build targets
 */
export type WheelTarget = Target & {
  /**
   * The version of core metadata to use
   *
   * @default "2.1"
   */
  'core-metadata-version'?: string;
  'shared-data'?: SharedData;
  'extra-metadata'?: ExtraMetadata;
  /**
   * Whether or not file names should contain the normalized version of the project name
   *
   * @default true
   */
  'strict-naming'?: boolean;
  /**
   * Broad MacOS compatibility
   *
   * Whether or not on macOS, when build hooks have set the infer_tag build data, the wheel name should signal broad support rather than specific versions for newer SDK versions.
   *
   * @default true
   */
  'macos-max-compat'?: boolean;
  /**
   * Broad file selection
   *
   * Whether or not to suppress the error when one has not defined any file selection options and all heuristics have failed to determine what to ship
   *
   * @default false
   */
  'broad-selection'?: boolean;
  [k: string]: unknown | undefined;
};
/**
 * List of relative paths to directories or files to include, preventing directory traversal from project root. This option overrides any include patterns.
 */
export type OnlyIncludeSpecificPaths = string[];
/**
 * Rewrite relative paths
 */
export type TargetSources =
  | {
      [k: string]: string | undefined;
    }
  | string[];

/**
 * Metadata for the project
 */
export interface Metadata {
  /**
   * Whether to allow direct references
   */
  'allow-direct-references'?: boolean;
  /**
   * Whether to allow ambiguous features
   */
  'allow-ambiguous-features'?: boolean;
  hooks?: MetadataHookPlugins;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for plugin hooks that allow for the modification of project metadata after it has been loaded
 */
export interface MetadataHookPlugins {
  [k: string]: unknown | undefined;
}
/**
 * Environment collector plugin configuration
 */
export interface CollectorEnv {
  collectors?: Collectors;
  /**
   * Required environment collectors for automatic management
   */
  requires?: string[];
  [k: string]: unknown | undefined;
}
/**
 * Custom environment collectors
 */
export interface Collectors {
  [k: string]:
    | {
        [k: string]: unknown | undefined;
      }
    | undefined;
}
/**
 * Dictionary of environments
 */
export interface Envs {
  [k: string]: Env | undefined;
}
export interface Env {
  /**
   * Template environment to inherit from. Set to own name to make self referential (disable inheritance from “default”)
   *
   * @default "default"
   */
  template?: string;
  /**
   * Make the environment self-referential and skip project install
   *
   * @default false
   */
  detached?: boolean;
  /**
   * List of dependencies to install in the environment
   */
  dependencies?: string[];
  /**
   * List of extra dependencies to install in the environment in addition to the template environment’s dependencies
   */
  'extra-dependencies'?: string[];
  /**
   * Features (extras)
   *
   * List of optional dependency groups (extras) to install
   */
  features?: string[];
  /**
   * List of dependency groups from the `[dependency-groups]` table to install
   */
  'dependency-groups'?: string[];
  /**
   * Whether to install the project in development mode
   *
   * @default true
   */
  'dev-mode'?: boolean;
  /**
   * Whether to skip installing the project
   *
   * @default false
   */
  'skip-install'?: boolean;
  'env-vars'?: EnvironmentVariables;
  /**
   * Environment variable include
   *
   * Glob patterns of environment variables to include
   */
  'env-include'?: string[];
  /**
   * Environment variable exclude
   *
   * Glob patterns of environment variables to exclude
   */
  'env-exclude'?: string[];
  scripts?: Scripts;
  /**
   * List of commands to run before installing the project
   */
  'pre-install-commands'?: string[];
  /**
   * List of commands to run after installing the project
   */
  'post-install-commands'?: string[];
  /**
   * Python version
   *
   * Python version to use or an absolute path to a python interpreter
   */
  python?: string;
  platforms?: Platforms;
  /**
   * Description of the environment for the `env show` command
   */
  description?: string;
  /**
   * Type of environment. Without plugins, the only supported type is "virtual"
   *
   * @default "virtual"
   */
  type?: string;
  matrix?: Matrix;
  /**
   * Format string for matrix names, supporting {variable} and {value} placeholders
   *
   * @default "{value}"
   */
  'matrix-name-format'?: string;
  overrides?: Overrides;
  /**
   * Required environment plugins
   */
  requires?: string[];
  /**
   * Whether to generate a PEP 751 lockfile whenever the environment is created or its dependencies change. Defaults to the global `lock-envs` setting
   */
  locked?: boolean;
  /**
   * Dependency locker plugin to use, overriding the global `locker` setting. Defaults to `uv` when the environment uses UV, otherwise `pip`
   */
  locker?: string;
  /**
   * Path of the lockfile relative to the project root. Defaults to `pylock.toml` for the `default` environment and `pylock.<ENV_NAME>.toml` for all others
   */
  'lock-filename'?: string;
  sources?: Sources;
  workspace?: Workspace;
  /**
   * @default "pip"
   */
  installer?: Installer;
  /**
   * For the `virtual` environment type: an explicit path to the virtual environment, absolute or relative to the project root
   */
  path?: string;
  /**
   * For the `virtual` environment type: whether to give the virtual environment access to the system `site-packages` directory
   *
   * @default false
   */
  'system-packages'?: boolean;
  /**
   * @default ["external","internal"]
   */
  'python-sources'?: PythonSources;
  [k: string]: unknown | undefined;
}
/**
 * Environment variables to set
 */
export interface EnvironmentVariables {
  [k: string]: string | undefined;
}
/**
 * Dictionary of scripts to run
 */
export interface Scripts {
  [k: string]: string | string[] | undefined;
}
/**
 * Overrides depending on things like platform, matrix variables, or environment variables
 */
export interface Overrides {
  platform?: {
    linux?: Override;
    windows?: Override;
    macos?: Override;
  };
  [k: `${string}env${string}` | `${string}matrix${string}` | `${string}name${string}`]:
    | {
        [k: string]: Override | undefined;
      }
    | undefined;
  [k: string]: unknown | undefined;
}
/**
 * Redirect dependencies, by name, to alternative origins at install time
 */
export interface Sources {
  [k: string]: Source | undefined;
}
/**
 * Workspace members to install into the environment
 */
export interface Workspace {
  /**
   * Paths or glob patterns of workspace members, relative to the project root
   */
  members?: (
    | string
    | {
        path: string;
        /**
         * Optional dependencies (extras) of the member to install
         */
        features?: string[];
        [k: string]: unknown | undefined;
      }
  )[];
  /**
   * Glob patterns of paths to exclude from the workspace members
   */
  exclude?: string[];
  [k: string]: unknown | undefined;
}
/**
 * Build targets
 */
export interface BuildTargets {
  wheel?: WheelTarget;
  [k: string]: Target | WheelTarget | undefined;
}
export interface Target {
  /**
   * @default false
   */
  'ignore-vcs'?: IgnoreVCSInFileSelection;
  include?: IncludeFiles;
  exclude?: ExcludeFiles;
  artifacts?: ArtifactFiles;
  'only-include'?: OnlyIncludeSpecificPaths;
  hooks?: BuildHookPlugins;
  /**
   * Additional dependencies to install in the environment
   */
  dependencies?: string[];
  /**
   * Whether to install the project’s runtime dependencies
   *
   * @default false
   */
  'require-runtime-dependencies'?: boolean;
  /**
   * Required runtime features
   *
   * A list of the project’s runtime features to install
   */
  'require-runtime-features'?: string[];
  /**
   * List of versions to build
   */
  versions?: string[];
  /**
   * List of packages to build
   */
  packages?: string[];
  'force-include'?: ForceInclude;
  /**
   * Whether to only include non-artifact files in packages
   */
  'only-packages'?: boolean;
  sources?: TargetSources;
  /**
   * Whether or not to suppress the error when one has not defined any file selection options and all heuristics have failed to determine what to ship
   *
   * @default false
   */
  'bypass-selection'?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for plugin hooks that will be executed at various stages of the build process
 */
export interface BuildHookPlugins {
  [k: string]: BuildHook | undefined;
}
export interface BuildHook {
  /**
   * Additional dependencies installed in the build environment
   */
  dependencies?: string[];
  /**
   * Whether to install the project’s runtime dependencies
   *
   * @default false
   */
  'require-runtime-dependencies'?: boolean;
  /**
   * Required runtime features
   *
   * A list of the project’s runtime features to install
   */
  'require-runtime-features'?: string[];
  /**
   * Conditional execution
   *
   * Whether to enable current hook (disable to control activation using environment variables)
   *
   * @default true
   */
  'enable-by-default'?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Whether to force include files
 */
export interface ForceInclude {
  [k: string]: string | undefined;
}
/**
 * A mapping similar to the forced inclusion option corresponding to data that will be installed globally in a given Python environment, usually under sys.prefix
 */
export interface SharedData {
  [k: string]: string | undefined;
}
/**
 * A mapping similar to the forced inclusion option corresponding to extra metadata that will be shipped in a directory named extra_metadata
 */
export interface ExtraMetadata {
  [k: string]: string | undefined;
}
/**
 * Version configuration
 */
export interface Version {
  /**
   * A relative path to a file containing the project version
   */
  path?: string;
  /**
   * A regex pattern to extract the version
   */
  pattern?: string;
  /**
   * A Python expression that will be evaluated in the context of the loaded file to return the version
   */
  expression?: string;
  /**
   * A list of relative paths to directories that will be prepended to Python's search path
   */
  'search-paths'?: string[];
  /**
   * A source to use for retrieving and updating the version.
   */
  source?: string;
  [k: string]: unknown | undefined;
}
/**
 * Publish configuration
 */
export interface Publish {
  index?: PublishIndex;
  [k: string]: unknown | undefined;
}
/**
 * Publishing index configuration
 */
export interface PublishIndex {
  /**
   * Confirmation
   *
   * Ask for confirmation when publishing to index
   *
   * @default false
   */
  disable?: boolean;
  repos?: Repositories;
  [k: string]: unknown | undefined;
}
/**
 * Define named repositories to publish to
 */
export interface Repositories {
  main?: never;
  test?: never;
  [k: string]:
    | {
        url?: string;
        [k: string]: unknown | undefined;
      }
    | undefined;
}
