/* eslint-disable */

export type LocalizedTextDef =
  | string
  | {
      text: string;
      i18n?: string;
    };

/**
 * YAML descriptor for Enonic XP Services.
 * https://developer.enonic.com/docs/code/stable/http
 */
export interface EnonicXpService800B4 {
  kind: 'Service';
  allow?: string[];
  title?: LocalizedTextDef;
}
