/* eslint-disable */

/**
 * Where the plugin is: a path in this repository (relative to metadata.pluginRoot), or another repository
 */
export type PluginSource =
  | string
  | GithubSource
  | UrlSource
  | GitSubdirSource
  /**
   * Another kind of source, which Tikner does not install
   */
  | {
      source: string;
      [k: string]: unknown | undefined;
    };
/**
 * A plugin in another GitHub repository
 */
export type GithubSource = Pinning & {
  source: 'github';
  /**
   * The repository, as owner/repo
   */
  repo: string;
  /**
   * The plugin's directory in the repository (default: its root)
   */
  path?: string;
  [k: string]: unknown | undefined;
};
/**
 * A plugin in a git repository given by its URL
 */
export type UrlSource = Pinning & {
  source: 'url';
  /**
   * The repository's URL
   */
  url: string;
  [k: string]: unknown | undefined;
};
/**
 * A plugin in a directory of a git repository
 */
export type GitSubdirSource = Pinning & {
  source: 'git-subdir';
  /**
   * The repository's URL
   */
  url: string;
  /**
   * The plugin's directory in the repository
   */
  path: string;
  [k: string]: unknown | undefined;
};
/**
 * A path relative to the plugin's directory, or a list of them
 */
export type PathOrPaths = string | string[];

/**
 * Marketplace manifest (.tikner-plugin/marketplace.json) listing Tikner Code plugins, installed with `tikner plugin install <owner>/<repo> <plugin>`
 */
export interface TiknerCodePluginMarketplace {
  /**
   * JSON Schema reference for editor autocomplete and validation
   */
  $schema?: string;
  /**
   * The marketplace's name
   */
  name: string;
  /**
   * The marketplace's version
   */
  version?: string;
  /**
   * What the marketplace offers
   */
  description?: string;
  /**
   * Who maintains the marketplace
   */
  owner: Person;
  /**
   * The marketplace's details
   */
  metadata?: {
    /**
     * What the marketplace offers
     */
    description?: string;
    /**
     * The marketplace's version
     */
    version?: string;
    /**
     * The directory the plugins' path sources are relative to
     */
    pluginRoot?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * The plugins of the marketplace
   */
  plugins: Plugin[];
  [k: string]: unknown | undefined;
}
export interface Person {
  /**
   * Name of the person or organization
   */
  name: string;
  /**
   * Contact email
   */
  email?: string;
  /**
   * Website
   */
  url?: string;
  [k: string]: unknown | undefined;
}
export interface Plugin {
  /**
   * The plugin's name, given to `tikner plugin install`; its commands are /<name>:<command>
   */
  name: string;
  source: PluginSource;
  /**
   * What the plugin does
   */
  description?: string;
  /**
   * The plugin's version
   */
  version?: string;
  author?: Person;
  /**
   * The plugin's homepage
   */
  homepage?: string;
  /**
   * The plugin's source code
   */
  repository?: string;
  /**
   * SPDX license identifier
   */
  license?: string;
  /**
   * The plugin's category, e.g. development or productivity
   */
  category?: string;
  /**
   * Words to find the plugin
   */
  keywords?: string[];
  /**
   * Tags to find the plugin
   */
  tags?: string[];
  /**
   * false: this entry describes the plugin, which then needs no plugin.json of its own
   *
   * @default true
   */
  strict?: boolean;
  /**
   * Skill directories (each with a SKILL.md), installed in .tikner/skills/
   */
  skills?: PathOrPaths;
  /**
   * Command files (Markdown), sent with /<plugin>:<name>
   */
  commands?: PathOrPaths;
  /**
   * Agent files (Markdown), named <plugin>:<name>
   */
  agents?: PathOrPaths;
  /**
   * MCP servers: a path to a .mcp.json file, or the servers themselves
   */
  mcpServers?:
    | string
    | {
        [k: string]: unknown | undefined;
      };
  /**
   * Hooks. Tikner does not run them: they are left out at install
   */
  hooks?: unknown;
  [k: string]: unknown | undefined;
}
export interface Pinning {
  /**
   * Branch or tag to install from
   */
  ref?: string;
  /**
   * Commit to install from; wins over ref
   */
  sha?: string;
  [k: string]: unknown | undefined;
}
