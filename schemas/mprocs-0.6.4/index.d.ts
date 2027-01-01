/* eslint-disable */

/**
 * Process configuration. A string is a shell command shorthand; an array is a cmd argv shorthand; null disables the process; an object is the full form.
 */
export type ProcConfig = null | string | string[] | ProcessConfiguration;
export type ProcessConfiguration = (
  | {
      /**
       * Shell command to run (exactly one of shell or cmd must be provided).
       */
      shell: SelectOperator | string;
      cmd?: never;
    }
  | {
      /**
       * Array of command and args to run (exactly one of shell or cmd must be provided).
       */
      cmd: string[];
      shell?: never;
    }
) & {
  /**
   * Shell command to run (exactly one of shell or cmd must be provided).
   */
  shell?: SelectOperator | string;
  /**
   * Array of command and args to run (exactly one of shell or cmd must be provided).
   */
  cmd?: string[];
  /**
   * Set working directory for the process. Prefix <CONFIG_DIR> will be replaced with the path of the directory where the config is located.
   */
  cwd?: string;
  /**
   * Set env variables. Object keys are variable names. Assign variable to null, to clear variables inherited from parent process.
   */
  env?: {
    [k: string]: string | null | SelectOperator | undefined;
  };
  /**
   * Add entries to the PATH environment variable.
   */
  add_path?: string | string[] | SelectOperator;
  /**
   * Start process when mprocs starts. Default: true.
   */
  autostart?: boolean;
  /**
   * Restart process when it exits. Default: false. Note: If process exits within 1 second of starting, it will not be restarted.
   */
  autorestart?: boolean;
  /**
   * How to stop the process (using the `x` key or when quitting mprocs).
   */
  stop?:
    | 'SIGINT'
    | 'SIGTERM'
    | 'SIGKILL'
    | 'hard-kill'
    | {
        'send-keys': string[];
        cmd?: never;
      }
    | {
        /**
         * Shell command to run to stop the process (e.g. `podman compose down`).
         */
        cmd: string;
        'send-keys'?: never;
      };
  /**
   * Names of processes this process depends on.
   */
  deps?: string[];
  /**
   * Per-process logging config. Merges with the top-level `proc_log` config.
   */
  log?: LogConfig;
};
/**
 * Logging config. `true` enables defaults; `false` disables; a string is shorthand for `{ dir: ... }`; an object is the full form. Paths support the <CONFIG_DIR> prefix.
 */
export type LogConfig =
  | null
  | boolean
  | string
  | {
      /**
       * Enable or disable logging. Default: true.
       */
      enabled?: boolean;
      /**
       * Directory for per-process log files.
       */
      dir?: string | null;
      /**
       * Log file path (relative to `dir` when both are set). Supports {name}, {id}, {pid}, {ts} placeholders. Default: "{name}.log".
       */
      file?: string | null;
      /**
       * Whether to append to or replace an existing log file. Default: "append".
       */
      mode?: 'append' | 'truncate';
      /**
       * Deprecated alias for `mode`. true = append, false = truncate. Cannot be combined with `mode`.
       */
      append?: boolean;
    };
/**
 * An mprocs command/event. Discriminated by the `c` tag (e.g. {c: quit}, {c: send-key, key: "<C-c>"}, {c: batch, cmds: [...]}).
 */
export type AppEvent =
  | (Batch & {
      c: 'batch';
    })
  | (SelectProcessByIndex & {
      c: 'select-proc';
    })
  | (RenameCurrentProcess & {
      c: 'rename-proc';
    })
  | (AddANewProcess & {
      c: 'add-proc';
    })
  | (ScrollDownNLines & {
      c: 'scroll-down-lines';
    })
  | (ScrollUpNLines & {
      c: 'scroll-up-lines';
    })
  | (MoveCopyModeCursor & {
      c: 'copy-mode-move';
    })
  | (SendAKeyToTheFocusedTerminal & {
      c: 'send-key';
    })
  | SimpleCommandNoPayload;

/**
 * Schema for mprocs (https://github.com/pvolok/mprocs) configuration files (YAML/JSON).
 */
export interface MprocsConfigurationSchema {
  /**
   * Processes to run. Only allowed in local config.
   */
  procs?: {
    [k: string]: ProcConfig | undefined;
  };
  /**
   * TCP address for the mprocs server to bind to (e.g. "127.0.0.1:4040").
   */
  server?: string;
  /**
   * Hide the pane at the bottom of the screen showing key bindings.
   */
  hide_keymap_window?: boolean;
  /**
   * Number of lines to scroll per one mouse scroll.
   */
  mouse_scroll_speed?: number;
  /**
   * Scrollback buffer size in lines. Default: 1000.
   */
  scrollback?: number;
  /**
   * Process list window width.
   */
  proc_list_width?: number;
  /**
   * Title shown above the process list.
   */
  proc_list_title?: string;
  /**
   * Default logging config for processes. Per-process `log` values merge with this.
   */
  proc_log?: LogConfig;
  /**
   * Event to fire when all processes have finished.
   */
  on_all_finished?: AppEvent;
  /**
   * Key bindings for process list.
   */
  keymap_procs?: Keymap;
  /**
   * Key bindings for terminal window.
   */
  keymap_term?: Keymap;
  /**
   * Key bindings for copy mode.
   */
  keymap_copy?: Keymap;
}
/**
 * Operator for OS-specific configurations.
 */
export interface SelectOperator {
  /**
   * Parameter the select is targeting.
   */
  $select: 'os';
  /**
   * Default value used when no OS matches.
   */
  $else?: string;
  /**
   * Value specific to OS.
   */
  windows?: string;
  /**
   * Value specific to OS.
   */
  macos?: string;
  /**
   * Value specific to OS.
   */
  linux?: string;
  /**
   * Value specific to OS.
   */
  android?: string;
  /**
   * Value specific to OS.
   */
  freebsd?: string;
  /**
   * Value specific to OS.
   */
  openbsd?: string;
  /**
   * Value specific to OS.
   */
  netbsd?: string;
  /**
   * Value specific to OS.
   */
  dragonfly?: string;
  /**
   * Value specific to OS.
   */
  solaris?: string;
  /**
   * Value specific to OS.
   */
  illumos?: string;
  /**
   * Value specific to OS.
   */
  ios?: string;
}
export interface Batch {
  c: 'batch';
  /**
   * Sub-events to dispatch in order.
   */
  cmds: AppEvent[];
}
export interface SelectProcessByIndex {
  c: 'select-proc';
  /**
   * Process index (0-based).
   */
  index: number;
}
export interface RenameCurrentProcess {
  c: 'rename-proc';
  name: string;
}
export interface AddANewProcess {
  c: 'add-proc';
  /**
   * Shell command to run.
   */
  cmd: string;
  /**
   * Optional process name.
   */
  name?: string;
}
export interface ScrollDownNLines {
  c: 'scroll-down-lines';
  n: number;
}
export interface ScrollUpNLines {
  c: 'scroll-up-lines';
  n: number;
}
export interface MoveCopyModeCursor {
  c: 'copy-mode-move';
  /**
   * Direction (note: PascalCase).
   */
  dir: 'Up' | 'Right' | 'Left' | 'Down';
}
export interface SendAKeyToTheFocusedTerminal {
  c: 'send-key';
  /**
   * Key spec, e.g. "<C-c>", "<Enter>".
   */
  key: string;
}
export interface SimpleCommandNoPayload {
  c:
    | 'quit'
    | 'quit-or-ask'
    | 'force-quit'
    | 'toggle-focus'
    | 'focus-procs'
    | 'focus-term'
    | 'zoom'
    | 'show-commands-menu'
    | 'next-proc'
    | 'prev-proc'
    | 'start-proc'
    | 'term-proc'
    | 'kill-proc'
    | 'restart-proc'
    | 'restart-all'
    | 'force-restart-proc'
    | 'force-restart-all'
    | 'show-add-proc'
    | 'show-rename-proc'
    | 'duplicate-proc'
    | 'show-remove-proc'
    | 'close-current-modal'
    | 'scroll-down'
    | 'scroll-up'
    | 'copy-mode-enter'
    | 'copy-mode-leave'
    | 'copy-mode-end'
    | 'copy-mode-copy'
    | 'toggle-keymap-window';
}
/**
 * Keymap configuration. Allowed keys: `reset` and keybinds shaped like `<...>` (e.g. `<C-a>`, `<Enter>`).
 */
export interface Keymap {
  /**
   * Clear key bindings from previous levels.
   */
  reset?: boolean;
  /**
   * Keybind to target. Use null to unbind.
   *
   * This interface was referenced by `Keymap`'s JSON-Schema definition
   * via the `patternProperty` "^<[^>]+>$".
   */
  [k: `<${string}>`]: null | AppEvent | undefined;
}
