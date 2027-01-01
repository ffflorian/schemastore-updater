/* eslint-disable */

/**
 * An integer written as a string. Garnet reads numbers from strings.
 */
export type IntegerString = string;
/**
 * A number written as a string. Garnet reads numbers from strings.
 */
export type NumberString = string;

/**
 * Configuration file (garnet.conf) for the Garnet cache-store server. Settings not specified use the values in defaults.conf.
 * https://microsoft.github.io/garnet/docs/getting-started/configuration
 */
export interface GarnetServerConfiguration {
  /**
   * Port to run server on
   *
   * @default 6379
   */
  Port?: number | IntegerString;
  /**
   * Whitespace or comma separated string of IP addresses to bind server to (default: any)
   */
  Address?: string | null;
  /**
   * Client-advertised port. Also used by peers unless cluster-port is set.
   *
   * @default 0
   */
  ClusterAnnouncePort?: number | IntegerString;
  /**
   * Client-advertised IP address. Also used by peers unless cluster-address is set.
   */
  ClusterAnnounceIp?: string | null;
  /**
   * Client-advertised hostname.
   */
  ClusterAnnounceHostname?: string | null;
  /**
   * IP address advertised for peer connections. Defaults to the client-advertised IP address.
   */
  ClusterAddress?: string | null;
  /**
   * Port advertised for peer connections. Defaults to the client-advertised port.
   */
  ClusterPort?: number | IntegerString | null;
  /**
   * Determines the endpoint type to be advertised to other nodes. (value options: ip, hostname, unknown)
   *
   * @default "ip"
   */
  ClusterPreferredEndpointType?: 'Ip' | 'Hostname' | 'Unknown' | 'ip' | 'hostname' | 'unknown';
  /**
   * Total main-log memory (inline and heap) to use, in bytes. Does not need to be a power of 2
   *
   * @default "16g"
   */
  LogMemorySize?: string;
  /**
   * Size of each main-log page in bytes (rounds down to power of 2; minimum 512).
   *
   * @default "16m"
   */
  PageSize?: string;
  /**
   * Number of main-log pages (rounds down to power of 2). This allows specifying less pages initially than LogMemorySize divided by PageSize.
   *
   * @default 0
   */
  PageCount?: number | IntegerString;
  /**
   * Size of each main-log segment in bytes on disk (rounds down to power of 2)
   *
   * @default "1g"
   */
  SegmentSize?: string;
  /**
   * Size of each object-log segment in bytes on disk (rounds down to power of 2)
   *
   * @default "1g"
   */
  ObjectLogSegmentSize?: string;
  /**
   * Start size of hash index in bytes (rounds down to power of 2)
   *
   * @default "128m"
   */
  IndexMemorySize?: string;
  /**
   * Max size of hash index in bytes (rounds down to power of 2)
   *
   * @default ""
   */
  IndexMaxMemorySize?: string | null;
  /**
   * Route large memory regions (log pages / hash index / recovery frames) through a native (off-managed-heap) direct-VM allocator (mmap/VirtualAlloc) instead of the GC heap. No native library is required. When enabled, this memory is outside the managed GC heap: size GCHeapHardLimit to leave headroom and monitor 'native_allocator_bytes' in INFO memory.
   *
   * @default false
   */
  UseNativeAllocator?: boolean;
  /**
   * Select the per-level ConcurrentQueue SectorAlignedBufferPool instead of the default origin-return (per-thread) pool. The origin-return pool returns each buffer to the thread that allocated it, so it scales with concurrent IO-completion threads under a per-pool byte budget.
   *
   * @default false
   */
  UseLegacyBufferPool?: boolean;
  /**
   * Per-pool managed byte budget for the default origin-return SectorAlignedBufferPool (ignored when --use-legacy-buffer-pool is set). Bounds the total cacheable buffer bytes across all IO-completion threads, reserving 25% for small size-classes and 75% for large so large record/flush buffers cannot starve caching of hot small buffers. Requests above the pooled ceiling, or beyond the budget, allocate on demand and free on return (bounded memory, lower reuse). Set to 0 to disable buffer caching entirely (every IO buffer is allocated on demand and reclaimed by the GC; applies to both pool backends). E.g. 1g, 8g.
   *
   * @default "1g"
   */
  BufferPoolMemoryBudget?: string;
  /**
   * Percentage of log memory that is kept mutable
   *
   * @default 90
   */
  MutablePercent?: number | IntegerString;
  /**
   * Enables read cache for faster access to on-disk records.
   *
   * @default false
   */
  EnableReadCache?: boolean;
  /**
   * Total readcache-log memory (inline and heap) to use if readcache is enabled, in bytes. Does not need to be a power of 2
   *
   * @default "1g"
   */
  ReadCacheMemorySize?: string;
  /**
   * Size of each read cache page in bytes (rounds down to power of 2; minimum 512).
   *
   * @default "4m"
   */
  ReadCachePageSize?: string;
  /**
   * Number of readcache-log pages (rounds down to power of 2). This allows specifying less pages initially than ReadCacheMemorySize divided by ReadCachePageSize.
   *
   * @default 0
   */
  ReadCachePageCount?: number | IntegerString;
  /**
   * Enable tiering of records (hybrid log) to storage, to support a larger-than-memory store. Use --logdir to specify storage directory.
   *
   * @default false
   */
  EnableStorageTier?: boolean;
  /**
   * When records are read from the main store's in-memory immutable region or storage device, copy them to the tail of the log.
   *
   * @default false
   */
  CopyReadsToTail?: boolean;
  /**
   * Storage directory for tiered records (hybrid log), if storage tiering (--storage-tier) is enabled. Uses current directory if unspecified.
   */
  LogDir?: string | null;
  /**
   * Storage directory for checkpoints. Uses logdir if unspecified.
   */
  CheckpointDir?: string | null;
  /**
   * Recover from latest checkpoint and log, if present.
   *
   * @default false
   */
  Recover?: boolean;
  /**
   * Disable pub/sub feature on server.
   *
   * @default false
   */
  DisablePubSub?: boolean;
  /**
   * Page size of log used for pub/sub (rounds down to power of 2)
   *
   * @default "4k"
   */
  PubSubPageSize?: string;
  /**
   * Disable support for data structure objects.
   *
   * @default false
   */
  DisableObjects?: boolean;
  /**
   * Enable cluster.
   *
   * @default false
   */
  EnableCluster?: boolean;
  /**
   * Start with clean cluster config.
   *
   * @default false
   */
  CleanClusterConfig?: boolean;
  /**
   * Number of parallel migrate tasks to spawn when SLOTS or SLOTSRANGE option is used.
   *
   * @default 1
   */
  ParallelMigrateTaskCount?: number | IntegerString;
  /**
   * Maximum keys collected per slot migration batch (1024-262143). Network buffers may split a batch into smaller sends.
   *
   * @default 262143
   */
  MigrateKeySendBatchSize?: number | IntegerString;
  /**
   * Gather the next slot-migration key batch while the active batch is shipped (default: false). When false, scan only after shipping and deletion complete.
   *
   * @default false
   */
  UseScanAheadMigration?: boolean;
  /**
   * Migration client send-buffer size, independent of log page size (rounds down to a power of 2; at least 1k and below 2g). Defaults to log page size. Larger records are chunked.
   */
  MigrationSendBufferSize?: string | null;
  /**
   * Maximum unacknowledged migration batches per worker, from 1 to 64 (1 disables pipelining). Batches are processed synchronously before acknowledgment.
   *
   * @default 1
   */
  MigrationPipelineDepth?: number | IntegerString;
  /**
   * Maximum eligible source keys deleted per epoch-protected migration scope (positive integer, default: 256). Larger values hold epoch protection longer.
   *
   * @default 256
   */
  MigrationDeleteBatchSize?: number | IntegerString;
  /**
   * Authentication mode of Garnet. This impacts how AUTH command is processed and how clients are authenticated against Garnet. Value options: NoAuth, Password, Aad, ACL
   *
   * @default "NoAuth"
   */
  AuthenticationMode?:
    'NoAuth' | 'Password' | 'Aad' | 'ACL' | 'AclWithAad' | 'noauth' | 'password' | 'aad' | 'acl' | 'aclwithaad';
  /**
   * Authentication string for password authentication.
   */
  Password?: string | null;
  /**
   * Username to authenticate intra-cluster communication with.
   */
  ClusterUsername?: string | null;
  /**
   * Password to authenticate intra-cluster communication with.
   */
  ClusterPassword?: string | null;
  /**
   * External ACL user file.
   */
  AclFile?: string | null;
  /**
   * If true (default), the server refuses to start when an ACL rule references a custom (extension) command name that no loaded module has registered. Set to false to load unresolved names as-is and log warnings.
   *
   * @default true
   */
  AclStrictCustomCommands?: boolean;
  /**
   * The authority of AAD authentication.
   *
   * @default "https://login.microsoftonline.com"
   */
  AadAuthority?: string | null;
  /**
   * The audiences of AAD token for AAD authentication. Should be a comma separated string.
   */
  AadAudiences?: string | null;
  /**
   * The issuers of AAD token for AAD authentication. Should be a comma separated string.
   */
  AadIssuers?: string | null;
  /**
   * The authorized client app Ids for AAD authentication. Should be a comma separated string.
   */
  AuthorizedAadApplicationIds?: string | null;
  /**
   * Only valid for AclWithAAD mode. Validates username - expected to be OID of client app or a valid group's object id of which the client is part of.
   *
   * @default false
   */
  AadValidateUsername?: boolean | null;
  /**
   * Enable write ahead logging (append-only file).
   *
   * @default false
   */
  EnableAOF?: boolean;
  /**
   * Total AOF memory buffer used in bytes (rounds down to power of 2) - spills to disk after this limit. Must be at least twice AofPageSize.
   *
   * @default "128m"
   */
  AofMemorySize?: string;
  /**
   * Size of each AOF page in bytes (rounds down to power of 2). Must be at least twice the main-log PageSize, since an AOF entry can be as large as the underlying main-log record being written; object commands like LPUSH/HSET can push this even higher. When you raise this, also raise --aof-memory to at least 2x this value.
   *
   * @default "32m"
   */
  AofPageSize?: string;
  /**
   * Size of each AOF segment (file) in bytes on disk (rounds down to power of 2). This is the granularity at which AOF files are created and truncated.
   *
   * @default "1g"
   */
  AofSegmentSize?: string;
  /**
   * Number of AOF physical sublogs (i.e. TsavoriteLog instances) used (=1 equivalent to the legacy single log implementation >1: sharded log implementation.
   *
   * @default 1
   */
  AofPhysicalSublogCount?: number | IntegerString;
  /**
   * Number of replay tasks per physical sublog at the replica.
   *
   * @default 1
   */
  AofReplayTaskCount?: number | IntegerString;
  /**
   * Cross-sublog replay drift, in sequence-number units, tolerated on a replica before a replay-align barrier round is triggered. -1 disables the barrier.
   *
   * @default -1
   */
  AofReplayDriftThreshold?: number | IntegerString;
  /**
   * How often the cross-sublog drift is re-checked during replay, as a multiple of aof-replay-drift-threshold: one scan per (this value x threshold) sequence-number window system-wide, rotated across replay threads (window index mod virtual sublog count), firing a replay-align round when the drift exceeds the threshold. 0 = readers about to wait are the only round source.
   *
   * @default 1
   */
  AofReplayDriftCheckFreq?: number | IntegerString;
  /**
   * How long a replay thread spins at the replay-align barrier before sleeping: -1 = spin forever, 0 = never spin, >0 = spin up to that many microseconds then sleep.
   *
   * @default 0
   */
  AofReplayBarrierSpinUs?: number | IntegerString;
  /**
   * Polling frequency of the background task responsible for moving time ahead for all physical sublogs (Used only with physical sublog value >1).
   *
   * @default 10
   */
  AofTailWitnessFreqMs?: number | IntegerString;
  /**
   * Write ahead logging (append-only file) commit issue frequency in milliseconds. 0 = issue an immediate commit per operation, -1 = manually issue commits using COMMITAOF command
   *
   * @default 0
   */
  CommitFrequencyMs?: number | IntegerString;
  /**
   * Wait for AOF to flush the commit before returning results to client. Warning: will greatly increase operation latency.
   *
   * @default false
   */
  WaitForCommit?: boolean;
  /**
   * If true (default), when the AOF is recovered or a replica sync moves its tail, clear everything the AOF device holds above the tail before appending: remove or empty segment files above the tail's segment, zero data above the tail in that segment, and remove commit metadata for commits above the tail. This keeps a later recovery from adopting stale commits left there. Cleared data cannot be salvaged; see the configuration docs for risks.
   *
   * @default true
   */
  AofReplayClearAboveTail?: boolean;
  /**
   * Maximum size of AOF (rounds down to power of 2) after which unsafe truncation will be applied. Left empty AOF will grow without bound unless a checkpoint is taken
   *
   * @default ""
   */
  AofSizeLimit?: string | null;
  /**
   * Frequency (in secs) of execution of the AutoCheckpointBasedOnAofSizeLimit background task.
   *
   * @default 5
   */
  AofSizeLimitEnforceFrequencySecs?: number | IntegerString;
  /**
   * Background hybrid log compaction frequency in seconds. 0 = disabled (compaction performed before checkpointing instead)
   *
   * @default 0
   */
  CompactionFrequencySecs?: number | IntegerString;
  /**
   * Frequency in seconds at which the server automatically takes a background checkpoint of all active databases. 0 = disabled. The interval is the gap between checkpoints, not a fixed period.
   *
   * @default 0
   */
  CheckpointFrequencySecs?: number | IntegerString;
  /**
   * Frequency in seconds for the background task to perform object collection which removes expired members within object from memory. 0 = disabled. Use the HCOLLECT and ZCOLLECT API to collect on-demand.
   *
   * @default 0
   */
  ExpiredObjectCollectionFrequencySecs?: number | IntegerString;
  /**
   * Hybrid log compaction type. Value options: None - no compaction, Shift - shift begin address without compaction (data loss), Lookup - lookup each record in compaction range, for record liveness checking using hash chain (no data loss; recommended for production use), Scan - scan old pages and move live records to tail (no data loss; NOT RECOMMENDED - builds a temporary parallel KV index proportional to the keyspace, causing significant transient memory use; prefer Lookup)
   *
   * @default "None"
   */
  CompactionType?: 'None' | 'Shift' | 'Lookup' | 'Scan' | 'none' | 'shift' | 'lookup' | 'scan';
  /**
   * Forcefully delete the inactive segments immediately after the compaction strategy (type) is applied. If false, take a checkpoint to actually delete the older data files from disk.
   *
   * @default false
   */
  CompactionForceDelete?: boolean;
  /**
   * Number of log segments created on disk before compaction triggers.
   *
   * @default 32
   */
  CompactionMaxSegments?: number | IntegerString;
  /**
   * Enable Lua scripts on server.
   *
   * @default false
   */
  EnableLua?: boolean;
  /**
   * Run Lua scripts as a transaction (lock keys - run script - unlock keys).
   *
   * @default false
   */
  LuaTransactionMode?: boolean;
  /**
   * Percent of cluster nodes to gossip with at each gossip iteration.
   *
   * @default 100
   */
  GossipSamplePercent?: number | IntegerString;
  /**
   * Cluster mode gossip protocol per node sleep (in seconds) delay to send updated config.
   *
   * @default 5
   */
  GossipDelay?: number | IntegerString;
  /**
   * Delay (in seconds) applied once to the whole gossip client collection after a configuration swap before the previous clients begin graceful retirement.
   *
   * @default 5
   */
  GossipClientSwapGraceSecs?: number | IntegerString;
  /**
   * Cluster node timeout is the amount of seconds a node must be unreachable.
   *
   * @default 60
   */
  ClusterTimeout?: number | IntegerString;
  /**
   * Maximum time in seconds a replica spends retrying to restore the old primary after a failed CLUSTER FAILOVER that the primary had already accepted.
   *
   * @default 60
   */
  FailoverResetPrimaryTimeout?: number | IntegerString;
  /**
   * How frequently to flush cluster config unto disk to persist updates. =-1: never (memory only), =0: immediately (every update performs flush), >0: frequency in ms
   *
   * @default 0
   */
  ClusterConfigFlushFrequencyMs?: number | IntegerString;
  /**
   * Name for the client target host when using TLS connections in cluster mode.
   *
   * @default "GarnetTest"
   */
  ClusterTlsClientTargetHost?: string | null;
  /**
   * Enable TLS.
   *
   * @default false
   */
  EnableTLS?: boolean;
  /**
   * TLS certificate file name. Accepts a PKCS#12/PFX file or a PEM-encoded certificate (.pem, .crt, .cer); the format is auto-detected from the file's contents (example: testcert.pfx).
   */
  CertFileName?: string | null;
  /**
   * TLS certificate password (example: placeholder). For a PEM-encoded cert-file-name, this is instead treated as the path to a separate PEM private key file, if the key isn't already included in cert-file-name.
   */
  CertPassword?: string | null;
  /**
   * TLS certificate subject name.
   */
  CertSubjectName?: string | null;
  /**
   * TLS certificate refresh frequency in seconds (0 to disable).
   *
   * @default 0
   */
  CertificateRefreshFrequency?: number | IntegerString;
  /**
   * Whether client TLS certificate is required by the server.
   *
   * @default true
   */
  ClientCertificateRequired?: boolean;
  /**
   * Whether server TLS certificate is required by clients established on the server side, e.g., for cluster gossip and replication.
   *
   * @default true
   */
  ServerCertificateRequired?: boolean;
  /**
   * Certificate revocation check mode for certificate validation (NoCheck, Online, Offline).
   *
   * @default "NoCheck"
   */
  CertificateRevocationCheckMode?: 'NoCheck' | 'Online' | 'Offline' | 'nocheck' | 'online' | 'offline';
  /**
   * Seconds an accepted connection may take to complete its TLS handshake before the server closes it (0 to disable).
   *
   * @default 10
   */
  TlsHandshakeTimeout?: number | IntegerString;
  /**
   * Full path of file with issuer certificate for validation. If empty or null, validation against issuer will not be performed.
   *
   * @default ""
   */
  IssuerCertificatePath?: string | null;
  /**
   * Track latency of various events.
   *
   * @default false
   */
  LatencyMonitor?: boolean;
  /**
   * Resolution kept by the latency histograms, in significant decimal digits (0-5). This is relative accuracy at every magnitude: percentiles are reported to within 1 part in 10^N of the value, whether that value is microseconds or seconds. 2 (default) reports to ~1% at ~32KB per histogram, 1 to ~10% at ~5KB, 3 to ~0.1% at ~225KB.
   *
   * @default 2
   */
  LatencyMonitorPrecision?: number | IntegerString;
  /**
   * Track per-command usage statistics (calls, failures, rejections). Exposed via INFO COMMANDSTATS.
   *
   * @default false
   */
  CommandStatsMonitor?: boolean;
  /**
   * Threshold (microseconds) for logging command in the slow log. 0 to disable.
   *
   * @default 0
   */
  SlowLogThreshold?: number | IntegerString;
  /**
   * Maximum number of slow log entries to keep.
   *
   * @default 128
   */
  SlowLogMaxEntries?: number | IntegerString;
  /**
   * Metrics sampling frequency in seconds. Value of 0 disables metrics monitor task.
   *
   * @default 0
   */
  MetricsSamplingFrequency?: number | IntegerString;
  /**
   * Enabling quiet mode does not print server version and text art.
   *
   * @default false
   */
  QuietMode?: boolean;
  /**
   * Logging level. Value options: Trace, Debug, Information, Warning, Error, Critical, None
   *
   * @default "Warning"
   */
  LogLevel?:
    | 'Trace'
    | 'Debug'
    | 'Information'
    | 'Warning'
    | 'Error'
    | 'Critical'
    | 'None'
    | 'trace'
    | 'debug'
    | 'information'
    | 'warning'
    | 'error'
    | 'critical'
    | 'none';
  /**
   * Frequency (in seconds) of logging (used for tracking progress of long running operations e.g. migration)
   *
   * @default "5"
   */
  LoggingFrequency?: number | IntegerString;
  /**
   * Disable console logger.
   *
   * @default false
   */
  DisableConsoleLogger?: boolean;
  /**
   * Enable file logger and write to the specified path.
   */
  FileLogger?: string | null;
  /**
   * Minimum worker threads in thread pool, 0 uses the system default.
   *
   * @default 0
   */
  ThreadPoolMinThreads?: number | IntegerString;
  /**
   * Maximum worker threads in thread pool, 0 uses the system default.
   *
   * @default 0
   */
  ThreadPoolMaxThreads?: number | IntegerString;
  /**
   * Minimum IO completion threads in thread pool, 0 uses the system default.
   *
   * @default 0
   */
  ThreadPoolMinIOCompletionThreads?: number | IntegerString;
  /**
   * Maximum IO completion threads in thread pool, 0 uses the system default.
   *
   * @default 0
   */
  ThreadPoolMaxIOCompletionThreads?: number | IntegerString;
  /**
   * Maximum number of simultaneously active network connections across all listeners, or -1 for unlimited. Equivalent to the Redis maxclients parameter, and settable at runtime with CONFIG SET maxclients.
   *
   * @default 10000
   */
  NetworkConnectionLimit?: number | IntegerString;
  /**
   * Use Azure Page Blobs for storage instead of local storage.
   *
   * @default false
   */
  UseAzureStorage?: boolean;
  /**
   * The connection string to use when establishing connection to Azure Blobs Storage.
   */
  AzureStorageConnectionString?: string | null;
  /**
   * The URI to use when establishing connection to Azure Blobs Storage.
   */
  AzureStorageServiceUri?: string | null;
  /**
   * The managed identity to use when establishing connection to Azure Blobs Storage.
   */
  AzureStorageManagedIdentity?: string | null;
  /**
   * Whether and by how much should we throttle the disk IO for checkpoints: -1 - disable throttling; >= 0 - run checkpoint flush in separate task, sleep for specified time after each WriteAsync
   *
   * @default 0
   */
  CheckpointThrottleFlushDelayMs?: number | IntegerString;
  /**
   * Throttle FastCommit to write metadata once every K commits.
   *
   * @default 1000
   */
  FastCommitThrottleFreq?: number | IntegerString;
  /**
   * Throttle the maximum outstanding network sends per session.
   *
   * @default 8
   */
  NetworkSendThrottleMax?: number | IntegerString;
  /**
   * Seconds a client with network-send-throttle responses outstanding may go without accepting any data before the server closes its connection (0 to disable).
   *
   * @default 60
   */
  NetworkSendTimeout?: number | IntegerString;
  /**
   * Process-wide budget for the network buffers held by live client connections, shared across all listeners. While connections are few this is slack and each connection gets the full 128k send and receive buffers; once the budget divided by the live buffer count falls below that, the base size for new buffers adapts down toward a 16k floor so the total stays near the budget. Buffers still grow on demand beyond their base size, so large requests are unaffected. Set to 0 to disable adaptation, leaving per-connection buffers unbounded. E.g. 1g, 512m.
   *
   * @default "1g"
   */
  NetworkBufferMemoryBudget?: string | null;
  /**
   * Whether to use scatter-gather IO for a run of contiguous GET operations - useful to saturate disk random read IO. MGET always uses scatter-gather.
   *
   * @default true
   */
  EnableScatterGatherGet?: boolean;
  /**
   * Whether and by how much (milliseconds) should we throttle the replica sync: 0 - disable throttling
   *
   * @default 5
   */
  ReplicaSyncDelayMs?: number | IntegerString;
  /**
   * Throttle ClusterAppendLog when replica.AOFTailAddress - ReplicationOffset > AofReplayMaxLagBytes. 0: Synchronous replay, >=1: background replay with specified lag, -1: infinite lag
   *
   * @default -1
   */
  AofReplayMaxLagBytes?: number | IntegerString;
  /**
   * Stall primary AOF appends when the replication lag exceeds this budget, divided evenly per sublog (each sublog stalls at an even 1/m share). -1: disabled, >=1: max lag in bytes.
   *
   * @default -1
   */
  AofSyncMaxLagBytes?: number | IntegerString;
  /**
   * Use main-memory replication model.
   *
   * @default false
   */
  MainMemoryReplication?: boolean;
  /**
   * Use fast-aof-truncate replication model.
   *
   * @default false
   */
  FastAofTruncate?: boolean;
  /**
   * Used with fast-aof-truncate replication model. Take on demand checkpoint to avoid missing data when attaching
   *
   * @default true
   */
  OnDemandCheckpoint?: boolean;
  /**
   * Whether diskless replication is enabled or not.
   *
   * @default false
   */
  ReplicaDisklessSync?: boolean;
  /**
   * Maximum Tsavorite checkpoint transfer chunk on the primary (512 bytes to 512m, subject to device-sector alignment, rounds down to power of 2; default 16m). CONFIG SET applies to new transfers. Does not affect diskless sync, AOF streaming or RangeIndex files.
   *
   * @default "16m"
   */
  ReplicaDiskBasedSyncChunkSize?: string;
  /**
   * Maximum unacknowledged disk-based Tsavorite checkpoint chunks per replica on the primary (1-64, default 4; 1 disables pipelining). Depth times effective chunk size must not exceed 512 MiB. CONFIG SET applies to new transfers.
   *
   * @default 4
   */
  ReplicaDiskBasedSyncPipelineDepth?: number | IntegerString;
  /**
   * Received disk-based Tsavorite checkpoint chunks the replica may hold for its file writer, queued or being written, so it can receive the next chunk while writing (0-8, default 1; 0 writes each chunk before receiving the next). Each uses one chunk-sized buffer. Set on the replica; requires restart.
   *
   * @default 1
   */
  ReplicaDiskBasedSyncWriteBuffers?: number | IntegerString;
  /**
   * Issue disk-based Tsavorite checkpoint writes concurrently when the replica has more than one write buffer (default false). Does not change buffer limits or EOF completion. Set on the replica; requires restart.
   *
   * @default false
   */
  ReplicaDiskBasedSyncWriteBuffersConcurrently?: boolean;
  /**
   * Experimental whole disk-based checkpoint shipment/recovery metrics on cluster nodes (default false). No per-chunk counters; independent of DEBUG authorization. Requires restart; read-only CONFIG GET.
   *
   * @default false
   */
  ReplicaEnableBenchmarkTiming?: boolean;
  /**
   * Delay in diskless replication sync in seconds. =0: Immediately start diskless replication sync.
   *
   * @default 5
   */
  ReplicaDisklessSyncDelay?: number | IntegerString;
  /**
   * Timeout in seconds for replication sync operations.
   *
   * @default 5
   */
  ReplicaSyncTimeout?: number | IntegerString;
  /**
   * Timeout in seconds for replication attach operation.
   *
   * @default 60
   */
  ReplicaAttachTimeout?: number | IntegerString;
  /**
   * AOF replay size threshold for diskless replication, beyond which we will perform a full sync even if a partial sync is possible. Defaults to AOF memory size if not specified.
   *
   * @default ""
   */
  ReplicaDisklessSyncFullSyncAofThreshold?: string | null;
  /**
   * With fast-aof-truncate replication, use null device for AOF. Ensures no disk IO, but can cause data loss during replication.
   *
   * @default false
   */
  UseAofNullDevice?: boolean;
  /**
   * DEPRECATED: use DeviceType (--device-type) of Native instead.
   *
   * @default false
   */
  UseNativeDeviceLinux?: boolean;
  /**
   * Device type (Default, Native, RandomAccess, FileStream, AzureStorage, Null)
   *
   * @default "Default"
   */
  DeviceType?:
    | 'Default'
    | 'Native'
    | 'RandomAccess'
    | 'FileStream'
    | 'AzureStorage'
    | 'LocalMemory'
    | 'Null'
    | 'default'
    | 'native'
    | 'randomaccess'
    | 'filestream'
    | 'azurestorage'
    | 'localmemory'
    | 'null';
  /**
   * Linux-only IO backend for DeviceType=Native: Default (=libaio), Libaio, or Uring (io_uring). The shipped native library is built with -DUSE_URING=ON and requires liburing.so.2 at load time for all backends; a -DUSE_URING=OFF rebuild only needs libaio.
   *
   * @default "Default"
   */
  DeviceIoBackend?: 'Default' | 'Libaio' | 'Uring' | 'default' | 'libaio' | 'uring' | null;
  /**
   * Linux-only: Number of IO completion drain threads for DeviceType=Native (default 4, max 64). Under high concurrent pending-read load a single drainer convoys on the completion-signal path and collapses throughput; 4 removes that on both backends. On io_uring this scales further/more CPU-efficiently; libaio benefits less beyond a few.
   *
   * @default 4
   */
  DeviceCompletionThreads?: number | IntegerString;
  /**
   * Per-device max number of in-flight IOs (IDevice.ThrottleLimit). 0 = use the device's built-in default: 4096 for the Native device (deep NVMe / io_uring queues), 120 for the managed in-box devices. Raising this lets disk-bound workloads keep the queue depth high enough to saturate fast NVMe / io_uring backends. For DeviceType=LocalMemory (which has no device-wide throttle) this instead sets the per-ring in-flight capacity, rounded up to a power of two.
   *
   * @default 0
   */
  DeviceThrottleLimit?: number | IntegerString;
  /**
   * Linux-only, DeviceType=Native: number of independent kernel io_contexts / io_uring rings (ring COUNT), decoupled from --device-completion-threads. Critical for io_uring: set at or above submitter concurrency (roughly your connection count) so each submitter owns a ring and io_submit is contention-free; too few rings serialize submitters on a per-ring lock and cost up to ~3x. libaio is largely indifferent. 0 = device default.
   *
   * @default 0
   */
  DeviceIoContexts?: number | IntegerString;
  /**
   * Linux-only, DeviceType=Native: per-ring kernel submission depth (maxEvents for io_uring_queue_init / libaio io_setup). Orthogonal to --device-io-contexts (ring count) and --device-throttle-limit (aggregate in-flight). 0 = device default. Note: for libaio, io-contexts x queue-depth is drawn from the global fs.aio-max-nr budget.
   *
   * @default 0
   */
  DeviceQueueDepth?: number | IntegerString;
  /**
   * Linux-only, DeviceType=Native + --device-io-backend uring: enable io_uring SQPOLL (IORING_SETUP_SQPOLL) so a kernel thread polls the submission queue and submissions are syscall-free. Each ring gets its own poll thread (no IORING_SETUP_ATTACH_WQ) so submission stays parallel across rings. Ignored for libaio. Off by default (opt-in). NOTE: busy-polling kernel threads consume CPU; for high-IOPS multi-ring serving benchmark it against the default per-submit path.
   *
   * @default false
   */
  DeviceUringSqPoll?: boolean | null;
  /**
   * Linux-only, DeviceType=Native + --device-io-backend uring: io_uring SQPOLL poll-thread idle window in milliseconds (sq_thread_idle): how long the kernel poll thread spins after the last submit before parking. 0 = native default (10s). Only meaningful with --device-uring-sqpoll.
   *
   * @default 0
   */
  DeviceUringSqPollIdleMs?: number | IntegerString;
  /**
   * Linux-only, DeviceType=Native (libaio): target number of Native devices to fit within the machine-global fs.aio-max-nr libaio budget (default 32). libaio io_setup permanently reserves io-contexts x queue-depth events from that global budget per device, so the default per-device reservation is capped at fs.aio-max-nr / this, keeping at least this many devices creatable regardless of --device-completion-threads / --device-throttle-limit. The cap cannot go below one event per ring, so an explicit --device-io-contexts above the per-device share still exceeds it (warned). Raise fs.aio-max-nr, or lower this, to give each serving device a deeper reservation. Ignored for io_uring (no global budget) and non-Linux.
   *
   * @default 32
   */
  DeviceAioMaxDevices?: number | IntegerString;
  /**
   * #,#,...,#: For the main store, the sizes of records in each revivification bin, in order of increasing size. Supersedes the default --reviv; cannot be used with --reviv-in-chain-only
   */
  RevivBinRecordSizes?: (number | IntegerString)[] | null;
  /**
   * #,#,...,#: For the main store, the number of records in each bin: Default (not specified): If reviv-bin-record-sizes is specified, each bin is 256 records # (one value): If reviv-bin-record-sizes is specified, then all bins have this number of records, else error #,#,...,# (multiple values): If reviv-bin-record-sizes is specified, then it must be the same size as that array, else error Supersedes the default --reviv; cannot be used with --reviv-in-chain-only
   */
  RevivBinRecordCounts?: (number | IntegerString)[] | null;
  /**
   * #: Fraction of mutable in-memory log space, from the highest log address down to the read-only region, that is eligible for revivification.
   *
   * @default 1
   */
  RevivifiableFraction?: number | NumberString;
  /**
   * A shortcut to specify revivification with default power-of-2-sized bins. This default can be overridden by --reviv-in-chain-only or by the combination of reviv-bin-record-sizes and reviv-bin-record-counts.
   *
   * @default false
   */
  EnableRevivification?: boolean;
  /**
   * Search this number of next-higher bins if the search cannot be satisfied in the best-fitting bin. Requires --reviv or the combination of reviv-bin-record-sizes and reviv-bin-record-counts
   *
   * @default 0
   */
  RevivNumberOfBinsToSearch?: number | IntegerString;
  /**
   * Number of records to scan for best fit after finding first fit. Requires --reviv or the combination of reviv-bin-record-sizes and reviv-bin-record-counts 0: Use first fit #: Limit scan to this many records after first fit, up to the record count of the bin
   *
   * @default 0
   */
  RevivBinBestFitScanLimit?: number | IntegerString;
  /**
   * Revivify tombstoned records in tag chains only (do not use free list). Cannot be used with reviv-bin-record-sizes or reviv-bin-record-counts.
   *
   * @default false
   */
  RevivInChainOnly?: boolean;
  /**
   * Limit of items to return in one iteration of *SCAN command
   *
   * @default 1000
   */
  ObjectScanCountLimit?: number | IntegerString;
  /**
   * Enable DEBUG command for 'no', 'local' or 'all' connections
   *
   * @default "no"
   */
  EnableDebugCommand?: 'No' | 'Local' | 'Yes' | 'no' | 'local' | 'yes';
  /**
   * Enable MODULE command for 'no', 'local' or 'all' connections. Command can only load from paths listed in ExtensionBinPaths
   *
   * @default "no"
   */
  EnableModuleCommand?: 'No' | 'Local' | 'Yes' | 'no' | 'local' | 'yes';
  /**
   * Enable protected mode.
   *
   * @default "yes"
   */
  ProtectedMode?: 'False' | 'No' | 'True' | 'Yes' | 'false' | 'no' | 'true' | 'yes';
  /**
   * List of directories on server from which custom command binaries can be loaded by admin users. MODULE command also requires enable-module-command to be set
   */
  ExtensionBinPaths?: string[] | null;
  /**
   * Allow loading custom commands from digitally unsigned assemblies (not recommended)
   *
   * @default false
   */
  ExtensionAllowUnsignedAssemblies?: boolean | null;
  /**
   * Hash-index resize check frequency in seconds
   *
   * @default 60
   */
  IndexResizeFrequencySecs?: number | IntegerString;
  /**
   * Hash-index Overflow bucket count over total index size in percentage to trigger index resize
   *
   * @default 50
   */
  IndexResizeThreshold?: number | IntegerString;
  /**
   * Hash-index overflow bucket count over total index size in percentage at which allocation fails. Same unit as --index-resize-threshold and must exceed it. Overflow buckets chain linearly and are scanned by reads and upserts, so this is the average chain length allowed: 300 permits three overflow buckets per main bucket.
   *
   * @default 300
   */
  IndexOverflowThreshold?: number | IntegerString;
  /**
   * Maximum size of a key stored inline in the in-memory portion of the main log. Accepts a memory size (e.g. "1k", "128"). Must be in range [0, 1022] bytes; default is 1022.
   */
  MaxInlineKeySize?: string | null;
  /**
   * Maximum size of a value stored inline in the in-memory portion of the main log. Accepts a memory size (e.g. "4k", "15m"). Must be in range [0, 16777214] bytes; default is min (1m, PageSize / 2).
   */
  MaxInlineValueSize?: string | null;
  /**
   * Initial IO read size for records on disk. Accepts a memory size (e.g. 4k, 8k). Default is 128 bytes.
   */
  InitialIORecordSize?: string | null;
  /**
   * List of modules to be loaded
   */
  LoadModuleCS?: string[] | null;
  /**
   * Server boot-up should fail if errors happen during boot-up of AOF and checkpointing
   *
   * @default false
   */
  FailOnRecoveryError?: boolean;
  /**
   * Memory management mode for Lua scripts, must be set to Tracked or Managed to impose script limits
   *
   * @default "Native"
   */
  LuaMemoryManagementMode?: 'Native' | 'Tracked' | 'Managed' | 'native' | 'tracked' | 'managed';
  /**
   * Memory limit for a Lua instances while running a script, lua-memory-management-mode must be set to something other than Native to use this flag
   */
  LuaScriptMemoryLimit?: string | null;
  /**
   * Timeout for a Lua instance while running a script, specified in positive milliseconds (0 = disabled)
   *
   * @default 0
   */
  LuaScriptTimeoutMs?: number | IntegerString;
  /**
   * Behavior of redis.log(...) when called from Lua scripts. Defaults to Enable.
   *
   * @default "Enable"
   */
  LuaLoggingMode?: 'Enable' | 'Silent' | 'Disable' | 'enable' | 'silent' | 'disable';
  /**
   * If set, restricts the functions available in Lua scripts to given list.
   */
  LuaAllowedFunctions?: string[] | null;
  /**
   * Unix socket address path to bind server to
   */
  UnixSocketPath?: string | null;
  /**
   * Unix socket permissions in octal (Unix platforms only)
   *
   * @default 0
   */
  UnixSocketPermission?: number | IntegerString;
  /**
   * Max number of logical databases allowed in a single Garnet server instance
   *
   * @default 16
   */
  MaxDatabases?: number | IntegerString;
  /**
   * Frequency of background scan for expired key deletion, in seconds
   *
   * @default -1
   */
  ExpiredKeyDeletionScanFrequencySecs?: number | IntegerString;
  /**
   * Maximum frequency cluster Replicas will attempt to re-establish replicating their Primaries, in seconds
   *
   * @default 0
   */
  ClusterReplicationReestablishmentTimeout?: number | IntegerString;
  /**
   * If a Cluster Replica resumes with data, allow it to be served prior to a Primary being available
   *
   * @default false
   */
  ClusterReplicaResumeWithData?: boolean;
  /**
   * Enable Vector Sets (preview) - this feature (and associated commands) are incomplete, unstable, and subject to change while still in preview
   *
   * @default false
   */
  EnableVectorSetPreview?: boolean;
  /**
   * Configure how many replay tasks are used to replay VectorSet operations at the replica (default: 0 uses the machine CPU count)
   *
   * @default 0
   */
  VectorSetReplayTaskCount?: number | IntegerString;
  /**
   * Enable Range Index (preview) - this feature (and associated RI.* commands) are incomplete, unstable, and subject to change while still in preview
   *
   * @default false
   */
  EnableRangeIndexPreview?: boolean;
  /**
   * Configure how many quantization tasks are used to optimize Vector Set operations (default: 0 uses the machine CPU count; maximum: the machine CPU count)
   *
   * @default 0
   */
  VectorSetQuantizationTaskCount?: number | IntegerString;
  [k: string]: unknown | undefined;
}
