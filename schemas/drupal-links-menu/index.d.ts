/* eslint-disable */

export interface JSONSchemaForDrupalMenuLinksFile {
  [k: string]:
    | {
        /**
         * The static title for the menu link
         */
        title?: string;
        /**
         * The translation context for the title value.
         */
        title_context?: string;
        /**
         * The description
         */
        description?: string;
        /**
         * The translation context for the description value.
         */
        description_context?: string;
        /**
         * The name of the route this links to, unless it's external
         */
        route_name?: string;
        route_parameters?: ParametersForRouteVariablesWhenGeneratingALink;
        /**
         * The plugin ID of the parent tab
         */
        parent?: string;
        /**
         * The name of the menu for this link
         *
         * @default "tools"
         */
        menu_name?: string;
        /**
         * The external URL if this link has one
         */
        url?: string;
        /**
         * The weight of the link
         */
        weight?: number;
        options?: ArrayOfLinkOptions;
        /**
         * Class for task implementations
         */
        class?: string;
        /**
         * Class for task implementations
         */
        form_class?: string;
        /**
         * The name of the module providing this link
         */
        provider?: string;
        metadata?: {
          [k: string]: unknown | undefined;
        };
        /**
         * Show the link as expanded
         */
        expanded?: boolean | number;
        /**
         * The status of the link
         */
        enabled?: boolean | number;
        /**
         * Deriver class
         */
        deriver?: string;
        position?: string;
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
