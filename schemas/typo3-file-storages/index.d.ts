/* eslint-disable */

/**
 * File storages in config/system/file-storages.yaml.
 */
export type TYPO3FileStorages = {
  imports?: TYPO3YAMLImports;
  /**
   * File storages, keyed by numeric ID.
   */
  storages?: {
    [k: string]: Storage | undefined;
  };
} | null;
/**
 * Other YAML files to include.
 */
export type TYPO3YAMLImports = {
  /**
   * Absolute, relative or "EXT:" path of the file.
   */
  resource: string;
  /**
   * Treats resource as a pattern like "*.yaml".
   *
   * @default false
   */
  glob?: boolean;
}[];
/**
 * Boolean, 0/1, text like "off" or a placeholder.
 */
export type BooleanLike =
  boolean | 0 | 1 | '0' | '1' | 'true' | 'false' | 'on' | 'off' | 'yes' | 'no' | '' | (Placeholder & {});
/**
 * Placeholder like %env(MY_VARIABLE)%.
 */
export type Placeholder = string;

/**
 * This interface was referenced by `TYPO3FileStorages`'s JSON-Schema definition
 * via the `patternProperty` "^[1-9][0-9]*$".
 */
export interface Storage {
  /**
   * Name in the backend.
   */
  name?: string;
  /**
   * Driver of the storage.
   *
   * @default "Local"
   */
  driver?: 'Local' | (string & {});
  /**
   * Marks the default storage.
   *
   * @default false
   */
  default?: BooleanLike;
  /**
   * Shows the storage in the file browser.
   *
   * @default true
   */
  browsable?: BooleanLike;
  /**
   * Files are publicly accessible through a URL.
   *
   * @default true
   */
  public?: BooleanLike;
  /**
   * Allows changing files.
   *
   * @default true
   */
  writable?: BooleanLike;
  /**
   * Makes the storage available.
   *
   * @default true
   */
  online?: BooleanLike;
  /**
   * Extracts file metadata automatically.
   *
   * @default true
   */
  autoExtractMetadata?: BooleanLike;
  /**
   * Folder for processed files like resized images.
   */
  processingFolder?: string;
  /**
   * Allowed file extensions.
   */
  allowedFileExtensions?: string[] | string;
  /**
   * Options of the driver.
   */
  configuration?: {
    [k: string]: unknown | undefined;
  };
}
