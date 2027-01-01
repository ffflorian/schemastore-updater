/* eslint-disable */

/**
 * The plugin module name, path, or inline plugin object.
 */
export type PluginSource =
  | string
  | {
      [k: string]: unknown | undefined;
    };

export interface SemanticReleaseSchema {
  $schema?: string;
  /**
   * List of modules or file paths containing a shareable configuration. If multiple shareable configurations are set, they will be imported in the order defined with each configuration option taking precedence over the options defined in a previous shareable configuration
   */
  extends?: string | string[];
  /**
   * The branches on which releases should happen.
   */
  branches?: string | BranchObject | (string | BranchObject)[];
  /**
   * The git repository URL
   */
  repositoryUrl?: string;
  /**
   * The Git tag format used by semantic-release to identify releases. The tag name is generated with Lodash template and will be compiled with the version variable.
   *
   * @default "v${version}"
   */
  tagFormat?: string;
  /**
   * Define the list of plugins to use. Plugins will run in series, in the order defined
   */
  plugins?: (
    | string
    | [PluginSource]
    | [
        PluginSource,
        {
          [k: string]: unknown | undefined;
        } | null
      ]
    | {
        path: string;
        [k: string]: unknown | undefined;
      }
  )[];
  /**
   * The objective of the dry-run mode is to get a preview of the pending release. Dry-run mode skips the following steps: prepare, publish, success and fail. In addition to this it prints the next version and release notes to the console
   */
  dryRun?: boolean;
  /**
   * Set to false to skip Continuous Integration environment verifications. This allows for making releases from a local machine
   *
   * @default true
   */
  ci?: boolean;
  /**
   * Skip Continuous Integration environment verifications (equivalent to setting ci to false)
   */
  noCi?: boolean;
  /**
   * Output debugging information
   */
  debug?: boolean;
  /**
   * conventional-changelog preset used by commit-analyzer and release-notes-generator plugins
   */
  preset?: string;
  /**
   * Configuration object passed to presets such as conventionalcommits
   */
  presetConfig?: {
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface BranchObject {
  name: string;
  channel?: string | false;
  range?: string;
  prerelease?: boolean | string;
}
