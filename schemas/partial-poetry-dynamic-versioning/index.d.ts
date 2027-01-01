/* eslint-disable */

/**
 * Globs for any files that need substitutions. To disable substitution, set this to an empty list.
 * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
 */
export type SubstitutionFiles = string[];
/**
 * Regular expressions for the text to replace. Each regular expression must have two capture groups, which are any text to preserve before and after the replaced text.
 * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
 */
export type SubstitutionPatterns = (
  | string
  | {
      /**
       * Regular expression
       */
      value: string;
      /**
       * How the version is inserted. `str` serializes the version as-is; `tuple` serializes `0.1.2.dev0+a.b` as `0, 1, 2, "dev0", "a.b"`.
       *
       * @default "str"
       */
      mode?: 'str' | 'tuple';
    }
)[];

/**
 * poetry-dynamic-versioning settings in pyproject.toml.
 * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
 */
export interface PoetryDynamicVersioning {
  /**
   * Since the plugin has to be installed globally, this setting is an opt-in per project.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   *
   * @default false
   */
  enable?: boolean;
  /**
   * Version control system to check for a version.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   *
   * @default "any"
   */
  vcs?: 'any' | 'git' | 'mercurial' | 'darcs' | 'bazaar' | 'subversion' | 'fossil' | 'pijul';
  /**
   * If true, include the commit hash in the version, and also include a dirty flag if `dirty` is true. If unset, metadata will only be included if you are on a commit without a version tag. This is ignored when `format` or `format-jinja` is used.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   */
  metadata?: boolean;
  /**
   * If true, include any tagged metadata discovered as the first part of the metadata segment. Has no effect when `metadata` is set to false. This is ignored when `format` or `format-jinja` is used.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   *
   * @default false
   */
  'tagged-metadata'?: boolean;
  /**
   * If true, include a dirty flag in the metadata, indicating whether there are any uncommitted changes. Has no effect when `metadata` is set to false. This is ignored when `format` or `format-jinja` is used.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   *
   * @default false
   */
  dirty?: boolean;
  /**
   * Regular expression used to find a tag representing a version, with a capture group named `base`. Without a `base` group, this is the name of a Dunamai preset such as `default` or `default-unprefixed`. When unset, Dunamai's default pattern is used.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   */
  pattern?: string;
  /**
   * Inserted after the pattern's start anchor (`^`). For example, to match tags like `some-package-v1.2.3`, keep the default pattern and set the prefix to `some-package-`.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   */
  'pattern-prefix'?: string;
  /**
   * Custom output format for the version, with substitutions such as `{base}`, `{stage}`, `{revision}`, `{distance}` and `{commit}`.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   */
  format?: string;
  /**
   * Custom output format for the version, using a Jinja template. When this is set, `format` is ignored.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   */
  'format-jinja'?: string;
  /**
   * Additional modules or items to import and make available to the `format-jinja` template.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   *
   * @default []
   */
  'format-jinja-imports'?: {
    /**
     * Module to import
     */
    module: string;
    /**
     * Item to import from the module
     */
    item?: string;
  }[];
  /**
   * Preconfigured output format. If both `style` and `format` are set, the format is validated against the style's rules.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   */
  style?: 'pep440' | 'semver' | 'pvp';
  /**
   * If true, only check the latest tag for a version, rather than looking through all the tags until a suitable one is found to match the `pattern`.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   *
   * @default false
   */
  'latest-tag'?: boolean;
  /**
   * If true, select the numerically highest version, even if it is not the chronologically latest tag.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   *
   * @default false
   */
  'highest-tag'?: boolean;
  /**
   * If enabled, increment the last part of the version `base` by 1, unless the `stage` is set, in which case increment the `revision` by 1 or set it to 2 if there was no `revision`. Does nothing when on a commit with a version tag.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   *
   * @default false
   */
  bump?:
    | boolean
    | {
        /**
         * If true, enable bumping.
         *
         * @default false
         */
        enable?: boolean;
        /**
         * Position to increment in the base, following Python indexing rules: positive numbers count up from 0 on the left, negative numbers count down from -1 on the right.
         *
         * @default -1
         */
        index?: number;
      };
  /**
   * Location of tags relative to the root. Only used for Subversion.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   *
   * @default "tags"
   */
  'tag-dir'?: string;
  /**
   * Branch on which to find tags, if different than the current branch. Only used for Git.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   */
  'tag-branch'?: string;
  /**
   * If true, get the full commit hash instead of the short form. Only used for Git and Mercurial.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   *
   * @default false
   */
  'full-commit'?: boolean;
  /**
   * Use this many characters from the start of the full commit hash.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   */
  'commit-length'?: number;
  /**
   * Prefix added to the commit ID when serializing, for example `g` for Git commits.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   */
  'commit-prefix'?: string;
  /**
   * If true, fail instead of falling back to 0.0.0 when there are no tags.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   *
   * @default false
   */
  strict?: boolean;
  /**
   * If true, automatically try to fix shallow repositories. Currently only supports Git, by running `git fetch --unshallow`.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   *
   * @default false
   */
  'fix-shallow-repository'?: boolean;
  /**
   * If true, ignore untracked files when determining whether the repository is dirty.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   *
   * @default false
   */
  'ignore-untracked'?: boolean;
  /**
   * When escaping, replace invalid characters with this substitution. By default, invalid characters are removed.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   */
  'escape-with'?: string;
  /**
   * Insert the dynamic version into additional files other than just pyproject.toml. These changes are reverted when the plugin deactivates.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   */
  substitution?: {
    files?: SubstitutionFiles;
    patterns?: SubstitutionPatterns;
    /**
     * Additional folders to check for substitutions.
     * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
     *
     * @default []
     */
    folders?: {
      /**
       * Path to the folder
       */
      path: string;
      files?: SubstitutionFiles;
      patterns?: SubstitutionPatterns;
    }[];
  };
  /**
   * Behavior for individual files. Each key is a path to a specific file (no globs) relative to the project root.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   *
   * @default {}
   */
  files?: {
    [k: string]:
      | {
          /**
           * If true, do not revert any substitutions applied to this file.
           */
          'persistent-substitution'?: boolean;
          /**
           * File content to set before the substitution phase. The file is created or overwritten as necessary. Common leading whitespace is stripped from each line.
           */
          'initial-content'?: string;
          /**
           * Same as `initial-content`, but using Jinja formatting. If both options are set, this one takes priority.
           */
          'initial-content-jinja'?: string;
        }
      | undefined;
  };
  /**
   * Read the version from a file instead of the VCS.
   * https://github.com/mtkennerly/poetry-dynamic-versioning#configuration
   */
  'from-file'?: {
    /**
     * File to read the version from, relative to the location of pyproject.toml. By default, the entire content of the file is read, without leading and trailing whitespace.
     */
    source?: string;
    /**
     * Regular expression used to extract the version from the file. The first capture group must contain the version.
     */
    pattern?: string;
  };
}
