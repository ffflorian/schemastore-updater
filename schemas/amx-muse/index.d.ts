/* eslint-disable */

/**
 * The language the program is written in
 */
export type ProgrammingLanguage = 'groovy' | 'javascript' | 'python';

/**
 * A MUSE program descriptor file
 */
export interface AmxMuse {
  /**
   * Program ID
   *
   * Globally unique program ID, special characters are not allowed
   */
  id: string;
  /**
   * Program Description
   *
   * A description of the program that may be used by user interfaces
   */
  description?: string;
  /**
   * Auto-start Disabled
   *
   * Disable the auto-start of the script on system boot
   *
   * @default false
   */
  disabled?: boolean;
  envvars?: EnvironmentVariables;
  /**
   * Program Scope
   *
   * The scope (location) to which the script belongs. Leave blank for global scope
   */
  scope?: string;
  provider: ProgrammingLanguage;
  /**
   * Program File Name
   *
   * The file name of the main entry point of the program. Defaults to index.<extension>
   *
   * @default "index.{groovy,js,py}"
   */
  script?: string;
  [k: string]: unknown | undefined;
}
/**
 * Name/Value pairs that can be used to set configuration of a program
 */
export interface EnvironmentVariables {
  [k: string]: string | undefined;
}
