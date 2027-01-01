/* eslint-disable */

/**
 * Configuration file for Specmatic, a contract-driven testing tool
 * https://specmatic.io/documentation/
 */
export interface SpecmaticConfiguration {
  /**
   * @default 2
   */
  version: number;
  [k: string]: unknown | undefined;
}
