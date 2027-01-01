/* eslint-disable */

export type JSONSchemaForAzureFunctionsHostJsonFiles =
  | (Version1 & {
      concurrency?: never;
      configurationProfile?: never;
      customHandler?: never;
      extensionBundle?: never;
      extensions?: never;
      fileWatchingEnabled?: never;
      languageWorker?: never;
      logging?: never;
      managedDependency?: never;
      retry?: never;
      sendCanceledInvocationsToWorker?: never;
      telemetryMode?: never;
      version?: never;
      watchFiles?: never;
    })
  | (Version2 & {
      applicationInsights?: never;
      documentDB?: never;
      durableTask?: never;
      eventHub?: never;
      http?: never;
      id?: never;
      logger?: never;
      queues?: never;
      serviceBus?: never;
      tracing?: never;
    });
/**
 * The list of functions the host should load.
 */
export type Functions = string[];
/**
 * Value indicating the timeout duration for all functions.
 */
export type FunctionTimeout = string | null;
/**
 * Set of shared code directories that should be monitored for changes to ensure that when code in these directories is changed, it is picked up by your functions
 */
export type WatchDirectories = string[];

export interface Version1 {
  aggregator?: Aggregator;
  /**
   * Configuration settings for Application Insights logging.
   */
  applicationInsights?: {
    /**
     * Configuration settings for Application Insights client-side adaptive sampling.
     */
    sampling?: {
      /**
       * If true, client-side adaptive sampling is enabled.
       *
       * @default true
       */
      isEnabled?: boolean;
      /**
       * The target rate that the adaptive algorithm aims for on each instance
       *
       * @default 5
       */
      maxTelemetryItemsPerSecond?: number;
      [k: string]: unknown | undefined;
    };
  };
  functions?: Functions;
  functionTimeout?: FunctionTimeout;
  healthMonitor?: HealthMonitor;
  /**
   * The unique ID for this job host. Can be a lower case GUID with dashes removed
   */
  id?: string;
  /**
   * Configuration settings for logging.
   */
  logger?: {
    /**
     * The default level for logging. If a category level is not specified, this value is used.
     *
     * @default "Information"
     */
    defaultLevel?: 'Critical' | 'Debug' | 'Error' | 'Information' | 'None' | 'Trace' | 'Warning';
    /**
     * Log levels for specific categories.
     */
    categoryLevels?: {
      [k: string]: 'Critical' | 'Debug' | 'Error' | 'Information' | 'None' | 'Trace' | 'Warning' | undefined;
    };
    [k: string]: unknown | undefined;
  };
  singleton?: Singleton;
  watchDirectories?: WatchDirectories;
  /**
   * Configuration settings for logging/tracing behavior.
   */
  tracing?: {
    /**
     * The tracing level used for console logging.
     *
     * @default "verbose"
     */
    consoleLevel?: 'off' | 'error' | 'warning' | 'info' | 'verbose';
    /**
     * Value determining what level of file logging is enabled.
     *
     * @default "debugOnly"
     */
    fileLoggingMode?: 'never' | 'always' | 'debugOnly';
  };
  http?: HttpExtension;
  queues?: QueuesExtension;
  /**
   * Configuration settings for 'serviceBus' triggers.
   */
  serviceBus?: {
    /**
     * The maximum number of concurrent calls to the callback the message pump should initiate.
     *
     * @default 16
     */
    maxConcurrentCalls?: number;
    /**
     * The default PrefetchCount that will be used by the underlying MessageReceiver.
     */
    prefetchCount?: number;
    /**
     * The maximum duration within which the Service Bus message lock will be renewed automatically.
     *
     * @default "00:05:00"
     */
    autoRenewTimeout?: string;
    /**
     * Specifies whether messages should be automatically completed after successful processing.
     *
     * @default true
     */
    autoComplete?: boolean;
  };
  /**
   * Configuration settings for 'eventHub' triggers.
   */
  eventHub?: {
    /**
     * The maximum event count received per receive loop.
     */
    maxBatchSize?: number;
    /**
     * The default PrefetchCount that will be used by the underlying EventProcessorHost.
     */
    prefetchCount?: number;
    /**
     * The number of batches to process before creating an EventHub cursor checkpoint
     *
     * @default 1
     */
    batchCheckpointFrequency?: number;
  };
  durableTask?: DurableTaskExtension;
  documentDB?: CosmosDBExtension;
}
/**
 * Configuration settings for the function result aggregator.
 */
export interface Aggregator {
  /**
   * The maximum batch size for aggregations. If this value is reached before the 'flushTimeout', all values will be flushed.
   *
   * @default 1000
   */
  batchSize?: number;
  /**
   * The aggregation duration. The aggregator will flush periodically based on this value.
   *
   * @default "00:00:30"
   */
  flushTimeout?: string;
}
/**
 * Configuration settings for the Functions host health monitor
 */
export interface HealthMonitor {
  /**
   * Specifies whether the feature is enabled.
   *
   * @default true
   */
  enabled?: boolean;
  /**
   * The time interval between the periodic background health checks
   *
   * @default "00:00:10"
   */
  healthCheckInterval?: string;
  /**
   * A sliding time window used in conjunction with the healthCheckThreshold setting.
   *
   * @default "00:02:00"
   */
  healthCheckWindow?: string;
  /**
   * Maximum number of times the health check can fail before a host recycle is initiated.
   *
   * @default 6
   */
  healthCheckThreshold?: number;
  /**
   * The threshold at which a performance counter will be considered unhealthy.
   *
   * @default 0.8
   */
  counterThreshold?: number;
}
/**
 * Configuration settings for Singleton lock behavior.
 */
export interface Singleton {
  /**
   * The period that function level locks are taken for (they will auto renew).
   *
   * @default "00:00:15"
   */
  lockPeriod?: string;
  /**
   * The period that listener locks are taken for.
   *
   * @default "00:01:00"
   */
  listenerLockPeriod?: string;
  /**
   * The time interval used for listener lock recovery if a listener lock couldn't be acquired on startup.
   *
   * @default "00:01:00"
   */
  listenerLockRecoveryPollingInterval?: string;
  /**
   * The maximum amount of time the runtime will try to acquire a lock.
   *
   * @default "00:01:00"
   */
  lockAcquisitionTimeout?: string;
  /**
   * The interval between lock acquisition attempts.
   */
  lockAcquisitionPollingInterval?: string;
}
/**
 * Configuration settings for 'http' triggers.
 */
export interface HttpExtension {
  /**
   * Defines the default route prefix that applies to all routes. Use an empty string to remove the prefix.
   *
   * @default "api"
   */
  routePrefix?: string;
  /**
   * Defines the the maximum number of http functions that will execute in parallel.
   *
   * @default -1
   */
  maxConcurrentRequests?: number;
  /**
   * Defines the maximum number of outstanding requests that will be held at any given time.
   *
   * @default -1
   */
  maxOutstandingRequests?: number;
  /**
   * Indicates whether dynamic host counter checks should be enabled.
   *
   * @default false
   */
  dynamicThrottlesEnabled?: boolean;
  /**
   * Configuration settings for Strict-Transport-Security
   */
  hsts?: {
    /**
     * Indicates whether the hsts configuration should be applied
     */
    isEnabled?: boolean;
    /**
     * Defines the list of host names that will not add the HSTS header.
     */
    excludedHosts?: string[];
    /**
     * Indicates whether the includeSubDomain parameter of the Strict-Transport-Security header should be enabled.
     */
    includeSubDomains?: boolean;
    /**
     * Defines the max-age parameter of the Strict-Transport-Security header.
     */
    maxAge?: string;
    /**
     * Indicates whether the preload parameter of the Strict-Transport-Security header should be enabled.
     */
    preload?: boolean;
  };
  /**
   * Allows you to set custom headers in the HTTP response, ex. X-Content-Type-Options.
   */
  customHeaders?: {
    [k: string]: unknown | undefined;
  };
}
/**
 * Configuration settings for 'queue' triggers.
 */
export interface QueuesExtension {
  /**
   * The maximum interval in milliseconds between queue polls.
   *
   * @default 1000
   */
  maxPollingInterval?: number;
  /**
   * The number of queue messages to retrieve and process in parallel (per job function).
   *
   * @default 16
   */
  batchSize?: number;
  /**
   * The number of times to try processing a message before moving it to the poison queue
   *
   * @default 5
   */
  maxDequeueCount?: number;
  /**
   * The threshold at which a new batch of messages will be fetched. The default is batchSize/2.
   */
  newBatchThreshold?: number;
  /**
   * The visibility timeout that will be applied to messages that fail processing.
   *
   * @default "00:00:00"
   */
  visibilityTimeout?: string;
}
/**
 * Configuration settings for 'orchestration'/'activity' triggers.
 */
export interface DurableTaskExtension {
  /**
   * Alternate task hub names can be used to isolate multiple Durable Functions applications from each other, even if they're using the same storage backend.
   *
   * @default "DurableFunctionsHub"
   */
  hubName?: string;
  storageProvider?: {
    /**
     * The storage provider to use. Azure Storage if not set.
     */
    type?: string;
    connectionStringName?: string;
    /**
     * The number of messages to pull from the control queue at a time.
     *
     * @default 32
     */
    controlQueueBatchSize?: number;
    /**
     * The number of control queue messages that can be buffered in memory at a time, at which point the dispatcher will wait before dequeuing any additional messages.
     *
     * @default 256
     */
    controlQueueBufferThreshold?: number;
    /**
     * The visibility timeout of dequeued control queue messages.
     *
     * @default "00:05:00"
     */
    controlQueueVisibilityTimeout?: string;
    /**
     * The maximum control and work-item queue polling interval in the hh:mm:ss format. Higher values can result in higher message processing latencies. Lower values can result in higher storage costs because of increased storage transactions.
     *
     * @default "00:00:30"
     */
    maxQueuePollingInterval?: string;
    /**
     * The partition count for the control queue. May be a positive integer between 1 and 16.
     *
     * @default 4
     */
    partitionCount?: number;
    /**
     * The name of a connection string to use for the History and Instances tables. If not specified, the azureStorageConnectionStringName connection is used.
     */
    trackingStoreConnectionStringName?: string;
    /**
     * The prefix to use for the History and Instances tables when trackingStoreConnectionStringName is specified. If not set, the default prefix value will be DurableTask. If trackingStoreConnectionStringName is not specified, then the History and Instances tables will use the hubName value as their prefix, and any setting for trackingStoreNamePrefix will be ignored.
     */
    trackingStoreNamePrefix?: string;
    /**
     * When set to false, uses a partition management algorithm that reduces the possibility of duplicate function execution when scaling out.
     *
     * @default false
     */
    useLegacyPartitionManagement?: boolean;
    /**
     * The visibility timeout of dequeued work item queue messages.
     *
     * @default "00:05:00"
     */
    workItemQueueVisibilityTimeout?: string;
  };
  tracing?: {
    /**
     * A value indicating whether to trace the inputs and outputs of function calls. The default behavior when tracing function execution events is to include the number of bytes in the serialized inputs and outputs for function calls. This behavior provides minimal information about what the inputs and outputs look like without bloating the logs or inadvertently exposing sensitive information. Setting this property to true causes the default function logging to log the entire contents of function inputs and outputs.
     *
     * @default false
     */
    traceInputsAndOutputs?: boolean;
    /**
     * A value indicating whether to write orchestration replay events to Application Insights.
     *
     * @default false
     */
    traceReplayEvents?: boolean;
    /**
     * Distributed tracing tracks requests and shows how different services interact with each other and correlates orchestrations, entities, and activities together.
     *
     * @default false
     */
    distributedTracingEnabled?: boolean;
    /**
     * Distributed tracing version
     *
     * @default "V2"
     */
    version?:
      /**
       * Distributed Tracing is disabled.
       */
      | 'None'
      /**
       * Original implementation of Distributed Tracing in Durable Functions that can be configured to use HttpCorrelationProtocol or W3CTraceContext
       */
      | 'V1'
      /**
       * OpenTelemetry compatible version of Distributed Tracing in Durable Functions.
       */
      | 'V2';
  };
  notifications?: {
    eventGrid?: {
      /**
       * The URL of an Azure Event Grid custom topic endpoint. When this property is set, orchestration life-cycle notification events are published to this endpoint. This property supports App Settings resolution.
       */
      topicEndpoint?: string;
      /**
       * The name of the app setting containing the key used for authenticating with the Azure Event Grid custom topic at EventGridTopicEndpoint.
       */
      keySettingName?: string;
      /**
       * The number of times to retry if publishing to the Event Grid Topic fails.
       *
       * @default 0
       */
      publishRetryCount?: number;
      /**
       * The Event Grid publishes retry interval in the hh:mm:ss format.
       *
       * @default "00:05:00"
       */
      publishRetryInterval?: string;
      /**
       * A list of event types to publish to Event Grid. If not specified, all event types will be published.
       */
      publishEventTypes?: ('Started' | 'Pending' | 'Completed' | 'Failed' | 'Terminated')[];
    };
  };
  /**
   * The maximum number of activity functions that can be processed concurrently on a single host instance.
   *
   * @default 10
   */
  maxConcurrentActivityFunctions?: number;
  /**
   * The maximum number of orchestrator functions that can be processed concurrently on a single host instance.
   *
   * @default 10
   */
  maxConcurrentOrchestratorFunctions?: number;
  extendedSessionsEnabled?: boolean;
  extendedSessionIdleTimeoutInSeconds?: number;
  /**
   * When set to true, apps will require acquiring an app-level blob lease before processing task hub messages.
   *
   * @default true
   */
  useAppLease?: boolean;
  /**
   * Enable gracefully shutting down to reduce the chance of host shutdowns failing in-process function executions.
   *
   * @default false
   */
  useGracefulShutdown?: boolean;
  /**
   * The maximum number of entity operations that are processed as a batch. If set to 1, batching is disabled, and each operation message is processed by a separate function invocation.
   *
   * @default 50
   */
  maxEntityOperationBatchSize?: number;
  /**
   * @default false
   */
  useTablePartitionManagement?: boolean;
  /**
   * The version assigned to new orchestration instances that are started without an explicit version. versionMatchStrategy compares orchestration versions against this value.
   * https://learn.microsoft.com/azure/azure-functions/durable/durable-functions-orchestration-versioning
   */
  defaultVersion?: string;
  /**
   * Determines which orchestrations the app processes, based on how their version compares with defaultVersion.
   * https://learn.microsoft.com/azure/azure-functions/durable/durable-functions-orchestration-versioning
   *
   * @default "CurrentOrOlder"
   */
  versionMatchStrategy?:
    /**
     * The version is not checked. Orchestrations of any version are processed.
     */
    | 'None'
    /**
     * Only orchestrations whose version equals defaultVersion are processed.
     */
    | 'Strict'
    /**
     * Only orchestrations whose version is equal to or older than defaultVersion are processed.
     */
    | 'CurrentOrOlder'
    | (string & {});
  /**
   * Determines what happens to an orchestration whose version does not satisfy versionMatchStrategy.
   * https://learn.microsoft.com/azure/azure-functions/durable/durable-functions-orchestration-versioning
   *
   * @default "Reject"
   */
  versionFailureStrategy?:
    /**
     * The orchestration is not processed and keeps its current state, so that a compatible worker can process it later.
     */
    | 'Reject'
    /**
     * The orchestration is failed.
     */
    | 'Fail'
    | (string & {});
}
/**
 * Configuration settings for Azure Cosmos DB bindings and triggers.
 */
export interface CosmosDBExtension {
  /**
   * ConnectionMode to be used on the DocumentClients.
   *
   * @default "Gateway"
   */
  connectionMode?: 'Gateway' | 'Direct';
  /**
   * Protocol to be used on the DocumentClients.
   *
   * @default "Https"
   */
  protocol?: 'Https' | 'Tcp';
}
export interface Version2 {
  /**
   * Configuration settings for extension bundle - a predefined set of compatible binding extensions to a function app
   */
  extensionBundle?: {
    /**
     * The id of the extension bundle
     *
     * @default "Microsoft.Azure.Functions.ExtensionBundle"
     */
    id?: string;
    /**
     * The version of the extension bundle.
     *
     * @default "[4.*, 5.0.0)"
     */
    version?: string;
  };
  aggregator?: Aggregator;
  functions?: Functions;
  functionTimeout?: FunctionTimeout;
  healthMonitor?: HealthMonitor;
  /**
   * Configuration settings for Language Workers.
   */
  languageWorker?: {
    /**
     * Specifies full path of the directory for language workers
     */
    workersDirectory?: string;
  };
  /**
   * Configuration settings for logging.
   */
  logging?: {
    /**
     * Log levels for specific categories.
     */
    logLevel?: {
      /**
       * The default level for logging. If a category level is not specified, this value is used.
       *
       * @default "Information"
       */
      default?: 'Critical' | 'Debug' | 'Error' | 'Information' | 'None' | 'Trace' | 'Warning';
      [k: string]: 'Critical' | 'Debug' | 'Error' | 'Information' | 'None' | 'Trace' | 'Warning' | undefined;
    };
    /**
     * Configuration settings for Application Insights logging.
     */
    applicationInsights?: {
      /**
       * Configuration settings for Application Insights client-side adaptive sampling.
       */
      samplingSettings?: {
        /**
         * If true, client-side adaptive sampling is enabled.
         *
         * @default true
         */
        isEnabled?: boolean;
        /**
         * The target rate that the adaptive algorithm aims for on each instance
         *
         * @default 20
         */
        maxTelemetryItemsPerSecond?: number;
        /**
         * The interval at which the current rate of telemetry is reevaluated.
         *
         * @default "01:00:00"
         */
        evaluationInterval?: string;
        /**
         * The initial sampling percentage applied at the start of the sampling process to dynamically vary the percentage.
         *
         * @default 100
         */
        initialSamplingPercentage?: number;
        /**
         * When the sampling percentage value changes, this property determines how soon afterwards Application Insights is allowed to raise sampling percentage again to capture more data.
         *
         * @default "00:00:01"
         */
        samplingPercentageIncreaseTimeout?: string;
        /**
         * When the sampling percentage value changes, this property determines how soon afterwards Application Insights is allowed to lower sampling percentage again to capture less data.
         *
         * @default "00:00:01"
         */
        samplingPercentageDecreaseTimeout?: string;
        /**
         * As sampling percentage varies, this property determines the minimum allowed sampling percentage.
         *
         * @default 0.1
         */
        minSamplingPercentage?: number;
        /**
         * As sampling percentage varies, this property determines the maximum allowed sampling percentage.
         *
         * @default 100
         */
        maxSamplingPercentage?: number;
        /**
         * In the calculation of the moving average, the weight assigned to the most recent value. Use a value equal to or less than 1. Smaller values make the algorithm less reactive to sudden changes.
         *
         * @default 1
         */
        movingAverageRatio?: number;
        /**
         * A semi-colon delimited list of types excluded from sampling. Recognized: Dependency, Event, Exception, PageView, Request, Trace.
         *
         * @default "Request"
         */
        excludedTypes?: string;
        /**
         * A semi-colon delimited list of types that you want to be sampled. Recognized: Dependency, Event, Exception, PageView, Request, and Trace.
         *
         * @default "Request"
         */
        includedTypes?: string;
        [k: string]: unknown | undefined;
      };
      /**
       * Enables live metrics collection.
       *
       * @default true
       */
      enableLiveMetrics?: boolean;
      /**
       * Enables live metrics filters.
       *
       * @default true
       */
      enableLiveMetricsFilters?: boolean;
      /**
       * Enables dependency tracking
       *
       * @default true
       */
      enableDependencyTracking?: boolean;
      dependencyTrackingOptions?: {
        /**
         * Collect the full text of SQL queries.
         *
         * @default false
         */
        enableSqlCommandTextInstrumentation?: boolean;
      };
      /**
       * Enables Kudu performance counters collection.
       *
       * @default true
       */
      enablePerformanceCountersCollection?: boolean;
      /**
       * Enables optimization that bypasses custom dimensions in Metrics telemetry.
       *
       * @default false
       */
      enableMetricsCustomDimensionOptimization?: boolean;
      httpAutoCollectionOptions?: {
        /**
         * Enables or disables extended HTTP request information for HTTP triggers.
         *
         * @default true
         */
        enableHttpTriggerExtendedInfoCollection?: boolean;
        /**
         * Enables or disables support of W3C distributed tracing protocol (and turns on legacy correlation schema). Enabled by default if enableHttpTriggerExtendedInfoCollection is true. If enableHttpTriggerExtendedInfoCollection is false, this flag applies to outgoing requests only, not incoming requests
         *
         * @default true
         */
        enableW3CDistributedTracing?: boolean;
        /**
         * Enables or disables injection of multi-component correlation headers into responses. Enabling injection allows Application Insights to construct an Application Map to when several instrumentation keys are used.
         *
         * @default true
         */
        enableResponseHeaderInjection?: boolean;
      };
      snapshotConfiguration?: {
        /**
         * The endpoint used to connect to the Application Insights Snapshot Debugger service.
         *
         * @default null
         */
        agentEndpoint?: string | null;
        /**
         * The weight given to the current process memory size when checking if there's enough memory to take a snapshot.
         *
         * @default 0.5
         */
        captureSnapshotMemoryWeight?: number;
        /**
         * The limit on the number of failed requests to request snapshots before the telemetry processor is disabled.
         *
         * @default 3
         */
        failedRequestLimit?: number;
        /**
         * Enables or disables tracking of exceptions that aren't tracked by Application Insights telemetry.
         *
         * @default true
         */
        handleUntrackedExceptions?: boolean;
        /**
         * Enables or disables snapshot collection.
         *
         * @default true
         */
        isEnabled?: boolean;
        /**
         * Enables or disables snapshot collection is enabled in developer mode.
         *
         * @default false
         */
        isEnabledInDeveloperMode?: boolean;
        /**
         * Enables or disables snapshot creation even if the Application Insights Profiler is collecting a detailed profiling session.
         *
         * @default true
         */
        isEnabledWhenProfiling?: boolean;
        /**
         * Enables or disables filtering of exceptions.
         *
         * @default false
         */
        isExceptionSnappointsEnabled?: boolean;
        /**
         * Determines whether to run the SnapshotUploader process at below normal priority.
         *
         * @default true
         */
        isLowPrioritySnapshotUploader?: boolean;
        /**
         * The maximum number of problems that we can track at any time.
         *
         * @default 50
         */
        maximumCollectionPlanSize?: number;
        /**
         * The maximum number of snapshots collected for a single problem.
         *
         * @default 3
         */
        maximumSnapshotsRequired?: number;
        /**
         * How often to reset the problem counters in a range from one minute to seven days.
         *
         * @default "24:00:00"
         */
        problemCounterResetInterval?: string;
        /**
         * Determines whether to send anonymous usage and error telemetry to Microsoft. This telemetry may be used if you contact Microsoft to help troubleshoot problems with the Snapshot Debugger
         *
         * @default true
         */
        provideAnonymousTelemetry?: boolean;
        /**
         * How often we reconnect to the Snapshot Debugger endpoint. Allowable range is one minute to one day.
         *
         * @default "00:15:00"
         */
        reconnectInterval?: string;
        /**
         * Specifies the folder to use for shadow copying binaries. If not set, the folders specified by the following environment variables are tried in order: Fabric_Folder_App_Temp, LOCALAPPDATA, APPDATA, TEMP.
         *
         * @default null
         */
        shadowCopyFolder?: string | null;
        /**
         * If true, only one instance of SnapshotUploader will collect and upload snapshots for multiple apps that share the InstrumentationKey. If set to false, the SnapshotUploader will be unique for each (ProcessName, InstrumentationKey) tuple.
         *
         * @default true
         */
        shareUploaderProcess?: boolean;
        /**
         * Determines whether or not to process snapshots in a low IO priority thread.
         *
         * @default true
         */
        snapshotInLowPriorityThread?: boolean;
        /**
         * The maximum number of snapshots allowed in one day (24 hours). This limit is also enforced on the Application Insights service side.
         *
         * @default 30
         */
        snapshotsPerDayLimit?: number;
        /**
         * The maximum number of snapshots allowed in 10 minutes. Although there is no upper bound on this value, exercise caution increasing it on production workloads because it could impact the performance of your application.
         *
         * @default 1
         */
        snapshotsPerTenMinutesLimit?: number;
        /**
         * Specifies the folder to write minidumps and uploader log files. If not set, then %TEMP%\Dumps is used.
         *
         * @default null
         */
        tempFolder?: string | null;
        /**
         * How many times Application Insights needs to see an exception before it asks for snapshots.
         *
         * @default 1
         */
        thresholdForSnapshotting?: number;
        /**
         * Overrides the proxy server used in the Snapshot Uploader process. You may need to use this setting if your application connects to the internet via a proxy server. The Snapshot Collector runs within your application's process and will use the same proxy settings.
         *
         * @default null
         */
        uploaderProxy?: string | null;
      };
    };
    /**
     * Value determining what level of file logging is enabled.
     *
     * @default "debugOnly"
     */
    fileLoggingMode?: 'never' | 'always' | 'debugOnly';
    [k: string]: unknown | undefined;
  };
  /**
   * Managed dependency is a feature that is currently only supported with PowerShell based functions. It enables dependencies to be automatically managed by the service.
   */
  managedDependency?: {
    /**
     * If true, the requirements.psd1 file is processed
     *
     * @default true
     */
    enabled?: boolean;
  };
  /**
   * Retry policy of function execution failures at the app level. Retry policy applies to all the functions in the function app.
   */
  retry?: {
    /**
     * Retry strategy to use for retrying function executions
     *
     * @default "exponentialBackoff"
     */
    strategy?: 'exponentialBackoff' | 'fixedDelay';
    /**
     * The maximum number of retries allowed per function execution. -1 means to retry indefinitely.
     */
    maxRetryCount?: number;
    /**
     * Value indicating the delayInterval for function execution retries when using FixedDelay strategy.
     */
    delayInterval?: string | null;
    /**
     * Value indicating the minimumInterval for function execution retries when using ExponentialBackoff strategy.
     */
    minimumInterval?: string | null;
    /**
     * Value indicating the maximumInterval for function execution retries when using ExponentialBackoff strategy.
     */
    maximumInterval?: string | null;
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration settings for Custom Handler.
   */
  customHandler?: {
    /**
     * Configuration settings for Custom Handler process
     */
    description?: {
      /**
       * Name or path to the Custom Handler process
       */
      defaultExecutablePath?: string;
      /**
       * WorkingDirectory to be used by the Custom Handler process. If not set, defaults to function app root folder.
       */
      workingDirectory?: string;
      /**
       * Arguments to be passed to the Custom Handler process. Can use environment variables following pattern %envVarName%
       */
      arguments?: string[];
      [k: string]: unknown | undefined;
    };
    /**
     * Forward HttpTrigger request to the custom handler
     *
     * @default false
     */
    enableForwardingHttpRequest?: boolean;
    /**
     * Proxy HttpTrigger request to the custom handler
     *
     * @default false
     */
    enableProxyingHttpRequest?: boolean;
    /**
     * HTTP configuration for the custom handler
     */
    http?: {
      /**
       * The default authorization level for HTTP-triggered functions
       *
       * @default "anonymous"
       */
      defaultAuthorizationLevel?: 'anonymous' | 'function' | 'admin';
    };
    /**
     * The port on which the custom handler process listens
     */
    port?: number;
  };
  /**
   * Whether the host watches the files of the app for changes. If not, 'watchDirectories' and 'watchFiles' have no effect.
   *
   * @default true
   */
  fileWatchingEnabled?: boolean;
  singleton?: Singleton;
  watchDirectories?: WatchDirectories;
  /**
   * An array of one or more names of files that are monitored for changes that require your app to restart. This guarantees that when code in these files are changed, the updates are picked up by your functions
   */
  watchFiles?: string[];
  /**
   * The version of the Azure Functions host.json schema. This is NOT the version of the Azure Functions host.
   */
  version: '2.0';
  extensions?: {
    http?: HttpExtension;
    queues?: QueuesExtensionV2;
    sendGrid?: {
      /**
       * The sender's email address across all functions.
       */
      from?: string;
    };
    /**
     * Configuration settings for 'serviceBus' triggers.
     *
     * @default null
     */
    serviceBus?:
      | {
          /**
           * The default PrefetchCount that will be used by the underlying MessageReceiver.
           */
          prefetchCount?: number;
          /**
           * The options that will be used for the message handler registered with the MessageReceiver.
           */
          messageHandlerOptions?: {
            /**
             * The maximum number of concurrent calls to the callback the message pump should initiate.
             *
             * @default 32
             */
            maxConcurrentCalls?: number;
            /**
             * The maximum duration within which the Service Bus message lock will be renewed automatically.
             *
             * @default "00:05:00"
             */
            maxAutoRenewDuration?: string;
            /**
             * Value determining whether messages will be completed automatically, or whether the function will take responsibility message completion.
             *
             * @default true
             */
            autoComplete?: boolean;
          };
          sessionHandlerOptions?: {
            /**
             * The maximum duration within which the Service Bus message lock will be renewed automatically.
             *
             * @default "00:55:00"
             */
            maxAutoRenewDuration?: string;
            /**
             * Value determining whether messages will be completed automatically, or whether the function will take responsibility message completion.
             *
             * @default false
             */
            autoComplete?: boolean;
            /**
             * The maximum number of sessions that can be handled concurrently per scaled instance.
             *
             * @default 16
             */
            maxConcurrentSessions?: number;
            /**
             * @default "00:00:30"
             */
            messageWaitTimeout?: string;
          };
          batchOptions?: {
            /**
             * The maximum number of messages sent to the function when triggered.
             *
             * @default 1000
             */
            maxMessageCount?: number;
            /**
             * A time span value expressed in hh:mm:ss.
             *
             * @default "00:01:00"
             */
            operationTimeout?: string;
            /**
             * Whether the trigger should automatically call complete after processing, or if the function code will manually call complete.
             *
             * @default true
             */
            autoComplete?: boolean;
          };
          autoCompleteMessages?: never;
          clientRetryOptions?: never;
          enableCrossEntityTransactions?: never;
          maxAutoLockRenewalDuration?: never;
          maxBatchWaitTime?: never;
          maxConcurrentCalls?: never;
          maxConcurrentSessions?: never;
          maxMessageBatchSize?: never;
          minMessageBatchSize?: never;
          sessionIdleTimeout?: never;
          transportType?: never;
          webProxy?: never;
        }
      | {
          /**
           * The clientRetryOptions settings only apply to interactions with the Service Bus service. They don't affect retries of function executions.
           */
          clientRetryOptions?: {
            /**
             * The approach to use for calculating retry delays. The default exponential mode retries attempts with a delay based on a back-off strategy where each attempt increases the wait duration before retrying. The Fixed mode retries attempts at fixed intervals with each delay having a consistent duration.
             *
             * @default "exponential"
             */
            mode?: 'exponential' | 'fixed';
            /**
             * The maximum duration to wait for an operation per attempt.
             *
             * @default "00:01:00"
             */
            tryTimeout?: string;
            /**
             * The delay or back-off factor to apply between retry attempts.
             *
             * @default "00:00:00.80"
             */
            delay?: string;
            /**
             * The maximum delay to allow between retry attempts.
             *
             * @default "00:00:01"
             */
            maxDelay?: string;
            /**
             * The maximum number of retry attempts before considering the associated operation to have failed.
             *
             * @default 3
             */
            maxRetries?: number;
            [k: string]: unknown | undefined;
          };
          /**
           * Gets or sets the number of messages that the message receiver can simultaneously request.
           *
           * @default 0
           */
          prefetchCount?: number;
          /**
           * The protocol and transport that is used for communicating with Service Bus.
           *
           * @default "amqpTcp"
           */
          transportType?: 'amqpTcp' | 'amqpWebSockets';
          /**
           * The proxy to use for communicating with Event Hubs over web sockets. A proxy cannot be used with the amqpTcp transport.
           */
          webProxy?: string;
          /**
           * Determines whether or not to automatically complete messages after successful execution of the function and should be used in place of the autoComplete configuration setting.
           *
           * @default true
           */
          autoCompleteMessages?: boolean;
          /**
           * The maximum duration within which the message lock will be renewed automatically. This setting only applies for functions that receive a single message at a time.
           *
           * @default "00:05:00"
           */
          maxAutoLockRenewalDuration?: string;
          /**
           * The maximum number of concurrent calls to the callback that should be initiated per scaled instance. By default, the Functions runtime processes multiple messages concurrently. This setting is used only when the isSessionsEnabled property or attribute on the trigger is set to false. This setting only applies for functions that receive a single message at a time.
           *
           * @default 16
           */
          maxConcurrentCalls?: number;
          /**
           * The maximum number of sessions that can be handled concurrently per scaled instance. This setting is used only when the isSessionsEnabled property or attribute on the trigger is set to true. This setting only applies for functions that receive a single message at a time.
           *
           * @default 8
           */
          maxConcurrentSessions?: number;
          /**
           * The maximum number of messages that will be passed to each function call. This setting only applies for functions that receive a batch of messages.
           *
           * @default 1000
           */
          maxMessageBatchSize?: number;
          /**
           * The minimum number of messages desired in a batch. This setting only applies when the function is receiving multiple messages and must be less than maxMessageBatchSize. Using this setting requires Microsoft.Azure.WebJobs.Extensions.ServiceBus 5.10.0 or later.
           *
           * @default 1
           */
          minMessageBatchSize?: number;
          /**
           * The maximum interval that the trigger should wait to fill a batch before invoking the function. The wait time is only considered when minMessageBatchSize is larger than 1 and is ignored otherwise. If less than minMessageBatchSize messages were available before the wait time elapses, the function is invoked with a partial batch. The longest allowed wait time is 50% of the entity message lock duration, meaning the maximum allowed is 2 minutes and 30 seconds. Otherwise, you may get lock exceptions. NOTE: This interval is not a strict guarantee for the exact timing on which the function is invoked. There is a small margin of error due to timer precision.
           *
           * @default "00:00:30"
           */
          maxBatchWaitTime?: string;
          /**
           * The maximum amount of time to wait for a message to be received for the currently active session. After this time has elapsed, the session will be closed and the function will attempt to process another session.
           */
          sessionIdleTimeout?: string;
          /**
           * Whether or not to enable transactions that span multiple entities on a Service Bus namespace.
           *
           * @default false
           */
          enableCrossEntityTransactions?: boolean;
          batchOptions?: never;
          messageHandlerOptions?: never;
          sessionHandlerOptions?: never;
        };
    /**
     * Configuration settings for 'eventHub' triggers.
     */
    eventHubs?:
      | {
          /**
           * The target number of unprocessed events per worker for Event Hub-triggered functions. This is used in target-based scaling to override the default scaling threshold inferred from maxEventBatchSize.
           */
          targetUnprocessedEventThreshold?: number;
          /**
           * The maximum number of events that will be included in a batch for a single invocation.
           *
           * @default 10
           */
          maxEventBatchSize?: number;
          /**
           * The minimum number of events desired in a batch. The minimum applies only when the function is receiving multiple events and must be less than maxEventBatchSize.
           *
           * @default 1
           */
          minEventBatchSize?: number;
          /**
           * The maximum interval that the trigger should wait to fill a batch before invoking the function.
           *
           * @default "00:01:00"
           */
          maxWaitTime?: string;
          /**
           * The number of batches to process before creating a checkpoint for the Event Hub.
           *
           * @default 1
           */
          batchCheckpointFrequency?: number;
          /**
           * The number of events that will be eagerly requested from Event Hubs and held in a local cache to allow reads to avoid waiting on a network operation.
           *
           * @default 300
           */
          prefetchCount?: number;
          /**
           * The protocol and transport that is used for communicating with Event Hubs.
           *
           * @default "amqpTcp"
           */
          transportType?: 'amqpTcp' | 'amqpWebSockets';
          /**
           * The proxy to use for communicating with Event Hubs over web sockets. A proxy cannot be used with the amqpTcp transport.
           */
          webProxy?: string;
          /**
           * The address to use when establishing a connection to Event Hubs, allowing network requests to be routed through an application gateway or other path needed for the host environment.
           */
          customEndpointAddress?: string;
          initialOffsetOptions?: {
            /**
             * The location in the event stream to start processing when a checkpoint does not exist in storage. Applies to all partitions.
             *
             * @default "fromStart"
             */
            type?: 'fromStart' | 'fromEnd' | 'fromEnqueuedTime';
            /**
             * Specifies the enqueued time of the event in the stream from which to start processing. When initialOffsetOptions/type is configured as fromEnqueuedTime, this setting is mandatory. Supports time in any format supported by DateTime.Parse(), such as 2020-10-26T20:31Z.
             */
            enqueuedTimeUtc?: string;
          };
          clientRetryOptions?: {
            /**
             * The approach to use for calculating retry delays. Exponential mode will retry attempts with a delay based on a back-off strategy where each attempt will increase the duration that it waits before retrying.
             *
             * @default "exponential"
             */
            mode?: 'exponential' | 'fixed';
            /**
             * The maximum duration to wait for an Event Hubs operation to complete, per attempt.
             *
             * @default "00:01:00"
             */
            tryTimeout?: string;
            /**
             * The maximum duration to wait for an Event Hubs operation to complete, per attempt.
             *
             * @default "00:00:00.80"
             */
            delay?: string;
            /**
             * The maximum delay to allow between retry attempts.
             *
             * @default "00:00:01"
             */
            maxDelay?: string;
            /**
             * The maximum number of retry attempts before considering the associated operation to have failed.
             *
             * @default 3
             */
            maxRetries?: number;
          };
          eventProcessorOptions?: never;
          maxBatchSize?: never;
        }
      | {
          /**
           * The number of batches to process before creating an EventHub cursor checkpoint.
           *
           * @default 1
           */
          batchCheckpointFrequency?: number;
          /**
           * Configuration on processing event hub events.
           */
          eventProcessorOptions?: {
            /**
             * The maximum event count received per receive loop.
             */
            maxBatchSize?: number;
            /**
             * The default PrefetchCount that will be used by the underlying EventProcessorHost.
             */
            prefetchCount?: number;
          };
          initialOffsetOptions?: {
            /**
             * The location in the event stream from which to start processing when a checkpoint doesn't exist in storage.
             *
             * @default "fromStart"
             */
            type?: 'fromStart' | 'fromEnd' | 'fromEnqueuedTime';
          };
          clientRetryOptions?: never;
          customEndpointAddress?: never;
          maxBatchSize?: never;
          maxEventBatchSize?: never;
          maxWaitTime?: never;
          minEventBatchSize?: never;
          prefetchCount?: never;
          targetUnprocessedEventThreshold?: never;
          transportType?: never;
          webProxy?: never;
        }
      | {
          /**
           * The maximum event count received per receive loop.
           *
           * @default 64
           */
          maxBatchSize?: number;
          /**
           * The default prefetch that will be used by the underlying EventProcessorHost.
           *
           * @default 255
           */
          prefetchCount?: number;
          /**
           * The number of event batches to process before creating an EventHub cursor checkpoint.
           *
           * @default 1
           */
          batchCheckpointFrequency?: number;
          clientRetryOptions?: never;
          customEndpointAddress?: never;
          eventProcessorOptions?: never;
          initialOffsetOptions?: never;
          maxEventBatchSize?: never;
          maxWaitTime?: never;
          minEventBatchSize?: never;
          targetUnprocessedEventThreshold?: never;
          transportType?: never;
          webProxy?: never;
        };
    durableTask?: DurableTaskExtension;
    cosmosDB?: CosmosDBExtensionV2;
    blobs?: {
      /**
       * The number of concurrent invocations allowed for each blob-triggered function.
       */
      maxDegreeOfParallelism?: number;
      /**
       * The number of times to try processing a message before moving it to the poison queue.
       *
       * @default 5
       */
      poisonBlobThreshold?: number;
    };
    mcp?: McpExtension;
    connector?: ConnectorExtension;
    /**
     * Configuration settings for the Kafka extension.
     * https://learn.microsoft.com/azure/azure-functions/functions-bindings-kafka#hostjson-settings
     */
    kafka?: {
      /**
       * The maximum number of messages that the trigger collects in an internal batch before it dispatches them.
       *
       * @default 64
       */
      maxBatchSize?: number;
      /**
       * The maximum time that the trigger waits before it dispatches a batch that isn't full.
       *
       * @default 1
       */
      SubscriberIntervalInSeconds?: number;
      /**
       * The capacity of the message channel. Once it is reached, the subscriber pauses until the function catches up.
       *
       * @default 1
       */
      ExecutorChannelCapacity?: number;
      /**
       * The retry interval of the subscriber when the message channel is full.
       *
       * @default 50
       */
      ChannelFullRetryIntervalInMs?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * Configuration settings for the RabbitMQ extension.
     * https://learn.microsoft.com/azure/azure-functions/functions-bindings-rabbitmq#hostjson-settings
     */
    rabbitMQ?: {
      /**
       * The number of messages that the receiver can request at the same time and keep in its cache.
       *
       * @default 30
       */
      prefetchCount?: number;
      /**
       * Name of the queue to receive messages from.
       */
      queueName?: string;
      /**
       * The app setting that contains the connection string of the message queue.
       */
      connectionString?: string;
      /**
       * The port to use. Ignored if there is a connection string. With 0, the RabbitMQ client uses its default port 5672.
       *
       * @default 0
       */
      port?: number;
      [k: string]: unknown | undefined;
    };
  };
  /**
   * Configuration settings for dynamic concurrency
   */
  concurrency?: {
    /**
     * Enables or disables dynamic concurrency for function apps.
     *
     * @default true
     */
    dynamicConcurrencyEnabled?: boolean;
    /**
     * Enables or disables the learned concurrency values persisting in storage.
     *
     * @default true
     */
    snapshotPersistenceEnabled?: boolean;
  };
  /**
   * Where the language worker supports 'Cancellation', send canceled invocations to the worker. If not set, defaults to true.
   *
   * @default true
   */
  sendCanceledInvocationsToWorker?: boolean;
  /**
   * Used to enable output of logs and traces in an OpenTelemetry output format to one or more endpoints that support OpenTelemetry.
   */
  telemetryMode?: 'OpenTelemetry';
  /**
   * Configuration profile to use for the Function App. Settings defined by the configuration profile will be implicitly applied to the Function App.
   */
  configurationProfile?: string;
}
/**
 * Configuration settings for 'queue' triggers.
 */
export interface QueuesExtensionV2 {
  /**
   * The maximum interval between queue polls. Minimum is 00:00:00.100 (100 ms).
   *
   * @default "00:00:02"
   */
  maxPollingInterval?: string;
  /**
   * The time interval between retries when processing of a message fails.
   *
   * @default "00:00:00"
   */
  visibilityTimeout?: string;
  /**
   * The number of queue messages that the Functions runtime retrieves simultaneously and processes in parallel. When the number being processed gets down to the `newBatchThreshold`, the runtime gets another batch and starts processing those messages. So the maximum number of concurrent messages being processed per function is `batchSize` plus `newBatchThreshold`. This limit applies separately to each queue-triggered function.
   *
   * @default 16
   */
  batchSize?: number;
  /**
   * The number of times to try processing a message before moving it to the poison queue
   *
   * @default 5
   */
  maxDequeueCount?: number;
  /**
   * The threshold at which a new batch of messages will be fetched. The default is batchSize/2.
   */
  newBatchThreshold?: number;
  /**
   * This setting is only available in extension version 5.0.0 and higher. It represents the encoding format for messages.
   */
  messageEncoding?: 'base64' | 'none';
}
/**
 * Configuration settings for Azure Cosmos DB bindings and triggers.
 */
export interface CosmosDBExtensionV2 {
  /**
   * ConnectionMode to be used on the DocumentClients.
   *
   * @default "Gateway"
   */
  connectionMode?: 'Gateway' | 'Direct';
  /**
   * Protocol to be used on the DocumentClients.
   *
   * @default "Https"
   */
  protocol?: 'Https' | 'Tcp';
  leaseOptions?: {
    /**
     * Lease prefix to use across all functions in an app.
     */
    leasePrefix?: string;
  };
  /**
   * A string to add to the user agent of all requests that the trigger or binding makes to the service.
   */
  userAgentSuffix?: string;
}
/**
 * Configuration settings for 'mcp' triggers.
 */
export interface McpExtension {
  /**
   * Describes to clients how to access the remote MCP server.
   */
  instructions?: string;
  /**
   * A friendly name for the remote MCP server.
   */
  serverName?: string;
  /**
   * Current version of the remote MCP server.
   */
  serverVersion?: string;
  /**
   * Determines if client state is encrypted. Defaults to true. Setting to false may be useful for debugging and test scenarios but isn't recommended for production.
   *
   * @default true
   */
  encryptClientState?: boolean;
  /**
   * COptions object for the message endpoint in the SSE transport.
   */
  messageOptions?: {
    /**
     * If set to false, the message endpoint is provided as a relative URI during initial connections over the SSE transport. If set to true, the message endpoint is returned as an absolute URI. Using a relative URI isn't recommended unless you have a specific reason to do so.
     *
     * @default false
     */
    useAbsoluteUriForEndpoint?: boolean;
  };
  /**
   * COptions object for the message endpoint in the SSE transport.
   */
  system?: {
    /**
     * Defines the authorization level required for the webhook endpoint. Defaults to "System". Allowed values are "System" and "Anonymous". When you set the value to "Anonymous", an access key is no longer required for requests.
     *
     * @default "System"
     */
    webhookAuthorizationLevel?: 'System' | 'Anonymous';
  };
}
/**
 * Configuration settings for connector extension.
 */
export interface ConnectorExtension {
  /**
   * System-level options for the connector extension.
   */
  system?: {
    /**
     * Defines the authorization level for the webhook endpoint. Defaults to "System". Use "Anonymous" only when alternative authentication (for example, Easy Auth) is configured, as requests will not require an access key.
     *
     * @default "System"
     */
    webhookAuthorizationLevel?: 'System' | 'Anonymous';
  };
  /**
   * Target number of pending events per instance for target-based scaling.
   *
   * @default 16
   */
  defaultTargetPendingEventThreshold?: number;
  /**
   * Maximum number of events that an instance processes at the same time. Doesn't apply to batches.
   *
   * @default 16
   */
  defaultMaxConcurrentCalls?: number;
  /**
   * Maximum number of events per invocation. More than 1 requires batching.
   *
   * @default 1
   */
  defaultMaxBatchSize?: number;
  /**
   * Maximum delay between two polls when there are no events. At least one second.
   *
   * @default "00:00:30"
   */
  maxPollingInterval?: string;
  /**
   * Maximum number of bytes to download for a linked event output.
   *
   * @default 104857600
   */
  maxLinkedOutputSizeInBytes?: number;
}
