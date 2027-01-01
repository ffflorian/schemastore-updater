/* eslint-disable */

export interface JSONSchemaForDrupalLayoutsFile {
  [k: string]:
    | {
        /**
         * The human-readable name
         */
        label?: string;
        /**
         * A description for advanced layouts
         */
        description?: string;
        /**
         * The human-readable category name
         */
        category?: string;
        /**
         * The template file to render this layout
         */
        template?: string;
        /**
         * The theme hook used to render this layout
         *
         * @default "layout"
         */
        theme_hook?: string;
        /**
         * Path to resources like icon or template
         */
        path?: string;
        /**
         * The asset library
         */
        library?: string;
        /**
         * The path to the preview image
         */
        icon?: string;
        /**
         * The icon map
         */
        icon_map?: string[][];
        regions?: ListOfRegionsInThisLayout;
        /**
         * The default region
         */
        default_region?: string;
        /**
         * Plugin class
         */
        class?: string;
      }
    | undefined;
}
export interface ListOfRegionsInThisLayout {
  [k: string]:
    | {
        /**
         * The human-readable name
         */
        label?: string;
        [k: string]: unknown | undefined;
      }
    | undefined;
}
