/* eslint-disable */

/**
 * Pants configuration file schema: https://www.pantsbuild.org/
 */
export interface Pantsbuild2150 {
  /**
   * Options to control the overall behavior of Pants.
   */
  GLOBAL?: {
    /**
     * Register functionality from these backends
     * https://www.pantsbuild.org/v2.15/docs/reference-global#backend_packages
     *
     * @default []
     */
    backend_packages?: unknown[];
    /**
     * Python files to evaluate and whose symbols should be exposed to all BUILD files
     * https://www.pantsbuild.org/v2.15/docs/reference-global#build_file_prelude_globs
     *
     * @default []
     */
    build_file_prelude_globs?: unknown[];
    /**
     * Path globs or literals to ignore when identifying BUILD files
     * https://www.pantsbuild.org/v2.15/docs/reference-global#build_ignore
     *
     * @default []
     */
    build_ignore?: unknown[];
    /**
     * The naming scheme for BUILD files, i.e. where you define targets
     * https://www.pantsbuild.org/v2.15/docs/reference-global#build_patterns
     *
     * @default ["BUILD","BUILD.*"]
     */
    build_patterns?: unknown[];
    /**
     * Path to a file containing PEM-format CA certificates used for verifying secure connections when downloading files required by a build
     * https://www.pantsbuild.org/v2.15/docs/reference-global#ca_certs_path
     *
     * @default null
     */
    ca_certs_path?: string;
    /**
     * Controls how the content of cache entries is handled during process execution
     * https://www.pantsbuild.org/v2.15/docs/reference-global#cache_content_behavior
     *
     * @default "fetch"
     */
    cache_content_behavior?: 'fetch' | 'validate' | 'defer';
    /**
     * Whether Pants should use colors in output or not
     * https://www.pantsbuild.org/v2.15/docs/reference-global#colors
     *
     * @default false
     */
    colors?: boolean;
    /**
     * Enable concurrent runs of Pants
     * https://www.pantsbuild.org/v2.15/docs/reference-global#concurrent
     *
     * @default false
     */
    concurrent?: boolean;
    /**
     * If true, `docker_environment` targets can be used to run builds inside a Docker container
     * https://www.pantsbuild.org/v2.15/docs/reference-global#docker_execution
     *
     * @default true
     */
    docker_execution?: boolean;
    /**
     * Display a dynamically-updating console UI as Pants runs
     * https://www.pantsbuild.org/v2.15/docs/reference-global#dynamic_ui
     *
     * @default true
     */
    dynamic_ui?: boolean;
    /**
     * If `--dynamic-ui` is enabled, selects the renderer
     * https://www.pantsbuild.org/v2.15/docs/reference-global#dynamic_ui_renderer
     *
     * @default "indicatif-spinner"
     */
    dynamic_ui_renderer?: 'indicatif-spinner' | 'experimental-prodash';
    /**
     * A directory to write execution and rule graphs to as `dot` files
     * https://www.pantsbuild.org/v2.15/docs/reference-global#engine_visualize_to
     *
     * @default null
     */
    engine_visualize_to?: unknown;
    /**
     * Ignore logs and warnings matching these strings
     * https://www.pantsbuild.org/v2.15/docs/reference-global#ignore_warnings
     *
     * @default []
     */
    ignore_warnings?: unknown[];
    /**
     * Controls whether Pants will clean up local directories used as chroots for running processes
     * https://www.pantsbuild.org/v2.15/docs/reference-global#keep_sandboxes
     *
     * @default "never"
     */
    keep_sandboxes?: 'always' | 'on_failure' | 'never';
    /**
     * Set the logging level
     * https://www.pantsbuild.org/v2.15/docs/reference-global#level
     *
     * @default "info"
     */
    level?: 'trace' | 'debug' | 'info' | 'warn' | 'error';
    /**
     * Whether to cache process executions in a local cache persisted to disk at `--local-store-dir`
     * https://www.pantsbuild.org/v2.15/docs/reference-global#local_cache
     *
     * @default true
     */
    local_cache?: boolean;
    /**
     * Directory to use for local process execution sandboxing
     * https://www.pantsbuild.org/v2.15/docs/reference-global#local_execution_root_dir
     *
     * @default "<tmp_dir>"
     */
    local_execution_root_dir?: string;
    /**
     * Directory to use for the local file store, which stores the results of subprocesses run by Pants
     * https://www.pantsbuild.org/v2.15/docs/reference-global#local_store_dir
     *
     * @default "$XDG_CACHE_HOME/lmdb_store"
     */
    local_store_dir?: string;
    /**
     * The maximum size in bytes of the local store containing directories
     * https://www.pantsbuild.org/v2.15/docs/reference-global#local_store_directories_max_size_bytes
     *
     * @default 16000000000
     */
    local_store_directories_max_size_bytes?: number;
    /**
     * The maximum size in bytes of the local store containing files
     * https://www.pantsbuild.org/v2.15/docs/reference-global#local_store_files_max_size_bytes
     *
     * @default 256000000000
     */
    local_store_files_max_size_bytes?: number;
    /**
     * The maximum size in bytes of the local store containing process cache entries
     * https://www.pantsbuild.org/v2.15/docs/reference-global#local_store_processes_max_size_bytes
     *
     * @default 16000000000
     */
    local_store_processes_max_size_bytes?: number;
    /**
     * The number of LMDB shards created for the local store
     * https://www.pantsbuild.org/v2.15/docs/reference-global#local_store_shard_count
     *
     * @default 16
     */
    local_store_shard_count?: number;
    /**
     * Set a more specific logging level for one or more logging targets
     * https://www.pantsbuild.org/v2.15/docs/reference-global#log_levels_by_target
     *
     * @default {}
     */
    log_levels_by_target?: {
      [k: string]: unknown | undefined;
    };
    /**
     * Whether to show/hide logging done by 3rdparty Rust crates used by the Pants engine
     * https://www.pantsbuild.org/v2.15/docs/reference-global#log_show_rust_3rdparty
     *
     * @default false
     */
    log_show_rust_3rdparty?: boolean;
    /**
     * Write logs to files under this directory
     * https://www.pantsbuild.org/v2.15/docs/reference-global#logdir
     *
     * @default null
     */
    logdir?: string;
    /**
     * Run goals continuously as file changes are detected
     * https://www.pantsbuild.org/v2.15/docs/reference-global#loop
     *
     * @default false
     */
    loop?: boolean;
    /**
     * The maximum number of times to loop when `--loop` is specified
     * https://www.pantsbuild.org/v2.15/docs/reference-global#loop_max
     *
     * @default 4294967296
     */
    loop_max?: number;
    /**
     * Directory to use for named global caches for tools and processes with trusted, concurrency-safe caches
     * https://www.pantsbuild.org/v2.15/docs/reference-global#named_caches_dir
     *
     * @default "$XDG_CACHE_HOME/named_caches"
     */
    named_caches_dir?: string;
    /**
     * The name of the script or binary used to invoke Pants
     * https://www.pantsbuild.org/v2.15/docs/reference-global#pants_bin_name
     *
     * @default "./pants"
     */
    pants_bin_name?: string;
    /**
     * Paths to Pants config files
     * https://www.pantsbuild.org/v2.15/docs/reference-global#pants_config_files
     *
     * @default ["<buildroot>/pants.toml"]
     */
    pants_config_files?: unknown[];
    /**
     * Write end products, such as the results of `./pants package`, to this dir
     * https://www.pantsbuild.org/v2.15/docs/reference-global#pants_distdir
     *
     * @default "<buildroot>/dist"
     */
    pants_distdir?: string;
    /**
     * Paths to ignore for all filesystem operations performed by pants (e.g
     * https://www.pantsbuild.org/v2.15/docs/reference-global#pants_ignore
     *
     * @default [".*\/","/dist/","__pycache__"]
     */
    pants_ignore?: unknown[];
    /**
     * Make use of a root .gitignore file when determining whether to ignore filesystem operations performed by Pants
     * https://www.pantsbuild.org/v2.15/docs/reference-global#pants_ignore_use_gitignore
     *
     * @default true
     */
    pants_ignore_use_gitignore?: boolean;
    /**
     * When set, a base directory in which to store `--pants-workdir` contents
     * https://www.pantsbuild.org/v2.15/docs/reference-global#pants_physical_workdir_base
     *
     * @default null
     */
    pants_physical_workdir_base?: string;
    /**
     * The directory to use for tracking subprocess metadata
     * https://www.pantsbuild.org/v2.15/docs/reference-global#pants_subprocessdir
     *
     * @default "<buildroot>/.pids"
     */
    pants_subprocessdir?: string;
    /**
     * Use this Pants version
     * https://www.pantsbuild.org/v2.15/docs/reference-global#pants_version
     *
     * @default "<pants_version>"
     */
    pants_version?: string;
    /**
     * Write intermediate logs and output files to this dir
     * https://www.pantsbuild.org/v2.15/docs/reference-global#pants_workdir
     *
     * @default "<buildroot>/.pants.d"
     */
    pants_workdir?: string;
    /**
     * Enables use of the Pants daemon (pantsd). pantsd can significantly improve runtime performance by lowering per-run startup cost, and by memoizing filesystem operations and rule execution
     * https://www.pantsbuild.org/v2.15/docs/reference-global#pantsd
     *
     * @default true
     */
    pantsd?: boolean;
    /**
     * Filesystem events matching any of these globs will trigger a daemon restart
     * https://www.pantsbuild.org/v2.15/docs/reference-global#pantsd_invalidation_globs
     *
     * @default []
     */
    pantsd_invalidation_globs?: unknown[];
    /**
     * The maximum memory usage of the pantsd process
     * https://www.pantsbuild.org/v2.15/docs/reference-global#pantsd_max_memory_usage
     *
     * @default "1GiB"
     */
    pantsd_max_memory_usage?: string;
    /**
     * The port to bind the Pants nailgun server to
     * https://www.pantsbuild.org/v2.15/docs/reference-global#pantsd_pailgun_port
     *
     * @default 0
     */
    pantsd_pailgun_port?: number;
    /**
     * The maximum amount of time to wait for the invocation to start until raising a timeout exception
     * https://www.pantsbuild.org/v2.15/docs/reference-global#pantsd_timeout_when_multiple_invocations
     *
     * @default 60
     */
    pantsd_timeout_when_multiple_invocations?: number;
    /**
     * Use pantsrc files located at the paths specified in the global option `pantsrc_files`
     * https://www.pantsbuild.org/v2.15/docs/reference-global#pantsrc
     *
     * @default true
     */
    pantsrc?: boolean;
    /**
     * Override config with values from these files, using syntax matching that of `--pants-config-files`
     * https://www.pantsbuild.org/v2.15/docs/reference-global#pantsrc_files
     *
     * @default ["/etc/pantsrc","~/.pants.rc",".pants.rc"]
     */
    pantsrc_files?: unknown[];
    /**
     * Allow backends to be loaded from these plugins (usually released through PyPI). The default backends for each plugin will be loaded automatically
     * https://www.pantsbuild.org/v2.15/docs/reference-global#plugins
     *
     * @default []
     */
    plugins?: unknown[];
    /**
     * Re-resolve plugins, even if previously resolved
     * https://www.pantsbuild.org/v2.15/docs/reference-global#plugins_force_resolve
     *
     * @default false
     */
    plugins_force_resolve?: boolean;
    /**
     * Print the full exception stack trace for any errors
     * https://www.pantsbuild.org/v2.15/docs/reference-global#print_stacktrace
     *
     * @default false
     */
    print_stacktrace?: boolean;
    /**
     * The cache namespace for process execution
     * https://www.pantsbuild.org/v2.15/docs/reference-global#process_execution_cache_namespace
     *
     * @default null
     */
    process_execution_cache_namespace?: string;
    /**
     * The time in seconds to wait when gracefully shutting down an interactive process (such as one opened using `./pants run`) before killing it
     * https://www.pantsbuild.org/v2.15/docs/reference-global#process_execution_graceful_shutdown_timeout
     *
     * @default 3
     */
    process_execution_graceful_shutdown_timeout?: number;
    /**
     * Whether or not to use nailgun to run JVM requests that are marked as supporting nailgun
     * https://www.pantsbuild.org/v2.15/docs/reference-global#process_execution_local_enable_nailgun
     *
     * @default true
     */
    process_execution_local_enable_nailgun?: boolean;
    /**
     * Number of concurrent processes that may be executed locally
     * https://www.pantsbuild.org/v2.15/docs/reference-global#process_execution_local_parallelism
     *
     * @default "#cores"
     */
    process_execution_local_parallelism?: number;
    /**
     * Number of concurrent processes that may be executed remotely
     * https://www.pantsbuild.org/v2.15/docs/reference-global#process_execution_remote_parallelism
     *
     * @default 128
     */
    process_execution_remote_parallelism?: number;
    /**
     * The default memory usage for a single "pooled" child process
     * https://www.pantsbuild.org/v2.15/docs/reference-global#process_per_child_memory_usage
     *
     * @default "512MiB"
     */
    process_per_child_memory_usage?: string;
    /**
     * The maximum memory usage for all "pooled" child processes
     * https://www.pantsbuild.org/v2.15/docs/reference-global#process_total_child_memory_usage
     *
     * @default null
     */
    process_total_child_memory_usage?: unknown;
    /**
     * Add these directories to PYTHONPATH to search for plugins
     * https://www.pantsbuild.org/v2.15/docs/reference-global#pythonpath
     *
     * @default []
     */
    pythonpath?: unknown[];
    /**
     * Path to a PEM file containing CA certificates used for verifying secure connections to `[GLOBAL].remote_execution_address` and `[GLOBAL].remote_store_address`
     * https://www.pantsbuild.org/v2.15/docs/reference-global#remote_ca_certs_path
     *
     * @default null
     */
    remote_ca_certs_path?: string;
    /**
     * Whether to enable reading from a remote cache
     * https://www.pantsbuild.org/v2.15/docs/reference-global#remote_cache_read
     *
     * @default false
     */
    remote_cache_read?: boolean;
    /**
     * Timeout value for remote cache lookups in milliseconds
     * https://www.pantsbuild.org/v2.15/docs/reference-global#remote_cache_read_timeout_millis
     *
     * @default 1500
     */
    remote_cache_read_timeout_millis?: number;
    /**
     * The number of concurrent requests allowed to the remote cache service
     * https://www.pantsbuild.org/v2.15/docs/reference-global#remote_cache_rpc_concurrency
     *
     * @default 128
     */
    remote_cache_rpc_concurrency?: number;
    /**
     * How frequently to log remote cache failures at the `warn` log level
     * https://www.pantsbuild.org/v2.15/docs/reference-global#remote_cache_warnings
     *
     * @default "backoff"
     */
    remote_cache_warnings?: 'ignore' | 'first_only' | 'backoff';
    /**
     * Whether to enable writing results to a remote cache
     * https://www.pantsbuild.org/v2.15/docs/reference-global#remote_cache_write
     *
     * @default false
     */
    remote_cache_write?: boolean;
    /**
     * Enables remote workers for increased parallelism. (Alpha)
     * https://www.pantsbuild.org/v2.15/docs/reference-global#remote_execution
     *
     * @default false
     */
    remote_execution?: boolean;
    /**
     * The URI of a server used as a remote execution scheduler
     * https://www.pantsbuild.org/v2.15/docs/reference-global#remote_execution_address
     *
     * @default null
     */
    remote_execution_address?: string;
    /**
     * Sets the base path to use when setting up an append-only cache for a process running remotely
     * https://www.pantsbuild.org/v2.15/docs/reference-global#remote_execution_append_only_caches_base_path
     *
     * @default null
     */
    remote_execution_append_only_caches_base_path?: string;
    /**
     * Platform properties to set on remote execution requests
     * https://www.pantsbuild.org/v2.15/docs/reference-global#remote_execution_extra_platform_properties
     *
     * @default []
     */
    remote_execution_extra_platform_properties?: unknown[];
    /**
     * Headers to set on remote execution requests
     * https://www.pantsbuild.org/v2.15/docs/reference-global#remote_execution_headers
     *
     * @default "{'user-agent': 'pants/<pants_version>'}"
     */
    remote_execution_headers?: {
      [k: string]: unknown | undefined;
    };
    /**
     * Overall timeout in seconds for each remote execution request from time of submission
     * https://www.pantsbuild.org/v2.15/docs/reference-global#remote_execution_overall_deadline_secs
     *
     * @default 3600
     */
    remote_execution_overall_deadline_secs?: number;
    /**
     * The number of concurrent requests allowed to the remote execution service
     * https://www.pantsbuild.org/v2.15/docs/reference-global#remote_execution_rpc_concurrency
     *
     * @default 128
     */
    remote_execution_rpc_concurrency?: number;
    /**
     * Name of the remote instance to use by remote caching and remote execution
     * https://www.pantsbuild.org/v2.15/docs/reference-global#remote_instance_name
     *
     * @default null
     */
    remote_instance_name?: string;
    /**
     * Path to a file containing an oauth token to use for gGRPC connections to `[GLOBAL].remote_execution_address` and `[GLOBAL].remote_store_address`
     * https://www.pantsbuild.org/v2.15/docs/reference-global#remote_oauth_bearer_token_path
     *
     * @default null
     */
    remote_oauth_bearer_token_path?: string;
    /**
     * The URI of a server used for the remote file store
     * https://www.pantsbuild.org/v2.15/docs/reference-global#remote_store_address
     *
     * @default null
     */
    remote_store_address?: string;
    /**
     * The maximum total size of blobs allowed to be sent in a single batch API call to the remote store
     * https://www.pantsbuild.org/v2.15/docs/reference-global#remote_store_batch_api_size_limit
     *
     * @default 4194304
     */
    remote_store_batch_api_size_limit?: number;
    /**
     * Size in bytes of chunks transferred to/from the remote file store
     * https://www.pantsbuild.org/v2.15/docs/reference-global#remote_store_chunk_bytes
     *
     * @default 1048576
     */
    remote_store_chunk_bytes?: number;
    /**
     * Timeout (in seconds) for uploads of individual chunks to the remote file store
     * https://www.pantsbuild.org/v2.15/docs/reference-global#remote_store_chunk_upload_timeout_seconds
     *
     * @default 60
     */
    remote_store_chunk_upload_timeout_seconds?: number;
    /**
     * Headers to set on remote store requests
     * https://www.pantsbuild.org/v2.15/docs/reference-global#remote_store_headers
     *
     * @default "{'user-agent': 'pants/<pants_version>'}"
     */
    remote_store_headers?: {
      [k: string]: unknown | undefined;
    };
    /**
     * The number of concurrent requests allowed to the remote store service
     * https://www.pantsbuild.org/v2.15/docs/reference-global#remote_store_rpc_concurrency
     *
     * @default 128
     */
    remote_store_rpc_concurrency?: number;
    /**
     * Number of times to retry any RPC to the remote store before giving up
     * https://www.pantsbuild.org/v2.15/docs/reference-global#remote_store_rpc_retries
     *
     * @default 2
     */
    remote_store_rpc_retries?: number;
    /**
     * The number of threads to keep active and ready to execute `@rule` logic (see also: `--rule-threads-max`)
     * https://www.pantsbuild.org/v2.15/docs/reference-global#rule_threads_core
     *
     * @default "max(2, #cores/2)"
     */
    rule_threads_core?: number;
    /**
     * The maximum number of threads to use to execute `@rule` logic
     * https://www.pantsbuild.org/v2.15/docs/reference-global#rule_threads_max
     *
     * @default null
     */
    rule_threads_max?: number;
    /**
     * The time in seconds to wait for still-running "session end" tasks to complete before finishing completion of a Pants invocation. "Session end" tasks include, for example, writing data that was generated during the applicable Pants invocation to a configured remote cache
     * https://www.pantsbuild.org/v2.15/docs/reference-global#session_end_tasks_timeout
     *
     * @default 3
     */
    session_end_tasks_timeout?: number;
    /**
     * Display the target where a log message originates in that log message's output
     * https://www.pantsbuild.org/v2.15/docs/reference-global#show_log_target
     *
     * @default false
     */
    show_log_target?: boolean;
    /**
     * Read additional specs (target addresses, files, and/or globs), one per line, from these files
     * https://www.pantsbuild.org/v2.15/docs/reference-global#spec_files
     *
     * @default []
     */
    spec_files?: unknown[];
    /**
     * Option scopes to record in stats on run completion
     * https://www.pantsbuild.org/v2.15/docs/reference-global#stats_record_option_scopes
     *
     * @default ["*"]
     */
    stats_record_option_scopes?: unknown[];
    /**
     * True if stats recording should be allowed to complete asynchronously when `pantsd` is enabled
     * https://www.pantsbuild.org/v2.15/docs/reference-global#streaming_workunits_complete_async
     *
     * @default true
     */
    streaming_workunits_complete_async?: boolean;
    /**
     * The level of workunits that will be reported to streaming workunit event receivers
     * https://www.pantsbuild.org/v2.15/docs/reference-global#streaming_workunits_level
     *
     * @default "debug"
     */
    streaming_workunits_level?: 'trace' | 'debug' | 'info' | 'warn' | 'error';
    /**
     * Interval in seconds between when streaming workunit event receivers will be polled
     * https://www.pantsbuild.org/v2.15/docs/reference-global#streaming_workunits_report_interval
     *
     * @default 1
     */
    streaming_workunits_report_interval?: number;
    /**
     * Paths that correspond with build roots for any subproject that this project depends on
     * https://www.pantsbuild.org/v2.15/docs/reference-global#subproject_roots
     *
     * @default []
     */
    subproject_roots?: unknown[];
    /**
     * Include only targets with these tags (optional '+' prefix) or without these tags ('-' prefix)
     * https://www.pantsbuild.org/v2.15/docs/reference-global#tag
     *
     * @default []
     */
    tag?: unknown[];
    /**
     * What to do when files and globs specified in BUILD files, such as in the `sources` field, cannot be found
     * https://www.pantsbuild.org/v2.15/docs/reference-global#unmatched_build_file_globs
     *
     * @default "warn"
     */
    unmatched_build_file_globs?: 'warn' | 'error';
    /**
     * What to do when command line arguments, e.g. files and globs like `dir::`, cannot be found
     * https://www.pantsbuild.org/v2.15/docs/reference-global#unmatched_cli_globs
     *
     * @default "error"
     */
    unmatched_cli_globs?: 'ignore' | 'warn' | 'error';
    /**
     * Verify that all config file values correspond to known options
     * https://www.pantsbuild.org/v2.15/docs/reference-global#verify_config
     *
     * @default true
     */
    verify_config?: boolean;
    /**
     * Set to False if Pants should not watch the filesystem for changes. `pantsd` or `loop` may not be enabled
     * https://www.pantsbuild.org/v2.15/docs/reference-global#watch_filesystem
     *
     * @default true
     */
    watch_filesystem?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Options related to sending anonymous stats to the Pants project, to aid development.
   */
  'anonymous-telemetry'?: {
    /**
     * Whether to send anonymous telemetry to the Pants project
     * https://www.pantsbuild.org/v2.15/docs/reference-anonymous-telemetry#enabled
     *
     * @default false
     */
    enabled?: boolean;
    /**
     * An anonymized ID representing this repo
     * https://www.pantsbuild.org/v2.15/docs/reference-anonymous-telemetry#repo_id
     *
     * @default null
     */
    repo_id?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Set up for authenticating with Toolchain.
   */
  auth?: {
    /**
     * Path (relative to the repo root) at which to store and read the auth token
     * https://www.pantsbuild.org/v2.15/docs/reference-auth#auth_file
     *
     * @default ".pants.d/toolchain_auth/auth_token.json"
     */
    auth_file?: string;
    /**
     * Environment variables in CI used to identify the build (used for restricted tokens)
     * https://www.pantsbuild.org/v2.15/docs/reference-auth#ci_env_variables
     *
     * @default []
     */
    ci_env_variables?: unknown[];
    /**
     * Load the access token from this environment variable
     * https://www.pantsbuild.org/v2.15/docs/reference-auth#from_env_var
     *
     * @default null
     */
    from_env_var?: string;
    /**
     * Organization slug for public repo PRs
     * https://www.pantsbuild.org/v2.15/docs/reference-auth#org
     *
     * @default null
     */
    org?: string;
    /**
     * A mapping of environment variable name to a regex that must match that variable's value in order for the plugin to request a restricted access token
     * https://www.pantsbuild.org/v2.15/docs/reference-auth#restricted_token_matches
     *
     * @default {}
     */
    restricted_token_matches?: {
      [k: string]: unknown | undefined;
    };
    /**
     * Threshold (in minutes) for token TTL before plugin asks for a new token
     * https://www.pantsbuild.org/v2.15/docs/reference-auth#token_expiration_threshold
     *
     * @default 30
     */
    token_expiration_threshold?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * Acquire access tokens for the Toolchain service.
   */
  'auth-acquire'?: {
    /**
     * Token description
     * https://www.pantsbuild.org/v2.15/docs/reference-auth-acquire#description
     *
     * @default null
     */
    description?: string;
    /**
     * Generate a token with impersonation permissions that can be used in CI. Limited to org owners/admins
     * https://www.pantsbuild.org/v2.15/docs/reference-auth-acquire#for_ci
     *
     * @default false
     */
    for_ci?: boolean;
    /**
     * Don't open a browser when acquiring the access token
     * https://www.pantsbuild.org/v2.15/docs/reference-auth-acquire#headless
     *
     * @default false
     */
    headless?: boolean;
    /**
     * Local web server port
     * https://www.pantsbuild.org/v2.15/docs/reference-auth-acquire#local_port
     *
     * @default null
     */
    local_port?: number;
    /**
     * Output method for the access token
     * https://www.pantsbuild.org/v2.15/docs/reference-auth-acquire#output
     *
     * @default "file"
     */
    output?: 'file' | 'console';
    /**
     * [Limited Beta] Asks for a token with remote execution permissions
     * https://www.pantsbuild.org/v2.15/docs/reference-auth-acquire#remote_execution
     *
     * @default false
     */
    remote_execution?: boolean;
    /**
     * Helper to test success and error pages without triggering the auth flow
     * https://www.pantsbuild.org/v2.15/docs/reference-auth-acquire#test_page
     *
     * @default "na"
     */
    test_page?: 'na' | 'success' | 'error';
    [k: string]: unknown | undefined;
  };
  /**
   * Check if the Toolchain auth token has expired or if it is about to expire
   */
  'auth-token-check'?: {
    /**
     * Threshold in days to fail the check before the token expiration
     * https://www.pantsbuild.org/v2.15/docs/reference-auth-token-check#threshold
     *
     * @default 14
     */
    threshold?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * Show information about the current auth token used to access the Toolchain service
   */
  'auth-token-info'?: {
    /**
     * Show JWT claims in JSON format (implies `verbose`)
     * https://www.pantsbuild.org/v2.15/docs/reference-auth-token-info#json
     *
     * @default false
     */
    json?: boolean;
    /**
     * Show all JWT claims for the current auth token
     * https://www.pantsbuild.org/v2.15/docs/reference-auth-token-info#verbose
     *
     * @default false
     */
    verbose?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * The Autoflake Python code formatter (https://github.com/myint/autoflake).
   */
  autoflake?: {
    /**
     * Arguments to pass directly to Autoflake, e.g. `--autoflake-args='--remove-all-unused-imports --target-version=py37 --quiet'`
     * https://www.pantsbuild.org/v2.15/docs/reference-autoflake#args
     *
     * @default ["--remove-all-unused-imports"]
     */
    args?: unknown[];
    /**
     * The console script for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-autoflake#console_script
     *
     * @default "autoflake"
     */
    console_script?: string;
    /**
     * The entry point for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-autoflake#entry_point
     *
     * @default null
     */
    entry_point?: string;
    /**
     * Any additional requirement strings to use with the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-autoflake#extra_requirements
     *
     * @default []
     */
    extra_requirements?: unknown[];
    /**
     * Python interpreter constraints for this tool
     * https://www.pantsbuild.org/v2.15/docs/reference-autoflake#interpreter_constraints
     *
     * @default ["CPython>=3.7,<4"]
     */
    interpreter_constraints?: unknown[];
    /**
     * Path to a lockfile used for installing the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-autoflake#lockfile
     *
     * @default "<default>"
     */
    lockfile?: string;
    /**
     * If true, don't use Autoflake when running `./pants fmt` and `./pants lint`
     * https://www.pantsbuild.org/v2.15/docs/reference-autoflake#skip
     *
     * @default false
     */
    skip?: boolean;
    /**
     * Requirement string for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-autoflake#version
     *
     * @default "autoflake==1.4"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * The Black Python code formatter (https://black.readthedocs.io/).
   */
  black?: {
    /**
     * Arguments to pass directly to Black, e.g. `--black-args='--target-version=py37 --quiet'`
     * https://www.pantsbuild.org/v2.15/docs/reference-black#args
     *
     * @default []
     */
    args?: unknown[];
    /**
     * Path to a TOML config file understood by Black (https://github.com/psf/black#configuration-format)
     * https://www.pantsbuild.org/v2.15/docs/reference-black#config
     *
     * @default null
     */
    config?: unknown;
    /**
     * If true, Pants will include any relevant pyproject.toml config files during runs
     * https://www.pantsbuild.org/v2.15/docs/reference-black#config_discovery
     *
     * @default true
     */
    config_discovery?: boolean;
    /**
     * The console script for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-black#console_script
     *
     * @default "black"
     */
    console_script?: string;
    /**
     * The entry point for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-black#entry_point
     *
     * @default null
     */
    entry_point?: string;
    /**
     * Any additional requirement strings to use with the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-black#extra_requirements
     *
     * @default ["typing-extensions>=3.10.0.0; python_version < \"3.10\""]
     */
    extra_requirements?: unknown[];
    /**
     * Python interpreter constraints for this tool
     * https://www.pantsbuild.org/v2.15/docs/reference-black#interpreter_constraints
     *
     * @default ["CPython>=3.7,<4"]
     */
    interpreter_constraints?: unknown[];
    /**
     * Path to a lockfile used for installing the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-black#lockfile
     *
     * @default "<default>"
     */
    lockfile?: string;
    /**
     * If true, don't use Black when running `./pants fmt` and `./pants lint`
     * https://www.pantsbuild.org/v2.15/docs/reference-black#skip
     *
     * @default false
     */
    skip?: boolean;
    /**
     * Requirement string for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-black#version
     *
     * @default "black==22.6.0"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * A tool/plugin for fixing BUILD file deprecations (where possible).
   *
   * This includes deprecations for: - Renamed targets - Renamed fields
   */
  'build-deprecations-fixer'?: {
    /**
     * If true, don't use BUILD Deprecations Fixer when running `./pants fix`
     * https://www.pantsbuild.org/v2.15/docs/reference-build-deprecations-fixer#skip
     *
     * @default false
     */
    skip?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration for Toolchain's BuildSense reporting.
   */
  buildsense?: {
    /**
     * Timeout for batch upload
     * https://www.pantsbuild.org/v2.15/docs/reference-buildsense#batch_timeout
     *
     * @default 40
     */
    batch_timeout?: number;
    /**
     * patterns for environment variables to exclude from uploaded CI env variables
     * https://www.pantsbuild.org/v2.15/docs/reference-buildsense#ci_env_scrub_terms
     *
     * @default ["ACCESS","TOKEN","SECRET","JWT"]
     */
    ci_env_scrub_terms?: unknown[];
    /**
     * CI Environment variables regex pattern
     * https://www.pantsbuild.org/v2.15/docs/reference-buildsense#ci_env_var_pattern
     *
     * @default null
     */
    ci_env_var_pattern?: string;
    /**
     * Should BuildSense collect and upload platform platform information (os version, platform architecture, python version, etc...)
     * https://www.pantsbuild.org/v2.15/docs/reference-buildsense#collect_platform_data
     *
     * @default false
     */
    collect_platform_data?: boolean;
    /**
     * Go thru the motions w/o making network calls
     * https://www.pantsbuild.org/v2.15/docs/reference-buildsense#dry_run
     *
     * @default false
     */
    dry_run?: boolean;
    /**
     * Enables the BuildSense reporter plugin
     * https://www.pantsbuild.org/v2.15/docs/reference-buildsense#enable
     *
     * @default true
     */
    enable?: boolean;
    /**
     * Store failed uploads and try to upload later
     * https://www.pantsbuild.org/v2.15/docs/reference-buildsense#local_build_store
     *
     * @default true
     */
    local_build_store?: boolean;
    /**
     * Base directory for storing buildsense data locally
     * https://www.pantsbuild.org/v2.15/docs/reference-buildsense#local_store_base
     *
     * @default ".pants.d/toolchain/buildsense/"
     */
    local_store_base?: string;
    /**
     * Should BuildSense log the time it took to upload data at the end of the run
     * https://www.pantsbuild.org/v2.15/docs/reference-buildsense#log_final_upload_latency
     *
     * @default false
     */
    log_final_upload_latency?: boolean;
    /**
     * Upload pants logs to buildsense
     * https://www.pantsbuild.org/v2.15/docs/reference-buildsense#log_upload
     *
     * @default true
     */
    log_upload?: boolean;
    /**
     * Maximum batch size to try and upload (uncompressed)
     * https://www.pantsbuild.org/v2.15/docs/reference-buildsense#max_batch_size_mb
     *
     * @default 20
     */
    max_batch_size_mb?: number;
    /**
     * Show link to the pants run in BuildSense Web UI
     * https://www.pantsbuild.org/v2.15/docs/reference-buildsense#show_link
     *
     * @default true
     */
    show_link?: boolean;
    /**
     * Wait at most this many seconds for network calls to complete
     * https://www.pantsbuild.org/v2.15/docs/reference-buildsense#timeout
     *
     * @default 10
     */
    timeout?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * Tell Pants to detect what files and targets have changed from Git.
   *
   * See https://www.pantsbuild.org/v2.15/docs/advanced-target-selection.
   */
  changed?: {
    /**
     * Include direct or transitive dependees of changed targets
     * https://www.pantsbuild.org/v2.15/docs/reference-changed#dependees
     *
     * @default "none"
     */
    dependees?: 'none' | 'direct' | 'transitive';
    /**
     * Calculate changes contained within a given Git spec (commit range/SHA/ref)
     * https://www.pantsbuild.org/v2.15/docs/reference-changed#diffspec
     *
     * @default null
     */
    diffspec?: string;
    /**
     * Calculate changes since this Git spec (commit range/SHA/ref)
     * https://www.pantsbuild.org/v2.15/docs/reference-changed#since
     *
     * @default null
     */
    since?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Run type checking or the lightest variant of compilation available for a language.
   */
  check?: {
    /**
     * Only run these checkerss and skip all others
     * https://www.pantsbuild.org/v2.15/docs/reference-check#only
     *
     * @default []
     */
    only?: unknown[];
    [k: string]: unknown | undefined;
  };
  /**
   * Options for checking that external tool default locations are correctly typed.
   */
  'check-default-tools'?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Options for configuring CLI behavior, such as command line aliases.
   */
  cli?: {
    /**
     * Register command line aliases
     * https://www.pantsbuild.org/v2.15/docs/reference-cli#alias
     *
     * @default {}
     */
    alias?: {
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Count lines of code.
   */
  'count-loc'?: {
    [k: string]: unknown | undefined;
  };
  /**
   * A dependency resolver for the Maven ecosystem. (https://get-coursier.io/)
   */
  coursier?: {
    /**
     * Known versions to verify downloads against
     * https://www.pantsbuild.org/v2.15/docs/reference-coursier#known_versions
     */
    known_versions?: unknown[];
    /**
     * Maven style repositories to resolve artifacts from
     * https://www.pantsbuild.org/v2.15/docs/reference-coursier#repos
     *
     * @default ["https://maven-central.storage-download.googleapis.com/maven2","https://repo1.maven.org/maven2"]
     */
    repos?: unknown[];
    /**
     * A dictionary mapping platforms to strings to be used when generating the URL to download the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-coursier#url_platform_mapping
     */
    url_platform_mapping?: {
      [k: string]: unknown | undefined;
    };
    /**
     * URL to download the tool, either as a single binary file or a compressed file (e.g. zip file)
     * https://www.pantsbuild.org/v2.15/docs/reference-coursier#url_template
     *
     * @default "https://github.com/coursier/coursier/releases/download/{version}/cs-{platform}.gz"
     */
    url_template?: string;
    /**
     * What action to take in case the requested version of coursier is not supported
     * https://www.pantsbuild.org/v2.15/docs/reference-coursier#use_unsupported_version
     *
     * @default "error"
     */
    use_unsupported_version?: 'error' | 'warning';
    /**
     * Use this version of coursier
     * https://www.pantsbuild.org/v2.15/docs/reference-coursier#version
     *
     * @default "v2.1.0-M5-18-gfebf9838c"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration for Python test coverage measurement.
   */
  'coverage-py'?: {
    /**
     * Path to an INI or TOML config file understood by coverage.py (https://coverage.readthedocs.io/en/stable/config.html)
     * https://www.pantsbuild.org/v2.15/docs/reference-coverage-py#config
     *
     * @default null
     */
    config?: unknown;
    /**
     * If true, Pants will include any relevant config files during runs (`.coveragerc`, `setup.cfg`, `tox.ini`, and `pyproject.toml`)
     * https://www.pantsbuild.org/v2.15/docs/reference-coverage-py#config_discovery
     *
     * @default true
     */
    config_discovery?: boolean;
    /**
     * The console script for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-coverage-py#console_script
     *
     * @default "coverage"
     */
    console_script?: string;
    /**
     * The entry point for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-coverage-py#entry_point
     *
     * @default null
     */
    entry_point?: string;
    /**
     * Any additional requirement strings to use with the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-coverage-py#extra_requirements
     *
     * @default []
     */
    extra_requirements?: unknown[];
    /**
     * Fail if the total combined coverage percentage for all tests is less than this number
     * https://www.pantsbuild.org/v2.15/docs/reference-coverage-py#fail_under
     *
     * @default null
     */
    fail_under?: number;
    /**
     * A list of Python modules or filesystem paths to use in the coverage report, e.g. `['helloworld_test', 'helloworld/util/dirutil']`
     * https://www.pantsbuild.org/v2.15/docs/reference-coverage-py#filter
     *
     * @default []
     */
    filter?: unknown[];
    /**
     * If true, Pants will generate a global coverage report
     * https://www.pantsbuild.org/v2.15/docs/reference-coverage-py#global_report
     *
     * @default false
     */
    global_report?: boolean;
    /**
     * Python interpreter constraints for this tool
     * https://www.pantsbuild.org/v2.15/docs/reference-coverage-py#interpreter_constraints
     *
     * @default ["CPython>=3.7,<4"]
     */
    interpreter_constraints?: unknown[];
    /**
     * Path to a lockfile used for installing the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-coverage-py#lockfile
     *
     * @default "<default>"
     */
    lockfile?: string;
    /**
     * Path to write the Pytest Coverage report to
     * https://www.pantsbuild.org/v2.15/docs/reference-coverage-py#output_dir
     *
     * @default "{distdir}/coverage/python"
     */
    output_dir?: string;
    /**
     * Which coverage report type(s) to emit
     * https://www.pantsbuild.org/v2.15/docs/reference-coverage-py#report
     *
     * @default ["console"]
     */
    report?: ('console' | 'xml' | 'html' | 'raw' | 'json' | 'lcov')[];
    /**
     * Requirement string for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-coverage-py#version
     *
     * @default "coverage[toml]>=6.5,<6.6"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Options used to configure and launch a Debug Adapter server.
   *
   * See https://microsoft.github.io/debug-adapter-protocol/ for more information.
   */
  'debug-adapter'?: {
    /**
     * The hostname to use when launching the server
     * https://www.pantsbuild.org/v2.15/docs/reference-debug-adapter#host
     *
     * @default "127.0.0.1"
     */
    host?: string;
    /**
     * The port to use when launching the server
     * https://www.pantsbuild.org/v2.15/docs/reference-debug-adapter#port
     *
     * @default 5678
     */
    port?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * An implementation of the Debug Adapter Protocol for Python (https://github.com/microsoft/debugpy).
   */
  debugpy?: {
    /**
     * Arguments to pass directly to debugpy, e.g. `--debugpy-args='--log-to-stderr'`
     * https://www.pantsbuild.org/v2.15/docs/reference-debugpy#args
     *
     * @default []
     */
    args?: unknown[];
    /**
     * The console script for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-debugpy#console_script
     *
     * @default null
     */
    console_script?: string;
    /**
     * The entry point for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-debugpy#entry_point
     *
     * @default "debugpy"
     */
    entry_point?: string;
    /**
     * Any additional requirement strings to use with the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-debugpy#extra_requirements
     *
     * @default []
     */
    extra_requirements?: unknown[];
    /**
     * Python interpreter constraints for this tool
     * https://www.pantsbuild.org/v2.15/docs/reference-debugpy#interpreter_constraints
     *
     * @default ["CPython>=3.7"]
     */
    interpreter_constraints?: unknown[];
    /**
     * Path to a lockfile used for installing the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-debugpy#lockfile
     *
     * @default "<default>"
     */
    lockfile?: string;
    /**
     * Requirement string for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-debugpy#version
     *
     * @default "debugpy==1.6.0"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * List all targets that depend on any of the input files/targets.
   */
  dependees?: {
    /**
     * Include the input targets in the output, along with the dependees
     * https://www.pantsbuild.org/v2.15/docs/reference-dependees#closed
     *
     * @default false
     */
    closed?: boolean;
    /**
     * Output the goal's stdout to this file
     * https://www.pantsbuild.org/v2.15/docs/reference-dependees#output_file
     *
     * @default null
     */
    output_file?: string;
    /**
     * String to use to separate lines in line-oriented output
     * https://www.pantsbuild.org/v2.15/docs/reference-dependees#sep
     *
     * @default "\\n"
     */
    sep?: string;
    /**
     * List all transitive dependees
     * https://www.pantsbuild.org/v2.15/docs/reference-dependees#transitive
     *
     * @default false
     */
    transitive?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * List the dependencies of the input files/targets.
   */
  dependencies?: {
    /**
     * Include the input targets in the output, along with the dependencies
     * https://www.pantsbuild.org/v2.15/docs/reference-dependencies#closed
     *
     * @default false
     */
    closed?: boolean;
    /**
     * Output the goal's stdout to this file
     * https://www.pantsbuild.org/v2.15/docs/reference-dependencies#output_file
     *
     * @default null
     */
    output_file?: string;
    /**
     * String to use to separate lines in line-oriented output
     * https://www.pantsbuild.org/v2.15/docs/reference-dependencies#sep
     *
     * @default "\\n"
     */
    sep?: string;
    /**
     * List all transitive dependencies
     * https://www.pantsbuild.org/v2.15/docs/reference-dependencies#transitive
     *
     * @default false
     */
    transitive?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * The Python docformatter tool (https://github.com/myint/docformatter).
   */
  docformatter?: {
    /**
     * Arguments to pass directly to docformatter, e.g. `--docformatter-args='--wrap-summaries=100 --pre-summary-newline'`
     * https://www.pantsbuild.org/v2.15/docs/reference-docformatter#args
     *
     * @default []
     */
    args?: unknown[];
    /**
     * The console script for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-docformatter#console_script
     *
     * @default "docformatter"
     */
    console_script?: string;
    /**
     * The entry point for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-docformatter#entry_point
     *
     * @default null
     */
    entry_point?: string;
    /**
     * Any additional requirement strings to use with the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-docformatter#extra_requirements
     *
     * @default []
     */
    extra_requirements?: unknown[];
    /**
     * Python interpreter constraints for this tool
     * https://www.pantsbuild.org/v2.15/docs/reference-docformatter#interpreter_constraints
     *
     * @default ["CPython>=3.7,<4"]
     */
    interpreter_constraints?: unknown[];
    /**
     * Path to a lockfile used for installing the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-docformatter#lockfile
     *
     * @default "<default>"
     */
    lockfile?: string;
    /**
     * If true, don't use docformatter when running `./pants fmt` and `./pants lint`
     * https://www.pantsbuild.org/v2.15/docs/reference-docformatter#skip
     *
     * @default false
     */
    skip?: boolean;
    /**
     * Requirement string for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-docformatter#version
     *
     * @default "docformatter>=1.4,<1.5"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Options for interacting with Docker.
   */
  docker?: {
    /**
     * Global build arguments (for Docker `--build-arg` options) to use for all `docker build` invocations
     * https://www.pantsbuild.org/v2.15/docs/reference-docker#build_args
     *
     * @default []
     */
    build_args?: unknown[];
    /**
     * Global default value for `target_stage` on `docker_image` targets, overriding the field value on the targets, if there is a matching stage in the `Dockerfile`
     * https://www.pantsbuild.org/v2.15/docs/reference-docker#build_target_stage
     *
     * @default null
     */
    build_target_stage?: string;
    /**
     * Whether to log the Docker output to the console
     * https://www.pantsbuild.org/v2.15/docs/reference-docker#build_verbose
     *
     * @default false
     */
    build_verbose?: boolean;
    /**
     * Provide a default Docker build context root path for `docker_image` targets that does not specify their own `context_root` field
     * https://www.pantsbuild.org/v2.15/docs/reference-docker#default_context_root
     *
     * @default ""
     */
    default_context_root?: string;
    /**
     * Configure the default repository name used in the Docker image tag
     * https://www.pantsbuild.org/v2.15/docs/reference-docker#default_repository
     *
     * @default "{name}"
     */
    default_repository?: string;
    /**
     * Environment variables to set for `docker` invocations
     * https://www.pantsbuild.org/v2.15/docs/reference-docker#env_vars
     *
     * @default []
     */
    env_vars?: unknown[];
    /**
     * The PATH value that will be used to find the Docker client and any tools required
     * https://www.pantsbuild.org/v2.15/docs/reference-docker#executable_search_paths
     *
     * @default ["<PATH>"]
     */
    executable_search_paths?: unknown[];
    /**
     * Configure Docker registries
     * https://www.pantsbuild.org/v2.15/docs/reference-docker#registries
     *
     * @default {}
     */
    registries?: {
      [k: string]: unknown | undefined;
    };
    /**
     * Additional arguments to use for `docker run` invocations
     * https://www.pantsbuild.org/v2.15/docs/reference-docker#run_args
     *
     * @default []
     */
    run_args?: unknown[];
    /**
     * If true, add `docker_image` targets with the `tailor` goal
     * https://www.pantsbuild.org/v2.15/docs/reference-docker#tailor
     *
     * @default true
     */
    tailor?: boolean;
    /**
     * List any additional executable tools required for Docker to work
     * https://www.pantsbuild.org/v2.15/docs/reference-docker#tools
     *
     * @default []
     */
    tools?: unknown[];
    [k: string]: unknown | undefined;
  };
  /**
   * Used to parse Dockerfile build specs to infer their dependencies.
   */
  'dockerfile-parser'?: {
    /**
     * Any additional requirement strings to use with the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-dockerfile-parser#extra_requirements
     *
     * @default []
     */
    extra_requirements?: unknown[];
    /**
     * Python interpreter constraints for this tool
     * https://www.pantsbuild.org/v2.15/docs/reference-dockerfile-parser#interpreter_constraints
     *
     * @default ["CPython>=3.7,<4"]
     */
    interpreter_constraints?: unknown[];
    /**
     * Path to a lockfile used for installing the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-dockerfile-parser#lockfile
     *
     * @default "<default>"
     */
    lockfile?: string;
    /**
     * Requirement string for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-dockerfile-parser#version
     *
     * @default "dockerfile==3.2.0"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * A highly experimental subsystem to allow setting environment variables and executable search paths for different environments, e.g. macOS vs. Linux.
   */
  'environments-preview'?: {
    /**
     * A mapping of logical names to addresses to environment targets
     * https://www.pantsbuild.org/v2.15/docs/reference-environments-preview#names
     *
     * @default {}
     */
    names?: {
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Setup repository for Build Server Protocol (https://build-server-protocol.github.io/).
   */
  'experimental-bsp'?: {
    /**
     * A list of config files that define groups of Pants targets to expose to IDEs via Build Server Protocol
     * https://www.pantsbuild.org/v2.15/docs/reference-experimental-bsp#groups_config_files
     *
     * @default []
     */
    groups_config_files?: unknown[];
    /**
     * Environment variables to set in the BSP runner script when setting up BSP in a repository
     * https://www.pantsbuild.org/v2.15/docs/reference-experimental-bsp#runner_env_vars
     *
     * @default ["PATH"]
     */
    runner_env_vars?: unknown[];
    /**
     * Run the Build Server Protocol server
     * https://www.pantsbuild.org/v2.15/docs/reference-experimental-bsp#server
     *
     * @default false
     */
    server?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Perform a deployment process.
   */
  'experimental-deploy'?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Run the Pants Explorer Web UI server.
   */
  'experimental-explorer'?: {
    /**
     * Server address to bind to
     * https://www.pantsbuild.org/v2.15/docs/reference-experimental-explorer#address
     *
     * @default "localhost"
     */
    address?: string;
    /**
     * Server port to bind to
     * https://www.pantsbuild.org/v2.15/docs/reference-experimental-explorer#port
     *
     * @default 8000
     */
    port?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * Export Pants data for use in other tools, such as IDEs.
   */
  export?: {
    /**
     * Export the specified resolve(s)
     * https://www.pantsbuild.org/v2.15/docs/reference-export#resolve
     *
     * @default []
     */
    resolve?: unknown[];
    /**
     * Export a symlink into a cached Python virtualenv
     * https://www.pantsbuild.org/v2.15/docs/reference-export#symlink_python_virtualenv
     *
     * @default false
     */
    symlink_python_virtualenv?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Write generated files to `dist/codegen` for use outside of Pants.
   */
  'export-codegen'?: {
    [k: string]: unknown | undefined;
  };
  /**
   * List all source and BUILD files a target depends on.
   */
  filedeps?: {
    /**
     * If True, output with absolute path
     * https://www.pantsbuild.org/v2.15/docs/reference-filedeps#absolute
     *
     * @default false
     */
    absolute?: boolean;
    /**
     * Instead of outputting filenames, output the original globs used in the BUILD file
     * https://www.pantsbuild.org/v2.15/docs/reference-filedeps#globs
     *
     * @default false
     */
    globs?: boolean;
    /**
     * Output the goal's stdout to this file
     * https://www.pantsbuild.org/v2.15/docs/reference-filedeps#output_file
     *
     * @default null
     */
    output_file?: string;
    /**
     * String to use to separate lines in line-oriented output
     * https://www.pantsbuild.org/v2.15/docs/reference-filedeps#sep
     *
     * @default "\\n"
     */
    sep?: string;
    /**
     * If True, list files from all dependencies, including transitive dependencies
     * https://www.pantsbuild.org/v2.15/docs/reference-filedeps#transitive
     *
     * @default false
     */
    transitive?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Filter the input targets based on various criteria.
   *
   * Most of the filtering options below are comma-separated lists of filtering criteria, with an implied logical OR between them, so that a target passes the filter if it matches any of the criteria in the list. A '-' prefix inverts the sense of the entire comma-separated list, so that a target passes the filter only if it matches none of the criteria in the list.
   *
   * Each of the filtering options may be specified multiple times, with an implied logical AND between them.
   */
  filter?: {
    /**
     * Filter on target addresses matching these regexes
     * https://www.pantsbuild.org/v2.15/docs/reference-filter#address_regex
     *
     * @default []
     */
    address_regex?: unknown[];
    /**
     * Filter to rendering only targets declared in BUILD files, only file-level targets, or all targets
     * https://www.pantsbuild.org/v2.15/docs/reference-filter#granularity
     *
     * @default "all"
     */
    granularity?: 'all' | 'file' | 'BUILD';
    /**
     * Output the goal's stdout to this file
     * https://www.pantsbuild.org/v2.15/docs/reference-filter#output_file
     *
     * @default null
     */
    output_file?: string;
    /**
     * String to use to separate lines in line-oriented output
     * https://www.pantsbuild.org/v2.15/docs/reference-filter#sep
     *
     * @default "\\n"
     */
    sep?: string;
    /**
     * Filter on targets with tags matching these regexes
     * https://www.pantsbuild.org/v2.15/docs/reference-filter#tag_regex
     *
     * @default []
     */
    tag_regex?: unknown[];
    /**
     * Filter on these target types, e.g. `resources` or `python_sources`
     * https://www.pantsbuild.org/v2.15/docs/reference-filter#target_type
     *
     * @default []
     */
    target_type?: unknown[];
    [k: string]: unknown | undefined;
  };
  /**
   * Autofix source code.
   */
  fix?: {
    /**
     * The target number of files to be included in each fixer batch
     * https://www.pantsbuild.org/v2.15/docs/reference-fix#batch_size
     *
     * @default 128
     */
    batch_size?: number;
    /**
     * Only run these fixers and skip all others
     * https://www.pantsbuild.org/v2.15/docs/reference-fix#only
     *
     * @default []
     */
    only?: unknown[];
    /**
     * If true, skip running all formatters
     * https://www.pantsbuild.org/v2.15/docs/reference-fix#skip_formatters
     *
     * @default false
     */
    skip_formatters?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * The Flake8 Python linter (https://flake8.pycqa.org/).
   */
  flake8?: {
    /**
     * Arguments to pass directly to Flake8, e.g. `--flake8-args='--ignore E123,W456 --enable-extensions H111'`
     * https://www.pantsbuild.org/v2.15/docs/reference-flake8#args
     *
     * @default []
     */
    args?: unknown[];
    /**
     * Path to an INI config file understood by Flake8 (https://flake8.pycqa.org/en/latest/user/configuration.html)
     * https://www.pantsbuild.org/v2.15/docs/reference-flake8#config
     *
     * @default null
     */
    config?: unknown;
    /**
     * If true, Pants will include any relevant config files during runs (`.flake8`, `flake8`, `setup.cfg`, and `tox.ini`)
     * https://www.pantsbuild.org/v2.15/docs/reference-flake8#config_discovery
     *
     * @default true
     */
    config_discovery?: boolean;
    /**
     * The console script for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-flake8#console_script
     *
     * @default "flake8"
     */
    console_script?: string;
    /**
     * The entry point for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-flake8#entry_point
     *
     * @default null
     */
    entry_point?: string;
    /**
     * Paths to extra files to include in the sandbox
     * https://www.pantsbuild.org/v2.15/docs/reference-flake8#extra_files
     *
     * @default []
     */
    extra_files?: unknown[];
    /**
     * Any additional requirement strings to use with the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-flake8#extra_requirements
     *
     * @default []
     */
    extra_requirements?: unknown[];
    /**
     * Path to a lockfile used for installing the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-flake8#lockfile
     *
     * @default "<default>"
     */
    lockfile?: string;
    /**
     * If true, don't use Flake8 when running `./pants lint`
     * https://www.pantsbuild.org/v2.15/docs/reference-flake8#skip
     *
     * @default false
     */
    skip?: boolean;
    /**
     * An optional list of `python_sources` target addresses to load first-party plugins
     * https://www.pantsbuild.org/v2.15/docs/reference-flake8#source_plugins
     *
     * @default []
     */
    source_plugins?: unknown[];
    /**
     * Requirement string for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-flake8#version
     *
     * @default "flake8>=5.0.4,<5.1"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Autoformat source code.
   */
  fmt?: {
    /**
     * The target number of files to be included in each formatter batch
     * https://www.pantsbuild.org/v2.15/docs/reference-fmt#batch_size
     *
     * @default 128
     */
    batch_size?: number;
    /**
     * Only run these formatters and skip all others
     * https://www.pantsbuild.org/v2.15/docs/reference-fmt#only
     *
     * @default []
     */
    only?: unknown[];
    [k: string]: unknown | undefined;
  };
  /**
   * Generate lockfiles for Python third-party dependencies.
   */
  'generate-lockfiles'?: {
    /**
     * If set, lockfile headers will say to run this command to regenerate the lockfile, rather than running `./pants generate-lockfiles --resolve=<name>` like normal
     * https://www.pantsbuild.org/v2.15/docs/reference-generate-lockfiles#custom_command
     *
     * @default null
     */
    custom_command?: string;
    /**
     * Only generate lockfiles for the specified resolve(s)
     * https://www.pantsbuild.org/v2.15/docs/reference-generate-lockfiles#resolve
     *
     * @default []
     */
    resolve?: unknown[];
    [k: string]: unknown | undefined;
  };
  /**
   * Run each command in a package described by a `//go:generate` directive. This is equivalent to running `go generate` on a Go package.
   *
   * Note: Just like with `go generate`, the `go-generate` goal is never run as part of the build and must be run manually to invoke the commands described by the //go:generate directives.
   *
   * See https://go.dev/blog/generate for details.
   */
  'go-generate'?: {
    /**
     * Environment variables to set when invoking generator programs
     * https://www.pantsbuild.org/v2.15/docs/reference-go-generate#env_vars
     *
     * @default ["LANG","LC_CTYPE","LC_ALL","PATH"]
     */
    env_vars?: unknown[];
    [k: string]: unknown | undefined;
  };
  /**
   * Options for Go tests.
   */
  'go-test'?: {
    /**
     * Arguments to pass directly to Go test binary, e.g. `--go-test-args='-run TestFoo -v'`
     * https://www.pantsbuild.org/v2.15/docs/reference-go-test#args
     *
     * @default []
     */
    args?: unknown[];
    /**
     * Coverage mode to use when running Go tests with coverage analysis enabled via --test-use-coverage
     * https://www.pantsbuild.org/v2.15/docs/reference-go-test#cover_mode
     *
     * @default "set"
     */
    cover_mode?: 'set' | 'count' | 'atomic';
    /**
     * If true, then convert coverage reports to HTML format and write a `coverage.html` file next to the raw coverage data
     * https://www.pantsbuild.org/v2.15/docs/reference-go-test#coverage_html
     *
     * @default true
     */
    coverage_html?: boolean;
    /**
     * Path to write the Go coverage reports to
     * https://www.pantsbuild.org/v2.15/docs/reference-go-test#coverage_output_dir
     *
     * @default "{distdir}/coverage/go/{import_path_escaped}"
     */
    coverage_output_dir?: string;
    /**
     * If true, don't use Go test binary when running `./pants test`
     * https://www.pantsbuild.org/v2.15/docs/reference-go-test#skip
     *
     * @default false
     */
    skip?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Gofmt-specific options.
   */
  gofmt?: {
    /**
     * If true, don't use gofmt when running `./pants fmt` and `./pants lint`
     * https://www.pantsbuild.org/v2.15/docs/reference-gofmt#skip
     *
     * @default false
     */
    skip?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Options for Golang support.
   */
  golang?: {
    /**
     * The path relative to an ASDF install directory to use to find the `bin` directory within an installed Go distribution
     * https://www.pantsbuild.org/v2.15/docs/reference-golang#asdf_bin_relpath
     *
     * @default "bin"
     */
    asdf_bin_relpath?: string;
    /**
     * The ASDF tool name to use when searching for installed Go distributions using the ASDF tool manager (https://asdf-vm.com/)
     * https://www.pantsbuild.org/v2.15/docs/reference-golang#asdf_tool_name
     *
     * @default "go-sdk"
     */
    asdf_tool_name?: string;
    /**
     * Compiler options used when compiling C code when Cgo is enabled
     * https://www.pantsbuild.org/v2.15/docs/reference-golang#cgo_c_flags
     *
     * @default ["-g","-O2"]
     */
    cgo_c_flags?: unknown[];
    /**
     * Compiler options used when compiling C++ code when Cgo is enabled
     * https://www.pantsbuild.org/v2.15/docs/reference-golang#cgo_cxx_flags
     *
     * @default ["-g","-O2"]
     */
    cgo_cxx_flags?: unknown[];
    /**
     * Enable Cgo support, which allows Go and C code to interact
     * https://www.pantsbuild.org/v2.15/docs/reference-golang#cgo_enabled
     *
     * @default true
     */
    cgo_enabled?: boolean;
    /**
     * Name of the tool to use to compile fortran code included via CGo in a Go package
     * https://www.pantsbuild.org/v2.15/docs/reference-golang#cgo_fortran_binary_name
     *
     * @default "gfortran"
     */
    cgo_fortran_binary_name?: string;
    /**
     * Compiler options used when compiling Fortran code when Cgo is enabled
     * https://www.pantsbuild.org/v2.15/docs/reference-golang#cgo_fortran_flags
     *
     * @default ["-g","-O2"]
     */
    cgo_fortran_flags?: unknown[];
    /**
     * Name of the tool to use to compile C code included via CGo in a Go package
     * https://www.pantsbuild.org/v2.15/docs/reference-golang#cgo_gcc_binary_name
     *
     * @default "gcc"
     */
    cgo_gcc_binary_name?: string;
    /**
     * Name of the tool to use to compile C++ code included via CGo in a Go package
     * https://www.pantsbuild.org/v2.15/docs/reference-golang#cgo_gxx_binary_name
     *
     * @default "g++"
     */
    cgo_gxx_binary_name?: string;
    /**
     * Compiler options used when linking native code when Cgo is enabled
     * https://www.pantsbuild.org/v2.15/docs/reference-golang#cgo_linker_flags
     *
     * @default ["-g","-O2"]
     */
    cgo_linker_flags?: unknown[];
    /**
     * A list of paths to search for tools needed by CGo (e.g., gcc, g++)
     * https://www.pantsbuild.org/v2.15/docs/reference-golang#cgo_tool_search_paths
     *
     * @default ["<PATH>"]
     */
    cgo_tool_search_paths?: unknown[];
    /**
     * A list of paths to search for Go
     * https://www.pantsbuild.org/v2.15/docs/reference-golang#go_search_paths
     *
     * @default ["<PATH>"]
     */
    go_search_paths?: unknown[];
    /**
     * The minimum Go version the distribution discovered by Pants must support
     * https://www.pantsbuild.org/v2.15/docs/reference-golang#minimum_expected_version
     *
     * @default "1.17"
     */
    minimum_expected_version?: string;
    /**
     * Environment variables to set when invoking the `go` tool
     * https://www.pantsbuild.org/v2.15/docs/reference-golang#subprocess_env_vars
     *
     * @default ["LANG","LC_CTYPE","LC_ALL","PATH"]
     */
    subprocess_env_vars?: unknown[];
    /**
     * If true, add a `go_binary` target with the `tailor` goal in every directory with a `.go` file with `package main`
     * https://www.pantsbuild.org/v2.15/docs/reference-golang#tailor_binary_targets
     *
     * @default true
     */
    tailor_binary_targets?: boolean;
    /**
     * If true, add a `go_mod` target with the `tailor` goal wherever there is a `go.mod` file
     * https://www.pantsbuild.org/v2.15/docs/reference-golang#tailor_go_mod_targets
     *
     * @default true
     */
    tailor_go_mod_targets?: boolean;
    /**
     * If true, add a `go_package` target with the `tailor` goal in every directory with a `.go` file
     * https://www.pantsbuild.org/v2.15/docs/reference-golang#tailor_package_targets
     *
     * @default true
     */
    tailor_package_targets?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Google Java Format (https://github.com/google/google-java-format)
   */
  'google-java-format'?: {
    /**
     * Use AOSP style instead of Google Style (4-space indentation). ("AOSP" is the Android Open Source Project.)
     * https://www.pantsbuild.org/v2.15/docs/reference-google-java-format#aosp
     *
     * @default false
     */
    aosp?: boolean;
    /**
     * Artifact requirements for this tool using specified as either the address of a `jvm_artifact` target or, alternatively, as a colon-separated Maven coordinates (e.g., group:name:version)
     * https://www.pantsbuild.org/v2.15/docs/reference-google-java-format#artifacts
     *
     * @default ["com.google.googlejavaformat:google-java-format:{version}"]
     */
    artifacts?: unknown[];
    /**
     * List of JVM options to pass to `google-java-format` JVM processes
     * https://www.pantsbuild.org/v2.15/docs/reference-google-java-format#jvm_options
     *
     * @default []
     */
    jvm_options?: unknown[];
    /**
     * Path to a lockfile used for installing the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-google-java-format#lockfile
     *
     * @default "<default>"
     */
    lockfile?: string;
    /**
     * If true, don't use Google Java Format when running `./pants fmt` and `./pants lint`
     * https://www.pantsbuild.org/v2.15/docs/reference-google-java-format#skip
     *
     * @default false
     */
    skip?: boolean;
    /**
     * Version string for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-google-java-format#version
     *
     * @default "1.13.0"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Options for the explorer GraphQL API.
   */
  graphql?: {
    /**
     * Open a new web browser tab with GraphiQL
     * https://www.pantsbuild.org/v2.15/docs/reference-graphql#open_graphiql
     *
     * @default false
     */
    open_graphiql?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * A linter for Dockerfiles.
   */
  hadolint?: {
    /**
     * Arguments to pass directly to Hadolint, e.g. `--hadolint-args='--format json'`
     * https://www.pantsbuild.org/v2.15/docs/reference-hadolint#args
     *
     * @default []
     */
    args?: unknown[];
    /**
     * Path to an YAML config file understood by Hadolint (https://github.com/hadolint/hadolint#configure)
     * https://www.pantsbuild.org/v2.15/docs/reference-hadolint#config
     *
     * @default null
     */
    config?: unknown;
    /**
     * If true, Pants will include all relevant config files during runs (`.hadolint.yaml` and `.hadolint.yml`)
     * https://www.pantsbuild.org/v2.15/docs/reference-hadolint#config_discovery
     *
     * @default true
     */
    config_discovery?: boolean;
    /**
     * Known versions to verify downloads against
     * https://www.pantsbuild.org/v2.15/docs/reference-hadolint#known_versions
     */
    known_versions?: unknown[];
    /**
     * If true, don't use Hadolint when running `./pants lint`
     * https://www.pantsbuild.org/v2.15/docs/reference-hadolint#skip
     *
     * @default false
     */
    skip?: boolean;
    /**
     * A dictionary mapping platforms to strings to be used when generating the URL to download the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-hadolint#url_platform_mapping
     */
    url_platform_mapping?: {
      [k: string]: unknown | undefined;
    };
    /**
     * URL to download the tool, either as a single binary file or a compressed file (e.g. zip file)
     * https://www.pantsbuild.org/v2.15/docs/reference-hadolint#url_template
     *
     * @default "https://github.com/hadolint/hadolint/releases/download/{version}/hadolint-{platform}"
     */
    url_template?: string;
    /**
     * What action to take in case the requested version of Hadolint is not supported
     * https://www.pantsbuild.org/v2.15/docs/reference-hadolint#use_unsupported_version
     *
     * @default "error"
     */
    use_unsupported_version?: 'error' | 'warning';
    /**
     * Use this version of Hadolint
     * https://www.pantsbuild.org/v2.15/docs/reference-hadolint#version
     *
     * @default "v2.10.0"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Display usage message.
   */
  help?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Help for advanced options.
   */
  'help-advanced'?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Print a JSON object containing all help info.
   */
  'help-all'?: {
    [k: string]: unknown | undefined;
  };
  /**
   * [Internal] Generate test lockfile fixtures for Pants tests.
   */
  'internal-generate-test-lockfile-fixtures'?: {
    [k: string]: unknown | undefined;
  };
  /**
   * The IPython enhanced REPL (https://ipython.org/).
   */
  ipython?: {
    /**
     * The console script for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-ipython#console_script
     *
     * @default "ipython"
     */
    console_script?: string;
    /**
     * The entry point for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-ipython#entry_point
     *
     * @default null
     */
    entry_point?: string;
    /**
     * Any additional requirement strings to use with the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-ipython#extra_requirements
     *
     * @default []
     */
    extra_requirements?: unknown[];
    /**
     * Whether to tell IPython not to put the CWD on the import path
     * https://www.pantsbuild.org/v2.15/docs/reference-ipython#ignore_cwd
     *
     * @default true
     */
    ignore_cwd?: boolean;
    /**
     * Path to a lockfile used for installing the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-ipython#lockfile
     *
     * @default "<default>"
     */
    lockfile?: string;
    /**
     * Requirement string for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-ipython#version
     *
     * @default "ipython>=7.34,<8"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * The Python import sorter tool (https://pycqa.github.io/isort/).
   */
  isort?: {
    /**
     * Arguments to pass directly to isort, e.g. `--isort-args='--case-sensitive --trailing-comma'`
     * https://www.pantsbuild.org/v2.15/docs/reference-isort#args
     *
     * @default []
     */
    args?: unknown[];
    /**
     * Path to config file understood by isort (https://pycqa.github.io/isort/docs/configuration/config_files/)
     * https://www.pantsbuild.org/v2.15/docs/reference-isort#config
     *
     * @default []
     */
    config?: unknown[];
    /**
     * If true, Pants will include any relevant config files during runs (`.isort.cfg`, `pyproject.toml`, `setup.cfg`, `tox.ini` and `.editorconfig`)
     * https://www.pantsbuild.org/v2.15/docs/reference-isort#config_discovery
     *
     * @default true
     */
    config_discovery?: boolean;
    /**
     * The console script for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-isort#console_script
     *
     * @default "isort"
     */
    console_script?: string;
    /**
     * The entry point for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-isort#entry_point
     *
     * @default null
     */
    entry_point?: string;
    /**
     * Any additional requirement strings to use with the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-isort#extra_requirements
     *
     * @default []
     */
    extra_requirements?: unknown[];
    /**
     * Python interpreter constraints for this tool
     * https://www.pantsbuild.org/v2.15/docs/reference-isort#interpreter_constraints
     *
     * @default ["CPython>=3.7,<4"]
     */
    interpreter_constraints?: unknown[];
    /**
     * Path to a lockfile used for installing the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-isort#lockfile
     *
     * @default "<default>"
     */
    lockfile?: string;
    /**
     * If true, don't use isort when running `./pants fmt` and `./pants lint`
     * https://www.pantsbuild.org/v2.15/docs/reference-isort#skip
     *
     * @default false
     */
    skip?: boolean;
    /**
     * Requirement string for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-isort#version
     *
     * @default "isort[pyproject,colors]>=5.9.3,<6.0"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Dump source analysis for java_source[s] targets.
   */
  'java-dump-source-analysis'?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Options controlling which dependencies will be inferred for Java targets.
   */
  'java-infer'?: {
    /**
     * Infer a target's dependencies by parsing consumed types from sources
     * https://www.pantsbuild.org/v2.15/docs/reference-java-infer#consumed_types
     *
     * @default true
     */
    consumed_types?: boolean;
    /**
     * Infer a target's dependencies by parsing import statements from sources
     * https://www.pantsbuild.org/v2.15/docs/reference-java-infer#imports
     *
     * @default true
     */
    imports?: boolean;
    /**
     * A dictionary mapping a Java package path to a JVM artifact coordinate (GROUP:ARTIFACT) without the version
     * https://www.pantsbuild.org/v2.15/docs/reference-java-infer#third_party_import_mapping
     *
     * @default {}
     */
    third_party_import_mapping?: {
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * The javac Java source compiler.
   */
  javac?: {
    /**
     * Arguments to pass directly to javac, e.g. `--javac-args='-g -deprecation'`
     * https://www.pantsbuild.org/v2.15/docs/reference-javac#args
     *
     * @default []
     */
    args?: unknown[];
    /**
     * If true, add `java_sources` and `java_tests` targets with the `tailor` goal
     * https://www.pantsbuild.org/v2.15/docs/reference-javac#tailor_source_targets
     *
     * @default true
     */
    tailor_source_targets?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * The JUnit test framework (https://junit.org)
   */
  junit?: {
    /**
     * Arguments to pass directly to JUnit, e.g. `--junit-args='--disable-ansi-colors'`
     * https://www.pantsbuild.org/v2.15/docs/reference-junit#args
     *
     * @default []
     */
    args?: unknown[];
    /**
     * Artifact requirements for this tool using specified as either the address of a `jvm_artifact` target or, alternatively, as a colon-separated Maven coordinates (e.g., group:name:version)
     * https://www.pantsbuild.org/v2.15/docs/reference-junit#artifacts
     */
    artifacts?: unknown[];
    /**
     * List of JVM options to pass to `junit` JVM processes
     * https://www.pantsbuild.org/v2.15/docs/reference-junit#jvm_options
     *
     * @default []
     */
    jvm_options?: unknown[];
    /**
     * Path to a lockfile used for installing the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-junit#lockfile
     *
     * @default "<default>"
     */
    lockfile?: string;
    /**
     * If true, don't use JUnit when running `./pants test`
     * https://www.pantsbuild.org/v2.15/docs/reference-junit#skip
     *
     * @default false
     */
    skip?: boolean;
    /**
     * Version string for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-junit#version
     *
     * @default "5.7.2"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Options for general JVM functionality.
   *
   * JDK strings will be passed directly to Coursier's `--jvm` parameter. Run `cs java --available` to see a list of available JVM versions on your platform.
   *
   * If the string 'system' is passed, Coursier's `--system-jvm` option will be used instead, but note that this can lead to inconsistent behavior since the JVM version will be whatever happens to be found first on the system's PATH.
   */
  jvm?: {
    /**
     * Extra JVM arguments to use when running tests in debug mode
     * https://www.pantsbuild.org/v2.15/docs/reference-jvm#debug_args
     *
     * @default []
     */
    debug_args?: unknown[];
    /**
     * The default value used for the `resolve` and `compatible_resolves` fields
     * https://www.pantsbuild.org/v2.15/docs/reference-jvm#default_resolve
     *
     * @default "jvm-default"
     */
    default_resolve?: string;
    /**
     * List of JVM options to pass to all JVM processes
     * https://www.pantsbuild.org/v2.15/docs/reference-jvm#global_options
     *
     * @default []
     */
    global_options?: unknown[];
    /**
     * The JDK to use
     * https://www.pantsbuild.org/v2.15/docs/reference-jvm#jdk
     *
     * @default "temurin:1.11"
     */
    jdk?: string;
    /**
     * The time in milliseconds to delay speculation of nailgun processes while reading from the remote cache
     * https://www.pantsbuild.org/v2.15/docs/reference-jvm#nailgun_remote_cache_speculation_delay
     *
     * @default 1000
     */
    nailgun_remote_cache_speculation_delay?: number;
    /**
     * When enabled, JAR files produced by JVM tools will have timestamps stripped
     * https://www.pantsbuild.org/v2.15/docs/reference-jvm#reproducible_jars
     *
     * @default false
     */
    reproducible_jars?: boolean;
    /**
     * A dictionary mapping resolve names to the path of their lockfile
     * https://www.pantsbuild.org/v2.15/docs/reference-jvm#resolves
     *
     * @default {"jvm-default":"3rdparty/jvm/default.lock"}
     */
    resolves?: {
      [k: string]: unknown | undefined;
    };
    /**
     * The JDK to use when building and running Pants' internal JVM support code and other non-compiler tools
     * https://www.pantsbuild.org/v2.15/docs/reference-jvm#tool_jdk
     *
     * @default "temurin:1.11"
     */
    tool_jdk?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Dump the JVM dependency inference symbol mapping.
   */
  'jvm-symbol-map'?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Run linters/formatters/fixers in check mode.
   */
  lint?: {
    /**
     * The target number of files to be included in each linter batch
     * https://www.pantsbuild.org/v2.15/docs/reference-lint#batch_size
     *
     * @default 128
     */
    batch_size?: number;
    /**
     * Only run these linters and skip all others
     * https://www.pantsbuild.org/v2.15/docs/reference-lint#only
     *
     * @default []
     */
    only?: unknown[];
    /**
     * If true, skip running all fixers in check-only mode
     * https://www.pantsbuild.org/v2.15/docs/reference-lint#skip_fixers
     *
     * @default false
     */
    skip_fixers?: boolean;
    /**
     * If true, skip running all formatters in check-only mode
     * https://www.pantsbuild.org/v2.15/docs/reference-lint#skip_formatters
     *
     * @default false
     */
    skip_formatters?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Lists all targets matching the file or target arguments.
   */
  list?: {
    /**
     * Print only targets that are documented with a description
     * https://www.pantsbuild.org/v2.15/docs/reference-list#documented
     *
     * @default false
     */
    documented?: boolean;
    /**
     * Output the goal's stdout to this file
     * https://www.pantsbuild.org/v2.15/docs/reference-list#output_file
     *
     * @default null
     */
    output_file?: string;
    /**
     * String to use to separate lines in line-oriented output
     * https://www.pantsbuild.org/v2.15/docs/reference-list#sep
     *
     * @default "\\n"
     */
    sep?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * The MyPy Python type checker (http://mypy-lang.org/).
   */
  mypy?: {
    /**
     * Arguments to pass directly to MyPy, e.g. `--mypy-args='--python-version 3.7 --disallow-any-expr'`
     * https://www.pantsbuild.org/v2.15/docs/reference-mypy#args
     *
     * @default []
     */
    args?: unknown[];
    /**
     * Path to a config file understood by MyPy (https://mypy.readthedocs.io/en/stable/config_file.html)
     * https://www.pantsbuild.org/v2.15/docs/reference-mypy#config
     *
     * @default null
     */
    config?: unknown;
    /**
     * If true, Pants will include any relevant config files during runs (`mypy.ini`, `.mypy.ini`, and `setup.cfg`)
     * https://www.pantsbuild.org/v2.15/docs/reference-mypy#config_discovery
     *
     * @default true
     */
    config_discovery?: boolean;
    /**
     * The console script for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-mypy#console_script
     *
     * @default "mypy"
     */
    console_script?: string;
    /**
     * The entry point for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-mypy#entry_point
     *
     * @default null
     */
    entry_point?: string;
    /**
     * Any additional requirement strings to use with the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-mypy#extra_requirements
     *
     * @default []
     */
    extra_requirements?: unknown[];
    /**
     * Extra type stub requirements to install when running MyPy
     * https://www.pantsbuild.org/v2.15/docs/reference-mypy#extra_type_stubs
     *
     * @default []
     */
    extra_type_stubs?: unknown[];
    /**
     * Path to a lockfile for the option `[mypy].extra_type_stubs`
     * https://www.pantsbuild.org/v2.15/docs/reference-mypy#extra_type_stubs_lockfile
     *
     * @default "<none>"
     */
    extra_type_stubs_lockfile?: string;
    /**
     * Python interpreter constraints for this tool
     * https://www.pantsbuild.org/v2.15/docs/reference-mypy#interpreter_constraints
     *
     * @default ["CPython>=3.7,<4"]
     */
    interpreter_constraints?: unknown[];
    /**
     * Path to a lockfile used for installing the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-mypy#lockfile
     *
     * @default "<default>"
     */
    lockfile?: string;
    /**
     * If true, don't use MyPy when running `./pants check`
     * https://www.pantsbuild.org/v2.15/docs/reference-mypy#skip
     *
     * @default false
     */
    skip?: boolean;
    /**
     * An optional list of `python_sources` target addresses to load first-party plugins
     * https://www.pantsbuild.org/v2.15/docs/reference-mypy#source_plugins
     *
     * @default []
     */
    source_plugins?: unknown[];
    /**
     * Requirement string for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-mypy#version
     *
     * @default "mypy==0.961"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Create a distributable package.
   */
  package?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Options for Pants's release process.
   */
  'pants-releases'?: {
    /**
     * A dict from branch name to release notes rst-file location
     * https://www.pantsbuild.org/v2.15/docs/reference-pants-releases#release_notes
     *
     * @default {}
     */
    release_notes?: {
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * List the paths between two addresses.
   */
  paths?: {
    /**
     * The path starting address
     * https://www.pantsbuild.org/v2.15/docs/reference-paths#from
     *
     * @default null
     */
    from?: string;
    /**
     * Output the goal's stdout to this file
     * https://www.pantsbuild.org/v2.15/docs/reference-paths#output_file
     *
     * @default null
     */
    output_file?: string;
    /**
     * The path end address
     * https://www.pantsbuild.org/v2.15/docs/reference-paths#to
     *
     * @default null
     */
    to?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Display BUILD target info
   */
  peek?: {
    /**
     * Whether to leave off values that match the target-defined default values
     * https://www.pantsbuild.org/v2.15/docs/reference-peek#exclude_defaults
     *
     * @default false
     */
    exclude_defaults?: boolean;
    /**
     * Output the goal's stdout to this file
     * https://www.pantsbuild.org/v2.15/docs/reference-peek#output_file
     *
     * @default null
     */
    output_file?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * How Pants uses Pex to run Python subprocesses.
   */
  pex?: {
    /**
     * The PATH value that will be used by the PEX subprocess and any subprocesses it spawns
     * https://www.pantsbuild.org/v2.15/docs/reference-pex#executable_search_paths
     *
     * @default ["<PATH>"]
     */
    executable_search_paths?: unknown[];
    /**
     * When possible, use venvs whose site-packages directories are populated with symlinks
     * https://www.pantsbuild.org/v2.15/docs/reference-pex#venv_use_symlinks
     *
     * @default false
     */
    venv_use_symlinks?: boolean;
    /**
     * Set the verbosity level of PEX logging, from 0 (no logging) up to 9 (max logging)
     * https://www.pantsbuild.org/v2.15/docs/reference-pex#verbosity
     *
     * @default 0
     */
    verbosity?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * Default settings for creating PEX executables.
   */
  'pex-binary-defaults'?: {
    /**
     * Whether built PEX binaries should emit PEX warnings at runtime by default
     * https://www.pantsbuild.org/v2.15/docs/reference-pex-binary-defaults#emit_warnings
     *
     * @default true
     */
    emit_warnings?: boolean;
    /**
     * For each of the `platforms` specified for a `pex_binary` target, attempt to find a local interpreter that matches
     * https://www.pantsbuild.org/v2.15/docs/reference-pex-binary-defaults#resolve_local_platforms
     *
     * @default false
     */
    resolve_local_platforms?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * The PEX (Python EXecutable) tool (https://github.com/pantsbuild/pex).
   */
  'pex-cli'?: {
    /**
     * Known versions to verify downloads against
     * https://www.pantsbuild.org/v2.15/docs/reference-pex-cli#known_versions
     */
    known_versions?: unknown[];
    /**
     * A dictionary mapping platforms to strings to be used when generating the URL to download the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-pex-cli#url_platform_mapping
     *
     * @default {}
     */
    url_platform_mapping?: {
      [k: string]: unknown | undefined;
    };
    /**
     * URL to download the tool, either as a single binary file or a compressed file (e.g. zip file)
     * https://www.pantsbuild.org/v2.15/docs/reference-pex-cli#url_template
     *
     * @default "https://github.com/pantsbuild/pex/releases/download/{version}/pex"
     */
    url_template?: string;
    /**
     * What action to take in case the requested version of pex is not supported
     * https://www.pantsbuild.org/v2.15/docs/reference-pex-cli#use_unsupported_version
     *
     * @default "error"
     */
    use_unsupported_version?: 'error' | 'warning';
    /**
     * Use this version of pex
     * https://www.pantsbuild.org/v2.15/docs/reference-pex-cli#version
     *
     * @default "v2.1.111"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Publish deliverables (assets, distributions, images, etc).
   */
  publish?: {
    /**
     * Filename for JSON structured publish information
     * https://www.pantsbuild.org/v2.15/docs/reference-publish#output
     *
     * @default null
     */
    output?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Determine what Python interpreter constraints are used by files/targets.
   */
  'py-constraints'?: {
    /**
     * Output the goal's stdout to this file
     * https://www.pantsbuild.org/v2.15/docs/reference-py-constraints#output_file
     *
     * @default null
     */
    output_file?: string;
    /**
     * Output a CSV summary of interpreter constraints for your whole repository
     * https://www.pantsbuild.org/v2.15/docs/reference-py-constraints#summary
     *
     * @default false
     */
    summary?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * The PyOxidizer utility for packaging Python code in a Rust binary (https://pyoxidizer.readthedocs.io/en/stable/pyoxidizer.html).
   *
   * Used with the `pyoxidizer_binary` target.
   */
  pyoxidizer?: {
    /**
     * Arguments to pass directly to PyOxidizer, e.g. `--pyoxidizer-args='--release'`
     * https://www.pantsbuild.org/v2.15/docs/reference-pyoxidizer#args
     *
     * @default []
     */
    args?: unknown[];
    /**
     * The console script for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-pyoxidizer#console_script
     *
     * @default "pyoxidizer"
     */
    console_script?: string;
    /**
     * The entry point for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-pyoxidizer#entry_point
     *
     * @default null
     */
    entry_point?: string;
    /**
     * Any additional requirement strings to use with the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-pyoxidizer#extra_requirements
     *
     * @default []
     */
    extra_requirements?: unknown[];
    /**
     * Python interpreter constraints for this tool
     * https://www.pantsbuild.org/v2.15/docs/reference-pyoxidizer#interpreter_constraints
     *
     * @default ["CPython>=3.8,<4"]
     */
    interpreter_constraints?: unknown[];
    /**
     * Path to a lockfile used for installing the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-pyoxidizer#lockfile
     *
     * @default "<default>"
     */
    lockfile?: string;
    /**
     * Requirement string for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-pyoxidizer#version
     *
     * @default "pyoxidizer==0.18.0"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * The pytest Python test framework (https://docs.pytest.org/).
   */
  pytest?: {
    /**
     * Arguments to pass directly to Pytest, e.g. `--pytest-args='-k test_foo --quiet'`
     * https://www.pantsbuild.org/v2.15/docs/reference-pytest#args
     *
     * @default []
     */
    args?: unknown[];
    /**
     * Path to a config file understood by Pytest (https://docs.pytest.org/en/latest/reference/customize.html#configuration-file-formats)
     * https://www.pantsbuild.org/v2.15/docs/reference-pytest#config
     *
     * @default null
     */
    config?: unknown;
    /**
     * If true, Pants will include all relevant Pytest config files (e.g. `pytest.ini`) during runs
     * https://www.pantsbuild.org/v2.15/docs/reference-pytest#config_discovery
     *
     * @default true
     */
    config_discovery?: boolean;
    /**
     * The console script for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-pytest#console_script
     *
     * @default "pytest"
     */
    console_script?: string;
    /**
     * The entry point for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-pytest#entry_point
     *
     * @default null
     */
    entry_point?: string;
    /**
     * If a non-empty string, the process execution slot id (an integer) will be exposed to tests under this environment variable name
     * https://www.pantsbuild.org/v2.15/docs/reference-pytest#execution_slot_var
     *
     * @default null
     */
    execution_slot_var?: string;
    /**
     * Any additional requirement strings to use with the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-pytest#extra_requirements
     *
     * @default ["pytest-cov>=2.12,!=2.12.1,<3.1","pytest-xdist>=2.5,<3"]
     */
    extra_requirements?: unknown[];
    /**
     * The format of generated junit XML files
     * https://www.pantsbuild.org/v2.15/docs/reference-pytest#junit_family
     *
     * @default "xunit2"
     */
    junit_family?: string;
    /**
     * Path to a lockfile used for installing the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-pytest#lockfile
     *
     * @default "<default>"
     */
    lockfile?: string;
    /**
     * If true, don't use Pytest when running `./pants test`
     * https://www.pantsbuild.org/v2.15/docs/reference-pytest#skip
     *
     * @default false
     */
    skip?: boolean;
    /**
     * Requirement string for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-pytest#version
     *
     * @default "pytest==7.0.1"
     */
    version?: string;
    /**
     * If true, Pants will use `pytest-xdist` (https://pytest-xdist.readthedocs.io/en/latest/) to parallelize tests within each `python_test` target
     * https://www.pantsbuild.org/v2.15/docs/reference-pytest#xdist_enabled
     *
     * @default false
     */
    xdist_enabled?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Options for Pants's Python backend.
   */
  python?: {
    /**
     * The default value used for the `resolve` field
     * https://www.pantsbuild.org/v2.15/docs/reference-python#default_resolve
     *
     * @default "python-default"
     */
    default_resolve?: string;
    /**
     * The default value used for the `run_goal_use_sandbox` field of Python targets
     * https://www.pantsbuild.org/v2.15/docs/reference-python#default_run_goal_use_sandbox
     *
     * @default true
     */
    default_run_goal_use_sandbox?: boolean;
    /**
     * Create targets for all Python lockfiles defined in `[python].resolves`
     * https://www.pantsbuild.org/v2.15/docs/reference-python#enable_lockfile_targets
     *
     * @default true
     */
    enable_lockfile_targets?: boolean;
    /**
     * Set to true to enable lockfiles for user code
     * https://www.pantsbuild.org/v2.15/docs/reference-python#enable_resolves
     *
     * @default false
     */
    enable_resolves?: boolean;
    /**
     * The Python interpreters your codebase is compatible with
     * https://www.pantsbuild.org/v2.15/docs/reference-python#interpreter_constraints
     *
     * @default ["CPython>=3.7,<4"]
     */
    interpreter_constraints?: unknown[];
    /**
     * All known Python major/minor interpreter versions that may be used by either your code or tools used by your code
     * https://www.pantsbuild.org/v2.15/docs/reference-python#interpreter_versions_universe
     *
     * @default ["2.7","3.5","3.6","3.7","3.8","3.9","3.10","3.11"]
     */
    interpreter_versions_universe?: unknown[];
    /**
     * The behavior when a lockfile has requirements or interpreter constraints that are not compatible with what the current build is using
     * https://www.pantsbuild.org/v2.15/docs/reference-python#invalid_lockfile_behavior
     *
     * @default "error"
     */
    invalid_lockfile_behavior?: 'error' | 'ignore' | 'warn';
    /**
     * If set, and if running on MacOS Big Sur, use macosx_10_16 as the platform when building wheels
     * https://www.pantsbuild.org/v2.15/docs/reference-python#macos_big_sur_compatibility
     *
     * @default false
     */
    macos_big_sur_compatibility?: boolean;
    /**
     * Whether to allow resolution of manylinux wheels when resolving requirements for foreign linux platforms
     * https://www.pantsbuild.org/v2.15/docs/reference-python#resolver_manylinux
     *
     * @default "manylinux2014"
     */
    resolver_manylinux?: string;
    /**
     * A mapping of logical names to lockfile paths used in your project
     * https://www.pantsbuild.org/v2.15/docs/reference-python#resolves
     *
     * @default {"python-default":"3rdparty/python/default.lock"}
     */
    resolves?: {
      [k: string]: unknown | undefined;
    };
    /**
     * If False, Pants will not attempt to generate lockfiles for `[python].resolves` when running the `generate-lockfiles` goal
     * https://www.pantsbuild.org/v2.15/docs/reference-python#resolves_generate_lockfiles
     *
     * @default true
     */
    resolves_generate_lockfiles?: boolean;
    /**
     * When generating a resolve's lockfile, use a constraints file to pin the version of certain requirements
     * https://www.pantsbuild.org/v2.15/docs/reference-python#resolves_to_constraints_file
     *
     * @default {}
     */
    resolves_to_constraints_file?: {
      [k: string]: unknown | undefined;
    };
    /**
     * Override the interpreter constraints to use when generating a resolve's lockfile with the `generate-lockfiles` goal
     * https://www.pantsbuild.org/v2.15/docs/reference-python#resolves_to_interpreter_constraints
     *
     * @default {}
     */
    resolves_to_interpreter_constraints?: {
      [k: string]: unknown | undefined;
    };
    /**
     * When generating a resolve's lockfile, do not use binary packages (i.e. wheels) for these 3rdparty project names
     * https://www.pantsbuild.org/v2.15/docs/reference-python#resolves_to_no_binary
     *
     * @default {}
     */
    resolves_to_no_binary?: {
      [k: string]: unknown | undefined;
    };
    /**
     * When generating a resolve's lockfile, do not use source packages (i.e. sdists) for these 3rdparty project names, e.g `['django', 'requests']`
     * https://www.pantsbuild.org/v2.15/docs/reference-python#resolves_to_only_binary
     *
     * @default {}
     */
    resolves_to_only_binary?: {
      [k: string]: unknown | undefined;
    };
    /**
     * If enabled, when running binaries, tests, and repls, Pants will use the entire lockfile file instead of just the relevant subset
     * https://www.pantsbuild.org/v2.15/docs/reference-python#run_against_entire_lockfile
     *
     * @default false
     */
    run_against_entire_lockfile?: boolean;
    /**
     * If true, don't add `python_sources` targets for `__init__.py` files that are both empty and where there are no other Python files in the directory
     * https://www.pantsbuild.org/v2.15/docs/reference-python#tailor_ignore_empty_init_files
     *
     * @default true
     */
    tailor_ignore_empty_init_files?: boolean;
    /**
     * If true, add `pex_binary` targets for Python files named `__main__.py` or with a `__main__` clause with the `tailor` goal
     * https://www.pantsbuild.org/v2.15/docs/reference-python#tailor_pex_binary_targets
     *
     * @default false
     */
    tailor_pex_binary_targets?: boolean;
    /**
     * If true, add `python_requirements`, `poetry_requirements`, and `pipenv_requirements` target generators with the `tailor` goal
     * https://www.pantsbuild.org/v2.15/docs/reference-python#tailor_requirements_targets
     *
     * @default true
     */
    tailor_requirements_targets?: boolean;
    /**
     * If true, add `python_sources`, `python_tests`, and `python_test_utils` targets with the `tailor` goal
     * https://www.pantsbuild.org/v2.15/docs/reference-python#tailor_source_targets
     *
     * @default true
     */
    tailor_source_targets?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Options used to locate Python interpreters used by all Pants backends.
   *
   * This subsystem controls where and how Pants will locate Python, but beyond that it does not control which Python interpreter versions are actually used for your code: see the `python` subsystem for that.
   */
  'python-bootstrap'?: {
    /**
     * The names of Python binaries to search for
     * https://www.pantsbuild.org/v2.15/docs/reference-python-bootstrap#names
     *
     * @default ["python","python3"]
     */
    names?: unknown[];
    /**
     * A list of paths to search for Python interpreters
     * https://www.pantsbuild.org/v2.15/docs/reference-python-bootstrap#search_path
     *
     * @default ["<PYENV>","<PATH>"]
     */
    search_path?: unknown[];
    [k: string]: unknown | undefined;
  };
  /**
   * Options controlling which dependencies will be inferred for Python targets.
   */
  'python-infer'?: {
    /**
     * Infer a target's asset dependencies based on strings that look like Posix filepaths, such as those given to `open` or `pkgutil.get_data`
     * https://www.pantsbuild.org/v2.15/docs/reference-python-infer#assets
     *
     * @default false
     */
    assets?: boolean;
    /**
     * If --assets is True, treat valid-looking strings with at least this many forward slash characters as potential assets
     * https://www.pantsbuild.org/v2.15/docs/reference-python-infer#assets_min_slashes
     *
     * @default 1
     */
    assets_min_slashes?: number;
    /**
     * Infer a test target's dependencies on any conftest.py files in the current directory and ancestor directories
     * https://www.pantsbuild.org/v2.15/docs/reference-python-infer#conftests
     *
     * @default true
     */
    conftests?: boolean;
    /**
     * Infer dependencies on targets' entry points, e.g. `pex_binary`'s `entry_point` field, `python_awslambda`'s `handler` field and `python_distribution`'s `entry_points` field
     * https://www.pantsbuild.org/v2.15/docs/reference-python-infer#entry_points
     *
     * @default true
     */
    entry_points?: boolean;
    /**
     * Infer a target's imported dependencies by parsing import statements from sources
     * https://www.pantsbuild.org/v2.15/docs/reference-python-infer#imports
     *
     * @default true
     */
    imports?: boolean;
    /**
     * Infer a target's dependencies on any `__init__.py` files in the packages it is located in (recursively upward in the directory structure)
     * https://www.pantsbuild.org/v2.15/docs/reference-python-infer#init_files
     *
     * @default "content_only"
     */
    init_files?: 'always' | 'content_only' | 'never';
    /**
     * Infer a target's dependencies based on strings that look like dynamic dependencies, such as Django settings files expressing dependencies as strings
     * https://www.pantsbuild.org/v2.15/docs/reference-python-infer#string_imports
     *
     * @default false
     */
    string_imports?: boolean;
    /**
     * If --string-imports is True, treat valid-looking strings with at least this many dots in them as potential dynamic dependencies
     * https://www.pantsbuild.org/v2.15/docs/reference-python-infer#string_imports_min_dots
     *
     * @default 2
     */
    string_imports_min_dots?: number;
    /**
     * How to handle imports that don't have an inferable owner
     * https://www.pantsbuild.org/v2.15/docs/reference-python-infer#unowned_dependency_behavior
     *
     * @default "warning"
     */
    unowned_dependency_behavior?: 'error' | 'warning' | 'ignore';
    [k: string]: unknown | undefined;
  };
  /**
   * Options for building native code using Python, e.g. when resolving distributions.
   */
  'python-native-code'?: {
    /**
     * Override the `CPPFLAGS` environment variable for any forked subprocesses
     * https://www.pantsbuild.org/v2.15/docs/reference-python-native-code#cpp_flags
     *
     * @default ["<CPPFLAGS>"]
     */
    cpp_flags?: unknown[];
    /**
     * Override the `LDFLAGS` environment variable for any forked subprocesses
     * https://www.pantsbuild.org/v2.15/docs/reference-python-native-code#ld_flags
     *
     * @default ["<LDFLAGS>"]
     */
    ld_flags?: unknown[];
    [k: string]: unknown | undefined;
  };
  /**
   * External Python code repositories, such as PyPI.
   *
   * These options may be used to point to custom package indexes when resolving requirements.
   */
  'python-repos'?: {
    /**
     * URLs and/or file paths corresponding to pip's `--find-links` option
     * https://www.pantsbuild.org/v2.15/docs/reference-python-repos#find_links
     *
     * @default []
     */
    find_links?: unknown[];
    /**
     * URLs of [PEP-503 compatible](https://peps.python.org/pep-0503/) code repository indexes to look for requirements
     * https://www.pantsbuild.org/v2.15/docs/reference-python-repos#indexes
     *
     * @default ["https://pypi.org/simple/"]
     */
    indexes?: unknown[];
    /**
     * Mappings to facilitate using local Python requirements when the absolute file paths are different on different users' machines
     * https://www.pantsbuild.org/v2.15/docs/reference-python-repos#path_mappings
     *
     * @default []
     */
    path_mappings?: unknown[];
    [k: string]: unknown | undefined;
  };
  /**
   * Lint your code using regex patterns, e.g. to check for copyright headers.
   *
   * To activate this with the `lint` goal, you must set `[regex-lint].config`.
   *
   * Unlike other linters, this can run on files not owned by targets, such as BUILD files.
   */
  'regex-lint'?: {
    /**
     * Config schema is as follows:
     * https://www.pantsbuild.org/v2.15/docs/reference-regex-lint#config
     *
     * @default {}
     */
    config?: {
      [k: string]: unknown | undefined;
    };
    /**
     * How much detail to include in the result
     * https://www.pantsbuild.org/v2.15/docs/reference-regex-lint#detail_level
     *
     * @default "nonmatching"
     */
    detail_level?: 'none' | 'summary' | 'nonmatching' | 'names' | 'all';
    /**
     * If true, don't use regex-lint when running `./pants lint`
     * https://www.pantsbuild.org/v2.15/docs/reference-regex-lint#skip
     *
     * @default false
     */
    skip?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Open a REPL with the specified code loadable.
   */
  repl?: {
    /**
     * True if the REPL should be restarted if its inputs have changed
     * https://www.pantsbuild.org/v2.15/docs/reference-repl#restartable
     *
     * @default false
     */
    restartable?: boolean;
    /**
     * Override the automatically-detected REPL program for the target(s) specified
     * https://www.pantsbuild.org/v2.15/docs/reference-repl#shell
     *
     * @default null
     */
    shell?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * List the repo's registered source roots.
   */
  roots?: {
    /**
     * Output the goal's stdout to this file
     * https://www.pantsbuild.org/v2.15/docs/reference-roots#output_file
     *
     * @default null
     */
    output_file?: string;
    /**
     * String to use to separate lines in line-oriented output
     * https://www.pantsbuild.org/v2.15/docs/reference-roots#sep
     *
     * @default "\\n"
     */
    sep?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Runs a binary target.
   *
   * This goal propagates the return code of the underlying executable.
   *
   * If your application can safely be restarted while it is running, you can pass `restartable=True` on your binary target (for supported types), and the `run` goal will automatically restart them as all relevant files change. This can be particularly useful for server applications.
   */
  run?: {
    /**
     * Arguments to pass directly to the executed target, e.g. `--run-args='val1 val2 --debug'`
     * https://www.pantsbuild.org/v2.15/docs/reference-run#args
     *
     * @default []
     */
    args?: unknown[];
    /**
     * Run the interactive process using a Debug Adapter (https://microsoft.github.io/debug-adapter-protocol/) for the language if supported
     * https://www.pantsbuild.org/v2.15/docs/reference-run#debug_adapter
     *
     * @default false
     */
    debug_adapter?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Scala programming language
   */
  scala?: {
    /**
     * If true, add `scala_sources`, `scala_junit_tests`, and `scalatest_tests` targets with the `tailor` goal
     * https://www.pantsbuild.org/v2.15/docs/reference-scala#tailor_source_targets
     *
     * @default true
     */
    tailor_source_targets?: boolean;
    /**
     * A dictionary mapping the name of a resolve to the Scala version to use for all Scala targets consuming that resolve
     * https://www.pantsbuild.org/v2.15/docs/reference-scala#version_for_resolve
     *
     * @default {}
     */
    version_for_resolve?: {
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Dump source analysis for scala_source targets.
   */
  'scala-dump-source-analysis'?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Options controlling which dependencies will be inferred for Scala targets.
   */
  'scala-infer'?: {
    /**
     * Infer a target's dependencies by parsing consumed types from sources
     * https://www.pantsbuild.org/v2.15/docs/reference-scala-infer#consumed_types
     *
     * @default true
     */
    consumed_types?: boolean;
    /**
     * If true, add a dependency on all scala_source targets generated by the same scala_sources target generator
     * https://www.pantsbuild.org/v2.15/docs/reference-scala-infer#force_add_siblings_as_dependencies
     *
     * @default false
     */
    force_add_siblings_as_dependencies?: boolean;
    /**
     * Infer a target's dependencies by parsing import statements from sources
     * https://www.pantsbuild.org/v2.15/docs/reference-scala-infer#imports
     *
     * @default true
     */
    imports?: boolean;
    /**
     * Add dependency on the package object to every target
     * https://www.pantsbuild.org/v2.15/docs/reference-scala-infer#package_objects
     *
     * @default true
     */
    package_objects?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * The Scala compiler.
   */
  scalac?: {
    /**
     * Arguments to pass directly to scalac, e.g. `--scalac-args='-encoding UTF-8'`
     * https://www.pantsbuild.org/v2.15/docs/reference-scalac#args
     *
     * @default []
     */
    args?: unknown[];
    /**
     * A dictionary, whose keys are the names of each JVM resolve that requires default `scalac` plugins, and the value is a comma-separated string consisting of scalac plugin names
     * https://www.pantsbuild.org/v2.15/docs/reference-scalac#plugins_for_resolve
     *
     * @default {}
     */
    plugins_for_resolve?: {
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * scalafmt (https://scalameta.org/scalafmt/)
   */
  scalafmt?: {
    /**
     * Artifact requirements for this tool using specified as either the address of a `jvm_artifact` target or, alternatively, as a colon-separated Maven coordinates (e.g., group:name:version)
     * https://www.pantsbuild.org/v2.15/docs/reference-scalafmt#artifacts
     *
     * @default ["org.scalameta:scalafmt-cli_2.13:{version}"]
     */
    artifacts?: unknown[];
    /**
     * List of JVM options to pass to `scalafmt` JVM processes
     * https://www.pantsbuild.org/v2.15/docs/reference-scalafmt#jvm_options
     *
     * @default []
     */
    jvm_options?: unknown[];
    /**
     * Path to a lockfile used for installing the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-scalafmt#lockfile
     *
     * @default "<default>"
     */
    lockfile?: string;
    /**
     * If true, don't use scalafmt when running `./pants fmt` and `./pants lint`
     * https://www.pantsbuild.org/v2.15/docs/reference-scalafmt#skip
     *
     * @default false
     */
    skip?: boolean;
    /**
     * Version string for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-scalafmt#version
     *
     * @default "3.2.1"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * The Scalatest test framework (https://www.scalatest.org/)
   */
  scalatest?: {
    /**
     * Arguments to pass directly to Scalatest, e.g. `--scalatest-args='-t $testname'`
     * https://www.pantsbuild.org/v2.15/docs/reference-scalatest#args
     *
     * @default []
     */
    args?: unknown[];
    /**
     * Artifact requirements for this tool using specified as either the address of a `jvm_artifact` target or, alternatively, as a colon-separated Maven coordinates (e.g., group:name:version)
     * https://www.pantsbuild.org/v2.15/docs/reference-scalatest#artifacts
     *
     * @default ["org.scalatest:scalatest_2.13:{version}"]
     */
    artifacts?: unknown[];
    /**
     * List of JVM options to pass to `scalatest` JVM processes
     * https://www.pantsbuild.org/v2.15/docs/reference-scalatest#jvm_options
     *
     * @default []
     */
    jvm_options?: unknown[];
    /**
     * Path to a lockfile used for installing the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-scalatest#lockfile
     *
     * @default "<default>"
     */
    lockfile?: string;
    /**
     * If true, don't use Scalatest when running `./pants test`
     * https://www.pantsbuild.org/v2.15/docs/reference-scalatest#skip
     *
     * @default false
     */
    skip?: boolean;
    /**
     * Version string for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-scalatest#version
     *
     * @default "3.2.10"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * The Succinct Code Counter, aka `scc` (https://github.com/boyter/scc).
   */
  scc?: {
    /**
     * Arguments to pass directly to SCC, e.g. `--scc-args='--no-cocomo'`
     * https://www.pantsbuild.org/v2.15/docs/reference-scc#args
     *
     * @default []
     */
    args?: unknown[];
    /**
     * Known versions to verify downloads against
     * https://www.pantsbuild.org/v2.15/docs/reference-scc#known_versions
     */
    known_versions?: unknown[];
    /**
     * A dictionary mapping platforms to strings to be used when generating the URL to download the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-scc#url_platform_mapping
     */
    url_platform_mapping?: {
      [k: string]: unknown | undefined;
    };
    /**
     * URL to download the tool, either as a single binary file or a compressed file (e.g. zip file)
     * https://www.pantsbuild.org/v2.15/docs/reference-scc#url_template
     *
     * @default "https://github.com/boyter/scc/releases/download/v{version}/scc-{version}-{platform}.zip"
     */
    url_template?: string;
    /**
     * What action to take in case the requested version of SCC is not supported
     * https://www.pantsbuild.org/v2.15/docs/reference-scc#use_unsupported_version
     *
     * @default "error"
     */
    use_unsupported_version?: 'error' | 'warning';
    /**
     * Use this version of SCC
     * https://www.pantsbuild.org/v2.15/docs/reference-scc#version
     *
     * @default "3.0.0"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Options to control how setup.py is generated from a `python_distribution` target.
   */
  'setup-py-generation'?: {
    /**
     * What version to set in `install_requires` when a `python_distribution` depends on other `python_distribution`s
     * https://www.pantsbuild.org/v2.15/docs/reference-setup-py-generation#first_party_dependency_version_scheme
     *
     * @default "exact"
     */
    first_party_dependency_version_scheme?: 'exact' | 'compatible' | 'any';
    /**
     * The default value for the `generate_setup` field on `python_distribution` targets
     * https://www.pantsbuild.org/v2.15/docs/reference-setup-py-generation#generate_setup_default
     *
     * @default true
     */
    generate_setup_default?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Python setuptools, used to package `python_distribution` targets.
   */
  setuptools?: {
    /**
     * Any additional requirement strings to use with the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-setuptools#extra_requirements
     *
     * @default ["wheel>=0.35.1,<0.38"]
     */
    extra_requirements?: unknown[];
    /**
     * Path to a lockfile used for installing the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-setuptools#lockfile
     *
     * @default "<default>"
     */
    lockfile?: string;
    /**
     * Requirement string for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-setuptools#version
     *
     * @default "setuptools>=63.1.0,<64.0"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * A tool for generating versions from VCS metadata (https://github.com/pypa/setuptools_scm).
   */
  'setuptools-scm'?: {
    /**
     * The console script for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-setuptools-scm#console_script
     *
     * @default null
     */
    console_script?: string;
    /**
     * The entry point for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-setuptools-scm#entry_point
     *
     * @default "setuptools_scm"
     */
    entry_point?: string;
    /**
     * Any additional requirement strings to use with the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-setuptools-scm#extra_requirements
     *
     * @default []
     */
    extra_requirements?: unknown[];
    /**
     * Python interpreter constraints for this tool
     * https://www.pantsbuild.org/v2.15/docs/reference-setuptools-scm#interpreter_constraints
     *
     * @default ["CPython>=3.7,<4"]
     */
    interpreter_constraints?: unknown[];
    /**
     * Path to a lockfile used for installing the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-setuptools-scm#lockfile
     *
     * @default "<default>"
     */
    lockfile?: string;
    /**
     * Requirement string for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-setuptools-scm#version
     *
     * @default "setuptools-scm==6.4.2"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Options for Pants's Shell support.
   */
  'shell-setup'?: {
    /**
     * Infer Shell dependencies on other Shell files by analyzing `source` statements
     * https://www.pantsbuild.org/v2.15/docs/reference-shell-setup#dependency_inference
     *
     * @default true
     */
    dependency_inference?: boolean;
    /**
     * The PATH value that will be used to find shells and to run certain processes like the shunit2 test runner
     * https://www.pantsbuild.org/v2.15/docs/reference-shell-setup#executable_search_path
     *
     * @default ["<PATH>"]
     */
    executable_search_path?: unknown[];
    /**
     * If true, add `shell_sources` and `shunit2_tests` targets with the `tailor` goal
     * https://www.pantsbuild.org/v2.15/docs/reference-shell-setup#tailor
     *
     * @default true
     */
    tailor?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * A linter for shell scripts.
   */
  shellcheck?: {
    /**
     * Arguments to pass directly to Shellcheck, e.g. `--shellcheck-args='-e SC20529'`
     * https://www.pantsbuild.org/v2.15/docs/reference-shellcheck#args
     *
     * @default []
     */
    args?: unknown[];
    /**
     * If true, Pants will include all relevant `.shellcheckrc` and `shellcheckrc` files during runs
     * https://www.pantsbuild.org/v2.15/docs/reference-shellcheck#config_discovery
     *
     * @default true
     */
    config_discovery?: boolean;
    /**
     * Known versions to verify downloads against
     * https://www.pantsbuild.org/v2.15/docs/reference-shellcheck#known_versions
     */
    known_versions?: unknown[];
    /**
     * If true, don't use Shellcheck when running `./pants lint`
     * https://www.pantsbuild.org/v2.15/docs/reference-shellcheck#skip
     *
     * @default false
     */
    skip?: boolean;
    /**
     * A dictionary mapping platforms to strings to be used when generating the URL to download the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-shellcheck#url_platform_mapping
     */
    url_platform_mapping?: {
      [k: string]: unknown | undefined;
    };
    /**
     * URL to download the tool, either as a single binary file or a compressed file (e.g. zip file)
     * https://www.pantsbuild.org/v2.15/docs/reference-shellcheck#url_template
     */
    url_template?: string;
    /**
     * What action to take in case the requested version of Shellcheck is not supported
     * https://www.pantsbuild.org/v2.15/docs/reference-shellcheck#use_unsupported_version
     *
     * @default "error"
     */
    use_unsupported_version?: 'error' | 'warning';
    /**
     * Use this version of Shellcheck
     * https://www.pantsbuild.org/v2.15/docs/reference-shellcheck#version
     *
     * @default "v0.8.0"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * An autoformatter for shell scripts (https://github.com/mvdan/sh).
   */
  shfmt?: {
    /**
     * Arguments to pass directly to shfmt, e.g. `--shfmt-args='-i 2'`
     * https://www.pantsbuild.org/v2.15/docs/reference-shfmt#args
     *
     * @default []
     */
    args?: unknown[];
    /**
     * If true, Pants will include all relevant `.editorconfig` files during runs
     * https://www.pantsbuild.org/v2.15/docs/reference-shfmt#config_discovery
     *
     * @default true
     */
    config_discovery?: boolean;
    /**
     * Known versions to verify downloads against
     * https://www.pantsbuild.org/v2.15/docs/reference-shfmt#known_versions
     */
    known_versions?: unknown[];
    /**
     * If true, don't use shfmt when running `./pants fmt` and `./pants lint`
     * https://www.pantsbuild.org/v2.15/docs/reference-shfmt#skip
     *
     * @default false
     */
    skip?: boolean;
    /**
     * A dictionary mapping platforms to strings to be used when generating the URL to download the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-shfmt#url_platform_mapping
     */
    url_platform_mapping?: {
      [k: string]: unknown | undefined;
    };
    /**
     * URL to download the tool, either as a single binary file or a compressed file (e.g. zip file)
     * https://www.pantsbuild.org/v2.15/docs/reference-shfmt#url_template
     *
     * @default "https://github.com/mvdan/sh/releases/download/{version}/shfmt_{version}_{platform}"
     */
    url_template?: string;
    /**
     * What action to take in case the requested version of shfmt is not supported
     * https://www.pantsbuild.org/v2.15/docs/reference-shfmt#use_unsupported_version
     *
     * @default "error"
     */
    use_unsupported_version?: 'error' | 'warning';
    /**
     * Use this version of shfmt
     * https://www.pantsbuild.org/v2.15/docs/reference-shfmt#version
     *
     * @default "v3.2.4"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * shUnit2 is a xUnit framework for Bourne based shell scripts (https://github.com/kward/shunit2)
   */
  shunit2?: {
    /**
     * Known versions to verify downloads against
     * https://www.pantsbuild.org/v2.15/docs/reference-shunit2#known_versions
     */
    known_versions?: unknown[];
    /**
     * If true, don't use shunit2 when running `./pants test`
     * https://www.pantsbuild.org/v2.15/docs/reference-shunit2#skip
     *
     * @default false
     */
    skip?: boolean;
    /**
     * A dictionary mapping platforms to strings to be used when generating the URL to download the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-shunit2#url_platform_mapping
     *
     * @default {}
     */
    url_platform_mapping?: {
      [k: string]: unknown | undefined;
    };
    /**
     * URL to download the tool, either as a single binary file or a compressed file (e.g. zip file)
     * https://www.pantsbuild.org/v2.15/docs/reference-shunit2#url_template
     *
     * @default "https://raw.githubusercontent.com/kward/shunit2/{version}/shunit2"
     */
    url_template?: string;
    /**
     * What action to take in case the requested version of shunit2 is not supported
     * https://www.pantsbuild.org/v2.15/docs/reference-shunit2#use_unsupported_version
     *
     * @default "error"
     */
    use_unsupported_version?: 'error' | 'warning';
    /**
     * Use this version of shunit2
     * https://www.pantsbuild.org/v2.15/docs/reference-shunit2#version
     *
     * @default "b9102bb763cc603b3115ed30a5648bf950548097"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration for roots of source trees.
   */
  source?: {
    /**
     * The presence of a file of this name in a directory indicates that the directory is a source root
     * https://www.pantsbuild.org/v2.15/docs/reference-source#marker_filenames
     *
     * @default []
     */
    marker_filenames?: unknown[];
    /**
     * A list of source root suffixes
     * https://www.pantsbuild.org/v2.15/docs/reference-source#root_patterns
     *
     * @default ["/","src","src/python","src/py","src/thrift","src/protobuf","src/protos","src/scala","src/java"]
     */
    root_patterns?: unknown[];
    [k: string]: unknown | undefined;
  };
  /**
   * An aggregator for Pants stats, such as cache metrics.
   */
  stats?: {
    /**
     * At the end of the Pants run, log all counter metrics and summaries of observation histograms, e.g. the number of cache hits and the time saved by caching
     * https://www.pantsbuild.org/v2.15/docs/reference-stats#log
     *
     * @default false
     */
    log?: boolean;
    /**
     * At the end of the Pants run, report a summary of memory usage
     * https://www.pantsbuild.org/v2.15/docs/reference-stats#memory_summary
     *
     * @default false
     */
    memory_summary?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Environment settings for forked subprocesses.
   */
  'subprocess-environment'?: {
    /**
     * Environment variables to set for process invocations
     * https://www.pantsbuild.org/v2.15/docs/reference-subprocess-environment#env_vars
     *
     * @default ["LANG","LC_CTYPE","LC_ALL","SSL_CERT_FILE","SSL_CERT_DIR"]
     */
    env_vars?: unknown[];
    [k: string]: unknown | undefined;
  };
  /**
   * Auto-generate BUILD file targets for new source files.
   *
   * Each specific `tailor` implementation may be disabled through language-specific options, e.g. `[python].tailor_pex_binary_targets` and `[shell-setup].tailor`.
   */
  tailor?: {
    /**
     * A mapping from standard target type to custom type to use instead
     * https://www.pantsbuild.org/v2.15/docs/reference-tailor#alias_mapping
     *
     * @default {}
     */
    alias_mapping?: {
      [k: string]: unknown | undefined;
    };
    /**
     * A header, e.g., a copyright notice, to add to the content of created BUILD files
     * https://www.pantsbuild.org/v2.15/docs/reference-tailor#build_file_header
     *
     * @default null
     */
    build_file_header?: string;
    /**
     * The indent to use when auto-editing BUILD files
     * https://www.pantsbuild.org/v2.15/docs/reference-tailor#build_file_indent
     *
     * @default "    "
     */
    build_file_indent?: string;
    /**
     * The name to use for generated BUILD files
     * https://www.pantsbuild.org/v2.15/docs/reference-tailor#build_file_name
     *
     * @default "BUILD"
     */
    build_file_name?: string;
    /**
     * Do not write changes to disk, only write back what would change
     * https://www.pantsbuild.org/v2.15/docs/reference-tailor#check
     *
     * @default false
     */
    check?: boolean;
    /**
     * Do not add these target definitions
     * https://www.pantsbuild.org/v2.15/docs/reference-tailor#ignore_adding_targets
     *
     * @default []
     */
    ignore_adding_targets?: unknown[];
    /**
     * Do not edit or create BUILD files at these paths
     * https://www.pantsbuild.org/v2.15/docs/reference-tailor#ignore_paths
     *
     * @default []
     */
    ignore_paths?: unknown[];
    [k: string]: unknown | undefined;
  };
  /**
   * Run tests.
   */
  test?: {
    /**
     * The target maximum number of files to be included in each run of batch-enabled test runners
     * https://www.pantsbuild.org/v2.15/docs/reference-test#batch_size
     *
     * @default 128
     */
    batch_size?: number;
    /**
     * Run tests sequentially in an interactive process
     * https://www.pantsbuild.org/v2.15/docs/reference-test#debug
     *
     * @default false
     */
    debug?: boolean;
    /**
     * Run tests sequentially in an interactive process, using a Debug Adapter (https://microsoft.github.io/debug-adapter-protocol/) for the language if supported
     * https://www.pantsbuild.org/v2.15/docs/reference-test#debug_adapter
     *
     * @default false
     */
    debug_adapter?: boolean;
    /**
     * Additional environment variables to include in test processes
     * https://www.pantsbuild.org/v2.15/docs/reference-test#extra_env_vars
     *
     * @default []
     */
    extra_env_vars?: unknown[];
    /**
     * Force the tests to run, even if they could be satisfied from cache
     * https://www.pantsbuild.org/v2.15/docs/reference-test#force
     *
     * @default false
     */
    force?: boolean;
    /**
     * If a coverage report file is generated, open it on the local system if the system supports this
     * https://www.pantsbuild.org/v2.15/docs/reference-test#open_coverage
     *
     * @default false
     */
    open_coverage?: boolean;
    /**
     * Show stdout/stderr for these tests
     * https://www.pantsbuild.org/v2.15/docs/reference-test#output
     *
     * @default "failed"
     */
    output?: 'all' | 'failed' | 'none';
    /**
     * Write test reports to --report-dir
     * https://www.pantsbuild.org/v2.15/docs/reference-test#report
     *
     * @default false
     */
    report?: boolean;
    /**
     * Path to write test reports to
     * https://www.pantsbuild.org/v2.15/docs/reference-test#report_dir
     *
     * @default "{distdir}/test/reports"
     */
    report_dir?: string;
    /**
     * A shard specification of the form "k/N", where N is a positive integer and k is a non-negative integer less than N
     * https://www.pantsbuild.org/v2.15/docs/reference-test#shard
     *
     * @default ""
     */
    shard?: string;
    /**
     * The default timeout (in seconds) for a test target if the `timeout` field is not set on the target
     * https://www.pantsbuild.org/v2.15/docs/reference-test#timeout_default
     *
     * @default null
     */
    timeout_default?: number;
    /**
     * The maximum timeout (in seconds) that may be used on a test target
     * https://www.pantsbuild.org/v2.15/docs/reference-test#timeout_maximum
     *
     * @default null
     */
    timeout_maximum?: number;
    /**
     * Enable test target timeouts
     * https://www.pantsbuild.org/v2.15/docs/reference-test#timeouts
     *
     * @default true
     */
    timeouts?: boolean;
    /**
     * Generate a coverage report if the test runner supports it
     * https://www.pantsbuild.org/v2.15/docs/reference-test#use_coverage
     *
     * @default false
     */
    use_coverage?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Setup specific to the Toolchain codebase.
   */
  'toolchain-setup'?: {
    /**
     * Toolchain base url
     * https://www.pantsbuild.org/v2.15/docs/reference-toolchain-setup#base_url
     *
     * @default "https://app.toolchain.com"
     */
    base_url?: string;
    /**
     * The organization name on your Toolchain account (typically the same as the org name in GitHub)
     * https://www.pantsbuild.org/v2.15/docs/reference-toolchain-setup#org
     *
     * @default null
     */
    org?: string;
    /**
     * The name of this repo (typically its name in GitHub)
     * https://www.pantsbuild.org/v2.15/docs/reference-toolchain-setup#repo
     *
     * @default null
     */
    repo?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * The utility for publishing Python distributions to PyPI and other Python repositories.
   */
  twine?: {
    /**
     * Arguments to pass directly to Twine, e.g. `--twine-args='--skip-existing'`
     * https://www.pantsbuild.org/v2.15/docs/reference-twine#args
     *
     * @default []
     */
    args?: unknown[];
    /**
     * Path to a file containing PEM-format CA certificates used for verifying secure connections when publishing python distributions
     * https://www.pantsbuild.org/v2.15/docs/reference-twine#ca_certs_path
     *
     * @default "<inherit>"
     */
    ca_certs_path?: string;
    /**
     * Path to a .pypirc config file to use. (https://packaging.python.org/specifications/pypirc/)
     * https://www.pantsbuild.org/v2.15/docs/reference-twine#config
     *
     * @default null
     */
    config?: unknown;
    /**
     * If true, Pants will include all relevant config files during runs (`.pypirc`)
     * https://www.pantsbuild.org/v2.15/docs/reference-twine#config_discovery
     *
     * @default true
     */
    config_discovery?: boolean;
    /**
     * The console script for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-twine#console_script
     *
     * @default "twine"
     */
    console_script?: string;
    /**
     * The entry point for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-twine#entry_point
     *
     * @default null
     */
    entry_point?: string;
    /**
     * Any additional requirement strings to use with the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-twine#extra_requirements
     *
     * @default ["colorama>=0.4.3"]
     */
    extra_requirements?: unknown[];
    /**
     * Python interpreter constraints for this tool
     * https://www.pantsbuild.org/v2.15/docs/reference-twine#interpreter_constraints
     *
     * @default ["CPython>=3.7,<4"]
     */
    interpreter_constraints?: unknown[];
    /**
     * Path to a lockfile used for installing the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-twine#lockfile
     *
     * @default "<default>"
     */
    lockfile?: string;
    /**
     * If true, don't use Twine when running `./pants publish`
     * https://www.pantsbuild.org/v2.15/docs/reference-twine#skip
     *
     * @default false
     */
    skip?: boolean;
    /**
     * Requirement string for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-twine#version
     *
     * @default "twine>=3.7.1,<3.8"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Format and fix safe deprecations in BUILD files.
   *
   * This does not handle the full Pants upgrade. You must still manually change `pants_version` in `pants.toml` and you may need to manually address some deprecations. See https://www.pantsbuild.org/v2.15/docs/upgrade-tips for upgrade tips.
   *
   * This goal is run without arguments. It will run over all BUILD files in your project.
   */
  'update-build-files'?: {
    /**
     * Do not write changes to disk, only write back what would change
     * https://www.pantsbuild.org/v2.15/docs/reference-update-build-files#check
     *
     * @default false
     */
    check?: boolean;
    /**
     * Automatically fix deprecations, such as target type renames, that are safe because they do not change semantics
     * https://www.pantsbuild.org/v2.15/docs/reference-update-build-files#fix_safe_deprecations
     *
     * @default true
     */
    fix_safe_deprecations?: boolean;
    /**
     * Format BUILD files using Black or Yapf
     * https://www.pantsbuild.org/v2.15/docs/reference-update-build-files#fmt
     *
     * @default true
     */
    fmt?: boolean;
    /**
     * Which formatter Pants should use to format BUILD files
     * https://www.pantsbuild.org/v2.15/docs/reference-update-build-files#formatter
     *
     * @default "black"
     */
    formatter?: 'yapf' | 'black';
    [k: string]: unknown | undefined;
  };
  /**
   * Display Pants version.
   */
  version?: {
    [k: string]: unknown | undefined;
  };
  /**
   * A formatter for Python files (https://github.com/google/yapf).
   */
  yapf?: {
    /**
     * Arguments to pass directly to yapf, e.g. `--yapf-args='--no-local-style'`
     * https://www.pantsbuild.org/v2.15/docs/reference-yapf#args
     *
     * @default []
     */
    args?: unknown[];
    /**
     * Path to style file understood by yapf (https://github.com/google/yapf#formatting-style/)
     * https://www.pantsbuild.org/v2.15/docs/reference-yapf#config
     *
     * @default null
     */
    config?: unknown;
    /**
     * If true, Pants will include any relevant config files during runs (`.style.yapf`, `pyproject.toml`, and `setup.cfg`)
     * https://www.pantsbuild.org/v2.15/docs/reference-yapf#config_discovery
     *
     * @default true
     */
    config_discovery?: boolean;
    /**
     * The console script for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-yapf#console_script
     *
     * @default "yapf"
     */
    console_script?: string;
    /**
     * The entry point for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-yapf#entry_point
     *
     * @default null
     */
    entry_point?: string;
    /**
     * Any additional requirement strings to use with the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-yapf#extra_requirements
     *
     * @default ["toml"]
     */
    extra_requirements?: unknown[];
    /**
     * Python interpreter constraints for this tool
     * https://www.pantsbuild.org/v2.15/docs/reference-yapf#interpreter_constraints
     *
     * @default ["CPython>=3.7,<4"]
     */
    interpreter_constraints?: unknown[];
    /**
     * Path to a lockfile used for installing the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-yapf#lockfile
     *
     * @default "<default>"
     */
    lockfile?: string;
    /**
     * If true, don't use yapf when running `./pants fmt` and `./pants lint`
     * https://www.pantsbuild.org/v2.15/docs/reference-yapf#skip
     *
     * @default false
     */
    skip?: boolean;
    /**
     * Requirement string for the tool
     * https://www.pantsbuild.org/v2.15/docs/reference-yapf#version
     *
     * @default "yapf==0.32.0"
     */
    version?: string;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
