/* eslint-disable */

/**
 * A complete Vector configuration.
 */
export type Vector = {
  /**
   * API options.
   *
   * @default {"enabled":false,"address":"127.0.0.1:8686","playground":true}
   */
  api?: {
    /**
     * The network address to which the API should bind. If you're running
     * Vector in a Docker container, bind to `0.0.0.0`. Otherwise
     * the API will not be exposed outside the container.
     *
     * @default "127.0.0.1:8686"
     */
    address?: null | string;
    /**
     * Whether the GraphQL API is enabled for this Vector instance.
     *
     * @default false
     */
    enabled?: boolean;
    /**
     * Whether the endpoint for receiving and processing GraphQL queries is
     * enabled for the API. The endpoint is accessible via the `/graphql`
     * endpoint of the address set using the `bind` parameter.
     *
     * @default true
     */
    graphql?: boolean;
    /**
     * Whether the [GraphQL Playground](https://github.com/graphql/graphql-playground) is enabled
     * for the API. The Playground is accessible via the `/playground` endpoint
     * of the address set using the `bind` parameter. Note that the `playground`
     * endpoint will only be enabled if the `graphql` endpoint is also enabled.
     *
     * @default true
     */
    playground?: boolean;
  };
  /**
   * All configured enrichment tables.
   *
   * @default {}
   */
  enrichment_tables?: {
    /**
     * Fully resolved enrichment table component.
     */
    [k: string]:
      | ({
          /**
           * Configure output for component when generated with graph command
           *
           * @default {"node_attributes":{}}
           */
          graph?: ExtraGraphConfiguration;
          /**
           * Wildcards (`*`) are supported.
           *
           * See [configuration][configuration] for more info.
           *
           * [sources]: https://vector.dev/docs/reference/configuration/sources/
           * [transforms]: https://vector.dev/docs/reference/configuration/transforms/
           * [configuration]: https://vector.dev/docs/reference/configuration/
           *
           * @default []
           */
          inputs?: AListOfUpstreamSourceSourcesOrTransformTransformsIDs;
          [k: string]: unknown | undefined;
        } & ConfigurationOptionsForAnEnrichmentTableHttpsVectorDevDocsReferenceGlossaryEnrichmentTablesToBeUsedInARemapHttpsVectorDevDocsReferenceConfigurationTransformsRemapTransformCurrentlySupportedAre)
      | undefined;
  };
  /**
   * Healthcheck options.
   *
   * @default {"enabled":true,"require_healthy":false}
   */
  healthchecks?: {
    /**
     * Whether or not healthchecks are enabled for all sinks.
     *
     * Can be overridden on a per-sink basis.
     */
    enabled?: boolean;
    /**
     * Whether or not to require a sink to report as being healthy during startup.
     *
     * When enabled and a sink reports not being healthy, Vector will exit during start-up.
     *
     * Can be alternatively set, and overridden by, the `--require-healthy` command-line flag.
     */
    require_healthy?: boolean;
  };
  provider?: OptionalConfigurationProviderToUse;
  /**
   * @default {"enabled":false,"validation":false,"log_namespace":null}
   */
  schema?: SchemaOptions;
  /**
   * All configured secrets backends.
   *
   * @default {}
   */
  secret?: {
    [k: string]:
      | ConfigurationOptionsToRetrieveSecretsFromExternalBackendInOrderToAvoidStoringSecretsInPlaintextInVectorConfigMultipleBackendsCanBeConfiguredUseSECRETBackendNameSecretKeyToTellVectorToRetrieveTheSecretThisPlaceholderIsReplacedByTheSecretRetrievedFromTheRelevantBackend
      | undefined;
  };
  /**
   * All configured sinks.
   *
   * @default {}
   */
  sinks?: {
    [k: string]: VectorConfigSinkSinkOuterAllocStringString | undefined;
  };
  /**
   * All configured sources.
   *
   * @default {}
   */
  sources?: {
    [k: string]: VectorConfigSourceSourceOuter | undefined;
  };
  /**
   * All configured unit tests.
   *
   * Items: A unit test definition.
   *
   * @default []
   */
  tests?: {
    input?: InputAUnitTestInput;
    /**
     * @default []
     */
    inputs?: InputsAUnitTestInput;
    /**
     * The name of the unit test.
     */
    name: string;
    /**
     * A set of component outputs that should not have emitted any events.
     *
     * @default []
     */
    no_outputs_from?: string[];
    /**
     * @default []
     */
    outputs?: AUnitTestOutput;
  }[];
  /**
   * All configured transforms.
   *
   * @default {}
   */
  transforms?: {
    [k: string]: VectorConfigTransformTransformOuterAllocStringString | undefined;
  };
  [k: string]: unknown | undefined;
} & /**
 * Global configuration options.
 */
{
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how Vector handles event
   * acknowledgement.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * The half-life, in seconds, for the exponential weighted moving average (EWMA) of source
   * and transform buffer utilization metrics.
   *
   * This controls how quickly the `*_buffer_utilization_mean` gauges respond to new
   * observations. Longer half-lives retain more of the previous value, leading to slower
   * adjustments.
   *
   * - Lower values (< 1): Metrics update quickly but may be volatile
   * - Default (5): Balanced between responsiveness and stability
   * - Higher values (> 5): Smooth, stable metrics that update slowly
   *
   * Adjust based on whether you need fast detection of buffer issues (lower)
   * or want to see sustained trends without noise (higher).
   *
   * Must be greater than 0.
   */
  buffer_utilization_ewma_half_life_seconds?: number | null;
  /**
   * This is the directory where Vector will store any state data, such as disk buffers, file
   * checkpoints, and more.
   *
   * Vector must have write permissions to this directory.
   *
   * @default "/var/lib/vector/"
   */
  data_dir?: CoreOptionOptionStdPathPathBuf;
  /**
   * @default null
   */
  expire_metrics?: TheAmountOfTimeInSecondsThatInternalMetricsWillPersistAfterHavingNotBeenUpdatedBeforeTheyExpireAndAreRemoved;
  /**
   * This allows configuring different expiration intervals for different metric sets.
   * By default this is empty and any metric not matched by one of these sets will use
   * the global default value, defined using `expire_metrics_secs`.
   */
  expire_metrics_per_metric_set?:
    | {
        /**
         * The amount of time, in seconds, that internal metrics will persist after having not been
         * updated before they expire and are removed.
         *
         * Set this to a value larger than your `internal_metrics` scrape interval (default 5 minutes)
         * so that metrics live long enough to be emitted and captured.
         */
        expire_secs: number;
        /**
         * Labels to apply this expiration to. Ignores labels if not defined.
         *
         * @default null
         */
        labels?:
          | null
          /**
           * Checks that any of the provided matchers can be applied to given metric.
           */
          | {
              /**
               * List of matchers to check.
               */
              matchers: VectorCoreConfigMetricsExpirationMetricLabelMatcher[];
              /**
               * Checks that any of the provided matchers can be applied to given metric.
               */
              type: 'any';
              [k: string]: unknown | undefined;
            }
          /**
           * Checks that all of the provided matchers can be applied to given metric.
           */
          | {
              /**
               * List of matchers to check.
               */
              matchers: VectorCoreConfigMetricsExpirationMetricLabelMatcher[];
              /**
               * Checks that all of the provided matchers can be applied to given metric.
               */
              type: 'all';
              [k: string]: unknown | undefined;
            };
        /**
         * Metric name to apply this expiration to. Ignores metric name if not defined.
         *
         * @default null
         */
        name?:
          | null
          /**
           * Only considers exact name matches.
           */
          | {
              /**
               * Only considers exact name matches.
               */
              type: 'exact';
              /**
               * The exact metric name.
               */
              value: string;
              [k: string]: unknown | undefined;
            }
          /**
           * Compares metric name to the provided pattern.
           */
          | {
              /**
               * Pattern to compare to.
               */
              pattern: string;
              /**
               * Compares metric name to the provided pattern.
               */
              type: 'regex';
              [k: string]: unknown | undefined;
            };
      }[]
    | null;
  /**
   * The amount of time, in seconds, that internal metrics will persist after having not been
   * updated before they expire and are removed.
   *
   * Set this to a value larger than your `internal_metrics` scrape interval (default 5 minutes)
   * so metrics live long enough to be emitted and captured.
   */
  expire_metrics_secs?: number | null;
  /**
   * The alpha value for the exponential weighted moving average (EWMA) of transform latency
   * metrics.
   *
   * This controls how quickly the `component_latency_mean_seconds` gauge responds to new
   * observations. Values closer to 1.0 retain more of the previous value, leading to slower
   * adjustments. The default value of 0.9 is equivalent to a "half life" of 6-7 measurements.
   *
   * Must be between 0 and 1 exclusively (0 < alpha < 1).
   *
   * @default null
   */
  latency_ewma_alpha?: number | null;
  log_schema?: DefaultLogSchemaForAllEvents;
  /**
   * The interval, in seconds, at which the internal metrics cache for VRL is refreshed.
   * This must be set to be able to access metrics in VRL functions.
   *
   * Higher values lead to stale metric values from `get_vector_metric`,
   * `find_vector_metrics`, and `aggregate_vector_metrics` functions.
   *
   * @default null
   */
  metrics_storage_refresh_period?: number | null;
  /**
   * Configure to proxy traffic through an HTTP(S) proxy when making external requests.
   *
   * Similar to common proxy configuration convention, you can set different proxies
   * to use based on the type of traffic being proxied. You can also set specific hosts that
   * should not be proxied.
   *
   * @default {}
   */
  proxy?: ProxyConfiguration;
  /**
   * @default {"tags":{"emit_service":false,"emit_source":false}}
   */
  telemetry?: TelemetryOptions;
  /**
   * The time zone name may be any name in the [TZ database][tzdb] or `local` to indicate system
   * local time.
   *
   * Note that in Vector/VRL all timestamps are represented in UTC.
   *
   * [tzdb]: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones
   *
   * @default null
   */
  timezone?: CoreOptionOptionVrlCompilerDatetimeTimeZone;
  wildcard_matching?: SetWildcardMatchingModeForInputs;
  [k: string]: unknown | undefined;
};
/**
 * Wildcards (`*`) are supported.
 *
 * See [configuration][configuration] for more info.
 *
 * [sources]: https://vector.dev/docs/reference/configuration/sources/
 * [transforms]: https://vector.dev/docs/reference/configuration/transforms/
 * [configuration]: https://vector.dev/docs/reference/configuration/
 */
export type AListOfUpstreamSourceSourcesOrTransformTransformsIDs = string[];
/**
 * * [CSV](https://en.wikipedia.org/wiki/Comma-separated_values) files
 * * [MaxMind](https://www.maxmind.com/en/home) databases
 * * In-memory storage
 *
 * For the lookup in the enrichment tables to be as performant as possible, the data is indexed according
 * to the fields that are used in the search. Note that indices can only be created for fields for which an
 * exact match is used in the condition. For range searches, an index isn't used and the enrichment table
 * drops back to a sequential scan of the data. A sequential scan shouldn't impact performance
 * significantly provided that there are only a few possible rows returned by the exact matches in the
 * condition. We don't recommend using a condition that uses only date range searches.
 */
export type ConfigurationOptionsForAnEnrichmentTableHttpsVectorDevDocsReferenceGlossaryEnrichmentTablesToBeUsedInARemapHttpsVectorDevDocsReferenceConfigurationTransformsRemapTransformCurrentlySupportedAre =
  | (VectorEnrichmentTablesFileFileConfig & {
      /**
       * Exposes data from a static file as an enrichment table.
       */
      type: 'file';
      [k: string]: unknown | undefined;
    })
  | (VectorEnrichmentTablesMemoryConfigMemoryConfig & {
      /**
       * Exposes data from a memory cache as an enrichment table. The cache can be written to using
       * a sink.
       */
      type: 'memory';
      [k: string]: unknown | undefined;
    })
  | ExposesDataFromAMaxMindMaxmindGeoIP2Geoip2DatabaseAsAnEnrichmentTable
  | ExposesDataFromAMaxMindMaxmindDatabaseAsAnEnrichmentTable;
/**
 * A file path.
 */
export type StdlibPathBuf = string;
/**
 * An optional path that deserializes an empty string to `None`.
 */
export type VectorLookupLookupV2OptionalPathOptionalValuePath = string;
/**
 * [maxmind]: https://www.maxmind.com/
 * [geoip2]: https://www.maxmind.com/en/geoip2-databases
 */
export type ExposesDataFromAMaxMindMaxmindGeoIP2Geoip2DatabaseAsAnEnrichmentTable =
  VectorEnrichmentTablesGeoipGeoipConfig & {
    /**
     * Exposes data from a [MaxMind][maxmind] [GeoIP2][geoip2] database as an enrichment table.
     *
     * [maxmind]: https://www.maxmind.com/
     * [geoip2]: https://www.maxmind.com/en/geoip2-databases
     */
    type: 'geoip';
    [k: string]: unknown | undefined;
  };
/**
 * [maxmind]: https://www.maxmind.com/
 */
export type ExposesDataFromAMaxMindMaxmindDatabaseAsAnEnrichmentTable = VectorEnrichmentTablesMmdbMmdbConfig & {
  /**
   * Exposes data from a [MaxMind][maxmind] database as an enrichment table.
   *
   * [maxmind]: https://www.maxmind.com/
   */
  type: 'mmdb';
  [k: string]: unknown | undefined;
};
/**
 * Configuration providers allow sourcing configuration information from a source other than
 * the typical configuration files that must be passed to Vector.
 */
export type OptionalConfigurationProviderToUse =
  | null
  | (VectorProvidersHttpHttpConfig & {
      /**
       * HTTP.
       */
      type: 'http';
      [k: string]: unknown | undefined;
    });
/**
 * Configuration for the `http` provider.
 */
export type VectorProvidersHttpHttpConfig = {
  /**
   * Which config format expected to be loaded
   */
  config_format?:
    /**
     * TOML format is used.
     */
    | 'toml'
    /**
     * JSON format is used.
     */
    | 'json'
    /**
     * YAML format is used.
     */
    | 'yaml';
  /**
   * Enable environment variable interpolation
   */
  interpolate_env?: boolean;
  /**
   * How often to poll the provider, in seconds.
   */
  poll_interval_secs?: number;
  /**
   * Configure to proxy traffic through an HTTP(S) proxy when making external requests.
   *
   * Similar to common proxy configuration convention, you can set different proxies
   * to use based on the type of traffic being proxied. You can also set specific hosts that
   * should not be proxied.
   *
   * @default {}
   */
  proxy?: ProxyConfiguration;
  /**
   * Request settings.
   */
  request?: {
    /**
     * HTTP headers to add to the request.
     *
     * @default {}
     */
    headers?: {
      [k: string]: string | undefined;
    };
  };
  /**
   * URL for the HTTP provider.
   */
  url?: string | null;
  [k: string]: unknown | undefined;
} & (null | VectorCoreTlsSettingsTlsConfig);
/**
 * A file path.
 */
export type CoreOptionOptionStdPathPathBuf = null | StdlibPathBuf;
/**
 * When `type` is `exec`, the provided command will be run and provided a list of
 * secrets to fetch, determined from the configuration file, on stdin as JSON in the format:
 *
 * ```json
 * {"version": "1.0", "secrets": ["secret1", "secret2"]}
 * ```
 *
 * The executable is expected to respond with the values of these secrets on stdout, also as JSON, in the format:
 *
 * ```json
 * {
 *     "secret1": {"value": "secret_value", "error": null},
 *     "secret2": {"value": null, "error": "could not fetch the secret"}
 * }
 * ```
 * If an `error` is returned for any secrets, or if the command exits with a non-zero status code,
 * Vector will log the errors and exit.
 *
 * Otherwise, the secret must be a JSON text string with key/value pairs. For example:
 * ```json
 * {
 *     "username": "test",
 *     "password": "example-password"
 * }
 * ```
 *
 * If an error occurred while reading the file or retrieving the secrets, Vector logs the error and exits.
 *
 * Secrets are loaded when Vector starts or if Vector receives a `SIGHUP` signal triggering its
 * configuration reload process.
 */
export type ConfigurationOptionsToRetrieveSecretsFromExternalBackendInOrderToAvoidStoringSecretsInPlaintextInVectorConfigMultipleBackendsCanBeConfiguredUseSECRETBackendNameSecretKeyToTellVectorToRetrieveTheSecretThisPlaceholderIsReplacedByTheSecretRetrievedFromTheRelevantBackend =
  | (VectorSecretsFileFileBackend & {
      /**
       * File.
       */
      type: 'file';
      [k: string]: unknown | undefined;
    })
  | (VectorSecretsDirectoryDirectoryBackend & {
      /**
       * Directory.
       */
      type: 'directory';
      [k: string]: unknown | undefined;
    })
  | (VectorSecretsExecExecBackend & {
      /**
       * Exec.
       */
      type: 'exec';
      [k: string]: unknown | undefined;
    })
  | (VectorSecretsAwsSecretsManagerAwsSecretsManagerBackend & {
      /**
       * AWS Secrets Manager.
       */
      type: 'aws_secrets_manager';
      [k: string]: unknown | undefined;
    })
  | (VectorSecretsTestTestBackend & {
      /**
       * Test.
       */
      type: 'test';
      [k: string]: unknown | undefined;
    });
/**
 * Configuration for the command that will be `exec`ed
 */
export type VectorSecretsExecExecVersion =
  /**
   * Expect the command to fetch the configuration options itself.
   */
  | {
      /**
       * Expect the command to fetch the configuration options itself.
       */
      version: 'v1';
      [k: string]: unknown | undefined;
    }
  /**
   * Configuration options to the command are to be curried upon each request.
   */
  | {
      /**
       * The configuration to pass to the secrets executable. This is the `config` field in the
       * backend request. Refer to the documentation of your `backend_type `to see which options
       * are required to be set.
       */
      backend_config?: unknown;
      /**
       * The name of the backend. This is `type` field in the backend request.
       */
      backend_type: string;
      /**
       * Configuration options to the command are to be curried upon each request.
       */
      version: 'v1_1';
      [k: string]: unknown | undefined;
    };
/**
 * Configuration for the `aws_secrets_manager` secrets backend.
 */
export type VectorSecretsAwsSecretsManagerAwsSecretsManagerBackend = {
  /**
   * Configuration of the authentication strategy for interacting with AWS services.
   */
  auth?: VectorAwsAuthAwsAuthentication;
  /**
   * ID of the secret to resolve.
   */
  secret_id: string;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
} & VectorAwsRegionRegionOrEndpoint;
/**
 * Configuration of the authentication strategy for interacting with AWS services.
 */
export type VectorAwsAuthAwsAuthentication =
  /**
   * Authenticate using a fixed access key and secret pair.
   */
  | {
      /**
       * The AWS access key ID.
       */
      access_key_id: VectorCommonSensitiveStringSensitiveString;
      /**
       * The ARN of an [IAM role][iam_role] to assume.
       *
       * [iam_role]: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
       */
      assume_role?: string | null;
      /**
       * The optional unique external ID in conjunction with role to assume.
       *
       * [external_id]: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-user_externalid.html
       */
      external_id?: string | null;
      /**
       * The [AWS region][aws_region] to send STS requests to.
       *
       * If not set, this will default to the configured region
       * for the service itself.
       *
       * [aws_region]: https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints
       */
      region?: string | null;
      /**
       * The AWS secret access key.
       */
      secret_access_key: VectorCommonSensitiveStringSensitiveString;
      /**
       * The optional [RoleSessionName][role_session_name] is a unique session identifier for your assumed role.
       *
       * Should be unique per principal or reason.
       * If not set, the session name is autogenerated like assume-role-provider-1736428351340
       *
       * [role_session_name]: https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html
       */
      session_name?: string | null;
      /**
       * The AWS session token.
       * See [AWS temporary credentials](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html)
       */
      session_token?: CoreOptionOptionVectorCommonSensitiveStringSensitiveString;
      [k: string]: unknown | undefined;
    }
  | AuthenticateUsingCredentialsStoredInAFile
  /**
   * Assume the given role ARN.
   */
  | {
      /**
       * The ARN of an [IAM role][iam_role] to assume.
       *
       * [iam_role]: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
       */
      assume_role: string;
      /**
       * The optional unique external ID in conjunction with role to assume.
       *
       * [external_id]: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-user_externalid.html
       */
      external_id?: string | null;
      /**
       * Configuration for authenticating with AWS through IMDS.
       *
       * @default {"max_attempts":4,"connect_timeout_seconds":1,"read_timeout_seconds":1}
       */
      imds?: VectorAwsAuthImdsAuthentication;
      /**
       * Timeout for assuming the role, in seconds.
       *
       * Relevant when the default credentials chain or `assume_role` is used.
       */
      load_timeout_secs?: number | null;
      /**
       * The [AWS region][aws_region] to send STS requests to.
       *
       * If not set, this defaults to the configured region
       * for the service itself.
       *
       * [aws_region]: https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints
       */
      region?: string | null;
      /**
       * The optional [RoleSessionName][role_session_name] is a unique session identifier for your assumed role.
       *
       * Should be unique per principal or reason.
       * If not set, the session name is autogenerated like assume-role-provider-1736428351340
       *
       * [role_session_name]: https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html
       */
      session_name?: string | null;
      [k: string]: unknown | undefined;
    }
  /**
   * Default authentication strategy which tries a variety of substrategies in sequential order.
   */
  | {
      /**
       * Configuration for authenticating with AWS through IMDS.
       *
       * @default {"max_attempts":4,"connect_timeout_seconds":1,"read_timeout_seconds":1}
       */
      imds?: VectorAwsAuthImdsAuthentication;
      /**
       * Timeout for successfully loading any credentials, in seconds.
       *
       * Relevant when the default credentials chain or `assume_role` is used.
       */
      load_timeout_secs?: number | null;
      /**
       * The [AWS region][aws_region] to send STS requests to.
       *
       * If not set, this defaults to the configured region
       * for the service itself.
       *
       * [aws_region]: https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints
       */
      region?: string | null;
      [k: string]: unknown | undefined;
    };
/**
 * Wrapper for sensitive strings containing credentials
 */
export type VectorCommonSensitiveStringSensitiveString = string;
/**
 * Wrapper for sensitive strings containing credentials
 */
export type CoreOptionOptionVectorCommonSensitiveStringSensitiveString =
  null | VectorCommonSensitiveStringSensitiveString;
/**
 * A span of time, in whole seconds.
 */
export type SerdeWithDurationSeconds = number;
/**
 * TLS configuration.
 */
export type CoreOptionOptionVectorCoreTlsSettingsTlsConfig = null | VectorCoreTlsSettingsTlsConfig;
/**
 * Fully resolved sink component.
 */
export type VectorConfigSinkSinkOuterAllocStringString = {
  /**
   * @default {"type":"memory","max_events":500,"when_full":"block"}
   */
  buffer?: ConfiguresTheBufferingBehaviorForThisSink;
  /**
   * Configure output for component when generated with graph command
   *
   * @default {"node_attributes":{}}
   */
  graph?: ExtraGraphConfiguration;
  /**
   * Healthcheck configuration.
   *
   * @default {"enabled":true,"uri":null}
   */
  healthcheck?: {
    /**
     * Whether or not to check the health of the sink when Vector starts up.
     */
    enabled?: boolean;
    /**
     * Timeout duration for healthcheck in seconds.
     *
     * @default 10
     */
    timeout?: SerdeWithDurationFractionalSeconds;
    /**
     * This must be a valid URI, which requires at least the scheme and host. All other
     * components -- port, path, etc -- are allowed as well.
     */
    uri?: TheFullURIToMakeHTTPHealthcheckRequestsTo;
  };
  /**
   * This must be a valid URI, which requires at least the scheme and host. All other
   * components -- port, path, etc -- are allowed as well.
   * @deprecated
   */
  healthcheck_uri?: TheFullURIToMakeHTTPHealthcheckRequestsTo;
  /**
   * Wildcards (`*`) are supported.
   *
   * See [configuration][configuration] for more info.
   *
   * [sources]: https://vector.dev/docs/reference/configuration/sources/
   * [transforms]: https://vector.dev/docs/reference/configuration/transforms/
   * [configuration]: https://vector.dev/docs/reference/configuration/
   */
  inputs: AListOfUpstreamSourceSourcesOrTransformTransformsIDs;
  /**
   * Configure to proxy traffic through an HTTP(S) proxy when making external requests.
   *
   * Similar to common proxy configuration convention, you can set different proxies
   * to use based on the type of traffic being proxied. You can also set specific hosts that
   * should not be proxied.
   *
   * @default {}
   */
  proxy?: ProxyConfiguration;
  [k: string]: unknown | undefined;
} & VectorSinksSinks;
/**
 * More information about the individual buffer types, and buffer behavior, can be found in the
 * [Buffering Model][buffering_model] section.
 *
 * [buffering_model]: /docs/architecture/buffering-model/
 */
export type ConfiguresTheBufferingBehaviorForThisSink = VectorBuffersConfigBufferType | VectorBuffersConfigBufferType[];
/**
 * A specific type of buffer stage.
 */
export type VectorBuffersConfigBufferType = EventsAreBufferedInMemory | EventsAreBufferedOnDisk;
/**
 * This is more performant, but less durable. Data will be lost if Vector is restarted
 * forcefully or crashes.
 */
export type EventsAreBufferedInMemory = {
  /**
   * Events are buffered in memory.
   *
   * This is more performant, but less durable. Data will be lost if Vector is restarted
   * forcefully or crashes.
   */
  type: 'memory';
  /**
   * Event handling behavior when a buffer is full.
   *
   * @default "block"
   */
  when_full?: VectorBuffersWhenFull;
  [k: string]: unknown | undefined;
} & VectorBuffersConfigMemoryBufferSize;
/**
 * Event handling behavior when a buffer is full.
 */
export type VectorBuffersWhenFull =
  | WaitForFreeSpaceInTheBuffer
  | DropsTheEventInsteadOfWaitingForFreeSpaceInBuffer
  | OverflowsToTheNextStageInTheBufferTopology;
/**
 * This applies backpressure up the topology, signalling that sources should slow down
 * the acceptance/consumption of events. This means that while no data is lost, data will pile
 * up at the edge.
 */
export type WaitForFreeSpaceInTheBuffer = 'block';
/**
 * The event will be intentionally dropped. This mode is typically used when performance is the
 * highest priority, and it is preferable to temporarily lose events rather than cause a
 * slowdown in the acceptance/consumption of events.
 */
export type DropsTheEventInsteadOfWaitingForFreeSpaceInBuffer = 'drop_newest';
/**
 * If the current buffer stage is full, attempt to send this event to the next buffer stage.
 * That stage may also be configured overflow, and so on, but ultimately the last stage in a
 * buffer topology must use one of the other handling behaviors. This means that next stage may
 * potentially be able to buffer the event, but it may also block or drop the event.
 *
 * This mode can only be used when two or more buffer stages are configured.
 */
export type OverflowsToTheNextStageInTheBufferTopology = 'overflow';
/**
 * Enumeration to define exactly what terms the bounds of the buffer is expressed in: length, or
 * `byte_size`.
 */
export type VectorBuffersConfigMemoryBufferSize =
  /**
   * The maximum number of events allowed in the buffer.
   */
  | {
      /**
       * @default 500
       */
      max_events: number;
      [k: string]: unknown | undefined;
    }
  | TheMaximumAllowedAmountOfAllocatedMemoryTheBufferCanHold;
/**
 * A span of time, in fractional seconds.
 */
export type SerdeWithDurationFractionalSeconds = number;
export type TheFullURIToMakeHTTPHealthcheckRequestsTo = CoreOptionOptionVectorSinksUtilUriUriSerde & (string | null);
export type CoreOptionOptionVectorSinksUtilUriUriSerde = null | VectorSinksUtilUriUriSerde;
export type VectorSinksUtilUriUriSerde = string;
/**
 * Configurable sinks in Vector.
 */
export type VectorSinksSinks =
  | (ConfigurationForTheAmqpSink & {
      /**
       * Send events to AMQP 0.9.1 compatible brokers like RabbitMQ.
       */
      type: 'amqp';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksAppsignalConfigAppsignalConfig & {
      /**
       * Deliver log and metric event data to AppSignal.
       */
      type: 'appsignal';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksAwsCloudwatchLogsConfigCloudwatchLogsSinkConfig & {
      /**
       * Publish log events to AWS CloudWatch Logs.
       */
      type: 'aws_cloudwatch_logs';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksAwsCloudwatchMetricsCloudWatchMetricsSinkConfig & {
      /**
       * Publish metric events to AWS CloudWatch Metrics.
       */
      type: 'aws_cloudwatch_metrics';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksAwsKinesisFirehoseConfigKinesisFirehoseSinkConfig & {
      /**
       * Publish logs to AWS Kinesis Data Firehose topics.
       */
      type: 'aws_kinesis_firehose';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksAwsKinesisStreamsConfigKinesisStreamsSinkConfig & {
      /**
       * Publish logs to AWS Kinesis Streams topics.
       */
      type: 'aws_kinesis_streams';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksAwsS3ConfigS3SinkConfig & {
      /**
       * Store observability events in the AWS S3 object storage system.
       */
      type: 'aws_s3';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksAwsSSSnsConfigSnsSinkConfig & {
      /**
       * Publish observability events to AWS Simple Notification Service topics.
       */
      type: 'aws_sns';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksAwsSSSqsConfigSqsSinkConfig & {
      /**
       * Publish observability events to AWS Simple Queue Service topics.
       */
      type: 'aws_sqs';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksAxiomConfigAxiomConfig & {
      /**
       * Deliver log events to Axiom.
       */
      type: 'axiom';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksAzureBlobConfigAzureBlobSinkConfig & {
      /**
       * Store your observability data in Azure Blob Storage.
       */
      type: 'azure_blob';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksAzureLogsIngestionConfigAzureLogsIngestionConfig & {
      /**
       * Publish log events to the Azure Monitor Logs Ingestion API.
       */
      type: 'azure_logs_ingestion';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksAzureMonitorLogsConfigAzureMonitorLogsConfig & {
      /**
       * Publish log events to the Azure Monitor Data Collector API.
       */
      type: 'azure_monitor_logs';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksBlackholeConfigBlackholeConfig & {
      /**
       * Send observability events nowhere, which can be useful for debugging purposes.
       */
      type: 'blackhole';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksClickhouseConfigClickhouseConfig & {
      /**
       * Deliver log data to a ClickHouse database.
       */
      type: 'clickhouse';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksConsoleConfigConsoleSinkConfig & {
      /**
       * Display observability events in the console, which can be useful for debugging purposes.
       */
      type: 'console';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksDatabendConfigDatabendConfig & {
      /**
       * Deliver log data to a Databend database.
       */
      type: 'databend';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksDatadogEventsConfigDatadogEventsConfig & {
      /**
       * Publish observability events to the Datadog Events API.
       */
      type: 'datadog_events';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksDatadogLogsConfigDatadogLogsConfig & {
      /**
       * Publish log events to Datadog.
       */
      type: 'datadog_logs';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksDatadogMetricsConfigDatadogMetricsConfig & {
      /**
       * Publish metric events to Datadog.
       */
      type: 'datadog_metrics';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksDatadogTracesConfigDatadogTracesConfig & {
      /**
       * Publish trace events to Datadog.
       */
      type: 'datadog_traces';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksDorisConfigDorisConfig & {
      /**
       * Deliver log data to an Apache Doris database.
       */
      type: 'doris';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksElasticsearchConfigElasticsearchConfig & {
      /**
       * Index observability events in Elasticsearch.
       */
      type: 'elasticsearch';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksFileFileSinkConfig & {
      /**
       * Output observability events into files.
       */
      type: 'file';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksGcpChronicleChronicleUnstructuredChronicleUnstructuredConfig & {
      /**
       * Store unstructured log events in Google Chronicle.
       */
      type: 'gcp_chronicle_unstructured';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksGcpCloudStorageGcsSinkConfig & {
      /**
       * Store observability events in GCP Cloud Storage.
       */
      type: 'gcp_cloud_storage';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksGcpPubsubPubsubConfig & {
      /**
       * Publish observability events to GCP's Pub/Sub messaging system.
       */
      type: 'gcp_pubsub';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksGcpStackdriverLogsConfigStackdriverConfig & {
      /**
       * Deliver logs to GCP's Cloud Operations suite.
       */
      type: 'gcp_stackdriver_logs';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksGcpStackdriverMetricsConfigStackdriverConfig & {
      /**
       * Deliver metrics to GCP's Cloud Monitoring system.
       */
      type: 'gcp_stackdriver_metrics';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksGreptimedbMetricsConfigGreptimeDBConfig & {
      /**
       * Ingest metrics data into GreptimeDB.
       */
      type: 'greptimedb';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksGreptimedbLogsConfigGreptimeDBLogsConfig & {
      /**
       * Ingest logs data into GreptimeDB.
       */
      type: 'greptimedb_logs';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksGreptimedbMetricsConfigGreptimeDBMetricsConfig & {
      /**
       * Ingest metrics data into GreptimeDB.
       */
      type: 'greptimedb_metrics';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksHoneycombConfigHoneycombConfig & {
      /**
       * Deliver log events to Honeycomb.
       */
      type: 'honeycomb';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksHttpConfigHttpSinkConfig & {
      /**
       * Deliver observability event data to an HTTP server.
       */
      type: 'http';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksHumioLogsHumioLogsConfig & {
      /**
       * Deliver log event data to Humio.
       */
      type: 'humio_logs';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksHumioMetricsHumioMetricsConfig & {
      /**
       * Deliver metric event data to Humio.
       */
      type: 'humio_metrics';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksInfluxdbLogsInfluxDbLogsConfig & {
      /**
       * Deliver log event data to InfluxDB.
       */
      type: 'influxdb_logs';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksInfluxdbMetricsInfluxDbConfig & {
      /**
       * Deliver metric event data to InfluxDB.
       */
      type: 'influxdb_metrics';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksKafkaConfigKafkaSinkConfig & {
      /**
       * Publish observability event data to Apache Kafka topics.
       */
      type: 'kafka';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksKeepConfigKeepConfig & {
      /**
       * Deliver log events to Keep.
       */
      type: 'keep';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksMezmoLogdnaConfig & {
      /**
       * Deliver log event data to LogDNA.
       */
      type: 'logdna';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksLokiConfigLokiConfig & {
      /**
       * Deliver log event data to the Loki aggregation system.
       */
      type: 'loki';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksMezmoMezmoConfig & {
      /**
       * Deliver log event data to Mezmo.
       */
      type: 'mezmo';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksMqttConfigMqttSinkConfig & {
      /**
       * This component is missing a description.
       */
      type: 'mqtt';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksNatsConfigNatsSinkConfig & {
      /**
       * Publish observability data to subjects on the NATS messaging system.
       */
      type: 'nats';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksNewRelicConfigNewRelicConfig & {
      /**
       * Deliver events to New Relic.
       */
      type: 'new_relic';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksOpentelemetryOpenTelemetryConfig & {
      /**
       * Deliver OTLP data over HTTP.
       */
      type: 'opentelemetry';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksPapertrailPapertrailConfig & {
      /**
       * Deliver log events to Papertrail from SolarWinds.
       */
      type: 'papertrail';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksPostgresConfigPostgresConfig & {
      /**
       * Deliver log data to a PostgreSQL database.
       */
      type: 'postgres';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksPrometheusExporterPrometheusExporterConfig & {
      /**
       * Expose metric events on a Prometheus compatible endpoint.
       */
      type: 'prometheus_exporter';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksPrometheusRemoteWriteConfigRemoteWriteConfig & {
      /**
       * Deliver metric data to a Prometheus remote write endpoint.
       */
      type: 'prometheus_remote_write';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksPulsarConfigPulsarSinkConfig & {
      /**
       * Publish observability events to Apache Pulsar topics.
       */
      type: 'pulsar';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksRedisConfigRedisSinkConfig & {
      /**
       * Publish observability data to Redis.
       */
      type: 'redis';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksSematextLogsSematextLogsConfig & {
      /**
       * Publish log events to Sematext.
       */
      type: 'sematext_logs';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksSematextMetricsSematextMetricsConfig & {
      /**
       * Publish metric events to Sematext.
       */
      type: 'sematext_metrics';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksSocketSocketSinkConfig & {
      /**
       * Deliver logs to a remote socket endpoint.
       */
      type: 'socket';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksSplunkHecLogsConfigHecLogsSinkConfig & {
      /**
       * Deliver log data to Splunk's HTTP Event Collector.
       */
      type: 'splunk_hec_logs';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksSplunkHecMetricsConfigHecMetricsSinkConfig & {
      /**
       * Deliver metric data to Splunk's HTTP Event Collector.
       */
      type: 'splunk_hec_metrics';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksStatsdConfigStatsdSinkConfig & {
      /**
       * Deliver metric data to a StatsD aggregator.
       */
      type: 'statsd';
      [k: string]: unknown | undefined;
    })
  | (VectorConfigUnitTestUnitTestComponentsUnitTestSinkConfig & {
      /**
       * Unit test.
       */
      type: 'unit_test';
      [k: string]: unknown | undefined;
    })
  | (VectorConfigUnitTestUnitTestComponentsUnitTestStreamSinkConfig & {
      /**
       * Unit test stream.
       */
      type: 'unit_test_stream';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksVectorConfigVectorConfig & {
      /**
       * Relay observability data to a Vector instance.
       */
      type: 'vector';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksWebhdfsConfigWebHdfsConfig & {
      /**
       * WebHDFS.
       */
      type: 'webhdfs';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksWebsocketConfigWebSocketSinkConfig & {
      /**
       * Deliver observability event data to a websocket listener.
       */
      type: 'websocket';
      [k: string]: unknown | undefined;
    })
  | (VectorSinksWebsocketServerConfigWebSocketListenerSinkConfig & {
      /**
       * Deliver observability event data to websocket clients.
       */
      type: 'websocket_server';
      [k: string]: unknown | undefined;
    });
/**
 * Supports AMQP version 0.9.1
 */
export type ConfigurationForTheAmqpSink = {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Encoding configuration.
   * Configures how events are encoded into raw bytes.
   * The selected encoding also determines which input types (logs, metrics, traces) are supported.
   */
  encoding: CodecsEncodingConfigEncodingConfig;
  /**
   * The exchange to publish messages to.
   */
  exchange: VectorTemplateTemplate;
  /**
   * Maximum number of AMQP channels to keep active (channels are created as needed).
   *
   * @default 4
   */
  max_channels?: number;
  properties?: ConfigureTheAMQPMessageProperties;
  /**
   * Template used to generate a routing key which corresponds to a queue binding.
   */
  routing_key?: CoreOptionOptionVectorTemplateTemplate;
  [k: string]: unknown | undefined;
} & VectorAmqpAmqpConfig;
/**
 * Encoding configuration.
 * Configures how events are encoded into raw bytes.
 * The selected encoding also determines which input types (logs, metrics, traces) are supported.
 */
export type CodecsEncodingConfigEncodingConfig = CodecsEncodingSerializerSerializerConfig &
  /**
   * Transformations to prepare an event for serialization.
   */
  {
    /**
     * List of fields that are excluded from the encoded event.
     *
     * @default null
     */
    except_fields?: VectorLookupLookupV2ConfigValuePath[] | null;
    /**
     * List of fields that are included in the encoded event.
     *
     * @default null
     */
    only_fields?: VectorLookupLookupV2ConfigValuePath[] | null;
    /**
     * Format used for timestamp fields.
     *
     * @default null
     */
    timestamp_format?: CoreOptionOptionCodecsEncodingTransformerTimestampFormat;
    [k: string]: unknown | undefined;
  };
/**
 * Serializer configuration.
 */
export type CodecsEncodingSerializerSerializerConfig =
  | EncodesAnEventAsAnApacheAvroApacheAvroMessage
  | (CodecsEncodingFormatCefCefSerializerConfig & {
      /**
       * Encodes an event as a CEF (Common Event Format) formatted message.
       */
      codec: 'cef';
      [k: string]: unknown | undefined;
    })
  | CodecsEncodingSerializerSerializerConfigEncodesAnEventAsACSVMessage
  | EncodesAnEventAsAGELFGelfMessage
  | CodecsEncodingSerializerSerializerConfigEncodesAnEventAsJSONJson
  | EncodesAnEventAsALogfmtLogfmtMessage
  | EncodesAnEventInTheNativeProtocolBuffersFormatVectorNativeProtobuf
  | EncodesAnEventInTheNativeJSONFormatVectorNativeJson
  | EncodesAnEventInTheOTLPOpenTelemetryProtocolOtlpFormat
  | EncodesAnEventAsAProtobufProtobufMessage
  | NoEncoding
  | PlainTextEncoding
  | (CodecsEncodingFormatSyslogSyslogSerializerConfig & {
      /**
       * Syslog encoding
       * RFC 3164 and 5424 are supported
       */
      codec: 'syslog';
      [k: string]: unknown | undefined;
    });
/**
 * A wrapper around `OwnedTargetPath` that allows it to be used in Vector config
 * with prefix default to `PathPrefix::Event`
 */
export type VectorLookupLookupV2ConfigTargetPath = string;
/**
 * CEF version.
 */
export type CodecsEncodingFormatCefVersion =
  /**
   * CEF specification version 0.1.
   */
  | 'V0'
  /**
   * CEF specification version 1.x.
   */
  | 'V1';
/**
 * This codec must be configured with fields to encode.
 */
export type CodecsEncodingSerializerSerializerConfigEncodesAnEventAsACSVMessage =
  CodecsEncodingFormatCsvCsvSerializerConfig & {
    /**
     * Encodes an event as a CSV message.
     *
     * This codec must be configured with fields to encode.
     */
    codec: 'csv';
    [k: string]: unknown | undefined;
  };
/**
 * If a field is not present in the event, the output for that field is an empty string.
 *
 * Values of type `Array`, `Object`, and `Regex` are not supported, and the
 * output for any of these types is an empty string.
 */
export type ConfiguresTheFieldsThatAreEncodedAsWellAsTheOrderInWhichTheyAppearInTheOutput =
  VectorLookupLookupV2ConfigTargetPath[];
/**
 * The user configuration to choose the metric tag strategy.
 */
export type CodecsEncodingFormatCsvQuoteStyle =
  /**
   * Always puts quotes around every field.
   */
  | 'always'
  /**
   * Puts quotes around fields only when necessary.
   * They are necessary when fields contain a quote, delimiter, or record terminator.
   * Quotes are also necessary when writing an empty record
   * (which is indistinguishable from a record with one empty field).
   */
  | 'necessary'
  /**
   * Puts quotes around all fields that are non-numeric.
   * This means that when writing a field that does not parse as a valid float or integer,
   * quotes are used even if they aren't strictly necessary.
   */
  | 'non_numeric'
  /**
   * Never writes quotes, even if it produces invalid CSV data.
   */
  | 'never';
/**
 * This codec is experimental for the following reason:
 *
 * The GELF specification is more strict than the actual Graylog receiver.
 * Vector's encoder currently adheres more strictly to the GELF spec, with
 * the exception that some characters such as `@`  are allowed in field names.
 *
 * Other GELF codecs, such as Loki's, use a [Go SDK][implementation] that is maintained
 * by Graylog and is much more relaxed than the GELF spec.
 *
 * Going forward, Vector will use that [Go SDK][implementation] as the reference implementation, which means
 * the codec might continue to relax the enforcement of the specification.
 *
 * [gelf]: https://docs.graylog.org/docs/gelf
 * [implementation]: https://github.com/Graylog2/go-gelf/blob/v2/gelf/reader.go
 */
export type EncodesAnEventAsAGELFGelfMessage = CodecsEncodingFormatGelfGelfSerializerConfig & {
  /**
   * Encodes an event as a [GELF][gelf] message.
   *
   * This codec is experimental for the following reason:
   *
   * The GELF specification is more strict than the actual Graylog receiver.
   * Vector's encoder currently adheres more strictly to the GELF spec, with
   * the exception that some characters such as `@`  are allowed in field names.
   *
   * Other GELF codecs, such as Loki's, use a [Go SDK][implementation] that is maintained
   * by Graylog and is much more relaxed than the GELF spec.
   *
   * Going forward, Vector will use that [Go SDK][implementation] as the reference implementation, which means
   * the codec might continue to relax the enforcement of the specification.
   *
   * [gelf]: https://docs.graylog.org/docs/gelf
   * [implementation]: https://github.com/Graylog2/go-gelf/blob/v2/gelf/reader.go
   */
  codec: 'gelf';
  [k: string]: unknown | undefined;
};
/**
 * [json]: https://www.json.org/
 */
export type CodecsEncodingSerializerSerializerConfigEncodesAnEventAsJSONJson =
  CodecsEncodingFormatJsonJsonSerializerConfig & {
    /**
     * Encodes an event as [JSON][json].
     *
     * [json]: https://www.json.org/
     */
    codec: 'json';
    [k: string]: unknown | undefined;
  };
/**
 * The user configuration to choose the metric tag strategy.
 */
export type CodecsMetricTagValues =
  /**
   * Tag values are exposed as single strings, the same as they were before this config
   * option. Tags with multiple values show the last assigned value, and null values
   * are ignored.
   */
  | 'single'
  /**
   * All tags are exposed as arrays of either string or null values.
   */
  | 'full';
/**
 * [protobuf]: https://protobuf.dev/
 */
export type EncodesAnEventAsAProtobufProtobufMessage = CodecsEncodingFormatProtobufProtobufSerializerConfig & {
  /**
   * Encodes an event as a [Protobuf][protobuf] message.
   *
   * [protobuf]: https://protobuf.dev/
   */
  codec: 'protobuf';
  [k: string]: unknown | undefined;
};
/**
 * This encoding uses the `message` field of a log event. For metrics, it uses an
 * encoding that resembles the Prometheus export format.
 *
 * Be careful if you are modifying your log events (for example, by using a `remap`
 * transform) and removing the message field while doing additional parsing on it, as this
 * could lead to the encoding emitting empty strings for the given event.
 */
export type PlainTextEncoding = CodecsEncodingFormatTextTextSerializerConfig & {
  /**
   * Plain text encoding.
   *
   * This encoding uses the `message` field of a log event. For metrics, it uses an
   * encoding that resembles the Prometheus export format.
   *
   * Be careful if you are modifying your log events (for example, by using a `remap`
   * transform) and removing the message field while doing additional parsing on it, as this
   * could lead to the encoding emitting empty strings for the given event.
   */
  codec: 'text';
  [k: string]: unknown | undefined;
};
/**
 * A wrapper around `OwnedTargetPath` that allows it to be used in Vector config
 * with prefix default to `PathPrefix::Event`
 */
export type CoreOptionOptionVectorLookupLookupV2ConfigTargetPath = null | VectorLookupLookupV2ConfigTargetPath;
/**
 * The syslog RFC standard to use for formatting.
 */
export type CodecsEncodingFormatSyslogSyslogRFC =
  /**
   * The legacy RFC3164 syslog format.
   */
  | 'rfc3164'
  /**
   * The modern RFC5424 syslog format.
   */
  | 'rfc5424';
/**
 * A wrapper around `OwnedValuePath` that allows it to be used in Vector config.
 * This requires a valid path to be used. If you want to allow optional paths,
 * use [optional_path::OptionalValuePath].
 */
export type VectorLookupLookupV2ConfigValuePath = string;
/**
 * The format in which a timestamp should be represented.
 */
export type CoreOptionOptionCodecsEncodingTransformerTimestampFormat = null | CodecsEncodingTransformerTimestampFormat;
/**
 * The format in which a timestamp should be represented.
 */
export type CodecsEncodingTransformerTimestampFormat =
  /**
   * Represent the timestamp as a Unix timestamp.
   */
  | 'unix'
  /**
   * Represent the timestamp as a RFC 3339 timestamp.
   */
  | 'rfc3339'
  /**
   * Represent the timestamp as a Unix timestamp in milliseconds.
   */
  | 'unix_ms'
  /**
   * Represent the timestamp as a Unix timestamp in microseconds.
   */
  | 'unix_us'
  /**
   * Represent the timestamp as a Unix timestamp in nanoseconds.
   */
  | 'unix_ns'
  /**
   * Represent the timestamp as a Unix timestamp in floating point.
   */
  | 'unix_float';
/**
 * In many cases, components can be configured so that part of the component's functionality can be
 * customized on a per-event basis. For example, you have a sink that writes events to a file and you want to
 * specify which file an event should go to by using an event field as part of the
 * input to the filename used.
 *
 * By using `Template`, users can specify either fixed strings or templated strings. Templated strings use a common syntax to
 * refer to fields in an event that is used as the input data when rendering the template. An example of a fixed string
 * is `my-file.log`. An example of a template string is `my-file-{{key}}.log`, where `{{key}}`
 * is the key's value when the template is rendered into a string.
 */
export type VectorTemplateTemplate = string;
/**
 * AMQP message properties.
 */
export type ConfigureTheAMQPMessageProperties = null | ConfigureTheAMQPMessageProperties1;
/**
 * Unsigned integer template.
 */
export type CoreOptionOptionVectorTemplateUnsignedIntTemplate = null | VectorTemplateUnsignedIntTemplate;
/**
 * Unsigned integer template.
 */
export type VectorTemplateUnsignedIntTemplate = VectorTemplateUnsignedIntTemplateSource;
/**
 * The source of a `uint` template. May be a constant numeric value or a template string.
 */
export type VectorTemplateUnsignedIntTemplateSource = number | string;
/**
 * In many cases, components can be configured so that part of the component's functionality can be
 * customized on a per-event basis. For example, you have a sink that writes events to a file and you want to
 * specify which file an event should go to by using an event field as part of the
 * input to the filename used.
 *
 * By using `Template`, users can specify either fixed strings or templated strings. Templated strings use a common syntax to
 * refer to fields in an event that is used as the input data when rendering the template. An example of a fixed string
 * is `my-file.log`. An example of a template string is `my-file-{{key}}.log`, where `{{key}}`
 * is the key's value when the template is rendered into a string.
 */
export type CoreOptionOptionVectorTemplateTemplate = null | VectorTemplateTemplate;
/**
 * All compression algorithms use the default compression level unless otherwise specified.
 */
export type VectorSinksUtilBufferCompressionCompression =
  /**
   * No compression.
   */
  | 'none'
  | GzipGzipCompression
  | ZlibZlibCompression
  | ZstandardZstdCompression
  | SnappySnappyCompression
  /**
   * Compression algorithm and compression level.
   */
  | {
      /**
       * Compression algorithm.
       */
      algorithm:
        /**
         * No compression.
         */
        'none' | GzipGzipCompression | ZlibZlibCompression | ZstandardZstdCompression | SnappySnappyCompression;
      level?: VectorSinksUtilBufferCompressionCompressionLevel;
    };
/**
 * [gzip]: https://www.gzip.org/
 */
export type GzipGzipCompression = 'gzip';
/**
 * [zlib]: https://zlib.net/
 */
export type ZlibZlibCompression = 'zlib';
/**
 * [zstd]: https://facebook.github.io/zstd/
 */
export type ZstandardZstdCompression = 'zstd';
/**
 * [snappy]: https://github.com/google/snappy/blob/main/docs/README.md
 */
export type SnappySnappyCompression = 'snappy';
/**
 * Compression level.
 */
export type VectorSinksUtilBufferCompressionCompressionLevel =
  | 'none'
  | 'fast'
  | 'best'
  | 'default'
  | 0
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 13
  | 14
  | 15
  | 16
  | 17
  | 18
  | 19
  | 20
  | 21;
/**
 * Configuration for outbound request concurrency.
 *
 * This can be set either to one of the below enum values or to a positive integer, which denotes
 * a fixed concurrency limit.
 */
export type VectorSinksUtilServiceConcurrencyConcurrency =
  AFixedConcurrencyOf1 | ConcurrencyIsManagedByVectorSAdaptiveRequestConcurrencyArcFeature | number;
/**
 * Only one request can be outstanding at any given time.
 */
export type AFixedConcurrencyOf1 = 'none';
/**
 * [arc]: https://vector.dev/docs/architecture/arc/
 */
export type ConcurrencyIsManagedByVectorSAdaptiveRequestConcurrencyArcFeature = 'adaptive';
/**
 * The jitter mode to use for retry backoff behavior.
 */
export type VectorSinksUtilRetriesJitterMode =
  /**
   * No jitter.
   */
  'None' | FullJitter;
/**
 * The random delay is anywhere from 0 up to the maximum current delay calculated by the backoff
 * strategy.
 *
 * Incorporating full jitter into your backoff strategy can greatly reduce the likelihood
 * of creating accidental denial of service (DoS) conditions against your own systems when
 * many clients are recovering from a failure state.
 */
export type FullJitter = 'Full';
/**
 * Configures the TLS options for incoming/outgoing connections.
 */
export type CoreOptionOptionVectorCoreTlsSettingsTlsEnableableConfig = null | VectorCoreTlsSettingsTlsEnableableConfig;
/**
 * Configures the TLS options for incoming/outgoing connections.
 */
export type VectorCoreTlsSettingsTlsEnableableConfig = {
  /**
   * Whether to require TLS for incoming or outgoing connections.
   *
   * When enabled and used for incoming connections, an identity certificate is also required. See `tls.crt_file` for
   * more information.
   */
  enabled?: boolean | null;
  [k: string]: unknown | undefined;
} & VectorCoreTlsSettingsTlsConfig;
/**
 * Configuration for the `aws_cloudwatch_logs` sink.
 */
export type VectorSinksAwsCloudwatchLogsConfigCloudwatchLogsSinkConfig = {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * The ARN of an [IAM role][iam_role] to assume at startup.
   *
   * [iam_role]: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
   * @deprecated
   */
  assume_role?: string | null;
  /**
   * Configuration of the authentication strategy for interacting with AWS services.
   */
  auth?: VectorAwsAuthAwsAuthentication;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: {
    /**
     * The maximum size of a batch that is processed by a sink.
     *
     * This is based on the uncompressed size of the batched events, before they are
     * serialized or compressed.
     *
     * @default 1048576
     */
    max_bytes?: number | null;
    /**
     * The maximum size of a batch before it is flushed.
     *
     * @default 10000
     */
    max_events?: number | null;
    /**
     * The maximum age of a batch before it is flushed.
     *
     * @default 1
     */
    timeout_secs?: number | null;
  };
  /**
   * All compression algorithms use the default compression level unless otherwise specified.
   *
   * @default "none"
   */
  compression?: VectorSinksUtilBufferCompressionCompression;
  /**
   * Dynamically create a [log group][log_group] if it does not already exist.
   *
   * This ignores `create_missing_stream` directly after creating the group and creates
   * the first stream.
   *
   * [log_group]: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html
   *
   * @default true
   */
  create_missing_group?: boolean;
  /**
   * Dynamically create a [log stream][log_stream] if it does not already exist.
   *
   * [log_stream]: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html
   *
   * @default true
   */
  create_missing_stream?: boolean;
  /**
   * Encoding configuration.
   * Configures how events are encoded into raw bytes.
   * The selected encoding also determines which input types (logs, metrics, traces) are supported.
   */
  encoding: CodecsEncodingConfigEncodingConfig;
  /**
   * [group_name]: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html
   */
  group_name: VectorTemplateTemplate;
  /**
   * The [ARN][arn] (Amazon Resource Name) of the [KMS key][kms_key] to use when encrypting log data.
   *
   * [arn]: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference-arns.html
   * [kms_key]: https://docs.aws.amazon.com/kms/latest/developerguide/overview.html
   *
   * @default null
   */
  kms_key?: string | null;
  /**
   * Outbound HTTP request settings.
   */
  request?: VectorSinksUtilHttpRequestConfig;
  /**
   * Retention policy configuration for AWS CloudWatch Log Group
   *
   * @default {"enabled":false}
   */
  retention?: {
    /**
     * If retention is enabled, the number of days to retain logs for.
     *
     * @default 0
     */
    days?: number;
    /**
     * Whether or not to set a retention policy when creating a new Log Group.
     *
     * @default false
     */
    enabled?: boolean;
  };
  /**
   * There can only be one writer to a log stream at a time. If multiple instances are writing to
   * the same log group, the stream name must include an identifier that is guaranteed to be
   * unique per instance.
   *
   * [stream_name]: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html
   */
  stream_name: VectorTemplateTemplate;
  /**
   * @default null
   */
  tags?: TheKeyValuePairsToBeAppliedAsTagsTagsToTheLogGroupAndStream;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
} & VectorAwsRegionRegionOrEndpoint;
/**
 * Outbound HTTP request settings.
 */
export type VectorSinksUtilHttpRequestConfig = {
  /**
   * Additional HTTP headers to add to every HTTP request.
   *
   * @default {}
   */
  headers?: {
    [k: string]: string | undefined;
  };
  [k: string]: unknown | undefined;
} & VectorSinksUtilHttpRequestConfigMiddlewareSettingsForOutboundRequests;
/**
 * [tags]: https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/what-are-tags.html
 */
export type TheKeyValuePairsToBeAppliedAsTagsTagsToTheLogGroupAndStream = {
  [k: string]: string | undefined;
} | null;
/**
 * Configuration for the `aws_cloudwatch_metrics` sink.
 */
export type VectorSinksAwsCloudwatchMetricsCloudWatchMetricsSinkConfig = {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * The ARN of an [IAM role][iam_role] to assume at startup.
   *
   * [iam_role]: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
   * @deprecated
   */
  assume_role?: string | null;
  /**
   * Configuration of the authentication strategy for interacting with AWS services.
   */
  auth?: VectorAwsAuthAwsAuthentication;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: {
    /**
     * The maximum size of a batch that is processed by a sink.
     *
     * This is based on the uncompressed size of the batched events, before they are
     * serialized or compressed.
     *
     * @default null
     */
    max_bytes?: number | null;
    /**
     * The maximum size of a batch before it is flushed.
     *
     * @default 20
     */
    max_events?: number | null;
    /**
     * The maximum age of a batch before it is flushed.
     *
     * @default 1
     */
    timeout_secs?: number | null;
  };
  /**
   * All compression algorithms use the default compression level unless otherwise specified.
   *
   * @default "none"
   */
  compression?: VectorSinksUtilBufferCompressionCompression;
  /**
   * The default [namespace][namespace] to use for metrics that do not have one.
   *
   * Metrics with the same name can only be differentiated by their namespace, and not all
   * metrics have their own namespace.
   *
   * [namespace]: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Namespace
   */
  default_namespace: string;
  request?: MiddlewareSettingsForOutboundRequests;
  /**
   * A map from metric name to AWS storage resolution.
   * Valid values are 1 (high resolution) and 60 (standard resolution).
   * If unset, the AWS SDK default of 60 (standard resolution) is used.
   * See [AWS Metrics Resolution](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Resolution_definition)
   * See [MetricDatum::storage_resolution](https://docs.rs/aws-sdk-cloudwatch/1.91.0/aws_sdk_cloudwatch/types/struct.MetricDatum.html#structfield.storage_resolution)
   *
   * @default {}
   */
  storage_resolution?: {
    [k: string]: number | undefined;
  };
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
} & VectorAwsRegionRegionOrEndpoint;
/**
 * Configuration for the `aws_kinesis_firehose` sink.
 */
export type VectorSinksAwsKinesisFirehoseConfigKinesisFirehoseSinkConfig = {
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: {
    /**
     * The maximum size of a batch that is processed by a sink.
     *
     * This is based on the uncompressed size of the batched events, before they are
     * serialized or compressed.
     *
     * @default 4194304
     */
    max_bytes?: number | null;
    /**
     * The maximum size of a batch before it is flushed.
     *
     * @default 500
     */
    max_events?: number | null;
    /**
     * The maximum age of a batch before it is flushed.
     *
     * @default 1
     */
    timeout_secs?: number | null;
  };
  [k: string]: unknown | undefined;
} & VectorSinksAwsKinesisConfigKinesisSinkBaseConfig;
/**
 * Base configuration for the `aws_kinesis_` sinks.
 * The actual specific sink configuration types should either wrap this in a newtype wrapper,
 * or should extend it in a new struct with `serde(flatten)`.
 */
export type VectorSinksAwsKinesisConfigKinesisSinkBaseConfig = {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Configuration of the authentication strategy for interacting with AWS services.
   */
  auth?: VectorAwsAuthAwsAuthentication;
  /**
   * All compression algorithms use the default compression level unless otherwise specified.
   *
   * @default "none"
   */
  compression?: VectorSinksUtilBufferCompressionCompression;
  /**
   * Encoding configuration.
   * Configures how events are encoded into raw bytes.
   * The selected encoding also determines which input types (logs, metrics, traces) are supported.
   */
  encoding: CodecsEncodingConfigEncodingConfig;
  /**
   * If not specified, a unique partition key is generated for each Kinesis record.
   */
  partition_key_field?: CoreOptionOptionVectorLookupLookupV2ConfigValuePath;
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  /**
   * Whether or not to retry successful requests containing partial failures.
   *
   * @default false
   */
  request_retry_partial?: boolean;
  /**
   * The [stream name][stream_name] of the target Kinesis Firehose delivery stream.
   *
   * [stream_name]: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html
   */
  stream_name: string;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
} & VectorAwsRegionRegionOrEndpoint;
/**
 * A wrapper around `OwnedValuePath` that allows it to be used in Vector config.
 * This requires a valid path to be used. If you want to allow optional paths,
 * use [optional_path::OptionalValuePath].
 */
export type CoreOptionOptionVectorLookupLookupV2ConfigValuePath = null | VectorLookupLookupV2ConfigValuePath;
/**
 * Configuration for the `aws_kinesis_streams` sink.
 */
export type VectorSinksAwsKinesisStreamsConfigKinesisStreamsSinkConfig = {
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: {
    /**
     * The maximum size of a batch that is processed by a sink.
     *
     * This is based on the uncompressed size of the batched events, before they are
     * serialized or compressed.
     *
     * @default 5000000
     */
    max_bytes?: number | null;
    /**
     * The maximum size of a batch before it is flushed.
     *
     * @default 500
     */
    max_events?: number | null;
    /**
     * The maximum age of a batch before it is flushed.
     *
     * @default 1
     */
    timeout_secs?: number | null;
  };
  [k: string]: unknown | undefined;
} & VectorSinksAwsKinesisConfigKinesisSinkBaseConfig;
/**
 * Configuration for the `aws_s3` sink.
 */
export type VectorSinksAwsS3ConfigS3SinkConfig = {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Configuration of the authentication strategy for interacting with AWS services.
   */
  auth?: VectorAwsAuthAwsAuthentication;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: VectorSinksUtilBatchBatchConfigVectorSinksUtilBatchBulkSizeBasedDefaultBatchSettings;
  /**
   * The S3 bucket name.
   *
   * This must not include a leading `s3://` or a trailing `/`.
   */
  bucket: string;
  /**
   * All compression algorithms use the default compression level unless otherwise specified.
   *
   * Some cloud storage API clients and browsers handle decompression transparently, so
   * depending on how they are accessed, files may not always appear to be compressed.
   *
   * @default "gzip"
   */
  compression?: VectorSinksUtilBufferCompressionCompression;
  /**
   * Whether or not to append a UUID v4 token to the end of the object key.
   *
   * The UUID is appended to the timestamp portion of the object key, such that if the object key
   * generated is `date=2022-07-18/1658176486`, setting this field to `true` results
   * in an object key that looks like `date=2022-07-18/1658176486-30f6652c-71da-4f9f-800d-a1189c47c547`.
   *
   * This ensures there are no name collisions, and can be useful in high-volume workloads where
   * object keys must be unique.
   *
   * @default true
   */
  filename_append_uuid?: boolean;
  /**
   * The filename extension to use in the object key.
   *
   * This overrides setting the extension based on the configured `compression`.
   */
  filename_extension?: string | null;
  /**
   * The timestamp format for the time component of the object key.
   *
   * By default, object keys are appended with a timestamp that reflects when the objects are
   * sent to S3, such that the resulting object key is functionally equivalent to joining the key
   * prefix with the formatted timestamp, such as `date=2022-07-18/1658176486`.
   *
   * This would represent a `key_prefix` set to `date=%F/` and the timestamp of Mon Jul 18 2022
   * 20:34:44 GMT+0000, with the `filename_time_format` being set to `%s`, which renders
   * timestamps in seconds since the Unix epoch.
   *
   * Supports the common [`strftime`][chrono_strftime_specifiers] specifiers found in most
   * languages.
   *
   * When set to an empty string, no timestamp is appended to the key prefix.
   *
   * [chrono_strftime_specifiers]: https://docs.rs/chrono/latest/chrono/format/strftime/index.html#specifiers
   *
   * @default "%s"
   */
  filename_time_format?: string;
  /**
   * Specifies which addressing style to use.
   *
   * This controls if the bucket name is in the hostname or part of the URL.
   *
   * @default true
   */
  force_path_style?: boolean;
  /**
   * A prefix to apply to all object keys.
   *
   * Prefixes are useful for partitioning objects, such as by creating an object key that
   * stores objects under a particular directory. If using a prefix for this purpose, it must end
   * in `/` to act as a directory path. A trailing `/` is **not** automatically added.
   *
   * @default "date=%F"
   */
  key_prefix?: string;
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  /**
   * @default {"type":"default"}
   */
  retry_strategy?: SpecifiesRetryStrategyForFailedRequests;
  /**
   * @default null
   */
  timezone?: CoreOptionOptionVrlCompilerDatetimeTimeZone;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
} & /**
 * Per-operation configuration when writing objects to S3.
 */
{
  acl?: CannedACLToApplyToTheCreatedObjects;
  /**
   * Overrides what content encoding has been applied to the object.
   *
   * Directly comparable to the `Content-Encoding` HTTP header.
   *
   * If not specified, the compression scheme used dictates this value.
   */
  content_encoding?: string | null;
  /**
   * Overrides the MIME type of the object.
   *
   * Directly comparable to the `Content-Type` HTTP header.
   *
   * If not specified, the compression scheme used dictates this value.
   * When `compression` is set to `none`, the value `text/x-log` is used.
   */
  content_type?: string | null;
  /**
   * Grants `READ`, `READ_ACP`, and `WRITE_ACP` permissions on the created objects to the named [grantee].
   *
   * This allows the grantee to read the created objects and their metadata, as well as read and
   * modify the ACL on the created objects.
   *
   * [grantee]: https://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#specifying-grantee
   */
  grant_full_control?: string | null;
  /**
   * Grants `READ` permissions on the created objects to the named [grantee].
   *
   * This allows the grantee to read the created objects and their metadata.
   *
   * [grantee]: https://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#specifying-grantee
   */
  grant_read?: string | null;
  /**
   * Grants `READ_ACP` permissions on the created objects to the named [grantee].
   *
   * This allows the grantee to read the ACL on the created objects.
   *
   * [grantee]: https://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#specifying-grantee
   */
  grant_read_acp?: string | null;
  /**
   * Grants `WRITE_ACP` permissions on the created objects to the named [grantee].
   *
   * This allows the grantee to modify the ACL on the created objects.
   *
   * [grantee]: https://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#specifying-grantee
   */
  grant_write_acp?: string | null;
  server_side_encryption?: AWSS3ServerSideEncryptionAlgorithms;
  /**
   * Specifies the ID of the AWS Key Management Service (AWS KMS) symmetrical customer managed
   * customer master key (CMK) that is used for the created objects.
   *
   * Only applies when `server_side_encryption` is configured to use KMS.
   *
   * If not specified, Amazon S3 uses the AWS managed CMK in AWS to protect the data.
   */
  ssekms_key_id?: string | null;
  /**
   * @default "STANDARD"
   */
  storage_class?: TheStorageClassForTheCreatedObjects;
  /**
   * The tag-set for the object.
   */
  tags?: {
    [k: string]: string | undefined;
  } | null;
  [k: string]: unknown | undefined;
} & VectorAwsRegionRegionOrEndpoint &
  CodecsEncodingConfigEncodingConfigWithFraming;
/**
 * By default, the sink only retries attempts it deems possible to retry.
 * These settings extend the default behavior.
 */
export type SpecifiesRetryStrategyForFailedRequests =
  /**
   * Don't retry any errors
   */
  | {
      /**
       * Don't retry any errors
       */
      type: 'none';
      [k: string]: unknown | undefined;
    }
  /**
   * Default strategy. The following error types will be retried:
   * - `TimeoutError`
   * - `DispatchFailure`
   * - `ResponseError` or `ServiceError` when:
   *   - HTTP status is 5xx
   *   - Status is 429 (Too Many Requests)
   *   - `x-amz-retry-after` header is present
   *   - HTTP status is 4xx and response body contains one of:
   *     - `"RequestTimeout"`
   *     - `"RequestExpired"`
   *     - `"ThrottlingException"`
   * - Fallback: Any unknown error variant
   */
  | {
      /**
       * Default strategy. The following error types will be retried:
       * - `TimeoutError`
       * - `DispatchFailure`
       * - `ResponseError` or `ServiceError` when:
       *   - HTTP status is 5xx
       *   - Status is 429 (Too Many Requests)
       *   - `x-amz-retry-after` header is present
       *   - HTTP status is 4xx and response body contains one of:
       *     - `"RequestTimeout"`
       *     - `"RequestExpired"`
       *     - `"ThrottlingException"`
       * - Fallback: Any unknown error variant
       */
      type: 'default';
      [k: string]: unknown | undefined;
    }
  /**
   * Retry on *all* errors
   */
  | {
      /**
       * Retry on *all* errors
       */
      type: 'all';
      [k: string]: unknown | undefined;
    }
  /**
   * Custom retry strategy
   */
  | {
      /**
       * Retry on these specific HTTP status codes
       */
      status_codes: number[];
      /**
       * Custom retry strategy
       */
      type: 'custom';
      [k: string]: unknown | undefined;
    };
/**
 * This can refer to any valid timezone as defined in the [TZ database][tzdb], or "local" which refers to the system local timezone. It will default to the [globally configured timezone](https://vector.dev/docs/reference/configuration/global-options/#timezone).
 *
 * [tzdb]: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones
 */
export type CoreOptionOptionVrlCompilerDatetimeTimeZone = null | VrlCompilerDatetimeTimeZone;
/**
 * This can refer to any valid timezone as defined in the [TZ database][tzdb], or "local" which refers to the system local timezone. It will default to the [globally configured timezone](https://vector.dev/docs/reference/configuration/global-options/#timezone).
 *
 * [tzdb]: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones
 */
export type VrlCompilerDatetimeTimeZone =
  /**
   * System local timezone.
   */
  'local' | (ANamedTimezone & {});
/**
 * Must be a valid name in the [TZ database][tzdb].
 *
 * [tzdb]: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones
 */
export type ANamedTimezone = string;
/**
 * For more information, see [Canned ACL][canned_acl].
 *
 * [canned_acl]: https://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#canned-acl
 */
export type CannedACLToApplyToTheCreatedObjects = null | S3CannedACLs;
/**
 * For more information, see [Canned ACL][canned_acl].
 *
 * [canned_acl]: https://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#canned-acl
 */
export type S3CannedACLs =
  | BucketObjectArePrivate
  | BucketObjectCanBeReadPublicly
  | BucketObjectCanBeReadAndWrittenPublicly
  | BucketObjectArePrivateAndReadableByEC2
  | BucketObjectCanBeReadByAuthenticatedUsers
  | ObjectIsPrivateExceptToTheBucketOwner
  | ObjectIsSemiPrivate
  | BucketCanHaveLogsWritten;
/**
 * The bucket/object owner is granted the `FULL_CONTROL` permission, and no one else has
 * access.
 *
 * This is the default.
 *
 * The bucket/object owner is granted the `OWNER` permission, and no one else has
 * access.
 */
export type BucketObjectArePrivate = 'private';
/**
 * The bucket/object owner is granted the `FULL_CONTROL` permission, and anyone in the
 * `AllUsers` grantee group is granted the `READ` permission.
 *
 * The bucket/object owner is granted the `OWNER` permission, and all other users, whether
 * authenticated or anonymous, are granted the `READER` permission.
 */
export type BucketObjectCanBeReadPublicly = 'public-read';
/**
 * The bucket/object owner is granted the `FULL_CONTROL` permission, and anyone in the
 * `AllUsers` grantee group is granted the `READ` and `WRITE` permissions.
 *
 * This is generally not recommended.
 */
export type BucketObjectCanBeReadAndWrittenPublicly = 'public-read-write';
/**
 * The bucket/object owner is granted the `FULL_CONTROL` permission, and the AWS EC2 service is
 * granted the `READ` permission for the purpose of reading Amazon Machine Image (AMI) bundles
 * from the given bucket.
 */
export type BucketObjectArePrivateAndReadableByEC2 = 'aws-exec-read';
/**
 * The bucket/object owner is granted the `FULL_CONTROL` permission, and anyone in the
 * `AuthenticatedUsers` grantee group is granted the `READ` permission.
 *
 * The bucket/object owner is granted the `OWNER` permission, and anyone authenticated Google
 * account holder is granted the `READER` permission.
 */
export type BucketObjectCanBeReadByAuthenticatedUsers = 'authenticated-read';
/**
 * The object owner is granted the `FULL_CONTROL` permission, and the bucket owner is granted the `READ` permission.
 *
 * Only relevant when specified for an object: this canned ACL is otherwise ignored when
 * specified for a bucket.
 *
 * The object owner is granted the `OWNER` permission, and the bucket owner is granted the
 * `READER` permission.
 *
 * Only relevant when specified for an object: this predefined ACL is otherwise ignored when
 * specified for a bucket.
 */
export type ObjectIsPrivateExceptToTheBucketOwner = 'bucket-owner-read';
/**
 * Both the object owner and bucket owner are granted the `FULL_CONTROL` permission.
 *
 * Only relevant when specified for an object: this canned ACL is otherwise ignored when
 * specified for a bucket.
 *
 * Both the object owner and bucket owner are granted the `OWNER` permission.
 *
 * Only relevant when specified for an object: this predefined ACL is otherwise ignored when
 * specified for a bucket.
 */
export type ObjectIsSemiPrivate = 'bucket-owner-full-control';
/**
 * The `LogDelivery` grantee group is granted `WRITE` and `READ_ACP` permissions.
 *
 * Only relevant when specified for a bucket: this canned ACL is otherwise ignored when
 * specified for an object.
 *
 * For more information about logs, see [Amazon S3 Server Access Logging][serverlogs].
 *
 * [serverlogs]: https://docs.aws.amazon.com/AmazonS3/latest/dev/ServerLogs.html
 */
export type BucketCanHaveLogsWritten = 'log-delivery-write';
/**
 * The Server-side Encryption algorithm used when storing these objects.
 */
export type AWSS3ServerSideEncryptionAlgorithms = null | AWSS3ServerSideEncryptionAlgorithms1;
/**
 * More information on each algorithm can be found in the [AWS documentation][aws_docs].
 *
 * [aws_docs]: https://docs.aws.amazon.com/AmazonS3/latest/userguide/serv-side-encryption.html
 */
export type AWSS3ServerSideEncryptionAlgorithms1 =
  EachObjectIsEncryptedWithAES256UsingAUniqueKey | EachObjectIsEncryptedWithAES256UsingKeysManagedByAWSKMS;
/**
 * This corresponds to the `SSE-S3` option.
 */
export type EachObjectIsEncryptedWithAES256UsingAUniqueKey = 'AES256';
/**
 * Depending on whether or not a KMS key ID is specified, this corresponds either to the
 * `SSE-KMS` option (keys generated/managed by KMS) or the `SSE-C` option (keys generated by
 * the customer, managed by KMS).
 */
export type EachObjectIsEncryptedWithAES256UsingKeysManagedByAWSKMS = 'aws:kms';
/**
 * See the [S3 Storage Classes][s3_storage_classes] for more details.
 *
 * [s3_storage_classes]: https://docs.aws.amazon.com/AmazonS3/latest/dev/storage-class-intro.html
 */
export type TheStorageClassForTheCreatedObjects =
  /**
   * Standard Redundancy.
   */
  | 'STANDARD'
  /**
   * Reduced Redundancy.
   */
  | 'REDUCED_REDUNDANCY'
  /**
   * Intelligent Tiering.
   */
  | 'INTELLIGENT_TIERING'
  /**
   * Infrequently Accessed.
   */
  | 'STANDARD_IA'
  /**
   * High Performance (single Availability zone).
   */
  | 'EXPRESS_ONEZONE'
  /**
   * Infrequently Accessed (single Availability zone).
   */
  | 'ONEZONE_IA'
  /**
   * Glacier Flexible Retrieval.
   */
  | 'GLACIER'
  /**
   * Glacier Instant Retrieval.
   */
  | 'GLACIER_IR'
  /**
   * Glacier Deep Archive.
   */
  | 'DEEP_ARCHIVE';
/**
 * Framing configuration.
 */
export type CoreOptionOptionCodecsEncodingFramingFramerFramingConfig = null | CodecsEncodingFramingFramerFramingConfig;
/**
 * Framing configuration.
 */
export type CodecsEncodingFramingFramerFramingConfig =
  /**
   * Event data is not delimited at all.
   */
  | {
      /**
       * Event data is not delimited at all.
       */
      method: 'bytes';
      [k: string]: unknown | undefined;
    }
  | (CodecsEncodingFramingCharacterDelimitedCharacterDelimitedEncoderConfig & {
      /**
       * Event data is delimited by a single ASCII (7-bit) character.
       */
      method: 'character_delimited';
      [k: string]: unknown | undefined;
    })
  | EventDataIsPrefixedWithItsLengthInBytes
  /**
   * Event data is delimited by a newline (LF) character.
   */
  | {
      /**
       * Event data is delimited by a newline (LF) character.
       */
      method: 'newline_delimited';
      [k: string]: unknown | undefined;
    }
  | EventDataIsPrefixedWithItsLengthInBytesAsAVarint;
/**
 * The prefix is a 32-bit unsigned integer, little endian.
 */
export type EventDataIsPrefixedWithItsLengthInBytes =
  CodecsEncodingFramingLengthDelimitedLengthDelimitedEncoderConfig & {
    /**
     * Event data is prefixed with its length in bytes.
     *
     * The prefix is a 32-bit unsigned integer, little endian.
     */
    method: 'length_delimited';
    [k: string]: unknown | undefined;
  };
/**
 * This is compatible with protobuf's length-delimited encoding.
 */
export type EventDataIsPrefixedWithItsLengthInBytesAsAVarint =
  CodecsEncodingFramingVarintLengthDelimitedVarintLengthDelimitedEncoderConfig & {
    /**
     * Event data is prefixed with its length in bytes as a varint.
     *
     * This is compatible with protobuf's length-delimited encoding.
     */
    method: 'varint_length_delimited';
    [k: string]: unknown | undefined;
  };
/**
 * Configuration for the `aws_sns` sink.
 */
export type VectorSinksAwsSSSnsConfigSnsSinkConfig = {
  /**
   * The ARN of the Amazon SNS topic to which messages are sent.
   */
  topic_arn: string;
  [k: string]: unknown | undefined;
} & VectorAwsRegionRegionOrEndpoint &
  VectorSinksAwsSSConfigBaseSSSinkConfig;
/**
 * Configuration for the `aws_sqs` sink.
 */
export type VectorSinksAwsSSSqsConfigSqsSinkConfig = {
  /**
   * The URL of the Amazon SQS queue to which messages are sent.
   */
  queue_url: string;
  [k: string]: unknown | undefined;
} & VectorAwsRegionRegionOrEndpoint &
  VectorSinksAwsSSConfigBaseSSSinkConfig;
/**
 * Configuration for the `axiom` sink.
 */
export type VectorSinksAxiomConfigAxiomConfig = {
  /**
   * Controls how acknowledgements are handled for this sink.
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * The batch settings for the sink.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: VectorSinksUtilBatchBatchConfigVectorSinksUtilBatchRealtimeSizeBasedDefaultBatchSettings;
  /**
   * The compression algorithm to use.
   *
   * @default "zstd"
   */
  compression?: VectorSinksUtilBufferCompressionCompression;
  /**
   * The Axiom dataset to write to.
   */
  dataset: string;
  /**
   * The Axiom organization ID.
   *
   * Only required when using personal tokens.
   */
  org_id?: string | null;
  /**
   * Outbound HTTP request settings.
   */
  request?: VectorSinksUtilHttpRequestConfig;
  /**
   * Optional, constrains TLS settings for this sink.
   */
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  /**
   * The Axiom API token.
   */
  token: VectorCommonSensitiveStringSensitiveString;
  [k: string]: unknown | undefined;
} & /**
 * Configuration for the URL or regional edge endpoint.
 */
{
  /**
   * The Axiom regional edge domain to use for ingestion.
   *
   * Specify the domain name only (no scheme, no path).
   * When set, data is sent to `https://{region}/v1/ingest/{dataset}`.
   * Cannot be used together with `url`.
   */
  region?: string | null;
  /**
   * URI of the Axiom endpoint to send data to.
   *
   * If a path is provided, the URL is used as-is.
   * If no path (or only `/`) is provided, `/v1/datasets/{dataset}/ingest` is appended for backwards compatibility.
   * This takes precedence over `region` if both are set (but both should not be set).
   */
  url?: string | null;
  [k: string]: unknown | undefined;
};
/**
 * Configuration for the `azure_blob` sink.
 */
export type VectorSinksAzureBlobConfigAzureBlobSinkConfig = {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: VectorSinksUtilBatchBatchConfigVectorSinksUtilBatchBulkSizeBasedDefaultBatchSettings;
  /**
   * Whether or not to append a UUID v4 token to the end of the blob key.
   *
   * The UUID is appended to the timestamp portion of the object key, such that if the blob key
   * generated is `date=2022-07-18/1658176486`, setting this field to `true` results
   * in an blob key that looks like
   * `date=2022-07-18/1658176486-30f6652c-71da-4f9f-800d-a1189c47c547`.
   *
   * This ensures there are no name collisions, and can be useful in high-volume workloads where
   * blob keys must be unique.
   */
  blob_append_uuid?: boolean | null;
  /**
   * Prefixes are useful for partitioning objects, such as by creating a blob key that
   * stores blobs under a particular directory. If using a prefix for this purpose, it must end
   * in `/` to act as a directory path. A trailing `/` is **not** automatically added.
   *
   * @default "blob/%F/"
   */
  blob_prefix?: VectorTemplateTemplate;
  /**
   * The timestamp format for the time component of the blob key.
   *
   * By default, blob keys are appended with a timestamp that reflects when the blob are sent to
   * Azure Blob Storage, such that the resulting blob key is functionally equivalent to joining
   * the blob prefix with the formatted timestamp, such as `date=2022-07-18/1658176486`.
   *
   * This would represent a `blob_prefix` set to `date=%F/` and the timestamp of Mon Jul 18 2022
   * 20:34:44 GMT+0000, with the `filename_time_format` being set to `%s`, which renders
   * timestamps in seconds since the Unix epoch.
   *
   * Supports the common [`strftime`][chrono_strftime_specifiers] specifiers found in most
   * languages.
   *
   * When set to an empty string, no timestamp is appended to the blob prefix.
   *
   * [chrono_strftime_specifiers]: https://docs.rs/chrono/latest/chrono/format/strftime/index.html#specifiers
   */
  blob_time_format?: string | null;
  /**
   * All compression algorithms use the default compression level unless otherwise specified.
   *
   * Some cloud storage API clients and browsers handle decompression transparently, so
   * depending on how they are accessed, files may not always appear to be compressed.
   *
   * @default "gzip"
   */
  compression?: VectorSinksUtilBufferCompressionCompression;
  /**
   * Authentication with an access key or shared access signature (SAS)
   * are supported authentication methods. If using a non-account SAS,
   * healthchecks will fail and will need to be disabled by setting
   * `healthcheck.enabled` to `false` for this sink
   *
   * When generating an account SAS, the following are the minimum required option
   * settings for Vector to access blob storage and pass a health check.
   * | Option                 | Value              |
   * | ---------------------- | ------------------ |
   * | Allowed services       | Blob               |
   * | Allowed resource types | Container & Object |
   * | Allowed permissions    | Read & Create      |
   */
  connection_string: VectorCommonSensitiveStringSensitiveString;
  /**
   * The Azure Blob Storage Account container name.
   */
  container_name: string;
  request?: MiddlewareSettingsForOutboundRequests;
  [k: string]: unknown | undefined;
} & CodecsEncodingConfigEncodingConfigWithFraming;
/**
 * An optional path that deserializes an empty string to `None`.
 */
export type CoreOptionOptionVectorLookupLookupV2OptionalPathOptionalValuePath =
  null | VectorLookupLookupV2OptionalPathOptionalValuePath;
/**
 * HTTP authentication should be used with HTTPS only, as the authentication credentials are passed as an
 * HTTP header without any additional encryption beyond what is provided by the transport itself.
 */
export type CoreOptionOptionVectorHttpAuth = null | VectorHttpAuth;
/**
 * HTTP authentication should be used with HTTPS only, as the authentication credentials are passed as an
 * HTTP header without any additional encryption beyond what is provided by the transport itself.
 */
export type VectorHttpAuth =
  | ConfigurationOfTheAuthenticationStrategyForHTTPRequestsBasicAuthentication
  | ConfigurationOfTheAuthenticationStrategyForHTTPRequestsBearerAuthentication
  /**
   * AWS authentication.
   */
  | {
      /**
       * The AWS authentication configuration.
       */
      auth: VectorAwsAuthAwsAuthentication;
      /**
       * The AWS service name to use for signing.
       */
      service: string;
      /**
       * AWS authentication.
       */
      strategy: 'aws';
      [k: string]: unknown | undefined;
    }
  /**
   * Custom Authorization Header Value, will be inserted into the headers as `Authorization: < value >`
   */
  | {
      /**
       * Custom Authorization Header Value, will be inserted into the headers as `Authorization: < value >`
       */
      strategy: 'custom';
      /**
       * Custom string value of the Authorization header
       */
      value: string;
      [k: string]: unknown | undefined;
    };
/**
 * When specified, events are encoded together as a single batch.
 * This is mutually exclusive with per-event encoding based on the `format` field.
 */
export type TheBatchEncodingConfigurationForEncodingEventsInBatches =
  null | EncodesEventsInApacheArrowApacheArrowIPCStreamingFormat;
/**
 * This is the streaming variant of the Arrow IPC format, which writes
 * a continuous stream of record batches.
 *
 * [apache_arrow]: https://arrow.apache.org/
 */
export type EncodesEventsInApacheArrowApacheArrowIPCStreamingFormat =
  /**
   * Configuration for Arrow IPC stream serialization
   */
  {
    /**
     * Allow null values for non-nullable fields in the schema.
     *
     * When enabled, missing or incompatible values will be encoded as null even for fields
     * marked as non-nullable in the Arrow schema. This is useful when working with downstream
     * systems that can handle null values through defaults, computed columns, or other mechanisms.
     *
     * When disabled (default), missing values for non-nullable fields will cause encoding errors,
     * ensuring all required data is present before sending to the sink.
     *
     * @default false
     */
    allow_nullable_fields?: boolean;
    [k: string]: unknown | undefined;
  } & {
    /**
     * Encodes events in [Apache Arrow][apache_arrow] IPC streaming format.
     *
     * This is the streaming variant of the Arrow IPC format, which writes
     * a continuous stream of record batches.
     *
     * [apache_arrow]: https://arrow.apache.org/
     */
    codec: 'arrow_stream';
    [k: string]: unknown | undefined;
  };
/**
 * The format to parse input data.
 */
export type DataFormat =
  /**
   * JSONEachRow.
   */
  | 'json_each_row'
  /**
   * JSONAsObject.
   */
  | 'json_as_object'
  /**
   * JSONAsString.
   */
  | 'json_as_string'
  /**
   * ArrowStream (beta).
   */
  | 'arrow_stream';
/**
 * Configuration for the `console` sink.
 */
export type VectorSinksConsoleConfigConsoleSinkConfig = {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * @default "stdout"
   */
  target?: TheStandardStreamStandardStreamsToWriteTo;
  [k: string]: unknown | undefined;
} & CodecsEncodingConfigEncodingConfigWithFraming;
/**
 * [standard_streams]: https://en.wikipedia.org/wiki/Standard_streams
 */
export type TheStandardStreamStandardStreamsToWriteTo = WriteOutputToSTDOUTStdout | WriteOutputToSTDERRStderr;
/**
 * [stdout]: https://en.wikipedia.org/wiki/Standard_streams#Standard_output_(stdout)
 */
export type WriteOutputToSTDOUTStdout = 'stdout';
/**
 * [stderr]: https://en.wikipedia.org/wiki/Standard_streams#Standard_error_(stderr)
 */
export type WriteOutputToSTDERRStderr = 'stderr';
/**
 * This codec must be configured with fields to encode.
 */
export type EncodingEncodesAnEventAsACSVMessage = CodecsEncodingFormatCsvCsvSerializerConfig & {
  /**
   * Encodes an event as a CSV message.
   *
   * This codec must be configured with fields to encode.
   */
  codec: 'csv';
  [k: string]: unknown | undefined;
};
/**
 * [json]: https://www.json.org/
 */
export type EncodingEncodesAnEventAsJSONJson = CodecsEncodingFormatJsonJsonSerializerConfig & {
  /**
   * Encodes an event as [JSON][json].
   *
   * [json]: https://www.json.org/
   */
  codec: 'json';
  [k: string]: unknown | undefined;
};
/**
 * Configuration for the `datadog_events` sink.
 */
export type VectorSinksDatadogEventsConfigDatadogEventsConfig = {
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  [k: string]: unknown | undefined;
} & VectorSinksDatadogLocalDatadogCommonConfig;
/**
 * Configuration for the `datadog_logs` sink.
 */
export type VectorSinksDatadogLogsConfigDatadogLogsConfig = {
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: {
    /**
     * The maximum size of a batch that is processed by a sink.
     *
     * This is based on the uncompressed size of the batched events, before they are
     * serialized or compressed.
     *
     * @default 4250000
     */
    max_bytes?: number | null;
    /**
     * The maximum size of a batch before it is flushed.
     *
     * @default 1000
     */
    max_events?: number | null;
    /**
     * The maximum age of a batch before it is flushed.
     *
     * @default 5
     */
    timeout_secs?: number | null;
  };
  /**
   * @default "zstd"
   */
  compression?: CoreOptionOptionVectorSinksUtilBufferCompressionCompression;
  /**
   * When enabled this sink will normalize events to conform to the Datadog Agent standard. This
   * also sends requests to the logs backend with the `DD-PROTOCOL: agent-json` header. This bool
   * will be overridden as `true` if this header has already been set in the request.headers
   * configuration setting.
   *
   * @default false
   */
  conforms_as_agent?: boolean;
  /**
   * Transformations to prepare an event for serialization.
   *
   * @default {}
   */
  encoding?: CodecsEncodingTransformerTransformer;
  /**
   * Outbound HTTP request settings.
   */
  request?: VectorSinksUtilHttpRequestConfig;
  [k: string]: unknown | undefined;
} & VectorSinksDatadogLocalDatadogCommonConfig;
/**
 * All compression algorithms use the default compression level unless otherwise specified.
 */
export type CoreOptionOptionVectorSinksUtilBufferCompressionCompression =
  null | CoreOptionOptionVectorSinksUtilBufferCompressionCompressionCompressionConfiguration;
/**
 * All compression algorithms use the default compression level unless otherwise specified.
 */
export type CoreOptionOptionVectorSinksUtilBufferCompressionCompressionCompressionConfiguration =
  /**
   * No compression.
   */
  | 'none'
  | GzipGzipCompression
  | ZlibZlibCompression
  | ZstandardZstdCompression
  | SnappySnappyCompression
  /**
   * Compression algorithm and compression level.
   */
  | {
      /**
       * Compression algorithm.
       */
      algorithm:
        /**
         * No compression.
         */
        'none' | GzipGzipCompression | ZlibZlibCompression | ZstandardZstdCompression | SnappySnappyCompression;
      level?: VectorSinksUtilBufferCompressionCompressionLevel;
      [k: string]: unknown | undefined;
    };
/**
 * Configuration for the `datadog_metrics` sink.
 */
export type VectorSinksDatadogMetricsConfigDatadogMetricsConfig = {
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: {
    /**
     * The maximum size of a batch that is processed by a sink.
     *
     * This is based on the uncompressed size of the batched events, before they are
     * serialized or compressed.
     *
     * @default null
     */
    max_bytes?: number | null;
    /**
     * The maximum size of a batch before it is flushed.
     *
     * @default 100000
     */
    max_events?: number | null;
    /**
     * The maximum age of a batch before it is flushed.
     *
     * @default 2
     */
    timeout_secs?: number | null;
  };
  /**
   * Sets the default namespace for any metrics sent.
   *
   * This namespace is only used if a metric has no existing namespace. When a namespace is
   * present, it is used as a prefix to the metric name, and separated with a period (`.`).
   *
   * @default null
   */
  default_namespace?: string | null;
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  [k: string]: unknown | undefined;
} & VectorSinksDatadogLocalDatadogCommonConfig;
/**
 * Configuration for the `datadog_traces` sink.
 */
export type VectorSinksDatadogTracesConfigDatadogTracesConfig = {
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: {
    /**
     * The maximum size of a batch that is processed by a sink.
     *
     * This is based on the uncompressed size of the batched events, before they are
     * serialized or compressed.
     *
     * @default 3000000
     */
    max_bytes?: number | null;
    /**
     * The maximum size of a batch before it is flushed.
     *
     * @default 1000
     */
    max_events?: number | null;
    /**
     * The maximum age of a batch before it is flushed.
     *
     * @default 10
     */
    timeout_secs?: number | null;
  };
  /**
   * @default null
   */
  compression?: CoreOptionOptionVectorSinksUtilBufferCompressionCompression;
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  [k: string]: unknown | undefined;
} & VectorSinksDatadogLocalDatadogCommonConfig;
/**
 * Configuration for the `doris` sink.
 */
export type VectorSinksDorisConfigDorisConfig = {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  auth?: CoreOptionOptionVectorHttpAuth;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: VectorSinksUtilBatchBatchConfigVectorSinksUtilBatchRealtimeSizeBasedDefaultBatchSettings;
  /**
   * Compression algorithm to use for HTTP requests.
   *
   * @default "none"
   */
  compression?: VectorSinksUtilBufferCompressionCompression;
  /**
   * The database that contains the table data will be inserted into.
   */
  database: VectorTemplateTemplate;
  /**
   * Options for determining the health of Doris endpoints.
   *
   * @default null
   */
  distribution?: CoreOptionOptionVectorSinksUtilServiceHealthHealthConfig;
  /**
   * @default []
   */
  endpoints?: AListOfDorisEndpointsToSendLogsTo;
  /**
   * @default {}
   */
  headers?: CustomHTTPHeadersToAddToTheRequest;
  /**
   * The prefix for Stream Load label.
   * The final label will be in format: `{label_prefix}_{database}_{table}_{timestamp}_{uuid}`.
   *
   * @default "vector"
   */
  label_prefix?: string;
  /**
   * Enable request logging.
   *
   * @default false
   */
  log_request?: boolean;
  /**
   * Number of retries attempted before failing.
   *
   * @default -1
   */
  max_retries?: number;
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  /**
   * The table data is inserted into.
   */
  table: VectorTemplateTemplate;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
} & CodecsEncodingConfigEncodingConfigWithFraming;
/**
 * Options for determining the health of an endpoint.
 */
export type CoreOptionOptionVectorSinksUtilServiceHealthHealthConfig = null | VectorSinksUtilServiceHealthHealthConfig;
/**
 * The endpoint must contain an HTTP scheme, and may specify a
 * hostname or IP address and port.
 */
export type AListOfDorisEndpointsToSendLogsTo = VectorSinksUtilUriUriSerde[];
/**
 * Amazon OpenSearch Serverless requires this option to be set to `auto` (the default).
 */
export type TheAPIVersionOfElasticsearch =
  | AutoDetectTheAPIVersion
  /**
   * Use the Elasticsearch 6.x API.
   */
  | 'v6'
  /**
   * Use the Elasticsearch 7.x API.
   */
  | 'v7'
  /**
   * Use the Elasticsearch 8.x API.
   */
  | 'v8';
/**
 * If the [cluster state version endpoint][es_version] isn't reachable, a warning is logged to
 * stdout, and the version is assumed to be V6 if the `suppress_type_name` option is set to
 * `true`. Otherwise, the version is assumed to be V8. In the future, the sink instead
 * returns an error during configuration parsing, since a wrongly assumed version could lead to
 * incorrect API calls.
 *
 * [es_version]: https://www.elastic.co/guide/en/elasticsearch/reference/current/cluster-state.html#cluster-state-api-path-params
 */
export type AutoDetectTheAPIVersion = 'auto';
/**
 * Configuration of the region/endpoint to use when interacting with an AWS service.
 */
export type CoreOptionOptionVectorAwsRegionRegionOrEndpoint = null | VectorAwsRegionRegionOrEndpoint;
/**
 * Possible values are `internal`, `external` or `external_gt` and `external_gte`.
 *
 * [es_index_versioning]: https://www.elastic.co/guide/en/elasticsearch/reference/current/docs-index_.html#index-versioning
 */
export type VersionType =
  /**
   * The `internal` type.
   */
  | 'internal'
  /**
   * The `external` or `external_gt` type.
   */
  | 'external'
  /**
   * The `external_gte` type.
   */
  | 'external_gte';
/**
 * Elasticsearch Data Streams only support the `create` action.
 *
 * If the mode is set to `data_stream` and a `timestamp` field is present in a message,
 * Vector renames this field to the expected `@timestamp` to comply with the Elastic Common Schema.
 */
export type IngestsDocumentsInBulkUsingTheBulkAPICreateAction = 'data_stream';
/**
 * Configuration of the query parameter value for HTTP requests.
 */
export type VectorHttpQueryParameterValue = VectorHttpParameterValue | VectorHttpParameterValue[];
/**
 * Represents a query parameter value, which can be a simple string or a typed object
 * indicating whether the value is a string or a VRL expression.
 */
export type VectorHttpParameterValue =
  | string
  /**
   * A value with an explicit type.
   */
  | {
      /**
       * The parameter type, indicating how the `value` should be treated.
       *
       * @default "string"
       */
      type?: VectorHttpParamType;
      /**
       * The raw value of the parameter.
       */
      value: string;
    };
/**
 * The type of a query parameter's value, determines if it's treated as a plain string or a VRL expression.
 */
export type VectorHttpParamType =
  /**
   * The parameter value is a plain string.
   */
  | 'string'
  /**
   * The parameter value is a VRL expression that is evaluated before each request.
   */
  | 'vrl';
/**
 * Configuration for the `file` sink.
 */
export type VectorSinksFileFileSinkConfig = {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Compression configuration.
   *
   * @default "none"
   */
  compression?:
    | GzipGzipCompression
    | ZstandardZstdCompression
    /**
     * No compression.
     */
    | 'none';
  /**
   * After not receiving any events in this amount of time, the file is flushed and closed.
   *
   * @default 30
   */
  idle_timeout_secs?: SerdeWithDurationSeconds;
  /**
   * Configuration of internal metrics for file-based components.
   *
   * @default {"include_file_tag":false}
   */
  internal_metrics?: VectorInternalEventsFileFileInternalMetricsConfig;
  /**
   * Compression format extension must be explicit.
   */
  path: VectorTemplateTemplate;
  /**
   * @default null
   */
  timezone?: CoreOptionOptionVrlCompilerDatetimeTimeZone;
  /**
   * Configuration for truncating files.
   *
   * @default {"after_close_time_secs":null,"after_modified_time_secs":null,"after_secs":null}
   */
  truncate?: {
    /**
     * If this is set, files will be truncated after being closed for a set amount of seconds.
     *
     * @default null
     */
    after_close_time_secs?: number | null;
    /**
     * If this is set, files will be truncated after set amount of seconds of no modifications.
     *
     * @default null
     */
    after_modified_time_secs?: number | null;
    /**
     * If this is set, files will be truncated after set amount of seconds regardless of the state.
     *
     * @default null
     */
    after_secs?: number | null;
  };
  [k: string]: unknown | undefined;
} & CodecsEncodingConfigEncodingConfigWithFraming;
/**
 * Configuration for the `gcp_chronicle_unstructured` sink.
 */
export type VectorSinksGcpChronicleChronicleUnstructuredChronicleUnstructuredConfig = {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: {
    /**
     * The maximum size of a batch that is processed by a sink.
     *
     * This is based on the uncompressed size of the batched events, before they are
     * serialized or compressed.
     *
     * @default 1000000
     */
    max_bytes?: number | null;
    /**
     * The maximum size of a batch before it is flushed.
     *
     * @default null
     */
    max_events?: number | null;
    /**
     * The maximum age of a batch before it is flushed.
     *
     * @default 15
     */
    timeout_secs?: number | null;
  };
  /**
   * @default "none"
   */
  compression?: VectorSinksGcpChronicleChronicleUnstructuredChronicleUnstructuredConfigCompressionConfiguration;
  /**
   * The Unique identifier (UUID) corresponding to the Chronicle instance.
   */
  customer_id: string;
  /**
   * Encoding configuration.
   * Configures how events are encoded into raw bytes.
   * The selected encoding also determines which input types (logs, metrics, traces) are supported.
   */
  encoding: CodecsEncodingConfigEncodingConfig;
  /**
   * The endpoint to send data to.
   */
  endpoint?: string | null;
  /**
   * The default `log_type` to attach to events if the template in `log_type` cannot be resolved.
   */
  fallback_log_type?: string | null;
  /**
   * A set of labels that are attached to each batch of events.
   */
  labels?: {
    [k: string]: string | undefined;
  } | null;
  /**
   * This must be one of the [supported log types][unstructured_log_types_doc], otherwise
   * Chronicle rejects the entry with an error.
   *
   * [unstructured_log_types_doc]: https://cloud.google.com/chronicle/docs/ingestion/parser-list/supported-default-parsers
   */
  log_type: VectorTemplateTemplate;
  /**
   * User-configured environment namespace to identify the data domain the logs originated from.
   */
  namespace?: CoreOptionOptionVectorTemplateTemplate;
  /**
   * The GCP region to use.
   */
  region?:
    | null
    /**
     * European Multi region
     */
    | 'eu'
    /**
     * US Multi region
     */
    | 'us'
    /**
     * APAC region (this is the same as the Singapore region endpoint retained for backwards compatibility)
     */
    | 'asia'
    /**
     * SãoPaulo Region
     */
    | 'são_paulo'
    /**
     * Canada Region
     */
    | 'canada'
    /**
     * Dammam Region
     */
    | 'dammam'
    /**
     * Doha Region
     */
    | 'doha'
    /**
     * Frankfurt Region
     */
    | 'frankfurt'
    /**
     * London Region
     */
    | 'london'
    /**
     * Mumbai Region
     */
    | 'mumbai'
    /**
     * Paris Region
     */
    | 'paris'
    /**
     * Singapore Region
     */
    | 'singapore'
    /**
     * Sydney Region
     */
    | 'sydney'
    /**
     * TelAviv Region
     */
    | 'tel_aviv'
    /**
     * Tokyo Region
     */
    | 'tokyo'
    /**
     * Turin Region
     */
    | 'turin'
    /**
     * Zurich Region
     */
    | 'zurich';
  request?: MiddlewareSettingsForOutboundRequests;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
} & VectorGcpGcpAuthConfig;
/**
 * All compression algorithms use the default compression level unless otherwise specified.
 */
export type VectorSinksGcpChronicleChronicleUnstructuredChronicleUnstructuredConfigCompressionConfiguration =
  /**
   * No compression.
   */
  | 'none'
  | GzipGzipCompression
  /**
   * Compression algorithm and compression level.
   */
  | {
      /**
       * Compression algorithm.
       */
      algorithm:
        /**
         * No compression.
         */
        'none' | GzipGzipCompression;
      level?: VectorSinksUtilBufferCompressionCompressionLevel;
    };
/**
 * Configuration for the `gcp_cloud_storage` sink.
 */
export type VectorSinksGcpCloudStorageGcsSinkConfig = {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  acl?: ThePredefinedACLToApplyToCreatedObjects;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: VectorSinksUtilBatchBatchConfigVectorSinksUtilBatchBulkSizeBasedDefaultBatchSettings;
  /**
   * The GCS bucket name.
   */
  bucket: string;
  /**
   * Sets the `Cache-Control` header for the created objects.
   *
   * Directly comparable to the `Cache-Control` HTTP header.
   */
  cache_control?: string | null;
  /**
   * All compression algorithms use the default compression level unless otherwise specified.
   *
   * Some cloud storage API clients and browsers handle decompression transparently, so
   * depending on how they are accessed, files may not always appear to be compressed.
   *
   * @default "none"
   */
  compression?: VectorSinksUtilBufferCompressionCompression;
  /**
   * Overrides what content encoding has been applied to the object.
   *
   * Directly comparable to the `Content-Encoding` HTTP header.
   *
   * If not specified, the compression scheme used dictates this value.
   */
  content_encoding?: string | null;
  /**
   * Overrides the MIME type of the created objects.
   *
   * Directly comparable to the `Content-Type` HTTP header.
   *
   * If not specified, defaults to the encoder's content type.
   */
  content_type?: string | null;
  /**
   * API endpoint for Google Cloud Storage
   *
   * @default "https://storage.googleapis.com"
   */
  endpoint?: string;
  /**
   * Whether or not to append a UUID v4 token to the end of the object key.
   *
   * The UUID is appended to the timestamp portion of the object key, such that if the object key
   * generated is `date=2022-07-18/1658176486`, setting this field to `true` results
   * in an object key that looks like `date=2022-07-18/1658176486-30f6652c-71da-4f9f-800d-a1189c47c547`.
   *
   * This ensures there are no name collisions, and can be useful in high-volume workloads where
   * object keys must be unique.
   *
   * @default true
   */
  filename_append_uuid?: boolean;
  /**
   * The filename extension to use in the object key.
   *
   * If not specified, the extension is determined by the compression scheme used.
   */
  filename_extension?: string | null;
  /**
   * The timestamp format for the time component of the object key.
   *
   * By default, object keys are appended with a timestamp that reflects when the objects are
   * sent to S3, such that the resulting object key is functionally equivalent to joining the key
   * prefix with the formatted timestamp, such as `date=2022-07-18/1658176486`.
   *
   * This would represent a `key_prefix` set to `date=%F/` and the timestamp of Mon Jul 18 2022
   * 20:34:44 GMT+0000, with the `filename_time_format` being set to `%s`, which renders
   * timestamps in seconds since the Unix epoch.
   *
   * Supports the common [`strftime`][chrono_strftime_specifiers] specifiers found in most
   * languages.
   *
   * When set to an empty string, no timestamp is appended to the key prefix.
   *
   * [chrono_strftime_specifiers]: https://docs.rs/chrono/latest/chrono/format/strftime/index.html#specifiers
   *
   * @default "%s"
   */
  filename_time_format?: string;
  /**
   * A prefix to apply to all object keys.
   *
   * Prefixes are useful for partitioning objects, such as by creating an object key that
   * stores objects under a particular directory. If using a prefix for this purpose, it must end
   * in `/` in order to act as a directory path. A trailing `/` is **not** automatically added.
   */
  key_prefix?: string | null;
  metadata?: TheSetOfMetadataKeyValuePairsForTheCreatedObjects;
  request?: MiddlewareSettingsForOutboundRequests;
  storage_class?: TheStorageClassForCreatedObjects;
  /**
   * @default null
   */
  timezone?: CoreOptionOptionVrlCompilerDatetimeTimeZone;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
} & CodecsEncodingConfigEncodingConfigWithFraming &
  VectorGcpGcpAuthConfig;
/**
 * For more information, see [Predefined ACLs][predefined_acls].
 *
 * [predefined_acls]: https://cloud.google.com/storage/docs/access-control/lists#predefined-acl
 */
export type ThePredefinedACLToApplyToCreatedObjects = null | GCSPredefinedACLs;
/**
 * For more information, see [Predefined ACLs][predefined_acls].
 *
 * [predefined_acls]: https://cloud.google.com/storage/docs/access-control/lists#predefined-acl
 */
export type GCSPredefinedACLs = (
  | BucketObjectCanBeReadByAuthenticatedUsers
  | ObjectIsSemiPrivate
  | ObjectIsPrivateExceptToTheBucketOwner
  | BucketObjectArePrivate
  | BucketObjectArePrivateWithinTheProject
  | BucketObjectCanBeReadPublicly
) &
  string;
/**
 * Project owners and project editors are granted the `OWNER` permission, and anyone who is
 * part of the project team is granted the `READER` permission.
 *
 * This is the default.
 */
export type BucketObjectArePrivateWithinTheProject = 'project-private';
/**
 * For more information, see the [custom metadata][custom_metadata] documentation.
 *
 * [custom_metadata]: https://cloud.google.com/storage/docs/metadata#custom-metadata
 */
export type TheSetOfMetadataKeyValuePairsForTheCreatedObjects = {
  [k: string]: string | undefined;
} | null;
/**
 * For more information, see the [storage classes][storage_classes] documentation.
 *
 * [storage_classes]: https://cloud.google.com/storage/docs/storage-classes
 */
export type TheStorageClassForCreatedObjects = null | GCSStorageClasses;
/**
 * For more information, see [Storage classes][storage_classes].
 *
 * [storage_classes]: https://cloud.google.com/storage/docs/storage-classes
 */
export type GCSStorageClasses = (
  | StandardStorage
  /**
   * Nearline storage.
   */
  | 'NEARLINE'
  /**
   * Coldline storage.
   */
  | 'COLDLINE'
  /**
   * Archive storage.
   */
  | 'ARCHIVE'
) &
  string;
/**
 * This is the default.
 */
export type StandardStorage = 'STANDARD';
/**
 * Configuration for the `gcp_pubsub` sink.
 */
export type VectorSinksGcpPubsubPubsubConfig = {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: {
    /**
     * The maximum size of a batch that is processed by a sink.
     *
     * This is based on the uncompressed size of the batched events, before they are
     * serialized or compressed.
     *
     * @default 10000000
     */
    max_bytes?: number | null;
    /**
     * The maximum size of a batch before it is flushed.
     *
     * @default 1000
     */
    max_events?: number | null;
    /**
     * The maximum age of a batch before it is flushed.
     *
     * @default 1
     */
    timeout_secs?: number | null;
  };
  /**
   * Encoding configuration.
   * Configures how events are encoded into raw bytes.
   * The selected encoding also determines which input types (logs, metrics, traces) are supported.
   */
  encoding: CodecsEncodingConfigEncodingConfig;
  /**
   * The endpoint to which to publish events.
   *
   * The scheme (`http` or `https`) must be specified. No path should be included since the paths defined
   * by the [`GCP Pub/Sub`][pubsub_api] API are used.
   *
   * The trailing slash `/` must not be included.
   *
   * [pubsub_api]: https://cloud.google.com/pubsub/docs/reference/rest
   *
   * @default "https://pubsub.googleapis.com"
   */
  endpoint?: string;
  /**
   * The project name to which to publish events.
   */
  project: string;
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  /**
   * @default null
   */
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  /**
   * The topic within the project to which to publish events.
   */
  topic: string;
  [k: string]: unknown | undefined;
} & VectorGcpGcpAuthConfig;
/**
 * Configuration for the `gcp_stackdriver_logs` sink.
 */
export type VectorSinksGcpStackdriverLogsConfigStackdriverConfig = {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: VectorSinksUtilBatchBatchConfigVectorSinksUtilBatchRealtimeSizeBasedDefaultBatchSettings;
  /**
   * Transformations to prepare an event for serialization.
   *
   * @default {}
   */
  encoding?: CodecsEncodingTransformerTransformer;
  /**
   * This is a name you create to identify this log stream.
   */
  log_id: VectorTemplateTemplate;
  request?: MiddlewareSettingsForOutboundRequests;
  resource: VectorSinksGcpStackdriverLogsConfigStackdriverConfigResourceAMonitoredResource;
  /**
   * The named field is removed from the log event if present, and must be either an integer
   * between 0 and 800 or a string containing one of the [severity level names][sev_names] (case
   * is ignored) or a common prefix such as `err`.
   *
   * If no severity key is specified, the severity of outgoing records is set to 0 (`DEFAULT`).
   *
   * See the [GCP Stackdriver Logging LogSeverity description][logsev_docs] for more details on
   * the value of the `severity` field.
   *
   * [sev_names]: https://cloud.google.com/logging/docs/reference/v2/rest/v2/LogEntry#logseverity
   * [logsev_docs]: https://cloud.google.com/logging/docs/reference/v2/rest/v2/LogEntry#logseverity
   */
  severity_key?: CoreOptionOptionVectorLookupLookupV2ConfigValuePath;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
} & (
  | TheBillingAccountIDToWhichToPublishLogs
  | TheFolderIDToWhichToPublishLogs
  | TheOrganizationIDToWhichToPublishLogs
  | TheProjectIDToWhichToPublishLogs
) &
  /**
   * Label Configuration.
   */
  {
    /**
     * A map of key, value pairs that provides additional information about the log entry.
     *
     * @default {}
     */
    labels?: {
      [k: string]: VectorTemplateTemplate | undefined;
    };
    /**
     * The value of this field is used to retrieve the associated labels from the `jsonPayload`
     * and extract their values to set as LogEntry labels.
     *
     * @default "logging.googleapis.com/labels"
     */
    labels_key?: string | null;
    [k: string]: unknown | undefined;
  } & VectorGcpGcpAuthConfig;
/**
 * The monitored resource to associate the logs with.
 */
export type VectorSinksGcpStackdriverLogsConfigStackdriverConfigResourceAMonitoredResource = {
  /**
   * The monitored resource type.
   *
   * For example, the type of a Compute Engine VM instance is `gce_instance`.
   * See the [Google Cloud Platform monitored resource documentation][gcp_resources] for
   * more details.
   *
   * [gcp_resources]: https://cloud.google.com/monitoring/api/resources
   */
  type: string;
  [k: string]: unknown | undefined;
} & /**
 * Type-specific labels.
 */
{
  [k: string]: VectorTemplateTemplate | undefined;
};
/**
 * Configuration for the `gcp_stackdriver_metrics` sink.
 */
export type VectorSinksGcpStackdriverMetricsConfigStackdriverConfig = {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: {
    /**
     * The maximum size of a batch that is processed by a sink.
     *
     * This is based on the uncompressed size of the batched events, before they are
     * serialized or compressed.
     *
     * @default null
     */
    max_bytes?: number | null;
    /**
     * The maximum size of a batch before it is flushed.
     *
     * @default 1
     */
    max_events?: number | null;
    /**
     * The maximum age of a batch before it is flushed.
     *
     * @default 1
     */
    timeout_secs?: number | null;
  };
  /**
   * The default namespace to use for metrics that do not have one.
   *
   * Metrics with the same name can only be differentiated by their namespace, and not all
   * metrics have their own namespace.
   *
   * @default "namespace"
   */
  default_namespace?: string;
  /**
   * The project ID to which to publish metrics.
   *
   * See the [Google Cloud Platform project management documentation][project_docs] for more details.
   *
   * [project_docs]: https://cloud.google.com/resource-manager/docs/creating-managing-projects
   */
  project_id: string;
  request?: MiddlewareSettingsForOutboundRequests;
  resource: VectorSinksGcpStackdriverMetricsConfigStackdriverConfigResourceAMonitoredResource;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
} & VectorGcpGcpAuthConfig;
/**
 * The monitored resource to associate the metrics with.
 */
export type VectorSinksGcpStackdriverMetricsConfigStackdriverConfigResourceAMonitoredResource = {
  /**
   * The monitored resource type.
   *
   * For example, the type of a Compute Engine VM instance is `gce_instance`.
   */
  type: string;
  [k: string]: unknown | undefined;
} & /**
 * Type-specific labels.
 */
{
  [k: string]: string | undefined;
};
/**
 * Configuration for the `greptimedb` sink.
 */
export type VectorSinksGreptimedbMetricsConfigGreptimeDBConfig =
  VectorSinksGreptimedbMetricsConfigGreptimeDBMetricsConfig;
/**
 * Configuration for the `http` sink.
 */
export type VectorSinksHttpConfigHttpSinkConfig = {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  auth?: CoreOptionOptionVectorHttpAuth;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: VectorSinksUtilBatchBatchConfigVectorSinksUtilBatchRealtimeSizeBasedDefaultBatchSettings;
  /**
   * All compression algorithms use the default compression level unless otherwise specified.
   *
   * @default "none"
   */
  compression?: VectorSinksUtilBufferCompressionCompression;
  /**
   * A list of custom headers to add to each request.
   * @deprecated
   */
  headers?: {
    [k: string]: string | undefined;
  } | null;
  /**
   * The HTTP method to use when making the request.
   *
   * @default "post"
   */
  method?: HTTPMethod;
  /**
   * A string to prefix the payload with.
   *
   * This option is ignored if the encoding is not character delimited JSON.
   *
   * If specified, the `payload_suffix` must also be specified and together they must produce a valid JSON object.
   *
   * @default ""
   */
  payload_prefix?: string;
  /**
   * A string to suffix the payload with.
   *
   * This option is ignored if the encoding is not character delimited JSON.
   *
   * If specified, the `payload_prefix` must also be specified and together they must produce a valid JSON object.
   *
   * @default ""
   */
  payload_suffix?: string;
  /**
   * Outbound HTTP request settings.
   */
  request?: VectorSinksUtilHttpRequestConfig;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  /**
   * This should include the protocol and host, but can also include the port, path, and any other valid part of a URI.
   */
  uri: VectorTemplateTemplate;
  [k: string]: unknown | undefined;
} & CodecsEncodingConfigEncodingConfigWithFraming;
/**
 * A subset of the HTTP methods described in [RFC 9110, section 9.1][rfc9110] are supported.
 *
 * [rfc9110]: https://datatracker.ietf.org/doc/html/rfc9110#section-9.1
 */
export type HTTPMethod =
  /**
   * GET.
   */
  | 'get'
  /**
   * HEAD.
   */
  | 'head'
  /**
   * POST.
   */
  | 'post'
  /**
   * PUT.
   */
  | 'put'
  /**
   * DELETE.
   */
  | 'delete'
  /**
   * OPTIONS.
   */
  | 'options'
  /**
   * TRACE.
   */
  | 'trace'
  /**
   * PATCH.
   */
  | 'patch';
/**
 * An optional path that deserializes an empty string to `None`.
 */
export type VectorLookupLookupV2OptionalPathOptionalTargetPath = string;
/**
 * Can be used to tag events by specifying fields starting with `#`.
 *
 * For more information, see [Humio’s Format of Data][humio_data_format].
 *
 * [humio_data_format]: https://docs.humio.com/integrations/data-shippers/hec/#format-of-data
 */
export type EventFieldsToBeAddedToHumioSExtraFields = VectorLookupLookupV2ConfigValuePath[];
/**
 * Configuration for the `humio_metrics` sink.
 */
export type VectorSinksHumioMetricsHumioMetricsConfig = {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: VectorSinksUtilBatchBatchConfigVectorSinksSplunkHecCommonUtilSplunkHecDefaultBatchSettings;
  /**
   * All compression algorithms use the default compression level unless otherwise specified.
   *
   * @default "none"
   */
  compression?: VectorSinksUtilBufferCompressionCompression;
  /**
   * The base URL of the Humio instance.
   *
   * The scheme (`http` or `https`) must be specified. No path should be included since the paths defined
   * by the [`Splunk`][splunk] API are used.
   *
   * [splunk]: https://docs.splunk.com/Documentation/Splunk/8.0.0/Data/HECRESTendpoints
   *
   * @default "https://cloud.humio.com"
   */
  endpoint?: string;
  /**
   * If unset, Humio defaults it to none.
   */
  event_type?: CoreOptionOptionVectorTemplateTemplate;
  /**
   * By default, the [global `log_schema.host_key` option][global_host_key] is used if log
   * events are Legacy namespaced, or the semantic meaning of "host" is used, if defined.
   *
   * [global_host_key]: https://vector.dev/docs/reference/configuration/global-options/#log_schema.host_key
   *
   * @default "host"
   */
  host_key?: VectorLookupLookupV2OptionalPathOptionalValuePath;
  /**
   * In public-facing APIs, this must (if present) be equal to the repository used to create the ingest token used for authentication.
   *
   * In private cluster setups, Humio can be configured to allow these to be different.
   *
   * For more information, see [Humio’s Format of Data][humio_data_format].
   *
   * [humio_data_format]: https://docs.humio.com/integrations/data-shippers/hec/#format-of-data
   *
   * @default null
   */
  index?: CoreOptionOptionVectorTemplateTemplate;
  /**
   * @default []
   */
  indexed_fields?: EventFieldsToBeAddedToHumioSExtraFields;
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  /**
   * Typically the filename the metrics originated from. Maps to `@source` in Humio.
   */
  source?: CoreOptionOptionVectorTemplateTemplate;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  /**
   * The Humio ingestion token.
   */
  token: VectorCommonSensitiveStringSensitiveString;
  [k: string]: unknown | undefined;
} & VectorTransformsMetricToLogMetricToLogConfig;
/**
 * Configuration for the `influxdb_logs` sink.
 */
export type VectorSinksInfluxdbLogsInfluxDbLogsConfig = {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: {
    /**
     * The maximum size of a batch that is processed by a sink.
     *
     * This is based on the uncompressed size of the batched events, before they are
     * serialized or compressed.
     *
     * @default 1000000
     */
    max_bytes?: number | null;
    /**
     * The maximum size of a batch before it is flushed.
     *
     * @default null
     */
    max_events?: number | null;
    /**
     * The maximum age of a batch before it is flushed.
     *
     * @default 1
     */
    timeout_secs?: number | null;
  };
  /**
   * Transformations to prepare an event for serialization.
   *
   * @default {}
   */
  encoding?: CodecsEncodingTransformerTransformer;
  /**
   * The endpoint to send data to.
   *
   * This should be a full HTTP URI, including the scheme, host, and port.
   */
  endpoint: string;
  /**
   * The setting of `log_schema.host_key`, usually `host`, is used here by default.
   */
  host_key?: CoreOptionOptionVectorLookupLookupV2OptionalPathOptionalValuePath;
  /**
   * The name of the InfluxDB measurement that is written to.
   */
  measurement?: string | null;
  /**
   * The setting of `log_schema.message_key`, usually `message`, is used here by default.
   */
  message_key?: CoreOptionOptionVectorLookupLookupV2OptionalPathOptionalValuePath;
  /**
   * The namespace of the measurement name to use.
   *
   * When specified, the measurement name is `<namespace>.vector`.
   * @deprecated
   */
  namespace?: string | null;
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  /**
   * The setting of `log_schema.source_type_key`, usually `source_type`, is used here by default.
   */
  source_type_key?: CoreOptionOptionVectorLookupLookupV2OptionalPathOptionalValuePath;
  /**
   * The list of names of log fields that should be added as tags to each measurement.
   *
   * By default Vector adds `metric_type` as well as the configured `log_schema.host_key` and
   * `log_schema.source_type_key` options.
   *
   * @default []
   */
  tags?: string[];
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
} & CoreOptionOptionVectorSinksInfluxdbInfluxDb1Settings &
  CoreOptionOptionVectorSinksInfluxdbInfluxDb2Settings;
/**
 * Configuration settings for InfluxDB v0.x/v1.x.
 */
export type CoreOptionOptionVectorSinksInfluxdbInfluxDb1Settings = null | VectorSinksInfluxdbInfluxDb1Settings;
/**
 * Configuration settings for InfluxDB v2.x.
 */
export type CoreOptionOptionVectorSinksInfluxdbInfluxDb2Settings = null | VectorSinksInfluxdbInfluxDb2Settings;
/**
 * Configuration for the `influxdb_metrics` sink.
 */
export type VectorSinksInfluxdbMetricsInfluxDbConfig = {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: {
    /**
     * The maximum size of a batch that is processed by a sink.
     *
     * This is based on the uncompressed size of the batched events, before they are
     * serialized or compressed.
     *
     * @default null
     */
    max_bytes?: number | null;
    /**
     * The maximum size of a batch before it is flushed.
     *
     * @default 20
     */
    max_events?: number | null;
    /**
     * The maximum age of a batch before it is flushed.
     *
     * @default 1
     */
    timeout_secs?: number | null;
  };
  /**
   * Sets the default namespace for any metrics sent.
   *
   * This namespace is only used if a metric has no existing namespace. When a namespace is
   * present, it is used as a prefix to the metric name, and separated with a period (`.`).
   */
  default_namespace?: string | null;
  /**
   * The endpoint to send data to.
   *
   * This should be a full HTTP URI, including the scheme, host, and port.
   */
  endpoint: string;
  /**
   * The list of quantiles to calculate when sending distribution metrics.
   *
   * @default [0.5,0.75,0.9,0.95,0.99]
   */
  quantiles?: number[];
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  /**
   * A map of additional tags, in the key/value pair format, to add to each measurement.
   */
  tags?: {
    [k: string]: string | undefined;
  } | null;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
} & CoreOptionOptionVectorSinksInfluxdbInfluxDb1Settings &
  CoreOptionOptionVectorSinksInfluxdbInfluxDb2Settings;
/**
 * Configuration for the `kafka` sink.
 */
export type VectorSinksKafkaConfigKafkaSinkConfig = {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: {
    /**
     * The maximum size of a batch that is processed by a sink.
     *
     * This is based on the uncompressed size of the batched events, before they are
     * serialized or compressed.
     *
     * @default null
     */
    max_bytes?: number | null;
    /**
     * The maximum size of a batch before it is flushed.
     *
     * @default null
     */
    max_events?: number | null;
    /**
     * The maximum age of a batch before it is flushed.
     *
     * @default 1
     */
    timeout_secs?: number | null;
  };
  /**
   * A comma-separated list of Kafka bootstrap servers.
   *
   * These are the servers in a Kafka cluster that a client should use to bootstrap its
   * connection to the cluster, allowing discovery of all the other hosts in the cluster.
   *
   * Must be in the form of `host:port`, and comma-separated.
   */
  bootstrap_servers: string;
  /**
   * Supported compression types for Kafka.
   *
   * @default "none"
   */
  compression?:
    /**
     * No compression.
     */
    | 'none'
    /**
     * Gzip.
     */
    | 'gzip'
    /**
     * Snappy.
     */
    | 'snappy'
    /**
     * LZ4.
     */
    | 'lz4'
    /**
     * Zstandard.
     */
    | 'zstd';
  /**
   * Encoding configuration.
   * Configures how events are encoded into raw bytes.
   * The selected encoding also determines which input types (logs, metrics, traces) are supported.
   */
  encoding: CodecsEncodingConfigEncodingConfig;
  /**
   * If omitted, no headers are written.
   */
  headers_key?: CoreOptionOptionVectorLookupLookupV2ConfigTargetPath;
  /**
   * The topic name to use for healthcheck. If omitted, `topic` is used.
   * This option helps prevent healthcheck warnings when `topic` is templated.
   *
   * It is ignored when healthcheck is disabled.
   */
  healthcheck_topic?: string | null;
  /**
   * If the field does not exist in the log or in the tags, a blank value is used. If
   * unspecified, the key is not sent.
   *
   * Kafka uses a hash of the key to choose the partition or uses round-robin if the record has
   * no key.
   */
  key_field?: CoreOptionOptionVectorLookupLookupV2ConfigTargetPath;
  /**
   * @default {}
   */
  librdkafka_options?: AMapOfAdvancedOptionsToPassDirectlyToTheUnderlyingLibrdkafkaClient;
  /**
   * Local message timeout, in milliseconds.
   *
   * @default 300000
   */
  message_timeout_ms?: SerdeWithDurationMilliSeconds;
  /**
   * The time window used for the `rate_limit_num` option.
   *
   * @default 1
   */
  rate_limit_duration_secs?: number;
  /**
   * The maximum number of requests allowed within the `rate_limit_duration_secs` time window.
   */
  rate_limit_num?: number;
  /**
   * Default timeout, in milliseconds, for network requests.
   *
   * @default 60000
   */
  socket_timeout_ms?: SerdeWithDurationMilliSeconds;
  /**
   * The Kafka topic name to write events to.
   */
  topic: VectorTemplateTemplate;
  [k: string]: unknown | undefined;
} & VectorKafkaKafkaAuthConfig;
/**
 * A span of time, in whole milliseconds.
 */
export type SerdeWithDurationMilliSeconds = number;
/**
 * Configuration for SASL authentication when interacting with Kafka.
 */
export type CoreOptionOptionVectorKafkaKafkaSaslConfig = null | VectorKafkaKafkaSaslConfig;
/**
 * Configuration for the `logdna` sink.
 */
export type VectorSinksMezmoLogdnaConfig = VectorSinksMezmoMezmoConfig;
/**
 * Some sources may generate events with timestamps that aren't in chronological order. Even though the
 * sink sorts the events before sending them to Loki, there is a chance that another event could come in
 * that is out of order with the latest events sent to Loki. Prior to Loki 2.4.0, this
 * was not supported and would result in an error during the push request.
 *
 * If you're using Loki 2.4.0 or newer, `Accept` is the preferred action, which lets Loki handle
 * any necessary sorting/reordering. If you're using an earlier version, then you must use `Drop`
 * or `RewriteTimestamp` depending on which option makes the most sense for your use case.
 */
export type OutOfOrderEventBehavior =
  | AcceptTheEvent
  /**
   * Rewrite the timestamp of the event to the timestamp of the latest event seen by the sink.
   */
  | 'rewrite_timestamp'
  /**
   * Drop the event.
   */
  | 'drop';
/**
 * The event is not dropped and is sent without modification.
 *
 * Requires Loki 2.4.0 or newer.
 */
export type AcceptTheEvent = 'accept';
/**
 * Configuration for the `mqtt` sink
 */
export type VectorSinksMqttConfigMqttSinkConfig = {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * If set to true, the MQTT session is cleaned on login.
   *
   * @default false
   */
  clean_session?: boolean;
  /**
   * Encoding configuration.
   * Configures how events are encoded into raw bytes.
   * The selected encoding also determines which input types (logs, metrics, traces) are supported.
   */
  encoding: CodecsEncodingConfigEncodingConfig;
  /**
   * Supported Quality of Service types for MQTT.
   *
   * @default "atleastonce"
   */
  quality_of_service?:
    /**
     * AtLeastOnce.
     */
    | 'atleastonce'
    /**
     * AtMostOnce.
     */
    | 'atmostonce'
    /**
     * ExactlyOnce.
     */
    | 'exactlyonce';
  /**
   * Whether the messages should be retained by the server
   *
   * @default false
   */
  retain?: boolean;
  /**
   * MQTT publish topic (templates allowed)
   */
  topic: VectorTemplateTemplate;
  [k: string]: unknown | undefined;
} & VectorCommonMqttMqttCommonConfig;
/**
 * Configuration of the authentication strategy when interacting with NATS.
 */
export type CoreOptionOptionVectorNatsNatsAuthConfig = null | VectorNatsNatsAuthConfig;
/**
 * Configuration of the authentication strategy when interacting with NATS.
 */
export type VectorNatsNatsAuthConfig =
  /**
   * Username/password authentication.
   */
  | {
      /**
       * Username/password authentication.
       */
      strategy: 'user_password';
      /**
       * Username and password configuration.
       */
      user_password: VectorNatsNatsAuthUserPassword;
      [k: string]: unknown | undefined;
    }
  /**
   * Token authentication.
   */
  | {
      /**
       * Token authentication.
       */
      strategy: 'token';
      /**
       * Token configuration.
       */
      token: VectorNatsNatsAuthToken;
      [k: string]: unknown | undefined;
    }
  /**
   * Credentials file authentication. (JWT-based)
   */
  | {
      /**
       * Credentials file configuration.
       */
      credentials_file: VectorNatsNatsAuthCredentialsFile;
      /**
       * Credentials file authentication. (JWT-based)
       */
      strategy: 'credentials_file';
      [k: string]: unknown | undefined;
    }
  /**
   * NKey authentication.
   */
  | {
      /**
       * NKeys configuration.
       */
      nkey: VectorNatsNatsAuthNKey;
      /**
       * NKey authentication.
       */
      strategy: 'nkey';
      [k: string]: unknown | undefined;
    };
/**
 * TCP keepalive settings for socket-based components.
 */
export type CoreOptionOptionVectorCoreTcpTcpKeepaliveConfig = null | VectorCoreTcpTcpKeepaliveConfig;
/**
 * An internet socket address, either IPv4 or IPv6.
 */
export type StdlibSocketAddr = string;
/**
 * An optional path that deserializes an empty string to `None`.
 */
export type CoreOptionOptionVectorLookupLookupV2OptionalPathOptionalTargetPath =
  null | VectorLookupLookupV2OptionalPathOptionalTargetPath;
/**
 * This resembles a deque, where messages can be popped and pushed from either end.
 *
 * This is the default.
 */
export type TheRedisListType = 'list';
/**
 * This resembles a priority queue, where messages can be pushed and popped with an
 * associated score.
 */
export type TheRedisSortedSetType = 'sortedset';
/**
 * Redis channels function in a pub/sub fashion, allowing many-to-many broadcasting and receiving.
 */
export type TheRedisChannelType = 'channel';
/**
 * A value which can be (de)serialized from one or many instances of `T`.
 */
export type VectorSerdeOneOrManyAllocStringString = string | string[];
/**
 * This pushes messages onto the tail of the list.
 *
 * This is the default.
 */
export type UseTheRpushMethod = 'rpush';
/**
 * This pushes messages onto the head of the list.
 */
export type UseTheLpushMethod = 'lpush';
/**
 * This is the default.
 */
export type UseRESP2 = 'RESP2';
/**
 * This is the default.
 */
export type DonTUseTLS = 'none';
/**
 * This adds messages onto a queue with a score.
 *
 * This is the default.
 */
export type UseTheZaddMethod = 'zadd';
/**
 * The Sematext region to send data to.
 */
export type VectorSinksSematextRegion =
  /**
   * United States
   */
  | 'us'
  /**
   * Europe
   */
  | 'eu';
/**
 * Configuration for the `socket` sink.
 */
export type VectorSinksSocketSocketSinkConfig = {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  [k: string]: unknown | undefined;
} &
  /**
   * A TCP sink.
   */
  (
    | ({
        /**
         * The address to connect to.
         *
         * Both IP address and hostname are accepted formats.
         *
         * The address _must_ include a port.
         */
        address: string;
        keepalive?: CoreOptionOptionVectorCoreTcpTcpKeepaliveConfig;
        /**
         * The size of the socket's send buffer.
         *
         * If set, the value of the setting is passed via the `SO_SNDBUF` option.
         */
        send_buffer_bytes?: number | null;
        tls?: CoreOptionOptionVectorCoreTlsSettingsTlsEnableableConfig;
        [k: string]: unknown | undefined;
      } & CodecsEncodingConfigEncodingConfigWithFraming & {
          /**
           * Send over TCP.
           */
          mode: 'tcp';
          [k: string]: unknown | undefined;
        })
    | ({
        /**
         * Encoding configuration.
         * Configures how events are encoded into raw bytes.
         * The selected encoding also determines which input types (logs, metrics, traces) are supported.
         */
        encoding: CodecsEncodingConfigEncodingConfig;
        [k: string]: unknown | undefined;
      } & /**
       * A UDP sink.
       */
      {
        /**
         * The address to connect to.
         *
         * Both IP address and hostname are accepted formats.
         *
         * The address _must_ include a port.
         */
        address: string;
        /**
         * The size of the socket's send buffer.
         *
         * If set, the value of the setting is passed via the `SO_SNDBUF` option.
         */
        send_buffer_bytes?: number | null;
        [k: string]: unknown | undefined;
      } & {
        /**
         * Send over UDP.
         */
        mode: 'udp';
        [k: string]: unknown | undefined;
      })
    | (VectorSinksSocketUnixMode & {
        /**
         * Send over a Unix domain socket (UDS), in stream mode.
         */
        mode: 'unix_stream';
        [k: string]: unknown | undefined;
      })
    | (VectorSinksSocketUnixMode & {
        /**
         * Send over a Unix domain socket (UDS), in datagram mode.
         * Unavailable on macOS, due to send(2)'s apparent non-blocking behavior,
         * resulting in ENOBUFS errors which we currently don't handle.
         */
        mode: 'unix_datagram';
        [k: string]: unknown | undefined;
      })
  );
/**
 * Unix Domain Socket configuration.
 */
export type VectorSinksSocketUnixMode = VectorSinksUtilUnixUnixSinkConfig &
  CodecsEncodingConfigEncodingConfigWithFraming;
/**
 * Splunk HEC acknowledgement configuration.
 */
export type VectorSinksSplunkHecCommonAcknowledgementsHecClientAcknowledgementsConfig = {
  /**
   * Controls if the sink integrates with [Splunk HEC indexer acknowledgements][splunk_indexer_ack_docs] for end-to-end acknowledgements.
   *
   * [splunk_indexer_ack_docs]: https://docs.splunk.com/Documentation/Splunk/8.2.3/Data/AboutHECIDXAck
   */
  indexer_acknowledgements_enabled?: boolean;
  /**
   * The maximum number of pending acknowledgements from events sent to the Splunk HEC collector.
   *
   * Once reached, the sink begins applying backpressure.
   */
  max_pending_acks?: number;
  /**
   * The amount of time to wait between queries to the Splunk HEC indexer acknowledgement endpoint.
   */
  query_interval?: number;
  /**
   * The maximum number of times an acknowledgement ID is queried for its status.
   */
  retry_limit?: number;
  [k: string]: unknown | undefined;
} & VectorSinksSplunkHecCommonAcknowledgementsHecClientAcknowledgementsConfigControlsHowAcknowledgementsAreHandledForThisSink;
/**
 * When the raw endpoint is used, configured [event metadata][event_metadata_docs] is sent as
 * query parameters on the request, except for the `timestamp` field.
 *
 * [raw_endpoint_docs]: https://docs.splunk.com/Documentation/Splunk/8.0.0/RESTREF/RESTinput#services.2Fcollector.2Fraw
 * [event_metadata_docs]: https://docs.splunk.com/Documentation/Splunk/latest/Data/FormateventsforHTTPEventCollector#Event_metadata
 */
export type EventsAreSentToTheRawEndpointRawEndpointDocs = 'raw';
/**
 * When the event endpoint is used, configured [event metadata][event_metadata_docs] is sent
 * directly with each event.
 *
 * [event_endpoint_docs]: https://docs.splunk.com/Documentation/Splunk/8.0.0/RESTREF/RESTinput#services.2Fcollector.2Fevent
 * [event_metadata_docs]: https://docs.splunk.com/Documentation/Splunk/latest/Data/FormateventsforHTTPEventCollector#Event_metadata
 */
export type EventsAreSentToTheEventEndpointEventEndpointDocs = 'event';
/**
 * [splunk_field_index_docs]: https://docs.splunk.com/Documentation/Splunk/8.0.0/Data/IFXandHEC
 */
export type FieldsToBeAddedToSplunkIndexSplunkFieldIndexDocs = VectorLookupLookupV2ConfigValuePath[];
/**
 * Configuration for the `statsd` sink.
 */
export type VectorSinksStatsdConfigStatsdSinkConfig = {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: {
    /**
     * The maximum size of a batch that is processed by a sink.
     *
     * This is based on the uncompressed size of the batched events, before they are
     * serialized or compressed.
     *
     * @default 1300
     */
    max_bytes?: number | null;
    /**
     * The maximum size of a batch before it is flushed.
     *
     * @default 1000
     */
    max_events?: number | null;
    /**
     * The maximum age of a batch before it is flushed.
     *
     * @default 1
     */
    timeout_secs?: number | null;
  };
  /**
   * Sets the default namespace for any metrics sent.
   *
   * This namespace is only used if a metric has no existing namespace. When a namespace is
   * present, it is used as a prefix to the metric name, and separated with a period (`.`).
   */
  default_namespace?: string | null;
  [k: string]: unknown | undefined;
} &
  /**
   * TCP configuration.
   */
  (
    | ({
        /**
         * Both IP addresses and hostnames/fully qualified domain names (FQDNs) are accepted formats.
         *
         * The address _must_ include a port.
         */
        address: TheAddressToConnectTo;
        keepalive?: CoreOptionOptionVectorCoreTcpTcpKeepaliveConfig;
        /**
         * The size of the socket's send buffer.
         *
         * If set, the value of the setting is passed via the `SO_SNDBUF` option.
         */
        send_buffer_size?: number | null;
        tls?: CoreOptionOptionVectorCoreTlsSettingsTlsEnableableConfig;
        [k: string]: unknown | undefined;
      } & {
        /**
         * Send over TCP.
         */
        mode: 'tcp';
        [k: string]: unknown | undefined;
      })
    /**
     * UDP configuration.
     */
    | ({
        /**
         * Both IP addresses and hostnames/fully qualified domain names (FQDNs) are accepted formats.
         *
         * The address _must_ include a port.
         */
        address: TheAddressToConnectTo;
        /**
         * The size of the socket's send buffer.
         *
         * If set, the value of the setting is passed via the `SO_SNDBUF` option.
         */
        send_buffer_size?: number | null;
        [k: string]: unknown | undefined;
      } & {
        /**
         * Send over UDP.
         */
        mode: 'udp';
        [k: string]: unknown | undefined;
      })
    /**
     * Unix Domain Socket configuration.
     */
    | ({
        /**
         * This should be an absolute path.
         */
        path: StdlibPathBuf;
        /**
         * The size of the socket's send buffer.
         *
         * If set, the value of the setting is passed via the `SO_SNDBUF` option.
         */
        send_buffer_size?: number | null;
        /**
         * The Unix socket mode to use.
         *
         * @default "Stream"
         */
        unix_mode?:
          /**
           * Datagram-oriented (`SOCK_DGRAM`).
           */
          | 'Datagram'
          /**
           * Stream-oriented (`SOCK_STREAM`).
           */
          | 'Stream';
        [k: string]: unknown | undefined;
      } & {
        /**
         * Send over a Unix domain socket (UDS).
         */
        mode: 'unix';
        [k: string]: unknown | undefined;
      })
  );
/**
 * Both IP addresses and hostnames/fully qualified domain names (FQDNs) are accepted formats.
 *
 * The address _must_ include a port.
 */
export type TheAddressToConnectTo = string;
/**
 * Configuration for the `webhdfs` sink.
 */
export type VectorSinksWebhdfsConfigWebHdfsConfig = {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: VectorSinksUtilBatchBatchConfigVectorSinksUtilBatchBulkSizeBasedDefaultBatchSettings;
  /**
   * All compression algorithms use the default compression level unless otherwise specified.
   *
   * @default "gzip"
   */
  compression?: VectorSinksUtilBufferCompressionCompression;
  /**
   * An HDFS cluster consists of a single NameNode, a master server that manages the file system namespace and regulates access to files by clients.
   *
   * The endpoint is the HDFS's web restful HTTP API endpoint.
   *
   * For more information, see the [HDFS Architecture][hdfs_arch] documentation.
   *
   * [hdfs_arch]: https://hadoop.apache.org/docs/r3.3.4/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html#NameNode_and_DataNodes
   *
   * @default ""
   */
  endpoint?: string;
  /**
   * A prefix to apply to all keys.
   *
   * Prefixes are useful for partitioning objects, such as by creating a blob key that
   * stores blobs under a particular directory. If using a prefix for this purpose, it must end
   * in `/` to act as a directory path. A trailing `/` is **not** automatically added.
   *
   * The final file path is in the format of `{root}/{prefix}{suffix}`.
   *
   * @default ""
   */
  prefix?: string;
  /**
   * The root path for WebHDFS.
   *
   * Must be a valid directory.
   *
   * The final file path is in the format of `{root}/{prefix}{suffix}`.
   *
   * @default ""
   */
  root?: string;
  [k: string]: unknown | undefined;
} & CodecsEncodingConfigEncodingConfigWithFraming;
/**
 * Configuration for the `websocket` sink.
 */
export type VectorSinksWebsocketConfigWebSocketSinkConfig = {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Encoding configuration.
   * Configures how events are encoded into raw bytes.
   * The selected encoding also determines which input types (logs, metrics, traces) are supported.
   */
  encoding: CodecsEncodingConfigEncodingConfig;
  [k: string]: unknown | undefined;
} & VectorCommonWebsocketWebSocketCommonConfig;
/**
 * Use the HTTP authentication with HTTPS only. The authentication credentials are passed as an
 * HTTP header without any additional encryption beyond what is provided by the transport itself.
 */
export type CoreOptionOptionVectorCommonHttpServerAuthHttpServerAuthConfig =
  null | VectorCommonHttpServerAuthHttpServerAuthConfig;
/**
 * Use the HTTP authentication with HTTPS only. The authentication credentials are passed as an
 * HTTP header without any additional encryption beyond what is provided by the transport itself.
 */
export type VectorCommonHttpServerAuthHttpServerAuthConfig =
  | ConfigurationOfTheAuthenticationStrategyForServerModeSinksAndSourcesBasicAuthentication
  | CustomAuthenticationUsingVRLCode;
/**
 * Configures how events are decoded from raw bytes. Note some decoders can also determine the event output
 * type (log, metric, trace).
 */
export type CodecsDecodingDeserializerConfig =
  /**
   * Uses the raw bytes as-is.
   */
  | {
      /**
       * Uses the raw bytes as-is.
       */
      codec: 'bytes';
      [k: string]: unknown | undefined;
    }
  | DecodesTheRawBytesAsJSONJson
  | DecodesTheRawBytesAsProtobufProtobuf
  | DecodesTheRawBytesAsOTLPOpenTelemetryProtocolOtlpProtobufFormat
  | DecodesTheRawBytesAsASyslogMessage
  | DecodesTheRawBytesAsNativeProtocolBuffersFormatVectorNativeProtobuf
  | DecodesTheRawBytesAsNativeJSONFormatVectorNativeJson
  | DecodesTheRawBytesAsAGELFGelfMessage
  | DecodesTheRawBytesAsAnInfluxdbLineProtocolInfluxdbMessage
  | DecodesTheRawBytesAsAsAnApacheAvroApacheAvroMessage
  | DecodesTheRawBytesAsAStringAndPassesThemAsInputToAVRLVrlProgram;
/**
 * [json]: https://www.json.org/
 */
export type DecodesTheRawBytesAsJSONJson = CodecsDecodingFormatJsonJsonDeserializerConfig & {
  /**
   * Decodes the raw bytes as [JSON][json].
   *
   * [json]: https://www.json.org/
   */
  codec: 'json';
  [k: string]: unknown | undefined;
};
/**
 * [protobuf]: https://protobuf.dev/
 */
export type DecodesTheRawBytesAsProtobufProtobuf = CodecsDecodingFormatProtobufProtobufDeserializerConfig & {
  /**
   * Decodes the raw bytes as [protobuf][protobuf].
   *
   * [protobuf]: https://protobuf.dev/
   */
  codec: 'protobuf';
  [k: string]: unknown | undefined;
};
/**
 * This decoder handles the three OTLP signal types: logs, metrics, and traces.
 * It automatically detects which type of OTLP message is being decoded.
 *
 * [otlp]: https://opentelemetry.io/docs/specs/otlp/
 */
export type DecodesTheRawBytesAsOTLPOpenTelemetryProtocolOtlpProtobufFormat =
  CodecsDecodingFormatOtlpOtlpDeserializerConfig & {
    /**
     * Decodes the raw bytes as [OTLP (OpenTelemetry Protocol)][otlp] protobuf format.
     *
     * This decoder handles the three OTLP signal types: logs, metrics, and traces.
     * It automatically detects which type of OTLP message is being decoded.
     *
     * [otlp]: https://opentelemetry.io/docs/specs/otlp/
     */
    codec: 'otlp';
    [k: string]: unknown | undefined;
  };
/**
 * OTLP signal type for prioritized parsing.
 */
export type CodecsDecodingFormatOtlpOtlpSignalType =
  /**
   * OTLP logs signal (ExportLogsServiceRequest)
   */
  | 'logs'
  /**
   * OTLP metrics signal (ExportMetricsServiceRequest)
   */
  | 'metrics'
  /**
   * OTLP traces signal (ExportTraceServiceRequest)
   */
  | 'traces';
/**
 * The deserializer will try parsing in the order specified. This allows you to optimize
 * performance when you know the expected signal types. For example, if you only receive
 * traces, set this to `["traces"]` to avoid attempting to parse as logs or metrics first.
 *
 * If not specified, defaults to trying all types in order: logs, metrics, traces.
 * Duplicate signal types are automatically removed while preserving order.
 */
export type SignalTypesToAttemptParsingInPriorityOrder = CodecsDecodingFormatOtlpOtlpSignalType[];
/**
 * Decodes either as the [RFC 3164][rfc3164]-style format ("old" style) or the
 * [RFC 5424][rfc5424]-style format ("new" style, includes structured data).
 *
 * [rfc3164]: https://www.ietf.org/rfc/rfc3164.txt
 * [rfc5424]: https://www.ietf.org/rfc/rfc5424.txt
 */
export type DecodesTheRawBytesAsASyslogMessage = CodecsDecodingFormatSyslogSyslogDeserializerConfig & {
  /**
   * Decodes the raw bytes as a Syslog message.
   *
   * Decodes either as the [RFC 3164][rfc3164]-style format ("old" style) or the
   * [RFC 5424][rfc5424]-style format ("new" style, includes structured data).
   *
   * [rfc3164]: https://www.ietf.org/rfc/rfc3164.txt
   * [rfc5424]: https://www.ietf.org/rfc/rfc5424.txt
   */
  codec: 'syslog';
  [k: string]: unknown | undefined;
};
/**
 * This decoder can output all types of events (logs, metrics, traces).
 *
 * This codec is **[experimental][experimental]**.
 *
 * [vector_native_json]: https://github.com/vectordotdev/vector/blob/master/lib/codecs/tests/data/native_encoding/schema.cue
 * [experimental]: https://vector.dev/highlights/2022-03-31-native-event-codecs
 */
export type DecodesTheRawBytesAsNativeJSONFormatVectorNativeJson =
  CodecsDecodingFormatNativeJsonNativeJsonDeserializerConfig & {
    /**
     * Decodes the raw bytes as [native JSON format][vector_native_json].
     *
     * This decoder can output all types of events (logs, metrics, traces).
     *
     * This codec is **[experimental][experimental]**.
     *
     * [vector_native_json]: https://github.com/vectordotdev/vector/blob/master/lib/codecs/tests/data/native_encoding/schema.cue
     * [experimental]: https://vector.dev/highlights/2022-03-31-native-event-codecs
     */
    codec: 'native_json';
    [k: string]: unknown | undefined;
  };
/**
 * This codec is experimental for the following reason:
 *
 * The GELF specification is more strict than the actual Graylog receiver.
 * Vector's decoder adheres more strictly to the GELF spec, with
 * the exception that some characters such as `@`  are allowed in field names.
 *
 * Other GELF codecs such as Loki's, use a [Go SDK][implementation] that is maintained
 * by Graylog, and is much more relaxed than the GELF spec.
 *
 * Going forward, Vector will use that [Go SDK][implementation] as the reference implementation, which means
 * the codec may continue to relax the enforcement of specification.
 *
 * [gelf]: https://docs.graylog.org/docs/gelf
 * [implementation]: https://github.com/Graylog2/go-gelf/blob/v2/gelf/reader.go
 */
export type DecodesTheRawBytesAsAGELFGelfMessage = CodecsDecodingFormatGelfGelfDeserializerConfig & {
  /**
   * Decodes the raw bytes as a [GELF][gelf] message.
   *
   * This codec is experimental for the following reason:
   *
   * The GELF specification is more strict than the actual Graylog receiver.
   * Vector's decoder adheres more strictly to the GELF spec, with
   * the exception that some characters such as `@`  are allowed in field names.
   *
   * Other GELF codecs such as Loki's, use a [Go SDK][implementation] that is maintained
   * by Graylog, and is much more relaxed than the GELF spec.
   *
   * Going forward, Vector will use that [Go SDK][implementation] as the reference implementation, which means
   * the codec may continue to relax the enforcement of specification.
   *
   * [gelf]: https://docs.graylog.org/docs/gelf
   * [implementation]: https://github.com/Graylog2/go-gelf/blob/v2/gelf/reader.go
   */
  codec: 'gelf';
  [k: string]: unknown | undefined;
};
/**
 * Configures the decoding validation mode.
 */
export type CodecsDecodingFormatGelfValidationMode =
  /**
   * Uses strict validation that closely follows the GELF spec.
   */
  'strict' | UsesMoreRelaxedValidationThatSkipsStrictGELFSpecificationChecks;
/**
 * This mode will not treat specification violations as errors, allowing the decoder
 * to accept messages from sources that don't strictly follow the GELF spec.
 */
export type UsesMoreRelaxedValidationThatSkipsStrictGELFSpecificationChecks = 'relaxed';
/**
 * [influxdb]: https://docs.influxdata.com/influxdb/cloud/reference/syntax/line-protocol
 */
export type DecodesTheRawBytesAsAnInfluxdbLineProtocolInfluxdbMessage =
  CodecsDecodingFormatInfluxdbInfluxdbDeserializerConfig & {
    /**
     * Decodes the raw bytes as an [Influxdb Line Protocol][influxdb] message.
     *
     * [influxdb]: https://docs.influxdata.com/influxdb/cloud/reference/syntax/line-protocol
     */
    codec: 'influxdb';
    [k: string]: unknown | undefined;
  };
/**
 * [vrl]: https://vector.dev/docs/reference/vrl
 */
export type DecodesTheRawBytesAsAStringAndPassesThemAsInputToAVRLVrlProgram =
  CodecsDecodingFormatVrlVrlDeserializerConfig & {
    /**
     * Decodes the raw bytes as a string and passes them as input to a [VRL][vrl] program.
     *
     * [vrl]: https://vector.dev/docs/reference/vrl
     */
    codec: 'vrl';
    [k: string]: unknown | undefined;
  };
/**
 * Fully resolved source component.
 */
export type VectorConfigSourceSourceOuter = {
  /**
   * Configure output for component when generated with graph command
   *
   * @default {"node_attributes":{}}
   */
  graph?: ExtraGraphConfiguration;
  /**
   * Configure to proxy traffic through an HTTP(S) proxy when making external requests.
   *
   * Similar to common proxy configuration convention, you can set different proxies
   * to use based on the type of traffic being proxied. You can also set specific hosts that
   * should not be proxied.
   *
   * @default {}
   */
  proxy?: ProxyConfiguration;
  [k: string]: unknown | undefined;
} & VectorSourcesSources;
/**
 * Configurable sources in Vector.
 */
export type VectorSourcesSources =
  | (ConfigurationForTheAmqpSource & {
      /**
       * Collect events from AMQP 0.9.1 compatible brokers like RabbitMQ.
       */
      type: 'amqp';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesApacheMetricsApacheMetricsConfig & {
      /**
       * Collect metrics from Apache's HTTPD server.
       */
      type: 'apache_metrics';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesAwsEcsMetricsAwsEcsMetricsSourceConfig & {
      /**
       * Collect Docker container stats for tasks running in AWS ECS and AWS Fargate.
       */
      type: 'aws_ecs_metrics';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesAwsKinesisFirehoseAwsKinesisFirehoseConfig & {
      /**
       * Collect logs from AWS Kinesis Firehose.
       */
      type: 'aws_kinesis_firehose';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesAwsS3AwsS3Config & {
      /**
       * Collect logs from AWS S3.
       */
      type: 'aws_s3';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesAwsSqsConfigAwsSqsConfig & {
      /**
       * Collect logs from AWS SQS.
       */
      type: 'aws_sqs';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesDatadogAgentDatadogAgentConfig & {
      /**
       * Receive logs, metrics, and traces collected by a Datadog Agent.
       */
      type: 'datadog_agent';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesDemoLogsDemoLogsConfig & {
      /**
       * Generate fake log events, which can be useful for testing and demos.
       */
      type: 'demo_logs';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesDnstapDnstapConfig & {
      /**
       * Collect DNS logs from a dnstap-compatible server.
       */
      type: 'dnstap';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesDockerLogsDockerLogsConfig & {
      /**
       * Collect container logs from a Docker Daemon.
       */
      type: 'docker_logs';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesEventstoredbMetricsEventStoreDbConfig & {
      /**
       * Receive metrics from collected by a EventStoreDB.
       */
      type: 'eventstoredb_metrics';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesExecExecConfig & {
      /**
       * Collect output from a process running on the host.
       */
      type: 'exec';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesFileFileConfig & {
      /**
       * Collect logs from files.
       */
      type: 'file';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesFileDescriptorsFileDescriptorFileDescriptorSourceConfig & {
      /**
       * Collect logs from a file descriptor.
       */
      type: 'file_descriptor';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesFluentFluentConfig & {
      /**
       * Collect logs from a Fluentd or Fluent Bit agent.
       */
      type: 'fluent';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesGcpPubsubPubsubConfig & {
      /**
       * Fetch observability events from GCP's Pub/Sub messaging system.
       */
      type: 'gcp_pubsub';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesHerokuLogsLogplexConfig & {
      /**
       * Collect logs from Heroku's Logplex, the router responsible for receiving logs from your Heroku apps.
       */
      type: 'heroku_logs';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesHostMetricsHostMetricsConfig & {
      /**
       * Collect metric data from the local system.
       */
      type: 'host_metrics';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesHttpServerHttpConfig & {
      /**
       * Host an HTTP endpoint to receive logs.
       */
      type: 'http';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesHttpClientClientHttpClientConfig & {
      /**
       * Pull observability data from an HTTP server at a configured interval.
       */
      type: 'http_client';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesHttpServerSimpleHttpConfig & {
      /**
       * Host an HTTP endpoint to receive logs.
       */
      type: 'http_server';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesInternalLogsInternalLogsConfig & {
      /**
       * Expose internal log messages emitted by the running Vector instance.
       */
      type: 'internal_logs';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesInternalMetricsInternalMetricsConfig & {
      /**
       * Expose internal metrics emitted by the running Vector instance.
       */
      type: 'internal_metrics';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesJournaldJournaldConfig & {
      /**
       * Collect logs from JournalD.
       */
      type: 'journald';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesKafkaKafkaSourceConfig & {
      /**
       * Collect logs from Apache Kafka.
       */
      type: 'kafka';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesKubernetesLogsConfig & {
      /**
       * Collect Pod logs from Kubernetes Nodes.
       */
      type: 'kubernetes_logs';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesLogstashLogstashConfig & {
      /**
       * Collect logs from a Logstash agent.
       */
      type: 'logstash';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesMongodbMetricsMongoDbMetricsConfig & {
      /**
       * Collect metrics from the MongoDB database.
       */
      type: 'mongodb_metrics';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesMqttConfigMqttSourceConfig & {
      /**
       * Collect logs from MQTT.
       */
      type: 'mqtt';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesNatsConfigNatsSourceConfig & {
      /**
       * Read observability data from subjects on the NATS messaging system.
       */
      type: 'nats';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesNginxMetricsNginxMetricsConfig & {
      /**
       * Collect metrics from NGINX.
       */
      type: 'nginx_metrics';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesOktaClientOktaConfig & {
      /**
       * Pull Okta system logs via the Okta API
       */
      type: 'okta';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesOpentelemetryConfigOpentelemetryConfig & {
      /**
       * Receive OTLP data through gRPC or HTTP.
       */
      type: 'opentelemetry';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesPostgresqlMetricsPostgresqlMetricsConfig & {
      /**
       * Collect metrics from the PostgreSQL database.
       */
      type: 'postgresql_metrics';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesPrometheusPushgatewayPrometheusPushgatewayConfig & {
      /**
       * Receive metrics via the Prometheus Pushgateway protocol.
       */
      type: 'prometheus_pushgateway';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesPrometheusRemoteWritePrometheusRemoteWriteConfig & {
      /**
       * Receive metric via the Prometheus Remote Write protocol.
       */
      type: 'prometheus_remote_write';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesPrometheusScrapePrometheusScrapeConfig & {
      /**
       * Collect metrics from Prometheus exporters.
       */
      type: 'prometheus_scrape';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesPulsarPulsarSourceConfig & {
      /**
       * Collect logs from Apache Pulsar.
       */
      type: 'pulsar';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesRedisRedisSourceConfig & {
      /**
       * Collect observability data from Redis.
       */
      type: 'redis';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesSocketSocketConfig & {
      /**
       * Collect logs over a socket.
       */
      type: 'socket';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesSplunkHecSplunkConfig & {
      /**
       * Receive logs from Splunk.
       */
      type: 'splunk_hec';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesStaticMetricsStaticMetricsConfig & {
      /**
       * Produce static metrics defined in configuration.
       */
      type: 'static_metrics';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesStatsdStatsdConfig & {
      /**
       * Collect metrics emitted by the StatsD aggregator.
       */
      type: 'statsd';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesFileDescriptorsStdinStdinConfig & {
      /**
       * Collect logs sent via stdin.
       */
      type: 'stdin';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesSyslogSyslogConfig & {
      /**
       * Collect logs sent via Syslog.
       */
      type: 'syslog';
      [k: string]: unknown | undefined;
    })
  | (VectorConfigUnitTestUnitTestComponentsUnitTestSourceConfig & {
      /**
       * Unit test.
       */
      type: 'unit_test';
      [k: string]: unknown | undefined;
    })
  | (VectorConfigUnitTestUnitTestComponentsUnitTestStreamSourceConfig & {
      /**
       * Unit test stream.
       */
      type: 'unit_test_stream';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesVectorVectorConfig & {
      /**
       * Collect observability data from a Vector instance.
       */
      type: 'vector';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesWebsocketConfigWebSocketConfig & {
      /**
       * Collect events from a websocket endpoint.
       */
      type: 'websocket';
      [k: string]: unknown | undefined;
    });
/**
 * Supports AMQP version 0.9.1
 */
export type ConfigurationForTheAmqpSource = {
  /**
   * This setting is **deprecated** in favor of enabling `acknowledgements` at the [global][global_acks] or sink level.
   *
   * Enabling or disabling acknowledgements at the source level has **no effect** on acknowledgement behavior.
   *
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [global_acks]: https://vector.dev/docs/reference/configuration/global-options/#acknowledgements
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledByThisSource;
  /**
   * The identifier for the consumer.
   *
   * @default "vector"
   */
  consumer?: string;
  /**
   * Configures how events are decoded from raw bytes. Note some decoders can also determine the event output
   * type (log, metric, trace).
   *
   * @default {"codec":"bytes"}
   */
  decoding?: CodecsDecodingDeserializerConfig;
  /**
   * The `AMQP` exchange key.
   *
   * @default "exchange"
   */
  exchange_key?: VectorLookupLookupV2OptionalPathOptionalValuePath;
  /**
   * Framing handles how events are separated when encoded in a raw byte form, where each event is
   * a frame that must be prefixed, or delimited, in a way that marks where an event begins and
   * ends within the byte stream.
   *
   * @default {"method":"bytes"}
   */
  framing?: CodecsDecodingFramingConfig;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * The `AMQP` offset key.
   *
   * @default "offset"
   */
  offset_key?: VectorLookupLookupV2OptionalPathOptionalValuePath;
  /**
   * Maximum number of unacknowledged messages the broker will deliver to this consumer.
   *
   * This controls flow control via AMQP QoS prefetch. Lower values limit memory usage and
   * prevent overwhelming slow consumers, but may reduce throughput. Higher values increase
   * throughput but consume more memory.
   *
   * If not set, the broker/client default applies (often unlimited).
   *
   * @default null
   */
  prefetch_count?: number | null;
  /**
   * The name of the queue to consume.
   *
   * @default "vector"
   */
  queue?: string;
  /**
   * The `AMQP` routing key.
   *
   * @default "routing"
   */
  routing_key_field?: VectorLookupLookupV2OptionalPathOptionalValuePath;
  [k: string]: unknown | undefined;
} & VectorAmqpAmqpConfig;
/**
 * Framing handles how events are separated when encoded in a raw byte form, where each event is
 * a frame that must be prefixed, or delimited, in a way that marks where an event begins and
 * ends within the byte stream.
 */
export type CodecsDecodingFramingConfig =
  /**
   * Byte frames are passed through as-is according to the underlying I/O boundaries (for example, split between messages or stream segments).
   */
  | {
      /**
       * Byte frames are passed through as-is according to the underlying I/O boundaries (for example, split between messages or stream segments).
       */
      method: 'bytes';
      [k: string]: unknown | undefined;
    }
  | (CodecsDecodingFramingCharacterDelimitedCharacterDelimitedDecoderConfig & {
      /**
       * Byte frames which are delimited by a chosen character.
       */
      method: 'character_delimited';
      [k: string]: unknown | undefined;
    })
  | (CodecsDecodingFramingLengthDelimitedLengthDelimitedDecoderConfig & {
      /**
       * Byte frames which are prefixed by an unsigned big-endian 32-bit integer indicating the length.
       */
      method: 'length_delimited';
      [k: string]: unknown | undefined;
    })
  | (CodecsDecodingFramingNewlineDelimitedNewlineDelimitedDecoderConfig & {
      /**
       * Byte frames which are delimited by a newline character.
       */
      method: 'newline_delimited';
      [k: string]: unknown | undefined;
    })
  | ByteFramesAccordingToTheOctetCountingOctetCountingFormat
  | ByteFramesWhichAreChunkedGELFMessages
  | (CodecsDecodingFramingVarintLengthDelimitedVarintLengthDelimitedDecoderConfig & {
      /**
       * Byte frames which are prefixed by a varint indicating the length.
       * This is compatible with protobuf's length-delimited encoding.
       */
      method: 'varint_length_delimited';
      [k: string]: unknown | undefined;
    });
/**
 * [octet_counting]: https://tools.ietf.org/html/rfc6587#section-3.4.1
 */
export type ByteFramesAccordingToTheOctetCountingOctetCountingFormat =
  CodecsDecodingFramingOctetCountingOctetCountingDecoderConfig & {
    /**
     * Byte frames according to the [octet counting][octet_counting] format.
     *
     * [octet_counting]: https://tools.ietf.org/html/rfc6587#section-3.4.1
     */
    method: 'octet_counting';
    [k: string]: unknown | undefined;
  };
/**
 * [chunked_gelf]: https://go2docs.graylog.org/current/getting_in_log_data/gelf.html
 */
export type ByteFramesWhichAreChunkedGELFMessages = CodecsDecodingFramingChunkedGelfChunkedGelfDecoderConfig & {
  /**
   * Byte frames which are chunked GELF messages.
   *
   * [chunked_gelf]: https://go2docs.graylog.org/current/getting_in_log_data/gelf.html
   */
  method: 'chunked_gelf';
  [k: string]: unknown | undefined;
};
/**
 * Decompression options for ChunkedGelfDecoder.
 */
export type CodecsDecodingFramingChunkedGelfChunkedGelfDecompressionConfig =
  /**
   * Automatically detect the decompression method based on the magic bytes of the message.
   */
  | 'Auto'
  /**
   * Use Gzip decompression.
   */
  | 'Gzip'
  /**
   * Use Zlib decompression.
   */
  | 'Zlib'
  /**
   * Do not decompress the message.
   */
  | 'None';
/**
 * If empty, the version is automatically discovered based on environment variables.
 *
 * By default:
 * - Version 4 is used if the environment variable `ECS_CONTAINER_METADATA_URI_V4` is defined.
 * - Version 3 is used if the environment variable `ECS_CONTAINER_METADATA_URI_V4` is not defined, but the
 *   environment variable `ECS_CONTAINER_METADATA_URI` _is_ defined.
 * - Version 2 is used if neither of the environment variables `ECS_CONTAINER_METADATA_URI_V4` or
 *   `ECS_CONTAINER_METADATA_URI` are defined.
 */
export type TheVersionOfTheTaskMetadataEndpointToUse = Version2 | Version3 | Version4;
/**
 * More information about version 2 of the task metadata endpoint can be found [here][endpoint_v2].
 *
 * [endpoint_v2]: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-metadata-endpoint-v2.html
 */
export type Version2 = 'v2';
/**
 * More information about version 3 of the task metadata endpoint can be found [here][endpoint_v3].
 *
 * [endpoint_v3]: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-metadata-endpoint-v3.html
 */
export type Version3 = 'v3';
/**
 * More information about version 4 of the task metadata endpoint can be found [here][endpoint_v4].
 *
 * [endpoint_v4]: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-metadata-endpoint-v4.html
 */
export type Version4 = 'v4';
/**
 * AWS Kinesis Firehose can be configured to pass along a user-configurable access key with each request. If
 * configured, `access_keys` should be set to the same value. Otherwise, all requests are allowed.
 */
export type AListOfAccessKeysToAuthenticateRequestsAgainst = VectorCommonSensitiveStringSensitiveString[] | null;
/**
 * Some services, like AWS CloudWatch Logs, [compresses the events with gzip][events_with_gzip],
 * before sending them AWS Kinesis Firehose. This option can be used to automatically decompress
 * them before forwarding them to the next component.
 *
 * Note that this is different from [Content encoding option][encoding_option] of the
 * Firehose HTTP endpoint destination. That option controls the content encoding of the entire HTTP request.
 *
 * [events_with_gzip]: https://docs.aws.amazon.com/firehose/latest/dev/writing-with-cloudwatch-logs.html
 * [encoding_option]: https://docs.aws.amazon.com/firehose/latest/dev/create-destination.html#create-destination-http
 */
export type TheCompressionSchemeToUseForDecompressingRecordsWithinTheFirehoseMessage =
  | AutomaticallyAttemptToDetermineTheCompressionScheme
  /**
   * Uncompressed.
   */
  | 'none'
  /**
   * GZIP.
   */
  | 'gzip';
/**
 * The compression scheme of the object is determined by looking at its file signature, also known
 * as [magic bytes][magic_bytes].
 *
 * If the record fails to decompress with the discovered format, the record is forwarded as is.
 * Thus, if you know the records are always gzip encoded (for example, if they are coming from AWS CloudWatch Logs),
 * set `gzip` in this field so that any records that are not-gzipped are rejected.
 *
 * [magic_bytes]: https://en.wikipedia.org/wiki/List_of_file_signatures
 *
 * The compression scheme of the object is determined from its `Content-Encoding` and
 * `Content-Type` metadata, as well as the key suffix (for example, `.gz`).
 *
 * It is set to `none` if the compression scheme cannot be determined.
 */
export type AutomaticallyAttemptToDetermineTheCompressionScheme = 'auto';
/**
 * Configuration for the `aws_s3` source.
 */
export type VectorSourcesAwsS3AwsS3Config = {
  /**
   * This setting is **deprecated** in favor of enabling `acknowledgements` at the [global][global_acks] or sink level.
   *
   * Enabling or disabling acknowledgements at the source level has **no effect** on acknowledgement behavior.
   *
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [global_acks]: https://vector.dev/docs/reference/configuration/global-options/#acknowledgements
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledByThisSource;
  /**
   * The ARN of an [IAM role][iam_role] to assume at startup.
   *
   * [iam_role]: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
   * @deprecated
   */
  assume_role?: string | null;
  /**
   * Configuration of the authentication strategy for interacting with AWS services.
   */
  auth?: VectorAwsAuthAwsAuthentication;
  /**
   * The compression scheme used for decompressing objects retrieved from S3.
   */
  compression?:
    | AutomaticallyAttemptToDetermineTheCompressionScheme
    /**
     * Uncompressed.
     */
    | 'none'
    /**
     * GZIP.
     */
    | 'gzip'
    /**
     * ZSTD.
     */
    | 'zstd';
  /**
   * Configures how events are decoded from raw bytes. Note some decoders can also determine the event output
   * type (log, metric, trace).
   *
   * @default {"codec":"bytes"}
   */
  decoding?: CodecsDecodingDeserializerConfig;
  /**
   * Specifies which addressing style to use.
   *
   * This controls whether the bucket name is in the hostname, or part of the URL.
   *
   * @default true
   */
  force_path_style?: boolean;
  /**
   * Framing handles how events are separated when encoded in a raw byte form, where each event is
   * a frame that must be prefixed, or delimited, in a way that marks where an event begins and
   * ends within the byte stream.
   *
   * @default {"method":"newline_delimited"}
   */
  framing?: CodecsDecodingFramingConfig;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * If not specified, multiline aggregation is disabled.
   */
  multiline?: CoreOptionOptionVectorSourcesUtilMultilineConfigMultilineConfig;
  /**
   * Configuration options for SQS.
   */
  sqs?:
    | null
    | ({
        /**
         * Number of concurrent tasks to create for polling the queue for messages.
         *
         * Defaults to the number of available CPUs on the system.
         *
         * Should not typically need to be changed, but it can sometimes be beneficial to raise this
         * value when there is a high rate of messages being pushed into the queue and the objects
         * being fetched are small. In these cases, system resources may not be fully utilized without
         * fetching more messages per second, as the SQS message consumption rate affects the S3 object
         * retrieval rate.
         */
        client_concurrency?: number | null;
        /**
         * Configuration for deferring events to another queue based on their age.
         */
        deferred?:
          | null
          /**
           * Configuration for deferring events based on their age.
           */
          | {
              /**
               * Event must have been emitted within the last `max_age_secs` seconds to be processed.
               *
               * If the event is older, it is forwarded to the `queue_url` for later processing.
               */
              max_age_secs: number;
              /**
               * The URL of the queue to forward events to when they are older than `max_age_secs`.
               */
              queue_url: string;
            };
        /**
         * Whether to delete non-retryable messages.
         *
         * If a message is rejected by the sink and not retryable, it is deleted from the queue.
         *
         * @default true
         */
        delete_failed_message?: boolean;
        /**
         * Whether to delete the message once it is processed.
         *
         * It can be useful to set this to `false` for debugging or during the initial setup.
         *
         * @default true
         */
        delete_message?: boolean;
        /**
         * Maximum number of messages to poll from SQS in a batch
         *
         * Defaults to 10
         *
         * Should be set to a smaller value when the files are large to help prevent the ingestion of
         * one file from causing the other files to exceed the visibility_timeout. Valid values are 1 - 10
         *
         * @default 10
         */
        max_number_of_messages?: number;
        /**
         * How long to wait while polling the queue for new messages, in seconds.
         *
         * Generally, this should not be changed unless instructed to do so, as if messages are available,
         * they are always consumed, regardless of the value of `poll_secs`.
         *
         * @default 15
         */
        poll_secs?: number;
        /**
         * The URL of the SQS queue to poll for bucket notifications.
         */
        queue_url: string;
        /**
         * @default null
         */
        tls_options?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
        /**
         * The visibility timeout to use for messages, in seconds.
         *
         * This controls how long a message is left unavailable after it is received. If a message is received, and
         * takes longer than `visibility_timeout_secs` to process and delete the message from the queue, it is made available again for another consumer.
         *
         * This can happen if there is an issue between consuming a message and deleting it.
         *
         * @default 300
         */
        visibility_timeout_secs?: number;
        [k: string]: unknown | undefined;
      } & /**
       * Client timeout configuration for AWS operations.
       */
      {
        /**
         * The connection timeout for AWS requests
         *
         * Limits the amount of time allowed to initiate a socket connection.
         */
        connect_timeout_seconds?: number | null;
        /**
         * The operation timeout for AWS requests
         *
         * Limits the amount of time allowed for an operation to be fully serviced; an
         * operation represents the full request/response lifecycle of a call to a service.
         * Take care when configuring this settings to allow enough time for the polling
         * interval configured in `poll_secs`
         */
        operation_timeout_seconds?: number | null;
        /**
         * The read timeout for AWS requests
         *
         * Limits the amount of time allowed to read the first byte of a response from the
         * time the request is initiated. Take care when configuring this settings to allow
         * enough time for the polling interval configured in `poll_secs`
         */
        read_timeout_seconds?: number | null;
        [k: string]: unknown | undefined;
      });
  /**
   * The strategy to use to consume objects from S3.
   */
  strategy?: ConsumesObjectsByProcessingBucketNotificationEventsSentToAnAWSSQSQueueAwsSqs;
  tls_options?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
} & VectorAwsRegionRegionOrEndpoint;
/**
 * Configuration of multi-line aggregation.
 */
export type CoreOptionOptionVectorSourcesUtilMultilineConfigMultilineConfig =
  null | VectorSourcesUtilMultilineConfigMultilineConfig;
/**
 * Mode of operation of the line aggregator.
 */
export type VectorLineAggMode =
  | AllConsecutiveLinesMatchingThisPatternAreIncludedInTheGroup
  | AllConsecutiveLinesMatchingThisPatternPlusOneAdditionalLineAreIncludedInTheGroup
  | AllConsecutiveLinesNotMatchingThisPatternAreIncludedInTheGroup
  | AllConsecutiveLinesUpToAndIncludingTheFirstLineMatchingThisPatternAreIncludedInTheGroup;
/**
 * The first line (the line that matched the start pattern) does not need to match the `ContinueThrough` pattern.
 *
 * This is useful in cases such as a Java stack trace, where some indicator in the line (such as a leading
 * whitespace) indicates that it is an extension of the proceeding line.
 */
export type AllConsecutiveLinesMatchingThisPatternAreIncludedInTheGroup = 'continue_through';
/**
 * This is useful in cases where a log message ends with a continuation marker, such as a backslash, indicating
 * that the following line is part of the same message.
 */
export type AllConsecutiveLinesMatchingThisPatternPlusOneAdditionalLineAreIncludedInTheGroup = 'continue_past';
/**
 * This is useful where a log line contains a marker indicating that it begins a new message.
 */
export type AllConsecutiveLinesNotMatchingThisPatternAreIncludedInTheGroup = 'halt_before';
/**
 * This is useful where a log line ends with a termination marker, such as a semicolon.
 */
export type AllConsecutiveLinesUpToAndIncludingTheFirstLineMatchingThisPatternAreIncludedInTheGroup = 'halt_with';
/**
 * [aws_sqs]: https://aws.amazon.com/sqs/
 */
export type ConsumesObjectsByProcessingBucketNotificationEventsSentToAnAWSSQSQueueAwsSqs = 'sqs';
/**
 * Configuration for the `aws_sqs` source.
 */
export type VectorSourcesAwsSqsConfigAwsSqsConfig = {
  /**
   * This setting is **deprecated** in favor of enabling `acknowledgements` at the [global][global_acks] or sink level.
   *
   * Enabling or disabling acknowledgements at the source level has **no effect** on acknowledgement behavior.
   *
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [global_acks]: https://vector.dev/docs/reference/configuration/global-options/#acknowledgements
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledByThisSource;
  /**
   * Configuration of the authentication strategy for interacting with AWS services.
   */
  auth?: VectorAwsAuthAwsAuthentication;
  /**
   * Number of concurrent tasks to create for polling the queue for messages.
   *
   * Defaults to the number of available CPUs on the system.
   *
   * Should not typically need to be changed, but it can sometimes be beneficial to raise this
   * value when there is a high rate of messages being pushed into the queue and the messages
   * being fetched are small. In these cases, system resources may not be fully utilized without
   * fetching more messages per second, as it spends more time fetching the messages than
   * processing them.
   */
  client_concurrency?: number | null;
  /**
   * Configures how events are decoded from raw bytes. Note some decoders can also determine the event output
   * type (log, metric, trace).
   *
   * @default {"codec":"bytes"}
   */
  decoding?: CodecsDecodingDeserializerConfig;
  /**
   * Whether to delete the message once it is processed.
   *
   * It can be useful to set this to `false` for debugging or during the initial setup.
   *
   * @default true
   */
  delete_message?: boolean;
  /**
   * Framing handles how events are separated when encoded in a raw byte form, where each event is
   * a frame that must be prefixed, or delimited, in a way that marks where an event begins and
   * ends within the byte stream.
   *
   * @default {"method":"bytes"}
   */
  framing?: CodecsDecodingFramingConfig;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * How long to wait while polling the queue for new messages, in seconds.
   *
   * Generally, this should not be changed unless instructed to do so, as if messages are available,
   * they are always consumed, regardless of the value of `poll_secs`.
   *
   * @default 15
   */
  poll_secs?: number;
  /**
   * The URL of the SQS queue to poll for messages.
   */
  queue_url: string;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  /**
   * The visibility timeout to use for messages, in seconds.
   *
   * This controls how long a message is left unavailable after it is received. If a message is received, and
   * takes longer than `visibility_timeout_secs` to process and delete the message from the queue, it is made available again for another consumer.
   *
   * This can happen if there is an issue between consuming a message and deleting it.
   *
   * @default 300
   */
  visibility_timeout_secs?: number;
  [k: string]: unknown | undefined;
} & VectorAwsRegionRegionOrEndpoint;
/**
 * Configuration for the `demo_logs` source.
 */
export type VectorSourcesDemoLogsDemoLogsConfig = {
  /**
   * The total number of lines to output.
   *
   * By default, the source continuously prints logs (infinitely).
   */
  count?: number;
  /**
   * Configures how events are decoded from raw bytes. Note some decoders can also determine the event output
   * type (log, metric, trace).
   *
   * @default {"codec":"bytes"}
   */
  decoding?: CodecsDecodingDeserializerConfig;
  /**
   * Framing handles how events are separated when encoded in a raw byte form, where each event is
   * a frame that must be prefixed, or delimited, in a way that marks where an event begins and
   * ends within the byte stream.
   *
   * @default {"method":"bytes"}
   */
  framing?: CodecsDecodingFramingConfig;
  /**
   * The default is one batch per second. To remove the delay and output batches as quickly as possible, set
   * `interval` to `0.0`.
   *
   * @default 1
   */
  interval?: SerdeWithDurationFractionalSeconds;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  [k: string]: unknown | undefined;
} &
  /**
   * Lines are chosen at random from the list specified using `lines`.
   */
  (
    | {
        /**
         * Lines are chosen at random from the list specified using `lines`.
         */
        format: 'shuffle';
        /**
         * The list of lines to output.
         */
        lines: string[];
        /**
         * If `true`, each output line starts with an increasing sequence number, beginning with 0.
         *
         * @default false
         */
        sequence?: boolean;
        [k: string]: unknown | undefined;
      }
    | RandomlyGeneratedLogsInApacheCommonApacheCommonFormat
    | RandomlyGeneratedLogsInApacheErrorApacheErrorFormat
    | RandomlyGeneratedLogsInSyslogFormatRFC5424Syslog_5424
    | RandomlyGeneratedLogsInSyslogFormatRFC3164Syslog_3164
    | RandomlyGeneratedHTTPServerLogsInJSONJsonFormat
  );
/**
 * Configuration for the `dnstap` source.
 */
export type VectorSourcesDnstapDnstapConfig = {
  /**
   * The value is the socket path itself.
   *
   * By default, the [global `log_schema.host_key` option][global_host_key] is used.
   *
   * [global_host_key]: https://vector.dev/docs/reference/configuration/global-options/#log_schema.host_key
   */
  host_key?: CoreOptionOptionVectorLookupLookupV2OptionalPathOptionalValuePath;
  /**
   * The namespace to use for logs. This overrides the global settings.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * Whether to downcase all DNSTAP hostnames received for consistency
   *
   * @default false
   */
  lowercase_hostnames?: boolean;
  /**
   * Maximum number of frames that can be processed concurrently.
   */
  max_frame_handling_tasks?: number | null;
  /**
   * Maximum DNSTAP frame length that the source accepts.
   *
   * If any frame is longer than this, it is discarded.
   *
   * @default 102400
   */
  max_frame_length?: number;
  /**
   * Whether or not to concurrently process DNSTAP frames.
   */
  multithreaded?: boolean | null;
  /**
   * Whether or not to skip parsing or decoding of DNSTAP frames.
   *
   * If set to `true`, frames are not parsed or decoded. The raw frame data is set as a field on the event
   * (called `rawData`) and encoded as a base64 string.
   */
  raw_data_only?: boolean | null;
  [k: string]: unknown | undefined;
} &
  /**
   * TCP configuration for the `dnstap` source.
   */
  (
    | ({
        /**
         * If a socket address is used, it _must_ include a port.
         */
        address: TheSocketAddressToListenForConnectionsOnOrSystemdNToUseTheNthSocketPassedBySystemdSocketActivation;
        /**
         * The maximum number of TCP connections that are allowed at any given time.
         */
        connection_limit?: number | null;
        keepalive?: CoreOptionOptionVectorCoreTcpTcpKeepaliveConfig;
        /**
         * Maximum duration to keep each connection open. Connections open for longer than this duration are closed.
         *
         * This is helpful for load balancing long-lived connections.
         */
        max_connection_duration_secs?: number | null;
        permit_origin?: CoreOptionOptionVectorCoreIpallowlistIpAllowlistConfig;
        /**
         * The value will be the peer host's port i.e. `9000`.
         *
         * By default, `"port"` is used.
         *
         * Set to `""` to suppress this key.
         *
         * @default "port"
         */
        port_key?: VectorLookupLookupV2OptionalPathOptionalValuePath;
        /**
         * The size of the receive buffer used for each connection.
         */
        receive_buffer_bytes?: number | null;
        /**
         * The timeout before a connection is forcefully closed during shutdown.
         *
         * @default 30
         */
        shutdown_timeout_secs?: SerdeWithDurationSeconds;
        tls?: CoreOptionOptionVectorCoreTlsSettingsTlsSourceConfig;
        [k: string]: unknown | undefined;
      } & {
        /**
         * Listen on TCP.
         */
        mode: 'tcp';
        [k: string]: unknown | undefined;
      })
    /**
     * Unix domain socket configuration for the `dnstap` source.
     */
    | ({
        /**
         * Unix file mode bits to be applied to the unix socket file as its designated file permissions.
         *
         * Note: The file mode value can be specified in any numeric format supported by your configuration
         * language, but it is most intuitive to use an octal number.
         */
        socket_file_mode?: number | null;
        /**
         * The DNS server must be configured to send its DNSTAP data to this socket file. The socket file is created
         * if it doesn't already exist when the source first starts.
         */
        socket_path: StdlibPathBuf;
        /**
         * The size, in bytes, of the receive buffer used for the socket.
         *
         * This should not typically needed to be changed.
         */
        socket_receive_buffer_size?: number | null;
        /**
         * The size, in bytes, of the send buffer used for the socket.
         *
         * This should not typically needed to be changed.
         */
        socket_send_buffer_size?: number | null;
        [k: string]: unknown | undefined;
      } & {
        /**
         * Listen on a Unix domain socket
         */
        mode: 'unix';
        [k: string]: unknown | undefined;
      })
  );
/**
 * If a socket address is used, it _must_ include a port.
 */
export type TheSocketAddressToListenForConnectionsOnOrSystemdNToUseTheNthSocketPassedBySystemdSocketActivation = string;
/**
 * List of allowed origin IP networks. IP addresses must be in CIDR notation.
 */
export type CoreOptionOptionVectorCoreIpallowlistIpAllowlistConfig = null | VectorCoreIpallowlistIpAllowlistConfig;
/**
 * List of allowed origin IP networks. IP addresses must be in CIDR notation.
 *
 * Items: IP network
 */
export type VectorCoreIpallowlistIpAllowlistConfig = string[];
/**
 * `TlsEnableableConfig` for `sources`, adding metadata from the client certificate.
 */
export type CoreOptionOptionVectorCoreTlsSettingsTlsSourceConfig = null | VectorCoreTlsSettingsTlsSourceConfig;
/**
 * `TlsEnableableConfig` for `sources`, adding metadata from the client certificate.
 */
export type VectorCoreTlsSettingsTlsSourceConfig = {
  /**
   * Event field for client certificate metadata.
   */
  client_metadata_key?: CoreOptionOptionVectorLookupLookupV2OptionalPathOptionalValuePath;
  [k: string]: unknown | undefined;
} & VectorCoreTlsSettingsTlsEnableableConfig;
/**
 * Only relevant when connecting to Docker with an HTTPS URL.
 *
 * If not configured, the environment variable `DOCKER_CERT_PATH` is used. If `DOCKER_CERT_PATH` is absent, then` DOCKER_CONFIG` is used. If both environment variables are absent, the certificates in `~/.docker/` are read.
 */
export type ConfigurationOfTLSWhenConnectingToTheDockerDaemon =
  null | ConfigurationOfTLSWhenConnectingToTheDockerDaemon1;
/**
 * Framing handles how events are separated when encoded in a raw byte form, where each event is
 * a frame that must be prefixed, or delimited, in a way that marks where an event begins and
 * ends within the byte stream.
 */
export type CoreOptionOptionCodecsDecodingFramingConfig = null | CodecsDecodingFramingConfig;
/**
 * Takes precedence over the `include` option. Note: The `exclude` patterns are applied _after_ the attempt to glob everything
 * in `include`. This means that all files are first matched by `include` and then filtered by the `exclude`
 * patterns. This can be impactful if `include` contains directories with contents that are not accessible.
 */
export type ArrayOfFilePatternsToExcludeGlobbingHttpsVectorDevDocsReferenceConfigurationSourcesFileGlobbingIsSupported =
  StdlibPathBuf[];
/**
 * This is important for `checkpointing` when file rotation is used.
 */
export type ConfigurationForHowFilesShouldBeIdentified =
  /**
   * Read lines from the beginning of the file and compute a checksum over them.
   */
  | {
      /**
       * The number of bytes to skip ahead (or ignore) when reading the data used for generating the checksum.
       * If the file is compressed, the number of bytes refer to the header in the uncompressed content. Only
       * gzip is supported at this time.
       *
       * This can be helpful if all files share a common header that should be skipped.
       *
       * @default 0
       */
      ignored_header_bytes?: number;
      /**
       * The number of lines to read for generating the checksum.
       *
       * The number of lines are determined from the uncompressed content if the file is compressed. Only
       * gzip is supported at this time.
       *
       * If the file has less than this amount of lines, it won’t be read at all.
       *
       * @default 1
       */
      lines?: number;
      /**
       * Read lines from the beginning of the file and compute a checksum over them.
       */
      strategy: 'checksum';
      [k: string]: unknown | undefined;
    }
  | UseTheDeviceAndInodeInodeAsTheIdentifier;
/**
 * File position to use when reading a new file.
 */
export type FileSourceCommonReadFromConfig =
  /**
   * Read from the beginning of the file.
   */
  | 'beginning'
  /**
   * Start reading from the current end of the file.
   */
  | 'end';
/**
 * Configuration for the `fluent` source.
 */
export type VectorSourcesFluentFluentConfig = {
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  [k: string]: unknown | undefined;
} &
  /**
   * Configuration for the `fluent` TCP source.
   */
  (
    | ({
        /**
         * This setting is **deprecated** in favor of enabling `acknowledgements` at the [global][global_acks] or sink level.
         *
         * Enabling or disabling acknowledgements at the source level has **no effect** on acknowledgement behavior.
         *
         * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
         *
         * [global_acks]: https://vector.dev/docs/reference/configuration/global-options/#acknowledgements
         * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
         *
         * @default {"enabled":null}
         */
        acknowledgements?: ControlsHowAcknowledgementsAreHandledByThisSource;
        /**
         * If a socket address is used, it _must_ include a port.
         */
        address: TheSocketAddressToListenForConnectionsOnOrSystemdNToUseTheNthSocketPassedBySystemdSocketActivation;
        /**
         * The maximum number of TCP connections that are allowed at any given time.
         */
        connection_limit?: number | null;
        keepalive?: CoreOptionOptionVectorCoreTcpTcpKeepaliveConfig;
        permit_origin?: CoreOptionOptionVectorCoreIpallowlistIpAllowlistConfig;
        /**
         * The size of the receive buffer used for each connection.
         *
         * This generally should not need to be changed.
         */
        receive_buffer_bytes?: number | null;
        tls?: CoreOptionOptionVectorCoreTlsSettingsTlsSourceConfig;
        [k: string]: unknown | undefined;
      } & {
        /**
         * Listen on TCP port
         */
        mode: 'tcp';
        [k: string]: unknown | undefined;
      })
    /**
     * Configuration for the `fluent` unix socket source.
     */
    | ({
        /**
         * This should be an absolute path.
         */
        path: StdlibPathBuf;
        /**
         * Unix file mode bits to be applied to the unix socket file as its designated file permissions.
         *
         * Note: The file mode value can be specified in any numeric format supported by your configuration
         * language, but it is most intuitive to use an octal number.
         */
        socket_file_mode?: number | null;
        [k: string]: unknown | undefined;
      } & {
        /**
         * Listen on unix stream socket
         */
        mode: 'unix';
        [k: string]: unknown | undefined;
      })
  );
/**
 * Configuration for the `gcp_pubsub` source.
 */
export type VectorSourcesGcpPubsubPubsubConfig = {
  /**
   * The acknowledgement deadline, in seconds, to use for this stream.
   *
   * Messages that are not acknowledged when this deadline expires may be retransmitted.
   * @deprecated
   */
  ack_deadline_seconds?: number | null;
  /**
   * Messages that are not acknowledged when this deadline expires may be retransmitted.
   *
   * @default 600
   */
  ack_deadline_secs?: SerdeWithDurationSeconds;
  /**
   * This setting is **deprecated** in favor of enabling `acknowledgements` at the [global][global_acks] or sink level.
   *
   * Enabling or disabling acknowledgements at the source level has **no effect** on acknowledgement behavior.
   *
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [global_acks]: https://vector.dev/docs/reference/configuration/global-options/#acknowledgements
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledByThisSource;
  /**
   * Configures how events are decoded from raw bytes. Note some decoders can also determine the event output
   * type (log, metric, trace).
   *
   * @default {"codec":"bytes"}
   */
  decoding?: CodecsDecodingDeserializerConfig;
  /**
   * The endpoint from which to pull data.
   *
   * @default "https://pubsub.googleapis.com"
   */
  endpoint?: string;
  /**
   * Framing handles how events are separated when encoded in a raw byte form, where each event is
   * a frame that must be prefixed, or delimited, in a way that marks where an event begins and
   * ends within the byte stream.
   *
   * @default {"method":"bytes"}
   */
  framing?: CodecsDecodingFramingConfig;
  /**
   * The number of messages in a response to mark a stream as
   * "busy". This is used to determine if more streams should be
   * started.
   *
   * The GCP Pub/Sub servers send responses with 100 or more messages when
   * the subscription is busy.
   *
   * @default 100
   */
  full_response_size?: number;
  /**
   * The amount of time, in seconds, with no received activity
   * before sending a keepalive request. If this is set larger than
   * `60`, you may see periodic errors sent from the server.
   *
   * @default 60
   */
  keepalive_secs?: SerdeWithDurationFractionalSeconds;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * The maximum number of concurrent stream connections to open at once.
   *
   * @default 10
   */
  max_concurrency?: number;
  /**
   * How often to poll the currently active streams to see if they
   * are all busy and so open a new stream.
   *
   * @default 2
   */
  poll_time_seconds?: SerdeWithDurationFractionalSeconds;
  /**
   * The project name from which to pull logs.
   */
  project: string;
  /**
   * The amount of time, in seconds, to wait between retry attempts after an error.
   * @deprecated
   */
  retry_delay_seconds?: number | null;
  /**
   * The amount of time, in seconds, to wait between retry attempts after an error.
   *
   * @default 1
   */
  retry_delay_secs?: SerdeWithDurationFractionalSeconds;
  /**
   * The subscription within the project which is configured to receive logs.
   */
  subscription: string;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
} & VectorGcpGcpAuthConfig;
/**
 * This collector is only available on Linux systems, and only supports either version 2 or hybrid cgroups.
 */
export type OptionsForTheCgroupsControllerGroupsMetricsCollector =
  null | OptionsForTheCgroupsControllerGroupsMetricsCollector1;
/**
 * The patterns are matched using globbing.
 */
export type AnyPatternsWhichShouldBeExcluded = ACompiledUnixShellStylePattern[] | null;
/**
 * - `?` matches any single character.
 * - `*` matches any (possibly empty) sequence of characters.
 * - `**` matches the current directory and arbitrary subdirectories. This sequence must form a single path component,
 *   so both `**a` and `b**` are invalid and will result in an error. A sequence of more than two consecutive `*`
 *   characters is also invalid.
 * - `[...]` matches any character inside the brackets. Character sequences can also specify ranges of characters, as
 *   ordered by Unicode, so e.g. `[0-9]` specifies any character between 0 and 9 inclusive. An unclosed bracket is
 *   invalid.
 * - `[!...]` is the negation of `[...]`, i.e. it matches any characters not in the brackets.
 *
 * The metacharacters `?`, `*`, `[`, `]` can be matched by using brackets (e.g. `[?]`). When a `]` occurs immediately
 * following `[` or `[!` then it is interpreted as being part of, rather then ending, the character set, so `]` and NOT
 * `]` can be matched by `[]]` and `[!]]` respectively. The `-` character can be specified inside a character sequence
 * pattern by placing it at the start or the end, e.g. `[abc-]`.
 */
export type ACompiledUnixShellStylePattern = string;
/**
 * The patterns are matched using globbing.
 */
export type AnyPatternsWhichShouldBeIncluded = ACompiledUnixShellStylePattern[] | null;
/**
 * Defaults to all collectors.
 */
export type TheListOfHostMetricCollectorServicesToUse =
  | (
      | MetricsRelatedToLinuxControlGroups
      /**
       * Metrics related to CPU utilization.
       */
      | 'cpu'
      /**
       * Metrics related to Process utilization.
       */
      | 'process'
      /**
       * Metrics related to disk I/O utilization.
       */
      | 'disk'
      /**
       * Metrics related to filesystem space utilization.
       */
      | 'filesystem'
      /**
       * Metrics related to the system load average.
       */
      | 'load'
      /**
       * Metrics related to the host.
       */
      | 'host'
      /**
       * Metrics related to memory utilization.
       */
      | 'memory'
      /**
       * Metrics related to network utilization.
       */
      | 'network'
      /**
       * Metrics related to TCP connections.
       */
      | 'tcp'
    )[]
  | null;
/**
 * Only available on Linux.
 */
export type MetricsRelatedToLinuxControlGroups = 'cgroups';
/**
 * Configuration for the `http` source.
 */
export type VectorSourcesHttpServerHttpConfig = VectorSourcesHttpServerSimpleHttpConfig;
/**
 * Configures how events are decoded from raw bytes. Note some decoders can also determine the event output
 * type (log, metric, trace).
 */
export type CoreOptionOptionCodecsDecodingDeserializerConfig =
  | null
  /**
   * Uses the raw bytes as-is.
   */
  | {
      /**
       * Uses the raw bytes as-is.
       */
      codec: 'bytes';
      [k: string]: unknown | undefined;
    }
  | DecodesTheRawBytesAsJSONJson
  | DecodesTheRawBytesAsProtobufProtobuf
  | DecodesTheRawBytesAsOTLPOpenTelemetryProtocolOtlpProtobufFormat
  | DecodesTheRawBytesAsASyslogMessage
  | DecodesTheRawBytesAsNativeProtocolBuffersFormatVectorNativeProtobuf
  | DecodesTheRawBytesAsNativeJSONFormatVectorNativeJson
  | DecodesTheRawBytesAsAGELFGelfMessage
  | DecodesTheRawBytesAsAnInfluxdbLineProtocolInfluxdbMessage
  | DecodesTheRawBytesAsAsAnApacheAvroApacheAvroMessage
  | DecodesTheRawBytesAsAStringAndPassesThemAsInputToAVRLVrlProgram;
/**
 * Content encoding.
 */
export type CoreOptionOptionVectorSourcesUtilBodyDecodingEncoding = null | VectorSourcesUtilBodyDecodingEncoding;
/**
 * Content encoding.
 */
export type VectorSourcesUtilBodyDecodingEncoding =
  /**
   * Plaintext.
   */
  | 'text'
  /**
   * Newline-delimited JSON.
   */
  | 'ndjson'
  /**
   * JSON.
   */
  | 'json'
  /**
   * Binary.
   */
  | 'binary';
/**
 * HTTP method.
 */
export type VectorSourcesUtilHttpMethodHttpMethod =
  /**
   * HTTP HEAD method.
   */
  | 'HEAD'
  /**
   * HTTP GET method.
   */
  | 'GET'
  /**
   * HTTP POST method.
   */
  | 'POST'
  /**
   * HTTP Put method.
   */
  | 'PUT'
  /**
   * HTTP PATCH method.
   */
  | 'PATCH'
  /**
   * HTTP DELETE method.
   */
  | 'DELETE'
  /**
   * HTTP OPTIONS method.
   */
  | 'OPTIONS';
/**
 * HTTP response status code
 */
export type HttpStatusCode = number;
/**
 * Can be a static string or a VRL expression.
 *
 * When a body is provided, the `Content-Type` header is automatically set to
 * `application/json` unless explicitly overridden in the `headers` configuration.
 */
export type RawDataToSendAsTheHTTPRequestBody = null | VectorHttpParameterValue;
/**
 * Configuration for the `kafka` source.
 */
export type VectorSourcesKafkaKafkaSourceConfig = {
  /**
   * This setting is **deprecated** in favor of enabling `acknowledgements` at the [global][global_acks] or sink level.
   *
   * Enabling or disabling acknowledgements at the source level has **no effect** on acknowledgement behavior.
   *
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [global_acks]: https://vector.dev/docs/reference/configuration/global-options/#acknowledgements
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledByThisSource;
  /**
   * If offsets for consumer group do not exist, set them using this strategy.
   *
   * See the [librdkafka documentation](https://github.com/edenhill/librdkafka/blob/master/CONFIGURATION.md) for the `auto.offset.reset` option for further clarification.
   *
   * @default "largest"
   */
  auto_offset_reset?: string;
  /**
   * A comma-separated list of Kafka bootstrap servers.
   *
   * These are the servers in a Kafka cluster that a client should use to bootstrap its connection to the cluster,
   * allowing discovery of all the other hosts in the cluster.
   *
   * Must be in the form of `host:port`, and comma-separated.
   */
  bootstrap_servers: string;
  /**
   * The frequency that the consumer offsets are committed (written) to offset storage.
   *
   * @default 5000
   */
  commit_interval_ms?: SerdeWithDurationMilliSeconds;
  /**
   * Configures how events are decoded from raw bytes. Note some decoders can also determine the event output
   * type (log, metric, trace).
   *
   * @default {"codec":"bytes"}
   */
  decoding?: CodecsDecodingDeserializerConfig;
  /**
   * Timeout to drain pending acknowledgements during shutdown or a Kafka
   * consumer group rebalance.
   *
   * When Vector shuts down or the Kafka consumer group revokes partitions from this
   * consumer, wait a maximum of `drain_timeout_ms` for the source to
   * process pending acknowledgements. Must be less than `session_timeout_ms`
   * to ensure the consumer is not excluded from the group during a rebalance.
   *
   * Default value is half of `session_timeout_ms`.
   */
  drain_timeout_ms?: number | null;
  /**
   * Maximum time the broker may wait to fill the response.
   *
   * @default 100
   */
  fetch_wait_max_ms?: SerdeWithDurationMilliSeconds;
  /**
   * Framing handles how events are separated when encoded in a raw byte form, where each event is
   * a frame that must be prefixed, or delimited, in a way that marks where an event begins and
   * ends within the byte stream.
   *
   * @default {"method":"bytes"}
   */
  framing?: CodecsDecodingFramingConfig;
  /**
   * The consumer group name to be used to consume events from Kafka.
   */
  group_id: string;
  /**
   * The value is the headers of the Kafka message itself.
   *
   * By default, `"headers"` is used.
   *
   * @default "headers"
   */
  headers_key?: VectorLookupLookupV2OptionalPathOptionalValuePath;
  /**
   * The value is the message key of the Kafka message itself.
   *
   * By default, `"message_key"` is used.
   *
   * @default "message_key"
   */
  key_field?: VectorLookupLookupV2OptionalPathOptionalValuePath;
  librdkafka_options?: AdvancedOptionsSetDirectlyOnTheUnderlyingLibrdkafkaClient;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * Metrics (beta) configuration.
   *
   * @default {"topic_lag_metric":false}
   */
  metrics?: {
    /**
     * Expose topic lag metrics for all topics and partitions. Metric names are `kafka_consumer_lag`.
     */
    topic_lag_metric: boolean;
  };
  /**
   * The value is the offset of the Kafka message itself.
   *
   * By default, `"offset"` is used.
   *
   * @default "offset"
   */
  offset_key?: VectorLookupLookupV2OptionalPathOptionalValuePath;
  /**
   * The value is the partition from which the Kafka message was consumed from.
   *
   * By default, `"partition"` is used.
   *
   * @default "partition"
   */
  partition_key?: VectorLookupLookupV2OptionalPathOptionalValuePath;
  /**
   * The Kafka session timeout.
   *
   * @default 10000
   */
  session_timeout_ms?: SerdeWithDurationMilliSeconds;
  /**
   * Timeout for network requests.
   *
   * @default 60000
   */
  socket_timeout_ms?: SerdeWithDurationMilliSeconds;
  /**
   * The value is the topic from which the Kafka message was consumed from.
   *
   * By default, `"topic"` is used.
   *
   * @default "topic"
   */
  topic_key?: VectorLookupLookupV2OptionalPathOptionalValuePath;
  /**
   * The Kafka topics names to read events from.
   *
   * Regular expression syntax is supported if the topic begins with `^`.
   */
  topics: string[];
  [k: string]: unknown | undefined;
} & VectorKafkaKafkaAuthConfig;
/**
 * See the [librdkafka documentation](https://github.com/edenhill/librdkafka/blob/master/CONFIGURATION.md) for details.
 */
export type AdvancedOptionsSetDirectlyOnTheUnderlyingLibrdkafkaClient = {
  [k: string]: string | undefined;
} | null;
/**
 * Configuration for the `mqtt` source.
 */
export type VectorSourcesMqttConfigMqttSourceConfig = {
  /**
   * Configures how events are decoded from raw bytes. Note some decoders can also determine the event output
   * type (log, metric, trace).
   *
   * @default {"codec":"bytes"}
   */
  decoding?: CodecsDecodingDeserializerConfig;
  /**
   * Framing handles how events are separated when encoded in a raw byte form, where each event is
   * a frame that must be prefixed, or delimited, in a way that marks where an event begins and
   * ends within the byte stream.
   *
   * @default {"method":"bytes"}
   */
  framing?: CodecsDecodingFramingConfig;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * MQTT topic or topics from which messages are to be read.
   *
   * @default "vector"
   */
  topic?: VectorSerdeOneOrManyAllocStringString;
  /**
   * The value is the topic from which the MQTT message was published to.
   *
   * By default, `"topic"` is used.
   *
   * @default "topic"
   */
  topic_key?: VectorLookupLookupV2OptionalPathOptionalValuePath;
  [k: string]: unknown | undefined;
} & VectorCommonMqttMqttCommonConfig;
/**
 * This is based on Redis' Pub/Sub capabilities.
 */
export type TheChannelDataType = 'channel';
/**
 * Configuration for the `socket` source.
 */
export type VectorSourcesSocketSocketConfig =
  /**
   * TCP configuration for the `socket` source.
   */
  | ({
      /**
       * If a socket address is used, it _must_ include a port.
       */
      address: TheSocketAddressToListenForConnectionsOnOrSystemdNToUseTheNthSocketPassedBySystemdSocketActivation;
      /**
       * The maximum number of TCP connections that are allowed at any given time.
       */
      connection_limit?: number | null;
      /**
       * Configures how events are decoded from raw bytes. Note some decoders can also determine the event output
       * type (log, metric, trace).
       *
       * @default {"codec":"bytes"}
       */
      decoding?: CodecsDecodingDeserializerConfig;
      framing?: CoreOptionOptionCodecsDecodingFramingConfig;
      /**
       * The value will be the peer host's address, including the port i.e. `1.2.3.4:9000`.
       *
       * By default, the [global `log_schema.host_key` option][global_host_key] is used.
       *
       * Set to `""` to suppress this key.
       *
       * [global_host_key]: https://vector.dev/docs/reference/configuration/global-options/#log_schema.host_key
       */
      host_key?: CoreOptionOptionVectorLookupLookupV2OptionalPathOptionalValuePath;
      keepalive?: CoreOptionOptionVectorCoreTcpTcpKeepaliveConfig;
      /**
       * The namespace to use for logs. This overrides the global setting.
       *
       * @default null
       */
      log_namespace?: boolean | null;
      /**
       * Maximum duration to keep each connection open. Connections open for longer than this duration are closed.
       *
       * This is helpful for load balancing long-lived connections.
       */
      max_connection_duration_secs?: number | null;
      permit_origin?: CoreOptionOptionVectorCoreIpallowlistIpAllowlistConfig;
      /**
       * The value will be the peer host's port i.e. `9000`.
       *
       * By default, `"port"` is used.
       *
       * Set to `""` to suppress this key.
       *
       * @default "port"
       */
      port_key?: VectorLookupLookupV2OptionalPathOptionalValuePath;
      /**
       * The size of the receive buffer used for each connection.
       */
      receive_buffer_bytes?: number | null;
      /**
       * The timeout before a connection is forcefully closed during shutdown.
       *
       * @default 30
       */
      shutdown_timeout_secs?: SerdeWithDurationSeconds;
      tls?: CoreOptionOptionVectorCoreTlsSettingsTlsSourceConfig;
      [k: string]: unknown | undefined;
    } & {
      /**
       * Listen on TCP.
       */
      mode: 'tcp';
      [k: string]: unknown | undefined;
    })
  /**
   * UDP configuration for the `socket` source.
   */
  | ({
      /**
       * If a socket address is used, it _must_ include a port.
       */
      address: TheSocketAddressToListenForConnectionsOnOrSystemdNToUseTheNthSocketPassedBySystemdSocketActivation;
      /**
       * Configures how events are decoded from raw bytes. Note some decoders can also determine the event output
       * type (log, metric, trace).
       *
       * @default {"codec":"bytes"}
       */
      decoding?: CodecsDecodingDeserializerConfig;
      framing?: CoreOptionOptionCodecsDecodingFramingConfig;
      /**
       * The value will be the peer host's address, including the port i.e. `1.2.3.4:9000`.
       *
       * By default, the [global `log_schema.host_key` option][global_host_key] is used.
       *
       * Set to `""` to suppress this key.
       *
       * [global_host_key]: https://vector.dev/docs/reference/configuration/global-options/#log_schema.host_key
       */
      host_key?: CoreOptionOptionVectorLookupLookupV2OptionalPathOptionalValuePath;
      /**
       * The namespace to use for logs. This overrides the global setting.
       *
       * @default null
       */
      log_namespace?: boolean | null;
      /**
       * The maximum buffer size of incoming messages.
       *
       * Messages larger than this are truncated.
       *
       * @default 102400
       */
      max_length?: number;
      /**
       * List of IPv4 multicast groups to join on socket's binding process.
       *
       * In order to read multicast packets, this source's listening address should be set to `0.0.0.0`.
       * If any other address is used (such as `127.0.0.1` or an specific interface address), the
       * listening interface will filter out all multicast packets received,
       * as their target IP would be the one of the multicast group
       * and it will not match the socket's bound IP.
       *
       * Note that this setting will only work if the source's address
       * is an IPv4 address (IPv6 and systemd file descriptor as source's address are not supported
       * with multicast groups).
       *
       * Items: An IPv4 address.
       *
       * @default []
       */
      multicast_groups?: string[];
      /**
       * The value will be the peer host's port i.e. `9000`.
       *
       * By default, `"port"` is used.
       *
       * Set to `""` to suppress this key.
       *
       * @default "port"
       */
      port_key?: VectorLookupLookupV2OptionalPathOptionalValuePath;
      /**
       * The size of the receive buffer used for the listening socket.
       */
      receive_buffer_bytes?: number | null;
      [k: string]: unknown | undefined;
    } & {
      /**
       * Listen on UDP.
       */
      mode: 'udp';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesSocketUnixUnixConfig & {
      /**
       * Listen on a Unix domain socket (UDS), in datagram mode.
       */
      mode: 'unix_datagram';
      [k: string]: unknown | undefined;
    })
  | (VectorSourcesSocketUnixUnixConfig & {
      /**
       * Listen on a Unix domain socket (UDS), in stream mode.
       */
      mode: 'unix_stream';
      [k: string]: unknown | undefined;
    });
/**
 * If supplied, incoming requests must supply one of these tokens in the `Authorization` header, just as a client
 * would if it was communicating with the Splunk HEC endpoint directly.
 *
 * If _not_ supplied, the `Authorization` header is ignored and requests are not authenticated.
 */
export type AListOfValidAuthorizationTokens = VectorCommonSensitiveStringSensitiveString[] | null;
/**
 * Metrics can be either absolute or incremental. Absolute metrics represent a sort of "last write wins" scenario,
 * where the latest absolute value seen is meant to be the actual metric value.  In contrast, and perhaps intuitively,
 * incremental metrics are meant to be additive, such that we don't know what total value of the metric is, but we know
 * that we'll be adding or subtracting the given value from it.
 *
 * Generally speaking, most metrics storage systems deal with incremental updates. A notable exception is Prometheus,
 * which deals with, and expects, absolute values from clients.
 */
export type MetricKind =
  /**
   * Incremental metric.
   */
  | 'incremental'
  /**
   * Absolute metric.
   */
  | 'absolute';
/**
 * Metric value.
 * Container for the actual value of a metric.
 */
export type VectorCoreEventMetricValueMetricValue =
  /**
   * A cumulative numerical value that can only increase or be reset to zero.
   */
  | {
      counter: {
        /**
         * The value of the counter.
         */
        value: number;
      };
      [k: string]: unknown | undefined;
    }
  /**
   * A single numerical value that can arbitrarily go up and down.
   */
  | {
      gauge: {
        /**
         * The value of the gauge.
         */
        value: number;
      };
      [k: string]: unknown | undefined;
    }
  /**
   * A set of (unordered) unique values for a key.
   */
  | {
      set: {
        /**
         * The values in the set.
         */
        values: string[];
      };
      [k: string]: unknown | undefined;
    }
  /**
   * A set of observations without any aggregation or sampling.
   */
  | {
      distribution: {
        /**
         * The observed values within this distribution.
         */
        samples: VectorCoreEventMetricValueSample[];
        /**
         * The type of statistics to derive for this distribution.
         */
        statistic: VectorCoreEventMetricValueStatisticKind;
      };
      [k: string]: unknown | undefined;
    }
  | ASetOfObservationsWhichAreCountedIntoBuckets
  | ASetOfObservationsWhichAreRepresentedByQuantiles
  | ADataStructureThatCanAnswerQuestionsAboutTheCumulativeDistributionOfTheContainedSamplesInSpaceEfficientWay;
/**
 * Type of statistics to generate for a distribution.
 */
export type VectorCoreEventMetricValueStatisticKind =
  /**
   * A histogram representation.
   */
  | 'histogram'
  /**
   * Corresponds to Datadog's Distribution Metric
   * <https://docs.datadoghq.com/developers/metrics/types/?tab=distribution#definition>
   */
  | 'summary';
/**
 * The buckets within this histogram.
 */
export type BucketsAHistogramBucket = AHistogramBucket[];
/**
 * The quantiles measured from this summary.
 */
export type QuantilesASingleQuantileObservation = ASingleQuantileObservation[];
/**
 * A generalized metrics sketch.
 */
export type VectorCoreEventMetricValueMetricSketch =
  VectorCoreEventMetricValueMetricSketchDDSketchDdsketchImplementationBasedOnTheDatadogAgentDdagent;
/**
 * Configuration for the `statsd` source.
 */
export type VectorSourcesStatsdStatsdConfig =
  /**
   * TCP configuration for the `statsd` source.
   */
  | ({
      /**
       * If a socket address is used, it _must_ include a port.
       */
      address: TheSocketAddressToListenForConnectionsOnOrSystemdNToUseTheNthSocketPassedBySystemdSocketActivation;
      /**
       * The maximum number of TCP connections that are allowed at any given time.
       */
      connection_limit?: number | null;
      /**
       * Specifies the target unit for converting incoming StatsD timing values. When set to "seconds" (the default), timing values in milliseconds (`ms`) are converted to seconds (`s`). When set to "milliseconds", the original timing values are preserved.
       *
       * @default "seconds"
       */
      convert_to?: VectorSourcesStatsdConversionUnit;
      keepalive?: CoreOptionOptionVectorCoreTcpTcpKeepaliveConfig;
      permit_origin?: CoreOptionOptionVectorCoreIpallowlistIpAllowlistConfig;
      /**
       * The size of the receive buffer used for each connection.
       */
      receive_buffer_bytes?: number | null;
      /**
       * Whether or not to sanitize incoming statsd key names. When "true", keys are sanitized by:
       * - "/" is replaced with "-"
       * - All whitespace is replaced with "_"
       * - All non alphanumeric characters (A-Z, a-z, 0-9, _, or -) are removed.
       *
       * @default true
       */
      sanitize?: boolean;
      /**
       * The timeout before a connection is forcefully closed during shutdown.
       *
       * @default 30
       */
      shutdown_timeout_secs?: SerdeWithDurationSeconds;
      /**
       * @default null
       */
      tls?: CoreOptionOptionVectorCoreTlsSettingsTlsSourceConfig;
      [k: string]: unknown | undefined;
    } & {
      /**
       * Listen on TCP.
       */
      mode: 'tcp';
      [k: string]: unknown | undefined;
    })
  /**
   * UDP configuration for the `statsd` source.
   */
  | ({
      /**
       * If a socket address is used, it _must_ include a port.
       */
      address: TheSocketAddressToListenForConnectionsOnOrSystemdNToUseTheNthSocketPassedBySystemdSocketActivation;
      /**
       * Specifies the target unit for converting incoming StatsD timing values. When set to "seconds" (the default), timing values in milliseconds (`ms`) are converted to seconds (`s`). When set to "milliseconds", the original timing values are preserved.
       *
       * @default "seconds"
       */
      convert_to?: VectorSourcesStatsdConversionUnit;
      /**
       * The size of the receive buffer used for each connection.
       */
      receive_buffer_bytes?: number | null;
      /**
       * @default true
       */
      sanitize?: boolean;
      [k: string]: unknown | undefined;
    } & {
      /**
       * Listen on UDP.
       */
      mode: 'udp';
      [k: string]: unknown | undefined;
    })
  /**
   * Unix domain socket configuration for the `statsd` source.
   */
  | ({
      /**
       * Specifies the target unit for converting incoming StatsD timing values. When set to "seconds" (the default), timing values in milliseconds (`ms`) are converted to seconds (`s`). When set to "milliseconds", the original timing values are preserved.
       *
       * @default "seconds"
       */
      convert_to?: VectorSourcesStatsdConversionUnit;
      /**
       * This should be an absolute path.
       */
      path: StdlibPathBuf;
      /**
       * @default true
       */
      sanitize?: boolean;
      [k: string]: unknown | undefined;
    } & {
      /**
       * Listen on a Unix domain Socket (UDS).
       */
      mode: 'unix';
      [k: string]: unknown | undefined;
    });
/**
 * Specifies the target unit for converting incoming StatsD timing values. When set to "seconds" (the default), timing values in milliseconds (`ms`) are converted to seconds (`s`). When set to "milliseconds", the original timing values are preserved.
 */
export type VectorSourcesStatsdConversionUnit =
  /**
   * Convert to seconds.
   */
  | 'seconds'
  /**
   * Convert to milliseconds.
   */
  | 'milliseconds';
/**
 * Configuration for the `syslog` source.
 */
export type VectorSourcesSyslogSyslogConfig = {
  /**
   * If using TCP or UDP, the value is the peer host's address, including the port. For example, `1.2.3.4:9000`. If using
   * UDS, the value is the socket path itself.
   *
   * By default, the [global `log_schema.host_key` option][global_host_key] is used.
   *
   * [global_host_key]: https://vector.dev/docs/reference/configuration/global-options/#log_schema.host_key
   */
  host_key?: CoreOptionOptionVectorLookupLookupV2OptionalPathOptionalValuePath;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * The maximum buffer size of incoming messages, in bytes.
   *
   * Messages larger than this are truncated.
   *
   * @default 102400
   */
  max_length?: number;
  [k: string]: unknown | undefined;
} &
  /**
   * Listen on TCP.
   */
  (
    | {
        /**
         * If a socket address is used, it _must_ include a port.
         */
        address: TheSocketAddressToListenForConnectionsOnOrSystemdNToUseTheNthSocketPassedBySystemdSocketActivation;
        /**
         * The maximum number of TCP connections that are allowed at any given time.
         */
        connection_limit?: number | null;
        keepalive?: CoreOptionOptionVectorCoreTcpTcpKeepaliveConfig;
        /**
         * Listen on TCP.
         */
        mode: 'tcp';
        permit_origin?: CoreOptionOptionVectorCoreIpallowlistIpAllowlistConfig;
        /**
         * The size of the receive buffer used for each connection.
         *
         * This should not typically needed to be changed.
         */
        receive_buffer_bytes?: number | null;
        tls?: CoreOptionOptionVectorCoreTlsSettingsTlsSourceConfig;
        [k: string]: unknown | undefined;
      }
    /**
     * Listen on UDP.
     */
    | {
        /**
         * If a socket address is used, it _must_ include a port.
         */
        address: TheSocketAddressToListenForConnectionsOnOrSystemdNToUseTheNthSocketPassedBySystemdSocketActivation;
        /**
         * Listen on UDP.
         */
        mode: 'udp';
        /**
         * The size of the receive buffer used for the listening socket.
         *
         * This should not typically needed to be changed.
         */
        receive_buffer_bytes?: number | null;
        [k: string]: unknown | undefined;
      }
    | ListenOnUDSUnixDomainSocketThisOnlySupportsUnixStreamSockets
  );
/**
 * Configuration for the `websocket` source.
 */
export type VectorSourcesWebsocketConfigWebSocketConfig = {
  /**
   * Number of seconds before timing out while connecting.
   *
   * @default 30
   */
  connect_timeout_secs?: SerdeWithDurationSeconds;
  /**
   * Decoder to use on each received message.
   *
   * @default {"codec":"bytes"}
   */
  decoding?: CodecsDecodingDeserializerConfig;
  /**
   * Framing to use in the decoding.
   *
   * @default {"method":"bytes"}
   */
  framing?: CodecsDecodingFramingConfig;
  /**
   * An optional message to send to the server upon connection.
   *
   * @default null
   */
  initial_message?: string | null;
  /**
   * Number of seconds before timing out while waiting for a reply to the initial message.
   * This is only used when `initial_message` is also configured.
   *
   * @default 2
   */
  initial_message_timeout_secs?: SerdeWithDurationSeconds;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * An optional application-level ping message to send over the WebSocket connection.
   * If not set, a standard WebSocket ping control frame is sent instead.
   *
   * @default null
   */
  ping_message?: string | null;
  /**
   * The expected application-level pong message to listen for as a response to a custom `ping_message`.
   * This is only used when `ping_message` is also configured. When a custom ping is sent,
   * receiving this specific message confirms that the connection is still alive.
   *
   * @default null
   */
  pong_message?:
    | null
    | string
    /**
     * The entire message must be an exact match.
     */
    | {
        /**
         * The entire message must be an exact match.
         */
        type: 'exact';
        /**
         * The string value to match against.
         */
        value: string;
        [k: string]: unknown | undefined;
      }
    /**
     * The message must contain the value as a substring.
     */
    | {
        /**
         * The message must contain the value as a substring.
         */
        type: 'contains';
        /**
         * The string value to match against.
         */
        value: string;
        [k: string]: unknown | undefined;
      };
  [k: string]: unknown | undefined;
} & VectorCommonWebsocketWebSocketCommonConfig;
/**
 * An input event to test against.
 */
export type InputAUnitTestInput = null | AUnitTestInput;
/**
 * Component identifier.
 */
export type VectorCommonConfigComponentKey = string;
/**
 * Only relevant when `type` is `log`.
 */
export type TheSetOfLogFieldsToUseWhenCreatingALogInputEvent = {
  [k: string]: unknown | undefined;
} | null;
/**
 * A metric.
 */
export type CoreOptionOptionVectorCoreEventMetricMetric = null | VectorCoreEventMetricMetric;
/**
 * A metric.
 */
export type VectorCoreEventMetricMetric = VectorCoreEventMetricSeriesMetricSeries & VectorCoreEventMetricDataMetricData;
/**
 * Metrics series.
 */
export type VectorCoreEventMetricSeriesMetricSeries = {
  tags?: CoreOptionOptionVectorCoreEventMetricTagsMetricTags;
  [k: string]: unknown | undefined;
} & VectorCoreEventMetricSeriesMetricName;
/**
 * Tags for a metric series.
 */
export type CoreOptionOptionVectorCoreEventMetricTagsMetricTags = null | VectorCoreEventMetricTagsMetricTags;
/**
 * Tag values for a metric series.  This may be empty, a single value, or a set of values. This is
 * used to provide the storage for `TagValueSet`.
 */
export type VectorCoreEventMetricTagsTagValueSet =
  /**
   * This represents a set containing no value.
   */
  | 'Empty'
  /**
   * This represents a set containing a single value. This is stored separately to avoid the
   * overhead of allocating a hash table for the common case of a single value for a tag.
   */
  | {
      /**
       * A single tag value, either a bare tag or a value.
       */
      Single: VectorCoreEventMetricTagsTagValue;
    }
  /**
   * This holds an actual set of values. This variant will be automatically created when a single
   * value is added to, and reduced down to a single value when the length is reduced to 1.  An
   * index set is used for this set, as it preserves the insertion order of the contained
   * elements. This allows us to retrieve the last element inserted which in turn allows us to
   * emulate the set having a single value.
   */
  | {
      Set: VectorCoreEventMetricTagsTagValue[];
    };
/**
 * A single tag value, either a bare tag or a value.
 */
export type VectorCoreEventMetricTagsTagValue = null | string;
/**
 * Metric data.
 */
export type VectorCoreEventMetricDataMetricData = {
  /**
   * Metrics can be either absolute or incremental. Absolute metrics represent a sort of "last write wins" scenario,
   * where the latest absolute value seen is meant to be the actual metric value.  In contrast, and perhaps intuitively,
   * incremental metrics are meant to be additive, such that we don't know what total value of the metric is, but we know
   * that we'll be adding or subtracting the given value from it.
   *
   * Generally speaking, most metrics storage systems deal with incremental updates. A notable exception is Prometheus,
   * which deals with, and expects, absolute values from clients.
   */
  kind: MetricKind;
  [k: string]: unknown | undefined;
} & VectorCoreEventMetricDataMetricTime &
  VectorCoreEventMetricValueMetricValue;
/**
 * A set of input events to test against.
 */
export type InputsAUnitTestInput = AUnitTestInput[];
/**
 * Many methods exist for matching events, such as using a VRL expression, a Datadog Search query string,
 * or hard-coded matchers like "must be a metric" or "fields A, B, and C must match these constraints".
 *
 * As VRL is the most common way to apply conditions to events, this type provides a shortcut to define VRL expressions
 * directly in the configuration by passing the VRL expression as a string:
 *
 * ```toml
 * condition = '.message == "hooray"'
 * ```
 *
 * When other condition types are required, they can be specified with an enum-style notation:
 *
 * ```toml
 * condition.type = 'datadog_search'
 * condition.source = 'NOT "foo"'
 * ```
 */
export type VectorConditionsAnyCondition = string | VectorConditionsConditionConfig;
/**
 * Many methods exist for matching events, such as using a VRL expression, a Datadog Search query string,
 * or hard-coded matchers like "must be a metric" or "fields A, B, and C must match these constraints".
 *
 * They can specified with an enum-style notation:
 *
 * ```toml
 * condition.type = 'datadog_search'
 * condition.source = 'NOT "foo"'
 * ```
 *
 * A fully-specified condition.
 */
export type VectorConditionsConditionConfig =
  /**
   * Matches an event if it is a log.
   */
  | {
      /**
       * Matches an event if it is a log.
       */
      type: 'is_log';
      [k: string]: unknown | undefined;
    }
  /**
   * Matches an event if it is a metric.
   */
  | {
      /**
       * Matches an event if it is a metric.
       */
      type: 'is_metric';
      [k: string]: unknown | undefined;
    }
  /**
   * Matches an event if it is a trace.
   */
  | {
      /**
       * Matches an event if it is a trace.
       */
      type: 'is_trace';
      [k: string]: unknown | undefined;
    }
  | (VectorConditionsVrlVrlConfig & {
      /**
       * Matches an event with a [Vector Remap Language](https://vector.dev/docs/reference/vrl) (VRL) [boolean expression](https://vector.dev/docs/reference/vrl#boolean-expressions).
       */
      type: 'vrl';
      [k: string]: unknown | undefined;
    })
  | (VectorConditionsDatadogSearchDatadogSearchConfig & {
      /**
       * Matches an event with a [Datadog Search](https://docs.datadoghq.com/logs/explorer/search_syntax/) query.
       */
      type: 'datadog_search';
      [k: string]: unknown | undefined;
    });
/**
 * A set of expected output events after the test has run.
 */
export type AUnitTestOutput = AUnitTestOutput1[];
/**
 * Fully resolved transform component.
 */
export type VectorConfigTransformTransformOuterAllocStringString = {
  /**
   * Configure output for component when generated with graph command
   *
   * @default {"node_attributes":{}}
   */
  graph?: ExtraGraphConfiguration;
  /**
   * Wildcards (`*`) are supported.
   *
   * See [configuration][configuration] for more info.
   *
   * [sources]: https://vector.dev/docs/reference/configuration/sources/
   * [transforms]: https://vector.dev/docs/reference/configuration/transforms/
   * [configuration]: https://vector.dev/docs/reference/configuration/
   */
  inputs: AListOfUpstreamSourceSourcesOrTransformTransformsIDs;
  [k: string]: unknown | undefined;
} & VectorTransformsTransforms;
/**
 * Configurable transforms in Vector.
 */
export type VectorTransformsTransforms =
  | (VectorTransformsAggregateAggregateConfig & {
      /**
       * Aggregate metrics passing through a topology.
       */
      type: 'aggregate';
      [k: string]: unknown | undefined;
    })
  | (VectorTransformsAwsEc2MetadataEc2Metadata & {
      /**
       * Parse metadata emitted by AWS EC2 instances.
       */
      type: 'aws_ec2_metadata';
      [k: string]: unknown | undefined;
    })
  | (VectorTransformsDedupeConfigDedupeConfig & {
      /**
       * Deduplicate logs passing through a topology.
       */
      type: 'dedupe';
      [k: string]: unknown | undefined;
    })
  | (VectorTransformsExclusiveRouteConfigExclusiveRouteConfig & {
      /**
       * Split a stream of events into unique sub-streams based on user-supplied conditions.
       */
      type: 'exclusive_route';
      [k: string]: unknown | undefined;
    })
  | (VectorTransformsFilterFilterConfig & {
      /**
       * Filter events based on a set of conditions.
       */
      type: 'filter';
      [k: string]: unknown | undefined;
    })
  | (VectorTransformsIncrementalToAbsoluteIncrementalToAbsoluteConfig & {
      /**
       * Convert incremental metrics to absolute.
       */
      type: 'incremental_to_absolute';
      [k: string]: unknown | undefined;
    })
  | (VectorTransformsLogToMetricLogToMetricConfig & {
      /**
       * Convert log events to metric events.
       */
      type: 'log_to_metric';
      [k: string]: unknown | undefined;
    })
  | (VectorTransformsLuaLuaConfig & {
      /**
       * Modify event data using the Lua programming language.
       */
      type: 'lua';
      [k: string]: unknown | undefined;
    })
  | (VectorTransformsMetricToLogMetricToLogConfig & {
      /**
       * Convert metric events to log events.
       */
      type: 'metric_to_log';
      [k: string]: unknown | undefined;
    })
  | (VectorTransformsReduceConfigReduceConfig & {
      /**
       * Collapse multiple log events into a single event based on a set of conditions and merge strategies.
       */
      type: 'reduce';
      [k: string]: unknown | undefined;
    })
  | (VectorTransformsRemapRemapConfig & {
      /**
       * Modify your observability data as it passes through your topology using Vector Remap Language (VRL).
       */
      type: 'remap';
      [k: string]: unknown | undefined;
    })
  | (VectorTransformsRouteRouteConfig & {
      /**
       * Split a stream of events into multiple sub-streams based on user-supplied conditions.
       */
      type: 'route';
      [k: string]: unknown | undefined;
    })
  | (VectorTransformsSampleConfigSampleConfig & {
      /**
       * Sample events from an event stream based on supplied criteria and at a configurable rate.
       */
      type: 'sample';
      [k: string]: unknown | undefined;
    })
  | (VectorTransformsTagCardinalityLimitConfigConfig & {
      /**
       * Limit the cardinality of tags on metrics events as a safeguard against cardinality explosion.
       */
      type: 'tag_cardinality_limit';
      [k: string]: unknown | undefined;
    })
  | (VectorTransformsThrottleConfigThrottleConfig & {
      /**
       * Rate limit logs passing through a topology.
       */
      type: 'throttle';
      [k: string]: unknown | undefined;
    })
  | (ConfigurationForTheTraceToLogTransform & {
      /**
       * Convert trace events to log events.
       */
      type: 'trace_to_log';
      [k: string]: unknown | undefined;
    })
  | (VectorTransformsWindowConfigWindowConfig & {
      /**
       * Apply a buffered sliding window over the stream of events and flush it based on supplied criteria
       */
      type: 'window';
      [k: string]: unknown | undefined;
    });
/**
 * Some of the functions may only function on incremental and some only on absolute metrics.
 */
export type FunctionToUseForAggregation =
  /**
   * Default mode. Sums incremental metrics and uses the latest value for absolute metrics.
   */
  (
    | 'Auto'
    /**
     * Sums incremental metrics, ignores absolute
     */
    | 'Sum'
    /**
     * Returns the latest value for absolute metrics, ignores incremental
     */
    | 'Latest'
    /**
     * Counts metrics for incremental and absolute metrics
     */
    | 'Count'
    /**
     * Returns difference between latest value for absolute, ignores incremental
     */
    | 'Diff'
    /**
     * Max value of absolute metric, ignores incremental
     */
    | 'Max'
    /**
     * Min value of absolute metric, ignores incremental
     */
    | 'Min'
    /**
     * Mean value of absolute metric, ignores incremental
     */
    | 'Mean'
    /**
     * Stdev value of absolute metric, ignores incremental
     */
    | 'Stdev'
  ) &
    string;
/**
 * When no field matching configuration is specified, events are matched using the `timestamp`,
 * `host`, and `message` fields from an event. The specific field names used are those set in
 * the global [`log schema`][global_log_schema] configuration.
 *
 * [global_log_schema]: https://vector.dev/docs/reference/configuration/global-options/#log_schema
 */
export type OptionsToControlWhatFieldsToMatchAgainst = null | OptionsToControlWhatFieldsToMatchAgainst1;
/**
 * When no field matching configuration is specified, events are matched using the `timestamp`,
 * `host`, and `message` fields from an event. The specific field names used are those set in
 * the global [`log schema`][global_log_schema] configuration.
 *
 * [global_log_schema]: https://vector.dev/docs/reference/configuration/global-options/#log_schema
 */
export type OptionsToControlWhatFieldsToMatchAgainst1 =
  /**
   * Matches events using only the specified fields.
   */
  | {
      /**
       * A wrapper around `OwnedTargetPath` that allows it to be used in Vector config
       * with prefix default to `PathPrefix::Event`
       */
      match: VectorLookupLookupV2ConfigTargetPath[];
      [k: string]: unknown | undefined;
    }
  /**
   * Matches events using all fields except for the ignored ones.
   */
  | {
      /**
       * A wrapper around `OwnedTargetPath` that allows it to be used in Vector config
       * with prefix default to `PathPrefix::Event`
       */
      ignore: VectorLookupLookupV2ConfigTargetPath[];
      [k: string]: unknown | undefined;
    };
/**
 * Both keys and values can be templated, allowing you to attach dynamic tags to events.
 */
export type TagsToApplyToTheMetric = {
  [k: string]: SpecificationOfTheValueOfACreatedTag | undefined;
} | null;
/**
 * This may be a single value, a `null` for a bare tag, or an array of either.
 */
export type SpecificationOfTheValueOfACreatedTag =
  CoreOptionOptionVectorTemplateTemplate | CoreOptionOptionVectorTemplateTemplate[];
/**
 * Configuration for the `lua` transform.
 */
export type VectorTransformsLuaLuaConfig =
  | ({
      version?: TransformAPIVersion;
      [k: string]: unknown | undefined;
    } & /**
     * Configuration for version one of the `lua` transform.
     */
    {
      /**
       * A list of directories to search when loading a Lua file via the `require` function.
       *
       * If not specified, the modules are looked up in the configuration directories.
       *
       * @default []
       */
      search_dirs?: string[];
      /**
       * The Lua program to execute for each event.
       */
      source: string;
      [k: string]: unknown | undefined;
    })
  | ({
      version: TransformAPIVersion1;
      [k: string]: unknown | undefined;
    } & /**
     * Configuration for the version two of the `lua` transform.
     */
    {
      hooks: LifecycleHooks;
      /**
       * When set to `full`, all metric tags are exposed as arrays of either string or null
       * values.
       *
       * @default "single"
       */
      metric_tag_values?: CodecsMetricTagValues;
      /**
       * @default []
       */
      search_dirs?: AListOfDirectoriesToSearchWhenLoadingALuaFileViaTheRequireFunction;
      /**
       * The Lua program to initialize the transform with.
       *
       * The program can be used to import external dependencies, as well as define the functions
       * used for the various lifecycle hooks. However, it's not strictly required, as the lifecycle
       * hooks can be configured directly with inline Lua source for each respective hook.
       */
      source?: string | null;
      /**
       * A list of timers which should be configured and executed periodically.
       *
       * Items: A Lua timer.
       *
       * @default []
       */
      timers?: {
        /**
         * The handler function which is called when the timer ticks.
         *
         * It can produce new events using the `emit` function.
         *
         * This can either be inline Lua that defines a closure to use, or the name of the Lua function
         * to call. In both cases, the closure/function takes a single parameter, `emit`, which is a
         * reference to a function for emitting events.
         */
        handler: string;
        /**
         * The interval to execute the handler, in seconds.
         */
        interval_seconds: SerdeWithDurationSeconds;
      }[];
      [k: string]: unknown | undefined;
    });
/**
 * Specifying this version ensures that backward compatibility is not broken.
 */
export type TransformAPIVersion = null | LuaTransformAPIVersion1;
/**
 * This version is deprecated and will be removed in a future version.
 */
export type LuaTransformAPIVersion1 = '1';
/**
 * Specifying this version ensures that backward compatibility is not broken.
 */
export type TransformAPIVersion1 =
  /**
   * Lua transform API version 2.
   */
  '2';
/**
 * If not specified, the modules are looked up in the configuration directories.
 */
export type AListOfDirectoriesToSearchWhenLoadingALuaFileViaTheRequireFunction = StdlibPathBuf[];
/**
 * Many methods exist for matching events, such as using a VRL expression, a Datadog Search query string,
 * or hard-coded matchers like "must be a metric" or "fields A, B, and C must match these constraints".
 *
 * As VRL is the most common way to apply conditions to events, this type provides a shortcut to define VRL expressions
 * directly in the configuration by passing the VRL expression as a string:
 *
 * ```toml
 * condition = '.message == "hooray"'
 * ```
 *
 * When other condition types are required, they can be specified with an enum-style notation:
 *
 * ```toml
 * condition.type = 'datadog_search'
 * condition.source = 'NOT "foo"'
 * ```
 */
export type CoreOptionOptionVectorConditionsAnyCondition =
  null | CoreOptionOptionVectorConditionsAnyConditionAnEventMatchingCondition;
/**
 * Many methods exist for matching events, such as using a VRL expression, a Datadog Search query string,
 * or hard-coded matchers like "must be a metric" or "fields A, B, and C must match these constraints".
 *
 * As VRL is the most common way to apply conditions to events, this type provides a shortcut to define VRL expressions
 * directly in the configuration by passing the VRL expression as a string:
 *
 * ```toml
 * condition = '.message == "hooray"'
 * ```
 *
 * When other condition types are required, they can be specified with an enum-style notation:
 *
 * ```toml
 * condition.type = 'datadog_search'
 * condition.source = 'NOT "foo"'
 * ```
 */
export type CoreOptionOptionVectorConditionsAnyConditionAnEventMatchingCondition =
  string | VectorConditionsConditionConfig;
/**
 * Works as a way to coalesce by not retaining `null`.
 */
export type DiscardAllButTheLastValueFound = 'retain';
/**
 * If a relative path is provided, its root is the current working directory.
 *
 * Required if `source` or `file` are missing.
 *
 * [vrl]: https://vector.dev/docs/reference/vrl
 */
export type FilePathsToTheVectorRemapLanguageVrlVRLProgramsToExecuteForEachEvent = StdlibPathBuf[] | null;
/**
 * Configuration for the `tag_cardinality_limit` transform.
 */
export type VectorTransformsTagCardinalityLimitConfigConfig = {
  /**
   * Tag cardinality limits configuration per metric name.
   *
   * @default {}
   */
  per_metric_limits?: {
    /**
     * Tag cardinality limit configuration per metric name.
     */
    [k: string]:
      | ({
          /**
           * Namespace of the metric this configuration refers to.
           *
           * @default null
           */
          namespace?: string | null;
          [k: string]: unknown | undefined;
        } & VectorTransformsTagCardinalityLimitConfigInner)
      | undefined;
  };
  [k: string]: unknown | undefined;
} & VectorTransformsTagCardinalityLimitConfigInner;
/**
 * Configuration for the `tag_cardinality_limit` transform for a specific group of metrics.
 */
export type VectorTransformsTagCardinalityLimitConfigInner = {
  /**
   * Configuration of internal metrics for the TagCardinalityLimit transform.
   *
   * @default {"include_extended_tags":false}
   */
  internal_metrics?: VectorTransformsTagCardinalityLimitConfigInternalMetricsConfig;
  /**
   * Possible actions to take when an event arrives that would exceed the cardinality limit for one
   * or more of its tags.
   *
   * @default "drop_tag"
   */
  limit_exceeded_action?: VectorTransformsTagCardinalityLimitConfigLimitExceededAction;
  /**
   * How many distinct values to accept for any given key.
   *
   * @default 500
   */
  value_limit?: number;
  [k: string]: unknown | undefined;
} & VectorTransformsTagCardinalityLimitConfigMode;
/**
 * Possible actions to take when an event arrives that would exceed the cardinality limit for one
 * or more of its tags.
 */
export type VectorTransformsTagCardinalityLimitConfigLimitExceededAction =
  /**
   * Drop the tag(s) that would exceed the configured limit.
   */
  | 'drop_tag'
  /**
   * Drop the entire event itself.
   */
  | 'drop_event';
/**
 * Controls the approach taken for tracking tag cardinality.
 */
export type VectorTransformsTagCardinalityLimitConfigMode =
  TracksCardinalityExactly | TracksCardinalityProbabilistically;
/**
 * This mode has lower memory requirements than `exact`, but may occasionally allow metric
 * events to pass through the transform even when they contain new tags that exceed the
 * configured limit. The rate at which this happens can be controlled by changing the value of
 * `cache_size_per_key`.
 */
export type TracksCardinalityProbabilistically = VectorTransformsTagCardinalityLimitConfigBloomFilterConfig & {
  /**
   * Tracks cardinality probabilistically.
   *
   * This mode has lower memory requirements than `exact`, but may occasionally allow metric
   * events to pass through the transform even when they contain new tags that exceed the
   * configured limit. The rate at which this happens can be controlled by changing the value of
   * `cache_size_per_key`.
   */
  mode: 'probabilistic';
  [k: string]: unknown | undefined;
};
/**
 * Deprecated: use `expire_metrics_secs` instead
 * @deprecated
 */
export type TheAmountOfTimeInSecondsThatInternalMetricsWillPersistAfterHavingNotBeenUpdatedBeforeTheyExpireAndAreRemoved =
  | null
  /**
   * An duration of time.
   */
  | {
      nsecs: number;
      secs: number;
    };
/**
 * Configuration for metric labels matcher.
 */
export type VectorCoreConfigMetricsExpirationMetricLabelMatcher =
  /**
   * Looks for an exact match of one label key value pair.
   */
  | {
      /**
       * Metric key to look for.
       */
      key: string;
      /**
       * Looks for an exact match of one label key value pair.
       */
      type: 'exact';
      /**
       * The exact metric label value.
       */
      value: string;
      [k: string]: unknown | undefined;
    }
  /**
   * Compares label value with given key to the provided pattern.
   */
  | {
      /**
       * Metric key to look for.
       */
      key: string;
      /**
       * Compares label value with given key to the provided pattern.
       */
      type: 'regex';
      /**
       * Pattern to compare metric label value to.
       */
      value_pattern: string;
      [k: string]: unknown | undefined;
    };
/**
 * Setting this to "relaxed" allows configurations with wildcards that do not match any inputs
 * to be accepted without causing an error.
 */
export type SetWildcardMatchingModeForInputs =
  | null
  /**
   * Strict matching (must match at least one existing input)
   */
  | ((
      | 'strict'
      /**
       * Relaxed matching (must match 0 or more inputs)
       */
      | 'relaxed'
    ) &
      string);

/**
 * Configure output for component when generated with graph command
 */
export interface ExtraGraphConfiguration {
  node_attributes?: NodeAttributesToAddToThisComponentSNodeInResultingGraph;
}
/**
 * They are added to the node as provided
 */
export interface NodeAttributesToAddToThisComponentSNodeInResultingGraph {
  [k: string]: string | undefined;
}
/**
 * Configuration for the `file` enrichment table.
 */
export interface VectorEnrichmentTablesFileFileConfig {
  /**
   * File-specific settings.
   */
  file: {
    /**
     * File encoding configuration.
     */
    encoding: DecodesTheFileAsACSVCsvCommaSeparatedValuesFile;
    /**
     * Currently, only [CSV][csv] files are supported.
     *
     * [csv]: https://en.wikipedia.org/wiki/Comma-separated_values
     */
    path: StdlibPathBuf;
  };
  /**
   * @default {}
   */
  schema?: KeyValuePairsRepresentingMappedLogFieldNamesAndTypes;
  [k: string]: unknown | undefined;
}
/**
 * [csv]: https://wikipedia.org/wiki/Comma-separated_values
 */
export interface DecodesTheFileAsACSVCsvCommaSeparatedValuesFile {
  /**
   * The delimiter used to separate fields in each row of the CSV file.
   *
   * @default ","
   */
  delimiter?: string;
  /**
   * Whether or not the file contains column headers.
   *
   * When set to `true`, the first row of the CSV file will be read as the header row, and
   * the values will be used for the names of each column. This is the default behavior.
   *
   * When set to `false`, columns are referred to by their numerical index.
   *
   * @default true
   */
  include_headers?: boolean;
  /**
   * Decodes the file as a [CSV][csv] (comma-separated values) file.
   *
   * [csv]: https://wikipedia.org/wiki/Comma-separated_values
   */
  type: 'csv';
  [k: string]: unknown | undefined;
}
/**
 * This is used to coerce log fields from strings into their proper types. The available types are listed in the `Types` list below.
 *
 * Timestamp coercions need to be prefaced with `timestamp|`, for example `"timestamp|%F"`. Timestamp specifiers can use either of the following:
 *
 * 1. One of the built-in-formats listed in the `Timestamp Formats` table below.
 * 2. The [time format specifiers][chrono_fmt] from Rust’s `chrono` library.
 *
 * Types
 *
 * - **`bool`**
 * - **`string`**
 * - **`float`**
 * - **`integer`**
 * - **`date`**
 * - **`timestamp`** (see the table below for formats)
 *
 * Timestamp Formats
 *
 * | Format               | Description                                                                      | Example                          |
 * |----------------------|----------------------------------------------------------------------------------|----------------------------------|
 * | `%F %T`              | `YYYY-MM-DD HH:MM:SS`                                                            | `2020-12-01 02:37:54`            |
 * | `%v %T`              | `DD-Mmm-YYYY HH:MM:SS`                                                           | `01-Dec-2020 02:37:54`           |
 * | `%FT%T`              | [ISO 8601][iso8601]/[RFC 3339][rfc3339], without time zone                       | `2020-12-01T02:37:54`            |
 * | `%FT%TZ`             | [ISO 8601][iso8601]/[RFC 3339][rfc3339], UTC                                     | `2020-12-01T09:37:54Z`           |
 * | `%+`                 | [ISO 8601][iso8601]/[RFC 3339][rfc3339], UTC, with time zone                     | `2020-12-01T02:37:54-07:00`      |
 * | `%a, %d %b %Y %T`    | [RFC 822][rfc822]/[RFC 2822][rfc2822], without time zone                         | `Tue, 01 Dec 2020 02:37:54`      |
 * | `%a %b %e %T %Y`     | [ctime][ctime] format                                                            | `Tue Dec 1 02:37:54 2020`        |
 * | `%s`                 | [UNIX timestamp][unix_ts]                                                        | `1606790274`                     |
 * | `%a %d %b %T %Y`     | [date][date] command, without time zone                                          | `Tue 01 Dec 02:37:54 2020`       |
 * | `%a %d %b %T %Z %Y`  | [date][date] command, with time zone                                             | `Tue 01 Dec 02:37:54 PST 2020`   |
 * | `%a %d %b %T %z %Y`  | [date][date] command, with numeric time zone                                     | `Tue 01 Dec 02:37:54 -0700 2020` |
 * | `%a %d %b %T %#z %Y` | [date][date] command, with numeric time zone (minutes can be missing or present) | `Tue 01 Dec 02:37:54 -07 2020`   |
 *
 * [date]: https://man7.org/linux/man-pages/man1/date.1.html
 * [ctime]: https://www.cplusplus.com/reference/ctime
 * [unix_ts]: https://en.wikipedia.org/wiki/Unix_time
 * [rfc822]: https://tools.ietf.org/html/rfc822#section-5
 * [rfc2822]: https://tools.ietf.org/html/rfc2822#section-3.3
 * [iso8601]: https://en.wikipedia.org/wiki/ISO_8601
 * [rfc3339]: https://tools.ietf.org/html/rfc3339
 * [chrono_fmt]: https://docs.rs/chrono/latest/chrono/format/strftime/index.html#specifiers
 */
export interface KeyValuePairsRepresentingMappedLogFieldNamesAndTypes {
  [k: string]: string | undefined;
}
/**
 * Configuration for the `memory` enrichment table.
 */
export interface VectorEnrichmentTablesMemoryConfigMemoryConfig {
  /**
   * The interval used for making writes visible in the table.
   * Longer intervals might get better performance,
   * but there is a longer delay before the data is visible in the table.
   * Since every TTL scan makes its changes visible, only use this value
   * if it is shorter than the `scan_interval`.
   *
   * By default, all writes are made visible immediately.
   */
  flush_interval?: number | null;
  /**
   * Configuration of internal metrics
   *
   * @default {"include_key_tag":false}
   */
  internal_metrics?: {
    /**
     * Determines whether to include the key tag on internal metrics.
     *
     * This is useful for distinguishing between different keys while monitoring. However, the tag's
     * cardinality is unbounded.
     *
     * @default false
     */
    include_key_tag?: boolean;
  };
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * Maximum size of the table in bytes. All insertions that make
   * this table bigger than the maximum size are rejected.
   *
   * By default, there is no size limit.
   */
  max_byte_size?: number | null;
  /**
   * The scan interval used to look for expired records. This is provided
   * as an optimization to ensure that TTL is updated, but without doing
   * too many cache scans.
   *
   * @default 30
   */
  scan_interval?: number;
  /**
   * Configuration for source functionality.
   */
  source_config?:
    | null
    /**
     * Configuration for memory enrichment table source functionality.
     */
    | {
        /**
         * Batch size for data exporting. Used to prevent exporting entire table at
         * once and blocking the system.
         *
         * By default, batches are not used and entire table is exported.
         */
        export_batch_size?: number | null;
        /**
         * Set to true to export expired items via the `expired` output port.
         * Expired items ignore other settings and are exported as they are flushed from the table.
         *
         * @default false
         */
        export_expired_items?: boolean;
        /**
         * Interval for exporting all data from the table when used as a source.
         */
        export_interval?: number | null;
        /**
         * If set to true, all data will be removed from cache after exporting.
         * Only valid if used as a source and export_interval > 0
         *
         * By default, export will not remove data from cache
         *
         * @default false
         */
        remove_after_export?: boolean;
        /**
         * Key to use for this component when used as a source. This must be different from the
         * component key.
         */
        source_key: string;
      };
  /**
   * TTL (time-to-live in seconds) is used to limit the lifetime of data stored in the cache.
   * When TTL expires, data behind a specific key in the cache is removed.
   * TTL is reset when the key is replaced.
   *
   * @default 600
   */
  ttl?: number;
  /**
   * Field in the incoming value used as the TTL override.
   *
   * @default ""
   */
  ttl_field?: VectorLookupLookupV2OptionalPathOptionalValuePath;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `geoip` enrichment table.
 */
export interface VectorEnrichmentTablesGeoipGeoipConfig {
  /**
   * The locale to use when querying the database.
   *
   * MaxMind includes localized versions of some of the fields within their database, such as
   * country name. This setting can control which of those localized versions are returned by the
   * transform.
   *
   * More information on which portions of the geolocation data are localized, and what languages
   * are available, can be found [here][locale_docs].
   *
   * [locale_docs]: https://support.maxmind.com/hc/en-us/articles/4414877149467-IP-Geolocation-Data#h_01FRRGRYTGZB29ERDBZCX3MR8Q
   *
   * @default "en"
   */
  locale?: string;
  /**
   * Other databases, such as the country database, are not supported.
   * `mmdb` enrichment table can be used for other databases.
   *
   * [geoip2]: https://dev.maxmind.com/geoip/geoip2/downloadable
   * [geolite2]: https://dev.maxmind.com/geoip/geoip2/geolite2/#Download_Access
   */
  path: StdlibPathBuf;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `mmdb` enrichment table.
 */
export interface VectorEnrichmentTablesMmdbMmdbConfig {
  /**
   * [maxmind]: https://maxmind.com
   */
  path: StdlibPathBuf;
  [k: string]: unknown | undefined;
}
/**
 * Configure to proxy traffic through an HTTP(S) proxy when making external requests.
 *
 * Similar to common proxy configuration convention, you can set different proxies
 * to use based on the type of traffic being proxied. You can also set specific hosts that
 * should not be proxied.
 */
export interface ProxyConfiguration {
  /**
   * Enables proxying support.
   *
   * @default true
   */
  enabled?: boolean;
  /**
   * Proxy endpoint to use when proxying HTTP traffic.
   *
   * Must be a valid URI string.
   *
   * @default null
   */
  http?: string | null;
  /**
   * Proxy endpoint to use when proxying HTTPS traffic.
   *
   * Must be a valid URI string.
   *
   * @default null
   */
  https?: string | null;
  /**
   * A list of hosts to avoid proxying.
   *
   * Multiple patterns are allowed:
   *
   * | Pattern             | Example match                                                               |
   * | ------------------- | --------------------------------------------------------------------------- |
   * | Domain names        | `example.com` matches requests to `example.com`                     |
   * | Wildcard domains    | `.example.com` matches requests to `example.com` and its subdomains |
   * | IP addresses        | `127.0.0.1` matches requests to `127.0.0.1`                         |
   * | [CIDR][cidr] blocks | `192.168.0.0/16` matches requests to any IP addresses in this range     |
   * | Splat               | `*` matches all hosts                                                   |
   *
   * [cidr]: https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing
   *
   * @default []
   */
  no_proxy?: string[];
}
/**
 * TLS configuration.
 */
export interface VectorCoreTlsSettingsTlsConfig {
  /**
   * Sets the list of supported ALPN protocols.
   *
   * Declare the supported ALPN protocols, which are used during negotiation with a peer. They are prioritized in the order
   * that they are defined.
   */
  alpn_protocols?: string[] | null;
  /**
   * The certificate must be in the DER or PEM (X.509) format. Additionally, the certificate can be provided as an inline string in PEM format.
   */
  ca_file?: CoreOptionOptionStdPathPathBuf;
  /**
   * The certificate must be in DER, PEM (X.509), or PKCS#12 format. Additionally, the certificate can be provided as
   * an inline string in PEM format.
   *
   * If this is set _and_ is not a PKCS#12 archive, `key_file` must also be set.
   */
  crt_file?: CoreOptionOptionStdPathPathBuf;
  /**
   * The key must be in DER or PEM (PKCS#8) format. Additionally, the key can be provided as an inline string in PEM format.
   */
  key_file?: CoreOptionOptionStdPathPathBuf;
  /**
   * Passphrase used to unlock the encrypted key file.
   *
   * This has no effect unless `key_file` is set.
   */
  key_pass?: string | null;
  /**
   * Server name to use when using Server Name Indication (SNI).
   *
   * Only relevant for outgoing connections.
   */
  server_name?: string | null;
  /**
   * Enables certificate verification. For components that create a server, this requires that the
   * client connections have a valid client certificate. For components that initiate requests,
   * this validates that the upstream has a valid certificate.
   *
   * If enabled, certificates must not be expired and must be issued by a trusted
   * issuer. This verification operates in a hierarchical manner, checking that the leaf certificate (the
   * certificate presented by the client/server) is not only valid, but that the issuer of that certificate is also valid, and
   * so on, until the verification process reaches a root certificate.
   *
   * Do NOT set this to `false` unless you understand the risks of not verifying the validity of certificates.
   */
  verify_certificate?: boolean | null;
  /**
   * Enables hostname verification.
   *
   * If enabled, the hostname used to connect to the remote host must be present in the TLS certificate presented by
   * the remote host, either as the Common Name or as an entry in the Subject Alternative Name extension.
   *
   * Only relevant for outgoing connections.
   *
   * Do NOT set this to `false` unless you understand the risks of not verifying the remote hostname.
   */
  verify_hostname?: boolean | null;
}
/**
 * **Note:** The `enabled` and `validation` options are experimental and should only be enabled if you
 * understand the limitations. While the infrastructure exists for schema tracking and validation, the
 * full vision of automatic semantic field mapping and comprehensive schema enforcement was never fully
 * realized.
 *
 * If you encounter issues with these features, please [report them here](https://github.com/vectordotdev/vector/issues/new?template=bug.yml).
 */
export interface SchemaOptions {
  /**
   * When enabled, Vector tracks the schema (field types and structure) of events as they flow
   * from sources through transforms to sinks. This allows Vector to understand what data each
   * component receives and produces.
   *
   * @default false
   */
  enabled?: boolean;
  /**
   * Controls how metadata is stored in log events.
   *
   * When set to `false` (legacy mode), metadata fields like `host`, `timestamp`, and `source_type`
   * are stored as top-level fields alongside your log data.
   *
   * When set to `true` (Vector namespace mode), metadata is stored in a separate metadata namespace,
   * keeping it distinct from your actual log data.
   *
   * See the [Log Namespacing guide](/guides/level-up/log_namespace/) for detailed information
   * about when to use Vector namespace mode and how to migrate from legacy mode.
   */
  log_namespace?: boolean | null;
  /**
   * When enabled, Vector validates that events flowing into each sink match the schema
   * requirements of that sink. If a sink requires certain fields or types that are missing
   * from the incoming events, Vector will report an error during configuration validation.
   *
   * This helps catch pipeline configuration errors early, before runtime.
   *
   * @default false
   */
  validation?: boolean;
}
/**
 * Configuration for the `file` secrets backend.
 */
export interface VectorSecretsFileFileBackend {
  /**
   * File path to read secrets from.
   */
  path: StdlibPathBuf;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `directory` secrets backend.
 */
export interface VectorSecretsDirectoryDirectoryBackend {
  /**
   * Directory path to read secrets from.
   */
  path: StdlibPathBuf;
  /**
   * Remove trailing whitespace from file contents.
   *
   * @default false
   */
  remove_trailing_whitespace?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `exec` secrets backend.
 */
export interface VectorSecretsExecExecBackend {
  /**
   * Command arguments to execute.
   *
   * The path to the script or binary must be the first argument.
   */
  command: string[];
  /**
   * Settings for the protocol between Vector and the secrets executable.
   *
   * @default {"version":"v1"}
   */
  protocol?: VectorSecretsExecExecVersion;
  /**
   * The timeout, in seconds, to wait for the command to complete.
   *
   * @default 5
   */
  timeout?: number;
  [k: string]: unknown | undefined;
}
/**
 * Additionally, the specific credential profile to use can be set.
 * The file format must match the credentials file format outlined in
 * <https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html>.
 */
export interface AuthenticateUsingCredentialsStoredInAFile {
  /**
   * Path to the credentials file.
   */
  credentials_file: string;
  /**
   * The credentials profile to use.
   *
   * Used to select AWS credentials from a provided credentials file.
   *
   * @default "default"
   */
  profile?: string;
  /**
   * The [AWS region][aws_region] to send STS requests to.
   *
   * If not set, this defaults to the configured region
   * for the service itself.
   *
   * [aws_region]: https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints
   */
  region?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * IMDS Client Configuration for authenticating with AWS.
 */
export interface VectorAwsAuthImdsAuthentication {
  /**
   * Connect timeout for IMDS.
   *
   * @default 1
   */
  connect_timeout_seconds?: SerdeWithDurationSeconds;
  /**
   * Number of IMDS retries for fetching tokens and metadata.
   *
   * @default 4
   */
  max_attempts?: number;
  /**
   * Read timeout for IMDS.
   *
   * @default 1
   */
  read_timeout_seconds?: SerdeWithDurationSeconds;
}
/**
 * Configuration of the region/endpoint to use when interacting with an AWS service.
 */
export interface VectorAwsRegionRegionOrEndpoint {
  /**
   * Custom endpoint for use with AWS-compatible services.
   */
  endpoint?: string | null;
  /**
   * The [AWS region][aws_region] of the target service.
   *
   * [aws_region]: https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints
   */
  region?: string | null;
}
/**
 * Configuration for the `test` secrets backend.
 */
export interface VectorSecretsTestTestBackend {
  /**
   * Fixed value to replace all secrets with.
   */
  replacement: string;
  [k: string]: unknown | undefined;
}
/**
 * If `type = "disk"` then must be at least ~256 megabytes (268435488 bytes).
 */
export interface TheMaximumAllowedAmountOfAllocatedMemoryTheBufferCanHold {
  max_size: number;
  [k: string]: unknown | undefined;
}
/**
 * This is less performant, but more durable. Data that has been synchronized to disk will not
 * be lost if Vector is restarted forcefully or crashes.
 *
 * Data is synchronized to disk every 500ms.
 */
export interface EventsAreBufferedOnDisk {
  /**
   * The maximum size of the buffer on disk.
   *
   * Must be at least ~256 megabytes (268435488 bytes).
   */
  max_size: number;
  /**
   * Events are buffered on disk.
   *
   * This is less performant, but more durable. Data that has been synchronized to disk will not
   * be lost if Vector is restarted forcefully or crashes.
   *
   * Data is synchronized to disk every 500ms.
   */
  type: 'disk';
  /**
   * Event handling behavior when a buffer is full.
   *
   * @default "block"
   */
  when_full?: VectorBuffersWhenFull;
  [k: string]: unknown | undefined;
}
/**
 * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
 *
 * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
 */
export interface ControlsHowAcknowledgementsAreHandledForThisSink {
  /**
   * Controls whether or not end-to-end acknowledgements are enabled.
   *
   * When enabled for a sink, any source that supports end-to-end
   * acknowledgements that is connected to that sink waits for events
   * to be acknowledged by **all connected sinks** before acknowledging them at the source.
   *
   * Enabling or disabling acknowledgements at the sink level takes precedence over any global
   * [`acknowledgements`][global_acks] configuration.
   *
   * [global_acks]: https://vector.dev/docs/reference/configuration/global-options/#acknowledgements
   */
  enabled?: boolean | null;
}
/**
 * [apache_avro]: https://avro.apache.org/
 */
export interface EncodesAnEventAsAnApacheAvroApacheAvroMessage {
  /**
   * Apache Avro-specific encoder options.
   */
  avro: CodecsEncodingFormatAvroAvroSerializerOptions;
  /**
   * Encodes an event as an [Apache Avro][apache_avro] message.
   *
   * [apache_avro]: https://avro.apache.org/
   */
  codec: 'avro';
  [k: string]: unknown | undefined;
}
/**
 * Apache Avro serializer options.
 */
export interface CodecsEncodingFormatAvroAvroSerializerOptions {
  /**
   * The Avro schema.
   */
  schema: string;
}
/**
 * Config used to build a `CefSerializer`.
 */
export interface CodecsEncodingFormatCefCefSerializerConfig {
  /**
   * The CEF Serializer Options.
   */
  cef: CodecsEncodingFormatCefCefSerializerOptions;
  [k: string]: unknown | undefined;
}
/**
 * Config used to build a `CefSerializer`.
 */
export interface CodecsEncodingFormatCefCefSerializerOptions {
  /**
   * Unique identifier for each event type. Identifies the type of event reported.
   * The value length must be less than or equal to 1023.
   */
  device_event_class_id: string;
  /**
   * Identifies the product of a vendor.
   * The part of a unique device identifier. No two products can use the same combination of device vendor and device product.
   * The value length must be less than or equal to 63.
   */
  device_product: string;
  /**
   * Identifies the vendor of the product.
   * The part of a unique device identifier. No two products can use the same combination of device vendor and device product.
   * The value length must be less than or equal to 63.
   */
  device_vendor: string;
  /**
   * Identifies the version of the problem. The combination of the device product, vendor, and this value make up the unique id of the device that sends messages.
   * The value length must be less than or equal to 31.
   */
  device_version: string;
  /**
   * The collection of key-value pairs. Keys are the keys of the extensions, and values are paths that point to the extension values of a log event.
   * The event can have any number of key-value pairs in any order.
   */
  extensions?: {
    [k: string]: VectorLookupLookupV2ConfigTargetPath | undefined;
  };
  /**
   * This is a path that points to the human-readable description of a log event.
   * The value length must be less than or equal to 512.
   * Equals "cef.name" by default.
   */
  name: VectorLookupLookupV2ConfigTargetPath;
  /**
   * It must point to a number from 0 to 10.
   * 0 = lowest_importance, 10 = highest_importance.
   * Set to "cef.severity" by default.
   */
  severity: VectorLookupLookupV2ConfigTargetPath;
  /**
   * CEF Version. Can be either 0 or 1.
   * Set to "0" by default.
   */
  version: CodecsEncodingFormatCefVersion;
}
/**
 * Config used to build a `CsvSerializer`.
 */
export interface CodecsEncodingFormatCsvCsvSerializerConfig {
  /**
   * The CSV Serializer Options.
   */
  csv: CodecsEncodingFormatCsvCsvSerializerOptions;
  [k: string]: unknown | undefined;
}
/**
 * Config used to build a `CsvSerializer`.
 */
export interface CodecsEncodingFormatCsvCsvSerializerOptions {
  /**
   * Sets the capacity (in bytes) of the internal buffer used in the CSV writer.
   * This defaults to 8192 bytes (8KB).
   *
   * @default 8192
   */
  capacity?: number;
  /**
   * The field delimiter to use when writing CSV.
   *
   * @default 44
   */
  delimiter?: number;
  /**
   * Enables double quote escapes.
   *
   * This is enabled by default, but you can disable it. When disabled, quotes in
   * field data are escaped instead of doubled.
   *
   * @default true
   */
  double_quote?: boolean;
  /**
   * The escape character to use when writing CSV.
   *
   * In some variants of CSV, quotes are escaped using a special escape character
   * like \ (instead of escaping quotes by doubling them).
   *
   * To use this, `double_quotes` needs to be disabled as well; otherwise, this setting is ignored.
   *
   * @default 34
   */
  escape?: number;
  fields: ConfiguresTheFieldsThatAreEncodedAsWellAsTheOrderInWhichTheyAppearInTheOutput;
  /**
   * The quote character to use when writing CSV.
   *
   * @default 34
   */
  quote?: number;
  /**
   * The quoting style to use when writing CSV data.
   *
   * @default "necessary"
   */
  quote_style?: CodecsEncodingFormatCsvQuoteStyle;
}
/**
 * Config used to build a `GelfSerializer`.
 */
export interface CodecsEncodingFormatGelfGelfSerializerConfig {
  /**
   * The GELF Serializer Options.
   *
   * @default {"max_chunk_size":8192}
   */
  gelf?: CodecsEncodingFormatGelfGelfSerializerOptions;
  [k: string]: unknown | undefined;
}
/**
 * Config used to build a `GelfSerializer`.
 */
export interface CodecsEncodingFormatGelfGelfSerializerOptions {
  /**
   * Maximum size for each GELF chunked datagram (including 12-byte header).
   * Chunking starts when datagrams exceed this size.
   * For Graylog target, keep at or below 8192 bytes; for Vector target (`gelf` decoding with `chunked_gelf` framing), up to 65,500 bytes is recommended.
   *
   * @default 8192
   */
  max_chunk_size?: number;
}
/**
 * Config used to build a `JsonSerializer`.
 */
export interface CodecsEncodingFormatJsonJsonSerializerConfig {
  /**
   * Options for the JsonSerializer.
   *
   * @default {"pretty":false}
   */
  json?: CodecsEncodingFormatJsonJsonSerializerOptions;
  /**
   * When set to `single`, only the last non-bare value of tags are displayed with the
   * metric. When set to `full`, all metric tags are exposed as separate assignments.
   *
   * @default "single"
   */
  metric_tag_values?: CodecsMetricTagValues;
  [k: string]: unknown | undefined;
}
/**
 * Options for the JsonSerializer.
 */
export interface CodecsEncodingFormatJsonJsonSerializerOptions {
  /**
   * Whether to use pretty JSON formatting.
   *
   * @default false
   */
  pretty?: boolean;
}
/**
 * [logfmt]: https://brandur.org/logfmt
 */
export interface EncodesAnEventAsALogfmtLogfmtMessage {
  /**
   * Encodes an event as a [logfmt][logfmt] message.
   *
   * [logfmt]: https://brandur.org/logfmt
   */
  codec: 'logfmt';
  [k: string]: unknown | undefined;
}
/**
 * This codec is **[experimental][experimental]**.
 *
 * [vector_native_protobuf]: https://github.com/vectordotdev/vector/blob/master/lib/vector-core/proto/event.proto
 * [experimental]: https://vector.dev/highlights/2022-03-31-native-event-codecs
 */
export interface EncodesAnEventInTheNativeProtocolBuffersFormatVectorNativeProtobuf {
  /**
   * Encodes an event in the [native Protocol Buffers format][vector_native_protobuf].
   *
   * This codec is **[experimental][experimental]**.
   *
   * [vector_native_protobuf]: https://github.com/vectordotdev/vector/blob/master/lib/vector-core/proto/event.proto
   * [experimental]: https://vector.dev/highlights/2022-03-31-native-event-codecs
   */
  codec: 'native';
  [k: string]: unknown | undefined;
}
/**
 * This codec is **[experimental][experimental]**.
 *
 * [vector_native_json]: https://github.com/vectordotdev/vector/blob/master/lib/codecs/tests/data/native_encoding/schema.cue
 * [experimental]: https://vector.dev/highlights/2022-03-31-native-event-codecs
 */
export interface EncodesAnEventInTheNativeJSONFormatVectorNativeJson {
  /**
   * Encodes an event in the [native JSON format][vector_native_json].
   *
   * This codec is **[experimental][experimental]**.
   *
   * [vector_native_json]: https://github.com/vectordotdev/vector/blob/master/lib/codecs/tests/data/native_encoding/schema.cue
   * [experimental]: https://vector.dev/highlights/2022-03-31-native-event-codecs
   */
  codec: 'native_json';
  [k: string]: unknown | undefined;
}
/**
 * This codec uses protobuf encoding, which is the recommended format for OTLP.
 * The output is suitable for sending to OTLP-compatible endpoints with
 * `content-type: application/x-protobuf`.
 *
 * [otlp]: https://opentelemetry.io/docs/specs/otlp/
 */
export interface EncodesAnEventInTheOTLPOpenTelemetryProtocolOtlpFormat {
  /**
   * Encodes an event in the [OTLP (OpenTelemetry Protocol)][otlp] format.
   *
   * This codec uses protobuf encoding, which is the recommended format for OTLP.
   * The output is suitable for sending to OTLP-compatible endpoints with
   * `content-type: application/x-protobuf`.
   *
   * [otlp]: https://opentelemetry.io/docs/specs/otlp/
   */
  codec: 'otlp';
  [k: string]: unknown | undefined;
}
/**
 * Config used to build a `ProtobufSerializer`.
 */
export interface CodecsEncodingFormatProtobufProtobufSerializerConfig {
  /**
   * Options for the Protobuf serializer.
   */
  protobuf: CodecsEncodingFormatProtobufProtobufSerializerOptions;
  [k: string]: unknown | undefined;
}
/**
 * Protobuf serializer options.
 */
export interface CodecsEncodingFormatProtobufProtobufSerializerOptions {
  /**
   * This file is the output of `protoc -I <include path> -o <desc output path> <proto>`
   *
   * You can read more [here](https://buf.build/docs/reference/images/#how-buf-images-work).
   */
  desc_file: StdlibPathBuf;
  /**
   * The name of the message type to use for serializing.
   */
  message_type: string;
  /**
   * Use JSON field names (camelCase) instead of protobuf field names (snake_case).
   *
   * When enabled, the serializer looks for fields using their JSON names as defined
   * in the `.proto` file (for example `jobDescription` instead of `job_description`).
   *
   * This is useful when working with data that has already been converted from JSON or
   * when interfacing with systems that use JSON naming conventions.
   *
   * @default false
   */
  use_json_names?: boolean;
}
/**
 * This encoding uses the `message` field of a log event.
 *
 * Be careful if you are modifying your log events (for example, by using a `remap`
 * transform) and removing the message field while doing additional parsing on it, as this
 * could lead to the encoding emitting empty strings for the given event.
 */
export interface NoEncoding {
  /**
   * No encoding.
   *
   * This encoding uses the `message` field of a log event.
   *
   * Be careful if you are modifying your log events (for example, by using a `remap`
   * transform) and removing the message field while doing additional parsing on it, as this
   * could lead to the encoding emitting empty strings for the given event.
   */
  codec: 'raw_message';
  [k: string]: unknown | undefined;
}
/**
 * Config used to build a `TextSerializer`.
 */
export interface CodecsEncodingFormatTextTextSerializerConfig {
  /**
   * When set to `single`, only the last non-bare value of tags are displayed with the
   * metric.  When set to `full`, all metric tags are exposed as separate assignments.
   *
   * @default "single"
   */
  metric_tag_values?: CodecsMetricTagValues;
  [k: string]: unknown | undefined;
}
/**
 * Config used to build a `SyslogSerializer`.
 */
export interface CodecsEncodingFormatSyslogSyslogSerializerConfig {
  /**
   * Options for the Syslog serializer.
   *
   * @default {"rfc":"rfc5424","facility":null,"severity":null,"app_name":null,"proc_id":null,"msg_id":null}
   */
  syslog?: CodecsEncodingFormatSyslogSyslogSerializerOptions;
  [k: string]: unknown | undefined;
}
/**
 * Syslog serializer options.
 */
export interface CodecsEncodingFormatSyslogSyslogSerializerOptions {
  /**
   * If not provided, the encoder checks for a semantic "service" field.
   * If that is also missing, it defaults to "vector".
   */
  app_name?: CoreOptionOptionVectorLookupLookupV2ConfigTargetPath;
  /**
   * Path to a field in the event to use for the facility. Defaults to "user".
   */
  facility?: CoreOptionOptionVectorLookupLookupV2ConfigTargetPath;
  /**
   * Path to a field in the event to use for the msg ID.
   */
  msg_id?: CoreOptionOptionVectorLookupLookupV2ConfigTargetPath;
  /**
   * Path to a field in the event to use for the proc ID.
   */
  proc_id?: CoreOptionOptionVectorLookupLookupV2ConfigTargetPath;
  /**
   * RFC to use for formatting.
   */
  rfc?: CodecsEncodingFormatSyslogSyslogRFC;
  /**
   * Path to a field in the event to use for the severity. Defaults to "informational".
   */
  severity?: CoreOptionOptionVectorLookupLookupV2ConfigTargetPath;
}
/**
 * AMQP properties configuration.
 */
export interface ConfigureTheAMQPMessageProperties1 {
  /**
   * Content-Encoding for the AMQP messages.
   */
  content_encoding?: string | null;
  /**
   * Content-Type for the AMQP messages.
   */
  content_type?: string | null;
  /**
   * Expiration for AMQP messages (in milliseconds).
   */
  expiration_ms?: number | null;
  /**
   * Priority for AMQP messages. It can be templated to an integer between 0 and 255 inclusive.
   */
  priority?: CoreOptionOptionVectorTemplateUnsignedIntTemplate;
}
/**
 * AMQP connection options.
 */
export interface VectorAmqpAmqpConfig {
  /**
   * URI for the AMQP server.
   *
   * The URI has the format of
   * `amqp://<user>:<password>@<host>:<port>/<vhost>?timeout=<seconds>`.
   *
   * The default vhost can be specified by using a value of `%2f`.
   *
   * To connect over TLS, a scheme of `amqps` can be specified instead. For example,
   * `amqps://...`. Additional TLS settings, such as client certificate verification, can be
   * configured under the `tls` section.
   */
  connection_string: string;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `appsignal` sink.
 */
export interface VectorSinksAppsignalConfigAppsignalConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: {
    /**
     * The maximum size of a batch that is processed by a sink.
     *
     * This is based on the uncompressed size of the batched events, before they are
     * serialized or compressed.
     *
     * @default 450000
     */
    max_bytes?: number | null;
    /**
     * The maximum size of a batch before it is flushed.
     *
     * @default 100
     */
    max_events?: number | null;
    /**
     * The maximum age of a batch before it is flushed.
     *
     * @default 1
     */
    timeout_secs?: number | null;
  };
  /**
   * All compression algorithms use the default compression level unless otherwise specified.
   *
   * @default "gzip"
   */
  compression?: VectorSinksUtilBufferCompressionCompression;
  /**
   * Transformations to prepare an event for serialization.
   *
   * @default {}
   */
  encoding?: CodecsEncodingTransformerTransformer;
  /**
   * The URI for the AppSignal API to send data to.
   *
   * @default "https://appsignal-endpoint.net"
   */
  endpoint?: string;
  /**
   * A valid app-level AppSignal Push API key.
   */
  push_api_key: VectorCommonSensitiveStringSensitiveString;
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsEnableableConfig;
  [k: string]: unknown | undefined;
}
/**
 * Transformations to prepare an event for serialization.
 */
export interface CodecsEncodingTransformerTransformer {
  /**
   * List of fields that are excluded from the encoded event.
   *
   * @default null
   */
  except_fields?: VectorLookupLookupV2ConfigValuePath[] | null;
  /**
   * List of fields that are included in the encoded event.
   *
   * @default null
   */
  only_fields?: VectorLookupLookupV2ConfigValuePath[] | null;
  /**
   * Format used for timestamp fields.
   *
   * @default null
   */
  timestamp_format?: CoreOptionOptionCodecsEncodingTransformerTimestampFormat;
}
/**
 * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
 *
 * Note that the retry backoff policy follows the Fibonacci sequence.
 */
export interface MiddlewareSettingsForOutboundRequests {
  /**
   * These parameters typically do not require changes from the default, and incorrect values can lead to meta-stable or
   * unstable performance and sink behavior. Proceed with caution.
   */
  adaptive_concurrency?: ConfigurationOfAdaptiveConcurrencyParameters;
  /**
   * Configuration for outbound request concurrency.
   *
   * This can be set either to one of the below enum values or to a positive integer, which denotes
   * a fixed concurrency limit.
   */
  concurrency?: VectorSinksUtilServiceConcurrencyConcurrency;
  /**
   * The time window used for the `rate_limit_num` option.
   *
   * @default 1
   */
  rate_limit_duration_secs?: number;
  /**
   * The maximum number of requests allowed within the `rate_limit_duration_secs` time window.
   */
  rate_limit_num?: number;
  /**
   * The maximum number of retries to make for failed requests.
   */
  retry_attempts?: number;
  /**
   * The amount of time to wait before attempting the first retry for a failed request.
   *
   * After the first retry has failed, the Fibonacci sequence is used to select future backoffs.
   *
   * @default 1
   */
  retry_initial_backoff_secs?: number;
  /**
   * The jitter mode to use for retry backoff behavior.
   *
   * @default "Full"
   */
  retry_jitter_mode?: VectorSinksUtilRetriesJitterMode;
  /**
   * The maximum amount of time to wait between retries.
   *
   * @default 30
   */
  retry_max_duration_secs?: number;
  /**
   * The time a request can take before being aborted.
   *
   * Datadog highly recommends that you do not lower this value below the service's internal timeout, as this could
   * create orphaned requests, pile on retries, and result in duplicate data downstream.
   *
   * @default 60
   */
  timeout_secs?: number;
}
/**
 * These parameters typically do not require changes from the default, and incorrect values can lead to meta-stable or
 * unstable performance and sink behavior. Proceed with caution.
 */
export interface ConfigurationOfAdaptiveConcurrencyParameters {
  /**
   * The fraction of the current value to set the new concurrency limit when decreasing the limit.
   *
   * Valid values are greater than `0` and less than `1`. Smaller values cause the algorithm to scale back rapidly
   * when latency increases.
   *
   * **Note**: The new limit is rounded down after applying this ratio.
   *
   * @default 0.9
   */
  decrease_ratio?: number;
  /**
   * The weighting of new measurements compared to older measurements.
   *
   * Valid values are greater than `0` and less than `1`.
   *
   * ARC uses an exponentially weighted moving average (EWMA) of past RTT measurements as a reference to compare with
   * the current RTT. Smaller values cause this reference to adjust more slowly, which may be useful if a service has
   * unusually high response variability.
   *
   * @default 0.4
   */
  ewma_alpha?: number;
  /**
   * The initial concurrency limit to use. If not specified, the initial limit is 1 (no concurrency).
   *
   * Datadog recommends setting this value to your service's average limit if you're seeing that it takes a
   * long time to ramp up adaptive concurrency after a restart. You can find this value by looking at the
   * `adaptive_concurrency_limit` metric.
   *
   * @default 1
   */
  initial_concurrency?: number;
  /**
   * The maximum concurrency limit.
   *
   * The adaptive request concurrency limit does not go above this bound. This is put in place as a safeguard.
   *
   * @default 200
   */
  max_concurrency_limit?: number;
  /**
   * Scale of RTT deviations which are not considered anomalous.
   *
   * Valid values are greater than or equal to `0`, and reasonable values range from `1.0` to `3.0`.
   *
   * When calculating the past RTT average, a secondary “deviation” value is also computed that indicates how variable
   * those values are. That deviation is used when comparing the past RTT average to the current measurements, so we
   * can ignore increases in RTT that are within an expected range. This factor is used to scale up the deviation to
   * an appropriate range. Larger values cause the algorithm to ignore larger increases in the RTT.
   *
   * @default 2.5
   */
  rtt_deviation_scale?: number;
}
/**
 * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
 *
 * Note that the retry backoff policy follows the Fibonacci sequence.
 */
export interface VectorSinksUtilHttpRequestConfigMiddlewareSettingsForOutboundRequests {
  /**
   * These parameters typically do not require changes from the default, and incorrect values can lead to meta-stable or
   * unstable performance and sink behavior. Proceed with caution.
   */
  adaptive_concurrency?: ConfigurationOfAdaptiveConcurrencyParameters;
  /**
   * Configuration for outbound request concurrency.
   *
   * This can be set either to one of the below enum values or to a positive integer, which denotes
   * a fixed concurrency limit.
   *
   * @default "adaptive"
   */
  concurrency?: VectorSinksUtilServiceConcurrencyConcurrency;
  /**
   * The time window used for the `rate_limit_num` option.
   *
   * @default 1
   */
  rate_limit_duration_secs?: number;
  /**
   * The maximum number of requests allowed within the `rate_limit_duration_secs` time window.
   */
  rate_limit_num?: number;
  /**
   * The maximum number of retries to make for failed requests.
   */
  retry_attempts?: number;
  /**
   * The amount of time to wait before attempting the first retry for a failed request.
   *
   * After the first retry has failed, the Fibonacci sequence is used to select future backoffs.
   *
   * @default 1
   */
  retry_initial_backoff_secs?: number;
  /**
   * The jitter mode to use for retry backoff behavior.
   *
   * @default "Full"
   */
  retry_jitter_mode?: VectorSinksUtilRetriesJitterMode;
  /**
   * The maximum amount of time to wait between retries.
   *
   * @default 30
   */
  retry_max_duration_secs?: number;
  /**
   * The time a request can take before being aborted.
   *
   * Datadog highly recommends that you do not lower this value below the service's internal timeout, as this could
   * create orphaned requests, pile on retries, and result in duplicate data downstream.
   *
   * @default 60
   */
  timeout_secs?: number;
  [k: string]: unknown | undefined;
}
/**
 * Event batching behavior.
 */
export interface VectorSinksUtilBatchBatchConfigVectorSinksUtilBatchBulkSizeBasedDefaultBatchSettings {
  /**
   * The maximum size of a batch that is processed by a sink.
   *
   * This is based on the uncompressed size of the batched events, before they are
   * serialized or compressed.
   *
   * @default 10000000
   */
  max_bytes?: number | null;
  /**
   * The maximum size of a batch before it is flushed.
   *
   * @default null
   */
  max_events?: number | null;
  /**
   * The maximum age of a batch before it is flushed.
   *
   * @default 300
   */
  timeout_secs?: number | null;
}
/**
 * Encoding configuration.
 */
export interface CodecsEncodingConfigEncodingConfigWithFraming {
  /**
   * Encoding configuration.
   * Configures how events are encoded into raw bytes.
   * The selected encoding also determines which input types (logs, metrics, traces) are supported.
   */
  encoding: CodecsEncodingConfigEncodingConfig;
  framing?: CoreOptionOptionCodecsEncodingFramingFramerFramingConfig;
  [k: string]: unknown | undefined;
}
/**
 * Config used to build a `CharacterDelimitedEncoder`.
 */
export interface CodecsEncodingFramingCharacterDelimitedCharacterDelimitedEncoderConfig {
  /**
   * Options for the character delimited encoder.
   */
  character_delimited: CodecsEncodingFramingCharacterDelimitedCharacterDelimitedEncoderOptions;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for character-delimited framing.
 */
export interface CodecsEncodingFramingCharacterDelimitedCharacterDelimitedEncoderOptions {
  /**
   * The ASCII (7-bit) character that delimits byte sequences.
   */
  delimiter: number;
}
/**
 * Config used to build a `LengthDelimitedEncoder`.
 */
export interface CodecsEncodingFramingLengthDelimitedLengthDelimitedEncoderConfig {
  /**
   * Options for the length delimited decoder.
   */
  length_delimited: CodecsCommonLengthDelimitedLengthDelimitedCoderOptions;
  [k: string]: unknown | undefined;
}
/**
 * Options for building a `LengthDelimitedDecoder` or `LengthDelimitedEncoder`.
 */
export interface CodecsCommonLengthDelimitedLengthDelimitedCoderOptions {
  /**
   * Length field byte order (little or big endian)
   *
   * @default true
   */
  length_field_is_big_endian?: boolean;
  /**
   * Number of bytes representing the field length
   *
   * @default 4
   */
  length_field_length?: number;
  /**
   * Number of bytes in the header before the length field
   *
   * @default 0
   */
  length_field_offset?: number;
  /**
   * Maximum frame length
   *
   * @default 8388608
   */
  max_frame_length?: number;
}
/**
 * Config used to build a `VarintLengthDelimitedEncoder`.
 */
export interface CodecsEncodingFramingVarintLengthDelimitedVarintLengthDelimitedEncoderConfig {
  /**
   * Maximum frame length
   *
   * @default 8388608
   */
  max_frame_length?: number;
  [k: string]: unknown | undefined;
}
/**
 * Base Configuration `aws_s_s` for sns and sqs sink.
 */
export interface VectorSinksAwsSSConfigBaseSSSinkConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * The ARN of an [IAM role][iam_role] to assume at startup.
   *
   * [iam_role]: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
   * @deprecated
   */
  assume_role?: string | null;
  /**
   * Configuration of the authentication strategy for interacting with AWS services.
   */
  auth?: VectorAwsAuthAwsAuthentication;
  /**
   * Encoding configuration.
   * Configures how events are encoded into raw bytes.
   * The selected encoding also determines which input types (logs, metrics, traces) are supported.
   */
  encoding: CodecsEncodingConfigEncodingConfig;
  /**
   * The message deduplication ID value to allow AWS to identify duplicate messages.
   *
   * This value is a template which should result in a unique string for each event. See the [AWS
   * documentation][deduplication_id_docs] for more about how AWS does message deduplication.
   *
   * [deduplication_id_docs]: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagededuplicationid-property.html
   */
  message_deduplication_id?: string | null;
  /**
   * The tag that specifies that a message belongs to a specific message group.
   *
   * Can be applied only to FIFO queues.
   */
  message_group_id?: string | null;
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
}
/**
 * Event batching behavior.
 */
export interface VectorSinksUtilBatchBatchConfigVectorSinksUtilBatchRealtimeSizeBasedDefaultBatchSettings {
  /**
   * The maximum size of a batch that is processed by a sink.
   *
   * This is based on the uncompressed size of the batched events, before they are
   * serialized or compressed.
   *
   * @default 10000000
   */
  max_bytes?: number | null;
  /**
   * The maximum size of a batch before it is flushed.
   *
   * @default null
   */
  max_events?: number | null;
  /**
   * The maximum age of a batch before it is flushed.
   *
   * @default 1
   */
  timeout_secs?: number | null;
}
/**
 * Configuration for the `azure_logs_ingestion` sink.
 */
export interface VectorSinksAzureLogsIngestionConfigAzureLogsIngestionConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Configuration of the authentication strategy for interacting with Azure services.
   *
   * @default {"azure_tenant_id":"","azure_client_id":"","azure_client_secret":""}
   */
  auth?:
    /**
     * Use client credentials
     */
    | {
        /**
         * The [Azure Client ID][azure_client_id].
         *
         * [azure_client_id]: https://learn.microsoft.com/entra/identity-platform/howto-create-service-principal-portal
         */
        azure_client_id: string;
        /**
         * [azure_client_secret]: https://learn.microsoft.com/entra/identity-platform/howto-create-service-principal-portal
         */
        azure_client_secret: VectorCommonSensitiveStringSensitiveString;
        /**
         * The [Azure Tenant ID][azure_tenant_id].
         *
         * [azure_tenant_id]: https://learn.microsoft.com/entra/identity-platform/howto-create-service-principal-portal
         */
        azure_tenant_id: string;
        [k: string]: unknown | undefined;
      }
    /**
     * Use Azure CLI credentials
     */
    | {
        /**
         * Use Azure CLI credentials
         */
        azure_credential_kind: 'azure_cli';
        [k: string]: unknown | undefined;
      }
    /**
     * Use Managed Identity credentials
     */
    | {
        /**
         * Use Managed Identity credentials
         */
        azure_credential_kind: 'managed_identity';
        /**
         * The User Assigned Managed Identity (Client ID) to use.
         *
         * @default null
         */
        user_assigned_managed_identity_id?: string | null;
        [k: string]: unknown | undefined;
      }
    /**
     * Use Managed Identity with Client Assertion credentials
     */
    | {
        /**
         * Use Managed Identity with Client Assertion credentials
         */
        azure_credential_kind: 'managed_identity_client_assertion';
        /**
         * The target Client ID to use.
         */
        client_assertion_client_id: string;
        /**
         * The target Tenant ID to use.
         */
        client_assertion_tenant_id: string;
        /**
         * The User Assigned Managed Identity (Client ID) to use for the managed identity.
         *
         * @default null
         */
        user_assigned_managed_identity_id?: string | null;
        [k: string]: unknown | undefined;
      }
    /**
     * Use Workload Identity credentials
     */
    | {
        /**
         * Use Workload Identity credentials
         */
        azure_credential_kind: 'workload_identity';
        [k: string]: unknown | undefined;
      };
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: VectorSinksUtilBatchBatchConfigVectorSinksUtilBatchRealtimeSizeBasedDefaultBatchSettings;
  /**
   * The [Data collection rule immutable ID][dcr_immutable_id] for the Data collection endpoint.
   *
   * [dcr_immutable_id]: https://learn.microsoft.com/en-us/azure/azure-monitor/logs/logs-ingestion-api-overview
   */
  dcr_immutable_id: string;
  /**
   * Transformations to prepare an event for serialization.
   *
   * @default {}
   */
  encoding?: CodecsEncodingTransformerTransformer;
  /**
   * The [Data collection endpoint URI][endpoint] associated with the Log Analytics workspace.
   *
   * [endpoint]: https://learn.microsoft.com/en-us/azure/azure-monitor/logs/logs-ingestion-api-overview
   */
  endpoint: string;
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  /**
   * The [Stream name][stream_name] for the Data collection rule.
   *
   * [stream_name]: https://learn.microsoft.com/en-us/azure/azure-monitor/logs/logs-ingestion-api-overview
   */
  stream_name: string;
  /**
   * The destination field (column) for the timestamp.
   *
   * The setting of `log_schema.timestamp_key`, usually `timestamp`, is used as the source.
   * Most schemas use `TimeGenerated`, but some use `Timestamp` (legacy) or `EventStartTime` (ASIM) [std_columns].
   *
   * [std_columns]: https://learn.microsoft.com/en-us/azure/azure-monitor/logs/log-standard-columns#timegenerated
   *
   * @default "TimeGenerated"
   */
  timestamp_field?: string;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  /**
   * [Token scope][token_scope] for dedicated Azure regions.
   *
   * [token_scope]: https://learn.microsoft.com/en-us/azure/azure-monitor/logs/logs-ingestion-api-overview
   *
   * @default "https://monitor.azure.com/.default"
   */
  token_scope?: string;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `azure_monitor_logs` sink.
 */
export interface VectorSinksAzureMonitorLogsConfigAzureMonitorLogsConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * The [Resource ID][resource_id] of the Azure resource the data should be associated with.
   *
   * [resource_id]: https://docs.microsoft.com/en-us/azure/azure-monitor/platform/data-collector-api#request-headers
   */
  azure_resource_id?: string | null;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: VectorSinksUtilBatchBatchConfigVectorSinksUtilBatchRealtimeSizeBasedDefaultBatchSettings;
  /**
   * The [unique identifier][uniq_id] for the Log Analytics workspace.
   *
   * [uniq_id]: https://docs.microsoft.com/en-us/azure/azure-monitor/platform/data-collector-api#request-uri-parameters
   */
  customer_id: string;
  /**
   * Transformations to prepare an event for serialization.
   *
   * @default {}
   */
  encoding?: CodecsEncodingTransformerTransformer;
  /**
   * [Alternative host][alt_host] for dedicated Azure regions.
   *
   * [alt_host]: https://docs.azure.cn/en-us/articles/guidance/developerdifferences#check-endpoints-in-azure
   *
   * @default "ods.opinsights.azure.com"
   */
  host?: string;
  /**
   * The [record type][record_type] of the data that is being submitted.
   *
   * Can only contain letters, numbers, and underscores (_), and may not exceed 100 characters.
   *
   * [record_type]: https://docs.microsoft.com/en-us/azure/azure-monitor/platform/data-collector-api#request-headers
   */
  log_type: string;
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  /**
   * [shared_key]: https://docs.microsoft.com/en-us/azure/azure-monitor/platform/data-collector-api#authorization
   */
  shared_key: VectorCommonSensitiveStringSensitiveString;
  /**
   * The setting of `log_schema.timestamp_key`, usually `timestamp`, is used here by default.
   * This field should be used in rare cases where `TimeGenerated` should point to a specific log
   * field. For example, use this field to set the log field `source_timestamp` as holding the
   * value that should be used as `TimeGenerated` on the Azure side.
   *
   * [1]: https://learn.microsoft.com/en-us/azure/azure-monitor/logs/log-standard-columns#timegenerated
   */
  time_generated_key?: CoreOptionOptionVectorLookupLookupV2OptionalPathOptionalValuePath;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `blackhole` sink.
 */
export interface VectorSinksBlackholeConfigBlackholeConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Set to `0` (default) to disable reporting.
   *
   * @default 0
   */
  print_interval_secs?: SerdeWithDurationSeconds;
  /**
   * The number of events, per second, that the sink is allowed to consume.
   *
   * By default, there is no limit.
   */
  rate?: number | null;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `clickhouse` sink.
 */
export interface VectorSinksClickhouseConfigClickhouseConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  auth?: CoreOptionOptionVectorHttpAuth;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: VectorSinksUtilBatchBatchConfigVectorSinksUtilBatchRealtimeSizeBasedDefaultBatchSettings;
  /**
   * @default null
   */
  batch_encoding?: TheBatchEncodingConfigurationForEncodingEventsInBatches;
  /**
   * All compression algorithms use the default compression level unless otherwise specified.
   *
   * @default "gzip"
   */
  compression?: VectorSinksUtilBufferCompressionCompression;
  /**
   * The database that contains the table that data is inserted into.
   */
  database?: CoreOptionOptionVectorTemplateTemplate;
  /**
   * Sets `date_time_input_format` to `best_effort`, allowing ClickHouse to properly parse RFC3339/ISO 8601.
   *
   * @default false
   */
  date_time_best_effort?: boolean;
  /**
   * Transformations to prepare an event for serialization.
   *
   * @default {}
   */
  encoding?: CodecsEncodingTransformerTransformer;
  /**
   * The endpoint of the ClickHouse server.
   */
  endpoint: VectorSinksUtilUriUriSerde;
  /**
   * @default "json_each_row"
   */
  format?: DataFormat;
  /**
   * Sets `insert_distributed_one_random_shard`, allowing ClickHouse to insert data into a random shard when using Distributed Table Engine.
   *
   * @default false
   */
  insert_random_shard?: boolean;
  /**
   * Query settings for the `clickhouse` sink.
   */
  query_settings?: {
    /**
     * Async insert-related settings.
     */
    async_insert_settings?: {
      /**
       * Sets `async_insert_deduplicate`, allowing ClickHouse to perform deduplication when inserting blocks in the replicated table.
       *
       * If left unspecified, use the default provided by the `ClickHouse` server.
       *
       * @default null
       */
      deduplicate?: boolean | null;
      /**
       * Sets `async_insert`, allowing ClickHouse to queue the inserted data and later flush to table in the background.
       *
       * If left unspecified, use the default provided by the `ClickHouse` server.
       *
       * @default null
       */
      enabled?: boolean | null;
      /**
       * Sets `async_insert_max_data_size`, the maximum size in bytes of unparsed data collected per query before being inserted.
       *
       * If left unspecified, use the default provided by the `ClickHouse` server.
       *
       * @default null
       */
      max_data_size?: number | null;
      /**
       * Sets `async_insert_max_query_number`, the maximum number of insert queries before being inserted
       *
       * If left unspecified, use the default provided by the `ClickHouse` server.
       *
       * @default null
       */
      max_query_number?: number | null;
      /**
       * Sets `wait_for`, allowing ClickHouse to wait for processing of asynchronous insertion.
       *
       * If left unspecified, use the default provided by the `ClickHouse` server.
       *
       * @default null
       */
      wait_for_processing?: boolean | null;
      /**
       * Sets 'wait_for_processing_timeout`, to control the timeout for waiting for processing asynchronous insertion.
       *
       * If left unspecified, use the default provided by the `ClickHouse` server.
       *
       * @default null
       */
      wait_for_processing_timeout?: number | null;
    };
  };
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  /**
   * Sets `input_format_skip_unknown_fields`, allowing ClickHouse to discard fields not present in the table schema.
   *
   * If left unspecified, use the default provided by the `ClickHouse` server.
   *
   * @default null
   */
  skip_unknown_fields?: boolean | null;
  /**
   * The table that data is inserted into.
   */
  table: VectorTemplateTemplate;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
}
/**
 * The username and password are concatenated and encoded using [base64][base64].
 *
 * [base64]: https://en.wikipedia.org/wiki/Base64
 */
export interface ConfigurationOfTheAuthenticationStrategyForHTTPRequestsBasicAuthentication {
  /**
   * The basic authentication password.
   */
  password: VectorCommonSensitiveStringSensitiveString;
  /**
   * Basic authentication.
   *
   * The username and password are concatenated and encoded using [base64][base64].
   *
   * [base64]: https://en.wikipedia.org/wiki/Base64
   */
  strategy: 'basic';
  /**
   * The basic authentication username.
   */
  user: string;
  [k: string]: unknown | undefined;
}
/**
 * The bearer token value (OAuth2, JWT, etc.) is passed as-is.
 */
export interface ConfigurationOfTheAuthenticationStrategyForHTTPRequestsBearerAuthentication {
  /**
   * Bearer authentication.
   *
   * The bearer token value (OAuth2, JWT, etc.) is passed as-is.
   */
  strategy: 'bearer';
  /**
   * The bearer authentication token.
   */
  token: VectorCommonSensitiveStringSensitiveString;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `databend` sink.
 */
export interface VectorSinksDatabendConfigDatabendConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * The username and password to authenticate with. Overrides the username and password in DSN.
   */
  auth?: CoreOptionOptionVectorHttpAuth;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: VectorSinksUtilBatchBatchConfigVectorSinksUtilBatchRealtimeSizeBasedDefaultBatchSettings;
  /**
   * Compression configuration.
   *
   * @default "none"
   */
  compression?:
    /**
     * No compression.
     */
    'none' | GzipGzipCompression;
  /**
   * The database that contains the table that data is inserted into. Overrides the database in DSN.
   */
  database?: string | null;
  /**
   * Configures how events are encoded into raw bytes.
   *
   * @default {"codec":"json","json":{"pretty":false}}
   */
  encoding?: (EncodingEncodesAnEventAsACSVMessage | EncodingEncodesAnEventAsJSONJson) &
    /**
     * Transformations to prepare an event for serialization.
     */
    {
      /**
       * List of fields that are excluded from the encoded event.
       *
       * @default null
       */
      except_fields?: VectorLookupLookupV2ConfigValuePath[] | null;
      /**
       * List of fields that are included in the encoded event.
       *
       * @default null
       */
      only_fields?: VectorLookupLookupV2ConfigValuePath[] | null;
      /**
       * Format used for timestamp fields.
       *
       * @default null
       */
      timestamp_format?: CoreOptionOptionCodecsEncodingTransformerTimestampFormat;
      [k: string]: unknown | undefined;
    };
  /**
   * The DSN of the Databend server.
   */
  endpoint: VectorSinksUtilUriUriSerde;
  /**
   * Defines how missing fields are handled for NDJson.
   * Refer to https://docs.databend.com/sql/sql-reference/file-format-options#null_field_as
   *
   * @default "NULL"
   */
  missing_field_as?:
    /**
     * Generates an error if a missing field is encountered.
     */
    | 'ERROR'
    /**
     * Interprets missing fields as NULL values. An error will be generated for non-nullable fields.
     */
    | 'NULL'
    /**
     * Uses the default value of the field for missing fields.
     */
    | 'FIELD_DEFAULT'
    /**
     * Uses the default value of the field's data type for missing fields.
     */
    | 'TYPE_DEFAULT';
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  /**
   * The table that data is inserted into.
   */
  table: string;
  /**
   * The TLS configuration to use when connecting to the Databend server.
   * @deprecated
   */
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
}
/**
 * Shared configuration for Datadog sinks.
 * Contains the maximum set of common settings that applies to all DD sink components.
 */
export interface VectorSinksDatadogLocalDatadogCommonConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * If an event has a Datadog [API key][api_key] set explicitly in its metadata, it takes
   * precedence over this setting.
   *
   * This value can also be set by specifying the `DD_API_KEY` environment variable.
   * The value specified here takes precedence over the environment variable.
   *
   * [api_key]: https://docs.datadoghq.com/api/?lang=bash#authentication
   * [global_options]: /docs/reference/configuration/global-options/#datadog
   */
  default_api_key?: CoreOptionOptionVectorCommonSensitiveStringSensitiveString;
  /**
   * The endpoint to send observability data to.
   *
   * The endpoint must contain an HTTP scheme, and may specify a hostname or IP
   * address and port. The API path should NOT be specified as this is handled by
   * the sink.
   *
   * If set, overrides the `site` option.
   *
   * @default null
   */
  endpoint?: string | null;
  /**
   * The Datadog [site][dd_site] to send observability data to.
   *
   * This value can also be set by specifying the `DD_SITE` environment variable.
   * The value specified here takes precedence over the environment variable.
   *
   * If not specified by the environment variable, a default value of
   * `datadoghq.com` is taken.
   *
   * [dd_site]: https://docs.datadoghq.com/getting_started/site
   */
  site?: string | null;
  /**
   * @default null
   */
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsEnableableConfig;
  [k: string]: unknown | undefined;
}
/**
 * Options for determining the health of an endpoint.
 */
export interface VectorSinksUtilServiceHealthHealthConfig {
  /**
   * Initial delay between attempts to reactivate endpoints once they become unhealthy.
   *
   * @default 1
   */
  retry_initial_backoff_secs?: number;
  /**
   * Maximum delay between attempts to reactivate endpoints once they become unhealthy.
   *
   * @default 3600
   */
  retry_max_duration_secs?: SerdeWithDurationSeconds;
}
/**
 * These headers can be used to set Doris-specific Stream Load parameters:
 * - `format`: Data format (json, csv.)
 * - `read_json_by_line`: Whether to read JSON line by line
 * - `strip_outer_array`: Whether to strip outer array brackets
 * - Column mappings and transformations
 *
 * See [Doris Stream Load documentation](https://doris.apache.org/docs/data-operate/import/import-way/stream-load-manual)
 * for all available parameters.
 */
export interface CustomHTTPHeadersToAddToTheRequest {
  [k: string]: string | undefined;
}
/**
 * Configuration for the `elasticsearch` sink.
 */
export interface VectorSinksElasticsearchConfigElasticsearchConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * @default "auto"
   */
  api_version?: TheAPIVersionOfElasticsearch;
  /**
   * Elasticsearch Authentication strategies.
   */
  auth?:
    | null
    /**
     * HTTP Basic Authentication.
     */
    | {
        /**
         * Basic authentication password.
         */
        password: VectorCommonSensitiveStringSensitiveString;
        /**
         * HTTP Basic Authentication.
         */
        strategy: 'basic';
        /**
         * Basic authentication username.
         */
        user: string;
        [k: string]: unknown | undefined;
      }
    /**
     * Authenticate using a fixed access key and secret pair.
     */
    | ((
        | {
            /**
             * The AWS access key ID.
             */
            access_key_id: VectorCommonSensitiveStringSensitiveString;
            /**
             * The ARN of an [IAM role][iam_role] to assume.
             *
             * [iam_role]: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
             */
            assume_role?: string | null;
            /**
             * The optional unique external ID in conjunction with role to assume.
             *
             * [external_id]: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-user_externalid.html
             */
            external_id?: string | null;
            /**
             * The [AWS region][aws_region] to send STS requests to.
             *
             * If not set, this will default to the configured region
             * for the service itself.
             *
             * [aws_region]: https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints
             */
            region?: string | null;
            /**
             * The AWS secret access key.
             */
            secret_access_key: VectorCommonSensitiveStringSensitiveString;
            /**
             * The optional [RoleSessionName][role_session_name] is a unique session identifier for your assumed role.
             *
             * Should be unique per principal or reason.
             * If not set, the session name is autogenerated like assume-role-provider-1736428351340
             *
             * [role_session_name]: https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html
             */
            session_name?: string | null;
            /**
             * The AWS session token.
             * See [AWS temporary credentials](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html)
             */
            session_token?: CoreOptionOptionVectorCommonSensitiveStringSensitiveString;
            [k: string]: unknown | undefined;
          }
        | AuthenticateUsingCredentialsStoredInAFile
        /**
         * Assume the given role ARN.
         */
        | {
            /**
             * The ARN of an [IAM role][iam_role] to assume.
             *
             * [iam_role]: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
             */
            assume_role: string;
            /**
             * The optional unique external ID in conjunction with role to assume.
             *
             * [external_id]: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-user_externalid.html
             */
            external_id?: string | null;
            /**
             * Configuration for authenticating with AWS through IMDS.
             *
             * @default {"max_attempts":4,"connect_timeout_seconds":1,"read_timeout_seconds":1}
             */
            imds?: VectorAwsAuthImdsAuthentication;
            /**
             * Timeout for assuming the role, in seconds.
             *
             * Relevant when the default credentials chain or `assume_role` is used.
             */
            load_timeout_secs?: number | null;
            /**
             * The [AWS region][aws_region] to send STS requests to.
             *
             * If not set, this defaults to the configured region
             * for the service itself.
             *
             * [aws_region]: https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints
             */
            region?: string | null;
            /**
             * The optional [RoleSessionName][role_session_name] is a unique session identifier for your assumed role.
             *
             * Should be unique per principal or reason.
             * If not set, the session name is autogenerated like assume-role-provider-1736428351340
             *
             * [role_session_name]: https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html
             */
            session_name?: string | null;
            [k: string]: unknown | undefined;
          }
        /**
         * Default authentication strategy which tries a variety of substrategies in sequential order.
         */
        | {
            /**
             * Configuration for authenticating with AWS through IMDS.
             *
             * @default {"max_attempts":4,"connect_timeout_seconds":1,"read_timeout_seconds":1}
             */
            imds?: VectorAwsAuthImdsAuthentication;
            /**
             * Timeout for successfully loading any credentials, in seconds.
             *
             * Relevant when the default credentials chain or `assume_role` is used.
             */
            load_timeout_secs?: number | null;
            /**
             * The [AWS region][aws_region] to send STS requests to.
             *
             * If not set, this defaults to the configured region
             * for the service itself.
             *
             * [aws_region]: https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints
             */
            region?: string | null;
            [k: string]: unknown | undefined;
          }
      ) & {
        /**
         * Amazon OpenSearch Service-specific authentication.
         */
        strategy: 'aws';
        [k: string]: unknown | undefined;
      });
  /**
   * @default null
   */
  aws?: CoreOptionOptionVectorAwsRegionRegionOrEndpoint;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: VectorSinksUtilBatchBatchConfigVectorSinksUtilBatchRealtimeSizeBasedDefaultBatchSettings;
  /**
   * Elasticsearch bulk mode configuration.
   */
  bulk?: {
    /**
     * Only `index`, `create` and `update` actions are supported.
     *
     * [es_bulk]: https://www.elastic.co/guide/en/elasticsearch/reference/current/docs-bulk.html
     *
     * @default "index"
     */
    action?: VectorTemplateTemplate;
    /**
     * The name of the index to write events to.
     *
     * @default "vector-%Y.%m.%d"
     */
    index?: VectorTemplateTemplate;
    /**
     * The default index to write events to if the template in `bulk.index` cannot be resolved
     */
    template_fallback_index?: string | null;
    /**
     * Version field value.
     */
    version?: CoreOptionOptionVectorTemplateTemplate;
    /**
     * @default "internal"
     */
    version_type?: VersionType;
  };
  /**
   * All compression algorithms use the default compression level unless otherwise specified.
   *
   * @default "none"
   */
  compression?: VectorSinksUtilBufferCompressionCompression;
  /**
   * Elasticsearch data stream mode configuration.
   *
   * @default null
   */
  data_stream?:
    | null
    /**
     * Elasticsearch data stream mode configuration.
     */
    | {
        /**
         * Automatically routes events by deriving the data stream name using specific event fields.
         *
         * The format of the data stream name is `<type>-<dataset>-<namespace>`, where each value comes
         * from the `data_stream` configuration field of the same name.
         *
         * If enabled, the value of the `data_stream.type`, `data_stream.dataset`, and
         * `data_stream.namespace` event fields are used if they are present. Otherwise, the values
         * set in this configuration are used.
         *
         * @default true
         */
        auto_routing?: boolean;
        /**
         * The data stream dataset used to construct the data stream at index time.
         *
         * @default "generic"
         */
        dataset?: VectorTemplateTemplate;
        /**
         * The data stream namespace used to construct the data stream at index time.
         *
         * @default "default"
         */
        namespace?: VectorTemplateTemplate;
        /**
         * Automatically adds and syncs the `data_stream.*` event fields if they are missing from the event.
         *
         * This ensures that fields match the name of the data stream that is receiving events.
         *
         * @default true
         */
        sync_fields?: boolean;
        /**
         * The data stream type used to construct the data stream at index time.
         *
         * @default "logs"
         */
        type?: VectorTemplateTemplate;
      };
  /**
   * @default null
   */
  distribution?: CoreOptionOptionVectorSinksUtilServiceHealthHealthConfig;
  /**
   * The [`doc_type`][doc_type] for your index data.
   *
   * This is only relevant for Elasticsearch <= 6.X. If you are using >= 7.0 you do not need to
   * set this option since Elasticsearch has removed it.
   *
   * [doc_type]: https://www.elastic.co/guide/en/elasticsearch/reference/6.8/actions-index.html
   *
   * @default "_doc"
   */
  doc_type?: string;
  /**
   * Transformations to prepare an event for serialization.
   *
   * @default {}
   */
  encoding?: CodecsEncodingTransformerTransformer;
  /**
   * The Elasticsearch endpoint to send logs to.
   *
   * The endpoint must contain an HTTP scheme, and may specify a
   * hostname or IP address and port.
   * @deprecated
   * @default null
   */
  endpoint?: string | null;
  /**
   * A list of Elasticsearch endpoints to send logs to.
   *
   * The endpoint must contain an HTTP scheme, and may specify a
   * hostname or IP address and port.
   * The endpoint may include basic authentication credentials,
   * e.g., `https://user:password@example.com`. If credentials are provided in the endpoint,
   * they will be used to authenticate against Elasticsearch.
   *
   * If `auth` is specified and the endpoint contains credentials,
   * a configuration error will be raised.
   *
   * @default []
   */
  endpoints?: string[];
  /**
   * By default, the `_id` field is not set, which allows Elasticsearch to set this
   * automatically. Setting your own Elasticsearch IDs can [hinder performance][perf_doc].
   *
   * [es_id]: https://www.elastic.co/guide/en/elasticsearch/reference/current/mapping-id-field.html
   * [perf_doc]: https://www.elastic.co/guide/en/elasticsearch/reference/master/tune-for-indexing-speed.html#_use_auto_generated_ids
   *
   * @default null
   */
  id_key?: CoreOptionOptionVectorLookupLookupV2ConfigValuePath;
  /**
   * Configuration for the `metric_to_log` transform.
   *
   * @default null
   */
  metrics?: null | VectorTransformsMetricToLogMetricToLogConfig;
  /**
   * Elasticsearch Indexing mode.
   *
   * @default "bulk"
   */
  mode?:
    /**
     * Ingests documents in bulk, using the bulk API `index` action.
     */
    'bulk' | IngestsDocumentsInBulkUsingTheBulkAPICreateAction;
  /**
   * Amazon OpenSearch service type
   *
   * @default "managed"
   */
  opensearch_service_type?:
    /**
     * Elasticsearch or OpenSearch Managed domain
     */
    | 'managed'
    /**
     * OpenSearch Serverless collection
     */
    | 'serverless';
  /**
   * The name of the pipeline to apply.
   *
   * @default null
   */
  pipeline?: string | null;
  /**
   * Custom parameters to add to the query string for each HTTP request sent to Elasticsearch.
   *
   * @default null
   */
  query?: {
    [k: string]: VectorHttpQueryParameterValue | undefined;
  } | null;
  /**
   * Outbound HTTP request settings.
   */
  request?: VectorSinksUtilHttpRequestConfig;
  /**
   * Whether or not to retry successful requests containing partial failures.
   *
   * To avoid duplicates in Elasticsearch, please use option `id_key`.
   *
   * @default false
   */
  request_retry_partial?: boolean;
  /**
   * Whether or not to send the `type` field to Elasticsearch.
   *
   * The `type` field was deprecated in Elasticsearch 7.x and removed in Elasticsearch 8.x.
   *
   * If enabled, the `doc_type` option is ignored.
   * @deprecated
   * @default false
   */
  suppress_type_name?: boolean;
  /**
   * @default null
   */
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `metric_to_log` transform.
 */
export interface VectorTransformsMetricToLogMetricToLogConfig {
  /**
   * Name of the tag in the metric to use for the source host.
   *
   * If present, the value of the tag is set on the generated log event in the `host` field,
   * where the field key uses the [global `host_key` option][global_log_schema_host_key].
   *
   * [global_log_schema_host_key]: https://vector.dev/docs/reference/configuration//global-options#log_schema.host_key
   */
  host_tag?: string | null;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * When set to `single`, only the last non-bare value of tags is displayed with the
   * metric.  When set to `full`, all metric tags are exposed as separate assignments as
   * described by [the `native_json` codec][vector_native_json].
   *
   * [vector_native_json]: https://github.com/vectordotdev/vector/blob/master/lib/codecs/tests/data/native_encoding/schema.cue
   *
   * @default "single"
   */
  metric_tag_values?: CodecsMetricTagValues;
  /**
   * This overrides the [global `timezone`][global_timezone] option. The time zone name may be
   * any name in the [TZ database][tz_database] or `local` to indicate system local time.
   *
   * [global_timezone]: https://vector.dev/docs/reference/configuration//global-options#timezone
   * [tz_database]: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones
   */
  timezone?: CoreOptionOptionVrlCompilerDatetimeTimeZone;
  [k: string]: unknown | undefined;
}
/**
 * Configuration of internal metrics for file-based components.
 */
export interface VectorInternalEventsFileFileInternalMetricsConfig {
  /**
   * Whether or not to include the "file" tag on the component's corresponding internal metrics.
   *
   * This is useful for distinguishing between different files while monitoring. However, the tag's
   * cardinality is unbounded.
   *
   * @default false
   */
  include_file_tag?: boolean;
}
/**
 * Configuration of the authentication strategy for interacting with GCP services.
 */
export interface VectorGcpGcpAuthConfig {
  /**
   * Either an API key or a path to a service account credentials JSON file can be specified.
   *
   * If both are unset, the `GOOGLE_APPLICATION_CREDENTIALS` environment variable is checked for a filename. If no
   * filename is named, an attempt is made to fetch an instance service account for the compute instance the program is
   * running on. If this is not on a GCE instance, then you must define it with an API key or service account
   * credentials JSON file.
   *
   * [gcp_api_key]: https://cloud.google.com/docs/authentication/api-keys
   */
  api_key?: CoreOptionOptionVectorCommonSensitiveStringSensitiveString;
  /**
   * Path to a [service account][gcp_service_account_credentials] credentials JSON file.
   *
   * Either an API key or a path to a service account credentials JSON file can be specified.
   *
   * If both are unset, the `GOOGLE_APPLICATION_CREDENTIALS` environment variable is checked for a filename. If no
   * filename is named, an attempt is made to fetch an instance service account for the compute instance the program is
   * running on. If this is not on a GCE instance, then you must define it with an API key or service account
   * credentials JSON file.
   *
   * [gcp_service_account_credentials]: https://cloud.google.com/docs/authentication/production#manually
   */
  credentials_path?: string | null;
  /**
   * Skip all authentication handling. For use with integration tests only.
   *
   * @default false
   */
  skip_authentication?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Exactly one of `billing_account_id`, `folder_id`, `organization_id`, or `project_id` must be set.
 */
export interface TheBillingAccountIDToWhichToPublishLogs {
  billing_account_id: string;
  [k: string]: unknown | undefined;
}
/**
 * See the [Google Cloud Platform folder documentation][folder_docs] for more details.
 *
 * Exactly one of `billing_account_id`, `folder_id`, `organization_id`, or `project_id` must be set.
 *
 * [folder_docs]: https://cloud.google.com/resource-manager/docs/creating-managing-folders
 */
export interface TheFolderIDToWhichToPublishLogs {
  folder_id: string;
  [k: string]: unknown | undefined;
}
/**
 * This would be the identifier assigned to your organization on Google Cloud Platform.
 *
 * Exactly one of `billing_account_id`, `folder_id`, `organization_id`, or `project_id` must be set.
 */
export interface TheOrganizationIDToWhichToPublishLogs {
  organization_id: string;
  [k: string]: unknown | undefined;
}
/**
 * See the [Google Cloud Platform project management documentation][project_docs] for more details.
 *
 * Exactly one of `billing_account_id`, `folder_id`, `organization_id`, or `project_id` must be set.
 *
 * [project_docs]: https://cloud.google.com/resource-manager/docs/creating-managing-projects
 */
export interface TheProjectIDToWhichToPublishLogs {
  project_id: string;
  [k: string]: unknown | undefined;
}
/**
 * Configuration items for GreptimeDB
 */
export interface VectorSinksGreptimedbMetricsConfigGreptimeDBMetricsConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: VectorSinksUtilBatchBatchConfigVectorSinksGreptimedbGreptimeDBDefaultBatchSettings;
  /**
   * The [GreptimeDB database][database] name to connect.
   *
   * Default to `public`, the default database of GreptimeDB.
   *
   * Database can be created via `create database` statement on
   * GreptimeDB. If you are using GreptimeCloud, use `dbname` from the
   * connection information of your instance.
   *
   * [database]: https://docs.greptime.com/user-guide/concepts/key-concepts#database
   *
   * @default "public"
   */
  dbname?: string;
  /**
   * The host and port of GreptimeDB gRPC service.
   *
   * This sink uses GreptimeDB's gRPC interface for data ingestion. By
   * default, GreptimeDB listens to port 4001 for gRPC protocol.
   *
   * The address _must_ include a port.
   */
  endpoint: string;
  /**
   * Set gRPC compression encoding for the request
   * Default to none, `gzip` or `zstd` is supported.
   *
   * @default null
   */
  grpc_compression?: string | null;
  /**
   * Use Greptime's prefixed naming for time index and value columns.
   *
   * This is to keep consistency with GreptimeDB's naming pattern. By
   * default, this sink will use `val` for value column name, and `ts` for
   * time index name. When turned on, `greptime_value` and
   * `greptime_timestamp` will be used for these names.
   *
   * If you are using this Vector sink together with other data ingestion
   * sources of GreptimeDB, like Prometheus Remote Write and Influxdb Line
   * Protocol, it is highly recommended to turn on this.
   *
   * Also if there is a tag name conflict from your data source, for
   * example, you have a tag named as `val` or `ts`, you need to turn on
   * this option to avoid the conflict.
   *
   * Default to `false` for compatibility.
   */
  new_naming?: boolean | null;
  /**
   * This is required if your instance has authentication enabled.
   *
   * @default null
   */
  password?: CoreOptionOptionVectorCommonSensitiveStringSensitiveString;
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  /**
   * The username for your GreptimeDB instance.
   *
   * This is required if your instance has authentication enabled.
   *
   * @default null
   */
  username?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * Event batching behavior.
 */
export interface VectorSinksUtilBatchBatchConfigVectorSinksGreptimedbGreptimeDBDefaultBatchSettings {
  /**
   * The maximum size of a batch that is processed by a sink.
   *
   * This is based on the uncompressed size of the batched events, before they are
   * serialized or compressed.
   *
   * @default null
   */
  max_bytes?: number | null;
  /**
   * The maximum size of a batch before it is flushed.
   *
   * @default 20
   */
  max_events?: number | null;
  /**
   * The maximum age of a batch before it is flushed.
   *
   * @default 1
   */
  timeout_secs?: number | null;
}
/**
 * Configuration for the `greptimedb_logs` sink.
 */
export interface VectorSinksGreptimedbLogsConfigGreptimeDBLogsConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: VectorSinksUtilBatchBatchConfigVectorSinksGreptimedbGreptimeDBDefaultBatchSettings;
  /**
   * Set http compression encoding for the request
   * Default to none, `gzip` or `zstd` is supported.
   *
   * @default "gzip"
   */
  compression?: VectorSinksUtilBufferCompressionCompression;
  /**
   * Default to `public`, the default database of GreptimeDB.
   *
   * Database can be created via `create database` statement on
   * GreptimeDB. If you are using GreptimeCloud, use `dbname` from the
   * connection information of your instance.
   *
   * [database]: https://docs.greptime.com/user-guide/concepts/key-concepts#database
   *
   * @default "public"
   */
  dbname?: VectorTemplateTemplate;
  /**
   * Transformations to prepare an event for serialization.
   *
   * @default {}
   */
  encoding?: CodecsEncodingTransformerTransformer;
  /**
   * The endpoint of the GreptimeDB server.
   */
  endpoint: string;
  /**
   * Custom headers to add to the HTTP request sent to GreptimeDB.
   * Note that these headers will override the existing headers.
   *
   * @default null
   */
  extra_headers?: {
    [k: string]: string | undefined;
  } | null;
  /**
   * Custom parameters to add to the query string for each HTTP request sent to GreptimeDB.
   *
   * @default null
   */
  extra_params?: {
    [k: string]: string | undefined;
  } | null;
  /**
   * This is required if your instance has authentication enabled.
   *
   * @default null
   */
  password?: CoreOptionOptionVectorCommonSensitiveStringSensitiveString;
  /**
   * Default to `greptime_identity`, use the original log structure
   *
   * @default "greptime_identity"
   */
  pipeline_name?: VectorTemplateTemplate;
  /**
   * Pipeline version to be used for the logs.
   */
  pipeline_version?: CoreOptionOptionVectorTemplateTemplate;
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  /**
   * The table that data is inserted into.
   */
  table: VectorTemplateTemplate;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  /**
   * The username for your GreptimeDB instance.
   *
   * This is required if your instance has authentication enabled.
   *
   * @default null
   */
  username?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `honeycomb` sink.
 */
export interface VectorSinksHoneycombConfigHoneycombConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * The API key that is used to authenticate against Honeycomb.
   */
  api_key: VectorCommonSensitiveStringSensitiveString;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: {
    /**
     * The maximum size of a batch that is processed by a sink.
     *
     * This is based on the uncompressed size of the batched events, before they are
     * serialized or compressed.
     *
     * @default 100000
     */
    max_bytes?: number | null;
    /**
     * The maximum size of a batch before it is flushed.
     *
     * @default null
     */
    max_events?: number | null;
    /**
     * The maximum age of a batch before it is flushed.
     *
     * @default 1
     */
    timeout_secs?: number | null;
  };
  /**
   * The compression algorithm to use.
   *
   * @default "zstd"
   */
  compression?: VectorSinksUtilBufferCompressionCompression;
  /**
   * The dataset to which logs are sent.
   */
  dataset: string;
  /**
   * Transformations to prepare an event for serialization.
   *
   * @default {}
   */
  encoding?: CodecsEncodingTransformerTransformer;
  /**
   * Honeycomb's endpoint to send logs to
   *
   * @default "https://api.honeycomb.io"
   */
  endpoint?: string;
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `humio_logs` sink.
 */
export interface VectorSinksHumioLogsHumioLogsConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: VectorSinksUtilBatchBatchConfigVectorSinksSplunkHecCommonUtilSplunkHecDefaultBatchSettings;
  /**
   * All compression algorithms use the default compression level unless otherwise specified.
   *
   * @default "none"
   */
  compression?: VectorSinksUtilBufferCompressionCompression;
  /**
   * Encoding configuration.
   * Configures how events are encoded into raw bytes.
   * The selected encoding also determines which input types (logs, metrics, traces) are supported.
   */
  encoding: CodecsEncodingConfigEncodingConfig;
  /**
   * The base URL of the Humio instance.
   *
   * The scheme (`http` or `https`) must be specified. No path should be included since the paths defined
   * by the [`Splunk`][splunk] API are used.
   *
   * [splunk]: https://docs.splunk.com/Documentation/Splunk/8.0.0/Data/HECRESTendpoints
   *
   * @default "https://cloud.humio.com"
   */
  endpoint?: string;
  /**
   * If unset, Humio defaults it to none.
   */
  event_type?: CoreOptionOptionVectorTemplateTemplate;
  /**
   * By default, the [global `log_schema.host_key` option][global_host_key] is used if log
   * events are Legacy namespaced, or the semantic meaning of "host" is used, if defined.
   *
   * [global_host_key]: https://vector.dev/docs/reference/configuration/global-options/#log_schema.host_key
   *
   * @default ".host"
   */
  host_key?: VectorLookupLookupV2OptionalPathOptionalTargetPath;
  /**
   * In public-facing APIs, this must (if present) be equal to the repository used to create the ingest token used for authentication.
   *
   * In private cluster setups, Humio can be configured to allow these to be different.
   *
   * For more information, see [Humio’s Format of Data][humio_data_format].
   *
   * [humio_data_format]: https://docs.humio.com/integrations/data-shippers/hec/#format-of-data
   *
   * @default null
   */
  index?: CoreOptionOptionVectorTemplateTemplate;
  /**
   * @default []
   */
  indexed_fields?: EventFieldsToBeAddedToHumioSExtraFields;
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  /**
   * Typically the filename the logs originated from. Maps to `@source` in Humio.
   */
  source?: CoreOptionOptionVectorTemplateTemplate;
  /**
   * By default, either the [global `log_schema.timestamp_key` option][global_timestamp_key] is used
   * if log events are Legacy namespaced, or the semantic meaning of "timestamp" is used, if defined.
   *
   * [global_timestamp_key]: https://vector.dev/docs/reference/configuration/global-options/#log_schema.timestamp_key
   *
   * @default ".timestamp"
   */
  timestamp_key?: VectorLookupLookupV2OptionalPathOptionalTargetPath;
  /**
   * Overrides the name of the log field used to retrieve the nanosecond-enabled timestamp to send to Humio.
   *
   * @default "@timestamp.nanos"
   */
  timestamp_nanos_key?: string | null;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  /**
   * The Humio ingestion token.
   */
  token: VectorCommonSensitiveStringSensitiveString;
  [k: string]: unknown | undefined;
}
/**
 * Event batching behavior.
 */
export interface VectorSinksUtilBatchBatchConfigVectorSinksSplunkHecCommonUtilSplunkHecDefaultBatchSettings {
  /**
   * The maximum size of a batch that is processed by a sink.
   *
   * This is based on the uncompressed size of the batched events, before they are
   * serialized or compressed.
   *
   * @default 1000000
   */
  max_bytes?: number | null;
  /**
   * The maximum size of a batch before it is flushed.
   *
   * @default null
   */
  max_events?: number | null;
  /**
   * The maximum age of a batch before it is flushed.
   *
   * @default 1
   */
  timeout_secs?: number | null;
}
/**
 * Configuration settings for InfluxDB v0.x/v1.x.
 */
export interface VectorSinksInfluxdbInfluxDb1Settings {
  /**
   * The consistency level to use for writes.
   *
   * Only relevant when using InfluxDB v0.x/v1.x.
   */
  consistency?: string | null;
  /**
   * The name of the database to write into.
   *
   * Only relevant when using InfluxDB v0.x/v1.x.
   */
  database: string;
  /**
   * Only relevant when using InfluxDB v0.x/v1.x.
   */
  password?: CoreOptionOptionVectorCommonSensitiveStringSensitiveString;
  /**
   * The target retention policy for writes.
   *
   * Only relevant when using InfluxDB v0.x/v1.x.
   */
  retention_policy_name?: string | null;
  /**
   * The username to authenticate with.
   *
   * Only relevant when using InfluxDB v0.x/v1.x.
   */
  username?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * Configuration settings for InfluxDB v2.x.
 */
export interface VectorSinksInfluxdbInfluxDb2Settings {
  /**
   * The name of the bucket to write into.
   *
   * Only relevant when using InfluxDB v2.x and above.
   */
  bucket: string;
  /**
   * The name of the organization to write into.
   *
   * Only relevant when using InfluxDB v2.x and above.
   */
  org: string;
  /**
   * Only relevant when using InfluxDB v2.x and above.
   *
   * [token_docs]: https://v2.docs.influxdata.com/v2.0/security/tokens/
   */
  token: VectorCommonSensitiveStringSensitiveString;
  [k: string]: unknown | undefined;
}
/**
 * For more information on configuration options, see [Configuration properties][config_props_docs].
 *
 * [config_props_docs]: https://github.com/edenhill/librdkafka/blob/master/CONFIGURATION.md
 */
export interface AMapOfAdvancedOptionsToPassDirectlyToTheUnderlyingLibrdkafkaClient {
  [k: string]: string | undefined;
}
/**
 * Kafka authentication configuration.
 */
export interface VectorKafkaKafkaAuthConfig {
  sasl?: CoreOptionOptionVectorKafkaKafkaSaslConfig;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsEnableableConfig;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for SASL authentication when interacting with Kafka.
 */
export interface VectorKafkaKafkaSaslConfig {
  /**
   * Enables SASL authentication.
   *
   * Only `PLAIN`- and `SCRAM`-based mechanisms are supported when configuring SASL authentication using `sasl.*`. For
   * other mechanisms, `librdkafka_options.*` must be used directly to configure other `librdkafka`-specific values.
   * If using `sasl.kerberos.*` as an example, where `*` is `service.name`, `principal`, `kinit.md`, etc., then
   * `librdkafka_options.*` as a result becomes `librdkafka_options.sasl.kerberos.service.name`,
   * `librdkafka_options.sasl.kerberos.principal`, etc.
   *
   * See the [librdkafka documentation](https://github.com/edenhill/librdkafka/blob/master/CONFIGURATION.md) for details.
   *
   * SASL authentication is not supported on Windows.
   */
  enabled?: boolean | null;
  /**
   * The SASL mechanism to use.
   */
  mechanism?: string | null;
  /**
   * The SASL password.
   */
  password?: CoreOptionOptionVectorCommonSensitiveStringSensitiveString;
  /**
   * The SASL username.
   */
  username?: string | null;
}
/**
 * Configuration for the `keep` sink.
 */
export interface VectorSinksKeepConfigKeepConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * The API key that is used to authenticate against Keep.
   */
  api_key: VectorCommonSensitiveStringSensitiveString;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: {
    /**
     * The maximum size of a batch that is processed by a sink.
     *
     * This is based on the uncompressed size of the batched events, before they are
     * serialized or compressed.
     *
     * @default 100000
     */
    max_bytes?: number | null;
    /**
     * The maximum size of a batch before it is flushed.
     *
     * @default null
     */
    max_events?: number | null;
    /**
     * The maximum age of a batch before it is flushed.
     *
     * @default 1
     */
    timeout_secs?: number | null;
  };
  /**
   * Transformations to prepare an event for serialization.
   *
   * @default {}
   */
  encoding?: CodecsEncodingTransformerTransformer;
  /**
   * Keeps endpoint to send logs to
   *
   * @default "http://localhost:8080/alerts/event/vectordev?provider_id=test"
   */
  endpoint?: string;
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `mezmo` (formerly `logdna`) sink.
 */
export interface VectorSinksMezmoMezmoConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * The Ingestion API key.
   */
  api_key: VectorCommonSensitiveStringSensitiveString;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: VectorSinksUtilBatchBatchConfigVectorSinksUtilBatchRealtimeSizeBasedDefaultBatchSettings;
  /**
   * The default app that is set for events that do not contain a `file` or `app` field.
   *
   * @default "vector"
   */
  default_app?: string;
  /**
   * The default environment that is set for events that do not contain an `env` field.
   *
   * @default "production"
   */
  default_env?: string;
  /**
   * Transformations to prepare an event for serialization.
   *
   * @default {}
   */
  encoding?: CodecsEncodingTransformerTransformer;
  /**
   * Both IP address and hostname are accepted formats.
   *
   * @default "https://logs.mezmo.com/"
   */
  endpoint?: VectorSinksUtilUriUriSerde;
  /**
   * The hostname that is attached to each batch of events.
   */
  hostname: VectorTemplateTemplate;
  /**
   * The IP address that is attached to each batch of events.
   */
  ip?: string | null;
  /**
   * The MAC address that is attached to each batch of events.
   */
  mac?: string | null;
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  /**
   * The tags that are attached to each batch of events.
   */
  tags?: VectorTemplateTemplate[] | null;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `loki` sink.
 */
export interface VectorSinksLokiConfigLokiConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  auth?: CoreOptionOptionVectorHttpAuth;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: {
    /**
     * The maximum size of a batch that is processed by a sink.
     *
     * This is based on the uncompressed size of the batched events, before they are
     * serialized or compressed.
     *
     * @default 1000000
     */
    max_bytes?: number | null;
    /**
     * The maximum size of a batch before it is flushed.
     *
     * @default 100000
     */
    max_events?: number | null;
    /**
     * The maximum age of a batch before it is flushed.
     *
     * @default 1
     */
    timeout_secs?: number | null;
  };
  /**
   * Compression configuration.
   * Snappy compression implies sending push requests as Protocol Buffers.
   *
   * @default "snappy"
   */
  compression?: VectorSinksUtilBufferCompressionCompression;
  /**
   * Encoding configuration.
   * Configures how events are encoded into raw bytes.
   * The selected encoding also determines which input types (logs, metrics, traces) are supported.
   */
  encoding: CodecsEncodingConfigEncodingConfig;
  /**
   * The `path` value is appended to this.
   */
  endpoint: VectorSinksUtilUriUriSerde;
  labels?: ASetOfLabelsThatAreAttachedToEachBatchOfEvents;
  /**
   * @default "accept"
   */
  out_of_order_action?: OutOfOrderEventBehavior;
  /**
   * The path to use in the URL of the Loki instance.
   *
   * @default "/loki/api/v1/push"
   */
  path?: string;
  /**
   * Whether or not to delete fields from the event when they are used as labels.
   *
   * @default false
   */
  remove_label_fields?: boolean;
  /**
   * Whether or not to delete fields from the event when they are used in structured metadata.
   *
   * @default false
   */
  remove_structured_metadata_fields?: boolean;
  /**
   * Whether or not to remove the timestamp from the event payload.
   *
   * The timestamp is still sent as event metadata for Loki to use for indexing.
   *
   * @default true
   */
  remove_timestamp?: boolean;
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  /**
   * @default {}
   */
  structured_metadata?: StructuredMetadataThatIsAttachedToEachBatchOfEvents;
  /**
   * When running Loki locally, a tenant ID is not required.
   *
   * [tenant_id]: https://grafana.com/docs/loki/latest/operations/multi-tenancy/
   */
  tenant_id?: CoreOptionOptionVectorTemplateTemplate;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
}
/**
 * Both keys and values are templateable, which enables you to attach dynamic labels to events.
 *
 * Valid label keys include `*`, and prefixes ending with `*`, to allow for the expansion of
 * objects into multiple labels. See [Label expansion][label_expansion] for more information.
 *
 * Note: If the set of labels has high cardinality, this can cause drastic performance issues
 * with Loki. To prevent this from happening, reduce the number of unique label keys and
 * values.
 *
 * [label_expansion]: https://vector.dev/docs/reference/configuration/sinks/loki/#label-expansion
 */
export interface ASetOfLabelsThatAreAttachedToEachBatchOfEvents {
  [k: string]: VectorTemplateTemplate | undefined;
}
/**
 * Both keys and values are templateable, which enables you to attach dynamic structured metadata to events.
 *
 * Valid metadata keys include `*`, and prefixes ending with `*`, to allow for the expansion of
 * objects into multiple metadata entries. This follows the same logic as [Label expansion][label_expansion].
 *
 * [label_expansion]: https://vector.dev/docs/reference/configuration/sinks/loki/#label-expansion
 */
export interface StructuredMetadataThatIsAttachedToEachBatchOfEvents {
  [k: string]: VectorTemplateTemplate | undefined;
}
/**
 * Shared MQTT configuration for sources and sinks.
 */
export interface VectorCommonMqttMqttCommonConfig {
  /**
   * MQTT client ID.
   *
   * @default null
   */
  client_id?: string | null;
  /**
   * MQTT server address (The broker’s domain name or IP address).
   */
  host: string;
  /**
   * Connection keep-alive interval.
   *
   * @default 60
   */
  keep_alive?: number;
  /**
   * Maximum packet size
   *
   * @default 10240
   */
  max_packet_size?: number;
  /**
   * MQTT password.
   *
   * @default null
   */
  password?: string | null;
  /**
   * TCP port of the MQTT server to connect to.
   *
   * @default 1883
   */
  port?: number;
  /**
   * TLS configuration.
   */
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsEnableableConfig;
  /**
   * MQTT username.
   *
   * @default null
   */
  user?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `nats` sink.
 */
export interface VectorSinksNatsConfigNatsSinkConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  auth?: CoreOptionOptionVectorNatsNatsAuthConfig;
  /**
   * A NATS [name][nats_connection_name] assigned to the NATS connection.
   *
   * [nats_connection_name]: https://docs.nats.io/using-nats/developer/connecting/name
   *
   * @default "vector"
   */
  connection_name?: string;
  /**
   * Encoding configuration.
   * Configures how events are encoded into raw bytes.
   * The selected encoding also determines which input types (logs, metrics, traces) are supported.
   */
  encoding: CodecsEncodingConfigEncodingConfig;
  /**
   * @default {"enabled":false,"headers":null}
   */
  jetstream?: SendMessagesUsingJetstreamJetstream;
  request?: MiddlewareSettingsForOutboundRequests;
  /**
   * [nats_subject]: https://docs.nats.io/nats-concepts/subjects
   */
  subject: VectorTemplateTemplate;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsEnableableConfig;
  /**
   * The NATS [URL][nats_url] to connect to.
   *
   * The URL must take the form of `nats://server:port`.
   * If the port is not specified it defaults to 4222.
   *
   * [nats_url]: https://docs.nats.io/using-nats/developer/connecting#nats-url
   */
  url: string;
  [k: string]: unknown | undefined;
}
/**
 * Username and password configuration.
 */
export interface VectorNatsNatsAuthUserPassword {
  /**
   * Password.
   */
  password: VectorCommonSensitiveStringSensitiveString;
  /**
   * Username.
   */
  user: string;
}
/**
 * Token configuration.
 */
export interface VectorNatsNatsAuthToken {
  /**
   * Token.
   */
  value: VectorCommonSensitiveStringSensitiveString;
}
/**
 * Credentials file configuration.
 */
export interface VectorNatsNatsAuthCredentialsFile {
  /**
   * Path to credentials file.
   */
  path: string;
}
/**
 * NKeys configuration.
 */
export interface VectorNatsNatsAuthNKey {
  /**
   * User.
   *
   * Conceptually, this is equivalent to a public key.
   */
  nkey: string;
  /**
   * Conceptually, this is equivalent to a private key.
   */
  seed: string;
}
/**
 * If set, the `subject` must belong to an existing JetStream stream.
 *
 * [jetstream]: https://docs.nats.io/nats-concepts/jetstream
 */
export interface SendMessagesUsingJetstreamJetstream {
  /**
   * Whether to enable Jetstream.
   *
   * @default false
   */
  enabled?: boolean;
  /**
   * A map of NATS headers to be included in each message.
   *
   * @default null
   */
  headers?:
    | null
    /**
     * A set of NATS headers that can be added to each message.
     */
    | {
        /**
         * Can be a template that references fields in the event, e.g., `{{ event_id }}`.
         */
        message_id?: CoreOptionOptionVectorTemplateTemplate;
        unevaluatedProperties?: never;
        [k: string]: unknown | undefined;
      };
}
/**
 * Configuration for the `new_relic` sink.
 */
export interface VectorSinksNewRelicConfigNewRelicConfig {
  /**
   * The New Relic account ID.
   */
  account_id: VectorCommonSensitiveStringSensitiveString;
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * New Relic API endpoint.
   */
  api:
    /**
     * Events API.
     */
    | 'events'
    /**
     * Metrics API.
     */
    | 'metrics'
    /**
     * Logs API.
     */
    | 'logs';
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: {
    /**
     * The maximum size of a batch that is processed by a sink.
     *
     * This is based on the uncompressed size of the batched events, before they are
     * serialized or compressed.
     *
     * @default 1000000
     */
    max_bytes?: number | null;
    /**
     * The maximum size of a batch before it is flushed.
     *
     * @default 100
     */
    max_events?: number | null;
    /**
     * The maximum age of a batch before it is flushed.
     *
     * @default 1
     */
    timeout_secs?: number | null;
    [k: string]: unknown | undefined;
  };
  /**
   * All compression algorithms use the default compression level unless otherwise specified.
   *
   * @default "gzip"
   */
  compression?: VectorSinksUtilBufferCompressionCompression;
  /**
   * Transformations to prepare an event for serialization.
   *
   * @default {}
   */
  encoding?: CodecsEncodingTransformerTransformer;
  /**
   * A valid New Relic license key.
   */
  license_key: VectorCommonSensitiveStringSensitiveString;
  /**
   * New Relic region.
   */
  region?:
    | null
    /**
     * US region.
     */
    | 'us'
    /**
     * EU region.
     */
    | 'eu';
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `OpenTelemetry` sink.
 */
export interface VectorSinksOpentelemetryOpenTelemetryConfig {
  /**
   * Protocol configuration
   */
  protocol: VectorSinksHttpConfigHttpSinkConfig & {
    /**
     * Send data over HTTP.
     */
    type: 'http';
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `papertrail` sink.
 */
export interface VectorSinksPapertrailPapertrailConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Encoding configuration.
   * Configures how events are encoded into raw bytes.
   * The selected encoding also determines which input types (logs, metrics, traces) are supported.
   */
  encoding: CodecsEncodingConfigEncodingConfig;
  /**
   * The TCP endpoint to send logs to.
   */
  endpoint: VectorSinksUtilUriUriSerde;
  keepalive?: CoreOptionOptionVectorCoreTcpTcpKeepaliveConfig;
  /**
   * The value to use as the `process` in Papertrail.
   *
   * @default "vector"
   */
  process?: VectorTemplateTemplate;
  /**
   * Configures the send buffer size using the `SO_SNDBUF` option on the socket.
   */
  send_buffer_bytes?: number | null;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsEnableableConfig;
  [k: string]: unknown | undefined;
}
/**
 * TCP keepalive settings for socket-based components.
 */
export interface VectorCoreTcpTcpKeepaliveConfig {
  /**
   * The time to wait before starting to send TCP keepalive probes on an idle connection.
   */
  time_secs?: number | null;
}
/**
 * Configuration for the `postgres` sink.
 */
export interface VectorSinksPostgresConfigPostgresConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Note that as PostgreSQL's `jsonb_populate_recordset` function is used to insert events,
   * a single event in the batch can make the whole batch to fail. For example, if a single event within the batch triggers
   * a unique constraint violation in the destination table, the whole event batch will fail.
   *
   * As a workaround, [triggers](https://www.postgresql.org/docs/current/sql-createtrigger.html) on constraint violations
   * can be defined at a database level to change the behavior of the insert operation on specific tables.
   * Alternatively, setting `max_events` batch setting to `1` will make each event to be inserted independently,
   * so events that trigger a constraint violation will not affect the rest of the events.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: VectorSinksUtilBatchBatchConfigVectorSinksUtilBatchRealtimeSizeBasedDefaultBatchSettings;
  /**
   * The PostgreSQL server connection string. It can contain the username and password.
   * See [PostgreSQL documentation](https://www.postgresql.org/docs/current/libpq-connect.html#LIBPQ-CONNSTRING) about connection strings for more information
   * about valid formats and options that can be used.
   */
  endpoint: string;
  /**
   * The postgres connection pool size. See [this](https://docs.rs/sqlx/latest/sqlx/struct.Pool.html#why-use-a-pool) for more
   * information about why a connection pool should be used.
   *
   * @default 5
   */
  pool_size?: number;
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  /**
   * The table that data is inserted into. This table parameter is vulnerable
   * to SQL injection attacks as Vector does not validate or sanitize it, you must not use untrusted input.
   * This parameter will be directly interpolated in the SQL query statement,
   * as table names as parameters in prepared statements are not allowed in PostgreSQL.
   */
  table: string;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `prometheus_exporter` sink.
 */
export interface VectorSinksPrometheusExporterPrometheusExporterConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * The metrics are exposed at the typical Prometheus exporter path, `/metrics`.
   *
   * @default "0.0.0.0:9598"
   */
  address?: StdlibSocketAddr;
  auth?: CoreOptionOptionVectorHttpAuth;
  /**
   * Default buckets to use for aggregating [distribution][dist_metric_docs] metrics into histograms.
   *
   * [dist_metric_docs]: https://vector.dev/docs/architecture/data-model/metric/#distribution
   *
   * @default [0.005,0.01,0.025,0.05,0.1,0.25,0.5,1,2.5,5,10]
   */
  buckets?: number[];
  /**
   * The default namespace for any metrics sent.
   *
   * This namespace is only used if a metric has no existing namespace. When a namespace is
   * present, it is used as a prefix to the metric name, and separated with an underscore (`_`).
   *
   * It should follow the Prometheus [naming conventions][prom_naming_docs].
   *
   * [prom_naming_docs]: https://prometheus.io/docs/practices/naming/#metric-names
   */
  default_namespace?: string | null;
  /**
   * Whether or not to render [distributions][dist_metric_docs] as an [aggregated histogram][prom_agg_hist_docs] or  [aggregated summary][prom_agg_summ_docs].
   *
   * While distributions as a lossless way to represent a set of samples for a
   * metric is supported, Prometheus clients (the application being scraped, which is this sink) must
   * aggregate locally into either an aggregated histogram or aggregated summary.
   *
   * [dist_metric_docs]: https://vector.dev/docs/architecture/data-model/metric/#distribution
   * [prom_agg_hist_docs]: https://prometheus.io/docs/concepts/metric_types/#histogram
   * [prom_agg_summ_docs]: https://prometheus.io/docs/concepts/metric_types/#summary
   *
   * @default false
   */
  distributions_as_summaries?: boolean;
  /**
   * On the flush interval, if a metric has not been seen since the last flush interval, it is
   * considered expired and is removed.
   *
   * Be sure to configure this value higher than your client’s scrape interval.
   *
   * @default 60
   */
  flush_period_secs?: SerdeWithDurationSeconds;
  /**
   * Quantiles to use for aggregating [distribution][dist_metric_docs] metrics into a summary.
   *
   * [dist_metric_docs]: https://vector.dev/docs/architecture/data-model/metric/#distribution
   *
   * @default [0.5,0.75,0.9,0.95,0.99]
   */
  quantiles?: number[];
  /**
   * Suppresses timestamps on the Prometheus output.
   *
   * This can sometimes be useful when the source of metrics leads to their timestamps being too
   * far in the past for Prometheus to allow them, such as when aggregating metrics over long
   * time periods, or when replaying old metrics from a disk buffer.
   *
   * @default false
   */
  suppress_timestamp?: boolean;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsEnableableConfig;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `prometheus_remote_write` sink.
 */
export interface VectorSinksPrometheusRemoteWriteConfigRemoteWriteConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Authentication strategies.
   */
  auth?:
    | null
    /**
     * HTTP Basic Authentication.
     */
    | {
        /**
         * Basic authentication password.
         */
        password: string;
        /**
         * HTTP Basic Authentication.
         */
        strategy: 'basic';
        /**
         * Basic authentication username.
         */
        user: string;
        [k: string]: unknown | undefined;
      }
    | AuthBearerAuthentication
    /**
     * Authenticate using a fixed access key and secret pair.
     */
    | ((
        | {
            /**
             * The AWS access key ID.
             */
            access_key_id: VectorCommonSensitiveStringSensitiveString;
            /**
             * The ARN of an [IAM role][iam_role] to assume.
             *
             * [iam_role]: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
             */
            assume_role?: string | null;
            /**
             * The optional unique external ID in conjunction with role to assume.
             *
             * [external_id]: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-user_externalid.html
             */
            external_id?: string | null;
            /**
             * The [AWS region][aws_region] to send STS requests to.
             *
             * If not set, this will default to the configured region
             * for the service itself.
             *
             * [aws_region]: https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints
             */
            region?: string | null;
            /**
             * The AWS secret access key.
             */
            secret_access_key: VectorCommonSensitiveStringSensitiveString;
            /**
             * The optional [RoleSessionName][role_session_name] is a unique session identifier for your assumed role.
             *
             * Should be unique per principal or reason.
             * If not set, the session name is autogenerated like assume-role-provider-1736428351340
             *
             * [role_session_name]: https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html
             */
            session_name?: string | null;
            /**
             * The AWS session token.
             * See [AWS temporary credentials](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html)
             */
            session_token?: CoreOptionOptionVectorCommonSensitiveStringSensitiveString;
            [k: string]: unknown | undefined;
          }
        | AuthenticateUsingCredentialsStoredInAFile
        /**
         * Assume the given role ARN.
         */
        | {
            /**
             * The ARN of an [IAM role][iam_role] to assume.
             *
             * [iam_role]: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
             */
            assume_role: string;
            /**
             * The optional unique external ID in conjunction with role to assume.
             *
             * [external_id]: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-user_externalid.html
             */
            external_id?: string | null;
            /**
             * Configuration for authenticating with AWS through IMDS.
             *
             * @default {"max_attempts":4,"connect_timeout_seconds":1,"read_timeout_seconds":1}
             */
            imds?: VectorAwsAuthImdsAuthentication;
            /**
             * Timeout for assuming the role, in seconds.
             *
             * Relevant when the default credentials chain or `assume_role` is used.
             */
            load_timeout_secs?: number | null;
            /**
             * The [AWS region][aws_region] to send STS requests to.
             *
             * If not set, this defaults to the configured region
             * for the service itself.
             *
             * [aws_region]: https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints
             */
            region?: string | null;
            /**
             * The optional [RoleSessionName][role_session_name] is a unique session identifier for your assumed role.
             *
             * Should be unique per principal or reason.
             * If not set, the session name is autogenerated like assume-role-provider-1736428351340
             *
             * [role_session_name]: https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html
             */
            session_name?: string | null;
            [k: string]: unknown | undefined;
          }
        /**
         * Default authentication strategy which tries a variety of substrategies in sequential order.
         */
        | {
            /**
             * Configuration for authenticating with AWS through IMDS.
             *
             * @default {"max_attempts":4,"connect_timeout_seconds":1,"read_timeout_seconds":1}
             */
            imds?: VectorAwsAuthImdsAuthentication;
            /**
             * Timeout for successfully loading any credentials, in seconds.
             *
             * Relevant when the default credentials chain or `assume_role` is used.
             */
            load_timeout_secs?: number | null;
            /**
             * The [AWS region][aws_region] to send STS requests to.
             *
             * If not set, this defaults to the configured region
             * for the service itself.
             *
             * [aws_region]: https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints
             */
            region?: string | null;
            [k: string]: unknown | undefined;
          }
      ) & {
        /**
         * Amazon Prometheus Service-specific authentication.
         */
        strategy: 'aws';
        [k: string]: unknown | undefined;
      });
  aws?: CoreOptionOptionVectorAwsRegionRegionOrEndpoint;
  /**
   * The batch config for remote write.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null,"aggregate":true}
   */
  batch?: {
    /**
     * Whether or not to aggregate metrics within a batch.
     *
     * @default true
     */
    aggregate?: boolean;
    [k: string]: unknown | undefined;
  } & /**
   * Event batching behavior.
   */
  {
    /**
     * The maximum size of a batch that is processed by a sink.
     *
     * This is based on the uncompressed size of the batched events, before they are
     * serialized or compressed.
     *
     * @default null
     */
    max_bytes?: number | null;
    /**
     * The maximum size of a batch before it is flushed.
     *
     * @default 1000
     */
    max_events?: number | null;
    /**
     * The maximum age of a batch before it is flushed.
     *
     * @default 1
     */
    timeout_secs?: number | null;
    [k: string]: unknown | undefined;
  };
  /**
   * Default buckets to use for aggregating [distribution][dist_metric_docs] metrics into histograms.
   *
   * [dist_metric_docs]: https://vector.dev/docs/architecture/data-model/metric/#distribution
   *
   * @default [0.005,0.01,0.025,0.05,0.1,0.25,0.5,1,2.5,5,10]
   */
  buckets?: number[];
  /**
   * All compression algorithms use the default compression level unless otherwise specified.
   *
   * @default "snappy"
   */
  compression?: VectorSinksUtilBufferCompressionCompression;
  /**
   * The default namespace for any metrics sent.
   *
   * This namespace is only used if a metric has no existing namespace. When a namespace is
   * present, it is used as a prefix to the metric name, and separated with an underscore (`_`).
   *
   * It should follow the Prometheus [naming conventions][prom_naming_docs].
   *
   * [prom_naming_docs]: https://prometheus.io/docs/practices/naming/#metric-names
   */
  default_namespace?: string | null;
  /**
   * The endpoint to send data to.
   *
   * The endpoint should include the scheme and the path to write to.
   */
  endpoint: string;
  /**
   * The amount of time, in seconds, that incremental metrics will persist in the internal metrics cache
   * after having not been updated before they expire and are removed.
   *
   * If unset, sending unique incremental metrics to this sink will cause indefinite memory growth.
   */
  expire_metrics_secs?: number | null;
  /**
   * Quantiles to use for aggregating [distribution][dist_metric_docs] metrics into a summary.
   *
   * [dist_metric_docs]: https://vector.dev/docs/architecture/data-model/metric/#distribution
   *
   * @default [0.5,0.75,0.9,0.95,0.99]
   */
  quantiles?: number[];
  /**
   * Outbound HTTP request settings for the Prometheus remote write sink.
   */
  request?: {
    /**
     * @default {}
     */
    headers?: AdditionalHTTPHeadersToAddToEveryHTTPRequest;
    [k: string]: unknown | undefined;
  } & RequestMiddlewareSettingsForOutboundRequests;
  /**
   * If set, a header named `X-Scope-OrgID` is added to outgoing requests with the value of this setting.
   *
   * This may be used by Cortex or other remote services to identify the tenant making the request.
   *
   * @default null
   */
  tenant_id?: CoreOptionOptionVectorTemplateTemplate;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
}
/**
 * A bearer token (OAuth2, JWT, etc) is passed as-is.
 */
export interface AuthBearerAuthentication {
  /**
   * Bearer authentication.
   *
   * A bearer token (OAuth2, JWT, etc) is passed as-is.
   */
  strategy: 'bearer';
  /**
   * The bearer token to send.
   */
  token: VectorCommonSensitiveStringSensitiveString;
  [k: string]: unknown | undefined;
}
/**
 * Values are applied verbatim; template expansion is not supported.
 */
export interface AdditionalHTTPHeadersToAddToEveryHTTPRequest {
  [k: string]: string | undefined;
}
/**
 * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
 *
 * Note that the retry backoff policy follows the Fibonacci sequence.
 */
export interface RequestMiddlewareSettingsForOutboundRequests {
  /**
   * These parameters typically do not require changes from the default, and incorrect values can lead to meta-stable or
   * unstable performance and sink behavior. Proceed with caution.
   */
  adaptive_concurrency?: ConfigurationOfAdaptiveConcurrencyParameters;
  /**
   * Configuration for outbound request concurrency.
   *
   * This can be set either to one of the below enum values or to a positive integer, which denotes
   * a fixed concurrency limit.
   *
   * @default "adaptive"
   */
  concurrency?: VectorSinksUtilServiceConcurrencyConcurrency;
  /**
   * The time window used for the `rate_limit_num` option.
   *
   * @default 1
   */
  rate_limit_duration_secs?: number;
  /**
   * The maximum number of requests allowed within the `rate_limit_duration_secs` time window.
   */
  rate_limit_num?: number;
  /**
   * The maximum number of retries to make for failed requests.
   */
  retry_attempts?: number;
  /**
   * The amount of time to wait before attempting the first retry for a failed request.
   *
   * After the first retry has failed, the Fibonacci sequence is used to select future backoffs.
   *
   * @default 1
   */
  retry_initial_backoff_secs?: number;
  /**
   * The jitter mode to use for retry backoff behavior.
   *
   * @default "Full"
   */
  retry_jitter_mode?: VectorSinksUtilRetriesJitterMode;
  /**
   * The maximum amount of time to wait between retries.
   *
   * @default 30
   */
  retry_max_duration_secs?: number;
  /**
   * The time a request can take before being aborted.
   *
   * Datadog highly recommends that you do not lower this value below the service's internal timeout, as this could
   * create orphaned requests, pile on retries, and result in duplicate data downstream.
   *
   * @default 60
   */
  timeout_secs?: number;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `pulsar` sink.
 */
export interface VectorSinksPulsarConfigPulsarSinkConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Authentication configuration.
   */
  auth?:
    | null
    /**
     * Authentication configuration.
     */
    | {
        /**
         * Basic authentication name/username.
         *
         * This can be used either for basic authentication (username/password) or JWT authentication.
         * When used for JWT, the value should be `token`.
         */
        name?: string | null;
        /**
         * OAuth2-specific authentication configuration.
         */
        oauth2?:
          | null
          /**
           * OAuth2-specific authentication configuration.
           */
          | {
              /**
               * The OAuth2 audience.
               */
              audience?: string | null;
              /**
               * The credentials URL.
               *
               * A data URL is also supported.
               */
              credentials_url: string;
              /**
               * The issuer URL.
               */
              issuer_url: string;
              /**
               * The OAuth2 scope.
               */
              scope?: string | null;
            };
        /**
         * This can be used either for basic authentication (username/password) or JWT authentication.
         * When used for JWT, the value should be the signed JWT, in the compact representation.
         */
        token?: CoreOptionOptionVectorCommonSensitiveStringSensitiveString;
      };
  /**
   * Event batching behavior.
   *
   * @default {"max_events":null,"max_bytes":null}
   */
  batch?: {
    /**
     * The maximum size of a batch before it is flushed.
     */
    max_bytes?: number | null;
    /**
     * The maximum amount of events in a batch before it is flushed.
     *
     * Note this is an unsigned 32 bit integer which is a smaller capacity than
     * many of the other sink batch settings.
     */
    max_events?: number | null;
  };
  /**
   * Supported compression types for Pulsar.
   *
   * @default "none"
   */
  compression?:
    /**
     * No compression.
     */
    | 'none'
    /**
     * LZ4.
     */
    | 'lz4'
    /**
     * Zlib.
     */
    | 'zlib'
    /**
     * Zstandard.
     */
    | 'zstd'
    /**
     * Snappy.
     */
    | 'snappy';
  /**
   * Custom connection retry options configuration for the Pulsar client.
   *
   * @default null
   */
  connection_retry_options?:
    | null
    /**
     * Custom connection retry options configuration for the Pulsar client.
     */
    | {
        /**
         * Time limit to establish a connection.
         */
        connection_timeout_secs?: number | null;
        /**
         * Keep-alive interval for each broker connection.
         */
        keep_alive_secs?: number | null;
        /**
         * Maximum delay between reconnection retries.
         */
        max_backoff_secs?: number | null;
        /**
         * Maximum number of connection retries.
         */
        max_retries?: number | null;
        /**
         * Minimum delay between connection retries.
         */
        min_backoff_ms?: number | null;
      };
  /**
   * Encoding configuration.
   * Configures how events are encoded into raw bytes.
   * The selected encoding also determines which input types (logs, metrics, traces) are supported.
   */
  encoding: CodecsEncodingConfigEncodingConfig;
  /**
   * The endpoint to which the Pulsar client should connect to.
   *
   * The endpoint should specify the pulsar protocol and port.
   */
  endpoint: string;
  /**
   * If the field does not exist in the log event or metric tags, a blank value will be used.
   *
   * If omitted, the key is not sent.
   *
   * Pulsar uses a hash of the key to choose the topic-partition or uses round-robin if the record has no key.
   */
  partition_key_field?: CoreOptionOptionVectorLookupLookupV2OptionalPathOptionalTargetPath;
  /**
   * The name of the producer. If not specified, the default name assigned by Pulsar is used.
   */
  producer_name?: string | null;
  /**
   * If omitted, no properties will be written.
   */
  properties_key?: CoreOptionOptionVectorLookupLookupV2OptionalPathOptionalTargetPath;
  /**
   * TLS options configuration for the Pulsar client.
   *
   * @default null
   */
  tls?:
    | null
    /**
     * TLS options configuration for the Pulsar client.
     */
    | {
        /**
         * File path containing a list of PEM encoded certificates.
         */
        ca_file: string;
        /**
         * Enables certificate verification.
         *
         * Do NOT set this to `false` unless you understand the risks of not verifying the validity of certificates.
         */
        verify_certificate?: boolean | null;
        /**
         * Whether hostname verification is enabled when verify_certificate is false.
         *
         * Set to true if not specified.
         */
        verify_hostname?: boolean | null;
      };
  /**
   * The Pulsar topic name to write events to.
   */
  topic: VectorTemplateTemplate;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `redis` sink.
 */
export interface VectorSinksRedisConfigRedisSinkConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: {
    /**
     * The maximum size of a batch that is processed by a sink.
     *
     * This is based on the uncompressed size of the batched events, before they are
     * serialized or compressed.
     *
     * @default null
     */
    max_bytes?: number | null;
    /**
     * The maximum size of a batch before it is flushed.
     *
     * @default 1
     */
    max_events?: number | null;
    /**
     * The maximum age of a batch before it is flushed.
     *
     * @default 1
     */
    timeout_secs?: number | null;
  };
  /**
   * Redis data type to store messages in.
   *
   * @default "list"
   */
  data_type?: TheRedisListType | TheRedisSortedSetType | TheRedisChannelType;
  /**
   * Encoding configuration.
   * Configures how events are encoded into raw bytes.
   * The selected encoding also determines which input types (logs, metrics, traces) are supported.
   */
  encoding: CodecsEncodingConfigEncodingConfig;
  /**
   * The URL _must_ take the form of `protocol://server:port/db` where the protocol can either be
   * `redis` or `rediss` for connections secured via TLS.
   */
  endpoint: VectorSerdeOneOrManyAllocStringString;
  /**
   * The Redis key to publish messages to.
   */
  key: VectorTemplateTemplate;
  /**
   * List-specific options.
   */
  list_option?:
    | null
    /**
     * List-specific options.
     */
    | {
        /**
         * The method to use for pushing messages into a `list`.
         */
        method: UseTheRpushMethod | UseTheLpushMethod;
      };
  request?: MiddlewareSettingsForOutboundRequests;
  /**
   * Controls how Redis Sentinel will connect to the servers belonging to it.
   *
   * @default null
   */
  sentinel_connect?:
    | null
    /**
     * Controls how Redis Sentinel will connect to the servers belonging to it.
     */
    | {
        /**
         * Connection independent information used to establish a connection
         * to a redis instance sentinel owns.
         *
         * @default null
         */
        connections?:
          | null
          /**
           * Connection independent information used to establish a connection
           * to a redis instance sentinel owns.
           */
          | {
              /**
               * The database number to use. Usually `0`.
               */
              db: number;
              /**
               * Optionally, the password to connection with.
               */
              password?: string | null;
              /**
               * The version of RESP to use.
               */
              protocol:
                | UseRESP2
                /**
                 * Use RESP3.
                 */
                | 'RESP3';
              /**
               * Optionally, the username to connection with.
               */
              username?: string | null;
            };
        /**
         * How/if TLS should be established.
         *
         * @default "none"
         */
        tls?:
          | DonTUseTLS
          /**
           * Enable TLS with certificate verification.
           */
          | 'secure'
          /**
           * Enable TLS without certificate verification.
           */
          | 'insecure';
      };
  /**
   * The service name to use for sentinel.
   *
   * If this is specified, `endpoint` will be used to reach sentinel instances instead of a
   * redis instance.
   */
  sentinel_service?: string | null;
  /**
   * Sorted Set-specific options
   */
  sorted_set_option?:
    | null
    /**
     * Sorted Set-specific options
     */
    | {
        /**
         * The method to use for pushing messages into a `sorted set`.
         */
        method?: null | UseTheZaddMethod;
        /**
         * Examples:
         * - `%s`
         * - `%Y%m%d%H%M%S`
         */
        score?: CoreOptionOptionVectorTemplateUnsignedIntTemplate;
      };
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `sematext_logs` sink.
 */
export interface VectorSinksSematextLogsSematextLogsConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: VectorSinksUtilBatchBatchConfigVectorSinksUtilBatchRealtimeSizeBasedDefaultBatchSettings;
  /**
   * Transformations to prepare an event for serialization.
   *
   * @default {}
   */
  encoding?: CodecsEncodingTransformerTransformer;
  /**
   * The endpoint to send data to.
   *
   * Setting this option overrides the `region` option.
   */
  endpoint?: string | null;
  /**
   * The Sematext region to send data to.
   *
   * @default "us"
   */
  region?: VectorSinksSematextRegion;
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  /**
   * The token that is used to write to Sematext.
   */
  token: VectorCommonSensitiveStringSensitiveString;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `sematext_metrics` sink.
 */
export interface VectorSinksSematextMetricsSematextMetricsConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: {
    /**
     * The maximum size of a batch that is processed by a sink.
     *
     * This is based on the uncompressed size of the batched events, before they are
     * serialized or compressed.
     *
     * @default null
     */
    max_bytes?: number | null;
    /**
     * The maximum size of a batch before it is flushed.
     *
     * @default 20
     */
    max_events?: number | null;
    /**
     * The maximum age of a batch before it is flushed.
     *
     * @default 1
     */
    timeout_secs?: number | null;
  };
  /**
   * Sets the default namespace for any metrics sent.
   *
   * This namespace is only used if a metric has no existing namespace. When a namespace is
   * present, it is used as a prefix to the metric name, and separated with a period (`.`).
   */
  default_namespace: string;
  /**
   * The endpoint to send data to.
   *
   * Setting this option overrides the `region` option.
   */
  endpoint?: string | null;
  /**
   * The Sematext region to send data to.
   *
   * @default "us"
   */
  region?: VectorSinksSematextRegion;
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  /**
   * The token that is used to write to Sematext.
   */
  token: VectorCommonSensitiveStringSensitiveString;
  [k: string]: unknown | undefined;
}
/**
 * A Unix Domain Socket sink.
 */
export interface VectorSinksUtilUnixUnixSinkConfig {
  /**
   * This should be an absolute path.
   */
  path: StdlibPathBuf;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `splunk_hec_logs` sink.
 */
export interface VectorSinksSplunkHecLogsConfigHecLogsSinkConfig {
  /**
   * Splunk HEC acknowledgement configuration.
   */
  acknowledgements?: VectorSinksSplunkHecCommonAcknowledgementsHecClientAcknowledgementsConfig;
  /**
   * Passes the `auto_extract_timestamp` option to Splunk.
   *
   * This option is only relevant to Splunk v8.x and above, and is only applied when
   * `endpoint_target` is set to `event`.
   *
   * Setting this to `true` causes Splunk to extract the timestamp from the message text
   * rather than use the timestamp embedded in the event. The timestamp must be in the format
   * `yyyy-mm-dd hh:mm:ss`.
   *
   * @default null
   */
  auto_extract_timestamp?: boolean | null;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: VectorSinksUtilBatchBatchConfigVectorSinksSplunkHecCommonUtilSplunkHecDefaultBatchSettings;
  /**
   * All compression algorithms use the default compression level unless otherwise specified.
   *
   * @default "none"
   */
  compression?: VectorSinksUtilBufferCompressionCompression;
  /**
   * If an event has a token set in its secrets (`splunk_hec_token`), it prevails over the one set here.
   */
  default_token: VectorCommonSensitiveStringSensitiveString;
  /**
   * Encoding configuration.
   * Configures how events are encoded into raw bytes.
   * The selected encoding also determines which input types (logs, metrics, traces) are supported.
   */
  encoding: CodecsEncodingConfigEncodingConfig;
  /**
   * The base URL of the Splunk instance.
   *
   * The scheme (`http` or `https`) must be specified. No path should be included since the paths defined
   * by the [`Splunk`][splunk] API are used.
   *
   * [splunk]: https://docs.splunk.com/Documentation/Splunk/8.0.0/Data/HECRESTendpoints
   */
  endpoint: string;
  /**
   * Splunk HEC endpoint configuration.
   *
   * @default "event"
   */
  endpoint_target?: EventsAreSentToTheRawEndpointRawEndpointDocs | EventsAreSentToTheEventEndpointEventEndpointDocs;
  /**
   * By default, the [global `log_schema.host_key` option][global_host_key] is used if log
   * events are Legacy namespaced, or the semantic meaning of "host" is used, if defined.
   *
   * [global_host_key]: https://vector.dev/docs/reference/configuration/global-options/#log_schema.host_key
   */
  host_key?: CoreOptionOptionVectorLookupLookupV2OptionalPathOptionalTargetPath;
  /**
   * If not specified, the default index defined within Splunk is used.
   */
  index?: CoreOptionOptionVectorTemplateTemplate;
  /**
   * @default []
   */
  indexed_fields?: FieldsToBeAddedToSplunkIndexSplunkFieldIndexDocs;
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  /**
   * This is typically the filename the logs originated from.
   *
   * If unset, the Splunk collector sets it.
   */
  source?: CoreOptionOptionVectorTemplateTemplate;
  /**
   * If unset, Splunk defaults to `httpevent`.
   */
  sourcetype?: CoreOptionOptionVectorTemplateTemplate;
  /**
   * By default, either the [global `log_schema.timestamp_key` option][global_timestamp_key] is used
   * if log events are Legacy namespaced, or the semantic meaning of "timestamp" is used, if defined.
   *
   * [global_timestamp_key]: https://vector.dev/docs/reference/configuration/global-options/#log_schema.timestamp_key
   */
  timestamp_key?: CoreOptionOptionVectorLookupLookupV2OptionalPathOptionalTargetPath;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
}
/**
 * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
 *
 * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
 */
export interface VectorSinksSplunkHecCommonAcknowledgementsHecClientAcknowledgementsConfigControlsHowAcknowledgementsAreHandledForThisSink {
  /**
   * Controls whether or not end-to-end acknowledgements are enabled.
   *
   * When enabled for a sink, any source that supports end-to-end
   * acknowledgements that is connected to that sink waits for events
   * to be acknowledged by **all connected sinks** before acknowledging them at the source.
   *
   * Enabling or disabling acknowledgements at the sink level takes precedence over any global
   * [`acknowledgements`][global_acks] configuration.
   *
   * [global_acks]: https://vector.dev/docs/reference/configuration/global-options/#acknowledgements
   */
  enabled?: boolean | null;
  [k: string]: unknown | undefined;
}
/**
 * Configuration of the `splunk_hec_metrics` sink.
 */
export interface VectorSinksSplunkHecMetricsConfigHecMetricsSinkConfig {
  /**
   * Splunk HEC acknowledgement configuration.
   */
  acknowledgements?: VectorSinksSplunkHecCommonAcknowledgementsHecClientAcknowledgementsConfig;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: VectorSinksUtilBatchBatchConfigVectorSinksSplunkHecCommonUtilSplunkHecDefaultBatchSettings;
  /**
   * All compression algorithms use the default compression level unless otherwise specified.
   *
   * @default "none"
   */
  compression?: VectorSinksUtilBufferCompressionCompression;
  /**
   * Sets the default namespace for any metrics sent.
   *
   * This namespace is only used if a metric has no existing namespace. When a namespace is
   * present, it is used as a prefix to the metric name, and separated with a period (`.`).
   */
  default_namespace?: string | null;
  /**
   * If an event has a token set in its metadata, it prevails over the one set here.
   */
  default_token: VectorCommonSensitiveStringSensitiveString;
  /**
   * The base URL of the Splunk instance.
   *
   * The scheme (`http` or `https`) must be specified. No path should be included since the paths defined
   * by the [`Splunk`][splunk] API are used.
   *
   * [splunk]: https://docs.splunk.com/Documentation/Splunk/8.0.0/Data/HECRESTendpoints
   */
  endpoint: string;
  /**
   * By default, the [global `log_schema.host_key` option][global_host_key] is used.
   *
   * [global_host_key]: https://vector.dev/docs/reference/configuration/global-options/#log_schema.host_key
   *
   * @default "host"
   */
  host_key?: VectorLookupLookupV2OptionalPathOptionalValuePath;
  /**
   * If not specified, the default index defined within Splunk is used.
   */
  index?: CoreOptionOptionVectorTemplateTemplate;
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  /**
   * This is typically the filename the logs originated from.
   *
   * If unset, the Splunk collector sets it.
   */
  source?: CoreOptionOptionVectorTemplateTemplate;
  /**
   * If unset, Splunk defaults to `httpevent`.
   */
  sourcetype?: CoreOptionOptionVectorTemplateTemplate;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `unit_test` sink.
 */
export interface VectorConfigUnitTestUnitTestComponentsUnitTestSinkConfig {
  /**
   * Name of the test that this sink is being used for.
   */
  test_name: string;
  /**
   * List of names of the transform/branch associated with this sink.
   */
  transform_ids: string[];
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `unit_test_stream` sink.
 */
export interface VectorConfigUnitTestUnitTestComponentsUnitTestStreamSinkConfig {
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `vector` sink.
 */
export interface VectorSinksVectorConfigVectorConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * The downstream Vector address to which to connect.
   *
   * Both IP address and hostname are accepted formats.
   *
   * The address _must_ include a port.
   */
  address: string;
  /**
   * Event batching behavior.
   *
   * @default {"max_bytes":null,"max_events":null,"timeout_secs":null}
   */
  batch?: {
    /**
     * The maximum size of a batch that is processed by a sink.
     *
     * This is based on the uncompressed size of the batched events, before they are
     * serialized or compressed.
     *
     * @default null
     */
    max_bytes?: number | null;
    /**
     * The maximum size of a batch before it is flushed.
     *
     * @default 1000
     */
    max_events?: number | null;
    /**
     * The maximum age of a batch before it is flushed.
     *
     * @default 1
     */
    timeout_secs?: number | null;
  };
  /**
   * Whether or not to compress requests.
   *
   * If set to `true`, requests are compressed with [`gzip`][gzip_docs].
   *
   * [gzip_docs]: https://www.gzip.org/
   *
   * @default false
   */
  compression?: boolean;
  /**
   * Various settings can be configured, such as concurrency and rate limits, timeouts, and retry behavior.
   *
   * Note that the retry backoff policy follows the Fibonacci sequence.
   */
  request?: MiddlewareSettingsForOutboundRequests;
  /**
   * @default null
   */
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsEnableableConfig;
  /**
   * Version of the configuration.
   */
  version?:
    | null
    /**
     * Marker value for version two.
     */
    | '2';
  [k: string]: unknown | undefined;
}
/**
 * Shared websocket configuration for sources and sinks.
 */
export interface VectorCommonWebsocketWebSocketCommonConfig {
  /**
   * HTTP Authentication.
   */
  auth?: CoreOptionOptionVectorHttpAuth;
  /**
   * The interval, in seconds, between sending [Ping][ping]s to the remote peer.
   *
   * If this option is not configured, pings are not sent on an interval.
   *
   * If the `ping_timeout` is not set, pings are still sent but there is no expectation of pong
   * response times.
   *
   * [ping]: https://www.rfc-editor.org/rfc/rfc6455#section-5.5.2
   */
  ping_interval?: number | null;
  /**
   * The number of seconds to wait for a [Pong][pong] response from the remote peer.
   *
   * If a response is not received within this time, the connection is re-established.
   *
   * [pong]: https://www.rfc-editor.org/rfc/rfc6455#section-5.5.3
   */
  ping_timeout?: number | null;
  /**
   * TLS configuration.
   */
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsEnableableConfig;
  /**
   * The WebSocket URI to connect to.
   *
   * This should include the protocol and host, but can also include the port, path, and any other valid part of a URI.
   *  **Note**: Using the `wss://` protocol requires enabling `tls`.
   */
  uri: string;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `websocket_server` sink.
 */
export interface VectorSinksWebsocketServerConfigWebSocketListenerSinkConfig {
  /**
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledForThisSink;
  /**
   * This value _must_ include a port.
   */
  address: StdlibSocketAddr;
  auth?: CoreOptionOptionVectorCommonHttpServerAuthHttpServerAuthConfig;
  /**
   * Encoding configuration.
   * Configures how events are encoded into raw bytes.
   * The selected encoding also determines which input types (logs, metrics, traces) are supported.
   */
  encoding: CodecsEncodingConfigEncodingConfig;
  /**
   * Configuration of internal metrics
   *
   * @default {}
   */
  internal_metrics?: {
    /**
     * Extra tags to add to all metrics generated by this component
     *
     * @default {}
     */
    extra_tags?: {
      /**
       * Configuration of extra metrics tags
       */
      [k: string]:
        | {
            /**
             * Hard-coded extra metric tag for all clients
             */
            type: 'fixed';
            /**
             * Tag value
             */
            value: string;
            [k: string]: unknown | undefined;
          }
        | {
            /**
             * Name of the header to use as value
             */
            name: string;
            /**
             * Extra metric tag that takes on the value of a header
             */
            type: 'header';
            [k: string]: unknown | undefined;
          }
        | {
            /**
             * Name of the query parameter to use as value
             */
            name: string;
            /**
             * Extra metric tag that takes on the value of a query parameter
             */
            type: 'query';
            [k: string]: unknown | undefined;
          }
        | {
            /**
             * Extra metric tag that takes full request URL as value
             */
            type: 'url';
            [k: string]: unknown | undefined;
          }
        | {
            /**
             * Extra metric tag that uses client ip address as value
             */
            type: 'ip_address';
            /**
             * Set to true if port should be included with the ip address.
             *
             * By default port is not included
             *
             * @default false
             */
            with_port?: boolean;
            [k: string]: unknown | undefined;
          }
        | undefined;
    };
  };
  /**
   * Configuration for message buffering which enables message replay for clients that connect later.
   */
  message_buffering?:
    | null
    /**
     * Configuration for message buffering which enables message replay for clients that connect later.
     */
    | {
        /**
         * Configuration for ACK support for message buffering.
         * Enabling ACK support makes it possible to replay messages for clients without requiring query
         * parameters at connection time. It moves the burden of tracking latest received messages from
         * clients to this component. It requires clients to respond to received messages with an ACK.
         */
        client_ack_config?:
          | null
          /**
           * Configuration for ACK support for message buffering.
           * Enabling ACK support makes it possible to replay messages for clients without requiring query
           * parameters at connection time. It moves the burden of tracking latest received messages from
           * clients to this component. It requires clients to respond to received messages with an ACK.
           */
          | {
              /**
               * Configures how events are decoded from raw bytes. Note some decoders can also determine the event output
               * type (log, metric, trace).
               *
               * @default {"codec":"bytes"}
               */
              ack_decoding?: CodecsDecodingDeserializerConfig;
              /**
               * Configuration for client key used for tracking ACKed message for message buffering.
               *
               * @default {"type":"ip_address","with_port":false}
               */
              client_key?:
                /**
                 * Use client IP address as the unique key for that client
                 */
                | {
                    /**
                     * Use client IP address as the unique key for that client
                     */
                    type: 'ip_address';
                    /**
                     * Set to true if port should be included with the IP address
                     *
                     * By default port is not included
                     *
                     * @default false
                     */
                    with_port?: boolean;
                    [k: string]: unknown | undefined;
                  }
                /**
                 * Use the value of a header on connection request as the unique key for that client
                 */
                | {
                    /**
                     * Name of the header to use as value
                     */
                    name: string;
                    /**
                     * Use the value of a header on connection request as the unique key for that client
                     */
                    type: 'header';
                    [k: string]: unknown | undefined;
                  };
              /**
               * Name of the field that contains the ACKed message ID. Use "." if message ID is the root of
               * the message.
               */
              message_id_path: VectorLookupLookupV2ConfigValuePath;
            };
        /**
         * Max events to hold in buffer.
         *
         * The buffer is backed by a ring buffer, so the oldest messages will be lost when the size
         * limit is reached.
         *
         * @default 1000
         */
        max_events?: number;
        /**
         * This has to be defined to expose message ID to clients in the messages. Using that ID,
         * clients can request replay starting from the message ID of their choosing.
         *
         * @default null
         */
        message_id_path?: CoreOptionOptionVectorLookupLookupV2ConfigValuePath;
      };
  /**
   * Configuration of websocket subprotocol handling.
   *
   * @default {"type":"specific","supported_subprotocols":[]}
   */
  subprotocol?:
    /**
     * Supports any subprotocol that the client sends. First of the requested subprotocols will be accepted.
     */
    | {
        /**
         * Supports any subprotocol that the client sends. First of the requested subprotocols will be accepted.
         */
        type: 'any';
        [k: string]: unknown | undefined;
      }
    /**
     * Supports only listed subprotocols. If client doesn't send any of these, server will skip
     * `Sec-WebSocket-Protocol` header and the client can choose to close the connection then.
     */
    | {
        /**
         * List of supported `Sec-WebSocket-Protocol` values. First match out of requested
         * subprotocols will be accepted.
         */
        supported_subprotocols: string[];
        /**
         * Supports only listed subprotocols. If client doesn't send any of these, server will skip
         * `Sec-WebSocket-Protocol` header and the client can choose to close the connection then.
         */
        type: 'specific';
        [k: string]: unknown | undefined;
      };
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsEnableableConfig;
  [k: string]: unknown | undefined;
}
/**
 * The username and password are concatenated and encoded using [base64][base64].
 *
 * [base64]: https://en.wikipedia.org/wiki/Base64
 */
export interface ConfigurationOfTheAuthenticationStrategyForServerModeSinksAndSourcesBasicAuthentication {
  /**
   * The basic authentication password.
   */
  password: VectorCommonSensitiveStringSensitiveString;
  /**
   * Basic authentication.
   *
   * The username and password are concatenated and encoded using [base64][base64].
   *
   * [base64]: https://en.wikipedia.org/wiki/Base64
   */
  strategy: 'basic';
  /**
   * The basic authentication username.
   */
  username: string;
  [k: string]: unknown | undefined;
}
/**
 * Takes in request and validates it using VRL code.
 */
export interface CustomAuthenticationUsingVRLCode {
  /**
   * The VRL boolean expression.
   */
  source: string;
  /**
   * Custom authentication using VRL code.
   *
   * Takes in request and validates it using VRL code.
   */
  strategy: 'custom';
  [k: string]: unknown | undefined;
}
/**
 * Config used to build a `JsonDeserializer`.
 */
export interface CodecsDecodingFormatJsonJsonDeserializerConfig {
  /**
   * JSON-specific decoding options.
   *
   * @default {"lossy":true}
   */
  json?: CodecsDecodingFormatJsonJsonDeserializerOptions;
  [k: string]: unknown | undefined;
}
/**
 * JSON-specific decoding options.
 */
export interface CodecsDecodingFormatJsonJsonDeserializerOptions {
  /**
   * Determines whether to replace invalid UTF-8 sequences instead of failing.
   *
   * When true, invalid UTF-8 sequences are replaced with the [`U+FFFD REPLACEMENT CHARACTER`][U+FFFD].
   *
   * [U+FFFD]: https://en.wikipedia.org/wiki/Specials_(Unicode_block)#Replacement_character
   *
   * @default true
   */
  lossy?: boolean;
}
/**
 * Config used to build a `ProtobufDeserializer`.
 */
export interface CodecsDecodingFormatProtobufProtobufDeserializerConfig {
  /**
   * Protobuf-specific decoding options.
   *
   * @default {"desc_file":"","message_type":""}
   */
  protobuf?: CodecsDecodingFormatProtobufProtobufDeserializerOptions;
  [k: string]: unknown | undefined;
}
/**
 * Protobuf-specific decoding options.
 */
export interface CodecsDecodingFormatProtobufProtobufDeserializerOptions {
  /**
   * This file is the output of `protoc -I <include path> -o <desc output path> <proto>`.
   *
   * You can read more [here](https://buf.build/docs/reference/images/#how-buf-images-work).
   */
  desc_file: StdlibPathBuf;
  /**
   * The name of the message type to use for serializing.
   */
  message_type: string;
  /**
   * Use JSON field names (camelCase) instead of protobuf field names (snake_case).
   *
   * When enabled, the deserializer will output fields using their JSON names as defined
   * in the `.proto` file (e.g., `jobDescription` instead of `job_description`).
   *
   * This is useful when working with data that needs to be converted to JSON or
   * when interfacing with systems that use JSON naming conventions.
   *
   * @default false
   */
  use_json_names?: boolean;
}
/**
 * Config used to build an `OtlpDeserializer`.
 */
export interface CodecsDecodingFormatOtlpOtlpDeserializerConfig {
  /**
   * @default ["logs","metrics","traces"]
   */
  signal_types?: SignalTypesToAttemptParsingInPriorityOrder;
  [k: string]: unknown | undefined;
}
/**
 * Config used to build a `SyslogDeserializer`.
 */
export interface CodecsDecodingFormatSyslogSyslogDeserializerConfig {
  /**
   * Syslog-specific decoding options.
   *
   * @default {"lossy":true}
   */
  syslog?: CodecsDecodingFormatSyslogSyslogDeserializerOptions;
  [k: string]: unknown | undefined;
}
/**
 * Syslog-specific decoding options.
 */
export interface CodecsDecodingFormatSyslogSyslogDeserializerOptions {
  /**
   * Determines whether to replace invalid UTF-8 sequences instead of failing.
   *
   * When true, invalid UTF-8 sequences are replaced with the [`U+FFFD REPLACEMENT CHARACTER`][U+FFFD].
   *
   * [U+FFFD]: https://en.wikipedia.org/wiki/Specials_(Unicode_block)#Replacement_character
   *
   * @default true
   */
  lossy?: boolean;
}
/**
 * This decoder can output all types of events (logs, metrics, traces).
 *
 * This codec is **[experimental][experimental]**.
 *
 * [vector_native_protobuf]: https://github.com/vectordotdev/vector/blob/master/lib/vector-core/proto/event.proto
 * [experimental]: https://vector.dev/highlights/2022-03-31-native-event-codecs
 */
export interface DecodesTheRawBytesAsNativeProtocolBuffersFormatVectorNativeProtobuf {
  /**
   * Decodes the raw bytes as [native Protocol Buffers format][vector_native_protobuf].
   *
   * This decoder can output all types of events (logs, metrics, traces).
   *
   * This codec is **[experimental][experimental]**.
   *
   * [vector_native_protobuf]: https://github.com/vectordotdev/vector/blob/master/lib/vector-core/proto/event.proto
   * [experimental]: https://vector.dev/highlights/2022-03-31-native-event-codecs
   */
  codec: 'native';
  [k: string]: unknown | undefined;
}
/**
 * Config used to build a `NativeJsonDeserializer`.
 */
export interface CodecsDecodingFormatNativeJsonNativeJsonDeserializerConfig {
  /**
   * Vector's native JSON-specific decoding options.
   *
   * @default {"lossy":true}
   */
  native_json?: CodecsDecodingFormatNativeJsonNativeJsonDeserializerOptions;
  [k: string]: unknown | undefined;
}
/**
 * Vector's native JSON-specific decoding options.
 */
export interface CodecsDecodingFormatNativeJsonNativeJsonDeserializerOptions {
  /**
   * Determines whether to replace invalid UTF-8 sequences instead of failing.
   *
   * When true, invalid UTF-8 sequences are replaced with the [`U+FFFD REPLACEMENT CHARACTER`][U+FFFD].
   *
   * [U+FFFD]: https://en.wikipedia.org/wiki/Specials_(Unicode_block)#Replacement_character
   *
   * @default true
   */
  lossy?: boolean;
}
/**
 * Config used to build a `GelfDeserializer`.
 */
export interface CodecsDecodingFormatGelfGelfDeserializerConfig {
  /**
   * GELF-specific decoding options.
   *
   * @default {"lossy":true}
   */
  gelf?: CodecsDecodingFormatGelfGelfDeserializerOptions;
  [k: string]: unknown | undefined;
}
/**
 * GELF-specific decoding options.
 */
export interface CodecsDecodingFormatGelfGelfDeserializerOptions {
  /**
   * Determines whether to replace invalid UTF-8 sequences instead of failing.
   *
   * When true, invalid UTF-8 sequences are replaced with the [`U+FFFD REPLACEMENT CHARACTER`][U+FFFD].
   *
   * [U+FFFD]: https://en.wikipedia.org/wiki/Specials_(Unicode_block)#Replacement_character
   *
   * @default true
   */
  lossy?: boolean;
  /**
   * Configures the decoding validation mode.
   *
   * @default "strict"
   */
  validation?: CodecsDecodingFormatGelfValidationMode;
}
/**
 * Config used to build a `InfluxdbDeserializer`.
 * - [InfluxDB Line Protocol](https://docs.influxdata.com/influxdb/v1/write_protocols/line_protocol_tutorial/):
 */
export interface CodecsDecodingFormatInfluxdbInfluxdbDeserializerConfig {
  /**
   * Influxdb-specific decoding options.
   *
   * @default {"lossy":true}
   */
  influxdb?: CodecsDecodingFormatInfluxdbInfluxdbDeserializerOptions;
  [k: string]: unknown | undefined;
}
/**
 * Influxdb-specific decoding options.
 */
export interface CodecsDecodingFormatInfluxdbInfluxdbDeserializerOptions {
  /**
   * Determines whether to replace invalid UTF-8 sequences instead of failing.
   *
   * When true, invalid UTF-8 sequences are replaced with the [`U+FFFD REPLACEMENT CHARACTER`][U+FFFD].
   *
   * [U+FFFD]: https://en.wikipedia.org/wiki/Specials_(Unicode_block)#Replacement_character
   *
   * @default true
   */
  lossy?: boolean;
}
/**
 * [apache_avro]: https://avro.apache.org/
 */
export interface DecodesTheRawBytesAsAsAnApacheAvroApacheAvroMessage {
  /**
   * Apache Avro-specific encoder options.
   */
  avro: CodecsDecodingFormatAvroAvroDeserializerOptions;
  /**
   * Decodes the raw bytes as as an [Apache Avro][apache_avro] message.
   *
   * [apache_avro]: https://avro.apache.org/
   */
  codec: 'avro';
  [k: string]: unknown | undefined;
}
/**
 * Apache Avro serializer options.
 */
export interface CodecsDecodingFormatAvroAvroDeserializerOptions {
  /**
   * The Avro schema definition.
   * **Note**: The following [`apache_avro::types::Value`] variants are *not* supported:
   * * `Date`
   * * `Decimal`
   * * `Duration`
   * * `Fixed`
   * * `TimeMillis`
   */
  schema: string;
  /**
   * For Avro datum encoded in Kafka messages, the bytes are prefixed with the schema ID.  Set this to `true` to strip the schema ID prefix.
   * According to [Confluent Kafka's document](https://docs.confluent.io/platform/current/schema-registry/fundamentals/serdes-develop/index.html#wire-format).
   */
  strip_schema_id_prefix: boolean;
}
/**
 * Config used to build a `VrlDeserializer`.
 */
export interface CodecsDecodingFormatVrlVrlDeserializerConfig {
  /**
   * VRL-specific decoding options.
   */
  vrl: CodecsDecodingFormatVrlVrlDeserializerOptions;
  [k: string]: unknown | undefined;
}
/**
 * VRL-specific decoding options.
 */
export interface CodecsDecodingFormatVrlVrlDeserializerOptions {
  /**
   * The [Vector Remap Language][vrl] (VRL) program to execute for each event.
   * Note that the final contents of the `.` target will be used as the decoding result.
   * Compilation error or use of 'abort' in a program will result in a decoding error.
   *
   * [vrl]: https://vector.dev/docs/reference/vrl
   */
  source: string;
  /**
   * If not set, `local` is used.
   *
   * [tz_database]: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones
   *
   * @default null
   */
  timezone?: CoreOptionOptionVrlCompilerDatetimeTimeZone;
}
/**
 * This setting is **deprecated** in favor of enabling `acknowledgements` at the [global][global_acks] or sink level.
 *
 * Enabling or disabling acknowledgements at the source level has **no effect** on acknowledgement behavior.
 *
 * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
 *
 * [global_acks]: https://vector.dev/docs/reference/configuration/global-options/#acknowledgements
 * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
 * @deprecated
 */
export interface ControlsHowAcknowledgementsAreHandledByThisSource {
  /**
   * Whether or not end-to-end acknowledgements are enabled for this source.
   */
  enabled?: boolean | null;
}
/**
 * Config used to build a `CharacterDelimitedDecoder`.
 */
export interface CodecsDecodingFramingCharacterDelimitedCharacterDelimitedDecoderConfig {
  /**
   * Options for the character delimited decoder.
   */
  character_delimited: CodecsDecodingFramingCharacterDelimitedCharacterDelimitedDecoderOptions;
  [k: string]: unknown | undefined;
}
/**
 * Options for building a `CharacterDelimitedDecoder`.
 */
export interface CodecsDecodingFramingCharacterDelimitedCharacterDelimitedDecoderOptions {
  /**
   * The character that delimits byte sequences.
   */
  delimiter: number;
  /**
   * The maximum length of the byte buffer.
   *
   * This length does *not* include the trailing delimiter.
   *
   * By default, there is no maximum length enforced. If events are malformed, this can lead to
   * additional resource usage as events continue to be buffered in memory, and can potentially
   * lead to memory exhaustion in extreme cases.
   *
   * If there is a risk of processing malformed data, such as logs with user-controlled input,
   * consider setting the maximum length to a reasonably large value as a safety net. This
   * ensures that processing is not actually unbounded.
   */
  max_length?: number | null;
}
/**
 * Config used to build a `LengthDelimitedDecoder`.
 */
export interface CodecsDecodingFramingLengthDelimitedLengthDelimitedDecoderConfig {
  /**
   * Options for the length delimited decoder.
   */
  length_delimited: CodecsCommonLengthDelimitedLengthDelimitedCoderOptions;
  [k: string]: unknown | undefined;
}
/**
 * Config used to build a `NewlineDelimitedDecoder`.
 */
export interface CodecsDecodingFramingNewlineDelimitedNewlineDelimitedDecoderConfig {
  /**
   * Options for the newline delimited decoder.
   *
   * @default {}
   */
  newline_delimited?: CodecsDecodingFramingNewlineDelimitedNewlineDelimitedDecoderOptions;
  [k: string]: unknown | undefined;
}
/**
 * Options for building a `NewlineDelimitedDecoder`.
 */
export interface CodecsDecodingFramingNewlineDelimitedNewlineDelimitedDecoderOptions {
  /**
   * The maximum length of the byte buffer.
   *
   * This length does *not* include the trailing delimiter.
   *
   * By default, there is no maximum length enforced. If events are malformed, this can lead to
   * additional resource usage as events continue to be buffered in memory, and can potentially
   * lead to memory exhaustion in extreme cases.
   *
   * If there is a risk of processing malformed data, such as logs with user-controlled input,
   * consider setting the maximum length to a reasonably large value as a safety net. This
   * ensures that processing is not actually unbounded.
   */
  max_length?: number | null;
}
/**
 * Config used to build a `OctetCountingDecoder`.
 */
export interface CodecsDecodingFramingOctetCountingOctetCountingDecoderConfig {
  /**
   * Options for the octet counting decoder.
   *
   * @default {}
   */
  octet_counting?: CodecsDecodingFramingOctetCountingOctetCountingDecoderOptions;
  [k: string]: unknown | undefined;
}
/**
 * Options for building a `OctetCountingDecoder`.
 */
export interface CodecsDecodingFramingOctetCountingOctetCountingDecoderOptions {
  /**
   * The maximum length of the byte buffer.
   */
  max_length?: number | null;
}
/**
 * Config used to build a `ChunkedGelfDecoder`.
 */
export interface CodecsDecodingFramingChunkedGelfChunkedGelfDecoderConfig {
  /**
   * Options for the chunked GELF decoder.
   *
   * @default {"timeout_secs":5}
   */
  chunked_gelf?: CodecsDecodingFramingChunkedGelfChunkedGelfDecoderOptions;
  [k: string]: unknown | undefined;
}
/**
 * Options for building a `ChunkedGelfDecoder`.
 */
export interface CodecsDecodingFramingChunkedGelfChunkedGelfDecoderOptions {
  /**
   * Decompression configuration for GELF messages.
   *
   * @default "Auto"
   */
  decompression?: CodecsDecodingFramingChunkedGelfChunkedGelfDecompressionConfig;
  /**
   * The maximum length of a single GELF message, in bytes. Messages longer than this length will
   * be dropped. If this option is not set, the decoder does not limit the length of messages and
   * the per-message memory is unbounded.
   *
   * **Note**: A message can be composed of multiple chunks and this limit is applied to the whole
   * message, not to individual chunks.
   *
   * This limit takes only into account the message's payload and the GELF header bytes are excluded from the calculation.
   * The message's payload is the concatenation of all the chunks' payloads.
   *
   * @default null
   */
  max_length?: number | null;
  /**
   * The maximum number of pending incomplete messages. If this limit is reached, the decoder starts
   * dropping chunks of new messages, ensuring the memory usage of the decoder's state is bounded.
   * If this option is not set, the decoder does not limit the number of pending messages and the memory usage
   * of its messages buffer can grow unbounded. This matches Graylog Server's behavior.
   *
   * @default null
   */
  pending_messages_limit?: number | null;
  /**
   * The timeout, in seconds, for a message to be fully received. If the timeout is reached, the
   * decoder drops all the received chunks of the timed out message.
   *
   * @default 5
   */
  timeout_secs?: number;
}
/**
 * Config used to build a `VarintLengthDelimitedDecoder`.
 */
export interface CodecsDecodingFramingVarintLengthDelimitedVarintLengthDelimitedDecoderConfig {
  /**
   * Maximum frame length
   *
   * @default 8388608
   */
  max_frame_length?: number;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `apache_metrics` source.
 */
export interface VectorSourcesApacheMetricsApacheMetricsConfig {
  /**
   * The list of `mod_status` endpoints to scrape metrics from.
   */
  endpoints: string[];
  /**
   * The namespace of the metric.
   *
   * Disabled if empty.
   *
   * @default "apache"
   */
  namespace?: string;
  /**
   * The interval between scrapes.
   *
   * @default 15
   */
  scrape_interval_secs?: SerdeWithDurationSeconds;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `aws_ecs_metrics` source.
 */
export interface VectorSourcesAwsEcsMetricsAwsEcsMetricsSourceConfig {
  /**
   * Base URI of the task metadata endpoint.
   *
   * If empty, the URI is automatically discovered based on the latest version detected.
   *
   * By default:
   * - The version 4 endpoint base URI is stored in the environment variable `ECS_CONTAINER_METADATA_URI_V4`.
   * - The version 3 endpoint base URI is stored in the environment variable `ECS_CONTAINER_METADATA_URI`.
   * - The version 2 endpoint base URI is `169.254.170.2/v2/`.
   *
   * @default "http://169.254.170.2/v2"
   */
  endpoint?: string;
  /**
   * The namespace of the metric.
   *
   * Disabled if empty.
   *
   * @default "awsecs"
   */
  namespace?: string;
  /**
   * The interval between scrapes, in seconds.
   *
   * @default 15
   */
  scrape_interval_secs?: SerdeWithDurationSeconds;
  /**
   * @default "v2"
   */
  version?: TheVersionOfTheTaskMetadataEndpointToUse;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `aws_kinesis_firehose` source.
 */
export interface VectorSourcesAwsKinesisFirehoseAwsKinesisFirehoseConfig {
  /**
   * AWS Kinesis Firehose can be configured to pass along a user-configurable access key with each request. If
   * configured, `access_key` should be set to the same value. Otherwise, all requests are allowed.
   * @deprecated
   */
  access_key?: CoreOptionOptionVectorCommonSensitiveStringSensitiveString;
  access_keys?: AListOfAccessKeysToAuthenticateRequestsAgainst;
  /**
   * This setting is **deprecated** in favor of enabling `acknowledgements` at the [global][global_acks] or sink level.
   *
   * Enabling or disabling acknowledgements at the source level has **no effect** on acknowledgement behavior.
   *
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [global_acks]: https://vector.dev/docs/reference/configuration/global-options/#acknowledgements
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledByThisSource;
  /**
   * The socket address to listen for connections on.
   */
  address: StdlibSocketAddr;
  /**
   * Configures how events are decoded from raw bytes. Note some decoders can also determine the event output
   * type (log, metric, trace).
   *
   * @default {"codec":"bytes"}
   */
  decoding?: CodecsDecodingDeserializerConfig;
  /**
   * Framing handles how events are separated when encoded in a raw byte form, where each event is
   * a frame that must be prefixed, or delimited, in a way that marks where an event begins and
   * ends within the byte stream.
   *
   * @default {"method":"bytes"}
   */
  framing?: CodecsDecodingFramingConfig;
  /**
   * Configuration of HTTP server keepalive parameters.
   *
   * @default {"max_connection_age_secs":300,"max_connection_age_jitter_factor":0.1}
   */
  keepalive?: VectorHttpKeepaliveConfig;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * @default "auto"
   */
  record_compression?: TheCompressionSchemeToUseForDecompressingRecordsWithinTheFirehoseMessage;
  /**
   * Whether or not to store the AWS Firehose Access Key in event secrets.
   *
   * If set to `true`, when incoming requests contains an access key sent by AWS Firehose, it is kept in the
   * event secrets as "aws_kinesis_firehose_access_key".
   */
  store_access_key: boolean;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsEnableableConfig;
  [k: string]: unknown | undefined;
}
/**
 * Configuration of HTTP server keepalive parameters.
 */
export interface VectorHttpKeepaliveConfig {
  /**
   * The factor by which to jitter the `max_connection_age_secs` value.
   *
   * A value of 0.1 means that the actual duration will be between 90% and 110% of the
   * specified maximum duration.
   *
   * @default 0.1
   */
  max_connection_age_jitter_factor?: number;
  /**
   * The maximum amount of time a connection may exist before it is closed by sending
   * a `Connection: close` header on the HTTP response. Set this to a large value like
   * `100000000` to "disable" this feature
   *
   * Only applies to HTTP/0.9, HTTP/1.0, and HTTP/1.1 requests.
   *
   * A random jitter configured by `max_connection_age_jitter_factor` is added
   * to the specified duration to spread out connection storms.
   *
   * @default 300
   */
  max_connection_age_secs?: number | null;
}
/**
 * Configuration of multi-line aggregation.
 */
export interface VectorSourcesUtilMultilineConfigMultilineConfig {
  /**
   * Regular expression pattern that is used to determine whether or not more lines should be read.
   *
   * This setting must be configured in conjunction with `mode`.
   */
  condition_pattern: string;
  /**
   * This setting must be configured in conjunction with `condition_pattern`.
   */
  mode: VectorLineAggMode;
  /**
   * Regular expression pattern that is used to match the start of a new message.
   */
  start_pattern: string;
  /**
   * Once this timeout is reached, the buffered message is guaranteed to be flushed, even if incomplete.
   */
  timeout_ms: SerdeWithDurationMilliSeconds;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `datadog_agent` source.
 */
export interface VectorSourcesDatadogAgentDatadogAgentConfig {
  /**
   * This setting is **deprecated** in favor of enabling `acknowledgements` at the [global][global_acks] or sink level.
   *
   * Enabling or disabling acknowledgements at the source level has **no effect** on acknowledgement behavior.
   *
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [global_acks]: https://vector.dev/docs/reference/configuration/global-options/#acknowledgements
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledByThisSource;
  /**
   * It _must_ include a port.
   */
  address: StdlibSocketAddr;
  /**
   * Configures how events are decoded from raw bytes. Note some decoders can also determine the event output
   * type (log, metric, trace).
   *
   * @default {"codec":"bytes"}
   */
  decoding?: CodecsDecodingDeserializerConfig;
  /**
   * If this is set to `true`, logs are not accepted by the component.
   *
   * @default false
   */
  disable_logs?: boolean;
  /**
   * If this is set to `true`, metrics (beta) are not accepted by the component.
   *
   * @default false
   */
  disable_metrics?: boolean;
  /**
   * If this is set to `true`, traces (alpha) are not accepted by the component.
   *
   * @default false
   */
  disable_traces?: boolean;
  /**
   * Framing handles how events are separated when encoded in a raw byte form, where each event is
   * a frame that must be prefixed, or delimited, in a way that marks where an event begins and
   * ends within the byte stream.
   *
   * @default {"method":"bytes"}
   */
  framing?: CodecsDecodingFramingConfig;
  /**
   * Configuration of HTTP server keepalive parameters.
   *
   * @default {"max_connection_age_secs":300,"max_connection_age_jitter_factor":0.1}
   */
  keepalive?: VectorHttpKeepaliveConfig;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * If this is set to `true`, logs, metrics (beta), and traces (alpha) are sent to different outputs.
   *
   * For a source component named `agent`, the received logs, metrics (beta), and traces (alpha) can then be
   * configured as input to other components by specifying `agent.logs`, `agent.metrics`, and
   * `agent.traces`, respectively.
   *
   * @default false
   */
  multiple_outputs?: boolean;
  /**
   * If this is set to `true`, when log events contain the field `ddtags`, the string value that
   * contains a list of key:value pairs set by the Agent is parsed and expanded into an array.
   *
   * @default false
   */
  parse_ddtags?: boolean;
  /**
   * The timeout before responding to requests with a HTTP 503 Service Unavailable error.
   *
   * If not set, responses to completed requests will block indefinitely until connected
   * transforms or sinks are ready to receive the events. When this happens, the sending Datadog
   * Agent will eventually time out the request and drop the connection, resulting Vector
   * generating an "Events dropped." error and incrementing the `component_discarded_events_total`
   * internal metric. By setting this option to a value less than the Agent's timeout, Vector
   * will instead respond to the Agent with a HTTP 503 Service Unavailable error, emit a warning,
   * and increment the `component_timed_out_events_total` internal metric instead.
   */
  send_timeout_secs?: number | null;
  /**
   * If this is set to `true`, metric names are split at the first '.' into a namespace and name.
   * For example, `system.cpu.usage` would be split into namespace `system` and name `cpu.usage`.
   * If `false`, the full metric name is used without splitting. This may be useful if you are using a
   * default namespace for metrics in sinks connected to this source.
   *
   * @default true
   */
  split_metric_namespace?: boolean;
  /**
   * If this is set to `true`, when incoming events contain a Datadog API key, it is
   * stored in the event metadata and used if the event is sent to a Datadog sink.
   *
   * @default true
   */
  store_api_key?: boolean;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsEnableableConfig;
  [k: string]: unknown | undefined;
}
/**
 * [apache_common]: https://httpd.apache.org/docs/current/logs.html#common
 */
export interface RandomlyGeneratedLogsInApacheCommonApacheCommonFormat {
  /**
   * Randomly generated logs in [Apache common][apache_common] format.
   *
   * [apache_common]: https://httpd.apache.org/docs/current/logs.html#common
   */
  format: 'apache_common';
  [k: string]: unknown | undefined;
}
/**
 * [apache_error]: https://httpd.apache.org/docs/current/logs.html#errorlog
 */
export interface RandomlyGeneratedLogsInApacheErrorApacheErrorFormat {
  /**
   * Randomly generated logs in [Apache error][apache_error] format.
   *
   * [apache_error]: https://httpd.apache.org/docs/current/logs.html#errorlog
   */
  format: 'apache_error';
  [k: string]: unknown | undefined;
}
/**
 * [syslog_5424]: https://tools.ietf.org/html/rfc5424
 */
export interface RandomlyGeneratedLogsInSyslogFormatRFC5424Syslog_5424 {
  /**
   * Randomly generated logs in Syslog format ([RFC 5424][syslog_5424]).
   *
   * [syslog_5424]: https://tools.ietf.org/html/rfc5424
   */
  format: 'syslog';
  [k: string]: unknown | undefined;
}
/**
 * [syslog_3164]: https://tools.ietf.org/html/rfc3164
 */
export interface RandomlyGeneratedLogsInSyslogFormatRFC3164Syslog_3164 {
  /**
   * Randomly generated logs in Syslog format ([RFC 3164][syslog_3164]).
   *
   * [syslog_3164]: https://tools.ietf.org/html/rfc3164
   */
  format: 'bsd_syslog';
  [k: string]: unknown | undefined;
}
/**
 * [json]: https://en.wikipedia.org/wiki/JSON
 */
export interface RandomlyGeneratedHTTPServerLogsInJSONJsonFormat {
  /**
   * Randomly generated HTTP server logs in [JSON][json] format.
   *
   * [json]: https://en.wikipedia.org/wiki/JSON
   */
  format: 'json';
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `docker_logs` source.
 */
export interface VectorSourcesDockerLogsDockerLogsConfig {
  /**
   * Enables automatic merging of partial events.
   */
  auto_partial_merge?: boolean;
  /**
   * Docker host to connect to.
   *
   * Use an HTTPS URL to enable TLS encryption.
   *
   * If absent, the `DOCKER_HOST` environment variable is used. If `DOCKER_HOST` is also absent,
   * the default Docker local socket (`/var/run/docker.sock` on Unix platforms,
   * `//./pipe/docker_engine` on Windows) is used.
   */
  docker_host?: string | null;
  /**
   * A list of container IDs or names of containers to exclude from log collection.
   *
   * Matching is prefix first, so specifying a value of `foo` would match any container named `foo` as well as any
   * container whose name started with `foo`. This applies equally whether matching container IDs or names.
   *
   * By default, the source collects logs for all containers. If `exclude_containers` is configured, any
   * container that matches a configured exclusion is excluded even if it is also included with
   * `include_containers`, so care should be taken when using prefix matches as they cannot be overridden by a
   * corresponding entry in `include_containers`, for example, excluding `foo` by attempting to include `foo-specific-id`.
   *
   * This can be used in conjunction with `include_containers`.
   */
  exclude_containers?: string[] | null;
  /**
   * By default, the [global `log_schema.host_key` option][global_host_key] is used.
   *
   * [global_host_key]: https://vector.dev/docs/reference/configuration/global-options/#log_schema.host_key
   */
  host_key?: CoreOptionOptionVectorLookupLookupV2OptionalPathOptionalValuePath;
  /**
   * A list of container IDs or names of containers to include in log collection.
   *
   * Matching is prefix first, so specifying a value of `foo` would match any container named `foo` as well as any
   * container whose name started with `foo`. This applies equally whether matching container IDs or names.
   *
   * By default, the source collects logs for all containers. If `include_containers` is configured, only
   * containers that match a configured inclusion and are also not excluded get matched.
   *
   * This can be used in conjunction with `exclude_containers`.
   */
  include_containers?: string[] | null;
  /**
   * A list of image names to match against.
   *
   * If not provided, all images are included.
   */
  include_images?: string[] | null;
  /**
   * A list of container object labels to match against when filtering running containers.
   *
   * Labels should follow the syntax described in the [Docker object labels](https://docs.docker.com/config/labels-custom-metadata/) documentation.
   */
  include_labels?: string[] | null;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * If not specified, multiline aggregation is disabled.
   */
  multiline?: CoreOptionOptionVectorSourcesUtilMultilineConfigMultilineConfig;
  /**
   * Overrides the name of the log field used to mark an event as partial.
   *
   * If `auto_partial_merge` is disabled, partial events are emitted with a log field, set by this
   * configuration value, indicating that the event is not complete.
   *
   * @default "_partial"
   */
  partial_event_marker_field?: string | null;
  /**
   * The amount of time to wait before retrying after an error.
   *
   * @default 2
   */
  retry_backoff_secs?: SerdeWithDurationSeconds;
  tls?: ConfigurationOfTLSWhenConnectingToTheDockerDaemon;
  [k: string]: unknown | undefined;
}
/**
 * Only relevant when connecting to Docker with an HTTPS URL.
 *
 * If not configured, the environment variable `DOCKER_CERT_PATH` is used. If `DOCKER_CERT_PATH` is absent, then` DOCKER_CONFIG` is used. If both environment variables are absent, the certificates in `~/.docker/` are read.
 */
export interface ConfigurationOfTLSWhenConnectingToTheDockerDaemon1 {
  /**
   * Path to the CA certificate file.
   */
  ca_file: StdlibPathBuf;
  /**
   * Path to the TLS certificate file.
   */
  crt_file: StdlibPathBuf;
  /**
   * Path to the TLS key file.
   */
  key_file: StdlibPathBuf;
}
/**
 * Configuration for the `eventstoredb_metrics` source.
 */
export interface VectorSourcesEventstoredbMetricsEventStoreDbConfig {
  /**
   * Overrides the default namespace for the metrics emitted by the source.
   *
   * By default, `eventstoredb` is used.
   */
  default_namespace?: string | null;
  /**
   * Endpoint to scrape stats from.
   *
   * @default "https://localhost:2113/stats"
   */
  endpoint?: string;
  /**
   * The interval between scrapes, in seconds.
   *
   * @default 15
   */
  scrape_interval_secs?: SerdeWithDurationSeconds;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `exec` source.
 */
export interface VectorSourcesExecExecConfig {
  /**
   * Whether or not to clear the environment before setting custom environment variables.
   *
   * @default false
   */
  clear_environment?: boolean;
  /**
   * The command to run, plus any arguments required.
   */
  command: string[];
  /**
   * Configures how events are decoded from raw bytes. Note some decoders can also determine the event output
   * type (log, metric, trace).
   *
   * @default {"codec":"bytes"}
   */
  decoding?: CodecsDecodingDeserializerConfig;
  /**
   * Custom environment variables to set or update when running the command.
   * If a variable name already exists in the environment, its value is replaced.
   *
   * @default null
   */
  environment?: {
    [k: string]: string | undefined;
  } | null;
  framing?: CoreOptionOptionCodecsDecodingFramingConfig;
  /**
   * Whether or not the output from stderr should be included when generating events.
   *
   * @default true
   */
  include_stderr?: boolean;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * The maximum buffer size allowed before a log event is generated.
   *
   * @default 1000000
   */
  maximum_buffer_size_bytes?: number;
  /**
   * Mode of operation for running the command.
   */
  mode:
    /**
     * The command is run on a schedule.
     */
    | 'scheduled'
    /**
     * The command is run until it exits, potentially being restarted.
     */
    | 'streaming';
  /**
   * Configuration options for scheduled commands.
   */
  scheduled?:
    | null
    /**
     * Configuration options for scheduled commands.
     */
    | {
        /**
         * The interval, in seconds, between scheduled command runs.
         *
         * If the command takes longer than `exec_interval_secs` to run, it is killed.
         *
         * @default 60
         */
        exec_interval_secs?: number;
      };
  /**
   * Configuration options for streaming commands.
   */
  streaming?:
    | null
    /**
     * Configuration options for streaming commands.
     */
    | {
        /**
         * The amount of time, in seconds, before rerunning a streaming command that exited.
         *
         * @default 5
         */
        respawn_interval_secs?: number;
        /**
         * Whether or not the command should be rerun if the command exits.
         *
         * @default true
         */
        respawn_on_exit?: boolean;
      };
  /**
   * The directory in which to run the command.
   */
  working_directory?: CoreOptionOptionStdPathPathBuf;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `file` source.
 */
export interface VectorSourcesFileFileConfig {
  /**
   * This setting is **deprecated** in favor of enabling `acknowledgements` at the [global][global_acks] or sink level.
   *
   * Enabling or disabling acknowledgements at the source level has **no effect** on acknowledgement behavior.
   *
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [global_acks]: https://vector.dev/docs/reference/configuration/global-options/#acknowledgements
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledByThisSource;
  /**
   * By default, the [global `data_dir` option][global_data_dir] is used.
   * Make sure the running user has write permissions to this directory.
   *
   * If this directory is specified, then Vector will attempt to create it.
   *
   * [global_data_dir]: https://vector.dev/docs/reference/configuration/global-options/#data_dir
   *
   * @default null
   */
  data_dir?: CoreOptionOptionStdPathPathBuf;
  /**
   * Character set encoding.
   *
   * @default null
   */
  encoding?:
    | null
    /**
     * Character set encoding.
     */
    | {
        /**
         * Encoding of the source messages.
         *
         * Takes one of the encoding [label strings](https://encoding.spec.whatwg.org/#concept-encoding-get) defined as
         * part of the [Encoding Standard](https://encoding.spec.whatwg.org/).
         *
         * When set, the messages are transcoded from the specified encoding to UTF-8, which is the encoding that is
         * assumed internally for string-like data. Enable this transcoding operation if you need your data to
         * be in UTF-8 for further processing. At the time of transcoding, any malformed sequences (that can't be mapped to
         * UTF-8) is replaced with the Unicode [REPLACEMENT
         * CHARACTER](https://en.wikipedia.org/wiki/Specials_(Unicode_block)#Replacement_character) and warnings are
         * logged.
         */
        charset: string;
      };
  /**
   * @default []
   */
  exclude?: ArrayOfFilePatternsToExcludeGlobbingHttpsVectorDevDocsReferenceConfigurationSourcesFileGlobbingIsSupported;
  /**
   * The value is the full path to the file where the event was read message.
   *
   * Set to `""` to suppress this key.
   *
   * @default "file"
   */
  file_key?: VectorLookupLookupV2OptionalPathOptionalValuePath;
  /**
   * @default {"strategy":"checksum","ignored_header_bytes":0,"lines":1}
   */
  fingerprint?: ConfigurationForHowFilesShouldBeIdentified;
  /**
   * This controls the interval at which files are searched. A higher value results in greater
   * chances of some short-lived files being missed between searches, but a lower value increases
   * the performance impact of file discovery.
   *
   * @default 1000
   */
  glob_minimum_cooldown_ms?: SerdeWithDurationMilliSeconds;
  /**
   * By default, the [global `log_schema.host_key` option][global_host_key] is used.
   *
   * Set to `""` to suppress this key.
   *
   * [global_host_key]: https://vector.dev/docs/reference/configuration/global-options/#log_schema.host_key
   */
  host_key?: CoreOptionOptionVectorLookupLookupV2OptionalPathOptionalValuePath;
  /**
   * Whether or not to ignore existing checkpoints when determining where to start reading a file.
   *
   * Checkpoints are still written normally.
   *
   * @default null
   */
  ignore_checkpoints?: boolean | null;
  /**
   * Ignore missing files when fingerprinting.
   *
   * This may be useful when used with source directories containing dangling symlinks.
   *
   * @default false
   */
  ignore_not_found?: boolean;
  /**
   * Ignore files with a data modification date older than the specified number of seconds.
   *
   * @default null
   */
  ignore_older_secs?: number | null;
  /**
   * Array of file patterns to include. [Globbing](https://vector.dev/docs/reference/configuration/sources/file/#globbing) is supported.
   */
  include: StdlibPathBuf[];
  /**
   * Configuration of internal metrics for file-based components.
   *
   * @default {"include_file_tag":false}
   */
  internal_metrics?: VectorInternalEventsFileFileInternalMetricsConfig;
  /**
   * String sequence used to separate one file line from another.
   *
   * @default "\n"
   */
  line_delimiter?: string;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * The maximum size of a line before it is discarded.
   *
   * This protects against malformed lines or tailing incorrect files.
   *
   * @default 102400
   */
  max_line_bytes?: number;
  /**
   * Max amount of bytes to read from a single file before switching over to the next file.
   * **Note:** This does not apply when `oldest_first` is `true`.
   *
   * This allows distributing the reads more or less evenly across
   * the files.
   *
   * @default 2048
   */
  max_read_bytes?: number;
  /**
   * String value used to identify the start of a multi-line message.
   * @deprecated
   * @default null
   */
  message_start_indicator?: string | null;
  /**
   * How long to wait for more data when aggregating a multi-line message, in milliseconds.
   * @deprecated
   * @default 1000
   */
  multi_line_timeout?: number;
  /**
   * If not specified, multiline aggregation is disabled.
   *
   * @default null
   */
  multiline?: CoreOptionOptionVectorSourcesUtilMultilineConfigMultilineConfig;
  /**
   * The value is the byte offset of the start of the line within the file.
   *
   * Off by default, the offset is only added to the event if this is set.
   *
   * @default null
   */
  offset_key?: CoreOptionOptionVectorLookupLookupV2OptionalPathOptionalValuePath;
  /**
   * Instead of balancing read capacity fairly across all watched files, prioritize draining the oldest files before moving on to read data from more recent files.
   *
   * @default false
   */
  oldest_first?: boolean;
  /**
   * File position to use when reading a new file.
   *
   * @default "beginning"
   */
  read_from?: FileSourceCommonReadFromConfig;
  /**
   * After reaching EOF, the number of seconds to wait before removing the file, unless new data is written.
   *
   * If not specified, files are not removed.
   *
   * @default null
   */
  remove_after_secs?: number | null;
  /**
   * How long to keep an open handle to a rotated log file.
   * The default value represents "no limit"
   */
  rotate_wait_secs?: SerdeWithDurationSeconds;
  /**
   * Whether or not to start reading from the beginning of a new file.
   * @deprecated
   * @default null
   */
  start_at_beginning?: boolean | null;
  [k: string]: unknown | undefined;
}
/**
 * [inode]: https://en.wikipedia.org/wiki/Inode
 */
export interface UseTheDeviceAndInodeInodeAsTheIdentifier {
  /**
   * Use the [device and inode][inode] as the identifier.
   *
   * [inode]: https://en.wikipedia.org/wiki/Inode
   */
  strategy: 'device_and_inode';
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `file_descriptor` source.
 */
export interface VectorSourcesFileDescriptorsFileDescriptorFileDescriptorSourceConfig {
  /**
   * Configures how events are decoded from raw bytes. Note some decoders can also determine the event output
   * type (log, metric, trace).
   *
   * @default {"codec":"bytes"}
   */
  decoding?: CodecsDecodingDeserializerConfig;
  /**
   * The file descriptor number to read from.
   */
  fd: number;
  framing?: CoreOptionOptionCodecsDecodingFramingConfig;
  /**
   * By default, the [global `host_key` option](https://vector.dev/docs/reference/configuration//global-options#log_schema.host_key) is used.
   */
  host_key?: CoreOptionOptionVectorLookupLookupV2OptionalPathOptionalValuePath;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * The maximum buffer size, in bytes, of incoming messages.
   *
   * Messages larger than this are truncated.
   *
   * @default 102400
   */
  max_length?: number;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for `heroku_logs` source.
 */
export interface VectorSourcesHerokuLogsLogplexConfig {
  /**
   * This setting is **deprecated** in favor of enabling `acknowledgements` at the [global][global_acks] or sink level.
   *
   * Enabling or disabling acknowledgements at the source level has **no effect** on acknowledgement behavior.
   *
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [global_acks]: https://vector.dev/docs/reference/configuration/global-options/#acknowledgements
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledByThisSource;
  /**
   * The socket address to listen for connections on.
   */
  address: StdlibSocketAddr;
  auth?: CoreOptionOptionVectorCommonHttpServerAuthHttpServerAuthConfig;
  /**
   * Configures how events are decoded from raw bytes. Note some decoders can also determine the event output
   * type (log, metric, trace).
   *
   * @default {"codec":"bytes"}
   */
  decoding?: CodecsDecodingDeserializerConfig;
  /**
   * Framing handles how events are separated when encoded in a raw byte form, where each event is
   * a frame that must be prefixed, or delimited, in a way that marks where an event begins and
   * ends within the byte stream.
   *
   * @default {"method":"bytes"}
   */
  framing?: CodecsDecodingFramingConfig;
  /**
   * Configuration of HTTP server keepalive parameters.
   *
   * @default {"max_connection_age_secs":300,"max_connection_age_jitter_factor":0.1}
   */
  keepalive?: VectorHttpKeepaliveConfig;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * A list of URL query parameters to include in the log event.
   *
   * Accepts the wildcard (`*`) character for query parameters matching a specified pattern.
   *
   * Specifying "*" results in all query parameters included in the log event.
   *
   * These override any values included in the body with conflicting names.
   *
   * @default []
   */
  query_parameters?: string[];
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsEnableableConfig;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `host_metrics` source.
 */
export interface VectorSourcesHostMetricsHostMetricsConfig {
  /**
   * @default {"levels":100,"base":null,"groups":{"includes":null,"excludes":null}}
   */
  cgroups?: OptionsForTheCgroupsControllerGroupsMetricsCollector;
  /**
   * @default ["cpu","disk","filesystem","load","host","memory","network","process","cgroups","tcp"]
   */
  collectors?: TheListOfHostMetricCollectorServicesToUse;
  /**
   * Options for the disk metrics collector.
   *
   * @default {"devices":{"includes":null,"excludes":null}}
   */
  disk?: {
    /**
     * Lists of device name patterns to include or exclude in gathering
     * I/O utilization metrics.
     *
     * @default {"includes":["*"],"excludes":null}
     */
    devices?: VectorSourcesHostMetricsFilterList;
  };
  /**
   * Options for the filesystem metrics collector.
   */
  filesystem?: {
    /**
     * Lists of device name patterns to include or exclude in gathering
     * usage metrics.
     *
     * @default {"includes":["*"],"excludes":null}
     */
    devices?: VectorSourcesHostMetricsFilterList;
    /**
     * Lists of filesystem name patterns to include or exclude in gathering
     * usage metrics.
     *
     * @default {"includes":["*"],"excludes":null}
     */
    filesystems?: VectorSourcesHostMetricsFilterList;
    /**
     * Lists of mount point path patterns to include or exclude in gathering
     * usage metrics.
     *
     * @default {"includes":["*"],"excludes":null}
     */
    mountpoints?: VectorSourcesHostMetricsFilterList;
  };
  /**
   * Overrides the default namespace for the metrics emitted by the source.
   *
   * @default "host"
   */
  namespace?: string | null;
  /**
   * Options for the network metrics collector.
   *
   * @default {"devices":{"includes":null,"excludes":null}}
   */
  network?: {
    /**
     * Lists of device name patterns to include or exclude in gathering
     * network utilization metrics.
     *
     * @default {"includes":["*"],"excludes":null}
     */
    devices?: VectorSourcesHostMetricsFilterList;
  };
  /**
   * Options for the process metrics collector.
   *
   * @default {"processes":{"includes":null,"excludes":null}}
   */
  process?: {
    /**
     * Lists of process name patterns to include or exclude.
     *
     * @default {"includes":["*"],"excludes":null}
     */
    processes?: VectorSourcesHostMetricsFilterList;
  };
  /**
   * The interval between metric gathering, in seconds.
   *
   * @default 15
   */
  scrape_interval_secs?: SerdeWithDurationSeconds;
  [k: string]: unknown | undefined;
}
/**
 * This collector is only available on Linux systems, and only supports either version 2 or hybrid cgroups.
 */
export interface OptionsForTheCgroupsControllerGroupsMetricsCollector1 {
  /**
   * The base cgroup name to provide metrics for.
   */
  base?: CoreOptionOptionStdPathPathBuf;
  /**
   * Base cgroup directory, for testing use only
   */
  base_dir?: CoreOptionOptionStdPathPathBuf;
  /**
   * Lists of cgroup name patterns to include or exclude in gathering
   * usage metrics.
   *
   * @default {"includes":["*"],"excludes":null}
   */
  groups?: VectorSourcesHostMetricsFilterList;
  /**
   * The number of levels of the cgroups hierarchy for which to report metrics.
   *
   * A value of `1` means the root or named cgroup.
   *
   * @default 100
   */
  levels?: number;
}
/**
 * Filtering configuration.
 */
export interface VectorSourcesHostMetricsFilterList {
  excludes?: AnyPatternsWhichShouldBeExcluded;
  includes?: AnyPatternsWhichShouldBeIncluded;
}
/**
 * Configuration for the `http_server` source.
 */
export interface VectorSourcesHttpServerSimpleHttpConfig {
  /**
   * This setting is **deprecated** in favor of enabling `acknowledgements` at the [global][global_acks] or sink level.
   *
   * Enabling or disabling acknowledgements at the source level has **no effect** on acknowledgement behavior.
   *
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [global_acks]: https://vector.dev/docs/reference/configuration/global-options/#acknowledgements
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledByThisSource;
  /**
   * It _must_ include a port.
   */
  address: StdlibSocketAddr;
  auth?: CoreOptionOptionVectorCommonHttpServerAuthHttpServerAuthConfig;
  decoding?: CoreOptionOptionCodecsDecodingDeserializerConfig;
  /**
   * For `json` and `ndjson` encodings, the fields of the JSON objects are output as separate fields.
   * @deprecated
   * @default null
   */
  encoding?: CoreOptionOptionVectorSourcesUtilBodyDecodingEncoding;
  framing?: CoreOptionOptionCodecsDecodingFramingConfig;
  /**
   * A list of HTTP headers to include in the log event.
   *
   * Accepts the wildcard (`*`) character for headers matching a specified pattern.
   *
   * Specifying "*" results in all headers included in the log event.
   *
   * These headers are not included in the JSON payload if a field with a conflicting name exists.
   *
   * @default []
   */
  headers?: string[];
  /**
   * If set, the name of the log field used to add the remote IP to each event
   *
   * @default ""
   */
  host_key?: VectorLookupLookupV2OptionalPathOptionalValuePath;
  /**
   * Configuration of HTTP server keepalive parameters.
   *
   * @default {"max_connection_age_secs":300,"max_connection_age_jitter_factor":0.1}
   */
  keepalive?: VectorHttpKeepaliveConfig;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * Specifies the action of the HTTP request.
   *
   * @default "POST"
   */
  method?: VectorSourcesUtilHttpMethodHttpMethod;
  /**
   * The URL path on which log event POST requests are sent.
   *
   * @default "/"
   */
  path?: string;
  /**
   * The event key in which the requested URL path used to send the request is stored.
   *
   * @default "path"
   */
  path_key?: VectorLookupLookupV2OptionalPathOptionalValuePath;
  /**
   * A list of URL query parameters to include in the log event.
   *
   * Accepts the wildcard (`*`) character for query parameters matching a specified pattern.
   *
   * Specifying "*" results in all query parameters included in the log event.
   *
   * These override any values included in the body with conflicting names.
   *
   * @default []
   */
  query_parameters?: string[];
  /**
   * Specifies the HTTP response status code that will be returned on successful requests.
   *
   * @default 200
   */
  response_code?: HttpStatusCode;
  /**
   * Whether or not to treat the configured `path` as an absolute path.
   *
   * If set to `true`, only requests using the exact URL path specified in `path` are accepted. Otherwise,
   * requests sent to a URL path that starts with the value of `path` are accepted.
   *
   * With `strict_path` set to `false` and `path` set to `""`, the configured HTTP source accepts requests from
   * any URL path.
   *
   * @default true
   */
  strict_path?: boolean;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsEnableableConfig;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `http_client` source.
 */
export interface VectorSourcesHttpClientClientHttpClientConfig {
  /**
   * HTTP Authentication.
   */
  auth?: CoreOptionOptionVectorHttpAuth;
  /**
   * @default null
   */
  body?: RawDataToSendAsTheHTTPRequestBody;
  /**
   * Configures how events are decoded from raw bytes. Note some decoders can also determine the event output
   * type (log, metric, trace).
   *
   * @default {"codec":"bytes"}
   */
  decoding?: CodecsDecodingDeserializerConfig;
  /**
   * The HTTP endpoint to collect events from.
   *
   * The full path must be specified.
   */
  endpoint: string;
  /**
   * Framing to use in the decoding.
   *
   * @default {"method":"bytes"}
   */
  framing?: CodecsDecodingFramingConfig;
  /**
   * @default {}
   */
  headers?: HeadersToApplyToTheHTTPRequests;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * Specifies the method of the HTTP request.
   *
   * @default "GET"
   */
  method?: VectorSourcesUtilHttpMethodHttpMethod;
  /**
   * @default {}
   */
  query?: CustomParametersForTheHTTPRequestQueryString;
  /**
   * The interval between scrapes. Requests are run concurrently so if a scrape takes longer
   * than the interval a new scrape will be started. This can take extra resources, set the timeout
   * to a value lower than the scrape interval to prevent this from happening.
   *
   * @default 15
   */
  scrape_interval_secs?: SerdeWithDurationSeconds;
  /**
   * The timeout for each scrape request.
   *
   * @default 5
   */
  scrape_timeout_secs?: SerdeWithDurationFractionalSeconds;
  /**
   * TLS configuration.
   */
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
}
/**
 * One or more values for the same header can be provided.
 */
export interface HeadersToApplyToTheHTTPRequests {
  [k: string]: string[] | undefined;
}
/**
 * One or more values for the same parameter key can be provided.
 *
 * The parameters provided in this option are appended to any parameters
 * manually provided in the `endpoint` option.
 *
 * VRL functions are supported within query parameters. You can
 * use functions like `now()` to dynamically modify query
 * parameter values.
 */
export interface CustomParametersForTheHTTPRequestQueryString {
  [k: string]: VectorHttpQueryParameterValue | undefined;
}
/**
 * Configuration for the `internal_logs` source.
 */
export interface VectorSourcesInternalLogsInternalLogsConfig {
  /**
   * By default, the [global `log_schema.host_key` option][global_host_key] is used.
   *
   * Set to `""` to suppress this key.
   *
   * [global_host_key]: https://vector.dev/docs/reference/configuration/global-options/#log_schema.host_key
   */
  host_key?: CoreOptionOptionVectorLookupLookupV2OptionalPathOptionalValuePath;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * By default, `"pid"` is used.
   *
   * Set to `""` to suppress this key.
   *
   * @default "pid"
   */
  pid_key?: VectorLookupLookupV2OptionalPathOptionalValuePath;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `internal_metrics` source.
 */
export interface VectorSourcesInternalMetricsInternalMetricsConfig {
  /**
   * Overrides the default namespace for the metrics emitted by the source.
   *
   * @default "vector"
   */
  namespace?: string;
  /**
   * The interval between metric gathering, in seconds.
   *
   * @default 1
   */
  scrape_interval_secs?: SerdeWithDurationFractionalSeconds;
  /**
   * Tag configuration for the `internal_metrics` source.
   *
   * @default {"host_key":null,"pid_key":null}
   */
  tags?: {
    /**
     * The value is the peer host's address, including the port. For example, `1.2.3.4:9000`.
     *
     * By default, the [global `log_schema.host_key` option][global_host_key] is used.
     *
     * Set to `""` to suppress this key.
     *
     * [global_host_key]: https://vector.dev/docs/reference/configuration/global-options/#log_schema.host_key
     */
    host_key?: CoreOptionOptionVectorLookupLookupV2OptionalPathOptionalValuePath;
    /**
     * Sets the name of the tag to use to add the current process ID to each metric.
     *
     * By default, this is not set and the tag is not automatically added.
     */
    pid_key?: string | null;
  };
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `journald` source.
 */
export interface VectorSourcesJournaldJournaldConfig {
  /**
   * This setting is **deprecated** in favor of enabling `acknowledgements` at the [global][global_acks] or sink level.
   *
   * Enabling or disabling acknowledgements at the source level has **no effect** on acknowledgement behavior.
   *
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [global_acks]: https://vector.dev/docs/reference/configuration/global-options/#acknowledgements
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledByThisSource;
  /**
   * The systemd journal is read in batches, and a checkpoint is set at the end of each batch.
   *
   * This option limits the size of the batch.
   *
   * @default 16
   */
  batch_size?: number;
  /**
   * Only include entries that occurred after the current boot of the system.
   *
   * @default true
   */
  current_boot_only?: boolean;
  /**
   * By default, the [global `data_dir` option][global_data_dir] is used.
   * Make sure the running user has write permissions to this directory.
   *
   * If this directory is specified, then Vector will attempt to create it.
   *
   * [global_data_dir]: https://vector.dev/docs/reference/configuration/global-options/#data_dir
   *
   * @default null
   */
  data_dir?: CoreOptionOptionStdPathPathBuf;
  /**
   * Whether to emit the [__CURSOR field][cursor]. See also [sd_journal_get_cursor][get_cursor].
   *
   * [cursor]: https://www.freedesktop.org/software/systemd/man/latest/systemd.journal-fields.html#Address%20Fields
   * [get_cursor]: https://www.freedesktop.org/software/systemd/man/latest/sd_journal_get_cursor.html
   *
   * @default false
   */
  emit_cursor?: boolean;
  /**
   * @default {}
   */
  exclude_matches?: AListOfSetsOfFieldValuePairsThatIfAnyArePresentInAJournalEntryExcludesTheEntryFromThisSource;
  /**
   * A list of unit names to exclude from monitoring.
   *
   * Unit names lacking a `.` have `.service` appended to make them a valid service unit
   * name.
   *
   * @default []
   */
  exclude_units?: string[];
  /**
   * A list of extra command line arguments to pass to `journalctl`.
   *
   * If specified, it is merged to the command line arguments as-is.
   *
   * @default []
   */
  extra_args?: string[];
  /**
   * @default {}
   */
  include_matches?: AListOfSetsOfFieldValuePairsToMonitor;
  /**
   * A list of unit names to monitor.
   *
   * If empty or not present, all units are accepted.
   *
   * Unit names lacking a `.` have `.service` appended to make them a valid service unit name.
   *
   * **Note:** This option matches only the `_SYSTEMD_UNIT` field, which is narrower than `journalctl --unit`.
   * Messages from systemd about unit lifecycle (start/stop) have `_SYSTEMD_UNIT=init.scope` and will not match.
   * To capture these, explicitly include `init.scope` or use `include_matches` for finer control.
   *
   * @default []
   */
  include_units?: string[];
  /**
   * If not set, `journalctl` uses the default system journal path.
   *
   * @default null
   */
  journal_directory?: CoreOptionOptionStdPathPathBuf;
  /**
   * The [journal namespace][journal-namespace].
   *
   * This value is passed to `journalctl` through the [`--namespace` option][journalctl-namespace-option].
   * If not set, `journalctl` uses the default namespace.
   *
   * [journal-namespace]: https://www.freedesktop.org/software/systemd/man/systemd-journald.service.html#Journal%20Namespaces
   * [journalctl-namespace-option]: https://www.freedesktop.org/software/systemd/man/journalctl.html#--namespace=NAMESPACE
   *
   * @default null
   */
  journal_namespace?: string | null;
  /**
   * If not set, a search is done for the `journalctl` path.
   *
   * @default null
   */
  journalctl_path?: CoreOptionOptionStdPathPathBuf;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * Enables remapping the `PRIORITY` field from an integer to string value.
   *
   * Has no effect unless the value of the field is already an integer.
   * @deprecated
   * @default false
   */
  remap_priority?: boolean;
  /**
   * Only include entries that appended to the journal after the entries have been read.
   *
   * @default false
   */
  since_now?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * If `exclude_units` is specified, it is merged into this list.
 */
export interface AListOfSetsOfFieldValuePairsThatIfAnyArePresentInAJournalEntryExcludesTheEntryFromThisSource {
  [k: string]: string[] | undefined;
}
/**
 * If empty or not present, all journal fields are accepted.
 *
 * If `include_units` is specified, it is merged into this list.
 */
export interface AListOfSetsOfFieldValuePairsToMonitor {
  [k: string]: string[] | undefined;
}
/**
 * Configuration for the `kubernetes_logs` source.
 */
export interface VectorSourcesKubernetesLogsConfig {
  /**
   * Whether or not to automatically merge partial events.
   *
   * Partial events are messages that were split by the Kubernetes Container Runtime
   * log driver.
   */
  auto_partial_merge?: boolean;
  /**
   * By default, the [global `data_dir` option][global_data_dir] is used.
   * Make sure the running user has write permissions to this directory.
   *
   * If this directory is specified, then Vector will attempt to create it.
   *
   * [global_data_dir]: https://vector.dev/docs/reference/configuration/global-options/#data_dir
   */
  data_dir?: CoreOptionOptionStdPathPathBuf;
  /**
   * A longer delay allows for continued enrichment of logs after the originating Pod is
   * removed. If relevant metadata has been removed, the log is forwarded un-enriched and a
   * warning is emitted.
   */
  delay_deletion_ms?: SerdeWithDurationMilliSeconds;
  /**
   * A list of glob patterns to exclude from reading the files.
   */
  exclude_paths_glob_patterns?: StdlibPathBuf[];
  /**
   * Specifies the [field selector][field_selector] to filter Pods with, to be used in addition
   * to the built-in [Node][node] filter.
   *
   * The built-in Node filter uses `self_node_name` to only watch Pods located on the same Node.
   *
   * [field_selector]: https://kubernetes.io/docs/concepts/overview/working-with-objects/field-selectors/
   * [node]: https://kubernetes.io/docs/concepts/architecture/nodes/
   */
  extra_field_selector?: string;
  /**
   * Specifies the [label selector][label_selector] to filter [Pods][pods] with, to be used in
   * addition to the built-in [exclude][exclude] filter.
   *
   * [label_selector]: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/#label-selectors
   * [pods]: https://kubernetes.io/docs/concepts/workloads/pods/
   * [exclude]: https://vector.dev/docs/reference/configuration/sources/kubernetes_logs/#pod-exclusion
   */
  extra_label_selector?: string;
  /**
   * Specifies the [label selector][label_selector] to filter [Namespaces][namespaces] with, to
   * be used in addition to the built-in [exclude][exclude] filter.
   *
   * [label_selector]: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/#label-selectors
   * [namespaces]: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/
   * [exclude]: https://vector.dev/docs/reference/configuration/sources/kubernetes_logs/#namespace-exclusion
   */
  extra_namespace_label_selector?: string;
  /**
   * The number of lines to read for generating the checksum.
   *
   * If your files share a common header that is not always a fixed size,
   *
   * If the file has less than this amount of lines, it won't be read at all.
   */
  fingerprint_lines?: number;
  /**
   * This is quite efficient, yet might still create some load on the
   * file system; in addition, it is currently coupled with checksum dumping
   * in the underlying file server, so setting it too low may introduce
   * a significant overhead.
   */
  glob_minimum_cooldown_ms?: SerdeWithDurationMilliSeconds;
  /**
   * Ignore files with a data modification date older than the specified number of seconds.
   *
   * @default null
   */
  ignore_older_secs?: number | null;
  /**
   * A list of glob patterns to include while reading the files.
   */
  include_paths_glob_patterns?: StdlibPathBuf[];
  /**
   * This is useful to compute the latency between important event processing
   * stages. For example, the time delta between when a log line was written and when it was
   * processed by the `kubernetes_logs` source.
   */
  ingestion_timestamp_field?: CoreOptionOptionVectorLookupLookupV2OptionalPathOptionalTargetPath;
  /**
   * Specifies whether or not to enrich logs with namespace fields.
   *
   * Setting to `false` prevents Vector from pulling in namespaces and thus namespace label fields will not
   * be available. This helps reduce load on the `kube-apiserver` and lowers daemonset memory usage in clusters
   * with many namespaces.
   *
   * @default true
   */
  insert_namespace_fields?: boolean;
  /**
   * Configuration of internal metrics for file-based components.
   *
   * @default {"include_file_tag":false}
   */
  internal_metrics?: VectorInternalEventsFileFileInternalMetricsConfig;
  /**
   * If not set, a connection to Kubernetes is made using the in-cluster configuration.
   *
   * [kubeconfig]: https://kubernetes.io/docs/concepts/configuration/organize-cluster-access-kubeconfig/
   */
  kube_config_file?: CoreOptionOptionStdPathPathBuf;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * The maximum number of bytes a line can contain before being discarded.
   *
   * This protects against malformed lines or tailing incorrect files.
   */
  max_line_bytes?: number;
  /**
   * The maximum number of bytes a line can contain - after merging - before being discarded.
   *
   * This protects against malformed lines or tailing incorrect files.
   *
   * Note that, if auto_partial_merge is false, this config will be ignored. Also, if max_line_bytes is too small to reach the continuation character, then this
   * config will have no practical impact (the same is true of `auto_partial_merge`). Finally, the smaller of `max_merged_line_bytes` and `max_line_bytes` will apply
   * if auto_partial_merge is true, so if this is set to be 1 MiB, for example, but `max_line_bytes` is set to ~2.5 MiB, then every line greater than 1 MiB will be dropped.
   */
  max_merged_line_bytes?: number | null;
  /**
   * Max amount of bytes to read from a single file before switching over to the next file.
   * **Note:** This does not apply when `oldest_first` is `true`.
   *
   * This allows distributing the reads more or less evenly across
   * the files.
   */
  max_read_bytes?: number;
  /**
   * Configuration for how the events are enriched with Namespace metadata.
   *
   * @default {"namespace_labels":".kubernetes.namespace_labels"}
   */
  namespace_annotation_fields?: {
    /**
     * Set to `""` to suppress this key.
     */
    namespace_labels?: VectorLookupLookupV2OptionalPathOptionalTargetPath;
  };
  /**
   * Configuration for how the events are enriched with Node metadata.
   *
   * @default {"node_labels":".kubernetes.node_labels"}
   */
  node_annotation_fields?: {
    /**
     * Set to `""` to suppress this key.
     */
    node_labels?: VectorLookupLookupV2OptionalPathOptionalTargetPath;
  };
  /**
   * Instead of balancing read capacity fairly across all watched files, prioritize draining the oldest files before moving on to read data from more recent files.
   *
   * @default true
   */
  oldest_first?: boolean;
  /**
   * Configuration for how the events are enriched with Pod metadata.
   */
  pod_annotation_fields?: {
    /**
     * Set to `""` to suppress this key.
     */
    container_id?: VectorLookupLookupV2OptionalPathOptionalTargetPath;
    /**
     * Set to `""` to suppress this key.
     */
    container_image?: VectorLookupLookupV2OptionalPathOptionalTargetPath;
    /**
     * Set to `""` to suppress this key.
     */
    container_image_id?: VectorLookupLookupV2OptionalPathOptionalTargetPath;
    /**
     * Set to `""` to suppress this key.
     */
    container_name?: VectorLookupLookupV2OptionalPathOptionalTargetPath;
    /**
     * Set to `""` to suppress this key.
     */
    pod_annotations?: VectorLookupLookupV2OptionalPathOptionalTargetPath;
    /**
     * Set to `""` to suppress this key.
     */
    pod_ip?: VectorLookupLookupV2OptionalPathOptionalTargetPath;
    /**
     * Set to `""` to suppress this key.
     */
    pod_ips?: VectorLookupLookupV2OptionalPathOptionalTargetPath;
    /**
     * Set to `""` to suppress this key.
     */
    pod_labels?: VectorLookupLookupV2OptionalPathOptionalTargetPath;
    /**
     * Set to `""` to suppress this key.
     */
    pod_name?: VectorLookupLookupV2OptionalPathOptionalTargetPath;
    /**
     * Set to `""` to suppress this key.
     */
    pod_namespace?: VectorLookupLookupV2OptionalPathOptionalTargetPath;
    /**
     * Set to `""` to suppress this key.
     */
    pod_node_name?: VectorLookupLookupV2OptionalPathOptionalTargetPath;
    /**
     * Set to `""` to suppress this key.
     */
    pod_owner?: VectorLookupLookupV2OptionalPathOptionalTargetPath;
    /**
     * Set to `""` to suppress this key.
     */
    pod_uid?: VectorLookupLookupV2OptionalPathOptionalTargetPath;
  };
  /**
   * File position to use when reading a new file.
   *
   * @default "beginning"
   */
  read_from?: FileSourceCommonReadFromConfig;
  /**
   * How long to keep an open handle to a rotated log file.
   * The default value represents "no limit"
   */
  rotate_wait_secs?: SerdeWithDurationSeconds;
  /**
   * The name of the Kubernetes [Node][node] that is running.
   *
   * Configured to use an environment variable by default, to be evaluated to a value provided by
   * Kubernetes at Pod creation.
   *
   * [node]: https://kubernetes.io/docs/concepts/architecture/nodes/
   */
  self_node_name?: string;
  /**
   * The default time zone for timestamps without an explicit zone.
   */
  timezone?: CoreOptionOptionVrlCompilerDatetimeTimeZone;
  /**
   * Determines if requests to the kube-apiserver can be served by a cache.
   */
  use_apiserver_cache?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `logstash` source.
 */
export interface VectorSourcesLogstashLogstashConfig {
  /**
   * This setting is **deprecated** in favor of enabling `acknowledgements` at the [global][global_acks] or sink level.
   *
   * Enabling or disabling acknowledgements at the source level has **no effect** on acknowledgement behavior.
   *
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [global_acks]: https://vector.dev/docs/reference/configuration/global-options/#acknowledgements
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledByThisSource;
  /**
   * If a socket address is used, it _must_ include a port.
   */
  address: TheSocketAddressToListenForConnectionsOnOrSystemdNToUseTheNthSocketPassedBySystemdSocketActivation;
  /**
   * The maximum number of TCP connections that are allowed at any given time.
   */
  connection_limit?: number | null;
  keepalive?: CoreOptionOptionVectorCoreTcpTcpKeepaliveConfig;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  permit_origin?: CoreOptionOptionVectorCoreIpallowlistIpAllowlistConfig;
  /**
   * The size of the receive buffer used for each connection.
   */
  receive_buffer_bytes?: number | null;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsSourceConfig;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `mongodb_metrics` source.
 */
export interface VectorSourcesMongodbMetricsMongoDbMetricsConfig {
  /**
   * A list of MongoDB instances to scrape.
   *
   * Each endpoint must be in the [Connection String URI Format](https://www.mongodb.com/docs/manual/reference/connection-string/).
   */
  endpoints: string[];
  /**
   * Overrides the default namespace for the metrics emitted by the source.
   *
   * If set to an empty string, no namespace is added to the metrics.
   *
   * By default, `mongodb` is used.
   *
   * @default "mongodb"
   */
  namespace?: string;
  /**
   * The interval between scrapes, in seconds.
   *
   * @default 15
   */
  scrape_interval_secs?: SerdeWithDurationSeconds;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `nats` source.
 */
export interface VectorSourcesNatsConfigNatsSourceConfig {
  auth?: CoreOptionOptionVectorNatsNatsAuthConfig;
  /**
   * A [name][nats_connection_name] assigned to the NATS connection.
   *
   * [nats_connection_name]: https://docs.nats.io/using-nats/developer/connecting/name
   */
  connection_name: string;
  /**
   * Configures how events are decoded from raw bytes. Note some decoders can also determine the event output
   * type (log, metric, trace).
   *
   * @default {"codec":"bytes"}
   */
  decoding?: CodecsDecodingDeserializerConfig;
  /**
   * Framing handles how events are separated when encoded in a raw byte form, where each event is
   * a frame that must be prefixed, or delimited, in a way that marks where an event begins and
   * ends within the byte stream.
   *
   * @default {"method":"bytes"}
   */
  framing?: CodecsDecodingFramingConfig;
  /**
   * Configuration for NATS JetStream.
   *
   * @default null
   */
  jetstream?:
    | null
    /**
     * Configuration for NATS JetStream.
     */
    | {
        /**
         * @default {"batch":200,"max_bytes":0}
         */
        batch_config?: BatchSettingsForAJetStreamPullConsumer;
        /**
         * The name of the durable consumer to pull from.
         */
        consumer: string;
        /**
         * The name of the stream to bind to.
         */
        stream: string;
      };
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * The NATS queue group to join.
   */
  queue?: string | null;
  /**
   * The NATS [subject][nats_subject] to pull messages from.
   *
   * [nats_subject]: https://docs.nats.io/nats-concepts/subjects
   */
  subject: string;
  /**
   * The `NATS` subject key.
   *
   * @default "subject"
   */
  subject_key_field?: VectorLookupLookupV2OptionalPathOptionalValuePath;
  /**
   * The buffer capacity of the underlying NATS subscriber.
   *
   * This value determines how many messages the NATS subscriber buffers
   * before incoming messages are dropped.
   *
   * See the [async_nats documentation][async_nats_subscription_capacity] for more information.
   *
   * [async_nats_subscription_capacity]: https://docs.rs/async-nats/latest/async_nats/struct.ConnectOptions.html#method.subscription_capacity
   *
   * @default 65536
   */
  subscriber_capacity?: number;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsEnableableConfig;
  /**
   * The NATS URL to connect to.
   *
   * The URL takes the form of `nats://server:port`.
   * If the port is not specified it defaults to 4222.
   */
  url: string;
  [k: string]: unknown | undefined;
}
/**
 * By default, messages are pulled in batches of up to 200.
 * Each pull request expires after 30 seconds if not fulfilled.
 * There is no explicit maximum byte size per batch unless specified.
 *
 * **Note:** These defaults follow the `async-nats` crate’s `StreamBuilder`.
 */
export interface BatchSettingsForAJetStreamPullConsumer {
  /**
   * The maximum number of messages to pull in a single batch.
   *
   * @default 200
   */
  batch?: number;
  /**
   * The maximum total byte size for a batch. The pull request will be
   * fulfilled when either `size` or `max_bytes` is reached.
   *
   * @default 0
   */
  max_bytes?: number;
}
/**
 * Configuration for the `nginx_metrics` source.
 */
export interface VectorSourcesNginxMetricsNginxMetricsConfig {
  auth?: CoreOptionOptionVectorHttpAuth;
  /**
   * A list of NGINX instances to scrape.
   *
   * Each endpoint must be a valid HTTP/HTTPS URI pointing to an NGINX instance that has the
   * `ngx_http_stub_status_module` module enabled.
   */
  endpoints: string[];
  /**
   * Overrides the default namespace for the metrics emitted by the source.
   *
   * If set to an empty string, no namespace is added to the metrics.
   *
   * By default, `nginx` is used.
   *
   * @default "nginx"
   */
  namespace?: string;
  /**
   * The interval between scrapes.
   *
   * @default 15
   */
  scrape_interval_secs?: SerdeWithDurationSeconds;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `okta` source.
 */
export interface VectorSourcesOktaClientOktaConfig {
  /**
   * The Okta subdomain to scrape
   */
  domain: string;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * The interval between scrapes. Requests are run concurrently so if a scrape takes longer
   * than the interval, a new scrape will be started. This can take extra resources, set the timeout
   * to a value lower than the scrape interval to prevent this from happening.
   *
   * @default 15
   */
  scrape_interval_secs?: SerdeWithDurationSeconds;
  /**
   * The timeout for each scrape request.
   *
   * @default 5
   */
  scrape_timeout_secs?: SerdeWithDurationFractionalSeconds;
  /**
   * The time to look back for logs. This is used to determine the start time of the first request
   * (that is, the earliest log to fetch)
   */
  since?: number | null;
  /**
   * TLS configuration.
   */
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  /**
   * API token for authentication
   */
  token: string;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `opentelemetry` source.
 */
export interface VectorSourcesOpentelemetryConfigOpentelemetryConfig {
  /**
   * This setting is **deprecated** in favor of enabling `acknowledgements` at the [global][global_acks] or sink level.
   *
   * Enabling or disabling acknowledgements at the source level has **no effect** on acknowledgement behavior.
   *
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [global_acks]: https://vector.dev/docs/reference/configuration/global-options/#acknowledgements
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledByThisSource;
  /**
   * Configuration for the `opentelemetry` gRPC server.
   */
  grpc: {
    /**
     * It _must_ include a port.
     */
    address: StdlibSocketAddr;
    /**
     * @default null
     */
    tls?: CoreOptionOptionVectorCoreTlsSettingsTlsEnableableConfig;
  };
  /**
   * Configuration for the `opentelemetry` HTTP server.
   */
  http: {
    /**
     * It _must_ include a port.
     */
    address: StdlibSocketAddr;
    /**
     * A list of HTTP headers to include in the log event.
     *
     * Accepts the wildcard (`*`) character for headers matching a specified pattern.
     *
     * Specifying "*" results in all headers included in the log event.
     *
     * These headers are not included in the JSON payload if a field with a conflicting name exists.
     *
     * @default []
     */
    headers?: string[];
    /**
     * Configuration of HTTP server keepalive parameters.
     *
     * @default {"max_connection_age_secs":300,"max_connection_age_jitter_factor":0.1}
     */
    keepalive?: VectorHttpKeepaliveConfig;
    /**
     * @default null
     */
    tls?: CoreOptionOptionVectorCoreTlsSettingsTlsEnableableConfig;
  };
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * Setting this field will override the legacy mapping of OTEL protos to Vector events and use the proto directly.
   *
   * One major caveat here is that the incoming metrics will be parsed as logs but they will preserve the OTLP format.
   * This means that components that work on metrics, will not be compatible with this output.
   * However, these events can be forwarded directly to a downstream OTEL collector.
   *
   * @default false
   */
  use_otlp_decoding?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `postgresql_metrics` source.
 */
export interface VectorSourcesPostgresqlMetricsPostgresqlMetricsConfig {
  /**
   * A list of PostgreSQL instances to scrape.
   *
   * Each endpoint must be in the [Connection URI
   * format](https://www.postgresql.org/docs/current/libpq-connect.html#id-1.7.3.8.3.6).
   */
  endpoints: string[];
  /**
   * A list of databases to match (by using [POSIX Regular
   * Expressions](https://www.postgresql.org/docs/current/functions-matching.html#FUNCTIONS-POSIX-REGEXP)) against
   * the `datname` column for which you don’t want to collect metrics from.
   *
   * Specifying `""` includes metrics where `datname` is `NULL`.
   *
   * This can be used in conjunction with `include_databases`.
   */
  exclude_databases?: string[] | null;
  /**
   * A list of databases to match (by using [POSIX Regular
   * Expressions](https://www.postgresql.org/docs/current/functions-matching.html#FUNCTIONS-POSIX-REGEXP)) against
   * the `datname` column for which you want to collect metrics from.
   *
   * If not set, metrics are collected from all databases. Specifying `""` includes metrics where `datname` is
   * `NULL`.
   *
   * This can be used in conjunction with `exclude_databases`.
   */
  include_databases?: string[] | null;
  /**
   * Overrides the default namespace for the metrics emitted by the source.
   *
   * @default "postgresql"
   */
  namespace?: string;
  /**
   * The interval between scrapes.
   *
   * @default 15
   */
  scrape_interval_secs?: SerdeWithDurationSeconds;
  /**
   * Configuration of TLS when connecting to PostgreSQL.
   */
  tls?:
    | null
    /**
     * Configuration of TLS when connecting to PostgreSQL.
     */
    | {
        /**
         * The certificate must be in the DER or PEM (X.509) format.
         */
        ca_file: StdlibPathBuf;
      };
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `prometheus_pushgateway` source.
 */
export interface VectorSourcesPrometheusPushgatewayPrometheusPushgatewayConfig {
  /**
   * This setting is **deprecated** in favor of enabling `acknowledgements` at the [global][global_acks] or sink level.
   *
   * Enabling or disabling acknowledgements at the source level has **no effect** on acknowledgement behavior.
   *
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [global_acks]: https://vector.dev/docs/reference/configuration/global-options/#acknowledgements
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledByThisSource;
  /**
   * The address _must_ include a port.
   */
  address: StdlibSocketAddr;
  /**
   * Whether to aggregate values across pushes.
   *
   * Only applies to counters and histograms as gauges and summaries can't be
   * meaningfully aggregated.
   *
   * @default false
   */
  aggregate_metrics?: boolean;
  auth?: CoreOptionOptionVectorCommonHttpServerAuthHttpServerAuthConfig;
  /**
   * Configuration of HTTP server keepalive parameters.
   *
   * @default {"max_connection_age_secs":300,"max_connection_age_jitter_factor":0.1}
   */
  keepalive?: VectorHttpKeepaliveConfig;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsEnableableConfig;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `prometheus_remote_write` source.
 */
export interface VectorSourcesPrometheusRemoteWritePrometheusRemoteWriteConfig {
  /**
   * This setting is **deprecated** in favor of enabling `acknowledgements` at the [global][global_acks] or sink level.
   *
   * Enabling or disabling acknowledgements at the source level has **no effect** on acknowledgement behavior.
   *
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [global_acks]: https://vector.dev/docs/reference/configuration/global-options/#acknowledgements
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledByThisSource;
  /**
   * The address _must_ include a port.
   */
  address: StdlibSocketAddr;
  auth?: CoreOptionOptionVectorCommonHttpServerAuthHttpServerAuthConfig;
  /**
   * Configuration of HTTP server keepalive parameters.
   *
   * @default {"max_connection_age_secs":300,"max_connection_age_jitter_factor":0.1}
   */
  keepalive?: VectorHttpKeepaliveConfig;
  /**
   * Defines the behavior for handling conflicting metric metadata.
   *
   * @default "reject"
   */
  metadata_conflict_strategy?:
    /**
     * Silently ignore metadata conflicts, keeping the first metadata entry. This aligns with Prometheus/Thanos behavior.
     */
    | 'ignore'
    /**
     * Reject requests with conflicting metadata by returning an HTTP 400 error. This is the default to preserve backwards compatibility.
     */
    | 'reject';
  /**
   * The URL path on which metric POST requests are accepted.
   *
   * @default "/"
   */
  path?: string;
  /**
   * Whether to skip/discard received samples with NaN values.
   *
   * When enabled, any metric sample with a NaN value will be filtered out
   * during parsing, preventing downstream processing of invalid metrics.
   *
   * @default false
   */
  skip_nan_values?: boolean;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsEnableableConfig;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `prometheus_scrape` source.
 */
export interface VectorSourcesPrometheusScrapePrometheusScrapeConfig {
  auth?: CoreOptionOptionVectorHttpAuth;
  /**
   * The tag name added to each event representing the scraped instance's endpoint.
   *
   * The tag value is the endpoint of the scraped instance.
   */
  endpoint_tag?: string | null;
  /**
   * Endpoints to scrape metrics from.
   */
  endpoints: string[];
  /**
   * Controls how tag conflicts are handled if the scraped source has tags to be added.
   *
   * If `true`, the new tag is not added if the scraped metric has the tag already. If `false`, the conflicting tag
   * is renamed by prepending `exported_` to the original name.
   *
   * This matches Prometheus’ `honor_labels` configuration.
   *
   * @default false
   */
  honor_labels?: boolean;
  /**
   * The tag name added to each event representing the scraped instance's `host:port`.
   *
   * The tag value is the host and port of the scraped instance.
   */
  instance_tag?: string | null;
  /**
   * @default {}
   */
  query?: CustomParametersForTheScrapeRequestQueryString;
  /**
   * The interval between scrapes. Requests are run concurrently so if a scrape takes longer
   * than the interval a new scrape will be started. This can take extra resources, set the timeout
   * to a value lower than the scrape interval to prevent this from happening.
   *
   * @default 15
   */
  scrape_interval_secs?: SerdeWithDurationSeconds;
  /**
   * The timeout for each scrape request.
   *
   * @default 5
   */
  scrape_timeout_secs?: SerdeWithDurationFractionalSeconds;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsConfig;
  [k: string]: unknown | undefined;
}
/**
 * One or more values for the same parameter key can be provided. The parameters provided in this option are
 * appended to any parameters manually provided in the `endpoints` option. This option is especially useful when
 * scraping the `/federate` endpoint.
 */
export interface CustomParametersForTheScrapeRequestQueryString {
  [k: string]: VectorHttpQueryParameterValue | undefined;
}
/**
 * Configuration for the `pulsar` source.
 */
export interface VectorSourcesPulsarPulsarSourceConfig {
  /**
   * This setting is **deprecated** in favor of enabling `acknowledgements` at the [global][global_acks] or sink level.
   *
   * Enabling or disabling acknowledgements at the source level has **no effect** on acknowledgement behavior.
   *
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [global_acks]: https://vector.dev/docs/reference/configuration/global-options/#acknowledgements
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledByThisSource;
  /**
   * Authentication configuration.
   */
  auth?:
    | null
    /**
     * Basic authentication.
     */
    | {
        /**
         * Basic authentication name/username.
         *
         * This can be used either for basic authentication (username/password) or JWT authentication.
         * When used for JWT, the value should be `token`.
         */
        name: string;
        /**
         * This can be used either for basic authentication (username/password) or JWT authentication.
         * When used for JWT, the value should be the signed JWT, in the compact representation.
         */
        token: VectorCommonSensitiveStringSensitiveString;
        [k: string]: unknown | undefined;
      }
    /**
     * OAuth authentication.
     */
    | {
        /**
         * OAuth2-specific authentication configuration.
         */
        oauth2: {
          /**
           * The OAuth2 audience.
           */
          audience?: string | null;
          /**
           * The credentials URL.
           *
           * A data URL is also supported.
           */
          credentials_url: string;
          /**
           * The issuer URL.
           */
          issuer_url: string;
          /**
           * The OAuth2 scope.
           */
          scope?: string | null;
        };
        [k: string]: unknown | undefined;
      };
  /**
   * Max count of messages in a batch.
   */
  batch_size?: number | null;
  /**
   * The Pulsar consumer name.
   */
  consumer_name?: string | null;
  /**
   * Dead Letter Queue policy configuration.
   */
  dead_letter_queue_policy?:
    | null
    /**
     * Dead Letter Queue policy configuration.
     */
    | {
        /**
         * Name of the dead letter topic where the failing messages will be sent.
         */
        dead_letter_topic: string;
        /**
         * Maximum number of times that a message will be redelivered before being sent to the dead letter queue.
         */
        max_redeliver_count: number;
      };
  /**
   * Configures how events are decoded from raw bytes. Note some decoders can also determine the event output
   * type (log, metric, trace).
   *
   * @default {"codec":"bytes"}
   */
  decoding?: CodecsDecodingDeserializerConfig;
  /**
   * The endpoint to which the Pulsar client should connect to.
   */
  endpoint: string;
  /**
   * Framing handles how events are separated when encoded in a raw byte form, where each event is
   * a frame that must be prefixed, or delimited, in a way that marks where an event begins and
   * ends within the byte stream.
   *
   * @default {"method":"bytes"}
   */
  framing?: CodecsDecodingFramingConfig;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * The consumer's priority level.
   *
   * The broker follows descending priorities. For example, 0=max-priority, 1, 2,...
   *
   * In Shared subscription type, the broker first dispatches messages to the max priority level consumers if they have permits. Otherwise, the broker considers next priority level consumers.
   */
  priority_level?: number | null;
  /**
   * The Pulsar subscription name.
   */
  subscription_name?: string | null;
  /**
   * TLS options configuration for the Pulsar client.
   *
   * @default null
   */
  tls?:
    | null
    /**
     * TLS options configuration for the Pulsar client.
     */
    | {
        /**
         * File path containing a list of PEM encoded certificates
         */
        ca_file: string;
        /**
         * Enables certificate verification.
         *
         * Do NOT set this to `false` unless you understand the risks of not verifying the validity of certificates.
         */
        verify_certificate?: boolean | null;
        /**
         * Whether hostname verification is enabled when verify_certificate is false
         *
         * Set to true if not specified.
         */
        verify_hostname?: boolean | null;
      };
  /**
   * The Pulsar topic names to read events from.
   */
  topics: string[];
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `redis` source.
 */
export interface VectorSourcesRedisRedisSourceConfig {
  /**
   * The Redis data type (`list` or `channel`) to use.
   *
   * @default "list"
   */
  data_type?:
    /**
     * The `list` data type.
     */
    'list' | TheChannelDataType;
  /**
   * Configures how events are decoded from raw bytes. Note some decoders can also determine the event output
   * type (log, metric, trace).
   *
   * @default {"codec":"bytes"}
   */
  decoding?: CodecsDecodingDeserializerConfig;
  /**
   * Framing handles how events are separated when encoded in a raw byte form, where each event is
   * a frame that must be prefixed, or delimited, in a way that marks where an event begins and
   * ends within the byte stream.
   *
   * @default {"method":"bytes"}
   */
  framing?: CodecsDecodingFramingConfig;
  /**
   * The Redis key to read messages from.
   */
  key: string;
  /**
   * Options for the Redis `list` data type.
   */
  list?:
    | null
    /**
     * Options for the Redis `list` data type.
     */
    | {
        /**
         * Method for getting events from the `list` data type.
         */
        method:
          /**
           * Pop messages from the head of the list.
           */
          | 'lpop'
          /**
           * Pop messages from the tail of the list.
           */
          | 'rpop';
      };
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * The value is the Redis key that the event was read from.
   *
   * By default, this is not set and the field is not automatically added.
   */
  redis_key?: CoreOptionOptionVectorLookupLookupV2OptionalPathOptionalValuePath;
  /**
   * The Redis URL to connect to.
   *
   * The URL must take the form of `protocol://server:port/db` where the `protocol` can either be `redis` or `rediss` for connections secured using TLS.
   */
  url: string;
  [k: string]: unknown | undefined;
}
/**
 * Unix domain socket configuration for the `socket` source.
 */
export interface VectorSourcesSocketUnixUnixConfig {
  /**
   * Configures how events are decoded from raw bytes. Note some decoders can also determine the event output
   * type (log, metric, trace).
   *
   * @default {"codec":"bytes"}
   */
  decoding?: CodecsDecodingDeserializerConfig;
  /**
   * @default null
   */
  framing?: CoreOptionOptionCodecsDecodingFramingConfig;
  /**
   * The value will be the peer host's address, including the port i.e. `1.2.3.4:9000`.
   *
   * By default, the [global `log_schema.host_key` option][global_host_key] is used.
   *
   * Set to `""` to suppress this key.
   *
   * [global_host_key]: https://vector.dev/docs/reference/configuration/global-options/#log_schema.host_key
   *
   * @default "host"
   */
  host_key?: VectorLookupLookupV2OptionalPathOptionalValuePath;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * This should be an absolute path.
   */
  path: StdlibPathBuf;
  /**
   * Unix file mode bits to be applied to the unix socket file as its designated file permissions.
   *
   * Note: The file mode value can be specified in any numeric format supported by your configuration
   * language, but it is most intuitive to use an octal number.
   */
  socket_file_mode?: number | null;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `splunk_hec` source.
 */
export interface VectorSourcesSplunkHecSplunkConfig {
  /**
   * Acknowledgement configuration for the `splunk_hec` source.
   */
  acknowledgements?: {
    /**
     * Whether or not to remove channels after idling for `max_idle_time` seconds.
     *
     * A channel is idling if it is not used for sending data or querying acknowledgement statuses.
     */
    ack_idle_cleanup?: boolean;
    /**
     * Enables end-to-end acknowledgements.
     */
    enabled?: boolean | null;
    /**
     * The amount of time, in seconds, a channel is allowed to idle before removal.
     *
     * Channels can potentially idle for longer than this setting but clients should not rely on such behavior.
     *
     * Minimum of `1`.
     */
    max_idle_time?: number;
    /**
     * The maximum number of Splunk HEC channels clients can use with this source.
     *
     * Minimum of `1`.
     */
    max_number_of_ack_channels?: number;
    /**
     * The maximum number of acknowledgement statuses pending query across all channels.
     *
     * Equivalent to the `max_number_of_acked_requests_pending_query` Splunk HEC setting.
     *
     * Minimum of `1`.
     */
    max_pending_acks?: number;
    /**
     * The maximum number of acknowledgement statuses pending query for a single channel.
     *
     * Equivalent to the `max_number_of_acked_requests_pending_query_per_ack_channel` Splunk HEC setting.
     *
     * Minimum of `1`.
     */
    max_pending_acks_per_channel?: number;
  };
  /**
   * The address _must_ include a port.
   *
   * @default "0.0.0.0:8088"
   */
  address?: StdlibSocketAddr;
  /**
   * Configuration of HTTP server keepalive parameters.
   *
   * @default {"max_connection_age_secs":300,"max_connection_age_jitter_factor":0.1}
   */
  keepalive?: VectorHttpKeepaliveConfig;
  /**
   * The namespace to use for logs. This overrides the global settings.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * Whether or not to forward the Splunk HEC authentication token with events.
   *
   * If set to `true`, when incoming requests contain a Splunk HEC token, the token used is kept in the
   * event metadata and preferentially used if the event is sent to a Splunk HEC sink.
   */
  store_hec_token?: boolean;
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsEnableableConfig;
  /**
   * If supplied, incoming requests must supply this token in the `Authorization` header, just as a client would if
   * it was communicating with the Splunk HEC endpoint directly.
   *
   * If _not_ supplied, the `Authorization` header is ignored and requests are not authenticated.
   * @deprecated
   */
  token?: CoreOptionOptionVectorCommonSensitiveStringSensitiveString;
  valid_tokens?: AListOfValidAuthorizationTokens;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `static_metrics` source.
 */
export interface VectorSourcesStaticMetricsStaticMetricsConfig {
  /**
   * The interval between metric emitting, in seconds.
   *
   * @default 1
   */
  interval_secs?: SerdeWithDurationFractionalSeconds;
  /**
   * Tag configuration for the `internal_metrics` source.
   *
   * Items: Tag configuration for the `internal_metrics` source.
   *
   * @default []
   */
  metrics?: {
    /**
     * Kind of the static metric - either absolute or incremental
     */
    kind: MetricKind;
    /**
     * Name of the static metric
     */
    name: string;
    /**
     * Key-value pairs representing tags and their values to add to the metric.
     */
    tags?: {
      [k: string]: string | undefined;
    };
    /**
     * "Observed" value of the static metric
     */
    value: VectorCoreEventMetricValueMetricValue;
  }[];
  /**
   * Overrides the default namespace for the metrics emitted by the source.
   *
   * @default "static"
   */
  namespace?: string;
  [k: string]: unknown | undefined;
}
/**
 * A single observation.
 */
export interface VectorCoreEventMetricValueSample {
  /**
   * The rate at which the value was observed.
   */
  rate: number;
  /**
   * The value of the observation.
   */
  value: number;
}
/**
 * It also contains the total count of all observations and their sum to allow calculating the mean.
 */
export interface ASetOfObservationsWhichAreCountedIntoBuckets {
  aggregated_histogram: {
    buckets: BucketsAHistogramBucket;
    /**
     * The total number of observations contained within this histogram.
     */
    count: number;
    /**
     * The sum of all observations contained within this histogram.
     */
    sum: number;
  };
  [k: string]: unknown | undefined;
}
/**
 * Histogram buckets represent the `count` of observations where the value of the observations does
 * not exceed the specified `upper_limit`.
 */
export interface AHistogramBucket {
  /**
   * The number of values tracked in this bucket.
   */
  count: number;
  /**
   * The upper limit of values in the bucket.
   */
  upper_limit: number;
}
/**
 * Each quantile contains the upper value of the quantile (0 <= φ <= 1). It also contains the total count of all
 * observations and their sum to allow calculating the mean.
 */
export interface ASetOfObservationsWhichAreRepresentedByQuantiles {
  aggregated_summary: {
    /**
     * The total number of observations contained within this summary.
     */
    count: number;
    quantiles: QuantilesASingleQuantileObservation;
    /**
     * The sum of all observations contained within this histogram.
     */
    sum: number;
  };
  [k: string]: unknown | undefined;
}
/**
 * Quantiles themselves are "cut points dividing the range of a probability distribution into
 * continuous intervals with equal probabilities". [[1][quantiles_wikipedia]].
 *
 * We use quantiles to measure the value along these probability distributions for representing
 * client-side aggregations of distributions, which represent a collection of observations over a
 * specific time window.
 *
 * In general, we typically use the term "quantile" to represent the concept of _percentiles_,
 * which deal with whole integers -- 0, 1, 2, .., 99, 100 -- even though quantiles are
 * floating-point numbers and can represent higher-precision cut points, such as 0.9999, or the
 * 99.99th percentile.
 *
 * [quantiles_wikipedia]: https://en.wikipedia.org/wiki/Quantile
 */
export interface ASingleQuantileObservation {
  /**
   * The value of the quantile.
   *
   * This value must be between 0.0 and 1.0, inclusive.
   */
  quantile: number;
  /**
   * The estimated value of the given quantile within the probability distribution.
   */
  value: number;
}
/**
 * Sketches represent the data in a way that queries over it have bounded error guarantees without needing to hold
 * every single sample in memory. They are also, typically, able to be merged with other sketches of the same type
 * such that client-side _and_ server-side aggregation can be accomplished without loss of accuracy in the queries.
 */
export interface ADataStructureThatCanAnswerQuestionsAboutTheCumulativeDistributionOfTheContainedSamplesInSpaceEfficientWay {
  sketch: {
    /**
     * A generalized metrics sketch.
     */
    sketch: VectorCoreEventMetricValueMetricSketch;
  };
  [k: string]: unknown | undefined;
}
/**
 * While `DDSketch` has open-source implementations based on the white paper, the version used in
 * the Datadog Agent itself is subtly different. This version is suitable for sending directly
 * to Datadog's sketch ingest endpoint.
 *
 * [ddsketch]: https://www.vldb.org/pvldb/vol12/p2195-masson.pdf
 * [ddagent]: https://github.com/DataDog/datadog-agent
 */
export interface VectorCoreEventMetricValueMetricSketchDDSketchDdsketchImplementationBasedOnTheDatadogAgentDdagent {
  /**
   * This implementation is subtly different from the open-source implementations of `DDSketch`, as
   * Datadog made some slight tweaks to configuration values and in-memory layout to optimize it for
   * insertion performance within the agent.
   *
   * We've mimicked the agent version of `DDSketch` here in order to support a future where we can
   * take sketches shipped by the agent, handle them internally, merge them, and so on, without any
   * loss of accuracy, eventually forwarding them to Datadog ourselves.
   *
   * As such, this implementation is constrained in the same ways: the configuration parameters
   * cannot be changed, the collapsing strategy is fixed, and we support a limited number of methods
   * for inserting into the sketch.
   *
   * Importantly, we have a special function, again taken from the agent version, to allow us to
   * interpolate histograms, specifically our own aggregated histograms, into a sketch so that we can
   * emit useful default quantiles, rather than having to ship the buckets -- upper bound and count
   * -- to a downstream system that might have no native way to do the same thing, basically
   * providing no value as they have no way to render useful data from them.
   *
   * [ddsketch]: https://www.vldb.org/pvldb/vol12/p2195-masson.pdf
   * [ddagent]: https://github.com/DataDog/datadog-agent
   */
  AgentDDSketch: DDSketchDdsketchImplementationBasedOnTheDatadogAgentDdagent;
  [k: string]: unknown | undefined;
}
/**
 * This implementation is subtly different from the open-source implementations of `DDSketch`, as
 * Datadog made some slight tweaks to configuration values and in-memory layout to optimize it for
 * insertion performance within the agent.
 *
 * We've mimicked the agent version of `DDSketch` here in order to support a future where we can
 * take sketches shipped by the agent, handle them internally, merge them, and so on, without any
 * loss of accuracy, eventually forwarding them to Datadog ourselves.
 *
 * As such, this implementation is constrained in the same ways: the configuration parameters
 * cannot be changed, the collapsing strategy is fixed, and we support a limited number of methods
 * for inserting into the sketch.
 *
 * Importantly, we have a special function, again taken from the agent version, to allow us to
 * interpolate histograms, specifically our own aggregated histograms, into a sketch so that we can
 * emit useful default quantiles, rather than having to ship the buckets -- upper bound and count
 * -- to a downstream system that might have no native way to do the same thing, basically
 * providing no value as they have no way to render useful data from them.
 *
 * [ddsketch]: https://www.vldb.org/pvldb/vol12/p2195-masson.pdf
 * [ddagent]: https://github.com/DataDog/datadog-agent
 */
export interface DDSketchDdsketchImplementationBasedOnTheDatadogAgentDdagent {
  /**
   * The average value of all observations within the sketch.
   */
  avg: number;
  /**
   * The bins within the sketch.
   */
  bins: ASplitRepresentationOfSketchBins;
  /**
   * The number of observations within the sketch.
   */
  count: number;
  /**
   * The maximum value of all observations within the sketch.
   */
  max: number;
  /**
   * The minimum value of all observations within the sketch.
   */
  min: number;
  /**
   * The sum of all observations within the sketch.
   */
  sum: number;
}
/**
 * While internally we depend on a vector of bins, the serialized form used in Protocol Buffers
 * splits the bins -- which contain their own key and bin count -- into two separate vectors, one
 * for the keys and one for the bin counts.
 *
 * This type provides the glue to go from our internal representation to the Protocol
 * Buffers-specific representation.
 */
export interface ASplitRepresentationOfSketchBins {
  /**
   * The bin keys.
   */
  k: number[];
  /**
   * The bin counts.
   */
  n: number[];
}
/**
 * Configuration for the `stdin` source.
 */
export interface VectorSourcesFileDescriptorsStdinStdinConfig {
  /**
   * Configures how events are decoded from raw bytes. Note some decoders can also determine the event output
   * type (log, metric, trace).
   *
   * @default {"codec":"bytes"}
   */
  decoding?: CodecsDecodingDeserializerConfig;
  framing?: CoreOptionOptionCodecsDecodingFramingConfig;
  /**
   * By default, the [global `log_schema.host_key` option][global_host_key] is used.
   *
   * [global_host_key]: https://vector.dev/docs/reference/configuration/global-options/#log_schema.host_key
   */
  host_key?: CoreOptionOptionVectorLookupLookupV2OptionalPathOptionalValuePath;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * The maximum buffer size, in bytes, of incoming messages.
   *
   * Messages larger than this are truncated.
   *
   * @default 102400
   */
  max_length?: number;
  [k: string]: unknown | undefined;
}
/**
 * For Unix datagram sockets, use the `socket` source instead.
 */
export interface ListenOnUDSUnixDomainSocketThisOnlySupportsUnixStreamSockets {
  /**
   * Listen on UDS (Unix domain socket). This only supports Unix stream sockets.
   *
   * For Unix datagram sockets, use the `socket` source instead.
   */
  mode: 'unix';
  /**
   * This should be an absolute path.
   */
  path: StdlibPathBuf;
  /**
   * Unix file mode bits to be applied to the unix socket file as its designated file permissions.
   *
   * The file mode value can be specified in any numeric format supported by your configuration
   * language, but it is most intuitive to use an octal number.
   */
  socket_file_mode?: number | null;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `unit_test` source.
 */
export interface VectorConfigUnitTestUnitTestComponentsUnitTestSourceConfig {
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `unit_test_stream` source.
 */
export interface VectorConfigUnitTestUnitTestComponentsUnitTestStreamSourceConfig {
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `vector` source.
 */
export interface VectorSourcesVectorVectorConfig {
  /**
   * This setting is **deprecated** in favor of enabling `acknowledgements` at the [global][global_acks] or sink level.
   *
   * Enabling or disabling acknowledgements at the source level has **no effect** on acknowledgement behavior.
   *
   * See [End-to-end Acknowledgements][e2e_acks] for more information on how event acknowledgement is handled.
   *
   * [global_acks]: https://vector.dev/docs/reference/configuration/global-options/#acknowledgements
   * [e2e_acks]: https://vector.dev/docs/architecture/end-to-end-acknowledgements/
   *
   * @default {"enabled":null}
   */
  acknowledgements?: ControlsHowAcknowledgementsAreHandledByThisSource;
  /**
   * It _must_ include a port.
   */
  address: StdlibSocketAddr;
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  /**
   * @default null
   */
  tls?: CoreOptionOptionVectorCoreTlsSettingsTlsEnableableConfig;
  /**
   * Version of the configuration.
   */
  version?:
    | null
    /**
     * Marker value for version two.
     */
    | '2';
  [k: string]: unknown | undefined;
}
/**
 * An input describes not only the type of event to insert, but also which transform within the
 * configuration to insert it to.
 */
export interface AUnitTestInput {
  /**
   * The name of the transform to insert the input event to.
   */
  insert_at: VectorCommonConfigComponentKey;
  log_fields?: TheSetOfLogFieldsToUseWhenCreatingALogInputEvent;
  /**
   * Only relevant when `type` is `metric`.
   */
  metric?: CoreOptionOptionVectorCoreEventMetricMetric;
  /**
   * The vrl expression to generate the input event.
   *
   * Only relevant when `type` is `vrl`.
   */
  source?: string | null;
  /**
   * The type of the input event.
   *
   * Can be either `raw`, `vrl`, `log`, or `metric.
   *
   * @default "raw"
   */
  type?: string;
  /**
   * The raw string value to use as the input event.
   *
   * Use this only when the input event should be a raw event (i.e. unprocessed/undecoded log
   * event) and when the input type is set to `raw`.
   */
  value?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * Tags for a metric series.
 */
export interface VectorCoreEventMetricTagsMetricTags {
  [k: string]: VectorCoreEventMetricTagsTagValueSet | undefined;
}
/**
 * Metric name.
 */
export interface VectorCoreEventMetricSeriesMetricName {
  /**
   * The name of the metric.
   *
   * This would typically be a name for the metric itself, unrelated to where the metric
   * originates from. For example, if the metric represented the amount of used system memory, it
   * may be called `memory.used`.
   */
  name: string;
  /**
   * The namespace of the metric.
   *
   * Namespace represents a grouping for a metric where the name itself may otherwise be too
   * generic. For example, while the name of a metric may be `memory.used` for the amount of used
   * system memory, the namespace could differentiate that by being `system` for the total amount
   * of used memory across the system, or `vector` for the amount of used system memory specific
   * to Vector, and so on.
   */
  namespace?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * Metric time.
 */
export interface VectorCoreEventMetricDataMetricTime {
  /**
   * The interval, in milliseconds, of this metric.
   *
   * Intervals represent the time window over which this metric applies, and is generally only
   * used for tracking rates (change over time) on counters.
   */
  interval_ms?: number | null;
  /**
   * The timestamp of when the metric was created.
   *
   * Metrics may sometimes have no timestamp, or have no meaningful value if the metric is an
   * aggregation or transformed heavily enough from its original form such that the original
   * timestamp would not represent a meaningful value.
   */
  timestamp?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * An output describes what we expect a transform to emit when fed a certain event, or events, when
 * running a unit test.
 */
export interface AUnitTestOutput1 {
  /**
   * The conditions to run against the output to validate that they were transformed as expected.
   */
  conditions?: VectorConditionsAnyCondition[] | null;
  /**
   * The transform outputs to extract events from.
   */
  extract_from: VectorSerdeOneOrManyAllocStringString;
}
/**
 * A condition that uses the [Vector Remap Language](https://vector.dev/docs/reference/vrl) (VRL) [boolean expression](https://vector.dev/docs/reference/vrl#boolean-expressions) against an event.
 */
export interface VectorConditionsVrlVrlConfig {
  /**
   * The runtime to use for executing VRL code.
   *
   * @default "ast"
   */
  runtime?: string;
  /**
   * The VRL boolean expression.
   */
  source: string;
  [k: string]: unknown | undefined;
}
/**
 * A condition that uses the [Datadog Search](https://docs.datadoghq.com/logs/explorer/search_syntax/) query syntax against an event.
 */
export interface VectorConditionsDatadogSearchDatadogSearchConfig {
  /**
   * The query string.
   */
  source: string;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `aggregate` transform.
 */
export interface VectorTransformsAggregateAggregateConfig {
  /**
   * The interval between flushes, in milliseconds.
   *
   * During this time frame, metrics (beta) with the same series data (name, namespace, tags, and so on) are aggregated.
   *
   * @default 10000
   */
  interval_ms?: number;
  /**
   * @default "Auto"
   */
  mode?: FunctionToUseForAggregation;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `aws_ec2_metadata` transform.
 */
export interface VectorTransformsAwsEc2MetadataEc2Metadata {
  /**
   * Overrides the default EC2 metadata endpoint.
   *
   * @default "http://169.254.169.254"
   */
  endpoint?: string;
  /**
   * A list of metadata fields to include in each transformed event.
   */
  fields?: string[];
  /**
   * Sets a prefix for all event fields added by the transform.
   */
  namespace?: CoreOptionOptionVectorLookupLookupV2OptionalPathOptionalTargetPath;
  /**
   * Configure to proxy traffic through an HTTP(S) proxy when making external requests.
   *
   * Similar to common proxy configuration convention, you can set different proxies
   * to use based on the type of traffic being proxied. You can also set specific hosts that
   * should not be proxied.
   *
   * @default {}
   */
  proxy?: ProxyConfiguration;
  /**
   * The interval between querying for updated metadata, in seconds.
   *
   * @default 10
   */
  refresh_interval_secs?: SerdeWithDurationSeconds;
  /**
   * The timeout for querying the EC2 metadata endpoint, in seconds.
   *
   * @default 1
   */
  refresh_timeout_secs?: SerdeWithDurationSeconds;
  /**
   * Requires the transform to be able to successfully query the EC2 metadata before starting to process the data.
   *
   * @default true
   */
  required?: boolean;
  /**
   * A list of instance tags to include in each transformed event.
   *
   * @default []
   */
  tags?: string[];
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `dedupe` transform.
 */
export interface VectorTransformsDedupeConfigDedupeConfig {
  /**
   * Caching configuration for deduplication.
   *
   * @default {"num_events":5000}
   */
  cache?: {
    /**
     * Number of events to cache and use for comparing incoming events to previously seen events.
     */
    num_events: number;
  };
  /**
   * @default null
   */
  fields?: OptionsToControlWhatFieldsToMatchAgainst;
  /**
   * Configuration for time based cache.
   *
   * @default null
   */
  time_settings?:
    | null
    /**
     * Configuration for time based cache.
     */
    | {
        /**
         * Maximum age of items in deduplication cache, before duplicates are allowed again.
         */
        max_age_ms: SerdeWithDurationMilliSeconds;
        /**
         * Set to true if dropped duplicates should refresh the age timer.
         *
         * @default false
         */
        refresh_on_drop?: boolean;
      };
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `route` transform.
 */
export interface VectorTransformsExclusiveRouteConfigExclusiveRouteConfig {
  /**
   * An array of named routes. The route names are expected to be unique.
   * Routes are evaluated in order from first to last, and only the first matching route receives each event
   * (first-match-wins).
   *
   * Items: Individual route configuration.
   */
  routes: {
    /**
     * Each condition represents a filter which is applied to each event.
     */
    condition: VectorConditionsAnyCondition;
    /**
     * The name of the route is also the name of the transform port.
     *
     * The `_unmatched` name is reserved and thus cannot be used as route ID.
     *
     * Each route can then be referenced as an input by other components with the name
     *  `<transform_name>.<name>`. If an event doesn’t match any route,
     * it is sent to the `<transform_name>._unmatched` output.
     */
    name: string;
  }[];
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `filter` transform.
 */
export interface VectorTransformsFilterFilterConfig {
  /**
   * If an event is matched by the condition, it is forwarded. Otherwise, the event is dropped.
   */
  condition: VectorConditionsAnyCondition;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `incremental_to_absolute` transform.
 */
export interface VectorTransformsIncrementalToAbsoluteIncrementalToAbsoluteConfig {
  /**
   * @default {"max_bytes":null,"max_events":null,"time_to_live":null}
   */
  cache?: ConfigurationForTheInternalMetricsCacheUsedToNormalizeAStreamOfIncrementalMetricsIntoAbsoluteMetrics;
  [k: string]: unknown | undefined;
}
/**
 * By default, incremental metrics are evicted after 5 minutes of not being updated. The next
 * incremental value will be reset.
 */
export interface ConfigurationForTheInternalMetricsCacheUsedToNormalizeAStreamOfIncrementalMetricsIntoAbsoluteMetrics {
  /**
   * The maximum size in bytes of the events in the metrics normalizer cache, excluding cache overhead.
   *
   * @default null
   */
  max_bytes?: number | null;
  /**
   * The maximum number of events of the metrics normalizer cache
   *
   * @default null
   */
  max_events?: number | null;
  /**
   * The maximum age of a metric not being updated before it is evicted from the metrics normalizer cache.
   *
   * @default 300
   */
  time_to_live?: number | null;
}
/**
 * Configuration for the `log_to_metric` transform.
 */
export interface VectorTransformsLogToMetricLogToMetricConfig {
  /**
   * Setting this flag changes the behavior of this transformation.
   * Notably the `metrics` field will be ignored.
   * All incoming events will be processed and if possible they will be converted to log events.
   * Otherwise, only items specified in the `metrics` field will be processed.
   *
   * Example:
   * <pre class="chroma"><code class="language-toml" data-lang="toml">{
   *     "counter": {
   *         "value": 10.0
   *     },
   *     "kind": "incremental",
   *     "name": "test.transform.counter",
   *     "tags": {
   *         "env": "test_env",
   *         "host": "localhost"
   *     }
   * }
   * </code></pre>
   *
   * This is a JSON representation of a counter with the following properties:
   *
   * - `counter`: An object with a single property `value` representing the counter value, in this case, `10.0`).
   * - `kind`: A string indicating the kind of counter, in this case, "incremental".
   * - `name`: A string representing the name of the counter, here set to "test.transform.counter".
   * - `tags`: An object containing additional tags such as "env" and "host".
   *
   * Objects that can be processed include counter, histogram, gauge, set and summary.
   */
  all_metrics?: boolean | null;
  /**
   * A list of metrics to generate.
   */
  metrics?:
    | ({
        /**
         * Name of the field in the event to generate the metric.
         */
        field: VectorTemplateTemplate;
        /**
         * If not specified, `field` is used as the name of the metric.
         */
        name?: CoreOptionOptionVectorTemplateTemplate;
        /**
         * Sets the namespace for the metric.
         */
        namespace?: CoreOptionOptionVectorTemplateTemplate;
        tags?: TagsToApplyToTheMetric;
        [k: string]: unknown | undefined;
      } &
        /**
         * Specification of a counter derived from a log event.
         */
        (
          | ({
              /**
               * Increments the counter by the value in `field`, instead of only by `1`.
               *
               * @default false
               */
              increment_by_value?: boolean;
              /**
               * Metrics can be either absolute or incremental. Absolute metrics represent a sort of "last write wins" scenario,
               * where the latest absolute value seen is meant to be the actual metric value.  In contrast, and perhaps intuitively,
               * incremental metrics are meant to be additive, such that we don't know what total value of the metric is, but we know
               * that we'll be adding or subtracting the given value from it.
               *
               * Generally speaking, most metrics storage systems deal with incremental updates. A notable exception is Prometheus,
               * which deals with, and expects, absolute values from clients.
               *
               * @default "incremental"
               */
              kind?: MetricKind;
              [k: string]: unknown | undefined;
            } & {
              /**
               * A counter.
               */
              type: 'counter';
              [k: string]: unknown | undefined;
            })
          /**
           * A histogram.
           */
          | {
              /**
               * A histogram.
               */
              type: 'histogram';
              [k: string]: unknown | undefined;
            }
          /**
           * A gauge.
           */
          | {
              /**
               * A gauge.
               */
              type: 'gauge';
              [k: string]: unknown | undefined;
            }
          /**
           * A set.
           */
          | {
              /**
               * A set.
               */
              type: 'set';
              [k: string]: unknown | undefined;
            }
          /**
           * A summary.
           */
          | {
              /**
               * A summary.
               */
              type: 'summary';
              [k: string]: unknown | undefined;
            }
        ))[]
    | null;
  [k: string]: unknown | undefined;
}
/**
 * These hooks can be set to perform additional processing during the lifecycle of the transform.
 */
export interface LifecycleHooks {
  /**
   * The function called when the first event comes in, before `hooks.process` is called.
   *
   * It can produce new events using the `emit` function.
   *
   * This can either be inline Lua that defines a closure to use, or the name of the Lua function to call. In both
   * cases, the closure/function takes a single parameter, `emit`, which is a reference to a function for emitting events.
   */
  init?: string | null;
  /**
   * The function called for each incoming event.
   *
   * It can produce new events using the `emit` function.
   *
   * This can either be inline Lua that defines a closure to use, or the name of the Lua function to call. In both
   * cases, the closure/function takes two parameters. The first parameter, `event`, is the event being processed,
   * while the second parameter, `emit`, is a reference to a function for emitting events.
   */
  process: string;
  /**
   * The function called when the transform is stopped.
   *
   * It can produce new events using the `emit` function.
   *
   * This can either be inline Lua that defines a closure to use, or the name of the Lua function to call. In both
   * cases, the closure/function takes a single parameter, `emit`, which is a reference to a function for emitting events.
   */
  shutdown?: string | null;
}
/**
 * Configuration for the `reduce` transform.
 */
export interface VectorTransformsReduceConfigReduceConfig {
  /**
   * If supplied, every time this interval elapses for a given grouping, the reduced value
   * for that grouping is flushed. Checked every flush_period_ms.
   *
   * @default null
   */
  end_every_period_ms?: number | null;
  /**
   * If this condition resolves to `true` for an event, the current transaction is immediately
   * flushed with this event.
   */
  ends_when?: CoreOptionOptionVectorConditionsAnyCondition;
  /**
   * The maximum period of time to wait after the last event is received, in milliseconds, before
   * a combined event should be considered complete.
   *
   * @default 30000
   */
  expire_after_ms?: SerdeWithDurationMilliSeconds;
  /**
   * The interval to check for and flush any expired events, in milliseconds.
   *
   * @default 1000
   */
  flush_period_ms?: SerdeWithDurationMilliSeconds;
  /**
   * An ordered list of fields by which to group events.
   *
   * Each group with matching values for the specified keys is reduced independently, allowing
   * you to keep independent event streams separate. Note that each field specified, will be reduced
   * with the default merge strategy based on its type unless a merge strategy is explicitly defined
   * in `merge_strategies`.
   *
   * This field is optional and when not specified, all events are reduced in a single group.
   *
   * For example, if `group_by = ["host", "region"]`, then all incoming events that have the same
   * host and region are grouped together before being reduced.
   *
   * @default []
   */
  group_by?: string[];
  /**
   * The maximum number of events to group together.
   */
  max_events?: number | null;
  /**
   * @default {}
   */
  merge_strategies?: AMapOfFieldNamesToCustomMergeStrategies;
  /**
   * If this condition resolves to `true` for an event, the previous transaction is flushed
   * (without this event) and a new transaction is started.
   */
  starts_when?: CoreOptionOptionVectorConditionsAnyCondition;
  [k: string]: unknown | undefined;
}
/**
 * For each field specified, the given strategy is used for combining events rather than
 * the default behavior.
 *
 * The default behavior is as follows:
 *
 * - The first value of a string field is kept and subsequent values are discarded.
 * - For timestamp fields the first is kept and a new field `[field-name]_end` is added with
 *   the last received timestamp value.
 * - Numeric values are summed.
 * - For nested paths, the field value is retrieved and then reduced using the default strategies mentioned above (unless explicitly specified otherwise).
 */
export interface AMapOfFieldNamesToCustomMergeStrategies {
  /**
   * Strategies for merging events.
   */
  [k: string]:
    /**
     * Discard all but the first value found.
     */
    | 'discard'
    | DiscardAllButTheLastValueFound
    /**
     * Sum all numeric values.
     */
    | 'sum'
    /**
     * Keep the maximum numeric value seen.
     */
    | 'max'
    /**
     * Keep the minimum numeric value seen.
     */
    | 'min'
    /**
     * Append each value to an array.
     */
    | 'array'
    /**
     * Concatenate each string value, delimited with a space.
     */
    | 'concat'
    /**
     * Concatenate each string value, delimited with a newline.
     */
    | 'concat_newline'
    /**
     * Concatenate each string, without a delimiter.
     */
    | 'concat_raw'
    /**
     * Keep the shortest array seen.
     */
    | 'shortest_array'
    /**
     * Keep the longest array seen.
     */
    | 'longest_array'
    /**
     * Create a flattened array of all unique values.
     */
    | 'flat_unique'
    | undefined;
}
/**
 * Configuration for the `remap` transform.
 */
export interface VectorTransformsRemapRemapConfig {
  /**
   * Drops any event that is manually aborted during processing.
   *
   * If a VRL program is manually aborted (using [`abort`][vrl_docs_abort]) when
   * processing an event, this option controls whether the original, unmodified event is sent
   * downstream without any modifications or if it is dropped.
   *
   * Additionally, dropped events can potentially be diverted to a specially-named output for
   * further logging and analysis by setting `reroute_dropped`.
   *
   * [vrl_docs_abort]: https://vector.dev/docs/reference/vrl/expressions/#abort
   *
   * @default true
   */
  drop_on_abort?: boolean;
  /**
   * Drops any event that encounters an error during processing.
   *
   * Normally, if a VRL program encounters an error when processing an event, the original,
   * unmodified event is sent downstream. In some cases, you may not want to send the event
   * any further, such as if certain transformation or enrichment is strictly required. Setting
   * `drop_on_error` to `true` allows you to ensure these events do not get processed any
   * further.
   *
   * Additionally, dropped events can potentially be diverted to a specially named output for
   * further logging and analysis by setting `reroute_dropped`.
   *
   * @default false
   */
  drop_on_error?: boolean;
  /**
   * If a relative path is provided, its root is the current working directory.
   *
   * Required if `source` is missing.
   *
   * [vrl]: https://vector.dev/docs/reference/vrl
   */
  file?: CoreOptionOptionStdPathPathBuf;
  files?: FilePathsToTheVectorRemapLanguageVrlVRLProgramsToExecuteForEachEvent;
  /**
   * When set to `full`, all metric tags are exposed as arrays of either string or null
   * values.
   *
   * @default "single"
   */
  metric_tag_values?: CodecsMetricTagValues;
  /**
   * Reroutes dropped events to a named output instead of halting processing on them.
   *
   * When using `drop_on_error` or `drop_on_abort`, events that are "dropped" are processed no
   * further. In some cases, it may be desirable to keep the events around for further analysis,
   * debugging, or retrying.
   *
   * In these cases, `reroute_dropped` can be set to `true` which forwards the original event
   * to a specially-named output, `dropped`. The original event is annotated with additional
   * fields describing why the event was dropped.
   *
   * @default false
   */
  reroute_dropped?: boolean;
  /**
   * The runtime to use for executing VRL code.
   *
   * @default "ast"
   */
  runtime?: string;
  /**
   * The [Vector Remap Language][vrl] (VRL) program to execute for each event.
   *
   * Required if `file` is missing.
   *
   * [vrl]: https://vector.dev/docs/reference/vrl
   */
  source?: string | null;
  /**
   * This overrides the [global `timezone`][global_timezone] option. The time zone name may be
   * any name in the [TZ database][tz_database], or `local` to indicate system local time.
   *
   * [global_timezone]: https://vector.dev/docs/reference/configuration//global-options#timezone
   * [tz_database]: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones
   *
   * @default null
   */
  timezone?: CoreOptionOptionVrlCompilerDatetimeTimeZone;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `route` transform.
 */
export interface VectorTransformsRouteRouteConfig {
  /**
   * Reroutes unmatched events to a named output instead of silently discarding them.
   *
   * Normally, if an event doesn't match any defined route, it is sent to the `<transform_name>._unmatched`
   * output for further processing. In some cases, you may want to simply discard unmatched events and not
   * process them any further.
   *
   * In these cases, `reroute_unmatched` can be set to `false` to disable the `<transform_name>._unmatched`
   * output and instead silently discard any unmatched events.
   *
   * @default true
   */
  reroute_unmatched?: boolean;
  route?: AMapFromRouteIdentifiersToLogicalConditionsEachConditionRepresentsAFilterWhichIsAppliedToEachEvent;
  [k: string]: unknown | undefined;
}
/**
 * The following identifiers are reserved output names and thus cannot be used as route IDs:
 * - `_unmatched`
 * - `_default`
 *
 * Each route can then be referenced as an input by other components with the name
 * `<transform_name>.<route_id>`. If an event doesn’t match any route, and if `reroute_unmatched`
 * is set to `true` (the default), it is sent to the `<transform_name>._unmatched` output.
 * Otherwise, the unmatched event is instead silently discarded.
 */
export interface AMapFromRouteIdentifiersToLogicalConditionsEachConditionRepresentsAFilterWhichIsAppliedToEachEvent {
  [k: string]: VectorConditionsAnyCondition | undefined;
}
/**
 * Configuration for the `sample` transform.
 */
export interface VectorTransformsSampleConfigSampleConfig {
  /**
   * A logical condition used to exclude events from sampling.
   */
  exclude?: CoreOptionOptionVectorConditionsAnyCondition;
  /**
   * If left unspecified, or if the event doesn't have `group_by`, then the event is not
   * sampled separately.
   */
  group_by?: CoreOptionOptionVectorTemplateTemplate;
  /**
   * The name of the field whose value is hashed to determine if the event should be
   * sampled.
   *
   * Each unique value for the key creates a bucket of related events to be sampled together
   * and the rate is applied to the buckets themselves to sample `1/N` buckets.  The overall rate
   * of sampling may differ from the configured one if values in the field are not uniformly
   * distributed. If left unspecified, or if the event doesn’t have `key_field`, then the
   * event is sampled independently.
   *
   * This can be useful to, for example, ensure that all logs for a given transaction are
   * sampled together, but that overall `1/N` transactions are sampled.
   */
  key_field?: string | null;
  /**
   * The rate at which events are forwarded, expressed as `1/N`.
   *
   * For example, `rate = 1500` means 1 out of every 1500 events are forwarded and the rest are
   * dropped. This differs from `ratio` which allows more precise control over the number of events
   * retained and values greater than 1/2. It is an error to provide a value for both `rate` and `ratio`.
   */
  rate?: number | null;
  /**
   * The rate at which events are forwarded, expressed as a percentage
   *
   * For example, `ratio = .13` means that 13% out of all events on the stream are forwarded and
   * the rest are dropped. This differs from `rate` allowing the configuration of a higher
   * precision value and also the ability to retain values of greater than 50% of all events. It is
   * an error to provide a value for both `rate` and `ratio`.
   */
  ratio?: number | null;
  /**
   * The event key in which the sample rate is stored. If set to an empty string, the sample rate will not be added to the event.
   *
   * @default "sample_rate"
   */
  sample_rate_key?: VectorLookupLookupV2OptionalPathOptionalValuePath;
  [k: string]: unknown | undefined;
}
/**
 * Configuration of internal metrics for the TagCardinalityLimit transform.
 */
export interface VectorTransformsTagCardinalityLimitConfigInternalMetricsConfig {
  /**
   * Whether to include extended tags (metric_name, tag_key) in the `tag_value_limit_exceeded_total` metric.
   *
   * This helps identify which metrics and tag keys are hitting cardinality limits, but can significantly
   * increase metric cardinality. Defaults to `false` because these tags have potentially unbounded cardinality.
   *
   * @default false
   */
  include_extended_tags?: boolean;
}
/**
 * This mode has higher memory requirements than `probabilistic`, but never falsely outputs
 * metrics with new tags after the limit has been hit.
 */
export interface TracksCardinalityExactly {
  /**
   * Tracks cardinality exactly.
   *
   * This mode has higher memory requirements than `probabilistic`, but never falsely outputs
   * metrics with new tags after the limit has been hit.
   */
  mode: 'exact';
  [k: string]: unknown | undefined;
}
/**
 * Bloom filter configuration in probabilistic mode.
 */
export interface VectorTransformsTagCardinalityLimitConfigBloomFilterConfig {
  /**
   * The size of the cache for detecting duplicate tags, in bytes.
   *
   * The larger the cache size, the less likely it is to have a false positive, or a case where
   * we allow a new value for tag even after we have reached the configured limits.
   *
   * @default 5120
   */
  cache_size_per_key?: number;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `throttle` transform.
 */
export interface VectorTransformsThrottleConfigThrottleConfig {
  /**
   * A logical condition used to exclude events from sampling.
   */
  exclude?: CoreOptionOptionVectorConditionsAnyCondition;
  /**
   * Configuration of internal metrics for the Throttle transform.
   *
   * @default {"emit_events_discarded_per_key":false}
   */
  internal_metrics?: {
    /**
     * Whether or not to emit the `events_discarded_total` internal metric with the `key` tag.
     *
     * If true, the counter will be incremented for each discarded event, including the key value
     * associated with the discarded event. If false, the counter will not be emitted. Instead, the
     * number of discarded events can be seen through the `component_discarded_events_total` internal
     * metric.
     *
     * Note that this defaults to false because the `key` tag has potentially unbounded cardinality.
     * Only set this to true if you know that the number of unique keys is bounded.
     *
     * @default false
     */
    emit_events_discarded_per_key?: boolean;
  };
  /**
   * If left unspecified, or if the event doesn't have `key_field`, then the event is not rate
   * limited separately.
   */
  key_field?: CoreOptionOptionVectorTemplateTemplate;
  /**
   * The number of events allowed for a given bucket per configured `window_secs`.
   *
   * Each unique key has its own `threshold`.
   */
  threshold: number;
  /**
   * The time window in which the configured `threshold` is applied, in seconds.
   */
  window_secs: SerdeWithDurationFractionalSeconds;
  [k: string]: unknown | undefined;
}
/**
 * This is a naive implementation that simply converts a `TraceEvent` to a `LogEvent`.
 * The conversion preserves all trace attributes (span IDs, trace IDs, etc.) as log fields without modification.
 * This will need to be updated when Vector's trace data model is finalized to properly handle trace-specific semantics and field mappings.
 */
export interface ConfigurationForTheTraceToLogTransform {
  /**
   * The namespace to use for logs. This overrides the global setting.
   *
   * @default null
   */
  log_namespace?: boolean | null;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the `window` transform.
 */
export interface VectorTransformsWindowConfigWindowConfig {
  /**
   * If the condition resolves to `true` for an event, the whole window is immediately flushed,
   * including the event itself, and any following events if `num_events_after` is more than zero.
   */
  flush_when: VectorConditionsAnyCondition;
  /**
   * If the condition resolves to `true` for an event, the event is immediately forwarded without
   * buffering and without preserving the original order of events. Use with caution if the sink
   * cannot handle out of order events.
   */
  forward_when?: CoreOptionOptionVectorConditionsAnyCondition;
  /**
   * The maximum number of events to keep after the event matched by the `flush_when` condition.
   *
   * @default 0
   */
  num_events_after?: number;
  /**
   * The maximum number of events to keep before the event matched by the `flush_when` condition.
   *
   * @default 100
   */
  num_events_before?: number;
  [k: string]: unknown | undefined;
}
/**
 * This is used if a component does not have its own specific log schema. All events use a log
 * schema, whether or not the default is used, to assign event fields on incoming events.
 */
export interface DefaultLogSchemaForAllEvents {
  /**
   * This field will generally represent a real host, or container, that generated the message,
   * but is somewhat source-dependent.
   *
   * @default ".host"
   */
  host_key?: VectorLookupLookupV2OptionalPathOptionalTargetPath;
  /**
   * This would be the field that holds the raw message, such as a raw log line.
   *
   * @default ".message"
   */
  message_key?: VectorLookupLookupV2OptionalPathOptionalTargetPath;
  /**
   * Generally, this field will be set by Vector to hold event-specific metadata, such as
   * annotations by the `remap` transform when an error or abort is encountered.
   *
   * @default ".metadata"
   */
  metadata_key?: VectorLookupLookupV2OptionalPathOptionalTargetPath;
  /**
   * This field will be set by the Vector source that the event was created in.
   *
   * @default ".source_type"
   */
  source_type_key?: VectorLookupLookupV2OptionalPathOptionalTargetPath;
  /**
   * The name of the event field to treat as the event timestamp.
   *
   * @default ".timestamp"
   */
  timestamp_key?: VectorLookupLookupV2OptionalPathOptionalTargetPath;
}
/**
 * Determines whether `source` and `service` tags should be emitted with the
 * `component_sent_*` and `component_received_*` events.
 */
export interface TelemetryOptions {
  /**
   * Configures whether to emit certain tags
   *
   * @default {"emit_service":false,"emit_source":false}
   */
  tags?: {
    /**
     * True if the `service` tag should be emitted
     * in the `component_received_*` and `component_sent_*`
     * telemetry.
     */
    emit_service?: boolean;
    /**
     * True if the `source` tag should be emitted
     * in the `component_received_*` and `component_sent_*`
     * telemetry.
     */
    emit_source?: boolean;
  };
}
