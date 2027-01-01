/* eslint-disable */

/**
 * A command
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#available-commands
 */
export type Command = string;
/**
 * Commands to execute
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#available-commands
 */
export type Commands = Command[];
/**
 * Trigger for cursor jump
 */
export type Trigger = 'monitor_focus' | 'window_focus';
/**
 * How windows should be hidden when switching workspaces
 */
export type HideMethod = 'cloak' | 'hide' | 'place_in_corner';
/**
 * Gap between windows and the screen edge. Can be a single string or an object with per-edge values
 */
export type OuterGap =
  | string
  | {
      top?: string;
      right?: string;
      bottom?: string;
      left?: string;
    };
/**
 * Gap between a single window and the screen edge when it's the only window in the workspace. Same format as outer_gap
 */
export type SingleWindowOuterGap =
  | string
  | {
      top?: string;
      right?: string;
      bottom?: string;
      left?: string;
    };
export type Color = string;
export type Style = 'square' | 'rounded' | 'small_rounded';
export type Opacity = string;
/**
 * New windows are created in this state whenever possible
 */
export type InitialState = 'tiling' | 'floating';
export type Length = string;
export type BackgroundProperty = Color;
export type ForegroundProperty = Color;
export type FontFamily = string;
export type FontSizeProperty = Length;
export type FontWeight = number;
export type BorderWidth = string;
export type BorderColorProperty = Color;
/**
 * Items: Component settings
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-component-configuration
 */
export type Components = [
  {
    type: Type;
    /**
     * @default "0 10px 0 0"
     */
    margin?: Margin;
    /**
     * @default "0"
     */
    padding?: ComponentPaddingProperty;
    /**
     * @default "1"
     */
    opacity?: ComponentOpacityProperty;
    /**
     * @default "#101010"
     */
    background?: ComponentBackgroundProperty;
    /**
     * @default "white"
     */
    foreground?: ComponentForegroundProperty;
    /**
     * @default "Segoe UI"
     */
    font_family?: ComponentFontFamilyProperty;
    /**
     * @default "13px"
     */
    font_size?: ComponentFontSizeProperty;
    /**
     * @default 400
     */
    font_weight?: ComponentFontWeightProperty;
    /**
     * @default "0"
     */
    border_width?: ComponentBorderWidthProperty;
    /**
     * @default "blue"
     */
    border_color?: ComponentBorderColorProperty;
    [k: string]: unknown | undefined;
  },
  ...{
    type: Type;
    /**
     * @default "0 10px 0 0"
     */
    margin?: Margin;
    /**
     * @default "0"
     */
    padding?: ComponentPaddingProperty;
    /**
     * @default "1"
     */
    opacity?: ComponentOpacityProperty;
    /**
     * @default "#101010"
     */
    background?: ComponentBackgroundProperty;
    /**
     * @default "white"
     */
    foreground?: ComponentForegroundProperty;
    /**
     * @default "Segoe UI"
     */
    font_family?: ComponentFontFamilyProperty;
    /**
     * @default "13px"
     */
    font_size?: ComponentFontSizeProperty;
    /**
     * @default 400
     */
    font_weight?: ComponentFontWeightProperty;
    /**
     * @default "0"
     */
    border_width?: ComponentBorderWidthProperty;
    /**
     * @default "blue"
     */
    border_color?: ComponentBorderColorProperty;
    [k: string]: unknown | undefined;
  }[]
];
/**
 * A type of the component
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-component-configuration
 */
export type Type = string;
/**
 * A margin of the component
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-component-configuration
 */
export type Margin = string;
/**
 * A padding of the component
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-component-configuration
 */
export type ComponentPaddingProperty = Padding;
export type Padding = string;
/**
 * An opacity of the component
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-component-configuration
 */
export type ComponentOpacityProperty = Opacity;
/**
 * A background of the component
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-component-configuration
 */
export type ComponentBackgroundProperty = BackgroundProperty;
/**
 * A foreground of the component
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-component-configuration
 */
export type ComponentForegroundProperty = ForegroundProperty;
/**
 * A font family of the component
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-component-configuration
 */
export type ComponentFontFamilyProperty = FontFamily;
/**
 * A font size of the component
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-component-configuration
 */
export type ComponentFontSizeProperty = FontSizeProperty;
/**
 * A font weight of the component
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-component-configuration
 */
export type ComponentFontWeightProperty = FontWeight;
/**
 * A border width of the component
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-component-configuration
 */
export type ComponentBorderWidthProperty = BorderWidth;
/**
 * A border color of the component
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-component-configuration
 */
export type ComponentBorderColorProperty = BorderColorProperty;
/**
 * Workspace settings
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#workspaces
 */
export type Workspaces = {
  /**
   * The name of the workspace
   */
  name: string;
  /**
   * Whether to keep the workspace alive when it has no windows
   */
  keep_alive?: boolean;
  /**
   * Optional display name for the workspace, used in 3rd-party apps like Zebar
   */
  display_name?: string;
  /**
   * Bind the workspace to a specific monitor index
   */
  bind_to_monitor?: number;
}[];
/**
 * Match criteria for this window rule. All criteria within a match item are ANDed together. Multiple match items are ORed together
 */
export type Match = [MatchCriterion, ...MatchCriterion[]];
/**
 * Window events that trigger this rule. Defaults to [Manage, TitleChange]
 */
export type On = ['focus' | 'manage' | 'title_change', ...('focus' | 'manage' | 'title_change')[]];
/**
 * Window rule settings
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#window-rules
 */
export type WindowRules = {
  commands: Commands;
  match: Match;
  on?: On;
  /**
   * Whether to only run this rule once per window
   *
   * @default false
   */
  run_once?: boolean;
}[];
export type Keybindings = [Keybinding, ...Keybinding[]];
/**
 * Keybindings
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#keybindings
 */
export type Bindings = [Binding, ...Binding[]];
/**
 * A keybinding
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#keybindings
 */
export type Binding = string;
/**
 * Binding mode settings
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#binding-modes
 */
export type BindingModes = {
  /**
   * The name of the binding mode
   */
  name: string;
  /**
   * Optional display name for the binding mode
   */
  display_name?: string;
  /**
   * Keybindings for this binding mode
   */
  keybindings: Keybindings;
}[];

export interface Glazewm {
  general?: General;
  gaps?: Gaps;
  window_effects?: WindowEffects;
  window_behavior?: WindowBehavior;
  bar?: Bar;
  workspaces?: Workspaces;
  window_rules?: WindowRules;
  binding_modes?: BindingModes;
  /**
   * Global keybinding settings
   * https://github.com/glzr-io/glazewm?tab=readme-ov-file#keybindings
   */
  keybindings?: Keybindings;
  [k: string]: unknown | undefined;
}
/**
 * General settings
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#general-configuration
 */
export interface General {
  /**
   * Commands to run when the WM has started
   */
  startup_commands?: Commands;
  /**
   * Commands to run just before the WM is shutdown
   */
  shutdown_commands?: Commands;
  /**
   * Commands to run after the WM config is reloaded
   */
  config_reload_commands?: Commands;
  /**
   * Whether to automatically focus windows underneath the cursor
   *
   * @default false
   */
  focus_follows_cursor?: boolean;
  /**
   * Whether to switch back and forth between the previously focused workspace when focusing the current workspace
   *
   * @default false
   */
  toggle_workspace_on_refocus?: boolean;
  cursor_jump?: CursorJump;
  /**
   * @default "cloak"
   */
  hide_method?: HideMethod;
  /**
   * Affects which windows get shown in the native Windows taskbar. Has no effect if hide_method is 'hide'
   *
   * @default false
   */
  show_all_in_taskbar?: boolean;
}
/**
 * Cursor jump settings
 */
export interface CursorJump {
  /**
   * Whether to automatically move the cursor on the specified trigger
   *
   * @default true
   */
  enabled?: boolean;
  /**
   * @default "monitor_focus"
   */
  trigger?: Trigger;
}
/**
 * Gap settings
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#gaps
 */
export interface Gaps {
  /**
   * Whether to scale the gaps with the DPI of the monitor
   *
   * @default true
   */
  scale_with_dpi?: boolean;
  /**
   * Gap between adjacent windows
   *
   * @default "20px"
   */
  inner_gap?: string;
  outer_gap?: OuterGap;
  single_window_outer_gap?: SingleWindowOuterGap;
}
/**
 * Window effect settings
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#window-effects
 */
export interface WindowEffects {
  focused_window?: FocusedWindow;
  other_windows?: OtherWindows;
}
/**
 * Visual effects to apply to the focused window
 */
export interface FocusedWindow {
  /**
   * Highlight the window with a colored border. Exclusive to Windows 11 due to API limitations
   */
  border?: Border;
  hide_title_bar?: HideTitleBar;
  /**
   * Change the corner style of the window's frame. Exclusive to Windows 11 due to API limitations
   */
  corner_style?: CornerStyle;
  transparency?: Transparency;
}
export interface Border {
  /**
   * @default true
   */
  enabled?: boolean;
  color?: Color;
}
/**
 * Remove the title bar from the window's frame
 */
export interface HideTitleBar {
  /**
   * @default false
   */
  enabled?: boolean;
}
export interface CornerStyle {
  /**
   * @default false
   */
  enabled?: boolean;
  /**
   * @default "square"
   */
  style?: Style;
}
/**
 * Change the transparency of the window
 */
export interface Transparency {
  /**
   * @default false
   */
  enabled?: boolean;
  opacity?: Opacity;
}
/**
 * Visual effects to apply to non-focused windows
 */
export interface OtherWindows {
  /**
   * Highlight the window with a colored border
   */
  border?: Border;
  hide_title_bar?: HideTitleBar;
  /**
   * Change the corner style of the window's frame
   */
  corner_style?: CornerStyle;
  transparency?: Transparency;
}
/**
 * Window behavior settings
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#window-behavior
 */
export interface WindowBehavior {
  /**
   * @default "tiling"
   */
  initial_state?: InitialState;
  state_defaults?: StateDefaults;
}
/**
 * Default options for when a new window is created
 */
export interface StateDefaults {
  floating?: Floating;
  fullscreen?: Fullscreen;
}
/**
 * Default options for floating windows
 */
export interface Floating {
  /**
   * Whether to center floating windows by default
   *
   * @default true
   */
  centered?: boolean;
  /**
   * Whether to show floating windows as always on top
   *
   * @default false
   */
  shown_on_top?: boolean;
}
/**
 * Default options for fullscreen windows
 */
export interface Fullscreen {
  /**
   * Maximize the window if possible
   *
   * @default false
   */
  maximized?: boolean;
  /**
   * Whether to show fullscreen windows as always on top
   *
   * @default false
   */
  shown_on_top?: boolean;
}
/**
 * Bar settings
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-configuration
 */
export interface Bar {
  /**
   * A height of the bar
   * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-configuration
   *
   * @default "40px"
   */
  height?: Length;
  /**
   * An opacity of the bar
   * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-configuration
   *
   * @default "1"
   */
  opacity?: Opacity;
  /**
   * A background of the bar
   * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-configuration
   *
   * @default "#101010"
   */
  background?: BackgroundProperty;
  /**
   * A foreground of the bar
   * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-configuration
   *
   * @default "white"
   */
  foreground?: ForegroundProperty;
  /**
   * A font family of the bar
   * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-configuration
   *
   * @default "Segoe UI"
   */
  font_family?: FontFamily;
  /**
   * A font size of the bar
   * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-configuration
   *
   * @default "13px"
   */
  font_size?: FontSizeProperty;
  /**
   * A font weight of the bar
   * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-configuration
   *
   * @default 400
   */
  font_weight?: FontWeight;
  /**
   * A border width of the bar
   * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-configuration
   *
   * @default "0"
   */
  border_width?: BorderWidth;
  /**
   * A border color of the bar
   * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-configuration
   *
   * @default "blue"
   */
  border_color?: BorderColorProperty;
  /**
   * A padding of the bar
   * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-configuration
   *
   * @default "4px 6px 4px 6px"
   */
  padding?: string;
  /**
   * A horizontal offset of the bar
   * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-configuration
   *
   * @default 0
   */
  offset_x?: number;
  /**
   * A vertical offset of the bar
   * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-configuration
   *
   * @default 0
   */
  offset_y?: number;
  /**
   * A border radius of the bar
   * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-configuration
   *
   * @default 0
   */
  border_radius?: number;
  /**
   * Left component settings
   * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-configuration
   */
  components_left?: Components;
  /**
   * Center component settings
   * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-configuration
   */
  components_center?: Components;
  /**
   * Right component settings
   * https://github.com/glzr-io/glazewm?tab=readme-ov-file#bar-configuration
   */
  components_right?: Components;
}
/**
 * A match criterion for window rules
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#window-rules
 */
export interface MatchCriterion {
  window_process?: WindowProcess;
  window_title?: WindowTitle;
  window_class?: WindowClass;
}
/**
 * Match by window process name
 */
export interface WindowProcess {
  /**
   * Exact match for the window process name
   */
  equals?: string;
  /**
   * Substring match for the window process name
   */
  includes?: string;
  /**
   * Regex match for the window process name
   */
  regex?: string;
  /**
   * Negative exact match for the window process name
   */
  not_equals?: string;
  /**
   * Negative regex match for the window process name
   */
  not_regex?: string;
}
/**
 * Match by window title
 */
export interface WindowTitle {
  /**
   * Exact match for the window title
   */
  equals?: string;
  /**
   * Substring match for the window title
   */
  includes?: string;
  /**
   * Regex match for the window title
   */
  regex?: string;
  /**
   * Negative exact match for the window title
   */
  not_equals?: string;
  /**
   * Negative regex match for the window title
   */
  not_regex?: string;
}
/**
 * Match by window class name
 */
export interface WindowClass {
  /**
   * Exact match for the window class name
   */
  equals?: string;
  /**
   * Substring match for the window class name
   */
  includes?: string;
  /**
   * Regex match for the window class name
   */
  regex?: string;
  /**
   * Negative exact match for the window class name
   */
  not_equals?: string;
  /**
   * Negative regex match for the window class name
   */
  not_regex?: string;
}
/**
 * A keybinding object
 * https://github.com/glzr-io/glazewm?tab=readme-ov-file#keybindings
 */
export interface Keybinding {
  commands: Commands;
  bindings: Bindings;
}
