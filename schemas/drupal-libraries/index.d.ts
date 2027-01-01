/* eslint-disable */

export type OptionsOfAJavaScriptFile = {
  attributes?: OptionalAttributes;
  browsers?: LoadAssetConditionallyBasedOnBrowser;
  cache?: boolean;
  /**
   * Whether the asset is already minified
   */
  minified?: boolean;
  external?: boolean;
  /**
   * The source of the asset
   *
   * "file" by default. Use "external" for an absolute URL
   */
  type?: string;
  /**
   * @default true
   */
  preprocess?: WhetherTheAssetsShouldBeAggregated;
  /**
   * The order relative to other assets
   *
   * DEPRECATED. Deprecated in Drupal 11.5 and removed in Drupal 13. Use "dependencies", "before" or "after" instead
   * https://www.drupal.org/node/3467489
   */
  weight?: number;
} | null;
export type WhetherTheAssetsShouldBeAggregated = boolean | 0 | 1;
export type ListOfCSSFilesToLoad =
  | {
      base?: CssFiles;
      layout?: CssFiles;
      component?: CssFiles;
      theme?: CssFiles;
      state?: CssFiles;
      [k: string]: unknown | undefined;
    }
  | [];
export type MediaType = 'all' | 'screen' | 'print' | 'speech';
export type LibraryNames = string[];

export interface JSONSchemaForDrupalLibrariesFile {
  [k: string]:
    | {
        /**
         * The library version
         */
        version?: string | number;
        /**
         * The library repository URL
         */
        remote?: string;
        license?: {
          /**
           * The human-readable name of the license
           */
          name?: string;
          /**
           * The URL of the license file/information for the version of the library used
           */
          url?: string;
          /**
           * A boolean for whether this library is GPL compatible
           */
          'gpl-compatible'?: boolean;
        };
        /**
         * A boolean for whether the script must be included in the header
         */
        header?: boolean;
        drupalSettings?: SettingsThatNeedsToBeAttachedToDrupalSettingsObjectInJavaScript;
        js?: ListOfJavaScriptFilesToLoad;
        css?: ListOfCSSFilesToLoad;
        dependencies?: LibraryNames;
        fonts?: ListOfFontFiles;
        aggregate_target?: LoadTheAssetsInTheirOwnAggregate;
        before?: LibraryNames;
        after?: LibraryNames;
        /**
         * The deprecation message of the library
         */
        deprecated?: string;
        moved_files?: FilesThatWereMovedToThisLibraryByTheNameOfTheirOldLibrary;
      }
    | undefined;
}
export interface SettingsThatNeedsToBeAttachedToDrupalSettingsObjectInJavaScript {
  [k: string]: unknown | undefined;
}
export interface ListOfJavaScriptFilesToLoad {
  [k: string]: OptionsOfAJavaScriptFile | undefined;
}
export interface OptionalAttributes {
  [k: string]: unknown | undefined;
}
/**
 * DEPRECATED. Only used by Drupal 8 and 9
 */
export interface LoadAssetConditionallyBasedOnBrowser {
  [k: string]: unknown | undefined;
}
export interface CssFiles {
  [k: string]: OptionsOfACSSFile | undefined;
}
export interface OptionsOfACSSFile {
  attributes?: OptionalAttributes;
  browsers?: LoadAssetConditionallyBasedOnBrowser;
  /**
   * Whether the asset is already minified
   */
  minified?: boolean;
  external?: boolean;
  /**
   * The source of the asset
   *
   * "file" by default. Use "external" for an absolute URL
   */
  type?: string;
  /**
   * @default true
   */
  preprocess?: WhetherTheAssetsShouldBeAggregated;
  /**
   * The order relative to other assets
   *
   * DEPRECATED. Deprecated in Drupal 11.5 and removed in Drupal 13. Use "dependencies", "before" or "after" instead
   * https://www.drupal.org/node/3467489
   */
  weight?: number;
  /**
   * The SMACSS group in which the asset is placed
   */
  group?: number;
  media?: MediaType;
}
export interface ListOfFontFiles {
  [k: string]:
    | {
        /**
         * Whether to preload the font
         */
        preload?: boolean;
        [k: string]: unknown | undefined;
      }
    | undefined;
}
export interface LoadTheAssetsInTheirOwnAggregate {
  /**
   * The CSS aggregate
   *
   * true creates an aggregate for this library. Libraries with the same string share one
   */
  css?: boolean | string;
  /**
   * The JavaScript aggregate
   *
   * true creates an aggregate for this library. Libraries with the same string share one
   */
  js?: boolean | string;
}
export interface FilesThatWereMovedToThisLibraryByTheNameOfTheirOldLibrary {
  [k: string]:
    | {
        /**
         * The version that deprecates the old location
         */
        deprecation_version?: string;
        /**
         * The version that removes the old location
         */
        removed_version?: string;
        /**
         * The URL of the change record
         */
        deprecation_link?: string;
        css?: TheNewCategoryAndPathOfEachCSSFileByItsOldCategoryAndPath;
        js?: TheNewPathOfEachJavaScriptFileByItsOldPathFalseIfTheFileHasNoReplacement;
      }
    | undefined;
}
export interface TheNewCategoryAndPathOfEachCSSFileByItsOldCategoryAndPath {
  [k: string]:
    | {
        [k: string]:
          | {
              [k: string]: string | undefined;
            }
          | undefined;
      }
    | undefined;
}
export interface TheNewPathOfEachJavaScriptFileByItsOldPathFalseIfTheFileHasNoReplacement {
  [k: string]: string | false | undefined;
}
