/* eslint-disable */

export interface JSONSchemaForDrupalContextualLinksFile {
  [k: string]:
    | {
        /**
         * The static title for the local action
         */
        title?: string;
        /**
         * The translation context for the title value.
         */
        title_context?: string;
        /**
         * The route name used to generate a link
         */
        route_name?: string;
        route_parameters?: RouteParametersForGeneratingALink;
        /**
         * The contextual links group
         */
        group?: string;
        /**
         * The weight of the local action
         */
        weight?: number;
        options?: ArrayOfLinkOptions;
        /**
         * Class for local action implementations
         */
        class?: string;
        /**
         * Deriver class
         */
        deriver?: string;
        cache_tags?: string[];
      }
    | undefined;
}
export interface RouteParametersForGeneratingALink {
  [k: string]: unknown | undefined;
}
export interface ArrayOfLinkOptions {
  [k: string]: unknown | undefined;
}
