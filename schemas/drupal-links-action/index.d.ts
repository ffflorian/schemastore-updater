/* eslint-disable */

export interface JSONSchemaForDrupalActionLinksFile {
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
         * The weight of the local action
         */
        weight?: number;
        options?: ArrayOfLinkOptions;
        /**
         * The route names where this local action appears
         */
        appears_on?: string[];
        /**
         * Class for local action implementations
         */
        class?: string;
        /**
         * Deriver class
         */
        deriver?: string;
        cache_tags?: string[];
        [k: string]: unknown | undefined;
      }
    | undefined;
}
export interface RouteParametersForGeneratingALink {
  [k: string]: unknown | undefined;
}
export interface ArrayOfLinkOptions {
  [k: string]: unknown | undefined;
}
