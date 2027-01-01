/* eslint-disable */

export type PathPattern =
  | string
  /**
   * Regular expression
   */
  | {
      re: string;
    };
export type TerminationSignals =
  'SIGTERM' | 'SIGINT' | 'SIGQUIT' | 'SIGKILL' | 'SIGHUP' | 'SIGUSR1' | 'SIGUSR2' | (string & {});

export interface JSONSchemaForNodemonConfig {
  $schema?: string;
  /**
   * set to false to disable color output
   *
   * @default true
   */
  colours?: boolean;
  /**
   * change into <dir> before running the script
   */
  cwd?: string;
  /**
   * debounce restart for a number of milliseconds or duration string
   *
   * @default 0
   */
  delay?: number | string;
  /**
   * print full debug configuration
   *
   * @default false
   */
  dump?: boolean;
  /**
   * Environment variables to set for the child process
   */
  env?: {
    [k: string]: string | number | boolean | undefined;
  };
  /**
   * Commands to execute when nodemon lifecycle events trigger (such as start, restart, crash, exit, quit)
   */
  events?: {
    [k: string]: string | undefined;
  };
  /**
   * execute script with "app", ie. -x "python -v".  May use variables.
   */
  exec?: string | string[];
  /**
   * The global config file is useful for setting up default executables
   */
  execMap?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Exit nodemon after crash
   */
  exitcrash?: boolean;
  /**
   * extensions to look for, ie. "js,jade,hbs"
   *
   * @default "*"
   */
  ext?: string;
  /**
   * Ignore directory or file.  One entry per ignored value.  Wildcards are allowed.
   */
  ignore?: PathPattern | PathPattern[];
  /**
   * root paths to ignore
   */
  ignoreRoot?: string[];
  /**
   * use polling to watch for changes (typically needed when watching over a network/Docker)
   *
   * @default false
   */
  legacyWatch?: boolean;
  /**
   * opt-out of update version check
   *
   * @default false
   */
  noUpdateNotifier?: boolean;
  /**
   * Arguments passed to Node.js when nodemon selects it by default or as the configured executable.
   */
  nodeArgs?: unknown[];
  /**
   * combined with legacyWatch, milliseconds to poll for (default 100)
   *
   * @default 100
   */
  pollingInterval?: number;
  /**
   * minimise nodemon messages to start/stop only
   *
   * @default false
   */
  quiet?: boolean;
  /**
   * String to enter on stdin to restart the process, or false to disable
   *
   * @default "rs"
   */
  restartable?: string | false;
  /**
   * execute script on change only, not startup
   *
   * @default false
   */
  runOnChangeOnly?: boolean;
  /**
   * use specified kill signal instead of default (ex. SIGUSR2, SIGTERM)
   */
  signal?: TerminationSignals;
  /**
   * force nodemon to use spawn (over fork) [node only]
   *
   * @default false
   */
  spawn?: boolean;
  /**
   * set to false to have nodemon pass stdin directly to child process
   *
   * @default true
   */
  stdin?: boolean;
  /**
   * set to false to dispatch child output via nodemon events rather than forwarding directly
   *
   * @default true
   */
  stdout?: boolean;
  /**
   * show detail on what is causing restarts
   *
   * @default false
   */
  verbose?: boolean;
  /**
   * Chokidar watcher configuration options
   */
  watchOptions?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Watch directory or file.  One entry per watched value.  Wildcards are allowed.
   */
  watch?: PathPattern | PathPattern[];
  [k: string]: unknown | undefined;
}
