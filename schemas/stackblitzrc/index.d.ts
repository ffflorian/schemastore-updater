/* eslint-disable */

/**
 * https://developer.stackblitz.com/docs/platform/project-config/
 */
export interface WebContainerProjectConfiguration {
  /**
   * Install npm dependencies when opening the project.
   *
   * Defaults to true. Set to false to disable.
   *
   * @default true
   */
  installDependencies?: boolean;
  /**
   * Execute a custom command when opening the project.
   *
   * If not provided, a command may be inferred based on the project files (e.g. running `npm start`).
   *
   * @default true
   */
  startCommand?: boolean | string;
  env?: ExposeEnvironmentVariablesToTheTerminal;
}
export interface ExposeEnvironmentVariablesToTheTerminal {
  [k: string]: boolean | string | number | undefined;
}
