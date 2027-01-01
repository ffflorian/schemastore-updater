/* eslint-disable */

export type UpdateOption = 'update_as_unapproved' | 'update_without_changes';
export type Files = File[];

/**
 * Configuration for Crowdin, a crowd-translation platform.
 */
export interface Crowdin {
  project_id?: string;
  /**
   * Project ID Environment Variable
   */
  project_id_env?: string;
  api_token?: string;
  /**
   * API Token Environment Variable
   */
  api_token_env?: string;
  base_path?: string;
  /**
   * Base Path Environment Variable
   */
  base_path_env?: string;
  base_url?: string;
  /**
   * Base URL Environment Variable
   */
  base_url_env?: string;
  preserve_hierarchy?: boolean;
  commit_message?: string;
  /**
   * Replace the default commit message with the one specified in commit_message.
   */
  append_commit_message?: boolean;
  /**
   * Specify a list of specific languages to export.
   *
   * Items: Language
   */
  export_languages?: string[];
  files?: Files;
  [k: string]: unknown | undefined;
}
export interface File {
  source?: string;
  translation?: string;
  ignore?: string[];
  translation_replace?: TranslationReplace;
  /**
   * Items: Excluded Target Language
   */
  excluded_target_languages?: string[];
  scheme?: string;
  /**
   * Destination
   */
  dest?: string;
  type?: string;
  update_option?: UpdateOption;
  /**
   * Defines whether to translate texts placed inside the tags.
   *
   * @default 1
   */
  translate_content?: number;
  /**
   * Defines whether to translate tags' attributes.
   *
   * @default 1
   */
  translate_attributes?: number;
  /**
   * Defines whether to split long texts into smaller text segments.
   *
   * @default 1
   */
  content_segmentation?: number;
  /**
   * An array of strings, where each item is the XPaths to DOM element that should be imported.
   *
   * Items: Translatable Element
   */
  translatable_elements?: string[];
  skip_untranslated_strings?: boolean;
  skip_untranslated_files?: boolean;
  export_only_approved?: boolean;
  /**
   * Defines whether a single quote should be escaped by another single quote or backslash in exported translations.
   *
   * @default 3
   */
  escape_quotes?: number;
  /**
   * Defines whether any special characters (=, :, ! and #) should be escaped by backslash in exported translations.
   *
   * @default 1
   */
  escape_special_characters?: number;
  first_line_contains_header?: boolean;
  languages_mapping?: LanguageMapping;
  /**
   * Items: Label
   */
  labels?: string[];
  [k: string]: unknown | undefined;
}
export interface TranslationReplace {
  [k: string]: string | undefined;
}
export interface LanguageMapping {
  two_letters_code?: {
    [k: string]: string | undefined;
  };
  android_code?: {
    [k: string]: string | undefined;
  };
  [k: string]: unknown | undefined;
}
