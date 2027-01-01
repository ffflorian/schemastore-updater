/* eslint-disable */

export type PluginName = string;
export type DefaultPermission = 'op' | 'not op' | boolean;

export interface JSONSchemaForBukkitPluginYAML {
  /**
   * The unique name of plugin.
   */
  name: PluginName;
  /**
   * The plugin's initial class file.
   */
  main: string;
  /**
   * A plugin revision identifier.
   */
  version: string | number;
  /**
   * Human readable plugin summary.
   */
  description?: string;
  /**
   * The plugin author.
   */
  author?: string;
  /**
   * The plugin contributors.
   */
  authors?: string[];
  /**
   * The URL to the plugin's site
   */
  website?: string;
  /**
   * The token to prefix plugin log entries.
   */
  prefix?: string;
  /**
   * Set to true if this plugin uses a database.
   *
   * @default false
   */
  database?: boolean;
  /**
   * The phase of server-startup this plugin will load during.
   *
   * @default "POSTWORLD"
   */
  load?: 'STARTUP' | 'POSTWORLD';
  /**
   * Plugin aliases that other plugins can use in their dependency declarations.
   * https://hub.spigotmc.org/javadocs/spigot/org/bukkit/plugin/PluginDescriptionFile.html#getProvides()
   */
  provides?: PluginName[];
  /**
   * Other required plugins.
   */
  depend?: PluginName[];
  /**
   * Other plugins that add functionality.
   */
  softdepend?: PluginName[];
  /**
   * A list of plugins should be loaded after this plugin.
   */
  loadbefore?: PluginName[];
  /**
   * The commands the plugin will register
   */
  commands?: {
    [k: string]: Command | undefined;
  };
  /**
   * The permissions the plugin will register
   */
  permissions?: {
    [k: string]: Permission | undefined;
  };
  /**
   * Gives the default default state of permissions registered for the plugin.
   *
   * @default "op"
   */
  'default-permission'?: DefaultPermission;
  /**
   * The concepts that the plugin acknowledges.
   */
  awareness?: string[];
  /**
   * Gives the API version which this plugin is designed to support.
   */
  'api-version'?: string | number;
  /**
   * A list of libraries the server should download and supply to the plugin when loading it.
   *
   * Items: A single server provided library. This library can be used during runtime without being shaded into the plugin jar.
   */
  libraries?: string[];
  [k: string]: unknown | undefined;
}
/**
 * Optional command attributes.
 */
export interface Command {
  /**
   * A user-friendly description for a command.
   */
  description?: string;
  /**
   * Alternate command names a user may use instead.
   */
  aliases?: string | unknown[];
  /**
   * The permission required to use the command.
   */
  permission?: string;
  /**
   * A no-permission message.
   */
  'permission-message'?: string;
  /**
   * A short description of how to use this command.
   */
  usage?: string;
  [k: string]: unknown | undefined;
}
/**
 * Optional permission attributes.
 */
export interface Permission {
  /**
   * A short description of what this permission allows.
   */
  description?: string;
  /**
   * The default state for the permission.
   *
   * @default "op"
   */
  default?: DefaultPermission;
  /**
   * Allows other permissions to be set as a relation to the parent permission.
   */
  children?:
    | string[]
    | {
        [k: string]: boolean | Permission | undefined;
      };
  [k: string]: unknown | undefined;
}
