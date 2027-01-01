/* eslint-disable */

/**
 * AnyWork automation config schema
 */
export interface AnyWorkAutomationConfig {
  /**
   * A configuration type
   */
  ctype: string;
  /**
   * A configuration version of configuration
   *
   * @default 1
   */
  cversion: number;
  [k: string]: unknown | undefined;
}
