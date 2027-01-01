/* eslint-disable */

/**
 * Global settings
 * https://github.com/yamnikov-oleg/projektor#configuration
 */
export interface Settings {
  /**
   * keybinding
   *
   * A daemon keybinding
   * https://github.com/yamnikov-oleg/projektor#configuration
   *
   * @default "Mod4-q"
   */
  keybind?: string;
  /**
   * A delay between daemon run with '-dry' flag
   * https://github.com/yamnikov-oleg/projektor#configuration
   *
   * @default 60
   */
  forcecacheinterval?: number;
  enabledcategories?: EnabledCategories;
  history?: History;
  url?: Url;
  websearch?: Websearch;
  ui?: Ui;
}
/**
 * Global enabled category settings
 * https://github.com/yamnikov-oleg/projektor#configuration
 */
export interface EnabledCategories {
  /**
   * calculator
   *
   * Whether to enable calculator
   * https://github.com/yamnikov-oleg/projektor#configuration
   *
   * @default true
   */
  calc?: boolean;
  /**
   * Whether to show history
   * https://github.com/yamnikov-oleg/projektor#configuration
   *
   * @default true
   */
  history?: boolean;
  /**
   * applications
   *
   * Whether to show applications
   * https://github.com/yamnikov-oleg/projektor#configuration
   *
   * @default true
   */
  apps?: boolean;
  /**
   * Whether to show urls
   * https://github.com/yamnikov-oleg/projektor#configuration
   *
   * @default true
   */
  url?: boolean;
  /**
   * Whether to show commands
   * https://github.com/yamnikov-oleg/projektor#configuration
   *
   * @default true
   */
  commands?: boolean;
  /**
   * Whether to show files
   * https://github.com/yamnikov-oleg/projektor#configuration
   *
   * @default true
   */
  files?: boolean;
  /**
   * Whether to allow web search
   * https://github.com/yamnikov-oleg/projektor#configuration
   *
   * @default true
   */
  websearch?: boolean;
}
/**
 * Global history settings
 * https://github.com/yamnikov-oleg/projektor#configuration
 */
export interface History {
  /**
   * A capacity
   * https://github.com/yamnikov-oleg/projektor#configuration
   *
   * @default 40
   */
  capacity?: number;
}
/**
 * Global url settings
 * https://github.com/yamnikov-oleg/projektor#configuration
 */
export interface Url {
  /**
   * icon
   *
   * An icon
   * https://github.com/yamnikov-oleg/projektor#configuration
   *
   * @default "web-browser"
   */
  capacity?: string;
}
/**
 * Global web search settings
 * https://github.com/yamnikov-oleg/projektor#configuration
 */
export interface Websearch {
  /**
   * A url template
   * https://github.com/yamnikov-oleg/projektor#configuration
   *
   * @default "https://google.com/search?q=%s"
   */
  engine?: string;
  /**
   * An entry icon
   * https://github.com/yamnikov-oleg/projektor#configuration
   *
   * @default "web-browser"
   */
  icon?: string;
}
/**
 * Global UI settings
 * https://github.com/yamnikov-oleg/projektor#configuration
 */
export interface Ui {
  /**
   * A width
   * https://github.com/yamnikov-oleg/projektor#configuration
   *
   * @default "600"
   */
  width?: string;
  /**
   * A height
   * https://github.com/yamnikov-oleg/projektor#configuration
   *
   * @default "300"
   */
  height?: string;
}
