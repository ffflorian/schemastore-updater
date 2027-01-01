/* eslint-disable */

export type DevDependency = string;
export type DevDependencyGroup = DevDependency[];
/**
 * A UTC date, an RFC 3339 timestamp, or a duration before now in days, hours or weeks
 */
export type ExcludeNewer = string;
/**
 * Options that can be applied to a PDM command
 */
export type CommandOptions = string[];
export type EnvFile =
  | {
      /**
       * Path to a file with env vars. Existing vars will be overwritten
       */
      override?: string;
      additionalProperties?: never;
      [k: string]: unknown | undefined;
    }
  | string;
/**
 * Working directory for the script. Relative paths are resolved against the project root.
 */
export type ScriptWorkingDir = string;
/**
 * Load the site-packages of the selected interpreter into `sys.path` when running the script.
 */
export type ScriptSitePackages = boolean;
/**
 * PDM script definition
 */
export type PdmScript =
  | {
      /**
       * Call to a python callable
       */
      call: string;
      env?: EnvVars;
      env_file?: EnvFile;
      help?: ScriptHelp;
      working_dir?: ScriptWorkingDir;
      /**
       * @default false
       */
      site_packages?: ScriptSitePackages;
      cmd?: never;
      composite?: never;
      keep_going?: never;
      shell?: never;
    }
  | {
      /**
       * Command that can be run from PDM's environment
       */
      cmd: string | string[];
      env?: EnvVars;
      env_file?: EnvFile;
      help?: ScriptHelp;
      working_dir?: ScriptWorkingDir;
      /**
       * @default false
       */
      site_packages?: ScriptSitePackages;
      call?: never;
      composite?: never;
      keep_going?: never;
      shell?: never;
    }
  | {
      /**
       * Command that will be run in a shell environment
       */
      shell: string;
      env?: EnvVars;
      env_file?: EnvFile;
      help?: ScriptHelp;
      working_dir?: ScriptWorkingDir;
      /**
       * @default false
       */
      site_packages?: ScriptSitePackages;
      call?: never;
      cmd?: never;
      composite?: never;
      keep_going?: never;
    }
  | {
      /**
       * List of PDM scripts that should be run with this script
       */
      composite: string[];
      env?: EnvVars;
      env_file?: EnvFile;
      help?: ScriptHelp;
      working_dir?: ScriptWorkingDir;
      /**
       * @default false
       */
      site_packages?: ScriptSitePackages;
      /**
       * continue the execution of the remaining scripts after a failure
       */
      keep_going?: boolean;
      call?: never;
      cmd?: never;
      shell?: never;
    }
  | string;
/**
 * Help text for the script
 */
export type ScriptHelp = string;
/**
 * Path pattern specifications for build.wheel-data
 */
export type WheelDataArray = (
  | {
      /**
       * Path pattern of included files
       */
      path: string;
      /**
       * If specified, the relative paths of the matched files will be calculated based on this directory, otherwise the files will be flattened and installed directly under the scheme directory
       */
      'relative-to'?: string;
    }
  | string
)[];
export type Selector = FnmatchFilter | FnmatchFilter[];
/**
 * A Unix filename pattern filter
 */
export type FnmatchFilter = string;

export interface PartialPdm {
  /**
   * Whether the project needs to be distributed
   *
   * @default true
   */
  distribution?: boolean;
  /**
   * Ignore package resolution warnings for packages matching the given patterns (PDM v2.10.0)
   */
  ignore_package_warnings?: string[];
  /**
   * Development dependencies
   */
  'dev-dependencies'?: {
    /**
     * The default dev dependencies
     */
    dev?: DevDependencyGroup;
    [k: string]: DevDependencyGroup | undefined;
  };
  /**
   * Configuration related to package resolution
   */
  resolution?: {
    /**
     * Whether to allow the use of pre-releases when resolving packages
     *
     * @default false
     */
    'allow-prereleases'?: boolean;
    /**
     * Package names to be excluded from the resolution result
     */
    excludes?: string[];
    /**
     * Whether PDM prefers package sources by order
     *
     * @default false
     */
    'respect-source-order'?: boolean;
    /**
     * Resolution overrides for forcing specific dependency versions
     */
    overrides?: {
      /**
       * Dependency version to be used. Can be a version range or an absolute url to a wheel file
       */
      [k: string]: string | undefined;
    };
    /**
     * Ignore package files uploaded after this date
     */
    'exclude-newer'?: ExcludeNewer;
    /**
     * Values of `exclude-newer` for specific packages. `false` disables the cutoff for a package
     */
    'exclude-newer-override'?: {
      [k: string]: ExcludeNewer | false | undefined;
    };
    /**
     * Whether to check if the lock file is up to date from its recorded inputs instead of a content hash
     *
     * @default false
     */
    lock_inputs?: boolean;
  };
  /**
   * Configuration of the lock file
   */
  lock?: {
    /**
     * Format of the lock file. Takes precedence over `pdm config lock.format`
     */
    format?: 'pdm' | 'pylock';
    /**
     * Environments to resolve and merge into the lock file
     *
     * Items: An environment to lock for
     */
    targets?: {
      /**
       * Platform specifier
       */
      platform?: string;
      /**
       * Python version specifier. Defaults to `requires-python` of the project
       */
      'requires-python'?: string;
      /**
       * Python implementation
       */
      implementation?: string;
      /**
       * Whether to lock for free-threaded Python
       *
       * @default false
       */
      'gil-disabled'?: boolean;
    }[];
  };
  /**
   * Default options applied to a PDM command
   */
  options?: {
    add?: CommandOptions;
    build?: CommandOptions;
    cache?: CommandOptions;
    completion?: CommandOptions;
    config?: CommandOptions;
    export?: CommandOptions;
    fix?: CommandOptions;
    import?: CommandOptions;
    info?: CommandOptions;
    init?: CommandOptions;
    install?: CommandOptions;
    list?: CommandOptions;
    lock?: CommandOptions;
    publish?: CommandOptions;
    remove?: CommandOptions;
    run?: CommandOptions;
    search?: CommandOptions;
    self?: CommandOptions;
    show?: CommandOptions;
    sync?: CommandOptions;
    update?: CommandOptions;
    use?: CommandOptions;
    venv?: CommandOptions;
    [k: string]: CommandOptions | undefined;
  };
  /**
   * List of PDM plugins required for this project
   */
  plugins?: string[];
  /**
   * Sources used for package resolution
   */
  source?: PackageSource[];
  /**
   * Definition of PDM scripts
   */
  scripts?: {
    /**
     * Shared options for all scripts
     * https://pdm-project.org/latest/usage/scripts/#shared-options
     */
    _?: {
      env?: EnvVars;
      env_file?: EnvFile;
      working_dir?: ScriptWorkingDir;
      /**
       * @default false
       */
      site_packages?: ScriptSitePackages;
    };
    post_init?: PdmScript;
    pre_install?: PdmScript;
    post_install?: PdmScript;
    pre_lock?: PdmScript;
    post_lock?: PdmScript;
    pre_build?: PdmScript;
    post_build?: PdmScript;
    pre_publish?: PdmScript;
    post_publish?: PdmScript;
    pre_script?: PdmScript;
    post_script?: PdmScript;
    pre_run?: PdmScript;
    post_run?: PdmScript;
    [k: string]:
      | PdmScript
      | {
          env?: EnvVars;
          env_file?: EnvFile;
          working_dir?: ScriptWorkingDir;
          /**
           * @default false
           */
          site_packages?: ScriptSitePackages;
        }
      | undefined;
  };
  /**
   * Dynamic version options for PDM-backend
   */
  version?: {
    /**
     * Dynamic version source
     */
    source: 'file' | 'scm' | 'call';
    /**
     * Path to python file to read version from (file source)
     */
    path?: string;
    /**
     * Python regular expression whose first capture group contains the version (file source)
     */
    pattern?: string;
    /**
     * Specify a default version to be used when building from a source tree where SCM is not available (since pdm-backend v2.2.0)
     */
    fallback_version?: string;
    /**
     * Filters the set of tags which are considered as candidates to capture your project's version (scm source)
     */
    tag_filter?: string;
    /**
     * Regex for reading version from source control tag (scm source)
     */
    tag_regex?: string;
    /**
     * Used to customize the format of the version string (since pdm-backend v2.2.0)
     */
    version_format?: string;
    /**
     * Python callable for reading version
     */
    getter?: string;
    /**
     * File path a generated version should be written to
     */
    write_to?: string;
    /**
     * Template to use for generated version file
     */
    write_template?: string;
  };
  /**
   * Configuration related to the build process with pdm-backend
   */
  build?: {
    /**
     * Path patterns of files to be included in the package
     */
    includes?: string[];
    /**
     * Path patterns of files to be excluded from package
     */
    excludes?: string[];
    /**
     * Path patterns of files that are needed for building but not meant to be copied to the site-packages directory
     */
    'source-includes'?: string[];
    /**
     * Directory where packages are located. The default value is src if src/ is found and . otherwise
     */
    'package-dir'?: string;
    /**
     * Python file that should be run before every build
     *
     * @default "pdm_build.py"
     */
    'custom-hook'?: string;
    /**
     * Whether to auto-generate setup.py and run setuptools with it. Useful for building C extensions
     *
     * @default false
     */
    'run-setuptools'?: boolean;
    /**
     * Whether builds should be platform specific
     */
    'is-purelib'?: boolean;
    /**
     * Format of editable wheels
     *
     * @default "path"
     */
    'editable-backend'?: 'path' | 'editables';
    /**
     * Configuration for additional files to be written to a user's site-packages directory
     */
    'wheel-data'?: {
      scripts?: WheelDataArray;
      purelib?: WheelDataArray;
      platlib?: WheelDataArray;
      include?: WheelDataArray;
      platinclude?: WheelDataArray;
      data?: WheelDataArray;
    };
  };
  /**
   * Files to export with pdm-autoexport when the lock file changes
   */
  autoexport?: {
    /**
     * Path to the exported file
     */
    filename: string;
    /**
     * Dependency groups to export
     *
     * @default ["default"]
     */
    groups?: [string, ...string[]];
    /**
     * Output format for pdm export
     *
     * @default "requirements"
     */
    format?: string;
    /**
     * Omit hashes from the exported requirements
     *
     * @default false
     */
    'without-hashes'?: boolean;
    /**
     * Read dependencies from pyproject.toml instead of the lock file
     *
     * @default false
     */
    pyproject?: boolean;
    [k: string]: unknown | undefined;
  }[];
  dockerize?: PartialPdmDockerize;
  /**
   * Configuration of the workspace (experimental)
   */
  workspace?: {
    /**
     * Paths or glob patterns of the member projects, relative to the root project
     */
    members?: string[];
  };
}
/**
 * Package source
 */
export interface PackageSource {
  /**
   * Name of the package source
   */
  name: string;
  /**
   * HTTP url for the package source. Can be left out if the index is in the global PDM configuration
   */
  url?: string;
  /**
   * Whether to verify certificates when using the package source
   */
  verify_ssl?: boolean;
  /**
   * Username for the package source
   */
  username?: string;
  /**
   * Password for the package source
   */
  password?: string;
  /**
   * index or find_links
   *
   * @default "index"
   */
  type?: 'index' | 'find_links';
  /**
   * Glob patterns of packages that should not be used from this source. Ignored if include_packages configuration is present
   */
  exclude_packages?: string[];
  /**
   * Glob patterns of the only packages that should be used from this source
   */
  include_packages?: string[];
}
/**
 * Environment variables applied when running the script
 */
export interface EnvVars {
  [k: string]: string | undefined;
}
export interface PartialPdmDockerize {
  /**
   * fnmatch filter patterns for included PDM scripts
   */
  include?: Selector;
  /**
   * fnmatch filter patterns for excluded PDM scripts
   */
  exclude?: Selector;
  /**
   * fnmatch filter patterns for included binaries
   */
  include_bins?: Selector;
  /**
   * fnmatch filter patterns for excluded binaries
   */
  exclude_bins?: Selector;
  /**
   * Path to a file with environment variables
   */
  env_file?: string;
  /**
   * Environment variables applied when running the script
   */
  env?: {
    [k: string]: string | undefined;
  };
}
