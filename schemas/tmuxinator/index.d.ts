/* eslint-disable */

export type WindowEntry =
  | string
  /**
   * The name of the window with its commands or options
   */
  | {
      [k: string]: Window | undefined;
    };
export type Window =
  | Command
  | unknown[]
  | {
      /**
       * Root directory of the window. A relative path starts from the root of the project.
       */
      root?: string;
      /**
       * The layout setting gets handed down to tmux directly, so you can choose from one of the five tmux standard layouts or specify your own.
       */
      layout?: string;
      /**
       * Runs in each pane of the window, before the commands of the pane.
       */
      pre?: string | (string | null)[];
      /**
       * Synchronize all panes of the window, before or after the commands of the panes run. `true` is the same as `before`.
       *
       * @default false
       */
      synchronize?: true | false | 'before' | 'after';
      /**
       * Specifies (by title or zero-based index) which pane of the window is selected. If not set, the first pane is used.
       */
      focused_pane?: string | number;
      /**
       * Panes are optional and are children of window entries.
       */
      panes?: Pane[];
      [k: string]: unknown | undefined;
    };
export type Command = string | number | null;
export type Pane =
  | Command
  | Command[]
  /**
   * The title of the pane and its commands
   */
  | {
      [k: string]: Command | Command[] | undefined;
    };

export interface Tmuxinator {
  defaults?: {
    [k: string]: unknown | undefined;
  };
  name?: number | string;
  /**
   * Name of project root (deprecated, use `name`)
   */
  project_name?: string;
  root?: string;
  /**
   * Name of project root (deprecated, use `root`)
   */
  project_root?: string;
  /**
   * Optional tmux socket.
   */
  socket_name?: string;
  /**
   * Optional path of the tmux socket. Takes precedence over `socket_name`.
   */
  socket_path?: string;
  /**
   * Runs on project start, always.
   */
  on_project_start?: string | string[];
  /**
   * Run on project start, the first time.
   */
  on_project_first_start?: string | string[];
  /**
   * Run on project start, after the first time.
   */
  on_project_restart?: string | string[];
  /**
   * Run on project exit (detaching from tmux session).
   */
  on_project_exit?: string | string[];
  /**
   * Run on project stop.
   */
  on_project_stop?: string | string[];
  /**
   * Runs before everything (deprecated).
   */
  pre?: string | string[];
  /**
   * Runs after everything (deprecated).
   */
  post?: string | string[];
  /**
   * Specify version for rbenv (deprecated)
   */
  rbenv?: string | number;
  /**
   * Specify version for rvm (deprecated)
   */
  rvm?: string | number;
  /**
   * Runs in each window and pane before window/pane specific commands. Takes precedence over `pre_window`.
   */
  pre_tab?: string | string[];
  /**
   * Pass arguments to tmux (deprecated)
   */
  cli_args?: string;
  /**
   * Specify tabs (deprecated)
   */
  tabs?: WindowEntry[];
  /**
   * Runs in each window and pane before window/pane specific commands. Useful for setting up interpreter versions.
   */
  pre_window?: string | string[];
  /**
   * Pass command line options to tmux. Useful for specifying a different tmux.conf.
   */
  tmux_options?: string;
  /**
   * Change the command to call tmux.  This can be used by derivatives/wrappers like byobu.
   */
  tmux_command?: string;
  /**
   * Specifies (by name or index) which window will be selected on project startup. If not set, the first window is used.
   */
  startup_window?: string | number;
  /**
   * Specifies (by index) which pane of the specified window will be selected on project startup. If not set, the first pane is used.
   */
  startup_pane?: number;
  /**
   * Controls whether the tmux session should be attached to automatically. Defaults to true.
   *
   * @default true
   */
  attach?: boolean;
  /**
   * Deprecated. Use `attach`
   */
  tmux_detached?: boolean;
  /**
   * Enables the display of pane titles.
   *
   * @default false
   */
  enable_pane_titles?: boolean;
  /**
   * Configures pane title position.
   *
   * @default "top"
   */
  pane_title_position?: string;
  /**
   * Configures pane title format.
   *
   * @default "#{pane_index}: #{pane_title}"
   */
  pane_title_format?: string;
  windows?: WindowEntry[];
}
