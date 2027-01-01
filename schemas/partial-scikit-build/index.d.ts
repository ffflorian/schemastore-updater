/* eslint-disable */

export type Generate = (
  | {
      /**
       * The path (relative to platlib) for the file to generate.
       */
      path: string;
      /**
       * The template string to use for the file.
       */
      template: string;
      /**
       * The place to put the generated file.
       *
       * @default "install"
       */
      location?: 'install' | 'build' | 'source';
      'template-path'?: never;
    }
  | {
      /**
       * The path (relative to platlib) for the file to generate.
       */
      path: string;
      /**
       * The path to the template file. If empty, a template must be set.
       */
      'template-path': string;
      /**
       * The place to put the generated file.
       *
       * @default "install"
       */
      location?: 'install' | 'build' | 'source';
      template?: never;
    }
)[];
export type Inherit = 'none' | 'append' | 'prepend';

/**
 * Scikit-build-core's settings.
 */
export interface PartialScikitBuild {
  cmake?: Cmake;
  ninja?: Ninja;
  logging?: Logging;
  sdist?: Sdist;
  wheel?: Wheel;
  backport?: Backport;
  editable?: Editable;
  build?: Build;
  install?: Install;
  generate?: Generate;
  messages?: Messages;
  search?: Search;
  metadata?: PartialScikitBuildMetadata;
  env?: Env;
  'format-keys'?: FormatKeys;
  /**
   * Strictly check all config options.
   *
   * @default true
   */
  'strict-config'?: boolean;
  /**
   * Enable early previews of features not finalized yet.
   *
   * @default false
   */
  experimental?: boolean;
  /**
   * If set, this will provide a method for backward compatibility.
   */
  'minimum-version'?: string;
  /**
   * The CMake build directory. Defaults to a unique temporary directory.
   *
   * @default ""
   */
  'build-dir'?: string;
  /**
   * Declare package-specific config-settings, settable via `-C name=value` or a bound environment variable.
   */
  'config-setting'?: {
    /**
     * This interface was referenced by `PartialScikitBuild`'s JSON-Schema definition
     * via the `patternProperty` "^[A-Za-z0-9_-]+(\.[A-Za-z0-9_-]+)+$".
     */
    [k: string]:
      | {
          /**
           * A description of the setting.
           *
           * @default ""
           */
          help?: string;
          /**
           * The type of the setting.
           *
           * @default "str"
           */
          type?: 'str' | 'bool';
          /**
           * The value used when the setting is not passed; must match the type.
           */
          default?: string | boolean;
          /**
           * An environment variable also read for this setting; it takes precedence over `-C`.
           */
          env?: string;
        }
      | undefined;
  };
  /**
   * A list of overrides to apply to the settings, based on the `if` selector.
   */
  overrides?: {
    if: {
      /**
       * The version of scikit-build-version. Takes a specifier set.
       */
      'scikit-build-version'?: string;
      /**
       * The two-digit Python version. Takes a specifier set.
       */
      'python-version'?: string;
      /**
       * The value of `sys.implementation.name`. Takes a regex
       */
      'implementation-name'?: string;
      /**
       * Derived from `sys.implementation.version`, following PEP 508. Takes a specifier set.
       */
      'implementation-version'?: string;
      /**
       * The value of `sys.platform`. Takes a regex.
       */
      'platform-system'?: string;
      /**
       * The value of `platform.machine()`. Takes a regex.
       */
      'platform-machine'?: string;
      /**
       * The value of `platform.node()`. Takes a regex.
       */
      'platform-node'?: string;
      /**
       * The state of the build, one of `sdist`, `wheel`, `editable`, `metadata_wheel`, and `metadata_editable`. Takes a regex.
       */
      state?: string;
      /**
       * Whether the build is from an sdist.
       */
      'from-sdist'?: boolean;
      /**
       * Matches if the build fails. A build will be retried if there is at least one matching override with this set to true.
       */
      failed?: boolean;
      /**
       * The version of CMake found on the system. Takes a specifier set.
       */
      'system-cmake'?: string;
      /**
       * Whether a cmake wheel is known to be provided for this system.
       */
      'cmake-wheel'?: boolean;
      /**
       * A sorted string of the abi flags. Takes a regex.
       */
      'abi-flags'?: string;
      /**
       * A table of environment variables mapped to either string regexs, or booleans. Valid 'truthy' environment variables are case insensitive `true`, `on`, `yes`, `y`, `t`, or a number more than 0.
       */
      env?: {
        [k: string]: string | boolean | undefined;
      };
      /**
       * A table of declared config-settings (tool.scikit-build.config-setting) mapped to either string regexs, or booleans. Matches the resolved value (env var, `-C`, or default).
       */
      'config-setting'?: {
        [k: string]: string | boolean | undefined;
      };
      any?: IfOverrides;
      not?: IfOverrides;
    };
    inherit?: {
      cmake?: {
        /**
         * @default "none"
         */
        args?: Inherit;
        /**
         * @default "none"
         */
        define?: Inherit;
        /**
         * @default "none"
         */
        'build-type'?: Inherit;
        /**
         * @default "none"
         */
        targets?: Inherit;
      };
      sdist?: {
        /**
         * @default "none"
         */
        include?: Inherit;
        /**
         * @default "none"
         */
        exclude?: Inherit;
        /**
         * @default "none"
         */
        'force-include'?: Inherit;
      };
      wheel?: {
        /**
         * @default "none"
         */
        packages?: Inherit;
        /**
         * @default "none"
         */
        'license-files'?: Inherit;
        /**
         * @default "none"
         */
        exclude?: Inherit;
        /**
         * @default "none"
         */
        tags?: Inherit;
        /**
         * @default "none"
         */
        'force-include'?: Inherit;
      };
      build?: {
        /**
         * @default "none"
         */
        'tool-args'?: Inherit;
        /**
         * @default "none"
         */
        targets?: Inherit;
        /**
         * @default "none"
         */
        requires?: Inherit;
      };
      install?: {
        /**
         * @default "none"
         */
        components?: Inherit;
        /**
         * @default "none"
         */
        targets?: Inherit;
      };
    };
    cmake?: Cmake;
    ninja?: Ninja;
    logging?: Logging;
    sdist?: Sdist;
    wheel?: Wheel;
    backport?: Backport;
    editable?: Editable;
    build?: Build;
    install?: Install;
    generate?: Generate;
    messages?: Messages;
    search?: Search;
    metadata?: PartialScikitBuildMetadata;
    env?: Env;
    'format-keys'?: FormatKeys;
    /**
     * Strictly check all config options.
     *
     * @default true
     */
    'strict-config'?: boolean;
    /**
     * Enable early previews of features not finalized yet.
     *
     * @default false
     */
    experimental?: boolean;
    /**
     * If set, this will provide a method for backward compatibility.
     */
    'minimum-version'?: string;
    /**
     * The CMake build directory. Defaults to a unique temporary directory.
     *
     * @default ""
     */
    'build-dir'?: string;
    /**
     * Experimental wheel variant label to build, from ``[variant.variants]``.
     */
    'variant-label'?: string;
    /**
     * Immediately fail the build. This cannot be set in the static ``[tool.scikit-build]`` table; use it in an override, config-settings, or an environment variable.
     */
    fail?: boolean;
  }[];
}
export interface Cmake {
  /**
   * DEPRECATED in 0.8; use version instead.
   * @deprecated
   */
  'minimum-version'?: string;
  /**
   * The versions of CMake to allow as a python-compatible specifier.
   */
  version?: string;
  /**
   * A list of args to pass to CMake when configuring the project.
   */
  args?: string[];
  /**
   * A table of defines to pass to CMake when configuring the project. Additive.
   */
  define?: {
    /**
     * This interface was referenced by `Cmake`'s JSON-Schema definition
     * via the `patternProperty` ".+".
     */
    [k: string]:
      | string
      | boolean
      | string[]
      | {
          env: string;
          default?: string | boolean | string[];
          'config-setting'?: never;
        }
      | {
          /**
           * The declared config-setting name whose resolved value this define takes; the define is dropped when unset.
           */
          'config-setting': string;
          default?: never;
          env?: never;
        }
      | undefined;
  };
  /**
   * DEPRECATED in 0.10, use build.verbose instead.
   * @deprecated
   */
  verbose?: boolean;
  /**
   * The build type to use when building the project.
   *
   * @default "Release"
   */
  'build-type'?: string | string[];
  /**
   * The source directory to use when building the project.
   *
   * @default "."
   */
  'source-dir'?: string;
  /**
   * DEPRECATED in 0.10; use build.targets instead.
   * @deprecated
   */
  targets?: string[];
  /**
   * The CMAKE_TOOLCHAIN_FILE / --toolchain used for cross-compilation.
   */
  'toolchain-file'?: string;
  /**
   * Discard any cached CMake configuration and configure from scratch, like ``cmake --fresh``.
   *
   * @default false
   */
  fresh?: boolean;
  /**
   * Do not pass the current environment's python hints such as ``Python_EXECUTABLE``.
   *
   * @default true
   */
  'python-hints'?: boolean;
}
export interface Ninja {
  /**
   * DEPRECATED in 0.8; use version instead.
   * @deprecated
   */
  'minimum-version'?: string;
  /**
   * The versions of Ninja to allow.
   *
   * @default ">=1.5"
   */
  version?: string;
  /**
   * Use Make as a fallback if a suitable Ninja executable is not found.
   *
   * @default true
   */
  'make-fallback'?: boolean;
}
export interface Logging {
  /**
   * The logging level to display.
   *
   * @default "WARNING"
   */
  level?: 'NOTSET' | 'DEBUG' | 'INFO' | 'WARNING' | 'ERROR' | 'CRITICAL';
}
export interface Sdist {
  /**
   * Files to include in the SDist even if they are skipped by default. Supports gitignore syntax.
   */
  include?: string[];
  /**
   * Files to exclude from the SDist even if they are included by default. Supports gitignore syntax.
   */
  exclude?: string[];
  /**
   * Method to use to compute the files to include and exclude.
   */
  'inclusion-mode'?: 'classic' | 'default' | 'manual' | 'explicit';
  /**
   * Try to build a reproducible distribution.
   *
   * @default true
   */
  reproducible?: boolean;
  /**
   * If set to True, CMake will be run before building the SDist.
   *
   * @default false
   */
  cmake?: boolean;
  /**
   * Force-include files into the SDist.
   */
  'force-include'?: {
    /**
     * This interface was referenced by `Sdist`'s JSON-Schema definition
     * via the `patternProperty` ".+".
     */
    [k: string]: string | undefined;
  };
  /**
   * Which symlinks to resolve in the SDist, storing the target's contents instead.
   */
  'resolve-symlinks'?: 'all' | 'external' | 'none' | 'classic' | 'error';
}
export interface Wheel {
  /**
   * A list of packages to auto-copy into the wheel.
   */
  packages?:
    | string[]
    | {
        /**
         * This interface was referenced by `Wheel`'s JSON-Schema definition
         * via the `patternProperty` ".+".
         */
        [k: string]: string | undefined;
      };
  /**
   * The Python version tag used in the wheel file.
   *
   * @default ""
   */
  'py-api'?: string;
  /**
   * Fill out extra tags that are not required.
   *
   * @default false
   */
  'expand-macos-universal-tags'?: boolean;
  /**
   * The CMake install prefix relative to the platlib wheel path.
   *
   * @default ""
   */
  'install-dir'?: string;
  /**
   * A list of license files to include in the wheel. Supports glob patterns.
   */
  'license-files'?: string[];
  /**
   * Run CMake as part of building the wheel.
   *
   * @default true
   */
  cmake?: boolean;
  /**
   * Target the platlib or the purelib.
   */
  platlib?: boolean;
  /**
   * A set of patterns to exclude from the wheel.
   */
  exclude?: string[];
  /**
   * The build tag to use for the wheel. If empty, no build tag is used.
   *
   * @default ""
   */
  'build-tag'?: string;
  /**
   * Wheel tags to manually force, {interpreter}-{abi}-{platform} format.
   */
  tags?: string[];
  /**
   * Force-include files into the wheel.
   */
  'force-include'?: {
    /**
     * This interface was referenced by `Wheel`'s JSON-Schema definition
     * via the `patternProperty` ".+".
     */
    [k: string]: string | undefined;
  };
  /**
   * Try to build a reproducible wheel.
   *
   * @default false
   */
  reproducible?: boolean;
}
export interface Backport {
  /**
   * If CMake is less than this value, backport a copy of FindPython.
   *
   * @default "3.26.1"
   */
  'find-python'?: string;
}
export interface Editable {
  /**
   * Select the editable mode to use.
   *
   * @default "redirect"
   */
  mode?: 'redirect' | 'inplace';
  /**
   * Turn on verbose output for the editable mode rebuilds.
   *
   * @default true
   */
  verbose?: boolean;
  /**
   * Rebuild the project when the package is imported.
   */
  rebuild?: boolean;
  /**
   * Install editables into this persistent tree instead of the wheel.
   *
   * @default ""
   */
  'rebuild-dir'?: string;
}
export interface Build {
  /**
   * Extra args to pass directly to the builder in the build step.
   */
  'tool-args'?: string[];
  /**
   * The build targets to use when building the project.
   */
  targets?: string[];
  /**
   * Verbose printout when building.
   *
   * @default false
   */
  verbose?: boolean;
  /**
   * Additional ``build-system.requires``.
   */
  requires?: string[];
}
export interface Install {
  /**
   * The components to install.
   */
  components?: string[];
  /**
   * Build targets to run during the install step via ``cmake --build --target``.
   */
  targets?: string[];
  /**
   * Whether to strip the binaries.
   */
  strip?: boolean;
}
export interface Messages {
  /**
   * A message to print after a build failure.
   *
   * @default ""
   */
  'after-failure'?: string;
  /**
   * A message to print after a successful build.
   *
   * @default ""
   */
  'after-success'?: string;
}
export interface Search {
  /**
   * Add the python build environment site_packages folder to the CMake prefix paths.
   *
   * @default true
   */
  'site-packages'?: boolean;
}
/**
 * List dynamic metadata fields and hook locations in this table.
 */
export interface PartialScikitBuildMetadata {
  version?: Metadata;
  description?: Metadata;
  license?: Metadata;
  readme?: Metadata;
  'requires-python'?: Metadata;
  dependencies?: Metadata;
  'optional-dependencies'?: Metadata;
  entrypoints?: Metadata;
  authors?: Metadata;
  maintainers?: Metadata;
  urls?: Metadata;
  classifiers?: Metadata;
  keywords?: Metadata;
  scripts?: Metadata;
  'gui-scripts'?: Metadata;
}
export interface Metadata {
  provider?: string;
  'provider-path'?: string;
  [k: string]: unknown | undefined;
}
/**
 * A table of environment variables to set for the CMake subprocesses.
 */
export interface Env {
  /**
   * This interface was referenced by `Env`'s JSON-Schema definition
   * via the `patternProperty` ".+".
   */
  [k: string]:
    | string
    | {
        env?: string;
        default?: string;
        /**
         * @default false
         */
        force?: boolean;
      }
    | undefined;
}
/**
 * A table of extra variables for the formatted fields.
 */
export interface FormatKeys {
  /**
   * This interface was referenced by `FormatKeys`'s JSON-Schema definition
   * via the `patternProperty` ".+".
   */
  [k: string]:
    | string
    | {
        /**
         * The declared config-setting name whose resolved value this key takes.
         */
        'config-setting': string;
        /**
         * The value used when the config-setting has no value.
         */
        default?: string;
      }
    | undefined;
}
export interface IfOverrides {
  /**
   * The version of scikit-build-version. Takes a specifier set.
   */
  'scikit-build-version'?: string;
  /**
   * The two-digit Python version. Takes a specifier set.
   */
  'python-version'?: string;
  /**
   * The value of `sys.implementation.name`. Takes a regex
   */
  'implementation-name'?: string;
  /**
   * Derived from `sys.implementation.version`, following PEP 508. Takes a specifier set.
   */
  'implementation-version'?: string;
  /**
   * The value of `sys.platform`. Takes a regex.
   */
  'platform-system'?: string;
  /**
   * The value of `platform.machine()`. Takes a regex.
   */
  'platform-machine'?: string;
  /**
   * The value of `platform.node()`. Takes a regex.
   */
  'platform-node'?: string;
  /**
   * The state of the build, one of `sdist`, `wheel`, `editable`, `metadata_wheel`, and `metadata_editable`. Takes a regex.
   */
  state?: string;
  /**
   * Whether the build is from an sdist.
   */
  'from-sdist'?: boolean;
  /**
   * Matches if the build fails. A build will be retried if there is at least one matching override with this set to true.
   */
  failed?: boolean;
  /**
   * The version of CMake found on the system. Takes a specifier set.
   */
  'system-cmake'?: string;
  /**
   * Whether a cmake wheel is known to be provided for this system.
   */
  'cmake-wheel'?: boolean;
  /**
   * A sorted string of the abi flags. Takes a regex.
   */
  'abi-flags'?: string;
  /**
   * A table of environment variables mapped to either string regexs, or booleans. Valid 'truthy' environment variables are case insensitive `true`, `on`, `yes`, `y`, `t`, or a number more than 0.
   */
  env?: {
    [k: string]: string | boolean | undefined;
  };
  /**
   * A table of declared config-settings (tool.scikit-build.config-setting) mapped to either string regexs, or booleans. Matches the resolved value (env var, `-C`, or default).
   */
  'config-setting'?: {
    [k: string]: string | boolean | undefined;
  };
}
