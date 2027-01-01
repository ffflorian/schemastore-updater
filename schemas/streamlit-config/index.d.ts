/* eslint-disable */

/**
 * Level of logging for Streamlit's internal logger
 */
export type LogLevel = 'error' | 'warning' | 'info' | 'debug';
/**
 * Controls whether uncaught app exceptions and deprecation warnings are displayed in the browser
 */
export type ShowErrorDetails = 'full' | 'stacktrace' | 'type' | 'none';
/**
 * Change the visibility of items in the toolbar, options menu, and settings dialog (top right of the app)
 */
export type ToolbarMode = 'auto' | 'developer' | 'viewer' | 'minimal';
/**
 * Controls whether to show external help links (Google, ChatGPT) in error displays. "auto" shows them only on localhost.
 */
export type ShowErrorLinks = 'auto' | true | false;
/**
 * Controls how 'options' widgets (radio, selectbox, multiselect) coerce Enum members. This is particularly useful when Enum classes are redefined during script reruns. 'off' disables coercion completely, 'nameOnly' allows coercion when member names match, and 'nameAndValue' requires both member names and values to match for coercion.
 */
export type EnumCoercion = 'off' | 'nameOnly' | 'nameAndValue';
/**
 * Change the type of file watcher used by Streamlit, or turn it off completely. 'auto' attempts to use watchdog module and falls back to polling, 'watchdog' forces watchdog module, 'poll' forces polling, 'none' disables file watching.
 */
export type FileWatcherType = 'auto' | 'watchdog' | 'poll' | 'none';
/**
 * Maximum combined serialized size of all in-memory @st.cache_data entries across functions and sessions. Use a string such as "2gb" or "500mb"; 0 disables the limit.
 */
export type MaxCacheDataSize = string | 0;
/**
 * Controls the SameSite attribute of the cookie Streamlit uses for Cross-Site Request Forgery (XSRF) protection.
 */
export type XSRFCookieSameSite = 'lax' | 'strict' | 'none';
/**
 * The preset Streamlit theme that your custom theme inherits from. Can be either 'light' or 'dark'.
 */
export type BaseTheme = 'light' | 'dark';
/**
 * A CSS color: a hex string such as "#ff4b4b", an rgb() or hsl() string, or a color name
 */
export type Color = string;
/**
 * The font family for all text, except code blocks. Can be 'sans-serif', 'serif', 'monospace', a custom font family value, or a comma-separated list of these for fallbacks
 */
export type Font = 'sans-serif' | 'serif' | 'monospace' | (string & {});
/**
 * An array of fonts to use in your app. Each font is a dictionary with attributes like family, url, weight, style, and unicodeRange
 */
export type FontFaces = FontFace[];
/**
 * Font sizes for h1-h6 headings. Can be a single value or array of up to 6 values in pixels or rem
 */
export type ThemeHeadingFontSizes =
  | FontSize
  | (
      | []
      | [FontSize]
      | [FontSize, FontSize]
      | [FontSize, FontSize, FontSize]
      | [FontSize, FontSize, FontSize, FontSize]
      | [FontSize, FontSize, FontSize, FontSize, FontSize]
      | [FontSize, FontSize, FontSize, FontSize, FontSize, FontSize]
    );
export type FontSize = string;
/**
 * Font weights for h1-h6 headings. Can be a single value or array of up to 6 values between 100 and 900
 */
export type ThemeHeadingFontWeights =
  | FontWeight
  | (
      | []
      | [FontWeight]
      | [FontWeight, FontWeight]
      | [FontWeight, FontWeight, FontWeight]
      | [FontWeight, FontWeight, FontWeight, FontWeight]
      | [FontWeight, FontWeight, FontWeight, FontWeight, FontWeight]
      | [FontWeight, FontWeight, FontWeight, FontWeight, FontWeight, FontWeight]
    );
export type FontWeight = number;
export type Radius = 'none' | 'small' | 'medium' | 'large' | 'full' | (string & {});
export type ChartCategoricalColors = Color[];
/**
 * An array of exactly ten colors to use for sequential or continuous chart data in Plotly, Altair, and Vega-Lite charts
 */
export type ThemeChartSequentialColors = [Color, Color, Color, Color, Color, Color, Color, Color, Color, Color];
/**
 * One or more font sizes for h1-h6 headings in the sidebar
 */
export type ThemeSidebarHeadingFontSizes =
  | FontSize
  | (
      | [FontSize]
      | [FontSize, FontSize]
      | [FontSize, FontSize, FontSize]
      | [FontSize, FontSize, FontSize, FontSize]
      | [FontSize, FontSize, FontSize, FontSize, FontSize]
      | [FontSize, FontSize, FontSize, FontSize, FontSize, FontSize]
    );
/**
 * One or more font weights for h1-h6 headings in the sidebar
 */
export type ThemeSidebarHeadingFontWeights =
  | FontWeight
  | (
      | [FontWeight]
      | [FontWeight, FontWeight]
      | [FontWeight, FontWeight, FontWeight]
      | [FontWeight, FontWeight, FontWeight, FontWeight]
      | [FontWeight, FontWeight, FontWeight, FontWeight, FontWeight]
      | [FontWeight, FontWeight, FontWeight, FontWeight, FontWeight, FontWeight]
    );
/**
 * An array of ten colors to use for sequential or continuous chart data.
 */
export type ThemeSidebarChartSequentialColors = Color[];
/**
 * An array of ten colors to use for diverging chart data.
 */
export type ChartDivergingColors = Color[];
/**
 * Font sizes for h1-h6 headings. Can be a single value or array of up to 6 values in pixels or rem
 */
export type ThemeModeHeadingFontSizes =
  | FontSize
  | (
      | []
      | [FontSize]
      | [FontSize, FontSize]
      | [FontSize, FontSize, FontSize]
      | [FontSize, FontSize, FontSize, FontSize]
      | [FontSize, FontSize, FontSize, FontSize, FontSize]
      | [FontSize, FontSize, FontSize, FontSize, FontSize, FontSize]
    );
/**
 * Font weights for h1-h6 headings. Can be a single value or array of up to 6 values between 100 and 900
 */
export type ThemeModeHeadingFontWeights =
  | FontWeight
  | (
      | []
      | [FontWeight]
      | [FontWeight, FontWeight]
      | [FontWeight, FontWeight, FontWeight]
      | [FontWeight, FontWeight, FontWeight, FontWeight]
      | [FontWeight, FontWeight, FontWeight, FontWeight, FontWeight]
      | [FontWeight, FontWeight, FontWeight, FontWeight, FontWeight, FontWeight]
    );
/**
 * An array of exactly ten colors to use for sequential or continuous chart data in Plotly, Altair, and Vega-Lite charts
 */
export type ThemeModeChartSequentialColors = [Color, Color, Color, Color, Color, Color, Color, Color, Color, Color];

/**
 * Schema for Streamlit configuration files that define settings for your working directory or global development environment
 */
export interface JSONSchemaForStreamlitConfigTomlFiles {
  global?: Global;
  logger?: Logger;
  client?: Client;
  runner?: Runner;
  server?: Server;
  browser?: Browser;
  mapbox?: Mapbox;
  theme?: Theme;
  secrets?: Secrets;
  [k: string]: unknown | undefined;
}
/**
 * Global configuration options for Streamlit
 */
export interface Global {
  /**
   * By default, Streamlit displays a warning when a user sets both a widget default value in the function defining the widget and a widget value via the widget's key in st.session_state. If you'd like to turn off this warning, set this to True.
   *
   * @default false
   */
  disableWidgetStateDuplicationWarning?: boolean;
  /**
   * If True, will show a warning when you run a Streamlit-enabled script via 'python my_script.py'.
   *
   * @default true
   */
  showWarningOnDirectExecution?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for Streamlit's internal logger
 */
export interface Logger {
  /**
   * @default "info"
   */
  level?: LogLevel;
  /**
   * String format for logging messages. If logger.datetimeFormat is set, logger messages will default to '%(asctime)s.%(msecs)03d %(message)s'. See Python's documentation for available attributes.
   *
   * @default "%(asctime)s %(message)s"
   */
  messageFormat?: string;
  [k: string]: unknown | undefined;
}
/**
 * Client-side configuration options
 */
export interface Client {
  /**
   * @default "full"
   */
  showErrorDetails?: ShowErrorDetails;
  /**
   * @default "auto"
   */
  toolbarMode?: ToolbarMode;
  /**
   * Controls whether to display the default sidebar page navigation in a multi-page app. This only applies when app's pages are defined by the 'pages/' directory.
   *
   * @default true
   */
  showSidebarNavigation?: boolean;
  /**
   * When true, hides the built-in controls for exporting data from components that support it: - Hides the CSV download button for st.dataframe, st.data_editor, and chart table views.
   *
   * @default false
   */
  disableDataExport?: boolean;
  /**
   * @default "auto"
   */
  showErrorLinks?: ShowErrorLinks;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for Streamlit's script runner
 */
export interface Runner {
  /**
   * Allows you to type a variable or string by itself in a single line of Python code to write it to the app.
   *
   * @default true
   */
  magicEnabled?: boolean;
  /**
   * Handle script rerun requests immediately, rather than waiting for script execution to reach a yield point. This makes Streamlit much more responsive to user interaction, but it can lead to race conditions in apps that mutate session_state data outside of explicit session_state assignment statements.
   *
   * @default true
   */
  fastReruns?: boolean;
  /**
   * Raise an exception after adding unserializable data to Session State. Some execution environments may require serializing all data in Session State, so it may be useful to detect incompatibility during development, or when the execution environment will stop supporting it in the future.
   *
   * @default false
   */
  enforceSerializableSessionState?: boolean;
  /**
   * @default "nameOnly"
   */
  enumCoercion?: EnumCoercion;
  /**
   * Multiplier applied to a cached function's ttl to set the hard-expiration bound for refresh_mode="background". Must be greater than 1.
   *
   * @default 2
   */
  cacheBackgroundRefreshTTLMultiplier?: number;
  /**
   * Escape hatch for an app whose @st.cache_data / @st.cache_resource cache returns the wrong value for a large pandas, polars, or numpy object.
   *
   * @default 0
   */
  cacheHashSeed?: number;
  /**
   * Default time to live, in seconds, for st.connection when its ttl argument is omitted entirely.
   */
  connectionDefaultTTL?: number;
  /**
   * Maximum number of parallel fragment worker threads per script run.
   */
  parallelMaxWorkers?: number;
  [k: string]: unknown | undefined;
}
/**
 * Server configuration options for Streamlit
 */
export interface Server {
  /**
   * List of directories to watch for changes. By default, Streamlit watches files in the current working directory and its subdirectories. Use this option to specify additional directories to watch. Paths must be absolute.
   *
   * @default []
   */
  folderWatchList?: string[];
  /**
   * List of directories to ignore for changes. By default, Streamlit watches files in the current working directory and its subdirectories. Use this option to specify exceptions within watched directories. Paths can be absolute or relative to the current working directory.
   *
   * @default []
   */
  folderWatchBlacklist?: string[];
  /**
   * @default "auto"
   */
  fileWatcherType?: FileWatcherType;
  /**
   * Symmetric key used to produce signed cookies. If deploying on multiple replicas, this should be set to the same value across all replicas to ensure they all share the same secret.
   */
  cookieSecret?: string;
  /**
   * If false, will attempt to open a browser window on start. Default is false unless on a Linux box where DISPLAY is unset, or running in the Streamlit Atom plugin.
   *
   * @default false
   */
  headless?: boolean;
  /**
   * Whether to show a terminal prompt for the user's email address when they run Streamlit (locally) for the first time. If server.headless=True, Streamlit will not show this prompt.
   *
   * @default true
   */
  showEmailPrompt?: boolean;
  /**
   * Automatically rerun script when the file is modified on disk.
   *
   * @default false
   */
  runOnSave?: boolean;
  /**
   * The address where the server will listen for client and browser connections. If set, the server will only be accessible from this address, and not from any aliases (like localhost).
   */
  address?: string;
  /**
   * The port where the server will listen for browser connections.
   *
   * @default 8501
   */
  port?: number;
  /**
   * The base path for the URL where Streamlit should be served from.
   *
   * @default ""
   */
  baseUrlPath?: string;
  /**
   * Enables support for Cross-Origin Resource Sharing (CORS) protection, for added security. If XSRF protection is enabled and CORS protection is disabled at the same time, Streamlit will enable them both instead.
   *
   * @default true
   */
  enableCORS?: boolean;
  /**
   * If CORS protection is enabled, use this option to set a list of allowed origins that the Streamlit server will accept traffic from. This config option does nothing if CORS protection is disabled.
   *
   * @default []
   */
  corsAllowedOrigins?: string[];
  /**
   * Enables support for Cross-Site Request Forgery (XSRF) protection, for added security. If XSRF protection is enabled and CORS protection is disabled at the same time, Streamlit will enable them both instead.
   *
   * @default true
   */
  enableXsrfProtection?: boolean;
  /**
   * Max size, in megabytes, for files uploaded with the file_uploader.
   *
   * @default 200
   */
  maxUploadSize?: number;
  /**
   * Max size, in megabytes, of messages that can be sent via the WebSocket connection.
   *
   * @default 200
   */
  maxMessageSize?: number;
  /**
   * Enables support for websocket compression.
   *
   * @default false
   */
  enableWebsocketCompression?: boolean;
  /**
   * Enable serving files from a 'static' directory in the running app's directory.
   *
   * @default false
   */
  enableStaticServing?: boolean;
  /**
   * TTL in seconds for sessions whose websockets have been disconnected. The server may choose to clean up session state, uploaded files, etc for a given session with no active websocket connection at any point after this time has passed.
   *
   * @default 120
   */
  disconnectedSessionTTL?: number;
  /**
   * SSL Certificate File
   *
   * Server certificate file for connecting via HTTPS. Must be set at the same time as 'server.sslKeyFile'. DO NOT USE THIS OPTION IN A PRODUCTION ENVIRONMENT. It has not gone through security audits or performance tests. For the production environment, we recommend performing SSL termination by the load balancer or the reverse proxy.
   */
  sslCertFile?: string;
  /**
   * Cryptographic key file for connecting via HTTPS. Must be set at the same time as 'server.sslCertFile'. DO NOT USE THIS OPTION IN A PRODUCTION ENVIRONMENT. It has not gone through security audits or performance tests. For the production environment, we recommend performing SSL termination by the load balancer or the reverse proxy.
   */
  sslKeyFile?: string;
  /**
   * Maximum number of agent API sessions the server holds at once.
   *
   * @default 100
   */
  agentMaxSessions?: number;
  /**
   * Maximum number of rows an agent API response includes inline in the `data.preview` of a table or chart: `st.dataframe`, `st.data_editor`, `st.table`, and Vega-Lite charts (`st.altair_chart`, `st.vega_lite_chart`, and built-in charts such as `st.line_chart`).
   *
   * @default 100
   */
  agentPreviewRows?: number;
  /**
   * TTL in seconds for idle agent API sessions.
   *
   * @default 900
   */
  agentSessionTTL?: number;
  /**
   * Maximum number of seconds an agent API request waits for the app to finish running, including any reruns it triggers, before returning `wait_timed_out`.
   *
   * @default 30
   */
  agentWaitTimeout?: number;
  /**
   * Allow-list of hostnames for incoming WebSocket connections. Use it to protect against DNS rebinding attacks. Supports a leading "*." for subdomains, or "*" for any host.
   *
   * @default []
   */
  allowedHosts?: string[];
  /**
   * Enable the agent API, which lets a non-browser client drive the app over HTTP at `/_stcore/agent/interact`, or as a remote MCP server at `/_stcore/agent/mcp`.
   *
   * @default false
   */
  enableAgentApi?: boolean;
  /**
   * If True, Streamlit will use a recursive object graph traversal to calculate memory usage statistics for the /_stcore/metrics endpoint.
   *
   * @default false
   */
  enableExpensiveMemoryStats?: boolean;
  maxCacheDataSize?: MaxCacheDataSize;
  /**
   * @default {}
   */
  trustedUserHeaders?: TrustedUserHeaders;
  /**
   * The interval (in seconds) at which the server pings the client to keep the websocket connection alive.
   */
  websocketPingInterval?: number;
  /**
   * Whether to add the Partitioned attribute to the cookie Streamlit uses for Cross-Site Request Forgery (XSRF) protection.
   *
   * @default false
   */
  xsrfCookiePartitioned?: boolean;
  /**
   * @default "lax"
   */
  xsrfCookieSameSite?: XSRFCookieSameSite;
  [k: string]: unknown | undefined;
}
/**
 * HTTP headers to embed in st.user. Maps each header name to the st.user key to store its value under.
 */
export interface TrustedUserHeaders {
  [k: string]: string | undefined;
}
/**
 * Browser configuration options for Streamlit
 */
export interface Browser {
  /**
   * Address to connect to when opening browser
   *
   * @default "localhost"
   */
  serverAddress?: string;
  /**
   * Whether to send usage statistics to Streamlit
   *
   * @default true
   */
  gatherUsageStats?: boolean;
  /**
   * Port where users should point their browsers to connect to the app. This is used to set the correct URL for XSRF protection, show the URL on the terminal, and open the browser automatically. This option is for advanced use cases - to change the port of your app, use server.Port instead. Defaults to whatever value is set in server.port.
   *
   * @default 8501
   */
  serverPort?: number;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for Mapbox integration (DEPRECATED)
 * @deprecated
 */
export interface Mapbox {
  /**
   * Mapbox API token for displaying maps. DEPRECATED: Use MAPBOX_API_KEY environment variable or PyDeck's api_keys argument instead. This option will be removed on or after 2026-05-01.
   *
   * @default ""
   */
  token?: string;
  [k: string]: unknown | undefined;
}
/**
 * Theme configuration for Streamlit apps
 */
export interface Theme {
  base?: BaseTheme;
  /**
   * Primary accent color for interactive elements
   */
  primaryColor?: Color;
  /**
   * Background color of the app
   */
  backgroundColor?: Color;
  /**
   * Background color used for most interactive widgets
   */
  secondaryBackgroundColor?: Color;
  /**
   * Color used for almost all text
   */
  textColor?: Color;
  /**
   * Color used for all links
   */
  linkColor?: Color;
  /**
   * Whether or not links should be displayed with an underline
   */
  linkUnderline?: boolean;
  /**
   * Background color used for code blocks
   */
  codeBackgroundColor?: Color;
  /**
   * The font family for all text, except code blocks. Can be 'sans-serif', 'serif', 'monospace', a custom font family value, or a comma-separated list of these for fallbacks
   */
  font?: Font;
  fontFaces?: FontFaces;
  /**
   * The root font size in pixels for the app. Must be a positive integer. Defaults to 16px if not set
   *
   * @default 16
   */
  baseFontSize?: number;
  /**
   * The root font weight for the app.
   *
   * @default 400
   */
  baseFontWeight?: number;
  /**
   * The font family to use for headings. Can be 'sans-serif', 'serif', 'monospace', a custom font family value, or a comma-separated list for fallbacks. Uses theme.font if not set
   */
  headingFont?: Font;
  headingFontSizes?: ThemeHeadingFontSizes;
  headingFontWeights?: ThemeHeadingFontWeights;
  /**
   * The font family to use for code (monospace) in the sidebar. Can be 'sans-serif', 'serif', 'monospace', a custom font family value, or a comma-separated list for fallbacks
   */
  codeFont?: Font;
  /**
   * The font size for code blocks and code text in pixels or rem. Defaults to 0.875rem if not set
   */
  codeFontSize?: FontSize;
  /**
   * The font weight for code blocks and code text.
   */
  codeFontWeight?: FontWeight;
  /**
   * The radius used as basis for the corners of most UI elements
   */
  baseRadius?: Radius;
  /**
   * The radius used as basis for the corners of buttons. Uses theme.baseRadius if not set
   */
  buttonRadius?: Radius;
  /**
   * The color of the border around elements
   */
  borderColor?: Color;
  /**
   * The color of the border around dataframes and tables. Uses theme.borderColor if not set
   */
  dataframeBorderColor?: Color;
  /**
   * The background color of the dataframe's header. Uses a mix of theme.backgroundColor and theme.secondaryBackgroundColor if not set
   */
  dataframeHeaderBackgroundColor?: Color;
  /**
   * Whether to show a border around input widgets
   */
  showWidgetBorder?: boolean;
  /**
   * Whether to show a vertical separator between the sidebar and the main content area
   */
  showSidebarBorder?: boolean;
  /**
   * An array of colors to use for categorical chart data in Plotly, Altair, and Vega-Lite charts
   */
  chartCategoricalColors?: ChartCategoricalColors;
  chartSequentialColors?: ThemeChartSequentialColors;
  sidebar?: ThemeSidebar;
  /**
   * Red color used in the basic color palette.
   */
  redColor?: Color;
  /**
   * Orange color used in the basic color palette.
   */
  orangeColor?: Color;
  /**
   * Yellow color used in the basic color palette.
   */
  yellowColor?: Color;
  /**
   * Blue color used in the basic color palette.
   */
  blueColor?: Color;
  /**
   * Green color used in the basic color palette.
   */
  greenColor?: Color;
  /**
   * Violet color used in the basic color palette.
   */
  violetColor?: Color;
  /**
   * Gray color used in the basic color palette.
   */
  grayColor?: Color;
  /**
   * Red background color used in the basic color palette.
   */
  redBackgroundColor?: Color;
  /**
   * Orange background color used for the basic color palette.
   */
  orangeBackgroundColor?: Color;
  /**
   * Yellow background color used for the basic color palette.
   */
  yellowBackgroundColor?: Color;
  /**
   * Blue background color used for the basic color palette.
   */
  blueBackgroundColor?: Color;
  /**
   * Green background color used for the basic color palette.
   */
  greenBackgroundColor?: Color;
  /**
   * Violet background color used for the basic color palette.
   */
  violetBackgroundColor?: Color;
  /**
   * Gray background color used for the basic color palette.
   */
  grayBackgroundColor?: Color;
  /**
   * Red text color used for the basic color palette.
   */
  redTextColor?: Color;
  /**
   * Orange text color used for the basic color palette.
   */
  orangeTextColor?: Color;
  /**
   * Yellow text color used for the basic color palette.
   */
  yellowTextColor?: Color;
  /**
   * Blue text color used for the basic color palette.
   */
  blueTextColor?: Color;
  /**
   * Green text color used for the basic color palette.
   */
  greenTextColor?: Color;
  /**
   * Violet text color used for the basic color palette.
   */
  violetTextColor?: Color;
  /**
   * Gray text color used for the basic color palette.
   */
  grayTextColor?: Color;
  /**
   * Text color used for code blocks.
   */
  codeTextColor?: Color;
  /**
   * The font size for st.metric value text.
   */
  metricValueFontSize?: FontSize;
  /**
   * The font weight for st.metric value text.
   */
  metricValueFontWeight?: FontWeight;
  /**
   * The gap under the header to the first widget in the main content area or sidebar. Use a quoted string in rem or px, for example "1rem" or "16px".
   */
  paddingTop?: string;
  /**
   * The aesthetic bottom inset after the last widget in the main content area or sidebar. Use a quoted string in rem or px, for example "1rem" or "16px".
   */
  paddingBottom?: string;
  /**
   * The text color of the dataframe's header.
   */
  dataframeHeaderTextColor?: Color;
  chartDivergingColors?: ChartDivergingColors;
  /**
   * Theme options for light mode
   */
  light?: ThemeMode;
  /**
   * Theme options for dark mode
   */
  dark?: ThemeMode;
  [k: string]: unknown | undefined;
}
export interface FontFace {
  /**
   * The font family name
   */
  family: string;
  /**
   * URL or path to the font file
   */
  url: string;
  /**
   * Font weight (e.g. '400', '700')
   */
  weight?: string;
  /**
   * Font style (e.g. 'normal', 'italic')
   */
  style?: string;
  /**
   * Unicode range for the font
   */
  unicodeRange?: string;
  [k: string]: unknown | undefined;
}
/**
 * Theme configuration specifically for the sidebar
 */
export interface ThemeSidebar {
  /**
   * Primary accent color for sidebar elements
   */
  primaryColor?: Color;
  /**
   * Background color of the sidebar
   */
  backgroundColor?: Color;
  /**
   * Background color used for most interactive widgets in the sidebar
   */
  secondaryBackgroundColor?: Color;
  /**
   * Color used for almost all text in the sidebar
   */
  textColor?: Color;
  /**
   * Color used for all links in the sidebar
   */
  linkColor?: Color;
  /**
   * Whether or not links should be displayed with an underline in the sidebar
   */
  linkUnderline?: boolean;
  /**
   * Background color used for code blocks in the sidebar
   */
  codeBackgroundColor?: Color;
  /**
   * The font family for all text in the sidebar, except code blocks
   */
  font?: Font;
  /**
   * The font family to use for headings in the sidebar. If this isn't set, Streamlit uses theme.font for headings
   */
  headingFont?: Font;
  headingFontSizes?: ThemeSidebarHeadingFontSizes;
  /**
   * @default [700,600,600,600,600,600]
   */
  headingFontWeights?: ThemeSidebarHeadingFontWeights;
  /**
   * The font family to use for code (monospace) in the sidebar
   */
  codeFont?: Font;
  /**
   * The font size (in pixels or rem) for code blocks and code text in the sidebar
   */
  codeFontSize?: FontSize;
  /**
   * The radius used as basis for the corners of most UI elements in the sidebar
   */
  baseRadius?: Radius;
  /**
   * The radius used as basis for the corners of buttons in the sidebar. If this isn't set, Streamlit uses theme.baseRadius instead
   */
  buttonRadius?: Radius;
  /**
   * The color of the border around elements in the sidebar. If this isn't set, Streamlit uses theme.borderColor instead
   */
  borderColor?: Color;
  /**
   * The color of the border around dataframes and tables in the sidebar. If this isn't set, Streamlit uses theme.borderColor instead
   */
  dataframeBorderColor?: Color;
  /**
   * The background color of the dataframe's header in the sidebar. If this isn't set, Streamlit uses a mix of theme.backgroundColor and theme.secondaryBackgroundColor
   */
  dataframeHeaderBackgroundColor?: Color;
  /**
   * Whether to show a border around input widgets in the sidebar
   */
  showWidgetBorder?: boolean;
  /**
   * Red color used in the basic color palette.
   */
  redColor?: Color;
  /**
   * Orange color used in the basic color palette.
   */
  orangeColor?: Color;
  /**
   * Yellow color used in the basic color palette.
   */
  yellowColor?: Color;
  /**
   * Blue color used in the basic color palette.
   */
  blueColor?: Color;
  /**
   * Green color used in the basic color palette.
   */
  greenColor?: Color;
  /**
   * Violet color used in the basic color palette.
   */
  violetColor?: Color;
  /**
   * Gray color used in the basic color palette.
   */
  grayColor?: Color;
  /**
   * Red background color used in the basic color palette.
   */
  redBackgroundColor?: Color;
  /**
   * Orange background color used for the basic color palette.
   */
  orangeBackgroundColor?: Color;
  /**
   * Yellow background color used for the basic color palette.
   */
  yellowBackgroundColor?: Color;
  /**
   * Blue background color used for the basic color palette.
   */
  blueBackgroundColor?: Color;
  /**
   * Green background color used for the basic color palette.
   */
  greenBackgroundColor?: Color;
  /**
   * Violet background color used for the basic color palette.
   */
  violetBackgroundColor?: Color;
  /**
   * Gray background color used for the basic color palette.
   */
  grayBackgroundColor?: Color;
  /**
   * Red text color used for the basic color palette.
   */
  redTextColor?: Color;
  /**
   * Orange text color used for the basic color palette.
   */
  orangeTextColor?: Color;
  /**
   * Yellow text color used for the basic color palette.
   */
  yellowTextColor?: Color;
  /**
   * Blue text color used for the basic color palette.
   */
  blueTextColor?: Color;
  /**
   * Green text color used for the basic color palette.
   */
  greenTextColor?: Color;
  /**
   * Violet text color used for the basic color palette.
   */
  violetTextColor?: Color;
  /**
   * Gray text color used for the basic color palette.
   */
  grayTextColor?: Color;
  /**
   * Text color used for code blocks.
   */
  codeTextColor?: Color;
  /**
   * The font weight for code blocks and code text.
   */
  codeFontWeight?: FontWeight;
  /**
   * The gap under the header to the first widget in the main content area or sidebar. Use a quoted string in rem or px, for example "1rem" or "16px".
   */
  paddingTop?: string;
  /**
   * The aesthetic bottom inset after the last widget in the main content area or sidebar. Use a quoted string in rem or px, for example "1rem" or "16px".
   */
  paddingBottom?: string;
  /**
   * The text color of the dataframe's header.
   */
  dataframeHeaderTextColor?: Color;
  /**
   * An array of colors to use for categorical chart data.
   */
  chartCategoricalColors?: ChartCategoricalColors;
  chartSequentialColors?: ThemeSidebarChartSequentialColors;
  chartDivergingColors?: ChartDivergingColors;
  [k: string]: unknown | undefined;
}
/**
 * Theme options that apply only in light or dark mode. Unset options inherit from [theme].
 */
export interface ThemeMode {
  /**
   * Primary accent color for interactive elements
   */
  primaryColor?: Color;
  /**
   * Background color of the app
   */
  backgroundColor?: Color;
  /**
   * Background color used for most interactive widgets
   */
  secondaryBackgroundColor?: Color;
  /**
   * Color used for almost all text
   */
  textColor?: Color;
  /**
   * Color used for all links
   */
  linkColor?: Color;
  /**
   * Whether or not links should be displayed with an underline
   */
  linkUnderline?: boolean;
  /**
   * Background color used for code blocks
   */
  codeBackgroundColor?: Color;
  /**
   * The font family for all text, except code blocks. Can be 'sans-serif', 'serif', 'monospace', a custom font family value, or a comma-separated list of these for fallbacks
   */
  font?: Font;
  /**
   * The font family to use for headings. Can be 'sans-serif', 'serif', 'monospace', a custom font family value, or a comma-separated list for fallbacks. Uses theme.font if not set
   */
  headingFont?: Font;
  headingFontSizes?: ThemeModeHeadingFontSizes;
  headingFontWeights?: ThemeModeHeadingFontWeights;
  /**
   * The font family to use for code (monospace) in the sidebar. Can be 'sans-serif', 'serif', 'monospace', a custom font family value, or a comma-separated list for fallbacks
   */
  codeFont?: Font;
  /**
   * The font size for code blocks and code text in pixels or rem. Defaults to 0.875rem if not set
   */
  codeFontSize?: FontSize;
  /**
   * The font weight for code blocks and code text.
   */
  codeFontWeight?: FontWeight;
  /**
   * The radius used as basis for the corners of most UI elements
   */
  baseRadius?: Radius;
  /**
   * The radius used as basis for the corners of buttons. Uses theme.baseRadius if not set
   */
  buttonRadius?: Radius;
  /**
   * The color of the border around elements
   */
  borderColor?: Color;
  /**
   * The color of the border around dataframes and tables. Uses theme.borderColor if not set
   */
  dataframeBorderColor?: Color;
  /**
   * The background color of the dataframe's header. Uses a mix of theme.backgroundColor and theme.secondaryBackgroundColor if not set
   */
  dataframeHeaderBackgroundColor?: Color;
  /**
   * Whether to show a border around input widgets
   */
  showWidgetBorder?: boolean;
  /**
   * An array of colors to use for categorical chart data in Plotly, Altair, and Vega-Lite charts
   */
  chartCategoricalColors?: ChartCategoricalColors;
  chartSequentialColors?: ThemeModeChartSequentialColors;
  sidebar?: ThemeSidebar;
  /**
   * Red color used in the basic color palette.
   */
  redColor?: Color;
  /**
   * Orange color used in the basic color palette.
   */
  orangeColor?: Color;
  /**
   * Yellow color used in the basic color palette.
   */
  yellowColor?: Color;
  /**
   * Blue color used in the basic color palette.
   */
  blueColor?: Color;
  /**
   * Green color used in the basic color palette.
   */
  greenColor?: Color;
  /**
   * Violet color used in the basic color palette.
   */
  violetColor?: Color;
  /**
   * Gray color used in the basic color palette.
   */
  grayColor?: Color;
  /**
   * Red background color used in the basic color palette.
   */
  redBackgroundColor?: Color;
  /**
   * Orange background color used for the basic color palette.
   */
  orangeBackgroundColor?: Color;
  /**
   * Yellow background color used for the basic color palette.
   */
  yellowBackgroundColor?: Color;
  /**
   * Blue background color used for the basic color palette.
   */
  blueBackgroundColor?: Color;
  /**
   * Green background color used for the basic color palette.
   */
  greenBackgroundColor?: Color;
  /**
   * Violet background color used for the basic color palette.
   */
  violetBackgroundColor?: Color;
  /**
   * Gray background color used for the basic color palette.
   */
  grayBackgroundColor?: Color;
  /**
   * Red text color used for the basic color palette.
   */
  redTextColor?: Color;
  /**
   * Orange text color used for the basic color palette.
   */
  orangeTextColor?: Color;
  /**
   * Yellow text color used for the basic color palette.
   */
  yellowTextColor?: Color;
  /**
   * Blue text color used for the basic color palette.
   */
  blueTextColor?: Color;
  /**
   * Green text color used for the basic color palette.
   */
  greenTextColor?: Color;
  /**
   * Violet text color used for the basic color palette.
   */
  violetTextColor?: Color;
  /**
   * Gray text color used for the basic color palette.
   */
  grayTextColor?: Color;
  /**
   * Text color used for code blocks.
   */
  codeTextColor?: Color;
  /**
   * The gap under the header to the first widget in the main content area or sidebar. Use a quoted string in rem or px, for example "1rem" or "16px".
   */
  paddingTop?: string;
  /**
   * The aesthetic bottom inset after the last widget in the main content area or sidebar. Use a quoted string in rem or px, for example "1rem" or "16px".
   */
  paddingBottom?: string;
  /**
   * The text color of the dataframe's header.
   */
  dataframeHeaderTextColor?: Color;
  chartDivergingColors?: ChartDivergingColors;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for Streamlit secrets management
 */
export interface Secrets {
  /**
   * List of locations where secrets are searched.
   *
   * An entry can be a path to a TOML file or directory path where Kubernetes style secrets are saved. Order is important, import is first to last, so secrets in later files will take precedence over earlier ones.
   */
  files?: string[];
  [k: string]: unknown | undefined;
}
