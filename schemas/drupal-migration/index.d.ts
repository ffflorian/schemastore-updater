/* eslint-disable */

export interface JSONSchemaForDrupalMigrationFiles {
  /**
   * The migration ID (machine name)
   */
  id?: string;
  /**
   * The human-readable label for the migration
   */
  label?: string;
  /**
   * Whether the migration is auditable
   */
  audit?: boolean;
  /**
   * List of tags, used by the plugin manager for filtering
   */
  migration_tags?: string[];
  /**
   * Deriver class
   */
  deriver?: string;
  source?: TheSourcePluginConfiguration;
  process?: TheConfigurationDescribingTheProcessPlugins;
  destination?: TheDestinationPluginConfiguration;
  migration_dependencies?: MigrationsToRunBeforeThisMigration;
  dependencies?: TheMigrationSDependencies;
  /**
   * List of plugin providers
   */
  provider?: string[];
  /**
   * Class for migration implementation
   */
  class?: string | null;
  [k: string]: unknown | undefined;
}
export interface TheSourcePluginConfiguration {
  /**
   * Source plugin ID
   */
  plugin: string;
  [k: string]: unknown | undefined;
}
export interface TheConfigurationDescribingTheProcessPlugins {
  [k: string]: unknown | undefined;
}
export interface TheDestinationPluginConfiguration {
  /**
   * Destination plugin ID
   */
  plugin: string | null;
  [k: string]: unknown | undefined;
}
export interface MigrationsToRunBeforeThisMigration {
  /**
   * List of migration IDs that must be run before this migration
   */
  required?: string[];
  /**
   * List of migration IDs that, if they exist, must be run before
   */
  optional?: string[];
  [k: string]: unknown | undefined;
}
export interface TheMigrationSDependencies {
  config?: string[];
  module?: string[];
  theme?: string[];
  content?: string[];
  enforced?: {
    config?: string[];
    module?: string[];
    theme?: string[];
    content?: string[];
  };
}
