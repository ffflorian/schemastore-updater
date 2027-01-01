/* eslint-disable */

/**
 * UNDOCUMENTED. Try the named schemes in order and use the first one that returns a value.
 */
export type SchemeList = [string, ...string[]];

/**
 * Schema for the [tool.setuptools_scm] section in pyproject.toml
 */
export interface SetuptoolsScmConfigurationInPyprojectToml {
  /**
   * Relative path to the SCM root, defaults to `.` and is relative to the file path passed in `relative_to`.
   */
  root?: string;
  /**
   * Search the parent directories for the SCM root when it is not found in `root`. Useful when `pyproject.toml` is in a subdirectory of the repository.
   *
   * @default false
   */
  search_parent_directories?: boolean;
  /**
   * The distribution name, used to look up overrides such as `SETUPTOOLS_SCM_PRETEND_VERSION_FOR_${DIST_NAME}`. Read from the project metadata when unset.
   */
  dist_name?: string;
  /**
   * Scheme for generating the public version.
   */
  version_scheme?: string | SchemeList;
  /**
   * Scheme for generating the local version suffix.
   */
  local_scheme?: string | SchemeList;
  /**
   * A path to a file that gets replaced with a file containing the current version. It is ideal for creating a `_version.py` file within the package, typically used to avoid using `importlib.metadata` (which adds some overhead). Only files with `.py` and `.txt` extensions have builtin templates, for other file types it is necessary to provide version_file_template.
   */
  version_file?: string;
  /**
   * A new-style format string taking `version`, `scm_version` and `version_tuple` as parameters. `version` is the generated next_version as string, `version_tuple` is a tuple of split numbers/strings and `scm_version` is the `ScmVersion` instance the current `version` was rendered from.
   */
  version_file_template?: string;
  /**
   * Controls whether version files (specified by `version_file` or `write_to`) are written to the source tree during version inference. `true` writes to the source tree; `false` does not (version files are still written to the build directory during `build_py`). When unset, files are written to the source tree and a `DeprecationWarning` is emitted, since the default will change in a future major release. The `SETUPTOOLS_SCM_WRITE_TO_SOURCE` environment variable overrides this setting.
   */
  write_to_source?: boolean;
  /**
   * Create a version file relative to the scm root; deprecated in favor of use `version_file` instead.
   * @deprecated
   */
  write_to?: string;
  /**
   * A new-style format string for the file created by `write_to`; deprecated in favor of `version_file_template`.
   * @deprecated
   */
  write_to_template?: string;
  /**
   * A file/directory from which the root can be resolved. Typically called by a script or module that is not in the root of the repository to point `setuptools_scm` at the root of the repository by supplying `__file__`.
   *
   * @default "pyproject.toml"
   */
  relative_to?: string;
  /**
   * Deprecated: use `tag.regex` instead. A Python regex string to extract the version part from any SCM tag. The regex needs to contain either a single match group, or a group named `version`, that captures the actual version information.
   * @deprecated
   * @default "^(?:[\\w-]+-)?(?P<version>[vV]?\\d+(?:\\.\\d+){0,2}[^\\+]*)(?:\\+.*)?$"
   */
  tag_regex?: string;
  /**
   * Tag matching configuration: which VCS tags are considered version tags and how they are parsed.
   */
  tag?: {
    /**
     * A literal prefix that version tags must start with. The prefix is used to filter tags in `git describe --match` and is stripped before version parsing. Use this for monorepos where each package has its own tag namespace, for example `hatchling-v`.
     *
     * @default ""
     */
    prefix?: string;
    /**
     * Controls how strictly tags must look like version numbers. `true` requires tags to contain at least one dot (`*[0-9]*.*[0-9]*`), rejecting event-like tags such as `2026-event`. `false` matches any tag containing a digit (`*[0-9]*`). When unset, the permissive matching is used; the default will change to strict in a future major release.
     */
    strict?: boolean;
    /**
     * A Python regex to extract the version part from a tag after `tag.prefix` has been stripped. The regex needs a single capture group or a named group `version`. Replaces the deprecated top-level `tag_regex`.
     *
     * @default "^(?:[\\w-]+-)?(?P<version>[vV]?\\d+(?:\\.\\d+){0,2}[^\\+]*)(?:\\+.*)?$"
     */
    regex?: string;
  };
  /**
   * If the normal methods for detecting the version (SCM version, sdist metadata) fail, and the parent directory name starts with `parentdir_prefix_version`, then this prefix is stripped and the rest of the parent directory name is matched with `tag_regex` to get a version string.  If this parameter is unset (the default), then this fallback is not used.
   *
   * This was intended to cover GitHub's "release tarballs", which extract into directories named `projectname-tag/` (in which case `parentdir_prefix_version` can be set e.g. to `projectname-`).
   */
  parentdir_prefix_version?: string;
  /**
   * A version string that will be used if no other method for detecting the version worked (e.g., when using a tarball with no metadata). If this is unset (the default), `setuptools-scm` will error if it fails to detect the version.
   */
  fallback_version?: string;
  /**
   * The directory to use when SCM metadata is not available (e.g., in extracted archives like PyPI tarballs). When SCM metadata is present, `root` is used; when it is not available, `fallback_root` is used instead. This allows the same configuration to work in both scenarios without modification.
   *
   * @default "."
   */
  fallback_root?: string;
  /**
   * SCM-specific configuration.
   */
  scm?: {
    /**
     * Git-specific configuration.
     */
    git?: {
      /**
       * This command will be used instead of the default `git describe --long` command.
       *
       * @default ["git","describe","--dirty","--tags","--long","--match","*[0-9]*"]
       */
      describe_command?: string | string[];
      /**
       * A string specifying which git pre-parse function to use before parsing version information. `warn_on_shallow` (default) warns when the repository is shallow; `fail_on_shallow` raises an error; `fetch_on_shallow` automatically fetches to rectify shallow repositories; `fail_on_missing_submodules` fails when submodules are defined but not initialised.
       *
       * @default "warn_on_shallow"
       */
      pre_parse?: 'warn_on_shallow' | 'fail_on_shallow' | 'fetch_on_shallow' | 'fail_on_missing_submodules';
      /**
       * Restrict the distance count to the commits that touch this project, for projects living in a subdirectory of a monorepo. `false` (default) counts every commit since the tag; `true` counts only commits touching the project directory; a list of paths counts commits touching the project directory or any of the listed directories, relative to the VCS root.
       *
       * @default false
       */
      distance_scope?: boolean | string[];
      /**
       * How commits are counted once `scm.git.distance_scope` restricts them; ignored when `distance_scope` is not set. `full-history` (default) counts every commit whose content at the scoped paths differs from a parent; `first-parent` restricts this to the first-parent chain.
       *
       * @default "full-history"
       */
      distance_count?: 'full-history' | 'first-parent';
    };
  };
  /**
   * Deprecated since 8.4.0: use `scm.git.describe_command` instead. This command will be used instead of the default `git describe --long` command.
   * @deprecated
   * @default ["git","describe","--dirty","--tags","--long","--match","*[0-9]*"]
   */
  git_describe_command?: string | string[];
  /**
   * A boolean flag indicating if the version string should be normalized.
   *
   * @default true
   */
  normalize?: boolean;
  /**
   * Qualified name of an optional class used to parse, verify and possibly normalize the version string. Its constructor should receive a single string argument, and its `str` should return the normalized version string to use.
   *
   * @default "packaging.version.Version"
   */
  version_cls?: string;
}
