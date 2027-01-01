/* eslint-disable */

/**
 * Used to configure any part of AnyWork automation.
 */
export interface AnyWorkAutomationConfigurationSchema {
  /**
   * type of configuration, means who will use this configuration.
   */
  ctype: string;
  /**
   * Version of configuration. The reader will parse configuration based on this.
   *
   * @default 1
   */
  cversion: number;
  [k: string]: unknown | undefined;
}
