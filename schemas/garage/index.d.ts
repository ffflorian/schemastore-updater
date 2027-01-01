/* eslint-disable */

/**
 * Configuration file (`garage.toml`) for Garage, an S3-compatible distributed object storage service.
 * https://garagehq.deuxfleurs.fr/documentation/reference-manual/configuration/
 */
export type GarageConfiguration = (
  | {
      rpc_secret?: never;
    }
  | {
      rpc_secret_file?: never;
    }
) & {
  /**
   * The directory in which Garage will store its metadata. This contains the node identifier, the network configuration and the peer list, the list of buckets and keys as well as the index of all objects, object version and object blocks.
   * Store this folder on a fast SSD drive if possible to maximize Garage's performance.
   */
  metadata_dir: string;
  /**
   * The directory in which Garage will store the data blocks of objects. This folder can be placed on an HDD.
   * Since `v0.9.0`, this can also be a list of data directories, each with a `path` and either a `capacity` or `read_only = true`.
   */
  data_dir: string | DataDir[];
  /**
   * Whether to enable synchronous mode for the database engine or not. This reduces the risk of metadata corruption in case of power failures, at the cost of a significant drop in write performance.
   *
   * @default false
   */
  metadata_fsync?: boolean;
  /**
   * Whether to `fsync` data blocks and their containing directory after they are saved to disk. This might reduce the risk that a data block is lost in rare situations such as simultaneous node losing power, at the cost of a moderate drop in write performance.
   *
   * @default false
   */
  data_fsync?: boolean;
  /**
   * Disable the automatic scrub of the data directory, which Garage runs approximately once per month to check the integrity of all data files and rebuild the corrupted ones.
   *
   * @default false
   */
  disable_scrub?: boolean;
  /**
   * Run the lifecycle worker at midnight in the local timezone instead of at midnight in UTC.
   *
   * @default false
   */
  use_local_tz?: boolean;
  /**
   * The directory in which Garage will store metadata snapshots. By default, Garage stores snapshots into a `snapshots/` subdirectory of `metadata_dir`.
   */
  metadata_snapshots_dir?: string;
  /**
   * If set, Garage will automatically take a snapshot of the metadata DB file at a regular interval. Any duration string that can be parsed by the `fundu_systemd` crate is accepted.
   */
  metadata_auto_snapshot_interval?: string;
  /**
   * Garage splits stored objects in consecutive chunks of size `block_size` (except the last one which might be smaller). The default size is 1MiB.
   *
   * @default 1048576
   */
  block_size?: Capacity;
  /**
   * Maximum number of parallel block writes per PUT request. Higher values may improve throughput but increase memory usage. Recommended values: 10-30 for NVMe, 3-10 for spinning HDD.
   *
   * @default 3
   */
  block_max_concurrent_writes_per_request?: number;
  /**
   * Number of copies of each data block (since `v1.0.0`). Can be any positive integer smaller or equal the node count in your cluster: `1` for single-node clusters or to disable replication, `3` is the recommended setting. Uneven values are more favorable. Must be the same on all nodes.
   */
  replication_factor: number;
  /**
   * Read and write behavior of the cluster (since `v1.0.0`).
   * - `consistent`: read and write quorums guarantee read-after-write consistency.
   * - `degraded`: lowers the read quorum to `1`.
   * - `dangerous`: lowers both the read and write quorums to `1`.
   *
   * @default "consistent"
   */
  consistency_mode?: 'consistent' | 'degraded' | 'dangerous';
  /**
   * Legacy option, no longer supported. Use `replication_factor` and `consistency_mode` instead.
   */
  replication_mode?: never;
  /**
   * Zstd compression level to use for storing blocks. Values between `1` (faster compression) and `19` (smaller file) are standard levels, `20` to `22` are "ultra" levels, `0` lets zstd choose a default, and `-1` to `-99` are faster levels. Set to `'none'` to totally deactivate zstd.
   *
   * @default 1
   */
  compression_level?: number | string;
  /**
   * A limit on the total size of data blocks kept in RAM by S3 API nodes awaiting to be sent to storage nodes asynchronously (since `v0.9.4`). When the limit is reached, backpressure is applied back to the S3 client. The default value is 256MiB.
   *
   * @default 268435456
   */
  block_ram_buffer_max?: Capacity;
  /**
   * The maximum number of blocks (individual files in the data directory) open simultaneously for reading (since `v1.3.0` / `v2.1.0`).
   *
   * @default 16
   */
  block_max_concurrent_reads?: number;
  /**
   * Skip the permission check of secret files, which makes sure that they are not world-readable. Useful when POSIX ACLs (or more complex chmods) are used. Can also be set with the `GARAGE_ALLOW_WORLD_READABLE_SECRETS` environment variable.
   *
   * @default false
   */
  allow_world_readable_secrets?: boolean;
  /**
   * The RPC secret shared between all nodes of the cluster: a 32-byte hex-encoded random string, which can be generated with `openssl rand -hex 32`. Can also be set with the `GARAGE_RPC_SECRET` environment variable. Do not set both `rpc_secret` and `rpc_secret_file`.
   */
  rpc_secret?: string;
  /**
   * Path to a file that contains the RPC secret (since `v0.8.2`). Can also be set with the `GARAGE_RPC_SECRET_FILE` environment variable.
   */
  rpc_secret_file?: string;
  /**
   * The address and port on which to bind for inter-cluster communications (RPC). The port should be the same one that other nodes use to contact the node, even behind a NAT.
   */
  rpc_bind_addr: SocketAddr;
  /**
   * If enabled, pre-bind all sockets for outgoing connections to the same IP address used for listening (the IP address specified in `rpc_bind_addr`) before trying to connect to remote nodes (since `v0.9.2`).
   *
   * @default false
   */
  rpc_bind_outgoing?: boolean;
  /**
   * The address and port that other nodes need to use to contact this node for RPC calls. Optional but recommended.
   */
  rpc_public_addr?: string;
  /**
   * In case `rpc_public_addr` is not set, but autodiscovery is used, this filters the list of automatically discovered IPs to a specific subnet.
   */
  rpc_public_addr_subnet?: string;
  /**
   * Timeout for ping messages between nodes, in milliseconds.
   */
  rpc_ping_timeout_msec?: number;
  /**
   * Timeout for RPC calls between nodes, in milliseconds.
   */
  rpc_timeout_msec?: number;
  /**
   * A list of peer identifiers on which to contact other Garage peers of this cluster, with the syntax `<node public key>@<node public IP or hostname>:<port>`.
   *
   * @default []
   */
  bootstrap_peers?: string[];
  /**
   * Discover other nodes of the cluster using Consul. Nodes need to set `rpc_public_addr` for this to work.
   */
  consul_discovery?: {
    /**
     * The Consul API to use for service registration: `catalog` (uses the `/v1/catalog` endpoints, with mTLS if `client_cert` and `client_key` are given) or `agent` (uses the `/v1/agent` endpoints, with an optional `token`).
     *
     * @default "catalog"
     */
    api?: 'catalog' | 'agent';
    /**
     * The full HTTP(S) address of the Consul server.
     */
    consul_http_addr: string;
    /**
     * The service name under which Garage's RPC ports are announced.
     */
    service_name: string;
    /**
     * TLS CA certificate to use when communicating with Consul over TLS.
     */
    ca_cert?: string;
    /**
     * TLS client certificate to use when communicating with Consul over TLS. Only available when `api = "catalog"`.
     */
    client_cert?: string;
    /**
     * TLS client key to use when communicating with Consul over TLS. Only available when `api = "catalog"`.
     */
    client_key?: string;
    /**
     * Token to use for communication with Consul. Only available when `api = "agent"`.
     */
    token?: string;
    /**
     * Skip server hostname verification in TLS handshake. `ca_cert` is ignored when this is set.
     *
     * @default false
     */
    tls_skip_verify?: boolean;
    /**
     * Additional list of tags to add during service registration.
     *
     * @default []
     */
    tags?: string[];
    /**
     * Additional map of service meta to add during service registration.
     */
    meta?: {
      [k: string]: string | undefined;
    };
    /**
     * List of datacenters that allow Garage to do service discovery when Consul is configured in WAN federation.
     *
     * @default []
     */
    datacenters?: string[];
    [k: string]: unknown | undefined;
  };
  /**
   * Discover other nodes of the cluster using Kubernetes custom resources.
   */
  kubernetes_discovery?: {
    /**
     * The namespace in which the custom resources are configured.
     */
    namespace: string;
    /**
     * Label added to the advertised resources to filter them, to allow for multiple deployments in a single namespace.
     */
    service_name: string;
    /**
     * Disable the automatic creation and patching of the `garagenodes.deuxfleurs.fr` CRD. You will need to create the CRD manually.
     *
     * @default false
     */
    skip_crd?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Database engine to use for metadata (since `v0.8.0`). `fjall` support is experimental. `heed` is an alias of `lmdb`, and `sqlite3` and `rusqlite` are aliases of `sqlite`.
   *
   * @default "lmdb"
   */
  db_engine?: 'lmdb' | 'heed' | 'sqlite' | 'sqlite3' | 'rusqlite' | 'fjall';
  /**
   * The map size used by LMDB, which is the size of the virtual memory region used for mapping the database file. This is the maximum size the metadata database can take. Defaults to 1GiB on 32-bit machines and 1TiB on 64-bit machines.
   */
  lmdb_map_size?: Capacity;
  /**
   * Block cache size for the Fjall database engine.
   */
  fjall_block_cache_size?: Capacity;
  /**
   * Configuration for the S3 API.
   */
  s3_api: (
    | {
        public_endpoint_path_style?: true;
      }
    | {
        public_endpoint_path_style: false;
        /**
         * The optional suffix to access buckets using vhost-style in addition to path-style requests.
         */
        root_domain: string;
      }
  ) & {
    /**
     * The IP and port on which to bind for accepting S3 API calls. Since `v0.8.5`, a path can be used to create a Unix socket with 0222 mode. This endpoint does not support TLS.
     */
    api_bind_addr?: UnixOrTcpSocketAddr;
    /**
     * Garage will accept S3 API calls that are targeted to this S3 region. API calls targeted to other regions fail with an `AuthorizationHeaderMalformed` error.
     */
    s3_region: string;
    /**
     * The optional suffix to access buckets using vhost-style in addition to path-style requests.
     */
    root_domain?: string;
    /**
     * The publicly reachable endpoint for accessing this Garage cluster. This must be a full URI with the `http://` or `https://` scheme.
     */
    public_endpoint?: string;
    /**
     * Whether to use path-style URLs when advertising the public URL of an object to a client. If it is not defined and `root_domain` is not set, it defaults to `true`. It must not be `false` when `root_domain` is not set.
     */
    public_endpoint_path_style?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration for the K2V API.
   */
  k2v_api?: {
    /**
     * The IP and port on which to bind for accepting K2V API calls, or a path to a Unix socket.
     */
    api_bind_addr: UnixOrTcpSocketAddr;
    /**
     * The publicly reachable endpoint for the K2V API, used in auto-generated client configurations. This must be a full URI with the `http://` or `https://` scheme.
     */
    public_endpoint?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration for serving the content of buckets as websites.
   */
  s3_web?: {
    /**
     * The IP and port on which to bind for accepting HTTP requests to buckets configured for website access. Since `v0.8.5`, a path can be used to create a Unix socket with 0222 mode.
     */
    bind_addr: UnixOrTcpSocketAddr;
    /**
     * The optional suffix appended to bucket names for the corresponding HTTP Host. If this is not defined, the bucket name must always match the requested hostname.
     */
    root_domain?: string;
    /**
     * Whether to include the requested domain name (HTTP `Host` header) in the Prometheus metrics of the web endpoint.
     *
     * @default false
     */
    add_host_to_metrics?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration for the administration and monitoring HTTP API.
   */
  admin?: (
    | {
        metrics_token?: never;
      }
    | {
        metrics_token_file?: never;
      }
  ) &
    (
      | {
          admin_token?: never;
        }
      | {
          admin_token_file?: never;
        }
    ) & {
      /**
       * If specified, Garage will bind an HTTP server to this port and address for administration features. Since `v0.8.5`, a path can be used to create a Unix socket with 0220 mode.
       */
      api_bind_addr?: UnixOrTcpSocketAddr;
      /**
       * The token for accessing the Prometheus metrics endpoint (`/metrics`). Can also be set with the `GARAGE_METRICS_TOKEN` environment variable. Do not set both `metrics_token` and `metrics_token_file`.
       */
      metrics_token?: string;
      /**
       * Path to a file that contains the metrics token. Can also be set with the `GARAGE_METRICS_TOKEN_FILE` environment variable.
       */
      metrics_token_file?: string;
      /**
       * If `true`, accessing the metrics endpoint always requires an access token (since `v2.0.0`).
       *
       * @default false
       */
      metrics_require_token?: boolean;
      /**
       * The token for accessing all administration functions on the admin endpoint, except the metrics endpoint. Can also be set with the `GARAGE_ADMIN_TOKEN` environment variable. Do not set both `admin_token` and `admin_token_file`.
       */
      admin_token?: string;
      /**
       * Path to a file that contains the admin token. Can also be set with the `GARAGE_ADMIN_TOKEN_FILE` environment variable.
       */
      admin_token_file?: string;
      /**
       * The address of an OpenTelemetry collector to which Garage sends traces.
       */
      trace_sink?: string;
      [k: string]: unknown | undefined;
    };
  /**
   * Allow creating buckets with names containing punycode.
   *
   * @default false
   */
  allow_punycode?: boolean;
  [k: string]: unknown | undefined;
};
/**
 * A data directory with its attributes.
 */
export type DataDir = (
  | {
      read_only: true;
      capacity?: never;
    }
  | {
      read_only?: false;
      /**
       * Capacity of the drive, as a size string such as `2T`. Required unless `read_only` is `true`.
       */
      capacity: string;
    }
) & {
  /**
   * Path to the data directory.
   */
  path: string;
  /**
   * Capacity of the drive, as a size string such as `2T`. Required unless `read_only` is `true`.
   */
  capacity?: string;
  /**
   * Whether this is a legacy read-only data directory. A read-only directory must not have a `capacity`.
   *
   * @default false
   */
  read_only?: boolean;
  [k: string]: unknown | undefined;
};
/**
 * A size in bytes: an integer, or a string with a unit suffix such as `1M`, `256MiB` or `10G` (parsed with the `bytesize` crate).
 */
export type Capacity = number | string;
/**
 * An IP address and a port, for example `[::]:3901` or `0.0.0.0:3901`.
 */
export type SocketAddr = string;
/**
 * An IP address and a port, for example `[::]:3900`, or an absolute path to a Unix socket.
 */
export type UnixOrTcpSocketAddr = string;
