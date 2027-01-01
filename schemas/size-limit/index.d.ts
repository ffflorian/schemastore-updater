/* eslint-disable */

export type ConfigurationSection = {
  path: RelativePathToFiles | RelativePathsToFiles;
  /**
   * @default ""
   */
  import?: PartialImportToTestTreeShaking;
  /**
   * size or time limit for files from the path option. It should be a string with a number and unit, separated by a space. Format: 100 B, 10 kB, 500 ms, 1 s. Size units are case-insensitive.
   *
   * @default ""
   */
  limit?: string;
  /**
   * the name of the current section. It will only be useful if you have multiple sections.
   *
   * @default ""
   */
  name?: string;
  /**
   * when using a custom bundler config, an entry point could be given. It could be a string or an array of strings. By default, the total size of all entry points will be checked.
   *
   * @default ""
   */
  entry?: string | string[];
  /**
   * with false it will disable webpack.
   *
   * @default true
   */
  webpack?: boolean;
  /**
   * with false it will disable calculating running time.
   *
   * @default true
   */
  running?: boolean;
  /**
   * with true it will use Gzip compression and disable Brotli compression.
   *
   * @default false
   */
  gzip?: boolean;
  /**
   * with false it will disable any compression. Brotli compression is used by default.
   *
   * @default true
   */
  brotli?: boolean;
  /**
   * Items: an array of files and dependencies to exclude from the project size calculation.
   *
   * @default []
   */
  ignore?: string[];
  /**
   * an optional custom message to display additional information, such as guidance for resolving errors, relevant links, or instructions for next steps when a limit is exceeded.
   */
  message?: string;
  /**
   * with false it will disable rolldown.
   *
   * @default true
   */
  rolldown?: boolean;
  time?: CustomNetworkSettingsForTheRunningTimeCalculationOfSizeLimitTime;
  /**
   * path to stats.json from another build to compare (when --why is used).
   */
  compareWith?: string;
  uiReports?: CustomUIReportsListForTheWhyReportSeeTheStatoscopeDocs;
  /**
   * npm package names of plugins to skip for this check, for example @size-limit/webpack, @size-limit/esbuild, @size-limit/rolldown or @size-limit/time.
   */
  disablePlugins?: string[];
  /**
   * with true it will disable webpack module concatenation.
   *
   * @default false
   */
  disableModuleConcatenation?: boolean;
  [k: string]: unknown | undefined;
} & (
  | {
      webpack: true;
      /**
       * a path to a custom webpack, esbuild or rolldown config.
       *
       * @default "webpack.config.js"
       */
      config?: string;
    }
  | {
      webpack?: false;
    }
);
export type RelativePathToFiles = string;
export type PathOrGlobPattern = string;
export type RelativePathsToFiles = PathOrGlobPattern[];
export type PartialImportToTestTreeShaking =
  | string
  | {
      /**
       * This interface was referenced by `PartialImportToTestTreeShaking`'s JSON-Schema definition
       * via the `patternProperty` "^/?([^/]+/)*[^/]+/?$".
       */
      [k: string]: string | undefined;
    };
export type CustomUIReportsListForTheWhyReportSeeTheStatoscopeDocs = {
  [k: string]: unknown | undefined;
}[];
export type JSONSchemaForConfigurationForSizeLimit = ConfigurationSection[];

export interface CustomNetworkSettingsForTheRunningTimeCalculationOfSizeLimitTime {
  /**
   * network speed used to calculate the loading time, as a size per second. Default: 50 kB.
   */
  networkSpeed?: string;
  /**
   * network latency added to the loading time, for example 800 ms.
   */
  latency?: string;
  /**
   * custom text shown in the output instead of 'on slow 3G'.
   */
  loadingMessage?: string;
  [k: string]: unknown | undefined;
}
