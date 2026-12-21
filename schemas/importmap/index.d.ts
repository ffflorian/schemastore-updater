/* eslint-disable */

export interface JSONSchemaForImportMapsFiles {
  /**
   * The Imports field
   */
  imports?: {
    [k: string]: string | undefined;
  };
  /**
   * Maps module URLs to integrity metadata used when fetching those modules.
   * https://html.spec.whatwg.org/multipage/webappapis.html#import-maps
   */
  integrity?: {
    [k: string]: string | undefined;
  };
  /**
   * The Scopes field
   */
  scopes?: {
    [k: string]:
      | {
          [k: string]: string | undefined;
        }
      | undefined;
  };
}
