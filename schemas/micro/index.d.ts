/* eslint-disable */

export interface AMicroEditorConfigSchema {
  /**
   * Whether to enable the built-in plugin that closes brackets and quotes
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  autoclose?: boolean;
  /**
   * Whether to use the same indentation as a previous line
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  autoindent?: boolean;
  /**
   * A delay in seconds between automatic saves, `0` to turn them off
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default 0
   */
  autosave?: number | boolean;
  /**
   * Whether attempt to use super user privileges
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  autosu?: boolean;
  /**
   * Whether to backup all open buffers
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  backup?: boolean;
  /**
   * A directory to store backups
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default ""
   */
  backupdir?: string;
  /**
   * Whether to show a basename instead of a full path
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  basename?: boolean;
  /**
   * A way to access the system clipboard
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default "external"
   */
  clipboard?: 'external' | 'terminal' | 'internal';
  /**
   * A position to display a column
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default 0
   */
  colorcolumn?: number;
  /**
   * A color scheme, built-in or from the `colorschemes` directory in the configuration directory
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default "default"
   */
  colorscheme?: string;
  /**
   * Whether to enable the built-in plugin that comments lines out
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  comment?: boolean;
  /**
   * Whether to highlight a line with a cursor with a different color
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  cursorline?: boolean;
  /**
   * A number of lines at the start of a file to look at to find its type, `0` for all lines
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default 100
   */
  detectlimit?: number;
  /**
   * Whether to enable the built-in plugin that shows changes since the last Git commit in the diff gutter
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  diff?: boolean;
  /**
   * Whether to display diff inticators before lines
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  diffgutter?: boolean;
  /**
   * Divider chars for vertical and horizontal splits
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default "|-"
   */
  divchars?: string;
  /**
   * Whether to use inversed color scheme colors for splits
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  divreverse?: boolean;
  /**
   * An encoding used to open and save files
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default "utf-8"
   */
  encoding?: string;
  /**
   * Whether to add a missing trailing new line
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  eofnewline?: boolean;
  /**
   * Whether to draw the cursor with terminal colors instead of using the cursor of the terminal
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  fakecursor?: boolean;
  /**
   * Whether to use a fast algorithm to determine whether a file is changed
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  fastdirty?: boolean;
  /**
   * A line ending format
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default "unix"
   */
  fileformat?: 'unix' | 'dos';
  /**
   * A filetype for the current buffer
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default "unknown"
   */
  filetype?: string;
  /**
   * Whether to enable the built-in plugin that changes some defaults depending on the file type
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  ftoptions?: boolean;
  /**
   * A split type for the `help` command
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default "hsplit"
   */
  helpsplit?: 'hsplit' | 'vsplit';
  /**
   * Whether to highlight all instances of a searched text after a successful search
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  hlsearch?: boolean;
  /**
   * Whether to highlight tabs where spaces are expected and spaces where tabs are expected
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  hltaberrors?: boolean;
  /**
   * Whether to highlight trailing whitespaces
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  hltrailingws?: boolean;
  /**
   * Whether to enable an incremental search in `Find` prompt
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  incsearch?: boolean;
  /**
   * Whether to perform case-insensitive searches
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  ignorecase?: boolean;
  /**
   * An indentation character
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default " "
   */
  indentchar?: string;
  /**
   * Whether to enable a line at the bottom where messages are printed
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  infobar?: boolean;
  /**
   * Whether to run `init.lua` from the configuration directory
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  initlua?: boolean;
  /**
   * Whether add a whitespace while using autoindent
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  keepautoindent?: boolean;
  /**
   * Whether to display nano-style key menu at the bottom
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  keymenu?: boolean;
  /**
   * Whether to enable the built-in plugin that runs linters
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  linter?: boolean;
  /**
   * Whether to enable the built-in plugin that highlights the syntax of Literate files
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  literate?: boolean;
  /**
   * Whether to prevent plugins and Lua scripts from binding keys
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  lockbindings?: boolean;
  /**
   * Whether to underline matching braces
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  matchbrace?: boolean;
  /**
   * Whether to also match the brace to the left of the cursor
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  matchbraceleft?: boolean;
  /**
   * A style for matching braces
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default "underline"
   */
  matchbracestyle?: 'underline' | 'highlight';
  /**
   * Whether to create missing directories
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  mkparents?: boolean;
  /**
   * Whether to enable mouse support
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  mouse?: boolean;
  /**
   * A layout for several files opened at startup
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default "tab"
   */
  multiopen?: 'tab' | 'hsplit' | 'vsplit';
  /**
   * A number of lines to keep in view when paging up or down
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default 2
   */
  pageoverlap?: number;
  /**
   * Whether to treat characters sent from the terminal in a single chunk as a paste event
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  paste?: boolean;
  /**
   * Whether to extract a line number and a column to open files with from file names
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  parsecursor?: boolean;
  /**
   * Whether to permanently save backups
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  permbackup?: boolean;
  /**
   * Plugin channels
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * Items: A URL of a JSON file with a list of plugin repositories
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default ["https://raw.githubusercontent.com/micro-editor/plugin-channel/master/channel.json"]
   */
  pluginchannels?: string[];
  /**
   * Plugin repositories
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * Items: A plugin repository
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default []
   */
  pluginrepos?: string[];
  /**
   * Whether to forbid buffer editing
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  readonly?: boolean;
  /**
   * Whether to remove trailing whitespaces
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  rmtrailingws?: boolean;
  /**
   * Whether to display line numbers
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  ruler?: boolean;
  /**
   * Whether to display relative line numbers
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  relativeruler?: boolean;
  /**
   * What to do when an opened file has changed on disk
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default "prompt"
   */
  reload?: 'prompt' | 'auto' | 'disabled';
  /**
   * Whether to save cursor position in files
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  savecursor?: boolean;
  /**
   * Whether to save command history between closing and re-opening editor
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  savehistory?: boolean;
  /**
   * Whether to save undo after closing file
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  saveundo?: boolean;
  /**
   * Whether to display a scroll bar
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  scrollbar?: boolean;
  /**
   * A character to draw the scroll bar with
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default "|"
   */
  scrollbarchar?: string;
  /**
   * A margin at which a view starts scrolling when a cursor approaches an edge of a view
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default 3
   */
  scrollmargin?: number;
  /**
   * Line count to scroll for one scroll event
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default 2
   */
  scrollspeed?: number;
  /**
   * Characters to show in place of invisible characters
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default ""
   */
  showchars?: string;
  /**
   * Whether to add a leading whitespace while pasting multiple lines
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  smartpaste?: boolean;
  /**
   * Whether to wrap long lines
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  softwrap?: boolean;
  /**
   * Whether to create a new horizontal split below the current one
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  splitbottom?: boolean;
  /**
   * Whether to create a new vertical split right of the current one
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  splitright?: boolean;
  /**
   * Whether to enable the built-in plugin that adds Git information to the status line
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  status?: boolean;
  /**
   * Format string of left-justified part of the statusline
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   */
  statusformatl?: string;
  /**
   * Format string of right-justified part of the statusline
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default "$(bind:ToggleKeyMenu): bindings, $(bind:ToggleHelp): help"
   */
  statusformatr?: string;
  /**
   * Whether to display a status line
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  statusline?: boolean;
  /**
   * A super user command
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default "sudo"
   */
  sucmd?: string;
  /**
   * Whether to enable a syntax highlighting
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  syntax?: boolean;
  /**
   * Whether to show the tab bar even when only one tab is open
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  tabalways?: boolean;
  /**
   * Whether to navigate spaces at the beginning of lines as if they are tabs
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  tabmovement?: boolean;
  /**
   * Whether to invert tab character colors
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  tabhighlight?: boolean;
  /**
   * Whether to reverse tab bar colors
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  tabreverse?: boolean;
  /**
   * A tab size
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default 4
   */
  tabsize?: number;
  /**
   * Whether to use spaces instead of tabs
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  tabstospaces?: boolean;
  /**
   * Whether to use true colors (24-bit colors), `auto` to use them if the terminal supports them
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default "auto"
   */
  truecolor?: 'auto' | 'on' | 'off';
  /**
   * Whether to use primary clipboard to copy selections in the background
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default true
   */
  useprimary?: boolean;
  /**
   * Whether to wrap long lines by words
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  wordwrap?: boolean;
  /**
   * Whether to assume that the current terminal is `xterm`
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   *
   * @default false
   */
  xterm?: boolean;
  /**
   * Options for files of a type (`ft:go`) or for files that match a pattern (`glob:*.go`)
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   */
  [k: `ft:${string}` | `glob:${string}`]: AMicroEditorConfigSchema | undefined;
  /**
   * An option of a plugin, or options for files that match the name as a pattern
   * https://github.com/zyedidia/micro/blob/master/runtime/help/options.md#options
   */
  [k: string]:
    | AMicroEditorConfigSchema
    | unknown[]
    | boolean
    | number
    | string
    | 'external'
    | 'terminal'
    | 'internal'
    | 'unix'
    | 'dos'
    | 'hsplit'
    | 'vsplit'
    | 'underline'
    | 'highlight'
    | 'tab'
    | string[]
    | 'prompt'
    | 'auto'
    | 'disabled'
    | 'on'
    | 'off'
    | undefined;
}
