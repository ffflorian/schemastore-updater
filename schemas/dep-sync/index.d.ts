/* eslint-disable */

/**
 * A relative forward-slash path inside the workspace, such as packages/shared or libraries/vendor. Absolute paths, .. segments, .git segments, backslashes, and symlink checkout locations are not supported.
 */
export type RelativePath = string;

/**
 * Configures repository discovery, native Pub workspaces, package exclusions, and changelog generation. Save as .dep-sync/manifest.yaml at the shared workspace root.
 */
export interface DepSyncWorkspaceManifest {
  /**
   * Workspace settings. All paths are relative to the folder containing .dep-sync, not to the manifest file. Omit fields to use their defaults.
   *
   * @default {}
   */
  workspace?: {
    /**
     * Folders searched recursively for existing Git repositories. Repositories are matched by their origin URLs, not directory names. The default_clone_root is always searched too. Defaults to [apps, packages].
     *
     * @default ["apps","packages"]
     */
    search_roots?: RelativePath[];
    /**
     * Parent folder for missing dependency clones, relative to the workspace root. New clones use the Git repository basename. This folder is also searched for existing clones. Defaults to packages.
     *
     * @default "packages"
     */
    default_clone_root?: RelativePath;
    /**
     * When true, pull prepares a root Pub workspace for the selected app, managed Git packages, local path dependencies, and explicit nested workspace members. Requires each member's Dart SDK lower bound to be at least 3.6.0. Creates resolution overrides when needed, preserves compatible user configuration, and rejects conflicts without rewriting SDK constraints. Pull resolves dependencies after preparation unless --skip-pub-get is supplied; Melos is not required. Defaults to false; disabling it leaves existing generated files in place.
     *
     * @default false
     */
    use_resolution_workspace?: boolean;
  };
  /**
   * Exact Dart dependency names excluded from cloning, checkout, and ref pinning. These are package names, not folder names, URLs, or globs. Pub still resolves them normally. A repository cannot contain both managed and ignored Git declarations. Defaults to an empty list.
   *
   * Items: Exact dependency name from the consuming app's pubspec.yaml.
   *
   * @default []
   */
  ignore_packages?: string[];
  /**
   * Names and package groups used by dep-sync generate changelogs. Omitted packages use their pubspec names.
   */
  changelogs?: {
    /**
     * Maps exact pubspec package names or group keys to human-readable changelog section titles. Group-key mappings override group names.
     */
    'repo-names'?: {
      [k: string]: string | undefined;
    };
    /**
     * Combines listed package changes into one section, deduplicating shared repository commits. Each package may belong to only one group.
     */
    groups?: {
      /**
       * Unique group key, optionally mapped to another title in repo-names.
       */
      key: string;
      /**
       * Default human-readable section title for this package group.
       */
      name: string;
      /**
       * Exact package names declared in the standalone pubspec, combined into this section.
       */
      includes: [string, ...string[]];
    }[];
    /**
     * Omit changelog entries by commit type or changed file path. These filters apply to both standalone and package sections.
     */
    ignore?: {
      /**
       * Omit commits whose Conventional Commit type matches one of these case-insensitive patterns. test matches test: and test(scope):; chore* matches chore and chore-prefixed types. * matches zero or more characters. Unprefixed commits remain included. Applies to standalone and package logs.
       *
       * @default []
       */
      commits?: string[];
      /**
       * Exclude changed files using case-sensitive Git glob patterns relative to each package (or standalone) root. A commit appears only if it changes a non-ignored file in that package. * matches within a path component; ** matches nested directories. Defaults to no exclusions.
       *
       * @default []
       */
      files?: RelativePath[];
    };
    /**
     * Maps lowercase commit types to section titles. Merged with feat: Features, refactor: Refactor, fix: Bug Fixed. Types sharing a title share a section. Matching is case-insensitive and accepts scopes, !, and whitespace before the colon. Unknown types remain under Other Changes.
     */
    prefixes?: {
      [k: string]: string | undefined;
    };
    /**
     * Display exact Git tag arguments as release headings. Commit hashes and other revisions retain short hash headings. These options do not change Git ref resolution.
     */
    tags?: {
      /**
       * Ordered leading tag prefixes to remove from display. First matching pattern wins. * matches within one slash-separated component; patterns must end in /. ** is unsupported. Nonmatching tags retain their full names.
       *
       * @default []
       */
      'trim-prefix'?: string[];
    };
  };
}
