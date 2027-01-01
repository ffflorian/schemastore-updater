/* eslint-disable */

/**
 * Python Semantic Release settings in pyproject.toml.
 * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html
 */
export interface PythonSemanticRelease {
  /**
   * Create or update `major` and `major.minor` tags (and `major.minor.patch` when the version has build metadata) when creating a new version. Disabled for prerelease versions.
   * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-add-partial-tags
   *
   * @default false
   */
  add_partial_tags?: boolean;
  /**
   * Whether versions may follow the `0.x.x` pattern. If false, the first possible version is `1.0.0` and `major_on_zero` is ignored.
   * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-allow-zero-version
   *
   * @default false
   */
  allow_zero_version?: boolean;
  /**
   * Paths to additional assets to commit to the remote repository, in addition to any files modified by writing the new version.
   * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-assets
   *
   * @default []
   */
  assets?: string[];
  /**
   * Groups of branches to release from, keyed by an arbitrary group name.
   * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-branches
   *
   * @default {"main":{"match":"(main|master)","prerelease_token":"rc","prerelease":false}}
   */
  branches?: {
    [k: string]: BranchGroup | undefined;
  };
  /**
   * Command to build the project during `semantic-release version`. It runs in the OS default shell with `NEW_VERSION` set to the next version.
   * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-build-command
   */
  build_command?: string;
  /**
   * Additional environment variables for `build_command`: `VAR_NAME` passes the variable through from the environment, `VAR_NAME=value` sets it.
   * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-build-command-env
   */
  build_command_env?: string[];
  /**
   * Changelog generation settings.
   * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-changelog
   */
  changelog?: {
    /**
     * DEPRECATED. Use `changelog.default_templates.changelog_file` instead.
     * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-changelog-changelog-file
     */
    changelog_file?: string;
    /**
     * Options for the default changelog templates included with Python Semantic Release.
     * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-changelog-default-templates
     */
    default_templates?: {
      /**
       * Name of the changelog file to create. Its extension selects the output format unless `output_format` is set.
       * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-changelog-default-templates-changelog-file
       *
       * @default "CHANGELOG.md"
       */
      changelog_file?: string;
      /**
       * Replace the release notes of the first release with a generic message instead of the commit details.
       * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-changelog-default-templates-mask-initial-release
       *
       * @default true
       */
      mask_initial_release?: boolean;
      /**
       * Output format of the default changelog template. Takes precedence over the extension of `changelog_file`.
       * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-changelog-default-templates-output-format
       */
      output_format?: 'md' | 'rst';
    };
    /**
     * Options for the Jinja template environment used to render templates such as the changelog. Most options are passed directly to `jinja2.Environment`.
     * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-changelog-environment
     */
    environment?: {
      /**
       * Boolean, or a callable to import in `module:attr` form, passed to `jinja2.Environment` as `autoescape`.
       * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-changelog-environment-autoescape
       *
       * @default false
       */
      autoescape?: boolean | string;
      /**
       * Passed to `jinja2.Environment`.
       *
       * @default "{%"
       */
      block_start_string?: string;
      /**
       * Passed to `jinja2.Environment`.
       *
       * @default "%}"
       */
      block_end_string?: string;
      /**
       * Passed to `jinja2.Environment`.
       *
       * @default "{#"
       */
      comment_start_string?: string;
      /**
       * Passed to `jinja2.Environment`.
       *
       * @default "#}"
       */
      comment_end_string?: string;
      /**
       * Passed to `jinja2.Environment`.
       *
       * @default []
       */
      extensions?: string[];
      /**
       * Passed to `jinja2.Environment`.
       *
       * @default false
       */
      keep_trailing_newline?: boolean;
      /**
       * Passed to `jinja2.Environment`.
       */
      line_comment_prefix?: string;
      /**
       * Passed to `jinja2.Environment`.
       */
      line_statement_prefix?: string;
      /**
       * Passed to `jinja2.Environment`.
       *
       * @default false
       */
      lstrip_blocks?: boolean;
      /**
       * Passed to `jinja2.Environment`.
       *
       * @default "\n"
       */
      newline_sequence?: '\n' | '\r' | '\r\n';
      /**
       * Passed to `jinja2.Environment`.
       *
       * @default false
       */
      trim_blocks?: boolean;
      /**
       * Passed to `jinja2.Environment`.
       *
       * @default "{{"
       */
      variable_start_string?: string;
      /**
       * Passed to `jinja2.Environment`.
       *
       * @default "}}"
       */
      variable_end_string?: string;
    };
    /**
     * Regular expressions for commits to exclude from the changelog.
     * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-changelog-exclude-commit-patterns
     *
     * @default []
     */
    exclude_commit_patterns?: string[];
    /**
     * String marking where new versions are inserted into the changelog file in `update` mode. Defaults to `<!-- version list -->` for Markdown and `..\n    version list` for reStructuredText.
     * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-changelog-insertion-flag
     */
    insertion_flag?: string;
    /**
     * `init` writes the changelog file from scratch; `update` inserts the new version at `insertion_flag`.
     * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-changelog-mode
     *
     * @default "update"
     */
    mode?: 'init' | 'update';
    /**
     * Directory of custom templates. When it exists and is not empty, its files are rendered instead of the default changelog and release notes templates.
     * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-changelog-template-dir
     *
     * @default "templates"
     */
    template_dir?: string;
  };
  /**
   * Author used in commits, in the format `name <email>`.
   * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-commit-author
   */
  commit_author?:
    | string
    | (EnvironmentVariable & {
        email?: never;
        name?: never;
      })
    | {
        /**
         * Author name
         */
        name: string;
        /**
         * Author email
         */
        email: string;
        default?: never;
        default_env?: never;
        env?: never;
      };
  /**
   * Message of release commits. `{version}` is replaced with the version being released.
   * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-commit-message
   *
   * @default "{version}\n\nAutomatically generated by python-semantic-release"
   */
  commit_message?: string;
  /**
   * Commit parser to use: a built-in parser name, or a custom parser in `path/to/module_file.py:Class` or `module:Class` form.
   * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-commit-parser
   *
   * @default "conventional"
   */
  commit_parser?: string;
  /**
   * Options passed directly to the commit parser selected by `commit_parser`.
   * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-commit-parser-options
   */
  commit_parser_options?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Mask secrets in log output with their names instead of a generic placeholder.
   * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-logging-use-named-masks
   *
   * @default false
   */
  logging_use_named_masks?: boolean;
  /**
   * If false, a breaking change on a `0.x.x` version bumps the minor version instead of releasing `1.0.0`. Ignored when `allow_zero_version` is false.
   * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-major-on-zero
   *
   * @default true
   */
  major_on_zero?: boolean;
  /**
   * Bypass Git hooks when making the version commit.
   * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-no-git-verify
   *
   * @default false
   */
  no_git_verify?: boolean;
  /**
   * Settings for `semantic-release publish`.
   * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-publish
   */
  publish?: {
    /**
     * Glob patterns of the distribution files to upload.
     * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-publish-dist-glob-patterns
     *
     * @default ["dist/*"]
     */
    dist_glob_patterns?: string[];
    /**
     * Upload the distribution files to the release on the remote VCS.
     * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-publish-upload-to-vcs-release
     *
     * @default true
     */
    upload_to_vcs_release?: boolean;
  };
  /**
   * Settings for the remote repository and its hosting service.
   * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-remote
   */
  remote?: {
    /**
     * Domain of the hosting service's API, if different than `domain` (for example `api.github.com`).
     * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-remote-api-domain
     */
    api_domain?: string | EnvironmentVariable;
    /**
     * Domain of the hosting service, for self-hosted instances.
     * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-remote-domain
     */
    domain?: string | EnvironmentVariable;
    /**
     * Ignore the token when pushing changes to the remote, for example when SSH keys are set up.
     * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-remote-ignore-token-for-push
     *
     * @default false
     */
    ignore_token_for_push?: boolean;
    /**
     * Allow `http://` URLs for `url`, `domain` and `api_domain`.
     * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-remote-insecure
     *
     * @default false
     */
    insecure?: boolean;
    /**
     * Name of the Git remote to push to.
     * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-remote-name
     *
     * @default "origin"
     */
    name?: string;
    /**
     * Token for the hosting service. Use `{ env = "..." }` rather than a plaintext token. Defaults to `GH_TOKEN`, `GITLAB_TOKEN`, `GITEA_TOKEN` or `BITBUCKET_TOKEN` depending on `type`.
     * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-remote-token
     */
    token?: string | EnvironmentVariable;
    /**
     * Hosting service of the remote repository.
     * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-remote-type
     *
     * @default "github"
     */
    type?: 'bitbucket' | 'gitea' | 'github' | 'gitlab';
    /**
     * Remote location for `git push`, overriding the URL derived from the Git remote `name`.
     * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-remote-url
     */
    url?: string | EnvironmentVariable;
  };
  /**
   * Path to the Git repository.
   * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-repo-dir
   *
   * @default "."
   */
  repo_dir?: string;
  /**
   * Add a `Signed-off-by` trailer to release commits.
   * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-signoff-commit
   *
   * @default false
   */
  signoff_commit?: boolean;
  /**
   * Template for Git tag names, also used to parse existing tags into versions. Must include `{version}`.
   * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-tag-format
   *
   * @default "v{version}"
   */
  tag_format?: string;
  /**
   * TOML values to update with the new version, as `file:dotted.key` with an optional `:nf` (number format) or `:tf` (tag format) suffix.
   * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-version-toml
   */
  version_toml?: string[];
  /**
   * Variables to update with the new version, as `file:variable` with an optional `:nf` (number format) or `:tf` (tag format) suffix. A variable of `*` replaces the whole file.
   * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-version-variables
   */
  version_variables?: string[];
}
/**
 * Release settings for the branches matched by `match`.
 * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-branches
 */
export interface BranchGroup {
  /**
   * Regular expression matching the branch names of this group. `*` matches every branch.
   *
   * @default "(main|master)"
   */
  match?: string;
  /**
   * Token used in prerelease versions made from these branches
   *
   * @default "rc"
   */
  prerelease_token?: string;
  /**
   * Whether releases from these branches are prereleases
   *
   * @default false
   */
  prerelease?: boolean;
}
/**
 * Read the value from an environment variable.
 * https://python-semantic-release.readthedocs.io/en/latest/configuration/configuration.html#config-environment-variables
 */
export interface EnvironmentVariable {
  /**
   * Environment variable to read the value from
   */
  env: string;
  /**
   * Fallback environment variable, read when `env` is not set
   */
  default_env?: string;
  /**
   * Value to use when the environment variable is not set. If omitted, the environment variable is required.
   */
  default?: string;
}
