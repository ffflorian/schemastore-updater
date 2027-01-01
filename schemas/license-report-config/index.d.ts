/* eslint-disable */

export interface JSONSchemaForLicenseReportToolConfigurationFile {
  /**
   * license report output format
   *
   * @default "json"
   */
  output?: 'json' | 'table' | 'csv' | 'html' | 'markdown';
  /**
   * HTML output format
   */
  html?: {
    /**
     * @default "path.resolve(__dirname, '..', 'defaultHtmlStyle.css')"
     */
    cssFile?: string;
    /**
     * passed directly to tableify (see: https://github.com/kessler/node-tableify)
     */
    tableify?: {
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * markdown output format: options for tablemark
   * https://github.com/haltcase/tablemark
   */
  tablemarkOptions?: {
    [k: string]: unknown | undefined;
  };
  /**
   * CSV output format
   *
   * @default ","
   */
  delimiter?: string;
  /**
   * CSV output format: write the column titles to the first row
   *
   * @default false
   */
  csvHeaders?: boolean;
  /**
   * CSV output format: escape fields containing delimiter character
   *
   * @default false
   */
  escapeCsvFields?: boolean;
  /**
   * comma separated list, without spaces, of the dependency types in the report: prod, dev, opt, peer. If it is not set, the report has all of them
   *
   * @default null
   */
  only?: string | null;
  /**
   * NPM registry URL
   *
   * @default "https://registry.npmjs.org/"
   */
  registry?: string;
  /**
   * read the registries and their access tokens from the .npmrc file
   *
   * @default false
   */
  useNpmrc?: boolean;
  /**
   * path to the .npmrc file that useNpmrc reads, if it is not the one of the project or the user
   */
  npmrc?: string;
  /**
   * name of the environment variable with the access token for a private registry. The token itself must not be in this file
   *
   * @default "NPM_TOKEN"
   */
  npmTokenEnvVar?: string;
  /**
   * package names that will be excluded from the report
   */
  exclude?: string[];
  /**
   * regular expression for the names of packages that will be excluded from the report, without a slash at the start and the end
   *
   * @default ""
   */
  excludeRegex?: string;
  /**
   * fields participating in the report and their order
   */
  fields?: (
    | 'department'
    | 'relatedTo'
    | 'name'
    | 'licensePeriod'
    | 'material'
    | 'licenseType'
    | 'link'
    | 'installedFrom'
    | 'remoteVersion'
    | 'installedVersion'
    | 'definedVersion'
    | 'latestRemoteVersion'
    | 'latestRemoteModified'
    | 'author'
    | (string & {})
  )[];
  /**
   * title and value of the field department
   */
  department?: Field;
  /**
   * title and value of the field relatedTo
   */
  relatedTo?: Field;
  /**
   * title and value of the field licensePeriod
   */
  licensePeriod?: Field;
  /**
   * title and value of the field material
   */
  material?: Field;
  /**
   * DEPRECATED. Use the field remoteVersion instead
   * @deprecated
   */
  comment?: Field;
  /**
   * what to do when a request to the registry fails
   * https://github.com/sindresorhus/got/blob/main/documentation/7-retry.md
   */
  httpRetryOptions?: {
    /**
     * number of retries
     *
     * @default 5
     */
    limit?: number;
    /**
     * DEPRECATED. Removed in version 5.0.0
     * @deprecated
     * @default 1000
     */
    delay?: number;
    /**
     * DEPRECATED. Replaced by limit in version 6.0.0
     * @deprecated
     * @default 5
     */
    maxAttempts?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * how long to wait for the registry
   * https://github.com/sindresorhus/got/blob/main/documentation/6-timeout.md
   */
  httpTimeoutOptions?: {
    /**
     * time for a whole request in milliseconds
     *
     * @default 30000
     */
    request?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * path to the package.json
   *
   * @default "./package.json"
   */
  package?: string;
  [k: string]: unknown | undefined;
}
export interface Field {
  /**
   * column title
   */
  label?: string;
  /**
   * default value
   */
  value?: unknown;
  [k: string]: unknown | undefined;
}
