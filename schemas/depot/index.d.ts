/* eslint-disable */

/**
 * Depot project configuration. Tells the Depot CLI which project to use for container builds.
 * https://depot.dev/docs/container-builds/quickstart
 */
export interface Depot {
  /**
   * The Depot project ID.
   * https://depot.dev/docs/container-builds/quickstart
   */
  id: string;
  [k: string]: unknown | undefined;
}
