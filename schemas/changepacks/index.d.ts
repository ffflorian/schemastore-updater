/* eslint-disable */

export interface ChangepacksConfiguration {
  /**
   * @default "main"
   */
  baseBranch?: string;
  /**
   * @default []
   */
  ignore?: string[];
  /**
   * @default null
   */
  latestPackage?: string | null;
  /**
   * @default {}
   */
  publish?: {
    [k: string]: string | undefined;
  };
  /**
   * Dependency rules for forced updates.
   * Key: glob pattern for trigger packages (e.g., "crates/*")
   * Value: list of package paths that must be updated when trigger matches
   *
   * @default {}
   */
  updateOn?: {
    [k: string]: string[] | undefined;
  };
  [k: string]: unknown | undefined;
}
