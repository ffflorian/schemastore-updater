/* eslint-disable */

export type Loki = {
  /**
   * A comma-separated list of components to run. The default value 'all' runs Loki in single binary mode. The value 'read' is an alias to run only read-path related components such as the querier and query-frontend, but all in the same process. The value 'write' is an alias to run only write-path related components such as the distributor and compactor, but all in the same process. Supported values: all, compactor, distributor, ingester, querier, query-scheduler, ingester-querier, query-frontend, index-gateway, ruler, table-manager, read, write. A full list of available targets can be printed when running Loki with the '-list-targets' command line flag.
   */
  target?: string;
  /**
   * Enables authentication through the X-Scope-OrgID header, which must be present if true. If false, the OrgID will always be set to 'fake'.
   */
  auth_enabled?: boolean;
  lbac?: {
    /**
     * Enables label based access control through the X-Prom-Label-Policy header.
     */
    enabled?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Tenant ID to use when auth is disabled. Defaults to 'fake' for backwards compatibility. Safe to change on a fresh cluster; on an existing cluster, data stored under the old tenant path must be migrated first (see cmd/migrate).
   */
  no_auth_tenant?: string;
  /**
   * The amount of virtual memory in bytes to reserve as ballast in order to optimize garbage collection. Larger ballasts result in fewer garbage collection passes, reducing CPU overhead at the cost of heap size. The ballast will not consume physical memory, because it is never read from. It will, however, distort metrics, because it is counted as live memory. Default: 0.
   */
  ballast_bytes?: number;
  /**
   * Configures the server of the launched module(s).
   */
  server?: Server;
  ui?: {
    /**
     * Enable the experimental Loki UI.
     */
    enabled?: boolean;
    /**
     * Enable debug logging for the UI.
     */
    debug?: boolean;
    goldfish?: {
      /**
       * Enable the Goldfish query comparison feature.
       */
      enable?: boolean;
      storage?: {
        /**
         * Storage backend type (cloudsql, rds, or empty for no storage)
         */
        type?: string;
        /**
         * CloudSQL host for Goldfish database.
         */
        cloudsql_host?: string;
        /**
         * CloudSQL port for Goldfish database. Default: 3306.
         */
        cloudsql_port?: number;
        /**
         * CloudSQL database name for Goldfish.
         */
        cloudsql_database?: string;
        /**
         * CloudSQL username for Goldfish database.
         */
        cloudsql_user?: string;
        /**
         * RDS endpoint (host:port)
         */
        rds_endpoint?: string;
        /**
         * RDS database name
         */
        rds_database?: string;
        /**
         * RDS database user
         */
        rds_user?: string;
        /**
         * Maximum number of database connections for Goldfish. Default: 10.
         */
        max_connections?: number;
        /**
         * Maximum idle time for database connections in seconds. Default: 300.
         */
        max_idle_time_seconds?: number;
        [k: string]: unknown | undefined;
      };
      /**
       * Base URL of Grafana instance for explore links.
       */
      grafana_url?: string;
      /**
       * UID of the traces datasource in Grafana.
       */
      traces_datasource_uid?: string;
      /**
       * UID of the Loki datasource in Grafana.
       */
      logs_datasource_uid?: string;
      /**
       * Namespace for Cell A logs.
       */
      cell_a_namespace?: string;
      /**
       * Namespace for Cell B logs.
       */
      cell_b_namespace?: string;
      /**
       * Results storage backend (gcs, s3) for fetching stored query results.
       */
      results_backend?: string;
      /**
       * The thanos_object_store_config block configures the connection to object storage backend using thanos-io/objstore clients. This will become the default way of configuring object store clients in future releases. Currently this is opt-in and takes effect only when `-use-thanos-objstore` is set to true.
       */
      results_bucket?: ThanosObjectStoreConfig;
      [k: string]: unknown | undefined;
    };
    ring?: {
      kvstore?: {
        /**
         * Backend storage to use for the ring. Supported values are: consul, etcd, inmemory, memberlist, multi.
         */
        store?: string;
        /**
         * The prefix for the keys in the store. Should end with a /.
         */
        prefix?: string;
        /**
         * Configuration for a Consul client. Only applies if the selected kvstore is consul.
         */
        consul?: Consul;
        /**
         * Configuration for an ETCD v3 client. Only applies if the selected kvstore is etcd.
         */
        etcd?: Etcd;
        multi?: {
          /**
           * Primary backend storage used by multi-client.
           */
          primary?: string;
          /**
           * Secondary backend storage used by multi-client.
           */
          secondary?: string;
          /**
           * Mirror writes to the secondary store.
           */
          mirror_enabled?: boolean;
          /**
           * Timeout for storing a value to the secondary store.
           */
          mirror_timeout?: Duration;
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
      /**
       * Period at which to heartbeat to the ring.
       */
      heartbeat_period?: Duration;
      /**
       * The heartbeat timeout after which compactors are considered unhealthy within the ring. 0 = never (timeout disabled).
       */
      heartbeat_timeout?: Duration;
      /**
       * File path where tokens are stored. If empty, tokens are not stored at shutdown and restored at startup.
       */
      tokens_file_path?: string;
      /**
       * True to enable zone-awareness and replicate blocks across different availability zones.
       */
      zone_awareness_enabled?: boolean;
      /**
       * Number of tokens to own in the ring. Default: 128.
       */
      num_tokens?: number;
      /**
       * Factor for data replication. Default: 3.
       */
      replication_factor?: number;
      /**
       * Instance ID to register in the ring.
       */
      instance_id?: string;
      /**
       * Name of network interface to read address from.
       */
      instance_interface_names?: string[] | null;
      /**
       * Port to advertise in the ring (defaults to server.grpc-listen-port). Default: 0.
       */
      instance_port?: number;
      /**
       * IP address to advertise in the ring.
       */
      instance_addr?: string;
      /**
       * The availability zone where this instance is running. Required if zone-awareness is enabled.
       */
      instance_availability_zone?: string;
      /**
       * Enable using a IPv6 instance address.
       */
      instance_enable_ipv6?: boolean;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Configures the distributor.
   */
  distributor?: Distributor;
  /**
   * Configures the querier. Only appropriate when running all modules or just the querier.
   */
  querier?: Querier;
  query_engine?: {
    /**
     * Experimental: Enable next generation query engine for supported queries.
     */
    enable?: boolean;
    /**
     * Experimental: Enable distributed query execution.
     */
    distributed?: boolean;
    /**
     * Experimental: Name of network interface to read an advertise address from for accepting incoming traffic from query-engine-worker instances when distributed execution is enabled.
     */
    instance_interface_names?: string[] | null;
    /**
     * Experimental: Batch size of the next generation query engine. Default: 100.
     */
    batch_size?: number;
    /**
     * Experimental: Number of bytes to prefetch when opening a data object for decoding metadata and overlapping section reads. Clamps to at least 16KiB. Default: 16KiB.
     */
    prefetch_bytes?: ByteSize;
    /**
     * Experimental: The number of inputs that are prefetched simultaneously by any Merge node. A value of 0 means that only the currently processed input is prefetched, 1 means that only the next input is prefetched, and so on. A negative value means that all inputs are be prefetched in parallel. Default: 0.
     */
    merge_prefetch_count?: number;
    /**
     * Configures how to read byte ranges from object storage when using the V2 engine.
     */
    range_reads?: {
      /**
       * Experimental: maximum number of parallel reads. Default: 10.
       */
      max_parallelism?: number;
      /**
       * Experimental: maximum distance (in bytes) between ranges that causes them to be coalesced into a single range. Default: 1048576.
       */
      coalesce_size?: number;
      /**
       * Experimental: maximum size of a byte range. Default: 8388608.
       */
      max_range_size?: number;
      /**
       * Experimental: minimum size of a byte range. Default: 1048576.
       */
      min_range_size?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * Experimental: Number of worker threads to spawn. Each worker thread runs one task at a time. 0 means to use GOMAXPROCS value. Default: 0.
     */
    worker_threads?: number;
    /**
     * Experimental: Address holding DNS SRV records of schedulers to connect to.
     */
    scheduler_lookup_address?: string;
    /**
     * Experimental: Interval at which to lookup new schedulers by DNS SRV records.
     */
    scheduler_lookup_interval?: Duration;
    /**
     * Amount of time until data objects are available.
     */
    storage_lag?: Duration;
    /**
     * Initial date when data objects became available. Format YYYY-MM-DD. If not set, assume data objects are always available no matter how far back.
     */
    storage_start_date?: string | number;
    /**
     * Lifecycle of data objects in days. If set, queries falling outside of the retention period will not be supported. When both storage-start-date and storage-retention-days are set, the more restrictive of the two will apply. Default: 0.
     */
    storage_retention_days?: number;
    /**
     * Enable routing of query splits in the query frontend to the next generation engine when they fall within the configured time range.
     */
    enable_engine_router?: boolean;
    /**
     * Downstream address to send query splits to. This is the HTTP handler address of the query engine scheduler.
     */
    downstream_address?: string;
    /**
     * When enabled, query results exclude log lines that match overlapping delete requests (not just pending requests). Disable to return all logs without considering delete requests.
     */
    enable_delete_req_filtering?: boolean;
    /**
     * Enforce tenant retention limits. Queries falling outside tenant's retention period are either adjusted or rejected.
     */
    enforce_retention_period?: boolean;
    /**
     * Mutate incoming queries to align their start and end with their step.
     */
    align_queries_with_step?: boolean;
    /**
     * Experimental: When enabled, the tenant's MaxQuerySeries limit is applied. Otherwise, no limit is enforced.
     */
    enforce_max_query_series_limit?: boolean;
    results_cache?: {
      /**
       * The cache_config block configures the cache backend for a specific Loki component. query-engine.results-cache
       */
      cache?: CacheConfig;
      /**
       * Use compression in cache. The default is an empty value '', which disables compression. Supported values are: 'snappy' and ''.
       */
      compression?: string;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * The query_scheduler block configures the Loki query scheduler. When configured it separates the tenant query queues from the query-frontend.
   */
  query_scheduler?: QueryScheduler;
  /**
   * The frontend block configures the Loki query-frontend.
   */
  frontend?: Frontend;
  /**
   * The query_range block configures the query splitting and caching in the Loki query-frontend.
   */
  query_range?: QueryRange;
  /**
   * The ruler block configures the Loki ruler.
   */
  ruler?: Ruler;
  /**
   * The thanos_object_store_config block configures the connection to object storage backend using thanos-io/objstore clients. This will become the default way of configuring object store clients in future releases. Currently this is opt-in and takes effect only when `-use-thanos-objstore` is set to true.
   */
  ruler_storage?: ThanosObjectStoreConfig & {
    /**
     * Backend storage to use. Supported backends are: local, s3, gcs, azure, swift, filesystem, alibabacloud, bos
     */
    backend?: string;
    local?: {
      /**
       * Directory to scan for rules
       */
      directory?: string;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * The ingester_client block configures how the distributor will connect to ingesters. Only appropriate when running all components, the distributor, or the querier.
   */
  ingester_client?: IngesterClient;
  /**
   * The ingester block configures the ingester and how the ingester will register itself to a key value store.
   */
  ingester?: Ingester;
  block_builder?: {
    /**
     * How many flushes can happen concurrently. Default: 1.
     */
    concurrent_flushes?: number;
    /**
     * How many workers to process writes, defaults to number of available cpus. Default: 1.
     */
    concurrent_writers?: number;
    /**
     * The targeted _uncompressed_ size in bytes of a chunk block When this threshold is exceeded the head block will be cut and compressed inside the chunk. Default: 256KB.
     */
    chunk_block_size?: ByteSize;
    /**
     * A target _compressed_ size in bytes for chunks. This is a desired size not an exact size, chunks may be slightly bigger or significantly smaller if they get flushed for other reasons (e.g. chunk_idle_period). A value of 0 creates chunks with a fixed 10 blocks, a non zero value will create chunks with a variable number of blocks to meet the target size. Default: 1536KB.
     */
    chunk_target_size?: ByteSize;
    /**
     * The algorithm to use for compressing chunk. (none, gzip, lz4-64k, snappy, lz4-256k, lz4-1M, lz4, flate, zstd)
     */
    chunk_encoding?: string;
    /**
     * The maximum duration of a timeseries chunk in memory. If a timeseries runs for longer than this, the current chunk will be flushed to the store and a new chunk created.
     */
    max_chunk_age?: Duration;
    backoff_config?: {
      /**
       * Minimum delay when backing off.
       */
      min_period?: Duration;
      /**
       * Maximum delay when backing off.
       */
      max_period?: Duration;
      /**
       * Number of times to backoff and retry before failing. Default: 10.
       */
      max_retries?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * The number of workers to run in parallel to process jobs. Default: 1.
     */
    worker_parallelism?: number;
    /**
     * The interval at which to sync job status with the scheduler.
     */
    sync_interval?: Duration;
    /**
     * The interval at which to poll for new jobs.
     */
    poll_interval?: Duration;
    /**
     * Address of the scheduler in the format described here: https://github.com/grpc/grpc/blob/master/doc/naming.md
     */
    scheduler_address?: string;
    /**
     * The grpc_client block configures the gRPC client used to communicate between a client and server component in Loki. blockbuilder.scheduler-grpc-client.
     */
    scheduler_grpc_client_config?: GrpcClient;
    [k: string]: unknown | undefined;
  };
  block_scheduler?: {
    /**
     * How often the scheduler should plan jobs.
     */
    interval?: Duration;
    /**
     * Lookback period used by the scheduler to plan jobs when the consumer group has no commits. 0 consumes from the start of the partition.
     */
    lookback_period?: Duration;
    /**
     * Strategy used by the planner to plan jobs. One of record-count
     */
    strategy?: string;
    /**
     * Target record count used by the planner to plan jobs. Only used when strategy is record-count. Default: 1000.
     */
    target_record_count?: number;
    job_queue?: {
      /**
       * Interval to check for expired job leases
       */
      lease_expiry_check_interval?: Duration;
      /**
       * Duration after which a job lease is considered expired if the scheduler receives no updates from builders about the job. Expired jobs are re-enqueued
       */
      lease_duration?: Duration;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  pattern_ingester?: {
    /**
     * Whether the pattern ingester is enabled.
     */
    enabled?: boolean;
    /**
     * Configures how the lifecycle of the pattern ingester will operate and where it will register for discovery.
     */
    lifecycler?: {
      ring?: {
        kvstore?: {
          /**
           * Backend storage to use for the ring. Supported values are: consul, etcd, inmemory, memberlist, multi.
           */
          store?: string;
          /**
           * The prefix for the keys in the store. Should end with a /.
           */
          prefix?: string;
          /**
           * Configuration for a Consul client. Only applies if the selected kvstore is consul.
           */
          consul?: Consul;
          /**
           * Configuration for an ETCD v3 client. Only applies if the selected kvstore is etcd.
           */
          etcd?: Etcd;
          multi?: {
            /**
             * Primary backend storage used by multi-client.
             */
            primary?: string;
            /**
             * Secondary backend storage used by multi-client.
             */
            secondary?: string;
            /**
             * Mirror writes to secondary store.
             */
            mirror_enabled?: boolean;
            /**
             * Timeout for storing value to secondary store.
             */
            mirror_timeout?: Duration;
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        };
        /**
         * The heartbeat timeout after which ingesters are skipped for reads/writes. 0 = never (timeout disabled).
         */
        heartbeat_timeout?: Duration;
        /**
         * The number of ingesters to write to and read from. Default: 1.
         */
        replication_factor?: number;
        /**
         * True to enable the zone-awareness and replicate ingested samples across different availability zones.
         */
        zone_awareness_enabled?: boolean;
        /**
         * Comma-separated list of zones to exclude from the ring. Instances in excluded zones will be filtered out from the ring.
         */
        excluded_zones?: string;
        [k: string]: unknown | undefined;
      };
      /**
       * Number of tokens for each ingester. Default: 128.
       */
      num_tokens?: number;
      /**
       * Period at which to heartbeat to consul. 0 = disabled.
       */
      heartbeat_period?: Duration;
      /**
       * Heartbeat timeout after which instance is assumed to be unhealthy. 0 = disabled.
       */
      heartbeat_timeout?: Duration;
      /**
       * Observe tokens after generating to resolve collisions. Useful when using gossiping ring.
       */
      observe_period?: Duration;
      /**
       * Period to wait for a claim from another member; will join automatically after this.
       */
      join_after?: Duration;
      /**
       * Minimum duration to wait after the internal readiness checks have passed but before succeeding the readiness endpoint. This is used to slowdown deployment controllers (eg. Kubernetes) after an instance is ready and before they proceed with a rolling update, to give the rest of the cluster instances enough time to receive ring updates.
       */
      min_ready_duration?: Duration;
      /**
       * Name of network interface to read address from.
       */
      interface_names?: string[] | null;
      /**
       * Enable IPv6 support. Required to make use of IP addresses from IPv6 interfaces.
       */
      enable_inet6?: boolean;
      /**
       * Duration to sleep for before exiting, to ensure metrics are scraped.
       */
      final_sleep?: Duration;
      /**
       * File path where tokens are stored. If empty, tokens are not stored at shutdown and restored at startup.
       */
      tokens_file_path?: string;
      /**
       * The availability zone where this instance is running.
       */
      availability_zone?: string;
      /**
       * Unregister from the ring upon clean shutdown. It can be useful to disable for rolling restarts with consistent naming in conjunction with -distributor.extend-writes=false.
       */
      unregister_on_shutdown?: boolean;
      /**
       * When enabled the readiness probe succeeds only after all instances are ACTIVE and healthy in the ring, otherwise only the instance itself is checked. This option should be disabled if in your cluster multiple instances can be rolled out simultaneously, otherwise rolling updates may be slowed down.
       */
      readiness_check_ring_health?: boolean;
      /**
       * IP address to advertise in the ring.
       */
      address?: string;
      /**
       * port to advertise in consul (defaults to server.grpc-listen-port). Default: 0.
       */
      port?: number;
      /**
       * ID to register in the ring.
       */
      id?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * Configures how the pattern ingester will connect to the ingesters.
     */
    client_config?: {
      /**
       * Configures how connections are pooled.
       */
      pool_config?: {
        /**
         * How frequently to clean up clients for ingesters that have gone away.
         */
        client_cleanup_period?: Duration;
        /**
         * Run a health check on each ingester client during periodic cleanup.
         */
        health_check_ingesters?: boolean;
        /**
         * Timeout for the health check.
         */
        remote_timeout?: Duration;
        [k: string]: unknown | undefined;
      };
      /**
       * The remote request timeout on the client side.
       */
      remote_timeout?: Duration;
      /**
       * Configures how the gRPC connection to ingesters work as a client.
       */
      grpc_client_config?: GrpcClient;
      [k: string]: unknown | undefined;
    };
    /**
     * How many flushes can happen concurrently from each stream. Default: 32.
     */
    concurrent_flushes?: number;
    /**
     * How often should the ingester see if there are any blocks to flush. The first flush check is delayed by a random time up to 0.8x the flush check period. Additionally, there is +/- 1% jitter added to the interval.
     */
    flush_check_period?: Duration;
    /**
     * The maximum number of detected pattern clusters that can be created by streams. Default: 300.
     */
    max_clusters?: number;
    /**
     * The maximum eviction ratio of patterns per stream. Once that ratio is reached, the stream will throttled pattern detection. Default: 0.25.
     */
    max_eviction_ratio?: number;
    /**
     * Configures the metric aggregation and storage behavior of the pattern ingester.
     */
    metric_aggregation?: {
      /**
       * How often to sample metrics and patterns from raw push observations.
       */
      sample_period?: Duration;
      /**
       * The address of the Loki instance to push aggregated metrics to.
       */
      loki_address?: string;
      /**
       * The timeout for writing to Loki.
       */
      timeout?: Duration;
      /**
       * How long to wait in between pushes to Loki.
       */
      push_period?: Duration;
      /**
       * The HTTP client configuration for pushing metrics to Loki.
       */
      http_client_config?: HttpClientConfig;
      /**
       * Whether to use TLS for pushing metrics to Loki.
       */
      use_tls?: boolean;
      /**
       * The basic auth configuration for pushing metrics to Loki.
       */
      basic_auth?: {
        /**
         * Basic auth username for sending aggregations back to Loki.
         */
        username?: string;
        /**
         * Basic auth password for sending aggregations back to Loki.
         */
        password?: string;
        [k: string]: unknown | undefined;
      };
      /**
       * The backoff configuration for pushing metrics to Loki.
       */
      backoff_config?: {
        /**
         * Minimum delay when backing off.
         */
        min_period?: Duration;
        /**
         * Maximum delay when backing off.
         */
        max_period?: Duration;
        /**
         * Number of times to backoff and retry before failing. Default: 10.
         */
        max_retries?: number;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * Configures how detected patterns are pushed back to Loki for persistence.
     */
    pattern_persistence?: {
      /**
       * The address of the Loki instance to push patterns to.
       */
      loki_address?: string;
      /**
       * The timeout for writing patterns to Loki.
       */
      timeout?: Duration;
      /**
       * How long to wait between pattern pushes to Loki.
       */
      push_period?: Duration;
      /**
       * The HTTP client configuration for pushing patterns to Loki.
       */
      http_client_config?: HttpClientConfig;
      /**
       * Whether to use TLS for pushing patterns to Loki.
       */
      use_tls?: boolean;
      /**
       * The basic auth configuration for pushing patterns to Loki.
       */
      basic_auth?: {
        /**
         * Basic auth username for sending patterns back to Loki.
         */
        username?: string;
        /**
         * Basic auth password for sending patterns back to Loki.
         */
        password?: string;
        [k: string]: unknown | undefined;
      };
      /**
       * The backoff configuration for pushing patterns to Loki.
       */
      backoff_config?: {
        /**
         * Minimum delay when backing off.
         */
        min_period?: Duration;
        /**
         * Maximum delay when backing off.
         */
        max_period?: Duration;
        /**
         * Number of times to backoff and retry before failing. Default: 10.
         */
        max_retries?: number;
        [k: string]: unknown | undefined;
      };
      /**
       * The maximum number of patterns to accumulate before pushing. Default: 1000.
       */
      batch_size?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * Configures the pattern tee which forwards requests to the pattern ingester.
     */
    tee_config?: {
      /**
       * The size of the batch of raw logs to send for template mining. Default: 5000.
       */
      batch_size?: number;
      /**
       * The max time between batches of raw logs to send for template mining
       */
      batch_flush_interval?: Duration;
      /**
       * The number of log flushes to queue before dropping. Default: 1000.
       */
      flush_queue_size?: number;
      /**
       * the number of concurrent workers sending logs to the template service. Default: 100.
       */
      flush_worker_count?: number;
      /**
       * The maximum number of bytes that can be buffered before dropping, 0 means disabled. Default: 0.
       */
      max_buffered_bytes?: number;
      /**
       * The max time we will try to flush any remaining logs to be mined when the service is stopped
       */
      stop_flush_timeout?: Duration;
      [k: string]: unknown | undefined;
    };
    /**
     * Timeout for connections between the Loki and the pattern ingester.
     */
    connection_timeout?: Duration;
    /**
     * The maximum length of log lines that can be used for pattern detection. Default: 3000.
     */
    max_allowed_line_length?: number;
    /**
     * How long to retain patterns in the pattern ingester after they are pushed.
     */
    retain_for?: Duration;
    /**
     * The maximum time span for a single pattern chunk.
     */
    max_chunk_age?: Duration;
    /**
     * The time resolution for pattern samples within chunks.
     */
    pattern_sample_interval?: Duration;
    /**
     * The threshold for filtering patterns by volume. Only patterns representing the top X% of log volume will be persisted (0-1). Default: 0.99.
     */
    volume_threshold?: number;
    /**
     * Configures consumption of log entries from Kafka.
     */
    kafka_ingestion?: {
      /**
       * Whether the pattern ingester consumes log entries from Kafka. When enabled, the distributor does not tee log entries to the pattern ingester. When using CLI flags, this must be set on the distributors as well, otherwise it just needs to be set once in the config file.
       */
      enabled?: boolean;
      /**
       * The consumer group of the pattern ingesters.
       */
      consumer_group?: string;
      /**
       * The session timeout of the consumer group. A pattern ingester that restarts and rejoins within this time gets its partitions back without a rebalance, but if it does not rejoin, its partitions are not consumed until the timeout expires.
       */
      session_timeout?: Duration;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * The index_gateway block configures the Loki index gateway server, responsible for serving index queries without the need to constantly interact with the object store.
   */
  index_gateway?: IndexGateway;
  /**
   * Deprecated: The bloom_build block configures the Loki bloom planner and builder servers, responsible for building bloom filters.
   */
  bloom_build?: BloomBuild;
  /**
   * Experimental: The bloom_compactor block configures the Loki bloom compactor server, responsible for compacting stream indexes into bloom filters and merging them as bloom blocks.
   */
  bloom_compactor?: BloomCompactor;
  /**
   * Experimental: The bloom_gateway block configures the Loki bloom gateway server, responsible for serving queries for filtering chunks based on filter expressions.
   */
  bloom_gateway?: BloomGateway;
  /**
   * The storage_config block configures one of many possible stores for both the index and chunks. Which configuration to be picked should be defined in schema_config block.
   */
  storage_config?: StorageConfig;
  /**
   * The chunk_store_config block configures how chunks will be cached and how long to wait before saving them to the backing store.
   */
  chunk_store_config?: ChunkStoreConfig;
  /**
   * Configures the chunk index schema and where it is stored.
   */
  schema_config?: SchemaConfig;
  /**
   * The compactor block configures the compactor component, which compacts index shards for performance.
   */
  compactor?: Compactor;
  compactor_grpc_client?: {
    /**
     * gRPC client max receive message size (bytes). Default: 104857600.
     */
    max_recv_msg_size?: number;
    /**
     * gRPC client max send message size (bytes). Default: 104857600.
     */
    max_send_msg_size?: number;
    /**
     * Use compression when sending messages. Supported values are: 'gzip', 'snappy' and '' (disable compression)
     */
    grpc_compression?: string;
    /**
     * Rate limit for gRPC client; 0 means disabled. Default: 0.
     */
    rate_limit?: number;
    /**
     * Rate limit burst for gRPC client. Default: 0.
     */
    rate_limit_burst?: number;
    /**
     * Enable backoff and retry when we hit rate limits.
     */
    backoff_on_ratelimits?: boolean;
    backoff_config?: {
      /**
       * Minimum delay when backing off.
       */
      min_period?: Duration;
      /**
       * Maximum delay when backing off.
       */
      max_period?: Duration;
      /**
       * Number of times to backoff and retry before failing. Default: 10.
       */
      max_retries?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * Initial stream window size. Values less than the default are not supported and are ignored. Setting this to a value other than the default disables the BDP estimator. Default: 63KiB1023B.
     */
    initial_stream_window_size?: ByteSize;
    /**
     * Initial connection window size. Values less than the default are not supported and are ignored. Setting this to a value other than the default disables the BDP estimator. Default: 63KiB1023B.
     */
    initial_connection_window_size?: ByteSize;
    /**
     * Enable TLS in the gRPC client. This flag needs to be enabled when any other TLS flag is set. If set to false, insecure connection to gRPC server will be used.
     */
    tls_enabled?: boolean;
    /**
     * Path to the client certificate, which will be used for authenticating with the server. Also requires the key path to be configured.
     */
    tls_cert_path?: string;
    /**
     * Path to the key for the client certificate. Also requires the client certificate to be configured.
     */
    tls_key_path?: string;
    /**
     * Path to the CA certificates to validate server certificate against. If not set, the host's root CA certificates are used.
     */
    tls_ca_path?: string;
    /**
     * Override the expected name on the server certificate.
     */
    tls_server_name?: string;
    /**
     * Skip validating server certificate.
     */
    tls_insecure_skip_verify?: boolean;
    /**
     * Override the default cipher suite list (separated by commas). Allowed values:
     *
     * Secure Ciphers:
     * - TLS_AES_128_GCM_SHA256
     * - TLS_AES_256_GCM_SHA384
     * - TLS_CHACHA20_POLY1305_SHA256
     * - TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA
     * - TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA
     * - TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA
     * - TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA
     * - TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256
     * - TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384
     * - TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256
     * - TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384
     * - TLS_ECDHE_RSA_WITH_CHACHA20_POLY1305_SHA256
     * - TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305_SHA256
     *
     * Insecure Ciphers:
     * - TLS_RSA_WITH_RC4_128_SHA
     * - TLS_RSA_WITH_3DES_EDE_CBC_SHA
     * - TLS_RSA_WITH_AES_128_CBC_SHA
     * - TLS_RSA_WITH_AES_256_CBC_SHA
     * - TLS_RSA_WITH_AES_128_CBC_SHA256
     * - TLS_RSA_WITH_AES_128_GCM_SHA256
     * - TLS_RSA_WITH_AES_256_GCM_SHA384
     * - TLS_ECDHE_ECDSA_WITH_RC4_128_SHA
     * - TLS_ECDHE_RSA_WITH_RC4_128_SHA
     * - TLS_ECDHE_RSA_WITH_3DES_EDE_CBC_SHA
     * - TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256
     * - TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256
     *
     */
    tls_cipher_suites?: string;
    /**
     * Override the default minimum TLS version. Allowed values: VersionTLS10, VersionTLS11, VersionTLS12, VersionTLS13
     */
    tls_min_version?: string;
    /**
     * The maximum amount of time to establish a connection. A value of 0 means default gRPC client connect timeout and backoff.
     */
    connect_timeout?: Duration;
    /**
     * Initial backoff delay after first connection failure. Only relevant if ConnectTimeout > 0.
     */
    connect_backoff_base_delay?: Duration;
    /**
     * Maximum backoff delay when establishing a connection. Only relevant if ConnectTimeout > 0.
     */
    connect_backoff_max_delay?: Duration;
    /**
     * After a duration of this time if the client doesn't see any activity it pings the server to see if the transport is still alive. This also determines the socket's TCP_USER_TIMEOUT together with keepalive-timeout.
     */
    keepalive_time?: Duration;
    /**
     * After having pinged for keepalive check, the client waits for a duration of this time and if no activity is seen even after that the connection is closed.
     */
    keepalive_timeout?: Duration;
    cluster_validation?: {
      /**
       * Primary cluster validation label.
       */
      label?: string;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * The limits_config block configures global and per-tenant limits in Loki. The values here can be overridden in the `overrides` section of the runtime_config file
   */
  limits_config?: LimitsConfig;
  /**
   * The frontend_worker configures the worker - running within the Loki querier - picking up and executing queries enqueued by the query-frontend.
   */
  frontend_worker?: FrontendWorker;
  /**
   * The table_manager block configures the table manager for retention.
   */
  table_manager?: TableManager;
  /**
   * Configuration for memberlist client. Only applies if the selected kvstore is memberlist.
   *
   * When a memberlist config with at least 1 join_members is defined, kvstore of type memberlist is automatically selected for all the components that require a ring unless otherwise specified in the component's configuration section.
   */
  memberlist?: Memberlist;
  kafka_config?: {
    /**
     * The Kafka topic name.
     */
    topic?: string;
    /**
     * The maximum time allowed to open a connection to a Kafka broker.
     */
    dial_timeout?: Duration;
    /**
     * How long to wait for an incoming write request to be successfully committed to the Kafka backend.
     */
    write_timeout?: Duration;
    reader_config?: {
      /**
       * The Kafka backend address.
       */
      address?: string;
      /**
       * The Kafka client ID.
       */
      client_id?: string;
      [k: string]: unknown | undefined;
    };
    writer_config?: {
      /**
       * The Kafka backend address.
       */
      address?: string;
      /**
       * The Kafka client ID.
       */
      client_id?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * The SASL username for authentication to Kafka. Both username and password must be set.
     */
    sasl_username?: string;
    /**
     * The SASL password for authentication to Kafka. Both username and password must be set.
     */
    sasl_password?: string;
    /**
     * The SASL mechanism for authentication to Kafka. Supported values: "PLAIN", "SCRAM-SHA-256", "SCRAM-SHA-512".
     */
    sasl_mechanism?: string;
    /**
     * The consumer group used by the consumer to track the last consumed offset. The consumer group must be different for each ingester zone.When empty, Loki uses the ingester instance ID.
     */
    consumer_group?: string;
    /**
     * How frequently a consumer should commit the consumed offset to Kafka. The last committed offset is used at startup to continue the consumption from where it was left.
     */
    consumer_group_offset_commit_interval?: Duration;
    /**
     * How long to retry a failed request to get the last produced offset.
     */
    last_produced_offset_retry_timeout?: Duration;
    /**
     * Enable auto-creation of Kafka topic if it doesn't exist.
     */
    auto_create_topic_enabled?: boolean;
    /**
     * When auto-creation of Kafka topic is enabled and this value is positive, Kafka's num.partitions configuration option is set on Kafka brokers with this value when Loki component that uses Kafka starts. This configuration option specifies the default number of partitions that the Kafka broker uses for auto-created topics. Note that this is a Kafka-cluster wide setting, and applies to any auto-created topic. If the setting of num.partitions fails, Loki proceeds anyways, but auto-created topics could have an incorrect number of partitions. Default: 1000.
     */
    auto_create_topic_default_partitions?: number;
    /**
     * The maximum size of a Kafka record data that should be generated by the producer. An incoming write request larger than this size is split into multiple Kafka records. We strongly recommend to not change this setting unless for testing purposes. Default: 15983616.
     */
    producer_max_record_size_bytes?: number;
    /**
     * The maximum size of (uncompressed) buffered and unacknowledged produced records sent to Kafka. The produce request fails once this limit is reached. This limit is per Kafka client. 0 to disable the limit. Default: 1073741824.
     */
    producer_max_buffered_bytes?: number;
    /**
     * The maximum number of Produce requests the producer can have in-flight per Kafka broker at any given time. The product of this value and -kafka.producer-linger should exceed the maximum Produce latency expected from the Kafka backend in steady state. If the backend takes longer than that to process a Produce request, the client will buffer data and stop issuing new Produce requests until some in-flight ones complete, which surfaces as added latency to callers. Default: 20.
     */
    producer_max_inflight_requests_per_broker?: number;
    /**
     * How long the producer waits, buffering records for the same partition, before sending a Produce request. The product of this value and -kafka.producer-max-inflight-requests-per-broker should exceed the maximum Produce latency expected from the Kafka backend in steady state. If the backend takes longer than that to process a Produce request, the client will buffer data and stop issuing new Produce requests until some in-flight ones complete, which surfaces as added latency to callers.
     */
    producer_linger?: Duration;
    /**
     * The guaranteed maximum lag before a consumer is considered to have caught up reading from a partition at startup, becomes ACTIVE in the hash ring and passes the readiness check. Set -kafka.max-consumer-lag-at-startup to 0 to disable waiting for maximum consumer lag being honored at startup.
     */
    max_consumer_lag_at_startup?: Duration;
    /**
     * The maximum number of workers to use for processing records from Kafka. Default: 1.
     */
    max_consumer_workers?: number;
    /**
     * Enable collection of the following kafka latency histograms: read-wait, read-timing, write-wait, write-timing
     */
    enable_kafka_histograms?: boolean;
    /**
     * Enable tracing.
     */
    tracing_enabled?: boolean;
    /**
     * The highest ApiVersions request version the Kafka client sends, from 1 to 4. The default of 4 keeps the client compatible with backends that close the connection on ApiVersions v5, such as WarpStream. 0 removes the cap, so the client sends v5. Default: 4.
     */
    api_versions_max_version?: number;
    /**
     * The largest size, in bytes, that one fetched Kafka batch may decompress to. A bigger batch stops the client from reading its partition. The default of 2147483647 (2 GiB minus 1 byte) is the highest value allowed. 0 uses the Kafka client default of 1073741824 (1 GiB). Default: 2147483647.
     */
    max_decompress_batch_bytes?: number;
    [k: string]: unknown | undefined;
  };
  dataobj?: {
    consumer?: {
      builderconfig?: {
        /**
         * The target maximum amount of uncompressed data to hold in data pages (for columnar sections). Uncompressed size is used for consistent I/O and planning. Default: 2MiB.
         */
        target_page_size?: ByteSize;
        /**
         * The maximum row count for pages to use for the data object builder. A value of 0 means no limit. Default: 0.
         */
        max_page_rows?: number;
        /**
         * The target maximum size of the encoded object and all of its encoded sections (after compression), to limit memory usage of a builder. Default: 1GiB.
         */
        target_object_size?: ByteSize;
        /**
         * The target maximum amount of uncompressed data to hold in sections, for sections that support being limited by size. Uncompressed size is used for consistent I/O and planning. Default: 128MiB.
         */
        target_section_size?: ByteSize;
        /**
         * The size of logs to buffer in memory before adding into columnar builders, used to reduce CPU load of sorting. Default: 16MiB.
         */
        buffer_size?: ByteSize;
        /**
         * The maximum number of dataobj section stripes to merge into a section at once. Must be greater than 1. Default: 2.
         */
        section_stripe_merge_limit?: number;
        [k: string]: unknown | undefined;
      };
      lifecycler?: {
        ring?: {
          kvstore?: {
            /**
             * Backend storage to use for the ring. Supported values are: consul, etcd, inmemory, memberlist, multi.
             */
            store?: string;
            /**
             * The prefix for the keys in the store. Should end with a /.
             */
            prefix?: string;
            /**
             * Configuration for a Consul client. Only applies if the selected kvstore is consul. dataobj-consumer
             */
            consul?: Consul;
            /**
             * Configuration for an ETCD v3 client. Only applies if the selected kvstore is etcd. dataobj-consumer
             */
            etcd?: Etcd;
            multi?: {
              /**
               * Primary backend storage used by multi-client.
               */
              primary?: string;
              /**
               * Secondary backend storage used by multi-client.
               */
              secondary?: string;
              /**
               * Mirror writes to the secondary store.
               */
              mirror_enabled?: boolean;
              /**
               * Timeout for storing a value to the secondary store.
               */
              mirror_timeout?: Duration;
              [k: string]: unknown | undefined;
            };
            [k: string]: unknown | undefined;
          };
          /**
           * The heartbeat timeout after which ingesters are skipped for reads/writes.
           */
          heartbeat_timeout?: Duration;
          /**
           * The number of ingesters to write to and read from. Default: 3.
           */
          replication_factor?: number;
          /**
           * True to enable the zone-awareness and replicate ingested samples across different availability zones.
           */
          zone_awareness_enabled?: boolean;
          /**
           * Comma-separated list of zones to exclude from the ring. Instances in excluded zones will be filtered out from the ring.
           */
          excluded_zones?: string;
          [k: string]: unknown | undefined;
        };
        /**
         * Number of tokens for each ingester. Default: 128.
         */
        num_tokens?: number;
        /**
         * Period at which to heartbeat to consul.
         */
        heartbeat_period?: Duration;
        /**
         * Heartbeat timeout after which instance is assumed to be unhealthy.
         */
        heartbeat_timeout?: Duration;
        /**
         * Observe tokens after generating to resolve collisions. Useful when using gossiping ring.
         */
        observe_period?: Duration;
        /**
         * Period to wait for a claim from another member; will join automatically after this.
         */
        join_after?: Duration;
        /**
         * Minimum duration to wait after the internal readiness checks have passed but before succeeding the readiness endpoint. This is used to slowdown deployment controllers (eg. Kubernetes) after an instance is ready and before they proceed with a rolling update, to give the rest of the cluster instances enough time to receive ring updates.
         */
        min_ready_duration?: Duration;
        /**
         * Name of network interface to read address from.
         */
        interface_names?: string[] | null;
        /**
         * Enable IPv6 support. Required to make use of IP addresses from IPv6 interfaces.
         */
        enable_inet6?: boolean;
        /**
         * Duration to sleep for before exiting, to ensure metrics are scraped.
         */
        final_sleep?: Duration;
        /**
         * File path where tokens are stored. If empty, tokens are not stored at shutdown and restored at startup.
         */
        tokens_file_path?: string;
        /**
         * The availability zone where this instance is running.
         */
        availability_zone?: string;
        /**
         * Unregister from the ring upon clean shutdown. It can be useful to disable for rolling restarts with consistent naming in conjunction with -distributor.extend-writes=false.
         */
        unregister_on_shutdown?: boolean;
        /**
         * When enabled the readiness probe succeeds only after all instances are ACTIVE and healthy in the ring, otherwise only the instance itself is checked. This option should be disabled if in your cluster multiple instances can be rolled out simultaneously, otherwise rolling updates may be slowed down.
         */
        readiness_check_ring_health?: boolean;
        /**
         * IP address to advertise in the ring.
         */
        address?: string;
        /**
         * port to advertise in consul (defaults to server.grpc-listen-port). Default: 0.
         */
        port?: number;
        /**
         * ID to register in the ring.
         */
        id?: string;
        [k: string]: unknown | undefined;
      };
      partition_ring?: {
        /**
         * The key-value store used to share the hash ring across multiple instances. This option needs be set on ingesters, distributors, queriers, and rulers when running in microservices mode.
         */
        kvstore?: {
          /**
           * Backend storage to use for the ring. Supported values are: consul, etcd, inmemory, memberlist, multi.
           */
          store?: string;
          /**
           * The prefix for the keys in the store. Should end with a /.
           */
          prefix?: string;
          /**
           * Configuration for a Consul client. Only applies if the selected kvstore is consul. dataobj-consumer.partition-ring
           */
          consul?: Consul;
          /**
           * Configuration for an ETCD v3 client. Only applies if the selected kvstore is etcd. dataobj-consumer.partition-ring
           */
          etcd?: Etcd;
          multi?: {
            /**
             * Primary backend storage used by multi-client.
             */
            primary?: string;
            /**
             * Secondary backend storage used by multi-client.
             */
            secondary?: string;
            /**
             * Mirror writes to the secondary store.
             */
            mirror_enabled?: boolean;
            /**
             * Timeout for storing a value to the secondary store.
             */
            mirror_timeout?: Duration;
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        };
        /**
         * Minimum number of owners to wait before a PENDING partition gets switched to ACTIVE. Default: 1.
         */
        min_partition_owners_count?: number;
        /**
         * How long the minimum number of owners are enforced before a PENDING partition gets switched to ACTIVE.
         */
        min_partition_owners_duration?: Duration;
        /**
         * How long to wait before an INACTIVE partition is eligible for deletion. The partition is deleted only if it has been in INACTIVE state for at least the configured duration and it has no owners registered. A value of 0 disables partitions deletion.
         */
        delete_inactive_partition_after?: Duration;
        /**
         * Experimental: The size of the cache used for shuffle sharding. If zero or negative, an unbounded cache is used. If positive, an LRU cache with the specified size is used. Default: 0.
         */
        shuffle_shard_cache_size?: number;
        [k: string]: unknown | undefined;
      };
      uploader?: {
        /**
         * The size of the SHA prefix to use for generating object storage keys for data objects. Default: 2.
         */
        shaprefixsize?: number;
        [k: string]: unknown | undefined;
      };
      /**
       * The maximum amount of time to wait in seconds before flushing an object that is no longer receiving new writes.
       */
      idle_flush_timeout?: Duration;
      /**
       * The maximum amount of time to accumulate data in a builder before flushing it. Defaults to 1 hour.
       */
      max_builder_age?: Duration;
      /**
       * The name of the Kafka topic.
       */
      topic?: string;
      [k: string]: unknown | undefined;
    };
    index?: {
      /**
       * The target maximum amount of uncompressed data to hold in data pages (for columnar sections). Uncompressed size is used for consistent I/O and planning. Default: 128KiB.
       */
      target_page_size?: ByteSize;
      /**
       * The maximum row count for pages to use for the data object builder. A value of 0 means no limit. Default: 0.
       */
      max_page_rows?: number;
      /**
       * The target maximum size of the encoded object and all of its encoded sections (after compression), to limit memory usage of a builder. Default: 64MiB.
       */
      target_object_size?: ByteSize;
      /**
       * The target maximum amount of uncompressed data to hold in sections, for sections that support being limited by size. Uncompressed size is used for consistent I/O and planning. Default: 16MiB.
       */
      target_section_size?: ByteSize;
      /**
       * The size of logs to buffer in memory before adding into columnar builders, used to reduce CPU load of sorting. Default: 2MiB.
       */
      buffer_size?: ByteSize;
      /**
       * The maximum number of dataobj section stripes to merge into a section at once. Must be greater than 1. Default: 2.
       */
      section_stripe_merge_limit?: number;
      /**
       * Experimental: The number of events to batch before building an index. Default: 32.
       */
      events_per_index?: number;
      /**
       * Experimental: How often to check for stale partitions to flush
       */
      flush_interval?: Duration;
      /**
       * Experimental: Maximum time to wait before flushing buffered events
       */
      max_idle_time?: Duration;
      [k: string]: unknown | undefined;
    };
    builder?: {
      logsobj_builder?: {
        /**
         * Experimental: The target maximum amount of uncompressed data to hold in data pages (for columnar sections). Uncompressed size is used for consistent I/O and planning. Default: 1MiB.
         */
        target_page_size?: ByteSize;
        /**
         * Experimental: The maximum row count for pages to use for the data object builder. A value of 0 means no limit. Default: 10000.
         */
        max_page_rows?: number;
        /**
         * Experimental: The target maximum size of the encoded object and all of its encoded sections (after compression), to limit memory usage of a builder. Default: 512MiB.
         */
        target_object_size?: ByteSize;
        /**
         * Experimental: The target maximum amount of uncompressed data to hold in sections, for sections that support being limited by size. Uncompressed size is used for consistent I/O and planning. Default: 512MiB.
         */
        target_section_size?: ByteSize;
        /**
         * Experimental: Expected compression ratio for log data, used to estimate compressed output size from uncompressed buffered records. Set to either 0 or 1 to disable. Default: 8.
         */
        estimated_compression_ratio?: number;
        [k: string]: unknown | undefined;
      };
      indexobj_builder?: {
        /**
         * Experimental: The target maximum amount of uncompressed data to hold in data pages (for columnar sections). Uncompressed size is used for consistent I/O and planning. Default: 128KiB.
         */
        target_page_size?: ByteSize;
        /**
         * Experimental: The maximum row count for pages to use for the data object builder. A value of 0 means no limit. Default: 10000.
         */
        max_page_rows?: number;
        /**
         * Experimental: The target maximum size of the encoded object and all of its encoded sections (after compression), to limit memory usage of a builder. Default: 512MiB.
         */
        target_object_size?: ByteSize;
        /**
         * Experimental: The target maximum amount of uncompressed data to hold in sections, for sections that support being limited by size. Uncompressed size is used for consistent I/O and planning. Default: 512MiB.
         */
        target_section_size?: ByteSize;
        /**
         * Experimental: Expected compression ratio for log data, used to estimate compressed output size from uncompressed buffered records. Set to either 0 or 1 to disable. Default: 1.
         */
        estimated_compression_ratio?: number;
        [k: string]: unknown | undefined;
      };
      /**
       * Experimental: The maximum amount of time to wait in seconds before flushing an object that is no longer receiving new writes.
       */
      idle_flush_timeout?: Duration;
      /**
       * Experimental: The maximum amount of time to accumulate data in a builder before flushing it. Defaults to 1 hour.
       */
      max_builder_age?: Duration;
      /**
       * Experimental: How long the builder holds the offset of dropped records before it commits it, while it buffers no record. 0 turns it off.
       */
      dropped_records_commit_interval?: Duration;
      /**
       * Experimental: The maximum number of ToCs (a tenant and a time window) that one flush builds, uploads and indexes at the same time. The in-time and the late data object of one ToC run one after the other, so a value above the number of ToCs in a flush gives no speed-up. Each extra ToC in progress adds the memory to sort, upload and index one object. If one ToC fails, the flush cancels the others. The builder commits the Kafka offset only after every ToC succeeds. Default: 1.
       */
      flush_concurrency?: number;
      /**
       * Experimental: The maximum number of goroutines that sort the logs of one tenant on flush. Default: 2.
       */
      sort_parallelism?: number;
      /**
       * Experimental: The name of the Kafka topic.
       */
      topic?: string;
      /**
       * Experimental: The Kafka partition to consume. A negative value derives it from the instance hostname instead. Default: -1.
       */
      partition_id?: number;
      /**
       * Experimental: How often the builder that consumes partition 0 reads the offsets of every partition to refresh the loki_dataobj_builder_required_replicas metric.
       */
      required_replicas_refresh_interval?: Duration;
      [k: string]: unknown | undefined;
    };
    uploader?: {
      /**
       * Experimental: The size of the SHA prefix to use for generating object storage keys for data objects. Default: 2.
       */
      sha_prefix_size?: number;
      [k: string]: unknown | undefined;
    };
    metastore?: {
      /**
       * Experimental: A prefix to use for storing indexes in object storage. Used for testing only.
       */
      index_storage_prefix?: string;
      /**
       * Experimental: The ratio of log partitions to metastore partitions. For example, a value of 10 means there is 1 metastore partition for every 10 log partitions. Default: 10.
       */
      partition_ratio?: number;
      toc_resolver?: {
        /**
         * Experimental: Keep the table of contents (ToC) that queries requested recently in memory. Refresh them in the background, so a query rarely reads them from object storage. It has no effect unless -dataobj.enabled is set. Only the querier module uses it.
         */
        enabled?: boolean;
        /**
         * Experimental: How often the resolver refreshes the ToCs in memory. A query reads a ToC that is older than twice this interval from object storage. A refresh reads through the data object metadata cache when one is configured (-dataobj.metadata-cache.*). The refresh accepts a cached ToC that is at most half this interval old. The interval must be at least one second, and twice the interval must not exceed a tenth of -dataobj.storage-lag.
         */
        refresh_interval?: Duration;
        /**
         * Experimental: A ToC is refreshed while a query requested it within this time. The resolver drops a ToC that no query requested for longer. It must not be shorter than the refresh interval.
         */
        active_window?: Duration;
        /**
         * Experimental: Size limit of the ToCs kept in memory. It must be positive. The resolver does not store a ToC that would take the size over the limit. When the size is over nine tenths of the limit, a refresh drops the least recently requested ToCs. It stops once the size is at most nine tenths of the limit. Default: 64MB.
         */
        max_memory_cache_bytes?: ByteSize;
        [k: string]: unknown | undefined;
      };
      sections_resolver_cache?: {
        /**
         * Experimental: Keep in memory what the metastore reads from the index objects of an index run, so a repeated lookup reads no index object. It has no effect unless -dataobj.enabled is set.
         */
        enabled?: boolean;
        /**
         * Experimental: Size limit of the memory that the sections resolver cache uses for its values. The cache estimates the size of each value and adds the overhead of the cache. When a new value does not fit, the cache drops the least recently used values. It does not keep a value whose size, with the overhead of the cache, exceeds the limit. It must be positive. Default: 1GB.
         */
        max_memory_bytes?: ByteSize;
        /**
         * Experimental: Maximum time of one load of a value from the index objects of an index run. When the time ends, the lookups that wait for the value get an error. The load runs until it ends or the time ends, even when no lookup waits for it any more. It must be positive.
         */
        resolve_timeout?: Duration;
        [k: string]: unknown | undefined;
      };
      /**
       * Experimental: Configures how the metastore resolves the logs sections of index runs via the dataobj-metastore-gateway.
       */
      remote_sections_resolver?: {
        /**
         * Experimental: Resolve the logs sections of the index runs that a data object query reads via the dataobj-metastore-gateway. The metastore finds the gateways in the ring that -dataobj.metastore-gateway.ring.* configures. It does not read an index run itself, so a query fails when the gateways cannot resolve a run. It has no effect unless -dataobj.enabled is set.
         */
        enabled?: boolean;
        /**
         * Experimental: Configures the gRPC connections from the metastore to the dataobj-metastore-gateways. dataobj-metastore.remote-sections-resolver.grpc
         */
        grpc_client_config?: GrpcClient;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * Experimental: Configures the dataobj-metastore-gateway.
     */
    metastore_gateway?: {
      /**
       * Defines the ring of the dataobj-metastore-gateway. The gateways register in it. This block supports inheriting configuration from the common ring section.
       */
      ring?: {
        /**
         * The key-value store of the ring. The gateways and the processes that read the ring must use the same store and prefix.
         */
        kvstore?: {
          /**
           * Experimental: Backend storage to use for the ring. Supported values are: consul, etcd, inmemory, memberlist, multi.
           */
          store?: string;
          /**
           * Experimental: The prefix for the keys in the store. Should end with a /.
           */
          prefix?: string;
          /**
           * Configuration for a Consul client. Only applies if the selected kvstore is consul. dataobj.metastore-gateway.ring
           */
          consul?: Consul;
          /**
           * Configuration for an ETCD v3 client. Only applies if the selected kvstore is etcd. dataobj.metastore-gateway.ring
           */
          etcd?: Etcd;
          multi?: {
            /**
             * Experimental: Primary backend storage used by multi-client.
             */
            primary?: string;
            /**
             * Experimental: Secondary backend storage used by multi-client.
             */
            secondary?: string;
            /**
             * Experimental: Mirror writes to the secondary store.
             */
            mirror_enabled?: boolean;
            /**
             * Experimental: Timeout for storing a value to the secondary store.
             */
            mirror_timeout?: Duration;
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        };
        /**
         * Experimental: How often a gateway sends a heartbeat to the ring. Must be greater than 0 and less than the heartbeat timeout.
         */
        heartbeat_period?: Duration;
        /**
         * Experimental: The heartbeat timeout after which a gateway is unhealthy in the ring. A running gateway removes from the ring each gateway whose last heartbeat is older than 10 times this timeout. Must be greater than 0. Use the same value on the gateways and on the processes that read the ring.
         */
        heartbeat_timeout?: Duration;
        /**
         * Experimental: True to choose the gateways that own the same index objects from different availability zones. Use the same value on the gateways and on the processes that read the ring.
         */
        zone_awareness_enabled?: boolean;
        /**
         * Experimental: Comma-separated list of the zones of the ring, from 1 to 8 zones. The list must be the same on all gateways and must include the zone of each gateway. The gateways derive their tokens from the position of their zone in the sorted list. Required on a gateway that has an instance availability zone.
         */
        spread_minimizing_zones?: string;
        /**
         * Experimental: Instance ID to register in the ring. The ID must end with a dash and a number from 0 to 1000, for example gateway-0. The tokens of the gateway depend on this number and on its zone, so each gateway in a zone needs its own number.
         */
        instance_id?: string;
        /**
         * Experimental: Name of network interface to read address from.
         */
        instance_interface_names?: string[] | null;
        /**
         * Experimental: Port to advertise in the ring (defaults to server.grpc-listen-port). Default: 0.
         */
        instance_port?: number;
        /**
         * Experimental: IP address to advertise in the ring.
         */
        instance_addr?: string;
        /**
         * Experimental: The availability zone where this gateway runs. Required when zone awareness is enabled or when the list of zones is set.
         */
        instance_availability_zone?: string;
        /**
         * Experimental: Enable using an IPv6 instance address.
         */
        instance_enable_ipv6?: boolean;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * Caches the metadata region of the log objects and index objects the querier reads, or the entire object if it is tiny. When the ToC resolver is enabled (-dataobj-metastore.toc-resolver.enabled), the cache also holds the tables of contents (ToCs) that the resolver refreshes. The cache is enabled when a backend is configured. Entries are keyed by object path, so the cache cannot differentiate entries between different buckets and clusters. Multiple installations must not share the same cache backend.
     */
    metadata_cache?: CacheConfig & {
      /**
       * Experimental: The time limit of a lookup in the cache. When a lookup takes longer, the querier reads the object from object storage. The timeout of the cache backend, for example memcached.timeout, applies as well.
       */
      lookup_timeout?: Duration;
      /**
       * Experimental: The time limit of the read from object storage after a cache miss, including the write of the result to the cache. Concurrent queries for one object share the read.
       */
      load_timeout?: Duration;
      [k: string]: unknown | undefined;
    };
    metadata_prefetcher?: {
      /**
       * Experimental: Serve the metadata of log objects from separate cache items, so a query reads only the metadata it needs.
       */
      enabled?: boolean;
      /**
       * Experimental: The codec of the cache items. Supported values are: "zstd", "none". With "none", the cache items stay uncompressed.
       */
      compression?: string;
      /**
       * Experimental: A cache item stays uncompressed when compression shrinks it by less than this ratio. Default: 1.5.
       */
      min_compression_ratio?: number;
      /**
       * Experimental: Size in bytes of the first object storage read of an object whose metadata is not cached. The header and the file metadata of the object must fit in it, or the prefetcher skips the object. The minimum is 16 KiB. Default: 262144.
       */
      head_bytes?: number;
      /**
       * Experimental: The largest metadata region, in bytes, that the prefetcher handles. The metadata region of an object is the part of the object from its start to the end of the metadata of all sections. The prefetcher skips an object with a larger region, and a query reads the metadata of that object directly. When the metadata cache has a maximum item size (-dataobj.metadata-cache.memcached.max-item-size, where 0 means no maximum), this value plus 64 KiB must not exceed it. Default: 4194304.
       */
      max_region_bytes?: number;
      /**
       * Experimental: The largest memory, in bytes, that the metadata prefetcher uses to remember the size of the metadata region of each data object that has been opened. Default: 50MB.
       */
      max_region_size_cache_bytes?: ByteSize;
      /**
       * Experimental: The time limit of the load that follows a cache miss.
       */
      load_timeout?: Duration;
      [k: string]: unknown | undefined;
    };
    /**
     * Experimental: maximum total size of the idle buffers that one buffer pool keeps for reuse when it reads data objects. A query has one pool for each combination of a log streams selector and a tenant that it reads from data objects, and a compaction task has one pool. Set to 0 to disable memory pooling. A value above 0 must be at least 65536 bytes. Default: 64MB.
     */
    rangeio_buffer_pool_max_idle_bytes?: ByteSize;
    compaction?: {
      /**
       * Experimental: Enable dataobj compaction modules (planner and worker targets when selected via -target).
       */
      enabled?: boolean;
      /**
       * Experimental: Per-tenant cap on concurrent compaction tasks of every kind. 0 means unlimited. Default: 16.
       */
      max_running_compaction_tasks?: number;
      /**
       * Experimental: Number of times the coordinator runs a failed compaction task again. 0 disables retries. Default: 3.
       */
      task_max_retries?: number;
      /**
       * Experimental: Shortest wait before the first retry of a failed compaction task. The wait grows exponentially with each retry, with jitter, up to task-retry-max-backoff.
       */
      task_retry_min_backoff?: Duration;
      /**
       * Experimental: Longest wait before a retry of a failed compaction task.
       */
      task_retry_max_backoff?: Duration;
      /**
       * Experimental: How often the coordinator lists the tenants with a ToC and starts or stops the worker of each tenant.
       */
      polling_interval?: Duration;
      /**
       * Experimental: How far before the current 12h metastore window to compact. The coordinator compacts the current window and every older window that the lookback reaches into, so the lookback rounds up to whole windows. Must be at least 12h, which compacts the current and immediately prior window.
       */
      lookback?: Duration;
      /**
       * Experimental: Log and index pairs per planned merge (K), before max-log-task-size and max-index-task-size split it into tasks. The planner merges only groups of K pairs from one size level, so a larger K leaves more overlapping runs per window. Must be at least 2. Default: 8.
       */
      max_runs_per_task?: number;
      /**
       * Experimental: Maximum uncompressed postings size of one IndexMerge task. The planner splits a larger merge into tasks by posting key. The tasks run in parallel and together write one index run. The planner estimates sizes from a sample of the posting keys and cuts only at sampled keys, so a task can exceed the maximum. The estimate shares the size of each postings section evenly over its rows, so a task over large bloom filters can exceed the maximum by more. Each task also merges the stats rows of some of the source indexes, which the maximum does not count. A worker that does not support the split fails its tasks, so upgrade every worker before you set it. 0 disables the split. Default: 0B.
       */
      max_index_task_size?: ByteSize;
      /**
       * Experimental: Maximum uncompressed input size of one LogMerge task. The planner splits a larger merge into tasks by stream sort prefix and never splits one sort prefix. A task exceeds the maximum in two cases: a sort prefix above it gets a task of its own, and the last task of a merge can take in a leftover of up to 10% of it. 0 disables the split. Default: 0B.
       */
      max_log_task_size?: ByteSize;
      /**
       * Experimental: Maximum uncompressed input of one stream sort prefix in a planned merge. A merge writes all records of one sort prefix into one object, so this limits the size of the objects and the memory of a task. The planner skips a merge with a larger sort prefix and keeps its runs unmerged. 0 disables the check. Default: 100GiB.
       */
      max_log_key_size?: ByteSize;
      /**
       * Experimental: Coordinator-side timeout around the inline ToC ReplaceIndexPointers call. Not a task TTL.
       */
      toc_consolidate_timeout?: Duration;
      /**
       * Experimental: Skip the post-compaction ToC ReplaceIndexPointers swap. Planning, task execution, and per-output audit logging still run, but the ToC is never mutated.
       */
      dry_run?: boolean;
      /**
       * Experimental: How often the planner scans the windows of a tenant and plans new merges. Merges planned by earlier scans keep running between scans.
       */
      rescan_interval?: Duration;
      scheduler?: {
        /**
         * Experimental: host:port the embedded compaction scheduler advertises to compaction workers. Empty string keeps the scheduler in-process-only.
         */
        advertise_addr?: string;
        /**
         * Experimental: HTTP path the embedded compaction scheduler listens on for worker frame traffic.
         */
        endpoint?: string;
        [k: string]: unknown | undefined;
      };
      deletion_sweep?: {
        /**
         * Experimental: Check each tenant once an hour. Scan the tenant directories of a tenant at most once every 23 hours for objects that no table of contents (ToC) file can reach, and store them in the deletion file list of the tenant. The sweep ignores objects outside the tenant directories. Only tenants with the dataobj_deletion_sweep_enabled limit (-dataobj-compaction.deletion-sweep.enable) set to true are swept. Requires dataobj compaction to be enabled.
         */
        enabled?: boolean;
        /**
         * Experimental: Maximum number of deletion sweeps that run at the same time, across all tenants. Each sweep lists the tenant directories and reads the table of contents (ToC) files and index objects of the tenant. Default: 4.
         */
        max_concurrent_sweeps?: number;
        /**
         * Experimental: Log a summary and examples of the deletion candidates, instead of deleting them. If false, delete the candidates. A candidate is an object that no table of contents (ToC) file could reach in two sweeps, at least 23 hours apart.
         */
        dry_run?: boolean;
        [k: string]: unknown | undefined;
      };
      retention?: {
        /**
         * Experimental: Run a retention task for each tenant once an hour, five minutes before the deletion sweep of the tenant. The task deletes the table of contents (ToC) files of the windows that end at or before now minus the retention_period limit of the tenant and 24h. It ignores -compactor.retention-enabled and the retention_stream limit. Only tenants with the dataobj_retention_enabled limit (-dataobj-compaction.retention.enable) and the dataobj_compaction_enabled limit set to true get the task. The task skips a tenant whose retention_period is below 24h. The deletion sweep, if enabled, later deletes the objects that no ToC reaches. Requires dataobj compaction to be enabled.
         */
        enabled?: boolean;
        /**
         * Experimental: Maximum number of retention tasks that run at the same time, across all tenants. Each task lists the table of contents (ToC) windows and deletes the expired ToC files of the tenant. Must be at least 1 when the retention task is enabled. Default: 4.
         */
        max_concurrent_tasks?: number;
        /**
         * Experimental: Log a summary of the expired table of contents (ToC) files, instead of deleting them. If false, delete them.
         */
        dry_run?: boolean;
        [k: string]: unknown | undefined;
      };
      worker?: {
        /**
         * Experimental: Number of task-execution threads. 0 uses GOMAXPROCS. Default: 0.
         */
        worker_threads?: number;
        /**
         * Experimental: DNS-SRV address used to discover compaction schedulers. Required when -target=dataobj-compaction-worker.
         */
        scheduler_lookup_address?: string;
        /**
         * Experimental: Interval at which to re-run the DNS-SRV lookup.
         */
        scheduler_lookup_interval?: Duration;
        /**
         * Experimental: host:port the embedded compaction worker advertises to schedulers. Required when -target=dataobj-compaction-worker.
         */
        advertise_addr?: string;
        /**
         * Experimental: HTTP path the embedded compaction worker registers its frame handler on.
         */
        endpoint?: string;
        [k: string]: unknown | undefined;
      };
      indexobj_builder?: {
        /**
         * Experimental: The target maximum amount of uncompressed data to hold in data pages (for columnar sections). Uncompressed size is used for consistent I/O and planning. Default: 128KiB.
         */
        target_page_size?: ByteSize;
        /**
         * Experimental: The maximum row count for pages to use for the data object builder. A value of 0 means no limit. Default: 10000.
         */
        max_page_rows?: number;
        /**
         * Experimental: The target maximum size of the encoded object and all of its encoded sections (after compression), to limit memory usage of a builder. Default: 512MiB.
         */
        target_object_size?: ByteSize;
        /**
         * Experimental: The target maximum amount of uncompressed data to hold in sections, for sections that support being limited by size. Uncompressed size is used for consistent I/O and planning. Default: 512MiB.
         */
        target_section_size?: ByteSize;
        /**
         * Experimental: Expected compression ratio for log data, used to estimate compressed output size from uncompressed buffered records. Set to either 0 or 1 to disable. Default: 8.
         */
        estimated_compression_ratio?: number;
        [k: string]: unknown | undefined;
      };
      logsobj_builder?: {
        /**
         * Experimental: The target maximum amount of uncompressed data to hold in data pages (for columnar sections). Uncompressed size is used for consistent I/O and planning. Default: 1MiB.
         */
        target_page_size?: ByteSize;
        /**
         * Experimental: The maximum row count for pages to use for the data object builder. A value of 0 means no limit. Default: 10000.
         */
        max_page_rows?: number;
        /**
         * Experimental: The target maximum size of the encoded object and all of its encoded sections (after compression), to limit memory usage of a builder. Default: 512MiB.
         */
        target_object_size?: ByteSize;
        /**
         * Experimental: The target maximum amount of uncompressed data to hold in sections, for sections that support being limited by size. Uncompressed size is used for consistent I/O and planning. Default: 512MiB.
         */
        target_section_size?: ByteSize;
        /**
         * Experimental: Expected compression ratio for log data, used to estimate compressed output size from uncompressed buffered records. Set to either 0 or 1 to disable. Default: 8.
         */
        estimated_compression_ratio?: number;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * Experimental: The prefix to use for the storage bucket.
     */
    storage_bucket_prefix?: string;
    /**
     * Experimental: Enable data objects.
     */
    enabled?: boolean;
    /**
     * Experimental: Delay after which data objects hold all the data.
     */
    storage_lag?: Duration;
    [k: string]: unknown | undefined;
  };
  /**
   * The logline block configures experimental logline indexing and query filtering.
   */
  logline?: Logline;
  ingest_limits?: {
    /**
     * Enable the ingest limits service.
     */
    enabled?: boolean;
    /**
     * The duration for which which streams are considered active. Streams that have not been updated within this window are considered inactive and not counted towards limits.
     */
    active_window?: Duration;
    /**
     * The time window for rate calculation. This should match the window used in Prometheus rate() queries for consistency.
     */
    rate_window?: Duration;
    /**
     * The size of the buckets used to calculate stream rates. Smaller buckets provide more precise rates but require more memory.
     */
    bucket_size?: Duration;
    /**
     * The interval at which old streams are evicted.
     */
    eviction_interval?: Duration;
    /**
     * How often to evict the streams of ingestion policies with a limits_service_streams_expiry that have been idle for longer than that expiry.
     */
    policies_custom_eviction_interval?: Duration;
    /**
     * The number of partitions for the Kafka topic used to read and write stream metadata. It is fixed, not a maximum. Default: 64.
     */
    num_partitions?: number;
    lifecycler?: {
      ring?: {
        kvstore?: {
          /**
           * Backend storage to use for the ring. Supported values are: consul, etcd, inmemory, memberlist, multi.
           */
          store?: string;
          /**
           * The prefix for the keys in the store. Should end with a /.
           */
          prefix?: string;
          /**
           * Configuration for a Consul client. Only applies if the selected kvstore is consul.
           */
          consul?: Consul;
          /**
           * Configuration for an ETCD v3 client. Only applies if the selected kvstore is etcd.
           */
          etcd?: Etcd;
          multi?: {
            /**
             * Primary backend storage used by multi-client.
             */
            primary?: string;
            /**
             * Secondary backend storage used by multi-client.
             */
            secondary?: string;
            /**
             * Mirror writes to the secondary store.
             */
            mirror_enabled?: boolean;
            /**
             * Timeout for storing a value to the secondary store.
             */
            mirror_timeout?: Duration;
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        };
        /**
         * The heartbeat timeout after which ingesters are skipped for reads/writes.
         */
        heartbeat_timeout?: Duration;
        /**
         * The number of ingesters to write to and read from. Default: 3.
         */
        replication_factor?: number;
        /**
         * True to enable the zone-awareness and replicate ingested samples across different availability zones.
         */
        zone_awareness_enabled?: boolean;
        /**
         * Comma-separated list of zones to exclude from the ring. Instances in excluded zones will be filtered out from the ring.
         */
        excluded_zones?: string;
        [k: string]: unknown | undefined;
      };
      /**
       * Number of tokens for each ingester. Default: 128.
       */
      num_tokens?: number;
      /**
       * Period at which to heartbeat to consul.
       */
      heartbeat_period?: Duration;
      /**
       * Heartbeat timeout after which instance is assumed to be unhealthy.
       */
      heartbeat_timeout?: Duration;
      /**
       * Observe tokens after generating to resolve collisions. Useful when using gossiping ring.
       */
      observe_period?: Duration;
      /**
       * Period to wait for a claim from another member; will join automatically after this.
       */
      join_after?: Duration;
      /**
       * Minimum duration to wait after the internal readiness checks have passed but before succeeding the readiness endpoint. This is used to slowdown deployment controllers (eg. Kubernetes) after an instance is ready and before they proceed with a rolling update, to give the rest of the cluster instances enough time to receive ring updates.
       */
      min_ready_duration?: Duration;
      /**
       * Name of network interface to read address from.
       */
      interface_names?: string[] | null;
      /**
       * Enable IPv6 support. Required to make use of IP addresses from IPv6 interfaces.
       */
      enable_inet6?: boolean;
      /**
       * Duration to sleep for before exiting, to ensure metrics are scraped.
       */
      final_sleep?: Duration;
      /**
       * File path where tokens are stored. If empty, tokens are not stored at shutdown and restored at startup.
       */
      tokens_file_path?: string;
      /**
       * The availability zone where this instance is running.
       */
      availability_zone?: string;
      /**
       * Unregister from the ring upon clean shutdown. It can be useful to disable for rolling restarts with consistent naming in conjunction with -distributor.extend-writes=false.
       */
      unregister_on_shutdown?: boolean;
      /**
       * When enabled the readiness probe succeeds only after all instances are ACTIVE and healthy in the ring, otherwise only the instance itself is checked. This option should be disabled if in your cluster multiple instances can be rolled out simultaneously, otherwise rolling updates may be slowed down.
       */
      readiness_check_ring_health?: boolean;
      /**
       * IP address to advertise in the ring.
       */
      address?: string;
      /**
       * port to advertise in consul (defaults to server.grpc-listen-port). Default: 0.
       */
      port?: number;
      /**
       * ID to register in the ring.
       */
      id?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * The consumer group for the Kafka topic used to read stream metadata records.
     */
    consumer_group?: string;
    /**
     * The topic for the Kafka topic used to read and write stream metadata records.
     */
    topic?: string;
    [k: string]: unknown | undefined;
  };
  ingest_limits_frontend?: {
    client_config?: {
      /**
       * Configures client gRPC connections to limits service. ingest-limits-frontend.limits-client
       */
      grpc_client_config?: GrpcClient;
      /**
       * Configures client gRPC connections pool to limits service.
       */
      pool_config?: {
        /**
         * How frequently to clean up clients for ingest-limits that have gone away.
         */
        client_cleanup_period?: Duration;
        /**
         * Run a health check on each ingest-limits client during periodic cleanup.
         */
        health_check_ingest_limits?: boolean;
        /**
         * Timeout for the health check.
         */
        remote_timeout?: Duration;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    lifecycler?: {
      ring?: {
        kvstore?: {
          /**
           * Backend storage to use for the ring. Supported values are: consul, etcd, inmemory, memberlist, multi.
           */
          store?: string;
          /**
           * The prefix for the keys in the store. Should end with a /.
           */
          prefix?: string;
          /**
           * Configuration for a Consul client. Only applies if the selected kvstore is consul. ingest-limits-frontend
           */
          consul?: Consul;
          /**
           * Configuration for an ETCD v3 client. Only applies if the selected kvstore is etcd. ingest-limits-frontend
           */
          etcd?: Etcd;
          multi?: {
            /**
             * Primary backend storage used by multi-client.
             */
            primary?: string;
            /**
             * Secondary backend storage used by multi-client.
             */
            secondary?: string;
            /**
             * Mirror writes to the secondary store.
             */
            mirror_enabled?: boolean;
            /**
             * Timeout for storing a value to the secondary store.
             */
            mirror_timeout?: Duration;
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        };
        /**
         * The heartbeat timeout after which ingesters are skipped for reads/writes.
         */
        heartbeat_timeout?: Duration;
        /**
         * The number of ingesters to write to and read from. Default: 3.
         */
        replication_factor?: number;
        /**
         * True to enable the zone-awareness and replicate ingested samples across different availability zones.
         */
        zone_awareness_enabled?: boolean;
        /**
         * Comma-separated list of zones to exclude from the ring. Instances in excluded zones will be filtered out from the ring.
         */
        excluded_zones?: string;
        [k: string]: unknown | undefined;
      };
      /**
       * Number of tokens for each ingester. Default: 128.
       */
      num_tokens?: number;
      /**
       * Period at which to heartbeat to consul.
       */
      heartbeat_period?: Duration;
      /**
       * Heartbeat timeout after which instance is assumed to be unhealthy.
       */
      heartbeat_timeout?: Duration;
      /**
       * Observe tokens after generating to resolve collisions. Useful when using gossiping ring.
       */
      observe_period?: Duration;
      /**
       * Period to wait for a claim from another member; will join automatically after this.
       */
      join_after?: Duration;
      /**
       * Minimum duration to wait after the internal readiness checks have passed but before succeeding the readiness endpoint. This is used to slowdown deployment controllers (eg. Kubernetes) after an instance is ready and before they proceed with a rolling update, to give the rest of the cluster instances enough time to receive ring updates.
       */
      min_ready_duration?: Duration;
      /**
       * Name of network interface to read address from.
       */
      interface_names?: string[] | null;
      /**
       * Enable IPv6 support. Required to make use of IP addresses from IPv6 interfaces.
       */
      enable_inet6?: boolean;
      /**
       * Duration to sleep for before exiting, to ensure metrics are scraped.
       */
      final_sleep?: Duration;
      /**
       * File path where tokens are stored. If empty, tokens are not stored at shutdown and restored at startup.
       */
      tokens_file_path?: string;
      /**
       * The availability zone where this instance is running.
       */
      availability_zone?: string;
      /**
       * Unregister from the ring upon clean shutdown. It can be useful to disable for rolling restarts with consistent naming in conjunction with -distributor.extend-writes=false.
       */
      unregister_on_shutdown?: boolean;
      /**
       * When enabled the readiness probe succeeds only after all instances are ACTIVE and healthy in the ring, otherwise only the instance itself is checked. This option should be disabled if in your cluster multiple instances can be rolled out simultaneously, otherwise rolling updates may be slowed down.
       */
      readiness_check_ring_health?: boolean;
      /**
       * IP address to advertise in the ring.
       */
      address?: string;
      /**
       * port to advertise in consul (defaults to server.grpc-listen-port). Default: 0.
       */
      port?: number;
      /**
       * ID to register in the ring.
       */
      id?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * The number of partitions to use for the ring. Default: 64.
     */
    num_partitions?: number;
    /**
     * Enable the assigned partitions cache.
     */
    assigned_partitions_cache_enabled?: boolean;
    /**
     * The TTL for the assigned partitions cache.
     */
    assigned_partitions_cache_ttl?: Duration;
    /**
     * [Experimental]: Enable the accepted streams cache.
     */
    accepted_streams_cache_enabled?: boolean;
    /**
     * The TTL for the accepted streams cache.
     */
    accepted_streams_cache_ttl?: Duration;
    /**
     * The jitter to add to the accepted streams cache.
     */
    accepted_streams_cache_ttl_jitter?: Duration;
    [k: string]: unknown | undefined;
  };
  ingest_limits_frontend_client?: {
    /**
     * Configures client gRPC connections to limits service. ingest-limits-frontend-client
     */
    grpc_client_config?: GrpcClient;
    /**
     * Configures client gRPC connections pool to limits service.
     */
    pool_config?: {
      /**
       * How frequently to clean up clients for ingest-limits-frontend that have gone away.
       */
      client_cleanup_period?: Duration;
      /**
       * Run a health check on each ingest-limits-frontend client during periodic cleanup.
       */
      health_check_ingest_limits?: boolean;
      /**
       * Timeout for the health check.
       */
      remote_timeout?: Duration;
      [k: string]: unknown | undefined;
    };
    /**
     * [Experimental]: Enable shuffle sharding.
     */
    shuffle_shard_enabled?: boolean;
    /**
     * [Experimental]: The number of shards per tenant. Default: 1.
     */
    shuffle_shard_size?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration for 'runtime config' module, responsible for reloading runtime configuration file.
   */
  runtime_config?: RuntimeConfig;
  /**
   * These are values which allow you to control aspects of Loki's operation, most commonly used for controlling types of higher verbosity logging, the values here can be overridden in the `configs` section of the `runtime_config` file.
   */
  operational_config?: OperationalConfig;
  /**
   * Configuration for tracing.
   */
  tracing?: Tracing;
  /**
   * Configuration for analytics.
   */
  analytics?: Analytics;
  /**
   * Configuration for profiling options.
   */
  profiling?: Profiling;
  /**
   * List of limit fields to publish from the tenant limits endpoint. If empty, all fields are returned. Use YAML field names (e.g., 'retention_period', 'max_query_series').
   */
  tenant_limits_allow_publish?: string[] | null;
  /**
   * List of /config fields to expose via /loki/api/v1/exposed-config, addressed by dot-separated path (e.g. 'distributor.otlp_config.default_resource_attributes_as_index_labels'). Empty by default, meaning nothing is exposed.
   */
  exposed_fields?: string[] | null;
  /**
   * Common configuration to be shared between multiple modules. If a more specific configuration is given in other sections, the related configuration within this section will be ignored.
   */
  common?: Common;
  /**
   * How long to wait between SIGTERM and shutdown. After receiving SIGTERM, Loki will report 503 Service Unavailable status via /ready endpoint.
   */
  shutdown_delay?: Duration;
  /**
   * Namespace of the metrics that in previous releases had cortex as namespace. This setting is deprecated and will be removed in the next minor release.
   */
  metrics_namespace?: string;
} | null;
/**
 * A duration, such as '30s', '5m' or '24h'. Only 0 can be written without a unit.
 */
export type Duration = string | number;
/**
 * A size in bytes, as a number or with a unit, such as '256KB' or '4MB'.
 */
export type ByteSize = string | number;

export interface Server {
  /**
   * HTTP server listen network, default tcp
   */
  http_listen_network?: string;
  /**
   * HTTP server listen address.
   */
  http_listen_address?: string;
  /**
   * HTTP server listen port. Default: 3100.
   */
  http_listen_port?: number;
  /**
   * Maximum number of simultaneous http connections, <=0 to disable. Default: 0.
   */
  http_listen_conn_limit?: number;
  /**
   * gRPC server listen network
   */
  grpc_listen_network?: string;
  /**
   * gRPC server listen address.
   */
  grpc_listen_address?: string;
  /**
   * gRPC server listen port. Default: 9095.
   */
  grpc_listen_port?: number;
  /**
   * Maximum number of simultaneous grpc connections, <=0 to disable. Default: 0.
   */
  grpc_listen_conn_limit?: number;
  /**
   * If true, the max streams by connection gauge will be collected.
   */
  grpc_collect_max_streams_by_conn?: boolean;
  /**
   * Enables PROXY protocol.
   */
  proxy_protocol_enabled?: boolean;
  /**
   * Comma-separated list of cipher suites to use. If blank, the default Go cipher suites is used.
   */
  tls_cipher_suites?: string;
  /**
   * Minimum TLS version to use. Allowed values: VersionTLS10, VersionTLS11, VersionTLS12, VersionTLS13. If blank, the Go TLS minimum version is used.
   */
  tls_min_version?: string;
  /**
   * Comma-separated list of TLS curve/group preferences for key exchange. Allowed values: CurveP256, CurveP384, CurveP521, X25519, X25519MLKEM768, SecP256r1MLKEM768, SecP384r1MLKEM1024. If blank, the default Go curve preferences are used.
   */
  tls_curve_preferences?: string;
  http_tls_config?: {
    /**
     * Server TLS certificate. This configuration parameter is YAML only.
     */
    cert?: string;
    /**
     * Server TLS key. This configuration parameter is YAML only.
     */
    key?: string;
    /**
     * Root certificate authority used to verify client certificates. This configuration parameter is YAML only.
     */
    client_ca?: string;
    /**
     * HTTP server cert path.
     */
    cert_file?: string;
    /**
     * HTTP server key path.
     */
    key_file?: string;
    /**
     * HTTP TLS Client Auth type.
     */
    client_auth_type?: string;
    /**
     * HTTP TLS Client CA path.
     */
    client_ca_file?: string;
    [k: string]: unknown | undefined;
  };
  grpc_tls_config?: {
    /**
     * Server TLS certificate. This configuration parameter is YAML only.
     */
    cert?: string;
    /**
     * Server TLS key. This configuration parameter is YAML only.
     */
    key?: string;
    /**
     * Root certificate authority used to verify client certificates. This configuration parameter is YAML only.
     */
    client_ca?: string;
    /**
     * GRPC TLS server cert path.
     */
    cert_file?: string;
    /**
     * GRPC TLS server key path.
     */
    key_file?: string;
    /**
     * GRPC TLS Client Auth type.
     */
    client_auth_type?: string;
    /**
     * GRPC TLS Client CA path.
     */
    client_ca_file?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Register the instrumentation handlers (/metrics etc).
   */
  register_instrumentation?: boolean;
  /**
   * Cache successful /metrics responses for this duration. Zero disables caching. Cached metrics may lag behind live values by up to this duration; consider scrape intervals and alerts. Only applies when -server.register-instrumentation is true.
   */
  metrics_cache_duration?: Duration;
  /**
   * If set to true, gRPC statuses will be reported in instrumentation labels with their string representations. Otherwise, they will be reported as "error".
   */
  report_grpc_codes_in_instrumentation_label_enabled?: boolean;
  /**
   * Timeout for graceful shutdowns
   */
  graceful_shutdown_timeout?: Duration;
  /**
   * Read timeout for entire HTTP request, including headers and body.
   */
  http_server_read_timeout?: Duration;
  /**
   * Read timeout for HTTP request headers. If set to 0, value of -server.http-read-timeout is used.
   */
  http_server_read_header_timeout?: Duration;
  /**
   * Write timeout for HTTP server
   */
  http_server_write_timeout?: Duration;
  /**
   * Idle timeout for HTTP server
   */
  http_server_idle_timeout?: Duration;
  /**
   * Log closed connections that did not receive any response, most likely because client didn't send any request within timeout.
   */
  http_log_closed_connections_without_response_enabled?: boolean;
  /**
   * Limit on the size of a gRPC message this server can receive (bytes). Default: 4194304.
   */
  grpc_server_max_recv_msg_size?: number;
  /**
   * Limit on the size of a gRPC message this server can send (bytes). Default: 4194304.
   */
  grpc_server_max_send_msg_size?: number;
  /**
   * Limit on the number of concurrent streams for gRPC calls per client connection (0 = unlimited). Default: 100.
   */
  grpc_server_max_concurrent_streams?: number;
  /**
   * The duration after which an idle connection should be closed. Default: infinity
   */
  grpc_server_max_connection_idle?: Duration;
  /**
   * The duration for the maximum amount of time a connection may exist before it will be closed. Default: infinity
   */
  grpc_server_max_connection_age?: Duration;
  /**
   * An additive period after max-connection-age after which the connection will be forcibly closed. Default: infinity
   */
  grpc_server_max_connection_age_grace?: Duration;
  /**
   * Duration after which a keepalive probe is sent in case of no activity over the connection., Default: 2h
   */
  grpc_server_keepalive_time?: Duration;
  /**
   * After having pinged for keepalive check, the duration after which an idle connection should be closed, Default: 20s
   */
  grpc_server_keepalive_timeout?: Duration;
  /**
   * Minimum amount of time a client should wait before sending a keepalive ping. If client sends keepalive ping more often, server will send GOAWAY and close the connection.
   */
  grpc_server_min_time_between_pings?: Duration;
  /**
   * If true, server allows keepalive pings even when there are no active streams(RPCs). If false, and client sends ping when there are no active streams, server will send GOAWAY and close the connection.
   */
  grpc_server_ping_without_stream_allowed?: boolean;
  /**
   * If non-zero, configures the amount of GRPC server workers used to serve the requests. Default: 0.
   */
  grpc_server_num_workers?: number;
  /**
   * If true, the request_message_bytes, response_message_bytes, and inflight_requests metrics will be tracked. Enabling this option prevents the use of memory pools for parsing gRPC request bodies and may lead to more memory allocations.
   */
  grpc_server_stats_tracking_enabled?: boolean;
  /**
   * Deprecated option, has no effect and will be removed in a future version.
   */
  grpc_server_recv_buffer_pools_enabled?: boolean;
  /**
   * Size of the read buffer for each gRPC connection (bytes). A smaller buffer may reduce memory usage but may lead to more system calls. Default: 32768.
   */
  grpc_server_read_buffer_size?: number;
  /**
   * Size of the write buffer for each gRPC connection (bytes). A smaller buffer may reduce memory usage but may lead to more system calls. Default: 32768.
   */
  grpc_server_write_buffer_size?: number;
  /**
   * Output log messages in the given format. Valid formats: [logfmt, json]
   */
  log_format?: string;
  /**
   * Only log messages with the given severity or above. Valid levels: [debug, info, warn, error]
   */
  log_level?: string;
  /**
   * Optionally log the source IPs.
   */
  log_source_ips_enabled?: boolean;
  /**
   * Log all source IPs instead of only the originating one. Only used if server.log-source-ips-enabled is true
   */
  log_source_ips_full?: boolean;
  /**
   * Header field storing the source IPs. Only used if server.log-source-ips-enabled is true. If not set the default Forwarded, X-Real-IP and X-Forwarded-For headers are used
   */
  log_source_ips_header?: string;
  /**
   * Regex for matching the source IPs. Only used if server.log-source-ips-enabled is true. If not set the default Forwarded, X-Real-IP and X-Forwarded-For headers are used
   */
  log_source_ips_regex?: string;
  /**
   * Optionally log request headers.
   */
  log_request_headers?: boolean;
  /**
   * Optionally log requests at info level instead of debug level. Applies to request headers as well if server.log-request-headers is enabled.
   */
  log_request_at_info_level_enabled?: boolean;
  /**
   * Comma separated list of headers to exclude from logging. Only used if server.log-request-headers is true.
   */
  log_request_exclude_headers_list?: string;
  /**
   * Optionally add request headers to tracing spans.
   */
  trace_request_headers?: boolean;
  /**
   * Comma separated list of headers to exclude from tracing spans. Only used if server.trace-request-headers is true. The following headers are always excluded: Authorization, Cookie, X-Access-Token, X-Csrf-Token, X-Grafana-Id.
   */
  trace_request_exclude_headers_list?: string;
  /**
   * Base path to serve all API routes from (e.g. /v1/)
   */
  http_path_prefix?: string;
  cluster_validation?: {
    /**
     * Primary cluster validation label.
     */
    label?: string;
    /**
     * Comma-separated list of additional cluster validation labels that the server will accept from incoming requests.
     */
    additional_labels?: string;
    grpc?: {
      /**
       * When enabled, cluster label validation is executed: configured cluster validation label is compared with the cluster validation label received through the requests.
       */
      enabled?: boolean;
      /**
       * When enabled, soft cluster label validation is executed. Can be enabled only together with server.cluster-validation.grpc.enabled
       */
      soft_validation?: boolean;
      [k: string]: unknown | undefined;
    };
    http?: {
      /**
       * When enabled, cluster label validation is executed: configured cluster validation label is compared with the cluster validation label received through the requests.
       */
      enabled?: boolean;
      /**
       * When enabled, soft cluster label validation is executed. Can be enabled only together with server.cluster-validation.http.enabled
       */
      soft_validation?: boolean;
      /**
       * Comma-separated list of url paths that are excluded from the cluster validation check.
       */
      excluded_paths?: string;
      /**
       * Comma-separated list of user agents that are excluded from the cluster validation check.
       */
      excluded_user_agents?: string;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Creates new traces for each call rather than continuing the existing trace. A span link is used to allow navigation to the parent trace. Only works when using Open-Telemetry tracing.
   */
  create_new_traces?: boolean;
  /**
   * Specifies if this handler should emit start timestamps for counters, histograms and summaries over OpenMetrics 1.0, which are defined as extra series with the same name and "_created" suffix. Only applies if -server.register-instrumentation is set to true.
   */
  enable_open_metrics_text_created_samples?: boolean;
  [k: string]: unknown | undefined;
}
export interface ThanosObjectStoreConfig {
  s3?: {
    /**
     * The S3 bucket endpoint. It could be an AWS S3 endpoint listed at https://docs.aws.amazon.com/general/latest/gr/s3.html or the address of an S3-compatible service in hostname:port format.
     */
    endpoint?: string;
    /**
     * S3 region. If unset, the client will issue a S3 GetBucketLocation API call to autodetect it.
     */
    region?: string;
    /**
     * S3 bucket name
     */
    bucket_name?: string;
    /**
     * S3 secret access key
     */
    secret_access_key?: string;
    /**
     * S3 access key ID
     */
    access_key_id?: string;
    /**
     * S3 session token
     */
    session_token?: string;
    /**
     * If enabled, use http:// for the S3 endpoint instead of https://. This could be useful in local dev/test environments while using an S3-compatible backend storage, like Minio.
     */
    insecure?: boolean;
    /**
     * Use a specific version of the S3 list object API. Supported values are v1 or v2. Default is unset.
     */
    list_objects_version?: string;
    /**
     * Bucket lookup style type, used to access bucket in S3-compatible service. Default is auto. Supported values are: auto, path, virtual-hosted.
     */
    bucket_lookup_type?: string;
    /**
     * When enabled, direct all AWS S3 requests to the dual-stack IPv4/IPv6 endpoint for the configured region.
     */
    dualstack_enabled?: boolean;
    /**
     * The S3 storage class to use, not set by default. Details can be found at https://aws.amazon.com/s3/storage-classes/. Supported values are: STANDARD, STANDARD_IA, GLACIER_IR, INTELLIGENT_TIERING, REDUCED_REDUNDANCY. REDUCED_REDUNDANCY is only intended for use with MinIO. Grafana Labs has only tested Loki with STANDARD and STANDARD_IA; use GLACIER_IR and INTELLIGENT_TIERING at your own risk.
     */
    storage_class?: string;
    /**
     * If enabled, it will use the default authentication methods of the AWS SDK for go based on known environment variables and known AWS config files.
     */
    native_aws_auth_enabled?: boolean;
    /**
     * The minimum file size in bytes used for multipart uploads. If 0, the value is optimally computed for each object. Default: 0.
     */
    part_size?: number;
    /**
     * If enabled, a Content-MD5 header is sent with S3 Put Object requests. Consumes more resources to compute the MD5, but may improve compatibility with object storage services that do not support checksums.
     */
    send_content_md5?: boolean;
    /**
     * Accessing S3 resources using temporary, secure credentials provided by AWS Security Token Service.
     */
    sts_endpoint?: string;
    /**
     * The maximum number of retries for S3 requests that are retryable. Default is 10, set this to 1 to disable retries. Default: 10.
     */
    max_retries?: number;
    sse?: {
      /**
       * Enable AWS Server Side Encryption. Supported values: SSE-KMS, SSE-S3.
       */
      type?: string;
      /**
       * KMS Key ID used to encrypt objects in S3
       */
      kms_key_id?: string;
      /**
       * KMS Encryption Context used for object encryption. It expects JSON formatted string.
       */
      kms_encryption_context?: string;
      [k: string]: unknown | undefined;
    };
    http?: ObjstoreHttpConfig;
    trace?: {
      /**
       * When enabled, low-level S3 HTTP operation information is logged at the debug level.
       */
      enabled?: boolean;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  gcs?: {
    /**
     * GCS bucket name
     */
    bucket_name?: string;
    /**
     * JSON either from a Google Developers Console client_credentials.json file, or a Google Developers service account key. Needs to be valid JSON, not a filesystem path. If empty, fallback to Google default logic: 1. A JSON file whose path is specified by the GOOGLE_APPLICATION_CREDENTIALS environment variable. For workload identity federation, refer to https://cloud.google.com/iam/docs/how-to#using-workload-identity-federation on how to generate the JSON configuration file for on-prem/non-Google cloud platforms. 2. A JSON file in a location known to the gcloud command-line tool: $HOME/.config/gcloud/application_default_credentials.json. 3. On Google Compute Engine it fetches credentials from the metadata server.
     */
    service_account?: string;
    /**
     * The maximum size that the GCS client will attempt to send in a single request. 0 to use a default of 16MB. Default: 0.
     */
    chunk_buffer_size?: number;
    /**
     * The maximum number of retries for idempotent operations. Overrides the default gcs storage client behavior if this value is greater than 0. Set this to 1 to disable retries. Default: 10.
     */
    max_retries?: number;
    [k: string]: unknown | undefined;
  };
  azure?: {
    /**
     * Azure storage account name
     */
    account_name?: string;
    /**
     * Azure storage account key. If unset, Azure managed identities will be used for authentication instead.
     */
    account_key?: string;
    /**
     * If `connection-string` is set, the value of `endpoint-suffix` will not be used. Use this method over `account-key` if you need to authenticate via a SAS token. Or if you use the Azurite emulator.
     */
    connection_string?: string;
    /**
     * Azure storage container name
     */
    container_name?: string;
    /**
     * Azure storage endpoint suffix without schema. The account name will be prefixed to this value to create the FQDN. If set to empty string, default endpoint suffix is used.
     */
    endpoint_suffix?: string;
    /**
     * Number of retries for recoverable errors. Default: 20.
     */
    max_retries?: number;
    /**
     * User assigned managed identity. If empty, then System assigned identity is used.
     */
    user_assigned_id?: string;
    /**
     * Delimiter used to replace ':' in chunk IDs when storing chunks
     */
    chunk_delimiter?: string;
    http_config?: ObjstoreHttpConfig;
    [k: string]: unknown | undefined;
  };
  swift?: {
    /**
     * OpenStack Swift application credential id
     */
    application_credential_id?: string;
    /**
     * OpenStack Swift application credential name
     */
    application_credential_name?: string;
    /**
     * OpenStack Swift application credential secret
     */
    application_credential_secret?: string;
    /**
     * OpenStack Swift authentication API version. 0 to autodetect. Default: 0.
     */
    auth_version?: number;
    /**
     * OpenStack Swift authentication URL
     */
    auth_url?: string;
    /**
     * OpenStack Swift username.
     */
    username?: string;
    /**
     * OpenStack Swift user's domain name.
     */
    user_domain_name?: string;
    /**
     * OpenStack Swift user's domain ID.
     */
    user_domain_id?: string;
    /**
     * OpenStack Swift user ID.
     */
    user_id?: string;
    /**
     * OpenStack Swift API key.
     */
    password?: string;
    /**
     * OpenStack Swift user's domain ID.
     */
    domain_id?: string;
    /**
     * OpenStack Swift user's domain name.
     */
    domain_name?: string;
    /**
     * OpenStack Swift project ID (v2,v3 auth only).
     */
    project_id?: string;
    /**
     * OpenStack Swift project name (v2,v3 auth only).
     */
    project_name?: string;
    /**
     * ID of the OpenStack Swift project's domain (v3 auth only), only needed if it differs the from user domain.
     */
    project_domain_id?: string;
    /**
     * Name of the OpenStack Swift project's domain (v3 auth only), only needed if it differs from the user domain.
     */
    project_domain_name?: string;
    /**
     * OpenStack Swift Region to use (v2,v3 auth only).
     */
    region_name?: string;
    /**
     * Name of the OpenStack Swift container to put chunks in.
     */
    container_name?: string;
    /**
     * Max retries on requests error. Default: 3.
     */
    max_retries?: number;
    /**
     * Time after which a connection attempt is aborted.
     */
    connect_timeout?: Duration;
    /**
     * Time after which an idle request is aborted. The timeout watchdog is reset each time some data is received, so the timeout triggers after X time no data is received on a request.
     */
    request_timeout?: Duration;
    http?: ObjstoreHttpConfig;
    [k: string]: unknown | undefined;
  };
  filesystem?: {
    /**
     * Local filesystem storage directory.
     */
    dir?: string;
    [k: string]: unknown | undefined;
  };
  alibaba?: {
    /**
     * Endpoint to connect to.
     */
    endpoint?: string;
    /**
     * Name of OSS bucket.
     */
    bucket?: string;
    /**
     * alibabacloud Access Key ID
     */
    access_key_id?: string;
    /**
     * alibabacloud Secret Access Key
     */
    access_key_secret?: string;
    [k: string]: unknown | undefined;
  };
  bos?: {
    /**
     * Name of BOS bucket.
     */
    bucket?: string;
    /**
     * BOS endpoint to connect to.
     */
    endpoint?: string;
    /**
     * Baidu Cloud Engine (BCE) Access Key ID.
     */
    access_key?: string;
    /**
     * Baidu Cloud Engine (BCE) Secret Access Key.
     */
    secret_key?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Prefix for all objects stored in the backend storage. For simplicity, it may only contain digits, English alphabet letters and dashes.
   */
  storage_prefix?: string;
  [k: string]: unknown | undefined;
}
export interface ObjstoreHttpConfig {
  /**
   * The time an idle connection will remain idle before closing.
   */
  idle_conn_timeout?: Duration;
  /**
   * The amount of time the client will wait for a servers response headers.
   */
  response_header_timeout?: Duration;
  /**
   * If the client connects via HTTPS and this option is enabled, the client will accept any certificate and hostname.
   */
  insecure_skip_verify?: boolean;
  /**
   * Maximum time to wait for a TLS handshake. 0 means no limit.
   */
  tls_handshake_timeout?: Duration;
  /**
   * The time to wait for a server's first response headers after fully writing the request headers if the request has an Expect header. 0 to send the request body immediately.
   */
  expect_continue_timeout?: Duration;
  /**
   * Maximum number of idle (keep-alive) connections across all hosts. 0 means no limit. Default: 100.
   */
  max_idle_connections?: number;
  /**
   * Maximum number of idle (keep-alive) connections to keep per-host. If 0, a built-in default value is used. Default: 100.
   */
  max_idle_connections_per_host?: number;
  /**
   * Maximum number of connections per host. 0 means no limit. Default: 0.
   */
  max_connections_per_host?: number;
  /**
   * Path to the CA certificates to validate server certificate against. If not set, the host's root CA certificates are used.
   */
  tls_ca_path?: string;
  /**
   * Path to the client certificate, which will be used for authenticating with the server. Also requires the key path to be configured.
   */
  tls_cert_path?: string;
  /**
   * Path to the key for the client certificate. Also requires the client certificate to be configured.
   */
  tls_key_path?: string;
  /**
   * Override the expected name on the server certificate.
   */
  tls_server_name?: string;
  [k: string]: unknown | undefined;
}
export interface Consul {
  /**
   * Hostname and port of Consul.
   */
  host?: string;
  /**
   * ACL Token used to interact with Consul.
   */
  acl_token?: string;
  /**
   * HTTP timeout when talking to Consul
   */
  http_client_timeout?: Duration;
  /**
   * Enable consistent reads to Consul.
   */
  consistent_reads?: boolean;
  /**
   * Rate limit when watching key or prefix in Consul, in requests per second. 0 disables the rate limit. Default: 1.
   */
  watch_rate_limit?: number;
  /**
   * Burst size used in rate limit. Values less than 1 are treated as 1. Default: 1.
   */
  watch_burst_size?: number;
  /**
   * Maximum duration to wait before retrying a Compare And Swap (CAS) operation.
   */
  cas_retry_delay?: Duration;
  [k: string]: unknown | undefined;
}
export interface Etcd {
  /**
   * The etcd endpoints to connect to.
   */
  endpoints?: string[] | null;
  /**
   * The dial timeout for the etcd connection.
   */
  dial_timeout?: Duration;
  /**
   * The maximum number of retries to do for failed ops. Default: 10.
   */
  max_retries?: number;
  /**
   * Enable TLS.
   */
  tls_enabled?: boolean;
  /**
   * Path to the client certificate, which will be used for authenticating with the server. Also requires the key path to be configured.
   */
  tls_cert_path?: string;
  /**
   * Path to the key for the client certificate. Also requires the client certificate to be configured.
   */
  tls_key_path?: string;
  /**
   * Path to the CA certificates to validate server certificate against. If not set, the host's root CA certificates are used.
   */
  tls_ca_path?: string;
  /**
   * Override the expected name on the server certificate.
   */
  tls_server_name?: string;
  /**
   * Skip validating server certificate.
   */
  tls_insecure_skip_verify?: boolean;
  /**
   * Override the default cipher suite list (separated by commas). Allowed values:
   *
   * Secure Ciphers:
   * - TLS_AES_128_GCM_SHA256
   * - TLS_AES_256_GCM_SHA384
   * - TLS_CHACHA20_POLY1305_SHA256
   * - TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA
   * - TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA
   * - TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA
   * - TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA
   * - TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256
   * - TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384
   * - TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256
   * - TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384
   * - TLS_ECDHE_RSA_WITH_CHACHA20_POLY1305_SHA256
   * - TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305_SHA256
   *
   * Insecure Ciphers:
   * - TLS_RSA_WITH_RC4_128_SHA
   * - TLS_RSA_WITH_3DES_EDE_CBC_SHA
   * - TLS_RSA_WITH_AES_128_CBC_SHA
   * - TLS_RSA_WITH_AES_256_CBC_SHA
   * - TLS_RSA_WITH_AES_128_CBC_SHA256
   * - TLS_RSA_WITH_AES_128_GCM_SHA256
   * - TLS_RSA_WITH_AES_256_GCM_SHA384
   * - TLS_ECDHE_ECDSA_WITH_RC4_128_SHA
   * - TLS_ECDHE_RSA_WITH_RC4_128_SHA
   * - TLS_ECDHE_RSA_WITH_3DES_EDE_CBC_SHA
   * - TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256
   * - TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256
   *
   */
  tls_cipher_suites?: string;
  /**
   * Override the default minimum TLS version. Allowed values: VersionTLS10, VersionTLS11, VersionTLS12, VersionTLS13
   */
  tls_min_version?: string;
  /**
   * Etcd username.
   */
  username?: string;
  /**
   * Etcd password.
   */
  password?: string;
  [k: string]: unknown | undefined;
}
export interface Distributor {
  ring?: {
    kvstore?: {
      /**
       * Backend storage to use for the ring. Supported values are: consul, etcd, inmemory, memberlist, multi.
       */
      store?: string;
      /**
       * The prefix for the keys in the store. Should end with a /.
       */
      prefix?: string;
      /**
       * Configuration for a Consul client. Only applies if the selected kvstore is consul.
       */
      consul?: Consul;
      /**
       * Configuration for an ETCD v3 client. Only applies if the selected kvstore is etcd.
       */
      etcd?: Etcd;
      multi?: {
        /**
         * Primary backend storage used by multi-client.
         */
        primary?: string;
        /**
         * Secondary backend storage used by multi-client.
         */
        secondary?: string;
        /**
         * Mirror writes to secondary store.
         */
        mirror_enabled?: boolean;
        /**
         * Timeout for storing value to secondary store.
         */
        mirror_timeout?: Duration;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * Period at which to heartbeat to the ring. 0 = disabled.
     */
    heartbeat_period?: Duration;
    /**
     * The heartbeat timeout after which distributors are considered unhealthy within the ring. 0 = never (timeout disabled).
     */
    heartbeat_timeout?: Duration;
    /**
     * Name of network interface to read address from.
     */
    instance_interface_names?: string[] | null;
    [k: string]: unknown | undefined;
  };
  /**
   * Number of workers to push batches to ingesters. Default: 256.
   */
  push_worker_count?: number;
  /**
   * The maximum size of a received message. Default: 104857600.
   */
  max_recv_msg_size?: number;
  /**
   * The maximum size of a decompressed message. Defaults to 50x max-recv-msg-size. Default: 5242880000.
   */
  max_decompressed_size?: number;
  /**
   * Experimental. Pack each push into contiguous shards using the effective shard_streams.desired_rate as the expanded-byte target per output shard, capped by the recommended shard count. Applies to all tenants. Not a hard size or rate limit. A zero desired_rate disables packing.
   */
  pack_streams?: boolean;
  /**
   * The maximum number of inflight bytes at a time. 0 means disabled. Default: 0.
   */
  max_inflight_bytes?: number;
  rate_store?: {
    /**
     * The max number of concurrent requests to make to ingester stream apis. Default: 200.
     */
    max_request_parallelism?: number;
    /**
     * The interval on which distributors will update current stream rates from ingesters
     */
    stream_rate_update_interval?: Duration;
    /**
     * Timeout for communication between distributors and any given ingester when updating rates
     */
    ingester_request_timeout?: Duration;
    /**
     * If enabled, detailed logs and spans will be emitted.
     */
    debug?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Customize the logging of write failures.
   */
  write_failures_logging?: {
    /**
     * Log volume allowed (per second). Default: 1KB. Default: 1KB.
     */
    rate?: ByteSize;
    /**
     * Whether a insight=true key should be logged or not. Default: false.
     */
    add_insights_label?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Customize the logging of OTLP attribute expansion.
   */
  otlp_attribute_logging?: {
    /**
     * Number of attribute expansion reports to emit per second, per tenant. Each report is one summary line plus one line per attribute. Default: 1.
     */
    rate?: number;
    /**
     * Maximum number of attributes to log on their own line for a reported request. The remaining attributes are summarised on a single overflow line. Default: 20.
     */
    max_attributes?: number;
    [k: string]: unknown | undefined;
  };
  otlp_config?: {
    /**
     * Controls when OTLP resource and scope attributes are expanded: during parsing when false, or when needed by downstream components when true.
     */
    defer_attribute_expansion?: boolean;
    /**
     * List of default otlp resource attributes to be picked as index labels
     */
    default_resource_attributes_as_index_labels?: string[] | null;
    [k: string]: unknown | undefined;
  };
  /**
   * Default policy stream mappings that are merged with per-tenant mappings.
   */
  default_policy_stream_mappings?: {
    [k: string]:
      | {
          /**
           * The bigger the value, the higher the priority.
           */
          priority?: number;
          /**
           * Stream selector expression.
           */
          selector?: string;
          [k: string]: unknown | undefined;
        }[]
      | undefined;
  };
  /**
   * Enable writes to Kafka during Push requests.
   */
  kafka_writes_enabled?: boolean;
  /**
   * Enable writes to Ingesters during Push requests. Defaults to true.
   */
  ingester_writes_enabled?: boolean;
  /**
   * Enable checking limits against the ingest-limits service. Defaults to false.
   */
  ingest_limits_enabled?: boolean;
  /**
   * Enable dry-run mode where limits are checked the ingest-limits service, but not enforced. Defaults to false.
   */
  ingest_limits_dry_run_enabled?: boolean;
  dataobj_tee?: {
    /**
     * Enable data object tee.
     */
    enabled?: boolean;
    /**
     * Topic for data object tee.
     */
    topic?: string;
    /**
     * Maximum number of bytes to buffer. Default: 104857600.
     */
    max_buffered_bytes?: number;
    /**
     * The per-tenant partition rate (bytes/sec). Default: 1048576.
     */
    per_partition_rate_bytes?: number;
    /**
     * Enables optional debug metrics.
     */
    debug_metrics_enabled?: boolean;
    /**
     * Duration to accumulate rate updates before sending to limits frontend. Set to 0 to disable batching.
     */
    rate_batch_window?: Duration;
    [k: string]: unknown | undefined;
  };
  /**
   * Experimental. Batch requests to the ingest-limits service for the same tenant. Defaults to false.
   */
  ingest_limits_batching_enabled?: boolean;
  /**
   * Experimental. How long to wait for more requests from the same tenant before sending a batch to the ingest-limits service.
   */
  ingest_limits_batch_interval?: Duration;
  /**
   * Experimental. How long a batch request to the ingest-limits service can take once it has been sent.
   */
  ingest_limits_batch_timeout?: Duration;
  circuit_breaker?: {
    /**
     * Enable circuit breakers.
     */
    enabled?: boolean;
    /**
     * The open period.
     */
    open_period?: Duration;
    /**
     * The minimum number of successive failures required to open the circuit breaker. Default: 1.
     */
    min_failures?: number;
    /**
     * The number of permitted trial requests in the half-open state. All requests must succeed to close the circuit breaker, any failure re-opens it. Default: 1.
     */
    permitted_trials?: number;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface Querier {
  /**
   * Maximum duration for which the live tailing requests are served.
   */
  tail_max_duration?: Duration;
  /**
   * Time to wait before sending more than the minimum successful query requests.
   */
  extra_query_delay?: Duration;
  /**
   * Maximum lookback beyond which queries are not sent to ingester. 0 means all queries are sent to ingester.
   */
  query_ingesters_within?: Duration;
  engine?: {
    /**
     * The maximum amount of time to look back for log lines. Used only for instant log queries.
     */
    max_look_back_period?: Duration;
    /**
     * The maximum number of labels the heap of a topk query using a count min sketch can track. Default: 10000.
     */
    max_count_min_sketch_heap_size?: number;
    /**
     * Experimental: Fail a query on max_query_series as soon as a range iterator or vector aggregation holds more series than the limit, where the query's output cannot be smaller. Logs Drilldown requests are exempt.
     */
    max_query_series_cutoff?: boolean;
    /**
     * Experimental: Enable the histogram functions, histogram_over_time and the functions that read its result, such as histogram_quantile. The functions are in development, so a query that uses one fails while this is disabled. Enable it on the queriers, on the query frontends, and on the rulers that evaluate rules themselves, because each of them refuses a query that uses histograms without it.
     */
    enable_histograms?: boolean;
    /**
     * Experimental: Comma-separated counts of intermediate series. A query logs a line the first time the series its range iterators hold reach each count. Set empty to turn off.
     */
    intermediate_series_breadcrumbs?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * The maximum number of queries that can be simultaneously processed by the querier. Default: 4.
   */
  max_concurrent?: number;
  /**
   * Only query the store, and not attempt any ingesters. This is useful for running a standalone querier pool operating only against stored data.
   */
  query_store_only?: boolean;
  /**
   * When true, queriers only query the ingesters, and not stored data. This is useful when the object store is unavailable.
   */
  query_ingester_only?: boolean;
  /**
   * When true, allow queries to span multiple tenants.
   */
  multi_tenant_queries_enabled?: boolean;
  /**
   * When true, querier limits sent via a header are enforced.
   */
  per_request_limits_enabled?: boolean;
  /**
   * When true, querier directs ingester queries to the partition-ingesters instead of the normal ingesters.
   */
  query_partition_ingesters?: boolean;
  [k: string]: unknown | undefined;
}
export interface CacheConfig {
  /**
   * The default validity of entries for caches unless overridden.
   */
  default_validity?: Duration;
  background?: {
    /**
     * At what concurrency to write back to cache. Default: 1.
     */
    writeback_goroutines?: number;
    /**
     * How many key batches to buffer for background write-back. Default is large to prefer size based limiting. Default: 500000.
     */
    writeback_buffer?: number;
    /**
     * Size limit in bytes for background write-back. Default: 500MB.
     */
    writeback_size_limit?: ByteSize;
    [k: string]: unknown | undefined;
  };
  memcached?: {
    /**
     * How long keys stay in the memcache.
     */
    expiration?: Duration;
    /**
     * How many keys to fetch in each batch. Default: 4.
     */
    batch_size?: number;
    /**
     * Maximum active requests to memcache. Default: 5.
     */
    parallelism?: number;
    [k: string]: unknown | undefined;
  };
  memcached_client?: {
    /**
     * Hostname for memcached service to use. If empty and if addresses is unset, no memcached will be used.
     */
    host?: string;
    /**
     * SRV service used to discover memcache servers.
     */
    service?: string;
    /**
     * Comma separated addresses list in DNS Service Discovery format: https://grafana.com/docs/mimir/latest/configure/about-dns-service-discovery/#supported-discovery-modes
     */
    addresses?: string;
    /**
     * Maximum time to wait before giving up on memcached requests.
     */
    timeout?: Duration;
    /**
     * Maximum number of idle connections in pool. Default: 16.
     */
    max_idle_conns?: number;
    /**
     * The maximum size of an item stored in memcached. Bigger items are not stored. If set to 0, no maximum size is enforced. Default: 0.
     */
    max_item_size?: number;
    /**
     * Period with which to poll DNS for memcache servers.
     */
    update_interval?: Duration;
    /**
     * Use consistent hashing to distribute to memcache servers.
     */
    consistent_hash?: boolean;
    /**
     * Trip circuit-breaker after this number of consecutive dial failures (if zero then circuit-breaker is disabled). Default: 10.
     */
    circuit_breaker_consecutive_failures?: number;
    /**
     * Duration circuit-breaker remains open after tripping (if zero then 60 seconds is used).
     */
    circuit_breaker_timeout?: Duration;
    /**
     * Reset circuit-breaker counts after this long (if zero then never reset).
     */
    circuit_breaker_interval?: Duration;
    /**
     * Enable connecting to Memcached with TLS.
     */
    tls_enabled?: boolean;
    /**
     * Path to the client certificate, which will be used for authenticating with the server. Also requires the key path to be configured.
     */
    tls_cert_path?: string;
    /**
     * Path to the key for the client certificate. Also requires the client certificate to be configured.
     */
    tls_key_path?: string;
    /**
     * Path to the CA certificates to validate server certificate against. If not set, the host's root CA certificates are used.
     */
    tls_ca_path?: string;
    /**
     * Override the expected name on the server certificate.
     */
    tls_server_name?: string;
    /**
     * Skip validating server certificate.
     */
    tls_insecure_skip_verify?: boolean;
    /**
     * Override the default cipher suite list (separated by commas). Allowed values:
     *
     * Secure Ciphers:
     * - TLS_AES_128_GCM_SHA256
     * - TLS_AES_256_GCM_SHA384
     * - TLS_CHACHA20_POLY1305_SHA256
     * - TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA
     * - TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA
     * - TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA
     * - TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA
     * - TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256
     * - TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384
     * - TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256
     * - TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384
     * - TLS_ECDHE_RSA_WITH_CHACHA20_POLY1305_SHA256
     * - TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305_SHA256
     *
     * Insecure Ciphers:
     * - TLS_RSA_WITH_RC4_128_SHA
     * - TLS_RSA_WITH_3DES_EDE_CBC_SHA
     * - TLS_RSA_WITH_AES_128_CBC_SHA
     * - TLS_RSA_WITH_AES_256_CBC_SHA
     * - TLS_RSA_WITH_AES_128_CBC_SHA256
     * - TLS_RSA_WITH_AES_128_GCM_SHA256
     * - TLS_RSA_WITH_AES_256_GCM_SHA384
     * - TLS_ECDHE_ECDSA_WITH_RC4_128_SHA
     * - TLS_ECDHE_RSA_WITH_RC4_128_SHA
     * - TLS_ECDHE_RSA_WITH_3DES_EDE_CBC_SHA
     * - TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256
     * - TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256
     *
     */
    tls_cipher_suites?: string;
    /**
     * Override the default minimum TLS version. Allowed values: VersionTLS10, VersionTLS11, VersionTLS12, VersionTLS13
     */
    tls_min_version?: string;
    [k: string]: unknown | undefined;
  };
  redis?: {
    /**
     * Redis Server or Cluster configuration endpoint to use for caching. A comma-separated list of endpoints for Redis Cluster or Redis Sentinel. If empty, no redis will be used.
     */
    endpoint?: string;
    /**
     * Redis Sentinel master name. An empty string for Redis Server or Redis Cluster.
     */
    master_name?: string;
    /**
     * Maximum time to wait before giving up on redis requests.
     */
    timeout?: Duration;
    /**
     * How long keys stay in the redis.
     */
    expiration?: Duration;
    /**
     * Database index. Default: 0.
     */
    db?: number;
    /**
     * Maximum number of connections in the pool. Default: 0.
     */
    pool_size?: number;
    /**
     * Username to use when connecting to redis.
     */
    username?: string;
    /**
     * Password to use when connecting to redis.
     */
    password?: string;
    /**
     * Enable connecting to redis with TLS.
     */
    tls_enabled?: boolean;
    /**
     * Skip validating server certificate.
     */
    tls_insecure_skip_verify?: boolean;
    /**
     * Close connections after remaining idle for this duration. If the value is zero, then idle connections are not closed.
     */
    idle_timeout?: Duration;
    /**
     * Close connections older than this duration. If the value is zero, then the pool does not close connections based on age.
     */
    max_connection_age?: Duration;
    /**
     * By default, the Redis client only reads from the master node. Enabling this option can lower pressure on the master node by randomly routing read-only commands to the master and any available replicas.
     */
    route_randomly?: boolean;
    [k: string]: unknown | undefined;
  };
  embedded_cache?: {
    /**
     * Whether embedded cache is enabled.
     */
    enabled?: boolean;
    /**
     * Maximum memory size of the cache in MB. Default: 100.
     */
    max_size_mb?: number;
    /**
     * Maximum number of entries in the cache. Default: 0.
     */
    max_size_items?: number;
    /**
     * The time to live for items in the cache before they get purged.
     */
    ttl?: Duration;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface QueryScheduler {
  /**
   * Maximum number of outstanding requests per tenant per query-scheduler. In-flight requests above this limit will fail with HTTP response status code 429. Default: 32000.
   */
  max_outstanding_requests_per_tenant?: number;
  /**
   * Maximum number of levels of nesting of hierarchical queues. 0 means that hierarchical queues are disabled. Default: 3.
   */
  max_queue_hierarchy_levels?: number;
  /**
   * If a querier disconnects without sending notification about graceful shutdown, the query-scheduler will keep the querier in the tenant's shard until the forget delay has passed. This feature is useful to reduce the blast radius when shuffle-sharding is enabled.
   */
  querier_forget_delay?: Duration;
  /**
   * This configures the gRPC client used to report errors back to the query-frontend.
   */
  grpc_client_config?: GrpcClient;
  /**
   * Set to true to have the query schedulers create and place themselves in a ring. If no frontend_address or scheduler_address are present anywhere else in the configuration, Loki will toggle this value to true.
   */
  use_scheduler_ring?: boolean;
  /**
   * The hash ring configuration. This option is required only if use_scheduler_ring is true.
   */
  scheduler_ring?: {
    kvstore?: {
      /**
       * Backend storage to use for the ring. Supported values are: consul, etcd, inmemory, memberlist, multi.
       */
      store?: string;
      /**
       * The prefix for the keys in the store. Should end with a /.
       */
      prefix?: string;
      /**
       * Configuration for a Consul client. Only applies if the selected kvstore is consul.
       */
      consul?: Consul;
      /**
       * Configuration for an ETCD v3 client. Only applies if the selected kvstore is etcd.
       */
      etcd?: Etcd;
      multi?: {
        /**
         * Primary backend storage used by multi-client.
         */
        primary?: string;
        /**
         * Secondary backend storage used by multi-client.
         */
        secondary?: string;
        /**
         * Mirror writes to secondary store.
         */
        mirror_enabled?: boolean;
        /**
         * Timeout for storing value to secondary store.
         */
        mirror_timeout?: Duration;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * Period at which to heartbeat to the ring. 0 = disabled.
     */
    heartbeat_period?: Duration;
    /**
     * The heartbeat timeout after which compactors are considered unhealthy within the ring. 0 = never (timeout disabled).
     */
    heartbeat_timeout?: Duration;
    /**
     * File path where tokens are stored. If empty, tokens are not stored at shutdown and restored at startup.
     */
    tokens_file_path?: string;
    /**
     * True to enable zone-awareness and replicate blocks across different availability zones.
     */
    zone_awareness_enabled?: boolean;
    num_tokens?: unknown;
    replication_factor?: unknown;
    /**
     * Instance ID to register in the ring.
     */
    instance_id?: string;
    /**
     * Name of network interface to read address from.
     */
    instance_interface_names?: string[] | null;
    /**
     * Port to advertise in the ring (defaults to server.grpc-listen-port). Default: 0.
     */
    instance_port?: number;
    /**
     * IP address to advertise in the ring.
     */
    instance_addr?: string;
    /**
     * The availability zone where this instance is running. Required if zone-awareness is enabled.
     */
    instance_availability_zone?: string;
    /**
     * Enable using a IPv6 instance address.
     */
    instance_enable_ipv6?: boolean;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface GrpcClient {
  /**
   * gRPC client max receive message size (bytes). Default: 104857600.
   */
  max_recv_msg_size?: number;
  /**
   * gRPC client max send message size (bytes). Default: 104857600.
   */
  max_send_msg_size?: number;
  /**
   * Use compression when sending messages. Supported values are: 'gzip', 'snappy' and '' (disable compression)
   */
  grpc_compression?: string;
  /**
   * Rate limit for gRPC client; 0 means disabled. Default: 0.
   */
  rate_limit?: number;
  /**
   * Rate limit burst for gRPC client. Default: 0.
   */
  rate_limit_burst?: number;
  /**
   * Enable backoff and retry when we hit rate limits.
   */
  backoff_on_ratelimits?: boolean;
  backoff_config?: {
    /**
     * Minimum delay when backing off.
     */
    min_period?: Duration;
    /**
     * Maximum delay when backing off.
     */
    max_period?: Duration;
    /**
     * Number of times to backoff and retry before failing. Default: 10.
     */
    max_retries?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * Initial stream window size. Values less than the default are not supported and are ignored. Setting this to a value other than the default disables the BDP estimator. Default: 63KiB1023B.
   */
  initial_stream_window_size?: ByteSize;
  /**
   * Initial connection window size. Values less than the default are not supported and are ignored. Setting this to a value other than the default disables the BDP estimator. Default: 63KiB1023B.
   */
  initial_connection_window_size?: ByteSize;
  /**
   * Enable TLS in the gRPC client. This flag needs to be enabled when any other TLS flag is set. If set to false, insecure connection to gRPC server will be used.
   */
  tls_enabled?: boolean;
  /**
   * Path to the client certificate, which will be used for authenticating with the server. Also requires the key path to be configured.
   */
  tls_cert_path?: string;
  /**
   * Path to the key for the client certificate. Also requires the client certificate to be configured.
   */
  tls_key_path?: string;
  /**
   * Path to the CA certificates to validate server certificate against. If not set, the host's root CA certificates are used.
   */
  tls_ca_path?: string;
  /**
   * Override the expected name on the server certificate.
   */
  tls_server_name?: string;
  /**
   * Skip validating server certificate.
   */
  tls_insecure_skip_verify?: boolean;
  /**
   * Override the default cipher suite list (separated by commas). Allowed values:
   *
   * Secure Ciphers:
   * - TLS_AES_128_GCM_SHA256
   * - TLS_AES_256_GCM_SHA384
   * - TLS_CHACHA20_POLY1305_SHA256
   * - TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA
   * - TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA
   * - TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA
   * - TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA
   * - TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256
   * - TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384
   * - TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256
   * - TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384
   * - TLS_ECDHE_RSA_WITH_CHACHA20_POLY1305_SHA256
   * - TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305_SHA256
   *
   * Insecure Ciphers:
   * - TLS_RSA_WITH_RC4_128_SHA
   * - TLS_RSA_WITH_3DES_EDE_CBC_SHA
   * - TLS_RSA_WITH_AES_128_CBC_SHA
   * - TLS_RSA_WITH_AES_256_CBC_SHA
   * - TLS_RSA_WITH_AES_128_CBC_SHA256
   * - TLS_RSA_WITH_AES_128_GCM_SHA256
   * - TLS_RSA_WITH_AES_256_GCM_SHA384
   * - TLS_ECDHE_ECDSA_WITH_RC4_128_SHA
   * - TLS_ECDHE_RSA_WITH_RC4_128_SHA
   * - TLS_ECDHE_RSA_WITH_3DES_EDE_CBC_SHA
   * - TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256
   * - TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256
   *
   */
  tls_cipher_suites?: string;
  /**
   * Override the default minimum TLS version. Allowed values: VersionTLS10, VersionTLS11, VersionTLS12, VersionTLS13
   */
  tls_min_version?: string;
  /**
   * The maximum amount of time to establish a connection. A value of 0 means default gRPC client connect timeout and backoff.
   */
  connect_timeout?: Duration;
  /**
   * Initial backoff delay after first connection failure. Only relevant if ConnectTimeout > 0.
   */
  connect_backoff_base_delay?: Duration;
  /**
   * Maximum backoff delay when establishing a connection. Only relevant if ConnectTimeout > 0.
   */
  connect_backoff_max_delay?: Duration;
  /**
   * After a duration of this time if the client doesn't see any activity it pings the server to see if the transport is still alive. This also determines the socket's TCP_USER_TIMEOUT together with keepalive-timeout.
   */
  keepalive_time?: Duration;
  /**
   * After having pinged for keepalive check, the client waits for a duration of this time and if no activity is seen even after that the connection is closed.
   */
  keepalive_timeout?: Duration;
  cluster_validation?: {
    /**
     * Primary cluster validation label.
     */
    label?: string;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface Frontend {
  /**
   * Log queries that are slower than the specified duration. Set to 0 to disable. Set to < 0 to enable on all queries.
   */
  log_queries_longer_than?: Duration;
  /**
   * Comma-separated list of request header names to include in query logs. Applies to both query stats and slow queries logs.
   */
  log_query_request_headers?: string;
  /**
   * Max body size for downstream prometheus. Default: 10485760.
   */
  max_body_size?: number;
  /**
   * True to enable query statistics tracking. When enabled, a message with some statistics is logged for every query.
   */
  query_stats_enabled?: boolean;
  /**
   * Maximum number of outstanding requests per tenant per frontend; requests beyond this error with HTTP 429. Default: 2048.
   */
  max_outstanding_per_tenant?: number;
  /**
   * In the event a tenant is repeatedly sending queries that lead the querier to crash or be killed due to an out-of-memory error, the crashed querier will be disconnected from the query frontend and a new querier will be immediately assigned to the tenant’s shard. This invalidates the assumption that shuffle sharding can be used to reduce the impact on tenants. This option mitigates the impact by configuring a delay between when a querier disconnects because of a crash and when the crashed querier is actually removed from the tenant's shard.
   */
  querier_forget_delay?: Duration;
  /**
   * DNS hostname used for finding query-schedulers.
   */
  scheduler_address?: string;
  /**
   * How often to resolve the scheduler-address, in order to look for new query-scheduler instances. Also used to determine how often to poll the scheduler-ring for addresses if the scheduler-ring is configured.
   */
  scheduler_dns_lookup_period?: Duration;
  /**
   * Number of concurrent workers forwarding queries to single query-scheduler. Default: 5.
   */
  scheduler_worker_concurrency?: number;
  /**
   * The grpc_client block configures the gRPC client used to communicate between a client and server component in Loki.
   */
  grpc_client_config?: GrpcClient;
  /**
   * Time to wait for inflight requests to finish before forcefully shutting down. This needs to be aligned with the query timeout and the graceful termination period of the process orchestrator.
   */
  graceful_shutdown_timeout?: Duration;
  /**
   * Name of network interface to read address from. This address is sent to query-scheduler and querier, which uses it to send the query response back to query-frontend.
   */
  instance_interface_names?: string[] | null;
  /**
   * Enable using a IPv6 instance address (default false).
   */
  instance_enable_ipv6?: boolean;
  /**
   * Defines the encoding for requests to and responses from the scheduler and querier. Can be 'json' or 'protobuf' (defaults to 'json').
   */
  encoding?: string;
  /**
   * Compress HTTP responses.
   */
  compress_responses?: boolean;
  /**
   * URL of downstream Loki.
   */
  downstream_url?: string;
  /**
   * URL of querier for tail proxy.
   */
  tail_proxy_url?: string;
  /**
   * The TLS configuration.
   */
  tail_tls_config?: TlsConfig;
  /**
   * Support 'application/vnd.apache.parquet' content type in HTTP responses.
   */
  support_parquet_encoding?: boolean;
  [k: string]: unknown | undefined;
}
export interface TlsConfig {
  /**
   * Path to the client certificate, which will be used for authenticating with the server. Also requires the key path to be configured.
   */
  tls_cert_path?: string;
  /**
   * Path to the key for the client certificate. Also requires the client certificate to be configured.
   */
  tls_key_path?: string;
  /**
   * Path to the CA certificates to validate server certificate against. If not set, the host's root CA certificates are used.
   */
  tls_ca_path?: string;
  /**
   * Override the expected name on the server certificate.
   */
  tls_server_name?: string;
  /**
   * Skip validating server certificate.
   */
  tls_insecure_skip_verify?: boolean;
  /**
   * Override the default cipher suite list (separated by commas). Allowed values:
   *
   * Secure Ciphers:
   * - TLS_AES_128_GCM_SHA256
   * - TLS_AES_256_GCM_SHA384
   * - TLS_CHACHA20_POLY1305_SHA256
   * - TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA
   * - TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA
   * - TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA
   * - TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA
   * - TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256
   * - TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384
   * - TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256
   * - TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384
   * - TLS_ECDHE_RSA_WITH_CHACHA20_POLY1305_SHA256
   * - TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305_SHA256
   *
   * Insecure Ciphers:
   * - TLS_RSA_WITH_RC4_128_SHA
   * - TLS_RSA_WITH_3DES_EDE_CBC_SHA
   * - TLS_RSA_WITH_AES_128_CBC_SHA
   * - TLS_RSA_WITH_AES_256_CBC_SHA
   * - TLS_RSA_WITH_AES_128_CBC_SHA256
   * - TLS_RSA_WITH_AES_128_GCM_SHA256
   * - TLS_RSA_WITH_AES_256_GCM_SHA384
   * - TLS_ECDHE_ECDSA_WITH_RC4_128_SHA
   * - TLS_ECDHE_RSA_WITH_RC4_128_SHA
   * - TLS_ECDHE_RSA_WITH_3DES_EDE_CBC_SHA
   * - TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256
   * - TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256
   *
   */
  tls_cipher_suites?: string;
  /**
   * Override the default minimum TLS version. Allowed values: VersionTLS10, VersionTLS11, VersionTLS12, VersionTLS13
   */
  tls_min_version?: string;
  [k: string]: unknown | undefined;
}
export interface QueryRange {
  /**
   * Mutate incoming queries to align their start and end with their step.
   */
  align_queries_with_step?: boolean;
  results_cache?: {
    /**
     * The cache_config block configures the cache backend for a specific Loki component.
     */
    cache?: CacheConfig;
    /**
     * Use compression in cache. The default is an empty value '', which disables compression. Supported values are: 'snappy' and ''.
     */
    compression?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Cache query results.
   */
  cache_results?: boolean;
  /**
   * Maximum number of retries for a single request; beyond this, the downstream error is returned. Default: 5.
   */
  max_retries?: number;
  /**
   * Perform query parallelisations based on storage sharding configuration and query ASTs. This feature is supported only by the chunks storage engine.
   */
  parallelise_shardable_queries?: boolean;
  /**
   * A comma-separated list of LogQL vector and range aggregations that should be sharded
   */
  shard_aggregations?: string;
  /**
   * Cache index stats query results.
   */
  cache_index_stats_results?: boolean;
  /**
   * If a cache config is not specified and cache_index_stats_results is true, the config for the results cache is used.
   */
  index_stats_results_cache?: {
    /**
     * The cache_config block configures the cache backend for a specific Loki component.
     */
    cache?: CacheConfig;
    /**
     * Use compression in cache. The default is an empty value '', which disables compression. Supported values are: 'snappy' and ''.
     */
    compression?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Cache volume query results.
   */
  cache_volume_results?: boolean;
  /**
   * If a cache config is not specified and cache_volume_results is true, the config for the results cache is used.
   */
  volume_results_cache?: {
    /**
     * The cache_config block configures the cache backend for a specific Loki component.
     */
    cache?: CacheConfig;
    /**
     * Use compression in cache. The default is an empty value '', which disables compression. Supported values are: 'snappy' and ''.
     */
    compression?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Cache instant metric query results.
   */
  cache_instant_metric_results?: boolean;
  /**
   * If a cache config is not specified and cache_instant_metric_results is true, the config for the results cache is used.
   */
  instant_metric_results_cache?: {
    /**
     * The cache_config block configures the cache backend for a specific Loki component.
     */
    cache?: CacheConfig;
    /**
     * Use compression in cache. The default is an empty value '', which disables compression. Supported values are: 'snappy' and ''.
     */
    compression?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Whether to align the splits of instant metric query with splitByInterval and query's exec time. Useful when instant_metric_cache is enabled
   */
  instant_metric_query_split_align?: boolean;
  /**
   * Cache series query results.
   */
  cache_series_results?: boolean;
  /**
   * If series_results_cache is not configured and cache_series_results is true, the config for the results cache is used.
   */
  series_results_cache?: {
    /**
     * The cache_config block configures the cache backend for a specific Loki component.
     */
    cache?: CacheConfig;
    /**
     * Use compression in cache. The default is an empty value '', which disables compression. Supported values are: 'snappy' and ''.
     */
    compression?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Cache label query results.
   */
  cache_label_results?: boolean;
  /**
   * If label_results_cache is not configured and cache_label_results is true, the config for the results cache is used.
   */
  label_results_cache?: {
    /**
     * The cache_config block configures the cache backend for a specific Loki component.
     */
    cache?: CacheConfig;
    /**
     * Use compression in cache. The default is an empty value '', which disables compression. Supported values are: 'snappy' and ''.
     */
    compression?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Experimental: The over-read factor of a query that prefers data objects. It sets the maximum number of shards to this value times the number of shard buckets of the tenant. Must be a power of two from 1 to 256. Default: 8.
   */
  dataobj_max_over_read_factor?: number;
  /**
   * Experimental: The minimum split interval of a query that prefers data objects. A longer interval is rounded up to a multiple of this value. A range query is the exception when every range vector is shorter than the step and the step is at least the smallest value above 0 of -querier.split-queries-by-interval among the tenants. The query then gets one split per step, and the interval is neither raised to the minimum nor rounded up. Must be greater than 0.
   */
  dataobj_min_split_interval?: Duration;
  [k: string]: unknown | undefined;
}
export interface Ruler {
  /**
   * Base URL of the Grafana instance.
   */
  external_url?: string;
  /**
   * Datasource UID for the dashboard.
   */
  datasource_uid?: string;
  /**
   * Labels to add to all alerts.
   */
  external_labels?: {
    [k: string]: string | number | boolean | undefined;
  };
  /**
   * The grpc_client block configures the gRPC client used to communicate between a client and server component in Loki.
   */
  ruler_client?: GrpcClient;
  /**
   * How frequently to evaluate rules.
   */
  evaluation_interval?: Duration;
  /**
   * How frequently to poll for rule changes.
   */
  poll_interval?: Duration;
  /**
   * Deprecated: Use -ruler-storage. CLI flags and their respective YAML config options instead.
   */
  storage?: {
    /**
     * Method to use for backend rule storage (configdb, azure, gcs, s3, swift, local, bos, cos)
     */
    type?: string;
    /**
     * Configures backend rule storage for Azure.
     */
    azure?: AzureStorageConfig;
    /**
     * Configures backend rule storage for AlibabaCloud Object Storage (OSS).
     */
    alibabacloud?: AlibabacloudStorageConfig;
    /**
     * Configures backend rule storage for GCS.
     */
    gcs?: GcsStorageConfig;
    /**
     * Configures backend rule storage for S3.
     */
    s3?: S3StorageConfig;
    /**
     * Configures backend rule storage for Baidu Object Storage (BOS).
     */
    bos?: BosStorageConfig;
    /**
     * Configures backend rule storage for Swift.
     */
    swift?: SwiftStorageConfig;
    /**
     * Configures backend rule storage for IBM Cloud Object Storage (COS).
     */
    cos?: CosStorageConfig;
    /**
     * Configures backend rule storage for a local file system directory.
     */
    local?: {
      /**
       * Directory to scan for rules
       */
      directory?: string;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * File path to store temporary rule files.
   */
  rule_path?: string;
  /**
   * Comma-separated list of Alertmanager URLs to send notifications to. Each Alertmanager URL is treated as a separate group in the configuration. Multiple Alertmanagers in HA per group can be supported by using DNS resolution via '-ruler.alertmanager-discovery'.
   */
  alertmanager_url?: string;
  /**
   * Use DNS SRV records to discover Alertmanager hosts.
   */
  enable_alertmanager_discovery?: boolean;
  /**
   * How long to wait between refreshing DNS resolutions of Alertmanager hosts.
   */
  alertmanager_refresh_interval?: Duration;
  /**
   * If enabled requests to Alertmanager will utilize the V2 API.
   */
  enable_alertmanager_v2?: boolean;
  /**
   * List of alert relabel configs.
   */
  alert_relabel_configs?:
    | {
        [k: string]: unknown | undefined;
      }[]
    | null;
  /**
   * Capacity of the queue for notifications to be sent to the Alertmanager. Default: 10000.
   */
  notification_queue_capacity?: number;
  /**
   * HTTP timeout duration when sending notifications to the Alertmanager.
   */
  notification_timeout?: Duration;
  alertmanager_client?: {
    /**
     * Path to the client certificate, which will be used for authenticating with the server. Also requires the key path to be configured.
     */
    tls_cert_path?: string;
    /**
     * Path to the key for the client certificate. Also requires the client certificate to be configured.
     */
    tls_key_path?: string;
    /**
     * Path to the CA certificates to validate server certificate against. If not set, the host's root CA certificates are used.
     */
    tls_ca_path?: string;
    /**
     * Override the expected name on the server certificate.
     */
    tls_server_name?: string;
    /**
     * Skip validating server certificate.
     */
    tls_insecure_skip_verify?: boolean;
    /**
     * Override the default cipher suite list (separated by commas). Allowed values:
     *
     * Secure Ciphers:
     * - TLS_AES_128_GCM_SHA256
     * - TLS_AES_256_GCM_SHA384
     * - TLS_CHACHA20_POLY1305_SHA256
     * - TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA
     * - TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA
     * - TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA
     * - TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA
     * - TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256
     * - TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384
     * - TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256
     * - TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384
     * - TLS_ECDHE_RSA_WITH_CHACHA20_POLY1305_SHA256
     * - TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305_SHA256
     *
     * Insecure Ciphers:
     * - TLS_RSA_WITH_RC4_128_SHA
     * - TLS_RSA_WITH_3DES_EDE_CBC_SHA
     * - TLS_RSA_WITH_AES_128_CBC_SHA
     * - TLS_RSA_WITH_AES_256_CBC_SHA
     * - TLS_RSA_WITH_AES_128_CBC_SHA256
     * - TLS_RSA_WITH_AES_128_GCM_SHA256
     * - TLS_RSA_WITH_AES_256_GCM_SHA384
     * - TLS_ECDHE_ECDSA_WITH_RC4_128_SHA
     * - TLS_ECDHE_RSA_WITH_RC4_128_SHA
     * - TLS_ECDHE_RSA_WITH_3DES_EDE_CBC_SHA
     * - TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256
     * - TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256
     *
     */
    tls_cipher_suites?: string;
    /**
     * Override the default minimum TLS version. Allowed values: VersionTLS10, VersionTLS11, VersionTLS12, VersionTLS13
     */
    tls_min_version?: string;
    /**
     * HTTP Basic authentication username. It overrides the username set in the URL (if any).
     */
    basic_auth_username?: string;
    /**
     * HTTP Basic authentication password. It overrides the password set in the URL (if any).
     */
    basic_auth_password?: string;
    /**
     * HTTP Header authorization type (default: Bearer).
     */
    type?: string;
    /**
     * HTTP Header authorization credentials.
     */
    credentials?: string;
    /**
     * HTTP Header authorization credentials file.
     */
    credentials_file?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Max time to tolerate outage for restoring "for" state of alert.
   */
  for_outage_tolerance?: Duration;
  /**
   * Minimum duration between alert and restored "for" state. This is maintained only for alerts with configured "for" time greater than the grace period.
   */
  for_grace_period?: Duration;
  /**
   * Minimum amount of time to wait before resending an alert to Alertmanager.
   */
  resend_delay?: Duration;
  /**
   * Distribute rule evaluation using ring backend.
   */
  enable_sharding?: boolean;
  /**
   * The sharding strategy to use. Supported values are: default, shuffle-sharding.
   */
  sharding_strategy?: string;
  /**
   * The sharding algorithm to use for deciding how rules & groups are sharded. Supported values are: by-group, by-rule.
   */
  sharding_algo?: string;
  /**
   * Time to spend searching for a pending ruler when shutting down.
   */
  search_pending_for?: Duration;
  /**
   * Ring used by Loki ruler. The CLI flags prefix for this block configuration is 'ruler.ring'.
   */
  ring?: {
    kvstore?: {
      /**
       * Backend storage to use for the ring. Supported values are: consul, etcd, inmemory, memberlist, multi.
       */
      store?: string;
      /**
       * The prefix for the keys in the store. Should end with a /.
       */
      prefix?: string;
      /**
       * Configuration for a Consul client. Only applies if the selected kvstore is consul.
       */
      consul?: Consul;
      /**
       * Configuration for an ETCD v3 client. Only applies if the selected kvstore is etcd.
       */
      etcd?: Etcd;
      multi?: {
        /**
         * Primary backend storage used by multi-client.
         */
        primary?: string;
        /**
         * Secondary backend storage used by multi-client.
         */
        secondary?: string;
        /**
         * Mirror writes to secondary store.
         */
        mirror_enabled?: boolean;
        /**
         * Timeout for storing value to secondary store.
         */
        mirror_timeout?: Duration;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * Interval between heartbeats sent to the ring. 0 = disabled.
     */
    heartbeat_period?: Duration;
    /**
     * The heartbeat timeout after which ruler ring members are considered unhealthy within the ring. 0 = never (timeout disabled).
     */
    heartbeat_timeout?: Duration;
    /**
     * Name of network interface to read addresses from.
     */
    instance_interface_names?: string[] | null;
    /**
     * The number of tokens the lifecycler will generate and put into the ring if it joined without transferring tokens from another lifecycler. Default: 128.
     */
    num_tokens?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * Period with which to attempt to flush rule groups.
   */
  flush_period?: Duration;
  /**
   * Enable the ruler API.
   */
  enable_api?: boolean;
  /**
   * Comma separated list of tenants whose rules this ruler can evaluate. If specified, only these tenants will be handled by ruler, otherwise this ruler can process rules from all tenants. Subject to sharding.
   */
  enabled_tenants?: string;
  /**
   * Comma separated list of tenants whose rules this ruler cannot evaluate. If specified, a ruler that would normally pick the specified tenant(s) for processing will ignore them instead. Subject to sharding.
   */
  disabled_tenants?: string;
  /**
   * Report the wall time for ruler queries to complete as a per user metric and as an info level log message.
   */
  query_stats_enabled?: boolean;
  /**
   * Disable the rule_group label on exported metrics.
   */
  disable_rule_group_label?: boolean;
  wal?: {
    /**
     * The directory in which to write tenant WAL files. Each tenant will have its own directory one level below this directory.
     */
    dir?: string;
    /**
     * Frequency with which to run the WAL truncation process.
     */
    truncate_frequency?: Duration;
    /**
     * Minimum age that samples must exist in the WAL before being truncated.
     */
    min_age?: Duration;
    /**
     * Maximum age that samples must exist in the WAL before being truncated.
     */
    max_age?: Duration;
    [k: string]: unknown | undefined;
  };
  wal_cleaner?: {
    /**
     * The minimum age of a WAL to consider for cleaning.
     */
    min_age?: Duration;
    /**
     * How often to run the WAL cleaner. 0 = disabled.
     */
    period?: Duration;
    [k: string]: unknown | undefined;
  };
  /**
   * Remote-write configuration to send rule samples to a Prometheus remote-write endpoint.
   */
  remote_write?: RemoteWrite;
  /**
   * Configuration for rule evaluation.
   */
  evaluation?: {
    /**
     * The evaluation mode for the ruler. Can be either 'local' or 'remote'. If set to 'local', the ruler will evaluate rules locally. If set to 'remote', the ruler will evaluate rules remotely. If unset, the ruler will evaluate rules locally.
     */
    mode?: string;
    /**
     * Upper bound of random duration to wait before rule evaluation to avoid contention during concurrent execution of rules. Jitter is calculated consistently for a given rule. Set 0 to disable (default).
     */
    max_jitter?: Duration;
    query_frontend?: {
      /**
       * GRPC listen address of the query-frontend(s). Must be a DNS address (prefixed with dns:///) to enable client side load balancing.
       */
      address?: string;
      /**
       * Set to true if query-frontend connection requires TLS.
       */
      tls_enabled?: boolean;
      /**
       * The maximum amount of time to establish a connection. A value of 0 means default gRPC client connect timeout and backoff.
       */
      connect_timeout?: Duration;
      /**
       * Initial backoff delay after first connection failure. Only relevant if ConnectTimeout > 0.
       */
      connect_backoff_base_delay?: Duration;
      /**
       * Maximum backoff delay when establishing a connection. Only relevant if ConnectTimeout > 0.
       */
      connect_backoff_max_delay?: Duration;
      /**
       * After a duration of this time if the client doesn't see any activity it pings the server to see if the transport is still alive. This also determines the socket's TCP_USER_TIMEOUT together with keepalive-timeout.
       */
      keepalive_time?: Duration;
      /**
       * After having pinged for keepalive check, the client waits for a duration of this time and if no activity is seen even after that the connection is closed.
       */
      keepalive_timeout?: Duration;
      cluster_validation?: {
        /**
         * Primary cluster validation label.
         */
        label?: string;
        [k: string]: unknown | undefined;
      };
      /**
       * Path to the client certificate, which will be used for authenticating with the server. Also requires the key path to be configured.
       */
      tls_cert_path?: string;
      /**
       * Path to the key for the client certificate. Also requires the client certificate to be configured.
       */
      tls_key_path?: string;
      /**
       * Path to the CA certificates to validate server certificate against. If not set, the host's root CA certificates are used.
       */
      tls_ca_path?: string;
      /**
       * Override the expected name on the server certificate.
       */
      tls_server_name?: string;
      /**
       * Skip validating server certificate.
       */
      tls_insecure_skip_verify?: boolean;
      /**
       * Override the default cipher suite list (separated by commas). Allowed values:
       *
       * Secure Ciphers:
       * - TLS_AES_128_GCM_SHA256
       * - TLS_AES_256_GCM_SHA384
       * - TLS_CHACHA20_POLY1305_SHA256
       * - TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA
       * - TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA
       * - TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA
       * - TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA
       * - TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256
       * - TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384
       * - TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256
       * - TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384
       * - TLS_ECDHE_RSA_WITH_CHACHA20_POLY1305_SHA256
       * - TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305_SHA256
       *
       * Insecure Ciphers:
       * - TLS_RSA_WITH_RC4_128_SHA
       * - TLS_RSA_WITH_3DES_EDE_CBC_SHA
       * - TLS_RSA_WITH_AES_128_CBC_SHA
       * - TLS_RSA_WITH_AES_256_CBC_SHA
       * - TLS_RSA_WITH_AES_128_CBC_SHA256
       * - TLS_RSA_WITH_AES_128_GCM_SHA256
       * - TLS_RSA_WITH_AES_256_GCM_SHA384
       * - TLS_ECDHE_ECDSA_WITH_RC4_128_SHA
       * - TLS_ECDHE_RSA_WITH_RC4_128_SHA
       * - TLS_ECDHE_RSA_WITH_3DES_EDE_CBC_SHA
       * - TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256
       * - TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256
       *
       */
      tls_cipher_suites?: string;
      /**
       * Override the default minimum TLS version. Allowed values: VersionTLS10, VersionTLS11, VersionTLS12, VersionTLS13
       */
      tls_min_version?: string;
      /**
       * gRPC client max receive message size (bytes). Default: 104857600.
       */
      max_recv_msg_size?: number;
      /**
       * gRPC client max send message size (bytes). Default: 104857600.
       */
      max_send_msg_size?: number;
      /**
       * Use compression when sending messages. Supported values are: 'gzip', 'snappy' and '' (disable compression)
       */
      grpc_compression?: string;
      /**
       * Rate limit for gRPC client; 0 means disabled. Default: 0.
       */
      rate_limit?: number;
      /**
       * Rate limit burst for gRPC client. Default: 0.
       */
      rate_limit_burst?: number;
      /**
       * Enable backoff and retry when we hit rate limits.
       */
      backoff_on_ratelimits?: boolean;
      backoff_config?: {
        /**
         * Minimum delay when backing off.
         */
        min_period?: Duration;
        /**
         * Maximum delay when backing off.
         */
        max_period?: Duration;
        /**
         * Number of times to backoff and retry before failing. Default: 10.
         */
        max_retries?: number;
        [k: string]: unknown | undefined;
      };
      /**
       * Initial stream window size. Values less than the default are not supported and are ignored. Setting this to a value other than the default disables the BDP estimator. Default: 63KiB1023B.
       */
      initial_stream_window_size?: ByteSize;
      /**
       * Initial connection window size. Values less than the default are not supported and are ignored. Setting this to a value other than the default disables the BDP estimator. Default: 63KiB1023B.
       */
      initial_connection_window_size?: ByteSize;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface AzureStorageConfig {
  /**
   * Azure Cloud environment. Supported values are: AzureGlobal, AzureChinaCloud, AzureGermanCloud, AzureUSGovernment.
   */
  environment?: string;
  /**
   * Azure storage account name.
   */
  account_name?: string;
  /**
   * Azure storage account key.
   */
  account_key?: string;
  /**
   * If `connection-string` is set, the values of `account-name` and `endpoint-suffix` values will not be used. Use this method over `account-key` if you need to authenticate via a SAS token. Or if you use the Azurite emulator.
   */
  connection_string?: string;
  /**
   * Name of the storage account blob container used to store chunks. This container must be created before running cortex.
   */
  container_name?: string;
  /**
   * Azure active directory endpoint override. Use when the Azure SDK does not support your environment.
   */
  active_directory_endpoint?: string;
  /**
   * Azure storage endpoint suffix without schema. The storage account name will be prefixed to this value to create the FQDN.
   */
  endpoint_suffix?: string;
  /**
   * Use Managed Identity to authenticate to the Azure storage account.
   */
  use_managed_identity?: boolean;
  /**
   * Use Federated Token to authenticate to the Azure storage account.
   */
  use_federated_token?: boolean;
  /**
   * User assigned identity ID to authenticate to the Azure storage account.
   */
  user_assigned_id?: string;
  /**
   * Use Service Principal to authenticate through Azure OAuth.
   */
  use_service_principal?: boolean;
  /**
   * Azure Service Principal ID(GUID).
   */
  client_id?: string;
  /**
   * Azure Service Principal secret key.
   */
  client_secret?: string;
  /**
   * Azure Tenant ID is used to authenticate through Azure OAuth.
   */
  tenant_id?: string;
  /**
   * Chunk delimiter for blob ID to be used
   */
  chunk_delimiter?: string;
  /**
   * Preallocated buffer size for downloads. Default: 512000.
   */
  download_buffer_size?: number;
  /**
   * Preallocated buffer size for uploads. Default: 256000.
   */
  upload_buffer_size?: number;
  /**
   * Number of buffers used to used to upload a chunk. Default: 1.
   */
  upload_buffer_count?: number;
  /**
   * Timeout for requests made against azure blob storage.
   */
  request_timeout?: Duration;
  /**
   * Number of retries for a request which times out. Default: 5.
   */
  max_retries?: number;
  /**
   * Minimum time to wait before retrying a request.
   */
  min_retry_delay?: Duration;
  /**
   * Maximum time to wait before retrying a request.
   */
  max_retry_delay?: Duration;
  http_config?: {
    /**
     * Skip TLS certificate verification for Azure blob storage connections.
     */
    insecure_skip_verify?: boolean;
    /**
     * Path to a CA certificate file to trust for Azure blob storage TLS connections.
     */
    tls_ca_path?: string;
    /**
     * Path to the client certificate for mutual TLS with Azure blob storage.
     */
    tls_cert_path?: string;
    /**
     * Path to the client key for mutual TLS with Azure blob storage.
     */
    tls_key_path?: string;
    /**
     * Override the server name used in the TLS handshake with Azure blob storage.
     */
    tls_server_name?: string;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface AlibabacloudStorageConfig {
  /**
   * Name of OSS bucket.
   */
  bucket?: string;
  /**
   * oss Endpoint to connect to.
   */
  endpoint?: string;
  /**
   * Alibabacloud Region to use.
   */
  region?: string;
  /**
   * alibabacloud Access Key ID
   */
  access_key_id?: string;
  /**
   * alibabacloud Secret Access Key
   */
  secret_access_key?: string;
  /**
   * Specify the RAM role name of the ECS instance. ECS RAM role authentication is used only when neither access_key_id nor secret_access_key is configured and requires signature_version=v4. If not set, the role name will be automatically retrieved from the ECS instance metadata.
   */
  ram_role_name?: string;
  /**
   * Connection timeout in seconds. Default: 30.
   */
  conn_timeout_sec?: number;
  /**
   * Read/Write timeout in seconds. Default: 60.
   */
  read_write_timeout_sec?: number;
  /**
   * The signature version to use for authenticating against OSS. Supported values are: v1, v4. ECS RAM role authentication requires signature_version=v4.
   */
  signature_version?: string;
  [k: string]: unknown | undefined;
}
export interface GcsStorageConfig {
  /**
   * Name of GCS bucket. Please refer to https://cloud.google.com/docs/authentication/production for more information about how to configure authentication.
   */
  bucket_name?: string;
  /**
   * Custom GCS endpoint URL.
   */
  endpoint?: string;
  /**
   * Service account key content in JSON format, refer to https://cloud.google.com/iam/docs/creating-managing-service-account-keys for creation.
   */
  service_account?: string;
  /**
   * The size of the buffer that GCS client for each PUT request. 0 to disable buffering. Default: 0.
   */
  chunk_buffer_size?: number;
  /**
   * The duration after which the requests to GCS should be timed out.
   */
  request_timeout?: Duration;
  /**
   * Enable OpenCensus (OC) instrumentation for all requests.
   */
  enable_opencensus?: boolean;
  /**
   * Enable HTTP2 connections.
   */
  enable_http2?: boolean;
  /**
   * Enable automatic retries of failed idempotent requests.
   */
  enable_retries?: boolean;
  [k: string]: unknown | undefined;
}
export interface S3StorageConfig {
  /**
   * S3 endpoint URL with escaped Key and Secret encoded. If only region is specified as a host, proper endpoint will be deduced. Use inmemory:///<bucket-name> to use a mock in-memory implementation.
   */
  s3?: string;
  /**
   * Set this to `true` to force the request to use path-style addressing.
   */
  s3forcepathstyle?: boolean;
  /**
   * Comma separated list of bucket names to evenly distribute chunks over. Overrides any buckets specified in s3.url flag
   */
  bucketnames?: string;
  /**
   * S3 Endpoint to connect to.
   */
  endpoint?: string;
  /**
   * AWS region to use.
   */
  region?: string;
  /**
   * AWS Access Key ID
   */
  access_key_id?: string;
  /**
   * AWS Secret Access Key
   */
  secret_access_key?: string;
  /**
   * AWS Session Token
   */
  session_token?: string;
  /**
   * Disable https on s3 connection.
   */
  insecure?: boolean;
  /**
   * Delimiter used to replace the default delimiter ':' in chunk IDs when storing chunks. This is mainly intended when you run a MinIO instance on a Windows machine. You must not change this value during operations, otherwise you may not be able to read existing chunks from object storage.
   */
  chunk_delimiter?: string;
  http_config?: {
    /**
     * Timeout specifies a time limit for requests made by s3 Client.
     */
    timeout?: Duration;
    /**
     * The maximum amount of time an idle connection will be held open.
     */
    idle_conn_timeout?: Duration;
    /**
     * If non-zero, specifies the amount of time to wait for a server's response headers after fully writing the request.
     */
    response_header_timeout?: Duration;
    /**
     * Set to true to skip verifying the certificate chain and hostname.
     */
    insecure_skip_verify?: boolean;
    /**
     * Path to the trusted CA file that signed the SSL certificate of the S3 endpoint.
     */
    ca_file?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * The signature version to use for authenticating against S3. Supported values are: v4.
   */
  signature_version?: string;
  /**
   * The S3 storage class which objects will use. Supported values are: GLACIER, DEEP_ARCHIVE, GLACIER_IR, INTELLIGENT_TIERING, ONEZONE_IA, OUTPOSTS, REDUCED_REDUNDANCY, STANDARD, STANDARD_IA.
   */
  storage_class?: string;
  sse?: {
    /**
     * Enable AWS Server Side Encryption. Supported values: SSE-KMS, SSE-S3.
     */
    type?: string;
    /**
     * KMS Key ID used to encrypt objects in S3
     */
    kms_key_id?: string;
    /**
     * KMS Encryption Context used for object encryption. It expects JSON formatted string.
     */
    kms_encryption_context?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Configures back off when S3 get Object.
   */
  backoff_config?: {
    /**
     * Minimum backoff time when s3 get Object
     */
    min_period?: Duration;
    /**
     * Maximum backoff time when s3 get Object
     */
    max_period?: Duration;
    /**
     * Maximum number of times to retry when s3 get Object. Default: 5.
     */
    max_retries?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * Disable forcing S3 dualstack endpoint usage.
   */
  disable_dualstack?: boolean;
  [k: string]: unknown | undefined;
}
export interface BosStorageConfig {
  /**
   * Name of BOS bucket.
   */
  bucket_name?: string;
  /**
   * BOS endpoint to connect to.
   */
  endpoint?: string;
  /**
   * Baidu Cloud Engine (BCE) Access Key ID.
   */
  access_key_id?: string;
  /**
   * Baidu Cloud Engine (BCE) Secret Access Key.
   */
  secret_access_key?: string;
  [k: string]: unknown | undefined;
}
export interface SwiftStorageConfig {
  /**
   * OpenStack Swift authentication API version. 0 to autodetect. Default: 0.
   */
  auth_version?: number;
  /**
   * OpenStack Swift authentication URL
   */
  auth_url?: string;
  /**
   * Set this to true to use the internal OpenStack Swift endpoint URL
   */
  internal?: boolean;
  /**
   * OpenStack Swift username.
   */
  username?: string;
  /**
   * OpenStack Swift user's domain name.
   */
  user_domain_name?: string;
  /**
   * OpenStack Swift user's domain ID.
   */
  user_domain_id?: string;
  /**
   * OpenStack Swift user ID.
   */
  user_id?: string;
  /**
   * OpenStack Swift API key.
   */
  password?: string;
  /**
   * OpenStack Swift user's domain ID.
   */
  domain_id?: string;
  /**
   * OpenStack Swift user's domain name.
   */
  domain_name?: string;
  /**
   * OpenStack Swift project ID (v2,v3 auth only).
   */
  project_id?: string;
  /**
   * OpenStack Swift project name (v2,v3 auth only).
   */
  project_name?: string;
  /**
   * ID of the OpenStack Swift project's domain (v3 auth only), only needed if it differs the from user domain.
   */
  project_domain_id?: string;
  /**
   * Name of the OpenStack Swift project's domain (v3 auth only), only needed if it differs from the user domain.
   */
  project_domain_name?: string;
  /**
   * OpenStack Swift Region to use (v2,v3 auth only).
   */
  region_name?: string;
  /**
   * Name of the OpenStack Swift container to put chunks in.
   */
  container_name?: string;
  /**
   * Max retries on requests error. Default: 3.
   */
  max_retries?: number;
  /**
   * Time after which a connection attempt is aborted.
   */
  connect_timeout?: Duration;
  /**
   * Time after which an idle request is aborted. The timeout watchdog is reset each time some data is received, so the timeout triggers after X time no data is received on a request.
   */
  request_timeout?: Duration;
  http?: {
    /**
     * Path to the CA certificates to validate server certificate against. If not set, the host's root CA certificates are used.
     */
    tls_ca_path?: string;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface CosStorageConfig {
  /**
   * Set this to `true` to force the request to use path-style addressing.
   */
  forcepathstyle?: boolean;
  /**
   * Comma separated list of bucket names to evenly distribute chunks over.
   */
  bucketnames?: string;
  /**
   * COS Endpoint to connect to.
   */
  endpoint?: string;
  /**
   * COS region to use.
   */
  region?: string;
  /**
   * COS HMAC Access Key ID.
   */
  access_key_id?: string;
  /**
   * COS HMAC Secret Access Key.
   */
  secret_access_key?: string;
  http_config?: {
    /**
     * The maximum amount of time an idle connection will be held open.
     */
    idle_conn_timeout?: Duration;
    /**
     * If non-zero, specifies the amount of time to wait for a server's response headers after fully writing the request.
     */
    response_header_timeout?: Duration;
    [k: string]: unknown | undefined;
  };
  /**
   * Configures back off when cos get Object.
   */
  backoff_config?: {
    /**
     * Minimum backoff time when cos get Object.
     */
    min_period?: Duration;
    /**
     * Maximum backoff time when cos get Object.
     */
    max_period?: Duration;
    /**
     * Maximum number of times to retry when cos get Object. Default: 5.
     */
    max_retries?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * IAM API key to access COS.
   */
  api_key?: string;
  /**
   * COS service instance id to use.
   */
  service_instance_id?: string;
  /**
   * IAM Auth Endpoint for authentication.
   */
  auth_endpoint?: string;
  /**
   * Compute resource token file path.
   */
  cr_token_file_path?: string;
  /**
   * Name of the trusted profile.
   */
  trusted_profile_name?: string;
  /**
   * ID of the trusted profile.
   */
  trusted_profile_id?: string;
  [k: string]: unknown | undefined;
}
export interface RemoteWrite {
  /**
   * Deprecated: Use 'clients' instead. Configure remote write client.
   */
  client?: RemoteWrite;
  /**
   * Configure remote write clients. A map with remote client id as key.
   */
  clients?: {
    /**
     * Remote-write configuration to send rule samples to a Prometheus remote-write endpoint.
     */
    [k: string]: RemoteWrite | undefined;
  };
  /**
   * Enable remote-write functionality.
   */
  enabled?: boolean;
  /**
   * Minimum period to wait between refreshing remote-write reconfigurations. This should be greater than or equivalent to -limits.per-user-override-period.
   */
  config_refresh_period?: Duration;
  /**
   * Add X-Scope-OrgID header in remote write requests.
   */
  add_org_id_header?: boolean;
  [k: string]: unknown | undefined;
}
export interface IngesterClient {
  /**
   * Configures how connections are pooled.
   */
  pool_config?: {
    /**
     * How frequently to clean up clients for ingesters that have gone away.
     */
    client_cleanup_period?: Duration;
    /**
     * Run a health check on each ingester client during periodic cleanup.
     */
    health_check_ingesters?: boolean;
    /**
     * How quickly a dead client will be removed after it has been detected to disappear. Set this to a value to allow time for a secondary health check to recover the missing client.
     */
    remote_timeout?: Duration;
    [k: string]: unknown | undefined;
  };
  /**
   * The remote request timeout on the client side.
   */
  remote_timeout?: Duration;
  /**
   * Configures how the gRPC connection to ingesters work as a client.
   */
  grpc_client_config?: GrpcClient;
  [k: string]: unknown | undefined;
}
export interface Ingester {
  /**
   * Configures how the lifecycle of the ingester will operate and where it will register for discovery.
   */
  lifecycler?: {
    ring?: {
      kvstore?: {
        /**
         * Backend storage to use for the ring. Supported values are: consul, etcd, inmemory, memberlist, multi.
         */
        store?: string;
        /**
         * The prefix for the keys in the store. Should end with a /.
         */
        prefix?: string;
        /**
         * Configuration for a Consul client. Only applies if the selected kvstore is consul.
         */
        consul?: Consul;
        /**
         * Configuration for an ETCD v3 client. Only applies if the selected kvstore is etcd.
         */
        etcd?: Etcd;
        multi?: {
          /**
           * Primary backend storage used by multi-client.
           */
          primary?: string;
          /**
           * Secondary backend storage used by multi-client.
           */
          secondary?: string;
          /**
           * Mirror writes to secondary store.
           */
          mirror_enabled?: boolean;
          /**
           * Timeout for storing value to secondary store.
           */
          mirror_timeout?: Duration;
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
      /**
       * The heartbeat timeout after which ingesters are skipped for reads/writes. 0 = never (timeout disabled).
       */
      heartbeat_timeout?: Duration;
      /**
       * The number of ingesters to write to and read from. Default: 3.
       */
      replication_factor?: number;
      /**
       * True to enable the zone-awareness and replicate ingested samples across different availability zones.
       */
      zone_awareness_enabled?: boolean;
      /**
       * Comma-separated list of zones to exclude from the ring. Instances in excluded zones will be filtered out from the ring.
       */
      excluded_zones?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * Number of tokens for each ingester. Default: 128.
     */
    num_tokens?: number;
    /**
     * Period at which to heartbeat to consul. 0 = disabled.
     */
    heartbeat_period?: Duration;
    /**
     * Heartbeat timeout after which instance is assumed to be unhealthy. 0 = disabled.
     */
    heartbeat_timeout?: Duration;
    /**
     * Observe tokens after generating to resolve collisions. Useful when using gossiping ring.
     */
    observe_period?: Duration;
    /**
     * Period to wait for a claim from another member; will join automatically after this.
     */
    join_after?: Duration;
    /**
     * Minimum duration to wait after the internal readiness checks have passed but before succeeding the readiness endpoint. This is used to slowdown deployment controllers (eg. Kubernetes) after an instance is ready and before they proceed with a rolling update, to give the rest of the cluster instances enough time to receive ring updates.
     */
    min_ready_duration?: Duration;
    /**
     * Name of network interface to read address from.
     */
    interface_names?: string[] | null;
    /**
     * Enable IPv6 support. Required to make use of IP addresses from IPv6 interfaces.
     */
    enable_inet6?: boolean;
    /**
     * Duration to sleep for before exiting, to ensure metrics are scraped.
     */
    final_sleep?: Duration;
    /**
     * File path where tokens are stored. If empty, tokens are not stored at shutdown and restored at startup.
     */
    tokens_file_path?: string;
    /**
     * The availability zone where this instance is running.
     */
    availability_zone?: string;
    /**
     * Unregister from the ring upon clean shutdown. It can be useful to disable for rolling restarts with consistent naming in conjunction with -distributor.extend-writes=false.
     */
    unregister_on_shutdown?: boolean;
    /**
     * When enabled the readiness probe succeeds only after all instances are ACTIVE and healthy in the ring, otherwise only the instance itself is checked. This option should be disabled if in your cluster multiple instances can be rolled out simultaneously, otherwise rolling updates may be slowed down.
     */
    readiness_check_ring_health?: boolean;
    /**
     * IP address to advertise in the ring.
     */
    address?: string;
    /**
     * port to advertise in consul (defaults to server.grpc-listen-port). Default: 0.
     */
    port?: number;
    /**
     * ID to register in the ring.
     */
    id?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * How many flushes can happen concurrently from each stream. Default: 32.
   */
  concurrent_flushes?: number;
  /**
   * How often should the ingester see if there are any blocks to flush. The first flush check is delayed by a random time up to 0.8x the flush check period. Additionally, there is +/- 1% jitter added to the interval.
   */
  flush_check_period?: Duration;
  flush_op_backoff?: {
    /**
     * Minimum backoff period when a flush fails. Each concurrent flush has its own backoff, see `ingester.concurrent-flushes`.
     */
    min_period?: Duration;
    /**
     * Maximum backoff period when a flush fails. Each concurrent flush has its own backoff, see `ingester.concurrent-flushes`.
     */
    max_period?: Duration;
    /**
     * Maximum retries for failed flushes. Default: 10.
     */
    max_retries?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * The timeout before a flush is cancelled.
   */
  flush_op_timeout?: Duration;
  /**
   * How long chunks should be retained in-memory after they've been flushed.
   */
  chunk_retain_period?: Duration;
  /**
   * How long chunks should sit in-memory with no updates before being flushed if they don't hit the max block size. This means that half-empty chunks will still be flushed after a certain period as long as they receive no further activity.
   */
  chunk_idle_period?: Duration;
  /**
   * The targeted _uncompressed_ size in bytes of a chunk block When this threshold is exceeded the head block will be cut and compressed inside the chunk. Default: 262144.
   */
  chunk_block_size?: number;
  /**
   * A target _compressed_ size in bytes for chunks. This is a desired size not an exact size, chunks may be slightly bigger or significantly smaller if they get flushed for other reasons (e.g. chunk_idle_period). A value of 0 creates chunks with a fixed 10 blocks, a non zero value will create chunks with a variable number of blocks to meet the target size. Default: 1572864.
   */
  chunk_target_size?: number;
  /**
   * The algorithm to use for compressing chunk. (none, gzip, lz4-64k, snappy, lz4-256k, lz4-1M, lz4, flate, zstd)
   */
  chunk_encoding?: string;
  /**
   * The maximum duration of a timeseries chunk in memory. If a timeseries runs for longer than this, the current chunk will be flushed to the store and a new chunk created.
   */
  max_chunk_age?: Duration;
  /**
   * Forget about ingesters having heartbeat timestamps older than `ring.kvstore.heartbeat_timeout`. This is equivalent to clicking on the `/ring` `forget` button in the UI: the ingester is removed from the ring. This is a useful setting when you are sure that an unhealthy node won't return. An example is when not using stateful sets or the equivalent. Use `memberlist.rejoin_interval` > 0 to handle network partition cases when using a memberlist.
   */
  autoforget_unhealthy?: boolean;
  /**
   * Parameters used to synchronize ingesters to cut chunks at the same moment. Sync period is used to roll over incoming entry to a new chunk. If chunk's utilization isn't high enough (eg. less than 50% when sync_min_utilization is set to 0.5), then this chunk rollover doesn't happen.
   */
  sync_period?: Duration;
  /**
   * Minimum utilization of chunk when doing synchronization. Default: 0.1.
   */
  sync_min_utilization?: number;
  /**
   * The maximum number of errors a stream will report to the user when a push fails. 0 to make unlimited. Default: 10.
   */
  max_returned_stream_errors?: number;
  /**
   * How far back should an ingester be allowed to query the store for data, for use only with boltdb-shipper/tsdb index and filesystem object store. -1 for infinite.
   */
  query_store_max_look_back_period?: Duration;
  /**
   * The ingester WAL (Write Ahead Log) records incoming logs and stores them on the local file systems in order to guarantee persistence of acknowledged data in the event of a process crash.
   */
  wal?: {
    /**
     * Enable writing of ingested data into WAL.
     */
    enabled?: boolean;
    /**
     * Directory where the WAL data is stored and/or recovered from.
     */
    dir?: string;
    /**
     * Interval at which checkpoints should be created.
     */
    checkpoint_duration?: Duration;
    /**
     * When WAL is enabled, should chunks be flushed to long-term storage on shutdown.
     */
    flush_on_shutdown?: boolean;
    /**
     * Maximum memory size the WAL may use during replay. After hitting this, it will flush data to storage before continuing. A unit suffix (KB, MB, GB) may be applied. Default: 4GB.
     */
    replay_memory_ceiling?: ByteSize;
    /**
     * Threshold for disk usage (0.0 to 1.0) at which the WAL will throttle incoming writes. Set to 0 to disable throttling. Default: 0.9.
     */
    disk_full_threshold?: number;
    /**
     * Write WAL records as V4, which store the Kafka record timestamp. Older versions can't replay them. When disabled, records are written as V3 and V4 timestamps are ignored on replay.
     */
    record_v4_enabled?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Shard factor used in the ingesters for the in process reverse index. This MUST be evenly divisible by ALL schema shard factors or Loki will not start. Default: 32.
   */
  index_shards?: number;
  /**
   * Maximum number of dropped streams to keep in memory during tailing. Default: 10.
   */
  max_dropped_streams?: number;
  /**
   * Path where the shutdown marker file is stored. If not set and common.path_prefix is set then common.path_prefix will be used.
   */
  shutdown_marker_path?: string;
  /**
   * Accept GET requests on the /flush and /ingester/shutdown endpoints. Both endpoints change the ingester's state, so a GET request, for example from a crawler or a read-only client, can flush or shut down the ingester. Set to false to accept only POST requests. Kubernetes httpGet lifecycle hooks send GET requests and need this option enabled.
   */
  get_request_for_flush_and_shutdown_enabled?: boolean;
  /**
   * Interval at which the ingester ownedStreamService checks for changes in the ring to recalculate owned streams.
   */
  owned_streams_check_interval?: Duration;
  /**
   * Deprecated: use the per-tenant limit delegate_stream_limits_enabled instead. It provides the default for that limit, so the ingester skips stream count limit checks for all tenants that do not set the per-tenant limit, delegating them entirely to the ingest-limits service. Requires ingest-limits service to be enabled.
   */
  delegate_stream_limits_enabled?: boolean;
  kafka_ingestion?: {
    /**
     * Whether the kafka ingester is enabled.
     */
    enabled?: boolean;
    partition_ring?: {
      /**
       * The key-value store used to share the hash ring across multiple instances. This option needs be set on ingesters, distributors, queriers, and rulers when running in microservices mode.
       */
      kvstore?: {
        /**
         * Backend storage to use for the ring. Supported values are: consul, etcd, inmemory, memberlist, multi.
         */
        store?: string;
        /**
         * The prefix for the keys in the store. Should end with a /.
         */
        prefix?: string;
        /**
         * Configuration for a Consul client. Only applies if the selected kvstore is consul. ingester.partition-ring
         */
        consul?: Consul;
        /**
         * Configuration for an ETCD v3 client. Only applies if the selected kvstore is etcd. ingester.partition-ring
         */
        etcd?: Etcd;
        multi?: {
          /**
           * Primary backend storage used by multi-client.
           */
          primary?: string;
          /**
           * Secondary backend storage used by multi-client.
           */
          secondary?: string;
          /**
           * Mirror writes to the secondary store.
           */
          mirror_enabled?: boolean;
          /**
           * Timeout for storing a value to the secondary store.
           */
          mirror_timeout?: Duration;
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
      /**
       * Minimum number of owners to wait before a PENDING partition gets switched to ACTIVE. Default: 1.
       */
      min_partition_owners_count?: number;
      /**
       * How long the minimum number of owners are enforced before a PENDING partition gets switched to ACTIVE.
       */
      min_partition_owners_duration?: Duration;
      /**
       * How long to wait before an INACTIVE partition is eligible for deletion. The partition is deleted only if it has been in INACTIVE state for at least the configured duration and it has no owners registered. A value of 0 disables partitions deletion.
       */
      delete_inactive_partition_after?: Duration;
      /**
       * Experimental: The size of the cache used for shuffle sharding. If zero or negative, an unbounded cache is used. If positive, an LRU cache with the specified size is used. Default: 0.
       */
      shuffle_shard_cache_size?: number;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface HttpClientConfig {
  basic_auth?: {
    username?: string;
    username_file?: string;
    username_ref?: string;
    password?: string;
    password_file?: string;
    password_ref?: string;
    [k: string]: unknown | undefined;
  };
  authorization?: {
    type?: string;
    credentials?: string;
    credentials_file?: string;
    credentials_ref?: string;
    [k: string]: unknown | undefined;
  };
  oauth2?: {
    client_id?: string;
    client_secret?: string;
    client_secret_file?: string;
    client_secret_ref?: string;
    client_certificate_key_id?: string;
    client_certificate_key?: string;
    client_certificate_key_file?: string;
    client_certificate_key_ref?: string;
    grant_type?: string;
    signature_algorithm?: string;
    iss?: string;
    audience?: string;
    claims?: {
      [k: string]: unknown | undefined;
    };
    scopes?: string[] | null;
    token_url?: string;
    endpoint_params?: {
      [k: string]: string | undefined;
    };
    tls_config?: {
      ca?: string;
      cert?: string;
      key?: string;
      ca_file?: string;
      cert_file?: string;
      key_file?: string;
      ca_ref?: string;
      cert_ref?: string;
      key_ref?: string;
      server_name?: string;
      insecure_skip_verify?: boolean;
      min_version?: number;
      max_version?: number;
      [k: string]: unknown | undefined;
    };
    proxy_url?: {
      url?: string;
      [k: string]: unknown | undefined;
    };
    no_proxy?: string;
    proxy_from_environment?: boolean;
    proxy_connect_header?: {
      [k: string]: string[] | null | undefined;
    };
    [k: string]: unknown | undefined;
  };
  bearer_token?: string;
  bearer_token_file?: string;
  tls_config?: {
    ca?: string;
    cert?: string;
    key?: string;
    ca_file?: string;
    cert_file?: string;
    key_file?: string;
    ca_ref?: string;
    cert_ref?: string;
    key_ref?: string;
    server_name?: string;
    insecure_skip_verify?: boolean;
    min_version?: number;
    max_version?: number;
    [k: string]: unknown | undefined;
  };
  follow_redirects?: boolean;
  enable_http2?: boolean;
  proxy_url?: {
    url?: string;
    [k: string]: unknown | undefined;
  };
  no_proxy?: string;
  proxy_from_environment?: boolean;
  proxy_connect_header?: {
    [k: string]: string[] | null | undefined;
  };
  http_headers?: {
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface IndexGateway {
  /**
   * Defines in which mode the index gateway server will operate (default to 'simple'). It supports two modes:
   * - 'simple': an index gateway server instance is responsible for handling, storing and returning requests for all indices for all tenants.
   * - 'ring': an index gateway server instance is responsible for a subset of tenants instead of all tenants.
   */
  mode?: string;
  /**
   * In simple mode, wait for runtime configuration to load, then preload indexes selected by the common and per-tenant query readiness settings before reporting ready. Retry failed preloads while the gateway is starting.
   */
  wait_for_index_preload?: boolean;
  /**
   * Defines the ring to be used by the index gateway servers and clients in case the servers are configured to run in 'ring' mode. In case this isn't configured, this block supports inheriting configuration from the common ring section.
   */
  ring?: {
    kvstore?: {
      /**
       * Backend storage to use for the ring. Supported values are: consul, etcd, inmemory, memberlist, multi.
       */
      store?: string;
      /**
       * The prefix for the keys in the store. Should end with a /.
       */
      prefix?: string;
      /**
       * Configuration for a Consul client. Only applies if the selected kvstore is consul.
       */
      consul?: Consul;
      /**
       * Configuration for an ETCD v3 client. Only applies if the selected kvstore is etcd.
       */
      etcd?: Etcd;
      multi?: {
        /**
         * Primary backend storage used by multi-client.
         */
        primary?: string;
        /**
         * Secondary backend storage used by multi-client.
         */
        secondary?: string;
        /**
         * Mirror writes to secondary store.
         */
        mirror_enabled?: boolean;
        /**
         * Timeout for storing value to secondary store.
         */
        mirror_timeout?: Duration;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * Period at which to heartbeat to the ring. 0 = disabled.
     */
    heartbeat_period?: Duration;
    /**
     * The heartbeat timeout after which compactors are considered unhealthy within the ring. 0 = never (timeout disabled).
     */
    heartbeat_timeout?: Duration;
    /**
     * File path where tokens are stored. If empty, tokens are not stored at shutdown and restored at startup.
     */
    tokens_file_path?: string;
    /**
     * True to enable zone-awareness and replicate blocks across different availability zones.
     */
    zone_awareness_enabled?: boolean;
    num_tokens?: unknown;
    /**
     * Deprecated: How many index gateway instances are assigned to each tenant. Use -index-gateway.shard-size instead. The shard size is also a per-tenant setting. Default: 3.
     */
    replication_factor?: number;
    /**
     * Instance ID to register in the ring.
     */
    instance_id?: string;
    /**
     * Name of network interface to read address from.
     */
    instance_interface_names?: string[] | null;
    /**
     * Port to advertise in the ring (defaults to server.grpc-listen-port). Default: 0.
     */
    instance_port?: number;
    /**
     * IP address to advertise in the ring.
     */
    instance_addr?: string;
    /**
     * The availability zone where this instance is running. Required if zone-awareness is enabled.
     */
    instance_availability_zone?: string;
    /**
     * Enable using a IPv6 instance address.
     */
    instance_enable_ipv6?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Experimental: Maximum number of index gateway RPCs that can execute concurrently. When the limit is reached, additional requests wait up to -index-gateway.max-concurrent-queue-timeout for a free slot. If no slot becomes free in that time, the index gateway rejects the request with an HTTP 503 status. Clients retry the request against another index gateway replica. 0 disables admission control. A recommended starting value when enabling this setting is 200. Default: 0.
   */
  max_concurrent?: number;
  /**
   * Experimental: Maximum time a request waits for a free slot when the index gateway is already executing -index-gateway.max-concurrent requests. If no slot becomes free in that time, the index gateway rejects the request. Bursts shorter than this timeout are absorbed without errors. Clients retry rejected requests against other replicas. When every replica is saturated, a request can wait up to this long per replica, so prefer a low value. 0 means requests wait indefinitely, bounded only by the request's own timeout. Only used when -index-gateway.max-concurrent is greater than 0.
   */
  max_concurrent_queue_timeout?: Duration;
  [k: string]: unknown | undefined;
}
export interface BloomBuild {
  /**
   * Flag to enable or disable the usage of the bloom-planner and bloom-builder components.
   */
  enabled?: boolean;
  planner?: {
    /**
     * Interval at which to re-run the bloom creation planning.
     */
    planning_interval?: Duration;
    /**
     * Newest day-table offset (from today, inclusive) to build blooms for. 0 start building from today, 1 from yesterday and so on. Increase to lower cost by not re-writing data to object storage too frequently since recent data changes more often at the cost of not having blooms available as quickly. Default: 0.
     */
    min_table_offset?: number;
    /**
     * Oldest day-table offset (from today, inclusive) to build blooms for. 1 till yesterday, 2 till day before yesterday and so on. This can be used to lower cost by not trying to build blooms for older data which doesn't change. This can be optimized by aligning it with the maximum `reject_old_samples_max_age` setting of any tenant. Default: 1.
     */
    max_table_offset?: number;
    retention?: {
      /**
       * Enable bloom retention.
       */
      enabled?: boolean;
      [k: string]: unknown | undefined;
    };
    queue?: {
      /**
       * Maximum number of tasks to queue per tenant. Default: 30000.
       */
      max_queued_tasks_per_tenant?: number;
      /**
       * Whether to store tasks on disk.
       */
      store_tasks_on_disk?: boolean;
      /**
       * Directory to store tasks on disk.
       */
      tasks_disk_directory?: string;
      /**
       * Whether to clean the tasks directory on startup.
       */
      clean_tasks_directory?: boolean;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  builder?: {
    /**
     * The grpc_client block configures the gRPC client used to communicate between a client and server component in Loki. bloom-build.builder.grpc
     */
    grpc_config?: GrpcClient;
    /**
     * Hostname (and port) of the bloom planner
     */
    planner_address?: string;
    backoff_config?: {
      /**
       * Minimum delay when backing off.
       */
      min_period?: Duration;
      /**
       * Maximum delay when backing off.
       */
      max_period?: Duration;
      /**
       * Number of times to backoff and retry before failing. Default: 10.
       */
      max_retries?: number;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface BloomCompactor {
  /**
   * Defines the ring to be used by the bloom-compactor servers. In case this isn't configured, this block supports inheriting configuration from the common ring section.
   */
  ring?: {
    kvstore?: {
      /**
       * Backend storage to use for the ring. Supported values are: consul, etcd, inmemory, memberlist, multi.
       */
      store?: string;
      /**
       * The prefix for the keys in the store. Should end with a /.
       */
      prefix?: string;
      /**
       * Configuration for a Consul client. Only applies if the selected kvstore is consul.
       */
      consul?: Consul;
      /**
       * Configuration for an ETCD v3 client. Only applies if the selected kvstore is etcd.
       */
      etcd?: Etcd;
      multi?: {
        /**
         * Primary backend storage used by multi-client.
         */
        primary?: string;
        /**
         * Secondary backend storage used by multi-client.
         */
        secondary?: string;
        /**
         * Mirror writes to secondary store.
         */
        mirror_enabled?: boolean;
        /**
         * Timeout for storing value to secondary store.
         */
        mirror_timeout?: string;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * Period at which to heartbeat to the ring. 0 = disabled.
     */
    heartbeat_period?: string;
    /**
     * The heartbeat timeout after which compactors are considered unhealthy within the ring. 0 = never (timeout disabled).
     */
    heartbeat_timeout?: string;
    /**
     * File path where tokens are stored. If empty, tokens are not stored at shutdown and restored at startup.
     */
    tokens_file_path?: string;
    /**
     * True to enable zone-awareness and replicate blocks across different availability zones.
     */
    zone_awareness_enabled?: boolean;
    /**
     * Number of tokens to use in the ring per compactor. Higher number of tokens will result in more and smaller files (metas and blocks.). Default: 10.
     */
    num_tokens?: number;
    replication_factor?: unknown;
    /**
     * Instance ID to register in the ring.
     */
    instance_id?: string;
    /**
     * Name of network interface to read address from.
     */
    instance_interface_names?: string[] | null;
    /**
     * Port to advertise in the ring (defaults to server.grpc-listen-port). Default: 0.
     */
    instance_port?: number;
    /**
     * IP address to advertise in the ring.
     */
    instance_addr?: string;
    /**
     * The availability zone where this instance is running. Required if zone-awareness is enabled.
     */
    instance_availability_zone?: string;
    /**
     * Enable using a IPv6 instance address.
     */
    instance_enable_ipv6?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Flag to enable or disable the usage of the bloom-compactor component.
   */
  enabled?: boolean;
  /**
   * Interval at which to re-run the compaction operation.
   */
  compaction_interval?: string;
  /**
   * Newest day-table offset (from today, inclusive) to compact. Increase to lower cost by not re-writing data to object storage too frequently since recent data changes more often at the cost of not having blooms available as quickly. Default: 1.
   */
  min_table_offset?: number;
  /**
   * Oldest day-table offset (from today, inclusive) to compact. This can be used to lower cost by not trying to compact older data which doesn't change. This can be optimized by aligning it with the maximum `reject_old_samples_max_age` setting of any tenant. Default: 2.
   */
  max_table_offset?: number;
  /**
   * Number of workers to run in parallel for compaction. Default: 1.
   */
  worker_parallelism?: number;
  /**
   * Minimum backoff time between retries.
   */
  compaction_retries_min_backoff?: string;
  /**
   * Maximum backoff time between retries.
   */
  compaction_retries_max_backoff?: string;
  /**
   * Number of retries to perform when compaction fails. Default: 3.
   */
  compaction_retries?: number;
  /**
   * Maximum number of tables to compact in parallel. While increasing this value, please make sure compactor has enough disk space allocated to be able to store and compact as many tables. Default: 1.
   */
  max_compaction_parallelism?: number;
  retention?: {
    /**
     * Enable bloom retention.
     */
    enabled?: boolean;
    /**
     * Max lookback days for retention. Default: 365.
     */
    max_lookback_days?: number;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface BloomGateway {
  /**
   * Flag to enable or disable the bloom gateway component globally.
   */
  enabled?: boolean;
  client?: {
    /**
     * Configures the behavior of the connection pool.
     */
    pool_config?: {
      /**
       * How frequently to clean up clients for servers that have gone away or are unhealthy.
       */
      check_interval?: Duration;
      /**
       * Run a health check on each server during periodic cleanup.
       */
      enable_health_check?: boolean;
      /**
       * Timeout for the health check if health check is enabled.
       */
      health_check_timeout?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * The grpc_client block configures the gRPC client used to communicate between a client and server component in Loki.
     */
    grpc_client_config?: GrpcClient;
    results_cache?: {
      /**
       * The cache_config block configures the cache backend for a specific Loki component.
       */
      cache?: CacheConfig;
      /**
       * Use compression in cache. The default is an empty value '', which disables compression. Supported values are: 'snappy' and ''.
       */
      compression?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * Flag to control whether to cache bloom gateway client requests/responses.
     */
    cache_results?: boolean;
    /**
     * Comma separated addresses list in DNS Service Discovery format: https://grafana.com/docs/mimir/latest/configure/about-dns-service-discovery/#supported-discovery-modes
     */
    addresses?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Number of workers to use for filtering chunks concurrently. Usually set to 1x number of CPU cores. Default: 4.
   */
  worker_concurrency?: number;
  /**
   * Number of blocks processed concurrently on a single worker. Usually set to 2x number of CPU cores. Default: 8.
   */
  block_query_concurrency?: number;
  /**
   * Maximum number of outstanding tasks per tenant. Default: 1024.
   */
  max_outstanding_per_tenant?: number;
  /**
   * How many tasks are multiplexed at once. Default: 512.
   */
  num_multiplex_tasks?: number;
  [k: string]: unknown | undefined;
}
export interface StorageConfig {
  /**
   * The alibabacloud_storage_config block configures the connection to Alibaba Cloud Storage object storage backend.
   */
  alibabacloud?: AlibabacloudStorageConfig;
  /**
   * The aws_storage_config block configures the connection to dynamoDB and S3 object storage. Either one of them or both can be configured.
   */
  aws?: AwsStorageConfig;
  /**
   * The azure_storage_config block configures the connection to Azure object storage backend.
   */
  azure?: AzureStorageConfig;
  /**
   * The bos_storage_config block configures the connection to Baidu Object Storage (BOS) object storage backend.
   */
  bos?: BosStorageConfig;
  /**
   * Deprecated: Configures storing indexes in Bigtable. Required fields only required when bigtable is defined in config.
   */
  bigtable?: {
    /**
     * Bigtable project ID.
     */
    project?: string;
    /**
     * Bigtable instance ID. Please refer to https://cloud.google.com/docs/authentication/production for more information about how to configure authentication.
     */
    instance?: string;
    /**
     * The grpc_client block configures the gRPC client used to communicate between a client and server component in Loki.
     */
    grpc_client_config?: GrpcClient;
    /**
     * If enabled, once a tables info is fetched, it is cached.
     */
    table_cache_enabled?: boolean;
    /**
     * Duration to cache tables before checking again.
     */
    table_cache_expiration?: Duration;
    [k: string]: unknown | undefined;
  };
  /**
   * Configures storing chunks in GCS. Required fields only required when gcs is defined in config.
   */
  gcs?: GcsStorageConfig;
  /**
   * Deprecated: Configures storing chunks and/or the index in Cassandra.
   */
  cassandra?: {
    /**
     * Comma-separated hostnames or IPs of Cassandra instances.
     */
    addresses?: string;
    /**
     * Port that Cassandra is running on. Default: 9042.
     */
    port?: number;
    /**
     * Keyspace to use in Cassandra.
     */
    keyspace?: string;
    /**
     * Consistency level for Cassandra.
     */
    consistency?: string;
    /**
     * Replication factor to use in Cassandra. Default: 3.
     */
    replication_factor?: number;
    /**
     * Instruct the cassandra driver to not attempt to get host info from the system.peers table.
     */
    disable_initial_host_lookup?: boolean;
    /**
     * Use SSL when connecting to cassandra instances.
     */
    SSL?: boolean;
    /**
     * Require SSL certificate validation.
     */
    host_verification?: boolean;
    /**
     * Policy for selecting Cassandra host. Supported values are: round-robin, token-aware.
     */
    host_selection_policy?: string;
    /**
     * Path to certificate file to verify the peer.
     */
    CA_path?: string;
    /**
     * Path to certificate file used by TLS.
     */
    tls_cert_path?: string;
    /**
     * Path to private key file used by TLS.
     */
    tls_key_path?: string;
    /**
     * Enable password authentication when connecting to cassandra.
     */
    auth?: boolean;
    /**
     * Username to use when connecting to cassandra.
     */
    username?: string;
    /**
     * Password to use when connecting to cassandra.
     */
    password?: string;
    /**
     * File containing password to use when connecting to cassandra.
     */
    password_file?: string;
    /**
     * If set, when authenticating with cassandra a custom authenticator will be expected during the handshake. This flag can be set multiple times.
     */
    custom_authenticators?: string[] | null;
    /**
     * Timeout when connecting to cassandra.
     */
    timeout?: Duration;
    /**
     * Initial connection timeout, used during initial dial to server.
     */
    connect_timeout?: Duration;
    /**
     * Interval to retry connecting to cassandra nodes marked as DOWN.
     */
    reconnect_interval?: Duration;
    /**
     * Number of retries to perform on a request. Set to 0 to disable retries. Default: 0.
     */
    max_retries?: number;
    /**
     * Maximum time to wait before retrying a failed request.
     */
    retry_max_backoff?: Duration;
    /**
     * Minimum time to wait before retrying a failed request.
     */
    retry_min_backoff?: Duration;
    /**
     * Limit number of concurrent queries to Cassandra. Set to 0 to disable the limit. Default: 0.
     */
    query_concurrency?: number;
    /**
     * Number of TCP connections per host. Default: 2.
     */
    num_connections?: number;
    /**
     * Convict hosts of being down on failure.
     */
    convict_hosts_on_failure?: boolean;
    /**
     * Table options used to create index or chunk tables. This value is used as plain text in the table `WITH` like this, "CREATE TABLE <generated_by_cortex> (...) WITH <cassandra.table-options>". For details, see https://cortexmetrics.io/docs/production/cassandra. By default it will use the default table options of your Cassandra cluster.
     */
    table_options?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: Configures storing index in BoltDB. Required fields only required when boltdb is present in the configuration.
   */
  boltdb?: {
    /**
     * Location of BoltDB index files.
     */
    directory?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Configures storing the chunks on the local file system. Required fields only required when filesystem is present in the configuration.
   */
  filesystem?: LocalStorageConfig;
  /**
   * The swift_storage_config block configures the connection to OpenStack Object Storage (Swift) object storage backend.
   */
  swift?: SwiftStorageConfig;
  /**
   * Deprecated:
   */
  grpc_store?: {
    /**
     * Hostname or IP of the gRPC store instance.
     */
    server_address?: string;
    [k: string]: unknown | undefined;
  };
  hedging?: {
    /**
     * If set to a non-zero value a second request will be issued at the provided duration. Default is 0 (disabled)
     */
    at?: Duration;
    /**
     * The maximum of hedge requests allowed. Default: 2.
     */
    up_to?: number;
    /**
     * The maximum of hedge requests allowed per seconds. Default: 5.
     */
    max_per_second?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * Configures additional object stores for a given storage provider.
   * Supported stores: aws, azure, bos, filesystem, gcs, swift.
   * Example:
   * storage_config:
   *   named_stores:
   *     aws:
   *       store-1:
   *         endpoint: s3://foo-bucket
   *         region: us-west1
   * Named store from this example can be used by setting object_store to store-1 in period_config.
   */
  named_stores?: NamedStoresConfig;
  /**
   * The cos_storage_config block configures the connection to IBM Cloud Object Storage (COS) backend.
   */
  cos?: CosStorageConfig;
  /**
   * Cache validity for active index entries. Should be no higher than -ingester.max-chunk-idle.
   */
  index_cache_validity?: string;
  congestion_control?: {
    /**
     * Use storage congestion control (default: disabled).
     */
    enabled?: boolean;
    controller?: {
      /**
       * Congestion control strategy to use (default: none, options: 'aimd').
       */
      strategy?: string;
      aimd?: {
        /**
         * AIMD starting throughput window size: how many requests can be sent per second (default: 2000). Default: 2000.
         */
        start?: number;
        /**
         * AIMD maximum throughput window size: upper limit of requests sent per second (default: 10000). Default: 10000.
         */
        upper_bound?: number;
        /**
         * AIMD backoff factor when upstream service is throttled to decrease number of requests sent per second (default: 0.5). Default: 0.5.
         */
        backoff_factor?: number;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    retry?: {
      /**
       * Congestion control retry strategy to use (default: none, options: 'limited').
       */
      strategy?: string;
      /**
       * Maximum number of retries allowed. Default: 2.
       */
      limit?: number;
      [k: string]: unknown | undefined;
    };
    hedging?: {
      config?: {
        at?: string;
        up_to?: number;
        max_per_second?: number;
        [k: string]: unknown | undefined;
      };
      /**
       * Congestion control hedge strategy to use (default: none, options: 'limited').
       */
      strategy?: string;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Experimental. Sets a constant prefix for all keys inserted into object storage. Example: loki/
   */
  object_prefix?: string;
  /**
   * The cache_config block configures the cache backend for a specific Loki component.
   */
  index_queries_cache_config?: CacheConfig;
  /**
   * Disable broad index queries which results in reduced cache usage and faster query performance at the expense of somewhat higher QPS on the index store.
   */
  disable_broad_index_queries?: boolean;
  /**
   * Maximum number of parallel chunk reads. Default: 150.
   */
  max_parallel_get_chunk?: number;
  /**
   * The maximum number of chunks to fetch per batch. Default: 50.
   */
  max_chunk_batch_size?: number;
  /**
   * Configures storing index in an Object Store (GCS/S3/Azure/Swift/COS/Filesystem) in the form of boltdb files. Required fields only required when boltdb-shipper is defined in config.
   */
  boltdb_shipper?: {
    /**
     * Directory where ingesters would write index files which would then be uploaded by shipper to configured storage
     */
    active_index_directory?: string;
    /**
     * Cache location for restoring index files from storage for queries
     */
    cache_location?: string;
    /**
     * TTL for index files restored in cache for queries
     */
    cache_ttl?: string;
    /**
     * Resync downloaded files with the storage
     */
    resync_interval?: string;
    /**
     * Number of days of common index to be kept downloaded for queries. For per tenant index query readiness, use limits overrides config. Default: 0.
     */
    query_ready_num_days?: number;
    index_gateway_client?: {
      /**
       * The grpc_client block configures the gRPC client used to communicate between a client and server component in Loki.
       */
      grpc_client_config?: GrpcClient;
      /**
       * Hostname or IP of the Index Gateway gRPC server running in simple mode. Can also be prefixed with dns+, dnssrv+, or dnssrvnoa+ to resolve a DNS A record with multiple IP's, a DNS SRV record with a followup A record lookup, or a DNS SRV record without a followup A record lookup, respectively.
       */
      server_address?: string;
      /**
       * Whether requests sent to the gateway should be logged or not.
       */
      log_gateway_requests?: boolean;
      [k: string]: unknown | undefined;
    };
    ingestername?: string;
    mode?: string;
    ingesterdbretainperiod?: string;
    /**
     * Build per tenant index files
     */
    build_per_tenant_index?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Configures storing index in an Object Store (GCS/S3/Azure/Swift/COS/Filesystem) in a prometheus TSDB-like format. Required fields only required when TSDB is defined in config.
   */
  tsdb_shipper?: {
    /**
     * Directory where ingesters would write index files which would then be uploaded by shipper to configured storage
     */
    active_index_directory?: string;
    /**
     * Cache location for restoring index files from storage for queries
     */
    cache_location?: string;
    /**
     * TTL for index files restored in cache for queries
     */
    cache_ttl?: string;
    /**
     * Resync downloaded files with the storage
     */
    resync_interval?: string;
    /**
     * Number of days of common index to be kept downloaded for queries. For per tenant index query readiness, use limits overrides config. Default: 0.
     */
    query_ready_num_days?: number;
    index_gateway_client?: {
      /**
       * The grpc_client block configures the gRPC client used to communicate between a client and server component in Loki.
       */
      grpc_client_config?: GrpcClient;
      /**
       * Hostname or IP of the Index Gateway gRPC server running in simple mode. Can also be prefixed with dns+, dnssrv+, or dnssrvnoa+ to resolve a DNS A record with multiple IP's, a DNS SRV record with a followup A record lookup, or a DNS SRV record without a followup A record lookup, respectively.
       */
      server_address?: string;
      /**
       * Whether requests sent to the gateway should be logged or not.
       */
      log_gateway_requests?: boolean;
      [k: string]: unknown | undefined;
    };
    ingestername?: string;
    mode?: string;
    ingesterdbretainperiod?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Experimental: Configures the bloom shipper component, which contains the store abstraction to fetch bloom filters from and put them to object storage.
   */
  bloom_shipper?: {
    /**
     * Working directory to store downloaded bloom blocks. Supports multiple directories, separated by comma.
     */
    working_directory?: string;
    /**
     * Maximum size of bloom pages that should be queried. Larger pages than this limit are skipped when querying blooms to limit memory usage. Default: 64MiB.
     */
    max_query_page_size?: string;
    /**
     * The amount of maximum concurrent bloom blocks downloads. Usually set to 2x number of CPU cores. Default: 8.
     */
    download_parallelism?: number;
    blocks_cache?: {
      /**
       * Cache for bloom blocks. Soft limit of the cache in bytes. Exceeding this limit will trigger evictions of least recently used items in the background. Default: 32GiB.
       */
      soft_limit?: string;
      /**
       * Cache for bloom blocks. Hard limit of the cache in bytes. Exceeding this limit will block execution until soft limit is deceeded. Default: 64GiB.
       */
      hard_limit?: string;
      /**
       * Cache for bloom blocks. The time to live for items in the cache before they get purged.
       */
      ttl?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * The cache_config block configures the cache backend for a specific Loki component.
     */
    metas_cache?: CacheConfig;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface AwsStorageConfig {
  /**
   * Deprecated: Configures storing indexes in DynamoDB.
   */
  dynamodb?: {
    /**
     * DynamoDB endpoint URL with escaped Key and Secret encoded. If only region is specified as a host, proper endpoint will be deduced. Use inmemory:///<table-name> to use a mock in-memory implementation.
     */
    dynamodb_url?: string;
    /**
     * DynamoDB table management requests per second limit. Default: 2.
     */
    api_limit?: number;
    /**
     * DynamoDB rate cap to back off when throttled. Default: 10.
     */
    throttle_limit?: number;
    metrics?: {
      /**
       * Use metrics-based autoscaling, via this query URL
       */
      url?: string;
      /**
       * Queue length above which we will scale up capacity. Default: 100000.
       */
      target_queue_length?: number;
      /**
       * Scale up capacity by this multiple. Default: 1.3.
       */
      scale_up_factor?: number;
      /**
       * Ignore throttling below this level (rate per second). Default: 1.
       */
      ignore_throttle_below?: number;
      /**
       * query to fetch ingester queue length
       */
      queue_length_query?: string;
      /**
       * query to fetch throttle rates per table
       */
      write_throttle_query?: string;
      /**
       * query to fetch write capacity usage per table
       */
      write_usage_query?: string;
      /**
       * query to fetch read capacity usage per table
       */
      read_usage_query?: string;
      /**
       * query to fetch read errors per table
       */
      read_error_query?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * Number of chunks to group together to parallelise fetches (zero to disable). Default: 10.
     */
    chunk_gang_size?: number;
    /**
     * Max number of chunk-get operations to start in parallel. Default: 32.
     */
    chunk_get_max_parallelism?: number;
    backoff_config?: {
      /**
       * Minimum backoff time
       */
      min_period?: Duration;
      /**
       * Maximum backoff time
       */
      max_period?: Duration;
      /**
       * Maximum number of times to retry an operation. Default: 20.
       */
      max_retries?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * KMS key used for encrypting DynamoDB items.  DynamoDB will use an Amazon owned KMS key if not provided.
     */
    kms_key_id?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * S3 endpoint URL with escaped Key and Secret encoded. If only region is specified as a host, proper endpoint will be deduced. Use inmemory:///<bucket-name> to use a mock in-memory implementation.
   */
  s3?: string;
  /**
   * Set this to `true` to force the request to use path-style addressing.
   */
  s3forcepathstyle?: boolean;
  /**
   * Comma separated list of bucket names to evenly distribute chunks over. Overrides any buckets specified in s3.url flag
   */
  bucketnames?: string;
  /**
   * S3 Endpoint to connect to.
   */
  endpoint?: string;
  /**
   * AWS region to use.
   */
  region?: string;
  /**
   * AWS Access Key ID
   */
  access_key_id?: string;
  /**
   * AWS Secret Access Key
   */
  secret_access_key?: string;
  /**
   * AWS Session Token
   */
  session_token?: string;
  /**
   * Disable https on s3 connection.
   */
  insecure?: boolean;
  /**
   * Delimiter used to replace the default delimiter ':' in chunk IDs when storing chunks. This is mainly intended when you run a MinIO instance on a Windows machine. You must not change this value during operations, otherwise you may not be able to read existing chunks from object storage.
   */
  chunk_delimiter?: string;
  http_config?: {
    /**
     * Timeout specifies a time limit for requests made by s3 Client.
     */
    timeout?: Duration;
    /**
     * The maximum amount of time an idle connection will be held open.
     */
    idle_conn_timeout?: Duration;
    /**
     * If non-zero, specifies the amount of time to wait for a server's response headers after fully writing the request.
     */
    response_header_timeout?: Duration;
    /**
     * Set to true to skip verifying the certificate chain and hostname.
     */
    insecure_skip_verify?: boolean;
    /**
     * Path to the trusted CA file that signed the SSL certificate of the S3 endpoint.
     */
    ca_file?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * The signature version to use for authenticating against S3. Supported values are: v4.
   */
  signature_version?: string;
  /**
   * The S3 storage class which objects will use. Supported values are: GLACIER, DEEP_ARCHIVE, GLACIER_IR, INTELLIGENT_TIERING, ONEZONE_IA, OUTPOSTS, REDUCED_REDUNDANCY, STANDARD, STANDARD_IA.
   */
  storage_class?: string;
  sse?: {
    /**
     * Enable AWS Server Side Encryption. Supported values: SSE-KMS, SSE-S3.
     */
    type?: string;
    /**
     * KMS Key ID used to encrypt objects in S3
     */
    kms_key_id?: string;
    /**
     * KMS Encryption Context used for object encryption. It expects JSON formatted string.
     */
    kms_encryption_context?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Configures back off when S3 get Object.
   */
  backoff_config?: {
    /**
     * Minimum backoff time when s3 get Object
     */
    min_period?: Duration;
    /**
     * Maximum backoff time when s3 get Object
     */
    max_period?: Duration;
    /**
     * Maximum number of times to retry when s3 get Object. Default: 5.
     */
    max_retries?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * Disable forcing S3 dualstack endpoint usage.
   */
  disable_dualstack?: boolean;
  [k: string]: unknown | undefined;
}
export interface LocalStorageConfig {
  /**
   * Directory to store chunks in.
   */
  directory?: string;
  [k: string]: unknown | undefined;
}
export interface NamedStoresConfig {
  aws?: {
    [k: string]: AwsStorageConfig | undefined;
  };
  azure?: {
    [k: string]: AzureStorageConfig | undefined;
  };
  bos?: {
    [k: string]: BosStorageConfig | undefined;
  };
  filesystem?: {
    [k: string]: LocalStorageConfig | undefined;
  };
  gcs?: {
    [k: string]: GcsStorageConfig | undefined;
  };
  alibabacloud?: {
    [k: string]: AlibabacloudStorageConfig | undefined;
  };
  swift?: {
    [k: string]: SwiftStorageConfig | undefined;
  };
  cos?: {
    [k: string]: CosStorageConfig | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface ChunkStoreConfig {
  /**
   * The cache_config block configures the cache backend for a specific Loki component.
   */
  chunk_cache_config?: CacheConfig;
  /**
   * The cache_config block configures the cache backend for a specific Loki component.
   */
  chunk_cache_config_l2?: CacheConfig;
  /**
   * Chunks fetched from queriers before this duration will not be written to the cache. A value of 0 will write all chunks to the cache
   */
  skip_query_writeback_cache_older_than?: Duration;
  /**
   * Write dedupe cache is deprecated along with legacy index types (aws, aws-dynamo, bigtable, bigtable-hashed, cassandra, gcp, gcp-columnkey, grpc-store).
   * Consider using TSDB index which does not require a write dedupe cache.
   */
  write_dedupe_cache_config?: CacheConfig;
  /**
   * Chunks will be handed off to the L2 cache after this duration. 0 to disable L2 cache.
   */
  l2_chunk_cache_handoff?: Duration;
  /**
   * Cache index entries older than this period. 0 to disable.
   */
  cache_lookups_older_than?: Duration;
  [k: string]: unknown | undefined;
}
export interface SchemaConfig {
  configs?: PeriodConfig[] | null;
  [k: string]: unknown | undefined;
}
export interface PeriodConfig {
  /**
   * The date of the first day that index buckets should be created. Use a date in the past if this is your only period_config, otherwise use a date when you want the schema to switch over. In YYYY-MM-DD format, for example: 2018-04-15.
   */
  from?: string;
  /**
   * store and object_store below affect which <storage_config> key is used. Which index to use. Either tsdb or boltdb-shipper. Following stores are deprecated: aws, aws-dynamo, gcp, gcp-columnkey, bigtable, bigtable-hashed, cassandra, grpc.
   */
  store?: string;
  /**
   * Which store to use for the chunks. Either aws (alias s3), azure, gcs, alibabacloud, bos, cos, swift, filesystem, or a named_store (refer to named_stores_config). Following stores are deprecated: aws-dynamo, gcp, gcp-columnkey, bigtable, bigtable-hashed, cassandra, grpc.
   */
  object_store?: string;
  /**
   * The schema version to use, current recommended schema is v13.
   */
  schema?: string;
  /**
   * Configures how the index is updated and stored.
   */
  index?: {
    /**
     * Path prefix for index tables. Prefix always needs to end with a path delimiter '/', except when the prefix is empty.
     */
    path_prefix?: string;
    /**
     * Table prefix for all period tables.
     */
    prefix?: string;
    /**
     * Table period.
     */
    period?: string;
    /**
     * A map to be added to all managed tables.
     */
    tags?: {
      [k: string]: string | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Configured how the chunks are updated and stored.
   */
  chunks?: {
    /**
     * Table prefix for all period tables.
     */
    prefix?: string;
    /**
     * Table period.
     */
    period?: string;
    /**
     * A map to be added to all managed tables.
     */
    tags?: {
      [k: string]: string | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * How many shards will be created. Only used if schema is v10 or greater. Default: 16.
   */
  row_shards?: number;
  [k: string]: unknown | undefined;
}
export interface Compactor {
  /**
   * Directory where files can be downloaded for compaction.
   */
  working_directory?: string;
  /**
   * Interval at which to re-run the compaction operation.
   */
  compaction_interval?: Duration;
  /**
   * Interval at which to apply/enforce retention. 0 means run at same interval as compaction. If non-zero, it should always be a multiple of compaction interval.
   */
  apply_retention_interval?: Duration;
  /**
   * Activate custom (per-stream,per-tenant) retention.
   */
  retention_enabled?: boolean;
  /**
   * Delay after which chunks will be fully deleted during retention.
   */
  retention_delete_delay?: Duration;
  /**
   * The total amount of worker to use to delete chunks. Default: 150.
   */
  retention_delete_worker_count?: number;
  /**
   * The maximum amount of time to spend running retention and deletion on any given table in the index.
   */
  retention_table_timeout?: Duration;
  retention_backoff_config?: {
    /**
     * Minimum delay when backing off.
     */
    min_period?: Duration;
    /**
     * Maximum delay when backing off.
     */
    max_period?: Duration;
    /**
     * Number of times to backoff and retry before failing. Default: 10.
     */
    max_retries?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * Store used for managing delete requests.
   */
  delete_request_store?: string;
  /**
   * Path prefix for storing delete requests.
   */
  delete_request_store_key_prefix?: string;
  /**
   * Type of DB to use for storing delete requests. Supported types: boltdb, sqlite
   */
  delete_request_store_db_type?: string;
  /**
   * Type of DB to use as backup for storing delete requests. Backup DB should ideally be used while migrating from one DB type to another. Supported type(s): boltdb
   */
  backup_delete_request_store_db_type?: string;
  /**
   * The max number of delete requests to run per compaction cycle. Default: 70.
   */
  delete_batch_size?: number;
  /**
   * Allow cancellation of delete request until duration after they are created. Data would be deleted only after delete requests have been older than this duration. Ideally this should be set to at least 24h.
   */
  delete_request_cancel_period?: Duration;
  /**
   * Constrain the size of any single delete request with line filters. When a delete request > delete_max_interval is input, the request is sharded into smaller requests of no more than delete_max_interval
   */
  delete_max_interval?: Duration;
  /**
   * Do not fail processing of a delete request with a line filter when a chunk it needs to rebuild is indexed but missing from the object storage. When enabled, the missing chunk is skipped and its index entry is left as is for diagnosing the issue. Chunks skipped this way are counted by the loki_compactor_deletion_missing_chunks_total metric and logged with their chunk IDs. This setting has no effect when horizontal_scaling_mode is not disabled. CAUTION: enable this only as a temporary escape hatch to unblock delete requests, and only after verifying against the object storage that the chunks really are missing. If a chunk gets skipped while it is in fact still present, the data it holds is left undeleted even though the delete request is reported as processed.
   */
  deletion_ignore_missing_chunks?: boolean;
  /**
   * Maximum number of tables to compact in parallel. While increasing this value, please make sure compactor has enough disk space allocated to be able to store and compact as many tables. Default: 1.
   */
  max_compaction_parallelism?: number;
  /**
   * Number of upload/remove operations to execute in parallel when finalizing a compaction. NOTE: This setting is per compaction operation, which can be executed in parallel. The upper bound on the number of concurrent uploads is upload_parallelism * max_compaction_parallelism. Default: 10.
   */
  upload_parallelism?: number;
  /**
   * The hash ring configuration used by compactors to elect a single instance for running compactions. The CLI flags prefix for this block config is: compactor.ring
   */
  compactor_ring?: {
    kvstore?: {
      /**
       * Backend storage to use for the ring. Supported values are: consul, etcd, inmemory, memberlist, multi.
       */
      store?: string;
      /**
       * The prefix for the keys in the store. Should end with a /.
       */
      prefix?: string;
      /**
       * Configuration for a Consul client. Only applies if the selected kvstore is consul.
       */
      consul?: Consul;
      /**
       * Configuration for an ETCD v3 client. Only applies if the selected kvstore is etcd.
       */
      etcd?: Etcd;
      multi?: {
        /**
         * Primary backend storage used by multi-client.
         */
        primary?: string;
        /**
         * Secondary backend storage used by multi-client.
         */
        secondary?: string;
        /**
         * Mirror writes to secondary store.
         */
        mirror_enabled?: boolean;
        /**
         * Timeout for storing value to secondary store.
         */
        mirror_timeout?: Duration;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * Period at which to heartbeat to the ring. 0 = disabled.
     */
    heartbeat_period?: Duration;
    /**
     * The heartbeat timeout after which compactors are considered unhealthy within the ring. 0 = never (timeout disabled).
     */
    heartbeat_timeout?: Duration;
    /**
     * File path where tokens are stored. If empty, tokens are not stored at shutdown and restored at startup.
     */
    tokens_file_path?: string;
    /**
     * True to enable zone-awareness and replicate blocks across different availability zones.
     */
    zone_awareness_enabled?: boolean;
    num_tokens?: unknown;
    replication_factor?: unknown;
    /**
     * Instance ID to register in the ring.
     */
    instance_id?: string;
    /**
     * Name of network interface to read address from.
     */
    instance_interface_names?: string[] | null;
    /**
     * Port to advertise in the ring (defaults to server.grpc-listen-port). Default: 0.
     */
    instance_port?: number;
    /**
     * IP address to advertise in the ring.
     */
    instance_addr?: string;
    /**
     * The availability zone where this instance is running. Required if zone-awareness is enabled.
     */
    instance_availability_zone?: string;
    /**
     * Enable using a IPv6 instance address.
     */
    instance_enable_ipv6?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Number of tables that compactor will try to compact. Newer tables are chosen when this is less than the number of tables available. Default: 0.
   */
  tables_to_compact?: number;
  /**
   * Do not compact N latest tables. Together with -compactor.run-once and -compactor.tables-to-compact, this is useful when clearing compactor backlogs. Default: 0.
   */
  skip_latest_n_tables?: number;
  /**
   * Experimental: Configuration to turn on and run horizontally scalable compactor. Supported modes - [disabled]: Keeps the horizontal scaling mode disabled. Locally runs all the functions of the compactor.[main]: Runs all functions of the compactor. Distributes work to workers where possible.[worker]: Runs the compactor in worker mode, only working on jobs built by the main compactor.
   */
  horizontal_scaling_mode?: string;
  worker_config?: {
    /**
     * Number of sub-workers to run for concurrent processing of jobs. Default: 4.
     */
    num_sub_workers?: number;
    [k: string]: unknown | undefined;
  };
  jobs_config?: {
    deletion?: {
      /**
       * Object storage path prefix for storing deletion manifests.
       */
      deletion_manifest_store_prefix?: string;
      /**
       * Maximum number of chunks to process concurrently in each worker. Default: 3.
       */
      chunk_processing_concurrency?: number;
      /**
       * Maximum time to wait for a job before considering it failed and retrying.
       */
      timeout?: Duration;
      /**
       * Maximum number of times to retry a failed or timed out job. Default: 3.
       */
      max_retries?: number;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Object storage path prefix for storing deletion markers. The prefix must end with a forward slash(/). Leave empty to continue to store deletion markers on the local disk.
   */
  deletion_marker_object_store_prefix?: string;
  [k: string]: unknown | undefined;
}
export interface LimitsConfig {
  /**
   * Whether the ingestion rate limit should be applied individually to each distributor instance (local), or evenly shared across the cluster (global). The ingestion rate strategy cannot be overridden on a per-tenant basis.
   * - local: enforces the limit on a per distributor basis. The actual effective rate limit will be N times higher, where N is the number of distributor replicas.
   * - global: enforces the limit globally, configuring a per-distributor local rate limiter as 'ingestion_rate / N', where N is the number of distributor replicas (it's automatically adjusted if the number of replicas change). The global strategy requires the distributors to form their own ring, which is used to keep track of the current number of healthy distributor replicas.
   */
  ingestion_rate_strategy?: string;
  /**
   * Per-user ingestion rate limit in sample size per second. Units in MB. Default: 4.
   */
  ingestion_rate_mb?: number;
  /**
   * Per-user allowed ingestion burst size (in sample size). Units in MB. The burst size refers to the per-distributor local rate limiter even in the case of the 'global' strategy, and should be set at least to the maximum logs size expected in a single push request. Default: 6.
   */
  ingestion_burst_size_mb?: number;
  /**
   * Maximum length accepted for label names. Default: 1024.
   */
  max_label_name_length?: number;
  /**
   * Maximum length accepted for label value. This setting also applies to the metric name. Default: 2048.
   */
  max_label_value_length?: number;
  /**
   * Maximum number of label names per series. Default: 15.
   */
  max_label_names_per_series?: number;
  /**
   * Whether or not old samples will be rejected.
   */
  reject_old_samples?: boolean;
  /**
   * Maximum accepted sample age before rejecting.
   */
  reject_old_samples_max_age?: Duration;
  /**
   * Duration which table will be created/deleted before/after it's needed; we won't accept sample from before this time.
   */
  creation_grace_period?: Duration;
  /**
   * Maximum line size on ingestion path. Example: 256kb. Any log line exceeding this limit will be discarded unless `distributor.max-line-size-truncate` is set which in case it is truncated instead of discarding it completely. There is no limit when unset or set to 0. Default: 256KB.
   */
  max_line_size?: ByteSize;
  /**
   * Whether to truncate lines that exceed max_line_size.
   */
  max_line_size_truncate?: boolean;
  /**
   * Identifier that is added at the end of a truncated log line.
   */
  max_line_size_truncate_identifier?: string;
  /**
   * The maximum size of a Push request. Default: 2GB.
   */
  max_push_size?: ByteSize;
  /**
   * Alter the log line timestamp during ingestion when the timestamp is the same as the previous entry for the same stream. When enabled, if a log line in a push request has the same timestamp as the previous line for the same stream, one nanosecond is added to the log line. This will preserve the received order of log lines with the exact same timestamp when they are queried, by slightly altering their stored timestamp. NOTE: This is imperfect, because Loki accepts out of order writes, and another push request for the same stream could contain duplicate timestamps to existing entries and they will not be incremented.
   */
  increment_duplicate_timestamp?: boolean;
  /**
   * Simulated latency to add to push requests. Used for testing. Set to 0s to disable.
   */
  simulated_push_latency?: Duration;
  /**
   * Enable experimental support for running multiple query variants over the same underlying data. For example, running both a rate() and count_over_time() query over the same range selector.
   */
  enable_multi_variant_queries?: boolean;
  /**
   * Experimental: Detect fields from stream labels, structured metadata, or json/logfmt formatted log line and put them into structured metadata of the log entry.
   */
  discover_generic_fields?: {
    fields?: {
      [k: string]: string[] | null | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * If no service_name label exists, Loki maps a single label from the configured list to service_name. If none of the configured labels exist in the stream, label is set to unknown_service. Empty list disables setting the label.
   */
  discover_service_name?: string[] | null;
  /**
   * Discover and add log levels during ingestion, if not present already. Levels would be added to Structured Metadata with name 'level' and one of the values from 'debug', 'info', 'warn', 'error', 'critical', 'fatal'.
   */
  discover_log_levels?: boolean;
  /**
   * Field name to use for log levels. If not set, log level would be detected based on pre-defined labels as mentioned above.
   */
  log_level_fields?: string[] | null;
  /**
   * Maximum depth to search for log level fields in JSON logs. A value of 0 or less means unlimited depth. Default is 2 which searches the first 2 levels of the JSON object. Default: 2.
   */
  log_level_from_json_max_depth?: number;
  /**
   * When true an ingester takes into account only the streams that it owns according to the ring while applying the stream limit.
   */
  use_owned_stream_count?: boolean;
  /**
   * When enabled, the ingester skips stream count limit checks for the tenant, delegating them entirely to the ingest-limits service. Requires ingest-limits service to be enabled. When this limit is not set, the deprecated ingester-wide setting -ingester.delegate-stream-limits-enabled provides its default.
   */
  delegate_stream_limits_enabled?: boolean;
  /**
   * Maximum number of active streams per user, per ingester. 0 to disable. Default: 0.
   */
  max_streams_per_user?: number;
  /**
   * Maximum number of active streams per user, across the cluster. 0 to disable. When the global limit is enabled, each ingester is configured with a dynamic local limit based on the replication factor and the current number of healthy ingesters, and is kept updated whenever the number of ingesters change. Default: 5000.
   */
  max_global_streams_per_user?: number;
  /**
   * Deprecated. When true, out-of-order writes are accepted.
   */
  unordered_writes?: boolean;
  /**
   * Maximum byte rate per second per stream, also expressible in human readable forms (1MB, 256KB, etc). Default: 3MB.
   */
  per_stream_rate_limit?: ByteSize;
  /**
   * Maximum burst bytes per stream, also expressible in human readable forms (1MB, 256KB, etc). This is how far above the rate limit a stream can 'burst' before the stream is limited. Default: 15MB.
   */
  per_stream_rate_limit_burst?: ByteSize;
  /**
   * Maximum number of chunks that can be fetched in a single query. Default: 2000000.
   */
  max_chunks_per_query?: number;
  /**
   * Limit the maximum of unique series that is returned by a metric query. When the limit is reached an error is returned. Default: 500.
   */
  max_query_series?: number;
  /**
   * Experimental: Limit the maximum number of intermediate series that a query may hold while it evaluates a metric query. 0 to disable. Otherwise a query is never limited below -querier.max-query-series. Default: 0.
   */
  max_query_intermediate_series?: number;
  /**
   * Limit how far back in time series data and metadata can be queried, up until lookback duration ago. This limit is enforced in the query frontend, the querier and the ruler. If the requested time range is outside the allowed range, the request will not fail, but will be modified to only query data within the allowed time range. The default value of 0 does not set a limit.
   */
  max_query_lookback?: Duration;
  /**
   * The limit to length of chunk store queries. 0 to disable.
   */
  max_query_length?: Duration;
  /**
   * Limit the length of the [range] inside a range query. Default is 0 or unlimited
   */
  max_query_range?: Duration;
  /**
   * Maximum number of queries that will be scheduled in parallel by the frontend. Default: 32.
   */
  max_query_parallelism?: number;
  /**
   * Maximum number of queries will be scheduled in parallel by the frontend for TSDB schemas. Default: 128.
   */
  tsdb_max_query_parallelism?: number;
  /**
   * Target maximum number of bytes assigned to a single sharded query. Also expressible in human readable forms (1GB, etc). Note: This is a _target_ and not an absolute limit. The actual limit can be higher, but the query planner will try to build shards up to this limit. Default: 600MB.
   */
  tsdb_max_bytes_per_shard?: ByteSize;
  /**
   * sharding strategy to use in query planning. Suggested to use bounded once all nodes can recognize it.
   */
  tsdb_sharding_strategy?: string;
  /**
   * Precompute chunks for TSDB queries. This can improve query performance at the cost of increased memory usage by computing chunks once during planning, reducing index calls.
   */
  tsdb_precompute_chunks?: boolean;
  /**
   * Cardinality limit for index queries. Default: 100000.
   */
  cardinality_limit?: number;
  /**
   * Maximum number of stream matchers per query. Default: 1000.
   */
  max_streams_matchers_per_query?: number;
  /**
   * Maximum number of concurrent tail requests. Default: 10.
   */
  max_concurrent_tail_requests?: number;
  /**
   * Maximum number of log entries that will be returned for a query. Default: 5000.
   */
  max_entries_limit_per_query?: number;
  /**
   * Most recent allowed cacheable result per-tenant, to prevent caching very recent results that might still be in flux.
   */
  max_cache_freshness_per_query?: Duration;
  /**
   * Do not cache metadata request if the end time is within the frontend.max-metadata-cache-freshness window. Set this to 0 to apply no such limits. Defaults to 24h.
   */
  max_metadata_cache_freshness?: Duration;
  /**
   * Do not cache requests with an end time that falls within Now minus this duration. 0 disables this feature (default).
   */
  max_stats_cache_freshness?: Duration;
  /**
   * Maximum number of queriers that can handle requests for a single tenant. If set to 0 or value higher than number of available queriers, *all* queriers will handle requests for the tenant. Each frontend (or query-scheduler, if used) will select the same set of queriers for the same tenant (given that all queriers are connected to all frontends / query-schedulers). This option only works with queriers connecting to the query-frontend / query-scheduler, not when using downstream URL. Default: 0.
   */
  max_queriers_per_tenant?: number;
  /**
   * How much of the available query capacity ("querier" components in distributed mode, "read" components in SSD mode) can be used by a single tenant. Allowed values are 0.0 to 1.0. For example, setting this to 0.5 would allow a tenant to use half of the available queriers for processing the query workload. If set to 0, query capacity is determined by frontend.max-queriers-per-tenant. When both frontend.max-queriers-per-tenant and frontend.max-query-capacity are configured, smaller value of the resulting querier replica count is considered: min(frontend.max-queriers-per-tenant, ceil(querier_replicas * frontend.max-query-capacity)). *All* queriers will handle requests for the tenant if neither limits are applied. This option only works with queriers connecting to the query-frontend / query-scheduler, not when using downstream URL. Use this feature in a multi-tenant setup where you need to limit query capacity for certain tenants. Default: 0.
   */
  max_query_capacity?: number;
  /**
   * Number of days of index to be kept always downloaded for queries. Applies only to per user index in boltdb-shipper index store. 0 to disable. Default: 0.
   */
  query_ready_index_num_days?: number;
  /**
   * Timeout when querying backends (ingesters or storage) during the execution of a query request. When a specific per-tenant timeout is used, the global timeout is ignored.
   */
  query_timeout?: Duration;
  /**
   * When enabled, Loki evaluates eligible metric queries in stream-first order, which reads samples one stream at a time instead of in timestamp order. The query-frontend and the querier read this setting.
   */
  stream_first_execution_enabled?: boolean;
  /**
   * Experimental: Time, inclusive, from which stream-first metric queries read data objects. When the tenant's retention period (retention_period, -store.retention) is above 0, queries do not read data objects older than now minus that period. The query-frontend and the querier read this setting. 0 disables it.
   */
  dataobj_query_start_time?: string | number;
  /**
   * Experimental: Target maximum number of bytes assigned to a single sharded query that reads data objects. Also expressible in human readable forms (1GB, etc). Note: This is a _target_ and not an absolute limit. The query-frontend reads this setting. The query-frontend uses it only with the power-of-two sharding strategy. The bounded strategy uses -querier.tsdb-max-bytes-per-shard. Default: 6000MB.
   */
  dataobj_max_bytes_per_shard?: ByteSize;
  /**
   * Split queries by a time interval and execute in parallel. The value 0 disables splitting by time. This also determines how cache keys are chosen when result caching is enabled.
   */
  split_queries_by_interval?: Duration;
  /**
   * Split metadata queries by a time interval and execute in parallel. The value 0 disables splitting metadata queries by time. This also determines how cache keys are chosen when label/series result caching is enabled.
   */
  split_metadata_queries_by_interval?: Duration;
  /**
   * Experimental. Split interval to use for the portion of metadata request that falls within `recent_metadata_query_window`. Rest of the request which is outside the window still uses `split_metadata_queries_by_interval`. If set to 0, the entire request defaults to using a split interval of `split_metadata_queries_by_interval.`.
   */
  split_recent_metadata_queries_by_interval?: Duration;
  /**
   * Experimental. Metadata query window inside which `split_recent_metadata_queries_by_interval` gets applied, portion of the metadata request that falls in this window is split using `split_recent_metadata_queries_by_interval`. The value 0 disables using a different split interval for recent metadata queries.
   *
   * This is added to improve cacheability of recent metadata queries. Query split interval also determines the interval used in cache key. The default split interval of 24h is useful for caching long queries, each cache key holding 1 day's results. But metadata queries are often shorter than 24h, to cache them effectively we need a smaller split interval. `recent_metadata_query_window` along with `split_recent_metadata_queries_by_interval` help configure a shorter split interval for recent metadata queries.
   */
  recent_metadata_query_window?: Duration;
  /**
   * Split instant metric queries by a time interval and execute in parallel. The value 0 disables splitting instant metric queries by time. This also determines how cache keys are chosen when instant metric query result caching is enabled.
   */
  split_instant_metric_queries_by_interval?: Duration;
  /**
   * Time bucket interval used for cache key generation in the Thor (V2) query engine. Queries starting within the same bucket share the same cache key.
   */
  engine_results_cache_time_bucket_interval?: Duration;
  /**
   * Interval to use for time-based splitting when a request is within the `query_ingesters_within` window; defaults to `split-queries-by-interval` by setting to 0.
   */
  split_ingester_queries_by_interval?: Duration;
  /**
   * Limit queries that can be sharded. Queries within the time range of now and now minus this sharding lookback are not sharded. The default value of 0s disables the lookback, causing sharding of all queries at all times.
   */
  min_sharding_lookback?: Duration;
  /**
   * Max number of bytes a query can fetch. Enforced in log and metric queries only when TSDB is used. The default value of 0 disables this limit. Default: 0B.
   */
  max_query_bytes_read?: ByteSize;
  /**
   * Max number of bytes a query can fetch after splitting and sharding. Enforced in log and metric queries only when TSDB is used. The default value of 0 disables this limit. Default: 150GB.
   */
  max_querier_bytes_read?: ByteSize;
  /**
   * Enable log-volume endpoints.
   */
  volume_enabled?: boolean;
  /**
   * The maximum number of aggregated series in a log-volume response. Default: 1000.
   */
  volume_max_series?: number;
  /**
   * Maximum number of rules per rule group per-tenant. 0 to disable. Default: 0.
   */
  ruler_max_rules_per_rule_group?: number;
  /**
   * Maximum number of rule groups per-tenant. 0 to disable. Default: 0.
   */
  ruler_max_rule_groups_per_tenant?: number;
  /**
   * The default tenant's shard size when shuffle-sharding is enabled in the ruler. When this setting is specified in the per-tenant overrides, a value of 0 disables shuffle sharding for the tenant. Default: 0.
   */
  ruler_tenant_shard_size?: number;
  /**
   * Enable WAL replay on ruler startup. Disabling this can reduce memory usage on startup at the cost of not recovering in-memory WAL metrics on restart.
   */
  ruler_enable_wal_replay?: boolean;
  /**
   * Disable recording rules remote-write.
   */
  ruler_remote_write_disabled?: boolean;
  /**
   * Deprecated: Use 'ruler_remote_write_config' instead. The URL of the endpoint to send samples to.
   */
  ruler_remote_write_url?: string;
  /**
   * Deprecated: Use 'ruler_remote_write_config' instead. Timeout for requests to the remote write endpoint.
   */
  ruler_remote_write_timeout?: Duration;
  /**
   * Deprecated: Use 'ruler_remote_write_config' instead. Custom HTTP headers to be sent along with each remote write request. Be aware that headers that are set by Loki itself can't be overwritten.
   */
  ruler_remote_write_headers?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Deprecated: Use 'ruler_remote_write_config' instead. List of remote write relabel configurations.
   */
  ruler_remote_write_relabel_configs?:
    | {
        [k: string]: unknown | undefined;
      }[]
    | null;
  /**
   * Deprecated: Use 'ruler_remote_write_config' instead. Number of samples to buffer per shard before we block reading of more samples from the WAL. It is recommended to have enough capacity in each shard to buffer several requests to keep throughput up while processing occasional slow remote requests.
   */
  ruler_remote_write_queue_capacity?: number;
  /**
   * Deprecated: Use 'ruler_remote_write_config' instead. Minimum number of shards, i.e. amount of concurrency.
   */
  ruler_remote_write_queue_min_shards?: number;
  /**
   * Deprecated: Use 'ruler_remote_write_config' instead. Maximum number of shards, i.e. amount of concurrency.
   */
  ruler_remote_write_queue_max_shards?: number;
  /**
   * Deprecated: Use 'ruler_remote_write_config' instead. Maximum number of samples per send.
   */
  ruler_remote_write_queue_max_samples_per_send?: number;
  /**
   * Deprecated: Use 'ruler_remote_write_config' instead. Maximum time a sample will wait in buffer.
   */
  ruler_remote_write_queue_batch_send_deadline?: Duration;
  /**
   * Deprecated: Use 'ruler_remote_write_config' instead. Initial retry delay. Gets doubled for every retry.
   */
  ruler_remote_write_queue_min_backoff?: Duration;
  /**
   * Deprecated: Use 'ruler_remote_write_config' instead. Maximum retry delay.
   */
  ruler_remote_write_queue_max_backoff?: Duration;
  /**
   * Deprecated: Use 'ruler_remote_write_config' instead. Retry upon receiving a 429 status code from the remote-write storage. This is experimental and might change in the future.
   */
  ruler_remote_write_queue_retry_on_ratelimit?: boolean;
  /**
   * Deprecated: Use 'ruler_remote_write_config' instead. Configures AWS's Signature Verification 4 signing process to sign every remote write request.
   */
  ruler_remote_write_sigv4_config?: {
    region?: string;
    access_key?: string;
    secret_key?: string;
    profile?: string;
    role_arn?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Configures global and per-tenant limits for remote write clients. A map with remote client id as key.
   */
  ruler_remote_write_config?: {
    /**
     * Remote-write configuration to send rule samples to a Prometheus remote-write endpoint.
     */
    [k: string]: RemoteWrite | undefined;
  };
  /**
   * Timeout for a remote rule evaluation. Defaults to the value of 'querier.query-timeout'.
   */
  ruler_remote_evaluation_timeout?: Duration;
  /**
   * Maximum size (in bytes) of the allowable response size from a remote rule evaluation. Set to 0 to allow any response size (default).
   */
  ruler_remote_evaluation_max_response_size?: number;
  /**
   * Deletion mode. Can be one of 'disabled', 'filter-only', or 'filter-and-delete'. When set to 'filter-only' or 'filter-and-delete', and if retention_enabled is true, then the log entry deletion API endpoints are available.
   */
  deletion_mode?: string;
  /**
   * Retention period to apply to stored data, only applies if retention_enabled is true in the compactor config. As of version 2.8.0, a zero value of 0 or 0s disables retention. In previous releases, Loki did not properly honor a zero value to disable retention and a really large value should be used instead.
   */
  retention_period?: Duration;
  /**
   * Per-stream retention to apply, if the retention is enable on the compactor side.
   * Example:
   *  retention_stream:
   *  - selector: '{namespace="dev"}'
   *  priority: 1
   *  period: 24h
   * - selector: '{container="nginx"}'
   *  priority: 1
   *  period: 744h
   * Selector is a Prometheus labels matchers that will apply the 'period' retention only if the stream is matching. In case multiple stream are matching, the highest priority will be picked. If no rule is matched the 'retention_period' is used.
   */
  retention_stream?:
    | {
        [k: string]: unknown | undefined;
      }[]
    | null;
  /**
   * Feature renamed to 'runtime configuration', flag deprecated in favor of -runtime-config.file (runtime_config.file in YAML).
   */
  per_tenant_override_config?: string;
  /**
   * Feature renamed to 'runtime configuration'; flag deprecated in favor of -runtime-config.reload-period (runtime_config.period in YAML).
   */
  per_tenant_override_period?: Duration;
  /**
   * Deprecated: Use deletion_mode per tenant configuration instead.
   */
  allow_deletes?: boolean;
  shard_streams?: {
    enabled?: boolean;
    /**
     * Automatically shard streams by adding a __time_shard__ label, with values calculated from the log timestamps divided by MaxChunkAge/2. This allows the out-of-order ingestion of very old logs. If both flags are enabled, time-based sharding will happen before rate-based sharding.
     */
    time_sharding_enabled?: boolean;
    /**
     * Logs with timestamps that are newer than this value will not be time-sharded.
     */
    time_sharding_ignore_recent?: Duration;
    logging_enabled?: boolean;
    desired_rate?: ByteSize;
    /**
     * Maximum number of shards that my be produced by rateStore. The default of 0 means unlimited. Default: 0.
     */
    max_shard_count?: number;
    /**
     * Deprecated: Has no effect: the distributor no longer asks the ingest-limits service for shard counts, so the local rate store always decides how streams are sharded. Still one of 'disabled', 'shadow' or 'live'.
     */
    limits_service_stream_sharding_mode?: string;
    /**
     * Deprecated: Has no effect: the ingest-limits service only uses it to decide shard counts, which the distributor no longer asks for. Must not be negative.
     */
    limits_service_stream_sharding_rate_window?: Duration;
    [k: string]: unknown | undefined;
  };
  blocked_queries?:
    | {
        [k: string]: unknown | undefined;
      }[]
    | null;
  /**
   * Define a list of required selector labels.
   */
  required_labels?: string[] | null;
  /**
   * Minimum number of label matchers a query should contain.
   */
  minimum_labels_number?: number;
  /**
   * The shard size defines how many index gateways should be used by a tenant for querying. If the global shard factor is 0, the global shard factor is set to the deprecated -replication-factor for backwards compatibility reasons. Default: 0.
   */
  index_gateway_shard_size?: number;
  /**
   * Experimental. Defines a fraction (between 0.0 and 1.0) of the total index gateways available for a each tenant. A value of 0.0 has the same effect as 1.0, meaning all available index gateways. This setting only applies to simple mode. Default: 1.
   */
  index_gateway_max_capacity?: number;
  /**
   * Experimental. The shard size defines how many bloom gateways should be used by a tenant for querying. Default: 0.
   */
  bloom_gateway_shard_size?: number;
  /**
   * Experimental. Whether to use the bloom gateway component in the read path to filter chunks.
   */
  bloom_gateway_enable_filtering?: boolean;
  /**
   * Deprecated: Maximum number of builders to use when building blooms. 0 allows unlimited builders. Default: 0.
   */
  bloom_build_max_builders?: number;
  /**
   * Deprecated: Maximum number of retries for a failed task. If a task fails more than this number of times, it is considered failed and will not be retried. A value of 0 disables this limit. Default: 3.
   */
  bloom_build_task_max_retries?: number;
  /**
   * Deprecated: Timeout for a builder to finish a task. If a builder does not respond within this time, it is considered failed and the task will be requeued. 0 disables the timeout.
   */
  bloom_build_builder_response_timeout?: Duration;
  /**
   * Deprecated: Whether to create blooms for the tenant.
   */
  bloom_creation_enabled?: boolean;
  /**
   * Experimental: Whether dataobj compaction runs for the tenant.
   */
  dataobj_compaction_enabled?: boolean;
  /**
   * Experimental: Whether the dataobj deletion sweep runs for the tenant. A sweep finds the objects of the tenant that no table of contents (ToC) file can reach. An object that two sweeps, at least 23 hours apart, both find unreachable is a deletion candidate. Sweeps delete the candidates, or only log them if -dataobj.compaction.deletion-sweep.dry-run is true. The sweep also needs -dataobj.compaction.deletion-sweep.enabled.
   */
  dataobj_deletion_sweep_enabled?: boolean;
  /**
   * Experimental: Whether the dataobj retention task runs for the tenant. The task deletes the table of contents (ToC) files of the windows that end at or before now minus -store.retention and 24h. It ignores -compactor.retention-enabled and the retention_stream limit. The task does not run if -store.retention is 0. It skips a -store.retention below 24h. The task deletes the ToCs, or only logs a summary of them if -dataobj.compaction.retention.dry-run is true. The task also needs -dataobj.compaction.retention.enabled and -dataobj-compaction.enable.
   */
  dataobj_retention_enabled?: boolean;
  /**
   * Experimental: Exclusive upper bound of the uncompressed size of a run that dataobj log compaction writes for the tenant. Log compaction merges runs of a similar size in groups. It merges a group only if the summed size of its runs is below this value, and otherwise keeps the runs as they are. Units are powers of 2, so 1TB is 2^40 bytes. 0 means no maximum. Default: 8TB.
   */
  dataobj_compaction_max_logs_run_size_uncompressed_bytes?: ByteSize;
  /**
   * Deprecated: Bloom planning strategy to use in bloom creation. Can be one of: 'split_keyspace_by_factor', 'split_by_series_chunks_size'
   */
  bloom_planning_strategy?: string;
  /**
   * Deprecated: Only if `bloom-build.planning-strategy` is 'split'. Number of splits to create for the series keyspace when building blooms. The series keyspace is split into this many parts to parallelize bloom creation. Default: 256.
   */
  bloom_split_series_keyspace_by?: number;
  /**
   * Deprecated: Target chunk size in bytes for bloom tasks. Default is 20GB. Default: 20GB.
   */
  bloom_task_target_series_chunk_size?: ByteSize;
  /**
   * Experimental. Interval for computing the cache key in the Bloom Gateway.
   */
  bloom_gateway_cache_key_interval?: string;
  /**
   * Experimental. The shard size defines how many bloom compactors should be used by a tenant when computing blooms. If it's set to 0, shuffle sharding is disabled. Default: 0.
   */
  bloom_compactor_shard_size?: number;
  /**
   * Experimental. Whether to compact chunks into bloom filters.
   */
  bloom_compactor_enable_compaction?: boolean;
  /**
   * Experimental. The maximum bloom block size. A value of 0 sets an unlimited size. Default is 200MB. The actual block size might exceed this limit since blooms will be added to blocks until the block exceeds the maximum block size. Default: 200MB.
   */
  bloom_compactor_max_block_size?: string;
  /**
   * Experimental. The maximum bloom size per log stream. A log stream whose generated bloom filter exceeds this size will be discarded. A value of 0 sets an unlimited size. Default is 128MB. Default: 128MB.
   */
  bloom_compactor_max_bloom_size?: string;
  /**
   * Experimental. Length of the n-grams created when computing blooms from log lines. Default: 4.
   */
  bloom_ngram_length?: number;
  /**
   * Experimental. Skip factor for the n-grams created when computing blooms from log lines. Default: 1.
   */
  bloom_ngram_skip?: number;
  /**
   * Experimental. Scalable Bloom Filter desired false-positive rate. Default: 0.01.
   */
  bloom_false_positive_rate?: number;
  /**
   * Experimental. Compression algorithm for bloom block pages.
   */
  bloom_block_encoding?: string;
  /**
   * Deprecated: Prefetch blocks on bloom gateways as soon as they are built.
   */
  bloom_prefetch_blocks?: boolean;
  /**
   * Deprecated: The maximum bloom block size. A value of 0 sets an unlimited size. Default is 200MB. The actual block size might exceed this limit since blooms will be added to blocks until the block exceeds the maximum block size. Default: 200MB.
   */
  bloom_max_block_size?: ByteSize;
  /**
   * Deprecated: The maximum bloom size per log stream. A log stream whose generated bloom filter exceeds this size will be discarded. A value of 0 sets an unlimited size. Default is 128MB. Default: 128MB.
   */
  bloom_max_bloom_size?: ByteSize;
  /**
   * Allow user to send structured metadata in push payload.
   */
  allow_structured_metadata?: boolean;
  /**
   * Maximum size accepted for structured metadata per log line. Default: 64KB.
   */
  max_structured_metadata_size?: ByteSize;
  /**
   * Maximum number of structured metadata entries per log line. Default: 128.
   */
  max_structured_metadata_entries_count?: number;
  /**
   * OTLP log ingestion configurations
   */
  otlp_config?: {
    /**
     * Configuration for resource attributes to store them as index labels or Structured Metadata or drop them altogether
     */
    resource_attributes?: {
      /**
       * Configure whether to ignore the default list of resource attributes set in 'distributor.otlp.default_resource_attributes_as_index_labels' to be stored as index labels and only use the given resource attributes config
       */
      ignore_defaults?: boolean;
      attributes_config?: AttributesConfig[] | null;
      [k: string]: unknown | undefined;
    };
    /**
     * Configuration for scope attributes to store them as Structured Metadata or drop them altogether
     */
    scope_attributes?: AttributesConfig[] | null;
    /**
     * Configuration for log attributes to store them as Structured Metadata or drop them altogether
     */
    log_attributes?: AttributesConfig[] | null;
    /**
     * When true, the severity_text field from log records will be stored as an index label. It is recommended not to use this option unless absolutely necessary
     */
    severity_text_as_label?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Block ingestion for policy until the configured date. The policy '*' is the global policy, which is applied to all streams not matching a policy and can be overridden by other policies. The time should be in RFC3339 format. The policy is based on the policy_stream_mapping configuration.
   */
  block_ingestion_policy_until?: {
    [k: string]: string | number | undefined;
  };
  /**
   * Block ingestion until the configured date. The time should be in RFC3339 format.
   */
  block_ingestion_until?: string | number;
  /**
   * HTTP status code to return when ingestion is blocked. If 200, the ingestion will be blocked without returning an error to the client. By Default, a custom status code (260) is returned to the client along with an error message. Default: 260.
   */
  block_ingestion_status_code?: number;
  /**
   * List of labels that must be present in the stream. If any of the labels are missing, the stream will be discarded. This flag configures it globally for all tenants. Experimental.
   */
  enforced_labels?: string[] | null;
  /**
   * Map of policies to enforced labels. The policy '*' is the global policy, which is applied to all streams and can be extended by other policies.
   */
  policy_enforced_labels?: {
    [k: string]: string[] | null | undefined;
  };
  /**
   * Map of policies to stream selectors with a priority. Experimental.
   */
  policy_stream_mapping?: {
    [k: string]:
      | {
          /**
           * The bigger the value, the higher the priority.
           */
          priority?: number;
          /**
           * Stream selector expression.
           */
          selector?: string;
          [k: string]: unknown | undefined;
        }[]
      | undefined;
  };
  /**
   * The number of partitions a tenant's data should be sharded to when using kafka ingestion. Tenants are sharded across partitions using shuffle-sharding. 0 disables shuffle sharding and tenant is sharded across all partitions. Default: 0.
   */
  ingestion_partitions_tenant_shard_size?: number;
  /**
   * List of LogQL vector and range aggregations that should be sharded.
   */
  shard_aggregations?: string[] | null;
  /**
   * Default list of JSON fields to tokenize for pattern detection. It is recommend to append to or delete from the defaults rather than replacing them.
   */
  pattern_ingester_tokenizable_json_fields_default?: string;
  /**
   * List of additional JSON fields to tokenize for pattern detection.
   */
  pattern_ingester_tokenizable_json_fields_append?: string;
  /**
   * List of JSON fields to excluded from the defaults to tokenize for pattern detection.
   */
  pattern_ingester_tokenizable_json_fields_delete?: string;
  /**
   * Enable metric aggregation. When enabled, pushed streams will be sampled for bytes and line counts. These metrics will be written back into Loki as a special __aggregated_metric__ stream.
   */
  metric_aggregation_enabled?: boolean;
  /**
   * Enable persistence of patterns detected at ingest. When enabled, patterns for pushed streams will be written back into Loki as a special __pattern__ stream.
   */
  pattern_persistence_enabled?: boolean;
  /**
   * The time granularity for persisting patterns. Controls how many data points are written when patterns are flushed. Set to 0 to use the default from the pattern ingester configuration.
   */
  pattern_persistence_granularity?: Duration;
  /**
   * Minimum pattern rate (samples per second) required for a pattern to be persisted. Patterns with lower rates will be filtered out during persistence. Default: 1.
   */
  pattern_rate_threshold?: number;
  /**
   * S3 server-side encryption type. Required to enable server-side encryption overrides for a specific tenant. If not set, the default S3 client settings are used.
   */
  s3_sse_type?: string;
  /**
   * S3 server-side encryption KMS Key ID. Ignored if the SSE type override is not set.
   */
  s3_sse_kms_key_id?: string;
  /**
   * S3 server-side encryption KMS encryption context. If unset and the key ID override is set, the encryption context will not be provided to S3. Ignored if the SSE type override is not set.
   */
  s3_sse_kms_encryption_context?: string;
  /**
   * Experimental: Controls the amount of scan tasks that can be running in parallel in the new query engine. The default of 0 means unlimited parallelism and all tasks will be scheduled at once. Default: 0.
   */
  max_scan_task_parallelism?: number;
  /**
   * Experimental: Toggles verbose debug logging of tasks in the new query engine.
   */
  debug_engine_tasks?: boolean;
  /**
   * Experimental: Toggles verbose debug logging of data streams in the new query engine.
   */
  debug_engine_streams?: boolean;
  /**
   * Experimental: Comma-separated names of structured metadata columns that get no bloom filter in the data object index. An empty value denies no column.
   */
  dataobj_bloom_deny_list?: string;
  /**
   * Experimental: Age of a log line, measured at the time its Kafka record was written, above which the dataobj-builder writes the line to a separate data object. 0 turns the separation off.
   */
  dataobj_late_logs_threshold?: Duration;
  /**
   * Experimental: Whether the dataobj-builder builds data objects for the tenant. If false, the dataobj-builder drops the records of the tenant and commits their offsets. Enabling it again does not rebuild them. Data objects that the builder already wrote stay as they are. A tenant that has no override uses this default.
   */
  dataobj_builder_enabled?: boolean;
  [k: string]: unknown | undefined;
}
export interface AttributesConfig {
  /**
   * Configures action to take on matching attributes. It allows one of [structured_metadata, drop] for all attribute types. It additionally allows index_label action for resource attributes
   */
  action?: string;
  /**
   * List of attributes to configure how to store them or drop them altogether
   */
  attributes?: string[] | null;
  /**
   * Regex to choose attributes to configure how to store them or drop them altogether
   */
  regex?: string;
  [k: string]: unknown | undefined;
}
export interface FrontendWorker {
  /**
   * Address of query frontend service, in host:port format. If -querier.scheduler-address is set as well, querier will use scheduler instead. Only one of -querier.frontend-address or -querier.scheduler-address can be set. If neither is set, queries are only received via HTTP endpoint.
   */
  frontend_address?: string;
  /**
   * Hostname (and port) of scheduler that querier will periodically resolve, connect to and receive queries from. Only one of -querier.frontend-address or -querier.scheduler-address can be set. If neither is set, queries are only received via HTTP endpoint.
   */
  scheduler_address?: string;
  /**
   * How often to query DNS for query-frontend or query-scheduler address. Also used to determine how often to poll the scheduler-ring for addresses if the scheduler-ring is configured.
   */
  dns_lookup_duration?: Duration;
  /**
   * Querier ID, sent to frontend service to identify requests from the same querier. Defaults to hostname.
   */
  id?: string;
  /**
   * Configures the querier gRPC client used to communicate with the query-frontend. This can't be used in conjunction with 'grpc_client_config'. querier.frontend-grpc-client
   */
  query_frontend_grpc_client?: GrpcClient;
  /**
   * The grpc_client block configures the gRPC client used to communicate between a client and server component in Loki.
   */
  grpc_client_config?: GrpcClient;
  /**
   * Configures the querier gRPC client used to communicate with the query-scheduler. This can't be used in conjunction with 'grpc_client_config'. querier.scheduler-grpc-client
   */
  query_scheduler_grpc_client?: GrpcClient;
  [k: string]: unknown | undefined;
}
export interface TableManager {
  /**
   * If true, disable all changes to DB capacity
   */
  throughput_updates_disabled?: boolean;
  /**
   * If true, enables retention deletes of DB tables
   */
  retention_deletes_enabled?: boolean;
  /**
   * Tables older than this retention period are deleted. Must be either 0 (disabled) or a multiple of 24h. When enabled, be aware this setting is destructive to data!
   */
  retention_period?: Duration;
  /**
   * How frequently to poll backend to learn our capacity.
   */
  poll_interval?: Duration;
  /**
   * Periodic tables grace period (duration which table will be created/deleted before/after it's needed).
   */
  creation_grace_period?: Duration;
  index_tables_provisioning?: {
    /**
     * Enables on demand throughput provisioning for the storage provider (if supported). Applies only to tables which are not autoscaled. Supported by DynamoDB
     */
    enable_ondemand_throughput_mode?: boolean;
    /**
     * Table default write throughput. Supported by DynamoDB. Default: 1000.
     */
    provisioned_write_throughput?: number;
    /**
     * Table default read throughput. Supported by DynamoDB. Default: 300.
     */
    provisioned_read_throughput?: number;
    write_scale?: {
      /**
       * Should we enable autoscale for the table.
       */
      enabled?: boolean;
      /**
       * AWS AutoScaling role ARN
       */
      role_arn?: string;
      /**
       * DynamoDB minimum provision capacity. Default: 3000.
       */
      min_capacity?: number;
      /**
       * DynamoDB maximum provision capacity. Default: 6000.
       */
      max_capacity?: number;
      /**
       * DynamoDB minimum seconds between each autoscale up. Default: 1800.
       */
      out_cooldown?: number;
      /**
       * DynamoDB minimum seconds between each autoscale down. Default: 1800.
       */
      in_cooldown?: number;
      /**
       * DynamoDB target ratio of consumed capacity to provisioned capacity. Default: 80.
       */
      target?: number;
      [k: string]: unknown | undefined;
    };
    read_scale?: {
      /**
       * Should we enable autoscale for the table.
       */
      enabled?: boolean;
      /**
       * AWS AutoScaling role ARN
       */
      role_arn?: string;
      /**
       * DynamoDB minimum provision capacity. Default: 3000.
       */
      min_capacity?: number;
      /**
       * DynamoDB maximum provision capacity. Default: 6000.
       */
      max_capacity?: number;
      /**
       * DynamoDB minimum seconds between each autoscale up. Default: 1800.
       */
      out_cooldown?: number;
      /**
       * DynamoDB minimum seconds between each autoscale down. Default: 1800.
       */
      in_cooldown?: number;
      /**
       * DynamoDB target ratio of consumed capacity to provisioned capacity. Default: 80.
       */
      target?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * Enables on demand throughput provisioning for the storage provider (if supported). Applies only to tables which are not autoscaled. Supported by DynamoDB
     */
    enable_inactive_throughput_on_demand_mode?: boolean;
    /**
     * Table write throughput for inactive tables. Supported by DynamoDB. Default: 1.
     */
    inactive_write_throughput?: number;
    /**
     * Table read throughput for inactive tables. Supported by DynamoDB. Default: 300.
     */
    inactive_read_throughput?: number;
    inactive_write_scale?: {
      /**
       * Should we enable autoscale for the table.
       */
      enabled?: boolean;
      /**
       * AWS AutoScaling role ARN
       */
      role_arn?: string;
      /**
       * DynamoDB minimum provision capacity. Default: 3000.
       */
      min_capacity?: number;
      /**
       * DynamoDB maximum provision capacity. Default: 6000.
       */
      max_capacity?: number;
      /**
       * DynamoDB minimum seconds between each autoscale up. Default: 1800.
       */
      out_cooldown?: number;
      /**
       * DynamoDB minimum seconds between each autoscale down. Default: 1800.
       */
      in_cooldown?: number;
      /**
       * DynamoDB target ratio of consumed capacity to provisioned capacity. Default: 80.
       */
      target?: number;
      [k: string]: unknown | undefined;
    };
    inactive_read_scale?: {
      /**
       * Should we enable autoscale for the table.
       */
      enabled?: boolean;
      /**
       * AWS AutoScaling role ARN
       */
      role_arn?: string;
      /**
       * DynamoDB minimum provision capacity. Default: 3000.
       */
      min_capacity?: number;
      /**
       * DynamoDB maximum provision capacity. Default: 6000.
       */
      max_capacity?: number;
      /**
       * DynamoDB minimum seconds between each autoscale up. Default: 1800.
       */
      out_cooldown?: number;
      /**
       * DynamoDB minimum seconds between each autoscale down. Default: 1800.
       */
      in_cooldown?: number;
      /**
       * DynamoDB target ratio of consumed capacity to provisioned capacity. Default: 80.
       */
      target?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * Number of last inactive tables to enable write autoscale. Default: 4.
     */
    inactive_write_scale_lastn?: number;
    /**
     * Number of last inactive tables to enable read autoscale. Default: 4.
     */
    inactive_read_scale_lastn?: number;
    [k: string]: unknown | undefined;
  };
  chunk_tables_provisioning?: {
    /**
     * Enables on demand throughput provisioning for the storage provider (if supported). Applies only to tables which are not autoscaled. Supported by DynamoDB
     */
    enable_ondemand_throughput_mode?: boolean;
    /**
     * Table default write throughput. Supported by DynamoDB. Default: 1000.
     */
    provisioned_write_throughput?: number;
    /**
     * Table default read throughput. Supported by DynamoDB. Default: 300.
     */
    provisioned_read_throughput?: number;
    write_scale?: {
      /**
       * Should we enable autoscale for the table.
       */
      enabled?: boolean;
      /**
       * AWS AutoScaling role ARN
       */
      role_arn?: string;
      /**
       * DynamoDB minimum provision capacity. Default: 3000.
       */
      min_capacity?: number;
      /**
       * DynamoDB maximum provision capacity. Default: 6000.
       */
      max_capacity?: number;
      /**
       * DynamoDB minimum seconds between each autoscale up. Default: 1800.
       */
      out_cooldown?: number;
      /**
       * DynamoDB minimum seconds between each autoscale down. Default: 1800.
       */
      in_cooldown?: number;
      /**
       * DynamoDB target ratio of consumed capacity to provisioned capacity. Default: 80.
       */
      target?: number;
      [k: string]: unknown | undefined;
    };
    read_scale?: {
      /**
       * Should we enable autoscale for the table.
       */
      enabled?: boolean;
      /**
       * AWS AutoScaling role ARN
       */
      role_arn?: string;
      /**
       * DynamoDB minimum provision capacity. Default: 3000.
       */
      min_capacity?: number;
      /**
       * DynamoDB maximum provision capacity. Default: 6000.
       */
      max_capacity?: number;
      /**
       * DynamoDB minimum seconds between each autoscale up. Default: 1800.
       */
      out_cooldown?: number;
      /**
       * DynamoDB minimum seconds between each autoscale down. Default: 1800.
       */
      in_cooldown?: number;
      /**
       * DynamoDB target ratio of consumed capacity to provisioned capacity. Default: 80.
       */
      target?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * Enables on demand throughput provisioning for the storage provider (if supported). Applies only to tables which are not autoscaled. Supported by DynamoDB
     */
    enable_inactive_throughput_on_demand_mode?: boolean;
    /**
     * Table write throughput for inactive tables. Supported by DynamoDB. Default: 1.
     */
    inactive_write_throughput?: number;
    /**
     * Table read throughput for inactive tables. Supported by DynamoDB. Default: 300.
     */
    inactive_read_throughput?: number;
    inactive_write_scale?: {
      /**
       * Should we enable autoscale for the table.
       */
      enabled?: boolean;
      /**
       * AWS AutoScaling role ARN
       */
      role_arn?: string;
      /**
       * DynamoDB minimum provision capacity. Default: 3000.
       */
      min_capacity?: number;
      /**
       * DynamoDB maximum provision capacity. Default: 6000.
       */
      max_capacity?: number;
      /**
       * DynamoDB minimum seconds between each autoscale up. Default: 1800.
       */
      out_cooldown?: number;
      /**
       * DynamoDB minimum seconds between each autoscale down. Default: 1800.
       */
      in_cooldown?: number;
      /**
       * DynamoDB target ratio of consumed capacity to provisioned capacity. Default: 80.
       */
      target?: number;
      [k: string]: unknown | undefined;
    };
    inactive_read_scale?: {
      /**
       * Should we enable autoscale for the table.
       */
      enabled?: boolean;
      /**
       * AWS AutoScaling role ARN
       */
      role_arn?: string;
      /**
       * DynamoDB minimum provision capacity. Default: 3000.
       */
      min_capacity?: number;
      /**
       * DynamoDB maximum provision capacity. Default: 6000.
       */
      max_capacity?: number;
      /**
       * DynamoDB minimum seconds between each autoscale up. Default: 1800.
       */
      out_cooldown?: number;
      /**
       * DynamoDB minimum seconds between each autoscale down. Default: 1800.
       */
      in_cooldown?: number;
      /**
       * DynamoDB target ratio of consumed capacity to provisioned capacity. Default: 80.
       */
      target?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * Number of last inactive tables to enable write autoscale. Default: 4.
     */
    inactive_write_scale_lastn?: number;
    /**
     * Number of last inactive tables to enable read autoscale. Default: 4.
     */
    inactive_read_scale_lastn?: number;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface Memberlist {
  /**
   * Name of the node in memberlist cluster. Defaults to hostname.
   */
  node_name?: string;
  /**
   * Add random suffix to the node name.
   */
  randomize_node_name?: boolean;
  /**
   * The timeout for establishing a connection with a remote node, and for read/write operations.
   */
  stream_timeout?: Duration;
  /**
   * Multiplication factor used when sending out messages (factor * log(N+1)). Default: 4.
   */
  retransmit_factor?: number;
  /**
   * How often to use pull/push sync.
   */
  pull_push_interval?: Duration;
  /**
   * How often to gossip.
   */
  gossip_interval?: Duration;
  /**
   * How many nodes to gossip to. Default: 3.
   */
  gossip_nodes?: number;
  /**
   * How long to keep gossiping to dead nodes, to give them chance to refute their death.
   */
  gossip_to_dead_nodes_time?: Duration;
  /**
   * How soon can dead node's name be reclaimed with new address. 0 to disable.
   */
  dead_node_reclaim_time?: Duration;
  /**
   * Enable message compression. This can be used to reduce bandwidth usage at the cost of slightly more CPU utilization.
   */
  compression_enabled?: boolean;
  /**
   * How frequently to notify watchers when a key changes. Can reduce CPU activity in large memberlist deployments. 0 to notify without delay.
   */
  notify_interval?: Duration;
  /**
   * Size of the internal queue for messages received from other nodes. Increasing this value may help to avoid dropping messages when the node is processing a large number of messages from other nodes. Default: 1024.
   */
  received_messages_queue_size?: number;
  /**
   * Size of the per-key internal queue for processing messages received from other nodes. Increasing this value may help to avoid dropping per-key updates when the node is processing many updates for the same key. Default: 1024.
   */
  processed_messages_queue_size?: number;
  /**
   * Compression algorithm used for outgoing messages when -memberlist.compression-enabled is true. Supported values: lzw, snappy. Ignored when -memberlist.compression-enabled is false.
   */
  compression_algorithm?: string;
  /**
   * Gossip address to advertise to other members in the cluster. Used for NAT traversal.
   */
  advertise_addr?: string;
  /**
   * Gossip port to advertise to other members in the cluster. Used for NAT traversal. Default: 7946.
   */
  advertise_port?: number;
  /**
   * The cluster label is an optional string to include in outbound packets and gossip streams. Other members in the memberlist cluster will discard any message whose label doesn't match the configured one, unless the 'cluster-label-verification-disabled' configuration option is set to true.
   */
  cluster_label?: string;
  /**
   * When true, memberlist doesn't verify that inbound packets and gossip streams have the cluster label matching the configured one. This verification should be disabled while rolling out the change to the configured cluster label in a live memberlist cluster.
   */
  cluster_label_verification_disabled?: boolean;
  /**
   * Other cluster members to join. Can be specified multiple times. It can be an IP, hostname or an entry specified in the DNS Service Discovery format.
   */
  join_members?: string[] | null;
  /**
   * Min backoff duration to join other cluster members.
   */
  min_join_backoff?: Duration;
  /**
   * Max backoff duration to join other cluster members.
   */
  max_join_backoff?: Duration;
  /**
   * Max number of retries to join other cluster members. Default: 10.
   */
  max_join_retries?: number;
  /**
   * Abort if this node fails the fast memberlist cluster joining procedure at startup. When enabled, it's guaranteed that other services, depending on memberlist, have an updated view over the cluster state when they're started.
   */
  abort_if_cluster_fast_join_fails?: boolean;
  /**
   * Minimum number of seed nodes that must be successfully joined during fast-join for it to succeed. Only applies when -memberlist.abort-if-fast-join-fails is enabled. Default: 1.
   */
  abort_if_cluster_fast_join_fails_min_nodes?: number;
  /**
   * If this node fails to join memberlist cluster, abort.
   */
  abort_if_cluster_join_fails?: boolean;
  /**
   * If not 0, how often to rejoin the cluster. Occasional rejoin can help to fix the cluster split issue, and is harmless otherwise. For example when using only few components as a seed nodes (via -memberlist.join), then it's recommended to use rejoin. If -memberlist.join points to dynamic service that resolves to all gossiping nodes (eg. Kubernetes headless service), then rejoin is not needed.
   */
  rejoin_interval?: Duration;
  /**
   * Seed nodes to use for periodic rejoin. Takes precedence over -memberlist.join for rejoining. If not specified, -memberlist.join is used. Can be specified multiple times or as a comma-separated list. Supports IP, hostname, or DNS Service Discovery format.
   */
  rejoin_seed_nodes?: string[] | null;
  /**
   * How long to keep LEFT ingesters in the ring.
   */
  left_ingesters_timeout?: Duration;
  /**
   * How long to keep obsolete entries in the KV store.
   */
  obsolete_entries_timeout?: Duration;
  /**
   * Timeout for leaving memberlist cluster.
   */
  leave_timeout?: Duration;
  /**
   * Timeout for broadcasting all remaining locally-generated updates to other nodes when shutting down. Only used if there are nodes left in the memberlist cluster, and only applies to locally-generated updates, not to broadcast messages that are result of incoming gossip updates. 0 = no timeout, wait until all locally-generated updates are sent.
   */
  broadcast_timeout_for_local_updates_on_shutdown?: Duration;
  /**
   * How much space to use for keeping received and sent messages in memory for troubleshooting (two buffers). 0 to disable. Default: 0.
   */
  message_history_buffer_bytes?: number;
  /**
   * Size of the buffered channel for the WatchPrefix function. Default: 128.
   */
  watch_prefix_buffer_size?: number;
  /**
   * Minimum delay between CAS retries after a version mismatch. 0 disables the delay.
   */
  cas_retry_min_backoff?: Duration;
  /**
   * Maximum delay between CAS retries after a version mismatch. Only takes effect if cas-retry-min-backoff is also set.
   */
  cas_retry_max_backoff?: Duration;
  /**
   * Cache the serialized form of each key, so that push/pull sync doesn't re-encode entries that haven't changed since the last sync. Reduces CPU and lock contention in large clusters, at the cost of memory proportional to the size of the KV store.
   */
  local_state_cache_enabled?: boolean;
  /**
   * IP address to listen on for gossip messages. Multiple addresses may be specified. Defaults to 0.0.0.0
   */
  bind_addr?: string[] | null;
  /**
   * Port to listen on for gossip messages. Default: 7946.
   */
  bind_port?: number;
  /**
   * Timeout used when connecting to other nodes to send packet.
   */
  packet_dial_timeout?: Duration;
  /**
   * Timeout for writing 'packet' data.
   */
  packet_write_timeout?: Duration;
  /**
   * Maximum number of concurrent writes to other nodes. Default: 3.
   */
  max_concurrent_writes?: number;
  /**
   * Timeout for acquiring one of the concurrent write slots. After this time, the message will be dropped.
   */
  acquire_writer_timeout?: Duration;
  /**
   * Enable TLS on the memberlist transport layer.
   */
  tls_enabled?: boolean;
  zone_aware_routing?: {
    /**
     * Enable zone-aware routing for memberlist gossip.
     */
    enabled?: boolean;
    /**
     * Availability zone where this node is running.
     */
    instance_availability_zone?: string;
    /**
     * Role of this node in the cluster. Valid values: member, bridge.
     */
    role?: string;
    [k: string]: unknown | undefined;
  };
  propagation_delay_tracker?: {
    /**
     * Enable the propagation delay tracker to measure gossip propagation delay.
     */
    enabled?: boolean;
    /**
     * How often to publish beacons for propagation tracking.
     */
    beacon_interval?: Duration;
    /**
     * How long a beacon lives before being garbage collected.
     */
    beacon_lifetime?: Duration;
    /**
     * Log warning when beacon propagation delay exceeds this threshold. 0 disables logging.
     */
    log_beacons_latency_longer_than?: Duration;
    [k: string]: unknown | undefined;
  };
  /**
   * Path to the client certificate, which will be used for authenticating with the server. Also requires the key path to be configured.
   */
  tls_cert_path?: string;
  /**
   * Path to the key for the client certificate. Also requires the client certificate to be configured.
   */
  tls_key_path?: string;
  /**
   * Path to the CA certificates to validate server certificate against. If not set, the host's root CA certificates are used.
   */
  tls_ca_path?: string;
  /**
   * Override the expected name on the server certificate.
   */
  tls_server_name?: string;
  /**
   * Skip validating server certificate.
   */
  tls_insecure_skip_verify?: boolean;
  /**
   * Override the default cipher suite list (separated by commas). Allowed values:
   *
   * Secure Ciphers:
   * - TLS_AES_128_GCM_SHA256
   * - TLS_AES_256_GCM_SHA384
   * - TLS_CHACHA20_POLY1305_SHA256
   * - TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA
   * - TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA
   * - TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA
   * - TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA
   * - TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256
   * - TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384
   * - TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256
   * - TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384
   * - TLS_ECDHE_RSA_WITH_CHACHA20_POLY1305_SHA256
   * - TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305_SHA256
   *
   * Insecure Ciphers:
   * - TLS_RSA_WITH_RC4_128_SHA
   * - TLS_RSA_WITH_3DES_EDE_CBC_SHA
   * - TLS_RSA_WITH_AES_128_CBC_SHA
   * - TLS_RSA_WITH_AES_256_CBC_SHA
   * - TLS_RSA_WITH_AES_128_CBC_SHA256
   * - TLS_RSA_WITH_AES_128_GCM_SHA256
   * - TLS_RSA_WITH_AES_256_GCM_SHA384
   * - TLS_ECDHE_ECDSA_WITH_RC4_128_SHA
   * - TLS_ECDHE_RSA_WITH_RC4_128_SHA
   * - TLS_ECDHE_RSA_WITH_3DES_EDE_CBC_SHA
   * - TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256
   * - TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256
   *
   */
  tls_cipher_suites?: string;
  /**
   * Override the default minimum TLS version. Allowed values: VersionTLS10, VersionTLS11, VersionTLS12, VersionTLS13
   */
  tls_min_version?: string;
  [k: string]: unknown | undefined;
}
export interface Logline {
  index?: {
    /**
     * Index format version written to meta.json. Defaults to the current version.
     */
    version?: string;
    /**
     * N-gram length used to build and to query the index. It is not recorded in the index, so every component must use the same value. Default: 6.
     */
    ngram_length?: number;
    /**
     * Time range each document covers, for example 1s or 16s.
     */
    document_interval?: Duration;
    /**
     * Number of high stream-fingerprint bits that select a document shard (index version v5 only). Each document interval is split into 2^bits shards, and a document covers one interval of the streams in one shard. From 0 to 7; 0 disables document sharding. v3 and v4 ignore it. Default: 5.
     */
    document_shard_bits?: number;
    /**
     * Store n-grams covering more than this fraction of a full day's documents as match-all. 0 uses the format default (v3: 0.20). Default: 0.
     */
    density_threshold?: number;
    /**
     * Number of n-gram shards per date. Either 0 or 1 disables sharding (one file per date). Default: 0.
     */
    shard_count?: number;
    /**
     * Shard algorithm for n-gram routing. Valid values: first_byte, murmur3_mix.
     */
    shard_algorithm?: string;
    [k: string]: unknown | undefined;
  };
  store?: {
    /**
     * Path prefix for all objects in the bucket
     */
    bucket_prefix?: string;
    /**
     * How often to poll object storage for new indexes. The logline-scheduler target also plans compaction and deletes indexes at this interval.
     */
    poll_interval?: Duration;
    /**
     * Number of concurrent meta.json fetches during poll. Default: 50.
     */
    poll_concurrency?: number;
    /**
     * Earliest trusted index date partition (YYYY-MM-DD) for query-path reads; required when logline is enabled
     */
    min_date?: string;
    [k: string]: unknown | undefined;
  };
  builder?: {
    kafka?: {
      /**
       * Comma-separated Kafka broker list. Defaults to the root kafka_config address.
       */
      address?: string;
      /**
       * Kafka topic to consume. Defaults to the root kafka_config topic.
       */
      topic?: string;
      /**
       * Kafka client ID. Defaults to the root kafka_config client ID, then to logline-index-builder.
       */
      client_id?: string;
      /**
       * Kafka dial timeout. Defaults to the root kafka_config dial timeout.
       */
      dial_timeout?: Duration;
      /**
       * Kafka SASL username. Defaults to the root kafka_config username.
       */
      sasl_username?: string;
      /**
       * Kafka SASL password. Defaults to the root kafka_config password.
       */
      sasl_password?: string;
      /**
       * Kafka SASL mechanism. Supported values: "PLAIN", "SCRAM-SHA-256", "SCRAM-SHA-512". Defaults to the root kafka_config mechanism, then to PLAIN.
       */
      sasl_mechanism?: string;
      /**
       * Kafka consumer group every builder replica joins. Deliberately not inherited from kafka_config.consumer_group: that is the ingesters' per-zone offset namespace, and sharing it makes the two sides overwrite each other's committed offsets.
       */
      consumer_group_name?: string;
      /**
       * Kafka consumer-group session timeout. A pod absent for longer than this is evicted from the group and its partitions rebalanced. Must not exceed the broker's group.max.session.timeout.ms.
       */
      session_timeout?: Duration;
      /**
       * Kafka static-membership ID (defaults to os.Hostname() if empty). Pod restarts within session-timeout rejoin without rebalance.
       */
      instance_id?: string;
      /**
       * Kafka ApiVersions max version. Defaults to the root kafka_config value. See -kafka.api-versions-max-version. Default: -1.
       */
      api_versions_max_version?: number;
      /**
       * Kafka max decompress batch bytes. Defaults to the root kafka_config value. See -kafka.max-decompress-batch-bytes. Default: -1.
       */
      max_decompress_batch_bytes?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * Duration of inactivity before flushing
     */
    flush_on_idle?: Duration;
    /**
     * Maximum age of the builder before flushing
     */
    flush_on_max_age?: Duration;
    /**
     * Full-flush trigger based on cumulative bytes of run files spilled to scratch disk by the active builder. Peak scratch usage reaches 2-3x this value during a flush (retiring builder's runs + its merged .lidx output + the fresh builder's runs), so size the scratch volume with that headroom. Default: 21474836480.
     */
    flush_on_max_bytes?: number;
    /**
     * Interval for periodic flush checks independent of the poll loop
     */
    flush_check_interval?: Duration;
    /**
     * Capacity of the in-memory postings buffer in (ngram, docID) pairs. Resident memory is ~24 bytes per pair, allocated up front (~460 MiB at the default), and a builder swap briefly holds two buffers — budget GOMEMLIMIT accordingly. Minimum 65536. Default: 20000000.
     */
    postings_buffer_pairs?: number;
    /**
     * Fraction of the postings buffer the sorted, deduped head must reach before a run is spilled to scratch disk. Higher packs runs denser (fewer, larger runs feed the merge). Must be > 0 and <= 0.95. Default: 0.7.
     */
    postings_spill_watermark?: number;
    /**
     * Number of parallel n-gram extract goroutines (1-4). Incident/catchup mode only: values above 1 multiply the resident sort-buffer floor (~480 MiB per goroutine at the default postings_buffer_pairs) and CPU demand for higher ingest throughput. Default 1 is the serial production path. Default: 1.
     */
    extract_threads?: number;
    /**
     * Maximum number of shards merged concurrently during flush (default 1 = serial). Must be between 1 and the shard count (unsharded indexes have one shard). Each concurrent shard holds its own rank maps and a 1 MiB read buffer per run, so memory and file descriptors scale with this value. Default: 1.
     */
    merge_threads?: number;
    /**
     * Directory where intermediate .lidx files are written
     */
    scratch_dir?: string;
    /**
     * Maximum time to wait at startup for the partition ring to be populated. Service startup fails if the ring is still empty after this — there is no silent fallback.
     */
    wait_ring_populated_timeout?: Duration;
    [k: string]: unknown | undefined;
  };
  query?: {
    /**
     * Enable logline filtering in the query path.
     */
    enabled?: boolean;
    /**
     * Run logline hint lookups passively for verification without modifying query execution
     */
    dry_run?: boolean;
    /**
     * Require X-Logline-Index header to activate hint narrowing
     */
    require_opt_in_header?: boolean;
    /**
     * Maximum concurrent hint index workers per query (default 64). Default: 0.
     */
    max_hint_parallel?: number;
    /**
     * Maximum needle sets a query is planned into. Filters with or and regexes with alternation give one set per branch. 1 keeps only the needles every branch shares. Default: 1.
     */
    max_conjunctions?: number;
    /**
     * Maximum time to wait for logline index hint lookup (default 15s)
     */
    hint_timeout?: Duration;
    /**
     * TTL for cached hint results. Uses Loki results cache backend; set to 0 to disable.
     */
    hint_cache_ttl?: Duration;
    /**
     * Max size in MB for embedded hint cache when no external backend is configured (default 100). Default: 0.
     */
    hint_cache_max_size_mb?: number;
    /**
     * Maximum number of hint ranges attached to one split or shard sub-request. When a sub-request has more hint ranges than this limit, Loki merges the smallest gaps between each document shard's ranges until it fits. The merged ranges still cover every match. 0 disables the limit. Default: 100000.
     */
    max_hint_ranges_per_request?: number;
    [k: string]: unknown | undefined;
  };
  correctness?: {
    /**
     * Comma-separated Loki query endpoint base URLs
     */
    loki_query_endpoints?: string[] | null;
    /**
     * Tenant ID to send via X-Scope-OrgID
     */
    tenant_id?: string;
    /**
     * Delay between correctness verification cycles
     */
    query_interval?: Duration;
    /**
     * Minimum randomized query range duration
     */
    query_range_min?: Duration;
    /**
     * Maximum randomized query range duration
     */
    query_range_max?: Duration;
    /**
     * Maximum lookback from now for randomized query ranges. Combined with started_at as max(started_at, now-max_lookback).
     */
    max_lookback?: Duration;
    /**
     * HTTP timeout for each Loki request
     */
    request_timeout?: Duration;
    /**
     * Timeout for a full correctness cycle
     */
    cycle_timeout?: Duration;
    /**
     * Minimum backoff delay after cycle failures
     */
    error_backoff_min?: Duration;
    /**
     * Maximum backoff delay after cycle failures
     */
    error_backoff_max?: Duration;
    /**
     * Maximum log lines requested from Loki when selecting a test needle. Default: 200.
     */
    log_query_limit?: number;
    /**
     * Override the service start time (RFC3339). When set, query ranges may begin at this time instead of now.
     */
    started_at?: string | number;
    [k: string]: unknown | undefined;
  };
  compaction?: {
    /**
     * Maximum total size of the indexes merged by one compaction job. Indexes larger than this are never compacted. Default: 2GiB.
     */
    max_job_size?: ByteSize;
    /**
     * How long a compaction job may run before it is considered failed and reassigned.
     */
    job_timeout?: Duration;
    /**
     * Directory holding the state of in-flight compaction jobs. Required by the logline-scheduler target. It must be on durable storage, otherwise a restart can merge the same indexes twice.
     */
    job_state_dir?: string;
    /**
     * Base URL compaction jobs are requested from, for example http://logline-scheduler:3100. Required by the logline-compactor target.
     */
    scheduler_address?: string;
    /**
     * Identifier of this compactor. Defaults to the hostname.
     */
    compactor_id?: string;
    /**
     * Number of source indexes a compaction job opens in parallel. Default: 4.
     */
    download_concurrency?: number;
    /**
     * Postings encoding of merged indexes, delta-varint or elias-fano. Every component that reads indexes must support elias-fano before it is enabled. Sources are read in whatever encoding they were written with, so the setting can be changed at any time.
     */
    postings_encoding?: string;
    [k: string]: unknown | undefined;
  };
  retention?: {
    /**
     * How long an index is kept after compaction merged it into a larger index. Readers holding an older view of the store can still open it during this window.
     */
    compacted_source_delete_delay?: Duration;
    /**
     * Number of indexes deleted in parallel. Default: 20.
     */
    delete_concurrency?: number;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface RuntimeConfig {
  /**
   * How often to check runtime config files.
   */
  period?: Duration;
  /**
   * Comma separated list of yaml files with the configuration that can be updated at runtime. Runtime config files will be merged from left to right.
   */
  file?: string;
  /**
   * HTTP client timeout when fetching runtime config from URLs.
   */
  http_client_timeout?: Duration;
  http_client_cluster_validation?: {
    /**
     * Primary cluster validation label.
     */
    label?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Disable HTTP keep-alive for the runtime config HTTP client. When enabled, each reload opens a new connection, which prevents long-lived connections from being pinned to a single backend when the runtime config URL is served by multiple replicas behind a connection-level (L4) load balancer, such as a Kubernetes Service.
   */
  http_client_disable_keep_alives?: boolean;
  [k: string]: unknown | undefined;
}
export interface OperationalConfig {
  /**
   * Log every new stream created by a push request (very verbose, recommend to enable via runtime config only).
   */
  log_stream_creation?: boolean;
  /**
   * Log every push request (very verbose, recommend to enable via runtime config only).
   */
  log_push_request?: boolean;
  /**
   * Log a commutative hash of the labels for all streams in a push request. In some cases this can potentially be used as an identifier of the agent sending the stream. Calculating hashes is epensive so only enable as needed.
   */
  log_hash_of_labels?: boolean;
  /**
   * Log every stream in a push request (very verbose, recommend to enable via runtime config only).
   */
  log_push_request_streams?: boolean;
  /**
   * Only show streams that match a provided IP address, LogPushRequestStreams must be enabled. Can be used multiple times to filter by multiple IPs.
   */
  filter_push_request_streams_ips?: string[] | null;
  /**
   * Log service name discovery (very verbose, recommend to enable via runtime config only).
   */
  log_service_name_discovery?: boolean;
  /**
   * Log metrics for duplicate lines received.
   */
  log_duplicate_metrics?: boolean;
  /**
   * Log stream info for duplicate lines received
   */
  log_duplicate_stream_info?: boolean;
  /**
   * Log which OTLP resource and scope attributes are expanded into structured metadata, for a rate limited subset of push requests. Only attribute names and sizes are logged, never values.
   */
  log_otlp_attribute_expansion?: boolean;
  /**
   * Log push errors with a rate limited logger, will show client push errors without overly spamming logs.
   */
  limited_log_push_errors?: boolean;
  [k: string]: unknown | undefined;
}
export interface Tracing {
  /**
   * Set to false to disable tracing.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
export interface Analytics {
  /**
   * Enable anonymous usage reporting.
   */
  reporting_enabled?: boolean;
  /**
   * URL to which reports are sent
   */
  usage_stats_url?: string;
  /**
   * URL to the proxy server
   */
  proxy_url?: string;
  /**
   * The TLS configuration.
   */
  tls_config?: TlsConfig;
  [k: string]: unknown | undefined;
}
export interface Profiling {
  /**
   * Sets the value for runtime.SetBlockProfilingRate. Default: 0.
   */
  block_profile_rate?: number;
  /**
   * Sets the value for runtime.SetCPUProfileRate. Default: 0.
   */
  cpu_profile_rate?: number;
  /**
   * Sets the value for runtime.SetMutexProfileFraction. Default: 0.
   */
  mutex_profile_fraction?: number;
  [k: string]: unknown | undefined;
}
export interface Common {
  path_prefix?: string;
  storage?: {
    /**
     * The s3_storage_config block configures the connection to Amazon S3 object storage backend.
     */
    s3?: S3StorageConfig;
    /**
     * The gcs_storage_config block configures the connection to Google Cloud Storage object storage backend.
     */
    gcs?: GcsStorageConfig;
    /**
     * The azure_storage_config block configures the connection to Azure object storage backend.
     */
    azure?: AzureStorageConfig;
    /**
     * The alibabacloud_storage_config block configures the connection to Alibaba Cloud Storage object storage backend.
     */
    alibabacloud?: AlibabacloudStorageConfig;
    /**
     * The bos_storage_config block configures the connection to Baidu Object Storage (BOS) object storage backend.
     */
    bos?: BosStorageConfig;
    /**
     * The swift_storage_config block configures the connection to OpenStack Object Storage (Swift) object storage backend.
     */
    swift?: SwiftStorageConfig;
    filesystem?: {
      /**
       * Directory to store chunks in.
       */
      chunks_directory?: string;
      /**
       * Directory to store rules in.
       */
      rules_directory?: string;
      [k: string]: unknown | undefined;
    };
    hedging?: {
      /**
       * If set to a non-zero value a second request will be issued at the provided duration. Default is 0 (disabled)
       */
      at?: Duration;
      /**
       * The maximum of hedge requests allowed. Default: 2.
       */
      up_to?: number;
      /**
       * The maximum of hedge requests allowed per seconds. Default: 5.
       */
      max_per_second?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * The cos_storage_config block configures the connection to IBM Cloud Object Storage (COS) backend.
     */
    cos?: CosStorageConfig;
    congestion_control?: {
      /**
       * Use storage congestion control (default: disabled).
       */
      enabled?: boolean;
      controller?: {
        /**
         * Congestion control strategy to use (default: none, options: 'aimd').
         */
        strategy?: string;
        aimd?: {
          /**
           * AIMD starting throughput window size: how many requests can be sent per second (default: 2000). Default: 2000.
           */
          start?: number;
          /**
           * AIMD maximum throughput window size: upper limit of requests sent per second (default: 10000). Default: 10000.
           */
          upper_bound?: number;
          /**
           * AIMD backoff factor when upstream service is throttled to decrease number of requests sent per second (default: 0.5). Default: 0.5.
           */
          backoff_factor?: number;
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
      retry?: {
        /**
         * Congestion control retry strategy to use (default: none, options: 'limited').
         */
        strategy?: string;
        /**
         * Maximum number of retries allowed. Default: 2.
         */
        limit?: number;
        [k: string]: unknown | undefined;
      };
      hedging?: {
        config?: {
          at?: Duration;
          up_to?: number;
          max_per_second?: number;
          [k: string]: unknown | undefined;
        };
        /**
         * Congestion control hedge strategy to use (default: none, options: 'limited').
         */
        strategy?: string;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * The thanos_object_store_config block configures the connection to object storage backend using thanos-io/objstore clients. This will become the default way of configuring object store clients in future releases. Currently this is opt-in and takes effect only when `-use-thanos-objstore` is set to true. common.storage.object-store
     */
    object_store?: ThanosObjectStoreConfig;
    [k: string]: unknown | undefined;
  };
  persist_tokens?: boolean;
  replication_factor?: number;
  ring?: {
    kvstore?: {
      /**
       * Backend storage to use for the ring. Supported values are: consul, etcd, inmemory, memberlist, multi.
       */
      store?: string;
      /**
       * The prefix for the keys in the store. Should end with a /.
       */
      prefix?: string;
      /**
       * Configuration for a Consul client. Only applies if the selected kvstore is consul.
       */
      consul?: Consul;
      /**
       * Configuration for an ETCD v3 client. Only applies if the selected kvstore is etcd.
       */
      etcd?: Etcd;
      multi?: {
        /**
         * Primary backend storage used by multi-client.
         */
        primary?: string;
        /**
         * Secondary backend storage used by multi-client.
         */
        secondary?: string;
        /**
         * Mirror writes to secondary store.
         */
        mirror_enabled?: boolean;
        /**
         * Timeout for storing value to secondary store.
         */
        mirror_timeout?: Duration;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * Period at which to heartbeat to the ring. 0 = disabled.
     */
    heartbeat_period?: Duration;
    /**
     * The heartbeat timeout after which compactors are considered unhealthy within the ring. 0 = never (timeout disabled).
     */
    heartbeat_timeout?: Duration;
    /**
     * File path where tokens are stored. If empty, tokens are not stored at shutdown and restored at startup.
     */
    tokens_file_path?: string;
    /**
     * True to enable zone-awareness and replicate blocks across different availability zones.
     */
    zone_awareness_enabled?: boolean;
    /**
     * Number of tokens to own in the ring. Default: 128.
     */
    num_tokens?: number;
    /**
     * Factor for data replication. Default: 3.
     */
    replication_factor?: number;
    /**
     * Instance ID to register in the ring.
     */
    instance_id?: string;
    /**
     * Name of network interface to read address from.
     */
    instance_interface_names?: string[] | null;
    /**
     * Port to advertise in the ring (defaults to server.grpc-listen-port). Default: 0.
     */
    instance_port?: number;
    /**
     * IP address to advertise in the ring.
     */
    instance_addr?: string;
    /**
     * The availability zone where this instance is running. Required if zone-awareness is enabled.
     */
    instance_availability_zone?: string;
    /**
     * Enable using a IPv6 instance address.
     */
    instance_enable_ipv6?: boolean;
    [k: string]: unknown | undefined;
  };
  instance_interface_names?: string[] | null;
  instance_addr?: string;
  /**
   * the http address of the compactor in the form http://host:port
   */
  compactor_address?: string;
  /**
   * the grpc address of the compactor in the form host:port
   */
  compactor_grpc_address?: string;
  /**
   * Experimental: path to use for temporary data, where scratch data is supported.
   */
  scratch_path?: string;
  [k: string]: unknown | undefined;
}
