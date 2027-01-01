/* eslint-disable */

export type Duration = number | string;
export type HardwareProblemTemplate = string;
export type HostType =
  (string & {}) | 'win' | 'linux' | 'network' | 'oob' | 'storage' | 'aix' | 'hpux' | 'solaris' | 'tru64' | 'vmx';
export type LoggerLevel = 'all' | 'trace' | 'debug' | 'info' | 'warn' | 'error' | 'fatal' | 'off';
export type OutputDirectory = string;
export type Sequential = boolean;
/**
 * Forces a specific namespace for connectors that perform namespace auto-detection (Advanced).
 */
export type Namespace = string;
export type TransportProtocols = 'http' | 'https';

export interface HardwareSentryConfigurationFile {
  /**
   * Sets the collect period that Hardware Sentry uses to collects metrics from the monitored hosts (Default: 2m).
   *
   * @default "2m"
   */
  collectPeriod?: Duration;
  /**
   * Disables Hardware Sentry's alerts for all the monitored hosts (Default: false).
   *
   * @default false
   */
  disableAlerts?: boolean;
  /**
   * Sets the cycle that Hardware Sentry uses to perform discoveries and detect new components in your monitored environment. By default, Hardware Sentry runs a discovery after 30 collects.
   *
   * @default 30
   */
  discoveryCycle?: number;
  /**
   * Sets Hardware Sentry's internal Exporter configuration.
   */
  exporter?: {
    /**
     * Overrides Hardware Sentry's internal OTLP Exporter configuration.
     */
    otlp?: {
      /**
       * Sets Hardware Sentry's OTLP Exporter headers, such as the `Authorization` header used to authenticate the Exporter with the OTLP gRPC Receiver.
       */
      headers?: {
        [k: string]: unknown | undefined;
      };
      /**
       * Sets Hardware Sentry's OTLP Exporter trusted certificates file (Default: security/otel.crt).
       *
       * @default "security/otel.crt"
       */
      trustedCertificatesFile?: string;
      /**
       * Configures the OTLP Receiver endpoint (Default: https://localhost:4317).
       *
       * @default "https://localhost:4317"
       */
      endpoint?: string;
      [k: string]: unknown | undefined;
    } | null;
    [k: string]: unknown | undefined;
  };
  /**
   * Adds or overrides the attributes for all the monitored hosts. It is recommended to specify a different `site` label value for each OpenTelemetry Collector running the Hardware Sentry Agent.
   */
  extraLabels?: KeyValuePairVariables;
  /**
   * Adds additional static metrics to be exposed by Hardware Sentry.
   */
  extraMetrics?: {
    [k: string]: number | undefined;
  };
  /**
   * Overrides the default hardware problem template used to build the alert body for all the monitored hosts.
   */
  hardwareProblemTemplate?: HardwareProblemTemplate;
  /**
   * Configures the hosts to monitor.
   */
  hosts?: ((
    | {
        /**
         * Configures a new host to be monitored.
         */
        host: {
          /**
           * Configures the hostname of the host to be monitored.
           */
          hostname: string;
          /**
           * Configures the identifier of the host to be monitored (Optional). By default, the host identifier is the hostname property value.
           */
          id?: string;
          /**
           * Configures the type of the host to be monitored.
           */
          type: HostType;
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      }
    | {
        /**
         * Configures several hosts which share the same characteristics.
         */
        hostGroup: {
          /**
           * Configures the hostnames of the hosts to be monitored.
           */
          hostnames:
            | string[]
            | {
                /**
                 * Configures the hostname of the host to be monitored.
                 *
                 * This interface was referenced by `HardwareSentryConfigurationFile`'s JSON-Schema definition
                 * via the `patternProperty` "^[A-Za-z0-9.\-_:]+$".
                 */
                [k: string]:
                  | {
                      /**
                       * Adds or overrides the attributes of the monitored host.
                       */
                      extraLabels?: KeyValuePairVariables;
                      [k: string]: unknown | undefined;
                    }
                  | undefined;
              };
          /**
           * Configures the type of the hosts to be monitored.
           */
          type: HostType;
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      }
  ) & {
    /**
     * Sets the default collect period that Hardware Sentry uses to collects metrics from the monitored host (Default: 2m).
     *
     * @default "2m"
     */
    collectPeriod?: Duration;
    /**
     * Disables Hardware Sentry's alerts for the monitored host (Default: false).
     *
     * @default false
     */
    disableAlerts?: boolean;
    /**
     * Sets the cycle that Hardware Sentry uses to perform discoveries and detect new components for the specific host. By default, Hardware Sentry runs a discovery after 30 collects.
     *
     * @default 30
     */
    discoveryCycle?: number;
    /**
     * Sets the Connector(s) that must be excluded from the automatic detection.
     */
    excludedConnectors?: string[];
    /**
     * Adds or overrides the attributes of the monitored host.
     */
    extraLabels?: KeyValuePairVariables;
    /**
     * Overrides the default hardware problem template used to build the alert body for the monitored host.
     */
    hardwareProblemTemplate?: HardwareProblemTemplate;
    /**
     * Configures the HTTP protocol to access the host.
     */
    http?: {
      /**
       * Enables HTTPS to access the host (Default: true).
       *
       * @default true
       */
      https?: boolean;
      /**
       * Sets the password used to establish the connection with the host through the HTTP protocol.
       */
      password?: string;
      /**
       * Sets the HTTPS port number used to perform HTTP requests (Default: 443).
       *
       * @default 443
       */
      port?: number;
      /**
       * Sets how long until the HTTP request times out (Default: 120s).
       *
       * @default "120s"
       */
      timeout?: Duration;
      /**
       * Sets the username used to establish the connection with the host through the HTTP protocol.
       */
      username?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * Configures the IPMI protocol to access the host.
     */
    ipmi?: {
      /**
       * Sets the password used to establish the connection with the host through the IPMI protocol.
       */
      password?: string;
      /**
       * Sets how long until the IPMI request times out (Default: 120s).
       *
       * @default "120s"
       */
      timeout?: Duration;
      /**
       * Sets the username used to establish the connection with the host through the IPMI protocol.
       */
      username?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * Enables the debug mode of the core engine on the specific host (Default: off).
     *
     * @default "off"
     */
    loggerLevel?: LoggerLevel;
    /**
     * Sets how long until the engine's discovery and collect operations time out.
     */
    operationTimeout?: number;
    /**
     * Configures the OS Command protocol to access the host.
     */
    osCommand?: {
      /**
       * Sets the sudo command to be used for the host to be monitored (Default: sudo).
       *
       * @default "sudo"
       */
      sudoCommand?: string;
      /**
       * Sets how long until the local OS Command times out (Default: 120s).
       *
       * @default "120s"
       */
      timeout?: Duration;
      /**
       * Sets if sudo needs to be used for the local OS Command (Default: false).
       *
       * @default false
       */
      useSudo?: boolean;
      /**
       * Sets the list of commands for which sudo is required.
       */
      useSudoCommands?: string[];
      [k: string]: unknown | undefined;
    };
    /**
     * Sets the debug output directory for the monitored host. By default, the debug output file is saved in the `logs` directory under the Hardware Sentry's home directory.
     *
     * @default "logs"
     */
    outputDirectory?: OutputDirectory;
    /**
     * Sets the Connector(s) to use to monitor the host. No automatic detection will be performed.
     */
    selectedConnectors?: string[];
    /**
     * Forces all the network calls to be executed in sequential order for the monitored host - NOT RECOMMENDED (Default: false).
     *
     * @default false
     */
    sequential?: Sequential;
    /**
     * Configures the SNMP protocol to access the host.
     */
    snmp?: {
      /**
       * Sets the SNMP Community string to use to perform SNMP v1 queries (Default: public).
       *
       * @default "public"
       */
      community?: string;
      /**
       * SNMP v3 only - Sets the password to use for performing the SNMP query.
       */
      password?: string;
      /**
       * Sets the SNMP port number used to perform SNMP queries (Default: 161).
       *
       * @default 161
       */
      port?: number;
      /**
       * SNMP v3 only - Sets the type of encryption protocol.
       */
      privacy?: 'none' | 'aes' | 'des';
      /**
       * SNMP v3 only - Sets the password associated to the privacy protocol.
       */
      privacyPassword?: string;
      /**
       * Sets how long until the SNMP request times out (Default: 120s).
       *
       * @default "120s"
       */
      timeout?: Duration;
      /**
       * SNMP v3 only - Sets the username to use for performing the SNMP query.
       */
      username?: string;
      /**
       * Sets the version of the SNMP protocol (Default: v1).
       *
       * @default "v1"
       */
      version?: 'v1' | 'v2c' | 'v3-no-auth' | 'v3-md5' | 'v3-sha';
      [k: string]: unknown | undefined;
    };
    /**
     * Configures the SSH protocol to access the host.
     */
    ssh?: {
      /**
       * Sets the password to use for performing the SSH query.
       */
      password?: string;
      /**
       * Sets the private Key File to use to establish the connection to the host through the SSH protocol.
       */
      privateKey?: string;
      /**
       * Sets the sudo command to be used.
       *
       * @default "sudo"
       */
      sudoCommand?: string;
      /**
       * Sets how long until the command times out (Default: 120s).
       *
       * @default "120s"
       */
      timeout?: Duration;
      /**
       * Sets if sudo needs to be used for the SSH Command (Default: false).
       *
       * @default false
       */
      useSudo?: boolean;
      /**
       * Sets the list of commands for which sudo is required.
       */
      useSudoCommands?: string[];
      /**
       * Sets the username to use for performing the SSH query.
       */
      username?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * Configures the WBEM protocol to access the host.
     */
    wbem?: {
      namespace?: Namespace;
      /**
       * Sets the password used to establish the connection with the host through the WBEM protocol.
       */
      password?: string;
      /**
       * Sets the HTTPS port number used to perform WBEM queries (Default: 5989 for HTTPS or 5988 for HTTP).
       *
       * @default 5989
       */
      port?: number;
      /**
       * Sets the protocol used to access the host (Default: https).
       *
       * @default "https"
       */
      protocol?: TransportProtocols;
      /**
       * Sets how long until the WBEM request times out (Default: 120s).
       *
       * @default "120s"
       */
      timeout?: Duration;
      /**
       * Sets the username used to establish the connection with the host through the WBEM protocol.
       */
      username?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * Configures the WinRM protocol to access the host.
     */
    winrm?: {
      /**
       * Sets an ordered list of authentication schemes (Default: ["ntlm"]).
       *
       * @default ["ntlm"]
       */
      authentications?: ('ntlm' | 'kerberos')[];
      namespace?: Namespace;
      /**
       * Sets the password used to establish the connection with the host through the WinRM protocol.
       */
      password?: string;
      /**
       * Sets the port number used to perform WQL queries and commands (Default: 5985 for HTTP or 5986 for HTTPS).
       */
      port?: number;
      /**
       * Sets the protocol used to access the host (Default: http).
       *
       * @default "http"
       */
      protocol?: TransportProtocols;
      /**
       * Sets how long until the WinRM request times out (Default: 120s).
       *
       * @default "120s"
       */
      timeout?: Duration;
      /**
       * Sets the username used to establish the connection with the host through the WinRM protocol.
       */
      username?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * Configures the WMI protocol to access the host.
     */
    wmi?: {
      namespace?: Namespace;
      /**
       * Sets the password used to establish the connection with the host through the WMI protocol.
       */
      password?: string;
      /**
       * Sets how long until the WMI request times out (Default: 120s).
       *
       * @default "120s"
       */
      timeout?: Duration;
      /**
       * Sets the username used to establish the connection with the host through the WMI protocol.
       */
      username?: string;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  })[];
  /**
   * Sets the number of jobs that Hardware Sentry can run simultaneously (Default: 20).
   *
   * @default 20
   */
  jobPoolSize?: number;
  /**
   * Enables the debug mode of the core engine (Default: off).
   *
   * @default "off"
   */
  loggerLevel?: LoggerLevel;
  /**
   * Customizes the OpenTelemetry Collector sub-process.
   */
  otelCollector?: {
    /**
     * Overrides the OpenTelemetry Collector command line.
     */
    commandLine?: string[];
    /**
     * Configures the OpenTelemetry Collector environment variables.
     */
    environment?: KeyValuePairVariables;
    /**
     * Configures where to print the OpenTelemetry Collector's output (Default: log).
     *
     * @default "log"
     */
    output?: 'log' | 'console' | 'silent';
    /**
     * Configures the working directory of the OpenTelemetry Collector.
     */
    workingDir?: string;
    /**
     * Disables the OpenTelemetry Collector (Default: false).
     *
     * @default false
     */
    disabled?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Sets the debug output directory for all the monitored hosts. By default, the debug output files are saved in the `logs` directory under the Hardware Sentry's home directory.
   *
   * @default "logs"
   */
  outputDirectory?: OutputDirectory;
  /**
   * Displays the configured hostname in the Host Resource `host.name` attribute instead of the resolved FQDN (Default: false).
   *
   * @default false
   */
  resolveHostnameToFqdn?: boolean;
  /**
   * Forces all the network calls to be executed in sequential order for all the monitored hosts - NOT RECOMMENDED (Default: false).
   *
   * @default false
   */
  sequential?: Sequential;
}
export interface KeyValuePairVariables {
  [k: string]: number | string | boolean | undefined;
}
