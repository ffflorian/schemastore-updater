/* eslint-disable */

/**
 * Represents content of the dictionary to be processed.
 */
export type ContentValue = unknown;

/**
 * JSON Schema Intlayer Dictionary
 */
export interface Dictionary {
  $schema?: string;
  id?: string;
  projectIds?: string[];
  localId?: string;
  localIds?: string[];
  format?: 'intlayer' | 'icu' | 'i18next' | 'vue-i18n' | 'po';
  key: string;
  title?: string;
  description?: string;
  versions?: string[];
  version?: string;
  filePath?: string;
  locale?: string;
  contentAutoTransformation?:
    | boolean
    | {
        markdown?: boolean;
        html?: boolean;
        insertion?: boolean;
      };
  fill?:
    | boolean
    | string
    /**
     * Per-locale fill configuration - object with locale codes as keys and boolean or string values
     */
    | {
        [k: string]: boolean | string | undefined;
      };
  filled?: true;
  priority?: number;
  importMode?: 'static' | 'dynamic' | 'fetch';
  location?: string;
  schema?: string;
  tags?: string[];
  content: ContentValue;
}
