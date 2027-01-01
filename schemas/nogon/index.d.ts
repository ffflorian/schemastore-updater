/* eslint-disable */

/**
 * Configuration file for Nogon (formerly Hister), a self-hosted browsing history search engine. Unknown keys are rejected.
 */
export interface NogonConfiguration {
  /**
   * General application settings.
   */
  app?: {
    /**
     * Directory where Nogon stores its data, including the index, rules, and secret key.
     */
    directory?: string;
    /**
     * Main title shown on the web UI home page.
     *
     * @default "Nogon"
     */
    title?: string;
    /**
     * Secondary title shown below the main title on the web UI home page. Set it to an empty string to hide it.
     *
     * @default "Your own search engine"
     */
    subtitle?: string;
    /**
     * Default web UI color scheme. Supported values are automatic, dark, and light. Choose a personal theme in My preferences or under Appearance in the navigation menu.
     *
     * @default "automatic"
     */
    color_scheme?: 'automatic' | 'light' | 'dark';
    /**
     * Maximum number of characters in search result text snippets and semantic previews, excluding highlighting and ellipses. Must be positive. Web changes apply immediately; reload or restart after editing the file. No reindexing is needed.
     *
     * @default 300
     */
    snippet_length?: number;
    /**
     * Fallback web search URL. Use {query} as the placeholder for the search term.
     *
     * @default "https://google.com/search?q={query}"
     */
    search_url?: string;
    /**
     * Optional access token for securing the API. See the Access Token section below.
     */
    access_token?: string;
    /**
     * Enables multiple user mode. See the User Handling documentation for details.
     *
     * @default false
     */
    user_handling?: boolean;
    /**
     * Allows unauthenticated users to search public documents, use API docs, MCP search, previews, and file serving. Requires access_token or user_handling.
     *
     * @default false
     */
    public?: boolean;
    /**
     * Log verbosity. Supported values are error, warning, info, debug, and trace. The err and warn aliases are also accepted.
     *
     * @default "info"
     */
    log_level?: 'error' | 'err' | 'warning' | 'warn' | 'info' | 'debug' | 'trace';
    /**
     * Path to a log file. Nogon creates or appends to this file instead of writing logs to standard error.
     */
    log_file?: string;
    /**
     * Log output format. Text emits colored human readable lines. JSON emits one object per entry for log aggregators.
     *
     * @default "text"
     */
    log_format?: 'text' | 'json';
    /**
     * Logs full URLs including query strings and fragments. By default, query strings and fragments are stripped from logged URLs; enabling this can disclose session tokens, OAuth codes and states, API keys, and previewed document URLs in logs.
     *
     * @default false
     */
    log_full_urls?: boolean;
    /**
     * Enables verbose SQL query logging.
     *
     * @default false
     */
    debug_sql?: boolean;
    /**
     * Sets the default for opening Search and History results in a new tab. Each person can change it in My preferences or the search Actions menu.
     *
     * @default false
     */
    open_results_on_new_tab?: boolean;
    /**
     * Sets the default for Show suggestions. Each person can change it in My preferences or the search Actions menu.
     *
     * @default false
     */
    show_suggestions?: boolean;
    /**
     * Redirects to the configured search_url when a query returns no results. Disable it to remain within Nogon.
     *
     * @default true
     */
    redirect_on_no_results?: boolean;
    /**
     * Includes extractor option definitions in the extractor API response so clients can display configuration details.
     *
     * @default false
     */
    display_extractor_config?: boolean;
    /**
     * Disables the preview panel and prevents HTML storage. See the Disable Previews section below.
     *
     * @default false
     */
    disable_previews?: boolean;
    /**
     * Serves the Go runtime profiling endpoints under /debug/pprof, behind the same authentication as the rest of the API.
     *
     * @default false
     */
    profiler?: boolean;
  };
  /**
   * Web server settings.
   */
  server?: {
    /**
     * Host and port to listen on, or unix:/absolute/path for a Unix socket. Use [::]:4433 or 0.0.0.0:4433 to listen on all interfaces.
     *
     * @default "127.0.0.1:4433"
     */
    address?: string;
    /**
     * Public URL of the Nogon instance. Required when listening on all interfaces or a Unix socket. It must match how you access Nogon.
     */
    base_url?: string;
    /**
     * SQLite filename relative to app.directory or a PostgreSQL DSN. See Database Backends below.
     *
     * @default "db.sqlite3"
     */
    database?: string;
    /**
     * Maximum request size in MiB for document uploads, PDF uploads, and batches. For PDFs, the limit includes the encoded content. Import clients use this value to keep submitted batches within the server limit.
     *
     * @default 40
     */
    max_batch_body_size?: number;
    /**
     * Authenticates users by a header set by a trusted authentication proxy and automatically enables user handling. Unsafe without an authentication proxy and protection against direct access. See Reverse Proxy Authentication below.
     */
    proxy_auth_header?: string;
    /**
     * Optional map of OAuth or OIDC provider configurations. See OAuth below.
     */
    oauth?: {
      /**
       * OAuthEntry holds configuration for a single OAuth 2.0 / OIDC provider.
       */
      github?: {
        /**
         * OAuth application client ID issued by the provider.
         */
        client_id: string;
        /**
         * OAuth application client secret issued by the provider.
         */
        client_secret?: string;
        /**
         * OIDC discovery URL. For OIDC, either set this or configure auth_url, token_url, and userinfo_url directly.
         */
        configuration_url?: string;
        /**
         * Overrides the provider authorization endpoint. Required for OIDC when configuration_url is not set. Optional for GitHub and Google.
         */
        auth_url?: string;
        /**
         * Overrides the provider token endpoint. Required for OIDC when configuration_url is not set. Optional for GitHub and Google.
         */
        token_url?: string;
        /**
         * Overrides the OIDC user information endpoint. Required when configuration_url is not set or its discovery response does not provide this endpoint.
         */
        userinfo_url?: string;
        /**
         * Additional OAuth scopes to request. Provider defaults are always included.
         */
        scopes?: string[];
        /**
         * Disables S256 PKCE for this provider. Use only for older providers that reject PKCE parameters.
         */
        disable_pkce?: boolean;
        /**
         * OIDC only. UserInfo claim used to match a Nogon account, such as sub. Empty uses email for compatibility. See OIDC Account Identity before changing this for existing accounts.
         */
        identity_claim?: string;
        /**
         * OIDC only. Membership in any listed group grants administrator access. When configured, each OIDC login also removes administrator access from nonmembers.
         */
        admin_groups?: string[];
        /**
         * OIDC only. Exact UserInfo claim name containing group memberships. Used when admin_groups is configured. Empty uses groups.
         */
        groups_claim?: string;
      };
      /**
       * OAuthEntry holds configuration for a single OAuth 2.0 / OIDC provider.
       */
      google?: {
        /**
         * OAuth application client ID issued by the provider.
         */
        client_id: string;
        /**
         * OAuth application client secret issued by the provider.
         */
        client_secret?: string;
        /**
         * OIDC discovery URL. For OIDC, either set this or configure auth_url, token_url, and userinfo_url directly.
         */
        configuration_url?: string;
        /**
         * Overrides the provider authorization endpoint. Required for OIDC when configuration_url is not set. Optional for GitHub and Google.
         */
        auth_url?: string;
        /**
         * Overrides the provider token endpoint. Required for OIDC when configuration_url is not set. Optional for GitHub and Google.
         */
        token_url?: string;
        /**
         * Overrides the OIDC user information endpoint. Required when configuration_url is not set or its discovery response does not provide this endpoint.
         */
        userinfo_url?: string;
        /**
         * Additional OAuth scopes to request. Provider defaults are always included.
         */
        scopes?: string[];
        /**
         * Disables S256 PKCE for this provider. Use only for older providers that reject PKCE parameters.
         */
        disable_pkce?: boolean;
        /**
         * OIDC only. UserInfo claim used to match a Nogon account, such as sub. Empty uses email for compatibility. See OIDC Account Identity before changing this for existing accounts.
         */
        identity_claim?: string;
        /**
         * OIDC only. Membership in any listed group grants administrator access. When configured, each OIDC login also removes administrator access from nonmembers.
         */
        admin_groups?: string[];
        /**
         * OIDC only. Exact UserInfo claim name containing group memberships. Used when admin_groups is configured. Empty uses groups.
         */
        groups_claim?: string;
      };
      /**
       * OAuthEntry holds configuration for a single OAuth 2.0 / OIDC provider.
       */
      oidc?: {
        /**
         * OAuth application client ID issued by the provider.
         */
        client_id: string;
        /**
         * OAuth application client secret issued by the provider.
         */
        client_secret?: string;
        /**
         * OIDC discovery URL. For OIDC, either set this or configure auth_url, token_url, and userinfo_url directly.
         */
        configuration_url?: string;
        /**
         * Overrides the provider authorization endpoint. Required for OIDC when configuration_url is not set. Optional for GitHub and Google.
         */
        auth_url?: string;
        /**
         * Overrides the provider token endpoint. Required for OIDC when configuration_url is not set. Optional for GitHub and Google.
         */
        token_url?: string;
        /**
         * Overrides the OIDC user information endpoint. Required when configuration_url is not set or its discovery response does not provide this endpoint.
         */
        userinfo_url?: string;
        /**
         * Additional OAuth scopes to request. Provider defaults are always included.
         */
        scopes?: string[];
        /**
         * Disables S256 PKCE for this provider. Use only for older providers that reject PKCE parameters.
         */
        disable_pkce?: boolean;
        /**
         * OIDC only. UserInfo claim used to match a Nogon account, such as sub. Empty uses email for compatibility. See OIDC Account Identity before changing this for existing accounts.
         */
        identity_claim?: string;
        /**
         * OIDC only. Membership in any listed group grants administrator access. When configured, each OIDC login also removes administrator access from nonmembers.
         */
        admin_groups?: string[];
        /**
         * OIDC only. Exact UserInfo claim name containing group memberships. Used when admin_groups is configured. Empty uses groups.
         */
        groups_claim?: string;
      };
    };
    /**
     * Disables password login. OAuth and token based API access remain accepted. In multiple user mode, a token must belong to a user.
     *
     * @default false
     */
    oauth_only?: boolean;
    /**
     * Exposes Prometheus metrics at /metrics under the configured base URL. Uses token authentication when configured and requires an administrator in multiple user mode. See Monitoring for setup and metric definitions.
     *
     * @default false
     */
    metrics?: boolean;
    /**
     * Includes the running Nogon version in the public /api/config response without authentication. Disabled by default. See Monitoring for setup.
     *
     * @default false
     */
    expose_version?: boolean;
  };
  /**
   * Indexing settings.
   */
  indexer?: {
    /**
     * Enables automatic language detection for newly processed documents. Existing documents remain searchable; reindex to apply the setting to them.
     *
     * @default true
     */
    detect_languages?: boolean;
    /**
     * Keeps common words such as for and your searchable. Changing this setting requires reindexing.
     *
     * @default false
     */
    keep_stopwords?: boolean;
    /**
     * List of local directories to index. See Local Directory Indexing below.
     *
     * Items: Local directory to index.
     */
    directories?: {
      /**
       * Directory path to index. Paths beginning with ~/ are expanded to the home directory.
       */
      path: string;
      /**
       * Label applied automatically to every file indexed from this directory.
       */
      label?: string;
      /**
       * Only indexes files with these extensions, without the dot. For example: ["txt", "md"].
       */
      filetypes?: string[];
      /**
       * Only indexes filenames matching at least one glob pattern. For example: ["doc_*", "README*"].
       */
      patterns?: string[];
      /**
       * Skips filenames matching any listed glob pattern. For example: ["*secret*", "*.tmp"].
       */
      excludes?: string[];
      /**
       * Includes hidden files, hidden directories, and common dependency or cache directories. Explicit excludes still apply.
       */
      include_hidden?: boolean;
      /**
       * Automatically removes a file from the index when it is deleted or renamed.
       */
      delete_on_remove?: boolean;
      /**
       * Username that owns files in this directory. Leave it empty for global access.
       */
      user?: string;
    }[];
    /**
     * Maximum file size in megabytes to index. Larger files are skipped.
     *
     * @default 1
     */
    max_file_size_mb?: number;
    /**
     * Limits automatic detection to at least two distinct supported languages. Regional codes and aliases count as the same language. Leave empty to consider all supported languages. A shorter list can reduce memory use, but content in other languages may be misidentified.
     */
    languages?: [
      NogonConfigurationIndexerLanguagesItem,
      NogonConfigurationIndexerLanguagesItem,
      ...NogonConfigurationIndexerLanguagesItem[]
    ];
    /**
     * Use low (the default) to reduce memory use, or high to improve detection of short text at the cost of more memory. Very short or unclear text can remain unknown in either mode.
     *
     * @default "low"
     */
    language_detection_accuracy?: 'low' | 'high';
    /**
     * PDF text extraction settings.
     */
    pdf_parser?: {
      /**
       * Optional PDF parser executable. Reads PDF bytes from standard input and writes plain UTF 8 text to standard output. See File Types for setup and examples.
       */
      command?: string;
      /**
       * Arguments passed literally to the PDF parser command. Requires pdf_parser.command. Each argument is a separate list entry.
       */
      args?: string[];
      /**
       * Maximum time in seconds for an external PDF parser command. Must be positive.
       *
       * @default 30
       */
      timeout?: number;
      /**
       * Reader for future PDFs. Choose builtin, configured for the existing command, or a profile name. Editable in Instance settings.
       */
      selected?: string;
      /**
       * Named external PDF parsers offered in Instance settings. Start each name with a lowercase letter or digit. Names can also contain underscores and hyphens. The names builtin and configured are reserved.
       */
      profiles?: {
        /**
         * PDFParserCommand is an operator supplied executable and its literal arguments.
         */
        [k: string]:
          | {
              /**
               * Executable used to extract PDF text.
               */
              command?: string;
              /**
               * Literal arguments passed to the command.
               */
              args?: string[];
            }
          | undefined;
      };
    };
  };
  /**
   * Crawler settings.
   */
  crawler?: {
    /**
     * Request timeout in seconds.
     *
     * @default 5
     */
    timeout?: number;
    /**
     * Seconds to wait between requests to avoid overloading target servers.
     *
     * @default 0
     */
    delay?: number;
    /**
     * Scraping backend. Supported values are http, chromedp, and bidi.
     *
     * @default "http"
     */
    backend?: 'http' | 'chromedp' | 'bidi';
    /**
     * Options for the selected backend. See Crawler Backend Options below.
     */
    backend_options?: {
      /**
       * Seconds to wait after page load before capturing HTML for pages that rely on JavaScript rendering.
       *
       * @default 0
       */
      capture_delay?: number;
      /**
       * bidi backend: Hostname or IP address of the browser WebDriver BiDi endpoint.
       *
       * @default "127.0.0.1"
       */
      host?: string;
      /**
       * bidi backend: Port of the browser WebDriver BiDi endpoint.
       *
       * @default 9222
       */
      port?: number;
      /**
       * bidi backend: Full WebSocket URL. When set, host and port are ignored.
       */
      socket?: string;
      /**
       * chromedp backend: Path to the Chrome or Chromium binary.
       */
      exec_path?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * HTTP or SOCKS5 proxy URL used by every crawler backend.
     */
    proxy?: string;
    /**
     * Custom User Agent header sent with every request.
     */
    user_agent?: string;
    /**
     * Extra HTTP headers sent with every request.
     */
    headers?: {
      /**
       * Header value.
       */
      [k: string]: string | undefined;
    };
    /**
     * Cookies sent with every request. See Crawler Cookies below.
     *
     * Items: Cookie sent with crawler requests.
     *
     * @maxItems 128
     */
    cookies?: {
      /**
       * Cookie name.
       */
      name: string;
      /**
       * Cookie value.
       */
      value: string;
      /**
       * Domain to which the cookie applies, such as example.com.
       */
      domain: string;
      /**
       * Cookie path.
       */
      path?: string;
    }[];
    /**
     * Disables robots.txt compliance during crawling.
     *
     * @default false
     */
    no_robots?: boolean;
  };
  /**
   * Optional vector similarity search settings.
   */
  semantic_search?: {
    /**
     * Enables semantic search. All other semantic search settings are ignored when this is disabled.
     *
     * @default false
     */
    enable?: boolean;
    /**
     * URL of the OpenAI compatible embeddings endpoint. This URL is visible in settings. Put credentials in api_key or headers, not in the URL.
     *
     * @default "http://localhost:11434/v1/embeddings"
     */
    embedding_endpoint?: string;
    /**
     * Model name passed in each embedding request. It must match a model served by the endpoint.
     *
     * @default "qwen3-embedding:8b"
     */
    embedding_model?: string;
    /**
     * Maximum seconds allowed for one embedding request. Values below one use the default of 300 seconds.
     *
     * @default 300
     */
    embedding_timeout?: number;
    /**
     * Optional API key sent as an Authorization bearer token. Hosted providers commonly require it.
     */
    api_key?: string;
    /**
     * Optional HTTP headers added to every embedding request for proxies or custom authentication.
     */
    headers?: {
      /**
       * Header value.
       */
      [k: string]: string | undefined;
    };
    /**
     * Requested vector dimensionality. The selected embedding model and endpoint must support this output size. Nogon limits PostgreSQL vector storage to 2000 dimensions.
     *
     * @default 2000
     */
    dimensions?: number;
    /**
     * Approximate token budget for each embedding input. Nogon reserves five percent as headroom, giving the default a budget of 486 tokens, and also splits unusually long unbroken text. Models count tokens differently; endpoint rejections trigger another retry with smaller chunks.
     *
     * @default 512
     */
    max_context_length?: number;
    /**
     * Approximate token allowance shared between consecutive chunks while preserving structural boundaries.
     *
     * @default 64
     */
    chunk_overlap?: number;
    /**
     * Maximum chunks sent in one request. Smaller batches keep local endpoints responsive and let long documents make incremental progress. Values below one use the default of eight.
     *
     * @default 8
     */
    max_embedding_batch_size?: number;
    /**
     * Text prepended to every search query. Many embedding models use distinct query and document prefixes for better recall.
     *
     * @default "query: "
     */
    query_prefix?: string;
    /**
     * Text prepended to every document chunk. Set it according to the convention expected by the embedding model.
     */
    document_prefix?: string;
    /**
     * Minimum cosine similarity required for a semantic chunk to be included in the results.
     *
     * @default 0.1
     */
    similarity_threshold?: number;
    /**
     * Maximum number of semantic hits retrieved for each query.
     *
     * @default 50
     */
    result_limit?: number;
    /**
     * Default weight of semantic scores when ranking results. Zero ranks by keyword score. One ranks by semantic similarity.
     *
     * @default 0.4
     */
    semantic_weight?: number;
    /**
     * Maximum embedding workers and simultaneous indexing requests to the endpoint. Query requests have a separate limit. Values below one use the default of two.
     *
     * @default 2
     */
    max_embedding_concurrency?: number;
    /**
     * Maximum seconds allowed for query slot acquisition, the embedding request, and retries combined. On timeout, the search returns its keyword results. This does not bound keyword retrieval or vector lookup. Increase it for slow hardware or model startup. Values below one use the default of two seconds; an earlier caller deadline or embedding_timeout still applies.
     *
     * @default 2
     */
    query_embedding_timeout?: number;
    /**
     * Maximum simultaneous query embedding requests, independent of indexing. Values below one use the default of one. Total endpoint concurrency can reach the sum of both limits. Separate slots bypass the local indexing queue but do not reserve capacity or priority on the embedding server.
     *
     * @default 1
     */
    max_query_embedding_concurrency?: number;
  };
  /**
   * Keyboard shortcuts.
   */
  hotkeys?: {
    /**
     * Web interface keyboard shortcuts. Keys are key combinations, values are actions.
     */
    web?: {
      [k: string]:
        | 'select_previous_result'
        | 'select_next_result'
        | 'focus_search_input'
        | 'open_result'
        | 'open_result_in_new_tab'
        | 'open_query_in_search_engine'
        | 'view_result_popup'
        | 'autocomplete'
        | 'show_hotkeys'
        | 'delete_result'
        | undefined;
    };
    /**
     * TUI keyboard shortcuts. The loader accepts this key, but values from `tui.yaml` replace it. Put TUI settings in `tui.yaml`.
     */
    tui?: {
      [k: string]: string | undefined;
    };
  };
  /**
   * Named regular expressions that block matching documents during subsequent indexing. Use lowercase names. Only listed patterns apply, including any defaults you retain. Existing documents are unchanged.
   */
  sensitive_content_patterns?: {
    /**
     * Regular expression.
     */
    [k: string]: string | undefined;
  };
  /**
   * Extractor enable switches and options described by the extractor registry.
   */
  extractors?: {
    /**
     * Extractor settings.
     */
    [k: string]:
      | {
          /**
           * Enable or disable the extractor. When omitted, the extractor uses its own default.
           */
          enable?: boolean;
          /**
           * Extractor specific options.
           */
          options?: {
            [k: string]: unknown | undefined;
          };
        }
      | undefined;
  };
  /**
   * TUI settings. The loader accepts this key, but values from `tui.yaml` replace it. Put TUI settings in `tui.yaml`.
   */
  tui?: {
    dark_theme?: string;
    light_theme?: string;
    color_scheme?: string;
    themes_dir?: string;
  };
}

export type NogonConfigurationIndexerLanguagesItem =
  | 'ar'
  | 'bg'
  | 'ca'
  | 'da'
  | 'de'
  | 'el'
  | 'en'
  | 'es'
  | 'eu'
  | 'fa'
  | 'fi'
  | 'fr'
  | 'ga'
  | 'hi'
  | 'hr'
  | 'hu'
  | 'hy'
  | 'id'
  | 'it'
  | 'ja'
  | 'ko'
  | 'nb'
  | 'nl'
  | 'pl'
  | 'pt'
  | 'ro'
  | 'ru'
  | 'sv'
  | 'tr'
  | 'zh';
