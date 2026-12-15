/* eslint-disable */

export type PathPattern =
  | string
  | {
      re: string;
    };

export interface JSONSchemaForNodemonConfig {
  $schema?: string;
  /**
   * set to false to disable color output
   */
  colours?: boolean;
  /**
   * change into <dir> before running the script
   */
  cwd?: string;
  /**
   * debounce restart for a number of milliseconds or duration string
   */
  delay?: number | string;
  /**
   * print full debug configuration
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
   */
  ext?: string;
  /**
   * Ignore directory or file.  One entry per ignored value.  Wildcards are allowed.
   */
  ignore?:
    | PathPattern
    | (
        | string
        | {
            re: string;
          }
      )[];
  /**
   * root paths to ignore
   */
  ignoreRoot?: string[];
  /**
   * use polling to watch for changes (typically needed when watching over a network/Docker)
   */
  legacyWatch?: boolean;
  /**
   * opt-out of update version check
   */
  noUpdateNotifier?: boolean;
  /**
   * Arguments passed to Node.js when nodemon selects it by default or as the configured executable.
   */
  nodeArgs?: unknown[];
  /**
   * combined with legacyWatch, milliseconds to poll for (default 100)
   */
  pollingInterval?: number;
  /**
   * minimise nodemon messages to start/stop only
   */
  quiet?: boolean;
  /**
   * String to enter on stdin to restart the process, or false to disable
   */
  restartable?: string | false;
  /**
   * execute script on change only, not startup
   */
  runOnChangeOnly?: boolean;
  /**
   * use specified kill signal instead of default (ex. SIGUSR2, SIGTERM)
   */
  signal?: 'SIGTERM' | 'SIGINT' | 'SIGQUIT' | 'SIGKILL' | 'SIGHUP' | 'SIGUSR1' | 'SIGUSR2' | string;
  /**
   * force nodemon to use spawn (over fork) [node only]
   */
  spawn?: boolean;
  /**
   * set to false to have nodemon pass stdin directly to child process
   */
  stdin?: boolean;
  /**
   * set to false to dispatch child output via nodemon events rather than forwarding directly
   */
  stdout?: boolean;
  /**
   * show detail on what is causing restarts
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
  watch?:
    | PathPattern
    | (
        | string
        | {
            re: string;
          }
      )[];
  [k: string]: unknown | undefined;
}
