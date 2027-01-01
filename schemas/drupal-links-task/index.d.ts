/* eslint-disable */

export interface JSONSchemaForDrupalTaskLinksFile {
  [k: string]:
    | {
        /**
         * The static title for the local task
         */
        title?: string;
        /**
         * The translation context for the title value.
         */
        title_context?: string;
        /**
         * The name of the route this task links to
         */
        route_name?: string;
        route_parameters?: ParametersForRouteVariablesWhenGeneratingALink;
        /**
         * The route name where the root tab appears
         */
        base_route?: string;
        /**
         * The plugin ID of the parent tab
         */
        parent_id?: string;
        /**
         * The weight of the tab
         */
        weight?: number;
        options?: ArrayOfLinkOptions;
        /**
         * Class for task implementations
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
export interface ParametersForRouteVariablesWhenGeneratingALink {
  [k: string]: unknown | undefined;
}
export interface ArrayOfLinkOptions {
  [k: string]: unknown | undefined;
}
