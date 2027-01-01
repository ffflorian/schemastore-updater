/* eslint-disable */

/**
 * File format name. See the format guide in the documentation for all supported file formats.
 */
export type FileFormat = string;
/**
 * ID of the project
 */
export type ProjectId = string;
/**
 * Locale that should be downloaded. Locale ID or locale name are valid options
 */
export type LocaleId = string;
/**
 * Enforces a specific encoding on the file contents. Valid options are "UTF-8", "UTF-16" and "ISO-8859-1"
 */
export type Encoding = string;

export interface JSONSchemaForPhraseAppConfigurationFiles {
  /**
   * Root element of the PhraseApp config
   */
  phraseapp?: {
    /**
     * Default configuration for API endpoints
     */
    defaults?: {
      'keys/list'?: {
        /**
         * @default "updated_at"
         */
        sort?: string;
        /**
         * @default "desc"
         */
        order?: string;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * API host URL. Only needs to be changed for OnPremise usage
     */
    host?: string;
    /**
     * Access Token for authorization. Can be created in the user profile
     */
    access_token?: string;
    /**
     * @default "yml"
     */
    file_format?: FileFormat;
    project_id?: ProjectId;
    push?: {
      /**
       * Source files that will be uploaded on push
       */
      sources?: [
        {
          /**
           * Translation file which will be uploaded
           *
           * @default "<locale_name>.yml"
           */
          file?: string;
          /**
           * Locale upload parameter
           */
          params?: {
            /**
             * Branch name
             */
            branch?: string;
            /**
             * @default "yml"
             */
            file_format?: FileFormat;
            locale_id?: LocaleId;
            /**
             * List of tags separated by comma to be associated with the new keys contained in the upload
             */
            tags?: string;
            /**
             * Indicates whether existing translations should be updated with the file content
             *
             * @default false
             */
            update_translations?: boolean;
            /**
             * Existing key descriptions will be updated with the file content. Empty descriptions overwrite existing descriptions
             *
             * @default false
             */
            update_descriptions?: boolean;
            /**
             * Indicates whether the file contains Emoji symbols that should be converted
             *
             * @default false
             */
            convert_emoji?: boolean;
            /**
             * Indicates whether the upload should not create upload tags
             *
             * @default false
             */
            skip_upload_tags?: boolean;
            /**
             * Indicates whether the upload should unverify updated translations
             *
             * @default false
             */
            skip_unverification?: boolean;
            /**
             * @default "UTF-8"
             */
            file_encoding?: Encoding;
            /**
             * Additional options available for specific formats. See our format guide for complete list
             */
            format_options?: {
              /**
               * Column separator character
               *
               * @default ";"
               */
              column_separator?: string;
              [k: string]: unknown | undefined;
            };
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        },
        ...{
          /**
           * Translation file which will be uploaded
           *
           * @default "<locale_name>.yml"
           */
          file?: string;
          /**
           * Locale upload parameter
           */
          params?: {
            /**
             * Branch name
             */
            branch?: string;
            /**
             * @default "yml"
             */
            file_format?: FileFormat;
            locale_id?: LocaleId;
            /**
             * List of tags separated by comma to be associated with the new keys contained in the upload
             */
            tags?: string;
            /**
             * Indicates whether existing translations should be updated with the file content
             *
             * @default false
             */
            update_translations?: boolean;
            /**
             * Existing key descriptions will be updated with the file content. Empty descriptions overwrite existing descriptions
             *
             * @default false
             */
            update_descriptions?: boolean;
            /**
             * Indicates whether the file contains Emoji symbols that should be converted
             *
             * @default false
             */
            convert_emoji?: boolean;
            /**
             * Indicates whether the upload should not create upload tags
             *
             * @default false
             */
            skip_upload_tags?: boolean;
            /**
             * Indicates whether the upload should unverify updated translations
             *
             * @default false
             */
            skip_unverification?: boolean;
            /**
             * @default "UTF-8"
             */
            file_encoding?: Encoding;
            /**
             * Additional options available for specific formats. See our format guide for complete list
             */
            format_options?: {
              /**
               * Column separator character
               *
               * @default ";"
               */
              column_separator?: string;
              [k: string]: unknown | undefined;
            };
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        }[]
      ];
      [k: string]: unknown | undefined;
    };
    pull?: {
      /**
       * List of files that will be downloaded on pull
       */
      targets?: [
        {
          /**
           * Translation file which will be downloaded
           *
           * @default "<locale_name>.yml"
           */
          file?: string;
          project_id?: ProjectId;
          /**
           * Locale download parameter
           */
          params?: {
            /**
             * Branch name
             */
            branch?: string;
            /**
             * @default "yml"
             */
            file_format?: FileFormat;
            /**
             * Limit result to keys tagged with the given tag (identified by its name)
             *
             * @default ""
             */
            tag?: string;
            locale_id?: LocaleId;
            /**
             * Indicates whether keys without translations should be included in the output as well
             *
             * @default false
             */
            include_empty_translations?: boolean;
            /**
             * Indicates whether [NOTRANSLATE] tags should be kept
             *
             * @default false
             */
            keep_notranslate_tags?: boolean;
            /**
             * Indicates whether Emoji symbols should be converted to actual Emojis
             *
             * @default false
             */
            convert_emoji?: boolean;
            /**
             * @default "UTF-8"
             */
            encoding?: Encoding;
            /**
             * Indicates whether the locale file should skip all unverified translations
             *
             * @default false
             */
            skip_unverified_translations?: boolean;
            /**
             * If a key has no translation in the locale being downloaded the translation in the fallback locale will be used. Provide the public ID of the locale that should be used as the fallback. Requires include_empty_translations to be set to true
             */
            fallback_locale_id?: string;
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        },
        ...{
          /**
           * Translation file which will be downloaded
           *
           * @default "<locale_name>.yml"
           */
          file?: string;
          project_id?: ProjectId;
          /**
           * Locale download parameter
           */
          params?: {
            /**
             * Branch name
             */
            branch?: string;
            /**
             * @default "yml"
             */
            file_format?: FileFormat;
            /**
             * Limit result to keys tagged with the given tag (identified by its name)
             *
             * @default ""
             */
            tag?: string;
            locale_id?: LocaleId;
            /**
             * Indicates whether keys without translations should be included in the output as well
             *
             * @default false
             */
            include_empty_translations?: boolean;
            /**
             * Indicates whether [NOTRANSLATE] tags should be kept
             *
             * @default false
             */
            keep_notranslate_tags?: boolean;
            /**
             * Indicates whether Emoji symbols should be converted to actual Emojis
             *
             * @default false
             */
            convert_emoji?: boolean;
            /**
             * @default "UTF-8"
             */
            encoding?: Encoding;
            /**
             * Indicates whether the locale file should skip all unverified translations
             *
             * @default false
             */
            skip_unverified_translations?: boolean;
            /**
             * If a key has no translation in the locale being downloaded the translation in the fallback locale will be used. Provide the public ID of the locale that should be used as the fallback. Requires include_empty_translations to be set to true
             */
            fallback_locale_id?: string;
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        }[]
      ];
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
