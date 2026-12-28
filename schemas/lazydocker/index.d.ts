/* eslint-disable */

/**
 * A scroll height
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type ScrollHeight = number;
/**
 * A language
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type Language = 'auto' | 'en' | 'pl' | 'nl' | 'de' | 'tr' | 'fr' | 'zh' | 'es' | 'pt';
/**
 * A window border style
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type Border = 'rounded' | 'single' | 'double' | 'hidden';
/**
 * Whether you can scroll past the bottom of the main view
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type ScrollPastBottom = boolean;
/**
 * Whether to ignore mouse events. Despite the name, setting this to true turns mouse support off
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type MouseEvents = boolean;
/**
 * An active border color
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 *
 * @minItems 1
 */
export type ActiveBorderColor = [
  Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1,
  ...(Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1)[]
];
export type Color =
  | (
      | 'black'
      | 'red'
      | 'green'
      | 'yellow'
      | 'blue'
      | 'magenta'
      | 'cyan'
      | 'white'
      | 'bold'
      | 'default'
      | 'reverse'
      | 'underline'
      | 'strikethrough'
    )
  | {
      [k: string]: unknown | undefined;
    };
export type Color1 = string;
/**
 * An inactive border color
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 *
 * @minItems 1
 */
export type InactiveBorderColor = [
  Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1,
  ...(Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1)[]
];
/**
 * A selected line background color
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 *
 * @minItems 1
 */
export type SelectedLineBackgroundColor = [
  Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1,
  ...(Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1)[]
];
/**
 * An option text color
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 *
 * @minItems 1
 */
export type OptionsTextColor = [
  Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1,
  ...(Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1 &
    Color &
    Color1)[]
];
/**
 * Whether the containers panel lists every container from `docker ps -a` instead of only those not linked to a service
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type ShowAllContainers = boolean;
/**
 * Whether to return immediately
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type ReturnImmediately = boolean;
/**
 * Whether to wrap main panel
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type WrapMainPanel = boolean;
/**
 * Whether to sort containers the legacy way instead of by status
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type LegacySortContainers = boolean;
/**
 * A side panel ratio of screen's width
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type SidePanelWidth = number;
/**
 * Whether to show bottom line
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type ShowBottomLine = boolean;
/**
 * Whether to expand focused side panel
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type ExpandFocusedSidePanel = boolean;
/**
 * A screen mode
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type ScreenMode = 'normal' | 'half' | 'fullscreen';
/**
 * A style of container status and it's health display
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type ContainerStatusHealthStyle = 'long' | 'short' | 'icon';
/**
 * Whether to ask for confirmation when quitting with esc or q
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type ConfirmOnQuit = boolean;
/**
 * Whether to show timestamps
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type Timestamps = boolean;
/**
 * A start time
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type Since = string;
/**
 * A last line count
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type Tail = string | number;
/**
 * A docker compose command
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type DockerCompose = string;
/**
 * A restart service command
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type RestartService = string;
/**
 * An up command
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type Up = string;
/**
 * A down command
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type Down = string;
/**
 * A down with volumes command
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type DownWithVolumes = string;
/**
 * An up service command
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type UpService = string;
/**
 * A start service command
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type StartService = string;
/**
 * A stop service command
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type StopService = string;
/**
 * A service logs command
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type ServiceLogs = string;
/**
 * A view service logs command
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type ViewServiceLogs = string;
/**
 * A rebuild service command
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type RebuildService = string;
/**
 * A recreate service command
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type RecreateService = string;
/**
 * An all logs command
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type AllLogs = string;
/**
 * A view al logs command
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type ViewAlLogs = string;
/**
 * A docker compose config command
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type DockerComposeConfig = string;
/**
 * A check docker compose config command
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type CheckDockerComposeConfig = string;
/**
 * A service top command
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type ServiceTop = string;
/**
 * An open command
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type OpenCommand = string;
/**
 * An open link command
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type OpenLinkCommand = string;
/**
 * A caption
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type Caption = string;
/**
 * A path
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type StatPath = string;
/**
 * A color
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type Color2 = (
  | (
      | 'black'
      | 'red'
      | 'green'
      | 'yellow'
      | 'blue'
      | 'magenta'
      | 'cyan'
      | 'white'
      | 'bold'
      | 'default'
      | 'reverse'
      | 'underline'
      | 'strikethrough'
    )
  | {
      [k: string]: unknown | undefined;
    }
) &
  string;
/**
 * A minimum value to display. Only used when minType is 'static'
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type Min = number;
/**
 * A maximum value to display. Only used when maxType is 'static'
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type Max = number;
/**
 * Where the minimum comes from: '' uses the minimum of the data set, 'static' uses min
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type MinType = '' | 'static';
/**
 * Where the maximum comes from: '' uses the maximum of the data set, 'static' uses max
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type MaxType = '' | 'static';
/**
 * A graph height in characters
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type Height = number;
/**
 * Graph settings
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type Graphs = {
  caption?: Caption;
  statPath?: StatPath;
  color?: Color2;
  min?: Min;
  max?: Max;
  minType?: MinType;
  maxType?: MaxType;
  height?: Height;
  [k: string]: unknown | undefined;
}[];
/**
 * How long to collect container stats for, as a Go duration
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type MaxDuration = string;
/**
 * A name
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type Name = string;
/**
 * Whether to attach
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type Attach = boolean;
/**
 * Whether to run the command through a shell
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type Shell = boolean;
/**
 * A command
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type Command = string;
/**
 * Service names
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 *
 * Items: A service name
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type ServiceNames = string[];
/**
 * Custom commands for containers
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type Containers = CustomCommand[];
/**
 * Custom commands for services
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type Services = CustomCommand[];
/**
 * Custom commands for images
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type Images = CustomCommand[];
/**
 * Custom commands for volumes
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type Volumes = CustomCommand[];
/**
 * Custom commands for networks
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type Networks = CustomCommand[];
/**
 * A replacement
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type Replacement = string;

/**
 * Settings
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export interface UiSettings {
  gui?: Gui;
  confirmOnQuit?: ConfirmOnQuit;
  logs?: Logs;
  commandTemplates?: CommandTemplates;
  oS?: Os;
  stats?: Stats;
  customCommands?: CustomCommands;
  bulkCommands?: BulkCommands;
  replacements?: Replacements;
  [k: string]: unknown | undefined;
}
/**
 * UI settings
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export interface Gui {
  scrollHeight?: ScrollHeight;
  language?: Language;
  border?: Border;
  scrollPastBottom?: ScrollPastBottom;
  mouseEvents?: MouseEvents;
  theme?: Theme;
  showAllContainers?: ShowAllContainers;
  returnImmediately?: ReturnImmediately;
  wrapMainPanel?: WrapMainPanel;
  legacySortContainers?: LegacySortContainers;
  sidePanelWidth?: SidePanelWidth;
  showBottomLine?: ShowBottomLine;
  expandFocusedSidePanel?: ExpandFocusedSidePanel;
  screenMode?: ScreenMode;
  containerStatusHealthStyle?: ContainerStatusHealthStyle;
  [k: string]: unknown | undefined;
}
/**
 * Theme settings
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export interface Theme {
  activeBorderColor?: ActiveBorderColor;
  inactiveBorderColor?: InactiveBorderColor;
  selectedLineBgColor?: SelectedLineBackgroundColor;
  optionsTextColor?: OptionsTextColor;
  [k: string]: unknown | undefined;
}
/**
 * Log settings
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export interface Logs {
  timestamps?: Timestamps;
  since?: Since;
  tail?: Tail;
  [k: string]: unknown | undefined;
}
/**
 * Command templates
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export interface CommandTemplates {
  dockerCompose?: DockerCompose;
  restartService?: RestartService;
  up?: Up;
  down?: Down;
  downWithVolumes?: DownWithVolumes;
  upService?: UpService;
  startService?: StartService;
  stopService?: StopService;
  serviceLogs?: ServiceLogs;
  viewServiceLogs?: ViewServiceLogs;
  rebuildService?: RebuildService;
  recreateService?: RecreateService;
  allLogs?: AllLogs;
  viewAlLogs?: ViewAlLogs;
  dockerComposeConfig?: DockerComposeConfig;
  checkDockerComposeConfig?: CheckDockerComposeConfig;
  serviceTop?: ServiceTop;
  [k: string]: unknown | undefined;
}
/**
 * OS settings
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export interface Os {
  openCommand?: OpenCommand;
  openLinkCommand?: OpenLinkCommand;
  [k: string]: unknown | undefined;
}
/**
 * Statistic settings
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export interface Stats {
  graphs?: Graphs;
  maxDuration?: MaxDuration;
  [k: string]: unknown | undefined;
}
/**
 * Custom commands
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export interface CustomCommands {
  containers?: Containers;
  services?: Services;
  images?: Images;
  volumes?: Volumes;
  networks?: Networks;
  [k: string]: unknown | undefined;
}
export interface CustomCommand {
  name?: Name;
  attach?: Attach;
  shell?: Shell;
  command?: Command;
  serviceNames?: ServiceNames;
  [k: string]: unknown | undefined;
}
/**
 * Commands that apply to every item in a panel, such as stopping all services or pruning all images
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export interface BulkCommands {
  containers?: Containers;
  services?: Services;
  images?: Images;
  volumes?: Volumes;
  networks?: Networks;
  [k: string]: unknown | undefined;
}
/**
 * Replacement settings
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export interface Replacements {
  imageNamePrefixes?: ImageNamePrefixes;
  [k: string]: unknown | undefined;
}
/**
 * Image name prefixes to replace, mapped to the text shown instead
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export interface ImageNamePrefixes {
  [k: string]: Replacement | undefined;
}
