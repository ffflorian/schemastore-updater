/* eslint-disable */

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
 * An active border color
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type ActiveBorderColor = [Color, ...Color[]];
export type Color =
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
  | (string & {});
/**
 * An inactive border color
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type InactiveBorderColor = [Color, ...Color[]];
/**
 * A selected line background color
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type SelectedLineBackgroundColor = [Color, ...Color[]];
/**
 * An option text color
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type OptionsTextColor = [Color, ...Color[]];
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
 * Graph settings
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export type Graphs = {
  /**
   * A caption
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   */
  caption?: string;
  /**
   * A path
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   */
  statPath?: string;
  /**
   * A color
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   */
  color?: Color;
  /**
   * A minimum value to display. Only used when minType is 'static'
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   */
  min?: number;
  /**
   * A maximum value to display. Only used when maxType is 'static'
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   */
  max?: number;
  /**
   * @default ""
   */
  minType?: MinType;
  /**
   * @default ""
   */
  maxType?: MaxType;
  /**
   * A graph height in characters
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   */
  height?: number;
  [k: string]: unknown | undefined;
}[];
export type CustomCommandList = CustomCommand[];

/**
 * Settings
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export interface UiSettings {
  gui?: Gui;
  /**
   * Whether to ask for confirmation when quitting with esc or q
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default false
   */
  confirmOnQuit?: boolean;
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
  /**
   * A scroll height
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default 2
   */
  scrollHeight?: number;
  /**
   * @default "auto"
   */
  language?: Language;
  /**
   * @default "rounded"
   */
  border?: Border;
  /**
   * Whether you can scroll past the bottom of the main view
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default false
   */
  scrollPastBottom?: boolean;
  /**
   * Whether to ignore mouse events. Despite the name, setting this to true turns mouse support off
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default false
   */
  mouseEvents?: boolean;
  theme?: Theme;
  /**
   * Whether the containers panel lists every container from `docker ps -a` instead of only those not linked to a service
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default false
   */
  showAllContainers?: boolean;
  /**
   * Whether to return immediately
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default false
   */
  returnImmediately?: boolean;
  /**
   * Whether to wrap main panel
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default true
   */
  wrapMainPanel?: boolean;
  /**
   * Whether to sort containers the legacy way instead of by status
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default false
   */
  legacySortContainers?: boolean;
  /**
   * A side panel ratio of screen's width
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default 0.3333
   */
  sidePanelWidth?: number;
  /**
   * Whether to show bottom line
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default true
   */
  showBottomLine?: boolean;
  /**
   * Whether to expand focused side panel
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default false
   */
  expandFocusedSidePanel?: boolean;
  /**
   * @default "normal"
   */
  screenMode?: ScreenMode;
  /**
   * @default "long"
   */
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
  /**
   * Whether to show timestamps
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default false
   */
  timestamps?: boolean;
  /**
   * A start time
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default "60m"
   */
  since?: string;
  /**
   * A last line count
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default ""
   */
  tail?: string | number;
  [k: string]: unknown | undefined;
}
/**
 * Command templates
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export interface CommandTemplates {
  /**
   * A docker compose command
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default "docker compose"
   */
  dockerCompose?: string;
  /**
   * A restart service command
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default "{{ .DockerCompose }} restart {{ .Service.Name }}"
   */
  restartService?: string;
  /**
   * An up command
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default "{{ .DockerCompose }} up -d"
   */
  up?: string;
  /**
   * A down command
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default "{{ .DockerCompose }} down"
   */
  down?: string;
  /**
   * A down with volumes command
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default "{{ .DockerCompose }} down --volumes"
   */
  downWithVolumes?: string;
  /**
   * An up service command
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default "{{ .DockerCompose }} up -d {{ .Service.Name }}"
   */
  upService?: string;
  /**
   * A start service command
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default "{{ .DockerCompose }} start {{ .Service.Name }}"
   */
  startService?: string;
  /**
   * A stop service command
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default "{{ .DockerCompose }} stop {{ .Service.Name }}"
   */
  stopService?: string;
  /**
   * A service logs command
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default "{{ .DockerCompose }} logs --since=60m --follow {{ .Service.Name }}"
   */
  serviceLogs?: string;
  /**
   * A view service logs command
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default "{{ .DockerCompose }} logs --follow {{ .Service.Name }}"
   */
  viewServiceLogs?: string;
  /**
   * A rebuild service command
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default "{{ .DockerCompose }} up -d --build {{ .Service.Name }}"
   */
  rebuildService?: string;
  /**
   * A recreate service command
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default "{{ .DockerCompose }} up -d --force-recreate {{ .Service.Name }}"
   */
  recreateService?: string;
  /**
   * An all logs command
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default "{{ .DockerCompose }} logs --tail=300 --follow"
   */
  allLogs?: string;
  /**
   * A view al logs command
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default "{{ .DockerCompose }} logs"
   */
  viewAlLogs?: string;
  /**
   * A docker compose config command
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default "{{ .DockerCompose }} config"
   */
  dockerComposeConfig?: string;
  /**
   * A check docker compose config command
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default "{{ .DockerCompose }} config --quiet"
   */
  checkDockerComposeConfig?: string;
  /**
   * A service top command
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default "{{ .DockerCompose }} top {{ .Service.Name }}"
   */
  serviceTop?: string;
  [k: string]: unknown | undefined;
}
/**
 * OS settings
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export interface Os {
  /**
   * An open command
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default "open {{filename}}"
   */
  openCommand?: string;
  /**
   * An open link command
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default "open {{link}}"
   */
  openLinkCommand?: string;
  [k: string]: unknown | undefined;
}
/**
 * Statistic settings
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export interface Stats {
  graphs?: Graphs;
  /**
   * How long to collect container stats for, as a Go duration
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default "3m"
   */
  maxDuration?: string;
  [k: string]: unknown | undefined;
}
/**
 * Custom commands
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export interface CustomCommands {
  /**
   * Custom commands for containers
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   */
  containers?: CustomCommandList;
  /**
   * Custom commands for services
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   */
  services?: CustomCommandList;
  /**
   * Custom commands for images
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   */
  images?: CustomCommandList;
  /**
   * Custom commands for volumes
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   */
  volumes?: CustomCommandList;
  /**
   * Custom commands for networks
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   */
  networks?: CustomCommandList;
  [k: string]: unknown | undefined;
}
export interface CustomCommand {
  /**
   * A name
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   */
  name?: string;
  /**
   * Whether to attach
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   */
  attach?: boolean;
  /**
   * Whether to run the command through a shell
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default false
   */
  shell?: boolean;
  /**
   * A command
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   */
  command?: string;
  /**
   * Service names
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * Items: A service name
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   *
   * @default []
   */
  serviceNames?: string[];
  [k: string]: unknown | undefined;
}
/**
 * Commands that apply to every item in a panel, such as stopping all services or pruning all images
 * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
 */
export interface BulkCommands {
  /**
   * Bulk commands for containers
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   */
  containers?: CustomCommandList;
  /**
   * Bulk commands for services
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   */
  services?: CustomCommandList;
  /**
   * Bulk commands for images
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   */
  images?: CustomCommandList;
  /**
   * Bulk commands for volumes
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   */
  volumes?: CustomCommandList;
  /**
   * Bulk commands for networks
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   */
  networks?: CustomCommandList;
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
  /**
   * replacement
   *
   * A replacement
   * https://github.com/jesseduffield/lazydocker/blob/master/docs/Config.md#default
   */
  [k: string]: string | undefined;
}
