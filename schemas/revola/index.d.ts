/* eslint-disable */

/**
 * Configuration file for Revola
 */
export interface RevolaConfiguration {
  /**
   * Path to the JSON schema for IDE autocompletion.
   *
   * @default "https://cdn.jsdelivr.net/npm/revola@0.1.0/schema.json"
   */
  $schema?: string;
  /**
   * Controls the verbosity of Revola logging output.
   *
   * @default "info"
   */
  logLevel?: 'trace' | 'debug' | 'info' | 'success' | 'warn' | 'error' | 'fatal' | 'silent';
  /**
   * Preset configuration allowing a single value or a unique array values.
   *
   * @default "node"
   */
  preset?: 'node' | 'deno' | 'git' | ('node' | 'deno')[];
  /**
   * Configuration for versioning behavior.
   *
   * @default {"strategy":"semver","defaultBump":"patch"}
   */
  version?: {
    /**
     * Determines how the next version is calculated.
     *
     * @default "semver"
     */
    strategy?: 'semver';
    /**
     * The default level to bump the version when using the "semver" strategy.
     *
     * @default "patch"
     */
    defaultBump?: string;
  };
  /**
   * Configuration for Git-related settings in Revola.
   */
  git?: {
    /**
     * If true, Revola will check for a clean working directory before performing versioning operations.
     *
     * @default true
     */
    cleanWorkingDirectory?: boolean;
    /**
     * If true, Revola will check for an upstream branch and push to it by default when pushing new versions.
     *
     * @default true
     */
    upstream?: boolean;
    /**
     * Overrides Git author identity ONLY for release commits (does not modify global Git config).
     *
     * @default {"name":"github-actions[bot]","email":"41898282+github-actions[bot]@users.noreply.github.com"}
     */
    author?: {
      /**
       * Name to use for release commits.
       *
       * @default "github-actions[bot]"
       */
      name?: string;
      /**
       * Email to use for release commits.
       *
       * @default "41898282+github-actions[bot]@users.noreply.github.com"
       */
      email?: string;
    };
    /**
     * The branch on which to perform versioning operations.
     *
     * @default "main"
     */
    targetBranch?: string;
    /**
     * If true, Revola will stage all changes before committing the new version.
     *
     * @default true
     */
    add?: boolean;
    /**
     * If true, Revola will commit the new version.
     *
     * @default true
     */
    commit?: boolean;
    /**
     * @default "Release {{REVOLA_VERSION}}"
     */
    commitMessage?: string;
    /**
     * If true, Revola will push the new version to the remote repository.
     *
     * @default true
     */
    push?: boolean;
    /**
     * If true, Revola will create a Git tag for the new version (e.g: v1.2.3).
     *
     * @default true
     */
    tag?: boolean;
    /**
     * Template for Git tag names.
     *
     * @default "v{{REVOLA_VERSION}}"
     */
    tagFormat?: string;
    /**
     * The annotation to use for Git tags created by Revola.
     *
     * @default "Release {{REVOLA_VERSION}}"
     */
    tagAnnotation?: string;
    /**
     * If true, Revola will create a Git tag for major version releases (e.g: v1.2.3 -> v1).
     *
     * @default false
     */
    tagMajor?: boolean;
    /**
     * If true, Revola will create a Git tag for minor version releases (e.g: v1.2.3 -> v1.2).
     *
     * @default false
     */
    tagMinor?: boolean;
  };
  /**
   * npm publish configuration
   */
  npm?: {
    /**
     * Whether to publish to npm.
     *
     * @default true
     */
    publish?: boolean;
    /**
     * The npm registry URL to publish to.
     *
     * @default "https://registry.npmjs.org/"
     */
    registry?: string;
    /**
     * Environment variable name that holds the registry auth token.
     *
     * @default "NPM_TOKEN"
     */
    tokenRef?: string;
    /**
     * The package manager used to invoke the npm publish command.
     *
     * @default "npm"
     */
    packageManager?: 'npm' | 'pnpm' | 'yarn' | 'bun';
    /**
     * The dist-tag to publish under (e.g. latest, next, beta).
     *
     * @default "latest"
     */
    tag?: string;
    /**
     * Package access level on npm.
     *
     * @default "public"
     */
    access?: 'public' | 'restricted';
    /**
     * Whether to publish with npm provenance (requires CI environment).
     *
     * @default false
     */
    provenance?: boolean;
  };
  /**
   * jsr publish configuration
   *
   * @default {"publish":false,"tokenRef":"JSR_TOKEN","packageManager":"npx"}
   */
  jsr?: {
    /**
     * Whether to publish to JSR.
     *
     * @default false
     */
    publish?: boolean;
    /**
     * Additional arguments to pass to the JSR publish command.
     */
    publishArgs?: ('--allow-dirty' | '--allow-slow-types' | '--no-provenance')[];
    /**
     * Environment variable name that holds the registry auth token (e.g. "JSR_TOKEN").
     *
     * @default "JSR_TOKEN"
     */
    tokenRef?: string;
    /**
     * The package manager used to invoke the JSR publish command.
     *
     * @default "npx"
     */
    packageManager?: 'deno' | 'npx';
  };
  /**
   * Changelog configuration
   */
  changelog?: {
    /**
     * Whether to generate/update the changelog.
     *
     * @default true
     */
    enabled?: boolean;
    /**
     * Path to the changelog file.
     *
     * @default "CHANGELOG.md"
     */
    file?: string;
    /**
     * Template for release title.
     *
     * @default "{{REVOLA_VERSION}} ({{REVOLA_DATE}})"
     */
    title?: string;
    /**
     * List of commit types to include in the changelog. If empty or not provided, all commit types are included. The order matters and determines how sections are organized in the final changelog.
     *
     * @default ["BREAKING CHANGE","feat","fix","perf","refactor","docs","deps","ci","chore"]
     */
    includeTypes?: (
      | 'feat'
      | 'fix'
      | 'docs'
      | 'style'
      | 'refactor'
      | 'perf'
      | 'test'
      | 'build'
      | 'ci'
      | 'chore'
      | 'revert'
      | 'deps'
      | 'config'
      | 'security'
      | 'types'
      | 'lint'
      | 'format'
      | 'release'
      | 'meta'
      | 'infra'
      | 'hotfix'
      | 'version'
      | 'workflow'
      | 'package'
      | 'workspace'
      | 'api'
      | 'BREAKING CHANGE'
      | 'db'
      | 'data'
      | 'ui'
      | 'ux'
      | 'accessibility'
      | 'backend'
      | 'frontend'
      | 'logging'
      | 'monitoring'
      | 'stability'
      | 'optimization'
      | 'dx'
      | 'tooling'
      | 'scripts'
      | 'cleanup'
      | 'migration'
      | 'rollback'
    )[];
  };
  /**
   * Shell commands to run at various lifecycle stages. Each key is a lifecycle hook name and the value is the command(s) to run.
   */
  hooks?: {
    [k: string]: string | [string, ...string[]] | undefined;
  };
  /**
   * Defines plugins where each key is a plugin name and the value is its configuration object.
   */
  plugins?: {
    [k: string]:
      | {
          [k: string]: unknown | undefined;
        }
      | undefined;
  };
}
