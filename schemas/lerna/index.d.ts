/* eslint-disable */

/**
 * Lerna is a tool used in JavaScript monorepo projects. The lerna.json file is
 * used to configure lerna to to best fit your project.
 */
export interface AJSONSchemaForLernaJsonFiles {
  /**
   * The JSON schema version used to validate this configuration file.
   */
  $schema?: string;
  /**
   * A shareable configuration preset that will be used as the base for this configuration.
   */
  extends?: string;
  /**
   * Use the task runner implementation powered by Nx.
   *
   * @default true
   */
  useNx?: boolean;
  /**
   * What level of logs to report.
   */
  loglevel?: string;
  /**
   * How many processes to use when Lerna parallelizes tasks.
   */
  concurrency?: number;
  /**
   * The current version of the repository (or independent).
   */
  version?: string;
  /**
   * Specify which client to run commands with (change to "yarn" to run commands with yarn. Defaults to "npm".
   */
  npmClient?: string;
  /**
   * Array of strings that will be passed as arguments to the npmClient.
   */
  npmClientArgs?: string[];
  /**
   * Enable workspaces integration when using Yarn.
   */
  useWorkspaces?: boolean;
  /**
   * Array of globs to use a workspace locations.
   */
  workspaces?: string[];
  /**
   * Array of globs to use a package locations.
   */
  packages?: string[];
  /**
   * Array of globs of files to ignore when detecting changed packages.
   */
  ignoreChanges?: string[];
  /**
   * Options for the CLI commands.
   */
  command?: {
    /**
     * Options for the publish command.
     */
    publish?: {
      /**
       * An array of globs that won't be included in "lerna changed/publish". Use this to prevent publishing of a new version unnecessarily for changes, such as fixing a README.md typo.
       */
      ignoreChanges?: string | string[];
      /**
       * A custom commit message when performing version updates for publication. See https://github.com/lerna/lerna/tree/master/commands/version#--message-msg for more information.
       */
      message?: string;
      /**
       * Use conventional-changelog to determine version bump and generate CHANGELOG.
       */
      conventionalCommits?: boolean;
      /**
       * Subdirectory to publish.
       */
      contents?: string;
      /**
       * Publish packages with the specified npm dist-tag.
       */
      distTag?: string;
      /**
       * Specify cross-dependency version numbers exactly rather than with a caret.
       */
      exact?: boolean;
      /**
       * Force publish specified packages (or all packages when true), skipping changed detection.
       */
      forcePublish?: boolean | string | string[];
      /**
       * Use the specified registry for all npm client operations.
       */
      registry?: string;
      /**
       * Verify package read-write access for current npm user.
       */
      verifyAccess?: boolean;
      /**
       * Skip all confirmation prompts.
       */
      yes?: boolean;
      [k: string]: unknown | undefined;
    };
    /**
     * Options for the bootstrap command.
     */
    bootstrap?: {
      /**
       * An array of globs that won't be bootstrapped when running "lerna bootstrap" command.
       */
      ignore?: string | string[];
      /**
       * Array of strings that will be passed as arguments directly to "npm install" during the "lerna bootstrap" command.
       */
      npmClientArgs?: string[];
      [k: string]: unknown | undefined;
    };
    /**
     * Options for the init command.
     */
    init?: {
      /**
       * Use lerna 1.x behavior of "exact" comparison. It will enforce the exact match for all subsequent executions.
       */
      exact?: boolean;
      [k: string]: unknown | undefined;
    };
    /**
     * Options for the run command.
     */
    run?: {
      /**
       * Which npm client should be used when running package scripts.
       */
      npmClient?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * Options for the version command.
     */
    version?: {
      /**
       * A whitelist of globs that match git branches where "lerna version" is enabled.
       */
      allowBranch?: string | string[];
      /**
       * A custom commit message when performing version updates for publication. See https://github.com/lerna/lerna/tree/master/commands/version#--message-msg for more information.
       */
      message?: string;
      /**
       * Use conventional-changelog to determine version bump and generate CHANGELOG.
       */
      conventionalCommits?: boolean;
      /**
       * Version currently prereleased packages to a non-prerelease version.
       */
      conventionalGraduate?: boolean | string | string[];
      /**
       * Create an official GitHub or GitLab release for every version.
       */
      createRelease?: 'github' | 'gitlab' | (string & {});
      /**
       * Specify cross-dependency version numbers exactly rather than with a caret.
       */
      exact?: boolean;
      /**
       * Force version bump for specified packages (or all packages when true).
       */
      forcePublish?: boolean | string | string[];
      /**
       * Push git changes to the specified remote.
       */
      gitRemote?: string;
      /**
       * Do not version private packages.
       */
      noPrivate?: boolean;
      /**
       * Push tagged commit to git remote.
       */
      push?: boolean;
      /**
       * Pass --gpg-sign to git commit.
       */
      signGitCommit?: boolean;
      /**
       * Pass --sign to git tag.
       */
      signGitTag?: boolean;
      /**
       * Skip all confirmation prompts.
       */
      yes?: boolean;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
