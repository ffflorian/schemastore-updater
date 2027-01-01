/* eslint-disable */

export type SidePanel = (
  'status' | 'files' | 'worktrees' | 'submodules' | 'branches' | 'remotes' | 'tags' | 'commits' | 'reflog' | 'stash'
)[];

export interface UserConfig {
  /**
   * Config relating to the Lazygit UI
   */
  gui?: GuiConfig;
  /**
   * Config relating to git
   */
  git?: GitConfig;
  /**
   * Config relating to git worktrees
   */
  worktree?: WorktreeConfig;
  /**
   * Periodic update checks
   */
  update?: UpdateConfig;
  /**
   * Background refreshes
   */
  refresher?: RefresherConfig;
  /**
   * If true, show a confirmation popup before quitting Lazygit
   *
   * @default false
   */
  confirmOnQuit?: boolean;
  /**
   * If true, exit Lazygit when the user presses escape in a context where there is nothing to cancel/close
   *
   * @default false
   */
  quitOnTopLevelReturn?: boolean;
  /**
   * Config relating to things outside of Lazygit like how files are opened, copying to clipboard, etc
   */
  os?: OSConfig;
  /**
   * If true, don't display introductory popups upon opening Lazygit.
   *
   * @default false
   */
  disableStartupPopups?: boolean;
  /**
   * User-configured commands that can be invoked from within Lazygit
   * See https://github.com/jesseduffield/lazygit/blob/master/docs/Custom_Command_Keybindings.md
   */
  customCommands?: CustomCommand[];
  /**
   * See https://github.com/jesseduffield/lazygit/blob/master/docs/Config.md#custom-pull-request-urls
   */
  services?: {
    [k: string]: string | undefined;
  };
  /**
   * What to do when opening Lazygit outside of a git repo.
   * - 'prompt': (default) ask whether to initialize a new repo or open in the most recent repo
   * - 'create': initialize a new repo
   * - 'skip': open most recent repo
   * - 'quit': exit Lazygit
   *
   * @default "prompt"
   */
  notARepository?: 'prompt' | 'create' | 'skip' | 'quit';
  /**
   * If true, display a confirmation when subprocess terminates. This allows you to view the output of the subprocess before returning to Lazygit.
   *
   * @default true
   */
  promptToReturnFromSubprocess?: boolean;
  /**
   * Keybindings.
   * Each binding can be a single key or a list of keys; see https://github.com/jesseduffield/lazygit/blob/master/docs/keybindings/Custom_Keybindings.md for the syntax.
   */
  keybinding?: KeybindingConfig;
}
/**
 * Config relating to the Lazygit UI
 */
export interface GuiConfig {
  /**
   * Custom icons for filenames and file extensions
   * See https://github.com/jesseduffield/lazygit/blob/master/docs/Config.md#custom-files-icon--color
   */
  customIcons?: CustomIconsConfig;
  /**
   * The number of lines you scroll by when scrolling the main window
   *
   * @default 2
   */
  scrollHeight?: number;
  /**
   * If true, allow scrolling past the bottom of the content in the main window
   *
   * @default true
   */
  scrollPastBottom?: boolean;
  /**
   * See https://github.com/jesseduffield/lazygit/blob/master/docs/Config.md#scroll-off-margin
   *
   * @default 2
   */
  scrollOffMargin?: number;
  /**
   * One of: 'margin' (default) | 'jump'
   *
   * @default "margin"
   */
  scrollOffBehavior?: string;
  /**
   * The number of spaces per tab; used for everything that's shown in the main view, but probably mostly relevant for diffs.
   * Note that when using a diff renderer, the renderer has its own tab width setting, so you need to pass it separately in the renderer command.
   *
   * @default 4
   */
  tabWidth?: number;
  /**
   * If true, capture mouse events.
   * When mouse events are captured, it's a little harder to select text: e.g. requiring you to hold the option key when on macOS.
   *
   * @default true
   */
  mouseEvents?: boolean;
  /**
   * If true, do not show a warning when amending a commit.
   *
   * @default false
   */
  skipAmendWarning?: boolean;
  /**
   * If true, do not show a warning when discarding changes from a focused diff.
   *
   * @default false
   */
  skipDiscardChangeWarning?: boolean;
  /**
   * If true, do not show warning when applying/popping the stash
   *
   * @default false
   */
  skipStashWarning?: boolean;
  /**
   * If true, do not show a warning when attempting to commit without any staged files; instead stage all unstaged files.
   *
   * @default false
   */
  skipNoStagedFilesWarning?: boolean;
  /**
   * If true, do not show a warning when rewording a commit via an external editor
   *
   * @default false
   */
  skipRewordInEditorWarning?: boolean;
  /**
   * If true, switch to a different worktree without confirmation when checking out a branch that is checked out in that worktree
   *
   * @default false
   */
  skipSwitchWorktreeOnCheckoutWarning?: boolean;
  /**
   * Deprecated: drag the boundary between the side panels and the main view with the mouse instead.
   * Until you do that, this is the fraction of the screen width (or of its height in portrait mode) that the side panels take up.
   *
   * @default 0.3333
   */
  sidePanelWidth?: number;
  /**
   * If true, increase the height of the focused side window; creating an accordion effect.
   *
   * @default false
   */
  expandFocusedSidePanel?: boolean;
  /**
   * The weight of the expanded side panel, relative to the other panels. 2 means twice as tall as the other panels. Only relevant if `expandFocusedSidePanel` is true.
   *
   * @default 2
   */
  expandedSidePanelWeight?: number;
  /**
   * If true, don't give a side panel more height than it needs to show its content; when all panels fit, the leftover height is shared among them so that they still fill the screen.
   *
   * @default false
   */
  shrinkSidePanelsToContent?: boolean;
  /**
   * The side panels, in the order they appear from top to bottom.
   * Each entry is a list of one or more names that share a single panel as tabs (cycle through them with the next-tab/previous-tab keys).
   * Omit a name to hide it; give a name its own one-element list to promote a tab to a top-level panel.
   * Valid names are: 'status', 'files', 'worktrees', 'submodules', 'branches', 'remotes', 'tags', 'commits', 'reflog', 'stash'. 'files', 'branches', and 'commits' must always be included; they can't be hidden.
   */
  sidePanels?: SidePanel[];
  /**
   * Sometimes the main window is split in two (e.g. when the selected file has both staged and unstaged changes). This setting controls how the two sections are split.
   * Options are:
   * - 'horizontal': split the window horizontally
   * - 'vertical': split the window vertically
   * - 'flexible': (default) split the window horizontally if the window is wide enough, otherwise split vertically
   *
   * @default "flexible"
   */
  mainPanelSplitMode?: 'horizontal' | 'flexible' | 'vertical';
  /**
   * How the window is split when in half screen mode (i.e. after hitting '+' once).
   * Possible values:
   * - 'left': split the window horizontally (side panel on the left, main view on the right)
   * - 'top': split the window vertically (side panel on top, main view below)
   *
   * @default "left"
   */
  enlargedSideViewLocation?: string;
  /**
   * If true, wrap lines in focused diffs to the width of the view. This makes it much easier to work with diffs that have long lines, e.g. paragraphs of markdown text.
   * If false, scroll a focused diff sideways with the scrollLeft and scrollRight keys (H and L by default).
   *
   * @default true
   */
  wrapLinesInDiffView?: boolean;
  /**
   * If true, hunk selection mode will be enabled by default when focusing a diff.
   *
   * @default true
   */
  useHunkModeInDiffView?: boolean;
  /**
   * One of 'auto' (default) | 'en' | 'zh-CN' | 'zh-TW' | 'pl' | 'nl' | 'ja' | 'ko' | 'ru' | 'pt' | 'es'
   *
   * @default "auto"
   */
  language?: 'auto' | 'en' | 'zh-TW' | 'zh-CN' | 'pl' | 'nl' | 'ja' | 'ko' | 'ru' | 'pt' | 'es';
  /**
   * Format used when displaying time e.g. commit time.
   * Uses Go's time format syntax: https://pkg.go.dev/time#Time.Format
   *
   * @default "02 Jan 06"
   */
  timeFormat?: string;
  /**
   * Format used when displaying time if the time is less than 24 hours ago.
   * Uses Go's time format syntax: https://pkg.go.dev/time#Time.Format
   *
   * @default "3:04PM"
   */
  shortTimeFormat?: string;
  /**
   * Whether the terminal has a dark or a light background. This decides whether 'darkTheme' or 'lightTheme' applies, and the colors of authors are picked to stand out against it.
   * One of: 'auto' (default) | 'dark' | 'light'
   * With 'auto', lazygit asks the terminal, and assumes a dark background if the terminal doesn't tell.
   *
   * @default "auto"
   */
  colorScheme?: 'auto' | 'dark' | 'light';
  /**
   * Config relating to colors and styles.
   * See https://github.com/jesseduffield/lazygit/blob/master/docs/Config.md#color-attributes
   */
  theme?: {
    /**
     * Border color of focused window
     *
     * @default ["green","bold"]
     */
    activeBorderColor?: [string, ...string[]];
    /**
     * Border color of non-focused windows
     *
     * @default ["default"]
     */
    inactiveBorderColor?: [string, ...string[]];
    /**
     * Border color of focused window when searching in that window
     *
     * @default ["cyan","bold"]
     */
    searchingActiveBorderColor?: [string, ...string[]];
    /**
     * Color of keybindings help text in the bottom line
     *
     * @default ["blue"]
     */
    optionsTextColor?: [string, ...string[]];
    /**
     * Color and attributes of the text of the selected line. The attributes are added to those of the text, and a color replaces the colors of the text.
     * Set it to 'default' to leave the text as it is, e.g. if you don't want the selected line in bold.
     *
     * @default ["bold"]
     */
    selectedLineFgColor?: [string, ...string[]];
    /**
     * Background color of selected line.
     * Default: 'blue' if the terminal has a dark background, or a suitable RGB blue computed from the background color if it is light.
     * See https://github.com/jesseduffield/lazygit/blob/master/docs/Config.md#highlighting-the-selected-line
     */
    selectedLineBgColor?: [string, ...string[]];
    /**
     * Background color of selected line when view doesn't have focus.
     * Default: a suitable RGB grey computed from the terminal's background color.
     */
    inactiveViewSelectedLineBgColor?: [string, ...string[]];
    /**
     * Foreground color of copied commit
     *
     * @default ["blue"]
     */
    cherryPickedCommitFgColor?: [string, ...string[]];
    /**
     * Background color of copied commit
     *
     * @default ["cyan"]
     */
    cherryPickedCommitBgColor?: [string, ...string[]];
    /**
     * Foreground color of marked base commit (for rebase)
     *
     * @default ["blue"]
     */
    markedBaseCommitFgColor?: string[];
    /**
     * Background color of marked base commit (for rebase)
     *
     * @default ["yellow"]
     */
    markedBaseCommitBgColor?: string[];
    /**
     * Color for file with unstaged changes
     *
     * @default ["red"]
     */
    unstagedChangesColor?: [string, ...string[]];
    /**
     * Default text color
     *
     * @default ["default"]
     */
    defaultFgColor?: [string, ...string[]];
    /**
     * See https://github.com/jesseduffield/lazygit/blob/master/docs/Config.md#custom-author-color
     */
    authorColors?: {
      [k: string]: string | undefined;
    };
    /**
     * See https://github.com/jesseduffield/lazygit/blob/master/docs/Config.md#custom-branch-color
     */
    branchColorPatterns?: ColorPatterns;
  };
  /**
   * Colors and styles that override those in 'theme' when the terminal has a dark background. It has the same fields as 'theme'.
   * See https://github.com/jesseduffield/lazygit/blob/master/docs/Config.md#themes-for-dark-and-light-backgrounds
   */
  darkTheme?: {
    /**
     * Border color of focused window
     */
    activeBorderColor?: [string, ...string[]];
    /**
     * Border color of non-focused windows
     */
    inactiveBorderColor?: [string, ...string[]];
    /**
     * Border color of focused window when searching in that window
     */
    searchingActiveBorderColor?: [string, ...string[]];
    /**
     * Color of keybindings help text in the bottom line
     */
    optionsTextColor?: [string, ...string[]];
    /**
     * Color and attributes of the text of the selected line. The attributes are added to those of the text, and a color replaces the colors of the text.
     * Set it to 'default' to leave the text as it is, e.g. if you don't want the selected line in bold.
     */
    selectedLineFgColor?: [string, ...string[]];
    /**
     * Background color of selected line.
     * Default: 'blue' if the terminal has a dark background, or a suitable RGB blue computed from the background color if it is light.
     * See https://github.com/jesseduffield/lazygit/blob/master/docs/Config.md#highlighting-the-selected-line
     */
    selectedLineBgColor?: [string, ...string[]];
    /**
     * Background color of selected line when view doesn't have focus.
     * Default: a suitable RGB grey computed from the terminal's background color.
     */
    inactiveViewSelectedLineBgColor?: [string, ...string[]];
    /**
     * Foreground color of copied commit
     */
    cherryPickedCommitFgColor?: [string, ...string[]];
    /**
     * Background color of copied commit
     */
    cherryPickedCommitBgColor?: [string, ...string[]];
    /**
     * Foreground color of marked base commit (for rebase)
     */
    markedBaseCommitFgColor?: string[];
    /**
     * Background color of marked base commit (for rebase)
     */
    markedBaseCommitBgColor?: string[];
    /**
     * Color for file with unstaged changes
     */
    unstagedChangesColor?: [string, ...string[]];
    /**
     * Default text color
     */
    defaultFgColor?: [string, ...string[]];
    /**
     * See https://github.com/jesseduffield/lazygit/blob/master/docs/Config.md#custom-author-color
     */
    authorColors?: {
      [k: string]: string | undefined;
    };
    /**
     * See https://github.com/jesseduffield/lazygit/blob/master/docs/Config.md#custom-branch-color
     */
    branchColorPatterns?: ColorPatterns;
  };
  /**
   * Colors and styles that override those in 'theme' when the terminal has a light background. It has the same fields as 'theme'.
   * See https://github.com/jesseduffield/lazygit/blob/master/docs/Config.md#themes-for-dark-and-light-backgrounds
   */
  lightTheme?: {
    /**
     * Border color of focused window
     */
    activeBorderColor?: [string, ...string[]];
    /**
     * Border color of non-focused windows
     */
    inactiveBorderColor?: [string, ...string[]];
    /**
     * Border color of focused window when searching in that window
     */
    searchingActiveBorderColor?: [string, ...string[]];
    /**
     * Color of keybindings help text in the bottom line
     */
    optionsTextColor?: [string, ...string[]];
    /**
     * Color and attributes of the text of the selected line. The attributes are added to those of the text, and a color replaces the colors of the text.
     * Set it to 'default' to leave the text as it is, e.g. if you don't want the selected line in bold.
     */
    selectedLineFgColor?: [string, ...string[]];
    /**
     * Background color of selected line.
     * Default: 'blue' if the terminal has a dark background, or a suitable RGB blue computed from the background color if it is light.
     * See https://github.com/jesseduffield/lazygit/blob/master/docs/Config.md#highlighting-the-selected-line
     */
    selectedLineBgColor?: [string, ...string[]];
    /**
     * Background color of selected line when view doesn't have focus.
     * Default: a suitable RGB grey computed from the terminal's background color.
     */
    inactiveViewSelectedLineBgColor?: [string, ...string[]];
    /**
     * Foreground color of copied commit
     */
    cherryPickedCommitFgColor?: [string, ...string[]];
    /**
     * Background color of copied commit
     */
    cherryPickedCommitBgColor?: [string, ...string[]];
    /**
     * Foreground color of marked base commit (for rebase)
     */
    markedBaseCommitFgColor?: string[];
    /**
     * Background color of marked base commit (for rebase)
     */
    markedBaseCommitBgColor?: string[];
    /**
     * Color for file with unstaged changes
     */
    unstagedChangesColor?: [string, ...string[]];
    /**
     * Default text color
     */
    defaultFgColor?: [string, ...string[]];
    /**
     * See https://github.com/jesseduffield/lazygit/blob/master/docs/Config.md#custom-author-color
     */
    authorColors?: {
      [k: string]: string | undefined;
    };
    /**
     * See https://github.com/jesseduffield/lazygit/blob/master/docs/Config.md#custom-branch-color
     */
    branchColorPatterns?: ColorPatterns;
  };
  /**
   * Config relating to the commit length indicator
   */
  commitLength?: CommitLengthConfig;
  /**
   * If true, show the '5 of 20' footer at the bottom of list views
   *
   * @default true
   */
  showListFooter?: boolean;
  /**
   * If true, display the files in the file views as a tree. If false, display the files as a flat list.
   * This can be toggled from within Lazygit with the '`' key, but that will not change the default.
   *
   * @default true
   */
  showFileTree?: boolean;
  /**
   * If true, add a "/" root item in the file tree representing the root of the repository. It is only added when necessary, i.e. when there is more than one item at top level.
   *
   * @default true
   */
  showRootItemInFileTree?: boolean;
  /**
   * How to sort files and directories in the file tree.
   * One of: 'mixed' (default) | 'filesFirst' | 'foldersFirst'
   *
   * @default "mixed"
   */
  fileTreeSortOrder?: 'mixed' | 'filesFirst' | 'foldersFirst';
  /**
   * If true (default), sort the file tree case-sensitively.
   *
   * @default true
   */
  fileTreeSortCaseSensitive?: boolean;
  /**
   * If true, show the number of lines changed per file in the Files view
   *
   * @default false
   */
  showNumstatInFilesView?: boolean;
  /**
   * If true, the Files view shows the files with unstaged changes and the files with staged changes in two separate sections. A file that has both appears in both sections.
   * The main view then shows only the changes of the selected row's section, so 'splitDiff' doesn't apply to the Files view.
   *
   * @default true
   */
  separateStagedAndUnstagedFiles?: boolean;
  /**
   * If true, show a random tip in the command log when Lazygit starts
   *
   * @default true
   */
  showRandomTip?: boolean;
  /**
   * If true, show the command log
   *
   * @default true
   */
  showCommandLog?: boolean;
  /**
   * If true, show the bottom line that contains keybinding info and useful buttons. If false, this line will be hidden except to display a loader for an in-progress action.
   *
   * @default true
   */
  showBottomLine?: boolean;
  /**
   * If true, show jump-to-window keybindings in window titles.
   *
   * @default true
   */
  showPanelJumps?: boolean;
  /**
   * Deprecated: use nerdFontsVersion instead
   *
   * @default false
   */
  showIcons?: boolean;
  /**
   * Nerd fonts version to use.
   * One of: '2' | '3' | empty string (default)
   * If empty, do not show icons.
   */
  nerdFontsVersion?: '2' | '3' | '';
  /**
   * If true (default), file icons are shown in the file views. Only relevant if NerdFontsVersion is not empty.
   *
   * @default true
   */
  showFileIcons?: boolean;
  /**
   * How the commit graph is drawn.
   * One of: 'auto' (default) | 'classic' | 'detailed'
   * 'detailed' connects the lines to the commit circles, and shows exactly where branches fork off and merge. It draws the graph with the git branch drawing symbols (U+F5D0 to U+F60D), so it needs a terminal that draws these itself: kitty, Ghostty, Rex, WezTerm (nightly builds), Contour, or VS Code's terminal with GPU acceleration. Other terminals need a font that contains them, such as https://github.com/rbong/flog-symbols.
   * 'auto' uses 'detailed' if lazygit recognizes the terminal as one that draws these symbols (kitty, Ghostty and Rex), and 'classic' otherwise.
   *
   * @default "auto"
   */
  commitGraphStyle?: 'auto' | 'classic' | 'detailed';
  /**
   * Length of author name in (non-expanded) commits view. 2 means show initials only.
   *
   * @default 2
   */
  commitAuthorShortLength?: number;
  /**
   * Length of author name in expanded commits view. 2 means show initials only.
   *
   * @default 17
   */
  commitAuthorLongLength?: number;
  /**
   * Length of commit hash in commits view. 0 shows '*' if NF icons aren't on.
   *
   * @default 8
   */
  commitHashLength?: number;
  /**
   * If true, show commit hashes alongside branch names in the branches view.
   *
   * @default false
   */
  showBranchCommitHash?: boolean;
  /**
   * Whether to show the divergence from the base branch in the branches view.
   * One of: 'none' | 'onlyArrow'  | 'arrowAndNumber'
   *
   * @default "none"
   */
  showDivergenceFromBaseBranch?: 'none' | 'onlyArrow' | 'arrowAndNumber';
  /**
   * Height of the command log view
   *
   * @default 8
   */
  commandLogSize?: number;
  /**
   * Whether to split the main window when viewing file changes.
   * One of: 'auto' | 'always'
   * If 'auto', only split the main window when a file has both staged and unstaged changes
   *
   * @default "auto"
   */
  splitDiff?: 'auto' | 'always';
  /**
   * Default size for focused window. Can be changed from within Lazygit with '+' and '_' (but this won't change the default).
   * One of: 'normal' (default) | 'half' | 'full'
   *
   * @default "normal"
   */
  screenMode?: 'normal' | 'half' | 'full';
  /**
   * Window border style.
   * One of 'rounded' (default) | 'single' | 'double' | 'hidden' | 'bold'
   *
   * @default "rounded"
   */
  border?: 'single' | 'double' | 'rounded' | 'hidden' | 'bold';
  /**
   * If true, show a seriously epic explosion animation when nuking the working tree.
   *
   * @default true
   */
  animateExplosion?: boolean;
  /**
   * Whether to stack UI components on top of each other.
   * One of 'auto' (default) | 'always' | 'never'
   *
   * @default "auto"
   */
  portraitMode?: string;
  /**
   * In 'auto' mode, portrait mode will be used if the window width is less than or equal to portraitModeAutoMaxWidth and the window height is greater than or equal to portraitModeAutoMinHeight. Unused when portraitMode is not 'auto'.
   *
   * @default 84
   */
  portraitModeAutoMaxWidth?: number;
  /**
   * In 'auto' mode, portrait mode will be used if the window width is less than or equal to portraitModeAutoMaxWidth and the window height is greater than or equal to portraitModeAutoMinHeight. Unused when portraitMode is not 'auto'.
   *
   * @default 46
   */
  portraitModeAutoMinHeight?: number;
  /**
   * How things are filtered when typing '/'.
   * One of 'substring' (default) | 'fuzzy'
   *
   * @default "substring"
   */
  filterMode?: 'substring' | 'fuzzy';
  /**
   * Config relating to the spinner.
   */
  spinner?: SpinnerConfig;
  /**
   * Status panel view.
   * One of 'dashboard' (default) | 'allBranchesLog'
   *
   * @default "dashboard"
   */
  statusPanelView?: 'dashboard' | 'allBranchesLog';
  /**
   * If true, jump to the Files panel after popping a stash
   *
   * @default true
   */
  switchToFilesAfterStashPop?: boolean;
  /**
   * If true, jump to the Files panel after applying a stash
   *
   * @default true
   */
  switchToFilesAfterStashApply?: boolean;
  /**
   * If true, when using the panel jump keys (default 1 through 5) and target panel is already active, go to next tab instead
   *
   * @default false
   */
  switchTabsWithPanelJumpKeys?: boolean;
}
/**
 * Custom icons for filenames and file extensions
 * See https://github.com/jesseduffield/lazygit/blob/master/docs/Config.md#custom-files-icon--color
 */
export interface CustomIconsConfig {
  /**
   * Map of filenames to icon properties (icon and color)
   */
  filenames?: {
    [k: string]: IconProperties | undefined;
  };
  /**
   * Map of file extensions (including the dot) to icon properties (icon and color)
   */
  extensions?: {
    [k: string]: IconProperties | undefined;
  };
}
export interface IconProperties {
  icon?: string;
  color?: string;
}
/**
 * See https://github.com/jesseduffield/lazygit/blob/master/docs/Config.md#custom-branch-color
 */
export interface ColorPatterns {
  [k: string]: string | undefined;
}
/**
 * Config relating to the commit length indicator
 */
export interface CommitLengthConfig {
  /**
   * If true, show an indicator of commit message length
   *
   * @default true
   */
  show?: boolean;
}
/**
 * Config relating to the spinner.
 */
export interface SpinnerConfig {
  /**
   * The frames of the spinner animation.
   *
   * @default ["●∙∙","∙●∙","∙∙●","∙●∙"]
   */
  frames?: string[];
  /**
   * The "speed" of the spinner in milliseconds.
   *
   * @default 180
   */
  rate?: number;
}
/**
 * Config relating to git
 */
export interface GitConfig {
  /**
   * Array of diff renderers. If it is empty, lazygit uses its builtin renderer. Each entry has the following format:
   *
   *   # The type of diff renderer. One of: 'stdinFilter' (default) | 'extDiff'
   *   # | 'rawGit' | 'builtin'
   *   type: "stdinFilter"
   *
   *   # A name for the diff renderer, shown in the notification when cycling
   *   # renderers. If not set, the name is derived from the first word of the
   *   # renderer command.
   *   name: ""
   *
   *   # Value of the --color arg in the git diff command. Only used for type
   *   # 'stdinFilter'. Some renderers want this to be set to 'always' and some
   *   # want it set to 'never'.
   *   colorArg: "always"
   *
   *   # The command to use for rendering diffs. This is either a stdinFilter or
   *   # an external diff command, depending on the type field; not applicable if
   *   # the type is 'rawGit' or 'builtin'.
   *   # e.g.
   *   # diff-so-fancy
   *   # delta --dark --paging=never
   *   # ydiff -p cat
   *   # difft --color=always
   *   command: ""
   *
   *   # Extra arguments (array of strings) passed to the git command. Only
   *   # applicable if the type is 'rawGit'.
   *   args: []
   *
   *   # Whether to show line numbers next to the lines of the diff. Only
   *   # applicable if the type is 'builtin'.
   *   lineNumbers: false
   *
   * See https://github.com/jesseduffield/lazygit/blob/master/docs/Custom_DiffRenderers.md for more information.
   */
  diffRenderers?: DiffRendererConfig[];
  /**
   * Config relating to committing
   */
  commit?: CommitConfig;
  /**
   * Config relating to merging
   */
  merging?: MergingConfig;
  /**
   * list of branches that are considered 'main' branches, used when displaying commits
   *
   * @default ["master","main"]
   */
  mainBranches?: string[];
  /**
   * Prefixes to use when skipping hooks. E.g. if set to ['WIP'], then pre-commit hooks will be skipped when the commit message starts with 'WIP'. The first entry in the array will be used for the "Commit changes without pre-commit hook" command.
   *
   * @default ["WIP"]
   */
  skipHookPrefixes?: string[];
  /**
   * If true, periodically fetch from remote
   *
   * @default true
   */
  autoFetch?: boolean;
  /**
   * If true, periodically refresh files and submodules
   *
   * @default true
   */
  autoRefresh?: boolean;
  /**
   * If true, poll the repo periodically for external ref changes (commits, branch updates, checkouts made outside lazygit) and refresh when one is detected. Independent of autoRefresh, which only governs the files panel.
   *
   * @default true
   */
  autoDetectExternalChanges?: boolean;
  /**
   * If not "none", lazygit will automatically fast-forward local branches to match their upstream after fetching. Applies to branches that are not the currently checked out branch, and only to those that are strictly behind their upstream (as opposed to diverged). A branch that is checked out in another worktree is fast-forwarded there, unless that worktree has changes to tracked files or is in the middle of a rebase or bisect.
   * Possible values: 'none' | 'onlyMainBranches' | 'allBranches'
   *
   * @default "onlyMainBranches"
   */
  autoForwardBranches?: 'none' | 'onlyMainBranches' | 'allBranches';
  /**
   * If true, pass the --all arg to git fetch
   *
   * @default true
   */
  fetchAll?: boolean;
  /**
   * If true, lazygit will automatically stage files that used to have merge conflicts but no longer do; and it will also ask you if you want to continue a merge or rebase if you've resolved all conflicts. If false, it won't do either of these things.
   *
   * @default true
   */
  autoStageResolvedConflicts?: boolean;
  /**
   * The logs that the main window shows for the branch, remote branch or tag that is selected in its panel. With more than one, `|` and `\` cycle through them. Each entry has the following format:
   *
   *   # A name for the log, shown in the title of the main view.
   *   name: ""
   *
   *   # The command that prints the log. In git.branchLogs, '{{branchName}}'
   *   # stands for the selected branch, remote branch or tag. Without a
   *   # command, lazygit shows the log itself, with the commit graph of the
   *   # commits panel.
   *   customLogCommand: ""
   *
   *   # Whether long lines of the log wrap. Turn this off for a log with a
   *   # graph, because a line that wraps breaks up the graph. Only for a
   *   # customLogCommand; the lines of lazygit's own log never wrap.
   *   wrapLines: true
   *
   *   # If true, lazygit's own log follows only the first parent of each
   *   # merge commit, as git log --first-parent does. In the log of a branch
   *   # that other branches were merged into, it shows the merge commits, but
   *   # not the commits that they brought in. Not for a customLogCommand.
   *   firstParent: false
   *
   * @default [{}]
   */
  branchLogs?: BranchLogConfig[];
  /**
   * The logs of all branches that the status panel shows in the main window; they are cycled in order of appearance. The entries have the same format as those of branchLogs.
   *
   * @default [{}]
   */
  allBranchesLogs?: BranchLogConfig[];
  /**
   * If true, git diffs are rendered with the `--ignore-all-space` flag, which ignores whitespace changes. Can be toggled from within Lazygit with `<ctrl+w>`.
   *
   * @default false
   */
  ignoreWhitespaceInDiffView?: boolean;
  /**
   * The number of lines of context to show around each diff hunk. Can be changed from within Lazygit with the `{` and `}` keys. The `&` key toggles between this and showing whole files.
   *
   * @default 3
   */
  diffContextSize?: number;
  /**
   * The threshold for considering a file to be renamed, in percent. Can be changed from within Lazygit with the `(` and `)` keys.
   *
   * @default 50
   */
  renameSimilarityThreshold?: number;
  /**
   * If true, do not spawn a separate process when using GPG
   *
   * @default false
   */
  overrideGpg?: boolean;
  /**
   * If true, do not allow force pushes
   *
   * @default false
   */
  disableForcePushing?: boolean;
  /**
   * See https://github.com/jesseduffield/lazygit/blob/master/docs/Config.md#predefined-commit-message-prefix
   */
  commitPrefix?: CommitPrefixConfig[];
  /**
   * See https://github.com/jesseduffield/lazygit/blob/master/docs/Config.md#predefined-commit-message-prefix
   */
  commitPrefixes?: {
    [k: string]: CommitPrefixConfig[] | undefined;
  };
  /**
   * See https://github.com/jesseduffield/lazygit/blob/master/docs/Config.md#predefined-branch-name-prefix
   */
  branchPrefix?: string;
  /**
   * If true, parse emoji strings in commit messages e.g. render :rocket: as 🚀
   * (This should really be under 'gui', not 'git')
   *
   * @default false
   */
  parseEmoji?: boolean;
  /**
   * Config for showing the log in the commits view
   */
  log?: LogConfig;
  /**
   * How branches are sorted in the local branches view.
   * One of: 'date' (default) | 'recency' | 'alphabetical'
   * Can be changed from within Lazygit with the Sort Order menu (`s`) in the branches panel.
   *
   * @default "date"
   */
  localBranchSortOrder?: 'date' | 'recency' | 'alphabetical';
  /**
   * How branches are sorted in the remote branches view.
   * One of: 'date' (default) | 'alphabetical'
   * Can be changed from within Lazygit with the Sort Order menu (`s`) in the remote branches panel.
   *
   * @default "date"
   */
  remoteBranchSortOrder?: 'date' | 'alphabetical';
  /**
   * When copying commit hashes to the clipboard, truncate them to this length. Set to 0 to disable truncation.
   *
   * @default 12
   */
  truncateCopiedCommitHashesTo?: number;
}
export interface DiffRendererConfig {
  /**
   * The type of diff renderer. One of: 'stdinFilter' (default) | 'extDiff' | 'rawGit' | 'builtin'
   */
  type?: 'stdinFilter' | 'extDiff' | 'rawGit' | 'builtin';
  /**
   * A name for the diff renderer, shown in the notification when cycling renderers. If not set, the name is derived from the first word of the renderer command.
   */
  name?: string;
  /**
   * Value of the --color arg in the git diff command. Only used for type 'stdinFilter'. Some renderers want this to be set to 'always' and some want it set to 'never'.
   */
  colorArg?: 'always' | 'never';
  /**
   * The command to use for rendering diffs. This is either a stdinFilter or an external diff command, depending on the type field; not applicable if the type is 'rawGit' or 'builtin'.
   * e.g.
   * diff-so-fancy
   * delta --dark --paging=never
   * ydiff -p cat
   * difft --color=always
   */
  command?: string;
  /**
   * Extra arguments (array of strings) passed to the git command. Only applicable if the type is 'rawGit'.
   */
  args?: string[];
  /**
   * Whether to show line numbers next to the lines of the diff. Only applicable if the type is 'builtin'.
   */
  lineNumbers?: boolean;
}
/**
 * Config relating to committing
 */
export interface CommitConfig {
  /**
   * If true, pass '--signoff' flag when committing
   *
   * @default false
   */
  signOff?: boolean;
  /**
   * Automatic WYSIWYG wrapping of the commit message as you type
   *
   * @default true
   */
  autoWrapCommitMessage?: boolean;
  /**
   * If autoWrapCommitMessage is true, the width to wrap to
   *
   * @default 72
   */
  autoWrapWidth?: number;
}
/**
 * Config relating to merging
 */
export interface MergingConfig {
  /**
   * If true, run merges in a subprocess so that if a commit message is required, Lazygit will not hang
   * Only applicable to unix users.
   *
   * @default false
   */
  manualCommit?: boolean;
  /**
   * Extra args passed to `git merge`, e.g. --no-ff
   */
  args?: string;
  /**
   * The commit message to use for a squash merge commit. Can contain "{{selectedRef}}" and "{{currentBranch}}" placeholders.
   * If HEAD is detached, "{{currentBranch}}" is the branch being rebased, or "HEAD" if no rebase is in progress.
   *
   * @default "Squash merge {{selectedRef}} into {{currentBranch}}"
   */
  squashMergeMessage?: string;
}
export interface BranchLogConfig {
  /**
   * A name for the log, shown in the title of the main view.
   */
  name?: string;
  /**
   * The command that prints the log. In git.branchLogs, '{{branchName}}' stands for the selected branch, remote branch or tag. Without a command, lazygit shows the log itself, with the commit graph of the commits panel.
   */
  customLogCommand?: string;
  /**
   * Whether long lines of the log wrap. Turn this off for a log with a graph, because a line that wraps breaks up the graph. Only for a customLogCommand; the lines of lazygit's own log never wrap. Default: true
   */
  wrapLines?: boolean;
  /**
   * If true, lazygit's own log follows only the first parent of each merge commit, as git log --first-parent does. In the log of a branch that other branches were merged into, it shows the merge commits, but not the commits that they brought in. Not for a customLogCommand.
   */
  firstParent?: boolean;
}
export interface CommitPrefixConfig {
  /**
   * pattern to match on. E.g. for 'feature/AB-123' to match on the AB-123 use "^\\w+\\/(\\w+-\\w+).*"
   */
  pattern?: string;
  /**
   * Replace directive. E.g. for 'feature/AB-123' to start the commit message with 'AB-123 ' use "[$1] "
   */
  replace?: string;
}
/**
 * Config for showing the log in the commits view
 */
export interface LogConfig {
  /**
   * One of: 'date-order' | 'author-date-order' | 'topo-order'
   * 'topo-order' makes it easier to read the git log graph, but commits may not appear chronologically. See https://git-scm.com/docs/
   *
   * Can be changed from within Lazygit with `Log menu -> Commit sort order` (`<ctrl+l>` in the commits window by default).
   *
   * @default "topo-order"
   */
  order?: 'date-order' | 'author-date-order' | 'topo-order';
  /**
   * This determines whether the git graph is rendered in the commits panel
   * One of 'always' | 'never' | 'when-maximised'
   *
   * Can be toggled from within lazygit with `Log menu -> Show git graph` (`<ctrl+l>` in the commits window by default).
   *
   * @default "always"
   */
  showGraph?: 'always' | 'never' | 'when-maximised';
  /**
   * Displays the whole git graph by default in the commits view: the commits of the branches that 'wholeGraphBranches' names, not only those of the checked-out branch
   *
   * Can be toggled from within lazygit with `Log menu -> Show other branches` (`<ctrl+l>` in the commits window by default).
   *
   * @default false
   */
  showWholeGraph?: boolean;
  /**
   * Which branches the whole git graph shows besides the checked-out branch.
   * One of: 'upstream' | 'local' | 'localAndUpstreams' | 'localAndRemote' | 'all'
   * 'upstream' is the upstream of the checked-out branch, 'localAndUpstreams' the local branches and their upstreams, and 'all' the local and remote branches and the tags.
   *
   * Can be changed from within Lazygit with `Log menu -> Which other branches to show` (`<ctrl+l>` in the commits window by default).
   *
   * @default "localAndUpstreams"
   */
  wholeGraphBranches?: 'upstream' | 'local' | 'localAndUpstreams' | 'localAndRemote' | 'all';
}
/**
 * Config relating to git worktrees
 */
export interface WorktreeConfig {
  /**
   * Default parent directory for new worktrees. It is offered as a candidate location alongside the parent directories of any worktrees you already have.
   * A relative path is resolved against the repository's root directory, so "../worktrees" sits beside the repo and ".worktrees" sits inside it.
   * A leading "~" is expanded to your home directory, so "~/worktrees" works.
   */
  defaultPath?: string;
}
/**
 * Periodic update checks
 */
export interface UpdateConfig {
  /**
   * One of: 'prompt' (default) | 'background' | 'never'
   * 'prompt': check for updates regularly, and remind you when there is one.
   * 'background': like 'prompt', but if lazygit was installed from one of our release archives, install updates without asking.
   * 'never': check for updates, and show a note in the bottom-right corner when there is one, but don't remind you of it. To turn off the checks, set 'days' to 0.
   *
   * @default "prompt"
   */
  method?: 'prompt' | 'background' | 'never';
  /**
   * Period in days between update checks. Set it to 0 to turn off the checks; you can still check for an update with 'u' in the status panel.
   *
   * @default 1
   */
  days?: number;
}
/**
 * Background refreshes
 */
export interface RefresherConfig {
  /**
   * File/submodule refresh interval in seconds.
   * Auto-refresh can be disabled via option 'git.autoRefresh'.
   *
   * @default 10
   */
  refreshInterval?: number;
  /**
   * Re-fetch interval in seconds.
   * Auto-fetch can be disabled via option 'git.autoFetch'.
   *
   * @default 60
   */
  fetchInterval?: number;
  /**
   * Interval in seconds at which lazygit polls for external ref changes (commits, branch updates, checkouts made outside lazygit).
   * Detection can be disabled via option 'git.autoDetectExternalChanges'.
   *
   * @default 2
   */
  externalChangeCheckInterval?: number;
}
/**
 * Config relating to things outside of Lazygit like how files are opened, copying to clipboard, etc
 */
export interface OSConfig {
  /**
   * Command for editing a file. Should contain "{{filename}}".
   */
  edit?: string;
  /**
   * Command for editing a file at a given line number. Should contain "{{filename}}", and may optionally contain "{{line}}".
   */
  editAtLine?: string;
  /**
   * Same as EditAtLine, except that the command needs to wait until the window is closed.
   */
  editAtLineAndWait?: string;
  /**
   * Whether lazygit suspends until an edit process returns
   */
  editInTerminal?: boolean;
  /**
   * For opening a directory in an editor
   */
  openDirInEditor?: string;
  /**
   * A built-in preset that sets all of the above settings. Supported presets are defined in the getPreset function in editor_presets.go.
   */
  editPreset?: string;
  /**
   * Command for opening a file, as if the file is double-clicked. Should contain "{{filename}}", but doesn't support "{{line}}".
   */
  open?: string;
  /**
   * Command for opening a link. Should contain "{{link}}".
   */
  openLink?: string;
  /**
   * CopyToClipboardCmd is the command for copying to clipboard.
   * See https://github.com/jesseduffield/lazygit/blob/master/docs/Config.md#custom-command-for-copying-to-and-pasting-from-clipboard
   */
  copyToClipboardCmd?: string;
  /**
   * ReadFromClipboardCmd is the command for reading the clipboard.
   * See https://github.com/jesseduffield/lazygit/blob/master/docs/Config.md#custom-command-for-copying-to-and-pasting-from-clipboard
   */
  readFromClipboardCmd?: string;
  /**
   * A shell startup file containing shell aliases or shell functions. This will be sourced before running any shell commands, so that shell functions are available in the `:` command prompt or even in custom commands.
   * See https://github.com/jesseduffield/lazygit/blob/master/docs/Config.md#using-aliases-or-functions-in-shell-commands
   */
  shellFunctionsFile?: string;
}
export interface CustomCommand {
  /**
   * The key to trigger the command. Use a single letter or one of the values from https://github.com/jesseduffield/lazygit/blob/master/docs/keybindings/Custom_Keybindings.md. To bind several alternates to the same command, use a sequence (e.g. `[a, b]`).
   */
  key?: string | string[];
  /**
   * Instead of defining a single custom command, create a menu of custom commands. Useful for grouping related commands together under a single keybinding, and for keeping them out of the global keybindings menu.
   * When using this, all other fields except Key and Description are ignored and must be empty.
   */
  commandMenu?: CustomCommand[];
  /**
   * The context in which to listen for the key. Valid values are: status, files, worktrees, localBranches, remotes, remoteBranches, tags, commits, reflogCommits, subCommits, commitFiles, stash, and global. Multiple contexts separated by comma are allowed; most useful for "commits, subCommits" or "files, commitFiles".
   */
  context?: string;
  /**
   * The command to run (using Go template syntax for placeholder values)
   */
  command?: string;
  /**
   * A list of prompts that will request user input before running the final command
   */
  prompts?: CustomCommandPrompt[];
  /**
   * Text to display while waiting for command to finish
   */
  loadingText?: string;
  /**
   * Label for the custom command when displayed in the keybindings menu
   */
  description?: string;
  /**
   * Where the output of the command should go. 'none' discards it, 'terminal' suspends lazygit and runs the command in the terminal (useful for commands that require user input), 'log' streams it to the command log, 'logWithPty' is like 'log' but runs the command in a pseudo terminal (can be useful for commands that produce colored output when the output is a terminal), and 'popup' shows it in a popup.
   */
  output?: 'none' | 'terminal' | 'log' | 'logWithPty' | 'popup';
  /**
   * The title to display in the popup panel if output is set to 'popup'. If left unset, the command will be used as the title.
   */
  outputTitle?: string;
  /**
   * Actions to take after the command has completed
   */
  after?: CustomCommandAfterHook;
}
export interface CustomCommandPrompt {
  /**
   * One of: 'input' | 'menu' | 'confirm' | 'menuFromCommand'
   */
  type?: string;
  /**
   * Used to reference the entered value from within the custom command. E.g. a prompt with `key: 'Branch'` can be referred to as `{{.Form.Branch}}` in the command
   */
  key?: string;
  /**
   * The title to display in the popup panel
   */
  title?: string;
  /**
   * The initial value to appear in the text box.
   * Only for input prompts.
   */
  initialValue?: string;
  /**
   * Shows suggestions as the input is entered
   * Only for input prompts.
   */
  suggestions?: CustomCommandSuggestions;
  /**
   * The message of the confirmation prompt.
   * Only for confirm prompts.
   */
  body?: string;
  /**
   * Menu options.
   * Only for menu prompts.
   */
  options?: CustomCommandMenuOption[];
  /**
   * The command to run to generate menu options
   * Only for menuFromCommand prompts.
   */
  command?: string;
  /**
   * The regexp to run specifying groups which are going to be kept from the command's output.
   * Only for menuFromCommand prompts.
   */
  filter?: string;
  /**
   * How to format matched groups from the filter to construct a menu item's value.
   * Only for menuFromCommand prompts.
   */
  valueFormat?: string;
  /**
   * Like valueFormat but for the labels. If `labelFormat` is not specified, `valueFormat` is shown instead.
   * Only for menuFromCommand prompts.
   */
  labelFormat?: string;
  /**
   * A Go template expression evaluated against the current form state. If it resolves to empty string or 'false', the prompt is skipped.
   */
  condition?: string;
}
export interface CustomCommandSuggestions {
  /**
   * Uses built-in logic to obtain the suggestions. One of 'authors' | 'branches' | 'files' | 'refs' | 'remotes' | 'remoteBranches' | 'tags'
   */
  preset?: 'authors' | 'branches' | 'files' | 'refs' | 'remotes' | 'remoteBranches' | 'tags';
  /**
   * Command to run such that each line in the output becomes a suggestion. Mutually exclusive with 'preset' field.
   */
  command?: string;
}
export interface CustomCommandMenuOption {
  /**
   * The first part of the label
   */
  name?: string;
  /**
   * The second part of the label
   */
  description?: string;
  /**
   * The value that will be used in the command
   */
  value?: string;
  /**
   * Keybinding to invoke this menu option without needing to navigate to it. Accepts either a single key or a sequence of alternates.
   */
  key?: string | string[];
}
export interface CustomCommandAfterHook {
  checkForConflicts?: boolean;
}
/**
 * Keybindings.
 * Each binding can be a single key or a list of keys; see https://github.com/jesseduffield/lazygit/blob/master/docs/keybindings/Custom_Keybindings.md for the syntax.
 */
export interface KeybindingConfig {
  universal?: KeybindingUniversalConfig;
  status?: KeybindingStatusConfig;
  files?: KeybindingFilesConfig;
  branches?: KeybindingBranchesConfig;
  commits?: KeybindingCommitsConfig;
  amendAttribute?: KeybindingAmendAttributeConfig;
  stash?: KeybindingStashConfig;
  commitFiles?: KeybindingCommitFilesConfig;
  main?: KeybindingMainConfig;
  submodules?: KeybindingSubmodulesConfig;
  commitMessage?: KeybindingCommitMessageConfig;
}
export interface KeybindingUniversalConfig {
  /**
   * @default ["q","<ctrl+c>"]
   */
  quit?: string | string[];
  /**
   * @default "<ctrl+z>"
   */
  suspendApp?: string | string[];
  /**
   * @default "<esc>"
   */
  return?: string | string[];
  /**
   * @default "Q"
   */
  quitWithoutChangingDirectory?: string | string[];
  /**
   * @default "<tab>"
   */
  togglePanel?: string | string[];
  /**
   * @default ["<up>","k"]
   */
  prevItem?: string | string[];
  /**
   * @default ["<down>","j"]
   */
  nextItem?: string | string[];
  /**
   * @default ","
   */
  prevPage?: string | string[];
  /**
   * @default "."
   */
  nextPage?: string | string[];
  /**
   * @default "H"
   */
  scrollLeft?: string | string[];
  /**
   * @default "L"
   */
  scrollRight?: string | string[];
  /**
   * @default ["<","<home>"]
   */
  gotoTop?: string | string[];
  /**
   * @default [">","<end>"]
   */
  gotoBottom?: string | string[];
  /**
   * @default "v"
   */
  toggleRangeSelect?: string | string[];
  /**
   * @default "<shift+down>"
   */
  rangeSelectDown?: string | string[];
  /**
   * @default "<shift+up>"
   */
  rangeSelectUp?: string | string[];
  /**
   * @default ["<left>","h","<backtab>"]
   */
  prevBlock?: string | string[];
  /**
   * @default ["<right>","l","<tab>"]
   */
  nextBlock?: string | string[];
  /**
   * @default ["1","2","3","4","5"]
   */
  jumpToBlock?: (string | string[])[];
  /**
   * @default "0"
   */
  focusMainView?: string | string[];
  /**
   * @default "<ctrl+g>"
   */
  jumpToFile?: string | string[];
  /**
   * @default ["<alt+left>","<alt+b>"]
   */
  jumpBack?: string | string[];
  /**
   * @default ["<alt+right>","<alt+f>"]
   */
  jumpForward?: string | string[];
  /**
   * @default "n"
   */
  nextMatch?: string | string[];
  /**
   * @default "N"
   */
  prevMatch?: string | string[];
  /**
   * @default "/"
   */
  startSearch?: string | string[];
  /**
   * <alt+left> on Mac
   *
   * @default "<ctrl+left>"
   */
  moveWordLeft?: string | string[];
  /**
   * <alt+right> on Mac
   *
   * @default "<ctrl+right>"
   */
  moveWordRight?: string | string[];
  /**
   * <alt+backspace> on Mac
   *
   * @default "<ctrl+backspace>"
   */
  backspaceWord?: string | string[];
  /**
   * <alt+delete> on Mac
   *
   * @default "<ctrl+delete>"
   */
  forwardDeleteWord?: string | string[];
  /**
   * @default "?"
   */
  optionMenu?: string | string[];
  /**
   * @default "<space>"
   */
  select?: string | string[];
  /**
   * @default "<enter>"
   */
  goInto?: string | string[];
  /**
   * @default "<enter>"
   */
  confirm?: string | string[];
  /**
   * @default "<enter>"
   */
  confirmMenu?: string | string[];
  /**
   * @default "<enter>"
   */
  confirmSuggestion?: string | string[];
  /**
   * <meta+enter> on Mac
   *
   * @default ["<ctrl+enter>","<ctrl+s>"]
   */
  confirmInEditor?: string | string[];
  /**
   * @default "d"
   */
  remove?: string | string[];
  /**
   * @default "n"
   */
  new?: string | string[];
  /**
   * @default "w"
   */
  newWorktree?: string | string[];
  /**
   * @default "e"
   */
  edit?: string | string[];
  /**
   * @default "o"
   */
  openFile?: string | string[];
  /**
   * @default ["<pgup>","K","<ctrl+u>"]
   */
  scrollUpMain?: string | string[];
  /**
   * @default ["<pgdown>","J","<ctrl+d>"]
   */
  scrollDownMain?: string | string[];
  /**
   * @default ":"
   */
  executeShellCommand?: string | string[];
  /**
   * @default "m"
   */
  createRebaseOptionsMenu?: string | string[];
  /**
   * 'Files' appended for legacy reasons
   *
   * @default "P"
   */
  pushFiles?: string | string[];
  /**
   * 'Files' appended for legacy reasons
   *
   * @default "p"
   */
  pullFiles?: string | string[];
  /**
   * @default "R"
   */
  refresh?: string | string[];
  /**
   * @default "<ctrl+p>"
   */
  createPatchOptionsMenu?: string | string[];
  /**
   * @default "]"
   */
  nextTab?: string | string[];
  /**
   * @default "["
   */
  prevTab?: string | string[];
  /**
   * @default "+"
   */
  nextScreenMode?: string | string[];
  /**
   * @default "_"
   */
  prevScreenMode?: string | string[];
  /**
   * @default "|"
   */
  cycleDiffRenderers?: string | string[];
  /**
   * @default "\\"
   */
  cycleDiffRenderersReverse?: string | string[];
  /**
   * @default "z"
   */
  undo?: string | string[];
  /**
   * @default "Z"
   */
  redo?: string | string[];
  /**
   * @default "<ctrl+s>"
   */
  filteringMenu?: string | string[];
  /**
   * @default ["W","<ctrl+e>"]
   */
  diffingMenu?: string | string[];
  /**
   * @default "<ctrl+o>"
   */
  copyToClipboard?: string | string[];
  /**
   * @default "<ctrl+r>"
   */
  openRecentRepos?: string | string[];
  /**
   * @default "<enter>"
   */
  submitEditorText?: string | string[];
  /**
   * @default "@"
   */
  extrasMenu?: string | string[];
  /**
   * @default "<ctrl+w>"
   */
  toggleWhitespaceInDiffView?: string | string[];
  /**
   * @default "}"
   */
  increaseContextInDiffView?: string | string[];
  /**
   * @default "{"
   */
  decreaseContextInDiffView?: string | string[];
  /**
   * @default "&"
   */
  toggleWholeFileInDiffView?: string | string[];
  /**
   * @default ")"
   */
  increaseRenameSimilarityThreshold?: string | string[];
  /**
   * @default "("
   */
  decreaseRenameSimilarityThreshold?: string | string[];
  /**
   * @default "<ctrl+t>"
   */
  openDiffTool?: string | string[];
  /**
   * @default "<alt+shift+c>"
   */
  editConfig?: string | string[];
  /**
   * @default "u"
   */
  showCommitMessage?: string | string[];
}
export interface KeybindingStatusConfig {
  /**
   * @default "u"
   */
  checkForUpdate?: string | string[];
  /**
   * @default "<enter>"
   */
  recentRepos?: string | string[];
  /**
   * @default "a"
   */
  allBranchesLogGraph?: string | string[];
  /**
   * @default "A"
   */
  allBranchesLogGraphReverse?: string | string[];
}
export interface KeybindingFilesConfig {
  /**
   * @default "c"
   */
  commitChanges?: string | string[];
  /**
   * @default "w"
   */
  commitChangesWithoutHook?: string | string[];
  /**
   * @default "A"
   */
  amendLastCommit?: string | string[];
  /**
   * @default "C"
   */
  commitChangesWithEditor?: string | string[];
  /**
   * @default "<ctrl+f>"
   */
  findBaseCommitForFixup?: string | string[];
  /**
   * @default "x"
   */
  confirmDiscard?: string | string[];
  /**
   * @default "i"
   */
  ignoreFile?: string | string[];
  /**
   * @default "r"
   */
  refreshFiles?: string | string[];
  /**
   * @default "s"
   */
  stashAllChanges?: string | string[];
  /**
   * @default "S"
   */
  viewStashOptions?: string | string[];
  /**
   * @default "a"
   */
  toggleStagedAll?: string | string[];
  /**
   * @default "D"
   */
  viewResetOptions?: string | string[];
  /**
   * @default "f"
   */
  fetch?: string | string[];
  /**
   * @default "`"
   */
  toggleTreeView?: string | string[];
  /**
   * @default "M"
   */
  openMergeOptions?: string | string[];
  /**
   * @default "<ctrl+b>"
   */
  openStatusFilter?: string | string[];
  /**
   * @default "y"
   */
  copyFileInfoToClipboard?: string | string[];
  /**
   * @default "-"
   */
  collapseAll?: string | string[];
  /**
   * @default "="
   */
  expandAll?: string | string[];
}
export interface KeybindingBranchesConfig {
  /**
   * @default "o"
   */
  createPullRequest?: string | string[];
  /**
   * @default "O"
   */
  viewPullRequestOptions?: string | string[];
  /**
   * @default "G"
   */
  openPullRequestInBrowser?: string | string[];
  /**
   * @default "<ctrl+y>"
   */
  copyPullRequestURL?: string | string[];
  /**
   * @default "c"
   */
  checkoutBranchByName?: string | string[];
  /**
   * @default "F"
   */
  forceCheckoutBranch?: string | string[];
  /**
   * @default "-"
   */
  checkoutPreviousBranch?: string | string[];
  /**
   * @default "r"
   */
  rebaseBranch?: string | string[];
  /**
   * @default "R"
   */
  renameBranch?: string | string[];
  /**
   * @default "M"
   */
  mergeIntoCurrentBranch?: string | string[];
  /**
   * @default "N"
   */
  moveCommitsToNewBranch?: string | string[];
  /**
   * @default "i"
   */
  viewGitFlowOptions?: string | string[];
  /**
   * @default "f"
   */
  fastForward?: string | string[];
  /**
   * @default "T"
   */
  createTag?: string | string[];
  /**
   * @default "P"
   */
  pushTag?: string | string[];
  /**
   * @default "u"
   */
  setUpstream?: string | string[];
  /**
   * @default "f"
   */
  fetchRemote?: string | string[];
  /**
   * @default "F"
   */
  addForkRemote?: string | string[];
  /**
   * @default "s"
   */
  sortOrder?: string | string[];
  /**
   * @default "e"
   */
  toggleShowInGraph?: string | string[];
}
export interface KeybindingCommitsConfig {
  /**
   * @default "s"
   */
  squashDown?: string | string[];
  /**
   * @default "r"
   */
  renameCommit?: string | string[];
  /**
   * @default "R"
   */
  renameCommitWithEditor?: string | string[];
  /**
   * @default "g"
   */
  viewResetOptions?: string | string[];
  /**
   * @default "f"
   */
  markCommitAsFixup?: string | string[];
  /**
   * @default "c"
   */
  setFixupMessage?: string | string[];
  /**
   * @default "F"
   */
  createFixupCommit?: string | string[];
  /**
   * @default "S"
   */
  squashAboveCommits?: string | string[];
  /**
   * @default ["<ctrl+j>","<alt-down>"]
   */
  moveDownCommit?: string | string[];
  /**
   * @default ["<ctrl+k>","<alt-up>"]
   */
  moveUpCommit?: string | string[];
  /**
   * @default "A"
   */
  amendToCommit?: string | string[];
  /**
   * @default "a"
   */
  resetCommitAuthor?: string | string[];
  /**
   * @default "p"
   */
  pickCommit?: string | string[];
  /**
   * @default "t"
   */
  revertCommit?: string | string[];
  /**
   * @default "C"
   */
  cherryPickCopy?: string | string[];
  /**
   * @default "V"
   */
  pasteCommits?: string | string[];
  /**
   * @default "B"
   */
  markCommitAsBaseForRebase?: string | string[];
  /**
   * @default "T"
   */
  tagCommit?: string | string[];
  /**
   * @default "<space>"
   */
  checkoutCommit?: string | string[];
  /**
   * @default "<ctrl+r>"
   */
  resetCherryPick?: string | string[];
  /**
   * @default "y"
   */
  copyCommitAttributeToClipboard?: string | string[];
  /**
   * @default "<ctrl+l>"
   */
  openLogMenu?: string | string[];
  /**
   * @default "o"
   */
  openInBrowser?: string | string[];
  /**
   * @default "G"
   */
  openPullRequestInBrowser?: string | string[];
  /**
   * @default "b"
   */
  viewBisectOptions?: string | string[];
  /**
   * @default "i"
   */
  startInteractiveRebase?: string | string[];
  /**
   * @default "*"
   */
  selectCommitsOfCurrentBranch?: string | string[];
}
export interface KeybindingAmendAttributeConfig {
  /**
   * @default "a"
   */
  resetAuthor?: string | string[];
  /**
   * @default "A"
   */
  setAuthor?: string | string[];
  /**
   * @default "c"
   */
  addCoAuthor?: string | string[];
}
export interface KeybindingStashConfig {
  /**
   * @default "g"
   */
  popStash?: string | string[];
  /**
   * @default "r"
   */
  renameStash?: string | string[];
}
export interface KeybindingCommitFilesConfig {
  /**
   * @default "c"
   */
  checkoutCommitFile?: string | string[];
}
export interface KeybindingMainConfig {
  /**
   * @default ["<left>","h"]
   */
  prevHunk?: string | string[];
  /**
   * @default ["<right>","l"]
   */
  nextHunk?: string | string[];
  /**
   * @default "N"
   */
  prevFile?: string | string[];
  /**
   * @default "n"
   */
  nextFile?: string | string[];
  /**
   * @default "a"
   */
  toggleSelectHunk?: string | string[];
  /**
   * @default "b"
   */
  pickBothHunks?: string | string[];
  /**
   * @default "E"
   */
  editSelectHunk?: string | string[];
  /**
   * @default "<enter>"
   */
  showOriginOfLine?: string | string[];
  /**
   * @default "M"
   */
  findMatchingDiffLine?: string | string[];
}
export interface KeybindingSubmodulesConfig {
  /**
   * @default "i"
   */
  init?: string | string[];
  /**
   * @default "u"
   */
  update?: string | string[];
  /**
   * @default "b"
   */
  bulkMenu?: string | string[];
}
export interface KeybindingCommitMessageConfig {
  /**
   * @default "<ctrl+o>"
   */
  commitMenu?: string | string[];
}
