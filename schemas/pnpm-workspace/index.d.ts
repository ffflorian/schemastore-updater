/* eslint-disable */

/**
 * Settings delegated to an included source.
 */
export type IncludedSettings = string[];
/**
 * An environment variable placeholder that pnpm expands when it reads the file: ${NAME}, ${NAME-fallback} (fallback when NAME is unset) or ${NAME:-fallback} (fallback when NAME is unset or empty).
 */
export type EnvVariable = string;

/**
 * JSON schema for pnpm-workspace.yaml files
 */
export interface PnpmWorkspaceSpecification {
  /**
   * Workspace package paths. Glob patterns are supported
   */
  packages?: string[];
  /**
   * Delegates settings to other YAML files and to config dependencies. Added in pnpm v12.15.0.
   */
  include?: {
    [k: `../${string}.yaml` | `../${string}.yml` | `./${string}.yaml` | `./${string}.yml`]:
      IncludedSettings | '*' | undefined;
    [k: string]: IncludedSettings | '*' | undefined;
  };
  /**
   * Sets the release-age and trust policy pnpm applies when installing config dependencies and the pnpm version pinned by the packageManager field, before the regular configuration is loaded. Added in pnpm v12.15.0.
   */
  bootConfig?: {
    /**
     * The minimum number of minutes that must pass after a version is published before pnpm will install it.
     */
    minimumReleaseAge?: number;
    /**
     * Packages that are exempt from the minimumReleaseAge check.
     */
    minimumReleaseAgeExclude?: string[];
    /**
     * When set to no-downgrade, installation fails if a package's trust level has decreased compared to previous releases.
     */
    trustPolicy?: 'off' | 'no-downgrade';
    /**
     * Packages or versions that are allowed to install even if they don't satisfy the trust policy requirement.
     */
    trustPolicyExclude?: string[];
    [k: string]: unknown | undefined;
  };
  /**
   * Define dependency version ranges as reusable constants,
   * for later reference in package.json files.
   * This (singular) field creates a catalog named default.
   * The packages may also be nested under catalog.entries to configure cleanup and pnpm add behavior alongside them; without entries, a key named unused refers to a package.
   */
  catalog?:
    | Dependency
    | {
        /**
         * The packages of the default catalog, mapping package names to version ranges. May be an empty map.
         */
        entries: {
          [k: string]: string | undefined;
        };
        /**
         * Controls if and how dependencies are added to the default catalog, when running pnpm add. strict - only allows dependency versions from the catalog; adding a dependency outside the catalog's version range causes an error. prefer - prefers catalog versions, but falls back to direct dependencies if no compatible version is found. manual (default) - does not automatically add dependencies to the catalog. When a file sets both catalog.mode and the top-level catalogMode setting, catalog.mode wins.
         *
         * @default "manual"
         */
        mode?: 'strict' | 'prefer' | 'manual';
        /**
         * Chooses where pnpm add saves a dependency: default for the default catalog, or the name of a named catalog under catalogs. The command-line flags --save-catalog and --save-catalog-name take precedence. When a file sets both catalog.defaultSaveTarget and the top-level saveCatalogName setting, catalog.defaultSaveTarget wins.
         *
         * @default "default"
         */
        defaultSaveTarget?: string;
        /**
         * ignore (the default) or prune. Pruning removes unused catalog entries during installation and covers the default catalog and all named catalogs in catalogs. When a file sets both catalog.unused and catalogPrune, catalog.unused wins.
         *
         * @default "ignore"
         */
        unused?: 'ignore' | 'prune';
      }
    | null;
  /**
   * Define arbitrarily named catalogs
   */
  catalogs?: {
    [k: string]: Catalog | undefined;
  } | null;
  /**
   * Controlling if and how dependencies are added to the default catalog. When the catalog field uses the object form and sets catalog.mode, catalog.mode wins.
   */
  catalogMode?: 'strict' | 'prefer' | 'manual';
  /**
   * When set to `true`, pnpm will remove unused catalog entries during installation. Deprecated: pnpm 13 will not read this setting; use catalog.unused instead. pnpm v12.28.0 warns when it is set.
   */
  cleanupUnusedCatalogs?: boolean;
  /**
   * When set to true, pnpm will remove unused catalog entries during installation. `cleanupUnusedCatalogs` is the deprecated spelling of this setting and continues to work; when both are set, `catalogPrune` wins. When the catalog field uses the object form and sets catalog.unused, catalog.unused wins over this setting. Deprecated: pnpm 13 will not read this setting; use catalog.unused instead. pnpm v12.28.0 warns when it is set.
   */
  catalogPrune?: boolean;
  /**
   * A list of package names that are allowed to be executed during installation.
   */
  onlyBuiltDependencies?: string[];
  /**
   * Used to override any dependency in the dependency graph.
   */
  overrides?: {
    [k: string]: unknown | undefined;
  };
  /**
   * When true, an install that resolves the whole dependency graph warns about every entry in overrides that matched no dependency. Only overrides declared in pnpm-workspace.yaml are checked; entries added by a config dependency or an updateConfig hook are not. Added in pnpm v12.23.0. Deprecated: pnpm 13 will not read this setting; pnpm v12.28.0 warns when it is set and names what to use instead.
   *
   * @default true
   */
  warnUnusedOverrides?: boolean;
  /**
   * Used to extend the existing package definitions with additional information.
   */
  packageExtensions?: {
    /**
     * This interface was referenced by `PnpmWorkspaceSpecification`'s JSON-Schema definition
     * via the `patternProperty` "^.+$".
     */
    [k: string]:
      | {
          dependencies?: Dependency;
          optionalDependencies?: OptionalDependency;
          peerDependencies?: PeerDependency;
          peerDependenciesMeta?: PeerDependencyMeta;
        }
      | undefined;
  };
  /**
   * Describes the releases of a repository that a gh-release: tool is installed from. Use it when pnpm picks the wrong asset or command, or cannot pick one. Each key is the <owner>/<repository> of the specifier. pnpm ignores this setting in the global configuration file; set it in pnpm-workspace.yaml. Added in pnpm v12.27.0.
   */
  ghReleaseTools?: {
    [k: string]:
      | {
          /**
           * The template of the asset's file name. Without it, pnpm picks the asset by its name.
           */
          asset?: string;
          /**
           * The archive format. Without it, the asset's extension gives the format. When several assets fit a platform, pnpm takes the one in this format.
           */
          format?: 'tar.gz' | 'tar.xz' | 'zip' | 'gz' | 'raw';
          /**
           * false keeps asset as written. Otherwise, when format is set, pnpm appends it to an asset name that has no archive extension.
           */
          append_ext?: boolean;
          /**
           * false keeps the names of a Windows asset and its programs as written. Otherwise pnpm appends .exe to one that has no extension.
           */
          complete_windows_ext?: boolean;
          /**
           * The tool's commands. Each has a name, and a src template when its program is not at the top of the archive under that name. Without files, the command is the dependency's alias, and pnpm downloads each archive to find its program.
           */
          files?: {
            /**
             * The command's name.
             */
            name: string;
            /**
             * The template of the program's path inside the archive.
             */
            src?: string;
          }[];
          /**
           * What {{.OS}} and {{.Arch}} render in place of linux, darwin, windows, amd64, and arm64.
           */
          replacements?: {
            [k: string]: string | undefined;
          };
          /**
           * The other fields for single platforms. An item applies to the platforms its goos and goarch name. The first item that applies is used.
           */
          overrides?: {
            /**
             * The operating system the override applies to.
             */
            goos?: 'linux' | 'darwin' | 'windows';
            /**
             * The architecture the override applies to.
             */
            goarch?: 'amd64' | 'arm64';
            asset?: string;
            format?: 'tar.gz' | 'tar.xz' | 'zip' | 'gz' | 'raw';
            append_ext?: boolean;
            complete_windows_ext?: boolean;
            files?: {
              name: string;
              src?: string;
            }[];
            replacements?: {
              [k: string]: string | undefined;
            };
            supported_envs?: string[];
            version_prefix?: string;
          }[];
          /**
           * The platforms the tool is installed on: operating systems, architectures, <system>/<architecture> pairs, or all.
           */
          supported_envs?: string[];
          /**
           * What a release tag has before its version, such as widget- for widget-1.2.3. pnpm skips the tags without it.
           */
          version_prefix?: string;
        }
      | undefined;
  };
  /**
   * Per-workspace-project pnpm settings that replace project-specific .npmrc files.
   */
  packageConfigs?:
    | {
        [k: string]: PackageConfig | undefined;
      }
    | PackageConfig[];
  /**
   * Rules for handling peer dependencies. Deprecated: pnpm 13 will not read this setting; pnpm v12.28.0 warns when it is set and names what to use instead.
   */
  peerDependencyRules?: {
    /**
     * pnpm will not print warnings about missing peer dependencies from this list.
     */
    ignoreMissing?: string[];
    /**
     * Unmet peer dependency warnings will not be printed for peer dependencies of the specified range.
     */
    allowedVersions?: {
      [k: string]: unknown | undefined;
    };
    /**
     * Any peer dependency matching the pattern will be resolved from any version, regardless of the range specified in "peerDependencies".
     */
    allowAny?: string[];
  };
  /**
   * A list of dependencies to run builds for.
   */
  neverBuiltDependencies?: string[];
  /**
   * If set to true, all build scripts (e.g. preinstall, install, postinstall) from dependencies will run automatically, without requiring approval.
   */
  dangerouslyAllowAllBuilds?: boolean;
  /**
   * Specifies a JSON file that lists the only packages permitted to run installation scripts during the pnpm install process.
   */
  onlyBuiltDependenciesFile?: string;
  /**
   * A list of package names that should not be built during installation.
   */
  ignoredBuiltDependencies?: string[];
  /**
   * A list of deprecated versions that the warnings are suppressed.
   */
  allowedDeprecatedVersions?: {
    [k: string]: string | undefined;
  };
  /**
   * A map of dependencies to patch files, or an object that configures patch rules and unused-patch handling.
   */
  patchedDependencies?:
    | {
        [k: string]: string | undefined;
      }
    | {
        /**
         * How pnpm handles patches that match no installed package. error (the default) fails the install, warn reports it, ignore keeps the patch silently, and prune removes the patch entry and patch file.
         *
         * @default "error"
         */
        unused?: 'error' | 'warn' | 'ignore' | 'prune';
        /**
         * Patch selectors and their patch files or per-patch settings.
         */
        rules?: {
          [k: string]:
            | string
            | {
                path?: string;
                unused?: 'error' | 'warn' | 'ignore' | 'prune';
                fixes?: string[];
              }
            | undefined;
        };
      };
  /**
   * When true, installation won't fail if some of the patches from the "patchedDependencies" field were not applied. (Previously named "allowNonAppliedPatches")
   */
  allowUnusedPatches?: boolean;
  /**
   * When true, installation won't fail if some of the patches from the "patchedDependencies" field were not applied.
   */
  allowNonAppliedPatches?: boolean;
  /**
   * Default is undefined. Errors out when a patch with an exact version or version range fails. Ignores failures from name-only patches. When true, prints a warning instead of failing when any patch cannot be applied. When false, errors out for any patch failure.
   */
  ignorePatchFailures?: boolean;
  update?: {
    /**
     * A list of package name patterns that pnpm update and pnpm outdated should skip. Patterns also apply to GitHub Actions checked with update.githubActions or pnpm update --include-github-actions, such as actions/checkout or actions/*. GitHub Actions support was added in pnpm v12.30.0.
     */
    ignoreDeps?: string[];
    /**
     * When true, pnpm update writes a change intent after updating workspace manifests.
     *
     * @default false
     */
    changeset?: boolean;
    /**
     * When true, pnpm update and pnpm outdated also check the GitHub Actions referenced by the repository's workflow files.
     *
     * @default false
     */
    githubActions?: boolean;
    /**
     * The base URL of the GitHub server that hosts the repositories of the GitHub Actions referenced by the workflow files.
     */
    githubActionsServer?: string;
  };
  /**
   * Deprecated: pnpm 13 will not read this setting; use update.ignoreDeps instead. pnpm v12.28.0 warns when it is set.
   */
  updateConfig?: {
    /**
     * A list of packages that should be ignored when running "pnpm outdated" or "pnpm update --latest".
     */
    ignoreDependencies?: string[];
  };
  /**
   * Config dependencies allow you to share and centralize configuration files, settings, and hooks across multiple projects. They are installed before all regular dependencies ('dependencies', 'devDependencies', 'optionalDependencies'), making them ideal for setting up custom hooks, patches, and catalog entries.
   */
  configDependencies?: {
    [k: string]: unknown | undefined;
  };
  audit?: {
    /**
     * Only print advisories with severity greater than or equal to this level.
     *
     * @default "low"
     */
    level?: 'low' | 'moderate' | 'high' | 'critical';
    /**
     * A list of GHSA codes that will be ignored by pnpm audit.
     */
    ignore?: string[];
    /**
     * When `true`, `pnpm audit --fix` removes the `audit.ignore` entries whose GHSA no longer appears in the audit report, so a list of tolerated advisories doesn't accumulate entries for dependencies that are long gone. Added in: v11.25.0 and v12.0.0.
     *
     * @default false
     */
    ignorePrune?: boolean;
  };
  /**
   * Configures pnpm audit. Deprecated: pnpm 13 will not read this setting; use audit instead. pnpm v12.28.0 warns when it is set.
   */
  auditConfig?: {
    /**
     * A list of CVE IDs that will be ignored by "pnpm audit".
     */
    ignoreCves?: string[];
    /**
     * A list of GHSA Codes that will be ignored by "pnpm audit".
     */
    ignoreGhsas?: string[];
  };
  /**
   * A list of scripts that must exist in each project.
   */
  requiredScripts?: string[];
  /**
   * Specifies architectures for which you'd like to install optional dependencies, even if they don't match the architecture of the system running the install. Either a mapping of os, cpu, and libc lists, or a list of exact platform tags to prepare. Since pnpm v12.26.0, the object form also accepts resolve, fetch, and required lists of platform tags, for a lockfile that covers more platforms than each machine downloads.
   */
  supportedArchitectures?:
    | {
        os?: string[];
        cpu?: string[];
        libc?: string[];
        /**
         * Limits lockfile coverage to these platform tags, for optional dependencies, runtimes, aqua tools, and the optional dependencies of config dependencies. A resolve entry of current records the host in the lockfile. Added in pnpm v12.26.0.
         */
        resolve?: string[];
        /**
         * Selects which optional dependencies to install and which aqua tool binaries to cache locally, as platform tags. Defaults to [current]. Changing only fetch works with a frozen lockfile. Added in pnpm v12.26.0.
         */
        fetch?: string[];
        /**
         * Makes resolution fail when an aqua tool lacks a download for one of these platform tags. Each listed platform must also appear in resolve when resolve is set. Optional dependencies stay optional. Added in pnpm v12.26.0.
         */
        required?: string[];
      }
    | string[];
  /**
   * A list of optional dependencies that the install should be skipped. Deprecated: pnpm 13 will not read this setting; pnpm v12.28.0 warns when it is set and names what to use instead.
   */
  ignoredOptionalDependencies?: string[];
  /**
   * When true, pnpm install --force also installs optional dependencies whose os, cpu, or libc do not match the host. When false, --force refetches every package but still skips optional dependencies built for other platforms. pnpm v11 behaved as if this setting were true; prefer supportedArchitectures to install optional dependencies for other platforms on purpose. Added in pnpm v12.7.0.
   *
   * @default false
   */
  forceIgnoresPlatform?: boolean;
  executionEnv?: {
    /**
     * Specifies which exact Node.js version should be used for the project's runtime.
     */
    nodeVersion?: string;
  };
  /**
   * When true, all dependencies are hoisted to node_modules/.pnpm/node_modules.
   */
  hoist?: boolean;
  /**
   * When true, packages from the workspaces are symlinked to either <workspace_root>/node_modules/.pnpm/node_modules or to <workspace_root>/node_modules depending on other hoisting settings (hoistPattern and publicHoistPattern).
   */
  hoistWorkspacePackages?: boolean;
  /**
   * Tells pnpm which packages should be hoisted to node_modules/.pnpm/node_modules
   */
  hoistPattern?: string[];
  /**
   * Unlike hoistPattern, which hoists dependencies to a hidden modules directory inside the virtual store, publicHoistPattern hoists dependencies matching the pattern to the root modules directory.
   */
  publicHoistPattern?: string[];
  /**
   * By default, pnpm creates a semistrict node_modules, meaning dependencies have access to undeclared dependencies but modules outside of node_modules do not.
   */
  shamefullyHoist?: boolean;
  /**
   * The directory in which dependencies will be installed (instead of node_modules).
   */
  modulesDir?: string;
  /**
   * Defines what linker should be used for installing Node packages. Scalar values remain supported. The object form selects a linker with type and groups linker-specific options with it: isolated accepts hoist, hoisted accepts hoistingLimits, and loaded accepts excluded. Configuration sources replace the selected linker; options from a higher-priority object override the same options from lower-priority sources. PNPM_CONFIG_NODE_LINKER and --config.node-linker accept the object as JSON.
   */
  nodeLinker?:
    | 'isolated'
    | 'hoisted'
    | 'pnp'
    | 'loaded'
    | {
        type: 'isolated';
        /**
         * true selects the defaults: public: [] and private: ['*']. false disables both. An object sets the public and private pattern lists; public patterns take precedence when both match.
         */
        hoist?:
          | boolean
          | {
              public?: string[];
              private?: string[];
            };
      }
    | {
        type: 'hoisted';
        /**
         * none hoists as far as possible, workspaces only as far as each workspace package, dependencies only up to each workspace package's direct dependencies.
         */
        hoistingLimits?: 'none' | 'workspaces' | 'dependencies';
      }
    | {
        type: 'loaded';
        /**
         * With nodeLinker.type: loaded, materialize these package names and their complete dependency trees in the global virtual store. Names match all installed versions and peer contexts. Packages outside these trees load directly from the store. Build approval settings still apply.
         */
        excluded?: string[];
      };
  /**
   * When true, pnpm injects the generated node_modules/.package-map.json into pnpm-managed Node.js script environments by adding Node's --experimental-package-map option to NODE_OPTIONS. see https://pnpm.io/settings/node-modules#nodeexperimentalpackagemap. Deprecated since pnpm v12.13.0: use nodePackageMap.mode instead. true is the same as mode: load and false the same as mode: off; nodePackageMap wins when both are set in the same place. pnpm 13 will not read this setting; pnpm v12.28.0 warns when it is set.
   */
  nodeExperimentalPackageMap?: boolean;
  /**
   * Controls how node_modules/.package-map.json is generated. standard - only declared dependencies are available through the package map. loose - also maps packages that are reachable through the installed node_modules layout, which can allow undeclared hoisted dependencies to resolve. Deprecated since pnpm v12.13.0: use nodePackageMap.type instead; nodePackageMap wins when both are set in the same place. pnpm 13 will not read this setting; pnpm v12.28.0 warns when it is set.
   */
  nodePackageMapType?: 'standard' | 'loose';
  /**
   * Groups the package-map settings, which control node_modules/.package-map.json during isolated and hoisted installs. Replaces nodeExperimentalPackageMap and nodePackageMapType, which still work; nodePackageMap takes precedence when both are set in the same place. Added in pnpm v12.13.0.
   */
  nodePackageMap?: {
    /**
     * off - pnpm writes no package map, and an install removes a map that an earlier install left. write-only - pnpm writes the package map for other tools to read; Node.js does not load it. load - pnpm also adds Node's --experimental-package-map option to NODE_OPTIONS in pnpm-managed Node.js script environments.
     *
     * @default "off"
     */
    mode?: 'off' | 'write-only' | 'load';
    /**
     * Controls how node_modules/.package-map.json is generated. standard - only declared dependencies are available through the package map. loose - also maps packages that are reachable through the installed node_modules layout, which can allow undeclared hoisted dependencies to resolve.
     *
     * @default "standard"
     */
    type?: 'standard' | 'loose';
  };
  /**
   * When symlink is set to false, pnpm creates a virtual store directory without any symlinks. It is a useful setting together with nodeLinker=pnp.
   */
  symlink?: boolean;
  /**
   * When false, pnpm will not write any files to the modules directory (node_modules).
   */
  enableModulesDir?: boolean;
  /**
   * Controls whether pnpm asks for confirmation before removing and reinstalling a modules directory that is incompatible with the current install settings. Confirmation is disabled in CI. Supported by pnpm v11.
   *
   * @default true
   */
  confirmModulesPurge?: boolean;
  /**
   * The directory with links to the store.
   */
  virtualStoreDir?: string;
  /**
   * Sets the maximum allowed length of directory names inside the virtual store directory (node_modules/.pnpm).
   */
  virtualStoreDirMaxLength?: number;
  /**
   * Determines where the virtual store is located. When set to project, a separate virtual store is created in each project's node_modules/.pnpm. When set to global, a single store is shared by every project on the machine, with each project's node_modules holding only symlinks into it. The value may also be an environment variable placeholder such as ${PNPM_VIRTUAL_STORE_TYPE:-global}. Added in pnpm v11.23.0.
   */
  virtualStoreType?: 'project' | 'global' | (EnvVariable & {});
  /**
   * Controls the way packages are imported from the store (if you want to disable symlinks inside node_modules, then you need to change the nodeLinker setting, not this one).
   */
  packageImportMethod?: 'auto' | 'hardlink' | 'copy' | 'clone' | 'clone-or-copy';
  /**
   * The time in minutes after which orphan packages from the modules directory should be removed.
   */
  modulesCacheMaxAge?: number;
  /**
   * The time in minutes after which dlx cache expires.
   */
  dlxCacheMaxAge?: number;
  /**
   * The location where all the packages are saved on the disk.
   */
  storeDir?: string;
  /**
   * By default, if a file in the store has been modified, the content of this file is checked before linking it to a project's node_modules.
   */
  verifyStoreIntegrity?: boolean;
  /**
   * Deprecated. Only allows installation with a store server. If no store server is running, installation will fail.
   */
  useRunningStoreServer?: boolean;
  /**
   * Makes pnpm install work against a read-only package store (such as a Nix store or OCI image layer). When enabled, pnpm opens the store's SQLite database in immutable mode and never writes to the store. Works best together with --offline and --frozen-lockfile; incompatible with --force. Added in pnpm v11.7.0.
   */
  frozenStore?: boolean;
  /**
   * How the store records which files each package has. sqlite - one index.db database; SQLite's locking only works between processes on one machine, so this format is for a store on a local disk. files - one file per package in the store's index directory, for a store on a network filesystem that several machines use at once, such as a store shared by CI jobs; each entry is written to a temporary file and renamed into place, so concurrent jobs need no locks. The format belongs to the store: once the index directory exists, every pnpm process uses it whatever its own setting says, and the packages recorded in an existing index.db are not carried over when switching. pnpm v11 reads only index.db. Added in pnpm v12.13.0.
   *
   * @default "sqlite"
   */
  storeIndexFormat?: 'sqlite' | 'files';
  /**
   * Some registries allow the exact same content to be published under different package names and/or versions.
   */
  strictStorePkgContentCheck?: boolean;
  /**
   * When enabled, node_modules contains only symlinks to a central virtual store, rather than to node_modules/.pnpm. Deprecated: pnpm 13 will not read this setting; use virtualStoreType: global instead. pnpm v12.28.0 warns when it is set.
   */
  enableGlobalVirtualStore?: boolean;
  /**
   * When set to false, pnpm won't read or generate a pnpm-lock.yaml file.
   */
  lockfile?:
    | boolean
    | {
        /**
         * When set to true, pnpm records autoDedupe, dedupeInjectedDeps, dedupePeerDependents and linkWorkspacePackages in the settings section of pnpm-lock.yaml. A lockfile that records other values than the current settings is outdated: pnpm install resolves it again, and pnpm install --frozen-lockfile fails. Added in pnpm v12.10.0.
         *
         * @default false
         */
        includeResolutionSettings?: boolean;
        /**
         * With integrityTarget: tar, pnpm-lock.yaml pins the hash of every package's uncompressed tar instead of the compressed .tgz, so the lockfile no longer changes when a registry recompresses its tarballs or serves them as tars. pnpm learns a version's tar hash from the store or by downloading it once, and pnpm audit signatures ties the tar hash to the signed .tgz integrity. Added in pnpm v12.15.0.
         */
        integrityTarget?: 'tar';
        /**
         * The format pnpm writes pnpm-lock.yaml in. v13 is the experimental JSON-like format planned for pnpm 13: JSON indented with tabs, with a trailing comma after every entry, which is still valid YAML. It has one packages entry per package version in place of the packages and snapshots sections, so updating a peer dependency changes only the lines that record its version. pnpm reads lockfiles in both formats whatever this setting is, but pnpm versions without this setting cannot read a v13 lockfile. Added in pnpm v12.19.0.
         *
         * @default "v9"
         */
        format?: 'v9' | 'v13';
      };
  /**
   * The directory in which pnpm-lock.yaml is written, instead of the directory of pnpm-workspace.yaml. A lockfileDir that points at the default lockfile directory installs the same way as leaving it unset.
   */
  lockfileDir?: string;
  /**
   * When true, installation fails if the lockfile is missing or needs to be updated.
   */
  frozenLockfile?: boolean;
  /**
   * When set to true and the available pnpm-lock.yaml satisfies the package.json dependencies directive, a headless installation is performed.
   */
  preferFrozenLockfile?: boolean;
  /**
   * Add the full URL to the package's tarball to every entry in pnpm-lock.yaml.
   */
  lockfileIncludeTarballUrl?: boolean;
  /**
   * Caps the total number of bytes the files of one package may unpack to. Added in pnpm v12.15.0.
   *
   * @default 4294967296
   */
  maxTarballUnpackedSize?: number;
  /**
   * When set to true, the generated lockfile name after installation will be named based on the current branch name to completely avoid merge conflicts.
   */
  gitBranchLockfile?: boolean;
  /**
   * This configuration matches the current branch name to determine whether to merge all git branch lockfile files.
   */
  mergeGitBranchLockfilesBranchPattern?: unknown[] | null;
  /**
   * Max length of the peer IDs suffix added to dependency keys in the lockfile. If the suffix is longer, it is replaced with a hash.
   */
  peersSuffixMaxLength?: number;
  /**
   * The base URL of the npm package registry (trailing slash included).
   */
  registry?: string;
  /**
   * The Certificate Authority signing certificate that is trusted for SSL connections to the registry.
   */
  ca?: string;
  /**
   * A path to a file containing one or multiple Certificate Authority signing certificates.
   */
  cafile?: string;
  /**
   * A client certificate to pass when accessing the registry.
   */
  cert?: string;
  /**
   * A client key to pass when accessing the registry.
   */
  key?: string;
  /**
   * When fetching dependencies that are Git repositories, if the host is listed in this setting, pnpm will use shallow cloning to fetch only the needed commit, not all the history.
   */
  gitShallowHosts?: string[];
  /**
   * A proxy to use for outgoing HTTPS requests. If the HTTPS_PROXY, https_proxy, HTTP_PROXY or http_proxy environment variables are set, their values will be used instead.
   */
  httpsProxy?: string;
  /**
   * A proxy to use for outgoing HTTP requests. If the HTTP_PROXY or http_proxy environment variables are set, proxy settings will be honored by the underlying request library.
   */
  httpProxy?: string;
  /**
   * npm's legacy proxy setting, used as the fallback for both httpsProxy and httpProxy. If the HTTP_PROXY or http_proxy environment variables are set, proxy settings will be honored by the underlying request library.
   */
  proxy?: string;
  /**
   * The IP address of the local interface to use when making connections to the npm registry.
   */
  localAddress?: string;
  /**
   * The maximum number of connections to use per origin (protocol/host/port combination).
   */
  maxsockets?: number;
  /**
   * A comma-separated string of domain extensions that a proxy should not be used for, or a boolean. A null value leaves the setting unset. Since pnpm v12.23.0, any other type fails validation.
   */
  noProxy?: string | boolean | null;
  /**
   * Whether or not to do SSL key validation when making requests to the registry via HTTPS.
   */
  strictSsl?: boolean;
  /**
   * Controls the maximum number of HTTP(S) requests to process simultaneously.
   */
  networkConcurrency?: number;
  /**
   * How many times to retry if pnpm fails to fetch from the registry.
   */
  fetchRetries?: number;
  /**
   * The exponential factor for retry backoff.
   */
  fetchRetryFactor?: number;
  /**
   * The minimum (base) timeout for retrying requests.
   */
  fetchRetryMintimeout?: number;
  /**
   * The maximum fallback timeout to ensure the retry factor does not make requests too long.
   */
  fetchRetryMaxtimeout?: number;
  /**
   * The maximum amount of time to wait for HTTP requests to complete.
   */
  fetchTimeout?: number;
  /**
   * A warning message is displayed if a metadata request to the registry takes longer than the specified threshold (in milliseconds). Added in pnpm v10.18.0.
   */
  fetchWarnTimeoutMs?: number;
  /**
   * A warning message is displayed if the download speed of a tarball from the registry falls below the specified threshold (in KiB/s). Added in pnpm v10.18.0.
   */
  fetchMinSpeedKiBps?: number;
  /**
   * When true, any missing non-optional peer dependencies are automatically installed.
   */
  autoInstallPeers?: boolean;
  /**
   * When set to true, pnpm joins conflicting peer dependency ranges with || and installs the highest version that satisfies any of them. For example, if one dependency requires react@^16.0.0 and another requires react@^17.0.0, pnpm installs the highest react@17. Only semver ranges can be joined; conflicting paths, aliases, or tags leave the peer dependency missing, and identical non-semver specifiers are preserved.
   *
   * @default false
   */
  autoInstallPeersFromHighestMatch?: boolean;
  /**
   * When this setting is set to true, packages with peer dependencies will be deduplicated after peers resolution. Deprecated: pnpm 13 will not read this setting; pnpm v12.28.0 warns when it is set and names what to use instead.
   */
  dedupePeerDependents?: boolean;
  /**
   * When true, a project gets a missing optional peer dependency only if the project's own dependencies already install a version of it. The workspace root's dependencies also count if resolvePeersFromWorkspaceRoot is true; a version that only another workspace project's dependencies install does not. dedupePeerDependents keeps deduplicating everything else, and this setting has no effect when dedupePeerDependents is false, because optional peers are already resolved only from the project's own dependencies then. Changing this setting changes the lockfile. Added in pnpm v12.19.0.
   *
   * @default false
   */
  projectScopedOptionalPeers?: boolean;
  /**
   * When true, every peer dependency of a dependency also makes the matching @types package an optional peer of it: pnpm links the project's @types package (e.g. @types/react for a peer dependency on react) next to every package that peer-depends on the library, as with any optional peer dependency. This lets TypeScript find the types of a peer dependency when the global virtual store is on. A package that already declares the @types package keeps its own declaration, and no @types package nothing in the workspace depends on is installed. Changing this setting changes the lockfile. Added in pnpm v12.12.0.
   *
   * @default false
   */
  addMissingPeerTypes?: boolean;
  /**
   * If this is enabled, commands will fail if there is a missing or invalid peer dependency in the tree.
   */
  strictPeerDependencies?: boolean;
  /**
   * When enabled, dependencies of the root workspace project are used to resolve peer dependencies of any projects in the workspace.
   */
  resolvePeersFromWorkspaceRoot?: boolean;
  /**
   * Controls colors in the output.
   */
  color?: 'always' | 'auto' | 'never';
  /**
   * Controls whether dependency and download progress lines are printed during installation. When set to false (or --no-progress is passed), progress output is suppressed. Warnings, lifecycle script output, and the dependency summary are still printed. Added in pnpm v12.6.0.
   *
   * @default true
   */
  progress?: boolean;
  /**
   * Any logs at or higher than the given level will be shown.
   */
  loglevel?: 'debug' | 'info' | 'warn' | 'error';
  /**
   * Allows you to customize the output style of the logs.
   * https://pnpm.io/cli/install#--reportername
   */
  reporter?: 'silent' | 'default' | 'append-only' | 'ndjson';
  /**
   * Experimental option that enables beta features of the CLI.
   */
  useBetaCli?: boolean;
  /**
   * If this is enabled, the primary behaviour of pnpm install becomes that of pnpm install -r, meaning the install is performed on all workspace or subdirectory packages.
   */
  recursiveInstall?: boolean;
  /**
   * If this is enabled, pnpm will not install any package that claims to not be compatible with the current Node version.
   */
  engineStrict?: boolean;
  /**
   * The location of the npm binary that pnpm uses for some actions, like publishing.
   */
  npmPath?: string;
  /**
   * If this setting is disabled, pnpm will not fail if a different package manager is specified in the packageManager field of package.json. When enabled, only the package name is checked (since pnpm v9.2.0), so you can still run any version of pnpm regardless of the version specified in the packageManager field.
   */
  packageManagerStrict?: boolean;
  /**
   * When enabled, pnpm will fail if its version doesn't exactly match the version specified in the packageManager field of package.json.
   */
  packageManagerStrictVersion?: boolean;
  /**
   * When enabled, pnpm will automatically download and run the version of pnpm specified in the packageManager field of package.json.
   */
  managePackageManagerVersions?: boolean;
  /**
   * Do not execute any scripts defined in the project package.json and its dependencies.
   */
  ignoreScripts?: boolean;
  /**
   * Do not execute any scripts of the installed packages. Scripts of the projects are executed.
   */
  ignoreDepScripts?: boolean;
  /**
   * The maximum number of child processes to allocate simultaneously to build node_modules.
   */
  childConcurrency?: number;
  /**
   * Use and cache the results of (pre/post)install hooks.
   * When a pre/post install script modify the contents of a package (e.g. build output), pnpm saves the modified package in the global store. On future installs on the same machine, pnpm reuses this cached, prebuilt version.
   * An object is the canonical way to declare the remote tier; `sideEffectsCache: true` is the shorthand for reading and writing.
   */
  sideEffectsCache?:
    | boolean
    | {
        /**
         * Restore a build from the cache when one is present. Default true.
         */
        read?: boolean;
        /**
         * Save a package's build output to the cache. Default true.
         */
        write?: boolean;
        /**
         * Packages whose build depends on something pnpm cannot include in the cache key, such as the system libraries a native addon links against. pnpm builds the listed packages in every project and never restores or saves their builds through the side-effects cache, locally or on a remoteCache server. Entries use the same name, @scope/*, and name@version patterns as minimumReleaseAgeExclude, including the scoped name pattern with exact version (@myorg/tool-*@1.2.3) added in pnpm v12.26.0. Added in pnpm v12.14.0.
         */
        exclude?: string[];
        /**
         * Reuse builds across machines by restoring signed, organization-scoped artifacts instead of running the package's lifecycle scripts locally. The artifacts live on the server remoteCache names: a pnpr server, or, since pnpm v12.12.0, a server that speaks the Turborepo Remote Cache API. Added in pnpm v11.25.0 and v12.0.0. The organization and the trust material are set under remoteCache since pnpm v12.12.0 and can still be set here, where they lived before; remoteCache wins where both set a field. Fields describing the act of signing (publish, keyId, builderId, imageDigest, architectureBaseline, buildEnv, trustedKeys, privateKey) are refused in pnpm-workspace.yaml and read from the global configuration file or the environment instead.
         */
        remote?: {
          /**
           * The organization scope of the artifacts.
           */
          org?: string;
          /**
           * An eligibility list of packages that may be restored from the remote cache. A package is only a candidate when it also passes allowBuilds, has requiresBuild: true, and has a verified source integrity.
           */
          packages?: string[];
        };
        /**
         * Tells pnpm what the dependency builds of the project depend on, so builds made for different targets get their own side-effects cache entries in one store. pnpm saves a build under a key that names the platform, the CPU architecture, and the Node.js major that run the install, for example linux;x64;node22. Added in pnpm v12.26.0.
         */
        key?: {
          /**
           * Environment variables whose values the builds depend on, such as the npm_config_runtime that Electron projects set. pnpm hashes their names and values into the key of every build; it stores only the hash, never the values.
           */
          env?: string[];
          /**
           * true leaves the Node.js major out of the key, for a project whose builds target a runtime other than the Node.js that runs pnpm. The platform and the architecture stay in the key.
           *
           * @default false
           */
          excludeNodeVersion?: boolean;
        };
      };
  /**
   * Only use the side effects cache if present, do not create it for new packages. The older spelling of sideEffectsCache: { read: true, write: false }. Deprecated: pnpm 13 will not read this setting; use sideEffectsCache.read and sideEffectsCache.write instead. pnpm v12.28.0 warns when it is set.
   */
  sideEffectsCacheReadonly?: boolean;
  /**
   * The server that shares task results and dependency builds between machines, and the keys every shared artifact is signed and verified with. Read by both sideEffectsCache.remote and the task cache of pnpm pipeline. Only org may be set in pnpm-workspace.yaml; the fields naming the server and its trust material (url, team, trustedKeys, publish, privateKey, keyId, builderId, imageDigest, architectureBaseline, buildEnv) are read from the global configuration file or the PNPM_REMOTE_CACHE_* environment variables instead, and setting them here fails with ERR_PNPM_WORKSPACE_REMOTE_CACHE_TRUST. Added in pnpm v12.12.0.
   */
  remoteCache?: {
    /**
     * The organization that owns the artifacts. On a pnpr server, one of the organizations it declares under artifacts.orgs. It also names the organization pnpm pipeline --report records a run under.
     */
    org?: string;
  };
  /**
   * Set to true to enable UID/GID switching when running package scripts. If set explicitly to false, then installing as a non-root user will fail.
   */
  unsafePerm?: boolean;
  /**
   * Options to pass through to Node.js via the NODE_OPTIONS environment variable.
   */
  nodeOptions?: string;
  /**
   * This setting allows the checking of the state of dependencies before running scripts.
   */
  verifyDepsBeforeRun?: 'install' | 'warn' | 'error' | 'prompt' | false;
  /**
   * When strictDepBuilds is enabled, the installation will exit with a non-zero exit code if any dependencies have unreviewed build scripts (aka postinstall scripts).
   */
  strictDepBuilds?: boolean;
  /**
   * Specifies which exact Node.js version should be used for the project's runtime.
   */
  useNodeVersion?: string;
  /**
   * The Node.js version to use when checking a package's engines setting.
   */
  nodeVersion?: string;
  /**
   * If this is enabled, locally available packages are linked to node_modules instead of being downloaded from the registry.
   */
  linkWorkspacePackages?: boolean | 'deep';
  /**
   * Enables hard-linking of all local workspace dependencies instead of symlinking them.
   */
  injectWorkspacePackages?: boolean;
  /**
   * Injected workspace dependencies are collections of hardlinks, which don't add or remove the files when their sources change.
   */
  syncInjectedDepsAfterScripts?: string[];
  /**
   * If this is enabled, local packages from the workspace are preferred over packages from the registry, even if there is a newer version of the package in the registry.
   */
  preferWorkspacePackages?: boolean;
  /**
   * If this is enabled, pnpm creates a single pnpm-lock.yaml file in the root of the workspace.
   */
  sharedWorkspaceLockfile?: boolean;
  /**
   * This setting controls how dependencies that are linked from the workspace are added to package.json.
   */
  saveWorkspaceProtocol?: boolean | 'rolling';
  /**
   * When executing commands recursively in a workspace, execute them on the root workspace project as well.
   */
  includeWorkspaceRoot?: boolean;
  /**
   * When set to true, no workspace cycle warnings will be printed.
   */
  ignoreWorkspaceCycles?: boolean;
  /**
   * Adding a new dependency to the root workspace package fails, unless the --ignore-workspace-root-check or -w flag is used.
   */
  ignoreWorkspaceRootCheck?: boolean;
  /**
   * When set to true, installation will fail if the workspace has cycles.
   */
  disallowWorkspaceCycles?: boolean;
  /**
   * Set the maximum number of tasks to run simultaneously. For unlimited concurrency use Infinity. You can set the value to <= 0 and it will use amount of CPU cores of the host minus the absolute value of the provided number as: max(1, (number of cores) - abs(workspaceConcurrency)).
   *
   * @default 4
   */
  workspaceConcurrency?: number;
  /**
   * Configure dependency relationships and per-task concurrency limits for recursive runs (`pnpm -r run <script>`). A task is a script in one workspace project; it becomes ready after every task it depends on completes successfully. A task with no entry under tasks defaults to depending on the same task in its workspace dependencies, but once a task has an entry, an omitted dependsOn is the same as `dependsOn: []`.
   */
  tasks?: {
    [k: string]:
      | {
          /**
           * Tasks this task depends on. Each entry is either the task in the same project (e.g. `build`) or the task in each selected workspace dependency of the project (e.g. `^build`).
           */
          dependsOn?: string[];
          /**
           * A positive integer limiting how many instances of this named task may run across workspace projects at once. This limit is separate from workspaceConcurrency.
           */
          concurrency?: number;
          /**
           * Assigns this task to a named concurrency group whose machine-wide limit is configured under concurrencyGroups. Added in pnpm v12.5.0.
           */
          concurrencyGroup?: string;
          /**
           * Waiting tasks take available slots in order of descending priority, with higher values running first. Ties are broken by arrival order. Added in pnpm v12.6.0.
           *
           * @default 0
           */
          priority?: number;
          /**
           * Globs, relative to the project directory, naming the files the task produces. Their presence makes the task cacheable by `pnpm pipeline`; declaring `outputs: []` states the task produces no files. Read by pnpm pipeline only.
           */
          outputs?: string[];
          /**
           * Globs narrowing what goes into the task's cache key. Without it, every tracked file of the project counts. An entry prefixed with `+` adds to that default instead of replacing it. Read by pnpm pipeline only.
           */
          inputs?: string[];
          /**
           * Environment variable names whose values take part in the task's cache key. The values are hashed, never stored. Read by pnpm pipeline only.
           */
          env?: string[];
          /**
           * Set to false to opt a task with declared outputs back out of the `pnpm pipeline` cache. Read by pnpm pipeline only.
           */
          cache?: boolean;
          /**
           * Points Cargo's target and build directories at this path so a Cargo task keeps its local build state between runs and between git worktrees. The directory must be relative to the project and ignored by git. Read by pnpm pipeline only.
           */
          cargoTargetDir?: string;
        }
      | undefined;
  };
  /**
   * Machine-wide concurrency limits for named groups of tasks (assigned via `tasks.<name>.concurrencyGroup`). At most the given number of tasks in a group run at once across pnpm processes sharing the same stateDir, including pnpm pipeline. A missing or zero group limit does not restrict execution. Added in pnpm v12.5.0.
   */
  concurrencyGroups?: {
    [k: string]: number | undefined;
  };
  /**
   * Named sets of task names, keyed by pipeline name, run by `pnpm pipeline [name]`. A pipeline is a set, not a sequence: the order in which its tasks run comes from `tasks.<name>.dependsOn`. The pipeline named `default` runs when no name is given. Added in pnpm v12.4.0 (experimental, pnpm v12 only).
   */
  pipelines?: {
    [k: string]: string[] | undefined;
  };
  /**
   * The git ref the affected selection of `pnpm pipeline` resolves its merge base against. Overridden by the `--base <ref>` option.
   *
   * @default "origin/main"
   */
  pipelineBase?: string;
  /**
   * Cargo (Rust) dependencies support: when enabled, `pnpm install` resolves and installs the workspace's Cargo dependencies next to the npm packages. Multi-ecosystem support is experimental. Added in: v12.4.0 (pnpm v12 only).
   */
  cargo?: {
    /**
     * Whether pnpm install resolves and installs the workspace's Cargo dependencies.
     *
     * @default false
     */
    enabled?: boolean;
  };
  /**
   * If true, pnpm will fail if no packages match the filter
   *
   * @default false
   */
  failIfNoMatch?: boolean;
  /**
   * Glob patterns of changed files to ignore when filtering for the projects changed since a commit or branch.
   *
   * @default []
   */
  changedFilesIgnorePattern?: string[];
  /**
   * Glob patterns of test files. When the changed files of a project all match them, the "changed since" filter leaves out the projects that depend on it.
   *
   * @default []
   */
  testPattern?: string[];
  /**
   * When true, `{<dir>}` filter selectors use the legacy behavior: the selector names a directory and matches every project in the subtree below it. By default `{<dir>}` is matched as a glob pattern, so `{packages/*}` selects the projects one level below packages/ and a `**` reaches deeper. Only applies to user-written selectors; the workspace-root selectors pnpm generates are always matched as globs.
   *
   * @default false
   */
  legacyDirFiltering?: boolean;
  /**
   * By default, pnpm deploy will try creating a dedicated lockfile from a shared lockfile for deployment. If this setting is set to true, the legacy deploy behavior will be used.
   */
  forceLegacyDeploy?: boolean;
  /**
   * Configure how versions of packages installed to a package.json file get prefixed.
   */
  savePrefix?: '^' | '~' | '' | '=';
  /**
   * When set to true, pnpm add saves available @types/* packages in devDependencies alongside registry dependencies. Packages that declare bundled TypeScript types are skipped. Added in pnpm v12.6.0.
   *
   * @default false
   */
  saveTypes?: boolean;
  /**
   * If you pnpm add a package and you don't provide a specific version, then it will install the package at the version registered under the tag from this setting. Since pnpm v12.23.0, pnpm publish also reads it from pnpm-workspace.yaml, the global config.yaml, or PNPM_CONFIG_TAG when --tag is not passed.
   */
  tag?: string;
  /**
   * Specify a custom directory to store global packages.
   */
  globalDir?: string;
  /**
   * Allows to set the target directory for the bin files of globally installed packages.
   */
  globalBinDir?: string;
  /**
   * Controls which globally installed packages get project-aware shims, which are global commands that run the version specified by the current project instead of the globally installed one. A boolean disables (false) or resets to the defaults (true), while an object maps package names to a policy: "auto" (or true) to switch automatically when publisher-authenticated, "prompt" to confirm on each use, "always" to switch unconditionally, or false to disable. Object entries merge with the built-in defaults ({"node": "auto", "deno": "auto", "bun": "auto"}). Added in pnpm v12.0.0-rc.2.
   */
  globalShims?:
    | boolean
    | {
        [k: string]: 'auto' | 'prompt' | 'always' | boolean | undefined;
      };
  /**
   * The location where all the packages are saved on the disk.
   */
  stateDir?: string;
  /**
   * The location of the cache (package metadata and dlx).
   */
  cacheDir?: string;
  /**
   * When true, all the output is written to stderr.
   */
  useStderr?: boolean;
  /**
   * When true, pnpm will check for updates to the installed packages and notify the user.
   */
  updateNotifier?: boolean;
  /**
   * Explicitly tells pnpm whether the current environment is a Continuous Integration system, overriding pnpm's automatic CI detection. Added in pnpm v10.12.1.
   */
  ci?: boolean;
  /**
   * On macOS, exclude newly created pnpm directories from Time Machine backups by marking them with the com.apple.metadata:com_apple_backup_excludeItem extended attribute. Read from the global configuration file or the PNPM_CONFIG_MACOS_BACKUP_* environment variables; ignored in project pnpm-workspace.yaml files. Added in pnpm v12.6.0.
   */
  macosBackup?: {
    /**
     * When true on macOS, newly created node_modules, virtual-store, and similar directories are marked so Time Machine skips them.
     *
     * @default false
     */
    excludeModulesDir?: boolean;
    /**
     * When true on macOS, newly created package-store directories are marked so Time Machine skips them.
     *
     * @default false
     */
    excludeStoreDir?: boolean;
  };
  /**
   * Create symlinks to executables in node_modules/.bin instead of command shims. This setting is ignored on Windows, where only command shims work.
   */
  preferSymlinkedExecutables?: boolean;
  /**
   * During installation the dependencies of some packages are automatically patched. If you want to disable this, set this config to false.
   */
  ignoreCompatibilityDb?: boolean;
  /**
   * Determines how pnpm resolves dependencies, See https://pnpm.io/settings#resolutionmode
   */
  resolutionMode?: 'highest' | 'time-based' | 'lowest-direct';
  /**
   * Set this to true if the registry that you are using returns the "time" field in the abbreviated metadata. Deprecated: pnpm 13 will not read this setting; declare the registry in registries with supportsTimeField instead. pnpm v12.28.0 warns when it is set.
   */
  registrySupportsTimeField?: boolean;
  /**
   * When false, the NODE_PATH environment variable is not set in the command shims.
   */
  extendNodePath?: boolean;
  /**
   * When deploying a package or installing a local package, all files of the package are copied.
   */
  deployAllFiles?: boolean;
  /**
   * When set to true, pnpm install and pnpm add deduplicate compatible dependency versions during installation. If a dependency appears at multiple versions and one version satisfies every range in the workspace, pnpm picks that version for all of them. Frozen installs (--frozen-lockfile) leave the lockfile unchanged; deduplication only runs when the lockfile is being written. Added in pnpm v12.6.0.
   *
   * @default false
   */
  autoDedupe?: boolean;
  /**
   * When set to true, dependencies that are already symlinked to the root node_modules directory of the workspace will not be symlinked to subproject node_modules directories.
   */
  dedupeDirectDeps?: boolean;
  /**
   * When this setting is enabled, dependencies that are injected will be symlinked from the workspace whenever possible.
   */
  dedupeInjectedDeps?: boolean;
  /**
   * When enabled, a fast check will be performed before proceeding to installation. This way a repeat install or an install on a project with everything up-to-date becomes a lot faster.
   */
  optimisticRepeatInstall?: boolean;
  /**
   * Check if current branch is your publish branch, clean, and up-to-date with remote.
   */
  gitChecks?: boolean;
  /**
   * UNDOCUMENTED. When `true`, `pnpm publish` writes the README file's content into the published package.json (the `readme` field), so registries such as npmjs.com render the package's README. Added in pnpm 6.28.0; pnpm does not embed the README unless this is enabled. It also won't override a `readme` field already set in the package.json
   */
  embedReadme?: boolean;
  /**
   * The primary branch of the repository which is used for publishing the latest changes. Since pnpm v12.23.0, an empty value allows both master and main.
   */
  publishBranch?: string;
  /**
   * After uploading a package, wait up to this many milliseconds for the published version and its tarball to become available from the registry. If they are not available in time, the command fails. 0 disables the check. When publishing recursively, pnpm confirms that a package is available before it publishes the packages that depend on it. Added in pnpm v12.7.0.
   *
   * @default 0
   */
  publishWaitTimeout?: number;
  /**
   * Sets the default for pnpm publish --access. When set, it takes precedence over publishConfig.access. Configure it in pnpm-workspace.yaml or the global config.yaml, or with PNPM_CONFIG_ACCESS. Read from configuration since pnpm v12.23.0.
   */
  access?: 'public' | 'restricted';
  /**
   * Versioning settings for pnpm's native workspace release management, used by `pnpm change` and recursive `pnpm version`.
   */
  versioning?: {
    /**
     * Groups of workspace projects that always release together at one shared version. The shared version is the highest current version in the group, bumped by the largest bump any member needs.
     */
    fixed?: string[][];
    /**
     * Workspace projects permanently excluded from versioning and dependent propagation.
     */
    ignore?: string[];
    /**
     * When false, pnpm change leaves private packages out of the packages it offers, and naming one on the command line fails. A private package can still be bumped as a dependent. Added in pnpm v12.23.0.
     *
     * @default true
     */
    includePrivatePackages?: boolean;
    /**
     * pnpm version -r treats the private packages in this list as published: it checks the registry for their first release and stores their changelog sections according to versioning.changelog.storage. Added in pnpm v12.28.0.
     */
    publishedPrivatePackages?: string[];
    /**
     * Caps the bump that a release from the current checkout may apply, after dependent propagation and fixed-group resolution.
     */
    maxBump?: 'patch' | 'minor' | 'major';
    /**
     * Maps a workspace project to a release lane. Unlisted projects are on the reserved `main` lane and release stable versions.
     */
    lanes?: {
      [k: string]: string | undefined;
    };
    /**
     * Ties member projects to a lead project and constrains their major versions to the lead's major-version band.
     */
    epics?: {
      /**
       * Lead workspace project name or a `./`-prefixed workspace-relative directory.
       */
      lead: string;
      /**
       * Project selectors matched in order, supporting name globs, `./`-prefixed directory globs, and `!`-prefixed negations.
       */
      packages: string[];
    }[];
    /**
     * Controls where release changelog content is stored.
     */
    changelog?: {
      /**
       * Changelog storage mode. `registry` composes changelog entries at publish time, while `repository` commits CHANGELOG.md files in packages.
       */
      storage?: 'registry' | 'repository';
    };
  };
  /**
   * When publishing from a supported cloud CI/CD system, the package will be publicly linked to where it was built and published from.
   */
  provenance?: boolean;
  /**
   * The location of the local pnpmfile.
   */
  pnpmfile?: string;
  /**
   * The location of a global pnpmfile. A global pnpmfile is used by all projects during installation.
   */
  globalPnpmfile?: string;
  /**
   * .pnpmfile.cjs will be ignored. Useful together with --ignore-scripts when you want to make sure that no script gets executed during install.
   */
  ignorePnpmfile?: boolean;
  /**
   * The generated patch file will be saved to this directory.
   */
  patchesDir?: string;
  /**
   * When true, pnpm will run any pre/post scripts automatically.
   */
  enablePrePostScripts?: boolean;
  /**
   * The shell to use for scripts run with the pnpm run command.
   */
  scriptShell?: string;
  /**
   * When true, pnpm will use a JavaScript implementation of a bash-like shell to execute scripts.
   */
  shellEmulator?: boolean;
  /**
   * Saved dependencies will be configured with an exact version rather than using pnpm's default semver range operator.
   */
  saveExact?: boolean;
  /**
   * minimumReleaseAge defines the minimum number of minutes that must pass after a version is published before pnpm will install it. This applies to all dependencies, including transitive ones. The age is counted back from referenceTime when that setting is set.
   */
  minimumReleaseAge?: number;
  /**
   * If you set `minimumReleaseAge` but need certain dependencies to always install the newest version immediately, you can list them under `minimumReleaseAgeExclude`. A bare name or name pattern (@myorg/*) applies to all versions of the package. Versioned entries (name@1.2.3, or a disjunction name@4.47.0 || 5.102.1) exempt specific versions, and since pnpm v12.26.0 a scoped name pattern with an exact version (@myorg/tool-*@1.2.3) exempts matching packages only at that version.
   */
  minimumReleaseAgeExclude?: string[];
  /**
   * The reference time, as an RFC 3339 timestamp, used to evaluate time-dependent settings. minimumReleaseAge and trustPolicyIgnoreAfter count back from this time during resolution and lockfile verification. When unset, pnpm uses the current time. Set it in pnpm-workspace.yaml or with PNPM_CONFIG_REFERENCE_TIME; the global config.yaml does not apply it. A value that is not a timestamp, or is more than 10 minutes in the future, fails the command. Added in pnpm v12.23.0.
   */
  referenceTime?: string;
  /**
   * Controls how pnpm behaves when no version of a dependency satisfies the minimumReleaseAge constraint within the requested range.
   * https://pnpm.io/settings#minimumreleaseagestrict
   */
  minimumReleaseAgeStrict?: boolean;
  /**
   * When set to true, pnpm add, pnpm update, and pnpm remove prune the entries of minimumReleaseAgeExclude in pnpm-workspace.yaml that the freshly written lockfile no longer resolves: a version that is gone is dropped (an entry is removed once none of its versions remain), and an entry for a package that is no longer in the lockfile is removed too. Name patterns (@myorg/*) are always kept.
   */
  minimumReleaseAgeExcludePrune?: boolean;
  /**
   * Bypass staleness checks for cached data. Missing data will still be requested from the server.
   */
  preferOffline?: boolean;
  /**
   * When set to no-downgrade, pnpm will fail if a package's trust level has decreased compared to previous releases. For example, if a package was previously published by a trusted publisher but now only has provenance or no trust evidence, installation will fail. This helps prevent installing potentially compromised versions.
   */
  trustPolicy?: 'off' | 'no-downgrade';
  /**
   * You can now list one or more specific packages or versions that pnpm should allow to install, even if those packages don't satisfy the trust policy requirement. Versioned name patterns follow the same rules as minimumReleaseAgeExclude; since pnpm v12.26.0 a scoped name pattern with an exact version (@myorg/tool-*@1.2.3) exempts matching packages only at that version.
   */
  trustPolicyExclude?: string[];
  /**
   * When set to `true`, `pnpm add`, `pnpm update`, and `pnpm remove` prune the entries of [`trustPolicyExclude`](#trustpolicyexclude) in `pnpm-workspace.yaml` that the freshly written lockfile no longer resolves: a version that is gone is dropped (an entry is removed once none of its versions remain), and an entry for a package that is no longer in the lockfile is removed too. Name patterns (`@myorg/*`) are always kept.
   */
  trustPolicyExcludePrune?: boolean;
  /**
   * A map of package matchers to explicitly allow (`true`) or disallow (`false`) script execution. This field replaces `onlyBuiltDependencies` and `ignoredBuiltDependencies` (which are also deprecated by this new setting), providing a single source of truth.
   */
  allowBuilds?: {
    [k: string]: unknown | undefined;
  };
  /**
   * When set to true, it prevents the resolution of exotic protocols (like git+ssh: or direct https: tarballs) in transitive dependencies. Only direct dependencies are allowed to use exotic sources.
   */
  blockExoticSubdeps?: boolean;
  /**
   * Allows ignoring the trust policy check for packages published more than the specified number of minutes ago. This is useful when enabling strict trust policies, as it allows older versions of packages (which may lack a process for publishing with signatures or provenance) to be installed without manual exclusion, assuming they are safe due to their age. The age is counted back from referenceTime when that setting is set.
   */
  trustPolicyIgnoreAfter?: number;
  /**
   * Controls the level of issues reported by `pnpm audit`. When set to 'low', all vulnerabilities are reported. When set to 'moderate', 'high', or 'critical', only vulnerabilities with that severity or higher are reported. Deprecated: pnpm 13 will not read this setting; use audit.level instead. pnpm v12.28.0 warns when it is set.
   */
  auditLevel?: 'low' | 'moderate' | 'high' | 'critical';
  /**
   * When enabled, peer dependency suffixes use version-only identifiers (`name@version`) instead of full dep paths, eliminating nested suffixes like `(foo@1.0.0(bar@2.0.0))`. This dramatically reduces the number of package instances in projects with many recursive peer dependencies. Deprecated: pnpm 13 will not read this setting; pnpm v12.28.0 warns when it is set and names what to use instead.
   */
  dedupePeers?: boolean;
  /**
   * The path to a file containing registry authentication tokens. By default, pnpm reads auth tokens from ~/.npmrc as a fallback for registry authentication. Use this setting to point to a different file instead.
   */
  npmrcAuthFile?: string;
  /**
   * When `true`, pnpm skips the `minimumReleaseAge` check for a package whose registry metadata does not include the time field (some private registries and mirrors omit it). Set to `false` to fail resolution in that case instead of installing the package.
   */
  minimumReleaseAgeIgnoreMissingTime?: boolean;
  /**
   * Configures the registries packages resolve from, in one of two shapes. The declaration shape keys each registry by its URL and states everything about it in one place: which scopes and bare-specifier prefix are routed to it, how it lays out tarball URLs, and whether its abbreviated metadata carries the `time` field. The older shape maps the `default` registry and `@`-prefixed scopes straight to registry URLs. The two shapes cannot be mixed.
   * https://pnpm.io/settings#registries
   */
  registries?:
    /**
     * Registries keyed by URL, each declaring the routes that reach it and how it serves packages.
     */
    | {
        /**
         * Declares one registry: the routes that reach it and how it serves packages.
         */
        [k: string]:
          | {
              /**
               * The `@`-prefixed scopes routed to this registry. A bare `@` makes this the default registry — the one packages resolve from when no scope matches.
               */
              scopes?: string[];
              /**
               * The bare-specifier prefix this registry answers to, as in `pnpm add work:^1.0.0`.
               */
              prefix?: string;
              /**
               * The package ecosystem this registry serves. Set to `cargo` to declare a custom Cargo sparse index (since pnpm v12.5.0); only one Cargo index may be declared. Without a declaration, pnpm uses https://index.crates.io.
               */
              ecosystem?: 'cargo';
              /**
               * The software serving this registry: `npm` behaves like registry.npmjs.org, which serves a scoped package from the percent-encoded path as well as the unencoded one; `artifactory` repeats the scope in a scoped package's tarball filename; `pnpr` serves uncompressed tars with zstd or gzip content coding, and keeps tarball URLs out of pnpm-lock.yaml (since pnpm v12.15.0).
               */
              serverType?: 'npm' | 'artifactory' | 'pnpr';
              /**
               * Whether this registry's abbreviated metadata carries the `time` field. registry.npmjs.org does not; Verdaccio and several proxies do.
               */
              supportsTimeField?: boolean;
            }
          | undefined;
      }
    /**
     * The older `scope: url` shape. The `default` key sets the main registry (equivalent to the `registry` `.npmrc` setting); each other key routes a scope to a registry URL.
     */
    | {
        [k: string]: string | undefined;
      };
  /**
   * Defines named registry aliases that can be used as a prefix when installing packages, e.g. `pnpm add work:@corp/lib@^2.0.0` resolves `@corp/lib@^2.0.0` against the configured URL. Built-in aliases `gh:` (https://npm.pkg.github.com/) and `npmjs:` (https://registry.npmjs.org/) work without any configuration and can be overridden. An alias must start with a letter and contain only letters, digits, `.`, `_`, and `-`. Added in pnpm 11.1.0. Deprecated: pnpm 13 will not read this setting; declare the registry in registries with a prefix instead. pnpm v12.28.0 warns when it is set.
   */
  namedRegistries?: {
    [k: string]: string | undefined;
  };
  /**
   * URL of a pnpr server for install acceleration. When set, pnpm install offloads dependency resolution to the remote server: pnpm sends its workspace manifests and registry configuration, the server resolves the dependency graph and returns the lockfile, while tarballs are downloaded directly from their registries. If the server refuses a setting the install uses, or cannot return the lockfile format pnpm reads, pnpm prints a warning and resolves locally. May also be set with the --config.pnprServer=<url> command-line option or the PNPM_CONFIG_PNPR_SERVER environment variable.
   */
  pnprServer?: string;
  /**
   * When set to true, pnpm populates the virtual store without creating importer symlinks, hoisting, bin links, or running lifecycle scripts. This is useful for pre-populating a store (e.g., in Nix builds) without creating unnecessary project-level artifacts. pnpm fetch uses this mode internally.
   */
  virtualStoreOnly?: boolean;
  /**
   * Overrides the `onFail` behavior of both the `packageManager` field and `devEngines.packageManager` when the running pnpm version does not match the declared one.
   */
  pmOnFail?: 'download' | 'error' | 'warn' | 'ignore';
  /**
   * Controls whether pnpm installs runtime entries declared in `devEngines.runtime`. Set to false when the runtime is provisioned separately, such as in a CI matrix.
   */
  runtime?: boolean;
  /**
   * Overrides the `onFail` field of `devEngines.runtime` (and `engines.runtime`) in the root project's `package.json`. This is useful when you want a different local behavior than what is written in the manifest — for instance, forcing pnpm to download the declared runtime even when the manifest sets `onFail: "warn"`.
   */
  runtimeOnFail?: 'download' | 'error' | 'warn' | 'ignore';
  /**
   * Configure custom Node.js download mirrors in `pnpm-workspace.yaml`. The keys are release channels (`release`, `rc`, `nightly`, `v8-canary`, etc.) and the values are base URLs.
   */
  nodeDownloadMirrors?: {
    [k: string]: string | undefined;
  };
  /**
   * A new trustLockfile setting controls whether pnpm install re-applies the `minimumReleaseAge` / `trustPolicy: 'no-downgrade'` checks to every entry in the loaded lockfile. When true, the install treats the lockfile as already-trusted and skips the verification pass — useful for closed-source projects where every commit comes from a trusted author. The default is false, so verification stays on by default.
   */
  trustLockfile?: boolean;
  /**
   * Added a new hoistingLimits setting for `nodeLinker: hoisted` installs, mirroring yarn's `nmHoistingLimits`. It accepts `none` (the default — hoist as far as possible), workspaces (hoist only as far as each workspace package), or dependencies (hoist only up to each workspace package's direct dependencies).
   */
  hoistingLimits?: 'none' | 'workspaces' | 'dependencies';
  /**
   * What each dependency may do, keyed by package. The keys have the same forms as the keys of allowBuilds. false records a denial, so the package is not offered for approval again. pnpm approve writes these entries. Added in pnpm v12.11.0.
   */
  permissions?:
    | PermissionRules
    | {
        /**
         * How pnpm handles selectors in permissions or allowBuilds that match no dependency during a full workspace resolution. warn (the default) reports them; ignore keeps the entries for future installs; prune removes unused permissions and allowBuilds entries.
         */
        unused?: 'warn' | 'ignore' | 'prune';
        rules?: PermissionRules;
      };
  /**
   * Agent skills that approved dependencies ship. Added in pnpm v12.11.0.
   */
  skills?: {
    /**
     * The directories, relative to the workspace root, that pnpm links approved agent skills into. When set, it replaces the detected directories, and pnpm creates the ones that are missing. An empty list turns agent skills off.
     */
    dirs?: string[];
  };
}
/**
 * Dependencies are specified with a simple hash of package name to version range.
 * The version range is a string which has one or more space-separated descriptors.
 * Dependencies can also be identified with a tarball or git URL.
 *
 */
export interface Dependency {
  [k: string]: string | undefined;
}
/**
 * Define dependency version ranges as reusable constants,
 * for later reference in package.json files.
 * This (singular) field creates a catalog named default.
 *
 */
export interface Catalog {
  [k: string]: string | undefined;
}
/**
 * Specifies dependencies that are optional for your project. These dependencies are attempted to be installed during the npm install process, but if they fail to install, the installation process will not fail.
 */
export interface OptionalDependency {
  [k: string]: string | undefined;
}
/**
 * Specifies dependencies that are required by the package but are expected to be provided by the consumer of the package.
 */
export interface PeerDependency {
  [k: string]: string | undefined;
}
/**
 * When a user installs your package, warnings are emitted if packages specified in "peerDependencies" are not already installed. The "peerDependenciesMeta" field serves to provide more information on how your peer dependencies are utilized. Most commonly, it allows peer dependencies to be marked as optional. Metadata for this field is specified with a simple hash of the package name to a metadata object.
 */
export interface PeerDependencyMeta {
  [k: string]:
    | {
        /**
         * Specifies that this peer dependency is optional and should not be installed automatically.
         */
        optional?: boolean;
        [k: string]: unknown | undefined;
      }
    | undefined;
}
/**
 * Per-package pnpm configuration applied to workspace projects matched by package name or selector.
 */
export interface PackageConfig {
  /**
   * When true, all dependencies are hoisted to node_modules/.pnpm/node_modules.
   */
  hoist?: boolean;
  /**
   * Tells pnpm which packages should be hoisted to node_modules/.pnpm/node_modules
   */
  hoistPattern?: string[];
  /**
   * Workspace project names or selectors matched by this package configuration.
   */
  match?: string[];
  /**
   * The directory in which dependencies will be installed.
   */
  modulesDir?: string;
  /**
   * Used to override any dependency in the dependency graph.
   */
  overrides?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Saved dependencies will be configured with an exact version rather than using pnpm's default semver range operator.
   */
  saveExact?: boolean;
  /**
   * Configure how versions of packages installed to a package.json file get prefixed.
   */
  savePrefix?: '^' | '~' | '' | '=';
  [k: string]: unknown | undefined;
}
/**
 * What each dependency may do, keyed by package. The keys have the same forms as the keys of allowBuilds.
 */
export interface PermissionRules {
  [k: string]: PermissionRule | undefined;
}
/**
 * The capabilities a dependency is allowed to use.
 */
export interface PermissionRule {
  /**
   * The package may run its build scripts. Outranks the package's allowBuilds entry.
   */
  build?: boolean | string;
  /**
   * pnpm may link the agent skills the package ships into the project's agent skill directories. true links every skill the package ships, false links none, and a list of skill names links exactly those. A skill outside the list is not offered for approval again. The list form was added in pnpm v12.18.0.
   */
  skills?: boolean | string | string[];
}
