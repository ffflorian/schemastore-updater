/* eslint-disable */

export interface PM2EcosystemConfigFile {
  /**
   * The apps property is an array of object where each object contains the configuration for each process.
   */
  apps?: App[];
  /**
   * The deploy property is an object where each of its properties is an object which defines a deployment environment.
   */
  deploy?: {
    production?: DeploymentEnvironment;
    staging?: DeploymentEnvironment;
    development?: DeploymentEnvironment;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface App {
  /**
   * Path of the script to launch
   */
  script: string;
  /**
   * Process name in the process list. Defaults to script filename without the extension (app for app.js)
   */
  name?: string;
  /**
   * Process namespace, used to manage a group of processes together
   *
   * @default "default"
   */
  namespace?: string;
  /**
   * Current working directory to start the process with. Defaults to CWD of the current environment (from your shell)
   */
  cwd?: string;
  /**
   * Arguments to pass to the script
   */
  args?: string | string[];
  /**
   * Interpreter absolute path. Defaults to node
   */
  interpreter?: string;
  /**
   * Alias to interpreter
   */
  exec_interpreter?: string;
  /**
   * Options to pass to the interpreter
   */
  interpreter_args?: string | string[];
  /**
   * Alias to interpreter_args
   */
  node_args?: string | string[];
  /**
   * File path for stderr (each line is appended to this file)
   *
   * @default "~/.pm2/logs/<app_name>-error.err"
   */
  error_file?: string;
  /**
   * Alias to error_file
   */
  error?: string;
  /**
   * File path for stdout (each line is appended to this file)
   *
   * @default "~/.pm2/logs/<app_name>-out.log"
   */
  out_file?: string;
  /**
   * Alias to out_file
   */
  output?: string;
  /**
   * File path for combined stdout and stderr (each line is appended to this file)
   */
  log_file?: string | boolean;
  /**
   * If set to true, avoid to suffix logs file with the process id
   *
   * @default false
   */
  combine_logs?: boolean;
  /**
   * Alias to combine_logs
   */
  merge_logs?: boolean;
  /**
   * File path where the pid of the started process is written by pm2. Defaults to ~/.pm2/pids/app_name-id.pid
   */
  pid_file?: string;
  /**
   * Disable all logs storage
   */
  disable_logs?: boolean;
  /**
   * Define a specific log output type
   */
  log_type?: 'json';
  /**
   * Format for log timestamps in moment.js format (eg YYYY-MM-DD HH:mm Z)
   */
  log_date_format?: string;
  /**
   * Prefix each log line with the time
   *
   * @default false
   */
  time?: boolean;
  /**
   * Specify environment variables to be injected
   */
  env?: {
    [k: string]: string | number | boolean | undefined;
  };
  /**
   * Specify environment variables to be injected (when passing --env)
   */
  env_?: {
    [k: string]: string | number | boolean | undefined;
  };
  /**
   * Restart the app when memory usage exceeds this many bytes. A string may include a K, M or G suffix, for example "512M".
   */
  max_memory_restart?: number | string;
  /**
   * Time in ms to wait before restarting a crashing app
   */
  restart_delay?: number;
  /**
   * First delay in ms before restarting a crashing app. The delay grows after each failed restart
   *
   * @default 0
   */
  exp_backoff_restart_delay?: number;
  /**
   * Enable or disable the source map support
   *
   * @default true
   */
  source_map_support?: boolean;
  /**
   * Enable or disable the source map support
   */
  disable_source_map_support?: boolean;
  /**
   * Make the process wait for a process.send('ready')
   */
  wait_ready?: boolean;
  /**
   * Number of instances to start in cluster mode. Use "max" to run one instance per available CPU.
   *
   * @default 1
   */
  instances?: number | string;
  /**
   * Time in ms before sending the final SIGKILL signal after SIGINT
   *
   * @default 1600
   */
  kill_timeout?: number;
  /**
   * Time in ms between two checks that a stopped process has exited
   *
   * @default 100
   */
  kill_retry_time?: number;
  /**
   * Time in ms before forcing a reload if app is still not listening/has still not sent ready
   */
  listen_timeout?: number;
  /**
   * A cron pattern to restart your app. Set to 0 to disable it
   */
  cron_restart?: string | number;
  /**
   * Enable or disable the versioning metadatas (vizion library)
   *
   * @default true
   */
  vizion?: boolean;
  /**
   * Enable or disable auto start when the process is added
   *
   * @default true
   */
  autostart?: boolean;
  /**
   * Enable or disable auto restart after process failure
   *
   * @default true
   */
  autorestart?: boolean;
  /**
   * Exit codes after which the app is not restarted
   */
  stop_exit_codes?: number | number[];
  /**
   * Enable or disable watch mode, or specify the path or paths to watch for changes.
   */
  watch?: boolean | string | string[];
  /**
   * Time in ms to wait before restarting the app when a file changes
   *
   * @default 0
   */
  watch_delay?: number;
  /**
   * List of paths to ignore (regex)
   */
  ignore_watch?: string | string[];
  /**
   * Object that will be used as an options with chokidar (refer to chokidar documentation)
   */
  watch_options?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Minimum time the app must run for a successful start, in milliseconds. Strings may end in s, m or h, for example "10s".
   *
   * @default 1000
   */
  min_uptime?: number | string;
  /**
   * Number of times a script is restarted when it exits in less than min_uptime
   *
   * @default 16
   */
  max_restarts?: number;
  /**
   * Set the execution mode
   *
   * @default "fork"
   */
  exec_mode?: 'fork' | 'cluster' | 'fork_mode' | 'cluster_mode';
  /**
   * Start a script even if it is already running (only the script path is considered)
   */
  force?: boolean;
  /**
   * Append the environment name to the app name
   */
  append_env_to_name?: boolean;
  /**
   * List of commands executed after a pull/upgrade operation performed from Keymetrics dashboard
   */
  post_update?: string[];
  /**
   * Shutdown an application with process.send('shutdown') instead of process.kill(pid, SIGINT)
   */
  shutdown_with_message?: boolean;
  /**
   * Enable or disable the transaction tracing
   */
  trace?: boolean;
  /**
   * Enable or disable the transaction tracing
   *
   * @default true
   */
  disable_trace?: boolean;
  /**
   * Specify the name of an environment variable to inject which increments for each cluster
   */
  increment_var?: string;
  /**
   * Rename the NODE_APP_INSTANCE environment variable. Defaults to NODE_APP_INSTANCE
   */
  instance_var?: string;
  /**
   * Filter the environment of the shell passed to the app. `true` keeps only basic variables such as PATH and HOME, a string drops this variable, and an array drops the variables whose name contains one of the strings. Variables from `env` are always passed
   *
   * @default false
   */
  filter_env?: boolean | string | string[];
  /**
   * Enable or disable apm wrapping
   *
   * @default true
   */
  pmx?: boolean | string;
  /**
   * Enable or disable apm wrapping
   *
   * @default true
   */
  automation?: boolean;
  /**
   * Only kill the main process, not detached children
   *
   * @default true
   */
  treekill?: boolean;
  /**
   * Shortcut to inject a PORT environment variable
   */
  port?: number;
  /**
   * Set user id. Defaults to current user uid
   */
  uid?: string | number;
  /**
   * Alias to uid
   */
  user?: string | number;
  /**
   * Set group id. Defaults to current user gid
   */
  gid?: string | number;
  /**
   * Hide the console window that Windows opens when starting an app
   *
   * @default true
   */
  windowsHide?: boolean;
  /**
   * APM (application monitoring) values and configuration
   */
  io?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Specify environment variables to be injected when using --env
   *
   * This interface was referenced by `App`'s JSON-Schema definition
   * via the `patternProperty` "^env_\S+$".
   */
  [k: string]:
    | {
        [k: string]: string | number | boolean | undefined;
      }
    | string
    | string[]
    | boolean
    | 'json'
    | number
    | number[]
    | {
        [k: string]: unknown | undefined;
      }
    | 'fork'
    | 'cluster'
    | 'fork_mode'
    | 'cluster_mode'
    | undefined;
}
export interface DeploymentEnvironment {
  /**
   * SSH key path. Defaults to $HOME/.ssh
   */
  key?: string;
  /**
   * SSH user
   */
  user?: string;
  /**
   * SSH host
   */
  host?: string | string[];
  /**
   * SSH options with no command-line flag, see 'man ssh'
   */
  ssh_options?: string | string[];
  /**
   * GIT remote/branch
   */
  ref?: string;
  /**
   * GIT remote
   */
  repo?: string;
  /**
   * path in the server
   */
  path?: string;
  /**
   * Pre-setup command or path to a script on your local machine
   */
  'pre-setup'?: string;
  /**
   * Post-setup commands or path to a script on the host machine
   */
  'post-setup'?: string;
  /**
   * pre-deploy action
   */
  'pre-deploy-local'?: string;
  /**
   * post-deploy action
   */
  'post-deploy'?: string;
  [k: string]: unknown | undefined;
}
