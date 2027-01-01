/* eslint-disable */

/**
 * The protocols enabled on the endpoint.
 */
export type Protocols = 'None' | 'Http1' | 'Http2' | 'Http1AndHttp2' | 'Http3' | 'Http1AndHttp2AndHttp3';
/**
 * Specifies allowable SSL protocols. Defaults to 'None' which allows the operating system to choose the best protocol to use, and to block protocols that are not secure. Unless your app has a specific reason not to, you should use this default. Available in .NET 5 and later.
 */
export type SslProtocols = ('None' | 'Tls' | 'Tls11' | 'Tls12' | 'Tls13')[];
/**
 * Specifies the client certificate requirements for a HTTPS connection. Defaults to 'NoCertificate'. Available in .NET 5 and later.
 */
export type ClientCertificateMode = 'NoCertificate' | 'AllowCertificate' | 'RequireCertificate';
/**
 * Log level threshold.
 */
export type LogLevelThreshold = 'Trace' | 'Debug' | 'Information' | 'Warning' | 'Error' | 'Critical' | 'None';
/**
 * ASP.NET Core host filtering middleware configuration. Allowed hosts is a semicolon-delimited list of host names without port numbers. Requests without a matching host name will be refused. Host names may be prefixed with a '*.' wildcard, or use '*' to allow all hosts.
 */
export type AllowedHosts = string;
/**
 * .NET Assembly Name, without the file extension
 */
export type AssemblyName = string;
/**
 * Using section contains list of assemblies in which configuration methods. Can be required depending of the project type: See: https://github.com/serilog/serilog-settings-configuration#using-section-and-auto-discovery-of-configuration-assemblies
 */
export type ListOfAutoDiscoveryOfConfigurationAssemblies = AssemblyName[];
/**
 * Log level threshold.
 *
 * This interface was referenced by `SerilogAppSettings`'s JSON-Schema definition
 * via the `patternProperty` "^(?<SerilogLevelSwitcherName>\${0,1}[A-Za-z]+[A-Za-z0-9]*)$".
 */
export type LogLevel = 'Verbose' | 'Debug' | 'Information' | 'Warning' | 'Error' | 'Fatal' | 'Off';
/**
 * Minimum LogLevel Threshold. (Support dynamic reload if the underlying IConfigurationProvider supports it)
 */
export type MinimumLogLevelThreshold = LogLevel | DetailedLogLevel;
/**
 * A Serilog Log Level or a reference to a Log Level Switch name on `LevelSwitches` configuration.
 */
export type LogLevelOrLevelSwitchesName = LogLevel | (LevelSwitchesName & {});
/**
 * Log Level Switch string reference.
 */
export type LevelSwitchesName = string;
/**
 * This section defines Enriches that will be applied to log events.
 */
export type EnrichLogEventsEnriches =
  | [
      (
        | string
        | {
            [k: string]: unknown | undefined;
          }
        | null
      ) &
        (MethodName | ComplexMethodCallReference),
      ...((
        | string
        | {
            [k: string]: unknown | undefined;
          }
        | null
      ) &
        (MethodName | ComplexMethodCallReference))[]
    ]
  | string
  | {
      [k: string]:
        | ((
            | string
            | {
                [k: string]: unknown | undefined;
              }
            | null
          ) &
            (MethodName | ComplexMethodCallReference))
        | undefined;
    };
/**
 * A name referring to a C# Class method
 */
export type MethodName = string;
/**
 * This section defines Destructure.
 */
export type DestructureLogEventsDestructure =
  | [
      (
        | string
        | {
            [k: string]: unknown | undefined;
          }
        | null
      ) &
        (MethodName | ComplexMethodCallReference),
      ...((
        | string
        | {
            [k: string]: unknown | undefined;
          }
        | null
      ) &
        (MethodName | ComplexMethodCallReference))[]
    ]
  | string
  | {
      [k: string]:
        | ((
            | string
            | {
                [k: string]: unknown | undefined;
              }
            | null
          ) &
            (MethodName | ComplexMethodCallReference))
        | undefined;
    };
/**
 * This section defines filters that will be applied to log events.
 */
export type FilterLogEventsFilters =
  | [
      (
        | string
        | {
            [k: string]: unknown | undefined;
          }
        | null
      ) &
        (MethodName | ComplexMethodCallReference),
      ...((
        | string
        | {
            [k: string]: unknown | undefined;
          }
        | null
      ) &
        (MethodName | ComplexMethodCallReference))[]
    ]
  | string
  | {
      [k: string]:
        | ((
            | string
            | {
                [k: string]: unknown | undefined;
              }
            | null
          ) &
            (MethodName | ComplexMethodCallReference))
        | undefined;
    };
/**
 * This section configures the sinks that log events will be emitted to.
 */
export type WriteToConfigurationForLogDestination =
  | [
      (
        | string
        | {
            [k: string]: unknown | undefined;
          }
        | null
      ) &
        (MethodName | ComplexMethodCallReference),
      ...((
        | string
        | {
            [k: string]: unknown | undefined;
          }
        | null
      ) &
        (MethodName | ComplexMethodCallReference))[]
    ]
  | string
  | {
      [k: string]:
        | ((
            | string
            | {
                [k: string]: unknown | undefined;
              }
            | null
          ) &
            (MethodName | ComplexMethodCallReference))
        | undefined;
    };
/**
 * This section configures sinks for auditing, instead of regular (safe) logging. Obs: When auditing is used, exceptions from sinks and any intermediate filters propagate back to the caller.
 */
export type AuditToConfigurationForLogDestinationForAuditing =
  | [
      (
        | string
        | {
            [k: string]: unknown | undefined;
          }
        | null
      ) &
        (MethodName | ComplexMethodCallReference),
      ...((
        | string
        | {
            [k: string]: unknown | undefined;
          }
        | null
      ) &
        (MethodName | ComplexMethodCallReference))[]
    ]
  | string
  | {
      [k: string]:
        | ((
            | string
            | {
                [k: string]: unknown | undefined;
              }
            | null
          ) &
            (MethodName | ComplexMethodCallReference))
        | undefined;
    };
/**
 * This section defines Enriches that will be applied to log events.
 *
 * This interface was referenced by `SerilogAppSettings`'s JSON-Schema definition
 * via the `patternProperty` "^Enrich:((?<EnvironmentVariableName>[a-zA-Z_]\w*)|(?<ArrayIndex>\d*))$".
 */
export type SerilogAppSettingsLogEventsEnriches = (
  | string
  | {
      [k: string]: unknown | undefined;
    }
  | null
) &
  (MethodName | ComplexMethodCallReference);
/**
 * This section defines Destructure.
 *
 * This interface was referenced by `SerilogAppSettings`'s JSON-Schema definition
 * via the `patternProperty` "^Destructure:((?<EnvironmentVariableName>[a-zA-Z_]\w*)|(?<ArrayIndex>\d*))$".
 */
export type SerilogAppSettingsLogEventsDestructure = (
  | string
  | {
      [k: string]: unknown | undefined;
    }
  | null
) &
  (MethodName | ComplexMethodCallReference);
/**
 * This section defines filters that will be applied to log events.
 *
 * This interface was referenced by `SerilogAppSettings`'s JSON-Schema definition
 * via the `patternProperty` "^Filter:((?<EnvironmentVariableName>[a-zA-Z_]\w*)|(?<ArrayIndex>\d*))$".
 */
export type SerilogAppSettingsLogEventsFilters = (
  | string
  | {
      [k: string]: unknown | undefined;
    }
  | null
) &
  (MethodName | ComplexMethodCallReference);
/**
 * This section configures the sinks that log events will be emitted to.
 *
 * This interface was referenced by `SerilogAppSettings`'s JSON-Schema definition
 * via the `patternProperty` "^WriteTo:((?<EnvironmentVariableName>[a-zA-Z_]\w*)|(?<ArrayIndex>\d*))$".
 */
export type SerilogAppSettingsConfigurationForLogDestination = (
  | string
  | {
      [k: string]: unknown | undefined;
    }
  | null
) &
  (MethodName | ComplexMethodCallReference);
/**
 * This section configures sinks for auditing, instead of regular (safe) logging. Obs: When auditing is used, exceptions from sinks and any intermediate filters propagate back to the caller.
 *
 * This interface was referenced by `SerilogAppSettings`'s JSON-Schema definition
 * via the `patternProperty` "^AuditTo:((?<EnvironmentVariableName>[a-zA-Z_]\w*)|(?<ArrayIndex>\d*))$".
 */
export type SerilogAppSettingsConfigurationForLogDestinationForAuditing = (
  | string
  | {
      [k: string]: unknown | undefined;
    }
  | null
) &
  (MethodName | ComplexMethodCallReference);

export interface JSONSchemaASPNETCoreSAppsettingsJsonFile {
  Kestrel?: Kestrel;
  Logging?: LoggingOptions;
  AllowedHosts?: AllowedHosts;
  ConnectionStrings?: ConnectionStringOptions;
  WebOptimizer?: WebOptimizer;
  webOptimizer?: WebOptimizer;
  weboptimizer?: WebOptimizer;
  cdn?: CDN;
  Cdn?: CDN;
  pwa?: Pwa;
  PWA?: Pwa;
  Pwa?: Pwa;
  ElmahIo?: ElmahIo;
  Elmahio?: ElmahIo;
  elmahIo?: ElmahIo;
  elmahio?: ElmahIo;
  nlog?: NLogOptions;
  Nlog?: NLogOptions;
  NLog?: NLogOptions;
  Serilog?: SerilogAppSettings;
  serilog?: SerilogAppSettings;
  [k: string]: unknown | undefined;
}
/**
 * ASP.NET Core Kestrel server configuration.
 */
export interface Kestrel {
  Endpoints?: Endpoints;
  EndpointDefaults?: EndpointDefaults;
  Certificates?: Certificates;
  [k: string]: unknown | undefined;
}
/**
 * Endpoints that Kestrel listens to for network requests. Each endpoint has a name specified by its JSON property name.
 */
export interface Endpoints {
  [k: string]: EndpointOptions | undefined;
}
/**
 * Kestrel endpoint configuration.
 */
export interface EndpointOptions {
  /**
   * The scheme, host name, and port the endpoint will listen on. A Url is required.
   */
  Url: string;
  Protocols?: Protocols;
  SslProtocols?: SslProtocols;
  Certificate?: Certificate;
  /**
   * @default "NoCertificate"
   */
  ClientCertificateMode?: ClientCertificateMode;
  Sni?: SNI;
  [k: string]: unknown | undefined;
}
/**
 * Certificate configuration.
 */
export interface Certificate {
  /**
   * The certificate file path. If a file path is specified then the certificate will be loaded from the file system.
   */
  Path?: string;
  /**
   * The certificate key file path. Available in .NET 5 and later.
   */
  KeyPath?: string;
  /**
   * The certificate password used to access the private key.
   */
  Password?: string;
  /**
   * The certificate subject. If a subject is specified then the certificate will be loaded from the certificate store.
   */
  Subject?: string;
  /**
   * The certificate store name. Defaults to 'My'.
   *
   * @default "My"
   */
  Store?: string;
  /**
   * The certificate store location. Defaults to 'CurrentUser'.
   *
   * @default "CurrentUser"
   */
  Location?: 'LocalMachine' | 'CurrentUser';
  /**
   * A value indicating whether or not to load certificates that are considered invalid. Defaults to false.
   *
   * @default false
   */
  AllowInvalid?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Server Name Indication (SNI) configuration. This enables the mapping of client requested host names to certificates and other TLS settings. Wildcard names prefixed with '*.', as well as a top level '*' are supported. Available in .NET 5 and later.
 */
export interface SNI {
  [k: string]: SNIOptions | undefined;
}
/**
 * Endpoint SNI configuration.
 */
export interface SNIOptions {
  Protocols?: Protocols;
  SslProtocols?: SslProtocols;
  Certificate?: Certificate;
  /**
   * @default "NoCertificate"
   */
  ClientCertificateMode?: ClientCertificateMode;
  [k: string]: unknown | undefined;
}
/**
 * Default configuration applied to all endpoints. Named endpoint specific configuration overrides defaults.
 */
export interface EndpointDefaults {
  Protocols?: Protocols;
  SslProtocols?: SslProtocols;
  /**
   * @default "NoCertificate"
   */
  ClientCertificateMode?: ClientCertificateMode;
  [k: string]: unknown | undefined;
}
/**
 * Certificates that Kestrel uses with HTTPS endpoints. Each certificate has a name specified by its JSON property name. The 'Default' certificate is used by HTTPS endpoints that haven't specified a certificate.
 */
export interface Certificates {
  [k: string]: Certificate | undefined;
}
/**
 * Configuration for Microsoft.Extensions.Logging.
 */
export interface LoggingOptions {
  LogLevel?: LoggingLevelOptions;
  Console?: {
    LogLevel?: LoggingLevelOptions;
    /**
     * Name of the log message formatter to use. Defaults to 'simple'.
     *
     * @default "simple"
     */
    FormatterName?: string;
    FormatterOptions?: FormatterOptions;
    /**
     * The minimum level of messages are written to Console.Error.
     */
    LogToStandardErrorThreshold?: LogLevelThreshold;
    [k: string]: unknown | undefined;
  };
  EventSource?: {
    LogLevel?: LoggingLevelOptions;
    [k: string]: unknown | undefined;
  };
  Debug?: {
    LogLevel?: LoggingLevelOptions;
    [k: string]: unknown | undefined;
  };
  EventLog?: {
    LogLevel?: LoggingLevelOptions;
    [k: string]: unknown | undefined;
  };
  ElmahIo?: {
    LogLevel?: LoggingLevelOptions;
    [k: string]: unknown | undefined;
  };
  ElmahIoBreadcrumbs?: {
    LogLevel?: LoggingLevelOptions;
    [k: string]: unknown | undefined;
  };
  [k: string]:
    | ProviderLoggingSettings
    | LoggingLevelOptions
    | {
        LogLevel?: LoggingLevelOptions;
        /**
         * Name of the log message formatter to use. Defaults to 'simple'.
         *
         * @default "simple"
         */
        FormatterName?: string;
        FormatterOptions?: FormatterOptions;
        /**
         * The minimum level of messages are written to Console.Error.
         */
        LogToStandardErrorThreshold?: LogLevelThreshold;
        [k: string]: unknown | undefined;
      }
    | {
        LogLevel?: LoggingLevelOptions;
        [k: string]: unknown | undefined;
      }
    | undefined;
}
/**
 * Log level configurations used when creating logs. Only logs that exceeds its matching log level will be enabled. Each log level configuration has a category specified by its JSON property name. For more information about configuring log levels, see https://docs.microsoft.com/aspnet/core/fundamentals/logging/#configure-logging.
 */
export interface LoggingLevelOptions {
  [k: string]: LogLevelThreshold | undefined;
}
/**
 * Log message formatter options. Additional properties are available on the options depending on the configured formatter. The formatter is specified by FormatterName.
 */
export interface FormatterOptions {
  /**
   * Include scopes when true. Defaults to false.
   *
   * @default false
   */
  IncludeScopes?: boolean;
  /**
   * Format string used to format timestamp in logging messages. Defaults to null.
   */
  TimestampFormat?: string;
  /**
   * Indication whether or not UTC timezone should be used to for timestamps in logging messages. Defaults to false.
   *
   * @default false
   */
  UseUtcTimestamp?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Logging configuration for a provider. The provider name must match the configuration's JSON property property name.
 */
export interface ProviderLoggingSettings {
  LogLevel?: LoggingLevelOptions;
  [k: string]: unknown | undefined;
}
/**
 * Connection string configuration. Get connection strings with the IConfiguration.GetConnectionString(string) extension method.
 */
export interface ConnectionStringOptions {
  /**
   * Connection string configuration. Each connection string has a name specified by its JSON property name.
   */
  [k: string]: string | undefined;
}
/**
 * Settings for WebOptimizer.Core
 */
export interface WebOptimizer {
  /**
   * Determines if the "cache-control" HTTP headers should be set and if conditional GET (304) requests should be supported. This could be helpful to disable while in development mode.
   */
  enableCaching?: boolean;
  /**
   * Determines if `<script>` and `<link>` elements should point to the bundled path or a reference per source file should be created. This is helpful to disable when in development mode.
   *
   * @default true
   */
  enableTagHelperBundling?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Definitions for WebEssentials.AspNetCore.CdnTagHelpers
 */
export interface CDN {
  /**
   * An absolute URL used as a prefix for static resources
   */
  url?: string;
  /**
   * If true, injects a <link rel='dns-prefetch'> tag that speeds up DNS resolution to the CDN.
   *
   * @default true
   */
  prefetch?: boolean;
  [k: string]: unknown | undefined;
}
export interface Pwa {
  /**
   * The cache identifier of the service worker (can be any string). Change this property to force the service worker to reload in browsers.
   *
   * @default "v1.0"
   */
  cacheId?: string;
  /**
   * The route to the page to show when offline.
   *
   * @default "/offline.html"
   */
  offlineRoute?: string;
  /**
   * Determines if a script that registers the service worker should be injected into the bottom of the HTML page.
   *
   * @default true
   */
  registerServiceWorker?: boolean;
  /**
   * Determines if a meta tag that points to the web manifest should be inserted at the end of the head element.
   *
   * @default true
   */
  registerWebmanifest?: boolean;
  /**
   * A comma separated list of routes to pre-cache when service worker installs in the browser.
   *
   * @default ""
   */
  routesToPreCache?: string;
  /**
   * Selects one of the predefined service worker types.
   *
   * @default "cacheFirstSafe"
   */
  strategy?: 'cacheFirst' | 'cacheFirstSafe' | 'minimal' | 'networkFirst';
  [k: string]: unknown | undefined;
}
export interface ElmahIo {
  /**
   * An elmah.io API key with the Messages | Write permission.
   */
  ApiKey: string;
  /**
   * The Id of the elmah.io log to store messages in.
   */
  LogId: string;
  /**
   * An application name to put on all error messages.
   */
  Application?: string;
  /**
   * A list of HTTP status codes (besides 404) to log even though no exception is thrown.
   */
  HandledStatusCodesToLog?: number[];
  /**
   * Include log messages from Microsoft.Extensions.Logging as breadcrumbs.
   */
  TreatLoggingAsBreadcrumbs?: boolean;
  /**
   * The Id of the elmah.io heartbeat to notify.
   */
  HeartbeatId?: string;
  [k: string]: unknown | undefined;
}
/**
 * NLog configuration
 */
export interface NLogOptions {
  /**
   * Automatically reload the NLog configuration when notified that appsettings.json file has changed.
   *
   * @default false
   */
  autoReload?: boolean;
  /**
   * Throws an exception when there is a config error? If not set, then throwExceptions will be used for this setting.
   *
   * @default false
   */
  throwConfigExceptions?: boolean | null;
  /**
   * Throws an exception when there is an error. For unit testing only and advanced troubleshooting.
   *
   * @default false
   */
  throwExceptions?: boolean;
  /**
   * The minimal log level for the internal logger.
   *
   * @default "Off"
   */
  internalLogLevel?: 'Trace' | 'Debug' | 'Info' | 'Warn' | 'Error' | 'Fatal' | 'Off';
  /**
   * Write internal log to the specified filepath
   */
  internalLogFile?: string;
  /**
   * Write internal log to a console
   *
   * @default false
   */
  internalLogToConsole?: boolean;
  /**
   * Write internal log to a console with error stream
   *
   * @default false
   */
  internalLogToConsoleError?: boolean;
  /**
   * Log events below this threshold are not logged.
   *
   * @default "Off"
   */
  globalThreshold?: 'Trace' | 'Debug' | 'Info' | 'Warn' | 'Error' | 'Fatal' | 'Off';
  /**
   * Automatically call `LogFactory.Shutdown` on AppDomain.Unload or AppDomain.ProcessExit
   *
   * @default true
   */
  autoShutdown?: boolean;
  /**
   * Load NLog extension packages for additional targets and layouts
   *
   * @default []
   */
  extensions?: Extension[];
  variables?: Variables;
  /**
   * @default {}
   */
  targetDefaultWrapper?: DefaultWrapper;
  /**
   * @default {}
   */
  targets?: Targets;
  rules?: NLogRuleItem[] | Rules;
  [k: string]: unknown | undefined;
}
export interface Extension {
  /**
   * Assembly Name of the NLog extension package.
   */
  assembly?: string;
  /**
   * Appends prefix to all type-names loaded from the assembly
   *
   * @default ""
   */
  prefix?: string;
  /**
   * Absolute filepath to the Assembly-file of the NLog extension package.
   *
   * @default ""
   */
  assemblyFile?: string;
  [k: string]: unknown | undefined;
}
/**
 * Key-value pair of variables
 */
export interface Variables {
  [k: string]: number | string | boolean | undefined;
}
/**
 * Wrap all defined targets with this custom target wrapper.
 */
export interface DefaultWrapper {
  type: string;
  [k: string]: unknown | undefined;
}
export interface Targets {
  /**
   * Wrap all defined targets using AsyncWrapper with OverflowAction=Discard for better performance.
   */
  async?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Redirect LogEvents from matching Logger objects to specified targets
 */
export interface NLogRuleItem {
  /**
   * Match Logger objects based on their Logger-name. Can use wildcard characters ('*' or '?').
   */
  logger: string;
  /**
   * Rule identifier to allow rule lookup with Configuration.FindRuleByName and Configuration.RemoveRuleByName.
   */
  ruleName?: string;
  level?: 'Trace' | 'Debug' | 'Info' | 'Warn' | 'Error' | 'Fatal' | (string & {});
  /**
   * Comma separated list of levels that this rule matches.
   */
  levels?: string;
  minLevel?: 'Trace' | 'Debug' | 'Info' | 'Warn' | 'Error' | 'Fatal' | (string & {});
  maxLevel?: 'Trace' | 'Debug' | 'Info' | 'Warn' | 'Error' | 'Fatal' | (string & {});
  finalMinLevel?: 'Trace' | 'Debug' | 'Info' | 'Warn' | 'Error' | 'Fatal' | (string & {});
  /**
   * Name or names of a target - separated by comma. Remove this property for sending events to the blackhole.
   */
  writeTo?: string;
  /**
   * Ignore further rules if this one matches.
   *
   * @default false
   */
  final?: boolean;
  /**
   *
   *
   * @default true
   */
  enabled?: boolean;
  filters?: Filter1[] | Filter;
  /**
   * Default action if none of the filters match.
   *
   * @default "Ignore"
   */
  filterDefaultAction?: 'Neutral' | 'Log' | 'Ignore' | 'LogFinal' | 'IgnoreFinal';
  [k: string]: unknown | undefined;
}
export interface Filter1 {
  type: string;
  /**
   * Result action when filter matches logevent.
   *
   * @default "Neutral"
   */
  action?: 'Neutral' | 'Log' | 'Ignore' | 'LogFinal' | 'IgnoreFinal';
  [k: string]: unknown | undefined;
}
export interface Filter {
  [k: string]: unknown | undefined;
}
export interface Rules {
  [k: string]: NLogRuleItem | undefined;
}
/**
 * Serilog appSettings Configuration
 */
export interface SerilogAppSettings {
  /**
   * Pointer to the schema against which this document should be validated.
   */
  $schema?: string;
  Using?: ListOfAutoDiscoveryOfConfigurationAssemblies;
  LevelSwitches?: {
    [k: string]: LogLevel | undefined;
  };
  FilterSwitches?: {
    /**
     * This interface was referenced by `SerilogAppSettings`'s JSON-Schema definition
     * via the `patternProperty` "^(?<SerilogLevelSwitcherName>\${0,1}[A-Za-z]+[A-Za-z0-9]*)$".
     */
    [k: string]: string | undefined;
  };
  MinimumLevel?: MinimumLogLevelThreshold;
  Properties?: LogEventsProperties;
  Enrich?: EnrichLogEventsEnriches;
  Destructure?: DestructureLogEventsDestructure;
  Filter?: FilterLogEventsFilters;
  WriteTo?: WriteToConfigurationForLogDestination;
  AuditTo?: AuditToConfigurationForLogDestinationForAuditing;
  [k: string]:
    | SerilogAppSettingsLogEventsEnriches
    | SerilogAppSettingsLogEventsDestructure
    | SerilogAppSettingsLogEventsFilters
    | SerilogAppSettingsConfigurationForLogDestination
    | SerilogAppSettingsConfigurationForLogDestinationForAuditing
    | string
    | ListOfAutoDiscoveryOfConfigurationAssemblies
    | {
        [k: string]: LogLevel | undefined;
      }
    | {
        /**
         * This interface was referenced by `SerilogAppSettings`'s JSON-Schema definition
         * via the `patternProperty` "^(?<SerilogLevelSwitcherName>\${0,1}[A-Za-z]+[A-Za-z0-9]*)$".
         */
        [k: string]: string | undefined;
      }
    | MinimumLogLevelThreshold
    | LogEventsProperties
    | EnrichLogEventsEnriches
    | DestructureLogEventsDestructure
    | FilterLogEventsFilters
    | WriteToConfigurationForLogDestination
    | AuditToConfigurationForLogDestinationForAuditing
    | undefined;
}
/**
 * Detailed Log level threshold object. Allowing set log levels be overridden per logging source.
 */
export interface DetailedLogLevel {
  Default?: LogLevelOrLevelSwitchesName;
  ControlledBy?: LevelSwitchesName;
  Override?: LoggingSourceLogLevelObject;
}
/**
 * Set the Log level threshold or LevelSwitcher reference per Logging Source.
 */
export interface LoggingSourceLogLevelObject {
  [k: string]: LogLevelOrLevelSwitchesName | undefined;
}
/**
 * This section defines a static list of key-value pairs that will enrich log events.
 */
export interface LogEventsProperties {
  [k: string]: string | undefined;
}
export interface ComplexMethodCallReference {
  Name: MethodName;
  Args?: {
    /**
     * This interface was referenced by `ComplexMethodCallReference`'s JSON-Schema definition
     * via the `patternProperty` "^(?<CSharpMethodArgumentName>[a-zA-Z_]\w*)$".
     */
    [k: string]: unknown | undefined;
  };
}
