/* eslint-disable */

export type LocalizedTextDef =
  | string
  | {
      text: string;
      i18n?: string;
    };

/**
 * YAML descriptor for Enonic XP Universal and Harmonized APIs.
 * https://developer.enonic.com/docs/code/stable/apis
 */
export interface EnonicXpApi800B5 {
  kind: 'API';
  allow?: string[];
  title?: LocalizedTextDef;
  description?: LocalizedTextDef;
  documentationUrl?: string;
  mount?: ('web' | 'management')[];
  config?: GenericValueDef;
}
export interface GenericValueDef {
  [k: string]: unknown | undefined;
}
