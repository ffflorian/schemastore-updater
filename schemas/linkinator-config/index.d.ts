/* eslint-disable */

export type JSONSchemaForLinkinator = (
  | {
      urlRewriteSearch?: never;
    }
  | {
      /**
       * Replacement for matches of urlRewriteSearch.
       */
      urlRewriteReplace: string;
    }
) &
  (
    | {
        urlRewriteReplace?: never;
      }
    | {
        /**
         * Regular expression to match URLs before checking them.
         */
        urlRewriteSearch: string;
      }
  ) & {
    /**
     * The number of connections to make simultaneously.
     *
     * @default 100
     */
    concurrency?: number;
    /**
     * The config file path.
     */
    config?: string;
    /**
     * By default, all scans are shallow. Only the top level links on the requested page will be scanned. By setting recurse to true, the crawler will follow all links on the page, and continue scanning links on the same domain for as long as it can go. Results are cached, so no worries about loops.
     *
     * @default true
     */
    recurse?: boolean;
    /**
     * List of urls in regexy form to not include in the check.
     *
     * @default "www.googleapis.com"
     */
    skip?: string | string[];
    /**
     * Output format, matched case-insensitively.
     *
     * @default "text"
     */
    format?: 'json' | 'text' | 'csv' | (string & {});
    /**
     * If true, does not show links
     *
     * @default false
     */
    silent?: boolean;
    /**
     * The output verbosity
     *
     * @default "error"
     */
    verbosity?: string;
    /**
     * By default, requests made by linkinator do not time out (or follow the settings of the OS). This option (in milliseconds) will fail requests after the configured amount of time.
     *
     * @default 0
     */
    timeout?: number;
    /**
     * Automatically parse and scan markdown if scanning from a location on disk.
     *
     * @default false
     */
    markdown?: boolean;
    /**
     * When scanning a locally directory, customize the location on disk where the server is started. Defaults to the path passed in path.
     *
     * @default "./"
     */
    serverRoot?: string;
    /**
     * Automatically serve a static file listing page when serving a directory. Defaults to false.
     *
     * @default false
     */
    directoryListing?: boolean;
    /**
     * Automatically retry requests that respond with an HTTP 429, and include a retry-after header. The RetryConfig option is a placeholder for fine-grained controls to be implemented at a later time, and is only included here to signal forward-compatibility.
     */
    retry?:
      | boolean
      | {
          [k: string]: unknown | undefined;
        };
    /**
     * Automatically retry requests that return 5xx or unknown response.
     */
    retryErrors?: boolean;
    /**
     * How many times should an error be retried?
     */
    retryErrorsCount?: number;
    /**
     * Random jitter applied to error retry.
     */
    retryErrorsJitter?: number;
    /**
     * Rewrite URLs before checking them.
     */
    urlRewriteExpressions?: {
      pattern: string;
      replacement: string;
      [k: string]: unknown | undefined;
    }[];
    /**
     * User agent to send with each request.
     */
    userAgent?: string;
    /**
     * Additional HTTP headers in Name:value format.
     */
    header?: string[];
    /**
     * Follow redirects, warn when following them, or report them as broken links.
     *
     * @default "allow"
     */
    redirects?: 'allow' | 'warn' | 'error';
    /**
     * Choose how to handle links that use HTTP instead of HTTPS.
     *
     * @default "off"
     */
    requireHttps?: 'off' | 'warn' | 'error';
    /**
     * Map HTTP status codes or patterns such as 4xx to actions. Exact matches take precedence.
     */
    statusCodes?: {
      [k: string]: 'ok' | 'warn' | 'skip' | 'error' | undefined;
    };
    /**
     * Override statusCodes entries using CODE:ACTION pairs, for example 403:warn.
     */
    statusCode?: string | string[];
    /**
     * Regular expression to match URLs before checking them.
     */
    urlRewriteSearch?: string;
    /**
     * Replacement for matches of urlRewriteSearch.
     */
    urlRewriteReplace?: string;
    [k: string]: unknown | undefined;
  };
