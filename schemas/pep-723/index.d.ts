/* eslint-disable */

/**
 * Metadata and configuration for uv.
 */
export type CombinedOptions = (
  | {
      preview?: never;
    }
  | {
      'preview-features'?: never;
    }
) & {
  /**
   * The default version specifier when adding a dependency.
   *
   * When adding a dependency to the project, if no constraint or URL is provided, a constraint
   * is added based on the latest compatible version of the package. By default, a lower bound
   * constraint is used, e.g., `>=1.2.3`.
   *
   * When `--frozen` is provided, no resolution is performed, and dependencies are always added
   * without constraints.
   *
   * This option is in preview and may change in any future release.
   */
  'add-bounds'?: AddBoundsKind | null;
  /**
   * Allow insecure connections to host.
   *
   * Expects to receive either a hostname (e.g., `localhost`), a host-port pair (e.g.,
   * `localhost:8080`), or a URL (e.g., `https://localhost`).
   *
   * WARNING: Hosts included in this list will not be verified against the system's certificate
   * store. Only use `--allow-insecure-host` in a secure network with verified sources, as it
   * bypasses SSL verification and could expose you to MITM attacks.
   */
  'allow-insecure-host'?: TrustedHost[] | null;
  /**
   * Control when to generate PEP 740 publish attestations.
   *
   * With the `pypi-attestations` preview feature enabled, uv signs distributions by default
   * when using trusted publishing on PyPI or TestPyPI. Use `always` to require signing, even
   * on other indexes, or `never` to upload only attestations that already exist.
   *
   * Signing sends the filename and digest to Sigstore's public instance and records the
   * signing identity and signature in its public transparency log.
   */
  attestations?: Attestations | null;
  audit?: AuditOptions | null;
  /**
   * Configuration for the uv build backend.
   *
   * Note that those settings only apply when using the `uv_build` backend, other build backends
   * (such as hatchling) have their own configuration.
   */
  'build-backend'?: BuildBackendSettings | null;
  /**
   * Constraints to apply when solving build dependencies.
   *
   * Build constraints are used to restrict the versions of build dependencies that are selected
   * when building a package during resolution or installation.
   *
   * Including a package as a constraint will _not_ trigger installation of the package during
   * a build; instead, the package must be requested elsewhere in the project's build dependency
   * graph.
   *
   * !!! note
   *     In `uv lock`, `uv sync`, and `uv run`, uv will only read `build-constraint-dependencies` from
   *     the `pyproject.toml` at the workspace root, and will ignore any declarations in other
   *     workspace members or `uv.toml` files.
   *
   * Hashes can be included to verify downloaded build dependency archives. To provide hashes,
   * use a table with `requirement` and `hashes`. uv records these hashes in `uv.lock`.
   */
  'build-constraint-dependencies'?: BuildConstraintDependency[] | null;
  /**
   * Path to the cache directory.
   *
   * Defaults to `$XDG_CACHE_HOME/uv` or `$HOME/.cache/uv` on Linux and macOS, and
   * `%LOCALAPPDATA%\uv\cache` on Windows.
   */
  'cache-dir'?: string | null;
  /**
   * The keys to consider when caching builds for the project.
   *
   * Cache keys enable you to specify the files or directories that should trigger a rebuild when
   * modified. By default, uv will rebuild a project whenever the `pyproject.toml`, `setup.py`,
   * or `setup.cfg` files in the project directory are modified, or if a `src` directory is
   * added or removed, i.e.:
   *
   * ```toml
   * cache-keys = [{ file = "pyproject.toml" }, { file = "setup.py" }, { file = "setup.cfg" }, { dir = "src" }]
   * ```
   *
   * As an example: if a project uses dynamic metadata to read its dependencies from a
   * `requirements.txt` file, you can specify `cache-keys = [{ file = "requirements.txt" }, { file = "pyproject.toml" }]`
   * to ensure that the project is rebuilt whenever the `requirements.txt` file is modified (in
   * addition to watching the `pyproject.toml`).
   *
   * Globs are supported, following the syntax of the [`glob`](https://docs.rs/glob/0.3.1/glob/struct.Pattern.html)
   * crate. For example, to invalidate the cache whenever a `.toml` file in the project directory
   * or any of its subdirectories is modified, you can specify `cache-keys = [{ file = "** /*.toml" }]`.
   * Note that the use of globs can be expensive, as uv may need to walk the filesystem to
   * determine whether any files have changed.
   *
   * Cache keys can also include version control information. For example, if a project uses
   * `setuptools_scm` to read its version from a Git commit, you can specify `cache-keys = [{ git = { commit = true } }, { file = "pyproject.toml" }]`
   * to include the current Git commit hash in the cache key (in addition to the
   * `pyproject.toml`). Git tags are also supported via `cache-keys = [{ git = { commit = true, tags = true } }]`.
   *
   * Cache keys can also include environment variables. For example, if a project relies on
   * `MACOSX_DEPLOYMENT_TARGET` or other environment variables to determine its behavior, you can
   * specify `cache-keys = [{ env = "MACOSX_DEPLOYMENT_TARGET" }]` to invalidate the cache
   * whenever the environment variable changes.
   *
   * Cache keys only affect the project defined by the `pyproject.toml` in which they're
   * specified (as opposed to, e.g., affecting all members in a workspace), and all paths and
   * globs are interpreted as relative to the project directory.
   */
  'cache-keys'?: CacheKey[] | null;
  /**
   * Check an index URL for existing files to skip duplicate uploads.
   *
   * This option allows retrying publishing that failed after only some, but not all files have
   * been uploaded, and handles error due to parallel uploads of the same file.
   *
   * Before uploading, the index is checked. If the exact same file already exists in the index,
   * the file will not be uploaded. If an error occurred during the upload, the index is checked
   * again, to handle cases where the identical file was uploaded twice in parallel.
   *
   * The exact behavior will vary based on the index. When uploading to PyPI, uploading the same
   * file succeeds even without `--check-url`, while most other indexes error.
   *
   * The index must provide one of the supported hashes (SHA-256, SHA-384, or SHA-512).
   */
  'check-url'?: IndexUrl | null;
  /**
   * Compile Python files to bytecode after installation.
   *
   * By default, uv does not compile Python (`.py`) files to bytecode (`__pycache__/*.pyc`);
   * instead, compilation is performed lazily the first time a module is imported. For use-cases
   * in which start time is critical, such as CLI applications and Docker containers, this option
   * can be enabled to trade longer installation times for faster start times.
   *
   * When enabled, uv will process the entire site-packages directory (including packages that
   * are not being modified by the current operation) for consistency. Like pip, it will also
   * ignore errors.
   */
  'compile-bytecode'?: boolean | null;
  /**
   * The maximum number of source distributions that uv will build concurrently at any given
   * time.
   *
   * Defaults to the number of available CPU cores.
   */
  'concurrent-builds'?: number | null;
  /**
   * The maximum number of in-flight concurrent downloads that uv will perform at any given
   * time.
   */
  'concurrent-downloads'?: number | null;
  /**
   * The number of threads used when installing and unzipping packages.
   *
   * Defaults to the number of available CPU cores.
   */
  'concurrent-installs'?: number | null;
  /**
   * Settings to pass to the [PEP 517](https://peps.python.org/pep-0517/) build backend,
   * specified as `KEY=VALUE` pairs.
   */
  'config-settings'?: ConfigSettings | null;
  /**
   * Settings to pass to the [PEP 517](https://peps.python.org/pep-0517/) build backend for specific packages,
   * specified as `KEY=VALUE` pairs.
   *
   * Accepts a map from package names to string key-value pairs.
   */
  'config-settings-package'?: PackageConfigSettings | null;
  /**
   * A list of sets of conflicting groups or extras.
   */
  conflicts?: SchemaConflicts | null;
  /**
   * PEP 508-style requirements, e.g., `ruff==0.5.0`, or `ruff @ https://...`.
   */
  'constraint-dependencies'?: string[] | null;
  /**
   * The list of `dependency-groups` to install by default.
   *
   * Can also be the literal `"all"` to default enable all groups.
   */
  'default-groups'?: DefaultGroups | null;
  /**
   * Additional settings for `dependency-groups`.
   *
   * Currently this can only be used to add `requires-python` constraints
   * to dependency groups (typically to inform uv that your dev tooling
   * has a higher python requirement than your actual project).
   *
   * This cannot be used to define dependency groups, use the top-level
   * `[dependency-groups]` table for that.
   */
  'dependency-groups'?: ToolUvDependencyGroups | null;
  /**
   * Pre-defined static metadata for dependencies of the project (direct or transitive). When
   * provided, enables the resolver to use the specified metadata instead of querying the
   * registry or building the relevant package from source.
   *
   * Metadata should be provided in adherence with the [Metadata 2.3](https://packaging.python.org/en/latest/specifications/core-metadata/)
   * standard, though only the following fields are respected:
   *
   * - `name`: The name of the package.
   * - (Optional) `version`: The version of the package. If omitted, the metadata will be applied
   *   to all versions of the package.
   * - (Optional) `requires-dist`: The dependencies of the package (e.g., `werkzeug>=0.14`).
   * - (Optional) `requires-python`: The Python version required by the package (e.g., `>=3.10`).
   * - (Optional) `provides-extra`: The extras provided by the package.
   */
  'dependency-metadata'?: StaticMetadata[] | null;
  /**
   * PEP 508-style requirements, e.g., `ruff==0.5.0`, or `ruff @ https://...`.
   */
  'dev-dependencies'?: string[] | null;
  /**
   * A list of environment markers, e.g., `python_version >= '3.6'`.
   */
  environments?: string[] | null;
  /**
   * Dependencies to exclude when resolving the project's dependencies.
   *
   * Excludes are used to prevent a package from being selected during resolution,
   * regardless of whether it's requested by any other package. When a package is excluded,
   * it will be omitted from the dependency list entirely.
   *
   * Including a package as an exclusion will prevent it from being installed, even if
   * it's requested by transitive dependencies. This can be useful for removing optional
   * dependencies or working around packages with broken dependencies.
   *
   * Exclusions can be limited to the dependencies declared by a specific package version by
   * using a table with `package` and `dependencies`. The `package` table identifies the package
   * whose dependencies will be excluded by `name` and, optionally, `version`. If `version` is
   * omitted, the exclusions apply to all versions of that package. A version-specific entry
   * takes precedence over an all-versions entry.
   *
   * !!! note
   *     In `uv lock`, `uv sync`, and `uv run`, uv will only read `exclude-dependencies` from
   *     the `pyproject.toml` at the workspace root, and will ignore any declarations in other
   *     workspace members or `uv.toml` files.
   */
  'exclude-dependencies'?: ExcludeDependency[] | null;
  /**
   * Limit candidate packages to those that were uploaded prior to the given date.
   *
   * The date is compared against the upload time of each individual distribution artifact
   * (i.e., when each file was uploaded to the package index), not the release date of the
   * package version.
   *
   * Accepts RFC 3339 timestamps (e.g., `2006-12-02T02:07:43Z`), a "friendly" duration (e.g.,
   * `24 hours`, `1 week`, `30 days`), or an ISO 8601 duration (e.g., `PT24H`, `P7D`, `P30D`).
   *
   * Durations do not respect semantics of the local time zone and are always resolved to a fixed
   * number of seconds assuming that a day is 24 hours (e.g., DST transitions are ignored).
   * Calendar units such as months and years are not allowed.
   *
   * Set to `false` to disable `exclude-newer`.
   */
  'exclude-newer'?: ExcludeNewerOverride | null;
  /**
   * Limit candidate packages for specific packages to those that were uploaded prior to the
   * given date.
   *
   * Accepts a dictionary format of `PACKAGE = "DATE"` pairs, where `DATE` is an RFC 3339
   * timestamp (e.g., `2006-12-02T02:07:43Z`), a "friendly" duration (e.g., `24 hours`, `1 week`,
   * `30 days`), or a ISO 8601 duration (e.g., `PT24H`, `P7D`, `P30D`).
   *
   * Durations do not respect semantics of the local time zone and are always resolved to a fixed
   * number of seconds assuming that a day is 24 hours (e.g., DST transitions are ignored).
   * Calendar units such as months and years are not allowed.
   *
   * Set a package to `false` to exempt it from the global [`exclude-newer`](#exclude-newer)
   * constraint entirely.
   */
  'exclude-newer-package'?: ExcludeNewerPackage | null;
  /**
   * Additional build dependencies for packages.
   *
   * This allows extending the PEP 517 build environment for the project's dependencies with
   * additional packages. This is useful for packages that assume the presence of packages like
   * `pip`, and do not declare them as build dependencies.
   */
  'extra-build-dependencies'?: ExtraBuildDependencies | null;
  /**
   * Extra environment variables to set when building certain packages.
   *
   * Environment variables will be added to the environment when building the
   * specified packages.
   */
  'extra-build-variables'?: ExtraBuildVariables | null;
  /**
   * Extra URLs of package indexes to use, in addition to `--index-url`.
   *
   * Accepts either a repository compliant with [PEP 503](https://peps.python.org/pep-0503/)
   * (the simple repository API), or a local directory laid out in the same format.
   *
   * All indexes provided via this flag take priority over the index specified by
   * [`index_url`](#index-url) or [`index`](#index) with `default = true`. When multiple indexes
   * are provided, earlier values take priority.
   *
   * To control uv's resolution strategy when multiple indexes are present, see
   * [`index_strategy`](#index-strategy).
   *
   * (Deprecated: use `index` instead.)
   */
  'extra-index-url'?: IndexUrl[] | null;
  /**
   * Locations to search for candidate distributions, in addition to those found in the registry
   * indexes.
   *
   * If a path, the target must be a directory that contains packages as wheel files (`.whl`) or
   * source distributions (e.g., `.tar.gz` or `.zip`) at the top level.
   *
   * If a URL, the page must contain a flat list of links to package files adhering to the
   * formats described above.
   */
  'find-links'?: IndexUrl[] | null;
  /**
   * The strategy to use when selecting multiple versions of a given package across Python
   * versions and platforms.
   *
   * By default, uv will optimize for selecting the latest version of each package for each
   * supported Python version (`requires-python`), while minimizing the number of selected
   * versions across platforms.
   *
   * Under `fewest`, uv will minimize the number of selected versions for each package,
   * preferring older versions that are compatible with a wider range of supported Python
   * versions or platforms.
   */
  'fork-strategy'?: ForkStrategy | null;
  /**
   * Mirror URL to use for downloading managed GraalPy installations.
   *
   * By default, managed GraalPy installations are downloaded from [GitHub](https://github.com/oracle/graalpython/releases).
   * This variable can be set to a mirror URL to use a different source for GraalPy installations.
   * The provided URL will replace `https://github.com/oracle/graalpython/releases/download` in, e.g., `https://github.com/oracle/graalpython/releases/download/graal-24.2.2/graalpy-24.2.2-macos-aarch64.tar.gz`.
   *
   * Distributions can be read from a local directory by using the `file://` URL scheme.
   */
  'graalpy-install-mirror'?: string | null;
  /**
   * The URL of the HTTP proxy to use.
   */
  'http-proxy'?: ProxyUrl | null;
  /**
   * The URL of the HTTPS proxy to use.
   */
  'https-proxy'?: ProxyUrl | null;
  /**
   * The indexes to use when resolving dependencies.
   *
   * Accepts either a repository compliant with [PEP 503](https://peps.python.org/pep-0503/)
   * (the simple repository API), or a local directory laid out in the same format.
   *
   * Indexes are considered in the order in which they're defined, such that the first-defined
   * index has the highest priority. Further, the indexes provided by this setting are given
   * higher priority than any indexes specified via [`index_url`](#index-url) or
   * [`extra_index_url`](#extra-index-url). uv will only consider the first index that contains
   * a given package, unless an alternative [index strategy](#index-strategy) is specified.
   *
   * If an index is marked as `explicit = true`, it will be used exclusively for the
   * dependencies that select it explicitly via `[tool.uv.sources]`, as in:
   *
   * ```toml
   * [[tool.uv.index]]
   * name = "pytorch"
   * url = "https://download.pytorch.org/whl/cu130"
   * explicit = true
   *
   * [tool.uv.sources]
   * torch = { index = "pytorch" }
   * ```
   *
   * If an index is marked as `default = true`, it will be moved to the end of the prioritized list, such that it is
   * given the lowest priority when resolving packages. Additionally, marking an index as default will disable the
   * PyPI default index.
   *
   * @default null
   */
  index?: Index[] | null;
  /**
   * The strategy to use when resolving against multiple index URLs.
   *
   * By default, uv will stop at the first index on which a given package is available, and
   * limit resolutions to those present on that first index (`first-index`). This prevents
   * "dependency confusion" attacks, whereby an attacker can upload a malicious package under the
   * same name to an alternate index.
   */
  'index-strategy'?: IndexStrategy | null;
  /**
   * The URL of the Python package index (by default: <https://pypi.org/simple>).
   *
   * Accepts either a repository compliant with [PEP 503](https://peps.python.org/pep-0503/)
   * (the simple repository API), or a local directory laid out in the same format.
   *
   * The index provided by this setting is given lower priority than any indexes specified via
   * [`extra_index_url`](#extra-index-url) or [`index`](#index).
   *
   * (Deprecated: use `index` instead.)
   */
  'index-url'?: IndexUrl | null;
  /**
   * Attempt to use `keyring` for authentication for index URLs.
   *
   * At present, only `--keyring-provider subprocess` is supported, which configures uv to
   * use the `keyring` CLI to handle authentication.
   */
  'keyring-provider'?: KeyringProviderType | null;
  /**
   * The method to use when installing packages from the global cache.
   *
   * Defaults to `clone` (also known as Copy-on-Write) on macOS and Linux, and `hardlink` on
   * Windows.
   *
   * WARNING: The use of symlink link mode is discouraged, as they create tight coupling between
   * the cache and the target environment. For example, clearing the cache (`uv cache clean`)
   * will break all installed packages by way of removing the underlying source files. Use
   * symlinks with caution.
   */
  'link-mode'?: LinkMode | null;
  /**
   * Whether the project is managed by uv. If `false`, uv will ignore the project when
   * `uv run` is invoked.
   */
  managed?: boolean | null;
  /**
   * The minimum libc versions to support when resolving for Linux.
   *
   * During universal resolution, wheels must support the configured libc versions to satisfy
   * `required-environments`. For example, `{ glibc = "2.31" }` accepts `manylinux_2_17` wheels
   * as coverage, but not `manylinux_2_34` wheels. Both are retained in the lockfile so installation
   * can select the best wheel for the current machine. An omitted libc is not required.
   *
   * Use `required-environments` to specify the Linux architectures to support. Each configured
   * libc version needs compatible wheels for those environments. Generic Linux wheels do not
   * constrain libc and can satisfy either implementation. Packages with a usable source
   * distribution can still be selected.
   *
   * This setting is respected by `uv lock` and `uv pip compile --universal`.
   *
   * This option is in preview and may change in any future release. Use
   * `--preview-features minimum-libc-version` or configure
   * `preview-features = ["minimum-libc-version"]` to disable the warning.
   */
  'minimum-libc-version'?: MinimumLibcVersion | null;
  /**
   * Whether to load TLS certificates from the platform's native certificate store.
   *
   * Set [`tls-ca-store`](#tls-ca-store) to `"system"` in place of `native-tls = true`
   * or `"bundled"` in place of `native-tls = false`.
   * @deprecated
   */
  'native-tls'?: boolean | null;
  /**
   * Don't install pre-built wheels.
   *
   * The given packages will be built and installed from source. The resolver will still use
   * pre-built wheels to extract package metadata, if available.
   */
  'no-binary'?: boolean | null;
  /**
   * Don't install pre-built wheels for a specific package.
   */
  'no-binary-package'?: PackageName[] | null;
  /**
   * Don't build source distributions.
   *
   * When enabled, uv will reuse cached wheels from previously built source distributions, but
   * operations that require building a source distribution will exit with an error. First-party
   * packages, such as projects in the workspace, will still be built. uv will also still build
   * editable requirements, and their build backends may run arbitrary Python code.
   */
  'no-build'?: boolean | null;
  /**
   * Disable isolation when building source distributions.
   *
   * Assumes that build dependencies specified by [PEP 518](https://peps.python.org/pep-0518/)
   * are already installed.
   */
  'no-build-isolation'?: boolean | null;
  /**
   * Disable isolation when building source distributions for a specific package.
   *
   * Assumes that the packages' build dependencies specified by [PEP 518](https://peps.python.org/pep-0518/)
   * are already installed.
   */
  'no-build-isolation-package'?: PackageName[] | null;
  /**
   * Don't build source distributions for a specific package.
   *
   * First-party packages, such as projects in the workspace, will still be built.
   */
  'no-build-package'?: PackageName[] | null;
  /**
   * Avoid reading from or writing to the cache, instead using a temporary directory for the
   * duration of the operation.
   */
  'no-cache'?: boolean | null;
  /**
   * Ignore all registry indexes (e.g., PyPI), instead relying on direct URL dependencies and
   * those provided via `--find-links`.
   */
  'no-index'?: boolean | null;
  /**
   * A list of hosts to exclude from proxying.
   */
  'no-proxy'?: string[] | null;
  /**
   * Ignore the `tool.uv.sources` table when resolving dependencies. Used to lock against the
   * standards-compliant, publishable package metadata, as opposed to using any local or Git
   * sources.
   */
  'no-sources'?: boolean | null;
  /**
   * Ignore `tool.uv.sources` for the specified packages.
   */
  'no-sources-package'?: PackageName[] | null;
  /**
   * Disable network access, relying only on locally cached data and locally available files.
   */
  offline?: boolean | null;
  /**
   * Overrides to apply when resolving the project's dependencies.
   *
   * Overrides are used to force selection of a specific version of a package, regardless of the
   * version requested by any other package, and regardless of whether choosing that version
   * would typically constitute an invalid resolution.
   *
   * While constraints are _additive_, in that they're combined with the requirements of the
   * constituent packages, overrides are _absolute_, in that they completely replace the
   * requirements of any constituent packages.
   *
   * Including a package as an override will _not_ trigger installation of the package on its
   * own; instead, the package must be requested elsewhere in the project's first-party or
   * transitive dependencies.
   *
   * Overrides can be limited to the dependencies declared by a specific package version by
   * using a table with `package` and `dependencies`. The `package` table identifies the package
   * whose dependencies will be overridden by `name` and, optionally, `version`. If `version` is
   * omitted, the overrides apply to all versions of that package. Requirements in `dependencies`
   * replace dependencies with the same name and add dependencies that are not declared by the
   * package. Dependencies not listed in `dependencies` are left unchanged.
   *
   * Scoped overrides currently support registry version specifiers only. Direct URL and path
   * sources, including Git sources, and explicit indexes are not supported.
   *
   * !!! note
   *     In `uv lock`, `uv sync`, and `uv run`, uv will only read `override-dependencies` from
   *     the `pyproject.toml` at the workspace root, and will ignore any declarations in other
   *     workspace members or `uv.toml` files.
   */
  'override-dependencies'?: Override[] | null;
  /**
   * Whether the project should be considered a Python package, or a non-package ("virtual")
   * project.
   *
   * Packages are built and installed into the virtual environment in editable mode and thus
   * require a build backend, while virtual projects are _not_ built or installed; instead, only
   * their dependencies are included in the virtual environment.
   *
   * Creating a package requires that a `build-system` is present in the `pyproject.toml`, and
   * that the project adheres to a structure that adheres to the build backend's expectations
   * (e.g., a `src` layout).
   */
  package?: boolean | null;
  pip?: PipOptions | null;
  /**
   * The strategy to use when considering pre-release versions.
   *
   * By default, uv will prefer stable candidates, falling back to pre-releases only after every
   * stable candidate that satisfies the active constraints is rejected
   * (`if-necessary`).
   */
  prerelease?: PrereleaseMode | null;
  /**
   * The strategy to use when considering pre-release versions for specific packages.
   *
   * Package-specific modes take precedence over the global [`prerelease`](#prerelease) mode.
   * Accepts a dictionary mapping package names to any supported pre-release mode.
   */
  'prerelease-package'?: PrereleasePackage | null;
  /**
   * Whether to enable all experimental, preview features.
   *
   * Use `preview-features` instead.
   * @deprecated
   */
  preview?: boolean | null;
  /**
   * Whether to enable specific or all experimental preview features.
   *
   * Unknown feature names are ignored with a warning.
   */
  'preview-features'?: PreviewFeaturesOption | null;
  /**
   * The proxy indexes to use when resolving and downloading packages.
   *
   * `proxy-for` selects the upstream index by name or Simple API URL. uv looks up packages
   * at the proxy's `url` and downloads files under the proxy's `artifact-base-url`.
   *
   * In lockfiles, uv records the upstream index URL. For package file URLs, uv replaces
   * the proxy's `artifact-base-url` with the upstream index's `artifact-base-url`.
   */
  'proxy-index'?: ProxyIndex[] | null;
  /**
   * The URL for publishing packages to the Python package index (by default:
   * <https://upload.pypi.org/legacy/>).
   */
  'publish-url'?: SafeUrl | null;
  /**
   * Mirror URL to use for downloading managed Pyodide installations.
   *
   * By default, managed Pyodide installations are downloaded from [GitHub](https://github.com/pyodide/pyodide/releases).
   * This variable can be set to a mirror URL to use a different source for Pyodide installations.
   * The provided URL will replace `https://github.com/pyodide/pyodide/releases/download` in, e.g., `https://github.com/pyodide/pyodide/releases/download/0.29.5/xbuildenv-0.29.5.tar.gz`.
   *
   * Distributions can be read from a local directory by using the `file://` URL scheme.
   */
  'pyodide-install-mirror'?: string | null;
  /**
   * Mirror URL to use for downloading managed PyPy installations.
   *
   * By default, managed PyPy installations are downloaded from [downloads.python.org](https://downloads.python.org/).
   * This variable can be set to a mirror URL to use a different source for PyPy installations.
   * The provided URL will replace `https://downloads.python.org/pypy` in, e.g., `https://downloads.python.org/pypy/pypy3.8-v7.3.7-osx64.tar.bz2`.
   *
   * Distributions can be read from a
   * local directory by using the `file://` URL scheme.
   */
  'pypy-install-mirror'?: string | null;
  /**
   * Whether to allow Python downloads.
   */
  'python-downloads'?: PythonDownloads | null;
  /**
   * URL pointing to JSON of custom Python installations.
   */
  'python-downloads-json-url'?: string | null;
  /**
   * Mirror URL for downloading managed Python installations.
   *
   * By default, managed Python installations are downloaded from [`python-build-standalone`](https://github.com/astral-sh/python-build-standalone).
   * This variable can be set to a mirror URL to use a different source for Python installations.
   * The provided URL will replace `https://github.com/astral-sh/python-build-standalone/releases/download` in, e.g., `https://github.com/astral-sh/python-build-standalone/releases/download/20240713/cpython-3.12.4%2B20240713-aarch64-apple-darwin-install_only.tar.gz`.
   *
   * Distributions can be read from a local directory by using the `file://` URL scheme.
   */
  'python-install-mirror'?: string | null;
  /**
   * Whether to prefer using Python installations that are already present on the system, or
   * those that are downloaded and installed by uv.
   */
  'python-preference'?: PythonPreference | null;
  /**
   * Reinstall all packages, regardless of whether they're already installed. Implies `refresh`.
   */
  reinstall?: boolean | null;
  /**
   * Reinstall a specific package, regardless of whether it's already installed. Implies
   * `refresh-package`.
   */
  'reinstall-package'?: PackageName[] | null;
  /**
   * Require hashes for all build dependencies.
   *
   * uv checks hashes provided in `build-constraint-dependencies` when downloading build
   * dependencies. Enable this setting to require a hash for every build dependency, including
   * transitive dependencies. You can also provide hashes as URL fragments in
   * `build-system.requires`. Hashes returned by a build backend do not count.
   *
   * Hashes are not required for the `uv_build` backend bundled in uv. When build isolation is
   * disabled, build dependencies must already be installed and their hashes are not checked.
   * Already-installed packages and previously built wheels are not checked.
   *
   * This setting also applies to `uv pip` commands, where it can be overridden in `[tool.uv.pip]`.
   */
  'require-build-hashes'?: boolean | null;
  /**
   * A list of environment markers, e.g., `sys_platform == 'darwin'.
   */
  'required-environments'?: string[] | null;
  /**
   * Enforce a requirement on the version of uv.
   *
   * If the version of uv does not meet the requirement at runtime, uv will exit
   * with an error.
   *
   * Accepts a [PEP 440](https://peps.python.org/pep-0440/) specifier, like `==0.5.0` or `>=0.5.0`.
   */
  'required-version'?: RequiredVersion | null;
  /**
   * The strategy to use when selecting between the different compatible versions for a given
   * package requirement.
   *
   * By default, uv will use the latest compatible version of each package (`highest`).
   */
  resolution?: ResolutionMode | null;
  /**
   * The sources to use when resolving dependencies.
   *
   * `tool.uv.sources` enriches the dependency metadata with additional sources, incorporated
   * during development. A dependency source can be a Git repository, a URL, a local path, or an
   * alternative registry.
   *
   * See [Dependencies](https://docs.astral.sh/uv/concepts/projects/dependencies/) for more.
   */
  sources?: ToolUvSources | null;
  /**
   * Whether to load TLS certificates from the platform's native certificate store.
   *
   * Enabling this setting selects the same roots as setting [`tls-ca-store`](#tls-ca-store)
   * to `"system"`. When disabled, uv uses the bundled Mozilla roots (`"bundled"`).
   */
  'system-certs'?: boolean | null;
  /**
   * The certificate authority (CA) stores to trust when verifying TLS certificates.
   *
   * Use `"system"` for the operating system's certificate store or `"bundled"` for
   * the Mozilla roots bundled with uv. To trust both, specify a list. Including
   * `"bundled"` can restore trust in roots removed from the system store.
   *
   * Within a single file, uv prefers `tls-ca-store` over [`system-certs`](#system-certs)
   * and `system-certs` over the deprecated [`native-tls`](#native-tls).
   *
   * If any file sets `tls-ca-store`, the highest-priority file that sets any of these
   * three options determines the entire selection. For example, `system-certs = true`
   * or `native-tls = true` in the project's `uv.toml` overrides `tls-ca-store = "bundled"`
   * in the user's `uv.toml`.
   *
   * If no file sets `tls-ca-store`, `system-certs` takes precedence over `native-tls`
   * even when `system-certs` comes from a lower-priority file.
   */
  'tls-ca-store'?: TlsCaStoreOption | null;
  /**
   * The backend to use when fetching packages in the PyTorch ecosystem.
   *
   * When set, uv will ignore the configured index URLs for packages in the PyTorch ecosystem,
   * and will instead use the defined backend.
   *
   * For example, when set to `cpu`, uv will use the CPU-only PyTorch index; when set to `cu126`,
   * uv will use the PyTorch index for CUDA 12.6.
   *
   * The `auto` mode will attempt to detect the appropriate PyTorch index based on the currently
   * installed CUDA drivers.
   *
   * This setting is only respected by `uv pip` commands.
   *
   * This option is in preview and may change in any future release.
   */
  'torch-backend'?: TorchMode | null;
  /**
   * Configure trusted publishing.
   *
   * By default, uv checks for trusted publishing when running in a supported environment, but
   * ignores it if it isn't configured.
   *
   * uv's supported environments for trusted publishing include GitHub Actions and GitLab CI/CD.
   */
  'trusted-publishing'?: TrustedPublishing | null;
  /**
   * Allow package upgrades, ignoring pinned versions in any existing output file.
   */
  upgrade?: boolean | null;
  /**
   * Allow upgrades for a specific package, ignoring pinned versions in any existing output
   * file.
   *
   * Accepts both standalone package names (`ruff`) and version specifiers (`ruff<0.5.0`).
   */
  'upgrade-package'?: Requirement[] | null;
  /**
   * The workspace definition for the project, if any.
   */
  workspace?: ToolUvWorkspace | null;
};
/**
 * The default version specifier when adding a dependency.
 */
export type AddBoundsKind =
  /**
   * Only a lower bound, e.g., `>=1.2.3`.
   */
  | 'lower'
  /**
   * Allow the same major version, similar to the semver caret, e.g., `>=1.2.3, <2.0.0`.
   *
   * Leading zeroes are skipped, e.g. `>=0.1.2, <0.2.0`.
   */
  | 'major'
  /**
   * Allow the same minor version, similar to the semver tilde, e.g., `>=1.2.3, <1.3.0`.
   *
   * Leading zeroes are skipped, e.g. `>=0.1.2, <0.1.3`.
   */
  | 'minor'
  /**
   * Pin the exact version, e.g., `==1.2.3`.
   *
   * This option is not recommended, as versions are already pinned in the uv lockfile.
   */
  | 'exact';
/**
 * A host or host-port pair.
 */
export type TrustedHost = string;
/**
 * When to generate a PEP 740 publish attestation for each distribution.
 */
export type Attestations =
  /**
   * Sign when using trusted publishing on PyPI or TestPyPI.
   */
  | 'automatic'
  /**
   * Require signing, including on other indexes. Fails without trusted publishing.
   */
  | 'always'
  /**
   * Do not generate attestations. Matching attestation files are still uploaded.
   */
  | 'never';
/**
 * A URL.
 */
export type SafeUrl = string;
/**
 * Whether to include a single module or multiple modules.
 */
export type ModuleName = string | string[];
/**
 * A build constraint, optionally accompanied by archive hashes.
 */
export type BuildConstraintDependency =
  | Requirement
  /**
   * A PEP 508 requirement and its archive hashes.
   */
  | {
      hashes: string[];
      requirement: Requirement;
      [k: string]: unknown | undefined;
    };
/**
 * A PEP 508 dependency specifier, e.g., `ruff >= 0.6.0`
 */
export type Requirement = string;
export type CacheKey =
  | string
  /**
   * Ex) `{ file = "Cargo.lock" }` or `{ file = "** /*.toml" }`
   */
  | {
      file: string;
      dir?: never;
      env?: never;
      git?: never;
    }
  /**
   * Ex) `{ dir = "src" }`
   */
  | {
      dir: string;
      env?: never;
      file?: never;
      git?: never;
    }
  /**
   * Ex) `{ git = true }` or `{ git = { commit = true, tags = false } }`
   */
  | {
      git: GitPattern;
      dir?: never;
      env?: never;
      file?: never;
    }
  /**
   * Ex) `{ env = "UV_CACHE_INFO" }`
   */
  | {
      env: string;
      dir?: never;
      file?: never;
      git?: never;
    };
export type GitPattern = boolean | GitSet;
/**
 * The URL of an index to use for fetching packages (e.g., `https://pypi.org/simple`), or a local path.
 */
export type IndexUrl = string;
export type ConfigSettingValue = string | string[];
/**
 * The normalized name of an extra dependency.
 *
 * Converts the name to lowercase and collapses runs of `-`, `_`, and `.` down to a single `-`.
 * For example, `---`, `.`, and `__` are all converted to a single `-`.
 *
 * See:
 * - <https://peps.python.org/pep-0685/#specification/>
 * - <https://packaging.python.org/en/latest/specifications/name-normalization/>
 */
export type ExtraName = string;
/**
 * The normalized name of a dependency group.
 *
 * See:
 * - <https://peps.python.org/pep-0735/>
 * - <https://packaging.python.org/en/latest/specifications/name-normalization/>
 */
export type GroupName = string;
/**
 * The normalized name of a package.
 *
 * Converts the name to lowercase and collapses runs of `-`, `_`, and `.` down to a single `-`.
 * For example, `---`, `.`, and `__` are all converted to a single `-`.
 *
 * See: <https://packaging.python.org/en/latest/specifications/name-normalization/>
 */
export type PackageName = string;
/**
 * Like [`ConflictSet`], but for deserialization in `pyproject.toml`.
 *
 * The schema format is different from the in-memory format. Specifically, the
 * schema format does not allow specifying the package name (or will make it
 * optional in the future), where as the in-memory format needs the package
 * name.
 */
export type SchemaConflictSet = SchemaConflictItem[];
/**
 * Like [`Conflicts`], but for deserialization in `pyproject.toml`.
 *
 * The schema format is different from the in-memory format. Specifically, the
 * schema format does not allow specifying the package name (or will make it
 * optional in the future), where as the in-memory format needs the package
 * name.
 *
 * N.B. `Conflicts` is still used for (de)serialization. Specifically, in the
 * lock file, where the package name is required.
 */
export type SchemaConflicts = SchemaConflictSet[];
/**
 * Either the literal "all" or a list of groups
 */
export type DefaultGroups =
  /**
   * All groups are defaulted
   */
  'all' | GroupName[];
/**
 * An exclusion, either global or scoped to a specific package version.
 */
export type ExcludeDependency = PackageExclusion | PackageName;
export type ExcludeNewerOverride =
  /**
   * Disable exclude-newer.
   */
  false | ExcludeNewerValue;
/**
 * Exclude distributions uploaded after the given timestamp.
 *
 * Accepts both RFC 3339 timestamps (e.g., `2006-12-02T02:07:43Z`) and local dates in the same format (e.g., `2006-12-02`), as well as relative durations (e.g., `1 week`, `30 days`, `6 months`). Relative durations are resolved to a timestamp at lock time.
 */
export type ExcludeNewerValue = string;
export type ExtraBuildDependency =
  | Requirement
  | {
      'match-runtime': boolean;
      requirement: Requirement;
      [k: string]: unknown | undefined;
    };
export type ForkStrategy =
  /**
   * Optimize for selecting the fewest number of versions for each package. Older versions may
   * be preferred if they are compatible with a wider range of supported Python versions or
   * platforms.
   */
  | 'fewest'
  /**
   * Optimize for selecting latest supported version of each package, for each supported Python
   * version.
   */
  | 'requires-python';
/**
 * A proxy URL (e.g., `http://proxy.example.com:8080`).
 */
export type ProxyUrl = string;
/**
 * When to use authentication.
 */
export type AuthPolicy =
  /**
   * Authenticate when necessary.
   *
   * If credentials are provided, they will be used. Otherwise, an unauthenticated request will
   * be attempted first. If the request fails, uv will search for credentials. If credentials are
   * found, an authenticated request will be attempted.
   */
  | 'auto'
  /**
   * Always authenticate.
   *
   * If credentials are not provided, uv will eagerly search for credentials. If credentials
   * cannot be found, uv will error instead of attempting an unauthenticated request.
   */
  | 'always'
  /**
   * Never authenticate.
   *
   * If credentials are provided, uv will error. uv will not search for credentials.
   */
  | 'never';
export type IndexFormat =
  /**
   * A PyPI-style index implementing the Simple Repository API.
   */
  | 'simple'
  /**
   * A `--find-links`-style index containing a flat list of wheels and source distributions.
   */
  | 'flat';
/**
 * A hash algorithm that can be required for distributions resolved from an index.
 */
export type IndexHashAlgorithm = 'md5' | 'sha256' | 'sha384' | 'sha512' | 'blake2b';
/**
 * HTTP status code (100-599)
 */
export type StatusCode = number;
/**
 * The normalized name of an index.
 *
 * Index names may contain letters, digits, hyphens, underscores, and periods, and must be ASCII.
 */
export type IndexName = string;
export type IndexStrategy =
  /**
   * Only use results from the first index that returns a match for a given package name.
   *
   * While this differs from pip's behavior, it's the default index strategy as it's the most
   * secure.
   */
  | 'first-index'
  /**
   * Search for every package name across all indexes, exhausting the versions from the first
   * index before moving on to the next.
   *
   * In this strategy, we look for every package across all indexes. When resolving, we attempt
   * to use versions from the indexes in order, such that we exhaust all available versions from
   * the first index before moving on to the next. Further, if a version is found to be
   * incompatible in the first index, we do not reconsider that version in subsequent indexes,
   * even if the secondary index might contain compatible versions (e.g., variants of the same
   * versions with different ABI tags or Python version constraints).
   *
   * See: <https://peps.python.org/pep-0708/>
   */
  | 'unsafe-first-match'
  /**
   * Search for every package name across all indexes, preferring the "best" version found. If a
   * package version is in multiple indexes, only look at the entry for the first index.
   *
   * In this strategy, we look for every package across all indexes. When resolving, we consider
   * all versions from all indexes, choosing the "best" version found (typically, the highest
   * compatible version).
   *
   * This most closely matches pip's behavior, but exposes the resolver to "dependency confusion"
   * attacks whereby malicious actors can publish packages to public indexes with the same name
   * as internal packages, causing the resolver to install the malicious package in lieu of
   * the intended internal package.
   *
   * See: <https://peps.python.org/pep-0708/>
   */
  | 'unsafe-best-match';
/**
 * Keyring provider type to use for credential lookup.
 */
export type KeyringProviderType =
  /**
   * Do not use keyring for credential lookup.
   */
  | 'disabled'
  /**
   * Use the `keyring` command for credential lookup.
   */
  | 'subprocess';
/**
 * The method to use when linking.
 *
 * Defaults to [`LinkMode::Clone`] on macOS and Linux (which support copy-on-write on
 * APFS and btrfs/xfs/bcachefs respectively), and [`LinkMode::Hardlink`] on other
 * platforms.
 */
export type LinkMode =
  /**
   * Clone (i.e., copy-on-write) packages from the source into the destination.
   */
  | 'clone'
  /**
   * Copy packages from the source into the destination.
   */
  | 'copy'
  /**
   * Hard link packages from the source into the destination.
   */
  | 'hardlink'
  /**
   * Symbolically link packages from the source into the destination.
   */
  | 'symlink';
/**
 * An override, either global or scoped to a specific package version.
 */
export type Override = PackageOverride | Requirement;
/**
 * Indicate the style of annotation comments, used to indicate the dependencies that requested each
 * package.
 */
export type AnnotationStyle =
  /**
   * Render the annotations on a single, comma-separated line.
   */
  | 'line'
  /**
   * Render each annotation on its own line.
   */
  | 'split';
/**
 * The name of a package, or `:all:` or `:none:` to select or omit all packages, respectively.
 */
export type PackageNameSpecifier = string;
export type PrereleaseMode =
  /**
   * Disallow all pre-release versions.
   */
  | 'disallow'
  /**
   * Allow all pre-release versions.
   */
  | 'allow'
  /**
   * Prefer stable versions, falling back to pre-release versions when necessary.
   */
  | 'if-necessary'
  /**
   * Prefer stable versions for first-party packages with explicit pre-release specifiers,
   * falling back to pre-release versions when necessary. Disallow pre-release versions for all
   * other packages.
   */
  | 'explicit'
  /**
   * Deprecated alias for `if-necessary`.
   * @deprecated
   */
  | 'if-necessary-or-explicit';
/**
 * The supported target triples. Each triple consists of an architecture, vendor, and operating
 * system.
 *
 * See: <https://doc.rust-lang.org/nightly/rustc/platform-support.html>
 */
export type TargetTriple =
  /**
   * An alias for `x86_64-pc-windows-msvc`, the default target for Windows.
   */
  | 'windows'
  /**
   * An alias for `x86_64-unknown-linux-gnu`, the default target for Linux.
   */
  | 'linux'
  /**
   * An alias for `aarch64-apple-darwin`, the default target for macOS.
   */
  | 'macos'
  /**
   * A 64-bit x86 Windows target.
   */
  | 'x86_64-pc-windows-msvc'
  /**
   * An ARM64 Windows target.
   */
  | 'aarch64-pc-windows-msvc'
  /**
   * A 32-bit x86 Windows target.
   */
  | 'i686-pc-windows-msvc'
  /**
   * An x86 Linux target. Equivalent to `x86_64-manylinux_2_28`.
   */
  | 'x86_64-unknown-linux-gnu'
  /**
   * An ARM-based macOS target, as seen on Apple Silicon devices
   *
   * By default, assumes the least-recent, non-EOL macOS version (13.0), but respects
   * the `MACOSX_DEPLOYMENT_TARGET` environment variable if set.
   */
  | 'aarch64-apple-darwin'
  /**
   * An x86 macOS target.
   *
   * By default, assumes the least-recent, non-EOL macOS version (13.0), but respects
   * the `MACOSX_DEPLOYMENT_TARGET` environment variable if set.
   */
  | 'x86_64-apple-darwin'
  /**
   * An ARM64 Linux target. Equivalent to `aarch64-manylinux_2_28`.
   */
  | 'aarch64-unknown-linux-gnu'
  /**
   * An ARM64 Linux target.
   */
  | 'aarch64-unknown-linux-musl'
  /**
   * An `x86_64` Linux target.
   */
  | 'x86_64-unknown-linux-musl'
  /**
   * An s390x Linux target. Equivalent to `s390x-manylinux_2_28`.
   */
  | 's390x-unknown-linux-gnu'
  /**
   * A little-endian `PowerPC64` Linux target. Equivalent to `ppc64le-manylinux_2_28`.
   */
  | 'powerpc64le-unknown-linux-gnu'
  /**
   * A `LoongArch64` Linux target. Equivalent to `loongarch64-manylinux_2_36`.
   */
  | 'loongarch64-unknown-linux-gnu'
  /**
   * A RISCV64 Linux target.
   */
  | 'riscv64-unknown-linux'
  /**
   * An `x86_64` target for the `manylinux2014` platform. Equivalent to `x86_64-manylinux_2_17`.
   */
  | 'x86_64-manylinux2014'
  /**
   * An `x86_64` target for the `manylinux_2_17` platform.
   */
  | 'x86_64-manylinux_2_17'
  /**
   * An `x86_64` target for the `manylinux_2_28` platform.
   */
  | 'x86_64-manylinux_2_28'
  /**
   * An `x86_64` target for the `manylinux_2_31` platform.
   */
  | 'x86_64-manylinux_2_31'
  /**
   * An `x86_64` target for the `manylinux_2_32` platform.
   */
  | 'x86_64-manylinux_2_32'
  /**
   * An `x86_64` target for the `manylinux_2_33` platform.
   */
  | 'x86_64-manylinux_2_33'
  /**
   * An `x86_64` target for the `manylinux_2_34` platform.
   */
  | 'x86_64-manylinux_2_34'
  /**
   * An `x86_64` target for the `manylinux_2_35` platform.
   */
  | 'x86_64-manylinux_2_35'
  /**
   * An `x86_64` target for the `manylinux_2_36` platform.
   */
  | 'x86_64-manylinux_2_36'
  /**
   * An `x86_64` target for the `manylinux_2_37` platform.
   */
  | 'x86_64-manylinux_2_37'
  /**
   * An `x86_64` target for the `manylinux_2_38` platform.
   */
  | 'x86_64-manylinux_2_38'
  /**
   * An `x86_64` target for the `manylinux_2_39` platform.
   */
  | 'x86_64-manylinux_2_39'
  /**
   * An `x86_64` target for the `manylinux_2_40` platform.
   */
  | 'x86_64-manylinux_2_40'
  /**
   * An ARM64 target for the `manylinux2014` platform. Equivalent to `aarch64-manylinux_2_17`.
   */
  | 'aarch64-manylinux2014'
  /**
   * An ARM64 target for the `manylinux_2_17` platform.
   */
  | 'aarch64-manylinux_2_17'
  /**
   * An ARM64 target for the `manylinux_2_28` platform.
   */
  | 'aarch64-manylinux_2_28'
  /**
   * An ARM64 target for the `manylinux_2_31` platform.
   */
  | 'aarch64-manylinux_2_31'
  /**
   * An ARM64 target for the `manylinux_2_32` platform.
   */
  | 'aarch64-manylinux_2_32'
  /**
   * An ARM64 target for the `manylinux_2_33` platform.
   */
  | 'aarch64-manylinux_2_33'
  /**
   * An ARM64 target for the `manylinux_2_34` platform.
   */
  | 'aarch64-manylinux_2_34'
  /**
   * An ARM64 target for the `manylinux_2_35` platform.
   */
  | 'aarch64-manylinux_2_35'
  /**
   * An ARM64 target for the `manylinux_2_36` platform.
   */
  | 'aarch64-manylinux_2_36'
  /**
   * An ARM64 target for the `manylinux_2_37` platform.
   */
  | 'aarch64-manylinux_2_37'
  /**
   * An ARM64 target for the `manylinux_2_38` platform.
   */
  | 'aarch64-manylinux_2_38'
  /**
   * An ARM64 target for the `manylinux_2_39` platform.
   */
  | 'aarch64-manylinux_2_39'
  /**
   * An ARM64 target for the `manylinux_2_40` platform.
   */
  | 'aarch64-manylinux_2_40'
  /**
   * An s390x target for the `manylinux2014` platform. Equivalent to `s390x-manylinux_2_17`.
   */
  | 's390x-manylinux2014'
  /**
   * An s390x target for the `manylinux_2_17` platform.
   */
  | 's390x-manylinux_2_17'
  /**
   * An s390x target for the `manylinux_2_28` platform.
   */
  | 's390x-manylinux_2_28'
  /**
   * An s390x target for the `manylinux_2_31` platform.
   */
  | 's390x-manylinux_2_31'
  /**
   * An s390x target for the `manylinux_2_32` platform.
   */
  | 's390x-manylinux_2_32'
  /**
   * An s390x target for the `manylinux_2_33` platform.
   */
  | 's390x-manylinux_2_33'
  /**
   * An s390x target for the `manylinux_2_34` platform.
   */
  | 's390x-manylinux_2_34'
  /**
   * An s390x target for the `manylinux_2_35` platform.
   */
  | 's390x-manylinux_2_35'
  /**
   * An s390x target for the `manylinux_2_36` platform.
   */
  | 's390x-manylinux_2_36'
  /**
   * An s390x target for the `manylinux_2_37` platform.
   */
  | 's390x-manylinux_2_37'
  /**
   * An s390x target for the `manylinux_2_38` platform.
   */
  | 's390x-manylinux_2_38'
  /**
   * An s390x target for the `manylinux_2_39` platform.
   */
  | 's390x-manylinux_2_39'
  /**
   * An s390x target for the `manylinux_2_40` platform.
   */
  | 's390x-manylinux_2_40'
  /**
   * A little-endian `PowerPC64` target for the `manylinux2014` platform. Equivalent to `ppc64le-manylinux_2_17`.
   */
  | 'ppc64le-manylinux2014'
  /**
   * A little-endian `PowerPC64` target for the `manylinux_2_17` platform.
   */
  | 'ppc64le-manylinux_2_17'
  /**
   * A little-endian `PowerPC64` target for the `manylinux_2_28` platform.
   */
  | 'ppc64le-manylinux_2_28'
  /**
   * A little-endian `PowerPC64` target for the `manylinux_2_31` platform.
   */
  | 'ppc64le-manylinux_2_31'
  /**
   * A little-endian `PowerPC64` target for the `manylinux_2_32` platform.
   */
  | 'ppc64le-manylinux_2_32'
  /**
   * A little-endian `PowerPC64` target for the `manylinux_2_33` platform.
   */
  | 'ppc64le-manylinux_2_33'
  /**
   * A little-endian `PowerPC64` target for the `manylinux_2_34` platform.
   */
  | 'ppc64le-manylinux_2_34'
  /**
   * A little-endian `PowerPC64` target for the `manylinux_2_35` platform.
   */
  | 'ppc64le-manylinux_2_35'
  /**
   * A little-endian `PowerPC64` target for the `manylinux_2_36` platform.
   */
  | 'ppc64le-manylinux_2_36'
  /**
   * A little-endian `PowerPC64` target for the `manylinux_2_37` platform.
   */
  | 'ppc64le-manylinux_2_37'
  /**
   * A little-endian `PowerPC64` target for the `manylinux_2_38` platform.
   */
  | 'ppc64le-manylinux_2_38'
  /**
   * A little-endian `PowerPC64` target for the `manylinux_2_39` platform.
   */
  | 'ppc64le-manylinux_2_39'
  /**
   * A little-endian `PowerPC64` target for the `manylinux_2_40` platform.
   */
  | 'ppc64le-manylinux_2_40'
  /**
   * A `LoongArch64` target for the `manylinux_2_36` platform.
   */
  | 'loongarch64-manylinux_2_36'
  /**
   * A `LoongArch64` target for the `manylinux_2_37` platform.
   */
  | 'loongarch64-manylinux_2_37'
  /**
   * A `LoongArch64` target for the `manylinux_2_38` platform.
   */
  | 'loongarch64-manylinux_2_38'
  /**
   * A `LoongArch64` target for the `manylinux_2_39` platform.
   */
  | 'loongarch64-manylinux_2_39'
  /**
   * A `LoongArch64` target for the `manylinux_2_40` platform.
   */
  | 'loongarch64-manylinux_2_40'
  /**
   * An ARM64 Android target.
   *
   * By default uses Android API level 24, but respects
   * the `ANDROID_API_LEVEL` environment variable if set.
   */
  | 'aarch64-linux-android'
  /**
   * An `x86_64` Android target.
   *
   * By default uses Android API level 24, but respects
   * the `ANDROID_API_LEVEL` environment variable if set.
   */
  | 'x86_64-linux-android'
  /**
   * A wasm32 target using the Pyodide 2024 platform. Meant for use with Python 3.12.
   * See <https://pyodide.org/en/stable/development/abi/312.html>
   */
  | 'wasm32-pyodide2024'
  /**
   * A wasm32 target using the Pyodide 2025 platform. Meant for use with Python 3.13.
   * See <https://pyodide.org/en/stable/development/abi/313.html>
   */
  | 'wasm32-pyodide2025'
  /**
   * A wasm32 target using the `pyemscripten_2026_0` platform. Meant for use with Python 3.14.
   * See <https://pyodide.org/en/stable/development/abi/314.html>
   */
  | 'wasm32-pyemscripten_2026_0'
  /**
   * An ARM64 target for iOS device
   *
   * By default, iOS 13.0 is used, but respects the `IPHONEOS_DEPLOYMENT_TARGET`
   * environment variable if set.
   */
  | 'arm64-apple-ios'
  /**
   * An ARM64 target for iOS simulator
   *
   * By default, iOS 13.0 is used, but respects the `IPHONEOS_DEPLOYMENT_TARGET`
   * environment variable if set.
   */
  | 'arm64-apple-ios-simulator'
  /**
   * An `x86_64` target for iOS simulator
   *
   * By default, iOS 13.0 is used, but respects the `IPHONEOS_DEPLOYMENT_TARGET`
   * environment variable if set.
   */
  | 'x86_64-apple-ios-simulator';
/**
 * A Python version specifier, e.g. `3.11` or `3.12.4`.
 */
export type PythonVersion = string;
export type ResolutionMode =
  /**
   * Resolve the highest compatible version of each package.
   */
  | 'highest'
  /**
   * Resolve the lowest compatible version of each package.
   */
  | 'lowest'
  /**
   * Resolve the lowest compatible version of any direct dependencies, and the highest
   * compatible version of any transitive dependencies.
   */
  | 'lowest-direct';
/**
 * The strategy to use when determining the appropriate PyTorch index.
 */
export type TorchMode =
  /**
   * Select the appropriate PyTorch index based on the operating system and CUDA driver version.
   */
  | 'auto'
  /**
   * Use the CPU-only PyTorch index.
   */
  | 'cpu'
  /**
   * Use the PyTorch index for CUDA 13.2.
   */
  | 'cu132'
  /**
   * Use the PyTorch index for CUDA 13.0.
   */
  | 'cu130'
  /**
   * Use the PyTorch index for CUDA 12.9.
   */
  | 'cu129'
  /**
   * Use the PyTorch index for CUDA 12.8.
   */
  | 'cu128'
  /**
   * Use the PyTorch index for CUDA 12.6.
   */
  | 'cu126'
  /**
   * Use the PyTorch index for CUDA 12.5.
   */
  | 'cu125'
  /**
   * Use the PyTorch index for CUDA 12.4.
   */
  | 'cu124'
  /**
   * Use the PyTorch index for CUDA 12.3.
   */
  | 'cu123'
  /**
   * Use the PyTorch index for CUDA 12.2.
   */
  | 'cu122'
  /**
   * Use the PyTorch index for CUDA 12.1.
   */
  | 'cu121'
  /**
   * Use the PyTorch index for CUDA 12.0.
   */
  | 'cu120'
  /**
   * Use the PyTorch index for CUDA 11.8.
   */
  | 'cu118'
  /**
   * Use the PyTorch index for CUDA 11.7.
   */
  | 'cu117'
  /**
   * Use the PyTorch index for CUDA 11.6.
   */
  | 'cu116'
  /**
   * Use the PyTorch index for CUDA 11.5.
   */
  | 'cu115'
  /**
   * Use the PyTorch index for CUDA 11.4.
   */
  | 'cu114'
  /**
   * Use the PyTorch index for CUDA 11.3.
   */
  | 'cu113'
  /**
   * Use the PyTorch index for CUDA 11.2.
   */
  | 'cu112'
  /**
   * Use the PyTorch index for CUDA 11.1.
   */
  | 'cu111'
  /**
   * Use the PyTorch index for CUDA 11.0.
   */
  | 'cu110'
  /**
   * Use the PyTorch index for CUDA 10.2.
   */
  | 'cu102'
  /**
   * Use the PyTorch index for CUDA 10.1.
   */
  | 'cu101'
  /**
   * Use the PyTorch index for CUDA 10.0.
   */
  | 'cu100'
  /**
   * Use the PyTorch index for CUDA 9.2.
   */
  | 'cu92'
  /**
   * Use the PyTorch index for CUDA 9.1.
   */
  | 'cu91'
  /**
   * Use the PyTorch index for CUDA 9.0.
   */
  | 'cu90'
  /**
   * Use the PyTorch index for CUDA 8.0.
   */
  | 'cu80'
  /**
   * Use the PyTorch index for ROCm 7.2.
   */
  | 'rocm7.2'
  /**
   * Use the PyTorch index for ROCm 7.1.
   */
  | 'rocm7.1'
  /**
   * Use the PyTorch index for ROCm 7.0.
   */
  | 'rocm7.0'
  /**
   * Use the PyTorch index for ROCm 6.4.
   */
  | 'rocm6.4'
  /**
   * Use the PyTorch index for ROCm 6.3.
   */
  | 'rocm6.3'
  /**
   * Use the PyTorch index for ROCm 6.2.4.
   */
  | 'rocm6.2.4'
  /**
   * Use the PyTorch index for ROCm 6.2.
   */
  | 'rocm6.2'
  /**
   * Use the PyTorch index for ROCm 6.1.
   */
  | 'rocm6.1'
  /**
   * Use the PyTorch index for ROCm 6.0.
   */
  | 'rocm6.0'
  /**
   * Use the PyTorch index for ROCm 5.7.
   */
  | 'rocm5.7'
  /**
   * Use the PyTorch index for ROCm 5.6.
   */
  | 'rocm5.6'
  /**
   * Use the PyTorch index for ROCm 5.5.
   */
  | 'rocm5.5'
  /**
   * Use the PyTorch index for ROCm 5.4.2.
   */
  | 'rocm5.4.2'
  /**
   * Use the PyTorch index for ROCm 5.4.
   */
  | 'rocm5.4'
  /**
   * Use the PyTorch index for ROCm 5.3.
   */
  | 'rocm5.3'
  /**
   * Use the PyTorch index for ROCm 5.2.
   */
  | 'rocm5.2'
  /**
   * Use the PyTorch index for ROCm 5.1.1.
   */
  | 'rocm5.1.1'
  /**
   * Use the PyTorch index for ROCm 4.2.
   */
  | 'rocm4.2'
  /**
   * Use the PyTorch index for ROCm 4.1.
   */
  | 'rocm4.1'
  /**
   * Use the PyTorch index for ROCm 4.0.1.
   */
  | 'rocm4.0.1'
  /**
   * Use the PyTorch index for Intel XPU.
   */
  | 'xpu';
/**
 * Represents the `preview-features` configuration option.
 */
export type PreviewFeaturesOption = boolean | PreviewFeature[];
export type PreviewFeature =
  | 'python-install-default'
  | 'json-output'
  | 'pylock'
  | 'add-bounds'
  | 'package-conflicts'
  | 'extra-build-dependencies'
  | 'detect-module-conflicts'
  | 'format-command'
  | 'native-auth'
  | 's3-endpoint'
  | 'cache-size'
  | 'cache-physical-space'
  | 'init-project-flag'
  | 'workspace-metadata'
  | 'workspace-dir'
  | 'workspace-list'
  | 'sbom-export'
  | 'auth-helper'
  | 'target-workspace-discovery'
  | 'metadata-json'
  | 'gcs-endpoint'
  | 'adjust-ulimit'
  | 'special-conda-env-names'
  | 'relocatable-envs-default'
  | 'publish-require-normalized'
  | 'audit-command'
  | 'project-directory-must-exist'
  | 'index-exclude-newer'
  | 'azure-endpoint'
  | 'toml-backwards-compatibility'
  | 'malware-check'
  | 'venv-safe-clear'
  | 'check-command'
  | 'packaged-init'
  | 'centralized-project-envs'
  | 'tool-install-locks'
  | 'workspace-list-scripts'
  | 'index-hash-algorithm'
  | 'lockfile-format-check'
  | 'lockfile-normalization'
  | 'lock-without-metadata'
  | 'reject-dynamic-version-exact'
  | 'index-by-name'
  | 'artifact-hash-filtering'
  | 'content-addressed-cache'
  | 'missing-exclude-newer-package-lock'
  | 'resolution-inputs'
  | 'batch-export'
  | 'frozen-lockfile'
  | 'minimum-libc-version'
  | 'build-dependency-check'
  | 'build-lazy-imports'
  | 'build-dependency-hashes'
  | 'wheel-variants'
  | 'http2-keep-alive'
  | 'proxy-index'
  | 'pypi-attestations'
  | (string & {});
export type PythonDownloads =
  /**
   * Automatically download managed Python installations when needed.
   */
  | 'automatic'
  /**
   * Do not automatically download managed Python installations; require explicit installation.
   */
  | 'manual'
  /**
   * Do not ever allow Python downloads.
   */
  | 'never';
export type PythonPreference =
  /**
   * Only use managed Python installations; never use system Python installations.
   */
  | 'only-managed'
  /**
   * Prefer managed Python installations over system Python installations.
   *
   * System Python installations are still preferred over downloading managed Python versions.
   * Use `only-managed` to always fetch a managed Python version.
   */
  | 'managed'
  /**
   * Prefer system Python installations over managed Python installations.
   *
   * If a system Python installation cannot be found, a managed Python installation can be used.
   */
  | 'system'
  /**
   * Only use system Python installations; never use managed Python installations.
   */
  | 'only-system';
/**
 * A version specifier, e.g. `>=0.5.0` or `==0.5.0`.
 */
export type RequiredVersion = string;
export type Sources = Source | Source[];
/**
 * A `tool.uv.sources` value.
 */
export type Source =
  /**
   * A remote Git repository, available over HTTPS or SSH.
   *
   * Example:
   * ```toml
   * flask = { git = "https://github.com/pallets/flask", tag = "3.0.0" }
   * ```
   */
  | {
      branch?: string | null;
      extra?: ExtraName | null;
      /**
       * The repository URL (without the `git+` prefix).
       */
      git: SafeUrl;
      group?: GroupName | null;
      /**
       * Whether to use Git LFS when cloning the repository.
       */
      lfs?: boolean | null;
      marker?: MarkerTree;
      /**
       * The path to the archive within the repository.
       */
      path?: PortablePathBuf | null;
      rev?: string | null;
      /**
       * The path to the directory with the `pyproject.toml`, if it's not in the repository root.
       */
      subdirectory?: PortablePathBuf | null;
      tag?: string | null;
      editable?: never;
      index?: never;
      package?: never;
      url?: never;
      workspace?: never;
    }
  /**
   * A remote `http://` or `https://` URL, either a wheel (`.whl`) or a source distribution
   * (`.zip`, `.tar.gz`).
   *
   * Example:
   * ```toml
   * flask = { url = "https://files.pythonhosted.org/packages/61/80/ffe1da13ad9300f87c93af113edd0638c75138c42a0994becfacac078c06/flask-3.0.3-py3-none-any.whl" }
   * ```
   */
  | {
      extra?: ExtraName | null;
      group?: GroupName | null;
      marker?: MarkerTree;
      /**
       * For source distributions, the path to the directory with the `pyproject.toml`, if it's
       * not in the archive root.
       */
      subdirectory?: PortablePathBuf | null;
      url: SafeUrl;
      branch?: never;
      editable?: never;
      git?: never;
      index?: never;
      lfs?: never;
      package?: never;
      path?: never;
      rev?: never;
      tag?: never;
      workspace?: never;
    }
  /**
   * The path to a dependency, either a wheel (a `.whl` file), source distribution (a `.zip` or
   * `.tar.gz` file), or source tree (i.e., a directory containing a `pyproject.toml` or
   * `setup.py` file in the root).
   */
  | {
      /**
       * `false` by default.
       */
      editable?: boolean | null;
      extra?: ExtraName | null;
      group?: GroupName | null;
      marker?: MarkerTree;
      /**
       * Whether to treat the dependency as a buildable Python package (`true`) or as a virtual
       * package (`false`). If `false`, the package will not be built or installed, but its
       * dependencies will be included in the virtual environment.
       *
       * When omitted, the package status is inferred based on the presence of a `[build-system]`
       * in the project's `pyproject.toml`.
       */
      package?: boolean | null;
      path: PortablePathBuf;
      branch?: never;
      git?: never;
      index?: never;
      lfs?: never;
      rev?: never;
      subdirectory?: never;
      tag?: never;
      url?: never;
      workspace?: never;
    }
  /**
   * A dependency pinned to a specific index, e.g., `torch` after setting `torch` to `https://download.pytorch.org/whl/cu118`.
   */
  | {
      extra?: ExtraName | null;
      group?: GroupName | null;
      index: IndexName;
      marker?: MarkerTree;
      branch?: never;
      editable?: never;
      git?: never;
      lfs?: never;
      package?: never;
      path?: never;
      rev?: never;
      subdirectory?: never;
      tag?: never;
      url?: never;
      workspace?: never;
    }
  /**
   * A dependency on another package in the workspace.
   */
  | {
      /**
       * Whether the package should be installed as editable. Defaults to `true`.
       */
      editable?: boolean | null;
      extra?: ExtraName | null;
      group?: GroupName | null;
      marker?: MarkerTree;
      /**
       * `true` selects the current workspace. A string selects another workspace discovered
       * from the given path.
       *
       * When set to `false`, the package will be fetched from the remote index, rather than
       * included as a workspace package.
       */
      workspace: WorkspaceReference;
      branch?: never;
      git?: never;
      index?: never;
      lfs?: never;
      package?: never;
      path?: never;
      rev?: never;
      subdirectory?: never;
      tag?: never;
      url?: never;
    };
/**
 * A PEP 508-compliant marker expression, e.g., `sys_platform == 'Darwin'`
 */
export type MarkerTree = string;
export type PortablePathBuf = string;
/**
 * A reference to either the current workspace or a workspace discovered from a path.
 */
export type WorkspaceReference = boolean | PortablePathBuf;
export type TlsCaStoreOption = TlsCaStore | [TlsCaStore, ...TlsCaStore[]];
/**
 * A CA store used to verify TLS certificates.
 */
export type TlsCaStore =
  /**
   * The operating system's certificate store.
   */
  | 'system'
  /**
   * Mozilla roots bundled with uv.
   */
  | 'bundled';
export type TrustedPublishing =
  | 'always'
  | 'never'
  /**
   * Attempt trusted publishing when we're in a supported environment, continue if that fails.
   *
   * Supported environments include GitHub Actions and GitLab CI/CD.
   */
  | 'automatic';
export type SerdePattern = string;

export interface Pep723 {
  /**
   * Python version compatibility
   *
   * Specifies the Python version(s) that the distribution is compatible with. Must be in the format specified in [Version specifiers](https://packaging.python.org/en/latest/specifications/version-specifiers/).
   */
  'requires-python'?: string;
  /**
   * Project mandatory dependency requirements
   *
   * An array of [dependency specifier](https://packaging.python.org/en/latest/specifications/dependency-specifiers/) strings, each representing a mandatory dependent package of the project.
   */
  dependencies?: string[];
  tool?: ToolSpecificConfiguration;
}
/**
 * Every tool that is used by the project can have users specify configuration data as long as they use a sub-table within `[tool]`. Generally a project can use the subtable `tool.$NAME` if, and only if, they own the entry for `$NAME` in the Cheeseshop/PyPI.
 */
export interface ToolSpecificConfiguration {
  uv?: CombinedOptions;
  [k: string]:
    | {
        [k: string]: unknown | undefined;
      }
    | CombinedOptions
    | undefined;
}
export interface AuditOptions {
  /**
   * A list of vulnerability IDs to ignore during auditing.
   *
   * Vulnerabilities matching any of the provided IDs (including aliases) will be excluded from
   * the audit results.
   */
  ignore?: string[] | null;
  /**
   * A list of vulnerability IDs to ignore during auditing, but only while no fix is available.
   *
   * Vulnerabilities matching any of the provided IDs (including aliases) will be excluded from
   * the audit results as long as they have no known fix versions. Once a fix version becomes
   * available, the vulnerability will be reported again.
   */
  'ignore-until-fixed'?: string[] | null;
  /**
   * Whether to run the automatic malware check during sync operations.
   */
  'malware-check'?: boolean | null;
  /**
   * The vulnerability service URL to use for automatic malware checks.
   */
  'malware-check-url'?: SafeUrl | null;
  [k: string]: unknown | undefined;
}
/**
 * Settings for the uv build backend (`uv_build`).
 *
 * Note that those settings only apply when using the `uv_build` backend, other build backends
 * (such as hatchling) have their own configuration.
 *
 * All options that accept globs use the portable glob patterns from
 * [PEP 639](https://packaging.python.org/en/latest/specifications/glob-patterns/).
 */
export interface BuildBackendSettings {
  /**
   * Data includes for wheels.
   *
   * Each entry is a directory, whose contents are copied to the matching directory in the wheel
   * in `<name>-<version>.data/(purelib|platlib|headers|scripts|data)`. Upon installation, this
   * data is moved to its target location, as defined by
   * <https://docs.python.org/3.12/library/sysconfig.html#installation-paths>. Usually, small
   * data files are included by placing them in the Python module instead of using data includes.
   *
   * - `scripts`: Installed to the directory for executables, `<venv>/bin` on Unix or
   *   `<venv>\Scripts` on Windows. This directory is added to `PATH` when the virtual
   *   environment  is activated or when using `uv run`, so this data type can be used to install
   *   additional binaries. Consider using `project.scripts` instead for Python entrypoints.
   * - `data`: Installed over the virtualenv environment root.
   *
   *     Warning: This may override existing files!
   *
   * - `headers`: Installed to the include directory. Compilers building Python packages
   *   with this package as build requirement use the include directory to find additional header
   *   files.
   * - `purelib` and `platlib`: Installed to the `site-packages` directory. It is not recommended
   *   to use these two options.
   *
   * @default {"data":null,"headers":null,"platlib":null,"purelib":null,"scripts":null}
   */
  data?: WheelDataIncludes;
  /**
   * If set to `false`, the default excludes aren't applied.
   *
   * Default excludes: `__pycache__`, `*.pyc`, and `*.pyo`.
   *
   * @default true
   */
  'default-excludes'?: boolean;
  /**
   * The name of the module directory inside `module-root`.
   *
   * The default module name is the package name with dots and dashes replaced by underscores.
   *
   * Package names need to be valid Python identifiers, and the directory needs to contain a
   * `__init__.py`. An exception are stubs packages, whose name ends with `-stubs`, with the stem
   * being the module name, and which contain a `__init__.pyi` file.
   *
   * For namespace packages with a single module, the path can be dotted, e.g., `foo.bar` or
   * `foo-stubs.bar`.
   *
   * For namespace packages with multiple modules, the path can be a list, e.g.,
   * `["foo", "bar"]`. We recommend using a single module per package, splitting multiple
   * packages into a workspace.
   *
   * Note that using this option runs the risk of creating two packages with different names but
   * the same module names. Installing such packages together leads to unspecified behavior,
   * often with corrupted files or directory trees.
   *
   * @default null
   */
  'module-name'?: ModuleName | null;
  /**
   * The directory that contains the module directory.
   *
   * Common values are `src` (src layout, the default) or an empty path (flat layout).
   *
   * @default "src"
   */
  'module-root'?: string;
  /**
   * Build a namespace package.
   *
   * Build a PEP 420 implicit namespace package, allowing more than one root `__init__.py`.
   *
   * Use this option when the namespace package contains multiple root `__init__.py`, for
   * namespace packages with a single root `__init__.py` use a dotted `module-name` instead.
   *
   * To compare dotted `module-name` and `namespace = true`, the first example below can be
   * expressed with `module-name = "cloud.database"`: There is one root `__init__.py` `database`.
   * In the second example, we have three roots (`cloud.database`, `cloud.database_pro`,
   * `billing.modules.database_pro`), so `namespace = true` is required.
   *
   * ```text
   * src
   * └── cloud
   *     └── database
   *         ├── __init__.py
   *         ├── query_builder
   *         │   └── __init__.py
   *         └── sql
   *             ├── parser.py
   *             └── __init__.py
   * ```
   *
   * ```text
   * src
   * ├── cloud
   * │   ├── database
   * │   │   ├── __init__.py
   * │   │   ├── query_builder
   * │   │   │   └── __init__.py
   * │   │   └── sql
   * │   │       ├── __init__.py
   * │   │       └── parser.py
   * │   └── database_pro
   * │       ├── __init__.py
   * │       └── query_builder.py
   * └── billing
   *     └── modules
   *         └── database_pro
   *             ├── __init__.py
   *             └── sql.py
   * ```
   *
   * @default false
   */
  namespace?: boolean;
  /**
   * Glob expressions which files and directories to exclude from the source distribution.
   *
   * These exclusions are also applied to wheels to ensure that a wheel built from a source tree
   * is consistent with a wheel built from a source distribution.
   *
   * @default []
   */
  'source-exclude'?: string[];
  /**
   * Glob expressions which files and directories to additionally include in the source
   * distribution.
   *
   * `pyproject.toml` and the contents of the module directory are always included.
   *
   * @default []
   */
  'source-include'?: string[];
  /**
   * Glob expressions which files and directories to exclude from the wheel.
   *
   * @default []
   */
  'wheel-exclude'?: string[];
  [k: string]: unknown | undefined;
}
/**
 * Data includes for wheels.
 *
 * See `BuildBackendSettings::data`.
 */
export interface WheelDataIncludes {
  /**
   * @default null
   */
  data?: string | null;
  /**
   * @default null
   */
  headers?: string | null;
  /**
   * @default null
   */
  platlib?: string | null;
  /**
   * @default null
   */
  purelib?: string | null;
  /**
   * @default null
   */
  scripts?: string | null;
}
export interface GitSet {
  commit?: boolean | null;
  tags?: boolean | null;
}
/**
 * Settings to pass to a PEP 517 build backend, structured as a map from (string) key to string or
 * list of strings.
 *
 * See: <https://peps.python.org/pep-0517/#config-settings>
 */
export interface ConfigSettings {
  [k: string]: ConfigSettingValue | undefined;
}
/**
 * Settings to pass to PEP 517 build backends on a per-package basis.
 */
export interface PackageConfigSettings {
  [k: string]: ConfigSettings | undefined;
}
/**
 * A single item in a conflicting set.
 *
 * Each item is a pair of an (optional) package and a corresponding extra or group name for that
 * package.
 */
export interface SchemaConflictItem {
  /**
   * @default null
   */
  extra?: ExtraName | null;
  /**
   * @default null
   */
  group?: GroupName | null;
  /**
   * @default null
   */
  package?: PackageName | null;
}
export interface ToolUvDependencyGroups {
  [k: string]: DependencyGroupSettings | undefined;
}
export interface DependencyGroupSettings {
  /**
   * Version of python to require when installing this group
   */
  'requires-python'?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * A subset of the Python Package Metadata 2.3 standard as specified in
 * <https://packaging.python.org/specifications/core-metadata/>.
 */
export interface StaticMetadata {
  name: PackageName;
  /**
   * @default []
   */
  'provides-extra'?: ExtraName[];
  /**
   * @default []
   */
  'requires-dist'?: Requirement[];
  /**
   * PEP 508-style Python requirement, e.g., `>=3.10`
   */
  'requires-python'?: string | null;
  /**
   * PEP 440-style package version, e.g., `1.2.3`
   */
  version?: string | null;
}
/**
 * A set of exclusions that applies to the dependencies of a specific package version.
 */
export interface PackageExclusion {
  dependencies: PackageName[];
  package: PackageExclusionTarget;
}
/**
 * The package and optional version selected by a [`PackageExclusion`].
 */
export interface PackageExclusionTarget {
  name: PackageName;
  /**
   * PEP 440-style package version, e.g., `1.2.3`
   */
  version?: string | null;
}
/**
 * Package-specific `exclude-newer` settings.
 *
 * Entries are stored in package-name order for deterministic serialization.
 */
export interface ExcludeNewerPackage {
  [k: string]: ExcludeNewerOverride | undefined;
}
export interface ExtraBuildDependencies {
  [k: string]: ExtraBuildDependency[] | undefined;
}
/**
 * Extra environment variables to set during builds, on a per-package basis.
 */
export interface ExtraBuildVariables {
  [k: string]:
    | {
        [k: string]: string | undefined;
      }
    | undefined;
}
export interface Index {
  /**
   * The URL prefix from which this index serves package files.
   *
   * When this index is proxied, uv uses its `artifact-base-url` and the proxy's
   * `artifact-base-url` to download packages without changing the URLs recorded in the
   * lockfile.
   *
   * PyPI defaults to `https://files.pythonhosted.org/packages/`.
   */
  'artifact-base-url'?: SafeUrl | null;
  /**
   * When uv should use authentication for requests to the index.
   *
   * ```toml
   * [[tool.uv.index]]
   * name = "my-index"
   * url = "https://<omitted>/simple"
   * authenticate = "always"
   * ```
   *
   * @default "auto"
   */
  authenticate?: AuthPolicy;
  /**
   * Cache control configuration for this index.
   *
   * When set, these headers will override the server's cache control headers
   * for both package metadata requests and artifact downloads.
   *
   * ```toml
   * [[tool.uv.index]]
   * name = "my-index"
   * url = "https://<omitted>/simple"
   * cache-control = { api = "max-age=600", files = "max-age=3600" }
   * ```
   *
   * @default null
   */
  'cache-control'?: IndexCacheControl | null;
  /**
   * Mark the index as the default index.
   *
   * By default, uv uses PyPI as the default index, such that even if additional indexes are
   * defined via `[[tool.uv.index]]`, PyPI will still be used as a fallback for packages that
   * aren't found elsewhere. To disable the PyPI default, set `default = true` on at least one
   * other index.
   *
   * Marking an index as default will move it to the front of the list of indexes, such that it
   * is given the highest priority when resolving packages.
   *
   * @default false
   */
  default?: boolean;
  /**
   * An index-specific `exclude-newer` cutoff.
   *
   * Accepts the same date, timestamp, and duration values as the global `exclude-newer`
   * setting. Set this to `false` to disable `exclude-newer` for this index entirely.
   *
   * When set to a value, packages resolved from this index will use that cutoff instead of the
   * globally-specified value, unless a package-specific `exclude-newer-package` override is
   * present.
   *
   * This option is in preview and may change in any future release.
   *
   * ```toml
   * [tool.uv]
   * exclude-newer = "2025-01-01T00:00:00Z"
   *
   * [[tool.uv.index]]
   * name = "internal"
   * url = "https://internal.example.com/simple"
   * exclude-newer = "7 days"
   * ```
   */
  'exclude-newer'?: ExcludeNewerOverride;
  /**
   * Package-specific cutoffs for distributions resolved from this index.
   *
   * For each package, accepts the same date, timestamp, and duration values as the global
   * `exclude-newer` setting. Set a package's value to `false` to disable `exclude-newer` for that
   * package on this index.
   *
   * These override the index's `exclude-newer` value and the global cutoff. Top-level
   * `exclude-newer-package` settings take precedence over these overrides.
   *
   * This option is in preview and may change in any future release.
   *
   * ```toml
   * [[tool.uv.index]]
   * name = "internal"
   * url = "https://internal.example.com/simple"
   * exclude-newer = "7 days"
   * exclude-newer-package = { example = false }
   * ```
   */
  'exclude-newer-package'?: {
    [k: string]: ExcludeNewerOverride | undefined;
  };
  /**
   * Mark the index as explicit.
   *
   * Explicit indexes will _only_ be used when explicitly requested via a `[tool.uv.sources]`
   * definition, as in:
   *
   * ```toml
   * [[tool.uv.index]]
   * name = "pytorch"
   * url = "https://download.pytorch.org/whl/cu130"
   * explicit = true
   *
   * [tool.uv.sources]
   * torch = { index = "pytorch" }
   * ```
   *
   * @default false
   */
  explicit?: boolean;
  /**
   * The format used by the index.
   *
   * Indexes can either be PEP 503-compliant (i.e., a PyPI-style registry implementing the Simple
   * API) or structured as a flat list of distributions (e.g., `--find-links`). In both cases,
   * indexes can point to either local or remote resources.
   *
   * @default "simple"
   */
  format?: IndexFormat;
  /**
   * The hash algorithm that must be used for distributions resolved from this index.
   *
   * If a distribution does not advertise a hash using this algorithm, lockfile generation
   * will fail.
   *
   * This option is in preview and may change in any future release.
   *
   * ```toml
   * [[tool.uv.index]]
   * name = "my-index"
   * url = "https://<omitted>/simple"
   * hash-algorithm = "sha256"
   * ```
   */
  'hash-algorithm'?: IndexHashAlgorithm | null;
  /**
   * Status codes that uv should ignore when deciding whether to continue resolution after a
   * request to this index fails.
   *
   * ```toml
   * [[tool.uv.index]]
   * name = "my-index"
   * url = "https://<omitted>/simple"
   * ignore-error-codes = [401, 403]
   * ```
   *
   * @default null
   */
  'ignore-error-codes'?: StatusCode[] | null;
  /**
   * The name of the index.
   *
   * Index names can be used to reference indexes elsewhere in the configuration. For example,
   * you can pin a package to a specific index by name:
   *
   * ```toml
   * [[tool.uv.index]]
   * name = "pytorch"
   * url = "https://download.pytorch.org/whl/cu130"
   *
   * [tool.uv.sources]
   * torch = { index = "pytorch" }
   * ```
   */
  name?: IndexName | null;
  /**
   * The URL of the upload endpoint.
   *
   * When using `uv publish --index <name>`, this URL is used for publishing.
   *
   * A configuration for the default index PyPI would look as follows:
   *
   * ```toml
   * [[tool.uv.index]]
   * name = "pypi"
   * url = "https://pypi.org/simple"
   * publish-url = "https://upload.pypi.org/legacy/"
   * ```
   */
  'publish-url'?: SafeUrl | null;
  /**
   * The URL of the index.
   *
   * Expects to receive a URL (e.g., `https://pypi.org/simple`) or a local path.
   */
  url: IndexUrl;
  [k: string]: unknown | undefined;
}
/**
 * Cache control configuration for an index.
 */
export interface IndexCacheControl {
  /**
   * Cache control header for Simple API requests.
   */
  api?: string | null;
  /**
   * Cache control header for file downloads.
   */
  files?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * The oldest required release of each Linux libc.
 */
export interface MinimumLibcVersion {
  glibc?: string | null;
  musl?: string | null;
}
/**
 * An override that applies to the dependencies of a specific package version.
 */
export interface PackageOverride {
  dependencies: Requirement[];
  package: PackageOverrideTarget;
}
/**
 * The package and optional version selected by a [`PackageOverride`].
 */
export interface PackageOverrideTarget {
  name: PackageName;
  /**
   * PEP 440-style package version, e.g., `1.2.3`
   */
  version?: string | null;
}
/**
 * Settings that are specific to the `uv pip` command-line interface.
 *
 * These values will be ignored when running commands outside the `uv pip` namespace (e.g.,
 * `uv lock`, `uvx`).
 */
export interface PipOptions {
  /**
   * Include all optional dependencies.
   *
   * Only applies to `pyproject.toml`, `setup.py`, and `setup.cfg` sources.
   */
  'all-extras'?: boolean | null;
  /**
   * Allow `uv pip sync` with empty requirements, which will clear the environment of all
   * packages.
   */
  'allow-empty-requirements'?: boolean | null;
  /**
   * The style of the annotation comments included in the output file, used to indicate the
   * source of each package.
   */
  'annotation-style'?: AnnotationStyle | null;
  /**
   * Allow uv to modify an `EXTERNALLY-MANAGED` Python installation.
   *
   * WARNING: `--break-system-packages` is intended for use in continuous integration (CI)
   * environments, when installing into Python installations that are managed by an external
   * package manager, like `apt`. It should be used with caution, as such Python installations
   * explicitly recommend against modifications by other package managers (like uv or pip).
   */
  'break-system-packages'?: boolean | null;
  /**
   * Compile Python files to bytecode after installation.
   *
   * By default, uv does not compile Python (`.py`) files to bytecode (`__pycache__/*.pyc`);
   * instead, compilation is performed lazily the first time a module is imported. For use-cases
   * in which start time is critical, such as CLI applications and Docker containers, this option
   * can be enabled to trade longer installation times for faster start times.
   *
   * When enabled, uv will process the entire site-packages directory (including packages that
   * are not being modified by the current operation) for consistency. Like pip, it will also
   * ignore errors.
   */
  'compile-bytecode'?: boolean | null;
  /**
   * Settings to pass to the [PEP 517](https://peps.python.org/pep-0517/) build backend,
   * specified as `KEY=VALUE` pairs.
   */
  'config-settings'?: ConfigSettings | null;
  /**
   * Settings to pass to the [PEP 517](https://peps.python.org/pep-0517/) build backend for specific packages,
   * specified as `KEY=VALUE` pairs.
   */
  'config-settings-package'?: PackageConfigSettings | null;
  /**
   * The header comment to include at the top of the output file generated by `uv pip compile`.
   *
   * Used to reflect custom build scripts and commands that wrap `uv pip compile`.
   */
  'custom-compile-command'?: string | null;
  /**
   * Pre-defined static metadata for dependencies of the project (direct or transitive). When
   * provided, enables the resolver to use the specified metadata instead of querying the
   * registry or building the relevant package from source.
   *
   * Metadata should be provided in adherence with the [Metadata 2.3](https://packaging.python.org/en/latest/specifications/core-metadata/)
   * standard, though only the following fields are respected:
   *
   * - `name`: The name of the package.
   * - (Optional) `version`: The version of the package. If omitted, the metadata will be applied
   *   to all versions of the package.
   * - (Optional) `requires-dist`: The dependencies of the package (e.g., `werkzeug>=0.14`).
   * - (Optional) `requires-python`: The Python version required by the package (e.g., `>=3.10`).
   * - (Optional) `provides-extra`: The extras provided by the package.
   */
  'dependency-metadata'?: StaticMetadata[] | null;
  /**
   * Include `--no-binary` and `--only-binary` entries in the output file generated by `uv pip compile`.
   */
  'emit-build-options'?: boolean | null;
  /**
   * Include `--find-links` entries in the output file generated by `uv pip compile`.
   */
  'emit-find-links'?: boolean | null;
  /**
   * Include comment annotations indicating the index used to resolve each package (e.g.,
   * `# from https://pypi.org/simple`).
   */
  'emit-index-annotation'?: boolean | null;
  /**
   * Include `--index-url` and `--extra-index-url` entries in the output file generated by `uv pip compile`.
   */
  'emit-index-url'?: boolean | null;
  /**
   * Whether to emit a marker string indicating the conditions under which the set of pinned
   * dependencies is valid.
   *
   * The pinned dependencies may be valid even when the marker expression is
   * false, but when the expression is true, the requirements are known to
   * be correct.
   */
  'emit-marker-expression'?: boolean | null;
  /**
   * Limit candidate packages to those that were uploaded prior to a given point in time.
   *
   * The date is compared against the upload time of each individual distribution artifact
   * (i.e., when each file was uploaded to the package index), not the release date of the
   * package version.
   *
   * Accepts RFC 3339 timestamps (e.g., `2006-12-02T02:07:43Z`), a "friendly" duration (e.g.,
   * `24 hours`, `1 week`, `30 days`), or an ISO 8601 duration (e.g., `PT24H`, `P7D`, `P30D`).
   *
   * Durations do not respect semantics of the local time zone and are always resolved to a fixed
   * number of seconds assuming that a day is 24 hours (e.g., DST transitions are ignored).
   * Calendar units such as months and years are not allowed.
   *
   * Set to `false` to disable `exclude-newer`.
   */
  'exclude-newer'?: ExcludeNewerOverride | null;
  /**
   * Limit candidate packages for specific packages to those that were uploaded prior to the given date.
   *
   * Accepts a dictionary format of `PACKAGE = "DATE"` pairs, where `DATE` is an RFC 3339
   * timestamp (e.g., `2006-12-02T02:07:43Z`), a "friendly" duration (e.g., `24 hours`, `1 week`,
   * `30 days`), or a ISO 8601 duration (e.g., `PT24H`, `P7D`, `P30D`).
   *
   * Durations do not respect semantics of the local time zone and are always resolved to a fixed
   * number of seconds assuming that a day is 24 hours (e.g., DST transitions are ignored).
   * Calendar units such as months and years are not allowed.
   *
   * Set a package to `false` to exempt it from the global [`exclude-newer`](#exclude-newer)
   * constraint entirely.
   */
  'exclude-newer-package'?: ExcludeNewerPackage | null;
  /**
   * Include optional dependencies from the specified extra; may be provided more than once.
   *
   * Only applies to `pyproject.toml`, `setup.py`, and `setup.cfg` sources.
   */
  extra?: ExtraName[] | null;
  /**
   * Additional build dependencies for packages.
   *
   * This allows extending the PEP 517 build environment for the project's dependencies with
   * additional packages. This is useful for packages that assume the presence of packages like
   * `pip`, and do not declare them as build dependencies.
   */
  'extra-build-dependencies'?: ExtraBuildDependencies | null;
  /**
   * Extra environment variables to set when building certain packages.
   *
   * Environment variables will be added to the environment when building the
   * specified packages.
   */
  'extra-build-variables'?: ExtraBuildVariables | null;
  /**
   * Extra URLs of package indexes to use, in addition to `--index-url`.
   *
   * Accepts either a repository compliant with [PEP 503](https://peps.python.org/pep-0503/)
   * (the simple repository API), or a local directory laid out in the same format.
   *
   * All indexes provided via this flag take priority over the index specified by
   * [`index_url`](#index-url). When multiple indexes are provided, earlier values take priority.
   *
   * To control uv's resolution strategy when multiple indexes are present, see
   * [`index_strategy`](#index-strategy).
   */
  'extra-index-url'?: IndexUrl[] | null;
  /**
   * Locations to search for candidate distributions, in addition to those found in the registry
   * indexes.
   *
   * If a path, the target must be a directory that contains packages as wheel files (`.whl`) or
   * source distributions (e.g., `.tar.gz` or `.zip`) at the top level.
   *
   * If a URL, the page must contain a flat list of links to package files adhering to the
   * formats described above.
   */
  'find-links'?: IndexUrl[] | null;
  /**
   * The strategy to use when selecting multiple versions of a given package across Python
   * versions and platforms.
   *
   * By default, uv will optimize for selecting the latest version of each package for each
   * supported Python version (`requires-python`), while minimizing the number of selected
   * versions across platforms.
   *
   * Under `fewest`, uv will minimize the number of selected versions for each package,
   * preferring older versions that are compatible with a wider range of supported Python
   * versions or platforms.
   */
  'fork-strategy'?: ForkStrategy | null;
  /**
   * Include distribution hashes in the output file.
   */
  'generate-hashes'?: boolean | null;
  /**
   * Include the following dependency groups.
   */
  group?: PipGroupName[] | null;
  /**
   * The strategy to use when resolving against multiple index URLs.
   *
   * By default, uv will stop at the first index on which a given package is available, and
   * limit resolutions to those present on that first index (`first-index`). This prevents
   * "dependency confusion" attacks, whereby an attacker can upload a malicious package under the
   * same name to an alternate index.
   */
  'index-strategy'?: IndexStrategy | null;
  /**
   * The URL of the Python package index (by default: <https://pypi.org/simple>).
   *
   * Accepts either a repository compliant with [PEP 503](https://peps.python.org/pep-0503/)
   * (the simple repository API), or a local directory laid out in the same format.
   *
   * The index provided by this setting is given lower priority than any indexes specified via
   * [`extra_index_url`](#extra-index-url).
   */
  'index-url'?: IndexUrl | null;
  /**
   * Attempt to use `keyring` for authentication for index URLs.
   *
   * At present, only `--keyring-provider subprocess` is supported, which configures uv to
   * use the `keyring` CLI to handle authentication.
   */
  'keyring-provider'?: KeyringProviderType | null;
  /**
   * The method to use when installing packages from the global cache.
   *
   * Defaults to `clone` (also known as Copy-on-Write) on macOS and Linux, and `hardlink` on
   * Windows.
   *
   * WARNING: The use of symlink link mode is discouraged, as they create tight coupling between
   * the cache and the target environment. For example, clearing the cache (`uv cache clean`)
   * will break all installed packages by way of removing the underlying source files. Use
   * symlinks with caution.
   */
  'link-mode'?: LinkMode | null;
  /**
   * Exclude comment annotations indicating the source of each package from the output file
   * generated by `uv pip compile`.
   */
  'no-annotate'?: boolean | null;
  /**
   * Don't install pre-built wheels.
   *
   * The given packages will be built and installed from source. The resolver will still use
   * pre-built wheels to extract package metadata, if available.
   *
   * Multiple packages may be provided. Disable binaries for all packages with `:all:`.
   * Clear previously specified packages with `:none:`.
   */
  'no-binary'?: PackageNameSpecifier[] | null;
  /**
   * Don't build source distributions.
   *
   * When enabled, uv will reuse cached wheels from previously built source distributions, but
   * operations that require building a source distribution will exit with an error. uv may
   * still build editable requirements, and their build backends may run arbitrary Python code.
   *
   * Alias for `--only-binary :all:`.
   */
  'no-build'?: boolean | null;
  /**
   * Disable isolation when building source distributions.
   *
   * Assumes that build dependencies specified by [PEP 518](https://peps.python.org/pep-0518/)
   * are already installed.
   */
  'no-build-isolation'?: boolean | null;
  /**
   * Disable isolation when building source distributions for a specific package.
   *
   * Assumes that the packages' build dependencies specified by [PEP 518](https://peps.python.org/pep-0518/)
   * are already installed.
   */
  'no-build-isolation-package'?: PackageName[] | null;
  /**
   * Ignore package dependencies, instead only add those packages explicitly listed
   * on the command line to the resulting requirements file.
   */
  'no-deps'?: boolean | null;
  /**
   * Specify a package to omit from the output resolution. Its dependencies will still be
   * included in the resolution. Equivalent to pip-compile's `--unsafe-package` option.
   */
  'no-emit-package'?: PackageName[] | null;
  /**
   * Exclude the specified optional dependencies if `all-extras` is supplied.
   */
  'no-extra'?: ExtraName[] | null;
  /**
   * Exclude the comment header at the top of output file generated by `uv pip compile`.
   */
  'no-header'?: boolean | null;
  /**
   * Ignore all registry indexes (e.g., PyPI), instead relying on direct URL dependencies and
   * those provided via `--find-links`.
   */
  'no-index'?: boolean | null;
  /**
   * Ignore the `tool.uv.sources` table when resolving dependencies. Used to lock against the
   * standards-compliant, publishable package metadata, as opposed to using any local or Git
   * sources.
   */
  'no-sources'?: boolean | null;
  /**
   * Ignore `tool.uv.sources` for the specified packages.
   */
  'no-sources-package'?: PackageName[] | null;
  /**
   * Include extras in the output file.
   *
   * By default, uv strips extras, as any packages pulled in by the extras are already included
   * as dependencies in the output file directly. Further, output files generated with
   * `--no-strip-extras` cannot be used as constraints files in `install` and `sync` invocations.
   */
  'no-strip-extras'?: boolean | null;
  /**
   * Include environment markers in the output file generated by `uv pip compile`.
   *
   * By default, uv strips environment markers, as the resolution generated by `compile` is
   * only guaranteed to be correct for the target environment.
   */
  'no-strip-markers'?: boolean | null;
  /**
   * Only use pre-built wheels; don't build source distributions.
   *
   * When enabled, uv will reuse cached wheels from previously built source distributions, but
   * operations that require building a source distribution for the given packages will exit
   * with an error. uv may still build editable requirements, and their build backends may run
   * arbitrary Python code.
   *
   * Multiple packages may be provided. Disable binaries for all packages with `:all:`.
   * Clear previously specified packages with `:none:`.
   */
  'only-binary'?: PackageNameSpecifier[] | null;
  /**
   * Write the requirements generated by `uv pip compile` to the given `requirements.txt` file.
   *
   * If the file already exists, the existing versions will be preferred when resolving
   * dependencies, unless `--upgrade` is also specified.
   */
  'output-file'?: string | null;
  /**
   * Install packages into `lib`, `bin`, and other top-level folders under the specified
   * directory, as if a virtual environment were present at that location.
   *
   * In general, prefer the use of `--python` to install into an alternate environment, as
   * scripts and other artifacts installed via `--prefix` will reference the installing
   * interpreter, rather than any interpreter added to the `--prefix` directory, rendering them
   * non-portable.
   */
  prefix?: string | null;
  /**
   * The strategy to use when considering pre-release versions.
   *
   * By default, uv will prefer stable candidates, falling back to pre-releases only after every
   * stable candidate that satisfies the active constraints is rejected
   * (`if-necessary`).
   */
  prerelease?: PrereleaseMode | null;
  /**
   * The Python interpreter into which packages should be installed.
   *
   * By default, uv installs into the virtual environment in the current working directory or
   * any parent directory. The `--python` option allows you to specify a different interpreter,
   * which is intended for use in continuous integration (CI) environments or other automated
   * workflows.
   *
   * Supported formats:
   * - `3.10` looks for an installed Python 3.10 in the registry on Windows (see
   *   `py --list-paths`), or `python3.10` on Linux and macOS.
   * - `python3.10` or `python.exe` looks for a binary with the given name in `PATH`.
   * - `/home/ferris/.local/bin/python3.10` uses the exact Python at the given path.
   */
  python?: string | null;
  /**
   * The platform for which requirements should be resolved.
   *
   * Represented as a "target triple", a string that describes the target platform in terms of
   * its CPU, vendor, and operating system name, like `x86_64-unknown-linux-gnu` or
   * `aarch64-apple-darwin`.
   */
  'python-platform'?: TargetTriple | null;
  /**
   * The minimum Python version that should be supported by the resolved requirements (e.g.,
   * `3.8` or `3.8.17`).
   *
   * If a patch version is omitted, the minimum patch version is assumed. For example, `3.8` is
   * mapped to `3.8.0`.
   */
  'python-version'?: PythonVersion | null;
  /**
   * Reinstall all packages, regardless of whether they're already installed. Implies `refresh`.
   */
  reinstall?: boolean | null;
  /**
   * Reinstall a specific package, regardless of whether it's already installed. Implies
   * `refresh-package`.
   */
  'reinstall-package'?: PackageName[] | null;
  /**
   * Require hashes for all build dependencies in `uv pip` commands.
   *
   * Overrides `require-build-hashes` in `[tool.uv]`. This does not require hashes for runtime
   * dependencies; use `require-hashes` for those.
   */
  'require-build-hashes'?: boolean | null;
  /**
   * Require a matching hash for each requirement.
   *
   * Hash-checking mode is all or nothing. If enabled, _all_ requirements must be provided
   * with a corresponding hash or set of hashes. Additionally, if enabled, _all_ requirements
   * must either be pinned to exact versions (e.g., `==1.0.0`), or be specified via direct URL.
   *
   * Hash-checking mode introduces a number of additional constraints:
   *
   * - Git dependencies are not supported.
   * - Editable installations are not supported.
   * - Local dependencies are not supported, unless they point to a specific wheel (`.whl`) or
   *   source archive (`.zip`, `.tar.gz`), as opposed to a directory.
   */
  'require-hashes'?: boolean | null;
  /**
   * The strategy to use when selecting between the different compatible versions for a given
   * package requirement.
   *
   * By default, uv will use the latest compatible version of each package (`highest`).
   */
  resolution?: ResolutionMode | null;
  /**
   * Validate the Python environment, to detect packages with missing dependencies and other
   * issues.
   */
  strict?: boolean | null;
  /**
   * Install packages into the system Python environment.
   *
   * By default, uv installs into the virtual environment in the current working directory or
   * any parent directory. The `--system` option instructs uv to instead use the first Python
   * found in the system `PATH`.
   *
   * WARNING: `--system` is intended for use in continuous integration (CI) environments and
   * should be used with caution, as it can modify the system Python installation.
   */
  system?: boolean | null;
  /**
   * Install packages into the specified directory, rather than into the virtual or system Python
   * environment. The packages will be installed at the top-level of the directory.
   */
  target?: string | null;
  /**
   * The backend to use when fetching packages in the PyTorch ecosystem.
   *
   * When set, uv will ignore the configured index URLs for packages in the PyTorch ecosystem,
   * and will instead use the defined backend.
   *
   * For example, when set to `cpu`, uv will use the CPU-only PyTorch index; when set to `cu126`,
   * uv will use the PyTorch index for CUDA 12.6.
   *
   * The `auto` mode will attempt to detect the appropriate PyTorch index based on the currently
   * installed CUDA drivers.
   *
   * This setting is only respected by `uv pip` commands.
   *
   * This option is in preview and may change in any future release.
   */
  'torch-backend'?: TorchMode | null;
  /**
   * Perform a universal resolution, attempting to generate a single `requirements.txt` output
   * file that is compatible with all operating systems, architectures, and Python
   * implementations.
   *
   * In universal mode, the current Python version (or user-provided `--python-version`) will be
   * treated as a lower bound. For example, `--universal --python-version 3.7` would produce a
   * universal resolution for Python 3.7 and later.
   */
  universal?: boolean | null;
  /**
   * Allow package upgrades, ignoring pinned versions in any existing output file.
   */
  upgrade?: boolean | null;
  /**
   * Allow upgrades for a specific package, ignoring pinned versions in any existing output
   * file.
   *
   * Accepts both standalone package names (`ruff`) and version specifiers (`ruff<0.5.0`).
   */
  'upgrade-package'?: Requirement[] | null;
  /**
   * Validate any hashes provided in the requirements file.
   *
   * Unlike `--require-hashes`, `--verify-hashes` does not require that all requirements have
   * hashes; instead, it will limit itself to verifying the hashes of those requirements that do
   * include them.
   */
  'verify-hashes'?: boolean | null;
}
/**
 * The pip-compatible variant of a [`GroupName`].
 *
 * Either <groupname> or <path>:<groupname>.
 * If <path> is omitted it defaults to "pyproject.toml".
 */
export interface PipGroupName {
  name: GroupName;
  path?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * Pre-release selection policies that apply to individual packages.
 */
export interface PrereleasePackage {
  [k: string]: PrereleaseMode | undefined;
}
/**
 * A proxy for a package index.
 */
export interface ProxyIndex {
  /**
   * The URL prefix under which the proxy serves package files.
   */
  'artifact-base-url': SafeUrl;
  /**
   * When to authenticate requests to the proxy's Simple API.
   *
   * @default "auto"
   */
  authenticate?: AuthPolicy;
  /**
   * Cache control headers for the proxy's Simple API and package files.
   */
  'cache-control'?: IndexCacheControl | null;
  /**
   * HTTP status codes to ignore when querying the proxy.
   */
  'ignore-error-codes'?: StatusCode[] | null;
  /**
   * The proxy's name, used for credential lookup.
   */
  name?: IndexName | null;
  /**
   * The upstream index's name or Simple API URL.
   */
  'proxy-for': string;
  /**
   * The proxy's Simple API endpoint.
   */
  url: IndexUrl;
}
export interface ToolUvSources {
  [k: string]: Sources | undefined;
}
export interface ToolUvWorkspace {
  /**
   * Packages to exclude as workspace members. If a package matches both `members` and
   * `exclude`, it will be excluded.
   *
   * Supports both globs and explicit paths.
   *
   * For more information on the glob syntax, refer to the [`glob` documentation](https://docs.rs/glob/latest/glob/struct.Pattern.html).
   */
  exclude?: SerdePattern[] | null;
  /**
   * Packages to include as workspace members.
   *
   * Supports both globs and explicit paths.
   *
   * For more information on the glob syntax, refer to the [`glob` documentation](https://docs.rs/glob/latest/glob/struct.Pattern.html).
   */
  members?: SerdePattern[] | null;
}
