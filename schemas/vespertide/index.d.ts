/* eslint-disable */

/**
 * Supported naming cases.
 */
export type NameCase = 'snake' | 'camel' | 'pascal';
/**
 * Supported file formats for generated artifacts.
 */
export type FileFormat = 'json' | 'yaml' | 'yml';

/**
 * Top-level vespertide configuration.
 */
export interface VespertideConfig {
  columnNamingCase: NameCase;
  /**
   * @default "%04v_%m"
   */
  migrationFilenamePattern?: string;
  /**
   * @default "json"
   */
  migrationFormat?: FileFormat;
  migrationsDir: string;
  /**
   * Output directory for generated ORM models.
   *
   * @default "src/models"
   */
  modelExportDir?: string;
  /**
   * @default "json"
   */
  modelFormat?: FileFormat;
  modelsDir: string;
  /**
   * SeaORM-specific export configuration.
   *
   * @default {"extraEnumDerives":["vespera::Schema"],"extraModelDerives":[]}
   */
  seaorm?: SeaOrmConfig;
  tableNamingCase: NameCase;
  [k: string]: unknown | undefined;
}
/**
 * SeaORM-specific export configuration.
 */
export interface SeaOrmConfig {
  /**
   * Additional derive macros to add to generated enum types.
   * Default: `["vespera::Schema"]`
   *
   * @default ["vespera::Schema"]
   */
  extraEnumDerives?: string[];
  /**
   * Additional derive macros to add to generated entity model types.
   *
   * @default []
   */
  extraModelDerives?: string[];
  [k: string]: unknown | undefined;
}
