/* eslint-disable */

export type LocalizedTextDef =
  | string
  | {
      text: string;
      i18n?: string;
    };

/**
 * YAML descriptor for Enonic XP Webapps.
 * https://developer.enonic.com/docs/code/stable/webapps
 */
export interface EnonicXpWebapp800B5 {
  kind: 'WebApp';
  description?: LocalizedTextDef;
  apis?: string[];
  config?: GenericValueDef;
}
export interface GenericValueDef {
  [k: string]: unknown | undefined;
}
