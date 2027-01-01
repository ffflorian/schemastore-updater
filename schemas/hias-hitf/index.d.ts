/* eslint-disable */

/**
 * Configuration file for hitf-cli translation toolkit
 */
export interface HitfCliMdConfiguration {
  /**
   * Translation service and locale configuration
   */
  translationSetting?: {
    /**
     * RFC 5646 language codes. First element is source language, rest are target languages. Examples: "zh-CN" (Chinese Simplified), "zh-TW" (Chinese Traditional), "en-US" (English US), "en-GB" (English UK), "ja-JP" (Japanese), "ko-KR" (Korean), "fr-FR" (French), "de-DE" (German), "es-ES" (Spanish), "ar-SA" (Arabic), "ru-RU" (Russian), "pt-BR" (Portuguese), "it-IT" (Italian), "nl-NL" (Dutch), "pl-PL" (Polish), "th-TH" (Thai), "vi-VN" (Vietnamese), "id-ID" (Indonesian), "ms-MY" (Malay)
     *
     * @default ["zh-CN","en-US"]
     */
    locales?: [string, string, ...string[]];
    /**
     * @default ".hitf/lang"
     */
    outDir?:
      | string
      /**
       * Map project name to output directory (for monorepo)
       */
      | {
          [k: string]: string | undefined;
        };
    /**
     * When true, use i18n key as fallback text if translation is unavailable. When false, keep original source text
     *
     * @default true
     */
    fallbackToKey?: boolean;
    /**
     * When true, replace source text in original files with $t() calls. When false, generate translated files in outDir only
     *
     * @default false
     */
    replaceOriginalFile?: boolean;
    /**
     * @default "$t"
     */
    i18nCallTemplate?: string | string[];
    /**
     * @default ""
     */
    i18nImport?: string | string[];
    /**
     * Custom file extensions to process. Empty array uses defaults: .vue, .nvue, .uvue, .js, .ts, .jsx, .tsx, .json
     *
     * @default []
     */
    extensions?: string[];
    /**
     * Capitalize first letter of each word in English translations (e.g., 'save success' → 'Save Success')
     *
     * @default false
     */
    capitalizeTranslations?: boolean;
    /**
     * Maximum word count to apply capitalization. 0 = capitalize all words regardless of count
     *
     * @default 0
     */
    capitalizeMaxWords?: number;
    /**
     * Remove keys from locale files that are no longer referenced in source code
     *
     * @default false
     */
    pruneUnusedKeys?: boolean;
    /**
     * Key generation strategy for i18n keys
     */
    keyStrategy?: {
      /**
       * Maximum key length. Longer keys will be truncated
       *
       * @default 40
       */
      maxLength?: number;
      /**
       * Strategy for handling key collisions: 'number' appends _1, _2, etc. 'hash' appends short hash suffix
       *
       * @default "number"
       */
      collision?: 'number' | 'hash';
      /**
       * Length of hash suffix when collision strategy is 'hash' (4-8 chars recommended)
       *
       * @default 6
       */
      hashLength?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * Primary translation service provider. Supported: 'baidu' (Baidu Translate), 'tencent' (Tencent Cloud), 'openai' (OpenAI GPT), 'google' (Google Cloud Translation)
     *
     * @default "tencent"
     */
    translationService?: 'baidu' | 'tencent' | 'openai' | 'google';
    /**
     * Fallback order when primary translation service fails. Services are tried in order
     *
     * @default ["tencent","baidu","openai","google"]
     */
    servicePriority?: ('baidu' | 'tencent' | 'openai' | 'google')[];
    /**
     * Translation service credentials and configuration options
     */
    services?: {
      /**
       * OpenAI / compatible API configuration
       */
      openai?: {
        /**
         * OpenAI API key (sk-xxx...)
         *
         * @default ""
         */
        apiKey?: string;
        /**
         * API base URL. Use custom endpoint for compatible APIs (e.g., Azure OpenAI, Moonshot)
         *
         * @default "https://api.openai.com"
         */
        baseUrl?: string;
        /**
         * Model name for translation
         *
         * @default "gpt-3.5-turbo"
         */
        model?: string;
        [k: string]: unknown | undefined;
      };
      /**
       * Google Cloud Translation API configuration
       */
      google?: {
        /**
         * Google Cloud API key (AIza...)
         *
         * @default ""
         */
        apiKey?: string;
        [k: string]: unknown | undefined;
      };
      /**
       * Baidu Translate API configuration
       */
      baidu?: {
        /**
         * Baidu Translate App ID
         *
         * @default ""
         */
        appId?: string;
        /**
         * Baidu Translate Secret Key
         *
         * @default ""
         */
        secretKey?: string;
        [k: string]: unknown | undefined;
      };
      /**
       * Tencent Cloud Translation API configuration
       */
      tencent?: {
        /**
         * Tencent Cloud SecretId
         *
         * @default ""
         */
        secretId?: string;
        /**
         * Tencent Cloud SecretKey
         *
         * @default ""
         */
        secretKey?: string;
        /**
         * Tencent Cloud service region
         *
         * @default "ap-guangzhou"
         */
        region?: string;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Git repository sync configuration for shared translation resources
   */
  gitRepoSetting?: {
    /**
     * Auto-pull latest changes from git repositories before translation
     *
     * @default false
     */
    gitRepoAutoUpdate?: boolean;
    /**
     * Sync conflict resolution: 'merge' keeps local changes, 'overwrite' replaces with remote
     *
     * @default "merge"
     */
    gitRepoMode?: 'merge' | 'overwrite';
    /**
     * Map project name to git repository URL for shared translation resources
     */
    gitRepo?: {
      [k: string]: string | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * CLI interface display language (global config only, not project config)
   *
   * @default "zh-CN"
   */
  language?: 'zh-CN' | 'en-US';
  [k: string]: unknown | undefined;
}
