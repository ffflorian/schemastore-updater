/* eslint-disable */

/**
 * File format name. See the format guide in the documentation for all supported file formats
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

export interface JSONSchemaForPhraseConfigurationFiles {
  /**
   * Root element of the Phrase config
   */
  phrase?: {
    /**
     * API URL. Set to https://api.us.app.phrase.com/v2 when using the US datacenter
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
    locale_mapping?: LocaleMapping;
    push?: {
      /**
       * Source files that will be uploaded on push
       */
      sources?: [
        {
          /**
           * Translation file(s) which should be uploaded. You can either specify a single file or a pattern. The glob pattern will be expanded to all files matching the pattern. Besides '*' and '**', you can use the following placeholders: <locale_name> for the locale name and <locale_code> for the locale code
           */
          file?: string;
          /**
           * Locale upload parameter
           */
          params?: {
            /**
             * @default "yml"
             */
            file_format?: FileFormat;
            locale_id?: LocaleId;
            /**
             * Branch name
             */
            branch?: string;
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
             * @deprecated Emojis are now supported natively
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
             * Indicates whether only keys affected (created or updated) by the upload should be tagged
             *
             * @default false
             */
            tag_only_affected_keys?: boolean;
            /**
             * If set, translations for the uploaded language will be fetched automatically
             *
             * @default false
             */
            autotranslate?: boolean;
            /**
             * Indicates whether the imported translations should be marked as reviewed
             *
             * @default false
             */
            mark_reviewed?: boolean;
            /**
             * @default "UTF-8"
             */
            file_encoding?: Encoding;
            /**
             * Prefix all the created keys with the given prefix. This can be used to prevent collisions from multiple different sources
             */
            translation_key_prefix?: string;
            /**
             * Optional, format specific mapping between locale names and the columns the translations to those locales are contained in
             */
            locale_mapping?: {
              [k: string]: unknown | undefined;
            };
            format_options?: FormatOptions;
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        },
        ...{
          /**
           * Translation file(s) which should be uploaded. You can either specify a single file or a pattern. The glob pattern will be expanded to all files matching the pattern. Besides '*' and '**', you can use the following placeholders: <locale_name> for the locale name and <locale_code> for the locale code
           */
          file?: string;
          /**
           * Locale upload parameter
           */
          params?: {
            /**
             * @default "yml"
             */
            file_format?: FileFormat;
            locale_id?: LocaleId;
            /**
             * Branch name
             */
            branch?: string;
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
             * @deprecated Emojis are now supported natively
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
             * Indicates whether only keys affected (created or updated) by the upload should be tagged
             *
             * @default false
             */
            tag_only_affected_keys?: boolean;
            /**
             * If set, translations for the uploaded language will be fetched automatically
             *
             * @default false
             */
            autotranslate?: boolean;
            /**
             * Indicates whether the imported translations should be marked as reviewed
             *
             * @default false
             */
            mark_reviewed?: boolean;
            /**
             * @default "UTF-8"
             */
            file_encoding?: Encoding;
            /**
             * Prefix all the created keys with the given prefix. This can be used to prevent collisions from multiple different sources
             */
            translation_key_prefix?: string;
            /**
             * Optional, format specific mapping between locale names and the columns the translations to those locales are contained in
             */
            locale_mapping?: {
              [k: string]: unknown | undefined;
            };
            format_options?: FormatOptions;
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
           * Translation file which will be downloaded. You can either specify a single file or a pattern. The pattern can contain the following placeholders: <locale_name> for the locale name, <locale_code> for the locale code, and <tag>, which will go through the tag list and create a file for each tag. The placeholders will be replaced with the corresponding values.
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
             * Limit results to keys tagged with a list of comma separated tag names
             *
             * @default ""
             */
            tags?: string;
            locale_id?: LocaleId;
            /**
             * List of locale IDs to be downloaded.
             */
            locale_ids?: string[];
            /**
             * Indicates whether keys without translations should be included in the output as well
             *
             * @default false
             */
            include_empty_translations?: boolean;
            /**
             * Indicates whether the upload should exclude empty zero forms
             *
             * @default false
             */
            exclude_empty_zero_forms?: boolean;
            /**
             * Include translated keys in the locale file. Use in combination with include_empty_translations to obtain only untranslated keys
             *
             * @default true
             */
            include_translated_keys?: boolean;
            /**
             * Indicates whether [NOTRANSLATE] tags should be kept
             *
             * @default false
             */
            keep_notranslate_tags?: boolean;
            /**
             * Indicates whether unverified translations should be included in the locale file
             *
             * @default true
             */
            include_unverified_translations?: boolean;
            /**
             * Indicates whether Emoji symbols should be converted to actual Emojis
             * @deprecated Emojis are now supported natively
             * @default false
             */
            convert_emoji?: boolean;
            /**
             * @default "UTF-8"
             */
            encoding?: Encoding;
            /**
             * Indicates whether the locale file should skip all unverified translations
             * @deprecated Should be replaced with include_unverified_translations
             * @default false
             */
            skip_unverified_translations?: boolean;
            /**
             * If set to true the last reviewed version of a translation is used. This is only available if the review workflow is enabled for the project
             *
             * @default false
             */
            use_last_reviewed_version?: boolean;
            /**
             * If a key has no translation in the locale being downloaded the translation in the fallback locale will be used. Provide the public ID of the locale that should be used as the fallback. Requires include_empty_translations to be set to true. Mutually exclusive with use_locale_fallback
             */
            fallback_locale_id?: string;
            /**
             * If set to true the locale fallback (set in the locale's settings) will be used to fetch missing translations. Requires include_empty_translations to be set to true. Mutually exclusive with fallback_locale_id
             *
             * @default false
             */
            use_locale_fallback?: boolean;
            /**
             * Custom metadata filters. Provide the name of the metadata field and the value to filter by. Only keys with matching metadata will be included in the download
             */
            custom_metadata_filters?: {
              [k: string]: unknown | undefined;
            };
            /**
             * Filters keys by prefix. Only keys starting with the given prefix will be included in the download, and the prefix will be removed from the key name in the files
             */
            filter_by_prefix?: string;
            /**
             * If a key name starts with the given prefix, the prefix will be removed from the key name in the files
             */
            translation_key_prefix?: string;
            /**
             * Only keys updated since the given date (in ISO 8601 format) will be included in the download
             */
            updated_since?: string;
            format_options?: FormatOptions;
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        },
        ...{
          /**
           * Translation file which will be downloaded. You can either specify a single file or a pattern. The pattern can contain the following placeholders: <locale_name> for the locale name, <locale_code> for the locale code, and <tag>, which will go through the tag list and create a file for each tag. The placeholders will be replaced with the corresponding values.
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
             * Limit results to keys tagged with a list of comma separated tag names
             *
             * @default ""
             */
            tags?: string;
            locale_id?: LocaleId;
            /**
             * List of locale IDs to be downloaded.
             */
            locale_ids?: string[];
            /**
             * Indicates whether keys without translations should be included in the output as well
             *
             * @default false
             */
            include_empty_translations?: boolean;
            /**
             * Indicates whether the upload should exclude empty zero forms
             *
             * @default false
             */
            exclude_empty_zero_forms?: boolean;
            /**
             * Include translated keys in the locale file. Use in combination with include_empty_translations to obtain only untranslated keys
             *
             * @default true
             */
            include_translated_keys?: boolean;
            /**
             * Indicates whether [NOTRANSLATE] tags should be kept
             *
             * @default false
             */
            keep_notranslate_tags?: boolean;
            /**
             * Indicates whether unverified translations should be included in the locale file
             *
             * @default true
             */
            include_unverified_translations?: boolean;
            /**
             * Indicates whether Emoji symbols should be converted to actual Emojis
             * @deprecated Emojis are now supported natively
             * @default false
             */
            convert_emoji?: boolean;
            /**
             * @default "UTF-8"
             */
            encoding?: Encoding;
            /**
             * Indicates whether the locale file should skip all unverified translations
             * @deprecated Should be replaced with include_unverified_translations
             * @default false
             */
            skip_unverified_translations?: boolean;
            /**
             * If set to true the last reviewed version of a translation is used. This is only available if the review workflow is enabled for the project
             *
             * @default false
             */
            use_last_reviewed_version?: boolean;
            /**
             * If a key has no translation in the locale being downloaded the translation in the fallback locale will be used. Provide the public ID of the locale that should be used as the fallback. Requires include_empty_translations to be set to true. Mutually exclusive with use_locale_fallback
             */
            fallback_locale_id?: string;
            /**
             * If set to true the locale fallback (set in the locale's settings) will be used to fetch missing translations. Requires include_empty_translations to be set to true. Mutually exclusive with fallback_locale_id
             *
             * @default false
             */
            use_locale_fallback?: boolean;
            /**
             * Custom metadata filters. Provide the name of the metadata field and the value to filter by. Only keys with matching metadata will be included in the download
             */
            custom_metadata_filters?: {
              [k: string]: unknown | undefined;
            };
            /**
             * Filters keys by prefix. Only keys starting with the given prefix will be included in the download, and the prefix will be removed from the key name in the files
             */
            filter_by_prefix?: string;
            /**
             * If a key name starts with the given prefix, the prefix will be removed from the key name in the files
             */
            translation_key_prefix?: string;
            /**
             * Only keys updated since the given date (in ISO 8601 format) will be included in the download
             */
            updated_since?: string;
            format_options?: FormatOptions;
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
/**
 * Optional mapping between locale names in Phrase and locale names in the local files. This works in conjunction with <locale_name> placeholder in the file patterns. If a mapping is provided, the placeholders will be replaced with the corresponding values in the mapping. If a locale name is not included in the mapping, the locale name in Phrase will be used as a fallback.
 */
export interface LocaleMapping {
  [k: string]: string | undefined;
}
/**
 * Additional options available for specific formats. See our format guide for complete list.
 */
export interface FormatOptions {
  /**
   * Column separator character
   *
   * @default ";"
   */
  column_separator?: string;
  [k: string]: unknown | undefined;
}
