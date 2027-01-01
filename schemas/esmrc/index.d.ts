/* eslint-disable */

export interface ConfigurationFilesForTheEsmModulePackageInNodeJs {
  /**
   * A boolean or object for toggling CJS features in ESM
   *
   * @default true
   */
  cjs?:
    | boolean
    | {
        /**
         * A boolean for storing ES modules in require.cache
         *
         * @default true
         */
        cache?: boolean;
        /**
         * A boolean for __esModule interoperability
         *
         * @default true
         */
        esModule?: boolean;
        /**
         * A boolean for respecting require.extensions in ESM
         *
         * @default true
         */
        extensions?: boolean;
        /**
         * A boolean for importing named exports of CJS modules
         *
         * @default true
         */
        mutableNamespace?: boolean;
        /**
         * A boolean for importing named exports of CJS modules
         *
         * @default true
         */
        namedExports?: boolean;
        /**
         * A boolean for following CJS path rules in ESM
         *
         * @default true
         */
        paths?: boolean;
        /**
         * A boolean for __dirname, __filename, and require in ESM
         *
         * @default true
         */
        vars?: boolean;
        /**
         * A boolean for requiring ES modules without the dangling require().default
         *
         * @default false
         */
        dedefault?: boolean;
        /**
         * A boolean for top-level return support
         *
         * @default false
         */
        topLevelReturn?: boolean;
        [k: string]: unknown | undefined;
      };
  /**
   * An array of fields checked when importing a package
   *
   * Items: Fields from package.json
   *
   * @default ["main"]
   */
  mainFields?: string[];
  /**
   * A string describing the mode in which to detect ESM module files
   *
   * @default "auto"
   */
  mode?: /**
   * 'auto' detect files with import, import.meta, export, 'use module', or .mjs as ESM
   */
  (
    | 'auto'
    /**
     * 'all' files besides those with 'use script' or .cjs are treated as ESM
     */
    | 'all'
    /**
     * 'strict to treat only .mjs files as ESM
     */
    | 'strict'
  ) &
    string;
  /**
   * A boolean for top-level await in modules without ESM exports. (Node 10+)
   *
   * @default false
   */
  await?: boolean;
  /**
   * A boolean to apply these options to all module loads
   *
   * @default false
   */
  force?: boolean;
  /**
   * A boolean for WebAssembly module support. (Node 8+)
   *
   * @default false
   */
  wasm?: boolean;
  /**
   * [dev] A boolean for toggling cache creation or a cache directory path
   *
   * @default true
   */
  cache?: boolean;
  /**
   * [dev] A boolean for including inline source maps
   *
   * @default false
   */
  sourceMap?: boolean;
}
