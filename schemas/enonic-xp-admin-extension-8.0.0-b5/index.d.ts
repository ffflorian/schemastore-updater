/* eslint-disable */

export type LocalizedTextDef =
  | string
  | {
      text: string;
      i18n?: string;
    };

/**
 * YAML descriptor for Enonic XP Admin Extensions.
 * https://developer.enonic.com/docs/code/stable/extensions
 */
export interface EnonicXpAdminExtension800B5 {
  kind: 'AdminExtension';
  title?: LocalizedTextDef;
  description?: LocalizedTextDef;
  allow?: string[];
  interfaces?: string[];
  config?: GenericValueDef;
}
export interface GenericValueDef {
  [k: string]: unknown | undefined;
}
