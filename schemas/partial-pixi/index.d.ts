/* eslint-disable */

/**
 * The authors of the project. Can be a list of strings or { workspace = true } to inherit from workspace
 */
export type Authors = string[] | WorkspaceInheritance;
/**
 * The condition under which this match spec applies. Use a package string, `{ all = [...] }`, `{ any = [...] }`, or `{ package = ..., version = ..., build = ... }`.
 */
export type When =
  | string
  | (WhenAll & {
      any?: never;
      build?: never;
      'build-number'?: never;
      extras?: never;
      'file-name'?: never;
      flags?: never;
      license?: never;
      'license-family'?: never;
      package?: never;
      subdir?: never;
      'track-features'?: never;
      version?: never;
    })
  | (WhenAny & {
      all?: never;
      build?: never;
      'build-number'?: never;
      extras?: never;
      'file-name'?: never;
      flags?: never;
      license?: never;
      'license-family'?: never;
      package?: never;
      subdir?: never;
      'track-features'?: never;
      version?: never;
    })
  | (WhenPackage & {
      all?: never;
      any?: never;
    });
/**
 * Conditions to combine with a logical AND
 */
export type All = [
  (
    | string
    | (WhenAll & {
        any?: never;
        build?: never;
        'build-number'?: never;
        extras?: never;
        'file-name'?: never;
        flags?: never;
        license?: never;
        'license-family'?: never;
        package?: never;
        subdir?: never;
        'track-features'?: never;
        version?: never;
      })
    | (WhenAny & {
        all?: never;
        build?: never;
        'build-number'?: never;
        extras?: never;
        'file-name'?: never;
        flags?: never;
        license?: never;
        'license-family'?: never;
        package?: never;
        subdir?: never;
        'track-features'?: never;
        version?: never;
      })
    | (WhenPackage & {
        all?: never;
        any?: never;
      })
  ),
  ...(
    | string
    | (WhenAll & {
        any?: never;
        build?: never;
        'build-number'?: never;
        extras?: never;
        'file-name'?: never;
        flags?: never;
        license?: never;
        'license-family'?: never;
        package?: never;
        subdir?: never;
        'track-features'?: never;
        version?: never;
      })
    | (WhenAny & {
        all?: never;
        build?: never;
        'build-number'?: never;
        extras?: never;
        'file-name'?: never;
        flags?: never;
        license?: never;
        'license-family'?: never;
        package?: never;
        subdir?: never;
        'track-features'?: never;
        version?: never;
      })
    | (WhenPackage & {
        all?: never;
        any?: never;
      })
  )[]
];
/**
 * Conditions to combine with a logical OR
 */
export type Any = [
  (
    | string
    | (WhenAll & {
        any?: never;
        build?: never;
        'build-number'?: never;
        extras?: never;
        'file-name'?: never;
        flags?: never;
        license?: never;
        'license-family'?: never;
        package?: never;
        subdir?: never;
        'track-features'?: never;
        version?: never;
      })
    | (WhenAny & {
        all?: never;
        build?: never;
        'build-number'?: never;
        extras?: never;
        'file-name'?: never;
        flags?: never;
        license?: never;
        'license-family'?: never;
        package?: never;
        subdir?: never;
        'track-features'?: never;
        version?: never;
      })
    | (WhenPackage & {
        all?: never;
        any?: never;
      })
  ),
  ...(
    | string
    | (WhenAll & {
        any?: never;
        build?: never;
        'build-number'?: never;
        extras?: never;
        'file-name'?: never;
        flags?: never;
        license?: never;
        'license-family'?: never;
        package?: never;
        subdir?: never;
        'track-features'?: never;
        version?: never;
      })
    | (WhenAny & {
        all?: never;
        build?: never;
        'build-number'?: never;
        extras?: never;
        'file-name'?: never;
        flags?: never;
        license?: never;
        'license-family'?: never;
        package?: never;
        subdir?: never;
        'track-features'?: never;
        version?: never;
      })
    | (WhenPackage & {
        all?: never;
        any?: never;
      })
  )[]
];
export type Channels = (string | ChannelInlineTable)[];
/**
 * A short description of the project. Can be a string or { workspace = true } to inherit from workspace
 */
export type Description = string | WorkspaceInheritance;
/**
 * The URL of the documentation of the project. Can be a URL or { workspace = true } to inherit from workspace
 */
export type Documentation = string | WorkspaceInheritance;
/**
 * The URL of the homepage of the project. Can be a URL or { workspace = true } to inherit from workspace
 */
export type Homepage = string | WorkspaceInheritance;
/**
 * `true` uses the default bounds; a table configures them.
 */
export type PinCompatible = true | PinTable;
/**
 * The license of the project; we advise using an [SPDX](https://spdx.org/licenses/) identifier. Can be a string or { workspace = true } to inherit from workspace
 */
export type License = string | WorkspaceInheritance;
/**
 * The path to the license file of the project. Can be a path or { workspace = true } to inherit from workspace
 */
export type LicenseFile = string | WorkspaceInheritance;
/**
 * The name of the package. Can be a string or { workspace = true } to inherit from workspace
 */
export type Name = string | WorkspaceInheritance;
/**
 * The path to the readme file of the project. Can be a path or { workspace = true } to inherit from workspace
 */
export type Readme = string | WorkspaceInheritance;
/**
 * The URL of the repository of the project. Can be a URL or { workspace = true } to inherit from workspace
 */
export type Repository = string | WorkspaceInheritance;
/**
 * `true` uses the default bounds; a table configures them.
 */
export type PinSubpackage = true | PinTable;
/**
 * The version of the project; we advise use of [SemVer](https://semver.org). Can be a string or { workspace = true } to inherit from workspace
 */
export type Version = string | WorkspaceInheritance;
/**
 * The priority of the channel.
 */
export type ChannelPriority = 'disabled' | 'flexible' | 'strict';
/**
 * A supported operating system and processor architecture pair.
 */
export type Platform =
  | 'emscripten-wasm32'
  | 'linux-32'
  | 'linux-64'
  | 'linux-aarch64'
  | 'linux-armv6l'
  | 'linux-armv7l'
  | 'linux-ppc64'
  | 'linux-ppc64le'
  | 'linux-riscv32'
  | 'linux-riscv64'
  | 'linux-s390x'
  | 'noarch'
  | 'osx-64'
  | 'osx-arm64'
  | 'unknown'
  | 'wasi-wasm32'
  | 'win-32'
  | 'win-64'
  | 'win-arm64'
  | 'zos-z';
/**
 * The platforms that this environment supports. Each entry is either a conda subdir or the name of a workspace platform.
 */
export type EnvironmentPlatforms = (Platform | (string & {}))[];
/**
 * Additional PyPI registries that should be used as extra indexes. Each entry may be a URL string or an inline table with a per-index `exclude-newer` override.
 */
export type ExtraIndexUrls = (string | ExtraIndexInlineTable)[];
/**
 * Paths to directory containing
 */
export type FindLinks = (
  | (FindLinksPath & {
      url?: never;
    })
  | (FindLinksURL & {
      path?: never;
    })
)[];
/**
 * The strategy to use when resolving packages from multiple indexes
 */
export type IndexStrategy = 'first-index' | 'unsafe-first-match' | 'unsafe-best-match';
/**
 * The strategy to use when considering pre-release versions
 */
export type PrereleaseMode = 'disallow' | 'allow' | 'if-necessary' | 'explicit' | 'if-necessary-or-explicit';
/**
 * The strategy used to solve packages.
 */
export type SolveStrategy = 'highest' | 'lowest' | 'lowest-direct';
/**
 * The arguments to a task
 */
export type TaskInlineTableArgs = (TaskArgs | string)[];
/**
 * The tasks that this task depends on. Environment variables will **not** be expanded.
 */
export type TaskInlineTableDependsOn = (DependsOn | string)[] | DependsOn | string;
/**
 * The (positional or named) arguments to pass to the task
 */
export type DependsOnArgs = (
  | string
  /**
   * A single item task name/value object
   */
  | {
      /**
       * This interface was referenced by `DependsOnArgs`'s JSON-Schema definition
       * via the `patternProperty` "^[a-zA-Z_][a-zA-Z\d_]*$".
       */
      [k: string]: string | undefined;
    }
)[];
/**
 * The platforms that the feature supports: a union of all features combined in one environment is used for the environment. Each entry is either a conda subdir or the name of a workspace platform.
 */
export type FeaturePlatforms = (Platform | (string & {}))[];
/**
 * The minimum version of `libc`
 */
export type Libc = LibcFamily | number | string;
/**
 * The `conda` to PyPI mapping configuration; `false` disables the mapping entirely
 */
export type CondaPypiMap =
  | {
      [k: string]: string | false | CondaPypiMapTable | undefined;
    }
  | false;
/**
 * How the project mapping interacts with Pixi's default mapping data: `overlay` (default) applies it on top, `replace` uses it instead
 */
export type MappingMode = 'overlay' | 'replace';
/**
 * Exclude any package newer than this timestamp or duration. Can be an absolute timestamp or a relative duration accepted by humantime (for example '0d', '1 week', '2w', '1 month', '1M', '72h', '72 hours', or '1h30m'), or a table with a `cutoff` and `exemptions` for vetted releases.
 */
export type WorkspaceExcludeNewer = string | ExcludeNewerTable;
/**
 * A workspace platform: a conda subdir plus declared virtual-package
 * guarantees, identified by a workspace-scoped name.
 */
export type WorkspacePlatform = (
  | {
      subdir?: never;
    }
  | {
      platform?: never;
    }
) &
  (
    | {
        name: unknown;
      }
    | {
        subdir: unknown;
      }
    | {
        platform: unknown;
      }
  ) & {
    amdgpu?: Amdgpu;
    /**
     * Declare a `__archspec` virtual package with the given microarchitecture, e.g. `x86_64_v3`.
     */
    archspec?: string;
    cuda?: Cuda;
    /**
     * Declare a `__glibc` virtual package at the given version, e.g. `2.28`.
     */
    glibc?: string;
    /**
     * Declare a `__linux` virtual package at the given kernel version, e.g. `5.10`.
     */
    linux?: string;
    /**
     * Declare a `__osx` virtual package at the given macOS version, e.g. `14.0`.
     */
    macos?: string;
    /**
     * The workspace-scoped name features reference this platform by. Defaults to a name auto-derived from `subdir` plus the declared virtual packages when omitted.
     */
    name?: string;
    /**
     * Alias for `macos`: declare a `__osx` virtual package at the given macOS version, e.g. `14.0`.
     */
    osx?: string;
    /**
     * Deprecated alias for `subdir`. Cannot be combined with `subdir`.
     * @deprecated
     */
    platform?: Platform;
    /**
     * The conda subdir this platform targets. Falls back to `name` parsed as a subdir when omitted.
     */
    subdir?: Platform;
    /**
     * Declare a `__win` virtual package at the given Windows version, e.g. `10`.
     */
    windows?: string;
    /**
     * This interface was referenced by `WorkspacePlatform`'s JSON-Schema definition
     * via the `patternProperty` "^__[a-z0-9][._-]?([a-z0-9]+(\.|-|_|$))*$".
     */
    [k: string]: string | Amdgpu | Cuda | Platform | undefined;
  };
/**
 * Declare the presence-only `__amdgpu` virtual package with `true`, or an AMDGPU target name (e.g. `gfx90a`) to also declare its `__amdgpu_arch`.
 */
export type Amdgpu = true | string;
/**
 * Declare a `__cuda` virtual package at the given version (e.g. `12.0`), or a `{ driver, arch }` table to also declare `__cuda_arch` (GPU compute capability).
 */
export type Cuda = string | CudaTable;
/**
 * The platforms that the project supports. Each entry is either a conda subdir, the name of a workspace platform defined elsewhere, or an inline table describing a workspace platform (optional `name`, optional `platform`, plus virtual-package shortcut keys such as `cuda`, `archspec`, `glibc`, `linux`, `macos`/`osx`, `windows`).
 */
export type WorkspacePlatforms = (Platform | (string & {}) | WorkspacePlatform)[];
/**
 * Defines the enabling of preview features of the project
 */
export type Preview =
  | (
      /**
       * Enables building of source records
       */
      'pixi-build' | (string & {})
    )[]
  | boolean;
/**
 * Exclude any PyPI package newer than this timestamp or duration, or a table with a `cutoff` and `exemptions`. Without a `cutoff`, the cutoff of `exclude-newer` applies to PyPI packages as well.
 */
export type WorkspacePypiExcludeNewer = string | PypiExcludeNewerTable;

/**
 * The `[tool.pixi]` section of a `pyproject.toml`.
 */
export interface ToolPixiForPyprojectToml {
  /**
   * The scripts used on the activation of the project
   */
  activation?: Activation;
  'build-dependencies'?: ToolPixiForPyprojectTomlBuildDependencies;
  constraints?: ToolPixiForPyprojectTomlConstraints;
  dependencies?: ToolPixiForPyprojectTomlDependencies;
  dev?: Dev;
  environments?: Environments;
  'exclude-newer'?: ToolPixiForPyprojectTomlExcludeNewer;
  feature?: ToolPixiForPyprojectTomlFeature;
  'host-dependencies'?: ToolPixiForPyprojectTomlHostDependencies;
  /**
   * The package's metadata information
   */
  package?: Package;
  /**
   * The project's metadata information
   */
  project?: Workspace;
  'pypi-constraints'?: PypiConstraints;
  /**
   * The PyPI dependencies
   */
  'pypi-dependencies'?: PypiDependencies;
  'pypi-exclude-newer'?: ToolPixiForPyprojectTomlPypiExcludeNewer;
  /**
   * Options related to PyPI indexes, on the default feature
   */
  'pypi-options'?: PyPIOptions;
  /**
   * The system requirements of the project
   */
  'system-requirements'?: SystemRequirements;
  target?: ToolPixiForPyprojectTomlTarget;
  /**
   * The tasks of the project
   */
  tasks?: Tasks;
  tool?: Tool;
  /**
   * The workspace's metadata information
   */
  workspace?: Workspace;
  [k: string]: unknown | undefined;
}
/**
 * A description of steps performed when an environment is activated
 */
export interface Activation {
  /**
   * A map of environment variables to values, used in the activation of the environment. These will be set in the shell. Thus these variables are shell specific. Using '$' might not expand to a value in different shells.
   */
  env?: Env;
  /**
   * The scripts to run when the environment is activated
   */
  scripts?: string[];
}
export interface Env {
  [k: string]: string | undefined;
}
/**
 * The build `conda` dependencies, used in the build process. See https://pixi.sh/latest/build/dependency_types/ for more information.
 */
export interface ToolPixiForPyprojectTomlBuildDependencies {
  [k: string]: string | InheritableMatchspecTable | undefined;
}
/**
 * A spec that may inherit from `[workspace.dependencies]`.
 *
 * Setting `workspace = true` pulls the version (and any other unset fields)
 * from the matching `[workspace.dependencies]` entry. Members may layer
 * further attributes on top; restating `version` or the source location
 * (`path`, `git`, `url`) alongside `workspace = true` is an error.
 */
export interface InheritableMatchspecTable {
  /**
   * A git branch to use
   */
  branch?: string;
  /**
   * The build string of the package
   */
  build?: string;
  /**
   * The build number of the package, can be a spec like `>=1` or `<=10` or `1`
   */
  'build-number'?: string;
  /**
   * The channel the packages needs to be fetched from
   */
  channel?: string;
  /**
   * Optional extra dependencies to select for the package
   */
  extras?: string[];
  /**
   * The file name of the package
   */
  'file-name'?: string;
  /**
   * Plain string flags used to select package variants
   */
  flags?: string[];
  /**
   * The git URL to the repo
   */
  git?: string;
  /**
   * If `true` Git LFS objects are fetched during the checkout
   */
  lfs?: boolean;
  /**
   * The license of the package
   */
  license?: string;
  /**
   * The license family of the package
   */
  'license-family'?: string;
  /**
   * The md5 hash of the package
   */
  md5?: string;
  /**
   * An inline package definition for this source dependency, instead of a separate `pixi.toml`. The package name is taken from the dependency key and the source is taken from this spec, so `name` and `build.source` are not set here.
   */
  package?: Package;
  /**
   * The path to the package
   */
  path?: string;
  /**
   * A git SHA revision to use
   */
  rev?: string;
  /**
   * The sha256 hash of the package
   */
  sha256?: string;
  /**
   * The subdir of the package, also known as platform
   */
  subdir?: string;
  /**
   * A subdirectory to use in the repo
   */
  subdirectory?: string;
  /**
   * A git tag to use
   */
  tag?: string;
  /**
   * The track features of the package
   */
  'track-features'?: string[];
  /**
   * The URL to the package
   */
  url?: string;
  /**
   * The version of the package in [MatchSpec](https://github.com/conda/conda/blob/078e7ee79381060217e1ec7f9b0e9cf80ecc8f3f/conda/models/match_spec.py) format
   */
  version?: string;
  when?: When;
  /**
   * Inherit this spec from `[workspace.dependencies]`. Other fields on this table layer on top of the workspace base; `version`, `path`, `git` and `url` are mutually exclusive with `workspace`.
   */
  workspace?: true;
}
/**
 * The package's metadata information.
 */
export interface Package {
  authors?: Authors;
  /**
   * The build configuration of the package
   */
  build: Build;
  'build-dependencies'?: PackageBuildDependencies;
  description?: Description;
  documentation?: Documentation;
  'extra-dependencies'?: ExtraDependencies;
  homepage?: Homepage;
  'host-dependencies'?: PackageHostDependencies;
  license?: License;
  'license-file'?: LicenseFile;
  name?: Name;
  /**
   * Whether a workspace-wide `pixi publish` publishes this package. Packages that do not opt in with `publish = true` are left out of the publish set.
   */
  publish?: boolean;
  readme?: Readme;
  repository?: Repository;
  'run-constraints'?: RunConstraints;
  'run-dependencies'?: RunDependencies;
  /**
   * The run-exports this package declares for its consumers, mirroring the conda run-exports mechanism. See https://pixi.sh/latest/build/dependency_types/ for more information.
   */
  'run-exports'?: RunExports;
  version?: Version;
}
/**
 * Indicates that a field should inherit its value from the workspace.
 */
export interface WorkspaceInheritance {
  /**
   * Must be true to inherit from workspace
   */
  workspace: true;
}
export interface Build {
  /**
   * Additional dependencies to install alongside the build backend. Deprecated in favor of `backend.additional-dependencies`
   * @deprecated
   */
  'additional-dependencies'?: AdditionalDependencies;
  /**
   * The build backend to instantiate
   */
  backend: BuildBackend;
  /**
   * The build number to record in the produced package
   */
  'build-number'?: number;
  /**
   * An optional prefix to prepend to the auto-generated build string
   */
  'build-string-prefix'?: string;
  /**
   * The `conda` channels that are used to fetch the build backend from. Deprecated in favor of `backend.channels`
   * @deprecated
   */
  channels?: Channels;
  /**
   * The configuration of the build backend
   */
  config?: Config;
  /**
   * Plain string flags recorded on built packages for v3 package variant selection
   */
  flags?: string[];
  /**
   * Names of environment variables to expose as secrets to the build script. Values are read from the host environment at build time; only the names live in the manifest. Forwarded to rattler-build's `build.script.secrets`.
   */
  secrets?: string[];
  /**
   * The source from which to build the package
   */
  source?: SourceLocation;
  target?: TargetTarget;
}
export interface AdditionalDependencies {
  [k: string]: string | MatchspecTable | undefined;
}
/**
 * A precise description of a `conda` package version.
 */
export interface MatchspecTable {
  /**
   * A git branch to use
   */
  branch?: string;
  /**
   * The build string of the package
   */
  build?: string;
  /**
   * The build number of the package, can be a spec like `>=1` or `<=10` or `1`
   */
  'build-number'?: string;
  /**
   * The channel the packages needs to be fetched from
   */
  channel?: string;
  /**
   * Optional extra dependencies to select for the package
   */
  extras?: string[];
  /**
   * The file name of the package
   */
  'file-name'?: string;
  /**
   * Plain string flags used to select package variants
   */
  flags?: string[];
  /**
   * The git URL to the repo
   */
  git?: string;
  /**
   * If `true` Git LFS objects are fetched during the checkout
   */
  lfs?: boolean;
  /**
   * The license of the package
   */
  license?: string;
  /**
   * The license family of the package
   */
  'license-family'?: string;
  /**
   * The md5 hash of the package
   */
  md5?: string;
  /**
   * An inline package definition for this source dependency, instead of a separate `pixi.toml`. The package name is taken from the dependency key and the source is taken from this spec, so `name` and `build.source` are not set here.
   */
  package?: Package;
  /**
   * The path to the package
   */
  path?: string;
  /**
   * A git SHA revision to use
   */
  rev?: string;
  /**
   * The sha256 hash of the package
   */
  sha256?: string;
  /**
   * The subdir of the package, also known as platform
   */
  subdir?: string;
  /**
   * A subdirectory to use in the repo
   */
  subdirectory?: string;
  /**
   * A git tag to use
   */
  tag?: string;
  /**
   * The track features of the package
   */
  'track-features'?: string[];
  /**
   * The URL to the package
   */
  url?: string;
  /**
   * The version of the package in [MatchSpec](https://github.com/conda/conda/blob/078e7ee79381060217e1ec7f9b0e9cf80ecc8f3f/conda/models/match_spec.py) format
   */
  version?: string;
  when?: When;
}
/**
 * All conditions must apply.
 */
export interface WhenAll {
  all: All;
}
/**
 * Any condition may apply.
 */
export interface WhenAny {
  any: Any;
}
/**
 * Expanded package condition syntax.
 *
 * Accepts the same matchspec fields as a regular package dependency except
 * for `when` itself, `channel`, and source-location fields (`url`, `git`,
 * `path`, `md5`, `sha256`, ...).
 */
export interface WhenPackage {
  /**
   * Optional build string matcher
   */
  build?: string;
  /**
   * The build number of the package
   */
  'build-number'?: string;
  /**
   * Optional extra dependencies to select for the package
   */
  extras?: string[];
  /**
   * The file name of the package
   */
  'file-name'?: string;
  /**
   * Plain string flags used to select package variants
   */
  flags?: string[];
  /**
   * The license of the package
   */
  license?: string;
  /**
   * The license family of the package
   */
  'license-family'?: string;
  /**
   * The package name to match
   */
  package: string;
  /**
   * The subdir of the package, also known as platform
   */
  subdir?: string;
  /**
   * The track features of the package
   */
  'track-features'?: string[];
  /**
   * Optional version constraint
   */
  version?: string;
}
export interface BuildBackend {
  /**
   * Additional dependencies to install alongside the build backend
   */
  'additional-dependencies'?: AdditionalDependencies;
  /**
   * The build string of the package
   */
  build?: string;
  /**
   * The build number of the package, can be a spec like `>=1` or `<=10` or `1`
   */
  'build-number'?: string;
  /**
   * The channel the packages needs to be fetched from
   */
  channel?: string;
  /**
   * The `conda` channels that are used to fetch the build backend from
   */
  channels?: Channels;
  /**
   * Optional extra dependencies to select for the package
   */
  extras?: string[];
  /**
   * The file name of the package
   */
  'file-name'?: string;
  /**
   * Plain string flags used to select package variants
   */
  flags?: string[];
  /**
   * The license of the package
   */
  license?: string;
  /**
   * The license family of the package
   */
  'license-family'?: string;
  /**
   * The name of the build backend package
   */
  name?: string;
  /**
   * The subdir of the package, also known as platform
   */
  subdir?: string;
  /**
   * The track features of the package
   */
  'track-features'?: string[];
  /**
   * The version of the package in [MatchSpec](https://github.com/conda/conda/blob/078e7ee79381060217e1ec7f9b0e9cf80ecc8f3f/conda/models/match_spec.py) format
   */
  version?: string;
  when?: When;
  /**
   * Inherit the backend version from `[workspace.dependencies]` using `name` as the lookup key. `version`, `path`, `git` and `url` are mutually exclusive with `workspace`.
   */
  workspace?: true;
}
/**
 * A precise description of a `conda` channel, with an optional priority.
 */
export interface ChannelInlineTable {
  /**
   * The channel the packages needs to be fetched from
   */
  channel: string;
  /**
   * Override the workspace-level `exclude-newer` cutoff for this channel only
   */
  'exclude-newer'?: string;
  /**
   * The priority of the channel
   */
  priority?: number;
}
export interface Config {
  [k: string]: unknown | undefined;
}
/**
 * The location of a package's source code.
 */
export interface SourceLocation {
  /**
   * A git branch to use
   */
  branch?: string;
  /**
   * The git URL to the source repo
   */
  git?: string;
  /**
   * The path to the source
   */
  path?: string;
  /**
   * A git SHA revision to use
   */
  rev?: string;
  /**
   * A subdirectory to use in the repo
   */
  subdirectory?: string;
  /**
   * A git tag to use
   */
  tag?: string;
}
/**
 * Target-specific build configuration for different platforms
 */
export interface TargetTarget {
  [k: string]: BuildTarget | undefined;
}
/**
 * Target-specific build configuration for different platforms
 */
export interface BuildTarget {
  /**
   * Target-specific configuration for the build backend
   */
  config?: Config;
}
/**
 * The build `conda` dependencies, used in the build process. See https://pixi.sh/latest/build/dependency_types/ for more information.
 */
export interface PackageBuildDependencies {
  [k: string]:
    | string
    | InheritableMatchspecTable
    | {
        [k: string]: string | InheritableMatchspecTable | undefined;
      }
    | undefined;
}
/**
 * Extra groups that can be requested through MatchSpec extras. Each group uses the same conda package specification syntax as run-dependencies.
 */
export interface ExtraDependencies {
  /**
   * This interface was referenced by `ExtraDependencies`'s JSON-Schema definition
   * via the `patternProperty` "^[a-z0-9._+-]{1,64}$".
   */
  [k: string]:
    | {
        [k: string]:
          | string
          | MatchspecTable
          | {
              [k: string]: string | MatchspecTable | undefined;
            }
          | undefined;
      }
    | undefined;
}
/**
 * The host `conda` dependencies, used in the build process. See https://pixi.sh/latest/build/dependency_types/ for more information.
 */
export interface PackageHostDependencies {
  [k: string]:
    | string
    | (InheritableMatchspecTable & {
        'pin-compatible'?: never;
      })
    | (PinCompatibleSpec & {
        branch?: never;
        build?: never;
        'build-number'?: never;
        channel?: never;
        extras?: never;
        'file-name'?: never;
        flags?: never;
        git?: never;
        lfs?: never;
        license?: never;
        'license-family'?: never;
        md5?: never;
        package?: never;
        path?: never;
        rev?: never;
        sha256?: never;
        subdir?: never;
        subdirectory?: never;
        tag?: never;
        'track-features'?: never;
        url?: never;
        version?: never;
        when?: never;
        workspace?: never;
      })
    | {
        [k: string]:
          | string
          | (InheritableMatchspecTable & {
              'pin-compatible'?: never;
            })
          | (PinCompatibleSpec & {
              branch?: never;
              build?: never;
              'build-number'?: never;
              channel?: never;
              extras?: never;
              'file-name'?: never;
              flags?: never;
              git?: never;
              lfs?: never;
              license?: never;
              'license-family'?: never;
              md5?: never;
              package?: never;
              path?: never;
              rev?: never;
              sha256?: never;
              subdir?: never;
              subdirectory?: never;
              tag?: never;
              'track-features'?: never;
              url?: never;
              version?: never;
              when?: never;
              workspace?: never;
            })
          | undefined;
      }
    | undefined;
}
/**
 * Pin to a version compatible with the one resolved in the previous environment.
 *
 * Mirrors rattler-build's `pin_compatible()`: a `pin-compatible` entry in
 * `run-dependencies` resolves against the host environment, one in
 * `host-dependencies` against the build environment.
 */
export interface PinCompatibleSpec {
  'pin-compatible': PinCompatible;
}
/**
 * The arguments of a pin, mirroring rattler-build's `pin_compatible`/`pin_subpackage`.
 *
 * Bounds that are not given fall back to the defaults: `lower-bound = "x.x.x.x.x.x"`
 * (pin to the exact resolved version) and `upper-bound = "x"` (next-major exclusive).
 */
export interface PinTable {
  /**
   * A build-string matcher to add to the pin, e.g. `mpi_mpich_*`.
   */
  build?: string;
  /**
   * Pin the exact version and build string. Cannot be combined with the bounds or `build`.
   */
  exact?: boolean;
  /**
   * Lower bound of the pinned range: a pin expression like `x.x` (number of version segments to keep) or a literal version.
   */
  'lower-bound'?: string;
  /**
   * Upper bound of the pinned range: a pin expression like `x` (the segment to bump, exclusive) or a literal version.
   */
  'upper-bound'?: string;
}
/**
 * The `conda` run-time version constraints. These constrain the versions of packages that may be installed in the run environment without explicitly requiring them. If the package is installed as a dependency of another package, it must satisfy these constraints. See https://pixi.sh/latest/build/dependency_types/ for more information.
 */
export interface RunConstraints {
  [k: string]:
    | string
    | InheritableMatchspecTable
    | {
        [k: string]: string | InheritableMatchspecTable | undefined;
      }
    | undefined;
}
/**
 * The `conda` dependencies required at runtime. See https://pixi.sh/latest/build/dependency_types/ for more information.
 */
export interface RunDependencies {
  [k: string]:
    | string
    | (InheritableMatchspecTable & {
        'pin-compatible'?: never;
      })
    | (PinCompatibleSpec & {
        branch?: never;
        build?: never;
        'build-number'?: never;
        channel?: never;
        extras?: never;
        'file-name'?: never;
        flags?: never;
        git?: never;
        lfs?: never;
        license?: never;
        'license-family'?: never;
        md5?: never;
        package?: never;
        path?: never;
        rev?: never;
        sha256?: never;
        subdir?: never;
        subdirectory?: never;
        tag?: never;
        'track-features'?: never;
        url?: never;
        version?: never;
        when?: never;
        workspace?: never;
      })
    | {
        [k: string]:
          | string
          | (InheritableMatchspecTable & {
              'pin-compatible'?: never;
            })
          | (PinCompatibleSpec & {
              branch?: never;
              build?: never;
              'build-number'?: never;
              channel?: never;
              extras?: never;
              'file-name'?: never;
              flags?: never;
              git?: never;
              lfs?: never;
              license?: never;
              'license-family'?: never;
              md5?: never;
              package?: never;
              path?: never;
              rev?: never;
              sha256?: never;
              subdir?: never;
              subdirectory?: never;
              tag?: never;
              'track-features'?: never;
              url?: never;
              version?: never;
              when?: never;
              workspace?: never;
            })
          | undefined;
      }
    | undefined;
}
/**
 * The run-exports the package declares for its downstream consumers.
 */
export interface RunExports {
  noarch?: Noarch;
  strong?: Strong;
  'strong-constraints'?: StrongConstraints;
  weak?: Weak;
  'weak-constraints'?: WeakConstraints;
}
/**
 * The only run-export bucket applied when the consuming output is `noarch`: added to the run dependencies of noarch consumers that depend on this package in `host-dependencies`.
 */
export interface Noarch {
  [k: string]:
    | string
    | (InheritableMatchspecTable & {
        'pin-compatible'?: never;
        'pin-subpackage'?: never;
      })
    | (PinCompatibleSpec & {
        'pin-subpackage'?: never;
      })
    | (PinSubpackageSpec & {
        'pin-compatible'?: never;
      })
    | {
        [k: string]:
          | string
          | (InheritableMatchspecTable & {
              'pin-compatible'?: never;
              'pin-subpackage'?: never;
            })
          | (PinCompatibleSpec & {
              'pin-subpackage'?: never;
            })
          | (PinSubpackageSpec & {
              'pin-compatible'?: never;
            })
          | undefined;
      }
    | undefined;
}
/**
 * Pin the package itself for its consumers.
 *
 * Mirrors rattler-build's `pin_subpackage()`. Only valid in the
 * `run-exports` tables, on an entry named after the package itself.
 */
export interface PinSubpackageSpec {
  'pin-subpackage': PinSubpackage;
}
/**
 * Added to the run dependencies of consumers that depend on this package in `build-dependencies` or `host-dependencies`.
 */
export interface Strong {
  [k: string]:
    | string
    | (InheritableMatchspecTable & {
        'pin-compatible'?: never;
        'pin-subpackage'?: never;
      })
    | (PinCompatibleSpec & {
        'pin-subpackage'?: never;
      })
    | (PinSubpackageSpec & {
        'pin-compatible'?: never;
      })
    | {
        [k: string]:
          | string
          | (InheritableMatchspecTable & {
              'pin-compatible'?: never;
              'pin-subpackage'?: never;
            })
          | (PinCompatibleSpec & {
              'pin-subpackage'?: never;
            })
          | (PinSubpackageSpec & {
              'pin-compatible'?: never;
            })
          | undefined;
      }
    | undefined;
}
/**
 * Added to the run constraints of consumers that depend on this package in `build-dependencies` or `host-dependencies`. Constraints only restrict versions and cannot be source specs.
 */
export interface StrongConstraints {
  [k: string]:
    | string
    | (InheritableMatchspecTable & {
        'pin-compatible'?: never;
        'pin-subpackage'?: never;
      })
    | (PinCompatibleSpec & {
        'pin-subpackage'?: never;
      })
    | (PinSubpackageSpec & {
        'pin-compatible'?: never;
      })
    | {
        [k: string]:
          | string
          | (InheritableMatchspecTable & {
              'pin-compatible'?: never;
              'pin-subpackage'?: never;
            })
          | (PinCompatibleSpec & {
              'pin-subpackage'?: never;
            })
          | (PinSubpackageSpec & {
              'pin-compatible'?: never;
            })
          | undefined;
      }
    | undefined;
}
/**
 * Added to the run dependencies of consumers that depend on this package in `host-dependencies`.
 */
export interface Weak {
  [k: string]:
    | string
    | (InheritableMatchspecTable & {
        'pin-compatible'?: never;
        'pin-subpackage'?: never;
      })
    | (PinCompatibleSpec & {
        'pin-subpackage'?: never;
      })
    | (PinSubpackageSpec & {
        'pin-compatible'?: never;
      })
    | {
        [k: string]:
          | string
          | (InheritableMatchspecTable & {
              'pin-compatible'?: never;
              'pin-subpackage'?: never;
            })
          | (PinCompatibleSpec & {
              'pin-subpackage'?: never;
            })
          | (PinSubpackageSpec & {
              'pin-compatible'?: never;
            })
          | undefined;
      }
    | undefined;
}
/**
 * Added to the run constraints of consumers that depend on this package in `host-dependencies`. Constraints only restrict versions and cannot be source specs.
 */
export interface WeakConstraints {
  [k: string]:
    | string
    | (InheritableMatchspecTable & {
        'pin-compatible'?: never;
        'pin-subpackage'?: never;
      })
    | (PinCompatibleSpec & {
        'pin-subpackage'?: never;
      })
    | (PinSubpackageSpec & {
        'pin-compatible'?: never;
      })
    | {
        [k: string]:
          | string
          | (InheritableMatchspecTable & {
              'pin-compatible'?: never;
              'pin-subpackage'?: never;
            })
          | (PinCompatibleSpec & {
              'pin-subpackage'?: never;
            })
          | (PinSubpackageSpec & {
              'pin-compatible'?: never;
            })
          | undefined;
      }
    | undefined;
}
/**
 * The `conda` version constraints. These constrain the versions of packages that may be installed without explicitly requiring them. If the package is installed as a dependency of another package, it must satisfy these constraints.
 */
export interface ToolPixiForPyprojectTomlConstraints {
  [k: string]: string | InheritableMatchspecTable | undefined;
}
/**
 * The `conda` dependencies, consisting of a package name and a requirement in [MatchSpec](https://github.com/conda/conda/blob/078e7ee79381060217e1ec7f9b0e9cf80ecc8f3f/conda/models/match_spec.py) format
 */
export interface ToolPixiForPyprojectTomlDependencies {
  [k: string]: string | InheritableMatchspecTable | undefined;
}
/**
 * Source packages whose dependencies should be installed without building the package itself. Useful for development environments.
 */
export interface Dev {
  [k: string]: SourceSpecTable | undefined;
}
/**
 * A precise description of a source package location.
 */
export interface SourceSpecTable {
  /**
   * A git branch to use
   */
  branch?: string;
  /**
   * The git URL to the source repo
   */
  git?: string;
  /**
   * The md5 hash of the source package
   */
  md5?: string;
  /**
   * The path to the source package
   */
  path?: string;
  /**
   * A git SHA revision to use
   */
  rev?: string;
  /**
   * The sha256 hash of the source package
   */
  sha256?: string;
  /**
   * A subdirectory to use in the repo
   */
  subdirectory?: string;
  /**
   * A git tag to use
   */
  tag?: string;
  /**
   * The URL to the source package
   */
  url?: string;
}
/**
 * The environments of the project, defined as a full object or a list of feature names.
 */
export interface Environments {
  /**
   * This interface was referenced by `Environments`'s JSON-Schema definition
   * via the `patternProperty` "^[a-z\d\-]+$".
   */
  [k: string]: Environment | string[] | undefined;
}
/**
 * A composition of the dependencies of features which can be activated to run tasks or provide a shell
 */
export interface Environment {
  /**
   * The scripts used on the activation of this environment
   */
  activation?: Activation;
  /**
   * The type of channel priority that is used in the solve.
   * - 'strict': only take the package from the channel it exist in first.
   * - 'flexible': exhaust the candidates of higher-priority channels before falling back to the next channel, regardless of the version.
   * - 'disabled': group all dependencies together as if there is no channel difference.
   */
  'channel-priority'?: ChannelPriority;
  /**
   * The `conda` channels that can be considered when solving this environment
   */
  channels?: Channels;
  constraints?: EnvironmentConstraints;
  dependencies?: EnvironmentDependencies;
  dev?: Dev;
  /**
   * The features that define the environment
   */
  features?: string[];
  /**
   * Whether to add the default feature to this environment
   *
   * @default false
   */
  'no-default-feature'?: boolean;
  platforms?: EnvironmentPlatforms;
  'pypi-constraints'?: PypiConstraints;
  /**
   * The PyPI dependencies of this environment
   */
  'pypi-dependencies'?: PypiDependencies;
  /**
   * Options related to PyPI indexes for this environment
   */
  'pypi-options'?: PyPIOptions;
  /**
   * The group name for environments that should be solved together
   */
  'solve-group'?: string;
  /**
   * The strategy that is used in the solve.
   * - 'highest': solve all packages to the highest compatible version.
   * - 'lowest': solve all packages to the lowest compatible version.
   * - 'lowest-direct': solve direct dependencies to the lowest compatible version and transitive ones to the highest compatible version.
   */
  'solve-strategy'?: SolveStrategy;
  target?: EnvironmentTarget;
  /**
   * The tasks provided by this environment
   */
  tasks?: Tasks;
}
/**
 * The `conda` version constraints. These constrain the versions of packages that may be installed without explicitly requiring them. If the package is installed as a dependency of another package, it must satisfy these constraints.
 */
export interface EnvironmentConstraints {
  [k: string]: string | MatchspecTable | undefined;
}
/**
 * The `conda` dependencies, consisting of a package name and a requirement in [MatchSpec](https://github.com/conda/conda/blob/078e7ee79381060217e1ec7f9b0e9cf80ecc8f3f/conda/models/match_spec.py) format
 */
export interface EnvironmentDependencies {
  [k: string]: string | MatchspecTable | undefined;
}
/**
 * The PyPI version constraints. These constrain the versions of PyPI packages that may be installed without explicitly requiring them. If the package is installed as a dependency of another package, it must satisfy these constraints.
 */
export interface PypiConstraints {
  [k: string]: string | PyPIConstraintTable | undefined;
}
export interface PyPIConstraintTable {
  /**
   * The [PEP 508 environment markers](https://peps.python.org/pep-0508/#environment-markers) that decide whether the constraint applies
   */
  'env-markers'?: string;
  /**
   * The allowed versions of the package in [PEP 440](https://www.python.org/dev/peps/pep-0440/) format
   */
  version: string;
}
export interface PypiDependencies {
  [k: string]:
    | string
    | (PyPIVersion & {
        branch?: never;
        editable?: never;
        git?: never;
        lfs?: never;
        path?: never;
        rev?: never;
        subdirectory?: never;
        tag?: never;
        url?: never;
      })
    | (PyPIGitBranchRequirement & {
        editable?: never;
        index?: never;
        path?: never;
        rev?: never;
        tag?: never;
        url?: never;
        version?: never;
      })
    | (PyPIGitTagRequirement & {
        branch?: never;
        editable?: never;
        index?: never;
        path?: never;
        rev?: never;
        url?: never;
        version?: never;
      })
    | (PyPIGitRevRequirement & {
        branch?: never;
        editable?: never;
        index?: never;
        path?: never;
        tag?: never;
        url?: never;
        version?: never;
      })
    | (PyPIPathRequirement & {
        branch?: never;
        git?: never;
        index?: never;
        lfs?: never;
        rev?: never;
        tag?: never;
        url?: never;
        version?: never;
      })
    | (PyPIUrlRequirement & {
        branch?: never;
        editable?: never;
        git?: never;
        index?: never;
        lfs?: never;
        path?: never;
        rev?: never;
        subdirectory?: never;
        tag?: never;
        version?: never;
      })
    | undefined;
}
export interface PyPIVersion {
  /**
   * The [PEP 508 extras](https://peps.python.org/pep-0508/#extras) of the package
   */
  extras?: string[];
  /**
   * The index to fetch the package from
   */
  index?: string;
  /**
   * The version of the package in [PEP 440](https://www.python.org/dev/peps/pep-0440/) format
   */
  version?: string;
}
export interface PyPIGitBranchRequirement {
  /**
   * A `git` branch to use
   */
  branch?: string;
  /**
   * The [PEP 508 extras](https://peps.python.org/pep-0508/#extras) of the package
   */
  extras?: string[];
  /**
   * The `git` URL to the repo e.g https://github.com/prefix-dev/pixi
   */
  git?: string;
  /**
   * If `true` Git LFS objects are fetched during the checkout
   */
  lfs?: boolean;
  /**
   * The subdirectory in the repo, a path from the root of the repo.
   */
  subdirectory?: string;
}
export interface PyPIGitTagRequirement {
  /**
   * The [PEP 508 extras](https://peps.python.org/pep-0508/#extras) of the package
   */
  extras?: string[];
  /**
   * The `git` URL to the repo e.g https://github.com/prefix-dev/pixi
   */
  git?: string;
  /**
   * If `true` Git LFS objects are fetched during the checkout
   */
  lfs?: boolean;
  /**
   * The subdirectory in the repo, a path from the root of the repo.
   */
  subdirectory?: string;
  /**
   * A `git` tag to use
   */
  tag?: string;
}
export interface PyPIGitRevRequirement {
  /**
   * The [PEP 508 extras](https://peps.python.org/pep-0508/#extras) of the package
   */
  extras?: string[];
  /**
   * The `git` URL to the repo e.g https://github.com/prefix-dev/pixi
   */
  git?: string;
  /**
   * If `true` Git LFS objects are fetched during the checkout
   */
  lfs?: boolean;
  /**
   * A `git` SHA revision to use
   */
  rev?: string;
  /**
   * The subdirectory in the repo, a path from the root of the repo.
   */
  subdirectory?: string;
}
export interface PyPIPathRequirement {
  /**
   * If `true` the package will be installed as editable
   */
  editable?: boolean;
  /**
   * The [PEP 508 extras](https://peps.python.org/pep-0508/#extras) of the package
   */
  extras?: string[];
  /**
   * A path to a local source or wheel
   */
  path?: string;
  /**
   * The subdirectory in the repo, a path from the root of the repo.
   */
  subdirectory?: string;
}
export interface PyPIUrlRequirement {
  /**
   * The [PEP 508 extras](https://peps.python.org/pep-0508/#extras) of the package
   */
  extras?: string[];
  /**
   * A URL to a remote source or wheel
   */
  url?: string;
}
/**
 * Options that determine the behavior of PyPI package resolution and installation
 */
export interface PyPIOptions {
  'dependency-overrides'?: DependencyOverrides;
  'extra-index-urls'?: ExtraIndexUrls;
  'find-links'?: FindLinks;
  'index-strategy'?: IndexStrategy;
  /**
   * PyPI registry that should be used as the primary index
   */
  'index-url'?: string;
  /**
   * Don't use pre-built wheels for these packages
   */
  'no-binary'?: boolean | string[];
  /**
   * Packages that should NOT be built
   */
  'no-build'?: boolean | string[];
  /**
   * Packages that should NOT be isolated during the build process
   */
  'no-build-isolation'?: boolean | string[];
  'prerelease-mode'?: PrereleaseMode;
  /**
   * Skip wheel filename validation, allowing installation of wheels with version mismatches between filename and metadata
   */
  'skip-wheel-filename-check'?: boolean;
}
/**
 * A list of PyPI dependencies that override the resolved dependencies
 */
export interface DependencyOverrides {
  [k: string]:
    | string
    | (PyPIVersion & {
        branch?: never;
        editable?: never;
        git?: never;
        lfs?: never;
        path?: never;
        rev?: never;
        subdirectory?: never;
        tag?: never;
        url?: never;
      })
    | (PyPIGitBranchRequirement & {
        editable?: never;
        index?: never;
        path?: never;
        rev?: never;
        tag?: never;
        url?: never;
        version?: never;
      })
    | (PyPIGitTagRequirement & {
        branch?: never;
        editable?: never;
        index?: never;
        path?: never;
        rev?: never;
        url?: never;
        version?: never;
      })
    | (PyPIGitRevRequirement & {
        branch?: never;
        editable?: never;
        index?: never;
        path?: never;
        tag?: never;
        url?: never;
        version?: never;
      })
    | (PyPIPathRequirement & {
        branch?: never;
        git?: never;
        index?: never;
        lfs?: never;
        rev?: never;
        tag?: never;
        url?: never;
        version?: never;
      })
    | (PyPIUrlRequirement & {
        branch?: never;
        editable?: never;
        git?: never;
        index?: never;
        lfs?: never;
        path?: never;
        rev?: never;
        subdirectory?: never;
        tag?: never;
        version?: never;
      })
    | undefined;
}
/**
 * An extra PyPI index with an optional per-index `exclude-newer` override.
 */
export interface ExtraIndexInlineTable {
  /**
   * Override the workspace-level `exclude-newer` cutoff for this index only; a zero duration such as `0d` lifts the cutoff entirely, including for releases without an upload time
   */
  'exclude-newer'?: string;
  /**
   * The extra index URL
   */
  url: string;
}
/**
 * The path to the directory containing packages
 */
export interface FindLinksPath {
  /**
   * Path to the directory of packages
   */
  path?: string;
}
/**
 * The URL to the html file containing href-links to packages
 */
export interface FindLinksURL {
  /**
   * URL to html file with href-links to packages
   */
  url?: string;
}
/**
 * Machine-specific aspects of this environment
 */
export interface EnvironmentTarget {
  [k: string]: Target | undefined;
}
/**
 * A machine-specific configuration of dependencies and tasks
 */
export interface Target {
  /**
   * The scripts used on the activation of the project for this target
   */
  activation?: Activation;
  'build-dependencies'?: TargetBuildDependencies;
  constraints?: TargetConstraints;
  dependencies?: TargetDependencies;
  dev?: Dev;
  'host-dependencies'?: TargetHostDependencies;
  'pypi-constraints'?: PypiConstraints;
  /**
   * The PyPI dependencies for this target
   */
  'pypi-dependencies'?: PypiDependencies;
  /**
   * The tasks of the target
   */
  tasks?: Tasks;
}
/**
 * The build `conda` dependencies, used in the build process. See https://pixi.sh/latest/build/dependency_types/ for more information.
 */
export interface TargetBuildDependencies {
  [k: string]: string | InheritableMatchspecTable | undefined;
}
/**
 * The `conda` version constraints. These constrain the versions of packages that may be installed without explicitly requiring them. If the package is installed as a dependency of another package, it must satisfy these constraints.
 */
export interface TargetConstraints {
  [k: string]: string | InheritableMatchspecTable | undefined;
}
/**
 * The `conda` dependencies, consisting of a package name and a requirement in [MatchSpec](https://github.com/conda/conda/blob/078e7ee79381060217e1ec7f9b0e9cf80ecc8f3f/conda/models/match_spec.py) format
 */
export interface TargetDependencies {
  [k: string]: string | InheritableMatchspecTable | undefined;
}
/**
 * The host `conda` dependencies, used in the build process. See https://pixi.sh/latest/build/dependency_types/ for more information.
 */
export interface TargetHostDependencies {
  [k: string]: string | InheritableMatchspecTable | undefined;
}
export interface Tasks {
  /**
   * This interface was referenced by `Tasks`'s JSON-Schema definition
   * via the `patternProperty` "^[^\s\$]+$".
   */
  [k: string]: TaskInlineTable | DependsOn[] | string | undefined;
}
/**
 * A precise definition of a task.
 */
export interface TaskInlineTable {
  args?: TaskInlineTableArgs;
  /**
   * Whether to run in a clean environment, removing all environment variables except those defined in `env` and by pixi itself.
   */
  'clean-env'?: boolean;
  /**
   * A shell command to run the task in the limited, but cross-platform `bash`-like `deno_task_shell`. See the documentation for [supported syntax](https://pixi.sh/latest/environments/advanced_tasks/#syntax)
   */
  cmd?: string[] | string;
  /**
   * The working directory to run the task
   */
  cwd?: string;
  /**
   * A default environment to run the task
   */
  'default-environment'?: string;
  'depends-on'?: TaskInlineTableDependsOn;
  /**
   * The tasks that this task depends on. Environment variables will **not** be expanded. Deprecated in favor of `depends-on` from v0.21.0 onward.
   */
  depends_on?: string[] | string;
  /**
   * A short description of the task
   */
  description?: string;
  /**
   * A map of environment variables to values, used in the task, these will be overwritten by the shell.
   */
  env?: Env;
  /**
   * A list of `.gitignore`-style glob patterns that should be watched for changes before this command is run. Environment variables _will_ be expanded.
   */
  inputs?: string[];
  /**
   * A list of `.gitignore`-style glob patterns that are generated by this command. Environment variables _will_ be expanded.
   */
  outputs?: string[];
}
/**
 * The arguments of a task.
 */
export interface TaskArgs {
  /**
   * The name of the argument
   */
  arg: string;
  /**
   * Allowed values for the argument
   */
  choices?: [string, ...string[]];
  /**
   * The default value of the argument
   */
  default?: string;
}
/**
 * The dependencies of a task.
 */
export interface DependsOn {
  args?: DependsOnArgs;
  /**
   * The environment to use for the task
   */
  environment?: string;
  /**
   * the name of the task to depend on
   */
  task: string;
}
/**
 * Workspace-wide per-package `exclude-newer` overrides for conda packages. Deprecated in favor of the `exemptions` of `[workspace.exclude-newer]`
 * @deprecated
 */
export interface ToolPixiForPyprojectTomlExcludeNewer {
  [k: string]: string | undefined;
}
/**
 * The features of the project
 */
export interface ToolPixiForPyprojectTomlFeature {
  [k: string]: Feature | undefined;
}
/**
 * A composable aspect of the project which can contribute dependencies and tasks to an environment
 */
export interface Feature {
  /**
   * The scripts used on the activation of environments using this feature
   */
  activation?: Activation;
  'build-dependencies'?: FeatureBuildDependencies;
  /**
   * The type of channel priority that is used in the solve.
   * - 'strict': only take the package from the channel it exist in first.
   * - 'flexible': exhaust the candidates of higher-priority channels before falling back to the next channel, regardless of the version.
   * - 'disabled': group all dependencies together as if there is no channel difference.
   */
  'channel-priority'?: ChannelPriority;
  /**
   * The `conda` channels that can be considered when solving environments containing this feature
   */
  channels?: Channels;
  constraints?: FeatureConstraints;
  dependencies?: FeatureDependencies;
  dev?: Dev;
  'host-dependencies'?: FeatureHostDependencies;
  platforms?: FeaturePlatforms;
  'pypi-constraints'?: PypiConstraints;
  /**
   * The PyPI dependencies of this feature
   */
  'pypi-dependencies'?: PypiDependencies;
  /**
   * Options related to PyPI indexes for this feature
   */
  'pypi-options'?: PyPIOptions;
  /**
   * The strategy that is used in the solve.
   * - 'highest': solve all packages to the highest compatible version.
   * - 'lowest': solve all packages to the lowest compatible version.
   * - 'lowest-direct': solve direct dependencies to the lowest compatible version and transitive ones to the highest compatible version.
   */
  'solve-strategy'?: SolveStrategy;
  /**
   * The system requirements of this feature
   */
  'system-requirements'?: SystemRequirements;
  target?: FeatureTarget;
  /**
   * The tasks provided by this feature
   */
  tasks?: Tasks;
}
/**
 * The build `conda` dependencies, used in the build process. See https://pixi.sh/latest/build/dependency_types/ for more information.
 */
export interface FeatureBuildDependencies {
  [k: string]: string | InheritableMatchspecTable | undefined;
}
/**
 * The `conda` version constraints. These constrain the versions of packages that may be installed without explicitly requiring them. If the package is installed as a dependency of another package, it must satisfy these constraints.
 */
export interface FeatureConstraints {
  [k: string]: string | InheritableMatchspecTable | undefined;
}
/**
 * The `conda` dependencies, consisting of a package name and a requirement in [MatchSpec](https://github.com/conda/conda/blob/078e7ee79381060217e1ec7f9b0e9cf80ecc8f3f/conda/models/match_spec.py) format
 */
export interface FeatureDependencies {
  [k: string]: string | InheritableMatchspecTable | undefined;
}
/**
 * The host `conda` dependencies, used in the build process. See https://pixi.sh/latest/build/dependency_types/ for more information.
 */
export interface FeatureHostDependencies {
  [k: string]: string | InheritableMatchspecTable | undefined;
}
/**
 * Platform-specific requirements
 */
export interface SystemRequirements {
  /**
   * The architecture the project supports
   */
  archspec?: string;
  /**
   * The minimum version of CUDA
   */
  cuda?: number | string;
  libc?: Libc;
  /**
   * The minimum version of the Linux kernel
   */
  linux?: number | string;
  /**
   * The minimum version of MacOS
   */
  macos?: number | string;
  /**
   * Whether the project supports UNIX
   */
  unix?: boolean | string;
}
export interface LibcFamily {
  /**
   * The family of the `libc`
   */
  family?: string;
  /**
   * The version of `libc`
   */
  version?: number | string;
}
/**
 * Machine-specific aspects of this feature
 */
export interface FeatureTarget {
  [k: string]: Target | undefined;
}
/**
 * The host `conda` dependencies, used in the build process. See https://pixi.sh/latest/build/dependency_types/ for more information.
 */
export interface ToolPixiForPyprojectTomlHostDependencies {
  [k: string]: string | InheritableMatchspecTable | undefined;
}
/**
 * The project's metadata information.
 */
export interface Workspace {
  /**
   * The authors of the project
   */
  authors?: string[];
  /**
   * The build variants of the project
   */
  'build-variants'?: BuildVariants;
  /**
   * Ordered list of variant definition files.
   */
  'build-variants-files'?: string[];
  /**
   * The type of channel priority that is used in the solve.
   * - 'strict': only take the package from the channel it exist in first.
   * - 'flexible': exhaust the candidates of higher-priority channels before falling back to the next channel, regardless of the version.
   * - 'disabled': group all dependencies together as if there is no channel difference.
   */
  'channel-priority'?: ChannelPriority;
  /**
   * The `conda` channels that can be used in the project. Unless overridden by `priority`, the first channel listed will be preferred.
   */
  channels: Channels;
  'conda-pypi-map'?: CondaPypiMap;
  dependencies?: WorkspaceDependencies;
  /**
   * A short description of the project
   */
  description?: string;
  /**
   * The URL of the documentation of the project
   */
  documentation?: string;
  'exclude-newer'?: WorkspaceExcludeNewer;
  /**
   * The URL of the homepage of the project
   */
  homepage?: string;
  /**
   * The license of the project; we advise using an [SPDX](https://spdx.org/licenses/) identifier.
   */
  license?: string;
  /**
   * The path to the license file of the project
   */
  'license-file'?: string;
  /**
   * The name of the project; we advise use of the name of the repository
   */
  name?: string;
  platforms?: WorkspacePlatforms;
  preview?: Preview;
  'pypi-exclude-newer'?: WorkspacePypiExcludeNewer;
  /**
   * Options related to PyPI indexes for this project
   */
  'pypi-options'?: PyPIOptions;
  /**
   * The path to the readme file of the project
   */
  readme?: string;
  /**
   * The URL of the repository of the project
   */
  repository?: string;
  /**
   * The required version spec for pixi itself to resolve and build the project.
   */
  'requires-pixi'?: string;
  's3-options'?: WorkspaceS3Options;
  /**
   * The strategy that is used in the solve.
   * - 'highest': solve all packages to the highest compatible version.
   * - 'lowest': solve all packages to the lowest compatible version.
   * - 'lowest-direct': solve direct dependencies to the lowest compatible version and transitive ones to the highest compatible version.
   */
  'solve-strategy'?: SolveStrategy;
  target?: TargetTarget1;
  /**
   * The version of the project; we advise use of [SemVer](https://semver.org)
   */
  version?: string;
}
export interface BuildVariants {
  [k: string]: string[] | undefined;
}
/**
 * The mapping configuration for one channel in `conda-pypi-map`.
 */
export interface CondaPypiMapTable {
  /**
   * The URL or path to a mapping file with `conda_name: pypi_name` entries
   */
  location?: string;
  mapping?: Mapping;
  'mapping-mode'?: MappingMode;
  /**
   * Whether Pixi may assume the conda package name is also the PyPI package name when mapping data has no answer. Defaults to true for conda-forge and false for other channels.
   */
  'same-name-heuristic'?: boolean;
}
/**
 * Inline `conda_name: pypi_name` entries; a list maps one conda package to several PyPI names, `false` marks a package as not available on PyPI. Inline entries override entries from `location`.
 */
export interface Mapping {
  [k: string]: string | string[] | false | undefined;
}
/**
 * Inheritable `conda` dependency pool. Members opt in by writing `{ workspace = true }` in any `[package.*-dependencies]` table (or in `[package.build.backend]`). Relative `path` specs resolve against this manifest and are re-anchored per consuming member.
 */
export interface WorkspaceDependencies {
  [k: string]: string | MatchspecTable | undefined;
}
/**
 * The `exclude-newer` cutoff for conda packages together with the releases that are exempt from it.
 */
export interface ExcludeNewerTable {
  /**
   * Exclude any package newer than this timestamp or duration. Can be an absolute timestamp or a relative duration accepted by humantime (for example '0d', '1 week', '2w', '1 month', '1M', '72h', '72 hours', or '1h30m').
   */
  cutoff: string;
  exemptions?: ExcludeNewerTableExemptions;
}
/**
 * Package releases that are never excluded, regardless of their upload time. The value is a version or a match spec table, so `polars = "==1.43.1"` exempts that release only and `py-rattler = "*"` exempts every release.
 */
export interface ExcludeNewerTableExemptions {
  [k: string]: string | ExcludeNewerExemptionTable | undefined;
}
/**
 * The match spec fields that select the releases exempt from `exclude-newer`.
 */
export interface ExcludeNewerExemptionTable {
  /**
   * The build string of the package
   */
  build?: string;
  /**
   * The build number of the package, can be a spec like `>=1` or `<=10` or `1`
   */
  'build-number'?: string;
  /**
   * The channel the packages needs to be fetched from
   */
  channel?: string;
  /**
   * Only exempt the matching releases published up to this point in time, an RFC 3339 timestamp or a date. Later releases, e.g. a new build of an exempt version, are subject to the cutoff as usual.
   */
  cutoff?: string;
  /**
   * The file name of the package
   */
  'file-name'?: string;
  /**
   * Plain string flags used to select package variants
   */
  flags?: string[];
  /**
   * The license of the package
   */
  license?: string;
  /**
   * The license family of the package
   */
  'license-family'?: string;
  /**
   * The md5 hash of the package
   */
  md5?: string;
  /**
   * The sha256 hash of the package
   */
  sha256?: string;
  /**
   * The subdir of the package, also known as platform
   */
  subdir?: string;
  /**
   * The track features of the package
   */
  'track-features'?: string[];
  /**
   * The version of the package in [MatchSpec](https://github.com/conda/conda/blob/078e7ee79381060217e1ec7f9b0e9cf80ecc8f3f/conda/models/match_spec.py) format
   */
  version?: string;
}
/**
 * The grouped CUDA virtual-package table: `cuda = { driver, arch }`.
 *
 * `driver` maps to `__cuda` (equivalent to the bare `cuda = "12.0"` form);
 * `arch` maps to `__cuda_arch` (GPU compute capability) and requires `driver`.
 */
export interface CudaTable {
  /**
   * The `__cuda_arch` GPU compute capability, e.g. `8.6`. Requires `driver`.
   */
  arch?: string;
  /**
   * The `__cuda` driver version, e.g. `12.0`.
   */
  driver: string;
}
/**
 * The `exclude-newer` cutoff for PyPI packages together with the packages that are exempt from it.
 */
export interface PypiExcludeNewerTable {
  /**
   * Exclude any PyPI package newer than this timestamp or duration. Without a cutoff, the cutoff of `exclude-newer` applies to PyPI packages as well.
   */
  cutoff?: string;
  exemptions?: PypiExcludeNewerTableExemptions;
}
/**
 * PyPI packages that are never excluded, regardless of their upload time. Only `*`, which exempts every release of the package, is supported for now.
 */
export interface PypiExcludeNewerTableExemptions {
  [k: string]: '*' | undefined;
}
/**
 * Options related to S3 for this project
 */
export interface WorkspaceS3Options {
  [k: string]: S3Options | undefined;
}
/**
 * Options related to S3 for this project
 */
export interface S3Options {
  /**
   * The endpoint URL to use for the S3 client
   */
  'endpoint-url': string;
  /**
   * Whether to force path style for the S3 client
   */
  'force-path-style': boolean;
  /**
   * The region to use for the S3 client
   */
  region: string;
}
/**
 * The workspace targets
 */
export interface TargetTarget1 {
  [k: string]: WorkspaceTarget | undefined;
}
/**
 * Target-specific configuration for a workspace
 */
export interface WorkspaceTarget {
  /**
   * The build variants for this workspace target
   */
  'build-variants'?: BuildVariants;
}
/**
 * Workspace-wide per-package `exclude-newer` overrides for PyPI packages. Deprecated in favor of the `exemptions` of `[workspace.pypi-exclude-newer]`
 * @deprecated
 */
export interface ToolPixiForPyprojectTomlPypiExcludeNewer {
  [k: string]: string | undefined;
}
/**
 * The targets of the project
 */
export interface ToolPixiForPyprojectTomlTarget {
  [k: string]: Target | undefined;
}
/**
 * Third-party tool configurations, ignored by pixi
 */
export interface Tool {
  [k: string]: unknown | undefined;
}
